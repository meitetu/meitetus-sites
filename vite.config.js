import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { load as loadYaml } from 'js-yaml';

function yamlPlugin() {
  return {
    name: 'vite-plugin-simple-yaml',
    transform(code, id) {
      if (!/\.ya?ml$/.test(id)) return null;
      const data = loadYaml(code);
      return {
        code: `export default ${JSON.stringify(data)};`,
        map: null
      };
    }
  };
}

export default defineConfig({
  base: '/',
  plugins: [yamlPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        notFound: resolve(__dirname, '404.html')
      }
    }
  }
});
