// =============================================
// HACKWARS – PROTOCOL CARDS | main.js
// =============================================

import "./style.css";

// ---- Card Data ----
const CARDS = [
  // Pack 1 – Protocolos Esenciales
  {
    id: 1,
    pack: 1,
    name: "DDoS",
    cost: "4 CPU, 1 AW",
    type: "attack",
    icon: "/vfx/ddos.svg",
    desc: "Causa 3 DC y aplica [Saturado].",
  },
  {
    id: 2,
    pack: 1,
    name: "Firewall",
    cost: "3 AW",
    type: "defense",
    icon: "/vfx/firewall.svg",
    desc: "Coloca [Bloqueo] en casilla adyacente.",
  },
  {
    id: 3,
    pack: 1,
    name: "Nmap",
    cost: "2 AW",
    type: "recon",
    icon: "/vfx/nmap.svg",
    desc: "Revela 1 carta oponente y 1 tipo Unidad.",
  },
  {
    id: 4,
    pack: 1,
    name: "Troyano",
    cost: "5 CPU",
    type: "attack",
    icon: "/vfx/trojan.svg",
    desc: "Causa 3 DC. Si destruye, reemplaza con [Host Principal].",
  },
  {
    id: 5,
    pack: 1,
    name: "SSL/TLS",
    cost: "3 CPU",
    type: "defense",
    icon: "/vfx/ssl.svg",
    desc: "Unidad ignora próximo DC. Remueve [Exposed].",
  },
  {
    id: 6,
    pack: 1,
    name: "Parche",
    cost: "2 AW",
    type: "utility",
    icon: "/icons/icon_gear.svg",
    desc: "Remueve estado negativo. Otorga +1 RL.",
  },
  {
    id: 7,
    pack: 1,
    name: "DNS Cache",
    cost: "1 CPU, 2 AW",
    type: "utility",
    icon: "/icons/icon_network.svg",
    desc: "Mueve Unidad aliada 3 casillas. Ignora [Bloqueo].",
  },
  {
    id: 8,
    pack: 1,
    name: "MITM",
    cost: "5 CPU, 1 AW",
    type: "attack",
    icon: "/vfx/mitm.svg",
    desc: "Oponente revela mano y no juega Defensa. Aplica [Exposed].",
  },
  {
    id: 9,
    pack: 1,
    name: "Ping",
    cost: "1 AW",
    type: "utility",
    icon: "/vfx/ping.svg",
    desc: "Mira siguiente carta del mazo o roba 1 Ataque extra.",
  },
  {
    id: 10,
    pack: 1,
    name: "Reiniciar Sistema",
    cost: "3 CPU",
    type: "defense",
    icon: "/icons/icon_gear.svg",
    desc: "Cura 2 HP. Remueve estados negativos.",
  },
  // Pack 2 – Propagación y Contención
  {
    id: 11,
    pack: 2,
    name: "Gusano",
    cost: "6 CPU",
    type: "attack",
    icon: "/vfx/worm.svg",
    desc: "Causa 2 DC. Si sobrevive, aplica [Infectada] adyacente.",
  },
  {
    id: 12,
    pack: 2,
    name: "Aislamiento Red",
    cost: "4 CPU, 3 AW",
    type: "defense",
    icon: "/icons/icon_shield.svg",
    desc: "Aísla Fila/Columna. [Infectadas] no propagan/atacan.",
  },
  {
    id: 13,
    pack: 2,
    name: "Ransomware",
    cost: "7 CPU",
    type: "attack",
    icon: "/vfx/ransomware.svg",
    desc: 'Aplica [Bloqueo de Archivos]. No usa Pasiva hasta "Pago".',
  },
  {
    id: 14,
    pack: 2,
    name: "Phishing",
    cost: "3 AW",
    type: "attack",
    icon: "/vfx/phishing.svg",
    desc: "Oponente descarta 1 carta. Si es Defensa, robas 2.",
  },
  {
    id: 15,
    pack: 2,
    name: "Sandbox",
    cost: "4 CPU",
    type: "defense",
    icon: "/vfx/sandbox.svg",
    desc: "Unidad ignora efectos de Malware por 1 turno.",
  },
  {
    id: 16,
    pack: 2,
    name: "Zero-Day",
    cost: "8 CPU",
    type: "attack",
    icon: "/vfx/zeroday.svg",
    desc: "Causa 5 DC, ignora RL. Un solo uso.",
  },
  {
    id: 17,
    pack: 2,
    name: "Proxy Inverso",
    cost: "2 AW, 2 CPU",
    type: "defense",
    icon: "/vfx/proxy.svg",
    desc: "Refleja primer DC de vuelta al atacante.",
  },
  {
    id: 18,
    pack: 2,
    name: "Sniffer",
    cost: "4 AW",
    type: "recon",
    icon: "/vfx/sniffer.svg",
    desc: "Roba 2 cartas. Si hay Ataque en mano, 1 DC a Núcleo.",
  },
  {
    id: 19,
    pack: 2,
    name: "Honeypot",
    cost: "5 AW",
    type: "defense",
    icon: "/vfx/honeypot.svg",
    desc: "Coloca token [Trampa]. Unidad enemiga recibe 2 DC.",
  },
  {
    id: 20,
    pack: 2,
    name: "Antivirus",
    cost: "3 CPU, 1 AW",
    type: "defense",
    icon: "/vfx/antivirus.svg",
    desc: "Destruye cualquier token [Infectada] en tablero.",
  },
  // Pack 3 – Reconocimiento y Servicios
  {
    id: 21,
    pack: 3,
    name: "Hashcat",
    cost: "4 AW",
    type: "attack",
    icon: "/icons/icon_lock.svg",
    desc: "Adivina mano oponente. Si acierta 1, causa 2 DC.",
  },
  {
    id: 22,
    pack: 3,
    name: "Actualización",
    cost: "4 CPU",
    type: "utility",
    icon: "/icons/icon_gear.svg",
    desc: "Elige Unidad. Si tiene estado negativo, remueve. +2 RL temp.",
  },
  {
    id: 23,
    pack: 3,
    name: "IP Spoofing",
    cost: "3 AW",
    type: "attack",
    icon: "/vfx/ip_spoof.svg",
    desc: "Juega siguiente Ataque como de Unidad adyacente oponente.",
  },
  {
    id: 24,
    pack: 3,
    name: "VPN",
    cost: "4 CPU",
    type: "utility",
    icon: "/vfx/vpn.svg",
    desc: "Unidad es [Invisible] por 1 turno.",
  },
  {
    id: 25,
    pack: 3,
    name: "Servidor HTTP",
    cost: "1 AW",
    type: "utility",
    icon: "/vfx/http_server.svg",
    desc: "Coloca token [Servicio] (+1 AW al inicio turno).",
  },
  {
    id: 26,
    pack: 3,
    name: "ARP Poisoning",
    cost: "3 AW",
    type: "attack",
    icon: "/vfx/arp_poison.svg",
    desc: "Unidades enemigas adyacentes a Hacker quedan [Fijado].",
  },
  {
    id: 27,
    pack: 3,
    name: "IDS",
    cost: "3 CPU",
    type: "defense",
    icon: "/vfx/ids.svg",
    desc: "Si oponente juega Ataque, roba 1 carta.",
  },
  {
    id: 28,
    pack: 3,
    name: "Lidar Activo",
    cost: "5 AW",
    type: "recon",
    icon: "/vfx/lidar.svg",
    desc: "Elige Fila/Columna: revela todas las cartas oponente.",
  },
  {
    id: 29,
    pack: 3,
    name: "SSH",
    cost: "2 CPU",
    type: "utility",
    icon: "/vfx/ssh.svg",
    desc: "Mueve Hacker a cualquier Punto de Acceso aliado.",
  },
  {
    id: 30,
    pack: 3,
    name: "Dict Attack",
    cost: "2 CPU",
    type: "attack",
    icon: "/vfx/dict_attack.svg",
    desc: "Adivina carta más costosa. Si acierta, 1 DC extra.",
  },
  // Pack 4 – Explotación y Persistencia
  {
    id: 31,
    pack: 4,
    name: "Spear Phishing",
    cost: "4 CPU",
    type: "attack",
    icon: "/vfx/spear_phish.svg",
    desc: "Causa 3 DC. Si oponente no tiene Utilidad, 1 DC extra.",
  },
  {
    id: 32,
    pack: 4,
    name: "Keylogger",
    cost: "5 CPU",
    type: "attack",
    icon: "/vfx/keylogger.svg",
    desc: "Aplica [Registro]. Al inicio turno, roba 1 AW oponente.",
  },
  {
    id: 33,
    pack: 4,
    name: "C&C",
    cost: "4 CPU, 4 AW",
    type: "attack",
    icon: "/vfx/cnc.svg",
    desc: "Coloca [C&C]. Unidades [Infectadas] ganan +1 HP por turno.",
  },
  {
    id: 34,
    pack: 4,
    name: "XSS",
    cost: "4 AW",
    type: "attack",
    icon: "/vfx/xss.svg",
    desc: "Causa 2 DC a todas Unidades enemigas misma Fila Hacker.",
  },
  {
    id: 35,
    pack: 4,
    name: "Rootkit",
    cost: "6 CPU",
    type: "attack",
    icon: "/vfx/rootkit.svg",
    desc: "Coloca [Persistencia]. No puede ser atacada o limpiada.",
  },
  {
    id: 36,
    pack: 4,
    name: "Tor",
    cost: "4 AW",
    type: "utility",
    icon: "/vfx/tor.svg",
    desc: "Hacker se mueve 2 casillas extra. Ignora Bloqueo Firewall.",
  },
  {
    id: 37,
    pack: 4,
    name: "Forense",
    cost: "5 CPU",
    type: "utility",
    icon: "/vfx/forensics.svg",
    desc: "Mira descarte oponente. Devuelve 1 Defensa a tu mano.",
  },
  {
    id: 38,
    pack: 4,
    name: "Payload",
    cost: "5 CPU, 2 AW",
    type: "attack",
    icon: "/vfx/payload.svg",
    desc: "Causa 4 DC. Si destruye, Núcleo enemigo recibe 1 DC.",
  },
  {
    id: 39,
    pack: 4,
    name: "Ing. Inversa",
    cost: "3 CPU",
    type: "utility",
    icon: "/vfx/reverse_eng.svg",
    desc: "Elige Ataque descarte enemigo: puedes jugarla (+2 costo).",
  },
  {
    id: 40,
    pack: 4,
    name: "No Pago",
    cost: "3 CPU",
    type: "defense",
    icon: "/vfx/no_ransom.svg",
    desc: "Si juegas después Ransomware, destruye [Bloqueo de Archivos].",
  },
  // Pack 5 – Hardening y Compliance
  {
    id: 41,
    pack: 5,
    name: "WAF",
    cost: "4 CPU",
    type: "defense",
    icon: "/vfx/waf.svg",
    desc: "Reduce en 2 el daño de Ataques de Scripting (XSS, SQLi).",
  },
  {
    id: 42,
    pack: 5,
    name: "Backup",
    cost: "6 AW",
    type: "defense",
    icon: "/vfx/backup.svg",
    desc: "Devuelve una Unidad destruida (no Núcleo) a tu mano.",
  },
  {
    id: 43,
    pack: 5,
    name: "SQL Injection",
    cost: "6 CPU, 1 AW",
    type: "attack",
    icon: "/vfx/sqli.svg",
    desc: "Causa 4 DC. Si es Servidor, no puede jugar Defensa siguiente turno.",
  },
  {
    id: 44,
    pack: 5,
    name: "MFA",
    cost: "5 AW",
    type: "defense",
    icon: "/vfx/mfa.svg",
    desc: "Si Hacker es objetivo de Ataque, reduce el DC en 2.",
  },
  {
    id: 45,
    pack: 5,
    name: "Hardening",
    cost: "4 CPU",
    type: "defense",
    icon: "/vfx/hardening.svg",
    desc: "Otorga +1 RL permanente (máximo 4).",
  },
  {
    id: 46,
    pack: 5,
    name: "Fuzzing",
    cost: "3 CPU, 2 AW",
    type: "recon",
    icon: "/vfx/fuzzing.svg",
    desc: "Elige Ataque/Defensa oponente. Si costo par, devuelve a mazo.",
  },
  {
    id: 47,
    pack: 5,
    name: "Botnet",
    cost: "7 CPU",
    type: "attack",
    icon: "/vfx/botnet.svg",
    desc: "Causa 2 DC a todas las Unidades enemigas en tablero.",
  },
  {
    id: 48,
    pack: 5,
    name: "Criptografía",
    cost: "5 AW",
    type: "defense",
    icon: "/vfx/crypto.svg",
    desc: "Unidad no puede ser objetivo de Reconocimiento (2 turnos).",
  },
  {
    id: 49,
    pack: 5,
    name: "Compliance",
    cost: "4 CPU, 1 AW",
    type: "utility",
    icon: "/vfx/compliance.svg",
    desc: "Roba 1 carta. Si es Defensa, revela mano oponente.",
  },
  {
    id: 50,
    pack: 5,
    name: "SCADA",
    cost: "5 CPU",
    type: "utility",
    icon: "/vfx/scada.svg",
    desc: "Coloca Unidad de Control (+1 HP a Núcleo al inicio turno).",
  },
];

// ---- Utility: SVG icon filter by type ----
const TYPE_FILTER = {
  attack: "invert(50%) sepia(100%) saturate(4000%) hue-rotate(320deg)",
  defense: "invert(75%) sepia(80%) saturate(400%) hue-rotate(160deg)",
  utility: "invert(90%) sepia(100%) saturate(800%) hue-rotate(10deg)",
  recon: "invert(60%) sepia(100%) saturate(1000%) hue-rotate(230deg)",
};

// ---- Render Cards ----
function renderCards(packFilter) {
  const grid = document.getElementById("cards-grid");
  if (!grid) return;
  const filtered =
    packFilter === "all"
      ? CARDS
      : CARDS.filter((c) => c.pack === parseInt(packFilter));
  grid.innerHTML = "";
  filtered.forEach((card, i) => {
    const el = document.createElement("div");
    const typeClass = ["attack", "defense", "utility", "recon"].includes(
      card.type,
    )
      ? card.type
      : "utility";
    el.className = `card-item type-${typeClass}`;
    el.style.animationDelay = `${(i % 20) * 30}ms`;
    el.title = `${card.name}: ${card.desc}`;
    const iconFilter = TYPE_FILTER[card.type] || TYPE_FILTER.utility;
    el.innerHTML = `
      <div class="card-type-badge"></div>
      <div class="card-icon-wrap">
        <img src="${card.icon}" alt="${card.name}" loading="lazy" style="filter: ${iconFilter}" onerror="this.style.display='none'" />
      </div>
      <div class="card-id">#${String(card.id).padStart(2, "0")} P${card.pack}</div>
      <div class="card-name">${card.name}</div>
      <div class="card-cost">
        ${card.cost.includes("CPU") ? `<span class="cost-cpu">⬡ ${card.cost.match(/(\d+) CPU/)?.[1]} CPU</span>` : ""}
        ${card.cost.includes("AW") ? `<span class="cost-aw">⬢ ${card.cost.match(/(\d+) AW/)?.[1]} AW</span>` : ""}
      </div>
    `;
    grid.appendChild(el);
  });
}

// ---- Pack Tabs ----
function initPackTabs() {
  const tabs = document.querySelectorAll(".pack-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderCards(tab.dataset.pack);
    });
  });
  renderCards("all");
}

// ---- Particles ----
function createParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  const count = 40;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = `${Math.random() * 100}%`;
    p.style.width = p.style.height = `${Math.random() * 2 + 1}px`;
    p.style.animationDuration = `${Math.random() * 6 + 4}s`;
    p.style.animationDelay = `${Math.random() * 6}s`;
    const type = Math.random();
    if (type < 0.3) p.style.background = "#00e5ff";
    else if (type < 0.5) p.style.background = "#ff1744";
    container.appendChild(p);
  }
}

// ---- Navbar scroll ----
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (!navbar) return;
  window.addEventListener(
    "scroll",
    () => {
      navbar.classList.toggle("scrolled", window.scrollY > 60);
    },
    { passive: true },
  );
  toggle?.addEventListener("click", () => {
    links?.classList.toggle("open");
  });
  // Close on link click
  links?.querySelectorAll(".nav-link").forEach((a) => {
    a.addEventListener("click", () => links.classList.remove("open"));
  });
}

// ---- Footer terminal typer ----
function initTerminal() {
  const el = document.getElementById("footer-terminal-text");
  if (!el) return;
  const messages = [
    '> system.boot("hackwars_v1.0")',
    "> loading protocol_cards...",
    "> 50 cartas loaded OK",
    "> waiting for players...",
    "> connection established_",
  ];
  let msgIdx = 0;
  let charIdx = 0;
  let typing = true;
  const type = () => {
    const msg = messages[msgIdx];
    if (typing) {
      el.textContent = msg.slice(0, ++charIdx);
      if (charIdx >= msg.length) {
        typing = false;
        setTimeout(type, 2000);
        return;
      }
    } else {
      el.textContent = msg.slice(0, --charIdx);
      if (charIdx === 0) {
        typing = true;
        msgIdx = (msgIdx + 1) % messages.length;
      }
    }
    setTimeout(type, typing ? 60 : 25);
  };
  type();
}

// ---- Scroll-reveal ----
function initScrollReveal() {
  const els = document.querySelectorAll(
    ".feature-card, .concept-card, .rm-phase, .phase, .resource-item, .role-card, .tech-item",
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );

  els.forEach((el, i) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = `opacity 0.5s ${i * 0.06}s ease, transform 0.5s ${i * 0.06}s ease`;
    observer.observe(el);
  });
}

// ---- Active nav link ----
function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-link");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((l) => {
            l.style.color =
              l.getAttribute("href") === `#${id}` ? "var(--green)" : "";
          });
        }
      });
    },
    { threshold: 0.4 },
  );
  sections.forEach((s) => observer.observe(s));
}

// ---- Init ----
document.addEventListener("DOMContentLoaded", () => {
  createParticles();
  initNavbar();
  initPackTabs();
  initTerminal();
  initScrollReveal();
  initActiveNav();
});
