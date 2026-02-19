
import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Play, Pause, Award, Globe, TrendingUp, Users, CirclePlay } from 'lucide-react';
import { imageprocess, videobg } from '../../assets';

const MainVideo = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Counter animation hook
  const useCounter = (end, duration = 2000, start = 0) => {
    const [count, setCount] = useState(start);
    const [hasStarted, setHasStarted] = useState(false);

    useEffect(() => {
      if (isInView && !hasStarted) {
        setHasStarted(true);
        let startTime = null;
        const animate = (timestamp) => {
          if (!startTime) startTime = timestamp;
          const progress = Math.min((timestamp - startTime) / duration, 1);
          
          // Easing function for smooth animation
          const easeOutQuart = 1 - Math.pow(1 - progress, 4);
          setCount(Math.floor(start + (end - start) * easeOutQuart));
          
          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };
        requestAnimationFrame(animate);
      }
    }, [isInView, end, duration, start, hasStarted]);

    return count;
  };

  const successRate = useCounter(99, 2000);
  const globalListings = useCounter(4500, 2500);
  const impactFactor = useCounter(390, 2000); // 3.90 * 100 for animation
  const careerSupport = useCounter(100, 1800);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const videoVariants = {
    hidden: { 
      opacity: 0, 
      x: -50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div 
      ref={ref}
      className=" bg-no-repeat bg-center bg-cover grid md:grid-cols-2 w-full py-10  relative gap-10 p-12 "
      style={{ backgroundImage: `url(${videobg})` }}
    >
      
  

      {/* video section  */}
      <div className='bg-gray-300 rounded-md flex py-20 justify-center items-center '>
     <div className=''>
     <CirclePlay size={80} />
     </div>
      </div>
        
        
      

        {/* Statistics Section */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          
          {/* Success Rate */}
          <motion.div 
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <motion.div 
                  className="text-3xl lg:text-4xl font-bold text-white"
                  key={successRate}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {successRate}%
                </motion.div>
                <div className="text-white/80 text-sm">Publication<br />Success Rate</div>
              </div>
            </div>
          </motion.div>

          {/* Global Listings */}
          <motion.div 
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <motion.div 
                  className="text-3xl lg:text-4xl font-bold text-white"
                  key={globalListings}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {globalListings.toLocaleString()}+
                </motion.div>
                <div className="text-white/80 text-sm">Global Index<br />Listings</div>
              </div>
            </div>
          </motion.div>

          {/* Impact Factor */}
          <motion.div 
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <motion.div 
                  className="text-3xl lg:text-4xl font-bold text-white"
                  key={impactFactor}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {(impactFactor / 100).toFixed(2)}
                </motion.div>
                <div className="text-white/80 text-sm">Average Impact<br />Factor Score</div>
              </div>
            </div>
          </motion.div>

          {/* Career Support */}
          <motion.div 
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <motion.div 
                  className="text-3xl lg:text-4xl font-bold text-white"
                  key={careerSupport}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {careerSupport}%
                </motion.div>
                <div className="text-white/80 text-sm">Career<br />Advancement<br />Support</div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      

     
    </div>
  );
};

export default MainVideo;