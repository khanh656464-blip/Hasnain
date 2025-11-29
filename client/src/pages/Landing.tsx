import { motion, Variants } from "framer-motion";
import Experience from "@/components/scene/Experience";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cuboid, Globe, Cpu } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Landing() {
  const fadeIn: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { 
        delay: 0.3 + i * 0.1, 
        duration: 0.8, 
        ease: "easeOut" 
      }
    })
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background text-foreground selection:bg-primary selection:text-background">
      {/* 3D Background */}
      <Experience />

      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col justify-center min-h-screen px-6 md:px-12 lg:px-24 pt-20">
        <div className="max-w-4xl space-y-8">
          <motion.div 
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-mono tracking-widest text-primary uppercase">Next Gen WebGL</span>
          </motion.div>

          <motion.h1 
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-black leading-tight tracking-tighter"
          >
            DIGITAL <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary">
              REALITY
            </span>
          </motion.h1>

          <motion.p 
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed font-light"
          >
            Experience the future of web interfaces with immersive 3D elements, 
            fluid animations, and reactive environments powered by React Three Fiber.
          </motion.p>

          <motion.div 
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="flex flex-wrap gap-4"
          >
            <Button size="lg" className="bg-primary text-background hover:bg-primary/90 font-bold px-8 h-14 rounded-none skew-x-[-10deg]">
              <span className="skew-x-[10deg]">EXPLORE 3D</span>
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 h-14 px-8 rounded-none skew-x-[-10deg]">
              <span className="skew-x-[10deg] flex items-center gap-2">
                VIEW DOCS <ArrowRight className="w-4 h-4" />
              </span>
            </Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-24 px-6 md:px-12 lg:px-24 border-t border-white/5 bg-background/80 backdrop-blur-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Cuboid className="w-10 h-10 text-primary" />}
            title="3D Primitives"
            description="Built-in geometry support for rapid prototyping of complex 3D scenes and interfaces."
            delay={0}
          />
          <FeatureCard 
            icon={<Globe className="w-10 h-10 text-secondary" />}
            title="Global Physics"
            description="Realistic physics engine integration for gravity, collisions, and interactive forces."
            delay={0.2}
          />
          <FeatureCard 
            icon={<Cpu className="w-10 h-10 text-cyan-400" />}
            title="GPU Accelerated"
            description="Native WebGL performance optimized for modern hardware and mobile devices."
            delay={0.4}
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
    >
      <Card className="bg-white/5 border-white/10 hover:border-primary/50 transition-colors duration-500 h-full overflow-hidden group">
        <CardContent className="p-8 flex flex-col gap-4 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-all" />
          
          <div className="mb-4 p-3 bg-white/5 w-fit rounded-lg border border-white/10 group-hover:scale-110 transition-transform duration-500">
            {icon}
          </div>
          
          <h3 className="text-2xl font-display font-bold tracking-wide text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          
          <p className="text-muted-foreground leading-relaxed">
            {description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
