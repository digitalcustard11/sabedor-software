import { allCourses } from "./coursesData.js";

export function getCourses() {
  return allCourses.map((c, i) => ({ ...c, order: i + 1 }));
}

export function getGallery() {
  return [1, 2, 3, 4, 5, 6].map((n) => ({
    id: `gallery-${n}`,
    src: `/images/gallery${n}.jpg`,
    // title: `Sabedor Campus & Training Activity ${n}`,
    //alt: `Sabedor Software Campus Activity ${n}`,
    order: n,
  }));
}
