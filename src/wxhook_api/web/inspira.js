// @__NO_SIDE_EFFECTS__
function rs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const j = {}, Me = [], is = () => {
}, ln = () => !1, St = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), wt = (e) => e.startsWith("onUpdate:"), le = Object.assign, fr = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, cr = Object.prototype.hasOwnProperty, P = (e, t) => cr.call(e, t), M = Array.isArray, $e = (e) => ot(e) === "[object Map]", Ps = (e) => ot(e) === "[object Set]", Is = (e) => ot(e) === "[object Date]", H = (e) => typeof e == "function", K = (e) => typeof e == "string", Se = (e) => typeof e == "symbol", V = (e) => e !== null && typeof e == "object", on = (e) => (V(e) || H(e)) && H(e.then) && H(e.catch), ur = Object.prototype.toString, ot = (e) => ur.call(e), ar = (e) => ot(e).slice(8, -1), ls = (e) => K(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ze = /* @__PURE__ */ rs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), hr = 1e4, Tt = (e) => {
  let t = /* @__PURE__ */ Object.create(null), s = 0;
  return ((n) => {
    const r = t[n];
    return r !== void 0 ? r : (++s > hr && (t = /* @__PURE__ */ Object.create(null), s = 1), t[n] = e(n));
  });
}, dr = /-\w/g, ne = /* @__PURE__ */ Tt((e) => e.replace(dr, (t) => t.slice(1).toUpperCase())), pr = /\B([A-Z])/g, Ne = /* @__PURE__ */ Tt(
  (e) => e.replace(pr, "-$1").toLowerCase()
), fn = /* @__PURE__ */ Tt((e) => e.charAt(0).toUpperCase() + e.slice(1)), jt = /* @__PURE__ */ Tt((e) => e ? `on${fn(e)}` : ""), Ae = (e, t) => !Object.is(e, t), Ht = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, cn = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, gr = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Fs;
const Ct = () => Fs || (Fs = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function os(e) {
  if (M(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], r = K(n) ? yr(n) : os(n);
      if (r)
        for (const i in r)
          t[i] = r[i];
    }
    return t;
  } else if (K(e) || V(e))
    return e;
}
const _r = /;(?![^(]*\))/g, mr = /:([^]+)/, br = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function yr(e) {
  const t = {};
  return e.replace(br, (s) => s.startsWith("/*") ? "" : s).split(_r).forEach((s) => {
    if (s) {
      const n = s.split(mr);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Et(e) {
  let t = "";
  if (K(e))
    t = e;
  else if (M(e))
    for (let s = 0; s < e.length; s++) {
      const n = Et(e[s]);
      n && (t += n + " ");
    }
  else if (V(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const xr = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", vr = /* @__PURE__ */ rs(xr);
function un(e) {
  return !!e || e === "";
}
function Sr(e, t, s) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let r = 0; n && r < e.length; r++)
    n = Ot(e[r], t[r], s);
  return n;
}
function Rs(e, t, s) {
  if (e.size !== t.size) return !1;
  const n = Array.from(t), r = new Uint8Array(n.length);
  for (const i of e) {
    let l = -1;
    for (let f = 0; f < n.length; f++)
      if (!r[f] && Ot(i, n[f], s)) {
        l = f;
        break;
      }
    if (l < 0) return !1;
    r[l] = 1;
  }
  return !0;
}
function wr(e, t, s) {
  let n = $e(e), r = $e(t);
  if (n || r || (n = Ps(e), r = Ps(t), n || r))
    return n && r ? Rs(e, t, s) : !1;
  const i = Object.keys(e).length, l = Object.keys(t).length;
  if (i !== l)
    return !1;
  for (const f in e) {
    const u = P(e, f), h = P(t, f);
    if (u && !h || !u && h || !Ot(e[f], t[f], s))
      return !1;
  }
  return Ns(e) === Ns(t);
}
function Ds(e, t, s, n) {
  s || (s = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [r, i] = s;
  if (r.has(e) || i.has(t))
    return r.get(e) === t && i.get(t) === e;
  r.set(e, t), i.set(t, e);
  const l = n(e, t, s);
  return r.delete(e), i.delete(t), l;
}
function Ot(e, t, s) {
  if (e === t) return !0;
  let n = Is(e), r = Is(t);
  return n || r ? n && r ? e.getTime() === t.getTime() : !1 : (n = Se(e), r = Se(t), n || r ? e === t : (n = M(e), r = M(t), n || r ? n && r ? Ds(e, t, s, Sr) : !1 : (n = V(e), r = V(t), n || r ? !n || !r ? !1 : Ds(e, t, s, wr) : String(e) === String(t))));
}
function Ns(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? ot(e) : String(e);
}
let q;
class Tr {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && q && (q.active ? (this.parent = q, this.index = (q.scopes || (q.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, s;
      if (this.scopes) {
        const n = this.scopes.slice();
        for (t = 0, s = n.length; t < s; t++)
          n[t].pause();
      }
      for (t = 0, s = this.effects.length; t < s; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, s;
      if (this.scopes) {
        const r = this.scopes.slice();
        for (t = 0, s = r.length; t < s; t++)
          r[t].resume();
      }
      const n = this.effects.slice();
      for (t = 0, s = n.length; t < s; t++)
        n[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const s = q;
      try {
        return q = this, t();
      } finally {
        q = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = q, q = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (q === this)
        q = this.prevScope;
      else {
        let t = q;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let s, n;
      for (s = 0, n = this.effects.length; s < n; s++)
        this.effects[s].stop();
      for (this.effects.length = 0, s = 0, n = this.cleanups.length; s < n; s++)
        this.cleanups[s]();
      if (this.cleanups.length = 0, this.scopes) {
        const r = this.scopes.slice();
        for (s = 0, n = r.length; s < n; s++)
          r[s].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
let N;
const $t = /* @__PURE__ */ new WeakSet();
class Cr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, q && (q.active ? q.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, $t.has(this) && ($t.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Er(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ls(this), hn(this);
    const t = N, s = re;
    N = this, re = !0;
    try {
      return this.fn();
    } finally {
      dn(this), N = t, re = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        us(t);
      this.deps = this.depsTail = void 0, Ls(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? $t.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    zt(this) && this.run();
  }
  get dirty() {
    return zt(this);
  }
}
let an = 0, Xe, Ze;
function Er(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ze, Ze = e;
    return;
  }
  e.next = Xe, Xe = e;
}
function fs() {
  an++;
}
function cs() {
  if (--an > 0)
    return;
  if (Ze) {
    let t = Ze;
    for (Ze = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; Xe; ) {
    let t = Xe;
    for (Xe = void 0; t; ) {
      const s = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (n) {
          e || (e = n);
        }
      t = s;
    }
  }
  if (e) throw e;
}
function hn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function dn(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const r = n.prevDep;
    n.version === -1 ? (n === s && (s = r), us(n), Ar(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = r;
  }
  e.deps = t, e.depsTail = s;
}
function zt(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Or(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Or(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === gt) || (e.globalVersion = gt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !zt(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = N, n = re;
  N = e, re = !0;
  try {
    hn(e);
    const r = e.fn(e._value);
    (t.version === 0 || Ae(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    N = s, re = n, dn(e), e.flags &= -3;
  }
}
function us(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: r } = e;
  if (n && (n.nextSub = r, e.prevSub = void 0), r && (r.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let i = s.computed.deps; i; i = i.nextDep)
      us(i, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function Ar(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let re = !0;
const pn = [];
function Ve() {
  pn.push(re), re = !1;
}
function Be() {
  const e = pn.pop();
  re = e === void 0 ? !0 : e;
}
function Ls(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = N;
    N = void 0;
    try {
      t();
    } finally {
      N = s;
    }
  }
}
let gt = 0;
class Mr {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Pr {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!N || !re || N === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== N)
      s = this.activeLink = new Mr(N, this), N.deps ? (s.prevDep = N.depsTail, N.depsTail.nextDep = s, N.depsTail = s) : N.deps = N.depsTail = s, gn(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = N.depsTail, s.nextDep = void 0, N.depsTail.nextDep = s, N.depsTail = s, N.deps === s && (N.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, gt++, this.notify(t);
  }
  notify(t) {
    fs();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      cs();
    }
  }
}
function gn(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        gn(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const Xt = /* @__PURE__ */ new WeakMap(), Pe = /* @__PURE__ */ Symbol(
  ""
), Zt = /* @__PURE__ */ Symbol(
  ""
), nt = /* @__PURE__ */ Symbol(
  ""
);
function G(e, t, s) {
  if (re && N) {
    let n = Xt.get(e);
    n || Xt.set(e, n = /* @__PURE__ */ new Map());
    let r = n.get(s);
    r || (n.set(s, r = new Pr()), r.map = n, r.key = s), r.track();
  }
}
function be(e, t, s, n, r, i) {
  const l = Xt.get(e);
  if (!l) {
    gt++;
    return;
  }
  const f = (u) => {
    u && u.trigger();
  };
  if (fs(), t === "clear")
    l.forEach(f);
  else {
    const u = M(e), h = u && ls(s);
    if (u && s === "length") {
      const d = Number(n);
      l.forEach((b, C) => {
        (C === "length" || C === nt || !Se(C) && C >= d) && f(b);
      });
    } else
      switch ((s !== void 0 || l.has(void 0)) && f(l.get(s)), h && f(l.get(nt)), t) {
        case "add":
          u ? h && f(l.get("length")) : (f(l.get(Pe)), $e(e) && f(l.get(Zt)));
          break;
        case "delete":
          u || (f(l.get(Pe)), $e(e) && f(l.get(Zt)));
          break;
        case "set":
          $e(e) && f(l.get(Pe));
          break;
      }
  }
  cs();
}
function je(e) {
  const t = /* @__PURE__ */ F(e);
  return t === e || (G(t, "iterate", nt), /* @__PURE__ */ Re(e)) ? t : /* @__PURE__ */ we(e) ? /* @__PURE__ */ At(e) ? t.map((s) => De(Te(s))) : t.map(De) : t.map(Te);
}
function as(e) {
  return G(e = /* @__PURE__ */ F(e), "iterate", nt), e;
}
function ue(e, t) {
  return /* @__PURE__ */ we(e) ? De(/* @__PURE__ */ At(e) ? Te(t) : t) : Te(t);
}
const Ir = {
  __proto__: null,
  [Symbol.iterator]() {
    return Vt(this, Symbol.iterator, (e) => ue(this, e));
  },
  concat(...e) {
    return je(this).concat(
      ...e.map((t) => M(t) ? je(t) : t)
    );
  },
  entries() {
    return Vt(this, "entries", (e) => (e[1] = ue(this, e[1]), e));
  },
  every(e, t) {
    return ge(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return ge(
      this,
      "filter",
      e,
      t,
      (s) => s.map((n) => ue(this, n)),
      arguments
    );
  },
  find(e, t) {
    return ge(
      this,
      "find",
      e,
      t,
      (s) => ue(this, s),
      arguments
    );
  },
  findIndex(e, t) {
    return ge(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return ge(
      this,
      "findLast",
      e,
      t,
      (s) => ue(this, s),
      arguments
    );
  },
  findLastIndex(e, t) {
    return ge(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return ge(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Bt(this, "includes", e);
  },
  indexOf(...e) {
    return Bt(this, "indexOf", e);
  },
  join(e) {
    return je(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Bt(this, "lastIndexOf", e);
  },
  map(e, t) {
    return ge(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Ge(this, "pop");
  },
  push(...e) {
    return Ge(this, "push", e);
  },
  reduce(e, ...t) {
    return Hs(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Hs(this, "reduceRight", e, t);
  },
  shift() {
    return Ge(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return ge(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Ge(this, "splice", e);
  },
  toReversed() {
    return je(this).toReversed();
  },
  toSorted(e) {
    return je(this).toSorted(e);
  },
  toSpliced(...e) {
    return je(this).toSpliced(...e);
  },
  unshift(...e) {
    return Ge(this, "unshift", e);
  },
  values() {
    return Vt(this, "values", (e) => ue(this, e));
  }
};
function Vt(e, t, s) {
  const n = as(e), r = n[t], i = r.call(n);
  if (n !== e && !/* @__PURE__ */ Re(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const l = Object.create(Object.getPrototypeOf(i));
      return l.next = () => js(i.next(), s), r !== _n[t] && Object.defineProperties(l, {
        return: {
          get() {
            const f = i.return;
            return typeof f == "function" ? f.bind(i) : f;
          }
        },
        throw: {
          get() {
            const f = i.throw;
            return typeof f == "function" ? f.bind(i) : f;
          }
        }
      }), l;
    }
    i._next = i.next, i.next = () => js(i._next(), s);
  }
  return i;
}
function js(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const _n = Array.prototype;
function ge(e, t, s, n, r, i) {
  const l = as(e), f = l !== e && !/* @__PURE__ */ Re(e), u = l[t];
  if (u !== _n[t]) {
    const b = u.apply(e, i);
    return f ? Te(b) : b;
  }
  let h = s;
  l !== e && (f ? h = function(b, C) {
    return s.call(this, ue(e, b), C, e);
  } : s.length > 2 && (h = function(b, C) {
    return s.call(this, b, C, e);
  }));
  const d = u.call(l, h, n);
  return f && r ? r(d) : d;
}
function Hs(e, t, s, n) {
  const r = as(e), i = r !== e && !/* @__PURE__ */ Re(e);
  let l = s, f = !1;
  r !== e && (i ? (f = n.length === 0, l = function(h, d, b) {
    return f && (f = !1, h = ue(e, h)), s.call(this, h, ue(e, d), b, e);
  }) : s.length > 3 && (l = function(h, d, b) {
    return s.call(this, h, d, b, e);
  }));
  const u = r[t](l, ...n);
  return f ? ue(e, u) : u;
}
function Bt(e, t, s) {
  const n = /* @__PURE__ */ F(e);
  G(n, "iterate", nt);
  const r = n[t](...s);
  return (r === -1 || r === !1) && /* @__PURE__ */ ps(s[0]) ? (s[0] = /* @__PURE__ */ F(s[0]), n[t](...s)) : r;
}
function Ge(e, t, s = []) {
  Ve(), fs();
  const n = (/* @__PURE__ */ F(e))[t].apply(e, s);
  return cs(), Be(), n;
}
const Fr = /* @__PURE__ */ rs("__proto__,__v_isRef,__isVue"), mn = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Se)
);
function Rr(e) {
  Se(e) || (e = String(e));
  const t = /* @__PURE__ */ F(this);
  return G(t, "has", e), t.hasOwnProperty(e);
}
class bn {
  constructor(t = !1, s = !1) {
    this._isReadonly = t, this._isShallow = s;
  }
  get(t, s, n) {
    if (s === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, i = this._isShallow;
    if (s === "__v_isReactive")
      return !r;
    if (s === "__v_isReadonly")
      return r;
    if (s === "__v_isShallow")
      return i;
    if (s === "__v_raw")
      return n === (r ? i ? Ur : Sn : i ? vn : xn).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const l = M(t);
    if (!r) {
      let u;
      if (l && (u = Ir[s]))
        return u;
      if (s === "hasOwnProperty")
        return Rr;
    }
    const f = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ ie(t) ? t : n
    );
    if ((Se(s) ? mn.has(s) : Fr(s)) || (r || G(t, "get", s), i))
      return f;
    if (/* @__PURE__ */ ie(f)) {
      const u = l && ls(s) ? f : f.value;
      return r && V(u) ? /* @__PURE__ */ kt(u) : u;
    }
    return V(f) ? r ? /* @__PURE__ */ kt(f) : /* @__PURE__ */ wn(f) : f;
  }
}
class yn extends bn {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, r) {
    let i = t[s];
    const l = M(t) && ls(s);
    if (!this._isShallow) {
      const h = /* @__PURE__ */ we(i);
      if (!/* @__PURE__ */ Re(n) && !/* @__PURE__ */ we(n) && (i = /* @__PURE__ */ F(i), n = /* @__PURE__ */ F(n)), !l && /* @__PURE__ */ ie(i) && !/* @__PURE__ */ ie(n))
        return h || (i.value = n), !0;
    }
    const f = l ? Number(s) < t.length : P(t, s), u = Reflect.set(
      t,
      s,
      n,
      /* @__PURE__ */ ie(t) ? t : r
    );
    return t === /* @__PURE__ */ F(r) && u && (f ? Ae(n, i) && be(t, "set", s, n) : be(t, "add", s, n)), u;
  }
  deleteProperty(t, s) {
    const n = P(t, s);
    t[s];
    const r = Reflect.deleteProperty(t, s);
    return r && n && be(t, "delete", s, void 0), r;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!Se(s) || !mn.has(s)) && G(t, "has", s), n;
  }
  ownKeys(t) {
    return G(
      t,
      "iterate",
      M(t) ? "length" : Pe
    ), Reflect.ownKeys(t);
  }
}
class Dr extends bn {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, s) {
    return !0;
  }
  deleteProperty(t, s) {
    return !0;
  }
}
const Nr = /* @__PURE__ */ new yn(), Lr = /* @__PURE__ */ new Dr(), jr = /* @__PURE__ */ new yn(!0);
const Qt = (e) => e, at = (e) => Reflect.getPrototypeOf(e);
function Hr(e, t, s) {
  return function(...n) {
    const r = this.__v_raw, i = /* @__PURE__ */ F(r), l = $e(i), f = e === "entries" || e === Symbol.iterator && l, u = e === "keys" && l, h = r[e](...n), d = s ? Qt : t ? De : Te;
    return !t && G(
      i,
      "iterate",
      u ? Zt : Pe
    ), le(
      // inheriting all iterator properties
      Object.create(h),
      {
        // iterator protocol
        next() {
          const { value: b, done: C } = h.next();
          return C ? { value: b, done: C } : {
            value: f ? [d(b[0]), d(b[1])] : d(b),
            done: C
          };
        }
      }
    );
  };
}
function ht(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function $r(e, t) {
  const s = {
    get(r) {
      const i = this.__v_raw, l = /* @__PURE__ */ F(i), f = /* @__PURE__ */ F(r);
      e || (Ae(r, f) && G(l, "get", r), G(l, "get", f));
      const { has: u } = at(l), h = t ? Qt : e ? De : Te;
      if (u.call(l, r))
        return h(i.get(r));
      if (u.call(l, f))
        return h(i.get(f));
      i !== l && i.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && G(/* @__PURE__ */ F(r), "iterate", Pe), r.size;
    },
    has(r) {
      const i = this.__v_raw, l = /* @__PURE__ */ F(i), f = /* @__PURE__ */ F(r);
      return e || (Ae(r, f) && G(l, "has", r), G(l, "has", f)), r === f ? i.has(r) : i.has(r) || i.has(f);
    },
    forEach(r, i) {
      const l = this, f = l.__v_raw, u = /* @__PURE__ */ F(f), h = t ? Qt : e ? De : Te;
      return !e && G(u, "iterate", Pe), f.forEach((d, b) => r.call(i, h(d), h(b), l));
    }
  };
  return le(
    s,
    e ? {
      add: ht("add"),
      set: ht("set"),
      delete: ht("delete"),
      clear: ht("clear")
    } : {
      add(r) {
        const i = /* @__PURE__ */ F(this), l = at(i), f = /* @__PURE__ */ F(r), u = !t && !/* @__PURE__ */ Re(r) && !/* @__PURE__ */ we(r) ? f : r;
        return l.has.call(i, u) || Ae(r, u) && l.has.call(i, r) || Ae(f, u) && l.has.call(i, f) || (i.add(u), be(i, "add", u, u)), this;
      },
      set(r, i) {
        !t && !/* @__PURE__ */ Re(i) && !/* @__PURE__ */ we(i) && (i = /* @__PURE__ */ F(i));
        const l = /* @__PURE__ */ F(this), { has: f, get: u } = at(l);
        let h = f.call(l, r);
        h || (r = /* @__PURE__ */ F(r), h = f.call(l, r));
        const d = u.call(l, r);
        return l.set(r, i), h ? Ae(i, d) && be(l, "set", r, i) : be(l, "add", r, i), this;
      },
      delete(r) {
        const i = /* @__PURE__ */ F(this), { has: l, get: f } = at(i);
        let u = l.call(i, r);
        u || (r = /* @__PURE__ */ F(r), u = l.call(i, r)), f && f.call(i, r);
        const h = i.delete(r);
        return u && be(i, "delete", r, void 0), h;
      },
      clear() {
        const r = /* @__PURE__ */ F(this), i = r.size !== 0, l = r.clear();
        return i && be(
          r,
          "clear",
          void 0,
          void 0
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((r) => {
    s[r] = Hr(r, e, t);
  }), s;
}
function hs(e, t) {
  const s = $r(e, t);
  return (n, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_isShallow" ? t : r === "__v_raw" ? n : Reflect.get(
    P(s, r) && r in n ? s : n,
    r,
    i
  );
}
const Vr = {
  get: /* @__PURE__ */ hs(!1, !1)
}, Br = {
  get: /* @__PURE__ */ hs(!1, !0)
}, Kr = {
  get: /* @__PURE__ */ hs(!0, !1)
};
const xn = /* @__PURE__ */ new WeakMap(), vn = /* @__PURE__ */ new WeakMap(), Sn = /* @__PURE__ */ new WeakMap(), Ur = /* @__PURE__ */ new WeakMap();
function Wr(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function wn(e) {
  return /* @__PURE__ */ we(e) ? e : ds(
    e,
    !1,
    Nr,
    Vr,
    xn
  );
}
// @__NO_SIDE_EFFECTS__
function qr(e) {
  return ds(
    e,
    !1,
    jr,
    Br,
    vn
  );
}
// @__NO_SIDE_EFFECTS__
function kt(e) {
  return ds(
    e,
    !0,
    Lr,
    Kr,
    Sn
  );
}
function ds(e, t, s, n, r) {
  if (!V(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = r.get(e);
  if (i)
    return i;
  const l = Wr(ar(e));
  if (l === 0)
    return e;
  const f = new Proxy(
    e,
    l === 2 ? n : s
  );
  return r.set(e, f), f;
}
// @__NO_SIDE_EFFECTS__
function At(e) {
  return /* @__PURE__ */ we(e) ? /* @__PURE__ */ At(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function we(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Re(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function ps(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function F(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ F(t) : e;
}
function Gr(e) {
  return !P(e, "__v_skip") && Object.isExtensible(e) && cn(e, "__v_skip", !0), e;
}
const Te = (e) => V(e) ? /* @__PURE__ */ wn(e) : e, De = (e) => V(e) ? /* @__PURE__ */ kt(e) : e;
// @__NO_SIDE_EFFECTS__
function ie(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function Jr(e) {
  return /* @__PURE__ */ ie(e) ? e.value : e;
}
const Yr = {
  get: (e, t, s) => t === "__v_raw" ? e : Jr(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const r = e[t];
    return /* @__PURE__ */ ie(r) && !/* @__PURE__ */ ie(s) ? (r.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function Tn(e) {
  return /* @__PURE__ */ At(e) ? e : new Proxy(e, Yr);
}
function ft(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (r) {
    Mt(r, t, s);
  }
}
function Ce(e, t, s, n) {
  if (H(e)) {
    const r = ft(e, t, s, n);
    return r && on(r) && r.catch((i) => {
      Mt(i, t, s, void 0, !0);
    }), r;
  }
  if (M(e)) {
    const r = [];
    for (let i = 0; i < e.length; i++)
      r.push(Ce(e[i], t, s, n));
    return r;
  }
}
function Mt(e, t, s, n = !0, r = !1) {
  const i = t ? t.vnode : null, { errorHandler: l, throwUnhandledErrorInProduction: f } = t && t.appContext.config || j;
  if (t) {
    let u = t.parent;
    const h = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; u; ) {
      const b = u.ec;
      if (b && !u.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!r || u.scope.active)) {
        for (let C = 0; C < b.length; C++)
          if (b[C](e, h, d) === !1)
            return;
      }
      u = u.parent;
    }
    if (l) {
      Ve(), ft(l, null, 10, [
        e,
        h,
        d
      ]), Be();
      return;
    }
  }
  zr(e, s, i, n, f);
}
function zr(e, t, s, n = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const X = [];
let te = -1;
const ae = [];
let ve = null, He = 0;
const Cn = /* @__PURE__ */ Promise.resolve();
let _t = null;
function Xr(e) {
  const t = _t || Cn;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Zr(e) {
  let t = te + 1, s = X.length;
  for (; t < s; ) {
    const n = t + s >>> 1, r = X[n], i = rt(r);
    i < e || i === e && r.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function En(e) {
  if (!(e.flags & 1)) {
    const t = rt(e), s = X[X.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= rt(s) ? X.push(e) : X.splice(Zr(t), 0, e), e.flags |= 1, On();
  }
}
function On() {
  _t || (_t = Cn.then(Pn));
}
function Qr(e) {
  if (!M(e))
    ve && e.id === -1 ? ve.splice(He + 1, 0, e) : e.flags & 1 || (ae.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      ae.push(e[t]);
  On();
}
function An(e, t, s, n = te + 1) {
  for (; n < X.length; n++) {
    const r = X[n];
    if (r && r.flags & 2) {
      if (e && r.id !== e.uid || t !== void 0 && !(r.id >= t))
        continue;
      X.splice(n, 1), n = e ? n - 1 : te, r.flags & 4 && (r.flags &= -2), r(), r.flags & 4 || (r.flags &= -2);
    }
  }
}
function Mn(e, t, s = 0) {
  if (ae.length) {
    let n = ae, r = 0;
    if (t) {
      n = [];
      for (let l = 0; l < ae.length; l++) {
        const f = ae[l];
        (f.i !== void 0 ? !f.i || f.i.uid < s : t.has(f)) ? ae[r++] = f : n.push(f);
      }
    }
    const i = [...new Set(n)].sort((l, f) => rt(l) - rt(f));
    if (ae.length = r, ve) {
      for (let l = 0; l < i.length; l++)
        ve.push(i[l]);
      return;
    }
    for (ve = i, He = 0; He < ve.length; He++) {
      const l = ve[He];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    ve = null, He = 0;
  }
}
let Kt = !1;
function kr(e, t) {
  if (Kt) {
    e();
    return;
  }
  const s = t === void 0 ? void 0 : new Set(ae);
  e(), Kt = !0;
  try {
    An(void 0, t), Mn(void 0, s, t);
  } finally {
    Kt = !1;
  }
}
const rt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Pn(e) {
  try {
    for (te = 0; te < X.length; te++) {
      const t = X[te];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), ft(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; te < X.length; te++) {
      const t = X[te];
      t && (t.flags &= -2);
    }
    te = -1, X.length = 0, Mn(), _t = null, (X.length || ae.length) && Pn();
  }
}
let ye = null, In = null;
function mt(e) {
  const t = ye;
  return ye = e, In = e && e.type.__scopeId || null, t;
}
function ei(e, t = ye, s) {
  if (!t || e._n)
    return e;
  const n = (...r) => {
    n._d && qs(-1);
    const i = mt(t), l = Ie.length;
    let f;
    try {
      f = e(...r);
    } finally {
      for (let u = Ie.length; u > l; u--) Jn();
      mt(i), n._d && qs(1);
    }
    return f;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function Ee(e, t, s, n) {
  let r = e;
  if (n === "beforeMount")
    e._mount = e;
  else if (n === "beforeUpdate") {
    const f = t && t._mount;
    f && (f._latest = e, e._mount = f);
  } else if (n === "mounted") {
    const f = e._latest;
    e._mount = e._latest = void 0, f && (r = f, f._mount = void 0);
  }
  const i = r.dirs, l = t && t.dirs;
  for (let f = 0; f < i.length; f++) {
    let u = i[f];
    l ? u.oldValue = l[f].value : n === "mounted" && u.oldValue !== void 0 && (u = le({}, u, { oldValue: void 0 }));
    let h = u.dir[n];
    h && (Ve(), Ce(h, s, 8, [
      e.el,
      u,
      r,
      t
    ]), Be());
  }
}
const ti = /* @__PURE__ */ Symbol("_vte"), Pt = (e) => e.__isTeleport, Ut = /* @__PURE__ */ Symbol("_leaveCb");
function si(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const s of e)
      if (s.type !== xe) {
        t = s;
        break;
      }
  }
  return t;
}
function Fn(e) {
  if (!Rn(e))
    return Pt(e.type) && e.children ? si(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: s } = e;
  if (s) {
    if (t & 16)
      return s[0];
    if (t & 32 && H(s.default))
      return s.default();
  }
}
function Qe(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const s = e.component.subTree;
    Qe(
      Pt(s.type) && Fn(s) || s,
      t
    );
  } else if (e.shapeFlag & 128) {
    const s = e.suspense;
    if (s) {
      const n = s.isHydrating ? s.pendingBranch : s.activeBranch;
      n && Qe(n, t.clone(n));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === se && M(e.children)) {
    const s = Nn(e.children, !1);
    s && Qe(s, t);
  }
}
function es(e) {
  if (e.component)
    return es(e.component.subTree);
  if (e.type === se) {
    const t = M(e.children) && Nn(e.children, !1);
    return t ? es(t) : void 0;
  }
  if (e.type !== xe)
    return e;
}
function ni(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function $s(e, t) {
  let s;
  return !!((s = Object.getOwnPropertyDescriptor(e, t)) && !s.configurable);
}
const bt = /* @__PURE__ */ new WeakMap();
function ke(e, t, s, n, r = !1) {
  if (M(e)) {
    e.forEach(
      (A, J) => ke(
        A,
        t && (M(t) ? t[J] : t),
        s,
        n,
        r
      )
    );
    return;
  }
  if (et(n) && !r) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && ke(e, t, s, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? bs(n.component) : n.el, l = r ? null : i, { i: f, r: u } = e, h = t && t.r, d = f.refs === j ? f.refs = {} : f.refs, b = f.setupState, C = /* @__PURE__ */ F(b), D = b === j ? ln : (A) => $s(d, A) ? !1 : P(C, A), W = (A, J) => !(J && $s(d, J));
  if (h != null && h !== u) {
    if (Vs(t), K(h))
      d[h] = null, D(h) && (b[h] = null);
    else if (/* @__PURE__ */ ie(h)) {
      const A = t;
      W(h, A.k) && (h.value = null), A.k && (d[A.k] = null);
    }
  }
  if (H(u))
    ft(u, f, 12, [l, d]);
  else {
    const A = K(u), J = /* @__PURE__ */ ie(u);
    if (A || J) {
      const Y = () => {
        if (e.f) {
          const L = A ? D(u) ? b[u] : d[u] : W() || !e.k ? u.value : d[e.k];
          if (r)
            M(L) && fr(L, i);
          else if (M(L))
            L.includes(i) || L.push(i);
          else if (A)
            d[u] = [i], D(u) && (b[u] = d[u]);
          else {
            const B = [i];
            W(u, e.k) && (u.value = B), e.k && (d[e.k] = B);
          }
        } else A ? (d[u] = l, D(u) && (b[u] = l)) : J && (W(u, e.k) && (u.value = l), e.k && (d[e.k] = l));
      };
      if (l) {
        const L = () => {
          Y(), bt.delete(e);
        };
        L.id = -1, bt.set(e, L), Z(L, s);
      } else
        Vs(e), Y();
    }
  }
}
function Vs(e) {
  const t = bt.get(e);
  t && (t.flags |= 8, bt.delete(e));
}
Ct().requestIdleCallback;
Ct().cancelIdleCallback;
const et = (e) => !!e.type.__asyncLoader, Rn = (e) => e.type.__isKeepAlive, ri = /* @__PURE__ */ Symbol.for("v-ndc"), ts = (e) => e ? Qn(e) ? bs(e) : ts(e.parent) : null, tt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ le(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ts(e.parent),
    $root: (e) => ts(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      En(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Xr.bind(e.proxy)),
    $watch: (e) => is
  })
), Wt = (e, t) => e !== j && !e.__isScriptSetup && P(e, t), ii = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: r, props: i, accessCache: l, type: f, appContext: u } = e;
    if (t[0] !== "$") {
      const C = l[t];
      if (C !== void 0)
        switch (C) {
          case 1:
            return n[t];
          case 2:
            return r[t];
          case 4:
            return s[t];
          case 3:
            return i[t];
        }
      else {
        if (Wt(n, t))
          return l[t] = 1, n[t];
        if (P(i, t))
          return l[t] = 3, i[t];
        if (s !== j && P(s, t))
          return l[t] = 4, s[t];
        l[t] = 0;
      }
    }
    const h = tt[t];
    let d, b;
    if (h)
      return t === "$attrs" && G(e.attrs, "get", ""), h(e);
    if (
      // css module (injected by vue-loader)
      (d = f.__cssModules) && (d = d[t])
    )
      return d;
    if (s !== j && P(s, t))
      return l[t] = 4, s[t];
    if (
      // global properties
      b = u.config.globalProperties, P(b, t)
    )
      return b[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: r, ctx: i } = e;
    return Wt(r, t) ? (r[t] = s, !0) : P(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: r, props: i, type: l }
  }, f) {
    let u;
    return !!(s[f] || Wt(t, f) || P(i, f) || P(n, f) || P(tt, f) || P(r.config.globalProperties, f) || (u = l.__cssModules) && u[f]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : P(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function Dn() {
  return {
    app: null,
    config: {
      isNativeTag: ln,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let li = 0;
function oi(e, t) {
  return function(n, r = null) {
    H(n) || (n = le({}, n)), r != null && !V(r) && (r = null);
    const i = Dn(), l = /* @__PURE__ */ new WeakSet(), f = [];
    let u = !1;
    const h = i.app = {
      _uid: li++,
      _component: n,
      _props: r,
      _container: null,
      _context: i,
      _instance: null,
      version: Ki,
      get config() {
        return i.config;
      },
      set config(d) {
      },
      use(d, ...b) {
        return l.has(d) || (d && H(d.install) ? (l.add(d), d.install(h, ...b)) : H(d) && (l.add(d), d(h, ...b))), h;
      },
      mixin(d) {
        return h;
      },
      component(d, b) {
        return b ? (i.components[d] = b, h) : i.components[d];
      },
      directive(d, b) {
        return b ? (i.directives[d] = b, h) : i.directives[d];
      },
      mount(d, b, C) {
        if (!u) {
          const D = h._ceVNode || Fe(n, r);
          return D.appContext = i, C === !0 ? C = "svg" : C === !1 && (C = void 0), e(D, d, C), u = !0, h._container = d, d.__vue_app__ = h, bs(D.component);
        }
      },
      onUnmount(d) {
        f.push(d);
      },
      unmount() {
        u && (Ce(
          f,
          h._instance,
          16
        ), e(null, h._container), delete h._container.__vue_app__);
      },
      provide(d, b) {
        return i.provides[d] = b, h;
      },
      runWithContext(d) {
        return d();
      }
    };
    return h;
  };
}
const fi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ne(t)}Modifiers`] || e[`${Ne(t)}Modifiers`];
function ci(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || j;
  let r = s;
  const i = t.startsWith("update:"), l = i && fi(n, t.slice(7));
  l && (l.trim && (r = s.map((d) => K(d) ? d.trim() : d)), l.number && (r = r.map(gr)));
  let f, u = n[f = jt(t)] || // also try camelCase event handler (#2249)
  n[f = jt(ne(t))];
  !u && i && (u = n[f = jt(Ne(t))]), u && Ce(
    u,
    e,
    6,
    r
  );
  const h = n[f + "Once"];
  if (h) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[f])
      return;
    e.emitted[f] = !0, Ce(
      h,
      e,
      6,
      r
    );
  }
}
function ui(e, t, s = !1) {
  const n = t.emitsCache, r = n.get(e);
  if (r !== void 0)
    return r;
  const i = e.emits;
  let l = {};
  return i ? (M(i) ? i.forEach((f) => l[f] = null) : le(l, i), V(e) && n.set(e, l), l) : (V(e) && n.set(e, null), null);
}
function It(e, t) {
  return !e || !St(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), P(e, t[0].toLowerCase() + t.slice(1)) || P(e, Ne(t)) || P(e, t));
}
function Bs(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: r,
    propsOptions: [i],
    slots: l,
    attrs: f,
    emit: u,
    render: h,
    renderCache: d,
    props: b,
    data: C,
    setupState: D,
    ctx: W,
    inheritAttrs: A
  } = e, J = mt(e);
  let Y, L;
  try {
    if (s.shapeFlag & 4) {
      const z = r || n, Ue = z;
      Y = he(
        h.call(
          Ue,
          z,
          d,
          b,
          D,
          C,
          W
        )
      ), L = f;
    } else {
      const z = t;
      Y = he(
        z.length > 1 ? z(
          b,
          { attrs: f, slots: l, emit: u }
        ) : z(
          b,
          null
        )
      ), L = t.props ? f : ai(f);
    }
  } catch (z) {
    Ie.length = 0, Mt(z, e, 1), Y = Fe(xe);
  }
  let B = Y;
  if (L && A !== !1) {
    const z = Object.keys(L), { shapeFlag: Ue } = B;
    z.length && Ue & 7 && (i && z.some(wt) && (L = hi(
      L,
      i
    )), B = Ke(B, L, !1, !0));
  }
  if (s.dirs && (B = Ke(B, null, !1, !0), B.dirs = B.dirs ? B.dirs.concat(s.dirs) : s.dirs), s.transition) {
    const z = Pt(B.type) && Fn(B) || B;
    Qe(z, s.transition);
  }
  return Y = B, mt(J), Y;
}
function Nn(e, t = !0) {
  let s;
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    if (ms(r)) {
      if (r.type !== xe || r.children === "v-if") {
        if (s)
          return;
        s = r;
      }
    } else
      return;
  }
  return s;
}
const ai = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || St(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, hi = (e, t) => {
  const s = {};
  for (const n in e)
    (!wt(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function di(e, t, s) {
  const { props: n, children: r, component: i } = e, { props: l, children: f, patchFlag: u } = t, h = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return n ? Ks(n, l, h) : !!l;
    if (u & 8) {
      const d = t.dynamicProps;
      for (let b = 0; b < d.length; b++) {
        const C = d[b];
        if (Ln(l, n, C) && !It(h, C))
          return !0;
      }
    }
  } else
    return (r || f) && (!f || !f.$stable) ? !0 : n === l ? !1 : n ? l ? Ks(n, l, h) : !0 : !!l;
  return !1;
}
function Ks(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < n.length; r++) {
    const i = n[r];
    if (!P(e, i) || Ln(t, e, i) && !It(s, i))
      return !0;
  }
  return !1;
}
function Ln(e, t, s) {
  const n = e[s], r = t[s];
  return s === "style" && V(n) && V(r) ? !Ot(n, r) : n !== r;
}
function pi({ vnode: e, parent: t, suspense: s }, n) {
  for (; t; ) {
    const r = t.subTree;
    if (r.suspense && r.suspense.activeBranch === e && (r.suspense.vnode.el = r.el = n, e = r), r === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
  s && s.activeBranch === e && (s.vnode.el = n);
}
const jn = {}, Hn = () => Object.create(jn), $n = (e) => Object.getPrototypeOf(e) === jn;
function gi(e, t, s, n = !1) {
  const r = {}, i = Hn();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Vn(e, t, r, i);
  for (const l in e.propsOptions[0])
    l in r || (r[l] = void 0);
  s ? e.props = n ? r : /* @__PURE__ */ qr(r) : e.type.props ? e.props = r : e.props = i, e.attrs = i;
}
function _i(e, t, s, n) {
  const {
    props: r,
    attrs: i,
    vnode: { patchFlag: l }
  } = e, f = /* @__PURE__ */ F(r), [u] = e.propsOptions;
  let h = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const d = e.vnode.dynamicProps;
      for (let b = 0; b < d.length; b++) {
        let C = d[b];
        if (It(e.emitsOptions, C))
          continue;
        const D = t[C];
        if (u)
          if (P(i, C))
            D !== i[C] && (i[C] = D, h = !0);
          else {
            const W = ne(C);
            r[W] = ss(
              u,
              f,
              W,
              D,
              e,
              !1
            );
          }
        else
          D !== i[C] && (i[C] = D, h = !0);
      }
    }
  } else {
    Vn(e, t, r, i) && (h = !0);
    let d;
    for (const b in f)
      (!t || // for camelCase
      !P(t, b) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = Ne(b)) === b || !P(t, d))) && (u ? s && // for camelCase
      (s[b] !== void 0 || // for kebab-case
      s[d] !== void 0) && (r[b] = ss(
        u,
        f,
        b,
        void 0,
        e,
        !0
      )) : delete r[b]);
    if (i !== f)
      for (const b in i)
        (!t || !P(t, b)) && (delete i[b], h = !0);
  }
  h && be(e.attrs, "set", "");
}
function Vn(e, t, s, n) {
  const [r, i] = e.propsOptions;
  let l = !1, f;
  if (t)
    for (let u in t) {
      if (ze(u))
        continue;
      const h = t[u];
      let d;
      r && P(r, d = ne(u)) ? !i || !i.includes(d) ? s[d] = h : (f || (f = {}))[d] = h : It(e.emitsOptions, u) || (!(u in n) || h !== n[u]) && (n[u] = h, l = !0);
    }
  if (i) {
    const u = /* @__PURE__ */ F(s), h = f || j;
    for (let d = 0; d < i.length; d++) {
      const b = i[d];
      s[b] = ss(
        r,
        u,
        b,
        h[b],
        e,
        !P(h, b)
      );
    }
  }
  return l;
}
function ss(e, t, s, n, r, i) {
  const l = e[s];
  if (l != null) {
    const f = P(l, "default");
    if (f && n === void 0) {
      const u = l.default;
      if (l.type !== Function && !l.skipFactory && H(u)) {
        const { propsDefaults: h } = r;
        if (s in h)
          n = h[s];
        else {
          const d = Zn(r);
          n = h[s] = u.call(
            null,
            t
          ), d();
        }
      } else
        n = u;
      r.ce && r.ce._setProp(s, n);
    }
    l[
      0
      /* shouldCast */
    ] && (i && !f ? n = !1 : l[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === Ne(s)) && (n = !0));
  }
  return n;
}
function mi(e, t, s = !1) {
  const n = t.propsCache, r = n.get(e);
  if (r)
    return r;
  const i = e.props, l = {}, f = [];
  if (!i)
    return V(e) && n.set(e, Me), Me;
  if (M(i))
    for (let h = 0; h < i.length; h++) {
      const d = ne(i[h]);
      Us(d) && (l[d] = j);
    }
  else if (i)
    for (const h in i) {
      const d = ne(h);
      if (Us(d)) {
        const b = i[h], C = l[d] = M(b) || H(b) ? { type: b } : le({}, b), D = C.type;
        let W = !1, A = !0;
        if (M(D))
          for (let J = 0; J < D.length; ++J) {
            const Y = D[J], L = H(Y) && Y.name;
            if (L === "Boolean") {
              W = !0;
              break;
            } else L === "String" && (A = !1);
          }
        else
          W = H(D) && D.name === "Boolean";
        C[
          0
          /* shouldCast */
        ] = W, C[
          1
          /* shouldCastTrue */
        ] = A, (W || P(C, "default")) && f.push(d);
      }
    }
  const u = [l, f];
  return V(e) && n.set(e, u), u;
}
function Us(e) {
  return e[0] !== "$" && !ze(e);
}
const gs = (e) => e === "_" || e === "_ctx" || e === "$stable", _s = (e) => M(e) ? e.map(he) : [he(e)], bi = (e, t, s) => {
  if (t._n)
    return t;
  const n = ei((...r) => _s(t(...r)), s);
  return n._c = !1, n;
}, Bn = (e, t, s) => {
  const n = e._ctx;
  for (const r in e) {
    if (gs(r)) continue;
    const i = e[r];
    if (H(i))
      t[r] = bi(r, i, n);
    else if (i != null) {
      const l = _s(i);
      t[r] = () => l;
    }
  }
}, Kn = (e, t) => {
  const s = _s(t);
  e.slots.default = () => s;
}, Un = (e, t, s) => {
  for (const n in t)
    (s || !gs(n)) && (e[n] = t[n]);
}, yi = (e, t, s) => {
  const n = e.slots = Hn();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (Un(n, t, s), s && cn(n, "_", r, !0)) : Bn(t, n);
  } else t && Kn(e, t);
}, xi = (e, t, s) => {
  const { vnode: n, slots: r } = e;
  let i = !0, l = j;
  if (n.shapeFlag & 32) {
    const f = t._;
    f ? s && f === 1 ? i = !1 : Un(r, t, s) : (i = !t.$stable, Bn(t, r)), l = t;
  } else t && (Kn(e, t), l = { default: 1 });
  if (i)
    for (const f in r)
      !gs(f) && l[f] == null && delete r[f];
}, Z = Ei;
function vi(e) {
  return Si(e);
}
function Si(e, t) {
  const s = Ct();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: r,
    patchProp: i,
    createElement: l,
    createText: f,
    createComment: u,
    setText: h,
    setElementText: d,
    parentNode: b,
    nextSibling: C,
    setScopeId: D = is,
    insertStaticContent: W
  } = e, A = (o, c, a, m = null, p = null, _ = null, v = void 0, x = null, y = !!c.dynamicChildren) => {
    if (o === c)
      return;
    o && !Je(o, c) && (m = ut(o), de(o, p, _, !0), o = null), c.patchFlag === -2 && (y = !1, c.dynamicChildren = null), c.dynamicChildren && o && o.dynamicChildren && o.dynamicChildren.hasOnce && (c.dynamicChildren === Me && (c.dynamicChildren = []), c.dynamicChildren.hasOnce = !0);
    const { type: g, ref: w, shapeFlag: S } = c;
    switch (g) {
      case Ft:
        J(o, c, a, m);
        break;
      case xe:
        Y(o, c, a, m);
        break;
      case Gt:
        o == null && L(c, a, m, v);
        break;
      case se:
        nr(
          o,
          c,
          a,
          m,
          p,
          _,
          v,
          x,
          y
        );
        break;
      default:
        S & 1 ? Ue(
          o,
          c,
          a,
          m,
          p,
          _,
          v,
          x,
          y
        ) : S & 6 ? rr(
          o,
          c,
          a,
          m,
          p,
          _,
          v,
          x,
          y
        ) : (S & 64 || S & 128) && g.process(
          o,
          c,
          a,
          m,
          p,
          _,
          v,
          x,
          y,
          qe
        );
    }
    w != null && p ? ke(w, o && o.ref, _, c || o, !c) : w == null && o && o.ref != null && ke(o.ref, null, _, o, !0);
  }, J = (o, c, a, m) => {
    if (o == null)
      n(
        c.el = f(c.children),
        a,
        m
      );
    else {
      const p = c.el = o.el;
      c.children !== o.children && h(p, c.children);
    }
  }, Y = (o, c, a, m) => {
    o == null ? n(
      c.el = u(c.children || ""),
      a,
      m
    ) : c.el = o.el;
  }, L = (o, c, a, m) => {
    [o.el, o.anchor] = W(
      o.children,
      c,
      a,
      m,
      o.el,
      o.anchor
    );
  }, B = ({ el: o, anchor: c }, a, m) => {
    let p;
    for (; o && o !== c; )
      p = C(o), n(o, a, m), o = p;
    n(c, a, m);
  }, z = ({ el: o, anchor: c }) => {
    let a;
    for (; o && o !== c; )
      a = C(o), r(o), o = a;
    r(c);
  }, Ue = (o, c, a, m, p, _, v, x, y) => {
    if (c.type === "svg" ? v = "svg" : c.type === "math" && (v = "mathml"), o == null)
      ys(
        c,
        a,
        m,
        p,
        _,
        v,
        x,
        y
      );
    else {
      const g = o.el && o.el._isVueCE ? o.el : null;
      try {
        g && g._beginPatch(), sr(
          o,
          c,
          p,
          _,
          v,
          x,
          y
        );
      } finally {
        g && g._endPatch();
      }
    }
  }, ys = (o, c, a, m, p, _, v, x) => {
    let y, g;
    const { props: w, shapeFlag: S, transition: T, dirs: E } = o;
    if (y = o.el = l(
      o.type,
      _,
      w && w.is,
      w
    ), S & 8 ? d(y, o.children) : S & 16 && Le(
      o.children,
      y,
      null,
      m,
      p,
      qt(o, _),
      v,
      x
    ), E && Ee(o, null, m, "created"), Rt(y, o, o.scopeId, v, m), w) {
      for (const R in w)
        R !== "value" && !ze(R) && i(y, R, null, w[R], _, m);
      "value" in w && i(y, "value", null, w.value, _), (g = w.onVnodeBeforeMount) && ce(g, m, o);
    }
    E && Ee(o, null, m, "beforeMount");
    const O = wi(p, T);
    O ? T.beforeEnter(y) : T && !T.persisted && (y[Ci] = !0), n(y, c, a), ((g = w && w.onVnodeMounted) || O || E) && Z(() => {
      g && ce(g, m, o), O && T.enter(y), E && Ee(o, null, m, "mounted");
    }, p);
  }, Rt = (o, c, a, m, p) => {
    if (a && D(o, a), m)
      for (let _ = 0; _ < m.length; _++)
        D(o, m[_]);
    if (p) {
      let _ = p.subTree;
      if (c === _ || Gn(_.type) && (_.ssContent === c || _.ssFallback === c)) {
        const v = p.vnode;
        Rt(
          o,
          v,
          v.scopeId,
          v.slotScopeIds,
          p.parent
        );
      }
    }
  }, Le = (o, c, a, m, p, _, v, x, y = 0) => {
    for (let g = y; g < o.length; g++) {
      const w = o[g] = x ? me(o[g]) : he(o[g]);
      A(
        null,
        w,
        c,
        a,
        m,
        p,
        _,
        v,
        x
      );
    }
  }, sr = (o, c, a, m, p, _, v) => {
    const x = c.el = o.el;
    let { patchFlag: y, dynamicChildren: g, dirs: w } = c;
    y |= o.patchFlag & 16;
    const S = o.props || j, T = c.props || j;
    let E;
    if (a && Oe(a, !1), (E = T.onVnodeBeforeUpdate) && ce(E, a, c, o), w && Ee(c, o, a, "beforeUpdate"), a && Oe(a, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    g && (!o.dynamicChildren || o.dynamicChildren.length !== g.length) && (y = 0, v = !1, g = null), (S.innerHTML && T.innerHTML == null || S.textContent && T.textContent == null) && d(x, ""), g ? Dt(
      o.dynamicChildren,
      g,
      x,
      a,
      m,
      qt(c, p),
      _
    ) : v || Lt(
      o,
      c,
      x,
      null,
      a,
      m,
      qt(c, p),
      _,
      !1
    ), y > 0) {
      if (y & 16)
        xs(x, S, T, a, p);
      else if (y & 2 && S.class !== T.class && i(x, "class", null, T.class, p), y & 4 && i(x, "style", S.style, T.style, p), y & 8) {
        const O = c.dynamicProps;
        for (let R = 0; R < O.length; R++) {
          const I = O[R], $ = S[I], U = T[I];
          (U !== $ || I === "value") && i(x, I, $, U, p, a);
        }
      }
      y & 1 && o.children !== c.children && d(x, c.children);
    } else !v && g == null && xs(x, S, T, a, p);
    ((E = T.onVnodeUpdated) || w) && Z(() => {
      E && ce(E, a, c, o), w && Ee(c, o, a, "updated");
    }, m);
  }, Dt = (o, c, a, m, p, _, v) => {
    for (let x = 0; x < c.length; x++) {
      const y = o[x], g = c[x], w = y.el || st(y), S = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        w && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (y.type === se || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Je(y, g) || // - In the case of a component, it could contain anything.
        y.shapeFlag & 198) ? b(w) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          a
        )
      );
      A(
        y,
        g,
        S,
        null,
        m,
        p,
        _,
        v,
        !0
      );
    }
  }, xs = (o, c, a, m, p) => {
    if (c !== a) {
      if (c !== j)
        for (const _ in c)
          !ze(_) && !(_ in a) && i(
            o,
            _,
            c[_],
            null,
            p,
            m
          );
      for (const _ in a) {
        if (ze(_)) continue;
        const v = a[_], x = c[_];
        v !== x && _ !== "value" && i(o, _, x, v, p, m);
      }
      "value" in a && i(o, "value", c.value, a.value, p);
    }
  }, nr = (o, c, a, m, p, _, v, x, y) => {
    const g = c.el = o ? o.el : f(""), w = c.anchor = o ? o.anchor : f("");
    let { patchFlag: S, dynamicChildren: T, slotScopeIds: E } = c;
    E && (x = x ? x.concat(E) : E), o == null ? (n(g, a, m), n(w, a, m), Le(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      c.children || [],
      a,
      w,
      p,
      _,
      v,
      x,
      y
    )) : S > 0 && S & 64 && T && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    o.dynamicChildren && o.dynamicChildren.length === T.length ? (Dt(
      o.dynamicChildren,
      T,
      a,
      p,
      _,
      v,
      x
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (c.key != null || p && c === p.subTree) && Wn(
      o,
      c,
      !0
      /* shallow */
    )) : Lt(
      o,
      c,
      a,
      w,
      p,
      _,
      v,
      x,
      y
    );
  }, rr = (o, c, a, m, p, _, v, x, y) => {
    c.slotScopeIds = x, o == null ? c.shapeFlag & 512 ? p.ctx.activate(
      c,
      a,
      m,
      v,
      y
    ) : vs(
      c,
      a,
      m,
      p,
      _,
      v,
      y
    ) : ir(o, c, y);
  }, vs = (o, c, a, m, p, _, v) => {
    const x = o.component = Li(
      o,
      m,
      p
    );
    if (Rn(o) && (x.ctx.renderer = qe), ji(x, !1, v), x.asyncDep) {
      if (p && p.registerDep(
        x,
        Ss,
        v,
        _
      ), !o.el) {
        const y = x.subTree = Fe(xe);
        Y(null, y, c, a), o.placeholder = y.el;
      }
    } else
      Ss(
        x,
        o,
        c,
        a,
        p,
        _,
        v
      );
  }, ir = (o, c, a) => {
    const m = c.component = o.component;
    if (di(o, c, a))
      if (m.asyncDep && !m.asyncResolved) {
        c.el = o.el, c.placeholder = o.placeholder, Nt(m, c, a);
        return;
      } else
        m.next = c, m.update();
    else
      c.el = o.el, c.placeholder = o.placeholder, m.vnode = c;
  }, Ss = (o, c, a, m, p, _, v) => {
    const x = () => {
      if (o.isMounted) {
        let { next: S, bu: T, u: E, parent: O, vnode: R } = o;
        {
          const oe = qn(o);
          if (oe) {
            S && (S.el = R.el, Nt(o, S, v)), oe.asyncDep.then(() => {
              const pe = () => {
                o.job.flags & 8 || (p && p.pendingBranch ? Z(pe, p) : g());
              };
              pe.flags = 48, Z(pe, p);
            });
            return;
          }
        }
        let I = S, $;
        Oe(o, !1), S ? (S.el = R.el, Nt(o, S, v)) : S = R, T && Ht(T), ($ = S.props && S.props.onVnodeBeforeUpdate) && ce($, O, S, R), Oe(o, !0);
        const U = Bs(o), ee = o.subTree;
        o.subTree = U, A(
          ee,
          U,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          b(
            ee.el || st(ee)
          ),
          // anchor may have changed if it's in a fragment
          ut(ee),
          o,
          p,
          _
        ), S.el = U.el, I === null && pi(o, U.el), E && Z(E, p), ($ = S.props && S.props.onVnodeUpdated) && Z(
          () => ce($, O, S, R),
          p
        );
      } else {
        let S;
        const { el: T, props: E } = c, { bm: O, m: R, parent: I, root: $, type: U } = o, ee = et(c);
        Oe(o, !1), O && Ht(O), !ee && (S = E && E.onVnodeBeforeMount) && ce(S, I, c), Oe(o, !0);
        {
          $.ce && $.ce._hasShadowRoot() && $.ce._injectChildStyle(
            U,
            o.parent ? o.parent.type : void 0
          );
          const oe = o.subTree = Bs(o);
          A(
            null,
            oe,
            a,
            m,
            o,
            p,
            _
          ), c.el = oe.el;
        }
        if (R && Z(R, p), !ee && (S = E && E.onVnodeMounted)) {
          const oe = c;
          Z(
            () => ce(S, I, oe),
            p
          );
        }
        (c.shapeFlag & 256 || I && et(I.vnode) && I.vnode.shapeFlag & 256) && o.a && Z(o.a, p), o.isMounted = !0, c = a = m = null;
      }
    };
    o.scope.on();
    const y = o.effect = new Cr(x);
    o.scope.off();
    const g = o.update = y.run.bind(y), w = o.job = y.runIfDirty.bind(y);
    w.i = o, w.id = o.uid, y.scheduler = () => En(w), Oe(o, !0), g();
  }, Nt = (o, c, a) => {
    c.component = o;
    const m = o.vnode.props;
    o.vnode = c, o.next = null, _i(o, c.props, m, a), xi(o, c.children, a), Ve(), An(o), Be();
  }, Lt = (o, c, a, m, p, _, v, x, y = !1) => {
    const g = o && o.children, w = o ? o.shapeFlag : 0, S = c.children, { patchFlag: T, shapeFlag: E } = c;
    if (T > 0) {
      if (T & 128) {
        ws(
          g,
          S,
          a,
          m,
          p,
          _,
          v,
          x,
          y
        );
        return;
      } else if (T & 256) {
        lr(
          g,
          S,
          a,
          m,
          p,
          _,
          v,
          x,
          y
        );
        return;
      }
    }
    E & 8 ? (w & 16 && We(g, p, _), S !== g && d(a, S)) : w & 16 ? E & 16 ? ws(
      g,
      S,
      a,
      m,
      p,
      _,
      v,
      x,
      y
    ) : We(g, p, _, !0) : (w & 8 && d(a, ""), E & 16 && Le(
      S,
      a,
      m,
      p,
      _,
      v,
      x,
      y
    ));
  }, lr = (o, c, a, m, p, _, v, x, y) => {
    o = o || Me, c = c || Me;
    const g = o.length, w = c.length, S = Math.min(g, w);
    let T;
    for (T = 0; T < S; T++) {
      const E = c[T] = y ? me(c[T]) : he(c[T]);
      A(
        o[T],
        E,
        a,
        null,
        p,
        _,
        v,
        x,
        y
      );
    }
    g > w ? We(
      o,
      p,
      _,
      !0,
      !1,
      S
    ) : Le(
      c,
      a,
      m,
      p,
      _,
      v,
      x,
      y,
      S
    );
  }, ws = (o, c, a, m, p, _, v, x, y) => {
    let g = 0;
    const w = c.length;
    let S = o.length - 1, T = w - 1;
    for (; g <= S && g <= T; ) {
      const E = o[g], O = c[g] = y ? me(c[g]) : he(c[g]);
      if (Je(E, O))
        A(
          E,
          O,
          a,
          null,
          p,
          _,
          v,
          x,
          y
        );
      else
        break;
      g++;
    }
    for (; g <= S && g <= T; ) {
      const E = o[S], O = c[T] = y ? me(c[T]) : he(c[T]);
      if (Je(E, O))
        A(
          E,
          O,
          a,
          null,
          p,
          _,
          v,
          x,
          y
        );
      else
        break;
      S--, T--;
    }
    if (g > S) {
      if (g <= T) {
        const E = T + 1, O = E < w ? c[E].el : m;
        for (; g <= T; )
          A(
            null,
            c[g] = y ? me(c[g]) : he(c[g]),
            a,
            O,
            p,
            _,
            v,
            x,
            y
          ), g++;
      }
    } else if (g > T)
      for (; g <= S; )
        de(o[g], p, _, !0), g++;
    else {
      const E = g, O = g, R = /* @__PURE__ */ new Map();
      for (g = O; g <= T; g++) {
        const Q = c[g] = y ? me(c[g]) : he(c[g]);
        Q.key != null && R.set(Q.key, g);
      }
      let I, $ = 0;
      const U = T - O + 1;
      let ee = !1, oe = 0;
      const pe = new Array(U);
      for (g = 0; g < U; g++) pe[g] = 0;
      for (g = E; g <= S; g++) {
        const Q = o[g];
        if ($ >= U) {
          de(Q, p, _, !0);
          continue;
        }
        let fe;
        if (Q.key != null)
          fe = R.get(Q.key);
        else
          for (I = O; I <= T; I++)
            if (pe[I - O] === 0 && Je(Q, c[I])) {
              fe = I;
              break;
            }
        fe === void 0 ? de(Q, p, _, !0) : (pe[fe - O] = g + 1, fe >= oe ? oe = fe : ee = !0, A(
          Q,
          c[fe],
          a,
          null,
          p,
          _,
          v,
          x,
          y
        ), $++);
      }
      const Os = ee ? Ti(pe) : Me;
      for (I = Os.length - 1, g = U - 1; g >= 0; g--) {
        const Q = O + g, fe = c[Q], As = c[Q + 1], Ms = Q + 1 < w ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          As.el || st(As)
        ) : m;
        pe[g] === 0 ? A(
          null,
          fe,
          a,
          Ms,
          p,
          _,
          v,
          x,
          y
        ) : ee && (I < 0 || g !== Os[I] ? ct(fe, a, Ms, 2) : I--);
      }
    }
  }, ct = (o, c, a, m, p = null) => {
    const { el: _, type: v, transition: x, children: y, shapeFlag: g } = o;
    if (g & 6) {
      ct(o.component.subTree, c, a, m);
      return;
    }
    if (g & 128) {
      o.suspense.move(c, a, m);
      return;
    }
    if (g & 64) {
      v.move(o, c, a, qe);
      return;
    }
    if (v === se) {
      n(_, c, a);
      for (let S = 0; S < y.length; S++)
        ct(y[S], c, a, m);
      n(o.anchor, c, a);
      return;
    }
    if (v === Gt) {
      B(o, c, a);
      return;
    }
    if (m !== 2 && g & 1 && x)
      if (m === 0)
        x.persisted && !_[Ut] ? n(_, c, a) : (x.beforeEnter(_), n(_, c, a), Z(() => x.enter(_), p));
      else {
        const { leave: S, delayLeave: T, afterLeave: E } = x, O = () => {
          o.ctx.isUnmounted ? r(_) : n(_, c, a);
        }, R = () => {
          const I = _._isLeaving || !!_[Ut];
          _._isLeaving && _[Ut](
            !0
            /* cancelled */
          ), x.persisted && !I ? O() : S(_, () => {
            O(), E && E();
          });
        };
        T ? T(_, O, R) : R();
      }
    else
      n(_, c, a);
  }, de = (o, c, a, m = !1, p = !1) => {
    const {
      type: _,
      props: v,
      ref: x,
      children: y,
      dynamicChildren: g,
      shapeFlag: w,
      patchFlag: S,
      dirs: T,
      cacheIndex: E,
      memo: O
    } = o;
    if ((S === -2 || g && g.hasOnce) && (p = !1), x != null && (Ve(), ke(x, null, a, o, !0), Be()), E != null && (!o.ctx || o.ctx === c) && (c.renderCache[E] = void 0), w & 256 && c.ctx.deactivate(o))
      return;
    const R = w & 1 && T, I = !et(o);
    let $;
    if (I && ($ = v && v.onVnodeBeforeUnmount) && ce($, c, o), w & 6)
      or(o.component, a, m);
    else {
      if (w & 128) {
        o.suspense.unmount(a, m);
        return;
      }
      R && Ee(o, null, c, "beforeUnmount"), w & 64 ? o.type.remove(
        o,
        c,
        a,
        qe,
        m
      ) : g && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !g.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (_ !== se || S > 0 && S & 64) ? We(
        g,
        c,
        a,
        !1,
        !0
      ) : (_ === se && S & 384 || !p && w & 16) && We(y, c, a), m && Ts(o);
    }
    const U = O != null && E == null;
    (I && ($ = v && v.onVnodeUnmounted) || R || U) && Z(() => {
      $ && ce($, c, o), R && Ee(o, null, c, "unmounted"), U && (o.el = null);
    }, a);
  }, Ts = (o) => {
    const { type: c, el: a, anchor: m, transition: p } = o, _ = c === se;
    if (_ && !p) {
      Cs(a, m);
      return;
    }
    if (c === Gt) {
      z(o), p && !p.persisted && p.afterLeave && p.afterLeave();
      return;
    }
    const v = _ ? es(o) : o, x = () => {
      _ ? b(a) && Cs(a, m) : r(a), p && !p.persisted && p.afterLeave && p.afterLeave();
    };
    if (v && v.shapeFlag & 1 && p && !p.persisted) {
      const { leave: y, delayLeave: g } = p, w = v.el, S = () => y(w, x);
      g ? g(w, x, S) : S();
    } else
      x();
  }, Cs = (o, c) => {
    let a;
    for (; o !== c; )
      a = C(o), r(o), o = a;
    r(c);
  }, or = (o, c, a) => {
    const { bum: m, scope: p, job: _, subTree: v, um: x, m: y, a: g } = o;
    Ws(y), Ws(g), m && Ht(m), p.stop(), _ ? (_.flags |= 8, de(v, o, c, a)) : v && (v.transition = o.vnode.transition, de(v, o, c, a)), x && Z(x, c);
    const w = () => {
      o.isUnmounted = !0;
    };
    w.flags = 16, Z(w, c);
  }, We = (o, c, a, m = !1, p = !1, _ = 0) => {
    for (let v = _; v < o.length; v++)
      de(o[v], c, a, m, p);
  }, ut = (o) => {
    if (o.shapeFlag & 6)
      return ut(o.component.subTree);
    if (o.shapeFlag & 128)
      return o.suspense.next();
    const c = C(o.anchor || o.el), a = c && c[ti];
    return a ? C(a) : c;
  }, Es = (o, c, a) => {
    const m = o && c._vnode ? void 0 : o && o.component ? o.component.uid : Ni();
    kr(() => {
      o == null ? c._vnode && de(c._vnode, null, null, !0) : A(
        c._vnode || null,
        o,
        c,
        null,
        null,
        null,
        a
      ), c._vnode = o;
    }, m);
  }, qe = {
    p: A,
    um: de,
    m: ct,
    r: Ts,
    mt: vs,
    mc: Le,
    pc: Lt,
    pbc: Dt,
    n: ut,
    o: e
  };
  return {
    render: Es,
    hydrate: void 0,
    createApp: oi(Es)
  };
}
function qt({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function Oe({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function wi(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Wn(e, t, s = !1) {
  const n = e.children, r = t.children;
  if (M(n) && M(r))
    for (let i = 0; i < n.length; i++) {
      const l = n[i];
      let f = r[i];
      f.shapeFlag & 1 && !f.dynamicChildren && ((f.patchFlag <= 0 || f.patchFlag === 32) && (f = r[i] = me(r[i]), f.el = l.el), !s && f.patchFlag !== -2 && Wn(l, f)), f.type === Ft && (f.patchFlag === -1 && (f = r[i] = me(f)), f.el = l.el), f.type === xe && !f.el && (f.el = l.el);
    }
}
function Ti(e) {
  const t = e.slice(), s = [0];
  let n, r, i, l, f;
  const u = e.length;
  for (n = 0; n < u; n++) {
    const h = e[n];
    if (h !== 0) {
      if (r = s[s.length - 1], e[r] < h) {
        t[n] = r, s.push(n);
        continue;
      }
      for (i = 0, l = s.length - 1; i < l; )
        f = i + l >> 1, e[s[f]] < h ? i = f + 1 : l = f;
      h < e[s[i]] && (i > 0 && (t[n] = s[i - 1]), s[i] = n);
    }
  }
  for (i = s.length, l = s[i - 1]; i-- > 0; )
    s[i] = l, l = t[l];
  return s;
}
function qn(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : qn(t);
}
function Ws(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function st(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return st(t.subTree);
  const s = e.suspense;
  return s && s.activeBranch ? st(s.activeBranch) : null;
}
const Gn = (e) => e.__isSuspense, Ci = /* @__PURE__ */ Symbol("_deferredEnter");
function Ei(e, t) {
  t && t.pendingBranch ? M(e) ? t.effects.push(...e) : t.effects.push(e) : Qr(e);
}
const se = /* @__PURE__ */ Symbol.for("v-fgt"), Ft = /* @__PURE__ */ Symbol.for("v-txt"), xe = /* @__PURE__ */ Symbol.for("v-cmt"), Gt = /* @__PURE__ */ Symbol.for("v-stc"), Ie = [];
let k = null;
function Oi(e = !1) {
  Ie.push(k = e ? null : []);
}
function Jn() {
  Ie.pop(), k = Ie[Ie.length - 1] || null;
}
let it = 1;
function qs(e, t = !1) {
  it += e, e < 0 && k && t && (k.hasOnce = !0);
}
function Ai(e) {
  return e.dynamicChildren = it > 0 ? k || Me : null, Jn(), it > 0 && k && k.push(e), e;
}
function Mi(e, t, s, n, r, i) {
  return Ai(
    zn(
      e,
      t,
      s,
      n,
      r,
      i,
      !0
    )
  );
}
function ms(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Je(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Yn = ({ key: e }) => e ?? null, pt = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? K(e) || /* @__PURE__ */ ie(e) || H(e) ? { i: ye, r: e, k: t, f: !!s } : e : null);
function zn(e, t = null, s = null, n = 0, r = null, i = e === se ? 0 : 1, l = !1, f = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Yn(t),
    ref: t && pt(t),
    scopeId: In,
    slotScopeIds: null,
    children: s,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: n,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: ye
  };
  return f ? (yt(u, s), i & 128 && e.normalize(u)) : s && (u.shapeFlag |= K(s) ? 8 : 16), it > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  k && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && k.push(u), u;
}
const Fe = Pi;
function Pi(e, t = null, s = null, n = 0, r = null, i = !1) {
  if ((!e || e === ri) && (e = xe), ms(e)) {
    const f = Ke(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && yt(f, s), it > 0 && !i && k && (f.shapeFlag & 6 ? k[k.indexOf(e)] = f : k.push(f)), f.patchFlag = -2, f;
  }
  if (Bi(e) && (e = e.__vccOpts), t) {
    t = Ii(t);
    let { class: f, style: u } = t;
    f && !K(f) && (t.class = Et(f)), V(u) && (/* @__PURE__ */ ps(u) && !M(u) && (u = le({}, u)), t.style = os(u));
  }
  const l = K(e) ? 1 : Gn(e) ? 128 : Pt(e) ? 64 : V(e) ? 4 : H(e) ? 2 : 0;
  return zn(
    e,
    t,
    s,
    n,
    r,
    l,
    i,
    !0
  );
}
function Ii(e) {
  return e ? /* @__PURE__ */ ps(e) ? le({}, e) : $n(e) ? le({}, e[er] || e) : e : null;
}
function Ke(e, t, s = !1, n = !1) {
  const { props: r, ref: i, patchFlag: l, children: f, transition: u } = e, h = t ? Ri(r || {}, t) : r, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: h,
    key: h && Yn(h),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && i ? M(i) ? i.concat(pt(t)) : [i, pt(t)] : pt(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: f,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== se ? l === -1 ? 16 : l | 16 : l,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: u,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Ke(e.ssContent),
    ssFallback: e.ssFallback && Ke(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return u && n && Qe(
    d,
    u.clone(d)
  ), d;
}
function Fi(e = " ", t = 0) {
  return Fe(Ft, null, e, t);
}
function he(e) {
  return e == null || typeof e == "boolean" ? Fe(xe) : M(e) ? Fe(
    se,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : ms(e) ? me(e) : Fe(Ft, null, String(e));
}
function me(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Ke(e);
}
function yt(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (M(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), yt(e, r()), r._c && (r._d = !0));
      return;
    } else {
      s = 32;
      const r = t._;
      !r && !$n(t) ? t._ctx = ye : r === 3 && ye && (ye.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (H(t)) {
    if (n & 65) {
      yt(e, { default: t });
      return;
    }
    t = { default: t, _ctx: ye }, s = 32;
  } else
    t = String(t), n & 64 ? (s = 16, t = [Fi(t)]) : s = 8;
  e.children = t, e.shapeFlag |= s;
}
function Ri(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const r in n)
      if (r === "class")
        t.class !== n.class && (t.class = Et([t.class, n.class]));
      else if (r === "style")
        t.style = os([t.style, n.style]);
      else if (St(r)) {
        const i = t[r], l = n[r];
        l && i !== l && !(M(i) && i.includes(l)) ? t[r] = i ? [].concat(i, l) : l : l == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !wt(r) && (t[r] = l);
      } else r !== "" && (t[r] = n[r]);
  }
  return t;
}
function ce(e, t, s, n = null) {
  Ce(e, t, 7, [
    s,
    n
  ]);
}
const Di = /* @__PURE__ */ Dn();
let Xn = 0;
function Ni() {
  return Xn;
}
function Li(e, t, s) {
  const n = e.type, r = (t ? t.appContext : e.appContext) || Di, i = {
    uid: Xn++,
    vnode: e,
    type: n,
    parent: t,
    appContext: r,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Tr(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(r.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: mi(n, r),
    emitsOptions: ui(n, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: j,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: j,
    data: j,
    props: j,
    attrs: j,
    slots: j,
    refs: j,
    setupState: j,
    setupContext: null,
    // suspense related
    suspense: s,
    suspenseId: s ? s.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = ci.bind(null, i), e.ce && e.ce(i), i;
}
let xt = null, vt, lt;
{
  const e = Ct(), t = (s, n) => {
    let r;
    return (r = e[s]) || (r = e[s] = []), r.push(n), (i) => {
      r.length > 1 ? r.forEach((l) => l(i)) : r[0](i);
    };
  };
  vt = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => xt = s
  ), lt = t(
    "__VUE_SSR_SETTERS__",
    (s) => s
  );
}
const Zn = (e) => {
  const t = xt;
  return vt(e), e.scope.on(), () => {
    e.scope.off(), vt(t);
  };
}, Gs = () => {
  xt && xt.scope.off(), vt(null);
};
function Qn(e) {
  return e.vnode.shapeFlag & 4;
}
function ji(e, t = !1, s = !1) {
  t && lt(t);
  const { props: n, children: r } = e.vnode, i = Qn(e);
  gi(e, n, i, t), yi(e, r, s || t);
  const l = i ? Hi(e, t) : void 0;
  return t && lt(!1), l;
}
function Hi(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ii);
  const { setup: n } = s;
  if (n) {
    Ve();
    const r = e.setupContext = n.length > 1 ? Vi(e) : null, i = Zn(e), l = ft(
      n,
      e,
      0,
      [
        e.props,
        r
      ]
    ), f = on(l);
    if (Be(), i(), (f || e.sp) && !et(e) && ni(e), f) {
      if (l.then(Gs, Gs), t)
        return l.then((u) => {
          lt(!0);
          try {
            Js(e, u, t);
          } finally {
            lt(!1);
          }
        }).catch((u) => {
          Mt(u, e, 0, void 0, !0), e.ssrRender = (h, d) => d("<!---->");
        });
      e.asyncDep = l;
    } else
      Js(e, l);
  } else
    kn(e);
}
function Js(e, t, s) {
  H(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : V(t) && (e.setupState = Tn(t)), kn(e);
}
function kn(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || is);
}
const er = /* @__PURE__ */ Symbol(), $i = {
  get(e, t) {
    return G(e, "get", ""), t === er ? e : e[t];
  }
};
function Vi(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, $i),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function bs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Tn(Gr(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in tt)
        return tt[s](e);
    },
    has(t, s) {
      return s in t || s in tt;
    }
  })) : e.proxy;
}
function Bi(e) {
  return H(e) && "__vccOpts" in e;
}
const Ki = "3.5.46";
let ns;
const Ys = typeof window < "u" && window.trustedTypes;
if (Ys)
  try {
    ns = /* @__PURE__ */ Ys.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const tr = ns ? (e) => ns.createHTML(e) : (e) => e, Ui = "http://www.w3.org/2000/svg", Wi = "http://www.w3.org/1998/Math/MathML", _e = typeof document < "u" ? document : null, zs = _e && /* @__PURE__ */ _e.createElement("template"), qi = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const r = t === "svg" ? _e.createElementNS(Ui, e) : t === "mathml" ? _e.createElementNS(Wi, e) : s ? _e.createElement(e, { is: s }) : _e.createElement(e);
    return e === "select" && n && n.multiple != null && r.setAttribute("multiple", n.multiple), r;
  },
  createText: (e) => _e.createTextNode(e),
  createComment: (e) => _e.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => _e.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, s, n, r, i) {
    const l = s ? s.previousSibling : t.lastChild;
    if (r && (r === i || r.nextSibling))
      for (; t.insertBefore(r.cloneNode(!0), s), !(r === i || !(r = r.nextSibling)); )
        ;
    else {
      zs.innerHTML = tr(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const f = zs.content;
      if (n === "svg" || n === "mathml") {
        const u = f.firstChild;
        for (; u.firstChild; )
          f.appendChild(u.firstChild);
        f.removeChild(u);
      }
      t.insertBefore(f, s);
    }
    return [
      // first
      l ? l.nextSibling : t.firstChild,
      // last
      s ? s.previousSibling : t.lastChild
    ];
  }
}, Gi = /* @__PURE__ */ Symbol("_vtc");
function Ji(e, t, s) {
  const n = e[Gi];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const Xs = /* @__PURE__ */ Symbol("_vod"), Yi = /* @__PURE__ */ Symbol("_vsh"), zi = /* @__PURE__ */ Symbol(""), Xi = /(?:^|;)\s*display\s*:/;
function Zi(e, t, s) {
  const n = e.style, r = K(s);
  let i = !1;
  if (s && !r) {
    if (t)
      if (K(t))
        for (const l of t.split(";")) {
          const f = l.slice(0, l.indexOf(":")).trim();
          s[f] == null && Ye(n, f, "");
        }
      else
        for (const l in t)
          s[l] == null && Ye(n, l, "");
    for (const l in s) {
      l === "display" && (i = !0);
      const f = s[l];
      f != null ? ki(
        e,
        l,
        !K(t) && t ? t[l] : void 0,
        f
      ) || Ye(n, l, f) : Ye(n, l, "");
    }
  } else if (r) {
    if (t !== s) {
      const l = n[zi];
      l && (s += ";" + l), n.cssText = s, i = Xi.test(s);
    }
  } else t && e.removeAttribute("style");
  Xs in e && ((!r || t !== s) && (e[Xs] = i ? n.display : ""), e[Yi] && (n.display = "none"));
}
const dt = /\s*!important$/;
function Ye(e, t, s) {
  if (M(s))
    s.forEach((n) => Ye(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    dt.test(s) ? e.setProperty(t, s.replace(dt, ""), "important") : e.setProperty(t, s);
  else {
    const n = Qi(e, t);
    dt.test(s) ? e.setProperty(
      Ne(n),
      s.replace(dt, ""),
      "important"
    ) : e[n] = s;
  }
}
const Zs = ["Webkit", "Moz", "ms"], Jt = {};
function Qi(e, t) {
  const s = Jt[t];
  if (s)
    return s;
  let n = ne(t);
  if (n !== "filter" && n in e)
    return Jt[t] = n;
  n = fn(n);
  for (let r = 0; r < Zs.length; r++) {
    const i = Zs[r] + n;
    if (i in e)
      return Jt[t] = i;
  }
  return t;
}
function ki(e, t, s, n) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && K(n) && s === n;
}
const Qs = "http://www.w3.org/1999/xlink";
function ks(e, t, s, n, r, i = vr(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(Qs, t.slice(6, t.length)) : e.setAttributeNS(Qs, t, s) : s == null || i && !un(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Se(s) ? String(s) : s
  );
}
function en(e, t, s, n, r) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? tr(s) : s);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const f = i === "OPTION" ? e.getAttribute("value") || "" : e.value, u = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (f !== u || !("_value" in e)) && (e.value = u), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let l = !1;
  if (s === "" || s == null) {
    const f = typeof e[t];
    f === "boolean" ? s = un(s) : s == null && f === "string" ? (s = "", l = !0) : f === "number" && (s = 0, l = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  l && e.removeAttribute(r || t);
}
function el(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function tl(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const tn = /* @__PURE__ */ Symbol("_vei");
function sl(e, t, s, n, r = null) {
  const i = e[tn] || (e[tn] = {}), l = i[t];
  if (n && l)
    l.value = n;
  else {
    const [f, u] = il(t);
    if (n) {
      const h = i[t] = fl(
        n,
        r
      );
      el(e, f, h, u);
    } else l && (tl(e, f, l, u), i[t] = void 0);
  }
}
const nl = /(Once|Passive|Capture)$/, rl = /^on:?(?:Once|Passive|Capture)$/;
function il(e) {
  let t, s;
  for (; (s = e.match(nl)) && !rl.test(e); )
    t || (t = {}), e = e.slice(0, e.length - s[1].length), t[s[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Ne(e.slice(2)), t];
}
let Yt = 0;
const ll = /* @__PURE__ */ Promise.resolve(), ol = () => Yt || (ll.then(() => Yt = 0), Yt = Date.now());
function fl(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    const r = s.value;
    if (M(r)) {
      const i = n.stopImmediatePropagation;
      n.stopImmediatePropagation = () => {
        i.call(n), n._stopped = !0;
      };
      const l = r.slice(), f = [n];
      for (let u = 0; u < l.length && !n._stopped; u++) {
        const h = l[u];
        h && Ce(
          h,
          t,
          5,
          f
        );
      }
    } else
      Ce(
        r,
        t,
        5,
        [n]
      );
  };
  return s.value = e, s.attached = ol(), s;
}
const sn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, cl = (e, t, s, n, r, i) => {
  const l = r === "svg";
  t === "class" ? Ji(e, n, l) : t === "style" ? Zi(e, s, n) : St(t) ? wt(t) || sl(e, t, s, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : ul(e, t, n, l)) ? (en(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ks(e, t, n, l, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (al(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !K(n))) ? en(e, ne(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), ks(e, t, n, l));
};
function ul(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && sn(t) && H(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return sn(t) && K(s) ? !1 : t in e;
}
function al(e, t) {
  const s = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!s)
    return !1;
  const n = ne(t);
  return Array.isArray(s) ? s.some((r) => ne(r) === n) : Object.keys(s).some((r) => ne(r) === n);
}
const hl = /* @__PURE__ */ le({ patchProp: cl }, qi);
let nn;
function dl() {
  return nn || (nn = vi(hl));
}
const pl = ((...e) => {
  const t = dl().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const r = _l(n);
    if (!r) return;
    const i = t._component;
    !H(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const l = s(r, !1, gl(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), l;
  }, t;
});
function gl(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function _l(e) {
  return K(e) ? document.querySelector(e) : e;
}
const ml = (e, t) => {
  const s = e.__vccOpts || e;
  for (const [n, r] of t)
    s[n] = r;
  return s;
}, bl = {}, yl = {
  class: /* @__PURE__ */ Et([
    "border-beam animate-border-beam pointer-events-none absolute inset-[0px] rounded-[inherit]",
    "mask-intersect! [mask-clip:padding-box,border-box]! [border:calc(var(--border-width)*1px)_solid_transparent]",
    "[mask:linear-gradient(transparent,transparent),linear-gradient(white,white)]",
    "[&::after]:absolute [&::after]:aspect-square [&::after]:w-[calc(var(--size)*1px)] [&::after]:[animation-delay:var(--delay)]",
    "[&::after]:[background:linear-gradient(to_left,var(--color-from),var(--color-to),transparent)]",
    "[&::after]:[offset-anchor:calc(var(--anchor)*1%)_50%] [&::after]:[offset-path:rect(0_auto_auto_0_round_calc(var(--size)*1px))]"
  ])
};
function xl(e, t) {
  return Oi(), Mi("div", yl);
}
const vl = /* @__PURE__ */ ml(bl, [["render", xl]]), rn = document.getElementById("inspira-connection");
rn && pl(vl).mount(rn);
