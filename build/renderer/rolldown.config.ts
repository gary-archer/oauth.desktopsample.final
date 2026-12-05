import tailwind from '@tailwindcss/postcss';
import cssnano from 'cssnano';
import path from 'node:path';
import {defineConfig, type RolldownOptions} from 'rolldown';
import postcss from 'rollup-plugin-postcss';
import {copyFiles, finalizeBundles, notifyBrowser} from '../plugins.js';

// Set base values and use an environment variable to distinguish between development v production builds
const isDevelopment = process.env.BUILD === 'debug';
const outputFolder = 'dist';

const options: RolldownOptions = {

    platform: 'browser',

    // Prevents Rolldown from throwing UNSUPPORTED_FEATURE on .css imports
    moduleTypes: {
        '.css': 'js',
    },

    transform: {
        target: 'es2020',
        define: {
            IS_DEBUG: JSON.stringify(isDevelopment),
        },
    },

    tsconfig: './tsconfig-renderer.json',
    input: './src/renderer.tsx',
    output: {

        // Output ECMAScript modules
        dir: outputFolder,
        format: 'esm',
        minify: !isDevelopment,

        // Define chunks names for the entry point app chunk, and any initial chunks referenced in index.html
        entryFileNames: 'app.bundle.js',
        chunkFileNames: '[name].bundle.js',
        manualChunks: (id: string) => {

            if (!id.includes('node_modules')) {
                return null;
            }

            return 'vendor';
        },

        // Enable source maps and use correct paths to support debugging
        sourcemap: true,
        sourcemapPathTransform: (relativeSourcePath: string, sourcemapPath: string) => {
            return path.resolve(path.dirname(sourcemapPath), relativeSourcePath);
        },
    },

    watch: {
        clearScreen: false,
    },

    // Ignore benign React warnings
    onwarn(warning: any, warn: any) {

        if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('use client')) {
            return;
        }

        warn(warning);
    },

    plugins: [

        // Copy these static files to the output folder when a build completes
        copyFiles(outputFolder, [
            'index.html',
        ]),

        ...(isDevelopment ? [

            // Build development CSS
            postcss({
                extract: 'app.css',
                plugins: [
                    tailwind(),
                ]
            }),

            // Implement live reload
            notifyBrowser(),

        ] : [

            // Build production CSS
            postcss({
                extract: 'app.css',
                plugins: [
                    tailwind(),
                    cssnano(),
                ]
            }),

            // Minimize release bundles and remove source map references from them
            finalizeBundles(),
        ]),
    ],
};

export default defineConfig(options);
