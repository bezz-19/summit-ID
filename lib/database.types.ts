export interface Activity {
  id: string
  user_id: string
  title: string
  distance: number // in kilometers
  duration: number // in minutes
  pace: string // e.g., "7:11 min/km"
  created_at: string
}

export interface Database {
  public: {
    Tables: {
      activities: {
        Row: Activity
        Insert: Omit<Activity, 'id' | 'created_at'>
        Update: Partial<Omit<Activity, 'id' | 'user_id' | 'created_at'>>
      }
    }
  }
}
