import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Twitter } from "lucide-react";

const footerLinks = {
  pages: [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Collections", path: "/collections" },
    { name: "Shop", path: "/shop" },
    { name: "Support", path: "/support" },
    { name: "Blog", path: "/blog" },
  ],
  collections: [
    { name: "Lounge Collection", path: "/collections/lounge" },
    { name: "Studio Collection", path: "/collections/studio" },
    { name: "Dining Collection", path: "/collections/dining" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container-nuvra py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-serif text-2xl font-medium">
              HommySolution
            </Link>
            <p className="mt-4 text-sm opacity-70 leading-relaxed">
              Crafted for calm, modern living. Modern pieces designed for thoughtful spaces.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 hover:opacity-70 transition-opacity" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 hover:opacity-70 transition-opacity" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 hover:opacity-70 transition-opacity" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 hover:opacity-70 transition-opacity" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-6">Pages</h4>
            <ul className="space-y-3">
              {footerLinks.pages.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-6">Collections</h4>
            <ul className="space-y-3">
              {footerLinks.collections.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:contact@hommysolution.com" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  contact@hommysolution.com
                </a>
              </li>
              <li>
                <a href="tel:359-666-3028" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  359-666-3028
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-50">© 2024 HommySolution. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm opacity-50 hover:opacity-100 transition-opacity">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm opacity-50 hover:opacity-100 transition-opacity">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
