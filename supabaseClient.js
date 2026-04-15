import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://gyotynsdlzknxbqpfhja.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd5b3R5bnNkbHprbnhicXBmaGphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyNTQ5NzYsImV4cCI6MjA5MTgzMDk3Nn0.w5VKJt8i3GYO6vmADCSAIp2n0DHqzxgTezFQ0-LiA-8"

export const supabase = createClient(supabaseUrl, supabaseKey)