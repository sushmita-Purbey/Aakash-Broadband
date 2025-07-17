const LastContent = () => {
    return (
      <main className="py-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 border-t border-gray-400">
            {/* First Column */}
            <div className="space-y-4 border-r border-gray-400 px-6 py-4 animate__animated animate__fadeInLeft animate__delay-1s">
              <img src="/logo.png" alt="Logo 1" className="mx-auto h-12" />
              <h1 className="font-bold text-xl text-center mt-4">Get In Touch With Us</h1>
              <p className="text-gray-500 text-center">
                Nr. Dr. Bharat Shah Ravliya Plot, Porbandar 360575
              </p>
              <img src="/instagram.png" alt="Instagram Logo" className="mx-auto h-10" />
            </div>
  
            {/* Second Column */}
            <div className="space-y-4 border-r border-gray-400 px-6 py-4 animate__animated animate__fadeInUp animate__delay-1.5s">
              <h1 className="font-bold text-xl text-center mt-4">About Company</h1>
              <div className="text-gray-500 text-center space-y-2">
                <p>Home</p>
                <p>About Us</p>
                <p>Our Plans</p>
              </div>
            </div>
  
            {/* Third Column (Contact Info) */}
            <div className=" flex flex-col items-center text-center space-y-4 border-r border-gray-400 px-6 py-4 animate__animated animate__fadeInRight animate__delay-2s md:col-span-1 sm:col-span-2">
              <h1 className="font-bold text-xl text-center mt-4">Contact Info</h1>
              <div className="space-y-6 ">
                {/* Call Us Section */}
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <img
                    src="headphone.png"
                    className="w-8 h-8 rounded-lg  object-cover"
                    alt="Call Icon"
                  />
                  <div>
                    <p className="text-gray-600 font-semibold">Call Us 24/7</p>
                    <p className="text-sm text-black">+91-9328291290</p>
                    <p className="text-sm text-black">+91-9624340302</p>
                  </div>
                </div>
  
                {/* Email Us Section */}
                <div className="flex flex-col sm:flex-row items-center text-center gap-4">
                  <img
                    src="msg.png"
                    className="w-8 h-8 rounded-lg  object-cover"
                    alt="Email Icon"
                  />
                  <div>
                    <p className="text-gray-600 font-semibold">Email Us</p>
                    <p className="text-sm text-black">jsmaher10@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
  
            {/* Fourth Column */}
            <div className="space-y-4 px-6 py-4 animate__animated animate__fadeInDown animate__delay-2.5s">
              <h1 className="font-bold text-xl text-center mt-4">Office Timing</h1>
              <div className="text-gray-500 text-center space-y-2">
                <p>Monday-Friday</p>
                <p className="font-bold text-black text-sm">10:00 AM - 07:00 PM</p>
                <p>Saturday</p>
                <p className="font-bold text-black text-sm">10:00 AM - 01:00 PM</p>
                <p>Sunday</p>
                <p className="text-sm">Closed</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  };
  
  export default LastContent;
  