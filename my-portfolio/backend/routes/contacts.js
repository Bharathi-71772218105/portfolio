import express from "express";
import Contact from "../models/Contact.js";
const router = express.Router();

router.post("/", async (req,res,next) => {
  try {
    const c = new Contact(req.body);
    const saved = await c.save();
    res.status(201).json(saved);
  } catch (e) { next(e); }
});

// Optional: admin read / delete
router.get("/", async (req,res,next) => {
  try { res.json(await Contact.find().sort({createdAt:-1})); } catch (e) { next(e); }
});

export default router;
