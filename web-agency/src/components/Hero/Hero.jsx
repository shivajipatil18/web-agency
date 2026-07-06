import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
} from "react-icons/si";

import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <motion.p
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-tag"
        >
          🚀 Trusted by Businesses Worldwide
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Build Modern Websites
          <br />
          That Grow
          <span> Your Business</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .5 }}
        >
          We build beautiful, responsive,
          SEO-friendly websites and scalable web
          applications using React.js and modern
          technologies.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .8 }}
        >
          <button className="btn-primary">
            Get Free Consultation
          </button>

          <button className="btn-secondary">
            View Portfolio
          </button>
        </motion.div>

        <div className="stats">

          <div>
            <h2>100+</h2>
            <p>Projects</p>
          </div>

          <div>
            <h2>50+</h2>
            <p>Clients</p>
          </div>

          <div>
            <h2>5+</h2>
            <p>Years</p>
          </div>

        </div>

      </div>

      <div className="hero-right">

        <div className="circle"></div>

        <div className="laptop">
          💻
        </div>

        <div className="icon react">
          <FaReact />
        </div>

        <div className="icon node">
          <FaNodeJs />
        </div>

        <div className="icon html">
          <FaHtml5 />
        </div>

        <div className="icon css">
          <FaCss3Alt />
        </div>

        <div className="icon js">
          <SiJavascript />
        </div>

        <div className="icon mongo">
          <SiMongodb />
        </div>

      </div>

    </section>
  );
}

export default Hero;