const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
require("dotenv").config();

const app = express();
app.use(express.json());

// Session (just like RoamStay)
app.use(session({
    secret: process.env.SECRET || "financeSecret",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URL })
}));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/transactions", require("./routes/transactions"));
app.use("/api/dashboard", require("./routes/dashboard"));
app.use("/api/users", require("./routes/users"));

// Global error handler
app.use((err, req, res, next) => {
    const { status = 500, message = "Something went wrong" } = err;
    res.status(status).json({ error: message });
});

mongoose.connect(process.env.MONGO_URL)
    .then(() => app.listen(3000, () => console.log("Server running on port 3000")))
    .catch(err => console.log(err));