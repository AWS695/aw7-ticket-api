import express from "express";
import Panel from "../models/Panel.js";

const router = express.Router();

// إنشاء لوحة تذاكر جديدة
router.post("/create", async (req, res) => {
    try {
        const panel = await Panel.create(req.body);
        res.json({ success: true, panel });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// جلب جميع اللوحات
router.get("/all", async (req, res) => {
    const panels = await Panel.find();
    res.json(panels);
});

// حذف لوحة
router.delete("/:id", async (req, res) => {
    try {
        await Panel.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

export default router;