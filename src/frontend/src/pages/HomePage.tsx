import { useNavigate } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import Header from "../components/Header";

const products = [
  {
    name: "Coconut",
    route: "/coconut" as const,
    image: "/assets/generated/coconut-main.dim_600x400.jpg",
    desc: "Fresh tropical coconuts",
  },
  {
    name: "Lemon",
    route: "/lemon" as const,
    image: "/assets/generated/lemon-main.dim_600x400.jpg",
    desc: "Zesty citrus lemons",
  },
  {
    name: "Honey",
    route: "/honey" as const,
    image: "/assets/generated/honey-main.dim_600x400.jpg",
    desc: "Pure natural honey",
  },
  {
    name: "Ginger",
    route: "/ginger" as const,
    image: "/assets/generated/ginger-main.dim_600x400.jpg",
    desc: "Aromatic fresh ginger",
  },
];

const contactItems = [
  {
    icon: MapPin,
    label: "Address",
    value: "123 Green Valley, Agricultural Hub, India - 500001",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@goodtogrow.com",
  },
  {
    icon: Phone,
    label: "Mobile",
    value: "+91 98765 43210",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Green Valley Agricultural Hub, Southern India",
  },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="bg-white border-b border-border py-10 text-center">
          <div className="max-w-[1200px] mx-auto px-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-sm font-semibold text-secondary uppercase tracking-widest mb-2"
            >
              Farm Fresh · Premium Quality
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold text-primary leading-tight"
            >
              Nature&apos;s Best,{" "}
              <span className="text-btn-green">Delivered Fresh</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 text-muted-foreground text-base max-w-xl mx-auto"
            >
              Sourced directly from certified farms. Good To Grow brings you the
              finest agricultural products with uncompromising quality.
            </motion.p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 px-6" data-ocid="products.section">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-primary">
                Our Products
              </h2>
              <p className="text-muted-foreground mt-2">
                Click on a product to explore varieties and benefits
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product, i) => (
                <motion.div
                  key={product.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  onClick={() => navigate({ to: product.route })}
                  className="group cursor-pointer bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-border"
                  data-ocid={`products.item.${i + 1}`}
                >
                  <div className="overflow-hidden aspect-[4/3]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-lg text-primary">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {product.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section
          className="py-16 px-6 bg-white border-t border-border"
          data-ocid="contact.section"
        >
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-primary">
                Contact Us
              </h2>
              <p className="text-muted-foreground mt-2">
                Get in touch with us for orders and inquiries
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-muted rounded-xl p-6 flex flex-col items-center text-center gap-3 border border-border"
                  data-ocid="contact.card"
                >
                  <div className="w-12 h-12 rounded-full bg-btn-green/10 flex items-center justify-center">
                    <item.icon size={22} className="text-btn-green" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-primary">
                      {item.label}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1 leading-snug">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
