import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";

export default function NotFound() {
  return (
    <Layout>
      <section className="py-32 md:py-48">
        <div className="container-nuvra text-center">
          <p className="text-muted-foreground mb-4">You Seem Lost!</p>
          <h1 className="heading-hero mb-6">404</h1>
          <p className="font-serif text-2xl text-muted-foreground mb-12">Page not found!</p>
          <Link to="/" className="btn-solid">
            Back To Home
          </Link>
        </div>
      </section>
    </Layout>
  );
}
