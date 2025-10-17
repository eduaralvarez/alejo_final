interface Campo {
  nombre: string;
  tipo: "texto" | "numero" | "correo";
  valor: string | number;
}

function validarCampos(campos: Campo[]): string[] {
  let invalidos: string[] = [];

  for (let c of campos) {
    if (c.tipo === "numero" && typeof c.valor !== "number") invalidos.push(c.nombre);
    if (c.tipo === "texto" && typeof c.valor !== "string") invalidos.push(c.nombre);
    if (c.tipo === "correo" && typeof c.valor === "string" && !c.valor.includes("@")) invalidos.push(c.nombre);
  }

  return invalidos;
}

const campos: Campo[] = [
  { nombre: "edad", tipo: "numero", valor: "20" },
  { nombre: "correo", tipo: "correo", valor: "usuario.com" },
  { nombre: "nombre", tipo: "texto", valor: "Ana" }
];

console.log("Campos inválidos:");
console.log(validarCampos(campos));
