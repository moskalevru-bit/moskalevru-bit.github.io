(() => {
  "use strict";
  const dataNode = document.getElementById("data");
  if (!dataNode) return;
  const D = JSON.parse(dataNode.textContent);
  const cases = D.cases || [];
  const $ = (id) => document.getElementById(id);

  // Тексты
  const first = (D.name || "Александр").split(" ")[0];
  const initial = (D.name || "?").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const ava = D.photo ? `<img src="${D.photo}" alt="">` : `<b>${initial}</b>`;
  const hat = '<svg class="santa-hat" viewBox="0 0 100 80" aria-hidden="true"><path d="M18 55C20 29 39 11 57 15c17 4 23 18 25 33 3 6 8 6 11 1 1 14-12 22-29 17-15-5-31-7-46-11Z" fill="#d62839"/><path d="M10 51c20-8 44-3 70 3 8 2 13 2 17-2 0 12-13 20-28 17-21-4-39-7-59-18Z" fill="#fbf8ff"/><path d="M8 51c20-8 45-3 69 3 9 2 14 1 18-3" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="92" cy="47" r="9" fill="#fff"/></svg>';
  const hello = $("hello");
  if (hello) hello.innerHTML = `${ava}${hat}<span>Привет, меня зовут ${first}</span>`;
  if ($("lead")) $("lead").textContent = D.lead || "Соберу готовое демо Вашего сайта до разговора - Вы смотрите, оцениваете и принимаете решение.";
  if ($("worksNote")) $("worksNote").textContent = "Демонстрационные проекты: так выглядят сайты, которые я собираю для Вас. Направления и тематика бизнесов под любой запрос.";

  // Сцена: планшет + три телефона, живая смена
  const fan = $("fan");
  if (fan) {
    fan.innerHTML = '<div class="device-stage" id="deviceStage"></div>';
    const stage = $("deviceStage");
    const stageCases = cases.filter((c) => c.mobile && c.desktop);
    const visualCases = stageCases.length ? stageCases : cases;
    let index = 0;
    const cycle = () => {
      if (!visualCases.length) return;
      const tabletCase = visualCases[index % visualCases.length];
      const leftCase = visualCases[(index + 1) % visualCases.length];
      const centerCase = visualCases[(index + 2) % visualCases.length];
      const rightCase = visualCases[(index + 3) % visualCases.length];
      const tabletImage = tabletCase.desktop || tabletCase.mobile || "";
      const leftImage = leftCase.mobile || leftCase.desktop || "";
      const centerImage = centerCase.mobile || centerCase.desktop || "";
      const rightImage = rightCase.mobile || rightCase.desktop || "";
      stage.innerHTML = `
        <div class="tablet"><div class="tablet__screen"><img src="${tabletImage}" alt="${tabletCase.title || "Сайт"}"></div></div>
        <div class="phone-fan phone-fan--left"><div class="phone-fan__screen"><img style="--dur:22s" src="${leftImage}" alt="${leftCase.title || "Сайт"} на телефоне"></div></div>
        <div class="phone-fan phone-fan--center"><div class="phone-fan__screen"><img style="--dur:26s" src="${centerImage}" alt="${centerCase.title || "Сайт"} на телефоне"></div></div>
        <div class="phone-fan phone-fan--right"><div class="phone-fan__screen"><img style="--dur:30s" src="${rightImage}" alt="${rightCase.title || "Сайт"} на телефоне"></div></div>`;
      index += 1;
    };
    cycle();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInterval(cycle, 5200);
    }
  }

  // Иконки и ссылки
  const icons = {
    telegram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.6 20c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.2-8.3c.4-.4-.1-.6-.6-.2L6 13.6l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.5 3c.9-.3 1.7.2 1.4 1.3z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.1c-.2.7-1.4 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-3.2-1.1-5.3-4.3-5.4-4.5-.2-.2-1.3-1.7-1.3-3.3s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.6.4.1.1.1.7-.1 1.4z"/></svg>',
    max: '<img class="max-logo" src="assets/max-logo.png" alt="MAX">'
  };
  const M = D.messengers || {};
  const msg = D.message || "Здравствуйте! Хочу заказать сайт.";
  const enc = encodeURIComponent(msg);
  const links = [];
  if (M.telegram) links.push({ k: "telegram", label: "Telegram", href: `https://t.me/${String(M.telegram).replace(/^@|https?:\/\/t\.me\//g, "")}?text=${enc}` });
  if (M.whatsapp) links.push({ k: "whatsapp", label: "WhatsApp", href: `https://wa.me/${String(M.whatsapp).replace(/\D/g, "")}?text=${enc}` });
  if (M.max) links.push({ k: "max", label: "MAX", href: M.max, copy: true });

  const rail = document.createElement("aside");
  rail.className = "messenger-rail";
  rail.setAttribute("aria-label", "Написать в мессенджере");
  rail.innerHTML = links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener" data-network="${l.k}" title="${l.label}" ${l.copy ? "data-copy" : ""}>${icons[l.k]}<span class="sr-only">${l.label}</span></a>`).join("");
  document.body.appendChild(rail);

  document.querySelectorAll(".cta a").forEach((a) => {
    const href = a.href || "";
    if (href.includes("t.me/")) a.dataset.network = "telegram";
    else if (href.includes("wa.me/")) a.dataset.network = "whatsapp";
    else if (href.includes("max.ru/")) {
      a.dataset.network = "max";
      a.innerHTML = `${icons.max}<span>${a.textContent.trim() || "MAX"}</span>`;
    }
  });

  // Частицы
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = "eager"; });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    const canvas = document.createElement("canvas");
    canvas.id = "bg-particles";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);
    const ctx = canvas.getContext("2d");
    if (ctx) {
      let w = 0, h = 0, dpr = 1;
      const particles = [];
      const pointer = { x: innerWidth * .5, y: innerHeight * .45, active: false };
      const count = () => (innerWidth < 700 ? 78 : 150);
      const resize = () => {
        dpr = Math.min(devicePixelRatio || 1, 2);
        w = innerWidth; h = innerHeight;
        canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
        canvas.style.width = w + "px"; canvas.style.height = h + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        particles.length = 0;
        for (let i = 0; i < count(); i += 1) {
          particles.push({
            x: Math.random() * w, y: Math.random() * h,
            r: Math.random() * 4.4 + 3.2,
            vx: (Math.random() - .5) * .2, vy: (Math.random() - .5) * .2,
            a: Math.random() * .5 + .38,
            phase: Math.random() * Math.PI * 2,
            rot: Math.random() * Math.PI * 2,
            spin: (Math.random() - .5) * .7,
            orbitR: 20 + Math.random() * 220,
            orbitAngle: Math.random() * Math.PI * 2,
            orbitSpeed: (Math.random() * .55 + .18) * (Math.random() < .5 ? -1 : 1),
            orbitY: .48 + Math.random() * .32,
            follow: Math.random() < .72,
            hue: Math.random() < .52 ? "255,255,255" : (Math.random() < .58 ? "92,55,210" : "154,112,255"),
          });
        }
      };
      const followPointer = (event) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
      };
      addEventListener("pointermove", followPointer, { passive: true });
      addEventListener("pointerdown", followPointer, { passive: true });
      addEventListener("pointerleave", () => { pointer.active = false; });
      const tick = () => {
        ctx.clearRect(0, 0, w, h);
        const t = performance.now() / 2600;
        for (const p of particles) {
          if (pointer.active && p.follow) {
            const angle = p.orbitAngle + t * p.orbitSpeed;
            const targetX = pointer.x + Math.cos(angle) * p.orbitR + Math.sin(t * 1.7 + p.phase) * 10;
            const targetY = pointer.y + Math.sin(angle) * p.orbitR * p.orbitY + Math.cos(t * 1.3 + p.phase) * 10;
            p.vx += (targetX - p.x) * .012;
            p.vy += (targetY - p.y) * .012;
            p.vx += (Math.random() - .5) * .11;
            p.vy += (Math.random() - .5) * .11;
          } else {
            p.vx += Math.cos(p.phase + t * .7) * .0025;
            p.vy += Math.sin(p.phase + t * .6) * .0025;
          }
          p.vx *= .942; p.vy *= .942;
          const speed = Math.hypot(p.vx, p.vy);
          if (speed > 4.2) { p.vx = (p.vx / speed) * 4.2; p.vy = (p.vy / speed) * 4.2; }
          p.x += p.vx; p.y += p.vy;
          if (p.x < -12) p.x = w + 12; if (p.x > w + 12) p.x = -12;
          if (p.y < -12) p.y = h + 12; if (p.y > h + 12) p.y = -12;
          const twinkle = .72 + .28 * Math.sin(t + p.phase);
          const alpha = p.a * twinkle;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot + t * p.spin);
          ctx.strokeStyle = `rgba(${p.hue},${alpha})`;
          ctx.fillStyle = `rgba(${p.hue},${alpha})`;
          ctx.lineWidth = p.r > 5.2 ? 1.4 : 1;
          ctx.lineCap = "round";
          for (let arm = 0; arm < 6; arm += 1) {
            ctx.rotate(Math.PI / 3);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -p.r);
            ctx.stroke();
            if (p.r > 3.2) {
              ctx.beginPath();
              ctx.moveTo(0, -p.r * .58);
              ctx.lineTo(-p.r * .3, -p.r * .82);
              ctx.moveTo(0, -p.r * .58);
              ctx.lineTo(p.r * .3, -p.r * .82);
              ctx.stroke();
            }
          }
          ctx.beginPath();
          ctx.arc(0, 0, Math.max(.7, p.r * .16), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.shadowBlur = 0;
        requestAnimationFrame(tick);
      };
      addEventListener("resize", resize, { passive: true });
      resize(); requestAnimationFrame(tick);
    }
  }
})();
