let clickCount = 0;

const btn = document.getElementById("btn");
const message = document.getElementById("message");
const typewriter = document.getElementById("typewriter");

const finalText = "Hay amores que se merecen una segunda primera vez. Hoy no te hablo como el que fui, sino como el que soy hoy. No te pido volver a lo que éramos, porque sé que, de alguna manera, ni vos ni yo somos los mismos. Y aunque me enamoré de vos en el pasado, también me enamora la persona que sos hoy. No te estoy pidiendo que vuelvas. Te estoy preguntando si podríamos volver a conocernos, desde nuestras nuevas vidas. Como un amor que se reencuentra desde otra vida pasada: sin saberlo del todo, pero con las lecciones aprendidas. Solo me gustaría que lo pienses un poco. Y no hay nada que desee más que compartir ese tiempo con vos.";

btn.addEventListener("click", () => {
  clickCount++;

  if (clickCount === 1) {
    message.textContent = "¿Estás segura?";
  }

  if (clickCount === 2) {
    message.textContent = "¿En serio llegaste hasta acá?";
  }

  if (clickCount === 3) {
    btn.style.display = "none";
    message.style.display = "none";
    typeWriterEffect(finalText);
  }
});

function typeWriterEffect(text) {
  let i = 0;
  const speed = 50;

  function write() {
    if (i < text.length) {
      typewriter.textContent += text.charAt(i);
      i++;
      setTimeout(write, speed);
    }
  }

  write();
}
