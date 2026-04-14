import { Star } from "lucide-react";

const reviews = [
  { name: "Carlos M.", text: "El mejor kebab de Terrassa sin duda. Mucha cantidad y sabor increíble. Repito cada semana.", stars: 5 },
  { name: "Laura P.", text: "Tacos espectaculares y a un precio muy bueno. El trato es genial, te sientes como en casa.", stars: 5 },
  { name: "Ahmed R.", text: "Muy buenas pizzas y el dürum gratinado es adictivo. Servicio rápido y amable.", stars: 5 },
  { name: "María G.", text: "Pedimos para toda la familia y nos salió muy económico. La comida llegó caliente y abundante.", stars: 5 },
];

const ReviewsSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold tracking-widest text-sm mb-2">OPINIONES</p>
          <h2 className="font-heading text-4xl md:text-6xl text-secondary-foreground">Lo que dicen nuestros clientes</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-secondary-foreground/5 p-6 rounded-xl border border-secondary-foreground/10">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.stars }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-secondary-foreground/80 text-sm leading-relaxed mb-4">"{r.text}"</p>
              <p className="font-semibold text-secondary-foreground">{r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
