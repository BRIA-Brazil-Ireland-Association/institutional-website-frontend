import { AnnouncementBar } from "@/components/ui/announcement-bar";
import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import type { ReactNode } from "react";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
