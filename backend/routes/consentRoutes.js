import express from "express"
import {
  grantAccess,
  emergencyTrigger
} from "../controllers/consentController.js"

import { protect } from "../middleware/auth.js"

const router = express.Router()

router.post("/grant", protect, grantAccess)
router.post("/emergency", protect, emergencyTrigger)

export default router
