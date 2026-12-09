/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public site address, e.g. https://kahel-app-beta.vercel.app */
  readonly VITE_SITE_URL?: string
  /** Full link to the downloadable APK. Empty shows "coming soon". */
  readonly VITE_APK_URL?: string
}
