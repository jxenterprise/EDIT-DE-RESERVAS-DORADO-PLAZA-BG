/* =====================================================================
 *  LISTADO DE RESERVAS DP · RECEPCIÓN · HOTEL DORADO PLAZA BOCAGRANDE
 *  navidad.js — ADORNO DE NAVIDAD DE LA HOJA (v2.3), solo a los LADOS,
 *  y el GORRO del logo de la página.
 *
 *  JX (20 dic 2026): «un nuevo diseño así como de navidad… nieve, medias, árbol,
 *  guirnaldas… pero a los lados, no en el centro de la hoja… que solo dure hasta
 *  el 2 de enero y después se quite automáticamente». Escogió «Navidad completa a
 *  color» y «solo en la hoja» (vista previa, impresora, PDF y compartir).
 *
 *  Después pidió un gorro de Navidad en la rueda del logo: «esa sería la única decoración
 *  de la web y más nada, el resto va en la hoja» → el dibujo está en index.html
 *  (.encabezado__gorro) y aquí solo se muestra o se quita (clase html.navidad). Y el mismo
 *  gorro, pequeño, en la última «A» de PLAZA de la pantalla de carga (gorroCarga), y
 *  Papá Noel con su reno corriendo de 0 a 100 % debajo de la barra (papaNoel).
 *
 *  Se quita SOLA: activa() mira la fecha de Colombia. HASTA es el último día que se
 *  ve (ese día completo); desde el siguiente la hoja sale como siempre.
 *  Para otra Navidad: cambiar DESDE y HASTA (zona editable). Para quitarla del todo:
 *  borrar este archivo y su <script> en index.html (la hoja funciona igual sin él).
 *
 *  Todo va en las dos franjas de los lados: entre 16 y 46 puntos del borde (la tabla
 *  empieza en 50.4; las impresoras no pintan los primeros ~12 puntos del papel).
 *  v2.5 (JX: «está muy ancho… más delgado, no menos visible, pero que no interrumpa la
 *  visualización de la hoja»): antes iba de 12 a 48. Después: «un poco más gordito, pero no
 *  como antes… y agrégale más bolas o más cosas de Navidad» y «a la última S de RESERVAS el
 *  mismo gorro, de su mismo ancho» (gorroHoja, lo pone hoja.js en el título).
 *  Son figuras en vectores («trazo»: solo M, L, C y Z, separados por espacios), las
 *  mismas para la pantalla y para el PDF. El lado derecho es el espejo del izquierdo.
 *
 *  Usa: nada. Lo usan: js/hoja.js (ordenes) y js/app.js (activa).
 * ===================================================================== */
(function (raiz) {
  'use strict';

  /* ---------- zona editable ---------- */
  var DESDE = '2026-12-20', HASTA = '2027-01-02';           // primer y último día (los dos incluidos), hora de Colombia
  var COLOR = {
    verde1: '#1E6638', verde2: '#2F8A4C', verde3: '#63AE72',  // ramas: oscuro, medio y claro
    rojo: '#C4272F', rojo2: '#8E1720', oro: '#E3AC3A', oro2: '#A9761A', azul: '#3B7FC0', azul2: '#245A8E',
    blanco: '#FFFFFF', nieve: '#EAF4FB', hielo: '#79B4DC', borde: '#A9BFCE', tronco: '#7A4A25'
  };

  /** ¿Hoy va el adorno? iso = 'AAAA-MM-DD' (hoy en Colombia). */
  function activa(iso) { return iso >= DESDE && iso <= HASTA; }

  /* ---------- figuras (cada una agrega «trazos» a la lista) ---------- */
  var ANCHO = 612, espejo = false, lista = [];
  function n(v) { return String(Math.round(v * 100) / 100); }
  /* v2.5: tamaño de la figura que se está dibujando (1 = el del dibujo) y el punto desde el que se achica */
  var esc = 1, ox = 0, oy = 0;
  function conTamano(t, x, y, dibuja) { esc = t; ox = x; oy = y; dibuja(); esc = 1; }
  function px(x) { x = ox + (x - ox) * esc; return n(espejo ? ANCHO - x : x); }
  function P(x, y) { return px(x) + ' ' + n(oy + (y - oy) * esc); }
  function M(x, y) { return 'M' + P(x, y); }
  function L(x, y) { return 'L' + P(x, y); }
  function C(a, b, c, d, e, f) { return 'C' + P(a, b) + ' ' + P(c, d) + ' ' + P(e, f); }
  function pinta(d, relleno, borde, grueso) { lista.push({ k: 'trazo', d: d, f: relleno || '', s: borde || '', g: Math.round((grueso || 0) * esc * 100) / 100 }); }
  function ovalo(x, y, rx, ry) {
    var a = rx * 0.5523, b = ry * 0.5523;
    return M(x + rx, y) + C(x + rx, y + b, x + a, y + ry, x, y + ry) + C(x - a, y + ry, x - rx, y + b, x - rx, y) +
      C(x - rx, y - b, x - a, y - ry, x, y - ry) + C(x + a, y - ry, x + rx, y - b, x + rx, y) + 'Z';
  }
  function estrella(x, y, r) {
    var d = '';
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r;
      d += (i ? L : M)(x + Math.cos(a) * q, y + Math.sin(a) * q);
    }
    return d + 'Z';
  }
  function bola(x, y, r, color, sombra) {
    pinta(M(x - 1.1, y - r - 1.6) + L(x + 1.1, y - r - 1.6) + L(x + 1.1, y - r + 0.6) + L(x - 1.1, y - r + 0.6) + 'Z', COLOR.oro, COLOR.oro2, 0.3);
    pinta(ovalo(x, y, r, r), color, sombra, 0.5);
    pinta(ovalo(x - r * 0.36, y - r * 0.38, r * 0.26, r * 0.2), COLOR.blanco);
  }
  function copo(x, y, r) {
    var d = '';
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3 + Math.PI / 6, cx = Math.cos(a), sy = Math.sin(a);
      d += M(x, y) + L(x + cx * r, y + sy * r);
      [-1, 1].forEach(function (s) {
        var b = a + s * Math.PI / 4;
        d += M(x + cx * r * 0.55, y + sy * r * 0.55) + L(x + cx * r * 0.55 + Math.cos(b) * r * 0.36, y + sy * r * 0.55 + Math.sin(b) * r * 0.36);
      });
    }
    pinta(d, '', COLOR.hielo, 0.7);
  }

  /* ---------- guirnalda: una rama que baja ondulando, con cinta dorada, bolas y luces ---------- */
  var EJE = 31, ONDA = 2.6, LARGO = 118;                      // centro (sobre el marco), cuánto ondula y cada cuánto
  function ramaX(y) { return EJE + ONDA * Math.sin(y / LARGO * 2 * Math.PI); }
  function guirnalda(y0, y1) {
    var cuerpo = '', y, i = 0, hojas = ['', '', ''], cinta = '';
    for (y = y0; y <= y1; y += 6) { cuerpo += (y === y0 ? M : L)(ramaX(y), y); }
    pinta(cuerpo, '', COLOR.verde1, 3.5);
    for (y = y0; y <= y1; y += 1.9) {                        // agujitas a los dos lados, con largo y ángulo algo distintos
      var lado = i % 2 ? 1 : -1, largo = 4.7 + 1.3 * Math.sin(i * 2.4), sube = 2.7 + 1.2 * Math.cos(i * 1.7), x = ramaX(y);
      hojas[i % 3] += M(x, y) + L(x + lado * largo, y + sube);
      i += 1;
    }
    pinta(hojas[0], '', COLOR.verde1, 1.05); pinta(hojas[1], '', COLOR.verde2, 1.05); pinta(hojas[2], '', COLOR.verde3, 0.88);
    for (y = y0 + 4; y <= y1 - 4; y += 3) { cinta += (cinta ? L : M)(ramaX(y) + 3.2 * Math.sin(y / 34 * 2 * Math.PI), y); }
    pinta(cinta, '', COLOR.oro, 1.1);
  }
  function luces(y0, y1) {
    var c = ['#FFD84D', '#F0524F', '#5BB0F0', '#FFD84D', '#FFFFFF'], i = 0;
    for (var y = y0; y <= y1; y += 13.5) {
      var x = ramaX(y) + (i % 2 ? 4.1 : -4.1);
      pinta(ovalo(x, y, 1.2, 1.65), c[i % c.length], COLOR.verde1, 0.3); i += 1;
    }
  }

  /* ---------- lazo, media, arbolito y nieve ---------- */
  function lazo(x, y) {
    var r = COLOR.rojo, b = COLOR.rojo2;
    pinta(M(x - 1, y + 1) + L(x - 9, y + 19) + L(x - 5.4, y + 17.4) + L(x - 3.4, y + 20.5) + L(x + 1.6, y + 3) + 'Z', r, b, 0.5);
    pinta(M(x + 1, y + 1) + L(x + 9, y + 19) + L(x + 5.4, y + 17.4) + L(x + 3.4, y + 20.5) + L(x - 1.6, y + 3) + 'Z', r, b, 0.5);
    [-1, 1].forEach(function (s) {
      pinta(M(x, y) + C(x + s * 5, y - 10, x + s * 16, y - 10, x + s * 16, y - 1) + C(x + s * 16, y + 8, x + s * 5, y + 7, x, y) + 'Z', r, b, 0.6);
      pinta(M(x + s * 3, y - 0.6) + C(x + s * 7, y - 4, x + s * 11, y - 4.4, x + s * 12, y - 1.6), '', b, 0.6);
    });
    pinta(ovalo(x, y + 0.2, 3.3, 3.5), COLOR.oro, COLOR.oro2, 0.5);
  }
  function media(x, y) {                                     // x = centro de la caña; el pie mira hacia la tabla
    pinta(M(x - 6.6, y + 5) + L(x - 6.6, y + 22) + C(x - 6.6, y + 32, x - 1, y + 34, x + 5, y + 34) + L(x + 9.5, y + 34) +
      C(x + 15.5, y + 34, x + 15.5, y + 24.4, x + 9.5, y + 24) + C(x + 7, y + 23.8, x + 6.4, y + 22, x + 6.4, y + 19) + L(x + 6.4, y + 5) + 'Z', COLOR.rojo, COLOR.rojo2, 0.7);
    pinta(M(x + 8.6, y + 33.8) + L(x + 9.5, y + 34) + C(x + 15.5, y + 34, x + 15.5, y + 24.4, x + 9.5, y + 24) + C(x + 7.6, y + 27, x + 7.4, y + 31, x + 8.6, y + 33.8) + 'Z', COLOR.blanco, COLOR.rojo2, 0.5);
    pinta(M(x - 6.6, y + 21) + C(x - 1.6, y + 21.5, x + 0.2, y + 27, x - 3.2, y + 31) + C(x - 5.6, y + 29, x - 6.6, y + 26, x - 6.6, y + 21) + 'Z', COLOR.blanco, COLOR.rojo2, 0.5);
    pinta(estrella(x, y + 14.6, 3.7), COLOR.oro);
    pinta(M(x - 7, y - 1.6) + C(x - 9.6, y - 1.6, x - 9.6, y + 6.6, x - 7, y + 6.6) + L(x + 7, y + 6.6) + C(x + 9.6, y + 6.6, x + 9.6, y - 1.6, x + 7, y - 1.6) + 'Z', COLOR.blanco, COLOR.borde, 0.7);
    pinta(M(x - 5, y - 1.8) + C(x - 6, y - 7, x - 1, y - 7, x - 2, y - 1.8), '', COLOR.oro2, 0.9);
  }
  function arbol(x, y) {                                     // y = el suelo
    pinta(M(x - 2.6, y - 8) + L(x + 2.6, y - 8) + L(x + 2.6, y) + L(x - 2.6, y) + 'Z', COLOR.tronco);
    [[y - 6, 16.5, 20, COLOR.verde1], [y - 19, 13.4, 18, COLOR.verde2], [y - 31, 10, 17, COLOR.verde1]].forEach(function (t) {
      var b = t[0], w = t[1], h = t[2];
      pinta(M(x, b - h) + C(x + w * 0.35, b - h * 0.55, x + w * 0.7, b - h * 0.25, x + w, b) + C(x + w * 0.6, b + 2.6, x + w * 0.4, b - 0.6, x, b + 2) +
        C(x - w * 0.4, b - 0.6, x - w * 0.6, b + 2.6, x - w, b) + C(x - w * 0.7, b - h * 0.25, x - w * 0.35, b - h * 0.55, x, b - h) + 'Z', t[3], COLOR.verde1, 0.5);
      pinta(M(x - w * 0.62, b - 4.4) + C(x - w * 0.2, b - 1, x + w * 0.2, b - 3, x + w * 0.52, b - 7), '', COLOR.oro, 1);
    });
    [[-9, -10, 'rojo'], [2, -11, 'oro'], [9.4, -8.6, 'azul'], [-5, -23.5, 'oro'], [5.6, -21.4, 'rojo'], [-0.6, -35.5, 'azul']].forEach(function (b) {
      pinta(ovalo(x + b[0], y + b[1], 1.8, 1.8), COLOR[b[2]], COLOR.blanco, 0.35);
    });
    pinta(estrella(x, y - 49.5, 5), COLOR.oro, COLOR.oro2, 0.4);
  }
  /* v2.5: más cositas (x, y = el centro; miden unos 14 a 18 puntos y se achican con conTamano) */
  function baston(x, y) {
    var d = M(x - 4, y + 11) + L(x - 4, y - 4) + C(x - 4, y - 12.5, x + 6, y - 12.5, x + 6, y - 4) + L(x + 6, y - 2.4);
    pinta(d, '', COLOR.rojo2, 5.8); pinta(d, '', COLOR.blanco, 4.6);
    pinta([10, 5.4, 0.8, -3.8].map(function (h) { return M(x - 5.7, y + h + 1.3) + L(x - 2.3, y + h - 1.3); }).join('') +
      M(x - 2.4, y - 11.6) + L(x - 0.6, y - 8.2) + M(x + 3.6, y - 11.2) + L(x + 2.6, y - 7.8) + M(x + 7.6, y - 6.2) + L(x + 4.6, y - 4.8), '', COLOR.rojo, 2);
  }
  function regalo(x, y, caja, borde, cinta) {
    pinta(M(x - 7, y - 4) + L(x + 7, y - 4) + L(x + 7, y + 8) + L(x - 7, y + 8) + 'Z', caja, borde, 0.7);
    pinta(M(x - 8, y - 6) + L(x + 8, y - 6) + L(x + 8, y - 2.4) + L(x - 8, y - 2.4) + 'Z', caja, borde, 0.7);
    pinta(M(x - 1.4, y - 6) + L(x + 1.4, y - 6) + L(x + 1.4, y + 8) + L(x - 1.4, y + 8) + 'Z', cinta);
    [-1, 1].forEach(function (s) { pinta(M(x, y - 6) + C(x + s * 2, y - 12, x + s * 8, y - 12, x + s * 6.4, y - 7.6) + C(x + s * 5, y - 5.6, x + s * 2, y - 6, x, y - 6) + 'Z', cinta, borde, 0.5); });
  }
  function campana(x, y) {
    pinta(ovalo(x, y + 8.6, 2.3, 2.3), COLOR.oro2);
    pinta(M(x - 8.5, y + 7) + C(x - 5, y + 4, x - 6.4, y - 7.5, x, y - 7.5) + C(x + 6.4, y - 7.5, x + 5, y + 4, x + 8.5, y + 7) + 'Z', COLOR.oro, COLOR.oro2, 0.8);
    pinta(M(x - 3.4, y + 3.6) + C(x - 2.8, y - 1, x - 2.4, y - 3.6, x - 0.6, y - 5), '', '#FBE3A6', 1.3);
    [-1, 1].forEach(function (s) { pinta(M(x, y - 8) + C(x + s * 2.4, y - 13, x + s * 9, y - 12.4, x + s * 7, y - 7.6) + C(x + s * 5.6, y - 5.4, x + s * 2.4, y - 6.4, x, y - 8) + 'Z', COLOR.rojo, COLOR.rojo2, 0.5); });
    pinta(ovalo(x, y - 8, 1.7, 1.7), COLOR.rojo2);
  }
  function galleta(x, y) {                                   // muñequito de jengibre
    var d = M(x, y - 1) + L(x, y + 3) + M(x - 6.4, y - 1.6) + L(x + 6.4, y - 1.6) + M(x, y + 3) + L(x - 3.8, y + 10) + M(x, y + 3) + L(x + 3.8, y + 10);
    pinta(d, '', '#7E4A1D', 6.2); pinta(ovalo(x, y - 8.4, 5.2, 5), '#B9743A', '#7E4A1D', 0.8); pinta(d, '', '#B9743A', 4.7);
    pinta(M(x - 2.2, y - 6.8) + C(x - 1, y - 5.2, x + 1, y - 5.2, x + 2.2, y - 6.8) + M(x - 7.4, y - 3.4) + L(x - 7.4, y + 0.2) + M(x + 7.4, y - 3.4) + L(x + 7.4, y + 0.2) +
      M(x - 6, y + 9.6) + L(x - 2.8, y + 11.2) + M(x + 6, y + 9.6) + L(x + 2.8, y + 11.2), '', COLOR.blanco, 0.9);
    pinta(ovalo(x - 1.9, y - 9.4, 0.8, 0.8) + ovalo(x + 1.9, y - 9.4, 0.8, 0.8), '#3A200C');
    pinta(ovalo(x, y - 1, 0.95, 0.95) + ovalo(x, y + 2.6, 0.95, 0.95), COLOR.rojo);
  }
  function acebo(x, y) {                                     // dos hojas y tres frutas rojas
    [-1, 1].forEach(function (s) {
      pinta(M(x, y) + C(x + s * 2, y - 5, x + s * 3.6, y - 2.6, x + s * 4.4, y - 5.6) + C(x + s * 6, y - 3.4, x + s * 7.4, y - 5, x + s * 9.6, y - 4.4) +
        C(x + s * 8.4, y - 2.4, x + s * 9, y - 0.6, x + s * 6.4, y - 0.4) + C(x + s * 5.4, y + 1.6, x + s * 3, y + 0.6, x, y) + 'Z', COLOR.verde2, COLOR.verde1, 0.6);
    });
    [[-1.8, 0.4], [1.9, 0.5], [0, 3.2]].forEach(function (b) { pinta(ovalo(x + b[0], y + b[1], 2, 2), COLOR.rojo, COLOR.rojo2, 0.4); });
  }
  function nieveSuelo(y) {
    pinta(M(12, y + 9) + C(12, y + 1, 17, y - 2.4, 23, y - 0.6) + C(27, y - 4, 35, y - 4, 38, y - 0.4) + C(43, y - 2, 48, y + 2, 48, y + 9) + 'Z', COLOR.nieve, COLOR.borde, 0.6);
  }

  function lado(derecho) {
    espejo = derecho;
    guirnalda(44, 716);
    luces(64, 712);
    /* bolas (algunas en parejas), y entre ellas las figuras; de arriba abajo */
    [[78, 'oro', -2.6], [104, 'rojo', 2.8], [110.5, 'azul', -2.8], [160, 'rojo', -2.6], [166.5, 'oro', 2.8], [208, 'azul', 2.6], [272, 'rojo', 2.8], [278.5, 'oro', -2.6],
      [334, 'azul', -2.6], [340.5, 'rojo', 2.8], [402, 'oro', 2.6], [468, 'azul', 2.8], [474.5, 'rojo', -2.6], [530, 'oro', -2.6], [536.5, 'azul', 2.8],
      [592, 'rojo', 2.6], [598.5, 'oro', -2.6], [652, 'azul', -2.6], [658.5, 'rojo', 2.8], [704, 'oro', 2.4]].forEach(function (b) {
      bola(ramaX(b[0]) + b[2], b[0], 3.7, COLOR[b[1]], COLOR[b[1] + '2']);
    });
    function pon(y, t, figura) { conTamano(t, EJE, y, function () { figura(EJE, y); }); }
    pon(133, 0.8, baston);
    pon(188, 0.86, function (x, y) { pinta(estrella(x, y, 8.4), COLOR.oro, COLOR.oro2, 0.7); });
    pon(305, 0.82, function (x, y) { regalo(x, y, COLOR.rojo, COLOR.rojo2, COLOR.oro); });
    pon(370, 0.84, galleta);
    pon(500, 0.84, campana);
    pon(564, 0.8, baston);
    pon(625, 0.82, function (x, y) { regalo(x, y, COLOR.azul, COLOR.azul2, '#FFE08A'); });
    pon(682, 0.86, acebo);
    [228, 424].forEach(function (y) { conTamano(0.8, 28.6, y, function () { media(28.6, y); }); });
    conTamano(0.76, EJE, 42, function () { lazo(EJE, 42); });
    [[0, 90, 4], [1, 122, 4], [0, 147, 4], [1, 184, 3.8], [0, 214, 4], [1, 262, 4], [0, 292, 4], [1, 322, 4], [0, 356, 4], [1, 388, 4], [0, 414, 3.8], [1, 458, 4], [0, 488, 4], [1, 518, 4],
      [0, 552, 4], [1, 582, 4], [0, 612, 4], [1, 641, 4], [0, 672, 4], [1, 696, 3.8]].forEach(function (c) { copo(c[0] ? 42.4 : 19.8, c[1], c[2] * 0.7); });   // 0 = lado de afuera · 1 = lado de la tabla
    conTamano(0.76, 30, 764, function () { nieveSuelo(758); arbol(30, 759); });
  }
  var guardadas = null;
  /** Las figuras de los dos lados (se calculan una sola vez; todas las páginas llevan las mismas). */
  function ordenes(anchoHoja) {
    if (!guardadas) { ANCHO = anchoHoja || 612; lista = []; lado(false); lado(true); guardadas = lista; }
    return guardadas;
  }

  /* ---------- el gorro del logo DE LA HOJA (v2.4, JX: «agregarle igualmente el gorro al logo también ahí en el pdf») ----------
     Es el MISMO dibujo de index.html (.encabezado__gorro), con colores lisos (sin degradados) para que salga igual en el
     PDF. Si se cambia el dibujo allá, cambiarlo aquí. Sus medidas son las del logo de la página: rueda con centro en
     (600, 287) y 553 de ancho. */
  var GORRO = [
    ['M432 78C446-40 512-150 622-168C742-186 838-110 866 14C870 34 842 44 832 26C806-20 776-42 742-46C760-10 768 34 770 78C670 34 530 34 432 78Z', '#CB2C34', '#8E1720', 4],
    ['M742-46C716-64 684-70 654-62M640 20C652-20 646-52 628-84', '', '#A31D26', 9],
    ['M486 20C500-48 540-108 600-128', '', '#E8686D', 12],
    ['M424 62C530 4 672 4 778 62C806 78 812 104 800 122C788 140 764 142 744 130C656 82 546 82 458 130C438 142 414 140 402 122C390 104 396 78 424 62Z', '#FFFFFF', '#A9BAC5', 6],
    ['M452 92C470 82 488 75 506 70M566 56C590 53 614 53 636 56M694 70C712 75 730 82 746 91', '', '#C5D2DA', 8],
    ['M901 44C901 69 881 89 856 89C831 89 811 69 811 44C811 19 831-1 856-1C881-1 901 19 901 44Z', '#FFFFFF', '#A9BAC5', 6],
    ['M836 34C842 24 852 20 862 21M844 62C854 68 866 67 874 60', '', '#C5D2DA', 7]
  ];
  var GORRO_ANCHO = 406;                                     // de punta a punta del borde blanco (para ponerlo «del mismo ancho» que una letra)
  /** Gorro del ancho de una letra: cx = centro de la letra, arriba = donde empieza, ancho = lo que mide (v2.5, la última S de RESERVAS). */
  function gorroLetra(cx, arriba, ancho) {
    var base = ancho / GORRO_ANCHO;                          // se despeja el centro de la «rueda» para que el borde blanco se apoye en la letra
    return gorroHoja(cx + 48.8 * base, arriba + 211.4 * base, 553 * base);
  }
  var GORRO_TAM = 1;                                         // 1 = la misma proporción que en la página
  /** cx, cy = centro de la rueda del logo en la hoja; anchoRueda = cuánto mide de lado a lado. Devuelve «trazos». */
  function gorroHoja(cx, cy, anchoRueda) {
    var base = anchoRueda / 553, k = base * GORRO_TAM, giro = -13 * Math.PI / 180, c = Math.cos(giro), s = Math.sin(giro);
    return GORRO.map(function (g) {
      var i = 0, x = 0;
      var d = g[0].replace(/-/g, ' -').replace(/([MCZ])\s*/g, '$1').replace(/-?\d+/g, function (v) {
        if (i++ % 2 === 0) { x = +v; return '#'; }
        // se achica desde el borde blanco (600, 70), que es lo que se apoya en la rueda; después se ladea alrededor del centro
        var px = (x - 600) * k, py = (+v - 70) * k + (70 - 287) * base;
        return n(cx + px * c - py * s) + ' ' + n(cy + px * s + py * c);
      }).replace(/# +/g, '');
      return { k: 'trazo', d: d, f: g[1], s: g[2], g: Math.round(Math.max(g[3] * k, 0.28) * 100) / 100 };   // 0.28: que el borde blanco se note también en el gorro chiquito
    });
  }

  /* ---------- el gorro del logo (solo en la página; se revisa cada minuto por si pasa la medianoche con ella abierta) ---------- */
  function hoyColombia() { return new Date(Date.now() - 5 * 3600000).toISOString().slice(0, 10); }
  function gorro() {
    var h = raiz.document.documentElement, va = activa(hoyColombia());
    if (va !== h.classList.contains('navidad')) { h.classList.toggle('navidad'); }
  }
  /** El mismo gorro, pequeñito, en la última «A» de PLAZA de la pantalla de carga (JX: «no tan grande, en la última A»).
   *  Se copia el dibujo de index.html y se mete DENTRO de esa letra: aparece y se mueve con ella. El cargador es siempre
   *  el mismo elemento (#dorado-loader), así que sirve al abrir la página y al leer el Excel. */
  function gorroCarga() {
    var doc = raiz.document, dibujo = doc.querySelector('.encabezado__gorro'), linea = doc.querySelectorAll('#dorado-loader .dpl-l[data-linea="1"]');
    var letra = linea[linea.length - 1];
    if (!dibujo || !letra || doc.querySelector('.dpl-gorro')) { return; }
    var caja = letra.querySelector('path').getBBox(), g = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
    var escala = caja.height * 0.0017, cx = caja.x + caja.width / 2, cy = caja.y + caja.height * 0.1;
    g.setAttribute('class', 'dpl-gorro');
    // (600, 95) es el centro del borde blanco del gorro: queda en la punta de la A, un poco ladeado
    g.setAttribute('transform', 'translate(' + n(cx) + ' ' + n(cy) + ') rotate(12) scale(' + escala.toFixed(4) + ') translate(-600 -95)');
    [dibujo.querySelector('defs')].concat(Array.prototype.slice.call(dibujo.querySelector('g').childNodes)).forEach(function (x) { g.appendChild(x.cloneNode(true)); });
    Array.prototype.forEach.call(g.querySelectorAll('[id]'), function (x) { x.id += '-carga'; });       // sin «id» repetidos
    Array.prototype.forEach.call(g.querySelectorAll('[fill^="url"]'), function (x) { x.setAttribute('fill', x.getAttribute('fill').replace(')', '-carga)')); });
    letra.appendChild(g);
  }
  /* ---------- Papá Noel y su reno en la pantalla de carga (JX: «que un papá noel con su reno vaya corriendo de 0 a 100
     y acompañe la pantalla de carga»). Van debajo de la barra y avanzan con el MISMO porcentaje: se mira la barra del
     cargador (.dpl-barra i → scaleX) cada vez que cambia, sin tocar el código del cargador. El galope, la nieve y los
     tamaños están en estilos.css (.papanoel). ---------- */
  var TRINEO =
    '<svg class="papanoel__dibujo" viewBox="0 0 250 92" aria-hidden="true" focusable="false">' +
    '<g class="papanoel__trineo">' +
    '<path d="M20 46C8 28 24 10 42 18C58 6 74 18 66 34L64 54H26Z" fill="#8A5A2E" stroke="#5E3A1A" stroke-width="1.5"/>' +
    '<path d="M36 17L46 6L50 18" fill="#2F8A4C" stroke="#1E6638" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<path d="M52 10H66V26H52Z" fill="#3B7FC0"/><path d="M58 10H61V26H58ZM52 16H66V19H52Z" fill="#FFE08A"/>' +
    '<path d="M66 58C64 38 72 28 86 28C100 28 106 40 106 58Z" fill="#C4272F" stroke="#8E1720" stroke-width="1.5"/>' +
    '<path d="M67 50H106V56H67Z" fill="#2E2414"/><path d="M83 49H92V57H83Z" fill="#E3AC3A"/>' +
    '<path d="M94 38C106 38 112 42 118 46" fill="none" stroke="#C4272F" stroke-width="8" stroke-linecap="round"/>' +
    '<circle cx="119" cy="46.5" r="4.2" fill="#FFFFFF" stroke="#B9C7D0"/>' +
    '<circle cx="90" cy="20" r="10" fill="#F6C9A4"/>' +
    '<path d="M79 20C78 34 86 40 94 38C102 36 104 28 101 20C97 25 86 25 79 20Z" fill="#FFFFFF" stroke="#C5D2DA"/>' +
    '<circle cx="96" cy="17.5" r="1.3" fill="#2E2414"/><circle cx="100.5" cy="20.5" r="2" fill="#E88F72"/>' +
    '<path d="M79 14C80 2 94 -2 100 12Z" fill="#C4272F" stroke="#8E1720"/><path d="M81 9C76 4 68 6 64 12" fill="none" stroke="#C4272F" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="63" cy="13" r="4.2" fill="#FFFFFF" stroke="#C5D2DA"/>' +
    '<path d="M78 14.5C84 10.5 95 10 101.5 13" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M12 36C8 36 6 40 9 43C16 50 18 70 34 72H104C122 72 128 60 126 46C116 50 114 56 104 56H42C30 56 30 36 12 36Z" fill="#C4272F" stroke="#8E1720" stroke-width="1.5"/>' +
    '<path d="M12 36C30 36 30 56 42 56H104C114 56 116 50 126 46" fill="none" stroke="#E3AC3A" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M44 72V82M96 72V82M14 82H118C130 82 135 74 130 69" fill="none" stroke="#E3AC3A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</g>' +
    '<path d="M120 46C140 54 160 46 196 40M126 60C146 62 158 58 172 56" fill="none" stroke="#B9812F" stroke-width="1.8"/>' +
    '<g class="papanoel__reno">' +
    '<g fill="none" stroke="#6E4323" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path class="papanoel__pata papanoel__pata--b" d="M170 58L163 70L168 82"/><path class="papanoel__pata papanoel__pata--c" d="M202 58L206 70L200 82"/>' +
    '</g>' +
    '<path d="M160 48C160 38 172 37 184 39C194 40 200 34 205 24L217 30C216 46 212 60 200 62C188 65 160 66 160 48Z" fill="#9A6236"/>' +
    '<path d="M161 44C155 40 152 41 151 46C155 49 159 50 162 49Z" fill="#F3E3CF"/>' +
    '<path d="M170 61C182 65 196 64 205 58" fill="none" stroke="#C99A6B" stroke-width="3.5" stroke-linecap="round"/>' +
    '<g fill="none" stroke="#8A5530" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path class="papanoel__pata papanoel__pata--a" d="M166 58L160 71L154 81"/><path class="papanoel__pata papanoel__pata--d" d="M207 56L216 67L212 79"/>' +
    '</g>' +
    '<path d="M203 25C202 15 212 11 220 15L236 23C241 27 238 33 232 33L215 33C208 33 204 31 203 25Z" fill="#9A6236"/>' +
    '<path d="M205 17C198 12 195 14 195 18C198 22 202 23 206 22Z" fill="#7A4A25"/>' +
    '<path d="M211 14C206 4 200 2 196 -2M207 6C202 6 199 7 196 10M216 13C216 4 220 0 219 -6M217 4C221 3 224 1 226 -2" fill="none" stroke="#C99A6B" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="221" cy="20.5" r="1.8" fill="#1E140A"/><circle cx="238" cy="26" r="4.6" fill="#F0322F"/><circle cx="236.6" cy="24.5" r="1.3" fill="#FFFFFF"/>' +
    '<path d="M201 34C206 38 212 40 217 38" fill="none" stroke="#C4272F" stroke-width="4.5" stroke-linecap="round"/><circle cx="212" cy="43" r="3.2" fill="#E3AC3A"/>' +
    '<path d="M178 39C176 48 177 57 180 63" fill="none" stroke="#C4272F" stroke-width="4"/>' +
    '</g>' +
    '</svg>';
  function papaNoel() {
    var doc = raiz.document, estado = doc.querySelector('#dorado-loader .dpl-estado'), barra = doc.querySelector('#dorado-loader .dpl-barra i');
    if (!estado || !barra || !raiz.MutationObserver || doc.querySelector('.papanoel')) { return; }
    var caja = doc.createElement('div');
    caja.className = 'papanoel';
    caja.setAttribute('aria-hidden', 'true');
    caja.innerHTML = '<div class="papanoel__corre">' + TRINEO + '</div><div class="papanoel__nieve"></div>';
    estado.appendChild(caja);
    var corre = caja.firstChild;
    function mover() {
      var m = /scaleX\(([\d.]+)\)/.exec(barra.style.transform || '');
      corre.style.transform = 'translateX(' + (m ? Math.min(1, +m[1]) * 100 : 0) + '%)';
    }
    new raiz.MutationObserver(mover).observe(barra, { attributes: true, attributeFilter: ['style'] });
    mover();
  }
  if (raiz.document && raiz.document.documentElement) { gorro(); gorroCarga(); papaNoel(); raiz.setInterval(gorro, 60000); }

  var API = { activa: activa, ordenes: ordenes, gorroHoja: gorroHoja, gorroLetra: gorroLetra, DESDE: DESDE, HASTA: HASTA };
  raiz.NavidadHoja = API;
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; }
})(typeof window !== 'undefined' ? window : globalThis);
