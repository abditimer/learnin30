export function available(day, date) {
  return day >= 1 && day <= 31 && date >= '2027-01-'+String(day).padStart(2,'0')
}
