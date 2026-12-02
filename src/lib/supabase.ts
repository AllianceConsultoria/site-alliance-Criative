import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://oobiffquzdnmzfmbzcxi.supabase.co'
const supabaseKey = 'sb_publishable_XFx8USGtn0y7IDvb-6wMsA__wEVRNFN'

export const supabase = createClient(supabaseUrl, supabaseKey)
