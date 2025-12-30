import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import blogSimpleForms from "@/assets/blog-simple-forms.png";
import blogBehindGrain from "@/assets/blog-behind-grain.png";
import blogDesigningCalm from "@/assets/blog-designing-calm.png";
import collectionStudio from "@/assets/collection-studio.png";

const blogPosts = [
  {
    title: "The Art of Simple Forms",
    excerpt: "How restraint in design creates timeless pieces.",
    image: blogSimpleForms,
    slug: "the-art-of-simple-forms",
  },
  {
    title: "Behind the Grain",
    excerpt: "Exploring the natural beauty of wood and its textures.",
    image: blogBehindGrain,
    slug: "behind-the-grain",
  },
  {
    title: "Designing for Calm",
    excerpt: "Why spaces that breathe lead to clearer minds and lasting comfort.",
    image: blogDesigningCalm,
    slug: "designing-for-calm",
  },
  {
    title: "The Process of Making",
    excerpt: "From sketch to creating furniture with purpose and care.",
    image: collectionStudio,
    slug: "the-process-of-making",
  },
];

export default function Blog() {
  return (
    <Layout>
      {/* Header */}
      <section className="py-16 md:py-24">
        <div className="container-nuvra">
          <h1 className="heading-page mb-8">Design Journal</h1>
          <p className="text-body max-w-2xl ml-auto text-right">
            Insights and inspirations from the world of modern furniture, design, and craftsmanship.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="pb-24 md:pb-32">
        <div className="container-nuvra">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6">
                  <h2 className="font-serif text-2xl group-hover:text-muted-foreground transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-body mt-2">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container-nuvra text-center">
          <h2 className="heading-section mb-6">Stay Inspired</h2>
          <p className="text-body max-w-xl mx-auto mb-8">
            Subscribe to our newsletter for the latest design insights and studio updates.
          </p>
          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 bg-background border border-border focus:border-foreground focus:outline-none transition-colors"
            />
            <button type="submit" className="btn-solid whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
}
