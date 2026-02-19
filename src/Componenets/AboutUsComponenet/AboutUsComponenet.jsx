import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, PhoneOutgoing } from 'lucide-react';
import { aboutBanner, AboutOne } from '../../assets';
import { Link } from 'react-router-dom';

const AboutUsComponent = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    const imageVariants = {
        hidden: { opacity: 0, scale: 0.8, x: -50 },
        visible: {
            opacity: 1,
            scale: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 40, scale: 0.95 },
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

    // New floating animation for the 24/7 badge
    const floatVariants = {
        float: {
            y: [-5, 5],
            transition: {
                y: {
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut"
                }
            }
        }
    };

    return (
        <section ref={sectionRef} className='bg-black py-16 custom-padding mt-[5%]'>
            <motion.div
                className='grid lg:grid-cols-2 gap-12 lg:gap-16 items-center'
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
            >
                {/* Right Side - Content */}
                <motion.div
                    className='space-y-8'
                    variants={itemVariants}
                >
                    {/* Header */}
                    <motion.div variants={itemVariants}>
                        <motion.p
                            className='text-primary-blue font-semibold uppercase tracking-wider text-sm mb-4'
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                        >
                            ABOUT US
                        </motion.p>
                        <motion.h1
                            className='font-bold text-white leading-tight'
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                        >
                            Trusted Research
                            <span className='text-primary-blue'> Publishing Partner</span>
                        </motion.h1>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                        className='text-[#BEAF75] text-lg leading-relaxed'
                        variants={itemVariants}
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                    >
                        We ensure that our endeavors are targeted to serve the research community by
                        providing them adept resources, guaranteeing publications, promptness, and
                        stringent quality control.
                    </motion.p>

                    {/* Feature Cards */}
                    <motion.div
                        className='grid md:grid-cols-2 gap-6'
                        variants={containerVariants}
                    >
                        <motion.div
                            className='p-6 rounded-xl border border-gray-700    backdrop-blur-sm hover:border-primary-blue/50 transition-all duration-300'
                            variants={cardVariants}
                            initial={{ opacity: 0, x: -30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                            transition={{ delay: 0.6, duration: 0.6 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                        >
                            <h3 className='text-xl font-semibold text-primary-blue mb-3'>
                                Our Experience:
                            </h3>
                            <p className='text-[#BEAF75] leading-relaxed'>
                                For over two decades, Elite Research Journals has empowered scholars and
                                professionals to publish impactful research in globally recognized journals.
                            </p>
                        </motion.div>

                        <motion.div
                            className='p-6 rounded-xl border border-gray-700    backdrop-blur-sm hover:border-primary-blue/50 transition-all duration-300'
                            variants={cardVariants}
                            initial={{ opacity: 0, x: 30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                            transition={{ delay: 0.7, duration: 0.6 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                        >
                            <h3 className='text-xl font-semibold text-primary-blue mb-3'>
                                End to End Support:
                            </h3>
                            <p className='text-[#BEAF75] leading-relaxed'>
                                Our seasoned consultants provide end-to-end support ensuring compliance,
                                visibility, and academic advancement.
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Action Buttons */}
                    <motion.div
                        className='flex flex-col items-start sm:flex-row gap-4 pt-4'
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                    >
                       <Link to={'/about'}>
                        <motion.button
                            className='bg-transparent border  px-6 py-3 rounded-full border-primary-blue text-primary-blue transition-all duration-300 flex items-center gap-2 group'
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Read More
                            <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform duration-300' />
                        </motion.button></Link>

                        <div className='flex flex-col md:flex-row gap-3'>
                            <div className='w-12 h-12 bg-primary-blue flex items-center justify-center rounded-full text-white'>
                                <PhoneOutgoing />
                            </div>
                            <div className='text-[#BEAF75]'>
                                <p>Need help?</p>
                                <p className='font-semibold'>+44 7520 658779</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Left Side - Images */}
                <motion.div
                    className='relative flex sm:justify-center lg:justify-end'
                    variants={imageVariants}
                >
                    <img src={AboutOne} alt="About Us" />
                    <motion.div
                        className='rounded-lg bg-primary-blue h-64 hidden absolute -bottom-4  right-80 sm:right-50 lg:right-80 lg:flex flex-col items-center justify-center text-white px-6'
                        variants={floatVariants}
                        animate="float"
                    >
                        <h1 className='text-2xl font-bold'>24/7</h1>
                        <p className='text-center'>Personalized Guidance</p>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default AboutUsComponent;