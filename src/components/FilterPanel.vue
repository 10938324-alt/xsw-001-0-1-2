<script setup>
import { CATEGORIES, STATUSES, VILLAGES } from '../constants/options'

const model = defineModel({
  type: Object,
  required: true
})
</script>

<template>
  <section class="filter-panel" aria-label="筛选物品">
    <label>
      <span>找什么</span>
      <input v-model="model.keyword" type="search" placeholder="锄头、椅子、电器..." />
    </label>

    <label>
      <span>分类</span>
      <select v-model="model.category">
        <option>全部</option>
        <option v-for="category in CATEGORIES" :key="category">{{ category }}</option>
      </select>
    </label>

    <label>
      <span>所在村</span>
      <select v-model="model.village">
        <option v-for="village in VILLAGES" :key="village">{{ village }}</option>
      </select>
    </label>

    <label>
      <span>状态</span>
      <select v-model="model.status">
        <option>全部</option>
        <option v-for="status in STATUSES" :key="status">{{ status }}</option>
      </select>
    </label>
  </section>
</template>
