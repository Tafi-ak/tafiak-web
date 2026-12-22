"use client";

import Image from "next/image";
// import practicalHubBD from "../../../../../../public/images/me.jpg";




export default function AmirHamza() {
  return (

    <>

    <div className="writer-page-container">
      <h1>Practical Hub BD</h1>


      <div className="writer-page-things">
          
        <div className="writer-image">
          {/* <Image
            src={practicalHubBD}
            alt="Amir Hamza"
            className="hamza-photo"
          /> */}
          IMAGE
        </div>

          <div className="writer-contents">
            <p>
              📚 Practical Hub BD আপনার প্র্যাকটিক্যাল প্রস্তুতিতে বিশ্বস্ত সহযোগী। দ্রুত, পরিচ্ছন্ন ও মানসম্মত কাজের নিশ্চয়তা। অফিসিয়াল রেট চার্টঃ
            </p>

            <br/>


            <h4>জীববিজ্ঞান (Biology)</h4>
            <ul>
                <li>ফুল কমপ্লিট (লিখনি + চিত্র): ৫০০ টাকা</li>
                <li>শুধুমাত্র লিখনি: ২০০ টাকা</li>
                <li>শুধুমাত্র চিত্র অঙ্কন: ৩০০ টাকা</li>
            </ul>


            <h4>রসায়ন (Chemistry)</h4>
            <ul>
                <li>ফুল কমপ্লিট (লিখনি + চিত্র): ৫০০ টাকা</li>
                <li>শুধুমাত্র লিখনি: ৩০০ টাকা</li>
                <li>শুধুমাত্র চিত্র অঙ্কন: ২০০ টাকা</li>
            </ul>


            <h4>পদার্থবিজ্ঞান (Physics)</h4>
            <ul>
                <li>ফুল কমপ্লিট (লিখনি + চিত্র): ৫০০ টাকা</li>
                <li>শুধুমাত্র লিখনি: ২৫০ টাকা</li>
                <li>শুধুমাত্র চিত্র অঙ্কন: ২৫০ টাকা</li>
            </ul>


            <h4>উচ্চতর গণিত (Higher Mathematics)</h4>
            <ul>
                <li>ফুল কমপ্লিট: ৫০০ টাকা</li>
            </ul>



            <h3>কম্বো প্যাকেজ</h3>
            <ul>
                <li>যেকোনো ২টি বিষয় (ফুল কমপ্লিট): ৯৫০ টাকা (৫০ টাকা ছাড়)</li>
                <li>যেকোনো ৩টি বিষয় (ফুল কমপ্লিট): ১,৪০০ টাকা (১০০ টাকা ছাড়)</li>
                <li>৪টি বিষয়ই ফুল কমপ্লিট: ১,৮০০ টাকা (মোট ২০০ টাকা ছাড়)</li>
            </ul>






            

            <h3>আমাদের কাজের নমুনাঃ</h3>

            <div className="sample-links">
              <a
                href="https://kommodo.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="sample-link"
              >
                📄 হাতের লেখা দেখুন
              </a>
              <a
                href="https://kommodo.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="sample-link"
              >
                🖼️ চিত্র দেখুন
              </a>
            </div>
          </div>

          {/* 3. Contacts Box */}
          <div className="writer-contacts">
            <span className="contact-span">অর্ডার করতে যোগাযোগঃ</span>
            <span>📞01319-207881</span>
              <a
              href="https://wa.me/8801319207881"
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

      .hamza-photo{
        width: 150px;
        height: auto;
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
