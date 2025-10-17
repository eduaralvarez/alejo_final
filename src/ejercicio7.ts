interface Articulo {
  codigo: number;
  descripcion: string;
  unidades: number;
  tipo: "alimentos" | "tecnologia" | "papeleria";
}

function tienePocoStock(articulo: Articulo): boolean {
  if (articulo.tipo === "alimentos") return articulo.unidades < 20;
  else if (articulo.tipo === "tecnologia") return articulo.unidades < 5;
  else if (articulo.tipo === "papeleria") return articulo.unidades < 50;
  return false;
}

const articuloEjemplo: Articulo = { codigo: 1, descripcion: "Laptop", unidades: 3, tipo: "tecnologia" };
const esBajoStock = tienePocoStock(articuloEjemplo);
console.log(`¿El artículo tiene poco stock? ${esBajoStock}`);
