const PORT = process.env.PORT;
const HOSTNAME = process.env.HOSTNAME;
const NODE_ENV = process.env.NODE_ENV;

function validateEnv() {
    if (!PORT) {
        console.error("Missing environment variable: PORT");
        process.exit(1);
    }

    if (!HOSTNAME) {
        console.error("Missing environment variable: HOSTNAME");
        process.exit(1);
    }

    if (!NODE_ENV || !["development", "production"].includes(NODE_ENV)) {
        console.error("NODE_ENV must be development or production");
        process.exit(1);
    }
}

validateEnv();

module.exports = {
    PORT,
    HOSTNAME,
    NODE_ENV
};