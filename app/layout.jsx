import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "LaptopMatch | Smart laptop recommendations for UK shoppers",
  description: "Answer five quick questions and get matched with the right laptop for your needs and budget."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
