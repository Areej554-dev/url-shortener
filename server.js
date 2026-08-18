const express = require('express');
const mongoose = require('mongoose');
const shortid = require('shortid');
const path = require('path');

const app = express();
const PORT = 5000;

const MONGO_URI = 'mongodb://127.0.0.1:27017/urlshortener';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB connection error:', err.message));


const Url = mongoose.model('Url', new mongoose.Schema({
  originalUrl: { type: String, required: true },
  shortCode: { type: String, required: true, unique: true },
  clicks: { type: Number, default: 0 },
}));


app.post('/shorten', async (req, res) => {
  try {
    const { originalUrl } = req.body;
    if (!originalUrl) {
      return res.status(400).json({ error: 'originalUrl is required' });
    }

    const existing = await Url.findOne({ originalUrl });
    if (existing) {
      return res.json({ originalUrl, shortUrl: `http://localhost:${PORT}/${existing.shortCode}` });
    }

    const shortCode = shortid.generate();
    const url = await Url.create({ originalUrl, shortCode });

    res.json({ originalUrl: url.originalUrl, shortUrl: `http://localhost:${PORT}/${url.shortCode}` });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

app.get('/:shortCode', async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.shortCode });
    if (!url) return res.status(404).send('Short URL not found');

    url.clicks += 1;
    await url.save();

    res.redirect(url.originalUrl);
  } catch (err) {
    res.status(500).send('Something went wrong');
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
