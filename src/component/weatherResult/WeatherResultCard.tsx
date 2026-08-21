import { useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import './WeatherResultCard.css';

function WeatherResultCard() {
    const data = useSelector((state: RootState) => state.weather);

    return (
        <div className="weather-result-card">
            <div className="card-header">
                <div>
                    <h2 className="city-name">{data.city}</h2>
                    <p className="country-name">{data.country}</p>
                </div>
                <span className="condition-icon" role="img" aria-label={data.conditionText}>
                    {data.conditionIcon}
                </span>
            </div>

            <p className="time-label">As of {data.timeString}</p>

            <div className="temp-block">
                <p className="temperature">{Math.round(data.temperature)}°</p>
                <p className="condition-text">{data.conditionText}</p>
            </div>

            <div className="stat-grid">
                <div className="stat">
                    <span className="stat-label">Feels Like</span>
                    <span className="stat-value">{Math.round(data.feelsLike)}°</span>
                </div>
                <div className="stat">
                    <span className="stat-label">High / Low</span>
                    <span className="stat-value">{Math.round(data.high)}° / {Math.round(data.low)}°</span>
                </div>
                <div className="stat">
                    <span className="stat-label">Humidity</span>
                    <span className="stat-value">{data.humidity}%</span>
                </div>
                <div className="stat">
                    <span className="stat-label">Wind</span>
                    <span className="stat-value">{data.windSpeed} km/h</span>
                </div>
            </div>
        </div>
    );
}

export default WeatherResultCard;