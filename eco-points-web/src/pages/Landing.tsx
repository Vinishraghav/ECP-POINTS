import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Landing.module.scss';
import { FaLeaf, FaRecycle, FaTree, FaChartLine, FaArrowRight } from 'react-icons/fa';

const features = [
  {
    icon: <FaLeaf className={styles.featureIcon} />,
    title: 'Track Your Impact',
    description: 'Monitor your carbon footprint and see your positive environmental impact in real-time.'
  },
  {
    icon: <FaRecycle className={styles.featureIcon} />,
    title: 'Earn Rewards',
    description: 'Get points for sustainable actions and redeem them for exclusive rewards.'
  },
  {
    icon: <FaTree className={styles.featureIcon} />,
    title: 'Join a Community',
    description: 'Connect with like-minded individuals and organizations making a difference.'
  },
  {
    icon: <FaChartLine className={styles.featureIcon} />,
    title: 'Track Progress',
    description: 'Visualize your sustainability journey with detailed analytics and insights.'
  }
];

export default function Landing() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleGetStarted = () => {
    navigate('/signup');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className={styles.landingContainer}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <FaLeaf className={styles.logoIcon} />
          <span>EcoPoints</span>
        </div>
        <nav className={styles.nav}>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </nav>
        <div className={styles.authButtons}>
          <button 
            className={styles.loginButton}
            onClick={handleLogin}
          >
            Log In
          </button>
          <button 
            className={styles.signupButton}
            onClick={handleGetStarted}
          >
            Sign Up
          </button>
        </div>
      </header>

      <motion.main 
        className={styles.hero}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className={styles.heroContent}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h1>Earn Points for a Greener Planet</h1>
          <p>Join thousands of eco-conscious individuals making a difference through sustainable living. Track your impact, earn rewards, and help build a better future.</p>
          <div className={styles.ctaButtons}>
            <button 
              className={styles.primaryButton}
              onClick={handleGetStarted}
            >
              Get Started for Free
              <FaArrowRight className={styles.buttonIcon} />
            </button>
            <button 
              className={styles.secondaryButton}
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn More
            </button>
          </div>
        </motion.div>
        <motion.div 
          className={styles.heroImage}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className={styles.imagePlaceholder}></div>
        </motion.div>
      </motion.main>

      <section id="features" className={styles.features}>
        <div className={styles.sectionHeader}>
          <h2>Why Choose EcoPoints?</h2>
          <p>Our platform helps you make a real impact with easy-to-use tools and meaningful rewards.</p>
        </div>
        
        <motion.div 
          className={styles.featuresGrid}
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              className={styles.featureCard}
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
            >
              <div className={styles.featureIconContainer}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2>Ready to Make a Difference?</h2>
          <p>Join EcoPoints today and start earning rewards for your sustainable actions.</p>
          <div className={styles.ctaButtons}>
            <button 
              className={styles.primaryButton}
              onClick={handleGetStarted}
            >
              Get Started Now
              <FaArrowRight className={styles.buttonIcon} />
            </button>
            <button 
              className={styles.secondaryButton}
              onClick={handleLogin}
              aria-label="Sign in to existing account"
            >
              I already have an account
            </button>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerLogo}>
            <FaLeaf className={styles.logoIcon} />
            <span>EcoPoints</span>
          </div>
          <div className={styles.footerLinks}>
            <div className={styles.linkColumn}>
              <h4>Product</h4>
              <a href="#">Features</a>
              <a href="#">Pricing</a>
              <a href="#">Download</a>
            </div>
            <div className={styles.linkColumn}>
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
            </div>
            <div className={styles.linkColumn}>
              <h4>Resources</h4>
              <a href="#">Blog</a>
              <a href="#">Help Center</a>
              <a href="#">Tutorials</a>
            </div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} EcoPoints. All rights reserved.</p>
          <div className={styles.socialLinks}>
            <a href="#" aria-label="Twitter">
              <span>Twitter</span>
            </a>
            <a href="#" aria-label="Facebook">
              <span>Facebook</span>
            </a>
            <a href="#" aria-label="Instagram">
              <span>Instagram</span>
            </a>
            <a href="#" aria-label="LinkedIn">
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
