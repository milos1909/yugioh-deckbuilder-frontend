import axios from 'axios'
import { auth, clearAuth } from './auth.service'

type AuthMode = 'required' | 'optional' | 'none'
type HttpMethod = 'get' | 'post' | 'put' | 'patch' | 'delete'

const client = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
    headers: { Accept: 'application/json' }
})

export class ApiService {
    static async useAxios<T = any>(
        url: string,
        method: HttpMethod = 'get',
        payload?: unknown,
        authMode: AuthMode = 'required'
    ) {
        const token = authMode === 'none' ? null : auth.value?.token
        const rsp = await client.request<T>({
            url,
            method,
            headers: token ? { Authorization: `Bearer ${token}` } : {},
            data: payload,
            validateStatus: () => true
        })

        if (rsp.status >= 200 && rsp.status < 300) return rsp
        if (rsp.status === 401 && token && token === auth.value?.token) clearAuth()

        const error = rsp.data as { message?: string, detail?: string } | undefined
        throw new Error(error?.message ?? error?.detail ?? `Status code: ${rsp.status}`)
    }
}
