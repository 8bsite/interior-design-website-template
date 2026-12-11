// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:method
  motionKit.scene('method', () => {
    const method = document.getElementById('method');
    const tiles = [...method.querySelectorAll('.method__tile')];
    motionKit.measure(() => {
      const top = motionKit.box(method).y;
      tiles.forEach(tile => tile.classList.toggle('is-late', motionKit.box(tile).y - top >= innerHeight * .75));
    });
  });

  // scene-script:alphabet
  motionKit.scene('alphabet', () => {
    const section = document.getElementById('alphabet');
    const glyphs = [...section.querySelectorAll('.alphabet__g')];
    const letters = glyphs.map(glyph => glyph.textContent.trim());
    const entries = [...section.querySelectorAll('.alphabet__entry')].map(entry => ({ entry, index: letters.indexOf(entry.querySelector('.alphabet__letter').textContent.trim()) })).filter(item => item.index > -1);
    if (!entries.length) return;
    const marked = new Set(entries.map(item => item.index));
    const width = 2.6;
    const last = glyphs.map(() => -1);
    let centres = [];
    const headAt = line => {
      if (line <= centres[0]) return entries[0].index - (centres[0] - line) / 60;
      for (let i = 0; i < centres.length - 1; i++) {
        if (line < centres[i + 1]) return entries[i].index + (line - centres[i]) / (centres[i + 1] - centres[i]) * (entries[i + 1].index - entries[i].index);
      }
      return entries[entries.length - 1].index + (line - centres[centres.length - 1]) / 60;
    };
    const render = () => {
      const head = headAt(scrollY + innerHeight * .55);
      glyphs.forEach((glyph, index) => {
        const near = Math.max(0, 1 - Math.abs(index - head) / width);
        const amount = Math.round(near * near * (3 - 2 * near) * 100) / 100;
        if (amount === last[index]) return;
        last[index] = amount;
        glyph.style.fontStretch = `${50 + 35 * amount}%`;
        if (marked.has(index)) {
          glyph.style.setProperty('--alphabet-dot', amount.toFixed(2));
          glyph.style.color = amount > .45 ? 'var(--color-5)' : '';
        }
      });
      entries.forEach(({ entry, index }) => entry.classList.toggle('is-reading', Math.abs(index - head) < .5));
    };
    motionKit.measure(() => {
      centres = entries.map(({ entry }) => { const box = entry.getBoundingClientRect(); return box.top + scrollY + box.height / 2; });
      render();
    });
    motionKit.track(section, 'top bottom', 'bottom top', render);
  });

  // scene-script:rooms
  motionKit.scene('rooms', () => {
    const section = document.getElementById('rooms');
    const stage = section.querySelector('.rooms__stage');
    const head = section.querySelector('.rooms__head');
    const sheet = section.querySelector('.rooms__sheet');
    const photos = [...section.querySelectorAll('.rooms__photo')];
    const phone = matchMedia('(max-width: 800px)');
    const spotsPhone = [[.3, .14, -11, 1.35], [.78, .3, 13, 1.05], [.45, .5, -6, 1.6], [.18, .72, 10, 1.1], [.82, .8, -13, 1.25], [.5, .95, 7, .95]];
    const spotsWide = [[.36, .2, -12, 1.55], [.86, .16, 10, .9], [.6, .52, -5, 1.85], [.13, .84, 14, 1.1], [.9, .78, -9, 1.3], [.45, .88, 7, .85]];
    motionKit.measure(() => {
      const spots = phone.matches ? spotsPhone : spotsWide;
      const box = motionKit.box(phone.matches ? sheet : stage);
      const headBox = motionKit.box(head);
      motionKit.set(section, { '--rooms-sheet-y': `${headBox.y + headBox.h + parseFloat(getComputedStyle(stage).rowGap) - motionKit.box(section).y}px` });
      photos.forEach((photo, index) => {
        const spot = spots[index % spots.length];
        const frame = motionKit.box(photo.parentElement);
        motionKit.set(photo, {
          '--rooms-x': `${box.x + spot[0] * box.w - (frame.x + frame.w / 2)}px`,
          '--rooms-y': `${box.y + spot[1] * box.h - (frame.y + frame.h / 2)}px`,
          '--rooms-r': `${spot[2]}deg`,
          '--rooms-s': spot[3]
        });
      });
    });
  });

  // scene-script:light
  motionKit.scene('light', () => {
    const section = document.getElementById('light');
    const hours = [...section.querySelectorAll('.light__hour')];
    motionKit.track(section.querySelector('.light__wall'), 'top 80%', 'bottom 20%', progress => {
      const now = Math.min(hours.length - 1, Math.round(progress * (hours.length - 1)));
      hours.forEach((hour, index) => hour.classList.toggle('is-now', index === now));
    });
  });

  // scene-script:sittings
  motionKit.scene('sittings', () => {
    const chain = document.querySelector('#sittings .sittings__chain');
    const rings = [...chain.querySelectorAll('.sittings__slide')].map(slide => {
      const line = slide.querySelector('.sittings__line');
      return { pip: slide.querySelector('.sittings__pip'), cx: Number(line.getAttribute('cx')), cy: Number(line.getAttribute('cy')), r: Number(line.getAttribute('r')) };
    });
    const home = rings[0].cx;
    const total = 1 + (rings.length - 1) * .06;
    const inOut = t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
    motionKit.track(chain, 'top 88%', 'bottom 30%', progress => rings.forEach((ring, index) => {
      const distance = ring.cx - home;
      const from = distance ? -distance / ring.r : -Math.PI / 2;
      const angle = from * (1 - inOut(Math.min(1, Math.max(0, progress * total - index * .06))));
      ring.pip.setAttribute('cx', (ring.cx + ring.r * Math.sin(angle)).toFixed(2));
      ring.pip.setAttribute('cy', (ring.cy - ring.r * Math.cos(angle)).toFixed(2));
    }));
  });
}
