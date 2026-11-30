<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'surface' | 'field'
  }>(),
  {
    tone: 'surface',
  }
)

const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const options = computed(() =>
  locales.value.map((item) => {
    const code = typeof item === 'string' ? item : item.code
    const name = typeof item === 'string' ? code.toUpperCase() : item.name || code.toUpperCase()
    return {
      code,
      short: code.toUpperCase(),
      label: name,
      to: switchLocalePath(code),
    }
  })
)
</script>

<template>
  <div
    class="locale-switcher"
    :class="`is-${tone}`"
    role="group"
    :aria-label="t('localeSwitcher.label')"
  >
    <template v-for="(item, idx) in options" :key="item.code">
      <span v-if="idx > 0" class="locale-sep" aria-hidden="true">/</span>
      <NuxtLink
        :to="item.to"
        :lang="item.code"
        :hreflang="item.code"
        :aria-label="item.label"
        :aria-current="locale === item.code ? 'page' : undefined"
        class="locale-link"
        :class="{ 'is-active': locale === item.code }"
      >
        {{ item.short }}
      </NuxtLink>
    </template>
  </div>
</template>

<style scoped>
.locale-switcher {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-sans);
  font-size: calc(13 * var(--u));
  line-height: 1;
  letter-spacing: 0.03em;
}

.locale-link {
  transition: opacity 150ms ease, color 150ms ease;
}

.locale-switcher.is-surface .locale-link {
  color: var(--ink-soft);
}

.locale-switcher.is-surface .locale-link:hover {
  color: var(--ink);
}

.locale-switcher.is-surface .locale-link.is-active {
  color: var(--ink);
  font-weight: 500;
}

.locale-switcher.is-surface .locale-sep {
  color: var(--ink-faint);
}

.locale-switcher.is-field {
  font-size: 13px;
  color: inherit;
}

.locale-switcher.is-field .locale-link {
  opacity: 0.65;
}

.locale-switcher.is-field .locale-link:hover {
  opacity: 0.9;
}

.locale-switcher.is-field .locale-link.is-active {
  opacity: 1;
  font-weight: 500;
}

.locale-switcher.is-field .locale-sep {
  opacity: 0.45;
}
</style>
