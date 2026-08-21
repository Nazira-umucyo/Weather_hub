import clearSkyImg from '../assets/ClearSky.png'
import mainlyClearImg from '../assets/MainlyClear.png'
import partlyCloudyImg from '../assets/PartlyCloudy.png'
import overcastImg from '../assets/Overcast.png'
import fogImg from '../assets/Fog.png'
import drizzleImg from '../assets/Drizzle.png'
import rainImg from '../assets/Rain.png'
import snowfallImg from '../assets/Snowfall.png'
import thunderstormImg from '../assets/Thunderstorm.png'

/**
 * Returns the appropriate background image based on WMO weather code (0-99)
 * and day/night state (isDay: boolean, derived from Open-Meteo's is_day API value).
 *
 * @param weatherCode WMO weather code from Open-Meteo API
 * @param isDay true if daytime at location, false if nighttime
 */
export function getWeatherBackground(weatherCode: number = 0, isDay: boolean = true): string {
  switch (weatherCode) {
    // 0: Clear sky, 1: Mainly clear
    case 0:
    case 1:
      return isDay ? clearSkyImg : mainlyClearImg

    // 2: Partly cloudy
    case 2:
      return partlyCloudyImg

    // 3: Overcast
    case 3:
      return overcastImg

    // 45, 48: Fog and depositing rime fog
    case 45:
    case 48:
      return fogImg

    // 51, 53, 55: Drizzle (light, moderate, dense)
    // 56, 57: Freezing Drizzle
    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return drizzleImg

    // 61, 63, 65: Rain (slight, moderate, heavy)
    // 66, 67: Freezing Rain
    // 80, 81, 82: Rain showers
    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
    case 80:
    case 81:
    case 82:
      return rainImg

    // 71, 73, 75: Snowfall
    // 77: Snow grains
    // 85, 86: Snow showers
    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
      return snowfallImg

    // 95: Thunderstorm
    // 96, 99: Thunderstorm with hail
    case 95:
    case 96:
    case 99:
      return thunderstormImg

    // Default fallback
    default:
      return isDay ? clearSkyImg : mainlyClearImg
  }
}
