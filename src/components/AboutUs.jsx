import { useState, useEffect } from "react";

const AboutUs = () => {
  const [animateText, setAnimateText] = useState(false);
  const [animateImage, setAnimateImage] = useState(false);

  useEffect(() => {
    // Trigger animations when the component mounts
    const timerText = setTimeout(() => setAnimateText(true), 200); // Text animation delay
    const timerImage = setTimeout(() => setAnimateImage(true), 400); // Image animation delay

    return () => {
      clearTimeout(timerText);
      clearTimeout(timerImage);
    };
  }, []);

  return (
    <div className="h-screen flex items-center justify-center py-6 px-4 mb-14 mt-20">
      <main className="about w-full max-w-screen-xl m-2 mb-12 ">
        {/* Title Section */}
        <h1 className="text-center font-bold text-3xl sm:text-4xl lg:text-5xl mb-6">About Us</h1>

        <div className="flex flex-col-reverse sm:flex-row items-center justify-center space-y-6 sm:space-y-0 sm:space-x-12">
          {/* Image Section */}
          <div
            className="about-image w-full sm:w-1/2 flex items-center justify-center h-[350px] sm:h-[400px] lg:h-[500px]"
            style={{
              transform: animateImage ? "translateX(0) translateY(0)" : "translateX(100px) translateY(-50px)",
              opacity: animateImage ? 1 : 0,
              transition: "transform 1s ease-out, opacity 1s ease-out",
            }}
          >
            <img
              src="/about1.png"
              alt="about-logo"
              className="h-full w-auto max-w-full object-cover"
            />
          </div>

          {/* Text Content */}
          <div
            className="about-content w-full sm:w-1/2 h-full flex flex-col justify-between"
            style={{
              transform: animateText ? "translateX(0) translateY(0)" : "translateX(-100px) translateY(50px)",
              opacity: animateText ? 1 : 0,
              transition: "transform 1s ease-out, opacity 1s ease-out",
            }}
          >
            <p className="text-justify mb-4 text-base sm:text-lg lg:text-xl">
              Welcome to AKASH BROADBAND in Porbandar! 🌐 We are committed to
              providing fast, reliable internet services tailored to meet your
              needs. Our mission is to keep you connected to what matters most,
              whether you’re working from home 💻, streaming your favorite shows
              🎬, or enjoying online gaming 🎮.
            </p>
            <h3 className="font-semibold text-lg sm:text-xl mb-4">Why Choose Us?</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>
                <span className="font-bold">High-Speed Connectivity:</span> Experience
                lightning-fast internet speeds that enhance your online activities.
              </li>
              <li>
                <span className="font-bold">Affordable Plans:</span> We offer a range of
                budget-friendly plans designed to fit every household's needs.
              </li>
              <li>
                <span className="font-bold">Local Support:</span> Our dedicated support
                team is always ready to assist you with any queries or issues. 🤝
              </li>
              <li>
                <span className="font-bold">Community Focused:</span> Proudly serving the
                Porbandar community, we understand the local needs and priorities.
              </li>
            </ul>
            <div>
              <p className="text-sm p-3 sm:text-base">
                Join us at AKASH BROADBAND for seamless connectivity and exceptional
                service. 🌟 Together, let's make your online experience better than ever!
              </p>
            </div>
            <div className="contact-info mt-4 flex flex-col sm:flex-row items-center space-x-4">
              <p className="text-xl mb-2 sm:mb-0">+91 9328291290,</p>
              <p className="text-xl">+91 9624340302</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AboutUs;
