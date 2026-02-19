import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  BookOpen,
  Star,
  Award,
  Users,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";

const ThankYouPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-5, 5, -5],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="min-h-screen  bg-black  flex items-center justify-center px-4 py-8">
      <motion.div
        className="max-w-4xl w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Thank You Section */}
        <motion.div className="text-center mb-12 " variants={itemVariants}>
          <motion.div
            className="inline-flex items-center justify-center w-24 h-24 bg-primary-blue rounded-full mb-6 shadow-lg"
            variants={iconVariants}
          >
            <CheckCircle className="w-12 h-12 text-white" />
          </motion.div>

          <motion.h1
            className="text-5xl md:text-6xl font-bold text-primary-blue mb-4"
            variants={itemVariants}
          >
            Thank You!
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-700 mb-6 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Your submission has been received successfully. We appreciate your
            contribution to advancing research excellence.
          </motion.p>

          <Link to={"/"}>
            {" "}
            <button className="bg-primary-blue p-3 px-6  cursor-pointer  rounded-full  text-white  mx-auto ">
              {" "}
              Go Back To Home
            </button>
          </Link>
        </motion.div>

        {/* Features Grid */}

        {/* Next Steps Section */}

        {/* Floating Elements */}
        <motion.div
          className="fixed top-20 left-10 opacity-20"
          animate={{
            rotate: 360,
            transition: { duration: 20, repeat: Infinity, ease: "linear" },
          }}
        >
          <Star className="w-8 h-8 text-primary-blue" />
        </motion.div>

        <motion.div
          className="fixed bottom-20 right-10 opacity-20"
          animate={{
            rotate: -360,
            transition: { duration: 25, repeat: Infinity, ease: "linear" },
          }}
        >
          <Award className="w-10 h-10 text-primary-blue" />
        </motion.div>

        {/* Contact Information */}
        <motion.div
          className="text-center mt-12 opacity-75"
          variants={itemVariants}
        >
          <p className="text-gray-600">
            Questions? Contact us at{" "}
            <a
              href="mailto:info@eliteresearchjournals.com"
              className="text-primary-blue hover:underline font-medium"
            >
              info@eliteresearchjournals.com
            </a>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};
export default ThankYouPage;
