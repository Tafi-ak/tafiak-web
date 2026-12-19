"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function PracticalFooter() {

  const [year, setYear] = useState(2026);
  
    useEffect(() => {
      setYear(new Date().getFullYear());
    }, []);

  return (
    <footer className="practical-footer">

      <p className="copy-right-text">&copy; {year} <Link href="/">Abdullahil Kafi</Link> &bull;{" "} <a href="https://github.com/Tafi-ak/tafiak-web/blob/main/LICENSE">MIT License</a></p>

    </footer>
  );
}
