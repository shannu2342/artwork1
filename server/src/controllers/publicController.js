const { validationResult } = require('express-validator');
const asyncHandler = require('../utils/asyncHandler');
const SiteConfig = require('../models/SiteConfig');
const ContentSection = require('../models/ContentSection');
const TeamMember = require('../models/TeamMember');
const GalleryItem = require('../models/GalleryItem');
const Workshop = require('../models/Workshop');
const Post = require('../models/Post');
const Registration = require('../models/Registration');

const getSiteData = asyncHandler(async (_, res) => {
  const [
    config,
    sections,
    team,
    gallery,
    workshops,
    posts,
  ] = await Promise.all([
    SiteConfig.findOne().lean(),
    ContentSection.find().sort({ displayOrder: 1 }).lean(),
    TeamMember.find().sort({ displayOrder: 1, createdAt: 1 }).lean(),
    GalleryItem.find().sort({ eventDate: -1, createdAt: -1 }).limit(12).lean(),
    Workshop.find({ isActive: true }).sort({ scheduleDate: 1 }).lean(),
    Post.find({ isPublished: true }).sort({ publishedAt: -1, createdAt: -1 }).limit(6).lean(),
  ]);

  return res.json({
    config,
    sections,
    team,
    gallery,
    workshops,
    posts,
  });
});

const createRegistration = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const registration = await Registration.create(req.body);

  return res.status(201).json({
    message: 'Registration submitted successfully.',
    registration,
  });
});

module.exports = {
  getSiteData,
  createRegistration,
};
