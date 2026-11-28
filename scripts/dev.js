// API server ar Vite ek command e chalay.
import { spawn } from 'node:child_process';

const children = [['server/index.js'], ['node_modules/vite/bin/vite.js']].map((args) =>
  spawn(process.execPath, args, { stdio: 'inherit' }),
);
const stop = () => children.forEach((c) => c.kill());
children.forEach((c) => c.on('exit', (code) => { stop(); process.exitCode = code ?? 0; }));
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
