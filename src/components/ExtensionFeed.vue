<script setup>
import { useFilter } from '@utils'
import { ref, watch, watchEffect } from 'vue'
import data from '../assets/data.json'
import Extension from './Extension.vue'

const extensionData = ref(data)

const filteredData = ref(extensionData.value)

const { filterList } = useFilter()

const handleRemove = (extension) => {
  extensionData = extensionData.filter((ext) => ext !== extension)
  filteredData.value = extensionData
}

// const handleChecked = (ext) => {
//   ext.isActive = true
//   checkedExtensions.push(ext)
// }

// const handleUnchecked = (ext) => {
//   ext.isActive = false
//   uncheckedExtensions.push(ext)
// }

watchEffect(() => {
  if (filterList.All) {
    filteredData.value = extensionData.value
  } else if (filterList.Active) {
    filteredData.value = extensionData.value.filter((ext) => ext.isActive).slice(0)
  } else if (filterList.Inactive) {
    filteredData.value = extensionData.value.filter((ext) => !ext.isActive).slice(0)
  }

  console.log(filteredData.value)
})
</script>

<template>
  <div :class="[$style.extensionFeed]" v-if="filteredData.length > 0">
    <Extension
      v-for="(extension, index) in filteredData"
      v-bind:key="index"
      :description="extension.description"
      :name="extension.name"
      :img-src="extension.logo"
      :is-active="extension.isActive"
      :on-remove="() => handleRemove(extension)"
      :on-checked="() => handleChecked(extension)"
      :on-unchecked="() => handleUnchecked(extension)"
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
