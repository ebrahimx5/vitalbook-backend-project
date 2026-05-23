const router = require('express').Router();
const Appointment = require('../models/appointmant');
const verifyToken = require('../middleware/verify-token');

router.post("/", verifyToken, async (req, res) => {
  try {
    const { doctor, patient, patientNumber, date, time, description } = req.body;
    const createdAppointment = await Appointment.create({
      doctor,
      patient,
      patientNumber,
      date,
      time,
      description
    });
    res.status(201).json({ appointment: createdAppointment });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

router.get('/', verifyToken, async (req, res) => {
  try {
    const foundAppointments = await Appointment.find({}).populate("doctor");
    res.status(200).json({ appointments: foundAppointments });
  } catch (err) {
    console.log(err);
    res.status(500).json({ err: err.message });
  }
});

router.get('/:id', verifyToken, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate("doctor");
    if (!appointment) {
      return res.status(404).json({ err: 'Appointment not found' });
    }
    res.status(200).json({ appointment });
  } catch (err) {
    console.log(err);
    res.status(500).json({ err: err.message });
  }
});

router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { doctor, patient, patientNumber, date, time, description } = req.body;
    const updatedAppointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { doctor, patient, patientNumber, date, time, description },
      { new: true }
    ).populate("doctor");
    if (!updatedAppointment) {
      return res.status(404).json({ err: 'Appointment not found' });
    }
    res.status(200).json({ appointment: updatedAppointment });
  } catch (err) {
    console.log(err);
    res.status(500).json({ err: err.message });
  }
});

router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const deletedAppointment = await Appointment.findByIdAndDelete(req.params.id).populate("doctor");
    if (!deletedAppointment) {
      return res.status(404).json({ err: 'Appointment not found' });
    }
    res.status(200).json({ appointment: deletedAppointment });
  } catch (err) {
    console.log(err);
    res.status(500).json({ err: err.message });
  }
});

module.exports = router;
