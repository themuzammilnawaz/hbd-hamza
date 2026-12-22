
import { Kalam } from "next/font/google";
import "./globals.css";

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata = {
  metadataBase: new URL("https://hbd-hamza.vercel.app"),

  title: "Happy Birthday! Hamza Bhai",
  description: "Celebrate your day with joy and happiness!",

  openGraph: {
    title: "Happy Birthday! Hamza Bhai",
    description: "Celebrate your day with joy and happiness!",
    url: "https://hbd-hamza.vercel.app/",
    siteName: "Happy Birthday Hamza",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 1600,
        alt: "Happy Birthday Hamza Bhai",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Happy Birthday! Hamza Bhai",
    description: "Celebrate your day with joy and happiness!",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${kalam.className} antialiased bg-black select-none`}
      >
        {children}
      </body>
    </html>
  );
}
