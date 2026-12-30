import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  enabled: process.env.NODE_ENV === 'production',
  tracesSampleRate: 0.1,
  // GlitchTip does not accept session tracking events.
  integrations: (defaults) => defaults.filter((i) => i.name !== 'BrowserSession'),
})

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart
