const { validationResult } = require('express-validator');
const asyncHandler = require('../utils/asyncHandler');
const SiteConfig = require('../models/SiteConfig');
const ContentSection = require('../models/ContentSection');
const TeamMember = require('../models/TeamMember');
const GalleryItem = require('../models/GalleryItem');
const Workshop = require('../models/Workshop');
const Post = require('../models/Post');
const Registration = require('../models/Registration');

const getDashboardSummary = asyncHandler(async (_, res) => {
  const [posts, workshops, gallery, team, registrations, sections] =
    await Promise.all([
      Post.countDocuments(),
      Workshop.countDocuments(),
      GalleryItem.countDocuments(),
      TeamMember.countDocuments(),
      Registration.countDocuments(),
      ContentSection.countDocuments(),
    ]);

  return res.json({
    posts,
    workshops,
    gallery,
    team,
    registrations,
    sections,
  });
});

const getSiteConfig = asyncHandler(async (_, res) => {
  const config = await SiteConfig.findOne();
  if (!config) {
    return res.status(404).json({ message: 'Site configuration not found.' });
  }
  return res.json(config);
});

const upsertSiteConfig = asyncHandler(async (req, res) => {
  const existing = await SiteConfig.findOne();

  if (!existing) {
    const config = await SiteConfig.create(req.body);
    return res.status(201).json(config);
  }

  Object.assign(existing, req.body);
  await existing.save();

  return res.json(existing);
});

const listSections = asyncHandler(async (_, res) => {
  const sections = await ContentSection.find().sort({ displayOrder: 1, createdAt: 1 });
  return res.json(sections);
});

const createSection = asyncHandler(async (req, res) => {
  const section = await ContentSection.create(req.body);
  return res.status(201).json(section);
});

const updateSection = asyncHandler(async (req, res) => {
  const section = await ContentSection.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!section) {
    return res.status(404).json({ message: 'Section not found.' });
  }

  return res.json(section);
});

const deleteSection = asyncHandler(async (req, res) => {
  const section = await ContentSection.findByIdAndDelete(req.params.id);
  if (!section) {
    return res.status(404).json({ message: 'Section not found.' });
  }
  return res.json({ message: 'Section deleted.' });
});

const listTeam = asyncHandler(async (_, res) => {
  const members = await TeamMember.find().sort({ displayOrder: 1, createdAt: 1 });
  return res.json(members);
});

const createTeamMember = asyncHandler(async (req, res) => {
  const member = await TeamMember.create(req.body);
  return res.status(201).json(member);
});

const updateTeamMember = asyncHandler(async (req, res) => {
  const member = await TeamMember.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!member) {
    return res.status(404).json({ message: 'Team member not found.' });
  }

  return res.json(member);
});

const deleteTeamMember = asyncHandler(async (req, res) => {
  const member = await TeamMember.findByIdAndDelete(req.params.id);
  if (!member) {
    return res.status(404).json({ message: 'Team member not found.' });
  }
  return res.json({ message: 'Team member deleted.' });
});

const listGallery = asyncHandler(async (_, res) => {
  const items = await GalleryItem.find().sort({ eventDate: -1, createdAt: -1 });
  return res.json(items);
});

const createGalleryItem = asyncHandler(async (req, res) => {
  const item = await GalleryItem.create(req.body);
  return res.status(201).json(item);
});

const updateGalleryItem = asyncHandler(async (req, res) => {
  const item = await GalleryItem.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!item) {
    return res.status(404).json({ message: 'Gallery item not found.' });
  }

  return res.json(item);
});

const deleteGalleryItem = asyncHandler(async (req, res) => {
  const item = await GalleryItem.findByIdAndDelete(req.params.id);
  if (!item) {
    return res.status(404).json({ message: 'Gallery item not found.' });
  }
  return res.json({ message: 'Gallery item deleted.' });
});

const listWorkshops = asyncHandler(async (_, res) => {
  const workshops = await Workshop.find().sort({ scheduleDate: 1, createdAt: 1 });
  return res.json(workshops);
});

const createWorkshop = asyncHandler(async (req, res) => {
  const workshop = await Workshop.create(req.body);
  return res.status(201).json(workshop);
});

const updateWorkshop = asyncHandler(async (req, res) => {
  const workshop = await Workshop.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!workshop) {
    return res.status(404).json({ message: 'Workshop not found.' });
  }

  return res.json(workshop);
});

const deleteWorkshop = asyncHandler(async (req, res) => {
  const workshop = await Workshop.findByIdAndDelete(req.params.id);
  if (!workshop) {
    return res.status(404).json({ message: 'Workshop not found.' });
  }
  return res.json({ message: 'Workshop deleted.' });
});

const normalizePostPayload = (payload) => {
  const normalized = { ...payload };

  if (typeof payload.tags === 'string') {
    normalized.tags = payload.tags
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return normalized;
};

const listPosts = asyncHandler(async (_, res) => {
  const posts = await Post.find().sort({ publishedAt: -1, createdAt: -1 });
  return res.json(posts);
});

const createPost = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const payload = normalizePostPayload(req.body);
  const post = await Post.create(payload);
  return res.status(201).json(post);
});

const updatePost = asyncHandler(async (req, res) => {
  const payload = normalizePostPayload(req.body);
  const post = await Post.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });

  if (!post) {
    return res.status(404).json({ message: 'Post not found.' });
  }

  return res.json(post);
});

const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findByIdAndDelete(req.params.id);
  if (!post) {
    return res.status(404).json({ message: 'Post not found.' });
  }
  return res.json({ message: 'Post deleted.' });
});

const listRegistrations = asyncHandler(async (_, res) => {
  const registrations = await Registration.find().sort({ createdAt: -1 });
  return res.json(registrations);
});

const updateRegistrationStatus = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const registration = await Registration.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true }
  );

  if (!registration) {
    return res.status(404).json({ message: 'Registration not found.' });
  }

  return res.json(registration);
});

const deleteRegistration = asyncHandler(async (req, res) => {
  const registration = await Registration.findByIdAndDelete(req.params.id);
  if (!registration) {
    return res.status(404).json({ message: 'Registration not found.' });
  }
  return res.json({ message: 'Registration deleted.' });
});

const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }

  return res.status(201).json({
    message: 'Image uploaded successfully.',
    filePath: `/uploads/${req.file.filename}`,
  });
});

module.exports = {
  getDashboardSummary,
  getSiteConfig,
  upsertSiteConfig,
  listSections,
  createSection,
  updateSection,
  deleteSection,
  listTeam,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
  listGallery,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
  listWorkshops,
  createWorkshop,
  updateWorkshop,
  deleteWorkshop,
  listPosts,
  createPost,
  updatePost,
  deletePost,
  listRegistrations,
  updateRegistrationStatus,
  deleteRegistration,
  uploadImage,
};
