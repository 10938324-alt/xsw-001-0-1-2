import { computed, ref, watch } from 'vue'
import { seedItems, seedReviews, seedVillagers, seedIntents } from '../data/seedData'
import { loadState, saveState } from '../services/storage'

const initialState = loadState({
  items: seedItems,
  villagers: seedVillagers,
  reviews: seedReviews,
  intents: seedIntents
})

export function useMarketplace() {
  const items = ref(initialState.items)
  const villagers = ref(initialState.villagers)
  const reviews = ref(initialState.reviews)
  const intents = ref(initialState.intents)

  watch(
    [items, villagers, reviews, intents],
    () => {
      saveState({
        items: items.value,
        villagers: villagers.value,
        reviews: reviews.value,
        intents: intents.value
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

  function addIntent(payload) {
    const existing = intents.value.find(
      (intent) => intent.itemId === payload.itemId && intent.fromVillagerId === payload.fromVillagerId
    )
    if (existing) {
      return { success: false, error: '您已对该物品发起过交换意向，请等待发布者回复。' }
    }

    const created = {
      ...payload,
      id: `intent-${crypto.randomUUID()}`,
      createdAt: new Date().toISOString().slice(0, 10)
    }

    intents.value = [created, ...intents.value]
    return { success: true, intent: created }
  }

  function getIntentsByItemId(itemId) {
    return intents.value.filter((intent) => intent.itemId === itemId)
  }

  function getIntentsByOwnerId(ownerId) {
    const ownerItems = items.value.filter((item) => item.ownerId === ownerId)
    const ownerItemIds = new Set(ownerItems.map((item) => item.id))
    return intents.value
      .filter((intent) => ownerItemIds.has(intent.itemId))
      .map((intent) => {
        const item = items.value.find((i) => i.id === intent.itemId)
        const fromVillager = villagers.value.find((v) => v.id === intent.fromVillagerId)
        return { ...intent, itemName: item?.name ?? '', fromVillagerName: fromVillager?.name ?? '', fromVillagerPhone: fromVillager?.phone ?? '' }
      })
  }

  function hasUserSubmittedIntent(itemId, villagerId) {
    return intents.value.some(
      (intent) => intent.itemId === itemId && intent.fromVillagerId === villagerId
    )
  }

  return {
    items,
    villagers,
    reviews,
    intents,
    addItem,
    addReview,
    updateItemStatus,
    getOwner,
    getItemAverageRating,
    leaderboard,
    marketStats,
    addIntent,
    getIntentsByItemId,
    getIntentsByOwnerId,
    hasUserSubmittedIntent
  }
}

function average(values) {
  if (!values.length) return 0
  return Number((values.reduce((total, value) => total + value, 0) / values.length).toFixed(1))
}
