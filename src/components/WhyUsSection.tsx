import { Coins, Flame, Zap, Heart } from "lucide-react";

const reasons = [
  { icon: Coins, title: "Precios imbatibles", desc: "Mucha cantidad por poco dinero. Comida de calidad desde 4,50€." },
  { icon: Flame, title: "Sabor auténtico", desc: "Recetas tradicionales turcas con ingredientes frescos cada día." },
  { icon: Zap, title: "Servicio rápido", desc: "Tu pedido listo en minutos. Sin esperas innecesarias." },
  { icon: Heart, title: "Trato cercano", desc: "Somos un restaurante de barrio. Aquí te sentirás como en casa." },
];

const WhyUsSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold tracking-widest text-sm mb-2">¿POR QUÉ NOSOTROS?</p>
          <h2 className="font-heading text-4xl md:text-6xl text-secondary-foreground">
            Más comida, mejor sabor, menos dinero
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((r) => (
            <div key={r.title} className="text-center group">
              <div className="w-16 h-16 mx-auto mb-5 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <r.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-heading text-2xl text-secondary-foreground mb-2">{r.title}</h3>
              <p className="text-secondary-foreground/60 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
