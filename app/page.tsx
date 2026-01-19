"use client";

import { useRef } from "react";

import { motos } from "@/app/data/motos";

export default function Home() {
  // Contador por moto para reparto automático
  const contadores = useRef<number[]>(motos.map(() => 0));
  
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Catálogo de Motos
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {motos.map((moto, index) => (
          <div
            key={index}
            className="border rounded-lg p-4 shadow"
          >
            <h2 className="text-xl font-semibold">
              {moto.marca} {moto.modelo}
            </h2>

            <p className="mt-2">
              Cilindraje: {moto.cilindraje} cc
            </p>

            <p className="mt-1 font-bold">
              Precio: ${moto.precio}
            </p>

            <button
              onClick={() => {
                const indexAsesora =
                  contadores.current[index] % moto.asesoras.length;

                const asesora = moto.asesoras[indexAsesora];

                contadores.current[index]++;

                const mensaje = `Hola ${asesora.nombre}, estoy interesado en la moto ${moto.marca} ${moto.modelo} ${moto.cilindraje}cc`;

                const url = `https://wa.me/${asesora.telefono}?text=${encodeURIComponent(
                  mensaje
                )}`;
                window.open(url, "_blank");
              }}
              className="mt-4 bg-green-500 text-white px-4 py-2 rounded"
            >
              Chatear por WhatsApp
              </button>
          </div>
        ))}
      </div>

      <footer className="mt-12 text-center text-sm text-gray-500">
      Desarrollado por{" "}
      <span className="font-semibold">
        César Avilez
        </span> ©{" "}
          {new Date().getFullYear()}
      </footer>
    </main>
  );
}
