// Run: npm run seed   (loads .env.local, needs Node 20+)
import mongoose from "mongoose";
import dns from "node:dns";
import { Course, GalleryImage } from "../lib/models.js";

try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (e) {}

const list = (s) => s.split(",").map((x) => x.trim()).filter(Boolean);

const gameTopics = "Collision detection, Gravity effect code, Jump code and equation, Introduction of axis, Points and distances, Line drawing algorithm, Graphics creation, Stage creation, Level selection, Level difficulties, Hero and enemies creation, Sound effects, In game music, Dealing with DLL, Creation of DLL, Working with character, Character movements vs properties, Understanding of screen resolution, Understanding DPI, Creating maps, Saving and opening of maps, Image editing, Double buffer, Working with double buffer, Buffering games, Dealing with transparencies, Making objects transparent, Understanding of game engine, Creation of game engine, Infinite loops, Benefits of infinite loops in games, Score counting and update, Multithreading in games, Games splash screen, User controls, Custom dialog boxes, Creation of custom dialog boxes, Manage class and objects, Role of classes and objects in games, Enumerations, Artificial intelligence (AI) concept, Working on AI, Creating enemy + hero + objects AI, Understanding sprites, Working with sprites, Animating sprites, .Png images in games, Deciding sprites sequence, Story board, Scripts, Types of games, Rectangle and Boolean class, Motion physics in games, Team work in game programming";

const courses = [
  { slug: "software-testing", title: "Diploma In Software Testing", duration: "40-45 Days", groups: [
    { heading: "Key points", text: "Software testing is a fundamental component of software quality assurance and represents a review of specification, design and coding. This course is beneficial to students and working professionals who want to make a career as a software tester." },
    { heading: "Manual testing", items: list("Testing principles & concepts, Software verification and validation, Testing types, Business scenario matrix, Test cases & scripts, Test execution, Query log, Defect management, Defect & testing calls, Business email writing, Projects") },
    { heading: "Automation testing tools", items: list("QTP basic & advance, Selenium, JUnit") } ] },
  { slug: "android", title: "Diploma In Android Technology", duration: "40-45 Days", groups: [
    { heading: "Basic Android", items: list("Basics of mobility, Basics of Android, Android installation & configuration, Android fundamentals, Android framework, Android SQLite DB, Android media") },
    { heading: "Advanced Android", items: list("Processes & threads, Data storage, Security & permissions, Widgets, Animation, Sensors, Wifi & Bluetooth, GPS, Location & maps, Introduction to NDK, Android market & monetizing the app, Publishing application, Performance & best practices") } ] },
  { slug: "c", title: "C Programming Language", duration: "30-35 Days", groups: [
    { heading: "Key points", text: "This course is beneficial to beginners in the IT field. It is also useful to build logic of programming techniques." },
    { heading: "Main topics", items: list("Basic concepts of C, Control flow statements, Functions, Array, Pointers, Structure, File handling and graphics") } ] },
  { slug: "cpp", title: "C++ Programming Language", duration: "30-35 Days", groups: [
    { heading: "Key points", text: "This course is beneficial to beginners for understanding OOP concepts." },
    { heading: "Main topics", items: list("Principles of object oriented programming, Data types, Classes & objects, Inheritance, Polymorphism, Arrays, Pointers, File handling & template") } ] },
  { slug: "core-java", title: "Core Java", duration: "30-35 Days", groups: [
    { heading: "Main topics", items: list("Introduction to Java, Data types & variables, Operators & expressions, Object oriented programming in Java, Packages, Exception handling, Introduction to threads, AWT / Applet") } ] },
  { slug: "advanced-java", title: "Advanced Java", duration: "30-35 Days", groups: [
    { heading: "Main topics", items: list("Overview of Java, Swing, JDBC, Servlet, JSP, Java beans, Networking and RMI") } ] },
  { slug: "web-designing", title: "Web Designing", duration: "", groups: [
    { heading: "Main topics", items: list("HTML, CSS, Photoshop, HTML+CSS, Design tools, Website conversion, HTML5, CSS3, HTML5 website, Responsive website, Canvas, Media query, Font and font conversion") } ] },
  { slug: "php-mysql", title: "PHP MySQL", duration: "30-35 Days", groups: [
    { heading: "Main topics", items: list("Introduction to web technology, HTML, CSS & XML basics, PHP installation & execution, PHP basics, MySQL database basics, State management, JavaScript, XML and web services, CURL, Basic AJAX and setup") } ] },
  // NOTE: the original site's VB .Net tab repeated the PHP MySQL text. Fill in the real syllabus here or in MongoDB.
  { slug: "vb-net", title: "VB .Net", duration: "30-35 Days", groups: [] },
  { slug: "csharp-net", title: "C# .Net", duration: "30-35 Days", groups: [
    { heading: "Main topics", items: list("Microsoft .NET Framework, Object oriented programming in C#.Net, Introduction to Windows Form, Controls in C#, File handling, Exception handling, ADO.NET, Introduction to WPF and WCF services, Setup / deployment of C# project") } ] },
  { slug: "asp-net", title: "ASP .Net", duration: "40 Days", groups: [
    { heading: "Main topics", items: list("Introduction to ASP.Net, Introduction to HTML & CSS, Server & validation controls in ASP.Net, State management in ASP.Net, Caching, Themes and skins, ADO.Net, Security in ASP.Net, Web services & deployment") } ] },
  { slug: "student-projects", title: "Project Development For Students", duration: "6 months or 1 year", groups: [
    { heading: "For B.E, BCS, MCA, MCS, DIP students", text: "We provide internship and industrial training with live projects for students with fresh and innovative ideas. Project training runs for 6 months or 1 year depending on the scope of the project." },
    { heading: "Platforms", items: ["Android development", "Java development", ".Net development", "PHP development"] },
    { heading: "Fees", text: "9-10k per student." },
    { heading: "What you get", items: ["Training + 1 project", "100% practical training modules", "Industrial faculty who are well trained in software development", "Training methodology: 1 faculty for 1 student/group", "Exposure to real IT projects", "High quality reference material for accelerated learning", "Soft skills training", "Interview preparation"] } ] },
  { slug: "game-programming", title: "Game Programming", duration: "", groups: [
    { heading: "Topics", items: list(gameTopics) },
    { heading: "Activities", items: ["Team game as project", "Collecting sprites and sounds", "Stages and level selection and creation", "Gravity and collision code"] },
    { heading: "3 games during the course", items: ["Board game", "Level based games", "Buffered games"] } ] },
].map((c, i) => ({ ...c, order: i + 1 }));

await mongoose.connect(process.env.MONGODB_URI);
await Course.deleteMany({});
await Course.insertMany(courses);
await GalleryImage.deleteMany({});
await GalleryImage.insertMany([1, 2, 3, 4, 5, 6].map((n) => ({ src: `/images/gallery${n}.jpg`, order: n })));
console.log(`Seeded ${courses.length} courses and 6 gallery images.`);
await mongoose.disconnect();
