import heroImg from "@/assets/kebab-fries.jpg";
import { Phone } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      />
      <div className="absolute inset-0 bg-secondary/70" />

      <div className="relative z-10 container mx-auto text-center px-4 py-32">
        <p className="text-primary font-semibold text-lg md:text-xl mb-4 animate-fade-in tracking-wide">
          KEBAB · TACO · PIZZERÍA · CAFETERÍA
        </p>
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-primary-foreground leading-none mb-6 animate-fade-up">
          Kebab, tacos y pizzas<br />
          en Terrassa al <span className="text-primary">mejor precio</span>
        </h1>
        <p className="text-primary-foreground/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-up font-light">
          Sabor brutal, raciones generosas y precios imbatibles.
          Abierto todos los días de 12:00h a 00:00h.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up">
          <a
            href="#carta"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105"
          >
            Ver carta
          </a>
          <a
            href="tel:643150833"
            className="flex items-center gap-2 border-2 border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:border-primary hover:text-primary transition-all"
          >
            <Phone className="w-5 h-5" />
            Llamar ahora
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
