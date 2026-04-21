// server.js
// Entry point — starts the HTTP server

require('dotenv').config();
const app = require('./app');

// Trigger DB connection check on startup (pool auto-connects in config/db.js)
require('./config/db');

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`
    Status : Running                     
    Port   : ${PORT}                      
    URL    : http://localhost:${PORT}      
    Env    : ${process.env.NODE_ENV || 'development'}
  `);
});

// Graceful shutdown on SIGTERM / SIGINT
const gracefulShutdown = (signal) => {
    console.log(`\n${signal} received. Closing server gracefully...`);
    server.close(() => {
        console.log('✅ HTTP server closed.');
        process.exit(0);
    });
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Catch unhandled promise rejections
process.on('unhandledRejection', (reason) => {
    console.error('❌ Unhandled Promise Rejection:', reason);
    server.close(() => process.exit(1));
});
