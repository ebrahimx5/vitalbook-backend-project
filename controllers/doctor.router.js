const router = require('express').Router();
const Doctor = require('../models/doctor');
const verifyToken = require('../middleware/verify-token');

router.post("/", verifyToken, async (req, res) => {
  try {
    const { name, age, language, experience, phone, email, image } = req.body;
    const createdDoctor = await Doctor.create({
      name,
      age,
      language,
      experience,
      phone,
      email,
      image
    });
    res.status(201).json({ doctor: createdDoctor });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

router.get("/", verifyToken, async (req, res) => {
  try {
    const doctors = await Doctor.find({});
    res.status(200).json({ doctors });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

router.get("/:id", verifyToken, async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ err: "Doctor not found" });
    }
    res.status(200).json({ doctor });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

router.put("/:id", verifyToken, async (req, res) => {
  try {
    const { name, age, language, experience, phone, email, image } = req.body;
    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { name, age, language, experience, phone, email, image },
      { new: true }
    );
    if (!updatedDoctor) {
      return res.status(404).json({ err: "Doctor not found" });
    }
    res.status(200).json({ doctor: updatedDoctor });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const deletedDoctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!deletedDoctor) {
      return res.status(404).json({ err: "Doctor not found" });
    }
    res.status(200).json({ doctor: deletedDoctor });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

module.exports = router;
