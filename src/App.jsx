import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  fetchForecast,
  getPosition,
  reverseGeocode,
  searchCities,
} from './lib/weather'
import { fmtTemp, fmtHour, fmtDay, fmtDateLong } from './lib/format'
import { WeatherIcon } from './components/Icons'
import {
  PinIcon,
  ChevronDown,
  GearIcon,
  ThermometerIcon,
  ArrowRight,
  ClockIcon,
  CalendarIcon,
  DropIcon,
  WindIcon,
  GaugeIcon,
  SunHorizonIcon,
  HomeTabIcon,
  MapTabIcon,
  ChartTabIcon,
  StarTabIcon,
  SearchIcon,
  Sheet,
} from './components/ui'

const STORE_PLACE = 'weather:place'
const STORE_FAVS = 'weather:favorites'

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore */
  }
}

/* =====================================================================
   Экран запроса геопозиции
   ===================================================================== */

function LocationGate({ onGranted, onManual, busy, error }) {
  return (
    <div className="gate">
      <div className="gate__art">
        <img src="/hero-moon-cloud.png" alt="" />
      </div>
      <div className="gate__content">
        <h1 className="gate__title">Где вы находитесь?</h1>
        <p className="gate__text">
          Разрешите доступ к геопозиции — и приложение покажет погоду именно в вашем городе.
        </p>
        {error && <div className="gate__error">{error}</div>}
        <button className="btn btn--primary" onClick={onGranted} disabled={busy}>
          {busy ? <span className="spinner" /> : <PinIcon size={19} color="#fff" />}
          {busy ? 'Определяем…' : 'Определить местоположение'}
        </button>
        <button className="btn btn--ghost" onClick={onManual} disabled={busy}>
          Выбрать город вручную
        </button>
        <p className="gate__hint">Координаты используются только для запроса погоды</p>
      </div>
    </div>
  )
}

/* =====================================================================
   Поиск города
   ===================================================================== */

function SearchSheet({ open, onClose, onPick }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => document.getElementById('city-input')?.focus(), 320)
    return () => clearTimeout(t)
  }, [open])

  useEffect(() => {
    clearTimeout(timer.current)
    if (query.trim().length < 2) {
      setResults([])
      setLoading(false)
      return
    }
    setLoading(true)
    timer.current = setTimeout(async () => {
      try {
        const r = await searchCities(query)
        setResults(r)
      } catch {
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 350)
    return () => clearTimeout(timer.current)
  }, [query])

  return (
    <Sheet open={open} onClose={onClose} title="Выбрать город">
      <div className="search">
        <SearchIcon />
        <input
          id="city-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Название города"
          autoComplete="off"
        />
      </div>
      <div className="city-list">
        {loading && <div className="muted-line">Ищем города…</div>}
        {!loading && query.trim().length >= 2 && results.length === 0 && (
          <div className="muted-line">Ничего не найдено</div>
        )}
        {results.map((c) => (
          <button key={c.id} className="city-item" onClick={() => onPick(c)}>
            <PinIcon size={18} />
            <span className="city-item__text">
              <span className="city-item__name">{c.name}</span>
              <span className="city-item__region">{c.region}</span>
            </span>
          </button>
        ))}
        {query.trim().length < 2 && (
          <div className="muted-line">Введите минимум 2 символа, например «Москва»</div>
        )}
      </div>
    </Sheet>
  )
}

/* =====================================================================
   Настройки
   ===================================================================== */

function SettingsSheet({ open, onClose, place, onRefresh, onUseGeo, onPick, onClear, onFav }) {
  return (
    <Sheet open={open} onClose={onClose} title="Настройки">
      <div className="settings">
        <div className="settings__row">
          <div>
            <div className="settings__label">Текущее место</div>
            <div className="settings__value">{place?.name || 'Не выбрано'}</div>
          </div>
        </div>
        <button className="settings__btn" onClick={onUseGeo}>
          <PinIcon size={18} /> Определить через геопозицию
        </button>
        <button className="settings__btn" onClick={onPick}>
          <SearchIcon size={18} /> Выбрать город вручную
        </button>
        <button className="settings__btn" onClick={onFav}>
          <StarTabIcon size={18} active /> Добавить город в избранное
        </button>
        <button className="settings__btn" onClick={onRefresh}>
          <ClockIcon size={18} /> Обновить данные
        </button>
        <button className="settings__btn settings__btn--danger" onClick={onClear}>
          Забыть сохранённое место
        </button>
        <div className="settings__about">
          <div className="settings__label">Источник данных</div>
          <div className="settings__value">Open-Meteo · без API-ключа</div>
          <div className="settings__value">Обновление каждый час</div>
        </div>
        <p className="settings__version">Погода · версия 1.0.0</p>
      </div>
    </Sheet>
  )
}

/* =====================================================================
   Главный экран
   ===================================================================== */

function MetricCard({ icon, label, value, sub, onClick, small }) {
  return (
    <button className="metric" onClick={onClick} disabled={!onClick}>
      <span className="metric__icon">{icon}</span>
      <span className="metric__label">{label}</span>
      <span className={`metric__value ${small ? 'metric__value--sm' : ''}`}>
        {value}
        {sub ? <> {sub}</> : null}
      </span>
    </button>
  )
}

function HomeScreen({ data, place, onOpenPlace, onOpenSettings, onOpenHours }) {
  const c = data.current
  return (
    <div className="screen">
      <header className="topbar">
        <button className="place-pill" onClick={onOpenPlace}>
          <PinIcon size={21} />
          <span className="place-pill__name">{place.name}</span>
          <ChevronDown />
        </button>
        <button className="round-btn" onClick={onOpenSettings} aria-label="Настройки">
          <GearIcon />
        </button>
      </header>

      <section className="hero">
        <div className="hero__art">
          <div className="hero__glow" />
          <img src="/hero-moon-cloud.png" alt="" />
        </div>
        <div className="hero__temp">{fmtTemp(c.temp)}</div>
      </section>

      <h1 className="cond">{c.label}</h1>
      <div className="feels">
        <ThermometerIcon />
        <span>
          Ощущается как: <b>{fmtTemp(c.feels)}</b>
        </span>
      </div>

      <section className="metrics">
        <MetricCard
          icon={<DropIcon />}
          label="Влажность"
          value={`${c.humidity}%`}
        />
        <MetricCard
          icon={<WindIcon />}
          label="Ветер"
          value={c.wind}
          sub={
            <span className="metric__unit">
              м/с <span className="metric__play" />
            </span>
          }
        />
        <MetricCard
          icon={<GaugeIcon />}
          label="Давление"
          value={c.pressure}
          sub={<span className="metric__unit">мм рт. ст.</span>}
        />
        <MetricCard
          icon={<SunHorizonIcon />}
          label="Восход / Закат"
          small
          value={
            <>
              {c.sunrise}
              <span className="metric__slash">/</span>
              {c.sunset}
            </>
          }
        />
      </section>

      <section className="card">
        <div className="card__head">
          <div className="card__title">
            <ClockIcon />
            <h2>Почасовой прогноз</h2>
          </div>
          <button className="card__link" onClick={onOpenHours}>
            Все часы <ArrowRight />
          </button>
        </div>
        <div className="hours">
          {data.hourly.map((h, i) => (
            <div className="hour" key={h.time}>
              <span className="hour__time">{fmtHour(h.time)}</span>
              <WeatherIcon name={h.icon} size={i === 0 ? 40 : 38} />
              <span className="hour__temp">{fmtTemp(h.temp)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="card__head">
          <div className="card__title">
            <CalendarIcon />
            <h2>Прогноз на 5 дней</h2>
          </div>
        </div>
        <div className="days">
          {data.daily.map((d, i) => (
            <div className="day" key={d.date}>
              <span className="day__name">{fmtDay(d.date, i)}</span>
              <WeatherIcon name={d.icon} size={38} />
              <span className="day__temp">
                {fmtTemp(d.max)}
                <span className="day__sep"> / </span>
                {fmtTemp(d.min)}
              </span>
            </div>
          ))}
        </div>
      </section>

      <p className="updated">
        Обновлено {new Date(data.updatedAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
        {place.source === 'geo' ? ' · по геопозиции' : ''}
      </p>
    </div>
  )
}

/* =====================================================================
   Экран «Прогноз»
   ===================================================================== */

function ForecastScreen({ data, place }) {
  const [day, setDay] = useState(0)
  const d = data.daily[day]
  return (
    <div className="screen screen--inner">
      <header className="inner-head">
        <h1>Прогноз</h1>
        <span className="inner-head__place">{place.name}</span>
      </header>

      <div className="tabs">
        {data.daily.map((item, i) => (
          <button
            key={item.date}
            className={`tab ${i === day ? 'is-active' : ''}`}
            onClick={() => setDay(i)}
          >
            <span>{i === 0 ? 'Сег.' : fmtDay(item.date, i)}</span>
          </button>
        ))}
      </div>

      <section className="card card--day">
        <div className="day-hero">
          <div>
            <div className="day-hero__date">{fmtDateLong(d.date)}</div>
            <div className="day-hero__cond">{d.label}</div>
            <div className="day-hero__temps">
              {fmtTemp(d.max)} <span>/ {fmtTemp(d.min)}</span>
            </div>
          </div>
          <WeatherIcon name={d.icon} size={88} />
        </div>
        <div className="day-meta">
          <div>
            <span>Восход</span>
            <b>{data.current.sunrise}</b>
          </div>
          <div>
            <span>Закат</span>
            <b>{data.current.sunset}</b>
          </div>
          <div>
            <span>Ветер</span>
            <b>{data.current.wind} м/с</b>
          </div>
          <div>
            <span>Влажность</span>
            <b>{data.current.humidity}%</b>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="card__head">
          <div className="card__title">
            <ClockIcon />
            <h2>Почасовой прогноз</h2>
          </div>
        </div>
        <div className="hour-list">
          {data.allHours.slice(0, 24).map((h) => (
            <div className="hour-row" key={h.time}>
              <span className="hour-row__time">{fmtHour(h.time)}</span>
              <WeatherIcon name={h.icon} size={30} />
              <span className="hour-row__cond">{h.label}</span>
              <span className="hour-row__temp">{fmtTemp(h.temp)}</span>
            </div>
          ))}
        </div>
      </section>
      <div className="nav-gap" />
    </div>
  )
}

/* =====================================================================
   Экран «Карта»
   ===================================================================== */

function MapScreen({ data, place }) {
  const zoom = 9
  const z = zoom
  const n = 2 ** z
  const lat = place.lat
  const lon = place.lon
  const x = Math.floor(((lon + 180) / 360) * n)
  const latRad = (lat * Math.PI) / 180
  const y = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
  )
  const cols = 3
  const rows = 4
  const tiles = []
  for (let r = 0; r < rows; r++) {
    for (let cc = 0; cc < cols; cc++) {
      tiles.push({
        key: `${r}-${cc}`,
        url: `https://tile.openstreetmap.org/${z}/${x + cc - 1}/${y + r - 1}.png`,
      })
    }
  }
  return (
    <div className="screen screen--inner screen--map">
      <header className="inner-head">
        <h1>Карта</h1>
        <span className="inner-head__place">{place.name}</span>
      </header>
      <div className="map-wrap">
        <div
          className="map-grid"
          style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
        >
          {tiles.map((t) => (
            <img
              key={t.key}
              src={t.url}
              alt=""
              loading="lazy"
              draggable="false"
              onError={(e) => {
                e.currentTarget.dataset.failed = '1'
              }}
            />
          ))}
        </div>
        <div className="map-shade" />
        <div className="map-pin">
          <span className="map-pin__pulse" />
          <PinIcon size={30} color="#7fb6ff" />
        </div>
        <div className="map-badge">
          <span className="map-badge__temp">{fmtTemp(data.current.temp)}</span>
          <span className="map-badge__cond">{data.current.label}</span>
        </div>
        <div className="map-attrib">© OpenStreetMap</div>
      </div>
      <section className="card">
        <div className="card__head">
          <div className="card__title">
            <GaugeIcon />
            <h2>Сейчас рядом с вами</h2>
          </div>
        </div>
        <div className="day-meta">
          <div>
            <span>Ветер</span>
            <b>
              {data.current.wind} м/с {data.current.windDir}
            </b>
          </div>
          <div>
            <span>Давление</span>
            <b>{data.current.pressure} мм</b>
          </div>
          <div>
            <span>Влажность</span>
            <b>{data.current.humidity}%</b>
          </div>
          <div>
            <span>Ощущается</span>
            <b>{fmtTemp(data.current.feels)}</b>
          </div>
        </div>
      </section>
      <div className="nav-gap" />
    </div>
  )
}

/* =====================================================================
   Экран «Избранное»
   ===================================================================== */

function FavoritesScreen({ favorites, onRemove, onAdd, onOpen }) {
  return (
    <div className="screen screen--inner">
      <header className="inner-head">
        <h1>Избранное</h1>
        <button className="round-btn round-btn--sm" onClick={onAdd} aria-label="Добавить город">
          <SearchIcon />
        </button>
      </header>
      {favorites.length === 0 ? (
        <div className="empty">
          <StarTabIcon size={44} />
          <p>Здесь появятся города, которые вы добавите</p>
          <button className="btn btn--primary btn--sm" onClick={onAdd}>
            Добавить город
          </button>
        </div>
      ) : (
        <div className="fav-list">
          {favorites.map((f) => (
            <div className="fav" key={f.id}>
              <button className="fav__main" onClick={() => onOpen(f)}>
                <PinIcon size={18} />
                <span>
                  <span className="fav__name">{f.name}</span>
                  <span className="fav__region">{f.region || 'Сохранённое место'}</span>
                </span>
              </button>
              <button className="fav__del" onClick={() => onRemove(f.id)} aria-label="Удалить">
                Удалить
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="nav-gap" />
    </div>
  )
}

/* =====================================================================
   Нижняя навигация
   ===================================================================== */

const TABS = [
  { id: 'home', label: 'Главная', Icon: HomeTabIcon },
  { id: 'map', label: 'Карта', Icon: MapTabIcon },
  { id: 'forecast', label: 'Прогноз', Icon: ChartTabIcon },
  { id: 'favorites', label: 'Избранное', Icon: StarTabIcon },
]

function BottomNav({ tab, onChange }) {
  return (
    <nav className="bottom-nav">
      {TABS.map(({ id, label, Icon }) => {
        const active = tab === id
        return (
          <button
            key={id}
            className={`nav-item ${active ? 'is-active' : ''}`}
            onClick={() => onChange(id)}
          >
            <Icon size={25} active={active} />
            <span>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}

/* =====================================================================
   Приложение
   ===================================================================== */

export default function App() {
  const [place, setPlace] = useState(() => load(STORE_PLACE, null))
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [geoBusy, setGeoBusy] = useState(false)
  const [tab, setTab] = useState('home')
  const [searchOpen, setSearchOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [hoursOpen, setHoursOpen] = useState(false)
  const [favorites, setFavorites] = useState(() => load(STORE_FAVS, []))
  const [toast, setToast] = useState('')

  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2600)
  }, [])

  const loadForecast = useCallback(async (p) => {
    if (!p) return
    setLoading(true)
    setError('')
    try {
      const d = await fetchForecast(p.lat, p.lon)
      setData(d)
    } catch (e) {
      setError('Не удалось загрузить погоду. Проверьте соединение.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (place) loadForecast(place)
  }, [place, loadForecast])

  // Автообновление каждый час
  useEffect(() => {
    if (!place) return
    const id = setInterval(() => loadForecast(place), 60 * 60 * 1000)
    return () => clearInterval(id)
  }, [place, loadForecast])

  const useGeolocation = useCallback(async () => {
    setGeoBusy(true)
    setError('')
    try {
      const { lat, lon } = await getPosition()
      const name = await reverseGeocode(lat, lon)
      const next = { id: `geo:${lat.toFixed(3)},${lon.toFixed(3)}`, name, lat, lon, source: 'geo' }
      setPlace(next)
      save(STORE_PLACE, next)
      showToast(`Местоположение определено: ${name}`)
    } catch (e) {
      setError(e.message || 'Не удалось определить местоположение')
      setSearchOpen(true)
    } finally {
      setGeoBusy(false)
    }
  }, [showToast])

  const pickCity = useCallback(
    (c) => {
      const next = { id: c.id, name: c.name, region: c.region, lat: c.lat, lon: c.lon, source: 'manual' }
      setPlace(next)
      save(STORE_PLACE, next)
      setSearchOpen(false)
      setTab('home')
    },
    []
  )

  const addFavorite = useCallback(
    (c) => {
      setFavorites((prev) => {
        const exists = prev.some((f) => f.id === c.id)
        if (exists) {
          showToast('Город уже в избранном')
          return prev
        }
        const next = [...prev, c]
        save(STORE_FAVS, next)
        showToast(`${c.name} добавлен в избранное`)
        return next
      })
      setSearchOpen(false)
    },
    [showToast]
  )

  const removeFavorite = useCallback((id) => {
    setFavorites((prev) => {
      const next = prev.filter((f) => f.id !== id)
      save(STORE_FAVS, next)
      return next
    })
  }, [])

  const clearPlace = useCallback(() => {
    localStorage.removeItem(STORE_PLACE)
    setPlace(null)
    setData(null)
    setSettingsOpen(false)
  }, [])

  const openFavorite = useCallback((f) => {
    const next = { ...f, source: 'manual' }
    setPlace(next)
    save(STORE_PLACE, next)
    setTab('home')
  }, [])

  // Первый запуск: показываем запрос геопозиции
  const needsGate = !place

  return (
    <div className="app">
      <div className="bg" aria-hidden="true">
        <img src="/bg-night.jpg" alt="" className="bg__img" />
        <div className="bg__vignette" />
      </div>

      {needsGate ? (
        <LocationGate
          busy={geoBusy}
          error={error}
          onGranted={useGeolocation}
          onManual={() => {
            setError('')
            setSearchOpen(true)
          }}
        />
      ) : (
        <>
          <main className="main">
            {!data && (
              <div className="loader">
                <span className="spinner spinner--lg" />
                <p>Загружаем погоду…</p>
              </div>
            )}
            {data && loading && (
              <div className="refresh-bar">
                <span className="spinner" />
              </div>
            )}
            {data && error && <div className="inline-error">{error}</div>}
            {data && tab === 'home' && (
              <HomeScreen
                data={data}
                place={place}
                onOpenPlace={() => setSearchOpen(true)}
                onOpenSettings={() => setSettingsOpen(true)}
                onOpenHours={() => setHoursOpen(true)}
              />
            )}
            {data && tab === 'forecast' && <ForecastScreen data={data} place={place} />}
            {data && tab === 'map' && <MapScreen data={data} place={place} />}
            {tab === 'favorites' && (
              <FavoritesScreen
                favorites={favorites}
                onRemove={removeFavorite}
                onAdd={() => setSearchOpen(true)}
                onOpen={openFavorite}
              />
            )}
          </main>
          <BottomNav tab={tab} onChange={setTab} />
        </>
      )}

      <SearchSheet
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onPick={(c) => {
          if (place && tab === 'favorites') addFavorite(c)
          else pickCity(c)
        }}
      />

      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        place={place}
        onUseGeo={() => {
          setSettingsOpen(false)
          useGeolocation()
        }}
        onPick={() => {
          setSettingsOpen(false)
          setSearchOpen(true)
        }}
        onFav={() => {
          if (!place) return
          addFavorite({ id: place.id, name: place.name, region: place.region })
          setSettingsOpen(false)
        }}
        onRefresh={() => {
          loadForecast(place)
          setSettingsOpen(false)
          showToast('Данные обновлены')
        }}
        onClear={clearPlace}
      />

      <Sheet open={hoursOpen} onClose={() => setHoursOpen(false)} title="Все часы" full>
        {data && (
          <div className="hour-list">
            {data.allHours.map((h) => (
              <div className="hour-row" key={h.time}>
                <span className="hour-row__time">
                  {new Date(h.time).toLocaleString('ru-RU', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
                <WeatherIcon name={h.icon} size={30} />
                <span className="hour-row__cond">{h.label}</span>
                <span className="hour-row__temp">{fmtTemp(h.temp)}</span>
              </div>
            ))}
          </div>
        )}
      </Sheet>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
