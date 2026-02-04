import express from "express"
import { getRecords } from "../controllers/recordController.js"
import { protect } from "../middleware/auth.js"

const router = express.Router()

router.get("/", protect, getRecords)

export default router
