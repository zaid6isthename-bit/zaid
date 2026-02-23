import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Navi Mumbai House Price Predictor | AI-Powered Real Estate Analytics",
  description: "Predict property prices in Navi Mumbai with high accuracy using our advanced Machine Learning model. Real-time insights for Vashi, Kharghar, Panvel, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="bg-mesh" />
        {children}
      </body>
    </html>
  );
}
