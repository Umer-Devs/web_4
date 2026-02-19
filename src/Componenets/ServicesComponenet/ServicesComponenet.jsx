import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer"; // Import react-intersection-observer
import {
  bgjournals,
  service1,
  service2,
  service3,
  service4,
  service5,
  service6,
  service7,
  service8,
} from "../../assets";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    img: service1,
    title: "Expert Research Writing Support ",
    desc: "Receive professional assistance in academic writing, statistical analysis (SPSS/R), and journal-ready formatting.",
  },
  {
    img: service2,
    title: "Manuscript Editing   ",
    desc: "We refine your paper with technical editing, plagiarism checks, and compliance with international standards.",
  },
  {
    img: service3,
    title: "Smart Journal Matching System   ",
    desc: "Our experts identify ideal journals for your research and optimize your paper for higher acceptance rates.",
  },
  {
    img: service4,
    title: "End-to-End Publication Support ",
    desc: "Complete guidance from journal selection to final submission, including peer review response handling.",
  },
  {
    img: service5,
    title: "Author Support Services ",
    desc: "Every manuscript is screened for originality. Professional editing for clarity, grammar, and readability.",
  },
  {
    img: service6,
    title: "Indexing & Global Reach   ",
    desc: "Journals indexed in leading academic databases for maximum visibility. Every article receives a (DOI) for citation and referencing",
  },
  {
    img: service7,
    title: "Journal Publishing & Access ",
    desc: "Published in digital format for easy access worldwide. Making research accessible to all readers, without barriers.",
  },
  {
    img: service8,
    title: "Academic Recognition & Awards ",
    desc: "Recognition for outstanding research published in our journals. Official certificates issued for all published articles..",
  },
];

// Animation variants for the service cards
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

// Hover animation for the card
const hoverVariants = {
  hover: {
    scale: 1.05,
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

// Arrow button hover animation
const arrowVariants = {
  hover: {
    scale: 1.2,
    rotate: 45,
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

// Header animation variants
const headerVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const ServicesComponenet = () => {
  // Use useInView to detect when the section is in view
  const { ref, inView } = useInView({
    triggerOnce: true, // Animations play only once when section enters view
    threshold: 0.2, // Trigger when 20% of the section is visible
  });

  return (
    <section className="sm:px-4 mt-[4%]" ref={ref}>
      <section
        style={{ backgroundImage: `url(${bgjournals})` }}
        className="custom-padding py-10 bg-no-repeat bg-cover bg-center rounded-lg"
      >
        <div>
          <motion.p
            className="text-primary-blue font-semibold uppercase tracking-wider"
            variants={headerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"} // Animate only when in view
          >
            Our Services
          </motion.p>
          <motion.h1
            className="font-bold text-white mb-12"
            variants={headerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"} // Animate only when in view
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Comprehensive{" "}
            <span className="text-primary-blue">Publishing Solutions</span>
          </motion.h1>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="flex flex-col justify-end items-end"
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"} // Animate only when in view
              custom={index}
              whileHover="hover"
            >
              <motion.img
                src={service.img}
                alt={service.title}
                className="w-full rounded-lg"
                variants={hoverVariants}
              />
              <motion.div
                className="bg-white w-[96%] h-40 lg:h-70 2xl:h-70 overflow-auto -mt-8 grid xl:grid-cols-5 rounded-l-xl p-3 rounded-br-lg rounded-r-0"
                variants={hoverVariants}
              >
                <div className="col-span-4 flex flex-col">
                  <h3 className="text-xl md:text-2xl font-bold text-primary-blue mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm md:text-base">{service.desc}</p>
                </div>
                <motion.div
                  className="flex justify-center cursor-pointer items-end"
                  whileHover="hover"
                >
                  <motion.div
                    className="w-10 h-10 rounded-xl bg-primary-blue flex items-center justify-center"
                    variants={arrowVariants}
                  >
                    <ArrowUpRight size={30} className="text-white" />
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
          <div></div>
        </div>
      </section>
    </section>
  );
};

export default ServicesComponenet;
