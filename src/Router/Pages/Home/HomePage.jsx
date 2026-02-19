import React from "react";
import { motion } from "framer-motion";
import Header from "../../../Componenets/Header/Header";
import { BannerBg, heroBanner, HomeHeroOne } from "../../../assets";
import {
  ArrowRight,
  Headset,
  MessageCircle,
  NotepadText,
  Rss,
  ShieldCheck,
  UserSearch,
} from "lucide-react";
import {
  AboutUsComponenet,
  BookSlider,
  ComponenetFotter,
  CounterComponent,
  FormOne,
  PublishingSolution,
  Testimonials,
  VideoSection,
  WhyChooseUs,
} from "../../../Componenets";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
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

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -5, y: 20 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      rotate: 0,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99],
        type: "spring",
        stiffness: 120,
      },
    }),
    hover: {
      scale: 1.1,
      rotate: 2,
      boxShadow: "0px 15px 30px rgba(0, 0, 0, 0.2)",
      backgroundColor: "#f8fafc",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
        type: "spring",
        stiffness: 150,
      },
    },
    tap: {
      scale: 0.95,
      transition: {
        duration: 0.2,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: [0.6, -0.05, 0.01, 0.99],
        type: "spring",
        bounce: 0.4,
      },
    },
  };

  const cards = [
    {
      icon: NotepadText,
      text: "Research Article",
      size: "max-w-[220px]",
      show: "hidden xl:flex", // Show on md and above
    },
    {
      icon: Headset,
      text: "Publication Consultancy",
      size: "max-w-[260px]",
      show: "hidden xl:flex", // Show on md and above
    },
    {
      icon: UserSearch,
      text: "Research Publication",
      size: "max-w-[260px]",
      show: "hidden xl:flex", // Show on md and above
    },
    {
      icon: ShieldCheck,
      text: "Quality Review",
      size: "max-w-[220px]",
      show: "hidden xl:flex", // Show only on xl and above
    },
    {
      icon: Rss,
      text: "Publishing Support",
      size: "max-w-[260px]",
      show: "hidden xl:flex", // Show only on xl and above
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
    <>
      <section className="bg-black">
        <Header />
        <section className=" sm:px-4  ">
          <main
            className="  min-h-[80vh] rounded-lg custom-padding pt-10 grid md:grid-cols-2  bg-no-repeat bg-cover"
            style={{ backgroundImage: `url(${BannerBg})` }}
          >
            {/* <div className='bg-black/40 absolute inset-0'></div>  */}
            <motion.div
              className="text-white flex flex-col justify-center items-start gap-6 md:gap-8 px-4 sm:px-6 lg:px-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Main Heading - 25 Years */}
              <motion.h2
                className="font-bold text-3xl sm:text-4xl md:text-5xl  leading-tight uppercase font-u   tracking-wider"
                variants={textVariants}
              >
                <span className="text-primary-blue">25 Years </span> of
                Leadership <br /> in Research Publications
              </motion.h2>

              {/* Sub Heading - Research & Consultancy */}
              <motion.h2
                className="font-semibold  sm:text-lg md:text-xl  text-justify text-white  max-w-3xl"
                variants={textVariants}
              >
                For 25 years, we have advanced knowledge, driven innovation, and
                delivered trusted consultancy solutions. Our journey reflects a
                lasting commitment to quality, impact, and continued growth
                through research and collaboration.
              </motion.h2>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-2"
                variants={textVariants}
              >
                <motion.button
                  className="cursor-pointer border rounded-full border-white px-5 sm:px-7 py-3.5 flex items-center gap-3 text-white hover:bg-white hover:text-black transition-all duration-300 font-medium"
                  variants={textVariants}
                  initial="initial"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Navigate to About Us page"
                >
                  <Link to="/about" className="flex items-center gap-3">
                    About Us <ArrowRight size={20} />
                  </Link>
                </motion.button>

                <motion.button
                  onClick={handleLiveChat}
                  className="cursor-pointer rounded-full bg-primary-blue px-5 sm:px-7 py-3.5 flex items-center gap-3 text-white hover:bg-white hover:text-primary-blue transition-all duration-300 font-medium shadow-lg"
                  variants={textVariants}
                  initial="initial"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Live Chat</span>
                  <MessageCircle size={20} className="sm:inline hidden" />
                </motion.button>
              </motion.div>
            </motion.div>

            <div className="relative mt-12 sm:mt-0 px-4 sm:px-6">
              <motion.div
                className="relative h-full flex justify-center sm:justify-end"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {cards.map((card, index) => (
                  <motion.div
                    key={index}
                    custom={index}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    whileTap="tap"
                    className={`
                      ${
                        card.size
                      } absolute rounded-lg p-2 bg-white text-primary-dark 
                      ${card.show} items-center gap-2
                      sm:${card.size
                        .replace("max-w-[", "max-w-[")
                        .replace("]", "-sm]")}
                      md:${card.size
                        .replace("max-w-[", "max-w-[")
                        .replace("]", "-md]")}
                      ${
                        index === 0
                          ? "top-[10%] left-[5%] sm:top-[15%] lg:top-[20%] sm:left-[2%] md:left-[0%] lg:left-[2%] xl:left-[8%]"
                          : ""
                      }
                      ${
                        index === 1
                          ? "bottom-[25%] left-[5%] sm:bottom-[40%] sm:left-[10%] md:left-[1%]  "
                          : ""
                      }
                      ${
                        index === 2
                          ? "bottom-[5%] left-[5%] sm:bottom-[10%] sm:left-[2%] md:left-[0%] lg:left-[2%] xl:left-[5%]"
                          : ""
                      }
                      ${
                        index === 3
                          ? "top-[10%] right-[5%] sm:top-[15%] sm:right-[2%] md:right-[0%] lg:top-[29%] lg:right-[18%]"
                          : ""
                      }
                      ${
                        index === 4
                          ? "bottom-[5%] right-[5%] sm:bottom-[17%] sm:right-[2%] md:right-[0%] lg:right-[2%] xl:right-[5%]"
                          : ""
                      }
                    `}
                  >
                    <div className="rounded-full w-10 h-10 flex justify-center items-center bg-primary-blue text-white">
                      <card.icon size={20} />
                    </div>
                    <span className="text-sm font-medium">{card.text}</span>
                  </motion.div>
                ))}
                <motion.img
                  className=" h-full w-full    mt-2 "
                  src={heroBanner}
                  alt="Research Publication"
                  variants={imageVariants}
                />
              </motion.div>
            </div>
          </main>
        </section>
        {/* counter section  */}
        <CounterComponent />
        <AboutUsComponenet />
        <BookSlider />
        <WhyChooseUs />
        <PublishingSolution />
        <VideoSection />
        <Testimonials />
        <FormOne />
        <ComponenetFotter />
      </section>
    </>
  );
};

export default HomePage;
