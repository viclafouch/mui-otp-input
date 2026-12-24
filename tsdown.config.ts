import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: 'src/index.tsx',
  platform: 'neutral',
  dts: { generator: 'tsrs', typecheck: true },
  deps: {
    onlyBundle: [],
    onlyImport: ['react', '@mui/material']
  },
  exports: true,
  publint: { strict: true },
  attw: { profile: 'strict', ignoreRules: ['cjs-resolves-to-esm'] },
  unused: {
    level: 'error',
    ignore: ['@emotion/react', '@emotion/styled', '@types/react', 'react-dom']
  },
  failOnWarn: true,
  suppressWarnings: 'tsrs support is experimental'
})
