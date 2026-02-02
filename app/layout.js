import Footer from "@/components/Footer";
import "./globals.css";
import Navbar from '@/components/Navbar';
export const metadata = {
  title: "Crypto Web3 Template",
  description: "Next.js Crypto Landing Page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-800">
        <Navbar/>
        
        {children}
        <Footer />
      </body>
    </html>
  );
}
