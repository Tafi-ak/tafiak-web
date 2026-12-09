import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import { Math } from "@/components/Math";


export const metadata: Metadata = {
  title: "Tafiak",
}


export default function Tafiak() {
  return (
    <div>

      <h1>The name: Tafiak</h1>

      <p>Across most corners of the internet&mdash;including {" "}
        <a href="https://artofproblemsolving.com/community/user/549337" target="_blank" rel="noopener noreferrer">AoPS</a>, {" "}
        <a href="https://discord.com/users/819907792935976992" target="_blank" rel="noopener noreferrer">Discord</a>, {" "}
        <a href="https://github.com/Tafi-ak" target="_blank" rel="noopener noreferrer">GitHub</a>, {" "}
        and so on&mdash;I&apos;m known as <code>tafiak</code>. Since that&apos;s how most people recognize me, <a href="https://tafiak.com">tafiak.com</a> felt like the obvious choice for my domain. Also, I like short web names, so yeah.
      </p>



      <h2>Making tafiak.com</h2>

      <p>
        I spent about a month figuring out everything needed to build and launch a personal website. Here is a quick overview of the process:
      </p>

      <p>
        To be honest, I had no idea what I was doing at first. I watched a ton of YouTube videos and had to learn a lot of new things from scratch&mdash;including Git, VS Code, and the Next.js framework. At first, I was thinking of using <a href="https://astro.build/" target="_blank" rel="noopener noreferrer">Astro</a>, but for some reason, I ended up switching to Next.js. I also had to figure out how to deploy a website on Hostinger, which was a bit tricky in the beginning, but after plenty of trial and error, I finally got everything working.
      </p>




      <h2>Colophon</h2>

      <p>
        For anyone curious about the setup behind this website, here are a few details:
      </p>

      <ul className="tafiak-misc-ul">


        <li>
          This website is built with the {" "}
          <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer">Next.js</a> framework, and the full source code can be found on {" "}
          <a href="https://github.com/Tafi-ak/tafiak-web" target="_blank" rel="noopener noreferrer">github.com/Tafi-ak/tafiak-web</a>.
        </li>

        <li>
          Written in VS Code on Windows and pushed via Git.
        </li>

        <li>
          Currently, this website is hosted on <a href="https://hostinger.com" target="_blank" rel="noopener noreferrer">Hostinger</a>, which is also where the domain is registered.
        </li>

        <li>
          This site borrows a bit of the flavor of <a href="https://web.evanchen.cc/" target="_blank" rel="noopener noreferrer">Evan Chen</a>&apos;s personal website, especially on the <code>about</code> page including styling the links in classic <Math>{String.raw`\LaTeX{}`}</Math> blue.
        </li>

        <li>
          First launched in October 2026. The source code is open-source under the {" "}
          <a href="https://github.com/Tafi-ak/tafiak-web/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MIT License</a>.
        </li>
        

        
      </ul>



      

    </div>
  );
}