import { useState } from "react";

const categories = [
  {
    name: "Kebabs y Dürum",
    items: [
      { name: "Döner Kebab", desc: "Pollo/Ternera/Mixto + Patatas + Refresco", price: "5,00€ / Menú 7,50€" },
      { name: "Dürum Kebab", desc: "Pollo/Ternera/Mixto + Patatas + Refresco", price: "5,00€ / Menú 7,50€" },
      { name: "Dürum Gratinado", desc: "Al horno · Pollo/Ternera/Mixto + Patatas + Refresco", price: "6,50€ / Menú 9,00€" },
      { name: "Hamburguesa Kebab", desc: "Pollo/Ternera/Mixto + Patatas + Refresco", price: "7,00€" },
      { name: "Plato Kebab", desc: "Patatas + Ensalada + Refresco + Pan", price: "8,00€" },
      { name: "Plato Kebab con queso", desc: "Pollo/Ternera/Mixto + Refresco", price: "8,50€" },
    ],
  },
  {
    name: "Menús Combo",
    items: [
      { name: "2 Dürum", desc: "Pollo/Ternera/Mixto + Patatas + 2 Refrescos", price: "13,50€" },
      { name: "3 Dürum", desc: "Pollo/Ternera/Mixto + Patatas + Refresco", price: "17,50€" },
      { name: "4 Dürum", desc: "Pollo/Ternera/Mixto + Patatas + 3 Refrescos", price: "22,00€" },
      { name: "5 Dürum", desc: "Pollo/Ternera/Mixto + 4 Patatas + 4 Refrescos", price: "25,00€" },
    ],
  },
  {
    name: "Platos",
    items: [
      { name: "Plato arroz y ensalada", desc: "Pollo/Ternera/Mixto + Refresco", price: "8,50€" },
      { name: "Plato patatas con carne", desc: "Pollo/Ternera/Mixto + Refresco", price: "8,50€" },
      { name: "Plato Chicken Tikka", desc: "Trozos de pollo con especias, patatas o arroz, ensalada y salsas tikka masala", price: "10,00€" },
      { name: "Plato Sus Tavuk", desc: "Pinchos de pollo BBQ, patatas o arroz, ensalada y salsas", price: "10,00€" },
      { name: "Plato alitas de pollo", desc: "6 uni + Patatas + Ensalada + Refresco", price: "8,00€" },
      { name: "Bistec a la plancha", desc: "Patatas + Ensalada", price: "10,00€" },
      { name: "Plato Gratinado", desc: "Pollo/Ternera/Mixto", price: "8,00€" },
    ],
  },
  {
    name: "Suplementos",
    items: [
      { name: "Queso extra", desc: "", price: "0,50€" },
      { name: "Solo carne extra", desc: "", price: "0,50€" },
      { name: "Tarina de salsa", desc: "", price: "0,50€" },
    ],
  },
];

const MenuSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="carta" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold tracking-widest text-sm mb-2">NUESTRA CARTA</p>
          <h2 className="font-heading text-4xl md:text-6xl text-foreground">¿Qué te apetece hoy?</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActive(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                active === i
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-primary/10"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {categories[active].items.map((item) => (
            <div
              key={item.name}
              className="flex items-start justify-between bg-card p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex-1">
                <h4 className="font-semibold text-foreground">{item.name}</h4>
                {item.desc && <p className="text-muted-foreground text-sm mt-1">{item.desc}</p>}
              </div>
              <span className="text-primary font-bold text-lg ml-4 whitespace-nowrap">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
