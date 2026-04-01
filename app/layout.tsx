import "./globals.css";
import { Manrope, Playfair_Display, Vazirmatn } from "next/font/google";

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
});

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
});

export const metadata = {
  title: "Restaurant",
  description: "Modern multilingual restaurant platform with reservations and dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa">
      <body className={`${sans.variable} ${display.variable} ${vazirmatn.variable}`}>
        {children}
      </body>
    </html>
  );
}
