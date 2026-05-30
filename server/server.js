require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const StudentSchema = new mongoose.Schema({
  name: String,
});

const Student = mongoose.model("Student", StudentSchema);

app.post("/add", async (req, res) => {
  const student = new Student({
    name: req.body.name,
  });

  await student.save();

  res.json({ message: "Saved" });
});

app.get("/students", async (req, res) => {
  const students = await Student.find();

  res.json(students);
});

app.listen(process.env.PORT, () => {
  console.log("Server Running");
});