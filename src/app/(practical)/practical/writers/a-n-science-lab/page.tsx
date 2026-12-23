"use client";

import Image from "next/image";
import anScienceLab from "../../../../../../public/images/a-n-science-lab.jpg";



export default function ANScienceLab() {
  return (

    <>

    <title>A &amp; N Science Lab &bull; Practical</title>

    <div className="writer-page-container">
      <h1>A &amp; N Science Lab</h1>


      <div className="writer-page-things">
          
        <div className="writer-image">
          <Image
            src={anScienceLab}
            alt="A and N Science Lab"
            style={{
              width: '190px',
              height: 'auto',
              border: '3px solid #7f5947',
              objectFit: 'cover',
            }}
          />
        </div>

          <div className="writer-contents">
            <p>
              📚 স্বল্প মূল্যে নিখুঁত ও সুন্দর হাতের লেখায় প্রাকটিক্যাল খাতা লিখে দেওয়া হয়! পড়াশোনার চাপ কিংবা সময়ের অভাবে প্রাকটিক্যাল খাতা নিয়ে টেনশন করছেন? আর চিন্তা নেই! আমরা একদম ঝামেলামুক্ত উপায়ে আপনার প্রাকটিক্যাল খাতা তৈরি করে দিচ্ছি।
            </p>
            
            <br/>

            <h3>আমাদের বিশেষ সুবিধাগুলোঃ</h3>
            <ul>
              <li>
                  কোনো প্রকার খাতা কিনে দেওয়া লাগবে না! খাতা আমাদের পক্ষ থেকেই দেওয়া হবে।
              </li>
              <li>
                  শুধু আপনার খাতার ইনডেক্স (Index) দিলেই আমরা বাকি সব কিছু লিখে ও এঁকে কমপ্লিট করে দেব।
              </li>
              <li>
                  খাতার তারিখ ও রোল নম্বর পেন্সিল দিয়ে লিখে দেওয়া হবে, যাতে পরবর্তীতে প্রয়োজনমতো আপনি নিজেই চেঞ্জ করে নিতে পারেন।
              </li>
              <li>
                  আপনাদের আর কিচ্ছু করা লাগবে না, শুধু স্যার-ম্যামদের সিগনিচার আপনারা নিয়ে নেবেন।
              </li>
              <li>অত্যন্ত পরিপাটি ও সুন্দর হাতের লেখা।</li>
              <li>বিজ্ঞান বিভাগের জন্য নির্ভুল ও স্পষ্ট চিত্র বা ডায়াগ্রাম।</li>
              <li>একদম সাশ্রয়ী মূল্যে নির্দিষ্ট সময়ে ডেলিভারি।</li>
              <li>
                  কাজের মান দেখতে আমাদের হাতের লেখা ও চিত্রের নমুনা ছবিগুলো দেখে নিতে পারেন।
              </li>
            </ul>

            <h3>নির্ধারিত রেটঃ</h3>

            <ul>
              <li>যেকোনো বিষয়েরই প্রাকটিক্যাল খাতা লিখানোর মূল্য ৪৫০ টাকা।</li>
            </ul>

            <br/>

            <h3>আমাদের কাজের নমুনাঃ</h3>

            <div className="sample-links">
              <a
                href="https://kommodo.ai/i/pIjmJZJmHDueqLI1jq8b"
                target="_blank"
                rel="noopener noreferrer"
                className="sample-link"
              >
                হাতের লেখা দেখুন
              </a>
              <a
                href="https://kommodo.ai/i/00PKC407MXot2lcZ0AIr"
                target="_blank"
                rel="noopener noreferrer"
                className="sample-link"
              >
                চিত্র দেখুন
              </a>
            </div>
          </div>

          {/* 3. Contacts Box */}
          <div className="writer-contacts">
            <span className="contact-span">অর্ডার করতে যোগাযোগঃ</span>
            <span>📞01886-916174</span>
              <a
              href="https://wa.me/8801886916174"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
              >
              WhatsApp এ মেসেজ দিন
              </a>
          </div>
      </div>




    </div>




    <style>{/* css */`
      .writer-page-container{
        width: 100%;
        max-width: 60rem;
        margin: 0 auto;
        padding: 0 0;
      }
      .writer-page-things {
        display: grid;
        grid-template-columns: 200px 1fr;
        grid-template-rows: 200px auto;
        grid-template-areas:
            "image contents"
            "contacts contents";
        gap: 20px;
      }

      .writer-image,
      .writer-contents,
      .writer-contacts {
        border-radius: 15px;
        padding: 10px;
      }

      .writer-image {
        grid-area: image;
        height: 200px;
        width: 200px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .writer-contents {
        grid-area: contents;
        min-height: 500px;
        width: 100%;
        line-height: 1.7;
      }

      .writer-contents ul {
        padding-left: 20px;
        margin: 12px 0;
      }

      .writer-contents li {
        margin-bottom: 8px;
      }

      .sample-links {
        margin-top: 12px;
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
      }

      .sample-link {
        background-color: #6a6ab9;
        color: #ffffff;
        padding: 6px 12px;
        border-radius: 8px;
        text-decoration: none;
        font-weight: 500;
      }

      .sample-link:hover {
        background-color: #8484cd;
      }

      .writer-contacts {
        grid-area: contacts;
        height: 200px;
        width: 200px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        gap: 10px;
      }

      .whatsapp-btn {
        display: inline-block;
        background-color: #25d366;
        color: #ffffff;
        padding: 10px 14px;
        border-radius: 8px;
        text-decoration: none;
        font-weight: bold;
        font-size: 14px;
      }

      .whatsapp-btn:hover {
        background-color: #1ebe5d;
      }

      .contact-span{
        font-size: 17px;
        font-weight: 600;
      }

      @media (max-width: 768px) {
        .writer-page-things {
          grid-template-columns: 1fr;
          grid-template-rows: auto;
          grid-template-areas:
          "image"
          "contents"
          "contacts";
      }

        .writer-image,
        .writer-contacts {
          width: 100%;
        }
      }
    `}</style>



    </>
  );
}
