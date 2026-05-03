const express = require("express");
const router = express.Router();
const City = require("../../models/CitySchema/CitySchema");

// 👉 GET ALL CITIES
router.get("/getCities", async (req, res) => {
  try {
    const cities = await City.find();
    res.status(200).json(cities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 👉 GET CITIES BY COUNTRY (important for your use-case)
router.get("/getCitiesByCountry/:country", async (req, res) => {
  try {
    const cities = await City.find({ country: req.params.country });
    res.status(200).json(cities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/addCities", async (req, res) => {
  try {
    const cities = await City.insertMany(req.body);
    res.status(201).json(cities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;