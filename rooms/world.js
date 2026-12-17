/* <------------------------------------------------------------------------>
   ARQUIVO: rooms/world.js
   NOSSO CHALÉ: registro dos cômodos e geometria da casa (sem desenho e sem DOM).

   O que faz: guarda a lista de cômodos (cada um registrado por rooms/<id>.js),
              calcula as paredes sólidas (com os vãos das portas), as
              colisões dos móveis provisórios, as luzes e as interações em
              coordenadas do MUNDO, e confere se as portas se encaixam.
   Para alterar: tamanho/posição de um cômodo e suas portas ficam no próprio
                 arquivo do cômodo (rooms/cozinha.js etc.). Aqui só mudam as
                 regras gerais (espessura das paredes, validação).

   COORDENADAS: o mundo tem a origem (0,0) no canto da SALA PRINCIPAL, que
   continua exatamente onde sempre esteve (0,0 a 512,352). Os outros cômodos
   ficam em volta (x ou y negativos/maiores). Dentro de cada cômodo, os dados
   (móveis, portas, luzes) usam coordenadas LOCAIS: (0,0) = canto superior
   esquerdo do cômodo. As funções daqui devolvem sempre coordenadas do mundo.

   MAPA DESTE ARQUIVO (procure com Ctrl+F, ex.: [WD-02])
   [WD-01] REGISTRO DOS CÔMODOS (add, room, bounds, roomAt)
   [WD-02] PORTAS E PAREDES SÓLIDAS (doorRect, wallSolids)
   [WD-03] MÓVEIS, LUZES E INTERAÇÕES EM COORDENADAS DO MUNDO
   [WD-04] VALIDAÇÃO (validate)
   <------------------------------------------------------------------------> */
(function () {
  'use strict';
  const root = typeof window !== 'undefined' ? window : globalThis;

  // <--- [WD-01] Registro dos cômodos (add, room, bounds, roomAt) --->
  const World = {
    rooms: {},       // id -> cômodo
    order: [],       // ids, na ordem em que foram registrados

    /** Registra um cômodo. Campos: id, name, x, y, w, h (mundo), wall (altura da parede do fundo),
     *  side, bottom, doors, props, interactions, lights, windows, views, theme. */
    add(def) {
      if (!def || !def.id) throw new Error('cômodo sem id');
      if (this.rooms[def.id]) throw new Error('cômodo repetido: ' + def.id);
      const r = Object.assign({
        name: def.id, wall: 104, side: 12, bottom: 16,
        doors: [], props: [], interactions: [], lights: [], windows: [], views: [], theme: {}
      }, def);
      this.rooms[r.id] = r;
      this.order.push(r.id);
      return r;
    },
    room(id) { return this.rooms[id]; },
    list() { return this.order.map(id => this.rooms[id]); },

    /** Retângulo que contém a casa inteira (limites da câmera e da posição dos jogadores). */
    bounds() {
      const rs = this.list();
      const x0 = Math.min(...rs.map(r => r.x)), y0 = Math.min(...rs.map(r => r.y));
      const x1 = Math.max(...rs.map(r => r.x + r.w)), y1 = Math.max(...rs.map(r => r.y + r.h));
      return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    },

    /** Em qual cômodo está o ponto (x, y) do mundo (ou null). */
    roomAt(x, y) {
      for (const r of this.list()) if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r;
      return null;
    },

    // <--- [WD-02] Portas e paredes sólidas (doorRect, wallSolids) --->
    /** Retângulo da porta em coordenadas LOCAIS do cômodo: atravessa a espessura da parede. */
    doorRect(r, d) {
      if (d.side === 'left') return { x: 0, y: d.pos, w: r.side, h: d.size };
      if (d.side === 'right') return { x: r.w - r.side, y: d.pos, w: r.side, h: d.size };
      if (d.side === 'top') return { x: d.pos, y: 0, w: d.size, h: r.wall };
      return { x: d.pos, y: r.h - r.bottom, w: d.size, h: r.bottom };      // 'bottom'
    },
    /** Todas as portas da casa, com o retângulo em coordenadas do mundo. */
    doors() {
      const out = [];
      for (const r of this.list()) for (const d of r.doors) {
        const lr = this.doorRect(r, d);
        out.push({ from: r.id, to: d.to, side: d.side, rect: { x: r.x + lr.x, y: r.y + lr.y, w: lr.w, h: lr.h } });
      }
      return out;
    },

    /** Paredes do cômodo como retângulos sólidos (mundo), deixando um vão em cada porta. */
    wallSolids(id) {
      const r = this.rooms[id], out = [];
      const gaps = (side) => r.doors.filter(d => d.side === side).map(d => [d.pos, d.pos + d.size]);
      const strips = (len, gs) => {
        gs = gs.slice().sort((a, b) => a[0] - b[0]);
        const res = []; let cur = 0;
        for (const [a, b] of gs) { if (a > cur) res.push([cur, a]); cur = Math.max(cur, b); }
        if (cur < len) res.push([cur, len]);
        return res;
      };
      for (const [a, b] of strips(r.w, gaps('top'))) out.push({ x: r.x + a, y: r.y, w: b - a, h: r.wall });
      for (const [a, b] of strips(r.w, gaps('bottom'))) out.push({ x: r.x + a, y: r.y + r.h - r.bottom, w: b - a, h: r.bottom });
      for (const [a, b] of strips(r.h, gaps('left'))) out.push({ x: r.x, y: r.y + a, w: r.side, h: b - a });
      for (const [a, b] of strips(r.h, gaps('right'))) out.push({ x: r.x + r.w - r.side, y: r.y + a, w: r.side, h: b - a });
      return out;
    },

    // <--- [WD-03] Móveis, luzes e interações em coordenadas do mundo --->
    /** Colisão dos móveis provisórios. `solid`: true (metade de baixo do objeto), um retângulo
     *  em coordenadas locais, uma lista deles, ou ausente/false (sem colisão). */
    propSolids(id) {
      const r = this.rooms[id], out = [];
      for (const p of r.props) {
        if (!p.solid) continue;
        const list = p.solid === true
          ? [{ x: p.x, y: p.y + Math.round(p.h * .55), w: p.w, h: p.h - Math.round(p.h * .55) }]
          : Array.isArray(p.solid) ? p.solid : [p.solid];
        for (const s of list) out.push({ x: r.x + s.x, y: r.y + s.y, w: s.w, h: s.h });
      }
      return out;
    },
    /** Paredes + móveis de um cômodo. */
    solids(id) { return this.wallSolids(id).concat(this.propSolids(id)); },

    /** Luzes do cômodo no mundo; cada uma só ilumina dentro do próprio cômodo (clip). */
    lights(id) {
      const r = this.rooms[id], clip = { x: r.x, y: r.y, w: r.w, h: r.h };
      return r.lights.map(l => Object.assign({}, l, { x: r.x + l.x, y: r.y + l.y, clip, room: id }));
    },
    /** Janelas e vistas do cômodo no mundo. */
    windows(id) {
      const r = this.rooms[id];
      return r.windows.map(w => Object.assign({}, w, { x: r.x + w.x, y: r.y + w.y, room: id }));
    },
    views(id) {
      const r = this.rooms[id];
      return r.views.map(w => Object.assign({}, w, { x: r.x + w.x, y: r.y + w.y, room: id }));
    },
    /** Interações do cômodo: { id, room, zone (mundo), say: [textos] }. */
    interactions(id) {
      const r = this.rooms[id];
      return r.interactions.map(it => ({
        id: id + ':' + it.id, room: id, say: it.say,
        zone: { x: r.x + it.x, y: r.y + it.y, w: it.w, h: it.h }
      }));
    },

    // <--- [WD-04] Validação (validate) --->
    /** Confere o mapa e devolve a lista de problemas (vazia = tudo certo). */
    validate() {
      const bad = [], rs = this.list();
      for (const a of rs) {
        for (const b of rs) {
          if (a.id >= b.id) continue;
          if (a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y) bad.push(`${a.id} e ${b.id} se sobrepõem`);
        }
        for (const d of a.doors) {
          const b = this.rooms[d.to];
          if (!b) { bad.push(`${a.id}: porta para cômodo inexistente "${d.to}"`); continue; }
          if (d.size < 40) bad.push(`${a.id}: porta ${d.side} estreita demais (${d.size})`);
          const horiz = d.side === 'left' || d.side === 'right';
          if (horiz && (d.pos < a.wall || d.pos + d.size > a.h - a.bottom)) bad.push(`${a.id}: porta ${d.side} fora da parede lateral`);
          if (!horiz && (d.pos < a.side || d.pos + d.size > a.w - a.side)) bad.push(`${a.id}: porta ${d.side} fora da parede`);
          const opp = { left: 'right', right: 'left', top: 'bottom', bottom: 'top' }[d.side];
          const back = b.doors.find(e => e.side === opp && e.to === a.id);
          if (!back) { bad.push(`${a.id} → ${b.id}: falta a porta de volta`); continue; }
          const start = horiz ? a.y + d.pos : a.x + d.pos, bstart = horiz ? b.y + back.pos : b.x + back.pos;
          if (start !== bstart || d.size !== back.size) bad.push(`${a.id} → ${b.id}: as portas não se alinham`);
          const touch = d.side === 'right' ? a.x + a.w === b.x : d.side === 'left' ? b.x + b.w === a.x
            : d.side === 'bottom' ? a.y + a.h === b.y : b.y + b.h === a.y;
          if (!touch) bad.push(`${a.id} → ${b.id}: os cômodos não se encostam`);
        }
        for (const p of a.props) {
          if (p.x < 0 || p.y < 0 || p.x + p.w > a.w || p.y + p.h > a.h) bad.push(`${a.id}/${p.id}: móvel fora do cômodo`);
        }
      }
      return bad;
    }
  };

  root.ChaleWorld = World;
  if (typeof module !== 'undefined' && module.exports) module.exports = World;
})();
