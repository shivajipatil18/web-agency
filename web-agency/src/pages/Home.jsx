import Hero from '../components/Hero/Hero';
import Services from "./services/Services";
import WhyChooseUs from '../components/Whychooseus/WhyChooseUs';
function Home() {
  return (
    <div style={{ paddingTop: "100px" }}>
      <Hero />
      <Services />
      <WhyChooseUs />
    </div>
  );
}

export default Home;