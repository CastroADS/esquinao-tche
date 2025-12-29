import { createClient } from '@supabase/supabase-js';

// Esse é o arquivo que faz a ponte entre o seu site e o banco de dados
const supabaseUrl = 'https://zloeeorxkpwuipbeunjo.supabase.co';
const supabaseAnonKey = 'sb_publishable_q11-TrqqWee-nbDJcuGmdg_MpKNvzla';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);