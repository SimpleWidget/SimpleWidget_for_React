import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Everything that must not be bundled into the library — the peer dependencies
 * are provided by the consuming application.
 */
const external = [
  'react',
  'react-dom',
  'react/jsx-runtime',
  'react/jsx-dev-runtime',
  'react-dom/client',
];

/**
 * Vite inlines every asset when `build.lib` is used. The icon font is 80 kB
 * and inlining it would bloat the stylesheet, so the fonts are written to
 * `dist/assets` and the stylesheet points at them instead.
 */
const emitFontAssets = (): Plugin => ({
  name: 'simplewidget:emit-font-assets',
  apply: 'build',
  enforce: 'post',
  generateBundle(_options, bundle) {
    for (const fileName of Object.keys(bundle)) {
      const chunk = bundle[fileName];
      if (chunk.type !== 'asset' || !fileName.endsWith('.css')) continue;

      const css = String(chunk.source).replace(
        /url\(data:(font\/woff2?|font\/ttf|application\/font-woff|application\/x-font-ttf|application\/octet-stream);base64,([A-Za-z0-9+/=]+)\)/g,
        (_match, mime: string, data: string) => {
          const extension =
            mime.includes('woff2')
              ? 'woff2'
              : mime.includes('woff')
                ? 'woff'
                : 'ttf';
          const referenceId = this.emitFile({
            type: 'asset',
            name: `sw-icons.${extension}`,
            source: Buffer.from(data, 'base64'),
          });
          return `url(${this.getFileName(referenceId)})`;
        }
      );

      chunk.source = css;
    }
  },
});

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isLib = mode === 'lib';

  return {
    plugins: [react(), emitFontAssets()],
    // The demo assets are not part of the published package.
    publicDir: isLib ? false : 'public',
    css: {
      preprocessorOptions: {
        scss: {
          // The theme is shared with the Vue implementation and still uses the
          // legacy `lighten()` / `darken()` colour functions.
          silenceDeprecations: ['import', 'global-builtin', 'color-functions'],
        },
      },
    },
    build: isLib
      ? {
          outDir: 'dist',
          emptyOutDir: true,
          sourcemap: true,
          cssCodeSplit: false,
          lib: {
            entry: 'src/index.ts',
            name: 'SimpleWidgetForReact',
            formats: ['es', 'cjs'],
            fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
            cssFileName: 'style',
          },
          rollupOptions: {
            external: [...external],
            output: {
              exports: 'named',
              globals: {
                react: 'React',
                'react-dom': 'ReactDOM',
              },
            },
          },
        }
      : {
          // The demo application — `pnpm build:demo`.
          outDir: 'dist-demo',
          emptyOutDir: true,
          sourcemap: false,
        },
  };
});
