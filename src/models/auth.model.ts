export interface LoginRequest {
    username: string
    password: string
}

export interface SignupRequest extends LoginRequest {
    email: string
}

export interface LoginResponse {
    token: string
    username: string
    expiresIn: number
}

export interface AuthModel {
    token: string
    username: string
    expiresAt: number
}
