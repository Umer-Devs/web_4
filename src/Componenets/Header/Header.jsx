import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { EliteLogo } from "../../assets";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", link: "/" },
    { label: "About Us", link: "/about" },
    { label: "Services", link: "/services" },
    { label: "Affiliations", link: "/affiliations" },
    { label: "Our Clients", link: "/clients" },
  ];

  // Sidebar animation variants
  const sidebarVariants = {
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
      },
    },
    closed: {
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
      },
    },
  };

  // Link animation variants for sidebar entrance
  const linkVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.4,
        ease: "easeOut",
      },
    }),
  };

  // Background overlay variants
  const overlayVariants = {
    open: { opacity: 0.7 },
    closed: { opacity: 0, transition: { duration: 0.3 } },
  };

  // Hover animation for links (both desktop and mobile)
  const linkHoverVariants = {
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  // Underline animation for links
  const underlineVariants = {
    initial: {
      scaleX: 0,
      originX: 0,
    },
    hover: {
      scaleX: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      <nav className="flex justify-between items-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px- py-6 md:py-8 lg:py-10 w-full custom-padding">
        <Link to={"/"}>
          <img src={EliteLogo} className="w-[42%] sm:w-[60%]" alt="" />
        </Link>

        {/* Desktop Menu (visible on lg and above) */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8 text-base xl:text-lg font-medium">
          {navLinks.map((link, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="relative cursor-pointer text-white"
              whileHover={{ ...linkHoverVariants.hover, color: "#E5972A" }}
              variants={linkHoverVariants}
            >
              <Link to={link.link}>{link.label}</Link>
              <motion.span
                className="absolute left-0 bottom-[-4px] w-full h-[2px] bg-primary-blue"
                variants={underlineVariants}
                initial="initial"
                whileHover="hover"
              />
            </motion.li>
          ))}
        </ul>

        {/* Desktop Button (visible on lg and above) */}
        <Link to={"/contact"}>
          <motion.button
            className="hidden lg:flex items-center gap-2 bg-primary-blue rounded-full text-white px-4 xl:px-6 py-3 font-semibold text-base xl:text-lg hover:bg-primary-blue/80 transition-colors duration-300"
            whileHover={{
              scale: 1.08,
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            Get An Appointment <ArrowRight size={20} className="ml-1" />
          </motion.button>
        </Link>

        {/* Mobile & Medium Menu Icon (visible below lg) */}
        <motion.button
          className="lg:hidden z-50"
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? (
            <X size={24} className="text-white" />
          ) : (
            <Menu size={24} className="text-white" />
          )}
        </motion.button>
      </nav>

      {/* Mobile & Medium Sidebar (visible below lg) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Background Overlay */}
            <motion.div
              className="fixed inset-0 bg-black z-30 lg:hidden"
              variants={overlayVariants}
              initial="closed"
              animate="open"
              exit="closed"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              className="fixed top-0 right-0 h-full w-4/5 sm:w-3/5 md:w-2/5 max-w-[400px] bg-primary-blue z-40 flex flex-col items-center justify-center lg:hidden overflow-y-auto"
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <ul className="flex flex-col items-center gap-6 sm:gap-8 text-lg sm:text-xl font-medium text-white py-8">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={index}
                    custom={index}
                    initial="hidden"
                    animate="visible"
                    variants={linkVariants}
                    className="relative cursor-pointer"
                    whileHover={{
                      ...linkHoverVariants.hover,
                      color: "#e5e7eb",
                    }}
                    onClick={() => setIsOpen(false)}
                  >
                    <Link to={link.link}>{link.label}</Link>
                    <motion.span
                      className="absolute left-0 bottom-[-4px] w-full h-[2px] bg-white"
                      variants={underlineVariants}
                      initial="initial"
                      whileHover="hover"
                    />
                  </motion.li>
                ))}
              </ul>
              <Link to={"/contact"}>
                <motion.button
                  className="mt-8 mb-12 flex items-center gap-2 bg-white text-primary-blue rounded-full px-6 py-3 sm:px-8 sm:py-4 font-semibold text-base sm:text-lg"
                  whileHover={{
                    scale: 1.1,
                    boxShadow: "0 5px 15px rgba(255,255,255,0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(false)}
                >
                  Get An Appointment <ArrowRight size={20} className="ml-1" />
                </motion.button>
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
