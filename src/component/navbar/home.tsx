import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import './home.css'
import Map from '../map/map'
import WeatherResultCard from '../weatherResult/WeatherResultCard'
import { setWeather } from '../../redux/weatherSlice'
import type { AppDispatch } from '../../redux/store'
import { useAuth } from '../../context/AuthContext'
import { db } from '../../firebase/firebase'
import { doc, setDoc, arrayUnion, onSnapshot } from 'firebase/firestore'
import {
  searchLocations,
  getWeatherForecast,
  getWeatherCondition,
  type GeocodingResult,
} from '../../services/weatherApi'
import { FiSearch, FiX, FiMapPin, FiStar, FiCompass, FiNavigation } from 'react-icons/fi'
import { RiArrowDownSLine, RiArrowUpSLine } from 'react-icons/ri'
import { getWeatherBackground } from '../../services/weatherBackground'

const tabs = ['Today', 'Hourly', '10 Day', 'Monthly']

const defaultLocation: GeocodingResult = {
  id: 0,
  name: 'Kigali',
  country: 'Rwanda',
  latitude: -1.9441,
  longitude: 30.0619,
}

function Home() {
  const dispatch = useDispatch<AppDispatch>()
  const { currentUser } = useAuth()

  const [activeTab, setActiveTab] = useState('Today')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<GeocodingResult[]>([])
  const [activeLocation, setActiveLocation] = useState<GeocodingResult>(defaultLocation)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const [isSearching, setIsSearching] = useState(false)
  const [isFetchingWeather, setIsFetchingWeather] = useState(false)
  const [searchError, setSearchError] = useState<string | null>(null)
  const [weatherError, setWeatherError] = useState<string | null>(null)

  const [previewIcon, setPreviewIcon] = useState('☀️')
  const [previewTemp, setPreviewTemp] = useState<number | null>(null)
  const [previewWeatherCode, setPreviewWeatherCode] = useState(0)
  const [previewIsDay, setPreviewIsDay] = useState(true)
  const [hasWeather, setHasWeather] = useState(false)

  const [recentSearches, setRecentSearches] = useState<GeocodingResult[]>([])

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      setSearchError(null)
      return
    }

    setIsSearching(true)
    setSearchError(null)

    const timer = setTimeout(async () => {
      try {
        const results = await searchLocations(searchQuery)
        setSearchResults(results)
        if (results.length === 0) {
          setSearchError('No locations found.')
        }
      } catch (err) {
        setSearchError('Failed to search locations.')
      } finally {
        setIsSearching(false)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [searchQuery])

  useEffect(() => {
    if (!currentUser) {
      setRecentSearches([])
      return
    }
    const unsubscribe = onSnapshot(doc(db, 'users', currentUser.uid), (snapshot) => {
      const data = snapshot.data()
      setRecentSearches(data?.recentSearches || [])
    })
    return unsubscribe
  }, [currentUser])

  useEffect(() => {
    const fetchWeather = async () => {
      setIsFetchingWeather(true)
      setWeatherError(null)
      try {
        const data = await getWeatherForecast(activeLocation.latitude, activeLocation.longitude)
        const condition = getWeatherCondition(data.current.weather_code, data.current.is_day === 1)

        const highTemp = data.daily?.temperature_2m_max?.[0] ?? data.current.temperature_2m
        const lowTemp = data.daily?.temperature_2m_min?.[0] ?? data.current.temperature_2m
        const now = new Date()
        const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

        dispatch(setWeather({
          city: activeLocation.name,
          country: activeLocation.country || '',
          temperature: data.current.temperature_2m,
          conditionText: condition.text,
          conditionIcon: condition.icon,
          feelsLike: data.current.apparent_temperature,
          humidity: data.current.relative_humidity_2m,
          windSpeed: data.current.wind_speed_10m,
          high: highTemp,
          low: lowTemp,
          timeString: formattedTime,
          isDay: data.current.is_day === 1,
          weatherCode: data.current.weather_code,
        }))

        setPreviewIcon(condition.icon)
        setPreviewTemp(data.current.temperature_2m)
        setPreviewWeatherCode(data.current.weather_code)
        setPreviewIsDay(data.current.is_day === 1)
        setHasWeather(true)

        if (currentUser) {
          await setDoc(
            doc(db, 'users', currentUser.uid),
            {
              recentSearches: arrayUnion({
                id: activeLocation.id,
                name: activeLocation.name,
                country: activeLocation.country || '',
                latitude: activeLocation.latitude,
                longitude: activeLocation.longitude,
              }),
            },
            { merge: true }
          )
        }
      } catch (err) {
        setWeatherError('Failed to load weather data.')
      } finally {
        setIsFetchingWeather(false)
      }
    }

    fetchWeather()
  }, [activeLocation, dispatch, currentUser])

  const appBgUrl = getWeatherBackground(previewWeatherCode, previewIsDay)
  const appStyle = {
    backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.6)), url(${appBgUrl})`,
  }

  return (
    <main className="weather-app" style={appStyle}>
      <div className="weather-panel">
        <header className="weather-header">
          <div className="location-select">
            <button className="location-button" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
              {activeLocation.name} {isDropdownOpen ? <RiArrowUpSLine size={18} /> : <RiArrowDownSLine size={18} />}
            </button>            {isDropdownOpen && (
              <div className="location-dropdown">
                <section className="search-card">
                  <div className="search-input-wrapper">
                    <span className="search-icon-fi"><FiSearch /></span>
                    <input
                      className="search-input"
                      type="text"
                      placeholder="Search for a location"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && (
                      <button className="search-clear-btn" onClick={() => {
                        setSearchQuery('')
                        setSearchResults([])
                        setSearchError(null)
                      }}>
                        <FiX />
                      </button>
                    )}
                  </div>

                  {isSearching && (
                    <div style={{ padding: '12px 16px', fontSize: '14px', color: '#627d98' }}>
                      Searching...
                    </div>
                  )}

                  {searchError && (
                    <div style={{ padding: '12px 16px', fontSize: '14px', color: '#d32f2f' }}>
                      {searchError}
                    </div>
                  )}
                </section>

                {searchQuery.trim() === '' ? (
                  <>
                    <section className="places-card">
                      <div className="places-header">
                        <span className="places-title">My Places</span>
                      </div>

                      <article className="place-item">
                        <div className="place-info">
                          <div className="place-icon-container">
                            <span className="place-emoji">{previewIcon}</span>
                            <span className="place-temp">
                              {previewTemp !== null ? `${Math.round(previewTemp)}°` : '--°'}
                            </span>
                          </div>
                          <div className="place-meta">
                            <h2 className="place-name">{activeLocation.name}</h2>
                            <p className="place-subtitle">
                              <FiCompass className="place-compass-icon" /> Improve location precision
                            </p>
                          </div>
                        </div>
                        <FiNavigation className="place-navigation-icon" />
                      </article>
                    </section>

                    {recentSearches.length > 0 && (
                      <section className="places-card" style={{ marginTop: '10px' }}>
                        <div className="places-header">
                          <span className="places-title">Recent Searches</span>
                        </div>
                        {recentSearches.slice(-5).reverse().map((loc, index) => (
                          <article
                            key={`${loc.name}-${index}`}
                            className="place-item"
                            onClick={() => {
                              setActiveLocation(loc)
                              setIsDropdownOpen(false)
                            }}
                            style={{ cursor: 'pointer' }}
                          >
                            <div className="place-info">
                              <div className="place-meta">
                                <h2 className="place-name">{loc.name}</h2>
                                <p className="place-subtitle">{loc.country}</p>
                              </div>
                            </div>
                          </article>
                        ))}
                      </section>
                    )}
                  </>
                ) : (
                  searchResults.length > 0 && (
                    <div className="search-results-container">
                      {searchResults.map((loc) => (
                        <div
                          key={loc.id}
                          onClick={() => {
                            setActiveLocation(loc)
                            setSearchQuery('')
                            setSearchResults([])
                            setIsDropdownOpen(false)
                          }}
                          className="search-result-row"
                        >
                          <span className="result-pin-icon"><FiMapPin /></span>
                          <div className="result-details">
                            <span className="result-name">{loc.name}</span>
                            <span className="result-sub">
                              {loc.admin1 ? `${loc.admin1}, ` : ''}{loc.country || ''}
                            </span>
                          </div>
                          <span className="result-star-icon" onClick={(e) => {
                            e.stopPropagation()
                          }}>
                            <FiStar />
                          </span>
                        </div>
                      ))}
                    </div>
                  )
                )}
              </div>
            )}
          </div>

          <nav className="weather-tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>
        </header>

        {isFetchingWeather && (
          <div style={{ textAlign: 'center', padding: '24px 0', color: '#2f80ed', fontWeight: 600 }}>
            Fetching weather...
          </div>
        )}

        {weatherError && (
          <div style={{ textAlign: 'center', padding: '24px 0', color: '#d32f2f', fontWeight: 600 }}>
            {weatherError}
          </div>
        )}

        {!isFetchingWeather && !weatherError && hasWeather && (
          <>
            {activeTab === 'Today' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
                <WeatherResultCard />
                <Map lat={activeLocation.latitude} lng={activeLocation.longitude} />
              </div>
            )}

            {activeTab !== 'Today' && (
              <div style={{ padding: '24px 0', textAlign: 'center', color: '#627d98' }}>
                {activeTab} view is not implemented yet.
              </div>
            )}
          </>
        )}
      </div>
    </main>
  )
}

export default Home