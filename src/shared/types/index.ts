export type WeatherCondition =
  | 'Clear'
  | 'Clouds'
  | 'Rain'
  | 'Drizzle'
  | 'Thunderstorm'
  | 'Snow'
  | 'Mist'
  | 'Fog'
  | 'Haze'
  | 'Smoke'
  | 'Dust'
  | 'Sand'
  | 'Ash'
  | 'Squall'
  | 'Tornado';

export interface Coordinates {
  lat: number;
  lon: number;
}
