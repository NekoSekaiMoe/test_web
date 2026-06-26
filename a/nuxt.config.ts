export default defineNuxtConfig({
  compatibilityDate: '2026-06-13',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/original.css', '~/assets/css/nuxt-app.css'],
  app: {
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'spm_prefix', content: '555.280' },
        { name: 'viewport', content: 'width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'mobile-web-app-capable', content: 'yes' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Josefin+Sans:ital,wght@0,100..700;1,100..700&family=Noto+Sans+JP:wght@100..900&display=swap',
        },
        { rel: 'icon', href: '/images/common/favicon.ico', type: 'image/vnd.microsoft.icon' },
      ],
      script: [
        {
          innerHTML: 'window.spmReportData = {}; window.reportConfig = { sample: 1, scrollTracker: false, msgObjects: "spmReportData", sevAppId: "L-OUTSEA-WEB-BLI", nativeReport: false, commonData: { page: "bangdream", game_base_id: 118241, activity_name: "bangdreamon" } };',
        },
        {
          innerHTML: 'window.customReport = function report(eventId, param, type) { window.GameNativeReport && window.GameNativeReport.customReport(eventId || "0.0", param, type || "click"); };',
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'BanG Dream! Our notes',
            operatingSystem: 'Android, iOS',
            applicationCategory: 'GameApplication',
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: '4.9',
              reviewCount: '2026',
            },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
            description: 'The new era of BanG Dream! featuring MyGO!!!!! and Ave Mujica. Pre-register now.',
          }),
        },
      ],
    },
  },
  typescript: {
    strict: true,
    typeCheck: true,
  },
})
