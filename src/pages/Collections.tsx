import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import collectionLounge from "@/assets/collection-lounge.png";
import collectionStudio from "@/assets/collection-studio.png";
import collectionDiningAlt from "@/assets/collection-dining-alt.png";
import blogSimpleForms from "@/assets/blog-simple-forms.png";

const collections = [
  { 
    name: "Lounge Collection", 
    image: collectionLounge, 
    path: "/collections/lounge",
    description: "Comfort designed for quiet moments and everyday living." 
  },
  { 
    name: "Studio Collection", 
    image: collectionStudio, 
    path: "/collections/studio",
    description: "Functional pieces for focused work and creative spaces."
  },
  { 
    name: "Dining Collection", 
    image: collectionDiningAlt, 
    path: "/collections/dining",
    description: "Gathering pieces that bring warmth to shared meals."
  },
];

export default function Collections() {
  return (
    <Layout>
      {/* Hero */}
      <section className="container-nuvra">
        <div className="aspect-video overflow-hidden">
          <img
            src={collectionLounge}
            alt="Modern minimalist sofa in warm toned living room"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Title */}
      <section className="py-16 md:py-24">
        <div className="container-nuvra">
          <h1 className="heading-page mb-8">
            Furniture collections<br />shaped by calm and craft.
          </h1>
          <p className="text-body max-w-2xl ml-auto text-right">
            Explore Nuvra's series of modern designs — each collection built around 
            material honesty, and timeless form.
          </p>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-12 md:py-16">
        <div className="container-nuvra">
          <div className="grid grid-cols-1 gap-16">
            {collections.map((collection) => (
              <Link
                key={collection.name}
                to={collection.path}
                className="group"
              >
                <div className="aspect-collection overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6 flex justify-between items-start">
                  <div>
                    <h2 className="font-serif text-2xl md:text-3xl group-hover:text-muted-foreground transition-colors">
                      {collection.name}
                    </h2>
                    <p className="text-body mt-2 max-w-md">{collection.description}</p>
                  </div>
                  <span className="text-muted-foreground">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Behind the Craft */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container-nuvra">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="aspect-square overflow-hidden">
              <img
                src={blogSimpleForms}
                alt="Craftsman working on furniture"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="heading-section mb-6">
                Behind every form, there's a hand that shapes it.
              </h2>
              <p className="text-body mb-8">
                Our collections are the result of careful consideration — of how we live, 
                how we rest, and how objects can bring meaning to everyday moments.
              </p>
              <Link to="/about" className="btn-outline-light">
                Learn About Our Studio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
