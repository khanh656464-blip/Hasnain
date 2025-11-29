import { motion } from "framer-motion";
import { Box, Layers, Zap, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const links = ["Features", "Technology", "Showcase", "About"];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-background/50 border-b border-white/10"
    >
      <div className="flex items-center gap-2">
        <Box className="w-8 h-8 text-primary" />
        <span className="text-xl font-bold font-display tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          NEODIMENSION
        </span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">
        {links.map((link) => (
          <a 
            key={link} 
            href="#" 
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest"
          >
            {link}
          </a>
        ))}
        <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-background transition-all duration-300">
          Get Started
        </Button>
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-background/95 backdrop-blur-xl border-l border-white/10">
            <div className="flex flex-col gap-8 mt-10">
              {links.map((link) => (
                <a key={link} href="#" className="text-2xl font-display font-bold hover:text-primary transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.nav>
  );
}
