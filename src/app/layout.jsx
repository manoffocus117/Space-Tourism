import { Barlow_Condensed, Bellefair } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "swiper/css";
import "swiper/css/pagination";

const bellefair = Bellefair({
      variable: "--font-bellefair",
      weight: ["400"],
});

const barlowCondensed = Barlow_Condensed({
      variable: "--font-barlow-condensed",
      weight: ["400"],
});

export const metadata = {
      title: "Space Tourism",
      description: "A frontend challenge from Frontend Mentor",
};

const RootLayout = ({ children }) => {
      return (
            <html
                  lang="en"
                  className={`${bellefair.variable} ${barlowCondensed.variable} h-full antialiased`}
            >
                  <body className="min-h-full flex flex-col body-text">
                        <Navbar />
                        {children}
                        <Footer />
                  </body>
            </html>
      );
};

export default RootLayout;
