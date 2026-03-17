import React from "react";
import { motion } from "framer-motion";
import { cards } from "../data/cardsData";

const containerVariant = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
  
};

const cardVariant = {
  
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};


const Cards = () => {
  return (
    <motion.div
     viewport={{ once: false }}
      variants={containerVariant}
      initial="hidden"
      animate="visible"
      className="
        relative lg:max-5xl max-w-7xl mx-auto 
        px-4 sm:px-6 md:px-8
        mt-10 sm:-mt-32 md:mt-16 lg:mt-14
        grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 
        gap-8 md:gap-10
      "
    >
      {cards.map((item, i) => (
        <motion.div
          key={i}
          variants={cardVariant}
          whileHover={{ scale: 1.05 }}
          viewport={{ once: false }}
          className="
            w-[85%] sm:w-full
            mx-auto sm:mx-0
          "
        >
          {/* Card Wrapper */}
          <div
            className="pt-3 sm:pt-4 pr-2 border-2 bg-transparent rounded-l-2xl"
            style={{ border: `2px solid ${item.bg}` }}
          >
            <div
              className="pt-6 sm:pt-10 rounded-xl shadow-lg"
              style={{ backgroundColor: item.bg }}
            >
              <img
                src={item.img}
                alt=""
                className="
                  w-36 h-36 
                  sm:w-52 sm:h-52 
                  md:w-64 md:h-64 
                  mx-auto object-cover rounded-lg
                "
              />
            </div>
          </div>

          <h3
            className="mt-3 sm:mt-4 font-bold text-base sm:text-lg px-2"
            style={{ color: item.bg }}
          >
            {item.title}
          </h3>

          <p className="text-xs sm:text-sm mt-2 text-black px-2">
            {item.desc}
          </p>
        </motion.div>
      ))}

    </motion.div>
  );
};

export default Cards;
