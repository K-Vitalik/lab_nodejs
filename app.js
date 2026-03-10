const http = require('http');
const config = require('./config');
const logger = require('./logger');

const server = http.createServer((req, res) => {

    if (req.url === "/health" && req.method === "GET") {

        const healthData = {
            pid: process.pid,
            nodeVersion: process.version,
            platform: process.platform,
            uptime: process.uptime(),
            memoryUsage: process.memoryUsage()
        };

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(healthData));

        logger.log({
            level: "INFO",
            method: req.method,
            url: req.url,
            status: 200
        });

        return;
    }

    res.writeHead(404);
    res.end("Not found");

    if (config.NODE_ENV === "development") {
        logger.log({
            level: "WARN",
            method: req.method,
            url: req.url,
            status: 404
        });
    }

});

server.listen(config.PORT, config.HOSTNAME, () => {
    console.log(`Server running at http://${config.HOSTNAME}:${config.PORT}`);
});

function gracefulShutdown(signal) {

    console.log(`Received ${signal}. Starting graceful shutdown...`);

    const timeout = setTimeout(() => {
        console.error("Force shutdown after timeout");
        process.exit(1);
    }, 10000);

    server.close((err) => {

        clearTimeout(timeout);

        if (err) {
            console.error("Error during shutdown", err);
            process.exit(1);
        }

        console.log("Server closed successfully");
        process.exit(0);
    });
}

process.on("SIGINT", () => gracefulShutdown("SIGINT"));
process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));

process.on("uncaughtException", (err) => {
    logger.error(`Uncaught Exception: ${err.message}`);
    gracefulShutdown("uncaughtException");
});

process.on("unhandledRejection", (reason) => {
    logger.error(`Unhandled Rejection: ${reason}`);
    gracefulShutdown("unhandledRejection");
});
