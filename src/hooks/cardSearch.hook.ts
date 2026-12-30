import type { CardModel } from "@/models/card.model"
import { CardService } from "@/services/card.service"
import { ref, computed } from "vue"
import { usePagination } from "./pagination.hook"

export function useCardSearch(pagination: ReturnType<typeof usePagination>) {
    const cards = ref<CardModel[]>([])
    const loading = ref(false)
    const searchError = ref('')
    let latestSearch = 0

    const search = ref('')
    const selectedType = ref('')
    const selectedArchetype = ref('')
    const selectedRace = ref('')
    const selectedAttribute = ref('')
    const selectedLevel = ref<number | ''>('')
    const selectedLinkval = ref<number | ''>('')
    const selectedScale = ref<number | ''>('')
    const selectedSortBy = ref('')
    const selectedSortDirection = ref<'ASC' | 'DESC'>('ASC')

    const showAdvancedFilters = ref(false)
    
    const cardTypes = ref<string[]>([])
    const archetypes = ref<string[]>([])
    const races = ref<string[]>([])
    const attributes = ref<string[]>([])
    const levels = computed(() => Array.from({ length: 14 }, (_, index) => index))
    const linkValues = computed(() => Array.from({ length: 6 }, (_, index) => index + 1))
    const scales = computed(() => Array.from({ length: 14 }, (_, index) => index))

    const hasSelectedType = computed(() => selectedType.value !== '')
    const isMonster = computed(() => selectedType.value.includes('Monster'))
    const isLink = computed(() => selectedType.value.includes('Link'))
    const isPendulum = computed(() => selectedType.value.includes('Pendulum'))
    const isSimpleType = computed(() =>
        selectedType.value.includes('Spell') ||
        selectedType.value.includes('Trap') ||
        selectedType.value.includes('Skill')
    )

    const sortOptions = computed(() => ['name', 'releaseDate', 'atk', 'def'])

    function sortOptionLabel(sortOption: string) {
        if (sortOption === 'name') return 'Name'
        if (sortOption === 'releaseDate') return 'Release date'
        
        return sortOption.toUpperCase()
    }

    
    async function loadCards() {
        const request = ++latestSearch
        loading.value = true
        searchError.value = ''

        try {
            const { data } = await CardService.getCards(
                search.value, pagination.currentPage.value - 1, pagination.pageSize, activeFilters()
            )
            if (request !== latestSearch) return
            cards.value = data.cards
            pagination.totalResults.value = data.totalElements
        } catch {
            if (request !== latestSearch) return
            cards.value = []
            pagination.totalResults.value = 0
            searchError.value = 'Could not load cards. Please try again.'
        } finally {
            if (request === latestSearch) loading.value = false
        }
    }

    function activeFilters() {
        return {
            type: selectedType.value || undefined,
            archetype: selectedArchetype.value || undefined,
            race: selectedRace.value || undefined,
            attribute: selectedAttribute.value || undefined,
            level: selectedLevel.value || undefined,
            linkval: selectedLinkval.value || undefined,
            scale: selectedScale.value || undefined,
            sortBy: selectedSortBy.value || undefined,
            sortDirection: selectedSortBy.value ? selectedSortDirection.value : undefined
        }
    }

    async function loadFilterOptions() {
        const [typesRsp, archetypesRsp, attributesRsp] = await Promise.allSettled([
            CardService.getCardTypes(),
            CardService.getCardArchetypes(),
            CardService.getCardAttributes()
        ])

        if (typesRsp.status === 'fulfilled') {
            cardTypes.value = typesRsp.value.data
        }

        if (archetypesRsp.status === 'fulfilled') {
            archetypes.value = archetypesRsp.value.data
        }

        if (attributesRsp.status === 'fulfilled') {
            attributes.value = attributesRsp.value.data
        }
    }

    async function loadRaces() {
        races.value = []

        const type = selectedType.value
        if (!type) return

        try {
            const rsp = await CardService.getCardRaces(type)
            if (type === selectedType.value) races.value = rsp.data
        } catch (e) {
            if (type === selectedType.value) races.value = []
        }
    }

    async function applyFilters() {
        if (pagination.currentPage.value !== 1) {
            pagination.currentPage.value = 1
            return
        }

        await loadCards()
    }

    async function resetFilters() {
        search.value = ''
        selectedType.value = ''
        selectedArchetype.value = ''
        selectedRace.value = ''
        selectedAttribute.value = ''
        selectedLevel.value = ''
        selectedLinkval.value = ''
        selectedScale.value = ''
        selectedSortBy.value = ''
        selectedSortDirection.value = 'ASC'
        showAdvancedFilters.value = false
        races.value = []
        
        if (pagination.currentPage.value !== 1) {
            pagination.currentPage.value = 1
            return
        }

        await loadCards()
    }

    function resetTypeSpecificFilters() {
        selectedRace.value = ''
        selectedAttribute.value = ''
        selectedLevel.value = ''
        selectedLinkval.value = ''
        selectedScale.value = ''
    }

    return {
        cards,
        loading,
        searchError,
        search,
        selectedType,
        selectedArchetype,
        selectedRace,
        selectedAttribute,
        selectedLevel,
        selectedLinkval,
        selectedScale,
        selectedSortBy,
        selectedSortDirection,
        showAdvancedFilters,
        cardTypes,
        archetypes,
        races,
        attributes,
        levels,
        linkValues,
        scales,
        hasSelectedType,
        isMonster,
        isLink,
        isPendulum,
        isSimpleType,
        sortOptions,
        sortOptionLabel,
        loadCards,
        loadFilterOptions,
        loadRaces,
        applyFilters,
        resetFilters,
        resetTypeSpecificFilters,
    }
}
