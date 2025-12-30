import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import aboutHero from "@/assets/about-hero.png";
import testimonialAmelia from "@/assets/testimonial-amelia.jpg";
import testimonialDaniel from "@/assets/testimonial-daniel.jpg";
import testimonialLina from "@/assets/testimonial-lina.jpg";
import testimonialMarcus from "@/assets/testimonial-marcus.jpg";

const awards = [
  { year: "2025", title: "Interior Design Award", org: "Modern Design Review" },
  { year: "2024", title: "Best Furniture Collection", org: "Design Awards (IDA)" },
  { year: "2023", title: "Studio of the Year", org: "Design Anthology Awards" },
  { year: "2022", title: "Craftsmanship Recognition", org: "Living Design Council" },
  { year: "2021", title: "Minimal Design Award", org: "ArchDaily Design Honors" },
];

const craftsmanship = [
  {
    title: "Thoughtful Design",
    description: "Every piece begins with a purpose — to bring comfort, clarity, and balance.",
  },
  {
    title: "Honest Craftsmanship",
    description: "Made by skilled hands using natural materials and lasting quality.",
  },
  {
    title: "Enduring Simplicity",
    description: "We believe beauty lies in materials that age gracefully.",
  },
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

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 md:py-32">
        <div className="container-nuvra">
          <h1 className="heading-page mb-8">The Studio</h1>
          <p className="text-body max-w-2xl ml-auto text-right">
            Where design meets craftsmanship, and simplicity becomes timeless.
          </p>
        </div>
      </section>

      {/* Hero Image */}
      <section className="container-nuvra">
        <div className="aspect-video overflow-hidden">
          <img
            src={aboutHero}
            alt="Woodworking studio with craftsman tools"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 md:py-32">
        <div className="container-nuvra">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-serif text-2xl md:text-3xl leading-relaxed text-muted-foreground">
              Our work is shaped by simplicity, proportion, and respect for material. 
              Each design begins with natural textures and human touch.
            </p>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container-nuvra">
          <div className="space-y-8">
            {awards.map((award) => (
              <div key={award.year + award.title} className="flex items-start gap-8 border-b border-border pb-8">
                <span className="text-muted-foreground text-sm w-16">{award.year}</span>
                <div>
                  <h3 className="font-serif text-xl">{award.title}</h3>
                  <p className="text-sm text-muted-foreground">{award.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="py-24 md:py-32">
        <div className="container-nuvra">
          <h2 className="heading-section mb-16">Our Craftsmanship</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {craftsmanship.map((item) => (
              <div key={item.title}>
                <h3 className="font-serif text-xl mb-4">{item.title}</h3>
                <p className="text-body">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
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

      {/* CTA */}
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
