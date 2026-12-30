import type { LoginRequest } from '@/models/auth.model'
import { auth, clearAuth, saveAuth } from '@/services/auth.service'
import { UserService } from '@/services/user.service'
import { useRouter } from 'vue-router'

export function useAuth() {
    const router = useRouter()

    async function login(credentials: LoginRequest) {
        const { data } = await UserService.login(credentials)
        saveAuth(data)
        await router.replace('/')
    }

    function logout(e: Error | null = null) {
        if (e) alert(e.message)
        clearAuth()
        router.replace('/')
    }

    return { login, logout, auth }
}
