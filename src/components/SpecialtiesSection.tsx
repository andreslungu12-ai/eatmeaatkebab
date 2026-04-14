import kebabImg from "@/assets/specialty-kebab.jpg";
import boxImg from "@/assets/specialty-box.jpg";
import tacosImg from "@/assets/specialty-tacos.jpg";
import durumImg from "@/assets/specialty-durum.jpg";
import pizzaImg from "@/assets/specialty-pizza.jpg";
import tacoTerneraImg from "@/assets/specialty-tacos.jpg";
import tacoPolloImg from "@/assets/specialty-tacos.jpg";
import durumSoloImg from "@/assets/specialty-durum.jpg";

const specialties = [
  { name: "Döner Kebab", desc: "Carne al grill con verduras frescas y salsas caseras", img: kebabImg, price: "5,00€" },
  { name: "Box Kebab", desc: "Patatas, carne, ensalada y salsa en una caja generosa", img: boxImg, price: "6,50€" },
  { name: "Dürum Gratinado", desc: "Al horno con queso fundido, crujiente por fuera", img: durumImg, price: "6,50€" },
  { name: "Pizzas", desc: "Masa artesanal con ingredientes frescos y abundantes", img: pizzaImg, price: "7,00€" },
  { name: "Taco de Ternera", desc: "Solo 5,00€ | Menú 7,50€ con patatas y Coca-Cola", img: tacoTerneraImg, price: "5,00€" },
  { name: "Taco de Kebab Pollo", desc: "Solo 5,00€ | Menú 7,50€ con patatas y Coca-Cola", img: tacoPolloImg, price: "5,00€" },
  { name: "Durum Tamaño S", desc: "Solo 3,50€ | Menú 5,50€ con patatas y refresco", img: durumSoloImg, price: "3,50€" },
];

const SpecialtiesSection = () => {
  return (
    <section id="especialidades" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold tracking-widest text-sm mb-2">NUESTRAS ESTRELLAS</p>
          <h2 className="font-heading text-4xl md:text-6xl text-foreground">Especialidades</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((item) => (
            <div
              key={item.name}
              className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                  {item.price}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-2xl text-foreground mb-1">{item.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialtiesSection;
