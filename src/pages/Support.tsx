import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { useToast } from "@/hooks/use-toast";
import blogSimpleForms from "@/assets/blog-simple-forms.png";

export default function Support() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      // Create mailto link for now - will be replaced with backend
      const mailtoLink = `mailto:shreya.g.2073@gmail.com?subject=Contact from ${encodeURIComponent(formData.fullName)}&body=${encodeURIComponent(
        `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
      )}`;
      
      window.location.href = mailtoLink;
      
      toast({
        title: "Successful",
        description: "We have received your message. We will connect with you shortly.",
      });

      setFormData({ fullName: "", email: "", phone: "", message: "" });
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Header */}
      <section className="py-16 md:py-24">
        <div className="container-nuvra">
          <h1 className="heading-page mb-8">We'd love to hear from you.</h1>
          <p className="text-body max-w-2xl ml-auto text-right">
            For enquiries, collaborations, or bespoke projects please reach out to our studio.
          </p>
        </div>
      </section>

      {/* Hero Image */}
      <section className="container-nuvra">
        <div className="aspect-video overflow-hidden">
          <img
            src={blogSimpleForms}
            alt="Office desk with laptop and notebook"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 md:py-32">
        <div className="container-nuvra">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="font-serif text-2xl md:text-3xl mb-8">Get in Touch</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">Email</h3>
                  <a 
                    href="mailto:contact@nuvra.com" 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    contact@nuvra.com
                  </a>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Phone</h3>
                  <a 
                    href="tel:+1359-666-3028" 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    +1 359-666-3028
                  </a>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Studio Hours</h3>
                  <p className="text-muted-foreground">
                    Monday – Friday: 9am – 6pm<br />
                    Saturday: 10am – 4pm<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium mb-2">
                    Full Name<span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    required
                    maxLength={100}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary border border-border focus:border-foreground focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address<span className="text-destructive">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    maxLength={255}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary border border-border focus:border-foreground focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    maxLength={20}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary border border-border focus:border-foreground focus:outline-none transition-colors"
                    placeholder="+1 234 567 890"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message<span className="text-destructive">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    maxLength={1000}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary border border-border focus:border-foreground focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-solid w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
