import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig(({ mode }) => {
  const isLib = mode === 'lib';

  return {
    publicDir: isLib ? false : 'public',
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    server: {
      proxy: {
        '/api': {
          target: 'http://10.2.146.161:8080/demo',
          changeOrigin: true,
          rewrite: path => path.replace(/^\/api/, '')
        }
      }
    },
    build: isLib
      ? {
          outDir: 'lib',
          emptyOutDir: true,
          sourcemap: false,
          lib: {
            entry: fileURLToPath(new URL('./src/index.js', import.meta.url)),
            name: 'ComTest',
            formats: ['es', 'cjs'],
            fileName: format => (format === 'es' ? 'com-test.mjs' : 'com-test.common.js'),
            cssFileName: 'com-test'
          },
          rollupOptions: {
            external: ['vue', 'element-plus', '@element-plus/icons-vue'],
            output: {
              exports: 'named',
              globals: {
                vue: 'Vue',
                'element-plus': 'ElementPlus',
                '@element-plus/icons-vue': 'ElementPlusIconsVue'
              }
            }
          }
        }
      : {
          outDir: 'dist',
          sourcemap: false
        }
  };
});
