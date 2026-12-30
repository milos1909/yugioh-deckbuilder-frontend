import type { AuthModel, LoginResponse } from '@/models/auth.model'
import { ref } from 'vue'

const AUTH_KEY = 'deckbuilder_auth'
export const auth = ref<AuthModel | null>(null)
let expiryTimer: number | undefined

function setSession(session: AuthModel | null) {
    window.clearTimeout(expiryTimer)
    auth.value = session
    if (session) {
        expiryTimer = window.setTimeout(clearAuth, session.expiresAt - Date.now())
    }
}

export function saveAuth({ token, username, expiresIn }: LoginResponse) {
    const session = { token, username, expiresAt: Date.now() + expiresIn }
    localStorage.setItem(AUTH_KEY, JSON.stringify(session))
    setSession(session)
}

export function clearAuth() {
    localStorage.removeItem(AUTH_KEY)
    setSession(null)
}

function restoreAuth() {
    const stored = localStorage.getItem(AUTH_KEY)
    if (!stored) return setSession(null)

    try {
        const session: AuthModel = JSON.parse(stored)
        if (session?.token && session.username && session.expiresAt > Date.now()) {
            return setSession(session)
        }
    } catch {
        // Discard unreadable session data.
    }
    clearAuth()
}

restoreAuth()
window.addEventListener('storage', event => {
    if (event.key === AUTH_KEY || event.key === null) restoreAuth()
})
