import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writers",
  description: "List of practical writers",
}

const writers = [
  {
    slug: "a-n-science-lab",
    name: "A & N Science Lab",
    subjects: "স্বল্প মূল্যে নিখুঁত ও সুন্দর হাতের লেখায় প্রাকটিক্যাল খাতা লিখে দেওয়া হয়!",
    note: "HSC Science • Physics • Chemistry • Math • Biology • ICT",
  },
  {
    slug: "practical-hub-bd",
    name: "Practical Hub BD",
    subjects: "তত্ত্ব থেকে প্রয়োগে, নির্ভুল প্র্যাকটিক্যাল খাতা তৈরিতে আমরা আপনার নির্ভরযোগ্য সহযোগী।",
    note: "HSC Science • Physics • Chemistry • Math • Biology • ICT",
  },
  {
    slug: "xyz",
    name: "XYZ",
    subjects: "প্র্যাকটিক্যাল ঘর",
    note: "HSC Science • Fast delivery",
  },
];

export default function WritersPage() {
  return (
    <>

      <section>

        
        <h1 style={{fontSize: "20px"}}>Writers</h1>
        <p className="writers-intro">
          প্রোফাইল দেখতে বা অর্ডার করতে নিচের যেকোনো বক্সে ক্লিক করুন, প্রোফাইল ইংরেজি নামের আদ্যক্ষর অনুযায়ী সাজানো।
        </p>

        <div className="writers-grid">
          {writers.map((writer) => (
            <a
              key={writer.slug}
              href={`/practical/writers/${writer.slug}`}
              className="writer-card"
            >
              <h2 className="writer-name">{writer.name}</h2>
              <p className="writer-subjects">{writer.subjects}</p>
              <p className="writer-note">{writer.note}</p>
            </a>
          ))}
        </div>





        <div className="join-writer-box">
          <div>
            <h2 className="join-writer-title">আপনিও কি প্র্যাকটিক্যাল খাতা লেখেন?</h2>
            <p className="join-writer-text">
              আপনার হাতের লেখা ও চিত্র সুন্দর, অথবা হাতে প্রচুর সময় আছে? তাহলে ছাত্রছাত্রীদের থেকে অর্ডার নিতে আগ্রহী হলে ফ্রিতে আমাদের এই তালিকায় যুক্ত হতে হোয়াটসঅ্যাপে বা ইমেইলে যোগাযোগ করুন।
            </p>
          </div>

          <div className="join-writer-actions">
            <a
              href="https://wa.me/8801735198945"
              target="_blank"
              rel="noopener noreferrer"
              className="join-writer-btn primary"
            >
              WhatsApp
            </a>

            <a
              href="mailto:kafi@tafiak.com"
              className="join-writer-btn secondary"
            >
              Email
            </a>
          </div>
        </div>


      </section>






      <style>{/* css */`
        .writers-intro {
          color: #000000;
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
        }

        .writers-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .writer-card {
          background-color: #f4f1e9;
          color: #181a18;
          border: .5px solid #181a18;
          border-radius: 4px;
          padding: 1rem 1.15rem;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.12s ease;
        }

        .writer-card:hover {
          background-color: #faf8f2;
          transform: translate(-2px, -2px);
          box-shadow: 1px 1px 0 #181a18;
        }

        .writer-card:active {
          transform: translate(0, 0);
          box-shadow: none;
        }

        .writer-name {
          font-size: 1.3rem;
          font-weight: 700;
          letter-spacing: -0.01em;
          margin: 0;
        }

        .writer-subjects {
          font-size: 0.9rem;
          color: #264615;
          margin: 0;
        }

        .writer-note {
          font-size: 0.82rem;
          color: #55524a;
          margin: 0.25rem 0 0;
          padding-top: 0.45rem;
          border-top: 1px dashed #c7c1b3;
        }

        @media (max-width: 48rem) {
          .writers-grid {
            grid-template-columns: 1fr;
          }
        }



        .join-writer-box {
          margin-top: 2rem;
          background-color: #f1e7ca;
          color: #181a18;
          border-radius: 4px;
          padding: 1.15rem 1.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .join-writer-title {
          font-size: 1.05rem;
          font-weight: 700;
          margin: 0 0 0.25rem;
        }

        .join-writer-text {
          font-size: 0.88rem;
          color: #4a4842;
          margin: 0;
          max-width: 32rem;
        }

        .join-writer-actions {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          flex-wrap: wrap;
        }

        .join-writer-btn {
          display: inline-block;
          font-size: 0.88rem;
          font-weight: 600;
          padding: 0.5rem 0.95rem;
          border: 1.5px solid #181a18;
          border-radius: 4px;
          text-decoration: none;
          white-space: nowrap;
          transition: transform 0.12s ease, box-shadow 0.12s ease;
        }

        .join-writer-btn.primary {
          background-color: #273829;
          color: #ffffff;
        }

        .join-writer-btn.secondary {
          background-color: #faf8f2;
          color: #181a18;
        }

        .join-writer-btn:hover {
          transform: translate(-2px, -2px);
          box-shadow: 3px 3px 0 #181a18;
        }

        .join-writer-btn:active {
          transform: translate(0, 0);
          box-shadow: none;
        }


      `}</style>

    </>
  );
}
