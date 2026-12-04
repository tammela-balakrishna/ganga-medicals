import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const supabase = url && key ? createClient(url, key) : null

export async function getSupabaseSession() {
  if (!supabase) return null

  const params = new URLSearchParams(window.location.search)
  const code = params.get('code')

  if (code) {
    const { data: exchangeData, error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error && exchangeData?.session) {
      // Clean ?code= out of the address bar after exchanging
      params.delete('code')
      const nextSearch = params.toString()
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`
      window.history.replaceState({}, '', nextUrl)
      return exchangeData.session
    }
  }

  const { data } = await supabase.auth.getSession()
  return data.session
}
