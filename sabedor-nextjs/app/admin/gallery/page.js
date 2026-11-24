import { connectDB } from "@/lib/mongodb";
import { Contact, DemoRequest, GalleryImage } from "@/lib/models";
import AdminDashboard from "@/components/AdminDashboard";

export const metadata = { title: "Gallery Control | Sabedor Admin", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  let demos = [];
  let contacts = [];
  let images = [];
  let dbError = null;

  try {
    await connectDB();
    const [demosData, contactsData, imagesData] = await Promise.all([
      DemoRequest.find().sort({ createdAt: -1 }).limit(200).lean(),
      Contact.find().sort({ createdAt: -1 }).limit(200).lean(),
      GalleryImage.find().sort({ order: 1, createdAt: -1 }).lean(),
    ]);

    demos = JSON.parse(JSON.stringify(demosData));
    contacts = JSON.parse(JSON.stringify(contactsData));
    images = JSON.parse(JSON.stringify(imagesData));
  } catch (err) {
    console.error("Admin Gallery DB load error:", err.message);
    dbError = err.message;
  }

  return (
    <AdminDashboard
      initialDemos={demos}
      initialContacts={contacts}
      initialImages={images}
      initialTab="gallery"
      dbError={dbError}
    />
  );
}
