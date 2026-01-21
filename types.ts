export interface HourlyForecast {
  time: string;
  temp: number;
  isNow?: boolean;
}

export interface WeatherData {
  location: string;
  date: string;
  currentTemp: number;
  condition: string;
  high: number;
  low: number;
  hourly: HourlyForecast[];
  stats: {
    humidity: number;
    dewPoint: number;
    windSpeed: number;
    windDirection: string;
    uvIndex: number;
    uvLevel: string;
  };
}