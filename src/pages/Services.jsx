import './Services.css';

const services = [
  {
    icon: '💻',
    title: 'Web Development',
    description:
      'Modern, responsive, and high-performance websites built to support your business goals.',
    number: '01',
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    description:
      'Beautiful and user-friendly interfaces designed to create meaningful digital experiences.',
    number: '02',
  },
  {
    icon: '📱',
    title: 'Digital Solutions',
    description:
      'Smart technology solutions that simplify processes and improve productivity.',
    number: '03',
  },
  {
    icon: '📈',
    title: 'Business Growth',
    description:
      'Strategic digital support to help businesses expand their reach and achieve more.',
    number: '04',
  },
];

function Services() {
  return (
    <main className="content-page">
      <section className="page-heading">
        <span>WHAT WE OFFER</span>
        <h1>Our Services</h1>
        <p>
          Innovative solutions designed to help you
          grow, connect, and succeed.
        </p>
      </section>

      <section className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <div className="service-top">
              <span className="service-icon">
                {service.icon}
              </span>
              <span className="service-number">
                {service.number}
              </span>
            </div>

            <h2>{service.title}</h2>
            <p>{service.description}</p>

            <span className="service-arrow">Explore service →</span>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Services;
