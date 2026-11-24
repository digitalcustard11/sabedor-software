import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--f-body" });

export const metadata = {
  title: { default: "Sabedor Software India - Software development and IT training in Nashik", template: "%s | Sabedor Software India" },
  description: "Software development and job-oriented IT training in Nashik since 2012: Java, Android, PHP, .NET, web design, software testing and live project training.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
