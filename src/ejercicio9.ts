type Unidad = "cm" | "m" | "km";

function convertir(valor: number, desde: Unidad, hacia: Unidad): number {
  let factor = { cm: 0.01, m: 1, km: 1000 };
  return (valor * factor[desde]) / factor[hacia];
}

const resultados2 = convertir(200, "cm", "m");
console.log("Resultado:", resultados2);
