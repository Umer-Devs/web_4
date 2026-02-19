import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Users, Award, Briefcase, MessageCircle, Globe, Clock } from 'lucide-react';
import axios from 'axios';
import { toast, Toaster } from 'react-hot-toast'; // optional: for beautiful notifications

const AnimatedCounter = ({ target, suffix = '', duration = 2.5 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: duration * 1000, bounce: 0.25 });
  const [displayValue, setDisplayValue] = useState(0);

  const scale = useTransform(springValue, [0, target], [0.8, 1]);
  const opacity = useTransform(springValue, [0, target * 0.1, target], [0.5, 0.8, 1]);

  useEffect(() => {
    if (isInView) motionValue.set(target);
  }, [isInView, motionValue, target]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(Math.round(latest));
    });
    return unsubscribe;
  }, [springValue]);

  return (
    <motion.span ref={ref} style={{ scale, opacity }} className="font-bold text-3xl md:text-4xl text-white inline-block">
      {displayValue}{suffix}
    </motion.span>
  );
};

// Counter Item Component (same as before)
const CounterItem = ({ icon: Icon, value, suffix, label, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      whileHover={{ y: -5 }}
      className="flex items-center gap-4 text-white cursor-pointer group mt-[4%]"
    >
      <motion.div
        initial={{ rotate: -180, scale: 0 }}
        animate={isInView ? { rotate: 0, scale: 1 } : {}}
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="bg-primary-blue rounded-full p-3 flex-shrink-0 shadow-lg group-hover:shadow-orange-500/25"
      >
        <Icon className="w-6 h-6 text-white" />
      </motion.div>
      <div className="flex flex-col">
        <div className="flex items-baseline gap-1">
          <AnimatedCounter target={value} suffix={suffix} />
        </div>
        <p className="text-[#E5972A] text-sm font-medium group-hover:text-gray-200 transition-colors">
          {label}
        </p>
      </div>
    </motion.div>
  );
};

const CounterComponent = () => {
  const containerRef = useRef(null);
  const isContainerInView = useInView(containerRef, { once: true, margin: "-100px" });

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Replace this URL with your actual backend endpoint
      const response = await axios.post('https://eliteresearchjournals.com/php/send_email_dynamic.php', formData);

      toast.success('Message sent successfully! We will contact you soon.');
      
      // Reset form
      setFormData({ name: '', phone: '', email: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const counters = [
    { icon: Users, value: 200, suffix: '+', label: 'Team Members', delay: 0 },
    { icon: Award, value: 20, suffix: '+', label: 'Winning Awards', delay: 0.15 },
    { icon: Briefcase, value: 10, suffix: 'k+', label: 'Completed Projects', delay: 0.3 },
    { icon: MessageCircle, value: 900, suffix: '+', label: 'Client Reviews', delay: 0.45 },
    { icon: Globe, value: 10, suffix: 'k+', label: 'Happy Clients', delay: 0.6 },        // New
    { icon: Clock, value: 5, suffix: '+', label: 'Years Experience', delay: 0.75 },     // New
  ];

  return (
    <>
      <Toaster position="top-right" />
      <div className="bg-black px-4 py-20 relative overflow-hidden">
        {/* Background blur effects */}
        <motion.div className="absolute top-10 left-10 w-32 h-32 bg-primary-blue rounded-full blur-3xl opacity-5" />
        <motion.div className="absolute bottom-10 right-10 w-48 h-48 bg-primary-blue rounded-full blur-3xl opacity-3" />

        <div className="custom-padding grid md:grid-cols-2 gap-12 relative z-10">
          {/* Counters */}
          <motion.div
            ref={containerRef}
            className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12  "
          >
            {counters.map((counter, index) => (
              <CounterItem
                key={index}
                icon={counter.icon}
                value={counter.value}
                suffix={counter.suffix}
                label={counter.label}
                delay={counter.delay}
              />
            ))}
          </motion.div>

          {/* Contact Form */}
          <div className='rounded-lg md:-mt-12'>
            <form onSubmit={handleSubmit} className="space-y-6 bg-[#1A1A1A] max-w-xl mx-auto w-full p-8 rounded-lg border-2 border-[#E5972A]/20 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#E5972A]/10 rounded-bl-full"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-[#E5972A]/5 rounded-tr-full"></div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-1">Get In Touch</h3>
                <div className="h-1 w-16 bg-[#E5972A] rounded-full"></div>
              </div>

              <div className='grid grid-cols-2 gap-6'>
                <div>
                  <label className="block text-sm font-semibold text-[#E5972A] mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border-2 border-transparent focus:border-[#E5972A] outline-none transition-all text-white placeholder-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#E5972A] mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Your Number"
                    className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border-2 border-transparent focus:border-[#E5972A] outline-none transition-all text-white placeholder-gray-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#E5972A] mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border-2 border-transparent focus:border-[#E5972A] outline-none transition-all text-white placeholder-gray-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#E5972A] mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Your Message"
                  className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border-2 border-transparent focus:border-[#E5972A] outline-none transition-all text-white placeholder-gray-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-[#E5972A] text-white font-bold py-4 rounded-lg hover:bg-[#D68820] transform hover:scale-[1.02] transition-all duration-300 shadow-lg text-lg flex items-center justify-center gap-3 ${loading ? 'opacity-80 cursor-not-allowed' : ''}`}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CounterComponent;