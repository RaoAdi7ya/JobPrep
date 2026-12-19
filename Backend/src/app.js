const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express()


app.use(express.json())
app.use(cookieParser())
if (process.env.NODE_ENV !== "production") {
    app.use(cors({ origin: "http://localhost:5173", credentials: true }));
}
const connect = require("./config/database");
app.use("/api", async (req, res, next) => {
    res.set("Cache-Control", "private, no-store");
    if (req.get("sec-fetch-site") === "cross-site") return res.sendStatus(403);
    try { await connect(); }
    catch { return res.status(503).json({message: "Database temporarily unavailable."}); }
    next();
});
app.get("/api/health", (req, res) => res.json({ok: true}));



/*require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/*using all the routes here*/
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter )

app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const invalid = ["MulterError", "CastError", "ValidationError"].includes(error.name);
    res.status(invalid ? 400 : 500).json({message: invalid ? "Check your input and PDF size." : "Unable to complete this request. Please try again."});
});
module.exports = app
