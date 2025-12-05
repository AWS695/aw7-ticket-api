import express from "express";
import cors from "cors";
import session from "express-session";
import dotenv from "dotenv";
import mongoose from "mongoose";

import panelRoutes from "./routes/panel.routes.js";
import ticketRoutes from "./routes/ticket.routes.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use(cors({
    origin: process.env.DASHBOARD_URL,
    credentials: true
}));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log("❌ MongoDB Error:", err));

app.use("/auth", authRoutes);
app.use("/panel", panelRoutes);
app.use("/tickets", ticketRoutes);

app.listen(process.env.PORT, () =>
    console.log(`🚀 API Running on port ${process.env.PORT}`)
);