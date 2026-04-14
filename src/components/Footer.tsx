import { Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-heading text-3xl mb-3">
              EAT<span className="text-primary">&</span>MEAT
            </h3>
            <p className="text-secondary-foreground/60 text-sm">
              Kebab, tacos y pizzas en Terrassa al mejor precio. Abierto todos los días.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contacto</h4>
            <div className="space-y-2 text-secondary-foreground/60 text-sm">
              <a href="tel:643150833" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" /> 643 15 08 33
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>Av. de Béjar, 188, Local 12<br />08225 Terrassa</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Horario</h4>
            <p className="text-secondary-foreground/60 text-sm">
              Todos los días<br />12:00h – 00:00h
            </p>
            <p className="text-secondary-foreground/60 text-sm mt-2">
              Servicio a domicilio GRATIS<br />Pedido mínimo 10€
            </p>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/10 pt-6 text-center text-secondary-foreground/40 text-sm">
          © {new Date().getFullYear()} Eat&Meat. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
