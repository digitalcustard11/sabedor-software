import PageBanner from "@/components/PageBanner";
import CourseTabs from "@/components/CourseTabs";
import { getCourses } from "@/lib/data";

export const metadata = { title: "Industrial training" };
export const dynamic = "force-dynamic";

export default async function Courses() {
  const courses = await getCourses();
  return (
    <>
      <PageBanner title="Our courses" />
      <section className="section">
        <div className="wrap">
          {courses.length ? (
            <CourseTabs courses={courses} />
          ) : (
            <p>No courses found. Check MONGODB_URI and run <code>npm run seed</code>.</p>
          )}
        </div>
      </section>
    </>
  );
}
