import { motion } from "framer-motion";
import Experience from "@/components/scene/Experience";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export default function Landing() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      <Experience />
      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 flex items-center justify-center min-h-screen px-6 md:px-12">
        <div className="text-center max-w-3xl space-y-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-block"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm">
              <span className="text-sm font-medium text-primary">New</span>
              <span className="text-xs text-muted-foreground">Web3D Framework</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-6xl md:text-8xl font-display font-black tracking-tight leading-tight"
          >
            Where 3D <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary">
              Comes Alive
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto"
          >
            Build immersive web experiences with powerful 3D graphics, smooth animations, and interactive elements.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Button size="lg" className="bg-primary text-background hover:bg-primary/90 px-8 h-12 text-base font-semibold">
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/5 px-8 h-12 text-base font-semibold">
              <Play className="w-4 h-4 mr-2" /> Watch Demo
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="pt-16 text-sm text-muted-foreground"
          >
            <p>Trusted by forward-thinking teams</p>
          </motion.div>
        </div>

        {/* Floating Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute bottom-20 left-8 md:left-20"
        >
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 w-48 hover:border-primary/50 transition-colors">
            <div className="text-3xl font-bold text-primary mb-2">98%</div>
            <p className="text-sm text-muted-foreground">Performance Score</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-32 right-8 md:right-20"
        >
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 w-48 hover:border-secondary/50 transition-colors">
            <div className="text-3xl font-bold text-secondary mb-2">24ms</div>
            <p className="text-sm text-muted-foreground">Average Frame Time</p>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 py-32 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Powerful Features</h2>
            <p className="text-lg text-muted-foreground">Everything you need to create stunning 3D web experiences</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Real-time Rendering", desc: "60fps WebGL rendering optimized for all devices" },
              { title: "Interactive Physics", desc: "Built-in physics engine for realistic interactions" },
              { title: "Asset Pipeline", desc: "Import and optimize 3D models seamlessly" },
              { title: "Performance First", desc: "GPU accelerated with automatic optimization" }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 group"
              >
                <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 px-6 md:px-12 border-t border-white/5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to Build?</h2>
          <p className="text-lg text-muted-foreground mb-8">Start creating immersive 3D experiences today</p>
          <Button size="lg" className="bg-primary text-background hover:bg-primary/90 px-10 h-14 text-base font-semibold">
            Explore Documentation <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
