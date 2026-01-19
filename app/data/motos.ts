export type Asesora = {
  nombre: string;
  telefono: string;
};

export type Moto = {
  marca: string;
  modelo: string;
  cilindraje: number;
  precio: number;
  asesoras: Asesora[];
};

export const motos = [
  {
    marca: "Yamaha",
    modelo: "FZ",
    cilindraje: 150,
    precio: 2800,
    asesoras: [
      { nombre: "María", telefono: "593987654321" },
      { nombre: "Andrea", telefono: "593912345678" },
    ],
  },
  {
    marca: "Honda",
    modelo: "CBR",
    cilindraje: 250,
    precio: 4200,
     asesoras: [
      { nombre: "Luisa", telefono: "593923456789" },
      { nombre: "Sofía", telefono: "593934567890" },
    ],
   },
  {
    marca: "Suzuki",
    modelo: "Gixxer",
    cilindraje: 155,
    precio: 3000,
    asesoras: [
      { nombre: "Carla", telefono: "593945678901" },
      { nombre: "Diana", telefono: "593956789012" },
    ], 
  },  
];