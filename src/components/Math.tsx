// src/components/Math.tsx
import katex from "katex";

interface MathProps {
  children: string;
  block?: boolean;
  className?: string;
}

export function Math({ children, block = false, className = "" }: MathProps) {
  const html = katex.renderToString(children, {
    throwOnError: false,
    displayMode: block,
  });

  if (block) {
    return (
      <span
        className={`block my-4 overflow-x-auto text-center ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );


  // ========== USAGE ==========

  // <Math>{String.raw`a^2 + b^2 = c^2`}</Math>
  // <Math block>{String.raw`\sum_{i=1}^{n} i = \frac{n(n+1)}{2}`}</Math>

  // load the following 2 files
  // import "katex/dist/katex.min.css";
  // import { Math } from "@/components/Math";

}
