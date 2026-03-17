import React from "react";

const features = [
  {
    img: "/card1.png",
    title: "To Think Creatively and Create",
  },
  {
    img: "/card2.PNG",
    title: "To Feel Fine and to Understand Emotions",
  },
  {
    img: "card3.PNG",
    title: "To be Independent and Active",
  },
  {
    img: "card3.PNG",
    title: "To Apply Knowledge in Life",
  },
];

const rightContent = [
  {
    title: "Infants",
    icon: "🎤",
    color: "text-pink-500",
  },
  {
    title: "I myself",
    icon: "🔤",
    color: "text-green-500",
  },
  {
    title: "Goodie",
    icon: "🧩",
    color: "text-orange-500",
  },
];

const KidsHero = () => {
  return (
    <div className="bg-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">

        {/* Heading */}
        <h1 className="text-3xl md:text-5xl font-semibold text-blue-600">
          Welcome to Kids Center
        </h1>
        <p className="mt-3 text-gray-600">
          Fill your child's childhood with the joy of learning!
        </p>

        {/* Top Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-12">
          {features.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <img
                src={item.img}
                alt="feature"
                className="h-52 w-48 object-cover rounded-full mb-4 shadow-md"
              />
              <p className="text-sm text-gray-700 font-medium">
                {item.title}
              </p>
            </div>
          ))}
        </div>

        {/* Main Section */}
        <div className="grid md:grid-cols-2 gap-16 mt-16 items-center">

          {/* Left */}
          <div className="text-left">
            <h2 className="text-3xl md:text-4xl font-semibold text-blue-600 leading-snug">
              Do you dream that your child will become intelligent?
            </h2>

            <p className="mt-4 text-gray-600">
              The concept of school and pre-school education consists of 3 programs of development and training in our academy, developed in collaboration with the institute of the children's university.
            </p>

            <button className="mt-6 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full font-semibold shadow-md">
              LEARN MORE
            </button>
          </div>

          {/* Right */}
          <div className="space-y-8 text-left">
            {rightContent.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className={`text-3xl ${item.color}`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className={`font-semibold text-lg ${item.color}`}>
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Lectus placerat a ultricies a, interdum donec eget metus augen u Fusce mollis.
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default KidsHero;