import type { Metadata } from "next";
import PracticalHeader from "./_components/PracticalHeader";
import PracticalFooter from "./_components/PracticalFooter";
import "./practical.css";


export const metadata: Metadata = {
  title: {
    default: "Practical",
    template: "%s \u2022 Practical",
  },
};

export default function PracticalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (

    <div className="practical-container">

      <PracticalHeader />

      <main className="practical-content">{children}</main>

      <PracticalFooter />
      
    </div>

  );
}