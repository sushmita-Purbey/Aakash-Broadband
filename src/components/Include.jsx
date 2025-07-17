import "animate.css"; // Make sure to import animate.css

const Card = ({ imageUrl, title, description }) => {
  return (
    <div className="w-full bg-white p-6 rounded-lg shadow-lg flex flex-col sm:flex-row items-start justify-start transform transition-transform hover:scale-105 hover:shadow-xl hover:opacity-90 group animate__animated animate__fadeInDown animate__delay-1s">
      {/* Image on the left with movement effect from left */}
      <div className="w-full sm:w-1/3 mb-4 sm:mb-0 sm:mr-6 transform transition-transform duration-300 group-hover:-translate-x-2 group animate__animated animate__fadeInLeft animate__delay-2s">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-24 sm:h-32 md:h-40 object-cover rounded-md transition-opacity duration-300 group-hover:opacity-80 group-hover:scale-105"
        />
      </div>

      {/* Text on the right with movement effect from right */}
      <div className="w-full sm:w-2/3 transform transition-transform duration-300 group-hover:translate-x-2 group animate__animated animate__fadeInRight animate__delay-3s">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-700">{description}</p>
      </div>
    </div>
  );
};

const Include = () => {
  return (
    <main className="py-16">
      <h1 className="font-bold text-center text-3xl px-4 md:px-8 mb-8 animate__animated animate__fadeInDown animate__delay-1s">
        All Plans Include
      </h1>

      {/* Grid layout for the cards with top-to-bottom and left-to-right animations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 px-6 md:px-14 animate__animated animate__fadeInDown animate__delay-2s">
        {/* Card 1 */}
        <Card
          imageUrl="/card1.png"
          title="Get a Free To Use Router!"
          description="Enjoy seamless browsing with our broadband plans and get a free router for convenience."
        />
        {/* Card 2 */}
        <Card
          imageUrl="/card3.png"
          title="Expert Installation Free"
          description="Get Expert Installation at No Extra Cost with Your Plan."
        />
        {/* Card 3 */}
        <Card
          imageUrl="/card2.png"
          title="Auto Pay Discount"
          description="Enjoy monthly savings by setting up and maintaining Auto Pay."
        />
        {/* Card 4 */}
        <Card
          imageUrl="/card4.png"
          title="Unlimited Data"
          description="Unlock more of the internet with unlimited data and no overage charges."
        />
      </div>

      {/* Section for the CTA with responsive layout and animations */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-4 py-16 bg-blue-400 mt-14 animate__animated animate__fadeInUp animate__delay-2s">
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-2xl md:text-3xl font-bold text-blue-800">
            Can’t decide on a plan? Let us help you.
          </h1>
        </div>

        <div className="w-full md:w-1/2 text-center md:text-right">
          {/* Paragraph with bottom-up animation */}
          <p className="text-gray-600 text-lg mx-4 text-left mb-6 animate__animated animate__fadeInUp animate__delay-2s">
            Contact us to get personalized recommendations! Our team is here to help you
            choose the plan that best fits your needs.
          </p>

          {/* Button with fade-in animation */}
          <div>
            <button className="flex flex-col border-2 border-blue-800 text-blue-800 font-bold py-4 px-8 rounded-2xl hover:bg-blue-800 hover:text-white transition duration-300 mx-auto md:mx-0 animate__animated animate__fadeInUp animate__delay-2s">
              Browse Plans
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Include;
