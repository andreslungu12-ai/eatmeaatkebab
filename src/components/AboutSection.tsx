import localImg from "@/assets/local-interior.jpg";

const AboutSection = () => {
  return (
    <section id="nosotros" className="section-padding bg-secondary">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={localImg}
              alt="Interior de Eat&Meat en Terrassa"
              loading="lazy"
              className="w-full h-80 lg:h-[28rem] object-cover"
            />
          </div>

          <div>
            <p className="text-primary font-semibold tracking-widest text-sm mb-2">SOBRE NOSOTROS</p>
            <h2 className="font-heading text-4xl md:text-5xl text-secondary-foreground mb-6">
              Pasión por la comida rápida bien hecha
            </h2>
            <div className="space-y-4 text-secondary-foreground/70 leading-relaxed">
              <p>
                Somos un restaurante de barrio, nuevo en Terrassa, pero con una misión clara:
                ofrecerte la mejor comida rápida turca a precios que no encontrarás en ningún otro sitio.
              </p>
              <p>
                Cada kebab, cada dürum y cada pizza se prepara al momento con ingredientes frescos.
                Creemos que comer bien no tiene por qué ser caro. Aquí encontrarás raciones generosas,
                sabor auténtico y un trato cercano que te hará volver.
              </p>
              <p>
                ¿Tienes hambre? Aquí se soluciona rápido.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
