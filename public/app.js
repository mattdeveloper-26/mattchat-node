const socket = io();

const chatBody = document.getElementById("chatBody");
const msgInput = document.getElementById("msgInput");
const sendBtn = document.getElementById("sendBtn");
const audioBtn = document.getElementById("audioBtn");
const geoBtn = document.getElementById("geoBtn");
const typingIndicator = document.getElementById("typingIndicator");

let isTyping = false;

// Enviar mensaje de texto
sendBtn.addEventListener("click", () => {
  const msg = msgInput.value.trim();
  if(!msg) return;

  addMessage(msg, "sent");
  socket.emit("mensaje", msg);
  msgInput.value = "";
});

msgInput.addEventListener("input", () => {
  const typing = msgInput.value.length > 0;
  if(typing !== isTyping){
    isTyping = typing;
    socket.emit("typing", isTyping ? "Usuario 1 está escribiendo..." : "");
  }
});

// Escuchar mensajes
socket.on("mensaje", (msg) => {
  addMessage(msg, "received");
});

// Escuchar indicador de escritura
socket.on("typing", (text) => {
  typingIndicator.textContent = text;
});

// Función para agregar mensaje al DOM
function addMessage(text, type){
  const msgDiv = document.createElement("div");
  msgDiv.className = `message ${type}`;
  msgDiv.textContent = text;
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Grabar audio simple (solo simulación)
audioBtn.addEventListener("click", () => {
  const audioMsg = typeAudioMsg("audio-demo.mp3", "0:05");
  addMessageDiv(audioMsg, "sent");
  socket.emit("audio", audioMsg);
});

socket.on("audio", (audioMsg) => {
  addMessageDiv(audioMsg, "received");
});

function typeAudioMsg(src, duration){
  const div = document.createElement("div");
  div.className = "audio-msg";

  const play = document.createElement("button");
  play.textContent = "▶";
  play.onclick = () => {
    const audio = new Audio(src);
    audio.play();
  }

  const timeSpan = document.createElement("span");
  timeSpan.textContent = duration;

  div.appendChild(play);
  div.appendChild(timeSpan);

  return div;
}

function addMessageDiv(div, type){
  const wrapper = document.createElement("div");
  wrapper.className = `message ${type}`;
  wrapper.appendChild(div);
  chatBody.appendChild(wrapper);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Compartir ubicación
geoBtn.addEventListener("click", () => {
  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition((pos)=>{
      const coords = {lat: pos.coords.latitude, lon: pos.coords.longitude};
      addMessage(`📍 Mi ubicación: ${coords.lat},${coords.lon}, "sent"`);
      socket.emit("ubicacion", coords);
    });
  } else {
    alert("Geolocalización no soportada.");
  }
});

socket.on("ubicacion", (coords) => {
  addMessage(`📍 Ubicación: ${coords.lat},${coords.lon}, "received"`);
});