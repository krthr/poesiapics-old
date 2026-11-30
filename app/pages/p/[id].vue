<script setup lang="ts">
const route = useRoute()
const poemId = computed(() => String(route.params.id || 'k3v9'))
</script>

<template>
  <PoemView :poem-id="poemId" />
</template>
