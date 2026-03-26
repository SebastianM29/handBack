import { Router } from "express";
import { createPetReport } from "../controllers/pet.controllers";
const router = Router();

router.post("/report-pet",createPetReport)


export default router;