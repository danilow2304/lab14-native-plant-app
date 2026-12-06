import express from 'express';
import mongoose from 'mongoose';
import Plant from '../models/Plant.js';

const router = express.Router();

const SORTS = {
  name: { name: 1, _id: 1 },
  '-name': { name: -1, _id: 1 },
  height: { height: 1, _id: 1 },
  '-height': { height: -1, _id: 1 },
  newest: { createdAt: -1, _id: 1 },
};
const list = (v) => String(v).split(',').map((s) => s.trim()).filter(Boolean);
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/plants?q=&sunlight=&soil=&water=&bloomSeason=&ids=&sort=&page=&limit=
router.get('/', async (req, res, next) => {
  try {
    const { q, sunlight, soil, water, bloomSeason, ids, sort = 'name' } = req.query;
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 6, 1), 50);

    const filter = {};
    if (q && q.trim()) {
      const rx = new RegExp(escapeRegex(q.trim()), 'i');
      filter.$or = ['name', 'scientificName', 'description', 'wildlifeBenefits', 'nativeRange'].map((f) => ({ [f]: rx }));
    }
    if (sunlight) filter.sunlight = { $in: list(sunlight) };
    if (soil) filter.soil = { $in: list(soil) };
    if (water) filter.water = { $in: list(water) };
    if (bloomSeason) filter.bloomSeason = { $in: list(bloomSeason) };
    if (ids !== undefined) filter._id = { $in: list(ids).filter((id) => mongoose.isValidObjectId(id)) };

    const [data, total] = await Promise.all([
      Plant.find(filter).sort(SORTS[sort] || SORTS.name).skip((page - 1) * limit).limit(limit),
      Plant.countDocuments(filter),
    ]);
    res.json({ data, total, page, totalPages: Math.max(Math.ceil(total / limit), 1) });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const plant = await Plant.findById(req.params.id);
    if (!plant) return res.status(404).json({ error: 'Plant not found' });
    res.json(plant);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    res.status(201).json(await Plant.create(req.body));
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const plant = await Plant.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!plant) return res.status(404).json({ error: 'Plant not found' });
    res.json(plant);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const plant = await Plant.findByIdAndDelete(req.params.id);
    if (!plant) return res.status(404).json({ error: 'Plant not found' });
    res.json({ message: 'Plant deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
