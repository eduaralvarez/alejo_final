type PagoTarjeta = { tipo: "tarjeta"; numero: string; codigo: string };
type PagoBanco = { tipo: "transferencia"; entidad: string; cuenta: string };
type PagoEfectivo = { tipo: "efectivo" };

type Pago = PagoTarjeta | PagoBanco | PagoEfectivo;

function validarPago(pago: Pago): boolean {
  if (pago.tipo === "tarjeta") return !!pago.numero && !!pago.codigo;
  else if (pago.tipo === "transferencia") return !!pago.entidad && !!pago.cuenta;
  else if (pago.tipo === "efectivo") return true;
  return false;
}

const pago1: PagoTarjeta = { tipo: "tarjeta", numero: "9876", codigo: "321" };
const pago2: PagoBanco = { tipo: "transferencia", entidad: "Banco ABC", cuenta: "654321" };
const pago3: PagoEfectivo = { tipo: "efectivo" };

console.log("Pago con tarjeta válido:", validarPago(pago1));
console.log("Pago con transferencia válido:", validarPago(pago2));
console.log("Pago en efectivo válido:", validarPago(pago3));
