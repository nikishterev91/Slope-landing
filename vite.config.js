import { defineConfig } from "vite";
import symfonyPlugin from "vite-plugin-symfony";
import { viteStaticCopy } from "vite-plugin-static-copy";

export default defineConfig({
    plugins: [
        symfonyPlugin(),

        viteStaticCopy({
            targets: [
                {
                    src: 'node_modules/three/examples/jsm/libs/draco/*',
                    dest: 'draco'
                },
                {
                    src: 'node_modules/three/examples/jsm/libs/basis/*',
                    dest: 'basis'
                }
            ]
        })
    ],
    assetsInclude: [
        '**/*.hdr',
        '**/*.exr'
    ],
    build: {
        manifest: true,
        outDir: 'public/build',
        rollupOptions: {
            input: {
                app: "./assets/app.js"
            },
        }
    },
});
