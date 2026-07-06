function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <div className="service-card">

      <div className="service-icon">
        <Icon />
      </div>

      <h3>{service.title}</h3>

      <p>{service.description}</p>

      <ul>
        {service.features.map((item, index) => (
          <li key={index}>✓ {item}</li>
        ))}
      </ul>

      <button>
        Learn More →
      </button>

    </div>
  );
}

export default ServiceCard;