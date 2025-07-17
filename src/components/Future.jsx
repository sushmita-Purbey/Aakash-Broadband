import "animate.css"; // Ensure you have animate.css imported

const Future = () => {
  return (
    <main className="py-16 px-4 md:px-8">
      {/* Header with top-to-bottom animation */}
      <h1 className="font-bold text-3xl text-center mb-2 animate__animated animate__fadeInDown animate__delay-1s">
        Future-proof your home with fiber
      </h1>

      {/* Description with top-to-bottom animation */}
      <div className="mb-10">
        <p className="text-2xl text-center text-blue-600 animate__animated animate__fadeInDown animate__delay-2s">
          As technology advances and your online needs grow, our fiber-optic
          technology has you covered.
        </p>
      </div>

      {/* Image Section with top-to-bottom animation */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 animate__animated animate__fadeInDown animate__delay-3s">
        {/* Left Section: Two images with X-axis movement */}
        <div className="flex flex-col gap-4">
          <div className="relative group animate__animated animate__fadeInLeft animate__delay-4s">
            <img
              src="/future1.png"
              alt="Image 1"
              className="rounded-lg shadow-lg w-full transform transition duration-300 group-hover:scale-105 group-hover:shadow-2xl"
            />
            <div className="absolute inset-0 p-4 flex items-center justify-center bg-black bg-opacity-50 text-white font-bold text-xl rounded-lg">
              Join our network founded on the speed of light
            </div>
          </div>

          <div className="relative group animate__animated animate__fadeInLeft animate__delay-5s">
            <img
              src="/future3.png"
              alt="Image 3"
              className="rounded-lg shadow-lg w-full transform transition duration-300 group-hover:scale-105 group-hover:shadow-2xl"
            />
            <div className="absolute inset-0 p-4 flex items-center justify-center bg-black bg-opacity-50 text-white font-bold text-xl rounded-lg">
              Get enough bandwidth for all of your devices, even during high demand
            </div>
          </div>
        </div>

        {/* Right Section: Single image with Y-axis movement */}
        <div className="relative group animate__animated animate__fadeInRight animate__delay-6s">
          <img
            src="/future2.png"
            alt="Image 2"
            className="rounded-lg shadow-lg w-full md:w-[400px] transform transition duration-300 group-hover:scale-105 group-hover:shadow-2xl"
          />
          <div className="absolute inset-0 p-4 flex items-center justify-center bg-black bg-opacity-50 text-white font-bold text-xl rounded-lg">
            Depend on ultra-durable, reliable connections
          </div>
        </div>
      </div>
    </main>
  );
};

export default Future;
