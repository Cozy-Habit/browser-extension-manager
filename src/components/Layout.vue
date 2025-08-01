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
  margin: auto;
  max-width: 1200px;
  padding-inline: 1rem;
}

.main {
  margin-bottom: var(--spacing-xl);
}
</style>
