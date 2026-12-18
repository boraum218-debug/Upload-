import { viteSingleFile } from 'vite-plugin-singlefile'

export default {
  base: '/Upload-/',
  plugins: process.env.PREVIEW ? [viteSingleFile()] : [],
  build: process.env.PREVIEW ? { assetsInlineLimit: 1e8 } : {}
}
