<script setup>
import ItemCard from './ItemCard.vue'

defineProps({
  items: {
    type: Array,
    required: true
  },
  selectedItemId: {
    type: String,
    default: ''
  },
  getOwner: {
    type: Function,
    required: true
  },
  getRating: {
    type: Function,
    required: true
  }
})

defineEmits(['select'])
</script>

<template>
  <section class="item-board" aria-label="物品列表">
    <ItemCard
      v-for="item in items"
      :key="item.id"
      :item="item"
      :owner="getOwner(item.ownerId)"
      :rating="getRating(item.id)"
      :selected="item.id === selectedItemId"
      @click="$emit('select', item.id)"
    />
    <div v-if="items.length === 0" class="empty-state">
      <strong>暂时没找到合适的旧物</strong>
      <span>换个分类、村名或关键词再看看。</span>
    </div>
  </section>
</template>
