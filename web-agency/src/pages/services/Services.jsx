import "./Service.css";
import service from "./ServiceData";
import ServiceCard from "./ServiceCard";

function Services() {
  return (
    <section className="services">

      <div className="container">

        <div className="section-title">

          <span>OUR SERVICES</span>

          <h2>
            Solutions We Offer
          </h2>

          <p>
            We build scalable digital products that help businesses
            grow online.
          </p>

        </div>

        <div className="services-grid">

          {service.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;