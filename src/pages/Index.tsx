import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import heroBg1 from "@/assets/hero-bg-1.png";
import collectionLounge from "@/assets/collection-lounge.png";
import collectionStudio from "@/assets/collection-studio.png";
import collectionDining from "@/assets/collection-dining.png";
import testimonialAmelia from "@/assets/testimonial-amelia.jpg";
import testimonialDaniel from "@/assets/testimonial-daniel.jpg";
import testimonialLina from "@/assets/testimonial-lina.jpg";
import testimonialMarcus from "@/assets/testimonial-marcus.jpg";

const collections = [
  { name: "Lounge Collection", image: collectionLounge, path: "/collections/lounge" },
  { name: "Studio Collection", image: collectionStudio, path: "/collections/studio" },
  { name: "Dining Collection", image: collectionDining, path: "/collections/dining" },
];

const testimonials = [
  {
    quote: "Every piece feels intentional — minimal yet full of warmth. Nuvra has completely changed the atmosphere of my living room.",
    name: "Amelia R.",
    role: "Interior Stylist, Copenhagen",
    image: testimonialAmelia,
  },
  {
    quote: "Every piece feels intentional — minimal yet full of warmth. Nuvra has completely changed the atmosphere of my living room.",
    name: "Daniel K.",
    role: "Architect, Toronto",
    image: testimonialDaniel,
  },
  {
    quote: "The craftsmanship is incredible. You can see and feel the quality the moment it arrives.",
    name: "Lina M.",
    role: "Creative Director, Paris",
    image: testimonialLina,
  },
  {
    quote: "It's rare to find furniture that looks this refined and still feels so natural. Perfect balance.",
    name: "Marcus T.",
    role: "Product Designer, London",
    image: testimonialMarcus,
  },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroBg1}
            alt="Modern minimalist living room with beige sofa"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/20" />
        </div>
        
        <div className="relative container-nuvra h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <h1 className="heading-hero text-primary-foreground animate-fade-up">
              Crafted for calm,<br />modern living.
            </h1>
          </div>
          
          <div className="absolute bottom-24 right-6 md:right-12 lg:right-24 text-right text-primary-foreground">
            <p className="text-lg md:text-xl mb-4 opacity-90">Modern pieces designed for thoughtful spaces.</p>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-sm border border-primary-foreground/50 px-6 py-3 hover:bg-primary-foreground hover:text-foreground transition-all duration-300"
            >
              [ Explore Collections ]
            </Link>
          </div>
          
          <div className="absolute bottom-24 left-6 md:left-12 lg:left-24 text-primary-foreground">
            <a href="mailto:contact@nuvra.com" className="block text-sm opacity-80 hover:opacity-100 transition-opacity">
              contact@nuvra.com
            </a>
            <a href="tel:359-666-3028" className="block text-sm opacity-80 hover:opacity-100 transition-opacity mt-2">
              359-666-3028
            </a>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container-nuvra text-center max-w-4xl">
          <p className="text-body text-lg md:text-xl leading-relaxed">
            In a world of noise, we create calm.
          </p>
          <p className="text-body text-lg md:text-xl leading-relaxed mt-4">
            Furniture shaped by quiet forms, natural materials, and honest craftsmanship.
          </p>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-24 md:py-32">
        <div className="container-nuvra">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="heading-section">Collections</h2>
            </div>
            <span className="text-muted-foreground">(03)</span>
          </div>
          <p className="text-body max-w-xl mb-12">
            Discover our range of crafted pieces for every space.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {collections.map((collection) => (
              <Link
                key={collection.name}
                to={collection.path}
                className="group image-zoom"
              >
                <div className="aspect-collection overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-xl mt-4 group-hover:text-muted-foreground transition-colors">
                  {collection.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container-nuvra">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-serif text-lg md:text-xl italic leading-relaxed mb-4">
                    "{testimonial.quote}"
                  </p>
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32">
        <div className="container-nuvra text-center">
          <h2 className="heading-section mb-6">Let's create something beautiful</h2>
          <p className="text-body max-w-xl mx-auto mb-8">
            Have a project in mind? We'd love to hear from you.
          </p>
          <Link to="/support" className="btn-solid">
            Get in Touch
          </Link>
        </div>
      </section>
    </Layout>
  );
}
