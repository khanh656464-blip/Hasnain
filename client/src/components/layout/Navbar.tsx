import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 md:px-16"
    >
      <Link href="/">
        <h1 className="text-2xl font-display font-bold tracking-tight text-foreground cursor-pointer hover:text-primary transition-colors">
          NEXUS
        </h1>
      </Link>
      <div className="flex items-center gap-4">
        <Link href="/3d-visualizer">
          <Button variant="ghost" className="text-foreground hover:text-primary transition-colors">
            3D Creator
          </Button>
        </Link>
        <Link href="/login">
          <Button variant="ghost" className="text-foreground hover:text-primary transition-colors">
            Sign In
          </Button>
        </Link>
        <Link href="/signup">
          <Button size="sm" className="bg-primary text-background hover:bg-primary/90">
            Sign Up
          </Button>
        </Link>
      </div>
    </motion.nav>
  );
}
