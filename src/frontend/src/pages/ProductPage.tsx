import { Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import Header from "../components/Header";

type ProductKey = "coconut" | "lemon" | "honey" | "ginger";

interface ProductPageProps {
  product: ProductKey;
}

const productData: Record<
  ProductKey,
  {
    name: string;
    tagline: string;
    varieties: { name: string; image: string }[];
    procureFrom: string[];
    benefits: string[];
  }
> = {
  coconut: {
    name: "Coconut",
    tagline: "Tropical freshness from certified farms",
    varieties: [
      {
        name: "Green Coconut",
        image: "/assets/generated/coconut-green.dim_400x300.jpg",
      },
      {
        name: "Brown Coconut",
        image: "/assets/generated/coconut-brown.dim_400x300.jpg",
      },
      {
        name: "Coconut Oil",
        image: "/assets/generated/coconut-oil.dim_400x300.jpg",
      },
      {
        name: "Desiccated Coconut",
        image: "/assets/generated/coconut-desiccated.dim_400x300.jpg",
      },
    ],
    procureFrom: [
      "Sourced directly from certified coconut farms in Kerala and Tamil Nadu, India.",
      "Partnered with cooperative farming groups ensuring fair trade and sustainable harvesting practices.",
      "Strictly quality-tested at certified processing units before dispatch to maintain freshness and hygiene standards.",
    ],
    benefits: [
      "Rich in healthy medium-chain fatty acids (MCFAs) that support energy and metabolism.",
      "Excellent source of dietary fiber aiding digestion and gut health.",
      "Coconut water provides natural electrolytes for hydration.",
      "Coconut oil has antimicrobial properties and is ideal for cooking and skincare.",
      "Desiccated coconut is a versatile baking ingredient packed with nutrients.",
    ],
  },
  lemon: {
    name: "Lemon",
    tagline: "Zesty citrus straight from the grove",
    varieties: [
      {
        name: "Eureka Lemon",
        image: "/assets/generated/lemon-eureka.dim_400x300.jpg",
      },
      {
        name: "Meyer Lemon",
        image: "/assets/generated/lemon-meyer.dim_400x300.jpg",
      },
      {
        name: "Lemon Juice",
        image: "/assets/generated/lemon-juice.dim_400x300.jpg",
      },
      {
        name: "Dried Lemon",
        image: "/assets/generated/lemon-dried.dim_400x300.jpg",
      },
    ],
    procureFrom: [
      "Procured from sun-drenched citrus orchards in Andhra Pradesh and Maharashtra, India.",
      "Harvested at peak ripeness to ensure maximum vitamin C content and flavor.",
      "Cold-pressed lemon juice and dried lemon slices processed in food-grade certified facilities.",
    ],
    benefits: [
      "Exceptionally high in Vitamin C, boosting immune function and skin health.",
      "Natural alkalizing agent that helps maintain balanced body pH levels.",
      "Rich in flavonoids with strong antioxidant and anti-inflammatory properties.",
      "Aids in digestion and helps manage weight when consumed regularly.",
      "Lemon juice is a natural preservative and flavor enhancer in cooking.",
    ],
  },
  honey: {
    name: "Honey",
    tagline: "Pure golden nectar from pristine hives",
    varieties: [
      {
        name: "Wildflower Honey",
        image: "/assets/generated/honey-wildflower.dim_400x300.jpg",
      },
      {
        name: "Manuka Honey",
        image: "/assets/generated/honey-manuka.dim_400x300.jpg",
      },
      {
        name: "Honeycomb",
        image: "/assets/generated/honey-comb.dim_400x300.jpg",
      },
      {
        name: "Acacia Honey",
        image: "/assets/generated/honey-acacia.dim_400x300.jpg",
      },
    ],
    procureFrom: [
      "Sourced from certified apiaries in the Himalayan foothills and Nilgiri mountains.",
      "Harvested using ethical, bee-friendly methods without chemicals or antibiotics.",
      "Tested for purity, moisture content, and microbial safety before packaging.",
    ],
    benefits: [
      "Natural antibacterial properties making it effective for wound healing and sore throats.",
      "Rich in antioxidants that protect the body from cellular damage.",
      "Manuka honey has unique medicinal properties with high antimicrobial activity.",
      "A natural energy booster and healthier alternative to refined sugar.",
      "Promotes better sleep, soothes coughs, and supports digestive health.",
    ],
  },
  ginger: {
    name: "Ginger",
    tagline: "Fiery warmth rooted in tradition",
    varieties: [
      {
        name: "Young Ginger",
        image: "/assets/generated/ginger-young.dim_400x300.jpg",
      },
      {
        name: "Dried Ginger",
        image: "/assets/generated/ginger-dried.dim_400x300.jpg",
      },
      {
        name: "Ginger Oil",
        image: "/assets/generated/ginger-oil.dim_400x300.jpg",
      },
      {
        name: "Galangal",
        image: "/assets/generated/ginger-galangal.dim_400x300.jpg",
      },
    ],
    procureFrom: [
      "Sourced from fertile ginger-growing regions in Kerala, Karnataka, and Meghalaya.",
      "Grown using traditional organic farming methods without synthetic pesticides.",
      "Dried ginger and ginger oil processed in GMP-certified extraction facilities.",
    ],
    benefits: [
      "Powerful anti-inflammatory and antioxidant effects backed by scientific research.",
      "Highly effective against nausea, including morning sickness and chemotherapy-related nausea.",
      "Gingerol, the main bioactive compound, supports digestive health and relieves indigestion.",
      "May help lower blood sugar levels and improve heart disease risk factors.",
      "Ginger oil is used in aromatherapy for its warming, energizing properties.",
    ],
  },
};

export default function ProductPage({ product }: ProductPageProps) {
  const data = productData[product];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Back + Hero */}
        <section className="bg-white border-b border-border py-10">
          <div className="max-w-[1200px] mx-auto px-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-secondary hover:text-primary font-medium mb-6 transition-colors"
              data-ocid="product.link"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>

            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-sm font-semibold text-secondary uppercase tracking-widest mb-2"
              >
                {data.tagline}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-4xl md:text-6xl font-bold text-primary"
              >
                {data.name}
              </motion.h1>
            </div>
          </div>
        </section>

        {/* Varieties Grid */}
        <section className="py-14 px-6" data-ocid="varieties.section">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-primary mb-8 text-center">
              Varieties
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.varieties.map((v, i) => (
                <motion.div
                  key={v.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-card rounded-xl overflow-hidden shadow-card border border-border group"
                  data-ocid={`varieties.item.${i + 1}`}
                >
                  <div className="overflow-hidden aspect-[4/3]">
                    <img
                      src={v.image}
                      alt={v.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3 text-center">
                    <p className="font-semibold text-sm text-primary">
                      {v.name}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Procure From */}
        <section
          className="py-14 px-6 bg-white border-t border-border"
          data-ocid="procure.section"
        >
          <div className="max-w-[800px] mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-primary mb-8">
              Procure From
            </h2>
            <ol className="space-y-4">
              {data.procureFrom.map((point) => (
                <motion.li
                  key={point}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="flex gap-4 items-start"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-btn-green text-white flex items-center justify-center text-sm font-bold">
                    {data.procureFrom.indexOf(point) + 1}
                  </span>
                  <p className="text-foreground leading-relaxed pt-1">
                    {point}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-14 px-6" data-ocid="benefits.section">
          <div className="max-w-[800px] mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-primary mb-8">
              Benefits
            </h2>
            <ul className="space-y-3">
              {data.benefits.map((benefit) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  className="flex gap-3 items-start"
                >
                  <CheckCircle2
                    size={20}
                    className="text-btn-green flex-shrink-0 mt-0.5"
                  />
                  <p className="text-foreground leading-relaxed">{benefit}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
