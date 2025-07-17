const Explore = () => {
  return (
    <main className="py-8 px-4 sm:px-6 md:px-8 lg:px-16">
      <div className="flex flex-col md:flex-row items-center md:items-stretch gap-12">
        {/* Left Section: Content */}
        <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 md:pl-12 animate__animated animate__fadeInLeft animate__delay-1s">
          {/* Heading */}
          <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl mb-4 leading-snug text-left">
            We are the no. 1 internet service provider company in{" "}
            <span className="text-blue-800">Porbandar</span>
          </h1>

          {/* Paragraph */}
          <p className="text-black leading-relaxed mb-8 text-sm sm:text-base md:text-lg text-left">
            <span className="font-bold">AKASH BROADBAND Pvt. Ltd.</span> is one of Gujarat’s leading high-speed internet providers. Our services cover all households in Porbandar. We offer the best internet plans with high speeds at reasonable prices. Our customer service is available 7 days a week, providing quick and satisfying solutions to all internet-related issues. Customer satisfaction is our main goal.
          </p>

          {/* Features Section */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-10">
            {/* Customer Support */}
            <div className="flex items-center gap-6 sm:gap-8">
              <img
                src="headphone.png"
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg object-cover"
                alt="Customer Support"
              />
              <div>
                <p className="text-sm sm:text-base md:text-lg text-blue-600 font-bold">24 * 7 HR</p>
                <p className="text-sm sm:text-base md:text-lg font-bold text-black">Customer Support</p>
              </div>
            </div>

            {/* Internet Speed */}
            <div className="flex items-center gap-6 sm:gap-8">
              <img
                src="wifi.png"
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg object-cover"
                alt="Internet Speed"
              />
              <div>
                <p className="text-sm sm:text-base md:text-lg text-blue-600 font-bold">300+</p>
                <p className="text-sm sm:text-base md:text-lg font-bold text-black">Mbps Speed Internet</p>
              </div>
            </div>
          </div>

          {/* Button */}
          <div className="mt-6 self-start">
            <button className="bg-blue-500 text-white px-6 py-2 md:px-8 md:py-3 rounded-lg hover:bg-blue-700 transition duration-300">
              Explore
            </button>
          </div>
        </div>

        {/* Right Section: Image */}
        <div className="flex-1 flex justify-center items-center px-4 sm:px-6 animate__animated animate__fadeInRight animate__delay-2s">
          <img
            src="explore.png"
            alt="Explore Internet Services"
            className="w-full sm:w-[90%] md:max-w-sm lg:max-w-md xl:max-w-lg h-auto rounded-lg shadow-lg object-cover"
          />
        </div>
      </div>
    </main>
  );
};

export default Explore;
