// types/dynamic.d.ts

export type WeatherType = 'sunny' | 'cloudy' | 'overcast' | 'rainy' | 'snowy' | 'foggy' | 'thunderstorm'

export type MoodType = 'happy' | 'calm' | 'sad' | 'angry' | 'fearful' | 'surprised' | 'expectant' | 'exhausted'

export interface LocationInfo {
  latitude: number
  longitude: number
  name: string
  address: string
}

export interface Dynamic {
  id: string
  content: string
  images: string[]
  weather: WeatherType | null
  mood: MoodType | null
  location: LocationInfo | null
  tags: string[]
  isPrecious: boolean
  createdAt: number
  updatedAt: number
}
