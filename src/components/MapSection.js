import React from "react";

const MapSection = () => {
  return (
    <div className="relative w-full 
                    -mt-16 sm:-mt-24 md:-mt-48 lg:-mt-72">

      {/* Top Wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg
          className="relative block w-full h-[60px] sm:h-[80px] md:h-[120px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1100 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.29,22,103.77,29.05,158,17C230.56,49,284.63,3.68,339,1.38
               c54.72-2.29,108.92,37.74,163,57.41C580.78,79,635.66,79.68,690,63
               c54.72-16.79,108.92-50.86,163-54.59C907.44,4.68,961.51,31,1016,50
               c54.72,19,108.92,31,163,25V0Z "
            className="fill-[#22aeef]"
          />
        </svg>
      </div>

      {/* Map Container */}
      <div className="w-full 
                      h-[300px] sm:h-[400px] md:h-[500px] 
                      rounded-none sm:rounded-lg 
                      overflow-hidden shadow-lg">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.4521087756984!2d75.9102129764264!3d22.711431227865578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962e33dcfee06f9%3A0x2205173c1fc27edd!2sMedicaps%20School%20of%20Excellence!5e0!3m2!1sen!2sus!4v1771058760577!5m2!1sen!2sus"
          className="w-full h-full"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Medicaps School of Excellence Location"
        />
      </div>
    </div>
  );
};

export default MapSection;