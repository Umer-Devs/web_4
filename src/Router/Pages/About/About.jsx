import React, { useEffect } from "react";
import Header from "../../../Componenets/Header/Header";
import { AboutDot, aboutImgTwo, MainImg } from "../../../assets";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  ComponenetFotter,
  CounterComponent,
  FormOne,
  PublishingSolution,
  VideoSection,
  WhyChooseUs,
} from "../../../Componenets";
import { Link } from "react-router-dom";

const About = () => {
  // Load Tawk.to script when component mounts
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
              className="font-bold text-primary-blue"
              variants={textVariants}
            >
              About Us
            </motion.h1>
            <motion.h1 className="text-white font-bold" variants={textVariants}>
              Welcome to Elite Research Journals
            </motion.h1>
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
                aria-label="Navigate to Services page"
              >
                <Link to="/services" className="flex items-center gap-3">
                  Services <ArrowRight size={20} />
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
        <section className="custom-padding mt-8 sm:mt-[4%]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 border py-8 sm:py-10 px-4 sm:px-6">
            <div className="flex justify-center relative">
              <img
                className="z-10 w-full max-w-[400px] sm:max-w-[500px] object-contain"
                src={aboutImgTwo}
                alt="About Image"
              />
              <motion.img
                className="absolute bottom-0 sm:-bottom-1 left-2 sm:left-8 z-1 "
                src={AboutDot}
                alt="About Dot"
                variants={floatVariants}
                animate="animate"
              />
            </div>
            <motion.div
              className="space-y-6 sm:space-y-8 flex flex-col sm:justify-center mt-8 sm:mt-0 "
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h1
                className="font-bold text-white text-2xl sm:text-3xl xl:text-4xl xl:leading-18"
                variants={textVariants}
              >
                <span className="text-primary-blue">
                  Elite Research Journals
                </span>{" "}
                is a U.S-based publishing house
              </motion.h1>
              <motion.p
                className="text-gray-500 text-sm sm:text-base leading-relaxed text-justify sm:text-justify-none"
                variants={textVariants}
              >
                Dedicated to amplifying the voices of scholars, doctors,
                researchers, and authors who shape knowledge and inspire
                thought. We are more than a publisher — we are a partner in the
                lifelong journey of ideas, discovery, and literary excellence.
                Founded with the belief that books are the foundation of human
                progress, Elite Publication was created to serve those who
                dedicate their lives to advancing knowledge. From pioneering
                medical research to groundbreaking works of literature, we
                provide a platform for voices that deserve to be preserved,
                respected, and widely read.
              </motion.p>
            </motion.div>
          </div>
        </section>
        {/* why choose us  */}
        <WhyChooseUs />
        {/* video section  */}
        <VideoSection />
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

export default About;
