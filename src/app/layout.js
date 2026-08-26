import "./globals.css";
import Navbar from "@/Components/Share/Navbar";
import { Providers } from "../Provider/Providers";
import Footer from "@/Components/Share/Footer";
import { ToastContainer } from "react-toastify";

export const metadata = {
  title: {
    default: "MediQueue - Tutor Booking System",
    template: "%s | MediQueue"
  },
  description: "Smart Tutor Booking Platform",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en" suppressHydrationWarning={true}
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning={true}>
        <Providers>
          <Navbar />
          <main className="container mx-auto ">
            {children}
          </main>
          <Footer />

            <ToastContainer />
        </Providers>


      </body>
    </html>
  );
}
