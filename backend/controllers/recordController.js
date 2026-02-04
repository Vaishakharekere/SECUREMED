import Record from "../models/Record.js"
import Consent from "../models/Consent.js"

export const getRecords = async (req, res) => {
  const now = new Date()

  // 🔐 Check for valid consent
  const validConsent = await Consent.findOne({
    patientId: req.user.id,
    expiresAt: { $gt: now }
  })

  if (!validConsent) {
    return res.status(403).json({
      message: "Records are locked. No active consent."
    })
  }

  // ✅ Consent exists → return metadata
  const records = await Record.find({
    patientId: req.user.id
  }).sort({ date: -1 })

  res.json(records)
}
