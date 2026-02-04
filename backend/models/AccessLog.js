import mongoose from "mongoose"

const accessLogSchema = new mongoose.Schema({
  actor: {
    type: String,
    required: true
  },
  patientId: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ["NORMAL", "EMERGENCY"],
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
})

export default mongoose.model("AccessLog", accessLogSchema)
