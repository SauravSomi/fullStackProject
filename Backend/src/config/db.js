const mongoose = require("mongoose");

async function DB_Connect() {
    try {
        await mongoose.connect(process.env.DB_STRING, {
            tlsAllowInvalidCertificates: true
        });
        console.log("DB connected");
    } catch (error) {
        console.error("DB connection error:", error);
    }
}

module.exports = DB_Connect;