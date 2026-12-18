function Hf(s, c) {
  for (var u = 0; u < c.length; u++) {
    const p = c[u];
    if (typeof p != "string" && !Array.isArray(p)) {
      for (const h in p)
        if (h !== "default" && !(h in s)) {
          const w = Object.getOwnPropertyDescriptor(p, h);
          w &&
            Object.defineProperty(
              s,
              h,
              w.get ? w : { enumerable: !0, get: () => p[h] },
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(s, Symbol.toStringTag, { value: "Module" }),
  );
}
(function () {
  const c = document.createElement("link").relList;
  if (c && c.supports && c.supports("modulepreload")) return;
  for (const h of document.querySelectorAll('link[rel="modulepreload"]')) p(h);
  new MutationObserver((h) => {
    for (const w of h)
      if (w.type === "childList")
        for (const k of w.addedNodes)
          k.tagName === "LINK" && k.rel === "modulepreload" && p(k);
  }).observe(document, { childList: !0, subtree: !0 });
  function u(h) {
    const w = {};
    return (
      h.integrity && (w.integrity = h.integrity),
      h.referrerPolicy && (w.referrerPolicy = h.referrerPolicy),
      h.crossOrigin === "use-credentials"
        ? (w.credentials = "include")
        : h.crossOrigin === "anonymous"
          ? (w.credentials = "omit")
          : (w.credentials = "same-origin"),
      w
    );
  }
  function p(h) {
    if (h.ep) return;
    h.ep = !0;
    const w = u(h);
    fetch(h.href, w);
  }
})();
function Mf(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default")
    ? s.default
    : s;
}
var Go = { exports: {} },
  Ir = {},
  Qo = { exports: {} },
  ne = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var tc;
function Df() {
  if (tc) return ne;
  tc = 1;
  var s = Symbol.for("react.element"),
    c = Symbol.for("react.portal"),
    u = Symbol.for("react.fragment"),
    p = Symbol.for("react.strict_mode"),
    h = Symbol.for("react.profiler"),
    w = Symbol.for("react.provider"),
    k = Symbol.for("react.context"),
    L = Symbol.for("react.forward_ref"),
    j = Symbol.for("react.suspense"),
    z = Symbol.for("react.memo"),
    R = Symbol.for("react.lazy"),
    I = Symbol.iterator;
  function M(g) {
    return g === null || typeof g != "object"
      ? null
      : ((g = (I && g[I]) || g["@@iterator"]),
        typeof g == "function" ? g : null);
  }
  var ee = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    V = Object.assign,
    B = {};
  function S(g, _, te) {
    ((this.props = g),
      (this.context = _),
      (this.refs = B),
      (this.updater = te || ee));
  }
  ((S.prototype.isReactComponent = {}),
    (S.prototype.setState = function (g, _) {
      if (typeof g != "object" && typeof g != "function" && g != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, g, _, "setState");
    }),
    (S.prototype.forceUpdate = function (g) {
      this.updater.enqueueForceUpdate(this, g, "forceUpdate");
    }));
  function $() {}
  $.prototype = S.prototype;
  function G(g, _, te) {
    ((this.props = g),
      (this.context = _),
      (this.refs = B),
      (this.updater = te || ee));
  }
  var Z = (G.prototype = new $());
  ((Z.constructor = G), V(Z, S.prototype), (Z.isPureReactComponent = !0));
  var q = Array.isArray,
    pe = Object.prototype.hasOwnProperty,
    je = { current: null },
    Ce = { key: !0, ref: !0, __self: !0, __source: !0 };
  function O(g, _, te) {
    var re,
      oe = {},
      ae = null,
      de = null;
    if (_ != null)
      for (re in (_.ref !== void 0 && (de = _.ref),
      _.key !== void 0 && (ae = "" + _.key),
      _))
        pe.call(_, re) && !Ce.hasOwnProperty(re) && (oe[re] = _[re]);
    var ue = arguments.length - 2;
    if (ue === 1) oe.children = te;
    else if (1 < ue) {
      for (var ge = Array(ue), Je = 0; Je < ue; Je++)
        ge[Je] = arguments[Je + 2];
      oe.children = ge;
    }
    if (g && g.defaultProps)
      for (re in ((ue = g.defaultProps), ue))
        oe[re] === void 0 && (oe[re] = ue[re]);
    return {
      $$typeof: s,
      type: g,
      key: ae,
      ref: de,
      props: oe,
      _owner: je.current,
    };
  }
  function J(g, _) {
    return {
      $$typeof: s,
      type: g.type,
      key: _,
      ref: g.ref,
      props: g.props,
      _owner: g._owner,
    };
  }
  function le(g) {
    return typeof g == "object" && g !== null && g.$$typeof === s;
  }
  function Oe(g) {
    var _ = { "=": "=0", ":": "=2" };
    return (
      "$" +
      g.replace(/[=:]/g, function (te) {
        return _[te];
      })
    );
  }
  var Ke = /\/+/g;
  function Xe(g, _) {
    return typeof g == "object" && g !== null && g.key != null
      ? Oe("" + g.key)
      : _.toString(36);
  }
  function st(g, _, te, re, oe) {
    var ae = typeof g;
    (ae === "undefined" || ae === "boolean") && (g = null);
    var de = !1;
    if (g === null) de = !0;
    else
      switch (ae) {
        case "string":
        case "number":
          de = !0;
          break;
        case "object":
          switch (g.$$typeof) {
            case s:
            case c:
              de = !0;
          }
      }
    if (de)
      return (
        (de = g),
        (oe = oe(de)),
        (g = re === "" ? "." + Xe(de, 0) : re),
        q(oe)
          ? ((te = ""),
            g != null && (te = g.replace(Ke, "$&/") + "/"),
            st(oe, _, te, "", function (Je) {
              return Je;
            }))
          : oe != null &&
            (le(oe) &&
              (oe = J(
                oe,
                te +
                  (!oe.key || (de && de.key === oe.key)
                    ? ""
                    : ("" + oe.key).replace(Ke, "$&/") + "/") +
                  g,
              )),
            _.push(oe)),
        1
      );
    if (((de = 0), (re = re === "" ? "." : re + ":"), q(g)))
      for (var ue = 0; ue < g.length; ue++) {
        ae = g[ue];
        var ge = re + Xe(ae, ue);
        de += st(ae, _, te, ge, oe);
      }
    else if (((ge = M(g)), typeof ge == "function"))
      for (g = ge.call(g), ue = 0; !(ae = g.next()).done;)
        ((ae = ae.value),
          (ge = re + Xe(ae, ue++)),
          (de += st(ae, _, te, ge, oe)));
    else if (ae === "object")
      throw (
        (_ = String(g)),
        Error(
          "Objects are not valid as a React child (found: " +
            (_ === "[object Object]"
              ? "object with keys {" + Object.keys(g).join(", ") + "}"
              : _) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return de;
  }
  function gt(g, _, te) {
    if (g == null) return g;
    var re = [],
      oe = 0;
    return (
      st(g, re, "", "", function (ae) {
        return _.call(te, ae, oe++);
      }),
      re
    );
  }
  function Be(g) {
    if (g._status === -1) {
      var _ = g._result;
      ((_ = _()),
        _.then(
          function (te) {
            (g._status === 0 || g._status === -1) &&
              ((g._status = 1), (g._result = te));
          },
          function (te) {
            (g._status === 0 || g._status === -1) &&
              ((g._status = 2), (g._result = te));
          },
        ),
        g._status === -1 && ((g._status = 0), (g._result = _)));
    }
    if (g._status === 1) return g._result.default;
    throw g._result;
  }
  var we = { current: null },
    b = { transition: null },
    K = {
      ReactCurrentDispatcher: we,
      ReactCurrentBatchConfig: b,
      ReactCurrentOwner: je,
    };
  function F() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (ne.Children = {
      map: gt,
      forEach: function (g, _, te) {
        gt(
          g,
          function () {
            _.apply(this, arguments);
          },
          te,
        );
      },
      count: function (g) {
        var _ = 0;
        return (
          gt(g, function () {
            _++;
          }),
          _
        );
      },
      toArray: function (g) {
        return (
          gt(g, function (_) {
            return _;
          }) || []
        );
      },
      only: function (g) {
        if (!le(g))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return g;
      },
    }),
    (ne.Component = S),
    (ne.Fragment = u),
    (ne.Profiler = h),
    (ne.PureComponent = G),
    (ne.StrictMode = p),
    (ne.Suspense = j),
    (ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = K),
    (ne.act = F),
    (ne.cloneElement = function (g, _, te) {
      if (g == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            g +
            ".",
        );
      var re = V({}, g.props),
        oe = g.key,
        ae = g.ref,
        de = g._owner;
      if (_ != null) {
        if (
          (_.ref !== void 0 && ((ae = _.ref), (de = je.current)),
          _.key !== void 0 && (oe = "" + _.key),
          g.type && g.type.defaultProps)
        )
          var ue = g.type.defaultProps;
        for (ge in _)
          pe.call(_, ge) &&
            !Ce.hasOwnProperty(ge) &&
            (re[ge] = _[ge] === void 0 && ue !== void 0 ? ue[ge] : _[ge]);
      }
      var ge = arguments.length - 2;
      if (ge === 1) re.children = te;
      else if (1 < ge) {
        ue = Array(ge);
        for (var Je = 0; Je < ge; Je++) ue[Je] = arguments[Je + 2];
        re.children = ue;
      }
      return {
        $$typeof: s,
        type: g.type,
        key: oe,
        ref: ae,
        props: re,
        _owner: de,
      };
    }),
    (ne.createContext = function (g) {
      return (
        (g = {
          $$typeof: k,
          _currentValue: g,
          _currentValue2: g,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (g.Provider = { $$typeof: w, _context: g }),
        (g.Consumer = g)
      );
    }),
    (ne.createElement = O),
    (ne.createFactory = function (g) {
      var _ = O.bind(null, g);
      return ((_.type = g), _);
    }),
    (ne.createRef = function () {
      return { current: null };
    }),
    (ne.forwardRef = function (g) {
      return { $$typeof: L, render: g };
    }),
    (ne.isValidElement = le),
    (ne.lazy = function (g) {
      return { $$typeof: R, _payload: { _status: -1, _result: g }, _init: Be };
    }),
    (ne.memo = function (g, _) {
      return { $$typeof: z, type: g, compare: _ === void 0 ? null : _ };
    }),
    (ne.startTransition = function (g) {
      var _ = b.transition;
      b.transition = {};
      try {
        g();
      } finally {
        b.transition = _;
      }
    }),
    (ne.unstable_act = F),
    (ne.useCallback = function (g, _) {
      return we.current.useCallback(g, _);
    }),
    (ne.useContext = function (g) {
      return we.current.useContext(g);
    }),
    (ne.useDebugValue = function () {}),
    (ne.useDeferredValue = function (g) {
      return we.current.useDeferredValue(g);
    }),
    (ne.useEffect = function (g, _) {
      return we.current.useEffect(g, _);
    }),
    (ne.useId = function () {
      return we.current.useId();
    }),
    (ne.useImperativeHandle = function (g, _, te) {
      return we.current.useImperativeHandle(g, _, te);
    }),
    (ne.useInsertionEffect = function (g, _) {
      return we.current.useInsertionEffect(g, _);
    }),
    (ne.useLayoutEffect = function (g, _) {
      return we.current.useLayoutEffect(g, _);
    }),
    (ne.useMemo = function (g, _) {
      return we.current.useMemo(g, _);
    }),
    (ne.useReducer = function (g, _, te) {
      return we.current.useReducer(g, _, te);
    }),
    (ne.useRef = function (g) {
      return we.current.useRef(g);
    }),
    (ne.useState = function (g) {
      return we.current.useState(g);
    }),
    (ne.useSyncExternalStore = function (g, _, te) {
      return we.current.useSyncExternalStore(g, _, te);
    }),
    (ne.useTransition = function () {
      return we.current.useTransition();
    }),
    (ne.version = "18.3.1"),
    ne
  );
}
var nc;
function ia() {
  return (nc || ((nc = 1), (Qo.exports = Df())), Qo.exports);
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var rc;
function Ff() {
  if (rc) return Ir;
  rc = 1;
  var s = ia(),
    c = Symbol.for("react.element"),
    u = Symbol.for("react.fragment"),
    p = Object.prototype.hasOwnProperty,
    h = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    w = { key: !0, ref: !0, __self: !0, __source: !0 };
  function k(L, j, z) {
    var R,
      I = {},
      M = null,
      ee = null;
    (z !== void 0 && (M = "" + z),
      j.key !== void 0 && (M = "" + j.key),
      j.ref !== void 0 && (ee = j.ref));
    for (R in j) p.call(j, R) && !w.hasOwnProperty(R) && (I[R] = j[R]);
    if (L && L.defaultProps)
      for (R in ((j = L.defaultProps), j)) I[R] === void 0 && (I[R] = j[R]);
    return {
      $$typeof: c,
      type: L,
      key: M,
      ref: ee,
      props: I,
      _owner: h.current,
    };
  }
  return ((Ir.Fragment = u), (Ir.jsx = k), (Ir.jsxs = k), Ir);
}
var lc;
function Af() {
  return (lc || ((lc = 1), (Go.exports = Ff())), Go.exports);
}
var o = Af(),
  N = ia();
const Uf = Mf(N),
  Bf = Hf({ __proto__: null, default: Uf }, [N]);
var $l = {},
  Yo = { exports: {} },
  Ye = {},
  Ko = { exports: {} },
  Xo = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ic;
function Wf() {
  return (
    ic ||
      ((ic = 1),
      (function (s) {
        function c(b, K) {
          var F = b.length;
          b.push(K);
          e: for (; 0 < F;) {
            var g = (F - 1) >>> 1,
              _ = b[g];
            if (0 < h(_, K)) ((b[g] = K), (b[F] = _), (F = g));
            else break e;
          }
        }
        function u(b) {
          return b.length === 0 ? null : b[0];
        }
        function p(b) {
          if (b.length === 0) return null;
          var K = b[0],
            F = b.pop();
          if (F !== K) {
            b[0] = F;
            e: for (var g = 0, _ = b.length, te = _ >>> 1; g < te;) {
              var re = 2 * (g + 1) - 1,
                oe = b[re],
                ae = re + 1,
                de = b[ae];
              if (0 > h(oe, F))
                ae < _ && 0 > h(de, oe)
                  ? ((b[g] = de), (b[ae] = F), (g = ae))
                  : ((b[g] = oe), (b[re] = F), (g = re));
              else if (ae < _ && 0 > h(de, F))
                ((b[g] = de), (b[ae] = F), (g = ae));
              else break e;
            }
          }
          return K;
        }
        function h(b, K) {
          var F = b.sortIndex - K.sortIndex;
          return F !== 0 ? F : b.id - K.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var w = performance;
          s.unstable_now = function () {
            return w.now();
          };
        } else {
          var k = Date,
            L = k.now();
          s.unstable_now = function () {
            return k.now() - L;
          };
        }
        var j = [],
          z = [],
          R = 1,
          I = null,
          M = 3,
          ee = !1,
          V = !1,
          B = !1,
          S = typeof setTimeout == "function" ? setTimeout : null,
          $ = typeof clearTimeout == "function" ? clearTimeout : null,
          G = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function Z(b) {
          for (var K = u(z); K !== null;) {
            if (K.callback === null) p(z);
            else if (K.startTime <= b)
              (p(z), (K.sortIndex = K.expirationTime), c(j, K));
            else break;
            K = u(z);
          }
        }
        function q(b) {
          if (((B = !1), Z(b), !V))
            if (u(j) !== null) ((V = !0), Be(pe));
            else {
              var K = u(z);
              K !== null && we(q, K.startTime - b);
            }
        }
        function pe(b, K) {
          ((V = !1), B && ((B = !1), $(O), (O = -1)), (ee = !0));
          var F = M;
          try {
            for (
              Z(K), I = u(j);
              I !== null && (!(I.expirationTime > K) || (b && !Oe()));
            ) {
              var g = I.callback;
              if (typeof g == "function") {
                ((I.callback = null), (M = I.priorityLevel));
                var _ = g(I.expirationTime <= K);
                ((K = s.unstable_now()),
                  typeof _ == "function"
                    ? (I.callback = _)
                    : I === u(j) && p(j),
                  Z(K));
              } else p(j);
              I = u(j);
            }
            if (I !== null) var te = !0;
            else {
              var re = u(z);
              (re !== null && we(q, re.startTime - K), (te = !1));
            }
            return te;
          } finally {
            ((I = null), (M = F), (ee = !1));
          }
        }
        var je = !1,
          Ce = null,
          O = -1,
          J = 5,
          le = -1;
        function Oe() {
          return !(s.unstable_now() - le < J);
        }
        function Ke() {
          if (Ce !== null) {
            var b = s.unstable_now();
            le = b;
            var K = !0;
            try {
              K = Ce(!0, b);
            } finally {
              K ? Xe() : ((je = !1), (Ce = null));
            }
          } else je = !1;
        }
        var Xe;
        if (typeof G == "function")
          Xe = function () {
            G(Ke);
          };
        else if (typeof MessageChannel < "u") {
          var st = new MessageChannel(),
            gt = st.port2;
          ((st.port1.onmessage = Ke),
            (Xe = function () {
              gt.postMessage(null);
            }));
        } else
          Xe = function () {
            S(Ke, 0);
          };
        function Be(b) {
          ((Ce = b), je || ((je = !0), Xe()));
        }
        function we(b, K) {
          O = S(function () {
            b(s.unstable_now());
          }, K);
        }
        ((s.unstable_IdlePriority = 5),
          (s.unstable_ImmediatePriority = 1),
          (s.unstable_LowPriority = 4),
          (s.unstable_NormalPriority = 3),
          (s.unstable_Profiling = null),
          (s.unstable_UserBlockingPriority = 2),
          (s.unstable_cancelCallback = function (b) {
            b.callback = null;
          }),
          (s.unstable_continueExecution = function () {
            V || ee || ((V = !0), Be(pe));
          }),
          (s.unstable_forceFrameRate = function (b) {
            0 > b || 125 < b
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (J = 0 < b ? Math.floor(1e3 / b) : 5);
          }),
          (s.unstable_getCurrentPriorityLevel = function () {
            return M;
          }),
          (s.unstable_getFirstCallbackNode = function () {
            return u(j);
          }),
          (s.unstable_next = function (b) {
            switch (M) {
              case 1:
              case 2:
              case 3:
                var K = 3;
                break;
              default:
                K = M;
            }
            var F = M;
            M = K;
            try {
              return b();
            } finally {
              M = F;
            }
          }),
          (s.unstable_pauseExecution = function () {}),
          (s.unstable_requestPaint = function () {}),
          (s.unstable_runWithPriority = function (b, K) {
            switch (b) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                b = 3;
            }
            var F = M;
            M = b;
            try {
              return K();
            } finally {
              M = F;
            }
          }),
          (s.unstable_scheduleCallback = function (b, K, F) {
            var g = s.unstable_now();
            switch (
              (typeof F == "object" && F !== null
                ? ((F = F.delay),
                  (F = typeof F == "number" && 0 < F ? g + F : g))
                : (F = g),
              b)
            ) {
              case 1:
                var _ = -1;
                break;
              case 2:
                _ = 250;
                break;
              case 5:
                _ = 1073741823;
                break;
              case 4:
                _ = 1e4;
                break;
              default:
                _ = 5e3;
            }
            return (
              (_ = F + _),
              (b = {
                id: R++,
                callback: K,
                priorityLevel: b,
                startTime: F,
                expirationTime: _,
                sortIndex: -1,
              }),
              F > g
                ? ((b.sortIndex = F),
                  c(z, b),
                  u(j) === null &&
                    b === u(z) &&
                    (B ? ($(O), (O = -1)) : (B = !0), we(q, F - g)))
                : ((b.sortIndex = _), c(j, b), V || ee || ((V = !0), Be(pe))),
              b
            );
          }),
          (s.unstable_shouldYield = Oe),
          (s.unstable_wrapCallback = function (b) {
            var K = M;
            return function () {
              var F = M;
              M = K;
              try {
                return b.apply(this, arguments);
              } finally {
                M = F;
              }
            };
          }));
      })(Xo)),
    Xo
  );
}
var oc;
function Vf() {
  return (oc || ((oc = 1), (Ko.exports = Wf())), Ko.exports);
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ac;
function $f() {
  if (ac) return Ye;
  ac = 1;
  var s = ia(),
    c = Vf();
  function u(e) {
    for (
      var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        n = 1;
      n < arguments.length;
      n++
    )
      t += "&args[]=" + encodeURIComponent(arguments[n]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var p = new Set(),
    h = {};
  function w(e, t) {
    (k(e, t), k(e + "Capture", t));
  }
  function k(e, t) {
    for (h[e] = t, e = 0; e < t.length; e++) p.add(t[e]);
  }
  var L = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    j = Object.prototype.hasOwnProperty,
    z =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    R = {},
    I = {};
  function M(e) {
    return j.call(I, e)
      ? !0
      : j.call(R, e)
        ? !1
        : z.test(e)
          ? (I[e] = !0)
          : ((R[e] = !0), !1);
  }
  function ee(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r
          ? !1
          : n !== null
            ? !n.acceptsBooleans
            : ((e = e.toLowerCase().slice(0, 5)),
              e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function V(e, t, n, r) {
    if (t === null || typeof t > "u" || ee(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null)
      switch (n.type) {
        case 3:
          return !t;
        case 4:
          return t === !1;
        case 5:
          return isNaN(t);
        case 6:
          return isNaN(t) || 1 > t;
      }
    return !1;
  }
  function B(e, t, n, r, l, i, a) {
    ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
      (this.attributeName = r),
      (this.attributeNamespace = l),
      (this.mustUseProperty = n),
      (this.propertyName = e),
      (this.type = t),
      (this.sanitizeURL = i),
      (this.removeEmptyString = a));
  }
  var S = {};
  ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      S[e] = new B(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      S[t] = new B(t, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (e) {
        S[e] = new B(e, 2, !1, e.toLowerCase(), null, !1, !1);
      },
    ),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      S[e] = new B(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        S[e] = new B(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      S[e] = new B(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      S[e] = new B(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      S[e] = new B(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      S[e] = new B(e, 5, !1, e.toLowerCase(), null, !1, !1);
    }));
  var $ = /[\-:]([a-z])/g;
  function G(e) {
    return e[1].toUpperCase();
  }
  ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace($, G);
      S[t] = new B(t, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace($, G);
        S[t] = new B(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace($, G);
      S[t] = new B(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      S[e] = new B(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    (S.xlinkHref = new B(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      S[e] = new B(e, 1, !1, e.toLowerCase(), null, !0, !0);
    }));
  function Z(e, t, n, r) {
    var l = S.hasOwnProperty(t) ? S[t] : null;
    (l !== null
      ? l.type !== 0
      : r ||
        !(2 < t.length) ||
        (t[0] !== "o" && t[0] !== "O") ||
        (t[1] !== "n" && t[1] !== "N")) &&
      (V(t, n, l, r) && (n = null),
      r || l === null
        ? M(t) &&
          (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
        : l.mustUseProperty
          ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
          : ((t = l.attributeName),
            (r = l.attributeNamespace),
            n === null
              ? e.removeAttribute(t)
              : ((l = l.type),
                (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
                r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var q = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    pe = Symbol.for("react.element"),
    je = Symbol.for("react.portal"),
    Ce = Symbol.for("react.fragment"),
    O = Symbol.for("react.strict_mode"),
    J = Symbol.for("react.profiler"),
    le = Symbol.for("react.provider"),
    Oe = Symbol.for("react.context"),
    Ke = Symbol.for("react.forward_ref"),
    Xe = Symbol.for("react.suspense"),
    st = Symbol.for("react.suspense_list"),
    gt = Symbol.for("react.memo"),
    Be = Symbol.for("react.lazy"),
    we = Symbol.for("react.offscreen"),
    b = Symbol.iterator;
  function K(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (b && e[b]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var F = Object.assign,
    g;
  function _(e) {
    if (g === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        g = (t && t[1]) || "";
      }
    return (
      `
` +
      g +
      e
    );
  }
  var te = !1;
  function re(e, t) {
    if (!e || te) return "";
    te = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t)
        if (
          ((t = function () {
            throw Error();
          }),
          Object.defineProperty(t.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(t, []);
          } catch (y) {
            var r = y;
          }
          Reflect.construct(e, [], t);
        } else {
          try {
            t.call();
          } catch (y) {
            r = y;
          }
          e.call(t.prototype);
        }
      else {
        try {
          throw Error();
        } catch (y) {
          r = y;
        }
        e();
      }
    } catch (y) {
      if (y && r && typeof y.stack == "string") {
        for (
          var l = y.stack.split(`
`),
            i = r.stack.split(`
`),
            a = l.length - 1,
            d = i.length - 1;
          1 <= a && 0 <= d && l[a] !== i[d];
        )
          d--;
        for (; 1 <= a && 0 <= d; a--, d--)
          if (l[a] !== i[d]) {
            if (a !== 1 || d !== 1)
              do
                if ((a--, d--, 0 > d || l[a] !== i[d])) {
                  var f =
                    `
` + l[a].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      f.includes("<anonymous>") &&
                      (f = f.replace("<anonymous>", e.displayName)),
                    f
                  );
                }
              while (1 <= a && 0 <= d);
            break;
          }
      }
    } finally {
      ((te = !1), (Error.prepareStackTrace = n));
    }
    return (e = e ? e.displayName || e.name : "") ? _(e) : "";
  }
  function oe(e) {
    switch (e.tag) {
      case 5:
        return _(e.type);
      case 16:
        return _("Lazy");
      case 13:
        return _("Suspense");
      case 19:
        return _("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((e = re(e.type, !1)), e);
      case 11:
        return ((e = re(e.type.render, !1)), e);
      case 1:
        return ((e = re(e.type, !0)), e);
      default:
        return "";
    }
  }
  function ae(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Ce:
        return "Fragment";
      case je:
        return "Portal";
      case J:
        return "Profiler";
      case O:
        return "StrictMode";
      case Xe:
        return "Suspense";
      case st:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Oe:
          return (e.displayName || "Context") + ".Consumer";
        case le:
          return (e._context.displayName || "Context") + ".Provider";
        case Ke:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case gt:
          return (
            (t = e.displayName || null),
            t !== null ? t : ae(e.type) || "Memo"
          );
        case Be:
          ((t = e._payload), (e = e._init));
          try {
            return ae(e(t));
          } catch {}
      }
    return null;
  }
  function de(e) {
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
        return (
          (e = t.render),
          (e = e.displayName || e.name || ""),
          t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
        );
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
        return ae(t);
      case 8:
        return t === O ? "StrictMode" : "Mode";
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
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function ue(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ge(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Je(e) {
    var t = ge(e) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      r = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var l = n.get,
        i = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return l.call(this);
          },
          set: function (a) {
            ((r = "" + a), i.call(this, a));
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return r;
          },
          setValue: function (a) {
            r = "" + a;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function Or(e) {
    e._valueTracker || (e._valueTracker = Je(e));
  }
  function aa(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      r = "";
    return (
      e && (r = ge(e) ? (e.checked ? "true" : "false") : e.value),
      (e = r),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  function Hr(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Zl(e, t) {
    var n = t.checked;
    return F({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: n ?? e._wrapperState.initialChecked,
    });
  }
  function sa(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
      r = t.checked != null ? t.checked : t.defaultChecked;
    ((n = ue(t.value != null ? t.value : n)),
      (e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled:
          t.type === "checkbox" || t.type === "radio"
            ? t.checked != null
            : t.value != null,
      }));
  }
  function ua(e, t) {
    ((t = t.checked), t != null && Z(e, "checked", t, !1));
  }
  function ql(e, t) {
    ua(e, t);
    var n = ue(t.value),
      r = t.type;
    if (n != null)
      r === "number"
        ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
        : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    (t.hasOwnProperty("value")
      ? ei(e, t.type, n)
      : t.hasOwnProperty("defaultValue") && ei(e, t.type, ue(t.defaultValue)),
      t.checked == null &&
        t.defaultChecked != null &&
        (e.defaultChecked = !!t.defaultChecked));
  }
  function ca(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      ))
        return;
      ((t = "" + e._wrapperState.initialValue),
        n || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((n = e.name),
      n !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      n !== "" && (e.name = n));
  }
  function ei(e, t, n) {
    (t !== "number" || Hr(e.ownerDocument) !== e) &&
      (n == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Vn = Array.isArray;
  function gn(e, t, n, r) {
    if (((e = e.options), t)) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++)
        ((l = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== l && (e[n].selected = l),
          l && r && (e[n].defaultSelected = !0));
    } else {
      for (n = "" + ue(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          ((e[l].selected = !0), r && (e[l].defaultSelected = !0));
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ti(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(u(91));
    return F({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function da(e, t) {
    var n = t.value;
    if (n == null) {
      if (((n = t.children), (t = t.defaultValue), n != null)) {
        if (t != null) throw Error(u(92));
        if (Vn(n)) {
          if (1 < n.length) throw Error(u(93));
          n = n[0];
        }
        t = n;
      }
      (t == null && (t = ""), (n = t));
    }
    e._wrapperState = { initialValue: ue(n) };
  }
  function fa(e, t) {
    var n = ue(t.value),
      r = ue(t.defaultValue);
    (n != null &&
      ((n = "" + n),
      n !== e.value && (e.value = n),
      t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
      r != null && (e.defaultValue = "" + r));
  }
  function pa(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue &&
      t !== "" &&
      t !== null &&
      (e.value = t);
  }
  function ma(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ni(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? ma(t)
      : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : e;
  }
  var Mr,
    ha = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (t, n, r, l) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(t, n, r, l);
            });
          }
        : e;
    })(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
      else {
        for (
          Mr = Mr || document.createElement("div"),
            Mr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = Mr.firstChild;
          e.firstChild;
        )
          e.removeChild(e.firstChild);
        for (; t.firstChild;) e.appendChild(t.firstChild);
      }
    });
  function $n(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Gn = {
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
      strokeWidth: !0,
    },
    Fc = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Gn).forEach(function (e) {
    Fc.forEach(function (t) {
      ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Gn[t] = Gn[e]));
    });
  });
  function ga(e, t, n) {
    return t == null || typeof t == "boolean" || t === ""
      ? ""
      : n || typeof t != "number" || t === 0 || (Gn.hasOwnProperty(e) && Gn[e])
        ? ("" + t).trim()
        : t + "px";
  }
  function va(e, t) {
    e = e.style;
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        var r = n.indexOf("--") === 0,
          l = ga(n, t[n], r);
        (n === "float" && (n = "cssFloat"),
          r ? e.setProperty(n, l) : (e[n] = l));
      }
  }
  var Ac = F(
    { menuitem: !0 },
    {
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
      wbr: !0,
    },
  );
  function ri(e, t) {
    if (t) {
      if (Ac[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
        throw Error(u(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(u(60));
        if (
          typeof t.dangerouslySetInnerHTML != "object" ||
          !("__html" in t.dangerouslySetInnerHTML)
        )
          throw Error(u(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(u(62));
    }
  }
  function li(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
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
        return !0;
    }
  }
  var ii = null;
  function oi(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var ai = null,
    vn = null,
    xn = null;
  function xa(e) {
    if ((e = mr(e))) {
      if (typeof ai != "function") throw Error(u(280));
      var t = e.stateNode;
      t && ((t = ol(t)), ai(e.stateNode, e.type, t));
    }
  }
  function ya(e) {
    vn ? (xn ? xn.push(e) : (xn = [e])) : (vn = e);
  }
  function wa() {
    if (vn) {
      var e = vn,
        t = xn;
      if (((xn = vn = null), xa(e), t)) for (e = 0; e < t.length; e++) xa(t[e]);
    }
  }
  function ka(e, t) {
    return e(t);
  }
  function Sa() {}
  var si = !1;
  function ja(e, t, n) {
    if (si) return e(t, n);
    si = !0;
    try {
      return ka(e, t, n);
    } finally {
      ((si = !1), (vn !== null || xn !== null) && (Sa(), wa()));
    }
  }
  function Qn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = ol(n);
    if (r === null) return null;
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
        ((r = !r.disabled) ||
          ((e = e.type),
          (r = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !r));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(u(231, t, typeof n));
    return n;
  }
  var ui = !1;
  if (L)
    try {
      var Yn = {};
      (Object.defineProperty(Yn, "passive", {
        get: function () {
          ui = !0;
        },
      }),
        window.addEventListener("test", Yn, Yn),
        window.removeEventListener("test", Yn, Yn));
    } catch {
      ui = !1;
    }
  function Uc(e, t, n, r, l, i, a, d, f) {
    var y = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, y);
    } catch (C) {
      this.onError(C);
    }
  }
  var Kn = !1,
    Dr = null,
    Fr = !1,
    ci = null,
    Bc = {
      onError: function (e) {
        ((Kn = !0), (Dr = e));
      },
    };
  function Wc(e, t, n, r, l, i, a, d, f) {
    ((Kn = !1), (Dr = null), Uc.apply(Bc, arguments));
  }
  function Vc(e, t, n, r, l, i, a, d, f) {
    if ((Wc.apply(this, arguments), Kn)) {
      if (Kn) {
        var y = Dr;
        ((Kn = !1), (Dr = null));
      } else throw Error(u(198));
      Fr || ((Fr = !0), (ci = y));
    }
  }
  function tn(e) {
    var t = e,
      n = e;
    if (e.alternate) for (; t.return;) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (n = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function Na(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function Ea(e) {
    if (tn(e) !== e) throw Error(u(188));
  }
  function $c(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = tn(e)), t === null)) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ;) {
      var l = n.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (((r = l.return), r !== null)) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i;) {
          if (i === n) return (Ea(l), e);
          if (i === r) return (Ea(l), t);
          i = i.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== r.return) ((n = l), (r = i));
      else {
        for (var a = !1, d = l.child; d;) {
          if (d === n) {
            ((a = !0), (n = l), (r = i));
            break;
          }
          if (d === r) {
            ((a = !0), (r = l), (n = i));
            break;
          }
          d = d.sibling;
        }
        if (!a) {
          for (d = i.child; d;) {
            if (d === n) {
              ((a = !0), (n = i), (r = l));
              break;
            }
            if (d === r) {
              ((a = !0), (r = i), (n = l));
              break;
            }
            d = d.sibling;
          }
          if (!a) throw Error(u(189));
        }
      }
      if (n.alternate !== r) throw Error(u(190));
    }
    if (n.tag !== 3) throw Error(u(188));
    return n.stateNode.current === n ? e : t;
  }
  function _a(e) {
    return ((e = $c(e)), e !== null ? Ca(e) : null);
  }
  function Ca(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null;) {
      var t = Ca(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Pa = c.unstable_scheduleCallback,
    Ia = c.unstable_cancelCallback,
    Gc = c.unstable_shouldYield,
    Qc = c.unstable_requestPaint,
    Ne = c.unstable_now,
    Yc = c.unstable_getCurrentPriorityLevel,
    di = c.unstable_ImmediatePriority,
    Ta = c.unstable_UserBlockingPriority,
    Ar = c.unstable_NormalPriority,
    Kc = c.unstable_LowPriority,
    La = c.unstable_IdlePriority,
    Ur = null,
    vt = null;
  function Xc(e) {
    if (vt && typeof vt.onCommitFiberRoot == "function")
      try {
        vt.onCommitFiberRoot(Ur, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var ut = Math.clz32 ? Math.clz32 : qc,
    Jc = Math.log,
    Zc = Math.LN2;
  function qc(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Jc(e) / Zc) | 0)) | 0);
  }
  var Br = 64,
    Wr = 4194304;
  function Xn(e) {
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
        return e;
    }
  }
  function Vr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
      l = e.suspendedLanes,
      i = e.pingedLanes,
      a = n & 268435455;
    if (a !== 0) {
      var d = a & ~l;
      d !== 0 ? (r = Xn(d)) : ((i &= a), i !== 0 && (r = Xn(i)));
    } else ((a = n & ~l), a !== 0 ? (r = Xn(a)) : i !== 0 && (r = Xn(i)));
    if (r === 0) return 0;
    if (
      t !== 0 &&
      t !== r &&
      (t & l) === 0 &&
      ((l = r & -r), (i = t & -t), l >= i || (l === 16 && (i & 4194240) !== 0))
    )
      return t;
    if (((r & 4) !== 0 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
      for (e = e.entanglements, t &= r; 0 < t;)
        ((n = 31 - ut(t)), (l = 1 << n), (r |= e[n]), (t &= ~l));
    return r;
  }
  function ed(e, t) {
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
        return -1;
    }
  }
  function td(e, t) {
    for (
      var n = e.suspendedLanes,
        r = e.pingedLanes,
        l = e.expirationTimes,
        i = e.pendingLanes;
      0 < i;
    ) {
      var a = 31 - ut(i),
        d = 1 << a,
        f = l[a];
      (f === -1
        ? ((d & n) === 0 || (d & r) !== 0) && (l[a] = ed(d, t))
        : f <= t && (e.expiredLanes |= d),
        (i &= ~d));
    }
  }
  function fi(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function za() {
    var e = Br;
    return ((Br <<= 1), (Br & 4194240) === 0 && (Br = 64), e);
  }
  function pi(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Jn(e, t, n) {
    ((e.pendingLanes |= t),
      t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (t = 31 - ut(t)),
      (e[t] = n));
  }
  function nd(e, t) {
    var n = e.pendingLanes & ~t;
    ((e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= t),
      (e.mutableReadLanes &= t),
      (e.entangledLanes &= t),
      (t = e.entanglements));
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n;) {
      var l = 31 - ut(n),
        i = 1 << l;
      ((t[l] = 0), (r[l] = -1), (e[l] = -1), (n &= ~i));
    }
  }
  function mi(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n;) {
      var r = 31 - ut(n),
        l = 1 << r;
      ((l & t) | (e[r] & t) && (e[r] |= t), (n &= ~l));
    }
  }
  var ce = 0;
  function Ra(e) {
    return (
      (e &= -e),
      1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var ba,
    hi,
    Oa,
    Ha,
    Ma,
    gi = !1,
    $r = [],
    Lt = null,
    zt = null,
    Rt = null,
    Zn = new Map(),
    qn = new Map(),
    bt = [],
    rd =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function Da(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Lt = null;
        break;
      case "dragenter":
      case "dragleave":
        zt = null;
        break;
      case "mouseover":
      case "mouseout":
        Rt = null;
        break;
      case "pointerover":
      case "pointerout":
        Zn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        qn.delete(t.pointerId);
    }
  }
  function er(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: r,
          nativeEvent: i,
          targetContainers: [l],
        }),
        t !== null && ((t = mr(t)), t !== null && hi(t)),
        e)
      : ((e.eventSystemFlags |= r),
        (t = e.targetContainers),
        l !== null && t.indexOf(l) === -1 && t.push(l),
        e);
  }
  function ld(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return ((Lt = er(Lt, e, t, n, r, l)), !0);
      case "dragenter":
        return ((zt = er(zt, e, t, n, r, l)), !0);
      case "mouseover":
        return ((Rt = er(Rt, e, t, n, r, l)), !0);
      case "pointerover":
        var i = l.pointerId;
        return (Zn.set(i, er(Zn.get(i) || null, e, t, n, r, l)), !0);
      case "gotpointercapture":
        return (
          (i = l.pointerId),
          qn.set(i, er(qn.get(i) || null, e, t, n, r, l)),
          !0
        );
    }
    return !1;
  }
  function Fa(e) {
    var t = nn(e.target);
    if (t !== null) {
      var n = tn(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = Na(n)), t !== null)) {
            ((e.blockedOn = t),
              Ma(e.priority, function () {
                Oa(n);
              }));
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Gr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var n = xi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        ((ii = r), n.target.dispatchEvent(r), (ii = null));
      } else return ((t = mr(n)), t !== null && hi(t), (e.blockedOn = n), !1);
      t.shift();
    }
    return !0;
  }
  function Aa(e, t, n) {
    Gr(e) && n.delete(t);
  }
  function id() {
    ((gi = !1),
      Lt !== null && Gr(Lt) && (Lt = null),
      zt !== null && Gr(zt) && (zt = null),
      Rt !== null && Gr(Rt) && (Rt = null),
      Zn.forEach(Aa),
      qn.forEach(Aa));
  }
  function tr(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      gi ||
        ((gi = !0),
        c.unstable_scheduleCallback(c.unstable_NormalPriority, id)));
  }
  function nr(e) {
    function t(l) {
      return tr(l, e);
    }
    if (0 < $r.length) {
      tr($r[0], e);
      for (var n = 1; n < $r.length; n++) {
        var r = $r[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (
      Lt !== null && tr(Lt, e),
        zt !== null && tr(zt, e),
        Rt !== null && tr(Rt, e),
        Zn.forEach(t),
        qn.forEach(t),
        n = 0;
      n < bt.length;
      n++
    )
      ((r = bt[n]), r.blockedOn === e && (r.blockedOn = null));
    for (; 0 < bt.length && ((n = bt[0]), n.blockedOn === null);)
      (Fa(n), n.blockedOn === null && bt.shift());
  }
  var yn = q.ReactCurrentBatchConfig,
    Qr = !0;
  function od(e, t, n, r) {
    var l = ce,
      i = yn.transition;
    yn.transition = null;
    try {
      ((ce = 1), vi(e, t, n, r));
    } finally {
      ((ce = l), (yn.transition = i));
    }
  }
  function ad(e, t, n, r) {
    var l = ce,
      i = yn.transition;
    yn.transition = null;
    try {
      ((ce = 4), vi(e, t, n, r));
    } finally {
      ((ce = l), (yn.transition = i));
    }
  }
  function vi(e, t, n, r) {
    if (Qr) {
      var l = xi(e, t, n, r);
      if (l === null) (Oi(e, t, r, Yr, n), Da(e, r));
      else if (ld(l, e, t, n, r)) r.stopPropagation();
      else if ((Da(e, r), t & 4 && -1 < rd.indexOf(e))) {
        for (; l !== null;) {
          var i = mr(l);
          if (
            (i !== null && ba(i),
            (i = xi(e, t, n, r)),
            i === null && Oi(e, t, r, Yr, n),
            i === l)
          )
            break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else Oi(e, t, r, null, n);
    }
  }
  var Yr = null;
  function xi(e, t, n, r) {
    if (((Yr = null), (e = oi(r)), (e = nn(e)), e !== null))
      if (((t = tn(e)), t === null)) e = null;
      else if (((n = t.tag), n === 13)) {
        if (((e = Na(t)), e !== null)) return e;
        e = null;
      } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    return ((Yr = e), null);
  }
  function Ua(e) {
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
        switch (Yc()) {
          case di:
            return 1;
          case Ta:
            return 4;
          case Ar:
          case Kc:
            return 16;
          case La:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Ot = null,
    yi = null,
    Kr = null;
  function Ba() {
    if (Kr) return Kr;
    var e,
      t = yi,
      n = t.length,
      r,
      l = "value" in Ot ? Ot.value : Ot.textContent,
      i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++);
    var a = n - e;
    for (r = 1; r <= a && t[n - r] === l[i - r]; r++);
    return (Kr = l.slice(e, 1 < r ? 1 - r : void 0));
  }
  function Xr(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Jr() {
    return !0;
  }
  function Wa() {
    return !1;
  }
  function Ze(e) {
    function t(n, r, l, i, a) {
      ((this._reactName = n),
        (this._targetInst = l),
        (this.type = r),
        (this.nativeEvent = i),
        (this.target = a),
        (this.currentTarget = null));
      for (var d in e)
        e.hasOwnProperty(d) && ((n = e[d]), (this[d] = n ? n(i) : i[d]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? Jr
          : Wa),
        (this.isPropagationStopped = Wa),
        this
      );
    }
    return (
      F(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = Jr));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = Jr));
        },
        persist: function () {},
        isPersistent: Jr,
      }),
      t
    );
  }
  var wn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    wi = Ze(wn),
    rr = F({}, wn, { view: 0, detail: 0 }),
    sd = Ze(rr),
    ki,
    Si,
    lr,
    Zr = F({}, rr, {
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
      getModifierState: Ni,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== lr &&
              (lr && e.type === "mousemove"
                ? ((ki = e.screenX - lr.screenX), (Si = e.screenY - lr.screenY))
                : (Si = ki = 0),
              (lr = e)),
            ki);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Si;
      },
    }),
    Va = Ze(Zr),
    ud = F({}, Zr, { dataTransfer: 0 }),
    cd = Ze(ud),
    dd = F({}, rr, { relatedTarget: 0 }),
    ji = Ze(dd),
    fd = F({}, wn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    pd = Ze(fd),
    md = F({}, wn, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    hd = Ze(md),
    gd = F({}, wn, { data: 0 }),
    $a = Ze(gd),
    vd = {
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
      MozPrintableKey: "Unidentified",
    },
    xd = {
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
      224: "Meta",
    },
    yd = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function wd(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = yd[e])
        ? !!t[e]
        : !1;
  }
  function Ni() {
    return wd;
  }
  var kd = F({}, rr, {
      key: function (e) {
        if (e.key) {
          var t = vd[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = Xr(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? xd[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Ni,
      charCode: function (e) {
        return e.type === "keypress" ? Xr(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? Xr(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    Sd = Ze(kd),
    jd = F({}, Zr, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Ga = Ze(jd),
    Nd = F({}, rr, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Ni,
    }),
    Ed = Ze(Nd),
    _d = F({}, wn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Cd = Ze(_d),
    Pd = F({}, Zr, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Id = Ze(Pd),
    Td = [9, 13, 27, 32],
    Ei = L && "CompositionEvent" in window,
    ir = null;
  L && "documentMode" in document && (ir = document.documentMode);
  var Ld = L && "TextEvent" in window && !ir,
    Qa = L && (!Ei || (ir && 8 < ir && 11 >= ir)),
    Ya = " ",
    Ka = !1;
  function Xa(e, t) {
    switch (e) {
      case "keyup":
        return Td.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ja(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var kn = !1;
  function zd(e, t) {
    switch (e) {
      case "compositionend":
        return Ja(t);
      case "keypress":
        return t.which !== 32 ? null : ((Ka = !0), Ya);
      case "textInput":
        return ((e = t.data), e === Ya && Ka ? null : e);
      default:
        return null;
    }
  }
  function Rd(e, t) {
    if (kn)
      return e === "compositionend" || (!Ei && Xa(e, t))
        ? ((e = Ba()), (Kr = yi = Ot = null), (kn = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Qa && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var bd = {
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
    week: !0,
  };
  function Za(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!bd[e.type] : t === "textarea";
  }
  function qa(e, t, n, r) {
    (ya(r),
      (t = rl(t, "onChange")),
      0 < t.length &&
        ((n = new wi("onChange", "change", null, n, r)),
        e.push({ event: n, listeners: t })));
  }
  var or = null,
    ar = null;
  function Od(e) {
    vs(e, 0);
  }
  function qr(e) {
    var t = _n(e);
    if (aa(t)) return e;
  }
  function Hd(e, t) {
    if (e === "change") return t;
  }
  var es = !1;
  if (L) {
    var _i;
    if (L) {
      var Ci = "oninput" in document;
      if (!Ci) {
        var ts = document.createElement("div");
        (ts.setAttribute("oninput", "return;"),
          (Ci = typeof ts.oninput == "function"));
      }
      _i = Ci;
    } else _i = !1;
    es = _i && (!document.documentMode || 9 < document.documentMode);
  }
  function ns() {
    or && (or.detachEvent("onpropertychange", rs), (ar = or = null));
  }
  function rs(e) {
    if (e.propertyName === "value" && qr(ar)) {
      var t = [];
      (qa(t, ar, e, oi(e)), ja(Od, t));
    }
  }
  function Md(e, t, n) {
    e === "focusin"
      ? (ns(), (or = t), (ar = n), or.attachEvent("onpropertychange", rs))
      : e === "focusout" && ns();
  }
  function Dd(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return qr(ar);
  }
  function Fd(e, t) {
    if (e === "click") return qr(t);
  }
  function Ad(e, t) {
    if (e === "input" || e === "change") return qr(t);
  }
  function Ud(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var ct = typeof Object.is == "function" ? Object.is : Ud;
  function sr(e, t) {
    if (ct(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!j.call(t, l) || !ct(e[l], t[l])) return !1;
    }
    return !0;
  }
  function ls(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function is(e, t) {
    var n = ls(e);
    e = 0;
    for (var r; n;) {
      if (n.nodeType === 3) {
        if (((r = e + n.textContent.length), e <= t && r >= t))
          return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n;) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = ls(n);
    }
  }
  function os(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? os(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function as() {
    for (var e = window, t = Hr(); t instanceof e.HTMLIFrameElement;) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Hr(e.document);
    }
    return t;
  }
  function Pi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function Bd(e) {
    var t = as(),
      n = e.focusedElem,
      r = e.selectionRange;
    if (
      t !== n &&
      n &&
      n.ownerDocument &&
      os(n.ownerDocument.documentElement, n)
    ) {
      if (r !== null && Pi(n)) {
        if (
          ((t = r.start),
          (e = r.end),
          e === void 0 && (e = t),
          "selectionStart" in n)
        )
          ((n.selectionStart = t),
            (n.selectionEnd = Math.min(e, n.value.length)));
        else if (
          ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var l = n.textContent.length,
            i = Math.min(r.start, l);
          ((r = r.end === void 0 ? i : Math.min(r.end, l)),
            !e.extend && i > r && ((l = r), (r = i), (i = l)),
            (l = is(n, i)));
          var a = is(n, r);
          l &&
            a &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== l.node ||
              e.anchorOffset !== l.offset ||
              e.focusNode !== a.node ||
              e.focusOffset !== a.offset) &&
            ((t = t.createRange()),
            t.setStart(l.node, l.offset),
            e.removeAllRanges(),
            i > r
              ? (e.addRange(t), e.extend(a.node, a.offset))
              : (t.setEnd(a.node, a.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; (e = e.parentNode);)
        e.nodeType === 1 &&
          t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
        ((e = t[n]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top));
    }
  }
  var Wd = L && "documentMode" in document && 11 >= document.documentMode,
    Sn = null,
    Ii = null,
    ur = null,
    Ti = !1;
  function ss(e, t, n) {
    var r =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ti ||
      Sn == null ||
      Sn !== Hr(r) ||
      ((r = Sn),
      "selectionStart" in r && Pi(r)
        ? (r = { start: r.selectionStart, end: r.selectionEnd })
        : ((r = (
            (r.ownerDocument && r.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset,
          })),
      (ur && sr(ur, r)) ||
        ((ur = r),
        (r = rl(Ii, "onSelect")),
        0 < r.length &&
          ((t = new wi("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: r }),
          (t.target = Sn))));
  }
  function el(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var jn = {
      animationend: el("Animation", "AnimationEnd"),
      animationiteration: el("Animation", "AnimationIteration"),
      animationstart: el("Animation", "AnimationStart"),
      transitionend: el("Transition", "TransitionEnd"),
    },
    Li = {},
    us = {};
  L &&
    ((us = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete jn.animationend.animation,
      delete jn.animationiteration.animation,
      delete jn.animationstart.animation),
    "TransitionEvent" in window || delete jn.transitionend.transition);
  function tl(e) {
    if (Li[e]) return Li[e];
    if (!jn[e]) return e;
    var t = jn[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in us) return (Li[e] = t[n]);
    return e;
  }
  var cs = tl("animationend"),
    ds = tl("animationiteration"),
    fs = tl("animationstart"),
    ps = tl("transitionend"),
    ms = new Map(),
    hs =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function Ht(e, t) {
    (ms.set(e, t), w(t, [e]));
  }
  for (var zi = 0; zi < hs.length; zi++) {
    var Ri = hs[zi],
      Vd = Ri.toLowerCase(),
      $d = Ri[0].toUpperCase() + Ri.slice(1);
    Ht(Vd, "on" + $d);
  }
  (Ht(cs, "onAnimationEnd"),
    Ht(ds, "onAnimationIteration"),
    Ht(fs, "onAnimationStart"),
    Ht("dblclick", "onDoubleClick"),
    Ht("focusin", "onFocus"),
    Ht("focusout", "onBlur"),
    Ht(ps, "onTransitionEnd"),
    k("onMouseEnter", ["mouseout", "mouseover"]),
    k("onMouseLeave", ["mouseout", "mouseover"]),
    k("onPointerEnter", ["pointerout", "pointerover"]),
    k("onPointerLeave", ["pointerout", "pointerover"]),
    w(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    w(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    w("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    w(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    w(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    w(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var cr =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Gd = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(cr),
    );
  function gs(e, t, n) {
    var r = e.type || "unknown-event";
    ((e.currentTarget = n), Vc(r, t, void 0, e), (e.currentTarget = null));
  }
  function vs(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n],
        l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var a = r.length - 1; 0 <= a; a--) {
            var d = r[a],
              f = d.instance,
              y = d.currentTarget;
            if (((d = d.listener), f !== i && l.isPropagationStopped()))
              break e;
            (gs(l, d, y), (i = f));
          }
        else
          for (a = 0; a < r.length; a++) {
            if (
              ((d = r[a]),
              (f = d.instance),
              (y = d.currentTarget),
              (d = d.listener),
              f !== i && l.isPropagationStopped())
            )
              break e;
            (gs(l, d, y), (i = f));
          }
      }
    }
    if (Fr) throw ((e = ci), (Fr = !1), (ci = null), e);
  }
  function me(e, t) {
    var n = t[Ui];
    n === void 0 && (n = t[Ui] = new Set());
    var r = e + "__bubble";
    n.has(r) || (xs(t, e, 2, !1), n.add(r));
  }
  function bi(e, t, n) {
    var r = 0;
    (t && (r |= 4), xs(n, e, r, t));
  }
  var nl = "_reactListening" + Math.random().toString(36).slice(2);
  function dr(e) {
    if (!e[nl]) {
      ((e[nl] = !0),
        p.forEach(function (n) {
          n !== "selectionchange" && (Gd.has(n) || bi(n, !1, e), bi(n, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[nl] || ((t[nl] = !0), bi("selectionchange", !1, t));
    }
  }
  function xs(e, t, n, r) {
    switch (Ua(t)) {
      case 1:
        var l = od;
        break;
      case 4:
        l = ad;
        break;
      default:
        l = vi;
    }
    ((n = l.bind(null, t, n, e)),
      (l = void 0),
      !ui ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (l = !0),
      r
        ? l !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: l })
          : e.addEventListener(t, n, !0)
        : l !== void 0
          ? e.addEventListener(t, n, { passive: l })
          : e.addEventListener(t, n, !1));
  }
  function Oi(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
      e: for (;;) {
        if (r === null) return;
        var a = r.tag;
        if (a === 3 || a === 4) {
          var d = r.stateNode.containerInfo;
          if (d === l || (d.nodeType === 8 && d.parentNode === l)) break;
          if (a === 4)
            for (a = r.return; a !== null;) {
              var f = a.tag;
              if (
                (f === 3 || f === 4) &&
                ((f = a.stateNode.containerInfo),
                f === l || (f.nodeType === 8 && f.parentNode === l))
              )
                return;
              a = a.return;
            }
          for (; d !== null;) {
            if (((a = nn(d)), a === null)) return;
            if (((f = a.tag), f === 5 || f === 6)) {
              r = i = a;
              continue e;
            }
            d = d.parentNode;
          }
        }
        r = r.return;
      }
    ja(function () {
      var y = i,
        C = oi(n),
        P = [];
      e: {
        var E = ms.get(e);
        if (E !== void 0) {
          var H = wi,
            A = e;
          switch (e) {
            case "keypress":
              if (Xr(n) === 0) break e;
            case "keydown":
            case "keyup":
              H = Sd;
              break;
            case "focusin":
              ((A = "focus"), (H = ji));
              break;
            case "focusout":
              ((A = "blur"), (H = ji));
              break;
            case "beforeblur":
            case "afterblur":
              H = ji;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              H = Va;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = cd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = Ed;
              break;
            case cs:
            case ds:
            case fs:
              H = pd;
              break;
            case ps:
              H = Cd;
              break;
            case "scroll":
              H = sd;
              break;
            case "wheel":
              H = Id;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = hd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = Ga;
          }
          var U = (t & 4) !== 0,
            Ee = !U && e === "scroll",
            v = U ? (E !== null ? E + "Capture" : null) : E;
          U = [];
          for (var m = y, x; m !== null;) {
            x = m;
            var T = x.stateNode;
            if (
              (x.tag === 5 &&
                T !== null &&
                ((x = T),
                v !== null &&
                  ((T = Qn(m, v)), T != null && U.push(fr(m, T, x)))),
              Ee)
            )
              break;
            m = m.return;
          }
          0 < U.length &&
            ((E = new H(E, A, null, n, C)), P.push({ event: E, listeners: U }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((E = e === "mouseover" || e === "pointerover"),
            (H = e === "mouseout" || e === "pointerout"),
            E &&
              n !== ii &&
              (A = n.relatedTarget || n.fromElement) &&
              (nn(A) || A[jt]))
          )
            break e;
          if (
            (H || E) &&
            ((E =
              C.window === C
                ? C
                : (E = C.ownerDocument)
                  ? E.defaultView || E.parentWindow
                  : window),
            H
              ? ((A = n.relatedTarget || n.toElement),
                (H = y),
                (A = A ? nn(A) : null),
                A !== null &&
                  ((Ee = tn(A)), A !== Ee || (A.tag !== 5 && A.tag !== 6)) &&
                  (A = null))
              : ((H = null), (A = y)),
            H !== A)
          ) {
            if (
              ((U = Va),
              (T = "onMouseLeave"),
              (v = "onMouseEnter"),
              (m = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((U = Ga),
                (T = "onPointerLeave"),
                (v = "onPointerEnter"),
                (m = "pointer")),
              (Ee = H == null ? E : _n(H)),
              (x = A == null ? E : _n(A)),
              (E = new U(T, m + "leave", H, n, C)),
              (E.target = Ee),
              (E.relatedTarget = x),
              (T = null),
              nn(C) === y &&
                ((U = new U(v, m + "enter", A, n, C)),
                (U.target = x),
                (U.relatedTarget = Ee),
                (T = U)),
              (Ee = T),
              H && A)
            )
              t: {
                for (U = H, v = A, m = 0, x = U; x; x = Nn(x)) m++;
                for (x = 0, T = v; T; T = Nn(T)) x++;
                for (; 0 < m - x;) ((U = Nn(U)), m--);
                for (; 0 < x - m;) ((v = Nn(v)), x--);
                for (; m--;) {
                  if (U === v || (v !== null && U === v.alternate)) break t;
                  ((U = Nn(U)), (v = Nn(v)));
                }
                U = null;
              }
            else U = null;
            (H !== null && ys(P, E, H, U, !1),
              A !== null && Ee !== null && ys(P, Ee, A, U, !0));
          }
        }
        e: {
          if (
            ((E = y ? _n(y) : window),
            (H = E.nodeName && E.nodeName.toLowerCase()),
            H === "select" || (H === "input" && E.type === "file"))
          )
            var W = Hd;
          else if (Za(E))
            if (es) W = Ad;
            else {
              W = Dd;
              var Q = Md;
            }
          else
            (H = E.nodeName) &&
              H.toLowerCase() === "input" &&
              (E.type === "checkbox" || E.type === "radio") &&
              (W = Fd);
          if (W && (W = W(e, y))) {
            qa(P, W, n, C);
            break e;
          }
          (Q && Q(e, E, y),
            e === "focusout" &&
              (Q = E._wrapperState) &&
              Q.controlled &&
              E.type === "number" &&
              ei(E, "number", E.value));
        }
        switch (((Q = y ? _n(y) : window), e)) {
          case "focusin":
            (Za(Q) || Q.contentEditable === "true") &&
              ((Sn = Q), (Ii = y), (ur = null));
            break;
          case "focusout":
            ur = Ii = Sn = null;
            break;
          case "mousedown":
            Ti = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Ti = !1), ss(P, n, C));
            break;
          case "selectionchange":
            if (Wd) break;
          case "keydown":
          case "keyup":
            ss(P, n, C);
        }
        var Y;
        if (Ei)
          e: {
            switch (e) {
              case "compositionstart":
                var X = "onCompositionStart";
                break e;
              case "compositionend":
                X = "onCompositionEnd";
                break e;
              case "compositionupdate":
                X = "onCompositionUpdate";
                break e;
            }
            X = void 0;
          }
        else
          kn
            ? Xa(e, n) && (X = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (X = "onCompositionStart");
        (X &&
          (Qa &&
            n.locale !== "ko" &&
            (kn || X !== "onCompositionStart"
              ? X === "onCompositionEnd" && kn && (Y = Ba())
              : ((Ot = C),
                (yi = "value" in Ot ? Ot.value : Ot.textContent),
                (kn = !0))),
          (Q = rl(y, X)),
          0 < Q.length &&
            ((X = new $a(X, e, null, n, C)),
            P.push({ event: X, listeners: Q }),
            Y ? (X.data = Y) : ((Y = Ja(n)), Y !== null && (X.data = Y)))),
          (Y = Ld ? zd(e, n) : Rd(e, n)) &&
            ((y = rl(y, "onBeforeInput")),
            0 < y.length &&
              ((C = new $a("onBeforeInput", "beforeinput", null, n, C)),
              P.push({ event: C, listeners: y }),
              (C.data = Y))));
      }
      vs(P, t);
    });
  }
  function fr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function rl(e, t) {
    for (var n = t + "Capture", r = []; e !== null;) {
      var l = e,
        i = l.stateNode;
      (l.tag === 5 &&
        i !== null &&
        ((l = i),
        (i = Qn(e, n)),
        i != null && r.unshift(fr(e, i, l)),
        (i = Qn(e, t)),
        i != null && r.push(fr(e, i, l))),
        (e = e.return));
    }
    return r;
  }
  function Nn(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function ys(e, t, n, r, l) {
    for (var i = t._reactName, a = []; n !== null && n !== r;) {
      var d = n,
        f = d.alternate,
        y = d.stateNode;
      if (f !== null && f === r) break;
      (d.tag === 5 &&
        y !== null &&
        ((d = y),
        l
          ? ((f = Qn(n, i)), f != null && a.unshift(fr(n, f, d)))
          : l || ((f = Qn(n, i)), f != null && a.push(fr(n, f, d)))),
        (n = n.return));
    }
    a.length !== 0 && e.push({ event: t, listeners: a });
  }
  var Qd = /\r\n?/g,
    Yd = /\u0000|\uFFFD/g;
  function ws(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        Qd,
        `
`,
      )
      .replace(Yd, "");
  }
  function ll(e, t, n) {
    if (((t = ws(t)), ws(e) !== t && n)) throw Error(u(425));
  }
  function il() {}
  var Hi = null,
    Mi = null;
  function Di(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Fi = typeof setTimeout == "function" ? setTimeout : void 0,
    Kd = typeof clearTimeout == "function" ? clearTimeout : void 0,
    ks = typeof Promise == "function" ? Promise : void 0,
    Xd =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof ks < "u"
          ? function (e) {
              return ks.resolve(null).then(e).catch(Jd);
            }
          : Fi;
  function Jd(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function Ai(e, t) {
    var n = t,
      r = 0;
    do {
      var l = n.nextSibling;
      if ((e.removeChild(n), l && l.nodeType === 8))
        if (((n = l.data), n === "/$")) {
          if (r === 0) {
            (e.removeChild(l), nr(t));
            return;
          }
          r--;
        } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
      n = l;
    } while (n);
    nr(t);
  }
  function Mt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Ss(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var En = Math.random().toString(36).slice(2),
    xt = "__reactFiber$" + En,
    pr = "__reactProps$" + En,
    jt = "__reactContainer$" + En,
    Ui = "__reactEvents$" + En,
    Zd = "__reactListeners$" + En,
    qd = "__reactHandles$" + En;
  function nn(e) {
    var t = e[xt];
    if (t) return t;
    for (var n = e.parentNode; n;) {
      if ((t = n[jt] || n[xt])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = Ss(e); e !== null;) {
            if ((n = e[xt])) return n;
            e = Ss(e);
          }
        return t;
      }
      ((e = n), (n = e.parentNode));
    }
    return null;
  }
  function mr(e) {
    return (
      (e = e[xt] || e[jt]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function _n(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(u(33));
  }
  function ol(e) {
    return e[pr] || null;
  }
  var Bi = [],
    Cn = -1;
  function Dt(e) {
    return { current: e };
  }
  function he(e) {
    0 > Cn || ((e.current = Bi[Cn]), (Bi[Cn] = null), Cn--);
  }
  function fe(e, t) {
    (Cn++, (Bi[Cn] = e.current), (e.current = t));
  }
  var Ft = {},
    He = Dt(Ft),
    We = Dt(!1),
    rn = Ft;
  function Pn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Ft;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
      return r.__reactInternalMemoizedMaskedChildContext;
    var l = {},
      i;
    for (i in n) l[i] = t[i];
    return (
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = t),
        (e.__reactInternalMemoizedMaskedChildContext = l)),
      l
    );
  }
  function Ve(e) {
    return ((e = e.childContextTypes), e != null);
  }
  function al() {
    (he(We), he(He));
  }
  function js(e, t, n) {
    if (He.current !== Ft) throw Error(u(168));
    (fe(He, t), fe(We, n));
  }
  function Ns(e, t, n) {
    var r = e.stateNode;
    if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
      return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(u(108, de(e) || "Unknown", l));
    return F({}, n, r);
  }
  function sl(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        Ft),
      (rn = He.current),
      fe(He, e),
      fe(We, We.current),
      !0
    );
  }
  function Es(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(u(169));
    (n
      ? ((e = Ns(e, t, rn)),
        (r.__reactInternalMemoizedMergedChildContext = e),
        he(We),
        he(He),
        fe(He, e))
      : he(We),
      fe(We, n));
  }
  var Nt = null,
    ul = !1,
    Wi = !1;
  function _s(e) {
    Nt === null ? (Nt = [e]) : Nt.push(e);
  }
  function ef(e) {
    ((ul = !0), _s(e));
  }
  function At() {
    if (!Wi && Nt !== null) {
      Wi = !0;
      var e = 0,
        t = ce;
      try {
        var n = Nt;
        for (ce = 1; e < n.length; e++) {
          var r = n[e];
          do r = r(!0);
          while (r !== null);
        }
        ((Nt = null), (ul = !1));
      } catch (l) {
        throw (Nt !== null && (Nt = Nt.slice(e + 1)), Pa(di, At), l);
      } finally {
        ((ce = t), (Wi = !1));
      }
    }
    return null;
  }
  var In = [],
    Tn = 0,
    cl = null,
    dl = 0,
    nt = [],
    rt = 0,
    ln = null,
    Et = 1,
    _t = "";
  function on(e, t) {
    ((In[Tn++] = dl), (In[Tn++] = cl), (cl = e), (dl = t));
  }
  function Cs(e, t, n) {
    ((nt[rt++] = Et), (nt[rt++] = _t), (nt[rt++] = ln), (ln = e));
    var r = Et;
    e = _t;
    var l = 32 - ut(r) - 1;
    ((r &= ~(1 << l)), (n += 1));
    var i = 32 - ut(t) + l;
    if (30 < i) {
      var a = l - (l % 5);
      ((i = (r & ((1 << a) - 1)).toString(32)),
        (r >>= a),
        (l -= a),
        (Et = (1 << (32 - ut(t) + l)) | (n << l) | r),
        (_t = i + e));
    } else ((Et = (1 << i) | (n << l) | r), (_t = e));
  }
  function Vi(e) {
    e.return !== null && (on(e, 1), Cs(e, 1, 0));
  }
  function $i(e) {
    for (; e === cl;)
      ((cl = In[--Tn]), (In[Tn] = null), (dl = In[--Tn]), (In[Tn] = null));
    for (; e === ln;)
      ((ln = nt[--rt]),
        (nt[rt] = null),
        (_t = nt[--rt]),
        (nt[rt] = null),
        (Et = nt[--rt]),
        (nt[rt] = null));
  }
  var qe = null,
    et = null,
    ve = !1,
    dt = null;
  function Ps(e, t) {
    var n = at(5, null, null, 0);
    ((n.elementType = "DELETED"),
      (n.stateNode = t),
      (n.return = e),
      (t = e.deletions),
      t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
  }
  function Is(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return (
          (t =
            t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
              ? null
              : t),
          t !== null
            ? ((e.stateNode = t), (qe = e), (et = Mt(t.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
          t !== null ? ((e.stateNode = t), (qe = e), (et = null), !0) : !1
        );
      case 13:
        return (
          (t = t.nodeType !== 8 ? null : t),
          t !== null
            ? ((n = ln !== null ? { id: Et, overflow: _t } : null),
              (e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824,
              }),
              (n = at(18, null, null, 0)),
              (n.stateNode = t),
              (n.return = e),
              (e.child = n),
              (qe = e),
              (et = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function Gi(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Qi(e) {
    if (ve) {
      var t = et;
      if (t) {
        var n = t;
        if (!Is(e, t)) {
          if (Gi(e)) throw Error(u(418));
          t = Mt(n.nextSibling);
          var r = qe;
          t && Is(e, t)
            ? Ps(r, n)
            : ((e.flags = (e.flags & -4097) | 2), (ve = !1), (qe = e));
        }
      } else {
        if (Gi(e)) throw Error(u(418));
        ((e.flags = (e.flags & -4097) | 2), (ve = !1), (qe = e));
      }
    }
  }
  function Ts(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
    )
      e = e.return;
    qe = e;
  }
  function fl(e) {
    if (e !== qe) return !1;
    if (!ve) return (Ts(e), (ve = !0), !1);
    var t;
    if (
      ((t = e.tag !== 3) &&
        !(t = e.tag !== 5) &&
        ((t = e.type),
        (t = t !== "head" && t !== "body" && !Di(e.type, e.memoizedProps))),
      t && (t = et))
    ) {
      if (Gi(e)) throw (Ls(), Error(u(418)));
      for (; t;) (Ps(e, t), (t = Mt(t.nextSibling)));
    }
    if ((Ts(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(u(317));
      e: {
        for (e = e.nextSibling, t = 0; e;) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                et = Mt(e.nextSibling);
                break e;
              }
              t--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
          }
          e = e.nextSibling;
        }
        et = null;
      }
    } else et = qe ? Mt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ls() {
    for (var e = et; e;) e = Mt(e.nextSibling);
  }
  function Ln() {
    ((et = qe = null), (ve = !1));
  }
  function Yi(e) {
    dt === null ? (dt = [e]) : dt.push(e);
  }
  var tf = q.ReactCurrentBatchConfig;
  function hr(e, t, n) {
    if (
      ((e = n.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (n._owner) {
        if (((n = n._owner), n)) {
          if (n.tag !== 1) throw Error(u(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(u(147, e));
        var l = r,
          i = "" + e;
        return t !== null &&
          t.ref !== null &&
          typeof t.ref == "function" &&
          t.ref._stringRef === i
          ? t.ref
          : ((t = function (a) {
              var d = l.refs;
              a === null ? delete d[i] : (d[i] = a);
            }),
            (t._stringRef = i),
            t);
      }
      if (typeof e != "string") throw Error(u(284));
      if (!n._owner) throw Error(u(290, e));
    }
    return e;
  }
  function pl(e, t) {
    throw (
      (e = Object.prototype.toString.call(t)),
      Error(
        u(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e,
        ),
      )
    );
  }
  function zs(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Rs(e) {
    function t(v, m) {
      if (e) {
        var x = v.deletions;
        x === null ? ((v.deletions = [m]), (v.flags |= 16)) : x.push(m);
      }
    }
    function n(v, m) {
      if (!e) return null;
      for (; m !== null;) (t(v, m), (m = m.sibling));
      return null;
    }
    function r(v, m) {
      for (v = new Map(); m !== null;)
        (m.key !== null ? v.set(m.key, m) : v.set(m.index, m), (m = m.sibling));
      return v;
    }
    function l(v, m) {
      return ((v = Yt(v, m)), (v.index = 0), (v.sibling = null), v);
    }
    function i(v, m, x) {
      return (
        (v.index = x),
        e
          ? ((x = v.alternate),
            x !== null
              ? ((x = x.index), x < m ? ((v.flags |= 2), m) : x)
              : ((v.flags |= 2), m))
          : ((v.flags |= 1048576), m)
      );
    }
    function a(v) {
      return (e && v.alternate === null && (v.flags |= 2), v);
    }
    function d(v, m, x, T) {
      return m === null || m.tag !== 6
        ? ((m = Ao(x, v.mode, T)), (m.return = v), m)
        : ((m = l(m, x)), (m.return = v), m);
    }
    function f(v, m, x, T) {
      var W = x.type;
      return W === Ce
        ? C(v, m, x.props.children, T, x.key)
        : m !== null &&
            (m.elementType === W ||
              (typeof W == "object" &&
                W !== null &&
                W.$$typeof === Be &&
                zs(W) === m.type))
          ? ((T = l(m, x.props)), (T.ref = hr(v, m, x)), (T.return = v), T)
          : ((T = Ml(x.type, x.key, x.props, null, v.mode, T)),
            (T.ref = hr(v, m, x)),
            (T.return = v),
            T);
    }
    function y(v, m, x, T) {
      return m === null ||
        m.tag !== 4 ||
        m.stateNode.containerInfo !== x.containerInfo ||
        m.stateNode.implementation !== x.implementation
        ? ((m = Uo(x, v.mode, T)), (m.return = v), m)
        : ((m = l(m, x.children || [])), (m.return = v), m);
    }
    function C(v, m, x, T, W) {
      return m === null || m.tag !== 7
        ? ((m = mn(x, v.mode, T, W)), (m.return = v), m)
        : ((m = l(m, x)), (m.return = v), m);
    }
    function P(v, m, x) {
      if ((typeof m == "string" && m !== "") || typeof m == "number")
        return ((m = Ao("" + m, v.mode, x)), (m.return = v), m);
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case pe:
            return (
              (x = Ml(m.type, m.key, m.props, null, v.mode, x)),
              (x.ref = hr(v, null, m)),
              (x.return = v),
              x
            );
          case je:
            return ((m = Uo(m, v.mode, x)), (m.return = v), m);
          case Be:
            var T = m._init;
            return P(v, T(m._payload), x);
        }
        if (Vn(m) || K(m))
          return ((m = mn(m, v.mode, x, null)), (m.return = v), m);
        pl(v, m);
      }
      return null;
    }
    function E(v, m, x, T) {
      var W = m !== null ? m.key : null;
      if ((typeof x == "string" && x !== "") || typeof x == "number")
        return W !== null ? null : d(v, m, "" + x, T);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case pe:
            return x.key === W ? f(v, m, x, T) : null;
          case je:
            return x.key === W ? y(v, m, x, T) : null;
          case Be:
            return ((W = x._init), E(v, m, W(x._payload), T));
        }
        if (Vn(x) || K(x)) return W !== null ? null : C(v, m, x, T, null);
        pl(v, x);
      }
      return null;
    }
    function H(v, m, x, T, W) {
      if ((typeof T == "string" && T !== "") || typeof T == "number")
        return ((v = v.get(x) || null), d(m, v, "" + T, W));
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case pe:
            return (
              (v = v.get(T.key === null ? x : T.key) || null),
              f(m, v, T, W)
            );
          case je:
            return (
              (v = v.get(T.key === null ? x : T.key) || null),
              y(m, v, T, W)
            );
          case Be:
            var Q = T._init;
            return H(v, m, x, Q(T._payload), W);
        }
        if (Vn(T) || K(T)) return ((v = v.get(x) || null), C(m, v, T, W, null));
        pl(m, T);
      }
      return null;
    }
    function A(v, m, x, T) {
      for (
        var W = null, Q = null, Y = m, X = (m = 0), ze = null;
        Y !== null && X < x.length;
        X++
      ) {
        Y.index > X ? ((ze = Y), (Y = null)) : (ze = Y.sibling);
        var se = E(v, Y, x[X], T);
        if (se === null) {
          Y === null && (Y = ze);
          break;
        }
        (e && Y && se.alternate === null && t(v, Y),
          (m = i(se, m, X)),
          Q === null ? (W = se) : (Q.sibling = se),
          (Q = se),
          (Y = ze));
      }
      if (X === x.length) return (n(v, Y), ve && on(v, X), W);
      if (Y === null) {
        for (; X < x.length; X++)
          ((Y = P(v, x[X], T)),
            Y !== null &&
              ((m = i(Y, m, X)),
              Q === null ? (W = Y) : (Q.sibling = Y),
              (Q = Y)));
        return (ve && on(v, X), W);
      }
      for (Y = r(v, Y); X < x.length; X++)
        ((ze = H(Y, v, X, x[X], T)),
          ze !== null &&
            (e &&
              ze.alternate !== null &&
              Y.delete(ze.key === null ? X : ze.key),
            (m = i(ze, m, X)),
            Q === null ? (W = ze) : (Q.sibling = ze),
            (Q = ze)));
      return (
        e &&
          Y.forEach(function (Kt) {
            return t(v, Kt);
          }),
        ve && on(v, X),
        W
      );
    }
    function U(v, m, x, T) {
      var W = K(x);
      if (typeof W != "function") throw Error(u(150));
      if (((x = W.call(x)), x == null)) throw Error(u(151));
      for (
        var Q = (W = null), Y = m, X = (m = 0), ze = null, se = x.next();
        Y !== null && !se.done;
        X++, se = x.next()
      ) {
        Y.index > X ? ((ze = Y), (Y = null)) : (ze = Y.sibling);
        var Kt = E(v, Y, se.value, T);
        if (Kt === null) {
          Y === null && (Y = ze);
          break;
        }
        (e && Y && Kt.alternate === null && t(v, Y),
          (m = i(Kt, m, X)),
          Q === null ? (W = Kt) : (Q.sibling = Kt),
          (Q = Kt),
          (Y = ze));
      }
      if (se.done) return (n(v, Y), ve && on(v, X), W);
      if (Y === null) {
        for (; !se.done; X++, se = x.next())
          ((se = P(v, se.value, T)),
            se !== null &&
              ((m = i(se, m, X)),
              Q === null ? (W = se) : (Q.sibling = se),
              (Q = se)));
        return (ve && on(v, X), W);
      }
      for (Y = r(v, Y); !se.done; X++, se = x.next())
        ((se = H(Y, v, X, se.value, T)),
          se !== null &&
            (e &&
              se.alternate !== null &&
              Y.delete(se.key === null ? X : se.key),
            (m = i(se, m, X)),
            Q === null ? (W = se) : (Q.sibling = se),
            (Q = se)));
      return (
        e &&
          Y.forEach(function (Of) {
            return t(v, Of);
          }),
        ve && on(v, X),
        W
      );
    }
    function Ee(v, m, x, T) {
      if (
        (typeof x == "object" &&
          x !== null &&
          x.type === Ce &&
          x.key === null &&
          (x = x.props.children),
        typeof x == "object" && x !== null)
      ) {
        switch (x.$$typeof) {
          case pe:
            e: {
              for (var W = x.key, Q = m; Q !== null;) {
                if (Q.key === W) {
                  if (((W = x.type), W === Ce)) {
                    if (Q.tag === 7) {
                      (n(v, Q.sibling),
                        (m = l(Q, x.props.children)),
                        (m.return = v),
                        (v = m));
                      break e;
                    }
                  } else if (
                    Q.elementType === W ||
                    (typeof W == "object" &&
                      W !== null &&
                      W.$$typeof === Be &&
                      zs(W) === Q.type)
                  ) {
                    (n(v, Q.sibling),
                      (m = l(Q, x.props)),
                      (m.ref = hr(v, Q, x)),
                      (m.return = v),
                      (v = m));
                    break e;
                  }
                  n(v, Q);
                  break;
                } else t(v, Q);
                Q = Q.sibling;
              }
              x.type === Ce
                ? ((m = mn(x.props.children, v.mode, T, x.key)),
                  (m.return = v),
                  (v = m))
                : ((T = Ml(x.type, x.key, x.props, null, v.mode, T)),
                  (T.ref = hr(v, m, x)),
                  (T.return = v),
                  (v = T));
            }
            return a(v);
          case je:
            e: {
              for (Q = x.key; m !== null;) {
                if (m.key === Q)
                  if (
                    m.tag === 4 &&
                    m.stateNode.containerInfo === x.containerInfo &&
                    m.stateNode.implementation === x.implementation
                  ) {
                    (n(v, m.sibling),
                      (m = l(m, x.children || [])),
                      (m.return = v),
                      (v = m));
                    break e;
                  } else {
                    n(v, m);
                    break;
                  }
                else t(v, m);
                m = m.sibling;
              }
              ((m = Uo(x, v.mode, T)), (m.return = v), (v = m));
            }
            return a(v);
          case Be:
            return ((Q = x._init), Ee(v, m, Q(x._payload), T));
        }
        if (Vn(x)) return A(v, m, x, T);
        if (K(x)) return U(v, m, x, T);
        pl(v, x);
      }
      return (typeof x == "string" && x !== "") || typeof x == "number"
        ? ((x = "" + x),
          m !== null && m.tag === 6
            ? (n(v, m.sibling), (m = l(m, x)), (m.return = v), (v = m))
            : (n(v, m), (m = Ao(x, v.mode, T)), (m.return = v), (v = m)),
          a(v))
        : n(v, m);
    }
    return Ee;
  }
  var zn = Rs(!0),
    bs = Rs(!1),
    ml = Dt(null),
    hl = null,
    Rn = null,
    Ki = null;
  function Xi() {
    Ki = Rn = hl = null;
  }
  function Ji(e) {
    var t = ml.current;
    (he(ml), (e._currentValue = t));
  }
  function Zi(e, t, n) {
    for (; e !== null;) {
      var r = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
          : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
      )
        break;
      e = e.return;
    }
  }
  function bn(e, t) {
    ((hl = e),
      (Ki = Rn = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        ((e.lanes & t) !== 0 && ($e = !0), (e.firstContext = null)));
  }
  function lt(e) {
    var t = e._currentValue;
    if (Ki !== e)
      if (((e = { context: e, memoizedValue: t, next: null }), Rn === null)) {
        if (hl === null) throw Error(u(308));
        ((Rn = e), (hl.dependencies = { lanes: 0, firstContext: e }));
      } else Rn = Rn.next = e;
    return t;
  }
  var an = null;
  function qi(e) {
    an === null ? (an = [e]) : an.push(e);
  }
  function Os(e, t, n, r) {
    var l = t.interleaved;
    return (
      l === null ? ((n.next = n), qi(t)) : ((n.next = l.next), (l.next = n)),
      (t.interleaved = n),
      Ct(e, r)
    );
  }
  function Ct(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;)
      ((e.childLanes |= t),
        (n = e.alternate),
        n !== null && (n.childLanes |= t),
        (n = e),
        (e = e.return));
    return n.tag === 3 ? n.stateNode : null;
  }
  var Ut = !1;
  function eo(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function Hs(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        }));
  }
  function Pt(e, t) {
    return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function Bt(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (((r = r.shared), (ie & 2) !== 0)) {
      var l = r.pending;
      return (
        l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
        (r.pending = t),
        Ct(e, n)
      );
    }
    return (
      (l = r.interleaved),
      l === null ? ((t.next = t), qi(r)) : ((t.next = l.next), (l.next = t)),
      (r.interleaved = t),
      Ct(e, n)
    );
  }
  function gl(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
    ) {
      var r = t.lanes;
      ((r &= e.pendingLanes), (n |= r), (t.lanes = n), mi(e, n));
    }
  }
  function Ms(e, t) {
    var n = e.updateQueue,
      r = e.alternate;
    if (r !== null && ((r = r.updateQueue), n === r)) {
      var l = null,
        i = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var a = {
            eventTime: n.eventTime,
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: n.callback,
            next: null,
          };
          (i === null ? (l = i = a) : (i = i.next = a), (n = n.next));
        } while (n !== null);
        i === null ? (l = i = t) : (i = i.next = t);
      } else l = i = t;
      ((n = {
        baseState: r.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: i,
        shared: r.shared,
        effects: r.effects,
      }),
        (e.updateQueue = n));
      return;
    }
    ((e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t));
  }
  function vl(e, t, n, r) {
    var l = e.updateQueue;
    Ut = !1;
    var i = l.firstBaseUpdate,
      a = l.lastBaseUpdate,
      d = l.shared.pending;
    if (d !== null) {
      l.shared.pending = null;
      var f = d,
        y = f.next;
      ((f.next = null), a === null ? (i = y) : (a.next = y), (a = f));
      var C = e.alternate;
      C !== null &&
        ((C = C.updateQueue),
        (d = C.lastBaseUpdate),
        d !== a &&
          (d === null ? (C.firstBaseUpdate = y) : (d.next = y),
          (C.lastBaseUpdate = f)));
    }
    if (i !== null) {
      var P = l.baseState;
      ((a = 0), (C = y = f = null), (d = i));
      do {
        var E = d.lane,
          H = d.eventTime;
        if ((r & E) === E) {
          C !== null &&
            (C = C.next =
              {
                eventTime: H,
                lane: 0,
                tag: d.tag,
                payload: d.payload,
                callback: d.callback,
                next: null,
              });
          e: {
            var A = e,
              U = d;
            switch (((E = t), (H = n), U.tag)) {
              case 1:
                if (((A = U.payload), typeof A == "function")) {
                  P = A.call(H, P, E);
                  break e;
                }
                P = A;
                break e;
              case 3:
                A.flags = (A.flags & -65537) | 128;
              case 0:
                if (
                  ((A = U.payload),
                  (E = typeof A == "function" ? A.call(H, P, E) : A),
                  E == null)
                )
                  break e;
                P = F({}, P, E);
                break e;
              case 2:
                Ut = !0;
            }
          }
          d.callback !== null &&
            d.lane !== 0 &&
            ((e.flags |= 64),
            (E = l.effects),
            E === null ? (l.effects = [d]) : E.push(d));
        } else
          ((H = {
            eventTime: H,
            lane: E,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null,
          }),
            C === null ? ((y = C = H), (f = P)) : (C = C.next = H),
            (a |= E));
        if (((d = d.next), d === null)) {
          if (((d = l.shared.pending), d === null)) break;
          ((E = d),
            (d = E.next),
            (E.next = null),
            (l.lastBaseUpdate = E),
            (l.shared.pending = null));
        }
      } while (!0);
      if (
        (C === null && (f = P),
        (l.baseState = f),
        (l.firstBaseUpdate = y),
        (l.lastBaseUpdate = C),
        (t = l.shared.interleaved),
        t !== null)
      ) {
        l = t;
        do ((a |= l.lane), (l = l.next));
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      ((cn |= a), (e.lanes = a), (e.memoizedState = P));
    }
  }
  function Ds(e, t, n) {
    if (((e = t.effects), (t.effects = null), e !== null))
      for (t = 0; t < e.length; t++) {
        var r = e[t],
          l = r.callback;
        if (l !== null) {
          if (((r.callback = null), (r = n), typeof l != "function"))
            throw Error(u(191, l));
          l.call(r);
        }
      }
  }
  var gr = {},
    yt = Dt(gr),
    vr = Dt(gr),
    xr = Dt(gr);
  function sn(e) {
    if (e === gr) throw Error(u(174));
    return e;
  }
  function to(e, t) {
    switch ((fe(xr, t), fe(vr, e), fe(yt, gr), (e = t.nodeType), e)) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : ni(null, "");
        break;
      default:
        ((e = e === 8 ? t.parentNode : t),
          (t = e.namespaceURI || null),
          (e = e.tagName),
          (t = ni(t, e)));
    }
    (he(yt), fe(yt, t));
  }
  function On() {
    (he(yt), he(vr), he(xr));
  }
  function Fs(e) {
    sn(xr.current);
    var t = sn(yt.current),
      n = ni(t, e.type);
    t !== n && (fe(vr, e), fe(yt, n));
  }
  function no(e) {
    vr.current === e && (he(yt), he(vr));
  }
  var xe = Dt(0);
  function xl(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var ro = [];
  function lo() {
    for (var e = 0; e < ro.length; e++)
      ro[e]._workInProgressVersionPrimary = null;
    ro.length = 0;
  }
  var yl = q.ReactCurrentDispatcher,
    io = q.ReactCurrentBatchConfig,
    un = 0,
    ye = null,
    Pe = null,
    Te = null,
    wl = !1,
    yr = !1,
    wr = 0,
    nf = 0;
  function Me() {
    throw Error(u(321));
  }
  function oo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!ct(e[n], t[n])) return !1;
    return !0;
  }
  function ao(e, t, n, r, l, i) {
    if (
      ((un = i),
      (ye = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (yl.current = e === null || e.memoizedState === null ? af : sf),
      (e = n(r, l)),
      yr)
    ) {
      i = 0;
      do {
        if (((yr = !1), (wr = 0), 25 <= i)) throw Error(u(301));
        ((i += 1),
          (Te = Pe = null),
          (t.updateQueue = null),
          (yl.current = uf),
          (e = n(r, l)));
      } while (yr);
    }
    if (
      ((yl.current = jl),
      (t = Pe !== null && Pe.next !== null),
      (un = 0),
      (Te = Pe = ye = null),
      (wl = !1),
      t)
    )
      throw Error(u(300));
    return e;
  }
  function so() {
    var e = wr !== 0;
    return ((wr = 0), e);
  }
  function wt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Te === null ? (ye.memoizedState = Te = e) : (Te = Te.next = e), Te);
  }
  function it() {
    if (Pe === null) {
      var e = ye.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Pe.next;
    var t = Te === null ? ye.memoizedState : Te.next;
    if (t !== null) ((Te = t), (Pe = e));
    else {
      if (e === null) throw Error(u(310));
      ((Pe = e),
        (e = {
          memoizedState: Pe.memoizedState,
          baseState: Pe.baseState,
          baseQueue: Pe.baseQueue,
          queue: Pe.queue,
          next: null,
        }),
        Te === null ? (ye.memoizedState = Te = e) : (Te = Te.next = e));
    }
    return Te;
  }
  function kr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function uo(e) {
    var t = it(),
      n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var r = Pe,
      l = r.baseQueue,
      i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var a = l.next;
        ((l.next = i.next), (i.next = a));
      }
      ((r.baseQueue = l = i), (n.pending = null));
    }
    if (l !== null) {
      ((i = l.next), (r = r.baseState));
      var d = (a = null),
        f = null,
        y = i;
      do {
        var C = y.lane;
        if ((un & C) === C)
          (f !== null &&
            (f = f.next =
              {
                lane: 0,
                action: y.action,
                hasEagerState: y.hasEagerState,
                eagerState: y.eagerState,
                next: null,
              }),
            (r = y.hasEagerState ? y.eagerState : e(r, y.action)));
        else {
          var P = {
            lane: C,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null,
          };
          (f === null ? ((d = f = P), (a = r)) : (f = f.next = P),
            (ye.lanes |= C),
            (cn |= C));
        }
        y = y.next;
      } while (y !== null && y !== i);
      (f === null ? (a = r) : (f.next = d),
        ct(r, t.memoizedState) || ($e = !0),
        (t.memoizedState = r),
        (t.baseState = a),
        (t.baseQueue = f),
        (n.lastRenderedState = r));
    }
    if (((e = n.interleaved), e !== null)) {
      l = e;
      do ((i = l.lane), (ye.lanes |= i), (cn |= i), (l = l.next));
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function co(e) {
    var t = it(),
      n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
      l = n.pending,
      i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var a = (l = l.next);
      do ((i = e(i, a.action)), (a = a.next));
      while (a !== l);
      (ct(i, t.memoizedState) || ($e = !0),
        (t.memoizedState = i),
        t.baseQueue === null && (t.baseState = i),
        (n.lastRenderedState = i));
    }
    return [i, r];
  }
  function As() {}
  function Us(e, t) {
    var n = ye,
      r = it(),
      l = t(),
      i = !ct(r.memoizedState, l);
    if (
      (i && ((r.memoizedState = l), ($e = !0)),
      (r = r.queue),
      fo(Vs.bind(null, n, r, e), [e]),
      r.getSnapshot !== t || i || (Te !== null && Te.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        Sr(9, Ws.bind(null, n, r, l, t), void 0, null),
        Le === null)
      )
        throw Error(u(349));
      (un & 30) !== 0 || Bs(n, t, l);
    }
    return l;
  }
  function Bs(e, t, n) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = ye.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (ye.updateQueue = t),
          (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
  }
  function Ws(e, t, n, r) {
    ((t.value = n), (t.getSnapshot = r), $s(t) && Gs(e));
  }
  function Vs(e, t, n) {
    return n(function () {
      $s(t) && Gs(e);
    });
  }
  function $s(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ct(e, n);
    } catch {
      return !0;
    }
  }
  function Gs(e) {
    var t = Ct(e, 1);
    t !== null && ht(t, e, 1, -1);
  }
  function Qs(e) {
    var t = wt();
    return (
      typeof e == "function" && (e = e()),
      (t.memoizedState = t.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: kr,
        lastRenderedState: e,
      }),
      (t.queue = e),
      (e = e.dispatch = of.bind(null, ye, e)),
      [t.memoizedState, e]
    );
  }
  function Sr(e, t, n, r) {
    return (
      (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
      (t = ye.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (ye.updateQueue = t),
          (t.lastEffect = e.next = e))
        : ((n = t.lastEffect),
          n === null
            ? (t.lastEffect = e.next = e)
            : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
      e
    );
  }
  function Ys() {
    return it().memoizedState;
  }
  function kl(e, t, n, r) {
    var l = wt();
    ((ye.flags |= e),
      (l.memoizedState = Sr(1 | t, n, void 0, r === void 0 ? null : r)));
  }
  function Sl(e, t, n, r) {
    var l = it();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (Pe !== null) {
      var a = Pe.memoizedState;
      if (((i = a.destroy), r !== null && oo(r, a.deps))) {
        l.memoizedState = Sr(t, n, i, r);
        return;
      }
    }
    ((ye.flags |= e), (l.memoizedState = Sr(1 | t, n, i, r)));
  }
  function Ks(e, t) {
    return kl(8390656, 8, e, t);
  }
  function fo(e, t) {
    return Sl(2048, 8, e, t);
  }
  function Xs(e, t) {
    return Sl(4, 2, e, t);
  }
  function Js(e, t) {
    return Sl(4, 4, e, t);
  }
  function Zs(e, t) {
    if (typeof t == "function")
      return (
        (e = e()),
        t(e),
        function () {
          t(null);
        }
      );
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function qs(e, t, n) {
    return (
      (n = n != null ? n.concat([e]) : null),
      Sl(4, 4, Zs.bind(null, t, e), n)
    );
  }
  function po() {}
  function eu(e, t) {
    var n = it();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && oo(t, r[1])
      ? r[0]
      : ((n.memoizedState = [e, t]), e);
  }
  function tu(e, t) {
    var n = it();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && oo(t, r[1])
      ? r[0]
      : ((e = e()), (n.memoizedState = [e, t]), e);
  }
  function nu(e, t, n) {
    return (un & 21) === 0
      ? (e.baseState && ((e.baseState = !1), ($e = !0)), (e.memoizedState = n))
      : (ct(n, t) ||
          ((n = za()), (ye.lanes |= n), (cn |= n), (e.baseState = !0)),
        t);
  }
  function rf(e, t) {
    var n = ce;
    ((ce = n !== 0 && 4 > n ? n : 4), e(!0));
    var r = io.transition;
    io.transition = {};
    try {
      (e(!1), t());
    } finally {
      ((ce = n), (io.transition = r));
    }
  }
  function ru() {
    return it().memoizedState;
  }
  function lf(e, t, n) {
    var r = Gt(e);
    if (
      ((n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      lu(e))
    )
      iu(t, n);
    else if (((n = Os(e, t, n, r)), n !== null)) {
      var l = Ue();
      (ht(n, e, r, l), ou(n, t, r));
    }
  }
  function of(e, t, n) {
    var r = Gt(e),
      l = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (lu(e)) iu(t, l);
    else {
      var i = e.alternate;
      if (
        e.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = t.lastRenderedReducer), i !== null)
      )
        try {
          var a = t.lastRenderedState,
            d = i(a, n);
          if (((l.hasEagerState = !0), (l.eagerState = d), ct(d, a))) {
            var f = t.interleaved;
            (f === null
              ? ((l.next = l), qi(t))
              : ((l.next = f.next), (f.next = l)),
              (t.interleaved = l));
            return;
          }
        } catch {
        } finally {
        }
      ((n = Os(e, t, l, r)),
        n !== null && ((l = Ue()), ht(n, e, r, l), ou(n, t, r)));
    }
  }
  function lu(e) {
    var t = e.alternate;
    return e === ye || (t !== null && t === ye);
  }
  function iu(e, t) {
    yr = wl = !0;
    var n = e.pending;
    (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t));
  }
  function ou(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      ((r &= e.pendingLanes), (n |= r), (t.lanes = n), mi(e, n));
    }
  }
  var jl = {
      readContext: lt,
      useCallback: Me,
      useContext: Me,
      useEffect: Me,
      useImperativeHandle: Me,
      useInsertionEffect: Me,
      useLayoutEffect: Me,
      useMemo: Me,
      useReducer: Me,
      useRef: Me,
      useState: Me,
      useDebugValue: Me,
      useDeferredValue: Me,
      useTransition: Me,
      useMutableSource: Me,
      useSyncExternalStore: Me,
      useId: Me,
      unstable_isNewReconciler: !1,
    },
    af = {
      readContext: lt,
      useCallback: function (e, t) {
        return ((wt().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: lt,
      useEffect: Ks,
      useImperativeHandle: function (e, t, n) {
        return (
          (n = n != null ? n.concat([e]) : null),
          kl(4194308, 4, Zs.bind(null, t, e), n)
        );
      },
      useLayoutEffect: function (e, t) {
        return kl(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        return kl(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = wt();
        return (
          (t = t === void 0 ? null : t),
          (e = e()),
          (n.memoizedState = [e, t]),
          e
        );
      },
      useReducer: function (e, t, n) {
        var r = wt();
        return (
          (t = n !== void 0 ? n(t) : t),
          (r.memoizedState = r.baseState = t),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t,
          }),
          (r.queue = e),
          (e = e.dispatch = lf.bind(null, ye, e)),
          [r.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = wt();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: Qs,
      useDebugValue: po,
      useDeferredValue: function (e) {
        return (wt().memoizedState = e);
      },
      useTransition: function () {
        var e = Qs(!1),
          t = e[0];
        return ((e = rf.bind(null, e[1])), (wt().memoizedState = e), [t, e]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, t, n) {
        var r = ye,
          l = wt();
        if (ve) {
          if (n === void 0) throw Error(u(407));
          n = n();
        } else {
          if (((n = t()), Le === null)) throw Error(u(349));
          (un & 30) !== 0 || Bs(r, t, n);
        }
        l.memoizedState = n;
        var i = { value: n, getSnapshot: t };
        return (
          (l.queue = i),
          Ks(Vs.bind(null, r, i, e), [e]),
          (r.flags |= 2048),
          Sr(9, Ws.bind(null, r, i, n, t), void 0, null),
          n
        );
      },
      useId: function () {
        var e = wt(),
          t = Le.identifierPrefix;
        if (ve) {
          var n = _t,
            r = Et;
          ((n = (r & ~(1 << (32 - ut(r) - 1))).toString(32) + n),
            (t = ":" + t + "R" + n),
            (n = wr++),
            0 < n && (t += "H" + n.toString(32)),
            (t += ":"));
        } else ((n = nf++), (t = ":" + t + "r" + n.toString(32) + ":"));
        return (e.memoizedState = t);
      },
      unstable_isNewReconciler: !1,
    },
    sf = {
      readContext: lt,
      useCallback: eu,
      useContext: lt,
      useEffect: fo,
      useImperativeHandle: qs,
      useInsertionEffect: Xs,
      useLayoutEffect: Js,
      useMemo: tu,
      useReducer: uo,
      useRef: Ys,
      useState: function () {
        return uo(kr);
      },
      useDebugValue: po,
      useDeferredValue: function (e) {
        var t = it();
        return nu(t, Pe.memoizedState, e);
      },
      useTransition: function () {
        var e = uo(kr)[0],
          t = it().memoizedState;
        return [e, t];
      },
      useMutableSource: As,
      useSyncExternalStore: Us,
      useId: ru,
      unstable_isNewReconciler: !1,
    },
    uf = {
      readContext: lt,
      useCallback: eu,
      useContext: lt,
      useEffect: fo,
      useImperativeHandle: qs,
      useInsertionEffect: Xs,
      useLayoutEffect: Js,
      useMemo: tu,
      useReducer: co,
      useRef: Ys,
      useState: function () {
        return co(kr);
      },
      useDebugValue: po,
      useDeferredValue: function (e) {
        var t = it();
        return Pe === null ? (t.memoizedState = e) : nu(t, Pe.memoizedState, e);
      },
      useTransition: function () {
        var e = co(kr)[0],
          t = it().memoizedState;
        return [e, t];
      },
      useMutableSource: As,
      useSyncExternalStore: Us,
      useId: ru,
      unstable_isNewReconciler: !1,
    };
  function ft(e, t) {
    if (e && e.defaultProps) {
      ((t = F({}, t)), (e = e.defaultProps));
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function mo(e, t, n, r) {
    ((t = e.memoizedState),
      (n = n(r, t)),
      (n = n == null ? t : F({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n));
  }
  var Nl = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? tn(e) === e : !1;
    },
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var r = Ue(),
        l = Gt(e),
        i = Pt(r, l);
      ((i.payload = t),
        n != null && (i.callback = n),
        (t = Bt(e, i, l)),
        t !== null && (ht(t, e, l, r), gl(t, e, l)));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var r = Ue(),
        l = Gt(e),
        i = Pt(r, l);
      ((i.tag = 1),
        (i.payload = t),
        n != null && (i.callback = n),
        (t = Bt(e, i, l)),
        t !== null && (ht(t, e, l, r), gl(t, e, l)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = Ue(),
        r = Gt(e),
        l = Pt(n, r);
      ((l.tag = 2),
        t != null && (l.callback = t),
        (t = Bt(e, l, r)),
        t !== null && (ht(t, e, r, n), gl(t, e, r)));
    },
  };
  function au(e, t, n, r, l, i, a) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(r, i, a)
        : t.prototype && t.prototype.isPureReactComponent
          ? !sr(n, r) || !sr(l, i)
          : !0
    );
  }
  function su(e, t, n) {
    var r = !1,
      l = Ft,
      i = t.contextType;
    return (
      typeof i == "object" && i !== null
        ? (i = lt(i))
        : ((l = Ve(t) ? rn : He.current),
          (r = t.contextTypes),
          (i = (r = r != null) ? Pn(e, l) : Ft)),
      (t = new t(n, i)),
      (e.memoizedState =
        t.state !== null && t.state !== void 0 ? t.state : null),
      (t.updater = Nl),
      (e.stateNode = t),
      (t._reactInternals = e),
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = l),
        (e.__reactInternalMemoizedMaskedChildContext = i)),
      t
    );
  }
  function uu(e, t, n, r) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, r),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, r),
      t.state !== e && Nl.enqueueReplaceState(t, t.state, null));
  }
  function ho(e, t, n, r) {
    var l = e.stateNode;
    ((l.props = n), (l.state = e.memoizedState), (l.refs = {}), eo(e));
    var i = t.contextType;
    (typeof i == "object" && i !== null
      ? (l.context = lt(i))
      : ((i = Ve(t) ? rn : He.current), (l.context = Pn(e, i))),
      (l.state = e.memoizedState),
      (i = t.getDerivedStateFromProps),
      typeof i == "function" && (mo(e, t, i, n), (l.state = e.memoizedState)),
      typeof t.getDerivedStateFromProps == "function" ||
        typeof l.getSnapshotBeforeUpdate == "function" ||
        (typeof l.UNSAFE_componentWillMount != "function" &&
          typeof l.componentWillMount != "function") ||
        ((t = l.state),
        typeof l.componentWillMount == "function" && l.componentWillMount(),
        typeof l.UNSAFE_componentWillMount == "function" &&
          l.UNSAFE_componentWillMount(),
        t !== l.state && Nl.enqueueReplaceState(l, l.state, null),
        vl(e, n, l, r),
        (l.state = e.memoizedState)),
      typeof l.componentDidMount == "function" && (e.flags |= 4194308));
  }
  function Hn(e, t) {
    try {
      var n = "",
        r = t;
      do ((n += oe(r)), (r = r.return));
      while (r);
      var l = n;
    } catch (i) {
      l =
        `
Error generating stack: ` +
        i.message +
        `
` +
        i.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function go(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function vo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  var cf = typeof WeakMap == "function" ? WeakMap : Map;
  function cu(e, t, n) {
    ((n = Pt(-1, n)), (n.tag = 3), (n.payload = { element: null }));
    var r = t.value;
    return (
      (n.callback = function () {
        (Ll || ((Ll = !0), (zo = r)), vo(e, t));
      }),
      n
    );
  }
  function du(e, t, n) {
    ((n = Pt(-1, n)), (n.tag = 3));
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      ((n.payload = function () {
        return r(l);
      }),
        (n.callback = function () {
          vo(e, t);
        }));
    }
    var i = e.stateNode;
    return (
      i !== null &&
        typeof i.componentDidCatch == "function" &&
        (n.callback = function () {
          (vo(e, t),
            typeof r != "function" &&
              (Vt === null ? (Vt = new Set([this])) : Vt.add(this)));
          var a = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: a !== null ? a : "",
          });
        }),
      n
    );
  }
  function fu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new cf();
      var l = new Set();
      r.set(t, l);
    } else ((l = r.get(t)), l === void 0 && ((l = new Set()), r.set(t, l)));
    l.has(n) || (l.add(n), (e = Nf.bind(null, e, t, n)), t.then(e, e));
  }
  function pu(e) {
    do {
      var t;
      if (
        ((t = e.tag === 13) &&
          ((t = e.memoizedState),
          (t = t !== null ? t.dehydrated !== null : !0)),
        t)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function mu(e, t, n, r, l) {
    return (e.mode & 1) === 0
      ? (e === t
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (n.flags |= 131072),
            (n.flags &= -52805),
            n.tag === 1 &&
              (n.alternate === null
                ? (n.tag = 17)
                : ((t = Pt(-1, 1)), (t.tag = 2), Bt(n, t, 1))),
            (n.lanes |= 1)),
        e)
      : ((e.flags |= 65536), (e.lanes = l), e);
  }
  var df = q.ReactCurrentOwner,
    $e = !1;
  function Ae(e, t, n, r) {
    t.child = e === null ? bs(t, null, n, r) : zn(t, e.child, n, r);
  }
  function hu(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return (
      bn(t, l),
      (r = ao(e, t, n, r, i, l)),
      (n = so()),
      e !== null && !$e
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~l),
          It(e, t, l))
        : (ve && n && Vi(t), (t.flags |= 1), Ae(e, t, r, l), t.child)
    );
  }
  function gu(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" &&
        !Fo(i) &&
        i.defaultProps === void 0 &&
        n.compare === null &&
        n.defaultProps === void 0
        ? ((t.tag = 15), (t.type = i), vu(e, t, i, r, l))
        : ((e = Ml(n.type, null, r, t, t.mode, l)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((i = e.child), (e.lanes & l) === 0)) {
      var a = i.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : sr), n(a, r) && e.ref === t.ref)
      )
        return It(e, t, l);
    }
    return (
      (t.flags |= 1),
      (e = Yt(i, r)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function vu(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (sr(i, r) && e.ref === t.ref)
        if ((($e = !1), (t.pendingProps = r = i), (e.lanes & l) !== 0))
          (e.flags & 131072) !== 0 && ($e = !0);
        else return ((t.lanes = e.lanes), It(e, t, l));
    }
    return xo(e, t, n, r, l);
  }
  function xu(e, t, n) {
    var r = t.pendingProps,
      l = r.children,
      i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
      if ((t.mode & 1) === 0)
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          fe(Dn, tt),
          (tt |= n));
      else {
        if ((n & 1073741824) === 0)
          return (
            (e = i !== null ? i.baseLanes | n : n),
            (t.lanes = t.childLanes = 1073741824),
            (t.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (t.updateQueue = null),
            fe(Dn, tt),
            (tt |= e),
            null
          );
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (r = i !== null ? i.baseLanes : n),
          fe(Dn, tt),
          (tt |= r));
      }
    else
      (i !== null ? ((r = i.baseLanes | n), (t.memoizedState = null)) : (r = n),
        fe(Dn, tt),
        (tt |= r));
    return (Ae(e, t, l, n), t.child);
  }
  function yu(e, t) {
    var n = t.ref;
    ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
      ((t.flags |= 512), (t.flags |= 2097152));
  }
  function xo(e, t, n, r, l) {
    var i = Ve(n) ? rn : He.current;
    return (
      (i = Pn(t, i)),
      bn(t, l),
      (n = ao(e, t, n, r, i, l)),
      (r = so()),
      e !== null && !$e
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~l),
          It(e, t, l))
        : (ve && r && Vi(t), (t.flags |= 1), Ae(e, t, n, l), t.child)
    );
  }
  function wu(e, t, n, r, l) {
    if (Ve(n)) {
      var i = !0;
      sl(t);
    } else i = !1;
    if ((bn(t, l), t.stateNode === null))
      (_l(e, t), su(t, n, r), ho(t, n, r, l), (r = !0));
    else if (e === null) {
      var a = t.stateNode,
        d = t.memoizedProps;
      a.props = d;
      var f = a.context,
        y = n.contextType;
      typeof y == "object" && y !== null
        ? (y = lt(y))
        : ((y = Ve(n) ? rn : He.current), (y = Pn(t, y)));
      var C = n.getDerivedStateFromProps,
        P =
          typeof C == "function" ||
          typeof a.getSnapshotBeforeUpdate == "function";
      (P ||
        (typeof a.UNSAFE_componentWillReceiveProps != "function" &&
          typeof a.componentWillReceiveProps != "function") ||
        ((d !== r || f !== y) && uu(t, a, r, y)),
        (Ut = !1));
      var E = t.memoizedState;
      ((a.state = E),
        vl(t, r, a, l),
        (f = t.memoizedState),
        d !== r || E !== f || We.current || Ut
          ? (typeof C == "function" && (mo(t, n, C, r), (f = t.memoizedState)),
            (d = Ut || au(t, n, d, r, E, f, y))
              ? (P ||
                  (typeof a.UNSAFE_componentWillMount != "function" &&
                    typeof a.componentWillMount != "function") ||
                  (typeof a.componentWillMount == "function" &&
                    a.componentWillMount(),
                  typeof a.UNSAFE_componentWillMount == "function" &&
                    a.UNSAFE_componentWillMount()),
                typeof a.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof a.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = r),
                (t.memoizedState = f)),
            (a.props = r),
            (a.state = f),
            (a.context = y),
            (r = d))
          : (typeof a.componentDidMount == "function" && (t.flags |= 4194308),
            (r = !1)));
    } else {
      ((a = t.stateNode),
        Hs(e, t),
        (d = t.memoizedProps),
        (y = t.type === t.elementType ? d : ft(t.type, d)),
        (a.props = y),
        (P = t.pendingProps),
        (E = a.context),
        (f = n.contextType),
        typeof f == "object" && f !== null
          ? (f = lt(f))
          : ((f = Ve(n) ? rn : He.current), (f = Pn(t, f))));
      var H = n.getDerivedStateFromProps;
      ((C =
        typeof H == "function" ||
        typeof a.getSnapshotBeforeUpdate == "function") ||
        (typeof a.UNSAFE_componentWillReceiveProps != "function" &&
          typeof a.componentWillReceiveProps != "function") ||
        ((d !== P || E !== f) && uu(t, a, r, f)),
        (Ut = !1),
        (E = t.memoizedState),
        (a.state = E),
        vl(t, r, a, l));
      var A = t.memoizedState;
      d !== P || E !== A || We.current || Ut
        ? (typeof H == "function" && (mo(t, n, H, r), (A = t.memoizedState)),
          (y = Ut || au(t, n, y, r, E, A, f) || !1)
            ? (C ||
                (typeof a.UNSAFE_componentWillUpdate != "function" &&
                  typeof a.componentWillUpdate != "function") ||
                (typeof a.componentWillUpdate == "function" &&
                  a.componentWillUpdate(r, A, f),
                typeof a.UNSAFE_componentWillUpdate == "function" &&
                  a.UNSAFE_componentWillUpdate(r, A, f)),
              typeof a.componentDidUpdate == "function" && (t.flags |= 4),
              typeof a.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof a.componentDidUpdate != "function" ||
                (d === e.memoizedProps && E === e.memoizedState) ||
                (t.flags |= 4),
              typeof a.getSnapshotBeforeUpdate != "function" ||
                (d === e.memoizedProps && E === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = r),
              (t.memoizedState = A)),
          (a.props = r),
          (a.state = A),
          (a.context = f),
          (r = y))
        : (typeof a.componentDidUpdate != "function" ||
            (d === e.memoizedProps && E === e.memoizedState) ||
            (t.flags |= 4),
          typeof a.getSnapshotBeforeUpdate != "function" ||
            (d === e.memoizedProps && E === e.memoizedState) ||
            (t.flags |= 1024),
          (r = !1));
    }
    return yo(e, t, n, r, i, l);
  }
  function yo(e, t, n, r, l, i) {
    yu(e, t);
    var a = (t.flags & 128) !== 0;
    if (!r && !a) return (l && Es(t, n, !1), It(e, t, i));
    ((r = t.stateNode), (df.current = t));
    var d =
      a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return (
      (t.flags |= 1),
      e !== null && a
        ? ((t.child = zn(t, e.child, null, i)), (t.child = zn(t, null, d, i)))
        : Ae(e, t, d, i),
      (t.memoizedState = r.state),
      l && Es(t, n, !0),
      t.child
    );
  }
  function ku(e) {
    var t = e.stateNode;
    (t.pendingContext
      ? js(e, t.pendingContext, t.pendingContext !== t.context)
      : t.context && js(e, t.context, !1),
      to(e, t.containerInfo));
  }
  function Su(e, t, n, r, l) {
    return (Ln(), Yi(l), (t.flags |= 256), Ae(e, t, n, r), t.child);
  }
  var wo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ko(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function ju(e, t, n) {
    var r = t.pendingProps,
      l = xe.current,
      i = !1,
      a = (t.flags & 128) !== 0,
      d;
    if (
      ((d = a) ||
        (d = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
      d
        ? ((i = !0), (t.flags &= -129))
        : (e === null || e.memoizedState !== null) && (l |= 1),
      fe(xe, l & 1),
      e === null)
    )
      return (
        Qi(t),
        (e = t.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? ((t.mode & 1) === 0
              ? (t.lanes = 1)
              : e.data === "$!"
                ? (t.lanes = 8)
                : (t.lanes = 1073741824),
            null)
          : ((a = r.children),
            (e = r.fallback),
            i
              ? ((r = t.mode),
                (i = t.child),
                (a = { mode: "hidden", children: a }),
                (r & 1) === 0 && i !== null
                  ? ((i.childLanes = 0), (i.pendingProps = a))
                  : (i = Dl(a, r, 0, null)),
                (e = mn(e, r, n, null)),
                (i.return = t),
                (e.return = t),
                (i.sibling = e),
                (t.child = i),
                (t.child.memoizedState = ko(n)),
                (t.memoizedState = wo),
                e)
              : So(t, a))
      );
    if (((l = e.memoizedState), l !== null && ((d = l.dehydrated), d !== null)))
      return ff(e, t, a, r, d, l, n);
    if (i) {
      ((i = r.fallback), (a = t.mode), (l = e.child), (d = l.sibling));
      var f = { mode: "hidden", children: r.children };
      return (
        (a & 1) === 0 && t.child !== l
          ? ((r = t.child),
            (r.childLanes = 0),
            (r.pendingProps = f),
            (t.deletions = null))
          : ((r = Yt(l, f)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
        d !== null ? (i = Yt(d, i)) : ((i = mn(i, a, n, null)), (i.flags |= 2)),
        (i.return = t),
        (r.return = t),
        (r.sibling = i),
        (t.child = r),
        (r = i),
        (i = t.child),
        (a = e.child.memoizedState),
        (a =
          a === null
            ? ko(n)
            : {
                baseLanes: a.baseLanes | n,
                cachePool: null,
                transitions: a.transitions,
              }),
        (i.memoizedState = a),
        (i.childLanes = e.childLanes & ~n),
        (t.memoizedState = wo),
        r
      );
    }
    return (
      (i = e.child),
      (e = i.sibling),
      (r = Yt(i, { mode: "visible", children: r.children })),
      (t.mode & 1) === 0 && (r.lanes = n),
      (r.return = t),
      (r.sibling = null),
      e !== null &&
        ((n = t.deletions),
        n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
      (t.child = r),
      (t.memoizedState = null),
      r
    );
  }
  function So(e, t) {
    return (
      (t = Dl({ mode: "visible", children: t }, e.mode, 0, null)),
      (t.return = e),
      (e.child = t)
    );
  }
  function El(e, t, n, r) {
    return (
      r !== null && Yi(r),
      zn(t, e.child, null, n),
      (e = So(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function ff(e, t, n, r, l, i, a) {
    if (n)
      return t.flags & 256
        ? ((t.flags &= -257), (r = go(Error(u(422)))), El(e, t, a, r))
        : t.memoizedState !== null
          ? ((t.child = e.child), (t.flags |= 128), null)
          : ((i = r.fallback),
            (l = t.mode),
            (r = Dl({ mode: "visible", children: r.children }, l, 0, null)),
            (i = mn(i, l, a, null)),
            (i.flags |= 2),
            (r.return = t),
            (i.return = t),
            (r.sibling = i),
            (t.child = r),
            (t.mode & 1) !== 0 && zn(t, e.child, null, a),
            (t.child.memoizedState = ko(a)),
            (t.memoizedState = wo),
            i);
    if ((t.mode & 1) === 0) return El(e, t, a, null);
    if (l.data === "$!") {
      if (((r = l.nextSibling && l.nextSibling.dataset), r)) var d = r.dgst;
      return (
        (r = d),
        (i = Error(u(419))),
        (r = go(i, r, void 0)),
        El(e, t, a, r)
      );
    }
    if (((d = (a & e.childLanes) !== 0), $e || d)) {
      if (((r = Le), r !== null)) {
        switch (a & -a) {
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
            l = 0;
        }
        ((l = (l & (r.suspendedLanes | a)) !== 0 ? 0 : l),
          l !== 0 &&
            l !== i.retryLane &&
            ((i.retryLane = l), Ct(e, l), ht(r, e, l, -1)));
      }
      return (Do(), (r = go(Error(u(421)))), El(e, t, a, r));
    }
    return l.data === "$?"
      ? ((t.flags |= 128),
        (t.child = e.child),
        (t = Ef.bind(null, e)),
        (l._reactRetry = t),
        null)
      : ((e = i.treeContext),
        (et = Mt(l.nextSibling)),
        (qe = t),
        (ve = !0),
        (dt = null),
        e !== null &&
          ((nt[rt++] = Et),
          (nt[rt++] = _t),
          (nt[rt++] = ln),
          (Et = e.id),
          (_t = e.overflow),
          (ln = t)),
        (t = So(t, r.children)),
        (t.flags |= 4096),
        t);
  }
  function Nu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    (r !== null && (r.lanes |= t), Zi(e.return, t, n));
  }
  function jo(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: n,
          tailMode: l,
        })
      : ((i.isBackwards = t),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = r),
        (i.tail = n),
        (i.tailMode = l));
  }
  function Eu(e, t, n) {
    var r = t.pendingProps,
      l = r.revealOrder,
      i = r.tail;
    if ((Ae(e, t, r.children, n), (r = xe.current), (r & 2) !== 0))
      ((r = (r & 1) | 2), (t.flags |= 128));
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null;) {
          if (e.tag === 13) e.memoizedState !== null && Nu(e, n, t);
          else if (e.tag === 19) Nu(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      r &= 1;
    }
    if ((fe(xe, r), (t.mode & 1) === 0)) t.memoizedState = null;
    else
      switch (l) {
        case "forwards":
          for (n = t.child, l = null; n !== null;)
            ((e = n.alternate),
              e !== null && xl(e) === null && (l = n),
              (n = n.sibling));
          ((n = l),
            n === null
              ? ((l = t.child), (t.child = null))
              : ((l = n.sibling), (n.sibling = null)),
            jo(t, !1, l, n, i));
          break;
        case "backwards":
          for (n = null, l = t.child, t.child = null; l !== null;) {
            if (((e = l.alternate), e !== null && xl(e) === null)) {
              t.child = l;
              break;
            }
            ((e = l.sibling), (l.sibling = n), (n = l), (l = e));
          }
          jo(t, !0, n, null, i);
          break;
        case "together":
          jo(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
    return t.child;
  }
  function _l(e, t) {
    (t.mode & 1) === 0 &&
      e !== null &&
      ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
  }
  function It(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (cn |= t.lanes),
      (n & t.childLanes) === 0)
    )
      return null;
    if (e !== null && t.child !== e.child) throw Error(u(153));
    if (t.child !== null) {
      for (
        e = t.child, n = Yt(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (n = n.sibling = Yt(e, e.pendingProps)),
          (n.return = t));
      n.sibling = null;
    }
    return t.child;
  }
  function pf(e, t, n) {
    switch (t.tag) {
      case 3:
        (ku(t), Ln());
        break;
      case 5:
        Fs(t);
        break;
      case 1:
        Ve(t.type) && sl(t);
        break;
      case 4:
        to(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context,
          l = t.memoizedProps.value;
        (fe(ml, r._currentValue), (r._currentValue = l));
        break;
      case 13:
        if (((r = t.memoizedState), r !== null))
          return r.dehydrated !== null
            ? (fe(xe, xe.current & 1), (t.flags |= 128), null)
            : (n & t.child.childLanes) !== 0
              ? ju(e, t, n)
              : (fe(xe, xe.current & 1),
                (e = It(e, t, n)),
                e !== null ? e.sibling : null);
        fe(xe, xe.current & 1);
        break;
      case 19:
        if (((r = (n & t.childLanes) !== 0), (e.flags & 128) !== 0)) {
          if (r) return Eu(e, t, n);
          t.flags |= 128;
        }
        if (
          ((l = t.memoizedState),
          l !== null &&
            ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
          fe(xe, xe.current),
          r)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((t.lanes = 0), xu(e, t, n));
    }
    return It(e, t, n);
  }
  var _u, No, Cu, Pu;
  ((_u = function (e, t) {
    for (var n = t.child; n !== null;) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null;) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
  }),
    (No = function () {}),
    (Cu = function (e, t, n, r) {
      var l = e.memoizedProps;
      if (l !== r) {
        ((e = t.stateNode), sn(yt.current));
        var i = null;
        switch (n) {
          case "input":
            ((l = Zl(e, l)), (r = Zl(e, r)), (i = []));
            break;
          case "select":
            ((l = F({}, l, { value: void 0 })),
              (r = F({}, r, { value: void 0 })),
              (i = []));
            break;
          case "textarea":
            ((l = ti(e, l)), (r = ti(e, r)), (i = []));
            break;
          default:
            typeof l.onClick != "function" &&
              typeof r.onClick == "function" &&
              (e.onclick = il);
        }
        ri(n, r);
        var a;
        n = null;
        for (y in l)
          if (!r.hasOwnProperty(y) && l.hasOwnProperty(y) && l[y] != null)
            if (y === "style") {
              var d = l[y];
              for (a in d) d.hasOwnProperty(a) && (n || (n = {}), (n[a] = ""));
            } else
              y !== "dangerouslySetInnerHTML" &&
                y !== "children" &&
                y !== "suppressContentEditableWarning" &&
                y !== "suppressHydrationWarning" &&
                y !== "autoFocus" &&
                (h.hasOwnProperty(y)
                  ? i || (i = [])
                  : (i = i || []).push(y, null));
        for (y in r) {
          var f = r[y];
          if (
            ((d = l != null ? l[y] : void 0),
            r.hasOwnProperty(y) && f !== d && (f != null || d != null))
          )
            if (y === "style")
              if (d) {
                for (a in d)
                  !d.hasOwnProperty(a) ||
                    (f && f.hasOwnProperty(a)) ||
                    (n || (n = {}), (n[a] = ""));
                for (a in f)
                  f.hasOwnProperty(a) &&
                    d[a] !== f[a] &&
                    (n || (n = {}), (n[a] = f[a]));
              } else (n || (i || (i = []), i.push(y, n)), (n = f));
            else
              y === "dangerouslySetInnerHTML"
                ? ((f = f ? f.__html : void 0),
                  (d = d ? d.__html : void 0),
                  f != null && d !== f && (i = i || []).push(y, f))
                : y === "children"
                  ? (typeof f != "string" && typeof f != "number") ||
                    (i = i || []).push(y, "" + f)
                  : y !== "suppressContentEditableWarning" &&
                    y !== "suppressHydrationWarning" &&
                    (h.hasOwnProperty(y)
                      ? (f != null && y === "onScroll" && me("scroll", e),
                        i || d === f || (i = []))
                      : (i = i || []).push(y, f));
        }
        n && (i = i || []).push("style", n);
        var y = i;
        (t.updateQueue = y) && (t.flags |= 4);
      }
    }),
    (Pu = function (e, t, n, r) {
      n !== r && (t.flags |= 4);
    }));
  function jr(e, t) {
    if (!ve)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null;)
            (t.alternate !== null && (n = t), (t = t.sibling));
          n === null ? (e.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = e.tail;
          for (var r = null; n !== null;)
            (n.alternate !== null && (r = n), (n = n.sibling));
          r === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (r.sibling = null);
      }
  }
  function De(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      r = 0;
    if (t)
      for (var l = e.child; l !== null;)
        ((n |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags & 14680064),
          (r |= l.flags & 14680064),
          (l.return = e),
          (l = l.sibling));
    else
      for (l = e.child; l !== null;)
        ((n |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags),
          (r |= l.flags),
          (l.return = e),
          (l = l.sibling));
    return ((e.subtreeFlags |= r), (e.childLanes = n), t);
  }
  function mf(e, t, n) {
    var r = t.pendingProps;
    switch (($i(t), t.tag)) {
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
        return (De(t), null);
      case 1:
        return (Ve(t.type) && al(), De(t), null);
      case 3:
        return (
          (r = t.stateNode),
          On(),
          he(We),
          he(He),
          lo(),
          r.pendingContext &&
            ((r.context = r.pendingContext), (r.pendingContext = null)),
          (e === null || e.child === null) &&
            (fl(t)
              ? (t.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), dt !== null && (Oo(dt), (dt = null)))),
          No(e, t),
          De(t),
          null
        );
      case 5:
        no(t);
        var l = sn(xr.current);
        if (((n = t.type), e !== null && t.stateNode != null))
          (Cu(e, t, n, r, l),
            e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(u(166));
            return (De(t), null);
          }
          if (((e = sn(yt.current)), fl(t))) {
            ((r = t.stateNode), (n = t.type));
            var i = t.memoizedProps;
            switch (((r[xt] = t), (r[pr] = i), (e = (t.mode & 1) !== 0), n)) {
              case "dialog":
                (me("cancel", r), me("close", r));
                break;
              case "iframe":
              case "object":
              case "embed":
                me("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < cr.length; l++) me(cr[l], r);
                break;
              case "source":
                me("error", r);
                break;
              case "img":
              case "image":
              case "link":
                (me("error", r), me("load", r));
                break;
              case "details":
                me("toggle", r);
                break;
              case "input":
                (sa(r, i), me("invalid", r));
                break;
              case "select":
                ((r._wrapperState = { wasMultiple: !!i.multiple }),
                  me("invalid", r));
                break;
              case "textarea":
                (da(r, i), me("invalid", r));
            }
            (ri(n, i), (l = null));
            for (var a in i)
              if (i.hasOwnProperty(a)) {
                var d = i[a];
                a === "children"
                  ? typeof d == "string"
                    ? r.textContent !== d &&
                      (i.suppressHydrationWarning !== !0 &&
                        ll(r.textContent, d, e),
                      (l = ["children", d]))
                    : typeof d == "number" &&
                      r.textContent !== "" + d &&
                      (i.suppressHydrationWarning !== !0 &&
                        ll(r.textContent, d, e),
                      (l = ["children", "" + d]))
                  : h.hasOwnProperty(a) &&
                    d != null &&
                    a === "onScroll" &&
                    me("scroll", r);
              }
            switch (n) {
              case "input":
                (Or(r), ca(r, i, !0));
                break;
              case "textarea":
                (Or(r), pa(r));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = il);
            }
            ((r = l), (t.updateQueue = r), r !== null && (t.flags |= 4));
          } else {
            ((a = l.nodeType === 9 ? l : l.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = ma(n)),
              e === "http://www.w3.org/1999/xhtml"
                ? n === "script"
                  ? ((e = a.createElement("div")),
                    (e.innerHTML = "<script><\/script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof r.is == "string"
                    ? (e = a.createElement(n, { is: r.is }))
                    : ((e = a.createElement(n)),
                      n === "select" &&
                        ((a = e),
                        r.multiple
                          ? (a.multiple = !0)
                          : r.size && (a.size = r.size)))
                : (e = a.createElementNS(e, n)),
              (e[xt] = t),
              (e[pr] = r),
              _u(e, t, !1, !1),
              (t.stateNode = e));
            e: {
              switch (((a = li(n, r)), n)) {
                case "dialog":
                  (me("cancel", e), me("close", e), (l = r));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (me("load", e), (l = r));
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < cr.length; l++) me(cr[l], e);
                  l = r;
                  break;
                case "source":
                  (me("error", e), (l = r));
                  break;
                case "img":
                case "image":
                case "link":
                  (me("error", e), me("load", e), (l = r));
                  break;
                case "details":
                  (me("toggle", e), (l = r));
                  break;
                case "input":
                  (sa(e, r), (l = Zl(e, r)), me("invalid", e));
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  ((e._wrapperState = { wasMultiple: !!r.multiple }),
                    (l = F({}, r, { value: void 0 })),
                    me("invalid", e));
                  break;
                case "textarea":
                  (da(e, r), (l = ti(e, r)), me("invalid", e));
                  break;
                default:
                  l = r;
              }
              (ri(n, l), (d = l));
              for (i in d)
                if (d.hasOwnProperty(i)) {
                  var f = d[i];
                  i === "style"
                    ? va(e, f)
                    : i === "dangerouslySetInnerHTML"
                      ? ((f = f ? f.__html : void 0), f != null && ha(e, f))
                      : i === "children"
                        ? typeof f == "string"
                          ? (n !== "textarea" || f !== "") && $n(e, f)
                          : typeof f == "number" && $n(e, "" + f)
                        : i !== "suppressContentEditableWarning" &&
                          i !== "suppressHydrationWarning" &&
                          i !== "autoFocus" &&
                          (h.hasOwnProperty(i)
                            ? f != null && i === "onScroll" && me("scroll", e)
                            : f != null && Z(e, i, f, a));
                }
              switch (n) {
                case "input":
                  (Or(e), ca(e, r, !1));
                  break;
                case "textarea":
                  (Or(e), pa(e));
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ue(r.value));
                  break;
                case "select":
                  ((e.multiple = !!r.multiple),
                    (i = r.value),
                    i != null
                      ? gn(e, !!r.multiple, i, !1)
                      : r.defaultValue != null &&
                        gn(e, !!r.multiple, r.defaultValue, !0));
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = il);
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
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
        }
        return (De(t), null);
      case 6:
        if (e && t.stateNode != null) Pu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(u(166));
          if (((n = sn(xr.current)), sn(yt.current), fl(t))) {
            if (
              ((r = t.stateNode),
              (n = t.memoizedProps),
              (r[xt] = t),
              (i = r.nodeValue !== n) && ((e = qe), e !== null))
            )
              switch (e.tag) {
                case 3:
                  ll(r.nodeValue, n, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    ll(r.nodeValue, n, (e.mode & 1) !== 0);
              }
            i && (t.flags |= 4);
          } else
            ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
              (r[xt] = t),
              (t.stateNode = r));
        }
        return (De(t), null);
      case 13:
        if (
          (he(xe),
          (r = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (ve && et !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0)
            (Ls(), Ln(), (t.flags |= 98560), (i = !1));
          else if (((i = fl(t)), r !== null && r.dehydrated !== null)) {
            if (e === null) {
              if (!i) throw Error(u(318));
              if (
                ((i = t.memoizedState),
                (i = i !== null ? i.dehydrated : null),
                !i)
              )
                throw Error(u(317));
              i[xt] = t;
            } else
              (Ln(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (De(t), (i = !1));
          } else (dt !== null && (Oo(dt), (dt = null)), (i = !0));
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0
          ? ((t.lanes = n), t)
          : ((r = r !== null),
            r !== (e !== null && e.memoizedState !== null) &&
              r &&
              ((t.child.flags |= 8192),
              (t.mode & 1) !== 0 &&
                (e === null || (xe.current & 1) !== 0
                  ? Ie === 0 && (Ie = 3)
                  : Do())),
            t.updateQueue !== null && (t.flags |= 4),
            De(t),
            null);
      case 4:
        return (
          On(),
          No(e, t),
          e === null && dr(t.stateNode.containerInfo),
          De(t),
          null
        );
      case 10:
        return (Ji(t.type._context), De(t), null);
      case 17:
        return (Ve(t.type) && al(), De(t), null);
      case 19:
        if ((he(xe), (i = t.memoizedState), i === null)) return (De(t), null);
        if (((r = (t.flags & 128) !== 0), (a = i.rendering), a === null))
          if (r) jr(i, !1);
          else {
            if (Ie !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((a = xl(e)), a !== null)) {
                  for (
                    t.flags |= 128,
                      jr(i, !1),
                      r = a.updateQueue,
                      r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                      t.subtreeFlags = 0,
                      r = n,
                      n = t.child;
                    n !== null;
                  )
                    ((i = n),
                      (e = r),
                      (i.flags &= 14680066),
                      (a = i.alternate),
                      a === null
                        ? ((i.childLanes = 0),
                          (i.lanes = e),
                          (i.child = null),
                          (i.subtreeFlags = 0),
                          (i.memoizedProps = null),
                          (i.memoizedState = null),
                          (i.updateQueue = null),
                          (i.dependencies = null),
                          (i.stateNode = null))
                        : ((i.childLanes = a.childLanes),
                          (i.lanes = a.lanes),
                          (i.child = a.child),
                          (i.subtreeFlags = 0),
                          (i.deletions = null),
                          (i.memoizedProps = a.memoizedProps),
                          (i.memoizedState = a.memoizedState),
                          (i.updateQueue = a.updateQueue),
                          (i.type = a.type),
                          (e = a.dependencies),
                          (i.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (n = n.sibling));
                  return (fe(xe, (xe.current & 1) | 2), t.child);
                }
                e = e.sibling;
              }
            i.tail !== null &&
              Ne() > Fn &&
              ((t.flags |= 128), (r = !0), jr(i, !1), (t.lanes = 4194304));
          }
        else {
          if (!r)
            if (((e = xl(a)), e !== null)) {
              if (
                ((t.flags |= 128),
                (r = !0),
                (n = e.updateQueue),
                n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                jr(i, !0),
                i.tail === null &&
                  i.tailMode === "hidden" &&
                  !a.alternate &&
                  !ve)
              )
                return (De(t), null);
            } else
              2 * Ne() - i.renderingStartTime > Fn &&
                n !== 1073741824 &&
                ((t.flags |= 128), (r = !0), jr(i, !1), (t.lanes = 4194304));
          i.isBackwards
            ? ((a.sibling = t.child), (t.child = a))
            : ((n = i.last),
              n !== null ? (n.sibling = a) : (t.child = a),
              (i.last = a));
        }
        return i.tail !== null
          ? ((t = i.tail),
            (i.rendering = t),
            (i.tail = t.sibling),
            (i.renderingStartTime = Ne()),
            (t.sibling = null),
            (n = xe.current),
            fe(xe, r ? (n & 1) | 2 : n & 1),
            t)
          : (De(t), null);
      case 22:
      case 23:
        return (
          Mo(),
          (r = t.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
          r && (t.mode & 1) !== 0
            ? (tt & 1073741824) !== 0 &&
              (De(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : De(t),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function hf(e, t) {
    switch (($i(t), t.tag)) {
      case 1:
        return (
          Ve(t.type) && al(),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          On(),
          he(We),
          he(He),
          lo(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 5:
        return (no(t), null);
      case 13:
        if (
          (he(xe), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(u(340));
          Ln();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (he(xe), null);
      case 4:
        return (On(), null);
      case 10:
        return (Ji(t.type._context), null);
      case 22:
      case 23:
        return (Mo(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Cl = !1,
    Fe = !1,
    gf = typeof WeakSet == "function" ? WeakSet : Set,
    D = null;
  function Mn(e, t) {
    var n = e.ref;
    if (n !== null)
      if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          ke(e, t, r);
        }
      else n.current = null;
  }
  function Eo(e, t, n) {
    try {
      n();
    } catch (r) {
      ke(e, t, r);
    }
  }
  var Iu = !1;
  function vf(e, t) {
    if (((Hi = Qr), (e = as()), Pi(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var r = n.getSelection && n.getSelection();
          if (r && r.rangeCount !== 0) {
            n = r.anchorNode;
            var l = r.anchorOffset,
              i = r.focusNode;
            r = r.focusOffset;
            try {
              (n.nodeType, i.nodeType);
            } catch {
              n = null;
              break e;
            }
            var a = 0,
              d = -1,
              f = -1,
              y = 0,
              C = 0,
              P = e,
              E = null;
            t: for (;;) {
              for (
                var H;
                P !== n || (l !== 0 && P.nodeType !== 3) || (d = a + l),
                  P !== i || (r !== 0 && P.nodeType !== 3) || (f = a + r),
                  P.nodeType === 3 && (a += P.nodeValue.length),
                  (H = P.firstChild) !== null;
              )
                ((E = P), (P = H));
              for (;;) {
                if (P === e) break t;
                if (
                  (E === n && ++y === l && (d = a),
                  E === i && ++C === r && (f = a),
                  (H = P.nextSibling) !== null)
                )
                  break;
                ((P = E), (E = P.parentNode));
              }
              P = H;
            }
            n = d === -1 || f === -1 ? null : { start: d, end: f };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      Mi = { focusedElem: e, selectionRange: n }, Qr = !1, D = t;
      D !== null;
    )
      if (((t = D), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
        ((e.return = t), (D = e));
      else
        for (; D !== null;) {
          t = D;
          try {
            var A = t.alternate;
            if ((t.flags & 1024) !== 0)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (A !== null) {
                    var U = A.memoizedProps,
                      Ee = A.memoizedState,
                      v = t.stateNode,
                      m = v.getSnapshotBeforeUpdate(
                        t.elementType === t.type ? U : ft(t.type, U),
                        Ee,
                      );
                    v.__reactInternalSnapshotBeforeUpdate = m;
                  }
                  break;
                case 3:
                  var x = t.stateNode.containerInfo;
                  x.nodeType === 1
                    ? (x.textContent = "")
                    : x.nodeType === 9 &&
                      x.documentElement &&
                      x.removeChild(x.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(u(163));
              }
          } catch (T) {
            ke(t, t.return, T);
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (D = e));
            break;
          }
          D = t.return;
        }
    return ((A = Iu), (Iu = !1), A);
  }
  function Nr(e, t, n) {
    var r = t.updateQueue;
    if (((r = r !== null ? r.lastEffect : null), r !== null)) {
      var l = (r = r.next);
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          ((l.destroy = void 0), i !== void 0 && Eo(t, n, i));
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function Pl(e, t) {
    if (
      ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
    ) {
      var n = (t = t.next);
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function _o(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : (t.current = e);
    }
  }
  function Tu(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), Tu(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((t = e.stateNode),
        t !== null &&
          (delete t[xt],
          delete t[pr],
          delete t[Ui],
          delete t[Zd],
          delete t[qd])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  function Lu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function zu(e) {
    e: for (;;) {
      for (; e.sibling === null;) {
        if (e.return === null || Lu(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Co(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((e = e.stateNode),
        t
          ? n.nodeType === 8
            ? n.parentNode.insertBefore(e, t)
            : n.insertBefore(e, t)
          : (n.nodeType === 8
              ? ((t = n.parentNode), t.insertBefore(e, n))
              : ((t = n), t.appendChild(e)),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = il)));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (Co(e, t, n), e = e.sibling; e !== null;)
        (Co(e, t, n), (e = e.sibling));
  }
  function Po(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (Po(e, t, n), e = e.sibling; e !== null;)
        (Po(e, t, n), (e = e.sibling));
  }
  var Re = null,
    pt = !1;
  function Wt(e, t, n) {
    for (n = n.child; n !== null;) (Ru(e, t, n), (n = n.sibling));
  }
  function Ru(e, t, n) {
    if (vt && typeof vt.onCommitFiberUnmount == "function")
      try {
        vt.onCommitFiberUnmount(Ur, n);
      } catch {}
    switch (n.tag) {
      case 5:
        Fe || Mn(n, t);
      case 6:
        var r = Re,
          l = pt;
        ((Re = null),
          Wt(e, t, n),
          (Re = r),
          (pt = l),
          Re !== null &&
            (pt
              ? ((e = Re),
                (n = n.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(n)
                  : e.removeChild(n))
              : Re.removeChild(n.stateNode)));
        break;
      case 18:
        Re !== null &&
          (pt
            ? ((e = Re),
              (n = n.stateNode),
              e.nodeType === 8
                ? Ai(e.parentNode, n)
                : e.nodeType === 1 && Ai(e, n),
              nr(e))
            : Ai(Re, n.stateNode));
        break;
      case 4:
        ((r = Re),
          (l = pt),
          (Re = n.stateNode.containerInfo),
          (pt = !0),
          Wt(e, t, n),
          (Re = r),
          (pt = l));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !Fe &&
          ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
        ) {
          l = r = r.next;
          do {
            var i = l,
              a = i.destroy;
            ((i = i.tag),
              a !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && Eo(n, t, a),
              (l = l.next));
          } while (l !== r);
        }
        Wt(e, t, n);
        break;
      case 1:
        if (
          !Fe &&
          (Mn(n, t),
          (r = n.stateNode),
          typeof r.componentWillUnmount == "function")
        )
          try {
            ((r.props = n.memoizedProps),
              (r.state = n.memoizedState),
              r.componentWillUnmount());
          } catch (d) {
            ke(n, t, d);
          }
        Wt(e, t, n);
        break;
      case 21:
        Wt(e, t, n);
        break;
      case 22:
        n.mode & 1
          ? ((Fe = (r = Fe) || n.memoizedState !== null), Wt(e, t, n), (Fe = r))
          : Wt(e, t, n);
        break;
      default:
        Wt(e, t, n);
    }
  }
  function bu(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      (n === null && (n = e.stateNode = new gf()),
        t.forEach(function (r) {
          var l = _f.bind(null, e, r);
          n.has(r) || (n.add(r), r.then(l, l));
        }));
    }
  }
  function mt(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var r = 0; r < n.length; r++) {
        var l = n[r];
        try {
          var i = e,
            a = t,
            d = a;
          e: for (; d !== null;) {
            switch (d.tag) {
              case 5:
                ((Re = d.stateNode), (pt = !1));
                break e;
              case 3:
                ((Re = d.stateNode.containerInfo), (pt = !0));
                break e;
              case 4:
                ((Re = d.stateNode.containerInfo), (pt = !0));
                break e;
            }
            d = d.return;
          }
          if (Re === null) throw Error(u(160));
          (Ru(i, a, l), (Re = null), (pt = !1));
          var f = l.alternate;
          (f !== null && (f.return = null), (l.return = null));
        } catch (y) {
          ke(l, t, y);
        }
      }
    if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null;) (Ou(t, e), (t = t.sibling));
  }
  function Ou(e, t) {
    var n = e.alternate,
      r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((mt(t, e), kt(e), r & 4)) {
          try {
            (Nr(3, e, e.return), Pl(3, e));
          } catch (U) {
            ke(e, e.return, U);
          }
          try {
            Nr(5, e, e.return);
          } catch (U) {
            ke(e, e.return, U);
          }
        }
        break;
      case 1:
        (mt(t, e), kt(e), r & 512 && n !== null && Mn(n, n.return));
        break;
      case 5:
        if (
          (mt(t, e),
          kt(e),
          r & 512 && n !== null && Mn(n, n.return),
          e.flags & 32)
        ) {
          var l = e.stateNode;
          try {
            $n(l, "");
          } catch (U) {
            ke(e, e.return, U);
          }
        }
        if (r & 4 && ((l = e.stateNode), l != null)) {
          var i = e.memoizedProps,
            a = n !== null ? n.memoizedProps : i,
            d = e.type,
            f = e.updateQueue;
          if (((e.updateQueue = null), f !== null))
            try {
              (d === "input" &&
                i.type === "radio" &&
                i.name != null &&
                ua(l, i),
                li(d, a));
              var y = li(d, i);
              for (a = 0; a < f.length; a += 2) {
                var C = f[a],
                  P = f[a + 1];
                C === "style"
                  ? va(l, P)
                  : C === "dangerouslySetInnerHTML"
                    ? ha(l, P)
                    : C === "children"
                      ? $n(l, P)
                      : Z(l, C, P, y);
              }
              switch (d) {
                case "input":
                  ql(l, i);
                  break;
                case "textarea":
                  fa(l, i);
                  break;
                case "select":
                  var E = l._wrapperState.wasMultiple;
                  l._wrapperState.wasMultiple = !!i.multiple;
                  var H = i.value;
                  H != null
                    ? gn(l, !!i.multiple, H, !1)
                    : E !== !!i.multiple &&
                      (i.defaultValue != null
                        ? gn(l, !!i.multiple, i.defaultValue, !0)
                        : gn(l, !!i.multiple, i.multiple ? [] : "", !1));
              }
              l[pr] = i;
            } catch (U) {
              ke(e, e.return, U);
            }
        }
        break;
      case 6:
        if ((mt(t, e), kt(e), r & 4)) {
          if (e.stateNode === null) throw Error(u(162));
          ((l = e.stateNode), (i = e.memoizedProps));
          try {
            l.nodeValue = i;
          } catch (U) {
            ke(e, e.return, U);
          }
        }
        break;
      case 3:
        if (
          (mt(t, e), kt(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            nr(t.containerInfo);
          } catch (U) {
            ke(e, e.return, U);
          }
        break;
      case 4:
        (mt(t, e), kt(e));
        break;
      case 13:
        (mt(t, e),
          kt(e),
          (l = e.child),
          l.flags & 8192 &&
            ((i = l.memoizedState !== null),
            (l.stateNode.isHidden = i),
            !i ||
              (l.alternate !== null && l.alternate.memoizedState !== null) ||
              (Lo = Ne())),
          r & 4 && bu(e));
        break;
      case 22:
        if (
          ((C = n !== null && n.memoizedState !== null),
          e.mode & 1 ? ((Fe = (y = Fe) || C), mt(t, e), (Fe = y)) : mt(t, e),
          kt(e),
          r & 8192)
        ) {
          if (
            ((y = e.memoizedState !== null),
            (e.stateNode.isHidden = y) && !C && (e.mode & 1) !== 0)
          )
            for (D = e, C = e.child; C !== null;) {
              for (P = D = C; D !== null;) {
                switch (((E = D), (H = E.child), E.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Nr(4, E, E.return);
                    break;
                  case 1:
                    Mn(E, E.return);
                    var A = E.stateNode;
                    if (typeof A.componentWillUnmount == "function") {
                      ((r = E), (n = E.return));
                      try {
                        ((t = r),
                          (A.props = t.memoizedProps),
                          (A.state = t.memoizedState),
                          A.componentWillUnmount());
                      } catch (U) {
                        ke(r, n, U);
                      }
                    }
                    break;
                  case 5:
                    Mn(E, E.return);
                    break;
                  case 22:
                    if (E.memoizedState !== null) {
                      Du(P);
                      continue;
                    }
                }
                H !== null ? ((H.return = E), (D = H)) : Du(P);
              }
              C = C.sibling;
            }
          e: for (C = null, P = e; ;) {
            if (P.tag === 5) {
              if (C === null) {
                C = P;
                try {
                  ((l = P.stateNode),
                    y
                      ? ((i = l.style),
                        typeof i.setProperty == "function"
                          ? i.setProperty("display", "none", "important")
                          : (i.display = "none"))
                      : ((d = P.stateNode),
                        (f = P.memoizedProps.style),
                        (a =
                          f != null && f.hasOwnProperty("display")
                            ? f.display
                            : null),
                        (d.style.display = ga("display", a))));
                } catch (U) {
                  ke(e, e.return, U);
                }
              }
            } else if (P.tag === 6) {
              if (C === null)
                try {
                  P.stateNode.nodeValue = y ? "" : P.memoizedProps;
                } catch (U) {
                  ke(e, e.return, U);
                }
            } else if (
              ((P.tag !== 22 && P.tag !== 23) ||
                P.memoizedState === null ||
                P === e) &&
              P.child !== null
            ) {
              ((P.child.return = P), (P = P.child));
              continue;
            }
            if (P === e) break e;
            for (; P.sibling === null;) {
              if (P.return === null || P.return === e) break e;
              (C === P && (C = null), (P = P.return));
            }
            (C === P && (C = null),
              (P.sibling.return = P.return),
              (P = P.sibling));
          }
        }
        break;
      case 19:
        (mt(t, e), kt(e), r & 4 && bu(e));
        break;
      case 21:
        break;
      default:
        (mt(t, e), kt(e));
    }
  }
  function kt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null;) {
            if (Lu(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(u(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && ($n(l, ""), (r.flags &= -33));
            var i = zu(e);
            Po(e, i, l);
            break;
          case 3:
          case 4:
            var a = r.stateNode.containerInfo,
              d = zu(e);
            Co(e, d, a);
            break;
          default:
            throw Error(u(161));
        }
      } catch (f) {
        ke(e, e.return, f);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function xf(e, t, n) {
    ((D = e), Hu(e));
  }
  function Hu(e, t, n) {
    for (var r = (e.mode & 1) !== 0; D !== null;) {
      var l = D,
        i = l.child;
      if (l.tag === 22 && r) {
        var a = l.memoizedState !== null || Cl;
        if (!a) {
          var d = l.alternate,
            f = (d !== null && d.memoizedState !== null) || Fe;
          d = Cl;
          var y = Fe;
          if (((Cl = a), (Fe = f) && !y))
            for (D = l; D !== null;)
              ((a = D),
                (f = a.child),
                a.tag === 22 && a.memoizedState !== null
                  ? Fu(l)
                  : f !== null
                    ? ((f.return = a), (D = f))
                    : Fu(l));
          for (; i !== null;) ((D = i), Hu(i), (i = i.sibling));
          ((D = l), (Cl = d), (Fe = y));
        }
        Mu(e);
      } else
        (l.subtreeFlags & 8772) !== 0 && i !== null
          ? ((i.return = l), (D = i))
          : Mu(e);
    }
  }
  function Mu(e) {
    for (; D !== null;) {
      var t = D;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                Fe || Pl(5, t);
                break;
              case 1:
                var r = t.stateNode;
                if (t.flags & 4 && !Fe)
                  if (n === null) r.componentDidMount();
                  else {
                    var l =
                      t.elementType === t.type
                        ? n.memoizedProps
                        : ft(t.type, n.memoizedProps);
                    r.componentDidUpdate(
                      l,
                      n.memoizedState,
                      r.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var i = t.updateQueue;
                i !== null && Ds(t, i, r);
                break;
              case 3:
                var a = t.updateQueue;
                if (a !== null) {
                  if (((n = null), t.child !== null))
                    switch (t.child.tag) {
                      case 5:
                        n = t.child.stateNode;
                        break;
                      case 1:
                        n = t.child.stateNode;
                    }
                  Ds(t, a, n);
                }
                break;
              case 5:
                var d = t.stateNode;
                if (n === null && t.flags & 4) {
                  n = d;
                  var f = t.memoizedProps;
                  switch (t.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      f.autoFocus && n.focus();
                      break;
                    case "img":
                      f.src && (n.src = f.src);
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
                  var y = t.alternate;
                  if (y !== null) {
                    var C = y.memoizedState;
                    if (C !== null) {
                      var P = C.dehydrated;
                      P !== null && nr(P);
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
                throw Error(u(163));
            }
          Fe || (t.flags & 512 && _o(t));
        } catch (E) {
          ke(t, t.return, E);
        }
      }
      if (t === e) {
        D = null;
        break;
      }
      if (((n = t.sibling), n !== null)) {
        ((n.return = t.return), (D = n));
        break;
      }
      D = t.return;
    }
  }
  function Du(e) {
    for (; D !== null;) {
      var t = D;
      if (t === e) {
        D = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        ((n.return = t.return), (D = n));
        break;
      }
      D = t.return;
    }
  }
  function Fu(e) {
    for (; D !== null;) {
      var t = D;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Pl(4, t);
            } catch (f) {
              ke(t, n, f);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (f) {
                ke(t, l, f);
              }
            }
            var i = t.return;
            try {
              _o(t);
            } catch (f) {
              ke(t, i, f);
            }
            break;
          case 5:
            var a = t.return;
            try {
              _o(t);
            } catch (f) {
              ke(t, a, f);
            }
        }
      } catch (f) {
        ke(t, t.return, f);
      }
      if (t === e) {
        D = null;
        break;
      }
      var d = t.sibling;
      if (d !== null) {
        ((d.return = t.return), (D = d));
        break;
      }
      D = t.return;
    }
  }
  var yf = Math.ceil,
    Il = q.ReactCurrentDispatcher,
    Io = q.ReactCurrentOwner,
    ot = q.ReactCurrentBatchConfig,
    ie = 0,
    Le = null,
    _e = null,
    be = 0,
    tt = 0,
    Dn = Dt(0),
    Ie = 0,
    Er = null,
    cn = 0,
    Tl = 0,
    To = 0,
    _r = null,
    Ge = null,
    Lo = 0,
    Fn = 1 / 0,
    Tt = null,
    Ll = !1,
    zo = null,
    Vt = null,
    zl = !1,
    $t = null,
    Rl = 0,
    Cr = 0,
    Ro = null,
    bl = -1,
    Ol = 0;
  function Ue() {
    return (ie & 6) !== 0 ? Ne() : bl !== -1 ? bl : (bl = Ne());
  }
  function Gt(e) {
    return (e.mode & 1) === 0
      ? 1
      : (ie & 2) !== 0 && be !== 0
        ? be & -be
        : tf.transition !== null
          ? (Ol === 0 && (Ol = za()), Ol)
          : ((e = ce),
            e !== 0 ||
              ((e = window.event), (e = e === void 0 ? 16 : Ua(e.type))),
            e);
  }
  function ht(e, t, n, r) {
    if (50 < Cr) throw ((Cr = 0), (Ro = null), Error(u(185)));
    (Jn(e, n, r),
      ((ie & 2) === 0 || e !== Le) &&
        (e === Le && ((ie & 2) === 0 && (Tl |= n), Ie === 4 && Qt(e, be)),
        Qe(e, r),
        n === 1 &&
          ie === 0 &&
          (t.mode & 1) === 0 &&
          ((Fn = Ne() + 500), ul && At())));
  }
  function Qe(e, t) {
    var n = e.callbackNode;
    td(e, t);
    var r = Vr(e, e === Le ? be : 0);
    if (r === 0)
      (n !== null && Ia(n), (e.callbackNode = null), (e.callbackPriority = 0));
    else if (((t = r & -r), e.callbackPriority !== t)) {
      if ((n != null && Ia(n), t === 1))
        (e.tag === 0 ? ef(Uu.bind(null, e)) : _s(Uu.bind(null, e)),
          Xd(function () {
            (ie & 6) === 0 && At();
          }),
          (n = null));
      else {
        switch (Ra(r)) {
          case 1:
            n = di;
            break;
          case 4:
            n = Ta;
            break;
          case 16:
            n = Ar;
            break;
          case 536870912:
            n = La;
            break;
          default:
            n = Ar;
        }
        n = Ku(n, Au.bind(null, e));
      }
      ((e.callbackPriority = t), (e.callbackNode = n));
    }
  }
  function Au(e, t) {
    if (((bl = -1), (Ol = 0), (ie & 6) !== 0)) throw Error(u(327));
    var n = e.callbackNode;
    if (An() && e.callbackNode !== n) return null;
    var r = Vr(e, e === Le ? be : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Hl(e, r);
    else {
      t = r;
      var l = ie;
      ie |= 2;
      var i = Wu();
      (Le !== e || be !== t) && ((Tt = null), (Fn = Ne() + 500), fn(e, t));
      do
        try {
          Sf();
          break;
        } catch (d) {
          Bu(e, d);
        }
      while (!0);
      (Xi(),
        (Il.current = i),
        (ie = l),
        _e !== null ? (t = 0) : ((Le = null), (be = 0), (t = Ie)));
    }
    if (t !== 0) {
      if (
        (t === 2 && ((l = fi(e)), l !== 0 && ((r = l), (t = bo(e, l)))),
        t === 1)
      )
        throw ((n = Er), fn(e, 0), Qt(e, r), Qe(e, Ne()), n);
      if (t === 6) Qt(e, r);
      else {
        if (
          ((l = e.current.alternate),
          (r & 30) === 0 &&
            !wf(l) &&
            ((t = Hl(e, r)),
            t === 2 && ((i = fi(e)), i !== 0 && ((r = i), (t = bo(e, i)))),
            t === 1))
        )
          throw ((n = Er), fn(e, 0), Qt(e, r), Qe(e, Ne()), n);
        switch (((e.finishedWork = l), (e.finishedLanes = r), t)) {
          case 0:
          case 1:
            throw Error(u(345));
          case 2:
            pn(e, Ge, Tt);
            break;
          case 3:
            if (
              (Qt(e, r),
              (r & 130023424) === r && ((t = Lo + 500 - Ne()), 10 < t))
            ) {
              if (Vr(e, 0) !== 0) break;
              if (((l = e.suspendedLanes), (l & r) !== r)) {
                (Ue(), (e.pingedLanes |= e.suspendedLanes & l));
                break;
              }
              e.timeoutHandle = Fi(pn.bind(null, e, Ge, Tt), t);
              break;
            }
            pn(e, Ge, Tt);
            break;
          case 4:
            if ((Qt(e, r), (r & 4194240) === r)) break;
            for (t = e.eventTimes, l = -1; 0 < r;) {
              var a = 31 - ut(r);
              ((i = 1 << a), (a = t[a]), a > l && (l = a), (r &= ~i));
            }
            if (
              ((r = l),
              (r = Ne() - r),
              (r =
                (120 > r
                  ? 120
                  : 480 > r
                    ? 480
                    : 1080 > r
                      ? 1080
                      : 1920 > r
                        ? 1920
                        : 3e3 > r
                          ? 3e3
                          : 4320 > r
                            ? 4320
                            : 1960 * yf(r / 1960)) - r),
              10 < r)
            ) {
              e.timeoutHandle = Fi(pn.bind(null, e, Ge, Tt), r);
              break;
            }
            pn(e, Ge, Tt);
            break;
          case 5:
            pn(e, Ge, Tt);
            break;
          default:
            throw Error(u(329));
        }
      }
    }
    return (Qe(e, Ne()), e.callbackNode === n ? Au.bind(null, e) : null);
  }
  function bo(e, t) {
    var n = _r;
    return (
      e.current.memoizedState.isDehydrated && (fn(e, t).flags |= 256),
      (e = Hl(e, t)),
      e !== 2 && ((t = Ge), (Ge = n), t !== null && Oo(t)),
      e
    );
  }
  function Oo(e) {
    Ge === null ? (Ge = e) : Ge.push.apply(Ge, e);
  }
  function wf(e) {
    for (var t = e; ;) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && ((n = n.stores), n !== null))
          for (var r = 0; r < n.length; r++) {
            var l = n[r],
              i = l.getSnapshot;
            l = l.value;
            try {
              if (!ct(i(), l)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        ((n.return = t), (t = n));
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function Qt(e, t) {
    for (
      t &= ~To,
        t &= ~Tl,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes;
      0 < t;
    ) {
      var n = 31 - ut(t),
        r = 1 << n;
      ((e[n] = -1), (t &= ~r));
    }
  }
  function Uu(e) {
    if ((ie & 6) !== 0) throw Error(u(327));
    An();
    var t = Vr(e, 0);
    if ((t & 1) === 0) return (Qe(e, Ne()), null);
    var n = Hl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = fi(e);
      r !== 0 && ((t = r), (n = bo(e, r)));
    }
    if (n === 1) throw ((n = Er), fn(e, 0), Qt(e, t), Qe(e, Ne()), n);
    if (n === 6) throw Error(u(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = t),
      pn(e, Ge, Tt),
      Qe(e, Ne()),
      null
    );
  }
  function Ho(e, t) {
    var n = ie;
    ie |= 1;
    try {
      return e(t);
    } finally {
      ((ie = n), ie === 0 && ((Fn = Ne() + 500), ul && At()));
    }
  }
  function dn(e) {
    $t !== null && $t.tag === 0 && (ie & 6) === 0 && An();
    var t = ie;
    ie |= 1;
    var n = ot.transition,
      r = ce;
    try {
      if (((ot.transition = null), (ce = 1), e)) return e();
    } finally {
      ((ce = r), (ot.transition = n), (ie = t), (ie & 6) === 0 && At());
    }
  }
  function Mo() {
    ((tt = Dn.current), he(Dn));
  }
  function fn(e, t) {
    ((e.finishedWork = null), (e.finishedLanes = 0));
    var n = e.timeoutHandle;
    if ((n !== -1 && ((e.timeoutHandle = -1), Kd(n)), _e !== null))
      for (n = _e.return; n !== null;) {
        var r = n;
        switch (($i(r), r.tag)) {
          case 1:
            ((r = r.type.childContextTypes), r != null && al());
            break;
          case 3:
            (On(), he(We), he(He), lo());
            break;
          case 5:
            no(r);
            break;
          case 4:
            On();
            break;
          case 13:
            he(xe);
            break;
          case 19:
            he(xe);
            break;
          case 10:
            Ji(r.type._context);
            break;
          case 22:
          case 23:
            Mo();
        }
        n = n.return;
      }
    if (
      ((Le = e),
      (_e = e = Yt(e.current, null)),
      (be = tt = t),
      (Ie = 0),
      (Er = null),
      (To = Tl = cn = 0),
      (Ge = _r = null),
      an !== null)
    ) {
      for (t = 0; t < an.length; t++)
        if (((n = an[t]), (r = n.interleaved), r !== null)) {
          n.interleaved = null;
          var l = r.next,
            i = n.pending;
          if (i !== null) {
            var a = i.next;
            ((i.next = l), (r.next = a));
          }
          n.pending = r;
        }
      an = null;
    }
    return e;
  }
  function Bu(e, t) {
    do {
      var n = _e;
      try {
        if ((Xi(), (yl.current = jl), wl)) {
          for (var r = ye.memoizedState; r !== null;) {
            var l = r.queue;
            (l !== null && (l.pending = null), (r = r.next));
          }
          wl = !1;
        }
        if (
          ((un = 0),
          (Te = Pe = ye = null),
          (yr = !1),
          (wr = 0),
          (Io.current = null),
          n === null || n.return === null)
        ) {
          ((Ie = 1), (Er = t), (_e = null));
          break;
        }
        e: {
          var i = e,
            a = n.return,
            d = n,
            f = t;
          if (
            ((t = be),
            (d.flags |= 32768),
            f !== null && typeof f == "object" && typeof f.then == "function")
          ) {
            var y = f,
              C = d,
              P = C.tag;
            if ((C.mode & 1) === 0 && (P === 0 || P === 11 || P === 15)) {
              var E = C.alternate;
              E
                ? ((C.updateQueue = E.updateQueue),
                  (C.memoizedState = E.memoizedState),
                  (C.lanes = E.lanes))
                : ((C.updateQueue = null), (C.memoizedState = null));
            }
            var H = pu(a);
            if (H !== null) {
              ((H.flags &= -257),
                mu(H, a, d, i, t),
                H.mode & 1 && fu(i, y, t),
                (t = H),
                (f = y));
              var A = t.updateQueue;
              if (A === null) {
                var U = new Set();
                (U.add(f), (t.updateQueue = U));
              } else A.add(f);
              break e;
            } else {
              if ((t & 1) === 0) {
                (fu(i, y, t), Do());
                break e;
              }
              f = Error(u(426));
            }
          } else if (ve && d.mode & 1) {
            var Ee = pu(a);
            if (Ee !== null) {
              ((Ee.flags & 65536) === 0 && (Ee.flags |= 256),
                mu(Ee, a, d, i, t),
                Yi(Hn(f, d)));
              break e;
            }
          }
          ((i = f = Hn(f, d)),
            Ie !== 4 && (Ie = 2),
            _r === null ? (_r = [i]) : _r.push(i),
            (i = a));
          do {
            switch (i.tag) {
              case 3:
                ((i.flags |= 65536), (t &= -t), (i.lanes |= t));
                var v = cu(i, f, t);
                Ms(i, v);
                break e;
              case 1:
                d = f;
                var m = i.type,
                  x = i.stateNode;
                if (
                  (i.flags & 128) === 0 &&
                  (typeof m.getDerivedStateFromError == "function" ||
                    (x !== null &&
                      typeof x.componentDidCatch == "function" &&
                      (Vt === null || !Vt.has(x))))
                ) {
                  ((i.flags |= 65536), (t &= -t), (i.lanes |= t));
                  var T = du(i, d, t);
                  Ms(i, T);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        $u(n);
      } catch (W) {
        ((t = W), _e === n && n !== null && (_e = n = n.return));
        continue;
      }
      break;
    } while (!0);
  }
  function Wu() {
    var e = Il.current;
    return ((Il.current = jl), e === null ? jl : e);
  }
  function Do() {
    ((Ie === 0 || Ie === 3 || Ie === 2) && (Ie = 4),
      Le === null ||
        ((cn & 268435455) === 0 && (Tl & 268435455) === 0) ||
        Qt(Le, be));
  }
  function Hl(e, t) {
    var n = ie;
    ie |= 2;
    var r = Wu();
    (Le !== e || be !== t) && ((Tt = null), fn(e, t));
    do
      try {
        kf();
        break;
      } catch (l) {
        Bu(e, l);
      }
    while (!0);
    if ((Xi(), (ie = n), (Il.current = r), _e !== null)) throw Error(u(261));
    return ((Le = null), (be = 0), Ie);
  }
  function kf() {
    for (; _e !== null;) Vu(_e);
  }
  function Sf() {
    for (; _e !== null && !Gc();) Vu(_e);
  }
  function Vu(e) {
    var t = Yu(e.alternate, e, tt);
    ((e.memoizedProps = e.pendingProps),
      t === null ? $u(e) : (_e = t),
      (Io.current = null));
  }
  function $u(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (((e = t.return), (t.flags & 32768) === 0)) {
        if (((n = mf(n, t, tt)), n !== null)) {
          _e = n;
          return;
        }
      } else {
        if (((n = hf(n, t)), n !== null)) {
          ((n.flags &= 32767), (_e = n));
          return;
        }
        if (e !== null)
          ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
        else {
          ((Ie = 6), (_e = null));
          return;
        }
      }
      if (((t = t.sibling), t !== null)) {
        _e = t;
        return;
      }
      _e = t = e;
    } while (t !== null);
    Ie === 0 && (Ie = 5);
  }
  function pn(e, t, n) {
    var r = ce,
      l = ot.transition;
    try {
      ((ot.transition = null), (ce = 1), jf(e, t, n, r));
    } finally {
      ((ot.transition = l), (ce = r));
    }
    return null;
  }
  function jf(e, t, n, r) {
    do An();
    while ($t !== null);
    if ((ie & 6) !== 0) throw Error(u(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
      throw Error(u(177));
    ((e.callbackNode = null), (e.callbackPriority = 0));
    var i = n.lanes | n.childLanes;
    if (
      (nd(e, i),
      e === Le && ((_e = Le = null), (be = 0)),
      ((n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0) ||
        zl ||
        ((zl = !0),
        Ku(Ar, function () {
          return (An(), null);
        })),
      (i = (n.flags & 15990) !== 0),
      (n.subtreeFlags & 15990) !== 0 || i)
    ) {
      ((i = ot.transition), (ot.transition = null));
      var a = ce;
      ce = 1;
      var d = ie;
      ((ie |= 4),
        (Io.current = null),
        vf(e, n),
        Ou(n, e),
        Bd(Mi),
        (Qr = !!Hi),
        (Mi = Hi = null),
        (e.current = n),
        xf(n),
        Qc(),
        (ie = d),
        (ce = a),
        (ot.transition = i));
    } else e.current = n;
    if (
      (zl && ((zl = !1), ($t = e), (Rl = l)),
      (i = e.pendingLanes),
      i === 0 && (Vt = null),
      Xc(n.stateNode),
      Qe(e, Ne()),
      t !== null)
    )
      for (r = e.onRecoverableError, n = 0; n < t.length; n++)
        ((l = t[n]), r(l.value, { componentStack: l.stack, digest: l.digest }));
    if (Ll) throw ((Ll = !1), (e = zo), (zo = null), e);
    return (
      (Rl & 1) !== 0 && e.tag !== 0 && An(),
      (i = e.pendingLanes),
      (i & 1) !== 0 ? (e === Ro ? Cr++ : ((Cr = 0), (Ro = e))) : (Cr = 0),
      At(),
      null
    );
  }
  function An() {
    if ($t !== null) {
      var e = Ra(Rl),
        t = ot.transition,
        n = ce;
      try {
        if (((ot.transition = null), (ce = 16 > e ? 16 : e), $t === null))
          var r = !1;
        else {
          if (((e = $t), ($t = null), (Rl = 0), (ie & 6) !== 0))
            throw Error(u(331));
          var l = ie;
          for (ie |= 4, D = e.current; D !== null;) {
            var i = D,
              a = i.child;
            if ((D.flags & 16) !== 0) {
              var d = i.deletions;
              if (d !== null) {
                for (var f = 0; f < d.length; f++) {
                  var y = d[f];
                  for (D = y; D !== null;) {
                    var C = D;
                    switch (C.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Nr(8, C, i);
                    }
                    var P = C.child;
                    if (P !== null) ((P.return = C), (D = P));
                    else
                      for (; D !== null;) {
                        C = D;
                        var E = C.sibling,
                          H = C.return;
                        if ((Tu(C), C === y)) {
                          D = null;
                          break;
                        }
                        if (E !== null) {
                          ((E.return = H), (D = E));
                          break;
                        }
                        D = H;
                      }
                  }
                }
                var A = i.alternate;
                if (A !== null) {
                  var U = A.child;
                  if (U !== null) {
                    A.child = null;
                    do {
                      var Ee = U.sibling;
                      ((U.sibling = null), (U = Ee));
                    } while (U !== null);
                  }
                }
                D = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && a !== null)
              ((a.return = i), (D = a));
            else
              e: for (; D !== null;) {
                if (((i = D), (i.flags & 2048) !== 0))
                  switch (i.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Nr(9, i, i.return);
                  }
                var v = i.sibling;
                if (v !== null) {
                  ((v.return = i.return), (D = v));
                  break e;
                }
                D = i.return;
              }
          }
          var m = e.current;
          for (D = m; D !== null;) {
            a = D;
            var x = a.child;
            if ((a.subtreeFlags & 2064) !== 0 && x !== null)
              ((x.return = a), (D = x));
            else
              e: for (a = m; D !== null;) {
                if (((d = D), (d.flags & 2048) !== 0))
                  try {
                    switch (d.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Pl(9, d);
                    }
                  } catch (W) {
                    ke(d, d.return, W);
                  }
                if (d === a) {
                  D = null;
                  break e;
                }
                var T = d.sibling;
                if (T !== null) {
                  ((T.return = d.return), (D = T));
                  break e;
                }
                D = d.return;
              }
          }
          if (
            ((ie = l),
            At(),
            vt && typeof vt.onPostCommitFiberRoot == "function")
          )
            try {
              vt.onPostCommitFiberRoot(Ur, e);
            } catch {}
          r = !0;
        }
        return r;
      } finally {
        ((ce = n), (ot.transition = t));
      }
    }
    return !1;
  }
  function Gu(e, t, n) {
    ((t = Hn(n, t)),
      (t = cu(e, t, 1)),
      (e = Bt(e, t, 1)),
      (t = Ue()),
      e !== null && (Jn(e, 1, t), Qe(e, t)));
  }
  function ke(e, t, n) {
    if (e.tag === 3) Gu(e, e, n);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          Gu(t, e, n);
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof r.componentDidCatch == "function" &&
              (Vt === null || !Vt.has(r)))
          ) {
            ((e = Hn(n, e)),
              (e = du(t, e, 1)),
              (t = Bt(t, e, 1)),
              (e = Ue()),
              t !== null && (Jn(t, 1, e), Qe(t, e)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Nf(e, t, n) {
    var r = e.pingCache;
    (r !== null && r.delete(t),
      (t = Ue()),
      (e.pingedLanes |= e.suspendedLanes & n),
      Le === e &&
        (be & n) === n &&
        (Ie === 4 || (Ie === 3 && (be & 130023424) === be && 500 > Ne() - Lo)
          ? fn(e, 0)
          : (To |= n)),
      Qe(e, t));
  }
  function Qu(e, t) {
    t === 0 &&
      ((e.mode & 1) === 0
        ? (t = 1)
        : ((t = Wr), (Wr <<= 1), (Wr & 130023424) === 0 && (Wr = 4194304)));
    var n = Ue();
    ((e = Ct(e, t)), e !== null && (Jn(e, t, n), Qe(e, n)));
  }
  function Ef(e) {
    var t = e.memoizedState,
      n = 0;
    (t !== null && (n = t.retryLane), Qu(e, n));
  }
  function _f(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode,
          l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(u(314));
    }
    (r !== null && r.delete(t), Qu(e, n));
  }
  var Yu;
  Yu = function (e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps || We.current) $e = !0;
      else {
        if ((e.lanes & n) === 0 && (t.flags & 128) === 0)
          return (($e = !1), pf(e, t, n));
        $e = (e.flags & 131072) !== 0;
      }
    else (($e = !1), ve && (t.flags & 1048576) !== 0 && Cs(t, dl, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 2:
        var r = t.type;
        (_l(e, t), (e = t.pendingProps));
        var l = Pn(t, He.current);
        (bn(t, n), (l = ao(null, t, r, e, l, n)));
        var i = so();
        return (
          (t.flags |= 1),
          typeof l == "object" &&
          l !== null &&
          typeof l.render == "function" &&
          l.$$typeof === void 0
            ? ((t.tag = 1),
              (t.memoizedState = null),
              (t.updateQueue = null),
              Ve(r) ? ((i = !0), sl(t)) : (i = !1),
              (t.memoizedState =
                l.state !== null && l.state !== void 0 ? l.state : null),
              eo(t),
              (l.updater = Nl),
              (t.stateNode = l),
              (l._reactInternals = t),
              ho(t, r, e, n),
              (t = yo(null, t, r, !0, i, n)))
            : ((t.tag = 0), ve && i && Vi(t), Ae(null, t, l, n), (t = t.child)),
          t
        );
      case 16:
        r = t.elementType;
        e: {
          switch (
            (_l(e, t),
            (e = t.pendingProps),
            (l = r._init),
            (r = l(r._payload)),
            (t.type = r),
            (l = t.tag = Pf(r)),
            (e = ft(r, e)),
            l)
          ) {
            case 0:
              t = xo(null, t, r, e, n);
              break e;
            case 1:
              t = wu(null, t, r, e, n);
              break e;
            case 11:
              t = hu(null, t, r, e, n);
              break e;
            case 14:
              t = gu(null, t, r, ft(r.type, e), n);
              break e;
          }
          throw Error(u(306, r, ""));
        }
        return t;
      case 0:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : ft(r, l)),
          xo(e, t, r, l, n)
        );
      case 1:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : ft(r, l)),
          wu(e, t, r, l, n)
        );
      case 3:
        e: {
          if ((ku(t), e === null)) throw Error(u(387));
          ((r = t.pendingProps),
            (i = t.memoizedState),
            (l = i.element),
            Hs(e, t),
            vl(t, r, null, n));
          var a = t.memoizedState;
          if (((r = a.element), i.isDehydrated))
            if (
              ((i = {
                element: r,
                isDehydrated: !1,
                cache: a.cache,
                pendingSuspenseBoundaries: a.pendingSuspenseBoundaries,
                transitions: a.transitions,
              }),
              (t.updateQueue.baseState = i),
              (t.memoizedState = i),
              t.flags & 256)
            ) {
              ((l = Hn(Error(u(423)), t)), (t = Su(e, t, r, n, l)));
              break e;
            } else if (r !== l) {
              ((l = Hn(Error(u(424)), t)), (t = Su(e, t, r, n, l)));
              break e;
            } else
              for (
                et = Mt(t.stateNode.containerInfo.firstChild),
                  qe = t,
                  ve = !0,
                  dt = null,
                  n = bs(t, null, r, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
          else {
            if ((Ln(), r === l)) {
              t = It(e, t, n);
              break e;
            }
            Ae(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return (
          Fs(t),
          e === null && Qi(t),
          (r = t.type),
          (l = t.pendingProps),
          (i = e !== null ? e.memoizedProps : null),
          (a = l.children),
          Di(r, l) ? (a = null) : i !== null && Di(r, i) && (t.flags |= 32),
          yu(e, t),
          Ae(e, t, a, n),
          t.child
        );
      case 6:
        return (e === null && Qi(t), null);
      case 13:
        return ju(e, t, n);
      case 4:
        return (
          to(t, t.stateNode.containerInfo),
          (r = t.pendingProps),
          e === null ? (t.child = zn(t, null, r, n)) : Ae(e, t, r, n),
          t.child
        );
      case 11:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : ft(r, l)),
          hu(e, t, r, l, n)
        );
      case 7:
        return (Ae(e, t, t.pendingProps, n), t.child);
      case 8:
        return (Ae(e, t, t.pendingProps.children, n), t.child);
      case 12:
        return (Ae(e, t, t.pendingProps.children, n), t.child);
      case 10:
        e: {
          if (
            ((r = t.type._context),
            (l = t.pendingProps),
            (i = t.memoizedProps),
            (a = l.value),
            fe(ml, r._currentValue),
            (r._currentValue = a),
            i !== null)
          )
            if (ct(i.value, a)) {
              if (i.children === l.children && !We.current) {
                t = It(e, t, n);
                break e;
              }
            } else
              for (i = t.child, i !== null && (i.return = t); i !== null;) {
                var d = i.dependencies;
                if (d !== null) {
                  a = i.child;
                  for (var f = d.firstContext; f !== null;) {
                    if (f.context === r) {
                      if (i.tag === 1) {
                        ((f = Pt(-1, n & -n)), (f.tag = 2));
                        var y = i.updateQueue;
                        if (y !== null) {
                          y = y.shared;
                          var C = y.pending;
                          (C === null
                            ? (f.next = f)
                            : ((f.next = C.next), (C.next = f)),
                            (y.pending = f));
                        }
                      }
                      ((i.lanes |= n),
                        (f = i.alternate),
                        f !== null && (f.lanes |= n),
                        Zi(i.return, n, t),
                        (d.lanes |= n));
                      break;
                    }
                    f = f.next;
                  }
                } else if (i.tag === 10) a = i.type === t.type ? null : i.child;
                else if (i.tag === 18) {
                  if (((a = i.return), a === null)) throw Error(u(341));
                  ((a.lanes |= n),
                    (d = a.alternate),
                    d !== null && (d.lanes |= n),
                    Zi(a, n, t),
                    (a = i.sibling));
                } else a = i.child;
                if (a !== null) a.return = i;
                else
                  for (a = i; a !== null;) {
                    if (a === t) {
                      a = null;
                      break;
                    }
                    if (((i = a.sibling), i !== null)) {
                      ((i.return = a.return), (a = i));
                      break;
                    }
                    a = a.return;
                  }
                i = a;
              }
          (Ae(e, t, l.children, n), (t = t.child));
        }
        return t;
      case 9:
        return (
          (l = t.type),
          (r = t.pendingProps.children),
          bn(t, n),
          (l = lt(l)),
          (r = r(l)),
          (t.flags |= 1),
          Ae(e, t, r, n),
          t.child
        );
      case 14:
        return (
          (r = t.type),
          (l = ft(r, t.pendingProps)),
          (l = ft(r.type, l)),
          gu(e, t, r, l, n)
        );
      case 15:
        return vu(e, t, t.type, t.pendingProps, n);
      case 17:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : ft(r, l)),
          _l(e, t),
          (t.tag = 1),
          Ve(r) ? ((e = !0), sl(t)) : (e = !1),
          bn(t, n),
          su(t, r, l),
          ho(t, r, l, n),
          yo(null, t, r, !0, e, n)
        );
      case 19:
        return Eu(e, t, n);
      case 22:
        return xu(e, t, n);
    }
    throw Error(u(156, t.tag));
  };
  function Ku(e, t) {
    return Pa(e, t);
  }
  function Cf(e, t, n, r) {
    ((this.tag = e),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = r),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function at(e, t, n, r) {
    return new Cf(e, t, n, r);
  }
  function Fo(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Pf(e) {
    if (typeof e == "function") return Fo(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === Ke)) return 11;
      if (e === gt) return 14;
    }
    return 2;
  }
  function Yt(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = at(e.tag, t, e.key, e.mode)),
          (n.elementType = e.elementType),
          (n.type = e.type),
          (n.stateNode = e.stateNode),
          (n.alternate = e),
          (e.alternate = n))
        : ((n.pendingProps = t),
          (n.type = e.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = e.flags & 14680064),
      (n.childLanes = e.childLanes),
      (n.lanes = e.lanes),
      (n.child = e.child),
      (n.memoizedProps = e.memoizedProps),
      (n.memoizedState = e.memoizedState),
      (n.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (n.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (n.sibling = e.sibling),
      (n.index = e.index),
      (n.ref = e.ref),
      n
    );
  }
  function Ml(e, t, n, r, l, i) {
    var a = 2;
    if (((r = e), typeof e == "function")) Fo(e) && (a = 1);
    else if (typeof e == "string") a = 5;
    else
      e: switch (e) {
        case Ce:
          return mn(n.children, l, i, t);
        case O:
          ((a = 8), (l |= 8));
          break;
        case J:
          return (
            (e = at(12, n, t, l | 2)),
            (e.elementType = J),
            (e.lanes = i),
            e
          );
        case Xe:
          return (
            (e = at(13, n, t, l)),
            (e.elementType = Xe),
            (e.lanes = i),
            e
          );
        case st:
          return (
            (e = at(19, n, t, l)),
            (e.elementType = st),
            (e.lanes = i),
            e
          );
        case we:
          return Dl(n, l, i, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case le:
                a = 10;
                break e;
              case Oe:
                a = 9;
                break e;
              case Ke:
                a = 11;
                break e;
              case gt:
                a = 14;
                break e;
              case Be:
                ((a = 16), (r = null));
                break e;
            }
          throw Error(u(130, e == null ? e : typeof e, ""));
      }
    return (
      (t = at(a, n, t, l)),
      (t.elementType = e),
      (t.type = r),
      (t.lanes = i),
      t
    );
  }
  function mn(e, t, n, r) {
    return ((e = at(7, e, r, t)), (e.lanes = n), e);
  }
  function Dl(e, t, n, r) {
    return (
      (e = at(22, e, r, t)),
      (e.elementType = we),
      (e.lanes = n),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function Ao(e, t, n) {
    return ((e = at(6, e, null, t)), (e.lanes = n), e);
  }
  function Uo(e, t, n) {
    return (
      (t = at(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  function If(e, t, n, r, l) {
    ((this.tag = t),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = pi(0)),
      (this.expirationTimes = pi(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = pi(0)),
      (this.identifierPrefix = r),
      (this.onRecoverableError = l),
      (this.mutableSourceEagerHydrationData = null));
  }
  function Bo(e, t, n, r, l, i, a, d, f) {
    return (
      (e = new If(e, t, n, d, f)),
      t === 1 ? ((t = 1), i === !0 && (t |= 8)) : (t = 0),
      (i = at(3, null, null, t)),
      (e.current = i),
      (i.stateNode = e),
      (i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      eo(i),
      e
    );
  }
  function Tf(e, t, n) {
    var r =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: je,
      key: r == null ? null : "" + r,
      children: e,
      containerInfo: t,
      implementation: n,
    };
  }
  function Xu(e) {
    if (!e) return Ft;
    e = e._reactInternals;
    e: {
      if (tn(e) !== e || e.tag !== 1) throw Error(u(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Ve(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(u(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Ve(n)) return Ns(e, n, t);
    }
    return t;
  }
  function Ju(e, t, n, r, l, i, a, d, f) {
    return (
      (e = Bo(n, r, !0, e, l, i, a, d, f)),
      (e.context = Xu(null)),
      (n = e.current),
      (r = Ue()),
      (l = Gt(n)),
      (i = Pt(r, l)),
      (i.callback = t ?? null),
      Bt(n, i, l),
      (e.current.lanes = l),
      Jn(e, l, r),
      Qe(e, r),
      e
    );
  }
  function Fl(e, t, n, r) {
    var l = t.current,
      i = Ue(),
      a = Gt(l);
    return (
      (n = Xu(n)),
      t.context === null ? (t.context = n) : (t.pendingContext = n),
      (t = Pt(i, a)),
      (t.payload = { element: e }),
      (r = r === void 0 ? null : r),
      r !== null && (t.callback = r),
      (e = Bt(l, t, a)),
      e !== null && (ht(e, l, a, i), gl(e, l, a)),
      a
    );
  }
  function Al(e) {
    if (((e = e.current), !e.child)) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Zu(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Wo(e, t) {
    (Zu(e, t), (e = e.alternate) && Zu(e, t));
  }
  function Lf() {
    return null;
  }
  var qu =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function Vo(e) {
    this._internalRoot = e;
  }
  ((Ul.prototype.render = Vo.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(u(409));
      Fl(e, t, null, null);
    }),
    (Ul.prototype.unmount = Vo.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (dn(function () {
            Fl(null, e, null, null);
          }),
            (t[jt] = null));
        }
      }));
  function Ul(e) {
    this._internalRoot = e;
  }
  Ul.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = Ha();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < bt.length && t !== 0 && t < bt[n].priority; n++);
      (bt.splice(n, 0, e), n === 0 && Fa(e));
    }
  };
  function $o(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function Bl(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function ec() {}
  function zf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function () {
          var y = Al(a);
          i.call(y);
        };
      }
      var a = Ju(t, r, e, 0, null, !1, !1, "", ec);
      return (
        (e._reactRootContainer = a),
        (e[jt] = a.current),
        dr(e.nodeType === 8 ? e.parentNode : e),
        dn(),
        a
      );
    }
    for (; (l = e.lastChild);) e.removeChild(l);
    if (typeof r == "function") {
      var d = r;
      r = function () {
        var y = Al(f);
        d.call(y);
      };
    }
    var f = Bo(e, 0, !1, null, null, !1, !1, "", ec);
    return (
      (e._reactRootContainer = f),
      (e[jt] = f.current),
      dr(e.nodeType === 8 ? e.parentNode : e),
      dn(function () {
        Fl(t, f, n, r);
      }),
      f
    );
  }
  function Wl(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var a = i;
      if (typeof l == "function") {
        var d = l;
        l = function () {
          var f = Al(a);
          d.call(f);
        };
      }
      Fl(t, a, e, l);
    } else a = zf(n, t, e, l, r);
    return Al(a);
  }
  ((ba = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Xn(t.pendingLanes);
          n !== 0 &&
            (mi(t, n | 1),
            Qe(t, Ne()),
            (ie & 6) === 0 && ((Fn = Ne() + 500), At()));
        }
        break;
      case 13:
        (dn(function () {
          var r = Ct(e, 1);
          if (r !== null) {
            var l = Ue();
            ht(r, e, 1, l);
          }
        }),
          Wo(e, 1));
    }
  }),
    (hi = function (e) {
      if (e.tag === 13) {
        var t = Ct(e, 134217728);
        if (t !== null) {
          var n = Ue();
          ht(t, e, 134217728, n);
        }
        Wo(e, 134217728);
      }
    }),
    (Oa = function (e) {
      if (e.tag === 13) {
        var t = Gt(e),
          n = Ct(e, t);
        if (n !== null) {
          var r = Ue();
          ht(n, e, t, r);
        }
        Wo(e, t);
      }
    }),
    (Ha = function () {
      return ce;
    }),
    (Ma = function (e, t) {
      var n = ce;
      try {
        return ((ce = e), t());
      } finally {
        ce = n;
      }
    }),
    (ai = function (e, t, n) {
      switch (t) {
        case "input":
          if ((ql(e, n), (t = n.name), n.type === "radio" && t != null)) {
            for (n = e; n.parentNode;) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var r = n[t];
              if (r !== e && r.form === e.form) {
                var l = ol(r);
                if (!l) throw Error(u(90));
                (aa(r), ql(r, l));
              }
            }
          }
          break;
        case "textarea":
          fa(e, n);
          break;
        case "select":
          ((t = n.value), t != null && gn(e, !!n.multiple, t, !1));
      }
    }),
    (ka = Ho),
    (Sa = dn));
  var Rf = { usingClientEntryPoint: !1, Events: [mr, _n, ol, ya, wa, Ho] },
    Pr = {
      findFiberByHostInstance: nn,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    bf = {
      bundleType: Pr.bundleType,
      version: Pr.version,
      rendererPackageName: Pr.rendererPackageName,
      rendererConfig: Pr.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: q.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return ((e = _a(e)), e === null ? null : e.stateNode);
      },
      findFiberByHostInstance: Pr.findFiberByHostInstance || Lf,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Vl.isDisabled && Vl.supportsFiber)
      try {
        ((Ur = Vl.inject(bf)), (vt = Vl));
      } catch {}
  }
  return (
    (Ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Rf),
    (Ye.createPortal = function (e, t) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!$o(t)) throw Error(u(200));
      return Tf(e, t, null, n);
    }),
    (Ye.createRoot = function (e, t) {
      if (!$o(e)) throw Error(u(299));
      var n = !1,
        r = "",
        l = qu;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
        (t = Bo(e, 1, !1, null, null, n, !1, r, l)),
        (e[jt] = t.current),
        dr(e.nodeType === 8 ? e.parentNode : e),
        new Vo(t)
      );
    }),
    (Ye.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(u(188))
          : ((e = Object.keys(e).join(",")), Error(u(268, e)));
      return ((e = _a(t)), (e = e === null ? null : e.stateNode), e);
    }),
    (Ye.flushSync = function (e) {
      return dn(e);
    }),
    (Ye.hydrate = function (e, t, n) {
      if (!Bl(t)) throw Error(u(200));
      return Wl(null, e, t, !0, n);
    }),
    (Ye.hydrateRoot = function (e, t, n) {
      if (!$o(e)) throw Error(u(405));
      var r = (n != null && n.hydratedSources) || null,
        l = !1,
        i = "",
        a = qu;
      if (
        (n != null &&
          (n.unstable_strictMode === !0 && (l = !0),
          n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (a = n.onRecoverableError)),
        (t = Ju(t, null, e, 1, n ?? null, l, !1, i, a)),
        (e[jt] = t.current),
        dr(e),
        r)
      )
        for (e = 0; e < r.length; e++)
          ((n = r[e]),
            (l = n._getVersion),
            (l = l(n._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [n, l])
              : t.mutableSourceEagerHydrationData.push(n, l));
      return new Ul(t);
    }),
    (Ye.render = function (e, t, n) {
      if (!Bl(t)) throw Error(u(200));
      return Wl(null, e, t, !1, n);
    }),
    (Ye.unmountComponentAtNode = function (e) {
      if (!Bl(e)) throw Error(u(40));
      return e._reactRootContainer
        ? (dn(function () {
            Wl(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[jt] = null));
            });
          }),
          !0)
        : !1;
    }),
    (Ye.unstable_batchedUpdates = Ho),
    (Ye.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
      if (!Bl(n)) throw Error(u(200));
      if (e == null || e._reactInternals === void 0) throw Error(u(38));
      return Wl(e, t, n, !1, r);
    }),
    (Ye.version = "18.3.1-next-f1338f8080-20240426"),
    Ye
  );
}
var sc;
function jc() {
  if (sc) return Yo.exports;
  sc = 1;
  function s() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (c) {
        console.error(c);
      }
  }
  return (s(), (Yo.exports = $f()), Yo.exports);
}
var uc;
function Gf() {
  if (uc) return $l;
  uc = 1;
  var s = jc();
  return (($l.createRoot = s.createRoot), ($l.hydrateRoot = s.hydrateRoot), $l);
}
var Qf = Gf();
jc();
/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Tr() {
  return (
    (Tr = Object.assign
      ? Object.assign.bind()
      : function (s) {
          for (var c = 1; c < arguments.length; c++) {
            var u = arguments[c];
            for (var p in u) ({}).hasOwnProperty.call(u, p) && (s[p] = u[p]);
          }
          return s;
        }),
    Tr.apply(null, arguments)
  );
}
var Xt;
(function (s) {
  ((s.Pop = "POP"), (s.Push = "PUSH"), (s.Replace = "REPLACE"));
})(Xt || (Xt = {}));
const cc = "popstate";
function Yf(s) {
  s === void 0 && (s = {});
  function c(p, h) {
    let { pathname: w, search: k, hash: L } = p.location;
    return ta(
      "",
      { pathname: w, search: k, hash: L },
      (h.state && h.state.usr) || null,
      (h.state && h.state.key) || "default",
    );
  }
  function u(p, h) {
    return typeof h == "string" ? h : Gl(h);
  }
  return Xf(c, u, null, s);
}
function Se(s, c) {
  if (s === !1 || s === null || typeof s > "u") throw new Error(c);
}
function Nc(s, c) {
  if (!s) {
    typeof console < "u" && console.warn(c);
    try {
      throw new Error(c);
    } catch {}
  }
}
function Kf() {
  return Math.random().toString(36).substr(2, 8);
}
function dc(s, c) {
  return { usr: s.state, key: s.key, idx: c };
}
function ta(s, c, u, p) {
  return (
    u === void 0 && (u = null),
    Tr(
      { pathname: typeof s == "string" ? s : s.pathname, search: "", hash: "" },
      typeof c == "string" ? Bn(c) : c,
      { state: u, key: (c && c.key) || p || Kf() },
    )
  );
}
function Gl(s) {
  let { pathname: c = "/", search: u = "", hash: p = "" } = s;
  return (
    u && u !== "?" && (c += u.charAt(0) === "?" ? u : "?" + u),
    p && p !== "#" && (c += p.charAt(0) === "#" ? p : "#" + p),
    c
  );
}
function Bn(s) {
  let c = {};
  if (s) {
    let u = s.indexOf("#");
    u >= 0 && ((c.hash = s.substr(u)), (s = s.substr(0, u)));
    let p = s.indexOf("?");
    (p >= 0 && ((c.search = s.substr(p)), (s = s.substr(0, p))),
      s && (c.pathname = s));
  }
  return c;
}
function Xf(s, c, u, p) {
  p === void 0 && (p = {});
  let { window: h = document.defaultView, v5Compat: w = !1 } = p,
    k = h.history,
    L = Xt.Pop,
    j = null,
    z = R();
  z == null && ((z = 0), k.replaceState(Tr({}, k.state, { idx: z }), ""));
  function R() {
    return (k.state || { idx: null }).idx;
  }
  function I() {
    L = Xt.Pop;
    let S = R(),
      $ = S == null ? null : S - z;
    ((z = S), j && j({ action: L, location: B.location, delta: $ }));
  }
  function M(S, $) {
    L = Xt.Push;
    let G = ta(B.location, S, $);
    z = R() + 1;
    let Z = dc(G, z),
      q = B.createHref(G);
    try {
      k.pushState(Z, "", q);
    } catch (pe) {
      if (pe instanceof DOMException && pe.name === "DataCloneError") throw pe;
      h.location.assign(q);
    }
    w && j && j({ action: L, location: B.location, delta: 1 });
  }
  function ee(S, $) {
    L = Xt.Replace;
    let G = ta(B.location, S, $);
    z = R();
    let Z = dc(G, z),
      q = B.createHref(G);
    (k.replaceState(Z, "", q),
      w && j && j({ action: L, location: B.location, delta: 0 }));
  }
  function V(S) {
    let $ = h.location.origin !== "null" ? h.location.origin : h.location.href,
      G = typeof S == "string" ? S : Gl(S);
    return (
      (G = G.replace(/ $/, "%20")),
      Se(
        $,
        "No window.location.(origin|href) available to create URL for href: " +
          G,
      ),
      new URL(G, $)
    );
  }
  let B = {
    get action() {
      return L;
    },
    get location() {
      return s(h, k);
    },
    listen(S) {
      if (j) throw new Error("A history only accepts one active listener");
      return (
        h.addEventListener(cc, I),
        (j = S),
        () => {
          (h.removeEventListener(cc, I), (j = null));
        }
      );
    },
    createHref(S) {
      return c(h, S);
    },
    createURL: V,
    encodeLocation(S) {
      let $ = V(S);
      return { pathname: $.pathname, search: $.search, hash: $.hash };
    },
    push: M,
    replace: ee,
    go(S) {
      return k.go(S);
    },
  };
  return B;
}
var fc;
(function (s) {
  ((s.data = "data"),
    (s.deferred = "deferred"),
    (s.redirect = "redirect"),
    (s.error = "error"));
})(fc || (fc = {}));
function Jf(s, c, u) {
  return (u === void 0 && (u = "/"), Zf(s, c, u));
}
function Zf(s, c, u, p) {
  let h = typeof c == "string" ? Bn(c) : c,
    w = Un(h.pathname || "/", u);
  if (w == null) return null;
  let k = Ec(s);
  qf(k);
  let L = null,
    j = cp(w);
  for (let z = 0; L == null && z < k.length; ++z) L = sp(k[z], j);
  return L;
}
function Ec(s, c, u, p) {
  (c === void 0 && (c = []),
    u === void 0 && (u = []),
    p === void 0 && (p = ""));
  let h = (w, k, L) => {
    let j = {
      relativePath: L === void 0 ? w.path || "" : L,
      caseSensitive: w.caseSensitive === !0,
      childrenIndex: k,
      route: w,
    };
    j.relativePath.startsWith("/") &&
      (Se(
        j.relativePath.startsWith(p),
        'Absolute route path "' +
          j.relativePath +
          '" nested under path ' +
          ('"' + p + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes.",
      ),
      (j.relativePath = j.relativePath.slice(p.length)));
    let z = Zt([p, j.relativePath]),
      R = u.concat(j);
    (w.children &&
      w.children.length > 0 &&
      (Se(
        w.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + z + '".'),
      ),
      Ec(w.children, c, R, z)),
      !(w.path == null && !w.index) &&
        c.push({ path: z, score: op(z, w.index), routesMeta: R }));
  };
  return (
    s.forEach((w, k) => {
      var L;
      if (w.path === "" || !((L = w.path) != null && L.includes("?"))) h(w, k);
      else for (let j of _c(w.path)) h(w, k, j);
    }),
    c
  );
}
function _c(s) {
  let c = s.split("/");
  if (c.length === 0) return [];
  let [u, ...p] = c,
    h = u.endsWith("?"),
    w = u.replace(/\?$/, "");
  if (p.length === 0) return h ? [w, ""] : [w];
  let k = _c(p.join("/")),
    L = [];
  return (
    L.push(...k.map((j) => (j === "" ? w : [w, j].join("/")))),
    h && L.push(...k),
    L.map((j) => (s.startsWith("/") && j === "" ? "/" : j))
  );
}
function qf(s) {
  s.sort((c, u) =>
    c.score !== u.score
      ? u.score - c.score
      : ap(
          c.routesMeta.map((p) => p.childrenIndex),
          u.routesMeta.map((p) => p.childrenIndex),
        ),
  );
}
const ep = /^:[\w-]+$/,
  tp = 3,
  np = 2,
  rp = 1,
  lp = 10,
  ip = -2,
  pc = (s) => s === "*";
function op(s, c) {
  let u = s.split("/"),
    p = u.length;
  return (
    u.some(pc) && (p += ip),
    c && (p += np),
    u
      .filter((h) => !pc(h))
      .reduce((h, w) => h + (ep.test(w) ? tp : w === "" ? rp : lp), p)
  );
}
function ap(s, c) {
  return s.length === c.length && s.slice(0, -1).every((p, h) => p === c[h])
    ? s[s.length - 1] - c[c.length - 1]
    : 0;
}
function sp(s, c, u) {
  let { routesMeta: p } = s,
    h = {},
    w = "/",
    k = [];
  for (let L = 0; L < p.length; ++L) {
    let j = p[L],
      z = L === p.length - 1,
      R = w === "/" ? c : c.slice(w.length) || "/",
      I = na(
        { path: j.relativePath, caseSensitive: j.caseSensitive, end: z },
        R,
      ),
      M = j.route;
    if (!I) return null;
    (Object.assign(h, I.params),
      k.push({
        params: h,
        pathname: Zt([w, I.pathname]),
        pathnameBase: pp(Zt([w, I.pathnameBase])),
        route: M,
      }),
      I.pathnameBase !== "/" && (w = Zt([w, I.pathnameBase])));
  }
  return k;
}
function na(s, c) {
  typeof s == "string" && (s = { path: s, caseSensitive: !1, end: !0 });
  let [u, p] = up(s.path, s.caseSensitive, s.end),
    h = c.match(u);
  if (!h) return null;
  let w = h[0],
    k = w.replace(/(.)\/+$/, "$1"),
    L = h.slice(1);
  return {
    params: p.reduce((z, R, I) => {
      let { paramName: M, isOptional: ee } = R;
      if (M === "*") {
        let B = L[I] || "";
        k = w.slice(0, w.length - B.length).replace(/(.)\/+$/, "$1");
      }
      const V = L[I];
      return (
        ee && !V ? (z[M] = void 0) : (z[M] = (V || "").replace(/%2F/g, "/")),
        z
      );
    }, {}),
    pathname: w,
    pathnameBase: k,
    pattern: s,
  };
}
function up(s, c, u) {
  (c === void 0 && (c = !1),
    u === void 0 && (u = !0),
    Nc(
      s === "*" || !s.endsWith("*") || s.endsWith("/*"),
      'Route path "' +
        s +
        '" will be treated as if it were ' +
        ('"' + s.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + s.replace(/\*$/, "/*") + '".'),
    ));
  let p = [],
    h =
      "^" +
      s
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (k, L, j) => (
            p.push({ paramName: L, isOptional: j != null }),
            j ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        );
  return (
    s.endsWith("*")
      ? (p.push({ paramName: "*" }),
        (h += s === "*" || s === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : u
        ? (h += "\\/*$")
        : s !== "" && s !== "/" && (h += "(?:(?=\\/|$))"),
    [new RegExp(h, c ? void 0 : "i"), p]
  );
}
function cp(s) {
  try {
    return s
      .split("/")
      .map((c) => decodeURIComponent(c).replace(/\//g, "%2F"))
      .join("/");
  } catch (c) {
    return (
      Nc(
        !1,
        'The URL path "' +
          s +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + c + ")."),
      ),
      s
    );
  }
}
function Un(s, c) {
  if (c === "/") return s;
  if (!s.toLowerCase().startsWith(c.toLowerCase())) return null;
  let u = c.endsWith("/") ? c.length - 1 : c.length,
    p = s.charAt(u);
  return p && p !== "/" ? null : s.slice(u) || "/";
}
function dp(s, c) {
  c === void 0 && (c = "/");
  let {
      pathname: u,
      search: p = "",
      hash: h = "",
    } = typeof s == "string" ? Bn(s) : s,
    w;
  return (
    u
      ? ((u = Ic(u)),
        u.startsWith("/") ? (w = mc(u.substring(1), "/")) : (w = mc(u, c)))
      : (w = c),
    { pathname: w, search: mp(p), hash: hp(h) }
  );
}
function mc(s, c) {
  let u = c.replace(/\/+$/, "").split("/");
  return (
    s.split("/").forEach((h) => {
      h === ".." ? u.length > 1 && u.pop() : h !== "." && u.push(h);
    }),
    u.length > 1 ? u.join("/") : "/"
  );
}
function Jo(s, c, u, p) {
  return (
    "Cannot include a '" +
    s +
    "' character in a manually specified " +
    ("`to." +
      c +
      "` field [" +
      JSON.stringify(p) +
      "].  Please separate it out to the ") +
    ("`to." + u + "` field. Alternatively you may provide the full path as ") +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function fp(s) {
  return s.filter(
    (c, u) => u === 0 || (c.route.path && c.route.path.length > 0),
  );
}
function Cc(s, c) {
  let u = fp(s);
  return c
    ? u.map((p, h) => (h === u.length - 1 ? p.pathname : p.pathnameBase))
    : u.map((p) => p.pathnameBase);
}
function Pc(s, c, u, p) {
  p === void 0 && (p = !1);
  let h;
  typeof s == "string"
    ? (h = Bn(s))
    : ((h = Tr({}, s)),
      Se(
        !h.pathname || !h.pathname.includes("?"),
        Jo("?", "pathname", "search", h),
      ),
      Se(
        !h.pathname || !h.pathname.includes("#"),
        Jo("#", "pathname", "hash", h),
      ),
      Se(!h.search || !h.search.includes("#"), Jo("#", "search", "hash", h)));
  let w = s === "" || h.pathname === "",
    k = w ? "/" : h.pathname,
    L;
  if (k == null) L = u;
  else {
    let I = c.length - 1;
    if (!p && k.startsWith("..")) {
      let M = k.split("/");
      for (; M[0] === "..";) (M.shift(), (I -= 1));
      h.pathname = M.join("/");
    }
    L = I >= 0 ? c[I] : "/";
  }
  let j = dp(h, L),
    z = k && k !== "/" && k.endsWith("/"),
    R = (w || k === ".") && u.endsWith("/");
  return (!j.pathname.endsWith("/") && (z || R) && (j.pathname += "/"), j);
}
const Ic = (s) => s.replace(/\/\/+/g, "/"),
  Zt = (s) => Ic(s.join("/")),
  pp = (s) => s.replace(/\/+$/, "").replace(/^\/*/, "/"),
  mp = (s) => (!s || s === "?" ? "" : s.startsWith("?") ? s : "?" + s),
  hp = (s) => (!s || s === "#" ? "" : s.startsWith("#") ? s : "#" + s);
function gp(s) {
  return (
    s != null &&
    typeof s.status == "number" &&
    typeof s.statusText == "string" &&
    typeof s.internal == "boolean" &&
    "data" in s
  );
}
const Tc = ["post", "put", "patch", "delete"];
new Set(Tc);
const vp = ["get", ...Tc];
new Set(vp);
/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Lr() {
  return (
    (Lr = Object.assign
      ? Object.assign.bind()
      : function (s) {
          for (var c = 1; c < arguments.length; c++) {
            var u = arguments[c];
            for (var p in u) ({}).hasOwnProperty.call(u, p) && (s[p] = u[p]);
          }
          return s;
        }),
    Lr.apply(null, arguments)
  );
}
const Yl = N.createContext(null),
  Lc = N.createContext(null),
  qt = N.createContext(null),
  Kl = N.createContext(null),
  en = N.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  zc = N.createContext(null);
function xp(s, c) {
  let { relative: u } = c === void 0 ? {} : c;
  zr() || Se(!1);
  let { basename: p, navigator: h } = N.useContext(qt),
    { hash: w, pathname: k, search: L } = Xl(s, { relative: u }),
    j = k;
  return (
    p !== "/" && (j = k === "/" ? p : Zt([p, k])),
    h.createHref({ pathname: j, search: L, hash: w })
  );
}
function zr() {
  return N.useContext(Kl) != null;
}
function hn() {
  return (zr() || Se(!1), N.useContext(Kl).location);
}
function Rc(s) {
  N.useContext(qt).static || N.useLayoutEffect(s);
}
function yp() {
  let { isDataRoute: s } = N.useContext(en);
  return s ? bp() : wp();
}
function wp() {
  zr() || Se(!1);
  let s = N.useContext(Yl),
    { basename: c, future: u, navigator: p } = N.useContext(qt),
    { matches: h } = N.useContext(en),
    { pathname: w } = hn(),
    k = JSON.stringify(Cc(h, u.v7_relativeSplatPath)),
    L = N.useRef(!1);
  return (
    Rc(() => {
      L.current = !0;
    }),
    N.useCallback(
      function (z, R) {
        if ((R === void 0 && (R = {}), !L.current)) return;
        if (typeof z == "number") {
          p.go(z);
          return;
        }
        let I = Pc(z, JSON.parse(k), w, R.relative === "path");
        (s == null &&
          c !== "/" &&
          (I.pathname = I.pathname === "/" ? c : Zt([c, I.pathname])),
          (R.replace ? p.replace : p.push)(I, R.state, R));
      },
      [c, p, k, w, s],
    )
  );
}
const kp = N.createContext(null);
function Sp(s) {
  let c = N.useContext(en).outlet;
  return c && N.createElement(kp.Provider, { value: s }, c);
}
function Xl(s, c) {
  let { relative: u } = c === void 0 ? {} : c,
    { future: p } = N.useContext(qt),
    { matches: h } = N.useContext(en),
    { pathname: w } = hn(),
    k = JSON.stringify(Cc(h, p.v7_relativeSplatPath));
  return N.useMemo(() => Pc(s, JSON.parse(k), w, u === "path"), [s, k, w, u]);
}
function jp(s, c) {
  return Np(s, c);
}
function Np(s, c, u, p) {
  zr() || Se(!1);
  let { navigator: h } = N.useContext(qt),
    { matches: w } = N.useContext(en),
    k = w[w.length - 1],
    L = k ? k.params : {};
  k && k.pathname;
  let j = k ? k.pathnameBase : "/";
  k && k.route;
  let z = hn(),
    R;
  if (c) {
    var I;
    let S = typeof c == "string" ? Bn(c) : c;
    (j === "/" || ((I = S.pathname) != null && I.startsWith(j)) || Se(!1),
      (R = S));
  } else R = z;
  let M = R.pathname || "/",
    ee = M;
  if (j !== "/") {
    let S = j.replace(/^\//, "").split("/");
    ee = "/" + M.replace(/^\//, "").split("/").slice(S.length).join("/");
  }
  let V = Jf(s, { pathname: ee }),
    B = Ip(
      V &&
        V.map((S) =>
          Object.assign({}, S, {
            params: Object.assign({}, L, S.params),
            pathname: Zt([
              j,
              h.encodeLocation
                ? h.encodeLocation(S.pathname).pathname
                : S.pathname,
            ]),
            pathnameBase:
              S.pathnameBase === "/"
                ? j
                : Zt([
                    j,
                    h.encodeLocation
                      ? h.encodeLocation(S.pathnameBase).pathname
                      : S.pathnameBase,
                  ]),
          }),
        ),
      w,
      u,
      p,
    );
  return c && B
    ? N.createElement(
        Kl.Provider,
        {
          value: {
            location: Lr(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              R,
            ),
            navigationType: Xt.Pop,
          },
        },
        B,
      )
    : B;
}
function Ep() {
  let s = Rp(),
    c = gp(s)
      ? s.status + " " + s.statusText
      : s instanceof Error
        ? s.message
        : JSON.stringify(s),
    u = s instanceof Error ? s.stack : null,
    h = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
  return N.createElement(
    N.Fragment,
    null,
    N.createElement("h2", null, "Unexpected Application Error!"),
    N.createElement("h3", { style: { fontStyle: "italic" } }, c),
    u ? N.createElement("pre", { style: h }, u) : null,
    null,
  );
}
const _p = N.createElement(Ep, null);
class Cp extends N.Component {
  constructor(c) {
    (super(c),
      (this.state = {
        location: c.location,
        revalidation: c.revalidation,
        error: c.error,
      }));
  }
  static getDerivedStateFromError(c) {
    return { error: c };
  }
  static getDerivedStateFromProps(c, u) {
    return u.location !== c.location ||
      (u.revalidation !== "idle" && c.revalidation === "idle")
      ? { error: c.error, location: c.location, revalidation: c.revalidation }
      : {
          error: c.error !== void 0 ? c.error : u.error,
          location: u.location,
          revalidation: c.revalidation || u.revalidation,
        };
  }
  componentDidCatch(c, u) {
    console.error(
      "React Router caught the following error during render",
      c,
      u,
    );
  }
  render() {
    return this.state.error !== void 0
      ? N.createElement(
          en.Provider,
          { value: this.props.routeContext },
          N.createElement(zc.Provider, {
            value: this.state.error,
            children: this.props.component,
          }),
        )
      : this.props.children;
  }
}
function Pp(s) {
  let { routeContext: c, match: u, children: p } = s,
    h = N.useContext(Yl);
  return (
    h &&
      h.static &&
      h.staticContext &&
      (u.route.errorElement || u.route.ErrorBoundary) &&
      (h.staticContext._deepestRenderedBoundaryId = u.route.id),
    N.createElement(en.Provider, { value: c }, p)
  );
}
function Ip(s, c, u, p) {
  var h;
  if (
    (c === void 0 && (c = []),
    u === void 0 && (u = null),
    p === void 0 && (p = null),
    s == null)
  ) {
    var w;
    if (!u) return null;
    if (u.errors) s = u.matches;
    else if (
      (w = p) != null &&
      w.v7_partialHydration &&
      c.length === 0 &&
      !u.initialized &&
      u.matches.length > 0
    )
      s = u.matches;
    else return null;
  }
  let k = s,
    L = (h = u) == null ? void 0 : h.errors;
  if (L != null) {
    let R = k.findIndex(
      (I) => I.route.id && (L == null ? void 0 : L[I.route.id]) !== void 0,
    );
    (R >= 0 || Se(!1), (k = k.slice(0, Math.min(k.length, R + 1))));
  }
  let j = !1,
    z = -1;
  if (u && p && p.v7_partialHydration)
    for (let R = 0; R < k.length; R++) {
      let I = k[R];
      if (
        ((I.route.HydrateFallback || I.route.hydrateFallbackElement) && (z = R),
        I.route.id)
      ) {
        let { loaderData: M, errors: ee } = u,
          V =
            I.route.loader &&
            M[I.route.id] === void 0 &&
            (!ee || ee[I.route.id] === void 0);
        if (I.route.lazy || V) {
          ((j = !0), z >= 0 ? (k = k.slice(0, z + 1)) : (k = [k[0]]));
          break;
        }
      }
    }
  return k.reduceRight((R, I, M) => {
    let ee,
      V = !1,
      B = null,
      S = null;
    u &&
      ((ee = L && I.route.id ? L[I.route.id] : void 0),
      (B = I.route.errorElement || _p),
      j &&
        (z < 0 && M === 0
          ? (Op("route-fallback"), (V = !0), (S = null))
          : z === M &&
            ((V = !0), (S = I.route.hydrateFallbackElement || null))));
    let $ = c.concat(k.slice(0, M + 1)),
      G = () => {
        let Z;
        return (
          ee
            ? (Z = B)
            : V
              ? (Z = S)
              : I.route.Component
                ? (Z = N.createElement(I.route.Component, null))
                : I.route.element
                  ? (Z = I.route.element)
                  : (Z = R),
          N.createElement(Pp, {
            match: I,
            routeContext: { outlet: R, matches: $, isDataRoute: u != null },
            children: Z,
          })
        );
      };
    return u && (I.route.ErrorBoundary || I.route.errorElement || M === 0)
      ? N.createElement(Cp, {
          location: u.location,
          revalidation: u.revalidation,
          component: B,
          error: ee,
          children: G(),
          routeContext: { outlet: null, matches: $, isDataRoute: !0 },
        })
      : G();
  }, null);
}
var bc = (function (s) {
    return (
      (s.UseBlocker = "useBlocker"),
      (s.UseRevalidator = "useRevalidator"),
      (s.UseNavigateStable = "useNavigate"),
      s
    );
  })(bc || {}),
  Oc = (function (s) {
    return (
      (s.UseBlocker = "useBlocker"),
      (s.UseLoaderData = "useLoaderData"),
      (s.UseActionData = "useActionData"),
      (s.UseRouteError = "useRouteError"),
      (s.UseNavigation = "useNavigation"),
      (s.UseRouteLoaderData = "useRouteLoaderData"),
      (s.UseMatches = "useMatches"),
      (s.UseRevalidator = "useRevalidator"),
      (s.UseNavigateStable = "useNavigate"),
      (s.UseRouteId = "useRouteId"),
      s
    );
  })(Oc || {});
function Tp(s) {
  let c = N.useContext(Yl);
  return (c || Se(!1), c);
}
function Lp(s) {
  let c = N.useContext(Lc);
  return (c || Se(!1), c);
}
function zp(s) {
  let c = N.useContext(en);
  return (c || Se(!1), c);
}
function Hc(s) {
  let c = zp(),
    u = c.matches[c.matches.length - 1];
  return (u.route.id || Se(!1), u.route.id);
}
function Rp() {
  var s;
  let c = N.useContext(zc),
    u = Lp(),
    p = Hc();
  return c !== void 0 ? c : (s = u.errors) == null ? void 0 : s[p];
}
function bp() {
  let { router: s } = Tp(bc.UseNavigateStable),
    c = Hc(Oc.UseNavigateStable),
    u = N.useRef(!1);
  return (
    Rc(() => {
      u.current = !0;
    }),
    N.useCallback(
      function (h, w) {
        (w === void 0 && (w = {}),
          u.current &&
            (typeof h == "number"
              ? s.navigate(h)
              : s.navigate(h, Lr({ fromRouteId: c }, w))));
      },
      [s, c],
    )
  );
}
const hc = {};
function Op(s, c, u) {
  hc[s] || (hc[s] = !0);
}
function Hp(s, c) {
  (s == null || s.v7_startTransition, s == null || s.v7_relativeSplatPath);
}
function Mp(s) {
  return Sp(s.context);
}
function St(s) {
  Se(!1);
}
function Dp(s) {
  let {
    basename: c = "/",
    children: u = null,
    location: p,
    navigationType: h = Xt.Pop,
    navigator: w,
    static: k = !1,
    future: L,
  } = s;
  zr() && Se(!1);
  let j = c.replace(/^\/*/, "/"),
    z = N.useMemo(
      () => ({
        basename: j,
        navigator: w,
        static: k,
        future: Lr({ v7_relativeSplatPath: !1 }, L),
      }),
      [j, L, w, k],
    );
  typeof p == "string" && (p = Bn(p));
  let {
      pathname: R = "/",
      search: I = "",
      hash: M = "",
      state: ee = null,
      key: V = "default",
    } = p,
    B = N.useMemo(() => {
      let S = Un(R, j);
      return S == null
        ? null
        : {
            location: { pathname: S, search: I, hash: M, state: ee, key: V },
            navigationType: h,
          };
    }, [j, R, I, M, ee, V, h]);
  return B == null
    ? null
    : N.createElement(
        qt.Provider,
        { value: z },
        N.createElement(Kl.Provider, { children: u, value: B }),
      );
}
function Fp(s) {
  let { children: c, location: u } = s;
  return jp(ra(c), u);
}
new Promise(() => {});
function ra(s, c) {
  c === void 0 && (c = []);
  let u = [];
  return (
    N.Children.forEach(s, (p, h) => {
      if (!N.isValidElement(p)) return;
      let w = [...c, h];
      if (p.type === N.Fragment) {
        u.push.apply(u, ra(p.props.children, w));
        return;
      }
      (p.type !== St && Se(!1), !p.props.index || !p.props.children || Se(!1));
      let k = {
        id: p.props.id || w.join("-"),
        caseSensitive: p.props.caseSensitive,
        element: p.props.element,
        Component: p.props.Component,
        index: p.props.index,
        path: p.props.path,
        loader: p.props.loader,
        action: p.props.action,
        errorElement: p.props.errorElement,
        ErrorBoundary: p.props.ErrorBoundary,
        hasErrorBoundary:
          p.props.ErrorBoundary != null || p.props.errorElement != null,
        shouldRevalidate: p.props.shouldRevalidate,
        handle: p.props.handle,
        lazy: p.props.lazy,
      };
      (p.props.children && (k.children = ra(p.props.children, w)), u.push(k));
    }),
    u
  );
}
/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Ql() {
  return (
    (Ql = Object.assign
      ? Object.assign.bind()
      : function (s) {
          for (var c = 1; c < arguments.length; c++) {
            var u = arguments[c];
            for (var p in u) ({}).hasOwnProperty.call(u, p) && (s[p] = u[p]);
          }
          return s;
        }),
    Ql.apply(null, arguments)
  );
}
function Mc(s, c) {
  if (s == null) return {};
  var u = {};
  for (var p in s)
    if ({}.hasOwnProperty.call(s, p)) {
      if (c.indexOf(p) !== -1) continue;
      u[p] = s[p];
    }
  return u;
}
function Ap(s) {
  return !!(s.metaKey || s.altKey || s.ctrlKey || s.shiftKey);
}
function Up(s, c) {
  return s.button === 0 && (!c || c === "_self") && !Ap(s);
}
const Bp = [
    "onClick",
    "relative",
    "reloadDocument",
    "replace",
    "state",
    "target",
    "to",
    "preventScrollReset",
    "viewTransition",
  ],
  Wp = [
    "aria-current",
    "caseSensitive",
    "className",
    "end",
    "style",
    "to",
    "viewTransition",
    "children",
  ],
  Vp = "6";
try {
  window.__reactRouterVersion = Vp;
} catch {}
const $p = N.createContext({ isTransitioning: !1 }),
  Gp = "startTransition",
  gc = Bf[Gp];
function Qp(s) {
  let { basename: c, children: u, future: p, window: h } = s,
    w = N.useRef();
  w.current == null && (w.current = Yf({ window: h, v5Compat: !0 }));
  let k = w.current,
    [L, j] = N.useState({ action: k.action, location: k.location }),
    { v7_startTransition: z } = p || {},
    R = N.useCallback(
      (I) => {
        z && gc ? gc(() => j(I)) : j(I);
      },
      [j, z],
    );
  return (
    N.useLayoutEffect(() => k.listen(R), [k, R]),
    N.useEffect(() => Hp(p), [p]),
    N.createElement(Dp, {
      basename: c,
      children: u,
      location: L.location,
      navigationType: L.action,
      navigator: k,
      future: p,
    })
  );
}
const Yp =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  Kp = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Jt = N.forwardRef(function (c, u) {
    let {
        onClick: p,
        relative: h,
        reloadDocument: w,
        replace: k,
        state: L,
        target: j,
        to: z,
        preventScrollReset: R,
        viewTransition: I,
      } = c,
      M = Mc(c, Bp),
      { basename: ee } = N.useContext(qt),
      V,
      B = !1;
    if (typeof z == "string" && Kp.test(z) && ((V = z), Yp))
      try {
        let Z = new URL(window.location.href),
          q = z.startsWith("//") ? new URL(Z.protocol + z) : new URL(z),
          pe = Un(q.pathname, ee);
        q.origin === Z.origin && pe != null
          ? (z = pe + q.search + q.hash)
          : (B = !0);
      } catch {}
    let S = xp(z, { relative: h }),
      $ = Jp(z, {
        replace: k,
        state: L,
        target: j,
        preventScrollReset: R,
        relative: h,
        viewTransition: I,
      });
    function G(Z) {
      (p && p(Z), Z.defaultPrevented || $(Z));
    }
    return N.createElement(
      "a",
      Ql({}, M, { href: V || S, onClick: B || w ? p : G, ref: u, target: j }),
    );
  }),
  vc = N.forwardRef(function (c, u) {
    let {
        "aria-current": p = "page",
        caseSensitive: h = !1,
        className: w = "",
        end: k = !1,
        style: L,
        to: j,
        viewTransition: z,
        children: R,
      } = c,
      I = Mc(c, Wp),
      M = Xl(j, { relative: I.relative }),
      ee = hn(),
      V = N.useContext(Lc),
      { navigator: B, basename: S } = N.useContext(qt),
      $ = V != null && Zp(M) && z === !0,
      G = B.encodeLocation ? B.encodeLocation(M).pathname : M.pathname,
      Z = ee.pathname,
      q =
        V && V.navigation && V.navigation.location
          ? V.navigation.location.pathname
          : null;
    (h ||
      ((Z = Z.toLowerCase()),
      (q = q ? q.toLowerCase() : null),
      (G = G.toLowerCase())),
      q && S && (q = Un(q, S) || q));
    const pe = G !== "/" && G.endsWith("/") ? G.length - 1 : G.length;
    let je = Z === G || (!k && Z.startsWith(G) && Z.charAt(pe) === "/"),
      Ce =
        q != null &&
        (q === G || (!k && q.startsWith(G) && q.charAt(G.length) === "/")),
      O = { isActive: je, isPending: Ce, isTransitioning: $ },
      J = je ? p : void 0,
      le;
    typeof w == "function"
      ? (le = w(O))
      : (le = [
          w,
          je ? "active" : null,
          Ce ? "pending" : null,
          $ ? "transitioning" : null,
        ]
          .filter(Boolean)
          .join(" "));
    let Oe = typeof L == "function" ? L(O) : L;
    return N.createElement(
      Jt,
      Ql({}, I, {
        "aria-current": J,
        className: le,
        ref: u,
        style: Oe,
        to: j,
        viewTransition: z,
      }),
      typeof R == "function" ? R(O) : R,
    );
  });
var la;
(function (s) {
  ((s.UseScrollRestoration = "useScrollRestoration"),
    (s.UseSubmit = "useSubmit"),
    (s.UseSubmitFetcher = "useSubmitFetcher"),
    (s.UseFetcher = "useFetcher"),
    (s.useViewTransitionState = "useViewTransitionState"));
})(la || (la = {}));
var xc;
(function (s) {
  ((s.UseFetcher = "useFetcher"),
    (s.UseFetchers = "useFetchers"),
    (s.UseScrollRestoration = "useScrollRestoration"));
})(xc || (xc = {}));
function Xp(s) {
  let c = N.useContext(Yl);
  return (c || Se(!1), c);
}
function Jp(s, c) {
  let {
      target: u,
      replace: p,
      state: h,
      preventScrollReset: w,
      relative: k,
      viewTransition: L,
    } = c === void 0 ? {} : c,
    j = yp(),
    z = hn(),
    R = Xl(s, { relative: k });
  return N.useCallback(
    (I) => {
      if (Up(I, u)) {
        I.preventDefault();
        let M = p !== void 0 ? p : Gl(z) === Gl(R);
        j(s, {
          replace: M,
          state: h,
          preventScrollReset: w,
          relative: k,
          viewTransition: L,
        });
      }
    },
    [z, j, R, p, h, u, s, w, k, L],
  );
}
function Zp(s, c) {
  c === void 0 && (c = {});
  let u = N.useContext($p);
  u == null && Se(!1);
  let { basename: p } = Xp(la.useViewTransitionState),
    h = Xl(s, { relative: c.relative });
  if (!u.isTransitioning) return !1;
  let w = Un(u.currentLocation.pathname, p) || u.currentLocation.pathname,
    k = Un(u.nextLocation.pathname, p) || u.nextLocation.pathname;
  return na(h.pathname, k) != null || na(h.pathname, w) != null;
}
const yc = [
  { to: "/the-good-identity", label: "The Good Identity" },
  { to: "/the-good-expression", label: "The Good Expression" },
  { to: "/touchpoints", label: "Good at Every Touchpoint" },
  { to: "/the-good-voice", label: "Speak with Goodness" },
  { to: "/good-energy-people", label: "The Good Energy People" },
];
function qp() {
  const [s, c] = N.useState(!1),
    { pathname: u } = hn();
  return (
    N.useEffect(() => c(!1), [u]),
    o.jsxs("header", {
      className: "main-header",
      children: [
        o.jsx("div", {
          className: "logo",
          children: o.jsx(Jt, {
            to: "/",
            children: o.jsx("img", {
              src: "/Homepage Images/Asset 1@2x-8.png",
              alt: "Suzlon Logo",
              className: "md:h-[45px] h-[35px] border-none",
            }),
          }),
        }),
        o.jsx("nav", {
          className: "nav-links max-[1100px]:hidden",
          "aria-label": "Primary",
          children: yc.map((p) =>
            o.jsx(
              vc,
              {
                to: p.to,
                className: ({ isActive: h }) => (h ? "active-nav" : void 0),
                children: p.label,
              },
              p.to,
            ),
          ),
        }),
        o.jsxs("button", {
          type: "button",
          "aria-label": s ? "Close menu" : "Open menu",
          "aria-expanded": s,
          "aria-controls": "mobile-nav",
          onClick: () => c((p) => !p),
          className:
            "hidden max-[1100px]:flex flex-col justify-center items-center gap-[5px] w-11 h-11 -mr-2 bg-transparent border-none cursor-pointer",
          children: [
            o.jsx("span", {
              className: `block h-[2px] w-6 bg-ever-teal transition-transform duration-300 ${s ? "translate-y-[7px] rotate-45" : ""}`,
            }),
            o.jsx("span", {
              className: `block h-[2px] w-6 bg-ever-teal transition-opacity duration-300 ${s ? "opacity-0" : ""}`,
            }),
            o.jsx("span", {
              className: `block h-[2px] w-6 bg-ever-teal transition-transform duration-300 ${s ? "-translate-y-[7px] -rotate-45" : ""}`,
            }),
          ],
        }),
        s &&
          o.jsx("nav", {
            id: "mobile-nav",
            "aria-label": "Mobile",
            className:
              "min-[1101px]:hidden absolute left-0 right-0 top-full flex flex-col bg-white shadow-[0_14px_30px_rgba(0,112,120,0.12)]",
            children: yc.map((p) =>
              o.jsx(
                vc,
                {
                  to: p.to,
                  className: ({ isActive: h }) =>
                    `block px-[5vw] py-4 text-[0.85rem] font-bold uppercase tracking-[0.5px] text-ever-teal no-underline border-t border-[rgba(0,112,120,0.1)] ${h ? "bg-humble-beige shadow-[inset_4px_0_0_#FFC600]" : ""}`,
                  children: p.label,
                },
                p.to,
              ),
            ),
          }),
      ],
    })
  );
}
function em() {
  const { pathname: s, hash: c } = hn();
  return (
    N.useEffect(() => {
      var u;
      c
        ? (u = document.getElementById(c.slice(1))) == null ||
          u.scrollIntoView()
        : window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [s, c]),
    o.jsxs(o.Fragment, { children: [o.jsx(qp, {}), o.jsx(Mp, {})] })
  );
}
function Wn(s) {
  N.useEffect(() => {
    document.title = s;
  }, [s]);
}
const Dc = "/api";
function tm() {
  try {
    let s = sessionStorage.getItem("bc_sid");
    return (
      s || ((s = crypto.randomUUID()), sessionStorage.setItem("bc_sid", s)),
      s
    );
  } catch {
    return "anon";
  }
}
async function nm(s) {
  try {
    const c = await fetch(`${Dc}/search/trending?take=6`, { signal: s });
    return c.ok ? await c.json() : [];
  } catch {
    return [];
  }
}
function rm(s, c) {
  const u = s.trim();
  if (!(u.length < 2))
    try {
      fetch(`${Dc}/search/track`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ term: u, resultCount: c, sessionId: tm() }),
        keepalive: !0,
      }).catch(() => {});
    } catch {}
}
const Zo = [
    {
      title: "The Good Expression",
      to: "/the-good-expression",
      description:
        "Icons, photography style, motion principles, and layout grids.",
      keywords:
        "icon, dual tone, photography, images, warmth, motion, layout, grid, system",
    },
    {
      title: "Speak with Goodness (Tone of Voice)",
      to: "/the-good-voice",
      description: "Verbal identity, grammar, and writing style guidelines.",
      keywords:
        "voice, tone, writing, grammar, checklist, active voice, copy, messaging",
    },
    {
      title: "The Good Energy People",
      to: "/good-energy-people",
      description: "Culture, EVP, Values, Behaviours, and Recruitment assets.",
      keywords:
        "people, culture, video, film, evp, employer brand, values, behaviours, recruitment, posters",
    },
    {
      title: "Good at Every Touchpoint",
      to: "/touchpoints",
      description: "Download PPT, Word, and digital UI templates.",
      keywords:
        "templates, presentation template, ready to use, ppt, powerpoint, word, document, ui, physical, operations, signage",
    },
    {
      title: "The Visual Identity",
      to: "/the-good-identity",
      description:
        "Logos, colour palettes, typography, and core brand identity.",
      keywords:
        "logo, colours, colour palette, fonts, typography, identity, brand, yellow, teal",
    },
  ],
  qo = [
    { label: "presentation template", to: "/touchpoints" },
    { label: "colour palette", to: "/visual-identity" },
    { label: "approval", to: "mailto:corpcom@suzlon.com", external: !0 },
  ],
  lm = 3;
function ea(s, c) {
  return (
    s.title.toLowerCase().includes(c) ||
    s.keywords.toLowerCase().includes(c) ||
    s.description.toLowerCase().includes(c)
  );
}
function im() {
  const [s, c] = N.useState(""),
    [u, p] = N.useState(!1),
    h = N.useRef(null),
    w = N.useRef(null),
    k = N.useRef(null),
    [L, j] = N.useState([]),
    z = N.useRef(""),
    R = s.toLowerCase().trim(),
    I = R ? Zo.filter((S) => ea(S, R)) : [];
  N.useEffect(() => {
    const S = new AbortController();
    return (nm(S.signal).then(j), () => S.abort());
  }, []);
  const M = qo.map((S) => S.label.toLowerCase()),
    ee = L.filter(
      (S) =>
        !M.includes(S.term.toLowerCase()) &&
        Zo.some(($) => ea($, S.term.toLowerCase())),
    ).slice(0, lm),
    V = (S) => {
      const $ = S.trim().toLowerCase();
      $.length < 2 ||
        $ === z.current ||
        ((z.current = $), rm($, Zo.filter((G) => ea(G, $)).length));
    },
    B = (S) => {
      var $;
      (c(S), p(!0), V(S), ($ = h.current) == null || $.focus());
    };
  return (
    N.useEffect(() => {
      const S = ($) => {
        var Z, q, pe;
        const G = $.target;
        !((Z = h.current) != null && Z.contains(G)) &&
          !((q = k.current) != null && q.contains(G)) &&
          !((pe = w.current) != null && pe.contains(G)) &&
          p(!1);
      };
      return (
        document.addEventListener("click", S),
        () => document.removeEventListener("click", S)
      );
    }, []),
    o.jsxs("div", {
      className: "search-container relative",
      children: [
        o.jsxs("div", {
          className: "search-box cut-top-right",
          children: [
            o.jsx("input", {
              ref: h,
              type: "text",
              id: "brandSearchInput",
              placeholder:
                "Search the Brand Center (e.g., logo, templates, tone of voice)...",
              autoComplete: "off",
              value: s,
              onChange: (S) => {
                (c(S.target.value), p(S.target.value.trim().length > 0));
              },
              onClick: () => {
                s.trim().length > 0 && p(!0);
              },
              onKeyDown: (S) => {
                S.key === "Enter" && (p(R.length > 0), V(s));
              },
            }),
            o.jsx("button", {
              ref: w,
              id: "brandSearchBtn",
              type: "button",
              onClick: (S) => {
                (S.preventDefault(), p(R.length > 0), V(s));
              },
              children: "Search",
            }),
          ],
        }),
        o.jsx("div", {
          id: "brandSearchResults",
          ref: k,
          className: `search-results-dropdown${u ? " active" : ""}`,
          children:
            R.length > 0 &&
            (I.length > 0
              ? I.map((S) =>
                  o.jsxs(
                    Jt,
                    {
                      to: S.to,
                      className: "search-result-item",
                      onClick: () => V(s),
                      children: [
                        o.jsx("span", {
                          className: "search-result-title",
                          children: S.title,
                        }),
                        o.jsx("span", {
                          className: "search-result-desc",
                          children: S.description,
                        }),
                      ],
                    },
                    S.to,
                  ),
                )
              : o.jsxs("div", {
                  className: "no-results",
                  children: ['No results found for "', R, '"'],
                })),
        }),
        o.jsxs("div", {
          className: "search-hint",
          children: [
            "Popular:",
            " ",
            qo.map((S, $) =>
              o.jsxs(
                "span",
                {
                  children: [
                    S.external
                      ? o.jsx("a", { href: S.to, children: S.label })
                      : o.jsx(Jt, { to: S.to, children: S.label }),
                    $ < qo.length - 1 || ee.length > 0 ? "," : "",
                  ],
                },
                S.label,
              ),
            ),
            ee.map((S, $) =>
              o.jsxs(
                "span",
                {
                  children: [
                    o.jsx("button", {
                      type: "button",
                      className: "search-hint-chip",
                      onClick: () => B(S.term),
                      children: S.term,
                    }),
                    $ < ee.length - 1 ? "," : "",
                  ],
                },
                S.term,
              ),
            ),
          ],
        }),
      ],
    })
  );
}
const om = 4e3;
function am({ children: s }) {
  const c = N.Children.toArray(s),
    u = c.length,
    [p, h] = N.useState(0);
  return (
    N.useEffect(() => {
      const w = window.setInterval(
        () => h((k) => (k === u - 1 ? 0 : k + 1)),
        om,
      );
      return () => window.clearInterval(w);
    }, [u]),
    o.jsxs("section", {
      className: "manifesto-carousel",
      children: [
        o.jsx("div", {
          className: "carousel-track",
          id: "manifestoTrack",
          style: { transform: `translateX(-${p * 100}%)` },
          children: c,
        }),
        o.jsx("div", {
          className: "carousel-dots",
          id: "carouselDots",
          children: c.map((w, k) =>
            o.jsx(
              "div",
              {
                className: `dot${k === p ? " active" : ""}`,
                onClick: () => h(k),
              },
              k,
            ),
          ),
        }),
      ],
    })
  );
}
function wc() {
  return (
    Wn("Suzlon Brand Centre"),
    o.jsxs(o.Fragment, {
      children: [
        o.jsxs("main", {
          children: [
            o.jsxs("section", {
              className: "video-banner",
              children: [
                o.jsx("img", {
                  className: "bg-video",
                  src: "/Homepage Images/Main Banner.jpg",
                  alt: "Our Brand Banner",
                }),
                o.jsx("div", { className: "video-overlay" }),
                o.jsxs("div", {
                  className: "banner-content",
                  children: [
                    o.jsxs("h1", {
                      children: ["Suzlon", o.jsx("br", {}), "Brand Center"],
                    }),
                    o.jsxs("p", {
                      children: [
                        "Find the right brand guidance, assets,",
                        o.jsx("br", {}),
                        "templates and approvals — organised around",
                        o.jsx("br", {}),
                        'the "Good" navigation system.',
                      ],
                    }),
                  ],
                }),
              ],
            }),
            o.jsx(im, {}),
            o.jsx("section", {
              className: "journeys-section",
              children: o.jsxs("div", {
                className: "journeys-grid",
                children: [
                  o.jsxs(Jt, {
                    className: "journey-card cut-top-right",
                    to: "/the-good-identity",
                    children: [
                      o.jsx("span", {
                        className: "need",
                        children: "I need a logo or template",
                      }),
                      o.jsxs("div", {
                        className: "action-row",
                        children: [
                          o.jsx("span", {
                            className: "action",
                            children: "Create with Confidence",
                          }),
                          " ",
                          o.jsx("span", { className: "arrow", children: "→" }),
                        ],
                      }),
                    ],
                  }),
                  " ",
                  o.jsxs(Jt, {
                    className: "journey-card cut-top-right",
                    to: "/the-good-voice",
                    children: [
                      o.jsx("span", {
                        className: "need",
                        children: "I'm creating communication",
                      }),
                      o.jsxs("div", {
                        className: "action-row",
                        children: [
                          o.jsx("span", {
                            className: "action",
                            children: "Speak with Goodness",
                          }),
                          " ",
                          o.jsx("span", { className: "arrow", children: "→" }),
                        ],
                      }),
                    ],
                  }),
                  " ",
                  o.jsxs(Jt, {
                    className: "journey-card cut-top-right",
                    to: "/touchpoints",
                    children: [
                      o.jsx("span", {
                        className: "need",
                        children: "I need inspiration/examples",
                      }),
                      o.jsxs("div", {
                        className: "action-row",
                        children: [
                          o.jsx("span", {
                            className: "action",
                            children: "Brand in Action",
                          }),
                          " ",
                          o.jsx("span", { className: "arrow", children: "→" }),
                        ],
                      }),
                    ],
                  }),
                  " ",
                  o.jsxs(Jt, {
                    className: "journey-card cut-top-right",
                    to: "/good-energy-people",
                    children: [
                      o.jsx("span", {
                        className: "need",
                        children: "I am new to suzlon culture",
                      }),
                      o.jsxs("div", {
                        className: "action-row",
                        children: [
                          o.jsx("span", {
                            className: "action",
                            children: "Live our culture",
                          }),
                          " ",
                          o.jsx("span", { className: "arrow", children: "→" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
            o.jsxs(am, {
              children: [
                o.jsx("div", {
                  className:
                    "carousel-slide [background-image:linear-gradient(to_right,_rgba(0,_0,_0,_0.85)_0%,_rgba(0,_0,_0,_0)_65%),_url(/Homepage%20Images/Manifesto%20Image.png)]",
                  children: o.jsx("div", {
                    className:
                      "evolving-content-wrapper flex items-center justify-start w-[100%] max-w-[1650px] m-[0_auto] p-[0_4rem] box-border",
                    children: o.jsxs("div", {
                      className: "evolving-text-group text-left max-w-[550px]",
                      children: [
                        o.jsxs("h2", {
                          children: [
                            o.jsx("span", {
                              className:
                                "text-prime-yellow text-[2rem] leading-[2.5rem]",
                              children: "THE WORLD IS CHANGING",
                            }),
                            o.jsx("br", {}),
                            o.jsx("span", {
                              className:
                                "text-prime-yellow text-[2rem] leading-[2.5rem]",
                              children: "AND SO MUST THE ENERGY THAT POWERS IT",
                            }),
                          ],
                        }),
                        o.jsx("p", {
                          className:
                            "text-[1.05rem] leading-[1.6] text-white mb-6 font-normal",
                          children:
                            "We are in the middle of the fastest, widest and deepest energy transition in human history. The world is becoming dramatically more energy-intensive. Cities are growing.",
                        }),
                        o.jsx("p", {
                          className:
                            "text-[1.05rem] leading-[1.6] text-white mb-6 font-normal",
                          children:
                            "AI, data centres, manufacturing, mobility, and digital infrastructure are driving unprecedented energy demand. Humanity needs more power than ever before. But the old energy model can no longer sustain the future safely or affordably.",
                        }),
                      ],
                    }),
                  }),
                }),
                o.jsx("div", {
                  className: "carousel-slide",
                  style: {
                    backgroundImage:
                      "linear-gradient(to right, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0) 65%), url('/Homepage%20Images/SUZLON%20IS%20EVOLVING%20(2).jpg')",
                  },
                  children: o.jsx("div", {
                    className:
                      "evolving-content-wrapper flex items-center justify-start w-[100%] max-w-[1650px] m-[0_auto] p-[0_4rem] box-border",
                    children: o.jsxs("div", {
                      className: "evolving-text-group text-left max-w-[650px]",
                      children: [
                        o.jsx("p", {
                          className: "body-desc",
                          children:
                            "Wind, solar, battery storage, digital intelligence, predictive analytics, and grid-smart controls must now work together as one coordinated system to deliver flexible, stable, round-the-clock renewable power.",
                        }),
                        o.jsxs("h2", {
                          className: "text-white text-[2rem] leading-[2.5rem]",
                          children: [
                            "THAT'S WHY",
                            " ",
                            o.jsxs("span", {
                              className: "highlight-yellow",
                              children: [
                                o.jsx("br", {}),
                                "SUZLON IS EVOLVING.",
                              ],
                            }),
                            o.jsx("br", {}),
                            "TO REFLECT THIS LARGER SHIFT",
                            o.jsx("br", {}),
                            "IN THE ENERGY WORLD.",
                          ],
                        }),
                        o.jsx("p", {
                          className: "history-desc",
                          children:
                            "Three decades ago, Suzlon pioneered wind energy in India at a time when renewable energy itself was still emerging.",
                        }),
                        o.jsx("p", {
                          className: "history-desc",
                          children:
                            "We built deep expertise across wind technology, manufacturing, development, EPC, and lifecycle services. But the future of energy now demands more than standalone wind solutions.",
                        }),
                      ],
                    }),
                  }),
                }),
                o.jsx("div", {
                  className:
                    "carousel-slide [background-image:linear-gradient(to_right,_rgba(0,_0,_0,_0.8)_0%,_rgba(0,_0,_0,_0)_55%),_url(/Homepage%20Images/WindSolarStorage%202.jpg)]",
                  children: o.jsx("div", {
                    className:
                      "evolving-content-wrapper flex items-center justify-start w-[100%] max-w-[1650px] m-[0_auto] p-[0_4rem] box-border",
                    children: o.jsx("div", {
                      className: "evolving-text-group text-left max-w-[750px]",
                      children: o.jsxs("h2", {
                        children: [
                          o.jsxs("span", {
                            className:
                              "text-prime-yellow text-[2rem] leading-[2.5rem]",
                            children: [
                              "THAT'S WHY TO SOLVE",
                              o.jsx("br", {}),
                              "THE MODERN ENERGY CHALLENGE,",
                            ],
                          }),
                          o.jsx("br", {}),
                          o.jsxs("span", {
                            className:
                              "text-white text-[2rem] leading-[2.5rem]",
                            children: [
                              "SUZLON IS NOW A FULL-STACK",
                              o.jsx("br", {}),
                              "RENEWABLE ENERGY SOLUTIONS",
                              o.jsx("br", {}),
                              "CONGLOMERATE.",
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                }),
              ],
            }),
            o.jsxs("section", {
              className: "boap-framework [font-family:Monda,_sans-serif]",
              children: [
                o.jsx("div", {
                  className: "boap-row-light bg-humble-beige p-[3rem_0_1rem_0]",
                  children: o.jsx("div", {
                    className:
                      "boap-container max-w-[1200px] m-[0_auto] p-0 text-center",
                    children: o.jsx("div", {
                      className:
                        "boap-text inline-block [transform:scale(0.8)] [transform-origin:center_center]",
                      children: o.jsx("h2", {
                        className: "main-heading m-0",
                        children: o.jsx("span", {
                          className: "teal-text text-[3rem] text-ever-teal",
                          children: "know more about our brand",
                        }),
                      }),
                    }),
                  }),
                }),
                o.jsx("div", {
                  className: "bg-humble-beige p-[4rem_0]",
                  children: o.jsxs("div", {
                    className:
                      "boap-container max-w-[1200px] m-[0_auto] flex flex-col gap-16 p-[0_2rem]",
                    children: [
                      o.jsxs("div", {
                        className:
                          "flex items-start gap-8 [border-bottom:1px_solid_rgba(0,_112,_120,_0.2)] pb-16 w-[100%] flex-wrap",
                        children: [
                          o.jsx("div", {
                            className: "[flex:0_0_auto] mt-[5px]",
                            children: o.jsx("span", {
                              className:
                                "w-[32px] h-[32px] [background:#007078] text-white rounded-[50%] flex justify-center items-center text-[0.9rem] font-bold",
                              children: "1",
                            }),
                          }),
                          o.jsx("div", {
                            className: "[flex:0_0_220px] mt-[8px]",
                            children: o.jsx("strong", {
                              className:
                                "text-ever-teal tracking-[1px] text-[1.1rem]",
                              children: "PURPOSE",
                            }),
                          }),
                          o.jsx("div", {
                            className: "[flex:1] min-w-[300px] text-left",
                            children: o.jsxs("h2", {
                              className:
                                "text-ever-teal text-[length:clamp(1.4rem,_2vw,_1.8rem)] font-bold m-0 leading-[1.4]",
                              children: [
                                "CONSTANTLY ADVANCING",
                                o.jsx("br", {}),
                                o.jsx("span", {
                                  className: "text-prime-yellow",
                                  children: "GOOD ENERGIES",
                                }),
                                " THAT MAKE THE",
                                o.jsx("br", {}),
                                "NEW WORLD WORK",
                              ],
                            }),
                          }),
                        ],
                      }),
                      o.jsxs("div", {
                        className: "flex items-start gap-8 w-[100%] flex-wrap",
                        children: [
                          o.jsx("div", {
                            className: "[flex:0_0_auto] mt-[5px]",
                            children: o.jsx("span", {
                              className:
                                "w-[32px] h-[32px] [background:#007078] text-white rounded-[50%] flex justify-center items-center text-[0.9rem] font-bold",
                              children: "2",
                            }),
                          }),
                          o.jsx("div", {
                            className: "[flex:0_0_220px] mt-[8px]",
                            children: o.jsx("strong", {
                              className:
                                "text-ever-teal tracking-[1px] text-[1.1rem]",
                              children: "AMBITION",
                            }),
                          }),
                          o.jsxs("div", {
                            className: "[flex:1] min-w-[300px] text-left",
                            children: [
                              o.jsxs("h3", {
                                className:
                                  "text-ever-teal text-[length:clamp(1.4rem,_2vw,_1.8rem)] font-medium m-0 leading-[1.4]",
                                children: [
                                  "A global green energy technology and",
                                  o.jsx("br", {}),
                                  "management company offering solutions.",
                                ],
                              }),
                              o.jsx("div", {
                                className:
                                  "flex gap-12 flex-wrap mt-10 text-ever-teal",
                                children: o.jsxs("div", {
                                  className:
                                    "flex gap-8 flex-wrap mt-10 text-ever-teal",
                                  children: [
                                    o.jsxs("div", {
                                      className:
                                        "[flex:1] min-w-[390px] flex items-start gap-4",
                                      children: [
                                        o.jsx("div", {
                                          className: "[flex:0_0_auto] mt-[2px]",
                                          children: o.jsx("span", {
                                            className:
                                              "w-[32px] h-[32px] [background:#FFC600] text-ever-teal rounded-[50%] flex justify-center items-center text-[0.8rem] font-bold",
                                            children: "2A",
                                          }),
                                        }),
                                        o.jsxs("div", {
                                          className:
                                            "[flex:1] flex gap-4 flex-wrap",
                                          children: [
                                            o.jsxs("div", {
                                              className:
                                                "[flex:0_0_200px] text-left",
                                              children: [
                                                o.jsx("strong", {
                                                  className:
                                                    "text-[1.1rem] block leading-[1.2] [white-space:nowrap]",
                                                  children:
                                                    "POINTS OF DIFFERENCE",
                                                }),
                                                " ",
                                                o.jsx("span", {
                                                  className:
                                                    "opacity-[0.8] text-[0.9rem] block mt-[4px] [white-space:nowrap]",
                                                  children:
                                                    "How we beat the competition",
                                                }),
                                              ],
                                            }),
                                            o.jsx("div", {
                                              className:
                                                "[flex:1] min-w-[140px] text-left",
                                              children: o.jsxs("ul", {
                                                className:
                                                  "[list-style:disc] p-[0_0_0_1.5rem] font-bold leading-[1.8] m-0",
                                                children: [
                                                  o.jsx("li", {
                                                    children:
                                                      "ENDURING PERFORMANCE",
                                                  }),
                                                  o.jsx("li", {
                                                    children:
                                                      "SERVICE LEADERSHIP",
                                                  }),
                                                  o.jsx("li", {
                                                    children:
                                                      "TRUST OF A PIONEER",
                                                  }),
                                                  o.jsx("li", {
                                                    children:
                                                      "LIFETIME PARTNERSHIP",
                                                  }),
                                                  o.jsx("li", {
                                                    children:
                                                      "END-TO-END SOLUTIONS",
                                                  }),
                                                ],
                                              }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    o.jsxs("div", {
                                      className:
                                        "[flex:1] min-w-[390px] flex items-start gap-4",
                                      children: [
                                        o.jsx("div", {
                                          className: "[flex:0_0_auto] mt-[2px]",
                                          children: o.jsx("span", {
                                            className:
                                              "w-[32px] h-[32px] [background:#FFC600] text-ever-teal rounded-[50%] flex justify-center items-center text-[0.8rem] font-bold",
                                            children: "2B",
                                          }),
                                        }),
                                        o.jsxs("div", {
                                          className:
                                            "[flex:1] flex gap-4 flex-wrap",
                                          children: [
                                            o.jsxs("div", {
                                              className:
                                                "[flex:0_0_200px] text-left",
                                              children: [
                                                o.jsx("strong", {
                                                  className:
                                                    "text-[1.1rem] block leading-[1.2] [white-space:nowrap]",
                                                  children: "POINTS OF PARITY",
                                                }),
                                                " ",
                                                o.jsx("span", {
                                                  className:
                                                    "opacity-[0.8] text-[0.9rem] block mt-[4px] [white-space:nowrap]",
                                                  children: "Our playing field",
                                                }),
                                              ],
                                            }),
                                            o.jsx("div", {
                                              className:
                                                "[flex:1] min-w-[140px] text-left",
                                              children: o.jsxs("ul", {
                                                className:
                                                  "[list-style:disc] p-[0_0_0_1.5rem] font-bold leading-[1.8] m-0",
                                                children: [
                                                  o.jsx("li", {
                                                    children:
                                                      "MANUFACTURING SCALE",
                                                  }),
                                                  o.jsx("li", {
                                                    children:
                                                      "ON-TIME EXECUTION",
                                                  }),
                                                  o.jsx("li", {
                                                    children:
                                                      "R&D-BACKED INNOVATION",
                                                  }),
                                                  o.jsx("li", {
                                                    children:
                                                      "PRICE COMPETITIVENESS",
                                                  }),
                                                ],
                                              }),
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
                        ],
                      }),
                    ],
                  }),
                }),
                o.jsx("div", {
                  className: "boap-row-yellow bg-prime-yellow p-[4rem_0]",
                  children: o.jsx("div", {
                    className:
                      "boap-container max-w-[1200px] m-[0_auto] p-[0_2rem]",
                    children: o.jsxs("div", {
                      className: "flex items-start gap-8 w-[100%] flex-wrap",
                      children: [
                        o.jsx("div", {
                          className: "[flex:0_0_auto] mt-[5px]",
                          children: o.jsx("span", {
                            className:
                              "w-[32px] h-[32px] [background:#007078] text-white rounded-[50%] flex justify-center items-center text-[0.9rem] font-bold",
                            children: "3",
                          }),
                        }),
                        o.jsx("div", {
                          className: "[flex:0_0_220px] mt-[8px]",
                          children: o.jsx("strong", {
                            className:
                              "text-ever-teal tracking-[1px] text-[1.1rem]",
                            children: "VALUES",
                          }),
                        }),
                        o.jsxs("div", {
                          className:
                            "[flex:1] min-w-[300px] flex gap-16 flex-wrap text-ever-teal text-left",
                          children: [
                            o.jsxs("h3", {
                              className:
                                "m-0 text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1]",
                              children: [
                                "COURAGE",
                                o.jsx("br", {}),
                                o.jsx("span", {
                                  className:
                                    "font-normal text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1.3]",
                                  children: "IN EVERY STEP",
                                }),
                              ],
                            }),
                            o.jsxs("h3", {
                              className:
                                "m-0 text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1]",
                              children: [
                                "EMPATHY",
                                o.jsx("br", {}),
                                o.jsx("span", {
                                  className:
                                    "font-normal text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1.3]",
                                  children: "FOR ALL",
                                }),
                              ],
                            }),
                            o.jsxs("h3", {
                              className:
                                "m-0 text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1]",
                              children: [
                                "MAKING IT",
                                o.jsx("br", {}),
                                o.jsx("span", {
                                  className:
                                    "font-normal text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1.3]",
                                  children: "HAPPEN, NOW",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                }),
                o.jsx("div", {
                  className: "boap-row-teal bg-ever-teal p-[4rem_0]",
                  children: o.jsxs("div", {
                    className:
                      "boap-container max-w-[1200px] m-[0_auto] flex flex-col gap-16 p-[0_2rem]",
                    children: [
                      o.jsxs("div", {
                        className:
                          "flex items-start gap-8 w-[100%] [border-bottom:1px_solid_rgba(255,_255,_255,_0.2)] pb-16 flex-wrap",
                        children: [
                          o.jsx("div", {
                            className: "[flex:0_0_auto] mt-[5px]",
                            children: o.jsx("span", {
                              className:
                                "w-[32px] h-[32px] [background:#FFC600] text-ever-teal rounded-[50%] flex justify-center items-center text-[0.9rem] font-bold",
                              children: "4",
                            }),
                          }),
                          o.jsx("div", {
                            className: "[flex:0_0_220px] mt-[8px]",
                            children: o.jsx("strong", {
                              className:
                                "text-prime-yellow tracking-[1px] text-[1.1rem]",
                              children: "BEHAVIOURS",
                            }),
                          }),
                          o.jsxs("div", {
                            className:
                              "[flex:1] min-w-[300px] flex gap-16 flex-wrap text-prime-yellow text-left",
                            children: [
                              o.jsxs("h3", {
                                className:
                                  "m-0 text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1]",
                                children: [
                                  "LEAD",
                                  o.jsx("br", {}),
                                  o.jsx("span", {
                                    className:
                                      "font-normal text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1.3]",
                                    children: "WITH CARE",
                                  }),
                                ],
                              }),
                              o.jsxs("h3", {
                                className:
                                  "m-0 text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1]",
                                children: [
                                  "EXPLORE",
                                  o.jsx("br", {}),
                                  o.jsx("span", {
                                    className:
                                      "font-normal text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1.3]",
                                    children: "BOLDLY",
                                  }),
                                ],
                              }),
                              o.jsxs("h3", {
                                className:
                                  "m-0 text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1]",
                                children: [
                                  "POWER",
                                  o.jsx("br", {}),
                                  o.jsx("span", {
                                    className:
                                      "font-normal text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1.3]",
                                    children: "OF ONE",
                                  }),
                                ],
                              }),
                              o.jsxs("h3", {
                                className:
                                  "m-0 text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1]",
                                children: [
                                  "REMARKABLY",
                                  o.jsx("br", {}),
                                  o.jsx("span", {
                                    className:
                                      "font-normal text-[length:clamp(1.1rem,_1.5vw,_1.4rem)] font-bold leading-[1.3]",
                                    children: "REAL",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      o.jsxs("div", {
                        className:
                          "flex items-start gap-8 w-[100%] [border-bottom:1px_solid_rgba(255,_255,_255,_0.2)] pb-16 flex-wrap",
                        children: [
                          o.jsx("div", {
                            className: "[flex:0_0_auto] mt-[5px]",
                            children: o.jsx("span", {
                              className:
                                "w-[32px] h-[32px] [background:#FFC600] text-ever-teal rounded-[50%] flex justify-center items-center text-[0.9rem] font-bold",
                              children: "5",
                            }),
                          }),
                          o.jsx("div", {
                            className: "[flex:0_0_220px] mt-[8px]",
                            children: o.jsxs("strong", {
                              className:
                                "text-prime-yellow tracking-[1px] text-[1.1rem] leading-[1.4] block",
                              children: [
                                "EMPLOYEE VALUE",
                                o.jsx("br", {}),
                                "PROPOSITION",
                              ],
                            }),
                          }),
                          o.jsxs("div", {
                            className:
                              "[flex:1] min-w-[300px] flex gap-12 flex-wrap text-left",
                            children: [
                              o.jsx("div", {
                                className: "[flex:1] min-w-[250px]",
                                children: o.jsxs("h2", {
                                  className:
                                    "text-prime-yellow text-[length:clamp(2rem,_3vw,_2.5rem)] m-0 leading-[1.2]",
                                  children: [
                                    "GOOD ENERGY",
                                    o.jsx("br", {}),
                                    o.jsx("span", {
                                      className: "text-white",
                                      children: "PEOPLE",
                                    }),
                                  ],
                                }),
                              }),
                              o.jsxs("div", {
                                className: "[flex:1] min-w-[250px]",
                                children: [
                                  o.jsx("strong", {
                                    className:
                                      "text-prime-yellow text-[1rem] opacity-[0.9]",
                                    children: "PRINCIPLES",
                                  }),
                                  o.jsxs("ul", {
                                    className:
                                      "[list-style:disc] p-[0_0_0_1.5rem] text-white leading-[1.8] mt-2 text-[1.1rem]",
                                    children: [
                                      o.jsx("li", {
                                        children: "Work with the best",
                                      }),
                                      o.jsx("li", {
                                        children: "Set no limits",
                                      }),
                                      o.jsx("li", {
                                        children:
                                          "Shape the new world, together",
                                      }),
                                      o.jsx("li", {
                                        children: "Lead by learning",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      o.jsxs("div", {
                        className: "flex items-start gap-8 w-[100%] flex-wrap",
                        children: [
                          o.jsx("div", {
                            className: "[flex:0_0_auto] mt-[5px]",
                            children: o.jsx("span", {
                              className:
                                "w-[32px] h-[32px] [background:#FFC600] text-ever-teal rounded-[50%] flex justify-center items-center text-[0.9rem] font-bold",
                              children: "6",
                            }),
                          }),
                          o.jsx("div", {
                            className: "[flex:0_0_220px] mt-[8px]",
                            children: o.jsxs("strong", {
                              className:
                                "text-prime-yellow tracking-[1px] text-[1.1rem] leading-[1.4] block",
                              children: [
                                "CUSTOMER VALUE",
                                o.jsx("br", {}),
                                "PROPOSITION",
                              ],
                            }),
                          }),
                          o.jsxs("div", {
                            className:
                              "[flex:1] min-w-[300px] flex gap-12 flex-wrap text-left",
                            children: [
                              o.jsx("div", {
                                className: "[flex:1] min-w-[250px]",
                                children: o.jsxs("h2", {
                                  className:
                                    "text-prime-yellow text-[length:clamp(2rem,_3vw,_2.5rem)] m-0 leading-[1.2]",
                                  children: [
                                    "GOOD ENERGIES",
                                    o.jsx("br", {}),
                                    o.jsx("span", {
                                      className: "text-white",
                                      children: "THAT WORK",
                                    }),
                                  ],
                                }),
                              }),
                              o.jsx("div", {
                                className:
                                  "[flex:1] min-w-[250px] flex justify-between items-end flex-wrap gap-8",
                                children: o.jsxs("div", {
                                  children: [
                                    o.jsx("strong", {
                                      className:
                                        "text-[color:#FFC627] text-[1rem] opacity-[0.9]",
                                      children: "EXPERIENCE PRINCIPLES",
                                    }),
                                    o.jsxs("ul", {
                                      className:
                                        "[list-style:disc] p-[0_0_0_1.5rem] text-white leading-[1.8] mt-2 text-[1.1rem]",
                                      children: [
                                        o.jsx("li", {
                                          children: "Scale reassurance",
                                        }),
                                        o.jsx("li", {
                                          children: "Excitingly positive",
                                        }),
                                        o.jsx("li", {
                                          children: "Outcomes in beta",
                                        }),
                                        o.jsx("li", {
                                          children: "Expert confidence",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                              o.jsx("div", {
                                className: "mb-2 flex justify-end w-[100%]",
                                children: o.jsxs("a", {
                                  className: "contact-btn",
                                  href: "#",
                                  children: [
                                    "Know more about Brand ",
                                    o.jsx("span", {
                                      className: "arrow",
                                      children: "→",
                                    }),
                                  ],
                                }),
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
          ],
        }),
        o.jsx("footer", {
          className: "support-section",
          children: o.jsx("p", {
            children: "© 2026 Suzlon Energy Ltd. All Rights Reserved",
          }),
        }),
      ],
    })
  );
}
function Rr({ css: s }) {
  return o.jsx("style", {
    dangerouslySetInnerHTML: {
      __html: s.join(`
`),
    },
  });
}
function Jl({ threshold: s, rootMargin: c }) {
  N.useEffect(() => {
    const u = new IntersectionObserver(
      (p, h) => {
        p.forEach((w) => {
          w.isIntersecting &&
            (w.target.classList.add("active"), h.unobserve(w.target));
        });
      },
      { threshold: s, rootMargin: c },
    );
    return (
      document.querySelectorAll(".reveal").forEach((p) => u.observe(p)),
      () => u.disconnect()
    );
  }, [s, c]);
}
const sm =
    "transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.3s ease-in-out",
  um = 3500,
  kc = N.memo(function ({ url: c, blinkFirst: u, clone: p }) {
    const h =
      u === void 0
        ? void 0
        : {
            position: "absolute",
            top: 0,
            left: 0,
            opacity: u ? 1 : 0,
            display: u ? "flex" : "none",
          };
    return o.jsx("div", {
      className: `slide-item${p ? " slide-clone" : ""}`,
      style: h,
      children: c.toLowerCase().endsWith(".mp4")
        ? o.jsx("video", {
            src: c,
            autoPlay: !0,
            loop: !0,
            muted: !0,
            playsInline: !0,
          })
        : o.jsx("img", { src: c, alt: "Showcase Media" }),
    });
  });
function oa({ hub: s, mode: c }) {
  const [u, p] = N.useState(0),
    [h, w] = N.useState([]),
    [k, L] = N.useState(!1),
    [j, z] = N.useState(0),
    [R, I] = N.useState(0),
    M = N.useRef(null),
    ee = N.useRef(null),
    V = N.useRef({
      urls: [],
      blink: !1,
      index: 0,
      dir: 1,
      interval: void 0,
      timers: [],
    }),
    B = N.useCallback((O, J) => {
      V.current.timers.push(window.setTimeout(O, J));
    }, []),
    S = N.useCallback(() => {
      (V.current.timers.forEach((O) => window.clearTimeout(O)),
        (V.current.timers = []));
    }, []),
    $ = N.useCallback(() => {
      (window.clearInterval(V.current.interval), (V.current.interval = void 0));
    }, []),
    G = N.useCallback(
      (O) => {
        const J = V.current,
          le = M.current;
        !le ||
          J.urls.length === 0 ||
          ((J.index = O),
          J.blink
            ? (le.querySelectorAll(".slide-item").forEach((Oe, Ke) => {
                Ke === O
                  ? ((Oe.style.display = "flex"),
                    B(() => {
                      Oe.style.opacity = "1";
                    }, 50))
                  : ((Oe.style.opacity = "0"),
                    B(() => {
                      V.current.index !== Ke && (Oe.style.display = "none");
                    }, 300));
              }),
              (le.style.transform = "translateX(0%)"),
              I(O))
            : c === "loop"
              ? ((le.style.transition = sm),
                (le.style.transform = `translateX(calc(-${O * 100}%))`),
                I(O % J.urls.length),
                O === J.urls.length &&
                  B(() => {
                    ((le.style.transition = "none"),
                      (J.index = 0),
                      (le.style.transform = "translateX(0%)"));
                  }, 800))
              : ((le.style.transform = `translateX(calc(-${O * 100}%))`),
                I(O)));
      },
      [c, B],
    ),
    Z = N.useCallback(() => {
      ($(),
        !(V.current.urls.length <= 1) &&
          (V.current.interval = window.setInterval(() => {
            const O = V.current;
            O.blink
              ? G((O.index + 1) % O.urls.length)
              : c === "loop"
                ? G(O.index + 1)
                : (O.index >= O.urls.length - 1
                    ? (O.dir = -1)
                    : O.index <= 0 && (O.dir = 1),
                  G(O.index + O.dir));
          }, um)));
    }, [c, G, $]),
    q = N.useCallback(
      (O) => {
        const J = s.items[O],
          le = V.current;
        (p(O),
          S(),
          $(),
          (le.blink = J.effect === "blink"),
          M.current && (M.current.style.opacity = "0"),
          B(() => {
            ((le.urls = J.media),
              (le.index = 0),
              (le.dir = 1),
              w(J.media),
              L(le.blink),
              I(0),
              z((Oe) => Oe + 1));
          }, 200));
      },
      [s.items, B, S, $],
    );
  (N.useLayoutEffect(() => {
    if (j === 0) return;
    const O = M.current;
    if (!O) return;
    const J = V.current;
    (c === "loop" && (O.style.transition = "none"),
      (O.style.transform = "translateX(0%)"),
      (O.style.opacity = "1"),
      J.urls.length > 1 ? (c === "yoyo" && G(0), Z()) : $());
  }, [j, c, G, Z, $]),
    N.useEffect(
      () => (
        q(0),
        () => {
          (S(), $());
        }
      ),
      [],
    ));
  const pe = (O) => {
      const J = V.current,
        le = M.current;
      ($(),
        c === "loop"
          ? le &&
            J.index === J.urls.length &&
            !J.blink &&
            ((le.style.transition = "none"),
            (J.index = 0),
            (le.style.transform = "translateX(0%)"),
            le.offsetWidth)
          : (J.dir = O > J.index ? 1 : -1),
        G(O),
        Z());
    },
    je = () => {
      var O;
      ($(),
        c === "loop" &&
          ((O = ee.current) == null ||
            O.querySelectorAll("video").forEach((J) => J.pause())));
    },
    Ce = () => {
      var O;
      (Z(),
        c === "loop" &&
          ((O = ee.current) == null ||
            O.querySelectorAll("video").forEach(
              (J) => void J.play().catch(() => {}),
            )));
    };
  return o.jsxs("article", {
    className: "showcase-hub reveal",
    children: [
      o.jsxs("div", {
        className: "showcase-canvas",
        ref: ee,
        onMouseEnter: je,
        onMouseLeave: Ce,
        children: [
          o.jsxs("div", {
            className: "slider-track",
            ref: M,
            children: [
              h.map((O, J) =>
                o.jsx(
                  kc,
                  { url: O, blinkFirst: k ? J === 0 : void 0 },
                  `${j}-${J}`,
                ),
              ),
              c === "loop" &&
                h.length > 1 &&
                !k &&
                o.jsx(kc, { url: h[0], clone: !0 }, `${j}-clone`),
            ],
          }),
          o.jsx("div", {
            className: "slider-dots",
            style: { display: h.length > 1 ? "flex" : "none" },
            children: h.map((O, J) =>
              o.jsx(
                "div",
                {
                  className: `dot ${J === R ? "active" : ""}`,
                  onClick: () => pe(J),
                },
                `${j}-${J}`,
              ),
            ),
          }),
        ],
      }),
      o.jsxs("div", {
        className: "showcase-controls",
        children: [
          o.jsxs("div", {
            className: "showcase-info",
            children: [
              o.jsx("h2", { children: s.title }),
              o.jsx("p", { children: s.description }),
            ],
          }),
          o.jsx("div", {
            className: "showcase-nav",
            children: s.items.map((O, J) =>
              o.jsxs(
                "div",
                {
                  className: `nav-item${J === u ? " active-item" : ""}`,
                  children: [
                    o.jsx("a", {
                      href: "#",
                      className: "nav-link",
                      onClick: (le) => {
                        (le.preventDefault(), q(J));
                      },
                      children: O.label,
                    }),
                    O.download &&
                      o.jsx("a", {
                        href: O.download.href,
                        className: "nav-download",
                        target: O.download.target,
                        rel:
                          O.download.target === "_blank"
                            ? "noreferrer"
                            : void 0,
                        download: O.download.download,
                        children: O.download.label,
                      }),
                  ],
                },
                O.label,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
const cm = [
    {
      title: "The Suzlon Logo",
      description:
        "The primary identifier of our brand, capturing our heritage and future in a single mark.",
      items: [
        {
          label: "Logo",
          media: ["/Homepage Images/TGE logo.png"],
          download: {
            href: "/Homepage Images/Suzlon-logo.zip",
            label: "Download ↓",
            target: "_blank",
          },
        },
        {
          label: "Clear Space & Minimum Size",
          media: ["/Homepage Images/Logo clear space.png"],
        },
        {
          label: "Colour Versions",
          media: [
            "/Homepage Images/Colour Version 2.png",
            "/Homepage Images/Colour Version 1.png",
          ],
        },
        {
          label: "Placement & Backgrounds",
          media: [
            "/Homepage Images/2x/2x/Placement & Backgrounds 1.png",
            "/Homepage Images/2x/2x/Placement & Backgrounds 2.png",
            "/Homepage Images/2x/2x/Placement & Backgrounds 3.png",
            "/Homepage Images/2x/2x/Placement & Backgrounds 4.png",
            "/Homepage Images/2x/2x/Placement & Backgrounds 5.png",
          ],
        },
        {
          label: "Logo Don'ts",
          media: [
            "/Homepage Images/Logo Don'ts/2x/Logo don't 1.png",
            "/Homepage Images/Logo Don'ts/2x/Logo don't 2.png",
            "/Homepage Images/Logo Don'ts/2x/Logo don't 3.png",
            "/Homepage Images/Logo Don'ts/2x/Logo don't 4.png",
          ],
        },
      ],
    },
    {
      title: "The Promise Line",
      description:
        "The articulation of our commitment, designed to accompany and strengthen our visual communications.",
      items: [
        {
          label: "Understanding the Promise",
          media: ["/Homepage Images/Promise/BrandPromise.mp4"],
        },
        {
          label: "Promise Lock-ups",
          media: [
            "/Homepage Images/The Promise Line/Promise Lock-ups/2x/Promise Lock-ups 1.png",
            "/Homepage Images/The Promise Line/Promise Lock-ups/2x/Promise Lock-ups 2.png",
            "/Homepage Images/The Promise Line/Promise Lock-ups/2x/Promise Lock-ups 3.png",
            "/Homepage Images/The Promise Line/Promise Lock-ups/2x/Promise Lock-ups 4.png",
            "/Homepage Images/The Promise Line/Promise Lock-ups/2x/Promise Lock-ups 5.png",
          ],
        },
        {
          label: "Colour Applications",
          media: [
            "/Homepage Images/The Promise Line/Colour Applications/2x/Colour Applications 1.png",
            "/Homepage Images/The Promise Line/Colour Applications/2x/Colour Applications 2.png",
            "/Homepage Images/The Promise Line/Colour Applications/2x/Colour Applications 3.png",
            "/Homepage Images/The Promise Line/Colour Applications/2x/Colour Applications 4.png",
          ],
        },
        {
          label: "Minimum Size",
          media: [
            "/Homepage Images/The Promise Line/Minimum Size/2x/Minimum Size 1.png",
            "/Homepage Images/The Promise Line/Minimum Size/2x/Minimum Size 2.png",
            "/Homepage Images/The Promise Line/Minimum Size/2x/Minimum Size 3.png",
            "/Homepage Images/The Promise Line/Minimum Size/2x/Minimum Size 4.png",
          ],
        },
        {
          label: "Promise Line Don'ts",
          media: [
            "/Homepage Images/The Promise Line/Promise Line Don'ts/2x/Promise Line Don'ts 1.png",
            "/Homepage Images/The Promise Line/Promise Line Don'ts/2x/Promise Line Don'ts 2.png",
            "/Homepage Images/The Promise Line/Promise Line Don'ts/2x/Promise Line Don'ts 3.png",
          ],
        },
      ],
    },
    {
      title: "The Sum Design System",
      description:
        "Our proprietary visual device that creates a distinctive, ownable look across all touchpoints.",
      items: [
        {
          label: "Introducing the Sum",
          media: [
            "/Homepage Images/The Sum Design System/Applications/2x/Applications 1.png",
          ],
        },
        {
          label: "Using the Lock-up",
          media: [
            "/Homepage Images/The Sum Design System/Applications/2x/Applications 2.png",
          ],
        },
        {
          label: "Minimum Size",
          media: [
            "/Homepage Images/The Sum Design System/Applications/2x/Applications 3.png",
          ],
        },
        {
          label: "Applications",
          media: [
            "/Homepage Images/The Sum Design System/Applications/2x/Applications 4.png",
            "/Homepage Images/The Sum Design System/Applications/2x/Applications 5.png",
            "/Homepage Images/The Sum Design System/Applications/2x/Applications 6.png",
            "/Homepage Images/The Sum Design System/Applications/2x/Applications 7.png",
          ],
        },
        {
          label: "Patterns & Expression",
          media: [
            "/Homepage Images/The Sum Design System/Patterns & Expression/2x/Patterns & Expression 1.png",
            "/Homepage Images/The Sum Design System/Patterns & Expression/2x/Patterns & Expression 2.png",
            "/Homepage Images/The Sum Design System/Patterns & Expression/2x/Patterns & Expression 3.png",
          ],
        },
        {
          label: "The Sum Don'ts",
          media: [
            "/Homepage Images/The Sum Design System/The Sum Don'ts/The Sum Don'ts 1.png",
            "/Homepage Images/The Sum Design System/The Sum Don'ts/The Sum Don'ts 2.png",
            "/Homepage Images/The Sum Design System/The Sum Don'ts/The Sum Don'ts 3.png",
            "/Homepage Images/The Sum Design System/The Sum Don'ts/The Sum Don'ts 4.png",
          ],
        },
      ],
    },
    {
      title: "Colours of Good",
      description:
        "The precise palette that gives our brand its distinctive warmth, energy, and reliable presence.",
      items: [
        {
          label: "Primary Palette",
          media: ["/Homepage Images/Colours of Good/2x/Colours of Good 1.png"],
        },
        {
          label: "Secondary Palette",
          media: ["/Homepage Images/Colours of Good/2x/Colours of Good 2.png"],
        },
        {
          label: "Colour Combinations",
          media: ["/Homepage Images/Colours of Good/2x/Colours of Good 3.png"],
        },
        {
          label: "Digital & Print Specs",
          media: [
            "/Homepage Images/Colours of Good/2x/Colours of Good 4.png",
            "/Homepage Images/Colours of Good/2x/Colours of Good 5.png",
            "/Homepage Images/Colours of Good/2x/Colours of Good 6.png",
          ],
        },
      ],
    },
    {
      title: "Type with Clarity",
      description:
        "Our typographic system designed for legibility, hierarchy, and a confident corporate voice.",
      items: [
        {
          label: "Primary Typeface",
          media: [
            "/Homepage Images/Type with Clarity/2x/Type with Clarity 1.png",
          ],
          download: {
            href: "/Homepage Images/Font/Monda.zip",
            label: "Download ↓",
            target: "_blank",
          },
        },
        {
          label: "Secondary Typeface",
          media: [
            "/Homepage Images/Type with Clarity/2x/Type with Clarity 2.png",
          ],
          download: {
            href: "/Homepage Images/Font/Tahoma.zip",
            label: "Download ↓",
            target: "_blank",
          },
        },
        {
          label: "Hierarchy & Scale",
          media: [
            "/Homepage Images/Type with Clarity/2x/Type with Clarity 3.png",
          ],
        },
        {
          label: "Digital Use",
          media: [
            "/Homepage Images/Type with Clarity/2x/Type with Clarity 4.png",
          ],
        },
      ],
    },
  ],
  br =
    '@layer components{html{scroll-snap-type:y mandatory;scroll-behavior:smooth}body{overflow-x:hidden;margin:0}.editorial-main{background-color:var(--humble-beige);padding-bottom:0}.page-hero{background-size:cover;background-position:center;background-repeat:no-repeat;color:var(--white);height:auto;min-height:0;aspect-ratio:var(--hero-ratio, 3810 / 743);max-height:36rem;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:0 8%;margin-bottom:1rem;position:relative;border-bottom:4px solid var(--prime-yellow);width:100vw;left:50%;right:50%;margin-left:-50vw;margin-right:-50vw;box-sizing:border-box}.page-hero-content{position:relative;z-index:2;max-width:1500px;margin:0 auto;width:100%}.page-hero-content .category-tag{color:var(--prime-yellow);font-size:1.15rem;font-weight:700;letter-spacing:2.5px;display:inline-block;margin-bottom:1.25rem;opacity:.9}.page-hero-content h1{font-size:clamp(2.5rem,5vw,4.5rem);text-transform:uppercase;color:var(--white);margin-bottom:1.25rem;letter-spacing:1px;text-shadow:0 4px 12px rgba(0,0,0,.2)}.page-hero-content p{font-size:clamp(1.15rem,2vw,1.5rem);color:var(--humble-beige);max-width:750px;margin:0 auto;line-height:1.7;opacity:.95;text-shadow:0 2px 8px rgba(0,0,0,.2)}@media(max-width:768px){.page-hero{background-attachment:scroll;aspect-ratio:auto;height:auto;min-height:16rem;max-height:none}}.hubs-container{display:flex;flex-direction:column;width:100%;margin:0;padding:0}.modern-hub{background-color:transparent;box-shadow:none;display:grid;grid-template-columns:55% 45%;align-items:stretch;width:100%;min-height:80vh;margin:0;scroll-snap-align:center;scroll-snap-stop:always;overflow:hidden}.hub-visual{width:90%;margin:0 auto;aspect-ratio:16 / 9;height:auto;position:relative;overflow:hidden;align-self:center}.visual-bg{position:absolute;top:0;left:0;width:100%;height:100%;background-size:contain;background-repeat:no-repeat;background-position:center}.hub-content-grid{padding:2rem 6%;display:flex;flex-direction:column;justify-content:center}.hub-text h2{font-size:clamp(2rem,2.3vw,2.5rem);color:var(--ever-teal);text-transform:uppercase;margin-bottom:1rem;letter-spacing:.5px}.hub-text p{font-size:1.05rem;color:#555;line-height:1.6;margin-bottom:1.5rem}.hub-actions{display:flex;justify-content:flex-start;margin-top:1rem}.interactive-links{list-style:none;padding:0;margin:0;display:flex;flex-direction:column}.interactive-links li{border-bottom:1px solid rgba(0,112,120,.08)}.interactive-links li:last-child{border-bottom:none}.interactive-links a{text-decoration:none;color:var(--ever-teal);font-weight:600;font-size:1rem;display:flex;align-items:center;transition:all .3s ease;text-transform:uppercase;letter-spacing:.5px;padding:.2rem 0}.interactive-links a:before{content:"→";margin-right:15px;color:var(--prime-yellow);font-size:1.3rem;opacity:0;transform:translate(-15px);transition:all .4s cubic-bezier(.175,.885,.32,1.275)}.interactive-links a:hover,.interactive-links a.active-link{color:var(--prime-yellow);transform:translate(8px)}.interactive-links a:hover:before,.interactive-links a.active-link:before{opacity:1;transform:translate(0)}.support-section{min-height:10vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;scroll-snap-align:start;scroll-snap-stop:always;width:100%;margin-top:5rem}.support-content{display:flex;flex-direction:column;align-items:center;max-width:800px;margin-bottom:5rem;padding:0}@media(max-width:1200px){.modern-hub{grid-template-columns:50% 50%}}@media(max-width:768px){html{scroll-snap-type:none}.page-hero{min-height:auto;padding:80px 5%}.modern-hub{grid-template-columns:1fr;min-height:auto}.hub-visual{height:300px;min-height:auto;width:100%}.hub-content-grid{padding:3rem 5%}.support-section{min-height:auto;padding:80px 5%}}.slider-controls{position:absolute;top:0;left:0;width:100%;height:100%;display:flex;align-items:center;justify-content:space-between;pointer-events:none;z-index:10}.slider-btn{pointer-events:auto;background-color:#007078d9;color:var(--white);border:none;width:50px;height:50px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;cursor:pointer;transition:all .3s ease}.slider-btn:hover{background-color:var(--prime-yellow);color:var(--ever-teal)}.slider-dots{position:absolute;bottom:25px;left:50%;transform:translate(-50%);display:flex;gap:10px;pointer-events:auto}.dot{width:12px;height:12px;border-radius:50%;background-color:#0070784d;border:2px solid rgba(255,255,255,.8);cursor:pointer;transition:all .3s ease}.dot.active,.dot:hover{background-color:var(--prime-yellow);border-color:var(--prime-yellow)}.inline-download{display:none;padding-left:35px;padding-bottom:15px;margin-top:-5px}.interactive-links a.active-link+.inline-download{display:block;animation:fadeIn .3s ease-in-out}@keyframes fadeIn{0%{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:translateY(0)}}.inline-btn{display:inline-block;padding:8px 18px;font-size:.8rem;border:1px solid var(--ever-teal);color:var(--ever-teal);text-decoration:none;text-transform:uppercase;font-weight:600;letter-spacing:1px;transition:all .3s ease}.inline-btn:hover{background-color:var(--ever-teal);color:var(--prime-yellow)}}',
  dm =
    "@layer components{*,*:before,*:after{box-sizing:border-box}body,html,.editorial-main{font-family:Monda,Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.reveal{opacity:0;transform:translateY(60px);transition:opacity .8s cubic-bezier(.16,1,.3,1),transform 1s cubic-bezier(.16,1,.3,1)}.reveal.active{opacity:1;transform:translateY(0)}.reveal .showcase-canvas{opacity:0;transform:scale(.95);transition:opacity 1s ease-out .2s,transform 1.2s cubic-bezier(.16,1,.3,1) .2s}.reveal.active .showcase-canvas{opacity:1;transform:scale(1)}.reveal .showcase-controls{opacity:0;transform:translateY(30px);transition:opacity .8s ease-out .4s,transform 1s cubic-bezier(.16,1,.3,1) .4s}.reveal.active .showcase-controls{opacity:1;transform:translateY(0)}.hubs-container{max-width:1800px;margin:auto;padding:auto}.showcase-hub{background:var(--humble-beige, #F8F7F2);border-radius:12px;overflow:hidden;margin-bottom:auto;display:grid;grid-template-columns:75% 25%;height:calc(100vh - 120px);min-height:500px}.showcase-canvas{width:100%;height:100%;background-color:transparent;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}.slider-track{display:flex;width:100%;height:100%;transition:transform .8s cubic-bezier(.25,1,.5,1),opacity .3s ease-in-out;will-change:transform}.slide-item{flex:0 0 100%;width:100%;height:100%;padding:1.5rem;display:flex;align-items:center;justify-content:center;transition:opacity .4s ease-in-out}.slide-item img,.slide-item video{width:100%;height:100%;object-fit:contain}.slider-dots{position:absolute;bottom:1.5rem;left:50%;transform:translate(-50%);display:flex;gap:.5rem;pointer-events:auto;z-index:10}.dot{width:10px;height:10px;border-radius:50%;background:#0070784d;cursor:pointer;transition:all .3s ease}.dot.active{background:var(--ever-teal, #007078);transform:scale(1.3)}.showcase-controls{display:flex;flex-direction:column;justify-content:center;gap:1rem;padding:1.5rem;background-color:transparent;border-left:none;overflow-y:auto;height:100%}.showcase-info h2{font-family:Monda,sans-serif;font-size:clamp(1.6rem,2.2vw,2.2rem);font-weight:700;color:var(--ever-teal, #007078);text-transform:none;letter-spacing:-.5px;margin-bottom:.5rem;line-height:1.15}.showcase-info p{font-family:Monda,sans-serif;font-size:1rem;font-weight:400;color:#4a4a4a;line-height:1.5;margin-bottom:1rem}.showcase-nav{display:flex;flex-direction:column;width:100%;gap:0}.nav-item{display:flex;align-items:center;width:100%;border-bottom:1px solid rgba(0,112,120,.15);transition:all .3s ease;background-color:transparent}.nav-item:last-child{border-bottom:none}.nav-link{flex:1;text-align:left;padding:1rem 0;color:var(--ever-teal, #007078);text-decoration:none;font-family:Monda,sans-serif;font-weight:600;font-size:.85rem;text-transform:uppercase;letter-spacing:.5px;transition:color .2s ease}.nav-item:hover .nav-link{color:#ffc627}.nav-item.active-item .nav-link{color:#ffc627;font-weight:700}.nav-download{display:none;text-decoration:none;font-family:Monda,sans-serif;font-weight:700;font-size:.7rem;color:var(--ever-teal, #007078);padding:.35rem .8rem;margin-right:.5rem;border-radius:50px;background-color:#fff;border:1px solid rgba(0,112,120,.15);transition:all .2s ease;white-space:nowrap}.nav-download:hover{background-color:var(--ever-teal, #007078);color:#fff;border-color:var(--ever-teal, #007078)}.nav-item.active-item .nav-download{display:inline-block;animation:popIn .3s cubic-bezier(.16,1,.3,1) forwards}@keyframes popIn{0%{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}.support-section{margin-top:2rem;padding:3rem 1rem}@media(max-width:1200px){.showcase-hub{grid-template-columns:65% 35%}}@media(max-width:1024px){.showcase-hub{grid-template-columns:1fr;height:auto;min-height:unset;margin-bottom:1.5rem}.showcase-canvas{min-height:400px;padding:1rem;border-bottom:1px solid rgba(0,112,120,.1)}.showcase-controls{padding:1.5rem;height:auto}}@media(max-width:768px){.page-hero{padding:2.5rem 5%!important}.page-hero-content h1{font-size:1.8rem}.page-hero-content p{font-size:.95rem!important}.showcase-hub{margin-bottom:1.25rem}.showcase-canvas{min-height:300px;padding:.5rem}.slide-item{padding:.75rem}.showcase-controls{padding:1.25rem;gap:.75rem}.showcase-info h2{font-size:1.35rem}.showcase-info p{font-size:.9rem;margin-bottom:.75rem}.nav-link{padding:.75rem 0;font-size:.75rem}.slider-dots{bottom:.75rem}}}";
function fm() {
  return (
    Wn("The Good Identity | Suzlon Brand Centre"),
    Jl({ threshold: 0.15, rootMargin: "0px 0px -50px 0px" }),
    o.jsxs(o.Fragment, {
      children: [
        o.jsx(Rr, { css: [br, dm] }),
        o.jsxs("main", {
          className: "editorial-main mt-0 pt-0 bg-transparent",
          children: [
            o.jsx("section", {
              className:
                "page-hero mt-0 mb-0 p-[3.5rem_8%] [background:url(/Homepage%20Images/The%20Good%20Identity.jpg)] [background-size:cover] [background-position:center] [background-repeat:no-repeat] w-[100vw] relative left-[50%] right-[50%] ml-[-50vw] mr-[-50vw] box-border",
              children: o.jsxs("div", {
                className:
                  "page-hero-content reveal text-center m-[0_auto] max-w-[1200px]",
                children: [
                  o.jsx("h1", {
                    className: "mb-[0.4rem] leading-[1.2] text-white",
                    children: "The Good Identity",
                  }),
                  o.jsx("p", {
                    className: "mt-0 text-[1.1rem] leading-[1.5] text-white",
                    children:
                      "Build the brand: logo, colour, type, promise line and The Sum.",
                  }),
                ],
              }),
            }),
            o.jsx("div", {
              className: "hubs-container",
              children: cm.map((s) =>
                o.jsx(oa, { hub: s, mode: "loop" }, s.title),
              ),
            }),
          ],
        }),
        o.jsx("footer", {
          className: "support-section reveal",
          children: o.jsxs("div", {
            className: "support-content",
            children: [
              o.jsx("h2", { children: "Need help with these resources?" }),
              o.jsx("p", {
                children:
                  "Feel free to reach out and one of our team members will get back to you as soon as possible.",
              }),
              o.jsx("div", {
                children: o.jsxs("a", {
                  className: "contact-btn",
                  href: "mailto:corpcom@suzlon.com",
                  children: [
                    "Contact Corporate Communications ",
                    o.jsx("span", { className: "arrow", children: "→" }),
                  ],
                }),
              }),
            ],
          }),
        }),
      ],
    })
  );
}
const pm = [
    {
      title: "Icons with Meaning",
      description:
        "Our iconography system is designed to be functional, clear, and distinct, helping users navigate information effortlessly while reflecting our new-age identity.",
      items: [
        {
          label: "Overview",
          media: ["/Homepage Images/Icons with Meaning/2x/Icon 1.png"],
        },
        {
          label: "Sizing",
          media: ["/Homepage Images/Icons with Meaning/2x/Icon 5.png"],
        },
        {
          label: "Single tone line icons",
          media: ["/Homepage Images/Icons with Meaning/2x/Icon 2.png"],
          download: {
            href: "/Homepage Images/Icons/Line Icon.zip",
            label: "Download ↓",
            target: "_blank",
          },
        },
        {
          label: "Dual tone line icons",
          media: ["/Homepage Images/Icons with Meaning/2x/Icon 3.png"],
          download: {
            href: "/Homepage Images/Icons/Dual Color Icon.zip",
            label: "Download ↓",
            target: "_blank",
          },
        },
        {
          label: "Solid icons",
          media: ["/Homepage Images/Icons with Meaning/2x/Icon 4.png"],
          download: {
            href: "/Homepage Images/Icons/Solid Icon.zip",
            label: "Download ↓",
            target: "_blank",
          },
        },
      ],
    },
    {
      title: "Images with Warmth",
      description:
        "Our photography style captures the human element and the scale of our impact, focusing on authenticity, natural energy, and the communities we empower.",
      items: [
        {
          label: "Photography Style",
          media: [
            "/Homepage Images/Images with Warmth/2x/Images with Warmth 1.png",
            "/Homepage Images/Images with Warmth/2x/Images with Warmth 2.png",
            "/Homepage Images/Images with Warmth/2x/Images with Warmth 3.png",
            "/Homepage Images/Images with Warmth/2x/Images with Warmth 4.png",
          ],
        },
        {
          label: "Composition Principles",
          media: [
            "/Homepage Images/Images with Warmth/Composition Principles/2x/Composition Principles 1.png",
            "/Homepage Images/Images with Warmth/Composition Principles/2x/Composition Principles 2.png",
            "/Homepage Images/Images with Warmth/Composition Principles/2x/Composition Principles 3.png",
            "/Homepage Images/Images with Warmth/Composition Principles/2x/Composition Principles 4.png",
            "/Homepage Images/Images with Warmth/Composition Principles/2x/Composition Principles 5.png",
          ],
        },
        {
          label: "Selection & Editing Guidance",
          media: [
            "/Homepage Images/Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 1.png",
            "/Homepage Images/Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 2.png",
            "/Homepage Images/Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 3.png",
            "/Homepage Images/Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 4.png",
            "/Homepage Images/Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 5.png",
          ],
        },
        {
          label: "Image Don'ts",
          media: [
            "/Homepage Images/Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 6.png",
          ],
        },
      ],
    },
    {
      title: "Motion with Purpose",
      description:
        "Bringing our brand to life across digital touchpoints with motion that feels natural, energetic, and purposefully paced.",
      items: [
        {
          label: "Motion Principles",
          media: ["/Homepage Images/Motion/Motion Principles.mp4"],
        },
        {
          label: "Pace & Behavior",
          media: [
            "/Homepage Images/Motion with Purpose/Pace & Behavior/2x/Pace & Behavior 1.png",
            "/Homepage Images/Motion with Purpose/Pace & Behavior/2x/Pace & Behavior 2.png",
          ],
        },
        {
          label: "Transitions",
          media: ["/Homepage Images/Motion/Transitions.mp4"],
        },
        {
          label: "Don'ts",
          media: ["/Homepage Images/Motion with Purpose/2x/Don'ts.png"],
        },
      ],
    },
    {
      title: "Layouts that Flow",
      description:
        "A structural grid system that ensures balance, guides the eye, and creates a consistent rhythm across all printed and digital brand communications.",
      items: [
        {
          label: "Layout",
          media: [
            "/Homepage Images/Layouts that Flow/2x/Layout 1.png",
            "/Homepage Images/Layouts that Flow/2x/Layout 2.png",
            "/Homepage Images/Layouts that Flow/2x/Layout 3.png",
            "/Homepage Images/Layouts that Flow/2x/Layout 4.png",
          ],
        },
        {
          label: "Grids",
          media: [
            "/Homepage Images/Layouts that Flow/Grids/2x/Grids 1.png",
            "/Homepage Images/Layouts that Flow/Grids/2x/Grids 2.png",
            "/Homepage Images/Layouts that Flow/Grids/2x/Grids 3.png",
            "/Homepage Images/Layouts that Flow/Grids/2x/Grids 4.png",
          ],
        },
        {
          label: "Logo Placement",
          media: [
            "/Homepage Images/Layouts that Flow/Grids/2x/Grids 4.png",
            "/Homepage Images/Layouts that Flow/Grids/2x/Grids 5.png",
            "/Homepage Images/Layouts that Flow/Grids/2x/Grids 6.png",
          ],
        },
        {
          label: "Don'ts",
          media: [
            "/Homepage Images/Layouts that Flow/Don'ts/2x/Donts 1.png",
            "/Homepage Images/Layouts that Flow/Don'ts/2x/Donts 2.png",
            "/Homepage Images/Layouts that Flow/Don'ts/2x/Donts 3.png",
          ],
        },
      ],
    },
  ],
  mm =
    "@layer components{*,*:before,*:after{box-sizing:border-box}body,html,.editorial-main{font-family:Monda,Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.reveal{opacity:0;transform:translateY(60px);transition:opacity .8s cubic-bezier(.16,1,.3,1),transform 1s cubic-bezier(.16,1,.3,1)}.reveal.active{opacity:1;transform:translateY(0)}.reveal .showcase-canvas{opacity:0;transform:scale(.95);transition:opacity 1s ease-out .2s,transform 1.2s cubic-bezier(.16,1,.3,1) .2s}.reveal.active .showcase-canvas{opacity:1;transform:scale(1)}.reveal .showcase-controls{opacity:0;transform:translateY(30px);transition:opacity .8s ease-out .4s,transform 1s cubic-bezier(.16,1,.3,1) .4s}.reveal.active .showcase-controls{opacity:1;transform:translateY(0)}.hubs-container{max-width:1800px;margin:1rem auto;padding:0 2%}.showcase-hub{background:var(--humble-beige, #F8F7F2);border-radius:12px;overflow:hidden;margin-bottom:1.25rem;display:grid;grid-template-columns:75% 25%;height:calc(100vh - 120px);min-height:500px}.showcase-canvas{width:100%;height:100%;background-color:transparent;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}.slider-track{display:flex;width:100%;height:100%;transition:transform .8s cubic-bezier(.25,1,.5,1),opacity .3s ease-in-out;will-change:transform}.slide-item{flex:0 0 100%;width:100%;height:100%;padding:1.5rem;display:flex;align-items:center;justify-content:center;transition:opacity .4s ease-in-out}.slide-item img,.slide-item video{width:100%;height:100%;object-fit:contain}.slider-dots{position:absolute;bottom:1.5rem;left:50%;transform:translate(-50%);display:flex;gap:.5rem;pointer-events:auto;z-index:10}.dot{width:10px;height:10px;border-radius:50%;background:#0070784d;cursor:pointer;transition:all .3s ease}.dot.active{background:var(--ever-teal, #007078);transform:scale(1.3)}.showcase-controls{display:flex;flex-direction:column;justify-content:center;gap:1rem;padding:1.5rem;background-color:transparent;border-left:none;overflow-y:auto;height:100%}.showcase-info h2{font-family:Monda,sans-serif;font-size:clamp(1.6rem,2.2vw,2.2rem);font-weight:700;color:var(--ever-teal, #007078);text-transform:none;letter-spacing:-.5px;margin-bottom:.5rem;line-height:1.15}.showcase-info p{font-family:Monda,sans-serif;font-size:1rem;font-weight:400;color:#4a4a4a;line-height:1.5;margin-bottom:1rem}.showcase-nav{display:flex;flex-direction:column;width:100%;gap:0}.nav-item{display:flex;align-items:center;width:100%;border-bottom:1px solid rgba(0,112,120,.15);transition:all .3s ease;background-color:transparent}.nav-item:last-child{border-bottom:none}.nav-link{flex:1;text-align:left;padding:1rem 0;color:var(--ever-teal, #007078);text-decoration:none;font-family:Monda,sans-serif;font-weight:600;font-size:.85rem;text-transform:uppercase;letter-spacing:.5px;transition:color .2s ease}.nav-item:hover .nav-link{color:#ffc627}.nav-item.active-item .nav-link{color:#ffc627;font-weight:700}.nav-download{display:none;text-decoration:none;font-family:Monda,sans-serif;font-weight:700;font-size:.7rem;color:var(--ever-teal, #007078);padding:.35rem .8rem;margin-right:.5rem;border-radius:50px;background-color:#fff;border:1px solid rgba(0,112,120,.15);transition:all .2s ease;white-space:nowrap}.nav-download:hover{background-color:var(--ever-teal, #007078);color:#fff;border-color:var(--ever-teal, #007078)}.nav-item.active-item .nav-download{display:inline-block;animation:popIn .3s cubic-bezier(.16,1,.3,1) forwards}@keyframes popIn{0%{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}.support-section{margin-top:2rem;padding:3rem 1rem}@media(max-width:1200px){.showcase-hub{grid-template-columns:65% 35%}}@media(max-width:1024px){.showcase-hub{grid-template-columns:1fr;height:auto;min-height:unset;margin-bottom:1.5rem}.showcase-canvas{min-height:400px;padding:1rem;border-bottom:1px solid rgba(0,112,120,.1)}.showcase-controls{padding:1.5rem;height:auto}}@media(max-width:768px){.page-hero{padding:2.5rem 5%!important}.page-hero-content h1{font-size:1.8rem}.page-hero-content p{font-size:.95rem!important}.showcase-hub{margin-bottom:1.25rem}.showcase-canvas{min-height:300px;padding:.5rem}.slide-item{padding:.75rem}.showcase-controls{padding:1.25rem;gap:.75rem}.showcase-info h2{font-size:1.35rem}.showcase-info p{font-size:.9rem;margin-bottom:.75rem}.nav-link{padding:.75rem 0;font-size:.75rem}.slider-dots{bottom:.75rem}}}";
function hm() {
  return (
    Wn("The Good Expression | Suzlon Brand Centre"),
    Jl({ threshold: 0.15, rootMargin: "0px 0px -50px 0px" }),
    o.jsxs(o.Fragment, {
      children: [
        o.jsx(Rr, { css: [br, mm] }),
        o.jsxs("main", {
          className: "editorial-main mt-0 pt-0 bg-transparent",
          children: [
            o.jsx("section", {
              className:
                "page-hero mt-0 mb-0 p-[3.5rem_8%] [background:url(/Homepage%20Images/the%20good%20expression.jpg)] [background-size:cover] [background-position:center] [background-repeat:no-repeat] w-[100vw] relative left-[50%] right-[50%] ml-[-50vw] mr-[-50vw] box-border",
              children: o.jsxs("div", {
                className:
                  "page-hero-content reveal text-center m-[0_auto] max-w-[1200px]",
                children: [
                  o.jsx("h1", {
                    className: "mb-[0.4rem] leading-[1.2] text-white",
                    children: "The Good Expression",
                  }),
                  o.jsx("p", {
                    className: "mt-0 text-[1.1rem] leading-[1.5] text-white",
                    children:
                      "Defining our look and feel: iconography, photography, motion, and layouts that flow.",
                  }),
                ],
              }),
            }),
            o.jsx("div", {
              className: "hubs-container",
              children: pm.map((s) =>
                o.jsx(oa, { hub: s, mode: "loop" }, s.title),
              ),
            }),
          ],
        }),
        o.jsx("footer", {
          className: "support-section reveal",
          children: o.jsxs("div", {
            className: "support-content",
            children: [
              o.jsx("h2", { children: "Need help with these resources?" }),
              o.jsx("p", {
                children:
                  "Feel free to reach out and one of our team members will get back to you as soon as possible.",
              }),
              o.jsx("div", {
                children: o.jsxs("a", {
                  className: "contact-btn",
                  href: "mailto:corpcom@suzlon.com",
                  children: [
                    "Contact Corporate Communications ",
                    o.jsx("span", { className: "arrow", children: "→" }),
                  ],
                }),
              }),
            ],
          }),
        }),
      ],
    })
  );
}
const gm = [
    {
      title: "Ready to Use",
      description:
        "Essential templates and assets built for immediate application. Download these tools to create on-brand communications effortlessly.",
      items: [
        {
          label: "Presentation Templates",
          media: [
            "/Homepage Images/PPT/Presentation_template-new/Slide1.png",
            "/Homepage Images/PPT/Presentation_template-new/Slide2.png",
            "/Homepage Images/PPT/Presentation_template-new/Slide3.png",
            "/Homepage Images/PPT/Presentation_template-new/Slide4.png",
            "/Homepage Images/PPT/Presentation_template-new/Slide5.png",
            "/Homepage Images/PPT/Presentation_template-new/Slide6.png",
            "/Homepage Images/PPT/Presentation_template-new/Slide7.png",
            "/Homepage Images/PPT/Presentation_template-new/Slide8.png",
            "/Homepage Images/PPT/Presentation_template-new/Slide9.png",
            "/Homepage Images/PPT/Presentation_template-new/Slide10.png",
            "/Homepage Images/PPT/Presentation_template-new/Slide11.png",
            "/Homepage Images/PPT/Presentation_template-new/Slide12.png",
            "/Homepage Images/PPT/Presentation_template-new/Slide13.png",
          ],
          download: {
            href: "https://suzlonenergy365-my.sharepoint.com/:p:/g/personal/47001_suzlon_com/IQDZ8Oi2UmMDTLXPlUHW2x3IAX2yDcyfMA0SrHI9NTRghdY?e=gHpMEM",
            label: "Download ↓",
            target: "_blank",
          },
        },
        {
          label: "Word Templates",
          media: ["/Homepage Images/Word Template/Word-template-Aug-2026.png"],
          download: {
            href: "/Homepage Images/Word Template.docx",
            label: "Download ↓",
            download: !0,
          },
        },
        {
          label: "Social Media Assets",
          media: [
            "/Homepage Images/Social Media Assets/Media1.mp4",
            "/Homepage Images/Social Media Assets/Social Media Assets 1.png",
            "/Homepage Images/Social Media Assets/Social Media Assets 2.png",
            "/Homepage Images/Social Media Assets/Social Media Assets 3.png",
            "/Homepage Images/Social Media Assets/Social Media Assets 4.png",
          ],
          effect: "blink",
        },
        {
          label: "Email Signatures",
          media: ["/Homepage Images/E-mail signature.jpg"],
        },
      ],
    },
    {
      title: "Digitally Good",
      description:
        "Guidelines and UI components that ensure a consistent, engaging experience across all digital screens and online platforms.",
      items: [
        {
          label: "Social Media Expression",
          media: [
            "/Homepage Images/Suzlon Design Exploration_Feb 3_Page_28.jpg",
          ],
        },
        {
          label: "Emailers",
          media: [
            "/Homepage Images/26Mar26_IB_for_Suzlon_emailers_v1_Page_2.jpg",
          ],
        },
        {
          label: "Banners",
          media: [
            "/Homepage Images/Banner/Media3.mp4",
            "/Homepage Images/Banner/Media2.mp4",
            "/Homepage Images/Banner/Banner 1.png",
            "/Homepage Images/Banner/Banner 2.png",
            "/Homepage Images/Banner/Banner 3.png",
            "/Homepage Images/Banner/Banner 5.png",
          ],
        },
      ],
    },
    {
      title: "Good Spaces",
      description:
        "Branding the physical environment. See how our identity translates into corporate offices, large-scale events, and architectural signage.",
      items: [
        {
          label: "Office Branding",
          media: ["/Homepage Images/Office Branding.jpeg"],
        },
        {
          label: "Site Branding",
          media: ["/Homepage Images/Site Branding.jpeg"],
        },
        {
          label: "Event & Booth Branding",
          media: ["/Homepage Images/Booth.jpeg"],
        },
      ],
    },
    {
      title: "Good Operations",
      description:
        "Showcasing the brand on the ground. Specifications for industrial application, from product marking to safety gear and logistics fleets.",
      items: [
        {
          label: "Product Branding",
          media: ["/Homepage Images/Product Branding.jpg"],
        },
        {
          label: "Logistics",
          media: [
            "/Homepage Images/Product Branding/Container 1.png",
            "/Homepage Images/Product Branding/Container 2.png",
            "/Homepage Images/Product Branding/Container 3.png",
          ],
        },
        {
          label: "Uniforms",
          media: [
            "/Homepage Images/Updated Files/Uniforms.png",
            "/Homepage Images/Updated Files/Uniform 2.png",
            "/Homepage Images/Updated Files/Uniform 3.png",
          ],
        },
      ],
    },
  ],
  vm =
    "@layer components{*,*:before,*:after{box-sizing:border-box}body,html,.editorial-main{font-family:Monda,Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.reveal{opacity:0;transform:translateY(60px);transition:opacity .8s cubic-bezier(.16,1,.3,1),transform 1s cubic-bezier(.16,1,.3,1)}.reveal.active{opacity:1;transform:translateY(0)}.reveal .showcase-canvas{opacity:0;transform:scale(.95);transition:opacity 1s ease-out .2s,transform 1.2s cubic-bezier(.16,1,.3,1) .2s}.reveal.active .showcase-canvas{opacity:1;transform:scale(1)}.reveal .showcase-controls{opacity:0;transform:translateY(30px);transition:opacity .8s ease-out .4s,transform 1s cubic-bezier(.16,1,.3,1) .4s}.reveal.active .showcase-controls{opacity:1;transform:translateY(0)}.hubs-container{max-width:1800px;margin:4rem auto;padding:0 2%}.showcase-hub{background:var(--humble-beige, #F8F7F2);border-radius:12px;overflow:hidden;margin-bottom:4rem;display:grid;grid-template-columns:75% 25%;height:auto;min-height:550px}.showcase-canvas{width:100%;height:auto;background-color:transparent;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}.slider-track{display:flex;width:100%;height:100%;transition:transform .8s cubic-bezier(.25,1,.5,1),opacity .3s ease-in-out;will-change:transform}.slide-item{flex:0 0 100%;width:100%;height:100%;padding:2rem;display:flex;align-items:center;justify-content:center;transition:opacity .4s ease-in-out}.slide-item img,.slide-item video{width:100%;height:auto;max-height:85vh;object-fit:contain;display:block}.slider-dots{position:absolute;bottom:2rem;left:50%;transform:translate(-50%);display:flex;gap:.5rem;pointer-events:auto;z-index:10}.dot{width:10px;height:10px;border-radius:50%;background:#0070784d;cursor:pointer;transition:all .3s ease}.dot.active{background:var(--ever-teal, #007078);transform:scale(1.3)}.showcase-controls{display:flex;flex-direction:column;justify-content:center;gap:1.5rem;padding:2rem;background-color:transparent;border-left:none;overflow-y:auto;height:100%}.showcase-info h2{font-family:Monda,sans-serif;font-size:clamp(1.8rem,2.5vw,2.4rem);font-weight:700;color:var(--ever-teal, #007078);text-transform:none;letter-spacing:-.5px;margin-bottom:1rem;line-height:1.15}.showcase-info p{font-family:Monda,sans-serif;font-size:1.1rem;font-weight:400;color:#4a4a4a;line-height:1.6;margin-bottom:1.5rem}.showcase-nav{display:flex;flex-direction:column;width:100%;gap:0}.nav-item{display:flex;align-items:center;width:100%;border-bottom:1px solid rgba(0,112,120,.15);transition:all .3s ease;background-color:transparent}.nav-item:last-child{border-bottom:none}.nav-link{flex:1;text-align:left;padding:1.2rem 0;color:var(--ever-teal, #007078);text-decoration:none;font-family:Monda,sans-serif;font-weight:600;font-size:.85rem;text-transform:uppercase;letter-spacing:.5px;transition:color .2s ease}.nav-item:hover .nav-link{color:#ffc627}.nav-item.active-item .nav-link{color:#ffc627;font-weight:700}.nav-download{display:none;text-decoration:none;font-family:Monda,sans-serif;font-weight:700;font-size:.7rem;color:var(--ever-teal, #007078);padding:.35rem .8rem;margin-right:.5rem;border-radius:50px;background-color:#fff;border:1px solid rgba(0,112,120,.15);transition:all .2s ease;white-space:nowrap}.nav-download:hover{background-color:var(--ever-teal, #007078);color:#fff;border-color:var(--ever-teal, #007078)}.nav-item.active-item .nav-download{display:inline-block;animation:popIn .3s cubic-bezier(.16,1,.3,1) forwards}@keyframes popIn{0%{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}@media(max-width:1200px){.showcase-hub{grid-template-columns:65% 35%}}@media(max-width:1024px){.showcase-hub{grid-template-columns:1fr;display:flex;flex-direction:column;height:auto}.showcase-canvas{min-height:50vh;border-bottom:1px solid rgba(0,112,120,.1)}.showcase-controls{padding:2rem;height:auto}}@media(max-width:768px){.page-hero{padding:4rem 5%!important}.showcase-canvas{min-height:40vh}.slide-item{padding:1rem}.showcase-info h2{font-size:1.6rem}.nav-link{font-size:.8rem}.slider-dots{bottom:1rem}.slide-item img,.slide-item video{max-height:50vh}}}";
function xm() {
  return (
    Wn("Good at Every Touchpoint | Suzlon Brand Centre"),
    Jl({ threshold: 0.15, rootMargin: "0px 0px -50px 0px" }),
    o.jsxs(o.Fragment, {
      children: [
        o.jsx(Rr, { css: [br, vm] }),
        o.jsxs("main", {
          className: "editorial-main mt-0 pt-0 bg-transparent",
          children: [
            o.jsx("section", {
              className:
                "page-hero mt-0 mb-0 p-[6rem_8%] [background:url(/Homepage%20Images/Good%20at%20Every%20Touchpoint.jpg)] [background-size:cover] [background-position:center] [background-repeat:no-repeat] w-[100vw] relative left-[50%] right-[50%] ml-[-50vw] mr-[-50vw] box-border",
              children: o.jsxs("div", {
                className:
                  "page-hero-content reveal text-center m-[0_auto] max-w-[1200px]",
                children: [
                  o.jsx("h1", {
                    className: "mb-2 leading-[1.2] text-white",
                    children: "Good at Every Touchpoint",
                  }),
                  o.jsx("p", {
                    className: "mt-0 text-[1.2rem] leading-[1.6] text-white",
                    children:
                      "Preview our brand applications and download ready-to-use templates to ensure consistency across digital, physical, and operational environments.",
                  }),
                ],
              }),
            }),
            o.jsx("div", {
              className: "hubs-container",
              children: gm.map((s) =>
                o.jsx(oa, { hub: s, mode: "yoyo" }, s.title),
              ),
            }),
          ],
        }),
        o.jsx("footer", {
          className: "support-section reveal",
          children: o.jsxs("div", {
            className: "support-content",
            children: [
              o.jsx("h2", { children: "Need help applying the brand?" }),
              o.jsx("p", {
                children:
                  "If you require custom dimensions or a specific file format not provided in the template kits, reach out to the central studio.",
              }),
              o.jsx("div", {
                children: o.jsxs("a", {
                  className: "contact-btn",
                  href: "mailto:corpcom@suzlon.com",
                  children: [
                    "Contact Central Studio ",
                    o.jsx("span", { className: "arrow", children: "→" }),
                  ],
                }),
              }),
            ],
          }),
        }),
      ],
    })
  );
}
const ym =
  "@layer components{.reveal{opacity:0;transform:translateY(30px);transition:all .8s cubic-bezier(.5,0,0,1)}.reveal.active{opacity:1;transform:translateY(0)}.voice-section-container{max-width:1200px;margin:4rem auto 6rem;padding:0 8%}.voice-grid{display:flex;flex-direction:column;gap:3rem;margin-top:5rem}.voice-text-card{width:100%;display:flex;flex-direction:column;transition:transform .4s ease}.voice-text-card:hover{transform:translateY(-5px)}.embedded-banner{clip-path:polygon(0 0,calc(100% - 30px) 0,100% 30px,100% 100%,30px 100%,0 calc(100% - 30px));width:100%;background-color:var(--ever-teal, #007078);padding:0 0 0 4rem;display:grid;grid-template-columns:1.2fr 1fr;gap:4rem;align-items:center}.banner-text-content{display:flex;flex-direction:column;align-items:flex-start}.embedded-banner h3{color:var(--prime-yellow, #FFC627);font-size:clamp(2rem,3vw,2.8rem);font-weight:700;line-height:1.2;margin:0 0 1rem;text-transform:uppercase}.embedded-banner p{color:#fff;font-size:1.15rem;line-height:1.6;margin:0 0 2rem}.banner-image-content{width:70rem;height:30rem;min-height:300px;margin:0;padding:0;overflow:hidden}.banner-image-content img{width:100%;height:100%;object-fit:cover}@media(max-width:900px){.embedded-banner{grid-template-columns:1fr;padding:3rem 2rem;gap:2.5rem}.banner-image-content{min-height:250px;order:-1}}.chamfer-image-cut{clip-path:polygon(0 0,calc(100% - 30px) 0,100% 30px,100% 100%,30px 100%,0 calc(100% - 30px));transition:clip-path .4s ease,transform .4s ease}.voice-text-card:hover .chamfer-image-cut{clip-path:polygon(0 0,calc(100% - 35px) 0,100% 35px,100% 100%,35px 100%,0 calc(100% - 35px))}}";
function Sc() {
  return (
    Wn("Speak with Goodness | Suzlon Brand Centre"),
    Jl({ threshold: 0.1, rootMargin: "0px 0px -20px 0px" }),
    o.jsxs(o.Fragment, {
      children: [
        o.jsx(Rr, { css: [br, ym] }),
        o.jsxs("main", {
          className: "editorial-main mt-0 pt-0 bg-transparent",
          children: [
            o.jsx("section", {
              className:
                "page-hero mt-0 mb-0 p-[6rem_8%] [background:linear-gradient(rgba(0,_0,_0,_0.5),_rgba(0,_0,_0,_0.5)),_url(/Homepage%20Images/Speak%20with%20good.jpg)] [background-size:cover] [background-position:center] [background-repeat:no-repeat] w-[100vw] relative left-[50%] right-[50%] ml-[-50vw] mr-[-50vw] box-border",
              children: o.jsxs("div", {
                className:
                  "page-hero-content reveal text-center m-[0_auto] max-w-[1200px]",
                children: [
                  o.jsx("h1", {
                    className: "mb-2 leading-[1.2] text-white",
                    children: "Speak with Goodness",
                  }),
                  o.jsx("p", {
                    className: "mt-0 text-[1.2rem] leading-[1.6] text-white",
                    children:
                      "Establishing our verbal identity, tone of voice, and the core principles for writing the Suzlon way.",
                  }),
                ],
              }),
            }),
            o.jsxs("div", {
              className: "voice-grid reveal",
              children: [
                o.jsx("div", {
                  className: "voice-text-card",
                  children: o.jsxs("div", {
                    className: "embedded-banner",
                    children: [
                      o.jsxs("div", {
                        className: "banner-text-content",
                        children: [
                          o.jsx("h3", { children: "Tone of Voice" }),
                          o.jsx("p", {
                            children:
                              "Our voice is progressive, authoritative yet approachable, and deeply purposeful. We speak with the confidence of an industry leader driving a sustainable future.",
                          }),
                          o.jsx("div", {
                            className: "voice-actions",
                            children: o.jsxs("a", {
                              className: "contact-btn",
                              href: "/Homepage Images/Suzlon Tone of Voice.pdf",
                              target: "_blank",
                              children: [
                                "Tone of Voice Guide (.PDF) ",
                                o.jsx("span", {
                                  className: "arrow",
                                  children: "→",
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      o.jsx("div", {
                        className: "banner-image-content chamfer-image-cut",
                        children: o.jsx("img", {
                          src: "/Homepage Images/Main Banner - Copy.jpg",
                          alt: "Tone of Voice Preview",
                        }),
                      }),
                    ],
                  }),
                }),
                o.jsx("div", {
                  className: "voice-text-card",
                  children: o.jsxs("div", {
                    className:
                      "embedded-banner alt-tone p-[0_4rem_0_0] [grid-template-columns:1fr_1.2fr]",
                    children: [
                      o.jsx("div", {
                        className:
                          "banner-image-content chamfer-image-cut m-0 p-0",
                        children: o.jsx("img", {
                          className: "m-0 block w-[100%] h-[100%] object-cover",
                          src: "/Homepage Images/WorkWithTheBest - Copy.jpg",
                          alt: "Brand Voice Preview",
                        }),
                      }),
                      o.jsxs("div", {
                        className: "banner-text-content",
                        children: [
                          o.jsx("h3", { children: "Brand Voice" }),
                          o.jsx("p", {
                            children:
                              "Clear, concise, and structured. Guidelines on active voice, plain English standards, and formatting terminology to ensure consistent communication across all channels.",
                          }),
                          o.jsx("div", {
                            className: "voice-actions",
                            children: o.jsxs("a", {
                              className: "contact-btn",
                              href: "/Homepage Images/Suzlon Brand Voice.pdf",
                              target: "_blank",
                              children: [
                                "Brand Voice Guide (.PDF) ",
                                o.jsx("span", {
                                  className: "arrow",
                                  children: "→",
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
        o.jsx("footer", {
          className: "support-section reveal",
          children: o.jsxs("div", {
            className: "support-content",
            children: [
              o.jsx("h2", {
                children: "Need help with messaging or copy review?",
              }),
              o.jsx("p", {
                children:
                  "Reach out to the corporate communications team for editorial guidance on major announcements or campaigns.",
              }),
              o.jsx("div", {
                children: o.jsxs("a", {
                  className: "contact-btn",
                  href: "mailto:corpcom@suzlon.com",
                  children: [
                    "Contact Corporate Communications ",
                    o.jsx("span", { className: "arrow", children: "→" }),
                  ],
                }),
              }),
            ],
          }),
        }),
      ],
    })
  );
}
const wm =
  '@layer components{html,body{scroll-behavior:auto!important;scroll-snap-type:none!important;height:auto!important;overflow-y:visible!important}*{scroll-snap-align:none!important}.showcase-container{max-width:1200px;margin:0 auto;padding:0 2rem;display:flex;flex-direction:column;gap:1rem}.section-header{text-align:center;max-width:800px;margin:4rem auto .1rem}.section-header h2{font-size:2.2rem;color:var(--ever-teal, #007078);margin-bottom:.1rem;font-weight:700}.section-header p{color:#555;font-size:1.1rem;line-height:1.6}.evp-banner{width:100%;aspect-ratio:16 / 9;background-color:#f4f7f6;background-image:url(/Homepage%20Images/EVP.jpg);background-size:cover;background-position:center;border-radius:12px;transition:transform .4s ease}.evp-banner:hover{transform:scale(1.02)}.grid-3-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:2.5rem;margin-bottom:1.5rem}.grid-4-cols{display:grid;grid-template-columns:repeat(4,1fr);gap:2rem;margin-bottom:1.5rem}.poster-item{width:100%;aspect-ratio:1 / 1.414;background-color:#eef2f1;background-size:cover;background-position:center;border-radius:8px;box-shadow:0 10px 25px #0000001a;transition:transform .3s ease,box-shadow .3s ease}.poster-item:hover{transform:translateY(-8px);box-shadow:0 15px 35px #00707833}.video-container{width:100%;max-width:900px;margin:0 auto 1.5rem;aspect-ratio:16 / 9;background-color:#000;background-image:url(/Homepage%20Images/Culture_Film.png);background-size:cover;background-position:center;border-radius:12px;box-shadow:0 20px 50px #0003;position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden}.video-container:before{content:"";position:absolute;top:0;left:0;right:0;bottom:0;background:#0070784d;transition:background .3s ease}.video-container:hover:before{background:#0070781a}.play-button{width:80px;height:80px;background-color:#ffc627e6;border-radius:50%;display:flex;align-items:center;justify-content:center;position:relative;z-index:2;transition:transform .3s ease,background-color .3s ease}.video-container:hover .play-button{transform:scale(1.1);background-color:#ffc627}.play-button svg{width:35px;height:35px;fill:#007078;margin-left:5px}.action-wrapper{display:flex;justify-content:center;margin-top:.5rem}.poster-item{width:100%;aspect-ratio:1 / 1.414;background-color:transparent;perspective:1000px;cursor:pointer}.flip-card-inner{position:relative;width:100%;height:100%;transition:transform .6s cubic-bezier(.4,.2,.2,1);transform-style:preserve-3d;border-radius:8px;box-shadow:0 10px 25px #0000001a}.poster-item:hover .flip-card-inner{transform:rotateY(180deg);box-shadow:0 15px 35px #00707833}.flip-card-front,.flip-card-back{position:absolute;width:100%;height:100%;-webkit-backface-visibility:hidden;backface-visibility:hidden;border-radius:8px;overflow:hidden}.flip-card-front{background-size:cover;background-position:center;background-color:#eef2f1}.flip-card-back{background-color:#007078;color:#fff;transform:rotateY(180deg);display:flex;flex-direction:column;justify-content:center;align-items:center;padding:2rem;text-align:center}.flip-card-back h3{color:#ffc627;font-size:1.5rem;margin-bottom:1rem;font-weight:700;text-transform:uppercase}.flip-card-back p{font-size:.95rem;line-height:1.5;color:#fff;margin:0}@media(max-width:900px){.grid-3-cols{grid-template-columns:repeat(1,1fr);gap:2rem;max-width:400px;margin-left:auto;margin-right:auto}.grid-4-cols{grid-template-columns:repeat(2,1fr);gap:1.5rem}.evp-banner{aspect-ratio:16 / 9}}@media(max-width:600px){.grid-4-cols{grid-template-columns:repeat(1,1fr);max-width:400px;margin-left:auto;margin-right:auto}}}';
function km() {
  return (
    Wn("Good energy people | Suzlon Brand Centre"),
    o.jsxs(o.Fragment, {
      children: [
        o.jsx(Rr, { css: [br, wm] }),
        o.jsxs("main", {
          className: "editorial-main mt-0 pt-0",
          children: [
            o.jsx("section", {
              className:
                "page-hero [--hero-ratio:1599/358] mt-0 mb-0 p-[6rem_8%] [background:url(/Homepage%20Images/Good%20energy%20people.png)] [background-size:cover] [background-position:center] [background-repeat:no-repeat] w-[100vw] relative left-[50%] right-[50%] ml-[-50vw] mr-[-50vw] box-border",
              children: o.jsxs("div", {
                className:
                  "page-hero-content reveal text-center m-[0_auto] max-w-[1200px]",
                children: [
                  o.jsx("h1", {
                    className: "mb-2 leading-[1.2] text-white",
                    children: "Good energy people",
                  }),
                  o.jsx("p", {
                    className: "mt-0 text-[1.2rem] leading-[1.6] text-white",
                    children:
                      "Discover our employer brand. Tools, guidelines, and visual assets to nurture our internal culture, attract top talent, and empower our workforce.",
                  }),
                ],
              }),
            }),
            o.jsxs("div", {
              className: "showcase-container pt-0",
              children: [
                o.jsxs("section", {
                  children: [
                    o.jsxs("div", {
                      className: "section-header mt-8",
                      children: [
                        o.jsx("h2", { children: "Employee Value Proposition" }),
                        o.jsx("p", {
                          children:
                            "The core positioning and messaging framework that makes Suzlon an employer of choice. Use this banner for internal portals and hiring platforms.",
                        }),
                      ],
                    }),
                    o.jsx("div", { className: "evp-banner" }),
                  ],
                }),
                o.jsxs("section", {
                  children: [
                    o.jsxs("div", {
                      className: "section-header mb-8",
                      children: [
                        o.jsx("h2", { children: "Our Values" }),
                        o.jsx("p", {
                          children:
                            "A standardized set of 3 posters highlighting the core values that drive our daily operations and global mindset.",
                        }),
                      ],
                    }),
                    o.jsxs("div", {
                      className: "grid-3-cols",
                      children: [
                        o.jsx("div", {
                          className: "poster-item",
                          children: o.jsxs("div", {
                            className: "flip-card-inner",
                            children: [
                              o.jsx("div", {
                                className:
                                  "flip-card-front [background-image:url(/Homepage%20Images/Courage.jpg)]",
                              }),
                              o.jsxs("div", {
                                className: "flip-card-back",
                                children: [
                                  o.jsx("h3", {
                                    children: "Courage In Every Step",
                                  }),
                                  o.jsx("p", {
                                    children:
                                      "We bring courage to every decision and step; innovating, leading change, and pioneering new paths, even when it's tough. This courage shows up in how we innovate: by questioning existing systems, taking responsibility for new ideas, and committing to make them work in the real world. We keep moving forward with confidence, shaping reliable energy solutions that meet today's needs and tomorrow's potential.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        o.jsx("div", {
                          className: "poster-item",
                          children: o.jsxs("div", {
                            className: "flip-card-inner",
                            children: [
                              o.jsx("div", {
                                className:
                                  "flip-card-front [background-image:url(/Homepage%20Images/Empathy.jpg)]",
                              }),
                              o.jsxs("div", {
                                className: "flip-card-back",
                                children: [
                                  o.jsx("h3", { children: "Empathy For All" }),
                                  o.jsx("p", {
                                    children:
                                      "We listen deeply, stay humble in our approach, and understand diverse needs with genuine care. This empathy builds strong, lasting relationships beyond contracts, strengthens self-reliance in communities, and supports our teams in doing their best work. By valuing people and partnerships as a core strength, we ensure our progress lifts others while delivering uninterrupted outcomes.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        o.jsx("div", {
                          className: "poster-item",
                          children: o.jsxs("div", {
                            className: "flip-card-inner",
                            children: [
                              o.jsx("div", {
                                className:
                                  "flip-card-front [background-image:url(/Homepage%20Images/Making%20it%20happen.jpg)]",
                              }),
                              o.jsxs("div", {
                                className: "flip-card-back",
                                children: [
                                  o.jsx("h3", {
                                    children: "Making it happen Now",
                                  }),
                                  o.jsx("p", {
                                    children:
                                      "We take ownership to turn plans into reality, handling the details so our partners can focus on their growth. It's about being dependable, adapting quickly, and delivering without excuses. This commitment builds trust and keeps progress uninterrupted, for us and everyone we serve.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                o.jsxs("section", {
                  children: [
                    o.jsxs("div", {
                      className: "section-header mb-8",
                      children: [
                        o.jsx("h2", { children: "Our Behaviours" }),
                        o.jsx("p", {
                          children:
                            "A comprehensive set of 4 posters detailing the actionable behaviours expected across all our teams.",
                        }),
                      ],
                    }),
                    o.jsxs("div", {
                      className: "grid-4-cols",
                      children: [
                        o.jsx("div", {
                          className: "poster-item",
                          children: o.jsxs("div", {
                            className: "flip-card-inner",
                            children: [
                              o.jsx("div", {
                                className:
                                  "flip-card-front [background-image:url(/Homepage%20Images/care.jpg)]",
                              }),
                              o.jsxs("div", {
                                className: "flip-card-back",
                                children: [
                                  o.jsx("h3", { children: "Lead With Care" }),
                                  o.jsx("p", {
                                    children:
                                      "We nurture an environment of safety, respect, and well-being for everyone.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        o.jsx("div", {
                          className: "poster-item",
                          children: o.jsxs("div", {
                            className: "flip-card-inner",
                            children: [
                              o.jsx("div", {
                                className:
                                  "flip-card-front [background-image:url(/Homepage%20Images/boldly.jpg)]",
                              }),
                              o.jsxs("div", {
                                className: "flip-card-back",
                                children: [
                                  o.jsx("h3", { children: "Explore Boldly" }),
                                  o.jsx("p", {
                                    children:
                                      "We step out of our comfort zones to innovate and embrace new challenges.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        o.jsx("div", {
                          className: "poster-item",
                          children: o.jsxs("div", {
                            className: "flip-card-inner",
                            children: [
                              o.jsx("div", {
                                className:
                                  "flip-card-front [background-image:url(/Homepage%20Images/One.jpg)]",
                              }),
                              o.jsxs("div", {
                                className: "flip-card-back",
                                children: [
                                  o.jsx("h3", { children: "Power of One" }),
                                  o.jsx("p", {
                                    children:
                                      "We collaborate seamlessly across teams and borders as one unified Suzlon.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        o.jsx("div", {
                          className: "poster-item",
                          children: o.jsxs("div", {
                            className: "flip-card-inner",
                            children: [
                              o.jsx("div", {
                                className:
                                  "flip-card-front [background-image:url(/Homepage%20Images/Real.jpg)]",
                              }),
                              o.jsxs("div", {
                                className: "flip-card-back",
                                children: [
                                  o.jsx("h3", { children: "Remarkably Real" }),
                                  o.jsx("p", {
                                    children:
                                      "We act with authenticity, transparency, and uncompromising integrity in all we do.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                o.jsxs("section", {
                  children: [
                    o.jsxs("div", {
                      className: "section-header mb-8",
                      children: [
                        o.jsx("h2", { children: "Employee Value Proposition" }),
                        o.jsx("p", {
                          children:
                            "A set of 4 posters detailing the core principles of our EVP: Good Energy People.",
                        }),
                      ],
                    }),
                    o.jsxs("div", {
                      className: "grid-4-cols",
                      children: [
                        o.jsx("div", {
                          className: "poster-item",
                          children: o.jsxs("div", {
                            className: "flip-card-inner",
                            children: [
                              o.jsx("div", {
                                className:
                                  "flip-card-front [background-image:url(/Homepage%20Images/WorkWithTheBest.jpg)]",
                              }),
                              o.jsxs("div", {
                                className: "flip-card-back",
                                children: [
                                  o.jsx("h3", {
                                    children: "Work with the best",
                                  }),
                                  o.jsx("p", {
                                    children:
                                      "Join a team of industry pioneers and experts. We surround ourselves with top talent to continuously elevate our standards and deliver unmatched green energy solutions.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        o.jsx("div", {
                          className: "poster-item",
                          children: o.jsxs("div", {
                            className: "flip-card-inner",
                            children: [
                              o.jsx("div", {
                                className:
                                  "flip-card-front [background-image:url(/Homepage%20Images/SetNoLimits.jpg)]",
                              }),
                              o.jsxs("div", {
                                className: "flip-card-back",
                                children: [
                                  o.jsx("h3", { children: "Set no limits" }),
                                  o.jsx("p", {
                                    children:
                                      "We empower our people to think bigger. Whether it's innovating new turbine technologies or optimizing grid controls, we remove barriers so your potential is limitless.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        o.jsx("div", {
                          className: "poster-item",
                          children: o.jsxs("div", {
                            className: "flip-card-inner",
                            children: [
                              o.jsx("div", {
                                className:
                                  "flip-card-front [background-image:url(/Homepage%20Images/ShapeTheNewWorldTogether.jpg)]",
                              }),
                              o.jsxs("div", {
                                className: "flip-card-back",
                                children: [
                                  o.jsx("h3", {
                                    children: "Shape the new world, together",
                                  }),
                                  o.jsx("p", {
                                    children:
                                      "Every role at Suzlon contributes directly to the global energy transition. We collaborate across borders to build a sustainable, renewable future for generations to come.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        o.jsx("div", {
                          className: "poster-item",
                          children: o.jsxs("div", {
                            className: "flip-card-inner",
                            children: [
                              o.jsx("div", {
                                className:
                                  "flip-card-front [background-image:url(/Homepage%20Images/LeadByLearning.jpg)]",
                              }),
                              o.jsxs("div", {
                                className: "flip-card-back",
                                children: [
                                  o.jsx("h3", { children: "Lead by learning" }),
                                  o.jsx("p", {
                                    children:
                                      "The energy landscape evolves rapidly, and so do we. We foster a culture of continuous growth, curiosity, and upskilling to stay ahead of the curve.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                o.jsxs("section", {
                  children: [
                    o.jsx("div", {
                      className: "section-header mb-8",
                      children: o.jsx("h2", { children: "Culture Film" }),
                    }),
                    o.jsxs("div", {
                      className:
                        "video-container [background-image:none] bg-black overflow-hidden mb-12",
                      children: [
                        o.jsx("iframe", {
                          className:
                            "absolute top-[0] left-[0] w-[100%] h-[100%] [pointer-events:none]",
                          width: "100%",
                          height: "100%",
                          src: "https://www.youtube.com/embed/ioabYpRdazY?autoplay=1&mute=1&loop=1&playlist=ioabYpRdazY&controls=0&disablekb=1&fs=0&modestbranding=1&iv_load_policy=3&cc_load_policy=0",
                          title: "Suzlon Culture Film",
                          frameBorder: "0",
                          allow: "autoplay; web-share",
                          allowFullScreen: !0,
                        }),
                        o.jsx("div", {
                          className:
                            "absolute top-[0] left-[0] right-[0] bottom-[0] [background:rgba(0,_112,_120,_0.1)] z-[1]",
                        }),
                      ],
                    }),
                    o.jsx("div", {
                      className: "action-wrapper",
                      children: o.jsxs("a", {
                        className: "contact-btn",
                        href: "https://www.youtube.com/watch?v=ioabYpRdazY",
                        target: "_blank",
                        children: [
                          "Watch Full Video ",
                          o.jsx("span", { className: "arrow", children: "→" }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        o.jsx("footer", {
          className: "support-section",
          children: o.jsxs("div", {
            className: "support-content",
            children: [
              o.jsx("h2", {
                children: "Need customized recruitment collateral?",
              }),
              o.jsx("p", {
                children:
                  "If you require specific hiring event branding or specialized HR communication designs, reach out to the central studio.",
              }),
              o.jsx("div", {
                children: o.jsxs("a", {
                  className: "contact-btn",
                  href: "mailto:corpcom@suzlon.com",
                  children: [
                    "Contact Central Studio ",
                    o.jsx("span", { className: "arrow", children: "→" }),
                  ],
                }),
              }),
            ],
          }),
        }),
      ],
    })
  );
}
function Sm() {
  return o.jsx(Fp, {
    children: o.jsxs(St, {
      element: o.jsx(em, {}),
      children: [
        o.jsx(St, { index: !0, element: o.jsx(wc, {}) }),
        o.jsx(St, { path: "/the-good-identity", element: o.jsx(fm, {}) }),
        o.jsx(St, { path: "/the-good-expression", element: o.jsx(hm, {}) }),
        o.jsx(St, { path: "/touchpoints", element: o.jsx(xm, {}) }),
        o.jsx(St, { path: "/the-good-voice", element: o.jsx(Sc, {}) }),
        o.jsx(St, { path: "/visual-identity", element: o.jsx(Sc, {}) }),
        o.jsx(St, { path: "/good-energy-people", element: o.jsx(km, {}) }),
        o.jsx(St, { path: "*", element: o.jsx(wc, {}) }),
      ],
    }),
  });
}
Qf.createRoot(document.getElementById("root")).render(
  o.jsx(N.StrictMode, { children: o.jsx(Qp, { children: o.jsx(Sm, {}) }) }),
);
