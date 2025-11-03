import { Geist, Geist_Mono, Inter, Manrope, Poppins } from "next/font/google";
import 'bootstrap/dist/css/bootstrap.min.css'
import "./globals.css";
import BootstrapClient from "./Components/Bootstrap/BootstrapClient";
import NavIndex from "./Components/Navbar";
import FooterIndex from "./Components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})


const inter = Inter(
  {
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-inter',
    display: 'swap',
  }
)


const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Practice Next.Js",
  description: "Practice Project for Next.Js using External CSS and Cleaner file & folder structure",
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${manrope.className} ${poppins.variable} ${inter.variable}`}>
        <BootstrapClient />
        <NavIndex />
        {children}
        <FooterIndex />
      </body>
    </html>
  );
}
