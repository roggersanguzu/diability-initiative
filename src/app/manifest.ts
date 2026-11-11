import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Thrive Disability Initiative | Everyone deserves to thrive", short_name: "Thrive Disability Initiative", description: "Empowering persons with disabilities to thrive.", start_url: "/", display: "standalone", background_color: "#f4f7fb", theme_color: "#001f54", icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose:"any" },{src:"/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"}] };
}
