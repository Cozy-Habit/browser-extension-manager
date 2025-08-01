<script setup>
import { ref } from 'vue'
import data from '../assets/data.json'
import Extension from './Extension.vue'
const extensionData = ref(new Set(data))
const checkedExtensions = ref()
const uncheckedExtensions = ref()

const handleRemove = (set) => {
  extensionData.value.delete(set)
}

const handleChecked = (set) => {
  checkedExtensions.add(set)
  uncheckedExtensions.delete(set)
}

const handleUnchecked = () => {
  checkedExtensions.delete(set)
  uncheckedExtensions.add(set)
}
</script>

<template>
  <div :class="[$style.extensionFeed]">
    <Extension
      v-for="(extension, index) in extensionData"
      v-bind:key="index"
      :description="extension.description"
      :name="extension.name"
      :img-src="extension.logo"
      :is-active="extension.isActive"
      :on-remove="() => handleRemove(extension)"
    />
  </div>
</template>

<style lang="scss" module>
.extensionFeed {
  display: grid;
  gap: var(--spacing-sm);
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}
</style>
