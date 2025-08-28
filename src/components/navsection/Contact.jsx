import React from "react";

const Contact = () => {
  return (
    <div className="text-center bg-slate-900 w-full pb-20 px-4">
      <h1 className="text-sky-500 font-semibold text-[36px] sm:text-[50px] p-8 sm:p-12">
        Get In Touch
      </h1>

      <div className="flex flex-col lg:flex-row items-start justify-between gap-10">
        {/* Left Text Block */}
        <div className="lg:w-1/2 text-left">
          <h3 className="text-sky-500 font-semibold text-2xl mb-4">Let's Connect</h3>
          <p className="text-white text-lg font-sans">
            Ready to create something amazing together? Reach out and let's
            discuss your next project. We're here to help bring your vision to
            life with cutting-edge design and development.
            <br />
            <br />
            <span>
              ✉️ hello@modernav.com <br />
              📱 +1 (555) 123-4567 <br />
              🌍 San Francisco, CA
            </span>
          </p>
        </div>

        {/* Right Form Block */}
        <div className="bg-slate-800 w-full lg:w-[60%] rounded-xl border-2 border-gray-700 p-6">
          <input
            className="w-full rounded-lg h-[48px] pl-5 bg-gray-600 border-2 border-gray-500 mb-5"
            type="text"
            placeholder="Your Name"
          />
          <input
            className="w-full rounded-lg h-[48px] pl-5 bg-gray-600 border-2 border-gray-500 mb-5"
            type="email"
            placeholder="Your Email"
          />
          <input
            className="w-full rounded-lg h-[48px] pl-5 bg-gray-600 border-2 border-gray-500 mb-5"
            type="text"
            placeholder="Subject"
          />
          <textarea
            className="w-full rounded-lg h-[150px] pl-5 pt-3 bg-gray-600 border-2 border-gray-500 mb-5"
            placeholder="Your Message"
          />
          <button className="w-full rounded-lg h-[48px] bg-sky-500 hover:bg-sky-600 transform transition-transform hover:scale-105 duration-100 text-white font-semibold">
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
