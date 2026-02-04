import mongoose from "mongoose"

const consentSchema = new mongoose.Schema({
  patientId: {
    type: String,
    required: true
  },
  doctorId: {
    type: String,
    required: true
  },
  expiresAt: {
    type: Date,
    required: true
  }
})

export default mongoose.model("Consent", consentSchema)
