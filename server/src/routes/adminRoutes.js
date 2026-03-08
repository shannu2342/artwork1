const express = require('express');
const { body } = require('express-validator');
const { protect } = require('../middleware/auth');
const upload = require('../utils/upload');
const {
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
} = require('../controllers/adminController');

const router = express.Router();

router.use(protect);

router.get('/summary', getDashboardSummary);

router.get('/site', getSiteConfig);
router.put('/site', upsertSiteConfig);

router.get('/sections', listSections);
router.post('/sections', createSection);
router.put('/sections/:id', updateSection);
router.delete('/sections/:id', deleteSection);

router.get('/team', listTeam);
router.post('/team', createTeamMember);
router.put('/team/:id', updateTeamMember);
router.delete('/team/:id', deleteTeamMember);

router.get('/gallery', listGallery);
router.post('/gallery', createGalleryItem);
router.put('/gallery/:id', updateGalleryItem);
router.delete('/gallery/:id', deleteGalleryItem);

router.get('/workshops', listWorkshops);
router.post('/workshops', createWorkshop);
router.put('/workshops/:id', updateWorkshop);
router.delete('/workshops/:id', deleteWorkshop);

router.get('/posts', listPosts);
router.post(
  '/posts',
  [
    body('title').trim().notEmpty().withMessage('Title is required.'),
    body('content').trim().notEmpty().withMessage('Content is required.'),
  ],
  createPost
);
router.put('/posts/:id', updatePost);
router.delete('/posts/:id', deletePost);

router.get('/registrations', listRegistrations);
router.patch(
  '/registrations/:id/status',
  [
    body('status')
      .isIn(['new', 'contacted', 'enrolled', 'closed'])
      .withMessage('Invalid status value.'),
  ],
  updateRegistrationStatus
);
router.delete('/registrations/:id', deleteRegistration);

router.post('/upload', upload.single('image'), uploadImage);

module.exports = router;
