import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://qxgwlsfxdevpgohcllfe.supabase.co";
const supabasePublishableKey = "sb_publishable_Q1xysMnsji6SDtZa-nAgRQ_VykfWILd";

export const supabase = createClient(supabaseUrl, supabasePublishableKey);