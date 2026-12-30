import type { SetDetailsResponse } from '@/models/set.model'
import { ApiService } from './api.service'

export class SetService {
    static getSetByName(setName: string) {
        const name = encodeURIComponent(setName)
        const url = setName.includes('/') || setName.includes(';') ? `/set?name=${name}` : `/set/${name}`
        return ApiService.useAxios<SetDetailsResponse>(url, 'get', undefined, 'none')
    }
}
