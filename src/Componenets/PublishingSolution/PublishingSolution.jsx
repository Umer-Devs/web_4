import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FileText, Edit3, Target, Upload, ArrowRight } from "lucide-react";

const PublishingSolution = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const processSteps = [
    {
      id: 1,
      icon: FileText,
      title: "Manuscript Review",
      description:
        "We thoroughly assess your research paper for academic standards, identify improvements, and prepare it for journal submission.",
      delay: 0,
    },
    {
      id: 2,
      icon: Edit3,
      title: "Expert Editing",
      description:
        "Our editors enhance structure, grammar, and statistical accuracy  meet target journal requirements perfectly.",
      delay: 0.2,
    },
    {
      id: 3,
      icon: Target,
      title: "Journal Matching",
      description:
        "We identify the best high-impact journals for your research and format your paper according to their specific guidelines.",
      delay: 0.4,
    },
    {
      id: 4,
      icon: Upload,
      title: "Final Submission",
      description:
        "We handle the complete submission process, respond to reviewers, and support you until your paper is successfully published.",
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

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        type: "spring",
        bounce: 0.3,
      },
    },
  };

  return (
    <section ref={sectionRef} className="bg-black py-10  mt-[4%] ">
      <div className="custom-padding ">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-16"
          variants={headerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div>
            <motion.p
              className="text-primary-blue font-semibold uppercase tracking-wider text-sm mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              OUR PROCESS OVERVIEW
            </motion.p>
            <motion.h2
              className="text-4xl lg:text-5xl font-bold text-white leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Our Simplified Publishing Process
            </motion.h2>
          </div>
        </motion.div>

        {/* Process Steps Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 py-10 "
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {processSteps.map((step, index) => (
            <motion.div
              key={step.id}
              className="relative group cursor-pointer"
              variants={cardVariants}
              custom={index}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Card Container */}
              <div className="relative h-80 p-6 rounded-2xl border border-gray-700   backdrop-blur-sm group-hover:border-primary-blue transition-all duration-300 overflow-hidden">
                {/* Background Pattern */}

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col">
                  {/* Icon */}
                  <motion.div
                    className="w-16 h-16 bg-primary-blue rounded-full flex items-center justify-center mb-6 shadow-lg group-hover:shadow-orange-500/25 transition-shadow duration-300"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={
                      isInView
                        ? {
                            scale: 1,
                            rotate: 0,
                            transition: {
                              delay: step.delay + 0.4,
                              duration: 0.6,
                              type: "spring",
                              bounce: 0.5,
                            },
                          }
                        : { scale: 0, rotate: -180 }
                    }
                    whileHover={{
                      scale: 1.1,
                      rotate: 5,
                      transition: { duration: 0.2 },
                    }}
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Step Number & Title */}
                  <motion.div
                    className="mb-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={
                      isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                    }
                    transition={{ delay: step.delay + 0.5, duration: 0.6 }}
                  >
                    <h3 className="text-xl font-bold text-white leading-tight">
                      {step.id}. {step.title}
                    </h3>
                  </motion.div>

                  {/* Description */}
                  <motion.p
                    className="text-gray-300 text-sm leading-relaxed flex-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                    }
                    transition={{ delay: step.delay + 0.6, duration: 0.6 }}
                  >
                    {step.description}
                  </motion.p>

                  {/* Step Indicator */}
                </div>

                {/* Hover Glow Effect */}
                <motion.div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Number Badge */}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile View More Button */}

        {/* Bottom Stats */}
      </div>
    </section>
  );
};

export default PublishingSolution;
