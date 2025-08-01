<script setup>
import Logo from '@/assets/logo.svg'
import { useTheme } from '@utils'

const { theme, toggleTheme } = useTheme()
</script>
<template>
  <header :class="[$style.header]">
    <Logo :class="[$style.logo]" />
    <button :class="[$style.themeButton]" @click="toggleTheme">
      <img
        :src="theme === 'light' ? './assets/images/icon-moon.svg' : './assets/images/icon-sun.svg'"
      />
    </button>
  </header>
</template>

<style lang="scss" module>
.logo {
  & > path {
    fill: var(--text-color);
  }
}
.header {
  z-index: 10;
  position: sticky;
  top: var(--spacing-md);
  grid-column: 2;
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-md);
  background-color: var(--card-background-color);
  align-items: center;
  border-radius: var(--radius-lg);
  margin: var(--spacing-md) 0;
  border: var(--card-outline);
}
.themeButton {
  background-color: var(--toggle-theme-background);
  border-radius: var(--radius-md);
  padding: var(--spacing-sm);
  border: none;
  cursor: pointer;
  &:hover {
    background-color: var(--toggle-theme-background-hover);
  }
}
</style>
