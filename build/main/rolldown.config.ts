import {builtinModules} from 'module';
import path from 'node:path';
import {defineConfig, type RolldownOptions} from 'rolldown';
import {copyFiles} from '../plugins.js';

// Set base values and use an environment variable to distinguish between development v production builds
const isDevelopment = process.env.BUILD === 'debug';
const outputFolder = 'dist';

const options: RolldownOptions = {

    platform: 'node',

    transform: {
        target: 'es2025',
        define: {
            IS_DEBUG: JSON.stringify(isDevelopment),
        },
    },

    tsconfig: './tsconfig-main.json',
    input: './src/main.ts',
    output: {

        // Output ECMAScript modules
        dir: outputFolder,
        format: 'esm',
        minify: !isDevelopment,

        // Define the chunk name for the main process
        entryFileNames: 'main.bundle.js',

        // Enable source maps and use correct paths to support debugging
        sourcemap: true,
        sourcemapPathTransform: (relativeSourcePath: string, sourcemapPath: string) => {
            return path.resolve(path.dirname(sourcemapPath), relativeSourcePath);
        },
    },

    // Avoid packaging artifacts that rollup or the commonjs plugin may process incorrectly
    // The output app.asar package includes a main.bundle.js and a node_modules folder with production dependencies
    // Therefore, the desktop app can correctly resolve externals from production dependencies
    external: [
        'electron',
        'electron-store',
        'undici',
        ...builtinModules,
        ...builtinModules.map((m) => `node:${m}`),
    ],

    watch: {
        clearScreen: false,
    },

    plugins: [

        // Copy required files to the dist folder
        copyFiles(outputFolder, [
            'desktop.config.json',
            'src/preload.js',
            'package.json',
        ]),
    ],
};

export default defineConfig(options);
