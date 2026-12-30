import type { CardModel } from './card.model'

export interface SetModel {
  id: number
  setName: string
  setCode: string
  numOfCards: number
  tcgDate: string | null
}

export interface SetPage {
  sets: SetModel[]
  count: number
  totalPages: number
}

export interface RarityGroup {
  rarity: string
  rarityCode: string | null
  cards: CardModel[]
}

export interface SetDetailsResponse {
  set_details: SetModel
  rarity_groups: RarityGroup[]
}
