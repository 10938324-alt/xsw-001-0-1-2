<script setup>
defineProps({
  stats: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="stats-strip" aria-label="集市统计">
    <div>
      <strong>{{ stats.listed }}</strong>
      <span>登记物品</span>
    </div>
    <div>
      <strong>{{ stats.available }}</strong>
      <span>可交换</span>
    </div>
    <div>
      <strong>{{ stats.completed }}</strong>
      <span>已换出</span>
    </div>
    <div>
      <strong>{{ stats.reviewCount }}</strong>
      <span>邻里评价</span>
    </div>
  </section>
</template>
