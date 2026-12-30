<script lang="ts" setup>
import DeckPreviewCard from '@/components/DeckPreviewCard.vue'
import Loading from '@/components/Loading.vue'
import PaginationControls from '@/components/PaginationControls.vue'
import { useAuth } from '@/hooks/auth.hook'
import { usePagination } from '@/hooks/pagination.hook'
import type { UserModel } from '@/models/user.model'
import type { DeckSummaryModel } from '@/models/deck.model'
import { DeckService } from '@/services/deck.service'
import { UserService } from '@/services/user.service'
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const { auth } = useAuth()

const user = ref<UserModel | null>(null)
const loading = ref(true)
const loadError = ref(false)
const deletingDeckId = ref<number | null>(null)

const decks = ref<DeckSummaryModel[]>([])
const { pageSize, currentPage, totalResults, totalPages, nextPage, previousPage } = usePagination(12)

async function loadProfile() {
    const session = auth.value
    if (!session) {
        await router.replace('/login')
        return
    }

    loading.value = true
    loadError.value = false
    try {
        const [profile, page] = await Promise.all([
            user.value ?? UserService.getProfile().then(response => response.data),
            DeckService.getMyDecks(currentPage.value - 1, pageSize)
        ])
        if (session !== auth.value) return
        user.value = profile
        decks.value = page.data.decks
        totalResults.value = page.data.totalElements
    } catch {
        loadError.value = true
    } finally {
        loading.value = false
    }
}

async function deleteDeck(deck: DeckSummaryModel) {
    if (!user.value || deletingDeckId.value) return
    if (!confirm(`Delete "${deck.name}" from your collection?`)) return

    deletingDeckId.value = deck.id

    try {
        await DeckService.deleteDeck(deck.id)
        if (decks.value.length === 1 && currentPage.value > 1) {
            previousPage()
        } else {
            await loadProfile()
        }
    } catch {
        alert('Deck could not be deleted.')
    } finally {
        deletingDeckId.value = null
    }
}

watch(auth, () => {
    user.value = null
    decks.value = []
    currentPage.value = 1
})
watch([auth, currentPage], loadProfile, { immediate: true })
</script>

<template>
    <div class="profile-page">
        <div v-if="loading" class="profile-state">
            <Loading />
        </div>

        <div v-else-if="loadError || !user" class="profile-state">
            <div class="text-center">
                <i class="fa-solid fa-circle-exclamation state-icon"></i>
                <h1 class="h4 fw-bold">Profile could not be loaded</h1>
                <p class="text-secondary mb-0">Please try again.</p>
                <button class="btn btn-outline-primary btn-sm mt-3" @click="loadProfile">Retry</button>
            </div>
        </div>

        <template v-else>
            <section class="profile-overview">
                <div class="container profile-overview-inner">
                    <div class="identity-block">
                        <div class="profile-avatar" aria-hidden="true">
                            {{ user.username.charAt(0).toUpperCase() }}
                        </div>
                        <div>
                            <p class="section-label mb-1">My account</p>
                            <h1 class="h2 fw-bold mb-1">{{ user.username }}</h1>
                            <p class="text-secondary mb-0">{{ user.email }}</p>
                        </div>
                    </div>

                    <div class="profile-stat">
                        <strong>{{ totalResults }}</strong>
                        <span>Decks</span>
                    </div>
                </div>
            </section>

            <main class="container profile-content">
                <section class="profile-section">
                    <div class="section-heading">
                        <div>
                            <p class="section-label mb-1">Collection</p>
                            <h2 class="h4 fw-bold mb-0">My Decks</h2>
                        </div>
                        <RouterLink to="/deckbuilder" class="btn btn-primary btn-sm">
                            <i class="fa-solid fa-plus"></i>
                            New deck
                        </RouterLink>
                    </div>

                    <div v-if="decks.length" class="deck-list">
                        <DeckPreviewCard
                            v-for="deck in decks"
                            :key="deck.id"
                            :deck="deck"
                            date-label="Updated"
                            :date-value="deck.updatedAt || deck.createdAt"
                            show-visibility
                            show-delete-action
                            :deleting="deletingDeckId === deck.id"
                            @delete="deleteDeck"
                        />
                    </div>

                    <div v-else class="empty-section">
                        <i class="fa-solid fa-layer-group"></i>
                        <div>
                            <h3 class="h6 fw-bold mb-1">No saved decks yet</h3>
                            <p class="text-secondary mb-0">Your saved decks will appear here.</p>
                        </div>
                    </div>

                    <PaginationControls
                        v-if="totalPages > 1"
                        class="mt-4"
                        :current-page="currentPage"
                        :total-pages="totalPages"
                        :total-results="totalResults"
                        @previous="previousPage"
                        @next="nextPage"
                    />
                </section>
            </main>
        </template>
    </div>
</template>

<style scoped>
.profile-page {
    background: #f5f6f8;
    flex: 1;
}

.profile-state {
    align-items: center;
    display: flex;
    justify-content: center;
    min-height: 520px;
}

.state-icon {
    color: #64748b;
    font-size: 2rem;
    margin-bottom: 0.75rem;
}

.profile-overview {
    background: #ffffff;
    border-bottom: 1px solid #dfe4ec;
}

.profile-overview-inner {
    align-items: center;
    display: flex;
    gap: 2rem;
    justify-content: space-between;
    padding-bottom: 2rem;
    padding-top: 2rem;
}

.identity-block {
    align-items: center;
    display: flex;
    gap: 1rem;
    min-width: 0;
}

.profile-avatar {
    align-items: center;
    background: #212529;
    border-radius: 6px;
    color: #ffffff;
    display: flex;
    flex: 0 0 64px;
    font-size: 1.65rem;
    font-weight: 800;
    height: 64px;
    justify-content: center;
}

.section-label {
    color: #64748b;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0;
    text-transform: uppercase;
}

.profile-stat {
    border-left: 1px solid #dfe4ec;
    display: flex;
    flex-direction: column;
    min-width: 120px;
    padding: 0.35rem 1.25rem;
}

.profile-stat strong {
    color: #172033;
    font-size: 1.1rem;
}

.profile-stat span {
    color: #64748b;
    font-size: 0.8rem;
}

.profile-content {
    padding-bottom: 3rem;
    padding-top: 2rem;
}

.section-heading {
    align-items: center;
    display: flex;
    gap: 1rem;
    justify-content: space-between;
    margin-bottom: 1rem;
}

.deck-list {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.empty-section {
    align-items: center;
    background: #ffffff;
    border: 1px dashed #cbd5e1;
    border-radius: 6px;
    display: flex;
    gap: 0.85rem;
    min-height: 110px;
    padding: 1.25rem;
}

.empty-section > i {
    color: #64748b;
    font-size: 1.5rem;
}

@media (max-width: 991.98px) {
    .deck-list {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 575.98px) {
    .profile-overview-inner,
    .profile-content {
        padding-left: 1rem;
        padding-right: 1rem;
    }

    .profile-overview-inner {
        align-items: flex-start;
        flex-direction: column;
        gap: 1rem;
    }

    .profile-stat {
        display: block;
        border: 0;
        padding: 0;
    }

    .deck-list {
        grid-template-columns: 1fr;
    }

}
</style>
