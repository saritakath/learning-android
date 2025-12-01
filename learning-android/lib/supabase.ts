import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
const SUPABASE_URL = 'https://ipacxvtycxmytkkyesmf.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlwYWN4dnR5Y3hteXRra3llc21mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4MTE2NTIsImV4cCI6MjA3ODM4NzY1Mn0.c7kS0pzZrHClG08ugl4l01ioHNRsp5aBle1gMoW9tkU';

export const supabase = createClient(
    SUPABASE_URL, 
    SUPABASE_ANON_KEY 
);
