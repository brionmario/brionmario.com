const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Colombo",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
})

/** Minutes since midnight in Colombo, wherever the visitor is. */
export function colomboMinutes(now = new Date()) {
  const parts = clock.formatToParts(now)
  const read = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0)

  return read("hour") * 60 + read("minute")
}

/** Colombo is close enough to the equator for 6 to 6 to hold all year. */
const SUNRISE = 6
const SUNSET = 18

/** What the footer says and draws at a given minute of the Colombo day. */
export function colomboScene(minutes: number) {
  const hour = minutes / 60
  const whole = Math.floor(hour)
  const isDay = hour >= SUNRISE && hour < SUNSET

  return {
    minutes,
    time: `${whole % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${whole < 12 ? "am" : "pm"}`,
    line: describe(hour),
    isDay,
    /** How far the sun, or after dark the moon, is across the sky: 0 to 1. */
    progress: isDay ? (hour - SUNRISE) / 12 : ((hour + 24 - SUNSET) % 24) / 12,
    lit: lights(hour),
  }
}

function describe(hour: number) {
  if (hour < 5) return "Most of the city is asleep."
  if (hour < SUNRISE) return "The first lights are coming on."
  if (hour < 11) return "The sun is up over the city."
  if (hour < 16) return "The sun is high over the sea."
  if (hour < SUNSET) return "The sun is on its way down."
  if (hour < 20) return "The lights are coming on."
  return "The city lights are on."
}

/** The share of windows lit: none by day, filling up from sunset to 8 pm. */
function lights(hour: number) {
  if (hour < 5) return 0.25
  if (hour < SUNRISE) return 0.5
  if (hour < SUNSET) return 0
  return Math.min(1, 0.4 + (hour - SUNSET) * 0.3)
}
