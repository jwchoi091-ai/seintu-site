import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // 시안(npm run build:draft)은 한 파일로 묶어 어디서나 열 수 있게 한다
  build: mode === 'draft' ? { rollupOptions: { output: { inlineDynamicImports: true } } } : {},
}))
