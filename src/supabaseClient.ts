import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://yvbpagflmzmnuhbbbjtu.supabase.co'
const supabaseKey = 'sb_publishable_3XO-vFyPQSWjNNuvtiqyEA_qYIZR90k'

export const supabase = createClient(supabaseUrl, supabaseKey)