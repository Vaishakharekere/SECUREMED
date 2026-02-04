import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDB } from "./config/db.js"

import recordRoutes from "./routes/recordRoutes.js"
import consentRoutes from "./routes/consentRoutes.js"

dotenv.config()
connectDB()

const app = express()

app.use(cors())
app.use(express.json())


app.use("/api/records", recordRoutes)
app.use("/api/consent", consentRoutes)

app.get("/", (req, res) => {
  res.send("SecureMed Backend Running")
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
)
