interface Actividad {
  codigo: number;
  detalle: string;
  hecha: boolean;
  fase: "pendiente" | "en_progreso" | "finalizada";
}

function filtrarActividades(actividades: Actividad[]): Actividad[] {
  return actividades.filter(actividad => actividad.fase === "pendiente" || actividad.fase === "en_progreso");
}

const tareasDiarias: Actividad[] = [
  { codigo: 1, detalle: "Estudiar TypeScript", hecha: false, fase: "pendiente" },
  { codigo: 2, detalle: "Limpiar la habitación", hecha: false, fase: "en_progreso" },
  { codigo: 3, detalle: "Sacar al perro a pasear", hecha: true, fase: "finalizada" }
];

const actividadesFiltradas = filtrarActividades(tareasDiarias);
console.log("Actividades pendientes o en progreso:");
console.log(actividadesFiltradas);
