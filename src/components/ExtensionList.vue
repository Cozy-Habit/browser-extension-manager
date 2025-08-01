<script setup>
import { reactive } from 'vue'
import ExtensionFeed from './ExtensionFeed.vue'
import Filter from './Filter.vue'

const filterList = reactive({
  All: true,
  Active: false,
  Inactive: false,
})

const disableFilter = () => {
  Object.entries(filterList).map((entry) => (filterList[entry[0]] = false))
}

const handleClick = (index) => {
  disableFilter()
  filterList[index] = true
}
</script>

<template>
  <div :class="[$style.extensionList]">
    <div :class="[$style.extensionList__header]">
      <h1>Extensions List</h1>
      <div :class="[$style.extensionList__filter]">
        <Filter
          v-for="(filter, index, key) in filterList"
          :key="key"
          :label="index"
          :is-active="filter"
          @click="handleClick(index)"
        ></Filter>
      </div>
    </div>
    <ExtensionFeed />
  </div>
</template>

<style lang="scss" module>
.extensionList {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  &__header {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--spacing-lg);
  }
  &__filter {
    display: flex;
    gap: var(--spacing-xs);
  }
}
</style>
