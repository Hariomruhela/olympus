

const images = [
  "/bgnew2.jpg",
  "/funlearning.jpg",
  "/bgnew5.jpg",
  "/bgnew6.jpg",
];

const BannerWithMap = () => {
  

  // Auto Slide Effect
  

  return (
    <div
      className="relative text-white bg-cover bg-center mt-5 w-full  bg-[#22aeef] h-[70vh] flex "
      style={{ backgroundImage: "url('/bluebg.png')" }}
    >
      <div className="max-w-7xl mx-auto w-full py-10 text-center flex flex-col items-center gap-10">

        {/* Heading Center */}
        <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl">
          Learning That’s Full of Life
        </h1>

        {/* Scrolling Image Row */}
      <div className="w-full overflow-hidden">
        <div className="flex w-max animate-scroll">

          {/* Duplicate images for smooth infinite effect */}
          {[...images, ...images].map((img, index) => (
            <img
              key={index}
              src={img}
              alt="scroll"
              className="h-64 w-80 object-cover mx-4 rounded-xl shadow-lg"
            />
          ))}

        </div>
      </div>
        {/* Dots */}
        
      </div>
    </div>
  );
};

export default BannerWithMap;
