import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gsjnjktqqyxankennpau.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdzam5qa3RxcXl4YW5rZW5ucGF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQzMzczMjksImV4cCI6MjA4OTkxMzMyOX0.ZrW8S0n3PkJJb_blIUkzgtav6REqPz6RI5zOniwR64E';

export const supabase = createClient(supabaseUrl, supabaseKey);

export const ROLE_NAMES = {
  SuperAdmin: 'CEO',
  Admin: 'Manager',
  User: 'Employee'
};

export const getRoleDisplay = (role) => ROLE_NAMES[role] || role;