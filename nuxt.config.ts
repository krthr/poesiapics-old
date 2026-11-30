// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-11-30',
  devtools: { enabled: true },
  nitro: {
    preset: 'cloudflare_module',
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
  },
  modules: ['@nuxt/fonts'],
  css: ['~/assets/css/main.css'],
  fonts: {
    families: [
      {
        name: 'EB Garamond',
        provider: 'google',
        weights: [400, 500],
        styles: ['normal', 'italic'],
      },
      {
        name: 'Geist',
        provider: 'google',
        weights: [400, 500],
        styles: ['normal'],
      },
    ],
  },
  app: {
    head: {
      title: 'poesia.pics',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'One photo, one poem. It lasts 24 hours.',
        },
      ],
    },
  },
})
