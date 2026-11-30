// Run: npm run seed   (loads .env.local, needs Node 20+)
import mongoose from "mongoose";
import dns from "node:dns";
import { Course, GalleryImage } from "../lib/models.js";
import { allCourses } from "../lib/coursesData.js";

try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (e) {}

const coursesToSeed = allCourses.map((c, i) => ({
  ...c,
  order: i + 1,
}));

console.log(`Connecting to MongoDB to seed ${coursesToSeed.length} courses...`);

try {
  await mongoose.connect(process.env.MONGODB_URI);
  await Course.deleteMany({});
  await Course.insertMany(coursesToSeed);
  
  // Keep existing gallery images or default 6
  const existingGallery = await GalleryImage.countDocuments();
  if (existingGallery === 0) {
    await GalleryImage.insertMany(
      [1, 2, 3, 4, 5, 6].map((n) => ({
        src: `/images/gallery${n}.jpg`,
        alt: "Sabedor Software",
        title: `Sabedor Campus & Training Activity ${n}`,
        order: n,
      }))
    );
  }

  console.log(`Successfully seeded ${coursesToSeed.length} courses into MongoDB!`);
} catch (err) {
  console.error("Seeding error:", err);
} finally {
  await mongoose.disconnect();
}
