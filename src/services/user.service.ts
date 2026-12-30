import type { LoginRequest, LoginResponse, SignupRequest } from '@/models/auth.model'
import type { UserModel } from '@/models/user.model'
import { ApiService } from './api.service'

export class UserService {
    static getProfile() {
        return ApiService.useAxios<UserModel>('/user/profile')
    }

    static login(credentials: LoginRequest) {
        return ApiService.useAxios<LoginResponse>('/auth/login', 'post', credentials, 'none')
    }

    static register(account: SignupRequest) {
        return ApiService.useAxios<{ emailVerificationRequired: boolean }>('/auth/signup', 'post', account, 'none')
    }

    static verifyEmail(code: number) {
        return ApiService.useAxios<void>(`/auth/verify/${code}`, 'put', undefined, 'none')
    }
}
