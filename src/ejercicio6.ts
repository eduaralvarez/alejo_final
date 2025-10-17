interface Nota {
  idEstudiante: number;
  asignatura: string;
  tipo: "tareas" | "quices" | "examen";
  valor: number;
}

function calcularPromedio(notas: Nota[], idEstudiante: number) {
  let suma = { tareas: 0, quices: 0, examen: 0 };
  let cantidad = { tareas: 0, quices: 0, examen: 0 };

  for (const n of notas) {
    if (n.idEstudiante === idEstudiante) {
      suma[n.tipo] += n.valor;
      cantidad[n.tipo]++;
    }
  }

  return {
    tareas: cantidad.tareas ? suma.tareas / cantidad.tareas : 0,
    quices: cantidad.quices ? suma.quices / cantidad.quices : 0,
    examen: cantidad.examen ? suma.examen / cantidad.examen : 0
  };
}

const listaNotas: Nota[] = [
  { idEstudiante: 1, asignatura: "Matemáticas", tipo: "tareas", valor: 80 },
  { idEstudiante: 1, asignatura: "Matemáticas", tipo: "quices", valor: 70 },
  { idEstudiante: 1, asignatura: "Matemáticas", tipo: "examen", valor: 90 },
  { idEstudiante: 2, asignatura: "Ciencias", tipo: "tareas", valor: 60 }
];

const promedioEst1 = calcularPromedio(listaNotas, 1);
console.log("Promedio por categorías del estudiante 1:");
console.log(promedioEst1);
