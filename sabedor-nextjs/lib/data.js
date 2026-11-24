import { connectDB } from "./mongodb.js";
import { Course, GalleryImage } from "./models.js";

const plain = (docs) => JSON.parse(JSON.stringify(docs));

export async function getCourses() {
  try {
    await connectDB();
    return plain(await Course.find().sort({ order: 1 }).lean());
  } catch (e) {
    console.error("getCourses:", e.message);
    return [];
  }
}

export async function getGallery() {
  try {
    await connectDB();
    return plain(await GalleryImage.find().sort({ order: 1 }).lean());
  } catch (e) {
    console.error("getGallery:", e.message);
    return [];
  }
}
