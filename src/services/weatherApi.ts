export interface GeocodingResult {
  id: number
  name: string
  latitude: number
  longitude: number
  country?: string
  admin1?: string
  country_code?: string
}

export interface GeocodingResponse {
  results?: GeocodingResult[]
}

export interface ForecastCurrent {
  time: string
  interval: number
  temperature_2m: number
  relative_humidity_2m: number
  apparent_temperature: number
  is_day: number
  weather_code: number
  wind_speed_10m: number
}

export interface ForecastDaily {
  time: string[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
}

export interface ForecastResponse {
  latitude: number
  longitude: number
  current: ForecastCurrent
  daily?: ForecastDaily
}

export interface WeatherCondition {
  text: string
  icon: string
}

/**
 * Maps WMO weather code (0-99) to human-readable condition text and an emoji icon.
 */
export function getWeatherCondition(code: number, isDay: boolean = true): WeatherCondition {
  switch (code) {
    case 0:
      return { text: 'Clear sky', icon: isDay ? '☀️' : '🌙' }
    case 1:
      return { text: 'Mainly clear', icon: isDay ? '🌤️' : '🌙' }
    case 2:
      return { text: 'Partly cloudy', icon: '⛅' }
    case 3:
      return { text: 'Overcast', icon: '☁️' }
    case 45:
    case 48:
      return { text: 'Fog', icon: '🌫️' }
    case 51:
    case 53:
    case 55:
      return { text: 'Drizzle', icon: '🌧️' }
    case 56:
    case 57:
      return { text: 'Freezing Drizzle', icon: '🌧️❄️' }
    case 61:
    case 63:
    case 65:
      return { text: 'Rain', icon: '🌧️' }
    case 66:
    case 67:
      return { text: 'Freezing Rain', icon: '🌧️❄️' }
    case 71:
    case 73:
    case 75:
      return { text: 'Snowfall', icon: '❄️' }
    case 77:
      return { text: 'Snow grains', icon: '❄️' }
    case 80:
    case 81:
    case 82:
      return { text: 'Rain showers', icon: '🌦️' }
    case 85:
    case 86:
      return { text: 'Snow showers', icon: '❄️' }
    case 95:
      return { text: 'Thunderstorm', icon: '⛈️' }
    case 96:
    case 99:
      return { text: 'Thunderstorm with hail', icon: '⛈️🌨️' }
    default:
      return { text: 'Unknown', icon: '🌡️' }
  }
}

/**
 * Searches for locations matching the query using the Open-Meteo Geocoding API.
 */
export async function searchLocations(query: string): Promise<GeocodingResult[]> {
  if (!query.trim()) return []
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Failed to fetch search results from geocoding API')
  }
  const data = (await response.json()) as GeocodingResponse
  return data.results || []
}

/**
 * Fetches current weather forecast data using the Open-Meteo Forecast API.
 */
export async function getWeatherForecast(lat: number, lng: number): Promise<ForecastResponse> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Failed to fetch weather forecast data')
  }
  return (await response.json()) as ForecastResponse
}
