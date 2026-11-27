const MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек']
const WEEKDAYS_SHORT = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']

/** "+3°" / "-4°" / "0°" */
export function fmtTemp(v) {
  if (v > 0) return `+${v}°`
  return `${v}°`
}

/** "18:00" */
export function fmtHour(iso) {
  const d = new Date(iso)
  return `${String(d.getHours()).padStart(2, '0')}:00`
}

/** "Пт, 28 ноя" */
export function fmtDay(iso, index) {
  if (index === 0) return 'Сегодня'
  const d = new Date(iso)
  return `${WEEKDAYS_SHORT[d.getDay()]}, ${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`
}

export function fmtDateLong(iso) {
  const d = new Date(iso)
  return `${WEEKDAYS_SHORT[d.getDay()]}, ${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`
}
