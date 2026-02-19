import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { bgjournals, Book1, Book2, Book3, Book4, Book5, Book6, imgService } from '../../assets';
import { section } from 'framer-motion/client';

const BookSlider = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [hoveredBook, setHoveredBook] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const journals = [
    {
      id: 1,
      title: "nature",
      subtitle: "NEAR HORIZON",
      image: Book1,
      category: "Science"
    },
    {
      id: 2,
      title: "nature",
      subtitle: "DIVERSITY",
      image: Book2,
      category: "Research",
      featured: true
    },
    {
      id: 3,
      title: "nature",
      subtitle: "GROWN TOGETHER",
      image: Book3,
      category: "Biology"
    },
    {
      id: 4,
      title: "nature",
      subtitle: "150 YEARS OF NATURE",
      image: Book4,
      category: "Anniversary"
    },
    {
      id: 5,
      title: "nature",
      subtitle: "MOLECULAR BIOLOGY",
      image: Book5,
      category: "Biology"
    },
    {
      id: 6,
      title: "nature",
      subtitle: "QUANTUM PHYSICS",
      image: Book6,
      category: "Physics"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className='sm:px-4 '>
      <section ref={sectionRef} className="bg-black rounded-lg py-16 mt-[4%pu] px-4 bg-no-repeat bg-cover bg-center  custom-padding "
        style={{ backgroundImage: `url(${bgjournals})` }}>
        <div className="">
          {/* Header */}
          <motion.div
            className="flex  flex-col md:flex-row  py-10  items-center justify-between "
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div>
              <motion.p
                className="text-white  font-semibold uppercase tracking-wider text-sm mb-2"
                variants={itemVariants}
              >
                JOURNALS IN AFFILIATIONS
              </motion.p>
              <motion.h1
                className=" font-bold text-white  lg:leading-16"
                variants={itemVariants}
              >
                <span className='text-primary-blue'>Elite Research Journals </span> partners with top-tier journals.
              </motion.h1>
            </div>

            {/* Navigation Arrows */}
            <motion.div
              className="md:flex gap-3 hidden "
              variants={itemVariants}
            >
              <button className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center text-white bg-primary-blue hover:ttext-primary-blue transition-all duration-300">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="w-12 h-12 rounded-full bbg-primary-blue flex items-center justify-center text-white bg-primary-blue transition-all duration-300">
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>

          {/* Continuous Books Slider */}
          <motion.div
            className="relative h-96 overflow-hidden"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {/* First sliding track */}
            <motion.div
              className="flex gap-6 absolute top-0 left-0"
              animate={{
                x: isPaused ? undefined : [0, -2040] // Move left by total width
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear"
                }
              }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => {
                setIsPaused(false);
                setHoveredBook(null);
              }}
            >
              {/* First set */}
              {journals.map((journal, index) => (
                <BookCard
                  key={`first-${journal.id}`}
                  journal={journal}
                  index={index}
                  hoveredBook={hoveredBook}
                  setHoveredBook={setHoveredBook}
                  uniqueId={`first-${journal.id}`}
                />
              ))}
              {/* Second set for seamless loop */}
              {journals.map((journal, index) => (
                <BookCard
                  key={`second-${journal.id}`}
                  journal={journal}
                  index={index}
                  hoveredBook={hoveredBook}
                  setHoveredBook={setHoveredBook}
                  uniqueId={`second-${journal.id}`}
                />
              ))}
            </motion.div>
          </motion.div>


        </div>
      </section>
    </section>
  );
};

// Separate BookCard component for cleaner code
const BookCard = ({ journal, index, hoveredBook, setHoveredBook, uniqueId }) => {
  const isHovered = hoveredBook === uniqueId;

  return (
    <motion.div
      className="relative flex-shrink-0 cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseEnter={() => setHoveredBook(uniqueId)}
      whileHover={{ y: -10 }}
    >
      {/* Book Cover */}
      <div className={`relative transition-all duration-500 ease-out ${isHovered ? 'w-80 z-30' : 'w-64 z-10'
        } h-80 rounded-xl overflow-hidden shadow-2xl`}>
        <img
          src={journal.image}
          alt={journal.title}
          className="w-full h-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />



        {/* Featured Badge */}
        {journal.featured && (
          <motion.div
            className="absolute top-4 right-4 w-16 h-16 bbg-primary-blue rounded-xl flex flex-col items-center justify-center text-white text-xs font-bold shadow-lg"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, type: "spring", bounce: 0.4 }}
          >
            <span className="text-lg">★</span>
            <span>FEATURED</span>
          </motion.div>
        )}

        {/* Hover Glow Effect */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 rounded-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              boxShadow: '0 0 30px rgba(249, 115, 22, 0.4)'
            }}
          />
        )}
      </div>

      {/* Hover Info Box */}
      <motion.div
        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-6 w-80 bg-gray-900/95 backdrop-blur-sm border border-primary-blue/30 rounded-xl p-6 shadow-2xl z-40"
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={isHovered ? {
          opacity: 1,
          y: 0,
          scale: 1
        } : {
          opacity: 0,
          y: 20,
          scale: 0.9
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{ pointerEvents: isHovered ? 'auto' : 'none' }}
      >
        <div className="text-center">
          <h4 className=" text-white font-bold text-lg mb-2">
            Global Journal Affiliations
          </h4>
          <p className="text-gray-300 text-sm mb-4 leading-relaxed">
            We are your trusted research partner, based in establishing, mentoring, and
            publishing high-impact research to elevate your academic excellence.
          </p>
          <motion.button
            className="bbg-primary-blue text-white px-6 py-3 rounded-lg hover:bg-primary-blue transition-all duration-300 flex items-center gap-2 mx-auto group font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>
        </div>

        {/* Arrow pointer */}
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gray-900 border-l border-t border-primary-blue rotate-45"></div>
      </motion.div>
    </motion.div>
  );
};

export default BookSlider;