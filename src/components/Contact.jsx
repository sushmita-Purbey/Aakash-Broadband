import { useEffect, useState } from "react";

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <main className="py-16">
      <div className={`flex flex-col md:flex-row items-center gap-8 py-8 ${isVisible ? 'animate-fadeIn' : ''}`}>
        {/* Image Section */}
        <div
          className={`w-full md:w-1/2 relative transform transition-transform duration-500 ease-in-out ${
            isVisible ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0"
          }`}
        >
          <img
            src="/contact.png"
            alt="about-logo"
            className="h-auto w-full max-w-md mx-auto hover:scale-105 transition-transform duration-300 ease-in-out"
          />

          <img
            src="/frame.png"
            alt="corner-logo"
            className="absolute top-0 right-0 h-32 w-32 md:h-40 md:w-40 hover:rotate-12 transition-transform duration-300 ease-in-out"
          />
        </div>

        {/* Form Section */}
        <div
          className={`w-full md:w-1/2 text-center md:text-left transition-all duration-700 ease-in-out ${
            isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
          }`}
        >
          <h1 className="font-bold text-2xl md:text-3xl mb-6">
            We’re committed to providing top-notch service at all times.
          </h1>

          {/* Contact Form */}
          <form className="space-y-4">
            <div className="flex gap-4">
              <div className="w-full md:w-1/2">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full mt-2 p-2 border border-gray-300 rounded-lg"
                  placeholder="Name *"
                />
              </div>
              <div className="w-full md:w-1/2">
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full mt-2 p-2 border border-gray-300 rounded-lg"
                  placeholder="Phone *"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full mt-2 p-2 border border-gray-300 rounded-lg"
                placeholder="Email *"
              />
            </div>

            <div className="flex gap-4">
              <div className="w-full md:w-1/2">
                <label htmlFor="speed" className="block text-sm font-medium text-gray-700">
                  Select Speed (Mbps)
                </label>
                <select
                  id="speed"
                  name="speed"
                  className="w-full mt-2 p-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Select Speed</option>
                  <option value="30">30 Mbps</option>
                  <option value="40">40 Mbps</option>
                  <option value="50">50 Mbps</option>
                  <option value="60">60 Mbps</option>
                  <option value="80">80 Mbps</option>
                  <option value="100">100 Mbps</option>
                  <option value="200">200 Mbps</option>
                  <option value="300">300 Mbps</option>
                  <option value="400">400 Mbps</option>
                </select>
              </div>

              <div className="w-full md:w-1/2">
                <label htmlFor="month" className="block text-sm font-medium text-gray-700">
                  Select Month
                </label>
                <select
                  id="month"
                  name="month"
                  className="w-full mt-2 p-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Select Month</option>
                  <option value="January">January</option>
                  <option value="February">February</option>
                  <option value="March">March</option>
                  <option value="April">April</option>
                  <option value="May">May</option>
                  <option value="June">June</option>
                  <option value="July">July</option>
                  <option value="August">August</option>
                  <option value="September">September</option>
                  <option value="October">October</option>
                  <option value="November">November</option>
                  <option value="December">December</option>
                </select>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-auto py-2 px-8 mt-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-transform duration-300 ease-in-out hover:scale-105"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Contact;
