import mongoose from "mongoose"

const recordSchema = new mongoose.Schema({
  patientId: String,
  recordType: String,
  source: String,
  date: Date
})

export default mongoose.model("Record", recordSchema)
