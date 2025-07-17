/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";

const PlanCard = ({ imageUrl, plans, buttonText, animationDelay }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), animationDelay);
    return () => clearTimeout(timer);
  }, [animationDelay]);

  return (
    <div
      className={`w-full sm:w-80 md:w-96 lg:w-80 xl:w-96 h-[450px] rounded overflow-hidden shadow-lg bg-white p-6 flex flex-col transform transition-all duration-1000 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
      }`}
    >
      {/* Image Section */}
      <div className="relative w-full h-48 mb-4">
        <img
          src={imageUrl}
          alt="Plan image"
          className="w-full h-full object-cover rounded"
        />
      </div>

      {/* Plans Section */}
      <div className="text-gray-700 mb-4 flex-1 ">
        {plans.map((plan, index) => (
          <div key={index} className="mb-2">
            <span className="font-semibold">{plan.duration}</span>
            <span className="ml-2">Get @ ₹{plan.price} *</span>
            {index < plans.length - 1 && <hr className="my-2" />}
          </div>
        ))}
      </div>

      {/* Button Section */}
      <div className="mt-auto">
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full transition-opacity duration-200 hover:opacity-90">
          {buttonText}
        </button>
      </div>
    </div>
  );
};

const OurPlans = () => {
  const [isContentVisible, setIsContentVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsContentVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main
      className={`py-16 transform transition-all duration-100 ${
        isContentVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
      }`}
    >
      {/* Title Section */}
      <h1 className="font-bold text-center text-3xl px-4 md:px-8">Our Plans</h1>
      <div className="plan text-center mb-6">
        <p className="plan-content text-gray-500 text-xl">
          Let's Discover Our Best Packages
        </p>
        <p className="plans-contents text-blue-400">
          Starting From ₹383 /month* with unlimited data
        </p>
      </div>

      {/* Plan Cards Section */}
      <div className="flex flex-col sm:flex-row justify-center sm:space-y-6 md:space-y-0 sm:space-x-6 md:space-x-8 lg:space-x-12">
        <PlanCard
          plans={[
            { duration: "6 MONTHS", price: "2300" },
            { duration: "12 MONTHS", price: "4200" },
            { duration: "15 MONTHS", price: "5100" },
          ]}
          buttonText="SELECT PLAN"
          imageUrl="/pic1.png"
          animationDelay={200}
        />
        <PlanCard
          plans={[
            { duration: "6 MONTHS", price: "3300" },
            { duration: "12 MONTHS", price: "5200" },
            { duration: "15 MONTHS", price: "6000" },
          ]}
          buttonText="SELECT PLAN"
          imageUrl="/pic2.png"
          animationDelay={300}
        />
        <PlanCard
          plans={[
            { duration: "6 MONTHS", price: "3500" },
            { duration: "12 MONTHS", price: "5550" },
            { duration: "15 MONTHS", price: "7000" },
            { duration: "18 MONTHS", price: "8150" },
          ]}
          buttonText="SELECT PLAN"
          imageUrl="/pic3.png"
          animationDelay={400}
        />
      </div>
    </main>
  );
};

export default OurPlans;
