const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  patient: { type: String, required: true },
  patientNumber: { type: String, required: true }, 
  date: { type: Date, required: true },
  time: { type: String, required: true },
  description: { type: String }
});

module.exports = mongoose.model("Appointment", appointmentSchema);
