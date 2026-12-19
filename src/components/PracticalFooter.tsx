"use client";

import { useEffect, useState } from "react";

export default function PracticalFooter() {

  const [year, setYear] = useState(2026);
  
    useEffect(() => {
      setYear(new Date().getFullYear());
    }, []);

  return (
    <footer className="practical-footer">

      <p className="copy-right-text">&copy; {year} <a href="/">Abdullahil Kafi</a> &bull;{" "} <a href="https://github.com/Tafi-ak/tafiak-web/blob/main/LICENSE">MIT License</a></p>

    </footer>
  );
}
