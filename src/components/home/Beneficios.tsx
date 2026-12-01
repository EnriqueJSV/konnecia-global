import {MapPin, Handshake, TrendingUp} from "lucide-react";
import styles from "./Beneficios.module.css";

const beneficios = [
  {
    id: 1,
    icono: MapPin,
    titulo: "Ubicaciones estratégicas",
    descripcion: "Propiedades en distintas regiones de Costa Rica."
  },
  {
    id: 2,
    icono: Handshake,
    titulo: "Atención personalizada",
    descripcion: "Te acompañamos durante el proceso."
  },
  {
    id: 3,
    icono: TrendingUp,
    titulo: "Oportunidades de inversión",
    descripcion: "Espacios con potencial para tus proyectos."
  },
];

export default function Beneficios(){

  return (

    <section
      className={styles.seccion}
      aria-label="Beneficios de Konnecia Global"
    >
      <div className={styles.contenedor}>
        {beneficios.map((beneficio) => {
          const Icono = beneficio.icono;

          return (
            <article
              key={beneficio.id}
              className={styles.beneficio}
            >
              <div className={styles.icono}>
                <Icono size={23} strokeWidth={1.8} aria-hidden="true"/>
              </div>

              <div className={styles.contenido}>
                <h2 className={styles.titulo}>
                  {beneficio.titulo}
                </h2>

                <p className={styles.descripcion}>
                  {beneficio.descripcion}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}