<script setup>
defineEmits(['publish'])
</script>

<template>
  <header class="app-header">
    <div>
      <p class="eyebrow">村口信息栏</p>
      <h1>乡村旧物集市</h1>
      <p class="subtitle">闲置农具、家具、小家电和日用物件，在邻里之间重新派上用场。</p>
    </div>
    <button type="button" class="primary-action" @click="$emit('publish')">发布物品</button>
  </header>
</template>
