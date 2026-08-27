import { createClient } from '@supabase/supabase-js'

const placeholderPattern = /<project-id>|<anon-key>|your-project-id|your-anonymous-public-key/i
const rawSupabaseUrl = import.meta.env.VITE_SUPABASE_URL
const rawSupabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const supabaseUrl = rawSupabaseUrl && !placeholderPattern.test(rawSupabaseUrl)
  ? rawSupabaseUrl
  : 'https://raytmpwwpcuihbjxfcgt.supabase.co'

const supabaseAnonKey = rawSupabaseAnonKey && !placeholderPattern.test(rawSupabaseAnonKey)
  ? rawSupabaseAnonKey
  : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJheXRtcHd3cGN1aWhianhmY2d0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzMjAyNDQsImV4cCI6MjA3Nzg5NjI0NH0.6rGweY9hF_bkNTKU7gFVRnMs51m6ry4grb467H4JNwE'

if (!rawSupabaseUrl || placeholderPattern.test(rawSupabaseUrl) || !rawSupabaseAnonKey || placeholderPattern.test(rawSupabaseAnonKey)) {
  console.warn('Supabase env vars are missing or still placeholder values. Edit .env with a real VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
