import {spawn} from 'child_process';

/*
 * Run the rolldown bundler to build the renderer side of the app
 */
console.log('Running rolldown renderer build ...');
const rolldownRenderer = spawn(
    'rolldown',
    ['--config', 'build/renderer/rolldown.config.ts', '--watch'],
    {
        stdio: 'inherit',
        shell: process.platform === 'win32',
        env: {
            ...process.env,
            BUILD: 'debug',
        },
    },
);

/*
 * Run a live reload server to notify the renderer process when code changes
 */
console.log('Running live reload server ...');
const server = spawn(
    'tsx',
    ['tools/liveReloadServer.ts'],
    {
        stdio: 'inherit',
        shell: process.platform === 'win32',
    },
);

/*
 * Handle shutdown
 */
function shutdown() {
    rolldownRenderer.kill();
    server.kill();
    process.exit();
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
