<script setup lang="ts">
const { t } = useI18n()
const i18nHead = useLocaleHead({ lang: true, dir: true, seo: true })

useHead(() => ({
  htmlAttrs: i18nHead.value.htmlAttrs,
  link: i18nHead.value.link,
  meta: [
    ...(i18nHead.value.meta ?? []),
    {
      key: 'description',
      name: 'description',
      content: t('meta.description'),
    },
  ],
}))
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>
