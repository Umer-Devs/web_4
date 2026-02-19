import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Shield, Users, Globe, Clock } from "lucide-react";
import { cardFour, cardOne, cardThree, cardTwo } from "../../assets";
import { Link } from "react-router-dom";

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const features = [
    {
      id: 1,
      icon: Shield,
      title: "Publication Support Guaranteed",
      description:
        "Receive tailored guidance to meet international journal standards and improve acceptance chances in Scopus, ISI publications globally with expert help.",
      image: cardOne,
      delay: 0,
    },
    {
      id: 2,
      icon: Users,
      title: "Skilled Experienced Editorial Experts",
      description:
        "Collaborate with academic editors specializing in research writing, peer review preparation, language polishing to enhance clarity and quality of your work.",
      image: cardTwo,
      delay: 0.2,
    },
    {
      id: 3,
      icon: Globe,
      title: "Recognized Worldwide Reach",
      description:
        "Join 10,000+ published authors from 35+ countries who trust us to enhance visibility and global impact of their research work worldwide.",
      image: cardThree,
      delay: 0.4,
    },
    {
      id: 4,
      icon: Clock,
      title: "Support Anytime You Need",
      description:
        "Get 24/7 expert help from consultation to publication with fast replies and personalized solutions throughout your publishing journey.",
      image: cardFour,
      delay: 0.6,
    },
  ];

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

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        type: "spring",
        bounce: 0.3,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section ref={sectionRef} className="bg-black py-10  mt-[4%]">
      <div className="custom-padding">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          variants={headerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.p
            className="text-primary-blue font-semibold uppercase tracking-wider text-sm mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            WHY CHOOSE US
          </motion.p>
          <motion.h1
            className="text-4xl lg:text-5xl font-bold text-white leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            What Makes Us
            <br />
            Different?
          </motion.h1>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              className="relative group cursor-pointer"
              variants={cardVariants}
              custom={index}
              whileHover={{ scale: 1.03, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Card Container */}
              <div className="relative rounded-2xl overflow-hidden border border-primary-blue/20 backdrop-blur-sm group-hover:border-primary-blue/40 transition-all duration-300 grid md:grid-cols-2 min-h-[350px]">
                {/* Image */}
                <div className="relative flex ">
                  <img src={feature.image} alt={feature.title} className="" />
                </div>

                {/* Content */}
                <div className="relative z-10 p-4 flex flex-col justify-between">
                  {/* Icon */}

                  {/* Text Content */}
                  <div className="flex-1 border  flex flex-col justify-end">
                    <motion.h3
                      className="text-xl font-bold text-white mb-2 leading-tight"
                      initial={{ opacity: 0, x: -20 }}
                      animate={
                        isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                      }
                      transition={{ delay: feature.delay + 0.4, duration: 0.6 }}
                    >
                      {feature.title}
                    </motion.h3>
                    <motion.p
                      className="text-[#BEAF75] text-sm leading-relaxed"
                      initial={{ opacity: 0, x: -20 }}
                      animate={
                        isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                      }
                      transition={{ delay: feature.delay + 0.5, duration: 0.6 }}
                    >
                      {feature.description}
                    </motion.p>
                  </div>

                  {/* Arrow Button */}
                  <motion.div
                    className="flex justify-end mt-4"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={
                      isInView
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0 }
                    }
                    transition={{
                      delay: feature.delay + 0.6,
                      duration: 0.4,
                      type: "spring",
                      bounce: 0.5,
                    }}
                  >
                    <Link
                      to={"/services"}
                      className="w-12 h-12 bg-primary-blue rounded-full flex items-center justify-center group-hover:bg-primary-blue transition-colors duration-300 cursor-pointer"
                    >
                      <ArrowUpRight className="w-5 h-5 text-white group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
                    </Link>
                  </motion.div>
                </div>

                {/* Hover Glow Effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(249, 115, 22, 0.1) 0%, rgba(0, 0, 0, 0.1) 100%)",
                    boxShadow: "inset 0 0 20px rgba(249, 115, 22, 0.2)",
                  }}
                />

                {/* Animated Border */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-transparent"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(249, 115, 22, 0.3), transparent, rgba(249, 115, 22, 0.3)) padding-box",
                    WebkitMask:
                      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "exclude",
                  }}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: feature.delay + 0.8, duration: 0.5 }}
                />
              </div>

              {/* Floating Elements */}
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <Link to={"/contact"}>
            <motion.button
              className="bg-primary-blue text-white px-8 py-4 rounded-full cursor-pointer font-semibold hover:bg-primary-blue transition-all duration-300 flex items-center gap-3 mx-auto group"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Today
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
