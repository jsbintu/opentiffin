import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SwaadEats - Authentic Indian & Global Cuisine Delivery",
  description: "Experience the finest Indian and global cuisine delivered fresh to your doorstep. Subscribe to our tiffin service for daily homemade meals.",
  keywords: "Indian food, tiffin service, food delivery, authentic cuisine, meal subscription, homemade food",
  authors: [{ name: "SwaadEats Team" }],
  creator: "SwaadEats",
  publisher: "SwaadEats",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    title: "SwaadEats - Authentic Indian & Global Cuisine",
    description: "Fresh, homemade meals delivered daily. Subscribe to our premium tiffin service.",
    url: "/",
    siteName: "SwaadEats",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SwaadEats - Delicious Food Delivery",
      },
    ],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SwaadEats - Authentic Indian & Global Cuisine",
    description: "Fresh, homemade meals delivered daily. Subscribe to our premium tiffin service.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-gray-50`}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#10B981',
                secondary: '#fff',
              },
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: '#EF4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </body>
    </html>
  );
}
