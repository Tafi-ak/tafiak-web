import Link from "next/link";

export default function WritersPage() {
  return (

    <>


    <section>
      <h1>Writers</h1>
      <p>প্রোফাইল দেখতে বা অর্ডার করতে নিচের যেকোনো বক্সে ক্লিক করুন।</p>

      <div className="writers-grid">
        <Link href="/practical/writers/writer-1" className="writer-card">
          <div>
            <h2>আব্দুল্লাহিল কাফি • Abdullahil Kafi</h2>
            <p>পদার্থবিজ্ঞান ও রসায়ন • Physics & Chemistry</p>
          </div>
          <span>প্রোফাইল দেখুন →</span>
        </Link>

        <Link href="/practical/writers/writer-2" className="writer-card">
          <div>
            <h2>তাসনিম রহমান • Tasnim Rahman</h2>
            <p>জীববিজ্ঞান ও উচ্চতর গণিত • Biology & Higher Math</p>
          </div>
          <span>প্রোফাইল দেখুন →</span>
        </Link>



        <Link href="/practical/writers/writer-2" className="writer-card">
          <div>
            <h2>তাসনিম রহমান • Tasnim Rahman</h2>
            <p>জীববিজ্ঞান ও উচ্চতর গণিত • Biology & Higher Math</p>
          </div>
          <span>প্রোফাইল দেখুন →</span>
        </Link>

        {/* Add as many <Link className="writer-card"> boxes as you want — they will automatically wrap 2 per row */}
      </div>
    </section>




    <style>{/* css */`

          /* 2-Column Grid for Writer Boxes */
        .writers-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr); /* 2 equal boxes in a row */
            gap: 1.25rem; /* space between boxes */
            margin-top: 1.5rem;
        }

        /* Individual Clickable Box */
        .writer-card {
            background-color: #f4f1e9; /* warm off-white/cream to match your sage & brown theme */
            color: #1f2922;
            border: 1.5px solid rgba(0, 0, 0, 0.15);
            border-radius: 5px;
            padding: 1.25rem;
            text-decoration: none;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 0.75rem;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .writer-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        }

        /* Stack 1 box per row on small phone screens */
        @media (max-width: 40rem) {
            .writers-grid {
            grid-template-columns: 1fr;
            }
        }

    
    
    `}</style>





    
    </>





  );
}
