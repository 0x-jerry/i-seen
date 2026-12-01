/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url'

import Vue from '@vitejs/plugin-vue'
import Unocss from 'unocss/vite'
import { defineConfig } from 'vite'
import VueRouter from 'vue-router/vite'

// https://vitejs.dev/config/
export default defineConfig(() => {
  const srcDir = fileURLToPath(new URL('./src', import.meta.url))

  return {
    base: './',
    resolve: {
      alias: {
        '@/': `${srcDir}/`,
      },
    },
    plugins: [
      VueRouter({
        dts: 'types/typed-router.d.ts',
        caseSensitive: true,
      }),
      Vue(),

      // https://github.com/unocss/unocss
      Unocss(),
    ],
    test: {
      globals: true,
    },
  }
})
