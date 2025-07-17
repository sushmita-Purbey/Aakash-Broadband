import { useState, useEffect, useRef } from "react";

const Home = () => {
  const [animateHeading, setAnimateHeading] = useState(false);
  const [animateParagraph, setAnimateParagraph] = useState(false);
  const [buttonClicked, setButtonClicked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setAnimateHeading(true), 200); // Animate heading
    const timer2 = setTimeout(() => setAnimateParagraph(true), 400); // Animate paragraph

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const handleButtonClick = () => {
    setButtonClicked(true);
    setTimeout(() => setButtonClicked(false), 200); // Reset button click after 200ms
  };

  const handleScrollDown = () => {
    // Scroll down to the next section
    window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <main className="home flex flex-col md:flex-row items-center justify-center py-6 px-4 relative mb-5">
      {/* Left Side Content */}
      <div className="home-content text-center md:text-left md:w-1/2 px-4 md:px-0">
        <h1
          className="font-bold text-3xl md:text-4xl m-4"
          style={{
            transform: animateHeading
              ? "translate(0px, 0px)"
              : "translate(-100px, -100px)",
            opacity: animateHeading ? 1 : 0,
            transition: "transform 1s ease-in-out, opacity 1s ease-in-out",
          }}
        >
          Now get double speed at a{" "}
          <span className="text-blue-700">single price</span>
        </h1>
        <p
          className="m-4 text-base md:text-lg"
          style={{
            transform: animateParagraph
              ? "translate(0px, 0px)"
              : "translate(100px, 100px)",
            opacity: animateParagraph ? 1 : 0,
            transition: "transform 1s ease-in-out, opacity 1s ease-in-out",
          }}
        >
          Now enjoy uninterrupted broadband Wi-Fi and your family at the
          best-in-class prices and dedicated customer service.
        </p>

        <button
          className={`py-2 px-4 m-4 rounded-md border-2 transition-all duration-300 ${
            buttonClicked
              ? "bg-white text-black border-black"
              : "bg-blue-700 text-white border-blue-700"
          } hover:bg-blue-500`}
          onClick={handleButtonClick}
        >
          Browse Plans
        </button>
      </div>

      {/* Right Side Image */}
      <div
        className="home-image mt-8 md:mt-0 md:w-1/2"
        style={{
          transition: "transform 0.5s ease-in-out",
          transform: isHovered ? "scale(1.05) rotate(2deg)" : "scale(1)",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src="/Home.png"
          alt="home-logo"
          className="h-auto mx-auto max-w-full"
        />
      </div>

      {/* Scroll Down Arrow */}
      <div
        className="scroll-down-arrow mt-12 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
        onClick={handleScrollDown}
      >
        <div className="mt-40 flex flex-col items-center text-center">
          <h2 className="text-sm mt-6">Scroll Down</h2>
        </div>
        <div className="flex flex-col items-center text-center text-3xl text-blue-700 hover:text-blue-500 transition-transform">
          &#8595; {/* Unicode for down arrow */}
        </div>
      </div>
    </main>
  );
};

export default Home;
