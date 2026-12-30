export interface CardModel {
    id: number
    name: string
    type: string
    description: string
    atk?: number | null
    def?: number | null
    level?: number | null
    race: string 
    attribute?: string | null
    archetype?: string | null
    scale?: number | null
    linkval?: number | null
    tcgDate?: string | null
}

export interface CardPage {
    cards: CardModel[]
    totalPages: number
    totalElements: number
}
