import React, { useEffect } from "react";
import Header from "../../../Componenets/Header/Header";
import { AboutDot, aboutImgTwo, MainImg } from "../../../assets";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  BigSliderComponenet,
  ComponenetFotter,
  CounterComponent,
  FormOne,
  PublishingSolution,
  ServicesComponenet,
  Testimonials,
  VideoSection,
  WhyChooseUs,
} from "../../../Componenets";
import { Link } from "react-router-dom";

const Affiliations = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // Floating animation for AboutDot image
  const floatVariants = {
    animate: {
      y: [-10, 10],
      transition: {
        y: {
          repeat: Infinity,
          repeatType: "reverse",
          duration: 2,
          ease: "easeInOut",
        },
      },
    },
  };

  useEffect(() => {
    // Check if Tawk.to script is already loaded to avoid duplicates
    if (!window.Tawk_API) {
      const Tawk_API = window.Tawk_API || {};
      const Tawk_LoadStart = new Date();
      const s1 = document.createElement("script");
      s1.async = true;
      s1.src = "https://embed.tawk.to/68a9aa1e3b2d9e1926a1d7b0/1j3bc129p";
      s1.charset = "UTF-8";
      s1.setAttribute("crossorigin", "*");
      const s0 = document.getElementsByTagName("script")[0];
      s0.parentNode.insertBefore(s1, s0);
      window.Tawk_API = Tawk_API;
    }
  }, []);
  // Function to toggle Tawk.to chat
  const handleLiveChat = () => {
    if (window.Tawk_API && window.Tawk_API.toggle) {
      window.Tawk_API.toggle();
    } else {
      console.error("Tawk.to API not loaded");
    }
  };

  return (
    <>
      <section className="bg-black -z-10">
        {/* Header Component */}
        <Header />
        {/* Main Section */}
        <main
          className="custom-padding bg-no-repeat bg-center py-10 bg-cover min-h-[50vh] flex items-center"
          style={{ backgroundImage: `url(${MainImg})` }}
        >
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              className="font-bold text-primary-blue tracking-wider"
              variants={textVariants}
            >
              Our Affiliations
            </motion.h1>
            <motion.h2
              className="text-gray-400  text-xl md:text-2xl max-w-6xl "
              variants={textVariants}
            >
              Our affiliations with academic institutions, professional
              organizations, and international indexing bodies strengthen our
              mission to provide authors with global recognition and
              accessibility.
            </motion.h2>
            <motion.div
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
              variants={textVariants}
            >
              <motion.button
                className="cursor-pointer border rounded-full border-white px-4 sm:px-6 py-3 flex items-center gap-3 text-white hover:bg-white hover:text-black"
                variants={textVariants}
                initial="initial"
                animate="animate"
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2, ease: "easeOut" },
                }}
                whileTap={{ scale: 0.95 }}
                aria-label="Navigate to Our Clients page"
              >
                <Link to="/clients" className="flex items-center gap-3">
                  Our Clients <ArrowRight size={20} />
                </Link>
              </motion.button>
              <motion.button
                onClick={handleLiveChat}
                className="cursor-pointer rounded-full bg-primary-blue px-4 sm:px-6 py-3 flex items-center gap-3 text-white hover:text-black"
                variants={textVariants}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "white",
                  transition: { duration: 0.2 },
                }}
                whileTap={{ scale: 0.95 }}
              >
                Live Chat
              </motion.button>
            </motion.div>
          </motion.div>
        </main>
        {/* Counter Component */}
        <CounterComponent />
        {/* About Section with Text Animation */}

        <BigSliderComponenet />
        {/* why choose us  */}
        <WhyChooseUs />
        {/* publishing solution section  */}
        <PublishingSolution />

        {/* form section  */}
        <FormOne />
        {/* fotter section  */}
        <ComponenetFotter />
      </section>
    </>
  );
};

export default Affiliations;
