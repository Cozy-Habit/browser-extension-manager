<script setup>
import { defineProps, watchEffect } from 'vue'
const { onChecked, onUnchecked, isActive } = defineProps({
  isActive: {
    type: Boolean,
    default: false,
  },
  onChecked: {
    type: Function,
    require: true,
  },
  onUnchecked: {
    type: Function,
    require: true,
  },
})

watchEffect(() => {
  //   if (isActive) onChecked()
  //   else onUnchecked()
})
</script>

<template>
  <label :class="$style.toggle">
    <input type="checkbox" :checked="isActive" :class="$style.toggle__input" />
    <span :class="$style.toggle__slider"></span>
  </label>
</template>

<style lang="scss" module>
.toggle {
  position: relative;
  border: none;
  background: transparent;
  font-size: 1.5rem;
  cursor: pointer;
  transition: transform 0.2s ease;
  border-radius: var(--radius-xl);
  width: 3rem;
  height: 1.5rem;

  &__input {
    opacity: 0;
    width: 0;
    height: 0;

    &:checked + .toggle__slider {
      background-color: var(--toggle-background-active);
      &:hover {
        background-color: var(--toggle-background-active-hover);
      }
    }
    &:checked + .toggle__slider::before {
      transform: translateX(24px);
    }
  }

  &__slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: var(--toggle-background-inactive);
    border-radius: var(--radius-xl);
    // transition: background-color 0.4s;

    &::before {
      content: '';
      position: absolute;
      height: var(--spacing-md);
      width: var(--spacing-md);
      left: var(--spacing-xxs);
      bottom: var(--spacing-xxs);
      background-color: white;
      transition: transform 0.3s ease;
      border-radius: var(--radius-xl);
    }
    &:hover {
      background-color: var(--toggle-background-inactive-hover);
    }
  }
}
</style>
