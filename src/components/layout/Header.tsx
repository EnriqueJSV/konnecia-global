
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";

const enlaces = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Ventas", ruta: "/ventas" },
  { nombre: "Alquileres", ruta: "/alquileres" },
  { nombre: "Nosotros", ruta: "/#nosotros" },
  { nombre: "Contacto", ruta: "/#contacto" },
  { nombre: "Acceso administrativo", ruta: "/login" },
];

export default function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const rutaActual = usePathname();

  function cerrarMenu() {
    setMenuAbierto(false);
  }

  return (
    <header className={styles.header}>
      <div className={styles.contenedor}>
        {/* Logotipo */}
        <Link
          href="/"
          className={styles.logo}
          aria-label="Konnecia Global - Inicio"
          onClick={cerrarMenu}
        >
          <Image
            src="/imagenes/logo-konnecia.png"
            alt="Konnecia Global"
            width={174}
            height={59}
            className={styles.logoImagen}
            priority
          />
        </Link>

        {/* Navegación */}
        <nav
          id="menu-principal"
          aria-label="Navegación principal"
          className={`${styles.navegacion} ${
            menuAbierto ? styles.navegacionAbierta : ""
          }`}
        >
          {enlaces.map((enlace) => {
            const activo = rutaActual === enlace.ruta;

            return (
              <Link
                key={enlace.ruta}
                href={enlace.ruta}
                onClick={cerrarMenu}
                aria-current={activo ? "page" : undefined}
                className={activo ? styles.enlaceActivo : ""}
              >
                {enlace.nombre}
              </Link>
            );
          })}
        </nav>

        {/* Acciones del encabezado */}
        <div className={styles.acciones}>
          <Link href="/ventas" className={styles.botonExplorar}>
            Explorar terrenos ↗
          </Link>

          <button
            type="button"
            className={styles.botonMenu}
            aria-label={
              menuAbierto ? "Cerrar menú" : "Abrir menú"
            }
            aria-expanded={menuAbierto}
            aria-controls="menu-principal"
            onClick={() => setMenuAbierto(!menuAbierto)}
          >
            {menuAbierto ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}