import { connectDB } from "./mongodb.js";
import { Course, GalleryImage } from "./models.js";
import { allCourses } from "./coursesData.js";

const plain = (docs) => JSON.parse(JSON.stringify(docs));

export async function getCourses() {
  try {
    await connectDB();
    const docs = await Course.find().sort({ order: 1 }).lean();
    if (docs && docs.length > 0) {
      return plain(docs);
    }
  } catch (e) {
    console.error("getCourses DB error, falling back to static dataset:", e.message);
  }
  // Fallback to verified courses data if database is empty or offline
  return allCourses.map((c, i) => ({ ...c, order: i + 1 }));
}

export async function getGallery() {
  try {
    await connectDB();
    const docs = await GalleryImage.find().sort({ order: 1 }).lean();
    if (docs && docs.length > 0) {
      return plain(docs);
    }
  } catch (e) {
    console.error("getGallery DB error:", e.message);
  }
  return [1, 2, 3, 4, 5, 6].map((n) => ({
    src: `/images/gallery${n}.jpg`,
    title: `Sabedor Campus & Training Activity ${n}`,
    alt: "Sabedor Software",
    order: n,
  }));
}
