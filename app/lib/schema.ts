// Centralized type definitions for the FitNotes app

export interface Category {
  id: number
  name: string
}

export interface WeightUnit {
  id: number
  name: string
}

export interface DistanceUnit {
  id: number
  name: string
}

export interface MeasurementType {
  id: number
  name: string
}

// Exercise interface for different contexts
export interface Exercise {
  id: number
  name: string
  category?: number
  measurement_type?: { name: string }
  categories?: { name: string }
}

export interface SetFields {
  weight: number | null
  weight_unit: number | null
  reps: number | null
  distance: number | null
  distance_unit: number | null
  time: string | null
  comment: string | null
}

// Each row is one set
export interface Workout extends SetFields {
  id: number
  date: string
  exercise: number
  category: number | null
  is_pr: boolean | null
}

export interface DayComment {
  id: number
  date: string
  comment: string
}

export interface Settings {
  signups_enabled: boolean
}
