import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero(){

    return(
      <section className={styles.hero} id="inicio">
        <div className={styles.contenedor}>
          <div className={styles.contenido}>

            {/* Texto que introduce la pagina */}
            <span className={styles.etiqueta}>
              Contruye tu próximo capítulo
            </span>

            {/* Titulo principal */}
            <h1 className={styles.titulo}>
              Un terreno.
              <br />
              <span>Infinitas posibilidades</span>
            </h1>

            {/* Descripcion de la pagina */}
            <p className={styles.descripcion}>
              Encuentra el espacio perfecto para tus planes
              en los rincones más especiales de Costa Rica.
              Descubre terrenos en venta y alquiler y
              comienza a imaginar lo que viene.
            </p>

            {/* Botones */}
            <div className={styles.acciones}>
              <Link
                href="/ventas"
                className={styles.botonPrincipal}
              >
                Explorar ventas ↗
              </Link>

              <Link
                href="/alquileres"
                className={styles.botonSecundario}
              >
                Explorar alquileres ↗
              </Link>
            </div>

          </div>

          <span className={styles.nota}>
            Paisajes de inspiración.
          </span>
        </div>
      </section>
    );
}