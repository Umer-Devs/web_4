import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Clock, MapPin, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom"; // Add this import
import { useNavigate } from "react-router-dom"; // Import useNavigate
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const FormOne = () => {
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    address: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate(); // Initialize useNavigate
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Basic validation
    if (!formData.email || !formData.phone || !formData.message) {
      toast.error(
        "Please fill in all required fields (Email, Phone, Message).",
        {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        }
      );
      setIsSubmitting(false);
      return;
    }

    try {
      // Create FormData object to send data as form-urlencoded
      const formDataToSend = new FormData();
      formDataToSend.append("email", formData.email);
      formDataToSend.append("phone", formData.phone);
      formDataToSend.append("address", formData.address);
      formDataToSend.append("message", formData.message);

      // Send form data to PHP endpoint
      const response = await axios.post(
        "https://eliteresearchjournals.com/php/send_email_dynamic.php",
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setFormData({ email: "", phone: "", address: "", message: "" });
      navigate("/thank-you");
    } catch (error) {
      toast.error(
        `Failed to send message: ${
          error.response?.data?.error || error.message
        }`,
        {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  const formVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.2 } },
  };

  return (
    <div className="flex items-center justify-center custom-padding  mt-[4%] py-10  ">
      <ToastContainer />
      <div className="w-full ">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Section */}
          <motion.div
            className="lg:w-1/2 p-8 lg:p-12  rounded-lg shadow-xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="mb-8">
              <p className="text-lg text-gray-300 mb-3">Message Us</p>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">
                Have Questions?
                <br />
                Let's Talk
              </h1>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-gray-300 mb-8 leading-relaxed text-base"
            >
              Have questions? Our consultants are available 24/7 to support your
              academic journey. Reach out for tailored publishing assistance.
            </motion.p>

            <motion.div variants={itemVariants} className="space-y-6">
              {/* Phone */}
              <div className="flex items-start space-x-4">
                <motion.div
                  className="w-12 h-12 rounded-full    flex items-center justify-center flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Phone size={24} className="text-primary-blue" />
                </motion.div>
                <div>
                  <p className="font-semibold text-white mb-1">
                    Requesting A Call:
                  </p>
                  <p className="text-gray-300">+44 7520 658779</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-4">
                <motion.div
                  className="w-12 h-12 rounded-full    flex items-center justify-center flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Clock size={24} className="text-primary-blue" />
                </motion.div>
                <div>
                  <p className="font-semibold text-white mb-1">Open Hours:</p>
                  <p className="text-gray-300">9 am - 6 pm</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start space-x-4">
                <motion.div
                  className="w-12 h-12 rounded-full    flex items-center justify-center flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MapPin size={24} className="text-primary-blue" />
                </motion.div>
                <div>
                  <p className="font-semibold  mb-2  text-white ">Location:</p>
                  <p className="text-gray-300 mb-2 ">
                    {" "}
                    <span className="font-bold">USA :</span>
                    815 BRAZOS ST, STE 500, AUSTIN, TX, 78701
                  </p>
                  <p className="text-gray-300 mb-2  ">
                    {" "}
                    <span className="font-bold">UAE :</span>
                    721, 7th Floor, Bay Square Building 2 Business Bay, Dubai
                  </p>
                  <p className="text-gray-300">
                    {" "}
                    <span className="font-bold">UK :</span>
                    GB Manchester, 29 New Bailey St, Manchester, Salford M3 5GN,
                    United Kingdom
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Section - Form */}
          <motion.div
            className="lg:w-1/2 sm:p-8 p-2     rounded-lg shadow-xl "
            variants={formVariants}
            initial="hidden"
            animate="visible"
          >
            <div>
              <div className="space-y-6 border border-primary-blue rounded-lg p-6 ">
                {/* Email and Phone Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <motion.div whileFocus={{ scale: 1.02 }} className="relative">
                    <label className="block text-sm font-medium text-white mb-2">
                      Your Email
                    </label>
                    <div className="relative border border-primary-blue rounded-lg">
                      <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3     text-white focus:outline-none focus:ring-2 focus:ring-primary-blue rounded-lg  focus:border-transparent transition-all"
                      />
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                  </motion.div>

                  <motion.div whileFocus={{ scale: 1.02 }} className="relative">
                    <label className="block text-sm font-medium text-white mb-2">
                      Your Phone
                    </label>
                    <div className="relative ">
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Your Phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3    border border-primary-blue rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                      />
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                  </motion.div>
                </div>

                {/* Address */}
                <motion.div whileFocus={{ scale: 1.02 }} className="relative">
                  <label className="block text-sm font-medium text-white mb-2">
                    Your Address
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="address"
                      placeholder="Your Address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3    border border-primary-blue rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                    />
                    <MapPin className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </motion.div>

                {/* Message */}
                <motion.div whileFocus={{ scale: 1.02 }} className="relative">
                  <label className="block text-sm font-medium text-white mb-2">
                    Message
                  </label>
                  <div className="relative">
                    <textarea
                      name="message"
                      placeholder="Write Message..."
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="5"
                      className="w-full px-4 py-3    border border-primary-blue rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all resize-none"
                    />
                    <div className="absolute bottom-3 right-3">
                      <svg
                        className="w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                        />
                      </svg>
                    </div>
                  </div>
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(59, 130, 246, 0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`w-full bg-primary-blue rounded-full  text-white py-4  font-semibold text-lg hover:bg-primary-blue/80 transition-all duration-200 shadow-lg ${
                    isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FormOne;
