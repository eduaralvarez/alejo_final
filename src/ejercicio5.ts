type CambioNombre = { tipo: "nombre"; antes: string; despues: string };
type CambioCorreo = { tipo: "correo"; antes: string; despues: string };
type CambioClave = { tipo: "clave"; antes: string; despues: string };

type Cambio = CambioNombre | CambioCorreo | CambioClave;

function contarCambios(cambios: Cambio[]) {
  let resumen = { nombre: 0, correo: 0, clave: 0 };
  for (const c of cambios) {
    if (c.tipo === "nombre") resumen.nombre++;
    else if (c.tipo === "correo") resumen.correo++;
    else if (c.tipo === "clave") resumen.clave++;
  }
  return resumen;
}

const listaCambios: Cambio[] = [
  { tipo: "nombre", antes: "Juan", despues: "Pedro" },
  { tipo: "correo", antes: "juan@mail.com", despues: "pedro@mail.com" },
  { tipo: "clave", antes: "1234", despues: "abcd" }
];

console.log("Resumen de cambios:");
console.log(contarCambios(listaCambios));
