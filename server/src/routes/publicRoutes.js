const express = require('express');
const { body } = require('express-validator');
const {
  getSiteData,
  createRegistration,
} = require('../controllers/publicController');

const router = express.Router();

router.get('/site', getSiteData);

router.post(
  '/registrations',
  [
    body('childName').trim().notEmpty().withMessage('Child name is required.'),
    body('age')
      .isInt({ min: 3, max: 30 })
      .withMessage('Age must be between 3 and 30.'),
    body('guardianName')
      .trim()
      .notEmpty()
      .withMessage('Guardian name is required.'),
    body('email').isEmail().withMessage('Valid email is required.'),
    body('phone').trim().notEmpty().withMessage('Phone is required.'),
    body('preferredProgram')
      .trim()
      .notEmpty()
      .withMessage('Preferred program is required.'),
  ],
  createRegistration
);

module.exports = router;
