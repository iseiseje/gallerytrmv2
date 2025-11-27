import { supabase } from './supabase';

export async function testSupabaseConnection() {
  try {
    console.log('Testing Supabase connection...');
    
    // Test basic connection with a simple query
    const { data: testData, error: testError } = await supabase
      .from('profiles')
      .select('id')
      .limit(1);
    
    if (testError) {
      console.error('Supabase connection test failed:', testError);
      console.error('Error details:', {
        message: testError.message,
        details: testError.details,
        hint: testError.hint,
        code: testError.code
      });
      return false;
    }
    
    console.log('Supabase connection successful, data:', testData);
    return true;
  } catch (error) {
    console.error('Supabase connection error:', error);
    return false;
  }
}

export async function testProfileAccess(userId: string) {
  try {
    console.log('Testing profile access for user:', userId);
    
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) {
      console.error('Profile access test failed:', error);
      console.error('Error details:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      });
      return { success: false, error };
    }
    
    console.log('Profile access successful:', data);
    return { success: true, data };
  } catch (error) {
    console.error('Profile access error:', error);
    return { success: false, error };
  }
}

export async function testBasicConnection() {
  try {
    console.log('Testing basic Supabase connection...');
    
    // Test with a very simple query that should work
    const { data, error } = await supabase
      .from('profiles')
      .select('id')
      .limit(1);
    
    if (error) {
      console.error('Basic connection test failed:', error);
      console.error('Error details:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      });
      return false;
    }
    
    console.log('Basic connection successful, found', data?.length || 0, 'profiles');
    return true;
  } catch (error) {
    console.error('Basic connection error:', error);
    return false;
  }
}

export async function testSimpleConnection() {
  try {
    console.log('Testing simple Supabase connection...');
    
    // Just test if we can connect to Supabase
    const { data: { user } } = await supabase.auth.getUser();
    
    if (user) {
      console.log('Simple connection successful, user found:', user.email);
      return true;
    } else {
      console.log('Simple connection successful, no user (this is ok)');
      return true;
    }
  } catch (error) {
    console.error('Simple connection error:', error);
    return false;
  }
} 