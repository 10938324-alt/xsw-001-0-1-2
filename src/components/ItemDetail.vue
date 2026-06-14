<script setup>
import { computed, ref, watch } from 'vue'
import { STATUSES } from '../constants/options'
import StarRating from './StarRating.vue'

const props = defineProps({
  item: {
    type: Object,
    default: null
  },
  owner: {
    type: Object,
    default: null
  },
  averageRating: {
    type: Number,
    default: 0
  },
  villagers: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['status-change', 'review'])

const reviewerId = ref('')
const rating = ref(5)
const content = ref('')

const reviewerOptions = computed(() => {
  if (!props.item) return []
  return props.villagers.filter((villager) => villager.id !== props.item.ownerId)
})

watch(
  () => props.item?.id,
  () => {
    reviewerId.value = reviewerOptions.value[0]?.id ?? ''
    rating.value = 5
    content.value = ''
  },
  { immediate: true }
)

function submitReview() {
  if (!props.item || !reviewerId.value || !content.value.trim()) return

  emit('review', {
    itemId: props.item.id,
    fromVillagerId: reviewerId.value,
    rating: rating.value,
    content: content.value.trim()
  })

  rating.value = 5
  content.value = ''
}
</script>

<template>
  <section class="detail-panel">
    <div v-if="!item" class="empty-state">
      <strong>请选择一个物品</strong>
      <span>左侧列表会显示当前村民发布的交换信息。</span>
    </div>

    <template v-else>
      <div class="detail-photo">
        <img v-if="item.photo" :src="item.photo" :alt="item.name" />
        <span v-else>{{ item.category }}</span>
      </div>

      <div class="detail-heading">
        <div>
          <p class="eyebrow">{{ item.village }} · {{ item.category }}</p>
          <h2>{{ item.name }}</h2>
        </div>
        <span class="status-pill" :class="{ traded: item.status === '已换出' }">{{ item.status }}</span>
      </div>

      <p class="detail-description">{{ item.description }}</p>

      <dl class="detail-list">
        <div>
          <dt>新旧程度</dt>
          <dd>{{ item.condition }}</dd>
        </div>
        <div>
          <dt>交换方式</dt>
          <dd>{{ item.exchangeType }}</dd>
        </div>
        <div>
          <dt>期望</dt>
          <dd>{{ item.expected }}</dd>
        </div>
        <div>
          <dt>联系人</dt>
          <dd>{{ item.contact }}</dd>
        </div>
        <div>
          <dt>发布者</dt>
          <dd>{{ owner?.name }} · 已成功 {{ owner?.successCount ?? 0 }} 次</dd>
        </div>
      </dl>

      <div class="detail-rating">
        <StarRating :value="averageRating" readonly />
        <span>{{ averageRating ? `平均 ${averageRating} 分` : '还没有评价' }}</span>
      </div>

      <label class="status-control">
        <span>物品状态</span>
        <select :value="item.status" @change="$emit('status-change', item.id, $event.target.value)">
          <option v-for="status in STATUSES" :key="status">{{ status }}</option>
        </select>
      </label>

      <form class="review-form" @submit.prevent="submitReview">
        <h3>交换后评价</h3>
        <label>
          <span>评价人</span>
          <select v-model="reviewerId">
            <option v-for="villager in reviewerOptions" :key="villager.id" :value="villager.id">
              {{ villager.name }} · {{ villager.village }}
            </option>
          </select>
        </label>
        <label>
          <span>打分</span>
          <StarRating v-model="rating" />
        </label>
        <label>
          <span>简短评价</span>
          <textarea v-model="content" rows="3" placeholder="比如：物品真实、取货方便、邻里爽快"></textarea>
        </label>
        <button type="submit" class="secondary-action">提交评价</button>
      </form>
    </template>
  </section>
</template>
