import { useEffect, useState } from "react";
import Typewriter from "typewriter-effect";

const Hero = () => {
  const images = ["/bgnew6.jpg", "/bgnew5.jpg", "/bgnew2.jpg"];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-[70vh] sm:h-[80vh] md:h-[800px] overflow-hidden">

      {/* Background Images */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-[2000ms] ease-in-out transform 
          ${index === currentIndex
              ? "opacity-100 scale-100"
              : "opacity-0 scale-110"
            }`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center justify-center md:justify-start px-6 md:px-16">

        <div className="max-w-xl text-center md:text-left">

          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-orange-400 leading-tight">
            Better Future{" "}
            <span>
              <Typewriter
                options={{
                  strings: ["for your kids"],
                  autoStart: true,
                  loop: true,
                }}
              />
            </span>
          </h1>

          <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-white">
            Building bright minds for a better tomorrow. Where little steps
            create big futures.
          </p>

          <button className="mt-6 sm:mt-8 text-base sm:text-lg font-semibold bg-orange-500 hover:bg-orange-600 px-6 sm:px-8 py-3 rounded-l-full rounded-tr-full transition">
            Get Started
          </button>

        </div>
      </div>
    </div>
  );
};

export default Hero;