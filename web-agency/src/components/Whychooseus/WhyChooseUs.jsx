import "./WhyChooseUs.css";
import whyChooseData from "./WhyChooseUsData";

function WhyChooseUs() {
  return (
    <section className="why">
      <div className="container">

        <div className="why-title">

          <span>WHY CHOOSE US</span>

          <h2>
            We Build Websites That Deliver Results
          </h2>

          <p>
            Our focus is not just building websites,
            but creating digital experiences that help
            your business grow.
          </p>

        </div>

        <div className="why-grid">

          {whyChooseData.map((item) => {

            const Icon = item.icon;

            return (

              <div className="why-card" key={item.id}>

                <div className="why-icon">
                  <Icon />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>

            );

          })}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;