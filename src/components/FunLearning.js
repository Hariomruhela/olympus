import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const FunLearning = () => {
  return (
    <section className="    bg-white pt-20 overflow-hidden">
      <div className="relative  max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-black leading-snug">
            Fun Learning Games for Play <br /> School Kids
          </h2>

          <p className="mt-4 text-black text-lg max-w-md leading-relaxed">
            At our play school, learning feels like play! <br />
            We offer age-appropriate games that help children grow mentally,
            socially, and emotionally—while having loads of fun.
          </p>

          <button className="mt-6 bg-[#151b4d] hover:bg-[#0f143a] text-white px-6 py-3 rounded-full flex items-center gap-2 transition">
            Contact Now
            <span className="text-lg"><FaArrowRight /></span>
          </button>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="relative flex justify-center"
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: false }}
        >
          {/* Yellow Border Shape */}
          <div className="absolute -right-0 w-full h-full border-[6px] border-yellow-400 rounded-[30%_70%_10%_20%]"></div>

          <img
            src="/funlearning.jpg"
            alt="fun"
            className="w-full -right-6 rounded-[30%_70%_10%_20%] object-cover shadow-lg"
          />
        </motion.div>
      </div>

      {/* Color Line */}
      <div className="flex h-5 w-full mx-2 mt-32">
        <div className="bg-green-700 h-3 w-96"></div>
        <div className="bg-yellow-300 h-3 w-96"></div>
        <div className="bg-orange-400 h-3 w-96"></div>
        <div className="bg-red-700 h-3 w-96"></div>
        <div className="bg-blue-400 h-3 w-96"></div>
      </div>
    </section>
  );
};

export default FunLearning;
