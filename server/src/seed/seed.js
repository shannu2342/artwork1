require('dotenv').config();
const connectDB = require('../config/db');
const Admin = require('../models/Admin');
const SiteConfig = require('../models/SiteConfig');
const ContentSection = require('../models/ContentSection');
const TeamMember = require('../models/TeamMember');
const GalleryItem = require('../models/GalleryItem');
const Workshop = require('../models/Workshop');
const Post = require('../models/Post');
const {
  siteConfig,
  sections,
  team,
  gallery,
  workshops,
  posts,
} = require('./seedData');

const seed = async () => {
  await connectDB();

  try {
    await Promise.all([
      SiteConfig.deleteMany({}),
      ContentSection.deleteMany({}),
      TeamMember.deleteMany({}),
      GalleryItem.deleteMany({}),
      Workshop.deleteMany({}),
      Post.deleteMany({}),
    ]);

    await SiteConfig.create(siteConfig);
    await ContentSection.insertMany(sections);
    await TeamMember.insertMany(team);
    await GalleryItem.insertMany(gallery);
    await Workshop.insertMany(workshops);
    await Post.insertMany(posts);

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@limitlessart.org';
    const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

    const existingAdmin = await Admin.findOne({ email: adminEmail });

    if (!existingAdmin) {
      await Admin.create({
        name: 'Limitless Art Admin',
        email: adminEmail,
        password: adminPassword,
      });
      console.log(`Admin created: ${adminEmail}`);
    } else {
      existingAdmin.name = 'Limitless Art Admin';
      existingAdmin.password = adminPassword;
      await existingAdmin.save();
      console.log(`Admin updated: ${adminEmail}`);
    }

    console.log('Seed completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seed();
