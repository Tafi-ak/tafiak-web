"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isPractical =
    pathname === "/practical" || pathname.startsWith("/practical/");

  if (isPractical) {
    return <>{children}</>;
  }

  return (
    <div className="page-container">
      <Header />

      <main className="content">
        <div className="each-page-box">{children}</div>
      </main>

      <Footer />
    </div>
  );
}
