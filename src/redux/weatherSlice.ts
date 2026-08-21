import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface WeatherState {
  city: string;
  country: string;
  temperature: number;
  conditionText: string;
  conditionIcon: string;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  high: number;
  low: number;
  timeString: string;
  isDay?: boolean;
  weatherCode?: number;
}

const initialState: WeatherState = {
  city: 'Kigali',
  country: 'Rwanda',
  temperature: 25,
  conditionText: 'Clear sky',
  conditionIcon: '☀️',
  feelsLike: 26,
  humidity: 60,
  windSpeed: 12,
  high: 27,
  low: 18,
  timeString: '12:00 PM',
  isDay: true,
  weatherCode: 0,
};

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    setWeather: (_state, action: PayloadAction<WeatherState>) => {
      return action.payload;
    },
  },
});

export const { setWeather } = weatherSlice.actions;
export default weatherSlice.reducer;