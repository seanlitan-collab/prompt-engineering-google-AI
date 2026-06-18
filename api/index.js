import app from '../dist/server.cjs';

// Support both ESM default wrapper and direct CJS exports
const handler = app.default || app;

export default handler;
