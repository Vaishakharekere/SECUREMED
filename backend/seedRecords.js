import mongoose from "mongoose"
import Record from "./models/Record.js"
import dotenv from "dotenv"

dotenv.config()

await mongoose.connect(process.env.MONGO_URI)

await Record.insertMany([
  {
    patientId: "patient123",
    recordType: "Blood Test",
    source: "Hospital A",
    date: new Date("2024-06-10")
  },
  {
    patientId: "patient123",
    recordType: "X-Ray",
    source: "Clinic B",
    date: new Date("2024-03-02")
  },
  {
    patientId: "patient123",
    recordType: "Prescription",
    source: "Dr. Rao Clinic",
    date: new Date("2022-05-04")
  }
])

console.log("Records seeded")
process.exit()
