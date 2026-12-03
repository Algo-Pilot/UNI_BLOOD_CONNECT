// vite.config.js
import { defineConfig } from 'vite';
import { resolve } from 'path';
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'fs';

export default defineConfig(({ mode }) => {
  const isProd = mode === 'production';
  const outDir = resolve(__dirname, 'public/assets/build');

  return {
    root: resolve(__dirname, 'public/assets'),
    base: '/assets/',
    publicDir: resolve(__dirname, 'public/assets/images'), // Copies images to build/assets/images
    build: {
      outDir,
      emptyOutDir: true,
      manifest: true, // Generate manifest.json for PHP asset linking
      minify: isProd ? 'esbuild' : false,
      cssCodeSplit: true,
      sourcemap: !isProd,
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'public/assets/js/app.js'),
          // Add other entry points if needed (e.g., admin panel)
        },
        output: {
          entryFileNames: `js/[name]-[hash].js`,
          chunkFileNames: `js/[name]-[hash].js`,
          assetFileNames: (assetInfo) => {
            const info = assetInfo.name.split('.');
            const ext = info[info.length - 1];
            if (/\.(css)$/.test(assetInfo.name)) return `css/[name]-[hash].${ext}`;
            if (/\.(png|jpe?g|gif|svg|webp|avif|woff2?)$/.test(assetInfo.name)) return `images/[name]-[hash].${ext}`;
            return `assets/[name]-[hash].${ext}`;
          },
          manualChunks: {
            vendor: ['@phosphor-icons/web'], // Heavy libs
            leaflet: ['leaflet'],
            charts: ['chart.js/auto'],
            pdf: ['jspdf', 'html2canvas-pro'],
            cropper: ['cropperjs'],
          },
        },
      },
    },
    server: {
      port: 5173,
      strictPort: true,
      hmr: { host: 'localhost' },
    },
    plugins: [
      // Custom Plugin: Copy Manifest to PHP accessible location & Version Assets
      {
        name: 'copy-manifest-and-version',
        closeBundle() {
          const manifestPath = resolve(outDir, 'manifest.json');
          if (existsSync(manifestPath)) {
            // Copy to api/config/manifest.json for PHP helper (if using)
            const targetDir = resolve(__dirname, 'api/config');
            if (!existsSync(targetDir)) mkdirSync(targetDir, { recursive: true });
            copyFileSync(manifestPath, resolve(targetDir, 'manifest.json'));
            
            // Optional: Generate versioned asset map for PHP helper
            const manifest = JSON.parse(require('fs').readFileSync(manifestPath, 'utf-8'));
            const assetMap = {};
            for (const [key, val] of Object.entries(manifest)) {
              assetMap[key] = `/assets/build/${val.file}`;
              if (val.css) val.css.forEach(c => assetMap[`${key}.css`] = `/assets/build/${c}`);
            }
            require('fs').writeFileSync(resolve(targetDir, 'asset-map.json'), JSON.stringify(assetMap, null, 2));
          }
        }
      },
      // Custom Plugin: Generate Service Worker Precaching List (Workbox style)
      {
        name: 'generate-sw-precache',
        apply: 'build',
        closeBundle() {
          const files = [];
          const walk = (dir) => {
            readdirSync(dir, { withFileTypes: true }).forEach(d => {
              const full = resolve(dir, d.name);
              if (d.isDirectory()) walk(full);
              else files.push(full.replace(outDir + '/', ''));
            });
          };
          walk(outDir);
          // Inject into sw.js template or generate separate precache manifest
          console.log(`[Vite] Built ${files.length} assets for precaching.`);
        }
      }
    ],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'public/assets/js'),
        '@core': resolve(__dirname, 'public/assets/js/core'),
        '@features': resolve(__dirname, 'public/assets/js/features'),
        '@ui': resolve(__dirname, 'public/assets/js/ui'),
      }
    }
  };
});
