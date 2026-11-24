import mongoose from "mongoose";
const { Schema, models, model } = mongoose;

const CourseSchema = new Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  order: { type: Number, default: 0 },
  duration: String,
  groups: [{ heading: String, text: String, items: [String] }],
});

const ContactSchema = new Schema(
  {
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, maxlength: 150 },
    subject: { type: String, maxlength: 200 },
    message: { type: String, required: true, maxlength: 3000 },
  },
  { timestamps: true }
);

const DemoSchema = new Schema(
  {
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, maxlength: 150 },
    mobile: { type: String, required: true, maxlength: 20 },
    subject: { type: String, maxlength: 200 },
    preferredTime: String,
  },
  { timestamps: true }
);

const GallerySchema = new Schema(
  {
    src: { type: String, required: true },
    alt: { type: String, default: "Sabedor Software India" },
    title: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Course = models.Course || model("Course", CourseSchema);
export const Contact = models.Contact || model("Contact", ContactSchema);
export const DemoRequest = models.DemoRequest || model("DemoRequest", DemoSchema);
export const GalleryImage = models.GalleryImage || model("GalleryImage", GallerySchema);
