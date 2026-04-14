import kebabWrap from "@/assets/kebab-wrap.webp";
import kebabRotisserie from "@/assets/kebab-rotisserie.jpg";
import localInterior from "@/assets/local-interior.jpg";
import kebabFries from "@/assets/kebab-fries.jpg";
import specialtyKebab from "@/assets/specialty-kebab.jpg";
import specialtyPizza from "@/assets/specialty-pizza.jpg";

const images = [
  { src: kebabWrap, alt: "Kebab wrap con ingredientes frescos" },
  { src: kebabRotisserie, alt: "Carne al grill rotisserie" },
  { src: localInterior, alt: "Interior del local Eat&Meat" },
  { src: kebabFries, alt: "Kebab con patatas" },
  { src: specialtyKebab, alt: "Döner kebab especial" },
  { src: specialtyPizza, alt: "Pizza artesanal" },
];

const GallerySection = () => {
  return (
    <section id="galeria" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold tracking-widest text-sm mb-2">GALERÍA</p>
          <h2 className="font-heading text-4xl md:text-6xl text-foreground">Que entre por los ojos</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-xl aspect-square group cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/40 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
