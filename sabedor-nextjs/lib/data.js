import fs from "node:fs";
import path from "node:path";
import { allCourses } from "./coursesData.js";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
const EXCLUDED_ROOT_IMAGES = new Set([
  "logo.png",
  "logo-footer.png",
  "hero-background.png",
]);


const STAFF_ORDER = [
  "Mr. Aniruddha More Director",
  "Mrs. Chetana More Director",
  "Janhavi  Donde- Java Developer and Sr Faculty",
  "Anushka - HR",
  "Vaishanavi - HR Admin",
  "Shruti Bore-HR",
  "Sakshi Mahajan-Admin",
  "Prachi Salve - Manager"
];


const clean = (s = "") => s.toLowerCase().replace(/\s+/g, " ").trim();

function readImagesFromDir(dirPath, urlPrefix, excludedNames = new Set()) {
  if (!fs.existsSync(dirPath)) return [];

  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        !excludedNames.has(entry.name.toLowerCase()) &&
        IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
    )
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }))
    .map((entry) => ({
      id: `${urlPrefix}/${entry.name}`,
      src: `${urlPrefix}/${encodeURIComponent(entry.name)}`,
    }));
}

export function getCourses() {
  return allCourses.map((c, i) => ({ ...c, order: i + 1 }));
}

export function getGallery() {
  const imagesRoot = path.join(process.cwd(), "public", "images");
  const rootImages = readImagesFromDir(imagesRoot, "/images", EXCLUDED_ROOT_IMAGES);
  const galleryDirImages = readImagesFromDir(
    path.join(imagesRoot, "Gallery"),
    "/images/Gallery"
  );

  const combined = [...rootImages, ...galleryDirImages];
  const seen = new Set();

  return combined
    .filter((item) => {
      if (seen.has(item.src)) return false;
      seen.add(item.src);
      return true;
    })
    .map((item, index) => ({
      ...item,
      order: index + 1,
    }));
}

export function getStaff() {
  const staffDir = path.join(process.cwd(), "public", "images", "Staff-5");

  const staff = readImagesFromDir(staffDir, "/images/Staff-5").map((item) => ({
    ...item,
    name: path.parse(item.id).name.replace(/\s+/g, " ").trim(),
  }));


  const rank = (name) => {
    const i = STAFF_ORDER.findIndex((n) => clean(n) === clean(name));
    return i === -1 ? 999 : i;
  };

  return staff.sort((a, b) => rank(a.name) - rank(b.name));
}