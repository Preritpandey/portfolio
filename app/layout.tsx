import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
export const metadata: Metadata = {
  title: "Prerit Pandey | Software Developer",
  description: "Portfolio of Prerit Pandey, Computer Science graduate and Junior Flutter Developer based in Kathmandu, Nepal.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader /><main>{children}</main><SiteFooter /></body></html>;
}
