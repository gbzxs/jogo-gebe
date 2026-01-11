let pontos = 0;
let tempo = 20;
let audioLiberado = false;

const botao = document.getElementById("botao");
const spanPontos = document.getElementById("pontos");
const spanTempo = document.getElementById("tempo");

const somClique = document.getElementById("somClique");
const musica = document.getElementById("musica");
const somFim = document.getElementById("somFim");

// LIBERA ÁUDIOS
document.body.addEventListener("click", () => {
  if (!audioLiberado) {
    musica.volume = 0.4;
    musica.play().then(() => {
      musica.pause();
      musica.currentTime = 0;
      audioLiberado = true;
    });
  }
}, { once: true });

function moverBotao() {
  const x = Math.random() * (window.innerWidth - 150);
  const y = Math.random() * (window.innerHeight - 150);
  botao.style.left = x + "px";
  botao.style.top = y + "px";
}

botao.addEventListener("click", () => {
  if (!audioLiberado) return;

  musica.play();
  pontos++;
  spanPontos.textContent = pontos;
  somClique.currentTime = 0;
  somClique.play();
  moverBotao();
});

const cronometro = setInterval(() => {
  tempo--;
  spanTempo.textContent = tempo;

  if (tempo <= 0) {
    clearInterval(cronometro);
    botao.style.display = "none";

    musica.pause();
    musica.currentTime = 0;

    somFim.currentTime = 0;
    somFim.volume = 0.8;
    somFim.play();

    setTimeout(gameOverHacker, 400);
  }
}, 1000);

function gameOverHacker() {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      background:black;
      color:#00ff88;
      font-family:'Courier New', monospace;
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:center;
      text-align:center;
    ">

      <div style="
        font-size:72px;
        color:#ff0033;
        text-shadow:
          0 0 10px #ff0033,
          0 0 30px #ff0033;
        animation: glitch 1s infinite;
      ">
        SYSTEM FAILURE
      </div>

      <div style="margin-top:20px;font-size:20px;">
        >>> ACCESS DENIED  
      </div>

      <div style="margin-top:10px;font-size:24px;">
        SCORE: <span style="color:#00ff88;">${pontos}</span>
      </div>

      <div style="
        margin-top:30px;
        padding:15px 40px;
        border:2px solid #00ff88;
        border-radius:8px;
        cursor:pointer;
        box-shadow:0 0 20px #00ff88;
      " onclick="location.reload()">
        RESTART SYSTEM
      </div>

      <style>
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(2px, -2px); }
          60% { transform: translate(-2px, -2px); }
          80% { transform: translate(2px, 2px); }
          100% { transform: translate(0); }
        }
      </style>

    </div>
  `;
}

moverBotao();