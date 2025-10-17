interface Usuario {
  nombre: string;
  edad: number;
  activo: boolean;
  rol: "admin" | "editor" | "visitante";
}

function filtrarUsuarios(usuarios: Usuario[]): Usuario[] {
  return usuarios.filter(u => u.edad >= 18 && u.activo && u.rol !== "visitante");
}

const listaUsuarios: Usuario[] = [
  { nombre: "Carlos", edad: 28, activo: true, rol: "admin" },
  { nombre: "María", edad: 16, activo: true, rol: "editor" },
  { nombre: "Andrés", edad: 35, activo: true, rol: "editor" },
  { nombre: "Laura", edad: 21, activo: true, rol: "visitante" }
];

const resultado = filtrarUsuarios(listaUsuarios);
console.log("Usuarios válidos:");
console.log(resultado);
