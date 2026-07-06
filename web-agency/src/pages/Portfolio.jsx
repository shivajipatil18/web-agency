import "./Portfolio.css";
import {
  FaGlobe,
  FaMobileAlt,
  FaShoppingCart,
  FaChartLine,
  FaBrush,
  FaServer,
} from "react-icons/fa";

const projects = [
  {
    id: 1,
    icon: FaGlobe,
    title: "Corporate Website",
    description: "Modern site for a growing business with responsive layout and lead capture.",
    category: "Web Design",
  },
  {
    id: 2,
    icon: FaMobileAlt,
    title: "Mobile App Landing Page",
    description: "Eye-catching landing page designed to convert app downloads and newsletter signups.",
    category: "UI/UX",
  },
  {
    id: 3,
    icon: FaShoppingCart,
    title: "E-Commerce Store",
    description: "Fast, secure online store with payment integration and product showcase.",
    category: "E-Commerce",
  },
  {
    id: 4,
    icon: FaChartLine,
    title: "Analytics Dashboard",
    description: "Interactive dashboard for business metrics, charts, and customer insights.",
    category: "Data Visualization",
  },
  {
    id: 5,
    icon: FaBrush,
    title: "Brand Refresh",
    description: "Updated brand identity including typography, color, and website visuals.",
    category: "Branding",
  },
  {
    id: 6,
    icon: FaServer,
    title: "Web Platform Build",
    description: "Custom web platform built with scalable architecture and modern APIs.",
    category: "Development",
  },
];

const Portfolio = () => {
  return (
    <section className="portfolio-section">
      <div className="container">
        <div className="section-title">
          <span>OUR PORTFOLIO</span>
          <h2>Projects That Showcase Our Creative & Technical Expertise</h2>
          <p>
            A selection of web projects designed for performance, usability, and strong visual impact.
          </p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <div className="portfolio-card" key={project.id}>
                <div className="portfolio-icon">
                  <Icon />
                </div>
                <span className="portfolio-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;