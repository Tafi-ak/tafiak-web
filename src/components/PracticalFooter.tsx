"use client";

import { useEffect, useState } from "react";
import { FaLinkedin, FaDiscord, FaGithub } from "react-icons/fa";

export default function PracticalFooter() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="practical-footer">
      <div className="practical-footer-inner">
        <p className="copy-right-text">
          &copy; {year} <span className="footer-dot">&bull;</span> Built and maintained by <a href="/">Abdullahil Kafi</a>
        </p>

        <div className="practical-footer-social-links">
          <a
            href="https://www.linkedin.com/in/abdullahilkafi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="https://discord.com/users/819907792935976992"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaDiscord size={20} />
          </a>
          <a
            href="https://github.com/Tafi-ak"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
