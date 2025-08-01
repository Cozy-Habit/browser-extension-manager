<script setup>
import { defineProps, watch } from 'vue'
import Toggle from './Toggle.vue'

const prop = defineProps({
  name: {
    required: true,
    type: String,
  },
  description: {
    required: true,
    type: String,
  },
  isActive: {
    type: Boolean,
  },
  imgSrc: {
    required: true,
    type: String,
  },
  onRemove: {
    type: Function,
    required: true,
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

watch(
  () => prop.isActive,
  (newVal) => console.log(newVal),
)
</script>

<template>
  <div :class="[$style.extension]">
    <div :class="[$style.extension__data]">
      <img :src="imgSrc" />
      <div :class="[$style.extension__text]">
        <h2>{{ name }}</h2>
        <p>{{ description }}</p>
      </div>
    </div>
    <div :class="[$style.extension__actions]">
      <button :class="[$style.extension__removeButton]" @click="onRemove">Remove</button>
      <Toggle @on-checked="onChecked" :is-active="isActive" />
    </div>
  </div>
</template>

<style lang="scss" module>
.extension {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 150px;
  padding: var(--spacing-md);
  background-color: var(--card-background-color);
  border-radius: var(--radius-lg);
  border: var(--card-outline);

  &__data {
    gap: var(--spacing-md);
    display: flex;
    justify-content: space-between;
    align-items: start;
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
  }

  &__actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__removeButton {
    color: inherit;
    padding: var(--spacing-xs) var(--spacing-md);
    background-color: var(--card-background-color);
    border: var(--card-outline);
    border-radius: var(--radius-xl);
    &:hover {
      background-color: var(--card-background-color-alt);
      cursor: pointer;
    }
  }
}
</style>
