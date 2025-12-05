import express from "express";
import Ticket from "../models/Ticket.js";

const router = express.Router();

// إنشاء تذكرة جديدة
router.post("/create", async (req, res) => {
    try {
        const ticket = await Ticket.create(req.body);
        res.json({ success: true, ticket });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// جلب كل تذاكر مستخدم معيّن
router.get("/user/:id", async (req, res) => {
    const tickets = await Ticket.find({ userId: req.params.id });
    res.json(tickets);
});

// إغلاق تذكرة
router.post("/close/:id", async (req, res) => {
    try {
        await Ticket.findByIdAndUpdate(req.params.id, { status: "closed" });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// حذف تذكرة
router.delete("/:id", async (req, res) => {
    try {
        await Ticket.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

export default router;