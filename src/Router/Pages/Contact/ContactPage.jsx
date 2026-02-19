import React from "react";
import Header from "../../../Componenets/Header/Header";
import { FormOne } from "../../../Componenets";
import ComponentFooter from "../../../Componenets/footer/ComponenetFotter";
import { motion } from "framer-motion";
import { MainImg } from "../../../assets";
import { ArrowRight } from "lucide-react";

const Contact = () => {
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
      <section className="bg-black">
        <Header />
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
              Contact Us
            </motion.h1>
            <motion.h2
              className="text-gray-400 text-xl md:text-2xl max-w-6xl"
              variants={textVariants}
            >
              We are proud to serve a diverse community of scholars,
              professionals, and institutions who trust us with their most
              valuable work. Our clients are more than just contributors — they
              are partners in advancing knowledge, shaping ideas, and building
              legacies.
            </motion.h2>
          </motion.div>
        </main>

        <FormOne />
        <section className="mt-[4%]">
          <iframe
            title="Google Maps - 815 Brazos St"
            src="https://www.google.com/maps?q=815+BRAZOS+ST,+STE+500,+AUSTIN,+TX,+78701&output=embed"
            width="100%"
            height="500PX"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </section>
        <ComponentFooter />
      </section>
    </>
  );
};

export default Contact;
