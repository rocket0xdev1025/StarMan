import { r as w, j as m } from "./index-Bz8MCqn-.js";
function Ba() {
  const [t, e] = w.useState([]);
  return (
    w.useEffect(() => {
      e(
        Array.from({ length: 120 }, () => ({
          top: Math.random() * 100,
          left: Math.random() * 100,
          size: Math.random() * 2 + 0.5,
          delay: Math.random() * 4,
          duration: 2 + Math.random() * 4,
        }))
      );
    }, []),
    m.jsxs("div", {
      className: "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
      children: [
        m.jsx("div", { className: "absolute inset-0 bg-hero-glow" }),
        t.map((n, s) =>
          m.jsx(
            "span",
            {
              className: "absolute rounded-full bg-white animate-twinkle",
              style: {
                top: `${n.top}%`,
                left: `${n.left}%`,
                width: `${n.size}px`,
                height: `${n.size}px`,
                animationDelay: `${n.delay}s`,
                animationDuration: `${n.duration}s`,
                boxShadow: "0 0 6px rgba(255,255,255,0.8)",
              },
            },
            s
          )
        ),
      ],
    })
  );
}
const as = w.createContext({});
function Mt(t) {
  const e = w.useRef(null);
  return e.current === null && (e.current = t()), e.current;
}
const Fa = typeof window < "u",
  Qe = Fa ? w.useLayoutEffect : w.useEffect,
  tn = w.createContext(null);
function ls(t, e) {
  t.indexOf(e) === -1 && t.push(e);
}
function ze(t, e) {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}
const mt = (t, e, n) => (n > e ? e : n < t ? t : n);
let cs = () => {};
const Vt = {},
  kr = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t),
  jr = (t) => typeof t == "object" && t !== null,
  Dr = (t) => /^0[^.\s]+$/u.test(t);
function Lr(t) {
  let e;
  return () => (e === void 0 && (e = t()), e);
}
const nt = (t) => t,
  we = (...t) => t.reduce((e, n) => (s) => n(e(s))),
  Xt = (t, e, n) => {
    const s = e - t;
    return s ? (n - t) / s : 1;
  };
class us {
  constructor() {
    this.subscriptions = [];
  }
  add(e) {
    return ls(this.subscriptions, e), () => ze(this.subscriptions, e);
  }
  notify(e, n, s) {
    const i = this.subscriptions.length;
    if (i)
      if (i === 1) this.subscriptions[0](e, n, s);
      else
        for (let o = 0; o < i; o++) {
          const r = this.subscriptions[o];
          r && r(e, n, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const rt = (t) => t * 1e3,
  at = (t) => t / 1e3,
  fs = (t, e) => (e ? t * (1e3 / e) : 0),
  Rr = (t, e, n) =>
    (((1 - 3 * n + 3 * e) * t + (3 * n - 6 * e)) * t + 3 * e) * t,
  Oa = 1e-7,
  Ua = 12;
function za(t, e, n, s, i) {
  let o,
    r,
    a = 0;
  do (r = e + (n - e) / 2), (o = Rr(r, s, i) - t), o > 0 ? (n = r) : (e = r);
  while (Math.abs(o) > Oa && ++a < Ua);
  return r;
}
function Te(t, e, n, s) {
  if (t === e && n === s) return nt;
  const i = (o) => za(o, 0, 1, t, n);
  return (o) => (o === 0 || o === 1 ? o : Rr(i(o), e, s));
}
const Nr = (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2,
  Ir = (t) => (e) => 1 - t(1 - e),
  Br = Te(0.33, 1.53, 0.69, 0.99),
  ds = Ir(Br),
  Fr = Nr(ds),
  Or = (t) =>
    t >= 1
      ? 1
      : (t *= 2) < 1
      ? 0.5 * ds(t)
      : 0.5 * (2 - Math.pow(2, -10 * (t - 1))),
  hs = (t) => 1 - Math.sin(Math.acos(t)),
  Ur = Ir(hs),
  zr = Nr(hs),
  Wa = Te(0.42, 0, 1, 1),
  $a = Te(0, 0, 0.58, 1),
  Wr = Te(0.42, 0, 0.58, 1),
  _a = (t) => Array.isArray(t) && typeof t[0] != "number",
  $r = (t) => Array.isArray(t) && typeof t[0] == "number",
  Ha = {
    linear: nt,
    easeIn: Wa,
    easeInOut: Wr,
    easeOut: $a,
    circIn: hs,
    circInOut: zr,
    circOut: Ur,
    backIn: ds,
    backInOut: Fr,
    backOut: Br,
    anticipate: Or,
  },
  Ka = (t) => typeof t == "string",
  Zs = (t) => {
    if ($r(t)) {
      cs(t.length === 4);
      const [e, n, s, i] = t;
      return Te(e, n, s, i);
    } else if (Ka(t)) return Ha[t];
    return t;
  },
  Ee = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
function Ga(t, e) {
  let n = new Set(),
    s = new Set(),
    i = !1,
    o = !1;
  const r = new WeakSet();
  let a = { delta: 0, timestamp: 0, isProcessing: !1 };
  function l(u) {
    r.has(u) && (c.schedule(u), t()), u(a);
  }
  const c = {
    schedule: (u, f = !1, d = !1) => {
      const h = d && i ? n : s;
      return f && r.add(u), h.add(u), u;
    },
    cancel: (u) => {
      s.delete(u), r.delete(u);
    },
    process: (u) => {
      if (((a = u), i)) {
        o = !0;
        return;
      }
      i = !0;
      const f = n;
      (n = s),
        (s = f),
        n.forEach(l),
        n.clear(),
        (i = !1),
        o && ((o = !1), c.process(u));
    },
  };
  return c;
}
const Xa = 40;
function _r(t, e) {
  let n = !1,
    s = !0;
  const i = { delta: 0, timestamp: 0, isProcessing: !1 },
    o = () => (n = !0),
    r = Ee.reduce((b, T) => ((b[T] = Ga(o)), b), {}),
    {
      setup: a,
      read: l,
      resolveKeyframes: c,
      preUpdate: u,
      update: f,
      preRender: d,
      render: p,
      postRender: h,
    } = r,
    y = () => {
      const b = Vt.useManualTiming,
        T = b ? i.timestamp : performance.now();
      (n = !1),
        b ||
          (i.delta = s ? 1e3 / 60 : Math.max(Math.min(T - i.timestamp, Xa), 1)),
        (i.timestamp = T),
        (i.isProcessing = !0),
        a.process(i),
        l.process(i),
        c.process(i),
        u.process(i),
        f.process(i),
        d.process(i),
        p.process(i),
        h.process(i),
        (i.isProcessing = !1),
        n && e && ((s = !1), t(y));
    },
    x = () => {
      (n = !0), (s = !0), i.isProcessing || t(y);
    };
  return {
    schedule: Ee.reduce((b, T) => {
      const C = r[T];
      return (b[T] = (E, A = !1, S = !1) => (n || x(), C.schedule(E, A, S))), b;
    }, {}),
    cancel: (b) => {
      for (let T = 0; T < Ee.length; T++) r[Ee[T]].cancel(b);
    },
    state: i,
    steps: r,
  };
}
const {
  schedule: D,
  cancel: lt,
  state: Y,
  steps: hn,
} = _r(typeof requestAnimationFrame < "u" ? requestAnimationFrame : nt, !0);
let Le;
function Ya() {
  Le = void 0;
}
const tt = {
    now: () => (
      Le === void 0 &&
        tt.set(
          Y.isProcessing || Vt.useManualTiming ? Y.timestamp : performance.now()
        ),
      Le
    ),
    set: (t) => {
      (Le = t), queueMicrotask(Ya);
    },
  },
  Hr = (t) => (e) => typeof e == "string" && e.startsWith(t),
  Kr = Hr("--"),
  qa = Hr("var(--"),
  ps = (t) => (qa(t) ? Za.test(t.split("/*")[0].trim()) : !1),
  Za =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Js(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const Zt = {
    test: (t) => typeof t == "number",
    parse: parseFloat,
    transform: (t) => t,
  },
  me = { ...Zt, transform: (t) => mt(0, 1, t) },
  Me = { ...Zt, default: 1 },
  le = (t) => Math.round(t * 1e5) / 1e5,
  ms = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Ja(t) {
  return t == null;
}
const Qa =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  gs = (t, e) => (n) =>
    !!(
      (typeof n == "string" && Qa.test(n) && n.startsWith(t)) ||
      (e && !Ja(n) && Object.prototype.hasOwnProperty.call(n, e))
    ),
  Gr = (t, e, n) => (s) => {
    if (typeof s != "string") return s;
    const [i, o, r, a] = s.match(ms);
    return {
      [t]: parseFloat(i),
      [e]: parseFloat(o),
      [n]: parseFloat(r),
      alpha: a !== void 0 ? parseFloat(a) : 1,
    };
  },
  tl = (t) => mt(0, 255, t),
  pn = { ...Zt, transform: (t) => Math.round(tl(t)) },
  Nt = {
    test: gs("rgb", "red"),
    parse: Gr("red", "green", "blue"),
    transform: ({ red: t, green: e, blue: n, alpha: s = 1 }) =>
      "rgba(" +
      pn.transform(t) +
      ", " +
      pn.transform(e) +
      ", " +
      pn.transform(n) +
      ", " +
      le(me.transform(s)) +
      ")",
  };
function el(t) {
  let e = "",
    n = "",
    s = "",
    i = "";
  return (
    t.length > 5
      ? ((e = t.substring(1, 3)),
        (n = t.substring(3, 5)),
        (s = t.substring(5, 7)),
        (i = t.substring(7, 9)))
      : ((e = t.substring(1, 2)),
        (n = t.substring(2, 3)),
        (s = t.substring(3, 4)),
        (i = t.substring(4, 5)),
        (e += e),
        (n += n),
        (s += s),
        (i += i)),
    {
      red: parseInt(e, 16),
      green: parseInt(n, 16),
      blue: parseInt(s, 16),
      alpha: i ? parseInt(i, 16) / 255 : 1,
    }
  );
}
const Dn = { test: gs("#"), parse: el, transform: Nt.transform },
  Se = (t) => ({
    test: (e) =>
      typeof e == "string" && e.endsWith(t) && e.split(" ").length === 1,
    parse: parseFloat,
    transform: (e) => `${e}${t}`,
  }),
  At = Se("deg"),
  vt = Se("%"),
  V = Se("px"),
  nl = Se("vh"),
  sl = Se("vw"),
  Qs = {
    ...vt,
    parse: (t) => vt.parse(t) / 100,
    transform: (t) => vt.transform(t * 100),
  },
  _t = {
    test: gs("hsl", "hue"),
    parse: Gr("hue", "saturation", "lightness"),
    transform: ({ hue: t, saturation: e, lightness: n, alpha: s = 1 }) =>
      "hsla(" +
      Math.round(t) +
      ", " +
      vt.transform(le(e)) +
      ", " +
      vt.transform(le(n)) +
      ", " +
      le(me.transform(s)) +
      ")",
  },
  K = {
    test: (t) => Nt.test(t) || Dn.test(t) || _t.test(t),
    parse: (t) =>
      Nt.test(t) ? Nt.parse(t) : _t.test(t) ? _t.parse(t) : Dn.parse(t),
    transform: (t) =>
      typeof t == "string"
        ? t
        : t.hasOwnProperty("red")
        ? Nt.transform(t)
        : _t.transform(t),
    getAnimatableNone: (t) => {
      const e = K.parse(t);
      return (e.alpha = 0), K.transform(e);
    },
  },
  il =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function rl(t) {
  return (
    isNaN(t) &&
    typeof t == "string" &&
    (t.match(ms)?.length || 0) + (t.match(il)?.length || 0) > 0
  );
}
const Xr = "number",
  Yr = "color",
  ol = "var",
  al = "var(",
  ti = "${}",
  ll =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Yt(t) {
  const e = t.toString(),
    n = [],
    s = { color: [], number: [], var: [] },
    i = [];
  let o = 0;
  const a = e
    .replace(
      ll,
      (l) => (
        K.test(l)
          ? (s.color.push(o), i.push(Yr), n.push(K.parse(l)))
          : l.startsWith(al)
          ? (s.var.push(o), i.push(ol), n.push(l))
          : (s.number.push(o), i.push(Xr), n.push(parseFloat(l))),
        ++o,
        ti
      )
    )
    .split(ti);
  return { values: n, split: a, indexes: s, types: i };
}
function cl(t) {
  return Yt(t).values;
}
function qr({ split: t, types: e }) {
  const n = t.length;
  return (s) => {
    let i = "";
    for (let o = 0; o < n; o++)
      if (((i += t[o]), s[o] !== void 0)) {
        const r = e[o];
        r === Xr
          ? (i += le(s[o]))
          : r === Yr
          ? (i += K.transform(s[o]))
          : (i += s[o]);
      }
    return i;
  };
}
function ul(t) {
  return qr(Yt(t));
}
const fl = (t) =>
    typeof t == "number" ? 0 : K.test(t) ? K.getAnimatableNone(t) : t,
  dl = (t, e) =>
    typeof t == "number" ? (e?.trim().endsWith("/") ? t : 0) : fl(t);
function hl(t) {
  const e = Yt(t);
  return qr(e)(e.values.map((s, i) => dl(s, e.split[i])));
}
const ht = {
  test: rl,
  parse: cl,
  createTransformer: ul,
  getAnimatableNone: hl,
};
function mn(t, e, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6
      ? t + (e - t) * 6 * n
      : n < 1 / 2
      ? e
      : n < 2 / 3
      ? t + (e - t) * (2 / 3 - n) * 6
      : t
  );
}
function pl({ hue: t, saturation: e, lightness: n, alpha: s }) {
  (t /= 360), (e /= 100), (n /= 100);
  let i = 0,
    o = 0,
    r = 0;
  if (!e) i = o = r = n;
  else {
    const a = n < 0.5 ? n * (1 + e) : n + e - n * e,
      l = 2 * n - a;
    (i = mn(l, a, t + 1 / 3)), (o = mn(l, a, t)), (r = mn(l, a, t - 1 / 3));
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(o * 255),
    blue: Math.round(r * 255),
    alpha: s,
  };
}
function We(t, e) {
  return (n) => (n > 0 ? e : t);
}
const N = (t, e, n) => t + (e - t) * n,
  gn = (t, e, n) => {
    const s = t * t,
      i = n * (e * e - s) + s;
    return i < 0 ? 0 : Math.sqrt(i);
  },
  ml = [Dn, Nt, _t],
  gl = (t) => ml.find((e) => e.test(t));
function ei(t) {
  const e = gl(t);
  if (!e) return !1;
  let n = e.parse(t);
  return e === _t && (n = pl(n)), n;
}
const ni = (t, e) => {
    const n = ei(t),
      s = ei(e);
    if (!n || !s) return We(t, e);
    const i = { ...n };
    return (o) => (
      (i.red = gn(n.red, s.red, o)),
      (i.green = gn(n.green, s.green, o)),
      (i.blue = gn(n.blue, s.blue, o)),
      (i.alpha = N(n.alpha, s.alpha, o)),
      Nt.transform(i)
    );
  },
  Ln = new Set(["none", "hidden"]);
function yl(t, e) {
  return Ln.has(t) ? (n) => (n <= 0 ? t : e) : (n) => (n >= 1 ? e : t);
}
function xl(t, e) {
  return (n) => N(t, e, n);
}
function ys(t) {
  return typeof t == "number"
    ? xl
    : typeof t == "string"
    ? ps(t)
      ? We
      : K.test(t)
      ? ni
      : wl
    : Array.isArray(t)
    ? Zr
    : typeof t == "object"
    ? K.test(t)
      ? ni
      : vl
    : We;
}
function Zr(t, e) {
  const n = [...t],
    s = n.length,
    i = t.map((o, r) => ys(o)(o, e[r]));
  return (o) => {
    for (let r = 0; r < s; r++) n[r] = i[r](o);
    return n;
  };
}
function vl(t, e) {
  const n = { ...t, ...e },
    s = {};
  for (const i in n)
    t[i] !== void 0 && e[i] !== void 0 && (s[i] = ys(t[i])(t[i], e[i]));
  return (i) => {
    for (const o in s) n[o] = s[o](i);
    return n;
  };
}
function bl(t, e) {
  const n = [],
    s = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < e.values.length; i++) {
    const o = e.types[i],
      r = t.indexes[o][s[o]],
      a = t.values[r] ?? 0;
    (n[i] = a), s[o]++;
  }
  return n;
}
const wl = (t, e) => {
  const n = ht.createTransformer(e),
    s = Yt(t),
    i = Yt(e);
  return s.indexes.var.length === i.indexes.var.length &&
    s.indexes.color.length === i.indexes.color.length &&
    s.indexes.number.length >= i.indexes.number.length
    ? (Ln.has(t) && !i.values.length) || (Ln.has(e) && !s.values.length)
      ? yl(t, e)
      : we(Zr(bl(s, i), i.values), n)
    : We(t, e);
};
function Jr(t, e, n) {
  return typeof t == "number" && typeof e == "number" && typeof n == "number"
    ? N(t, e, n)
    : ys(t)(t, e);
}
const Tl = (t) => {
    const e = ({ timestamp: n }) => t(n);
    return {
      start: (n = !0) => D.update(e, n),
      stop: () => lt(e),
      now: () => (Y.isProcessing ? Y.timestamp : tt.now()),
    };
  },
  Qr = (t, e, n = 10) => {
    let s = "";
    const i = Math.max(Math.round(e / n), 2);
    for (let o = 0; o < i; o++)
      s += Math.round(t(o / (i - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${s.substring(0, s.length - 2)})`;
  },
  $e = 2e4;
function xs(t) {
  let e = 0;
  const n = 50;
  let s = t.next(e);
  for (; !s.done && e < $e; ) (e += n), (s = t.next(e));
  return e >= $e ? 1 / 0 : e;
}
function Sl(t, e = 100, n) {
  const s = n({ ...t, keyframes: [0, e] }),
    i = Math.min(xs(s), $e);
  return {
    type: "keyframes",
    ease: (o) => s.next(i * o).value / e,
    duration: at(i),
  };
}
const z = {
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  duration: 800,
  bounce: 0.3,
  visualDuration: 0.3,
  restSpeed: { granular: 0.01, default: 2 },
  restDelta: { granular: 0.005, default: 0.5 },
  minDuration: 0.01,
  maxDuration: 10,
  minDamping: 0.05,
  maxDamping: 1,
};
function Rn(t, e) {
  return t * Math.sqrt(1 - e * e);
}
const Al = 12;
function Pl(t, e, n) {
  let s = n;
  for (let i = 1; i < Al; i++) s = s - t(s) / e(s);
  return s;
}
const yn = 0.001;
function Cl({
  duration: t = z.duration,
  bounce: e = z.bounce,
  velocity: n = z.velocity,
  mass: s = z.mass,
}) {
  let i,
    o,
    r = 1 - e;
  (r = mt(z.minDamping, z.maxDamping, r)),
    (t = mt(z.minDuration, z.maxDuration, at(t))),
    r < 1
      ? ((i = (c) => {
          const u = c * r,
            f = u * t,
            d = u - n,
            p = Rn(c, r),
            h = Math.exp(-f);
          return yn - (d / p) * h;
        }),
        (o = (c) => {
          const f = c * r * t,
            d = f * n + n,
            p = Math.pow(r, 2) * Math.pow(c, 2) * t,
            h = Math.exp(-f),
            y = Rn(Math.pow(c, 2), r);
          return ((-i(c) + yn > 0 ? -1 : 1) * ((d - p) * h)) / y;
        }))
      : ((i = (c) => {
          const u = Math.exp(-c * t),
            f = (c - n) * t + 1;
          return -yn + u * f;
        }),
        (o = (c) => {
          const u = Math.exp(-c * t),
            f = (n - c) * (t * t);
          return u * f;
        }));
  const a = 5 / t,
    l = Pl(i, o, a);
  if (((t = rt(t)), isNaN(l)))
    return { stiffness: z.stiffness, damping: z.damping, duration: t };
  {
    const c = Math.pow(l, 2) * s;
    return { stiffness: c, damping: r * 2 * Math.sqrt(s * c), duration: t };
  }
}
const El = ["duration", "bounce"],
  Ml = ["stiffness", "damping", "mass"];
function si(t, e) {
  return e.some((n) => t[n] !== void 0);
}
function Vl(t) {
  let e = {
    velocity: z.velocity,
    stiffness: z.stiffness,
    damping: z.damping,
    mass: z.mass,
    isResolvedFromDuration: !1,
    ...t,
  };
  if (!si(t, Ml) && si(t, El))
    if (((e.velocity = 0), t.visualDuration)) {
      const n = t.visualDuration,
        s = (2 * Math.PI) / (n * 1.2),
        i = s * s,
        o = 2 * mt(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(i);
      e = { ...e, mass: z.mass, stiffness: i, damping: o };
    } else {
      const n = Cl({ ...t, velocity: 0 });
      (e = { ...e, ...n, mass: z.mass }), (e.isResolvedFromDuration = !0);
    }
  return e;
}
function _e(t = z.visualDuration, e = z.bounce) {
  const n =
    typeof t != "object"
      ? { visualDuration: t, keyframes: [0, 1], bounce: e }
      : t;
  let { restSpeed: s, restDelta: i } = n;
  const o = n.keyframes[0],
    r = n.keyframes[n.keyframes.length - 1],
    a = { done: !1, value: o },
    {
      stiffness: l,
      damping: c,
      mass: u,
      duration: f,
      velocity: d,
      isResolvedFromDuration: p,
    } = Vl({ ...n, velocity: -at(n.velocity || 0) }),
    h = d || 0,
    y = c / (2 * Math.sqrt(l * u)),
    x = r - o,
    g = at(Math.sqrt(l / u)),
    v = Math.abs(x) < 5;
  s || (s = v ? z.restSpeed.granular : z.restSpeed.default),
    i || (i = v ? z.restDelta.granular : z.restDelta.default);
  let b, T, C, E, A, S;
  if (y < 1)
    (C = Rn(g, y)),
      (E = (h + y * g * x) / C),
      (b = (P) => {
        const j = Math.exp(-y * g * P);
        return r - j * (E * Math.sin(C * P) + x * Math.cos(C * P));
      }),
      (A = y * g * E + x * C),
      (S = y * g * x - E * C),
      (T = (P) =>
        Math.exp(-y * g * P) * (A * Math.sin(C * P) + S * Math.cos(C * P)));
  else if (y === 1) {
    b = (j) => r - Math.exp(-g * j) * (x + (h + g * x) * j);
    const P = h + g * x;
    T = (j) => Math.exp(-g * j) * (g * P * j - h);
  } else {
    const P = g * Math.sqrt(y * y - 1);
    b = (W) => {
      const _ = Math.exp(-y * g * W),
        X = Math.min(P * W, 300);
      return (
        r - (_ * ((h + y * g * x) * Math.sinh(X) + P * x * Math.cosh(X))) / P
      );
    };
    const j = (h + y * g * x) / P,
      L = y * g * j - x * P,
      $ = y * g * x - j * P;
    T = (W) => {
      const _ = Math.exp(-y * g * W),
        X = Math.min(P * W, 300);
      return _ * (L * Math.sinh(X) + $ * Math.cosh(X));
    };
  }
  const M = {
    calculatedDuration: (p && f) || null,
    velocity: (P) => rt(T(P)),
    next: (P) => {
      if (!p && y < 1) {
        const L = Math.exp(-y * g * P),
          $ = Math.sin(C * P),
          W = Math.cos(C * P),
          _ = r - L * (E * $ + x * W),
          X = rt(L * (A * $ + S * W));
        return (
          (a.done = Math.abs(X) <= s && Math.abs(r - _) <= i),
          (a.value = a.done ? r : _),
          a
        );
      }
      const j = b(P);
      if (p) a.done = P >= f;
      else {
        const L = rt(T(P));
        a.done = Math.abs(L) <= s && Math.abs(r - j) <= i;
      }
      return (a.value = a.done ? r : j), a;
    },
    toString: () => {
      const P = Math.min(xs(M), $e),
        j = Qr((L) => M.next(P * L).value, P, 30);
      return P + "ms " + j;
    },
    toTransition: () => {},
  };
  return M;
}
_e.applyToOptions = (t) => {
  const e = Sl(t, 100, _e);
  return (
    (t.ease = e.ease), (t.duration = rt(e.duration)), (t.type = "keyframes"), t
  );
};
const kl = 5;
function to(t, e, n) {
  const s = Math.max(e - kl, 0);
  return fs(n - t(s), e - s);
}
function Nn({
  keyframes: t,
  velocity: e = 0,
  power: n = 0.8,
  timeConstant: s = 325,
  bounceDamping: i = 10,
  bounceStiffness: o = 500,
  modifyTarget: r,
  min: a,
  max: l,
  restDelta: c = 0.5,
  restSpeed: u,
}) {
  const f = t[0],
    d = { done: !1, value: f },
    p = (S) => (a !== void 0 && S < a) || (l !== void 0 && S > l),
    h = (S) =>
      a === void 0
        ? l
        : l === void 0 || Math.abs(a - S) < Math.abs(l - S)
        ? a
        : l;
  let y = n * e;
  const x = f + y,
    g = r === void 0 ? x : r(x);
  g !== x && (y = g - f);
  const v = (S) => -y * Math.exp(-S / s),
    b = (S) => g + v(S),
    T = (S) => {
      const M = v(S),
        P = b(S);
      (d.done = Math.abs(M) <= c), (d.value = d.done ? g : P);
    };
  let C, E;
  const A = (S) => {
    p(d.value) &&
      ((C = S),
      (E = _e({
        keyframes: [d.value, h(d.value)],
        velocity: to(b, S, d.value),
        damping: i,
        stiffness: o,
        restDelta: c,
        restSpeed: u,
      })));
  };
  return (
    A(0),
    {
      calculatedDuration: null,
      next: (S) => {
        let M = !1;
        return (
          !E && C === void 0 && ((M = !0), T(S), A(S)),
          C !== void 0 && S >= C ? E.next(S - C) : (!M && T(S), d)
        );
      },
    }
  );
}
function jl(t, e, n) {
  const s = [],
    i = n || Vt.mix || Jr,
    o = t.length - 1;
  for (let r = 0; r < o; r++) {
    let a = i(t[r], t[r + 1]);
    if (e) {
      const l = Array.isArray(e) ? e[r] || nt : e;
      a = we(l, a);
    }
    s.push(a);
  }
  return s;
}
function vs(t, e, { clamp: n = !0, ease: s, mixer: i } = {}) {
  const o = t.length;
  if ((cs(o === e.length), o === 1)) return () => e[0];
  if (o === 2 && e[0] === e[1]) return () => e[1];
  const r = t[0] === t[1];
  t[0] > t[o - 1] && ((t = [...t].reverse()), (e = [...e].reverse()));
  const a = jl(e, s, i),
    l = a.length,
    c = (u) => {
      if (r && u < t[0]) return e[0];
      let f = 0;
      if (l > 1) for (; f < t.length - 2 && !(u < t[f + 1]); f++);
      const d = Xt(t[f], t[f + 1], u);
      return a[f](d);
    };
  return n ? (u) => c(mt(t[0], t[o - 1], u)) : c;
}
function Dl(t, e) {
  const n = t[t.length - 1];
  for (let s = 1; s <= e; s++) {
    const i = Xt(0, e, s);
    t.push(N(n, 1, i));
  }
}
function eo(t) {
  const e = [0];
  return Dl(e, t.length - 1), e;
}
function Ll(t, e) {
  return t.map((n) => n * e);
}
function Rl(t, e) {
  return t.map(() => e || Wr).splice(0, t.length - 1);
}
function ce({
  duration: t = 300,
  keyframes: e,
  times: n,
  ease: s = "easeInOut",
}) {
  const i = _a(s) ? s.map(Zs) : Zs(s),
    o = { done: !1, value: e[0] },
    r = Ll(n && n.length === e.length ? n : eo(e), t),
    a = vs(r, e, { ease: Array.isArray(i) ? i : Rl(e, i) });
  return {
    calculatedDuration: t,
    next: (l) => ((o.value = a(l)), (o.done = l >= t), o),
  };
}
const Nl = (t) => t !== null;
function en(t, { repeat: e, repeatType: n = "loop" }, s, i = 1) {
  const o = t.filter(Nl),
    a = i < 0 || (e && n !== "loop" && e % 2 === 1) ? 0 : o.length - 1;
  return !a || s === void 0 ? o[a] : s;
}
const Il = { decay: Nn, inertia: Nn, tween: ce, keyframes: ce, spring: _e };
function no(t) {
  typeof t.type == "string" && (t.type = Il[t.type]);
}
class bs {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((e) => {
      this.resolve = e;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(e, n) {
    return this.finished.then(e, n);
  }
}
const Bl = (t) => t / 100;
class He extends bs {
  constructor(e) {
    super(),
      (this.state = "idle"),
      (this.startTime = null),
      (this.isStopped = !1),
      (this.currentTime = 0),
      (this.holdTime = null),
      (this.playbackSpeed = 1),
      (this.delayState = { done: !1, value: void 0 }),
      (this.stop = () => {
        const { motionValue: n } = this.options;
        n && n.updatedAt !== tt.now() && this.tick(tt.now()),
          (this.isStopped = !0),
          this.state !== "idle" && (this.teardown(), this.options.onStop?.());
      }),
      (this.options = e),
      this.initAnimation(),
      this.play(),
      e.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: e } = this;
    no(e);
    const {
      type: n = ce,
      repeat: s = 0,
      repeatDelay: i = 0,
      repeatType: o,
      velocity: r = 0,
    } = e;
    let { keyframes: a } = e;
    const l = n || ce;
    l !== ce &&
      typeof a[0] != "number" &&
      ((this.mixKeyframes = we(Bl, Jr(a[0], a[1]))), (a = [0, 100]));
    const c = l({ ...e, keyframes: a });
    o === "mirror" &&
      (this.mirroredGenerator = l({
        ...e,
        keyframes: [...a].reverse(),
        velocity: -r,
      })),
      c.calculatedDuration === null && (c.calculatedDuration = xs(c));
    const { calculatedDuration: u } = c;
    (this.calculatedDuration = u),
      (this.resolvedDuration = u + i),
      (this.totalDuration = this.resolvedDuration * (s + 1) - i),
      (this.generator = c);
  }
  updateTime(e) {
    const n = Math.round(e - this.startTime) * this.playbackSpeed;
    this.holdTime !== null
      ? (this.currentTime = this.holdTime)
      : (this.currentTime = n);
  }
  tick(e, n = !1) {
    const {
      generator: s,
      totalDuration: i,
      mixKeyframes: o,
      mirroredGenerator: r,
      resolvedDuration: a,
      calculatedDuration: l,
    } = this;
    if (this.startTime === null) return s.next(0);
    const {
      delay: c = 0,
      keyframes: u,
      repeat: f,
      repeatType: d,
      repeatDelay: p,
      type: h,
      onUpdate: y,
      finalKeyframe: x,
    } = this.options;
    this.speed > 0
      ? (this.startTime = Math.min(this.startTime, e))
      : this.speed < 0 &&
        (this.startTime = Math.min(e - i / this.speed, this.startTime)),
      n ? (this.currentTime = e) : this.updateTime(e);
    const g = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1),
      v = this.playbackSpeed >= 0 ? g < 0 : g > i;
    (this.currentTime = Math.max(g, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = i);
    let b = this.currentTime,
      T = s;
    if (f) {
      const S = Math.min(this.currentTime, i) / a;
      let M = Math.floor(S),
        P = S % 1;
      !P && S >= 1 && (P = 1),
        P === 1 && M--,
        (M = Math.min(M, f + 1)),
        M % 2 &&
          (d === "reverse"
            ? ((P = 1 - P), p && (P -= p / a))
            : d === "mirror" && (T = r)),
        (b = mt(0, 1, P) * a);
    }
    let C;
    v
      ? ((this.delayState.value = u[0]), (C = this.delayState))
      : (C = T.next(b)),
      o && !v && (C.value = o(C.value));
    let { done: E } = C;
    !v &&
      l !== null &&
      (E =
        this.playbackSpeed >= 0
          ? this.currentTime >= i
          : this.currentTime <= 0);
    const A =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && E));
    return (
      A && h !== Nn && (C.value = en(u, this.options, x, this.speed)),
      y && y(C.value),
      A && this.finish(),
      C
    );
  }
  then(e, n) {
    return this.finished.then(e, n);
  }
  get duration() {
    return at(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + at(e);
  }
  get time() {
    return at(this.currentTime);
  }
  set time(e) {
    (e = rt(e)),
      (this.currentTime = e),
      this.startTime === null ||
      this.holdTime !== null ||
      this.playbackSpeed === 0
        ? (this.holdTime = e)
        : this.driver &&
          (this.startTime = this.driver.now() - e / this.playbackSpeed),
      this.driver
        ? this.driver.start(!1)
        : ((this.startTime = 0),
          (this.state = "paused"),
          (this.holdTime = e),
          this.tick(e));
  }
  getGeneratorVelocity() {
    const e = this.currentTime;
    if (e <= 0) return this.options.velocity || 0;
    if (this.generator.velocity) return this.generator.velocity(e);
    const n = this.generator.next(e).value;
    return to((s) => this.generator.next(s).value, e, n);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(e) {
    const n = this.playbackSpeed !== e;
    n && this.driver && this.updateTime(tt.now()),
      (this.playbackSpeed = e),
      n && this.driver && (this.time = at(this.currentTime));
  }
  play() {
    if (this.isStopped) return;
    const { driver: e = Tl, startTime: n } = this.options;
    this.driver || (this.driver = e((i) => this.tick(i))),
      this.options.onPlay?.();
    const s = this.driver.now();
    this.state === "finished"
      ? (this.updateFinished(), (this.startTime = s))
      : this.holdTime !== null
      ? (this.startTime = s - this.holdTime)
      : this.startTime || (this.startTime = n ?? s),
      this.state === "finished" &&
        this.speed < 0 &&
        (this.startTime += this.calculatedDuration),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start();
  }
  pause() {
    (this.state = "paused"),
      this.updateTime(tt.now()),
      (this.holdTime = this.currentTime);
  }
  complete() {
    this.state !== "running" && this.play(),
      (this.state = "finished"),
      (this.holdTime = null);
  }
  finish() {
    this.notifyFinished(),
      this.teardown(),
      (this.state = "finished"),
      this.options.onComplete?.();
  }
  cancel() {
    (this.holdTime = null),
      (this.startTime = 0),
      this.tick(0),
      this.teardown(),
      this.options.onCancel?.();
  }
  teardown() {
    (this.state = "idle"),
      this.stopDriver(),
      (this.startTime = this.holdTime = null);
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(e) {
    return (this.startTime = 0), this.tick(e, !0);
  }
  attachTimeline(e) {
    return (
      this.options.allowFlatten &&
        ((this.options.type = "keyframes"),
        (this.options.ease = "linear"),
        this.initAnimation()),
      this.driver?.stop(),
      e.observe(this)
    );
  }
}
function Fl(t) {
  for (let e = 1; e < t.length; e++) t[e] ?? (t[e] = t[e - 1]);
}
const It = (t) => (t * 180) / Math.PI,
  In = (t) => {
    const e = It(Math.atan2(t[1], t[0]));
    return Bn(e);
  },
  Ol = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
    rotate: In,
    rotateZ: In,
    skewX: (t) => It(Math.atan(t[1])),
    skewY: (t) => It(Math.atan(t[2])),
    skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2,
  },
  Bn = (t) => ((t = t % 360), t < 0 && (t += 360), t),
  ii = In,
  ri = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]),
  oi = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]),
  Ul = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: ri,
    scaleY: oi,
    scale: (t) => (ri(t) + oi(t)) / 2,
    rotateX: (t) => Bn(It(Math.atan2(t[6], t[5]))),
    rotateY: (t) => Bn(It(Math.atan2(-t[2], t[0]))),
    rotateZ: ii,
    rotate: ii,
    skewX: (t) => It(Math.atan(t[4])),
    skewY: (t) => It(Math.atan(t[1])),
    skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2,
  };
function Fn(t) {
  return t.includes("scale") ? 1 : 0;
}
function On(t, e) {
  if (!t || t === "none") return Fn(e);
  const n = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let s, i;
  if (n) (s = Ul), (i = n);
  else {
    const a = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    (s = Ol), (i = a);
  }
  if (!i) return Fn(e);
  const o = s[e],
    r = i[1].split(",").map(Wl);
  return typeof o == "function" ? o(r) : r[o];
}
const zl = (t, e) => {
  const { transform: n = "none" } = getComputedStyle(t);
  return On(n, e);
};
function Wl(t) {
  return parseFloat(t.trim());
}
const Jt = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  Qt = new Set([...Jt, "pathRotation"]),
  ai = (t) => t === Zt || t === V,
  $l = new Set(["x", "y", "z"]),
  _l = Jt.filter((t) => !$l.has(t));
function Hl(t) {
  const e = [];
  return (
    _l.forEach((n) => {
      const s = t.getValue(n);
      s !== void 0 &&
        (e.push([n, s.get()]), s.set(n.startsWith("scale") ? 1 : 0));
    }),
    e
  );
}
const Et = {
  width: (
    { x: t },
    { paddingLeft: e = "0", paddingRight: n = "0", boxSizing: s }
  ) => {
    const i = t.max - t.min;
    return s === "border-box" ? i : i - parseFloat(e) - parseFloat(n);
  },
  height: (
    { y: t },
    { paddingTop: e = "0", paddingBottom: n = "0", boxSizing: s }
  ) => {
    const i = t.max - t.min;
    return s === "border-box" ? i : i - parseFloat(e) - parseFloat(n);
  },
  top: (t, { top: e }) => parseFloat(e),
  left: (t, { left: e }) => parseFloat(e),
  bottom: ({ y: t }, { top: e }) => parseFloat(e) + (t.max - t.min),
  right: ({ x: t }, { left: e }) => parseFloat(e) + (t.max - t.min),
  x: (t, { transform: e }) => On(e, "x"),
  y: (t, { transform: e }) => On(e, "y"),
};
Et.translateX = Et.x;
Et.translateY = Et.y;
const Bt = new Set();
let Un = !1,
  zn = !1,
  Wn = !1;
function so() {
  if (zn) {
    const t = Array.from(Bt).filter((s) => s.needsMeasurement),
      e = new Set(t.map((s) => s.element)),
      n = new Map();
    e.forEach((s) => {
      const i = Hl(s);
      i.length && (n.set(s, i), s.render());
    }),
      t.forEach((s) => s.measureInitialState()),
      e.forEach((s) => {
        s.render();
        const i = n.get(s);
        i &&
          i.forEach(([o, r]) => {
            s.getValue(o)?.set(r);
          });
      }),
      t.forEach((s) => s.measureEndState()),
      t.forEach((s) => {
        s.suspendedScrollY !== void 0 && window.scrollTo(0, s.suspendedScrollY);
      });
  }
  (zn = !1), (Un = !1), Bt.forEach((t) => t.complete(Wn)), Bt.clear();
}
function io() {
  Bt.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (zn = !0);
  });
}
function Kl() {
  (Wn = !0), io(), so(), (Wn = !1);
}
class ws {
  constructor(e, n, s, i, o, r = !1) {
    (this.state = "pending"),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.unresolvedKeyframes = [...e]),
      (this.onComplete = n),
      (this.name = s),
      (this.motionValue = i),
      (this.element = o),
      (this.isAsync = r);
  }
  scheduleResolve() {
    (this.state = "scheduled"),
      this.isAsync
        ? (Bt.add(this), Un || ((Un = !0), D.read(io), D.resolveKeyframes(so)))
        : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: e,
      name: n,
      element: s,
      motionValue: i,
    } = this;
    if (e[0] === null) {
      const o = i?.get(),
        r = e[e.length - 1];
      if (o !== void 0) e[0] = o;
      else if (s && n) {
        const a = s.readValue(n, r);
        a != null && (e[0] = a);
      }
      e[0] === void 0 && (e[0] = r), i && o === void 0 && i.set(e[0]);
    }
    Fl(e);
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete(e = !1) {
    (this.state = "complete"),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e),
      Bt.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Bt.delete(this), (this.state = "pending"));
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const Gl = (t) => t.startsWith("--");
function ro(t, e, n) {
  Gl(e) ? t.style.setProperty(e, n) : (t.style[e] = n);
}
const Xl = {};
function Ts(t, e) {
  const n = Lr(t);
  return () => Xl[e] ?? n();
}
const Ss = Ts(() => window.ScrollTimeline !== void 0, "scrollTimeline"),
  oo = Ts(() => window.ViewTimeline !== void 0, "viewTimeline"),
  ao = Ts(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  ie = ([t, e, n, s]) => `cubic-bezier(${t}, ${e}, ${n}, ${s})`,
  li = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: ie([0, 0.65, 0.55, 1]),
    circOut: ie([0.55, 0, 1, 0.45]),
    backIn: ie([0.31, 0.01, 0.66, -0.59]),
    backOut: ie([0.33, 1.53, 0.69, 0.99]),
  };
function lo(t, e) {
  if (t)
    return typeof t == "function"
      ? ao()
        ? Qr(t, e)
        : "ease-out"
      : $r(t)
      ? ie(t)
      : Array.isArray(t)
      ? t.map((n) => lo(n, e) || li.easeOut)
      : li[t];
}
function Yl(
  t,
  e,
  n,
  {
    delay: s = 0,
    duration: i = 300,
    repeat: o = 0,
    repeatType: r = "loop",
    ease: a = "easeOut",
    times: l,
  } = {},
  c = void 0
) {
  const u = { [e]: n };
  l && (u.offset = l);
  const f = lo(a, i);
  Array.isArray(f) && (u.easing = f);
  const d = {
    delay: s,
    duration: i,
    easing: Array.isArray(f) ? "linear" : f,
    fill: "both",
    iterations: o + 1,
    direction: r === "reverse" ? "alternate" : "normal",
  };
  return c && (d.pseudoElement = c), t.animate(u, d);
}
function co(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
function ql({ type: t, ...e }) {
  return co(t) && ao()
    ? t.applyToOptions(e)
    : (e.duration ?? (e.duration = 300), e.ease ?? (e.ease = "easeOut"), e);
}
class uo extends bs {
  constructor(e) {
    if (
      (super(),
      (this.finishedTime = null),
      (this.isStopped = !1),
      (this.manualStartTime = null),
      !e)
    )
      return;
    const {
      element: n,
      name: s,
      keyframes: i,
      pseudoElement: o,
      allowFlatten: r = !1,
      finalKeyframe: a,
      onComplete: l,
    } = e;
    (this.isPseudoElement = !!o),
      (this.allowFlatten = r),
      (this.options = e),
      cs(typeof e.type != "string");
    const c = ql(e);
    (this.animation = Yl(n, s, i, c, o)),
      c.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !o)) {
          const u = en(i, this.options, a, this.speed);
          this.updateMotionValue && this.updateMotionValue(u),
            ro(n, s, u),
            this.animation.cancel();
        }
        l?.(), this.notifyFinished();
      });
  }
  play() {
    this.isStopped ||
      ((this.manualStartTime = null),
      this.animation.play(),
      this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {}
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: e } = this;
    e === "idle" ||
      e === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
      this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    const e = this.options?.element;
    !this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const e = this.animation.effect?.getComputedTiming?.().duration || 0;
    return at(Number(e));
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + at(e);
  }
  get time() {
    return at(Number(this.animation.currentTime) || 0);
  }
  set time(e) {
    const n = this.finishedTime !== null;
    (this.manualStartTime = null),
      (this.finishedTime = null),
      (this.animation.currentTime = rt(e)),
      n && this.animation.pause();
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(e) {
    e < 0 && (this.finishedTime = null), (this.animation.playbackRate = e);
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(e) {
    this.manualStartTime = this.animation.startTime = e;
  }
  attachTimeline({ timeline: e, rangeStart: n, rangeEnd: s, observe: i }) {
    return (
      this.allowFlatten &&
        this.animation.effect?.updateTiming({ easing: "linear" }),
      (this.animation.onfinish = null),
      e && Ss()
        ? ((this.animation.timeline = e),
          n && (this.animation.rangeStart = n),
          s && (this.animation.rangeEnd = s),
          nt)
        : i(this)
    );
  }
}
const fo = { anticipate: Or, backInOut: Fr, circInOut: zr };
function Zl(t) {
  return t in fo;
}
function Jl(t) {
  typeof t.ease == "string" && Zl(t.ease) && (t.ease = fo[t.ease]);
}
const xn = 10;
class Ql extends uo {
  constructor(e) {
    Jl(e),
      no(e),
      super(e),
      e.startTime !== void 0 &&
        e.autoplay !== !1 &&
        (this.startTime = e.startTime),
      (this.options = e);
  }
  updateMotionValue(e) {
    const {
      motionValue: n,
      onUpdate: s,
      onComplete: i,
      element: o,
      ...r
    } = this.options;
    if (!n) return;
    if (e !== void 0) {
      n.set(e);
      return;
    }
    const a = new He({ ...r, autoplay: !1 }),
      l = Math.max(xn, tt.now() - this.startTime),
      c = mt(0, xn, l - xn),
      u = a.sample(l).value,
      { name: f } = this.options;
    o && f && ro(o, f, u),
      n.setWithVelocity(a.sample(Math.max(0, l - c)).value, u, c),
      a.stop();
  }
}
const ci = (t, e) =>
  e === "zIndex"
    ? !1
    : !!(
        typeof t == "number" ||
        Array.isArray(t) ||
        (typeof t == "string" &&
          (ht.test(t) || t === "0") &&
          !t.startsWith("url("))
      );
function tc(t) {
  const e = t[0];
  if (t.length === 1) return !0;
  for (let n = 0; n < t.length; n++) if (t[n] !== e) return !0;
}
function ec(t, e, n, s) {
  const i = t[0];
  if (i === null) return !1;
  if (e === "display" || e === "visibility") return !0;
  const o = t[t.length - 1],
    r = ci(i, e),
    a = ci(o, e);
  return !r || !a ? !1 : tc(t) || ((n === "spring" || co(n)) && s);
}
function $n(t) {
  (t.duration = 0), (t.type = "keyframes");
}
const ho = new Set(["opacity", "clipPath", "filter", "transform"]),
  nc = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function sc(t) {
  for (let e = 0; e < t.length; e++)
    if (typeof t[e] == "string" && nc.test(t[e])) return !0;
  return !1;
}
const ic = new Set([
    "color",
    "backgroundColor",
    "outlineColor",
    "fill",
    "stroke",
    "borderColor",
    "borderTopColor",
    "borderRightColor",
    "borderBottomColor",
    "borderLeftColor",
  ]),
  rc = Lr(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function oc(t) {
  const {
    motionValue: e,
    name: n,
    repeatDelay: s,
    repeatType: i,
    damping: o,
    type: r,
    keyframes: a,
  } = t;
  if (!(e?.owner?.current instanceof HTMLElement)) return !1;
  const { onUpdate: c, transformTemplate: u } = e.owner.getProps();
  return (
    rc() &&
    n &&
    (ho.has(n) || (ic.has(n) && sc(a))) &&
    (n !== "transform" || !u) &&
    !c &&
    !s &&
    i !== "mirror" &&
    o !== 0 &&
    r !== "inertia"
  );
}
const ac = 40;
class lc extends bs {
  constructor({
    autoplay: e = !0,
    delay: n = 0,
    type: s = "keyframes",
    repeat: i = 0,
    repeatDelay: o = 0,
    repeatType: r = "loop",
    keyframes: a,
    name: l,
    motionValue: c,
    element: u,
    ...f
  }) {
    super(),
      (this.stop = () => {
        this._animation && (this._animation.stop(), this.stopTimeline?.()),
          this.keyframeResolver?.cancel();
      }),
      (this.createdAt = tt.now());
    const d = {
        autoplay: e,
        delay: n,
        type: s,
        repeat: i,
        repeatDelay: o,
        repeatType: r,
        name: l,
        motionValue: c,
        element: u,
        ...f,
      },
      p = u?.KeyframeResolver || ws;
    (this.keyframeResolver = new p(
      a,
      (h, y, x) => this.onKeyframesResolved(h, y, d, !x),
      l,
      c,
      u
    )),
      this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(e, n, s, i) {
    this.keyframeResolver = void 0;
    const {
      name: o,
      type: r,
      velocity: a,
      delay: l,
      isHandoff: c,
      onUpdate: u,
    } = s;
    this.resolvedAt = tt.now();
    let f = !0;
    ec(e, o, r, a) ||
      ((f = !1),
      (Vt.instantAnimations || !l) && u?.(en(e, s, n)),
      (e[0] = e[e.length - 1]),
      $n(s),
      (s.repeat = 0));
    const p = {
        startTime: i
          ? this.resolvedAt
            ? this.resolvedAt - this.createdAt > ac
              ? this.resolvedAt
              : this.createdAt
            : this.createdAt
          : void 0,
        finalKeyframe: n,
        ...s,
        keyframes: e,
      },
      h = f && !c && oc(p),
      y = p.motionValue?.owner?.current;
    let x;
    if (h)
      try {
        x = new Ql({ ...p, element: y });
      } catch {
        x = new He(p);
      }
    else x = new He(p);
    x.finished
      .then(() => {
        this.notifyFinished();
      })
      .catch(nt),
      this.pendingTimeline &&
        ((this.stopTimeline = x.attachTimeline(this.pendingTimeline)),
        (this.pendingTimeline = void 0)),
      (this._animation = x);
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(e, n) {
    return this.finished.finally(e).then(() => {});
  }
  get animation() {
    return (
      this._animation || (this.keyframeResolver?.resume(), Kl()),
      this._animation
    );
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(e) {
    this.animation.time = e;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(e) {
    this.animation.speed = e;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(e) {
    return (
      this._animation
        ? (this.stopTimeline = this.animation.attachTimeline(e))
        : (this.pendingTimeline = e),
      () => this.stop()
    );
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function po(t, e, n, s = 0, i = 1) {
  const o = Array.from(t)
      .sort((c, u) => c.sortNodePosition(u))
      .indexOf(e),
    r = t.size,
    a = (r - 1) * s;
  return typeof n == "function" ? n(o, r) : i === 1 ? o * s : a - o * s;
}
const ui = 30,
  cc = (t) => !isNaN(parseFloat(t)),
  ue = { current: void 0 };
class uc {
  constructor(e, n = {}) {
    (this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (s) => {
        const i = tt.now();
        if (
          (this.updatedAt !== i && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(s),
          this.current !== this.prev &&
            (this.events.change?.notify(this.current), this.dependents))
        )
          for (const o of this.dependents) o.dirty();
      }),
      (this.hasAnimated = !1),
      this.setCurrent(e),
      (this.owner = n.owner);
  }
  setCurrent(e) {
    (this.current = e),
      (this.updatedAt = tt.now()),
      this.canTrackVelocity === null &&
        e !== void 0 &&
        (this.canTrackVelocity = cc(this.current));
  }
  setPrevFrameValue(e = this.current) {
    (this.prevFrameValue = e), (this.prevUpdatedAt = this.updatedAt);
  }
  onChange(e) {
    return this.on("change", e);
  }
  on(e, n) {
    this.events[e] || (this.events[e] = new us());
    const s = this.events[e].add(n);
    return e === "change"
      ? () => {
          s(),
            D.read(() => {
              this.events.change.getSize() || this.stop();
            });
        }
      : s;
  }
  clearListeners() {
    for (const e in this.events) this.events[e].clear();
  }
  attach(e, n) {
    (this.passiveEffect = e), (this.stopPassiveEffect = n);
  }
  set(e) {
    this.passiveEffect
      ? this.passiveEffect(e, this.updateAndNotify)
      : this.updateAndNotify(e);
  }
  setWithVelocity(e, n, s) {
    this.set(n),
      (this.prev = void 0),
      (this.prevFrameValue = e),
      (this.prevUpdatedAt = this.updatedAt - s);
  }
  jump(e, n = !0) {
    this.updateAndNotify(e),
      (this.prev = e),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      n && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(e) {
    this.dependents || (this.dependents = new Set()), this.dependents.add(e);
  }
  removeDependent(e) {
    this.dependents && this.dependents.delete(e);
  }
  get() {
    return ue.current && ue.current.push(this), this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const e = tt.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      e - this.updatedAt > ui
    )
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, ui);
    return fs(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  start(e) {
    return (
      this.stop(),
      new Promise((n) => {
        (this.hasAnimated = !0),
          (this.animation = e(n)),
          this.events.animationStart && this.events.animationStart.notify();
      }).then(() => {
        this.events.animationComplete && this.events.animationComplete.notify(),
          this.clearAnimation();
      })
    );
  }
  stop() {
    this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation();
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    this.dependents?.clear(),
      this.events.destroy?.notify(),
      this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function dt(t, e) {
  return new uc(t, e);
}
function mo(t, e) {
  if (t?.inherit && e) {
    const { inherit: n, ...s } = t;
    return { ...e, ...s };
  }
  return t;
}
function As(t, e) {
  const n = t?.[e] ?? t?.default ?? t;
  return n !== t ? mo(n, t) : n;
}
const fc = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  dc = (t) => ({
    type: "spring",
    stiffness: 550,
    damping: t === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  hc = { type: "keyframes", duration: 0.8 },
  pc = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  mc = (t, { keyframes: e }) =>
    e.length > 2
      ? hc
      : Qt.has(t)
      ? t.startsWith("scale")
        ? dc(e[1])
        : fc
      : pc,
  gc = new Set([
    "when",
    "delay",
    "delayChildren",
    "staggerChildren",
    "staggerDirection",
    "repeat",
    "repeatType",
    "repeatDelay",
    "from",
    "elapsed",
  ]);
function yc(t) {
  for (const e in t) if (!gc.has(e)) return !0;
  return !1;
}
const Ps =
    (t, e, n, s = {}, i, o) =>
    (r) => {
      const a = As(s, t) || {},
        l = a.delay || s.delay || 0;
      let { elapsed: c = 0 } = s;
      c = c - rt(l);
      const u = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: e.getVelocity(),
        ...a,
        delay: -c,
        onUpdate: (d) => {
          e.set(d), a.onUpdate && a.onUpdate(d);
        },
        onComplete: () => {
          r(), a.onComplete && a.onComplete();
        },
        name: t,
        motionValue: e,
        element: o ? void 0 : i,
      };
      yc(a) || Object.assign(u, mc(t, u)),
        u.duration && (u.duration = rt(u.duration)),
        u.repeatDelay && (u.repeatDelay = rt(u.repeatDelay)),
        u.from !== void 0 && (u.keyframes[0] = u.from);
      let f = !1;
      if (
        ((u.type === !1 || (u.duration === 0 && !u.repeatDelay)) &&
          ($n(u), u.delay === 0 && (f = !0)),
        (Vt.instantAnimations ||
          Vt.skipAnimations ||
          i?.shouldSkipAnimations ||
          a.skipAnimations) &&
          ((f = !0), $n(u), (u.delay = 0)),
        (u.allowFlatten = !a.type && !a.ease),
        f && !o && e.get() !== void 0)
      ) {
        const d = en(u.keyframes, a);
        if (d !== void 0) {
          D.update(() => {
            u.onUpdate(d), u.onComplete();
          });
          return;
        }
      }
      return a.isSync ? new He(u) : new lc(u);
    },
  xc = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function vc(t) {
  const e = xc.exec(t);
  if (!e) return [,];
  const [, n, s, i] = e;
  return [`--${n ?? s}`, i];
}
function go(t, e, n = 1) {
  const [s, i] = vc(t);
  if (!s) return;
  const o = window.getComputedStyle(e).getPropertyValue(s);
  if (o) {
    const r = o.trim();
    return kr(r) ? parseFloat(r) : r;
  }
  return ps(i) ? go(i, e, n + 1) : i;
}
function fi(t) {
  const e = [{}, {}];
  return (
    t?.values.forEach((n, s) => {
      (e[0][s] = n.get()), (e[1][s] = n.getVelocity());
    }),
    e
  );
}
function Cs(t, e, n, s) {
  if (typeof e == "function") {
    const [i, o] = fi(s);
    e = e(n !== void 0 ? n : t.custom, i, o);
  }
  if (
    (typeof e == "string" && (e = t.variants && t.variants[e]),
    typeof e == "function")
  ) {
    const [i, o] = fi(s);
    e = e(n !== void 0 ? n : t.custom, i, o);
  }
  return e;
}
function Ft(t, e, n) {
  const s = t.getProps();
  return Cs(s, e, n !== void 0 ? n : s.custom, t);
}
const yo = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    ...Jt,
  ]),
  _n = (t) => Array.isArray(t);
function bc(t, e, n) {
  t.hasValue(e) ? t.getValue(e).set(n) : t.addValue(e, dt(n));
}
function wc(t) {
  return _n(t) ? t[t.length - 1] || 0 : t;
}
function Tc(t, e) {
  const n = Ft(t, e);
  let { transitionEnd: s = {}, transition: i = {}, ...o } = n || {};
  o = { ...o, ...s };
  for (const r in o) {
    const a = wc(o[r]);
    bc(t, r, a);
  }
}
const Z = (t) => !!(t && t.getVelocity);
function Sc(t) {
  return !!(Z(t) && t.add);
}
function Hn(t, e) {
  const n = t.getValue("willChange");
  if (Sc(n)) return n.add(e);
  if (!n && Vt.WillChange) {
    const s = new Vt.WillChange("auto");
    t.addValue("willChange", s), s.add(e);
  }
}
function Es(t) {
  return t.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
const Ac = "framerAppearId",
  xo = "data-" + Es(Ac);
function vo(t) {
  return t.props[xo];
}
function Pc({ protectedKeys: t, needsAnimating: e }, n) {
  const s = t.hasOwnProperty(n) && e[n] !== !0;
  return (e[n] = !1), s;
}
function bo(t, e, { delay: n = 0, transitionOverride: s, type: i } = {}) {
  let { transition: o, transitionEnd: r, ...a } = e;
  const l = t.getDefaultTransition();
  o = o ? mo(o, l) : l;
  const c = o?.reduceMotion,
    u = o?.skipAnimations;
  s && (o = s);
  const f = [],
    d = i && t.animationState && t.animationState.getState()[i],
    p = o?.path;
  p && p.animateVisualElement(t, a, o, n, f);
  for (const h in a) {
    const y = t.getValue(h, t.latestValues[h] ?? null),
      x = a[h];
    if (x === void 0 || (d && Pc(d, h))) continue;
    const g = { delay: n, ...As(o || {}, h) };
    u && (g.skipAnimations = !0);
    const v = y.get();
    if (
      v !== void 0 &&
      !y.isAnimating() &&
      !Array.isArray(x) &&
      x === v &&
      !g.velocity
    ) {
      D.update(() => y.set(x));
      continue;
    }
    let b = !1;
    if (window.MotionHandoffAnimation) {
      const E = vo(t);
      if (E) {
        const A = window.MotionHandoffAnimation(E, h, D);
        A !== null && ((g.startTime = A), (b = !0));
      }
    }
    Hn(t, h);
    const T = c ?? t.shouldReduceMotion;
    y.start(Ps(h, y, x, T && yo.has(h) ? { type: !1 } : g, t, b));
    const C = y.animation;
    C && f.push(C);
  }
  if (r) {
    const h = () =>
      D.update(() => {
        r && Tc(t, r);
      });
    f.length ? Promise.all(f).then(h) : h();
  }
  return f;
}
function Kn(t, e, n = {}) {
  const s = Ft(t, e, n.type === "exit" ? t.presenceContext?.custom : void 0);
  let { transition: i = t.getDefaultTransition() || {} } = s || {};
  n.transitionOverride && (i = n.transitionOverride);
  const o = s ? () => Promise.all(bo(t, s, n)) : () => Promise.resolve(),
    r =
      t.variantChildren && t.variantChildren.size
        ? (l = 0) => {
            const {
              delayChildren: c = 0,
              staggerChildren: u,
              staggerDirection: f,
            } = i;
            return Cc(t, e, l, c, u, f, n);
          }
        : () => Promise.resolve(),
    { when: a } = i;
  if (a) {
    const [l, c] = a === "beforeChildren" ? [o, r] : [r, o];
    return l().then(() => c());
  } else return Promise.all([o(), r(n.delay)]);
}
function Cc(t, e, n = 0, s = 0, i = 0, o = 1, r) {
  const a = [];
  for (const l of t.variantChildren)
    l.notify("AnimationStart", e),
      a.push(
        Kn(l, e, {
          ...r,
          delay:
            n +
            (typeof s == "function" ? 0 : s) +
            po(t.variantChildren, l, s, i, o),
        }).then(() => l.notify("AnimationComplete", e))
      );
  return Promise.all(a);
}
function Ec(t, e, n = {}) {
  t.notify("AnimationStart", e);
  let s;
  if (Array.isArray(e)) {
    const i = e.map((o) => Kn(t, o, n));
    s = Promise.all(i);
  } else if (typeof e == "string") s = Kn(t, e, n);
  else {
    const i = typeof e == "function" ? Ft(t, e, n.custom) : e;
    s = Promise.all(bo(t, i, n));
  }
  return s.then(() => {
    t.notify("AnimationComplete", e);
  });
}
const Mc = { test: (t) => t === "auto", parse: (t) => t },
  wo = (t) => (e) => e.test(t),
  To = [Zt, V, vt, At, sl, nl, Mc],
  di = (t) => To.find(wo(t));
function Vc(t) {
  return typeof t == "number"
    ? t === 0
    : t !== null
    ? t === "none" || t === "0" || Dr(t)
    : !0;
}
const kc = new Set(["brightness", "contrast", "saturate", "opacity"]);
function jc(t) {
  const [e, n] = t.slice(0, -1).split("(");
  if (e === "drop-shadow") return t;
  const [s] = n.match(ms) || [];
  if (!s) return t;
  const i = n.replace(s, "");
  let o = kc.has(e) ? 1 : 0;
  return s !== n && (o *= 100), e + "(" + o + i + ")";
}
const Dc = /\b([a-z-]*)\(.*?\)/gu,
  Gn = {
    ...ht,
    getAnimatableNone: (t) => {
      const e = t.match(Dc);
      return e ? e.map(jc).join(" ") : t;
    },
  },
  Xn = {
    ...ht,
    getAnimatableNone: (t) => {
      const e = ht.parse(t);
      return ht.createTransformer(t)(
        e.map((s) =>
          typeof s == "number"
            ? 0
            : typeof s == "object"
            ? { ...s, alpha: 1 }
            : s
        )
      );
    },
  },
  hi = { ...Zt, transform: Math.round },
  Lc = {
    rotate: At,
    pathRotation: At,
    rotateX: At,
    rotateY: At,
    rotateZ: At,
    scale: Me,
    scaleX: Me,
    scaleY: Me,
    scaleZ: Me,
    skew: At,
    skewX: At,
    skewY: At,
    distance: V,
    translateX: V,
    translateY: V,
    translateZ: V,
    x: V,
    y: V,
    z: V,
    perspective: V,
    transformPerspective: V,
    opacity: me,
    originX: Qs,
    originY: Qs,
    originZ: V,
  },
  Ke = {
    borderWidth: V,
    borderTopWidth: V,
    borderRightWidth: V,
    borderBottomWidth: V,
    borderLeftWidth: V,
    borderRadius: V,
    borderTopLeftRadius: V,
    borderTopRightRadius: V,
    borderBottomRightRadius: V,
    borderBottomLeftRadius: V,
    width: V,
    maxWidth: V,
    height: V,
    maxHeight: V,
    top: V,
    right: V,
    bottom: V,
    left: V,
    inset: V,
    insetBlock: V,
    insetBlockStart: V,
    insetBlockEnd: V,
    insetInline: V,
    insetInlineStart: V,
    insetInlineEnd: V,
    padding: V,
    paddingTop: V,
    paddingRight: V,
    paddingBottom: V,
    paddingLeft: V,
    paddingBlock: V,
    paddingBlockStart: V,
    paddingBlockEnd: V,
    paddingInline: V,
    paddingInlineStart: V,
    paddingInlineEnd: V,
    margin: V,
    marginTop: V,
    marginRight: V,
    marginBottom: V,
    marginLeft: V,
    marginBlock: V,
    marginBlockStart: V,
    marginBlockEnd: V,
    marginInline: V,
    marginInlineStart: V,
    marginInlineEnd: V,
    fontSize: V,
    backgroundPositionX: V,
    backgroundPositionY: V,
    ...Lc,
    zIndex: hi,
    fillOpacity: me,
    strokeOpacity: me,
    numOctaves: hi,
  },
  Rc = {
    ...Ke,
    color: K,
    backgroundColor: K,
    outlineColor: K,
    fill: K,
    stroke: K,
    borderColor: K,
    borderTopColor: K,
    borderRightColor: K,
    borderBottomColor: K,
    borderLeftColor: K,
    filter: Gn,
    WebkitFilter: Gn,
    mask: Xn,
    WebkitMask: Xn,
  },
  So = (t) => Rc[t],
  Nc = new Set([Gn, Xn]);
function Ao(t, e) {
  let n = So(t);
  return (
    Nc.has(n) || (n = ht), n.getAnimatableNone ? n.getAnimatableNone(e) : void 0
  );
}
const Ic = new Set(["auto", "none", "0"]);
function Bc(t, e, n) {
  let s = 0,
    i;
  for (; s < t.length && !i; ) {
    const o = t[s];
    typeof o == "string" && !Ic.has(o) && Yt(o).values.length && (i = t[s]),
      s++;
  }
  if (i && n) for (const o of e) t[o] = Ao(n, i);
}
class Fc extends ws {
  constructor(e, n, s, i, o) {
    super(e, n, s, i, o, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, element: n, name: s } = this;
    if (!n || !n.current) return;
    super.readKeyframes();
    for (let u = 0; u < e.length; u++) {
      let f = e[u];
      if (typeof f == "string" && ((f = f.trim()), ps(f))) {
        const d = go(f, n.current);
        d !== void 0 && (e[u] = d),
          u === e.length - 1 && (this.finalKeyframe = f);
      }
    }
    if ((this.resolveNoneKeyframes(), !yo.has(s) || e.length !== 2)) return;
    const [i, o] = e,
      r = di(i),
      a = di(o),
      l = Js(i),
      c = Js(o);
    if (l !== c && Et[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (r !== a)
      if (ai(r) && ai(a))
        for (let u = 0; u < e.length; u++) {
          const f = e[u];
          typeof f == "string" && (e[u] = parseFloat(f));
        }
      else Et[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: e, name: n } = this,
      s = [];
    for (let i = 0; i < e.length; i++) (e[i] === null || Vc(e[i])) && s.push(i);
    s.length && Bc(e, s, n);
  }
  measureInitialState() {
    const { element: e, unresolvedKeyframes: n, name: s } = this;
    if (!e || !e.current) return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = Et[s](
        e.measureViewportBox(),
        window.getComputedStyle(e.current)
      )),
      (n[0] = this.measuredOrigin);
    const i = n[n.length - 1];
    i !== void 0 && e.getValue(s, i).jump(i, !1);
  }
  measureEndState() {
    const { element: e, name: n, unresolvedKeyframes: s } = this;
    if (!e || !e.current) return;
    const i = e.getValue(n);
    i && i.jump(this.measuredOrigin, !1);
    const o = s.length - 1,
      r = s[o];
    (s[o] = Et[n](e.measureViewportBox(), window.getComputedStyle(e.current))),
      r !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = r),
      this.removedTransforms?.length &&
        this.removedTransforms.forEach(([a, l]) => {
          e.getValue(a).set(l);
        }),
      this.resolveNoneKeyframes();
  }
}
function Po(t, e, n) {
  if (t == null) return [];
  if (t instanceof EventTarget) return [t];
  if (typeof t == "string") {
    const i = document.querySelectorAll(t);
    return i ? Array.from(i) : [];
  }
  return Array.from(t).filter((s) => s != null);
}
const Yn = (t, e) => (e && typeof t == "number" ? e.transform(t) : t);
function fe(t) {
  return jr(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
const { schedule: qt, cancel: Co } = _r(queueMicrotask, !1),
  ft = { x: !1, y: !1 };
function Eo() {
  return ft.x || ft.y;
}
function Oc(t) {
  return t === "x" || t === "y"
    ? ft[t]
      ? null
      : ((ft[t] = !0),
        () => {
          ft[t] = !1;
        })
    : ft.x || ft.y
    ? null
    : ((ft.x = ft.y = !0),
      () => {
        ft.x = ft.y = !1;
      });
}
function Mo(t, e) {
  const n = Po(t),
    s = new AbortController(),
    i = { passive: !0, ...e, signal: s.signal };
  return [n, i, () => s.abort()];
}
function Uc(t) {
  return !(t.pointerType === "touch" || Eo());
}
function zc(t, e, n = {}) {
  const [s, i, o] = Mo(t, n);
  return (
    s.forEach((r) => {
      let a = !1,
        l = !1,
        c;
      const u = () => {
          r.removeEventListener("pointerleave", h);
        },
        f = (x) => {
          c && (c(x), (c = void 0)), u();
        },
        d = (x) => {
          (a = !1),
            window.removeEventListener("pointerup", d),
            window.removeEventListener("pointercancel", d),
            l && ((l = !1), f(x));
        },
        p = () => {
          (a = !0),
            window.addEventListener("pointerup", d, i),
            window.addEventListener("pointercancel", d, i);
        },
        h = (x) => {
          if (x.pointerType !== "touch") {
            if (a) {
              l = !0;
              return;
            }
            f(x);
          }
        },
        y = (x) => {
          if (!Uc(x)) return;
          l = !1;
          const g = e(r, x);
          typeof g == "function" &&
            ((c = g), r.addEventListener("pointerleave", h, i));
        };
      r.addEventListener("pointerenter", y, i),
        r.addEventListener("pointerdown", p, i);
    }),
    o
  );
}
const Vo = (t, e) => (e ? (t === e ? !0 : Vo(t, e.parentElement)) : !1),
  Ms = (t) =>
    t.pointerType === "mouse"
      ? typeof t.button != "number" || t.button <= 0
      : t.isPrimary !== !1,
  Wc = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function $c(t) {
  return Wc.has(t.tagName) || t.isContentEditable === !0;
}
const _c = new Set(["INPUT", "SELECT", "TEXTAREA"]);
function Hc(t) {
  return _c.has(t.tagName) || t.isContentEditable === !0;
}
const Re = new WeakSet();
function pi(t) {
  return (e) => {
    e.key === "Enter" && t(e);
  };
}
function vn(t, e) {
  t.dispatchEvent(
    new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 })
  );
}
const Kc = (t, e) => {
  const n = t.currentTarget;
  if (!n) return;
  const s = pi(() => {
    if (Re.has(n)) return;
    vn(n, "down");
    const i = pi(() => {
        vn(n, "up");
      }),
      o = () => vn(n, "cancel");
    n.addEventListener("keyup", i, e), n.addEventListener("blur", o, e);
  });
  n.addEventListener("keydown", s, e),
    n.addEventListener("blur", () => n.removeEventListener("keydown", s), e);
};
function mi(t) {
  return Ms(t) && !Eo();
}
const gi = new WeakSet();
function Gc(t, e, n = {}) {
  const [s, i, o] = Mo(t, n),
    r = (a) => {
      const l = a.currentTarget;
      if (!mi(a) || gi.has(a)) return;
      Re.add(l), n.stopPropagation && gi.add(a);
      const c = e(l, a),
        u = (p, h) => {
          window.removeEventListener("pointerup", f),
            window.removeEventListener("pointercancel", d),
            Re.has(l) && Re.delete(l),
            mi(p) && typeof c == "function" && c(p, { success: h });
        },
        f = (p) => {
          u(
            p,
            l === window ||
              l === document ||
              n.useGlobalTarget ||
              Vo(l, p.target)
          );
        },
        d = (p) => {
          u(p, !1);
        };
      window.addEventListener("pointerup", f, i),
        window.addEventListener("pointercancel", d, i);
    };
  return (
    s.forEach((a) => {
      (n.useGlobalTarget ? window : a).addEventListener("pointerdown", r, i),
        fe(a) &&
          (a.addEventListener("focus", (c) => Kc(c, i)),
          !$c(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0));
    }),
    o
  );
}
function Vs(t) {
  return jr(t) && "ownerSVGElement" in t;
}
const Ne = new WeakMap();
let Ie;
const ko = (t, e, n) => (s, i) =>
    i && i[0]
      ? i[0][t + "Size"]
      : Vs(s) && "getBBox" in s
      ? s.getBBox()[e]
      : s[n],
  Xc = ko("inline", "width", "offsetWidth"),
  Yc = ko("block", "height", "offsetHeight");
function qc({ target: t, borderBoxSize: e }) {
  Ne.get(t)?.forEach((n) => {
    n(t, {
      get width() {
        return Xc(t, e);
      },
      get height() {
        return Yc(t, e);
      },
    });
  });
}
function Zc(t) {
  t.forEach(qc);
}
function Jc() {
  typeof ResizeObserver > "u" || (Ie = new ResizeObserver(Zc));
}
function Qc(t, e) {
  Ie || Jc();
  const n = Po(t);
  return (
    n.forEach((s) => {
      let i = Ne.get(s);
      i || ((i = new Set()), Ne.set(s, i)), i.add(e), Ie?.observe(s);
    }),
    () => {
      n.forEach((s) => {
        const i = Ne.get(s);
        i?.delete(e), i?.size || Ie?.unobserve(s);
      });
    }
  );
}
const Be = new Set();
let Ht;
function tu() {
  (Ht = () => {
    const t = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      },
    };
    Be.forEach((e) => e(t));
  }),
    window.addEventListener("resize", Ht);
}
function eu(t) {
  return (
    Be.add(t),
    Ht || tu(),
    () => {
      Be.delete(t),
        !Be.size &&
          typeof Ht == "function" &&
          (window.removeEventListener("resize", Ht), (Ht = void 0));
    }
  );
}
function qn(t, e) {
  return typeof t == "function" ? eu(t) : Qc(t, e);
}
function jo(t, e) {
  let n;
  const s = () => {
    const { currentTime: i } = e,
      r = (i === null ? 0 : i.value) / 100;
    n !== r && t(r), (n = r);
  };
  return D.preUpdate(s, !0), () => lt(s);
}
function nu(t) {
  return Vs(t) && t.tagName === "svg";
}
function su(...t) {
  const e = !Array.isArray(t[0]),
    n = e ? 0 : -1,
    s = t[0 + n],
    i = t[1 + n],
    o = t[2 + n],
    r = t[3 + n],
    a = vs(i, o, r);
  return e ? a(s) : a;
}
const iu = [...To, K, ht],
  ru = (t) => iu.find(wo(t)),
  yi = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  Kt = () => ({ x: yi(), y: yi() }),
  xi = () => ({ min: 0, max: 0 }),
  G = () => ({ x: xi(), y: xi() }),
  ou = new WeakMap();
function nn(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function ge(t) {
  return typeof t == "string" || Array.isArray(t);
}
const ks = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  js = ["initial", ...ks];
function sn(t) {
  return nn(t.animate) || js.some((e) => ge(t[e]));
}
function Do(t) {
  return !!(sn(t) || t.variants);
}
function au(t, e, n) {
  for (const s in e) {
    const i = e[s],
      o = n[s];
    if (Z(i)) t.addValue(s, i);
    else if (Z(o)) t.addValue(s, dt(i, { owner: t }));
    else if (o !== i)
      if (t.hasValue(s)) {
        const r = t.getValue(s);
        r.liveStyle === !0 ? r.jump(i) : r.hasAnimated || r.set(i);
      } else {
        const r = t.getStaticValue(s);
        t.addValue(s, dt(r !== void 0 ? r : i, { owner: t }));
      }
  }
  for (const s in n) e[s] === void 0 && t.removeValue(s);
  return e;
}
const Zn = { current: null },
  Lo = { current: !1 },
  lu = typeof window < "u";
function cu() {
  if (((Lo.current = !0), !!lu))
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"),
        e = () => (Zn.current = t.matches);
      t.addEventListener("change", e), e();
    } else Zn.current = !1;
}
const vi = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
let Ge = {};
function Ro(t) {
  Ge = t;
}
function uu() {
  return Ge;
}
class fu {
  scrapeMotionValuesFromProps(e, n, s) {
    return {};
  }
  constructor(
    {
      parent: e,
      props: n,
      presenceContext: s,
      reducedMotionConfig: i,
      skipAnimations: o,
      blockInitialAnimation: r,
      visualState: a,
    },
    l = {}
  ) {
    (this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.shouldSkipAnimations = !1),
      (this.values = new Map()),
      (this.KeyframeResolver = ws),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.hasBeenMounted = !1),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const p = tt.now();
        this.renderScheduledAt < p &&
          ((this.renderScheduledAt = p), D.render(this.render, !1, !0));
      });
    const { latestValues: c, renderState: u } = a;
    (this.latestValues = c),
      (this.baseTarget = { ...c }),
      (this.initialValues = n.initial ? { ...c } : {}),
      (this.renderState = u),
      (this.parent = e),
      (this.props = n),
      (this.presenceContext = s),
      (this.depth = e ? e.depth + 1 : 0),
      (this.reducedMotionConfig = i),
      (this.skipAnimationsConfig = o),
      (this.options = l),
      (this.blockInitialAnimation = !!r),
      (this.isControllingVariants = sn(n)),
      (this.isVariantNode = Do(n)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(e && e.current));
    const { willChange: f, ...d } = this.scrapeMotionValuesFromProps(
      n,
      {},
      this
    );
    for (const p in d) {
      const h = d[p];
      c[p] !== void 0 && Z(h) && h.set(c[p]);
    }
  }
  mount(e) {
    if (this.hasBeenMounted)
      for (const n in this.initialValues)
        this.values.get(n)?.jump(this.initialValues[n]),
          (this.latestValues[n] = this.initialValues[n]);
    (this.current = e),
      ou.set(e, this),
      this.projection && !this.projection.instance && this.projection.mount(e),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((n, s) => this.bindToMotionValue(s, n)),
      this.reducedMotionConfig === "never"
        ? (this.shouldReduceMotion = !1)
        : this.reducedMotionConfig === "always"
        ? (this.shouldReduceMotion = !0)
        : (Lo.current || cu(), (this.shouldReduceMotion = Zn.current)),
      (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
      this.parent?.addChild(this),
      this.update(this.props, this.presenceContext),
      (this.hasBeenMounted = !0);
  }
  unmount() {
    this.projection && this.projection.unmount(),
      lt(this.notifyUpdate),
      lt(this.render),
      this.valueSubscriptions.forEach((e) => e()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent?.removeChild(this);
    for (const e in this.events) this.events[e].clear();
    for (const e in this.features) {
      const n = this.features[e];
      n && (n.unmount(), (n.isMounted = !1));
    }
    this.current = null;
  }
  addChild(e) {
    this.children.add(e),
      this.enteringChildren ?? (this.enteringChildren = new Set()),
      this.enteringChildren.add(e);
  }
  removeChild(e) {
    this.children.delete(e),
      this.enteringChildren && this.enteringChildren.delete(e);
  }
  bindToMotionValue(e, n) {
    if (
      (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(),
      n.accelerate && ho.has(e) && this.current instanceof HTMLElement)
    ) {
      const {
          factory: r,
          keyframes: a,
          times: l,
          ease: c,
          duration: u,
        } = n.accelerate,
        f = new uo({
          element: this.current,
          name: e,
          keyframes: a,
          times: l,
          ease: c,
          duration: rt(u),
        }),
        d = r(f);
      this.valueSubscriptions.set(e, () => {
        d(), f.cancel();
      });
      return;
    }
    const s = Qt.has(e);
    s && this.onBindTransform && this.onBindTransform();
    const i = n.on("change", (r) => {
      (this.latestValues[e] = r),
        this.props.onUpdate && D.preRender(this.notifyUpdate),
        s && this.projection && (this.projection.isTransformDirty = !0),
        this.scheduleRender();
    });
    let o;
    typeof window < "u" &&
      window.MotionCheckAppearSync &&
      (o = window.MotionCheckAppearSync(this, e, n)),
      this.valueSubscriptions.set(e, () => {
        i(), o && o();
      });
  }
  sortNodePosition(e) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== e.type
      ? 0
      : this.sortInstanceNodePosition(this.current, e.current);
  }
  updateFeatures() {
    let e = "animation";
    for (e in Ge) {
      const n = Ge[e];
      if (!n) continue;
      const { isEnabled: s, Feature: i } = n;
      if (
        (!this.features[e] &&
          i &&
          s(this.props) &&
          (this.features[e] = new i(this)),
        this.features[e])
      ) {
        const o = this.features[e];
        o.isMounted ? o.update() : (o.mount(), (o.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : G();
  }
  getStaticValue(e) {
    return this.latestValues[e];
  }
  setStaticValue(e, n) {
    this.latestValues[e] = n;
  }
  update(e, n) {
    (e.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = e),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = n);
    for (let s = 0; s < vi.length; s++) {
      const i = vi[s];
      this.propEventSubscriptions[i] &&
        (this.propEventSubscriptions[i](),
        delete this.propEventSubscriptions[i]);
      const o = "on" + i,
        r = e[o];
      r && (this.propEventSubscriptions[i] = this.on(i, r));
    }
    (this.prevMotionValues = au(
      this,
      this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this),
      this.prevMotionValues
    )),
      this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  getVariant(e) {
    return this.props.variants ? this.props.variants[e] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
      ? this.parent.getClosestVariantNode()
      : void 0;
  }
  addVariantChild(e) {
    const n = this.getClosestVariantNode();
    if (n)
      return (
        n.variantChildren && n.variantChildren.add(e),
        () => n.variantChildren.delete(e)
      );
  }
  addValue(e, n) {
    const s = this.values.get(e);
    n !== s &&
      (s && this.removeValue(e),
      this.bindToMotionValue(e, n),
      this.values.set(e, n),
      (this.latestValues[e] = n.get()));
  }
  removeValue(e) {
    this.values.delete(e);
    const n = this.valueSubscriptions.get(e);
    n && (n(), this.valueSubscriptions.delete(e)),
      delete this.latestValues[e],
      this.removeValueFromRenderState(e, this.renderState);
  }
  hasValue(e) {
    return this.values.has(e);
  }
  getValue(e, n) {
    if (this.props.values && this.props.values[e]) return this.props.values[e];
    let s = this.values.get(e);
    return (
      s === void 0 &&
        n !== void 0 &&
        ((s = dt(n === null ? void 0 : n, { owner: this })),
        this.addValue(e, s)),
      s
    );
  }
  readValue(e, n) {
    let s =
      this.latestValues[e] !== void 0 || !this.current
        ? this.latestValues[e]
        : this.getBaseTargetFromProps(this.props, e) ??
          this.readValueFromInstance(this.current, e, this.options);
    return (
      s != null &&
        (typeof s == "string" && (kr(s) || Dr(s))
          ? (s = parseFloat(s))
          : !ru(s) && ht.test(n) && (s = Ao(e, n)),
        this.setBaseTarget(e, Z(s) ? s.get() : s)),
      Z(s) ? s.get() : s
    );
  }
  setBaseTarget(e, n) {
    this.baseTarget[e] = n;
  }
  getBaseTarget(e) {
    const { initial: n } = this.props;
    let s;
    if (typeof n == "string" || typeof n == "object") {
      const o = Cs(this.props, n, this.presenceContext?.custom);
      o && (s = o[e]);
    }
    if (n && s !== void 0) return s;
    const i = this.getBaseTargetFromProps(this.props, e);
    return i !== void 0 && !Z(i)
      ? i
      : this.initialValues[e] !== void 0 && s === void 0
      ? void 0
      : this.baseTarget[e];
  }
  on(e, n) {
    return this.events[e] || (this.events[e] = new us()), this.events[e].add(n);
  }
  notify(e, ...n) {
    this.events[e] && this.events[e].notify(...n);
  }
  scheduleRenderMicrotask() {
    qt.render(this.render);
  }
}
class No extends fu {
  constructor() {
    super(...arguments), (this.KeyframeResolver = Fc);
  }
  sortInstanceNodePosition(e, n) {
    return e.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(e, n) {
    const s = e.style;
    return s ? s[n] : void 0;
  }
  removeValueFromRenderState(e, { vars: n, style: s }) {
    delete n[e], delete s[e];
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: e } = this.props;
    Z(e) &&
      (this.childSubscription = e.on("change", (n) => {
        this.current && (this.current.textContent = `${n}`);
      }));
  }
}
class kt {
  constructor(e) {
    (this.isMounted = !1), (this.node = e);
  }
  update() {}
}
function Io({ top: t, left: e, right: n, bottom: s }) {
  return { x: { min: e, max: n }, y: { min: t, max: s } };
}
function du({ x: t, y: e }) {
  return { top: e.min, right: t.max, bottom: e.max, left: t.min };
}
function hu(t, e) {
  if (!e) return t;
  const n = e({ x: t.left, y: t.top }),
    s = e({ x: t.right, y: t.bottom });
  return { top: n.y, left: n.x, bottom: s.y, right: s.x };
}
function bn(t) {
  return t === void 0 || t === 1;
}
function Jn({ scale: t, scaleX: e, scaleY: n }) {
  return !bn(t) || !bn(e) || !bn(n);
}
function Rt(t) {
  return (
    Jn(t) ||
    Bo(t) ||
    t.z ||
    t.rotate ||
    t.rotateX ||
    t.rotateY ||
    t.skewX ||
    t.skewY
  );
}
function Bo(t) {
  return bi(t.x) || bi(t.y);
}
function bi(t) {
  return t && t !== "0%";
}
function Xe(t, e, n) {
  const s = t - n,
    i = e * s;
  return n + i;
}
function wi(t, e, n, s, i) {
  return i !== void 0 && (t = Xe(t, i, s)), Xe(t, n, s) + e;
}
function Qn(t, e = 0, n = 1, s, i) {
  (t.min = wi(t.min, e, n, s, i)), (t.max = wi(t.max, e, n, s, i));
}
function Fo(t, { x: e, y: n }) {
  Qn(t.x, e.translate, e.scale, e.originPoint),
    Qn(t.y, n.translate, n.scale, n.originPoint);
}
const Ti = 0.999999999999,
  Si = 1.0000000000001;
function pu(t, e, n, s = !1) {
  const i = n.length;
  if (!i) return;
  e.x = e.y = 1;
  let o, r;
  for (let a = 0; a < i; a++) {
    (o = n[a]), (r = o.projectionDelta);
    const { visualElement: l } = o.options;
    (l && l.props.style && l.props.style.display === "contents") ||
      (s &&
        o.options.layoutScroll &&
        o.scroll &&
        o !== o.root &&
        (xt(t.x, -o.scroll.offset.x), xt(t.y, -o.scroll.offset.y)),
      r && ((e.x *= r.x.scale), (e.y *= r.y.scale), Fo(t, r)),
      s && Rt(o.latestValues) && Fe(t, o.latestValues, o.layout?.layoutBox));
  }
  e.x < Si && e.x > Ti && (e.x = 1), e.y < Si && e.y > Ti && (e.y = 1);
}
function xt(t, e) {
  (t.min += e), (t.max += e);
}
function Ai(t, e, n, s, i = 0.5) {
  const o = N(t.min, t.max, i);
  Qn(t, e, n, o, s);
}
function Pi(t, e) {
  return typeof t == "string" ? (parseFloat(t) / 100) * (e.max - e.min) : t;
}
function Fe(t, e, n) {
  const s = n ?? t;
  Ai(t.x, Pi(e.x, s.x), e.scaleX, e.scale, e.originX),
    Ai(t.y, Pi(e.y, s.y), e.scaleY, e.scale, e.originY);
}
function Oo(t, e) {
  return Io(hu(t.getBoundingClientRect(), e));
}
function mu(t, e, n) {
  const s = Oo(t, n),
    { scroll: i } = e;
  return i && (xt(s.x, i.offset.x), xt(s.y, i.offset.y)), s;
}
const gu = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  yu = Jt.length;
function xu(t, e, n) {
  let s = "",
    i = !0;
  for (let r = 0; r < yu; r++) {
    const a = Jt[r],
      l = t[a];
    if (l === void 0) continue;
    let c = !0;
    if (typeof l == "number") c = l === (a.startsWith("scale") ? 1 : 0);
    else {
      const u = parseFloat(l);
      c = a.startsWith("scale") ? u === 1 : u === 0;
    }
    if (!c || n) {
      const u = Yn(l, Ke[a]);
      if (!c) {
        i = !1;
        const f = gu[a] || a;
        s += `${f}(${u}) `;
      }
      n && (e[a] = u);
    }
  }
  const o = t.pathRotation;
  return (
    o && ((i = !1), (s += `rotate(${Yn(o, Ke.pathRotation)}) `)),
    (s = s.trim()),
    n ? (s = n(e, i ? "" : s)) : i && (s = "none"),
    s
  );
}
function Ds(t, e, n) {
  const { style: s, vars: i, transformOrigin: o } = t;
  let r = !1,
    a = !1;
  for (const l in e) {
    const c = e[l];
    if (Qt.has(l)) {
      r = !0;
      continue;
    } else if (Kr(l)) {
      i[l] = c;
      continue;
    } else {
      const u = Yn(c, Ke[l]);
      l.startsWith("origin") ? ((a = !0), (o[l] = u)) : (s[l] = u);
    }
  }
  if (
    (e.transform ||
      (r || n
        ? (s.transform = xu(e, t.transform, n))
        : s.transform && (s.transform = "none")),
    a)
  ) {
    const { originX: l = "50%", originY: c = "50%", originZ: u = 0 } = o;
    s.transformOrigin = `${l} ${c} ${u}`;
  }
}
function Uo(t, { style: e, vars: n }, s, i) {
  const o = t.style;
  let r;
  for (r in e) o[r] = e[r];
  i?.applyProjectionStyles(o, s);
  for (r in n) o.setProperty(r, n[r]);
}
function Ci(t, e) {
  return e.max === e.min ? 0 : (t / (e.max - e.min)) * 100;
}
const se = {
    correct: (t, e) => {
      if (!e.target) return t;
      if (typeof t == "string")
        if (V.test(t)) t = parseFloat(t);
        else return t;
      const n = Ci(t, e.target.x),
        s = Ci(t, e.target.y);
      return `${n}% ${s}%`;
    },
  },
  vu = {
    correct: (t, { treeScale: e, projectionDelta: n }) => {
      const s = t,
        i = ht.parse(t);
      if (i.length > 5) return s;
      const o = ht.createTransformer(t),
        r = typeof i[0] != "number" ? 1 : 0,
        a = n.x.scale * e.x,
        l = n.y.scale * e.y;
      (i[0 + r] /= a), (i[1 + r] /= l);
      const c = N(a, l, 0.5);
      return (
        typeof i[2 + r] == "number" && (i[2 + r] /= c),
        typeof i[3 + r] == "number" && (i[3 + r] /= c),
        o(i)
      );
    },
  },
  ts = {
    borderRadius: {
      ...se,
      applyTo: [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
    },
    borderTopLeftRadius: se,
    borderTopRightRadius: se,
    borderBottomLeftRadius: se,
    borderBottomRightRadius: se,
    boxShadow: vu,
  };
function zo(t, { layout: e, layoutId: n }) {
  return (
    Qt.has(t) ||
    t.startsWith("origin") ||
    ((e || n !== void 0) && (!!ts[t] || t === "opacity"))
  );
}
function Ls(t, e, n) {
  const s = t.style,
    i = e?.style,
    o = {};
  if (!s) return o;
  for (const r in s)
    (Z(s[r]) ||
      (i && Z(i[r])) ||
      zo(r, t) ||
      n?.getValue(r)?.liveStyle !== void 0) &&
      (o[r] = s[r]);
  return o;
}
function bu(t) {
  return window.getComputedStyle(t);
}
class wu extends No {
  constructor() {
    super(...arguments), (this.type = "html"), (this.renderInstance = Uo);
  }
  readValueFromInstance(e, n) {
    if (Qt.has(n)) return this.projection?.isProjecting ? Fn(n) : zl(e, n);
    {
      const s = bu(e),
        i = (Kr(n) ? s.getPropertyValue(n) : s[n]) || 0;
      return typeof i == "string" ? i.trim() : i;
    }
  }
  measureInstanceViewportBox(e, { transformPagePoint: n }) {
    return Oo(e, n);
  }
  build(e, n, s) {
    Ds(e, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(e, n, s) {
    return Ls(e, n, s);
  }
}
const Tu = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  Su = { offset: "strokeDashoffset", array: "strokeDasharray" };
function Au(t, e, n = 1, s = 0, i = !0) {
  t.pathLength = 1;
  const o = i ? Tu : Su;
  (t[o.offset] = `${-s}`), (t[o.array] = `${e} ${n}`);
}
const Pu = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function Wo(
  t,
  {
    attrX: e,
    attrY: n,
    attrScale: s,
    pathLength: i,
    pathSpacing: o = 1,
    pathOffset: r = 0,
    ...a
  },
  l,
  c,
  u
) {
  if ((Ds(t, a, c), l)) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  (t.attrs = t.style), (t.style = {});
  const { attrs: f, style: d } = t;
  f.transform && ((d.transform = f.transform), delete f.transform),
    (d.transform || f.transformOrigin) &&
      ((d.transformOrigin = f.transformOrigin ?? "50% 50%"),
      delete f.transformOrigin),
    d.transform &&
      ((d.transformBox = u?.transformBox ?? "fill-box"), delete f.transformBox);
  for (const p of Pu) f[p] !== void 0 && ((d[p] = f[p]), delete f[p]);
  e !== void 0 && (f.x = e),
    n !== void 0 && (f.y = n),
    s !== void 0 && (f.scale = s),
    i !== void 0 && Au(f, i, o, r, !1);
}
const $o = new Set([
    "baseFrequency",
    "diffuseConstant",
    "kernelMatrix",
    "kernelUnitLength",
    "keySplines",
    "keyTimes",
    "limitingConeAngle",
    "markerHeight",
    "markerWidth",
    "numOctaves",
    "targetX",
    "targetY",
    "surfaceScale",
    "specularConstant",
    "specularExponent",
    "stdDeviation",
    "tableValues",
    "viewBox",
    "gradientTransform",
    "pathLength",
    "startOffset",
    "textLength",
    "lengthAdjust",
  ]),
  _o = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function Cu(t, e, n, s) {
  Uo(t, e, void 0, s);
  for (const i in e.attrs) t.setAttribute($o.has(i) ? i : Es(i), e.attrs[i]);
}
function Ho(t, e, n) {
  const s = Ls(t, e, n);
  for (const i in t)
    if (Z(t[i]) || Z(e[i])) {
      const o =
        Jt.indexOf(i) !== -1
          ? "attr" + i.charAt(0).toUpperCase() + i.substring(1)
          : i;
      s[o] = t[i];
    }
  return s;
}
class Eu extends No {
  constructor() {
    super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = G);
  }
  getBaseTargetFromProps(e, n) {
    return e[n];
  }
  readValueFromInstance(e, n) {
    if (Qt.has(n)) {
      const s = So(n);
      return (s && s.default) || 0;
    }
    return (n = $o.has(n) ? n : Es(n)), e.getAttribute(n);
  }
  scrapeMotionValuesFromProps(e, n, s) {
    return Ho(e, n, s);
  }
  build(e, n, s) {
    Wo(e, n, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(e, n, s, i) {
    Cu(e, n, s, i);
  }
  mount(e) {
    (this.isSVGTag = _o(e.tagName)), super.mount(e);
  }
}
const Mu = js.length;
function Ko(t) {
  if (!t) return;
  if (!t.isControllingVariants) {
    const n = t.parent ? Ko(t.parent) || {} : {};
    return t.props.initial !== void 0 && (n.initial = t.props.initial), n;
  }
  const e = {};
  for (let n = 0; n < Mu; n++) {
    const s = js[n],
      i = t.props[s];
    (ge(i) || i === !1) && (e[s] = i);
  }
  return e;
}
function Go(t, e) {
  if (!Array.isArray(e)) return !1;
  const n = e.length;
  if (n !== t.length) return !1;
  for (let s = 0; s < n; s++) if (e[s] !== t[s]) return !1;
  return !0;
}
const Vu = [...ks].reverse(),
  ku = ks.length;
function ju(t) {
  return (e) =>
    Promise.all(e.map(({ animation: n, options: s }) => Ec(t, n, s)));
}
function Du(t) {
  let e = ju(t),
    n = Ei(),
    s = !0,
    i = !1;
  const o = (c) => (u, f) => {
    const d = Ft(t, f, c === "exit" ? t.presenceContext?.custom : void 0);
    if (d) {
      const { transition: p, transitionEnd: h, ...y } = d;
      u = { ...u, ...y, ...h };
    }
    return u;
  };
  function r(c) {
    e = c(t);
  }
  function a(c) {
    const { props: u } = t,
      f = Ko(t.parent) || {},
      d = [],
      p = new Set();
    let h = {},
      y = 1 / 0;
    for (let g = 0; g < ku; g++) {
      const v = Vu[g],
        b = n[v],
        T = u[v] !== void 0 ? u[v] : f[v],
        C = ge(T),
        E = v === c ? b.isActive : null;
      E === !1 && (y = g);
      let A = T === f[v] && T !== u[v] && C;
      if (
        (A && (s || i) && t.manuallyAnimateOnMount && (A = !1),
        (b.protectedKeys = { ...h }),
        (!b.isActive && E === null) ||
          (!T && !b.prevProp) ||
          nn(T) ||
          typeof T == "boolean")
      )
        continue;
      if (v === "exit" && b.isActive && E !== !0) {
        b.prevResolvedValues && (h = { ...h, ...b.prevResolvedValues });
        continue;
      }
      const S = Lu(b.prevProp, T);
      let M = S || (v === c && b.isActive && !A && C) || (g > y && C),
        P = !1;
      const j = Array.isArray(T) ? T : [T];
      let L = j.reduce(o(v), {});
      E === !1 && (L = {});
      const { prevResolvedValues: $ = {} } = b,
        W = { ...$, ...L },
        _ = (R) => {
          (M = !0),
            p.has(R) && ((P = !0), p.delete(R)),
            (b.needsAnimating[R] = !0);
          const U = t.getValue(R);
          U && (U.liveStyle = !1);
        };
      for (const R in W) {
        const U = L[R],
          st = $[R];
        if (h.hasOwnProperty(R)) continue;
        let q = !1;
        _n(U) && _n(st) ? (q = !Go(U, st) || S) : (q = U !== st),
          q
            ? U != null
              ? _(R)
              : p.add(R)
            : U !== void 0 && p.has(R)
            ? _(R)
            : (b.protectedKeys[R] = !0);
      }
      (b.prevProp = T),
        (b.prevResolvedValues = L),
        b.isActive && (h = { ...h, ...L }),
        (s || i) && t.blockInitialAnimation && (M = !1);
      const X = A && S;
      M &&
        (!X || P) &&
        d.push(
          ...j.map((R) => {
            const U = { type: v };
            if (
              typeof R == "string" &&
              (s || i) &&
              !X &&
              t.manuallyAnimateOnMount &&
              t.parent
            ) {
              const { parent: st } = t,
                q = Ft(st, R);
              if (st.enteringChildren && q) {
                const { delayChildren: Pt } = q.transition || {};
                U.delay = po(st.enteringChildren, t, Pt);
              }
            }
            return { animation: R, options: U };
          })
        );
    }
    if (p.size) {
      const g = {};
      if (typeof u.initial != "boolean") {
        const v = Ft(t, Array.isArray(u.initial) ? u.initial[0] : u.initial);
        v && v.transition && (g.transition = v.transition);
      }
      p.forEach((v) => {
        const b = t.getBaseTarget(v),
          T = t.getValue(v);
        T && (T.liveStyle = !0), (g[v] = b ?? null);
      }),
        d.push({ animation: g });
    }
    let x = !!d.length;
    return (
      s &&
        (u.initial === !1 || u.initial === u.animate) &&
        !t.manuallyAnimateOnMount &&
        (x = !1),
      (s = !1),
      (i = !1),
      x ? e(d) : Promise.resolve()
    );
  }
  function l(c, u) {
    if (n[c].isActive === u) return Promise.resolve();
    t.variantChildren?.forEach((d) => d.animationState?.setActive(c, u)),
      (n[c].isActive = u);
    const f = a(c);
    for (const d in n) n[d].protectedKeys = {};
    return f;
  }
  return {
    animateChanges: a,
    setActive: l,
    setAnimateFunction: r,
    getState: () => n,
    reset: () => {
      (n = Ei()), (i = !0);
    },
  };
}
function Lu(t, e) {
  return typeof e == "string" ? e !== t : Array.isArray(e) ? !Go(e, t) : !1;
}
function Lt(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function Ei() {
  return {
    animate: Lt(!0),
    whileInView: Lt(),
    whileHover: Lt(),
    whileTap: Lt(),
    whileDrag: Lt(),
    whileFocus: Lt(),
    exit: Lt(),
  };
}
function es(t, e) {
  (t.min = e.min), (t.max = e.max);
}
function ut(t, e) {
  es(t.x, e.x), es(t.y, e.y);
}
function Mi(t, e) {
  (t.translate = e.translate),
    (t.scale = e.scale),
    (t.originPoint = e.originPoint),
    (t.origin = e.origin);
}
const Xo = 1e-4,
  Ru = 1 - Xo,
  Nu = 1 + Xo,
  Yo = 0.01,
  Iu = 0 - Yo,
  Bu = 0 + Yo;
function et(t) {
  return t.max - t.min;
}
function Fu(t, e, n) {
  return Math.abs(t - e) <= n;
}
function Vi(t, e, n, s = 0.5) {
  (t.origin = s),
    (t.originPoint = N(e.min, e.max, t.origin)),
    (t.scale = et(n) / et(e)),
    (t.translate = N(n.min, n.max, t.origin) - t.originPoint),
    ((t.scale >= Ru && t.scale <= Nu) || isNaN(t.scale)) && (t.scale = 1),
    ((t.translate >= Iu && t.translate <= Bu) || isNaN(t.translate)) &&
      (t.translate = 0);
}
function de(t, e, n, s) {
  Vi(t.x, e.x, n.x, s ? s.originX : void 0),
    Vi(t.y, e.y, n.y, s ? s.originY : void 0);
}
function ki(t, e, n, s = 0) {
  const i = s ? N(n.min, n.max, s) : n.min;
  (t.min = i + e.min), (t.max = t.min + et(e));
}
function Ou(t, e, n, s) {
  ki(t.x, e.x, n.x, s?.x), ki(t.y, e.y, n.y, s?.y);
}
function ji(t, e, n, s = 0) {
  const i = s ? N(n.min, n.max, s) : n.min;
  (t.min = e.min - i), (t.max = t.min + et(e));
}
function Ye(t, e, n, s) {
  ji(t.x, e.x, n.x, s?.x), ji(t.y, e.y, n.y, s?.y);
}
function Di(t, e, n, s, i) {
  return (
    (t -= e), (t = Xe(t, 1 / n, s)), i !== void 0 && (t = Xe(t, 1 / i, s)), t
  );
}
function Uu(t, e = 0, n = 1, s = 0.5, i, o = t, r = t) {
  if (
    (vt.test(e) &&
      ((e = parseFloat(e)), (e = N(r.min, r.max, e / 100) - r.min)),
    typeof e != "number")
  )
    return;
  let a = N(o.min, o.max, s);
  t === o && (a -= e),
    (t.min = Di(t.min, e, n, a, i)),
    (t.max = Di(t.max, e, n, a, i));
}
function Li(t, e, [n, s, i], o, r) {
  Uu(t, e[n], e[s], e[i], e.scale, o, r);
}
const zu = ["x", "scaleX", "originX"],
  Wu = ["y", "scaleY", "originY"];
function Ri(t, e, n, s) {
  Li(t.x, e, zu, n ? n.x : void 0, s ? s.x : void 0),
    Li(t.y, e, Wu, n ? n.y : void 0, s ? s.y : void 0);
}
function Ni(t) {
  return t.translate === 0 && t.scale === 1;
}
function qo(t) {
  return Ni(t.x) && Ni(t.y);
}
function Ii(t, e) {
  return t.min === e.min && t.max === e.max;
}
function $u(t, e) {
  return Ii(t.x, e.x) && Ii(t.y, e.y);
}
function Bi(t, e) {
  return (
    Math.round(t.min) === Math.round(e.min) &&
    Math.round(t.max) === Math.round(e.max)
  );
}
function Zo(t, e) {
  return Bi(t.x, e.x) && Bi(t.y, e.y);
}
function Fi(t) {
  return et(t.x) / et(t.y);
}
function Oi(t, e) {
  return (
    t.translate === e.translate &&
    t.scale === e.scale &&
    t.originPoint === e.originPoint
  );
}
function yt(t) {
  return [t("x"), t("y")];
}
function _u(t, e, n) {
  let s = "";
  const i = t.x.translate / e.x,
    o = t.y.translate / e.y,
    r = n?.z || 0;
  if (
    ((i || o || r) && (s = `translate3d(${i}px, ${o}px, ${r}px) `),
    (e.x !== 1 || e.y !== 1) && (s += `scale(${1 / e.x}, ${1 / e.y}) `),
    n)
  ) {
    const {
      transformPerspective: c,
      rotate: u,
      pathRotation: f,
      rotateX: d,
      rotateY: p,
      skewX: h,
      skewY: y,
    } = n;
    c && (s = `perspective(${c}px) ${s}`),
      u && (s += `rotate(${u}deg) `),
      f && (s += `rotate(${f}deg) `),
      d && (s += `rotateX(${d}deg) `),
      p && (s += `rotateY(${p}deg) `),
      h && (s += `skewX(${h}deg) `),
      y && (s += `skewY(${y}deg) `);
  }
  const a = t.x.scale * e.x,
    l = t.y.scale * e.y;
  return (a !== 1 || l !== 1) && (s += `scale(${a}, ${l})`), s || "none";
}
const Jo = [
    "borderTopLeftRadius",
    "borderTopRightRadius",
    "borderBottomLeftRadius",
    "borderBottomRightRadius",
  ],
  Hu = Jo.length,
  Ui = (t) => (typeof t == "string" ? parseFloat(t) : t),
  zi = (t) => typeof t == "number" || V.test(t);
function Ku(t, e, n, s, i, o) {
  i
    ? ((t.opacity = N(0, n.opacity ?? 1, Gu(s))),
      (t.opacityExit = N(e.opacity ?? 1, 0, Xu(s))))
    : o && (t.opacity = N(e.opacity ?? 1, n.opacity ?? 1, s));
  for (let r = 0; r < Hu; r++) {
    const a = Jo[r];
    let l = Wi(e, a),
      c = Wi(n, a);
    if (l === void 0 && c === void 0) continue;
    l || (l = 0),
      c || (c = 0),
      l === 0 || c === 0 || zi(l) === zi(c)
        ? ((t[a] = Math.max(N(Ui(l), Ui(c), s), 0)),
          (vt.test(c) || vt.test(l)) && (t[a] += "%"))
        : (t[a] = c);
  }
  (e.rotate || n.rotate) && (t.rotate = N(e.rotate || 0, n.rotate || 0, s));
}
function Wi(t, e) {
  return t[e] !== void 0 ? t[e] : t.borderRadius;
}
const Gu = Qo(0, 0.5, Ur),
  Xu = Qo(0.5, 0.95, nt);
function Qo(t, e, n) {
  return (s) => (s < t ? 0 : s > e ? 1 : n(Xt(t, e, s)));
}
function Yu(t, e, n) {
  const s = Z(t) ? t : dt(t);
  return s.start(Ps("", s, e, n)), s.animation;
}
function ye(t, e, n, s = { passive: !0 }) {
  return t.addEventListener(e, n, s), () => t.removeEventListener(e, n);
}
const qu = (t, e) => t.depth - e.depth;
class Zu {
  constructor() {
    (this.children = []), (this.isDirty = !1);
  }
  add(e) {
    ls(this.children, e), (this.isDirty = !0);
  }
  remove(e) {
    ze(this.children, e), (this.isDirty = !0);
  }
  forEach(e) {
    this.isDirty && this.children.sort(qu),
      (this.isDirty = !1),
      this.children.forEach(e);
  }
}
function Ju(t, e) {
  const n = tt.now(),
    s = ({ timestamp: i }) => {
      const o = i - n;
      o >= e && (lt(s), t(o - e));
    };
  return D.setup(s, !0), () => lt(s);
}
function Oe(t) {
  return Z(t) ? t.get() : t;
}
class Qu {
  constructor() {
    this.members = [];
  }
  add(e) {
    ls(this.members, e);
    for (let n = this.members.length - 1; n >= 0; n--) {
      const s = this.members[n];
      if (s === e || s === this.lead || s === this.prevLead) continue;
      const i = s.instance;
      (!i || i.isConnected === !1) &&
        !s.snapshot &&
        (ze(this.members, s), s.unmount());
    }
    e.scheduleRender();
  }
  remove(e) {
    if (
      (ze(this.members, e),
      e === this.prevLead && (this.prevLead = void 0),
      e === this.lead)
    ) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(e) {
    for (let n = this.members.indexOf(e) - 1; n >= 0; n--) {
      const s = this.members[n];
      if (s.isPresent !== !1 && s.instance?.isConnected !== !1)
        return this.promote(s), !0;
    }
    return !1;
  }
  promote(e, n) {
    const s = this.lead;
    if (e !== s && ((this.prevLead = s), (this.lead = e), e.show(), s)) {
      s.updateSnapshot(), e.scheduleRender();
      const { layoutDependency: i } = s.options,
        { layoutDependency: o } = e.options;
      (i === void 0 || i !== o) &&
        ((e.resumeFrom = s),
        n && (s.preserveOpacity = !0),
        s.snapshot &&
          ((e.snapshot = s.snapshot),
          (e.snapshot.latestValues = s.animationValues || s.latestValues)),
        e.root?.isUpdating && (e.isLayoutDirty = !0)),
        e.options.crossfade === !1 && s.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((e) => {
      e.options.onExitComplete?.(), e.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((e) => e.instance && e.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
const Ue = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
  wn = ["", "X", "Y", "Z"],
  tf = 1e3;
let ef = 0;
function Tn(t, e, n, s) {
  const { latestValues: i } = e;
  i[t] && ((n[t] = i[t]), e.setStaticValue(t, 0), s && (s[t] = 0));
}
function ta(t) {
  if (((t.hasCheckedOptimisedAppear = !0), t.root === t)) return;
  const { visualElement: e } = t.options;
  if (!e) return;
  const n = vo(e);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: i, layoutId: o } = t.options;
    window.MotionCancelOptimisedAnimation(n, "transform", D, !(i || o));
  }
  const { parent: s } = t;
  s && !s.hasCheckedOptimisedAppear && ta(s);
}
function ea({
  attachResizeListener: t,
  defaultParent: e,
  measureScroll: n,
  checkIsScrollRoot: s,
  resetTransform: i,
}) {
  return class {
    constructor(r = {}, a = e?.()) {
      (this.id = ef++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.layoutVersion = 0),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          (this.projectionUpdateScheduled = !1),
            this.nodes.forEach(rf),
            this.nodes.forEach(ff),
            this.nodes.forEach(df),
            this.nodes.forEach(of);
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.linkedParentVersion = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = r),
        (this.root = a ? a.root || a : this),
        (this.path = a ? [...a.path, a] : []),
        (this.parent = a),
        (this.depth = a ? a.depth + 1 : 0);
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Zu());
    }
    addEventListener(r, a) {
      return (
        this.eventHandlers.has(r) || this.eventHandlers.set(r, new us()),
        this.eventHandlers.get(r).add(a)
      );
    }
    notifyListeners(r, ...a) {
      const l = this.eventHandlers.get(r);
      l && l.notify(...a);
    }
    hasListeners(r) {
      return this.eventHandlers.has(r);
    }
    mount(r) {
      if (this.instance) return;
      (this.isSVG = Vs(r) && !nu(r)), (this.instance = r);
      const { layoutId: a, layout: l, visualElement: c } = this.options;
      if (
        (c && !c.current && c.mount(r),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0),
        t)
      ) {
        let u,
          f = 0;
        const d = () => (this.root.updateBlockedByResize = !1);
        D.read(() => {
          f = window.innerWidth;
        }),
          t(r, () => {
            const p = window.innerWidth;
            p !== f &&
              ((f = p),
              (this.root.updateBlockedByResize = !0),
              u && u(),
              (u = Ju(d, 250)),
              Ue.hasAnimatedSinceResize &&
                ((Ue.hasAnimatedSinceResize = !1), this.nodes.forEach(Hi)));
          });
      }
      a && this.root.registerSharedNode(a, this),
        this.options.animate !== !1 &&
          c &&
          (a || l) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: u,
              hasLayoutChanged: f,
              hasRelativeLayoutChanged: d,
              layout: p,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                (this.target = void 0), (this.relativeTarget = void 0);
                return;
              }
              const h =
                  this.options.transition || c.getDefaultTransition() || yf,
                { onLayoutAnimationStart: y, onLayoutAnimationComplete: x } =
                  c.getProps(),
                g = !this.targetLayout || !Zo(this.targetLayout, p),
                v = !f && d;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                v ||
                (f && (g || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                const b = { ...As(h, "layout"), onPlay: y, onComplete: x };
                (c.shouldReduceMotion || this.options.layoutRoot) &&
                  ((b.delay = 0), (b.type = !1)),
                  this.startAnimation(b),
                  this.setAnimationOrigin(u, v, b.path);
              } else
                f || Hi(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete();
              this.targetLayout = p;
            }
          );
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const r = this.getStack();
      r && r.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        lt(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(hf),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: r } = this.options;
      return r && r.getProps().transformTemplate;
    }
    willUpdate(r = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          ta(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let u = 0; u < this.path.length; u++) {
        const f = this.path[u];
        (f.shouldResetTransform = !0),
          (typeof f.latestValues.x == "string" ||
            typeof f.latestValues.y == "string") &&
            (f.isLayoutDirty = !0),
          f.updateScroll("snapshot"),
          f.options.layoutRoot && f.willUpdate(!1);
      }
      const { layoutId: a, layout: l } = this.options;
      if (a === void 0 && !l) return;
      const c = this.getTransformTemplate();
      (this.prevTransformTemplateValue = c ? c(this.latestValues, "") : void 0),
        this.updateSnapshot(),
        r && this.notifyListeners("willUpdate");
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        const l = this.updateBlockedByResize;
        this.unblockUpdate(),
          (this.updateBlockedByResize = !1),
          this.clearAllSnapshots(),
          l && this.nodes.forEach(lf),
          this.nodes.forEach($i);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(_i);
        return;
      }
      (this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(cf),
            this.nodes.forEach(uf),
            this.nodes.forEach(nf),
            this.nodes.forEach(sf))
          : this.nodes.forEach(_i),
        this.clearAllSnapshots();
      const a = tt.now();
      (Y.delta = mt(0, 1e3 / 60, a - Y.timestamp)),
        (Y.timestamp = a),
        (Y.isProcessing = !0),
        hn.update.process(Y),
        hn.preRender.process(Y),
        hn.render.process(Y),
        (Y.isProcessing = !1);
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), qt.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(af), this.sharedNodes.forEach(pf);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        D.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      D.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot ||
        !this.instance ||
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !et(this.snapshot.measuredBox.x) &&
          !et(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let l = 0; l < this.path.length; l++) this.path[l].updateScroll();
      const r = this.layout;
      (this.layout = this.measure(!1)),
        this.layoutVersion++,
        this.layoutCorrected || (this.layoutCorrected = G()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: a } = this.options;
      a &&
        a.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          r ? r.layoutBox : void 0
        );
    }
    updateScroll(r = "measure") {
      let a = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === r &&
          (a = !1),
        a && this.instance)
      ) {
        const l = s(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: r,
          isRoot: l,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : l,
        };
      }
    }
    resetTransform() {
      if (!i) return;
      const r =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        a = this.projectionDelta && !qo(this.projectionDelta),
        l = this.getTransformTemplate(),
        c = l ? l(this.latestValues, "") : void 0,
        u = c !== this.prevTransformTemplateValue;
      r &&
        this.instance &&
        (a || Rt(this.latestValues) || u) &&
        (i(this.instance, c),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(r = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return (
        r && (l = this.removeTransform(l)),
        xf(l),
        {
          animationId: this.root.animationId,
          measuredBox: a,
          layoutBox: l,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      const { visualElement: r } = this.options;
      if (!r) return G();
      const a = r.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(vf))) {
        const { scroll: c } = this.root;
        c && (xt(a.x, c.offset.x), xt(a.y, c.offset.y));
      }
      return a;
    }
    removeElementScroll(r) {
      const a = G();
      if ((ut(a, r), this.scroll?.wasRoot)) return a;
      for (let l = 0; l < this.path.length; l++) {
        const c = this.path[l],
          { scroll: u, options: f } = c;
        c !== this.root &&
          u &&
          f.layoutScroll &&
          (u.wasRoot && ut(a, r), xt(a.x, u.offset.x), xt(a.y, u.offset.y));
      }
      return a;
    }
    applyTransform(r, a = !1, l) {
      const c = l || G();
      ut(c, r);
      for (let u = 0; u < this.path.length; u++) {
        const f = this.path[u];
        !a &&
          f.options.layoutScroll &&
          f.scroll &&
          f !== f.root &&
          (xt(c.x, -f.scroll.offset.x), xt(c.y, -f.scroll.offset.y)),
          Rt(f.latestValues) && Fe(c, f.latestValues, f.layout?.layoutBox);
      }
      return (
        Rt(this.latestValues) &&
          Fe(c, this.latestValues, this.layout?.layoutBox),
        c
      );
    }
    removeTransform(r) {
      const a = G();
      ut(a, r);
      for (let l = 0; l < this.path.length; l++) {
        const c = this.path[l];
        if (!Rt(c.latestValues)) continue;
        let u;
        c.instance &&
          (Jn(c.latestValues) && c.updateSnapshot(),
          (u = G()),
          ut(u, c.measurePageBox())),
          Ri(a, c.latestValues, c.snapshot?.layoutBox, u);
      }
      return Rt(this.latestValues) && Ri(a, this.latestValues), a;
    }
    setTargetDelta(r) {
      (this.targetDelta = r),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0);
    }
    setOptions(r) {
      this.options = {
        ...this.options,
        ...r,
        crossfade: r.crossfade !== void 0 ? r.crossfade : !0,
      };
    }
    clearMeasurements() {
      (this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1);
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== Y.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(r = !1) {
      const a = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
      const l = !!this.resumingFrom || this !== a;
      if (
        !(
          r ||
          (l && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          this.parent?.isProjectionDirty ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: u, layoutId: f } = this.options;
      if (!this.layout || !(u || f)) return;
      this.resolvedRelativeTargetAt = Y.timestamp;
      const d = this.getClosestProjectingParent();
      d &&
        this.linkedParentVersion !== d.layoutVersion &&
        !d.options.layoutRoot &&
        this.removeRelativeTarget(),
        !this.targetDelta &&
          !this.relativeTarget &&
          (this.options.layoutAnchor !== !1 && d && d.layout
            ? this.createRelativeTarget(
                d,
                this.layout.layoutBox,
                d.layout.layoutBox
              )
            : this.removeRelativeTarget()),
        !(!this.relativeTarget && !this.targetDelta) &&
          (this.target ||
            ((this.target = G()), (this.targetWithTransforms = G())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              Ou(
                this.target,
                this.relativeTarget,
                this.relativeParent.target,
                this.options.layoutAnchor || void 0
              ))
            : this.targetDelta
            ? (this.resumingFrom
                ? this.applyTransform(this.layout.layoutBox, !1, this.target)
                : ut(this.target, this.layout.layoutBox),
              Fo(this.target, this.targetDelta))
            : ut(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
            ((this.attemptToResolveRelativeTarget = !1),
            this.options.layoutAnchor !== !1 &&
            d &&
            !!d.resumingFrom == !!this.resumingFrom &&
            !d.options.layoutScroll &&
            d.target &&
            this.animationProgress !== 1
              ? this.createRelativeTarget(d, this.target, d.target)
              : (this.relativeParent = this.relativeTarget = void 0)));
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          Jn(this.parent.latestValues) ||
          Bo(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(r, a, l) {
      (this.relativeParent = r),
        (this.linkedParentVersion = r.layoutVersion),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = G()),
        (this.relativeTargetOrigin = G()),
        Ye(
          this.relativeTargetOrigin,
          a,
          l,
          this.options.layoutAnchor || void 0
        ),
        ut(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const r = this.getLead(),
        a = !!this.resumingFrom || this !== r;
      let l = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (l = !1),
        a &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (l = !1),
        this.resolvedRelativeTargetAt === Y.timestamp && (l = !1),
        l)
      )
        return;
      const { layout: c, layoutId: u } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(c || u))
      )
        return;
      ut(this.layoutCorrected, this.layout.layoutBox);
      const f = this.treeScale.x,
        d = this.treeScale.y;
      pu(this.layoutCorrected, this.treeScale, this.path, a),
        r.layout &&
          !r.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((r.target = r.layout.layoutBox), (r.targetWithTransforms = G()));
      const { target: p } = r;
      if (!p) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (Mi(this.prevProjectionDelta.x, this.projectionDelta.x),
          Mi(this.prevProjectionDelta.y, this.projectionDelta.y)),
        de(this.projectionDelta, this.layoutCorrected, p, this.latestValues),
        (this.treeScale.x !== f ||
          this.treeScale.y !== d ||
          !Oi(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !Oi(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", p));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(r = !0) {
      if ((this.options.visualElement?.scheduleRender(), r)) {
        const a = this.getStack();
        a && a.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      (this.prevProjectionDelta = Kt()),
        (this.projectionDelta = Kt()),
        (this.projectionDeltaWithTransform = Kt());
    }
    setAnimationOrigin(r, a = !1, l) {
      const c = this.snapshot,
        u = c ? c.latestValues : {},
        f = { ...this.latestValues },
        d = Kt();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !a);
      const p = G(),
        h = c ? c.source : void 0,
        y = this.layout ? this.layout.source : void 0,
        x = h !== y,
        g = this.getStack(),
        v = !g || g.members.length <= 1,
        b = !!(x && !v && this.options.crossfade === !0 && !this.path.some(gf));
      this.animationProgress = 0;
      let T;
      const C = l?.interpolateProjection(r);
      (this.mixTargetDelta = (E) => {
        const A = E / 1e3,
          S = C?.(A);
        S
          ? ((d.x.translate = S.x),
            (d.x.scale = N(r.x.scale, 1, A)),
            (d.x.origin = r.x.origin),
            (d.x.originPoint = r.x.originPoint),
            (d.y.translate = S.y),
            (d.y.scale = N(r.y.scale, 1, A)),
            (d.y.origin = r.y.origin),
            (d.y.originPoint = r.y.originPoint))
          : (Ki(d.x, r.x, A), Ki(d.y, r.y, A)),
          this.setTargetDelta(d),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (Ye(
              p,
              this.layout.layoutBox,
              this.relativeParent.layout.layoutBox,
              this.options.layoutAnchor || void 0
            ),
            mf(this.relativeTarget, this.relativeTargetOrigin, p, A),
            T && $u(this.relativeTarget, T) && (this.isProjectionDirty = !1),
            T || (T = G()),
            ut(T, this.relativeTarget)),
          x &&
            ((this.animationValues = f), Ku(f, u, this.latestValues, A, b, v)),
          S &&
            S.rotate !== void 0 &&
            (this.animationValues || (this.animationValues = f),
            (this.animationValues.pathRotation = S.rotate)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = A);
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(r) {
      this.notifyListeners("animationStart"),
        this.currentAnimation?.stop(),
        this.resumingFrom?.currentAnimation?.stop(),
        this.pendingAnimation &&
          (lt(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = D.update(() => {
          (Ue.hasAnimatedSinceResize = !0),
            this.motionValue || (this.motionValue = dt(0)),
            this.motionValue.jump(0, !1),
            (this.currentAnimation = Yu(this.motionValue, [0, 1e3], {
              ...r,
              velocity: 0,
              isSync: !0,
              onUpdate: (a) => {
                this.mixTargetDelta(a), r.onUpdate && r.onUpdate(a);
              },
              onStop: () => {},
              onComplete: () => {
                r.onComplete && r.onComplete(), this.completeAnimation();
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0);
        }));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const r = this.getStack();
      r && r.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(tf),
        this.currentAnimation.stop()),
        this.completeAnimation();
    }
    applyTransformsToTarget() {
      const r = this.getLead();
      let {
        targetWithTransforms: a,
        target: l,
        layout: c,
        latestValues: u,
      } = r;
      if (!(!a || !l || !c)) {
        if (
          this !== r &&
          this.layout &&
          c &&
          na(this.options.animationType, this.layout.layoutBox, c.layoutBox)
        ) {
          l = this.target || G();
          const f = et(this.layout.layoutBox.x);
          (l.x.min = r.target.x.min), (l.x.max = l.x.min + f);
          const d = et(this.layout.layoutBox.y);
          (l.y.min = r.target.y.min), (l.y.max = l.y.min + d);
        }
        ut(a, l),
          Fe(a, u),
          de(this.projectionDeltaWithTransform, this.layoutCorrected, a, u);
      }
    }
    registerSharedNode(r, a) {
      this.sharedNodes.has(r) || this.sharedNodes.set(r, new Qu()),
        this.sharedNodes.get(r).add(a);
      const c = a.options.initialPromotionConfig;
      a.promote({
        transition: c ? c.transition : void 0,
        preserveFollowOpacity:
          c && c.shouldPreserveFollowOpacity
            ? c.shouldPreserveFollowOpacity(a)
            : void 0,
      });
    }
    isLead() {
      const r = this.getStack();
      return r ? r.lead === this : !0;
    }
    getLead() {
      const { layoutId: r } = this.options;
      return r ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: r } = this.options;
      return r ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: r } = this.options;
      if (r) return this.root.sharedNodes.get(r);
    }
    promote({ needsReset: r, transition: a, preserveFollowOpacity: l } = {}) {
      const c = this.getStack();
      c && c.promote(this, l),
        r && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        a && this.setOptions({ transition: a });
    }
    relegate() {
      const r = this.getStack();
      return r ? r.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: r } = this.options;
      if (!r) return;
      let a = !1;
      const { latestValues: l } = r;
      if (
        ((l.z ||
          l.rotate ||
          l.rotateX ||
          l.rotateY ||
          l.rotateZ ||
          l.skewX ||
          l.skewY) &&
          (a = !0),
        !a)
      )
        return;
      const c = {};
      l.z && Tn("z", r, c, this.animationValues);
      for (let u = 0; u < wn.length; u++)
        Tn(`rotate${wn[u]}`, r, c, this.animationValues),
          Tn(`skew${wn[u]}`, r, c, this.animationValues);
      r.render();
      for (const u in c)
        r.setStaticValue(u, c[u]),
          this.animationValues && (this.animationValues[u] = c[u]);
      r.scheduleRender();
    }
    applyProjectionStyles(r, a) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        r.visibility = "hidden";
        return;
      }
      const l = this.getTransformTemplate();
      if (this.needsReset) {
        (this.needsReset = !1),
          (r.visibility = ""),
          (r.opacity = ""),
          (r.pointerEvents = Oe(a?.pointerEvents) || ""),
          (r.transform = l ? l(this.latestValues, "") : "none");
        return;
      }
      const c = this.getLead();
      if (!this.projectionDelta || !this.layout || !c.target) {
        this.options.layoutId &&
          ((r.opacity =
            this.latestValues.opacity !== void 0
              ? this.latestValues.opacity
              : 1),
          (r.pointerEvents = Oe(a?.pointerEvents) || "")),
          this.hasProjected &&
            !Rt(this.latestValues) &&
            ((r.transform = l ? l({}, "") : "none"), (this.hasProjected = !1));
        return;
      }
      r.visibility = "";
      const u = c.animationValues || c.latestValues;
      this.applyTransformsToTarget();
      let f = _u(this.projectionDeltaWithTransform, this.treeScale, u);
      l && (f = l(u, f)), (r.transform = f);
      const { x: d, y: p } = this.projectionDelta;
      (r.transformOrigin = `${d.origin * 100}% ${p.origin * 100}% 0`),
        c.animationValues
          ? (r.opacity =
              c === this
                ? u.opacity ?? this.latestValues.opacity ?? 1
                : this.preserveOpacity
                ? this.latestValues.opacity
                : u.opacityExit)
          : (r.opacity =
              c === this
                ? u.opacity !== void 0
                  ? u.opacity
                  : ""
                : u.opacityExit !== void 0
                ? u.opacityExit
                : 0);
      for (const h in ts) {
        if (u[h] === void 0) continue;
        const { correct: y, applyTo: x, isCSSVariable: g } = ts[h],
          v = f === "none" ? u[h] : y(u[h], c);
        if (x) {
          const b = x.length;
          for (let T = 0; T < b; T++) r[x[T]] = v;
        } else
          g ? (this.options.visualElement.renderState.vars[h] = v) : (r[h] = v);
      }
      this.options.layoutId &&
        (r.pointerEvents = c === this ? Oe(a?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((r) => r.currentAnimation?.stop()),
        this.root.nodes.forEach($i),
        this.root.sharedNodes.clear();
    }
  };
}
function nf(t) {
  t.updateLayout();
}
function sf(t) {
  const e = t.resumeFrom?.snapshot || t.snapshot;
  if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
    const { layoutBox: n, measuredBox: s } = t.layout,
      { animationType: i } = t.options,
      o = e.source !== t.layout.source;
    if (i === "size")
      yt((u) => {
        const f = o ? e.measuredBox[u] : e.layoutBox[u],
          d = et(f);
        (f.min = n[u].min), (f.max = f.min + d);
      });
    else if (i === "x" || i === "y") {
      const u = i === "x" ? "y" : "x";
      es(o ? e.measuredBox[u] : e.layoutBox[u], n[u]);
    } else
      na(i, e.layoutBox, n) &&
        yt((u) => {
          const f = o ? e.measuredBox[u] : e.layoutBox[u],
            d = et(n[u]);
          (f.max = f.min + d),
            t.relativeTarget &&
              !t.currentAnimation &&
              ((t.isProjectionDirty = !0),
              (t.relativeTarget[u].max = t.relativeTarget[u].min + d));
        });
    const r = Kt();
    de(r, n, e.layoutBox);
    const a = Kt();
    o ? de(a, t.applyTransform(s, !0), e.measuredBox) : de(a, n, e.layoutBox);
    const l = !qo(r);
    let c = !1;
    if (!t.resumeFrom) {
      const u = t.getClosestProjectingParent();
      if (u && !u.resumeFrom) {
        const { snapshot: f, layout: d } = u;
        if (f && d) {
          const p = t.options.layoutAnchor || void 0,
            h = G();
          Ye(h, e.layoutBox, f.layoutBox, p);
          const y = G();
          Ye(y, n, d.layoutBox, p),
            Zo(h, y) || (c = !0),
            u.options.layoutRoot &&
              ((t.relativeTarget = y),
              (t.relativeTargetOrigin = h),
              (t.relativeParent = u));
        }
      }
    }
    t.notifyListeners("didUpdate", {
      layout: n,
      snapshot: e,
      delta: a,
      layoutDelta: r,
      hasLayoutChanged: l,
      hasRelativeLayoutChanged: c,
    });
  } else if (t.isLead()) {
    const { onExitComplete: n } = t.options;
    n && n();
  }
  t.options.transition = void 0;
}
function rf(t) {
  t.parent &&
    (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty),
    t.isSharedProjectionDirty ||
      (t.isSharedProjectionDirty = !!(
        t.isProjectionDirty ||
        t.parent.isProjectionDirty ||
        t.parent.isSharedProjectionDirty
      )),
    t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function of(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function af(t) {
  t.clearSnapshot();
}
function $i(t) {
  t.clearMeasurements();
}
function lf(t) {
  (t.isLayoutDirty = !0), t.updateLayout();
}
function _i(t) {
  t.isLayoutDirty = !1;
}
function cf(t) {
  t.isAnimationBlocked &&
    t.layout &&
    !t.isLayoutDirty &&
    ((t.snapshot = t.layout), (t.isLayoutDirty = !0));
}
function uf(t) {
  const { visualElement: e } = t.options;
  e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"),
    t.resetTransform();
}
function Hi(t) {
  t.finishAnimation(),
    (t.targetDelta = t.relativeTarget = t.target = void 0),
    (t.isProjectionDirty = !0);
}
function ff(t) {
  t.resolveTargetDelta();
}
function df(t) {
  t.calcProjection();
}
function hf(t) {
  t.resetSkewAndRotation();
}
function pf(t) {
  t.removeLeadSnapshot();
}
function Ki(t, e, n) {
  (t.translate = N(e.translate, 0, n)),
    (t.scale = N(e.scale, 1, n)),
    (t.origin = e.origin),
    (t.originPoint = e.originPoint);
}
function Gi(t, e, n, s) {
  (t.min = N(e.min, n.min, s)), (t.max = N(e.max, n.max, s));
}
function mf(t, e, n, s) {
  Gi(t.x, e.x, n.x, s), Gi(t.y, e.y, n.y, s);
}
function gf(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const yf = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  Xi = (t) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(t),
  Yi = Xi("applewebkit/") && !Xi("chrome/") ? Math.round : nt;
function qi(t) {
  (t.min = Yi(t.min)), (t.max = Yi(t.max));
}
function xf(t) {
  qi(t.x), qi(t.y);
}
function na(t, e, n) {
  return (
    t === "position" || (t === "preserve-aspect" && !Fu(Fi(e), Fi(n), 0.2))
  );
}
function vf(t) {
  return t !== t.root && t.scroll?.wasRoot;
}
const bf = ea({
    attachResizeListener: (t, e) => ye(t, "resize", e),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
      y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
    }),
    checkIsScrollRoot: () => !0,
  }),
  Sn = { current: void 0 },
  sa = ea({
    measureScroll: (t) => ({ x: t.scrollLeft, y: t.scrollTop }),
    defaultParent: () => {
      if (!Sn.current) {
        const t = new bf({});
        t.mount(window), t.setOptions({ layoutScroll: !0 }), (Sn.current = t);
      }
      return Sn.current;
    },
    resetTransform: (t, e) => {
      t.style.transform = e !== void 0 ? e : "none";
    },
    checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed",
  }),
  rn = w.createContext({
    transformPagePoint: (t) => t,
    isStatic: !1,
    reducedMotion: "never",
  });
function Zi(t, e) {
  if (typeof t == "function") return t(e);
  t != null && (t.current = e);
}
function wf(...t) {
  return (e) => {
    let n = !1;
    const s = t.map((i) => {
      const o = Zi(i, e);
      return !n && typeof o == "function" && (n = !0), o;
    });
    if (n)
      return () => {
        for (let i = 0; i < s.length; i++) {
          const o = s[i];
          typeof o == "function" ? o() : Zi(t[i], null);
        }
      };
  };
}
function Tf(...t) {
  return w.useCallback(wf(...t), t);
}
class Sf extends w.Component {
  getSnapshotBeforeUpdate(e) {
    const n = this.props.childRef.current;
    if (
      fe(n) &&
      e.isPresent &&
      !this.props.isPresent &&
      this.props.pop !== !1
    ) {
      const s = n.offsetParent,
        i = (fe(s) && s.offsetWidth) || 0,
        o = (fe(s) && s.offsetHeight) || 0,
        r = getComputedStyle(n),
        a = this.props.sizeRef.current;
      (a.height = parseFloat(r.height)),
        (a.width = parseFloat(r.width)),
        (a.top = n.offsetTop),
        (a.left = n.offsetLeft),
        (a.right = i - a.width - a.left),
        (a.bottom = o - a.height - a.top),
        (a.direction = r.direction);
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
}
function Af({
  children: t,
  isPresent: e,
  anchorX: n,
  anchorY: s,
  root: i,
  pop: o,
}) {
  const r = w.useId(),
    a = w.useRef(null),
    l = w.useRef({
      width: 0,
      height: 0,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      direction: "ltr",
    }),
    { nonce: c } = w.useContext(rn),
    u = t.props?.ref ?? t?.ref,
    f = Tf(a, u);
  return (
    w.useInsertionEffect(() => {
      const {
        width: d,
        height: p,
        top: h,
        left: y,
        right: x,
        bottom: g,
        direction: v,
      } = l.current;
      if (e || o === !1 || !a.current || !d || !p) return;
      const b = v === "rtl",
        T =
          n === "left"
            ? b
              ? `right: ${x}`
              : `left: ${y}`
            : b
            ? `left: ${y}`
            : `right: ${x}`,
        C = s === "bottom" ? `bottom: ${g}` : `top: ${h}`;
      a.current.dataset.motionPopId = r;
      const E = document.createElement("style");
      c && (E.nonce = c);
      const A = i ?? document.head;
      return (
        A.appendChild(E),
        E.sheet &&
          E.sheet.insertRule(`
          [data-motion-pop-id="${r}"] {
            position: absolute !important;
            width: ${d}px !important;
            height: ${p}px !important;
            ${T}px !important;
            ${C}px !important;
          }
        `),
        () => {
          a.current?.removeAttribute("data-motion-pop-id"),
            A.contains(E) && A.removeChild(E);
        }
      );
    }, [e]),
    m.jsx(Sf, {
      isPresent: e,
      childRef: a,
      sizeRef: l,
      pop: o,
      children: o === !1 ? t : w.cloneElement(t, { ref: f }),
    })
  );
}
const Pf = ({
  children: t,
  initial: e,
  isPresent: n,
  onExitComplete: s,
  custom: i,
  presenceAffectsLayout: o,
  mode: r,
  anchorX: a,
  anchorY: l,
  root: c,
}) => {
  const u = Mt(Cf),
    f = w.useId();
  let d = !0,
    p = w.useMemo(
      () => (
        (d = !1),
        {
          id: f,
          initial: e,
          isPresent: n,
          custom: i,
          onExitComplete: (h) => {
            u.set(h, !0);
            for (const y of u.values()) if (!y) return;
            s && s();
          },
          register: (h) => (u.set(h, !1), () => u.delete(h)),
        }
      ),
      [n, u, s]
    );
  return (
    o && d && (p = { ...p }),
    w.useMemo(() => {
      u.forEach((h, y) => u.set(y, !1));
    }, [n]),
    w.useEffect(() => {
      !n && !u.size && s && s();
    }, [n]),
    (t = m.jsx(Af, {
      pop: r === "popLayout",
      isPresent: n,
      anchorX: a,
      anchorY: l,
      root: c,
      children: t,
    })),
    m.jsx(tn.Provider, { value: p, children: t })
  );
};
function Cf() {
  return new Map();
}
function ia(t = !0) {
  const e = w.useContext(tn);
  if (e === null) return [!0, null];
  const { isPresent: n, onExitComplete: s, register: i } = e,
    o = w.useId();
  w.useEffect(() => {
    if (t) return i(o);
  }, [t]);
  const r = w.useCallback(() => t && s && s(o), [o, s, t]);
  return !n && s ? [!1, r] : [!0];
}
const Ve = (t) => t.key || "";
function Ji(t) {
  const e = [];
  return (
    w.Children.forEach(t, (n) => {
      w.isValidElement(n) && e.push(n);
    }),
    e
  );
}
const Ef = ({
    children: t,
    custom: e,
    initial: n = !0,
    onExitComplete: s,
    presenceAffectsLayout: i = !0,
    mode: o = "sync",
    propagate: r = !1,
    anchorX: a = "left",
    anchorY: l = "top",
    root: c,
  }) => {
    const [u, f] = ia(r),
      d = w.useMemo(() => Ji(t), [t]),
      p = r && !u ? [] : d.map(Ve),
      h = w.useRef(!0),
      y = w.useRef(d),
      x = Mt(() => new Map()),
      g = w.useRef(new Set()),
      [v, b] = w.useState(d),
      [T, C] = w.useState(d);
    Qe(() => {
      (h.current = !1), (y.current = d);
      for (let S = 0; S < T.length; S++) {
        const M = Ve(T[S]);
        p.includes(M)
          ? (x.delete(M), g.current.delete(M))
          : x.get(M) !== !0 && x.set(M, !1);
      }
    }, [T, p.length, p.join("-")]);
    const E = [];
    if (d !== v) {
      let S = [...d];
      for (let M = 0; M < T.length; M++) {
        const P = T[M],
          j = Ve(P);
        p.includes(j) || (S.splice(M, 0, P), E.push(P));
      }
      return o === "wait" && E.length && (S = E), C(Ji(S)), b(d), null;
    }
    const { forceRender: A } = w.useContext(as);
    return m.jsx(m.Fragment, {
      children: T.map((S) => {
        const M = Ve(S),
          P = r && !u ? !1 : d === T || p.includes(M),
          j = () => {
            if (g.current.has(M)) return;
            if (x.has(M)) g.current.add(M), x.set(M, !0);
            else return;
            let L = !0;
            x.forEach(($) => {
              $ || (L = !1);
            }),
              L && (A?.(), C(y.current), r && f?.(), s && s());
          };
        return m.jsx(
          Pf,
          {
            isPresent: P,
            initial: !h.current || n ? void 0 : !1,
            custom: e,
            presenceAffectsLayout: i,
            mode: o,
            root: c,
            onExitComplete: P ? void 0 : j,
            anchorX: a,
            anchorY: l,
            children: S,
          },
          M
        );
      }),
    });
  },
  ra = w.createContext({ strict: !1 }),
  Qi = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  };
let tr = !1;
function Mf() {
  if (tr) return;
  const t = {};
  for (const e in Qi) t[e] = { isEnabled: (n) => Qi[e].some((s) => !!n[s]) };
  Ro(t), (tr = !0);
}
function oa() {
  return Mf(), uu();
}
function Vf(t) {
  const e = oa();
  for (const n in t) e[n] = { ...e[n], ...t[n] };
  Ro(e);
}
const kf = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport",
]);
function qe(t) {
  return (
    t.startsWith("while") ||
    (t.startsWith("drag") && t !== "draggable") ||
    t.startsWith("layout") ||
    t.startsWith("onTap") ||
    t.startsWith("onPan") ||
    t.startsWith("onLayout") ||
    kf.has(t)
  );
}
let aa = (t) => !qe(t);
function jf(t) {
  typeof t == "function" && (aa = (e) => (e.startsWith("on") ? !qe(e) : t(e)));
}
try {
  jf(require("@emotion/is-prop-valid").default);
} catch {}
function Df(t, e, n) {
  const s = {};
  for (const i in t)
    (i === "values" && typeof t.values == "object") ||
      Z(t[i]) ||
      ((aa(i) ||
        (n === !0 && qe(i)) ||
        (!e && !qe(i)) ||
        (t.draggable && i.startsWith("onDrag"))) &&
        (s[i] = t[i]));
  return s;
}
const on = w.createContext({});
function Lf(t, e) {
  if (sn(t)) {
    const { initial: n, animate: s } = t;
    return {
      initial: n === !1 || ge(n) ? n : void 0,
      animate: ge(s) ? s : void 0,
    };
  }
  return t.inherit !== !1 ? e : {};
}
function Rf(t) {
  const { initial: e, animate: n } = Lf(t, w.useContext(on));
  return w.useMemo(() => ({ initial: e, animate: n }), [er(e), er(n)]);
}
function er(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const Rs = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function la(t, e, n) {
  for (const s in e) !Z(e[s]) && !zo(s, n) && (t[s] = e[s]);
}
function Nf({ transformTemplate: t }, e) {
  return w.useMemo(() => {
    const n = Rs();
    return Ds(n, e, t), Object.assign({}, n.vars, n.style);
  }, [e]);
}
function If(t, e) {
  const n = t.style || {},
    s = {};
  return la(s, n, t), Object.assign(s, Nf(t, e)), s;
}
function Bf(t, e) {
  const n = {},
    s = If(t, e);
  return (
    t.drag &&
      t.dragListener !== !1 &&
      ((n.draggable = !1),
      (s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none"),
      (s.touchAction =
        t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`)),
    t.tabIndex === void 0 &&
      (t.onTap || t.onTapStart || t.whileTap) &&
      (n.tabIndex = 0),
    (n.style = s),
    n
  );
}
const ca = () => ({ ...Rs(), attrs: {} });
function Ff(t, e, n, s) {
  const i = w.useMemo(() => {
    const o = ca();
    return (
      Wo(o, e, _o(s), t.transformTemplate, t.style),
      { ...o.attrs, style: { ...o.style } }
    );
  }, [e]);
  if (t.style) {
    const o = {};
    la(o, t.style, t), (i.style = { ...o, ...i.style });
  }
  return i;
}
const Of = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function Ns(t) {
  return typeof t != "string" || t.includes("-")
    ? !1
    : !!(Of.indexOf(t) > -1 || /[A-Z]/u.test(t));
}
function Uf(t, e, n, { latestValues: s }, i, o = !1, r) {
  const l = (r ?? Ns(t) ? Ff : Bf)(e, s, i, t),
    c = Df(e, typeof t == "string", o),
    u = t !== w.Fragment ? { ...c, ...l, ref: n } : {},
    { children: f } = e,
    d = w.useMemo(() => (Z(f) ? f.get() : f), [f]);
  return w.createElement(t, { ...u, children: d });
}
function zf({ scrapeMotionValuesFromProps: t, createRenderState: e }, n, s, i) {
  return { latestValues: Wf(n, s, i, t), renderState: e() };
}
function Wf(t, e, n, s) {
  const i = {},
    o = s(t, {});
  for (const d in o) i[d] = Oe(o[d]);
  let { initial: r, animate: a } = t;
  const l = sn(t),
    c = Do(t);
  e &&
    c &&
    !l &&
    t.inherit !== !1 &&
    (r === void 0 && (r = e.initial), a === void 0 && (a = e.animate));
  let u = n ? n.initial === !1 : !1;
  u = u || r === !1;
  const f = u ? a : r;
  if (f && typeof f != "boolean" && !nn(f)) {
    const d = Array.isArray(f) ? f : [f];
    for (let p = 0; p < d.length; p++) {
      const h = Cs(t, d[p]);
      if (h) {
        const { transitionEnd: y, transition: x, ...g } = h;
        for (const v in g) {
          let b = g[v];
          if (Array.isArray(b)) {
            const T = u ? b.length - 1 : 0;
            b = b[T];
          }
          b !== null && (i[v] = b);
        }
        for (const v in y) i[v] = y[v];
      }
    }
  }
  return i;
}
const ua = (t) => (e, n) => {
    const s = w.useContext(on),
      i = w.useContext(tn),
      o = () => zf(t, e, s, i);
    return n ? o() : Mt(o);
  },
  $f = ua({ scrapeMotionValuesFromProps: Ls, createRenderState: Rs }),
  _f = ua({ scrapeMotionValuesFromProps: Ho, createRenderState: ca }),
  Hf = Symbol.for("motionComponentSymbol");
function Kf(t, e, n) {
  const s = w.useRef(n);
  w.useInsertionEffect(() => {
    s.current = n;
  });
  const i = w.useRef(null);
  return w.useCallback(
    (o) => {
      o && t.onMount?.(o), e && (o ? e.mount(o) : e.unmount());
      const r = s.current;
      if (typeof r == "function")
        if (o) {
          const a = r(o);
          typeof a == "function" && (i.current = a);
        } else i.current ? (i.current(), (i.current = null)) : r(o);
      else r && (r.current = o);
    },
    [e]
  );
}
const fa = w.createContext({});
function $t(t) {
  return (
    t &&
    typeof t == "object" &&
    Object.prototype.hasOwnProperty.call(t, "current")
  );
}
function Gf(t, e, n, s, i, o) {
  const { visualElement: r } = w.useContext(on),
    a = w.useContext(ra),
    l = w.useContext(tn),
    c = w.useContext(rn),
    u = c.reducedMotion,
    f = c.skipAnimations,
    d = w.useRef(null),
    p = w.useRef(!1);
  (s = s || a.renderer),
    !d.current &&
      s &&
      ((d.current = s(t, {
        visualState: e,
        parent: r,
        props: n,
        presenceContext: l,
        blockInitialAnimation: l ? l.initial === !1 : !1,
        reducedMotionConfig: u,
        skipAnimations: f,
        isSVG: o,
      })),
      p.current && d.current && (d.current.manuallyAnimateOnMount = !0));
  const h = d.current,
    y = w.useContext(fa);
  h &&
    !h.projection &&
    i &&
    (h.type === "html" || h.type === "svg") &&
    Xf(d.current, n, i, y);
  const x = w.useRef(!1);
  w.useInsertionEffect(() => {
    h && x.current && h.update(n, l);
  });
  const g = n[xo],
    v = w.useRef(
      !!g &&
        typeof window < "u" &&
        !window.MotionHandoffIsComplete?.(g) &&
        window.MotionHasOptimisedAnimation?.(g)
    );
  return (
    Qe(() => {
      (p.current = !0),
        h &&
          ((x.current = !0),
          (window.MotionIsMounted = !0),
          h.updateFeatures(),
          h.scheduleRenderMicrotask(),
          v.current && h.animationState && h.animationState.animateChanges());
    }),
    w.useEffect(() => {
      h &&
        (!v.current && h.animationState && h.animationState.animateChanges(),
        v.current &&
          (queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete?.(g);
          }),
          (v.current = !1)),
        (h.enteringChildren = void 0));
    }),
    h
  );
}
function Xf(t, e, n, s) {
  const {
    layoutId: i,
    layout: o,
    drag: r,
    dragConstraints: a,
    layoutScroll: l,
    layoutRoot: c,
    layoutAnchor: u,
    layoutCrossfade: f,
  } = e;
  (t.projection = new n(
    t.latestValues,
    e["data-framer-portal-id"] ? void 0 : da(t.parent)
  )),
    t.projection.setOptions({
      layoutId: i,
      layout: o,
      alwaysMeasureLayout: !!r || (a && $t(a)),
      visualElement: t,
      animationType: typeof o == "string" ? o : "both",
      initialPromotionConfig: s,
      crossfade: f,
      layoutScroll: l,
      layoutRoot: c,
      layoutAnchor: u,
    });
}
function da(t) {
  if (t) return t.options.allowProjection !== !1 ? t.projection : da(t.parent);
}
function An(t, { forwardMotionProps: e = !1, type: n } = {}, s, i) {
  s && Vf(s);
  const o = n ? n === "svg" : Ns(t),
    r = o ? _f : $f;
  function a(c, u) {
    let f;
    const d = { ...w.useContext(rn), ...c, layoutId: Yf(c) },
      { isStatic: p } = d,
      h = Rf(c),
      y = r(c, p);
    if (!p && typeof window < "u") {
      qf();
      const x = Zf(d);
      (f = x.MeasureLayout),
        (h.visualElement = Gf(t, y, d, i, x.ProjectionNode, o));
    }
    return m.jsxs(on.Provider, {
      value: h,
      children: [
        f && h.visualElement
          ? m.jsx(f, { visualElement: h.visualElement, ...d })
          : null,
        Uf(t, c, Kf(y, h.visualElement, u), y, p, e, o),
      ],
    });
  }
  a.displayName = `motion.${
    typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`
  }`;
  const l = w.forwardRef(a);
  return (l[Hf] = t), l;
}
function Yf({ layoutId: t }) {
  const e = w.useContext(as).id;
  return e && t !== void 0 ? e + "-" + t : t;
}
function qf(t, e) {
  w.useContext(ra).strict;
}
function Zf(t) {
  const e = oa(),
    { drag: n, layout: s } = e;
  if (!n && !s) return {};
  const i = { ...n, ...s };
  return {
    MeasureLayout:
      n?.isEnabled(t) || s?.isEnabled(t) ? i.MeasureLayout : void 0,
    ProjectionNode: i.ProjectionNode,
  };
}
function Jf(t, e) {
  if (typeof Proxy > "u") return An;
  const n = new Map(),
    s = (o, r) => An(o, r, t, e),
    i = (o, r) => s(o, r);
  return new Proxy(i, {
    get: (o, r) =>
      r === "create"
        ? s
        : (n.has(r) || n.set(r, An(r, void 0, t, e)), n.get(r)),
  });
}
const Qf = (t, e) =>
  e.isSVG ?? Ns(t)
    ? new Eu(e)
    : new wu(e, { allowProjection: t !== w.Fragment });
class td extends kt {
  constructor(e) {
    super(e), e.animationState || (e.animationState = Du(e));
  }
  updateAnimationControlsSubscription() {
    const { animate: e } = this.node.getProps();
    nn(e) && (this.unmountControls = e.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: e } = this.node.getProps(),
      { animate: n } = this.node.prevProps || {};
    e !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let ed = 0;
class nd extends kt {
  constructor() {
    super(...arguments), (this.id = ed++), (this.isExitComplete = !1);
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: e, onExitComplete: n } = this.node.presenceContext,
      { isPresent: s } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || e === s) return;
    if (e && s === !1) {
      if (this.isExitComplete) {
        const { initial: o, custom: r } = this.node.getProps();
        if (
          typeof o == "string" ||
          (typeof o == "object" && o !== null && !Array.isArray(o))
        ) {
          const a = Ft(this.node, o, r);
          if (a) {
            const { transition: l, transitionEnd: c, ...u } = a;
            for (const f in u) this.node.getValue(f)?.jump(u[f]);
          }
        }
        this.node.animationState.reset(),
          this.node.animationState.animateChanges();
      } else this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const i = this.node.animationState.setActive("exit", !e);
    n &&
      !e &&
      i.then(() => {
        (this.isExitComplete = !0), n(this.id);
      });
  }
  mount() {
    const { register: e, onExitComplete: n } = this.node.presenceContext || {};
    n && n(this.id), e && (this.unmount = e(this.id));
  }
  unmount() {}
}
const sd = { animation: { Feature: td }, exit: { Feature: nd } };
function Ae(t) {
  return { point: { x: t.pageX, y: t.pageY } };
}
const id = (t) => (e) => Ms(e) && t(e, Ae(e));
function he(t, e, n, s) {
  return ye(t, e, id(n), s);
}
const ha = ({ current: t }) => (t ? t.ownerDocument.defaultView : null),
  nr = (t, e) => Math.abs(t - e);
function rd(t, e) {
  const n = nr(t.x, e.x),
    s = nr(t.y, e.y);
  return Math.sqrt(n ** 2 + s ** 2);
}
const sr = new Set(["auto", "scroll"]);
class pa {
  constructor(
    e,
    n,
    {
      transformPagePoint: s,
      contextWindow: i = window,
      dragSnapToOrigin: o = !1,
      distanceThreshold: r = 3,
      element: a,
    } = {}
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.lastRawMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.scrollPositions = new Map()),
      (this.removeScrollListeners = null),
      (this.onElementScroll = (p) => {
        this.handleScroll(p.target);
      }),
      (this.onWindowScroll = () => {
        this.handleScroll(window);
      }),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        this.lastRawMoveEventInfo &&
          (this.lastMoveEventInfo = ke(
            this.lastRawMoveEventInfo,
            this.transformPagePoint
          ));
        const p = Pn(this.lastMoveEventInfo, this.history),
          h = this.startEvent !== null,
          y = rd(p.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
        if (!h && !y) return;
        const { point: x } = p,
          { timestamp: g } = Y;
        this.history.push({ ...x, timestamp: g });
        const { onStart: v, onMove: b } = this.handlers;
        h ||
          (v && v(this.lastMoveEvent, p),
          (this.startEvent = this.lastMoveEvent)),
          b && b(this.lastMoveEvent, p);
      }),
      (this.handlePointerMove = (p, h) => {
        (this.lastMoveEvent = p),
          (this.lastRawMoveEventInfo = h),
          (this.lastMoveEventInfo = ke(h, this.transformPagePoint)),
          D.update(this.updatePoint, !0);
      }),
      (this.handlePointerUp = (p, h) => {
        this.end();
        const { onEnd: y, onSessionEnd: x, resumeAnimation: g } = this.handlers;
        if (
          ((this.dragSnapToOrigin || !this.startEvent) && g && g(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const v = Pn(
          p.type === "pointercancel"
            ? this.lastMoveEventInfo
            : ke(h, this.transformPagePoint),
          this.history
        );
        this.startEvent && y && y(p, v), x && x(p, v);
      }),
      !Ms(e))
    )
      return;
    (this.dragSnapToOrigin = o),
      (this.handlers = n),
      (this.transformPagePoint = s),
      (this.distanceThreshold = r),
      (this.contextWindow = i || window);
    const l = Ae(e),
      c = ke(l, this.transformPagePoint),
      { point: u } = c,
      { timestamp: f } = Y;
    this.history = [{ ...u, timestamp: f }];
    const { onSessionStart: d } = n;
    d && d(e, Pn(c, this.history)),
      (this.removeListeners = we(
        he(this.contextWindow, "pointermove", this.handlePointerMove),
        he(this.contextWindow, "pointerup", this.handlePointerUp),
        he(this.contextWindow, "pointercancel", this.handlePointerUp)
      )),
      a && this.startScrollTracking(a);
  }
  startScrollTracking(e) {
    let n = e.parentElement;
    for (; n; ) {
      const s = getComputedStyle(n);
      (sr.has(s.overflowX) || sr.has(s.overflowY)) &&
        this.scrollPositions.set(n, { x: n.scrollLeft, y: n.scrollTop }),
        (n = n.parentElement);
    }
    this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }),
      window.addEventListener("scroll", this.onElementScroll, { capture: !0 }),
      window.addEventListener("scroll", this.onWindowScroll),
      (this.removeScrollListeners = () => {
        window.removeEventListener("scroll", this.onElementScroll, {
          capture: !0,
        }),
          window.removeEventListener("scroll", this.onWindowScroll);
      });
  }
  handleScroll(e) {
    const n = this.scrollPositions.get(e);
    if (!n) return;
    const s = e === window,
      i = s
        ? { x: window.scrollX, y: window.scrollY }
        : { x: e.scrollLeft, y: e.scrollTop },
      o = { x: i.x - n.x, y: i.y - n.y };
    (o.x === 0 && o.y === 0) ||
      (s
        ? this.lastMoveEventInfo &&
          ((this.lastMoveEventInfo.point.x += o.x),
          (this.lastMoveEventInfo.point.y += o.y))
        : this.history.length > 0 &&
          ((this.history[0].x -= o.x), (this.history[0].y -= o.y)),
      this.scrollPositions.set(e, i),
      D.update(this.updatePoint, !0));
  }
  updateHandlers(e) {
    this.handlers = e;
  }
  end() {
    this.removeListeners && this.removeListeners(),
      this.removeScrollListeners && this.removeScrollListeners(),
      this.scrollPositions.clear(),
      lt(this.updatePoint);
  }
}
function ke(t, e) {
  return e ? { point: e(t.point) } : t;
}
function ir(t, e) {
  return { x: t.x - e.x, y: t.y - e.y };
}
function Pn({ point: t }, e) {
  return {
    point: t,
    delta: ir(t, ma(e)),
    offset: ir(t, od(e)),
    velocity: ad(e, 0.1),
  };
}
function od(t) {
  return t[0];
}
function ma(t) {
  return t[t.length - 1];
}
function ad(t, e) {
  if (t.length < 2) return { x: 0, y: 0 };
  let n = t.length - 1,
    s = null;
  const i = ma(t);
  for (; n >= 0 && ((s = t[n]), !(i.timestamp - s.timestamp > rt(e))); ) n--;
  if (!s) return { x: 0, y: 0 };
  s === t[0] &&
    t.length > 2 &&
    i.timestamp - s.timestamp > rt(e) * 2 &&
    (s = t[1]);
  const o = at(i.timestamp - s.timestamp);
  if (o === 0) return { x: 0, y: 0 };
  const r = { x: (i.x - s.x) / o, y: (i.y - s.y) / o };
  return r.x === 1 / 0 && (r.x = 0), r.y === 1 / 0 && (r.y = 0), r;
}
function ld(t, { min: e, max: n }, s) {
  return (
    e !== void 0 && t < e
      ? (t = s ? N(e, t, s.min) : Math.max(t, e))
      : n !== void 0 && t > n && (t = s ? N(n, t, s.max) : Math.min(t, n)),
    t
  );
}
function rr(t, e, n) {
  return {
    min: e !== void 0 ? t.min + e : void 0,
    max: n !== void 0 ? t.max + n - (t.max - t.min) : void 0,
  };
}
function cd(t, { top: e, left: n, bottom: s, right: i }) {
  return { x: rr(t.x, n, i), y: rr(t.y, e, s) };
}
function or(t, e) {
  let n = e.min - t.min,
    s = e.max - t.max;
  return e.max - e.min < t.max - t.min && ([n, s] = [s, n]), { min: n, max: s };
}
function ud(t, e) {
  return { x: or(t.x, e.x), y: or(t.y, e.y) };
}
function fd(t, e) {
  let n = 0.5;
  const s = et(t),
    i = et(e);
  return (
    i > s
      ? (n = Xt(e.min, e.max - s, t.min))
      : s > i && (n = Xt(t.min, t.max - i, e.min)),
    mt(0, 1, n)
  );
}
function dd(t, e) {
  const n = {};
  return (
    e.min !== void 0 && (n.min = e.min - t.min),
    e.max !== void 0 && (n.max = e.max - t.min),
    n
  );
}
const ns = 0.35;
function hd(t = ns) {
  return (
    t === !1 ? (t = 0) : t === !0 && (t = ns),
    { x: ar(t, "left", "right"), y: ar(t, "top", "bottom") }
  );
}
function ar(t, e, n) {
  return { min: lr(t, e), max: lr(t, n) };
}
function lr(t, e) {
  return typeof t == "number" ? t : t[e] || 0;
}
const pd = new WeakMap();
class md {
  constructor(e) {
    (this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = G()),
      (this.latestPointerEvent = null),
      (this.latestPanInfo = null),
      (this.visualElement = e);
  }
  start(e, { snapToCursor: n = !1, distanceThreshold: s } = {}) {
    const { presenceContext: i } = this.visualElement;
    if (i && i.isPresent === !1) return;
    const o = (f) => {
        n && this.snapToCursor(Ae(f).point), this.stopAnimation();
      },
      r = (f, d) => {
        const { drag: p, dragPropagation: h, onDragStart: y } = this.getProps();
        if (
          p &&
          !h &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = Oc(p)),
          !this.openDragLock)
        )
          return;
        (this.latestPointerEvent = f),
          (this.latestPanInfo = d),
          (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          yt((g) => {
            let v = this.getAxisMotionValue(g).get() || 0;
            if (vt.test(v)) {
              const { projection: b } = this.visualElement;
              if (b && b.layout) {
                const T = b.layout.layoutBox[g];
                T && (v = et(T) * (parseFloat(v) / 100));
              }
            }
            this.originPoint[g] = v;
          }),
          y && D.update(() => y(f, d), !1, !0),
          Hn(this.visualElement, "transform");
        const { animationState: x } = this.visualElement;
        x && x.setActive("whileDrag", !0);
      },
      a = (f, d) => {
        (this.latestPointerEvent = f), (this.latestPanInfo = d);
        const {
          dragPropagation: p,
          dragDirectionLock: h,
          onDirectionLock: y,
          onDrag: x,
        } = this.getProps();
        if (!p && !this.openDragLock) return;
        const { offset: g } = d;
        if (h && this.currentDirection === null) {
          (this.currentDirection = yd(g)),
            this.currentDirection !== null && y && y(this.currentDirection);
          return;
        }
        this.updateAxis("x", d.point, g),
          this.updateAxis("y", d.point, g),
          this.visualElement.render(),
          x && D.update(() => x(f, d), !1, !0);
      },
      l = (f, d) => {
        (this.latestPointerEvent = f),
          (this.latestPanInfo = d),
          this.stop(f, d),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null);
      },
      c = () => {
        const { dragSnapToOrigin: f } = this.getProps();
        (f || this.constraints) && this.startAnimation({ x: 0, y: 0 });
      },
      { dragSnapToOrigin: u } = this.getProps();
    this.panSession = new pa(
      e,
      {
        onSessionStart: o,
        onStart: r,
        onMove: a,
        onSessionEnd: l,
        resumeAnimation: c,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: u,
        distanceThreshold: s,
        contextWindow: ha(this.visualElement),
        element: this.visualElement.current,
      }
    );
  }
  stop(e, n) {
    const s = e || this.latestPointerEvent,
      i = n || this.latestPanInfo,
      o = this.isDragging;
    if ((this.cancel(), !o || !i || !s)) return;
    const { velocity: r } = i;
    this.startAnimation(r);
    const { onDragEnd: a } = this.getProps();
    a && D.postRender(() => a(s, i));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: e, animationState: n } = this.visualElement;
    e && (e.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: s } = this.getProps();
    !s &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      n && n.setActive("whileDrag", !1);
  }
  endPanSession() {
    this.panSession && this.panSession.end(), (this.panSession = void 0);
  }
  updateAxis(e, n, s) {
    const { drag: i } = this.getProps();
    if (!s || !je(e, i, this.currentDirection)) return;
    const o = this.getAxisMotionValue(e);
    let r = this.originPoint[e] + s[e];
    this.constraints &&
      this.constraints[e] &&
      (r = ld(r, this.constraints[e], this.elastic[e])),
      o.set(r);
  }
  resolveConstraints() {
    const { dragConstraints: e, dragElastic: n } = this.getProps(),
      s =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : this.visualElement.projection?.layout,
      i = this.constraints;
    e && $t(e)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : e && s
      ? (this.constraints = cd(s.layoutBox, e))
      : (this.constraints = !1),
      (this.elastic = hd(n)),
      i !== this.constraints &&
        !$t(e) &&
        s &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        yt((o) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(o) &&
            (this.constraints[o] = dd(s.layoutBox[o], this.constraints[o]));
        });
  }
  resolveRefConstraints() {
    const { dragConstraints: e, onMeasureDragConstraints: n } = this.getProps();
    if (!e || !$t(e)) return !1;
    const s = e.current,
      { projection: i } = this.visualElement;
    if (!i || !i.layout) return !1;
    i.root && ((i.root.scroll = void 0), i.root.updateScroll());
    const o = mu(s, i.root, this.visualElement.getTransformPagePoint());
    let r = ud(i.layout.layoutBox, o);
    if (n) {
      const a = n(du(r));
      (this.hasMutatedConstraints = !!a), a && (r = Io(a));
    }
    return r;
  }
  startAnimation(e) {
    const {
        drag: n,
        dragMomentum: s,
        dragElastic: i,
        dragTransition: o,
        dragSnapToOrigin: r,
        onDragTransitionEnd: a,
      } = this.getProps(),
      l = this.constraints || {},
      c = yt((u) => {
        if (!je(u, n, this.currentDirection)) return;
        let f = (l && l[u]) || {};
        (r === !0 || r === u) && (f = { min: 0, max: 0 });
        const d = i ? 200 : 1e6,
          p = i ? 40 : 1e7,
          h = {
            type: "inertia",
            velocity: s ? e[u] : 0,
            bounceStiffness: d,
            bounceDamping: p,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...o,
            ...f,
          };
        return this.startAxisValueAnimation(u, h);
      });
    return Promise.all(c).then(a);
  }
  startAxisValueAnimation(e, n) {
    const s = this.getAxisMotionValue(e);
    return (
      Hn(this.visualElement, e), s.start(Ps(e, s, 0, n, this.visualElement, !1))
    );
  }
  stopAnimation() {
    yt((e) => this.getAxisMotionValue(e).stop());
  }
  getAxisMotionValue(e) {
    const n = `_drag${e.toUpperCase()}`,
      i = this.visualElement.getProps()[n];
    return (
      i ||
      this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0)
    );
  }
  snapToCursor(e) {
    yt((n) => {
      const { drag: s } = this.getProps();
      if (!je(n, s, this.currentDirection)) return;
      const { projection: i } = this.visualElement,
        o = this.getAxisMotionValue(n);
      if (i && i.layout) {
        const { min: r, max: a } = i.layout.layoutBox[n],
          l = o.get() || 0;
        o.set(e[n] - N(r, a, 0.5) + l);
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: e, dragConstraints: n } = this.getProps(),
      { projection: s } = this.visualElement;
    if (!$t(n) || !s || !this.constraints) return;
    this.stopAnimation();
    const i = { x: 0, y: 0 };
    yt((r) => {
      const a = this.getAxisMotionValue(r);
      if (a && this.constraints !== !1) {
        const l = a.get();
        i[r] = fd({ min: l, max: l }, this.constraints[r]);
      }
    });
    const { transformTemplate: o } = this.visualElement.getProps();
    (this.visualElement.current.style.transform = o ? o({}, "") : "none"),
      s.root && s.root.updateScroll(),
      s.updateLayout(),
      (this.constraints = !1),
      this.resolveConstraints(),
      yt((r) => {
        if (!je(r, e, null)) return;
        const a = this.getAxisMotionValue(r),
          { min: l, max: c } = this.constraints[r];
        a.set(N(l, c, i[r]));
      }),
      this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current) return;
    pd.set(this.visualElement, this);
    const e = this.visualElement.current,
      n = he(e, "pointerdown", (c) => {
        const { drag: u, dragListener: f = !0 } = this.getProps(),
          d = c.target,
          p = d !== e && Hc(d);
        u && f && !p && this.start(c);
      });
    let s;
    const i = () => {
        const { dragConstraints: c } = this.getProps();
        $t(c) &&
          c.current &&
          ((this.constraints = this.resolveRefConstraints()),
          s ||
            (s = gd(e, c.current, () =>
              this.scalePositionWithinConstraints()
            )));
      },
      { projection: o } = this.visualElement,
      r = o.addEventListener("measure", i);
    o && !o.layout && (o.root && o.root.updateScroll(), o.updateLayout()),
      D.read(i);
    const a = ye(window, "resize", () => this.scalePositionWithinConstraints()),
      l = o.addEventListener(
        "didUpdate",
        ({ delta: c, hasLayoutChanged: u }) => {
          this.isDragging &&
            u &&
            (yt((f) => {
              const d = this.getAxisMotionValue(f);
              d &&
                ((this.originPoint[f] += c[f].translate),
                d.set(d.get() + c[f].translate));
            }),
            this.visualElement.render());
        }
      );
    return () => {
      a(), n(), r(), l && l(), s && s();
    };
  }
  getProps() {
    const e = this.visualElement.getProps(),
      {
        drag: n = !1,
        dragDirectionLock: s = !1,
        dragPropagation: i = !1,
        dragConstraints: o = !1,
        dragElastic: r = ns,
        dragMomentum: a = !0,
      } = e;
    return {
      ...e,
      drag: n,
      dragDirectionLock: s,
      dragPropagation: i,
      dragConstraints: o,
      dragElastic: r,
      dragMomentum: a,
    };
  }
}
function cr(t) {
  let e = !0;
  return () => {
    if (e) {
      e = !1;
      return;
    }
    t();
  };
}
function gd(t, e, n) {
  const s = qn(t, cr(n)),
    i = qn(e, cr(n));
  return () => {
    s(), i();
  };
}
function je(t, e, n) {
  return (e === !0 || e === t) && (n === null || n === t);
}
function yd(t, e = 10) {
  let n = null;
  return Math.abs(t.y) > e ? (n = "y") : Math.abs(t.x) > e && (n = "x"), n;
}
class xd extends kt {
  constructor(e) {
    super(e),
      (this.removeGroupControls = nt),
      (this.removeListeners = nt),
      (this.controls = new md(e));
  }
  mount() {
    const { dragControls: e } = this.node.getProps();
    e && (this.removeGroupControls = e.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || nt);
  }
  update() {
    const { dragControls: e } = this.node.getProps(),
      { dragControls: n } = this.node.prevProps || {};
    e !== n &&
      (this.removeGroupControls(),
      e && (this.removeGroupControls = e.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(),
      this.removeListeners(),
      this.controls.isDragging || this.controls.endPanSession();
  }
}
const Cn = (t) => (e, n) => {
  t && D.update(() => t(e, n), !1, !0);
};
class vd extends kt {
  constructor() {
    super(...arguments), (this.removePointerDownListener = nt);
  }
  onPointerDown(e) {
    this.session = new pa(e, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: ha(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: e,
      onPanStart: n,
      onPan: s,
      onPanEnd: i,
    } = this.node.getProps();
    return {
      onSessionStart: Cn(e),
      onStart: Cn(n),
      onMove: Cn(s),
      onEnd: (o, r) => {
        delete this.session, i && D.postRender(() => i(o, r));
      },
    };
  }
  mount() {
    this.removePointerDownListener = he(this.node.current, "pointerdown", (e) =>
      this.onPointerDown(e)
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let En = !1;
class bd extends w.Component {
  componentDidMount() {
    const {
        visualElement: e,
        layoutGroup: n,
        switchLayoutGroup: s,
        layoutId: i,
      } = this.props,
      { projection: o } = e;
    o &&
      (n.group && n.group.add(o),
      s && s.register && i && s.register(o),
      En && o.root.didUpdate(),
      o.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }),
      o.setOptions({
        ...o.options,
        layoutDependency: this.props.layoutDependency,
        onExitComplete: () => this.safeToRemove(),
      })),
      (Ue.hasEverUpdated = !0);
  }
  getSnapshotBeforeUpdate(e) {
    const {
        layoutDependency: n,
        visualElement: s,
        drag: i,
        isPresent: o,
      } = this.props,
      { projection: r } = s;
    return (
      r &&
        ((r.isPresent = o),
        e.layoutDependency !== n &&
          r.setOptions({ ...r.options, layoutDependency: n }),
        (En = !0),
        i || e.layoutDependency !== n || n === void 0 || e.isPresent !== o
          ? r.willUpdate()
          : this.safeToRemove(),
        e.isPresent !== o &&
          (o
            ? r.promote()
            : r.relegate() ||
              D.postRender(() => {
                const a = r.getStack();
                (!a || !a.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { visualElement: e, layoutAnchor: n } = this.props,
      { projection: s } = e;
    s &&
      ((s.options.layoutAnchor = n),
      s.root.didUpdate(),
      qt.postRender(() => {
        !s.currentAnimation && s.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: e,
        layoutGroup: n,
        switchLayoutGroup: s,
      } = this.props,
      { projection: i } = e;
    (En = !0),
      i &&
        (i.scheduleCheckAfterUnmount(),
        n && n.group && n.group.remove(i),
        s && s.deregister && s.deregister(i));
  }
  safeToRemove() {
    const { safeToRemove: e } = this.props;
    e && e();
  }
  render() {
    return null;
  }
}
function ga(t) {
  const [e, n] = ia(),
    s = w.useContext(as);
  return m.jsx(bd, {
    ...t,
    layoutGroup: s,
    switchLayoutGroup: w.useContext(fa),
    isPresent: e,
    safeToRemove: n,
  });
}
const wd = {
  pan: { Feature: vd },
  drag: { Feature: xd, ProjectionNode: sa, MeasureLayout: ga },
};
function ur(t, e, n) {
  const { props: s } = t;
  t.animationState &&
    s.whileHover &&
    t.animationState.setActive("whileHover", n === "Start");
  const i = "onHover" + n,
    o = s[i];
  o && D.postRender(() => o(e, Ae(e)));
}
class Td extends kt {
  mount() {
    const { current: e } = this.node;
    e &&
      (this.unmount = zc(
        e,
        (n, s) => (ur(this.node, s, "Start"), (i) => ur(this.node, i, "End"))
      ));
  }
  unmount() {}
}
class Sd extends kt {
  constructor() {
    super(...arguments), (this.isActive = !1);
  }
  onFocus() {
    let e = !1;
    try {
      e = this.node.current.matches(":focus-visible");
    } catch {
      e = !0;
    }
    !e ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = we(
      ye(this.node.current, "focus", () => this.onFocus()),
      ye(this.node.current, "blur", () => this.onBlur())
    );
  }
  unmount() {}
}
function fr(t, e, n) {
  const { props: s } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled) return;
  t.animationState &&
    s.whileTap &&
    t.animationState.setActive("whileTap", n === "Start");
  const i = "onTap" + (n === "End" ? "" : n),
    o = s[i];
  o && D.postRender(() => o(e, Ae(e)));
}
class Ad extends kt {
  mount() {
    const { current: e } = this.node;
    if (!e) return;
    const { globalTapTarget: n, propagate: s } = this.node.props;
    this.unmount = Gc(
      e,
      (i, o) => (
        fr(this.node, o, "Start"),
        (r, { success: a }) => fr(this.node, r, a ? "End" : "Cancel")
      ),
      { useGlobalTarget: n, stopPropagation: s?.tap === !1 }
    );
  }
  unmount() {}
}
const ss = new WeakMap(),
  Mn = new WeakMap(),
  Pd = (t) => {
    const e = ss.get(t.target);
    e && e(t);
  },
  Cd = (t) => {
    t.forEach(Pd);
  };
function Ed({ root: t, ...e }) {
  const n = t || document;
  Mn.has(n) || Mn.set(n, {});
  const s = Mn.get(n),
    i = JSON.stringify(e);
  return s[i] || (s[i] = new IntersectionObserver(Cd, { root: t, ...e })), s[i];
}
function Md(t, e, n) {
  const s = Ed(e);
  return (
    ss.set(t, n),
    s.observe(t),
    () => {
      ss.delete(t), s.unobserve(t);
    }
  );
}
const Vd = { some: 0, all: 1 };
class kd extends kt {
  constructor() {
    super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1);
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: e = {} } = this.node.getProps(),
      { root: n, margin: s, amount: i = "some", once: o } = e,
      r = {
        root: n ? n.current : void 0,
        rootMargin: s,
        threshold: typeof i == "number" ? i : Vd[i],
      },
      a = (l) => {
        const { isIntersecting: c } = l;
        if (
          this.isInView === c ||
          ((this.isInView = c), o && !c && this.hasEnteredView)
        )
          return;
        c && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", c);
        const { onViewportEnter: u, onViewportLeave: f } = this.node.getProps(),
          d = c ? u : f;
        d && d(l);
      };
    this.stopObserver = Md(this.node.current, r, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: e, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(jd(e, n)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), (this.hasEnteredView = !1), (this.isInView = !1);
  }
}
function jd({ viewport: t = {} }, { viewport: e = {} } = {}) {
  return (n) => t[n] !== e[n];
}
const Dd = {
    inView: { Feature: kd },
    tap: { Feature: Ad },
    focus: { Feature: Sd },
    hover: { Feature: Td },
  },
  Ld = { layout: { ProjectionNode: sa, MeasureLayout: ga } },
  Rd = { ...sd, ...Dd, ...wd, ...Ld },
  F = Jf(Rd, Qf);
function Ze(t) {
  return typeof window > "u" ? !1 : t ? oo() : Ss();
}
const Nd = 50,
  dr = () => ({
    current: 0,
    offset: [],
    progress: 0,
    scrollLength: 0,
    targetOffset: 0,
    targetLength: 0,
    containerLength: 0,
    velocity: 0,
  }),
  Id = () => ({ time: 0, x: dr(), y: dr() }),
  Bd = {
    x: { length: "Width", position: "Left" },
    y: { length: "Height", position: "Top" },
  };
function hr(t, e, n, s) {
  const i = n[e],
    { length: o, position: r } = Bd[e],
    a = i.current,
    l = n.time;
  (i.current = Math.abs(t[`scroll${r}`])),
    (i.scrollLength = t[`scroll${o}`] - t[`client${o}`]),
    (i.offset.length = 0),
    (i.offset[0] = 0),
    (i.offset[1] = i.scrollLength),
    (i.progress = Xt(0, i.scrollLength, i.current));
  const c = s - l;
  i.velocity = c > Nd ? 0 : fs(i.current - a, c);
}
function Fd(t, e, n) {
  hr(t, "x", e, n), hr(t, "y", e, n), (e.time = n);
}
function Od(t, e) {
  const n = { x: 0, y: 0 };
  let s = t;
  for (; s && s !== e; )
    if (fe(s))
      (n.x += s.offsetLeft), (n.y += s.offsetTop), (s = s.offsetParent);
    else if (s.tagName === "svg") {
      const i = s.getBoundingClientRect();
      s = s.parentElement;
      const o = s.getBoundingClientRect();
      (n.x += i.left - o.left), (n.y += i.top - o.top);
    } else if (s instanceof SVGGraphicsElement) {
      const { x: i, y: o } = s.getBBox();
      (n.x += i), (n.y += o);
      let r = null,
        a = s.parentNode;
      for (; !r; ) a.tagName === "svg" && (r = a), (a = s.parentNode);
      s = r;
    } else break;
  return n;
}
const is = { start: 0, center: 0.5, end: 1 };
function pr(t, e, n = 0) {
  let s = 0;
  if ((t in is && (t = is[t]), typeof t == "string")) {
    const i = parseFloat(t);
    t.endsWith("px")
      ? (s = i)
      : t.endsWith("%")
      ? (t = i / 100)
      : t.endsWith("vw")
      ? (s = (i / 100) * document.documentElement.clientWidth)
      : t.endsWith("vh")
      ? (s = (i / 100) * document.documentElement.clientHeight)
      : (t = i);
  }
  return typeof t == "number" && (s = e * t), n + s;
}
const Ud = [0, 0];
function zd(t, e, n, s) {
  let i = Array.isArray(t) ? t : Ud,
    o = 0,
    r = 0;
  return (
    typeof t == "number"
      ? (i = [t, t])
      : typeof t == "string" &&
        ((t = t.trim()),
        t.includes(" ") ? (i = t.split(" ")) : (i = [t, is[t] ? t : "0"])),
    (o = pr(i[0], n, s)),
    (r = pr(i[1], e)),
    o - r
  );
}
const re = {
    Enter: [
      [0, 1],
      [1, 1],
    ],
    Exit: [
      [0, 0],
      [1, 0],
    ],
    Any: [
      [1, 0],
      [0, 1],
    ],
    All: [
      [0, 0],
      [1, 1],
    ],
  },
  Wd = { x: 0, y: 0 };
function $d(t) {
  return "getBBox" in t && t.tagName !== "svg"
    ? t.getBBox()
    : { width: t.clientWidth, height: t.clientHeight };
}
function _d(t, e, n) {
  const { offset: s = re.All } = n,
    { target: i = t, axis: o = "y" } = n,
    r = o === "y" ? "height" : "width",
    a = i !== t ? Od(i, t) : Wd,
    l = i === t ? { width: t.scrollWidth, height: t.scrollHeight } : $d(i),
    c = { width: t.clientWidth, height: t.clientHeight };
  e[o].offset.length = 0;
  let u = !e[o].interpolate;
  const f = s.length;
  for (let d = 0; d < f; d++) {
    const p = zd(s[d], c[r], l[r], a[o]);
    !u && p !== e[o].interpolatorOffsets[d] && (u = !0), (e[o].offset[d] = p);
  }
  u &&
    ((e[o].interpolate = vs(e[o].offset, eo(s), { clamp: !1 })),
    (e[o].interpolatorOffsets = [...e[o].offset])),
    (e[o].progress = mt(0, 1, e[o].interpolate(e[o].current)));
}
function Hd(t, e = t, n) {
  if (((n.x.targetOffset = 0), (n.y.targetOffset = 0), e !== t)) {
    let s = e;
    for (; s && s !== t; )
      (n.x.targetOffset += s.offsetLeft),
        (n.y.targetOffset += s.offsetTop),
        (s = s.offsetParent);
  }
  (n.x.targetLength = e === t ? e.scrollWidth : e.clientWidth),
    (n.y.targetLength = e === t ? e.scrollHeight : e.clientHeight),
    (n.x.containerLength = t.clientWidth),
    (n.y.containerLength = t.clientHeight);
}
function Kd(t, e, n, s = {}) {
  return {
    measure: (i) => {
      Hd(t, s.target, n), Fd(t, n, i), (s.offset || s.target) && _d(t, n, s);
    },
    notify: () => e(n),
  };
}
const Wt = new WeakMap(),
  mr = new WeakMap(),
  Vn = new WeakMap(),
  gr = new WeakMap(),
  De = new WeakMap(),
  yr = (t) => (t === document.scrollingElement ? window : t);
function ya(
  t,
  {
    container: e = document.scrollingElement,
    trackContentSize: n = !1,
    ...s
  } = {}
) {
  if (!e) return nt;
  let i = Vn.get(e);
  i || ((i = new Set()), Vn.set(e, i));
  const o = Id(),
    r = Kd(e, t, o, s);
  if ((i.add(r), !Wt.has(e))) {
    const l = () => {
        for (const d of i) d.measure(Y.timestamp);
        D.preUpdate(c);
      },
      c = () => {
        for (const d of i) d.notify();
      },
      u = () => D.read(l);
    Wt.set(e, u);
    const f = yr(e);
    window.addEventListener("resize", u),
      e !== document.documentElement && mr.set(e, qn(e, u)),
      f.addEventListener("scroll", u),
      u();
  }
  if (n && !De.has(e)) {
    const l = Wt.get(e),
      c = { width: e.scrollWidth, height: e.scrollHeight };
    gr.set(e, c);
    const u = () => {
        const d = e.scrollWidth,
          p = e.scrollHeight;
        (c.width !== d || c.height !== p) &&
          (l(), (c.width = d), (c.height = p));
      },
      f = D.read(u, !0);
    De.set(e, f);
  }
  const a = Wt.get(e);
  return (
    D.read(a, !1, !0),
    () => {
      lt(a);
      const l = Vn.get(e);
      if (!l || (l.delete(r), l.size)) return;
      const c = Wt.get(e);
      Wt.delete(e),
        c &&
          (yr(e).removeEventListener("scroll", c),
          mr.get(e)?.(),
          window.removeEventListener("resize", c));
      const u = De.get(e);
      u && (lt(u), De.delete(e)), gr.delete(e);
    }
  );
}
const Gd = [
    [re.Enter, "entry"],
    [re.Exit, "exit"],
    [re.Any, "cover"],
    [re.All, "contain"],
  ],
  xr = { start: 0, end: 1 };
function Xd(t) {
  const e = t.trim().split(/\s+/);
  if (e.length !== 2) return;
  const n = xr[e[0]],
    s = xr[e[1]];
  if (!(n === void 0 || s === void 0)) return [n, s];
}
function Yd(t) {
  if (t.length !== 2) return;
  const e = [];
  for (const n of t)
    if (Array.isArray(n)) e.push(n);
    else if (typeof n == "string") {
      const s = Xd(n);
      if (!s) return;
      e.push(s);
    } else return;
  return e;
}
function qd(t, e) {
  const n = Yd(t);
  if (!n) return !1;
  for (let s = 0; s < 2; s++) {
    const i = n[s],
      o = e[s];
    if (i[0] !== o[0] || i[1] !== o[1]) return !1;
  }
  return !0;
}
function Is(t) {
  if (!t) return { rangeStart: "contain 0%", rangeEnd: "contain 100%" };
  for (const [e, n] of Gd)
    if (qd(t, e)) return { rangeStart: `${n} 0%`, rangeEnd: `${n} 100%` };
}
const vr = new Map();
function br(t) {
  const e = { value: 0 },
    n = ya((s) => {
      e.value = s[t.axis].progress * 100;
    }, t);
  return { currentTime: e, cancel: n };
}
function xa({ source: t, container: e, ...n }) {
  const { axis: s } = n;
  t && (e = t);
  let i = vr.get(e);
  i || ((i = new Map()), vr.set(e, i));
  const o = n.target ?? "self";
  let r = i.get(o);
  r || ((r = {}), i.set(o, r));
  const a = s + (n.offset ?? []).join(",");
  return (
    r[a] ||
      (n.target && Ze(n.target)
        ? Is(n.offset)
          ? (r[a] = new ViewTimeline({ subject: n.target, axis: s }))
          : (r[a] = br({ container: e, ...n }))
        : Ze()
        ? (r[a] = new ScrollTimeline({ source: e, axis: s }))
        : (r[a] = br({ container: e, ...n }))),
    r[a]
  );
}
function Zd(t, e) {
  const n = xa(e),
    s = e.target ? Is(e.offset) : void 0,
    i = e.target ? Ze(e.target) && !!s : Ze();
  return t.attachTimeline({
    timeline: i ? n : void 0,
    ...(s && i && { rangeStart: s.rangeStart, rangeEnd: s.rangeEnd }),
    observe: (o) => (
      o.pause(),
      jo((r) => {
        o.time = o.iterationDuration * r;
      }, n)
    ),
  });
}
function Jd(t) {
  return t && (t.target || t.offset);
}
function Qd(t) {
  return t.length === 2;
}
function th(t, e) {
  return Qd(t) || Jd(e)
    ? ya((n) => {
        t(n[e.axis].progress, n);
      }, e)
    : jo(t, xa(e));
}
function va(
  t,
  { axis: e = "y", container: n = document.scrollingElement, ...s } = {}
) {
  if (!n) return nt;
  const i = { axis: e, container: n, ...s };
  return typeof t == "function" ? th(t, i) : Zd(t, i);
}
const eh = () => ({
    scrollX: dt(0),
    scrollY: dt(0),
    scrollXProgress: dt(0),
    scrollYProgress: dt(0),
  }),
  Gt = (t) => (t ? !t.current : !1);
function wr(t, e, n, s) {
  return {
    factory: (i) => {
      let o;
      const r = () => {
        if (Gt(n) || Gt(s)) {
          qt.read(r);
          return;
        }
        o = va(i, {
          ...e,
          axis: t,
          container: n?.current || void 0,
          target: s?.current || void 0,
        });
      };
      return (
        qt.read(r),
        () => {
          Co(r), o?.();
        }
      );
    },
    times: [0, 1],
    keyframes: [0, 1],
    ease: (i) => i,
    duration: 1,
  };
}
function nh(t, e) {
  return typeof window > "u" ? !1 : t ? oo() && !!Is(e) : Ss();
}
function sh({ container: t, target: e, ...n } = {}) {
  const s = Mt(eh);
  nh(e, n.offset) &&
    ((s.scrollXProgress.accelerate = wr("x", n, t, e)),
    (s.scrollYProgress.accelerate = wr("y", n, t, e)));
  const i = w.useRef(null),
    o = w.useRef(!1),
    r = w.useCallback(
      () => (
        (i.current = va(
          (a, { x: l, y: c }) => {
            s.scrollX.set(l.current),
              s.scrollXProgress.set(l.progress),
              s.scrollY.set(c.current),
              s.scrollYProgress.set(c.progress);
          },
          {
            ...n,
            container: t?.current || void 0,
            target: e?.current || void 0,
          }
        )),
        () => {
          i.current?.();
        }
      ),
      [t, e, JSON.stringify(n.offset)]
    );
  return (
    Qe(() => {
      if (((o.current = !1), Gt(t) || Gt(e))) {
        o.current = !0;
        return;
      } else return r();
    }, [r]),
    w.useEffect(() => {
      if (!o.current) return;
      let a;
      const l = () => {
        const c = Gt(t),
          u = Gt(e);
        !c && !u && (a = r());
      };
      return (
        qt.read(l),
        () => {
          Co(l), a?.();
        }
      );
    }, [r]),
    s
  );
}
function ih(t) {
  const e = Mt(() => dt(t)),
    { isStatic: n } = w.useContext(rn);
  if (n) {
    const [, s] = w.useState(t);
    w.useEffect(() => e.on("change", s), []);
  }
  return e;
}
function ba(t, e) {
  const n = ih(e()),
    s = () => n.set(e());
  return (
    s(),
    Qe(() => {
      const i = () => D.preRender(s, !1, !0),
        o = t.map((r) => r.on("change", i));
      return () => {
        o.forEach((r) => r()), lt(s);
      };
    }),
    n
  );
}
function rh(t) {
  (ue.current = []), t();
  const e = ba(ue.current, t);
  return (ue.current = void 0), e;
}
function oe(t, e, n, s) {
  if (typeof t == "function") return rh(t);
  if (n !== void 0 && !Array.isArray(n) && typeof e != "function")
    return oh(t, e, n, s);
  const r = typeof e == "function" ? e : su(e, n, s),
    a = Array.isArray(t) ? Tr(t, r) : Tr([t], ([c]) => r(c)),
    l = Array.isArray(t) ? void 0 : t.accelerate;
  return (
    l &&
      !l.isTransformed &&
      typeof e != "function" &&
      Array.isArray(n) &&
      s?.clamp !== !1 &&
      (a.accelerate = { ...l, times: e, keyframes: n, isTransformed: !0 }),
    a
  );
}
function Tr(t, e) {
  const n = Mt(() => []);
  return ba(t, () => {
    n.length = 0;
    const s = t.length;
    for (let i = 0; i < s; i++) n[i] = t[i].get();
    return e(n);
  });
}
function oh(t, e, n, s) {
  const i = Mt(() => Object.keys(n)),
    o = Mt(() => ({}));
  for (const r of i) o[r] = oe(t, e, n[r], s);
  return o;
}
const wa = "/assets/starman-logo-Sbzmg99l.jpg",
  ah = [
    { label: "Story", href: "#story" },
    { label: "Track Starman", href: "#track-starman" },
    { label: "Token", href: "#token" },
    { label: "Community", href: "#community" },
  ];
function lh() {
  return m.jsx(F.header, {
    initial: { y: -30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.8, ease: "easeOut" },
    className: "fixed top-4 left-1/2 z-50 -translate-x-1/2 w-[min(92%,1100px)]",
    children: m.jsxs("nav", {
      className:
        "glass rounded-full flex items-center justify-between px-3 md:px-6 py-2 md:py-4 gap-2",
      children: [
        m.jsxs("a", {
          href: "#",
          className: "flex items-center min-w-0",
          children: [
            m.jsx("img", {
              src: wa,
              alt: "Starman logo",
              className:
                "h-9 w-9 md:h-12 md:w-12 rounded-full object-cover mr-2 md:mr-3 ring-1 ring-white/10 shrink-0",
              style: { boxShadow: "0 0 14px rgba(239,68,68,0.45)" },
            }),
            m.jsx("span", {
              className:
                "font-display text-xs md:text-sm tracking-display uppercase truncate",
              children: "Starman",
            }),
          ],
        }),
        m.jsx("ul", {
          className:
            "hidden md:flex items-center gap-14 text-[11px] uppercase tracking-[0.22em] font-medium text-foreground/65",
          children: ah.map((t) =>
            m.jsx(
              "li",
              {
                children: m.jsxs("a", {
                  href: t.href,
                  className:
                    "group relative inline-block py-1 text-foreground/65 hover:text-white transition-colors duration-300",
                  children: [
                    t.label,
                    m.jsx("span", {
                      "aria-hidden": !0,
                      className:
                        "pointer-events-none absolute left-1/2 -bottom-0.5 h-px w-0 -translate-x-1/2 bg-primary transition-all duration-300 ease-out group-hover:w-full",
                      style: { boxShadow: "0 0 8px rgba(239,68,68,0.7)" },
                    }),
                  ],
                }),
              },
              t.href
            )
          ),
        }),
        m.jsx("a", {
          href: "https://app.uniswap.org/swap?chain=mainnet&inputCurrency=NATIVE&outputCurrency=0x12419a0427c2a27a61c1cb4a49f5fad24fd4e671",
          target: "_blank",
          rel: "noopener noreferrer",
          className:
            "bg-gradient-button text-white text-[10px] md:text-xs uppercase tracking-[0.18em] font-medium rounded-xl px-3 py-1.5 md:px-6 md:py-2.5 border border-red-400/40 transition-all duration-300 hover:shadow-[0_0_25px_rgba(239,68,68,0.65)] hover:brightness-110 whitespace-nowrap shrink-0",
          children: "Buy $STARMAN",
        }),
      ],
    }),
  });
}
const Ta = (...t) =>
  t
    .filter((e, n, s) => !!e && e.trim() !== "" && s.indexOf(e) === n)
    .join(" ")
    .trim();
const ch = (t) => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const uh = (t) =>
  t.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, n, s) =>
    s ? s.toUpperCase() : n.toLowerCase()
  );
const Sr = (t) => {
  const e = uh(t);
  return e.charAt(0).toUpperCase() + e.slice(1);
};
var fh = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const dh = (t) => {
  for (const e in t)
    if (e.startsWith("aria-") || e === "role" || e === "title") return !0;
  return !1;
};
const hh = w.forwardRef(
  (
    {
      color: t = "currentColor",
      size: e = 24,
      strokeWidth: n = 2,
      absoluteStrokeWidth: s,
      className: i = "",
      children: o,
      iconNode: r,
      ...a
    },
    l
  ) =>
    w.createElement(
      "svg",
      {
        ref: l,
        ...fh,
        width: e,
        height: e,
        stroke: t,
        strokeWidth: s ? (Number(n) * 24) / Number(e) : n,
        className: Ta("lucide", i),
        ...(!o && !dh(a) && { "aria-hidden": "true" }),
        ...a,
      },
      [
        ...r.map(([c, u]) => w.createElement(c, u)),
        ...(Array.isArray(o) ? o : [o]),
      ]
    )
);
const ct = (t, e) => {
  const n = w.forwardRef(({ className: s, ...i }, o) =>
    w.createElement(hh, {
      ref: o,
      iconNode: e,
      className: Ta(`lucide-${ch(Sr(t))}`, `lucide-${t}`, s),
      ...i,
    })
  );
  return (n.displayName = Sr(t)), n;
};
const ph = [
    [
      "path",
      {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
        key: "169zse",
      },
    ],
  ],
  mh = ct("activity", ph);
const gh = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]],
  yh = ct("check", gh);
const xh = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]],
  vh = ct("chevron-left", xh);
const bh = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]],
  wh = ct("chevron-right", bh);
const Th = [
    [
      "rect",
      {
        width: "14",
        height: "14",
        x: "8",
        y: "8",
        rx: "2",
        ry: "2",
        key: "17jyea",
      },
    ],
    [
      "path",
      {
        d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
        key: "zix9uf",
      },
    ],
  ],
  Sh = ct("copy", Th);
const Ah = [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    [
      "path",
      {
        d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
        key: "a6xqqp",
      },
    ],
  ],
  Sa = ct("external-link", Ah);
const Ph = [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "m21 3-7 7", key: "1l2asr" }],
    ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
    ["path", { d: "M9 21H3v-6", key: "wtvkvv" }],
  ],
  Ch = ct("maximize-2", Ph);
const Eh = [
    ["path", { d: "M16.247 7.761a6 6 0 0 1 0 8.478", key: "1fwjs5" }],
    ["path", { d: "M19.075 4.933a10 10 0 0 1 0 14.134", key: "ehdyv1" }],
    ["path", { d: "M4.925 19.067a10 10 0 0 1 0-14.134", key: "1q22gi" }],
    ["path", { d: "M7.753 16.239a6 6 0 0 1 0-8.478", key: "r2q7qm" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ],
  Mh = ct("radio", Eh);
const Vh = [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3",
      },
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
  ],
  kh = ct("send", Vh);
const jh = [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw",
      },
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }],
  ],
  Dh = ct("volume-2", jh);
const Lh = [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw",
      },
    ],
    ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
    ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }],
  ],
  Rh = ct("volume-x", Lh);
const Nh = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  Ih = ct("x", Nh),
  Bh =
    "https://app.uniswap.org/swap?chain=mainnet&inputCurrency=NATIVE&outputCurrency=0x12419a0427c2a27a61c1cb4a49f5fad24fd4e671";
function Fh() {
  const t = w.useRef(null),
    e = w.useRef(null),
    [n, s] = w.useState(!0),
    { scrollYProgress: i } = sh({
      target: t,
      offset: ["start start", "end start"],
    }),
    o = oe(i, [0, 1], [0, 200]),
    r = oe(i, [0, 1], [0, 150]),
    a = oe(i, [0, 1], [1, 1.15]),
    l = oe(i, [0, 0.8], [1, 0]),
    c = () => {
      const u = e.current;
      if (!u) return;
      const f = !n;
      (u.muted = f), f || u.play().catch(() => {}), s(f);
    };
  return m.jsxs("section", {
    ref: t,
    className:
      "relative min-h-screen flex items-end md:items-center justify-center overflow-hidden",
    children: [
      m.jsxs(F.div, {
        style: { y: r, scale: a },
        className: "absolute inset-0",
        children: [
          m.jsx("div", {
            className: "absolute inset-0 w-full h-full overflow-hidden z-0",
            children: m.jsx("video", {
              ref: e,
              src: "/Starman.mp4",
              autoPlay: !0,
              loop: !0,
              muted: !0,
              playsInline: !0,
              className: "w-full h-full object-cover",
            }),
          }),
          m.jsx("div", { className: "absolute inset-0 bg-black/50" }),
          m.jsx("div", {
            className:
              "absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black",
          }),
        ],
      }),
      m.jsxs(F.div, {
        style: { y: o, opacity: l },
        className:
          "relative z-10 text-center px-6 max-w-3xl pb-20 md:pb-0 md:pt-24",
        children: [
          m.jsx(F.p, {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.5, duration: 1 },
            className:
              "text-primary font-bold tracking-[0.2em] uppercase mb-4 text-[10px] md:text-xs",
            children: "THE ORIGINAL SPACEX ASTRONAUT.",
          }),
          m.jsx(F.h1, {
            initial: { opacity: 0, y: 30 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.7, duration: 1 },
            className:
              "text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tight text-gradient leading-none drop-shadow-[0_2px_30px_rgba(0,0,0,0.8)]",
            children: "STARMAN",
          }),
          m.jsxs(F.div, {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.9, duration: 0.8 },
            className:
              "mt-8 md:mt-10 max-w-xl mx-auto space-y-6 text-lg md:text-xl text-gray-300 leading-relaxed font-light",
            children: [
              m.jsxs("p", {
                children: [
                  "In 2018, ",
                  m.jsx("strong", { children: "SpaceX" }),
                  " sent ",
                  m.jsx("strong", {
                    children: "Elon's cherry-red Tesla Roadster",
                  }),
                  " into the deep unknown.",
                ],
              }),
              m.jsx("p", {
                className: "font-semibold text-white",
                children:
                  "An enduring icon who reminds us that the future isn't impossible.",
              }),
            ],
          }),
          m.jsxs(F.div, {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 1.2, duration: 0.8 },
            className:
              "mt-10 flex flex-col sm:flex-row items-center justify-center gap-4",
            children: [
              m.jsx("a", {
                href: Bh,
                target: "_blank",
                rel: "noopener noreferrer",
                className:
                  "bg-gradient-button text-white uppercase tracking-display text-sm rounded-full px-8 py-4 transition-all duration-300 hover:shadow-[0_0_25px_rgba(239,68,68,0.65)] hover:brightness-110",
                children: "Buy Token",
              }),
              m.jsx("a", {
                href: "#story",
                className:
                  "glass uppercase tracking-display text-sm rounded-full px-8 py-4 hover:bg-white/5 transition-colors",
                children: "Explore Story",
              }),
            ],
          }),
        ],
      }),
      m.jsx(F.div, {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: 1.5, duration: 1 },
        className:
          "absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] tracking-display uppercase text-foreground/50 z-10",
        children: "Scroll",
      }),
      m.jsx("p", {
        className:
          "absolute bottom-10 left-0 right-0 z-10 text-[10px] md:text-xs opacity-40 font-thin text-center mx-auto max-w-2xl px-6 leading-relaxed pointer-events-none",
        children:
          "This site features official broadcast media via YouTube embed for cultural reference and commentary. $STARMAN is a community tribute project and is not affiliated with, sponsored by, or endorsed by SpaceX.",
      }),
      m.jsx("button", {
        type: "button",
        onClick: c,
        "aria-label": n ? "Unmute video" : "Mute video",
        className:
          "absolute bottom-6 right-6 z-20 h-11 w-11 rounded-full bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-black/70 hover:scale-105 transition",
        children: n
          ? m.jsx(Rh, { className: "h-5 w-5" })
          : m.jsx(Dh, { className: "h-5 w-5" }),
      }),
    ],
  });
}
function Oh(t) {
  return Object.prototype.toString.call(t) === "[object Object]";
}
function Ar(t) {
  return Oh(t) || Array.isArray(t);
}
function Uh() {
  return !!(
    typeof window < "u" &&
    window.document &&
    window.document.createElement
  );
}
function Bs(t, e) {
  const n = Object.keys(t),
    s = Object.keys(e);
  if (n.length !== s.length) return !1;
  const i = JSON.stringify(Object.keys(t.breakpoints || {})),
    o = JSON.stringify(Object.keys(e.breakpoints || {}));
  return i !== o
    ? !1
    : n.every((r) => {
        const a = t[r],
          l = e[r];
        return typeof a == "function"
          ? `${a}` == `${l}`
          : !Ar(a) || !Ar(l)
          ? a === l
          : Bs(a, l);
      });
}
function Pr(t) {
  return t
    .concat()
    .sort((e, n) => (e.name > n.name ? 1 : -1))
    .map((e) => e.options);
}
function zh(t, e) {
  if (t.length !== e.length) return !1;
  const n = Pr(t),
    s = Pr(e);
  return n.every((i, o) => {
    const r = s[o];
    return Bs(i, r);
  });
}
function Fs(t) {
  return typeof t == "number";
}
function rs(t) {
  return typeof t == "string";
}
function an(t) {
  return typeof t == "boolean";
}
function Cr(t) {
  return Object.prototype.toString.call(t) === "[object Object]";
}
function O(t) {
  return Math.abs(t);
}
function Os(t) {
  return Math.sign(t);
}
function pe(t, e) {
  return O(t - e);
}
function Wh(t, e) {
  if (t === 0 || e === 0 || O(t) <= O(e)) return 0;
  const n = pe(O(t), O(e));
  return O(n / t);
}
function $h(t) {
  return Math.round(t * 100) / 100;
}
function xe(t) {
  return ve(t).map(Number);
}
function pt(t) {
  return t[Pe(t)];
}
function Pe(t) {
  return Math.max(0, t.length - 1);
}
function Us(t, e) {
  return e === Pe(t);
}
function Er(t, e = 0) {
  return Array.from(Array(t), (n, s) => e + s);
}
function ve(t) {
  return Object.keys(t);
}
function Aa(t, e) {
  return [t, e].reduce(
    (n, s) => (
      ve(s).forEach((i) => {
        const o = n[i],
          r = s[i],
          a = Cr(o) && Cr(r);
        n[i] = a ? Aa(o, r) : r;
      }),
      n
    ),
    {}
  );
}
function os(t, e) {
  return typeof e.MouseEvent < "u" && t instanceof e.MouseEvent;
}
function _h(t, e) {
  const n = { start: s, center: i, end: o };
  function s() {
    return 0;
  }
  function i(l) {
    return o(l) / 2;
  }
  function o(l) {
    return e - l;
  }
  function r(l, c) {
    return rs(t) ? n[t](l) : t(e, l, c);
  }
  return { measure: r };
}
function be() {
  let t = [];
  function e(i, o, r, a = { passive: !0 }) {
    let l;
    if ("addEventListener" in i)
      i.addEventListener(o, r, a), (l = () => i.removeEventListener(o, r, a));
    else {
      const c = i;
      c.addListener(r), (l = () => c.removeListener(r));
    }
    return t.push(l), s;
  }
  function n() {
    t = t.filter((i) => i());
  }
  const s = { add: e, clear: n };
  return s;
}
function Hh(t, e, n, s) {
  const i = be(),
    o = 1e3 / 60;
  let r = null,
    a = 0,
    l = 0;
  function c() {
    i.add(t, "visibilitychange", () => {
      t.hidden && h();
    });
  }
  function u() {
    p(), i.clear();
  }
  function f(x) {
    if (!l) return;
    r || ((r = x), n(), n());
    const g = x - r;
    for (r = x, a += g; a >= o; ) n(), (a -= o);
    const v = a / o;
    s(v), l && (l = e.requestAnimationFrame(f));
  }
  function d() {
    l || (l = e.requestAnimationFrame(f));
  }
  function p() {
    e.cancelAnimationFrame(l), (r = null), (a = 0), (l = 0);
  }
  function h() {
    (r = null), (a = 0);
  }
  return { init: c, destroy: u, start: d, stop: p, update: n, render: s };
}
function Kh(t, e) {
  const n = e === "rtl",
    s = t === "y",
    i = s ? "y" : "x",
    o = s ? "x" : "y",
    r = !s && n ? -1 : 1,
    a = u(),
    l = f();
  function c(h) {
    const { height: y, width: x } = h;
    return s ? y : x;
  }
  function u() {
    return s ? "top" : n ? "right" : "left";
  }
  function f() {
    return s ? "bottom" : n ? "left" : "right";
  }
  function d(h) {
    return h * r;
  }
  return {
    scroll: i,
    cross: o,
    startEdge: a,
    endEdge: l,
    measureSize: c,
    direction: d,
  };
}
function Ot(t = 0, e = 0) {
  const n = O(t - e);
  function s(c) {
    return c < t;
  }
  function i(c) {
    return c > e;
  }
  function o(c) {
    return s(c) || i(c);
  }
  function r(c) {
    return o(c) ? (s(c) ? t : e) : c;
  }
  function a(c) {
    return n ? c - n * Math.ceil((c - e) / n) : c;
  }
  return {
    length: n,
    max: e,
    min: t,
    constrain: r,
    reachedAny: o,
    reachedMax: i,
    reachedMin: s,
    removeOffset: a,
  };
}
function Pa(t, e, n) {
  const { constrain: s } = Ot(0, t),
    i = t + 1;
  let o = r(e);
  function r(d) {
    return n ? O((i + d) % i) : s(d);
  }
  function a() {
    return o;
  }
  function l(d) {
    return (o = r(d)), f;
  }
  function c(d) {
    return u().set(a() + d);
  }
  function u() {
    return Pa(t, a(), n);
  }
  const f = { get: a, set: l, add: c, clone: u };
  return f;
}
function Gh(t, e, n, s, i, o, r, a, l, c, u, f, d, p, h, y, x, g, v) {
  const { cross: b, direction: T } = t,
    C = ["INPUT", "SELECT", "TEXTAREA"],
    E = { passive: !1 },
    A = be(),
    S = be(),
    M = Ot(50, 225).constrain(p.measure(20)),
    P = { mouse: 300, touch: 400 },
    j = { mouse: 500, touch: 600 },
    L = h ? 43 : 25;
  let $ = !1,
    W = 0,
    _ = 0,
    X = !1,
    bt = !1,
    R = !1,
    U = !1;
  function st(k) {
    if (!v) return;
    function I(Q) {
      (an(v) || v(k, Q)) && ee(Q);
    }
    const H = e;
    A.add(H, "dragstart", (Q) => Q.preventDefault(), E)
      .add(H, "touchmove", () => {}, E)
      .add(H, "touchend", () => {})
      .add(H, "touchstart", I)
      .add(H, "mousedown", I)
      .add(H, "touchcancel", J)
      .add(H, "contextmenu", J)
      .add(H, "click", Tt, !0);
  }
  function q() {
    A.clear(), S.clear();
  }
  function Pt() {
    const k = U ? n : e;
    S.add(k, "touchmove", it, E)
      .add(k, "touchend", J)
      .add(k, "mousemove", it, E)
      .add(k, "mouseup", J);
  }
  function Ut(k) {
    const I = k.nodeName || "";
    return C.includes(I);
  }
  function wt() {
    return (h ? j : P)[U ? "mouse" : "touch"];
  }
  function te(k, I) {
    const H = f.add(Os(k) * -1),
      Q = u.byDistance(k, !h).distance;
    return h || O(k) < M
      ? Q
      : x && I
      ? Q * 0.5
      : u.byIndex(H.get(), 0).distance;
  }
  function ee(k) {
    const I = os(k, s);
    (U = I),
      (R = h && I && !k.buttons && $),
      ($ = pe(i.get(), r.get()) >= 2),
      !(I && k.button !== 0) &&
        (Ut(k.target) ||
          ((X = !0),
          o.pointerDown(k),
          c.useFriction(0).useDuration(0),
          i.set(r),
          Pt(),
          (W = o.readPoint(k)),
          (_ = o.readPoint(k, b)),
          d.emit("pointerDown")));
  }
  function it(k) {
    if (!os(k, s) && k.touches.length >= 2) return J(k);
    const H = o.readPoint(k),
      Q = o.readPoint(k, b),
      gt = pe(H, W),
      St = pe(Q, _);
    if (!bt && !U && (!k.cancelable || ((bt = gt > St), !bt))) return J(k);
    const jt = o.pointerMove(k);
    gt > y && (R = !0),
      c.useFriction(0.3).useDuration(0.75),
      a.start(),
      i.add(T(jt)),
      k.preventDefault();
  }
  function J(k) {
    const H = u.byDistance(0, !1).index !== f.get(),
      Q = o.pointerUp(k) * wt(),
      gt = te(T(Q), H),
      St = Wh(Q, gt),
      jt = L - 10 * St,
      Ct = g + St / 50;
    (bt = !1),
      (X = !1),
      S.clear(),
      c.useDuration(jt).useFriction(Ct),
      l.distance(gt, !h),
      (U = !1),
      d.emit("pointerUp");
  }
  function Tt(k) {
    R && (k.stopPropagation(), k.preventDefault(), (R = !1));
  }
  function ot() {
    return X;
  }
  return { init: st, destroy: q, pointerDown: ot };
}
function Xh(t, e) {
  let s, i;
  function o(f) {
    return f.timeStamp;
  }
  function r(f, d) {
    const h = `client${(d || t.scroll) === "x" ? "X" : "Y"}`;
    return (os(f, e) ? f : f.touches[0])[h];
  }
  function a(f) {
    return (s = f), (i = f), r(f);
  }
  function l(f) {
    const d = r(f) - r(i),
      p = o(f) - o(s) > 170;
    return (i = f), p && (s = f), d;
  }
  function c(f) {
    if (!s || !i) return 0;
    const d = r(i) - r(s),
      p = o(f) - o(s),
      h = o(f) - o(i) > 170,
      y = d / p;
    return p && !h && O(y) > 0.1 ? y : 0;
  }
  return { pointerDown: a, pointerMove: l, pointerUp: c, readPoint: r };
}
function Yh() {
  function t(n) {
    const { offsetTop: s, offsetLeft: i, offsetWidth: o, offsetHeight: r } = n;
    return {
      top: s,
      right: i + o,
      bottom: s + r,
      left: i,
      width: o,
      height: r,
    };
  }
  return { measure: t };
}
function qh(t) {
  function e(s) {
    return t * (s / 100);
  }
  return { measure: e };
}
function Zh(t, e, n, s, i, o, r) {
  const a = [t].concat(s);
  let l,
    c,
    u = [],
    f = !1;
  function d(x) {
    return i.measureSize(r.measure(x));
  }
  function p(x) {
    if (!o) return;
    (c = d(t)), (u = s.map(d));
    function g(v) {
      for (const b of v) {
        if (f) return;
        const T = b.target === t,
          C = s.indexOf(b.target),
          E = T ? c : u[C],
          A = d(T ? t : s[C]);
        if (O(A - E) >= 0.5) {
          x.reInit(), e.emit("resize");
          break;
        }
      }
    }
    (l = new ResizeObserver((v) => {
      (an(o) || o(x, v)) && g(v);
    })),
      n.requestAnimationFrame(() => {
        a.forEach((v) => l.observe(v));
      });
  }
  function h() {
    (f = !0), l && l.disconnect();
  }
  return { init: p, destroy: h };
}
function Jh(t, e, n, s, i, o) {
  let r = 0,
    a = 0,
    l = i,
    c = o,
    u = t.get(),
    f = 0;
  function d() {
    const E = s.get() - t.get(),
      A = !l;
    let S = 0;
    return (
      A
        ? ((r = 0), n.set(s), t.set(s), (S = E))
        : (n.set(t), (r += E / l), (r *= c), (u += r), t.add(r), (S = u - f)),
      (a = Os(S)),
      (f = u),
      C
    );
  }
  function p() {
    const E = s.get() - e.get();
    return O(E) < 0.001;
  }
  function h() {
    return l;
  }
  function y() {
    return a;
  }
  function x() {
    return r;
  }
  function g() {
    return b(i);
  }
  function v() {
    return T(o);
  }
  function b(E) {
    return (l = E), C;
  }
  function T(E) {
    return (c = E), C;
  }
  const C = {
    direction: y,
    duration: h,
    velocity: x,
    seek: d,
    settled: p,
    useBaseFriction: v,
    useBaseDuration: g,
    useFriction: T,
    useDuration: b,
  };
  return C;
}
function Qh(t, e, n, s, i) {
  const o = i.measure(10),
    r = i.measure(50),
    a = Ot(0.1, 0.99);
  let l = !1;
  function c() {
    return !(l || !t.reachedAny(n.get()) || !t.reachedAny(e.get()));
  }
  function u(p) {
    if (!c()) return;
    const h = t.reachedMin(e.get()) ? "min" : "max",
      y = O(t[h] - e.get()),
      x = n.get() - e.get(),
      g = a.constrain(y / r);
    n.subtract(x * g),
      !p &&
        O(x) < o &&
        (n.set(t.constrain(n.get())), s.useDuration(25).useBaseFriction());
  }
  function f(p) {
    l = !p;
  }
  return { shouldConstrain: c, constrain: u, toggleActive: f };
}
function tp(t, e, n, s, i) {
  const o = Ot(-e + t, 0),
    r = f(),
    a = u(),
    l = d();
  function c(h, y) {
    return pe(h, y) <= 1;
  }
  function u() {
    const h = r[0],
      y = pt(r),
      x = r.lastIndexOf(h),
      g = r.indexOf(y) + 1;
    return Ot(x, g);
  }
  function f() {
    return n
      .map((h, y) => {
        const { min: x, max: g } = o,
          v = o.constrain(h),
          b = !y,
          T = Us(n, y);
        return b ? g : T || c(x, v) ? x : c(g, v) ? g : v;
      })
      .map((h) => parseFloat(h.toFixed(3)));
  }
  function d() {
    if (e <= t + i) return [o.max];
    if (s === "keepSnaps") return r;
    const { min: h, max: y } = a;
    return r.slice(h, y);
  }
  return { snapsContained: l, scrollContainLimit: a };
}
function ep(t, e, n) {
  const s = e[0],
    i = n ? s - t : pt(e);
  return { limit: Ot(i, s) };
}
function np(t, e, n, s) {
  const o = e.min + 0.1,
    r = e.max + 0.1,
    { reachedMin: a, reachedMax: l } = Ot(o, r);
  function c(d) {
    return d === 1 ? l(n.get()) : d === -1 ? a(n.get()) : !1;
  }
  function u(d) {
    if (!c(d)) return;
    const p = t * (d * -1);
    s.forEach((h) => h.add(p));
  }
  return { loop: u };
}
function sp(t) {
  const { max: e, length: n } = t;
  function s(o) {
    const r = o - e;
    return n ? r / -n : 0;
  }
  return { get: s };
}
function ip(t, e, n, s, i) {
  const { startEdge: o, endEdge: r } = t,
    { groupSlides: a } = i,
    l = f().map(e.measure),
    c = d(),
    u = p();
  function f() {
    return a(s)
      .map((y) => pt(y)[r] - y[0][o])
      .map(O);
  }
  function d() {
    return s.map((y) => n[o] - y[o]).map((y) => -O(y));
  }
  function p() {
    return a(c)
      .map((y) => y[0])
      .map((y, x) => y + l[x]);
  }
  return { snaps: c, snapsAligned: u };
}
function rp(t, e, n, s, i, o) {
  const { groupSlides: r } = i,
    { min: a, max: l } = s,
    c = u();
  function u() {
    const d = r(o),
      p = !t || e === "keepSnaps";
    return n.length === 1
      ? [o]
      : p
      ? d
      : d.slice(a, l).map((h, y, x) => {
          const g = !y,
            v = Us(x, y);
          if (g) {
            const b = pt(x[0]) + 1;
            return Er(b);
          }
          if (v) {
            const b = Pe(o) - pt(x)[0] + 1;
            return Er(b, pt(x)[0]);
          }
          return h;
        });
  }
  return { slideRegistry: c };
}
function op(t, e, n, s, i) {
  const { reachedAny: o, removeOffset: r, constrain: a } = s;
  function l(h) {
    return h.concat().sort((y, x) => O(y) - O(x))[0];
  }
  function c(h) {
    const y = t ? r(h) : a(h),
      x = e
        .map((v, b) => ({ diff: u(v - y, 0), index: b }))
        .sort((v, b) => O(v.diff) - O(b.diff)),
      { index: g } = x[0];
    return { index: g, distance: y };
  }
  function u(h, y) {
    const x = [h, h + n, h - n];
    if (!t) return h;
    if (!y) return l(x);
    const g = x.filter((v) => Os(v) === y);
    return g.length ? l(g) : pt(x) - n;
  }
  function f(h, y) {
    const x = e[h] - i.get(),
      g = u(x, y);
    return { index: h, distance: g };
  }
  function d(h, y) {
    const x = i.get() + h,
      { index: g, distance: v } = c(x),
      b = !t && o(x);
    if (!y || b) return { index: g, distance: h };
    const T = e[g] - v,
      C = h + u(T, 0);
    return { index: g, distance: C };
  }
  return { byDistance: d, byIndex: f, shortcut: u };
}
function ap(t, e, n, s, i, o, r) {
  function a(f) {
    const d = f.distance,
      p = f.index !== e.get();
    o.add(d),
      d && (s.duration() ? t.start() : (t.update(), t.render(1), t.update())),
      p && (n.set(e.get()), e.set(f.index), r.emit("select"));
  }
  function l(f, d) {
    const p = i.byDistance(f, d);
    a(p);
  }
  function c(f, d) {
    const p = e.clone().set(f),
      h = i.byIndex(p.get(), d);
    a(h);
  }
  return { distance: l, index: c };
}
function lp(t, e, n, s, i, o, r, a) {
  const l = { passive: !0, capture: !0 };
  let c = 0;
  function u(p) {
    if (!a) return;
    function h(y) {
      if (new Date().getTime() - c > 10) return;
      r.emit("slideFocusStart"), (t.scrollLeft = 0);
      const v = n.findIndex((b) => b.includes(y));
      Fs(v) && (i.useDuration(0), s.index(v, 0), r.emit("slideFocus"));
    }
    o.add(document, "keydown", f, !1),
      e.forEach((y, x) => {
        o.add(
          y,
          "focus",
          (g) => {
            (an(a) || a(p, g)) && h(x);
          },
          l
        );
      });
  }
  function f(p) {
    p.code === "Tab" && (c = new Date().getTime());
  }
  return { init: u };
}
function ae(t) {
  let e = t;
  function n() {
    return e;
  }
  function s(l) {
    e = r(l);
  }
  function i(l) {
    e += r(l);
  }
  function o(l) {
    e -= r(l);
  }
  function r(l) {
    return Fs(l) ? l : l.get();
  }
  return { get: n, set: s, add: i, subtract: o };
}
function Ca(t, e) {
  const n = t.scroll === "x" ? r : a,
    s = e.style;
  let i = null,
    o = !1;
  function r(d) {
    return `translate3d(${d}px,0px,0px)`;
  }
  function a(d) {
    return `translate3d(0px,${d}px,0px)`;
  }
  function l(d) {
    if (o) return;
    const p = $h(t.direction(d));
    p !== i && ((s.transform = n(p)), (i = p));
  }
  function c(d) {
    o = !d;
  }
  function u() {
    o ||
      ((s.transform = ""),
      e.getAttribute("style") || e.removeAttribute("style"));
  }
  return { clear: u, to: l, toggleActive: c };
}
function cp(t, e, n, s, i, o, r, a, l) {
  const u = xe(i),
    f = xe(i).reverse(),
    d = g().concat(v());
  function p(A, S) {
    return A.reduce((M, P) => M - i[P], S);
  }
  function h(A, S) {
    return A.reduce((M, P) => (p(M, S) > 0 ? M.concat([P]) : M), []);
  }
  function y(A) {
    return o.map((S, M) => ({
      start: S - s[M] + 0.5 + A,
      end: S + e - 0.5 + A,
    }));
  }
  function x(A, S, M) {
    const P = y(S);
    return A.map((j) => {
      const L = M ? 0 : -n,
        $ = M ? n : 0,
        W = M ? "end" : "start",
        _ = P[j][W];
      return {
        index: j,
        loopPoint: _,
        slideLocation: ae(-1),
        translate: Ca(t, l[j]),
        target: () => (a.get() > _ ? L : $),
      };
    });
  }
  function g() {
    const A = r[0],
      S = h(f, A);
    return x(S, n, !1);
  }
  function v() {
    const A = e - r[0] - 1,
      S = h(u, A);
    return x(S, -n, !0);
  }
  function b() {
    return d.every(({ index: A }) => {
      const S = u.filter((M) => M !== A);
      return p(S, e) <= 0.1;
    });
  }
  function T() {
    d.forEach((A) => {
      const { target: S, translate: M, slideLocation: P } = A,
        j = S();
      j !== P.get() && (M.to(j), P.set(j));
    });
  }
  function C() {
    d.forEach((A) => A.translate.clear());
  }
  return { canLoop: b, clear: C, loop: T, loopPoints: d };
}
function up(t, e, n) {
  let s,
    i = !1;
  function o(l) {
    if (!n) return;
    function c(u) {
      for (const f of u)
        if (f.type === "childList") {
          l.reInit(), e.emit("slidesChanged");
          break;
        }
    }
    (s = new MutationObserver((u) => {
      i || ((an(n) || n(l, u)) && c(u));
    })),
      s.observe(t, { childList: !0 });
  }
  function r() {
    s && s.disconnect(), (i = !0);
  }
  return { init: o, destroy: r };
}
function fp(t, e, n, s) {
  const i = {};
  let o = null,
    r = null,
    a,
    l = !1;
  function c() {
    (a = new IntersectionObserver(
      (h) => {
        l ||
          (h.forEach((y) => {
            const x = e.indexOf(y.target);
            i[x] = y;
          }),
          (o = null),
          (r = null),
          n.emit("slidesInView"));
      },
      { root: t.parentElement, threshold: s }
    )),
      e.forEach((h) => a.observe(h));
  }
  function u() {
    a && a.disconnect(), (l = !0);
  }
  function f(h) {
    return ve(i).reduce((y, x) => {
      const g = parseInt(x),
        { isIntersecting: v } = i[g];
      return ((h && v) || (!h && !v)) && y.push(g), y;
    }, []);
  }
  function d(h = !0) {
    if (h && o) return o;
    if (!h && r) return r;
    const y = f(h);
    return h && (o = y), h || (r = y), y;
  }
  return { init: c, destroy: u, get: d };
}
function dp(t, e, n, s, i, o) {
  const { measureSize: r, startEdge: a, endEdge: l } = t,
    c = n[0] && i,
    u = h(),
    f = y(),
    d = n.map(r),
    p = x();
  function h() {
    if (!c) return 0;
    const v = n[0];
    return O(e[a] - v[a]);
  }
  function y() {
    if (!c) return 0;
    const v = o.getComputedStyle(pt(s));
    return parseFloat(v.getPropertyValue(`margin-${l}`));
  }
  function x() {
    return n
      .map((v, b, T) => {
        const C = !b,
          E = Us(T, b);
        return C ? d[b] + u : E ? d[b] + f : T[b + 1][a] - v[a];
      })
      .map(O);
  }
  return { slideSizes: d, slideSizesWithGaps: p, startGap: u, endGap: f };
}
function hp(t, e, n, s, i, o, r, a, l) {
  const { startEdge: c, endEdge: u, direction: f } = t,
    d = Fs(n);
  function p(g, v) {
    return xe(g)
      .filter((b) => b % v === 0)
      .map((b) => g.slice(b, b + v));
  }
  function h(g) {
    return g.length
      ? xe(g)
          .reduce((v, b, T) => {
            const C = pt(v) || 0,
              E = C === 0,
              A = b === Pe(g),
              S = i[c] - o[C][c],
              M = i[c] - o[b][u],
              P = !s && E ? f(r) : 0,
              j = !s && A ? f(a) : 0,
              L = O(M - j - (S + P));
            return T && L > e + l && v.push(b), A && v.push(g.length), v;
          }, [])
          .map((v, b, T) => {
            const C = Math.max(T[b - 1] || 0);
            return g.slice(C, v);
          })
      : [];
  }
  function y(g) {
    return d ? p(g, n) : h(g);
  }
  return { groupSlides: y };
}
function pp(t, e, n, s, i, o, r) {
  const {
      align: a,
      axis: l,
      direction: c,
      startIndex: u,
      loop: f,
      duration: d,
      dragFree: p,
      dragThreshold: h,
      inViewThreshold: y,
      slidesToScroll: x,
      skipSnaps: g,
      containScroll: v,
      watchResize: b,
      watchSlides: T,
      watchDrag: C,
      watchFocus: E,
    } = o,
    A = 2,
    S = Yh(),
    M = S.measure(e),
    P = n.map(S.measure),
    j = Kh(l, c),
    L = j.measureSize(M),
    $ = qh(L),
    W = _h(a, L),
    _ = !f && !!v,
    X = f || !!v,
    {
      slideSizes: bt,
      slideSizesWithGaps: R,
      startGap: U,
      endGap: st,
    } = dp(j, M, P, n, X, i),
    q = hp(j, L, x, f, M, P, U, st, A),
    { snaps: Pt, snapsAligned: Ut } = ip(j, W, M, P, q),
    wt = -pt(Pt) + pt(R),
    { snapsContained: te, scrollContainLimit: ee } = tp(L, wt, Ut, v, A),
    it = _ ? te : Ut,
    { limit: J } = ep(wt, it, f),
    Tt = Pa(Pe(it), u, f),
    ot = Tt.clone(),
    B = xe(n),
    k = ({
      dragHandler: zt,
      scrollBody: fn,
      scrollBounds: dn,
      options: { loop: Ce },
    }) => {
      Ce || dn.constrain(zt.pointerDown()), fn.seek();
    },
    I = (
      {
        scrollBody: zt,
        translate: fn,
        location: dn,
        offsetLocation: Ce,
        previousLocation: Va,
        scrollLooper: ka,
        slideLooper: ja,
        dragHandler: Da,
        animation: La,
        eventHandler: Hs,
        scrollBounds: Ra,
        options: { loop: Ks },
      },
      Gs
    ) => {
      const Xs = zt.settled(),
        Na = !Ra.shouldConstrain(),
        Ys = Ks ? Xs : Xs && Na,
        qs = Ys && !Da.pointerDown();
      qs && La.stop();
      const Ia = dn.get() * Gs + Va.get() * (1 - Gs);
      Ce.set(Ia),
        Ks && (ka.loop(zt.direction()), ja.loop()),
        fn.to(Ce.get()),
        qs && Hs.emit("settle"),
        Ys || Hs.emit("scroll");
    },
    H = Hh(
      s,
      i,
      () => k(un),
      (zt) => I(un, zt)
    ),
    Q = 0.68,
    gt = it[Tt.get()],
    St = ae(gt),
    jt = ae(gt),
    Ct = ae(gt),
    Dt = ae(gt),
    ne = Jh(St, Ct, jt, Dt, d, Q),
    ln = op(f, it, wt, J, Dt),
    cn = ap(H, Tt, ot, ne, ln, Dt, r),
    Ws = sp(J),
    $s = be(),
    Ea = fp(e, n, r, y),
    { slideRegistry: _s } = rp(_, v, it, ee, q, B),
    Ma = lp(t, n, _s, cn, ne, $s, r, E),
    un = {
      ownerDocument: s,
      ownerWindow: i,
      eventHandler: r,
      containerRect: M,
      slideRects: P,
      animation: H,
      axis: j,
      dragHandler: Gh(
        j,
        t,
        s,
        i,
        Dt,
        Xh(j, i),
        St,
        H,
        cn,
        ne,
        ln,
        Tt,
        r,
        $,
        p,
        h,
        g,
        Q,
        C
      ),
      eventStore: $s,
      percentOfView: $,
      index: Tt,
      indexPrevious: ot,
      limit: J,
      location: St,
      offsetLocation: Ct,
      previousLocation: jt,
      options: o,
      resizeHandler: Zh(e, r, i, n, j, b, S),
      scrollBody: ne,
      scrollBounds: Qh(J, Ct, Dt, ne, $),
      scrollLooper: np(wt, J, Ct, [St, Ct, jt, Dt]),
      scrollProgress: Ws,
      scrollSnapList: it.map(Ws.get),
      scrollSnaps: it,
      scrollTarget: ln,
      scrollTo: cn,
      slideLooper: cp(j, L, wt, bt, R, Pt, it, Ct, n),
      slideFocus: Ma,
      slidesHandler: up(e, r, T),
      slidesInView: Ea,
      slideIndexes: B,
      slideRegistry: _s,
      slidesToScroll: q,
      target: Dt,
      translate: Ca(j, e),
    };
  return un;
}
function mp() {
  let t = {},
    e;
  function n(c) {
    e = c;
  }
  function s(c) {
    return t[c] || [];
  }
  function i(c) {
    return s(c).forEach((u) => u(e, c)), l;
  }
  function o(c, u) {
    return (t[c] = s(c).concat([u])), l;
  }
  function r(c, u) {
    return (t[c] = s(c).filter((f) => f !== u)), l;
  }
  function a() {
    t = {};
  }
  const l = { init: n, emit: i, off: r, on: o, clear: a };
  return l;
}
const gp = {
  align: "center",
  axis: "x",
  container: null,
  slides: null,
  containScroll: "trimSnaps",
  direction: "ltr",
  slidesToScroll: 1,
  inViewThreshold: 0,
  breakpoints: {},
  dragFree: !1,
  dragThreshold: 10,
  loop: !1,
  skipSnaps: !1,
  duration: 25,
  startIndex: 0,
  active: !0,
  watchDrag: !0,
  watchResize: !0,
  watchSlides: !0,
  watchFocus: !0,
};
function yp(t) {
  function e(o, r) {
    return Aa(o, r || {});
  }
  function n(o) {
    const r = o.breakpoints || {},
      a = ve(r)
        .filter((l) => t.matchMedia(l).matches)
        .map((l) => r[l])
        .reduce((l, c) => e(l, c), {});
    return e(o, a);
  }
  function s(o) {
    return o
      .map((r) => ve(r.breakpoints || {}))
      .reduce((r, a) => r.concat(a), [])
      .map(t.matchMedia);
  }
  return { mergeOptions: e, optionsAtMedia: n, optionsMediaQueries: s };
}
function xp(t) {
  let e = [];
  function n(o, r) {
    return (
      (e = r.filter(({ options: a }) => t.optionsAtMedia(a).active !== !1)),
      e.forEach((a) => a.init(o, t)),
      r.reduce((a, l) => Object.assign(a, { [l.name]: l }), {})
    );
  }
  function s() {
    e = e.filter((o) => o.destroy());
  }
  return { init: n, destroy: s };
}
function Je(t, e, n) {
  const s = t.ownerDocument,
    i = s.defaultView,
    o = yp(i),
    r = xp(o),
    a = be(),
    l = mp(),
    { mergeOptions: c, optionsAtMedia: u, optionsMediaQueries: f } = o,
    { on: d, off: p, emit: h } = l,
    y = j;
  let x = !1,
    g,
    v = c(gp, Je.globalOptions),
    b = c(v),
    T = [],
    C,
    E,
    A;
  function S() {
    const { container: B, slides: k } = b;
    E = (rs(B) ? t.querySelector(B) : B) || t.children[0];
    const H = rs(k) ? E.querySelectorAll(k) : k;
    A = [].slice.call(H || E.children);
  }
  function M(B) {
    const k = pp(t, E, A, s, i, B, l);
    if (B.loop && !k.slideLooper.canLoop()) {
      const I = Object.assign({}, B, { loop: !1 });
      return M(I);
    }
    return k;
  }
  function P(B, k) {
    x ||
      ((v = c(v, B)),
      (b = u(v)),
      (T = k || T),
      S(),
      (g = M(b)),
      f([v, ...T.map(({ options: I }) => I)]).forEach((I) =>
        a.add(I, "change", j)
      ),
      b.active &&
        (g.translate.to(g.location.get()),
        g.animation.init(),
        g.slidesInView.init(),
        g.slideFocus.init(ot),
        g.eventHandler.init(ot),
        g.resizeHandler.init(ot),
        g.slidesHandler.init(ot),
        g.options.loop && g.slideLooper.loop(),
        E.offsetParent && A.length && g.dragHandler.init(ot),
        (C = r.init(ot, T))));
  }
  function j(B, k) {
    const I = q();
    L(), P(c({ startIndex: I }, B), k), l.emit("reInit");
  }
  function L() {
    g.dragHandler.destroy(),
      g.eventStore.clear(),
      g.translate.clear(),
      g.slideLooper.clear(),
      g.resizeHandler.destroy(),
      g.slidesHandler.destroy(),
      g.slidesInView.destroy(),
      g.animation.destroy(),
      r.destroy(),
      a.clear();
  }
  function $() {
    x || ((x = !0), a.clear(), L(), l.emit("destroy"), l.clear());
  }
  function W(B, k, I) {
    !b.active ||
      x ||
      (g.scrollBody.useBaseFriction().useDuration(k === !0 ? 0 : b.duration),
      g.scrollTo.index(B, I || 0));
  }
  function _(B) {
    const k = g.index.add(1).get();
    W(k, B, -1);
  }
  function X(B) {
    const k = g.index.add(-1).get();
    W(k, B, 1);
  }
  function bt() {
    return g.index.add(1).get() !== q();
  }
  function R() {
    return g.index.add(-1).get() !== q();
  }
  function U() {
    return g.scrollSnapList;
  }
  function st() {
    return g.scrollProgress.get(g.offsetLocation.get());
  }
  function q() {
    return g.index.get();
  }
  function Pt() {
    return g.indexPrevious.get();
  }
  function Ut() {
    return g.slidesInView.get();
  }
  function wt() {
    return g.slidesInView.get(!1);
  }
  function te() {
    return C;
  }
  function ee() {
    return g;
  }
  function it() {
    return t;
  }
  function J() {
    return E;
  }
  function Tt() {
    return A;
  }
  const ot = {
    canScrollNext: bt,
    canScrollPrev: R,
    containerNode: J,
    internalEngine: ee,
    destroy: $,
    off: p,
    on: d,
    emit: h,
    plugins: te,
    previousScrollSnap: Pt,
    reInit: y,
    rootNode: it,
    scrollNext: _,
    scrollPrev: X,
    scrollProgress: st,
    scrollSnapList: U,
    scrollTo: W,
    selectedScrollSnap: q,
    slideNodes: Tt,
    slidesInView: Ut,
    slidesNotInView: wt,
  };
  return P(e, n), setTimeout(() => l.emit("init"), 0), ot;
}
Je.globalOptions = void 0;
function zs(t = {}, e = []) {
  const n = w.useRef(t),
    s = w.useRef(e),
    [i, o] = w.useState(),
    [r, a] = w.useState(),
    l = w.useCallback(() => {
      i && i.reInit(n.current, s.current);
    }, [i]);
  return (
    w.useEffect(() => {
      Bs(n.current, t) || ((n.current = t), l());
    }, [t, l]),
    w.useEffect(() => {
      zh(s.current, e) || ((s.current = e), l());
    }, [e, l]),
    w.useEffect(() => {
      if (Uh() && r) {
        Je.globalOptions = zs.globalOptions;
        const c = Je(r, n.current, s.current);
        return o(c), () => c.destroy();
      } else o(void 0);
    }, [r, o]),
    [a, i]
  );
}
zs.globalOptions = void 0;
const vp = "/assets/gallery-1-Ep2_3yg6.jpg",
  bp = "/assets/gallery-2-CZAAb6OZ.jpg",
  wp = "/assets/gallery-3-Dyb8D_Ke.jpg",
  Tp = "/assets/gallery-4-CaY5jbl3.jpg",
  Sp = "/assets/gallery-6-BxPIAGSz.jpg",
  Mr = [
    { src: vp, alt: "Falcon Heavy lifting off from Kennedy Space Center" },
    { src: bp, alt: "Starman cockpit view with Earth in the distance" },
    { src: wp, alt: "Starman driving the Tesla Roadster above Earth" },
    { src: Tp, alt: "Starman and Earth from behind the Roadster" },
    { src: Sp, alt: "Made on Earth by humans — circuit board detail" },
  ];
function Ap() {
  const [t, e] = zs({ loop: !0, align: "center" }),
    [n, s] = w.useState(0),
    i = w.useCallback((a) => e?.scrollTo(a), [e]),
    o = w.useCallback(() => e?.scrollPrev(), [e]),
    r = w.useCallback(() => e?.scrollNext(), [e]);
  return (
    w.useEffect(() => {
      if (!e) return;
      const a = () => s(e.selectedScrollSnap());
      return (
        e.on("select", a),
        a(),
        () => {
          e.off("select", a);
        }
      );
    }, [e]),
    m.jsx("section", {
      className: "relative py-20 px-6",
      children: m.jsx("div", {
        className: "mx-auto max-w-5xl",
        children: m.jsxs(F.div, {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, margin: "-100px" },
          transition: { duration: 0.9, ease: "easeOut" },
          className: "relative group",
          children: [
            m.jsxs("div", {
              className:
                "relative overflow-hidden rounded-2xl border border-white/10 glass",
              style: {
                boxShadow:
                  "0 0 50px rgba(239,68,68,0.15), 0 0 90px rgba(239,68,68,0.12)",
              },
              children: [
                m.jsx("div", {
                  ref: t,
                  className: "overflow-hidden",
                  children: m.jsx("div", {
                    className: "flex",
                    children: Mr.map((a, l) =>
                      m.jsxs(
                        "div",
                        {
                          className:
                            "relative min-w-0 flex-[0_0_100%] aspect-video",
                          children: [
                            m.jsx("img", {
                              src: a.src,
                              alt: a.alt,
                              loading: "lazy",
                              className: "w-full h-full object-cover",
                            }),
                            m.jsx("div", {
                              className:
                                "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent",
                            }),
                          ],
                        },
                        l
                      )
                    ),
                  }),
                }),
                m.jsx("button", {
                  type: "button",
                  "aria-label": "Previous slide",
                  onClick: o,
                  className:
                    "absolute left-3 md:left-5 top-1/2 -translate-y-1/2 h-10 w-10 md:h-12 md:w-12 rounded-full glass border border-white/15 flex items-center justify-center text-foreground/90 hover:bg-white/10 transition opacity-0 group-hover:opacity-100 focus:opacity-100",
                  children: m.jsx(vh, { className: "h-5 w-5" }),
                }),
                m.jsx("button", {
                  type: "button",
                  "aria-label": "Next slide",
                  onClick: r,
                  className:
                    "absolute right-3 md:right-5 top-1/2 -translate-y-1/2 h-10 w-10 md:h-12 md:w-12 rounded-full glass border border-white/15 flex items-center justify-center text-foreground/90 hover:bg-white/10 transition opacity-0 group-hover:opacity-100 focus:opacity-100",
                  children: m.jsx(wh, { className: "h-5 w-5" }),
                }),
              ],
            }),
            m.jsx("div", {
              className: "mt-6 flex items-center justify-center gap-2",
              children: Mr.map((a, l) =>
                m.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": `Go to slide ${l + 1}`,
                    onClick: () => i(l),
                    className: `h-1.5 rounded-full transition-all duration-300 ${
                      n === l
                        ? "w-8 bg-primary"
                        : "w-2 bg-white/30 hover:bg-white/50"
                    }`,
                  },
                  l
                )
              ),
            }),
          ],
        }),
      }),
    })
  );
}
function Pp() {
  return m.jsx("section", {
    id: "story",
    className: "relative py-32 px-6",
    children: m.jsxs("div", {
      className: "mx-auto max-w-4xl",
      children: [
        m.jsxs(F.div, {
          initial: { opacity: 0, y: 40 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, margin: "-100px" },
          transition: { duration: 0.9, ease: "easeOut" },
          children: [
            m.jsx("h2", {
              className:
                "text-4xl md:text-6xl font-bold uppercase text-gradient leading-tight",
              children: "The Starman Story",
            }),
            m.jsxs("div", {
              className:
                "mt-8 space-y-5 text-lg md:text-xl text-foreground/80 leading-relaxed",
              children: [
                m.jsxs("p", {
                  children: [
                    "In ",
                    m.jsx("strong", {
                      className: "text-foreground font-semibold",
                      children: "2018",
                    }),
                    ", SpaceX launched Falcon Heavy carrying an unexpected payload: Elon Musk's personal Tesla Roadster. Strapped inside the driver's seat was ",
                    m.jsx("strong", {
                      className: "text-foreground font-semibold",
                      children: "STARMAN",
                    }),
                    ".",
                  ],
                }),
                m.jsxs("p", {
                  children: [
                    "The dashboard displayed ",
                    m.jsx("strong", {
                      className: "text-foreground font-semibold",
                      children: `"DON'T PANIC!"`,
                    }),
                    " while a circuit board in the trunk bore the words: ",
                    m.jsx("em", {
                      className: "italic text-foreground/90",
                      children: '"Made on Earth by humans."',
                    }),
                  ],
                }),
                m.jsxs("p", {
                  children: [
                    "Escaping Earth's gravity, ",
                    m.jsx("strong", {
                      className: "text-foreground font-semibold",
                      children: "STARMAN",
                    }),
                    " drifted into deep space — proving exploration was no longer just engineering, but ",
                    m.jsx("strong", {
                      className: "text-foreground font-semibold",
                      children: "storytelling on a global scale",
                    }),
                    ". That single image of an astronaut in a red car became an instant ",
                    m.jsx("strong", {
                      className: "text-foreground font-semibold",
                      children: "mythology",
                    }),
                    " that changed how we see space forever.",
                  ],
                }),
                m.jsxs("p", {
                  children: [
                    "Today, ",
                    m.jsx("strong", {
                      className: "text-foreground font-semibold",
                      children: "STARMAN",
                    }),
                    " is still out there orbiting the Sun, with ",
                    m.jsx("strong", {
                      className: "text-foreground font-semibold",
                      children: "4.1B+ miles travelled",
                    }),
                    ". He remains an active symbol of the future, officially featured in the ",
                    m.jsx("strong", {
                      className: "text-foreground font-semibold",
                      children: "SpaceX IPO SEC filing prospectus",
                    }),
                    ".",
                  ],
                }),
                m.jsx("p", {
                  children: "He goes where no man has gone before.",
                }),
                m.jsx("p", {
                  children: m.jsx("strong", {
                    className: "text-foreground font-semibold",
                    children: "A mission, and a story, that will live forever.",
                  }),
                }),
                m.jsx("p", {
                  children: m.jsx("strong", {
                    className: "text-foreground font-semibold",
                    children: "Eternal lore. On an infinite timeline.",
                  }),
                }),
              ],
            }),
          ],
        }),
        m.jsx("div", { className: "mt-16", children: m.jsx(Ap, {}) }),
      ],
    }),
  });
}
const kn = "https://www.trackstarman.com/";
function Cp() {
  const [t, e] = w.useState(0),
    [n, s] = w.useState(null),
    [i, o] = w.useState(!1);
  return (
    w.useEffect(() => {
      const r = () => {
        e((l) => l + 1),
          s(new Date().toUTCString().split(" ")[4] ?? "--:--:--");
      };
      r();
      const a = setInterval(r, 1e3);
      return () => clearInterval(a);
    }, []),
    w.useEffect(() => {
      if (!i) return;
      const r = (l) => {
        l.key === "Escape" && o(!1);
      };
      window.addEventListener("keydown", r);
      const a = document.body.style.overflow;
      return (
        (document.body.style.overflow = "hidden"),
        () => {
          window.removeEventListener("keydown", r),
            (document.body.style.overflow = a);
        }
      );
    }, [i]),
    m.jsxs("section", {
      id: "track-starman",
      className: "relative py-32 px-6",
      children: [
        m.jsxs("div", {
          className: "mx-auto max-w-5xl text-center",
          children: [
            m.jsx(F.h2, {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: !0 },
              transition: { duration: 0.8, delay: 0.1 },
              className:
                "mt-4 text-4xl md:text-6xl font-bold uppercase text-gradient leading-tight",
              children: "Track Starman",
            }),
            m.jsx(F.p, {
              initial: { opacity: 0 },
              whileInView: { opacity: 1 },
              viewport: { once: !0 },
              transition: { duration: 0.8, delay: 0.2 },
              className:
                "mt-4 text-sm md:text-base text-foreground/60 max-w-xl mx-auto",
              children:
                "Live telemetry feed from deep space — track STARMAN in real time.",
            }),
            m.jsx(F.div, {
              initial: { opacity: 0, y: 40 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: !0, margin: "-80px" },
              transition: { duration: 0.9, delay: 0.2 },
              className: "relative mt-12",
              children: m.jsxs("div", {
                className: "glass rounded-3xl p-4 md:p-6",
                style: {
                  boxShadow:
                    "0 0 50px rgba(239, 68, 68, 0.2), 0 0 90px rgba(239, 68, 68, 0.15)",
                },
                children: [
                  m.jsxs("div", {
                    className:
                      "flex flex-col sm:flex-row items-center justify-between gap-3 px-2 pb-4 text-[10px] uppercase tracking-display text-foreground/70",
                    children: [
                      m.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [
                          m.jsxs("span", {
                            className: "relative flex h-2 w-2",
                            children: [
                              m.jsx("span", {
                                className:
                                  "absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75",
                              }),
                              m.jsx("span", {
                                className:
                                  "relative inline-flex h-2 w-2 rounded-full bg-red-500",
                              }),
                            ],
                          }),
                          m.jsx("span", {
                            className: "text-red-400",
                            children: "Live Transmission",
                          }),
                        ],
                      }),
                      m.jsxs("div", {
                        className: "flex items-center gap-4 font-mono",
                        children: [
                          m.jsxs("span", {
                            className: "flex items-center gap-1.5",
                            children: [
                              m.jsx(Mh, { className: "h-3 w-3" }),
                              " Signal Lock",
                            ],
                          }),
                          m.jsxs("span", {
                            className: "flex items-center gap-1.5",
                            children: [
                              m.jsx(mh, { className: "h-3 w-3" }),
                              " ",
                              n ?? "--:--:--",
                              " UTC",
                            ],
                          }),
                          m.jsxs("button", {
                            type: "button",
                            onClick: () => o(!0),
                            className:
                              "inline-flex items-center gap-1.5 rounded-full glass border border-white/10 px-3 py-1.5 text-[10px] uppercase tracking-display text-foreground/80 transition-all duration-300 hover:border-red-400/60 hover:text-white hover:shadow-[0_0_18px_rgba(239,68,68,0.45)]",
                            "aria-label": "Open fullscreen radar",
                            children: [
                              m.jsx(Ch, { className: "h-3 w-3" }),
                              m.jsx("span", {
                                className: "hidden sm:inline",
                                children: "Fullscreen Radar",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  m.jsxs("div", {
                    className:
                      "relative rounded-2xl overflow-hidden border border-white/10 bg-black/60",
                    children: [
                      m.jsx("iframe", {
                        src: kn,
                        title: "Track Starman live telemetry",
                        className:
                          "relative z-10 w-full min-h-[500px] md:min-h-[600px] border-0",
                        loading: "lazy",
                        referrerPolicy: "no-referrer",
                      }),
                      m.jsxs("div", {
                        className:
                          "absolute inset-0 z-0 flex flex-col items-center justify-center text-center px-6 py-12",
                        children: [
                          m.jsx("div", {
                            className:
                              "absolute inset-0 opacity-30 pointer-events-none",
                            style: {
                              backgroundImage:
                                "radial-gradient(circle at 50% 50%, rgba(239,68,68,0.25), transparent 60%), repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 40px), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 40px)",
                            },
                          }),
                          m.jsxs("div", {
                            className: "relative",
                            children: [
                              m.jsxs("div", {
                                className: "relative mx-auto h-24 w-24 mb-6",
                                children: [
                                  m.jsx("span", {
                                    className:
                                      "absolute inset-0 rounded-full border border-red-500/40",
                                  }),
                                  m.jsx("span", {
                                    className:
                                      "absolute inset-2 rounded-full border border-red-500/30",
                                  }),
                                  m.jsx("span", {
                                    className:
                                      "absolute inset-4 rounded-full border border-red-500/20",
                                  }),
                                  m.jsx("span", {
                                    className:
                                      "absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.9)] animate-pulse",
                                  }),
                                ],
                              }),
                              m.jsx("p", {
                                className:
                                  "text-[10px] uppercase tracking-display text-red-400 mb-2",
                                children: "Live Transmission Link",
                              }),
                              m.jsx("h3", {
                                className:
                                  "font-display text-2xl md:text-3xl uppercase text-gradient mb-3",
                                children: "Telemetry Feed Active",
                              }),
                              m.jsxs("p", {
                                className:
                                  "text-sm text-foreground/70 max-w-md mx-auto mb-6 font-mono",
                                children: [
                                  "Orbit: Heliocentric · Object: 2018-017A · Tick ",
                                  t,
                                ],
                              }),
                              m.jsxs("a", {
                                href: kn,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className:
                                  "inline-flex items-center justify-center gap-2 bg-gradient-button text-white uppercase tracking-display text-sm rounded-full px-7 py-3 transition-all duration-300 hover:shadow-[0_0_25px_rgba(239,68,68,0.65)] hover:brightness-110 leading-none",
                                style: {
                                  boxShadow: "0 0 40px rgba(239, 68, 68, 0.35)",
                                },
                                children: [
                                  m.jsx("span", {
                                    className: "leading-none",
                                    children: "Launch Live Telemetry Radar",
                                  }),
                                  m.jsx(Sa, { className: "h-4 w-4 shrink-0" }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
        m.jsx(Ef, {
          children:
            i &&
            m.jsxs(F.div, {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              exit: { opacity: 0 },
              transition: { duration: 0.25 },
              className: "fixed inset-0 z-50 bg-black/95 backdrop-blur-md",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "Fullscreen radar",
              children: [
                m.jsxs("button", {
                  type: "button",
                  onClick: () => o(!1),
                  className:
                    "absolute top-4 right-4 z-10 inline-flex items-center gap-2 rounded-full glass border border-white/15 px-4 py-2 text-[11px] uppercase tracking-display text-white transition-all duration-300 hover:border-red-400/60 hover:shadow-[0_0_22px_rgba(239,68,68,0.55)] hover:brightness-110",
                  "aria-label": "Exit fullscreen radar",
                  children: [
                    m.jsx("span", { children: "Exit Radar" }),
                    m.jsx(Ih, { className: "h-4 w-4" }),
                  ],
                }),
                m.jsx("iframe", {
                  src: kn,
                  title: "Track Starman fullscreen telemetry",
                  className: "w-full h-full border-0",
                  referrerPolicy: "no-referrer",
                }),
              ],
            }),
        }),
      ],
    })
  );
}
const Vr = "0x12419a0427c2a27a61c1cb4a49f5fad24fd4e671",
  Ep =
    "https://app.uniswap.org/swap?chain=mainnet&inputCurrency=NATIVE&outputCurrency=0x12419a0427c2a27a61c1cb4a49f5fad24fd4e671";
function Mp() {
  const [t, e] = w.useState(!1),
    n = async () => {
      try {
        await navigator.clipboard.writeText(Vr),
          e(!0),
          setTimeout(() => e(!1), 2e3);
      } catch {}
    };
  return m.jsx("section", {
    id: "token",
    className: "relative py-32 px-6",
    children: m.jsxs("div", {
      className: "mx-auto max-w-4xl text-center",
      children: [
        m.jsx(F.h2, {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0 },
          transition: { duration: 0.8, delay: 0.1 },
          className:
            "mt-4 text-4xl md:text-6xl font-bold uppercase text-gradient leading-tight",
          children: "The Token",
        }),
        m.jsxs(F.div, {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: { once: !0 },
          transition: { duration: 0.8, delay: 0.2 },
          className:
            "mt-8 max-w-2xl mx-auto space-y-5 text-foreground/80 leading-relaxed text-left",
          children: [
            m.jsxs("p", {
              className: "text-lg md:text-xl",
              children: [
                "Launched nearly three years ago,",
                " ",
                m.jsx("strong", {
                  className: "text-foreground font-semibold",
                  children: "$STARMAN",
                }),
                " ",
                "survived the quiet of deep space. But on",
                " ",
                m.jsx("strong", {
                  className: "text-foreground font-semibold",
                  children: "May 22nd",
                }),
                ", everything changed.",
              ],
            }),
            m.jsxs("p", {
              className: "text-lg",
              children: [
                "Through a massive",
                " ",
                m.jsx("strong", {
                  className: "text-foreground font-semibold",
                  children: "Community Take Over (CTO)",
                }),
                ", the hands that built the culture took the wheel.",
                " ",
                m.jsx("strong", {
                  className: "text-foreground font-semibold",
                  children: "$STARMAN",
                }),
                " ",
                "was officially reclaimed by the internet — giving this legend the absolute power, scale, and importance it was always destined to have.",
              ],
            }),
          ],
        }),
        m.jsx(F.div, {
          initial: { opacity: 0, y: 40 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, margin: "-80px" },
          transition: { duration: 0.9, delay: 0.2 },
          className: "relative mt-12",
          children: m.jsxs("div", {
            className: "glass rounded-3xl p-8 md:p-10",
            style: {
              boxShadow:
                "0 0 50px rgba(239, 68, 68, 0.2), 0 0 90px rgba(239, 68, 68, 0.15)",
            },
            children: [
              m.jsx("p", {
                className:
                  "text-[10px] uppercase tracking-display text-muted-foreground mb-3",
                children: "Contract Address",
              }),
              m.jsxs("div", {
                className:
                  "flex flex-col md:flex-row items-stretch md:items-center gap-3",
                children: [
                  m.jsx("code", {
                    className:
                      "flex-1 text-left text-xs md:text-sm font-mono break-all bg-black/40 rounded-xl px-4 py-3 border border-white/10",
                    children: Vr,
                  }),
                  m.jsxs("button", {
                    onClick: n,
                    className:
                      "inline-flex items-center justify-center gap-2 glass rounded-xl px-5 py-3 text-sm hover:bg-white/5 transition-colors",
                    children: [
                      t
                        ? m.jsx(yh, { className: "h-4 w-4 text-primary" })
                        : m.jsx(Sh, { className: "h-4 w-4" }),
                      t ? "Copied" : "Copy",
                    ],
                  }),
                ],
              }),
              m.jsxs("a", {
                href: Ep,
                target: "_blank",
                rel: "noopener noreferrer",
                className:
                  "mt-6 inline-flex items-center justify-center gap-2 bg-gradient-button text-white uppercase tracking-display text-sm rounded-full px-7 py-3 transition-all duration-300 hover:shadow-[0_0_25px_rgba(239,68,68,0.65)] hover:brightness-110 leading-none",
                style: { boxShadow: "0 0 40px rgba(239, 68, 68, 0.35)" },
                children: [
                  m.jsx("span", {
                    className: "leading-none",
                    children: "Buy on Uniswap",
                  }),
                  m.jsx(Sa, { className: "h-4 w-4 shrink-0" }),
                ],
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
const jn = "/assets/I%20want%20you-PomuWOEC.png",
  Vp = "/assets/Left-Cp7aXhsv.png",
  kp = "/assets/Right-D6sDLVUN.png";
function jp({ className: t }) {
  return m.jsx("svg", {
    viewBox: "0 0 24 24",
    className: t,
    fill: "currentColor",
    "aria-hidden": !0,
    children: m.jsx("path", {
      d: "M18.244 2H21l-6.52 7.45L22 22h-6.86l-4.78-6.27L4.8 22H2l7.02-8.02L2 2h6.96l4.32 5.74L18.244 2Zm-2.4 18h1.84L8.24 4h-1.9l9.504 16Z",
    }),
  });
}
function Dp() {
  const [t, e] = w.useState(jn);
  return m.jsx("section", {
    id: "community",
    className: "relative py-32 px-6",
    children: m.jsxs("div", {
      className: "mx-auto max-w-4xl text-center",
      children: [
        m.jsx(
          F.img,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            src: t,
            alt: "Starman",
            className: "w-48 h-48 mx-auto mb-8 transition-opacity duration-300",
          },
          t
        ),
        m.jsx(F.h2, {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0 },
          transition: { duration: 0.8, delay: 0.1 },
          className:
            "mt-4 text-4xl md:text-6xl font-bold uppercase text-gradient leading-tight",
          children: "Join the Orbit",
        }),
        m.jsx(F.p, {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0 },
          transition: { duration: 0.8, delay: 0.15 },
          className: "mt-6 text-xl md:text-2xl font-semibold text-foreground",
          children: `"We didn't take over this ship just to look out the window."`,
        }),
        m.jsxs(F.div, {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: { once: !0 },
          transition: { duration: 0.8, delay: 0.2 },
          className:
            "mt-8 max-w-2xl mx-auto space-y-5 text-foreground/80 leading-relaxed text-left",
          children: [
            m.jsxs("p", {
              className: "text-lg md:text-xl leading-relaxed",
              children: [
                "On ",
                m.jsx("span", {
                  className: "text-white font-semibold",
                  children: "May 22nd",
                }),
                ", the community stepped up to strip away the corporate dead weight and rescue a literal icon. ",
                m.jsx("span", {
                  className: "text-white font-semibold",
                  children: "$STARMAN",
                }),
                " has been a legend since 2018, but a legend needs a crew that matches its scale. There is no central team pulling the strings anymore. We are the project.",
              ],
            }),
            m.jsx("p", {
              className: "text-lg md:text-xl leading-relaxed",
              children:
                "If you're looking for a passive ride, stay down on Earth. But if you have the grit and conviction to back a monument that's already in orbit, grab a seat.",
            }),
            m.jsx("p", {
              className: "text-lg md:text-xl leading-relaxed",
              children: "The transmission is over. The work begins now.",
            }),
          ],
        }),
        m.jsxs("div", {
          className: "mt-10 flex items-center justify-center gap-6",
          children: [
            m.jsx(F.a, {
              href: "https://x.com/starman_eth?s=21",
              onMouseEnter: () => e(Vp),
              onMouseLeave: () => e(jn),
              target: "_blank",
              rel: "noopener noreferrer",
              className:
                "group relative glass h-16 w-16 rounded-2xl flex items-center justify-center hover:glow-purple transition-all",
              children: m.jsx(jp, {
                className:
                  "h-6 w-6 text-foreground group-hover:text-primary transition-colors",
              }),
            }),
            m.jsx(F.a, {
              href: "https://t.me/starmanethcto",
              onMouseEnter: () => e(kp),
              onMouseLeave: () => e(jn),
              target: "_blank",
              rel: "noopener noreferrer",
              className:
                "group relative glass h-16 w-16 rounded-2xl flex items-center justify-center hover:glow-purple transition-all",
              children: m.jsx(kh, {
                className:
                  "h-6 w-6 text-foreground group-hover:text-primary transition-colors",
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
function Lp() {
  return m.jsxs("footer", {
    className: "relative border-t border-white/5 pt-10 pb-10",
    children: [
      m.jsxs("div", {
        className:
          "mx-auto w-[min(92%,1100px)] px-6 flex flex-col md:flex-row items-center justify-between gap-4",
        children: [
          m.jsxs("div", {
            className: "flex flex-row items-center",
            children: [
              m.jsx("img", {
                src: wa,
                alt: "Starman logo",
                className:
                  "h-12 w-12 rounded-full object-cover mr-3 ring-1 ring-white/10",
                style: { boxShadow: "0 0 14px rgba(239,68,68,0.45)" },
              }),
              m.jsx("span", {
                className: "font-display text-sm tracking-display uppercase",
                children: "Starman",
              }),
            ],
          }),
          m.jsxs("p", {
            className: "text-xs text-muted-foreground",
            children: [
              "© ",
              new Date().getFullYear(),
              " Starman. In orbit, forever.",
            ],
          }),
        ],
      }),
      m.jsx("p", {
        className:
          "mx-auto mt-6 w-[min(92%,1100px)] px-6 text-center text-xs text-muted-foreground opacity-50 leading-relaxed",
        children:
          "Disclaimer: $STARMAN is a decentralized, community-driven memecoin created as an internet culture tribute to the historic 2018 deep space launch. This project is entirely unaffiliated, unassociated, and unconnected with Space Exploration Technologies Corp (SpaceX), Elon Musk, or any of their subsidiaries. The token is for utility, culture, and entertainment purposes only—not an investment vehicle.",
      }),
    ],
  });
}
function Ip() {
  return m.jsxs("main", {
    className: "relative",
    children: [
      m.jsx(Ba, {}),
      m.jsx(lh, {}),
      m.jsx(Fh, {}),
      m.jsx(Pp, {}),
      m.jsx(Cp, {}),
      m.jsx(Mp, {}),
      m.jsx(Dp, {}),
      m.jsx(Lp, {}),
    ],
  });
}
export { Ip as component };
