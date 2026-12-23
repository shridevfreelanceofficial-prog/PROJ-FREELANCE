import type { Metadata } from "next";
import { Spectral, Montserrat } from "next/font/google";
import LegacyScripts from "@/components/public/LegacyScripts";
import PublicFloatingActions from "@/components/public/PublicFloatingActions";

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--spectral",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShriDev Freelance | Websites, Custom Software & Automation",
  description:
    "ShriDev Freelance builds high-performance websites, mobile apps, custom software, and AI automation workflows for growing brands.",
};

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${spectral.variable} ${montserrat.variable} public-animated-site`}>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
      />
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/material-design-iconic-font/2.2.0/css/material-design-iconic-font.min.css"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css"
      />
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css"
      />
      <link rel="stylesheet" href="/assets/css/style.css?v=36" />
      <link rel="stylesheet" href="/assets/css/responsive.css?v=36" />
      <link rel="stylesheet" href="/assets/css/loader.css?v=36" />
      {children}
      <PublicFloatingActions />
      <LegacyScripts />
    </div>
  );
}
