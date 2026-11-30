import { getAdminNotificationHtml } from "./templates/adminNotification.js";
import { getStudentConfirmationHtml } from "./templates/studentConfirmation.js";

const testData = {
  name: "Aarav Deshmukh",
  email: "aarav.test@example.com",
  mobile: "+91 98220 12345",
  subject: ".NET FullStack Web Development",
  course: ".NET FullStack Web Development",
  message: "Hello Sabedor team,\nI would like to inquire about the upcoming batch timing and fee structure for the .NET FullStack training.\nThank you!",
  submittedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
};

console.log("Rendering Admin Notification Template...");
const adminHtml = getAdminNotificationHtml(testData);
if (
  adminHtml.includes("Aarav Deshmukh") &&
  adminHtml.includes("+91 98220 12345") &&
  adminHtml.includes(".NET FullStack") &&
  adminHtml.includes("Sabedor Software") &&
  adminHtml.includes("NEW ENQUIRY RECEIVED")
) {
  console.log("✅ Admin Notification Template rendered successfully with all required fields!");
} else {
  console.error("❌ Admin Notification Template missing required elements.");
  process.exit(1);
}

console.log("\nRendering Student Confirmation Template...");
const studentHtml = getStudentConfirmationHtml(testData);
if (
  studentHtml.includes("Aarav Deshmukh") &&
  studentHtml.includes("Thank You for Reaching Out") &&
  studentHtml.includes(".NET FullStack") &&
  studentHtml.includes("Free Value-Added Placement Workshops") &&
  studentHtml.includes("info@sabedorsoftware.com") &&
  studentHtml.includes("+91 92253 60135")
) {
  console.log("✅ Student Confirmation Template rendered successfully with all required fields and branding!");
} else {
  console.error("❌ Student Confirmation Template missing required elements.");
  process.exit(1);
}

console.log("\nAll templates validated with 100% success!");
