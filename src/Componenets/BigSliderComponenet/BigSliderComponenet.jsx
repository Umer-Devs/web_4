import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { bgjournals, Book1, Book2, Book3, Book4, Book5, Book6, Book7, Book8, Book9, Book10, Book11, Book12 } from '../../assets';

const BigSliderComponenet = () => {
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

  const journals2 = [
    {
      id: 7,
      title: "science",
      subtitle: "COSMIC FRONTIERS",
      image: Book7,
      category: "Astronomy"
    },
    {
      id: 8,
      title: "science",
      subtitle: "GENETIC EVOLUTION",
      image: Book8,
      category: "Genetics",
      featured: true
    },
    {
      id: 9,
      title: "science",
      subtitle: "CLIMATE DYNAMICS",
      image: Book9,
      category: "Environmental Science"
    },
    {
      id: 10,
      title: "science",
      subtitle: "NEURAL NETWORKS",
      image: Book10,
      category: "Neuroscience"
    },
    {
      id: 11,
      title: "science",
      subtitle: "PARTICLE PHYSICS",
      image: Book11,
      category: "Physics"
    },
    {
      id: 12,
      title: "science",
      subtitle: "BIOTECHNOLOGY",
      image: Book12,
      category: "Biotech"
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

  // Multiple copies for seamless scrolling
  const createInfiniteArray = (arr, copies = 4) => {
    return Array(copies).fill(arr).flat();
  };

  const infiniteJournals = createInfiniteArray(journals);
  const infiniteJournals2 = createInfiniteArray(journals2);

  return (
    <section className='px-2 sm:px-4'>
      <section
        ref={sectionRef}
        className="bg-black rounded-lg py-8 sm:py-16 mt-[4%] px-2 sm:px-4 bg-no-repeat bg-cover bg-center custom-padding"
        style={{ backgroundImage: `url(${bgjournals})` }}
      >
        <div>
          {/* Header */}
          <motion.div
            className="flex flex-col md:flex-row py-6 sm:py-10 items-center justify-between"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className="text-center md:text-left mb-6 md:mb-0">
              <motion.p
                className="text-white font-semibold uppercase tracking-wider text-xs sm:text-sm mb-2"
                variants={itemVariants}
              >
                JOURNALS IN AFFILIATIONS
              </motion.p>
              <motion.h1
                className="font-bold text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl lg:leading-16"
                variants={itemVariants}
              >
                <span className='text-primary-blue'>Elite Research Journals </span> 
                <span className="block md:inline">partners with top-tier journals.</span>
              </motion.h1>
            </div>

            {/* Navigation Arrows */}
            <motion.div
              className="md:flex gap-3 hidden"
              variants={itemVariants}
            >
              <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-gray-600 flex items-center justify-center text-white bg-primary-blue hover:text-primary-blue transition-all duration-300">
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary-blue flex items-center justify-center text-white transition-all duration-300">
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </motion.div>
          </motion.div>

          {/* Continuous Books Slider */}
          <motion.div
            className="relative h-[500px] sm:h-[600px] lg:h-[720px] overflow-hidden"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {/* First sliding track (Right to Left) */}
            <motion.div
              className="flex gap-3 sm:gap-6 absolute top-0 left-0"
              animate={{
                x: isPaused ? undefined : [-100, -(100 + (journals.length * 280))]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 40,
                  ease: "linear"
                }
              }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => {
                setIsPaused(false);
                setHoveredBook(null);
              }}
              style={{ width: 'max-content' }}
            >
              {infiniteJournals.map((journal, index) => (
                <BookCard
                  key={`first-${journal.id}-${index}`}
                  journal={journal}
                  index={index}
                  hoveredBook={hoveredBook}
                  setHoveredBook={setHoveredBook}
                  uniqueId={`first-${journal.id}-${index}`}
                  isTopRow={true}
                />
              ))}
            </motion.div>

            {/* Second sliding track (Left to Right) */}
            <motion.div
              className="flex gap-3 sm:gap-6 absolute top-[250px] sm:top-[300px] lg:top-[360px] left-0"
              animate={{
                x: isPaused ? undefined : [-(journals2.length * 280), -100]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 40,
                  ease: "linear"
                }
              }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => {
                setIsPaused(false);
                setHoveredBook(null);
              }}
              style={{ width: 'max-content' }}
            >
              {infiniteJournals2.map((journal, index) => (
                <BookCard
                  key={`second-${journal.id}-${index}`}
                  journal={journal}
                  index={index}
                  hoveredBook={hoveredBook}
                  setHoveredBook={setHoveredBook}
                  uniqueId={`second-${journal.id}-${index}`}
                  isTopRow={false}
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
const BookCard = ({ journal, index, hoveredBook, setHoveredBook, uniqueId, isTopRow }) => {
  const isHovered = hoveredBook === uniqueId;

  return (
    <motion.div
      className="relative flex-shrink-0 cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: (index % 6) * 0.1, duration: 0.6 }}
      onMouseEnter={() => setHoveredBook(uniqueId)}
      onMouseLeave={() => setHoveredBook(null)}
      whileHover={{ y: -5 }}
    >
      {/* Book Cover */}
      <div
        className={`relative transition-all duration-500 ease-out w-48 sm:w-56 md:w-64 h-60 sm:h-72 md:h-80 rounded-xl overflow-hidden shadow-2xl group`}
      >
        <img
          src={journal.image}
          alt={journal.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Base Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Hover Overlay with Content */}
        <motion.div
          className="absolute inset-0 bg-white flex flex-col justify-center items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center">
            <motion.h3
              className="text-lg sm:text-xl font-bold mb-2 text-primary-blue"
              initial={{ y: 20, opacity: 0 }}
              animate={isHovered ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              {journal.subtitle}
            </motion.h3>
            
            <motion.div
              className="mb-3"
              initial={{ y: 20, opacity: 0 }}
              animate={isHovered ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ delay: 0.15, duration: 0.3 }}
            >
              <span className="inline-block bg-primary-blue/20 border border-primary-blue/30 rounded-full px-3 py-1 text-xs font-medium">
                {journal.category}
              </span>
            </motion.div>

            <motion.h4
              className="text-sm sm:text-base font-bold mb-3 text-black"
              initial={{ y: 20, opacity: 0 }}
              animate={isHovered ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
            >
              Global Journal Affiliations
            </motion.h4>
            
            <motion.p
              className="text-xs sm:text-sm text-gray-700 mb-4 leading-relaxed"
              initial={{ y: 20, opacity: 0 }}
              animate={isHovered ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ delay: 0.25, duration: 0.3 }}
            >
              Your trusted partner in publishing high-impact research for academic excellence
            </motion.p>
            
            <motion.button
              className="bg-primary-blue text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg hover:bg-primary-blue/80 transition-all duration-300 flex items-center gap-2 mx-auto group font-semibold text-xs sm:text-sm"
              initial={{ y: 20, opacity: 0 }}
              animate={isHovered ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
          </div>
        </motion.div>

        {/* Featured Badge */}
        {journal.featured && (
          <motion.div
            className="absolute top-2 right-2 sm:top-4 sm:right-4 w-12 h-12 sm:w-16 sm:h-16 bg-primary-blue rounded-xl flex flex-col items-center justify-center text-white text-xs font-bold shadow-lg z-10"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, type: "spring", bounce: 0.4 }}
          >
            <span className="text-sm sm:text-lg">★</span>
            <span className="text-[8px] sm:text-xs">FEATURED</span>
          </motion.div>
        )}

        {/* Book Title at Bottom (Always Visible) */}
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 z-10">
          <h3 className="text-white font-bold text-sm sm:text-base uppercase tracking-wide">
            {journal.title}
          </h3>
          <p className="text-gray-300 text-xs sm:text-sm">
            {journal.subtitle}
          </p>
        </div>

        {/* Hover Glow Effect */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 rounded-xl pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              boxShadow: '0 0 30px rgba(249, 115, 22, 0.4)'
            }}
          />
        )}
      </div>
    </motion.div>
  );
};

export default BigSliderComponenet;
