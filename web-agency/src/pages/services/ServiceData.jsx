import {
  FaLaptopCode,
  FaReact,
  FaShoppingCart,
  FaMobileAlt,
  FaCloud,
  FaSearch,
} from "react-icons/fa";

const service = [
  {
    id: 1,
    icon: FaLaptopCode,
    title: "Website Development",
    description:
      "Modern responsive websites using the latest technologies.",
    features: [
      "Responsive Design",
      "SEO Friendly",
      "Fast Performance",
    ],
  },
  {
    id: 2,
    icon: FaReact,
    title: "React Development",
    description:
      "Single Page Applications using React and Redux.",
    features: [
      "React",
      "Redux",
      "REST API",
    ],
  },
  {
    id: 3,
    icon: FaShoppingCart,
    title: "E-Commerce",
    description:
      "Online shopping platforms with secure payment integration.",
    features: [
      "Shopping Cart",
      "Payment Gateway",
      "Admin Panel",
    ],
  },
  {
    id: 4,
    icon: FaMobileAlt,
    title: "UI / UX Design",
    description:
      "Clean and user-friendly interfaces focused on conversion.",
    features: [
      "Figma",
      "Responsive",
      "Modern Design",
    ],
  },
  {
    id: 5,
    icon: FaCloud,
    title: "Cloud Deployment",
    description:
      "Deploy applications on AWS, Vercel and Netlify.",
    features: [
      "AWS",
      "Vercel",
      "CI/CD",
    ],
  },
  {
    id: 6,
    icon: FaSearch,
    title: "SEO Optimization",
    description:
      "Improve website ranking and organic traffic.",
    features: [
      "On Page SEO",
      "Performance",
      "Google Ranking",
    ],
  },
];

export default service;