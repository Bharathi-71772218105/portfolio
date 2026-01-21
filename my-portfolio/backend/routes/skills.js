import express from "express";
import Skill from "../models/Skill.js";
const router = express.Router();

router.post("/", async (req,res,next) => {
  try { const s = new Skill(req.body); res.status(201).json(await s.save()); } catch (e) { next(e); }
});
router.get("/", async (req,res,next) => { try { res.json(await Skill.find().sort({order:1})); } catch (e) { next(e); } });
router.put("/:id", async (req,res,next) => { try { res.json(await Skill.findByIdAndUpdate(req.params.id, req.body, { new:true })); } catch (e) { next(e); } });
router.delete("/:id", async (req,res,next) => { try { await Skill.findByIdAndDelete(req.params.id); res.json({message:"Deleted"}); } catch(e){next(e);} });

export default router;
