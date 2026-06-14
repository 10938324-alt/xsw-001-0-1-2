import { computed, ref, watch } from 'vue'
import { seedItems, seedReviews, seedVillagers } from '../data/seedData'
import { loadState, saveState } from '../services/storage'

const initialState = loadState({
  items: seedItems,
  villagers: seedVillagers,
  reviews: seedReviews
})

export function useMarketplace() {
  const items = ref(initialState.items)
  const villagers = ref(initialState.villagers)
  const reviews = ref(initialState.reviews)

  watch(
    [items, villagers, reviews],
    () => {
      saveState({
        items: items.value,
        villagers: villagers.value,
        reviews: reviews.value
      })
    },
    { deep: true }
  )

  const completedItems = computed(() => items.value.filter((item) => item.status === '已换出'))

  const marketStats = computed(() => ({
    listed: items.value.length,
    available: items.value.filter((item) => item.status === '可交换').length,
    completed: completedItems.value.length,
    reviewCount: reviews.value.length
  }))

  const leaderboard = computed(() => {
    return villagers.value
      .map((villager) => {
        const receivedReviews = reviews.value.filter((review) => review.toVillagerId === villager.id)
        const averageRating = average(receivedReviews.map((review) => review.rating))
        const goodRate =
          receivedReviews.length === 0
            ? 0
            : receivedReviews.filter((review) => review.rating >= 4).length / receivedReviews.length
        const score = villager.successCount * 10 + goodRate * 20 + averageRating * 4

        return {
          ...villager,
          averageRating,
          goodRate,
          score
        }
      })
      .sort((a, b) => b.score - a.score)
  })

  function addItem(payload) {
    const owner = villagers.value.find((villager) => villager.id === payload.ownerId)
    const created = {
      ...payload,
      id: `item-${crypto.randomUUID()}`,
      village: owner?.village ?? payload.village,
      status: '可交换',
      createdAt: new Date().toISOString().slice(0, 10)
    }

    items.value = [created, ...items.value]
    return created
  }

  function updateItemStatus(itemId, status) {
    items.value = items.value.map((item) => {
      if (item.id !== itemId) return item

      if (item.status !== '已换出' && status === '已换出') {
        incrementSuccess(item.ownerId)
      }

      return { ...item, status }
    })
  }

  function addReview(payload) {
    const item = items.value.find((candidate) => candidate.id === payload.itemId)
    if (!item) return

    reviews.value = [
      {
        ...payload,
        id: `review-${crypto.randomUUID()}`,
        toVillagerId: item.ownerId,
        createdAt: new Date().toISOString().slice(0, 10)
      },
      ...reviews.value
    ]
  }

  function getOwner(ownerId) {
    return villagers.value.find((villager) => villager.id === ownerId)
  }

  function getItemAverageRating(itemId) {
    return average(reviews.value.filter((review) => review.itemId === itemId).map((review) => review.rating))
  }

  function incrementSuccess(villagerId) {
    villagers.value = villagers.value.map((villager) => {
      if (villager.id !== villagerId) return villager
      return { ...villager, successCount: villager.successCount + 1 }
    })
  }

  return {
    items,
    villagers,
    reviews,
    addItem,
    addReview,
    updateItemStatus,
    getOwner,
    getItemAverageRating,
    leaderboard,
    marketStats
  }
}

function average(values) {
  if (!values.length) return 0
  return Number((values.reduce((total, value) => total + value, 0) / values.length).toFixed(1))
}
