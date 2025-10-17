type AlertaEmail = { tipo: "email"; receptor: string; titulo: string; contenido: string };
type AlertaSms = { tipo: "sms"; numero: string; texto: string };
type AlertaPush = { tipo: "push"; idDispositivo: string; encabezado: string; mensaje: string };

type Alerta = AlertaEmail | AlertaSms | AlertaPush;

function enviarAlerta(alerta: Alerta) {
  if (alerta.tipo === "email") {
    console.log(` Enviando correo a ${alerta.receptor} con título: ${alerta.titulo}`);
  } else if (alerta.tipo === "sms") {
    console.log(` Enviando SMS al número ${alerta.numero}: ${alerta.texto}`);
  } else if (alerta.tipo === "push") {
    console.log(` Enviando notificación push al dispositivo ${alerta.idDispositivo}: ${alerta.encabezado}`);
  }
}

const correoEjemplo: AlertaEmail = { tipo: "email", receptor: "andresalvarez@mail.com", titulo: "Bienvenido", contenido: "Gracias por registrarte en nuestra app." };
const smsEjemplo: AlertaSms = { tipo: "sms", numero: "3216549870", texto: "Tu pedido ha sido enviado." };
const pushEjemplo: AlertaPush = { tipo: "push", idDispositivo: "Galaxy-S24", encabezado: "Nueva actualización", mensaje: "Tu sistema se ha actualizado correctamente." };

enviarAlerta(correoEjemplo);
enviarAlerta(smsEjemplo);
enviarAlerta(pushEjemplo);
