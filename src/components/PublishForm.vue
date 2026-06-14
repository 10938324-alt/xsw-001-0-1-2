<script setup>
import { reactive, ref } from 'vue'
import { CATEGORIES, CONDITIONS, EXCHANGE_TYPES } from '../constants/options'
import { fileToBase64 } from '../utils/fileToBase64'

const props = defineProps({
  villagers: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['create'])

const form = reactive(createEmptyForm(props.villagers[0]?.id ?? ''))
const isReadingFile = ref(false)

async function handlePhoto(event) {
  const file = event.target.files?.[0]
  if (!file) return

  isReadingFile.value = true
  form.photo = await fileToBase64(file)
  isReadingFile.value = false
}

function submit() {
  emit('create', { ...form })
  Object.assign(form, createEmptyForm(form.ownerId))
}

function createEmptyForm(ownerId) {
  return {
    ownerId,
    name: '',
    category: '农具',
    condition: '较新',
    exchangeType: '现金',
    expected: '',
    contact: '',
    description: '',
    photo: ''
  }
}
</script>

<template>
  <form class="publish-form" @submit.prevent="submit">
    <h2>发布闲置物品</h2>

    <label>
      <span>发布者</span>
      <select v-model="form.ownerId" required>
        <option v-for="villager in villagers" :key="villager.id" :value="villager.id">
          {{ villager.name }} · {{ villager.village }}
        </option>
      </select>
    </label>

    <label>
      <span>物品名称</span>
      <input v-model.trim="form.name" required maxlength="32" placeholder="例如：旧木桌、喷雾器" />
    </label>

    <div class="form-grid">
      <label>
        <span>分类</span>
        <select v-model="form.category">
          <option v-for="category in CATEGORIES" :key="category">{{ category }}</option>
        </select>
      </label>
      <label>
        <span>新旧程度</span>
        <select v-model="form.condition">
          <option v-for="condition in CONDITIONS" :key="condition">{{ condition }}</option>
        </select>
      </label>
    </div>

    <label>
      <span>期望交换方式</span>
      <select v-model="form.exchangeType">
        <option v-for="type in EXCHANGE_TYPES" :key="type">{{ type }}</option>
      </select>
    </label>

    <label>
      <span>期望价格或交换物品</span>
      <input v-model.trim="form.expected" required maxlength="60" placeholder="例如：50元、换小推车、免费自取" />
    </label>

    <label>
      <span>联系方式</span>
      <input v-model.trim="form.contact" required maxlength="40" placeholder="姓名和电话" />
    </label>

    <label>
      <span>物品说明</span>
      <textarea v-model.trim="form.description" required rows="4" maxlength="140"></textarea>
    </label>

    <label class="file-input">
      <span>物品照片</span>
      <input accept="image/*" type="file" @change="handlePhoto" />
      <small>{{ isReadingFile ? '正在读取照片...' : '可选，照片会以 base64 存到本地浏览器' }}</small>
    </label>

    <div v-if="form.photo" class="preview-photo">
      <img :src="form.photo" alt="上传照片预览" />
    </div>

    <button type="submit" class="primary-action">登记到集市</button>
  </form>
</template>
