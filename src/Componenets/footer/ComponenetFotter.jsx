import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  ChevronRight,
  MailCheck,
  Phone,
  MapPin,
} from "lucide-react";
import { EliteLogo, footerbg } from "../../assets";
import { Link } from "react-router-dom";

const ComponentFooter = () => {
  const [email, setEmail] = useState("");

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  const iconHoverVariants = {
    hover: {
      scale: 1.2,
      rotate: 5,
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.footer
      className="text-white mt-[4%] bg-no-repeat bg-cover bg-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ backgroundImage: `url(${footerbg})` }}
    >
      {/* Main Footer Content */}
      <div className="custom-padding py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info Section */}
          <motion.div className="lg:col-span-1" variants={itemVariants}>
            <div className="flex items-center mb-6">
              <div className="flex items-center justify-center mr-3">
                <motion.div>
                  <img src={EliteLogo} className="w-[72%]" alt="" />
                </motion.div>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Elite Research Journals provides comprehensive research support
              and publication consultancy to help scholars publish in globally
              recognized journals.
            </p>

            {/* Social Media Icons */}
            <div className="flex space-x-4">
              {[
                {
                  Icon: Facebook,
                  href: "https://www.facebook.com/profile.php?id=61579908237874",
                },
                { Icon: Instagram, href: "#" },
                { Icon: Twitter, href: "#" },
                {
                  Icon: Linkedin,
                  href: "https://www.linkedin.com/company/elite-research-journals/about/?viewAsMember=true",
                },
              ].map(({ Icon, href }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
                  variants={iconHoverVariants}
                  whileHover="hover"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Useful Links */}
          <motion.div className="" variants={itemVariants}>
            <div className="flex flex-col md:items-center">
              <h4 className="text-lg font-semibold mb-6">Useful Link</h4>
              <ul className="space-y-3">
                {[
                  { label: "Home", href: "/" },
                  { label: "About us", href: "/about" },
                  { label: "Our Services", href: "/services" },
                  { label: "Affiliations", href: "/affiliations" },
                  { label: "OurClients", href: "/clients" },
                ].map((link, index) => (
                  <motion.li key={index} whileHover={{ x: 5 }}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-yellow-500 transition-colors flex items-center group"
                    >
                      <ChevronRight className="w-4 h-4 mr-2 text-yellow-500" />
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Our Services */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {[
                { label: "Research Article Assistance", href: "/services" },
                {
                  label: "Standardization & Quality Review",
                  href: "/services",
                },
                {
                  label: "Publication Consultancy & Journal Submission",
                  href: "/services",
                },
              ].map((service, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <Link
                    to={service.href}
                    className="text-gray-300 hover:text-yellow-500 transition-colors flex items-center group"
                  >
                    <ChevronRight className="w-4 h-4 mr-2 text-yellow-500" />
                    {service.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Important Information Section */}
          <motion.div variants={itemVariants} className="text-white">
            <h4 className="text-lg font-semibold mb-6">
              Important Information
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="text-primary-blue w-5 h-5 mt-1" />
                <span>+44 7520 658779</span>
              </div>
              <div className="flex items-start gap-3">
                <MailCheck className="text-primary-blue w-5 h-5 mt-1" />
                <span>info@eliteresearchjournals.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-primary-blue w-5 h-5 mt-1" />
                <span>
                  <span className="font-bold">USA:</span> 815 BRAZOS ST, STE
                  500, AUSTIN, TX, 78701
                </span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-primary-blue w-5 h-5 mt-1" />
                <span>
                  <span className="font-bold">UAE:</span> 721, 7th Floor, Bay
                  Square Building 2, Business Bay, Dubai
                </span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-primary-blue w-5 h-5 mt-1" />
                <span>
                  <span className="font-bold">UK:</span> GB Manchester, 29 New
                  Bailey St, Manchester, Salford M3 5GN, United Kingdom
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer Bottom */}
      <motion.div
        className="border-t border-gray-800 px-8 py-6"
        variants={itemVariants}
      >
        <div className="custom-padding flex flex-col md:flex-row justify-center items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © Elite Research Journals 2025 | All Rights Reserved
          </p>
        </div>
      </motion.div>
    </motion.footer>
  );
};

export default ComponentFooter;
