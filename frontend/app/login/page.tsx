'use client'

import { supabase } from '../lib/supabaseClient'

export default function LoginPage() {
  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
    })
    if (error) console.error('Login error:', error.message)
}

return (
    <button onClick={handleLogin}>
        Googleでログイン
    </button>
)
}