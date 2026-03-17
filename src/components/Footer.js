import { NavLink } from "react-router-dom";
import { FaInstagram, FaWhatsapp, FaFacebookF, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className=" bg-gradient-to-br from-[#0d103a] to-[#05071f] text-white py-10 pb-0 ">
      {/* Top Line */}
      

      <div className=" max-w-8xl mx-10 px-6 pb-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-14">
        {/* Logo + About */}
        <div className="lg:col-span-2">
          <div className="flex -mt-16">
            <img src="/footerlogo.png" alt="logo" className="w-40" />
          </div>

          <p className="text-lg text-white max-w-xs">
            Let the Child be the director <br/> in his own play
          </p>

          <h4 className=" text-lg mt-3 font-bold">Follow Us</h4>

          <div className="flex gap-3 mt-3">
            <IconBox><FaInstagram /></IconBox>
            <IconBox><FaWhatsapp /></IconBox>
            <IconBox><FaFacebookF /></IconBox>
            <IconBox><FaYoutube /></IconBox>
          </div>
        </div>

        {/* Learners */}
        <div>
          <h3 className=" text-lg font-bold mb-4">Quick Links</h3>
          <ul className="space-y-6 text-lg text-white/80">
            <li>Home</li>
            <li>About</li>
            <li>Courses</li>
            <li>Admission</li>
           
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="text-lg font-bold mb-4">Need Help</h3>
          <ul className="space-y-6 text-lg text-white/80">
            <li>FAQ's</li>
            <li>
              <NavLink to="/contact" className="hover:underline">
                Contact Us
              </NavLink>
            </li>
            
            
          </ul>
        </div>

        {/* Location */}
        <div>
          <h3 className="text-lg font-bold mb-4">Location</h3>
          <p className="text-lg text-white/80 leading-relaxed">
            Behind HDFC bank, 78, Vijay Nagar, Indore, Madhya Pradesh, 452010
          </p>

          <p className="mt-4 text-lg font-bold text-white/80">
            theolympusschool@gmail.com
          </p>
        </div>

        {/* Contact */}
        <div className="">
          <h3 className=" text-lg font-bold mb-4">Contact Us</h3>
          <p className="text-lg font-bold text-white/80">+91 xxxxxxxxxx</p>
          <p className="text-lg font-bold text-white/80">+91 xxxxxxxxxx</p>
        </div>
      </div>

     
    </footer>
  );
};

const IconBox = ({ children }) => (
  <div className="w-9 h-9 flex items-center justify-center rounded-full border border-white/40 hover:bg-cyan-400 hover:text-black transition cursor-pointer">
    {children}
  </div>
);

export default Footer;