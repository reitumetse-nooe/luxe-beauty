import { useEffect } from 'react';
import ServiceCard from '../components/ServiceCard';

function Home() {
  useEffect(() => {
    document.title = "Luxe Beauty Studio | Glam & Hair Bar";
  }, []);

  const services = [
    {
      id: 1,
      title: "Virgin Hair Install & Styling",
      description:
        "HD lace frontal / closure customization, melt, and signature silk press styling.",
      price: "R 1,800",
      image: "/images/hair.jpg"
    },
    {
      id: 2,
      title: "Full Glam Makeup",
      description:
        "Soft or full glam transformation including premium mink lashes and skin prep.",
      price: "R 850",
      image: "/images/makeuppppp.jpg"
    },
    {
      id: 3,
      title: "Luxury Nail Extensions",
      description:
        "Custom acrylic or gel sculptured extensions with hand-painted nail art & bling.",
      price: "R 650",
      image: "/images/nailss.jpg"
    },
    {
      id: 4,
      title: "Volume Lash Extensions",
      description:
        "Full, fluffy Russian volume lash set tailored precisely to your eye shape.",
      price: "R 750",
      image: "/images/lash.jpg"
    }
  ];

  return (
    <main className="home-page">

      {/* Hero Section */}
      <section
        className="hero"
        style={{
          backgroundImage: "url('/images/hero.jpg')"
        }}
      >
        <div className="hero-overlay">
          <h1>Unmatched Luxury & Glam</h1>

          <p>
            Your premier destination for luxury hair installs, custom nails,
            lashes, and flawless makeup.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <h2>About Luxe Beauty Studio</h2>

        <p>
          Luxe Beauty Studio is an exclusive, high-end glam space designed
          for the modern baddie. We specialize in seamless raw virgin hair
          installs, red-carpet makeup applications, sculpted acrylic nail
          art, and weightless lash extensions. Step in and experience the
          ultimate royalty treatment.
        </p>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <h2>Our Exclusive Menu</h2>

        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              price={service.price}
              image={service.image}
            />
          ))}
        </div>
      </section>

    </main>
  );
}

export default Home;