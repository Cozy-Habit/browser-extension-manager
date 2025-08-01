<script setup>
import { defineProps, watchEffect } from 'vue'

const { isActive } = defineProps({
  label: {
    required: true,
    type: String,
  },
  isActive: {
    required: true,
    type: Boolean,
  },
  onClick: {
    required: true,
    type: Function,
  },
})

watchEffect(() => {})
</script>

<template>
  <button :class="[$style.filter, { [$style['filter--active']]: isActive }]" @click="onClick">
    {{ label }}
  </button>
</template>

<style lang="scss" module>
.filter {
  padding: var(--spacing-xs) var(--spacing-md);
  color: var(--text-color);
  background-color: var(--filter-background-inactive);
  border: var(--card-outline);
  border-radius: var(--radius-xl);

  &:hover {
    cursor: pointer;
    background-color: var(--filter-background-inactive-hover);
  }

  &--active {
    background-color: var(--filter-background-active);
    color: var(--text-color-alt);
    &:hover {
      background-color: var(--filter-background-active-hover);
    }
  }
}
</style>
