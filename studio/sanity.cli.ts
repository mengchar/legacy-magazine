import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'pns2r1fr',
    dataset: 'production',
  },
  // Hosted at https://legacynarrative.sanity.studio (sign-in required).
  studioHost: 'legacynarrative',
  deployment: {
    // The hosted Studio's ID, so `npm run deploy` doesn't ask for it.
    appId: 'ztj5juge8sgmyfedn65mmy3p',
    // Studio updates itself when Sanity releases new versions.
    autoUpdates: true,
  },
})
