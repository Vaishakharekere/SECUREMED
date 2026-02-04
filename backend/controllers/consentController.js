import Consent from "../models/Consent.js"
import AccessLog from "../models/AccessLog.js"

export const emergencyTrigger = async (req, res) => {
  const expiresAt = new Date(Date.now() + 4 * 60 * 60 * 1000)

  // Emergency consent
  await Consent.create({
    patientId: req.user.id,
    doctorId: "EMERGENCY",
    expiresAt
  })

  await AccessLog.create({
    actor: "EMERGENCY",
    patientId: req.user.id,
    type: "EMERGENCY"
  })

  res.json({
    message: "Emergency access active",
    expiresAt
  })
}

export const grantAccess = async (req, res) => {
  res.json({ message: "Emergency access granted" })
}
