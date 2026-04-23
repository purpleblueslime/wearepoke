import { createClient } from '@supabase/supabase-js';

const { supabase } = process.env;

const spabase = createClient(
  'https://apunwzrlgvqzzhzenzqa.supabase.co',
  supabase
);

export default spabase;
