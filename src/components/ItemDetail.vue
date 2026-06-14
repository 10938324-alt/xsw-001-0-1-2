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
  },
  intents: {
    type: Array,
    default: () => []
  },
  addIntent: {
    type: Function,
    required: true
  }
})

const emit = defineEmits(['status-change', 'review'])

const reviewerId = ref('')
const rating = ref(5)
const reviewContent = ref('')

const intentFromId = ref('')
const intentContent = ref('')
const intentError = ref('')
const intentSuccess = ref(false)

const reviewerOptions = computed(() => {
  if (!props.item) return []
  return props.villagers.filter((villager) => villager.id !== props.item.ownerId)
})

const isOwnerViewing = computed(() => {
  if (!props.item) return false
  return intentFromId.value === props.item.ownerId
})

const intentsWithVillagerInfo = computed(() => {
  return props.intents.map((intent) => {
    const fromVillager = props.villagers.find((v) => v.id === intent.fromVillagerId)
    return {
      ...intent,
      fromVillagerName: fromVillager?.name ?? '',
      fromVillagerPhone: fromVillager?.phone ?? '',
      fromVillagerVillage: fromVillager?.village ?? ''
    }
  })
})

watch(
  () => props.item?.id,
  () => {
    reviewerId.value = reviewerOptions.value[0]?.id ?? ''
    rating.value = 5
    reviewContent.value = ''
    intentFromId.value = reviewerOptions.value[0]?.id ?? ''
    intentContent.value = ''
    intentError.value = ''
    intentSuccess.value = false
  },
  { immediate: true }
)

function submitReview() {
  if (!props.item || !reviewerId.value || !reviewContent.value.trim()) return

  emit('review', {
    itemId: props.item.id,
    fromVillagerId: reviewerId.value,
    rating: rating.value,
    content: reviewContent.value.trim()
  })

  rating.value = 5
  reviewContent.value = ''
}

function submitIntent() {
  intentError.value = ''
  intentSuccess.value = false

  if (!props.item) return
  if (!intentFromId.value) {
    intentError.value = '请选择您的身份'
    return
  }
  if (!intentContent.value.trim()) {
    intentError.value = '请填写交换内容或出价'
    return
  }

  const result = props.addIntent({
    itemId: props.item.id,
    fromVillagerId: intentFromId.value,
    content: intentContent.value.trim()
  })

  if (!result.success) {
    intentError.value = result.error
    return
  }

  intentSuccess.value = true
  intentContent.value = ''
}

function hasUserSubmitted() {
  if (!props.item || !intentFromId.value) return false
  return props.intents.some(
    (intent) => intent.itemId === props.item.id && intent.fromVillagerId === intentFromId.value
  )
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

      <div class="intent-section">
        <h3>发起交换意向</h3>

        <label>
          <span>我是</span>
          <select v-model="intentFromId">
            <option v-for="villager in villagers" :key="villager.id" :value="villager.id">
              {{ villager.name }} · {{ villager.village }}
            </option>
          </select>
        </label>

        <template v-if="isOwnerViewing">
          <div class="owner-intents">
            <p class="section-tip">这是您发布的物品，以下是收到的交换意向：</p>

            <div v-if="intentsWithVillagerInfo.length === 0" class="empty-intents">
              暂时还没有人发起交换意向
            </div>

            <div v-else class="intent-list">
              <div v-for="intent in intentsWithVillagerInfo" :key="intent.id" class="intent-item">
                <div class="intent-header">
                  <strong>{{ intent.fromVillagerName }}</strong>
                  <span class="intent-date">{{ intent.createdAt }}</span>
                </div>
                <p class="intent-content">{{ intent.content }}</p>
                <div class="intent-contact">
                  <span>联系方式：{{ intent.fromVillagerPhone }}</span>
                </div>
              </div>
            </div>
          </div>
        </template>

        <template v-else>
          <label>
            <span>我准备交换或出价</span>
            <textarea
              v-model="intentContent"
              rows="3"
              maxlength="140"
              placeholder="描述您想用什么交换，或愿意出多少价格"
            ></textarea>
          </label>

          <p v-if="intentError" class="form-error">{{ intentError }}</p>
          <p v-if="intentSuccess" class="form-success">交换意向已提交，请等待发布者回复。</p>
          <p v-else-if="hasUserSubmitted()" class="form-tip">您已对该物品发起过交换意向</p>

          <button
            type="button"
            class="primary-action intent-btn"
            :disabled="hasUserSubmitted() || item.status === '已换出'"
            @click="submitIntent"
          >
            {{ hasUserSubmitted() ? '已发起意向' : '提交交换意向' }}
          </button>

          <p v-if="item.status === '已换出'" class="form-tip">该物品已换出，暂不能发起交换</p>
        </template>
      </div>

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
          <textarea v-model="reviewContent" rows="3" placeholder="比如：物品真实、取货方便、邻里爽快"></textarea>
        </label>
        <button type="submit" class="secondary-action">提交评价</button>
      </form>
    </template>
  </section>
</template>

<style scoped>
.intent-section {
  margin: 18px 0;
  padding: 16px;
  border: 1px solid rgba(80, 57, 34, 0.18);
  border-radius: 8px;
  background: rgba(255, 252, 240, 0.5);
  display: grid;
  gap: 12px;
}

.intent-section h3 {
  margin-bottom: 4px;
}

.section-tip {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}

.intent-btn {
  width: 100%;
}

.intent-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.form-error {
  margin: 0;
  color: var(--clay);
  font-size: 13px;
  font-weight: 700;
}

.form-success {
  margin: 0;
  color: var(--leaf);
  font-size: 13px;
  font-weight: 700;
}

.form-tip {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}

.owner-intents {
  display: grid;
  gap: 12px;
}

.empty-intents {
  padding: 20px;
  text-align: center;
  color: var(--muted);
  border: 1px dashed rgba(80, 57, 34, 0.24);
  border-radius: 8px;
  background: rgba(244, 236, 216, 0.6);
}

.intent-list {
  display: grid;
  gap: 10px;
  max-height: 280px;
  overflow-y: auto;
  padding-right: 4px;
}

.intent-item {
  padding: 12px;
  border: 1px solid rgba(80, 57, 34, 0.16);
  border-radius: 8px;
  background: rgba(255, 252, 240, 0.7);
}

.intent-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.intent-header strong {
  color: var(--ink);
}

.intent-date {
  color: var(--muted);
  font-size: 12px;
}

.intent-content {
  margin: 0 0 8px;
  color: var(--ink);
  font-size: 14px;
  line-height: 1.6;
}

.intent-contact {
  color: var(--clay);
  font-size: 13px;
  font-weight: 700;
}
</style>
