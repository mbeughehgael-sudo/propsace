const propertyRepo = require('../repositories/propertyRepository');

async function getAllProperties(req, res) {
  const { city, minPrice, maxPrice } = req.query;
  const filter = {};
  if (city) filter.city = { $regex: city, $options: 'i' };
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  const properties = await propertyRepo.findAll(filter);
  res.json(properties);
}

async function getMyProperties(req, res) {
  const properties = await propertyRepo.findByAuthor(req.user.id);
  res.json(properties);
}

async function getPropertyById(req, res) {
  const property = await propertyRepo.findById(req.params.id);
  if (!property) return res.status(404).json({ message: 'Property not found' });
  res.json(property);
}

async function createProperty(req, res) {
  const { title, description, price, city, country, type, images } = req.body;
  if (!title || !description || price == null || !city || !country || !type) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  const property = await propertyRepo.create({
    title, description, price, city, country, type,
    images: images || [],
    author: req.user.id,
  });
  res.status(201).json(property);
}

async function updateProperty(req, res) {
  const property = await propertyRepo.findById(req.params.id);
  if (!property) return res.status(404).json({ message: 'Property not found' });
  if (property.author._id.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Forbidden: you are not the author' });
  }
  const updated = await propertyRepo.updateById(req.params.id, req.body);
  res.json(updated);
}

async function deleteProperty(req, res) {
  const property = await propertyRepo.findById(req.params.id);
  if (!property) return res.status(404).json({ message: 'Property not found' });
  if (property.author._id.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Forbidden: you are not the author' });
  }
  await propertyRepo.deleteById(req.params.id);
  res.json({ message: 'Property deleted' });
}

module.exports = { getAllProperties, getMyProperties, getPropertyById, createProperty, updateProperty, deleteProperty };
