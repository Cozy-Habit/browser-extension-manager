<script setup>
import { useFilter } from '@utils'
import { computed, ref } from 'vue'
import data from '../assets/data.json'
import Extension from './Extension.vue'

const extensionData = ref(data)

const { filterList } = useFilter()

const filteredData = computed(() => {
  if (filterList.All) {
    return extensionData.value
  } else if (filterList.Active) {
    return extensionData.value.filter((ext) => ext.isActive)
  } else if (filterList.Inactive) {
    return extensionData.value.filter((ext) => !ext.isActive)
  }
})

const handleRemove = (extension) => {
  extensionData.value = extensionData.value.filter((ext) => ext !== extension)
}

const handleChecked = (extension) => {
  const ext = extensionData.value.find((e) => e.id === extension.id)
  if (ext) ext.isActive = true
}

const handleUnchecked = (extension) => {
  const ext = extensionData.value.find((e) => e.id === extension.id)
  if (ext) ext.isActive = false
}
</script>

<template>
  <div :class="[$style.extensionFeed]" v-if="filteredData.length > 0">
    <Extension
      v-for="extension in filteredData"
      :key="extension.id"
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
