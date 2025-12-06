import type { Metadata } from "next";
import { Inter, Outfit, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { resume } from "@/data/resume";
import { ScrollProgress } from "@/components/ui/scroll-progress";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-roboto-mono" });

export const metadata: Metadata = {
  title: `${resume.personalInfo.name} | ${resume.personalInfo.role}`,
  description: resume.personalInfo.bio,
  keywords: ["Python Developer", "Django", "FastAPI", "Backend Engineer", "Portfolio", "Athul Rajagopalan"],
  openGraph: {
    title: `${resume.personalInfo.name} - Portfolio`,
    description: resume.personalInfo.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${outfit.variable} ${robotoMono.variable} antialiased bg-background text-foreground selection:bg-primary/20 selection:text-primary`}>
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
