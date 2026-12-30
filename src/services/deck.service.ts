import { ApiService } from "./api.service";
import type { DeckDetailsResponse, DeckMetadataInput, DeckPage, DeckRequest, DeckSummaryModel } from "@/models/deck.model";


export class DeckService {
    static async getDecks(
        name: string,
        sortBy: 'createdAt' | 'viewCount',
        pageNumber: number,
        pageSize: number
    ) {
        const params = new URLSearchParams({
            name: name.trim(),
            sortBy,
            pageNumber: String(pageNumber),
            pageSize: String(pageSize)
        })

        return ApiService.useAxios<DeckPage>(`/deck?${params}`, 'get', undefined, 'none')
    }

    static getMyDecks(pageNumber: number, pageSize: number) {
        return ApiService.useAxios<DeckPage>(`/deck/my?pageNumber=${pageNumber}&pageSize=${pageSize}`)
    }

    static async getDeckById(id: number) {
        return ApiService.useAxios<DeckDetailsResponse>(`/deck/${id}`, 'get', undefined, 'optional')
    }

    static async copyDeck(id: number) {
        return ApiService.useAxios<DeckSummaryModel>(`/deck/${id}/copy`, 'post')
    }

    static createDeck(request: DeckRequest) {
        return ApiService.useAxios<DeckSummaryModel>('/deck', 'post', request)
    }

    static updateDeck(id: number, request: DeckRequest) {
        return ApiService.useAxios<DeckSummaryModel>(`/deck/${id}`, 'put', request)
    }

    static async updateMetadata(id: number, obj: DeckMetadataInput) {
        return ApiService.useAxios<DeckSummaryModel>(`/deck/${id}`, 'patch', obj)
    }

    static async deleteDeck(id: number) {
        return ApiService.useAxios<void>(`/deck/${id}`, 'delete')
    }
}
