<script setup>
import { useFilter } from '@utils'
import { computed, ref } from 'vue'
import data from '../assets/data.json'
import Extension from './Extension.vue'

const extensionData = ref(data)

const { filterList } = useFilter()

const handleRemove = (extension) => {
  extensionData = extensionData.value.filter((ext) => ext !== extension)
  filteredData.value = extensionData
}

const handleChecked = (extension) => {
  extensionData.value = filteredData.value.map((ext) => {
    if (ext.id === extension.id) ext.isActive = true
  })

  filteredData.value = extensionData.value

  console.log(filteredData.value)
}

const handleUnchecked = (ext) => {
  ext.isActive = false
}

const filteredData = computed(() => {
  if (filterList.All) {
    return extensionData.value
  } else if (filterList.Active) {
    return extensionData.value.filter((ext) => ext.isActive)
  } else if (filterList.Inactive) {
    return extensionData.value.filter((ext) => !ext.isActive)
  }
})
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
