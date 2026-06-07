import express from "express";
import cors from "cors";
import session from "express-session";
import connectSQLite3 from "connect-sqlite3";
import authRoutes from "./routes/auth";
import listingRoutes from "./routes/listings";

const sqliteStore = connectSQLite3(session);
const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5178", credentials: true }));
app.use(express.json());
app.use(session({ store: new sqliteStore({ db: "sessions.sqlite", dir: "./data" }), secret: process.env.SESSION_SECRET || "change-me-session", resave: false, saveUninitialized: false, cookie: { secure: process.env.NODE_ENV === "production", httpOnly: true, maxAge: 1000 * 60 * 60 * 24 * 7 } }));

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/listings", listingRoutes);

const PORT = process.env.PORT || 3014;
app.listen(PORT, () => console.log(`Fashion Swap API on http://localhost:${PORT}`));
