function log({ level, method, url, status }) {

    const logEntry = {
        timestamp: new Date().toISOString(),
        level,
        method,
        url,
        status
    };

    console.log(JSON.stringify(logEntry));
}

function error(message) {
    const logEntry = {
        timestamp: new Date().toISOString(),
        level: "ERROR",
        message
    };

    console.error(JSON.stringify(logEntry));
}

module.exports = {
    log,
    error
};