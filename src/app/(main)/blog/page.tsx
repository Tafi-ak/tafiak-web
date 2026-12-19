import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import { Math } from "@/components/Math";

export const metadata: Metadata = {
  title: "Blog",
}


export default function Blog() {
  return (

    <div>

      <h2 style={{textAlign: 'center'}}>No blog posts yet. Check back soon.</h2>
      
    </div>
    
  );
}