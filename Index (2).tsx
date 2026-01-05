import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArtworkCard } from "@/components/ArtworkCard";
import { ArrowRight, Sparkles, Shield, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal, StaggerContainer, StaggerItem, Float, AnimatedCounter } from "@/components/animations/ScrollReveal";

import heroArt from "@/assets/hero-art.jpg";
import artwork1 from "@/assets/artwork-1.jpg";
import artwork2 from "@/assets/artwork-2.jpg";
import artwork3 from "@/assets/artwork-3.jpg";
import artwork4 from "@/assets/artwork-4.jpg";
import artwork5 from "@/assets/artwork-5.jpg";
import artwork6 from "@/assets/artwork-6.jpg";

// Span patterns for bento grid variety
const spanPatterns = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1", 
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
];

const featuredArtworks = [
  { id: "1", title: "Ethereal Form", artist: "Marina Volkov", price: 4500, image: artwork1, category: "Sculpture", tier: "Elite" },
  { id: "2", title: "Crimson Dreams", artist: "James Chen", price: 3200, image: artwork2, category: "Portrait", tier: "Gallery" },
  { id: "3", title: "Geometric Harmony", artist: "Sofia Martinez", price: 2800, image: artwork3, category: "Abstract", tier: "Studio" },
  { id: "4", title: "Golden Horizon", artist: "Erik Lindberg", price: 5100, image: artwork4, category: "Landscape", tier: "Elite" },
  { id: "5", title: "Ink Flow", artist: "Yuki Tanaka", price: 1900, image: artwork5, category: "Ink Art", tier: "Free" },
  { id: "6", title: "Ocean Depths", artist: "Clara Dumont", price: 3700, image: artwork6, category: "Abstract", tier: "Gallery" },
];

const features = [
  {
    icon: Sparkles,
    title: "Curated Collection",
    description: "Every piece is hand-selected by our expert curators, ensuring only the finest contemporary art reaches our gallery.",
  },
  {
    icon: Shield,
    title: "Verified Artists",
    description: "All artists undergo thorough verification. Authenticity certificates included with every purchase.",
  },
  {
    icon: TrendingUp,
    title: "Fair Commissions",
    description: "Artists keep more of what they earn. Starting at just 15% commission with options as low as 5%.",
  },
];

const tierColors: Record<string, string> = {
  Free: "tier-badge-free",
  Studio: "tier-badge-studio",
  Gallery: "tier-badge-gallery",
  Elite: "tier-badge-elite",
};

export default function Index() {
  return (
    <div className="min-h-screen overflow-hidden">
      <Navbar />

      {/* Hero Section - Asymmetrical Apple-style layout */}
      <section className="relative min-h-screen flex items-center pt-48 pb-24">
        {/* Background floating elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Float delay={0} intensity="subtle">
            <div className="absolute top-32 left-10 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
          </Float>
          <Float delay={2} intensity="subtle">
            <div className="absolute bottom-40 right-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          </Float>
        </div>

        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left - Content (Asymmetrical positioning) */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="lg:col-span-6 lg:col-start-1 max-w-2xl"
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-block px-4 py-2 rounded-full bg-primary/10 text-sm font-medium text-primary mb-8"
              >
                ✨ Premium Art Marketplace
              </motion.span>

              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground leading-[0.95] mb-8">
                Where Emerging
                <br />
                <span className="italic text-primary">Artists Are Seen</span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-foreground/80 text-xl md:text-2xl leading-relaxed mb-12 max-w-lg"
              >
                Discover extraordinary contemporary art from visionary artists worldwide. 
                A curated marketplace where every piece tells a story.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex flex-wrap gap-5"
              >
                <Button variant="hero" size="xl" asChild className="group">
                  <Link to="/explore">
                    Explore Art
                    <motion.span
                      className="ml-2"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight size={22} />
                    </motion.span>
                  </Link>
                </Button>
                <Button variant="heroOutline" size="xl" asChild>
                  <Link to="/sell">Join as Artist</Link>
                </Button>
              </motion.div>

              {/* Stats - With animated counters */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="grid grid-cols-3 gap-10 mt-20 pt-10 border-t border-foreground/20"
              >
                <div>
                  <AnimatedCounter 
                    value={2500} 
                    suffix="+"
                    className="font-display text-4xl md:text-5xl font-bold text-foreground block"
                  />
                  <p className="text-foreground/60 text-sm mt-2">Artworks</p>
                </div>
                <div>
                  <AnimatedCounter 
                    value={850} 
                    suffix="+"
                    className="font-display text-4xl md:text-5xl font-bold text-foreground block"
                  />
                  <p className="text-foreground/60 text-sm mt-2">Artists</p>
                </div>
                <div>
                  <AnimatedCounter 
                    value={15000} 
                    suffix="+"
                    className="font-display text-4xl md:text-5xl font-bold text-foreground block"
                  />
                  <p className="text-foreground/60 text-sm mt-2">Collectors</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right - Featured Art (Floating, asymmetrical) */}
            <div className="lg:col-span-5 lg:col-start-8 relative">
              <Float intensity="normal">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 40 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                  className="bg-card rounded-3xl overflow-hidden shadow-xl"

                >
                  <img
                    src={heroArt}
                    alt="Featured artwork"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 text-xs font-semibold rounded-full tier-badge-elite text-white">
                        Elite Artist
                      </span>
                    </div>
                    <p className="text-card-foreground/60 text-sm mb-2">Featured This Week</p>
                    <h3 className="font-display text-2xl font-semibold text-card-foreground">
                      "Crimson & Gold" by Alessandro Rossi
                    </h3>
                  </div>
                </motion.div>
              </Float>
              
              {/* Decorative floating elements */}
              <Float delay={1} intensity="subtle">
                <div className="absolute -top-12 -right-12 w-40 h-40 bg-primary/10 rounded-full opacity-40" />
              </Float>
              <Float delay={2} intensity="subtle">
                <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-primary/10 rounded-full opacity-30" />
              </Float>

              {/* Smaller floating card */}
              <Float delay={0.5} intensity="normal">
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="absolute -bottom-4 -left-12 bg-card rounded-2xl p-4 shadow-lg hidden lg:block"
                >
                  <p className="text-card-foreground text-sm font-medium">🔥 Trending Now</p>
                  <p className="text-muted-foreground text-xs mt-1">+127 new artworks today</p>
                </motion.div>
              </Float>

            </div>
          </div>
        </div>
      </section>

      {/* Featured Artworks - Staggered grid */}
      <section className="py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
              <div>
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-sm font-medium text-primary mb-6">
                  🎨 Curated Selection
                </span>

                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Featured Works
                </h2>
                <p className="text-muted-foreground text-xl max-w-xl">
                  Hand-picked masterpieces from our collection of emerging and established artists.
                </p>
              </div>
              <Button variant="outline" size="lg" className="mt-8 md:mt-0" asChild>
                <Link to="/explore">
                  View All
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>

          {/* Bento-style grid - matches Explore page */}
          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[240px] gap-5">
            {featuredArtworks.map((artwork, index) => (
              <div
                key={artwork.id}
                className={`${spanPatterns[index % spanPatterns.length]} animate-fade-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-full">
                  {/* Tier badge */}
                  <span className={`absolute top-4 right-4 z-10 px-3 py-1 text-xs font-semibold rounded-full ${tierColors[artwork.tier]} text-white shadow-lg`}>
                    {artwork.tier}
                  </span>
                  <ArtworkCard {...artwork} size="fill" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features - Floating panels */}
      <section className="py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <ScrollReveal>
            <div className="text-center mb-20">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-sm font-medium text-primary mb-6">
                ✦ Why Choose Us
              </span>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Why RedRoom33
              </h2>
              <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
                We're redefining how art is discovered, bought, and sold online.
              </p>

            </div>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-3 gap-8 lg:gap-12" staggerDelay={0.2}>
            {features.map((feature, index) => (
              <StaggerItem key={feature.title} direction="up">
                <Float delay={index * 0.3} intensity="subtle">
                  <div className="bg-card rounded-3xl p-10 text-center hover-lift h-full shadow-lg">

                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-card-foreground/10 mb-8"
                    >
                      <feature.icon size={36} className="text-card-foreground" />
                    </motion.div>
                    <h3 className="font-display text-2xl font-semibold text-card-foreground mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Float>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section - Floating glass panel */}
      <section className="py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <ScrollReveal direction="scale">
            <div className="bg-primary rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute inset-0 overflow-hidden">
                <Float delay={0} intensity="subtle">
                  <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
                </Float>
                <Float delay={1.5} intensity="subtle">
                  <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
                </Float>
              </div>

              
              <div className="relative z-10">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8"
                >
                  Ready to Start Selling?
                </motion.h2>
                <p className="text-white/80 text-xl max-w-2xl mx-auto mb-12">
                  Join hundreds of artists who have found their collectors on RedRoom33. 
                  Low commissions, global reach, premium presentation.
                </p>
                <div className="flex flex-wrap justify-center gap-5">
                  <Button variant="secondary" size="xl" asChild>
                    <Link to="/sell">
                      Start Selling Today
                      <ArrowRight size={22} className="ml-2" />
                    </Link>
                  </Button>
                  <Button variant="ghost" size="xl" className="text-white hover:bg-white/10" asChild>
                    <Link to="/pricing">View Pricing</Link>
                  </Button>
                </div>
              </div>
            </div>

          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}