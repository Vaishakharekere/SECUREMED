const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.send("SecureMed API Running")
})
mongoose.connect("mongodb://127.0.0.1:27017/securemed")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err))


app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000")
})
