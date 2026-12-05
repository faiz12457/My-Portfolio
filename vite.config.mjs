import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react';

const VIRTUAL_TOASTIFY_ID = '\0virtual:react-toastify-shim';

export default defineConfig({
  plugins: [
    {
      name: 'treat-js-files-as-jsx',
      enforce: 'pre',
      async transform(code, id) {
        const cleanId = id.split('?')[0];
        if (!cleanId.match(/\/src\/.*\.js$/)) return null;
        return transformWithOxc(code, id, {
          lang: 'jsx',
          jsx: {
            runtime: 'automatic',
          },
        });
      },
    },
    {
      name: 'shim-react-toastify-type-export',
      enforce: 'pre',
      resolveId(source, importer) {
        if (source === 'react-toastify' && importer !== VIRTUAL_TOASTIFY_ID) {
          return VIRTUAL_TOASTIFY_ID;
        }
      },
      load(id) {
        if (id === VIRTUAL_TOASTIFY_ID) {
          return "export * from 'react-toastify';\nexport const ToastContentProps = undefined;\n";
        }
      },
    },
    react(),
  ],
  optimizeDeps: {
    rolldownOptions: {
      moduleTypes: {
        '.js': 'jsx',
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
