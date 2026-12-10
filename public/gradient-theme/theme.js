function uv(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const o in r)
        if (o !== "default" && !(o in e)) {
          const i = Object.getOwnPropertyDescriptor(r, o);
          i && Object.defineProperty(e, o, i.get ? i : {
            enumerable: !0,
            get: () => r[o]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
function uf(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var sf = { exports: {} }, Oi = {}, af = { exports: {} }, z = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ro = Symbol.for("react.element"), sv = Symbol.for("react.portal"), av = Symbol.for("react.fragment"), cv = Symbol.for("react.strict_mode"), fv = Symbol.for("react.profiler"), dv = Symbol.for("react.provider"), pv = Symbol.for("react.context"), mv = Symbol.for("react.forward_ref"), vv = Symbol.for("react.suspense"), hv = Symbol.for("react.memo"), gv = Symbol.for("react.lazy"), ca = Symbol.iterator;
function yv(e) {
  return e === null || typeof e != "object" ? null : (e = ca && e[ca] || e["@@iterator"], typeof e == "function" ? e : null);
}
var cf = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, ff = Object.assign, df = {};
function qn(e, t, n) {
  this.props = e, this.context = t, this.refs = df, this.updater = n || cf;
}
qn.prototype.isReactComponent = {};
qn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
qn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function pf() {
}
pf.prototype = qn.prototype;
function Gu(e, t, n) {
  this.props = e, this.context = t, this.refs = df, this.updater = n || cf;
}
var Ku = Gu.prototype = new pf();
Ku.constructor = Gu;
ff(Ku, qn.prototype);
Ku.isPureReactComponent = !0;
var fa = Array.isArray, mf = Object.prototype.hasOwnProperty, Qu = { current: null }, vf = { key: !0, ref: !0, __self: !0, __source: !0 };
function hf(e, t, n) {
  var r, o = {}, i = null, l = null;
  if (t != null)
    for (r in t.ref !== void 0 && (l = t.ref), t.key !== void 0 && (i = "" + t.key), t)
      mf.call(t, r) && !vf.hasOwnProperty(r) && (o[r] = t[r]);
  var u = arguments.length - 2;
  if (u === 1)
    o.children = n;
  else if (1 < u) {
    for (var s = Array(u), a = 0; a < u; a++)
      s[a] = arguments[a + 2];
    o.children = s;
  }
  if (e && e.defaultProps)
    for (r in u = e.defaultProps, u)
      o[r] === void 0 && (o[r] = u[r]);
  return { $$typeof: ro, type: e, key: i, ref: l, props: o, _owner: Qu.current };
}
function wv(e, t) {
  return { $$typeof: ro, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Yu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === ro;
}
function xv(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var da = /\/+/g;
function ol(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? xv("" + e.key) : t.toString(36);
}
function Uo(e, t, n, r, o) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var l = !1;
  if (e === null)
    l = !0;
  else
    switch (i) {
      case "string":
      case "number":
        l = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case ro:
          case sv:
            l = !0;
        }
    }
  if (l)
    return l = e, o = o(l), e = r === "" ? "." + ol(l, 0) : r, fa(o) ? (n = "", e != null && (n = e.replace(da, "$&/") + "/"), Uo(o, t, n, "", function(a) {
      return a;
    })) : o != null && (Yu(o) && (o = wv(o, n + (!o.key || l && l.key === o.key ? "" : ("" + o.key).replace(da, "$&/") + "/") + e)), t.push(o)), 1;
  if (l = 0, r = r === "" ? "." : r + ":", fa(e))
    for (var u = 0; u < e.length; u++) {
      i = e[u];
      var s = r + ol(i, u);
      l += Uo(i, t, n, s, o);
    }
  else if (s = yv(e), typeof s == "function")
    for (e = s.call(e), u = 0; !(i = e.next()).done; )
      i = i.value, s = r + ol(i, u++), l += Uo(i, t, n, s, o);
  else if (i === "object")
    throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return l;
}
function ho(e, t, n) {
  if (e == null)
    return e;
  var r = [], o = 0;
  return Uo(e, r, "", "", function(i) {
    return t.call(n, i, o++);
  }), r;
}
function Sv(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1)
    return e._result.default;
  throw e._result;
}
var Ce = { current: null }, Bo = { transition: null }, Cv = { ReactCurrentDispatcher: Ce, ReactCurrentBatchConfig: Bo, ReactCurrentOwner: Qu };
function gf() {
  throw Error("act(...) is not supported in production builds of React.");
}
z.Children = { map: ho, forEach: function(e, t, n) {
  ho(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return ho(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return ho(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Yu(e))
    throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
z.Component = qn;
z.Fragment = av;
z.Profiler = fv;
z.PureComponent = Gu;
z.StrictMode = cv;
z.Suspense = vv;
z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Cv;
z.act = gf;
z.cloneElement = function(e, t, n) {
  if (e == null)
    throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = ff({}, e.props), o = e.key, i = e.ref, l = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (i = t.ref, l = Qu.current), t.key !== void 0 && (o = "" + t.key), e.type && e.type.defaultProps)
      var u = e.type.defaultProps;
    for (s in t)
      mf.call(t, s) && !vf.hasOwnProperty(s) && (r[s] = t[s] === void 0 && u !== void 0 ? u[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1)
    r.children = n;
  else if (1 < s) {
    u = Array(s);
    for (var a = 0; a < s; a++)
      u[a] = arguments[a + 2];
    r.children = u;
  }
  return { $$typeof: ro, type: e.type, key: o, ref: i, props: r, _owner: l };
};
z.createContext = function(e) {
  return e = { $$typeof: pv, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: dv, _context: e }, e.Consumer = e;
};
z.createElement = hf;
z.createFactory = function(e) {
  var t = hf.bind(null, e);
  return t.type = e, t;
};
z.createRef = function() {
  return { current: null };
};
z.forwardRef = function(e) {
  return { $$typeof: mv, render: e };
};
z.isValidElement = Yu;
z.lazy = function(e) {
  return { $$typeof: gv, _payload: { _status: -1, _result: e }, _init: Sv };
};
z.memo = function(e, t) {
  return { $$typeof: hv, type: e, compare: t === void 0 ? null : t };
};
z.startTransition = function(e) {
  var t = Bo.transition;
  Bo.transition = {};
  try {
    e();
  } finally {
    Bo.transition = t;
  }
};
z.unstable_act = gf;
z.useCallback = function(e, t) {
  return Ce.current.useCallback(e, t);
};
z.useContext = function(e) {
  return Ce.current.useContext(e);
};
z.useDebugValue = function() {
};
z.useDeferredValue = function(e) {
  return Ce.current.useDeferredValue(e);
};
z.useEffect = function(e, t) {
  return Ce.current.useEffect(e, t);
};
z.useId = function() {
  return Ce.current.useId();
};
z.useImperativeHandle = function(e, t, n) {
  return Ce.current.useImperativeHandle(e, t, n);
};
z.useInsertionEffect = function(e, t) {
  return Ce.current.useInsertionEffect(e, t);
};
z.useLayoutEffect = function(e, t) {
  return Ce.current.useLayoutEffect(e, t);
};
z.useMemo = function(e, t) {
  return Ce.current.useMemo(e, t);
};
z.useReducer = function(e, t, n) {
  return Ce.current.useReducer(e, t, n);
};
z.useRef = function(e) {
  return Ce.current.useRef(e);
};
z.useState = function(e) {
  return Ce.current.useState(e);
};
z.useSyncExternalStore = function(e, t, n) {
  return Ce.current.useSyncExternalStore(e, t, n);
};
z.useTransition = function() {
  return Ce.current.useTransition();
};
z.version = "18.3.1";
af.exports = z;
var h = af.exports;
const K = /* @__PURE__ */ uf(h), yf = /* @__PURE__ */ uv({
  __proto__: null,
  default: K
}, [h]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ev = h, kv = Symbol.for("react.element"), _v = Symbol.for("react.fragment"), Pv = Object.prototype.hasOwnProperty, Mv = Ev.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Rv = { key: !0, ref: !0, __self: !0, __source: !0 };
function wf(e, t, n) {
  var r, o = {}, i = null, l = null;
  n !== void 0 && (i = "" + n), t.key !== void 0 && (i = "" + t.key), t.ref !== void 0 && (l = t.ref);
  for (r in t)
    Pv.call(t, r) && !Rv.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps)
    for (r in t = e.defaultProps, t)
      o[r] === void 0 && (o[r] = t[r]);
  return { $$typeof: kv, type: e, key: i, ref: l, props: o, _owner: Mv.current };
}
Oi.Fragment = _v;
Oi.jsx = wf;
Oi.jsxs = wf;
sf.exports = Oi;
var C = sf.exports, xf = { exports: {} }, $e = {}, Sf = { exports: {} }, Cf = {};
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
  function t(_, M) {
    var O = _.length;
    _.push(M);
    e:
      for (; 0 < O; ) {
        var D = O - 1 >>> 1, U = _[D];
        if (0 < o(U, M))
          _[D] = M, _[O] = U, O = D;
        else
          break e;
      }
  }
  function n(_) {
    return _.length === 0 ? null : _[0];
  }
  function r(_) {
    if (_.length === 0)
      return null;
    var M = _[0], O = _.pop();
    if (O !== M) {
      _[0] = O;
      e:
        for (var D = 0, U = _.length, J = U >>> 1; D < J; ) {
          var Ie = 2 * (D + 1) - 1, Nt = _[Ie], we = Ie + 1, Pe = _[we];
          if (0 > o(Nt, O))
            we < U && 0 > o(Pe, Nt) ? (_[D] = Pe, _[we] = O, D = we) : (_[D] = Nt, _[Ie] = O, D = Ie);
          else if (we < U && 0 > o(Pe, O))
            _[D] = Pe, _[we] = O, D = we;
          else
            break e;
        }
    }
    return M;
  }
  function o(_, M) {
    var O = _.sortIndex - M.sortIndex;
    return O !== 0 ? O : _.id - M.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function() {
      return i.now();
    };
  } else {
    var l = Date, u = l.now();
    e.unstable_now = function() {
      return l.now() - u;
    };
  }
  var s = [], a = [], f = 1, c = null, d = 3, y = !1, w = !1, g = !1, S = typeof setTimeout == "function" ? setTimeout : null, m = typeof clearTimeout == "function" ? clearTimeout : null, p = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function v(_) {
    for (var M = n(a); M !== null; ) {
      if (M.callback === null)
        r(a);
      else if (M.startTime <= _)
        r(a), M.sortIndex = M.expirationTime, t(s, M);
      else
        break;
      M = n(a);
    }
  }
  function x(_) {
    if (g = !1, v(_), !w)
      if (n(s) !== null)
        w = !0, j(E);
      else {
        var M = n(a);
        M !== null && G(x, M.startTime - _);
      }
  }
  function E(_, M) {
    w = !1, g && (g = !1, m(R), R = -1), y = !0;
    var O = d;
    try {
      for (v(M), c = n(s); c !== null && (!(c.expirationTime > M) || _ && !b()); ) {
        var D = c.callback;
        if (typeof D == "function") {
          c.callback = null, d = c.priorityLevel;
          var U = D(c.expirationTime <= M);
          M = e.unstable_now(), typeof U == "function" ? c.callback = U : c === n(s) && r(s), v(M);
        } else
          r(s);
        c = n(s);
      }
      if (c !== null)
        var J = !0;
      else {
        var Ie = n(a);
        Ie !== null && G(x, Ie.startTime - M), J = !1;
      }
      return J;
    } finally {
      c = null, d = O, y = !1;
    }
  }
  var P = !1, k = null, R = -1, I = 5, T = -1;
  function b() {
    return !(e.unstable_now() - T < I);
  }
  function L() {
    if (k !== null) {
      var _ = e.unstable_now();
      T = _;
      var M = !0;
      try {
        M = k(!0, _);
      } finally {
        M ? W() : (P = !1, k = null);
      }
    } else
      P = !1;
  }
  var W;
  if (typeof p == "function")
    W = function() {
      p(L);
    };
  else if (typeof MessageChannel < "u") {
    var $ = new MessageChannel(), re = $.port2;
    $.port1.onmessage = L, W = function() {
      re.postMessage(null);
    };
  } else
    W = function() {
      S(L, 0);
    };
  function j(_) {
    k = _, P || (P = !0, W());
  }
  function G(_, M) {
    R = S(function() {
      _(e.unstable_now());
    }, M);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(_) {
    _.callback = null;
  }, e.unstable_continueExecution = function() {
    w || y || (w = !0, j(E));
  }, e.unstable_forceFrameRate = function(_) {
    0 > _ || 125 < _ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : I = 0 < _ ? Math.floor(1e3 / _) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return d;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(_) {
    switch (d) {
      case 1:
      case 2:
      case 3:
        var M = 3;
        break;
      default:
        M = d;
    }
    var O = d;
    d = M;
    try {
      return _();
    } finally {
      d = O;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(_, M) {
    switch (_) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        _ = 3;
    }
    var O = d;
    d = _;
    try {
      return M();
    } finally {
      d = O;
    }
  }, e.unstable_scheduleCallback = function(_, M, O) {
    var D = e.unstable_now();
    switch (typeof O == "object" && O !== null ? (O = O.delay, O = typeof O == "number" && 0 < O ? D + O : D) : O = D, _) {
      case 1:
        var U = -1;
        break;
      case 2:
        U = 250;
        break;
      case 5:
        U = 1073741823;
        break;
      case 4:
        U = 1e4;
        break;
      default:
        U = 5e3;
    }
    return U = O + U, _ = { id: f++, callback: M, priorityLevel: _, startTime: O, expirationTime: U, sortIndex: -1 }, O > D ? (_.sortIndex = O, t(a, _), n(s) === null && _ === n(a) && (g ? (m(R), R = -1) : g = !0, G(x, O - D))) : (_.sortIndex = U, t(s, _), w || y || (w = !0, j(E))), _;
  }, e.unstable_shouldYield = b, e.unstable_wrapCallback = function(_) {
    var M = d;
    return function() {
      var O = d;
      d = M;
      try {
        return _.apply(this, arguments);
      } finally {
        d = O;
      }
    };
  };
})(Cf);
Sf.exports = Cf;
var Nv = Sf.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Tv = h, Fe = Nv;
function N(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Ef = /* @__PURE__ */ new Set(), Ir = {};
function hn(e, t) {
  Hn(e, t), Hn(e + "Capture", t);
}
function Hn(e, t) {
  for (Ir[e] = t, e = 0; e < t.length; e++)
    Ef.add(t[e]);
}
var St = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ul = Object.prototype.hasOwnProperty, Av = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, pa = {}, ma = {};
function Ov(e) {
  return Ul.call(ma, e) ? !0 : Ul.call(pa, e) ? !1 : Av.test(e) ? ma[e] = !0 : (pa[e] = !0, !1);
}
function Iv(e, t, n, r) {
  if (n !== null && n.type === 0)
    return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Lv(e, t, n, r) {
  if (t === null || typeof t > "u" || Iv(e, t, n, r))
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
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function Ee(e, t, n, r, o, i, l) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = l;
}
var me = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  me[e] = new Ee(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  me[t] = new Ee(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  me[e] = new Ee(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  me[e] = new Ee(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  me[e] = new Ee(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  me[e] = new Ee(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  me[e] = new Ee(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  me[e] = new Ee(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  me[e] = new Ee(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Xu = /[\-:]([a-z])/g;
function Zu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Xu,
    Zu
  );
  me[t] = new Ee(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Xu, Zu);
  me[t] = new Ee(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Xu, Zu);
  me[t] = new Ee(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  me[e] = new Ee(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
me.xlinkHref = new Ee("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  me[e] = new Ee(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Ju(e, t, n, r) {
  var o = me.hasOwnProperty(t) ? me[t] : null;
  (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Lv(t, n, o, r) && (n = null), r || o === null ? Ov(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName, r = o.attributeNamespace, n === null ? e.removeAttribute(t) : (o = o.type, n = o === 3 || o === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Rt = Tv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, go = Symbol.for("react.element"), _n = Symbol.for("react.portal"), Pn = Symbol.for("react.fragment"), qu = Symbol.for("react.strict_mode"), Bl = Symbol.for("react.profiler"), kf = Symbol.for("react.provider"), _f = Symbol.for("react.context"), es = Symbol.for("react.forward_ref"), Wl = Symbol.for("react.suspense"), Vl = Symbol.for("react.suspense_list"), ts = Symbol.for("react.memo"), It = Symbol.for("react.lazy"), Pf = Symbol.for("react.offscreen"), va = Symbol.iterator;
function sr(e) {
  return e === null || typeof e != "object" ? null : (e = va && e[va] || e["@@iterator"], typeof e == "function" ? e : null);
}
var ne = Object.assign, il;
function yr(e) {
  if (il === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      il = t && t[1] || "";
    }
  return `
` + il + e;
}
var ll = !1;
function ul(e, t) {
  if (!e || ll)
    return "";
  ll = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (a) {
          var r = a;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (a) {
          r = a;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (a) {
        r = a;
      }
      e();
    }
  } catch (a) {
    if (a && r && typeof a.stack == "string") {
      for (var o = a.stack.split(`
`), i = r.stack.split(`
`), l = o.length - 1, u = i.length - 1; 1 <= l && 0 <= u && o[l] !== i[u]; )
        u--;
      for (; 1 <= l && 0 <= u; l--, u--)
        if (o[l] !== i[u]) {
          if (l !== 1 || u !== 1)
            do
              if (l--, u--, 0 > u || o[l] !== i[u]) {
                var s = `
` + o[l].replace(" at new ", " at ");
                return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
              }
            while (1 <= l && 0 <= u);
          break;
        }
    }
  } finally {
    ll = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? yr(e) : "";
}
function Dv(e) {
  switch (e.tag) {
    case 5:
      return yr(e.type);
    case 16:
      return yr("Lazy");
    case 13:
      return yr("Suspense");
    case 19:
      return yr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = ul(e.type, !1), e;
    case 11:
      return e = ul(e.type.render, !1), e;
    case 1:
      return e = ul(e.type, !0), e;
    default:
      return "";
  }
}
function Hl(e) {
  if (e == null)
    return null;
  if (typeof e == "function")
    return e.displayName || e.name || null;
  if (typeof e == "string")
    return e;
  switch (e) {
    case Pn:
      return "Fragment";
    case _n:
      return "Portal";
    case Bl:
      return "Profiler";
    case qu:
      return "StrictMode";
    case Wl:
      return "Suspense";
    case Vl:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case _f:
        return (e.displayName || "Context") + ".Consumer";
      case kf:
        return (e._context.displayName || "Context") + ".Provider";
      case es:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case ts:
        return t = e.displayName || null, t !== null ? t : Hl(e.type) || "Memo";
      case It:
        t = e._payload, e = e._init;
        try {
          return Hl(e(t));
        } catch {
        }
    }
  return null;
}
function jv(e) {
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
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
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
      return Hl(t);
    case 8:
      return t === qu ? "StrictMode" : "Mode";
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
        return t;
  }
  return null;
}
function Kt(e) {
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
function Mf(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function bv(e) {
  var t = Mf(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var o = n.get, i = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return o.call(this);
    }, set: function(l) {
      r = "" + l, i.call(this, l);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(l) {
      r = "" + l;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function yo(e) {
  e._valueTracker || (e._valueTracker = bv(e));
}
function Rf(e) {
  if (!e)
    return !1;
  var t = e._valueTracker;
  if (!t)
    return !0;
  var n = t.getValue(), r = "";
  return e && (r = Mf(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function ni(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u")
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Gl(e, t) {
  var n = t.checked;
  return ne({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function ha(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = Kt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Nf(e, t) {
  t = t.checked, t != null && Ju(e, "checked", t, !1);
}
function Kl(e, t) {
  Nf(e, t);
  var n = Kt(t.value), r = t.type;
  if (n != null)
    r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? Ql(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ql(e, t.type, Kt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function ga(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
      return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function Ql(e, t, n) {
  (t !== "number" || ni(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var wr = Array.isArray;
function bn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var o = 0; o < n.length; o++)
      t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++)
      o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Kt(n), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        e[o].selected = !0, r && (e[o].defaultSelected = !0);
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function Yl(e, t) {
  if (t.dangerouslySetInnerHTML != null)
    throw Error(N(91));
  return ne({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function ya(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null)
        throw Error(N(92));
      if (wr(n)) {
        if (1 < n.length)
          throw Error(N(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: Kt(n) };
}
function Tf(e, t) {
  var n = Kt(t.value), r = Kt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function wa(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Af(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Xl(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Af(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var wo, Of = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, o) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, o);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
    e.innerHTML = t;
  else {
    for (wo = wo || document.createElement("div"), wo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = wo.firstChild; e.firstChild; )
      e.removeChild(e.firstChild);
    for (; t.firstChild; )
      e.appendChild(t.firstChild);
  }
});
function Lr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Er = {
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
}, zv = ["Webkit", "ms", "Moz", "O"];
Object.keys(Er).forEach(function(e) {
  zv.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Er[t] = Er[e];
  });
});
function If(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Er.hasOwnProperty(e) && Er[e] ? ("" + t).trim() : t + "px";
}
function Lf(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, o = If(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, o) : e[n] = o;
    }
}
var Fv = ne({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function Zl(e, t) {
  if (t) {
    if (Fv[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(N(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null)
        throw Error(N(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML))
        throw Error(N(61));
    }
    if (t.style != null && typeof t.style != "object")
      throw Error(N(62));
  }
}
function Jl(e, t) {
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
      return !0;
  }
}
var ql = null;
function ns(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var eu = null, zn = null, Fn = null;
function xa(e) {
  if (e = lo(e)) {
    if (typeof eu != "function")
      throw Error(N(280));
    var t = e.stateNode;
    t && (t = bi(t), eu(e.stateNode, e.type, t));
  }
}
function Df(e) {
  zn ? Fn ? Fn.push(e) : Fn = [e] : zn = e;
}
function jf() {
  if (zn) {
    var e = zn, t = Fn;
    if (Fn = zn = null, xa(e), t)
      for (e = 0; e < t.length; e++)
        xa(t[e]);
  }
}
function bf(e, t) {
  return e(t);
}
function zf() {
}
var sl = !1;
function Ff(e, t, n) {
  if (sl)
    return e(t, n);
  sl = !0;
  try {
    return bf(e, t, n);
  } finally {
    sl = !1, (zn !== null || Fn !== null) && (zf(), jf());
  }
}
function Dr(e, t) {
  var n = e.stateNode;
  if (n === null)
    return null;
  var r = bi(n);
  if (r === null)
    return null;
  n = r[t];
  e:
    switch (t) {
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
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
  if (e)
    return null;
  if (n && typeof n != "function")
    throw Error(N(231, t, typeof n));
  return n;
}
var tu = !1;
if (St)
  try {
    var ar = {};
    Object.defineProperty(ar, "passive", { get: function() {
      tu = !0;
    } }), window.addEventListener("test", ar, ar), window.removeEventListener("test", ar, ar);
  } catch {
    tu = !1;
  }
function $v(e, t, n, r, o, i, l, u, s) {
  var a = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, a);
  } catch (f) {
    this.onError(f);
  }
}
var kr = !1, ri = null, oi = !1, nu = null, Uv = { onError: function(e) {
  kr = !0, ri = e;
} };
function Bv(e, t, n, r, o, i, l, u, s) {
  kr = !1, ri = null, $v.apply(Uv, arguments);
}
function Wv(e, t, n, r, o, i, l, u, s) {
  if (Bv.apply(this, arguments), kr) {
    if (kr) {
      var a = ri;
      kr = !1, ri = null;
    } else
      throw Error(N(198));
    oi || (oi = !0, nu = a);
  }
}
function gn(e) {
  var t = e, n = e;
  if (e.alternate)
    for (; t.return; )
      t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function $f(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null)
      return t.dehydrated;
  }
  return null;
}
function Sa(e) {
  if (gn(e) !== e)
    throw Error(N(188));
}
function Vv(e) {
  var t = e.alternate;
  if (!t) {
    if (t = gn(e), t === null)
      throw Error(N(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var o = n.return;
    if (o === null)
      break;
    var i = o.alternate;
    if (i === null) {
      if (r = o.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (o.child === i.child) {
      for (i = o.child; i; ) {
        if (i === n)
          return Sa(o), e;
        if (i === r)
          return Sa(o), t;
        i = i.sibling;
      }
      throw Error(N(188));
    }
    if (n.return !== r.return)
      n = o, r = i;
    else {
      for (var l = !1, u = o.child; u; ) {
        if (u === n) {
          l = !0, n = o, r = i;
          break;
        }
        if (u === r) {
          l = !0, r = o, n = i;
          break;
        }
        u = u.sibling;
      }
      if (!l) {
        for (u = i.child; u; ) {
          if (u === n) {
            l = !0, n = i, r = o;
            break;
          }
          if (u === r) {
            l = !0, r = i, n = o;
            break;
          }
          u = u.sibling;
        }
        if (!l)
          throw Error(N(189));
      }
    }
    if (n.alternate !== r)
      throw Error(N(190));
  }
  if (n.tag !== 3)
    throw Error(N(188));
  return n.stateNode.current === n ? e : t;
}
function Uf(e) {
  return e = Vv(e), e !== null ? Bf(e) : null;
}
function Bf(e) {
  if (e.tag === 5 || e.tag === 6)
    return e;
  for (e = e.child; e !== null; ) {
    var t = Bf(e);
    if (t !== null)
      return t;
    e = e.sibling;
  }
  return null;
}
var Wf = Fe.unstable_scheduleCallback, Ca = Fe.unstable_cancelCallback, Hv = Fe.unstable_shouldYield, Gv = Fe.unstable_requestPaint, ie = Fe.unstable_now, Kv = Fe.unstable_getCurrentPriorityLevel, rs = Fe.unstable_ImmediatePriority, Vf = Fe.unstable_UserBlockingPriority, ii = Fe.unstable_NormalPriority, Qv = Fe.unstable_LowPriority, Hf = Fe.unstable_IdlePriority, Ii = null, ft = null;
function Yv(e) {
  if (ft && typeof ft.onCommitFiberRoot == "function")
    try {
      ft.onCommitFiberRoot(Ii, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
}
var tt = Math.clz32 ? Math.clz32 : Jv, Xv = Math.log, Zv = Math.LN2;
function Jv(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Xv(e) / Zv | 0) | 0;
}
var xo = 64, So = 4194304;
function xr(e) {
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
function li(e, t) {
  var n = e.pendingLanes;
  if (n === 0)
    return 0;
  var r = 0, o = e.suspendedLanes, i = e.pingedLanes, l = n & 268435455;
  if (l !== 0) {
    var u = l & ~o;
    u !== 0 ? r = xr(u) : (i &= l, i !== 0 && (r = xr(i)));
  } else
    l = n & ~o, l !== 0 ? r = xr(l) : i !== 0 && (r = xr(i));
  if (r === 0)
    return 0;
  if (t !== 0 && t !== r && !(t & o) && (o = r & -r, i = t & -t, o >= i || o === 16 && (i & 4194240) !== 0))
    return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0)
    for (e = e.entanglements, t &= r; 0 < t; )
      n = 31 - tt(t), o = 1 << n, r |= e[n], t &= ~o;
  return r;
}
function qv(e, t) {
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
function eh(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
    var l = 31 - tt(i), u = 1 << l, s = o[l];
    s === -1 ? (!(u & n) || u & r) && (o[l] = qv(u, t)) : s <= t && (e.expiredLanes |= u), i &= ~u;
  }
}
function ru(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Gf() {
  var e = xo;
  return xo <<= 1, !(xo & 4194240) && (xo = 64), e;
}
function al(e) {
  for (var t = [], n = 0; 31 > n; n++)
    t.push(e);
  return t;
}
function oo(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - tt(t), e[t] = n;
}
function th(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var o = 31 - tt(n), i = 1 << o;
    t[o] = 0, r[o] = -1, e[o] = -1, n &= ~i;
  }
}
function os(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - tt(n), o = 1 << r;
    o & t | e[r] & t && (e[r] |= t), n &= ~o;
  }
}
var H = 0;
function Kf(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Qf, is, Yf, Xf, Zf, ou = !1, Co = [], Ft = null, $t = null, Ut = null, jr = /* @__PURE__ */ new Map(), br = /* @__PURE__ */ new Map(), Dt = [], nh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Ea(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Ft = null;
      break;
    case "dragenter":
    case "dragleave":
      $t = null;
      break;
    case "mouseover":
    case "mouseout":
      Ut = null;
      break;
    case "pointerover":
    case "pointerout":
      jr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      br.delete(t.pointerId);
  }
}
function cr(e, t, n, r, o, i) {
  return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [o] }, t !== null && (t = lo(t), t !== null && is(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
}
function rh(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return Ft = cr(Ft, e, t, n, r, o), !0;
    case "dragenter":
      return $t = cr($t, e, t, n, r, o), !0;
    case "mouseover":
      return Ut = cr(Ut, e, t, n, r, o), !0;
    case "pointerover":
      var i = o.pointerId;
      return jr.set(i, cr(jr.get(i) || null, e, t, n, r, o)), !0;
    case "gotpointercapture":
      return i = o.pointerId, br.set(i, cr(br.get(i) || null, e, t, n, r, o)), !0;
  }
  return !1;
}
function Jf(e) {
  var t = rn(e.target);
  if (t !== null) {
    var n = gn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = $f(n), t !== null) {
          e.blockedOn = t, Zf(e.priority, function() {
            Yf(n);
          });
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
function Wo(e) {
  if (e.blockedOn !== null)
    return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = iu(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ql = r, n.target.dispatchEvent(r), ql = null;
    } else
      return t = lo(n), t !== null && is(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function ka(e, t, n) {
  Wo(e) && n.delete(t);
}
function oh() {
  ou = !1, Ft !== null && Wo(Ft) && (Ft = null), $t !== null && Wo($t) && ($t = null), Ut !== null && Wo(Ut) && (Ut = null), jr.forEach(ka), br.forEach(ka);
}
function fr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, ou || (ou = !0, Fe.unstable_scheduleCallback(Fe.unstable_NormalPriority, oh)));
}
function zr(e) {
  function t(o) {
    return fr(o, e);
  }
  if (0 < Co.length) {
    fr(Co[0], e);
    for (var n = 1; n < Co.length; n++) {
      var r = Co[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Ft !== null && fr(Ft, e), $t !== null && fr($t, e), Ut !== null && fr(Ut, e), jr.forEach(t), br.forEach(t), n = 0; n < Dt.length; n++)
    r = Dt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Dt.length && (n = Dt[0], n.blockedOn === null); )
    Jf(n), n.blockedOn === null && Dt.shift();
}
var $n = Rt.ReactCurrentBatchConfig, ui = !0;
function ih(e, t, n, r) {
  var o = H, i = $n.transition;
  $n.transition = null;
  try {
    H = 1, ls(e, t, n, r);
  } finally {
    H = o, $n.transition = i;
  }
}
function lh(e, t, n, r) {
  var o = H, i = $n.transition;
  $n.transition = null;
  try {
    H = 4, ls(e, t, n, r);
  } finally {
    H = o, $n.transition = i;
  }
}
function ls(e, t, n, r) {
  if (ui) {
    var o = iu(e, t, n, r);
    if (o === null)
      wl(e, t, r, si, n), Ea(e, r);
    else if (rh(o, e, t, n, r))
      r.stopPropagation();
    else if (Ea(e, r), t & 4 && -1 < nh.indexOf(e)) {
      for (; o !== null; ) {
        var i = lo(o);
        if (i !== null && Qf(i), i = iu(e, t, n, r), i === null && wl(e, t, r, si, n), i === o)
          break;
        o = i;
      }
      o !== null && r.stopPropagation();
    } else
      wl(e, t, r, null, n);
  }
}
var si = null;
function iu(e, t, n, r) {
  if (si = null, e = ns(r), e = rn(e), e !== null)
    if (t = gn(e), t === null)
      e = null;
    else if (n = t.tag, n === 13) {
      if (e = $f(t), e !== null)
        return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else
      t !== e && (e = null);
  return si = e, null;
}
function qf(e) {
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
      switch (Kv()) {
        case rs:
          return 1;
        case Vf:
          return 4;
        case ii:
        case Qv:
          return 16;
        case Hf:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var bt = null, us = null, Vo = null;
function ed() {
  if (Vo)
    return Vo;
  var e, t = us, n = t.length, r, o = "value" in bt ? bt.value : bt.textContent, i = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++)
    ;
  var l = n - e;
  for (r = 1; r <= l && t[n - r] === o[i - r]; r++)
    ;
  return Vo = o.slice(e, 1 < r ? 1 - r : void 0);
}
function Ho(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function Eo() {
  return !0;
}
function _a() {
  return !1;
}
function Ue(e) {
  function t(n, r, o, i, l) {
    this._reactName = n, this._targetInst = o, this.type = r, this.nativeEvent = i, this.target = l, this.currentTarget = null;
    for (var u in e)
      e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(i) : i[u]);
    return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Eo : _a, this.isPropagationStopped = _a, this;
  }
  return ne(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Eo);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Eo);
  }, persist: function() {
  }, isPersistent: Eo }), t;
}
var er = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, ss = Ue(er), io = ne({}, er, { view: 0, detail: 0 }), uh = Ue(io), cl, fl, dr, Li = ne({}, io, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: as, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== dr && (dr && e.type === "mousemove" ? (cl = e.screenX - dr.screenX, fl = e.screenY - dr.screenY) : fl = cl = 0, dr = e), cl);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : fl;
} }), Pa = Ue(Li), sh = ne({}, Li, { dataTransfer: 0 }), ah = Ue(sh), ch = ne({}, io, { relatedTarget: 0 }), dl = Ue(ch), fh = ne({}, er, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), dh = Ue(fh), ph = ne({}, er, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), mh = Ue(ph), vh = ne({}, er, { data: 0 }), Ma = Ue(vh), hh = {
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
}, gh = {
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
}, yh = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function wh(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = yh[e]) ? !!t[e] : !1;
}
function as() {
  return wh;
}
var xh = ne({}, io, { key: function(e) {
  if (e.key) {
    var t = hh[e.key] || e.key;
    if (t !== "Unidentified")
      return t;
  }
  return e.type === "keypress" ? (e = Ho(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? gh[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: as, charCode: function(e) {
  return e.type === "keypress" ? Ho(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Ho(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Sh = Ue(xh), Ch = ne({}, Li, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ra = Ue(Ch), Eh = ne({}, io, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: as }), kh = Ue(Eh), _h = ne({}, er, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Ph = Ue(_h), Mh = ne({}, Li, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Rh = Ue(Mh), Nh = [9, 13, 27, 32], cs = St && "CompositionEvent" in window, _r = null;
St && "documentMode" in document && (_r = document.documentMode);
var Th = St && "TextEvent" in window && !_r, td = St && (!cs || _r && 8 < _r && 11 >= _r), Na = String.fromCharCode(32), Ta = !1;
function nd(e, t) {
  switch (e) {
    case "keyup":
      return Nh.indexOf(t.keyCode) !== -1;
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
function rd(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Mn = !1;
function Ah(e, t) {
  switch (e) {
    case "compositionend":
      return rd(t);
    case "keypress":
      return t.which !== 32 ? null : (Ta = !0, Na);
    case "textInput":
      return e = t.data, e === Na && Ta ? null : e;
    default:
      return null;
  }
}
function Oh(e, t) {
  if (Mn)
    return e === "compositionend" || !cs && nd(e, t) ? (e = ed(), Vo = us = bt = null, Mn = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length)
          return t.char;
        if (t.which)
          return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return td && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Ih = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Aa(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Ih[e.type] : t === "textarea";
}
function od(e, t, n, r) {
  Df(r), t = ai(t, "onChange"), 0 < t.length && (n = new ss("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Pr = null, Fr = null;
function Lh(e) {
  vd(e, 0);
}
function Di(e) {
  var t = Tn(e);
  if (Rf(t))
    return e;
}
function Dh(e, t) {
  if (e === "change")
    return t;
}
var id = !1;
if (St) {
  var pl;
  if (St) {
    var ml = "oninput" in document;
    if (!ml) {
      var Oa = document.createElement("div");
      Oa.setAttribute("oninput", "return;"), ml = typeof Oa.oninput == "function";
    }
    pl = ml;
  } else
    pl = !1;
  id = pl && (!document.documentMode || 9 < document.documentMode);
}
function Ia() {
  Pr && (Pr.detachEvent("onpropertychange", ld), Fr = Pr = null);
}
function ld(e) {
  if (e.propertyName === "value" && Di(Fr)) {
    var t = [];
    od(t, Fr, e, ns(e)), Ff(Lh, t);
  }
}
function jh(e, t, n) {
  e === "focusin" ? (Ia(), Pr = t, Fr = n, Pr.attachEvent("onpropertychange", ld)) : e === "focusout" && Ia();
}
function bh(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Di(Fr);
}
function zh(e, t) {
  if (e === "click")
    return Di(t);
}
function Fh(e, t) {
  if (e === "input" || e === "change")
    return Di(t);
}
function $h(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var rt = typeof Object.is == "function" ? Object.is : $h;
function $r(e, t) {
  if (rt(e, t))
    return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length)
    return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!Ul.call(t, o) || !rt(e[o], t[o]))
      return !1;
  }
  return !0;
}
function La(e) {
  for (; e && e.firstChild; )
    e = e.firstChild;
  return e;
}
function Da(e, t) {
  var n = La(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t)
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = La(n);
  }
}
function ud(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ud(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function sd() {
  for (var e = window, t = ni(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n)
      e = t.contentWindow;
    else
      break;
    t = ni(e.document);
  }
  return t;
}
function fs(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Uh(e) {
  var t = sd(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && ud(n.ownerDocument.documentElement, n)) {
    if (r !== null && fs(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n)
        n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var o = n.textContent.length, i = Math.min(r.start, o);
        r = r.end === void 0 ? i : Math.min(r.end, o), !e.extend && i > r && (o = r, r = i, i = o), o = Da(n, i);
        var l = Da(
          n,
          r
        );
        o && l && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== l.node || e.focusOffset !== l.offset) && (t = t.createRange(), t.setStart(o.node, o.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(l.node, l.offset)) : (t.setEnd(l.node, l.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; )
      e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var Bh = St && "documentMode" in document && 11 >= document.documentMode, Rn = null, lu = null, Mr = null, uu = !1;
function ja(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  uu || Rn == null || Rn !== ni(r) || (r = Rn, "selectionStart" in r && fs(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Mr && $r(Mr, r) || (Mr = r, r = ai(lu, "onSelect"), 0 < r.length && (t = new ss("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Rn)));
}
function ko(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Nn = { animationend: ko("Animation", "AnimationEnd"), animationiteration: ko("Animation", "AnimationIteration"), animationstart: ko("Animation", "AnimationStart"), transitionend: ko("Transition", "TransitionEnd") }, vl = {}, ad = {};
St && (ad = document.createElement("div").style, "AnimationEvent" in window || (delete Nn.animationend.animation, delete Nn.animationiteration.animation, delete Nn.animationstart.animation), "TransitionEvent" in window || delete Nn.transitionend.transition);
function ji(e) {
  if (vl[e])
    return vl[e];
  if (!Nn[e])
    return e;
  var t = Nn[e], n;
  for (n in t)
    if (t.hasOwnProperty(n) && n in ad)
      return vl[e] = t[n];
  return e;
}
var cd = ji("animationend"), fd = ji("animationiteration"), dd = ji("animationstart"), pd = ji("transitionend"), md = /* @__PURE__ */ new Map(), ba = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Jt(e, t) {
  md.set(e, t), hn(t, [e]);
}
for (var hl = 0; hl < ba.length; hl++) {
  var gl = ba[hl], Wh = gl.toLowerCase(), Vh = gl[0].toUpperCase() + gl.slice(1);
  Jt(Wh, "on" + Vh);
}
Jt(cd, "onAnimationEnd");
Jt(fd, "onAnimationIteration");
Jt(dd, "onAnimationStart");
Jt("dblclick", "onDoubleClick");
Jt("focusin", "onFocus");
Jt("focusout", "onBlur");
Jt(pd, "onTransitionEnd");
Hn("onMouseEnter", ["mouseout", "mouseover"]);
Hn("onMouseLeave", ["mouseout", "mouseover"]);
Hn("onPointerEnter", ["pointerout", "pointerover"]);
Hn("onPointerLeave", ["pointerout", "pointerover"]);
hn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
hn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
hn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
hn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
hn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
hn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Sr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Hh = new Set("cancel close invalid load scroll toggle".split(" ").concat(Sr));
function za(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Wv(r, t, void 0, e), e.currentTarget = null;
}
function vd(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], o = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (t)
        for (var l = r.length - 1; 0 <= l; l--) {
          var u = r[l], s = u.instance, a = u.currentTarget;
          if (u = u.listener, s !== i && o.isPropagationStopped())
            break e;
          za(o, u, a), i = s;
        }
      else
        for (l = 0; l < r.length; l++) {
          if (u = r[l], s = u.instance, a = u.currentTarget, u = u.listener, s !== i && o.isPropagationStopped())
            break e;
          za(o, u, a), i = s;
        }
    }
  }
  if (oi)
    throw e = nu, oi = !1, nu = null, e;
}
function X(e, t) {
  var n = t[du];
  n === void 0 && (n = t[du] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (hd(t, e, 2, !1), n.add(r));
}
function yl(e, t, n) {
  var r = 0;
  t && (r |= 4), hd(n, e, r, t);
}
var _o = "_reactListening" + Math.random().toString(36).slice(2);
function Ur(e) {
  if (!e[_o]) {
    e[_o] = !0, Ef.forEach(function(n) {
      n !== "selectionchange" && (Hh.has(n) || yl(n, !1, e), yl(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[_o] || (t[_o] = !0, yl("selectionchange", !1, t));
  }
}
function hd(e, t, n, r) {
  switch (qf(t)) {
    case 1:
      var o = ih;
      break;
    case 4:
      o = lh;
      break;
    default:
      o = ls;
  }
  n = o.bind(null, t, n, e), o = void 0, !tu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), r ? o !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: o }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, { passive: o }) : e.addEventListener(t, n, !1);
}
function wl(e, t, n, r, o) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e:
      for (; ; ) {
        if (r === null)
          return;
        var l = r.tag;
        if (l === 3 || l === 4) {
          var u = r.stateNode.containerInfo;
          if (u === o || u.nodeType === 8 && u.parentNode === o)
            break;
          if (l === 4)
            for (l = r.return; l !== null; ) {
              var s = l.tag;
              if ((s === 3 || s === 4) && (s = l.stateNode.containerInfo, s === o || s.nodeType === 8 && s.parentNode === o))
                return;
              l = l.return;
            }
          for (; u !== null; ) {
            if (l = rn(u), l === null)
              return;
            if (s = l.tag, s === 5 || s === 6) {
              r = i = l;
              continue e;
            }
            u = u.parentNode;
          }
        }
        r = r.return;
      }
  Ff(function() {
    var a = i, f = ns(n), c = [];
    e: {
      var d = md.get(e);
      if (d !== void 0) {
        var y = ss, w = e;
        switch (e) {
          case "keypress":
            if (Ho(n) === 0)
              break e;
          case "keydown":
          case "keyup":
            y = Sh;
            break;
          case "focusin":
            w = "focus", y = dl;
            break;
          case "focusout":
            w = "blur", y = dl;
            break;
          case "beforeblur":
          case "afterblur":
            y = dl;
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
            y = Pa;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = ah;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = kh;
            break;
          case cd:
          case fd:
          case dd:
            y = dh;
            break;
          case pd:
            y = Ph;
            break;
          case "scroll":
            y = uh;
            break;
          case "wheel":
            y = Rh;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = mh;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = Ra;
        }
        var g = (t & 4) !== 0, S = !g && e === "scroll", m = g ? d !== null ? d + "Capture" : null : d;
        g = [];
        for (var p = a, v; p !== null; ) {
          v = p;
          var x = v.stateNode;
          if (v.tag === 5 && x !== null && (v = x, m !== null && (x = Dr(p, m), x != null && g.push(Br(p, x, v)))), S)
            break;
          p = p.return;
        }
        0 < g.length && (d = new y(d, w, null, n, f), c.push({ event: d, listeners: g }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (d = e === "mouseover" || e === "pointerover", y = e === "mouseout" || e === "pointerout", d && n !== ql && (w = n.relatedTarget || n.fromElement) && (rn(w) || w[Ct]))
          break e;
        if ((y || d) && (d = f.window === f ? f : (d = f.ownerDocument) ? d.defaultView || d.parentWindow : window, y ? (w = n.relatedTarget || n.toElement, y = a, w = w ? rn(w) : null, w !== null && (S = gn(w), w !== S || w.tag !== 5 && w.tag !== 6) && (w = null)) : (y = null, w = a), y !== w)) {
          if (g = Pa, x = "onMouseLeave", m = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (g = Ra, x = "onPointerLeave", m = "onPointerEnter", p = "pointer"), S = y == null ? d : Tn(y), v = w == null ? d : Tn(w), d = new g(x, p + "leave", y, n, f), d.target = S, d.relatedTarget = v, x = null, rn(f) === a && (g = new g(m, p + "enter", w, n, f), g.target = v, g.relatedTarget = S, x = g), S = x, y && w)
            t: {
              for (g = y, m = w, p = 0, v = g; v; v = Sn(v))
                p++;
              for (v = 0, x = m; x; x = Sn(x))
                v++;
              for (; 0 < p - v; )
                g = Sn(g), p--;
              for (; 0 < v - p; )
                m = Sn(m), v--;
              for (; p--; ) {
                if (g === m || m !== null && g === m.alternate)
                  break t;
                g = Sn(g), m = Sn(m);
              }
              g = null;
            }
          else
            g = null;
          y !== null && Fa(c, d, y, g, !1), w !== null && S !== null && Fa(c, S, w, g, !0);
        }
      }
      e: {
        if (d = a ? Tn(a) : window, y = d.nodeName && d.nodeName.toLowerCase(), y === "select" || y === "input" && d.type === "file")
          var E = Dh;
        else if (Aa(d))
          if (id)
            E = Fh;
          else {
            E = bh;
            var P = jh;
          }
        else
          (y = d.nodeName) && y.toLowerCase() === "input" && (d.type === "checkbox" || d.type === "radio") && (E = zh);
        if (E && (E = E(e, a))) {
          od(c, E, n, f);
          break e;
        }
        P && P(e, d, a), e === "focusout" && (P = d._wrapperState) && P.controlled && d.type === "number" && Ql(d, "number", d.value);
      }
      switch (P = a ? Tn(a) : window, e) {
        case "focusin":
          (Aa(P) || P.contentEditable === "true") && (Rn = P, lu = a, Mr = null);
          break;
        case "focusout":
          Mr = lu = Rn = null;
          break;
        case "mousedown":
          uu = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          uu = !1, ja(c, n, f);
          break;
        case "selectionchange":
          if (Bh)
            break;
        case "keydown":
        case "keyup":
          ja(c, n, f);
      }
      var k;
      if (cs)
        e: {
          switch (e) {
            case "compositionstart":
              var R = "onCompositionStart";
              break e;
            case "compositionend":
              R = "onCompositionEnd";
              break e;
            case "compositionupdate":
              R = "onCompositionUpdate";
              break e;
          }
          R = void 0;
        }
      else
        Mn ? nd(e, n) && (R = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (R = "onCompositionStart");
      R && (td && n.locale !== "ko" && (Mn || R !== "onCompositionStart" ? R === "onCompositionEnd" && Mn && (k = ed()) : (bt = f, us = "value" in bt ? bt.value : bt.textContent, Mn = !0)), P = ai(a, R), 0 < P.length && (R = new Ma(R, e, null, n, f), c.push({ event: R, listeners: P }), k ? R.data = k : (k = rd(n), k !== null && (R.data = k)))), (k = Th ? Ah(e, n) : Oh(e, n)) && (a = ai(a, "onBeforeInput"), 0 < a.length && (f = new Ma("onBeforeInput", "beforeinput", null, n, f), c.push({ event: f, listeners: a }), f.data = k));
    }
    vd(c, t);
  });
}
function Br(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function ai(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var o = e, i = o.stateNode;
    o.tag === 5 && i !== null && (o = i, i = Dr(e, n), i != null && r.unshift(Br(e, i, o)), i = Dr(e, t), i != null && r.push(Br(e, i, o))), e = e.return;
  }
  return r;
}
function Sn(e) {
  if (e === null)
    return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Fa(e, t, n, r, o) {
  for (var i = t._reactName, l = []; n !== null && n !== r; ) {
    var u = n, s = u.alternate, a = u.stateNode;
    if (s !== null && s === r)
      break;
    u.tag === 5 && a !== null && (u = a, o ? (s = Dr(n, i), s != null && l.unshift(Br(n, s, u))) : o || (s = Dr(n, i), s != null && l.push(Br(n, s, u)))), n = n.return;
  }
  l.length !== 0 && e.push({ event: t, listeners: l });
}
var Gh = /\r\n?/g, Kh = /\u0000|\uFFFD/g;
function $a(e) {
  return (typeof e == "string" ? e : "" + e).replace(Gh, `
`).replace(Kh, "");
}
function Po(e, t, n) {
  if (t = $a(t), $a(e) !== t && n)
    throw Error(N(425));
}
function ci() {
}
var su = null, au = null;
function cu(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var fu = typeof setTimeout == "function" ? setTimeout : void 0, Qh = typeof clearTimeout == "function" ? clearTimeout : void 0, Ua = typeof Promise == "function" ? Promise : void 0, Yh = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ua < "u" ? function(e) {
  return Ua.resolve(null).then(e).catch(Xh);
} : fu;
function Xh(e) {
  setTimeout(function() {
    throw e;
  });
}
function xl(e, t) {
  var n = t, r = 0;
  do {
    var o = n.nextSibling;
    if (e.removeChild(n), o && o.nodeType === 8)
      if (n = o.data, n === "/$") {
        if (r === 0) {
          e.removeChild(o), zr(t);
          return;
        }
        r--;
      } else
        n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = o;
  } while (n);
  zr(t);
}
function Bt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3)
      break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?")
        break;
      if (t === "/$")
        return null;
    }
  }
  return e;
}
function Ba(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0)
          return e;
        t--;
      } else
        n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var tr = Math.random().toString(36).slice(2), st = "__reactFiber$" + tr, Wr = "__reactProps$" + tr, Ct = "__reactContainer$" + tr, du = "__reactEvents$" + tr, Zh = "__reactListeners$" + tr, Jh = "__reactHandles$" + tr;
function rn(e) {
  var t = e[st];
  if (t)
    return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Ct] || n[st]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
        for (e = Ba(e); e !== null; ) {
          if (n = e[st])
            return n;
          e = Ba(e);
        }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function lo(e) {
  return e = e[st] || e[Ct], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Tn(e) {
  if (e.tag === 5 || e.tag === 6)
    return e.stateNode;
  throw Error(N(33));
}
function bi(e) {
  return e[Wr] || null;
}
var pu = [], An = -1;
function qt(e) {
  return { current: e };
}
function Z(e) {
  0 > An || (e.current = pu[An], pu[An] = null, An--);
}
function Q(e, t) {
  An++, pu[An] = e.current, e.current = t;
}
var Qt = {}, ye = qt(Qt), Ne = qt(!1), cn = Qt;
function Gn(e, t) {
  var n = e.type.contextTypes;
  if (!n)
    return Qt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var o = {}, i;
  for (i in n)
    o[i] = t[i];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = o), o;
}
function Te(e) {
  return e = e.childContextTypes, e != null;
}
function fi() {
  Z(Ne), Z(ye);
}
function Wa(e, t, n) {
  if (ye.current !== Qt)
    throw Error(N(168));
  Q(ye, t), Q(Ne, n);
}
function gd(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function")
    return n;
  r = r.getChildContext();
  for (var o in r)
    if (!(o in t))
      throw Error(N(108, jv(e) || "Unknown", o));
  return ne({}, n, r);
}
function di(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Qt, cn = ye.current, Q(ye, e), Q(Ne, Ne.current), !0;
}
function Va(e, t, n) {
  var r = e.stateNode;
  if (!r)
    throw Error(N(169));
  n ? (e = gd(e, t, cn), r.__reactInternalMemoizedMergedChildContext = e, Z(Ne), Z(ye), Q(ye, e)) : Z(Ne), Q(Ne, n);
}
var gt = null, zi = !1, Sl = !1;
function yd(e) {
  gt === null ? gt = [e] : gt.push(e);
}
function qh(e) {
  zi = !0, yd(e);
}
function en() {
  if (!Sl && gt !== null) {
    Sl = !0;
    var e = 0, t = H;
    try {
      var n = gt;
      for (H = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      gt = null, zi = !1;
    } catch (o) {
      throw gt !== null && (gt = gt.slice(e + 1)), Wf(rs, en), o;
    } finally {
      H = t, Sl = !1;
    }
  }
  return null;
}
var On = [], In = 0, pi = null, mi = 0, We = [], Ve = 0, fn = null, yt = 1, wt = "";
function tn(e, t) {
  On[In++] = mi, On[In++] = pi, pi = e, mi = t;
}
function wd(e, t, n) {
  We[Ve++] = yt, We[Ve++] = wt, We[Ve++] = fn, fn = e;
  var r = yt;
  e = wt;
  var o = 32 - tt(r) - 1;
  r &= ~(1 << o), n += 1;
  var i = 32 - tt(t) + o;
  if (30 < i) {
    var l = o - o % 5;
    i = (r & (1 << l) - 1).toString(32), r >>= l, o -= l, yt = 1 << 32 - tt(t) + o | n << o | r, wt = i + e;
  } else
    yt = 1 << i | n << o | r, wt = e;
}
function ds(e) {
  e.return !== null && (tn(e, 1), wd(e, 1, 0));
}
function ps(e) {
  for (; e === pi; )
    pi = On[--In], On[In] = null, mi = On[--In], On[In] = null;
  for (; e === fn; )
    fn = We[--Ve], We[Ve] = null, wt = We[--Ve], We[Ve] = null, yt = We[--Ve], We[Ve] = null;
}
var be = null, je = null, q = !1, et = null;
function xd(e, t) {
  var n = He(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Ha(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, be = e, je = Bt(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, be = e, je = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = fn !== null ? { id: yt, overflow: wt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = He(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, be = e, je = null, !0) : !1;
    default:
      return !1;
  }
}
function mu(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function vu(e) {
  if (q) {
    var t = je;
    if (t) {
      var n = t;
      if (!Ha(e, t)) {
        if (mu(e))
          throw Error(N(418));
        t = Bt(n.nextSibling);
        var r = be;
        t && Ha(e, t) ? xd(r, n) : (e.flags = e.flags & -4097 | 2, q = !1, be = e);
      }
    } else {
      if (mu(e))
        throw Error(N(418));
      e.flags = e.flags & -4097 | 2, q = !1, be = e;
    }
  }
}
function Ga(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  be = e;
}
function Mo(e) {
  if (e !== be)
    return !1;
  if (!q)
    return Ga(e), q = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !cu(e.type, e.memoizedProps)), t && (t = je)) {
    if (mu(e))
      throw Sd(), Error(N(418));
    for (; t; )
      xd(e, t), t = Bt(t.nextSibling);
  }
  if (Ga(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e)
      throw Error(N(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              je = Bt(e.nextSibling);
              break e;
            }
            t--;
          } else
            n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      je = null;
    }
  } else
    je = be ? Bt(e.stateNode.nextSibling) : null;
  return !0;
}
function Sd() {
  for (var e = je; e; )
    e = Bt(e.nextSibling);
}
function Kn() {
  je = be = null, q = !1;
}
function ms(e) {
  et === null ? et = [e] : et.push(e);
}
var eg = Rt.ReactCurrentBatchConfig;
function pr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1)
          throw Error(N(309));
        var r = n.stateNode;
      }
      if (!r)
        throw Error(N(147, e));
      var o = r, i = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(l) {
        var u = o.refs;
        l === null ? delete u[i] : u[i] = l;
      }, t._stringRef = i, t);
    }
    if (typeof e != "string")
      throw Error(N(284));
    if (!n._owner)
      throw Error(N(290, e));
  }
  return e;
}
function Ro(e, t) {
  throw e = Object.prototype.toString.call(t), Error(N(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function Ka(e) {
  var t = e._init;
  return t(e._payload);
}
function Cd(e) {
  function t(m, p) {
    if (e) {
      var v = m.deletions;
      v === null ? (m.deletions = [p], m.flags |= 16) : v.push(p);
    }
  }
  function n(m, p) {
    if (!e)
      return null;
    for (; p !== null; )
      t(m, p), p = p.sibling;
    return null;
  }
  function r(m, p) {
    for (m = /* @__PURE__ */ new Map(); p !== null; )
      p.key !== null ? m.set(p.key, p) : m.set(p.index, p), p = p.sibling;
    return m;
  }
  function o(m, p) {
    return m = Gt(m, p), m.index = 0, m.sibling = null, m;
  }
  function i(m, p, v) {
    return m.index = v, e ? (v = m.alternate, v !== null ? (v = v.index, v < p ? (m.flags |= 2, p) : v) : (m.flags |= 2, p)) : (m.flags |= 1048576, p);
  }
  function l(m) {
    return e && m.alternate === null && (m.flags |= 2), m;
  }
  function u(m, p, v, x) {
    return p === null || p.tag !== 6 ? (p = Rl(v, m.mode, x), p.return = m, p) : (p = o(p, v), p.return = m, p);
  }
  function s(m, p, v, x) {
    var E = v.type;
    return E === Pn ? f(m, p, v.props.children, x, v.key) : p !== null && (p.elementType === E || typeof E == "object" && E !== null && E.$$typeof === It && Ka(E) === p.type) ? (x = o(p, v.props), x.ref = pr(m, p, v), x.return = m, x) : (x = Jo(v.type, v.key, v.props, null, m.mode, x), x.ref = pr(m, p, v), x.return = m, x);
  }
  function a(m, p, v, x) {
    return p === null || p.tag !== 4 || p.stateNode.containerInfo !== v.containerInfo || p.stateNode.implementation !== v.implementation ? (p = Nl(v, m.mode, x), p.return = m, p) : (p = o(p, v.children || []), p.return = m, p);
  }
  function f(m, p, v, x, E) {
    return p === null || p.tag !== 7 ? (p = an(v, m.mode, x, E), p.return = m, p) : (p = o(p, v), p.return = m, p);
  }
  function c(m, p, v) {
    if (typeof p == "string" && p !== "" || typeof p == "number")
      return p = Rl("" + p, m.mode, v), p.return = m, p;
    if (typeof p == "object" && p !== null) {
      switch (p.$$typeof) {
        case go:
          return v = Jo(p.type, p.key, p.props, null, m.mode, v), v.ref = pr(m, null, p), v.return = m, v;
        case _n:
          return p = Nl(p, m.mode, v), p.return = m, p;
        case It:
          var x = p._init;
          return c(m, x(p._payload), v);
      }
      if (wr(p) || sr(p))
        return p = an(p, m.mode, v, null), p.return = m, p;
      Ro(m, p);
    }
    return null;
  }
  function d(m, p, v, x) {
    var E = p !== null ? p.key : null;
    if (typeof v == "string" && v !== "" || typeof v == "number")
      return E !== null ? null : u(m, p, "" + v, x);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case go:
          return v.key === E ? s(m, p, v, x) : null;
        case _n:
          return v.key === E ? a(m, p, v, x) : null;
        case It:
          return E = v._init, d(
            m,
            p,
            E(v._payload),
            x
          );
      }
      if (wr(v) || sr(v))
        return E !== null ? null : f(m, p, v, x, null);
      Ro(m, v);
    }
    return null;
  }
  function y(m, p, v, x, E) {
    if (typeof x == "string" && x !== "" || typeof x == "number")
      return m = m.get(v) || null, u(p, m, "" + x, E);
    if (typeof x == "object" && x !== null) {
      switch (x.$$typeof) {
        case go:
          return m = m.get(x.key === null ? v : x.key) || null, s(p, m, x, E);
        case _n:
          return m = m.get(x.key === null ? v : x.key) || null, a(p, m, x, E);
        case It:
          var P = x._init;
          return y(m, p, v, P(x._payload), E);
      }
      if (wr(x) || sr(x))
        return m = m.get(v) || null, f(p, m, x, E, null);
      Ro(p, x);
    }
    return null;
  }
  function w(m, p, v, x) {
    for (var E = null, P = null, k = p, R = p = 0, I = null; k !== null && R < v.length; R++) {
      k.index > R ? (I = k, k = null) : I = k.sibling;
      var T = d(m, k, v[R], x);
      if (T === null) {
        k === null && (k = I);
        break;
      }
      e && k && T.alternate === null && t(m, k), p = i(T, p, R), P === null ? E = T : P.sibling = T, P = T, k = I;
    }
    if (R === v.length)
      return n(m, k), q && tn(m, R), E;
    if (k === null) {
      for (; R < v.length; R++)
        k = c(m, v[R], x), k !== null && (p = i(k, p, R), P === null ? E = k : P.sibling = k, P = k);
      return q && tn(m, R), E;
    }
    for (k = r(m, k); R < v.length; R++)
      I = y(k, m, R, v[R], x), I !== null && (e && I.alternate !== null && k.delete(I.key === null ? R : I.key), p = i(I, p, R), P === null ? E = I : P.sibling = I, P = I);
    return e && k.forEach(function(b) {
      return t(m, b);
    }), q && tn(m, R), E;
  }
  function g(m, p, v, x) {
    var E = sr(v);
    if (typeof E != "function")
      throw Error(N(150));
    if (v = E.call(v), v == null)
      throw Error(N(151));
    for (var P = E = null, k = p, R = p = 0, I = null, T = v.next(); k !== null && !T.done; R++, T = v.next()) {
      k.index > R ? (I = k, k = null) : I = k.sibling;
      var b = d(m, k, T.value, x);
      if (b === null) {
        k === null && (k = I);
        break;
      }
      e && k && b.alternate === null && t(m, k), p = i(b, p, R), P === null ? E = b : P.sibling = b, P = b, k = I;
    }
    if (T.done)
      return n(
        m,
        k
      ), q && tn(m, R), E;
    if (k === null) {
      for (; !T.done; R++, T = v.next())
        T = c(m, T.value, x), T !== null && (p = i(T, p, R), P === null ? E = T : P.sibling = T, P = T);
      return q && tn(m, R), E;
    }
    for (k = r(m, k); !T.done; R++, T = v.next())
      T = y(k, m, R, T.value, x), T !== null && (e && T.alternate !== null && k.delete(T.key === null ? R : T.key), p = i(T, p, R), P === null ? E = T : P.sibling = T, P = T);
    return e && k.forEach(function(L) {
      return t(m, L);
    }), q && tn(m, R), E;
  }
  function S(m, p, v, x) {
    if (typeof v == "object" && v !== null && v.type === Pn && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case go:
          e: {
            for (var E = v.key, P = p; P !== null; ) {
              if (P.key === E) {
                if (E = v.type, E === Pn) {
                  if (P.tag === 7) {
                    n(m, P.sibling), p = o(P, v.props.children), p.return = m, m = p;
                    break e;
                  }
                } else if (P.elementType === E || typeof E == "object" && E !== null && E.$$typeof === It && Ka(E) === P.type) {
                  n(m, P.sibling), p = o(P, v.props), p.ref = pr(m, P, v), p.return = m, m = p;
                  break e;
                }
                n(m, P);
                break;
              } else
                t(m, P);
              P = P.sibling;
            }
            v.type === Pn ? (p = an(v.props.children, m.mode, x, v.key), p.return = m, m = p) : (x = Jo(v.type, v.key, v.props, null, m.mode, x), x.ref = pr(m, p, v), x.return = m, m = x);
          }
          return l(m);
        case _n:
          e: {
            for (P = v.key; p !== null; ) {
              if (p.key === P)
                if (p.tag === 4 && p.stateNode.containerInfo === v.containerInfo && p.stateNode.implementation === v.implementation) {
                  n(m, p.sibling), p = o(p, v.children || []), p.return = m, m = p;
                  break e;
                } else {
                  n(m, p);
                  break;
                }
              else
                t(m, p);
              p = p.sibling;
            }
            p = Nl(v, m.mode, x), p.return = m, m = p;
          }
          return l(m);
        case It:
          return P = v._init, S(m, p, P(v._payload), x);
      }
      if (wr(v))
        return w(m, p, v, x);
      if (sr(v))
        return g(m, p, v, x);
      Ro(m, v);
    }
    return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v, p !== null && p.tag === 6 ? (n(m, p.sibling), p = o(p, v), p.return = m, m = p) : (n(m, p), p = Rl(v, m.mode, x), p.return = m, m = p), l(m)) : n(m, p);
  }
  return S;
}
var Qn = Cd(!0), Ed = Cd(!1), vi = qt(null), hi = null, Ln = null, vs = null;
function hs() {
  vs = Ln = hi = null;
}
function gs(e) {
  var t = vi.current;
  Z(vi), e._currentValue = t;
}
function hu(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n)
      break;
    e = e.return;
  }
}
function Un(e, t) {
  hi = e, vs = Ln = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Re = !0), e.firstContext = null);
}
function Qe(e) {
  var t = e._currentValue;
  if (vs !== e)
    if (e = { context: e, memoizedValue: t, next: null }, Ln === null) {
      if (hi === null)
        throw Error(N(308));
      Ln = e, hi.dependencies = { lanes: 0, firstContext: e };
    } else
      Ln = Ln.next = e;
  return t;
}
var on = null;
function ys(e) {
  on === null ? on = [e] : on.push(e);
}
function kd(e, t, n, r) {
  var o = t.interleaved;
  return o === null ? (n.next = n, ys(t)) : (n.next = o.next, o.next = n), t.interleaved = n, Et(e, r);
}
function Et(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Lt = !1;
function ws(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function _d(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function xt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Wt(e, t, n) {
  var r = e.updateQueue;
  if (r === null)
    return null;
  if (r = r.shared, V & 2) {
    var o = r.pending;
    return o === null ? t.next = t : (t.next = o.next, o.next = t), r.pending = t, Et(e, n);
  }
  return o = r.interleaved, o === null ? (t.next = t, ys(r)) : (t.next = o.next, o.next = t), r.interleaved = t, Et(e, n);
}
function Go(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, os(e, n);
  }
}
function Qa(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var o = null, i = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var l = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        i === null ? o = i = l : i = i.next = l, n = n.next;
      } while (n !== null);
      i === null ? o = i = t : i = i.next = t;
    } else
      o = i = t;
    n = { baseState: r.baseState, firstBaseUpdate: o, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function gi(e, t, n, r) {
  var o = e.updateQueue;
  Lt = !1;
  var i = o.firstBaseUpdate, l = o.lastBaseUpdate, u = o.shared.pending;
  if (u !== null) {
    o.shared.pending = null;
    var s = u, a = s.next;
    s.next = null, l === null ? i = a : l.next = a, l = s;
    var f = e.alternate;
    f !== null && (f = f.updateQueue, u = f.lastBaseUpdate, u !== l && (u === null ? f.firstBaseUpdate = a : u.next = a, f.lastBaseUpdate = s));
  }
  if (i !== null) {
    var c = o.baseState;
    l = 0, f = a = s = null, u = i;
    do {
      var d = u.lane, y = u.eventTime;
      if ((r & d) === d) {
        f !== null && (f = f.next = {
          eventTime: y,
          lane: 0,
          tag: u.tag,
          payload: u.payload,
          callback: u.callback,
          next: null
        });
        e: {
          var w = e, g = u;
          switch (d = t, y = n, g.tag) {
            case 1:
              if (w = g.payload, typeof w == "function") {
                c = w.call(y, c, d);
                break e;
              }
              c = w;
              break e;
            case 3:
              w.flags = w.flags & -65537 | 128;
            case 0:
              if (w = g.payload, d = typeof w == "function" ? w.call(y, c, d) : w, d == null)
                break e;
              c = ne({}, c, d);
              break e;
            case 2:
              Lt = !0;
          }
        }
        u.callback !== null && u.lane !== 0 && (e.flags |= 64, d = o.effects, d === null ? o.effects = [u] : d.push(u));
      } else
        y = { eventTime: y, lane: d, tag: u.tag, payload: u.payload, callback: u.callback, next: null }, f === null ? (a = f = y, s = c) : f = f.next = y, l |= d;
      if (u = u.next, u === null) {
        if (u = o.shared.pending, u === null)
          break;
        d = u, u = d.next, d.next = null, o.lastBaseUpdate = d, o.shared.pending = null;
      }
    } while (1);
    if (f === null && (s = c), o.baseState = s, o.firstBaseUpdate = a, o.lastBaseUpdate = f, t = o.shared.interleaved, t !== null) {
      o = t;
      do
        l |= o.lane, o = o.next;
      while (o !== t);
    } else
      i === null && (o.shared.lanes = 0);
    pn |= l, e.lanes = l, e.memoizedState = c;
  }
}
function Ya(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null)
    for (t = 0; t < e.length; t++) {
      var r = e[t], o = r.callback;
      if (o !== null) {
        if (r.callback = null, r = n, typeof o != "function")
          throw Error(N(191, o));
        o.call(r);
      }
    }
}
var uo = {}, dt = qt(uo), Vr = qt(uo), Hr = qt(uo);
function ln(e) {
  if (e === uo)
    throw Error(N(174));
  return e;
}
function xs(e, t) {
  switch (Q(Hr, t), Q(Vr, e), Q(dt, uo), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Xl(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Xl(t, e);
  }
  Z(dt), Q(dt, t);
}
function Yn() {
  Z(dt), Z(Vr), Z(Hr);
}
function Pd(e) {
  ln(Hr.current);
  var t = ln(dt.current), n = Xl(t, e.type);
  t !== n && (Q(Vr, e), Q(dt, n));
}
function Ss(e) {
  Vr.current === e && (Z(dt), Z(Vr));
}
var ee = qt(0);
function yi(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!"))
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128)
        return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e)
      break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e)
        return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var Cl = [];
function Cs() {
  for (var e = 0; e < Cl.length; e++)
    Cl[e]._workInProgressVersionPrimary = null;
  Cl.length = 0;
}
var Ko = Rt.ReactCurrentDispatcher, El = Rt.ReactCurrentBatchConfig, dn = 0, te = null, ue = null, ae = null, wi = !1, Rr = !1, Gr = 0, tg = 0;
function ve() {
  throw Error(N(321));
}
function Es(e, t) {
  if (t === null)
    return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!rt(e[n], t[n]))
      return !1;
  return !0;
}
function ks(e, t, n, r, o, i) {
  if (dn = i, te = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Ko.current = e === null || e.memoizedState === null ? ig : lg, e = n(r, o), Rr) {
    i = 0;
    do {
      if (Rr = !1, Gr = 0, 25 <= i)
        throw Error(N(301));
      i += 1, ae = ue = null, t.updateQueue = null, Ko.current = ug, e = n(r, o);
    } while (Rr);
  }
  if (Ko.current = xi, t = ue !== null && ue.next !== null, dn = 0, ae = ue = te = null, wi = !1, t)
    throw Error(N(300));
  return e;
}
function _s() {
  var e = Gr !== 0;
  return Gr = 0, e;
}
function ut() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return ae === null ? te.memoizedState = ae = e : ae = ae.next = e, ae;
}
function Ye() {
  if (ue === null) {
    var e = te.alternate;
    e = e !== null ? e.memoizedState : null;
  } else
    e = ue.next;
  var t = ae === null ? te.memoizedState : ae.next;
  if (t !== null)
    ae = t, ue = e;
  else {
    if (e === null)
      throw Error(N(310));
    ue = e, e = { memoizedState: ue.memoizedState, baseState: ue.baseState, baseQueue: ue.baseQueue, queue: ue.queue, next: null }, ae === null ? te.memoizedState = ae = e : ae = ae.next = e;
  }
  return ae;
}
function Kr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function kl(e) {
  var t = Ye(), n = t.queue;
  if (n === null)
    throw Error(N(311));
  n.lastRenderedReducer = e;
  var r = ue, o = r.baseQueue, i = n.pending;
  if (i !== null) {
    if (o !== null) {
      var l = o.next;
      o.next = i.next, i.next = l;
    }
    r.baseQueue = o = i, n.pending = null;
  }
  if (o !== null) {
    i = o.next, r = r.baseState;
    var u = l = null, s = null, a = i;
    do {
      var f = a.lane;
      if ((dn & f) === f)
        s !== null && (s = s.next = { lane: 0, action: a.action, hasEagerState: a.hasEagerState, eagerState: a.eagerState, next: null }), r = a.hasEagerState ? a.eagerState : e(r, a.action);
      else {
        var c = {
          lane: f,
          action: a.action,
          hasEagerState: a.hasEagerState,
          eagerState: a.eagerState,
          next: null
        };
        s === null ? (u = s = c, l = r) : s = s.next = c, te.lanes |= f, pn |= f;
      }
      a = a.next;
    } while (a !== null && a !== i);
    s === null ? l = r : s.next = u, rt(r, t.memoizedState) || (Re = !0), t.memoizedState = r, t.baseState = l, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    o = e;
    do
      i = o.lane, te.lanes |= i, pn |= i, o = o.next;
    while (o !== e);
  } else
    o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function _l(e) {
  var t = Ye(), n = t.queue;
  if (n === null)
    throw Error(N(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, o = n.pending, i = t.memoizedState;
  if (o !== null) {
    n.pending = null;
    var l = o = o.next;
    do
      i = e(i, l.action), l = l.next;
    while (l !== o);
    rt(i, t.memoizedState) || (Re = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
  }
  return [i, r];
}
function Md() {
}
function Rd(e, t) {
  var n = te, r = Ye(), o = t(), i = !rt(r.memoizedState, o);
  if (i && (r.memoizedState = o, Re = !0), r = r.queue, Ps(Ad.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || ae !== null && ae.memoizedState.tag & 1) {
    if (n.flags |= 2048, Qr(9, Td.bind(null, n, r, o, t), void 0, null), ce === null)
      throw Error(N(349));
    dn & 30 || Nd(n, t, o);
  }
  return o;
}
function Nd(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = te.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, te.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Td(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Od(t) && Id(e);
}
function Ad(e, t, n) {
  return n(function() {
    Od(t) && Id(e);
  });
}
function Od(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !rt(e, n);
  } catch {
    return !0;
  }
}
function Id(e) {
  var t = Et(e, 1);
  t !== null && nt(t, e, 1, -1);
}
function Xa(e) {
  var t = ut();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Kr, lastRenderedState: e }, t.queue = e, e = e.dispatch = og.bind(null, te, e), [t.memoizedState, e];
}
function Qr(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = te.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, te.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Ld() {
  return Ye().memoizedState;
}
function Qo(e, t, n, r) {
  var o = ut();
  te.flags |= e, o.memoizedState = Qr(1 | t, n, void 0, r === void 0 ? null : r);
}
function Fi(e, t, n, r) {
  var o = Ye();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (ue !== null) {
    var l = ue.memoizedState;
    if (i = l.destroy, r !== null && Es(r, l.deps)) {
      o.memoizedState = Qr(t, n, i, r);
      return;
    }
  }
  te.flags |= e, o.memoizedState = Qr(1 | t, n, i, r);
}
function Za(e, t) {
  return Qo(8390656, 8, e, t);
}
function Ps(e, t) {
  return Fi(2048, 8, e, t);
}
function Dd(e, t) {
  return Fi(4, 2, e, t);
}
function jd(e, t) {
  return Fi(4, 4, e, t);
}
function bd(e, t) {
  if (typeof t == "function")
    return e = e(), t(e), function() {
      t(null);
    };
  if (t != null)
    return e = e(), t.current = e, function() {
      t.current = null;
    };
}
function zd(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Fi(4, 4, bd.bind(null, t, e), n);
}
function Ms() {
}
function Fd(e, t) {
  var n = Ye();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Es(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function $d(e, t) {
  var n = Ye();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Es(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Ud(e, t, n) {
  return dn & 21 ? (rt(n, t) || (n = Gf(), te.lanes |= n, pn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Re = !0), e.memoizedState = n);
}
function ng(e, t) {
  var n = H;
  H = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = El.transition;
  El.transition = {};
  try {
    e(!1), t();
  } finally {
    H = n, El.transition = r;
  }
}
function Bd() {
  return Ye().memoizedState;
}
function rg(e, t, n) {
  var r = Ht(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Wd(e))
    Vd(t, n);
  else if (n = kd(e, t, n, r), n !== null) {
    var o = Se();
    nt(n, e, r, o), Hd(n, t, r);
  }
}
function og(e, t, n) {
  var r = Ht(e), o = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Wd(e))
    Vd(t, o);
  else {
    var i = e.alternate;
    if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
      try {
        var l = t.lastRenderedState, u = i(l, n);
        if (o.hasEagerState = !0, o.eagerState = u, rt(u, l)) {
          var s = t.interleaved;
          s === null ? (o.next = o, ys(t)) : (o.next = s.next, s.next = o), t.interleaved = o;
          return;
        }
      } catch {
      } finally {
      }
    n = kd(e, t, o, r), n !== null && (o = Se(), nt(n, e, r, o), Hd(n, t, r));
  }
}
function Wd(e) {
  var t = e.alternate;
  return e === te || t !== null && t === te;
}
function Vd(e, t) {
  Rr = wi = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Hd(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, os(e, n);
  }
}
var xi = { readContext: Qe, useCallback: ve, useContext: ve, useEffect: ve, useImperativeHandle: ve, useInsertionEffect: ve, useLayoutEffect: ve, useMemo: ve, useReducer: ve, useRef: ve, useState: ve, useDebugValue: ve, useDeferredValue: ve, useTransition: ve, useMutableSource: ve, useSyncExternalStore: ve, useId: ve, unstable_isNewReconciler: !1 }, ig = { readContext: Qe, useCallback: function(e, t) {
  return ut().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Qe, useEffect: Za, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Qo(
    4194308,
    4,
    bd.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return Qo(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Qo(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = ut();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = ut();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = rg.bind(null, te, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = ut();
  return e = { current: e }, t.memoizedState = e;
}, useState: Xa, useDebugValue: Ms, useDeferredValue: function(e) {
  return ut().memoizedState = e;
}, useTransition: function() {
  var e = Xa(!1), t = e[0];
  return e = ng.bind(null, e[1]), ut().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = te, o = ut();
  if (q) {
    if (n === void 0)
      throw Error(N(407));
    n = n();
  } else {
    if (n = t(), ce === null)
      throw Error(N(349));
    dn & 30 || Nd(r, t, n);
  }
  o.memoizedState = n;
  var i = { value: n, getSnapshot: t };
  return o.queue = i, Za(Ad.bind(
    null,
    r,
    i,
    e
  ), [e]), r.flags |= 2048, Qr(9, Td.bind(null, r, i, n, t), void 0, null), n;
}, useId: function() {
  var e = ut(), t = ce.identifierPrefix;
  if (q) {
    var n = wt, r = yt;
    n = (r & ~(1 << 32 - tt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Gr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else
    n = tg++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, lg = {
  readContext: Qe,
  useCallback: Fd,
  useContext: Qe,
  useEffect: Ps,
  useImperativeHandle: zd,
  useInsertionEffect: Dd,
  useLayoutEffect: jd,
  useMemo: $d,
  useReducer: kl,
  useRef: Ld,
  useState: function() {
    return kl(Kr);
  },
  useDebugValue: Ms,
  useDeferredValue: function(e) {
    var t = Ye();
    return Ud(t, ue.memoizedState, e);
  },
  useTransition: function() {
    var e = kl(Kr)[0], t = Ye().memoizedState;
    return [e, t];
  },
  useMutableSource: Md,
  useSyncExternalStore: Rd,
  useId: Bd,
  unstable_isNewReconciler: !1
}, ug = { readContext: Qe, useCallback: Fd, useContext: Qe, useEffect: Ps, useImperativeHandle: zd, useInsertionEffect: Dd, useLayoutEffect: jd, useMemo: $d, useReducer: _l, useRef: Ld, useState: function() {
  return _l(Kr);
}, useDebugValue: Ms, useDeferredValue: function(e) {
  var t = Ye();
  return ue === null ? t.memoizedState = e : Ud(t, ue.memoizedState, e);
}, useTransition: function() {
  var e = _l(Kr)[0], t = Ye().memoizedState;
  return [e, t];
}, useMutableSource: Md, useSyncExternalStore: Rd, useId: Bd, unstable_isNewReconciler: !1 };
function Je(e, t) {
  if (e && e.defaultProps) {
    t = ne({}, t), e = e.defaultProps;
    for (var n in e)
      t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function gu(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : ne({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var $i = { isMounted: function(e) {
  return (e = e._reactInternals) ? gn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Se(), o = Ht(e), i = xt(r, o);
  i.payload = t, n != null && (i.callback = n), t = Wt(e, i, o), t !== null && (nt(t, e, o, r), Go(t, e, o));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Se(), o = Ht(e), i = xt(r, o);
  i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Wt(e, i, o), t !== null && (nt(t, e, o, r), Go(t, e, o));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Se(), r = Ht(e), o = xt(n, r);
  o.tag = 2, t != null && (o.callback = t), t = Wt(e, o, r), t !== null && (nt(t, e, r, n), Go(t, e, r));
} };
function Ja(e, t, n, r, o, i, l) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, l) : t.prototype && t.prototype.isPureReactComponent ? !$r(n, r) || !$r(o, i) : !0;
}
function Gd(e, t, n) {
  var r = !1, o = Qt, i = t.contextType;
  return typeof i == "object" && i !== null ? i = Qe(i) : (o = Te(t) ? cn : ye.current, r = t.contextTypes, i = (r = r != null) ? Gn(e, o) : Qt), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = $i, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = o, e.__reactInternalMemoizedMaskedChildContext = i), t;
}
function qa(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && $i.enqueueReplaceState(t, t.state, null);
}
function yu(e, t, n, r) {
  var o = e.stateNode;
  o.props = n, o.state = e.memoizedState, o.refs = {}, ws(e);
  var i = t.contextType;
  typeof i == "object" && i !== null ? o.context = Qe(i) : (i = Te(t) ? cn : ye.current, o.context = Gn(e, i)), o.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (gu(e, t, i, n), o.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), t !== o.state && $i.enqueueReplaceState(o, o.state, null), gi(e, n, o, r), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308);
}
function Xn(e, t) {
  try {
    var n = "", r = t;
    do
      n += Dv(r), r = r.return;
    while (r);
    var o = n;
  } catch (i) {
    o = `
Error generating stack: ` + i.message + `
` + i.stack;
  }
  return { value: e, source: t, stack: o, digest: null };
}
function Pl(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function wu(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var sg = typeof WeakMap == "function" ? WeakMap : Map;
function Kd(e, t, n) {
  n = xt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Ci || (Ci = !0, Nu = r), wu(e, t);
  }, n;
}
function Qd(e, t, n) {
  n = xt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var o = t.value;
    n.payload = function() {
      return r(o);
    }, n.callback = function() {
      wu(e, t);
    };
  }
  var i = e.stateNode;
  return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
    wu(e, t), typeof r != "function" && (Vt === null ? Vt = /* @__PURE__ */ new Set([this]) : Vt.add(this));
    var l = t.stack;
    this.componentDidCatch(t.value, { componentStack: l !== null ? l : "" });
  }), n;
}
function ec(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new sg();
    var o = /* @__PURE__ */ new Set();
    r.set(t, o);
  } else
    o = r.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), r.set(t, o));
  o.has(n) || (o.add(n), e = Cg.bind(null, e, t, n), t.then(e, e));
}
function tc(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t)
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function nc(e, t, n, r, o) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = o, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = xt(-1, 1), t.tag = 2, Wt(n, t, 1))), n.lanes |= 1), e);
}
var ag = Rt.ReactCurrentOwner, Re = !1;
function xe(e, t, n, r) {
  t.child = e === null ? Ed(t, null, n, r) : Qn(t, e.child, n, r);
}
function rc(e, t, n, r, o) {
  n = n.render;
  var i = t.ref;
  return Un(t, o), r = ks(e, t, n, r, i, o), n = _s(), e !== null && !Re ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, kt(e, t, o)) : (q && n && ds(t), t.flags |= 1, xe(e, t, r, o), t.child);
}
function oc(e, t, n, r, o) {
  if (e === null) {
    var i = n.type;
    return typeof i == "function" && !Ds(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, Yd(e, t, i, r, o)) : (e = Jo(n.type, null, r, t, t.mode, o), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (i = e.child, !(e.lanes & o)) {
    var l = i.memoizedProps;
    if (n = n.compare, n = n !== null ? n : $r, n(l, r) && e.ref === t.ref)
      return kt(e, t, o);
  }
  return t.flags |= 1, e = Gt(i, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Yd(e, t, n, r, o) {
  if (e !== null) {
    var i = e.memoizedProps;
    if ($r(i, r) && e.ref === t.ref)
      if (Re = !1, t.pendingProps = r = i, (e.lanes & o) !== 0)
        e.flags & 131072 && (Re = !0);
      else
        return t.lanes = e.lanes, kt(e, t, o);
  }
  return xu(e, t, n, r, o);
}
function Xd(e, t, n) {
  var r = t.pendingProps, o = r.children, i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Q(jn, Le), Le |= n;
    else {
      if (!(n & 1073741824))
        return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Q(jn, Le), Le |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, Q(jn, Le), Le |= r;
    }
  else
    i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, Q(jn, Le), Le |= r;
  return xe(e, t, o, n), t.child;
}
function Zd(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function xu(e, t, n, r, o) {
  var i = Te(n) ? cn : ye.current;
  return i = Gn(t, i), Un(t, o), n = ks(e, t, n, r, i, o), r = _s(), e !== null && !Re ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, kt(e, t, o)) : (q && r && ds(t), t.flags |= 1, xe(e, t, n, o), t.child);
}
function ic(e, t, n, r, o) {
  if (Te(n)) {
    var i = !0;
    di(t);
  } else
    i = !1;
  if (Un(t, o), t.stateNode === null)
    Yo(e, t), Gd(t, n, r), yu(t, n, r, o), r = !0;
  else if (e === null) {
    var l = t.stateNode, u = t.memoizedProps;
    l.props = u;
    var s = l.context, a = n.contextType;
    typeof a == "object" && a !== null ? a = Qe(a) : (a = Te(n) ? cn : ye.current, a = Gn(t, a));
    var f = n.getDerivedStateFromProps, c = typeof f == "function" || typeof l.getSnapshotBeforeUpdate == "function";
    c || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (u !== r || s !== a) && qa(t, l, r, a), Lt = !1;
    var d = t.memoizedState;
    l.state = d, gi(t, r, l, o), s = t.memoizedState, u !== r || d !== s || Ne.current || Lt ? (typeof f == "function" && (gu(t, n, f, r), s = t.memoizedState), (u = Lt || Ja(t, n, u, r, d, s, a)) ? (c || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), l.props = r, l.state = s, l.context = a, r = u) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    l = t.stateNode, _d(e, t), u = t.memoizedProps, a = t.type === t.elementType ? u : Je(t.type, u), l.props = a, c = t.pendingProps, d = l.context, s = n.contextType, typeof s == "object" && s !== null ? s = Qe(s) : (s = Te(n) ? cn : ye.current, s = Gn(t, s));
    var y = n.getDerivedStateFromProps;
    (f = typeof y == "function" || typeof l.getSnapshotBeforeUpdate == "function") || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (u !== c || d !== s) && qa(t, l, r, s), Lt = !1, d = t.memoizedState, l.state = d, gi(t, r, l, o);
    var w = t.memoizedState;
    u !== c || d !== w || Ne.current || Lt ? (typeof y == "function" && (gu(t, n, y, r), w = t.memoizedState), (a = Lt || Ja(t, n, a, r, d, w, s) || !1) ? (f || typeof l.UNSAFE_componentWillUpdate != "function" && typeof l.componentWillUpdate != "function" || (typeof l.componentWillUpdate == "function" && l.componentWillUpdate(r, w, s), typeof l.UNSAFE_componentWillUpdate == "function" && l.UNSAFE_componentWillUpdate(r, w, s)), typeof l.componentDidUpdate == "function" && (t.flags |= 4), typeof l.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof l.componentDidUpdate != "function" || u === e.memoizedProps && d === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = w), l.props = r, l.state = w, l.context = s, r = a) : (typeof l.componentDidUpdate != "function" || u === e.memoizedProps && d === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Su(e, t, n, r, i, o);
}
function Su(e, t, n, r, o, i) {
  Zd(e, t);
  var l = (t.flags & 128) !== 0;
  if (!r && !l)
    return o && Va(t, n, !1), kt(e, t, i);
  r = t.stateNode, ag.current = t;
  var u = l && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && l ? (t.child = Qn(t, e.child, null, i), t.child = Qn(t, null, u, i)) : xe(e, t, u, i), t.memoizedState = r.state, o && Va(t, n, !0), t.child;
}
function Jd(e) {
  var t = e.stateNode;
  t.pendingContext ? Wa(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Wa(e, t.context, !1), xs(e, t.containerInfo);
}
function lc(e, t, n, r, o) {
  return Kn(), ms(o), t.flags |= 256, xe(e, t, n, r), t.child;
}
var Cu = { dehydrated: null, treeContext: null, retryLane: 0 };
function Eu(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function qd(e, t, n) {
  var r = t.pendingProps, o = ee.current, i = !1, l = (t.flags & 128) !== 0, u;
  if ((u = l) || (u = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0), u ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1), Q(ee, o & 1), e === null)
    return vu(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (l = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, l = { mode: "hidden", children: l }, !(r & 1) && i !== null ? (i.childLanes = 0, i.pendingProps = l) : i = Wi(l, r, 0, null), e = an(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = Eu(n), t.memoizedState = Cu, e) : Rs(t, l));
  if (o = e.memoizedState, o !== null && (u = o.dehydrated, u !== null))
    return cg(e, t, l, r, u, o, n);
  if (i) {
    i = r.fallback, l = t.mode, o = e.child, u = o.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(l & 1) && t.child !== o ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = Gt(o, s), r.subtreeFlags = o.subtreeFlags & 14680064), u !== null ? i = Gt(u, i) : (i = an(i, l, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, l = e.child.memoizedState, l = l === null ? Eu(n) : { baseLanes: l.baseLanes | n, cachePool: null, transitions: l.transitions }, i.memoizedState = l, i.childLanes = e.childLanes & ~n, t.memoizedState = Cu, r;
  }
  return i = e.child, e = i.sibling, r = Gt(i, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Rs(e, t) {
  return t = Wi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function No(e, t, n, r) {
  return r !== null && ms(r), Qn(t, e.child, null, n), e = Rs(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function cg(e, t, n, r, o, i, l) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Pl(Error(N(422))), No(e, t, l, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, o = t.mode, r = Wi({ mode: "visible", children: r.children }, o, 0, null), i = an(i, o, l, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, t.mode & 1 && Qn(t, e.child, null, l), t.child.memoizedState = Eu(l), t.memoizedState = Cu, i);
  if (!(t.mode & 1))
    return No(e, t, l, null);
  if (o.data === "$!") {
    if (r = o.nextSibling && o.nextSibling.dataset, r)
      var u = r.dgst;
    return r = u, i = Error(N(419)), r = Pl(i, r, void 0), No(e, t, l, r);
  }
  if (u = (l & e.childLanes) !== 0, Re || u) {
    if (r = ce, r !== null) {
      switch (l & -l) {
        case 4:
          o = 2;
          break;
        case 16:
          o = 8;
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
          o = 32;
          break;
        case 536870912:
          o = 268435456;
          break;
        default:
          o = 0;
      }
      o = o & (r.suspendedLanes | l) ? 0 : o, o !== 0 && o !== i.retryLane && (i.retryLane = o, Et(e, o), nt(r, e, o, -1));
    }
    return Ls(), r = Pl(Error(N(421))), No(e, t, l, r);
  }
  return o.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Eg.bind(null, e), o._reactRetry = t, null) : (e = i.treeContext, je = Bt(o.nextSibling), be = t, q = !0, et = null, e !== null && (We[Ve++] = yt, We[Ve++] = wt, We[Ve++] = fn, yt = e.id, wt = e.overflow, fn = t), t = Rs(t, r.children), t.flags |= 4096, t);
}
function uc(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), hu(e.return, t, n);
}
function Ml(e, t, n, r, o) {
  var i = e.memoizedState;
  i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: o } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = o);
}
function ep(e, t, n) {
  var r = t.pendingProps, o = r.revealOrder, i = r.tail;
  if (xe(e, t, r.children, n), r = ee.current, r & 2)
    r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128)
      e:
        for (e = t.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && uc(e, n, t);
          else if (e.tag === 19)
            uc(e, n, t);
          else if (e.child !== null) {
            e.child.return = e, e = e.child;
            continue;
          }
          if (e === t)
            break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t)
              break e;
            e = e.return;
          }
          e.sibling.return = e.return, e = e.sibling;
        }
    r &= 1;
  }
  if (Q(ee, r), !(t.mode & 1))
    t.memoizedState = null;
  else
    switch (o) {
      case "forwards":
        for (n = t.child, o = null; n !== null; )
          e = n.alternate, e !== null && yi(e) === null && (o = n), n = n.sibling;
        n = o, n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), Ml(t, !1, o, n, i);
        break;
      case "backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (e = o.alternate, e !== null && yi(e) === null) {
            t.child = o;
            break;
          }
          e = o.sibling, o.sibling = n, n = o, o = e;
        }
        Ml(t, !0, n, null, i);
        break;
      case "together":
        Ml(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function Yo(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function kt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), pn |= t.lanes, !(n & t.childLanes))
    return null;
  if (e !== null && t.child !== e.child)
    throw Error(N(153));
  if (t.child !== null) {
    for (e = t.child, n = Gt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
      e = e.sibling, n = n.sibling = Gt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function fg(e, t, n) {
  switch (t.tag) {
    case 3:
      Jd(t), Kn();
      break;
    case 5:
      Pd(t);
      break;
    case 1:
      Te(t.type) && di(t);
      break;
    case 4:
      xs(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, o = t.memoizedProps.value;
      Q(vi, r._currentValue), r._currentValue = o;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (Q(ee, ee.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? qd(e, t, n) : (Q(ee, ee.current & 1), e = kt(e, t, n), e !== null ? e.sibling : null);
      Q(ee, ee.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r)
          return ep(e, t, n);
        t.flags |= 128;
      }
      if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Q(ee, ee.current), r)
        break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Xd(e, t, n);
  }
  return kt(e, t, n);
}
var tp, ku, np, rp;
tp = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6)
      e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t)
      break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t)
        return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
ku = function() {
};
np = function(e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    e = t.stateNode, ln(dt.current);
    var i = null;
    switch (n) {
      case "input":
        o = Gl(e, o), r = Gl(e, r), i = [];
        break;
      case "select":
        o = ne({}, o, { value: void 0 }), r = ne({}, r, { value: void 0 }), i = [];
        break;
      case "textarea":
        o = Yl(e, o), r = Yl(e, r), i = [];
        break;
      default:
        typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ci);
    }
    Zl(n, r);
    var l;
    n = null;
    for (a in o)
      if (!r.hasOwnProperty(a) && o.hasOwnProperty(a) && o[a] != null)
        if (a === "style") {
          var u = o[a];
          for (l in u)
            u.hasOwnProperty(l) && (n || (n = {}), n[l] = "");
        } else
          a !== "dangerouslySetInnerHTML" && a !== "children" && a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (Ir.hasOwnProperty(a) ? i || (i = []) : (i = i || []).push(a, null));
    for (a in r) {
      var s = r[a];
      if (u = o != null ? o[a] : void 0, r.hasOwnProperty(a) && s !== u && (s != null || u != null))
        if (a === "style")
          if (u) {
            for (l in u)
              !u.hasOwnProperty(l) || s && s.hasOwnProperty(l) || (n || (n = {}), n[l] = "");
            for (l in s)
              s.hasOwnProperty(l) && u[l] !== s[l] && (n || (n = {}), n[l] = s[l]);
          } else
            n || (i || (i = []), i.push(
              a,
              n
            )), n = s;
        else
          a === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, u = u ? u.__html : void 0, s != null && u !== s && (i = i || []).push(a, s)) : a === "children" ? typeof s != "string" && typeof s != "number" || (i = i || []).push(a, "" + s) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && (Ir.hasOwnProperty(a) ? (s != null && a === "onScroll" && X("scroll", e), i || u === s || (i = [])) : (i = i || []).push(a, s));
    }
    n && (i = i || []).push("style", n);
    var a = i;
    (t.updateQueue = a) && (t.flags |= 4);
  }
};
rp = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function mr(e, t) {
  if (!q)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
}
function he(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t)
    for (var o = e.child; o !== null; )
      n |= o.lanes | o.childLanes, r |= o.subtreeFlags & 14680064, r |= o.flags & 14680064, o.return = e, o = o.sibling;
  else
    for (o = e.child; o !== null; )
      n |= o.lanes | o.childLanes, r |= o.subtreeFlags, r |= o.flags, o.return = e, o = o.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function dg(e, t, n) {
  var r = t.pendingProps;
  switch (ps(t), t.tag) {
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
      return he(t), null;
    case 1:
      return Te(t.type) && fi(), he(t), null;
    case 3:
      return r = t.stateNode, Yn(), Z(Ne), Z(ye), Cs(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Mo(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, et !== null && (Ou(et), et = null))), ku(e, t), he(t), null;
    case 5:
      Ss(t);
      var o = ln(Hr.current);
      if (n = t.type, e !== null && t.stateNode != null)
        np(e, t, n, r, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null)
            throw Error(N(166));
          return he(t), null;
        }
        if (e = ln(dt.current), Mo(t)) {
          r = t.stateNode, n = t.type;
          var i = t.memoizedProps;
          switch (r[st] = t, r[Wr] = i, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              X("cancel", r), X("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              X("load", r);
              break;
            case "video":
            case "audio":
              for (o = 0; o < Sr.length; o++)
                X(Sr[o], r);
              break;
            case "source":
              X("error", r);
              break;
            case "img":
            case "image":
            case "link":
              X(
                "error",
                r
              ), X("load", r);
              break;
            case "details":
              X("toggle", r);
              break;
            case "input":
              ha(r, i), X("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!i.multiple }, X("invalid", r);
              break;
            case "textarea":
              ya(r, i), X("invalid", r);
          }
          Zl(n, i), o = null;
          for (var l in i)
            if (i.hasOwnProperty(l)) {
              var u = i[l];
              l === "children" ? typeof u == "string" ? r.textContent !== u && (i.suppressHydrationWarning !== !0 && Po(r.textContent, u, e), o = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (i.suppressHydrationWarning !== !0 && Po(
                r.textContent,
                u,
                e
              ), o = ["children", "" + u]) : Ir.hasOwnProperty(l) && u != null && l === "onScroll" && X("scroll", r);
            }
          switch (n) {
            case "input":
              yo(r), ga(r, i, !0);
              break;
            case "textarea":
              yo(r), wa(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = ci);
          }
          r = o, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          l = o.nodeType === 9 ? o : o.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Af(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = l.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = l.createElement(n, { is: r.is }) : (e = l.createElement(n), n === "select" && (l = e, r.multiple ? l.multiple = !0 : r.size && (l.size = r.size))) : e = l.createElementNS(e, n), e[st] = t, e[Wr] = r, tp(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (l = Jl(n, r), n) {
              case "dialog":
                X("cancel", e), X("close", e), o = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                X("load", e), o = r;
                break;
              case "video":
              case "audio":
                for (o = 0; o < Sr.length; o++)
                  X(Sr[o], e);
                o = r;
                break;
              case "source":
                X("error", e), o = r;
                break;
              case "img":
              case "image":
              case "link":
                X(
                  "error",
                  e
                ), X("load", e), o = r;
                break;
              case "details":
                X("toggle", e), o = r;
                break;
              case "input":
                ha(e, r), o = Gl(e, r), X("invalid", e);
                break;
              case "option":
                o = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, o = ne({}, r, { value: void 0 }), X("invalid", e);
                break;
              case "textarea":
                ya(e, r), o = Yl(e, r), X("invalid", e);
                break;
              default:
                o = r;
            }
            Zl(n, o), u = o;
            for (i in u)
              if (u.hasOwnProperty(i)) {
                var s = u[i];
                i === "style" ? Lf(e, s) : i === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Of(e, s)) : i === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && Lr(e, s) : typeof s == "number" && Lr(e, "" + s) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (Ir.hasOwnProperty(i) ? s != null && i === "onScroll" && X("scroll", e) : s != null && Ju(e, i, s, l));
              }
            switch (n) {
              case "input":
                yo(e), ga(e, r, !1);
                break;
              case "textarea":
                yo(e), wa(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Kt(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, i = r.value, i != null ? bn(e, !!r.multiple, i, !1) : r.defaultValue != null && bn(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = ci);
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
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return he(t), null;
    case 6:
      if (e && t.stateNode != null)
        rp(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null)
          throw Error(N(166));
        if (n = ln(Hr.current), ln(dt.current), Mo(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[st] = t, (i = r.nodeValue !== n) && (e = be, e !== null))
            switch (e.tag) {
              case 3:
                Po(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Po(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          i && (t.flags |= 4);
        } else
          r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[st] = t, t.stateNode = r;
      }
      return he(t), null;
    case 13:
      if (Z(ee), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (q && je !== null && t.mode & 1 && !(t.flags & 128))
          Sd(), Kn(), t.flags |= 98560, i = !1;
        else if (i = Mo(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!i)
              throw Error(N(318));
            if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i)
              throw Error(N(317));
            i[st] = t;
          } else
            Kn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          he(t), i = !1;
        } else
          et !== null && (Ou(et), et = null), i = !0;
        if (!i)
          return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || ee.current & 1 ? se === 0 && (se = 3) : Ls())), t.updateQueue !== null && (t.flags |= 4), he(t), null);
    case 4:
      return Yn(), ku(e, t), e === null && Ur(t.stateNode.containerInfo), he(t), null;
    case 10:
      return gs(t.type._context), he(t), null;
    case 17:
      return Te(t.type) && fi(), he(t), null;
    case 19:
      if (Z(ee), i = t.memoizedState, i === null)
        return he(t), null;
      if (r = (t.flags & 128) !== 0, l = i.rendering, l === null)
        if (r)
          mr(i, !1);
        else {
          if (se !== 0 || e !== null && e.flags & 128)
            for (e = t.child; e !== null; ) {
              if (l = yi(e), l !== null) {
                for (t.flags |= 128, mr(i, !1), r = l.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; )
                  i = n, e = r, i.flags &= 14680066, l = i.alternate, l === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = l.childLanes, i.lanes = l.lanes, i.child = l.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = l.memoizedProps, i.memoizedState = l.memoizedState, i.updateQueue = l.updateQueue, i.type = l.type, e = l.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
                return Q(ee, ee.current & 1 | 2), t.child;
              }
              e = e.sibling;
            }
          i.tail !== null && ie() > Zn && (t.flags |= 128, r = !0, mr(i, !1), t.lanes = 4194304);
        }
      else {
        if (!r)
          if (e = yi(l), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), mr(i, !0), i.tail === null && i.tailMode === "hidden" && !l.alternate && !q)
              return he(t), null;
          } else
            2 * ie() - i.renderingStartTime > Zn && n !== 1073741824 && (t.flags |= 128, r = !0, mr(i, !1), t.lanes = 4194304);
        i.isBackwards ? (l.sibling = t.child, t.child = l) : (n = i.last, n !== null ? n.sibling = l : t.child = l, i.last = l);
      }
      return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = ie(), t.sibling = null, n = ee.current, Q(ee, r ? n & 1 | 2 : n & 1), t) : (he(t), null);
    case 22:
    case 23:
      return Is(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Le & 1073741824 && (he(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : he(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(N(156, t.tag));
}
function pg(e, t) {
  switch (ps(t), t.tag) {
    case 1:
      return Te(t.type) && fi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Yn(), Z(Ne), Z(ye), Cs(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Ss(t), null;
    case 13:
      if (Z(ee), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null)
          throw Error(N(340));
        Kn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return Z(ee), null;
    case 4:
      return Yn(), null;
    case 10:
      return gs(t.type._context), null;
    case 22:
    case 23:
      return Is(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var To = !1, ge = !1, mg = typeof WeakSet == "function" ? WeakSet : Set, A = null;
function Dn(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        oe(e, t, r);
      }
    else
      n.current = null;
}
function _u(e, t, n) {
  try {
    n();
  } catch (r) {
    oe(e, t, r);
  }
}
var sc = !1;
function vg(e, t) {
  if (su = ui, e = sd(), fs(e)) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var o = r.anchorOffset, i = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, i.nodeType;
          } catch {
            n = null;
            break e;
          }
          var l = 0, u = -1, s = -1, a = 0, f = 0, c = e, d = null;
          t:
            for (; ; ) {
              for (var y; c !== n || o !== 0 && c.nodeType !== 3 || (u = l + o), c !== i || r !== 0 && c.nodeType !== 3 || (s = l + r), c.nodeType === 3 && (l += c.nodeValue.length), (y = c.firstChild) !== null; )
                d = c, c = y;
              for (; ; ) {
                if (c === e)
                  break t;
                if (d === n && ++a === o && (u = l), d === i && ++f === r && (s = l), (y = c.nextSibling) !== null)
                  break;
                c = d, d = c.parentNode;
              }
              c = y;
            }
          n = u === -1 || s === -1 ? null : { start: u, end: s };
        } else
          n = null;
      }
    n = n || { start: 0, end: 0 };
  } else
    n = null;
  for (au = { focusedElem: e, selectionRange: n }, ui = !1, A = t; A !== null; )
    if (t = A, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
      e.return = t, A = e;
    else
      for (; A !== null; ) {
        t = A;
        try {
          var w = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (w !== null) {
                  var g = w.memoizedProps, S = w.memoizedState, m = t.stateNode, p = m.getSnapshotBeforeUpdate(t.elementType === t.type ? g : Je(t.type, g), S);
                  m.__reactInternalSnapshotBeforeUpdate = p;
                }
                break;
              case 3:
                var v = t.stateNode.containerInfo;
                v.nodeType === 1 ? v.textContent = "" : v.nodeType === 9 && v.documentElement && v.removeChild(v.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(N(163));
            }
        } catch (x) {
          oe(t, t.return, x);
        }
        if (e = t.sibling, e !== null) {
          e.return = t.return, A = e;
          break;
        }
        A = t.return;
      }
  return w = sc, sc = !1, w;
}
function Nr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var o = r = r.next;
    do {
      if ((o.tag & e) === e) {
        var i = o.destroy;
        o.destroy = void 0, i !== void 0 && _u(t, n, i);
      }
      o = o.next;
    } while (o !== r);
  }
}
function Ui(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Pu(e) {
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
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function op(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, op(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[st], delete t[Wr], delete t[du], delete t[Zh], delete t[Jh])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function ip(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function ac(e) {
  e:
    for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ip(e.return))
          return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4)
          continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2))
        return e.stateNode;
    }
}
function Mu(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ci));
  else if (r !== 4 && (e = e.child, e !== null))
    for (Mu(e, t, n), e = e.sibling; e !== null; )
      Mu(e, t, n), e = e.sibling;
}
function Ru(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null))
    for (Ru(e, t, n), e = e.sibling; e !== null; )
      Ru(e, t, n), e = e.sibling;
}
var fe = null, qe = !1;
function Tt(e, t, n) {
  for (n = n.child; n !== null; )
    lp(e, t, n), n = n.sibling;
}
function lp(e, t, n) {
  if (ft && typeof ft.onCommitFiberUnmount == "function")
    try {
      ft.onCommitFiberUnmount(Ii, n);
    } catch {
    }
  switch (n.tag) {
    case 5:
      ge || Dn(n, t);
    case 6:
      var r = fe, o = qe;
      fe = null, Tt(e, t, n), fe = r, qe = o, fe !== null && (qe ? (e = fe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : fe.removeChild(n.stateNode));
      break;
    case 18:
      fe !== null && (qe ? (e = fe, n = n.stateNode, e.nodeType === 8 ? xl(e.parentNode, n) : e.nodeType === 1 && xl(e, n), zr(e)) : xl(fe, n.stateNode));
      break;
    case 4:
      r = fe, o = qe, fe = n.stateNode.containerInfo, qe = !0, Tt(e, t, n), fe = r, qe = o;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!ge && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        o = r = r.next;
        do {
          var i = o, l = i.destroy;
          i = i.tag, l !== void 0 && (i & 2 || i & 4) && _u(n, t, l), o = o.next;
        } while (o !== r);
      }
      Tt(e, t, n);
      break;
    case 1:
      if (!ge && (Dn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function"))
        try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (u) {
          oe(n, t, u);
        }
      Tt(e, t, n);
      break;
    case 21:
      Tt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (ge = (r = ge) || n.memoizedState !== null, Tt(e, t, n), ge = r) : Tt(e, t, n);
      break;
    default:
      Tt(e, t, n);
  }
}
function cc(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new mg()), t.forEach(function(r) {
      var o = kg.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(o, o));
    });
  }
}
function Xe(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var o = n[r];
      try {
        var i = e, l = t, u = l;
        e:
          for (; u !== null; ) {
            switch (u.tag) {
              case 5:
                fe = u.stateNode, qe = !1;
                break e;
              case 3:
                fe = u.stateNode.containerInfo, qe = !0;
                break e;
              case 4:
                fe = u.stateNode.containerInfo, qe = !0;
                break e;
            }
            u = u.return;
          }
        if (fe === null)
          throw Error(N(160));
        lp(i, l, o), fe = null, qe = !1;
        var s = o.alternate;
        s !== null && (s.return = null), o.return = null;
      } catch (a) {
        oe(o, t, a);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; )
      up(t, e), t = t.sibling;
}
function up(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (Xe(t, e), lt(e), r & 4) {
        try {
          Nr(3, e, e.return), Ui(3, e);
        } catch (g) {
          oe(e, e.return, g);
        }
        try {
          Nr(5, e, e.return);
        } catch (g) {
          oe(e, e.return, g);
        }
      }
      break;
    case 1:
      Xe(t, e), lt(e), r & 512 && n !== null && Dn(n, n.return);
      break;
    case 5:
      if (Xe(t, e), lt(e), r & 512 && n !== null && Dn(n, n.return), e.flags & 32) {
        var o = e.stateNode;
        try {
          Lr(o, "");
        } catch (g) {
          oe(e, e.return, g);
        }
      }
      if (r & 4 && (o = e.stateNode, o != null)) {
        var i = e.memoizedProps, l = n !== null ? n.memoizedProps : i, u = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null)
          try {
            u === "input" && i.type === "radio" && i.name != null && Nf(o, i), Jl(u, l);
            var a = Jl(u, i);
            for (l = 0; l < s.length; l += 2) {
              var f = s[l], c = s[l + 1];
              f === "style" ? Lf(o, c) : f === "dangerouslySetInnerHTML" ? Of(o, c) : f === "children" ? Lr(o, c) : Ju(o, f, c, a);
            }
            switch (u) {
              case "input":
                Kl(o, i);
                break;
              case "textarea":
                Tf(o, i);
                break;
              case "select":
                var d = o._wrapperState.wasMultiple;
                o._wrapperState.wasMultiple = !!i.multiple;
                var y = i.value;
                y != null ? bn(o, !!i.multiple, y, !1) : d !== !!i.multiple && (i.defaultValue != null ? bn(
                  o,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : bn(o, !!i.multiple, i.multiple ? [] : "", !1));
            }
            o[Wr] = i;
          } catch (g) {
            oe(e, e.return, g);
          }
      }
      break;
    case 6:
      if (Xe(t, e), lt(e), r & 4) {
        if (e.stateNode === null)
          throw Error(N(162));
        o = e.stateNode, i = e.memoizedProps;
        try {
          o.nodeValue = i;
        } catch (g) {
          oe(e, e.return, g);
        }
      }
      break;
    case 3:
      if (Xe(t, e), lt(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
        try {
          zr(t.containerInfo);
        } catch (g) {
          oe(e, e.return, g);
        }
      break;
    case 4:
      Xe(t, e), lt(e);
      break;
    case 13:
      Xe(t, e), lt(e), o = e.child, o.flags & 8192 && (i = o.memoizedState !== null, o.stateNode.isHidden = i, !i || o.alternate !== null && o.alternate.memoizedState !== null || (As = ie())), r & 4 && cc(e);
      break;
    case 22:
      if (f = n !== null && n.memoizedState !== null, e.mode & 1 ? (ge = (a = ge) || f, Xe(t, e), ge = a) : Xe(t, e), lt(e), r & 8192) {
        if (a = e.memoizedState !== null, (e.stateNode.isHidden = a) && !f && e.mode & 1)
          for (A = e, f = e.child; f !== null; ) {
            for (c = A = f; A !== null; ) {
              switch (d = A, y = d.child, d.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Nr(4, d, d.return);
                  break;
                case 1:
                  Dn(d, d.return);
                  var w = d.stateNode;
                  if (typeof w.componentWillUnmount == "function") {
                    r = d, n = d.return;
                    try {
                      t = r, w.props = t.memoizedProps, w.state = t.memoizedState, w.componentWillUnmount();
                    } catch (g) {
                      oe(r, n, g);
                    }
                  }
                  break;
                case 5:
                  Dn(d, d.return);
                  break;
                case 22:
                  if (d.memoizedState !== null) {
                    dc(c);
                    continue;
                  }
              }
              y !== null ? (y.return = d, A = y) : dc(c);
            }
            f = f.sibling;
          }
        e:
          for (f = null, c = e; ; ) {
            if (c.tag === 5) {
              if (f === null) {
                f = c;
                try {
                  o = c.stateNode, a ? (i = o.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (u = c.stateNode, s = c.memoizedProps.style, l = s != null && s.hasOwnProperty("display") ? s.display : null, u.style.display = If("display", l));
                } catch (g) {
                  oe(e, e.return, g);
                }
              }
            } else if (c.tag === 6) {
              if (f === null)
                try {
                  c.stateNode.nodeValue = a ? "" : c.memoizedProps;
                } catch (g) {
                  oe(e, e.return, g);
                }
            } else if ((c.tag !== 22 && c.tag !== 23 || c.memoizedState === null || c === e) && c.child !== null) {
              c.child.return = c, c = c.child;
              continue;
            }
            if (c === e)
              break e;
            for (; c.sibling === null; ) {
              if (c.return === null || c.return === e)
                break e;
              f === c && (f = null), c = c.return;
            }
            f === c && (f = null), c.sibling.return = c.return, c = c.sibling;
          }
      }
      break;
    case 19:
      Xe(t, e), lt(e), r & 4 && cc(e);
      break;
    case 21:
      break;
    default:
      Xe(
        t,
        e
      ), lt(e);
  }
}
function lt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (ip(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(N(160));
      }
      switch (r.tag) {
        case 5:
          var o = r.stateNode;
          r.flags & 32 && (Lr(o, ""), r.flags &= -33);
          var i = ac(e);
          Ru(e, i, o);
          break;
        case 3:
        case 4:
          var l = r.stateNode.containerInfo, u = ac(e);
          Mu(e, u, l);
          break;
        default:
          throw Error(N(161));
      }
    } catch (s) {
      oe(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function hg(e, t, n) {
  A = e, sp(e);
}
function sp(e, t, n) {
  for (var r = (e.mode & 1) !== 0; A !== null; ) {
    var o = A, i = o.child;
    if (o.tag === 22 && r) {
      var l = o.memoizedState !== null || To;
      if (!l) {
        var u = o.alternate, s = u !== null && u.memoizedState !== null || ge;
        u = To;
        var a = ge;
        if (To = l, (ge = s) && !a)
          for (A = o; A !== null; )
            l = A, s = l.child, l.tag === 22 && l.memoizedState !== null ? pc(o) : s !== null ? (s.return = l, A = s) : pc(o);
        for (; i !== null; )
          A = i, sp(i), i = i.sibling;
        A = o, To = u, ge = a;
      }
      fc(e);
    } else
      o.subtreeFlags & 8772 && i !== null ? (i.return = o, A = i) : fc(e);
  }
}
function fc(e) {
  for (; A !== null; ) {
    var t = A;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              ge || Ui(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !ge)
                if (n === null)
                  r.componentDidMount();
                else {
                  var o = t.elementType === t.type ? n.memoizedProps : Je(t.type, n.memoizedProps);
                  r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
                }
              var i = t.updateQueue;
              i !== null && Ya(t, i, r);
              break;
            case 3:
              var l = t.updateQueue;
              if (l !== null) {
                if (n = null, t.child !== null)
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                Ya(t, l, n);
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
                    s.src && (n.src = s.src);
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
                var a = t.alternate;
                if (a !== null) {
                  var f = a.memoizedState;
                  if (f !== null) {
                    var c = f.dehydrated;
                    c !== null && zr(c);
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
              throw Error(N(163));
          }
        ge || t.flags & 512 && Pu(t);
      } catch (d) {
        oe(t, t.return, d);
      }
    }
    if (t === e) {
      A = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, A = n;
      break;
    }
    A = t.return;
  }
}
function dc(e) {
  for (; A !== null; ) {
    var t = A;
    if (t === e) {
      A = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, A = n;
      break;
    }
    A = t.return;
  }
}
function pc(e) {
  for (; A !== null; ) {
    var t = A;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Ui(4, t);
          } catch (s) {
            oe(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var o = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              oe(t, o, s);
            }
          }
          var i = t.return;
          try {
            Pu(t);
          } catch (s) {
            oe(t, i, s);
          }
          break;
        case 5:
          var l = t.return;
          try {
            Pu(t);
          } catch (s) {
            oe(t, l, s);
          }
      }
    } catch (s) {
      oe(t, t.return, s);
    }
    if (t === e) {
      A = null;
      break;
    }
    var u = t.sibling;
    if (u !== null) {
      u.return = t.return, A = u;
      break;
    }
    A = t.return;
  }
}
var gg = Math.ceil, Si = Rt.ReactCurrentDispatcher, Ns = Rt.ReactCurrentOwner, Ge = Rt.ReactCurrentBatchConfig, V = 0, ce = null, le = null, pe = 0, Le = 0, jn = qt(0), se = 0, Yr = null, pn = 0, Bi = 0, Ts = 0, Tr = null, Me = null, As = 0, Zn = 1 / 0, ht = null, Ci = !1, Nu = null, Vt = null, Ao = !1, zt = null, Ei = 0, Ar = 0, Tu = null, Xo = -1, Zo = 0;
function Se() {
  return V & 6 ? ie() : Xo !== -1 ? Xo : Xo = ie();
}
function Ht(e) {
  return e.mode & 1 ? V & 2 && pe !== 0 ? pe & -pe : eg.transition !== null ? (Zo === 0 && (Zo = Gf()), Zo) : (e = H, e !== 0 || (e = window.event, e = e === void 0 ? 16 : qf(e.type)), e) : 1;
}
function nt(e, t, n, r) {
  if (50 < Ar)
    throw Ar = 0, Tu = null, Error(N(185));
  oo(e, n, r), (!(V & 2) || e !== ce) && (e === ce && (!(V & 2) && (Bi |= n), se === 4 && jt(e, pe)), Ae(e, r), n === 1 && V === 0 && !(t.mode & 1) && (Zn = ie() + 500, zi && en()));
}
function Ae(e, t) {
  var n = e.callbackNode;
  eh(e, t);
  var r = li(e, e === ce ? pe : 0);
  if (r === 0)
    n !== null && Ca(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Ca(n), t === 1)
      e.tag === 0 ? qh(mc.bind(null, e)) : yd(mc.bind(null, e)), Yh(function() {
        !(V & 6) && en();
      }), n = null;
    else {
      switch (Kf(r)) {
        case 1:
          n = rs;
          break;
        case 4:
          n = Vf;
          break;
        case 16:
          n = ii;
          break;
        case 536870912:
          n = Hf;
          break;
        default:
          n = ii;
      }
      n = hp(n, ap.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function ap(e, t) {
  if (Xo = -1, Zo = 0, V & 6)
    throw Error(N(327));
  var n = e.callbackNode;
  if (Bn() && e.callbackNode !== n)
    return null;
  var r = li(e, e === ce ? pe : 0);
  if (r === 0)
    return null;
  if (r & 30 || r & e.expiredLanes || t)
    t = ki(e, r);
  else {
    t = r;
    var o = V;
    V |= 2;
    var i = fp();
    (ce !== e || pe !== t) && (ht = null, Zn = ie() + 500, sn(e, t));
    do
      try {
        xg();
        break;
      } catch (u) {
        cp(e, u);
      }
    while (1);
    hs(), Si.current = i, V = o, le !== null ? t = 0 : (ce = null, pe = 0, t = se);
  }
  if (t !== 0) {
    if (t === 2 && (o = ru(e), o !== 0 && (r = o, t = Au(e, o))), t === 1)
      throw n = Yr, sn(e, 0), jt(e, r), Ae(e, ie()), n;
    if (t === 6)
      jt(e, r);
    else {
      if (o = e.current.alternate, !(r & 30) && !yg(o) && (t = ki(e, r), t === 2 && (i = ru(e), i !== 0 && (r = i, t = Au(e, i))), t === 1))
        throw n = Yr, sn(e, 0), jt(e, r), Ae(e, ie()), n;
      switch (e.finishedWork = o, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(N(345));
        case 2:
          nn(e, Me, ht);
          break;
        case 3:
          if (jt(e, r), (r & 130023424) === r && (t = As + 500 - ie(), 10 < t)) {
            if (li(e, 0) !== 0)
              break;
            if (o = e.suspendedLanes, (o & r) !== r) {
              Se(), e.pingedLanes |= e.suspendedLanes & o;
              break;
            }
            e.timeoutHandle = fu(nn.bind(null, e, Me, ht), t);
            break;
          }
          nn(e, Me, ht);
          break;
        case 4:
          if (jt(e, r), (r & 4194240) === r)
            break;
          for (t = e.eventTimes, o = -1; 0 < r; ) {
            var l = 31 - tt(r);
            i = 1 << l, l = t[l], l > o && (o = l), r &= ~i;
          }
          if (r = o, r = ie() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * gg(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = fu(nn.bind(null, e, Me, ht), r);
            break;
          }
          nn(e, Me, ht);
          break;
        case 5:
          nn(e, Me, ht);
          break;
        default:
          throw Error(N(329));
      }
    }
  }
  return Ae(e, ie()), e.callbackNode === n ? ap.bind(null, e) : null;
}
function Au(e, t) {
  var n = Tr;
  return e.current.memoizedState.isDehydrated && (sn(e, t).flags |= 256), e = ki(e, t), e !== 2 && (t = Me, Me = n, t !== null && Ou(t)), e;
}
function Ou(e) {
  Me === null ? Me = e : Me.push.apply(Me, e);
}
function yg(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null))
        for (var r = 0; r < n.length; r++) {
          var o = n[r], i = o.getSnapshot;
          o = o.value;
          try {
            if (!rt(i(), o))
              return !1;
          } catch {
            return !1;
          }
        }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null)
      n.return = t, t = n;
    else {
      if (t === e)
        break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e)
          return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function jt(e, t) {
  for (t &= ~Ts, t &= ~Bi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - tt(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function mc(e) {
  if (V & 6)
    throw Error(N(327));
  Bn();
  var t = li(e, 0);
  if (!(t & 1))
    return Ae(e, ie()), null;
  var n = ki(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = ru(e);
    r !== 0 && (t = r, n = Au(e, r));
  }
  if (n === 1)
    throw n = Yr, sn(e, 0), jt(e, t), Ae(e, ie()), n;
  if (n === 6)
    throw Error(N(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, nn(e, Me, ht), Ae(e, ie()), null;
}
function Os(e, t) {
  var n = V;
  V |= 1;
  try {
    return e(t);
  } finally {
    V = n, V === 0 && (Zn = ie() + 500, zi && en());
  }
}
function mn(e) {
  zt !== null && zt.tag === 0 && !(V & 6) && Bn();
  var t = V;
  V |= 1;
  var n = Ge.transition, r = H;
  try {
    if (Ge.transition = null, H = 1, e)
      return e();
  } finally {
    H = r, Ge.transition = n, V = t, !(V & 6) && en();
  }
}
function Is() {
  Le = jn.current, Z(jn);
}
function sn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Qh(n)), le !== null)
    for (n = le.return; n !== null; ) {
      var r = n;
      switch (ps(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && fi();
          break;
        case 3:
          Yn(), Z(Ne), Z(ye), Cs();
          break;
        case 5:
          Ss(r);
          break;
        case 4:
          Yn();
          break;
        case 13:
          Z(ee);
          break;
        case 19:
          Z(ee);
          break;
        case 10:
          gs(r.type._context);
          break;
        case 22:
        case 23:
          Is();
      }
      n = n.return;
    }
  if (ce = e, le = e = Gt(e.current, null), pe = Le = t, se = 0, Yr = null, Ts = Bi = pn = 0, Me = Tr = null, on !== null) {
    for (t = 0; t < on.length; t++)
      if (n = on[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var o = r.next, i = n.pending;
        if (i !== null) {
          var l = i.next;
          i.next = o, r.next = l;
        }
        n.pending = r;
      }
    on = null;
  }
  return e;
}
function cp(e, t) {
  do {
    var n = le;
    try {
      if (hs(), Ko.current = xi, wi) {
        for (var r = te.memoizedState; r !== null; ) {
          var o = r.queue;
          o !== null && (o.pending = null), r = r.next;
        }
        wi = !1;
      }
      if (dn = 0, ae = ue = te = null, Rr = !1, Gr = 0, Ns.current = null, n === null || n.return === null) {
        se = 1, Yr = t, le = null;
        break;
      }
      e: {
        var i = e, l = n.return, u = n, s = t;
        if (t = pe, u.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var a = s, f = u, c = f.tag;
          if (!(f.mode & 1) && (c === 0 || c === 11 || c === 15)) {
            var d = f.alternate;
            d ? (f.updateQueue = d.updateQueue, f.memoizedState = d.memoizedState, f.lanes = d.lanes) : (f.updateQueue = null, f.memoizedState = null);
          }
          var y = tc(l);
          if (y !== null) {
            y.flags &= -257, nc(y, l, u, i, t), y.mode & 1 && ec(i, a, t), t = y, s = a;
            var w = t.updateQueue;
            if (w === null) {
              var g = /* @__PURE__ */ new Set();
              g.add(s), t.updateQueue = g;
            } else
              w.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              ec(i, a, t), Ls();
              break e;
            }
            s = Error(N(426));
          }
        } else if (q && u.mode & 1) {
          var S = tc(l);
          if (S !== null) {
            !(S.flags & 65536) && (S.flags |= 256), nc(S, l, u, i, t), ms(Xn(s, u));
            break e;
          }
        }
        i = s = Xn(s, u), se !== 4 && (se = 2), Tr === null ? Tr = [i] : Tr.push(i), i = l;
        do {
          switch (i.tag) {
            case 3:
              i.flags |= 65536, t &= -t, i.lanes |= t;
              var m = Kd(i, s, t);
              Qa(i, m);
              break e;
            case 1:
              u = s;
              var p = i.type, v = i.stateNode;
              if (!(i.flags & 128) && (typeof p.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (Vt === null || !Vt.has(v)))) {
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var x = Qd(i, u, t);
                Qa(i, x);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      pp(n);
    } catch (E) {
      t = E, le === n && n !== null && (le = n = n.return);
      continue;
    }
    break;
  } while (1);
}
function fp() {
  var e = Si.current;
  return Si.current = xi, e === null ? xi : e;
}
function Ls() {
  (se === 0 || se === 3 || se === 2) && (se = 4), ce === null || !(pn & 268435455) && !(Bi & 268435455) || jt(ce, pe);
}
function ki(e, t) {
  var n = V;
  V |= 2;
  var r = fp();
  (ce !== e || pe !== t) && (ht = null, sn(e, t));
  do
    try {
      wg();
      break;
    } catch (o) {
      cp(e, o);
    }
  while (1);
  if (hs(), V = n, Si.current = r, le !== null)
    throw Error(N(261));
  return ce = null, pe = 0, se;
}
function wg() {
  for (; le !== null; )
    dp(le);
}
function xg() {
  for (; le !== null && !Hv(); )
    dp(le);
}
function dp(e) {
  var t = vp(e.alternate, e, Le);
  e.memoizedProps = e.pendingProps, t === null ? pp(e) : le = t, Ns.current = null;
}
function pp(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = pg(n, t), n !== null) {
        n.flags &= 32767, le = n;
        return;
      }
      if (e !== null)
        e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        se = 6, le = null;
        return;
      }
    } else if (n = dg(n, t, Le), n !== null) {
      le = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      le = t;
      return;
    }
    le = t = e;
  } while (t !== null);
  se === 0 && (se = 5);
}
function nn(e, t, n) {
  var r = H, o = Ge.transition;
  try {
    Ge.transition = null, H = 1, Sg(e, t, n, r);
  } finally {
    Ge.transition = o, H = r;
  }
  return null;
}
function Sg(e, t, n, r) {
  do
    Bn();
  while (zt !== null);
  if (V & 6)
    throw Error(N(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null)
    return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current)
    throw Error(N(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var i = n.lanes | n.childLanes;
  if (th(e, i), e === ce && (le = ce = null, pe = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Ao || (Ao = !0, hp(ii, function() {
    return Bn(), null;
  })), i = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || i) {
    i = Ge.transition, Ge.transition = null;
    var l = H;
    H = 1;
    var u = V;
    V |= 4, Ns.current = null, vg(e, n), up(n, e), Uh(au), ui = !!su, au = su = null, e.current = n, hg(n), Gv(), V = u, H = l, Ge.transition = i;
  } else
    e.current = n;
  if (Ao && (Ao = !1, zt = e, Ei = o), i = e.pendingLanes, i === 0 && (Vt = null), Yv(n.stateNode), Ae(e, ie()), t !== null)
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      o = t[n], r(o.value, { componentStack: o.stack, digest: o.digest });
  if (Ci)
    throw Ci = !1, e = Nu, Nu = null, e;
  return Ei & 1 && e.tag !== 0 && Bn(), i = e.pendingLanes, i & 1 ? e === Tu ? Ar++ : (Ar = 0, Tu = e) : Ar = 0, en(), null;
}
function Bn() {
  if (zt !== null) {
    var e = Kf(Ei), t = Ge.transition, n = H;
    try {
      if (Ge.transition = null, H = 16 > e ? 16 : e, zt === null)
        var r = !1;
      else {
        if (e = zt, zt = null, Ei = 0, V & 6)
          throw Error(N(331));
        var o = V;
        for (V |= 4, A = e.current; A !== null; ) {
          var i = A, l = i.child;
          if (A.flags & 16) {
            var u = i.deletions;
            if (u !== null) {
              for (var s = 0; s < u.length; s++) {
                var a = u[s];
                for (A = a; A !== null; ) {
                  var f = A;
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Nr(8, f, i);
                  }
                  var c = f.child;
                  if (c !== null)
                    c.return = f, A = c;
                  else
                    for (; A !== null; ) {
                      f = A;
                      var d = f.sibling, y = f.return;
                      if (op(f), f === a) {
                        A = null;
                        break;
                      }
                      if (d !== null) {
                        d.return = y, A = d;
                        break;
                      }
                      A = y;
                    }
                }
              }
              var w = i.alternate;
              if (w !== null) {
                var g = w.child;
                if (g !== null) {
                  w.child = null;
                  do {
                    var S = g.sibling;
                    g.sibling = null, g = S;
                  } while (g !== null);
                }
              }
              A = i;
            }
          }
          if (i.subtreeFlags & 2064 && l !== null)
            l.return = i, A = l;
          else
            e:
              for (; A !== null; ) {
                if (i = A, i.flags & 2048)
                  switch (i.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Nr(9, i, i.return);
                  }
                var m = i.sibling;
                if (m !== null) {
                  m.return = i.return, A = m;
                  break e;
                }
                A = i.return;
              }
        }
        var p = e.current;
        for (A = p; A !== null; ) {
          l = A;
          var v = l.child;
          if (l.subtreeFlags & 2064 && v !== null)
            v.return = l, A = v;
          else
            e:
              for (l = p; A !== null; ) {
                if (u = A, u.flags & 2048)
                  try {
                    switch (u.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ui(9, u);
                    }
                  } catch (E) {
                    oe(u, u.return, E);
                  }
                if (u === l) {
                  A = null;
                  break e;
                }
                var x = u.sibling;
                if (x !== null) {
                  x.return = u.return, A = x;
                  break e;
                }
                A = u.return;
              }
        }
        if (V = o, en(), ft && typeof ft.onPostCommitFiberRoot == "function")
          try {
            ft.onPostCommitFiberRoot(Ii, e);
          } catch {
          }
        r = !0;
      }
      return r;
    } finally {
      H = n, Ge.transition = t;
    }
  }
  return !1;
}
function vc(e, t, n) {
  t = Xn(n, t), t = Kd(e, t, 1), e = Wt(e, t, 1), t = Se(), e !== null && (oo(e, 1, t), Ae(e, t));
}
function oe(e, t, n) {
  if (e.tag === 3)
    vc(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        vc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Vt === null || !Vt.has(r))) {
          e = Xn(n, e), e = Qd(t, e, 1), t = Wt(t, e, 1), e = Se(), t !== null && (oo(t, 1, e), Ae(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function Cg(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Se(), e.pingedLanes |= e.suspendedLanes & n, ce === e && (pe & n) === n && (se === 4 || se === 3 && (pe & 130023424) === pe && 500 > ie() - As ? sn(e, 0) : Ts |= n), Ae(e, t);
}
function mp(e, t) {
  t === 0 && (e.mode & 1 ? (t = So, So <<= 1, !(So & 130023424) && (So = 4194304)) : t = 1);
  var n = Se();
  e = Et(e, t), e !== null && (oo(e, t, n), Ae(e, n));
}
function Eg(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), mp(e, n);
}
function kg(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, o = e.memoizedState;
      o !== null && (n = o.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(N(314));
  }
  r !== null && r.delete(t), mp(e, n);
}
var vp;
vp = function(e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || Ne.current)
      Re = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128))
        return Re = !1, fg(e, t, n);
      Re = !!(e.flags & 131072);
    }
  else
    Re = !1, q && t.flags & 1048576 && wd(t, mi, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Yo(e, t), e = t.pendingProps;
      var o = Gn(t, ye.current);
      Un(t, n), o = ks(null, t, r, e, o, n);
      var i = _s();
      return t.flags |= 1, typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Te(r) ? (i = !0, di(t)) : i = !1, t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, ws(t), o.updater = $i, t.stateNode = o, o._reactInternals = t, yu(t, r, e, n), t = Su(null, t, r, !0, i, n)) : (t.tag = 0, q && i && ds(t), xe(null, t, o, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Yo(e, t), e = t.pendingProps, o = r._init, r = o(r._payload), t.type = r, o = t.tag = Pg(r), e = Je(r, e), o) {
          case 0:
            t = xu(null, t, r, e, n);
            break e;
          case 1:
            t = ic(null, t, r, e, n);
            break e;
          case 11:
            t = rc(null, t, r, e, n);
            break e;
          case 14:
            t = oc(null, t, r, Je(r.type, e), n);
            break e;
        }
        throw Error(N(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : Je(r, o), xu(e, t, r, o, n);
    case 1:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : Je(r, o), ic(e, t, r, o, n);
    case 3:
      e: {
        if (Jd(t), e === null)
          throw Error(N(387));
        r = t.pendingProps, i = t.memoizedState, o = i.element, _d(e, t), gi(t, r, null, n);
        var l = t.memoizedState;
        if (r = l.element, i.isDehydrated)
          if (i = { element: r, isDehydrated: !1, cache: l.cache, pendingSuspenseBoundaries: l.pendingSuspenseBoundaries, transitions: l.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            o = Xn(Error(N(423)), t), t = lc(e, t, r, n, o);
            break e;
          } else if (r !== o) {
            o = Xn(Error(N(424)), t), t = lc(e, t, r, n, o);
            break e;
          } else
            for (je = Bt(t.stateNode.containerInfo.firstChild), be = t, q = !0, et = null, n = Ed(t, null, r, n), t.child = n; n; )
              n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Kn(), r === o) {
            t = kt(e, t, n);
            break e;
          }
          xe(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Pd(t), e === null && vu(t), r = t.type, o = t.pendingProps, i = e !== null ? e.memoizedProps : null, l = o.children, cu(r, o) ? l = null : i !== null && cu(r, i) && (t.flags |= 32), Zd(e, t), xe(e, t, l, n), t.child;
    case 6:
      return e === null && vu(t), null;
    case 13:
      return qd(e, t, n);
    case 4:
      return xs(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Qn(t, null, r, n) : xe(e, t, r, n), t.child;
    case 11:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : Je(r, o), rc(e, t, r, o, n);
    case 7:
      return xe(e, t, t.pendingProps, n), t.child;
    case 8:
      return xe(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return xe(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, o = t.pendingProps, i = t.memoizedProps, l = o.value, Q(vi, r._currentValue), r._currentValue = l, i !== null)
          if (rt(i.value, l)) {
            if (i.children === o.children && !Ne.current) {
              t = kt(e, t, n);
              break e;
            }
          } else
            for (i = t.child, i !== null && (i.return = t); i !== null; ) {
              var u = i.dependencies;
              if (u !== null) {
                l = i.child;
                for (var s = u.firstContext; s !== null; ) {
                  if (s.context === r) {
                    if (i.tag === 1) {
                      s = xt(-1, n & -n), s.tag = 2;
                      var a = i.updateQueue;
                      if (a !== null) {
                        a = a.shared;
                        var f = a.pending;
                        f === null ? s.next = s : (s.next = f.next, f.next = s), a.pending = s;
                      }
                    }
                    i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), hu(
                      i.return,
                      n,
                      t
                    ), u.lanes |= n;
                    break;
                  }
                  s = s.next;
                }
              } else if (i.tag === 10)
                l = i.type === t.type ? null : i.child;
              else if (i.tag === 18) {
                if (l = i.return, l === null)
                  throw Error(N(341));
                l.lanes |= n, u = l.alternate, u !== null && (u.lanes |= n), hu(l, n, t), l = i.sibling;
              } else
                l = i.child;
              if (l !== null)
                l.return = i;
              else
                for (l = i; l !== null; ) {
                  if (l === t) {
                    l = null;
                    break;
                  }
                  if (i = l.sibling, i !== null) {
                    i.return = l.return, l = i;
                    break;
                  }
                  l = l.return;
                }
              i = l;
            }
        xe(e, t, o.children, n), t = t.child;
      }
      return t;
    case 9:
      return o = t.type, r = t.pendingProps.children, Un(t, n), o = Qe(o), r = r(o), t.flags |= 1, xe(e, t, r, n), t.child;
    case 14:
      return r = t.type, o = Je(r, t.pendingProps), o = Je(r.type, o), oc(e, t, r, o, n);
    case 15:
      return Yd(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : Je(r, o), Yo(e, t), t.tag = 1, Te(r) ? (e = !0, di(t)) : e = !1, Un(t, n), Gd(t, r, o), yu(t, r, o, n), Su(null, t, r, !0, e, n);
    case 19:
      return ep(e, t, n);
    case 22:
      return Xd(e, t, n);
  }
  throw Error(N(156, t.tag));
};
function hp(e, t) {
  return Wf(e, t);
}
function _g(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function He(e, t, n, r) {
  return new _g(e, t, n, r);
}
function Ds(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Pg(e) {
  if (typeof e == "function")
    return Ds(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === es)
      return 11;
    if (e === ts)
      return 14;
  }
  return 2;
}
function Gt(e, t) {
  var n = e.alternate;
  return n === null ? (n = He(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Jo(e, t, n, r, o, i) {
  var l = 2;
  if (r = e, typeof e == "function")
    Ds(e) && (l = 1);
  else if (typeof e == "string")
    l = 5;
  else
    e:
      switch (e) {
        case Pn:
          return an(n.children, o, i, t);
        case qu:
          l = 8, o |= 8;
          break;
        case Bl:
          return e = He(12, n, t, o | 2), e.elementType = Bl, e.lanes = i, e;
        case Wl:
          return e = He(13, n, t, o), e.elementType = Wl, e.lanes = i, e;
        case Vl:
          return e = He(19, n, t, o), e.elementType = Vl, e.lanes = i, e;
        case Pf:
          return Wi(n, o, i, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case kf:
                l = 10;
                break e;
              case _f:
                l = 9;
                break e;
              case es:
                l = 11;
                break e;
              case ts:
                l = 14;
                break e;
              case It:
                l = 16, r = null;
                break e;
            }
          throw Error(N(130, e == null ? e : typeof e, ""));
      }
  return t = He(l, n, t, o), t.elementType = e, t.type = r, t.lanes = i, t;
}
function an(e, t, n, r) {
  return e = He(7, e, r, t), e.lanes = n, e;
}
function Wi(e, t, n, r) {
  return e = He(22, e, r, t), e.elementType = Pf, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Rl(e, t, n) {
  return e = He(6, e, null, t), e.lanes = n, e;
}
function Nl(e, t, n) {
  return t = He(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Mg(e, t, n, r, o) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = al(0), this.expirationTimes = al(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = al(0), this.identifierPrefix = r, this.onRecoverableError = o, this.mutableSourceEagerHydrationData = null;
}
function js(e, t, n, r, o, i, l, u, s) {
  return e = new Mg(e, t, n, u, s), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = He(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, ws(i), e;
}
function Rg(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: _n, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function gp(e) {
  if (!e)
    return Qt;
  e = e._reactInternals;
  e: {
    if (gn(e) !== e || e.tag !== 1)
      throw Error(N(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Te(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(N(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Te(n))
      return gd(e, n, t);
  }
  return t;
}
function yp(e, t, n, r, o, i, l, u, s) {
  return e = js(n, r, !0, e, o, i, l, u, s), e.context = gp(null), n = e.current, r = Se(), o = Ht(n), i = xt(r, o), i.callback = t ?? null, Wt(n, i, o), e.current.lanes = o, oo(e, o, r), Ae(e, r), e;
}
function Vi(e, t, n, r) {
  var o = t.current, i = Se(), l = Ht(o);
  return n = gp(n), t.context === null ? t.context = n : t.pendingContext = n, t = xt(i, l), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Wt(o, t, l), e !== null && (nt(e, o, l, i), Go(e, o, l)), l;
}
function _i(e) {
  if (e = e.current, !e.child)
    return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function hc(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function bs(e, t) {
  hc(e, t), (e = e.alternate) && hc(e, t);
}
function Ng() {
  return null;
}
var wp = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function zs(e) {
  this._internalRoot = e;
}
Hi.prototype.render = zs.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null)
    throw Error(N(409));
  Vi(e, t, null, null);
};
Hi.prototype.unmount = zs.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    mn(function() {
      Vi(null, e, null, null);
    }), t[Ct] = null;
  }
};
function Hi(e) {
  this._internalRoot = e;
}
Hi.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Xf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Dt.length && t !== 0 && t < Dt[n].priority; n++)
      ;
    Dt.splice(n, 0, e), n === 0 && Jf(e);
  }
};
function Fs(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function Gi(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function gc() {
}
function Tg(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var i = r;
      r = function() {
        var a = _i(l);
        i.call(a);
      };
    }
    var l = yp(t, r, e, 0, null, !1, !1, "", gc);
    return e._reactRootContainer = l, e[Ct] = l.current, Ur(e.nodeType === 8 ? e.parentNode : e), mn(), l;
  }
  for (; o = e.lastChild; )
    e.removeChild(o);
  if (typeof r == "function") {
    var u = r;
    r = function() {
      var a = _i(s);
      u.call(a);
    };
  }
  var s = js(e, 0, !1, null, null, !1, !1, "", gc);
  return e._reactRootContainer = s, e[Ct] = s.current, Ur(e.nodeType === 8 ? e.parentNode : e), mn(function() {
    Vi(t, s, n, r);
  }), s;
}
function Ki(e, t, n, r, o) {
  var i = n._reactRootContainer;
  if (i) {
    var l = i;
    if (typeof o == "function") {
      var u = o;
      o = function() {
        var s = _i(l);
        u.call(s);
      };
    }
    Vi(t, l, e, o);
  } else
    l = Tg(n, t, e, o, r);
  return _i(l);
}
Qf = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = xr(t.pendingLanes);
        n !== 0 && (os(t, n | 1), Ae(t, ie()), !(V & 6) && (Zn = ie() + 500, en()));
      }
      break;
    case 13:
      mn(function() {
        var r = Et(e, 1);
        if (r !== null) {
          var o = Se();
          nt(r, e, 1, o);
        }
      }), bs(e, 1);
  }
};
is = function(e) {
  if (e.tag === 13) {
    var t = Et(e, 134217728);
    if (t !== null) {
      var n = Se();
      nt(t, e, 134217728, n);
    }
    bs(e, 134217728);
  }
};
Yf = function(e) {
  if (e.tag === 13) {
    var t = Ht(e), n = Et(e, t);
    if (n !== null) {
      var r = Se();
      nt(n, e, t, r);
    }
    bs(e, t);
  }
};
Xf = function() {
  return H;
};
Zf = function(e, t) {
  var n = H;
  try {
    return H = e, t();
  } finally {
    H = n;
  }
};
eu = function(e, t, n) {
  switch (t) {
    case "input":
      if (Kl(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; )
          n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = bi(r);
            if (!o)
              throw Error(N(90));
            Rf(r), Kl(r, o);
          }
        }
      }
      break;
    case "textarea":
      Tf(e, n);
      break;
    case "select":
      t = n.value, t != null && bn(e, !!n.multiple, t, !1);
  }
};
bf = Os;
zf = mn;
var Ag = { usingClientEntryPoint: !1, Events: [lo, Tn, bi, Df, jf, Os] }, vr = { findFiberByHostInstance: rn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Og = { bundleType: vr.bundleType, version: vr.version, rendererPackageName: vr.rendererPackageName, rendererConfig: vr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Rt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Uf(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: vr.findFiberByHostInstance || Ng, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Oo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Oo.isDisabled && Oo.supportsFiber)
    try {
      Ii = Oo.inject(Og), ft = Oo;
    } catch {
    }
}
$e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ag;
$e.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Fs(t))
    throw Error(N(200));
  return Rg(e, t, null, n);
};
$e.createRoot = function(e, t) {
  if (!Fs(e))
    throw Error(N(299));
  var n = !1, r = "", o = wp;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = js(e, 1, !1, null, null, n, !1, r, o), e[Ct] = t.current, Ur(e.nodeType === 8 ? e.parentNode : e), new zs(t);
};
$e.findDOMNode = function(e) {
  if (e == null)
    return null;
  if (e.nodeType === 1)
    return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(N(188)) : (e = Object.keys(e).join(","), Error(N(268, e)));
  return e = Uf(t), e = e === null ? null : e.stateNode, e;
};
$e.flushSync = function(e) {
  return mn(e);
};
$e.hydrate = function(e, t, n) {
  if (!Gi(t))
    throw Error(N(200));
  return Ki(null, e, t, !0, n);
};
$e.hydrateRoot = function(e, t, n) {
  if (!Fs(e))
    throw Error(N(405));
  var r = n != null && n.hydratedSources || null, o = !1, i = "", l = wp;
  if (n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (l = n.onRecoverableError)), t = yp(t, null, e, 1, n ?? null, o, !1, i, l), e[Ct] = t.current, Ur(e), r)
    for (e = 0; e < r.length; e++)
      n = r[e], o = n._getVersion, o = o(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(
        n,
        o
      );
  return new Hi(t);
};
$e.render = function(e, t, n) {
  if (!Gi(t))
    throw Error(N(200));
  return Ki(null, e, t, !1, n);
};
$e.unmountComponentAtNode = function(e) {
  if (!Gi(e))
    throw Error(N(40));
  return e._reactRootContainer ? (mn(function() {
    Ki(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Ct] = null;
    });
  }), !0) : !1;
};
$e.unstable_batchedUpdates = Os;
$e.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Gi(n))
    throw Error(N(200));
  if (e == null || e._reactInternals === void 0)
    throw Error(N(38));
  return Ki(e, t, n, !1, r);
};
$e.version = "18.3.1-next-f1338f8080-20240426";
function xp() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xp);
    } catch (e) {
      console.error(e);
    }
}
xp(), xf.exports = $e;
var Qi = xf.exports;
const Ig = /* @__PURE__ */ uf(Qi);
var $s, yc = Qi;
$s = yc.createRoot, yc.hydrateRoot;
const Lg = {
  theme: "system",
  setTheme: () => null
}, Sp = h.createContext(Lg);
function Dg({
  children: e,
  defaultTheme: t = "system",
  storageKey: n = "vite-ui-theme",
  ...r
}) {
  const [o, i] = h.useState(
    () => localStorage.getItem(n) || t
  );
  h.useEffect(() => {
    const u = window.document.documentElement;
    if (u.classList.remove("light", "dark"), o === "system") {
      const s = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      u.classList.add(s);
      return;
    }
    u.classList.add(o);
  }, [o]);
  const l = {
    theme: o,
    setTheme: (u) => {
      localStorage.setItem(n, u), i(u);
    }
  };
  return /* @__PURE__ */ C.jsx(Sp.Provider, { ...r, value: l, children: e });
}
const jg = () => {
  const e = h.useContext(Sp);
  if (e === void 0)
    throw new Error("useTheme must be used within a ThemeProvider");
  return e;
};
var bg = {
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
const zg = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Fg = (e, t) => {
  const n = h.forwardRef(
    ({ color: r = "currentColor", size: o = 24, strokeWidth: i = 2, absoluteStrokeWidth: l, children: u, ...s }, a) => h.createElement(
      "svg",
      {
        ref: a,
        ...bg,
        width: o,
        height: o,
        stroke: r,
        strokeWidth: l ? Number(i) * 24 / Number(o) : i,
        className: `lucide lucide-${zg(e)}`,
        ...s
      },
      [
        ...t.map(([f, c]) => h.createElement(f, c)),
        ...(Array.isArray(u) ? u : [u]) || []
      ]
    )
  );
  return n.displayName = `${e}`, n;
};
var Us = Fg;
const $g = Us("Monitor", [
  [
    "rect",
    { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }
  ],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
]), wc = Us("Moon", [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
]), xc = Us("Sun", [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
]);
function Sc(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
function Yi(...e) {
  return (t) => {
    let n = !1;
    const r = e.map((o) => {
      const i = Sc(o, t);
      return !n && typeof i == "function" && (n = !0), i;
    });
    if (n)
      return () => {
        for (let o = 0; o < r.length; o++) {
          const i = r[o];
          typeof i == "function" ? i() : Sc(e[o], null);
        }
      };
  };
}
function Oe(...e) {
  return h.useCallback(Yi(...e), e);
}
// @__NO_SIDE_EFFECTS__
function Xr(e) {
  const t = /* @__PURE__ */ Bg(e), n = h.forwardRef((r, o) => {
    const { children: i, ...l } = r, u = h.Children.toArray(i), s = u.find(Vg);
    if (s) {
      const a = s.props.children, f = u.map((c) => c === s ? h.Children.count(a) > 1 ? h.Children.only(null) : h.isValidElement(a) ? a.props.children : null : c);
      return /* @__PURE__ */ C.jsx(t, { ...l, ref: o, children: h.isValidElement(a) ? h.cloneElement(a, void 0, f) : null });
    }
    return /* @__PURE__ */ C.jsx(t, { ...l, ref: o, children: i });
  });
  return n.displayName = `${e}.Slot`, n;
}
var Ug = /* @__PURE__ */ Xr("Slot");
// @__NO_SIDE_EFFECTS__
function Bg(e) {
  const t = h.forwardRef((n, r) => {
    const { children: o, ...i } = n;
    if (h.isValidElement(o)) {
      const l = Gg(o), u = Hg(i, o.props);
      return o.type !== h.Fragment && (u.ref = r ? Yi(r, l) : l), h.cloneElement(o, u);
    }
    return h.Children.count(o) > 1 ? h.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var Wg = Symbol("radix.slottable");
function Vg(e) {
  return h.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Wg;
}
function Hg(e, t) {
  const n = { ...t };
  for (const r in t) {
    const o = e[r], i = t[r];
    /^on[A-Z]/.test(r) ? o && i ? n[r] = (...u) => {
      const s = i(...u);
      return o(...u), s;
    } : o && (n[r] = o) : r === "style" ? n[r] = { ...o, ...i } : r === "className" && (n[r] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...n };
}
function Gg(e) {
  var r, o;
  let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get, n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
function Cp(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number")
    r += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++)
        e[t] && (n = Cp(e[t])) && (r && (r += " "), r += n);
    } else
      for (n in e)
        e[n] && (r && (r += " "), r += n);
  return r;
}
function Ep() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++)
    (e = arguments[n]) && (t = Cp(e)) && (r && (r += " "), r += t);
  return r;
}
const Cc = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Ec = Ep, Kg = (e, t) => (n) => {
  var r;
  if ((t == null ? void 0 : t.variants) == null)
    return Ec(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
  const { variants: o, defaultVariants: i } = t, l = Object.keys(o).map((a) => {
    const f = n == null ? void 0 : n[a], c = i == null ? void 0 : i[a];
    if (f === null)
      return null;
    const d = Cc(f) || Cc(c);
    return o[a][d];
  }), u = n && Object.entries(n).reduce((a, f) => {
    let [c, d] = f;
    return d === void 0 || (a[c] = d), a;
  }, {}), s = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((a, f) => {
    let { class: c, className: d, ...y } = f;
    return Object.entries(y).every((w) => {
      let [g, S] = w;
      return Array.isArray(S) ? S.includes({
        ...i,
        ...u
      }[g]) : {
        ...i,
        ...u
      }[g] === S;
    }) ? [
      ...a,
      c,
      d
    ] : a;
  }, []);
  return Ec(e, l, s, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
};
function Qg() {
  for (var e = 0, t, n, r = ""; e < arguments.length; )
    (t = arguments[e++]) && (n = kp(t)) && (r && (r += " "), r += n);
  return r;
}
function kp(e) {
  if (typeof e == "string")
    return e;
  for (var t, n = "", r = 0; r < e.length; r++)
    e[r] && (t = kp(e[r])) && (n && (n += " "), n += t);
  return n;
}
var Bs = "-";
function Yg(e) {
  var t = Zg(e), n = e.conflictingClassGroups, r = e.conflictingClassGroupModifiers, o = r === void 0 ? {} : r;
  function i(u) {
    var s = u.split(Bs);
    return s[0] === "" && s.length !== 1 && s.shift(), _p(s, t) || Xg(u);
  }
  function l(u, s) {
    var a = n[u] || [];
    return s && o[u] ? [].concat(a, o[u]) : a;
  }
  return {
    getClassGroupId: i,
    getConflictingClassGroupIds: l
  };
}
function _p(e, t) {
  var l;
  if (e.length === 0)
    return t.classGroupId;
  var n = e[0], r = t.nextPart.get(n), o = r ? _p(e.slice(1), r) : void 0;
  if (o)
    return o;
  if (t.validators.length !== 0) {
    var i = e.join(Bs);
    return (l = t.validators.find(function(u) {
      var s = u.validator;
      return s(i);
    })) == null ? void 0 : l.classGroupId;
  }
}
var kc = /^\[(.+)\]$/;
function Xg(e) {
  if (kc.test(e)) {
    var t = kc.exec(e)[1], n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
    if (n)
      return "arbitrary.." + n;
  }
}
function Zg(e) {
  var t = e.theme, n = e.prefix, r = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  }, o = qg(Object.entries(e.classGroups), n);
  return o.forEach(function(i) {
    var l = i[0], u = i[1];
    Iu(u, r, l, t);
  }), r;
}
function Iu(e, t, n, r) {
  e.forEach(function(o) {
    if (typeof o == "string") {
      var i = o === "" ? t : _c(t, o);
      i.classGroupId = n;
      return;
    }
    if (typeof o == "function") {
      if (Jg(o)) {
        Iu(o(r), t, n, r);
        return;
      }
      t.validators.push({
        validator: o,
        classGroupId: n
      });
      return;
    }
    Object.entries(o).forEach(function(l) {
      var u = l[0], s = l[1];
      Iu(s, _c(t, u), n, r);
    });
  });
}
function _c(e, t) {
  var n = e;
  return t.split(Bs).forEach(function(r) {
    n.nextPart.has(r) || n.nextPart.set(r, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), n = n.nextPart.get(r);
  }), n;
}
function Jg(e) {
  return e.isThemeGetter;
}
function qg(e, t) {
  return t ? e.map(function(n) {
    var r = n[0], o = n[1], i = o.map(function(l) {
      return typeof l == "string" ? t + l : typeof l == "object" ? Object.fromEntries(Object.entries(l).map(function(u) {
        var s = u[0], a = u[1];
        return [t + s, a];
      })) : l;
    });
    return [r, i];
  }) : e;
}
function ey(e) {
  if (e < 1)
    return {
      get: function() {
      },
      set: function() {
      }
    };
  var t = 0, n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  function o(i, l) {
    n.set(i, l), t++, t > e && (t = 0, r = n, n = /* @__PURE__ */ new Map());
  }
  return {
    get: function(l) {
      var u = n.get(l);
      if (u !== void 0)
        return u;
      if ((u = r.get(l)) !== void 0)
        return o(l, u), u;
    },
    set: function(l, u) {
      n.has(l) ? n.set(l, u) : o(l, u);
    }
  };
}
var Pp = "!";
function ty(e) {
  var t = e.separator || ":", n = t.length === 1, r = t[0], o = t.length;
  return function(l) {
    for (var u = [], s = 0, a = 0, f, c = 0; c < l.length; c++) {
      var d = l[c];
      if (s === 0) {
        if (d === r && (n || l.slice(c, c + o) === t)) {
          u.push(l.slice(a, c)), a = c + o;
          continue;
        }
        if (d === "/") {
          f = c;
          continue;
        }
      }
      d === "[" ? s++ : d === "]" && s--;
    }
    var y = u.length === 0 ? l : l.substring(a), w = y.startsWith(Pp), g = w ? y.substring(1) : y, S = f && f > a ? f - a : void 0;
    return {
      modifiers: u,
      hasImportantModifier: w,
      baseClassName: g,
      maybePostfixModifierPosition: S
    };
  };
}
function ny(e) {
  if (e.length <= 1)
    return e;
  var t = [], n = [];
  return e.forEach(function(r) {
    var o = r[0] === "[";
    o ? (t.push.apply(t, n.sort().concat([r])), n = []) : n.push(r);
  }), t.push.apply(t, n.sort()), t;
}
function ry(e) {
  return {
    cache: ey(e.cacheSize),
    splitModifiers: ty(e),
    ...Yg(e)
  };
}
var oy = /\s+/;
function iy(e, t) {
  var n = t.splitModifiers, r = t.getClassGroupId, o = t.getConflictingClassGroupIds, i = /* @__PURE__ */ new Set();
  return e.trim().split(oy).map(function(l) {
    var u = n(l), s = u.modifiers, a = u.hasImportantModifier, f = u.baseClassName, c = u.maybePostfixModifierPosition, d = r(c ? f.substring(0, c) : f), y = !!c;
    if (!d) {
      if (!c)
        return {
          isTailwindClass: !1,
          originalClassName: l
        };
      if (d = r(f), !d)
        return {
          isTailwindClass: !1,
          originalClassName: l
        };
      y = !1;
    }
    var w = ny(s).join(":"), g = a ? w + Pp : w;
    return {
      isTailwindClass: !0,
      modifierId: g,
      classGroupId: d,
      originalClassName: l,
      hasPostfixModifier: y
    };
  }).reverse().filter(function(l) {
    if (!l.isTailwindClass)
      return !0;
    var u = l.modifierId, s = l.classGroupId, a = l.hasPostfixModifier, f = u + s;
    return i.has(f) ? !1 : (i.add(f), o(s, a).forEach(function(c) {
      return i.add(u + c);
    }), !0);
  }).reverse().map(function(l) {
    return l.originalClassName;
  }).join(" ");
}
function ly() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  var r, o, i, l = u;
  function u(a) {
    var f = t[0], c = t.slice(1), d = c.reduce(function(y, w) {
      return w(y);
    }, f());
    return r = ry(d), o = r.cache.get, i = r.cache.set, l = s, s(a);
  }
  function s(a) {
    var f = o(a);
    if (f)
      return f;
    var c = iy(a, r);
    return i(a, c), c;
  }
  return function() {
    return l(Qg.apply(null, arguments));
  };
}
function Y(e) {
  var t = function(r) {
    return r[e] || [];
  };
  return t.isThemeGetter = !0, t;
}
var Mp = /^\[(?:([a-z-]+):)?(.+)\]$/i, uy = /^\d+\/\d+$/, sy = /* @__PURE__ */ new Set(["px", "full", "screen"]), ay = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, cy = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, fy = /^-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
function Ze(e) {
  return un(e) || sy.has(e) || uy.test(e) || Lu(e);
}
function Lu(e) {
  return yn(e, "length", gy);
}
function dy(e) {
  return yn(e, "size", Rp);
}
function py(e) {
  return yn(e, "position", Rp);
}
function my(e) {
  return yn(e, "url", yy);
}
function Io(e) {
  return yn(e, "number", un);
}
function un(e) {
  return !Number.isNaN(Number(e));
}
function vy(e) {
  return e.endsWith("%") && un(e.slice(0, -1));
}
function hr(e) {
  return Pc(e) || yn(e, "number", Pc);
}
function F(e) {
  return Mp.test(e);
}
function gr() {
  return !0;
}
function At(e) {
  return ay.test(e);
}
function hy(e) {
  return yn(e, "", wy);
}
function yn(e, t, n) {
  var r = Mp.exec(e);
  return r ? r[1] ? r[1] === t : n(r[2]) : !1;
}
function gy(e) {
  return cy.test(e);
}
function Rp() {
  return !1;
}
function yy(e) {
  return e.startsWith("url(");
}
function Pc(e) {
  return Number.isInteger(Number(e));
}
function wy(e) {
  return fy.test(e);
}
function xy() {
  var e = Y("colors"), t = Y("spacing"), n = Y("blur"), r = Y("brightness"), o = Y("borderColor"), i = Y("borderRadius"), l = Y("borderSpacing"), u = Y("borderWidth"), s = Y("contrast"), a = Y("grayscale"), f = Y("hueRotate"), c = Y("invert"), d = Y("gap"), y = Y("gradientColorStops"), w = Y("gradientColorStopPositions"), g = Y("inset"), S = Y("margin"), m = Y("opacity"), p = Y("padding"), v = Y("saturate"), x = Y("scale"), E = Y("sepia"), P = Y("skew"), k = Y("space"), R = Y("translate"), I = function() {
    return ["auto", "contain", "none"];
  }, T = function() {
    return ["auto", "hidden", "clip", "visible", "scroll"];
  }, b = function() {
    return ["auto", F, t];
  }, L = function() {
    return [F, t];
  }, W = function() {
    return ["", Ze];
  }, $ = function() {
    return ["auto", un, F];
  }, re = function() {
    return ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"];
  }, j = function() {
    return ["solid", "dashed", "dotted", "double", "none"];
  }, G = function() {
    return ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity", "plus-lighter"];
  }, _ = function() {
    return ["start", "end", "center", "between", "around", "evenly", "stretch"];
  }, M = function() {
    return ["", "0", F];
  }, O = function() {
    return ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"];
  }, D = function() {
    return [un, Io];
  }, U = function() {
    return [un, F];
  };
  return {
    cacheSize: 500,
    theme: {
      colors: [gr],
      spacing: [Ze],
      blur: ["none", "", At, F],
      brightness: D(),
      borderColor: [e],
      borderRadius: ["none", "", "full", At, F],
      borderSpacing: L(),
      borderWidth: W(),
      contrast: D(),
      grayscale: M(),
      hueRotate: U(),
      invert: M(),
      gap: L(),
      gradientColorStops: [e],
      gradientColorStopPositions: [vy, Lu],
      inset: b(),
      margin: b(),
      opacity: D(),
      padding: L(),
      saturate: D(),
      scale: D(),
      sepia: M(),
      skew: U(),
      space: L(),
      translate: L()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", F]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [At]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": O()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": O()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: [].concat(re(), [F])
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: T()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": T()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": T()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: I()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": I()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": I()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: [g]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [g]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [g]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [g]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [g]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [g]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [g]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [g]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [g]
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: ["auto", hr]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: b()
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["wrap", "wrap-reverse", "nowrap"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: ["1", "auto", "initial", "none", F]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: M()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: M()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", hr]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [gr]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", hr]
        }, F]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": $()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": $()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [gr]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [hr]
        }, F]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": $()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": $()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": ["auto", "min", "max", "fr", F]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", F]
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: [d]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [d]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [d]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal"].concat(_())
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": ["start", "end", "center", "stretch"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", "start", "end", "center", "stretch"]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal"].concat(_(), ["baseline"])
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", "start", "end", "center", "stretch", "baseline"]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": [].concat(_(), ["baseline"])
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", "start", "end", "center", "stretch"]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: [p]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [p]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [p]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [p]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [p]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [p]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [p]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [p]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [p]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [S]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [S]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [S]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [S]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [S]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [S]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [S]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [S]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [S]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [k]
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/space
       */
      "space-y": [{
        "space-y": [k]
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-y-reverse": ["space-y-reverse"],
      // Sizing
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: ["auto", "min", "max", "fit", F, t]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": ["min", "max", "fit", F, Ze]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": ["0", "none", "full", "min", "max", "fit", "prose", {
          screen: [At]
        }, At, F]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [F, t, "auto", "min", "max", "fit"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["min", "max", "fit", F, Ze]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [F, t, "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", At, Lu]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Io]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [gr]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractons"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", F]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", un, Io]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", F, Ze]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", F]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", F]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: [e]
      }],
      /**
       * Placeholder Opacity
       * @see https://tailwindcss.com/docs/placeholder-opacity
       */
      "placeholder-opacity": [{
        "placeholder-opacity": [m]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: [e]
      }],
      /**
       * Text Opacity
       * @see https://tailwindcss.com/docs/text-opacity
       */
      "text-opacity": [{
        "text-opacity": [m]
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [].concat(j(), ["wavy"])
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", Ze]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", F, Ze]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: [e]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: L()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", F]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", F]
      }],
      // Backgrounds
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Opacity
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/background-opacity
       */
      "bg-opacity": [{
        "bg-opacity": [m]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: [].concat(re(), [py])
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ["no-repeat", {
          repeat: ["", "x", "y", "round", "space"]
        }]
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: ["auto", "cover", "contain", dy]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, my]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: [e]
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: [w]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [w]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [w]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [y]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [y]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [y]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [i]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [i]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [i]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [i]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [i]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [i]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [i]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [i]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [i]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [i]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [i]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [i]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [i]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [i]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [i]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [u]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [u]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [u]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [u]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [u]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [u]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [u]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [u]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [u]
      }],
      /**
       * Border Opacity
       * @see https://tailwindcss.com/docs/border-opacity
       */
      "border-opacity": [{
        "border-opacity": [m]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [].concat(j(), ["hidden"])
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [u]
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y": [{
        "divide-y": [u]
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Divide Opacity
       * @see https://tailwindcss.com/docs/divide-opacity
       */
      "divide-opacity": [{
        "divide-opacity": [m]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: j()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [o]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [o]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [o]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [o]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [o]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [o]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [o]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [o]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [""].concat(j())
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [F, Ze]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [Ze]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: [e]
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w": [{
        ring: W()
      }],
      /**
       * Ring Width Inset
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/ring-color
       */
      "ring-color": [{
        ring: [e]
      }],
      /**
       * Ring Opacity
       * @see https://tailwindcss.com/docs/ring-opacity
       */
      "ring-opacity": [{
        "ring-opacity": [m]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [Ze]
      }],
      /**
       * Ring Offset Color
       * @see https://tailwindcss.com/docs/ring-offset-color
       */
      "ring-offset-color": [{
        "ring-offset": [e]
      }],
      // Effects
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: ["", "inner", "none", At, hy]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [gr]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [m]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": G()
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": G()
      }],
      // Filters
      /**
       * Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: ["", "none"]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: [n]
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [r]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [s]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", At, F]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [a]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [f]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: [c]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [v]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [E]
      }],
      /**
       * Backdrop Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": ["", "none"]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": [n]
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [r]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [s]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [a]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [f]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": [c]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [m]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [v]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [E]
      }],
      // Tables
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": [l]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [l]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [l]
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // Transitions and Animation
      /**
       * Tranisition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", F]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: U()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", F]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: U()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", F]
      }],
      // Transforms
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: ["", "gpu", "none"]
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: [x]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [x]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [x]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [hr, F]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [R]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [R]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [P]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [P]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", F]
      }],
      // Interactivity
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: ["auto", e]
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: ["appearance-none"],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", F]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: [e]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["none", "auto"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "y", "x", ""]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": L()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": L()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": L()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": L()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": L()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": L()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": L()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": L()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": L()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": L()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": L()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": L()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": L()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": L()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": L()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": L()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": L()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": L()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "pinch-zoom", "manipulation", {
          pan: ["x", "left", "right", "y", "up", "down"]
        }]
      }],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", F]
      }],
      // SVG
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: [e, "none"]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [Ze, Io]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: [e, "none"]
      }],
      // Accessibility
      /**
       * Screen Readers
       * @see https://tailwindcss.com/docs/screen-readers
       */
      sr: ["sr-only", "not-sr-only"]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    }
  };
}
var Sy = /* @__PURE__ */ ly(xy);
function Ws(...e) {
  return Sy(Ep(e));
}
const Cy = Kg(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
), Np = h.forwardRef(({ className: e, variant: t, size: n, asChild: r = !1, ...o }, i) => {
  const l = r ? Ug : "button";
  return /* @__PURE__ */ C.jsx(
    l,
    {
      "data-slot": "button",
      className: Ws(Cy({ variant: t, size: n, className: e })),
      ref: i,
      ...o
    }
  );
});
Np.displayName = "Button";
function B(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return function(o) {
    if (e == null || e(o), n === !1 || !o.defaultPrevented)
      return t == null ? void 0 : t(o);
  };
}
function so(e, t = []) {
  let n = [];
  function r(i, l) {
    const u = h.createContext(l), s = n.length;
    n = [...n, l];
    const a = (c) => {
      var m;
      const { scope: d, children: y, ...w } = c, g = ((m = d == null ? void 0 : d[e]) == null ? void 0 : m[s]) || u, S = h.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ C.jsx(g.Provider, { value: S, children: y });
    };
    a.displayName = i + "Provider";
    function f(c, d) {
      var g;
      const y = ((g = d == null ? void 0 : d[e]) == null ? void 0 : g[s]) || u, w = h.useContext(y);
      if (w)
        return w;
      if (l !== void 0)
        return l;
      throw new Error(`\`${c}\` must be used within \`${i}\``);
    }
    return [a, f];
  }
  const o = () => {
    const i = n.map((l) => h.createContext(l));
    return function(u) {
      const s = (u == null ? void 0 : u[e]) || i;
      return h.useMemo(
        () => ({ [`__scope${e}`]: { ...u, [e]: s } }),
        [u, s]
      );
    };
  };
  return o.scopeName = e, [r, Ey(o, ...t)];
}
function Ey(...e) {
  const t = e[0];
  if (e.length === 1)
    return t;
  const n = () => {
    const r = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function(i) {
      const l = r.reduce((u, { useScope: s, scopeName: a }) => {
        const c = s(i)[`__scope${a}`];
        return { ...u, ...c };
      }, {});
      return h.useMemo(() => ({ [`__scope${t.scopeName}`]: l }), [l]);
    };
  };
  return n.scopeName = t.scopeName, n;
}
var Yt = globalThis != null && globalThis.document ? h.useLayoutEffect : () => {
}, ky = yf[" useInsertionEffect ".trim().toString()] || Yt;
function Tp({
  prop: e,
  defaultProp: t,
  onChange: n = () => {
  },
  caller: r
}) {
  const [o, i, l] = _y({
    defaultProp: t,
    onChange: n
  }), u = e !== void 0, s = u ? e : o;
  {
    const f = h.useRef(e !== void 0);
    h.useEffect(() => {
      const c = f.current;
      c !== u && console.warn(
        `${r} is changing from ${c ? "controlled" : "uncontrolled"} to ${u ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
      ), f.current = u;
    }, [u, r]);
  }
  const a = h.useCallback(
    (f) => {
      var c;
      if (u) {
        const d = Py(f) ? f(e) : f;
        d !== e && ((c = l.current) == null || c.call(l, d));
      } else
        i(f);
    },
    [u, e, i, l]
  );
  return [s, a];
}
function _y({
  defaultProp: e,
  onChange: t
}) {
  const [n, r] = h.useState(e), o = h.useRef(n), i = h.useRef(t);
  return ky(() => {
    i.current = t;
  }, [t]), h.useEffect(() => {
    var l;
    o.current !== n && ((l = i.current) == null || l.call(i, n), o.current = n);
  }, [n, o]), [n, r, i];
}
function Py(e) {
  return typeof e == "function";
}
var My = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], ke = My.reduce((e, t) => {
  const n = /* @__PURE__ */ Xr(`Primitive.${t}`), r = h.forwardRef((o, i) => {
    const { asChild: l, ...u } = o, s = l ? n : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ C.jsx(s, { ...u, ref: i });
  });
  return r.displayName = `Primitive.${t}`, { ...e, [t]: r };
}, {});
function Ap(e, t) {
  e && Qi.flushSync(() => e.dispatchEvent(t));
}
function Op(e) {
  const t = e + "CollectionProvider", [n, r] = so(t), [o, i] = n(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), l = (g) => {
    const { scope: S, children: m } = g, p = K.useRef(null), v = K.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ C.jsx(o, { scope: S, itemMap: v, collectionRef: p, children: m });
  };
  l.displayName = t;
  const u = e + "CollectionSlot", s = /* @__PURE__ */ Xr(u), a = K.forwardRef(
    (g, S) => {
      const { scope: m, children: p } = g, v = i(u, m), x = Oe(S, v.collectionRef);
      return /* @__PURE__ */ C.jsx(s, { ref: x, children: p });
    }
  );
  a.displayName = u;
  const f = e + "CollectionItemSlot", c = "data-radix-collection-item", d = /* @__PURE__ */ Xr(f), y = K.forwardRef(
    (g, S) => {
      const { scope: m, children: p, ...v } = g, x = K.useRef(null), E = Oe(S, x), P = i(f, m);
      return K.useEffect(() => (P.itemMap.set(x, { ref: x, ...v }), () => void P.itemMap.delete(x))), /* @__PURE__ */ C.jsx(d, { [c]: "", ref: E, children: p });
    }
  );
  y.displayName = f;
  function w(g) {
    const S = i(e + "CollectionConsumer", g);
    return K.useCallback(() => {
      const p = S.collectionRef.current;
      if (!p)
        return [];
      const v = Array.from(p.querySelectorAll(`[${c}]`));
      return Array.from(S.itemMap.values()).sort(
        (P, k) => v.indexOf(P.ref.current) - v.indexOf(k.ref.current)
      );
    }, [S.collectionRef, S.itemMap]);
  }
  return [
    { Provider: l, Slot: a, ItemSlot: y },
    w,
    r
  ];
}
var Ry = h.createContext(void 0);
function Ip(e) {
  const t = h.useContext(Ry);
  return e || t || "ltr";
}
function _t(e) {
  const t = h.useRef(e);
  return h.useEffect(() => {
    t.current = e;
  }), h.useMemo(() => (...n) => {
    var r;
    return (r = t.current) == null ? void 0 : r.call(t, ...n);
  }, []);
}
function Ny(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = _t(e);
  h.useEffect(() => {
    const r = (o) => {
      o.key === "Escape" && n(o);
    };
    return t.addEventListener("keydown", r, { capture: !0 }), () => t.removeEventListener("keydown", r, { capture: !0 });
  }, [n, t]);
}
var Ty = "DismissableLayer", Du = "dismissableLayer.update", Ay = "dismissableLayer.pointerDownOutside", Oy = "dismissableLayer.focusOutside", Mc, Lp = h.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), Dp = h.forwardRef(
  (e, t) => {
    const {
      disableOutsidePointerEvents: n = !1,
      onEscapeKeyDown: r,
      onPointerDownOutside: o,
      onFocusOutside: i,
      onInteractOutside: l,
      onDismiss: u,
      ...s
    } = e, a = h.useContext(Lp), [f, c] = h.useState(null), d = (f == null ? void 0 : f.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, y] = h.useState({}), w = Oe(t, (k) => c(k)), g = Array.from(a.layers), [S] = [...a.layersWithOutsidePointerEventsDisabled].slice(-1), m = g.indexOf(S), p = f ? g.indexOf(f) : -1, v = a.layersWithOutsidePointerEventsDisabled.size > 0, x = p >= m, E = Dy((k) => {
      const R = k.target, I = [...a.branches].some((T) => T.contains(R));
      !x || I || (o == null || o(k), l == null || l(k), k.defaultPrevented || u == null || u());
    }, d), P = jy((k) => {
      const R = k.target;
      [...a.branches].some((T) => T.contains(R)) || (i == null || i(k), l == null || l(k), k.defaultPrevented || u == null || u());
    }, d);
    return Ny((k) => {
      p === a.layers.size - 1 && (r == null || r(k), !k.defaultPrevented && u && (k.preventDefault(), u()));
    }, d), h.useEffect(() => {
      if (f)
        return n && (a.layersWithOutsidePointerEventsDisabled.size === 0 && (Mc = d.body.style.pointerEvents, d.body.style.pointerEvents = "none"), a.layersWithOutsidePointerEventsDisabled.add(f)), a.layers.add(f), Rc(), () => {
          n && a.layersWithOutsidePointerEventsDisabled.size === 1 && (d.body.style.pointerEvents = Mc);
        };
    }, [f, d, n, a]), h.useEffect(() => () => {
      f && (a.layers.delete(f), a.layersWithOutsidePointerEventsDisabled.delete(f), Rc());
    }, [f, a]), h.useEffect(() => {
      const k = () => y({});
      return document.addEventListener(Du, k), () => document.removeEventListener(Du, k);
    }, []), /* @__PURE__ */ C.jsx(
      ke.div,
      {
        ...s,
        ref: w,
        style: {
          pointerEvents: v ? x ? "auto" : "none" : void 0,
          ...e.style
        },
        onFocusCapture: B(e.onFocusCapture, P.onFocusCapture),
        onBlurCapture: B(e.onBlurCapture, P.onBlurCapture),
        onPointerDownCapture: B(
          e.onPointerDownCapture,
          E.onPointerDownCapture
        )
      }
    );
  }
);
Dp.displayName = Ty;
var Iy = "DismissableLayerBranch", Ly = h.forwardRef((e, t) => {
  const n = h.useContext(Lp), r = h.useRef(null), o = Oe(t, r);
  return h.useEffect(() => {
    const i = r.current;
    if (i)
      return n.branches.add(i), () => {
        n.branches.delete(i);
      };
  }, [n.branches]), /* @__PURE__ */ C.jsx(ke.div, { ...e, ref: o });
});
Ly.displayName = Iy;
function Dy(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = _t(e), r = h.useRef(!1), o = h.useRef(() => {
  });
  return h.useEffect(() => {
    const i = (u) => {
      if (u.target && !r.current) {
        let s = function() {
          jp(
            Ay,
            n,
            a,
            { discrete: !0 }
          );
        };
        const a = { originalEvent: u };
        u.pointerType === "touch" ? (t.removeEventListener("click", o.current), o.current = s, t.addEventListener("click", o.current, { once: !0 })) : s();
      } else
        t.removeEventListener("click", o.current);
      r.current = !1;
    }, l = window.setTimeout(() => {
      t.addEventListener("pointerdown", i);
    }, 0);
    return () => {
      window.clearTimeout(l), t.removeEventListener("pointerdown", i), t.removeEventListener("click", o.current);
    };
  }, [t, n]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => r.current = !0
  };
}
function jy(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = _t(e), r = h.useRef(!1);
  return h.useEffect(() => {
    const o = (i) => {
      i.target && !r.current && jp(Oy, n, { originalEvent: i }, {
        discrete: !1
      });
    };
    return t.addEventListener("focusin", o), () => t.removeEventListener("focusin", o);
  }, [t, n]), {
    onFocusCapture: () => r.current = !0,
    onBlurCapture: () => r.current = !1
  };
}
function Rc() {
  const e = new CustomEvent(Du);
  document.dispatchEvent(e);
}
function jp(e, t, n, { discrete: r }) {
  const o = n.originalEvent.target, i = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }), r ? Ap(o, i) : o.dispatchEvent(i);
}
var Tl = 0;
function by() {
  h.useEffect(() => {
    const e = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", e[0] ?? Nc()), document.body.insertAdjacentElement("beforeend", e[1] ?? Nc()), Tl++, () => {
      Tl === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((t) => t.remove()), Tl--;
    };
  }, []);
}
function Nc() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
var Al = "focusScope.autoFocusOnMount", Ol = "focusScope.autoFocusOnUnmount", Tc = { bubbles: !1, cancelable: !0 }, zy = "FocusScope", bp = h.forwardRef((e, t) => {
  const {
    loop: n = !1,
    trapped: r = !1,
    onMountAutoFocus: o,
    onUnmountAutoFocus: i,
    ...l
  } = e, [u, s] = h.useState(null), a = _t(o), f = _t(i), c = h.useRef(null), d = Oe(t, (g) => s(g)), y = h.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  h.useEffect(() => {
    if (r) {
      let g = function(v) {
        if (y.paused || !u)
          return;
        const x = v.target;
        u.contains(x) ? c.current = x : Ot(c.current, { select: !0 });
      }, S = function(v) {
        if (y.paused || !u)
          return;
        const x = v.relatedTarget;
        x !== null && (u.contains(x) || Ot(c.current, { select: !0 }));
      }, m = function(v) {
        if (document.activeElement === document.body)
          for (const E of v)
            E.removedNodes.length > 0 && Ot(u);
      };
      document.addEventListener("focusin", g), document.addEventListener("focusout", S);
      const p = new MutationObserver(m);
      return u && p.observe(u, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", g), document.removeEventListener("focusout", S), p.disconnect();
      };
    }
  }, [r, u, y.paused]), h.useEffect(() => {
    if (u) {
      Oc.add(y);
      const g = document.activeElement;
      if (!u.contains(g)) {
        const m = new CustomEvent(Al, Tc);
        u.addEventListener(Al, a), u.dispatchEvent(m), m.defaultPrevented || (Fy(Vy(zp(u)), { select: !0 }), document.activeElement === g && Ot(u));
      }
      return () => {
        u.removeEventListener(Al, a), setTimeout(() => {
          const m = new CustomEvent(Ol, Tc);
          u.addEventListener(Ol, f), u.dispatchEvent(m), m.defaultPrevented || Ot(g ?? document.body, { select: !0 }), u.removeEventListener(Ol, f), Oc.remove(y);
        }, 0);
      };
    }
  }, [u, a, f, y]);
  const w = h.useCallback(
    (g) => {
      if (!n && !r || y.paused)
        return;
      const S = g.key === "Tab" && !g.altKey && !g.ctrlKey && !g.metaKey, m = document.activeElement;
      if (S && m) {
        const p = g.currentTarget, [v, x] = $y(p);
        v && x ? !g.shiftKey && m === x ? (g.preventDefault(), n && Ot(v, { select: !0 })) : g.shiftKey && m === v && (g.preventDefault(), n && Ot(x, { select: !0 })) : m === p && g.preventDefault();
      }
    },
    [n, r, y.paused]
  );
  return /* @__PURE__ */ C.jsx(ke.div, { tabIndex: -1, ...l, ref: d, onKeyDown: w });
});
bp.displayName = zy;
function Fy(e, { select: t = !1 } = {}) {
  const n = document.activeElement;
  for (const r of e)
    if (Ot(r, { select: t }), document.activeElement !== n)
      return;
}
function $y(e) {
  const t = zp(e), n = Ac(t, e), r = Ac(t.reverse(), e);
  return [n, r];
}
function zp(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (r) => {
      const o = r.tagName === "INPUT" && r.type === "hidden";
      return r.disabled || r.hidden || o ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; n.nextNode(); )
    t.push(n.currentNode);
  return t;
}
function Ac(e, t) {
  for (const n of e)
    if (!Uy(n, { upTo: t }))
      return n;
}
function Uy(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden")
    return !0;
  for (; e; ) {
    if (t !== void 0 && e === t)
      return !1;
    if (getComputedStyle(e).display === "none")
      return !0;
    e = e.parentElement;
  }
  return !1;
}
function By(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function Ot(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = document.activeElement;
    e.focus({ preventScroll: !0 }), e !== n && By(e) && t && e.select();
  }
}
var Oc = Wy();
function Wy() {
  let e = [];
  return {
    add(t) {
      const n = e[0];
      t !== n && (n == null || n.pause()), e = Ic(e, t), e.unshift(t);
    },
    remove(t) {
      var n;
      e = Ic(e, t), (n = e[0]) == null || n.resume();
    }
  };
}
function Ic(e, t) {
  const n = [...e], r = n.indexOf(t);
  return r !== -1 && n.splice(r, 1), n;
}
function Vy(e) {
  return e.filter((t) => t.tagName !== "A");
}
var Hy = yf[" useId ".trim().toString()] || (() => {
}), Gy = 0;
function ju(e) {
  const [t, n] = h.useState(Hy());
  return Yt(() => {
    e || n((r) => r ?? String(Gy++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
const Ky = ["top", "right", "bottom", "left"], Xt = Math.min, De = Math.max, Pi = Math.round, Lo = Math.floor, pt = (e) => ({
  x: e,
  y: e
}), Qy = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
}, Yy = {
  start: "end",
  end: "start"
};
function bu(e, t, n) {
  return De(e, Xt(t, n));
}
function Pt(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Mt(e) {
  return e.split("-")[0];
}
function nr(e) {
  return e.split("-")[1];
}
function Vs(e) {
  return e === "x" ? "y" : "x";
}
function Hs(e) {
  return e === "y" ? "height" : "width";
}
const Xy = /* @__PURE__ */ new Set(["top", "bottom"]);
function ct(e) {
  return Xy.has(Mt(e)) ? "y" : "x";
}
function Gs(e) {
  return Vs(ct(e));
}
function Zy(e, t, n) {
  n === void 0 && (n = !1);
  const r = nr(e), o = Gs(e), i = Hs(o);
  let l = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (l = Mi(l)), [l, Mi(l)];
}
function Jy(e) {
  const t = Mi(e);
  return [zu(e), t, zu(t)];
}
function zu(e) {
  return e.replace(/start|end/g, (t) => Yy[t]);
}
const Lc = ["left", "right"], Dc = ["right", "left"], qy = ["top", "bottom"], e0 = ["bottom", "top"];
function t0(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? Dc : Lc : t ? Lc : Dc;
    case "left":
    case "right":
      return t ? qy : e0;
    default:
      return [];
  }
}
function n0(e, t, n, r) {
  const o = nr(e);
  let i = t0(Mt(e), n === "start", r);
  return o && (i = i.map((l) => l + "-" + o), t && (i = i.concat(i.map(zu)))), i;
}
function Mi(e) {
  return e.replace(/left|right|bottom|top/g, (t) => Qy[t]);
}
function r0(e) {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    ...e
  };
}
function Fp(e) {
  return typeof e != "number" ? r0(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Ri(e) {
  const {
    x: t,
    y: n,
    width: r,
    height: o
  } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n
  };
}
function jc(e, t, n) {
  let {
    reference: r,
    floating: o
  } = e;
  const i = ct(t), l = Gs(t), u = Hs(l), s = Mt(t), a = i === "y", f = r.x + r.width / 2 - o.width / 2, c = r.y + r.height / 2 - o.height / 2, d = r[u] / 2 - o[u] / 2;
  let y;
  switch (s) {
    case "top":
      y = {
        x: f,
        y: r.y - o.height
      };
      break;
    case "bottom":
      y = {
        x: f,
        y: r.y + r.height
      };
      break;
    case "right":
      y = {
        x: r.x + r.width,
        y: c
      };
      break;
    case "left":
      y = {
        x: r.x - o.width,
        y: c
      };
      break;
    default:
      y = {
        x: r.x,
        y: r.y
      };
  }
  switch (nr(t)) {
    case "start":
      y[l] -= d * (n && a ? -1 : 1);
      break;
    case "end":
      y[l] += d * (n && a ? -1 : 1);
      break;
  }
  return y;
}
const o0 = async (e, t, n) => {
  const {
    placement: r = "bottom",
    strategy: o = "absolute",
    middleware: i = [],
    platform: l
  } = n, u = i.filter(Boolean), s = await (l.isRTL == null ? void 0 : l.isRTL(t));
  let a = await l.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: f,
    y: c
  } = jc(a, r, s), d = r, y = {}, w = 0;
  for (let g = 0; g < u.length; g++) {
    const {
      name: S,
      fn: m
    } = u[g], {
      x: p,
      y: v,
      data: x,
      reset: E
    } = await m({
      x: f,
      y: c,
      initialPlacement: r,
      placement: d,
      strategy: o,
      middlewareData: y,
      rects: a,
      platform: l,
      elements: {
        reference: e,
        floating: t
      }
    });
    f = p ?? f, c = v ?? c, y = {
      ...y,
      [S]: {
        ...y[S],
        ...x
      }
    }, E && w <= 50 && (w++, typeof E == "object" && (E.placement && (d = E.placement), E.rects && (a = E.rects === !0 ? await l.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : E.rects), {
      x: f,
      y: c
    } = jc(a, d, s)), g = -1);
  }
  return {
    x: f,
    y: c,
    placement: d,
    strategy: o,
    middlewareData: y
  };
};
async function Zr(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: r,
    y: o,
    platform: i,
    rects: l,
    elements: u,
    strategy: s
  } = e, {
    boundary: a = "clippingAncestors",
    rootBoundary: f = "viewport",
    elementContext: c = "floating",
    altBoundary: d = !1,
    padding: y = 0
  } = Pt(t, e), w = Fp(y), S = u[d ? c === "floating" ? "reference" : "floating" : c], m = Ri(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(S))) == null || n ? S : S.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(u.floating)),
    boundary: a,
    rootBoundary: f,
    strategy: s
  })), p = c === "floating" ? {
    x: r,
    y: o,
    width: l.floating.width,
    height: l.floating.height
  } : l.reference, v = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(u.floating)), x = await (i.isElement == null ? void 0 : i.isElement(v)) ? await (i.getScale == null ? void 0 : i.getScale(v)) || {
    x: 1,
    y: 1
  } : {
    x: 1,
    y: 1
  }, E = Ri(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: u,
    rect: p,
    offsetParent: v,
    strategy: s
  }) : p);
  return {
    top: (m.top - E.top + w.top) / x.y,
    bottom: (E.bottom - m.bottom + w.bottom) / x.y,
    left: (m.left - E.left + w.left) / x.x,
    right: (E.right - m.right + w.right) / x.x
  };
}
const i0 = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: n,
      y: r,
      placement: o,
      rects: i,
      platform: l,
      elements: u,
      middlewareData: s
    } = t, {
      element: a,
      padding: f = 0
    } = Pt(e, t) || {};
    if (a == null)
      return {};
    const c = Fp(f), d = {
      x: n,
      y: r
    }, y = Gs(o), w = Hs(y), g = await l.getDimensions(a), S = y === "y", m = S ? "top" : "left", p = S ? "bottom" : "right", v = S ? "clientHeight" : "clientWidth", x = i.reference[w] + i.reference[y] - d[y] - i.floating[w], E = d[y] - i.reference[y], P = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(a));
    let k = P ? P[v] : 0;
    (!k || !await (l.isElement == null ? void 0 : l.isElement(P))) && (k = u.floating[v] || i.floating[w]);
    const R = x / 2 - E / 2, I = k / 2 - g[w] / 2 - 1, T = Xt(c[m], I), b = Xt(c[p], I), L = T, W = k - g[w] - b, $ = k / 2 - g[w] / 2 + R, re = bu(L, $, W), j = !s.arrow && nr(o) != null && $ !== re && i.reference[w] / 2 - ($ < L ? T : b) - g[w] / 2 < 0, G = j ? $ < L ? $ - L : $ - W : 0;
    return {
      [y]: d[y] + G,
      data: {
        [y]: re,
        centerOffset: $ - re - G,
        ...j && {
          alignmentOffset: G
        }
      },
      reset: j
    };
  }
}), l0 = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: o,
        middlewareData: i,
        rects: l,
        initialPlacement: u,
        platform: s,
        elements: a
      } = t, {
        mainAxis: f = !0,
        crossAxis: c = !0,
        fallbackPlacements: d,
        fallbackStrategy: y = "bestFit",
        fallbackAxisSideDirection: w = "none",
        flipAlignment: g = !0,
        ...S
      } = Pt(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const m = Mt(o), p = ct(u), v = Mt(u) === u, x = await (s.isRTL == null ? void 0 : s.isRTL(a.floating)), E = d || (v || !g ? [Mi(u)] : Jy(u)), P = w !== "none";
      !d && P && E.push(...n0(u, g, w, x));
      const k = [u, ...E], R = await Zr(t, S), I = [];
      let T = ((r = i.flip) == null ? void 0 : r.overflows) || [];
      if (f && I.push(R[m]), c) {
        const $ = Zy(o, l, x);
        I.push(R[$[0]], R[$[1]]);
      }
      if (T = [...T, {
        placement: o,
        overflows: I
      }], !I.every(($) => $ <= 0)) {
        var b, L;
        const $ = (((b = i.flip) == null ? void 0 : b.index) || 0) + 1, re = k[$];
        if (re && (!(c === "alignment" ? p !== ct(re) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        T.every((_) => _.overflows[0] > 0 && ct(_.placement) === p)))
          return {
            data: {
              index: $,
              overflows: T
            },
            reset: {
              placement: re
            }
          };
        let j = (L = T.filter((G) => G.overflows[0] <= 0).sort((G, _) => G.overflows[1] - _.overflows[1])[0]) == null ? void 0 : L.placement;
        if (!j)
          switch (y) {
            case "bestFit": {
              var W;
              const G = (W = T.filter((_) => {
                if (P) {
                  const M = ct(_.placement);
                  return M === p || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  M === "y";
                }
                return !0;
              }).map((_) => [_.placement, _.overflows.filter((M) => M > 0).reduce((M, O) => M + O, 0)]).sort((_, M) => _[1] - M[1])[0]) == null ? void 0 : W[0];
              G && (j = G);
              break;
            }
            case "initialPlacement":
              j = u;
              break;
          }
        if (o !== j)
          return {
            reset: {
              placement: j
            }
          };
      }
      return {};
    }
  };
};
function bc(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function zc(e) {
  return Ky.some((t) => e[t] >= 0);
}
const u0 = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n
      } = t, {
        strategy: r = "referenceHidden",
        ...o
      } = Pt(e, t);
      switch (r) {
        case "referenceHidden": {
          const i = await Zr(t, {
            ...o,
            elementContext: "reference"
          }), l = bc(i, n.reference);
          return {
            data: {
              referenceHiddenOffsets: l,
              referenceHidden: zc(l)
            }
          };
        }
        case "escaped": {
          const i = await Zr(t, {
            ...o,
            altBoundary: !0
          }), l = bc(i, n.floating);
          return {
            data: {
              escapedOffsets: l,
              escaped: zc(l)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, $p = /* @__PURE__ */ new Set(["left", "top"]);
async function s0(e, t) {
  const {
    placement: n,
    platform: r,
    elements: o
  } = e, i = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)), l = Mt(n), u = nr(n), s = ct(n) === "y", a = $p.has(l) ? -1 : 1, f = i && s ? -1 : 1, c = Pt(t, e);
  let {
    mainAxis: d,
    crossAxis: y,
    alignmentAxis: w
  } = typeof c == "number" ? {
    mainAxis: c,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: c.mainAxis || 0,
    crossAxis: c.crossAxis || 0,
    alignmentAxis: c.alignmentAxis
  };
  return u && typeof w == "number" && (y = u === "end" ? w * -1 : w), s ? {
    x: y * f,
    y: d * a
  } : {
    x: d * a,
    y: y * f
  };
}
const a0 = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, r;
      const {
        x: o,
        y: i,
        placement: l,
        middlewareData: u
      } = t, s = await s0(t, e);
      return l === ((n = u.offset) == null ? void 0 : n.placement) && (r = u.arrow) != null && r.alignmentOffset ? {} : {
        x: o + s.x,
        y: i + s.y,
        data: {
          ...s,
          placement: l
        }
      };
    }
  };
}, c0 = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: r,
        placement: o
      } = t, {
        mainAxis: i = !0,
        crossAxis: l = !1,
        limiter: u = {
          fn: (S) => {
            let {
              x: m,
              y: p
            } = S;
            return {
              x: m,
              y: p
            };
          }
        },
        ...s
      } = Pt(e, t), a = {
        x: n,
        y: r
      }, f = await Zr(t, s), c = ct(Mt(o)), d = Vs(c);
      let y = a[d], w = a[c];
      if (i) {
        const S = d === "y" ? "top" : "left", m = d === "y" ? "bottom" : "right", p = y + f[S], v = y - f[m];
        y = bu(p, y, v);
      }
      if (l) {
        const S = c === "y" ? "top" : "left", m = c === "y" ? "bottom" : "right", p = w + f[S], v = w - f[m];
        w = bu(p, w, v);
      }
      const g = u.fn({
        ...t,
        [d]: y,
        [c]: w
      });
      return {
        ...g,
        data: {
          x: g.x - n,
          y: g.y - r,
          enabled: {
            [d]: i,
            [c]: l
          }
        }
      };
    }
  };
}, f0 = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        x: n,
        y: r,
        placement: o,
        rects: i,
        middlewareData: l
      } = t, {
        offset: u = 0,
        mainAxis: s = !0,
        crossAxis: a = !0
      } = Pt(e, t), f = {
        x: n,
        y: r
      }, c = ct(o), d = Vs(c);
      let y = f[d], w = f[c];
      const g = Pt(u, t), S = typeof g == "number" ? {
        mainAxis: g,
        crossAxis: 0
      } : {
        mainAxis: 0,
        crossAxis: 0,
        ...g
      };
      if (s) {
        const v = d === "y" ? "height" : "width", x = i.reference[d] - i.floating[v] + S.mainAxis, E = i.reference[d] + i.reference[v] - S.mainAxis;
        y < x ? y = x : y > E && (y = E);
      }
      if (a) {
        var m, p;
        const v = d === "y" ? "width" : "height", x = $p.has(Mt(o)), E = i.reference[c] - i.floating[v] + (x && ((m = l.offset) == null ? void 0 : m[c]) || 0) + (x ? 0 : S.crossAxis), P = i.reference[c] + i.reference[v] + (x ? 0 : ((p = l.offset) == null ? void 0 : p[c]) || 0) - (x ? S.crossAxis : 0);
        w < E ? w = E : w > P && (w = P);
      }
      return {
        [d]: y,
        [c]: w
      };
    }
  };
}, d0 = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: o,
        rects: i,
        platform: l,
        elements: u
      } = t, {
        apply: s = () => {
        },
        ...a
      } = Pt(e, t), f = await Zr(t, a), c = Mt(o), d = nr(o), y = ct(o) === "y", {
        width: w,
        height: g
      } = i.floating;
      let S, m;
      c === "top" || c === "bottom" ? (S = c, m = d === (await (l.isRTL == null ? void 0 : l.isRTL(u.floating)) ? "start" : "end") ? "left" : "right") : (m = c, S = d === "end" ? "top" : "bottom");
      const p = g - f.top - f.bottom, v = w - f.left - f.right, x = Xt(g - f[S], p), E = Xt(w - f[m], v), P = !t.middlewareData.shift;
      let k = x, R = E;
      if ((n = t.middlewareData.shift) != null && n.enabled.x && (R = v), (r = t.middlewareData.shift) != null && r.enabled.y && (k = p), P && !d) {
        const T = De(f.left, 0), b = De(f.right, 0), L = De(f.top, 0), W = De(f.bottom, 0);
        y ? R = w - 2 * (T !== 0 || b !== 0 ? T + b : De(f.left, f.right)) : k = g - 2 * (L !== 0 || W !== 0 ? L + W : De(f.top, f.bottom));
      }
      await s({
        ...t,
        availableWidth: R,
        availableHeight: k
      });
      const I = await l.getDimensions(u.floating);
      return w !== I.width || g !== I.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Xi() {
  return typeof window < "u";
}
function rr(e) {
  return Up(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function ze(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function vt(e) {
  var t;
  return (t = (Up(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Up(e) {
  return Xi() ? e instanceof Node || e instanceof ze(e).Node : !1;
}
function ot(e) {
  return Xi() ? e instanceof Element || e instanceof ze(e).Element : !1;
}
function mt(e) {
  return Xi() ? e instanceof HTMLElement || e instanceof ze(e).HTMLElement : !1;
}
function Fc(e) {
  return !Xi() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof ze(e).ShadowRoot;
}
const p0 = /* @__PURE__ */ new Set(["inline", "contents"]);
function ao(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: r,
    display: o
  } = it(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !p0.has(o);
}
const m0 = /* @__PURE__ */ new Set(["table", "td", "th"]);
function v0(e) {
  return m0.has(rr(e));
}
const h0 = [":popover-open", ":modal"];
function Zi(e) {
  return h0.some((t) => {
    try {
      return e.matches(t);
    } catch {
      return !1;
    }
  });
}
const g0 = ["transform", "translate", "scale", "rotate", "perspective"], y0 = ["transform", "translate", "scale", "rotate", "perspective", "filter"], w0 = ["paint", "layout", "strict", "content"];
function Ks(e) {
  const t = Qs(), n = ot(e) ? it(e) : e;
  return g0.some((r) => n[r] ? n[r] !== "none" : !1) || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || y0.some((r) => (n.willChange || "").includes(r)) || w0.some((r) => (n.contain || "").includes(r));
}
function x0(e) {
  let t = Zt(e);
  for (; mt(t) && !Jn(t); ) {
    if (Ks(t))
      return t;
    if (Zi(t))
      return null;
    t = Zt(t);
  }
  return null;
}
function Qs() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none");
}
const S0 = /* @__PURE__ */ new Set(["html", "body", "#document"]);
function Jn(e) {
  return S0.has(rr(e));
}
function it(e) {
  return ze(e).getComputedStyle(e);
}
function Ji(e) {
  return ot(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Zt(e) {
  if (rr(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    Fc(e) && e.host || // Fallback.
    vt(e)
  );
  return Fc(t) ? t.host : t;
}
function Bp(e) {
  const t = Zt(e);
  return Jn(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : mt(t) && ao(t) ? t : Bp(t);
}
function Jr(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = Bp(e), i = o === ((r = e.ownerDocument) == null ? void 0 : r.body), l = ze(o);
  if (i) {
    const u = Fu(l);
    return t.concat(l, l.visualViewport || [], ao(o) ? o : [], u && n ? Jr(u) : []);
  }
  return t.concat(o, Jr(o, [], n));
}
function Fu(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Wp(e) {
  const t = it(e);
  let n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0;
  const o = mt(e), i = o ? e.offsetWidth : n, l = o ? e.offsetHeight : r, u = Pi(n) !== i || Pi(r) !== l;
  return u && (n = i, r = l), {
    width: n,
    height: r,
    $: u
  };
}
function Ys(e) {
  return ot(e) ? e : e.contextElement;
}
function Wn(e) {
  const t = Ys(e);
  if (!mt(t))
    return pt(1);
  const n = t.getBoundingClientRect(), {
    width: r,
    height: o,
    $: i
  } = Wp(t);
  let l = (i ? Pi(n.width) : n.width) / r, u = (i ? Pi(n.height) : n.height) / o;
  return (!l || !Number.isFinite(l)) && (l = 1), (!u || !Number.isFinite(u)) && (u = 1), {
    x: l,
    y: u
  };
}
const C0 = /* @__PURE__ */ pt(0);
function Vp(e) {
  const t = ze(e);
  return !Qs() || !t.visualViewport ? C0 : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function E0(e, t, n) {
  return t === void 0 && (t = !1), !n || t && n !== ze(e) ? !1 : t;
}
function vn(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), i = Ys(e);
  let l = pt(1);
  t && (r ? ot(r) && (l = Wn(r)) : l = Wn(e));
  const u = E0(i, n, r) ? Vp(i) : pt(0);
  let s = (o.left + u.x) / l.x, a = (o.top + u.y) / l.y, f = o.width / l.x, c = o.height / l.y;
  if (i) {
    const d = ze(i), y = r && ot(r) ? ze(r) : r;
    let w = d, g = Fu(w);
    for (; g && r && y !== w; ) {
      const S = Wn(g), m = g.getBoundingClientRect(), p = it(g), v = m.left + (g.clientLeft + parseFloat(p.paddingLeft)) * S.x, x = m.top + (g.clientTop + parseFloat(p.paddingTop)) * S.y;
      s *= S.x, a *= S.y, f *= S.x, c *= S.y, s += v, a += x, w = ze(g), g = Fu(w);
    }
  }
  return Ri({
    width: f,
    height: c,
    x: s,
    y: a
  });
}
function Xs(e, t) {
  const n = Ji(e).scrollLeft;
  return t ? t.left + n : vn(vt(e)).left + n;
}
function Hp(e, t, n) {
  n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), o = r.left + t.scrollLeft - (n ? 0 : (
    // RTL <body> scrollbar.
    Xs(e, r)
  )), i = r.top + t.scrollTop;
  return {
    x: o,
    y: i
  };
}
function k0(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: r,
    strategy: o
  } = e;
  const i = o === "fixed", l = vt(r), u = t ? Zi(t.floating) : !1;
  if (r === l || u && i)
    return n;
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, a = pt(1);
  const f = pt(0), c = mt(r);
  if ((c || !c && !i) && ((rr(r) !== "body" || ao(l)) && (s = Ji(r)), mt(r))) {
    const y = vn(r);
    a = Wn(r), f.x = y.x + r.clientLeft, f.y = y.y + r.clientTop;
  }
  const d = l && !c && !i ? Hp(l, s, !0) : pt(0);
  return {
    width: n.width * a.x,
    height: n.height * a.y,
    x: n.x * a.x - s.scrollLeft * a.x + f.x + d.x,
    y: n.y * a.y - s.scrollTop * a.y + f.y + d.y
  };
}
function _0(e) {
  return Array.from(e.getClientRects());
}
function P0(e) {
  const t = vt(e), n = Ji(e), r = e.ownerDocument.body, o = De(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), i = De(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
  let l = -n.scrollLeft + Xs(e);
  const u = -n.scrollTop;
  return it(r).direction === "rtl" && (l += De(t.clientWidth, r.clientWidth) - o), {
    width: o,
    height: i,
    x: l,
    y: u
  };
}
function M0(e, t) {
  const n = ze(e), r = vt(e), o = n.visualViewport;
  let i = r.clientWidth, l = r.clientHeight, u = 0, s = 0;
  if (o) {
    i = o.width, l = o.height;
    const a = Qs();
    (!a || a && t === "fixed") && (u = o.offsetLeft, s = o.offsetTop);
  }
  return {
    width: i,
    height: l,
    x: u,
    y: s
  };
}
const R0 = /* @__PURE__ */ new Set(["absolute", "fixed"]);
function N0(e, t) {
  const n = vn(e, !0, t === "fixed"), r = n.top + e.clientTop, o = n.left + e.clientLeft, i = mt(e) ? Wn(e) : pt(1), l = e.clientWidth * i.x, u = e.clientHeight * i.y, s = o * i.x, a = r * i.y;
  return {
    width: l,
    height: u,
    x: s,
    y: a
  };
}
function $c(e, t, n) {
  let r;
  if (t === "viewport")
    r = M0(e, n);
  else if (t === "document")
    r = P0(vt(e));
  else if (ot(t))
    r = N0(t, n);
  else {
    const o = Vp(e);
    r = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return Ri(r);
}
function Gp(e, t) {
  const n = Zt(e);
  return n === t || !ot(n) || Jn(n) ? !1 : it(n).position === "fixed" || Gp(n, t);
}
function T0(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = Jr(e, [], !1).filter((u) => ot(u) && rr(u) !== "body"), o = null;
  const i = it(e).position === "fixed";
  let l = i ? Zt(e) : e;
  for (; ot(l) && !Jn(l); ) {
    const u = it(l), s = Ks(l);
    !s && u.position === "fixed" && (o = null), (i ? !s && !o : !s && u.position === "static" && !!o && R0.has(o.position) || ao(l) && !s && Gp(e, l)) ? r = r.filter((f) => f !== l) : o = u, l = Zt(l);
  }
  return t.set(e, r), r;
}
function A0(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: r,
    strategy: o
  } = e;
  const l = [...n === "clippingAncestors" ? Zi(t) ? [] : T0(t, this._c) : [].concat(n), r], u = l[0], s = l.reduce((a, f) => {
    const c = $c(t, f, o);
    return a.top = De(c.top, a.top), a.right = Xt(c.right, a.right), a.bottom = Xt(c.bottom, a.bottom), a.left = De(c.left, a.left), a;
  }, $c(t, u, o));
  return {
    width: s.right - s.left,
    height: s.bottom - s.top,
    x: s.left,
    y: s.top
  };
}
function O0(e) {
  const {
    width: t,
    height: n
  } = Wp(e);
  return {
    width: t,
    height: n
  };
}
function I0(e, t, n) {
  const r = mt(t), o = vt(t), i = n === "fixed", l = vn(e, !0, i, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const s = pt(0);
  function a() {
    s.x = Xs(o);
  }
  if (r || !r && !i)
    if ((rr(t) !== "body" || ao(o)) && (u = Ji(t)), r) {
      const y = vn(t, !0, i, t);
      s.x = y.x + t.clientLeft, s.y = y.y + t.clientTop;
    } else
      o && a();
  i && !r && o && a();
  const f = o && !r && !i ? Hp(o, u) : pt(0), c = l.left + u.scrollLeft - s.x - f.x, d = l.top + u.scrollTop - s.y - f.y;
  return {
    x: c,
    y: d,
    width: l.width,
    height: l.height
  };
}
function Il(e) {
  return it(e).position === "static";
}
function Uc(e, t) {
  if (!mt(e) || it(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return vt(e) === n && (n = n.ownerDocument.body), n;
}
function Kp(e, t) {
  const n = ze(e);
  if (Zi(e))
    return n;
  if (!mt(e)) {
    let o = Zt(e);
    for (; o && !Jn(o); ) {
      if (ot(o) && !Il(o))
        return o;
      o = Zt(o);
    }
    return n;
  }
  let r = Uc(e, t);
  for (; r && v0(r) && Il(r); )
    r = Uc(r, t);
  return r && Jn(r) && Il(r) && !Ks(r) ? n : r || x0(e) || n;
}
const L0 = async function(e) {
  const t = this.getOffsetParent || Kp, n = this.getDimensions, r = await n(e.floating);
  return {
    reference: I0(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function D0(e) {
  return it(e).direction === "rtl";
}
const j0 = {
  convertOffsetParentRelativeRectToViewportRelativeRect: k0,
  getDocumentElement: vt,
  getClippingRect: A0,
  getOffsetParent: Kp,
  getElementRects: L0,
  getClientRects: _0,
  getDimensions: O0,
  getScale: Wn,
  isElement: ot,
  isRTL: D0
};
function Qp(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function b0(e, t) {
  let n = null, r;
  const o = vt(e);
  function i() {
    var u;
    clearTimeout(r), (u = n) == null || u.disconnect(), n = null;
  }
  function l(u, s) {
    u === void 0 && (u = !1), s === void 0 && (s = 1), i();
    const a = e.getBoundingClientRect(), {
      left: f,
      top: c,
      width: d,
      height: y
    } = a;
    if (u || t(), !d || !y)
      return;
    const w = Lo(c), g = Lo(o.clientWidth - (f + d)), S = Lo(o.clientHeight - (c + y)), m = Lo(f), v = {
      rootMargin: -w + "px " + -g + "px " + -S + "px " + -m + "px",
      threshold: De(0, Xt(1, s)) || 1
    };
    let x = !0;
    function E(P) {
      const k = P[0].intersectionRatio;
      if (k !== s) {
        if (!x)
          return l();
        k ? l(!1, k) : r = setTimeout(() => {
          l(!1, 1e-7);
        }, 1e3);
      }
      k === 1 && !Qp(a, e.getBoundingClientRect()) && l(), x = !1;
    }
    try {
      n = new IntersectionObserver(E, {
        ...v,
        // Handle <iframe>s
        root: o.ownerDocument
      });
    } catch {
      n = new IntersectionObserver(E, v);
    }
    n.observe(e);
  }
  return l(!0), i;
}
function z0(e, t, n, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: i = !0,
    elementResize: l = typeof ResizeObserver == "function",
    layoutShift: u = typeof IntersectionObserver == "function",
    animationFrame: s = !1
  } = r, a = Ys(e), f = o || i ? [...a ? Jr(a) : [], ...Jr(t)] : [];
  f.forEach((m) => {
    o && m.addEventListener("scroll", n, {
      passive: !0
    }), i && m.addEventListener("resize", n);
  });
  const c = a && u ? b0(a, n) : null;
  let d = -1, y = null;
  l && (y = new ResizeObserver((m) => {
    let [p] = m;
    p && p.target === a && y && (y.unobserve(t), cancelAnimationFrame(d), d = requestAnimationFrame(() => {
      var v;
      (v = y) == null || v.observe(t);
    })), n();
  }), a && !s && y.observe(a), y.observe(t));
  let w, g = s ? vn(e) : null;
  s && S();
  function S() {
    const m = vn(e);
    g && !Qp(g, m) && n(), g = m, w = requestAnimationFrame(S);
  }
  return n(), () => {
    var m;
    f.forEach((p) => {
      o && p.removeEventListener("scroll", n), i && p.removeEventListener("resize", n);
    }), c == null || c(), (m = y) == null || m.disconnect(), y = null, s && cancelAnimationFrame(w);
  };
}
const F0 = a0, $0 = c0, U0 = l0, B0 = d0, W0 = u0, Bc = i0, V0 = f0, H0 = (e, t, n) => {
  const r = /* @__PURE__ */ new Map(), o = {
    platform: j0,
    ...n
  }, i = {
    ...o.platform,
    _c: r
  };
  return o0(e, t, {
    ...o,
    platform: i
  });
};
var G0 = typeof document < "u", K0 = function() {
}, qo = G0 ? h.useLayoutEffect : K0;
function Ni(e, t) {
  if (e === t)
    return !0;
  if (typeof e != typeof t)
    return !1;
  if (typeof e == "function" && e.toString() === t.toString())
    return !0;
  let n, r, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (n = e.length, n !== t.length)
        return !1;
      for (r = n; r-- !== 0; )
        if (!Ni(e[r], t[r]))
          return !1;
      return !0;
    }
    if (o = Object.keys(e), n = o.length, n !== Object.keys(t).length)
      return !1;
    for (r = n; r-- !== 0; )
      if (!{}.hasOwnProperty.call(t, o[r]))
        return !1;
    for (r = n; r-- !== 0; ) {
      const i = o[r];
      if (!(i === "_owner" && e.$$typeof) && !Ni(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Yp(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Wc(e, t) {
  const n = Yp(e);
  return Math.round(t * n) / n;
}
function Ll(e) {
  const t = h.useRef(e);
  return qo(() => {
    t.current = e;
  }), t;
}
function Q0(e) {
  e === void 0 && (e = {});
  const {
    placement: t = "bottom",
    strategy: n = "absolute",
    middleware: r = [],
    platform: o,
    elements: {
      reference: i,
      floating: l
    } = {},
    transform: u = !0,
    whileElementsMounted: s,
    open: a
  } = e, [f, c] = h.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [d, y] = h.useState(r);
  Ni(d, r) || y(r);
  const [w, g] = h.useState(null), [S, m] = h.useState(null), p = h.useCallback((_) => {
    _ !== P.current && (P.current = _, g(_));
  }, []), v = h.useCallback((_) => {
    _ !== k.current && (k.current = _, m(_));
  }, []), x = i || w, E = l || S, P = h.useRef(null), k = h.useRef(null), R = h.useRef(f), I = s != null, T = Ll(s), b = Ll(o), L = Ll(a), W = h.useCallback(() => {
    if (!P.current || !k.current)
      return;
    const _ = {
      placement: t,
      strategy: n,
      middleware: d
    };
    b.current && (_.platform = b.current), H0(P.current, k.current, _).then((M) => {
      const O = {
        ...M,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: L.current !== !1
      };
      $.current && !Ni(R.current, O) && (R.current = O, Qi.flushSync(() => {
        c(O);
      }));
    });
  }, [d, t, n, b, L]);
  qo(() => {
    a === !1 && R.current.isPositioned && (R.current.isPositioned = !1, c((_) => ({
      ..._,
      isPositioned: !1
    })));
  }, [a]);
  const $ = h.useRef(!1);
  qo(() => ($.current = !0, () => {
    $.current = !1;
  }), []), qo(() => {
    if (x && (P.current = x), E && (k.current = E), x && E) {
      if (T.current)
        return T.current(x, E, W);
      W();
    }
  }, [x, E, W, T, I]);
  const re = h.useMemo(() => ({
    reference: P,
    floating: k,
    setReference: p,
    setFloating: v
  }), [p, v]), j = h.useMemo(() => ({
    reference: x,
    floating: E
  }), [x, E]), G = h.useMemo(() => {
    const _ = {
      position: n,
      left: 0,
      top: 0
    };
    if (!j.floating)
      return _;
    const M = Wc(j.floating, f.x), O = Wc(j.floating, f.y);
    return u ? {
      ..._,
      transform: "translate(" + M + "px, " + O + "px)",
      ...Yp(j.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: M,
      top: O
    };
  }, [n, u, j.floating, f.x, f.y]);
  return h.useMemo(() => ({
    ...f,
    update: W,
    refs: re,
    elements: j,
    floatingStyles: G
  }), [f, W, re, j, G]);
}
const Y0 = (e) => {
  function t(n) {
    return {}.hasOwnProperty.call(n, "current");
  }
  return {
    name: "arrow",
    options: e,
    fn(n) {
      const {
        element: r,
        padding: o
      } = typeof e == "function" ? e(n) : e;
      return r && t(r) ? r.current != null ? Bc({
        element: r.current,
        padding: o
      }).fn(n) : {} : r ? Bc({
        element: r,
        padding: o
      }).fn(n) : {};
    }
  };
}, X0 = (e, t) => ({
  ...F0(e),
  options: [e, t]
}), Z0 = (e, t) => ({
  ...$0(e),
  options: [e, t]
}), J0 = (e, t) => ({
  ...V0(e),
  options: [e, t]
}), q0 = (e, t) => ({
  ...U0(e),
  options: [e, t]
}), ew = (e, t) => ({
  ...B0(e),
  options: [e, t]
}), tw = (e, t) => ({
  ...W0(e),
  options: [e, t]
}), nw = (e, t) => ({
  ...Y0(e),
  options: [e, t]
});
var rw = "Arrow", Xp = h.forwardRef((e, t) => {
  const { children: n, width: r = 10, height: o = 5, ...i } = e;
  return /* @__PURE__ */ C.jsx(
    ke.svg,
    {
      ...i,
      ref: t,
      width: r,
      height: o,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? n : /* @__PURE__ */ C.jsx("polygon", { points: "0,0 30,0 15,10" })
    }
  );
});
Xp.displayName = rw;
var ow = Xp;
function iw(e) {
  const [t, n] = h.useState(void 0);
  return Yt(() => {
    if (e) {
      n({ width: e.offsetWidth, height: e.offsetHeight });
      const r = new ResizeObserver((o) => {
        if (!Array.isArray(o) || !o.length)
          return;
        const i = o[0];
        let l, u;
        if ("borderBoxSize" in i) {
          const s = i.borderBoxSize, a = Array.isArray(s) ? s[0] : s;
          l = a.inlineSize, u = a.blockSize;
        } else
          l = e.offsetWidth, u = e.offsetHeight;
        n({ width: l, height: u });
      });
      return r.observe(e, { box: "border-box" }), () => r.unobserve(e);
    } else
      n(void 0);
  }, [e]), t;
}
var Zs = "Popper", [Zp, Jp] = so(Zs), [lw, qp] = Zp(Zs), em = (e) => {
  const { __scopePopper: t, children: n } = e, [r, o] = h.useState(null);
  return /* @__PURE__ */ C.jsx(lw, { scope: t, anchor: r, onAnchorChange: o, children: n });
};
em.displayName = Zs;
var tm = "PopperAnchor", nm = h.forwardRef(
  (e, t) => {
    const { __scopePopper: n, virtualRef: r, ...o } = e, i = qp(tm, n), l = h.useRef(null), u = Oe(t, l);
    return h.useEffect(() => {
      i.onAnchorChange((r == null ? void 0 : r.current) || l.current);
    }), r ? null : /* @__PURE__ */ C.jsx(ke.div, { ...o, ref: u });
  }
);
nm.displayName = tm;
var Js = "PopperContent", [uw, sw] = Zp(Js), rm = h.forwardRef(
  (e, t) => {
    var Pe, ir, Be, lr, ua, sa;
    const {
      __scopePopper: n,
      side: r = "bottom",
      sideOffset: o = 0,
      align: i = "center",
      alignOffset: l = 0,
      arrowPadding: u = 0,
      avoidCollisions: s = !0,
      collisionBoundary: a = [],
      collisionPadding: f = 0,
      sticky: c = "partial",
      hideWhenDetached: d = !1,
      updatePositionStrategy: y = "optimized",
      onPlaced: w,
      ...g
    } = e, S = qp(Js, n), [m, p] = h.useState(null), v = Oe(t, (ur) => p(ur)), [x, E] = h.useState(null), P = iw(x), k = (P == null ? void 0 : P.width) ?? 0, R = (P == null ? void 0 : P.height) ?? 0, I = r + (i !== "center" ? "-" + i : ""), T = typeof f == "number" ? f : { top: 0, right: 0, bottom: 0, left: 0, ...f }, b = Array.isArray(a) ? a : [a], L = b.length > 0, W = {
      padding: T,
      boundary: b.filter(cw),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: L
    }, { refs: $, floatingStyles: re, placement: j, isPositioned: G, middlewareData: _ } = Q0({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: I,
      whileElementsMounted: (...ur) => z0(...ur, {
        animationFrame: y === "always"
      }),
      elements: {
        reference: S.anchor
      },
      middleware: [
        X0({ mainAxis: o + R, alignmentAxis: l }),
        s && Z0({
          mainAxis: !0,
          crossAxis: !1,
          limiter: c === "partial" ? J0() : void 0,
          ...W
        }),
        s && q0({ ...W }),
        ew({
          ...W,
          apply: ({ elements: ur, rects: aa, availableWidth: rv, availableHeight: ov }) => {
            const { width: iv, height: lv } = aa.reference, vo = ur.floating.style;
            vo.setProperty("--radix-popper-available-width", `${rv}px`), vo.setProperty("--radix-popper-available-height", `${ov}px`), vo.setProperty("--radix-popper-anchor-width", `${iv}px`), vo.setProperty("--radix-popper-anchor-height", `${lv}px`);
          }
        }),
        x && nw({ element: x, padding: u }),
        fw({ arrowWidth: k, arrowHeight: R }),
        d && tw({ strategy: "referenceHidden", ...W })
      ]
    }), [M, O] = lm(j), D = _t(w);
    Yt(() => {
      G && (D == null || D());
    }, [G, D]);
    const U = (Pe = _.arrow) == null ? void 0 : Pe.x, J = (ir = _.arrow) == null ? void 0 : ir.y, Ie = ((Be = _.arrow) == null ? void 0 : Be.centerOffset) !== 0, [Nt, we] = h.useState();
    return Yt(() => {
      m && we(window.getComputedStyle(m).zIndex);
    }, [m]), /* @__PURE__ */ C.jsx(
      "div",
      {
        ref: $.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...re,
          transform: G ? re.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: Nt,
          "--radix-popper-transform-origin": [
            (lr = _.transformOrigin) == null ? void 0 : lr.x,
            (ua = _.transformOrigin) == null ? void 0 : ua.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((sa = _.hide) == null ? void 0 : sa.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: e.dir,
        children: /* @__PURE__ */ C.jsx(
          uw,
          {
            scope: n,
            placedSide: M,
            onArrowChange: E,
            arrowX: U,
            arrowY: J,
            shouldHideArrow: Ie,
            children: /* @__PURE__ */ C.jsx(
              ke.div,
              {
                "data-side": M,
                "data-align": O,
                ...g,
                ref: v,
                style: {
                  ...g.style,
                  // if the PopperContent hasn't been placed yet (not all measurements done)
                  // we prevent animations so that users's animation don't kick in too early referring wrong sides
                  animation: G ? void 0 : "none"
                }
              }
            )
          }
        )
      }
    );
  }
);
rm.displayName = Js;
var om = "PopperArrow", aw = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right"
}, im = h.forwardRef(function(t, n) {
  const { __scopePopper: r, ...o } = t, i = sw(om, r), l = aw[i.placedSide];
  return (
    // we have to use an extra wrapper because `ResizeObserver` (used by `useSize`)
    // doesn't report size as we'd expect on SVG elements.
    // it reports their bounding box which is effectively the largest path inside the SVG.
    /* @__PURE__ */ C.jsx(
      "span",
      {
        ref: i.onArrowChange,
        style: {
          position: "absolute",
          left: i.arrowX,
          top: i.arrowY,
          [l]: 0,
          transformOrigin: {
            top: "",
            right: "0 0",
            bottom: "center 0",
            left: "100% 0"
          }[i.placedSide],
          transform: {
            top: "translateY(100%)",
            right: "translateY(50%) rotate(90deg) translateX(-50%)",
            bottom: "rotate(180deg)",
            left: "translateY(50%) rotate(-90deg) translateX(50%)"
          }[i.placedSide],
          visibility: i.shouldHideArrow ? "hidden" : void 0
        },
        children: /* @__PURE__ */ C.jsx(
          ow,
          {
            ...o,
            ref: n,
            style: {
              ...o.style,
              // ensures the element can be measured correctly (mostly for if SVG)
              display: "block"
            }
          }
        )
      }
    )
  );
});
im.displayName = om;
function cw(e) {
  return e !== null;
}
var fw = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var S, m, p;
    const { placement: n, rects: r, middlewareData: o } = t, l = ((S = o.arrow) == null ? void 0 : S.centerOffset) !== 0, u = l ? 0 : e.arrowWidth, s = l ? 0 : e.arrowHeight, [a, f] = lm(n), c = { start: "0%", center: "50%", end: "100%" }[f], d = (((m = o.arrow) == null ? void 0 : m.x) ?? 0) + u / 2, y = (((p = o.arrow) == null ? void 0 : p.y) ?? 0) + s / 2;
    let w = "", g = "";
    return a === "bottom" ? (w = l ? c : `${d}px`, g = `${-s}px`) : a === "top" ? (w = l ? c : `${d}px`, g = `${r.floating.height + s}px`) : a === "right" ? (w = `${-s}px`, g = l ? c : `${y}px`) : a === "left" && (w = `${r.floating.width + s}px`, g = l ? c : `${y}px`), { data: { x: w, y: g } };
  }
});
function lm(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
var dw = em, pw = nm, mw = rm, vw = im, hw = "Portal", um = h.forwardRef((e, t) => {
  var u;
  const { container: n, ...r } = e, [o, i] = h.useState(!1);
  Yt(() => i(!0), []);
  const l = n || o && ((u = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : u.body);
  return l ? Ig.createPortal(/* @__PURE__ */ C.jsx(ke.div, { ...r, ref: t }), l) : null;
});
um.displayName = hw;
function gw(e, t) {
  return h.useReducer((n, r) => t[n][r] ?? n, e);
}
var co = (e) => {
  const { present: t, children: n } = e, r = yw(t), o = typeof n == "function" ? n({ present: r.isPresent }) : h.Children.only(n), i = Oe(r.ref, ww(o));
  return typeof n == "function" || r.isPresent ? h.cloneElement(o, { ref: i }) : null;
};
co.displayName = "Presence";
function yw(e) {
  const [t, n] = h.useState(), r = h.useRef(null), o = h.useRef(e), i = h.useRef("none"), l = e ? "mounted" : "unmounted", [u, s] = gw(l, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return h.useEffect(() => {
    const a = Do(r.current);
    i.current = u === "mounted" ? a : "none";
  }, [u]), Yt(() => {
    const a = r.current, f = o.current;
    if (f !== e) {
      const d = i.current, y = Do(a);
      e ? s("MOUNT") : y === "none" || (a == null ? void 0 : a.display) === "none" ? s("UNMOUNT") : s(f && d !== y ? "ANIMATION_OUT" : "UNMOUNT"), o.current = e;
    }
  }, [e, s]), Yt(() => {
    if (t) {
      let a;
      const f = t.ownerDocument.defaultView ?? window, c = (y) => {
        const g = Do(r.current).includes(y.animationName);
        if (y.target === t && g && (s("ANIMATION_END"), !o.current)) {
          const S = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", a = f.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = S);
          });
        }
      }, d = (y) => {
        y.target === t && (i.current = Do(r.current));
      };
      return t.addEventListener("animationstart", d), t.addEventListener("animationcancel", c), t.addEventListener("animationend", c), () => {
        f.clearTimeout(a), t.removeEventListener("animationstart", d), t.removeEventListener("animationcancel", c), t.removeEventListener("animationend", c);
      };
    } else
      s("ANIMATION_END");
  }, [t, s]), {
    isPresent: ["mounted", "unmountSuspended"].includes(u),
    ref: h.useCallback((a) => {
      r.current = a ? getComputedStyle(a) : null, n(a);
    }, [])
  };
}
function Do(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
function ww(e) {
  var r, o;
  let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get, n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
var Dl = "rovingFocusGroup.onEntryFocus", xw = { bubbles: !1, cancelable: !0 }, fo = "RovingFocusGroup", [$u, sm, Sw] = Op(fo), [Cw, am] = so(
  fo,
  [Sw]
), [Ew, kw] = Cw(fo), cm = h.forwardRef(
  (e, t) => /* @__PURE__ */ C.jsx($u.Provider, { scope: e.__scopeRovingFocusGroup, children: /* @__PURE__ */ C.jsx($u.Slot, { scope: e.__scopeRovingFocusGroup, children: /* @__PURE__ */ C.jsx(_w, { ...e, ref: t }) }) })
);
cm.displayName = fo;
var _w = h.forwardRef((e, t) => {
  const {
    __scopeRovingFocusGroup: n,
    orientation: r,
    loop: o = !1,
    dir: i,
    currentTabStopId: l,
    defaultCurrentTabStopId: u,
    onCurrentTabStopIdChange: s,
    onEntryFocus: a,
    preventScrollOnEntryFocus: f = !1,
    ...c
  } = e, d = h.useRef(null), y = Oe(t, d), w = Ip(i), [g, S] = Tp({
    prop: l,
    defaultProp: u ?? null,
    onChange: s,
    caller: fo
  }), [m, p] = h.useState(!1), v = _t(a), x = sm(n), E = h.useRef(!1), [P, k] = h.useState(0);
  return h.useEffect(() => {
    const R = d.current;
    if (R)
      return R.addEventListener(Dl, v), () => R.removeEventListener(Dl, v);
  }, [v]), /* @__PURE__ */ C.jsx(
    Ew,
    {
      scope: n,
      orientation: r,
      dir: w,
      loop: o,
      currentTabStopId: g,
      onItemFocus: h.useCallback(
        (R) => S(R),
        [S]
      ),
      onItemShiftTab: h.useCallback(() => p(!0), []),
      onFocusableItemAdd: h.useCallback(
        () => k((R) => R + 1),
        []
      ),
      onFocusableItemRemove: h.useCallback(
        () => k((R) => R - 1),
        []
      ),
      children: /* @__PURE__ */ C.jsx(
        ke.div,
        {
          tabIndex: m || P === 0 ? -1 : 0,
          "data-orientation": r,
          ...c,
          ref: y,
          style: { outline: "none", ...e.style },
          onMouseDown: B(e.onMouseDown, () => {
            E.current = !0;
          }),
          onFocus: B(e.onFocus, (R) => {
            const I = !E.current;
            if (R.target === R.currentTarget && I && !m) {
              const T = new CustomEvent(Dl, xw);
              if (R.currentTarget.dispatchEvent(T), !T.defaultPrevented) {
                const b = x().filter((j) => j.focusable), L = b.find((j) => j.active), W = b.find((j) => j.id === g), re = [L, W, ...b].filter(
                  Boolean
                ).map((j) => j.ref.current);
                pm(re, f);
              }
            }
            E.current = !1;
          }),
          onBlur: B(e.onBlur, () => p(!1))
        }
      )
    }
  );
}), fm = "RovingFocusGroupItem", dm = h.forwardRef(
  (e, t) => {
    const {
      __scopeRovingFocusGroup: n,
      focusable: r = !0,
      active: o = !1,
      tabStopId: i,
      children: l,
      ...u
    } = e, s = ju(), a = i || s, f = kw(fm, n), c = f.currentTabStopId === a, d = sm(n), { onFocusableItemAdd: y, onFocusableItemRemove: w, currentTabStopId: g } = f;
    return h.useEffect(() => {
      if (r)
        return y(), () => w();
    }, [r, y, w]), /* @__PURE__ */ C.jsx(
      $u.ItemSlot,
      {
        scope: n,
        id: a,
        focusable: r,
        active: o,
        children: /* @__PURE__ */ C.jsx(
          ke.span,
          {
            tabIndex: c ? 0 : -1,
            "data-orientation": f.orientation,
            ...u,
            ref: t,
            onMouseDown: B(e.onMouseDown, (S) => {
              r ? f.onItemFocus(a) : S.preventDefault();
            }),
            onFocus: B(e.onFocus, () => f.onItemFocus(a)),
            onKeyDown: B(e.onKeyDown, (S) => {
              if (S.key === "Tab" && S.shiftKey) {
                f.onItemShiftTab();
                return;
              }
              if (S.target !== S.currentTarget)
                return;
              const m = Rw(S, f.orientation, f.dir);
              if (m !== void 0) {
                if (S.metaKey || S.ctrlKey || S.altKey || S.shiftKey)
                  return;
                S.preventDefault();
                let v = d().filter((x) => x.focusable).map((x) => x.ref.current);
                if (m === "last")
                  v.reverse();
                else if (m === "prev" || m === "next") {
                  m === "prev" && v.reverse();
                  const x = v.indexOf(S.currentTarget);
                  v = f.loop ? Nw(v, x + 1) : v.slice(x + 1);
                }
                setTimeout(() => pm(v));
              }
            }),
            children: typeof l == "function" ? l({ isCurrentTabStop: c, hasTabStop: g != null }) : l
          }
        )
      }
    );
  }
);
dm.displayName = fm;
var Pw = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Mw(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function Rw(e, t, n) {
  const r = Mw(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r)))
    return Pw[r];
}
function pm(e, t = !1) {
  const n = document.activeElement;
  for (const r of e)
    if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n))
      return;
}
function Nw(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
var Tw = cm, Aw = dm, Ow = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Cn = /* @__PURE__ */ new WeakMap(), jo = /* @__PURE__ */ new WeakMap(), bo = {}, jl = 0, mm = function(e) {
  return e && (e.host || mm(e.parentNode));
}, Iw = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var r = mm(n);
    return r && e.contains(r) ? r : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, Lw = function(e, t, n, r) {
  var o = Iw(t, Array.isArray(e) ? e : [e]);
  bo[n] || (bo[n] = /* @__PURE__ */ new WeakMap());
  var i = bo[n], l = [], u = /* @__PURE__ */ new Set(), s = new Set(o), a = function(c) {
    !c || u.has(c) || (u.add(c), a(c.parentNode));
  };
  o.forEach(a);
  var f = function(c) {
    !c || s.has(c) || Array.prototype.forEach.call(c.children, function(d) {
      if (u.has(d))
        f(d);
      else
        try {
          var y = d.getAttribute(r), w = y !== null && y !== "false", g = (Cn.get(d) || 0) + 1, S = (i.get(d) || 0) + 1;
          Cn.set(d, g), i.set(d, S), l.push(d), g === 1 && w && jo.set(d, !0), S === 1 && d.setAttribute(n, "true"), w || d.setAttribute(r, "true");
        } catch (m) {
          console.error("aria-hidden: cannot operate on ", d, m);
        }
    });
  };
  return f(t), u.clear(), jl++, function() {
    l.forEach(function(c) {
      var d = Cn.get(c) - 1, y = i.get(c) - 1;
      Cn.set(c, d), i.set(c, y), d || (jo.has(c) || c.removeAttribute(r), jo.delete(c)), y || c.removeAttribute(n);
    }), jl--, jl || (Cn = /* @__PURE__ */ new WeakMap(), Cn = /* @__PURE__ */ new WeakMap(), jo = /* @__PURE__ */ new WeakMap(), bo = {});
  };
}, Dw = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var r = Array.from(Array.isArray(e) ? e : [e]), o = t || Ow(e);
  return o ? (r.push.apply(r, Array.from(o.querySelectorAll("[aria-live], script"))), Lw(r, o, n, "aria-hidden")) : function() {
    return null;
  };
}, at = function() {
  return at = Object.assign || function(t) {
    for (var n, r = 1, o = arguments.length; r < o; r++) {
      n = arguments[r];
      for (var i in n)
        Object.prototype.hasOwnProperty.call(n, i) && (t[i] = n[i]);
    }
    return t;
  }, at.apply(this, arguments);
};
function vm(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
function jw(e, t, n) {
  if (n || arguments.length === 2)
    for (var r = 0, o = t.length, i; r < o; r++)
      (i || !(r in t)) && (i || (i = Array.prototype.slice.call(t, 0, r)), i[r] = t[r]);
  return e.concat(i || Array.prototype.slice.call(t));
}
var ei = "right-scroll-bar-position", ti = "width-before-scroll-bar", bw = "with-scroll-bars-hidden", zw = "--removed-body-scroll-bar-size";
function bl(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Fw(e, t) {
  var n = h.useState(function() {
    return {
      // value
      value: e,
      // last callback
      callback: t,
      // "memoized" public interface
      facade: {
        get current() {
          return n.value;
        },
        set current(r) {
          var o = n.value;
          o !== r && (n.value = r, n.callback(r, o));
        }
      }
    };
  })[0];
  return n.callback = t, n.facade;
}
var $w = typeof window < "u" ? h.useLayoutEffect : h.useEffect, Vc = /* @__PURE__ */ new WeakMap();
function Uw(e, t) {
  var n = Fw(t || null, function(r) {
    return e.forEach(function(o) {
      return bl(o, r);
    });
  });
  return $w(function() {
    var r = Vc.get(n);
    if (r) {
      var o = new Set(r), i = new Set(e), l = n.current;
      o.forEach(function(u) {
        i.has(u) || bl(u, null);
      }), i.forEach(function(u) {
        o.has(u) || bl(u, l);
      });
    }
    Vc.set(n, e);
  }, [e]), n;
}
function Bw(e) {
  return e;
}
function Ww(e, t) {
  t === void 0 && (t = Bw);
  var n = [], r = !1, o = {
    read: function() {
      if (r)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return n.length ? n[n.length - 1] : e;
    },
    useMedium: function(i) {
      var l = t(i, r);
      return n.push(l), function() {
        n = n.filter(function(u) {
          return u !== l;
        });
      };
    },
    assignSyncMedium: function(i) {
      for (r = !0; n.length; ) {
        var l = n;
        n = [], l.forEach(i);
      }
      n = {
        push: function(u) {
          return i(u);
        },
        filter: function() {
          return n;
        }
      };
    },
    assignMedium: function(i) {
      r = !0;
      var l = [];
      if (n.length) {
        var u = n;
        n = [], u.forEach(i), l = n;
      }
      var s = function() {
        var f = l;
        l = [], f.forEach(i);
      }, a = function() {
        return Promise.resolve().then(s);
      };
      a(), n = {
        push: function(f) {
          l.push(f), a();
        },
        filter: function(f) {
          return l = l.filter(f), n;
        }
      };
    }
  };
  return o;
}
function Vw(e) {
  e === void 0 && (e = {});
  var t = Ww(null);
  return t.options = at({ async: !0, ssr: !1 }, e), t;
}
var hm = function(e) {
  var t = e.sideCar, n = vm(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = t.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return h.createElement(r, at({}, n));
};
hm.isSideCarExport = !0;
function Hw(e, t) {
  return e.useMedium(t), hm;
}
var gm = Vw(), zl = function() {
}, qi = h.forwardRef(function(e, t) {
  var n = h.useRef(null), r = h.useState({
    onScrollCapture: zl,
    onWheelCapture: zl,
    onTouchMoveCapture: zl
  }), o = r[0], i = r[1], l = e.forwardProps, u = e.children, s = e.className, a = e.removeScrollBar, f = e.enabled, c = e.shards, d = e.sideCar, y = e.noRelative, w = e.noIsolation, g = e.inert, S = e.allowPinchZoom, m = e.as, p = m === void 0 ? "div" : m, v = e.gapMode, x = vm(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), E = d, P = Uw([n, t]), k = at(at({}, x), o);
  return h.createElement(
    h.Fragment,
    null,
    f && h.createElement(E, { sideCar: gm, removeScrollBar: a, shards: c, noRelative: y, noIsolation: w, inert: g, setCallbacks: i, allowPinchZoom: !!S, lockRef: n, gapMode: v }),
    l ? h.cloneElement(h.Children.only(u), at(at({}, k), { ref: P })) : h.createElement(p, at({}, k, { className: s, ref: P }), u)
  );
});
qi.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
qi.classNames = {
  fullWidth: ti,
  zeroRight: ei
};
var Hc, Gw = function() {
  if (Hc)
    return Hc;
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Kw() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Gw();
  return t && e.setAttribute("nonce", t), e;
}
function Qw(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function Yw(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Xw = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Kw()) && (Qw(t, n), Yw(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Zw = function() {
  var e = Xw();
  return function(t, n) {
    h.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, ym = function() {
  var e = Zw(), t = function(n) {
    var r = n.styles, o = n.dynamic;
    return e(r, o), null;
  };
  return t;
}, Jw = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Fl = function(e) {
  return parseInt(e || "", 10) || 0;
}, qw = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], o = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Fl(n), Fl(r), Fl(o)];
}, e1 = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return Jw;
  var t = qw(e), n = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, r - n + t[2] - t[0])
  };
}, t1 = ym(), Vn = "data-scroll-locked", n1 = function(e, t, n, r) {
  var o = e.left, i = e.top, l = e.right, u = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(bw, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(u, "px ").concat(r, `;
  }
  body[`).concat(Vn, `] {
    overflow: hidden `).concat(r, `;
    overscroll-behavior: contain;
    `).concat([
    t && "position: relative ".concat(r, ";"),
    n === "margin" && `
    padding-left: `.concat(o, `px;
    padding-top: `).concat(i, `px;
    padding-right: `).concat(l, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(u, "px ").concat(r, `;
    `),
    n === "padding" && "padding-right: ".concat(u, "px ").concat(r, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(ei, ` {
    right: `).concat(u, "px ").concat(r, `;
  }
  
  .`).concat(ti, ` {
    margin-right: `).concat(u, "px ").concat(r, `;
  }
  
  .`).concat(ei, " .").concat(ei, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat(ti, " .").concat(ti, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(Vn, `] {
    `).concat(zw, ": ").concat(u, `px;
  }
`);
}, Gc = function() {
  var e = parseInt(document.body.getAttribute(Vn) || "0", 10);
  return isFinite(e) ? e : 0;
}, r1 = function() {
  h.useEffect(function() {
    return document.body.setAttribute(Vn, (Gc() + 1).toString()), function() {
      var e = Gc() - 1;
      e <= 0 ? document.body.removeAttribute(Vn) : document.body.setAttribute(Vn, e.toString());
    };
  }, []);
}, o1 = function(e) {
  var t = e.noRelative, n = e.noImportant, r = e.gapMode, o = r === void 0 ? "margin" : r;
  r1();
  var i = h.useMemo(function() {
    return e1(o);
  }, [o]);
  return h.createElement(t1, { styles: n1(i, !t, o, n ? "" : "!important") });
}, Uu = !1;
if (typeof window < "u")
  try {
    var zo = Object.defineProperty({}, "passive", {
      get: function() {
        return Uu = !0, !0;
      }
    });
    window.addEventListener("test", zo, zo), window.removeEventListener("test", zo, zo);
  } catch {
    Uu = !1;
  }
var En = Uu ? { passive: !1 } : !1, i1 = function(e) {
  return e.tagName === "TEXTAREA";
}, wm = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !i1(e) && n[t] === "visible")
  );
}, l1 = function(e) {
  return wm(e, "overflowY");
}, u1 = function(e) {
  return wm(e, "overflowX");
}, Kc = function(e, t) {
  var n = t.ownerDocument, r = t;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var o = xm(e, r);
    if (o) {
      var i = Sm(e, r), l = i[1], u = i[2];
      if (l > u)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== n.body);
  return !1;
}, s1 = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, r = e.clientHeight;
  return [
    t,
    n,
    r
  ];
}, a1 = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, r = e.clientWidth;
  return [
    t,
    n,
    r
  ];
}, xm = function(e, t) {
  return e === "v" ? l1(t) : u1(t);
}, Sm = function(e, t) {
  return e === "v" ? s1(t) : a1(t);
}, c1 = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, f1 = function(e, t, n, r, o) {
  var i = c1(e, window.getComputedStyle(t).direction), l = i * r, u = n.target, s = t.contains(u), a = !1, f = l > 0, c = 0, d = 0;
  do {
    if (!u)
      break;
    var y = Sm(e, u), w = y[0], g = y[1], S = y[2], m = g - S - i * w;
    (w || m) && xm(e, u) && (c += m, d += w);
    var p = u.parentNode;
    u = p && p.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? p.host : p;
  } while (
    // portaled content
    !s && u !== document.body || // self content
    s && (t.contains(u) || t === u)
  );
  return (f && (o && Math.abs(c) < 1 || !o && l > c) || !f && (o && Math.abs(d) < 1 || !o && -l > d)) && (a = !0), a;
}, Fo = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Qc = function(e) {
  return [e.deltaX, e.deltaY];
}, Yc = function(e) {
  return e && "current" in e ? e.current : e;
}, d1 = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, p1 = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, m1 = 0, kn = [];
function v1(e) {
  var t = h.useRef([]), n = h.useRef([0, 0]), r = h.useRef(), o = h.useState(m1++)[0], i = h.useState(ym)[0], l = h.useRef(e);
  h.useEffect(function() {
    l.current = e;
  }, [e]), h.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(o));
      var g = jw([e.lockRef.current], (e.shards || []).map(Yc), !0).filter(Boolean);
      return g.forEach(function(S) {
        return S.classList.add("allow-interactivity-".concat(o));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(o)), g.forEach(function(S) {
          return S.classList.remove("allow-interactivity-".concat(o));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var u = h.useCallback(function(g, S) {
    if ("touches" in g && g.touches.length === 2 || g.type === "wheel" && g.ctrlKey)
      return !l.current.allowPinchZoom;
    var m = Fo(g), p = n.current, v = "deltaX" in g ? g.deltaX : p[0] - m[0], x = "deltaY" in g ? g.deltaY : p[1] - m[1], E, P = g.target, k = Math.abs(v) > Math.abs(x) ? "h" : "v";
    if ("touches" in g && k === "h" && P.type === "range")
      return !1;
    var R = Kc(k, P);
    if (!R)
      return !0;
    if (R ? E = k : (E = k === "v" ? "h" : "v", R = Kc(k, P)), !R)
      return !1;
    if (!r.current && "changedTouches" in g && (v || x) && (r.current = E), !E)
      return !0;
    var I = r.current || E;
    return f1(I, S, g, I === "h" ? v : x, !0);
  }, []), s = h.useCallback(function(g) {
    var S = g;
    if (!(!kn.length || kn[kn.length - 1] !== i)) {
      var m = "deltaY" in S ? Qc(S) : Fo(S), p = t.current.filter(function(E) {
        return E.name === S.type && (E.target === S.target || S.target === E.shadowParent) && d1(E.delta, m);
      })[0];
      if (p && p.should) {
        S.cancelable && S.preventDefault();
        return;
      }
      if (!p) {
        var v = (l.current.shards || []).map(Yc).filter(Boolean).filter(function(E) {
          return E.contains(S.target);
        }), x = v.length > 0 ? u(S, v[0]) : !l.current.noIsolation;
        x && S.cancelable && S.preventDefault();
      }
    }
  }, []), a = h.useCallback(function(g, S, m, p) {
    var v = { name: g, delta: S, target: m, should: p, shadowParent: h1(m) };
    t.current.push(v), setTimeout(function() {
      t.current = t.current.filter(function(x) {
        return x !== v;
      });
    }, 1);
  }, []), f = h.useCallback(function(g) {
    n.current = Fo(g), r.current = void 0;
  }, []), c = h.useCallback(function(g) {
    a(g.type, Qc(g), g.target, u(g, e.lockRef.current));
  }, []), d = h.useCallback(function(g) {
    a(g.type, Fo(g), g.target, u(g, e.lockRef.current));
  }, []);
  h.useEffect(function() {
    return kn.push(i), e.setCallbacks({
      onScrollCapture: c,
      onWheelCapture: c,
      onTouchMoveCapture: d
    }), document.addEventListener("wheel", s, En), document.addEventListener("touchmove", s, En), document.addEventListener("touchstart", f, En), function() {
      kn = kn.filter(function(g) {
        return g !== i;
      }), document.removeEventListener("wheel", s, En), document.removeEventListener("touchmove", s, En), document.removeEventListener("touchstart", f, En);
    };
  }, []);
  var y = e.removeScrollBar, w = e.inert;
  return h.createElement(
    h.Fragment,
    null,
    w ? h.createElement(i, { styles: p1(o) }) : null,
    y ? h.createElement(o1, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function h1(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const g1 = Hw(gm, v1);
var Cm = h.forwardRef(function(e, t) {
  return h.createElement(qi, at({}, e, { ref: t, sideCar: g1 }));
});
Cm.classNames = qi.classNames;
const y1 = Cm;
var Bu = ["Enter", " "], w1 = ["ArrowDown", "PageUp", "Home"], Em = ["ArrowUp", "PageDown", "End"], x1 = [...w1, ...Em], S1 = {
  ltr: [...Bu, "ArrowRight"],
  rtl: [...Bu, "ArrowLeft"]
}, C1 = {
  ltr: ["ArrowLeft"],
  rtl: ["ArrowRight"]
}, po = "Menu", [qr, E1, k1] = Op(po), [wn, km] = so(po, [
  k1,
  Jp,
  am
]), el = Jp(), _m = am(), [_1, xn] = wn(po), [P1, mo] = wn(po), Pm = (e) => {
  const { __scopeMenu: t, open: n = !1, children: r, dir: o, onOpenChange: i, modal: l = !0 } = e, u = el(t), [s, a] = h.useState(null), f = h.useRef(!1), c = _t(i), d = Ip(o);
  return h.useEffect(() => {
    const y = () => {
      f.current = !0, document.addEventListener("pointerdown", w, { capture: !0, once: !0 }), document.addEventListener("pointermove", w, { capture: !0, once: !0 });
    }, w = () => f.current = !1;
    return document.addEventListener("keydown", y, { capture: !0 }), () => {
      document.removeEventListener("keydown", y, { capture: !0 }), document.removeEventListener("pointerdown", w, { capture: !0 }), document.removeEventListener("pointermove", w, { capture: !0 });
    };
  }, []), /* @__PURE__ */ C.jsx(dw, { ...u, children: /* @__PURE__ */ C.jsx(
    _1,
    {
      scope: t,
      open: n,
      onOpenChange: c,
      content: s,
      onContentChange: a,
      children: /* @__PURE__ */ C.jsx(
        P1,
        {
          scope: t,
          onClose: h.useCallback(() => c(!1), [c]),
          isUsingKeyboardRef: f,
          dir: d,
          modal: l,
          children: r
        }
      )
    }
  ) });
};
Pm.displayName = po;
var M1 = "MenuAnchor", qs = h.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e, o = el(n);
    return /* @__PURE__ */ C.jsx(pw, { ...o, ...r, ref: t });
  }
);
qs.displayName = M1;
var ea = "MenuPortal", [R1, Mm] = wn(ea, {
  forceMount: void 0
}), Rm = (e) => {
  const { __scopeMenu: t, forceMount: n, children: r, container: o } = e, i = xn(ea, t);
  return /* @__PURE__ */ C.jsx(R1, { scope: t, forceMount: n, children: /* @__PURE__ */ C.jsx(co, { present: n || i.open, children: /* @__PURE__ */ C.jsx(um, { asChild: !0, container: o, children: r }) }) });
};
Rm.displayName = ea;
var Ke = "MenuContent", [N1, ta] = wn(Ke), Nm = h.forwardRef(
  (e, t) => {
    const n = Mm(Ke, e.__scopeMenu), { forceMount: r = n.forceMount, ...o } = e, i = xn(Ke, e.__scopeMenu), l = mo(Ke, e.__scopeMenu);
    return /* @__PURE__ */ C.jsx(qr.Provider, { scope: e.__scopeMenu, children: /* @__PURE__ */ C.jsx(co, { present: r || i.open, children: /* @__PURE__ */ C.jsx(qr.Slot, { scope: e.__scopeMenu, children: l.modal ? /* @__PURE__ */ C.jsx(T1, { ...o, ref: t }) : /* @__PURE__ */ C.jsx(A1, { ...o, ref: t }) }) }) });
  }
), T1 = h.forwardRef(
  (e, t) => {
    const n = xn(Ke, e.__scopeMenu), r = h.useRef(null), o = Oe(t, r);
    return h.useEffect(() => {
      const i = r.current;
      if (i)
        return Dw(i);
    }, []), /* @__PURE__ */ C.jsx(
      na,
      {
        ...e,
        ref: o,
        trapFocus: n.open,
        disableOutsidePointerEvents: n.open,
        disableOutsideScroll: !0,
        onFocusOutside: B(
          e.onFocusOutside,
          (i) => i.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => n.onOpenChange(!1)
      }
    );
  }
), A1 = h.forwardRef((e, t) => {
  const n = xn(Ke, e.__scopeMenu);
  return /* @__PURE__ */ C.jsx(
    na,
    {
      ...e,
      ref: t,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => n.onOpenChange(!1)
    }
  );
}), O1 = /* @__PURE__ */ Xr("MenuContent.ScrollLock"), na = h.forwardRef(
  (e, t) => {
    const {
      __scopeMenu: n,
      loop: r = !1,
      trapFocus: o,
      onOpenAutoFocus: i,
      onCloseAutoFocus: l,
      disableOutsidePointerEvents: u,
      onEntryFocus: s,
      onEscapeKeyDown: a,
      onPointerDownOutside: f,
      onFocusOutside: c,
      onInteractOutside: d,
      onDismiss: y,
      disableOutsideScroll: w,
      ...g
    } = e, S = xn(Ke, n), m = mo(Ke, n), p = el(n), v = _m(n), x = E1(n), [E, P] = h.useState(null), k = h.useRef(null), R = Oe(t, k, S.onContentChange), I = h.useRef(0), T = h.useRef(""), b = h.useRef(0), L = h.useRef(null), W = h.useRef("right"), $ = h.useRef(0), re = w ? y1 : h.Fragment, j = w ? { as: O1, allowPinchZoom: !0 } : void 0, G = (M) => {
      var Pe, ir;
      const O = T.current + M, D = x().filter((Be) => !Be.disabled), U = document.activeElement, J = (Pe = D.find((Be) => Be.ref.current === U)) == null ? void 0 : Pe.textValue, Ie = D.map((Be) => Be.textValue), Nt = V1(Ie, O, J), we = (ir = D.find((Be) => Be.textValue === Nt)) == null ? void 0 : ir.ref.current;
      (function Be(lr) {
        T.current = lr, window.clearTimeout(I.current), lr !== "" && (I.current = window.setTimeout(() => Be(""), 1e3));
      })(O), we && setTimeout(() => we.focus());
    };
    h.useEffect(() => () => window.clearTimeout(I.current), []), by();
    const _ = h.useCallback((M) => {
      var D, U;
      return W.current === ((D = L.current) == null ? void 0 : D.side) && G1(M, (U = L.current) == null ? void 0 : U.area);
    }, []);
    return /* @__PURE__ */ C.jsx(
      N1,
      {
        scope: n,
        searchRef: T,
        onItemEnter: h.useCallback(
          (M) => {
            _(M) && M.preventDefault();
          },
          [_]
        ),
        onItemLeave: h.useCallback(
          (M) => {
            var O;
            _(M) || ((O = k.current) == null || O.focus(), P(null));
          },
          [_]
        ),
        onTriggerLeave: h.useCallback(
          (M) => {
            _(M) && M.preventDefault();
          },
          [_]
        ),
        pointerGraceTimerRef: b,
        onPointerGraceIntentChange: h.useCallback((M) => {
          L.current = M;
        }, []),
        children: /* @__PURE__ */ C.jsx(re, { ...j, children: /* @__PURE__ */ C.jsx(
          bp,
          {
            asChild: !0,
            trapped: o,
            onMountAutoFocus: B(i, (M) => {
              var O;
              M.preventDefault(), (O = k.current) == null || O.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: l,
            children: /* @__PURE__ */ C.jsx(
              Dp,
              {
                asChild: !0,
                disableOutsidePointerEvents: u,
                onEscapeKeyDown: a,
                onPointerDownOutside: f,
                onFocusOutside: c,
                onInteractOutside: d,
                onDismiss: y,
                children: /* @__PURE__ */ C.jsx(
                  Tw,
                  {
                    asChild: !0,
                    ...v,
                    dir: m.dir,
                    orientation: "vertical",
                    loop: r,
                    currentTabStopId: E,
                    onCurrentTabStopIdChange: P,
                    onEntryFocus: B(s, (M) => {
                      m.isUsingKeyboardRef.current || M.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ C.jsx(
                      mw,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": Hm(S.open),
                        "data-radix-menu-content": "",
                        dir: m.dir,
                        ...p,
                        ...g,
                        ref: R,
                        style: { outline: "none", ...g.style },
                        onKeyDown: B(g.onKeyDown, (M) => {
                          const D = M.target.closest("[data-radix-menu-content]") === M.currentTarget, U = M.ctrlKey || M.altKey || M.metaKey, J = M.key.length === 1;
                          D && (M.key === "Tab" && M.preventDefault(), !U && J && G(M.key));
                          const Ie = k.current;
                          if (M.target !== Ie || !x1.includes(M.key))
                            return;
                          M.preventDefault();
                          const we = x().filter((Pe) => !Pe.disabled).map((Pe) => Pe.ref.current);
                          Em.includes(M.key) && we.reverse(), B1(we);
                        }),
                        onBlur: B(e.onBlur, (M) => {
                          M.currentTarget.contains(M.target) || (window.clearTimeout(I.current), T.current = "");
                        }),
                        onPointerMove: B(
                          e.onPointerMove,
                          eo((M) => {
                            const O = M.target, D = $.current !== M.clientX;
                            if (M.currentTarget.contains(O) && D) {
                              const U = M.clientX > $.current ? "right" : "left";
                              W.current = U, $.current = M.clientX;
                            }
                          })
                        )
                      }
                    )
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }
);
Nm.displayName = Ke;
var I1 = "MenuGroup", ra = h.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e;
    return /* @__PURE__ */ C.jsx(ke.div, { role: "group", ...r, ref: t });
  }
);
ra.displayName = I1;
var L1 = "MenuLabel", Tm = h.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e;
    return /* @__PURE__ */ C.jsx(ke.div, { ...r, ref: t });
  }
);
Tm.displayName = L1;
var Ti = "MenuItem", Xc = "menu.itemSelect", tl = h.forwardRef(
  (e, t) => {
    const { disabled: n = !1, onSelect: r, ...o } = e, i = h.useRef(null), l = mo(Ti, e.__scopeMenu), u = ta(Ti, e.__scopeMenu), s = Oe(t, i), a = h.useRef(!1), f = () => {
      const c = i.current;
      if (!n && c) {
        const d = new CustomEvent(Xc, { bubbles: !0, cancelable: !0 });
        c.addEventListener(Xc, (y) => r == null ? void 0 : r(y), { once: !0 }), Ap(c, d), d.defaultPrevented ? a.current = !1 : l.onClose();
      }
    };
    return /* @__PURE__ */ C.jsx(
      Am,
      {
        ...o,
        ref: s,
        disabled: n,
        onClick: B(e.onClick, f),
        onPointerDown: (c) => {
          var d;
          (d = e.onPointerDown) == null || d.call(e, c), a.current = !0;
        },
        onPointerUp: B(e.onPointerUp, (c) => {
          var d;
          a.current || (d = c.currentTarget) == null || d.click();
        }),
        onKeyDown: B(e.onKeyDown, (c) => {
          const d = u.searchRef.current !== "";
          n || d && c.key === " " || Bu.includes(c.key) && (c.currentTarget.click(), c.preventDefault());
        })
      }
    );
  }
);
tl.displayName = Ti;
var Am = h.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, disabled: r = !1, textValue: o, ...i } = e, l = ta(Ti, n), u = _m(n), s = h.useRef(null), a = Oe(t, s), [f, c] = h.useState(!1), [d, y] = h.useState("");
    return h.useEffect(() => {
      const w = s.current;
      w && y((w.textContent ?? "").trim());
    }, [i.children]), /* @__PURE__ */ C.jsx(
      qr.ItemSlot,
      {
        scope: n,
        disabled: r,
        textValue: o ?? d,
        children: /* @__PURE__ */ C.jsx(Aw, { asChild: !0, ...u, focusable: !r, children: /* @__PURE__ */ C.jsx(
          ke.div,
          {
            role: "menuitem",
            "data-highlighted": f ? "" : void 0,
            "aria-disabled": r || void 0,
            "data-disabled": r ? "" : void 0,
            ...i,
            ref: a,
            onPointerMove: B(
              e.onPointerMove,
              eo((w) => {
                r ? l.onItemLeave(w) : (l.onItemEnter(w), w.defaultPrevented || w.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: B(
              e.onPointerLeave,
              eo((w) => l.onItemLeave(w))
            ),
            onFocus: B(e.onFocus, () => c(!0)),
            onBlur: B(e.onBlur, () => c(!1))
          }
        ) })
      }
    );
  }
), D1 = "MenuCheckboxItem", Om = h.forwardRef(
  (e, t) => {
    const { checked: n = !1, onCheckedChange: r, ...o } = e;
    return /* @__PURE__ */ C.jsx(bm, { scope: e.__scopeMenu, checked: n, children: /* @__PURE__ */ C.jsx(
      tl,
      {
        role: "menuitemcheckbox",
        "aria-checked": Ai(n) ? "mixed" : n,
        ...o,
        ref: t,
        "data-state": ia(n),
        onSelect: B(
          o.onSelect,
          () => r == null ? void 0 : r(Ai(n) ? !0 : !n),
          { checkForDefaultPrevented: !1 }
        )
      }
    ) });
  }
);
Om.displayName = D1;
var Im = "MenuRadioGroup", [j1, b1] = wn(
  Im,
  { value: void 0, onValueChange: () => {
  } }
), Lm = h.forwardRef(
  (e, t) => {
    const { value: n, onValueChange: r, ...o } = e, i = _t(r);
    return /* @__PURE__ */ C.jsx(j1, { scope: e.__scopeMenu, value: n, onValueChange: i, children: /* @__PURE__ */ C.jsx(ra, { ...o, ref: t }) });
  }
);
Lm.displayName = Im;
var Dm = "MenuRadioItem", jm = h.forwardRef(
  (e, t) => {
    const { value: n, ...r } = e, o = b1(Dm, e.__scopeMenu), i = n === o.value;
    return /* @__PURE__ */ C.jsx(bm, { scope: e.__scopeMenu, checked: i, children: /* @__PURE__ */ C.jsx(
      tl,
      {
        role: "menuitemradio",
        "aria-checked": i,
        ...r,
        ref: t,
        "data-state": ia(i),
        onSelect: B(
          r.onSelect,
          () => {
            var l;
            return (l = o.onValueChange) == null ? void 0 : l.call(o, n);
          },
          { checkForDefaultPrevented: !1 }
        )
      }
    ) });
  }
);
jm.displayName = Dm;
var oa = "MenuItemIndicator", [bm, z1] = wn(
  oa,
  { checked: !1 }
), zm = h.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, forceMount: r, ...o } = e, i = z1(oa, n);
    return /* @__PURE__ */ C.jsx(
      co,
      {
        present: r || Ai(i.checked) || i.checked === !0,
        children: /* @__PURE__ */ C.jsx(
          ke.span,
          {
            ...o,
            ref: t,
            "data-state": ia(i.checked)
          }
        )
      }
    );
  }
);
zm.displayName = oa;
var F1 = "MenuSeparator", Fm = h.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e;
    return /* @__PURE__ */ C.jsx(
      ke.div,
      {
        role: "separator",
        "aria-orientation": "horizontal",
        ...r,
        ref: t
      }
    );
  }
);
Fm.displayName = F1;
var $1 = "MenuArrow", $m = h.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e, o = el(n);
    return /* @__PURE__ */ C.jsx(vw, { ...o, ...r, ref: t });
  }
);
$m.displayName = $1;
var U1 = "MenuSub", [uS, Um] = wn(U1), Cr = "MenuSubTrigger", Bm = h.forwardRef(
  (e, t) => {
    const n = xn(Cr, e.__scopeMenu), r = mo(Cr, e.__scopeMenu), o = Um(Cr, e.__scopeMenu), i = ta(Cr, e.__scopeMenu), l = h.useRef(null), { pointerGraceTimerRef: u, onPointerGraceIntentChange: s } = i, a = { __scopeMenu: e.__scopeMenu }, f = h.useCallback(() => {
      l.current && window.clearTimeout(l.current), l.current = null;
    }, []);
    return h.useEffect(() => f, [f]), h.useEffect(() => {
      const c = u.current;
      return () => {
        window.clearTimeout(c), s(null);
      };
    }, [u, s]), /* @__PURE__ */ C.jsx(qs, { asChild: !0, ...a, children: /* @__PURE__ */ C.jsx(
      Am,
      {
        id: o.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": n.open,
        "aria-controls": o.contentId,
        "data-state": Hm(n.open),
        ...e,
        ref: Yi(t, o.onTriggerChange),
        onClick: (c) => {
          var d;
          (d = e.onClick) == null || d.call(e, c), !(e.disabled || c.defaultPrevented) && (c.currentTarget.focus(), n.open || n.onOpenChange(!0));
        },
        onPointerMove: B(
          e.onPointerMove,
          eo((c) => {
            i.onItemEnter(c), !c.defaultPrevented && !e.disabled && !n.open && !l.current && (i.onPointerGraceIntentChange(null), l.current = window.setTimeout(() => {
              n.onOpenChange(!0), f();
            }, 100));
          })
        ),
        onPointerLeave: B(
          e.onPointerLeave,
          eo((c) => {
            var y, w;
            f();
            const d = (y = n.content) == null ? void 0 : y.getBoundingClientRect();
            if (d) {
              const g = (w = n.content) == null ? void 0 : w.dataset.side, S = g === "right", m = S ? -5 : 5, p = d[S ? "left" : "right"], v = d[S ? "right" : "left"];
              i.onPointerGraceIntentChange({
                area: [
                  // Apply a bleed on clientX to ensure that our exit point is
                  // consistently within polygon bounds
                  { x: c.clientX + m, y: c.clientY },
                  { x: p, y: d.top },
                  { x: v, y: d.top },
                  { x: v, y: d.bottom },
                  { x: p, y: d.bottom }
                ],
                side: g
              }), window.clearTimeout(u.current), u.current = window.setTimeout(
                () => i.onPointerGraceIntentChange(null),
                300
              );
            } else {
              if (i.onTriggerLeave(c), c.defaultPrevented)
                return;
              i.onPointerGraceIntentChange(null);
            }
          })
        ),
        onKeyDown: B(e.onKeyDown, (c) => {
          var y;
          const d = i.searchRef.current !== "";
          e.disabled || d && c.key === " " || S1[r.dir].includes(c.key) && (n.onOpenChange(!0), (y = n.content) == null || y.focus(), c.preventDefault());
        })
      }
    ) });
  }
);
Bm.displayName = Cr;
var Wm = "MenuSubContent", Vm = h.forwardRef(
  (e, t) => {
    const n = Mm(Ke, e.__scopeMenu), { forceMount: r = n.forceMount, ...o } = e, i = xn(Ke, e.__scopeMenu), l = mo(Ke, e.__scopeMenu), u = Um(Wm, e.__scopeMenu), s = h.useRef(null), a = Oe(t, s);
    return /* @__PURE__ */ C.jsx(qr.Provider, { scope: e.__scopeMenu, children: /* @__PURE__ */ C.jsx(co, { present: r || i.open, children: /* @__PURE__ */ C.jsx(qr.Slot, { scope: e.__scopeMenu, children: /* @__PURE__ */ C.jsx(
      na,
      {
        id: u.contentId,
        "aria-labelledby": u.triggerId,
        ...o,
        ref: a,
        align: "start",
        side: l.dir === "rtl" ? "left" : "right",
        disableOutsidePointerEvents: !1,
        disableOutsideScroll: !1,
        trapFocus: !1,
        onOpenAutoFocus: (f) => {
          var c;
          l.isUsingKeyboardRef.current && ((c = s.current) == null || c.focus()), f.preventDefault();
        },
        onCloseAutoFocus: (f) => f.preventDefault(),
        onFocusOutside: B(e.onFocusOutside, (f) => {
          f.target !== u.trigger && i.onOpenChange(!1);
        }),
        onEscapeKeyDown: B(e.onEscapeKeyDown, (f) => {
          l.onClose(), f.preventDefault();
        }),
        onKeyDown: B(e.onKeyDown, (f) => {
          var y;
          const c = f.currentTarget.contains(f.target), d = C1[l.dir].includes(f.key);
          c && d && (i.onOpenChange(!1), (y = u.trigger) == null || y.focus(), f.preventDefault());
        })
      }
    ) }) }) });
  }
);
Vm.displayName = Wm;
function Hm(e) {
  return e ? "open" : "closed";
}
function Ai(e) {
  return e === "indeterminate";
}
function ia(e) {
  return Ai(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function B1(e) {
  const t = document.activeElement;
  for (const n of e)
    if (n === t || (n.focus(), document.activeElement !== t))
      return;
}
function W1(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
function V1(e, t, n) {
  const o = t.length > 1 && Array.from(t).every((a) => a === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1;
  let l = W1(e, Math.max(i, 0));
  o.length === 1 && (l = l.filter((a) => a !== n));
  const s = l.find(
    (a) => a.toLowerCase().startsWith(o.toLowerCase())
  );
  return s !== n ? s : void 0;
}
function H1(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let i = 0, l = t.length - 1; i < t.length; l = i++) {
    const u = t[i], s = t[l], a = u.x, f = u.y, c = s.x, d = s.y;
    f > r != d > r && n < (c - a) * (r - f) / (d - f) + a && (o = !o);
  }
  return o;
}
function G1(e, t) {
  if (!t)
    return !1;
  const n = { x: e.clientX, y: e.clientY };
  return H1(n, t);
}
function eo(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
var K1 = Pm, Q1 = qs, Y1 = Rm, X1 = Nm, Z1 = ra, J1 = Tm, q1 = tl, ex = Om, tx = Lm, nx = jm, rx = zm, ox = Fm, ix = $m, lx = Bm, ux = Vm, nl = "DropdownMenu", [sx, sS] = so(
  nl,
  [km]
), _e = km(), [ax, Gm] = sx(nl), Km = (e) => {
  const {
    __scopeDropdownMenu: t,
    children: n,
    dir: r,
    open: o,
    defaultOpen: i,
    onOpenChange: l,
    modal: u = !0
  } = e, s = _e(t), a = h.useRef(null), [f, c] = Tp({
    prop: o,
    defaultProp: i ?? !1,
    onChange: l,
    caller: nl
  });
  return /* @__PURE__ */ C.jsx(
    ax,
    {
      scope: t,
      triggerId: ju(),
      triggerRef: a,
      contentId: ju(),
      open: f,
      onOpenChange: c,
      onOpenToggle: h.useCallback(() => c((d) => !d), [c]),
      modal: u,
      children: /* @__PURE__ */ C.jsx(K1, { ...s, open: f, onOpenChange: c, dir: r, modal: u, children: n })
    }
  );
};
Km.displayName = nl;
var Qm = "DropdownMenuTrigger", Ym = h.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, disabled: r = !1, ...o } = e, i = Gm(Qm, n), l = _e(n);
    return /* @__PURE__ */ C.jsx(Q1, { asChild: !0, ...l, children: /* @__PURE__ */ C.jsx(
      ke.button,
      {
        type: "button",
        id: i.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": i.open,
        "aria-controls": i.open ? i.contentId : void 0,
        "data-state": i.open ? "open" : "closed",
        "data-disabled": r ? "" : void 0,
        disabled: r,
        ...o,
        ref: Yi(t, i.triggerRef),
        onPointerDown: B(e.onPointerDown, (u) => {
          !r && u.button === 0 && u.ctrlKey === !1 && (i.onOpenToggle(), i.open || u.preventDefault());
        }),
        onKeyDown: B(e.onKeyDown, (u) => {
          r || (["Enter", " "].includes(u.key) && i.onOpenToggle(), u.key === "ArrowDown" && i.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(u.key) && u.preventDefault());
        })
      }
    ) });
  }
);
Ym.displayName = Qm;
var cx = "DropdownMenuPortal", Xm = (e) => {
  const { __scopeDropdownMenu: t, ...n } = e, r = _e(t);
  return /* @__PURE__ */ C.jsx(Y1, { ...r, ...n });
};
Xm.displayName = cx;
var Zm = "DropdownMenuContent", Jm = h.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = Gm(Zm, n), i = _e(n), l = h.useRef(!1);
    return /* @__PURE__ */ C.jsx(
      X1,
      {
        id: o.contentId,
        "aria-labelledby": o.triggerId,
        ...i,
        ...r,
        ref: t,
        onCloseAutoFocus: B(e.onCloseAutoFocus, (u) => {
          var s;
          l.current || (s = o.triggerRef.current) == null || s.focus(), l.current = !1, u.preventDefault();
        }),
        onInteractOutside: B(e.onInteractOutside, (u) => {
          const s = u.detail.originalEvent, a = s.button === 0 && s.ctrlKey === !0, f = s.button === 2 || a;
          (!o.modal || f) && (l.current = !0);
        }),
        style: {
          ...e.style,
          "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
          "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
          "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
          "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
          "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
        }
      }
    );
  }
);
Jm.displayName = Zm;
var fx = "DropdownMenuGroup", dx = h.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = _e(n);
    return /* @__PURE__ */ C.jsx(Z1, { ...o, ...r, ref: t });
  }
);
dx.displayName = fx;
var px = "DropdownMenuLabel", mx = h.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = _e(n);
    return /* @__PURE__ */ C.jsx(J1, { ...o, ...r, ref: t });
  }
);
mx.displayName = px;
var vx = "DropdownMenuItem", qm = h.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = _e(n);
    return /* @__PURE__ */ C.jsx(q1, { ...o, ...r, ref: t });
  }
);
qm.displayName = vx;
var hx = "DropdownMenuCheckboxItem", gx = h.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = _e(n);
  return /* @__PURE__ */ C.jsx(ex, { ...o, ...r, ref: t });
});
gx.displayName = hx;
var yx = "DropdownMenuRadioGroup", wx = h.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = _e(n);
  return /* @__PURE__ */ C.jsx(tx, { ...o, ...r, ref: t });
});
wx.displayName = yx;
var xx = "DropdownMenuRadioItem", Sx = h.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = _e(n);
  return /* @__PURE__ */ C.jsx(nx, { ...o, ...r, ref: t });
});
Sx.displayName = xx;
var Cx = "DropdownMenuItemIndicator", Ex = h.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = _e(n);
  return /* @__PURE__ */ C.jsx(rx, { ...o, ...r, ref: t });
});
Ex.displayName = Cx;
var kx = "DropdownMenuSeparator", _x = h.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = _e(n);
  return /* @__PURE__ */ C.jsx(ox, { ...o, ...r, ref: t });
});
_x.displayName = kx;
var Px = "DropdownMenuArrow", Mx = h.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = _e(n);
    return /* @__PURE__ */ C.jsx(ix, { ...o, ...r, ref: t });
  }
);
Mx.displayName = Px;
var Rx = "DropdownMenuSubTrigger", Nx = h.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = _e(n);
  return /* @__PURE__ */ C.jsx(lx, { ...o, ...r, ref: t });
});
Nx.displayName = Rx;
var Tx = "DropdownMenuSubContent", Ax = h.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = _e(n);
  return /* @__PURE__ */ C.jsx(
    ux,
    {
      ...o,
      ...r,
      ref: t,
      style: {
        ...e.style,
        "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
        "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
        "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
});
Ax.displayName = Tx;
var Ox = Km, Ix = Ym, Lx = Xm, Dx = Jm, jx = qm;
function bx({
  ...e
}) {
  return /* @__PURE__ */ C.jsx(Ox, { "data-slot": "dropdown-menu", ...e });
}
function zx({
  ...e
}) {
  return /* @__PURE__ */ C.jsx(
    Ix,
    {
      "data-slot": "dropdown-menu-trigger",
      ...e
    }
  );
}
function Fx({
  className: e,
  sideOffset: t = 4,
  ...n
}) {
  return /* @__PURE__ */ C.jsx(Lx, { children: /* @__PURE__ */ C.jsx(
    Dx,
    {
      "data-slot": "dropdown-menu-content",
      sideOffset: t,
      className: Ws(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md",
        e
      ),
      ...n
    }
  ) });
}
function $l({
  className: e,
  inset: t,
  variant: n = "default",
  ...r
}) {
  return /* @__PURE__ */ C.jsx(
    jx,
    {
      "data-slot": "dropdown-menu-item",
      "data-inset": t,
      "data-variant": n,
      className: Ws(
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        e
      ),
      ...r
    }
  );
}
function $x() {
  const { setTheme: e } = jg();
  return /* @__PURE__ */ C.jsxs(bx, { children: [
    /* @__PURE__ */ C.jsx(zx, { asChild: !0, children: /* @__PURE__ */ C.jsxs(Np, { variant: "outline", size: "icon", children: [
      /* @__PURE__ */ C.jsx(xc, { className: "h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" }),
      /* @__PURE__ */ C.jsx(wc, { className: "absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" }),
      /* @__PURE__ */ C.jsx("span", { className: "sr-only", children: "Toggle theme" })
    ] }) }),
    /* @__PURE__ */ C.jsxs(Fx, { align: "end", children: [
      /* @__PURE__ */ C.jsxs($l, { onClick: () => e("light"), children: [
        /* @__PURE__ */ C.jsx(xc, { className: "mr-2 h-4 w-4" }),
        /* @__PURE__ */ C.jsx("span", { children: "Light" })
      ] }),
      /* @__PURE__ */ C.jsxs($l, { onClick: () => e("dark"), children: [
        /* @__PURE__ */ C.jsx(wc, { className: "mr-2 h-4 w-4" }),
        /* @__PURE__ */ C.jsx("span", { children: "Dark" })
      ] }),
      /* @__PURE__ */ C.jsxs($l, { onClick: () => e("system"), children: [
        /* @__PURE__ */ C.jsx($g, { className: "mr-2 h-4 w-4" }),
        /* @__PURE__ */ C.jsx("span", { children: "System" })
      ] })
    ] })
  ] });
}
function or() {
  return (or = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n)
        Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
    }
    return e;
  }).apply(this, arguments);
}
function rl(e, t) {
  if (e == null)
    return {};
  var n, r, o = {}, i = Object.keys(e);
  for (r = 0; r < i.length; r++)
    t.indexOf(n = i[r]) >= 0 || (o[n] = e[n]);
  return o;
}
function to(e) {
  var t = h.useRef(e), n = h.useRef(function(r) {
    t.current && t.current(r);
  });
  return t.current = e, n.current;
}
var no = function(e, t, n) {
  return t === void 0 && (t = 0), n === void 0 && (n = 1), e > n ? n : e < t ? t : e;
}, Or = function(e) {
  return "touches" in e;
}, Wu = function(e) {
  return e && e.ownerDocument.defaultView || self;
}, Zc = function(e, t, n) {
  var r = e.getBoundingClientRect(), o = Or(t) ? function(i, l) {
    for (var u = 0; u < i.length; u++)
      if (i[u].identifier === l)
        return i[u];
    return i[0];
  }(t.touches, n) : t;
  return { left: no((o.pageX - (r.left + Wu(e).pageXOffset)) / r.width), top: no((o.pageY - (r.top + Wu(e).pageYOffset)) / r.height) };
}, Jc = function(e) {
  !Or(e) && e.preventDefault();
}, ev = K.memo(function(e) {
  var t = e.onMove, n = e.onKey, r = rl(e, ["onMove", "onKey"]), o = h.useRef(null), i = to(t), l = to(n), u = h.useRef(null), s = h.useRef(!1), a = h.useMemo(function() {
    var y = function(S) {
      Jc(S), (Or(S) ? S.touches.length > 0 : S.buttons > 0) && o.current ? i(Zc(o.current, S, u.current)) : g(!1);
    }, w = function() {
      return g(!1);
    };
    function g(S) {
      var m = s.current, p = Wu(o.current), v = S ? p.addEventListener : p.removeEventListener;
      v(m ? "touchmove" : "mousemove", y), v(m ? "touchend" : "mouseup", w);
    }
    return [function(S) {
      var m = S.nativeEvent, p = o.current;
      if (p && (Jc(m), !function(x, E) {
        return E && !Or(x);
      }(m, s.current) && p)) {
        if (Or(m)) {
          s.current = !0;
          var v = m.changedTouches || [];
          v.length && (u.current = v[0].identifier);
        }
        p.focus(), i(Zc(p, m, u.current)), g(!0);
      }
    }, function(S) {
      var m = S.which || S.keyCode;
      m < 37 || m > 40 || (S.preventDefault(), l({ left: m === 39 ? 0.05 : m === 37 ? -0.05 : 0, top: m === 40 ? 0.05 : m === 38 ? -0.05 : 0 }));
    }, g];
  }, [l, i]), f = a[0], c = a[1], d = a[2];
  return h.useEffect(function() {
    return d;
  }, [d]), K.createElement("div", or({}, r, { onTouchStart: f, onMouseDown: f, className: "react-colorful__interactive", ref: o, onKeyDown: c, tabIndex: 0, role: "slider" }));
}), la = function(e) {
  return e.filter(Boolean).join(" ");
}, tv = function(e) {
  var t = e.color, n = e.left, r = e.top, o = r === void 0 ? 0.5 : r, i = la(["react-colorful__pointer", e.className]);
  return K.createElement("div", { className: i, style: { top: 100 * o + "%", left: 100 * n + "%" } }, K.createElement("div", { className: "react-colorful__pointer-fill", style: { backgroundColor: t } }));
}, de = function(e, t, n) {
  return t === void 0 && (t = 0), n === void 0 && (n = Math.pow(10, t)), Math.round(n * e) / n;
}, Ux = function(e) {
  return Gx(Vu(e));
}, Vu = function(e) {
  return e[0] === "#" && (e = e.substring(1)), e.length < 6 ? { r: parseInt(e[0] + e[0], 16), g: parseInt(e[1] + e[1], 16), b: parseInt(e[2] + e[2], 16), a: e.length === 4 ? de(parseInt(e[3] + e[3], 16) / 255, 2) : 1 } : { r: parseInt(e.substring(0, 2), 16), g: parseInt(e.substring(2, 4), 16), b: parseInt(e.substring(4, 6), 16), a: e.length === 8 ? de(parseInt(e.substring(6, 8), 16) / 255, 2) : 1 };
}, Bx = function(e) {
  return Hx(Vx(e));
}, Wx = function(e) {
  var t = e.s, n = e.v, r = e.a, o = (200 - t) * n / 100;
  return { h: de(e.h), s: de(o > 0 && o < 200 ? t * n / 100 / (o <= 100 ? o : 200 - o) * 100 : 0), l: de(o / 2), a: de(r, 2) };
}, Hu = function(e) {
  var t = Wx(e);
  return "hsl(" + t.h + ", " + t.s + "%, " + t.l + "%)";
}, Vx = function(e) {
  var t = e.h, n = e.s, r = e.v, o = e.a;
  t = t / 360 * 6, n /= 100, r /= 100;
  var i = Math.floor(t), l = r * (1 - n), u = r * (1 - (t - i) * n), s = r * (1 - (1 - t + i) * n), a = i % 6;
  return { r: de(255 * [r, u, l, l, s, r][a]), g: de(255 * [s, r, r, u, l, l][a]), b: de(255 * [l, l, s, r, r, u][a]), a: de(o, 2) };
}, $o = function(e) {
  var t = e.toString(16);
  return t.length < 2 ? "0" + t : t;
}, Hx = function(e) {
  var t = e.r, n = e.g, r = e.b, o = e.a, i = o < 1 ? $o(de(255 * o)) : "";
  return "#" + $o(t) + $o(n) + $o(r) + i;
}, Gx = function(e) {
  var t = e.r, n = e.g, r = e.b, o = e.a, i = Math.max(t, n, r), l = i - Math.min(t, n, r), u = l ? i === t ? (n - r) / l : i === n ? 2 + (r - t) / l : 4 + (t - n) / l : 0;
  return { h: de(60 * (u < 0 ? u + 6 : u)), s: de(i ? l / i * 100 : 0), v: de(i / 255 * 100), a: o };
}, Kx = K.memo(function(e) {
  var t = e.hue, n = e.onChange, r = la(["react-colorful__hue", e.className]);
  return K.createElement("div", { className: r }, K.createElement(ev, { onMove: function(o) {
    n({ h: 360 * o.left });
  }, onKey: function(o) {
    n({ h: no(t + 360 * o.left, 0, 360) });
  }, "aria-label": "Hue", "aria-valuenow": de(t), "aria-valuemax": "360", "aria-valuemin": "0" }, K.createElement(tv, { className: "react-colorful__hue-pointer", left: t / 360, color: Hu({ h: t, s: 100, v: 100, a: 1 }) })));
}), Qx = K.memo(function(e) {
  var t = e.hsva, n = e.onChange, r = { backgroundColor: Hu({ h: t.h, s: 100, v: 100, a: 1 }) };
  return K.createElement("div", { className: "react-colorful__saturation", style: r }, K.createElement(ev, { onMove: function(o) {
    n({ s: 100 * o.left, v: 100 - 100 * o.top });
  }, onKey: function(o) {
    n({ s: no(t.s + 100 * o.left, 0, 100), v: no(t.v - 100 * o.top, 0, 100) });
  }, "aria-label": "Color", "aria-valuetext": "Saturation " + de(t.s) + "%, Brightness " + de(t.v) + "%" }, K.createElement(tv, { className: "react-colorful__saturation-pointer", top: 1 - t.v / 100, left: t.s / 100, color: Hu(t) })));
}), nv = function(e, t) {
  if (e === t)
    return !0;
  for (var n in e)
    if (e[n] !== t[n])
      return !1;
  return !0;
}, Yx = function(e, t) {
  return e.toLowerCase() === t.toLowerCase() || nv(Vu(e), Vu(t));
};
function Xx(e, t, n) {
  var r = to(n), o = h.useState(function() {
    return e.toHsva(t);
  }), i = o[0], l = o[1], u = h.useRef({ color: t, hsva: i });
  h.useEffect(function() {
    if (!e.equal(t, u.current.color)) {
      var a = e.toHsva(t);
      u.current = { hsva: a, color: t }, l(a);
    }
  }, [t, e]), h.useEffect(function() {
    var a;
    nv(i, u.current.hsva) || e.equal(a = e.fromHsva(i), u.current.color) || (u.current = { hsva: i, color: a }, r(a));
  }, [i, e, r]);
  var s = h.useCallback(function(a) {
    l(function(f) {
      return Object.assign({}, f, a);
    });
  }, []);
  return [i, s];
}
var Zx = typeof window < "u" ? h.useLayoutEffect : h.useEffect, Jx = function() {
  return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}, qc = /* @__PURE__ */ new Map(), qx = function(e) {
  Zx(function() {
    var t = e.current ? e.current.ownerDocument : document;
    if (t !== void 0 && !qc.has(t)) {
      var n = t.createElement("style");
      n.innerHTML = `.react-colorful{position:relative;display:flex;flex-direction:column;width:200px;height:200px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;cursor:default}.react-colorful__saturation{position:relative;flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.react-colorful__alpha-gradient,.react-colorful__pointer-fill{content:"";position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;border-radius:inherit}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}.react-colorful__alpha,.react-colorful__hue{position:relative;height:24px}.react-colorful__hue{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;outline:none;touch-action:none}.react-colorful__pointer{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%) scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url('data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill-opacity=".05"><path d="M8 0h8v8H8zM0 8h8v8H0z"/></svg>')}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}`, qc.set(t, n);
      var r = Jx();
      r && n.setAttribute("nonce", r), t.head.appendChild(n);
    }
  }, []);
}, eS = function(e) {
  var t = e.className, n = e.colorModel, r = e.color, o = r === void 0 ? n.defaultColor : r, i = e.onChange, l = rl(e, ["className", "colorModel", "color", "onChange"]), u = h.useRef(null);
  qx(u);
  var s = Xx(n, o, i), a = s[0], f = s[1], c = la(["react-colorful", t]);
  return K.createElement("div", or({}, l, { ref: u, className: c }), K.createElement(Qx, { hsva: a, onChange: f }), K.createElement(Kx, { hue: a.h, onChange: f, className: "react-colorful__last-control" }));
}, tS = { defaultColor: "000", toHsva: Ux, fromHsva: function(e) {
  return Bx({ h: e.h, s: e.s, v: e.v, a: 1 });
}, equal: Yx }, nS = function(e) {
  return K.createElement(eS, or({}, e, { colorModel: tS }));
}, rS = /^#?([0-9A-F]{3,8})$/i, oS = function(e) {
  var t = e.color, n = t === void 0 ? "" : t, r = e.onChange, o = e.onBlur, i = e.escape, l = e.validate, u = e.format, s = e.process, a = rl(e, ["color", "onChange", "onBlur", "escape", "validate", "format", "process"]), f = h.useState(function() {
    return i(n);
  }), c = f[0], d = f[1], y = to(r), w = to(o), g = h.useCallback(function(m) {
    var p = i(m.target.value);
    d(p), l(p) && y(s ? s(p) : p);
  }, [i, s, l, y]), S = h.useCallback(function(m) {
    l(m.target.value) || d(i(n)), w(m);
  }, [n, i, l, w]);
  return h.useEffect(function() {
    d(i(n));
  }, [n, i]), K.createElement("input", or({}, a, { value: u ? u(c) : c, spellCheck: "false", onChange: g, onBlur: S }));
}, ef = function(e) {
  return "#" + e;
}, iS = function(e) {
  var t = e.prefixed, n = e.alpha, r = rl(e, ["prefixed", "alpha"]), o = h.useCallback(function(l) {
    return l.replace(/([^0-9A-F]+)/gi, "").substring(0, n ? 8 : 6);
  }, [n]), i = h.useCallback(function(l) {
    return function(u, s) {
      var a = rS.exec(u), f = a ? a[1].length : 0;
      return f === 3 || f === 6 || !!s && f === 4 || !!s && f === 8;
    }(l, n);
  }, [n]);
  return K.createElement(oS, or({}, r, { escape: o, format: t ? ef : void 0, process: ef, validate: i }));
};
function tf(e) {
  const t = [1, 3, 5].map((n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
  });
  return t[0] * 0.2126 + t[1] * 0.7152 + t[2] * 0.0722;
}
function nf({ label: e, value: t, change: n }) {
  return /* @__PURE__ */ C.jsxs("fieldset", { children: [
    /* @__PURE__ */ C.jsx("legend", { children: e }),
    /* @__PURE__ */ C.jsx(nS, { color: t, onChange: n }),
    /* @__PURE__ */ C.jsxs("label", { children: [
      "Hex color",
      /* @__PURE__ */ C.jsx(iS, { "aria-label": e + " hex color", color: t, onChange: n, prefixed: !0 })
    ] })
  ] });
}
function rf({ ratio: e, threshold: t }) {
  const n = e >= t;
  return /* @__PURE__ */ C.jsxs("td", { children: [
    /* @__PURE__ */ C.jsxs("span", { className: n ? "contrast-pass" : "contrast-fail", children: [
      /* @__PURE__ */ C.jsx("span", { "aria-hidden": "true", children: n ? "✓" : "✕" }),
      " ",
      n ? "Pass" : "Fail"
    ] }),
    " · ",
    t,
    ":1"
  ] });
}
function lS() {
  const [e, t] = h.useState("#29213a"), [n, r] = h.useState("#f7f1ff"), o = tf(e), i = tf(n), l = (Math.max(o, i) + 0.05) / (Math.min(o, i) + 0.05);
  return /* @__PURE__ */ C.jsxs("div", { className: "gradient-contrast", children: [
    /* @__PURE__ */ C.jsxs("div", { className: "contrast-pickers", children: [
      /* @__PURE__ */ C.jsx(nf, { label: "Text", value: e, change: t }),
      /* @__PURE__ */ C.jsx(nf, { label: "Background", value: n, change: r })
    ] }),
    /* @__PURE__ */ C.jsxs("div", { className: "contrast-specimen", style: { background: n, color: e }, children: [
      /* @__PURE__ */ C.jsx("strong", { children: "Aa" }),
      /* @__PURE__ */ C.jsx("span", { children: "Sample text on your background" })
    ] }),
    /* @__PURE__ */ C.jsxs("div", { "aria-live": "polite", children: [
      /* @__PURE__ */ C.jsxs("h2", { children: [
        l.toFixed(2),
        ":1 contrast ratio"
      ] }),
      /* @__PURE__ */ C.jsxs("table", { children: [
        /* @__PURE__ */ C.jsx("thead", { children: /* @__PURE__ */ C.jsxs("tr", { children: [
          /* @__PURE__ */ C.jsx("th", { children: "WCAG level" }),
          /* @__PURE__ */ C.jsx("th", { children: "Normal text" }),
          /* @__PURE__ */ C.jsx("th", { children: "Large text" })
        ] }) }),
        /* @__PURE__ */ C.jsx("tbody", { children: [["AA", 4.5, 3], ["AAA", 7, 4.5]].map(([u, s, a]) => /* @__PURE__ */ C.jsxs("tr", { children: [
          /* @__PURE__ */ C.jsx("th", { children: u }),
          /* @__PURE__ */ C.jsx(rf, { ratio: l, threshold: Number(s) }),
          /* @__PURE__ */ C.jsx(rf, { ratio: l, threshold: Number(a) })
        ] }, u)) })
      ] })
    ] }),
    /* @__PURE__ */ C.jsx("p", { children: "Large text starts at 24 CSS pixels, or about 18.7 CSS pixels for bold text." })
  ] });
}
const of = document.querySelector("[data-gradient-theme]");
of && $s(of).render(/* @__PURE__ */ C.jsx(Dg, { defaultTheme: "system", storageKey: "gradient-app-theme", children: /* @__PURE__ */ C.jsx($x, {}) }));
const lf = document.querySelector("[data-contrast]");
lf && $s(lf).render(/* @__PURE__ */ C.jsx(lS, {}));
