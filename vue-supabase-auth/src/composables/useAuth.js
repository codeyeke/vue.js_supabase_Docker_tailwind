import { ref, onMounted, onUnmounted } from 'vue'
import { supabase } from '../../supabase/config'

export function useAuth() {
  const user = ref(null)

  const checkSession = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    user.value = session?.user ?? null
  }

  // Supabase Auth-State Listener
  let authListener
  onMounted(() => {
    checkSession()
    authListener = supabase.auth.onAuthStateChange((event, session) => {
      user.value = session?.user ?? null
    })
  })

  onUnmounted(() => {
    authListener?.subscription.unsubscribe()
  })

  return { user }
}
