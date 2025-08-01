<script setup>
import { Header } from '@components'
</script>
<template>
  <div :class="[$style.layout]">
    <Header />
    <main :class="[$style.main]">
      <slot />
    </main>
  </div>
</template>
<style lang="scss" module>
.layout {
  display: grid;
  grid-template-columns: minmax(1rem, 7%) auto minmax(1rem, 7%);

  row-gap: 1rem;
}

.main {
  grid-column: 2;
  margin-bottom: var(--spacing-xl);
}
</style>
