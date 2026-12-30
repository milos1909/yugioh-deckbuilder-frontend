import type { CardModel, CardPage } from '@/models/card.model'
import type { DeckSummaryModel } from '@/models/deck.model'
import type { SetPage } from '@/models/set.model'
import { ApiService } from './api.service'

export class CardService {
    static getCards(searchTerm: string, pageNumber: number, pageSize: number,
                    filters: Record<string, string | number | undefined>) {
        const params = new URLSearchParams({
            searchTerm: searchTerm.trim(),
            pageNumber: String(pageNumber),
            pageSize: String(pageSize)
        })
        for (const [key, value] of Object.entries(filters)) {
            if (value !== undefined) params.set(key, String(value))
        }
        return ApiService.useAxios<CardPage>(`/card/get-page-list?${params}`, 'get', undefined, 'none')
    }

    static getCardById(id: number) {
        return ApiService.useAxios<CardModel>(`/card/${id}`, 'get', undefined, 'none')
    }

    static getCardTypes() {
        return ApiService.useAxios<string[]>('/card/types', 'get', undefined, 'none')
    }

    static getCardArchetypes() {
        return ApiService.useAxios<string[]>('/card/archetypes', 'get', undefined, 'none')
    }

    static getCardRaces(type: string) {
        return ApiService.useAxios<string[]>(`/card/races?type=${encodeURIComponent(type)}`, 'get', undefined, 'none')
    }

    static getCardAttributes() {
        return ApiService.useAxios<string[]>('/card/attributes', 'get', undefined, 'none')
    }

    static getDecksByCard(cardId: number, limit: number) {
        return ApiService.useAxios<{ decks: DeckSummaryModel[] }>(
            `/card/${cardId}/decks?limit=${limit}`, 'get', undefined, 'none'
        )
    }

    static getSetsByCard(cardId: number, pageNumber: number, pageSize: number) {
        const params = new URLSearchParams({
            pageNumber: String(pageNumber),
            pageSize: String(pageSize)
        })

        return ApiService.useAxios<SetPage>(`/card/${cardId}/sets?${params}`, 'get', undefined, 'none')
    }
}
