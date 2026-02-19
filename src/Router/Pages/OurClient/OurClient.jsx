import React, { useEffect } from "react";
import Header from "../../../Componenets/Header/Header";
import {
  AboutDot,
  aboutImgTwo,
  ClientOne,
  ClientTwo,
  ClientThree,
  MainImg,
} from "../../../assets";
import { motion } from "framer-motion";
import { ArrowRight, MoveRight } from "lucide-react";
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

const OurClient = () => {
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

  const items = [
    {
      img: ClientOne,
      title: "Academic Professionals",
      text: "We are proud to serve the academic community — professors, researchers, and scholars whose contributions form the backbone of intellectual progress. For these professionals, publishing is not simply about sharing ideas; it is about advancing their disciplines, supporting their teaching, and cementing their legacy within the scholarly record. Many of our academic clients come to us with research that has been years in the making. Their studies are the result of rigorous inquiry, data collection, and peer collaboration.",
    },
    {
      img: ClientTwo,
      title: "Medical & Scientific Experts",
      text: "We have the privilege of working with doctors, medical researchers, and scientific professionals whose work shapes the future of healthcare, technology, and society itself. For these experts, publishing is not just about recognition — it is about making discoveries accessible, sparking innovation, and ultimately improving human lives. Our medical and scientific clients bring us research that ranges from clinical case studies and groundbreaking trials to theoretical models and laboratory innovations.",
    },
    {
      img: ClientThree,
      title: "Authors & Thought Leaders",
      text: "We are honored to serve not only academics and researchers but also authors and thought leaders whose ideas reach beyond traditional boundaries. These clients include independent writers, public intellectuals, and professionals who bring unique perspectives and critical reflections to their fields. For them, publishing is a way to inspire, to influence, and to create a legacy of thought that will endure. Many of our author clients come with work that challenges convention or bridges the gap between theory and practice.",
    },
  ];

  // Function to toggle Tawk.to chat
  const handleLiveChat = () => {
    if (window.Tawk_API && window.Tawk_API.toggle) {
      window.Tawk_API.toggle();
    } else {
      console.error("Tawk.to API not loaded");
    }
  };

  return (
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
            Our Clients
          </motion.h1>
          <motion.h2
            className="text-gray-400 text-xl md:text-2xl max-w-6xl"
            variants={textVariants}
          >
            We are proud to serve a diverse community of scholars,
            professionals, and institutions who trust us with their most
            valuable work. Our clients are more than contributors; they are
            partners in advancing knowledge, shaping ideas, and building
            legacies.
          </motion.h2>
          <motion.div
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            variants={textVariants}
          >
            <Link to={"/contact"}>
              <motion.button
                className="cursor-pointer border rounded-full border-white px-4 sm:px-6 py-3 flex items-center gap-3 text-white hover:bg-white hover:text-black"
                variants={textVariants}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.95 }}
              >
                Appointment <ArrowRight size={20} />
              </motion.button>
            </Link>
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
      {/* Client Section */}
      {items.map((item, index) => (
        <section key={index} className="custom-padding py-10 mt-[4%]">
          <div className="flex flex-col items-center justify-center gap-8">
            <img src={item.img} alt={item.title} />
            <h1 className="font-bold text-primary-blue">{item.title}</h1>
            <p className="text-gray-400 sm:text-center max-w-7xl text-justify sm:text-justify-none">
              {item.text}
            </p>
            <button className="flex items-center justify-center gap-2 font-semibold text-white bg-primary-blue p-3 rounded-full cursor-pointer">
              Learn More <MoveRight />
            </button>
          </div>
        </section>
      ))}
      {/* Form Section */}
      <FormOne />
      {/* Footer Section */}
      <ComponenetFotter />
    </section>
  );
};
export default OurClient;
