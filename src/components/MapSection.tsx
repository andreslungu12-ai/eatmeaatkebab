const MapSection = () => {
  return (
    <section className="w-full h-80 md:h-96">
      <iframe
        title="Ubicación de Eat&Meat en Terrassa"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2987.5!2d2.0094!3d41.5636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDMzJzQ5LjAiTiAywrAwMCczMy44IkU!5e0!3m2!1ses!2ses!4v1"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
};

export default MapSection;
