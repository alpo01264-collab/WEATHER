// Погодные данные: Open-Meteo (без API-ключа)

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'
const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const REVERSE_URL = 'https://api.bigdatacloud.net/data/reverse-geocode-client'

export const HOURLY_FIELDS = 'temperature_2m,weather_code,is_day'

/** WMO weather code -> { ru, icon, nightIcon } */
export function describeCode(code, isDay = 1) {
  const night = !isDay
  const t = (day, night_) => (night ? night_ : day)
  switch (code) {
    case 0:
      return { label: 'Ясно', icon: t('sun', 'clear-night') }
    case 1:
      return { label: 'В основном ясно', icon: t('sun', 'clear-night') }
    case 2:
      return { label: 'Переменная облачность', icon: t('partly-day', 'partly-night') }
    case 3:
      return { label: 'Пасмурно', icon: t('cloudy', 'cloudy') }
    case 45:
    case 48:
      return { label: 'Туман', icon: t('fog', 'fog') }
    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return { label: 'Морось', icon: 'drizzle' }
    case 61:
      return { label: 'Небольшой дождь', icon: 'rain' }
    case 63:
      return { label: 'Дождь', icon: 'rain' }
    case 65:
      return { label: 'Сильный дождь', icon: 'rain' }
    case 66:
    case 67:
      return { label: 'Ледяной дождь', icon: 'rain' }
    case 71:
      return { label: 'Небольшой снег', icon: 'snow' }
    case 73:
      return { label: 'Снег', icon: 'snow' }
    case 75:
      return { label: 'Сильный снег', icon: 'snow' }
    case 77:
      return { label: 'Снежная крупа', icon: 'snow' }
    case 80:
    case 81:
      return { label: 'Ливень', icon: 'rain' }
    case 82:
      return { label: 'Сильный ливень', icon: 'rain' }
    case 85:
    case 86:
      return { label: 'Снегопад', icon: 'snow' }
    case 95:
      return { label: 'Гроза', icon: 'thunder' }
    case 96:
    case 99:
      return { label: 'Гроза с градом', icon: 'thunder' }
    default:
      return { label: 'Переменная облачность', icon: t('partly-day', 'partly-night') }
  }
}

export function windDirection(deg) {
  const dirs = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ']
  return dirs[Math.round(((deg % 360) / 45)) % 8]
}

export function hPaToMmHg(hpa) {
  return Math.round(hpa * 0.750061683)
}

async function getJson(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

export async function fetchForecast(lat, lon) {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current:
      'temperature_2m,apparent_temperature,relative_humidity_2m,pressure_msl,wind_speed_10m,wind_direction_10m,weather_code,is_day',
    hourly: HOURLY_FIELDS,
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset',
    timezone: 'auto',
    forecast_days: '7',
    wind_speed_unit: 'ms',
  })
  const data = await getJson(`${FORECAST_URL}?${params}`)

  const c = data.current
  const currentDesc = describeCode(c.weather_code, c.is_day)

  const now = new Date(data.current.time)
  // Почасовой ряд: с текущего часа, шаг 3 часа, 5 значений (как на макете)
  const times = data.hourly.time
  let startIdx = times.findIndex((t) => new Date(t).getTime() >= now.getTime() - 30 * 60 * 1000)
  if (startIdx < 0) startIdx = 0
  const hourly = []
  for (let k = 0; k < 5; k++) {
    const i = startIdx + k * 3
    if (i >= times.length) break
    const code = data.hourly.weather_code[i]
    const isDay = data.hourly.is_day[i]
    hourly.push({
      time: times[i],
      temp: Math.round(data.hourly.temperature_2m[i]),
      ...describeCode(code, isDay),
    })
  }

  // Полный почасовой ряд на 48 часов (для экрана «Все часы»)
  const allHours = times.slice(startIdx, startIdx + 48).map((t, n) => {
    const i = startIdx + n
    return {
      time: t,
      temp: Math.round(data.hourly.temperature_2m[i]),
      ...describeCode(data.hourly.weather_code[i], data.hourly.is_day[i]),
    }
  })

  const d = data.daily
  const daily = d.time.slice(0, 5).map((date, i) => ({
    date,
    max: Math.round(d.temperature_2m_max[i]),
    min: Math.round(d.temperature_2m_min[i]),
    ...describeCode(d.weather_code[i], 1),
  }))

  return {
    updatedAt: new Date().toISOString(),
    timezone: data.timezone,
    current: {
      temp: Math.round(c.temperature_2m),
      feels: Math.round(c.apparent_temperature),
      humidity: Math.round(c.relative_humidity_2m),
      wind: Math.round(c.wind_speed_10m),
      windDir: windDirection(c.wind_direction_10m),
      pressure: hPaToMmHg(c.pressure_msl),
      sunrise: d.sunrise[0].slice(11, 16),
      sunset: d.sunset[0].slice(11, 16),
      isDay: !!c.is_day,
      code: c.weather_code,
      label: currentDesc.label,
      icon: currentDesc.icon,
    },
    hourly,
    allHours,
    daily,
  }
}

/** Поиск города по названию */
export async function searchCities(query, lang = 'ru') {
  if (!query || query.trim().length < 2) return []
  const params = new URLSearchParams({
    name: query.trim(),
    count: '8',
    language: lang,
    format: 'json',
  })
  const data = await getJson(`${GEOCODE_URL}?${params}`)
  return (data.results || []).map((r) => ({
    id: `${r.latitude},${r.longitude}`,
    name: r.name,
    region: [r.admin1, r.country].filter(Boolean).join(', '),
    lat: r.latitude,
    lon: r.longitude,
  }))
}

/** Определение названия населённого пункта по координатам */
export async function reverseGeocode(lat, lon) {
  try {
    const data = await getJson(
      `${REVERSE_URL}?latitude=${lat}&longitude=${lon}&localityLanguage=ru`
    )
    return (
      data.city ||
      data.locality ||
      data.principalSubdivision ||
      data.countryName ||
      'Моё местоположение'
    )
  } catch {
    // Резервный вариант — ближайший город через geocoding Open-Meteo
    try {
      const params = new URLSearchParams({
        name: '',
        latitude: String(lat),
        longitude: String(lon),
        count: '1',
        language: 'ru',
      })
      const d = await getJson(`https://geocoding-api.open-meteo.com/v1/reverse?${params}`)
      return d?.results?.[0]?.name || 'Моё местоположение'
    } catch {
      return 'Моё местоположение'
    }
  }
}

export function getPosition(options = {}) {
  const opts = { enableHighAccuracy: false, timeout: 12000, maximumAge: 10 * 60 * 1000, ...options }

  // Внутри APK (Capacitor) используем нативный плагин геолокации
  if (window.Capacitor?.isNativePlatform?.()) {
    return import('@capacitor/geolocation').then(async ({ Geolocation }) => {
      try {
        const perm = await Geolocation.checkPermissions()
        if (perm.location !== 'granted' && perm.coarseLocation !== 'granted') {
          const asked = await Geolocation.requestPermissions({ permissions: ['location'] })
          if (asked.location !== 'granted' && asked.coarseLocation !== 'granted') {
            throw new Error('Доступ к геопозиции запрещён')
          }
        }
        const pos = await Geolocation.getCurrentPosition({
          enableHighAccuracy: opts.enableHighAccuracy,
          timeout: opts.timeout,
          maximumAge: opts.maximumAge,
        })
        return { lat: pos.coords.latitude, lon: pos.coords.longitude }
      } catch (e) {
        const msg = String(e?.message || '')
        if (/denied|permission/i.test(msg)) throw new Error('Доступ к геопозиции запрещён')
        if (/timeout/i.test(msg)) throw new Error('Превышено время ожидания')
        throw new Error('Не удалось определить местоположение')
      }
    })
  }

  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new Error('Геолокация не поддерживается устройством'))
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      (err) => {
        const map = {
          1: 'Доступ к геопозиции запрещён',
          2: 'Не удалось определить местоположение',
          3: 'Превышено время ожидания',
        }
        reject(new Error(map[err.code] || err.message))
      },
      opts
    )
  })
}
