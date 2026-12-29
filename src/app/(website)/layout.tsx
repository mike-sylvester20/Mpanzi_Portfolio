import ScrollReveals from "@/components/animations/ScrollReveals";
import Link from "next/link";
import Landscape from "@/features/home/animations/Landscape";
import type { ReactNode } from "react";
import Header from "@/components/layouts/website/Header";
import Footer from "@/components/layouts/website/Footer";
export default function WebsiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div id="top" tabIndex={-1} aria-label="Page start" role="group" />
      <Link className="skip" href="#main">
        Skip to content
      </Link>
      <Landscape />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <ScrollReveals />
    </>
  );
}
