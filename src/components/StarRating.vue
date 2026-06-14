<script setup>
const model = defineModel({
  type: Number,
  default: 0
})

defineProps({
  value: {
    type: Number,
    default: 0
  },
  readonly: {
    type: Boolean,
    default: false
  }
})

function displayValue(value, modelValue, readonly) {
  return readonly ? value : modelValue
}
</script>

<template>
  <div class="star-rating" :class="{ readonly }" :aria-label="`${displayValue(value, model, readonly)}星`">
    <button
      v-for="star in 5"
      :key="star"
      type="button"
      :disabled="readonly"
      :class="{ filled: star <= Math.round(displayValue(value, model, readonly)) }"
      @click="model = star"
    >
      ★
    </button>
  </div>
</template>
