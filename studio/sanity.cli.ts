import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'pns2r1fr',
    dataset: 'production',
  },
  deployment: {
    // Studio updates itself when Sanity releases new versions.
    autoUpdates: true,
  },
})
