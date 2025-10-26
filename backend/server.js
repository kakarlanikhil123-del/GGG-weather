require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

// GET /weather?lat=...&lon=... or /weather?city=...
app.get('/weather', async (req, res) => {
  const { lat, lon, city } = req.query;
  let url = '';
  if (lat && lon) {
    url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${WEATHER_API_KEY}`;
  } else if (city) {
    url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${WEATHER_API_KEY}`;
  } else {
    return res.status(400).json({ error: 'No location provided.' });
  }
  try {
    const { data } = await axios.get(url);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'Weather API error', details: e.response?.data?.message || e.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
