const mongoose = require('mongoose');

const siteConfigSchema = new mongoose.Schema(
  {
    organizationName: { type: String, required: true },
    tagline: { type: String, required: true },
    founder: { type: String, default: '' },
    contactPhone: { type: String, default: '' },
    contactEmail: { type: String, default: '' },
    instagram: { type: String, default: '' },
    logo: { type: String, default: '' },
    heroTitle: { type: String, required: true },
    heroSubtitle: { type: String, required: true },
    heroImage: { type: String, default: '' },
    registrationIntro: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteConfig', siteConfigSchema);
