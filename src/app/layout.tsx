import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteUrl } from "@/lib/site-url";
import "./dream.css";
import "./portal.css";
import "./studio.css";
import "./refinements.css";
import "./thrive.css";
import "./thrive-editorial.css";
import "./thrive-polish.css";
import "./thrive-hero-refined.css";
import ScrollMotion from "@/components/ui/scroll-motion";
import ExperienceProvider from "@/components/ui/experience-provider";
const inter = localFont({ src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", variable: "--font-manrope", display: "swap" });
const description = "Empowering persons with disabilities through capacity building, mentorship, coaching and skill development. Building an inclusive future from Northwestern Nigeria.";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), title: { default: "Thrive Disability Initiative | Everyone deserves to thrive", template: "%s | Thrive Disability Initiative" }, description,
  openGraph: { type: "website", url: siteUrl, locale: "en_NG", siteName: "Thrive Disability Initiative", title: "Thrive Disability Initiative | Everyone deserves to thrive", description, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: "Thrive Disability Initiative", description, images: ["/opengraph-image"] },
  applicationName: "Thrive Disability Initiative", category: "nonprofit",
  authors: [{name:"Thrive Disability Initiative",url:siteUrl}],
  robots: {index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1}},
  icons: { icon: [{url:"/favicon.svg",type:"image/svg+xml"},{url:"/favicon-32.png",sizes:"32x32",type:"image/png"}], shortcut:"/favicon.ico", apple:[{url:"/apple-touch-icon.png",sizes:"180x180",type:"image/png"}] }, manifest: "/manifest.webmanifest",
  alternates: {types:{"application/rss+xml":"/feed.xml"}},
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#001f54" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={inter.variable} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:`try{const p=JSON.parse(localStorage.getItem("dream-alive-experience")||"{}");const h=document.documentElement;const t=p.theme==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):p.theme==="dark"?"dark":"light";h.dataset.portalTheme=t;h.style.colorScheme=t;h.dataset.largeText=String(p.largeText===true);h.dataset.highContrast=String(p.contrast===true);h.dataset.reducedMotion=String(p.reducedMotion===true)}catch{}`}}/></head><body><a className="da-skip" href="#main-content">Skip to content</a><ExperienceProvider>{children}<ScrollMotion/></ExperienceProvider></body></html>;
}
