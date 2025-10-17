type Movimiento = {
  valor: number;
  clase: "entrada" | "salida";
  concepto: string;
};

function calcularTotales(movimientos: Movimiento[]): { entrada: number; salida: number } {
  let entrada = 0;
  let salida = 0;
  for (const mov of movimientos) {
    if (mov.clase === "entrada") entrada += mov.valor;
    else if (mov.clase === "salida") salida += mov.valor;
  }
  return { entrada, salida };
}

const registrosFinancieros: Movimiento[] = [
  { valor: 300000, clase: "entrada", concepto: "pago de proyecto" },
  { valor: 120000, clase: "entrada", concepto: "venta de artículos" },
  { valor: 90000, clase: "salida", concepto: "compra de materiales" },
  { valor: 60000, clase: "salida", concepto: "servicios públicos" }
];

const resumenFinal = calcularTotales(registrosFinancieros);
console.log("Resumen de movimientos financieros:");
console.log(resumenFinal);
