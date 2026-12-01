"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l = Symbol.for("react.element");
      var n = Symbol.for("react.portal");
      var p = Symbol.for("react.fragment");
      var q = Symbol.for("react.strict_mode");
      var r = Symbol.for("react.profiler");
      var t2 = Symbol.for("react.provider");
      var u = Symbol.for("react.context");
      var v = Symbol.for("react.forward_ref");
      var w = Symbol.for("react.suspense");
      var x = Symbol.for("react.memo");
      var y = Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z && a[z] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D = {};
      function E(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      E.prototype.isReactComponent = {};
      E.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E.prototype;
      function G(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      var H = G.prototype = new F();
      H.constructor = G;
      C(H, E.prototype);
      H.isPureReactComponent = true;
      var I = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K = { current: null };
      var L = { key: true, ref: true, __self: true, __source: true };
      function M(a, b, e) {
        var d, c = {}, k = null, h = null;
        if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e;
        else if (1 < g) {
          for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
          c.children = f;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K.current };
      }
      function N(a, b) {
        return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P = /\/+/g;
      function Q(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R(a, b, e, d, c) {
        var k = typeof a;
        if ("undefined" === k || "boolean" === k) a = null;
        var h = false;
        if (null === a) h = true;
        else switch (k) {
          case "string":
          case "number":
            h = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l:
              case n:
                h = true;
            }
        }
        if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
          return a2;
        })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
        h = 0;
        d = "" === d ? "." : d + ":";
        if (I(a)) for (var g = 0; g < a.length; g++) {
          k = a[g];
          var f = d + Q(k, g);
          h += R(k, b, e, f, c);
        }
        else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
        else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h;
      }
      function S(a, b, e) {
        if (null == a) return a;
        var d = [], c = 0;
        R(a, d, "", "", function(a2) {
          return b.call(e, a2, c++);
        });
        return d;
      }
      function T(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U = { current: null };
      var V = { transition: null };
      var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
      function X() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S, forEach: function(a, b, e) {
        S(a, function() {
          b.apply(this, arguments);
        }, e);
      }, count: function(a) {
        var b = 0;
        S(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G;
      exports.StrictMode = q;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
      exports.act = X;
      exports.cloneElement = function(a, b, e) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k = a.ref, h = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k = b.ref, h = K.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
        }
        var f = arguments.length - 2;
        if (1 === f) d.children = e;
        else if (1 < f) {
          g = Array(f);
          for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t2, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M;
      exports.createFactory = function(a) {
        var b = M.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V.transition;
        V.transition = {};
        try {
          a();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X;
      exports.useCallback = function(a, b) {
        return U.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e) {
        return U.current.useImperativeHandle(a, b, e);
      };
      exports.useInsertionEffect = function(a, b) {
        return U.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e) {
        return U.current.useReducer(a, b, e);
      };
      exports.useRef = function(a) {
        return U.current.useRef(a);
      };
      exports.useState = function(a) {
        return U.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e) {
        return U.current.useSyncExternalStore(a, b, e);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // node_modules/react/index.js
  var require_react = __commonJS({
    "node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e = a[d];
          if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
          else break a;
        }
      }
      function h(a) {
        return 0 === a.length ? null : a[0];
      }
      function k(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e = a.length, w = e >>> 1; d < w; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x = a[n];
            if (0 > g(C, c)) n < e && 0 > g(x, C) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
            else if (n < e && 0 > g(x, c)) a[d] = x, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l = performance;
        exports.unstable_now = function() {
          return l.now();
        };
      } else {
        p = Date, q = p.now();
        exports.unstable_now = function() {
          return p.now() - q;
        };
      }
      var l;
      var p;
      var q;
      var r = [];
      var t2 = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z = false;
      var A = false;
      var B = false;
      var D = "function" === typeof setTimeout ? setTimeout : null;
      var E = "function" === typeof clearTimeout ? clearTimeout : null;
      var F = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G(a) {
        for (var b = h(t2); null !== b; ) {
          if (null === b.callback) k(t2);
          else if (b.startTime <= a) k(t2), b.sortIndex = b.expirationTime, f(r, b);
          else break;
          b = h(t2);
        }
      }
      function H(a) {
        B = false;
        G(a);
        if (!A) if (null !== h(r)) A = true, I(J);
        else {
          var b = h(t2);
          null !== b && K(H, b.startTime - a);
        }
      }
      function J(a, b) {
        A = false;
        B && (B = false, E(L), L = -1);
        z = true;
        var c = y;
        try {
          G(b);
          for (v = h(r); null !== v && (!(v.expirationTime > b) || a && !M()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e ? v.callback = e : v === h(r) && k(r);
              G(b);
            } else k(r);
            v = h(r);
          }
          if (null !== v) var w = true;
          else {
            var m = h(t2);
            null !== m && K(H, m.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v = null, y = c, z = false;
        }
      }
      var N = false;
      var O = null;
      var L = -1;
      var P = 5;
      var Q = -1;
      function M() {
        return exports.unstable_now() - Q < P ? false : true;
      }
      function R() {
        if (null !== O) {
          var a = exports.unstable_now();
          Q = a;
          var b = true;
          try {
            b = O(true, a);
          } finally {
            b ? S() : (N = false, O = null);
          }
        } else N = false;
      }
      var S;
      if ("function" === typeof F) S = function() {
        F(R);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U = T.port2;
        T.port1.onmessage = R;
        S = function() {
          U.postMessage(null);
        };
      } else S = function() {
        D(R, 0);
      };
      var T;
      var U;
      function I(a) {
        O = a;
        N || (N = true, S());
      }
      function K(a, b) {
        L = D(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A || z || (A = true, I(J));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e = -1;
            break;
          case 2:
            e = 250;
            break;
          case 5:
            e = 1073741823;
            break;
          case 4:
            e = 1e4;
            break;
          default:
            e = 5e3;
        }
        e = c + e;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f(t2, a), null === h(r) && a === h(t2) && (B ? (E(L), L = -1) : B = true, K(H, c - d))) : (a.sortIndex = e, f(r, a), A || z || (A = true, I(J)));
        return a;
      };
      exports.unstable_shouldYield = M;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa = require_react();
      var ca = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da = /* @__PURE__ */ new Set();
      var ea = {};
      function fa(a, b) {
        ha(a, b);
        ha(a + "Capture", b);
      }
      function ha(a, b) {
        ea[a] = b;
        for (a = 0; a < b.length; a++) da.add(b[a]);
      }
      var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la = {};
      var ma = {};
      function oa(a) {
        if (ja.call(ma, a)) return true;
        if (ja.call(la, a)) return false;
        if (ka.test(a)) return ma[a] = true;
        la[a] = true;
        return false;
      }
      function pa(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e, f, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f;
        this.removeEmptyString = g;
      }
      var z = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra,
          sa
        );
        z[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta(a, b, c, d) {
        var e = z.hasOwnProperty(b) ? z[b] : null;
        if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = Symbol.for("react.element");
      var wa = Symbol.for("react.portal");
      var ya = Symbol.for("react.fragment");
      var za = Symbol.for("react.strict_mode");
      var Aa = Symbol.for("react.profiler");
      var Ba = Symbol.for("react.provider");
      var Ca = Symbol.for("react.context");
      var Da = Symbol.for("react.forward_ref");
      var Ea = Symbol.for("react.suspense");
      var Fa = Symbol.for("react.suspense_list");
      var Ga = Symbol.for("react.memo");
      var Ha = Symbol.for("react.lazy");
      Symbol.for("react.scope");
      Symbol.for("react.debug_trace_mode");
      var Ia = Symbol.for("react.offscreen");
      Symbol.for("react.legacy_hidden");
      Symbol.for("react.cache");
      Symbol.for("react.tracing_marker");
      var Ja = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja && a[Ja] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A = Object.assign;
      var La;
      function Ma(a) {
        if (void 0 === La) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La = b && b[1] || "";
        }
        return "\n" + La + a;
      }
      var Na = false;
      function Oa(a, b) {
        if (!a || Na) return "";
        Na = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l) {
              var d = l;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l) {
              d = l;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l) {
              d = l;
            }
            a();
          }
        } catch (l) {
          if (l && d && "string" === typeof l.stack) {
            for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h = f.length - 1; 1 <= g && 0 <= h && e[g] !== f[h]; ) h--;
            for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f[h]) {
              if (1 !== g || 1 !== h) {
                do
                  if (g--, h--, 0 > h || e[g] !== f[h]) {
                    var k = "\n" + e[g].replace(" at new ", " at ");
                    a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName));
                    return k;
                  }
                while (1 <= g && 0 <= h);
              }
              break;
            }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
      }
      function Pa(a) {
        switch (a.tag) {
          case 5:
            return Ma(a.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa(a.type, false), a;
          case 11:
            return a = Oa(a.type.render, false), a;
          case 1:
            return a = Oa(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca:
            return (a.displayName || "Context") + ".Consumer";
          case Ba:
            return (a._context.displayName || "Context") + ".Provider";
          case Da:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga:
            return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
          case Ha:
            b = a._payload;
            a = a._init;
            try {
              return Qa(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa(b);
          case 8:
            return b === za ? "StrictMode" : "Mode";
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
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e = c.get, f = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya(a, b) {
        var c = b.checked;
        return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
          for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa(c);
          b = null;
          for (e = 0; e < a.length; e++) {
            if (a[e].value === c) {
              a[e].selected = true;
              d && (a[e].defaultSelected = true);
              return;
            }
            null !== b || a[e].disabled || (b = a[e]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa(c) };
      }
      function ib(a, b) {
        var c = Sa(b.value), d = Sa(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = (function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e);
          });
        } : a;
      })(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e) : a[c] = e;
        }
      }
      var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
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
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e, f, g, h, k) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e, f, g, h, k) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e, f, g, h, k) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e = c.return;
          if (null === e) break;
          var f = e.alternate;
          if (null === f) {
            d = e.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e.child === f.child) {
            for (f = e.child; f; ) {
              if (f === c) return Xb(e), a;
              if (f === d) return Xb(e), b;
              f = f.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e, d = f;
          else {
            for (var g = false, h = e.child; h; ) {
              if (h === c) {
                g = true;
                c = e;
                d = f;
                break;
              }
              if (h === d) {
                g = true;
                d = e;
                c = f;
                break;
              }
              h = h.sibling;
            }
            if (!g) {
              for (h = f.child; h; ) {
                if (h === c) {
                  g = true;
                  c = f;
                  d = e;
                  break;
                }
                if (h === d) {
                  g = true;
                  d = f;
                  c = e;
                  break;
                }
                h = h.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca.unstable_scheduleCallback;
      var bc = ca.unstable_cancelCallback;
      var cc = ca.unstable_shouldYield;
      var dc = ca.unstable_requestPaint;
      var B = ca.unstable_now;
      var ec = ca.unstable_getCurrentPriorityLevel;
      var fc = ca.unstable_ImmediatePriority;
      var gc = ca.unstable_UserBlockingPriority;
      var hc = ca.unstable_NormalPriority;
      var ic = ca.unstable_LowPriority;
      var jc = ca.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a) {
        if (lc && "function" === typeof lc.onCommitFiberRoot) try {
          lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a) {
        switch (a & -a) {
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
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e = a.suspendedLanes, f = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h = g & ~e;
          0 !== h ? d = tc(h) : (f &= g, 0 !== f && (d = tc(f)));
        } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
        return d;
      }
      function vc(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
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
            return b + 5e3;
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
      function wc(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f = a.pendingLanes; 0 < f; ) {
          var g = 31 - oc(f), h = 1 << g, k = e[g];
          if (-1 === k) {
            if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
          } else k <= b && (a.expiredLanes |= h);
          f &= ~h;
        }
      }
      function xc(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a = rc;
        rc <<= 1;
        0 === (rc & 4194240) && (rc = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e = 31 - oc(c), f = 1 << e;
          b[e] = 0;
          d[e] = -1;
          a[e] = -1;
          c &= ~f;
        }
      }
      function Cc(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc(c), e = 1 << d;
          e & b | a[d] & b && (a[d] |= b);
          c &= ~e;
        }
      }
      var C = 0;
      function Dc(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = /* @__PURE__ */ new Map();
      var Pc = /* @__PURE__ */ new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e, f) {
        if (null === a || a.nativeEvent !== f) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e && -1 === b.indexOf(e) && b.push(e);
        return a;
      }
      function Uc(a, b, c, d, e) {
        switch (b) {
          case "focusin":
            return Lc = Tc(Lc, a, b, c, d, e), true;
          case "dragenter":
            return Mc = Tc(Mc, a, b, c, d, e), true;
          case "mouseover":
            return Nc = Tc(Nc, a, b, c, d, e), true;
          case "pointerover":
            var f = e.pointerId;
            Oc.set(f, Tc(Oc.get(f) || null, a, b, c, d, e));
            return true;
          case "gotpointercapture":
            return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a, b, c, d, e)), true;
        }
        return false;
      }
      function Vc(a) {
        var b = Wc(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc(a) && c.delete(b);
      }
      function $c() {
        Jc = false;
        null !== Lc && Xc(Lc) && (Lc = null);
        null !== Mc && Xc(Mc) && (Mc = null);
        null !== Nc && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad(b2, a);
        }
        if (0 < Kc.length) {
          ad(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc && ad(Lc, a);
        null !== Mc && ad(Mc, a);
        null !== Nc && ad(Nc, a);
        Oc.forEach(b);
        Pc.forEach(b);
        for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
      }
      var cd = ua.ReactCurrentBatchConfig;
      var dd = true;
      function ed(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function gd(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e = Yc(a, b, c, d);
          if (null === e) hd(a, b, d, id, c), Sc(a, d);
          else if (Uc(e, a, b, c, d)) d.stopPropagation();
          else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
            for (; null !== e; ) {
              var f = Cb(e);
              null !== f && Ec(f);
              f = Yc(a, b, c, d);
              null === f && hd(a, b, d, id, c);
              if (f === e) break;
              e = f;
            }
            null !== e && d.stopPropagation();
          } else hd(a, b, d, null, c);
        }
      }
      var id = null;
      function Yc(a, b, c, d) {
        id = null;
        a = xb(d);
        a = Wc(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id = a;
        return null;
      }
      function jd(a) {
        switch (a) {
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
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld = null;
      var md = null;
      function nd() {
        if (md) return md;
        var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
        for (a = 0; a < c && b[a] === e[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
        return md = e.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a) {
        function b(b2, d, e, f, g) {
          this._reactName = b2;
          this._targetInst = e;
          this.type = d;
          this.nativeEvent = f;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f) : f[c]);
          this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
        }, persist: function() {
        }, isPersistent: pd });
        return b;
      }
      var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td = rd(sd);
      var ud = A({}, sd, { view: 0, detail: 0 });
      var vd = rd(ud);
      var wd;
      var xd;
      var yd;
      var Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
        return wd;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd;
      } });
      var Bd = rd(Ad);
      var Cd = A({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A({}, ud, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A({}, sd, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A({}, sd, { data: 0 });
      var Ld = rd(Kd);
      var Md = {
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
      };
      var Nd = {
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
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A({}, ud, { key: function(a) {
        if (a.key) {
          var b = Md[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd = rd(Qd);
      var Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd = A({}, Ad, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd = rd(Yd);
      var $d = [9, 13, 27, 32];
      var ae = ia && "CompositionEvent" in window;
      var be = null;
      ia && "documentMode" in document && (be = document.documentMode);
      var ce = ia && "TextEvent" in window && !be;
      var de = ia && (!ae || be && 8 < be && 11 >= be);
      var ee = String.fromCharCode(32);
      var fe = false;
      function ge(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie = false;
      function je(a, b) {
        switch (a) {
          case "compositionend":
            return he(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe = true;
            return ee;
          case "textInput":
            return a = b.data, a === ee && fe ? null : a;
          default:
            return null;
        }
      }
      function ke(a, b) {
        if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
      }
      function ne(a, b, c, d) {
        Eb(d);
        b = oe(b, "onChange");
        0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe = null;
      var qe = null;
      function re(a) {
        se(a, 0);
      }
      function te(a) {
        var b = ue(a);
        if (Wa(b)) return a;
      }
      function ve(a, b) {
        if ("change" === a) return b;
      }
      var we = false;
      if (ia) {
        if (ia) {
          ye = "oninput" in document;
          if (!ye) {
            ze = document.createElement("div");
            ze.setAttribute("oninput", "return;");
            ye = "function" === typeof ze.oninput;
          }
          xe = ye;
        } else xe = false;
        we = xe && (!document.documentMode || 9 < document.documentMode);
      }
      var xe;
      var ye;
      var ze;
      function Ae() {
        pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
      }
      function Be(a) {
        if ("value" === a.propertyName && te(qe)) {
          var b = [];
          ne(b, qe, a, xb(a));
          Jb(re, b);
        }
      }
      function Ce(a, b, c) {
        "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
      }
      function De(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
      }
      function Ee(a, b) {
        if ("click" === a) return te(b);
      }
      function Fe(a, b) {
        if ("input" === a || "change" === a) return te(b);
      }
      function Ge(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He = "function" === typeof Object.is ? Object.is : Ge;
      function Ie(a, b) {
        if (He(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e = c[d];
          if (!ja.call(b, e) || !He(a[e], b[e])) return false;
        }
        return true;
      }
      function Je(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke(a, b) {
        var c = Je(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je(c);
        }
      }
      function Le(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me() {
        for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa(a.document);
        }
        return b;
      }
      function Ne(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe(a) {
        var b = Me(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e = c.textContent.length, f = Math.min(d.start, e);
              d = void 0 === d.end ? f : Math.min(d.end, e);
              !a.extend && f > d && (e = d, d = f, f = e);
              e = Ke(c, f);
              var g = Ke(
                c,
                d
              );
              e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe = null;
      var Re = null;
      var Se = null;
      var Te = false;
      function Ue(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
      }
      function Ve(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") };
      var Xe = {};
      var Ye = {};
      ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
      function Ze(a) {
        if (Xe[a]) return Xe[a];
        if (!We[a]) return a;
        var b = We[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
        return a;
      }
      var $e = Ze("animationend");
      var af = Ze("animationiteration");
      var bf = Ze("animationstart");
      var cf = Ze("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e = d.event;
          d = d.listeners;
          a: {
            var f = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h = d[g], k = h.instance, l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
            else for (g = 0; g < d.length; g++) {
              h = d[g];
              k = h.instance;
              l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e = ed;
            break;
          case 4:
            e = gd;
            break;
          default:
            e = fd;
        }
        c = e.bind(null, b, c, a);
        e = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
        d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
      }
      function hd(a, b, c, d, e) {
        var f = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h = d.stateNode.containerInfo;
            if (h === e || 8 === h.nodeType && h.parentNode === e) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k = g.tag;
              if (3 === k || 4 === k) {
                if (k = g.stateNode.containerInfo, k === e || 8 === k.nodeType && k.parentNode === e) return;
              }
              g = g.return;
            }
            for (; null !== h; ) {
              g = Wc(h);
              if (null === g) return;
              k = g.tag;
              if (5 === k || 6 === k) {
                d = f = g;
                continue a;
              }
              h = h.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f, e2 = xb(c), g2 = [];
          a: {
            var h2 = df.get(a);
            if (void 0 !== h2) {
              var k2 = td, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od(c)) break a;
                case "keydown":
                case "keyup":
                  k2 = Rd;
                  break;
                case "focusin":
                  n = "focus";
                  k2 = Fd;
                  break;
                case "focusout":
                  n = "blur";
                  k2 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k2 = Fd;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k2 = Bd;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k2 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k2 = Vd;
                  break;
                case $e:
                case af:
                case bf:
                  k2 = Hd;
                  break;
                case cf:
                  k2 = Xd;
                  break;
                case "scroll":
                  k2 = vd;
                  break;
                case "wheel":
                  k2 = Zd;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k2 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k2 = Td;
              }
              var t2 = 0 !== (b & 4), J = !t2 && "scroll" === a, x = t2 ? null !== h2 ? h2 + "Capture" : null : h2;
              t2 = [];
              for (var w = d2, u; null !== w; ) {
                u = w;
                var F = u.stateNode;
                5 === u.tag && null !== F && (u = F, null !== x && (F = Kb(w, x), null != F && t2.push(tf(w, F, u))));
                if (J) break;
                w = w.return;
              }
              0 < t2.length && (h2 = new k2(h2, n, null, c, e2), g2.push({ event: h2, listeners: t2 }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h2 = "mouseover" === a || "pointerover" === a;
              k2 = "mouseout" === a || "pointerout" === a;
              if (h2 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc(n) || n[uf])) break a;
              if (k2 || h2) {
                h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
                if (k2) {
                  if (n = c.relatedTarget || c.toElement, k2 = d2, n = n ? Wc(n) : null, null !== n && (J = Vb(n), n !== J || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k2 = null, n = d2;
                if (k2 !== n) {
                  t2 = Bd;
                  F = "onMouseLeave";
                  x = "onMouseEnter";
                  w = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t2 = Td, F = "onPointerLeave", x = "onPointerEnter", w = "pointer";
                  J = null == k2 ? h2 : ue(k2);
                  u = null == n ? h2 : ue(n);
                  h2 = new t2(F, w + "leave", k2, c, e2);
                  h2.target = J;
                  h2.relatedTarget = u;
                  F = null;
                  Wc(e2) === d2 && (t2 = new t2(x, w + "enter", n, c, e2), t2.target = u, t2.relatedTarget = J, F = t2);
                  J = F;
                  if (k2 && n) b: {
                    t2 = k2;
                    x = n;
                    w = 0;
                    for (u = t2; u; u = vf(u)) w++;
                    u = 0;
                    for (F = x; F; F = vf(F)) u++;
                    for (; 0 < w - u; ) t2 = vf(t2), w--;
                    for (; 0 < u - w; ) x = vf(x), u--;
                    for (; w--; ) {
                      if (t2 === x || null !== x && t2 === x.alternate) break b;
                      t2 = vf(t2);
                      x = vf(x);
                    }
                    t2 = null;
                  }
                  else t2 = null;
                  null !== k2 && wf(g2, h2, k2, t2, false);
                  null !== n && null !== J && wf(g2, J, n, t2, true);
                }
              }
            }
            a: {
              h2 = d2 ? ue(d2) : window;
              k2 = h2.nodeName && h2.nodeName.toLowerCase();
              if ("select" === k2 || "input" === k2 && "file" === h2.type) var na = ve;
              else if (me(h2)) if (we) na = Fe;
              else {
                na = De;
                var xa = Ce;
              }
              else (k2 = h2.nodeName) && "input" === k2.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
              if (na && (na = na(a, d2))) {
                ne(g2, na, c, e2);
                break a;
              }
              xa && xa(a, h2, d2);
              "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
            }
            xa = d2 ? ue(d2) : window;
            switch (a) {
              case "focusin":
                if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
                break;
              case "focusout":
                Se = Re = Qe = null;
                break;
              case "mousedown":
                Te = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te = false;
                Ue(g2, c, e2);
                break;
              case "selectionchange":
                if (Pe) break;
              case "keydown":
              case "keyup":
                Ue(g2, c, e2);
            }
            var $a;
            if (ae) b: {
              switch (a) {
                case "compositionstart":
                  var ba = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba = "onCompositionUpdate";
                  break b;
              }
              ba = void 0;
            }
            else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
            ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
            if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
          }
          se(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e = a, f = e.stateNode;
          5 === e.tag && null !== f && (e = f, f = Kb(a, c), null != f && d.unshift(tf(a, f, e)), f = Kb(a, b), null != f && d.push(tf(a, f, e)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e) {
        for (var f = b._reactName, g = []; null !== c && c !== d; ) {
          var h = c, k = h.alternate, l = h.stateNode;
          if (null !== k && k === d) break;
          5 === h.tag && null !== l && (h = l, e ? (k = Kb(c, f), null != k && g.unshift(tf(c, k, h))) : e || (k = Kb(c, f), null != k && g.push(tf(c, k, h))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e = c.nextSibling;
          a.removeChild(c);
          if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e = {}, f;
        for (f in c) e[f] = b[f];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
        return e;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E(Wf);
        E(H);
      }
      function ag(a, b, c) {
        if (H.current !== Vf) throw Error(p(168));
        G(H, b);
        G(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
        return A({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H.current;
        G(H, a);
        G(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
        G(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e = 32 - oc(d) - 1;
        d &= ~(1 << e);
        c += 1;
        var f = 32 - oc(b) + e;
        if (30 < f) {
          var g = e - e % 5;
          f = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e -= g;
          rg = 1 << 32 - oc(b) + e | c << e | d;
          sg = f + a;
        } else rg = 1 << f | c << e | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I) return Fg(a), I = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e = d, f = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
            b = function(a2) {
              var b2 = e.refs;
              null === a2 ? delete b2[f] : b2[f] = a2;
            };
            b._stringRef = f;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k(a2, b2, c2, d2) {
          var f2 = c2.type;
          if (f2 === ya) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f2) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha:
                var d2 = b2._init;
                return q(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e2 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va:
                return c2.key === e2 ? k(a2, b2, c2, d2) : null;
              case wa:
                return c2.key === e2 ? l(a2, b2, c2, d2) : null;
              case Ha:
                return e2 = c2._init, r(
                  a2,
                  b2,
                  e2(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e2 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e2) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k(b2, a2, d2, e2);
              case wa:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
              case Ha:
                var f2 = d2._init;
                return y(a2, b2, c2, f2(d2._payload), e2);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e2, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e2, g2, h2, k2) {
          for (var l2 = null, m2 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h2.length; w++) {
            u.index > w ? (x = u, u = null) : x = u.sibling;
            var n2 = r(e2, u, h2[w], k2);
            if (null === n2) {
              null === u && (u = x);
              break;
            }
            a && u && null === n2.alternate && b(e2, u);
            g2 = f(n2, g2, w);
            null === m2 ? l2 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x;
          }
          if (w === h2.length) return c(e2, u), I && tg(e2, w), l2;
          if (null === u) {
            for (; w < h2.length; w++) u = q(e2, h2[w], k2), null !== u && (g2 = f(u, g2, w), null === m2 ? l2 = u : m2.sibling = u, m2 = u);
            I && tg(e2, w);
            return l2;
          }
          for (u = d(e2, u); w < h2.length; w++) x = y(u, e2, w, h2[w], k2), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f(x, g2, w), null === m2 ? l2 = x : m2.sibling = x, m2 = x);
          a && u.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function t2(e2, g2, h2, k2) {
          var l2 = Ka(h2);
          if ("function" !== typeof l2) throw Error(p(150));
          h2 = l2.call(h2);
          if (null == h2) throw Error(p(151));
          for (var u = l2 = null, m2 = g2, w = g2 = 0, x = null, n2 = h2.next(); null !== m2 && !n2.done; w++, n2 = h2.next()) {
            m2.index > w ? (x = m2, m2 = null) : x = m2.sibling;
            var t3 = r(e2, m2, n2.value, k2);
            if (null === t3) {
              null === m2 && (m2 = x);
              break;
            }
            a && m2 && null === t3.alternate && b(e2, m2);
            g2 = f(t3, g2, w);
            null === u ? l2 = t3 : u.sibling = t3;
            u = t3;
            m2 = x;
          }
          if (n2.done) return c(
            e2,
            m2
          ), I && tg(e2, w), l2;
          if (null === m2) {
            for (; !n2.done; w++, n2 = h2.next()) n2 = q(e2, n2.value, k2), null !== n2 && (g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
            I && tg(e2, w);
            return l2;
          }
          for (m2 = d(e2, m2); !n2.done; w++, n2 = h2.next()) n2 = y(m2, e2, w, n2.value, k2), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w : n2.key), g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
          a && m2.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function J(a2, d2, f2, h2) {
          "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
          if ("object" === typeof f2 && null !== f2) {
            switch (f2.$$typeof) {
              case va:
                a: {
                  for (var k2 = f2.key, l2 = d2; null !== l2; ) {
                    if (l2.key === k2) {
                      k2 = f2.type;
                      if (k2 === ya) {
                        if (7 === l2.tag) {
                          c(a2, l2.sibling);
                          d2 = e(l2, f2.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l2.elementType === k2 || "object" === typeof k2 && null !== k2 && k2.$$typeof === Ha && Ng(k2) === l2.type) {
                        c(a2, l2.sibling);
                        d2 = e(l2, f2.props);
                        d2.ref = Lg(a2, l2, f2);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l2);
                      break;
                    } else b(a2, l2);
                    l2 = l2.sibling;
                  }
                  f2.type === ya ? (d2 = Tg(f2.props.children, a2.mode, h2, f2.key), d2.return = a2, a2 = d2) : (h2 = Rg(f2.type, f2.key, f2.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f2), h2.return = a2, a2 = h2);
                }
                return g(a2);
              case wa:
                a: {
                  for (l2 = f2.key; null !== d2; ) {
                    if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                      c(a2, d2.sibling);
                      d2 = e(d2, f2.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f2, a2.mode, h2);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha:
                return l2 = f2._init, J(a2, d2, l2(f2._payload), h2);
            }
            if (eb(f2)) return n(a2, d2, f2, h2);
            if (Ka(f2)) return t2(a2, d2, f2, h2);
            Mg(a2, f2);
          }
          return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f2, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e = b.interleaved;
        null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K & 2)) {
          var e = d.pending;
          null === e ? b.next = b : (b.next = e.next, e.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e = d.interleaved;
        null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e = null, f = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f ? e = f = g : f = f.next = g;
              c = c.next;
            } while (null !== c);
            null === f ? e = f = b : f = f.next = b;
          } else e = f = b;
          c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e = a.updateQueue;
        jh = false;
        var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
        if (null !== h) {
          e.shared.pending = null;
          var k = h, l = k.next;
          k.next = null;
          null === g ? f = l : g.next = l;
          g = k;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h = m.lastBaseUpdate, h !== g && (null === h ? m.firstBaseUpdate = l : h.next = l, m.lastBaseUpdate = k));
        }
        if (null !== f) {
          var q = e.baseState;
          g = 0;
          m = l = k = null;
          h = f;
          do {
            var r = h.lane, y = h.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y,
                lane: 0,
                tag: h.tag,
                payload: h.payload,
                callback: h.callback,
                next: null
              });
              a: {
                var n = a, t2 = h;
                r = b;
                y = c;
                switch (t2.tag) {
                  case 1:
                    n = t2.payload;
                    if ("function" === typeof n) {
                      q = n.call(y, q, r);
                      break a;
                    }
                    q = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t2.payload;
                    r = "function" === typeof n ? n.call(y, q, r) : n;
                    if (null === r || void 0 === r) break a;
                    q = A({}, q, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h.callback && 0 !== h.lane && (a.flags |= 64, r = e.effects, null === r ? e.effects = [h] : r.push(h));
            } else y = { eventTime: y, lane: r, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m ? (l = m = y, k = q) : m = m.next = y, g |= r;
            h = h.next;
            if (null === h) if (h = e.shared.pending, null === h) break;
            else r = h, h = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
          } while (1);
          null === m && (k = q);
          e.baseState = k;
          e.firstBaseUpdate = l;
          e.lastBaseUpdate = m;
          b = e.shared.interleaved;
          if (null !== b) {
            e = b;
            do
              g |= e.lane, e = e.next;
            while (e !== b);
          } else null === f && (e.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e = d.callback;
          if (null !== e) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e) throw Error(p(191, e));
            e.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G(wh, b);
        G(vh, a);
        G(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E(uh);
        G(uh, b);
      }
      function zh() {
        E(uh);
        E(vh);
        E(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G(vh, a), G(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E(uh), E(vh));
      }
      var L = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua.ReactCurrentDispatcher;
      var Gh = ua.ReactCurrentBatchConfig;
      var Hh = 0;
      var M = null;
      var N = null;
      var O = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e, f) {
        Hh = f;
        M = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e);
        if (Jh) {
          f = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f) throw Error(p(301));
            f += 1;
            O = N = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N && null !== N.next;
        Hh = 0;
        O = N = M = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O ? M.memoizedState = O = a : O = O.next = a;
        return O;
      }
      function Uh() {
        if (null === N) {
          var a = M.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N.next;
        var b = null === O ? M.memoizedState : O.next;
        if (null !== b) O = b, N = a;
        else {
          if (null === a) throw Error(p(310));
          N = a;
          a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
          null === O ? M.memoizedState = O = a : O = O.next = a;
        }
        return O;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N, e = d.baseQueue, f = c.pending;
        if (null !== f) {
          if (null !== e) {
            var g = e.next;
            e.next = f.next;
            f.next = g;
          }
          d.baseQueue = e = f;
          c.pending = null;
        }
        if (null !== e) {
          f = e.next;
          d = d.baseState;
          var h = g = null, k = null, l = f;
          do {
            var m = l.lane;
            if ((Hh & m) === m) null !== k && (k = k.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a(d, l.action);
            else {
              var q = {
                lane: m,
                action: l.action,
                hasEagerState: l.hasEagerState,
                eagerState: l.eagerState,
                next: null
              };
              null === k ? (h = k = q, g = d) : k = k.next = q;
              M.lanes |= m;
              rh |= m;
            }
            l = l.next;
          } while (null !== l && l !== f);
          null === k ? g = d : k.next = h;
          He(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e = a;
          do
            f = e.lane, M.lanes |= f, rh |= f, e = e.next;
          while (e !== a);
        } else null === e && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e = c.pending, f = b.memoizedState;
        if (null !== e) {
          c.pending = null;
          var g = e = e.next;
          do
            f = a(f, g.action), g = g.next;
          while (g !== e);
          He(f, b.memoizedState) || (dh = true);
          b.memoizedState = f;
          null === b.baseQueue && (b.baseState = f);
          c.lastRenderedState = f;
        }
        return [f, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
        f && (d.memoizedState = e, dh = true);
        d = d.queue;
        $h(ai.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f || null !== O && O.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e, b), void 0, null);
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e);
        }
        return e;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei(b) && fi(a);
      }
      function ai(a, b, c) {
        return c(function() {
          ei(b) && fi(a);
        });
      }
      function ei(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii.bind(null, M, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e = Th();
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e = Uh();
        d = void 0 === d ? null : d;
        var f = void 0;
        if (null !== N) {
          var g = N.memoizedState;
          f = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e.memoizedState = bi(b, c, f, d);
            return;
          }
        }
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, f, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni(a, b) {
        return li(4, 2, a, b);
      }
      function oi(a, b) {
        return li(4, 4, a, b);
      }
      function pi(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi.bind(null, b, a), c);
      }
      function ri() {
      }
      function si(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e = R();
          gi(c, a, d, e);
          Bi(c, b, d);
        }
      }
      function ii(a, b, c) {
        var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, e);
        else {
          var f = a.alternate;
          if (0 === a.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
            var g = b.lastRenderedState, h = f(g, c);
            e.hasEagerState = true;
            e.eagerState = h;
            if (He(h, g)) {
              var k = b.interleaved;
              null === k ? (e.next = e, gh(b)) : (e.next = k.next, k.next = e);
              b.interleaved = e;
              return;
            }
          } catch (l) {
          } finally {
          }
          c = hh(a, b, e, d);
          null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
        }
      }
      function zi(a) {
        var b = a.alternate;
        return a === M || null !== b && b === M;
      }
      function Ai(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M, e = Th();
        if (I) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e.memoizedState = c;
        var f = { value: c, getSnapshot: b };
        e.queue = f;
        mi(ai.bind(
          null,
          d,
          f,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q.identifierPrefix;
        if (I) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui(b, N.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a) {
        var b = Uh();
        return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a, b) {
        if (a && a.defaultProps) {
          b = A({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.tag = 1;
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R(), d = yi(a), e = mh(c, d);
        e.tag = 2;
        void 0 !== b && null !== b && (e.callback = b);
        b = nh(a, e, d);
        null !== b && (gi(b, a, d, c), oh(b, a, d));
      } };
      function Fi(a, b, c, d, e, f, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f) : true;
      }
      function Gi(a, b, c) {
        var d = false, e = Vf;
        var f = b.contextType;
        "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
        b = new b(c, f);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
        return b;
      }
      function Hi(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
      }
      function Ii(a, b, c, d) {
        var e = a.stateNode;
        e.props = c;
        e.state = a.memoizedState;
        e.refs = {};
        kh(a);
        var f = b.contextType;
        "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H.current, e.context = Yf(a, f));
        e.state = a.memoizedState;
        f = b.getDerivedStateFromProps;
        "function" === typeof f && (Di(a, b, f, c), e.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
        "function" === typeof e.componentDidMount && (a.flags |= 4194308);
      }
      function Ji(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa(d), d = d.return;
          while (d);
          var e = c;
        } catch (f) {
          e = "\nError generating stack: " + f.message + "\n" + f.stack;
        }
        return { value: a, source: b, stack: e, digest: null };
      }
      function Ki(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi || (Oi = true, Pi = d);
          Li(a, b);
        };
        return c;
      }
      function Qi(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e = b.value;
          c.payload = function() {
            return d(e);
          };
          c.callback = function() {
            Li(a, b);
          };
        }
        var f = a.stateNode;
        null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
          Li(a, b);
          "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi();
          var e = /* @__PURE__ */ new Set();
          d.set(b, e);
        } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
        e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
      }
      function Ui(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi(a, b, c, d, e) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e;
        return a;
      }
      var Wi = ua.ReactCurrentOwner;
      var dh = false;
      function Xi(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi(a, b, c, d, e) {
        c = c.render;
        var f = b.ref;
        ch(b, e);
        d = Nh(a, b, c, d, f, e);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && c && vg(b);
        b.flags |= 1;
        Xi(a, b, d, e);
        return b.child;
      }
      function $i(a, b, c, d, e) {
        if (null === a) {
          var f = c.type;
          if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f, bj(a, b, f, d, e);
          a = Rg(c.type, null, d, b, b.mode, e);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f = a.child;
        if (0 === (a.lanes & e)) {
          var g = f.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie;
          if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
        }
        b.flags |= 1;
        a = Pg(f, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e) {
        if (null !== a) {
          var f = a.memoizedProps;
          if (Ie(f, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi(a, b, e);
        }
        return cj(a, b, c, d, e);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e = d.children, f = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f ? f.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f ? f.baseLanes : c;
          G(ej, fj);
          fj |= d;
        }
        else null !== f ? (d = f.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
        Xi(a, b, e, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e) {
        var f = Zf(c) ? Xf : H.current;
        f = Yf(b, f);
        ch(b, e);
        c = Nh(a, b, c, d, f, e);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && d && vg(b);
        b.flags |= 1;
        Xi(a, b, c, e);
        return b.child;
      }
      function hj(a, b, c, d, e) {
        if (Zf(c)) {
          var f = true;
          cg(b);
        } else f = false;
        ch(b, e);
        if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
        else if (null === a) {
          var g = b.stateNode, h = b.memoizedProps;
          g.props = h;
          var k = g.context, l = c.contextType;
          "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c) ? Xf : H.current, l = Yf(b, l));
          var m = c.getDerivedStateFromProps, q = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Hi(b, g, d, l);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          k = b.memoizedState;
          h !== d || r !== k || Wf.current || jh ? ("function" === typeof m && (Di(b, c, m, d), k = b.memoizedState), (h = jh || Fi(b, c, h, d, r, k, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h = b.memoizedProps;
          l = b.type === b.elementType ? h : Ci(b.type, h);
          g.props = l;
          q = b.pendingProps;
          r = g.context;
          k = c.contextType;
          "object" === typeof k && null !== k ? k = eh(k) : (k = Zf(c) ? Xf : H.current, k = Yf(b, k));
          var y = c.getDerivedStateFromProps;
          (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q || r !== k) && Hi(b, g, d, k);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          var n = b.memoizedState;
          h !== q || r !== n || Wf.current || jh ? ("function" === typeof y && (Di(b, c, y, d), n = b.memoizedState), (l = jh || Fi(b, c, l, d, r, n, k) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k, d = l) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f, e);
      }
      function jj(a, b, c, d, e, f) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e && dg(b, c, false), Zi(a, b, f);
        d = b.stateNode;
        Wi.current = b;
        var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f), b.child = Ug(b, null, h, f)) : Xi(a, b, h, f);
        b.memoizedState = d.state;
        e && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e) {
        Ig();
        Jg(e);
        b.flags |= 256;
        Xi(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e = L.current, f = false, g = 0 !== (b.flags & 128), h;
        (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
        if (h) f = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e |= 1;
        G(L, e & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a = Tg(a, d, c, null), f.return = b, a.return = b, f.sibling = a, b.child = f, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e = a.memoizedState;
        if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
        if (f) {
          f = d.fallback;
          g = b.mode;
          e = a.child;
          h = e.sibling;
          var k = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k, b.deletions = null) : (d = Pg(e, k), d.subtreeFlags = e.subtreeFlags & 14680064);
          null !== h ? f = Pg(h, f) : (f = Tg(f, g, c, null), f.flags |= 2);
          f.return = b;
          d.return = b;
          d.sibling = f;
          b.child = d;
          d = f;
          f = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f.memoizedState = g;
          f.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f = a.child;
        a = f.sibling;
        d = Pg(f, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e, f, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f = d.fallback;
          e = b.mode;
          d = pj({ mode: "visible", children: d.children }, e, 0, null);
          f = Tg(f, e, g, null);
          f.flags |= 2;
          d.return = b;
          f.return = b;
          d.sibling = f;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e.data) {
          d = e.nextSibling && e.nextSibling.dataset;
          if (d) var h = d.dgst;
          d = h;
          f = Error(p(419));
          d = Ki(f, d, void 0);
          return sj(a, b, g, d);
        }
        h = 0 !== (g & a.childLanes);
        if (dh || h) {
          d = Q;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e = 2;
                break;
              case 16:
                e = 8;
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
                e = 32;
                break;
              case 536870912:
                e = 268435456;
                break;
              default:
                e = 0;
            }
            e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
            0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a, e), gi(d, a, e, -1));
          }
          tj();
          d = Ki(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
        a = f.treeContext;
        yg = Lf(e.nextSibling);
        xg = b;
        I = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e) {
        var f = a.memoizedState;
        null === f ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c, f.tailMode = e);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e = d.revealOrder, f = d.tail;
        Xi(a, b, d.children, c);
        d = L.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G(L, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e) {
          case "forwards":
            c = b.child;
            for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
            c = e;
            null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
            wj(b, false, e, c, f);
            break;
          case "backwards":
            c = null;
            e = b.child;
            for (b.child = null; null !== e; ) {
              a = e.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e;
                break;
              }
              a = e.sibling;
              e.sibling = c;
              c = e;
              e = a;
            }
            wj(b, true, c, null, f);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e = b.memoizedProps.value;
            G(Wg, d._currentValue);
            d._currentValue = e;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G(L, L.current & 1);
              a = Zi(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G(L, L.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e = b.memoizedState;
            null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
            G(L, L.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e = a.memoizedProps;
        if (e !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f = null;
          switch (c) {
            case "input":
              e = Ya(a, e);
              d = Ya(a, d);
              f = [];
              break;
            case "select":
              e = A({}, e, { value: void 0 });
              d = A({}, d, { value: void 0 });
              f = [];
              break;
            case "textarea":
              e = gb(a, e);
              d = gb(a, d);
              f = [];
              break;
            default:
              "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
            var h = e[l];
            for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
          for (l in d) {
            var k = d[l];
            h = null != e ? e[l] : void 0;
            if (d.hasOwnProperty(l) && k !== h && (null != k || null != h)) if ("style" === l) if (h) {
              for (g in h) !h.hasOwnProperty(g) || k && k.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k) k.hasOwnProperty(g) && h[g] !== k[g] && (c || (c = {}), c[g] = k[g]);
            } else c || (f || (f = []), f.push(
              l,
              c
            )), c = k;
            else "dangerouslySetInnerHTML" === l ? (k = k ? k.__html : void 0, h = h ? h.__html : void 0, null != k && h !== k && (f = f || []).push(l, k)) : "children" === l ? "string" !== typeof k && "number" !== typeof k || (f = f || []).push(l, "" + k) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k && "onScroll" === l && D("scroll", a), f || h === k || (f = [])) : (f = f || []).push(l, k));
          }
          c && (f = f || []).push("style", c);
          var l = f;
          if (b.updateQueue = l) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
        else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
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
            return S(b), null;
          case 1:
            return Zf(b.type) && $f(), S(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E(Wf);
            E(H);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S(b);
            return null;
          case 5:
            Bh(b);
            var e = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D("cancel", d);
                    D("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e = 0; e < lf.length; e++) D(lf[e], d);
                    break;
                  case "source":
                    D("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D(
                      "error",
                      d
                    );
                    D("load", d);
                    break;
                  case "details":
                    D("toggle", d);
                    break;
                  case "input":
                    Za(d, f);
                    D("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f.multiple };
                    D("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f), D("invalid", d);
                }
                ub(c, f);
                e = null;
                for (var g in f) if (f.hasOwnProperty(g)) {
                  var h = f[g];
                  "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f.suppressHydrationWarning && Af(
                    d.textContent,
                    h,
                    a
                  ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va(d);
                    db(d, f, true);
                    break;
                  case "textarea":
                    Va(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f.onClick && (d.onclick = Bf);
                }
                d = e;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e.nodeType ? e : e.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D("cancel", a);
                      D("close", a);
                      e = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D("load", a);
                      e = d;
                      break;
                    case "video":
                    case "audio":
                      for (e = 0; e < lf.length; e++) D(lf[e], a);
                      e = d;
                      break;
                    case "source":
                      D("error", a);
                      e = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D(
                        "error",
                        a
                      );
                      D("load", a);
                      e = d;
                      break;
                    case "details":
                      D("toggle", a);
                      e = d;
                      break;
                    case "input":
                      Za(a, d);
                      e = Ya(a, d);
                      D("invalid", a);
                      break;
                    case "option":
                      e = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e = A({}, d, { value: void 0 });
                      D("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e = gb(a, d);
                      D("invalid", a);
                      break;
                    default:
                      e = d;
                  }
                  ub(c, e);
                  h = e;
                  for (f in h) if (h.hasOwnProperty(f)) {
                    var k = h[f];
                    "style" === f ? sb(a, k) : "dangerouslySetInnerHTML" === f ? (k = k ? k.__html : void 0, null != k && nb(a, k)) : "children" === f ? "string" === typeof k ? ("textarea" !== c || "" !== k) && ob(a, k) : "number" === typeof k && ob(a, "" + k) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k && "onScroll" === f && D("scroll", a) : null != k && ta(a, f, k, g));
                  }
                  switch (c) {
                    case "input":
                      Va(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f = d.value;
                      null != f ? fb(a, !!d.multiple, f, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S(b);
            return null;
          case 13:
            E(L);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
              else if (f = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f) throw Error(p(318));
                  f = b.memoizedState;
                  f = null !== f ? f.dehydrated : null;
                  if (!f) throw Error(p(317));
                  f[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S(b);
                f = false;
              } else null !== zg && (Fj(zg), zg = null), f = true;
              if (!f) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
          case 10:
            return ah(b.type._context), S(b), null;
          case 17:
            return Zf(b.type) && $f(), S(b), null;
          case 19:
            E(L);
            f = b.memoizedState;
            if (null === f) return S(b), null;
            d = 0 !== (b.flags & 128);
            g = f.rendering;
            if (null === g) if (d) Dj(f, false);
            else {
              if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f = c, a = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a = g.dependencies, f.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G(L, L.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S(b), null;
              } else 2 * B() - f.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
              f.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f.last, null !== c ? c.sibling = g : b.child = g, f.last = g);
            }
            if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
            S(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E(L);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E(L), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me();
        if (Ne(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e = d.anchorOffset, f = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f.nodeType;
              } catch (F) {
                c = null;
                break a;
              }
              var g = 0, h = -1, k = -1, l = 0, m = 0, q = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q !== c || 0 !== e && 3 !== q.nodeType || (h = g + e);
                  q !== f || 0 !== d && 3 !== q.nodeType || (k = g + d);
                  3 === q.nodeType && (g += q.nodeValue.length);
                  if (null === (y = q.firstChild)) break;
                  r = q;
                  q = y;
                }
                for (; ; ) {
                  if (q === a) break b;
                  r === c && ++l === e && (h = g);
                  r === f && ++m === d && (k = g);
                  if (null !== (y = q.nextSibling)) break;
                  q = r;
                  r = q.parentNode;
                }
                q = y;
              }
              c = -1 === h || -1 === k ? null : { start: h, end: k };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
        else for (; null !== V; ) {
          b = V;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t2 = n.memoizedProps, J = n.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t2 : Ci(b.type, t2), J);
                  x.__reactInternalSnapshotBeforeUpdate = w;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F) {
            W(b, b.return, F);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V = a;
            break;
          }
          V = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e = d = d.next;
          do {
            if ((e.tag & a) === a) {
              var f = e.destroy;
              e.destroy = void 0;
              void 0 !== f && Mj(b, c, f);
            }
            e = e.next;
          } while (e !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
          lc.onCommitFiberUnmount(kc, c);
        } catch (h) {
        }
        switch (c.tag) {
          case 5:
            U || Lj(c, b);
          case 6:
            var d = X, e = Xj;
            X = null;
            Yj(a, b, c);
            X = d;
            Xj = e;
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
            break;
          case 18:
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
            break;
          case 4:
            d = X;
            e = Xj;
            X = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X = d;
            Xj = e;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e = d = d.next;
              do {
                var f = e, g = f.destroy;
                f = f.tag;
                void 0 !== g && (0 !== (f & 2) ? Mj(c, b, g) : 0 !== (f & 4) && Mj(c, b, g));
                e = e.next;
              } while (e !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h) {
              W(c, b, h);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e = c[d];
          try {
            var f = a, g = b, h = g;
            a: for (; null !== h; ) {
              switch (h.tag) {
                case 5:
                  X = h.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h = h.return;
            }
            if (null === X) throw Error(p(160));
            Zj(f, g, e);
            X = null;
            Xj = false;
            var k = e.alternate;
            null !== k && (k.return = null);
            e.return = null;
          } catch (l) {
            W(e, b, l);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t2) {
                W(a, a.return, t2);
              }
              try {
                Pj(5, a, a.return);
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e = a.stateNode;
              try {
                ob(e, "");
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
            if (d & 4 && (e = a.stateNode, null != e)) {
              var f = a.memoizedProps, g = null !== c ? c.memoizedProps : f, h = a.type, k = a.updateQueue;
              a.updateQueue = null;
              if (null !== k) try {
                "input" === h && "radio" === f.type && null != f.name && ab(e, f);
                vb(h, g);
                var l = vb(h, f);
                for (g = 0; g < k.length; g += 2) {
                  var m = k[g], q = k[g + 1];
                  "style" === m ? sb(e, q) : "dangerouslySetInnerHTML" === m ? nb(e, q) : "children" === m ? ob(e, q) : ta(e, m, q, l);
                }
                switch (h) {
                  case "input":
                    bb(e, f);
                    break;
                  case "textarea":
                    ib(e, f);
                    break;
                  case "select":
                    var r = e._wrapperState.wasMultiple;
                    e._wrapperState.wasMultiple = !!f.multiple;
                    var y = f.value;
                    null != y ? fb(e, !!f.multiple, y, false) : r !== !!f.multiple && (null != f.defaultValue ? fb(
                      e,
                      !!f.multiple,
                      f.defaultValue,
                      true
                    ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
                }
                e[Pf] = f;
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e = a.stateNode;
              f = a.memoizedProps;
              try {
                e.nodeValue = f;
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t2) {
              W(a, a.return, t2);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e = a.child;
            e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U = (l = U) || m, ck(b, a), U = l) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l) && !m && 0 !== (a.mode & 1)) for (V = a, m = a.child; null !== m; ) {
                for (q = V = m; null !== V; ) {
                  r = V;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t2) {
                          W(d, c, t2);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V = y) : gk(q);
                }
                m = m.sibling;
              }
              a: for (m = null, q = a; ; ) {
                if (5 === q.tag) {
                  if (null === m) {
                    m = q;
                    try {
                      e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h = q.stateNode, k = q.memoizedProps.style, g = void 0 !== k && null !== k && k.hasOwnProperty("display") ? k.display : null, h.style.display = rb("display", g));
                    } catch (t2) {
                      W(a, a.return, t2);
                    }
                  }
                } else if (6 === q.tag) {
                  if (null === m) try {
                    q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                  } catch (t2) {
                    W(a, a.return, t2);
                  }
                } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a) && null !== q.child) {
                  q.child.return = q;
                  q = q.child;
                  continue;
                }
                if (q === a) break a;
                for (; null === q.sibling; ) {
                  if (null === q.return || q.return === a) break a;
                  m === q && (m = null);
                  q = q.return;
                }
                m === q && (m = null);
                q.sibling.return = q.return;
                q = q.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e = d.stateNode;
                d.flags & 32 && (ob(e, ""), d.flags &= -33);
                var f = Uj(a);
                Wj(a, f, e);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h = Uj(a);
                Vj(a, h, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k) {
            W(a, a.return, k);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V; ) {
          var e = V, f = e.child;
          if (22 === e.tag && d) {
            var g = null !== e.memoizedState || Jj;
            if (!g) {
              var h = e.alternate, k = null !== h && null !== h.memoizedState || U;
              h = Jj;
              var l = U;
              Jj = g;
              if ((U = k) && !l) for (V = e; null !== V; ) g = V, k = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k ? (k.return = g, V = k) : jk(e);
              for (; null !== f; ) V = f, ik(f, b, c), f = f.sibling;
              V = e;
              Jj = h;
              U = l;
            }
            kk(a, b, c);
          } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V; ) {
          var b = V;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
                  else {
                    var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                    d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f = b.updateQueue;
                  null !== f && sh(b, f, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h;
                    var k = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k.autoFocus && c.focus();
                        break;
                      case "img":
                        k.src && (c.src = k.src);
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
                  if (null === b.memoizedState) {
                    var l = b.alternate;
                    if (null !== l) {
                      var m = l.memoizedState;
                      if (null !== m) {
                        var q = m.dehydrated;
                        null !== q && bd(q);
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
                  throw Error(p(163));
              }
              U || b.flags & 512 && Rj(b);
            } catch (r) {
              W(b, b.return, r);
            }
          }
          if (b === a) {
            V = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function gk(a) {
        for (; null !== V; ) {
          var b = V;
          if (b === a) {
            V = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function jk(a) {
        for (; null !== V; ) {
          var b = V;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k) {
                  W(b, c, k);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k) {
                    W(b, e, k);
                  }
                }
                var f = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, f, k);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, g, k);
                }
            }
          } catch (k) {
            W(b, b.return, k);
          }
          if (b === a) {
            V = null;
            break;
          }
          var h = b.sibling;
          if (null !== h) {
            h.return = b.return;
            V = h;
            break;
          }
          V = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua.ReactCurrentDispatcher;
      var nk = ua.ReactCurrentOwner;
      var ok = ua.ReactCurrentBatchConfig;
      var K = 0;
      var Q = null;
      var Y = null;
      var Z = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R() {
        return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac(a, c, d);
        if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc(a, b);
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K & 6) && jg();
          }), c = null;
          else {
            switch (Dc(d)) {
              case 1:
                c = fc;
                break;
              case 4:
                c = gc;
                break;
              case 16:
                c = hc;
                break;
              case 536870912:
                c = jc;
                break;
              default:
                c = hc;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e = K;
          K |= 2;
          var f = Jk();
          if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h) {
              Mk(a, h);
            }
          while (1);
          $g();
          mk.current = f;
          K = e;
          null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
          if (6 === b) Ck(a, d);
          else {
            e = a.current.alternate;
            if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f = xc(a), 0 !== f && (d = f, b = Nk(a, f))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
            a.finishedWork = e;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
                  if (0 !== uc(a, 0)) break;
                  e = a.suspendedLanes;
                  if ((e & d) !== d) {
                    R();
                    a.pingedLanes |= a.suspendedLanes & e;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e = -1; 0 < d; ) {
                  var g = 31 - oc(d);
                  f = 1 << g;
                  g = b[g];
                  g > e && (e = g);
                  d &= ~f;
                }
                d = e;
                d = B() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e = c[d], f = e.getSnapshot;
              e = e.value;
              try {
                if (!He(f(), e)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K & 6)) throw Error(p(327));
        Hk();
        var b = uc(a, 0);
        if (0 === (b & 1)) return Dk(a, B()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B());
        return null;
      }
      function Qk(a, b) {
        var c = K;
        K |= 1;
        try {
          return a(b);
        } finally {
          K = c, 0 === K && (Gj = B() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
        var b = K;
        K |= 1;
        var c = ok.transition, d = C;
        try {
          if (ok.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E(Wf);
              E(H);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E(L);
              break;
            case 19:
              E(L);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q = a;
        Y = a = Pg(a.current, null);
        Z = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e = d.next, f = c.pending;
            if (null !== f) {
              var g = f.next;
              f.next = e;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M.memoizedState; null !== d; ) {
                var e = d.queue;
                null !== e && (e.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O = N = M = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f = a, g = c.return, h = c, k = b;
              b = Z;
              h.flags |= 32768;
              if (null !== k && "object" === typeof k && "function" === typeof k.then) {
                var l = k, m = h, q = m.tag;
                if (0 === (m.mode & 1) && (0 === q || 11 === q || 15 === q)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y = Ui(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi(y, g, h, f, b);
                  y.mode & 1 && Si(f, l, b);
                  b = y;
                  k = l;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t2 = /* @__PURE__ */ new Set();
                    t2.add(k);
                    b.updateQueue = t2;
                  } else n.add(k);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si(f, l, b);
                    tj();
                    break a;
                  }
                  k = Error(p(426));
                }
              } else if (I && h.mode & 1) {
                var J = Ui(g);
                if (null !== J) {
                  0 === (J.flags & 65536) && (J.flags |= 256);
                  Vi(J, g, h, f, b);
                  Jg(Ji(k, h));
                  break a;
                }
              }
              f = k = Ji(k, h);
              4 !== T && (T = 2);
              null === sk ? sk = [f] : sk.push(f);
              f = g;
              do {
                switch (f.tag) {
                  case 3:
                    f.flags |= 65536;
                    b &= -b;
                    f.lanes |= b;
                    var x = Ni(f, k, b);
                    ph(f, x);
                    break a;
                  case 1:
                    h = k;
                    var w = f.type, u = f.stateNode;
                    if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                      f.flags |= 65536;
                      b &= -b;
                      f.lanes |= b;
                      var F = Qi(f, h, b);
                      ph(f, F);
                      break a;
                    }
                }
                f = f.return;
              } while (null !== f);
            }
            Sk(c);
          } catch (na) {
            b = na;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
      }
      function Ik(a, b) {
        var c = K;
        K |= 2;
        var d = Jk();
        if (Q !== a || Z !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e) {
            Mk(a, e);
          }
        while (1);
        $g();
        K = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q = null;
        Z = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a, b, c) {
        var d = C, e = ok.transition;
        try {
          ok.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f = c.lanes | c.childLanes;
        Bc(a, f);
        a === Q && (Y = Q = null, Z = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f) {
          f = ok.transition;
          ok.transition = null;
          var g = C;
          C = 1;
          var h = K;
          K |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e);
          dc();
          K = h;
          C = g;
          ok.transition = f;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e);
        f = a.pendingLanes;
        0 === f && (Ri = null);
        mc(c.stateNode, d);
        Dk(a, B());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
        if (Oi) throw Oi = false, a = Pi, Pi = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f = a.pendingLanes;
        0 !== (f & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc(xk), b = ok.transition, c = C;
          try {
            ok.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K & 6)) throw Error(p(331));
              var e = K;
              K |= 4;
              for (V = a.current; null !== V; ) {
                var f = V, g = f.child;
                if (0 !== (V.flags & 16)) {
                  var h = f.deletions;
                  if (null !== h) {
                    for (var k = 0; k < h.length; k++) {
                      var l = h[k];
                      for (V = l; null !== V; ) {
                        var m = V;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f);
                        }
                        var q = m.child;
                        if (null !== q) q.return = m, V = q;
                        else for (; null !== V; ) {
                          m = V;
                          var r = m.sibling, y = m.return;
                          Sj(m);
                          if (m === l) {
                            V = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V = r;
                            break;
                          }
                          V = y;
                        }
                      }
                    }
                    var n = f.alternate;
                    if (null !== n) {
                      var t2 = n.child;
                      if (null !== t2) {
                        n.child = null;
                        do {
                          var J = t2.sibling;
                          t2.sibling = null;
                          t2 = J;
                        } while (null !== t2);
                      }
                    }
                    V = f;
                  }
                }
                if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
                else b: for (; null !== V; ) {
                  f = V;
                  if (0 !== (f.flags & 2048)) switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f, f.return);
                  }
                  var x = f.sibling;
                  if (null !== x) {
                    x.return = f.return;
                    V = x;
                    break b;
                  }
                  V = f.return;
                }
              }
              var w = a.current;
              for (V = w; null !== V; ) {
                g = V;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
                else b: for (g = w; null !== V; ) {
                  h = V;
                  if (0 !== (h.flags & 2048)) try {
                    switch (h.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h);
                    }
                  } catch (na) {
                    W(h, h.return, na);
                  }
                  if (h === g) {
                    V = null;
                    break b;
                  }
                  var F = h.sibling;
                  if (null !== F) {
                    F.return = h.return;
                    V = F;
                    break b;
                  }
                  V = h.return;
                }
              }
              K = e;
              jg();
              if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
                lc.onPostCommitFiberRoot(kc, a);
              } catch (na) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R();
        null !== a && (Ac(a, 1, b), Dk(a, b));
      }
      function W(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
              a = Ji(c, a);
              a = Qi(b, a, 1);
              b = nh(b, a, 1);
              a = R();
              null !== b && (Ac(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R();
        a.pingedLanes |= a.suspendedLanes & c;
        Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
        var c = R();
        a = ih(a, b);
        null !== a && (Ac(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e = a.memoizedState;
            null !== e && (c = e.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e = Yf(b, H.current);
            ch(b, c);
            e = Nh(null, b, d, a, e, c);
            var f = Sh();
            b.flags |= 1;
            "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f, c)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e = d._init;
              d = e(d._payload);
              b.type = d;
              e = b.tag = Zk(d);
              a = Ci(d, a);
              switch (e) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i(null, b, d, Ci(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
          case 1:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f = b.memoizedState;
              e = f.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
                e = Ji(Error(p(423)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else if (d !== e) {
                e = Ji(Error(p(424)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e) {
                  b = Zi(a, b, c);
                  break a;
                }
                Xi(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
          case 11:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
          case 7:
            return Xi(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e = b.pendingProps;
              f = b.memoizedProps;
              g = e.value;
              G(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f) if (He(f.value, g)) {
                if (f.children === e.children && !Wf.current) {
                  b = Zi(a, b, c);
                  break a;
                }
              } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
                var h = f.dependencies;
                if (null !== h) {
                  g = f.child;
                  for (var k = h.firstContext; null !== k; ) {
                    if (k.context === d) {
                      if (1 === f.tag) {
                        k = mh(-1, c & -c);
                        k.tag = 2;
                        var l = f.updateQueue;
                        if (null !== l) {
                          l = l.shared;
                          var m = l.pending;
                          null === m ? k.next = k : (k.next = m.next, m.next = k);
                          l.pending = k;
                        }
                      }
                      f.lanes |= c;
                      k = f.alternate;
                      null !== k && (k.lanes |= c);
                      bh(
                        f.return,
                        c,
                        b
                      );
                      h.lanes |= c;
                      break;
                    }
                    k = k.next;
                  }
                } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
                else if (18 === f.tag) {
                  g = f.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h = g.alternate;
                  null !== h && (h.lanes |= c);
                  bh(g, c, b);
                  g = f.sibling;
                } else g = f.child;
                if (null !== g) g.return = f;
                else for (g = f; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f = g.sibling;
                  if (null !== f) {
                    f.return = g.return;
                    g = f;
                    break;
                  }
                  g = g.return;
                }
                f = g;
              }
              Xi(a, b, e.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
          case 14:
            return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da) return 11;
          if (a === Ga) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e, f) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya:
            return Tg(c.children, e, f, b);
          case za:
            g = 8;
            e |= 8;
            break;
          case Aa:
            return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f, a;
          case Ea:
            return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f, a;
          case Fa:
            return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f, a;
          case Ia:
            return pj(c, e, f, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba:
                g = 10;
                break a;
              case Ca:
                g = 9;
                break a;
              case Da:
                g = 11;
                break a;
              case Ga:
                g = 14;
                break a;
              case Ha:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e);
        b.elementType = a;
        b.type = d;
        b.lanes = f;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al(a, b, c, d, e) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a, b, c, d, e, f, g, h, k) {
        a = new al(a, b, c, h, k);
        1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
        f = Bg(3, null, null, b);
        a.current = f;
        f.stateNode = a;
        f.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f);
        return a;
      }
      function cl(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el(a, b, c, d, e, f, g, h, k) {
        a = bl(c, d, true, a, e, f, g, h, k);
        a.context = dl(null);
        c = a.current;
        d = R();
        e = yi(c);
        f = mh(d, e);
        f.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f, e);
        a.current.lanes = e;
        Ac(a, e, d);
        Dk(a, d);
        return a;
      }
      function fl(a, b, c, d) {
        var e = b.current, f = R(), g = yi(e);
        c = dl(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e, b, g);
        null !== a && (gi(a, e, g, f), oh(a, e, g));
        return g;
      }
      function gl(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il(a, b) {
        hl(a, b);
        (a = a.alternate) && hl(a, b);
      }
      function jl() {
        return null;
      }
      var kl = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll(a) {
        this._internalRoot = a;
      }
      ml.prototype.render = ll.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl(a, b, null, null);
      };
      ml.prototype.unmount = ll.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml(a) {
        this._internalRoot = a;
      }
      ml.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
          Qc.splice(c, 0, a);
          0 === c && Vc(a);
        }
      };
      function nl(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl() {
      }
      function ql(a, b, c, d, e) {
        if (e) {
          if ("function" === typeof d) {
            var f = d;
            d = function() {
              var a2 = gl(g);
              f.call(a2);
            };
          }
          var g = el(b, d, a, 0, null, false, false, "", pl);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e = a.lastChild; ) a.removeChild(e);
        if ("function" === typeof d) {
          var h = d;
          d = function() {
            var a2 = gl(k);
            h.call(a2);
          };
        }
        var k = bl(a, 0, false, null, null, false, false, "", pl);
        a._reactRootContainer = k;
        a[uf] = k.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl(b, k, c, d);
        });
        return k;
      }
      function rl(a, b, c, d, e) {
        var f = c._reactRootContainer;
        if (f) {
          var g = f;
          if ("function" === typeof e) {
            var h = e;
            e = function() {
              var a2 = gl(g);
              h.call(a2);
            };
          }
          fl(b, g, a, e);
        } else g = ql(c, b, a, e, d);
        return gl(g);
      }
      Ec = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc(b.pendingLanes);
              0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R();
                gi(b2, a, 1, c2);
              }
            }), il(a, 1);
        }
      };
      Fc = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R();
            gi(b, a, 134217728, c);
          }
          il(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R();
            gi(c, a, b, d);
          }
          il(a, b);
        }
      };
      Hc = function() {
        return C;
      };
      Ic = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e = Db(d);
                  if (!e) throw Error(p(90));
                  Wa(d);
                  bb(d, e);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl.isDisabled && vl.supportsFiber) try {
          kc = vl.inject(ul), lc = vl;
        } catch (a) {
        }
      }
      var vl;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl(b)) throw Error(p(200));
        return cl(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl(a)) throw Error(p(299));
        var c = false, d = "", e = kl;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
        b = bl(a, 1, false, null, null, c, false, d, e);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e = false, f = "", g = kl;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el(b, null, a, 1, null != c ? c : null, e, false, f, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
          c,
          e
        );
        return new ml(b);
      };
      exports.render = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/client.js
  var require_client = __commonJS({
    "node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // node_modules/react/cjs/react-jsx-runtime.production.min.js
  var require_react_jsx_runtime_production_min = __commonJS({
    "node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports) {
      "use strict";
      var f = require_react();
      var k = Symbol.for("react.element");
      var l = Symbol.for("react.fragment");
      var m = Object.prototype.hasOwnProperty;
      var n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
      var p = { key: true, ref: true, __self: true, __source: true };
      function q(c, a, g) {
        var b, d = {}, e = null, h = null;
        void 0 !== g && (e = "" + g);
        void 0 !== a.key && (e = "" + a.key);
        void 0 !== a.ref && (h = a.ref);
        for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
        if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
        return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
      }
      exports.Fragment = l;
      exports.jsx = q;
      exports.jsxs = q;
    }
  });

  // node_modules/react/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "node_modules/react/jsx-runtime.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_jsx_runtime_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // src/renderer/kurocat/handoverLite/residentStep.js
  function swingFoot(u, travel2, from, height) {
    const ease = u * u * (3 - 2 * u);
    return {
      x: from + u * travel2 - (from + travel2 + STANCE / 2) * ease,
      y: -height * Math.sin(Math.PI * u) ** 2
    };
  }
  function residentFootstep(distance, leg) {
    const first = STRIDE * LIFTOFF[leg];
    const height = leg % 2 === 0 ? 16 : 13;
    if (distance < first) {
      const landing = first - STANCE;
      if (landing <= 0) return { x: distance, y: 0 };
      if (distance < landing) return swingFoot(distance / landing, landing, 0, height * 0.4);
      return { x: distance - landing - STANCE / 2, y: 0 };
    }
    const sinceFirst = distance - first;
    const phase = sinceFirst % STRIDE;
    if (phase >= SWING) return { x: phase - SWING - STANCE / 2, y: 0 };
    const start = sinceFirst < STRIDE && first <= STANCE ? first : STANCE / 2;
    return swingFoot(phase / SWING, SWING, start, height);
  }
  function section(ctx, sheet, frame, x1, y1, x2, y2) {
    const [sx, sy, sw, sh, x, y, w, h] = frame;
    const l = Math.max(x, x1), r = Math.min(x + w, x2);
    const t2 = Math.max(y, y1), b = Math.min(y + h, y2);
    if (l >= r || t2 >= b) return;
    const u = sw / w, v = sh / h;
    ctx.drawImage(sheet, sx + (l - x) * u, sy + (t2 - y) * v, (r - l) * u, (b - t2) * v, l, t2, r - l, b - t2);
  }
  function drawResidentLeg(ctx, sheet, frame, left, right, joints, footstep) {
    const { x, y } = footstep;
    for (let i = joints.length - 1; i > 0; i--) {
      const [top, start] = joints[i - 1], [bottom, end] = joints[i];
      const slope = (end - start) / (bottom - top);
      const shift = start - slope * top;
      ctx.save();
      ctx.transform(1, 0, x * slope, 1 + y * slope, x * shift, y * shift);
      section(ctx, sheet, frame, left, top, right, bottom + 2);
      ctx.restore();
    }
  }
  var STRIDE, STANCE, SWING, LIFTOFF;
  var init_residentStep = __esm({
    "src/renderer/kurocat/handoverLite/residentStep.js"() {
      "use strict";
      STRIDE = 96;
      STANCE = STRIDE * 0.62;
      SWING = STRIDE - STANCE;
      LIFTOFF = [0, 0.5, 0.25, 0.75];
    }
  });

  // src/renderer/kurocat/handoverLite/yieldSlice.js
  var init_yieldSlice = __esm({
    "src/renderer/kurocat/handoverLite/yieldSlice.js"() {
      "use strict";
    }
  });

  // src/renderer/kurocat/handoverLite/canvasPool.js
  function acquireScratchTile(ctx, width, height) {
    const w = Math.max(1, width | 0);
    const h = Math.max(1, height | 0);
    const byteLen = w * h * 4;
    if (typeof ImageData === "function") {
      if (!scratchTileBuf || scratchTileBuf.length < byteLen) {
        scratchTileBuf = new Uint8ClampedArray(byteLen);
      }
      const view = scratchTileBuf.length === byteLen ? scratchTileBuf : scratchTileBuf.subarray(0, byteLen);
      return new ImageData(view, w, h);
    }
    return ctx.createImageData(w, h);
  }
  function acquireExpandRowScratch(width) {
    const n = Math.max(1, width | 0);
    if (!scratchFlowF32A || scratchFlowF32A.length < n) {
      scratchFlowF32A = new Float32Array(n);
      scratchFlowF32B = new Float32Array(n);
      scratchFlowU8 = new Uint8Array(n);
    }
    return { xBase: scratchFlowF32A, xMix: scratchFlowF32B, xCell: scratchFlowU8 };
  }
  function acquireProjectRowScratch(width) {
    const n = Math.max(1, width | 0);
    if (!scratchProjBase || scratchProjBase.length < n) {
      scratchProjBase = new Float32Array(n);
      scratchProjFx = new Float32Array(n);
      scratchProjCell = new Uint8Array(n);
    }
    return { xBase: scratchProjBase, xFx: scratchProjFx, xCell: scratchProjCell };
  }
  function acquirePooledCanvas(role, minWidth, minHeight, readFrequently = false, clear = true) {
    const w = Math.max(1, Math.ceil(minWidth));
    const h = Math.max(1, Math.ceil(minHeight));
    let entry = pool.get(role);
    if (entry && entry.readFrequently !== readFrequently) {
      entry.canvas.width = 1;
      entry.canvas.height = 1;
      pool.delete(role);
      entry = void 0;
    }
    if (!entry) {
      const canvas2 = document.createElement("canvas");
      canvas2.width = w;
      canvas2.height = h;
      const ctx2 = readFrequently ? canvas2.getContext("2d", { willReadFrequently: true }) : canvas2.getContext("2d");
      if (!ctx2) throw new Error("Canvas 2D unavailable for handover pool role " + role);
      entry = { canvas: canvas2, ctx: ctx2, readFrequently };
      pool.set(role, entry);
      pooledCanvases.add(canvas2);
    } else if (entry.canvas.width < w || entry.canvas.height < h) {
      entry.canvas.width = Math.max(entry.canvas.width, w);
      entry.canvas.height = Math.max(entry.canvas.height, h);
    }
    const { canvas, ctx } = entry;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    if (clear) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    return { canvas, ctx };
  }
  function isPooledCanvas(el) {
    return Boolean(el && typeof el === "object" && pooledCanvases.has(el));
  }
  function releaseCanvasPool() {
    for (const entry of pool.values()) {
      entry.canvas.width = 1;
      entry.canvas.height = 1;
    }
    pool.clear();
    scratchTileBuf = null;
    scratchFlowF32A = null;
    scratchFlowF32B = null;
    scratchFlowU8 = null;
    scratchProjBase = null;
    scratchProjFx = null;
    scratchProjCell = null;
  }
  var pool, pooledCanvases, scratchTileBuf, scratchFlowF32A, scratchFlowF32B, scratchFlowU8, scratchProjBase, scratchProjFx, scratchProjCell;
  var init_canvasPool = __esm({
    "src/renderer/kurocat/handoverLite/canvasPool.js"() {
      "use strict";
      pool = /* @__PURE__ */ new Map();
      pooledCanvases = /* @__PURE__ */ new WeakSet();
      scratchTileBuf = null;
      scratchFlowF32A = null;
      scratchFlowF32B = null;
      scratchFlowU8 = null;
      scratchProjBase = null;
      scratchProjFx = null;
      scratchProjCell = null;
    }
  });

  // src/renderer/kurocat/handoverLite/actors.js
  function installActors(loadArt, loadData) {
    const actors = { loadArt, loadData, cueTime: 0.72 };
    function shrinkSurface(s) {
      if (!s) return;
      const c = s.canvas || s;
      if (c && typeof c.width === "number" && typeof c.height === "number" && !isPooledCanvas(c)) {
        c.width = 1;
        c.height = 1;
      }
    }
    (() => {
      "use strict";
      const contactTime = 0.72, touch = [806.42, 390.51], seat = 502.57, floor = 560;
      actors.cueTime = contactTime;
      let native, lighting, face, neck, lids, views, lidParts, preparing, plate, overlap, ensureCoat;
      const motion = {};
      let tileWidth = 64, tileHeight = 50, eyeStates, tread, seatMix, seatPhoto;
      let warmTimer = null, disposed = false;
      function decodeStroke(encoded) {
        const steps = [];
        for (let i = 0; i < encoded.length; i++) {
          let change = encoded.charCodeAt(i) - 64;
          if (encoded[i] === "!") {
            const high = encoded.charCodeAt(++i) - 65;
            change = high * 16 + encoded.charCodeAt(++i) - 65;
          }
          const previous = steps[steps.length - 2] ?? 0;
          steps.push((previous + change + 128 & 255) - 128);
        }
        return steps;
      }
      function trace(rings, strokes, points) {
        if (!rings) return null;
        const path = new Path2D();
        for (const [startX, startY, index] of rings) {
          const steps = strokes[index], p = [[startX, startY]];
          let x = startX, y = startY;
          for (let i = 0; i < steps.length; i += 2) {
            x += steps[i];
            y += steps[i + 1];
            p.push([x, y]);
          }
          if (points) points.push(p);
          path.moveTo(p[0][0], p[0][1]);
          for (let i = 0; i < p.length; i++) {
            const a = p[(i - 1 + p.length) % p.length], b = p[i], c = p[(i + 1) % p.length], d = p[(i + 2) % p.length];
            const seg = Math.hypot(c[0] - b[0], c[1] - b[1]);
            const c0 = 0.28 * seg / Math.max(1, Math.hypot(c[0] - a[0], c[1] - a[1]));
            const c1 = 0.28 * seg / Math.max(1, Math.hypot(d[0] - b[0], d[1] - b[1]));
            path.bezierCurveTo(
              b[0] + (c[0] - a[0]) * c0,
              b[1] + (c[1] - a[1]) * c0,
              c[0] - (d[0] - b[0]) * c1,
              c[1] - (d[1] - b[1]) * c1,
              c[0],
              c[1]
            );
          }
          path.closePath();
        }
        return path;
      }
      actors.prepareGuest = () => {
        if (preparing) return preparing;
        preparing = Promise.all([
          actors.loadArt("base/black.webp"),
          actors.loadArt("guest-part/lighting.webp"),
          actors.loadArt("guest-part/face.webp"),
          actors.loadArt("guest-part/neck.webp"),
          actors.loadArt("guest-part/lids.webp"),
          actors.loadData("guest-part/motion.json")
        ]).then(async ([n, l, h, m, e, data]) => {
          if (data.texture) [tileWidth, tileHeight] = data.texture;
          eyeStates = data.eyeStates;
          ensureCoat = typeof data.ensureCoat === "function" ? data.ensureCoat : null;
          const strokes = data.strokes.map(decodeStroke);
          for (const [name, rows] of Object.entries(data.geometry)) motion[name] = { frames: rows.map((row2) => {
            const [i, ox, oy, w, h2, px, py, nx, ny, feet, head, torso, hand] = row2;
            const spine = ["flinch", "watch", "recover"].includes(name) ? [] : null;
            const coatPath = trace(torso, strokes, spine);
            const rect = data.coatRects?.[i] || [i % 10 * (tileWidth + 2) + 1, Math.floor(i / 10) * (tileHeight + 2) + 1, tileWidth, tileHeight];
            return [rect[0], rect[1], w, h2, ox, oy, px, py, nx, ny, feet, head, coatPath, trace(hand, strokes), spine ? registerHackles(spine, head) : null, rect[2], rect[3], i];
          }) };
          native = n;
          lighting = l;
          face = h;
          neck = m;
          lids = e;
          views = data.views;
          lidParts = data.lids;
          const walk = motion.walk.frames;
          tread = [0];
          walk.forEach((f, i) => {
            const next = walk[(i + 1) % walk.length][10];
            let weight = -1, travel2 = 7;
            for (const [a, , wa] of f[10]) for (const [b, , wb] of next) {
              const step = b - a, w = Math.min(wa, wb);
              if (step > 1 && step < 16 && w > weight) {
                weight = w;
                travel2 = step;
              }
            }
            tread.push(tread[i] + travel2);
          });
          const pendingThroats = [];
          for (const name of ["walk", "extend", "flinch", "watch", "recover", "lower"]) {
            const clip = motion[name];
            if (!clip) continue;
            for (const f of clip.frames) {
              const armDown = smooth2(between(0.65, 0.87, (f[7] - f[11][1]) / f[11][2]));
              if (armDown) pendingThroats.push(f);
            }
          }
          let warmIdx = 0;
          const warmOne = () => {
            if (disposed || throatReadbackFailed) return false;
            while (warmIdx < pendingThroats.length) {
              const f = pendingThroats[warmIdx++];
              if (neckCache.has(f)) continue;
              const h0 = { x: f[11][0], y: f[11][1], width: f[11][2], yaw: 45, pitch: 0, tension: 0 };
              neckCache.set(f, makeThroat(h0, f, 0, 0));
              return !disposed && !throatReadbackFailed;
            }
            return false;
          };
          const finishWarm = () => {
            warmTimer = null;
            shrinkSurface(neckSample);
            neckSample = null;
            throatImgData = null;
          };
          const warmStart = performance.now();
          const warmLimit = ensureCoat ? 3 : pendingThroats.length;
          let warmed = 0;
          while (warmed < warmLimit && performance.now() - warmStart < 8 && warmOne()) {
            warmed++;
          }
          finishWarm();
        }).catch((err) => {
          preparing = null;
          throw err;
        });
        return preparing;
      };
      function smallSurface(w, h, readFrequently = false) {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        return readFrequently ? c.getContext("2d", { willReadFrequently: true }) : c.getContext("2d");
      }
      function drawCoat(ctx, f, x, y, part) {
        if (!part) return;
        if (ensureCoat) ensureCoat(f[17]);
        ctx.save();
        ctx.translate(x, y);
        ctx.clip(part, "evenodd");
        ctx.drawImage(lighting, f[0], f[1], f[15], f[16], f[4], f[5], f[2], f[3]);
        ctx.restore();
      }
      function movingCoat(ctx, f, x, y, part, soleOffset) {
        if (!part || Math.abs(soleOffset) < 0.02) {
          drawCoat(ctx, f, x, y, part);
          return;
        }
        const root = -116, shear = soleOffset / -root;
        ctx.save();
        ctx.translate(x, y);
        ctx.transform(1, 0, shear, 1, -root * shear, 0);
        ctx.beginPath();
        ctx.rect(f[4] - 4, root, f[2] + 8, 180);
        ctx.clip();
        drawCoat(ctx, f, 0, 0, part);
        ctx.restore();
        ctx.save();
        ctx.translate(x, y);
        ctx.beginPath();
        ctx.rect(f[4] - 4, f[5] - 2, f[2] + 8, root - f[5] + 3);
        ctx.clip();
        drawCoat(ctx, f, 0, 0, part);
        ctx.restore();
      }
      const hackleLocks = [
        [0.417, 0.129, 0.03, 0.022],
        [0.501, 0.146, 0.046, 0.027],
        [0.616, 0.168, 0.06, 0.035],
        [0.748, 0.141, 0.05, 0.025],
        [0.856, 0.103, 0.032, 0.018]
      ];
      function registerHackles(rings, head) {
        function ridge(px) {
          let top = Infinity;
          for (const ring of rings) {
            let a = ring[ring.length - 1];
            for (const b of ring) {
              if (a[0] <= px && b[0] > px || b[0] <= px && a[0] > px)
                top = Math.min(top, a[1] + (b[1] - a[1]) * (px - a[0]) / (b[0] - a[0]));
              a = b;
            }
          }
          return top;
        }
        const [hx, , width] = head;
        return hackleLocks.map(([u, spread, rise, lean]) => {
          const left = hx + u * width, right = left + spread * width, tip = right + lean * width;
          return { left, right, tip, baseL: ridge(left), baseR: ridge(right), baseTip: ridge(tip), height: rise * width };
        }).filter((hair) => Number.isFinite(hair.baseL + hair.baseR + hair.baseTip));
      }
      function drawHackles(ctx, f, x, y, strength) {
        const locks = f[14];
        if (!locks || strength <= 0) return;
        if (ensureCoat) ensureCoat(f[17]);
        const path = new Path2D();
        let tallest = 0;
        for (const { left, right, tip, baseL, baseR, baseTip, height } of locks) {
          const lift = height * strength, span = right - left;
          const endX = right + (tip - right) * strength, endY = mix2(baseR, baseTip, strength) - lift;
          tallest = Math.max(tallest, lift);
          path.moveTo(left, baseL + 3);
          path.bezierCurveTo(
            left + span * 0.27,
            baseL - 0.12 * lift,
            endX - 0.4 * span,
            endY + 0.1 * lift,
            endX - 0.8,
            endY
          );
          path.quadraticCurveTo(endX + 1.2, endY - 0.1, endX + 0.45, endY + 1.3);
          path.bezierCurveTo(
            endX - 0.08 * span,
            endY + 0.31 * lift,
            right - 0.1 * span,
            baseR - 0.26 * lift,
            right + 1,
            baseR + 3
          );
          path.lineTo(right, baseR + 10);
          path.lineTo(left, baseL + 10);
          path.closePath();
        }
        ctx.save();
        ctx.translate(x, y);
        ctx.clip(path);
        ctx.drawImage(lighting, f[0], f[1], f[15], 1, f[4], f[5] - tallest - 2, f[2], tallest + 3);
        ctx.drawImage(lighting, f[0], f[1], f[15], f[16], f[4], f[5], f[2], f[3]);
        ctx.restore();
      }
      function drawHead(ctx, h, f, x, y) {
        const view = views.reduce((a, b) => Math.abs(b[0] - h.yaw) < Math.abs(a[0] - h.yaw) ? b : a);
        const [, sx, sy, w, height] = view, rx = w / 420, ry = height / 367, s = h.width / 400;
        if (!plate || plate.canvas.width < w || plate.canvas.height < height) {
          plate = acquirePooledCanvas("actor-plate", Math.max(420, w), Math.max(367, height), false).ctx;
        }
        if (!overlap || overlap.canvas.width < w || overlap.canvas.height < height) {
          overlap = acquirePooledCanvas("actor-overlap", Math.max(420, w), Math.max(367, height), false).ctx;
        }
        plate.clearRect(0, 0, w, height);
        plate.drawImage(face, sx, sy, w, height, 0, 0, w, height);
        if (view[0] === 0) {
          const h0 = motion.seat.frames[motion.seat.frames.length - 1][11], scale = h0[2] / 400;
          plate.save();
          plate.globalCompositeOperation = "source-in";
          plate.drawImage(native, seat + h0[0] - 210 * scale, floor + h0[1] - 165 * scale, 420 * scale, 367 * scale, 0, 0, w, height);
          plate.restore();
        }
        if (eyeStates && h.tension >= eyeStates[0][0] / 2 && view[0] === 45) {
          const part = eyeStates.reduce((a, b) => Math.abs(b[0] - h.tension) < Math.abs(a[0] - h.tension) ? b : a);
          const [, ux, uy, ew, eh, dx, dy] = part;
          plate.drawImage(lids, ux, uy, ew, eh, dx, dy, ew, eh);
        } else if (!eyeStates && h.tension > 0 && view[0] === 45) {
          plate.save();
          plate.scale(rx, ry);
          plate.globalCompositeOperation = "source-atop";
          for (const [sx2, sy2, pw, ph, u, v, cx, cy, ew, eh, side] of lidParts) {
            const slope = side * 0.57 * eh / ew * Math.min(1, 0.58 + 0.42 * ew / eh) * h.tension;
            const mid = cy + eh * (-0.76 + 0.75 * h.tension);
            const a = mid + (u - cx) * slope, b = mid + (u + pw - cx) * slope;
            plate.save();
            plate.beginPath();
            plate.moveTo(u, v - 2);
            plate.lineTo(u + pw, v - 2);
            plate.lineTo(u + pw, b);
            plate.quadraticCurveTo(u + pw * 0.5, (a + b) * 0.5 + 2 * h.tension, u, a);
            plate.closePath();
            plate.clip();
            plate.drawImage(lids, sx2, sy2, pw, ph, u, v, pw, ph);
            plate.restore();
          }
          plate.restore();
        }
        overlap.clearRect(0, 0, w, height);
        overlap.save();
        overlap.scale(rx, ry);
        overlap.translate(210, 165);
        overlap.scale(1 / s, 1 / s);
        overlap.translate(x - h.x, y - h.y);
        overlap.fill(f[12], "evenodd");
        overlap.restore();
        overlap.globalCompositeOperation = "source-in";
        overlap.drawImage(
          neck,
          sx * neck.width / face.width,
          sy * neck.height / face.height,
          w * neck.width / face.width,
          height * neck.height / face.height,
          0,
          0,
          w,
          height
        );
        overlap.globalCompositeOperation = "source-over";
        plate.globalCompositeOperation = "destination-out";
        plate.drawImage(overlap.canvas, 0, 0, w, height, 0, 0, w, height);
        plate.globalCompositeOperation = "source-over";
        ctx.drawImage(plate.canvas, 0, 0, w, height, h.x - 210 * s, h.y - 165 * s, 420 * s, 367 * s);
      }
      const neckCache = /* @__PURE__ */ new WeakMap();
      let neckSample, throatAtlas, throatImgData;
      let throatNextSlot = 0;
      let throatReadbackFailed = false;
      const neckBox = { x: 32, y: 205, w: 296, h: 225, scale: 0.36 };
      const THROAT_COLS = 10, THROAT_MAX_SLOTS = 100;
      function neckTransition(ctx, h, f, x, y) {
        if (disposed || throatReadbackFailed) return;
        const armDown = smooth2(between(0.65, 0.87, (f[7] - f[11][1]) / f[11][2]));
        if (h.yaw < 30 || !armDown) return;
        let patch = neckCache.get(f);
        if (patch === void 0) {
          patch = makeThroat({ ...h, yaw: 45, tension: 0 }, f, x, y);
          neckCache.set(f, patch);
        }
        if (!patch || !throatAtlas) return;
        const k = h.width / 277;
        ctx.save();
        if (armDown < 0.999 || h.yaw < 44.9) {
          ctx.translate(x, y);
          ctx.clip(f[12], "evenodd");
          ctx.translate(-x, -y);
        }
        ctx.globalAlpha *= armDown * smooth2(between(30, 42, h.yaw));
        ctx.drawImage(
          throatAtlas.canvas,
          patch.sx,
          patch.sy,
          patch.w,
          patch.h,
          h.x + (neckBox.x - 180) * k,
          h.y + (neckBox.y - 155) * k,
          neckBox.w * k,
          neckBox.h * k
        );
        ctx.restore();
      }
      function makeThroat(h, f, x, y) {
        if (disposed || throatReadbackFailed || throatNextSlot >= THROAT_MAX_SLOTS) return null;
        const box = neckBox, w = Math.round(box.w * box.scale), rows = Math.round(box.h * box.scale);
        const sample = neckSample || (neckSample = acquirePooledCanvas("actor-neck-sample", w, rows, true).ctx);
        const px = w / box.w, py = rows / box.h, world = 277 / h.width;
        sample.clearRect(0, 0, w, rows);
        sample.save();
        sample.scale(px, py);
        sample.translate(180 - box.x, 155 - box.y);
        sample.scale(world, world);
        sample.translate(-h.x, -h.y);
        drawCoat(sample, f, x, y, f[12]);
        drawHead(sample, h, f, x, y);
        sample.restore();
        let raw;
        try {
          raw = sample.getImageData(0, 0, w, rows).data;
        } catch (err) {
          if (!throatReadbackFailed) {
            throatReadbackFailed = true;
            console.warn("[KuroCat] makeThroat getImageData fallback:", err);
          }
          return null;
        }
        const edge = new Float32Array(rows);
        for (let r = 0; r < rows; r++) {
          let c = 0;
          for (; c < w - 6; c++) if (raw[(r * w + c) * 4 + 3] > 130 && raw[(r * w + c + 2) * 4 + 3] > 220 && raw[(r * w + c + 4) * 4 + 3] > 220) break;
          const now = raw[(r * w + c) * 4 + 3], prior = c ? raw[(r * w + c - 1) * 4 + 3] : 0;
          edge[r] = c > 0 && now > prior ? c - 0.5 + Math.max(0, Math.min(1, (128 - prior) / (now - prior))) : c;
        }
        const radius = Math.round(120 * py), arc = new Float32Array(radius * 2 + 1), left = new Float32Array(rows), closed = new Float32Array(rows);
        for (let d = -radius; d <= radius; d++) arc[radius + d] = Math.sqrt(radius * radius - d * d);
        for (let r = 0; r < rows; r++) {
          let a = 1e5;
          for (let j = Math.max(0, r - radius); j <= Math.min(rows - 1, r + radius); j++) a = Math.min(a, edge[j] - arc[radius + j - r]);
          left[r] = a;
        }
        for (let r = 0; r < rows; r++) {
          let b = -1e5;
          for (let j = Math.max(0, r - radius); j <= Math.min(rows - 1, r + radius); j++) b = Math.max(b, left[j] + arc[radius + j - r]);
          closed[r] = b;
        }
        const cellW = w + 2, cellH = rows + 2;
        if (!throatAtlas) {
          throatAtlas = acquirePooledCanvas("throat-atlas", THROAT_COLS * cellW, Math.ceil(THROAT_MAX_SLOTS / THROAT_COLS) * cellH, false).ctx;
        }
        if (!throatImgData) throatImgData = throatAtlas.createImageData(w, rows);
        const dst = throatImgData.data;
        dst.fill(0);
        const ypx = (y2) => Math.max(0, Math.min(rows - 1, Math.round((y2 - box.y) * py)));
        const xpx = (x2) => Math.max(0, Math.min(w - 1, Math.round((x2 - box.x) * px)));
        const sampleAt = (r, c) => 4 * (r * w + Math.max(0, Math.min(w - 1, Math.max(c, Math.ceil(edge[r]) + 4))));
        const jawAt = (u) => 236 + 25 * Math.exp(-(((u - 170) / 85) ** 2));
        const topColors = [];
        if (!eyeStates) {
          for (let u = box.x; u <= box.x + box.w + 10; u += 9) {
            const center = ypx(jawAt(u) - 19), column = xpx(u), colors = [];
            for (let dr = -3; dr <= 3; dr++) for (let dc = -4; dc <= 4; dc += 2) {
              const k = sampleAt(center + dr, column + dc);
              colors.push([raw[k], raw[k + 1], raw[k + 2]]);
            }
            colors.sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]));
            const lo = colors.slice(6, 17);
            topColors.push([0, 1, 2].map((k) => lo.reduce((sum, col) => sum + col[k], 0) / lo.length));
          }
        }
        const contour = new Float32Array(rows);
        for (let r = 0; r < rows; r++) {
          const v = box.y + (r + 0.5) / py, orig = box.x + edge[r] / px;
          const room = 24 * smooth2(between(237, 257, v)) * (1 - smooth2(between(390, 419, v))) * smooth2(between(56, 96, orig));
          contour[r] = orig - Math.min(room, Math.max(0, (edge[r] - closed[r]) / px));
        }
        for (let r = 0; r < rows; r++) {
          const v = box.y + (r + 0.5) / py, orig = box.x + edge[r] / px;
          const clipY = smooth2(between(236, 249, v)) * (1 - smooth2(between(390, 419, v)));
          if (!clipY) continue;
          let filtered = 0, weights = 0;
          for (let j = Math.max(0, r - 5); j <= Math.min(rows - 1, r + 5); j++) {
            const weight = 6 - Math.abs(r - j);
            filtered += weight * contour[j];
            weights += weight;
          }
          const front = Math.min(orig, filtered / weights), move = orig - front;
          for (let c = Math.max(0, xpx(Math.max(57, front - 3))); c < w; c++) {
            const u = box.x + (c + 0.5) / px;
            if (u >= 292) break;
            const jaw = jawAt(u);
            const feather = smooth2(between(jaw - 20, jaw - 6, v)) * (1 - smooth2(between(jaw + 25, jaw + 62, v)));
            const i = 4 * (r * w + c), originalA = raw[i + 3] / 255;
            const outside = smooth2(between(0.3, 2, move)) * (1 - smooth2(between(orig + 1, orig + 5, u))) * smooth2(between(front - 1, front + 1, u));
            const band = (1 - smooth2(between(orig + 2, orig + 31, u))) * clipY;
            const opacity = Math.max(outside, Math.max(band, feather) * originalA * clipY) * (1 - smooth2(between(238, 292, u)));
            if (opacity < 3e-3) continue;
            if (eyeStates) {
              const neighbor = sampleAt(r, c), up = sampleAt(Math.max(0, r - 2), c), down = sampleAt(Math.min(rows - 1, r + 2), c);
              const interior = 1 - smooth2(between(orig + 1, orig + 13, u));
              const a = Math.max(outside, interior * band * originalA) * clipY;
              if (a > 3e-3) {
                for (let ch = 0; ch < 3; ch++) dst[i + ch] = 0.5 * raw[neighbor + ch] + 0.25 * (raw[up + ch] + raw[down + ch]);
                dst[i + 3] = Math.round(255 * a);
              }
              continue;
            }
            const below = ypx(Math.max(v, jaw + 53));
            const pos = (u - box.x) / 9, idx = Math.floor(pos), weight = pos - idx;
            const bottom = sampleAt(below, c);
            const blend = smooth2(between(jaw - 18, jaw + 58, v));
            for (let ch = 0; ch < 3; ch++) {
              const top = mix2(topColors[idx][ch], topColors[idx + 1][ch], weight);
              dst[i + ch] = mix2(top, raw[bottom + ch], blend);
            }
            dst[i + 3] = Math.round(255 * opacity);
          }
        }
        const slot = throatNextSlot++;
        const sx = slot % THROAT_COLS * cellW + 1;
        const sy = Math.floor(slot / THROAT_COLS) * cellH + 1;
        throatAtlas.putImageData(throatImgData, sx, sy);
        return { sx, sy, w, h: rows };
      }
      const beats = [
        [0, 0],
        [0.32, 0.46],
        [contactTime, 0.86],
        [0.98, 1.12],
        [2, 2.6],
        [2.45, 3.05],
        [3.61, 4.61],
        [5, 6]
      ];
      function celTime(seconds) {
        for (let i = 1; i < beats.length; i++) {
          const [end, last] = beats[i];
          if (seconds <= end) {
            const [start, first] = beats[i - 1];
            const fraction = (Math.max(0, seconds) - start) / (end - start);
            return first + (last - first) * fraction;
          }
        }
        return beats[beats.length - 1][1];
      }
      const limit = (x) => Math.min(1, Math.max(0, x));
      const between = (a, b, t2) => limit((t2 - a) / (b - a));
      const smooth2 = (x) => {
        x = limit(x);
        return x * x * (3 - 2 * x);
      };
      const mix2 = (a, b, t2) => a + (b - a) * t2;
      function read(name, value) {
        const clip = motion[name];
        const frame = clip.frames[Math.round(limit(value) * (clip.frames.length - 1))];
        return { clip, frame };
      }
      function cycle(cycles, name = "walk") {
        const clip = motion[name];
        const i = Math.round(cycles * clip.frames.length);
        return { clip, frame: clip.frames[(i % clip.frames.length + clip.frames.length) % clip.frames.length] };
      }
      function walkExposure(u, laps, from, to) {
        const f = motion.walk.frames, stride = tread[f.length];
        const cycle2 = u * laps, whole = Math.floor(cycle2), where = (cycle2 - whole) * stride;
        let i = 0;
        while (i < f.length && where > (tread[i] + tread[i + 1]) * 0.5) i++;
        const x = mix2(from, to, u);
        const registeredX = mix2(from, to, (whole + tread[i] / stride) / laps);
        return { x, frame: f[i % f.length], soleOffset: registeredX - x };
      }
      function contactShadow(ctx, frame, x, y, opacity) {
        const feet = frame[10];
        if (!feet || !opacity) return;
        for (const [center, width, weight] of feet) {
          ctx.save();
          ctx.translate(x + center, y - 2);
          ctx.scale(width, 6);
          const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
          shade.addColorStop(0, "rgba(40,43,53," + (0.14 * opacity * weight).toFixed(3) + ")");
          shade.addColorStop(1, "rgba(40,43,53,0)");
          ctx.fillStyle = shade;
          ctx.fillRect(-1, -1, 2, 2);
          ctx.restore();
        }
      }
      actors.drawGuest = function(ctx, seconds, behind) {
        if (disposed || !native || !motion.seat) return;
        const t2 = celTime(seconds);
        if (t2 >= 5.55) {
          if (seatPhoto || seatMix) {
            shrinkSurface(seatPhoto);
            seatPhoto = null;
            shrinkSurface(seatMix);
            seatMix = null;
          }
          const head2 = { x: 504.54, y: 190.37, width: 281.47, yaw: 0, pitch: 0, native: true };
          behind?.(head2);
          ctx.drawImage(native, 0, 0);
          return {
            pose: "native",
            paw: [346, 538],
            nose: [501.81, 265.71],
            mouthOpen: 0,
            mouthAnchor: null,
            head: head2
          };
        }
        const last = motion.extend.frames[motion.extend.frames.length - 1];
        const stand = touch[0] - last[6];
        const begin = 1080 - motion.walk.frames[0][8];
        const faceOff = stand;
        let x, y = floor, photo, pose, soleOffset = 0;
        if (t2 < 0.46) {
          const u = between(0, 0.46, t2);
          photo = walkExposure(smooth2(u), 1, begin, stand + 52);
          x = photo.x;
          soleOffset = photo.soleOffset;
          pose = "walk";
        } else if (t2 < 0.86) {
          const u = between(0.46, 0.86, t2);
          const swat = 15 * smooth2(between(0.69, 0.8, t2)) * (1 - smooth2(between(0.84, 0.86, t2)));
          x = stand + 52 * (1 - u ** 1.25) + swat;
          photo = read("extend", smooth2(u));
          pose = "reach";
        } else if (t2 < 0.9) {
          x = stand;
          photo = read("extend", 1);
          pose = "touch";
        } else if (t2 < 1.12) {
          const u = smooth2(between(0.9, 1.12, t2));
          x = stand;
          photo = read("flinch", u);
          pose = "recoil";
        } else if (t2 < 2.6) {
          x = faceOff;
          photo = cycle(between(1.12, 2.6, t2), "watch");
          pose = "arch";
        } else if (t2 < 3.05) {
          x = faceOff - 14 * smooth2(between(2.77, 3.05, t2));
          photo = read("recover", smooth2(between(2.6, 3.05, t2)));
          pose = "lower-back";
        } else if (t2 < 4.61) {
          const u = between(3.05, 4.61, t2);
          const distance = u - Math.sin(2 * Math.PI * u) / (2 * Math.PI) * 0.61;
          photo = walkExposure(distance, 4, faceOff - 14, seat + 34);
          x = photo.x;
          soleOffset = photo.soleOffset;
          pose = "walk-to-seat";
        } else if (t2 < 5.12) {
          const u = smooth2(between(4.61, 5.12, t2));
          x = mix2(seat + 34, seat, u);
          photo = read("lower", u);
          pose = "sit";
        } else {
          x = seat;
          photo = read("seat", smooth2(between(5.12, 5.41, t2)));
          pose = "settle";
        }
        const f = photo.frame;
        const turnFront = smooth2(between(4.61, 5.15, t2));
        const faceReaction = smooth2(between(0.98, 1.18, t2));
        const h = f[11];
        const head = {
          x: x + h[0],
          y: y + h[1],
          width: h[2],
          yaw: 45 * (1 - turnFront),
          pitch: 0,
          tension: faceReaction * (1 - smooth2(between(2.6, 3.05, t2)))
        };
        const revealNative = smooth2(between(5.41, 5.55, t2));
        behind?.(head);
        contactShadow(ctx, f, x + soleOffset, y, (1 - smooth2(between(4.85, 5.41, t2))) * Math.min(1, (y - floor + 14) / 14));
        if (revealNative > 0) {
          if (!seatPhoto) {
            seatPhoto = acquirePooledCanvas("actor-seat-photo", native.width, native.height, false).ctx;
            drawCoat(seatPhoto, f, x, y, f[12]);
            drawHead(seatPhoto, head, f, x, y);
            seatMix = acquirePooledCanvas("actor-seat-mix", native.width, native.height, false).ctx;
          }
          seatMix.clearRect(0, 0, native.width, native.height);
          seatMix.drawImage(native, 0, 0);
          seatMix.save();
          seatMix.globalCompositeOperation = "source-atop";
          seatMix.globalAlpha = 1 - revealNative;
          seatMix.drawImage(seatPhoto.canvas, 0, 0, native.width, native.height, 0, 0, native.width, native.height);
          seatMix.restore();
          ctx.drawImage(seatMix.canvas, 0, 0, native.width, native.height, 0, 0, native.width, native.height);
        } else {
          if (f[14]) drawHackles(ctx, f, x, y, smooth2(between(0.9, 1.08, t2)) * (1 - smooth2(between(2.6, 3, t2))));
          movingCoat(ctx, f, x, y, f[12], soleOffset);
          drawHead(ctx, head, f, x, y);
          neckTransition(ctx, head, f, x, y);
          movingCoat(ctx, f, x, y, f[13], soleOffset);
        }
        return { pose, head, mouthOpen: 0, mouthAnchor: null, paw: [x + f[6], y + f[7]], nose: [x + f[8], y + f[9]] };
      };
      actors.disposeGuest = () => {
        disposed = true;
        if (warmTimer !== null) {
          clearTimeout(warmTimer);
          warmTimer = null;
        }
        shrinkSurface(plate);
        plate = null;
        shrinkSurface(overlap);
        overlap = null;
        shrinkSurface(seatPhoto);
        seatPhoto = null;
        shrinkSurface(seatMix);
        seatMix = null;
        shrinkSurface(neckSample);
        neckSample = null;
        shrinkSurface(throatAtlas);
        throatAtlas = null;
        throatImgData = null;
        native = lighting = face = neck = lids = ensureCoat = null;
        preparing = null;
      };
    })();
    (() => {
      "use strict";
      let seat, sheet, data, ready;
      actors.prepareResident = () => ready ??= Promise.all([
        actors.loadArt("base/siamese.webp"),
        actors.loadArt("resident-part/motion.webp"),
        actors.loadData("resident-part/motion.json")
      ]).then(([s, a, d]) => {
        seat = s;
        sheet = a;
        data = d;
      }).catch((error) => {
        ready = void 0;
        throw error;
      });
      const clamp2 = (n) => Math.max(0, Math.min(n, 1));
      const smooth2 = (n) => {
        n = clamp2(n);
        return n * n * (3 - 2 * n);
      };
      const span = (n, a, b) => clamp2((n - a) / (b - a));
      const exit = 4.56;
      function travel2(t2, a, b, from, to, inSpeed, outSpeed) {
        const u = span(t2, a, b);
        return from + (to - from) * smooth2(u) + (b - a) * u * (1 - u) * ((1 - u) * inSpeed - u * outSpeed);
      }
      function distance(t2) {
        if (t2 < 2.9) return travel2(t2, 1.6, 2.9, 0, 365, 0, 195);
        if (t2 < 4.1) return travel2(t2, 2.9, 4.1, 365, 535, 195, 135);
        return travel2(t2, 4.1, exit, 535, 814, 135, 80);
      }
      function closest(list, value, key) {
        let i = 0;
        while (i + 1 < list.length && value >= (key(list[i]) + key(list[i + 1])) / 2) i++;
        return i;
      }
      const legEdges = [0, 248, 390, 549, 860];
      const rearJoints = [[490, 0], [501, 0.12], [515, 0.5], [530, 0.9], [536, 1], [572, 1]];
      const foreRows = [[444, 0], [458, 0.11], [477, 0.36], [498, 0.68], [518, 1], [525, 1]];
      const foreCols = [390, 438, 514, 568, 758];
      function drawForelegs(ctx, body, distance2) {
        const near = residentFootstep(distance2, 2), far = residentFootstep(distance2, 3);
        const offsets = [{ x: 0, y: 0 }, near, near, far, far];
        for (let j = 1; j < foreRows.length; j++) {
          const [top, from] = foreRows[j - 1], [bottom, to] = foreRows[j];
          const dh = bottom - top;
          for (let i = 1; i < foreCols.length; i++) {
            const l = foreCols[i - 1], r = foreCols[i], dw = r - l;
            const a = offsets[i - 1], b = offsets[i];
            const count = a === b ? 1 : Math.ceil(dh / 2), strip = dh / count;
            const x = (l + r) / 2, dx = (a.x + b.x) / 2, dy = (a.y + b.y) / 2, slope = (to - from) / dh;
            for (let k = 0; k < count; k++) {
              const y = top + (k + 0.5) * strip, weight = from + (y - top) * slope;
              ctx.save();
              ctx.translate(x + dx * weight, y + dy * weight);
              ctx.transform(1 + (b.x - a.x) * weight / dw, (b.y - a.y) * weight / dw, dx * slope, 1 + dy * slope, 0, 0);
              ctx.translate(-x, -y);
              section(ctx, sheet, body, l - 1, y - strip / 2 - 0.8, r + 1, y + strip / 2 + 0.8);
              ctx.restore();
            }
          }
        }
        for (const i of [3, 2]) {
          const paw = i === 2 ? near : far;
          ctx.save();
          ctx.translate(paw.x, paw.y);
          section(ctx, sheet, body, legEdges[i], 524, legEdges[i + 1], 572);
          ctx.restore();
        }
      }
      function backstep2(ctx, body, distance2) {
        for (let i = 0; i < 2; i++) {
          drawResidentLeg(ctx, sheet, body, legEdges[i], legEdges[i + 1], rearJoints, residentFootstep(distance2, i));
        }
        drawForelegs(ctx, body, distance2);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, 860, 445);
        ctx.rect(0, 444, 390, 48);
        ctx.clip();
        section(ctx, sheet, body, 0, 0, 860, 492);
        ctx.restore();
      }
      const shift = (p, dx) => [p[0] + dx, p[1]];
      function shadow(ctx, dx, t2) {
        ctx.save();
        ctx.translate(475 + dx, 559);
        ctx.scale(176, 10);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        const a = 0.12 * smooth2(span(t2, 0.86, 1.05));
        g.addColorStop(0, "rgba(78,57,40," + a + ")");
        g.addColorStop(1, "rgba(78,57,40,0)");
        ctx.fillStyle = g;
        ctx.fillRect(-1, -1, 2, 2);
        ctx.restore();
      }
      actors.drawResident = (ctx, seconds, behind) => {
        const elapsed = seconds - (actors.cueTime ?? 0.72), t2 = 0.86 + elapsed;
        if (elapsed <= 0) {
          const head2 = { x: 504.54, y: 190.37, width: 281.47, yaw: 0 };
          behind?.(head2);
          if (seat) ctx.drawImage(seat, 0, 0);
          return {
            tail: [806.42, 390.51],
            arch: 0,
            root: [502.57, 560],
            pose: "seated",
            mouthOpen: 0,
            mouthAnchor: [501.81, 273],
            eyeAnger: 0,
            head: head2
          };
        }
        if (t2 >= exit || !data) return { tail: null, arch: 0, pose: "offstage", mouthOpen: 0, mouthAnchor: null, eyeAnger: 0 };
        const dx = -distance(t2);
        let i = 0;
        while (i + 1 < data.start.length && t2 - 0.86 >= data.start[i + 1]) i++;
        const [body, eyes, mouth, anger] = data.poses[i];
        const tail = data.tails[closest(data.tails, elapsed * 50, (k) => k[0])];
        const turn = Math.min(i / (data.start.length - 1), 1);
        const head = {
          x: dx + (eyes[0][0] + eyes[1][0]) / 2 + 3.2 - 53 * turn,
          y: (eyes[0][1] + eyes[1][1]) / 2 - 37,
          width: 281.47 - 24 * turn,
          yaw: -45 * turn
        };
        behind?.(head);
        shadow(ctx, dx, t2);
        ctx.save();
        ctx.translate(dx, 0);
        ctx.drawImage(sheet, ...tail[1]);
        if (dx < -0.01) backstep2(ctx, body, -dx);
        else ctx.drawImage(sheet, ...body);
        ctx.restore();
        return {
          tail: t2 < 1.04 ? shift(tail[2], dx) : null,
          arch: smooth2(span(t2, 0.86, 1.02)),
          root: [502.57 + dx, 560],
          pose: t2 < 1.02 ? "startle" : t2 <= 1.6 ? "arch" : "retreat",
          mouthOpen: 0,
          mouthAnchor: shift(mouth, dx),
          head,
          eyeAnger: anger,
          eyeAnchors: eyes.map((p) => shift(p, dx))
        };
      };
      actors.disposeResident = () => {
        seat = sheet = data = ready = void 0;
      };
    })();
    actors.dispose = () => {
      actors.disposeGuest?.();
      actors.disposeResident?.();
    };
    return actors;
  }
  var init_actors = __esm({
    "src/renderer/kurocat/handoverLite/actors.js"() {
      "use strict";
      init_residentStep();
      init_yieldSlice();
      init_canvasPool();
    }
  });

  // src/renderer/kurocat/handoverLite/castResident.js
  var castResident_exports = {};
  __export(castResident_exports, {
    prepareCastResident: () => prepareCastResident
  });
  function unit(value) {
    return Math.max(0, Math.min(1, value));
  }
  function smooth(value) {
    const u = unit(value);
    return u * u * (3 - 2 * u);
  }
  function mix(a, b, t2) {
    return a + (b - a) * t2;
  }
  function travel(time, a, b, start, end, startSpeed, endSpeed) {
    const u = unit((time - a) / (b - a));
    return mix(start, end, smooth(u)) + (b - a) * u * (1 - u) * ((1 - u) * startSpeed - u * endSpeed);
  }
  function retreatDistance(t2) {
    if (t2 < 2.76) return travel(t2, RETREAT, 2.76, 0, 365, 0, 195);
    if (t2 < 3.96) return travel(t2, 2.76, 3.96, 365, 535, 195, 135);
    return travel(t2, 3.96, EXIT, 535, 814, 135, 80);
  }
  function tailShape(points) {
    const p = new Path2D();
    for (const [i, point] of points.entries()) {
      if (i === 0) p.moveTo(...point);
      else p.lineTo(...point);
    }
    p.closePath();
    return p;
  }
  function tailBone(data) {
    const [x, y, tipX, tipY] = data;
    return { x, y, angle: Math.atan2(tipY - y, tipX - x), length: Math.hypot(tipX - x, tipY - y) };
  }
  function rowEdges(data, width, row2, x1, x2) {
    let first = x1, last = x2 - 1;
    const alpha = (x) => data[4 * (row2 * width + x) + 3];
    while (first < last && alpha(first) < 128) first++;
    while (last > first && alpha(last) < 128) last--;
    if (last <= first) return null;
    const aF = alpha(first), aFm = first > x1 ? alpha(first - 1) : 0;
    const aL = alpha(last), aLp = last + 1 < x2 ? alpha(last + 1) : 0;
    return [
      first - (aF - 128) / Math.max(1, aF - aFm),
      last + (aL - 128) / Math.max(1, aL - aLp)
    ];
  }
  function shrinkOwnedCanvas(el) {
    if (el && typeof el.getContext === "function" && !isPooledCanvas(el)) {
      el.width = 1;
      el.height = 1;
    }
  }
  function detachReadbackCanvas(src, poolRole, minW, minH) {
    const { canvas: out, ctx: outCtx } = acquirePooledCanvas(
      poolRole,
      Math.max(minW || 0, src.width),
      Math.max(minH || 0, src.height),
      false
    );
    outCtx.drawImage(src, 0, 0);
    shrinkOwnedCanvas(src);
    return out;
  }
  function prepareHeldPose(sheet, held) {
    const [sx, sy, sw, sh, ox, oy, w, h] = held;
    const canvasHeight = Math.max(h, 568 - oy);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = canvasHeight;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(sheet, sx, sy, sw, sh, 0, 0, w, h);
    const stripX = 490, stripY = 456, stripW = 230;
    const stripH = Math.min(112, canvasHeight - (stripY - oy));
    const localX = stripX - ox, localY = stripY - oy;
    if (localX < 0 || localY < 0 || localX + stripW > w || stripH < 24) {
      return { sheet: detachReadbackCanvas(canvas, "resident-held", 592, 452), rect: [0, 0, w, canvasHeight, ox, oy, w, canvasHeight] };
    }
    let image;
    try {
      image = ctx.getImageData(localX, localY, stripW, stripH);
    } catch (err) {
      console.warn("[KuroCat] prepareHeldPose getImageData fallback:", err);
      return { sheet: detachReadbackCanvas(canvas, "resident-held", 592, 452), rect: [0, 0, w, canvasHeight, ox, oy, w, canvasHeight] };
    }
    const data = image.data;
    const divider = 592 - stripX;
    const jointRow = 464 - stripY;
    const socket = rowEdges(data, stripW, jointRow, divider, stripW);
    const sockL = socket ? socket[0] : 602 - stripX;
    const sockR = socket ? socket[1] : 660 - stripX;
    const legW = 100, axis = 537 - stripX;
    const comb = new Float32Array(stripH * legW * 4);
    const combEdges = new Array(stripH);
    for (let r = 0; r < stripH; r++) {
      const u = smooth((stripY + r - 498) / 24);
      for (let c = 0; c < legW; c++) {
        const mx = Math.max(0, Math.min(legW - 1, 2 * axis - c));
        const m0 = Math.floor(mx), m1 = Math.min(m0 + 1, legW - 1), mf = mx - m0;
        const kO = 4 * (r * stripW + c);
        const k0 = 4 * (r * stripW + m0), k1 = 4 * (r * stripW + m1);
        const aM = (data[k0 + 3] * (1 - mf) + data[k1 + 3] * mf) / 255;
        const aO = data[kO + 3] / 255;
        const a = aM * (1 - u) + aO * u;
        const dst = 4 * (r * legW + c);
        if (a > 1e-4) {
          const wM = aM * (1 - u), wO = aO * u;
          for (let ch = 0; ch < 3; ch++) {
            const mCol = data[k0 + ch] * (1 - mf) + data[k1 + ch] * mf;
            comb[dst + ch] = (mCol * wM + data[kO + ch] * wO) / a;
          }
        }
        comb[dst + 3] = a * 255;
      }
      combEdges[r] = rowEdges(comb, legW, r, 0, legW);
    }
    const sxScale = 0.89, syScale = 0.985;
    const refEdge = combEdges[476 - stripY];
    const refR = refEdge ? refEdge[1] : 76;
    const originX = sockR - 1.5 - refR * sxScale;
    const origRow = data.slice(4 * jointRow * stripW, 4 * (jointRow + 1) * stripW);
    for (let r = jointRow; r < stripH; r++) {
      data.fill(0, 4 * (r * stripW + divider), 4 * ((r + 1) * stripW));
    }
    for (let r = jointRow; r < stripH; r++) {
      const stageY = stripY + r;
      const srcR = jointRow + (stageY - 464) / syScale;
      const r0 = Math.floor(srcR), r1 = r0 + 1;
      if (r0 < 0 || r1 >= stripH) continue;
      const e0 = combEdges[r0], e1 = combEdges[r1];
      if (!e0 || !e1) continue;
      const rf = srcR - r0;
      const sl = mix(e0[0], e1[0], rf);
      const sr = mix(e0[1], e1[1], rf);
      const natL = originX + sl * sxScale;
      const natR = originX + sr * sxScale;
      const edgeBlend = smooth((stageY - 464) / 18);
      const dstL = mix(sockL, natL, edgeBlend);
      const dstR = mix(sockR, natR, edgeBlend);
      const colorBlend = smooth((stageY - 464) / 12);
      const span = Math.max(1e-4, dstR - dstL);
      const xStart = Math.max(divider, Math.floor(dstL) - 3);
      const xEnd = Math.min(stripW - 1, Math.ceil(dstR) + 3);
      for (let c = xStart; c <= xEnd; c++) {
        const u = (c - dstL) / span;
        const sxF = sl + u * (sr - sl);
        if (sxF < 0 || sxF >= legW - 1) continue;
        const c0 = Math.floor(sxF), cf = sxF - c0;
        const i00 = 4 * (r0 * legW + c0), i01 = i00 + 4;
        const i10 = 4 * (r1 * legW + c0), i11 = i10 + 4;
        const a0 = mix(comb[i00 + 3], comb[i01 + 3], cf) / 255;
        const a1 = mix(comb[i10 + 3], comb[i11 + 3], cf) / 255;
        const a = mix(a0, a1, rf);
        if (a < 1e-4) continue;
        const dst = 4 * (r * stripW + c);
        let rgb0 = 0, rgb1 = 0, rgb2 = 0;
        for (let ch = 0; ch < 3; ch++) {
          const topP = mix(comb[i00 + ch] * (comb[i00 + 3] / 255), comb[i01 + ch] * (comb[i01 + 3] / 255), cf);
          const botP = mix(comb[i10 + ch] * (comb[i10 + 3] / 255), comb[i11 + ch] * (comb[i11 + 3] / 255), cf);
          const val = mix(topP, botP, rf) / a;
          if (ch === 0) rgb0 = val;
          else if (ch === 1) rgb1 = val;
          else rgb2 = val;
        }
        if (colorBlend < 1) {
          const oxF = Math.max(sockL + 1, Math.min(sockR - 1, sockL + u * (sockR - sockL)));
          const oc0 = Math.max(divider, Math.min(stripW - 2, Math.floor(oxF)));
          const ocf = oxF - oc0;
          const ok0 = 4 * oc0, ok1 = ok0 + 4;
          const oa0 = origRow[ok0 + 3] / 255, oa1 = origRow[ok1 + 3] / 255;
          const oa = mix(oa0, oa1, ocf);
          if (oa > 0.25) {
            const or0 = mix(origRow[ok0] * oa0, origRow[ok1] * oa1, ocf) / oa;
            const or1 = mix(origRow[ok0 + 1] * oa0, origRow[ok1 + 1] * oa1, ocf) / oa;
            const or2 = mix(origRow[ok0 + 2] * oa0, origRow[ok1 + 2] * oa1, ocf) / oa;
            rgb0 = mix(or0, rgb0, colorBlend);
            rgb1 = mix(or1, rgb1, colorBlend);
            rgb2 = mix(or2, rgb2, colorBlend);
          }
        }
        data[dst] = Math.max(0, Math.min(255, Math.round(rgb0)));
        data[dst + 1] = Math.max(0, Math.min(255, Math.round(rgb1)));
        data[dst + 2] = Math.max(0, Math.min(255, Math.round(rgb2)));
        data[dst + 3] = Math.max(0, Math.min(255, Math.round(a * 255)));
      }
    }
    ctx.putImageData(image, localX, localY);
    return { sheet: detachReadbackCanvas(canvas, "resident-held", 592, 452), rect: [0, 0, w, canvasHeight, ox, oy, w, canvasHeight] };
  }
  function backstep(ctx, sheet, frame, distance) {
    if (distance === 0) {
      ctx.drawImage(sheet, ...frame);
      return;
    }
    for (const leg of LEG_DEPTH_ORDER) {
      const step = residentFootstep(distance, leg);
      drawResidentLeg(ctx, sheet, frame, LEG_EDGES[leg], LEG_EDGES[leg + 1], leg >= 2 ? FORELEG_JOINTS : LEG_JOINTS, step);
    }
    section(ctx, sheet, frame, 0, 0, 860, LEG_JOINTS[0][0] + 2);
  }
  async function prepareCoat(id, loadArt, edits) {
    const color = loadArt("cast-resident/" + id + ".webp");
    if (id === "ragdoll" || edits === void 0) return color;
    const [paint, silhouette] = await Promise.all([color, loadArt("cast-resident/coverage.webp")]);
    const canvas = document.createElement("canvas");
    canvas.width = paint.width;
    canvas.height = paint.height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(silhouette, 0, 0);
    if (edits.length) {
      try {
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const bytes = Uint8Array.from(atob(edits), (c) => c.charCodeAt(0));
        let position = 0;
        for (let i = 0; i < bytes.length; ) {
          let byte, shift = 0;
          do {
            byte = bytes[i++];
            position += (byte & 127) << shift;
            shift += 7;
          } while (byte & 128);
          pixels.data[position * 4 + 3] = bytes[i++];
        }
        ctx.putImageData(pixels, 0, 0);
      } catch (err) {
        console.warn("[KuroCat] prepareCoat getImageData fallback:", err);
      }
    }
    ctx.globalCompositeOperation = "source-in";
    ctx.drawImage(paint, 0, 0);
    return detachReadbackCanvas(canvas, "resident-sheet", 1194, 574);
  }
  function createBlackCoatGrader(image, regions, frames, times, isRuff = false) {
    const poolRole = isRuff ? "resident-fur" : "resident-sheet";
    const minW = isRuff ? 589 : 1194;
    const minH = isRuff ? 303 : 574;
    const shade = isRuff ? SHADE_RUFF_LUT : SHADE_BODY_LUT;
    const jobs = [];
    const visited = /* @__PURE__ */ new Set();
    for (let i = 0; i < frames.length; i++) {
      const strength = smooth((times[i] - 0.75) / 0.15);
      const frame = frames[i];
      for (let j = 0; j < frame.length; j++) {
        const index = frame[j];
        if (index < 0 || visited.has(index)) continue;
        visited.add(index);
        if (!strength) continue;
        jobs.push({ rect: regions[index], strength });
      }
    }
    let srcImage = image;
    let canvas = null;
    let ctx = null;
    let pixels = null;
    let rgba = null;
    let green = null;
    let jobIdx = 0;
    let result = null;
    let disposed = false;
    function init() {
      if (canvas || result || disposed) return;
      canvas = document.createElement("canvas");
      canvas.width = srcImage.width;
      canvas.height = srcImage.height;
      ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(srcImage, 0, 0);
      srcImage = null;
      try {
        pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
      } catch (err) {
        console.warn("[KuroCat] matchBlackCoat getImageData fallback:", err);
        result = detachReadbackCanvas(canvas, poolRole, minW, minH);
        canvas = ctx = null;
        return;
      }
      rgba = pixels.data;
      if (!isRuff) {
        const len = canvas.width * canvas.height;
        green = new Uint8Array(len);
        for (let p = 0, k = 1; p < len; p++, k += 4) green[p] = rgba[k];
      }
    }
    function processJob(job) {
      const [x, y, w, h] = job.rect;
      const strength = job.strength;
      const width = canvas.width;
      const offset = width << 1;
      const yEnd = y + h;
      const yWhiskerMax = yEnd - 2;
      const yWhiskerMin = y + 2;
      for (let row2 = y; row2 < yEnd; row2++) {
        const rowBase = row2 * width;
        const start = rowBase + x << 2;
        const end = rowBase + x + w << 2;
        const checkWhisker = green !== null && row2 >= yWhiskerMin && row2 < yWhiskerMax;
        for (let k = start; k < end; k += 4) {
          if (!rgba[k + 3]) continue;
          const r = rgba[k], g = rgba[k + 1], b = rgba[k + 2];
          const avg = (r + g + b) * 21846 + 32768 >> 16;
          const maxC = r >= g ? r >= b ? r : b : g >= b ? g : b;
          const minC = r <= g ? r <= b ? r : b : g <= b ? g : b;
          let weight = strength * shade[avg] * NEUTRAL_LUT[maxC - minC];
          if (!weight) continue;
          if (checkWhisker && g >= 30) {
            const p = k >> 2;
            const up = green[p - offset];
            const dn = green[p + offset];
            const contrast = g - (up >= dn ? up : dn);
            weight *= 1 - smooth((contrast - 3) / 7);
          }
          const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          rgba[k] = r + (0.79 * luma + 0.5 - r) * weight;
          rgba[k + 1] = g + (0.8 * luma + 1 - g) * weight;
          rgba[k + 2] = b + (0.86 * luma + 3 - b) * weight;
        }
      }
    }
    function finalize() {
      if (result || disposed || !canvas) return result;
      ctx.putImageData(pixels, 0, 0);
      result = detachReadbackCanvas(canvas, poolRole, minW, minH);
      canvas = ctx = pixels = rgba = green = null;
      return result;
    }
    function step(deadline) {
      if (result || disposed) return result;
      init();
      if (result || disposed) return result;
      while (jobIdx < jobs.length) {
        processJob(jobs[jobIdx++]);
        if (deadline !== void 0 && performance.now() >= deadline) break;
      }
      if (jobIdx >= jobs.length) return finalize();
      return null;
    }
    function finishAll() {
      return step(void 0);
    }
    function dispose() {
      disposed = true;
      shrinkOwnedCanvas(canvas);
      canvas = ctx = pixels = rgba = green = srcImage = null;
    }
    return { step, finishAll, isDone: () => result !== null, dispose };
  }
  async function prepareCastResident(id, loadArt, loadData, nativeBody, isCancelled) {
    if (isCancelled?.()) return null;
    const data = await loadData("cast-resident/poses.json");
    if (!Object.prototype.hasOwnProperty.call(data.cast, id)) throw new Error("Unknown resident " + id);
    const [coatImage, furImage, furLayout] = await Promise.all([
      prepareCoat(id, loadArt, data.coverageEdits[id]),
      loadArt("cast-resident/ruff.webp"),
      loadData("cast-resident/ruff.json")
    ]);
    if (isCancelled?.()) {
      shrinkOwnedCanvas(coatImage);
      return null;
    }
    const { regions, turn: breakdowns, head, front, side } = data.cast[id];
    const held = regions[0];
    let bodyGrader = id === "black" ? createBlackCoatGrader(coatImage, regions, [...breakdowns, [0]], data.times, false) : null;
    let ruffGrader = id === "black" ? createBlackCoatGrader(furImage, furLayout.regions, furLayout.cast[id].map((index) => [index]), data.times, true) : null;
    let pendingCoatImage = id === "black" ? coatImage : null;
    let sheet = id === "black" ? null : coatImage;
    let furPaint = id === "black" ? null : furImage;
    let heldSheet = null;
    let heldRect = null;
    let turnPhoto = null;
    let turnContext = null;
    let turnReady = false;
    let disposed = false;
    function finishHeldSetup() {
      if (turnReady || disposed || !sheet || !furPaint) return;
      const preparedHeld = prepareHeldPose(sheet, held);
      heldSheet = preparedHeld.sheet;
      heldRect = preparedHeld.rect;
      const turnPool = acquirePooledCanvas("resident-turn", 860, 572, false);
      turnPhoto = turnPool.canvas;
      turnContext = turnPool.ctx;
      turnReady = true;
    }
    function pump(budgetMs) {
      if (turnReady || disposed) return;
      const deadline = performance.now() + Math.max(0.5, budgetMs);
      if (bodyGrader) {
        const doneSheet = bodyGrader.step(deadline);
        if (doneSheet) {
          sheet = doneSheet;
          bodyGrader = null;
          if (pendingCoatImage && pendingCoatImage !== sheet) {
            shrinkOwnedCanvas(pendingCoatImage);
          }
          pendingCoatImage = null;
        }
        if (performance.now() >= deadline) return;
      }
      if (ruffGrader) {
        const doneRuff = ruffGrader.step(deadline);
        if (doneRuff) {
          furPaint = doneRuff;
          ruffGrader = null;
        }
        if (performance.now() >= deadline) return;
      }
      if (sheet && furPaint) {
        finishHeldSetup();
      }
    }
    function ensureTurnReady() {
      if (turnReady || disposed) return;
      if (bodyGrader) {
        sheet = bodyGrader.finishAll();
        bodyGrader = null;
        if (pendingCoatImage && pendingCoatImage !== sheet) {
          shrinkOwnedCanvas(pendingCoatImage);
        }
        pendingCoatImage = null;
      }
      if (ruffGrader) {
        furPaint = ruffGrader.finishAll();
        ruffGrader = null;
      }
      finishHeldSetup();
    }
    let preparedPose = -1;
    function drawTurn(ctx, i) {
      if (i === breakdowns.length) {
        ctx.drawImage(heldSheet, ...heldRect);
        return;
      }
      if (i !== preparedPose) {
        turnContext.clearRect(0, 0, turnPhoto.width, turnPhoto.height);
        for (const region of breakdowns[i]) {
          if (region >= 0) turnContext.drawImage(sheet, ...regions[region]);
          else {
            const band = -region - 1;
            section(turnContext, heldSheet, heldRect, 0, data.bands[band], 860, data.bands[band + 1]);
          }
        }
        if (id === "ragdoll") {
          const count = data.bands.length - 2;
          const stripTop = sheet.height - 14 * Math.ceil(breakdowns.length * count / 2);
          for (let band = 0; band < count; band++) {
            const index = i * count + band;
            turnContext.drawImage(
              sheet,
              2 + index % 2 * 434,
              stripTop + 1 + 14 * Math.floor(index / 2),
              430,
              12,
              0,
              data.bands[band + 1] - 6,
              860,
              12
            );
          }
        }
        preparedPose = i;
      }
      ctx.drawImage(turnPhoto, 0, 0);
    }
    const firstTail = tailBone(front), lastTail = tailBone(side);
    const frontMask = tailShape([[860, 352], [661, 352], [661, 421], [669, 442], [668, 459], [664, 470], [658, 484], [651, 496], [860, 496]]);
    const sideMask = tailShape([[0, 40], [344, 40], [344, 195], [329, 226], [313, 256], [305, 283], [308, 299], [304, 317], [299, 331], [297, 342], [298, 352], [0, 352]]);
    function raisedFur(ctx, i, seconds) {
      const rect = furLayout.regions[furLayout.cast[id][i]];
      if (!rect) return;
      const lift = smooth((seconds - TOUCH) / 0.15) * (1 - smooth((seconds - 1.87) / 1.02));
      if (lift < 5e-3) return;
      const [sx, sy, sw, sh, x, y, w, h] = rect;
      ctx.drawImage(furPaint, sx, sy, sw, sh, x, y + h * (1 - lift), w, h * lift);
    }
    function turnTail(ctx, u) {
      const startPhoto = u < 0.52;
      const photo = startPhoto ? firstTail : lastTail;
      const x = mix(firstTail.x, lastTail.x, u), y = mix(firstTail.y, lastTail.y, u);
      const angle = mix(firstTail.angle, lastTail.angle, u);
      const length = mix(firstTail.length, lastTail.length, u);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle - photo.angle);
      ctx.scale(length / photo.length, length / photo.length);
      ctx.translate(-photo.x, -photo.y);
      ctx.clip(startPhoto ? frontMask : sideMask);
      if (startPhoto) ctx.drawImage(nativeBody, 0, 0);
      else ctx.drawImage(sheet, ...held);
      ctx.restore();
      return [x + length * Math.cos(angle), y + length * Math.sin(angle)];
    }
    const draw = (ctx, t2, behind) => {
      if (t2 <= TOUCH) {
        const seatedHead = { x: 504.54, y: 190.37, width: 281.47, yaw: 0, pitch: 0, tension: 0 };
        behind?.(seatedHead);
        ctx.drawImage(nativeBody, 0, 0);
        return {
          tail: front.slice(2),
          root: [ORIGIN, GROUND],
          arch: 0,
          pose: "seated",
          eyeAnger: 0,
          mouthOpen: 0,
          head: seatedHead
        };
      }
      if (t2 >= EXIT) return { tail: null, root: null, arch: 0, pose: "offstage", eyeAnger: 0, mouthOpen: 0 };
      if (!turnReady) ensureTurnReady();
      if (!turnReady) return { tail: null, root: null, arch: 0, pose: "offstage", eyeAnger: 0, mouthOpen: 0 };
      const arch = smooth((t2 - TOUCH) / (HIGH - TOUCH));
      const turn = smooth((t2 - TOUCH) / (0.935 - TOUCH));
      const anger = smooth((t2 - TOUCH) / 0.105);
      const distance = t2 > RETREAT ? retreatDistance(t2) : 0;
      const turnedHead = {
        x: mix(504.54, head[0], turn) - distance,
        y: mix(190.37, head[1], turn),
        width: mix(281.47, head[2], turn),
        yaw: -45 * turn,
        pitch: 0,
        tension: anger
      };
      behind?.(turnedHead);
      ctx.save();
      ctx.translate(-distance, 0);
      let tip = null;
      if (t2 < 0.935) {
        let i = 0;
        while (i + 1 < data.times.length && t2 >= (data.times[i] + data.times[i + 1]) / 2) i++;
        if (i !== breakdowns.length) {
          const point = turnTail(ctx, arch);
          if (arch < 1) tip = point;
        }
        raisedFur(ctx, i, t2);
        drawTurn(ctx, i);
      } else {
        raisedFur(ctx, breakdowns.length, t2);
        backstep(ctx, heldSheet, heldRect, distance);
      }
      ctx.restore();
      return {
        tail: tip,
        root: [ORIGIN - distance, GROUND],
        arch,
        pose: t2 < HIGH ? "startle" : t2 <= RETREAT ? "arch" : "retreat",
        eyeAnger: anger,
        mouthOpen: 0,
        head: turnedHead
      };
    };
    draw.pump = pump;
    draw.isComplete = () => turnReady;
    draw.dispose = () => {
      disposed = true;
      bodyGrader?.dispose();
      ruffGrader?.dispose();
      bodyGrader = ruffGrader = null;
      shrinkOwnedCanvas(pendingCoatImage);
      shrinkOwnedCanvas(heldSheet);
      shrinkOwnedCanvas(turnPhoto);
      shrinkOwnedCanvas(sheet);
      shrinkOwnedCanvas(furPaint);
      pendingCoatImage = heldSheet = turnPhoto = turnContext = sheet = furPaint = null;
    };
    return draw;
  }
  var TOUCH, HIGH, RETREAT, EXIT, ORIGIN, GROUND, LEG_EDGES, LEG_JOINTS, FORELEG_JOINTS, LEG_DEPTH_ORDER, SHADE_BODY_LUT, SHADE_RUFF_LUT, NEUTRAL_LUT;
  var init_castResident = __esm({
    "src/renderer/kurocat/handoverLite/castResident.js"() {
      "use strict";
      init_residentStep();
      init_canvasPool();
      TOUCH = 0.72;
      HIGH = 0.89;
      RETREAT = 1.46;
      EXIT = 4.42;
      ORIGIN = 502.57;
      GROUND = 560;
      LEG_EDGES = [0, 374, 476, 592, 860];
      LEG_JOINTS = [[464, 0], [478, 0.07], [491, 0.3], [509, 0.73], [522, 0.95], [529, 1], [572, 1]];
      FORELEG_JOINTS = [[464, 0], [476, 0.09], [492, 0.34], [510, 0.66], [526, 0.91], [536, 1], [572, 1]];
      LEG_DEPTH_ORDER = [1, 3, 0, 2];
      SHADE_BODY_LUT = Float32Array.from({ length: 256 }, (_, v) => smooth((v - 5) / 13) * (1 - smooth((v - 43) / 24)));
      SHADE_RUFF_LUT = Float32Array.from({ length: 256 }, (_, v) => smooth((v - 5) / 13) * (1 - smooth((v - 43) / 79)));
      NEUTRAL_LUT = Float32Array.from({ length: 256 }, (_, v) => 1 - smooth((v - 10) / 13));
    }
  });

  // src/renderer/kurocat/handoverLite/castHead.js
  async function prepareHead(id, loadArt, loadData) {
    const [color, coverage, layout] = await Promise.all([
      loadArt("cast-guest/" + id + "/face.webp"),
      loadArt("cast-guest/head-coverage.webp"),
      loadData("cast-guest/head-layout.json")
    ]);
    const STRIP_H = 128;
    const { ctx: stripCtx } = acquirePooledCanvas("guest-head-strip", layout.width, STRIP_H, true);
    const { canvas: atlas, ctx } = acquirePooledCanvas("guest-head", layout.width, layout.height, false);
    const channel = layout.channels[id];
    let masked = true;
    try {
      for (let y = 0; y < layout.height; y += STRIP_H) {
        const sh = Math.min(STRIP_H, layout.height - y);
        stripCtx.clearRect(0, 0, layout.width, sh);
        stripCtx.drawImage(coverage, 0, y, layout.width, sh, 0, 0, layout.width, sh);
        const mask = stripCtx.getImageData(0, 0, layout.width, sh);
        const pixels = mask.data;
        for (let i = 0; i < pixels.length; i += 4) pixels[i + 3] = pixels[i + channel];
        stripCtx.putImageData(mask, 0, 0);
        ctx.drawImage(stripCtx.canvas, 0, 0, layout.width, sh, 0, y, layout.width, sh);
      }
    } catch (err) {
      console.warn("[KuroCat] prepareHead getImageData fallback:", err);
      ctx.clearRect(0, 0, layout.width, layout.height);
      masked = false;
    }
    ctx.globalCompositeOperation = masked ? "source-atop" : "source-over";
    ctx.imageSmoothingQuality = "high";
    for (const [i, [, x, y, w, h]] of layout.views.entries()) {
      ctx.drawImage(color, ...layout.tiles[i], x, y, w, h);
    }
    ctx.globalCompositeOperation = "source-over";
    return { atlas, views: layout.views };
  }
  var init_castHead = __esm({
    "src/renderer/kurocat/handoverLite/castHead.js"() {
      "use strict";
      init_canvasPool();
    }
  });

  // src/renderer/kurocat/handoverLite/coatMotion.js
  function readRegion(scratchRole, image, sx, sy, sw, sh, onFail) {
    const { ctx } = acquirePooledCanvas(scratchRole, Math.max(440, sw), Math.max(320, sh), true, false);
    ctx.drawImage(image, sx, sy, sw, sh, 0, 0, sw, sh);
    try {
      return ctx.getImageData(0, 0, sw, sh).data;
    } catch (err) {
      onFail(err);
      return null;
    }
  }
  function correction(value) {
    const delta = value - 128;
    return delta + Math.sign(delta) * 2 * Math.max(0, Math.abs(delta) - 64);
  }
  function readFlow(steps, count, cols, rows) {
    const values = new Int8Array(count * cols * rows * 2);
    let cursor = 0;
    for (let i = 0; i < values.length; i++) {
      let code = steps.charCodeAt(cursor++) - 35;
      if (code === 56) code = (steps.charCodeAt(cursor++) - 35) * 56 + steps.charCodeAt(cursor++) - 35;
      const left = i % cols ? values[i - 1] : 0;
      const above = Math.floor(i / cols) % rows ? values[i - cols] : 0;
      const corner = i % cols && Math.floor(i / cols) % rows ? values[i - cols - 1] : 0;
      const prediction = Math.min(Math.max(left, above), Math.max(Math.min(left, above), left + above - corner));
      values[i] = prediction + (code >>> 1 ^ -(code & 1));
    }
    return values;
  }
  function createCoatExpander(layout, keyImage, patchImage) {
    const { frames, keys, patches, steps, grid } = layout.motion;
    const [cols, rows] = grid;
    const flow = readFlow(steps, layout.motion.flows ?? patches.length, cols, rows);
    const gridSize = cols * rows;
    const shiftsX = new Float32Array(cols);
    const shiftsY = new Float32Array(cols);
    const keyCache = /* @__PURE__ */ new Map();
    let keySrc = keyImage;
    let patchSrc = patchImage;
    let readbackFailed = false;
    let disposed = false;
    const onReadbackFail = (err) => {
      if (!readbackFailed) {
        readbackFailed = true;
        console.warn("[KuroCat] expandCoat getImageData fallback:", err);
      }
    };
    function paintPoseToTargets(pose, dstCtx, targets) {
      if (disposed || !targets.length) return;
      const frame = frames[pose];
      const rect = layout.rects[pose];
      if (!frame || !rect) return;
      const [key, patch] = frame;
      const [, , w, h] = rect;
      if (key < 0) {
        const [px2, py2] = patches[patch];
        for (let t2 = 0; t2 < targets.length; t2++) {
          const [dx, dy, dw, dh] = targets[t2];
          dstCtx.drawImage(patchSrc, px2 - 1, py2 - 1, w + 2, h + 2, dx - 1, dy - 1, dw + 2, dh + 2);
        }
        return;
      }
      const [kx, ky, kw, kh] = keys[key];
      if (patch === void 0 || readbackFailed) {
        for (let t2 = 0; t2 < targets.length; t2++) {
          const [dx, dy, dw, dh] = targets[t2];
          dstCtx.drawImage(keySrc, kx - 1, ky - 1, kw + 2, kh + 2, dx - 1, dy - 1, dw + 2, dh + 2);
        }
        return;
      }
      let keyTile = keyCache.get(key);
      if (keyTile === void 0) {
        keyTile = readRegion("expand-key-read", keySrc, kx, ky, kw, kh, onReadbackFail);
        keyCache.set(key, keyTile);
      }
      const [px, py] = patches[patch];
      const patchTile = readbackFailed ? null : readRegion("expand-patch-read", patchSrc, px, py, w, h, onReadbackFail);
      if (!keyTile || !patchTile) {
        for (let t2 = 0; t2 < targets.length; t2++) {
          const [dx, dy, dw, dh] = targets[t2];
          dstCtx.drawImage(keySrc, kx - 1, ky - 1, kw + 2, kh + 2, dx - 1, dy - 1, dw + 2, dh + 2);
        }
        return;
      }
      const tile = acquireScratchTile(dstCtx, w + 2, h + 2);
      const pixels = tile.data;
      const stride = w + 2 << 2;
      const keyStride = kw << 2;
      const { xBase, xCell, xMix } = acquireExpandRowScratch(w);
      const kwOverW = kw / w;
      const colsM1 = cols - 1;
      const colsM2 = cols - 2;
      const wM1 = Math.max(1, w - 1);
      const rowsM1 = rows - 1;
      const rowsM2 = rows - 2;
      const hM1 = Math.max(1, h - 1);
      const khOverH = kh / h;
      for (let i = 0; i < w; i++) {
        xBase[i] = (i + 0.5) * kwOverW - 0.5;
        const u = i * colsM1 / wM1;
        const cell = u | 0;
        const clamped = cell > colsM2 ? colsM2 : cell;
        xCell[i] = clamped;
        xMix[i] = u - clamped;
      }
      const kwMax = kw - 1, kwLim = kw - 2, khMax = kh - 1, khLim = kh - 2;
      const patchBaseOffset = patch * 2 * gridSize;
      for (let j = 0; j < h; j++) {
        const v = j * rowsM1 / hM1;
        const rowRaw = v | 0;
        const row2 = rowRaw > rowsM2 ? rowsM2 : rowRaw;
        const mix2 = v - row2;
        const invMix = 1 - mix2;
        const iy = patchBaseOffset + row2 * cols;
        const ix = iy + gridSize;
        for (let c = 0; c < cols; c++) {
          shiftsY[c] = 0.5 * (flow[iy + c] * invMix + flow[iy + c + cols] * mix2);
          shiftsX[c] = 0.5 * (flow[ix + c] * invMix + flow[ix + c + cols] * mix2);
        }
        const yBase = (j + 0.5) * khOverH - 0.5;
        let p = j * w << 2;
        let dst = (1 + j) * stride + 4;
        for (let i = 0; i < w; i++, p += 4, dst += 4) {
          const k = xCell[i], a = xMix[i], b = 1 - a;
          let sx = xBase[i] + shiftsX[k] * b + shiftsX[k + 1] * a;
          let sy = yBase + shiftsY[k] * b + shiftsY[k + 1] * a;
          if (sx < 0) sx = 0;
          else if (sx > kwMax) sx = kwMax;
          if (sy < 0) sy = 0;
          else if (sy > khMax) sy = khMax;
          let left = sx | 0;
          if (left > kwLim) left = kwLim;
          let top = sy | 0;
          if (top > khLim) top = khLim;
          const fx = sx - left, invFx = 1 - fx, fy = sy - top, invFy = 1 - fy;
          const w00 = invFx * invFy, w01 = fx * invFy, w10 = invFx * fy, w11 = fx * fy;
          const c00 = top * keyStride + (left << 2);
          const c10 = c00 + keyStride;
          pixels[dst] = (keyTile[c00] * w00 + keyTile[c00 + 4] * w01 + keyTile[c10] * w10 + keyTile[c10 + 4] * w11 + 0.5 | 0) + corrections[patchTile[p]];
          pixels[dst + 1] = (keyTile[c00 + 1] * w00 + keyTile[c00 + 5] * w01 + keyTile[c10 + 1] * w10 + keyTile[c10 + 5] * w11 + 0.5 | 0) + corrections[patchTile[p + 1]];
          pixels[dst + 2] = (keyTile[c00 + 2] * w00 + keyTile[c00 + 6] * w01 + keyTile[c10 + 2] * w10 + keyTile[c10 + 6] * w11 + 0.5 | 0) + corrections[patchTile[p + 2]];
          pixels[dst + 3] = 255;
        }
        const start = (j + 1) * stride;
        pixels.copyWithin(start, start + 4, start + 8);
        pixels.copyWithin(start + stride - 4, start + stride - 8, start + stride - 4);
      }
      pixels.copyWithin(0, stride, 2 * stride);
      pixels.copyWithin((h + 1) * stride, h * stride, (h + 1) * stride);
      for (let t2 = 0; t2 < targets.length; t2++) {
        const [dx, dy, dw, dh] = targets[t2];
        if (dw === w && dh === h) {
          dstCtx.putImageData(tile, dx - 1, dy - 1);
        } else {
          const { canvas: tmpCanvas, ctx: tmpCtx } = acquirePooledCanvas(
            "expand-patch-read",
            Math.max(440, w + 2),
            Math.max(320, h + 2),
            true,
            false
          );
          tmpCtx.putImageData(tile, 0, 0);
          dstCtx.drawImage(tmpCanvas, 0, 0, w + 2, h + 2, dx - 1, dy - 1, dw + 2, dh + 2);
        }
      }
    }
    function dispose() {
      disposed = true;
      keyCache.clear();
      keySrc = null;
      patchSrc = null;
    }
    return { paintPoseToTargets, dispose };
  }
  var corrections;
  var init_coatMotion = __esm({
    "src/renderer/kurocat/handoverLite/coatMotion.js"() {
      "use strict";
      init_yieldSlice();
      init_canvasPool();
      corrections = Int16Array.from({ length: 256 }, (_, value) => correction(value));
    }
  });

  // src/renderer/kurocat/handoverLite/guestCoatTurn.js
  function surface(width, height, readFrequently = false) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    return readFrequently ? canvas.getContext("2d", { willReadFrequently: true }) : canvas.getContext("2d");
  }
  function bodyPaintSync(native) {
    const x = 325, y = 293, w = native.width - x, h = native.height - y;
    const ctx = surface(w, h, true);
    ctx.drawImage(native, -x, -y);
    let data;
    try {
      data = ctx.getImageData(0, 0, w, h).data;
    } catch (err) {
      console.warn("[KuroCat] registerGuestCoat getImageData fallback:", err);
      ctx.canvas.width = ctx.canvas.height = 1;
      return null;
    }
    ctx.canvas.width = ctx.canvas.height = 1;
    const wh = w * h;
    const wMinus1 = w - 1;
    const wBytes = w << 2;
    const lastRowStart = wh - w;
    const queue = new Int32Array(wh);
    let end = 0;
    for (let p = 0, k = 3; p < wh; p++, k += 4) {
      if (data[k] >= 180) queue[end++] = p;
      else data[k] = 0;
    }
    for (let i = 0; i < end; i++) {
      const p = queue[i];
      const p4 = p << 2;
      const r = data[p4], g = data[p4 + 1], b = data[p4 + 2];
      const col = p % w;
      if (col > 0) {
        const q4 = p4 - 4;
        if (!data[q4 + 3]) {
          data[q4] = r;
          data[q4 + 1] = g;
          data[q4 + 2] = b;
          data[q4 + 3] = 255;
          queue[end++] = p - 1;
        }
      }
      if (col < wMinus1) {
        const q4 = p4 + 4;
        if (!data[q4 + 3]) {
          data[q4] = r;
          data[q4 + 1] = g;
          data[q4 + 2] = b;
          data[q4 + 3] = 255;
          queue[end++] = p + 1;
        }
      }
      if (p >= w) {
        const q4 = p4 - wBytes;
        if (!data[q4 + 3]) {
          data[q4] = r;
          data[q4 + 1] = g;
          data[q4 + 2] = b;
          data[q4 + 3] = 255;
          queue[end++] = p - w;
        }
      }
      if (p < lastRowStart) {
        const q4 = p4 + wBytes;
        if (!data[q4 + 3]) {
          data[q4] = r;
          data[q4 + 1] = g;
          data[q4 + 2] = b;
          data[q4 + 3] = 255;
          queue[end++] = p + w;
        }
      }
    }
    return { data, w, h, originX: 502.57 - x, originY: 560 - y };
  }
  function project(ctx, rect, frame, grid, mesh, source, dxRow, dyRow) {
    const [left, top, w, h] = rect;
    const [, ox, oy, width, height] = frame;
    const paint = acquireScratchTile(ctx, w + 2, h + 2);
    const out = paint.data;
    const { cols, rows } = mesh;
    const colsM1 = cols - 1, colsM2 = cols - 2;
    const rowsM1 = rows - 1, rowsM2 = rows - 2;
    const invW = 1 / w, invH = 1 / h;
    const { xBase, xFx, xCell } = acquireProjectRowScratch(w);
    const originXOffset = ox + source.originX - 0.5;
    for (let i = 0; i < w; i++) {
      const u = (i + 0.5) * invW;
      xBase[i] = originXOffset + u * width;
      const gx = u * colsM1;
      const cx = gx | 0;
      const clamped = cx > colsM2 ? colsM2 : cx;
      xCell[i] = clamped;
      xFx[i] = gx - clamped;
    }
    const pixels = source.data;
    const swMax = source.w - 1, swLim = source.w - 2;
    const shMax = source.h - 1, shLim = source.h - 2;
    const srcStride = source.w << 2;
    const outStride = w + 2 << 2;
    const originYOffset = oy + source.originY - 0.5;
    const rowStep = cols << 1;
    for (let j = 0; j < h; j++) {
      const v = (j + 0.5) * invH;
      const gy = v * rowsM1;
      const cyRaw = gy | 0;
      const cellY = cyRaw > rowsM2 ? rowsM2 : cyRaw;
      const fy = gy - cellY;
      const invFy = 1 - fy;
      const rowK = cellY * rowStep;
      const botK = rowK + rowStep;
      for (let c = 0; c < cols; c++) {
        const k = rowK + (c << 1);
        const b = botK + (c << 1);
        dxRow[c] = 0.5 * (invFy * grid[k] + fy * grid[b]);
        dyRow[c] = 0.5 * (invFy * grid[k + 1] + fy * grid[b + 1]);
      }
      const yBase = originYOffset + v * height;
      let dst = (j + 1) * outStride + 4;
      for (let i = 0; i < w; i++, dst += 4) {
        const cx = xCell[i], fx = xFx[i], invFx = 1 - fx;
        let sx = xBase[i] + invFx * dxRow[cx] + fx * dxRow[cx + 1];
        let sy = yBase + invFx * dyRow[cx] + fx * dyRow[cx + 1];
        if (sx < 0) sx = 0;
        else if (sx > swMax) sx = swMax;
        if (sy < 0) sy = 0;
        else if (sy > shMax) sy = shMax;
        let px = sx | 0;
        if (px > swLim) px = swLim;
        let py = sy | 0;
        if (py > shLim) py = shLim;
        const a = sx - px, invA = 1 - a;
        const b = sy - py, invB = 1 - b;
        const w00 = invA * invB, w01 = a * invB, w10 = invA * b, w11 = a * b;
        const near = py * srcStride + (px << 2);
        const far = near + srcStride;
        out[dst] = pixels[near] * w00 + pixels[near + 4] * w01 + pixels[far] * w10 + pixels[far + 4] * w11;
        out[dst + 1] = pixels[near + 1] * w00 + pixels[near + 5] * w01 + pixels[far + 1] * w10 + pixels[far + 5] * w11;
        out[dst + 2] = pixels[near + 2] * w00 + pixels[near + 6] * w01 + pixels[far + 2] * w10 + pixels[far + 6] * w11;
        out[dst + 3] = 255;
      }
      const rowStart = (j + 1) * outStride;
      out.copyWithin(rowStart, rowStart + 4, rowStart + 8);
      out.copyWithin(rowStart + outStride - 4, rowStart + outStride - 8, rowStart + outStride - 4);
    }
    out.copyWithin(0, outStride, 2 * outStride);
    out.copyWithin((h + 1) * outStride, h * outStride, (h + 1) * outStride);
    ctx.putImageData(paint, left - 1, top - 1);
  }
  function applyLegShading(ctx, target, row2, phase, weight) {
    const [x, y, w, h] = target;
    const [, ox, oy, width, height, pawX, pawY] = row2;
    const advance = phase <= 0.25 ? phase * 150 : phase <= 0.75 ? (0.5 - phase) * 150 : (phase - 1) * 150;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.translate(x, y);
    ctx.scale(w / width, h / height);
    ctx.translate(-ox, -oy);
    function shade(cx, cy, rx, ry, alpha) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(rx, ry);
      const light = ctx.createRadialGradient(0, 0, 0.16, 0, 0, 1);
      light.addColorStop(0, "rgba(57,53,55," + alpha * weight + ")");
      light.addColorStop(1, "rgba(57,53,55,0)");
      ctx.fillStyle = light;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
    }
    shade(-70 + advance, -42, 48, 89, 0.17);
    shade(46 + advance, -54, 46, 79, 0.27);
    shade(pawX + 11, pawY + 6, 34, 23, 0.12);
    ctx.restore();
  }
  function blitStaticRect(ctx, img, srcRect, dstRect) {
    const [sx, sy, sw, sh] = srcRect;
    const [dx, dy, dw, dh] = dstRect;
    const padL = sx > 0 ? 1 : 0;
    const padT = sy > 0 ? 1 : 0;
    const padR = sx + sw + 1 <= img.width ? 1 : 0;
    const padB = sy + sh + 1 <= img.height ? 1 : 0;
    if (dw === sw && dh === sh) {
      ctx.drawImage(
        img,
        sx - padL,
        sy - padT,
        sw + padL + padR,
        sh + padT + padB,
        dx - padL,
        dy - padT,
        sw + padL + padR,
        sh + padT + padB
      );
    } else {
      ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    }
  }
  function createGuestCoatAtlas({
    paintImage,
    keyImage,
    layout,
    rects,
    indices,
    motion,
    mesh,
    nativeBody,
    onComplete
  }) {
    const frames = [...motion.geometry.lower, ...motion.geometry.seat].filter((row2) => row2[0] >= mesh.first);
    const stride = 2 * mesh.rows * mesh.cols;
    const meshPoseIds = new Set(frames.map((row2) => row2[0]));
    const origRects = rects.slice();
    const targetW = layout.motion ? Math.max(...layout.rects.map(([x, , w]) => x + w + 1)) : paintImage.width;
    const wholeWidth = Math.max(1536, targetW);
    let packX = 1, packY = 1, lineH = 0;
    function allocate(w, h) {
      if (packX + w + 1 > wholeWidth) {
        packX = 1;
        packY += lineH + 2;
        lineH = 0;
      }
      const tile = [packX, packY, w, h];
      packX += w + 2;
      lineH = Math.max(lineH, h);
      return tile;
    }
    const legs = [];
    const legPoseIds = /* @__PURE__ */ new Set();
    function shadeClip(clip, weights) {
      const poses = motion.geometry[clip];
      poses.forEach((row2, i) => {
        const strength = weights(i, poses.length);
        if (!strength || meshPoseIds.has(row2[0])) return;
        const origBaseIdx = indices[row2[0]];
        const srcRect = origRects[origBaseIdx];
        legs.push({
          row: row2,
          origBaseIdx,
          source: srcRect,
          target: null,
          rectIdx: -1,
          phase: clip === "walk" ? i / poses.length : 0,
          strength
        });
        legPoseIds.add(row2[0]);
      });
    }
    shadeClip("walk", () => 1);
    shadeClip("extend", (i) => Math.max(0, 1 - i / 5));
    shadeClip("recover", (i, n) => Math.max(0, 1 - (n - 1 - i) / 5));
    shadeClip("lower", (i) => Math.max(0, 1 - i / 5));
    const liveBaseIndices = /* @__PURE__ */ new Set();
    for (const poses of Object.values(motion.geometry)) {
      for (const row2 of poses) {
        const poseId = row2[0];
        if (!meshPoseIds.has(poseId) && !legPoseIds.has(poseId)) {
          liveBaseIndices.add(indices[poseId]);
        }
      }
    }
    const copiedBase = [];
    for (const origIdx of liveBaseIndices) {
      const origRect = origRects[origIdx];
      if (!origRect) continue;
      copiedBase.push({ origIdx, origRect, newRect: null });
    }
    const tiles = frames.map((row2) => ({
      row: row2,
      origBaseIdx: indices[row2[0]],
      w: Math.round(row2[3] * 0.48),
      h: Math.round(row2[4] * 0.48),
      rect: null,
      rectIdx: -1
    }));
    const packJobs = [];
    for (const item of copiedBase) packJobs.push({ w: item.origRect[2], h: item.origRect[3], assign: (r) => {
      item.newRect = r;
    } });
    for (const limb of legs) packJobs.push({ w: limb.source[2], h: limb.source[3], assign: (r) => {
      limb.target = r;
    } });
    for (const t2 of tiles) packJobs.push({ w: t2.w, h: t2.h, assign: (r) => {
      t2.rect = r;
    } });
    packJobs.sort((a, b) => b.h - a.h || b.w - a.w);
    for (const job of packJobs) job.assign(allocate(job.w, job.h));
    const requiredH = packY + lineH + 1;
    const bucketH = requiredH <= 1280 ? 1280 : Math.max(2432, requiredH);
    const { canvas, ctx } = acquirePooledCanvas("guest-coat", wholeWidth, bucketH, false);
    const baseGroups = /* @__PURE__ */ new Map();
    function getGroup(origBaseIdx) {
      let g = baseGroups.get(origBaseIdx);
      if (!g) {
        g = { origBaseIdx, origRect: origRects[origBaseIdx], baseTarget: null, legs: [], done: false };
        baseGroups.set(origBaseIdx, g);
      }
      return g;
    }
    for (const item of copiedBase) {
      rects[item.origIdx] = item.newRect;
      getGroup(item.origIdx).baseTarget = { rectIdx: item.origIdx, rect: item.newRect };
    }
    for (const limb of legs) {
      limb.rectIdx = rects.push(limb.target) - 1;
      indices[limb.row[0]] = limb.rectIdx;
      getGroup(limb.origBaseIdx).legs.push(limb);
    }
    for (const t2 of tiles) {
      t2.rectIdx = rects.push(t2.rect) - 1;
      indices[t2.row[0]] = t2.rectIdx;
    }
    const baked = new Uint8Array(rects.length);
    const rectTasks = new Array(rects.length);
    for (const group of baseGroups.values()) {
      const task = { kind: "group", group };
      if (group.baseTarget) rectTasks[group.baseTarget.rectIdx] = task;
      for (const limb of group.legs) rectTasks[limb.rectIdx] = task;
    }
    for (let i = 0; i < tiles.length; i++) {
      rectTasks[tiles[i].rectIdx] = { kind: "warp", warpIdx: i };
    }
    let paintSrc = paintImage;
    let nativeSrc = nativeBody;
    let expander = layout.motion ? createCoatExpander(layout, keyImage, paintImage) : null;
    let bytes = Uint8Array.from(atob(mesh.delta), (ch) => ch.charCodeAt(0));
    let changes = new DataView(bytes.buffer);
    let grid = new Int16Array(stride);
    let dxRow = new Float32Array(mesh.cols);
    let dyRow = new Float32Array(mesh.cols);
    let bodySource = void 0;
    let nextWarpIdx = 0;
    let remainingUnits = baseGroups.size + tiles.length;
    let completed = remainingUnits === 0;
    let disposed = false;
    function releaseWorkingState() {
      expander?.dispose();
      expander = null;
      paintSrc = null;
      nativeSrc = null;
      bodySource = null;
      bytes = null;
      changes = null;
      grid = null;
      dxRow = null;
      dyRow = null;
    }
    function markCompleteIfDone() {
      if (!completed && remainingUnits <= 0) {
        completed = true;
        queueIdx = queue.length;
        releaseWorkingState();
        onComplete?.();
      }
    }
    function bakeGroup(group) {
      if (group.done || disposed) return;
      group.done = true;
      remainingUnits--;
      const destRects = [];
      if (group.baseTarget) destRects.push(group.baseTarget.rect);
      for (let i = 0; i < group.legs.length; i++) destRects.push(group.legs[i].target);
      if (expander) {
        expander.paintPoseToTargets(group.origBaseIdx, ctx, destRects);
      } else if (paintSrc) {
        for (let i = 0; i < destRects.length; i++) {
          blitStaticRect(ctx, paintSrc, group.origRect, destRects[i]);
        }
      }
      if (group.baseTarget) {
        baked[group.baseTarget.rectIdx] = 1;
      }
      for (let i = 0; i < group.legs.length; i++) {
        const limb = group.legs[i];
        applyLegShading(ctx, limb.target, limb.row, limb.phase, limb.strength);
        baked[limb.rectIdx] = 1;
      }
      markCompleteIfDone();
    }
    function ensureBodyPaint() {
      if (bodySource !== void 0 || disposed) return;
      bodySource = nativeSrc ? bodyPaintSync(nativeSrc) : null;
    }
    function bakeWarpUpTo(targetWarpIdx) {
      if (disposed || nextWarpIdx > targetWarpIdx) return;
      ensureBodyPaint();
      while (nextWarpIdx <= targetWarpIdx && nextWarpIdx < tiles.length) {
        const i = nextWarpIdx++;
        const t2 = tiles[i];
        for (let j = 0; j < stride; j++) {
          grid[j] += changes.getInt16(2 * (i * stride + j), true);
        }
        if (bodySource) {
          project(ctx, t2.rect, t2.row, grid, mesh, bodySource, dxRow, dyRow);
        } else if (expander) {
          expander.paintPoseToTargets(t2.origBaseIdx, ctx, [t2.rect]);
        } else if (paintSrc && origRects[t2.origBaseIdx]) {
          blitStaticRect(ctx, paintSrc, origRects[t2.origBaseIdx], t2.rect);
        }
        baked[t2.rectIdx] = 1;
        remainingUnits--;
      }
      markCompleteIfDone();
    }
    const queue = [];
    const queuedGroups = /* @__PURE__ */ new Set();
    function enqueueRow(row2) {
      const task = rectTasks[indices[row2[0]]];
      if (task && task.kind === "group" && !queuedGroups.has(task.group)) {
        queuedGroups.add(task.group);
        queue.push(task);
      }
    }
    const clipOrder = ["walk", "extend", "flinch", "watch", "recover", "lower"];
    for (const clip of clipOrder) {
      const rows = motion.geometry[clip];
      if (!rows) continue;
      for (let i = 0; i < rows.length; i++) enqueueRow(rows[i]);
    }
    for (const group of baseGroups.values()) {
      if (!queuedGroups.has(group)) {
        queuedGroups.add(group);
        queue.push({ kind: "group", group });
      }
    }
    if (tiles.length > 0) {
      queue.push({ kind: "bodyPaint" });
      for (let i = 0; i < tiles.length; i++) {
        queue.push({ kind: "warp", warpIdx: i });
      }
    }
    let queueIdx = 0;
    function ensureRect(rectIdx) {
      if (baked[rectIdx] || disposed) return;
      const task = rectTasks[rectIdx];
      if (!task) return;
      if (task.kind === "group") {
        bakeGroup(task.group);
      } else if (task.kind === "warp") {
        bakeWarpUpTo(task.warpIdx);
      }
    }
    function pump(budgetMs) {
      if (completed || disposed) return;
      const deadline = performance.now() + Math.max(0.5, budgetMs);
      while (queueIdx < queue.length && !completed && !disposed) {
        const item = queue[queueIdx++];
        if (item.kind === "group") {
          if (item.group.done) continue;
          bakeGroup(item.group);
        } else if (item.kind === "bodyPaint") {
          if (bodySource !== void 0) continue;
          ensureBodyPaint();
        } else if (item.kind === "warp") {
          if (nextWarpIdx > item.warpIdx) continue;
          bakeWarpUpTo(item.warpIdx);
        }
        if (performance.now() >= deadline) break;
      }
      markCompleteIfDone();
    }
    const openingRows = [
      motion.geometry.walk?.[0],
      motion.geometry.walk?.[1],
      motion.geometry.walk?.[2],
      motion.geometry.extend?.[0]
    ];
    for (const row2 of openingRows) {
      if (row2) ensureRect(indices[row2[0]]);
    }
    markCompleteIfDone();
    return {
      canvas,
      ensureRect,
      pump,
      isComplete: () => completed,
      dispose() {
        disposed = true;
        releaseWorkingState();
      }
    };
  }
  var init_guestCoatTurn = __esm({
    "src/renderer/kurocat/handoverLite/guestCoatTurn.js"() {
      "use strict";
      init_yieldSlice();
      init_canvasPool();
      init_coatMotion();
    }
  });

  // src/renderer/kurocat/handoverLite/castGuest.js
  var castGuest_exports = {};
  __export(castGuest_exports, {
    prepareCastGuest: () => prepareCastGuest
  });
  function shrinkOwnedCanvas2(el) {
    if (el && typeof el.getContext === "function" && !isPooledCanvas(el)) {
      el.width = 1;
      el.height = 1;
    }
  }
  async function prepareCastGuest(id, loadArt, loadData, nativeBody, restBody = nativeBody, isCancelled, onSourcesDone) {
    let sourcesReleased = false;
    const releaseSourcesOnce = () => {
      if (!sourcesReleased) {
        sourcesReleased = true;
        onSourcesDone?.();
      }
    };
    if (isCancelled?.()) {
      releaseSourcesOnce();
      return null;
    }
    if (id === "black") {
      const actor2 = installActors(
        (path) => path === "base/black.webp" ? Promise.resolve(restBody) : loadArt(path),
        loadData
      );
      try {
        await actor2.prepareGuest();
      } finally {
        releaseSourcesOnce();
      }
      if (isCancelled?.()) {
        actor2.dispose?.();
        return null;
      }
      const draw = actor2.drawGuest;
      draw.isComplete = () => true;
      draw.dispose = () => actor2.dispose?.();
      return draw;
    }
    if (!colorfulCats.has(id)) {
      releaseSourcesOnce();
      throw new RangeError("Unknown guest cat " + id);
    }
    const base = "cast-guest/" + id + "/";
    let atlas = null;
    let head = null;
    let actor = null;
    try {
      const [motion, face, paintImage, layout, preparedHead, mesh, prefetchedKeys] = await Promise.all([
        loadData("guest-part/motion.json"),
        loadData(base + "face.json"),
        loadArt(base + "coat.webp"),
        loadData(base + "coat.json"),
        prepareHead(id, loadArt, loadData),
        loadData("cast-guest/seat-warp.json"),
        motionCoatCats.has(id) ? loadArt(base + "coat-keys.webp") : Promise.resolve(null)
      ]);
      head = preparedHead;
      if (isCancelled?.()) {
        shrinkOwnedCanvas2(head?.atlas);
        releaseSourcesOnce();
        return null;
      }
      const keyImage = layout.motion ? prefetchedKeys || await loadArt(base + "coat-keys.webp") : null;
      if (isCancelled?.()) {
        shrinkOwnedCanvas2(head?.atlas);
        releaseSourcesOnce();
        return null;
      }
      const paint = Array.from(atob(layout.poses), (char) => char.charCodeAt(0));
      const rects = layout.rects.slice();
      atlas = createGuestCoatAtlas({
        paintImage,
        keyImage,
        layout,
        rects,
        indices: paint,
        motion,
        mesh,
        nativeBody,
        onComplete: releaseSourcesOnce
      });
      if (isCancelled?.()) {
        atlas.dispose();
        shrinkOwnedCanvas2(head?.atlas);
        releaseSourcesOnce();
        return null;
      }
      const geometry = Object.fromEntries(Object.entries(motion.geometry).map(
        ([name, rows]) => [name, rows.map(([index, ...pose]) => [paint[index], ...pose])]
      ));
      const parts = {
        "guest-part/neck.webp": "cast-guest/neck.webp",
        "guest-part/lids.webp": base + "eyes.webp"
      };
      actor = installActors(
        (path) => path === "base/black.webp" ? Promise.resolve(restBody) : path === "guest-part/face.webp" ? Promise.resolve(head.atlas) : path === "guest-part/lighting.webp" ? Promise.resolve(atlas.canvas) : loadArt(parts[path] || path),
        (path) => path === "guest-part/motion.json" ? Promise.resolve({
          ...motion,
          ...face,
          geometry,
          views: head.views,
          texture: layout.tile,
          coatRects: rects,
          ensureCoat: atlas.ensureRect
        }) : loadData(path)
      );
      await actor.prepareGuest();
      if (isCancelled?.()) {
        actor.dispose?.();
        atlas.dispose();
        shrinkOwnedCanvas2(head?.atlas);
        releaseSourcesOnce();
        return null;
      }
      const draw = actor.drawGuest;
      const ownedAtlas = atlas;
      const ownedHeadAtlas = head.atlas;
      const ownedActor = actor;
      draw.pump = (budgetMs) => ownedAtlas.pump(budgetMs);
      draw.isComplete = () => ownedAtlas.isComplete();
      draw.dispose = () => {
        ownedActor.dispose?.();
        ownedAtlas.dispose();
        shrinkOwnedCanvas2(ownedAtlas.canvas);
        shrinkOwnedCanvas2(ownedHeadAtlas);
        releaseSourcesOnce();
      };
      return draw;
    } catch (err) {
      actor?.dispose?.();
      atlas?.dispose();
      shrinkOwnedCanvas2(head?.atlas);
      releaseSourcesOnce();
      throw err;
    }
  }
  var colorfulCats, motionCoatCats;
  var init_castGuest = __esm({
    "src/renderer/kurocat/handoverLite/castGuest.js"() {
      "use strict";
      init_castHead();
      init_actors();
      init_guestCoatTurn();
      init_canvasPool();
      colorfulCats = /* @__PURE__ */ new Set(["siamese", "ragdoll", "orange-tabby", "calico", "tuxedo"]);
      motionCoatCats = /* @__PURE__ */ new Set(["orange-tabby", "calico", "tuxedo"]);
    }
  });

  // src/renderer/index.tsx
  var import_client = __toESM(require_client());

  // src/renderer/StageWorkspace.tsx
  var import_react3 = __toESM(require_react());

  // src/shared/sla.ts
  var DEFAULT_SERVICE_CATEGORIES = {
    \u57FA\u7840\u67B6\u6784: ["\u7F51\u7EDC\u4E0E\u7F51\u5173", "\u670D\u52A1\u5668\u4E0E\u78C1\u76D8", "\u5BB9\u5668\u4E0E\u8BC1\u4E66"],
    \u5E94\u7528\u7CFB\u7EDF: ["\u5355\u70B9\u767B\u5F55\u4E0E\u8BA4\u8BC1", "OA\u4E0E\u5BA1\u6279\u6D41", "\u8D22\u52A1\u4E0E\u62A5\u8868"],
    \u4E2D\u95F4\u4EF6\u4E0E\u6570\u636E: ["\u6D88\u606F\u961F\u5217", "\u6570\u636E\u5E93\u4E0ESQL", "\u7F13\u5B58\u4E0E\u68C0\u7D22"],
    \u53D1\u5E03\u4E0E\u8FD0\u7EF4: ["CI/CD\u6D41\u6C34\u7EBF", "CDN\u4E0E\u9759\u6001\u8D44\u6E90", "\u5B9A\u65F6\u4EFB\u52A1\u8C03\u5EA6"]
  };
  var WORK_START_MIN = 8 * 60 + 30;
  var WORK_END_MIN = 18 * 60;
  var MS_PER_MIN = 6e4;
  var MS_PER_HOUR = 36e5;
  function isServiceCategoryHeader(header) {
    const h = header.trim();
    return h.includes("\u670D\u52A1\u5206\u7C7B") && !h.includes("\u5B50\u5206\u7C7B");
  }
  function isServiceSubCategoryHeader(header) {
    const h = header.trim();
    return h.includes("\u670D\u52A1\u5B50\u5206\u7C7B") || h.includes("\u5B50\u5206\u7C7B");
  }
  function isSlaHeader(header) {
    return /sla|到期时间/i.test(header.trim());
  }
  function parseLocalDateTime(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const match = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[T\s]+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/.exec(
      trimmed
    );
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const hour = match[4] !== void 0 ? Number(match[4]) : 18;
    const minute = match[5] !== void 0 ? Number(match[5]) : 0;
    const second = match[6] !== void 0 ? Number(match[6]) : 0;
    if (!Number.isInteger(year) || month < 1 || month > 12 || day < 1 || day > 31 || hour < 0 || hour > 23 || minute < 0 || minute > 59 || second < 0 || second > 59) {
      return null;
    }
    const d = new Date(year, month - 1, day, hour, minute, second, 0);
    if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) {
      return null;
    }
    return d;
  }
  function sumWorkingMsBetween(startMs, endMs) {
    if (endMs <= startMs) return 0;
    const cursor = new Date(startMs);
    cursor.setHours(0, 0, 0, 0);
    let totalMs = 0;
    for (let days = 0; days < 366; days += 1) {
      const dayStartMs = cursor.getTime();
      if (dayStartMs >= endMs) break;
      const dow = cursor.getDay();
      if (dow >= 1 && dow <= 5) {
        const workStart = dayStartMs + WORK_START_MIN * MS_PER_MIN;
        const workEnd = dayStartMs + WORK_END_MIN * MS_PER_MIN;
        const overlapStart = Math.max(startMs, workStart);
        const overlapEnd = Math.min(endMs, workEnd);
        if (overlapEnd > overlapStart) {
          totalMs += overlapEnd - overlapStart;
        }
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return totalMs;
  }
  function computeWorkingHoursRemaining(deadline, now = /* @__PURE__ */ new Date()) {
    const startMs = now.getTime();
    const endMs = deadline.getTime();
    if (endMs === startMs) return 0;
    if (endMs > startMs) {
      return sumWorkingMsBetween(startMs, endMs) / MS_PER_HOUR;
    }
    return -(sumWorkingMsBetween(endMs, startMs) / MS_PER_HOUR);
  }
  function evaluateSla(rawValue, now = /* @__PURE__ */ new Date()) {
    const deadline = parseLocalDateTime(rawValue);
    if (!deadline) return null;
    const remainingHours = computeWorkingHoursRemaining(deadline, now);
    const tone = remainingHours < 4 ? "err" : remainingHours <= 8 ? "warn" : "ok";
    let label;
    let shortLabel;
    if (deadline.getTime() <= now.getTime()) {
      label = "\u5DF2\u8D85\u65F6";
      shortLabel = "\u8D85\u65F6";
    } else if (remainingHours < 0.1) {
      label = "\u5373\u5C06\u5230\u671F";
      shortLabel = "0.1h";
    } else {
      const rounded = remainingHours.toFixed(1);
      label = `\u5DE5\u4F5C\u5269\u4F59 ${rounded}h`;
      shortLabel = `${rounded}h`;
    }
    return { deadline, remainingHours, tone, label, shortLabel };
  }

  // src/renderer/BongoCatWidget.tsx
  var import_react = __toESM(require_react());

  // src/renderer/icons.tsx
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  function RefreshIcon({ spinning = false }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "svg",
      {
        width: "13",
        height: "13",
        viewBox: "0 0 16 16",
        fill: "none",
        className: spinning ? "stg-spin" : void 0,
        "aria-hidden": "true",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "path",
          {
            d: "M13.5 8a5.5 5.5 0 1 1-1.35-3.61M13.5 2.75v2.75h-2.75",
            stroke: "currentColor",
            strokeWidth: "1.4",
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      }
    );
  }
  function SettingsIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: "13", height: "13", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "8", cy: "8", r: "2.2", stroke: "currentColor", strokeWidth: "1.35" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "path",
        {
          d: "M8 1.8v1.3M8 12.9v1.3M14.2 8h-1.3M3.1 8H1.8M12.38 3.62l-.92.92M4.54 11.46l-.92.92M12.38 12.38l-.92-.92M4.54 4.54l-.92-.92",
          stroke: "currentColor",
          strokeWidth: "1.35",
          strokeLinecap: "round"
        }
      )
    ] });
  }
  function CollapseRightIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "13", height: "13", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "path",
      {
        d: "M6.25 4.25L10 8l-3.75 3.75M11.75 4.25v7.5",
        stroke: "currentColor",
        strokeWidth: "1.4",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ) });
  }
  function PeekLeftIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "12", height: "12", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "path",
      {
        d: "M10 3.5L5.5 8 10 12.5",
        stroke: "currentColor",
        strokeWidth: "1.6",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ) });
  }
  function ExternalLinkIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "11", height: "11", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "path",
      {
        d: "M6 3.5h6.5V10M12.2 3.8L4.2 11.8",
        stroke: "currentColor",
        strokeWidth: "1.6",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ) });
  }
  function CloseIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "12", height: "12", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "path",
      {
        d: "M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round"
      }
    ) });
  }
  function WarnIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: "13", height: "13", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "path",
        {
          d: "M8 2.3L14.2 13H1.8L8 2.3z",
          stroke: "currentColor",
          strokeWidth: "1.35",
          strokeLinejoin: "round"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 6.3v3.1", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "8", cy: "11.2", r: "0.7", fill: "currentColor" })
    ] });
  }
  function CheckIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "11", height: "11", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "path",
      {
        d: "M3.5 8.3l3.1 3.1 6-6.2",
        stroke: "currentColor",
        strokeWidth: "1.7",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ) });
  }
  function PlusIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "11", height: "11", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 3.2v9.6M3.2 8h9.6", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }) });
  }
  function TrashIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "11", height: "11", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "path",
      {
        d: "M3.5 4.5h9M6.2 4.5V3.2h3.6v1.3M5 4.5l.6 8.3h4.8l.6-8.3",
        stroke: "currentColor",
        strokeWidth: "1.3",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ) });
  }
  function PrevTrackIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: "11", height: "11", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.6", y: "3.2", width: "1.8", height: "9.6", rx: "0.9" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12.6 3.5a.8.8 0 0 1 1.2.7v7.6a.8.8 0 0 1-1.2.7L5.8 8.7a.8.8 0 0 1 0-1.4l6.8-3.8z" })
    ] });
  }
  function NextTrackIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: "11", height: "11", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "11.6", y: "3.2", width: "1.8", height: "9.6", rx: "0.9" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.4 3.5a.8.8 0 0 0-1.2.7v7.6a.8.8 0 0 0 1.2.7l6.8-3.8a.8.8 0 0 0 0-1.4L3.4 3.5z" })
    ] });
  }
  function PlayIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.6 3.3a.85.85 0 0 1 1.28-.73l7.3 4.7a.85.85 0 0 1 0 1.44l-7.3 4.7A.85.85 0 0 1 4.6 12.7V3.3z" }) });
  }
  function PauseIcon() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "4", y: "3.2", width: "2.8", height: "9.6", rx: "1.1" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "9.2", y: "3.2", width: "2.8", height: "9.6", rx: "1.1" })
    ] });
  }
  function TrafficLightGlyph({ actionType }) {
    switch (actionType) {
      case "hotkey":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "8", height: "8", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "path",
          {
            d: "M5.5 6V4.5a1.5 1.5 0 1 0-1.5 1.5h8a1.5 1.5 0 1 0-1.5-1.5V6M5.5 10v1.5A1.5 1.5 0 1 1 4 10h8a1.5 1.5 0 1 1-1.5 1.5V10M5.5 6h5v4h-5V6z",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinejoin: "round"
          }
        ) });
      case "url":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "8", height: "8", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 11L11 5M6.5 5H11v4.5", stroke: "currentColor", strokeWidth: "2.1", strokeLinecap: "round", strokeLinejoin: "round" }) });
      case "path":
      case "open-excel":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "8", height: "8", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.5 5h4l1.3 1.5h5.7v6h-11V5z", stroke: "currentColor", strokeWidth: "1.9", strokeLinejoin: "round" }) });
      case "settings":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: "8", height: "8", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "8", cy: "8", r: "2.6", stroke: "currentColor", strokeWidth: "2" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 2v2M8 12v2M2 8h2M12 8h2", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round" })
        ] });
      case "todos":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "8", height: "8", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.2 8.2l2.6 2.6 5-5.2", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }) });
      case "refresh":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "8", height: "8", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13 8a5 5 0 1 1-1.3-3.4M13 2.5v2.6h-2.6", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) });
      case "toggle-hide":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "8", height: "8", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.5 8h9", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round" }) });
    }
  }

  // src/renderer/kurocat/builtinCats.ts
  var BUILTIN_WEB_CATS = [
    {
      id: "black",
      name: "\u5C0F\u9ED1\u732B",
      emoji: "\u{1F408}\u200D\u2B1B",
      builtin: true,
      furColor: "#141314",
      legLineColor: "rgba(210, 212, 216, 0.64)",
      pattern: "solid",
      earOuterColor: "#141314",
      tailColor: "#141314",
      tailFluffy: false,
      tailStripes: false,
      eyeColorTop: "#d4f044",
      eyeColorBottom: "#d4f044",
      pupilColor: "#0e0e10",
      eyeCatchlight: false,
      squintColor: "#d4f044",
      whiskerColor: "rgba(205, 208, 214, 0.54)",
      armColor: "#141314",
      pawColor: "#141314",
      armCreaseColor: "rgba(216, 218, 222, 0.64)",
      accentColor: "#d2f244",
      accentSideColor: "#8cb014",
      spots: []
    },
    {
      id: "ragdoll",
      name: "\u5E03\u5076\u732B",
      emoji: "\u{1F431}",
      builtin: true,
      furColor: "#fbf9f3",
      furSecondaryColor: "#e8e2d6",
      outlineColor: "#5d5148",
      legLineColor: "rgba(93, 81, 72, 0.65)",
      pattern: "bicolor",
      maskColor: "#9e8e7f",
      foreheadBridgeColor: "#d0c2b0",
      flankColor: "#8a7b6c",
      bellyBibColor: "#fbf9f3",
      earOuterColor: "#8b7c6e",
      earTipColor: "#463b33",
      earInnerColor: "#dec4be",
      earTuftColor: "#fcf9f2",
      tailColor: "#726356",
      tailTipColor: "#584b40",
      tailFluffy: true,
      tailStripes: false,
      eyeColorTop: "#2c5594",
      eyeColorBottom: "#a3d2f2",
      pupilColor: "#101624",
      eyeCatchlight: true,
      eyeRimColor: "rgba(34, 39, 54, 0.85)",
      squintColor: "#212533",
      squintGlowColor: "rgba(174, 224, 255, 0.72)",
      noseColor: "#ee8e9e",
      mouthColor: "rgba(72, 77, 92, 0.80)",
      blushColor: "#f492a6",
      whiskerColor: "rgba(98, 86, 76, 0.52)",
      armColor: "#f9f6ef",
      pawColor: "#fcfaf4",
      pawOutlineColor: "#5d5148",
      accentColor: "#7ac7ff",
      accentSideColor: "#4690d8",
      spots: []
    },
    {
      id: "orange-tabby",
      name: "\u5927\u6A58\u732B",
      emoji: "\u{1F34A}",
      builtin: true,
      furColor: "#f2a452",
      furSecondaryColor: "#e38c38",
      outlineColor: "#6b4322",
      legLineColor: "rgba(107, 67, 34, 0.60)",
      pattern: "tabby",
      bellyBibColor: "#fdf6e8",
      stripeColor: "#b85d19",
      earOuterColor: "#e38c38",
      earInnerColor: "#f3b9b5",
      tailColor: "#eb9640",
      tailTipColor: "#b85d19",
      tailFluffy: false,
      tailStripes: true,
      eyeColorTop: "#b86b14",
      eyeColorBottom: "#ffd369",
      pupilColor: "#141210",
      eyeCatchlight: true,
      eyeRimColor: "rgba(82, 52, 24, 0.78)",
      squintColor: "#523318",
      noseColor: "#ee8d98",
      mouthColor: "rgba(92, 62, 36, 0.80)",
      blushColor: "#f596a2",
      whiskerColor: "rgba(107, 67, 34, 0.56)",
      armColor: "#f2a452",
      pawColor: "#fdf6e8",
      pawOutlineColor: "#6b4322",
      accentColor: "#ffb347",
      accentSideColor: "#cc7a16",
      spots: []
    },
    {
      id: "calico",
      name: "\u4E09\u82B1\u732B",
      emoji: "\u{1F338}",
      builtin: true,
      furColor: "#fcfaf5",
      furSecondaryColor: "#f1ece2",
      outlineColor: "#4f4640",
      legLineColor: "rgba(79, 70, 64, 0.60)",
      pattern: "calico",
      maskColor: "#ea9446",
      calicoPatchColor: "#3c3634",
      earOuterColor: "#3c3634",
      earInnerColor: "#f2bfc4",
      tailColor: "#3c3634",
      tailTipColor: "#ea9446",
      tailFluffy: false,
      tailStripes: false,
      eyeColorTop: "#5a8f3d",
      eyeColorBottom: "#c9e87c",
      pupilColor: "#101412",
      eyeCatchlight: true,
      eyeRimColor: "rgba(46, 44, 42, 0.80)",
      squintColor: "#383230",
      noseColor: "#ef95a2",
      mouthColor: "rgba(76, 68, 66, 0.80)",
      blushColor: "#f498a8",
      whiskerColor: "rgba(86, 76, 70, 0.56)",
      armColor: "#fcfaf5",
      pawColor: "#fcfaf5",
      pawOutlineColor: "#4f4640",
      accentColor: "#ffa6c1",
      accentSideColor: "#cc6c8b",
      spots: []
    },
    {
      id: "tuxedo",
      name: "\u5976\u725B\u732B",
      emoji: "\u{1F404}",
      builtin: true,
      furColor: "#1d1f24",
      furSecondaryColor: "#15171b",
      outlineColor: "#141519",
      legLineColor: "rgba(120, 126, 138, 0.58)",
      pattern: "tuxedo",
      bellyBibColor: "#faf9f5",
      earOuterColor: "#1d1f24",
      earInnerColor: "#dfb6bc",
      tailColor: "#1d1f24",
      tailTipColor: "#faf9f5",
      tailFluffy: false,
      tailStripes: false,
      eyeColorTop: "#6db840",
      eyeColorBottom: "#d8f568",
      pupilColor: "#0e1012",
      eyeCatchlight: true,
      squintColor: "#c8f052",
      noseColor: "#ee9aa6",
      mouthColor: "rgba(56, 60, 68, 0.78)",
      blushColor: "#f492a6",
      whiskerColor: "rgba(214, 218, 224, 0.62)",
      armColor: "#1d1f24",
      pawColor: "#faf9f5",
      pawOutlineColor: "#2c2f38",
      armCreaseColor: "rgba(216, 218, 222, 0.56)",
      accentColor: "#7ee8a6",
      accentSideColor: "#3aa666",
      spots: []
    },
    {
      id: "siamese",
      name: "\u66B9\u7F57\u732B",
      emoji: "\u{1F90E}",
      builtin: true,
      furColor: "#f3eadb",
      furSecondaryColor: "#e2d4be",
      outlineColor: "#4c3b30",
      legLineColor: "rgba(76, 59, 48, 0.58)",
      pattern: "siamese",
      maskColor: "#4a382c",
      flankColor: "#cbb9a0",
      earOuterColor: "#3e2e24",
      earTipColor: "#2c2018",
      earInnerColor: "#bfa494",
      tailColor: "#4a382c",
      tailTipColor: "#2c2018",
      tailFluffy: false,
      tailStripes: false,
      eyeColorTop: "#245ab8",
      eyeColorBottom: "#8ad4ff",
      pupilColor: "#0e1320",
      eyeCatchlight: true,
      eyeRimColor: "rgba(28, 22, 18, 0.80)",
      squintColor: "#8ad4ff",
      noseColor: "#3c2b22",
      mouthColor: "rgba(56, 42, 34, 0.78)",
      blushColor: "#e89aa6",
      whiskerColor: "rgba(98, 82, 70, 0.58)",
      armColor: "#5a4638",
      pawColor: "#3c2c22",
      pawOutlineColor: "#2c2018",
      armCreaseColor: "rgba(220, 208, 194, 0.45)",
      accentColor: "#72c4ff",
      accentSideColor: "#3a84c8",
      spots: []
    },
    {
      id: "dafeiyu",
      name: "\u5927\u80A5\u9C7C",
      emoji: "\u{1F433}",
      builtin: true,
      furColor: "#2957a4",
      furSecondaryColor: "#1d3269",
      outlineColor: "#16203d",
      pattern: "solid",
      tailColor: "#2957a4",
      tailTipColor: "#5cc8ff",
      eyeColorTop: "#2563eb",
      eyeColorBottom: "#5cc8ff",
      pupilColor: "#101b36",
      eyeCatchlight: true,
      squintColor: "#1e293b",
      blushColor: "#ff6e94",
      armColor: "#232745",
      pawColor: "#fde7df",
      pawOutlineColor: "#3d2c35",
      accentColor: "#5cc8ff",
      accentSideColor: "#2563eb",
      spots: []
    }
  ];
  var SELECTABLE_KURO_CATS = BUILTIN_WEB_CATS.filter(
    (c) => c.id !== "dafeiyu"
  );

  // src/renderer/kurocat/macbookLayout.ts
  var VK_MAC_FN = 319;
  var letters = (row2) => [...row2].map((letter) => [letter.toLowerCase(), letter, letter.charCodeAt(0)]);
  var modifierBubbles = {
    command: "\u2318",
    option: "\u2325",
    control: "\u2303",
    "caps lock": "\u21EA"
  };
  function row(index, caps) {
    let start = 0;
    return caps.map(([id, label, vk, uWidth = 1]) => {
      const key = {
        id,
        label,
        bubble: modifierBubbles[label] ?? (label || "Space"),
        row: index,
        uStart: start,
        uWidth,
        vkCodes: Array.isArray(vk) ? vk : [vk]
      };
      start += uWidth;
      return key;
    });
  }
  var functionKeys = Array.from({ length: 12 }, (_, index) => {
    const media = [177, 179, 176, 173, 174, 175];
    const codes = [112 + index];
    codes.push(index < 6 ? 320 + index : media[index - 6]);
    return [`f${index + 1}`, `F${index + 1}`, codes, 13.5 / 13];
  });
  var MACBOOK_LAYOUT = {
    id: "macbook",
    totalUnits: 15,
    totalRows: 6,
    keys: [
      ...row(0, [["esc", "esc", 27, 1.5], ...functionKeys, ["touchid", "Touch ID", [], 13.5 / 13]]),
      ...row(1, [
        ["grave", "`", 192],
        ...letters("1234567890"),
        ["minus", "-", 189],
        ["equal", "=", 187],
        ["bs", "\u232B", 8, 2]
      ]),
      ...row(2, [
        ["tab", "tab", 9, 1.5],
        ...letters("QWERTYUIOP"),
        ["lb", "[", 219],
        ["rb", "]", 221],
        ["bslash", "\\", 220, 1.5]
      ]),
      ...row(3, [
        ["caps", "caps lock", 20, 1.75],
        ...letters("ASDFGHJKL"),
        ["semi", ";", 186],
        ["quote", "'", 222],
        ["enter", "\u21A9\uFE0E", [13, 269], 2.25]
      ]),
      ...row(4, [
        ["lshift", "\u21E7", [160, 16], 2.25],
        ...letters("ZXCVBNM"),
        ["comma", ",", 188],
        ["dot", ".", 190],
        ["slash", "/", 191],
        ["rshift", "\u21E7", 161, 2.75]
      ]),
      ...row(5, [
        ["fn", "fn", VK_MAC_FN],
        ["lctrl", "control", [162, 17, 163]],
        ["loption", "option", [164, 18]],
        ["lcommand", "command", 91, 1.25],
        ["space", "", 32, 5.5],
        ["rcommand", "command", 92, 1.25],
        ["roption", "option", 165],
        ["left", "\u2190", 37]
      ]),
      { id: "up", label: "\u2191", bubble: "\u2191", row: 5, rowSpan: 0.5, uStart: 13, uWidth: 1, vkCodes: [38] },
      { id: "down", label: "\u2193", bubble: "\u2193", row: 5, rowY: 5.5, rowSpan: 0.5, uStart: 13, uWidth: 1, vkCodes: [40] },
      { id: "right", label: "\u2192", bubble: "\u2192", row: 5, uStart: 14, uWidth: 1, vkCodes: [39] }
    ]
  };

  // src/renderer/kurocat/keyboardLayout.ts
  function isKeyboardLayoutId(raw) {
    return raw === "65" || raw === "98" || raw === "108" || raw === "macbook";
  }
  function normalizeKeyboardLayout(raw) {
    return isKeyboardLayoutId(raw) ? raw : "65";
  }
  var VK_NUMPAD_ENTER = 269;
  var IS_MAC = typeof navigator !== "undefined" && /Mac/i.test(navigator.platform || navigator.userAgent);
  var SPACE_ROW_65_WIN = [
    { id: "lctrl", label: "Ctrl", bubble: "Ctrl", row: 4, uStart: 0, uWidth: 1.25, accent: "mod", vkCodes: [162, 17] },
    { id: "lwin", label: "Win", bubble: "Win", row: 4, uStart: 1.25, uWidth: 1.25, accent: "mod", vkCodes: [91, 92] },
    { id: "lalt", label: "Alt", bubble: "Alt", row: 4, uStart: 2.5, uWidth: 1.25, accent: "mod", vkCodes: [164, 18] },
    { id: "space", label: "\u2423", bubble: "\u2423", row: 4, uStart: 3.75, uWidth: 6.25, vkCodes: [32] },
    { id: "ralt", label: "Alt", bubble: "Alt", row: 4, uStart: 10, uWidth: 1, accent: "mod", vkCodes: [165, 163] }
  ];
  var SPACE_ROW_65_MAC = [
    { id: "lctrl", label: "\u2303", bubble: "\u2303", row: 4, uStart: 0, uWidth: 1.25, accent: "mod", vkCodes: [162, 17, 163] },
    { id: "lalt", label: "\u2325", bubble: "\u2325", row: 4, uStart: 1.25, uWidth: 1.25, accent: "mod", vkCodes: [164, 18] },
    { id: "lwin", label: "\u2318", bubble: "\u2318", row: 4, uStart: 2.5, uWidth: 1.25, accent: "mod", vkCodes: [91] },
    { id: "space", label: "\u2423", bubble: "\u2423", row: 4, uStart: 3.75, uWidth: 5.25, vkCodes: [32] },
    { id: "rwin", label: "\u2318", bubble: "\u2318", row: 4, uStart: 9, uWidth: 1, accent: "mod", vkCodes: [92] },
    { id: "ralt", label: "\u2325", bubble: "\u2325", row: 4, uStart: 10, uWidth: 1, accent: "mod", vkCodes: [165] }
  ];
  var KEYBOARD_KEYS_65 = [
    // Row 0: Esc + 1..0 + - + = + Backspace (15U total)
    { id: "esc", label: "ESC", bubble: "Esc", row: 0, uStart: 0, uWidth: 1, accent: "mod", vkCodes: [27, 192] },
    { id: "1", label: "1", bubble: "1", row: 0, uStart: 1, uWidth: 1, vkCodes: [49, 97, 112] },
    { id: "2", label: "2", bubble: "2", row: 0, uStart: 2, uWidth: 1, vkCodes: [50, 98, 113] },
    { id: "3", label: "3", bubble: "3", row: 0, uStart: 3, uWidth: 1, vkCodes: [51, 99, 114] },
    { id: "4", label: "4", bubble: "4", row: 0, uStart: 4, uWidth: 1, vkCodes: [52, 100, 115] },
    { id: "5", label: "5", bubble: "5", row: 0, uStart: 5, uWidth: 1, vkCodes: [53, 101, 116] },
    { id: "6", label: "6", bubble: "6", row: 0, uStart: 6, uWidth: 1, vkCodes: [54, 102, 117] },
    { id: "7", label: "7", bubble: "7", row: 0, uStart: 7, uWidth: 1, vkCodes: [55, 103, 118] },
    { id: "8", label: "8", bubble: "8", row: 0, uStart: 8, uWidth: 1, vkCodes: [56, 104, 119] },
    { id: "9", label: "9", bubble: "9", row: 0, uStart: 9, uWidth: 1, vkCodes: [57, 105, 120] },
    { id: "0", label: "0", bubble: "0", row: 0, uStart: 10, uWidth: 1, vkCodes: [48, 96, 121] },
    { id: "minus", label: "-", bubble: "-", row: 0, uStart: 11, uWidth: 1, vkCodes: [189, 109, 122] },
    { id: "equal", label: "=", bubble: "=", row: 0, uStart: 12, uWidth: 1, vkCodes: [187, 107, 123] },
    { id: "bs", label: "\u232B", bubble: "\u232B", row: 0, uStart: 13, uWidth: 2, accent: "mod", vkCodes: [8, 46] },
    // Row 1: Tab + Q..P + [ ] \ (15U total; W orange gamer accent)
    { id: "tab", label: "\u21B9", bubble: "Tab", row: 1, uStart: 0, uWidth: 1.5, accent: "mod", vkCodes: [9] },
    { id: "q", label: "Q", bubble: "Q", row: 1, uStart: 1.5, uWidth: 1, vkCodes: [81] },
    { id: "w", label: "W", bubble: "W", row: 1, uStart: 2.5, uWidth: 1, accent: "orange", vkCodes: [87] },
    { id: "e", label: "E", bubble: "E", row: 1, uStart: 3.5, uWidth: 1, vkCodes: [69] },
    { id: "r", label: "R", bubble: "R", row: 1, uStart: 4.5, uWidth: 1, vkCodes: [82] },
    { id: "t", label: "T", bubble: "T", row: 1, uStart: 5.5, uWidth: 1, vkCodes: [84] },
    { id: "y", label: "Y", bubble: "Y", row: 1, uStart: 6.5, uWidth: 1, vkCodes: [89] },
    { id: "u", label: "U", bubble: "U", row: 1, uStart: 7.5, uWidth: 1, vkCodes: [85] },
    { id: "i", label: "I", bubble: "I", row: 1, uStart: 8.5, uWidth: 1, vkCodes: [73] },
    { id: "o", label: "O", bubble: "O", row: 1, uStart: 9.5, uWidth: 1, vkCodes: [79] },
    { id: "p", label: "P", bubble: "P", row: 1, uStart: 10.5, uWidth: 1, vkCodes: [80] },
    { id: "lb", label: "[", bubble: "[", row: 1, uStart: 11.5, uWidth: 1, vkCodes: [219] },
    { id: "rb", label: "]", bubble: "]", row: 1, uStart: 12.5, uWidth: 1, vkCodes: [221] },
    { id: "bslash", label: "\\", bubble: "\\", row: 1, uStart: 13.5, uWidth: 1.5, accent: "mod", vkCodes: [220, 45, 36] },
    // Row 2: Caps + A..L + ; ' + Enter (15U total; A/S/D orange accents)
    { id: "caps", label: "\u21EA", bubble: "Caps", row: 2, uStart: 0, uWidth: 1.75, accent: "mod", vkCodes: [20] },
    { id: "a", label: "A", bubble: "A", row: 2, uStart: 1.75, uWidth: 1, accent: "orange", vkCodes: [65] },
    { id: "s", label: "S", bubble: "S", row: 2, uStart: 2.75, uWidth: 1, accent: "orange", vkCodes: [83] },
    { id: "d", label: "D", bubble: "D", row: 2, uStart: 3.75, uWidth: 1, accent: "orange", vkCodes: [68] },
    { id: "f", label: "F", bubble: "F", row: 2, uStart: 4.75, uWidth: 1, vkCodes: [70] },
    { id: "g", label: "G", bubble: "G", row: 2, uStart: 5.75, uWidth: 1, vkCodes: [71] },
    { id: "h", label: "H", bubble: "H", row: 2, uStart: 6.75, uWidth: 1, vkCodes: [72] },
    { id: "j", label: "J", bubble: "J", row: 2, uStart: 7.75, uWidth: 1, vkCodes: [74] },
    { id: "k", label: "K", bubble: "K", row: 2, uStart: 8.75, uWidth: 1, vkCodes: [75] },
    { id: "l", label: "L", bubble: "L", row: 2, uStart: 9.75, uWidth: 1, vkCodes: [76] },
    { id: "semi", label: ";", bubble: ";", row: 2, uStart: 10.75, uWidth: 1, vkCodes: [186] },
    { id: "quote", label: "'", bubble: "'", row: 2, uStart: 11.75, uWidth: 1, vkCodes: [222] },
    { id: "enter", label: "\u21B5", bubble: "\u21B5", row: 2, uStart: 12.75, uWidth: 2.25, accent: "orange", vkCodes: [13, VK_NUMPAD_ENTER] },
    // Row 3: LShift + Z..M + , . / + RShift (15U total)
    { id: "lshift", label: "\u21E7", bubble: "\u21E7", row: 3, uStart: 0, uWidth: 2.25, accent: "mod", vkCodes: [160, 16] },
    { id: "z", label: "Z", bubble: "Z", row: 3, uStart: 2.25, uWidth: 1, vkCodes: [90] },
    { id: "x", label: "X", bubble: "X", row: 3, uStart: 3.25, uWidth: 1, vkCodes: [88] },
    { id: "c", label: "C", bubble: "C", row: 3, uStart: 4.25, uWidth: 1, vkCodes: [67] },
    { id: "v", label: "V", bubble: "V", row: 3, uStart: 5.25, uWidth: 1, vkCodes: [86] },
    { id: "b", label: "B", bubble: "B", row: 3, uStart: 6.25, uWidth: 1, vkCodes: [66] },
    { id: "n", label: "N", bubble: "N", row: 3, uStart: 7.25, uWidth: 1, vkCodes: [78] },
    { id: "m", label: "M", bubble: "M", row: 3, uStart: 8.25, uWidth: 1, vkCodes: [77] },
    { id: "comma", label: ",", bubble: ",", row: 3, uStart: 9.25, uWidth: 1, vkCodes: [188] },
    { id: "dot", label: ".", bubble: ".", row: 3, uStart: 10.25, uWidth: 1, vkCodes: [190, 110] },
    { id: "slash", label: "/", bubble: "/", row: 3, uStart: 11.25, uWidth: 1, vkCodes: [191, 111] },
    { id: "rshift", label: "\u21E7", bubble: "\u21E7", row: 3, uStart: 12.25, uWidth: 2.75, accent: "mod", vkCodes: [161] },
    // Row 4: space-row modifiers (per platform) + Left Down Up Right (rotates 180° to top row closest to cat!) (15U total)
    ...IS_MAC ? SPACE_ROW_65_MAC : SPACE_ROW_65_WIN,
    { id: "left", label: "\u2190", bubble: "\u2190", row: 4, uStart: 11, uWidth: 1, accent: "mod", vkCodes: [37, 35] },
    { id: "down", label: "\u2193", bubble: "\u2193", row: 4, uStart: 12, uWidth: 1, accent: "mod", vkCodes: [40, 34] },
    { id: "up", label: "\u2191", bubble: "\u2191", row: 4, uStart: 13, uWidth: 1, accent: "mod", vkCodes: [38, 33] },
    { id: "right", label: "\u2192", bubble: "\u2192", row: 4, uStart: 14, uWidth: 1, accent: "mod", vkCodes: [39] }
  ];
  var NAV_X = 15.35;
  var NUM_X = 18.7;
  var SPACE_ROW_108_WIN = [
    { id: "lctrl", label: "Ctrl", bubble: "Ctrl", row: 5, rowY: 5.25, uStart: 0, uWidth: 1.25, accent: "mod", vkCodes: [162, 17] },
    { id: "lwin", label: "Win", bubble: "Win", row: 5, rowY: 5.25, uStart: 1.25, uWidth: 1.25, accent: "mod", vkCodes: [91] },
    { id: "lalt", label: "Alt", bubble: "Alt", row: 5, rowY: 5.25, uStart: 2.5, uWidth: 1.25, accent: "mod", vkCodes: [164, 18] },
    { id: "space", label: "\u2423", bubble: "\u2423", row: 5, rowY: 5.25, uStart: 3.75, uWidth: 6.25, vkCodes: [32] },
    { id: "ralt", label: "Alt", bubble: "Alt", row: 5, rowY: 5.25, uStart: 10, uWidth: 1.25, accent: "mod", vkCodes: [165] },
    { id: "rwin", label: "Win", bubble: "Win", row: 5, rowY: 5.25, uStart: 11.25, uWidth: 1.25, accent: "mod", vkCodes: [92] },
    { id: "menu", label: "\u25A4", bubble: "Menu", row: 5, rowY: 5.25, uStart: 12.5, uWidth: 1.25, accent: "mod", vkCodes: [93] },
    { id: "rctrl", label: "Ctrl", bubble: "Ctrl", row: 5, rowY: 5.25, uStart: 13.75, uWidth: 1.25, accent: "mod", vkCodes: [163] }
  ];
  var SPACE_ROW_108_MAC = [
    { id: "lctrl", label: "\u2303", bubble: "\u2303", row: 5, rowY: 5.25, uStart: 0, uWidth: 1.25, accent: "mod", vkCodes: [162, 17] },
    { id: "lalt", label: "\u2325", bubble: "\u2325", row: 5, rowY: 5.25, uStart: 1.25, uWidth: 1.25, accent: "mod", vkCodes: [164, 18] },
    { id: "lwin", label: "\u2318", bubble: "\u2318", row: 5, rowY: 5.25, uStart: 2.5, uWidth: 1.25, accent: "mod", vkCodes: [91] },
    { id: "space", label: "\u2423", bubble: "\u2423", row: 5, rowY: 5.25, uStart: 3.75, uWidth: 6.25, vkCodes: [32] },
    { id: "rwin", label: "\u2318", bubble: "\u2318", row: 5, rowY: 5.25, uStart: 10, uWidth: 1.25, accent: "mod", vkCodes: [92] },
    { id: "ralt", label: "\u2325", bubble: "\u2325", row: 5, rowY: 5.25, uStart: 11.25, uWidth: 1.25, accent: "mod", vkCodes: [165] },
    { id: "menu", label: "\u25A4", bubble: "Menu", row: 5, rowY: 5.25, uStart: 12.5, uWidth: 1.25, accent: "mod", vkCodes: [93] },
    { id: "rctrl", label: "\u2303", bubble: "\u2303", row: 5, rowY: 5.25, uStart: 13.75, uWidth: 1.25, accent: "mod", vkCodes: [163] }
  ];
  var KEYBOARD_KEYS_108 = [
    // Row 0 (rowY=0): Esc + F1..F12 + Prt/Scr/Pau + 4 signature 108-key media/utility keys above Numpad (20 keys)
    { id: "esc", label: "Esc", bubble: "Esc", row: 0, rowY: 0, uStart: 0, uWidth: 1, accent: "mod", vkCodes: [27] },
    { id: "f1", label: "F1", bubble: "F1", row: 0, rowY: 0, uStart: 2, uWidth: 1, vkCodes: [112] },
    { id: "f2", label: "F2", bubble: "F2", row: 0, rowY: 0, uStart: 3, uWidth: 1, vkCodes: [113] },
    { id: "f3", label: "F3", bubble: "F3", row: 0, rowY: 0, uStart: 4, uWidth: 1, vkCodes: [114] },
    { id: "f4", label: "F4", bubble: "F4", row: 0, rowY: 0, uStart: 5, uWidth: 1, vkCodes: [115] },
    { id: "f5", label: "F5", bubble: "F5", row: 0, rowY: 0, uStart: 6.5, uWidth: 1, accent: "mod", vkCodes: [116] },
    { id: "f6", label: "F6", bubble: "F6", row: 0, rowY: 0, uStart: 7.5, uWidth: 1, accent: "mod", vkCodes: [117] },
    { id: "f7", label: "F7", bubble: "F7", row: 0, rowY: 0, uStart: 8.5, uWidth: 1, accent: "mod", vkCodes: [118] },
    { id: "f8", label: "F8", bubble: "F8", row: 0, rowY: 0, uStart: 9.5, uWidth: 1, accent: "mod", vkCodes: [119] },
    { id: "f9", label: "F9", bubble: "F9", row: 0, rowY: 0, uStart: 11, uWidth: 1, vkCodes: [120] },
    { id: "f10", label: "F10", bubble: "F10", row: 0, rowY: 0, uStart: 12, uWidth: 1, vkCodes: [121] },
    { id: "f11", label: "F11", bubble: "F11", row: 0, rowY: 0, uStart: 13, uWidth: 1, vkCodes: [122] },
    { id: "f12", label: "F12", bubble: "F12", row: 0, rowY: 0, uStart: 14, uWidth: 1, vkCodes: [123] },
    { id: "prt", label: "Prt", bubble: "PrtSc", row: 0, rowY: 0, uStart: NAV_X, uWidth: 1, accent: "mod", vkCodes: [44] },
    { id: "scr", label: "Scr", bubble: "ScrLk", row: 0, rowY: 0, uStart: NAV_X + 1, uWidth: 1, accent: "mod", vkCodes: [145] },
    { id: "pau", label: "Pau", bubble: "Pause", row: 0, rowY: 0, uStart: NAV_X + 2, uWidth: 1, accent: "mod", vkCodes: [19] },
    { id: "m_mute", label: "M1", bubble: "Mute", row: 0, rowY: 0, uStart: NUM_X, uWidth: 1, accent: "mod", vkCodes: [173] },
    { id: "m_vdown", label: "M2", bubble: "Vol-", row: 0, rowY: 0, uStart: NUM_X + 1, uWidth: 1, accent: "mod", vkCodes: [174] },
    { id: "m_vup", label: "M3", bubble: "Vol+", row: 0, rowY: 0, uStart: NUM_X + 2, uWidth: 1, accent: "mod", vkCodes: [175] },
    { id: "m_calc", label: "M4", bubble: "Calc", row: 0, rowY: 0, uStart: NUM_X + 3, uWidth: 1, accent: "mod", vkCodes: [183, 179] },
    // Row 1 (rowY=1.25): ` 1..0 - = Backspace | Ins Hom PgU | Num / * - (21 keys)
    { id: "grave", label: "`", bubble: "`", row: 1, rowY: 1.25, uStart: 0, uWidth: 1, vkCodes: [192] },
    { id: "1", label: "1", bubble: "1", row: 1, rowY: 1.25, uStart: 1, uWidth: 1, vkCodes: [49] },
    { id: "2", label: "2", bubble: "2", row: 1, rowY: 1.25, uStart: 2, uWidth: 1, vkCodes: [50] },
    { id: "3", label: "3", bubble: "3", row: 1, rowY: 1.25, uStart: 3, uWidth: 1, vkCodes: [51] },
    { id: "4", label: "4", bubble: "4", row: 1, rowY: 1.25, uStart: 4, uWidth: 1, vkCodes: [52] },
    { id: "5", label: "5", bubble: "5", row: 1, rowY: 1.25, uStart: 5, uWidth: 1, vkCodes: [53] },
    { id: "6", label: "6", bubble: "6", row: 1, rowY: 1.25, uStart: 6, uWidth: 1, vkCodes: [54] },
    { id: "7", label: "7", bubble: "7", row: 1, rowY: 1.25, uStart: 7, uWidth: 1, vkCodes: [55] },
    { id: "8", label: "8", bubble: "8", row: 1, rowY: 1.25, uStart: 8, uWidth: 1, vkCodes: [56] },
    { id: "9", label: "9", bubble: "9", row: 1, rowY: 1.25, uStart: 9, uWidth: 1, vkCodes: [57] },
    { id: "0", label: "0", bubble: "0", row: 1, rowY: 1.25, uStart: 10, uWidth: 1, vkCodes: [48] },
    { id: "minus", label: "-", bubble: "-", row: 1, rowY: 1.25, uStart: 11, uWidth: 1, vkCodes: [189] },
    { id: "equal", label: "=", bubble: "=", row: 1, rowY: 1.25, uStart: 12, uWidth: 1, vkCodes: [187] },
    { id: "bs", label: "\u232B", bubble: "\u232B", row: 1, rowY: 1.25, uStart: 13, uWidth: 2, accent: "mod", vkCodes: [8] },
    { id: "ins", label: "Ins", bubble: "Ins", row: 1, rowY: 1.25, uStart: NAV_X, uWidth: 1, accent: "mod", vkCodes: [45] },
    { id: "home", label: "Hm", bubble: "Home", row: 1, rowY: 1.25, uStart: NAV_X + 1, uWidth: 1, accent: "mod", vkCodes: [36] },
    { id: "pgup", label: "PU", bubble: "PgUp", row: 1, rowY: 1.25, uStart: NAV_X + 2, uWidth: 1, accent: "mod", vkCodes: [33] },
    { id: "numlk", label: "Num", bubble: "Num", row: 1, rowY: 1.25, uStart: NUM_X, uWidth: 1, accent: "mod", vkCodes: [144] },
    { id: "np_div", label: "/", bubble: "Num/", row: 1, rowY: 1.25, uStart: NUM_X + 1, uWidth: 1, accent: "mod", vkCodes: [111] },
    { id: "np_mul", label: "*", bubble: "Num*", row: 1, rowY: 1.25, uStart: NUM_X + 2, uWidth: 1, accent: "mod", vkCodes: [106] },
    { id: "np_sub", label: "-", bubble: "Num-", row: 1, rowY: 1.25, uStart: NUM_X + 3, uWidth: 1, accent: "mod", vkCodes: [109] },
    // Row 2 (rowY=2.25): Tab Q..P [ ] \ | Del End PgD | 7 8 9 +(2U tall) (21 keys)
    { id: "tab", label: "\u21B9", bubble: "Tab", row: 2, rowY: 2.25, uStart: 0, uWidth: 1.5, accent: "mod", vkCodes: [9] },
    { id: "q", label: "Q", bubble: "Q", row: 2, rowY: 2.25, uStart: 1.5, uWidth: 1, vkCodes: [81] },
    { id: "w", label: "W", bubble: "W", row: 2, rowY: 2.25, uStart: 2.5, uWidth: 1, accent: "orange", vkCodes: [87] },
    { id: "e", label: "E", bubble: "E", row: 2, rowY: 2.25, uStart: 3.5, uWidth: 1, vkCodes: [69] },
    { id: "r", label: "R", bubble: "R", row: 2, rowY: 2.25, uStart: 4.5, uWidth: 1, vkCodes: [82] },
    { id: "t", label: "T", bubble: "T", row: 2, rowY: 2.25, uStart: 5.5, uWidth: 1, vkCodes: [84] },
    { id: "y", label: "Y", bubble: "Y", row: 2, rowY: 2.25, uStart: 6.5, uWidth: 1, vkCodes: [89] },
    { id: "u", label: "U", bubble: "U", row: 2, rowY: 2.25, uStart: 7.5, uWidth: 1, vkCodes: [85] },
    { id: "i", label: "I", bubble: "I", row: 2, rowY: 2.25, uStart: 8.5, uWidth: 1, vkCodes: [73] },
    { id: "o", label: "O", bubble: "O", row: 2, rowY: 2.25, uStart: 9.5, uWidth: 1, vkCodes: [79] },
    { id: "p", label: "P", bubble: "P", row: 2, rowY: 2.25, uStart: 10.5, uWidth: 1, vkCodes: [80] },
    { id: "lb", label: "[", bubble: "[", row: 2, rowY: 2.25, uStart: 11.5, uWidth: 1, vkCodes: [219] },
    { id: "rb", label: "]", bubble: "]", row: 2, rowY: 2.25, uStart: 12.5, uWidth: 1, vkCodes: [221] },
    { id: "bslash", label: "\\", bubble: "\\", row: 2, rowY: 2.25, uStart: 13.5, uWidth: 1.5, accent: "mod", vkCodes: [220] },
    { id: "del", label: "Del", bubble: "Del", row: 2, rowY: 2.25, uStart: NAV_X, uWidth: 1, accent: "mod", vkCodes: [46] },
    { id: "end", label: "End", bubble: "End", row: 2, rowY: 2.25, uStart: NAV_X + 1, uWidth: 1, accent: "mod", vkCodes: [35] },
    { id: "pgdn", label: "PD", bubble: "PgDn", row: 2, rowY: 2.25, uStart: NAV_X + 2, uWidth: 1, accent: "mod", vkCodes: [34] },
    { id: "np_7", label: "7", bubble: "Num7", row: 2, rowY: 2.25, uStart: NUM_X, uWidth: 1, vkCodes: [103] },
    { id: "np_8", label: "8", bubble: "Num8", row: 2, rowY: 2.25, uStart: NUM_X + 1, uWidth: 1, vkCodes: [104] },
    { id: "np_9", label: "9", bubble: "Num9", row: 2, rowY: 2.25, uStart: NUM_X + 2, uWidth: 1, vkCodes: [105] },
    { id: "np_add", label: "+", bubble: "Num+", row: 2, rowY: 2.25, rowSpan: 2, uStart: NUM_X + 3, uWidth: 1, accent: "mod", vkCodes: [107] },
    // Row 3 (rowY=3.25): Caps A..L ; ' Enter | (nav gap) | 4 5 6 (16 keys)
    { id: "caps", label: "\u21EA", bubble: "Caps", row: 3, rowY: 3.25, uStart: 0, uWidth: 1.75, accent: "mod", vkCodes: [20] },
    { id: "a", label: "A", bubble: "A", row: 3, rowY: 3.25, uStart: 1.75, uWidth: 1, accent: "orange", vkCodes: [65] },
    { id: "s", label: "S", bubble: "S", row: 3, rowY: 3.25, uStart: 2.75, uWidth: 1, accent: "orange", vkCodes: [83] },
    { id: "d", label: "D", bubble: "D", row: 3, rowY: 3.25, uStart: 3.75, uWidth: 1, accent: "orange", vkCodes: [68] },
    { id: "f", label: "F", bubble: "F", row: 3, rowY: 3.25, uStart: 4.75, uWidth: 1, vkCodes: [70] },
    { id: "g", label: "G", bubble: "G", row: 3, rowY: 3.25, uStart: 5.75, uWidth: 1, vkCodes: [71] },
    { id: "h", label: "H", bubble: "H", row: 3, rowY: 3.25, uStart: 6.75, uWidth: 1, vkCodes: [72] },
    { id: "j", label: "J", bubble: "J", row: 3, rowY: 3.25, uStart: 7.75, uWidth: 1, vkCodes: [74] },
    { id: "k", label: "K", bubble: "K", row: 3, rowY: 3.25, uStart: 8.75, uWidth: 1, vkCodes: [75] },
    { id: "l", label: "L", bubble: "L", row: 3, rowY: 3.25, uStart: 9.75, uWidth: 1, vkCodes: [76] },
    { id: "semi", label: ";", bubble: ";", row: 3, rowY: 3.25, uStart: 10.75, uWidth: 1, vkCodes: [186] },
    { id: "quote", label: "'", bubble: "'", row: 3, rowY: 3.25, uStart: 11.75, uWidth: 1, vkCodes: [222] },
    { id: "enter", label: "\u21B5", bubble: "\u21B5", row: 3, rowY: 3.25, uStart: 12.75, uWidth: 2.25, accent: "orange", vkCodes: [13] },
    { id: "np_4", label: "4", bubble: "Num4", row: 3, rowY: 3.25, uStart: NUM_X, uWidth: 1, vkCodes: [100] },
    { id: "np_5", label: "5", bubble: "Num5", row: 3, rowY: 3.25, uStart: NUM_X + 1, uWidth: 1, vkCodes: [101] },
    { id: "np_6", label: "6", bubble: "Num6", row: 3, rowY: 3.25, uStart: NUM_X + 2, uWidth: 1, vkCodes: [102] },
    // Row 4 (rowY=4.25): LShift Z..M , . / RShift(orange) | Up | 1 2 3 NumEnter(2U tall, orange!) (17 keys)
    { id: "lshift", label: "\u21E7", bubble: "\u21E7", row: 4, rowY: 4.25, uStart: 0, uWidth: 2.25, accent: "mod", vkCodes: [160, 16] },
    { id: "z", label: "Z", bubble: "Z", row: 4, rowY: 4.25, uStart: 2.25, uWidth: 1, vkCodes: [90] },
    { id: "x", label: "X", bubble: "X", row: 4, rowY: 4.25, uStart: 3.25, uWidth: 1, vkCodes: [88] },
    { id: "c", label: "C", bubble: "C", row: 4, rowY: 4.25, uStart: 4.25, uWidth: 1, vkCodes: [67] },
    { id: "v", label: "V", bubble: "V", row: 4, rowY: 4.25, uStart: 5.25, uWidth: 1, vkCodes: [86] },
    { id: "b", label: "B", bubble: "B", row: 4, rowY: 4.25, uStart: 6.25, uWidth: 1, vkCodes: [66] },
    { id: "n", label: "N", bubble: "N", row: 4, rowY: 4.25, uStart: 7.25, uWidth: 1, vkCodes: [78] },
    { id: "m", label: "M", bubble: "M", row: 4, rowY: 4.25, uStart: 8.25, uWidth: 1, vkCodes: [77] },
    { id: "comma", label: ",", bubble: ",", row: 4, rowY: 4.25, uStart: 9.25, uWidth: 1, vkCodes: [188] },
    { id: "dot", label: ".", bubble: ".", row: 4, rowY: 4.25, uStart: 10.25, uWidth: 1, vkCodes: [190] },
    { id: "slash", label: "/", bubble: "/", row: 4, rowY: 4.25, uStart: 11.25, uWidth: 1, vkCodes: [191] },
    { id: "rshift", label: "\u21E7", bubble: "\u21E7", row: 4, rowY: 4.25, uStart: 12.25, uWidth: 2.75, accent: "mod", vkCodes: [161] },
    { id: "up", label: "\u2191", bubble: "\u2191", row: 4, rowY: 4.25, uStart: NAV_X + 1, uWidth: 1, accent: "mod", vkCodes: [38] },
    { id: "np_1", label: "1", bubble: "Num1", row: 4, rowY: 4.25, uStart: NUM_X, uWidth: 1, vkCodes: [97] },
    { id: "np_2", label: "2", bubble: "Num2", row: 4, rowY: 4.25, uStart: NUM_X + 1, uWidth: 1, vkCodes: [98] },
    { id: "np_3", label: "3", bubble: "Num3", row: 4, rowY: 4.25, uStart: NUM_X + 2, uWidth: 1, vkCodes: [99] },
    { id: "np_ent", label: "\u21B5", bubble: "Num\u21B5", row: 4, rowY: 4.25, rowSpan: 2, uStart: NUM_X + 3, uWidth: 1, accent: "mod", vkCodes: [VK_NUMPAD_ENTER] },
    // Row 5 (rowY=5.25): space-row modifiers (per platform) | Left Down Right | 0(2U) . (13 keys)
    ...IS_MAC ? SPACE_ROW_108_MAC : SPACE_ROW_108_WIN,
    { id: "left", label: "\u2190", bubble: "\u2190", row: 5, rowY: 5.25, uStart: NAV_X, uWidth: 1, accent: "mod", vkCodes: [37] },
    { id: "down", label: "\u2193", bubble: "\u2193", row: 5, rowY: 5.25, uStart: NAV_X + 1, uWidth: 1, accent: "mod", vkCodes: [40] },
    { id: "right", label: "\u2192", bubble: "\u2192", row: 5, rowY: 5.25, uStart: NAV_X + 2, uWidth: 1, accent: "mod", vkCodes: [39] },
    { id: "np_0", label: "0", bubble: "Num0", row: 5, rowY: 5.25, uStart: NUM_X, uWidth: 2, vkCodes: [96] },
    { id: "np_dot", label: ".", bubble: "Num.", row: 5, rowY: 5.25, uStart: NUM_X + 2, uWidth: 1, vkCodes: [110] }
  ];
  var NUM98_X = 15.5;
  var SPACE_ROW_98_WIN = [
    { id: "lctrl", label: "Ctrl", bubble: "Ctrl", row: 5, rowY: 5.25, uStart: 0, uWidth: 1.25, accent: "mod", vkCodes: [162, 17] },
    { id: "lwin", label: "Win", bubble: "Win", row: 5, rowY: 5.25, uStart: 1.25, uWidth: 1.25, accent: "mod", vkCodes: [91] },
    { id: "lalt", label: "Alt", bubble: "Alt", row: 5, rowY: 5.25, uStart: 2.5, uWidth: 1.25, accent: "mod", vkCodes: [164, 18] },
    { id: "space", label: "\u2423", bubble: "\u2423", row: 5, rowY: 5.25, uStart: 3.75, uWidth: 6.25, vkCodes: [32] },
    { id: "ralt", label: "Alt", bubble: "Alt", row: 5, rowY: 5.25, uStart: 10, uWidth: 1, accent: "mod", vkCodes: [165] },
    { id: "fn", label: "Fn", bubble: "Fn", row: 5, rowY: 5.25, uStart: 11, uWidth: 1, accent: "mod", vkCodes: [92, 93] },
    { id: "rctrl", label: "Ctrl", bubble: "Ctrl", row: 5, rowY: 5.25, uStart: 12, uWidth: 1, accent: "mod", vkCodes: [163] }
  ];
  var SPACE_ROW_98_MAC = [
    { id: "lctrl", label: "\u2303", bubble: "\u2303", row: 5, rowY: 5.25, uStart: 0, uWidth: 1.25, accent: "mod", vkCodes: [162, 17] },
    { id: "lalt", label: "\u2325", bubble: "\u2325", row: 5, rowY: 5.25, uStart: 1.25, uWidth: 1.25, accent: "mod", vkCodes: [164, 18] },
    { id: "lwin", label: "\u2318", bubble: "\u2318", row: 5, rowY: 5.25, uStart: 2.5, uWidth: 1.25, accent: "mod", vkCodes: [91] },
    { id: "space", label: "\u2423", bubble: "\u2423", row: 5, rowY: 5.25, uStart: 3.75, uWidth: 6.25, vkCodes: [32] },
    { id: "rwin", label: "\u2318", bubble: "\u2318", row: 5, rowY: 5.25, uStart: 10, uWidth: 1, accent: "mod", vkCodes: [92, 93] },
    { id: "ralt", label: "\u2325", bubble: "\u2325", row: 5, rowY: 5.25, uStart: 11, uWidth: 1, accent: "mod", vkCodes: [165] },
    { id: "rctrl", label: "\u2303", bubble: "\u2303", row: 5, rowY: 5.25, uStart: 12, uWidth: 1, accent: "mod", vkCodes: [163] }
  ];
  var KEYBOARD_KEYS_98 = [
    // Row 0 (rowY=0): Esc + F1..F12 + Ins Del PgUp PgDn above Numpad (17 keys)
    { id: "esc", label: "Esc", bubble: "Esc", row: 0, rowY: 0, uStart: 0, uWidth: 1, accent: "mod", vkCodes: [27] },
    { id: "f1", label: "F1", bubble: "F1", row: 0, rowY: 0, uStart: 2, uWidth: 1, vkCodes: [112] },
    { id: "f2", label: "F2", bubble: "F2", row: 0, rowY: 0, uStart: 3, uWidth: 1, vkCodes: [113] },
    { id: "f3", label: "F3", bubble: "F3", row: 0, rowY: 0, uStart: 4, uWidth: 1, vkCodes: [114] },
    { id: "f4", label: "F4", bubble: "F4", row: 0, rowY: 0, uStart: 5, uWidth: 1, vkCodes: [115] },
    { id: "f5", label: "F5", bubble: "F5", row: 0, rowY: 0, uStart: 6.5, uWidth: 1, accent: "mod", vkCodes: [116] },
    { id: "f6", label: "F6", bubble: "F6", row: 0, rowY: 0, uStart: 7.5, uWidth: 1, accent: "mod", vkCodes: [117] },
    { id: "f7", label: "F7", bubble: "F7", row: 0, rowY: 0, uStart: 8.5, uWidth: 1, accent: "mod", vkCodes: [118] },
    { id: "f8", label: "F8", bubble: "F8", row: 0, rowY: 0, uStart: 9.5, uWidth: 1, accent: "mod", vkCodes: [119] },
    { id: "f9", label: "F9", bubble: "F9", row: 0, rowY: 0, uStart: 11, uWidth: 1, vkCodes: [120] },
    { id: "f10", label: "F10", bubble: "F10", row: 0, rowY: 0, uStart: 12, uWidth: 1, vkCodes: [121] },
    { id: "f11", label: "F11", bubble: "F11", row: 0, rowY: 0, uStart: 13, uWidth: 1, vkCodes: [122] },
    { id: "f12", label: "F12", bubble: "F12", row: 0, rowY: 0, uStart: 14, uWidth: 1, vkCodes: [123] },
    { id: "ins", label: "Ins", bubble: "Ins", row: 0, rowY: 0, uStart: NUM98_X, uWidth: 1, accent: "mod", vkCodes: [45] },
    { id: "del", label: "Del", bubble: "Del", row: 0, rowY: 0, uStart: NUM98_X + 1, uWidth: 1, accent: "mod", vkCodes: [46] },
    { id: "pgup", label: "PU", bubble: "PgUp", row: 0, rowY: 0, uStart: NUM98_X + 2, uWidth: 1, accent: "mod", vkCodes: [33] },
    { id: "pgdn", label: "PD", bubble: "PgDn", row: 0, rowY: 0, uStart: NUM98_X + 3, uWidth: 1, accent: "mod", vkCodes: [34] },
    // Row 1 (rowY=1.25): ` 1..0 - = Backspace | Num / * - (18 keys)
    { id: "grave", label: "`", bubble: "`", row: 1, rowY: 1.25, uStart: 0, uWidth: 1, vkCodes: [192] },
    { id: "1", label: "1", bubble: "1", row: 1, rowY: 1.25, uStart: 1, uWidth: 1, vkCodes: [49] },
    { id: "2", label: "2", bubble: "2", row: 1, rowY: 1.25, uStart: 2, uWidth: 1, vkCodes: [50] },
    { id: "3", label: "3", bubble: "3", row: 1, rowY: 1.25, uStart: 3, uWidth: 1, vkCodes: [51] },
    { id: "4", label: "4", bubble: "4", row: 1, rowY: 1.25, uStart: 4, uWidth: 1, vkCodes: [52] },
    { id: "5", label: "5", bubble: "5", row: 1, rowY: 1.25, uStart: 5, uWidth: 1, vkCodes: [53] },
    { id: "6", label: "6", bubble: "6", row: 1, rowY: 1.25, uStart: 6, uWidth: 1, vkCodes: [54] },
    { id: "7", label: "7", bubble: "7", row: 1, rowY: 1.25, uStart: 7, uWidth: 1, vkCodes: [55] },
    { id: "8", label: "8", bubble: "8", row: 1, rowY: 1.25, uStart: 8, uWidth: 1, vkCodes: [56] },
    { id: "9", label: "9", bubble: "9", row: 1, rowY: 1.25, uStart: 9, uWidth: 1, vkCodes: [57] },
    { id: "0", label: "0", bubble: "0", row: 1, rowY: 1.25, uStart: 10, uWidth: 1, vkCodes: [48] },
    { id: "minus", label: "-", bubble: "-", row: 1, rowY: 1.25, uStart: 11, uWidth: 1, vkCodes: [189] },
    { id: "equal", label: "=", bubble: "=", row: 1, rowY: 1.25, uStart: 12, uWidth: 1, vkCodes: [187] },
    { id: "bs", label: "\u232B", bubble: "\u232B", row: 1, rowY: 1.25, uStart: 13, uWidth: 2, accent: "mod", vkCodes: [8] },
    { id: "numlk", label: "Num", bubble: "Num", row: 1, rowY: 1.25, uStart: NUM98_X, uWidth: 1, accent: "mod", vkCodes: [144] },
    { id: "np_div", label: "/", bubble: "Num/", row: 1, rowY: 1.25, uStart: NUM98_X + 1, uWidth: 1, accent: "mod", vkCodes: [111] },
    { id: "np_mul", label: "*", bubble: "Num*", row: 1, rowY: 1.25, uStart: NUM98_X + 2, uWidth: 1, accent: "mod", vkCodes: [106] },
    { id: "np_sub", label: "-", bubble: "Num-", row: 1, rowY: 1.25, uStart: NUM98_X + 3, uWidth: 1, accent: "mod", vkCodes: [109] },
    // Row 2 (rowY=2.25): Tab Q..P [ ] \ | 7 8 9 +(2U tall) (18 keys)
    { id: "tab", label: "\u21B9", bubble: "Tab", row: 2, rowY: 2.25, uStart: 0, uWidth: 1.5, accent: "mod", vkCodes: [9] },
    { id: "q", label: "Q", bubble: "Q", row: 2, rowY: 2.25, uStart: 1.5, uWidth: 1, vkCodes: [81] },
    { id: "w", label: "W", bubble: "W", row: 2, rowY: 2.25, uStart: 2.5, uWidth: 1, accent: "orange", vkCodes: [87] },
    { id: "e", label: "E", bubble: "E", row: 2, rowY: 2.25, uStart: 3.5, uWidth: 1, vkCodes: [69] },
    { id: "r", label: "R", bubble: "R", row: 2, rowY: 2.25, uStart: 4.5, uWidth: 1, vkCodes: [82] },
    { id: "t", label: "T", bubble: "T", row: 2, rowY: 2.25, uStart: 5.5, uWidth: 1, vkCodes: [84] },
    { id: "y", label: "Y", bubble: "Y", row: 2, rowY: 2.25, uStart: 6.5, uWidth: 1, vkCodes: [89] },
    { id: "u", label: "U", bubble: "U", row: 2, rowY: 2.25, uStart: 7.5, uWidth: 1, vkCodes: [85] },
    { id: "i", label: "I", bubble: "I", row: 2, rowY: 2.25, uStart: 8.5, uWidth: 1, vkCodes: [73] },
    { id: "o", label: "O", bubble: "O", row: 2, rowY: 2.25, uStart: 9.5, uWidth: 1, vkCodes: [79] },
    { id: "p", label: "P", bubble: "P", row: 2, rowY: 2.25, uStart: 10.5, uWidth: 1, vkCodes: [80] },
    { id: "lb", label: "[", bubble: "[", row: 2, rowY: 2.25, uStart: 11.5, uWidth: 1, vkCodes: [219] },
    { id: "rb", label: "]", bubble: "]", row: 2, rowY: 2.25, uStart: 12.5, uWidth: 1, vkCodes: [221] },
    { id: "bslash", label: "\\", bubble: "\\", row: 2, rowY: 2.25, uStart: 13.5, uWidth: 1.5, accent: "mod", vkCodes: [220] },
    { id: "np_7", label: "7", bubble: "Num7", row: 2, rowY: 2.25, uStart: NUM98_X, uWidth: 1, vkCodes: [103, 36] },
    { id: "np_8", label: "8", bubble: "Num8", row: 2, rowY: 2.25, uStart: NUM98_X + 1, uWidth: 1, vkCodes: [104] },
    { id: "np_9", label: "9", bubble: "Num9", row: 2, rowY: 2.25, uStart: NUM98_X + 2, uWidth: 1, vkCodes: [105] },
    { id: "np_add", label: "+", bubble: "Num+", row: 2, rowY: 2.25, rowSpan: 2, uStart: NUM98_X + 3, uWidth: 1, accent: "mod", vkCodes: [107] },
    // Row 3 (rowY=3.25): Caps A..L ; ' Enter | 4 5 6 (16 keys)
    { id: "caps", label: "\u21EA", bubble: "Caps", row: 3, rowY: 3.25, uStart: 0, uWidth: 1.75, accent: "mod", vkCodes: [20] },
    { id: "a", label: "A", bubble: "A", row: 3, rowY: 3.25, uStart: 1.75, uWidth: 1, accent: "orange", vkCodes: [65] },
    { id: "s", label: "S", bubble: "S", row: 3, rowY: 3.25, uStart: 2.75, uWidth: 1, accent: "orange", vkCodes: [83] },
    { id: "d", label: "D", bubble: "D", row: 3, rowY: 3.25, uStart: 3.75, uWidth: 1, accent: "orange", vkCodes: [68] },
    { id: "f", label: "F", bubble: "F", row: 3, rowY: 3.25, uStart: 4.75, uWidth: 1, vkCodes: [70] },
    { id: "g", label: "G", bubble: "G", row: 3, rowY: 3.25, uStart: 5.75, uWidth: 1, vkCodes: [71] },
    { id: "h", label: "H", bubble: "H", row: 3, rowY: 3.25, uStart: 6.75, uWidth: 1, vkCodes: [72] },
    { id: "j", label: "J", bubble: "J", row: 3, rowY: 3.25, uStart: 7.75, uWidth: 1, vkCodes: [74] },
    { id: "k", label: "K", bubble: "K", row: 3, rowY: 3.25, uStart: 8.75, uWidth: 1, vkCodes: [75] },
    { id: "l", label: "L", bubble: "L", row: 3, rowY: 3.25, uStart: 9.75, uWidth: 1, vkCodes: [76] },
    { id: "semi", label: ";", bubble: ";", row: 3, rowY: 3.25, uStart: 10.75, uWidth: 1, vkCodes: [186] },
    { id: "quote", label: "'", bubble: "'", row: 3, rowY: 3.25, uStart: 11.75, uWidth: 1, vkCodes: [222] },
    { id: "enter", label: "\u21B5", bubble: "\u21B5", row: 3, rowY: 3.25, uStart: 12.75, uWidth: 2.25, accent: "orange", vkCodes: [13] },
    { id: "np_4", label: "4", bubble: "Num4", row: 3, rowY: 3.25, uStart: NUM98_X, uWidth: 1, vkCodes: [100] },
    { id: "np_5", label: "5", bubble: "Num5", row: 3, rowY: 3.25, uStart: NUM98_X + 1, uWidth: 1, vkCodes: [101] },
    { id: "np_6", label: "6", bubble: "Num6", row: 3, rowY: 3.25, uStart: NUM98_X + 2, uWidth: 1, vkCodes: [102] },
    // Row 4 (rowY=4.25): LShift Z..M , . / RShift(1.75U orange) | Up | 1 2 3 NumEnter(2U tall, orange) (17 keys)
    { id: "lshift", label: "\u21E7", bubble: "\u21E7", row: 4, rowY: 4.25, uStart: 0, uWidth: 2.25, accent: "mod", vkCodes: [160, 16] },
    { id: "z", label: "Z", bubble: "Z", row: 4, rowY: 4.25, uStart: 2.25, uWidth: 1, vkCodes: [90] },
    { id: "x", label: "X", bubble: "X", row: 4, rowY: 4.25, uStart: 3.25, uWidth: 1, vkCodes: [88] },
    { id: "c", label: "C", bubble: "C", row: 4, rowY: 4.25, uStart: 4.25, uWidth: 1, vkCodes: [67] },
    { id: "v", label: "V", bubble: "V", row: 4, rowY: 4.25, uStart: 5.25, uWidth: 1, vkCodes: [86] },
    { id: "b", label: "B", bubble: "B", row: 4, rowY: 4.25, uStart: 6.25, uWidth: 1, vkCodes: [66] },
    { id: "n", label: "N", bubble: "N", row: 4, rowY: 4.25, uStart: 7.25, uWidth: 1, vkCodes: [78] },
    { id: "m", label: "M", bubble: "M", row: 4, rowY: 4.25, uStart: 8.25, uWidth: 1, vkCodes: [77] },
    { id: "comma", label: ",", bubble: ",", row: 4, rowY: 4.25, uStart: 9.25, uWidth: 1, vkCodes: [188] },
    { id: "dot", label: ".", bubble: ".", row: 4, rowY: 4.25, uStart: 10.25, uWidth: 1, vkCodes: [190] },
    { id: "slash", label: "/", bubble: "/", row: 4, rowY: 4.25, uStart: 11.25, uWidth: 1, vkCodes: [191] },
    { id: "rshift", label: "\u21E7", bubble: "\u21E7", row: 4, rowY: 4.25, uStart: 12.25, uWidth: 1.75, accent: "mod", vkCodes: [161] },
    { id: "up", label: "\u2191", bubble: "\u2191", row: 4, rowY: 4.25, uStart: 14.25, uWidth: 1, accent: "mod", vkCodes: [38] },
    { id: "np_1", label: "1", bubble: "Num1", row: 4, rowY: 4.25, uStart: NUM98_X, uWidth: 1, vkCodes: [97, 35] },
    { id: "np_2", label: "2", bubble: "Num2", row: 4, rowY: 4.25, uStart: NUM98_X + 1, uWidth: 1, vkCodes: [98] },
    { id: "np_3", label: "3", bubble: "Num3", row: 4, rowY: 4.25, uStart: NUM98_X + 2, uWidth: 1, vkCodes: [99] },
    { id: "np_ent", label: "\u21B5", bubble: "Num\u21B5", row: 4, rowY: 4.25, rowSpan: 2, uStart: NUM98_X + 3, uWidth: 1, accent: "mod", vkCodes: [VK_NUMPAD_ENTER] },
    // Row 5 (rowY=5.25): space-row modifiers (per platform) | Left Down Right | 0(1U) . (12 keys)
    ...IS_MAC ? SPACE_ROW_98_MAC : SPACE_ROW_98_WIN,
    { id: "left", label: "\u2190", bubble: "\u2190", row: 5, rowY: 5.25, uStart: 13.25, uWidth: 1, accent: "mod", vkCodes: [37] },
    { id: "down", label: "\u2193", bubble: "\u2193", row: 5, rowY: 5.25, uStart: 14.25, uWidth: 1, accent: "mod", vkCodes: [40] },
    { id: "right", label: "\u2192", bubble: "\u2192", row: 5, rowY: 5.25, uStart: 15.25, uWidth: 1, accent: "mod", vkCodes: [39] },
    { id: "np_0", label: "0", bubble: "Num0", row: 5, rowY: 5.25, uStart: NUM98_X + 1, uWidth: 1, vkCodes: [96] },
    { id: "np_dot", label: ".", bubble: "Num.", row: 5, rowY: 5.25, uStart: NUM98_X + 2, uWidth: 1, vkCodes: [110] }
  ];
  var KEYBOARD_LAYOUTS = {
    "65": {
      id: "65",
      totalUnits: 15,
      totalRows: 5,
      keys: KEYBOARD_KEYS_65
    },
    "98": {
      id: "98",
      totalUnits: 19.5,
      totalRows: 6.25,
      keys: KEYBOARD_KEYS_98
    },
    "108": {
      id: "108",
      totalUnits: 22.7,
      totalRows: 6.25,
      keys: KEYBOARD_KEYS_108
    },
    macbook: MACBOOK_LAYOUT
  };
  var vkLookups = {
    "65": /* @__PURE__ */ new Map(),
    "98": /* @__PURE__ */ new Map(),
    "108": /* @__PURE__ */ new Map(),
    macbook: /* @__PURE__ */ new Map()
  };
  for (const layoutId of ["65", "98", "108", "macbook"]) {
    for (const key of KEYBOARD_LAYOUTS[layoutId].keys) {
      for (const vk of key.vkCodes) {
        vkLookups[layoutId].set(vk, key);
      }
    }
  }
  function getKeyboardLayout(layoutId) {
    return KEYBOARD_LAYOUTS[layoutId] ?? KEYBOARD_LAYOUTS["65"];
  }
  function resolveKeyByVk(vk, layoutId = "65") {
    const direct = vkLookups[layoutId].get(vk);
    if (direct) return direct;
    if (layoutId === "65" && vk >= 112 && vk <= 135) {
      const idx = Math.min(12, Math.max(1, vk - 111));
      return KEYBOARD_KEYS_65[idx] ?? KEYBOARD_KEYS_65[0];
    }
    return null;
  }
  function formatBubbleForVk(vk, fallbackSpec) {
    if (fallbackSpec?.bubble) return fallbackSpec.bubble;
    if (vk >= 112 && vk <= 123) {
      return `F${vk - 111}`;
    }
    if (vk === VK_NUMPAD_ENTER) return "Num\u21B5";
    if (vk === 192) return "`";
    if (vk === 46) return "Del";
    if (vk === 36) return "Home";
    if (vk === 35) return "End";
    if (vk === 33) return "PgUp";
    if (vk === 34) return "PgDn";
    return "";
  }

  // src/renderer/kurocat/macbookFinish.ts
  var macbookFinishes = {
    black: {
      top: "#27282c",
      side: "#141519",
      ink: "#f1f1f3",
      plate: "#35363b",
      shell: "#a5a8b0",
      base: "#737781",
      bezel: "#b2b5bd"
    },
    white: {
      top: "#f7f7f5",
      side: "#c2c5c8",
      ink: "#2b3036",
      plate: "#9a9ea4",
      shell: "#d5d8da",
      base: "#a7adb1",
      bezel: "#e0e2e3"
    }
  };

  // src/renderer/kurocat/macbookLegend.ts
  var sun = "M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z";
  var speaker = "M3 9h4l5-4v14l-5-4H3Z";
  var icons = {
    f1: sun,
    f2: sun,
    f3: "M2 4h12v8H2ZM16 5h6v6h-6ZM8 14h13v7H8Z",
    f4: "M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm-1 5 6 6",
    f5: "M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM6 11v1a6 6 0 0 0 12 0v-1m-6 7v4m-4 0h8",
    f6: "M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12Z",
    f7: "M11 6 3 12l8 6Zm10 0-8 6 8 6Z",
    f8: "M4 5v14l9-7ZM16 5v14m4-14v14",
    f9: "M3 6v12l8-6Zm10 0v12l8-6Z",
    f10: speaker + "M16 9l6 6m0-6-6 6",
    f11: speaker + "M16 9q3 3 0 6",
    f12: speaker + "M15 9q3 3 0 6m3-9q6 6 0 12",
    fn: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-10 10 0 20 10-10 0-20Z"
  };
  var paths = /* @__PURE__ */ new Map();
  var symbols = { control: "\u2303", option: "\u2325", command: "\u2318" };
  var shifted = {
    grave: "~",
    "1": "!",
    "2": "@",
    "3": "#",
    "4": "$",
    "5": "%",
    "6": "^",
    "7": "&",
    "8": "*",
    "9": "(",
    "0": ")",
    minus: "_",
    equal: "+",
    lb: "{",
    rb: "}",
    bslash: "|",
    semi: ":",
    quote: '"',
    comma: "<",
    dot: ">",
    slash: "?"
  };
  function paintMacBookLegend(ctx, key, width, height, rotated, ink = "#f1f1f3") {
    ctx.save();
    if (rotated) ctx.rotate(Math.PI);
    ctx.strokeStyle = ctx.fillStyle = ink;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const unit2 = Math.min(width / key.uWidth, height / (key.rowSpan ?? 1));
    const text = (value, size, y) => {
      ctx.font = `500 ${size}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
      ctx.fillText(value, 0, y, width * 0.89);
    };
    if (key.id === "touchid") {
      ctx.lineWidth = unit2 * 0.055;
      ctx.strokeStyle = "#696a70";
      ctx.beginPath();
      ctx.arc(0, 0, unit2 * 0.32, 0, Math.PI * 2);
      ctx.stroke();
    } else if (icons[key.id]) {
      const size = unit2 * (key.id === "f1" ? 0.37 : 0.48);
      let path = paths.get(key.id);
      if (!path) {
        path = new Path2D(icons[key.id]);
        paths.set(key.id, path);
      }
      ctx.save();
      ctx.translate(-size / 2, -height * 0.16 - size / 2);
      ctx.scale(size / 24, size / 24);
      ctx.lineWidth = 1.9;
      ctx.stroke(path);
      ctx.restore();
      text(key.label, unit2 * 0.24, height * 0.29);
    } else if (symbols[key.label] || shifted[key.id]) {
      text(symbols[key.label] || shifted[key.id], unit2 * 0.39, -height * 0.19);
      text(key.label, unit2 * (key.label.length > 1 ? 0.23 : 0.34), height * 0.26);
    } else if (key.label) {
      const size = key.rowSpan === 0.5 ? height * 0.78 : unit2 * (key.label.length > 1 ? 0.32 : 0.54);
      text(key.label, size, 0);
    }
    ctx.restore();
  }

  // src/renderer/kurocat/trackpad.ts
  var PAD_DEPTH_RATIO = 114.9 / 160;
  function padCenterDepth(keyboardDepth, padDepth) {
    return (padDepth - keyboardDepth) / 2;
  }
  var PAD_USABLE = 0.9;
  var PRESS_MS = 220;
  var MARK_MS = 800;
  var NATIVE_CONTACT_GRACE_MS = 450;
  var HOLD_LAST_TOUCH_MS = 900;
  var POINTER_FALLBACK_TTL_MS = 4e3;
  var WHEEL_GLIDE_TTL_MS = 1400;
  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }
  function contactCentroid(points) {
    if (points.length === 0) return void 0;
    if (points.length === 1) return points[0];
    let sx = 0;
    let sy = 0;
    for (let i = 0; i < points.length; i++) {
      sx += points[i].x;
      sy += points[i].y;
    }
    return {
      id: points[0].id,
      x: sx / points.length,
      y: sy / points.length
    };
  }
  function drawClickMark(ctx, radius) {
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.77, 0, Math.PI * 2);
    ctx.lineWidth = radius * 0.39;
    ctx.strokeStyle = "#fff";
    ctx.stroke();
    ctx.lineWidth = radius * 0.22;
    ctx.strokeStyle = "#1555bd";
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = "#103878";
    ctx.fill();
    ctx.lineWidth = radius * 0.12;
    ctx.strokeStyle = "#fff";
    ctx.stroke();
  }
  var Trackpad = class {
    enabled = false;
    points = [];
    clickPoint;
    clickedAt = -Infinity;
    lastNativePoint;
    lastNativeAt = -Infinity;
    fallbackPoint;
    fallbackAt = -Infinity;
    wheelOffsetY = 0;
    lastWheelAt = -Infinity;
    setEnabled(enabled) {
      if (this.enabled === enabled) return;
      this.enabled = enabled;
      this.points = [];
      this.clickedAt = -Infinity;
      this.clickPoint = void 0;
      this.lastNativePoint = void 0;
      this.lastNativeAt = -Infinity;
      this.fallbackPoint = void 0;
      this.fallbackAt = -Infinity;
      this.wheelOffsetY = 0;
      this.lastWheelAt = -Infinity;
    }
    setContacts(points, now = performance.now()) {
      this.points = points;
      const centroid = contactCentroid(points);
      if (centroid) {
        this.lastNativePoint = centroid;
        this.lastNativeAt = now;
        this.wheelOffsetY = 0;
      }
    }
    onPointerMove(nx, ny, now = performance.now()) {
      if (!this.enabled) return;
      this.fallbackPoint = {
        id: -1,
        x: clamp(nx, 0.06, 0.94),
        y: clamp(ny, 0.06, 0.94)
      };
      this.fallbackAt = now;
      this.wheelOffsetY = 0;
    }
    onScroll(delta, now = performance.now()) {
      if (!this.enabled || !Number.isFinite(delta) || delta === 0) return;
      if (this.points.length > 0 || now - this.lastNativeAt < NATIVE_CONTACT_GRACE_MS) {
        return;
      }
      const prevElapsed = Math.max(0, now - this.lastWheelAt);
      const decayed = prevElapsed < WHEEL_GLIDE_TTL_MS ? this.wheelOffsetY * Math.exp(-prevElapsed / 260) : 0;
      const step = Math.tanh(delta / 24) * 0.14;
      this.wheelOffsetY = clamp(decayed + step, -0.36, 0.36);
      this.lastWheelAt = now;
      if (!this.fallbackPoint) {
        this.fallbackPoint = { id: -1, x: 0.5, y: 0.5 };
      }
    }
    press(point, now = performance.now()) {
      this.clickPoint = point ?? contactCentroid(this.points) ?? this.getTarget(now);
      this.clickedAt = now;
    }
    get pressed() {
      return performance.now() - this.clickedAt < PRESS_MS;
    }
    clickMark(now = performance.now()) {
      const progress = (now - this.clickedAt) / MARK_MS;
      if (!this.enabled || !this.clickPoint || progress < 0 || progress >= 1) return;
      return {
        point: this.clickPoint,
        scale: 1 + 0.32 * progress,
        opacity: Math.min(1, (1 - progress) * 3)
      };
    }
    getTarget(now = performance.now()) {
      const live = contactCentroid(this.points);
      if (live) return live;
      if (now - this.clickedAt < PRESS_MS && this.clickPoint && this.clickedAt >= this.lastNativeAt) {
        return this.clickPoint;
      }
      const nativeAge = now - this.lastNativeAt;
      if (this.lastNativePoint && nativeAge < NATIVE_CONTACT_GRACE_MS) {
        return this.lastNativePoint;
      }
      const wheelAge = now - this.lastWheelAt;
      const hasRecentWheel = wheelAge < WHEEL_GLIDE_TTL_MS;
      const hasRecentPointer = now - this.fallbackAt < POINTER_FALLBACK_TTL_MS;
      if (this.fallbackPoint && (hasRecentPointer || hasRecentWheel)) {
        const wy = hasRecentWheel ? this.wheelOffsetY * Math.exp(-Math.max(0, wheelAge) / 260) : 0;
        return {
          id: -1,
          x: clamp(this.fallbackPoint.x, 0.06, 0.94),
          y: clamp(this.fallbackPoint.y + wy, 0.08, 0.92)
        };
      }
      if (this.lastNativePoint && nativeAge < HOLD_LAST_TOUCH_MS) {
        return this.lastNativePoint;
      }
      return void 0;
    }
    get target() {
      return this.getTarget();
    }
  };
  function padPosition(point, catFacing, width, depth) {
    const direction = catFacing ? -1 : 1;
    return {
      x: ((point?.x ?? 0.5) - 0.5) * width * direction,
      y: ((point?.y ?? 0.5) - 0.5) * depth * direction
    };
  }

  // src/renderer/kurocat/audio.ts
  var catAudio = {
    playBoopSneeze() {
    },
    playDizzy() {
    },
    playSoftLand() {
    },
    playTailFlick(_yowl, _onEnded) {
    },
    playTreatFinish() {
    },
    playTreatLick() {
    },
    playTreatSwat() {
    },
    setPurrIntensity(_intensity, _tone) {
    }
  };
  function sampleTailYowlMouth(_now) {
    return { open: 0, width: 0 };
  }

  // src/renderer/kurocat/i18n.ts
  function t(key, fallback) {
    if (key.includes("privacy")) return "\u9690\u79C1\u4FDD\u62A4";
    return fallback ?? key;
  }

  // src/renderer/kurocat/catSkins.ts
  function clampNum(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function resolveCatContour(raw) {
    const fsRaw = (raw?.faceShape || "round").toLowerCase();
    const faceShape = fsRaw === "square" || fsRaw === "wide" || fsRaw === "fox" || fsRaw === "oval" ? fsRaw : "round";
    const esRaw = (raw?.earShape || "cat").toLowerCase();
    const earShape = esRaw === "round" || esRaw === "tall" || esRaw === "small" || esRaw === "wide" || esRaw === "folded" || esRaw === "floppy" ? esRaw : "cat";
    const psRaw = (raw?.pupilShape || "oval").toLowerCase();
    const pupilShape = psRaw === "round" || psRaw === "slit" || psRaw === "dot" || psRaw === "star" ? psRaw : "oval";
    const nsRaw = (raw?.noseShape || "cat").toLowerCase();
    const noseShape = nsRaw === "round" || nsRaw === "wide" || nsRaw === "small" || nsRaw === "none" ? nsRaw : "cat";
    const msRaw = (raw?.mouthShape || "w").toLowerCase();
    const mouthShape = msRaw === "smile" || msRaw === "flat" || msRaw === "open" || msRaw === "blep" || msRaw === "none" ? msRaw : "w";
    const ebRaw = (raw?.eyebrowStyle || "none").toLowerCase();
    const eyebrowStyle = ebRaw === "soft" || ebRaw === "thick" || ebRaw === "angry" || ebRaw === "worried" ? ebRaw : "none";
    const numOr = (val, lo, hi, fallback) => typeof val === "number" && Number.isFinite(val) ? clampNum(val, lo, hi) : fallback;
    const defaultHeadWidth = faceShape === "square" ? 1.14 : faceShape === "wide" ? 1.12 : faceShape === "fox" ? 0.98 : faceShape === "oval" ? 0.93 : 1;
    const defaultJawSquareness = faceShape === "square" ? 0.88 : faceShape === "wide" ? 0.36 : 0;
    return {
      faceShape,
      headWidth: numOr(raw?.headWidth, 0.78, 1.32, defaultHeadWidth),
      jawSquareness: numOr(raw?.jawSquareness, 0, 1, defaultJawSquareness),
      earShape,
      earScale: numOr(raw?.earScale, 0.55, 1.55, 1),
      earSpacing: numOr(raw?.earSpacing, 0.7, 1.35, 1),
      earTilt: numOr(raw?.earTilt, -0.45, 0.65, 0),
      eyeSquint: numOr(raw?.eyeSquint, 0, 0.75, 0),
      eyeScale: numOr(raw?.eyeScale, 0.55, 1.45, 1),
      eyeAspect: numOr(raw?.eyeAspect, 0.6, 1.4, 1),
      eyeSpacing: numOr(raw?.eyeSpacing, 0.72, 1.35, 1),
      eyeOffsetY: numOr(raw?.eyeOffsetY, -1, 1, 0),
      eyeTilt: numOr(raw?.eyeTilt, -0.5, 0.5, 0),
      pupilShape,
      pupilScale: numOr(raw?.pupilScale, 0.4, 1.45, 1),
      noseShape,
      noseScale: numOr(raw?.noseScale, 0.5, 1.8, 1),
      noseOffsetY: numOr(raw?.noseOffsetY, -1, 1, 0),
      mouthShape,
      mouthScale: numOr(raw?.mouthScale, 0.55, 1.7, 1),
      mouthOffsetY: numOr(raw?.mouthOffsetY, -1, 1, 0),
      whiskerLength: numOr(raw?.whiskerLength, 0, 1.6, 1),
      eyebrowStyle,
      blushAlways: Boolean(raw?.blushAlways),
      blushScale: numOr(raw?.blushScale, 0.5, 1.6, 1),
      bodyChubbiness: numOr(raw?.bodyChubbiness, 0.8, 1.25, 1)
    };
  }
  function parseHexLuminance(hex) {
    const m = hex.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (!m) return 0.5;
    let h = m[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const r = parseInt(h.slice(0, 2), 16) / 255;
    const g = parseInt(h.slice(2, 4), 16) / 255;
    const b = parseInt(h.slice(4, 6), 16) / 255;
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }
  function isLightColor(hex) {
    return parseHexLuminance(hex) > 0.48;
  }
  function resolveCustomSkin(raw) {
    const fur = raw.furColor || "#f2a452";
    const darkBase = !isLightColor(fur);
    const pattern = raw.pattern || "solid";
    const defaultOutline = darkBase ? null : "#524840";
    const outlineColor = raw.outlineColor !== void 0 ? raw.outlineColor || null : defaultOutline;
    const pawColor = raw.pawColor || (pattern === "tuxedo" ? "#faf9f5" : fur);
    const armColor = raw.armColor || fur;
    const pawIsLight = isLightColor(pawColor);
    return {
      id: raw.id,
      name: raw.name || raw.id,
      isDarkBase: darkBase,
      furColor: fur,
      furSecondaryColor: raw.furSecondaryColor || fur,
      outlineColor,
      legLineColor: raw.legLineColor || (darkBase ? "rgba(214, 218, 224, 0.62)" : "rgba(82, 72, 64, 0.62)"),
      pattern,
      maskColor: raw.maskColor || (pattern === "siamese" ? "#4a382c" : pattern === "bicolor" ? "#9e8e7f" : null),
      foreheadBridgeColor: raw.foreheadBridgeColor || null,
      flankColor: raw.flankColor || null,
      bellyBibColor: raw.bellyBibColor || (pattern === "tuxedo" ? "#faf9f5" : null),
      stripeColor: raw.stripeColor || (pattern === "tabby" ? "#9e5318" : null),
      calicoPatchColor: raw.calicoPatchColor || (pattern === "calico" ? "#3a3533" : null),
      earOuterColor: raw.earOuterColor || raw.maskColor || fur,
      earTipColor: raw.earTipColor || null,
      earInnerColor: raw.earInnerColor || (darkBase ? null : "#efc4c8"),
      earTuftColor: raw.earTuftColor || null,
      tailColor: raw.tailColor || raw.earOuterColor || raw.maskColor || fur,
      tailTipColor: raw.tailTipColor || raw.earTipColor || raw.tailColor || fur,
      tailFluffy: Boolean(raw.tailFluffy),
      tailStripes: Boolean(raw.tailStripes || pattern === "tabby"),
      eyeColorTop: raw.eyeColorTop || "#5a94d6",
      eyeColorBottom: raw.eyeColorBottom || raw.eyeColorTop || "#a3d2f2",
      rightEyeColorTop: raw.rightEyeColorTop || raw.eyeColorTop || "#5a94d6",
      rightEyeColorBottom: raw.rightEyeColorBottom || raw.rightEyeColorTop || raw.eyeColorBottom || raw.eyeColorTop || "#a3d2f2",
      pupilColor: raw.pupilColor || "#10141e",
      eyeCatchlight: raw.eyeCatchlight ?? !darkBase,
      eyeRimColor: raw.eyeRimColor || (darkBase ? null : "rgba(42, 46, 58, 0.78)"),
      squintColor: raw.squintColor || (darkBase ? raw.eyeColorTop || "#d4f044" : "#2c2928"),
      squintGlowColor: raw.squintGlowColor || null,
      noseColor: raw.noseColor !== void 0 ? raw.noseColor || null : darkBase ? null : "#ee8e9e",
      mouthColor: raw.mouthColor || (darkBase ? null : "rgba(72, 68, 76, 0.78)"),
      blushColor: raw.blushColor || (darkBase ? null : "#f492a6"),
      whiskerColor: raw.whiskerColor || (darkBase ? "rgba(210, 214, 220, 0.56)" : "rgba(84, 76, 70, 0.56)"),
      eyebrowColor: raw.eyebrowColor || (darkBase ? "#e8e2d4" : outlineColor || "#4a3d35"),
      armColor,
      pawColor,
      pawOutlineColor: raw.pawOutlineColor !== void 0 ? raw.pawOutlineColor || null : pawIsLight ? outlineColor || "#524840" : null,
      armCreaseColor: raw.armCreaseColor !== void 0 ? raw.armCreaseColor || null : !pawIsLight ? "rgba(216, 218, 222, 0.62)" : null,
      accentColor: raw.accentColor || "#d2f244",
      accentSideColor: raw.accentSideColor || "#8cb014",
      contour: resolveCatContour(raw),
      spots: Array.isArray(raw.spots) ? raw.spots : []
    };
  }

  // src/renderer/kurocat/dafeiyuRenderer.ts
  var DaFeiYuRenderer = class {
    releaseSprites() {
    }
    onPrivacyModeChanged(_active) {
    }
    onPrivacyTyping() {
    }
    resetLeftHandForMouse() {
    }
    onMouseAction(_now) {
    }
    getHandBusyState(_now) {
      return { leftHeld: 0, rightHeld: 0, rightBusy: false };
    }
    triggerTailPreview(_pt, _layout) {
    }
    onKeyDown(..._args) {
    }
    onKeyUp(_vk) {
    }
    update(..._args) {
    }
    renderBody(..._args) {
    }
    renderForeground(..._args) {
    }
    renderEdgePeekHands(..._args) {
    }
  };

  // src/renderer/kurocat/gamepadTypes.ts
  var GAMEPAD_BTN = {
    A: 1 << 0,
    B: 1 << 1,
    X: 1 << 2,
    Y: 1 << 3,
    LB: 1 << 4,
    RB: 1 << 5,
    UP: 1 << 6,
    DOWN: 1 << 7,
    LEFT: 1 << 8,
    RIGHT: 1 << 9,
    START: 1 << 10,
    BACK: 1 << 11
  };

  // src/renderer/kurocat/treatTypes.ts
  var TREAT_FLAVORS = {
    tuna: {
      id: "tuna",
      name: "\u91D1\u67AA\u9C7C\u732B\u6761",
      shortName: "\u91D1\u67AA\u9C7C",
      labelEn: "MAGURO",
      icon: "\u{1F41F}",
      pouchBase: "#f5efe4",
      tubePrimary: "#bf4c54",
      tubeDark: "#872f37",
      tubeLight: "#e39ca0",
      stripeColor: "#d4b072",
      pureeColor: "#dbb592",
      pureeSpeck: "#be916c",
      pureeHighlight: "#f4dfc9"
    },
    chicken: {
      id: "chicken",
      name: "\u9C9C\u9E21\u8089\u732B\u6761",
      shortName: "\u9C9C\u9E21\u8089",
      labelEn: "SASAMI",
      icon: "\u{1F357}",
      pouchBase: "#f7f2e7",
      tubePrimary: "#cc853b",
      tubeDark: "#91571e",
      tubeLight: "#e9c08e",
      stripeColor: "#d8b97c",
      pureeColor: "#e6cca6",
      pureeSpeck: "#c8aa7f",
      pureeHighlight: "#faf0db"
    },
    salmon: {
      id: "salmon",
      name: "\u4E09\u6587\u9C7C\u732B\u6761",
      shortName: "\u4E09\u6587\u9C7C",
      labelEn: "SALMON",
      icon: "\u{1F363}",
      pouchBase: "#f6efe9",
      tubePrimary: "#cf776e",
      tubeDark: "#974a42",
      tubeLight: "#ebbcb6",
      stripeColor: "#dbb884",
      pureeColor: "#e4b79a",
      pureeSpeck: "#c79374",
      pureeHighlight: "#f9e4d4"
    },
    bonito: {
      id: "bonito",
      name: "\u6D77\u76D0\u9CA3\u9C7C\u732B\u6761",
      shortName: "\u6D77\u76D0\u9CA3\u9C7C",
      labelEn: "KATSUO",
      icon: "\u{1F30A}",
      pouchBase: "#f1f2ee",
      tubePrimary: "#4d7c9e",
      tubeDark: "#2f5370",
      tubeLight: "#97bad4",
      stripeColor: "#c9b385",
      pureeColor: "#d8bc9a",
      pureeSpeck: "#b89874",
      pureeHighlight: "#f2e4d1"
    }
  };
  var TREAT_FLAVOR_LIST = [
    TREAT_FLAVORS.tuna,
    TREAT_FLAVORS.chicken,
    TREAT_FLAVORS.salmon,
    TREAT_FLAVORS.bonito
  ];

  // src/renderer/kurocat/tailKeyTypes.ts
  var DEFAULT_TAIL_KEY_IDS = ["enter", "space", "bs", "esc"];

  // src/renderer/kurocat/catNameTag.ts
  var DEFAULT_CAT_NAME_TAG = {
    enabled: false,
    name: "Kuro",
    material: "silver",
    strap: "red",
    withBell: true,
    size: "standard",
    fontStyle: "rounded",
    showPawIcon: false
  };
  var NAME_TAG_MATERIALS = {
    gold: {
      id: "gold",
      label: "\u9999\u69DF\u96FE\u91D1",
      baseTop: "#fae8b2",
      baseMid: "#e4c574",
      baseBottom: "#c6a24b",
      rimColor: "#b38e36",
      rimHighlight: "#fff6d6",
      borderColor: "rgba(104, 72, 18, 0.40)",
      textColor: "#120a02",
      textOutlineColor: "rgba(255, 248, 224, 0.68)",
      pawColor: "rgba(54, 32, 6, 0.74)",
      ringColor: "#dfb14a",
      isDarkFace: false,
      specStrength: 0.36,
      rimStrength: 0.28,
      specPower: 34,
      grainKind: "brushed"
    },
    silver: {
      id: "silver",
      label: "\u62C9\u4E1D\u949B\u94A2\u94F6",
      baseTop: "#f8fbff",
      baseMid: "#dce4ef",
      baseBottom: "#bcc6d6",
      rimColor: "#919db0",
      rimHighlight: "#ffffff",
      borderColor: "rgba(38, 48, 64, 0.42)",
      textColor: "#090d14",
      textOutlineColor: "rgba(255, 255, 255, 0.84)",
      pawColor: "rgba(24, 34, 50, 0.72)",
      ringColor: "#cfd8e4",
      isDarkFace: false,
      specStrength: 0.36,
      rimStrength: 0.28,
      specPower: 36,
      grainKind: "brushed"
    },
    rose: {
      id: "rose",
      label: "\u96FE\u9762\u73AB\u7470\u91D1",
      baseTop: "#f4d8d2",
      baseMid: "#ddb2a9",
      baseBottom: "#bd8d83",
      rimColor: "#a8776d",
      rimHighlight: "#fff0ec",
      borderColor: "rgba(98, 52, 44, 0.38)",
      textColor: "#180907",
      textOutlineColor: "rgba(255, 242, 238, 0.68)",
      pawColor: "rgba(66, 30, 24, 0.74)",
      ringColor: "#d9a499",
      isDarkFace: false,
      specStrength: 0.36,
      rimStrength: 0.28,
      specPower: 36,
      grainKind: "brushed"
    },
    cobalt: {
      id: "cobalt",
      label: "\u7535\u9540\u5B9D\u77F3\u84DD",
      baseTop: "#3e6ee8",
      baseMid: "#2349ba",
      baseBottom: "#15318a",
      rimColor: "#2950bd",
      rimHighlight: "#9ec0ff",
      borderColor: "rgba(220, 234, 255, 0.48)",
      textColor: "#ffffff",
      textOutlineColor: "rgba(8, 20, 64, 0.85)",
      pawColor: "rgba(232, 242, 255, 0.88)",
      ringColor: "#cfd8e4",
      isDarkFace: true,
      specStrength: 0.4,
      rimStrength: 0.3,
      specPower: 42,
      grainKind: "brushed"
    },
    obsidian: {
      id: "obsidian",
      label: "\u6218\u672F\u9ED1\u949B",
      baseTop: "#2c313b",
      baseMid: "#1b1f27",
      baseBottom: "#101319",
      rimColor: "#565f70",
      rimHighlight: "#c6d0e0",
      borderColor: "rgba(218, 226, 240, 0.56)",
      textColor: "#f5f8ff",
      textOutlineColor: "rgba(0, 0, 0, 0.90)",
      pawColor: "rgba(226, 234, 248, 0.84)",
      ringColor: "#8d98ab",
      isDarkFace: true,
      specStrength: 0.34,
      rimStrength: 0.26,
      specPower: 42,
      grainKind: "brushed"
    },
    cream: {
      id: "cream",
      label: "\u5976\u6CB9\u6EF4\u80F6",
      baseTop: "#ffffff",
      baseMid: "#fcf7ec",
      baseBottom: "#f2e8d4",
      rimColor: "#d8af54",
      rimHighlight: "#fff6d8",
      borderColor: "rgba(196, 152, 62, 0.68)",
      textColor: "#120e0b",
      textOutlineColor: "rgba(255, 255, 255, 0.88)",
      pawColor: "rgba(180, 114, 46, 0.85)",
      ringColor: "#dfb44c",
      isDarkFace: false,
      specStrength: 0.36,
      rimStrength: 0.24,
      specPower: 52,
      grainKind: "enamel"
    },
    crimson: {
      id: "crimson",
      label: "\u6731\u7802\u70E4\u6F06",
      baseTop: "#d63e32",
      baseMid: "#b5251c",
      baseBottom: "#881611",
      rimColor: "#e5bc5c",
      rimHighlight: "#ffeeb8",
      borderColor: "rgba(252, 222, 146, 0.76)",
      textColor: "#fff8e2",
      textOutlineColor: "rgba(64, 8, 6, 0.85)",
      pawColor: "rgba(255, 234, 172, 0.88)",
      ringColor: "#e2b858",
      isDarkFace: true,
      specStrength: 0.38,
      rimStrength: 0.26,
      specPower: 54,
      grainKind: "enamel"
    }
  };
  var NAME_TAG_STRAPS = {
    red: { id: "red", label: "\u6731\u7802\u7EA2", color: "#c9382e", edgeColor: "#8d1f18" },
    blue: { id: "blue", label: "\u96FE\u973E\u84DD", color: "#477cc0", edgeColor: "#2b548a" },
    caramel: { id: "caramel", label: "\u7126\u7CD6\u5C0F\u76AE", color: "#b56a35", edgeColor: "#7a421b" },
    pink: { id: "pink", label: "\u6A31\u82B1\u7C89", color: "#e47c99", edgeColor: "#b5506d" },
    green: { id: "green", label: "\u677E\u53F6\u7EFF", color: "#458f5f", edgeColor: "#2a613d" },
    black: { id: "black", label: "\u66DC\u77F3\u9ED1", color: "#242730", edgeColor: "#0f1116" },
    steelchain: {
      id: "steelchain",
      label: "\u94F6\u8272\u94A2\u73E0\u94FE",
      color: "#cfd8e4",
      edgeColor: "#7c8799",
      isChain: true,
      chainColor: "#cfd8e4",
      chainHighlight: "#ffffff"
    },
    chain: {
      id: "chain",
      label: "\u7EC6\u91D1\u73E0\u94FE",
      color: "#e2b855",
      edgeColor: "#a87f24",
      isChain: true,
      chainColor: "#e4bd5c",
      chainHighlight: "#fff6d4"
    }
  };
  var NAME_TAG_SIZE_SCALE = {
    compact: 0.86,
    standard: 1,
    large: 1.18
  };
  function sanitizeTagName(raw) {
    const trimmed = (raw || "").trim().replace(/\s+/g, " ");
    return Array.from(trimmed).slice(0, 8).join("");
  }
  function getTagFontFamily(style) {
    switch (style) {
      case "pixel":
        return '"Consolas", "JetBrains Mono", "Courier New", "Microsoft YaHei UI", monospace';
      case "serif":
        return '"Noto Serif SC", "Songti SC", "SimSun", Georgia, serif';
      case "hand":
        return '"YouYuan", "PingFang SC", "KaiTi", "Microsoft YaHei UI", sans-serif';
      case "rounded":
      default:
        return '"PingFang SC", "Microsoft YaHei UI", "Hiragino Sans GB", "Segoe UI", system-ui, sans-serif';
    }
  }
  function drawMiniPawVector(g, cx, cy, r, color) {
    g.save();
    g.fillStyle = color;
    g.beginPath();
    g.ellipse(cx, cy + r * 0.28, r * 0.62, r * 0.46, 0, 0, Math.PI * 2);
    g.fill();
    const toes = [
      [-0.64, -0.22, 0.24, 0.3, -0.35],
      [-0.22, -0.52, 0.24, 0.32, -0.1],
      [0.22, -0.52, 0.24, 0.32, 0.1],
      [0.64, -0.22, 0.24, 0.3, 0.35]
    ];
    for (const [tx, ty, rx, ry, rot] of toes) {
      g.beginPath();
      g.ellipse(cx + tx * r, cy + ty * r, rx * r, ry * r, rot, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }
  function drawEngravedTextFitted(g, text, cx, cy, maxWidth, maxFontPx, minFontPx, fontStyle, pal, weight = 700) {
    const family = getTagFontFamily(fontStyle);
    const display = text || "Kuro";
    const isSmallCanvas = maxFontPx < 32;
    const effectiveWeight = isSmallCanvas ? Math.min(weight, 700) : Math.min(weight, 800);
    const fitStep = isSmallCanvas ? 0.5 : 2;
    let fontPx = maxFontPx;
    g.textAlign = "center";
    g.textBaseline = "middle";
    while (fontPx > minFontPx) {
      g.font = `${effectiveWeight} ${fontPx}px ${family}`;
      if (g.measureText(display).width <= maxWidth) break;
      fontPx = Math.max(minFontPx, fontPx - fitStep);
    }
    g.font = `${effectiveWeight} ${fontPx}px ${family}`;
    g.lineJoin = "round";
    g.lineCap = "round";
    if (isSmallCanvas) {
      g.strokeStyle = pal.textOutlineColor;
      g.lineWidth = Math.max(0.55, Math.min(1.15, fontPx * 0.085));
      g.strokeText(display, cx, cy + fontPx * 0.03, maxWidth);
      g.fillStyle = pal.textColor;
      g.fillText(display, cx, cy, maxWidth);
      return fontPx;
    }
    g.strokeStyle = pal.textOutlineColor;
    g.lineWidth = fontPx * 0.068;
    g.strokeText(display, cx, cy + fontPx * 0.018, maxWidth);
    const extraBoldRatio = fontStyle === "serif" || fontStyle === "hand" ? 0.032 : 0.012;
    if (extraBoldRatio > 0) {
      g.strokeStyle = pal.textColor;
      g.lineWidth = fontPx * extraBoldRatio;
      g.strokeText(display, cx, cy, maxWidth);
    }
    g.fillStyle = pal.textColor;
    g.fillText(display, cx, cy, maxWidth);
    return fontPx;
  }

  // src/renderer/kurocat/catNameTag2d.ts
  function traceFishPath2D(ctx, w, h) {
    const sx = w / 0.54;
    const sy = -h / 0.304;
    ctx.beginPath();
    ctx.moveTo(-0.268 * sx, 0);
    ctx.bezierCurveTo(-0.265 * sx, 0.112 * sy, -0.155 * sx, 0.15 * sy, -0.045 * sx, 0.15 * sy);
    ctx.bezierCurveTo(0.055 * sx, 0.15 * sy, 0.12 * sx, 0.088 * sy, 0.15 * sx, 0.038 * sy);
    ctx.bezierCurveTo(0.185 * sx, 0.082 * sy, 0.232 * sx, 0.125 * sy, 0.265 * sx, 0.118 * sy);
    ctx.bezierCurveTo(0.275 * sx, 0.095 * sy, 0.245 * sx, 0.036 * sy, 0.214 * sx, 0);
    ctx.bezierCurveTo(0.245 * sx, -0.036 * sy, 0.275 * sx, -0.095 * sy, 0.265 * sx, -0.118 * sy);
    ctx.bezierCurveTo(0.232 * sx, -0.125 * sy, 0.185 * sx, -0.082 * sy, 0.15 * sx, -0.038 * sy);
    ctx.bezierCurveTo(0.12 * sx, -0.088 * sy, 0.055 * sx, -0.15 * sy, -0.045 * sx, -0.15 * sy);
    ctx.bezierCurveTo(-0.155 * sx, -0.15 * sy, -0.265 * sx, -0.112 * sy, -0.268 * sx, 0);
    ctx.closePath();
  }
  var CatNameTag2D = class {
    config = { ...DEFAULT_CAT_NAME_TAG };
    swingAngle = 0;
    swingVel = 0;
    bellAngle = 0;
    bellVel = 0;
    prevNeckX = 0;
    hasPrevNeck = false;
    glint = -1.2;
    glintActive = false;
    lastCollarRect = null;
    getConfig() {
      return this.config;
    }
    setConfig(next) {
      const prevName = this.config.name;
      const prevEnabled = this.config.enabled;
      this.config = { ...this.config, ...next };
      if (this.config.enabled && (this.config.name !== prevName || !prevEnabled)) {
        this.triggerGlint();
        this.kick(0.6);
      }
    }
    isCollarActive() {
      return this.config.collarEnabled ?? this.config.enabled;
    }
    triggerGlint() {
      this.glint = -0.6;
      this.glintActive = true;
    }
    kick(strength = 1) {
      const dir = Math.random() < 0.5 ? -1 : 1;
      this.swingVel += dir * 2.7 * strength;
      this.bellVel -= dir * 3.5 * strength;
    }
    onTypingImpulse(side) {
      if (!this.config.enabled) return;
      this.swingVel += side * 0.68;
      this.bellVel += side * 1.05;
    }
    hitTestLogical(lx, ly) {
      const r = this.lastCollarRect;
      return this.config.enabled && r !== null && lx >= r.x && lx <= r.x + r.w && ly >= r.y && ly <= r.y + r.h;
    }
    step(dtRaw, neckX, scruffSwing, scruffAmt) {
      const dt = Math.max(1e-3, Math.min(0.05, dtRaw));
      if (this.glintActive) {
        this.glint += dt * 2.2;
        if (this.glint > 1.8) {
          this.glintActive = false;
          this.glint = -1.2;
        }
      }
      const dx = this.hasPrevNeck ? (neckX - this.prevNeckX) / dt : 0;
      this.prevNeckX = neckX;
      this.hasPrevNeck = true;
      const target = Math.max(-0.42, Math.min(0.42, -dx * 22e-4 + scruffSwing * scruffAmt * 0.34));
      const w = 2 * Math.PI * 2.4;
      const damp = 0.36;
      this.swingVel += (w * w * (target - this.swingAngle) - 2 * damp * w * this.swingVel) * dt;
      this.swingAngle += this.swingVel * dt;
      const wb = 2 * Math.PI * 2.9;
      this.bellVel += (wb * wb * (target * 1.15 - this.bellAngle) - 2 * 0.32 * wb * this.bellVel) * dt;
      this.bellAngle += this.bellVel * dt;
    }
    drawCollarTag(ctx, neckX, neckY, neckHalfW, headTilt) {
      this.lastCollarRect = null;
      if (!this.isCollarActive()) return;
      const pal = NAME_TAG_MATERIALS[this.config.material];
      const strap = NAME_TAG_STRAPS[this.config.strap];
      const scale = NAME_TAG_SIZE_SCALE[this.config.size];
      const name = sanitizeTagName(this.config.name) || "Kuro";
      ctx.save();
      ctx.translate(neckX, neckY);
      ctx.rotate(headTilt * 0.32);
      const rx = neckHalfW * 0.96;
      const dip = 10;
      if (strap.isChain) {
        const beads = 19;
        for (let i = 0; i <= beads; i++) {
          const u = i / beads;
          const bx = (u * 2 - 1) * rx;
          const by = (1 - (u * 2 - 1) * (u * 2 - 1)) * dip;
          ctx.fillStyle = strap.chainColor || pal.ringColor;
          ctx.beginPath();
          ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = strap.chainHighlight || "#ffffff";
          ctx.beginPath();
          ctx.arc(bx - 0.6, by - 0.6, 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.beginPath();
        ctx.moveTo(-rx, 1.4);
        ctx.quadraticCurveTo(0, dip + 6, rx, 1.4);
        ctx.strokeStyle = "rgba(0,0,0,0.26)";
        ctx.lineWidth = 6.4;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-rx, 0);
        ctx.quadraticCurveTo(0, dip + 4.8, rx, 0);
        ctx.strokeStyle = strap.edgeColor;
        ctx.lineWidth = 5.4;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-rx, -0.4);
        ctx.quadraticCurveTo(0, dip + 4.1, rx, -0.4);
        ctx.strokeStyle = strap.color;
        ctx.lineWidth = 3.8;
        ctx.lineCap = "round";
        ctx.stroke();
      }
      if (this.config.withBell) {
        ctx.save();
        ctx.translate(15.2 * scale, dip + 2.8);
        ctx.rotate(this.bellAngle - headTilt * 0.32);
        ctx.fillStyle = "#e8b842";
        ctx.strokeStyle = "#735012";
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.arc(0, 4.9, 3.8 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#332208";
        ctx.fillRect(-2.1 * scale, 5.7, 4.2 * scale, 1.05);
        ctx.fillStyle = "#fff8dc";
        ctx.beginPath();
        ctx.arc(-1.2 * scale, 3.5, 1.05 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (!this.config.enabled) {
        ctx.restore();
        return;
      }
      const w = 48 * scale;
      const h = 26.5 * scale;
      ctx.save();
      ctx.translate(0, dip + 3.2);
      ctx.rotate(this.swingAngle - headTilt * 0.32);
      ctx.strokeStyle = strap.chainColor || pal.ringColor;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 2.5, 2.7, 0, Math.PI * 2);
      ctx.stroke();
      const tagCy = h * 0.5 + 4.1;
      ctx.translate(0, tagCy);
      ctx.save();
      ctx.translate(0, 1.8);
      traceFishPath2D(ctx, w, h);
      ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
      ctx.fill();
      ctx.restore();
      traceFishPath2D(ctx, w, h);
      const grad = ctx.createLinearGradient(-w * 0.35, -h * 0.5, w * 0.35, h * 0.5);
      grad.addColorStop(0, pal.baseTop);
      grad.addColorStop(0.55, pal.baseMid);
      grad.addColorStop(1, pal.baseBottom);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = pal.rimColor;
      ctx.stroke();
      ctx.save();
      traceFishPath2D(ctx, w, h);
      ctx.clip();
      ctx.fillStyle = pal.textColor;
      ctx.beginPath();
      ctx.arc(-w * 0.385, -h * 0.04, 1.2 * scale, 0, Math.PI * 2);
      ctx.fill();
      if (this.config.showPawIcon) {
        drawMiniPawVector(ctx, -w * 0.05, -h * 0.26, 2.2 * scale, pal.pawColor);
      }
      drawEngravedTextFitted(
        ctx,
        name,
        -w * 0.05,
        this.config.showPawIcon ? h * 0.09 : 0.45,
        w * 0.58,
        11.8 * scale,
        7.2 * scale,
        this.config.fontStyle,
        pal,
        700
      );
      if (this.glintActive) {
        const gx = (this.glint - 0.5) * w * 1.4;
        const shimmer = ctx.createLinearGradient(gx - 14, -h * 0.5, gx + 14, h * 0.5);
        shimmer.addColorStop(0, "rgba(255,250,225,0)");
        shimmer.addColorStop(0.5, "rgba(255,250,225,0.62)");
        shimmer.addColorStop(1, "rgba(255,250,225,0)");
        ctx.fillStyle = shimmer;
        ctx.fillRect(-w * 0.6, -h * 0.6, w * 1.2, h * 1.2);
      }
      ctx.restore();
      ctx.restore();
      ctx.restore();
      this.lastCollarRect = {
        x: neckX - w * 0.6,
        y: neckY + dip + 4,
        w: w * 1.2,
        h: h + 14
      };
    }
  };

  // src/renderer/kurocat/cat2dMath.ts
  function computeDesktop2DViewportTransform(params) {
    const cw = params.canvasWidth;
    const ch = params.canvasHeight;
    const cssW = Math.max(1, params.stageCssWidth);
    const dpr = cw / cssW;
    const fitScale = Math.min(cw / params.logicalWidth, ch / params.logicalHeight);
    const uniformScale = Math.min(fitScale, params.renderScale * dpr);
    const drawW = params.logicalWidth * uniformScale;
    const drawH = params.logicalHeight * uniformScale;
    return {
      offsetX: cw - drawW,
      offsetY: ch - drawH,
      uniformScale
    };
  }
  function computeBodySpotTransform(params) {
    const { spotX, spotY, spotRy, catHeight, purrShift, bellySwell, sampleSpine } = params;
    const safeHeight = Math.max(1, catHeight);
    const rawT = 0.7 + spotY * 65 / safeHeight;
    const spotT = Math.max(0.38, Math.min(1, rawT));
    const overflowY = (rawT - spotT) * safeHeight;
    const sp = sampleSpine(spotT);
    const swellWeight = Math.max(0, Math.min(1, (spotT - 0.38) / (0.47 - 0.38)));
    const scaleX = 1 + (bellySwell - 1) * swellWeight;
    const spanDt = Math.max(0.04, Math.min(0.12, Math.max(2, spotRy) / safeHeight));
    const tUp = Math.max(0.32, spotT - spanDt);
    const tDn = Math.min(1, spotT + spanDt);
    const spUp = sampleSpine(tUp);
    const spDn = sampleSpine(tDn);
    const restSpanY = Math.max(1, (tDn - tUp) * safeHeight);
    const liveSpanY = Math.max(1, spDn.y - spUp.y);
    const shearX = (spDn.x - spUp.x) / restSpanY;
    const scaleY = Math.max(0.55, Math.min(1.35, liveSpanY / restSpanY));
    return {
      cx: sp.x + purrShift + spotX * 65 * scaleX,
      cy: sp.y + overflowY * scaleY,
      scaleX,
      shearX,
      scaleY
    };
  }

  // src/renderer/kurocat/catEngine.ts
  var EDGE_PROTECTED_WASD_IDS = /* @__PURE__ */ new Set(["q", "w", "e", "a", "s", "d", "z", "x", "c", "space"]);
  var Spring = class {
    x;
    v = 0;
    hz;
    damping;
    constructor(initial = 0, hz = 2.4, damping = 0.72) {
      this.x = initial;
      this.hz = hz;
      this.damping = damping;
    }
    step(target, dt) {
      const w = 2 * Math.PI * this.hz;
      const n = Math.max(1, Math.ceil(dt * 240));
      const h = dt / n;
      for (let i = 0; i < n; i++) {
        this.v += (w * w * (target - this.x) - 2 * this.damping * w * this.v) * h;
        this.x += this.v * h;
      }
      return this.x;
    }
    kick(dv) {
      this.v += dv;
    }
    set(val) {
      this.x = val;
      this.v = 0;
    }
  };
  function parseHexRgb(color) {
    const c = color.trim();
    const hex = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hex) {
      let h = hex[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return [
        parseInt(h.slice(0, 2), 16),
        parseInt(h.slice(2, 4), 16),
        parseInt(h.slice(4, 6), 16)
      ];
    }
    const rgb = c.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
    if (rgb) {
      return [parseFloat(rgb[1]), parseFloat(rgb[2]), parseFloat(rgb[3])];
    }
    return null;
  }
  function blendHex(colorA, colorB, t2) {
    const a = parseHexRgb(colorA);
    const b = parseHexRgb(colorB);
    if (!a || !b) return colorA;
    const u = Math.max(0, Math.min(1, t2));
    const r = Math.round(a[0] + (b[0] - a[0]) * u);
    const g = Math.round(a[1] + (b[1] - a[1]) * u);
    const bl = Math.round(a[2] + (b[2] - a[2]) * u);
    return `rgb(${r}, ${g}, ${bl})`;
  }
  function colorWithAlpha(color, alpha) {
    const a = Math.max(0, Math.min(1, alpha));
    const c = color.trim();
    const hex = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hex) {
      let h = hex[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
    }
    const rgb = c.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
    if (rgb) {
      const baseA = rgb[4] !== void 0 ? parseFloat(rgb[4]) : 1;
      return `rgba(${rgb[1]}, ${rgb[2]}, ${rgb[3]}, ${(baseA * a).toFixed(3)})`;
    }
    return c;
  }
  var BODY_SLICES = [
    { t: 0.12, hw: 49 },
    // forehead / ear base
    { t: 0.21, hw: 56 },
    // eye line
    { t: 0.3, hw: 60 },
    // chubby cheeks widest
    { t: 0.38, hw: 52 },
    // gentle neck indent
    { t: 0.47, hw: 54 },
    // upper chest
    { t: 0.57, hw: 62 },
    // mid chest
    { t: 0.68, hw: 70 },
    // plump belly
    { t: 0.79, hw: 73 },
    // widest soft thighs!
    { t: 0.9, hw: 69 },
    // lower thigh curve
    { t: 0.97, hw: 58 },
    // tapers softly inward at base!
    { t: 1, hw: 46 }
    // cozy bottom rest
  ];
  var ACTION_RENDER_AFTER_MS = 2200;
  var AMBIENT_RENDER_AFTER_MS = 1800;
  var AMBIENT_FRAME_MS = 44;
  var IDLE_FRAME_MS = 66;
  var DEEP_SLEEP_FRAME_MS = 100;
  var KEYBOARD_HIT_HALF_WIDTH_RATIO = 0.54;
  var KEYBOARD_HIT_HALF_HEIGHT_RATIO = 0.56;
  var TAIL_PAT_WINDUP_GAP_MS = 260;
  var TAIL_CROSS_BLEND_RATE = 9;
  var KuroCatEngine = class {
    canvas;
    ctx;
    rafId = null;
    idleFrameTimer = null;
    pacingTier = "action";
    directRafPrevMs = 0;
    lastRenderMs = 0;
    lastRenderPerfMs = 0;
    vsyncMs = 16.67;
    vsyncSamples = 0;
    highRefreshHits = 0;
    gameActive = false;
    kbCacheCanvas = null;
    kbCacheKey = "";
    lastActionAt = 0;
    lastAmbientAt = 0;
    lastTime = 0;
    elapsed = 0;
    showKeyBubbles = true;
    privacyMode = false;
    onAfterRender = null;
    catBreed = "black";
    customSkin = null;
    whiteKeyboard = false;
    hideCatForHandover = false;
    pad = new Trackpad();
    padWidth = 80;
    get padDepth() {
      const layout = getKeyboardLayout(this.keyboardLayout);
      const unitWidth = this.kbWidth / layout.totalUnits;
      const unitDepth = this.kbHeight / layout.totalRows;
      return this.padWidth * PAD_DEPTH_RATIO * unitDepth / unitWidth;
    }
    deskWidthScale(y) {
      return 0.995 + 0.08 * y / this.kbHeight;
    }
    get padCenterX() {
      return -(this.kbWidth + this.padWidth) / 2 - 7;
    }
    get padCenterY() {
      return padCenterDepth(this.kbHeight, this.padDepth);
    }
    get padShear() {
      return this.padCenterX * 0.08 / this.kbHeight;
    }
    get padTravel() {
      return this.pad.pressed || this.mouseLeftDown || this.mouseRightDown ? 0.8 : 0;
    }
    setTrackpad(enabled) {
      if (this.pad.enabled === enabled) return;
      this.pad.setEnabled(enabled);
      this.syncLayoutPositions();
      this.wakeAction();
    }
    onTrackpad(points) {
      if (!this.pad.enabled) return;
      const now = performance.now();
      this.pad.setContacts(points, now);
      if (points.length) {
        this.wakeCat(now, "abrupt", false);
        this.lastMouseMoveAt = now;
        this.leftPaw.mode = "mouse";
        this.leftPaw.lastActiveAt = now;
      }
      this.wakeAction();
    }
    padOffset(point = this.pad.target) {
      const p = padPosition(
        point,
        this.keyboardOrientation === "cat",
        this.padWidth * PAD_USABLE,
        this.padDepth * PAD_USABLE
      );
      return {
        x: p.x * this.deskWidthScale(this.padCenterY + p.y) + this.padShear * p.y,
        y: p.y + this.padTravel
      };
    }
    padWorldPoint(point = this.pad.target) {
      const p = this.padOffset(point);
      const c = Math.cos(this.kbTiltRad);
      const s = Math.sin(this.kbTiltRad);
      return {
        x: this.mouseBaseX + p.x * c - p.y * s,
        y: this.mouseBaseY + this.deskHopY + p.x * s + p.y * c
      };
    }
    keyboardLayout = "65";
    keyboardOrientation = "cat";
    tailKeyMode = "smart";
    tailKeyIdSet = new Set(DEFAULT_TAIL_KEY_IDS);
    tailPickerActive = false;
    tailPickerSelection = null;
    tailPickerHoverId = null;
    renderScale = 1;
    chromaKeyBg = null;
    embedded = false;
    dafeiyu = new DaFeiYuRenderer();
    nameTag2d = new CatNameTag2D();
    catTail = {
      heldVks: /* @__PURE__ */ new Set(),
      targetX: 320,
      targetY: 345,
      tipX: 320,
      tipY: 250,
      reach: 0,
      hover: 0,
      tapAt: -1e4,
      patAt: -1e4,
      releaseAt: -1e4,
      impactSquash: 0,
      active: false
    };
    tailCrossLeft = 0;
    privacyClose = 0;
    privacyTypingAt = -1e4;
    lastMouseNX = 0.5;
    hasGlobalScreenCursor = false;
    eyeGazeMode = "screen";
    lastDt = 1 / 60;
    onTreatUpdate = null;
    treatActive = false;
    treatFlavor = "tuna";
    treatPhase = "idle";
    treatAmount = 1;
    treatFedCount = 0;
    treatAutoDemo = false;
    treatAutoStartMs = 0;
    treatSqueezing = false;
    treatHasPointer = false;
    treatPointerClientX = 0;
    treatPointerClientY = 0;
    treatTipX = 310;
    treatTipY = 148;
    treatGoalX = 310;
    treatGoalY = 148;
    treatNearTime = 0;
    treatSwatUntil = -1e4;
    treatSwatSide = 1;
    treatAfterglowUntil = -1e4;
    treatLickAmt = 0;
    treatBlissAmt = 0;
    treatImpatientAmt = 0;
    treatPopScale = 0;
    treatLickPhase = 0;
    treatPawBouncePhase = 0;
    treatSniffPhase = 0;
    treatLastLickCycle = 0;
    treatNextHeartAt = 0;
    treatLastEmitMs = 0;
    syncPrivacyLabel() {
      if (this.privacyMode || this.privacyClose > 0.01) {
        this.wakeAction();
      }
    }
    setPrivacyMode(active) {
      this.wakeAction();
      this.privacyMode = active;
      this.dafeiyu.onPrivacyModeChanged(active);
      if (active) {
        this.dizzyUntil = -1e4;
        this.dizzyAmount = 0;
        this.tailYowlStartAt = -1e4;
        this.tailYowlAmount = 0;
        this.tailYowlWidth = 1;
        this.resetScruffShakeDetector();
        this.heldKeys.clear();
        this.catTail.heldVks.clear();
        this.catTailHeldAt.clear();
        this.catTail.active = false;
        this.bubbles.length = 0;
        for (const anim of this.keyAnims.values()) {
          anim.pressed = false;
          anim.pressAmount = 0;
        }
      }
    }
    onPrivacyTyping() {
      this.privacyTypingAt = performance.now();
      this.wakeAction(this.privacyTypingAt);
      const peekCalm = 1 - Math.max(0, Math.min(1, this.peekAmount));
      if (this.catBreed === "dafeiyu") {
        if (peekCalm > 0.2) this.dafeiyu.onPrivacyTyping();
      } else if (peekCalm > 0.2) {
        this.squashSpring.kick(0.65 * peekCalm);
      }
    }
    setRenderScale(scale) {
      this.renderScale = Math.max(0.2, Math.min(1.5, scale));
      this.wakeAction();
    }
    setChromaKeyBg(hex) {
      const next = typeof hex === "string" && hex.trim() ? hex.trim() : null;
      if (this.chromaKeyBg === next) return;
      this.chromaKeyBg = next;
      this.kbCacheKey = "";
      this.wakeAction();
    }
    // ---- Interactive "喂猫条" (Churu Cat Treat) Public API & 2D Engine ----
    startTreatMode(flavor) {
      if (this.catBreed === "dafeiyu") return;
      if (flavor) {
        this.treatFlavor = flavor;
      }
      const now = performance.now();
      this.wakeAction(now);
      this.lastInputAt = now;
      this.asleep = false;
      this.isCross = false;
      this.annoy = 0;
      this.idleAct = null;
      this.treatActive = true;
      this.treatAmount = 1;
      this.treatPhase = "tracking";
      this.treatNearTime = 0;
      this.treatSwatUntil = -1e4;
      this.treatAfterglowUntil = -1e4;
      this.treatLastLickCycle = Math.floor(this.treatLickPhase / (Math.PI * 2));
      this.treatNextHeartAt = now + 260;
      const mouth = this.getTreatMouth2D();
      this.treatGoalX = mouth.x + 88;
      this.treatGoalY = mouth.y - 12;
      if (this.treatPopScale < 0.05) {
        this.treatTipX = this.treatGoalX;
        this.treatTipY = this.treatGoalY;
      }
      this.emitTreatStatus(true);
    }
    stopTreatMode() {
      const wasActive = this.treatActive || this.treatPhase !== "idle" || this.treatAutoDemo;
      this.treatActive = false;
      this.treatAutoDemo = false;
      this.treatSqueezing = false;
      this.treatHasPointer = false;
      this.treatPhase = "idle";
      this.treatNearTime = 0;
      this.treatSwatUntil = -1e4;
      this.treatAfterglowUntil = -1e4;
      if (wasActive) {
        this.wakeAction();
        this.emitTreatStatus(true);
      }
    }
    setTreatFlavor(flavor) {
      this.treatFlavor = flavor;
      this.wakeAction();
      this.emitTreatStatus(true);
    }
    setTreatPointer(clientX, clientY, squeezing) {
      this.treatPointerClientX = clientX;
      this.treatPointerClientY = clientY;
      this.treatHasPointer = true;
      this.treatSqueezing = Boolean(squeezing);
      if (this.treatActive) {
        this.lastInputAt = performance.now();
        this.wakeAction();
      }
    }
    setTreatAutoDemo(enabled) {
      const next = Boolean(enabled);
      this.treatAutoDemo = next;
      this.treatAutoStartMs = performance.now();
      if (next && (!this.treatActive || this.treatPhase === "idle" || this.treatPhase === "afterglow")) {
        this.startTreatMode(this.treatFlavor);
      }
      this.wakeAction();
      this.emitTreatStatus(true);
    }
    getTreatStatus() {
      return {
        active: this.treatActive,
        phase: this.treatPhase,
        amount: Math.max(0, Math.min(1, this.treatAmount)),
        flavor: this.treatFlavor,
        fedCount: this.treatFedCount,
        autoDemo: this.treatAutoDemo
      };
    }
    emitTreatStatus(force = false) {
      if (!this.onTreatUpdate) return;
      const nowMs = performance.now();
      if (!force && nowMs - this.treatLastEmitMs < 65) return;
      this.treatLastEmitMs = nowMs;
      this.onTreatUpdate(this.getTreatStatus());
    }
    getTreatMouth2D() {
      if (this.catBreed === "dafeiyu") {
        return { x: this.catCenterX, y: this.catTopY + this.catHeight * 0.44 };
      }
      const headPt = this.spinePoint(0.24, Math.sin(this.breathPhase));
      return {
        x: headPt.x + this.faceTurnX * 0.72,
        y: headPt.y + 19
      };
    }
    updateTreatState2D(dt, now) {
      const rate = (k) => 1 - Math.exp(-k * dt);
      if (!this.treatActive) {
        this.treatPopScale += (0 - this.treatPopScale) * rate(14);
        if (this.treatPopScale < 5e-3) this.treatPopScale = 0;
        this.treatLickAmt += (0 - this.treatLickAmt) * rate(14);
        this.treatBlissAmt += (0 - this.treatBlissAmt) * rate(9);
        this.treatImpatientAmt += (0 - this.treatImpatientAmt) * rate(12);
        return;
      }
      if (this.privacyMode || this.peekEdge !== "none") {
        this.stopTreatMode();
        return;
      }
      this.lastInputAt = now;
      const mouth = this.getTreatMouth2D();
      let squeezingNow = this.treatSqueezing;
      if (this.treatAutoDemo) {
        const autoSec = (now - this.treatAutoStartMs) / 1e3;
        if (this.treatPhase === "afterglow") {
          squeezingNow = false;
        } else if (autoSec < 0.85) {
          const u = autoSec / 0.85;
          this.treatGoalX = mouth.x + 92 + Math.sin(u * Math.PI * 2) * 18;
          this.treatGoalY = mouth.y - 12 + Math.cos(u * Math.PI * 2) * 14;
          squeezingNow = false;
        } else if (autoSec < 1.25) {
          const u = Math.max(0, Math.min(1, (autoSec - 0.85) / 0.4));
          const su = u * u * (3 - 2 * u);
          this.treatGoalX = mouth.x + 92 * (1 - su) + 4 * su;
          this.treatGoalY = mouth.y + 2 * (1 - su) + 4 * su;
          squeezingNow = false;
        } else {
          this.treatGoalX = mouth.x + 3 + Math.sin(this.treatLickPhase * 0.25) * 3;
          this.treatGoalY = mouth.y + 4;
          squeezingNow = true;
        }
      } else if (this.treatHasPointer) {
        const rect = this.canvas.getBoundingClientRect();
        if (rect.width > 4 && rect.height > 4) {
          const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
          if (uniformScale > 1e-3) {
            const pxCanvas = (this.treatPointerClientX - rect.left) / rect.width * this.canvas.width;
            const pyCanvas = (this.treatPointerClientY - rect.top) / rect.height * this.canvas.height;
            const lx = (pxCanvas - offsetX) / uniformScale;
            const ly = (pyCanvas - offsetY) / uniformScale;
            this.treatGoalX = Math.max(24, Math.min(this.logicalW - 24, lx));
            this.treatGoalY = Math.max(24, Math.min(this.logicalH - 54, ly));
          }
        }
      }
      const prevPhase = this.treatPhase;
      const dist = Math.hypot(this.treatGoalX - mouth.x, this.treatGoalY - mouth.y);
      const nearMouth = dist < 82;
      if (this.treatPhase === "afterglow") {
        if (now >= this.treatAfterglowUntil) {
          if (this.treatAutoDemo) {
            this.treatAmount = 1;
            this.treatPhase = "tracking";
            this.treatAutoStartMs = now;
            this.treatNearTime = 0;
          } else {
            this.stopTreatMode();
            return;
          }
        }
      } else if (nearMouth && squeezingNow && this.treatAmount > 1e-3) {
        this.treatPhase = "licking";
        this.treatNearTime = 0;
        this.treatSwatUntil = -1e4;
        this.treatGoalX = this.treatGoalX * 0.42 + (mouth.x + 4) * 0.58;
        this.treatGoalY = this.treatGoalY * 0.42 + (mouth.y + 6) * 0.58;
        this.treatAmount = Math.max(0, this.treatAmount - dt * 0.235);
        this.treatLickPhase = (this.treatLickPhase + dt * 15.8) % (Math.PI * 200);
        const lickCycle = Math.floor(this.treatLickPhase / (Math.PI * 2));
        if (lickCycle !== this.treatLastLickCycle) {
          this.treatLastLickCycle = lickCycle;
          catAudio.playTreatLick();
          this.squashSpring.kick(0.35);
        }
        if (now >= this.treatNextHeartAt) {
          this.treatNextHeartAt = now + 360 + Math.random() * 200;
          const side = Math.random() < 0.5 ? -1 : 1;
          this.fxParticles.push({
            kind: "heart",
            x: mouth.x + side * (36 + Math.random() * 14),
            y: mouth.y - 16 + Math.random() * 10,
            vx: side * 10,
            vy: -36 - Math.random() * 12,
            size: 13 + Math.random() * 3,
            createdAt: now,
            lifetime: 1350
          });
        }
        if (this.treatAmount <= 1e-3) {
          this.treatAmount = 0;
          this.treatPhase = "afterglow";
          this.treatAfterglowUntil = now + 2550;
          this.treatFedCount += 1;
          catAudio.playTreatFinish();
          this.squashSpring.kick(-0.85);
          for (const side of [-1, 0, 1]) {
            this.fxParticles.push({
              kind: side === 0 ? "sparkle" : "heart",
              x: mouth.x + side * 38,
              y: mouth.y - 24 - (side === 0 ? 14 : 0),
              vx: side * 24,
              vy: -44,
              size: side === 0 ? 13 : 14,
              createdAt: now,
              lifetime: 1450
            });
          }
          this.emitTreatStatus(true);
        }
      } else if (nearMouth) {
        this.treatNearTime += dt;
        if (this.treatNearTime > 3 && now > this.treatSwatUntil + 1400) {
          this.treatSwatUntil = now + 950;
          this.treatSwatSide = this.treatGoalX < mouth.x ? -1 : 1;
          this.treatNearTime = 1.2;
          catAudio.playTreatSwat();
          this.squashSpring.kick(0.55);
          this.fxParticles.push({
            kind: "sparkle",
            x: this.treatTipX,
            y: this.treatTipY - 12,
            vx: this.treatSwatSide * 18,
            vy: -22,
            size: 11,
            createdAt: now,
            lifetime: 550
          });
        }
        this.treatPhase = now < this.treatSwatUntil ? "impatient" : "approach";
      } else {
        this.treatNearTime = Math.max(0, this.treatNearTime - dt * 1.4);
        this.treatPhase = now < this.treatSwatUntil ? "impatient" : "tracking";
      }
      if (this.treatPhase === "afterglow") {
        this.treatLickPhase = (this.treatLickPhase + dt * 7.8) % (Math.PI * 200);
      } else if (this.treatPhase !== "licking") {
        this.treatPawBouncePhase = (this.treatPawBouncePhase + dt * (this.treatPhase === "approach" ? 9.5 : 6.4)) % (Math.PI * 2);
        this.treatSniffPhase = (this.treatSniffPhase + dt * 13) % (Math.PI * 2);
      }
      const isLicking = this.treatPhase === "licking";
      const isAfterglow = this.treatPhase === "afterglow";
      const isImpatient = this.treatPhase === "impatient";
      this.treatLickAmt += ((isLicking ? 1 : 0) - this.treatLickAmt) * rate(isLicking ? 18 : 12);
      this.treatBlissAmt += ((isLicking || isAfterglow ? 1 : 0) - this.treatBlissAmt) * rate(12);
      this.treatImpatientAmt += ((isImpatient ? 1 : 0) - this.treatImpatientAmt) * rate(16);
      const wantPop = isAfterglow ? 0 : 1;
      this.treatPopScale += (wantPop - this.treatPopScale) * rate(wantPop ? 18 : 14);
      const follow = rate(isLicking ? 24 : 20);
      this.treatTipX += (this.treatGoalX - this.treatTipX) * follow;
      this.treatTipY += (this.treatGoalY - this.treatTipY) * follow;
      if (isImpatient) {
        const swatWave = Math.sin(Math.max(0, Math.min(1, (this.treatSwatUntil - now) / 950)) * Math.PI);
        this.treatTipX += this.treatSwatSide * swatWave * 4.5;
      }
      if (prevPhase !== this.treatPhase || isLicking) {
        this.emitTreatStatus(prevPhase !== this.treatPhase);
      }
    }
    drawTreatStick2D(ctx) {
      if (this.treatPopScale <= 0.01) return;
      const spec = TREAT_FLAVORS[this.treatFlavor];
      const mouth = this.getTreatMouth2D();
      const onLeft = this.treatTipX < mouth.x - 20;
      const angle = onLeft ? Math.PI - 0.56 : 0.56;
      const rem = Math.max(0.08, Math.min(1, this.treatAmount));
      const bodyLen = 28 + rem * 68;
      const isLicking = this.treatPhase === "licking";
      const lickBite = isLicking ? 0.5 + 0.5 * Math.sin(this.treatLickPhase) : 0;
      ctx.save();
      ctx.translate(this.treatTipX, this.treatTipY);
      ctx.scale(this.treatPopScale, this.treatPopScale);
      ctx.rotate(angle);
      if (this.treatAmount > 0.01) {
        const ps = isLicking ? 1.02 + 0.2 * (1 - lickBite) : this.treatSqueezing ? 1.14 : 0.86;
        ctx.save();
        ctx.scale(ps, ps);
        ctx.fillStyle = spec.pureeColor;
        ctx.strokeStyle = "#8d6d4f";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.ellipse(-1.5, 0.4, 7.8, 5.4, -0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = spec.pureeSpeck;
        ctx.globalAlpha = 0.42;
        ctx.beginPath();
        ctx.arc(-3.5, 1.6, 1.1, 0, Math.PI * 2);
        ctx.arc(0.8, -1.2, 0.9, 0, Math.PI * 2);
        ctx.arc(-0.8, 2.2, 0.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = spec.pureeHighlight;
        ctx.beginPath();
        ctx.ellipse(-3.6, -1.8, 2.8, 1.4, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      const foilGrad = ctx.createLinearGradient(4, -9, 4, 9);
      foilGrad.addColorStop(0, "#eef2f6");
      foilGrad.addColorStop(0.5, "#cfd6df");
      foilGrad.addColorStop(1, "#adb6c2");
      ctx.fillStyle = foilGrad;
      ctx.strokeStyle = "#5b6472";
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.moveTo(4, -4.8);
      ctx.lineTo(13, -9.2);
      ctx.lineTo(13, 9.2);
      ctx.lineTo(4, 4.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      const tracePouch = () => {
        ctx.beginPath();
        ctx.moveTo(13, -10.2);
        ctx.lineTo(13 + bodyLen, -12);
        ctx.lineTo(13 + bodyLen, 12);
        ctx.lineTo(13, 10.2);
        ctx.closePath();
      };
      ctx.save();
      tracePouch();
      ctx.clip();
      ctx.fillStyle = spec.pouchBase;
      ctx.fillRect(12, -14, bodyLen + 4, 28);
      ctx.fillStyle = spec.tubePrimary;
      ctx.fillRect(12, -13, 8, 26);
      const splitX = 13 + bodyLen * 0.46;
      const flavorGrad = ctx.createLinearGradient(splitX, -12, splitX, 12);
      flavorGrad.addColorStop(0, spec.tubeLight);
      flavorGrad.addColorStop(0.36, spec.tubePrimary);
      flavorGrad.addColorStop(1, spec.tubeDark);
      ctx.fillStyle = flavorGrad;
      ctx.fillRect(splitX, -14, bodyLen, 28);
      ctx.fillStyle = spec.stripeColor;
      ctx.fillRect(splitX - 2.2, -14, 2.6, 28);
      ctx.fillRect(19.5, -14, 1.8, 28);
      if (bodyLen > 42) {
        const pillCx = (21 + splitX - 2) * 0.5;
        ctx.fillStyle = spec.tubePrimary;
        this.roundRect(ctx, pillCx - 11, -5.2, 22, 10.4, 5);
        ctx.fill();
        ctx.fillStyle = "#fffaf2";
        ctx.font = '700 6.4px "PingFang SC", "Microsoft YaHei", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(spec.shortName.slice(0, 2), pillCx, 0.3);
      }
      ctx.fillStyle = "rgba(255, 255, 255, 0.34)";
      ctx.fillRect(13, -7.8, bodyLen, 3);
      ctx.fillStyle = "rgba(0, 0, 0, 0.10)";
      ctx.fillRect(13, 6.2, bodyLen, 5.8);
      ctx.restore();
      tracePouch();
      ctx.strokeStyle = "#3d3938";
      ctx.lineWidth = 1.45;
      ctx.stroke();
      const rollW = 7.5 + (1 - rem) * 5.2;
      const crimpGrad = ctx.createLinearGradient(12 + bodyLen, -13, 12 + bodyLen, 13);
      crimpGrad.addColorStop(0, "#e8ecf2");
      crimpGrad.addColorStop(0.5, "#cbd2dc");
      crimpGrad.addColorStop(1, "#9fa8b6");
      ctx.fillStyle = crimpGrad;
      ctx.strokeStyle = "#4f5765";
      ctx.lineWidth = 1.35;
      this.roundRect(ctx, 12.5 + bodyLen, -13.2, rollW, 26.4, 3.2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(72, 80, 94, 0.35)";
      ctx.lineWidth = 0.9;
      for (let gy = -9; gy <= 9; gy += 3.6) {
        ctx.beginPath();
        ctx.moveTo(14 + bodyLen, gy);
        ctx.lineTo(11 + bodyLen + rollW, gy);
        ctx.stroke();
      }
      ctx.restore();
    }
    getLogicalSize() {
      return { w: this.logicalW, h: this.logicalH };
    }
    setTailKeyConfig(mode, keyIds) {
      const valid = mode === "custom" || mode === "edge" || mode === "off" ? mode : "smart";
      this.tailKeyMode = valid;
      this.tailKeyIdSet = new Set(
        (Array.isArray(keyIds) ? keyIds : []).map((id) => String(id).trim().toLowerCase()).filter(Boolean)
      );
      if (this.tailKeyMode === "off") {
        this.catTail.active = false;
        this.catTail.heldVks.clear();
        this.catTailHeldAt.clear();
      }
      this.wakeAction();
    }
    setTailPickerActive(active, selection) {
      this.tailPickerActive = Boolean(active);
      this.tailPickerSelection = this.tailPickerActive ? selection ?? null : null;
      if (!this.tailPickerActive) {
        this.tailPickerHoverId = null;
      }
      this.wakeAction();
    }
    setTailPickerHover(specId) {
      if (this.tailPickerHoverId !== specId) {
        this.tailPickerHoverId = specId;
        this.wakeAction();
      }
    }
    getTailTargetPoint(spec) {
      if (spec.id === "space") {
        const isCatFacing = this.keyboardOrientation === "cat";
        const spaceU = isCatFacing ? spec.uStart + spec.uWidth * 0.24 : spec.uStart + spec.uWidth * 0.76;
        const rY = spec.rowY ?? spec.row;
        return this.clampToKeyboardSurface(this.projectKeyboardPoint(spaceU, rY + 0.5));
      }
      return this.clampToKeyboardSurface(this.getKeyWorldCenter(spec));
    }
    previewTailTap(specId) {
      const layout = getKeyboardLayout(this.keyboardLayout);
      const spec = layout.keys.find((k) => k.id === specId);
      if (!spec) return;
      const now = performance.now();
      this.wakeCat(now);
      const anim = this.keyAnims.get(spec.id);
      if (anim) {
        anim.pressAmount = 1;
        anim.lastHitAt = now;
      }
      const targetPt = this.getTailTargetPoint(spec);
      if (this.catBreed === "dafeiyu") {
        this.dafeiyu.triggerTailPreview(targetPt, this.buildDaFeiYuLayout());
        return;
      }
      if (!this.catTail.active && this.catTail.reach < 0.08) {
        const hipRight = this.spinePoint(0.84, 0);
        this.catTail.tipX = hipRight.x + 126;
        this.catTail.tipY = hipRight.y - 37;
      }
      this.catTail.active = true;
      this.catTail.targetX = targetPt.x;
      this.catTail.targetY = targetPt.y;
      this.catTail.tapAt = now;
      this.catTail.patAt = now;
      this.catTail.releaseAt = now + 220;
      this.catTail.impactSquash = 1;
      this.kbBounce = Math.min(1, this.kbBounce + 0.35);
      this.squashSpring.kick(0.9);
    }
    getViewportTransform() {
      const cw = this.canvas.width;
      const ch = this.canvas.height;
      if (this.embedded) {
        const baseFit = Math.min(cw * 0.86 / this.logicalW, ch * 0.86 / this.logicalH);
        const effectiveMul = this.renderScale <= 1 ? this.renderScale : 1 + (this.renderScale - 1) * 0.3;
        const uniformScale = baseFit * effectiveMul;
        const drawW = this.logicalW * uniformScale;
        const drawH = this.logicalH * uniformScale;
        return {
          offsetX: (cw - drawW) * 0.5,
          offsetY: (ch - drawH) * 0.52,
          uniformScale
        };
      }
      const parent = this.canvas.parentElement;
      const stageCssW = Math.max(
        1,
        parent?.clientWidth || this.canvas.clientWidth || window.innerWidth
      );
      return computeDesktop2DViewportTransform({
        canvasWidth: cw,
        canvasHeight: ch,
        stageCssWidth: stageCssW,
        logicalWidth: this.logicalW,
        logicalHeight: this.logicalH,
        renderScale: this.renderScale
      });
    }
    getKeyboardClientBounds() {
      const rect = this.canvas.getBoundingClientRect();
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      const scaleX = rect.width / this.canvas.width;
      const scaleY = rect.height / this.canvas.height;
      const sin = Math.abs(Math.sin(this.kbTiltRad));
      const cos = Math.abs(Math.cos(this.kbTiltRad));
      const halfWidth = this.kbWidth * KEYBOARD_HIT_HALF_WIDTH_RATIO;
      const halfHeight = this.kbHeight * KEYBOARD_HIT_HALF_HEIGHT_RATIO;
      const boundX = (halfWidth * cos + halfHeight * sin) * uniformScale;
      const boundY = (halfWidth * sin + halfHeight * cos) * uniformScale;
      const centerX = offsetX + this.kbCenterX * uniformScale;
      const centerY = offsetY + this.kbCenterY * uniformScale;
      return new DOMRect(
        rect.left + (centerX - boundX) * scaleX,
        rect.top + (centerY - boundY) * scaleY,
        2 * boundX * scaleX,
        2 * boundY * scaleY
      );
    }
    hitTestKeyAtClientPoint(clientX, clientY) {
      if (!this.tailPickerActive && (this.privacyMode || this.gamepadActive || this.peekAmount > 0.35 || this.isDragging)) {
        return null;
      }
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return null;
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      const canvasX = (clientX - rect.left) * scaleX;
      const canvasY = (clientY - rect.top) * scaleY;
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      if (uniformScale <= 1e-3) return null;
      const lx = (canvasX - offsetX) / uniformScale;
      const ly = (canvasY - offsetY) / uniformScale;
      const dx = lx - this.kbCenterX;
      const dy = ly - (this.kbCenterY + this.kbBounce * 1.1 + this.deskHopY);
      const cos = Math.cos(-this.kbTiltRad);
      const sin = Math.sin(-this.kbTiltRad);
      const kx = dx * cos - dy * sin;
      const ky = dx * sin + dy * cos;
      const padX = 7;
      const padY = 6;
      const innerW = this.kbWidth - padX * 2;
      const innerH = this.kbHeight - padY * 2;
      if (Math.abs(kx) > this.kbWidth * KEYBOARD_HIT_HALF_WIDTH_RATIO || Math.abs(ky) > this.kbHeight * KEYBOARD_HIT_HALF_HEIGHT_RATIO) {
        return null;
      }
      const layout = getKeyboardLayout(this.keyboardLayout);
      const isCatFacing = this.keyboardOrientation === "cat";
      const isCompactWide = this.keyboardLayout === "108" || this.keyboardLayout === "98";
      const rowH = innerH / layout.totalRows;
      const unitW = innerW / layout.totalUnits;
      const gap = isCompactWide ? 0.85 : 0.9;
      const hitPad = 0.75;
      for (const key of layout.keys) {
        const rY = key.rowY ?? key.row;
        const rSpan = key.rowSpan ?? 1;
        const screenRowTop = isCatFacing ? layout.totalRows - (rY + rSpan) : rY;
        const screenUStart = isCatFacing ? layout.totalUnits - (key.uStart + key.uWidth) : key.uStart;
        const rowCenterFrac = (screenRowTop + rSpan * 0.5) / layout.totalRows;
        const depthScale = 0.94 + rowCenterFrac * 0.09;
        const rawX = -innerW / 2 + screenUStart * unitW + gap * 0.5;
        const rawW = key.uWidth * unitW - gap;
        const x = rawX * depthScale;
        const w = rawW * depthScale;
        const y = -innerH / 2 + screenRowTop * rowH + gap * 0.5;
        const h = rSpan * rowH - gap - 0.8;
        if (kx >= x - hitPad && kx <= x + w + hitPad && ky >= y - hitPad && ky <= y + h + hitPad) {
          return key;
        }
      }
      return null;
    }
    clientToLogical(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return null;
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      const canvasX = (clientX - rect.left) * scaleX;
      const canvasY = (clientY - rect.top) * scaleY;
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      if (uniformScale <= 1e-3) return null;
      const rawX = (canvasX - offsetX) / uniformScale;
      const rawY = (canvasY - offsetY) / uniformScale;
      if (this.peekAmount > 0.01) {
        const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
        const dx = rawX - (pivotX + tx);
        const dy = rawY - (pivotY + ty);
        const cos = Math.cos(-rot);
        const sin = Math.sin(-rot);
        return {
          x: pivotX + dx * cos - dy * sin,
          y: pivotY + dx * sin + dy * cos
        };
      }
      return { x: rawX, y: rawY };
    }
    setPeekEdge(edge) {
      const next = edge === "left" || edge === "right" ? edge : "none";
      const hadPreview = this.peekPreviewEdge !== "none";
      this.peekPreviewEdge = "none";
      if (next !== this.peekEdge) {
        this.peekEdge = next;
        if (next !== "none") {
          this.peekVisualEdge = next;
          this.isCross = false;
          this.annoy = 0;
          this.idleAct = null;
          this.asleep = false;
          this.peekSpring.kick(1.4);
        } else {
          this.squashSpring.kick(2.6);
          catAudio.playSoftLand();
        }
        this.wakeAction();
      } else if (hadPreview) {
        this.wakeAction();
      }
    }
    /** Live drag preview: cat preemptively tucks desk & peeks its head while still dragged at a screen edge (Option 2, no neon bar!). */
    setPeekPreview(edge) {
      const next = edge === "left" || edge === "right" ? edge : "none";
      if (next !== this.peekPreviewEdge) {
        this.peekPreviewEdge = next;
        if (next !== "none") {
          this.peekVisualEdge = next;
          this.earPerkSpring.kick(1.6);
        }
        this.wakeAction();
      }
    }
    getPeekEdge() {
      return this.peekEdge;
    }
    getDafeiyuPivotX() {
      return this.keyboardLayout === "108" ? 268 : this.keyboardLayout === "98" ? 232 : 192;
    }
    computePeekTransform2D() {
      const p = Math.max(0, Math.min(1, this.peekAmount));
      const isDafeiyu = this.catBreed === "dafeiyu";
      const headY = this.catTopY + 0.24 * this.catHeight;
      const pivotX = isDafeiyu ? this.getDafeiyuPivotX() : this.catCenterX;
      const pivotY = isDafeiyu ? 176 : headY;
      if (p <= 1e-3) {
        return { tx: 0, ty: 0, rot: 0, pivotX, pivotY };
      }
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      const s = Math.max(1e-3, uniformScale);
      const leftEdge = -offsetX / s;
      const rightEdge = (this.canvas.width - offsetX) / s;
      const topEdge = -offsetY / s;
      const bottomEdge = (this.canvas.height - offsetY) / s;
      const midY = (topEdge + bottomEdge) * 0.5;
      const extraPop = this.peekHover * 14;
      const edgeInset = isDafeiyu ? 64 : 44;
      const tiltRad = isDafeiyu ? 1.18 : 1.28;
      let goalTx = 0;
      let goalTy = 0;
      let goalRot = 0;
      if (this.peekVisualEdge === "left") {
        goalTx = leftEdge + edgeInset + extraPop - pivotX;
        goalTy = midY - pivotY;
        goalRot = tiltRad;
      } else {
        goalTx = rightEdge - edgeInset - extraPop - pivotX;
        goalTy = midY - pivotY;
        goalRot = -tiltRad;
      }
      return {
        tx: goalTx * p,
        ty: goalTy * p,
        rot: goalRot * p,
        pivotX,
        pivotY
      };
    }
    /** Transform a cat-local logical point into visible viewport CSS pixels (accounts for peek edge transform). */
    logicalToCssPoint(lx, ly) {
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return null;
      let vx = lx;
      let vy = ly;
      if (this.peekAmount > 0.01) {
        const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
        const dx = lx - pivotX;
        const dy = ly - pivotY;
        const cos = Math.cos(rot);
        const sin = Math.sin(rot);
        vx = pivotX + tx + dx * cos - dy * sin;
        vy = pivotY + ty + dx * sin + dy * cos;
      }
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      const cx = offsetX + vx * uniformScale;
      const cy = offsetY + vy * uniformScale;
      return {
        x: cx / Math.max(1, this.canvas.width) * rect.width,
        y: cy / Math.max(1, this.canvas.height) * rect.height
      };
    }
    getCatHitZonesLogical() {
      if (this.catBreed === "dafeiyu") {
        const pivotX = this.getDafeiyuPivotX();
        return {
          nose: { x: pivotX, y: 204, rx: 18, ry: 15 },
          chin: { x: pivotX, y: 232, rx: 32, ry: 18 },
          head: { x: pivotX, y: 176, rx: 94, ry: 104 },
          body: { x: pivotX, y: 288, rx: 74, ry: 60 },
          tailPts: []
        };
      }
      const breath = Math.sin(this.breathPhase) * (1 + this.sleepAmount * 0.65);
      const headPt = this.spinePoint(0.24, breath);
      const wShift = this.faceTurnX * 0.72;
      const cos = Math.cos(this.headTilt);
      const sin = Math.sin(this.headTilt);
      const rotHead = (lx, ly) => ({
        x: headPt.x + lx * cos - ly * sin,
        y: headPt.y + lx * sin + ly * cos
      });
      const noseC = rotHead(wShift, 11);
      const chinC = rotHead(wShift * 0.75, 41);
      const headC = rotHead(0, -14);
      const torsoC = this.spinePoint(0.72, breath);
      return {
        nose: { x: noseC.x, y: noseC.y, rx: 34, ry: 28 },
        chin: { x: chinC.x, y: chinC.y, rx: 35, ry: 19 },
        head: { x: headC.x, y: headC.y, rx: 58, ry: 38 },
        body: { x: torsoC.x, y: torsoC.y, rx: 68, ry: 56 },
        tailPts: this.liveTailCurvePts
      };
    }
    hitTestCatZoneLogical(lx, ly) {
      if (this.catBreed === "dafeiyu") {
        if (this.peekAmount > 0.35) {
          const pivotX = this.getDafeiyuPivotX();
          const pivotY = 176;
          const dx = (lx - pivotX) / 94;
          const dy = (ly - pivotY) / 104;
          if (dx * dx + dy * dy <= 1) {
            return "head";
          }
        }
        return null;
      }
      const z = this.getCatHitZonesLogical();
      const inEllipse = (c) => {
        const dx = (lx - c.x) / c.rx;
        const dy = (ly - c.y) / c.ry;
        return dx * dx + dy * dy <= 1;
      };
      if (inEllipse(z.nose)) return "nose";
      if (this.peekAmount < 0.55 && z.tailPts.length > 0) {
        const hitPts = (pts, rad) => {
          for (let i = 0; i < pts.length; i++) {
            const pt = pts[i];
            if (Math.hypot(lx - pt.x, ly - pt.y) <= rad) return true;
            if (i > 0) {
              const prev = pts[i - 1];
              const dx = pt.x - prev.x;
              const dy = pt.y - prev.y;
              const lenSq = dx * dx + dy * dy;
              const proj = lenSq > 1e-4 ? Math.max(0, Math.min(1, ((lx - prev.x) * dx + (ly - prev.y) * dy) / lenSq)) : 0;
              if (Math.hypot(lx - (prev.x + dx * proj), ly - (prev.y + dy * proj)) <= rad) return true;
            }
          }
          return false;
        };
        if (hitPts(z.tailPts, 36) || this.tailLastPokePts.length > 0 && performance.now() - this.tailLastPokeAt < 3e3 && hitPts(this.tailLastPokePts, 42)) {
          return "tail";
        }
      }
      if (inEllipse(z.chin)) return "chin";
      if (inEllipse(z.head)) return "head";
      if (inEllipse(z.body)) return "body";
      return null;
    }
    hitTestCatZoneAtClientPoint(clientX, clientY) {
      const pt = this.clientToLogical(clientX, clientY);
      if (!pt) return null;
      return this.hitTestCatZoneLogical(pt.x, pt.y);
    }
    setNameTag(config) {
      this.nameTag2d.setConfig(config);
      this.wakeAction();
    }
    getNameTagConfig() {
      return this.nameTag2d.getConfig();
    }
    hitTestNameTagAtClientPoint(clientX, clientY) {
      const pt = this.clientToLogical(clientX, clientY);
      if (!pt) return false;
      return this.nameTag2d.hitTestLogical(pt.x, pt.y);
    }
    callCatByName() {
      if (this.privacyMode) return;
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.squashSpring.kick(2);
      this.earTwitchLeft = 1;
      this.earTwitchRight = 0.85;
      this.curiousUntil = now + 2800;
      this.nameTag2d.triggerGlint();
      this.nameTag2d.kick(1.15);
      const head = this.spinePoint(0.2, 0);
      for (const s of [-1, 1]) {
        this.fxParticles.push({
          kind: "heart",
          x: head.x + s * 42,
          y: head.y - 34,
          vx: s * 14,
          vy: -42,
          size: 13,
          createdAt: now,
          lifetime: 1050
        });
        this.fxParticles.push({
          kind: "sparkle",
          x: head.x - s * 54,
          y: head.y - 16,
          vx: -s * 8,
          vy: -24,
          size: 11,
          createdAt: now,
          lifetime: 780
        });
      }
      this.wakeAction();
    }
    onCatTapAtClientPoint(clientX, clientY) {
      const zone = this.hitTestCatZoneAtClientPoint(clientX, clientY);
      if (!zone || this.privacyMode) return zone;
      this.applyRemoteTap(zone);
      return zone;
    }
    applyRemoteTap(zone) {
      if (!zone || this.privacyMode) return;
      if (zone === "tail") {
        this.triggerTailPokeDemo();
      } else if (zone === "nose" || zone === "head" || zone === "chin") {
        if (this.catBreed === "dafeiyu") {
          this.wakeCat(performance.now(), "gentle");
          this.petEnergy = Math.max(this.petEnergy, 0.72);
          this.squashSpring.kick(1.2);
          this.wakeAction();
        } else {
          this.triggerBoopDemo();
        }
      } else if (zone === "body") {
        this.wakeCat(performance.now(), "gentle");
        this.squashSpring.kick(1.8);
        if (Math.random() < 0.5) this.earTwitchLeft = 1;
        else this.earTwitchRight = 1;
        this.wakeAction();
      }
    }
    applyRemotePet(zone, _petX = 0) {
      if (this.privacyMode) return;
      const now = performance.now();
      if (zone === "chin" && this.catBreed !== "dafeiyu") {
        this.chinScratchEnergy = Math.min(1.4, Math.max(this.chinScratchEnergy + 0.42, 0.92));
        this.nextHeartAt = Math.min(this.nextHeartAt, now + 140);
      } else {
        this.petEnergy = Math.min(1, Math.max(this.petEnergy + 0.34, 0.72));
        if (this.petEnergy > 0.55) {
          this.hadHeartyPet = true;
        }
      }
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.wakeAction(now);
    }
    setDragging(dragging, velX = 0) {
      const now = performance.now();
      const wasActive = this.isDragging || now < this.scruffDemoUntil;
      this.isDragging = Boolean(dragging);
      if (dragging) {
        this.scruffDemoUntil = -1e4;
        this.wakeCat(now, "gentle");
        this.wakeAt = -1e4;
        this.isCross = false;
        this.annoy = 0;
        this.idleAct = null;
        this.curiousUntil = -1e4;
        this.tailYowlStartAt = -1e4;
        this.tailYowlAmount = 0;
        this.tailYowlWidth = 1;
        this.scruffDragVelX = Math.max(-2.8, Math.min(2.8, velX));
        if (!wasActive) {
          this.resetScruffShakeDetector();
          this.scruffSpring.kick(2.6);
          this.scruffSwingSpring.kick((Math.random() < 0.5 ? -1 : 1) * 1.9);
        }
        this.wakeAction(now);
      } else {
        this.scruffDemoUntil = -1e4;
        this.scruffDragVelX = 0;
        this.resetScruffShakeDetector();
        if (wasActive && this.scruffAmount > 0.22) {
          this.onScruffLand(now);
        }
        this.wakeAction(now);
      }
    }
    updateDragVelocity(velX, velY = 0) {
      if (!this.isDragging) return;
      const clampedX = Math.max(-2.8, Math.min(2.8, velX));
      const clampedY = Math.max(-2.8, Math.min(2.8, velY));
      this.scruffDragVelX = this.scruffDragVelX * 0.4 + clampedX * 0.6;
      this.scruffSwingSpring.kick(-clampedX * 2.1);
      if (this.catBreed !== "dafeiyu" && !this.privacyMode) {
        this.recordScruffShake(clampedX, clampedY, performance.now());
      }
      this.wakeAction();
    }
    resetScruffShakeDetector() {
      this.scruffShakeXDir = 0;
      this.scruffShakeXOpp = 0;
      this.scruffShakeXTimes = [];
      this.scruffShakeYDir = 0;
      this.scruffShakeYOpp = 0;
      this.scruffShakeYTimes = [];
      this.scruffShakeLastAt = -1e4;
    }
    recordScruffShake(velX, velY, now) {
      if (now - this.scruffShakeLastAt > 700) {
        this.scruffShakeXDir = 0;
        this.scruffShakeXOpp = 0;
        this.scruffShakeYDir = 0;
        this.scruffShakeYOpp = 0;
      }
      this.scruffShakeLastAt = now;
      const checkAxis = (vel, dir, opp, times) => {
        const mag = Math.abs(vel);
        if (mag < 0.08) return { dir, opp, times, triggered: false };
        const sign = vel > 0 ? 1 : -1;
        if (dir === 0) {
          const nextOpp2 = opp + mag;
          if (nextOpp2 >= 0.8) return { dir: sign, opp: 0, times, triggered: false };
          return { dir: 0, opp: nextOpp2, times, triggered: false };
        }
        if (sign === dir) {
          return { dir, opp: Math.max(0, opp - mag * 0.5), times, triggered: false };
        }
        const nextOpp = opp + mag;
        if (nextOpp >= 1.15) {
          const lastTs = times.length > 0 ? times[times.length - 1] : -1e4;
          const recent = times.filter((ts) => now - ts <= 2400);
          if (now - lastTs >= 90) {
            recent.push(now);
          }
          const triggered = recent.length >= 3;
          return {
            dir: sign,
            opp: 0,
            times: triggered ? recent.slice(-2) : recent,
            triggered
          };
        }
        return { dir, opp: nextOpp, times, triggered: false };
      };
      const rx = checkAxis(velX, this.scruffShakeXDir, this.scruffShakeXOpp, this.scruffShakeXTimes);
      this.scruffShakeXDir = rx.dir;
      this.scruffShakeXOpp = rx.opp;
      this.scruffShakeXTimes = rx.times;
      const ry = checkAxis(velY, this.scruffShakeYDir, this.scruffShakeYOpp, this.scruffShakeYTimes);
      this.scruffShakeYDir = ry.dir;
      this.scruffShakeYOpp = ry.opp;
      this.scruffShakeYTimes = ry.times;
      if (rx.triggered || ry.triggered) {
        this.triggerDizzyDemo(3800);
        this.onInteractionSync?.({ kind: "emotion", emotion: "dizzy", source: "desktop" });
      }
    }
    onScruffLand(now) {
      this.wakeAction(now);
      if (now < this.dizzyUntil) {
        this.dizzyUntil = Math.max(this.dizzyUntil, now + 2800);
      }
      this.squashSpring.kick(4.6);
      this.deskHopSpring.kick(-16);
      catAudio.playSoftLand();
      const basePt = this.spinePoint(1, 0);
      for (const s of [-1, 1]) {
        this.fxParticles.push({
          kind: "dust",
          x: basePt.x + s * 44,
          y: basePt.y - 2,
          vx: s * 42,
          vy: -16 - Math.random() * 10,
          size: 6.2,
          createdAt: now,
          lifetime: 440
        });
      }
    }
    getStateSummary() {
      const now = performance.now();
      const previewActive = this.peekPreviewEdge !== "none";
      const scruffActive = !previewActive && (this.isDragging || now < this.scruffDemoUntil || this.scruffAmount > 0.35);
      let mood = "\u5E73\u9759\u5F85\u673A \u{1F43E}";
      if (this.privacyMode) mood = "\u9690\u79C1\u9632\u5077\u7AA5 \u{1F648}";
      else if (previewActive) {
        mood = this.peekVisualEdge === "left" ? "\u677E\u624B\u8D34\u5DE6\u8FB9\u5077\u770B \u{1F440}" : "\u677E\u624B\u8D34\u53F3\u8FB9\u5077\u770B \u{1F440}";
      } else if (this.dizzyAmount > 0.15) mood = "\u88AB\u6643\u6655\u5566 \u{1F635}\u200D\u{1F4AB}";
      else if (scruffActive) mood = "\u88AB\u62CE\u8D77\u540E\u9888\u76AE \u{1FAF3}";
      else if (this.peekAmount > 0.45) {
        mood = this.peekVisualEdge === "left" ? "\u5DE6\u4FA7\u8D34\u8FB9\u5077\u770B \u{1F440}" : "\u53F3\u4FA7\u8D34\u8FB9\u5077\u770B \u{1F440}";
      } else if (this.boopAmount > 0.15) mood = "\u6233\u9F3B\u5934\u6597\u9E21\u773C \u{1F927}";
      else if (this.isCross) mood = "\u751F\u6C14\u98DE\u673A\u8033 \u{1F4A2}";
      else if (this.tailGlanceAmount > 0.25) mood = "\u88AB\u6233\u5C3E\u5DF4\u8B66\u60D5 \u26A1";
      else if (this.chinAmount > 0.25) mood = "\u6320\u4E0B\u5DF4\u8D85\u4EAB\u53D7 \u{1F49B}";
      else if (this.sleepAmount > 0.5) mood = "\u6253\u778C\u7761 Zzz";
      else if (this.idleAct?.kind === "doze") mood = "\u70B9\u5934\u9493\u9C7C\u72AF\u56F0 \u{1F635}\u200D\u{1F4AB}";
      else if (this.idleAct?.kind === "yawn") mood = "\u6253\u54C8\u6B20 \u{1F971}";
      else if (this.idleAct?.kind === "stretch") mood = "\u4F38\u5927\u61D2\u8170 \u{1F431}";
      else if (this.idleAct?.kind === "groom") mood = "\u8214\u722A\u6D17\u8138 \u{1F43E}";
      else if (this.idleAct?.kind === "knead") mood = "\u952E\u76D8\u8E29\u5976 \u{1F35E}";
      else if (now < this.curiousUntil) mood = "\u597D\u5947\u5927\u5706\u77B3 \u2728";
      else if (this.squintAmount > 0.35) mood = "\u6478\u5934\u547C\u565C\u4E2D \u{1F49B}";
      return { mood, activeIdle: this.idleAct?.kind ?? null, peekEdge: this.peekEdge };
    }
    shouldUseTailForKey(spec, targetPoint, activelyMousing, prevAnyKeyAt, now) {
      if (this.tailKeyMode === "off") return false;
      if (this.tailKeyMode === "custom") {
        return this.tailKeyIdSet.has(spec.id);
      }
      if (this.tailKeyMode === "edge") {
        if (EDGE_PROTECTED_WASD_IDS.has(spec.id)) return false;
        const edgeThresholdX = this.keyboardLayout === "108" ? this.kbCenterX + this.kbWidth * 0.22 : this.keyboardLayout === "98" ? this.kbCenterX + this.kbWidth * 0.26 : this.kbCenterX + this.kbWidth * 0.34;
        return targetPoint.x >= edgeThresholdX;
      }
      let leftHeld = 0;
      let rightHeld = 0;
      let rightBusy = false;
      if (this.catBreed === "dafeiyu") {
        const busy = this.dafeiyu.getHandBusyState(now);
        leftHeld = busy.leftHeld;
        rightHeld = busy.rightHeld;
        rightBusy = busy.rightBusy;
      } else {
        for (const h of this.heldKeys.values()) {
          if (h.side === "left") leftHeld += 1;
          else rightHeld += 1;
        }
        rightBusy = rightHeld > 0 || this.rightPaw.mode === "poke" && now - this.rightPaw.lastActiveAt < 135;
      }
      const thirdHandBusy = activelyMousing && rightBusy || leftHeld > 0 && rightHeld > 0 || leftHeld + rightHeld >= 2;
      if (thirdHandBusy) return true;
      if ((spec.id === "enter" || spec.id === "np_ent") && (this.typingEnergy > 0.24 || now - prevAnyKeyAt < 450 && this.recentKeyTimes.length >= 2)) {
        return true;
      }
      return false;
    }
    syncLayoutPositions() {
      const isBigFish = this.catBreed === "dafeiyu";
      if (this.keyboardLayout === "108") {
        this.logicalW = 540;
        this.logicalH = 456;
        this.catCenterX = 278;
        this.catTopY = 66;
        this.catBaseY = 292;
        this.kbCenterX = 290;
        this.kbCenterY = 356;
        this.kbWidth = 398;
        this.kbHeight = 96;
        this.kbTiltRad = 2.4 * Math.PI / 180;
        this.mouseBaseX = isBigFish ? 54 : 46;
        this.mouseBaseY = isBigFish ? 332 : 342;
      } else if (this.keyboardLayout === "98") {
        this.logicalW = 480;
        this.logicalH = 450;
        this.catCenterX = 238;
        this.catTopY = 74;
        this.catBaseY = 300;
        this.kbCenterX = isBigFish ? 264 : 254;
        this.kbCenterY = 355;
        this.kbWidth = 342;
        this.kbHeight = 96;
        this.kbTiltRad = 2.8 * Math.PI / 180;
        this.mouseBaseX = isBigFish ? 62 : 50;
        this.mouseBaseY = isBigFish ? 328 : 338;
      } else {
        this.logicalW = 420;
        this.logicalH = 440;
        this.catCenterX = 196;
        this.catTopY = 82;
        this.catBaseY = 308;
        this.kbCenterX = isBigFish ? 234 : 214;
        this.kbCenterY = 353;
        this.kbWidth = 266;
        this.kbHeight = this.keyboardLayout === "macbook" ? 88 : 74;
        this.kbTiltRad = 3.4 * Math.PI / 180;
        this.mouseBaseX = isBigFish ? 72 : 54;
        this.mouseBaseY = isBigFish ? 322 : 334;
      }
      if (!this.mouseVisible && !this.tabletActive) {
        this.kbCenterX = this.logicalW * 0.5;
        this.catCenterX = isBigFish ? this.logicalW * 0.5 : this.logicalW * 0.5 - 6;
      } else if (this.pad.enabled && !this.tabletActive) {
        this.kbCenterX += 24;
        const x = this.padCenterX * this.deskWidthScale(this.padCenterY);
        const y = this.padCenterY;
        const c = Math.cos(this.kbTiltRad);
        const s = Math.sin(this.kbTiltRad);
        this.mouseBaseX = this.kbCenterX + c * x - s * y;
        this.mouseBaseY = this.kbCenterY + s * x + c * y;
      }
      this.peekTransform = this.computePeekTransform2D();
    }
    resolveAppearance(breedId, skin) {
      if (breedId === "dafeiyu") {
        return { breed: "dafeiyu", customSkin: null, species: "other" };
      }
      if ((breedId === "black" || breedId === "ragdoll") && (!skin || skin.builtin)) {
        return { breed: breedId, customSkin: null, species: "cat" };
      }
      if (skin) {
        const resolved = resolveCustomSkin(skin);
        return { breed: "black", customSkin: resolved, species: "cat" };
      }
      return { breed: "black", customSkin: null, species: "cat" };
    }
    setHideCatForHandover(hide) {
      this.hideCatForHandover = hide;
    }
    setCatAppearance(breedId, skin) {
      if (breedId !== "dafeiyu" && this.catBreed === "dafeiyu") {
        this.dafeiyu.releaseSprites();
      }
      const resolved = this.resolveAppearance(breedId, skin);
      this.catBreed = resolved.breed;
      this.customSkin = resolved.customSkin;
      if (resolved.breed === "dafeiyu") {
        catAudio.setPurrIntensity(0);
        if (this.treatActive) {
          this.stopTreatMode();
        }
      }
      this.syncLayoutPositions();
      this.wakeAction();
    }
    setHeadphones(active) {
      const next = Boolean(active);
      if (next !== this.headphonesOn) {
        this.headphonesOn = next;
        if (next) {
          this.headsetSpring.v += 2.2;
        }
        this.wakeAction();
      }
    }
    setTabletActive(active) {
      const next = Boolean(active);
      if (next !== this.tabletActive) {
        this.tabletActive = next;
        if (!next) {
          this.tabletStrokes.length = 0;
          this.tabletWasDrawing = false;
        }
        this.wakeAction();
      }
    }
    setMouseVisible(visible) {
      const next = Boolean(visible);
      if (this.mouseVisible === next) return;
      this.mouseVisible = next;
      if (!next) {
        this.mouseLeftDown = false;
        this.mouseRightDown = false;
        this.mouseMiddleDown = false;
        this.mouseLeftPress = 0;
        this.mouseRightPress = 0;
        this.mouseMiddlePress = 0;
        this.mouseScrollFlash = 0;
        this.lastMouseMoveAt = -1e4;
        this.lastMouseClickAt = -1e4;
        this.mouseBadges.length = 0;
        if (this.leftPaw.mode === "mouse") {
          this.leftPaw.mode = "idle";
        }
      }
      this.syncLayoutPositions();
      this.wakeAction();
    }
    setGamepadActive(active) {
      const next = Boolean(active);
      if (next !== this.gamepadActive) {
        this.gamepadActive = next;
        if (!next) {
          this.gpTarget = { lx: 0, ly: 0, rx: 0, ry: 0, lt: 0, rt: 0, buttons: 0 };
          this.gpInputLive = false;
          this.gpLastButtons = 0;
          this.gpLastLtActive = false;
          this.gpLastRtActive = false;
          this.gpBounce = 0;
          this.gpTapL = 0;
          this.gpTapR = 0;
          this.gpTailWasActive = false;
          if (this.catTail.heldVks.size === 0) {
            this.catTail.active = false;
          }
        } else {
          this.squashSpring.kick(1.2);
        }
        this.wakeAction();
      }
    }
    onGamepadState(state) {
      const lx = Math.max(-1, Math.min(1, Number(state.lx) || 0));
      const ly = Math.max(-1, Math.min(1, Number(state.ly) || 0));
      const rx = Math.max(-1, Math.min(1, Number(state.rx) || 0));
      const ry = Math.max(-1, Math.min(1, Number(state.ry) || 0));
      const lt = Math.max(0, Math.min(1, Number(state.lt) || 0));
      const rt = Math.max(0, Math.min(1, Number(state.rt) || 0));
      const buttons = (Number(state.buttons) || 0) & 65535;
      this.gpTarget = { active: state.active, lx, ly, rx, ry, lt, rt, buttons };
      const hasInput = buttons !== 0 || Math.abs(lx) >= 0.04 || Math.abs(ly) >= 0.04 || Math.abs(rx) >= 0.04 || Math.abs(ry) >= 0.04 || lt >= 0.04 || rt >= 0.04;
      this.gpInputLive = hasInput;
      const newlyPressed = buttons & ~this.gpLastButtons;
      const ltNow = lt > 0.18;
      const rtNow = rt > 0.18;
      const ltNew = ltNow && !this.gpLastLtActive;
      const rtNew = rtNow && !this.gpLastRtActive;
      this.gpLastButtons = buttons;
      this.gpLastLtActive = ltNow;
      this.gpLastRtActive = rtNow;
      if ((newlyPressed & (GAMEPAD_BTN.A | GAMEPAD_BTN.B | GAMEPAD_BTN.X | GAMEPAD_BTN.Y | GAMEPAD_BTN.RB)) !== 0 || rtNew) {
        this.gpTapL = 1;
        this.gpBounce = Math.min(1, this.gpBounce + 0.55);
        this.leftPaw.impactSquash = Math.max(this.leftPaw.impactSquash, 0.72);
      }
      if ((newlyPressed & (GAMEPAD_BTN.UP | GAMEPAD_BTN.DOWN | GAMEPAD_BTN.LEFT | GAMEPAD_BTN.RIGHT | GAMEPAD_BTN.LB)) !== 0 || ltNew) {
        this.gpTapR = 1;
        this.gpBounce = Math.min(1, this.gpBounce + 0.55);
        this.rightPaw.impactSquash = Math.max(this.rightPaw.impactSquash, 0.72);
      }
      if (hasInput) {
        const now = performance.now();
        this.gpLastInputAt = now;
        this.wakeCat(now, "gentle");
        if (newlyPressed !== 0 || ltNew || rtNew) {
          this.squashSpring.kick(0.75);
        }
        this.wakeAction(now);
      }
    }
    setKeyboardConfig(layout, orientation, white = false) {
      this.whiteKeyboard = white && layout === "macbook";
      const nextLayout = normalizeKeyboardLayout(layout);
      const nextOrientation = orientation === "viewer" ? "viewer" : "cat";
      const layoutChanged = this.keyboardLayout !== nextLayout;
      this.keyboardLayout = nextLayout;
      this.keyboardOrientation = nextOrientation;
      this.syncLayoutPositions();
      if (layoutChanged) {
        for (const anim of this.keyAnims.values()) {
          anim.pressed = false;
          anim.pressAmount = 0;
        }
        this.heldKeys.clear();
        this.catTail.heldVks.clear();
        this.catTailHeldAt.clear();
        this.leftPaw.pos = { x: this.catCenterX - 18, y: this.catBaseY };
        this.leftPaw.target = { x: this.catCenterX - 18, y: this.catBaseY };
        this.rightPaw.pos = { x: this.catCenterX + 18, y: this.catBaseY };
        this.rightPaw.target = { x: this.catCenterX + 18, y: this.catBaseY };
      }
      this.wakeAction();
    }
    buildDaFeiYuLayout() {
      const mx = this.mouseBaseX + this.mouseOffsetX;
      const my = this.mouseBaseY + this.mouseOffsetY;
      const localBtnX = this.mouseLeftDown ? -6.5 : this.mouseRightDown ? 6.5 : 0;
      const localBtnY = -10.5;
      const ang = this.kbTiltRad + Math.PI;
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const padPoint = this.padWorldPoint();
      let cursorPt = null;
      if (this.hasPointerPosition) {
        const rawX = this.cursorRelX * this.logicalW;
        const rawY = this.cursorRelY * this.logicalH;
        if (this.peekAmount > 0.01) {
          const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
          const dx = rawX - (pivotX + tx);
          const dy = rawY - (pivotY + ty);
          const cos = Math.cos(-rot);
          const sin = Math.sin(-rot);
          cursorPt = {
            x: pivotX + dx * cos - dy * sin,
            y: pivotY + dx * sin + dy * cos
          };
        } else {
          cursorPt = { x: rawX, y: rawY };
        }
      }
      return {
        logicalW: this.logicalW,
        kbCenterX: this.kbCenterX,
        kbCenterY: this.kbCenterY,
        kbWidth: this.kbWidth,
        kbHeight: this.kbHeight,
        kbTiltRad: this.kbTiltRad,
        mouseBtnX: this.pad.enabled && !this.tabletActive ? padPoint.x : mx + localBtnX * c - localBtnY * s,
        mouseBtnY: this.pad.enabled && !this.tabletActive ? padPoint.y : my + localBtnX * s + localBtnY * c,
        cursor: cursorPt,
        mouseNX: this.lastMouseNX,
        mouseLeft: this.mouseVisible ? this.mouseLeftDown : false,
        mouseRight: this.mouseVisible ? this.mouseRightDown : false,
        mouseActiveAt: this.mouseVisible ? this.lastMouseMoveAt : -1e4,
        mouseClickAt: this.mouseVisible ? this.lastMouseClickAt : -1e4,
        petEnergy: this.petEnergy,
        privacyMode: this.privacyMode,
        privacyTypingAt: this.privacyTypingAt,
        is108: this.keyboardLayout === "108",
        keyboardLayout: this.keyboardLayout,
        peekAmount: Math.max(0, Math.min(1, this.peekAmount))
      };
    }
    // Dynamic logical proportions (65% compact = 420x440; 108-key full-size = 540x456)
    logicalW = 420;
    logicalH = 440;
    catCenterX = 196;
    catTopY = 82;
    catBaseY = 308;
    catHeight = 226;
    // Mechanical keyboard deck below the sitting cat
    kbCenterX = 214;
    kbCenterY = 353;
    kbWidth = 266;
    kbHeight = 74;
    kbTiltRad = 3.4 * Math.PI / 180;
    // True-scale white oval mouse / optional drawing tablet to the left of keyboard + optional 2D Pro Gamepad
    mouseVisible = true;
    tabletActive = false;
    gamepadActive = false;
    gpTarget = { lx: 0, ly: 0, rx: 0, ry: 0, lt: 0, rt: 0, buttons: 0 };
    gpSmLx = 0;
    gpSmLy = 0;
    gpSmRx = 0;
    gpSmRy = 0;
    gpSmLt = 0;
    gpSmRt = 0;
    gpBtnAnim = new Float32Array(12);
    gpLastButtons = 0;
    gpLastLtActive = false;
    gpLastRtActive = false;
    gpLastInputAt = -1e4;
    gpInputLive = false;
    gpBounce = 0;
    gpTapL = 0;
    gpTapR = 0;
    gpTailWasActive = false;
    gpTailLastTargetKey = "";
    gpClock = 0;
    tabletPenX = 0;
    tabletPenY = 0;
    tabletTargetPenX = 0;
    tabletTargetPenY = 0;
    tabletStrokes = [];
    tabletWasDrawing = false;
    mouseBaseX = 54;
    mouseBaseY = 334;
    mouseOffsetX = 0;
    mouseOffsetY = 0;
    mouseTargetOffsetX = 0;
    mouseTargetOffsetY = 0;
    mouseLeftDown = false;
    mouseRightDown = false;
    mouseMiddleDown = false;
    mouseDownAt = {
      left: 0,
      right: 0,
      middle: 0
    };
    mouseLeftPress = 0;
    mouseRightPress = 0;
    mouseMiddlePress = 0;
    lastMouseClickAt = -1e4;
    mouseScrollFlash = 0;
    lastMouseMoveAt = -1e4;
    lastMouseNY = 0.5;
    lastCursorEyeAt = -1e4;
    mouseBadges = [];
    // Cursor & 100% live eye tracking + 2.5D head turn
    cursorRelX = 0.5;
    cursorRelY = 0.5;
    hasPointerPosition = false;
    cursorOverCat = false;
    eyeLookX = 0;
    eyeLookY = 0;
    faceTurnX = 0;
    // Staggered 240Hz spring hierarchy: eyes fastest (9.5Hz near-critically damped -> liquid silky!) -> ears (5.2Hz) -> head (2.6Hz) -> spine (1.9Hz)
    eyeXSpring = new Spring(0, 9.5, 0.96);
    eyeYSpring = new Spring(0, 9.5, 0.96);
    earPerkSpring = new Spring(0, 5.2, 0.36);
    headTiltSpring = new Spring(0, 2.6, 0.62);
    faceTurnSpring = new Spring(0, 2.9, 0.74);
    spineLeanSpring = new Spring(0, 1.9, 0.72);
    hunchSpring = new Spring(0, 2, 0.68);
    squashSpring = new Spring(0, 2.6, 0.54);
    curiousSpring = new Spring(0, 3.8, 0.72);
    crossSpring = new Spring(0, 1.9, 0.86);
    deskHopSpring = new Spring(0, 9.2, 0.34);
    headsetSpring = new Spring(0, 5.4, 0.7);
    scruffSpring = new Spring(0, 5, 0.72);
    scruffSwingSpring = new Spring(0, 2.9, 0.24);
    tailRecoilSpring = new Spring(0, 7.6, 0.42);
    peekSpring = new Spring(0, 4.4, 0.72);
    peekHoverSpring = new Spring(0, 5.8, 0.74);
    headphonesOn = false;
    // Alive cat emotional state machine: curious (laser-pointer eyes), sleepy loaf (Zzz), idle fidgets, cross (airplane ears + tail desk-thump!)
    lastInputAt = performance.now();
    asleep = false;
    sleepAmount = 0;
    breathPhase = 0;
    tailDriftPhase = 0;
    wakeAt = -1e4;
    nextZAt = 0;
    pointerSamples = [];
    lastPointerSampleX = null;
    lastPointerSampleY = null;
    lastPointerSampleAt = -1e4;
    curiousUntil = -1e4;
    curiousAmount = 0;
    annoy = 0;
    lastPokeAt = -1e4;
    isCross = false;
    crossSince = -1e4;
    crossAmount = 0;
    crossHuffDir = -1;
    thumpPhase = 0;
    thumpLift = 0;
    thumpLash = 0;
    lastSlamAt = -1e4;
    deskHopY = 0;
    idleAct = null;
    nextIdleActAt = performance.now() + 4500;
    fxParticles = [];
    // New rich idle vignettes (doze nod-off, yawn, stretch, groom face-wash, biscuit knead)
    dozeLidClose = 0;
    dozeNod = 0;
    dozeJoltFired = false;
    yawnAmount = 0;
    stretchAmount = 0;
    groomAmount = 0;
    groomLickAmount = 0;
    groomEarPressLeft = 0;
    groomEarPressRight = 0;
    groomSparkleSpawned = false;
    kneadAmount = 0;
    kneadPhase = 0;
    hadHeartyPet = false;
    petEndedAt = -1e4;
    yawnDoneThisIdle = false;
    dozeDoneThisIdle = false;
    // New interactive states: scruffed drag + body-zone boop / chin scratch / tail poke
    isDragging = false;
    scruffDemoUntil = -1e4;
    scruffAmount = 0;
    scruffSwing = 0;
    scruffDragVelX = 0;
    dizzyUntil = -1e4;
    dizzyAmount = 0;
    dizzyPhase = 0;
    dizzyWobblePhase = 0;
    dizzyStarPhase = 0;
    lastDizzySfxAt = -1e4;
    scruffShakeXDir = 0;
    scruffShakeXOpp = 0;
    scruffShakeXTimes = [];
    scruffShakeYDir = 0;
    scruffShakeYOpp = 0;
    scruffShakeYTimes = [];
    scruffShakeLastAt = -1e4;
    boopStartAt = -1e4;
    boopUntil = -1e4;
    boopAmount = 0;
    boopCrossEye = 0;
    boopSneezeFired = false;
    boopShake = 0;
    chinScratchEnergy = 0;
    chinAmount = 0;
    nextHeartAt = 0;
    tailRecoil = 0;
    tailGlanceUntil = -1e4;
    tailGlanceAmount = 0;
    tailPokeTimes = [];
    tailLastPokePts = [];
    tailLastPokeAt = -1e4;
    tailYowlStartAt = -1e4;
    tailYowlAmount = 0;
    tailYowlWidth = 1;
    liveTailCurvePts = [];
    // Screen-edge peek mode (cat hides keyboard & torso off-edge, peeking ONLY its head & gripping paws!)
    peekEdge = "none";
    peekPreviewEdge = "none";
    peekVisualEdge = "left";
    peekAmount = 0;
    peekHover = 0;
    peekTransform = { tx: 0, ty: 0, rot: 0, pivotX: 196, pivotY: 136 };
    // Spine-shear deformation state (exact measured flexible cat spine + playful typing body/head sway!)
    spineLean = 0;
    // -1 (mouse lean: head shifts -46px left while hips stay anchored!) .. +1
    headTilt = 0;
    typingHunch = 0;
    // 0..1 lowers head & rounds posture slightly when typing
    typingSway = 0;
    // -1..+1 lively left-right torso & head sway while typing!
    typingSwayVel = 0;
    typingGroovePhase = 0;
    lastKeyBias = 0;
    strikeRock = 0;
    strikeRockVel = 0;
    bodyBob = 0;
    kbBounce = 0;
    // Blinking, petting, ear micro-twitch, typing rhythm
    nextBlinkAt = 2.8;
    blinkProgress = 0;
    isBlinking = false;
    lastPetCursorX = null;
    lastPetCursorY = null;
    petAnchorX = null;
    petAnchorY = null;
    petStrokeDirX = 0;
    petStrokeDirY = 0;
    petStrokeTravel = 0;
    petReverseTravel = 0;
    petStrokeCount = 0;
    lastPetMoveAt = -1e4;
    petEnergy = 0;
    squintAmount = 0;
    earTwitchLeft = 0;
    earTwitchRight = 0;
    recentKeyTimes = [];
    typingEnergy = 0;
    lastAnyKeyAt = -1e4;
    // Paws & continuous held-key tracking (Fixes #3)
    leftPaw;
    rightPaw;
    lastSpacePaw = "left";
    heldKeys = /* @__PURE__ */ new Map();
    catTailHeldAt = /* @__PURE__ */ new Map();
    // Keys & bubbles
    keyAnims = /* @__PURE__ */ new Map();
    bubbles = [];
    nextBubbleId = 1;
    fpsCap = 0;
    sleepTrimSent = false;
    onDeepSleep = null;
    onInteractionSync = null;
    setFpsCap(cap) {
      this.fpsCap = cap === 30 ? 30 : cap === 60 ? 60 : 0;
    }
    setEyeGazeMode(mode) {
      this.eyeGazeMode = mode === "window" ? "window" : "screen";
    }
    constructor(canvas, options) {
      this.canvas = canvas;
      this.embedded = Boolean(options?.embedded);
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not initialize 2D canvas context");
      this.ctx = ctx;
      for (const layout of Object.values(KEYBOARD_LAYOUTS)) {
        for (const k of layout.keys) {
          if (!this.keyAnims.has(k.id)) {
            this.keyAnims.set(k.id, { pressed: false, pressAmount: 0, lastHitAt: -1e4 });
          }
        }
      }
      this.leftPaw = {
        side: "left",
        shoulderNormY: 0.65,
        shoulderHalfX: -43,
        pos: { x: this.catCenterX - 18, y: this.catBaseY },
        vel: { x: 0, y: 0 },
        target: { x: this.catCenterX - 18, y: this.catBaseY },
        mode: "idle",
        idleWeight: 1,
        curlWeight: 0,
        pokeTime: 1,
        impactSquash: 0,
        lastActiveAt: -1e4,
        smears: []
      };
      this.rightPaw = {
        side: "right",
        shoulderNormY: 0.65,
        shoulderHalfX: 43,
        pos: { x: this.catCenterX + 18, y: this.catBaseY },
        vel: { x: 0, y: 0 },
        target: { x: this.catCenterX + 18, y: this.catBaseY },
        mode: "idle",
        idleWeight: 1,
        curlWeight: 0,
        pokeTime: 1,
        impactSquash: 0,
        lastActiveAt: -1e4,
        smears: []
      };
      this.resize();
      window.addEventListener("resize", () => this.resize());
    }
    resize() {
      const dpr = Math.min(2, Math.max(window.devicePixelRatio || 1, 1));
      const parent = this.canvas.parentElement;
      const cssW = Math.max(
        1,
        this.embedded ? this.canvas.clientWidth || 420 : parent?.clientWidth || this.canvas.clientWidth || window.innerWidth
      );
      const cssH = Math.max(
        1,
        this.embedded ? this.canvas.clientHeight || 440 : parent?.clientHeight || this.canvas.clientHeight || window.innerHeight
      );
      const nextW = Math.round(cssW * dpr);
      const nextH = Math.round(cssH * dpr);
      if (this.canvas.width !== nextW || this.canvas.height !== nextH) {
        this.canvas.width = nextW;
        this.canvas.height = nextH;
      }
      this.wakeAction();
    }
    start() {
      if (this.rafId !== null || this.idleFrameTimer !== null) return;
      const now = performance.now();
      this.lastTime = now;
      this.lastActionAt = now;
      this.lastAmbientAt = now;
      this.lastRenderMs = 0;
      this.lastRenderPerfMs = 0;
      this.directRafPrevMs = 0;
      this.pacingTier = "action";
      this.rafId = requestAnimationFrame(this.renderFrame);
    }
    stop() {
      if (this.rafId !== null) cancelAnimationFrame(this.rafId);
      if (this.idleFrameTimer !== null) window.clearTimeout(this.idleFrameTimer);
      this.rafId = null;
      this.idleFrameTimer = null;
      this.pacingTier = "action";
      this.directRafPrevMs = 0;
      this.lastRenderMs = 0;
      this.lastRenderPerfMs = 0;
    }
    releaseCachedResources() {
      this.dafeiyu.releaseSprites();
      if (this.kbCacheCanvas) {
        this.kbCacheCanvas.width = 0;
        this.kbCacheCanvas.height = 0;
        this.kbCacheCanvas = null;
        this.kbCacheKey = "";
      }
      this.canvas.width = 0;
      this.canvas.height = 0;
    }
    setGameActive(active) {
      const next = Boolean(active);
      if (this.gameActive === next) return;
      this.gameActive = next;
      if (!next && this.idleFrameTimer !== null && this.pacingTier === "action") {
        window.clearTimeout(this.idleFrameTimer);
        this.idleFrameTimer = null;
        this.rafId = requestAnimationFrame(this.renderFrame);
      }
    }
    computePacingTier(now) {
      const wakeElapsed = now - this.wakeAt;
      const peekTransitioning = this.peekPreviewEdge !== "none" ? Math.abs(this.peekAmount - 0.9) > 0.02 || Math.abs(this.peekSpring.v) > 0.02 : this.peekAmount > 0.01 && this.peekAmount < 0.99 || Math.abs(this.peekSpring.v) > 0.02;
      const pawAnimating = this.leftPaw.idleWeight > 0.01 && this.leftPaw.idleWeight < 0.99 || this.rightPaw.idleWeight > 0.01 && this.rightPaw.idleWeight < 0.99 || this.leftPaw.curlWeight > 0.01 && this.leftPaw.curlWeight < 0.99 || this.rightPaw.curlWeight > 0.01 && this.rightPaw.curlWeight < 0.99 || this.leftPaw.smears.length > 0 || this.rightPaw.smears.length > 0 || Math.hypot(this.leftPaw.pos.x - this.leftPaw.target.x, this.leftPaw.pos.y - this.leftPaw.target.y) > 1.5 || Math.hypot(this.rightPaw.pos.x - this.rightPaw.target.x, this.rightPaw.pos.y - this.rightPaw.target.y) > 1.5;
      const hasActiveAction = now - this.lastActionAt < ACTION_RENDER_AFTER_MS || pawAnimating || this.heldKeys.size > 0 || this.catTail.heldVks.size > 0 || this.catTail.reach > 0.02 || this.mouseLeftDown || this.mouseRightDown || this.mouseMiddleDown || this.tabletStrokes.length > 0 || this.gamepadActive && (this.gpInputLive || now - this.gpLastInputAt < 1200) || this.bubbles.length > 0 || this.mouseBadges.length > 0 || this.petEnergy > 0.12 || this.isCross || this.crossAmount > 0.03 || now < this.curiousUntil || this.curiousAmount > 0.02 || this.isDragging || now < this.scruffDemoUntil || this.scruffAmount > 0.02 || this.dizzyAmount > 0.02 || this.boopAmount > 0.02 || this.chinAmount > 0.02 || this.tailRecoil > 0.02 || this.tailGlanceAmount > 0.02 || this.tailYowlAmount > 0.02 || this.treatActive || this.treatPopScale > 0.01 || this.treatBlissAmt > 0.01 || peekTransitioning || this.sleepAmount > 0.02 && this.sleepAmount < 0.98 || this.privacyClose > 0.01 && this.privacyClose < 0.99 || this.privacyMode && now - this.privacyTypingAt < 450 || wakeElapsed >= 0 && wakeElapsed < 650 || Math.abs(this.deskHopY) > 0.15 || Math.abs(this.headsetSpring.v) > 0.02 || Math.abs(this.headsetSpring.x - (this.headphonesOn ? 1 : 0)) > 0.01 || this.fxParticles.some((fx) => fx.kind !== "z");
      if (hasActiveAction) return "action";
      if (this.sleepAmount > 0.95) return "sleep";
      const hasAmbientMotion = now - this.lastAmbientAt < AMBIENT_RENDER_AFTER_MS || this.idleAct !== null || this.yawnAmount > 0.02 || this.stretchAmount > 0.02 || this.groomAmount > 0.02 || this.kneadAmount > 0.02 || Math.abs(this.dozeNod) > 0.02 || this.peekHover > 0.01 && this.peekHover < 0.99 || Math.abs(this.peekHoverSpring.v) > 0.02 || this.catBreed === "dafeiyu" && this.peekAmount > 0.01 && this.peekAmount < 0.99 || this.isBlinking || Math.abs(this.eyeXSpring.v) > 0.02 || Math.abs(this.eyeYSpring.v) > 0.02 || Math.abs(this.faceTurnSpring.v) > 0.05;
      if (hasAmbientMotion) return "ambient";
      return "idle";
    }
    getTargetIntervalMs(tier, eco30) {
      switch (tier) {
        case "action":
          return eco30 ? 33.33 : 16.67;
        case "ambient":
          return AMBIENT_FRAME_MS;
        case "idle":
          return IDLE_FRAME_MS;
        case "sleep":
          return DEEP_SLEEP_FRAME_MS;
      }
    }
    scheduleNextFrame(tier, sleepMs) {
      this.rafId = null;
      this.pacingTier = tier;
      if (this.idleFrameTimer !== null) {
        window.clearTimeout(this.idleFrameTimer);
      }
      this.idleFrameTimer = window.setTimeout(() => {
        this.idleFrameTimer = null;
        this.rafId = requestAnimationFrame(this.renderFrame);
      }, sleepMs);
    }
    renderFrame = (now) => {
      const frameId = this.rafId;
      const workStart = performance.now();
      if (this.directRafPrevMs > 0) {
        const gap = now - this.directRafPrevMs;
        if (gap >= 3.2 && gap <= 25) {
          if (gap < 13.5) {
            this.highRefreshHits = Math.min(4, this.highRefreshHits + 1);
            if (this.highRefreshHits >= 2) {
              this.vsyncMs = Math.min(this.vsyncMs, gap);
            }
          } else {
            this.highRefreshHits = Math.max(0, this.highRefreshHits - 1);
            if (this.highRefreshHits === 0) {
              this.vsyncMs = this.vsyncSamples === 0 ? gap : this.vsyncMs * 0.75 + gap * 0.25;
            }
          }
          if (this.vsyncSamples < 8) {
            this.vsyncSamples += 1;
          }
        }
      }
      const gameEcoActive = this.gameActive && this.fpsCap !== 60;
      const eco30 = gameEcoActive || this.fpsCap === 30;
      const preTier = this.computePacingTier(now);
      const minIntervalMs = preTier === "action" ? eco30 ? Math.max(20, 33.33 - this.vsyncMs * 0.45) : this.vsyncMs < 13.5 ? Math.max(10, 16.67 - this.vsyncMs * 0.45) : 0 : preTier === "ambient" ? 36 : preTier === "idle" ? 56 : 85;
      if (this.lastRenderMs > 0 && minIntervalMs > 0) {
        const sinceLast = now - this.lastRenderMs;
        if (sinceLast >= 0 && sinceLast < minIntervalMs) {
          if (preTier === "action" && !gameEcoActive) {
            this.pacingTier = "action";
            this.directRafPrevMs = now;
            this.rafId = requestAnimationFrame(this.renderFrame);
          } else {
            const preTargetMs = preTier === "action" && gameEcoActive ? 42 : this.getTargetIntervalMs(preTier, eco30);
            const remainingMs = preTargetMs - sinceLast;
            this.directRafPrevMs = 0;
            this.scheduleNextFrame(
              preTier,
              Math.max(4, Math.round(remainingMs - this.vsyncMs * 0.35))
            );
          }
          return;
        }
      }
      const dt = Math.min(0.05, Math.max(1e-3, (now - this.lastTime) / 1e3));
      this.lastTime = now;
      this.lastRenderMs = now;
      this.lastRenderPerfMs = workStart;
      this.update(dt, now);
      this.render();
      this.onAfterRender?.();
      if (this.rafId !== frameId) return;
      if (this.sleepAmount > 0.96) {
        if (!this.sleepTrimSent) {
          this.sleepTrimSent = true;
          this.onDeepSleep?.();
        }
      } else if (this.sleepAmount < 0.2) {
        this.sleepTrimSent = false;
      }
      const tier = this.computePacingTier(now);
      if (tier === "action" && !gameEcoActive) {
        this.pacingTier = "action";
        this.directRafPrevMs = now;
        this.rafId = requestAnimationFrame(this.renderFrame);
        return;
      }
      this.directRafPrevMs = 0;
      const workMs = performance.now() - workStart;
      const targetMs = tier === "action" && gameEcoActive ? 42 : this.getTargetIntervalMs(tier, eco30);
      const sleepMs = Math.max(
        tier === "action" && gameEcoActive ? 8 : 4,
        Math.round(targetMs - workMs - this.vsyncMs * 0.35)
      );
      this.scheduleNextFrame(tier, sleepMs);
    };
    wakeAction(now = performance.now()) {
      this.lastActionAt = Math.max(this.lastActionAt, now);
      this.lastAmbientAt = Math.max(this.lastAmbientAt, now);
      if (this.idleFrameTimer === null || this.pacingTier === "action") return;
      window.clearTimeout(this.idleFrameTimer);
      this.idleFrameTimer = null;
      this.pacingTier = "action";
      this.rafId = requestAnimationFrame(this.renderFrame);
    }
    wakeAmbient(now = performance.now()) {
      this.lastAmbientAt = Math.max(this.lastAmbientAt, now);
      if (this.idleFrameTimer === null || this.pacingTier === "action" || this.pacingTier === "ambient") {
        return;
      }
      if (now - this.lastRenderPerfMs < AMBIENT_FRAME_MS - 6) return;
      window.clearTimeout(this.idleFrameTimer);
      this.idleFrameTimer = null;
      this.pacingTier = "ambient";
      this.rafId = requestAnimationFrame(this.renderFrame);
    }
    pokeAnnoy(amount, now) {
      if (this.catBreed === "dafeiyu" || this.privacyMode) return;
      this.annoy = Math.max(0, Math.min(1, this.annoy + amount));
      this.lastPokeAt = now;
    }
    wakeCat(now = performance.now(), mode = "gentle", highActivity = true) {
      const wasAsleep = this.asleep;
      const recentlyWoken = wasAsleep || this.sleepAmount >= 0.45 || now - this.wakeAt < 1200;
      if (highActivity || recentlyWoken) {
        this.wakeAction(now);
      } else {
        this.wakeAmbient(now);
      }
      if (wasAsleep) {
        this.wakeAt = now;
      }
      this.asleep = false;
      this.lastInputAt = now;
      this.idleAct = null;
      this.scruffDemoUntil = -1e4;
      this.yawnDoneThisIdle = false;
      this.dozeDoneThisIdle = false;
      this.nextIdleActAt = now + 4200 + Math.random() * 4200;
      if (mode === "abrupt" && recentlyWoken && this.catBreed !== "dafeiyu" && !this.privacyMode && this.petEnergy < 0.15 && !this.isCross) {
        this.isCross = true;
        this.crossSince = now;
        this.crossHuffDir = this.cursorRelX >= 0.5 ? -1 : 1;
        this.thumpPhase = 0;
        this.curiousUntil = -1e4;
        this.annoy = Math.max(this.annoy, 0.44);
        this.lastPokeAt = now - 1200;
        this.wakeAt = -1e4;
      }
    }
    recordPointerSpeed(nx, ny, now) {
      if (this.catBreed === "dafeiyu" || this.privacyMode) return;
      const gapMs = now - this.lastPointerSampleAt;
      if (this.lastPointerSampleX !== null && this.lastPointerSampleY !== null && gapMs > 0 && gapMs <= 140) {
        const dist = Math.hypot(nx - this.lastPointerSampleX, ny - this.lastPointerSampleY);
        if (dist > 15e-4 && dist < 0.45) {
          this.pointerSamples.push({ t: now, dist });
        }
      }
      this.lastPointerSampleX = nx;
      this.lastPointerSampleY = ny;
      this.lastPointerSampleAt = now;
    }
    /** Dedicated pointer-speed feed (e.g., full-window CSS-pixel/1440 space on web preview) for laser-pointer Curious mode. */
    onPointerSpeedSample(sx, sy) {
      const now = performance.now();
      this.recordPointerSpeed(sx, sy, now);
    }
    /** Interactive demo trigger: immediately shows laser-pointer curious big round pupils & perked ears! */
    triggerCuriousDemo(durationMs = 3500) {
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.curiousUntil = now + durationMs;
      this.curiousSpring.kick(2.4);
      this.earPerkSpring.kick(2.2);
    }
    /** Interactive demo trigger: immediately shows airplane ears + 3-beat grumpy tail desk-thump! */
    triggerCrossDemo() {
      const now = performance.now();
      if (this.catBreed === "dafeiyu") {
        this.wakeCat(now, "gentle");
        this.petEnergy = 0;
        this.squashSpring.kick(-1.5);
        this.dafeiyu.onPrivacyTyping();
        this.wakeAction(now);
        return;
      }
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.curiousUntil = -1e4;
      this.idleAct = null;
      this.boopUntil = -1e4;
      this.boopAmount = 0;
      this.boopCrossEye = 0;
      this.dizzyUntil = -1e4;
      this.dizzyAmount = 0;
      this.petEnergy = 0;
      this.squintAmount = 0;
      this.chinScratchEnergy = 0;
      this.chinAmount = 0;
      this.resetPetStrokes();
      this.annoy = 1;
      this.lastPokeAt = now;
      this.isCross = true;
      this.crossSince = now;
      this.crossHuffDir = this.cursorRelX >= 0.5 ? -1 : 1;
      this.thumpPhase = 0;
      this.crossSpring.kick(2.6);
      this.earPerkSpring.kick(-1.8);
      this.wakeAction(now);
    }
    /** Interactive demo trigger: immediately curls into sleepy loaf with floating Zzz! */
    triggerSleepDemo() {
      const now = performance.now();
      this.wakeAction(now);
      this.isCross = false;
      this.annoy = 0;
      this.curiousUntil = -1e4;
      this.idleAct = null;
      this.asleep = true;
      this.lastInputAt = now - 9e4;
      this.nextZAt = now + 400;
    }
    /** AI Companion trigger: cozy happy squint + soft blush celebration (without requiring cursor hover). */
    triggerHappyDemo(durationMs = 2600) {
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.curiousUntil = -1e4;
      this.petEnergy = Math.max(this.petEnergy, Math.min(3.5, 0.8 + durationMs / 1e3));
    }
    /** AI Companion trigger: gently wakes up the cat from sleep and clears transient expressions. */
    triggerWakeDemo() {
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.curiousUntil = -1e4;
      this.idleAct = null;
      this.boopUntil = -1e4;
      this.boopAmount = 0;
      this.boopCrossEye = 0;
      this.dizzyUntil = -1e4;
      this.dizzyAmount = 0;
      this.petEnergy = 0;
      this.squintAmount = 0;
      this.chinScratchEnergy = 0;
      this.chinAmount = 0;
      this.tailYowlStartAt = -1e4;
      this.tailYowlAmount = 0;
      this.tailYowlWidth = 1;
      this.wakeAction(now);
    }
    /** AI Companion trigger: playful single tail pat on Enter/Space. */
    triggerTailPatDemo() {
      const vk = 13;
      this.onKeyDown(vk, false);
      window.setTimeout(() => this.onKeyUp(vk), 170);
    }
    startIdleVignette(kind, dur, side = Math.random() < 0.5 ? -1 : 1) {
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.curiousUntil = -1e4;
      this.boopUntil = -1e4;
      this.chinScratchEnergy = 0;
      this.dozeJoltFired = false;
      this.groomSparkleSpawned = false;
      this.kneadPhase = 0;
      this.idleAct = { kind, t0: now, dur, side };
      this.nextIdleActAt = now + dur + 3600 + Math.random() * 4e3;
      this.wakeAction(now);
    }
    /** Interactive demo trigger: pre-sleep nodding off ("点头钓鱼") with sudden wake-up jolt! */
    triggerDozeDemo() {
      this.startIdleVignette("doze", 3500);
    }
    /** Interactive demo trigger: big cozy feline yawn ("打哈欠") with round pink mouth & tongue! */
    triggerYawnDemo() {
      this.startIdleVignette("yawn", 2500);
    }
    /** Interactive demo trigger: big satisfying keyboard stretch ("伸懒腰")! */
    triggerStretchDemo() {
      this.startIdleVignette("stretch", 2700);
    }
    /** Interactive demo trigger: lick paw + wipe face & press ear ("舔爪洗脸")! */
    triggerGroomDemo() {
      this.startIdleVignette("groom", 3400);
    }
    /** Interactive demo trigger: rhythmic alternating paw kneading ("键盘踩奶")! */
    triggerKneadDemo() {
      this.startIdleVignette("knead", 4e3);
    }
    /** Interactive demo trigger: lifted by the scruff with dangling swinging paws + bouncy landing! */
    triggerScruffDemo(durationMs = 2600) {
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.idleAct = null;
      this.curiousUntil = -1e4;
      this.scruffDemoUntil = now + durationMs;
      this.scruffSpring.kick(2.8);
      this.scruffSwingSpring.kick(4.2);
      this.wakeAction(now);
    }
    /** Interactive dizzy trigger: spinning spiral eyes + orbiting golden stars + wobbly head! */
    triggerDizzyDemo(durationMs = 3800) {
      if (this.catBreed === "dafeiyu" || this.privacyMode) return;
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.idleAct = null;
      this.curiousUntil = -1e4;
      this.boopUntil = -1e4;
      this.boopAmount = 0;
      this.boopCrossEye = 0;
      this.petEnergy = 0;
      this.squintAmount = 0;
      this.chinScratchEnergy = 0;
      this.chinAmount = 0;
      this.yawnAmount = 0;
      this.tailYowlStartAt = -1e4;
      this.tailYowlAmount = 0;
      this.tailYowlWidth = 1;
      this.stretchAmount = 0;
      this.groomAmount = 0;
      this.kneadAmount = 0;
      this.resetPetStrokes();
      this.dizzyUntil = Math.max(this.dizzyUntil, now + durationMs);
      this.headTiltSpring.kick((Math.random() < 0.5 ? -1 : 1) * 1.45);
      this.earTwitchLeft = 1;
      this.earTwitchRight = 1;
      if (now - this.lastDizzySfxAt > 2400) {
        this.lastDizzySfxAt = now;
        catAudio.playDizzy();
      }
      this.wakeAction(now);
    }
    /** Interactive demo trigger: nose boop -> adorable cross-eyed stare + tiny kitten sneeze! */
    triggerBoopDemo() {
      if (this.privacyMode) return;
      if (this.catBreed === "dafeiyu") {
        this.triggerHappyDemo(1200);
        this.squashSpring.kick(-1.3);
        return;
      }
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.idleAct = null;
      this.curiousUntil = -1e4;
      this.petEnergy = 0;
      this.squintAmount = 0;
      this.chinScratchEnergy = 0;
      this.chinAmount = 0;
      this.dizzyUntil = -1e4;
      this.dizzyAmount = 0;
      this.yawnAmount = 0;
      this.tailYowlStartAt = -1e4;
      this.tailYowlAmount = 0;
      this.tailYowlWidth = 1;
      this.stretchAmount = 0;
      this.groomAmount = 0;
      this.kneadAmount = 0;
      this.resetPetStrokes();
      this.boopStartAt = now;
      this.boopUntil = now + 1650;
      this.boopSneezeFired = false;
      this.squashSpring.kick(-1.5);
      this.headTiltSpring.kick((Math.random() < 0.5 ? -1 : 1) * 1.15);
      this.earTwitchLeft = 1;
      this.earTwitchRight = 1;
      catAudio.playBoopSneeze();
      this.wakeAction(now);
    }
    /** Interactive demo trigger: blissful chin scratch with lifted chin, hearts & warm deeper purr! */
    triggerChinScratchDemo(durationMs = 2800) {
      if (this.privacyMode) return;
      if (this.catBreed === "dafeiyu") {
        this.triggerHappyDemo(durationMs);
        return;
      }
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.idleAct = null;
      this.curiousUntil = -1e4;
      this.chinScratchEnergy = Math.max(this.chinScratchEnergy, Math.min(3.5, 0.9 + durationMs / 1100));
      this.nextHeartAt = Math.min(this.nextHeartAt, now + 80);
      this.wakeAction(now);
    }
    /** Interactive demo trigger: poke tail -> instant recoil tuck + suspicious side-eye (3x within 6s = grumpy!) */
    triggerTailPokeDemo() {
      if (this.catBreed === "dafeiyu" || this.privacyMode) return;
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.idleAct = null;
      this.curiousUntil = -1e4;
      this.tailPokeTimes = this.tailPokeTimes.filter((t2) => now - t2 < 6e3);
      if (this.tailPokeTimes.length === 0 || this.tailRecoilSpring.x < 0.25) {
        this.tailLastPokePts = this.liveTailCurvePts.map((p) => ({ x: p.x, y: p.y }));
      }
      this.tailLastPokeAt = now;
      this.tailPokeTimes.push(now);
      this.tailRecoilSpring.kick(5.2);
      this.tailGlanceUntil = now + 1550;
      this.earTwitchRight = 1;
      this.squashSpring.kick(-0.9);
      const tip = this.liveTailCurvePts[this.liveTailCurvePts.length - 1] ?? {
        x: this.catCenterX + 110,
        y: this.catBaseY - 40
      };
      this.fxParticles.push({
        kind: "sparkle",
        x: tip.x,
        y: tip.y - 8,
        vx: 14,
        vy: -26,
        size: 10,
        createdAt: now,
        lifetime: 420
      });
      if (this.tailPokeTimes.length >= 3) {
        this.tailPokeTimes = [];
        this.tailYowlStartAt = now;
        catAudio.playTailFlick(true, () => {
          const ts = performance.now();
          this.tailYowlStartAt = ts;
          this.wakeAction(ts);
        });
        this.triggerCrossDemo();
      } else {
        catAudio.playTailFlick(false);
      }
      this.wakeAction(now);
    }
    // ---- Flexible spine coordinate system (exact match to measured 0.3s -> 2.2s shear!) ----
    spinePoint(t2, breath) {
      const u = Math.max(0, Math.min(1, 1 - t2));
      const shearCurve = u * u * (3 - 2 * u);
      const leanAmp = this.keyboardLayout === "108" ? 76 : this.keyboardLayout === "98" ? 62 : 46;
      const scruffSwingX = this.scruffAmount * this.scruffSwing * 30 * Math.pow(Math.max(0, t2 - 0.14), 1.3);
      const peekCalm = 1 - Math.max(0, Math.min(1, this.peekAmount));
      const leanX = (this.spineLean * leanAmp + this.typingSway * 25 + this.strikeRock * 10) * shearCurve * peekCalm + scruffSwingX;
      const swayDipY = Math.abs(this.typingSway) * 4 * shearCurve;
      const sleepSinkY = this.sleepAmount * 16.5 * shearCurve;
      const squashDipY = this.squashSpring.x * 6.5 * shearCurve;
      const dozeDropY = this.dozeNod * 15.5 * shearCurve;
      const yawnLiftY = -(this.yawnAmount * 6.5 + this.tailYowlAmount * 3.8) * shearCurve;
      const chinLiftY = -this.chinAmount * 7.5 * shearCurve;
      const stretchCurveY = this.stretchAmount * (-9.5 * shearCurve + 8.5 * Math.sin(t2 * Math.PI));
      const scruffLiftY = Math.min(1, this.scruffAmount) * (-14 + (t2 - 0.18) * 16);
      const hunchY = (this.typingHunch * 13 + this.bodyBob * 3.2 + breath) * shearCurve + swayDipY + sleepSinkY + squashDipY + dozeDropY + yawnLiftY + chinLiftY + stretchCurveY + scruffLiftY;
      const leanDropY = Math.abs(this.spineLean) * 6 * shearCurve;
      return {
        x: this.catCenterX + leanX,
        y: this.catTopY + t2 * this.catHeight + hunchY + leanDropY
      };
    }
    getLiveShoulder(paw, breath) {
      const sp = this.spinePoint(paw.shoulderNormY, breath);
      return {
        x: sp.x + paw.shoulderHalfX,
        y: sp.y
      };
    }
    getLiveCurledPawPos(paw, breath) {
      const sp = this.spinePoint(0.84, breath);
      const bob = Math.sin(this.elapsed * 12 + (paw.side === "left" ? 0 : Math.PI)) * (1.5 + this.typingEnergy * 2);
      const xOff = paw.side === "left" ? -24 : 24;
      return {
        x: sp.x + xOff,
        y: sp.y + bob
      };
    }
    // ---- Input event handlers ----
    onKeyDown(vk, repeat, fromDirectClick = false) {
      if (this.privacyMode) {
        if (!repeat) this.onPrivacyTyping();
        return;
      }
      const now = performance.now();
      const spec = resolveKeyByVk(vk, this.keyboardLayout);
      if (!spec) return;
      if (fromDirectClick && !repeat) {
        this.lastMouseMoveAt = -1e4;
        this.mouseLeftDown = false;
      }
      this.wakeCat(now, repeat ? "gentle" : "abrupt");
      const anim = this.keyAnims.get(spec.id);
      if (anim) {
        anim.pressed = true;
        anim.pressAmount = 1;
        anim.lastHitAt = now;
      }
      if (repeat) {
        this.lastAnyKeyAt = now;
        const held = this.heldKeys.get(vk);
        if (held) held.at = now;
        if (this.catTail.heldVks.has(vk)) {
          this.catTailHeldAt.set(vk, now);
        }
        return;
      }
      const prevAnyKeyAt = this.lastAnyKeyAt;
      this.lastAnyKeyAt = now;
      this.recentKeyTimes.push(now);
      if (this.recentKeyTimes.length > 26) this.recentKeyTimes.shift();
      let burstCount = 0;
      for (let i = this.recentKeyTimes.length - 1; i >= 0; i--) {
        if (now - this.recentKeyTimes[i] <= 180) burstCount++;
        else break;
      }
      if (burstCount >= 4) {
        this.pokeAnnoy(0.32, now);
      }
      this.bodyBob = Math.min(1.15, this.bodyBob + 0.65);
      this.kbBounce = Math.min(1, this.kbBounce + 0.45);
      this.squashSpring.kick(1.85);
      const activelyMousing = this.mouseLeftDown || this.mouseRightDown || now - this.lastMouseMoveAt < 320;
      const rawKeyPt = this.getKeyWorldCenter(spec);
      this.nameTag2d.onTypingImpulse(rawKeyPt.x < this.kbCenterX ? -1 : 1);
      const useTail = this.shouldUseTailForKey(spec, rawKeyPt, activelyMousing, prevAnyKeyAt, now);
      if (this.catBreed === "dafeiyu") {
        const dafeiyuLayout = this.buildDaFeiYuLayout();
        const dafeiyuMouseBusy = dafeiyuLayout.mouseLeft || dafeiyuLayout.mouseRight || now - dafeiyuLayout.mouseActiveAt < 900;
        const dafeiyuUseTail = useTail || this.shouldUseTailForKey(spec, rawKeyPt, dafeiyuMouseBusy, prevAnyKeyAt, now);
        const pt = dafeiyuUseTail ? this.getTailTargetPoint(spec) : rawKeyPt;
        this.dafeiyu.onKeyDown(vk, pt, dafeiyuLayout, repeat, dafeiyuUseTail);
        if (this.showKeyBubbles) {
          const label = formatBubbleForVk(vk, spec);
          if (label) {
            this.spawnBubble(label, spec.id === "space", pt.x, now);
          }
        }
        return;
      }
      if (Math.random() < 0.16) {
        if (Math.random() < 0.5) this.earTwitchLeft = 1;
        else this.earTwitchRight = 1;
      }
      const layout = getKeyboardLayout(this.keyboardLayout);
      const isCatFacing = this.keyboardOrientation === "cat";
      const keyColCenter = spec.uStart + spec.uWidth * 0.5;
      const screenKeyCol = isCatFacing ? layout.totalUnits - keyColCenter : keyColCenter;
      const midCol = layout.totalUnits * 0.5;
      const keyBias = Math.max(-1, Math.min(1, (screenKeyCol - midCol) / (layout.totalUnits * 0.34)));
      this.lastKeyBias = keyBias;
      this.typingGroovePhase += 1.22;
      let targetPoint = rawKeyPt;
      let chosen;
      if (useTail) {
        const clampedTailPt = this.getTailTargetPoint(spec);
        if (!this.catTail.active && this.catTail.reach < 0.08) {
          const hipRight = this.spinePoint(0.84, 0);
          this.catTail.tipX = hipRight.x + 126;
          this.catTail.tipY = hipRight.y - 37;
        }
        this.catTail.active = true;
        this.catTail.heldVks.add(vk);
        this.catTailHeldAt.set(vk, now);
        this.catTail.targetX = clampedTailPt.x;
        this.catTail.targetY = clampedTailPt.y;
        const sinceLastPat = now - this.catTail.patAt;
        this.catTail.patAt = now;
        if (sinceLastPat >= TAIL_PAT_WINDUP_GAP_MS) this.catTail.tapAt = now;
        this.catTail.impactSquash = 1;
        const tailSideSign = clampedTailPt.x >= this.catCenterX ? 1 : -1;
        this.strikeRockVel += tailSideSign * (0.95 + this.typingEnergy * 0.65);
        this.squashSpring.kick(0.95);
        this.headTiltSpring.kick(tailSideSign * 0.32);
        if (!activelyMousing) {
          this.typingSwayVel += (keyBias * 1.15 + Math.cos(this.typingGroovePhase) * 0.75) * (0.85 + this.typingEnergy * 0.35);
        }
        if (this.showKeyBubbles) {
          const label = formatBubbleForVk(vk, spec);
          if (label) {
            this.spawnBubble(label, spec.id === "space", clampedTailPt.x, now);
          }
        }
        return;
      }
      const splitCol = this.keyboardLayout === "108" ? isCatFacing ? 12.2 : 8.4 : this.keyboardLayout === "98" ? isCatFacing ? 10.6 : 8 : 7.5;
      if (spec.id === "space") {
        if (activelyMousing) {
          chosen = this.rightPaw;
        } else {
          this.lastSpacePaw = this.lastSpacePaw === "left" ? "right" : "left";
          chosen = this.lastSpacePaw === "left" ? this.leftPaw : this.rightPaw;
        }
        const spaceU = isCatFacing ? chosen.side === "left" ? spec.uStart + spec.uWidth * 0.68 : spec.uStart + spec.uWidth * 0.32 : chosen.side === "left" ? spec.uStart + spec.uWidth * 0.32 : spec.uStart + spec.uWidth * 0.68;
        const rY = spec.rowY ?? spec.row;
        targetPoint = this.projectKeyboardPoint(spaceU, rY + 0.5);
      } else if (activelyMousing) {
        chosen = this.rightPaw;
      } else if (screenKeyCol < splitCol) {
        chosen = this.leftPaw;
      } else {
        chosen = this.rightPaw;
      }
      const sideSign = chosen.side === "left" ? -1 : 1;
      this.strikeRockVel += sideSign * (1.75 + this.typingEnergy * 1.25);
      this.headTiltSpring.kick(sideSign * 0.42);
      if (!activelyMousing) {
        this.typingSwayVel += (keyBias * 2.1 + Math.cos(this.typingGroovePhase) * 1.65) * (0.9 + this.typingEnergy * 0.45);
      }
      const prevShoulder = this.getLiveShoulder(chosen, 0);
      if (chosen.mode === "poke" && Math.hypot(targetPoint.x - chosen.pos.x, targetPoint.y - chosen.pos.y) > 22) {
        chosen.smears.push({
          sx: prevShoulder.x,
          sy: prevShoulder.y,
          px: chosen.pos.x,
          py: chosen.pos.y,
          alpha: 0.28
        });
        if (chosen.smears.length > 3) chosen.smears.shift();
      }
      if (chosen.mode === "curled" || chosen.mode === "idle") {
        const startPt = this.getLiveCurledPawPos(chosen, 0);
        chosen.pos = { x: startPt.x, y: startPt.y };
        chosen.vel = { x: 0, y: 0 };
      }
      const clampedTarget = this.clampToKeyboardSurface(targetPoint);
      chosen.mode = "poke";
      chosen.target = clampedTarget;
      chosen.pokeTime = 0;
      chosen.impactSquash = 0.85;
      chosen.lastActiveAt = now;
      this.heldKeys.set(vk, {
        side: chosen.side,
        specId: spec.id,
        x: clampedTarget.x,
        y: clampedTarget.y,
        at: now
      });
      const other = chosen.side === "left" ? this.rightPaw : this.leftPaw;
      if (other.mode === "idle" && !activelyMousing) {
        other.mode = "curled";
        other.lastActiveAt = now;
      }
      if (this.showKeyBubbles) {
        const label = formatBubbleForVk(vk, spec);
        if (label) {
          this.spawnBubble(label, spec.id === "space", targetPoint.x, now);
        }
      }
    }
    onKeyUp(vk) {
      this.dafeiyu.onKeyUp(vk);
      this.heldKeys.delete(vk);
      if (this.catTail.heldVks.has(vk)) {
        this.catTail.heldVks.delete(vk);
        this.catTailHeldAt.delete(vk);
        if (this.catTail.heldVks.size === 0) {
          this.catTail.releaseAt = performance.now();
        }
      }
      if (this.privacyMode) return;
      const spec = resolveKeyByVk(vk, this.keyboardLayout);
      if (!spec) return;
      this.wakeAction();
      let stillHeldSameSpec = false;
      for (const h of this.heldKeys.values()) {
        if (h.specId === spec.id) {
          stillHeldSameSpec = true;
          break;
        }
      }
      if (!stillHeldSameSpec) {
        const anim = this.keyAnims.get(spec.id);
        if (anim) anim.pressed = false;
      }
    }
    onGlobalMouseMove(nx, ny) {
      const now = performance.now();
      const moveDelta = Math.hypot(nx - this.lastMouseNX, ny - this.lastMouseNY);
      if (!this.embedded) {
        this.hasGlobalScreenCursor = true;
      }
      const jitterThreshold = this.asleep || this.sleepAmount > 0.35 ? 6e-3 : 28e-4;
      if (moveDelta < jitterThreshold) {
        return;
      }
      this.lastMouseNX = nx;
      this.lastMouseNY = ny;
      this.lastCursorEyeAt = now;
      if (!this.mouseVisible && !this.tabletActive) {
        if (!(this.asleep && this.sleepAmount > 0.92)) {
          this.wakeAmbient(now);
        }
        return;
      }
      const typingNow = now - this.lastAnyKeyAt < 500 || this.heldKeys.size > 0;
      if (typingNow && moveDelta < 0.015) {
        return;
      }
      this.wakeCat(now, "abrupt", false);
      if (!this.embedded) {
        this.recordPointerSpeed(nx, ny, now);
      }
      if (this.pad.enabled && !this.tabletActive) {
        this.pad.onPointerMove(nx, ny, now);
      }
      this.mouseTargetOffsetX = (nx - 0.5) * (this.catBreed === "dafeiyu" ? 14 : 20);
      this.mouseTargetOffsetY = (ny - 0.5) * (this.catBreed === "dafeiyu" ? 11 : 18);
      this.tabletTargetPenX = (Math.max(0, Math.min(1, nx)) - 0.5) * 2;
      this.tabletTargetPenY = (Math.max(0, Math.min(1, ny)) - 0.5) * 2;
      this.lastMouseMoveAt = now;
      this.leftPaw.mode = "mouse";
      this.leftPaw.lastActiveAt = now;
    }
    getMouseButtonColors() {
      const primary = this.customSkin ? this.customSkin.accentColor : this.catBreed === "dafeiyu" ? "#5cc8ff" : this.catBreed === "ragdoll" ? "#7ac7ff" : "#d4f044";
      const scroll = this.customSkin ? this.customSkin.accentSideColor : this.catBreed === "dafeiyu" ? "#2563eb" : this.catBreed === "ragdoll" ? "#4690d8" : "#92ba12";
      const isWarmAccent = /^#(f[a-f0-9][89a-c]|ff[789a-c]|e[89a-f][789a])/i.test(primary);
      const rightColor = isWarmAccent ? "#58c7ff" : "#ff7b3b";
      return { left: primary, right: rightColor, middle: scroll };
    }
    spawnMouseBadge(button, now) {
      if (this.pad.enabled && !this.tabletActive) return;
      if (!this.showKeyBubbles) return;
      const colors = this.getMouseButtonColors();
      const label = button === "left" ? "LMB" : button === "right" ? "RMB" : "MMB";
      const color = button === "left" ? colors.left : button === "right" ? colors.right : colors.middle;
      const mx = this.mouseBaseX + this.mouseOffsetX;
      const my = this.mouseBaseY + this.mouseOffsetY;
      const sideShift = button === "left" ? 10 : button === "right" ? -10 : 0;
      if (this.mouseBadges.length >= 2) {
        this.mouseBadges.shift();
      }
      this.mouseBadges.push({
        id: this.nextBubbleId++,
        label,
        color,
        x: Math.max(24, mx + sideShift),
        y: my - 30,
        createdAt: now,
        lifetime: 560
      });
    }
    onMouseDown(button, point) {
      if (!this.mouseVisible && !this.tabletActive) return;
      if (this.pad.enabled && !this.tabletActive) this.pad.press(point);
      const now = performance.now();
      this.wakeCat(now, "abrupt");
      this.squashSpring.kick(1.2);
      if (button === "left") {
        this.mouseLeftDown = true;
        this.mouseDownAt.left = now;
        this.mouseLeftPress = 1;
        this.spawnMouseBadge("left", now);
      } else if (button === "right") {
        this.mouseRightDown = true;
        this.mouseDownAt.right = now;
        this.mouseRightPress = 1;
        this.spawnMouseBadge("right", now);
      } else if (button === "middle") {
        this.mouseMiddleDown = true;
        this.mouseDownAt.middle = now;
        this.mouseMiddlePress = 1;
        this.spawnMouseBadge("middle", now);
      }
      this.lastMouseMoveAt = now;
      this.lastMouseClickAt = now;
      this.dafeiyu.resetLeftHandForMouse();
      this.dafeiyu.onMouseAction(now);
      this.leftPaw.mode = "mouse";
      this.leftPaw.impactSquash = 0.72;
      this.leftPaw.lastActiveAt = now;
    }
    onMouseUp(button) {
      if (!this.mouseVisible && !this.tabletActive) return;
      this.wakeAction();
      if (button === "left") {
        this.mouseLeftDown = false;
        this.mouseDownAt.left = 0;
      } else if (button === "right") {
        this.mouseRightDown = false;
        this.mouseDownAt.right = 0;
      } else if (button === "middle") {
        this.mouseMiddleDown = false;
        this.mouseDownAt.middle = 0;
      }
    }
    onMouseWheel(delta = 0) {
      if (!this.mouseVisible && !this.tabletActive) return;
      const now = performance.now();
      if (this.pad.enabled && !this.tabletActive && delta !== 0) {
        this.pad.onScroll(delta, now);
      }
      this.wakeCat(now, "abrupt");
      this.mouseScrollFlash = 1;
      this.lastMouseMoveAt = now;
      this.lastMouseClickAt = now;
      this.dafeiyu.resetLeftHandForMouse();
      this.dafeiyu.onMouseAction(now);
      this.leftPaw.mode = "mouse";
      this.leftPaw.lastActiveAt = now;
    }
    resetPetStrokes() {
      this.lastPetCursorX = null;
      this.lastPetCursorY = null;
      this.petAnchorX = null;
      this.petAnchorY = null;
      this.petStrokeDirX = 0;
      this.petStrokeDirY = 0;
      this.petStrokeTravel = 0;
      this.petReverseTravel = 0;
      this.petStrokeCount = 0;
    }
    isCursorNearDafeiyuPeekHead(relX, relY) {
      if (this.catBreed !== "dafeiyu" || this.peekAmount <= 0.35) return false;
      const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
      if (this.embedded) {
        const lx2 = relX * this.logicalW;
        const ly2 = relY * this.logicalH;
        if (this.hitTestCatZoneLogical(lx2, ly2) !== "head") return false;
        const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
        const s = Math.max(1e-3, uniformScale);
        const leftEdge = -offsetX / s;
        const rightEdge = (this.canvas.width - offsetX) / s;
        const topEdge = -offsetY / s;
        const bottomEdge = (this.canvas.height - offsetY) / s;
        const dx2 = lx2 - pivotX;
        const dy2 = ly2 - pivotY;
        const cos2 = Math.cos(rot);
        const sin2 = Math.sin(rot);
        const vx = pivotX + tx + dx2 * cos2 - dy2 * sin2;
        const vy = pivotY + ty + dx2 * sin2 + dy2 * cos2;
        return vx >= leftEdge && vx <= rightEdge && vy >= topEdge && vy <= bottomEdge;
      }
      if (relX < 0 || relX > 1 || relY < 0 || relY > 1) return false;
      const rawX = relX * this.logicalW;
      const rawY = relY * this.logicalH;
      const dx = rawX - (pivotX + tx);
      const dy = rawY - (pivotY + ty);
      const cos = Math.cos(-rot);
      const sin = Math.sin(-rot);
      const lx = pivotX + dx * cos - dy * sin;
      const ly = pivotY + dx * sin + dy * cos;
      return this.hitTestCatZoneLogical(lx, ly) === "head";
    }
    onWindowCursor(relX, relY, overCat, input = "pointer") {
      const now = performance.now();
      const cursorDelta = Math.hypot(relX - this.cursorRelX, relY - this.cursorRelY);
      const hasPointerPosition = input === "pointer";
      const effectiveOverCat = overCat || hasPointerPosition && this.isCursorNearDafeiyuPeekHead(relX, relY);
      if (relX !== this.cursorRelX || relY !== this.cursorRelY || effectiveOverCat !== this.cursorOverCat || hasPointerPosition !== this.hasPointerPosition) {
        if (!(this.asleep && this.sleepAmount > 0.92 && !effectiveOverCat)) {
          this.wakeAmbient(now);
        }
        if (cursorDelta > 15e-4) {
          this.lastCursorEyeAt = now;
        }
      }
      this.hasPointerPosition = hasPointerPosition;
      this.cursorRelX = relX;
      this.cursorRelY = relY;
      this.cursorOverCat = effectiveOverCat;
      if (effectiveOverCat && !this.mouseLeftDown && !this.mouseRightDown && now >= this.boopUntil) {
        const now2 = performance.now();
        const px = relX * this.logicalW;
        const py = relY * this.logicalH;
        if (this.lastPetCursorX !== null && this.lastPetCursorY !== null) {
          const dx = px - this.lastPetCursorX;
          const dy = py - this.lastPetCursorY;
          const dist = Math.hypot(dx, dy);
          if (dist > 1.5 && dist < 80) {
            this.lastPetMoveAt = now2;
            const MIN_STROKE_PX = 14;
            const REQUIRED_STROKES = 2;
            if (this.petAnchorX === null || this.petAnchorY === null) {
              this.petAnchorX = this.lastPetCursorX;
              this.petAnchorY = this.lastPetCursorY;
            }
            if (this.petStrokeDirX === 0 && this.petStrokeDirY === 0) {
              const vx = px - this.petAnchorX;
              const vy = py - this.petAnchorY;
              const segLen = Math.hypot(vx, vy);
              if (segLen >= MIN_STROKE_PX) {
                this.petStrokeDirX = vx / segLen;
                this.petStrokeDirY = vy / segLen;
                this.petStrokeTravel = segLen;
                this.petReverseTravel = 0;
              }
            } else {
              const ux = dx / dist;
              const uy = dy / dist;
              const dot = ux * this.petStrokeDirX + uy * this.petStrokeDirY;
              if (dot >= 0.35) {
                this.petStrokeTravel += dist;
                this.petReverseTravel = Math.max(0, this.petReverseTravel - dist * 0.5);
              } else {
                this.petReverseTravel += dist;
                if (this.petStrokeTravel >= MIN_STROKE_PX && this.petReverseTravel >= MIN_STROKE_PX) {
                  this.petStrokeCount += 1;
                  this.petStrokeDirX = ux;
                  this.petStrokeDirY = uy;
                  this.petStrokeTravel = this.petReverseTravel;
                  this.petReverseTravel = 0;
                  this.petAnchorX = this.lastPetCursorX;
                  this.petAnchorY = this.lastPetCursorY;
                }
              }
            }
            if (this.petStrokeCount >= REQUIRED_STROKES) {
              const zone = this.hitTestCatZoneLogical(px, py);
              if (zone === "chin") {
                this.chinScratchEnergy = Math.min(1.4, this.chinScratchEnergy + dist * 0.018);
                this.nextHeartAt = Math.min(this.nextHeartAt, now2 + 180);
                this.onInteractionSync?.({ kind: "pet", zone: "chin" });
              } else {
                this.petEnergy = Math.min(1, this.petEnergy + dist * 0.015);
                if (this.petEnergy > 0.55) {
                  this.hadHeartyPet = true;
                }
                this.onInteractionSync?.({ kind: "pet", zone: "head" });
              }
              this.wakeCat(now2, "gentle");
              this.wakeAt = -1e4;
              this.isCross = false;
              this.annoy = 0;
            }
          }
        } else {
          this.petAnchorX = px;
          this.petAnchorY = py;
        }
        this.lastPetCursorX = px;
        this.lastPetCursorY = py;
      } else {
        this.resetPetStrokes();
      }
    }
    // ---- Keyboard projection ----
    projectKeyboardPoint(uCol, rowPos) {
      const layout = getKeyboardLayout(this.keyboardLayout);
      const isCatFacing = this.keyboardOrientation === "cat";
      const screenU = isCatFacing ? layout.totalUnits - uCol : uCol;
      const screenRow = isCatFacing ? layout.totalRows - rowPos : rowPos;
      const padX = 7;
      const padY = 6;
      const innerW = this.kbWidth - padX * 2;
      const innerH = this.kbHeight - padY * 2;
      const localX = -innerW / 2 + screenU / layout.totalUnits * innerW;
      const localY = -innerH / 2 + screenRow / layout.totalRows * innerH;
      const depthFactor = 0.94 + screenRow / layout.totalRows * 0.09;
      const px = localX * depthFactor;
      const py = localY;
      const cos = Math.cos(this.kbTiltRad);
      const sin = Math.sin(this.kbTiltRad);
      return {
        x: this.kbCenterX + px * cos - py * sin,
        y: this.kbCenterY + px * sin + py * cos
      };
    }
    getKeyWorldCenter(spec) {
      const layout = getKeyboardLayout(this.keyboardLayout);
      const isCatFacing = this.keyboardOrientation === "cat";
      const uClamped = Math.max(0.65, Math.min(layout.totalUnits - 0.65, spec.uStart + spec.uWidth * 0.5));
      const rY = spec.rowY ?? spec.row;
      const rSpan = spec.rowSpan ?? 1;
      let rowPos = rY + rSpan * 0.5;
      if (isCatFacing && rY <= 0.1) {
        rowPos = rY + 0.68;
      } else if (!isCatFacing && rY + rSpan >= layout.totalRows - 0.1) {
        rowPos = rY + rSpan - (rSpan < 1 ? rSpan / 2 : 0.68);
      }
      return this.projectKeyboardPoint(uClamped, rowPos);
    }
    clampToKeyboardSurface(pt) {
      const dx = pt.x - this.kbCenterX;
      const dy = pt.y - this.kbCenterY;
      const cos = Math.cos(-this.kbTiltRad);
      const sin = Math.sin(-this.kbTiltRad);
      const lx = dx * cos - dy * sin;
      const ly = dx * sin + dy * cos;
      const maxX = this.kbWidth * 0.5 - 15;
      const minY = -this.kbHeight * 0.5 + 8;
      const maxY = this.kbHeight * 0.5 - 14;
      const cx = Math.max(-maxX, Math.min(maxX, lx));
      const cy = Math.max(minY, Math.min(maxY, ly));
      const rcos = Math.cos(this.kbTiltRad);
      const rsin = Math.sin(this.kbTiltRad);
      return {
        x: this.kbCenterX + cx * rcos - cy * rsin,
        y: this.kbCenterY + cx * rsin + cy * rcos
      };
    }
    spawnBubble(label, isSpace, keyX, now) {
      if (this.bubbles.length >= 6) {
        this.bubbles.shift();
      }
      const minX = this.keyboardLayout === "108" ? 145 : this.keyboardLayout === "98" ? 136 : 125;
      const maxX = this.logicalW - 105;
      const baseX = Math.max(minX, Math.min(maxX, keyX * 0.45 + this.kbCenterX * 0.55));
      const staggerY = 258 + (this.nextBubbleId % 3 - 1) * 10 + (Math.random() - 0.5) * 6;
      this.bubbles.push({
        id: this.nextBubbleId++,
        label,
        isSpace,
        x: baseX,
        targetX: baseX,
        y: 292,
        targetY: staggerY,
        rot: (Math.random() - 0.5) * 4.5 * Math.PI / 180,
        createdAt: now,
        lifetime: 940
      });
      this.layoutBubbles();
    }
    layoutBubbles() {
      const count = this.bubbles.length;
      if (count === 0) return;
      const widths = this.bubbles.map((b) => b.isSpace ? 40 : Math.max(25, b.label.length * 7.5 + 14));
      const gap = 3.5;
      const totalW = widths.reduce((a, b) => a + b, 0) + gap * (count - 1);
      const anchor = this.kbCenterX + 12;
      const leftBound = this.keyboardLayout === "108" ? 140 : this.keyboardLayout === "98" ? 133 : 126;
      const rightBound = this.logicalW - 82;
      let cursor = Math.max(leftBound, Math.min(rightBound - totalW, anchor - totalW * 0.5));
      for (let i = 0; i < count; i++) {
        const w = widths[i];
        this.bubbles[i].targetX = cursor + w * 0.5;
        cursor += w + gap;
      }
    }
    // ---- Simulation update ----
    update(dt, now) {
      this.elapsed += dt;
      const MOUSE_STUCK_FALLBACK_MS = 1e4;
      const lastMouseActivity = Math.max(this.lastMouseMoveAt, this.lastMouseClickAt);
      if (this.mouseLeftDown && now - Math.max(lastMouseActivity, this.mouseDownAt.left) > MOUSE_STUCK_FALLBACK_MS) {
        this.mouseLeftDown = false;
        this.mouseDownAt.left = 0;
      }
      if (this.mouseRightDown && now - Math.max(lastMouseActivity, this.mouseDownAt.right) > MOUSE_STUCK_FALLBACK_MS) {
        this.mouseRightDown = false;
        this.mouseDownAt.right = 0;
      }
      if (this.mouseMiddleDown && now - Math.max(lastMouseActivity, this.mouseDownAt.middle) > MOUSE_STUCK_FALLBACK_MS) {
        this.mouseMiddleDown = false;
        this.mouseDownAt.middle = 0;
      }
      const KEY_HOLD_STALE_MS = 15e3;
      for (const [vk, held] of this.heldKeys) {
        if (now - held.at > KEY_HOLD_STALE_MS) {
          this.heldKeys.delete(vk);
          const anim = this.keyAnims.get(held.specId);
          if (anim) anim.pressed = false;
        }
      }
      for (const [vk, heldAt] of this.catTailHeldAt) {
        if (now - heldAt > KEY_HOLD_STALE_MS) {
          this.catTailHeldAt.delete(vk);
          this.catTail.heldVks.delete(vk);
          if (this.catTail.heldVks.size === 0) {
            this.catTail.releaseAt = now;
          }
        }
      }
      if (this.petStrokeCount > 0 && now - this.lastPetMoveAt > 2200) {
        this.resetPetStrokes();
      }
      const mLerp = 1 - Math.exp(-28 * dt);
      this.mouseOffsetX += (this.mouseTargetOffsetX - this.mouseOffsetX) * mLerp;
      this.mouseOffsetY += (this.mouseTargetOffsetY - this.mouseOffsetY) * mLerp;
      if (!this.mouseLeftDown && this.mouseLeftPress > 0) {
        this.mouseLeftPress = Math.max(0, this.mouseLeftPress - dt * 5.8);
      }
      if (!this.mouseRightDown && this.mouseRightPress > 0) {
        this.mouseRightPress = Math.max(0, this.mouseRightPress - dt * 5.8);
      }
      if (!this.mouseMiddleDown && this.mouseMiddlePress > 0) {
        this.mouseMiddlePress = Math.max(0, this.mouseMiddlePress - dt * 5.8);
      }
      this.mouseScrollFlash = Math.max(0, this.mouseScrollFlash - dt * 4.5);
      this.mouseBadges = this.mouseBadges.filter((b) => now - b.createdAt < b.lifetime);
      while (this.recentKeyTimes.length > 0 && now - this.recentKeyTimes[0] > 950) {
        this.recentKeyTimes.shift();
      }
      const targetTypingEnergy = Math.min(1, this.recentKeyTimes.length / 7);
      this.typingEnergy += (targetTypingEnergy - this.typingEnergy) * (1 - Math.exp(-9 * dt));
      const isTypingRecently = now - this.lastAnyKeyAt < 650 || this.heldKeys.size > 0 || this.catTail.heldVks.size > 0;
      const isCatMode = this.catBreed !== "dafeiyu";
      const previewWanted = this.peekPreviewEdge !== "none";
      const scruffWanted = isCatMode && !this.privacyMode && !previewWanted && (this.isDragging || now < this.scruffDemoUntil);
      const peekWanted = previewWanted || this.peekEdge !== "none" && !scruffWanted;
      const peekGoal = previewWanted ? 0.9 : peekWanted ? 1 : 0;
      this.peekAmount = Math.max(0, Math.min(1.06, this.peekSpring.step(peekGoal, dt)));
      const peekClamped = Math.min(1, this.peekAmount);
      const peekHoverWanted = peekWanted && !this.privacyMode && this.cursorOverCat || previewWanted ? 1 : 0;
      this.peekHover = Math.max(0, Math.min(1, this.peekHoverSpring.step(peekHoverWanted, dt)));
      this.peekTransform = this.computePeekTransform2D();
      const wasScruffDemo = !this.isDragging && this.scruffDemoUntil > 0 && now >= this.scruffDemoUntil;
      if (wasScruffDemo) {
        this.scruffDemoUntil = -1e4;
        if (this.scruffAmount > 0.25) {
          this.onScruffLand(now);
        }
      }
      this.scruffAmount = Math.max(0, Math.min(1.12, this.scruffSpring.step(scruffWanted ? 1 : 0, dt)));
      const scruffClamped = Math.min(1, this.scruffAmount);
      const scruffTargetSwing = scruffWanted ? Math.max(-2, Math.min(2, -this.scruffDragVelX * 1.05 + Math.sin(this.elapsed * 3.9) * (now < this.scruffDemoUntil ? 1.05 : 0.44))) : 0;
      this.scruffSwing = Math.max(-2.2, Math.min(2.2, this.scruffSwingSpring.step(scruffTargetSwing, dt)));
      this.scruffDragVelX *= Math.exp(-5.5 * dt);
      const dizzyActive = isCatMode && !this.privacyMode && now < this.dizzyUntil;
      this.dizzyAmount += ((dizzyActive ? 1 : 0) - this.dizzyAmount) * (1 - Math.exp(-(dizzyActive ? 14 : 5.5) * dt));
      if (this.dizzyAmount < 4e-3 && !dizzyActive) this.dizzyAmount = 0;
      if (this.dizzyAmount > 4e-3) {
        this.dizzyPhase = (this.dizzyPhase + dt * (7.2 + this.dizzyAmount * 3.6 + Math.abs(this.scruffSwing) * 2.1)) % (Math.PI * 2);
        this.dizzyWobblePhase = (this.dizzyWobblePhase + dt * 4.4) % (Math.PI * 2);
        this.dizzyStarPhase = (this.dizzyStarPhase + dt * 3.4) % (Math.PI * 2);
      }
      const boopActive = isCatMode && !this.privacyMode && !scruffWanted && now < this.boopUntil;
      const boopElapsed = boopActive ? (now - this.boopStartAt) / 1e3 : -1;
      const targetBoop = boopActive ? 1 : 0;
      this.boopAmount += (targetBoop - this.boopAmount) * (1 - Math.exp(-(boopActive ? 18 : 8) * dt));
      if (this.boopAmount < 4e-3 && !boopActive) this.boopAmount = 0;
      this.boopCrossEye = boopActive && boopElapsed >= 0 && boopElapsed < 1.62 ? Math.sin(Math.min(1, boopElapsed / 0.08) * (Math.PI * 0.5)) * (1 - Math.max(0, (boopElapsed - 1.18) / 0.44)) : 0;
      if (boopActive && boopElapsed >= 0.42 && !this.boopSneezeFired) {
        this.boopSneezeFired = true;
        this.squashSpring.kick(2.6);
        const headPt = this.spinePoint(0.24, 0);
        for (const s of [-1, 0, 1]) {
          this.fxParticles.push({
            kind: "sneeze",
            x: headPt.x + this.faceTurnX * 0.7 + s * 7,
            y: headPt.y + 14,
            vx: s * 46 + (Math.random() - 0.5) * 14,
            vy: 12 + Math.random() * 14,
            size: 7.5 - Math.abs(s) * 1.4,
            createdAt: now,
            lifetime: 380
          });
        }
      }
      this.boopShake = boopActive && boopElapsed >= 0.42 && boopElapsed < 0.84 ? Math.sin((boopElapsed - 0.42) * 44) * 0.2 * (1 - (boopElapsed - 0.42) / 0.42) : 0;
      this.chinScratchEnergy = Math.max(
        0,
        this.chinScratchEnergy - dt * (this.cursorOverCat ? 0.2 : 0.95)
      );
      const chinActive = isCatMode && !this.privacyMode && !this.isCross && !scruffWanted && this.chinScratchEnergy > 0.22;
      this.chinAmount += ((chinActive ? 1 : 0) - this.chinAmount) * (1 - Math.exp(-10 * dt));
      if (this.chinAmount < 4e-3 && !chinActive) this.chinAmount = 0;
      if (chinActive && this.chinAmount > 0.42 && now >= this.nextHeartAt) {
        this.nextHeartAt = now + 440 + Math.random() * 240;
        const headPt = this.spinePoint(0.24, 0);
        const side = Math.random() < 0.5 ? -1 : 1;
        this.fxParticles.push({
          kind: "heart",
          x: headPt.x + side * (36 + Math.random() * 14),
          y: headPt.y + 4 + Math.random() * 10,
          vx: side * 8,
          vy: -32 - Math.random() * 12,
          size: 12 + Math.random() * 3,
          createdAt: now,
          lifetime: 1450
        });
      }
      this.tailRecoil = Math.max(0, Math.min(1.2, this.tailRecoilSpring.step(0, dt)));
      const tailGlanceNow = isCatMode && !this.privacyMode && !this.isCross && !scruffWanted && now < this.tailGlanceUntil;
      this.tailGlanceAmount += ((tailGlanceNow ? 1 : 0) - this.tailGlanceAmount) * (1 - Math.exp(-12 * dt));
      if (this.tailGlanceAmount < 4e-3 && !tailGlanceNow) this.tailGlanceAmount = 0;
      const tailYowlSample = isCatMode && !this.privacyMode && !scruffWanted && !boopActive && !dizzyActive ? sampleTailYowlMouth((now - this.tailYowlStartAt) / 1e3) : { open: 0, width: 1 };
      this.tailYowlAmount += (tailYowlSample.open - this.tailYowlAmount) * (1 - Math.exp(-38 * dt));
      if (this.tailYowlAmount < 4e-3 && tailYowlSample.open <= 0) this.tailYowlAmount = 0;
      this.tailYowlWidth += (tailYowlSample.width - this.tailYowlWidth) * (1 - Math.exp(-28 * dt));
      this.updateTreatState2D(dt, now);
      const sleepAfterMs = this.embedded ? 2e4 : 28e3;
      const idleMs = now - this.lastInputAt;
      const blockingSleep = scruffWanted || dizzyActive || peekWanted || boopActive || chinActive || this.treatActive || this.petEnergy >= 0.15 || this.pad.enabled && this.pad.points.length > 0 || this.idleAct !== null && ["doze", "yawn", "stretch", "groom", "knead"].includes(this.idleAct.kind);
      if (isCatMode && !this.privacyMode && !this.asleep && !blockingSleep && idleMs > sleepAfterMs) {
        this.asleep = true;
        this.isCross = false;
        this.idleAct = null;
        this.nextZAt = now + 900;
      }
      const wantSleep = isCatMode && this.asleep && !this.privacyMode && !scruffWanted ? 1 : 0;
      this.sleepAmount += (wantSleep - this.sleepAmount) * (1 - Math.exp(-(wantSleep ? 1.5 : 6.5) * dt));
      if (this.sleepAmount < 2e-3 && !wantSleep) this.sleepAmount = 0;
      const breathFreq = 2.1 - this.sleepAmount * 0.95;
      this.breathPhase = (this.breathPhase + dt * breathFreq) % (Math.PI * 2);
      const tailDriftFreq = 0.9 + this.typingEnergy * 1.4 + (this.treatActive ? 2.1 : 0);
      this.tailDriftPhase = (this.tailDriftPhase + dt * tailDriftFreq) % (Math.PI * 2);
      while (this.pointerSamples.length > 0 && now - this.pointerSamples[0].t > 220) {
        this.pointerSamples.shift();
      }
      const pointerSpeed = this.pointerSamples.reduce((acc, s) => acc + s.dist, 0) / 0.22;
      const canTriggerCurious = isCatMode && !this.asleep && !this.privacyMode && !this.isCross && !scruffWanted && !boopActive && !chinActive && now - this.lastAnyKeyAt > 900;
      if (canTriggerCurious && this.pointerSamples.length >= 4 && pointerSpeed > 0.92) {
        this.curiousUntil = Math.max(this.curiousUntil, now + 2200);
      }
      const curiousNow = isCatMode && !this.asleep && !this.privacyMode && !this.isCross && !scruffWanted && !boopActive && (now < this.curiousUntil || this.treatActive && (this.treatPhase === "tracking" || this.treatPhase === "approach"));
      this.curiousAmount = Math.max(0, Math.min(1.2, this.curiousSpring.step(curiousNow ? 1 : 0, dt)));
      const curiousClamped = Math.min(1, this.curiousAmount);
      if (isCatMode && !this.privacyMode && !this.asleep && !scruffWanted) {
        const cps = this.recentKeyTimes.length / 0.95;
        if (cps > 8.5) {
          this.pokeAnnoy((cps - 8.5) * 0.055 * dt, now);
        } else if (this.isCross && now - this.lastAnyKeyAt < 900 && this.recentKeyTimes.length >= 4) {
          this.lastPokeAt = now;
        }
        if (now - this.lastPokeAt > 2200) {
          this.annoy = Math.max(0, this.annoy - 0.15 * dt);
        }
        if (!this.isCross && this.annoy >= 0.62) {
          this.isCross = true;
          this.crossSince = now;
          this.crossHuffDir = this.cursorRelX >= 0.5 ? -1 : 1;
          this.thumpPhase = 0;
          this.curiousUntil = -1e4;
          this.idleAct = null;
        } else if (this.isCross && this.annoy < 0.26 && now - this.crossSince > 3200) {
          this.isCross = false;
        }
      } else {
        this.isCross = false;
        this.annoy = Math.max(0, this.annoy - 0.35 * dt);
      }
      const crossTarget = this.isCross ? 1 : 0;
      this.crossAmount = Math.max(0, Math.min(1, this.crossSpring.step(crossTarget, dt)));
      if (this.hadHeartyPet && this.petEnergy < 0.14 && this.petEndedAt < now - 8e3) {
        this.petEndedAt = now;
      }
      if (this.idleAct && now > this.idleAct.t0 + this.idleAct.dur) {
        this.idleAct = null;
      }
      if (isCatMode && !this.idleAct && !this.asleep && !this.privacyMode && !scruffWanted && !peekWanted && !boopActive && !chinActive && !this.treatActive && this.petEnergy < 0.15 && !this.isCross && !curiousNow) {
        const hour = (/* @__PURE__ */ new Date()).getHours();
        const isLateNight = hour >= 23 || hour < 5;
        const dozeStartMs = this.embedded ? 13500 : isLateNight ? 16e3 : 20500;
        const yawnStartMs = this.embedded ? 1e4 : isLateNight ? 11500 : 14500;
        if (this.hadHeartyPet && now - this.petEndedAt > 1200 && now - this.petEndedAt < 6e3) {
          this.hadHeartyPet = false;
          this.idleAct = { kind: "knead", t0: now, dur: 3800, side: 1 };
          this.kneadPhase = 0;
          this.nextIdleActAt = now + 5600;
          this.wakeAmbient(now);
        } else if (!this.dozeDoneThisIdle && idleMs > dozeStartMs && idleMs < sleepAfterMs - 1500) {
          this.dozeDoneThisIdle = true;
          this.dozeJoltFired = false;
          this.idleAct = { kind: "doze", t0: now, dur: 3500, side: Math.random() < 0.5 ? -1 : 1 };
          this.nextIdleActAt = now + 4800;
          this.wakeAmbient(now);
        } else if (!this.yawnDoneThisIdle && idleMs > yawnStartMs && idleMs < dozeStartMs) {
          this.yawnDoneThisIdle = true;
          this.idleAct = { kind: "yawn", t0: now, dur: 2500, side: Math.random() < 0.5 ? -1 : 1 };
          this.nextIdleActAt = now + 4200;
          this.wakeAmbient(now);
        } else if (now >= this.nextIdleActAt && idleMs > 2600) {
          const pool2 = idleMs > 7500 ? ["tilt", "ear", "slowBlink", "look", "tail", "groom", "groom", "stretch", "knead", "yawn"] : ["tilt", "tilt", "ear", "slowBlink", "look", "tail"];
          const kind = pool2[Math.floor(Math.random() * pool2.length)];
          const durMap = {
            tilt: 1900,
            ear: 460,
            slowBlink: 1450,
            look: 2100,
            tail: 1100,
            doze: 3500,
            yawn: 2500,
            stretch: 2700,
            groom: 3400,
            knead: 3800
          };
          this.dozeJoltFired = false;
          this.groomSparkleSpawned = false;
          this.kneadPhase = 0;
          this.idleAct = {
            kind,
            t0: now,
            dur: durMap[kind],
            side: Math.random() < 0.5 ? -1 : 1
          };
          this.nextIdleActAt = now + durMap[kind] + 3200 + Math.random() * 4400;
          this.wakeAmbient(now);
        }
      }
      const act = this.idleAct;
      const actU = act ? Math.max(0, Math.min(1, (now - act.t0) / act.dur)) : 0;
      const smoothstep = (a, b, x) => {
        const t2 = Math.max(0, Math.min(1, (x - a) / (b - a)));
        return t2 * t2 * (3 - 2 * t2);
      };
      const actEnv = act ? smoothstep(0, 0.25, actU) * (1 - smoothstep(0.7, 1, actU)) : 0;
      let targetDozeLid = 0;
      let targetDozeNod = 0;
      let targetYawn = 0;
      let targetStretch = 0;
      let targetGroom = 0;
      let targetGroomLick = 0;
      let targetEarPressL = 0;
      let targetEarPressR = 0;
      let targetKnead = 0;
      let groomHeadBob = 0;
      let groomHeadTilt = 0;
      let dozeTilt = 0;
      if (act && act.kind === "doze") {
        if (actU < 0.54) {
          const p = actU / 0.54;
          const dipWave = p < 0.42 ? Math.sin(p / 0.42 * Math.PI) * 0.45 : smoothstep(0.38, 1, p);
          targetDozeLid = Math.min(0.86, 0.25 + dipWave * 0.65);
          targetDozeNod = dipWave;
          dozeTilt = act.side * 0.14 * dipWave;
        } else {
          if (!this.dozeJoltFired) {
            this.dozeJoltFired = true;
            this.squashSpring.kick(-2.2);
            this.headTiltSpring.kick(-act.side * 1.6);
            this.earPerkSpring.kick(2.6);
            this.earTwitchLeft = 1;
            this.earTwitchRight = 1;
          }
          const post = (actU - 0.54) / 0.46;
          targetDozeLid = post > 0.72 ? Math.sin((post - 0.72) / 0.28 * Math.PI) * 0.75 : 0;
          targetDozeNod = -0.18 * (1 - smoothstep(0, 0.35, post));
          dozeTilt = -act.side * 0.12 * Math.sin(Math.min(1, post / 0.55) * Math.PI);
        }
      } else if (act && act.kind === "yawn") {
        targetYawn = smoothstep(0.06, 0.34, actU) * (1 - smoothstep(0.68, 0.94, actU));
        if (actU > 0.82 && actU < 0.96) {
          dozeTilt = Math.sin((actU - 0.82) * 58) * 0.08 * (1 - (actU - 0.82) / 0.14);
        }
      } else if (act && act.kind === "stretch") {
        targetStretch = smoothstep(0.06, 0.28, actU) * (1 - smoothstep(0.74, 0.96, actU));
      } else if (act && act.kind === "groom") {
        targetGroom = smoothstep(0, 0.14, actU) * (1 - smoothstep(0.86, 1, actU));
        if (actU >= 0.12 && actU < 0.44) {
          const lp = (actU - 0.12) / 0.32 * 2;
          const beat = Math.sin(lp % 1 * Math.PI);
          targetGroomLick = beat;
          groomHeadBob = beat * 0.45;
          groomHeadTilt = act.side * 0.13;
        } else if (actU >= 0.44 && actU < 0.84) {
          const wp = (actU - 0.44) / 0.4 * 2;
          const frac = wp % 1;
          const earContact = Math.sin(smoothstep(0.18, 0.78, frac) * Math.PI);
          if (act.side < 0) targetEarPressL = earContact;
          else targetEarPressR = earContact;
          groomHeadTilt = act.side * (-0.1 + Math.sin(frac * Math.PI) * 0.18);
        } else if (actU >= 0.84 && !this.groomSparkleSpawned) {
          this.groomSparkleSpawned = true;
          const headPt = this.spinePoint(0.24, 0);
          for (const k of [0, 1]) {
            this.fxParticles.push({
              kind: "sparkle",
              x: headPt.x + act.side * (34 + k * 14),
              y: headPt.y - 10 + k * 16,
              vx: act.side * (10 + k * 6),
              vy: -18 - k * 8,
              size: 10 - k * 2,
              createdAt: now,
              lifetime: 640
            });
          }
        }
      } else if (act && act.kind === "knead") {
        targetKnead = smoothstep(0, 0.14, actU) * (1 - smoothstep(0.84, 1, actU));
        this.kneadPhase += dt * 4.4;
      }
      const vigLerp = 1 - Math.exp(-12 * dt);
      this.dozeLidClose += (targetDozeLid - this.dozeLidClose) * vigLerp;
      this.dozeNod += (targetDozeNod - this.dozeNod) * (1 - Math.exp(-9 * dt));
      this.yawnAmount += (targetYawn - this.yawnAmount) * vigLerp;
      this.stretchAmount += (targetStretch - this.stretchAmount) * (1 - Math.exp(-8 * dt));
      this.groomAmount += (targetGroom - this.groomAmount) * vigLerp;
      this.groomLickAmount += (targetGroomLick - this.groomLickAmount) * (1 - Math.exp(-18 * dt));
      this.groomEarPressLeft += (targetEarPressL - this.groomEarPressLeft) * (1 - Math.exp(-16 * dt));
      this.groomEarPressRight += (targetEarPressR - this.groomEarPressRight) * (1 - Math.exp(-16 * dt));
      this.kneadAmount += (targetKnead - this.kneadAmount) * (1 - Math.exp(-9 * dt));
      const peekCalm = 1 - peekClamped;
      const targetHunch = scruffClamped > 0.1 || peekWanted ? 0 : isTypingRecently ? 0.45 + this.typingEnergy * 0.55 : curiousClamped * 0.28 + groomHeadBob * 0.52 + this.kneadAmount * 0.24;
      this.typingHunch = Math.max(0, Math.min(1.2, this.hunchSpring.step(targetHunch * peekCalm, dt)));
      this.squashSpring.step(
        (this.sleepAmount * 0.35 - curiousClamped * 0.25 - this.yawnAmount * 0.3 - this.stretchAmount * 0.38 - scruffClamped * 0.28) * peekCalm,
        dt
      );
      const rockAcc = -this.strikeRock * 140 - this.strikeRockVel * 14;
      this.strikeRockVel += rockAcc * dt;
      this.strikeRock = Math.max(-1, Math.min(1, this.strikeRock + this.strikeRockVel * dt));
      this.bodyBob = Math.max(0, this.bodyBob - dt * 11.5);
      this.kbBounce = Math.max(0, this.kbBounce - dt * 15);
      const pureTypingActive = !peekWanted && isTypingRecently && this.leftPaw.mode !== "mouse";
      if (pureTypingActive) {
        this.typingGroovePhase += dt * (4.8 + this.typingEnergy * 5.2);
      }
      const grooveWave = Math.sin(this.typingGroovePhase) * (0.58 + this.typingEnergy * 0.44);
      const kneadSway = this.kneadAmount > 0.05 ? Math.sin(this.kneadPhase) * 0.22 * this.kneadAmount : 0;
      const targetTypingSway = peekWanted ? 0 : pureTypingActive ? Math.max(-1.1, Math.min(1.1, grooveWave * 0.72 + this.lastKeyBias * 0.55)) : this.leftPaw.mode === "mouse" && isTypingRecently ? Math.sin(this.typingGroovePhase) * 0.16 : kneadSway;
      const swayAcc = (targetTypingSway * peekCalm - this.typingSway) * 118 - this.typingSwayVel * 12.5;
      this.typingSwayVel += swayAcc * dt;
      this.typingSway = Math.max(-1.2, Math.min(1.2, this.typingSway + this.typingSwayVel * dt));
      let targetLean = 0;
      if (!peekWanted && this.leftPaw.mode === "mouse") {
        const mouseSweepBias = this.mouseOffsetX / 18 * 0.22;
        targetLean = this.rightPaw.mode === "poke" ? -0.52 + mouseSweepBias : -0.96 + mouseSweepBias;
      } else if (!peekWanted && this.catTail.reach > 0.05) {
        const tailDir = Math.max(-1, Math.min(1, (this.catTail.tipX - this.catCenterX) / (this.kbWidth * 0.5)));
        targetLean = tailDir * 0.14 * this.catTail.reach;
      }
      this.spineLean = this.spineLeanSpring.step(targetLean * peekCalm, dt);
      const eyeRefRelX = this.catCenterX / this.logicalW;
      const eyeRefRelY = (this.catTopY + 0.24 * this.catHeight) / this.logicalH;
      const localDx = this.cursorRelX - eyeRefRelX;
      const localDy = this.cursorRelY - eyeRefRelY;
      const localGx = Math.tanh(localDx * 2.15);
      const localGy = Math.tanh(localDy * 2.05);
      let gx = localGx;
      let gy = localGy;
      if (this.eyeGazeMode === "screen" && this.hasGlobalScreenCursor && !this.embedded) {
        const screenDx = Math.max(-1, Math.min(1, (this.lastMouseNX - 0.5) * 2));
        const screenDy = Math.max(-1, Math.min(1, (this.lastMouseNY - 0.5) * 2));
        const screenGx = Math.tanh(screenDx * 1.15);
        const screenGy = Math.tanh(screenDy * (screenDy < 0 ? 0.85 : 1.05));
        const localDist = Math.hypot(localDx, localDy);
        const localBlend = this.cursorOverCat ? 1 : 1 - smoothstep(0.38, 0.82, localDist);
        gx = screenGx * (1 - localBlend) + localGx * localBlend;
        gy = screenGy * (1 - localBlend) + localGy * localBlend;
      }
      const wakeElapsed = (now - this.wakeAt) / 1e3;
      const wakeShake = wakeElapsed >= 0 && wakeElapsed < 0.55 ? Math.sin(wakeElapsed * 36) * 0.18 * (1 - wakeElapsed / 0.55) : 0;
      const fidgetTilt = act && act.kind === "tilt" ? act.side * 0.19 * actEnv : 0;
      const curiousCock = curiousClamped * 0.16 * gx;
      const sleepTilt = this.sleepAmount * 0.08;
      const chinSway = this.chinAmount > 0.05 ? Math.sin(this.elapsed * 3.4) * 0.1 * this.chinAmount : 0;
      const scruffTilt = -scruffClamped * this.scruffSwing * 0.16;
      const dizzyPost = this.dizzyAmount * (1 - scruffClamped * 0.55);
      const dizzySway = dizzyPost > 0.01 ? Math.sin(this.dizzyWobblePhase) * 0.21 * dizzyPost : 0;
      const dizzyRemMs = this.dizzyUntil - now;
      const dizzyRecoveryShake = !scruffWanted && this.dizzyAmount > 0.12 && dizzyRemMs > 0 && dizzyRemMs < 420 ? Math.sin((1 - dizzyRemMs / 420) * Math.PI * 6) * 0.24 * (dizzyRemMs / 420) : 0;
      const treatTilt = this.treatActive && this.treatPhase === "licking" ? Math.sin(this.treatLickPhase * 0.5) * 0.1 : this.treatActive && this.treatPhase === "afterglow" ? Math.sin(this.treatLickPhase * 0.45) * 0.12 : this.treatActive ? Math.tanh((this.treatTipX - this.catCenterX) / 110) * 0.14 : 0;
      const desiredHeadTilt = this.typingSway * 0.18 + this.typingHunch * (this.strikeRock * 0.065 - 0.02) + this.spineLean * 0.085 + fidgetTilt + curiousCock + sleepTilt + dozeTilt + groomHeadTilt + chinSway + scruffTilt + dizzySway + treatTilt;
      this.headTilt = this.headTiltSpring.step(desiredHeadTilt, dt) + wakeShake + this.boopShake + dizzyRecoveryShake;
      this.petEnergy = Math.max(0, this.petEnergy - dt * (this.cursorOverCat ? 0.22 : 1.15));
      this.lastDt = dt;
      const wantSquint = (this.petEnergy > 0.3 || this.chinAmount > 0.25 || this.kneadAmount > 0.3) && !this.isCross && !scruffWanted && !boopActive && !dizzyActive ? 1 : 0;
      this.squintAmount += (wantSquint - this.squintAmount) * (1 - Math.exp(-12 * dt));
      const wantPrivacy = this.privacyMode ? 1 : 0;
      this.privacyClose += (wantPrivacy - this.privacyClose) * (1 - Math.exp(-14 * dt));
      if (this.catBreed !== "dafeiyu" && !this.privacyMode && !scruffWanted && !dizzyActive) {
        if (this.treatPhase === "licking") {
          catAudio.setPurrIntensity(0.76, "normal");
        } else if (this.chinAmount > 0.25) {
          catAudio.setPurrIntensity(this.chinAmount, "chin");
        } else if (this.petEnergy > 0.3 && this.squintAmount > 0.25) {
          catAudio.setPurrIntensity(this.squintAmount, "normal");
        } else if (this.kneadAmount > 0.25) {
          catAudio.setPurrIntensity(this.kneadAmount * 0.72, "knead");
        } else {
          catAudio.setPurrIntensity(0);
        }
      } else {
        catAudio.setPurrIntensity(0);
      }
      const earTarget = isCatMode ? 0.12 * this.typingEnergy * (1 - this.crossAmount) + 0.16 * curiousClamped + 0.14 * peekClamped * (0.4 + 0.6 * this.peekHover) * (1 - this.privacyClose) + (this.treatActive && (this.treatPhase === "tracking" || this.treatPhase === "approach") ? 0.16 : 0) - 0.2 * this.treatBlissAmt - 0.34 * this.treatImpatientAmt - 0.18 * this.squintAmount - 0.58 * this.crossAmount - 0.22 * scruffClamped - 0.28 * this.dizzyAmount - 0.26 * this.yawnAmount - 0.22 * this.stretchAmount - 0.12 * this.sleepAmount : 0;
      this.earPerkSpring.step(earTarget, dt);
      if (this.catBreed === "dafeiyu") {
        this.dafeiyu.update(dt, now, this.buildDaFeiYuLayout());
      } else {
        if (this.gamepadActive && !this.privacyMode && !this.asleep && this.peekAmount < 0.22) {
          const limbs = this.computeGamepad2DLimbs();
          if (limbs.tail) {
            if (!this.catTail.active && this.catTail.reach < 0.08) {
              const hipRight = this.spinePoint(0.84, 0);
              this.catTail.tipX = hipRight.x + 126;
              this.catTail.tipY = hipRight.y - 37;
            }
            const switched = !this.gpTailWasActive || limbs.tailKey !== this.gpTailLastTargetKey;
            this.catTail.active = true;
            this.catTail.targetX = limbs.tail.x;
            this.catTail.targetY = limbs.tail.y;
            this.catTail.patAt = now;
            this.catTail.releaseAt = now + 80;
            if (switched) {
              this.catTail.tapAt = now;
              this.catTail.impactSquash = 1;
            }
            this.gpTailWasActive = true;
            this.gpTailLastTargetKey = limbs.tailKey;
          } else if (this.gpTailWasActive) {
            this.gpTailWasActive = false;
            this.gpTailLastTargetKey = "";
            if (this.catTail.heldVks.size === 0) {
              this.catTail.releaseAt = now;
            }
          }
        } else if (this.gpTailWasActive) {
          this.gpTailWasActive = false;
          this.gpTailLastTargetKey = "";
        }
        if (this.privacyMode || this.asleep) {
          this.catTail.active = false;
          this.catTail.heldVks.clear();
        }
        const tailAge = Math.max(0, now - this.catTail.tapAt);
        const sinceLastPat = now - this.catTail.patAt;
        const tailPressing = this.catTail.active && (this.catTail.heldVks.size > 0 || this.gpTailWasActive || sinceLastPat < 155);
        const sinceTailRelease = this.catTail.heldVks.size > 0 || this.gpTailWasActive ? 0 : Math.max(0, now - Math.max(this.catTail.patAt + (this.gamepadActive ? 60 : 155), this.catTail.releaseAt));
        const releaseHoldMs = this.gamepadActive ? 130 : 460;
        if (this.catTail.active && !tailPressing && sinceTailRelease > releaseHoldMs) {
          this.catTail.active = false;
        }
        const targetReach = this.catTail.active ? 1 : 0;
        const reachRate = this.catTail.active ? 28 : 9.5;
        this.catTail.reach += (targetReach - this.catTail.reach) * (1 - Math.exp(-reachRate * dt));
        if (this.catTail.reach < 2e-3 && !this.catTail.active) this.catTail.reach = 0;
        let targetHover = 0;
        if (this.catTail.active) {
          if (tailAge < 75) {
            targetHover = Math.sin(tailAge / 75 * Math.PI) * 24;
          } else if (tailPressing) {
            targetHover = 0;
          } else {
            targetHover = 13 + Math.sin(now * 0.012) * 2.2;
          }
        }
        const hoverRate = tailAge < 75 ? 45 : tailPressing ? 52 : 16;
        this.catTail.hover += (targetHover - this.catTail.hover) * (1 - Math.exp(-hoverRate * dt));
        const tipFollow = 1 - Math.exp(-34 * dt);
        this.catTail.tipX += (this.catTail.targetX - this.catTail.tipX) * tipFollow;
        this.catTail.tipY += (this.catTail.targetY - this.catTail.tipY) * tipFollow;
        this.catTail.impactSquash = Math.max(0, this.catTail.impactSquash - dt * 6.5);
        const tailStartX = this.spinePoint(0.84, 0).x + 56;
        const tipRel = tailStartX - 10 - this.catTail.tipX;
        const targetCrossLeft = Math.max(0, Math.min(1, tipRel / (this.kbWidth * 0.65)));
        this.tailCrossLeft += (targetCrossLeft - this.tailCrossLeft) * (1 - Math.exp(-TAIL_CROSS_BLEND_RATE * dt));
        let targetThumpLift = 0;
        let targetThumpLash = 0;
        if (this.crossAmount > 0.08 && this.catTail.reach < 0.25) {
          const prevPhase = this.thumpPhase;
          this.thumpPhase += dt * 2.55;
          const beat = Math.floor(this.thumpPhase);
          const u = this.thumpPhase - beat;
          const restingBeat = beat % 4 === 3;
          if (!restingBeat) {
            targetThumpLift = u < 0.58 ? smoothstep(0, 0.58, u) : u < 0.72 ? 1 - ((u - 0.58) / 0.14) ** 2 : 0;
          }
          targetThumpLash = Math.sin(this.thumpPhase * Math.PI * 0.5);
          const slamAt = beat + 0.72;
          if (!restingBeat && this.isCross && prevPhase < slamAt && this.thumpPhase >= slamAt) {
            this.onTailDeskSlam(now);
          }
        }
        this.thumpLift += (targetThumpLift - this.thumpLift) * (1 - Math.exp(-38 * dt));
        this.thumpLash += (targetThumpLash - this.thumpLash) * (1 - Math.exp(-18 * dt));
      }
      this.deskHopY = this.deskHopSpring.step(0, dt);
      this.headsetSpring.step(this.headphonesOn ? 1 : 0, dt);
      if (this.tabletActive && isCatMode) {
        const penFollow = 1 - Math.exp(-18 * dt);
        this.tabletPenX += (this.tabletTargetPenX - this.tabletPenX) * penFollow;
        this.tabletPenY += (this.tabletTargetPenY - this.tabletPenY) * penFollow;
        const drawingNow = this.mouseLeftDown && this.leftPaw.mode === "mouse" && !this.privacyMode;
        if (drawingNow) {
          const u = Math.max(0.05, Math.min(0.95, 0.5 + this.tabletPenX * 0.39));
          const v = Math.max(0.05, Math.min(0.95, 0.5 + this.tabletPenY * 0.37));
          const prev = this.tabletStrokes.length > 0 ? this.tabletStrokes[this.tabletStrokes.length - 1] : null;
          if (!prev || !this.tabletWasDrawing || Math.hypot(u - prev.u, v - prev.v) >= 0.014) {
            this.tabletStrokes.push({ u, v, at: now, breakLine: !this.tabletWasDrawing });
            if (this.tabletStrokes.length > 72) {
              this.tabletStrokes.shift();
            }
          }
        }
        this.tabletWasDrawing = drawingNow;
        while (this.tabletStrokes.length > 0 && now - this.tabletStrokes[0].at > 1380) {
          this.tabletStrokes.shift();
        }
      }
      if (this.gamepadActive && isCatMode) {
        this.gpClock += dt;
        const stickFollow = 1 - Math.exp(-30 * dt);
        this.gpSmLx += (this.gpTarget.lx - this.gpSmLx) * stickFollow;
        this.gpSmLy += (this.gpTarget.ly - this.gpSmLy) * stickFollow;
        this.gpSmRx += (this.gpTarget.rx - this.gpSmRx) * stickFollow;
        this.gpSmRy += (this.gpTarget.ry - this.gpSmRy) * stickFollow;
        this.gpSmLt += (this.gpTarget.lt - this.gpSmLt) * stickFollow;
        this.gpSmRt += (this.gpTarget.rt - this.gpSmRt) * stickFollow;
        const btnDown = 1 - Math.exp(-48 * dt);
        const btnUp = 1 - Math.exp(-20 * dt);
        let anyBtn = 0;
        for (let i = 0; i < 12; i++) {
          const down = (this.gpTarget.buttons & 1 << i) !== 0 ? 1 : 0;
          const cur = this.gpBtnAnim[i];
          const next = cur + (down - cur) * (down ? btnDown : btnUp);
          this.gpBtnAnim[i] = !down && next < 2e-3 ? 0 : next;
          if (this.gpBtnAnim[i] > anyBtn) anyBtn = this.gpBtnAnim[i];
        }
        this.gpBounce = Math.max(0, this.gpBounce - dt * 5.4);
        this.gpTapL = Math.max(0, this.gpTapL - dt * 9);
        this.gpTapR = Math.max(0, this.gpTapR - dt * 9);
      }
      if (isCatMode && this.sleepAmount > 0.68 && now >= this.nextZAt) {
        this.nextZAt = now + 1350;
        const headPt = this.spinePoint(0.18, 0);
        this.fxParticles.push({
          kind: "z",
          x: headPt.x + 42,
          y: headPt.y - 18,
          vx: 9,
          vy: -24,
          size: 13,
          createdAt: now,
          lifetime: 2400
        });
      }
      for (let i = this.fxParticles.length - 1; i >= 0; i--) {
        const fx = this.fxParticles[i];
        if (now - fx.createdAt >= fx.lifetime) {
          this.fxParticles.splice(i, 1);
          continue;
        }
        fx.x += fx.vx * dt;
        fx.y += fx.vy * dt;
        if (fx.kind === "dust") {
          fx.vx *= Math.exp(-2.2 * dt);
          fx.vy *= Math.exp(-1.5 * dt);
        }
      }
      this.earTwitchLeft = Math.max(0, this.earTwitchLeft - dt * 8);
      this.earTwitchRight = Math.max(0, this.earTwitchRight - dt * 8);
      if (curiousNow && this.elapsed >= this.nextBlinkAt - 0.2) {
        this.nextBlinkAt = this.elapsed + 0.6;
      }
      if (!this.isBlinking && this.elapsed >= this.nextBlinkAt) {
        this.isBlinking = true;
        this.blinkProgress = 0;
      }
      if (this.isBlinking) {
        this.blinkProgress += dt * 12;
        if (this.blinkProgress >= 2) {
          this.isBlinking = false;
          this.blinkProgress = 0;
          this.nextBlinkAt = this.elapsed + 2.8 + Math.random() * 3.6;
        }
      }
      const cursorRecentlyMoved = now - this.lastCursorEyeAt < 2400 || now - this.lastMouseMoveAt < 2400;
      const pureTypingGlance = cursorRecentlyMoved || curiousNow ? 0 : this.typingHunch;
      let targetGazeX = gx * (1 - pureTypingGlance * 0.45) + pureTypingGlance * Math.max(-1, Math.min(1, this.typingSway * 0.55 + this.lastKeyBias * 0.32));
      let targetGazeY = gy * (1 - pureTypingGlance * 0.45) + pureTypingGlance * 0.72;
      if (act && act.kind === "look") {
        targetGazeX = targetGazeX * (1 - actEnv) + act.side * 0.85 * actEnv;
        targetGazeY = targetGazeY * (1 - actEnv) - 0.22 * actEnv;
      }
      if (act && act.kind === "doze" && actU >= 0.54) {
        const post = (actU - 0.54) / 0.46;
        const glance = Math.sin(Math.min(1, post / 0.65) * Math.PI * 2) * 0.72;
        targetGazeX = glance;
        targetGazeY = -0.14;
      }
      if (this.tailGlanceAmount > 0.05) {
        targetGazeX = targetGazeX * (1 - this.tailGlanceAmount * 0.85) + 0.92 * this.tailGlanceAmount * 0.85;
        targetGazeY = targetGazeY * (1 - this.tailGlanceAmount * 0.6) + 0.35 * this.tailGlanceAmount * 0.6;
      }
      if (this.crossAmount > 0.05) {
        const huffX = this.crossHuffDir * 0.72 * this.crossAmount;
        targetGazeX = targetGazeX * (1 - this.crossAmount * 0.62) + huffX * 0.62;
      }
      if (this.treatActive && this.treatPhase !== "idle") {
        const mouth = this.getTreatMouth2D();
        targetGazeX = Math.tanh((this.treatTipX - mouth.x) / 76);
        targetGazeY = Math.tanh((this.treatTipY - (mouth.y - 18)) / 74);
      }
      this.eyeLookX = Math.max(-1.05, Math.min(1.05, this.eyeXSpring.step(targetGazeX, dt)));
      this.eyeLookY = Math.max(-1.05, Math.min(1.05, this.eyeYSpring.step(targetGazeY, dt)));
      const huffFace = this.crossAmount * this.crossHuffDir * 7.5;
      const lookFace = act && act.kind === "look" ? act.side * 5.5 * actEnv : 0;
      const tailGlanceFace = this.tailGlanceAmount * 7;
      const treatFace = this.treatActive && this.treatPhase !== "idle" ? this.treatPhase === "afterglow" ? Math.sin(this.treatLickPhase * 0.5) * 4.5 : Math.tanh((this.treatTipX - this.catCenterX) / 88) * 10.5 : 0;
      const targetFaceTurn = this.privacyMode ? 0 : this.treatActive && this.treatPhase !== "idle" ? treatFace : gx * (5.2 + curiousClamped * 3.8) * (1 - this.crossAmount * 0.75) * (1 - this.tailGlanceAmount * 0.7) + huffFace + lookFace + tailGlanceFace + this.spineLean * 8 + this.typingSway * 8.5 + pureTypingGlance * 1.5;
      this.faceTurnX = this.faceTurnSpring.step(targetFaceTurn, dt);
      for (const anim of this.keyAnims.values()) {
        if (!anim.pressed && anim.pressAmount > 0) {
          anim.pressAmount = Math.max(0, anim.pressAmount - dt * 5);
        }
      }
      this.updatePaw(this.leftPaw, dt, now);
      this.updatePaw(this.rightPaw, dt, now);
      const beforeLen = this.bubbles.length;
      this.bubbles = this.bubbles.filter((b) => now - b.createdAt < b.lifetime);
      if (this.bubbles.length !== beforeLen) {
        this.layoutBubbles();
      }
      for (const b of this.bubbles) {
        const age = (now - b.createdAt) / b.lifetime;
        b.x += (b.targetX - b.x) * (1 - Math.exp(-18 * dt));
        const desiredY = b.targetY - age * 10;
        b.y += (desiredY - b.y) * (1 - Math.exp(-16 * dt));
      }
    }
    latestHeldKeyFor(side) {
      let best = null;
      for (const entry of this.heldKeys.values()) {
        if (entry.side === side && (!best || entry.at >= best.at)) {
          best = entry;
        }
      }
      return best;
    }
    updatePaw(paw, dt, now) {
      const liveMouseX = this.mouseBaseX + this.mouseOffsetX;
      const liveMouseY = this.mouseBaseY + this.mouseOffsetY;
      const heldKey = this.latestHeldKeyFor(paw.side);
      const sideSign = paw.side === "left" ? -1 : 1;
      const act = this.idleAct;
      const actU = act ? Math.max(0, Math.min(1, (now - act.t0) / act.dur)) : 0;
      if (this.privacyClose > 0.05 && this.catBreed !== "dafeiyu" && this.peekAmount < 0.25) {
        paw.mode = "privacy";
        const breathNow = Math.sin(this.breathPhase);
        const headPt = this.spinePoint(0.24, breathNow);
        const wShift = this.faceTurnX * 0.72;
        const cos = Math.cos(this.headTilt);
        const sin = Math.sin(this.headTilt);
        const spacing = this.customSkin ? this.customSkin.contour.eyeSpacing : 1;
        const eyeOffY = this.customSkin ? this.customSkin.contour.eyeOffsetY * 11 : 0;
        const shyPulse = Math.max(0, 1 - (now - this.privacyTypingAt) / 260);
        const shyBob = Math.sin(shyPulse * Math.PI) * 3.2;
        const lx = wShift + sideSign * (22.5 * spacing - shyBob * 0.35);
        const ly = -1 + eyeOffY + 1.5 - shyBob;
        paw.target = {
          x: headPt.x + lx * cos - ly * sin,
          y: headPt.y + lx * sin + ly * cos
        };
      } else if (this.scruffAmount > 0.14 && !this.privacyMode) {
        paw.mode = "scruff";
        const chestSp = this.spinePoint(0.72, 0);
        const clampedSwing = Math.max(-1.6, Math.min(1.6, this.scruffSwing));
        const dangleSway = clampedSwing * 7.5 + Math.sin(this.elapsed * 5.2 + sideSign * 0.7) * 2.5;
        paw.target = {
          x: chestSp.x + sideSign * 22 + dangleSway,
          y: chestSp.y + 8 + Math.abs(clampedSwing) * 2
        };
      } else if (this.treatActive && this.catBreed !== "dafeiyu" && this.peekAmount < 0.22 && (this.treatPhase === "licking" || this.treatPhase === "impatient" || this.treatPhase === "approach" || this.treatPhase === "tracking")) {
        paw.mode = "treat";
        const mouth = this.getTreatMouth2D();
        if (this.treatPhase === "licking") {
          const onLeft = this.treatTipX < mouth.x - 20;
          const angle = onLeft ? Math.PI - 0.56 : 0.56;
          const gripX = this.treatTipX + Math.cos(angle) * 28;
          const gripY = this.treatTipY + Math.sin(angle) * 28;
          const pulse = Math.sin(this.treatLickPhase + (paw.side === "left" ? 0 : Math.PI)) * 2.4;
          paw.target = {
            x: gripX + sideSign * 19,
            y: gripY + 4 + pulse
          };
        } else if (this.treatPhase === "impatient" && (this.treatSwatSide < 0 && paw.side === "left" || this.treatSwatSide > 0 && paw.side === "right")) {
          const swatU = Math.max(0, Math.min(1, 1 - (this.treatSwatUntil - now) / 950));
          const swing = Math.sin(swatU * Math.PI * 2) * (1 - swatU * 0.35);
          paw.target = {
            x: this.catCenterX + sideSign * 30 + (this.treatTipX - (this.catCenterX + sideSign * 30)) * Math.max(0, swing),
            y: this.catBaseY - 12 + (this.treatTipY - (this.catBaseY - 12)) * Math.abs(swing)
          };
        } else {
          const phase = this.treatPawBouncePhase + (paw.side === "left" ? 0 : Math.PI);
          const hop = Math.max(0, Math.sin(phase));
          const rimY = this.kbCenterY - this.kbHeight * 0.38;
          paw.target = {
            x: this.catCenterX + sideSign * 28,
            y: rimY - 6 - hop * (this.treatPhase === "approach" ? 16 : 9)
          };
        }
      } else if (this.peekAmount > 0.22) {
        paw.mode = "peek";
        const baseSp = this.spinePoint(1, 0);
        paw.target = { x: baseSp.x + sideSign * 19, y: baseSp.y };
        paw.idleWeight = 1;
      } else if (act && act.kind === "groom" && (act.side < 0 && paw.side === "left" || act.side > 0 && paw.side === "right") && this.groomAmount > 0.08 && !heldKey) {
        paw.mode = "groom";
        const headPt = this.spinePoint(0.24, 0);
        const mouthX = headPt.x + this.faceTurnX * 0.55 + sideSign * 14;
        const mouthY = headPt.y + 20;
        if (actU < 0.44) {
          const lickBeat = actU > 0.12 ? Math.sin((actU - 0.12) / 0.32 * 2 % 1 * Math.PI) : 0;
          paw.target = {
            x: mouthX,
            y: mouthY - lickBeat * 5.5
          };
        } else {
          const wp = Math.min(1.999, (actU - 0.44) / 0.4 * 2);
          const frac = wp % 1;
          if (frac < 0.35) {
            const u = frac / 0.35;
            paw.target = {
              x: mouthX + sideSign * 26 * u,
              y: mouthY - 52 * u
            };
          } else {
            const u = (frac - 0.35) / 0.65;
            paw.target = {
              x: headPt.x + sideSign * (42 - u * 16),
              y: headPt.y - 34 + u * 50
            };
          }
        }
      } else if (this.gamepadActive && this.catBreed !== "dafeiyu" && !this.privacyMode && !this.asleep) {
        paw.mode = "gamepad";
        const limbs = this.computeGamepad2DLimbs();
        paw.target = paw.side === "left" ? limbs.left : limbs.right;
      } else if (this.stretchAmount > 0.1 && !heldKey && paw.mode !== "mouse") {
        paw.mode = "stretch";
        const kbTopY = this.kbCenterY - this.kbHeight * 0.28;
        const reach = this.stretchAmount;
        paw.target = {
          x: this.catCenterX + sideSign * (24 + reach * 34),
          y: this.catBaseY + reach * (kbTopY - this.catBaseY + 12)
        };
      } else if (this.kneadAmount > 0.1 && !heldKey && paw.mode !== "mouse") {
        paw.mode = "knead";
        const phase = this.kneadPhase + (paw.side === "left" ? 0 : Math.PI);
        const lift = Math.max(0, Math.sin(phase));
        const press = Math.max(0, -Math.sin(phase));
        const rimY = this.kbCenterY - this.kbHeight * 0.36;
        paw.target = {
          x: this.catCenterX + sideSign * 28,
          y: rimY - lift * 13 + press * 3.5
        };
        if (press > 0.72) {
          paw.impactSquash = Math.max(paw.impactSquash, press * 0.55);
        }
      } else if (paw.mode === "privacy" || paw.mode === "scruff" || paw.mode === "peek" || paw.mode === "groom" || paw.mode === "gamepad" || paw.mode === "stretch" || paw.mode === "knead" || paw.mode === "treat") {
        paw.mode = heldKey ? "poke" : "idle";
      }
      if (paw.mode === "mouse") {
        if (this.tabletActive && this.catBreed !== "dafeiyu") {
          const tm = this.getTablet2DMetrics();
          paw.target = {
            x: tm.nibX + 8.5,
            y: tm.nibY - 12.5 + this.mouseLeftPress * 3.2
          };
        } else {
          const lrBias = this.mouseLeftPress - this.mouseRightPress;
          const anyClickPress = Math.max(this.mouseLeftPress, this.mouseRightPress, this.mouseMiddlePress);
          paw.target = this.pad.enabled ? this.padWorldPoint() : {
            x: liveMouseX + 1.2 + lrBias * 6.4,
            y: liveMouseY - 11.5 + anyClickPress * 3.6
          };
        }
        const stillHolding = this.mouseLeftDown || this.mouseRightDown || this.mouseMiddleDown || this.pad.enabled && this.pad.points.length > 0 || now - this.lastMouseMoveAt < 2200;
        if (!stillHolding) {
          paw.mode = heldKey ? "poke" : "idle";
        }
      } else if (paw.mode !== "privacy" && paw.mode !== "scruff" && paw.mode !== "peek" && paw.mode !== "groom" && paw.mode !== "gamepad" && paw.mode !== "stretch" && paw.mode !== "knead" && paw.mode !== "treat") {
        if (heldKey) {
          paw.mode = "poke";
          paw.target = { x: heldKey.x, y: heldKey.y };
          paw.pokeTime = Math.min(paw.pokeTime + dt, 0.1);
          paw.lastActiveAt = now;
        } else if (paw.mode === "poke") {
          paw.pokeTime += dt;
          if (paw.pokeTime > 0.13) {
            if (paw.side === "left" && (this.mouseLeftDown || this.mouseRightDown || now - this.lastMouseMoveAt < 450)) {
              paw.mode = "mouse";
            } else if (now - this.lastAnyKeyAt < 650 || this.heldKeys.size > 0) {
              paw.mode = "curled";
            } else {
              paw.mode = "idle";
            }
          }
        } else if (paw.mode === "curled") {
          if (now - this.lastAnyKeyAt > 680 && this.heldKeys.size === 0) {
            paw.mode = "idle";
          }
        }
        if (paw.mode === "curled") {
          paw.target = this.getLiveCurledPawPos(paw, 0);
        } else if (paw.mode === "idle") {
          const baseSp = this.spinePoint(1, 0);
          paw.target = { x: baseSp.x + (paw.side === "left" ? -19 : 19), y: baseSp.y };
        }
      }
      const followRate = paw.mode === "poke" ? 42 : paw.mode === "gamepad" ? 38 : paw.mode === "mouse" ? 32 : paw.mode === "curled" ? 30 : paw.mode === "privacy" ? 28 : paw.mode === "groom" || paw.mode === "knead" || paw.mode === "scruff" ? 24 : 26;
      const follow = 1 - Math.exp(-followRate * dt);
      paw.pos.x += (paw.target.x - paw.pos.x) * follow;
      paw.pos.y += (paw.target.y - paw.pos.y) * follow;
      paw.vel.x = 0;
      paw.vel.y = 0;
      const distToTarget = Math.hypot(paw.target.x - paw.pos.x, paw.target.y - paw.pos.y);
      const wantIdle = paw.mode === "idle" && (paw.idleWeight > 0.25 || distToTarget < 14) ? 1 : 0;
      const wantCurl = paw.mode === "curled" && (paw.curlWeight > 0.25 || distToTarget < 18) ? 1 : 0;
      const settleRate = 1 - Math.exp(-32 * dt);
      if (paw.mode !== "idle") {
        paw.idleWeight = 0;
      } else {
        paw.idleWeight += (wantIdle - paw.idleWeight) * settleRate;
      }
      if (paw.mode !== "curled") {
        paw.curlWeight = 0;
      } else {
        paw.curlWeight += (wantCurl - paw.curlWeight) * settleRate;
      }
      if (paw.idleWeight > 0.992) paw.idleWeight = 1;
      else if (paw.idleWeight < 8e-3) paw.idleWeight = 0;
      if (paw.curlWeight > 0.992) paw.curlWeight = 1;
      else if (paw.curlWeight < 8e-3) paw.curlWeight = 0;
      if (paw.mode === "poke") {
        const clamped = this.clampToKeyboardSurface(paw.pos);
        if (clamped.y < paw.pos.y || Math.abs(clamped.x - paw.pos.x) > 0.01) {
          paw.pos.x = clamped.x;
          paw.pos.y = Math.min(paw.pos.y, clamped.y);
        }
      }
      paw.impactSquash = Math.max(0, paw.impactSquash - dt * 7.5);
      const smearDecay = paw.mode === "idle" || paw.mode === "curled" ? 14 : 3.8;
      for (const s of paw.smears) {
        s.alpha -= dt * smearDecay;
      }
      paw.smears = paw.smears.filter((s) => s.alpha > 0.02);
    }
    // ---- High-fidelity true-scale rendering ----
    render() {
      const ctx = this.ctx;
      const cw = this.canvas.width;
      const ch = this.canvas.height;
      if (this.chromaKeyBg) {
        ctx.fillStyle = this.chromaKeyBg;
        ctx.fillRect(0, 0, cw, ch);
      } else {
        ctx.clearRect(0, 0, cw, ch);
      }
      ctx.save();
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      ctx.translate(offsetX, offsetY);
      ctx.scale(uniformScale, uniformScale);
      const breath = Math.sin(this.breathPhase) * (1 + this.sleepAmount * 0.65);
      const purrShift = this.squintAmount > 0.4 ? Math.sin(this.elapsed * 22) * 0.45 * this.squintAmount : 0;
      if (this.catBreed === "dafeiyu") {
        const now = performance.now();
        const layout = this.buildDaFeiYuLayout();
        const peekP2 = Math.max(0, Math.min(1, this.peekAmount));
        ctx.save();
        if (peekP2 > 4e-3) {
          const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
          ctx.translate(pivotX + tx, pivotY + ty);
          ctx.rotate(rot);
          ctx.translate(-pivotX, -pivotY);
        }
        this.dafeiyu.renderBody(ctx, now, layout, peekP2);
        ctx.restore();
        if (peekP2 < 0.78) {
          ctx.save();
          if (peekP2 > 0.01) {
            ctx.globalAlpha = Math.max(0, 1 - peekP2 * 1.35);
            ctx.translate(0, peekP2 * 54);
          }
          if (this.mouseVisible) {
            this.drawMiniMouse(ctx);
          }
          this.drawKeyboard(ctx);
          if (this.mouseVisible) {
            this.drawPadClick(ctx);
          }
          ctx.restore();
        }
        if (peekP2 < 0.35) {
          ctx.save();
          if (peekP2 > 4e-3) {
            const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
            ctx.translate(pivotX + tx, pivotY + ty);
            ctx.rotate(rot);
            ctx.translate(-pivotX, -pivotY);
          }
          if (peekP2 > 0.01) {
            ctx.globalAlpha = Math.max(0, 1 - peekP2 * 3);
          }
          this.dafeiyu.renderForeground(ctx, this.lastDt, now, layout);
          if (this.treatPopScale > 0.01) {
            this.drawTreatStick2D(ctx);
          }
          ctx.restore();
        }
        if (peekP2 > 0.22) {
          const s = Math.max(1e-3, uniformScale);
          const leftEdge = -offsetX / s;
          const rightEdge = (cw - offsetX) / s;
          const topEdge = -offsetY / s;
          const bottomEdge = (ch - offsetY) / s;
          const midY = (topEdge + bottomEdge) * 0.5;
          const isLeft = this.peekVisualEdge === "left";
          const edgeX = isLeft ? leftEdge : rightEdge;
          this.dafeiyu.renderEdgePeekHands(ctx, edgeX, midY, isLeft, peekP2, now);
        }
        if (this.showKeyBubbles && !this.privacyMode && peekP2 < 0.4) {
          this.drawKeyBubbles(ctx);
          this.drawMouseBadges(ctx);
        }
        ctx.restore();
        return;
      }
      const peekP = Math.max(0, Math.min(1, this.peekAmount));
      if (peekP < 0.78) {
        if (this.gamepadActive) {
          this.drawGamepad2D(ctx, peekP);
        } else {
          ctx.save();
          if (peekP > 0.01) {
            ctx.globalAlpha = Math.max(0, 1 - peekP * 1.35);
            ctx.translate(0, peekP * 54);
          }
          if (this.tabletActive) {
            this.drawDrawingTablet(ctx);
          } else if (this.mouseVisible) {
            this.drawMiniMouse(ctx);
          }
          this.drawKeyboard(ctx);
          if (!this.tabletActive && this.mouseVisible) this.drawPadClick(ctx);
          ctx.restore();
        }
      }
      if (!this.hideCatForHandover) {
        ctx.save();
        if (peekP > 4e-3) {
          const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
          ctx.translate(pivotX + tx, pivotY + ty);
          ctx.rotate(rot);
          ctx.translate(-pivotX, -pivotY);
        }
        if (peekP < 0.55) {
          ctx.save();
          if (peekP > 0.02) ctx.globalAlpha = Math.max(0, 1 - peekP * 1.9);
          this.drawTail(ctx);
          ctx.restore();
        }
        this.drawCatBody(ctx, breath, purrShift);
        const drawCollarNameTag = () => {
          if (!this.nameTag2d.isCollarActive()) return;
          const neckPt = this.spinePoint(0.38, breath);
          this.nameTag2d.step(this.lastDt, neckPt.x + purrShift, this.scruffSwing, this.scruffAmount);
          const chub = this.customSkin?.contour.bodyChubbiness ?? 1;
          this.nameTag2d.drawCollarTag(ctx, neckPt.x + purrShift, neckPt.y, 52 * chub, this.headTilt);
        };
        const pawsCoverCollar = this.privacyMode && peekP < 0.25 || this.leftPaw.mode === "privacy" || this.rightPaw.mode === "privacy" || this.leftPaw.mode === "groom" || this.rightPaw.mode === "groom" || this.treatPopScale > 0.01;
        if (pawsCoverCollar) {
          drawCollarNameTag();
        }
        if (!this.gamepadActive && this.tabletActive && peekP < 0.78) {
          this.drawTabletStylus(ctx, peekP);
        }
        if (this.treatPopScale > 0.01 && peekP < 0.35) {
          this.drawTreatStick2D(ctx);
        }
        this.drawPaw(ctx, this.leftPaw, breath);
        this.drawPaw(ctx, this.rightPaw, breath);
        if (!pawsCoverCollar) {
          drawCollarNameTag();
        }
        this.drawCatAliveFx(ctx, performance.now(), breath);
        ctx.restore();
      }
      if (peekP > 0.22) {
        this.drawScreenEdgePeekPaws(ctx, peekP);
      }
      if (this.showKeyBubbles && !this.privacyMode && !this.gamepadActive && peekP < 0.4) {
        this.drawKeyBubbles(ctx);
        this.drawMouseBadges(ctx);
      }
      ctx.restore();
    }
    onTailDeskSlam(now) {
      this.lastSlamAt = now;
      const hipRight = this.spinePoint(0.84, 0);
      const slamX = Math.min(this.logicalW - 22, hipRight.x + 132);
      const slamY = hipRight.y + 30;
      this.fxParticles.push({
        kind: "bang",
        x: slamX,
        y: slamY - 4,
        vx: 0,
        vy: -8,
        size: 16,
        createdAt: now,
        lifetime: 240
      });
      for (const s of [-1, 0, 1]) {
        this.fxParticles.push({
          kind: "dust",
          x: slamX + s * 6,
          y: slamY,
          vx: s * 36 + (Math.random() - 0.5) * 14,
          vy: -24 - Math.random() * 18,
          size: 6.5 + Math.random() * 2.5,
          createdAt: now,
          lifetime: 460
        });
      }
      this.deskHopSpring.kick(-38);
      this.squashSpring.kick(2.4);
    }
    drawCatAliveFx(ctx, now, breath) {
      if (this.crossAmount > 0.12 && !this.privacyMode) {
        const headPt = this.spinePoint(0.18, breath);
        const slamPulse = 1 + 0.24 * Math.max(0, 1 - (now - this.lastSlamAt) / 250);
        const sc = this.crossAmount * slamPulse;
        ctx.save();
        ctx.translate(headPt.x - 57 + this.faceTurnX * 0.4, headPt.y - 34);
        ctx.rotate(-0.14);
        ctx.scale(sc, sc);
        ctx.globalAlpha = Math.min(1, this.crossAmount * 1.1);
        ctx.lineCap = "round";
        const drawVein = (color, width) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          const r = 5.2;
          const off = 6;
          ctx.beginPath();
          ctx.arc(-off, -off, r, 0.05 * Math.PI, 0.45 * Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(off, -off, r, 0.55 * Math.PI, 0.95 * Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(off, off, r, 1.05 * Math.PI, 1.45 * Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(-off, off, r, 1.55 * Math.PI, 1.95 * Math.PI);
          ctx.stroke();
        };
        drawVein("#fbfaf3", 5.2);
        drawVein("#e2483d", 2.6);
        ctx.restore();
      }
      if (this.dizzyAmount > 0.08 && !this.privacyMode && this.catBreed !== "dafeiyu") {
        const headPt = this.spinePoint(0.14, breath);
        const cx = headPt.x + this.faceTurnX * 0.35;
        const cy = headPt.y - 30;
        const fade = Math.min(1, this.dizzyAmount * 1.15);
        ctx.save();
        ctx.globalAlpha = fade * 0.42;
        ctx.strokeStyle = "#ffe566";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.ellipse(cx, cy, 42, 11.5, this.headTilt * 0.45, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        for (let i = 0; i < 3; i++) {
          const ang = this.dizzyStarPhase + i * Math.PI * 2 / 3;
          const depth = 0.5 + 0.5 * Math.sin(ang);
          const sx = cx + Math.cos(ang) * 42;
          const sy = cy + Math.sin(ang) * 11.5;
          const rOuter = (6.4 + depth * 2.6) * (0.65 + 0.35 * fade);
          const rInner = rOuter * 0.44;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(this.dizzyStarPhase * 1.3 + i);
          ctx.globalAlpha = fade * (0.58 + 0.42 * depth);
          ctx.beginPath();
          for (let k = 0; k < 10; k++) {
            const a = k / 10 * Math.PI * 2 - Math.PI / 2;
            const rad = k % 2 === 0 ? rOuter : rInner;
            const px = Math.cos(a) * rad;
            const py = Math.sin(a) * rad;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = "#ffe14d";
          ctx.strokeStyle = "#251d14";
          ctx.lineWidth = 1.6;
          ctx.lineJoin = "round";
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }
      for (const fx of this.fxParticles) {
        const age = now - fx.createdAt;
        const u = Math.max(0, Math.min(1, age / fx.lifetime));
        ctx.save();
        if (fx.kind === "bang") {
          const s = fx.size * (0.55 + 0.65 * Math.min(1, u / 0.35));
          const alpha = u < 0.45 ? 1 : Math.max(0, 1 - (u - 0.45) / 0.55);
          ctx.globalAlpha = alpha;
          ctx.translate(fx.x, fx.y);
          ctx.beginPath();
          for (let i = 0; i < 16; i++) {
            const a = i / 16 * Math.PI * 2;
            const rad = i % 2 === 0 ? s : s * 0.46;
            if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
            else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
          }
          ctx.closePath();
          ctx.fillStyle = "#fbfaf3";
          ctx.strokeStyle = "#1d1d1b";
          ctx.lineWidth = 2;
          ctx.fill();
          ctx.stroke();
        } else if (fx.kind === "dust") {
          const r = fx.size * (0.65 + 0.85 * u);
          ctx.globalAlpha = 0.85 * (1 - u);
          ctx.fillStyle = "#f4f1e6";
          ctx.strokeStyle = "#b9b4a4";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(fx.x, fx.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (fx.kind === "z") {
          const swayX = Math.sin(age * 28e-4) * 6.5;
          const sc = 0.72 + u * 0.55;
          const alpha = Math.min(1, u / 0.16) * Math.max(0, Math.min(1, (1 - u) / 0.25));
          ctx.globalAlpha = alpha;
          ctx.translate(fx.x + swayX, fx.y);
          ctx.scale(sc, sc);
          ctx.font = '800 18px "Comic Sans MS", "Segoe UI", system-ui, sans-serif';
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.lineJoin = "round";
          ctx.lineWidth = 4.2;
          ctx.strokeStyle = "#1d1d1b";
          ctx.strokeText("Z", 0, 0);
          ctx.fillStyle = "#fbfaf3";
          ctx.fillText("Z", 0, 0);
        } else if (fx.kind === "heart") {
          const swayX = Math.sin(age * 55e-4) * 5;
          const pop = Math.min(1, u / 0.18);
          const sc = (0.65 + 0.45 * pop) * (1 - u * 0.15);
          const alpha = pop * Math.max(0, Math.min(1, (1 - u) / 0.3));
          ctx.globalAlpha = alpha;
          ctx.translate(fx.x + swayX, fx.y);
          ctx.scale(sc, sc);
          const r = fx.size * 0.55;
          ctx.beginPath();
          ctx.moveTo(0, r * 0.9);
          ctx.bezierCurveTo(-r * 1.45, -r * 0.1, -r * 1.1, -r * 1.35, 0, -r * 0.45);
          ctx.bezierCurveTo(r * 1.1, -r * 1.35, r * 1.45, -r * 0.1, 0, r * 0.9);
          ctx.closePath();
          ctx.fillStyle = "#ffcb52";
          ctx.strokeStyle = "#241f1c";
          ctx.lineWidth = 1.9;
          ctx.lineJoin = "round";
          ctx.fill();
          ctx.stroke();
        } else if (fx.kind === "sparkle") {
          const pop = Math.sin(u * Math.PI);
          const s = fx.size * (0.4 + 0.75 * pop);
          ctx.globalAlpha = Math.max(0, pop);
          ctx.translate(fx.x, fx.y);
          ctx.rotate(u * 0.75);
          ctx.beginPath();
          for (let i = 0; i < 8; i++) {
            const a = i / 8 * Math.PI * 2;
            const rad = i % 2 === 0 ? s : s * 0.28;
            if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
            else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
          }
          ctx.closePath();
          ctx.fillStyle = "#fff5b8";
          ctx.strokeStyle = "#332e22";
          ctx.lineWidth = 1.35;
          ctx.fill();
          ctx.stroke();
        } else if (fx.kind === "sneeze") {
          const sc = 0.55 + u * 0.8;
          ctx.globalAlpha = Math.max(0, (1 - u) * 0.92);
          ctx.translate(fx.x, fx.y);
          ctx.scale(sc, sc);
          ctx.strokeStyle = "#fbfaf3";
          ctx.lineWidth = 3.2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.arc(0, 0, fx.size * 0.55, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#e7f5ff";
          ctx.fill();
        }
        ctx.restore();
      }
    }
    drawTail(ctx) {
      const now = performance.now();
      const act = this.idleAct;
      const actU = act ? Math.max(0, Math.min(1, (now - act.t0) / act.dur)) : 0;
      const tailFlick = act && act.kind === "tail" ? Math.sin(actU * Math.PI * 2) * 7.5 : 0;
      const curiousTwitch = this.curiousAmount > 0.05 ? Math.sin(this.elapsed * 14.5) * 4.2 * Math.min(1, this.curiousAmount) : 0;
      const swayAmp = (1.4 + this.typingEnergy * 2.2) * (1 - this.sleepAmount * 0.85);
      const gentleDrift = Math.sin(this.tailDriftPhase) * swayAmp;
      const hipRight = this.spinePoint(0.84, 0);
      const startX = hipRight.x + 56;
      const startY = hipRight.y - 2 + this.sleepAmount * 14;
      let restCp1X = startX + 34;
      let restCp1Y = startY + 4 + gentleDrift * 0.25;
      let restCp2X = startX + 38;
      let restCp2Y = startY - 34 + gentleDrift * 0.45;
      let restEndX = startX + 70 + gentleDrift * 0.35 + tailFlick * 0.4;
      let restEndY = startY - 35 + gentleDrift + tailFlick + curiousTwitch;
      if (this.sleepAmount > 0.01) {
        const sl = this.sleepAmount;
        const slCp1X = startX + 42;
        const slCp1Y = startY + 14;
        const slCp2X = startX + 54;
        const slCp2Y = startY + 28;
        const slEndX = startX + 26;
        const slEndY = startY + 26;
        restCp1X += (slCp1X - restCp1X) * sl;
        restCp1Y += (slCp1Y - restCp1Y) * sl;
        restCp2X += (slCp2X - restCp2X) * sl;
        restCp2Y += (slCp2Y - restCp2Y) * sl;
        restEndX += (slEndX - restEndX) * sl;
        restEndY += (slEndY - restEndY) * sl;
      }
      if (this.stretchAmount > 0.01) {
        const st = this.stretchAmount;
        const quiver = Math.sin(this.elapsed * 20) * 3.2 * st;
        restCp1X += (startX + 24 - restCp1X) * st;
        restCp1Y += (startY - 26 - restCp1Y) * st;
        restCp2X += (startX + 44 - restCp2X) * st;
        restCp2Y += (startY - 76 - restCp2Y) * st;
        restEndX += (startX + 26 + quiver - restEndX) * st;
        restEndY += (startY - 82 - restEndY) * st;
      }
      if (this.scruffAmount > 0.01) {
        const sc = Math.min(1, this.scruffAmount);
        const sw = this.scruffSwing * 36;
        restCp1X += (startX + 22 + sw * 0.4 - restCp1X) * sc;
        restCp1Y += (startY + 20 - restCp1Y) * sc;
        restCp2X += (startX + 28 + sw * 0.8 - restCp2X) * sc;
        restCp2Y += (startY + 42 - restCp2Y) * sc;
        restEndX += (startX + 18 + sw - restEndX) * sc;
        restEndY += (startY + 52 - restEndY) * sc;
      }
      if (this.tailRecoil > 0.01) {
        const tr = Math.min(1, this.tailRecoil);
        restCp1X += (startX + 14 - restCp1X) * tr;
        restCp1Y += (startY + 12 - restCp1Y) * tr;
        restCp2X += (startX + 18 - restCp2X) * tr;
        restCp2Y += (startY + 22 - restCp2Y) * tr;
        restEndX += (startX - 4 - restEndX) * tr;
        restEndY += (startY + 18 - restEndY) * tr;
      }
      const r = Math.max(0, Math.min(1, this.catTail.reach));
      const smoothR = r * r * (3 - 2 * r);
      const thumpBlend = this.crossAmount * (1 - smoothR);
      if (thumpBlend > 0.01) {
        const lift = this.thumpLift;
        const lash = this.thumpLash;
        const maxEdge = this.logicalW - 18;
        const thCp1X = Math.min(maxEdge, startX + 36);
        const thCp1Y = startY + 14 - lift * 16;
        const thCp2X = Math.min(maxEdge, startX + 64 - lift * 10);
        const thCp2Y = startY + 24 - lift * 52;
        const thEndX = Math.min(maxEdge, startX + 78 - lift * 16 + lash * 6);
        const thEndY = startY + 30 - lift * 76;
        restCp1X += (thCp1X - restCp1X) * thumpBlend;
        restCp1Y += (thCp1Y - restCp1Y) * thumpBlend;
        restCp2X += (thCp2X - restCp2X) * thumpBlend;
        restCp2Y += (thCp2Y - restCp2Y) * thumpBlend;
        restEndX += (thEndX - restEndX) * thumpBlend;
        restEndY += (thEndY - restEndY) * thumpBlend;
      }
      const patEndX = this.catTail.tipX;
      const patEndY = this.catTail.tipY - this.catTail.hover - 2;
      const maxEdgeX = this.logicalW - 14;
      const crossLeft = this.tailCrossLeft;
      const isGpFrontTrigger = this.gamepadActive && patEndY > this.kbCenterY + 18;
      const isGpFaceDpad = this.gamepadActive && !isGpFrontTrigger;
      const nearCp1X = Math.min(maxEdgeX, Math.max(startX + (isGpFaceDpad ? 56 : 44), patEndX + 32));
      const nearCp1Y = isGpFaceDpad ? startY + 26 : startY - 12 - this.catTail.hover * 0.35;
      const nearCp2X = Math.min(maxEdgeX, Math.max(startX + (isGpFaceDpad ? 62 : 54), patEndX + 44));
      const nearCp2Y = isGpFaceDpad ? patEndY + 26 : Math.min(startY + 24, (startY + patEndY) * 0.5 - 30 - this.catTail.hover * 0.55);
      const farCp1X = Math.min(maxEdgeX, startX + 56);
      const farCp1Y = startY + 36 - this.catTail.hover * 0.25;
      const farCp2X = (startX + patEndX) * 0.5 + 24;
      const farCp2Y = isGpFrontTrigger ? Math.max(patEndY + 16, this.kbCenterY + 42) : Math.max(this.kbCenterY - this.kbHeight * 0.34, patEndY - 22 - this.catTail.hover * 0.45);
      const patCp1X = nearCp1X + (farCp1X - nearCp1X) * crossLeft;
      const patCp1Y = nearCp1Y + (farCp1Y - nearCp1Y) * crossLeft;
      const patCp2X = nearCp2X + (farCp2X - nearCp2X) * crossLeft;
      const patCp2Y = nearCp2Y + (farCp2Y - nearCp2Y) * crossLeft;
      const cp1X = restCp1X + (patCp1X - restCp1X) * smoothR;
      const cp1Y = restCp1Y + (patCp1Y - restCp1Y) * smoothR;
      const cp2X = restCp2X + (patCp2X - restCp2X) * smoothR;
      const cp2Y = restCp2Y + (patCp2Y - restCp2Y) * smoothR;
      const endX = restEndX + (patEndX - restEndX) * smoothR;
      const endY = restEndY + (patEndY - restEndY) * smoothR;
      const tipAngle = Math.atan2(endY - cp2Y, endX - cp2X);
      const tipSquash = this.catTail.impactSquash * smoothR;
      this.liveTailCurvePts = [];
      for (const u of [0.22, 0.36, 0.5, 0.64, 0.78, 0.9, 1]) {
        const m = 1 - u;
        this.liveTailCurvePts.push({
          x: m * m * m * startX + 3 * m * m * u * cp1X + 3 * m * u * u * cp2X + u * u * u * endX,
          y: m * m * m * startY + 3 * m * m * u * cp1Y + 3 * m * u * u * cp2Y + u * u * u * endY
        });
      }
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (smoothR > 0.35) {
        const prox = Math.max(0, 1 - this.catTail.hover / 28);
        const shadowA = smoothR * prox * 0.34;
        if (shadowA > 0.02) {
          ctx.fillStyle = `rgba(18, 22, 32, ${shadowA.toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(
            this.catTail.tipX,
            this.catTail.tipY + 3.5,
            12.5 + tipSquash * 3.5,
            6.2 + tipSquash * 1.4,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }
      if (this.customSkin) {
        const s = this.customSkin;
        const tailW = s.tailFluffy ? 20 : 16;
        if (s.outlineColor) {
          if (!this.chromaKeyBg) {
            ctx.shadowColor = "rgba(30, 32, 40, 0.22)";
            ctx.shadowBlur = 0;
            ctx.shadowOffsetY = 1.5;
          }
          ctx.strokeStyle = s.outlineColor;
          ctx.lineWidth = tailW + 3.4;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
        } else if (!this.chromaKeyBg) {
          ctx.shadowColor = "rgba(18, 17, 18, 0.42)";
          ctx.shadowBlur = 0;
        }
        const tailGrad = ctx.createLinearGradient(startX, startY, endX, endY);
        tailGrad.addColorStop(0, s.tailColor);
        tailGrad.addColorStop(1, s.tailTipColor);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = tailW;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
        ctx.stroke();
        if (s.tailFluffy) {
          ctx.fillStyle = s.tailTipColor;
          ctx.beginPath();
          ctx.ellipse(
            endX + Math.cos(tipAngle) * 1.2,
            endY + Math.sin(tipAngle) * 1.2,
            11.8 * (1 + tipSquash * 0.14),
            10.2 * (1 - tipSquash * 0.1),
            tipAngle,
            0,
            Math.PI * 2
          );
          ctx.fill();
        } else if (tipSquash > 0.05) {
          ctx.fillStyle = s.tailTipColor;
          ctx.beginPath();
          ctx.ellipse(
            endX,
            endY,
            tailW * 0.54 * (1 + tipSquash * 0.16),
            tailW * 0.5 * (1 - tipSquash * 0.12),
            tipAngle,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        if (s.tailStripes && (s.stripeColor || s.tailTipColor)) {
          const ringColor = s.stripeColor || s.tailTipColor;
          ctx.strokeStyle = ringColor;
          ctx.lineWidth = 3.2;
          ctx.shadowBlur = 0;
          for (const t2 of [0.24, 0.44, 0.64, 0.82]) {
            const mt = 1 - t2;
            const bx = mt * mt * mt * startX + 3 * mt * mt * t2 * cp1X + 3 * mt * t2 * t2 * cp2X + t2 * t2 * t2 * endX;
            const by = mt * mt * mt * startY + 3 * mt * mt * t2 * cp1Y + 3 * mt * t2 * t2 * cp2Y + t2 * t2 * t2 * endY;
            const tx = 3 * mt * mt * (cp1X - startX) + 6 * mt * t2 * (cp2X - cp1X) + 3 * t2 * t2 * (endX - cp2X);
            const ty = 3 * mt * mt * (cp1Y - startY) + 6 * mt * t2 * (cp2Y - cp1Y) + 3 * t2 * t2 * (endY - cp2Y);
            const tLen = Math.max(1, Math.hypot(tx, ty));
            const nx = -ty / tLen * (tailW * 0.42);
            const ny = tx / tLen * (tailW * 0.42);
            ctx.beginPath();
            ctx.moveTo(bx - nx, by - ny);
            ctx.lineTo(bx + nx, by + ny);
            ctx.stroke();
          }
        }
        ctx.restore();
        return;
      }
      if (this.catBreed === "ragdoll") {
        if (!this.chromaKeyBg) {
          ctx.shadowColor = "rgba(48, 38, 30, 0.22)";
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 1.5;
        }
        ctx.strokeStyle = "#4e4239";
        ctx.lineWidth = 23.5;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        const tailGrad = ctx.createLinearGradient(startX, startY, endX, endY);
        tailGrad.addColorStop(0, "#8d7e6f");
        tailGrad.addColorStop(0.5, "#726356");
        tailGrad.addColorStop(1, "#584b40");
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 20.2;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
        ctx.stroke();
        ctx.fillStyle = "#584b40";
        ctx.beginPath();
        ctx.ellipse(
          endX + Math.cos(tipAngle) * 1.2,
          endY + Math.sin(tipAngle) * 1.2,
          12.2 * (1 + tipSquash * 0.14),
          10.6 * (1 - tipSquash * 0.1),
          tipAngle,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.strokeStyle = "rgba(246, 240, 232, 0.26)";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(startX + 4, startY - 4);
        ctx.bezierCurveTo(cp1X - 2, cp1Y - 4, cp2X - 3, cp2Y - 4, endX - 3, endY - 4);
        ctx.stroke();
      } else {
        ctx.strokeStyle = "#141314";
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
        ctx.stroke();
        if (tipSquash > 0.05) {
          ctx.fillStyle = "#141314";
          ctx.beginPath();
          ctx.ellipse(
            endX,
            endY,
            8.8 * (1 + tipSquash * 0.16),
            8 * (1 - tipSquash * 0.12),
            tipAngle,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }
      ctx.restore();
    }
    drawCatBody(ctx, breath, purrShift) {
      if (this.customSkin) {
        this.drawCustomCatBody(ctx, this.customSkin, breath, purrShift);
        return;
      }
      const isRagdoll = this.catBreed === "ragdoll";
      const catBlack = "#141314";
      const inkOutline = "#5d5148";
      const leftPts = [];
      const rightPts = [];
      const scruffSlim = Math.min(1, this.scruffAmount) * 0.14;
      const bellySwell = 1 + this.typingHunch * 0.04 + this.sleepAmount * 0.085 - scruffSlim;
      const headCenter = this.spinePoint(0.24, breath);
      const hcx = headCenter.x + purrShift;
      const hcy = headCenter.y;
      for (const slice of BODY_SLICES) {
        const sp = this.spinePoint(slice.t, breath);
        const widen = slice.t > 0.45 ? bellySwell : 1;
        const hw = slice.hw * widen;
        if (slice.t <= 0.38) {
          const tiltW = slice.t <= 0.3 ? 1 : (0.42 - slice.t) / 0.12;
          const ang = this.headTilt * tiltW;
          const cosA = Math.cos(ang);
          const sinA = Math.sin(ang);
          const relY = sp.y - hcy;
          const lx0 = sp.x + purrShift - hw - hcx;
          const rx0 = sp.x + purrShift + hw - hcx;
          leftPts.push({
            x: hcx + lx0 * cosA - relY * sinA,
            y: hcy + lx0 * sinA + relY * cosA
          });
          rightPts.push({
            x: hcx + rx0 * cosA - relY * sinA,
            y: hcy + rx0 * sinA + relY * cosA
          });
        } else {
          leftPts.push({ x: sp.x + purrShift - hw, y: sp.y });
          rightPts.push({ x: sp.x + purrShift + hw, y: sp.y });
        }
      }
      const crownRelY = this.spinePoint(0.11, breath).y - hcy;
      const crownPt = {
        x: hcx - crownRelY * Math.sin(this.headTilt),
        y: hcy + crownRelY * Math.cos(this.headTilt)
      };
      const basePt = this.spinePoint(1, breath);
      ctx.save();
      if (isRagdoll && !this.chromaKeyBg) {
        ctx.shadowColor = "rgba(26, 30, 40, 0.24)";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 2;
      }
      ctx.fillStyle = isRagdoll ? "#f7f5f0" : catBlack;
      ctx.strokeStyle = inkOutline;
      ctx.lineWidth = 1.9;
      const scruffFootDrop = Math.min(1, this.scruffAmount) * 12;
      const scruffFootSway = Math.min(1, this.scruffAmount) * this.scruffSwing * 14;
      const scruffFootRot = Math.min(1, this.scruffAmount) * this.scruffSwing * 0.24;
      const scruffFootScaleX = 1 - Math.min(1, this.scruffAmount) * 0.14;
      const scruffFootScaleY = 1 + Math.min(1, this.scruffAmount) * 0.24;
      for (const [fx, fy, rx, ry] of [
        [basePt.x - 42 + scruffFootSway, basePt.y - 3 + scruffFootDrop, 14.5 * scruffFootScaleX, 11.5 * scruffFootScaleY],
        [basePt.x + 32 + scruffFootSway, basePt.y - 1 + scruffFootDrop, 15 * scruffFootScaleX, 11.5 * scruffFootScaleY]
      ]) {
        ctx.beginPath();
        ctx.ellipse(fx, fy, rx, ry, scruffFootRot, 0, Math.PI * 2);
        ctx.fill();
        if (isRagdoll) {
          ctx.save();
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
          ctx.stroke();
          ctx.restore();
        }
      }
      const traceBodyPath = () => {
        ctx.beginPath();
        const crownCos = Math.cos(this.headTilt);
        const crownSin = Math.sin(this.headTilt);
        ctx.moveTo(leftPts[0].x + 14 * crownCos + 6 * crownSin, leftPts[0].y + 14 * crownSin - 6 * crownCos);
        ctx.quadraticCurveTo(crownPt.x, crownPt.y - 2, rightPts[0].x - 14 * crownCos + 6 * crownSin, rightPts[0].y - 14 * crownSin - 6 * crownCos);
        ctx.lineTo(rightPts[0].x, rightPts[0].y);
        for (let i = 0; i < rightPts.length - 1; i++) {
          const p0 = rightPts[i];
          const p1 = rightPts[i + 1];
          const mx = (p0.x + p1.x) * 0.5;
          const my = (p0.y + p1.y) * 0.5;
          ctx.quadraticCurveTo(p0.x, p0.y, mx, my);
        }
        const lastR = rightPts[rightPts.length - 1];
        ctx.lineTo(lastR.x, lastR.y);
        const lastL = leftPts[leftPts.length - 1];
        ctx.quadraticCurveTo(basePt.x + purrShift, basePt.y + 6, lastL.x, lastL.y);
        for (let i = leftPts.length - 1; i > 0; i--) {
          const p0 = leftPts[i];
          const p1 = leftPts[i - 1];
          const mx = (p0.x + p1.x) * 0.5;
          const my = (p0.y + p1.y) * 0.5;
          ctx.quadraticCurveTo(p0.x, p0.y, mx, my);
        }
        ctx.lineTo(leftPts[0].x, leftPts[0].y);
        ctx.closePath();
      };
      traceBodyPath();
      if (isRagdoll) {
        const furGrad = ctx.createRadialGradient(hcx, hcy + 68, 18, basePt.x, basePt.y - 60, 148);
        furGrad.addColorStop(0, "#fbf9f3");
        furGrad.addColorStop(0.68, "#f4f0e6");
        furGrad.addColorStop(1, "#e8e2d6");
        ctx.fillStyle = furGrad;
        ctx.fill();
        ctx.save();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        ctx.clip();
        const ragUpper = this.spinePoint(0.5, breath);
        const ragLower = this.spinePoint(0.92, breath);
        const ragTorsoTilt = Math.atan2(ragUpper.x - ragLower.x, Math.max(1, ragLower.y - ragUpper.y));
        const midTorso = this.spinePoint(0.72, breath);
        for (const sgn of [-1, 1]) {
          const flankGrad = ctx.createRadialGradient(
            midTorso.x + purrShift + sgn * 70,
            midTorso.y + 8,
            14,
            midTorso.x + purrShift + sgn * 50,
            midTorso.y + 10,
            72
          );
          flankGrad.addColorStop(0, "rgba(130, 115, 100, 0.78)");
          flankGrad.addColorStop(0.5, "rgba(156, 141, 126, 0.45)");
          flankGrad.addColorStop(0.82, "rgba(178, 165, 150, 0.14)");
          flankGrad.addColorStop(1, "rgba(190, 178, 164, 0.0)");
          ctx.fillStyle = flankGrad;
          ctx.beginPath();
          ctx.ellipse(midTorso.x + purrShift + sgn * 60, midTorso.y + 8, 52, 84, sgn * -0.14 + ragTorsoTilt, 0, Math.PI * 2);
          ctx.fill();
        }
        const neckSp = this.spinePoint(0.47, breath);
        ctx.strokeStyle = "rgba(182, 170, 156, 0.36)";
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(neckSp.x + purrShift, neckSp.y - 2, 34, 0.22 * Math.PI, 0.78 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(neckSp.x + purrShift - 16, neckSp.y + 18, 14, 0.18 * Math.PI, 0.72 * Math.PI);
        ctx.arc(neckSp.x + purrShift + 16, neckSp.y + 18, 14, 0.28 * Math.PI, 0.82 * Math.PI);
        ctx.stroke();
        ctx.save();
        ctx.translate(hcx, hcy);
        ctx.rotate(this.headTilt);
        const maskShift = this.faceTurnX * 0.72;
        const capGrad = ctx.createLinearGradient(0, -40, 0, 22);
        capGrad.addColorStop(0, "#8d7d6e");
        capGrad.addColorStop(0.42, "#9e8e7f");
        capGrad.addColorStop(0.84, "#b3a495");
        capGrad.addColorStop(1, "rgba(186, 173, 158, 0.14)");
        ctx.fillStyle = capGrad;
        ctx.shadowColor = "rgba(138, 122, 108, 0.45)";
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(-74, -44);
        ctx.lineTo(74, -44);
        ctx.lineTo(70, 20);
        ctx.quadraticCurveTo(maskShift + 42, 18, maskShift + 26, 9);
        ctx.quadraticCurveTo(maskShift + 17, 0, maskShift + 13.5, -13);
        ctx.quadraticCurveTo(maskShift + 7, -21.5, maskShift, -22.5);
        ctx.quadraticCurveTo(maskShift - 7, -21.5, maskShift - 13.5, -13);
        ctx.quadraticCurveTo(maskShift - 17, 0, maskShift - 26, 9);
        ctx.quadraticCurveTo(maskShift - 42, 18, -70, 20);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(208, 194, 176, 0.58)";
        ctx.beginPath();
        ctx.ellipse(maskShift, -32, 18, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(116, 100, 86, 0.40)";
        ctx.beginPath();
        ctx.ellipse(-44 + maskShift * 0.4, -10, 21, 22, -0.18, 0, Math.PI * 2);
        ctx.ellipse(44 + maskShift * 0.4, -10, 21, 22, 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.restore();
        ctx.save();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        traceBodyPath();
        ctx.strokeStyle = inkOutline;
        ctx.lineWidth = 1.8;
        ctx.lineJoin = "round";
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.fillStyle = catBlack;
        ctx.fill();
      }
      ctx.save();
      ctx.translate(hcx, hcy);
      ctx.rotate(this.headTilt);
      const nowEar = performance.now();
      const earAct = this.idleAct;
      const earActU = earAct && earAct.kind === "ear" ? Math.max(0, Math.min(1, (nowEar - earAct.t0) / earAct.dur)) : 0;
      const lFlick = earAct && earAct.kind === "ear" && earAct.side === -1 ? Math.sin(earActU * Math.PI * 3) * 0.24 * (1 - earActU) : 0;
      const rFlick = earAct && earAct.kind === "ear" && earAct.side === 1 ? Math.sin(earActU * Math.PI * 3) * 0.24 * (1 - earActU) : 0;
      const lTwitch = Math.sin(this.earTwitchLeft * Math.PI) * 0.12 + lFlick + this.groomEarPressLeft * 0.44;
      const rTwitch = Math.sin(this.earTwitchRight * Math.PI) * 0.12 + rFlick + this.groomEarPressRight * 0.44;
      const earPerk = this.earPerkSpring.x;
      const airplaneDrop = Math.max(0, -earPerk) * 11;
      const airplaneSpread = Math.max(0, -earPerk) * 6;
      const drawOneEar = (sideSign, twitch) => {
        ctx.save();
        ctx.translate(sideSign * (33 + airplaneSpread) + this.faceTurnX * 0.18, -28 + airplaneDrop);
        ctx.rotate(sideSign * (0.08 - earPerk + twitch));
        const earPath = () => {
          ctx.beginPath();
          ctx.moveTo(sideSign * 19, 20);
          ctx.bezierCurveTo(sideSign * 19, -8, sideSign * 12, -23, sideSign * 3, -21);
          ctx.bezierCurveTo(sideSign * -8, -18, sideSign * -16, -6, sideSign * -21, 8);
          ctx.closePath();
        };
        if (isRagdoll) {
          const earGrad = ctx.createLinearGradient(0, -23, 0, 18);
          earGrad.addColorStop(0, "#463b33");
          earGrad.addColorStop(0.42, "#625449");
          earGrad.addColorStop(0.82, "#8b7c6e");
          earGrad.addColorStop(1, "#9c8d7e");
          ctx.fillStyle = earGrad;
          earPath();
          ctx.fill();
          ctx.save();
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
          ctx.strokeStyle = "#473c34";
          ctx.lineWidth = 1.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(sideSign * 19, 17);
          ctx.bezierCurveTo(sideSign * 19, -8, sideSign * 12, -23, sideSign * 3, -21);
          ctx.bezierCurveTo(sideSign * -8, -18, sideSign * -16, -6, sideSign * -19, 5);
          ctx.stroke();
          ctx.fillStyle = "#dec4be";
          ctx.beginPath();
          ctx.moveTo(sideSign * 11, 10);
          ctx.bezierCurveTo(sideSign * 11, -3, sideSign * 7, -13, sideSign * 2, -11);
          ctx.bezierCurveTo(sideSign * -4, -9, sideSign * -9, -1, sideSign * -10, 8);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "rgba(252, 249, 242, 0.90)";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(sideSign * -7, 6);
          ctx.quadraticCurveTo(sideSign * -1, 3, sideSign * 5, 6);
          ctx.moveTo(sideSign * -4, 10);
          ctx.quadraticCurveTo(sideSign * 2, 7.5, sideSign * 8, 10);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.fillStyle = catBlack;
          earPath();
          ctx.fill();
        }
        ctx.restore();
      };
      this.drawHeadphonesBack(ctx);
      drawOneEar(-1, lTwitch);
      drawOneEar(1, rTwitch);
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      const wShift = this.faceTurnX * 0.72;
      const blushBoost = Math.max(this.squintAmount, this.chinAmount * 1.15, this.kneadAmount * 0.85, this.treatBlissAmt * 1.25);
      if (isRagdoll) {
        if (blushBoost > 0.12) {
          ctx.fillStyle = `rgba(244, 146, 166, ${(0.44 * Math.min(1.25, blushBoost)).toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(wShift - 30, 13, 8.5, 4.6, -0.08, 0, Math.PI * 2);
          ctx.ellipse(wShift + 30, 13, 8.5, 4.6, 0.08, 0, Math.PI * 2);
          ctx.fill();
        }
        const mouthOpen = Math.max(this.yawnAmount, this.tailYowlAmount);
        const treatSniffY = this.treatPhase === "approach" ? Math.sin(this.treatSniffPhase) * 1.1 : this.treatPhase === "licking" ? Math.sin(this.treatLickPhase) * 0.8 : 0;
        const noseWiggleY = -1.4 * this.boopCrossEye - 1.3 * Math.max(this.yawnAmount, this.tailYowlAmount * 0.85) + treatSniffY;
        ctx.fillStyle = "#ee8e9e";
        ctx.beginPath();
        ctx.moveTo(wShift - 4.1, 9.6 + noseWiggleY);
        ctx.quadraticCurveTo(wShift, 8.5 + noseWiggleY, wShift + 4.1, 9.6 + noseWiggleY);
        ctx.quadraticCurveTo(wShift + 3.2, 13.8 + noseWiggleY, wShift, 14.3 + noseWiggleY);
        ctx.quadraticCurveTo(wShift - 3.2, 13.8 + noseWiggleY, wShift - 4.1, 9.6 + noseWiggleY);
        ctx.closePath();
        ctx.fill();
        if (mouthOpen < 0.12) {
          ctx.save();
          ctx.globalAlpha = 1 - mouthOpen / 0.12;
          ctx.strokeStyle = "rgba(72, 77, 92, 0.80)";
          ctx.lineWidth = 1.35;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(wShift - 5.8, 16.6);
          ctx.quadraticCurveTo(wShift - 2.9, 19.6, wShift, 16.4);
          ctx.quadraticCurveTo(wShift + 2.9, 19.6, wShift + 5.8, 16.6);
          ctx.stroke();
          ctx.restore();
        }
      } else if (this.chinAmount > 0.2 || this.privacyClose > 0.22 || this.treatBlissAmt > 0.16) {
        const blushAmt = Math.max(this.chinAmount, this.privacyClose * 0.95, this.treatBlissAmt * 1.25);
        const blushY = this.privacyClose > 0.22 ? 17.5 : 14;
        ctx.fillStyle = `rgba(255, 168, 186, ${(0.34 * blushAmt).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(wShift - 30, blushY, 7.8, 4.2, -0.08, 0, Math.PI * 2);
        ctx.ellipse(wShift + 30, blushY, 7.8, 4.2, 0.08, 0, Math.PI * 2);
        ctx.fill();
      }
      this.drawYawnOrLickMouth(ctx, wShift, isRagdoll ? "#473c34" : "#582937");
      ctx.strokeStyle = isRagdoll ? "rgba(98, 86, 76, 0.52)" : "rgba(205, 208, 214, 0.54)";
      ctx.lineWidth = isRagdoll ? 1.15 : 1.05;
      ctx.lineCap = "round";
      const leftLen = Math.max(8, 12 - this.faceTurnX * 0.55);
      const rightLen = Math.max(8, 12 + this.faceTurnX * 0.55);
      for (let i = 0; i < 3; i++) {
        const wy = 16 + i * 5;
        const slant = 2 + i * 1.1;
        ctx.beginPath();
        ctx.moveTo(-34 + wShift, wy);
        ctx.lineTo(-34 + wShift - leftLen, wy + slant);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(34 + wShift, wy);
        ctx.lineTo(34 + wShift + rightLen, wy + slant);
        ctx.stroke();
      }
      this.drawEyes(ctx, wShift, -1);
      this.drawHeadphonesFront(ctx);
      ctx.restore();
      ctx.restore();
    }
    getHeadphoneLedColors() {
      const rgbMix = 0.5 + 0.5 * Math.sin(this.elapsed * 2.3 + this.typingEnergy * 2);
      const pulse = 0.88 + 0.12 * Math.sin(this.elapsed * 5.2) + this.typingEnergy * 0.14;
      const t2 = rgbMix * 0.58;
      const r = Math.min(255, Math.round((212 * (1 - t2) + 61 * t2) * pulse));
      const g = Math.min(255, Math.round((245 * (1 - t2) + 242 * t2) * pulse));
      const b = Math.min(255, Math.round((61 * (1 - t2) + 232 * t2) * pulse));
      return {
        ring: `rgb(${r}, ${g}, ${b})`,
        glow: `rgba(${r}, ${g}, ${b}, 0.58)`,
        mic: `rgba(82, 247, 212, ${(0.82 + 0.18 * Math.sin(this.elapsed * 3.8)).toFixed(2)})`
      };
    }
    /** Pass 1 (behind ears): sleek arched padded gaming headband + titanium sliders! */
    drawHeadphonesBack(ctx) {
      const hs = Math.max(0, Math.min(1.18, this.headsetSpring.x));
      if (hs <= 0.015) return;
      const settled = Math.min(1, hs);
      const dropY = -(1 - settled) * 38;
      const sc = 0.86 + 0.14 * settled + Math.max(0, hs - 1) * 0.12;
      ctx.save();
      ctx.globalAlpha = Math.min(1, settled * 1.45);
      ctx.translate(0, dropY);
      ctx.scale(sc, sc);
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const traceArch = (inset = 0) => {
        ctx.beginPath();
        ctx.moveTo(-64 + inset * 0.7, 4);
        ctx.bezierCurveTo(-66 + inset * 0.7, -34 + inset, -34, -56 + inset, 0, -56 + inset);
        ctx.bezierCurveTo(34, -56 + inset, 66 - inset * 0.7, -34 + inset, 64 - inset * 0.7, 4);
      };
      traceArch(0);
      ctx.strokeStyle = "#6f7e99";
      ctx.lineWidth = 12.2;
      ctx.stroke();
      traceArch(0);
      ctx.strokeStyle = "#242a36";
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-26, -54.2);
      ctx.quadraticCurveTo(0, -58.5, 26, -54.2);
      ctx.strokeStyle = "rgba(216, 228, 248, 0.36)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-28, -48.5);
      ctx.quadraticCurveTo(0, -52.5, 28, -48.5);
      ctx.strokeStyle = "#3b4454";
      ctx.lineWidth = 5.4;
      ctx.stroke();
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 62.5, -14);
        ctx.lineTo(s * 64, 2);
        ctx.strokeStyle = "#a2afc4";
        ctx.lineWidth = 6.2;
        ctx.stroke();
      }
      ctx.restore();
    }
    /** Pass 2 (in front of cheeks): plush over-ear cups, glowing LED rings & curved boom mic! */
    drawHeadphonesFront(ctx) {
      const hs = Math.max(0, Math.min(1.18, this.headsetSpring.x));
      if (hs <= 0.015) return;
      const settled = Math.min(1, hs);
      const dropY = -(1 - settled) * 38;
      const sc = 0.86 + 0.14 * settled + Math.max(0, hs - 1) * 0.12;
      const led = this.getHeadphoneLedColors();
      const turnShift = this.faceTurnX * 0.25;
      ctx.save();
      ctx.globalAlpha = Math.min(1, settled * 1.45);
      ctx.translate(0, dropY);
      ctx.scale(sc, sc);
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      for (const s of [-1, 1]) {
        ctx.save();
        ctx.translate(s * 60 + turnShift * 0.5, 5);
        ctx.rotate(s * 0.09);
        ctx.fillStyle = "#384050";
        ctx.strokeStyle = "#1b1f29";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(-s * 3.5, 0, 10.5, 19.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const cupGrad = ctx.createLinearGradient(-10, -18, 10, 18);
        cupGrad.addColorStop(0, "#363e4f");
        cupGrad.addColorStop(0.55, "#242934");
        cupGrad.addColorStop(1, "#191d26");
        ctx.fillStyle = cupGrad;
        ctx.strokeStyle = "#8fa0bd";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(s * 4.2, 0, 10.2, 18.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.save();
        ctx.shadowColor = led.glow;
        ctx.shadowBlur = 0;
        ctx.strokeStyle = led.ring;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(s * 6, 0, 5.4, 11.4, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = led.ring;
        ctx.beginPath();
        ctx.ellipse(s * 6.4, 0, 1.9, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.restore();
      }
      const mx0 = -60 + turnShift * 0.5;
      const mxTip = -22 + this.faceTurnX * 0.55;
      ctx.save();
      ctx.lineCap = "round";
      ctx.strokeStyle = "#5c6980";
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.moveTo(mx0, 14);
      ctx.quadraticCurveTo(mx0 + 6, 29, mxTip, 23);
      ctx.stroke();
      ctx.strokeStyle = "#1f242f";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(mx0, 14);
      ctx.quadraticCurveTo(mx0 + 6, 29, mxTip, 23);
      ctx.stroke();
      ctx.fillStyle = "#a2afc4";
      ctx.beginPath();
      ctx.arc(mx0, 14, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#333b4a";
      ctx.strokeStyle = "#73829c";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(mxTip + 2.5, 22.4, 5.6, 3.8, -0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = led.mic;
      ctx.shadowColor = led.mic;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(mxTip + 6.2, 21.5, 1.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.restore();
    }
    /** Expressive kitten yawn or angry "老吴~" feline "ω"-lipped yowl mouth (both with soft pink tongue & proper cat muzzle!). */
    drawYawnOrLickMouth(ctx, cx, rimColor) {
      const mouthOpen = Math.max(this.yawnAmount, this.tailYowlAmount);
      if (mouthOpen > 0.04) {
        const y = Math.min(1, mouthOpen);
        const isYowl = this.tailYowlAmount > this.yawnAmount;
        ctx.save();
        if (isYowl) {
          const topY2 = 16.8;
          const w2 = (4.4 + y * 5) * this.tailYowlWidth;
          const h2 = 2 + y * 10.6;
          ctx.beginPath();
          ctx.moveTo(cx, topY2 + 1.3);
          ctx.quadraticCurveTo(cx + w2 * 0.52, topY2 - 0.9, cx + w2, topY2 + 1.8);
          ctx.bezierCurveTo(cx + w2 * 1.06, topY2 + h2 * 0.56, cx + w2 * 0.68, topY2 + h2, cx, topY2 + h2);
          ctx.bezierCurveTo(cx - w2 * 0.68, topY2 + h2, cx - w2 * 1.06, topY2 + h2 * 0.56, cx - w2, topY2 + 1.8);
          ctx.quadraticCurveTo(cx - w2 * 0.52, topY2 - 0.9, cx, topY2 + 1.3);
          ctx.closePath();
          ctx.fillStyle = "#632234";
          ctx.fill();
          ctx.save();
          ctx.clip();
          ctx.fillStyle = "#ff8fa8";
          ctx.beginPath();
          ctx.ellipse(cx, topY2 + h2 * 0.86, w2 * 0.72, h2 * 0.42, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(165, 52, 82, 0.34)";
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(cx, topY2 + h2 * 0.58);
          ctx.lineTo(cx, topY2 + h2 * 0.95);
          ctx.stroke();
          ctx.restore();
          ctx.strokeStyle = rimColor;
          ctx.lineWidth = 1.25;
          ctx.lineJoin = "round";
          ctx.stroke();
          ctx.restore();
          return;
        }
        const topY = 17.2;
        const w = 4.2 + y * 5.2;
        const h = 2 + y * 11.4;
        ctx.beginPath();
        ctx.moveTo(cx, topY + 1.4);
        ctx.quadraticCurveTo(cx + w * 0.52, topY - 1.1, cx + w, topY + 2);
        ctx.bezierCurveTo(cx + w * 1.12, topY + h * 0.58, cx + w * 0.72, topY + h, cx, topY + h);
        ctx.bezierCurveTo(cx - w * 0.72, topY + h, cx - w * 1.12, topY + h * 0.58, cx - w, topY + 2);
        ctx.quadraticCurveTo(cx - w * 0.52, topY - 1.1, cx, topY + 1.4);
        ctx.closePath();
        ctx.fillStyle = "#6d2c3e";
        ctx.fill();
        ctx.save();
        ctx.clip();
        ctx.fillStyle = "#ff9bb3";
        ctx.beginPath();
        ctx.ellipse(cx, topY + h * 0.88, w * 0.78, h * 0.44, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(180, 62, 92, 0.35)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(cx, topY + h * 0.58);
        ctx.lineTo(cx, topY + h * 0.96);
        ctx.stroke();
        ctx.restore();
        ctx.strokeStyle = rimColor;
        ctx.lineWidth = 1.3;
        ctx.lineJoin = "round";
        ctx.stroke();
        ctx.restore();
        return;
      }
      const treatTongueLick = this.treatPhase === "licking" ? 0.5 + 0.5 * Math.sin(this.treatLickPhase) : 0;
      const treatLipSweep = this.treatPhase === "afterglow" ? Math.max(0, Math.sin(this.treatLickPhase)) * 0.72 : 0;
      const treatTongueAmt = Math.max(treatTongueLick * this.treatLickAmt, treatLipSweep);
      if (this.groomLickAmount > 0.08 || treatTongueAmt > 0.08) {
        const useTreat = treatTongueAmt >= this.groomLickAmount;
        const l = Math.min(1, useTreat ? treatTongueAmt : this.groomLickAmount);
        const sweepX = useTreat && this.treatPhase === "afterglow" ? Math.sin(this.treatLickPhase * 0.5) * 4.2 : 0;
        ctx.save();
        ctx.fillStyle = "#ff9bb3";
        ctx.strokeStyle = "#6c2a3a";
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.ellipse(
          cx + sweepX,
          (useTreat ? 19.8 : 19.4) + l * (useTreat ? 4.2 : 2.6),
          (useTreat ? 4.4 : 3.6) * l + 1.1,
          (useTreat ? 5.2 : 4.2) * l + 1,
          sweepX * 0.04,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }
    /** Draws a crisp spinning Archimedean spiral inside the clipped 2D eye ellipse (蚊香眼 🌀). */
    drawDizzySpiralEye(ctx, rx, openRy, side, strokeColor, dizzyAmt) {
      const turns = 2.25;
      const maxTheta = turns * Math.PI * 2;
      const steps = 44;
      const maxR = 0.86;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, dizzyAmt));
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(1.85, Math.min(rx, openRy) * 0.165);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const theta = u * maxTheta;
        const angle = side * theta - side * this.dizzyPhase;
        const rad = u * maxR;
        const x = Math.cos(angle) * rad * rx;
        const y = Math.sin(angle) * rad * openRy;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      const gx = Math.cos(this.dizzyPhase * 0.45 * side) * rx * 0.34;
      const gy = Math.sin(this.dizzyPhase * 0.45 * side) * openRy * 0.34;
      ctx.fillStyle = "rgba(255, 255, 255, 0.56)";
      ctx.beginPath();
      ctx.arc(gx, gy, Math.max(1.5, Math.min(rx, openRy) * 0.14), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawEyes(ctx, cx, eyeY) {
      const isRagdoll = this.catBreed === "ragdoll";
      const nowEye = performance.now();
      const slowBlinkVal = this.idleAct && this.idleAct.kind === "slowBlink" ? 0.92 * Math.sin(Math.max(0, Math.min(1, (nowEye - this.idleAct.t0) / this.idleAct.dur)) * Math.PI) : 0;
      const blinkVal = Math.max(this.isBlinking ? 1 - Math.abs(this.blinkProgress - 1) : 0, slowBlinkVal);
      const yawnClose = Math.min(1, this.yawnAmount * 1.45);
      const stretchClose = Math.min(1, this.stretchAmount * 1.25);
      const groomClose = Math.min(0.85, this.groomAmount * 0.95);
      const closedness = Math.max(
        blinkVal,
        this.squintAmount * 0.85,
        this.privacyClose,
        this.sleepAmount,
        this.dozeLidClose,
        yawnClose,
        stretchClose,
        groomClose
      );
      const curious = Math.min(1, this.curiousAmount);
      const scruff = Math.min(1, this.scruffAmount);
      const cross = this.crossAmount;
      const eyeXs = [cx - 23, cx + 23];
      const rx = (14.8 + this.typingHunch * 1) * (1 + curious * 0.06 + scruff * 0.09);
      const ry = (13.4 - this.typingHunch * 0.5) * (1 + curious * 0.09 + scruff * 0.13);
      for (let idx = 0; idx < 2; idx++) {
        const ex = eyeXs[idx];
        ctx.save();
        ctx.translate(ex, eyeY);
        if (this.privacyClose > 0.45 || this.sleepAmount > 0.52) {
          ctx.strokeStyle = isRagdoll ? "#212533" : "#d4f044";
          ctx.lineWidth = 2.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-13.5, -0.5);
          ctx.quadraticCurveTo(0, 5.2, 13.5, -0.5);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        const forceOpen = this.boopCrossEye > 0.05 || this.dizzyAmount > 0.05;
        if (!forceOpen && (yawnClose > 0.48 || stretchClose > 0.52)) {
          ctx.strokeStyle = isRagdoll ? "#212533" : "#d4f044";
          ctx.lineWidth = 3;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-12.5, 2);
          ctx.quadraticCurveTo(0, -5.2, 12.5, 2);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        if (!forceOpen && (this.treatBlissAmt > 0.36 || this.chinAmount > 0.36 && blinkVal < 0.3)) {
          ctx.strokeStyle = isRagdoll ? "#212533" : "#d4f044";
          ctx.lineWidth = 2.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-13, 2.6);
          ctx.quadraticCurveTo(0, -4.4, 13, 2.6);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        if (!forceOpen && (this.squintAmount > 0.38 || groomClose > 0.48) && blinkVal < 0.3) {
          if (isRagdoll) {
            ctx.strokeStyle = "rgba(174, 224, 255, 0.72)";
            ctx.lineWidth = 4.4;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-12.5, 0.2);
            ctx.quadraticCurveTo(0, 2.2, 12.5, 1.8);
            ctx.stroke();
            ctx.strokeStyle = "#212533";
            ctx.lineWidth = 2.7;
            ctx.beginPath();
            ctx.moveTo(-13.5, -0.5);
            ctx.quadraticCurveTo(0, 1.4, 13.5, 1.2);
            ctx.stroke();
          } else {
            ctx.strokeStyle = "#d4f044";
            ctx.lineWidth = 2.9;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-13.5, -0.5);
            ctx.quadraticCurveTo(0, 1.4, 13.5, 1.2);
            ctx.stroke();
          }
          ctx.restore();
          continue;
        }
        const closednessEff = this.dizzyAmount > 0.05 ? 0 : closedness;
        const openRy = Math.max(1.2, ry * (1 - closednessEff));
        const curiousTilt = (idx === 0 ? -0.1 : 0.1) * (0.25 + this.typingHunch * 0.75) * (1 - scruff * 0.8);
        ctx.rotate(curiousTilt);
        const suspLid = Math.max(this.tailGlanceAmount * 0.45, this.treatImpatientAmt * 0.62);
        const hasGrumpyLid = this.dizzyAmount < 0.2 && (cross > 0.04 || suspLid > 0.04);
        const lidEff = Math.max(cross, suspLid);
        const innerDrop = -openRy + openRy * 0.9 * lidEff;
        const outerDrop = -openRy + openRy * 0.56 * lidEff;
        const leftDrop = idx === 0 ? outerDrop : innerDrop;
        const rightDrop = idx === 0 ? innerDrop : outerDrop;
        ctx.save();
        if (hasGrumpyLid) {
          ctx.beginPath();
          ctx.moveTo(-rx - 4, leftDrop);
          ctx.lineTo(rx + 4, rightDrop);
          ctx.lineTo(rx + 4, openRy + 4);
          ctx.lineTo(-rx - 4, openRy + 4);
          ctx.closePath();
          ctx.clip();
        }
        if (isRagdoll) {
          const irisGrad = ctx.createLinearGradient(0, -openRy, 0, openRy);
          irisGrad.addColorStop(0, "#2c5594");
          irisGrad.addColorStop(0.5, "#5a94d6");
          irisGrad.addColorStop(1, "#a3d2f2");
          ctx.fillStyle = irisGrad;
        } else {
          ctx.fillStyle = "#d4f044";
        }
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, openRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.clip();
        if (openRy > 3.2) {
          const normalAlpha = 1 - this.dizzyAmount;
          if (normalAlpha > 0.02) {
            ctx.save();
            if (normalAlpha < 0.99) ctx.globalAlpha *= normalAlpha;
            const boopShrink = 1 - this.boopCrossEye * 0.26;
            const pupilRx = Math.min(
              rx - 2.4,
              (6.2 + curious * 4.2 + scruff * 3.4 + this.typingEnergy * 0.8) * (1 - cross * 0.34) * boopShrink
            );
            const pupilRy = Math.min(
              openRy - 1.4,
              (8.8 + curious * 1.9 + scruff * 2.2) * (1 - cross * 0.08) * boopShrink
            );
            const maxTravelX = Math.max(2.6, rx - pupilRx - 1);
            const maxTravelY = Math.max(2.2, openRy - pupilRy - 0.6);
            const crossEyeDir = idx === 0 ? 1 : -1;
            const gazeXEff = this.eyeLookX * (1 - this.boopCrossEye) + crossEyeDir * 1 * this.boopCrossEye;
            const gazeYEff = this.eyeLookY * (1 - this.boopCrossEye) + 0.48 * this.boopCrossEye;
            const px = Math.max(-maxTravelX, Math.min(maxTravelX, gazeXEff * maxTravelX));
            const py = Math.max(-maxTravelY, Math.min(maxTravelY, gazeYEff * maxTravelY));
            ctx.fillStyle = isRagdoll ? "#101624" : "#0e0e10";
            ctx.beginPath();
            ctx.ellipse(px, py, pupilRx, pupilRy, 0, 0, Math.PI * 2);
            ctx.fill();
            const sparkleBoost = Math.max(curious, scruff * 0.75, this.boopCrossEye * 0.65);
            if (isRagdoll || sparkleBoost > 0.25) {
              const ca = isRagdoll ? 0.94 : Math.min(0.92, sparkleBoost * 0.95);
              ctx.fillStyle = `rgba(255, 255, 255, ${ca.toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(px - 3.6 - sparkleBoost * 0.8, py - 4 - sparkleBoost * 0.5, 2.5 + sparkleBoost * 0.7, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = `rgba(255, 255, 255, ${(ca * 0.76).toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(px + 3.2, py + 3.2, 1.2 + sparkleBoost * 0.4, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
          if (this.dizzyAmount > 0.02) {
            this.drawDizzySpiralEye(ctx, rx, openRy, idx === 0 ? -1 : 1, isRagdoll ? "#101624" : "#0e0e10", this.dizzyAmount);
          }
        }
        ctx.restore();
        if (isRagdoll && openRy > 2.2) {
          ctx.strokeStyle = "rgba(34, 39, 54, 0.85)";
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, openRy, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
        if (hasGrumpyLid && isRagdoll && openRy > 2.2) {
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(0, 0, rx + 0.9, openRy + 0.9, 0, 0, Math.PI * 2);
          ctx.clip();
          ctx.strokeStyle = "rgba(34, 39, 54, 0.88)";
          ctx.lineWidth = 1.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-rx - 2, leftDrop);
          ctx.lineTo(rx + 2, rightDrop);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }
    }
    getTablet2DMetrics() {
      const cx = this.keyboardLayout === "108" ? 48 : this.keyboardLayout === "98" ? 46 : 48;
      const cy = this.mouseBaseY + this.deskHopY * 1.35 + 4;
      const w = 68;
      const h = 50;
      const tilt = -0.055;
      const padLeft = -16;
      const padTop = -19;
      const padW = 46;
      const padH = 38;
      const localNibX = padLeft + padW * 0.5 + this.tabletPenX * (padW * 0.39);
      const localNibY = padTop + padH * 0.5 + this.tabletPenY * (padH * 0.37);
      const c = Math.cos(tilt);
      const s = Math.sin(tilt);
      return {
        cx,
        cy,
        w,
        h,
        tilt,
        padLeft,
        padTop,
        padW,
        padH,
        nibX: cx + localNibX * c - localNibY * s,
        nibY: cy + localNibX * s + localNibY * c
      };
    }
    drawDrawingTablet(ctx) {
      const tm = this.getTablet2DMetrics();
      const colors = this.getMouseButtonColors();
      const now = performance.now();
      const lPress = this.mouseLeftPress;
      const rPress = this.mouseRightPress;
      ctx.save();
      ctx.translate(tm.cx, tm.cy);
      ctx.rotate(tm.tilt);
      ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
      this.roundRect(ctx, -tm.w * 0.5 + 1.5, -tm.h * 0.5 + 3.2, tm.w, tm.h, 7);
      ctx.fill();
      const bodyGrad = ctx.createLinearGradient(0, -tm.h * 0.5, 0, tm.h * 0.5);
      bodyGrad.addColorStop(0, "#2c303b");
      bodyGrad.addColorStop(1, "#1e212a");
      ctx.fillStyle = bodyGrad;
      this.roundRect(ctx, -tm.w * 0.5, -tm.h * 0.5, tm.w, tm.h, 6.5);
      ctx.fill();
      const ledOn = Math.max(lPress, rPress * 0.6) > 0.1;
      ctx.fillStyle = ledOn ? colors.left : "#535b6e";
      this.roundRect(ctx, -tm.w * 0.5 + 4.5, -tm.h * 0.5 + 5, 8.5, 2.6, 1.3);
      ctx.fill();
      for (let i = 0; i < 4; i++) {
        const ky = -13.5 + i * 8.6;
        ctx.fillStyle = "#484f60";
        this.roundRect(ctx, -tm.w * 0.5 + 4.5, ky, 8.5, 6.2, 1.8);
        ctx.fill();
        ctx.strokeStyle = "rgba(18, 20, 26, 0.72)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
      ctx.fillStyle = "#363c4b";
      this.roundRect(ctx, tm.padLeft, tm.padTop, tm.padW, tm.padH, 3.6);
      ctx.fill();
      ctx.save();
      this.roundRect(ctx, tm.padLeft, tm.padTop, tm.padW, tm.padH, 3.6);
      ctx.clip();
      ctx.strokeStyle = "rgba(218, 226, 245, 0.36)";
      ctx.lineWidth = 1.1;
      ctx.lineCap = "round";
      const inset = 3.2;
      const tick = 4.2;
      const x0 = tm.padLeft + inset;
      const y0 = tm.padTop + inset;
      const x1 = tm.padLeft + tm.padW - inset;
      const y1 = tm.padTop + tm.padH - inset;
      for (const [cx, cy, sx, sy] of [
        [x0, y0, 1, 1],
        [x1, y0, -1, 1],
        [x0, y1, 1, -1],
        [x1, y1, -1, -1]
      ]) {
        ctx.beginPath();
        ctx.moveTo(cx + sx * tick, cy);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx, cy + sy * tick);
        ctx.stroke();
      }
      if (this.tabletStrokes.length > 1) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < this.tabletStrokes.length; i++) {
          const p0 = this.tabletStrokes[i - 1];
          const p1 = this.tabletStrokes[i];
          if (p1.breakLine) continue;
          const alpha = Math.max(0, 1 - (now - p1.at) / 1350);
          if (alpha <= 0.01) continue;
          const sx0 = tm.padLeft + p0.u * tm.padW;
          const sy0 = tm.padTop + p0.v * tm.padH;
          const sx1 = tm.padLeft + p1.u * tm.padW;
          const sy1 = tm.padTop + p1.v * tm.padH;
          ctx.globalAlpha = alpha * 0.38;
          ctx.strokeStyle = colors.left;
          ctx.lineWidth = 3.8;
          ctx.beginPath();
          ctx.moveTo(sx0, sy0);
          ctx.lineTo(sx1, sy1);
          ctx.stroke();
          ctx.globalAlpha = alpha * 0.96;
          ctx.strokeStyle = colors.left;
          ctx.lineWidth = 1.85;
          ctx.beginPath();
          ctx.moveTo(sx0, sy0);
          ctx.lineTo(sx1, sy1);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      ctx.strokeStyle = "#15171d";
      ctx.lineWidth = 1.55;
      this.roundRect(ctx, -tm.w * 0.5, -tm.h * 0.5, tm.w, tm.h, 6.5);
      ctx.stroke();
      ctx.restore();
    }
    getGamepad2DAnchor() {
      const baseScale = 1.12;
      const sq = this.gpBounce * 0.048;
      return {
        cx: this.catCenterX,
        cy: this.kbCenterY - 8 + this.deskHopY * 0.45 + sq * 4.5,
        scaleX: baseScale * (1 + sq * 0.32),
        scaleY: baseScale * (1 - sq * 0.65)
      };
    }
    /**
     * Plan A 2D 3-limb coordination solver (1:1 parity with 3D `gamepadLimbTargets`):
     * - Screen-RIGHT paw (`right`, cat's LEFT hand): Left Stick cap / D-Pad arms / LB·LT
     * - Screen-LEFT paw (`left`, cat's RIGHT hand): exact ABXY button(s) / Right Stick cap / RB·RT
     * - Signature 2D Cat Tail (`tail`, 3rd hand!): whips onto LT/LB, RT/RB, D-Pad (when Left Stick busy),
     *   Right Stick (when ABXY busy), or START/BACK!
     */
    computeGamepad2DLimbs() {
      const a = this.getGamepad2DAnchor();
      const toScreen = (px, py) => ({
        x: a.cx - px * a.scaleX,
        y: a.cy - py * a.scaleY
      });
      const btns = this.gpTarget.buttons;
      const lsActive = Math.hypot(this.gpSmLx, this.gpSmLy) > 0.05;
      const rsActive = Math.hypot(this.gpSmRx, this.gpSmRy) > 0.05;
      const dpadBits = btns & (GAMEPAD_BTN.UP | GAMEPAD_BTN.DOWN | GAMEPAD_BTN.LEFT | GAMEPAD_BTN.RIGHT);
      const dpadActive = dpadBits !== 0;
      const abxyBits = btns & (GAMEPAD_BTN.A | GAMEPAD_BTN.B | GAMEPAD_BTN.X | GAMEPAD_BTN.Y);
      const abxyActive = abxyBits !== 0;
      const lbActive = (btns & GAMEPAD_BTN.LB) !== 0;
      const rbActive = (btns & GAMEPAD_BTN.RB) !== 0;
      const ltActive = this.gpSmLt > 0.08;
      const rtActive = this.gpSmRt > 0.08;
      const menuBits = btns & (GAMEPAD_BTN.START | GAMEPAD_BTN.BACK);
      const dpadPt = () => {
        let dx = 0;
        let dy = 0;
        let n = 0;
        if (btns & GAMEPAD_BTN.UP) {
          dy -= 7.2;
          n++;
        }
        if (btns & GAMEPAD_BTN.DOWN) {
          dy += 7.2;
          n++;
        }
        if (btns & GAMEPAD_BTN.LEFT) {
          dx -= 7.2;
          n++;
        }
        if (btns & GAMEPAD_BTN.RIGHT) {
          dx += 7.2;
          n++;
        }
        if (n > 0) {
          dx /= n;
          dy /= n;
        }
        return toScreen(-19 + dx, 13 + dy);
      };
      const abxyPt = () => {
        let dx = 0;
        let dy = 0;
        let n = 0;
        if (btns & GAMEPAD_BTN.A) {
          dy += 10.5;
          n++;
        }
        if (btns & GAMEPAD_BTN.B) {
          dx += 10.5;
          n++;
        }
        if (btns & GAMEPAD_BTN.X) {
          dx -= 10.5;
          n++;
        }
        if (btns & GAMEPAD_BTN.Y) {
          dy -= 10.5;
          n++;
        }
        if (n > 0) {
          dx /= n;
          dy /= n;
        }
        return toScreen(37 + dx, -5 + dy);
      };
      const lsPt = () => toScreen(-37 + this.gpSmLx * 6.8, -5 - this.gpSmLy * 6.8);
      const rsPt = () => toScreen(19 + this.gpSmRx * 6.8, 13 - this.gpSmRy * 6.8);
      let right;
      let rightBusyOnFace = false;
      if (lsActive) {
        right = lsPt();
        rightBusyOnFace = true;
      } else if (dpadActive) {
        const p = dpadPt();
        right = { x: p.x, y: p.y - Math.sin(this.gpTapR * Math.PI) * 7.5 };
        rightBusyOnFace = true;
      } else if (lbActive || ltActive) {
        const aimLt = ltActive && !lbActive;
        const p = toScreen(-38, aimLt ? -40.5 : -34.5);
        right = { x: p.x, y: p.y - Math.sin(this.gpTapR * Math.PI) * 5.5 };
      } else {
        right = toScreen(-44, 14);
      }
      let left;
      let leftBusyOnFace = false;
      if (abxyActive) {
        const p = abxyPt();
        left = { x: p.x, y: p.y - Math.sin(this.gpTapL * Math.PI) * 8.5 };
        leftBusyOnFace = true;
      } else if (rsActive) {
        left = rsPt();
        leftBusyOnFace = true;
      } else if (rbActive || rtActive) {
        const aimRt = rtActive && !rbActive;
        const p = toScreen(38, aimRt ? -40.5 : -34.5);
        left = { x: p.x, y: p.y - Math.sin(this.gpTapL * Math.PI) * 5.5 };
      } else {
        left = toScreen(44, 14);
      }
      let tail = null;
      let tailKey = "";
      if ((ltActive || lbActive) && (rightBusyOnFace || leftBusyOnFace)) {
        tail = toScreen(-38, ltActive ? -40.5 : -34.5);
        tailKey = ltActive ? "LT" : "LB";
      } else if ((rtActive || rbActive) && leftBusyOnFace) {
        tail = toScreen(38, rtActive ? -40.5 : -34.5);
        tailKey = rtActive ? "RT" : "RB";
      } else if (dpadActive && lsActive) {
        tail = dpadPt();
        tailKey = `DPAD_${dpadBits}`;
      } else if (rsActive && abxyActive) {
        tail = rsPt();
        tailKey = "RS";
      } else if (menuBits !== 0) {
        const isStart = (menuBits & GAMEPAD_BTN.START) !== 0;
        tail = toScreen(isStart ? 14 : -14, -11);
        tailKey = isStart ? "START" : "BACK";
      }
      return { left, right, tail, tailKey };
    }
    traceGamepad2DPath(ctx, sx, sy) {
      ctx.beginPath();
      ctx.moveTo(0, -34 * sy);
      ctx.bezierCurveTo(18 * sx, -34 * sy, 31 * sx, -38 * sy, 46 * sx, -35 * sy);
      ctx.bezierCurveTo(60 * sx, -31 * sy, 68 * sx, -16 * sy, 71 * sx, 5 * sy);
      ctx.bezierCurveTo(75 * sx, 25 * sy, 73 * sx, 46 * sy, 59 * sx, 50 * sy);
      ctx.bezierCurveTo(47 * sx, 54 * sy, 39 * sx, 44 * sy, 33 * sx, 29 * sy);
      ctx.bezierCurveTo(27 * sx, 19 * sy, 16 * sx, 18 * sy, 0, 18 * sy);
      ctx.bezierCurveTo(-16 * sx, 18 * sy, -27 * sx, 19 * sy, -33 * sx, 29 * sy);
      ctx.bezierCurveTo(-39 * sx, 44 * sy, -47 * sx, 54 * sy, -59 * sx, 50 * sy);
      ctx.bezierCurveTo(-73 * sx, 46 * sy, -75 * sx, 25 * sy, -71 * sx, 5 * sy);
      ctx.bezierCurveTo(-68 * sx, -16 * sy, -60 * sx, -31 * sy, -46 * sx, -35 * sy);
      ctx.bezierCurveTo(-31 * sx, -38 * sy, -18 * sx, -34 * sy, 0, -34 * sy);
      ctx.closePath();
    }
    drawGamepad2D(ctx, peekP) {
      const anchor = this.getGamepad2DAnchor();
      const colors = this.getMouseButtonColors();
      const accent = colors.left;
      const triggerCol = colors.right;
      ctx.save();
      if (peekP > 0.01) {
        ctx.globalAlpha = Math.max(0, 1 - peekP * 1.35);
        ctx.translate(0, peekP * 54);
      }
      if (!this.chromaKeyBg) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
        ctx.beginPath();
        ctx.ellipse(anchor.cx, anchor.cy + 44 * anchor.scaleY, 82 * anchor.scaleX, 13 * anchor.scaleY, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.translate(anchor.cx, anchor.cy);
      ctx.scale(anchor.scaleX, anchor.scaleY);
      ctx.rotate(Math.PI);
      const bumperActiveCol = "#22d3ee";
      const triggerActiveCol = "#ff6b2b";
      const drawTrigger = (side, amt) => {
        const active = amt > 0.08;
        ctx.save();
        ctx.translate(side * 38, -41.5 + amt * 4);
        ctx.rotate(side * 0.14);
        ctx.fillStyle = active ? triggerActiveCol : "#202634";
        this.roundRect(ctx, -11.5, -6, 23, 12, 5.2);
        ctx.fill();
        ctx.strokeStyle = active ? "#ffedd5" : "#13161e";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      };
      drawTrigger(-1, this.gpSmLt);
      drawTrigger(1, this.gpSmRt);
      const drawBumper = (side, amt) => {
        const active = amt > 0.08;
        ctx.save();
        ctx.translate(side * 38, -35.2 + amt * 3);
        ctx.rotate(side * 0.14);
        ctx.fillStyle = active ? bumperActiveCol : "#343c4e";
        this.roundRect(ctx, -16.5, -5.2, 33, 10.4, 4.8);
        ctx.fill();
        ctx.strokeStyle = active ? "#e0f2fe" : "#141720";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      };
      drawBumper(-1, this.gpBtnAnim[4]);
      drawBumper(1, this.gpBtnAnim[5]);
      ctx.fillStyle = "#141822";
      this.roundRect(ctx, -6, -37.2, 12, 3.6, 1.5);
      ctx.fill();
      void triggerCol;
      ctx.save();
      ctx.translate(0, -4.5);
      this.traceGamepad2DPath(ctx, 1, 1);
      ctx.fillStyle = "#232834";
      ctx.fill();
      ctx.strokeStyle = "#13161e";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
      this.traceGamepad2DPath(ctx, 0.965, 0.955);
      const faceGrad = ctx.createLinearGradient(0, 48, 0, -36);
      faceGrad.addColorStop(0, "#faf9f4");
      faceGrad.addColorStop(0.55, "#f2f0e8");
      faceGrad.addColorStop(1, "#dedbd0");
      ctx.fillStyle = faceGrad;
      ctx.fill();
      ctx.strokeStyle = "#181c26";
      ctx.lineWidth = 1.85;
      ctx.stroke();
      for (const s of [-1, 1]) {
        ctx.save();
        ctx.translate(s * 57, 23);
        ctx.rotate(s * -0.22);
        ctx.fillStyle = "#2d3240";
        this.roundRect(ctx, -6.5, -15, 13, 30, 6);
        ctx.fill();
        ctx.restore();
      }
      const anyBtn = Math.max(...this.gpBtnAnim);
      ctx.fillStyle = "#252a36";
      ctx.beginPath();
      ctx.arc(0, -11, 6.2, 0, Math.PI * 2);
      ctx.fill();
      const ledGlow = 0.72 + 0.16 * Math.sin(this.gpClock * 3.4) + anyBtn * 0.25;
      ctx.save();
      ctx.globalAlpha = Math.min(1, ledGlow);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(0, -11, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      const drawMiniBtn = (x, amt) => {
        ctx.fillStyle = amt > 0.08 ? accent : "#343a4b";
        this.roundRect(ctx, x - 4.5, -13 + amt * 1.2, 9, 4.2, 2);
        ctx.fill();
      };
      drawMiniBtn(-14, this.gpBtnAnim[11]);
      drawMiniBtn(14, this.gpBtnAnim[10]);
      const drawStick = (cx, cy, sx, sy) => {
        const mag = Math.min(1, Math.hypot(sx, sy));
        ctx.fillStyle = "#1c202a";
        ctx.beginPath();
        ctx.arc(cx, cy, 13.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#9aa4b8";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        const kx = cx + sx * 6.8;
        const ky = cy - sy * 6.8;
        ctx.fillStyle = "rgba(0,0,0,0.34)";
        ctx.beginPath();
        ctx.arc(kx + 1, ky + 2, 10.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#2c3240";
        ctx.beginPath();
        ctx.arc(kx, ky, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = mag > 0.12 ? accent : "#5a647a";
        ctx.lineWidth = mag > 0.12 ? 2.1 : 1.5;
        ctx.stroke();
        ctx.fillStyle = "#202531";
        ctx.beginPath();
        ctx.arc(kx, ky, 6.2, 0, Math.PI * 2);
        ctx.fill();
      };
      drawStick(-37, -5, this.gpSmLx, this.gpSmLy);
      drawStick(19, 13, this.gpSmRx, this.gpSmRy);
      const dpx = -19;
      const dpy = 13;
      ctx.fillStyle = "#d8d5cb";
      ctx.beginPath();
      ctx.arc(dpx, dpy, 12.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#262b38";
      this.roundRect(ctx, dpx - 4.2, dpy - 11.2, 8.4, 22.4, 2.4);
      ctx.fill();
      this.roundRect(ctx, dpx - 11.2, dpy - 4.2, 22.4, 8.4, 2.4);
      ctx.fill();
      const drawDpadGlow = (x, y, w, h, amt) => {
        if (amt <= 0.05) return;
        ctx.save();
        ctx.globalAlpha = Math.min(1, amt * 0.95);
        ctx.fillStyle = accent;
        this.roundRect(ctx, x, y, w, h, 2);
        ctx.fill();
        ctx.restore();
      };
      drawDpadGlow(dpx - 3.6, dpy - 10.6, 7.2, 7.2, this.gpBtnAnim[6]);
      drawDpadGlow(dpx - 3.6, dpy + 3.4, 7.2, 7.2, this.gpBtnAnim[7]);
      drawDpadGlow(dpx - 10.6, dpy - 3.6, 7.2, 7.2, this.gpBtnAnim[8]);
      drawDpadGlow(dpx + 3.4, dpy - 3.6, 7.2, 7.2, this.gpBtnAnim[9]);
      const abx = 37;
      const aby = -5;
      const abxy = [
        { idx: 0, ch: "A", dx: 0, dy: 10.5, bg: "#22c55e", fg: "#ffffff" },
        { idx: 1, ch: "B", dx: 10.5, dy: 0, bg: "#ef4444", fg: "#ffffff" },
        { idx: 2, ch: "X", dx: -10.5, dy: 0, bg: "#3b82f6", fg: "#ffffff" },
        { idx: 3, ch: "Y", dx: 0, dy: -10.5, bg: "#facc15", fg: "#1e222d" }
      ];
      for (const b of abxy) {
        const amt = this.gpBtnAnim[b.idx];
        const bx = abx + b.dx;
        const by = aby + b.dy + amt * 1.4;
        if (amt > 0.08) {
          ctx.save();
          ctx.globalAlpha = amt * 0.55;
          ctx.fillStyle = b.bg;
          ctx.beginPath();
          ctx.arc(bx, by, 7.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = "#242936";
        ctx.beginPath();
        ctx.arc(bx, by + 0.8, 5.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = b.bg;
        ctx.beginPath();
        ctx.arc(bx, by, 4.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '900 6.8px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = b.fg;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b.ch, bx, by + 0.4);
      }
      const drawShoulderCallout = (x, y, label, isTrigger, amt) => {
        if (amt <= 0.08) return;
        const pop = Math.min(1, (amt - 0.08) / 0.25);
        ctx.save();
        ctx.translate(x, y - pop * 3.5);
        ctx.rotate(Math.PI);
        const sc = 0.85 + 0.18 * pop;
        ctx.scale(sc, sc);
        ctx.globalAlpha = pop;
        const pw = isTrigger ? 26 : 24;
        const ph = isTrigger ? 14 : 12.5;
        ctx.fillStyle = isTrigger ? "#7c2d12" : "#0c4a6e";
        this.roundRect(ctx, -pw / 2 - 1.4, -ph / 2 - 1.4, pw + 2.8, ph + 2.8, 6.2);
        ctx.fill();
        ctx.fillStyle = isTrigger ? "#ff6b2b" : "#22d3ee";
        this.roundRect(ctx, -pw / 2, -ph / 2, pw, ph, 5.2);
        ctx.fill();
        ctx.strokeStyle = isTrigger ? "#ffedd5" : "#e0f2fe";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.font = '900 7.8px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = isTrigger ? "#ffffff" : "#082f49";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, 0, isTrigger ? -1.4 : 0.4);
        if (isTrigger) {
          const bw = pw - 6;
          ctx.fillStyle = "rgba(67, 20, 7, 0.72)";
          this.roundRect(ctx, -bw / 2, 3.2, bw, 2.2, 1.1);
          ctx.fill();
          ctx.fillStyle = "#fef08a";
          this.roundRect(ctx, -bw / 2, 3.2, Math.max(2.2, bw * Math.min(1, amt)), 2.2, 1.1);
          ctx.fill();
        }
        ctx.restore();
      };
      const leftBoth = this.gpBtnAnim[4] > 0.08 && this.gpSmLt > 0.08;
      const rightBoth = this.gpBtnAnim[5] > 0.08 && this.gpSmRt > 0.08;
      drawShoulderCallout(-38, leftBoth ? -45 : -53, "LB", false, this.gpBtnAnim[4]);
      drawShoulderCallout(-38, leftBoth ? -60.5 : -55, "LT", true, this.gpSmLt);
      drawShoulderCallout(38, rightBoth ? -45 : -53, "RB", false, this.gpBtnAnim[5]);
      drawShoulderCallout(38, rightBoth ? -60.5 : -55, "RT", true, this.gpSmRt);
      ctx.restore();
    }
    drawTabletStylus(ctx, peekP) {
      const tm = this.getTablet2DMetrics();
      const colors = this.getMouseButtonColors();
      const holding = this.leftPaw.mode === "mouse";
      const press = this.mouseLeftPress;
      const hoverLift = holding ? (1 - press) * 3 : 0;
      ctx.save();
      if (peekP > 0.01) {
        ctx.globalAlpha = Math.max(0, 1 - peekP * 1.35);
        ctx.translate(0, peekP * 54);
      }
      if (holding) {
        ctx.translate(tm.nibX, tm.nibY - hoverLift);
        ctx.rotate(-0.44 - press * 0.08);
      } else {
        ctx.translate(tm.cx + 4, tm.cy + 8);
        ctx.rotate(-1.26);
      }
      ctx.fillStyle = `rgba(0, 0, 0, ${(0.18 + press * 0.16).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(2, 1.5 + hoverLift * 0.5, 4.2, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f2f4f8";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-1.3, -3.5);
      ctx.lineTo(1.3, -3.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#171920";
      ctx.beginPath();
      ctx.moveTo(-1.3, -3.5);
      ctx.lineTo(-3.1, -10.5);
      ctx.lineTo(3.1, -10.5);
      ctx.lineTo(1.3, -3.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = colors.left;
      ctx.fillRect(-3.2, -12.8, 6.4, 2.4);
      ctx.fillStyle = "#565e73";
      this.roundRect(ctx, -3.3, -41.5, 6.6, 29, 3.1);
      ctx.fill();
      ctx.fillStyle = "rgba(216, 226, 245, 0.34)";
      this.roundRect(ctx, -2, -39.5, 1.5, 25, 0.75);
      ctx.fill();
      ctx.fillStyle = "#252a36";
      ctx.fillRect(-3.3, -23, 6.6, 10.2);
      ctx.fillStyle = "#9aa4bc";
      this.roundRect(ctx, 1.4, -21.5, 1.7, 5.4, 0.85);
      ctx.fill();
      ctx.strokeStyle = "#13151b";
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-3.3, -10.5);
      ctx.lineTo(-3.3, -38.5);
      ctx.arc(0, -38.5, 3.3, Math.PI, 0);
      ctx.lineTo(3.3, -10.5);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
    drawPadClick(ctx) {
      const mark = this.pad.clickMark();
      if (!mark || this.privacyMode) return;
      const p = this.padWorldPoint(mark.point);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(this.kbTiltRad);
      const flatten = this.padDepth / (this.padWidth * PAD_DEPTH_RATIO);
      ctx.transform(1, 0, this.padShear * flatten, flatten, 0, 0);
      ctx.globalAlpha *= mark.opacity;
      drawClickMark(ctx, 6.8 * mark.scale);
      ctx.restore();
    }
    drawMiniMouse(ctx) {
      if (this.pad.enabled) {
        const down = this.pad.pressed || this.mouseLeftDown || this.mouseRightDown;
        ctx.save();
        ctx.translate(this.mouseBaseX, this.mouseBaseY + this.deskHopY);
        ctx.rotate(this.kbTiltRad);
        const w = this.padWidth;
        const d = this.padDepth;
        const glassY = -d / 2 + 0.4 + this.padTravel;
        ctx.save();
        ctx.transform(1, 0, this.padShear, 1, 0, 0);
        const outline = (inset, drop, radius) => {
          const half = w / 2 - inset;
          const y0 = -d / 2 + inset;
          const y1 = d / 2 - inset;
          this.trapezoidPath(
            ctx,
            half * this.deskWidthScale(this.padCenterY + y0),
            half * this.deskWidthScale(this.padCenterY + y1),
            y0 + drop,
            y1 + drop,
            radius
          );
        };
        ctx.fillStyle = "rgba(37,43,51,.18)";
        outline(0, 2.8, 6.3);
        ctx.fill();
        const metal = ctx.createLinearGradient(-w / 2, 0, w / 2, d / 2);
        metal.addColorStop(0, "#c6cbd0");
        metal.addColorStop(0.55, "#b2b7bc");
        metal.addColorStop(1, "#939aa1");
        ctx.fillStyle = metal;
        outline(0, 0, 6.3);
        ctx.fill();
        const glass = ctx.createLinearGradient(0, glassY, w * 0.22, d / 2);
        glass.addColorStop(0, "#fdfdfc");
        glass.addColorStop(1, down ? "#dfe3e5" : "#e9ecee");
        ctx.fillStyle = glass;
        outline(0.8, this.padTravel - 0.4, 5.7);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = "#167486";
        for (const touch of this.pad.points) {
          const p = this.padOffset(touch);
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, 2.85, 2.85 * d / (w * PAD_DEPTH_RATIO), 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        return;
      }
      const mx = this.mouseBaseX + this.mouseOffsetX;
      const my = this.mouseBaseY + this.mouseOffsetY + this.deskHopY * 1.35;
      const rx = 18.5;
      const ry = 23;
      const lPress = this.mouseLeftPress;
      const rPress = this.mouseRightPress;
      const mPress = Math.max(this.mouseMiddlePress, this.mouseScrollFlash);
      const colors = this.getMouseButtonColors();
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(-0.06);
      ctx.save();
      if (!this.chromaKeyBg) {
        ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 3.5;
      }
      ctx.fillStyle = "#c8cac4";
      ctx.beginPath();
      ctx.ellipse(0, 1.8, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      const palmGrad = ctx.createLinearGradient(0, -ry, 0, 2);
      palmGrad.addColorStop(0, "#ecece7");
      palmGrad.addColorStop(1, "#f4f4f0");
      ctx.fillStyle = palmGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, rx - 0.5, ry - 0.5, 0, 0, Math.PI * 2);
      ctx.clip();
      const traceSeam = () => {
        ctx.moveTo(-rx - 2, -0.8);
        ctx.quadraticCurveTo(0, 1.8, rx + 2, -0.8);
      };
      ctx.beginPath();
      ctx.moveTo(0, 0.5);
      ctx.quadraticCurveTo(rx * 0.52, 0.4, rx + 2, -0.8);
      ctx.lineTo(rx + 2, ry + 2);
      ctx.lineTo(0, ry + 2);
      ctx.closePath();
      ctx.fillStyle = lPress > 0.08 ? colors.left : "#fafaf7";
      ctx.fill();
      if (lPress > 0.08) {
        ctx.fillStyle = `rgba(18, 22, 28, ${(0.18 * lPress).toFixed(3)})`;
        ctx.fillRect(0, -1, rx + 2, 3.8);
        ctx.fillRect(0, -1, 2.2, ry + 2);
      }
      ctx.beginPath();
      ctx.moveTo(-rx - 2, -0.8);
      ctx.quadraticCurveTo(-rx * 0.52, 0.4, 0, 0.5);
      ctx.lineTo(0, ry + 2);
      ctx.lineTo(-rx - 2, ry + 2);
      ctx.closePath();
      ctx.fillStyle = rPress > 0.08 ? colors.right : "#fafaf7";
      ctx.fill();
      if (rPress > 0.08) {
        ctx.fillStyle = `rgba(18, 22, 28, ${(0.18 * rPress).toFixed(3)})`;
        ctx.fillRect(-rx - 2, -1, rx + 2, 3.8);
        ctx.fillRect(-2.2, -1, 2.2, ry + 2);
      }
      ctx.strokeStyle = "rgba(42, 45, 52, 0.56)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      traceSeam();
      ctx.stroke();
      ctx.strokeStyle = "rgba(42, 45, 52, 0.66)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(0, 0.6);
      ctx.lineTo(0, ry + 1);
      ctx.stroke();
      ctx.fillStyle = "#2d2f36";
      this.roundRect(ctx, -2.5, 4.2, 5, 9.4, 2.5);
      ctx.fill();
      ctx.fillStyle = mPress > 0.12 ? colors.middle : "#6b6f78";
      this.roundRect(ctx, -1.7, 5 + this.mouseMiddlePress * 0.8, 3.4, 7.6, 1.7);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-1, 8.8 + this.mouseMiddlePress * 0.8);
      ctx.lineTo(1, 8.8 + this.mouseMiddlePress * 0.8);
      ctx.stroke();
      ctx.font = '800 7.6px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = lPress > 0.12 ? "#14161a" : "rgba(72, 76, 86, 0.56)";
      ctx.fillText("L", 7.4, 14 + lPress * 0.9);
      ctx.fillStyle = rPress > 0.12 ? "#ffffff" : "rgba(72, 76, 86, 0.56)";
      ctx.fillText("R", -7.4, 14 + rPress * 0.9);
      ctx.restore();
      ctx.strokeStyle = "#2b2d34";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    drawKeyboard(ctx) {
      const layout = getKeyboardLayout(this.keyboardLayout);
      const isCatFacing = this.keyboardOrientation === "cat";
      const mac = layout.id === "macbook";
      const finish = macbookFinishes[this.whiteKeyboard ? "white" : "black"];
      const isDenseLayout = this.keyboardLayout === "108" || this.keyboardLayout === "98";
      const padX = 7;
      const padY = 6;
      const innerW = this.kbWidth - padX * 2;
      const innerH = this.kbHeight - padY * 2;
      ctx.save();
      ctx.translate(this.kbCenterX, this.kbCenterY + this.kbBounce * 1.1 + this.deskHopY);
      ctx.rotate(this.kbTiltRad);
      const topHalfW = this.kbWidth * this.deskWidthScale(-this.kbHeight / 2) / 2;
      const botHalfW = this.kbWidth * this.deskWidthScale(this.kbHeight / 2) / 2;
      const halfH = this.kbHeight / 2;
      const rowH = innerH / layout.totalRows;
      const unitW = innerW / layout.totalUnits;
      const gap = isDenseLayout ? 0.85 : 0.9;
      const drawSingleKey = (targetCtx, key, press, isTailSelected, isTailHovered, pickerAccentTop2, pickerAccentSide2) => {
        const rY = key.rowY ?? key.row;
        const rSpan = key.rowSpan ?? 1;
        const screenRowTop = isCatFacing ? layout.totalRows - (rY + rSpan) : rY;
        const screenUStart = isCatFacing ? layout.totalUnits - (key.uStart + key.uWidth) : key.uStart;
        const rowCenterFrac = (screenRowTop + rSpan * 0.5) / layout.totalRows;
        const depthScale = 0.94 + rowCenterFrac * 0.09;
        const rawX = -innerW / 2 + screenUStart * unitW + gap * 0.5;
        const rawW = key.uWidth * unitW - gap;
        const x = rawX * depthScale;
        const w = rawW * depthScale;
        const y = -innerH / 2 + screenRowTop * rowH + gap * 0.5 + press * 2;
        const h = rSpan * rowH - gap - 0.8;
        let topColor = mac ? finish.top : "#f8f8f5";
        let sideColor = mac ? finish.side : "#d0d2cc";
        if (press > 0.14) {
          topColor = this.customSkin ? this.customSkin.accentColor : this.catBreed === "dafeiyu" ? "#5cc8ff" : this.catBreed === "ragdoll" ? "#7ac7ff" : "#d2f244";
          sideColor = this.customSkin ? this.customSkin.accentSideColor : this.catBreed === "dafeiyu" ? "#2563eb" : this.catBreed === "ragdoll" ? "#4690d8" : "#8cb014";
        } else if (isTailSelected) {
          topColor = pickerAccentTop2;
          sideColor = pickerAccentSide2;
        } else if (key.accent === "orange") {
          topColor = "#f4a524";
          sideColor = "#c27a10";
        } else if (key.accent === "mod") {
          topColor = "#efefeb";
          sideColor = "#c7c9c3";
        }
        if (press > 0.01) {
          targetCtx.fillStyle = mac ? finish.plate : "#d4d6d1";
          targetCtx.fillRect(x - 0.4, -innerH / 2 + screenRowTop * rowH + gap * 0.5 - 0.4, w + 0.8, h + 3.8);
        }
        targetCtx.fillStyle = sideColor;
        this.roundRect(targetCtx, x, y + 1.4, w, h, 1.8);
        targetCtx.fill();
        targetCtx.fillStyle = topColor;
        this.roundRect(targetCtx, x, y, w, h - 0.9, 1.8);
        targetCtx.fill();
        if (isTailHovered) {
          targetCtx.save();
          targetCtx.strokeStyle = isTailSelected ? "#111214" : pickerAccentTop2;
          targetCtx.lineWidth = 1.65;
          this.roundRect(targetCtx, x - 0.3, y - 0.3, w + 0.6, h - 0.3, 2);
          targetCtx.stroke();
          targetCtx.restore();
        } else if (isTailSelected) {
          targetCtx.save();
          targetCtx.strokeStyle = "rgba(17, 18, 20, 0.55)";
          targetCtx.lineWidth = 0.85;
          this.roundRect(targetCtx, x + 0.25, y + 0.25, w - 0.5, h - 1.4, 1.6);
          targetCtx.stroke();
          targetCtx.restore();
        }
        if (mac) {
          targetCtx.save();
          targetCtx.translate(x + w / 2, y + (h - 0.9) / 2);
          paintMacBookLegend(
            targetCtx,
            key,
            w,
            h - 0.9,
            isCatFacing,
            press > 0.14 || isTailSelected ? "#111214" : finish.ink
          );
          targetCtx.restore();
          return;
        }
        const legend = key.id === "space" ? isTailSelected ? "\u2423" : "" : key.id === "esc" ? "Esc" : key.label;
        if (legend) {
          const isWideWord = legend.length >= 3;
          const fontSize = isDenseLayout ? isWideWord ? 5 : legend.length === 2 ? 5.8 : 7.2 : isWideWord ? 5.6 : legend.length === 2 ? 6.4 : 7.8;
          targetCtx.save();
          targetCtx.translate(x + w * 0.5, y + (h - 0.9) * 0.5);
          if (isCatFacing) {
            targetCtx.rotate(Math.PI);
          }
          targetCtx.font = `700 ${fontSize}px "Segoe UI", system-ui, sans-serif`;
          targetCtx.fillStyle = press > 0.14 || isTailSelected ? "#111214" : key.accent === "orange" ? "#ffffff" : "#2c2f36";
          targetCtx.textAlign = "center";
          targetCtx.textBaseline = "middle";
          targetCtx.fillText(legend, 0, 0);
          targetCtx.restore();
        }
      };
      const pickerAccentTop = this.catBreed === "dafeiyu" ? "#5cc8ff" : this.catBreed === "ragdoll" ? "#7ac7ff" : "#c8f538";
      const pickerAccentSide = this.catBreed === "dafeiyu" ? "#2563eb" : this.catBreed === "ragdoll" ? "#4690d8" : "#8cb014";
      if (!this.tailPickerActive) {
        const { uniformScale } = this.getViewportTransform();
        const cacheScale = Math.min(2.5, Math.max(1.5, Math.ceil(uniformScale * 2) / 2));
        const padMargin = 20;
        const cacheLogW = Math.ceil(botHalfW * 2 + padMargin * 2);
        const cacheLogH = Math.ceil(this.kbHeight + padMargin * 2);
        const nextKey = `${this.keyboardLayout}|${this.whiteKeyboard}|${this.keyboardOrientation}|${this.kbWidth}|${this.kbHeight}|${cacheScale}|${this.chromaKeyBg ? 1 : 0}`;
        if (!this.kbCacheCanvas || this.kbCacheKey !== nextKey) {
          if (!this.kbCacheCanvas) this.kbCacheCanvas = document.createElement("canvas");
          this.kbCacheCanvas.width = Math.round(cacheLogW * cacheScale);
          this.kbCacheCanvas.height = Math.round(cacheLogH * cacheScale);
          const cg = this.kbCacheCanvas.getContext("2d");
          if (cg) {
            cg.clearRect(0, 0, this.kbCacheCanvas.width, this.kbCacheCanvas.height);
            cg.save();
            cg.scale(cacheScale, cacheScale);
            cg.translate(cacheLogW * 0.5, cacheLogH * 0.5);
            cg.save();
            if (!this.chromaKeyBg) {
              cg.shadowColor = "rgba(0, 0, 0, 0.34)";
              cg.shadowBlur = 11;
              cg.shadowOffsetY = 5;
            }
            cg.fillStyle = "#191a1e";
            this.trapezoidPath(cg, topHalfW, botHalfW, -halfH + 3.5, halfH + 5.5, 6.5);
            cg.fill();
            cg.restore();
            cg.fillStyle = mac ? finish.shell : "#24262c";
            cg.strokeStyle = "#363840";
            cg.lineWidth = 1.1;
            this.trapezoidPath(cg, topHalfW, botHalfW, -halfH, halfH, 6.5);
            cg.fill();
            cg.stroke();
            cg.fillStyle = mac ? finish.plate : "#d4d6d1";
            this.trapezoidPath(cg, topHalfW - 5, botHalfW - 5, -halfH + 4, halfH - 4, 3.5);
            cg.fill();
            for (const key of layout.keys) {
              drawSingleKey(cg, key, 0, false, false, pickerAccentTop, pickerAccentSide);
            }
            cg.restore();
            this.kbCacheKey = nextKey;
          }
        }
        if (this.kbCacheCanvas) {
          ctx.drawImage(this.kbCacheCanvas, -cacheLogW * 0.5, -cacheLogH * 0.5, cacheLogW, cacheLogH);
          for (const key of layout.keys) {
            const anim = this.keyAnims.get(key.id);
            const press = anim ? anim.pressAmount : 0;
            if (press > 0.01) {
              drawSingleKey(ctx, key, press, false, false, pickerAccentTop, pickerAccentSide);
            }
          }
        }
      } else {
        ctx.save();
        if (!this.chromaKeyBg) {
          ctx.shadowColor = "rgba(0, 0, 0, 0.34)";
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 5;
        }
        ctx.fillStyle = "#191a1e";
        this.trapezoidPath(ctx, topHalfW, botHalfW, -halfH + 3.5, halfH + 5.5, 6.5);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = mac ? finish.shell : "#24262c";
        ctx.strokeStyle = pickerAccentTop;
        ctx.lineWidth = 2;
        this.trapezoidPath(ctx, topHalfW, botHalfW, -halfH, halfH, 6.5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = mac ? finish.plate : "#d4d6d1";
        this.trapezoidPath(ctx, topHalfW - 5, botHalfW - 5, -halfH + 4, halfH - 4, 3.5);
        ctx.fill();
        const selectedTailKeys = this.tailPickerSelection ?? this.tailKeyIdSet;
        for (const key of layout.keys) {
          const anim = this.keyAnims.get(key.id);
          const press = anim ? anim.pressAmount : 0;
          const isTailSelected = selectedTailKeys.has(key.id);
          const isTailHovered = this.tailPickerHoverId === key.id;
          drawSingleKey(ctx, key, press, isTailSelected, isTailHovered, pickerAccentTop, pickerAccentSide);
        }
      }
      if (this.privacyClose > 0.08) {
        ctx.save();
        ctx.globalAlpha = this.privacyClose;
        ctx.fillStyle = "rgba(15, 20, 32, 0.74)";
        this.trapezoidPath(ctx, topHalfW - 2, botHalfW - 2, -halfH + 1.5, halfH - 1.5, 5.5);
        ctx.fill();
        ctx.strokeStyle = "rgba(244, 114, 182, 0.45)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.font = '700 11.5px "Segoe UI", "PingFang SC", "Microsoft YaHei", "Yu Gothic UI", "Malgun Gothic", "Noto Sans", sans-serif';
        ctx.fillStyle = "#fbcfe8";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const dots = performance.now() - this.privacyTypingAt < 350 ? " \u2022 \u2022 \u2022" : "";
        const label = t(
          this.catBreed === "dafeiyu" ? "privacy.keys_hidden_dafeiyu" : "privacy.keys_hidden"
        );
        ctx.fillText(label + dots, 0, 0, Math.max(80, topHalfW * 1.88));
        ctx.restore();
      }
      ctx.restore();
    }
    /**
     * True-scale plush velvety cat arm & chubby rounded paw ball (1:1 match to reference photo & 8.3s / 13.2s / 31.0s!)
     */
    drawPlumpCatArm(ctx, side, sx, sy, px, py, squash, withCrease, isSmear = false) {
      const dx = px - sx;
      const dy = py - sy;
      const len = Math.max(1, Math.hypot(dx, dy));
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;
      const wristDist = Math.max(6, len - 8);
      const wx = sx + ux * wristDist;
      const wy = sy + uy * wristDist;
      const rShoulder = 15;
      const rWrist = 10.6;
      const pawRx = 14.8 * (1 + squash * 0.14);
      const pawRy = 12 * (1 - squash * 0.12);
      if (this.customSkin) {
        this.drawCustomPlumpArm(ctx, this.customSkin, side, sx, sy, px, py, squash, withCrease, isSmear);
        return;
      }
      const isRagdoll = this.catBreed === "ragdoll";
      ctx.save();
      const bowSide = side === "left" ? -1 : 1;
      const bowAmp = Math.min(7.5, len * 0.052);
      const midX = (sx + wx) * 0.5 + bowSide * bowAmp * Math.abs(uy);
      const midY = (sy + wy) * 0.5 + bowAmp * 0.45 * Math.abs(ux);
      if (isRagdoll) {
        const armGrad = ctx.createLinearGradient(sx, sy, px, py);
        if (isSmear) {
          armGrad.addColorStop(0, "rgba(249, 246, 239, 0.0)");
          armGrad.addColorStop(0.45, "rgba(249, 246, 239, 0.0)");
          armGrad.addColorStop(0.75, "rgba(249, 246, 239, 0.58)");
          armGrad.addColorStop(1, "rgba(252, 250, 244, 0.85)");
        } else {
          armGrad.addColorStop(0, "rgba(226, 219, 208, 0.0)");
          armGrad.addColorStop(0.11, "rgba(232, 226, 216, 1.0)");
          armGrad.addColorStop(0.32, "#f5f1e8");
          armGrad.addColorStop(0.62, "#f9f6ef");
          armGrad.addColorStop(1, "#fcfaf4");
        }
        ctx.fillStyle = armGrad;
        const traceArmPath = () => {
          ctx.beginPath();
          ctx.moveTo(sx + nx * rShoulder, sy + ny * rShoulder);
          ctx.quadraticCurveTo(
            midX + nx * (rShoulder * 0.86),
            midY + ny * (rShoulder * 0.86),
            wx + nx * rWrist,
            wy + ny * rWrist
          );
          ctx.lineTo(wx - nx * rWrist, wy - ny * rWrist);
          ctx.quadraticCurveTo(
            midX - nx * (rShoulder * 0.86),
            midY - ny * (rShoulder * 0.86),
            sx - nx * rShoulder,
            sy - ny * rShoulder
          );
          ctx.closePath();
        };
        traceArmPath();
        ctx.fill();
        if (!isSmear && side === "right" && len > 26) {
          ctx.save();
          traceArmPath();
          ctx.clip();
          const spotX = sx + ux * (len * 0.64) + nx * 2;
          const spotY = sy + uy * (len * 0.64) + ny * 2;
          const armAngle = Math.atan2(dy, dx);
          ctx.fillStyle = "rgba(134, 118, 102, 0.84)";
          ctx.shadowColor = "rgba(134, 118, 102, 0.45)";
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.ellipse(spotX, spotY, Math.min(13.5, len * 0.16), 8.2, armAngle, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.save();
        if (!isSmear && !this.chromaKeyBg) {
          ctx.shadowColor = "rgba(46, 38, 30, 0.22)";
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 1.5;
        }
        ctx.fillStyle = "#fcfaf4";
        ctx.beginPath();
        ctx.ellipse(px, py, pawRx, pawRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        if (!isSmear) {
          ctx.lineWidth = 1.65;
          ctx.lineCap = "round";
          const startFrac = withCrease ? 0.22 : 0.18;
          for (const sgn of [-1, 1]) {
            const p0x = sx + nx * sgn * rShoulder;
            const p0y = sy + ny * sgn * rShoulder;
            const p1x = midX + nx * sgn * (rShoulder * 0.86);
            const p1y = midY + ny * sgn * (rShoulder * 0.86);
            const p2x = wx + nx * sgn * rWrist;
            const p2y = wy + ny * sgn * rWrist;
            const q0x = p0x + (p1x - p0x) * startFrac;
            const q0y = p0y + (p1y - p0y) * startFrac;
            const q1x = p1x + (p2x - p1x) * startFrac;
            const q1y = p1y + (p2y - p1y) * startFrac;
            const esx = q0x + (q1x - q0x) * startFrac;
            const esy = q0y + (q1y - q0y) * startFrac;
            const edgeGrad = ctx.createLinearGradient(esx, esy, p2x, p2y);
            edgeGrad.addColorStop(0, "rgba(93, 81, 72, 0.0)");
            edgeGrad.addColorStop(0.28, "rgba(93, 81, 72, 0.74)");
            edgeGrad.addColorStop(1, "rgba(93, 81, 72, 0.90)");
            ctx.strokeStyle = edgeGrad;
            ctx.beginPath();
            ctx.moveTo(esx, esy);
            ctx.quadraticCurveTo(q1x, q1y, p2x, p2y);
            ctx.stroke();
          }
          const pawAng = Math.atan2(dy, dx);
          ctx.strokeStyle = "rgba(93, 81, 72, 0.92)";
          ctx.beginPath();
          ctx.ellipse(px, py, pawRx, pawRy, 0, pawAng - Math.PI * 0.62, pawAng + Math.PI * 0.62);
          ctx.stroke();
        }
        ctx.restore();
        return;
      }
      if (isSmear) {
        const smearGrad = ctx.createLinearGradient(sx, sy, px, py);
        smearGrad.addColorStop(0, "rgba(20, 19, 20, 0.0)");
        smearGrad.addColorStop(0.4, "rgba(20, 19, 20, 0.0)");
        smearGrad.addColorStop(0.72, "rgba(20, 19, 20, 0.65)");
        smearGrad.addColorStop(1, "rgba(20, 19, 20, 1.0)");
        ctx.fillStyle = smearGrad;
      } else {
        ctx.fillStyle = "#141314";
      }
      ctx.beginPath();
      ctx.moveTo(sx + nx * rShoulder, sy + ny * rShoulder);
      ctx.quadraticCurveTo(
        midX + nx * (rShoulder * 0.86),
        midY + ny * (rShoulder * 0.86),
        wx + nx * rWrist,
        wy + ny * rWrist
      );
      ctx.lineTo(wx - nx * rWrist, wy - ny * rWrist);
      ctx.quadraticCurveTo(
        midX - nx * (rShoulder * 0.86),
        midY - ny * (rShoulder * 0.86),
        sx - nx * rShoulder,
        sy - ny * rShoulder
      );
      ctx.closePath();
      ctx.fill();
      if (!isSmear) {
        ctx.beginPath();
        ctx.arc(sx, sy, rShoulder, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#141314";
      ctx.beginPath();
      ctx.ellipse(px, py, pawRx, pawRy, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      if (!isSmear && withCrease && len > 28) {
        const startFrac = 0.18;
        const endFrac = 0.72;
        for (const sgn of [-1, 1]) {
          const csx = sx + ux * (len * startFrac) + nx * sgn * (rShoulder * 0.86);
          const csy = sy + uy * (len * startFrac) + ny * sgn * (rShoulder * 0.86);
          const cex = sx + ux * (len * endFrac) + nx * sgn * (rWrist * 1.02);
          const cey = sy + uy * (len * endFrac) + ny * sgn * (rWrist * 1.02);
          const creaseGrad = ctx.createLinearGradient(csx, csy, cex, cey);
          creaseGrad.addColorStop(0, "rgba(216, 218, 222, 0.0)");
          creaseGrad.addColorStop(0.22, "rgba(216, 218, 222, 0.65)");
          creaseGrad.addColorStop(0.84, "rgba(216, 218, 222, 0.56)");
          creaseGrad.addColorStop(1, "rgba(216, 218, 222, 0.0)");
          ctx.strokeStyle = creaseGrad;
          ctx.lineWidth = 1.3;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(csx, csy);
          ctx.lineTo(cex, cey);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    /**
     * Real 2-segment articulated bent kitten arm (shoulder -> elbow -> curled plump paw on chest!)
     * Matches original video 8.3s (left paw), 10.6s (both paws), 23.2s, 26.2s!
     */
    drawBentCurledArm(ctx, paw, breath, alpha) {
      const sh = this.getLiveShoulder(paw, breath);
      const cp = this.getLiveCurledPawPos(paw, breath);
      const sign = paw.side === "left" ? -1 : 1;
      const elbowX = sh.x + sign * 8;
      const elbowY = cp.y + 8;
      if (this.customSkin) {
        this.drawCustomBentArm(ctx, this.customSkin, paw, breath, alpha);
        return;
      }
      const isRagdoll = this.catBreed === "ragdoll";
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = isRagdoll ? "#f6f2ea" : "#141314";
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.quadraticCurveTo(elbowX, elbowY, cp.x, cp.y);
      ctx.stroke();
      if (isRagdoll && paw.side === "right") {
        ctx.save();
        ctx.fillStyle = "rgba(134, 118, 102, 0.78)";
        ctx.beginPath();
        ctx.ellipse((elbowX + cp.x) * 0.5 + 2, (elbowY + cp.y) * 0.5 + 1, 7.5, 5.2, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = isRagdoll ? "#fcfaf4" : "#141314";
      ctx.beginPath();
      ctx.ellipse(cp.x, cp.y, 12.5, 11, sign * 0.2, 0, Math.PI * 2);
      ctx.fill();
      const grad = ctx.createLinearGradient(elbowX, elbowY - 12, cp.x, cp.y + 12);
      if (isRagdoll) {
        grad.addColorStop(0, "rgba(93, 81, 72, 0.0)");
        grad.addColorStop(0.28, "rgba(93, 81, 72, 0.68)");
        grad.addColorStop(0.86, "rgba(93, 81, 72, 0.78)");
        grad.addColorStop(1, "rgba(93, 81, 72, 0.35)");
      } else {
        grad.addColorStop(0, "rgba(214, 216, 220, 0.0)");
        grad.addColorStop(0.3, "rgba(214, 216, 220, 0.65)");
        grad.addColorStop(0.85, "rgba(220, 222, 226, 0.72)");
        grad.addColorStop(1, "rgba(220, 222, 226, 0.25)");
      }
      ctx.strokeStyle = grad;
      ctx.lineWidth = isRagdoll ? 1.65 : 1.4;
      ctx.beginPath();
      ctx.moveTo(elbowX + sign * 8, elbowY - 16);
      ctx.quadraticCurveTo(elbowX + sign * 4, elbowY + 12, cp.x + sign * 2, cp.y + 10);
      ctx.quadraticCurveTo(cp.x - sign * 11, cp.y + 8, cp.x - sign * 12, cp.y - 4);
      ctx.stroke();
      ctx.restore();
    }
    drawPaw(ctx, paw, breath) {
      if (paw.idleWeight > 0.05) {
        ctx.save();
        ctx.globalAlpha = paw.idleWeight;
        if (paw.side === "right" && this.leftPaw.mode === "mouse") {
          const sh = this.getLiveShoulder(paw, breath);
          const baseSp = this.spinePoint(1, breath);
          this.drawPlumpCatArm(ctx, "right", sh.x, sh.y + 4, baseSp.x + 30, baseSp.y - 2, 0, true);
        } else {
          const topSp = this.spinePoint(0.66, breath);
          const midSp = this.spinePoint(0.84, breath);
          const botSp = this.spinePoint(1, breath);
          const sign = paw.side === "left" ? -1 : 1;
          const outerTopX = topSp.x + sign * 41;
          const outerBotX = botSp.x + sign * 35;
          const innerTopX = topSp.x + sign * 6.5;
          const innerBotX = botSp.x + sign * 9.5;
          if (this.customSkin) {
            this.drawCustomIdleLegDetails(ctx, this.customSkin, paw, topSp, midSp, botSp, sign, outerTopX, outerBotX, innerTopX, innerBotX);
          } else {
            const isRagdoll = this.catBreed === "ragdoll";
            if (isRagdoll && paw.side === "right") {
              ctx.save();
              ctx.fillStyle = "rgba(134, 118, 102, 0.80)";
              ctx.shadowColor = "rgba(134, 118, 102, 0.40)";
              ctx.shadowBlur = 0;
              ctx.beginPath();
              ctx.ellipse(midSp.x + 21, midSp.y + 12, 9.5, 13.5, 0.22, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
            const lineGrad = ctx.createLinearGradient(topSp.x, topSp.y, botSp.x, botSp.y);
            if (isRagdoll) {
              lineGrad.addColorStop(0, "rgba(93, 81, 72, 0.0)");
              lineGrad.addColorStop(0.18, "rgba(93, 81, 72, 0.62)");
              lineGrad.addColorStop(0.92, "rgba(93, 81, 72, 0.68)");
              lineGrad.addColorStop(1, "rgba(93, 81, 72, 0.28)");
            } else {
              lineGrad.addColorStop(0, "rgba(210, 212, 216, 0.0)");
              lineGrad.addColorStop(0.18, "rgba(210, 212, 216, 0.64)");
              lineGrad.addColorStop(0.92, "rgba(210, 212, 216, 0.62)");
              lineGrad.addColorStop(1, "rgba(210, 212, 216, 0.25)");
            }
            ctx.strokeStyle = lineGrad;
            ctx.lineWidth = isRagdoll ? 1.55 : 1.4;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(outerTopX, topSp.y);
            ctx.quadraticCurveTo(midSp.x + sign * 41, midSp.y, outerBotX, botSp.y - 1);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(innerTopX, topSp.y + 10);
            ctx.lineTo(innerBotX, botSp.y - 1);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
      if (paw.curlWeight > 0.05) {
        this.drawBentCurledArm(ctx, paw, breath, paw.curlWeight);
      }
      const activeArmWeight = Math.max(0, 1 - paw.idleWeight - paw.curlWeight);
      if (activeArmWeight > 0.05) {
        const sh = this.getLiveShoulder(paw, breath);
        const px = paw.pos.x;
        const mouseClickDrop = paw.mode === "mouse" ? Math.max(this.mouseLeftPress, this.mouseRightPress, this.mouseMiddlePress) * 1.8 : 0;
        const py = paw.pos.y + mouseClickDrop;
        ctx.save();
        ctx.globalAlpha = Math.min(1, activeArmWeight * 1.2);
        if (paw.mode !== "idle" && paw.mode !== "curled") {
          for (const sm of paw.smears) {
            ctx.save();
            const smearMult = this.customSkin || this.catBreed === "ragdoll" ? 0.58 : 1;
            ctx.globalAlpha = Math.max(0, sm.alpha * activeArmWeight * smearMult);
            this.drawPlumpCatArm(ctx, paw.side, sm.sx, sm.sy, sm.px, sm.py, 0, false, true);
            ctx.restore();
          }
        }
        if (paw.mode !== "peek") {
          this.drawPlumpCatArm(
            ctx,
            paw.side,
            sh.x,
            sh.y,
            px,
            py,
            paw.mode === "privacy" ? 0.24 : paw.impactSquash,
            paw.mode !== "mouse",
            false
          );
          if (paw.mode === "privacy") {
            this.drawPrivacyPawCap(ctx, paw, px, py);
          }
        }
        ctx.restore();
      }
    }
    /** Crisp plush paw dome + cute curved toe-clefts when covering eyes in Privacy Mode (high contrast on both Black & Light coats!). */
    drawPrivacyPawCap(ctx, paw, px, py) {
      const sign = paw.side === "left" ? -1 : 1;
      const isRagdoll = this.catBreed === "ragdoll";
      const fill = this.customSkin ? this.customSkin.pawColor : isRagdoll ? "#fcfaf4" : "#141314";
      const isDarkPaw = !isRagdoll && (!this.customSkin || fill.startsWith("#") && fill.length === 7 && parseInt(fill.slice(1, 3), 16) * 0.299 + parseInt(fill.slice(3, 5), 16) * 0.587 + parseInt(fill.slice(5, 7), 16) * 0.114 < 115);
      const contourCol = isDarkPaw ? this.customSkin?.armCreaseColor || "rgba(218, 222, 232, 0.58)" : this.customSkin ? this.customSkin.pawOutlineColor || this.customSkin.outlineColor || "rgba(80, 68, 60, 0.72)" : "rgba(93, 81, 72, 0.78)";
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-sign * 0.18);
      const rx = 18.2;
      const ry = 15.2;
      ctx.fillStyle = isDarkPaw && !this.customSkin ? "#1c1c21" : fill;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = contourCol;
      ctx.lineWidth = isDarkPaw ? 1.65 : 1.65;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, -Math.PI * 1.02, Math.PI * 0.02);
      ctx.stroke();
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-5.2, -ry + 1.2);
      ctx.lineTo(-4.2, -ry + 6.4);
      ctx.moveTo(5.2, -ry + 1.2);
      ctx.lineTo(4.2, -ry + 6.4);
      ctx.stroke();
      ctx.restore();
    }
    /** Renders two chubby 2D paws wrapped flush around the vertical screen border above & below the peeking cat head! */
    drawScreenEdgePeekPaws(ctx, peekP) {
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      const s = Math.max(1e-3, uniformScale);
      const leftEdge = -offsetX / s;
      const rightEdge = (this.canvas.width - offsetX) / s;
      const topEdge = -offsetY / s;
      const bottomEdge = (this.canvas.height - offsetY) / s;
      const midY = (topEdge + bottomEdge) * 0.5;
      const isLeft = this.peekVisualEdge === "left";
      const dir = isLeft ? 1 : -1;
      const edgeX = isLeft ? leftEdge : rightEdge;
      const alpha = Math.max(0, Math.min(1, (peekP - 0.22) / 0.38));
      const slide = (1 - Math.min(1, peekP)) * 22;
      const isRagdoll = this.catBreed === "ragdoll";
      const fill = this.customSkin ? this.customSkin.pawColor : isRagdoll ? "#f9f6ef" : "#08080a";
      const isDarkPaw = !isRagdoll && (!this.customSkin || fill.startsWith("#") && fill.length === 7 && parseInt(fill.slice(1, 3), 16) * 0.299 + parseInt(fill.slice(3, 5), 16) * 0.587 + parseInt(fill.slice(5, 7), 16) * 0.114 < 115);
      const stroke = isDarkPaw ? this.customSkin?.armCreaseColor || "rgba(215, 218, 226, 0.36)" : this.customSkin ? this.customSkin.pawOutlineColor || this.customSkin.outlineColor || "rgba(72, 62, 56, 0.55)" : "rgba(93, 81, 72, 0.65)";
      const toeInk = isDarkPaw ? this.customSkin?.armCreaseColor || "rgba(220, 224, 232, 0.38)" : this.customSkin ? this.customSkin.pawOutlineColor || this.customSkin.outlineColor || "rgba(92, 80, 70, 0.50)" : "rgba(110, 96, 86, 0.50)";
      ctx.save();
      ctx.globalAlpha = alpha;
      for (const side of [-1, 1]) {
        const bob = Math.sin(this.elapsed * 2.4 + (side < 0 ? 0 : Math.PI)) * 1.1;
        const py = midY + (side < 0 ? -53 : 63) + bob;
        const anchorX = edgeX - dir * slide;
        ctx.save();
        ctx.translate(anchorX, py);
        ctx.scale(dir, 1);
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        ctx.moveTo(-18, -11.5);
        ctx.lineTo(5.5, -11.5);
        ctx.bezierCurveTo(14.5, -11.5, 17.5, -5.5, 17.5, 0);
        ctx.bezierCurveTo(17.5, 5.5, 14.5, 11.5, 5.5, 11.5);
        ctx.lineTo(-18, 11.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = toeInk;
        ctx.lineWidth = 1.3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(15.6, -4.2);
        ctx.lineTo(10.6, -3.5);
        ctx.moveTo(15.6, 4.2);
        ctx.lineTo(10.6, 3.5);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
    drawKeyBubbles(ctx) {
      const now = performance.now();
      for (const b of this.bubbles) {
        const age = now - b.createdAt;
        const t2 = Math.min(1, age / b.lifetime);
        let scale = 1;
        if (t2 < 0.11) {
          const p = t2 / 0.11;
          scale = 0.62 + Math.sin(p * Math.PI * 0.65) * 0.44;
        } else if (t2 > 0.76) {
          scale = 1 - (t2 - 0.76) / 0.24 * 0.1;
        }
        const alpha = t2 < 0.72 ? 1 : Math.max(0, 1 - (t2 - 0.72) / 0.28);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.scale(scale, scale);
        ctx.font = '700 12px "Segoe UI", system-ui, sans-serif';
        const textW = ctx.measureText(b.label).width;
        const boxW = b.isSpace ? 40 : Math.max(24, textW + 13);
        const boxH = 24;
        const bx = -boxW / 2;
        const by = -boxH / 2;
        if (!this.chromaKeyBg) {
          ctx.shadowColor = "rgba(0, 0, 0, 0.22)";
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 2;
        }
        ctx.fillStyle = "#c8cac6";
        this.roundRect(ctx, bx, by + 2.2, boxW, boxH, 5.5);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "rgba(38, 40, 46, 0.42)";
        ctx.lineWidth = 1.05;
        this.roundRect(ctx, bx, by, boxW, boxH - 1.3, 5.5);
        ctx.fill();
        ctx.stroke();
        if (b.isSpace) {
          ctx.strokeStyle = "#222429";
          ctx.lineWidth = 1.55;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(-9, -1);
          ctx.lineTo(-9, 2);
          ctx.lineTo(9, 2);
          ctx.lineTo(9, -1);
          ctx.stroke();
        } else {
          ctx.fillStyle = "#1e2025";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(b.label, 0, -0.5);
        }
        ctx.restore();
      }
    }
    drawMouseBadges(ctx) {
      const now = performance.now();
      for (let i = 0; i < this.mouseBadges.length; i++) {
        const b = this.mouseBadges[i];
        const t2 = Math.min(1, (now - b.createdAt) / b.lifetime);
        let scale = 1;
        if (t2 < 0.14) {
          scale = 0.65 + Math.sin(t2 / 0.14 * Math.PI * 0.65) * 0.42;
        } else if (t2 > 0.72) {
          scale = 1 - (t2 - 0.72) / 0.28 * 0.12;
        }
        const alpha = t2 < 0.68 ? 1 : Math.max(0, 1 - (t2 - 0.68) / 0.32);
        const liftY = t2 * 14 + (this.mouseBadges.length - 1 - i) * 18;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(b.x, b.y - liftY);
        ctx.scale(scale, scale);
        const boxW = 34;
        const boxH = 19;
        const bx = -boxW / 2;
        const by = -boxH / 2;
        if (!this.chromaKeyBg) {
          ctx.shadowColor = "rgba(0, 0, 0, 0.24)";
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 1.5;
        }
        ctx.fillStyle = "#22242a";
        this.roundRect(ctx, bx, by + 1.6, boxW, boxH, 5);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = b.color;
        ctx.strokeStyle = "rgba(20, 22, 28, 0.45)";
        ctx.lineWidth = 1;
        this.roundRect(ctx, bx, by, boxW, boxH - 1, 5);
        ctx.fill();
        ctx.stroke();
        ctx.font = '800 9.5px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = b.label === "RMB" && b.color === "#ff7b3b" ? "#ffffff" : "#14161a";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b.label, 0, -0.3);
        ctx.restore();
      }
    }
    drawCustomCatBody(ctx, s, breath, purrShift) {
      const leftPts = [];
      const rightPts = [];
      const scruffSlim = Math.min(1, this.scruffAmount) * 0.14;
      const bellySwell = 1 + this.typingHunch * 0.04 + this.sleepAmount * 0.085 - scruffSlim;
      const headCenter = this.spinePoint(0.24, breath);
      const hcx = headCenter.x + purrShift;
      const hcy = headCenter.y;
      const contour = s.contour;
      const hwScale = contour.headWidth;
      const jawSq = contour.jawSquareness;
      const chubby = contour.bodyChubbiness;
      const isFox = contour.faceShape === "fox";
      const isOval = contour.faceShape === "oval";
      for (const slice of BODY_SLICES) {
        const sp = this.spinePoint(slice.t, breath);
        let mult = 1;
        if (slice.t <= 0.14) {
          mult = hwScale * (1 + jawSq * 0.08) * (isOval ? 0.94 : 1);
        } else if (slice.t <= 0.24) {
          mult = hwScale * (1 + jawSq * 0.1) * (isOval ? 0.96 : 1);
        } else if (slice.t <= 0.33) {
          mult = hwScale * (1 + jawSq * 0.11) * (isFox ? 0.88 : 1);
        } else if (slice.t <= 0.4) {
          mult = (hwScale * 0.48 + chubby * 0.52) * (1 + jawSq * 0.08) * (isFox ? 0.9 : 1);
        } else {
          mult = chubby * (slice.t > 0.45 ? bellySwell : 1);
        }
        const hw = slice.hw * mult;
        if (slice.t <= 0.38) {
          const tiltW = slice.t <= 0.3 ? 1 : (0.42 - slice.t) / 0.12;
          const ang = this.headTilt * tiltW;
          const cosA = Math.cos(ang);
          const sinA = Math.sin(ang);
          const relY = sp.y - hcy;
          const lx0 = sp.x + purrShift - hw - hcx;
          const rx0 = sp.x + purrShift + hw - hcx;
          leftPts.push({ x: hcx + lx0 * cosA - relY * sinA, y: hcy + lx0 * sinA + relY * cosA });
          rightPts.push({ x: hcx + rx0 * cosA - relY * sinA, y: hcy + rx0 * sinA + relY * cosA });
        } else {
          leftPts.push({ x: sp.x + purrShift - hw, y: sp.y });
          rightPts.push({ x: sp.x + purrShift + hw, y: sp.y });
        }
      }
      const crownRelY = this.spinePoint(0.11, breath).y - hcy - jawSq * 1.5 - (isOval ? 6 : 0);
      const crownPt = {
        x: hcx - crownRelY * Math.sin(this.headTilt),
        y: hcy + crownRelY * Math.cos(this.headTilt)
      };
      const basePt = this.spinePoint(1, breath);
      ctx.save();
      if (!this.chromaKeyBg) {
        ctx.shadowColor = s.isDarkBase ? "rgba(18, 17, 18, 0.42)" : "rgba(30, 32, 42, 0.22)";
        ctx.shadowBlur = 0;
        if (!s.isDarkBase) ctx.shadowOffsetY = 2;
      }
      ctx.fillStyle = s.pawColor;
      ctx.strokeStyle = s.pawOutlineColor || s.outlineColor || "transparent";
      ctx.lineWidth = 1.85;
      const scruffFootDrop = Math.min(1, this.scruffAmount) * 12;
      const scruffFootSway = Math.min(1, this.scruffAmount) * this.scruffSwing * 14;
      const scruffFootRot = Math.min(1, this.scruffAmount) * this.scruffSwing * 0.24;
      const scruffFootScaleX = 1 - Math.min(1, this.scruffAmount) * 0.14;
      const scruffFootScaleY = 1 + Math.min(1, this.scruffAmount) * 0.24;
      for (const [fx, fy, rx, ry] of [
        [basePt.x - 42 + scruffFootSway, basePt.y - 3 + scruffFootDrop, 14.5 * scruffFootScaleX, 11.5 * scruffFootScaleY],
        [basePt.x + 32 + scruffFootSway, basePt.y - 1 + scruffFootDrop, 15 * scruffFootScaleX, 11.5 * scruffFootScaleY]
      ]) {
        ctx.beginPath();
        ctx.ellipse(fx, fy, rx, ry, scruffFootRot, 0, Math.PI * 2);
        ctx.fill();
        if (s.pawOutlineColor || s.outlineColor) {
          ctx.save();
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
          ctx.stroke();
          ctx.restore();
        }
      }
      const traceBodyPath = () => {
        ctx.beginPath();
        const crownCos = Math.cos(this.headTilt);
        const crownSin = Math.sin(this.headTilt);
        const shoulderInset = 14 * (1 - jawSq * 0.35);
        const shoulderLift = 6 * (1 - jawSq * 0.3) + (isOval ? 3 : 0);
        const crownArch = -2 + jawSq * 1.4 - (isOval ? 4 : 0);
        ctx.moveTo(
          leftPts[0].x + shoulderInset * crownCos + shoulderLift * crownSin,
          leftPts[0].y + shoulderInset * crownSin - shoulderLift * crownCos
        );
        ctx.quadraticCurveTo(
          crownPt.x,
          crownPt.y + crownArch,
          rightPts[0].x - shoulderInset * crownCos + shoulderLift * crownSin,
          rightPts[0].y - shoulderInset * crownSin - shoulderLift * crownCos
        );
        ctx.lineTo(rightPts[0].x, rightPts[0].y);
        for (let i = 0; i < rightPts.length - 1; i++) {
          const p0 = rightPts[i];
          const p1 = rightPts[i + 1];
          if (jawSq > 0.35 && i <= 2) {
            const k = 0.5 + jawSq * 0.36;
            ctx.quadraticCurveTo(p0.x, p0.y, p0.x + (p1.x - p0.x) * k, p0.y + (p1.y - p0.y) * k);
          } else {
            ctx.quadraticCurveTo(p0.x, p0.y, (p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5);
          }
        }
        ctx.lineTo(rightPts[rightPts.length - 1].x, rightPts[rightPts.length - 1].y);
        ctx.quadraticCurveTo(basePt.x + purrShift, basePt.y + 6, leftPts[leftPts.length - 1].x, leftPts[leftPts.length - 1].y);
        for (let i = leftPts.length - 1; i > 0; i--) {
          const p0 = leftPts[i];
          const p1 = leftPts[i - 1];
          if (jawSq > 0.35 && i <= 3) {
            const k = 0.5 + jawSq * 0.36;
            ctx.quadraticCurveTo(p0.x, p0.y, p0.x + (p1.x - p0.x) * k, p0.y + (p1.y - p0.y) * k);
          } else {
            ctx.quadraticCurveTo(p0.x, p0.y, (p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5);
          }
        }
        ctx.lineTo(leftPts[0].x, leftPts[0].y);
        ctx.closePath();
      };
      traceBodyPath();
      const furGrad = ctx.createRadialGradient(hcx, hcy + 65, 18, basePt.x, basePt.y - 60, 150);
      furGrad.addColorStop(0, s.furColor);
      furGrad.addColorStop(1, s.furSecondaryColor);
      ctx.fillStyle = furGrad;
      ctx.fill();
      ctx.save();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.clip();
      const upperTorso = this.spinePoint(0.5, breath);
      const lowerTorso = this.spinePoint(0.92, breath);
      const torsoTilt = Math.atan2(upperTorso.x - lowerTorso.x, Math.max(1, lowerTorso.y - upperTorso.y));
      const midTorso = this.spinePoint(0.7, breath);
      const bibSp = this.spinePoint(0.74, breath);
      if (s.flankColor) {
        for (const sgn of [-1, 1]) {
          ctx.save();
          ctx.globalAlpha = 0.62;
          ctx.fillStyle = s.flankColor;
          ctx.shadowColor = s.flankColor;
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.ellipse(midTorso.x + purrShift + sgn * 62, midTorso.y + 6, 48, 82, sgn * -0.14 + torsoTilt, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      if (s.bellyBibColor) {
        ctx.fillStyle = s.bellyBibColor;
        ctx.beginPath();
        ctx.ellipse(bibSp.x + purrShift, bibSp.y, 36, 62, torsoTilt, 0, Math.PI * 2);
        ctx.fill();
      }
      if (s.pattern === "tabby" && s.stripeColor) {
        ctx.save();
        ctx.translate(midTorso.x + purrShift, midTorso.y);
        ctx.rotate(torsoTilt);
        ctx.strokeStyle = s.stripeColor;
        ctx.lineCap = "round";
        ctx.lineWidth = 4.6;
        ctx.globalAlpha = 0.65;
        for (const sgn of [-1, 1]) {
          for (let i = 0; i < 4; i++) {
            const ty = -26 + i * 20;
            ctx.beginPath();
            ctx.moveTo(sgn * 74, ty);
            ctx.quadraticCurveTo(sgn * 56, ty + 3, sgn * 42, ty + 7);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
      if (s.pattern === "calico") {
        const orangePatch = s.maskColor || "#ea9446";
        const darkPatch = s.calicoPatchColor || "#3c3634";
        ctx.save();
        ctx.shadowBlur = 0;
        ctx.shadowColor = orangePatch;
        ctx.fillStyle = orangePatch;
        ctx.beginPath();
        ctx.ellipse(midTorso.x + purrShift - 54, midTorso.y + 10, 38, 52, -0.2 + torsoTilt, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowColor = darkPatch;
        ctx.fillStyle = darkPatch;
        ctx.beginPath();
        ctx.ellipse(midTorso.x + purrShift + 56, midTorso.y - 4, 36, 56, 0.18 + torsoTilt, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      for (const spot of s.spots) {
        if (spot.part !== "body") continue;
        const rx = Math.max(2, spot.rx);
        const ry = Math.max(2, spot.ry);
        const xf = computeBodySpotTransform({
          spotX: spot.x,
          spotY: spot.y,
          spotRy: ry,
          catHeight: this.catHeight,
          purrShift,
          bellySwell,
          sampleSpine: (t2) => this.spinePoint(t2, breath)
        });
        ctx.save();
        ctx.translate(xf.cx, xf.cy);
        ctx.transform(xf.scaleX, 0, xf.shearX, xf.scaleY, 0, 0);
        ctx.globalAlpha = spot.opacity ?? 0.85;
        ctx.fillStyle = spot.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, spot.rotation || 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.save();
      ctx.translate(hcx, hcy);
      ctx.rotate(this.headTilt);
      const maskShift = this.faceTurnX * 0.72;
      if (s.pattern === "bicolor" && s.maskColor) {
        ctx.save();
        ctx.fillStyle = s.maskColor;
        ctx.shadowColor = s.maskColor;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(-74, -44);
        ctx.lineTo(74, -44);
        ctx.lineTo(70, 20);
        ctx.quadraticCurveTo(maskShift + 42, 18, maskShift + 26, 9);
        ctx.quadraticCurveTo(maskShift + 17, 0, maskShift + 13.5, -13);
        ctx.quadraticCurveTo(maskShift + 7, -21.5, maskShift, -22.5);
        ctx.quadraticCurveTo(maskShift - 7, -21.5, maskShift - 13.5, -13);
        ctx.quadraticCurveTo(maskShift - 17, 0, maskShift - 26, 9);
        ctx.quadraticCurveTo(maskShift - 42, 18, -70, 20);
        ctx.closePath();
        ctx.fill();
        if (s.foreheadBridgeColor) {
          ctx.fillStyle = s.foreheadBridgeColor;
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.ellipse(maskShift, -32, 18, 9, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else if (s.pattern === "tuxedo" && s.bellyBibColor) {
        ctx.fillStyle = s.bellyBibColor;
        ctx.beginPath();
        ctx.ellipse(maskShift, 22, 26, 15, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (s.pattern === "siamese" && s.maskColor) {
        ctx.save();
        ctx.fillStyle = s.maskColor;
        ctx.shadowColor = s.maskColor;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.ellipse(maskShift, 3, 42, 27, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (s.pattern === "calico") {
        const orangePatch = s.maskColor || "#ea9446";
        const darkPatch = s.calicoPatchColor || "#3c3634";
        ctx.save();
        ctx.shadowBlur = 0;
        ctx.fillStyle = orangePatch;
        ctx.shadowColor = orangePatch;
        ctx.beginPath();
        ctx.ellipse(-34 + maskShift * 0.4, -18, 34, 28, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = darkPatch;
        ctx.shadowColor = darkPatch;
        ctx.beginPath();
        ctx.ellipse(36 + maskShift * 0.4, -16, 32, 26, 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (s.pattern === "tabby" && s.stripeColor) {
        ctx.strokeStyle = s.stripeColor;
        ctx.lineWidth = 3.2;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.moveTo(maskShift - 11, -30);
        ctx.lineTo(maskShift - 8, -19);
        ctx.moveTo(maskShift, -32);
        ctx.lineTo(maskShift, -18);
        ctx.moveTo(maskShift + 11, -30);
        ctx.lineTo(maskShift + 8, -19);
        ctx.stroke();
        ctx.lineWidth = 2.8;
        for (const sgn of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(sgn * 58, 6);
          ctx.lineTo(sgn * 42, 9);
          ctx.moveTo(sgn * 56, 14);
          ctx.lineTo(sgn * 41, 16);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      for (const spot of s.spots) {
        if (spot.part !== "head") continue;
        ctx.save();
        ctx.globalAlpha = spot.opacity ?? 0.85;
        ctx.fillStyle = spot.color;
        ctx.beginPath();
        ctx.ellipse(
          maskShift + spot.x * 52,
          spot.y * 36,
          Math.max(2, spot.rx),
          Math.max(2, spot.ry),
          spot.rotation || 0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      ctx.restore();
      if (s.outlineColor) {
        ctx.save();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        traceBodyPath();
        ctx.strokeStyle = s.outlineColor;
        ctx.lineWidth = 1.8;
        ctx.lineJoin = "round";
        ctx.stroke();
        ctx.restore();
      }
      ctx.save();
      ctx.translate(hcx, hcy);
      ctx.rotate(this.headTilt);
      const nowEar = performance.now();
      const earAct = this.idleAct;
      const earActU = earAct && earAct.kind === "ear" ? Math.max(0, Math.min(1, (nowEar - earAct.t0) / earAct.dur)) : 0;
      const lFlick = earAct && earAct.kind === "ear" && earAct.side === -1 ? Math.sin(earActU * Math.PI * 3) * 0.24 * (1 - earActU) : 0;
      const rFlick = earAct && earAct.kind === "ear" && earAct.side === 1 ? Math.sin(earActU * Math.PI * 3) * 0.24 * (1 - earActU) : 0;
      const lTwitch = Math.sin(this.earTwitchLeft * Math.PI) * 0.12 + lFlick + this.groomEarPressLeft * 0.44;
      const rTwitch = Math.sin(this.earTwitchRight * Math.PI) * 0.12 + rFlick + this.groomEarPressRight * 0.44;
      const earPerk = this.earPerkSpring.x;
      const airplaneDrop = Math.max(0, -earPerk) * 11;
      const airplaneSpread = Math.max(0, -earPerk) * 6;
      const earShape = contour.earShape;
      const earScale = contour.earScale;
      const earMountX = (33 * (0.45 + 0.55 * hwScale) + jawSq * 5 + (earShape === "floppy" ? 6.5 : earShape === "folded" ? 3.5 : 0)) * contour.earSpacing;
      const earMountY = -28 - jawSq * 2.5 - (isOval ? 3.5 : 0) + (earShape === "floppy" ? 11.5 : earShape === "folded" ? 5.5 : 0);
      const drawCustomEar = (sideSign, twitch) => {
        ctx.save();
        ctx.translate(sideSign * (earMountX + airplaneSpread) + this.faceTurnX * 0.18, earMountY + airplaneDrop);
        const baseEarRot = earShape === "wide" ? 0.28 : earShape === "folded" ? 0.34 : earShape === "floppy" ? 0.14 : 0.08;
        ctx.rotate(sideSign * (baseEarRot + contour.earTilt - earPerk + twitch));
        ctx.scale(earScale, earScale);
        const earPath = (strokeOnly = false) => {
          ctx.beginPath();
          if (earShape === "round") {
            const r = 17.5;
            ctx.arc(sideSign * 1, -2, r, Math.PI * 0.92, Math.PI * 2.08);
            if (!strokeOnly) ctx.closePath();
          } else if (earShape === "tall") {
            ctx.moveTo(sideSign * 16, 18);
            ctx.bezierCurveTo(sideSign * 18, -12, sideSign * 11, -38, sideSign * 2, -37);
            ctx.bezierCurveTo(sideSign * -8, -34, sideSign * -15, -14, sideSign * -17, 10);
            if (!strokeOnly) ctx.closePath();
          } else if (earShape === "small") {
            ctx.moveTo(sideSign * 14, 12);
            ctx.bezierCurveTo(sideSign * 14, -4, sideSign * 9, -15, sideSign * 2, -14);
            ctx.bezierCurveTo(sideSign * -6, -13, sideSign * -12, -3, sideSign * -14, 8);
            if (!strokeOnly) ctx.closePath();
          } else if (earShape === "wide") {
            ctx.moveTo(sideSign * 24, 20);
            ctx.bezierCurveTo(sideSign * 28, -8, sideSign * 20, -28, sideSign * 7, -27);
            ctx.bezierCurveTo(sideSign * -8, -23, sideSign * -18, -8, sideSign * -22, 10);
            if (!strokeOnly) ctx.closePath();
          } else if (earShape === "folded") {
            ctx.moveTo(sideSign * -15, 7);
            ctx.bezierCurveTo(sideSign * -12, -8, sideSign * 2, -15, sideSign * 14, -6);
            ctx.bezierCurveTo(sideSign * 23, 1, sideSign * 24, 15, sideSign * 13, 19);
            ctx.bezierCurveTo(sideSign * 4, 21, sideSign * -7, 15, sideSign * -15, 7);
            if (!strokeOnly) ctx.closePath();
          } else if (earShape === "floppy") {
            ctx.moveTo(sideSign * -10, -4);
            ctx.bezierCurveTo(sideSign * 2, -12, sideSign * 16, -6, sideSign * 20, 10);
            ctx.bezierCurveTo(sideSign * 25, 29, sideSign * 18, 46, sideSign * 7, 45);
            ctx.bezierCurveTo(sideSign * -5, 44, sideSign * -12, 26, sideSign * -11, 8);
            if (!strokeOnly) ctx.closePath();
          } else {
            ctx.moveTo(sideSign * 19, strokeOnly ? 17 : 20);
            ctx.bezierCurveTo(sideSign * 19, -8, sideSign * 12, -23, sideSign * 3, -21);
            ctx.bezierCurveTo(sideSign * -8, -18, sideSign * -16, -6, sideSign * (strokeOnly ? -19 : -21), strokeOnly ? 5 : 8);
            if (!strokeOnly) ctx.closePath();
          }
        };
        const baseEarCol = s.pattern === "calico" && sideSign === -1 ? s.maskColor || s.earOuterColor : s.earOuterColor;
        const earGrad = ctx.createLinearGradient(
          0,
          earShape === "tall" ? -37 : earShape === "floppy" ? -10 : -23,
          0,
          earShape === "floppy" ? 46 : 18
        );
        earGrad.addColorStop(0, s.earTipColor || baseEarCol);
        earGrad.addColorStop(1, baseEarCol);
        ctx.fillStyle = earGrad;
        earPath(false);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        if (s.outlineColor) {
          ctx.strokeStyle = s.outlineColor;
          ctx.lineWidth = 1.85 / Math.max(0.7, earScale);
          ctx.lineCap = "round";
          earPath(true);
          ctx.stroke();
        }
        if (earShape === "folded") {
          ctx.strokeStyle = s.outlineColor || "rgba(0, 0, 0, 0.24)";
          ctx.lineWidth = 1.4 / Math.max(0.7, earScale);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(sideSign * -8, 1);
          ctx.quadraticCurveTo(sideSign * 4, -3, sideSign * 14, 5);
          ctx.stroke();
        } else if (s.earInnerColor) {
          ctx.fillStyle = s.earInnerColor;
          ctx.beginPath();
          if (earShape === "round") {
            ctx.arc(sideSign * 1, -1, 10.2, Math.PI * 0.95, Math.PI * 2.05);
          } else if (earShape === "tall") {
            ctx.moveTo(sideSign * 9, 9);
            ctx.bezierCurveTo(sideSign * 10, -8, sideSign * 6, -24, sideSign * 1.5, -23);
            ctx.bezierCurveTo(sideSign * -4, -20, sideSign * -8, -6, sideSign * -9, 7);
          } else if (earShape === "small") {
            ctx.moveTo(sideSign * 8, 6);
            ctx.bezierCurveTo(sideSign * 8, -2, sideSign * 5, -9, sideSign * 1, -8);
            ctx.bezierCurveTo(sideSign * -3, -7, sideSign * -7, -1, sideSign * -7, 5);
          } else if (earShape === "floppy") {
            ctx.ellipse(sideSign * 4, 22, 6.2, 13.5, sideSign * -0.1, 0, Math.PI * 2);
          } else {
            ctx.moveTo(sideSign * 11, 10);
            ctx.bezierCurveTo(sideSign * 11, -3, sideSign * 7, -13, sideSign * 2, -11);
            ctx.bezierCurveTo(sideSign * -4, -9, sideSign * -9, -1, sideSign * -10, 8);
          }
          ctx.closePath();
          ctx.fill();
        }
        if (s.earTuftColor && earShape !== "folded" && earShape !== "floppy") {
          ctx.strokeStyle = s.earTuftColor;
          ctx.lineWidth = 1.5;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(sideSign * -6, 6);
          ctx.quadraticCurveTo(sideSign * -1, 3, sideSign * 5, 6);
          ctx.moveTo(sideSign * -3, 10);
          ctx.quadraticCurveTo(sideSign * 2, 7.5, sideSign * 7, 10);
          ctx.stroke();
        }
        ctx.restore();
      };
      this.drawHeadphonesBack(ctx);
      drawCustomEar(-1, lTwitch);
      drawCustomEar(1, rTwitch);
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      const wShift = this.faceTurnX * 0.72;
      const blushFloor = contour.blushAlways ? 0.62 : 0;
      const customBlushAmt = Math.max(
        blushFloor,
        this.squintAmount,
        this.chinAmount * 1.15,
        this.kneadAmount * 0.85,
        this.treatBlissAmt * 1.25
      );
      const blushX = 30 * (0.55 + 0.45 * contour.eyeSpacing);
      const blushY = 13 + contour.eyeOffsetY * 6;
      const bScale = contour.blushScale;
      if (s.blushColor && customBlushAmt > 0.12) {
        ctx.save();
        ctx.globalAlpha = 0.42 * Math.min(1.25, customBlushAmt);
        ctx.fillStyle = s.blushColor;
        ctx.beginPath();
        ctx.ellipse(wShift - blushX, blushY, 8.5 * bScale, 4.6 * bScale, -0.08, 0, Math.PI * 2);
        ctx.ellipse(wShift + blushX, blushY, 8.5 * bScale, 4.6 * bScale, 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (this.chinAmount > 0.2 || this.treatBlissAmt > 0.16 || contour.blushAlways) {
        ctx.save();
        ctx.globalAlpha = Math.max(contour.blushAlways ? 0.28 : 0, 0.24 * this.chinAmount, 0.34 * this.treatBlissAmt);
        ctx.fillStyle = "#ffa8ba";
        ctx.beginPath();
        ctx.ellipse(wShift - blushX, blushY + 1, 7.5 * bScale, 4 * bScale, -0.08, 0, Math.PI * 2);
        ctx.ellipse(wShift + blushX, blushY + 1, 7.5 * bScale, 4 * bScale, 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      const customMouthOpen = Math.max(this.yawnAmount, this.tailYowlAmount);
      const customNoseWiggleY = -1.4 * this.boopCrossEye - 1.3 * Math.max(this.yawnAmount, this.tailYowlAmount * 0.85);
      const noseBaseY = 11.4 + contour.noseOffsetY * 7 + customNoseWiggleY;
      const nScale = contour.noseScale;
      if (s.noseColor && contour.noseShape !== "none") {
        ctx.save();
        ctx.translate(wShift, noseBaseY);
        ctx.scale(nScale, nScale);
        ctx.fillStyle = s.noseColor;
        ctx.beginPath();
        if (contour.noseShape === "round") {
          ctx.ellipse(0, 0, 4.3, 3.3, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,0.32)";
          ctx.beginPath();
          ctx.ellipse(-1.2, -1, 1.3, 0.8, -0.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (contour.noseShape === "wide") {
          ctx.moveTo(-6.2, -1.8);
          ctx.quadraticCurveTo(0, -3.2, 6.2, -1.8);
          ctx.quadraticCurveTo(5.2, 2.8, 0, 3.4);
          ctx.quadraticCurveTo(-5.2, 2.8, -6.2, -1.8);
          ctx.closePath();
          ctx.fill();
        } else if (contour.noseShape === "small") {
          ctx.ellipse(0, 0, 2.6, 2, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.moveTo(-4.1, -1.8);
          ctx.quadraticCurveTo(0, -2.9, 4.1, -1.8);
          ctx.quadraticCurveTo(3.2, 2.4, 0, 2.9);
          ctx.quadraticCurveTo(-3.2, 2.4, -4.1, -1.8);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      const mouthBaseY = 16.6 + contour.mouthOffsetY * 7;
      const mScale = contour.mouthScale;
      if (s.mouthColor && contour.mouthShape !== "none" && customMouthOpen < 0.12) {
        ctx.save();
        ctx.globalAlpha = 1 - customMouthOpen / 0.12;
        ctx.translate(wShift, mouthBaseY);
        ctx.scale(mScale, mScale);
        ctx.strokeStyle = s.mouthColor;
        ctx.lineWidth = 1.35 / Math.max(0.75, Math.sqrt(mScale));
        ctx.lineCap = "round";
        if (contour.mouthShape === "smile") {
          ctx.beginPath();
          ctx.moveTo(-6.2, -0.5);
          ctx.quadraticCurveTo(0, 4.6, 6.2, -0.5);
          ctx.stroke();
        } else if (contour.mouthShape === "flat") {
          ctx.beginPath();
          ctx.moveTo(-5.8, 0.6);
          ctx.quadraticCurveTo(0, 0.2, 5.8, 0.6);
          ctx.stroke();
        } else if (contour.mouthShape === "open") {
          ctx.fillStyle = "#c85b6f";
          ctx.beginPath();
          ctx.ellipse(0, 1.5, 3.2, 3.8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          if (contour.mouthShape === "blep") {
            ctx.fillStyle = "#f489a0";
            ctx.beginPath();
            ctx.moveTo(-2.7, 0.6);
            ctx.bezierCurveTo(-3, 5.6, 3, 5.6, 2.7, 0.6);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = "#d4667e";
            ctx.lineWidth = 0.9;
            ctx.stroke();
            ctx.strokeStyle = s.mouthColor;
            ctx.lineWidth = 1.35 / Math.max(0.75, Math.sqrt(mScale));
          }
          ctx.beginPath();
          ctx.moveTo(-5.8, 0);
          ctx.quadraticCurveTo(-2.9, 3, 0, -0.2);
          ctx.quadraticCurveTo(2.9, 3, 5.8, 0);
          ctx.stroke();
        }
        ctx.restore();
      }
      this.drawYawnOrLickMouth(ctx, wShift, s.mouthColor || s.outlineColor || "#3a232b");
      if (contour.whiskerLength > 0.01) {
        const whiskerAnchorX = 34 * (0.55 + 0.45 * hwScale);
        ctx.strokeStyle = s.whiskerColor;
        ctx.lineWidth = 1.1;
        ctx.lineCap = "round";
        const leftLen = Math.max(8, 12 - this.faceTurnX * 0.55) * contour.whiskerLength;
        const rightLen = Math.max(8, 12 + this.faceTurnX * 0.55) * contour.whiskerLength;
        for (let i = 0; i < 3; i++) {
          const wy = 16 + i * 5;
          const slant = (2 + i * 1.1) * Math.min(1.25, contour.whiskerLength);
          ctx.beginPath();
          ctx.moveTo(-whiskerAnchorX + wShift, wy);
          ctx.lineTo(-whiskerAnchorX + wShift - leftLen, wy + slant);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(whiskerAnchorX + wShift, wy);
          ctx.lineTo(whiskerAnchorX + wShift + rightLen, wy + slant);
          ctx.stroke();
        }
      }
      this.drawCustomEyes(ctx, s, wShift, -1 + contour.eyeOffsetY * 11);
      this.drawHeadphonesFront(ctx);
      ctx.restore();
      ctx.restore();
    }
    drawCustomEyes(ctx, s, cx, eyeY) {
      const nowEye = performance.now();
      const slowBlinkVal = this.idleAct && this.idleAct.kind === "slowBlink" ? 0.92 * Math.sin(Math.max(0, Math.min(1, (nowEye - this.idleAct.t0) / this.idleAct.dur)) * Math.PI) : 0;
      const blinkVal = Math.max(this.isBlinking ? 1 - Math.abs(this.blinkProgress - 1) : 0, slowBlinkVal);
      const yawnClose = Math.min(1, this.yawnAmount * 1.45);
      const stretchClose = Math.min(1, this.stretchAmount * 1.25);
      const groomClose = Math.min(0.85, this.groomAmount * 0.95);
      const closedness = Math.max(
        blinkVal,
        this.squintAmount * 0.85,
        this.privacyClose,
        this.sleepAmount,
        this.dozeLidClose,
        yawnClose,
        stretchClose,
        groomClose
      );
      const curious = Math.min(1, this.curiousAmount);
      const scruff = Math.min(1, this.scruffAmount);
      const cross = this.crossAmount;
      const contour = s.contour;
      const eScale = contour.eyeScale;
      const eAspect = contour.eyeAspect;
      const eyeXs = [cx - 23 * contour.eyeSpacing, cx + 23 * contour.eyeSpacing];
      const rx = (14.8 * eScale + this.typingHunch * 1) * (1 + curious * 0.06 + scruff * 0.09);
      const ry = (13.4 * eScale * eAspect - this.typingHunch * 0.5) * (1 + curious * 0.09 + scruff * 0.13);
      for (let idx = 0; idx < 2; idx++) {
        const side = idx === 0 ? -1 : 1;
        ctx.save();
        ctx.translate(eyeXs[idx], eyeY);
        if (this.privacyClose > 0.45 || this.sleepAmount > 0.52) {
          ctx.strokeStyle = s.squintColor;
          ctx.lineWidth = 2.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-13.5 * eScale, -0.5);
          ctx.quadraticCurveTo(0, 5.2 * eScale, 13.5 * eScale, -0.5);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        const forceOpen = this.boopCrossEye > 0.05 || this.dizzyAmount > 0.05;
        if (!forceOpen && (yawnClose > 0.48 || stretchClose > 0.52 || this.treatBlissAmt > 0.36 || this.chinAmount > 0.36 && blinkVal < 0.3)) {
          ctx.strokeStyle = s.squintColor;
          ctx.lineWidth = 2.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-12.5 * eScale, 2.2);
          ctx.quadraticCurveTo(0, -4.8 * eScale, 12.5 * eScale, 2.2);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        if (!forceOpen && (this.squintAmount > 0.38 || groomClose > 0.48) && blinkVal < 0.3) {
          if (s.squintGlowColor) {
            ctx.strokeStyle = s.squintGlowColor;
            ctx.lineWidth = 4.4;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-12.5 * eScale, 0.2);
            ctx.quadraticCurveTo(0, 2.2 * eScale, 12.5 * eScale, 1.8);
            ctx.stroke();
          }
          ctx.strokeStyle = s.squintColor;
          ctx.lineWidth = 2.8;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-13.5 * eScale, -0.5);
          ctx.quadraticCurveTo(0, 1.4 * eScale, 13.5 * eScale, 1.2);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        const closednessEff = this.dizzyAmount > 0.05 ? 0 : closedness;
        const openRy = Math.max(1.2, ry * (1 - closednessEff));
        const curiousTilt = (idx === 0 ? -0.1 : 0.1) * (0.25 + this.typingHunch * 0.75) * (1 - scruff * 0.8);
        ctx.rotate(curiousTilt - side * contour.eyeTilt);
        const restSquint = this.dizzyAmount > 0.2 ? 0 : contour.eyeSquint;
        const lidEff = this.dizzyAmount > 0.2 ? 0 : Math.max(cross, this.tailGlanceAmount * 0.45, this.treatImpatientAmt * 0.62);
        const hasLid = lidEff > 0.04 || restSquint > 0.02;
        const restDrop = -openRy + openRy * 1.12 * restSquint;
        const innerDrop = Math.max(restDrop, -openRy + openRy * 0.9 * lidEff);
        const outerDrop = Math.max(restDrop, -openRy + openRy * 0.56 * lidEff);
        const leftDrop = idx === 0 ? outerDrop : innerDrop;
        const rightDrop = idx === 0 ? innerDrop : outerDrop;
        ctx.save();
        if (hasLid) {
          ctx.beginPath();
          ctx.moveTo(-rx - 4, leftDrop);
          ctx.lineTo(rx + 4, rightDrop);
          ctx.lineTo(rx + 4, openRy + 4);
          ctx.lineTo(-rx - 4, openRy + 4);
          ctx.closePath();
          ctx.clip();
        }
        const eyeTopCol = idx === 1 ? s.rightEyeColorTop : s.eyeColorTop;
        const eyeBotCol = idx === 1 ? s.rightEyeColorBottom : s.eyeColorBottom;
        const irisGrad = ctx.createLinearGradient(0, -openRy, 0, openRy);
        irisGrad.addColorStop(0, eyeTopCol);
        irisGrad.addColorStop(1, eyeBotCol);
        ctx.fillStyle = irisGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, openRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.clip();
        if (openRy > 3.2) {
          const normalAlpha = 1 - this.dizzyAmount;
          if (normalAlpha > 0.02) {
            ctx.save();
            if (normalAlpha < 0.99) ctx.globalAlpha *= normalAlpha;
            const boopShrink = 1 - this.boopCrossEye * 0.26;
            const pMul = contour.pupilScale * eScale;
            const pShape = contour.pupilShape;
            let pupilRx;
            let pupilRy;
            if (pShape === "round") {
              const rP = (7.4 + curious * 3.4 + scruff * 2.8 + this.typingEnergy * 0.6) * pMul * (1 - cross * 0.24) * boopShrink;
              pupilRx = Math.min(rx - 2.2, rP);
              pupilRy = Math.min(openRy - 1.4, rP);
            } else if (pShape === "slit") {
              pupilRx = Math.min(
                rx - 2.4,
                (2.8 + curious * 4.6 + scruff * 3.8 + this.typingEnergy * 0.4) * pMul * (1 - cross * 0.35) * boopShrink
              );
              pupilRy = Math.min(
                openRy - 1,
                (9.8 + curious * 1.4 + scruff * 1.6) * pMul * eAspect * boopShrink
              );
            } else if (pShape === "dot") {
              const rDot = (4 + curious * 1.8 + scruff * 1.6) * pMul * boopShrink;
              pupilRx = Math.min(rx - 2.4, rDot);
              pupilRy = Math.min(openRy - 1.4, rDot);
            } else {
              pupilRx = Math.min(
                rx - 2.4,
                (6.2 + curious * 4.2 + scruff * 3.4 + this.typingEnergy * 0.8) * pMul * (1 - cross * 0.34) * boopShrink
              );
              pupilRy = Math.min(
                openRy - 1.4,
                (8.8 + curious * 1.9 + scruff * 2.2) * pMul * eAspect * (1 - cross * 0.08) * boopShrink
              );
            }
            const maxTravelX = Math.max(2, rx - pupilRx - 1);
            const maxTravelY = Math.max(1.8, openRy - pupilRy - 0.6);
            const crossEyeDir = idx === 0 ? 1 : -1;
            const gazeXEff = this.eyeLookX * (1 - this.boopCrossEye) + crossEyeDir * 1 * this.boopCrossEye;
            const gazeYEff = this.eyeLookY * (1 - this.boopCrossEye) + 0.48 * this.boopCrossEye;
            const px = Math.max(-maxTravelX, Math.min(maxTravelX, gazeXEff * maxTravelX));
            const py = Math.max(-maxTravelY, Math.min(maxTravelY, gazeYEff * maxTravelY));
            ctx.fillStyle = s.pupilColor;
            ctx.beginPath();
            if (pShape === "slit") {
              ctx.moveTo(px, py - pupilRy);
              ctx.quadraticCurveTo(px + pupilRx * 1.35, py, px, py + pupilRy);
              ctx.quadraticCurveTo(px - pupilRx * 1.35, py, px, py - pupilRy);
              ctx.closePath();
            } else {
              ctx.ellipse(px, py, pupilRx, pupilRy, 0, 0, Math.PI * 2);
            }
            ctx.fill();
            if (pShape === "star") {
              const sr = Math.max(2.6, Math.min(pupilRx, pupilRy) * 0.82);
              ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
              ctx.beginPath();
              for (let k = 0; k < 8; k++) {
                const ang = k / 8 * Math.PI * 2 - Math.PI / 2;
                const rad = k % 2 === 0 ? sr : sr * 0.32;
                const sx = px + Math.cos(ang) * rad;
                const sy = py + Math.sin(ang) * rad;
                if (k === 0) ctx.moveTo(sx, sy);
                else ctx.lineTo(sx, sy);
              }
              ctx.closePath();
              ctx.fill();
            }
            const sparkleBoost = Math.max(curious, scruff * 0.75, this.boopCrossEye * 0.65);
            if (s.eyeCatchlight || sparkleBoost > 0.25) {
              const ca = s.eyeCatchlight ? 0.94 : Math.min(0.92, sparkleBoost * 0.95);
              ctx.fillStyle = `rgba(255, 255, 255, ${ca.toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(
                px - (3.6 + sparkleBoost * 0.8) * eScale,
                py - (4 + sparkleBoost * 0.5) * eScale,
                (2.5 + sparkleBoost * 0.7) * Math.max(0.7, eScale),
                0,
                Math.PI * 2
              );
              ctx.fill();
              ctx.fillStyle = `rgba(255, 255, 255, ${(ca * 0.76).toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(px + 3.2 * eScale, py + 3.2 * eScale, (1.2 + sparkleBoost * 0.4) * Math.max(0.7, eScale), 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
          if (this.dizzyAmount > 0.02) {
            this.drawDizzySpiralEye(ctx, rx, openRy, side, s.pupilColor, this.dizzyAmount);
          }
        }
        ctx.restore();
        if (s.eyeRimColor && openRy > 2.2) {
          ctx.strokeStyle = s.eyeRimColor;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, openRy, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
        if (hasLid && openRy > 2.2) {
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(0, 0, rx + 0.9, openRy + 0.9, 0, 0, Math.PI * 2);
          ctx.clip();
          ctx.strokeStyle = s.eyeRimColor || s.outlineColor || "#262426";
          ctx.lineWidth = 1.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-rx - 2, leftDrop);
          ctx.lineTo(rx + 2, rightDrop);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
        if (contour.eyebrowStyle !== "none") {
          ctx.save();
          const browY = eyeY - ry - 5.5;
          ctx.translate(eyeXs[idx], browY);
          ctx.fillStyle = s.eyebrowColor;
          ctx.strokeStyle = s.eyebrowColor;
          ctx.lineCap = "round";
          if (contour.eyebrowStyle === "thick") {
            ctx.beginPath();
            ctx.ellipse(side * -1.5, 0, 5.4 * eScale, 3.3 * eScale, side * -0.18, 0, Math.PI * 2);
            ctx.fill();
          } else if (contour.eyebrowStyle === "angry") {
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(side * -9.5 * eScale, 2.8);
            ctx.lineTo(side * 9.5 * eScale, -3);
            ctx.stroke();
          } else if (contour.eyebrowStyle === "worried") {
            ctx.lineWidth = 2.3;
            ctx.beginPath();
            ctx.moveTo(side * -9 * eScale, -2.6);
            ctx.quadraticCurveTo(0, -1, side * 9.5 * eScale, 2.8);
            ctx.stroke();
          } else {
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(side * -9.5 * eScale, 1.2);
            ctx.quadraticCurveTo(0, -3.4, side * 9.5 * eScale, 1.4);
            ctx.stroke();
          }
          ctx.restore();
        }
      }
    }
    drawCustomPlumpArm(ctx, s, side, sx, sy, px, py, squash, withCrease, isSmear = false) {
      if (s.isDarkBase && s.bellyBibColor) {
        sx += side === "left" ? -5 : 5;
      }
      const dx = px - sx;
      const dy = py - sy;
      const len = Math.max(1, Math.hypot(dx, dy));
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;
      const wristDist = Math.max(6, len - 8);
      const wx = sx + ux * wristDist;
      const wy = sy + uy * wristDist;
      const rShoulder = s.isDarkBase && s.bellyBibColor ? 13.8 : 15.2;
      const rWrist = 10.8;
      const pawRx = 14.8 * (1 + squash * 0.14);
      const pawRy = 12 * (1 - squash * 0.12);
      const bowSide = side === "left" ? -1 : 1;
      const bowAmp = Math.min(7.5, len * 0.052);
      const midX = (sx + wx) * 0.5 + bowSide * bowAmp * Math.abs(uy);
      const midY = (sy + wy) * 0.5 + bowAmp * 0.45 * Math.abs(ux);
      ctx.save();
      const traceArmPath = () => {
        ctx.beginPath();
        ctx.moveTo(sx + nx * rShoulder, sy + ny * rShoulder);
        ctx.quadraticCurveTo(
          midX + nx * (rShoulder * 0.86),
          midY + ny * (rShoulder * 0.86),
          wx + nx * rWrist,
          wy + ny * rWrist
        );
        ctx.lineTo(wx - nx * rWrist, wy - ny * rWrist);
        ctx.quadraticCurveTo(
          midX - nx * (rShoulder * 0.86),
          midY - ny * (rShoulder * 0.86),
          sx - nx * rShoulder,
          sy - ny * rShoulder
        );
        ctx.closePath();
      };
      const calicoPatchTone = s.pattern === "calico" ? side === "left" ? s.maskColor || "#ea9446" : s.calicoPatchColor || "#3c3634" : null;
      const flankTone = calicoPatchTone ? calicoPatchTone : s.flankColor ? blendHex(s.furSecondaryColor, s.flankColor, 0.45) : s.furColor;
      const contrastingArm = s.armColor.toLowerCase() !== s.furColor.toLowerCase();
      const armGrad = ctx.createLinearGradient(sx, sy, px, py);
      if (isSmear) {
        armGrad.addColorStop(0, colorWithAlpha(s.armColor, 0));
        armGrad.addColorStop(0.45, colorWithAlpha(s.armColor, 0));
        armGrad.addColorStop(0.75, colorWithAlpha(s.armColor, 0.56));
        armGrad.addColorStop(1, colorWithAlpha(s.pawColor, 0.84));
      } else if (calicoPatchTone) {
        armGrad.addColorStop(0, colorWithAlpha(calicoPatchTone, 0));
        armGrad.addColorStop(0.09, colorWithAlpha(calicoPatchTone, 1));
        armGrad.addColorStop(0.28, colorWithAlpha(calicoPatchTone, 1));
        armGrad.addColorStop(0.46, colorWithAlpha(s.armColor, 1));
        armGrad.addColorStop(1, colorWithAlpha(s.armColor, 1));
      } else if (contrastingArm) {
        const midMocha = blendHex(flankTone, s.armColor, 0.55);
        armGrad.addColorStop(0, colorWithAlpha(flankTone, 0));
        armGrad.addColorStop(0.11, colorWithAlpha(flankTone, 1));
        armGrad.addColorStop(0.24, colorWithAlpha(flankTone, 1));
        armGrad.addColorStop(0.56, colorWithAlpha(midMocha, 1));
        armGrad.addColorStop(0.84, colorWithAlpha(s.armColor, 1));
        armGrad.addColorStop(1, colorWithAlpha(s.pawColor, 1));
      } else if (s.isDarkBase) {
        armGrad.addColorStop(0, colorWithAlpha(s.armColor, 0));
        armGrad.addColorStop(0.04, colorWithAlpha(s.armColor, 1));
        armGrad.addColorStop(1, colorWithAlpha(s.armColor, 1));
      } else {
        armGrad.addColorStop(0, colorWithAlpha(s.armColor, 0));
        armGrad.addColorStop(0.1, colorWithAlpha(s.armColor, 1));
        armGrad.addColorStop(1, colorWithAlpha(s.armColor, 1));
      }
      ctx.fillStyle = armGrad;
      traceArmPath();
      ctx.fill();
      const armPart = side === "left" ? "leftArm" : "rightArm";
      const armSpots = isSmear ? [] : s.spots.filter((sp) => sp.part === armPart);
      if (armSpots.length > 0 && len > 24) {
        const armAng = Math.atan2(dy, dx);
        ctx.save();
        traceArmPath();
        ctx.clip();
        for (const sp of armSpots) {
          const frac = Math.max(0.1, Math.min(0.9, sp.x));
          ctx.fillStyle = colorWithAlpha(sp.color, sp.opacity ?? 0.85);
          ctx.beginPath();
          ctx.ellipse(
            sx + ux * (len * frac) + nx * sp.y,
            sy + uy * (len * frac) + ny * sp.y,
            Math.max(2, sp.rx),
            Math.max(2, sp.ry),
            armAng + (sp.rotation || 0),
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.save();
      if (!isSmear && !s.isDarkBase && !this.chromaKeyBg) {
        ctx.shadowColor = "rgba(36, 32, 30, 0.22)";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 1.5;
      }
      ctx.fillStyle = s.pawColor;
      ctx.beginPath();
      ctx.ellipse(px, py, pawRx, pawRy, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      const edgeColor = s.pawOutlineColor || s.outlineColor;
      if (!isSmear && edgeColor) {
        ctx.lineWidth = 1.65;
        ctx.lineCap = "round";
        const startFrac = withCrease ? 0.22 : 0.16;
        for (const sgn of [-1, 1]) {
          const p0x = sx + nx * sgn * rShoulder;
          const p0y = sy + ny * sgn * rShoulder;
          const p1x = midX + nx * sgn * (rShoulder * 0.86);
          const p1y = midY + ny * sgn * (rShoulder * 0.86);
          const p2x = wx + nx * sgn * rWrist;
          const p2y = wy + ny * sgn * rWrist;
          const q0x = p0x + (p1x - p0x) * startFrac;
          const q0y = p0y + (p1y - p0y) * startFrac;
          const q1x = p1x + (p2x - p1x) * startFrac;
          const q1y = p1y + (p2y - p1y) * startFrac;
          const esx = q0x + (q1x - q0x) * startFrac;
          const esy = q0y + (q1y - q0y) * startFrac;
          const edgeGrad = ctx.createLinearGradient(esx, esy, p2x, p2y);
          edgeGrad.addColorStop(0, colorWithAlpha(edgeColor, 0));
          edgeGrad.addColorStop(0.28, colorWithAlpha(edgeColor, 0.74));
          edgeGrad.addColorStop(1, colorWithAlpha(edgeColor, 0.9));
          ctx.strokeStyle = edgeGrad;
          ctx.beginPath();
          ctx.moveTo(esx, esy);
          ctx.quadraticCurveTo(q1x, q1y, p2x, p2y);
          ctx.stroke();
        }
        const pawAng = Math.atan2(dy, dx);
        ctx.strokeStyle = colorWithAlpha(edgeColor, 0.92);
        ctx.beginPath();
        ctx.ellipse(px, py, pawRx, pawRy, 0, pawAng - Math.PI * 0.62, pawAng + Math.PI * 0.62);
        ctx.stroke();
      } else if (!isSmear && s.armCreaseColor && withCrease && len > 28) {
        for (const sgn of [-1, 1]) {
          const csx = sx + ux * (len * 0.2) + nx * sgn * (rShoulder * 0.86);
          const csy = sy + uy * (len * 0.2) + ny * sgn * (rShoulder * 0.86);
          const cex = sx + ux * (len * 0.78) + nx * sgn * (rWrist * 1.02);
          const cey = sy + uy * (len * 0.78) + ny * sgn * (rWrist * 1.02);
          const creaseGrad = ctx.createLinearGradient(csx, csy, cex, cey);
          creaseGrad.addColorStop(0, colorWithAlpha(s.armCreaseColor, 0));
          creaseGrad.addColorStop(0.26, colorWithAlpha(s.armCreaseColor, 0.85));
          creaseGrad.addColorStop(0.84, colorWithAlpha(s.armCreaseColor, 0.72));
          creaseGrad.addColorStop(1, colorWithAlpha(s.armCreaseColor, 0));
          ctx.strokeStyle = creaseGrad;
          ctx.lineWidth = 1.3;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(csx, csy);
          ctx.lineTo(cex, cey);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    drawCustomBentArm(ctx, s, paw, breath, alpha) {
      const sh = this.getLiveShoulder(paw, breath);
      const cp = this.getLiveCurledPawPos(paw, breath);
      const sign = paw.side === "left" ? -1 : 1;
      const elbowX = sh.x + sign * 8;
      const elbowY = cp.y + 8;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const calicoPatchTone = s.pattern === "calico" ? paw.side === "left" ? s.maskColor || "#ea9446" : s.calicoPatchColor || "#3c3634" : null;
      const flankTone = calicoPatchTone ? calicoPatchTone : s.flankColor ? blendHex(s.furSecondaryColor, s.flankColor, 0.45) : s.furColor;
      const contrastingArm = s.armColor.toLowerCase() !== s.furColor.toLowerCase();
      const bentGrad = ctx.createLinearGradient(sh.x, sh.y, cp.x, cp.y);
      if (calicoPatchTone) {
        bentGrad.addColorStop(0, colorWithAlpha(calicoPatchTone, 0));
        bentGrad.addColorStop(0.16, colorWithAlpha(calicoPatchTone, 1));
        bentGrad.addColorStop(0.45, colorWithAlpha(s.armColor, 1));
        bentGrad.addColorStop(1, colorWithAlpha(s.armColor, 1));
      } else if (contrastingArm) {
        const midMocha = blendHex(flankTone, s.armColor, 0.55);
        bentGrad.addColorStop(0, colorWithAlpha(flankTone, 0));
        bentGrad.addColorStop(0.18, colorWithAlpha(flankTone, 1));
        bentGrad.addColorStop(0.56, colorWithAlpha(midMocha, 1));
        bentGrad.addColorStop(0.86, colorWithAlpha(s.armColor, 1));
        bentGrad.addColorStop(1, colorWithAlpha(s.pawColor, 1));
      } else {
        bentGrad.addColorStop(0, colorWithAlpha(s.armColor, 0));
        bentGrad.addColorStop(0.16, colorWithAlpha(s.armColor, 1));
        bentGrad.addColorStop(1, colorWithAlpha(s.armColor, 1));
      }
      ctx.strokeStyle = bentGrad;
      ctx.lineWidth = 21;
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.quadraticCurveTo(elbowX, elbowY, cp.x, cp.y);
      ctx.stroke();
      const armPart = paw.side === "left" ? "leftArm" : "rightArm";
      for (const sp of s.spots) {
        if (sp.part !== armPart) continue;
        ctx.save();
        ctx.fillStyle = colorWithAlpha(sp.color, sp.opacity ?? 0.82);
        ctx.beginPath();
        ctx.ellipse((elbowX + cp.x) * 0.5, (elbowY + cp.y) * 0.5, Math.min(8, sp.rx), Math.min(6, sp.ry), -0.3 * sign, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = s.pawColor;
      ctx.beginPath();
      ctx.ellipse(cp.x, cp.y, 12.8, 11.2, sign * 0.2, 0, Math.PI * 2);
      ctx.fill();
      const outlineCol = s.pawOutlineColor || s.legLineColor;
      const outlineGrad = ctx.createLinearGradient(elbowX, elbowY - 12, cp.x, cp.y + 12);
      outlineGrad.addColorStop(0, colorWithAlpha(outlineCol, 0));
      outlineGrad.addColorStop(0.28, colorWithAlpha(outlineCol, 0.68));
      outlineGrad.addColorStop(0.86, colorWithAlpha(outlineCol, 0.78));
      outlineGrad.addColorStop(1, colorWithAlpha(outlineCol, 0.35));
      ctx.strokeStyle = outlineGrad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(elbowX + sign * 8, elbowY - 16);
      ctx.quadraticCurveTo(elbowX + sign * 4, elbowY + 12, cp.x + sign * 2, cp.y + 10);
      ctx.quadraticCurveTo(cp.x - sign * 11, cp.y + 8, cp.x - sign * 12, cp.y - 4);
      ctx.stroke();
      ctx.restore();
    }
    drawCustomIdleLegDetails(ctx, s, paw, topSp, midSp, botSp, sign, outerTopX, outerBotX, innerTopX, innerBotX) {
      const armPart = paw.side === "left" ? "leftArm" : "rightArm";
      for (const sp of s.spots) {
        if (sp.part !== armPart) continue;
        ctx.save();
        ctx.globalAlpha = sp.opacity ?? 0.82;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.ellipse(midSp.x + sign * 21, midSp.y + (sp.x - 0.5) * 28, Math.max(3, sp.rx * 0.8), Math.max(3, sp.ry * 1.1), 0.2 * sign, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (s.pawColor !== s.furColor) {
        ctx.save();
        ctx.fillStyle = s.pawColor;
        ctx.beginPath();
        ctx.ellipse(botSp.x + sign * 22, botSp.y - 4, 13.5, 9.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.strokeStyle = s.legLineColor;
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(outerTopX, topSp.y);
      ctx.quadraticCurveTo(midSp.x + sign * 41, midSp.y, outerBotX, botSp.y - 1);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(innerTopX, topSp.y + 10);
      ctx.lineTo(innerBotX, botSp.y - 1);
      ctx.stroke();
    }
    roundRect(ctx, x, y, w, h, r) {
      const rad = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.arcTo(x + w, y, x + w, y + h, rad);
      ctx.arcTo(x + w, y + h, x, y + h, rad);
      ctx.arcTo(x, y + h, x, y, rad);
      ctx.arcTo(x, y, x + w, y, rad);
      ctx.closePath();
    }
    trapezoidPath(ctx, topHalfW, botHalfW, topY, botY, r) {
      ctx.beginPath();
      ctx.moveTo(-topHalfW + r, topY);
      ctx.lineTo(topHalfW - r, topY);
      ctx.quadraticCurveTo(topHalfW, topY, topHalfW + 1, topY + r);
      ctx.lineTo(botHalfW, botY - r);
      ctx.quadraticCurveTo(botHalfW, botY, botHalfW - r, botY);
      ctx.lineTo(-botHalfW + r, botY);
      ctx.quadraticCurveTo(-botHalfW, botY, -botHalfW, botY - r);
      ctx.lineTo(-topHalfW - 1, topY + r);
      ctx.quadraticCurveTo(-topHalfW, topY, -topHalfW + r, topY);
      ctx.closePath();
    }
  };

  // src/renderer/kurocat/handoverLite/cast.ts
  var castIds = ["black", "siamese", "ragdoll", "orange-tabby", "calico", "tuxedo"];
  var castContact = 0.72;
  var castDuration = 5;
  function isCastSkin(skin) {
    return skin?.builtin === true && castIds.some((id) => id === skin.id);
  }

  // src/renderer/kurocat/handoverLite/scene.ts
  init_actors();

  // src/renderer/kurocat/handoverLite/seated.ts
  init_canvasPool();
  async function prepareSeat(id, image, layout, slot = 0) {
    const [coat, coverage, paws, { regions, patches }] = await Promise.all([
      image("seats/" + id + ".webp"),
      image("seats/coverage.webp"),
      image("seats/tucked.webp"),
      layout
    ]);
    const [sx, sy, w, h, x, y] = regions[0];
    const bodyRole = slot === 0 ? "seat-body-0" : "seat-body-1";
    const restRole = slot === 0 ? "seat-rest-0" : "seat-rest-1";
    const { canvas: body, ctx } = acquirePooledCanvas(bodyRole, x + w, y + h, false);
    ctx.drawImage(coverage, sx, sy, w, h, x, y, w, h);
    for (const [px, py, pw, ph, left, top] of patches[id]) {
      if (left < sx || left >= sx + w || top < sy || top >= sy + h) continue;
      const dx = x + left - sx, dy = y + top - sy;
      ctx.clearRect(dx, dy, pw, ph);
      ctx.drawImage(coverage, px, py, pw, ph, dx, dy, pw, ph);
    }
    ctx.globalCompositeOperation = "source-in";
    ctx.drawImage(coat, sx, sy, w, h, x, y, w, h);
    ctx.globalCompositeOperation = "source-over";
    const { canvas: rest, ctx: seated } = acquirePooledCanvas(restRole, body.width, body.height, false);
    seated.drawImage(body, 0, 0);
    const width = paws.width / castIds.length;
    const sourceX = castIds.indexOf(id) * width;
    seated.drawImage(paws, sourceX, 0, width, paws.height, 422, 529, width, paws.height);
    function drawLiftingPaw(ctx2, progress) {
      const lift = progress * progress * (3 - 2 * progress);
      const w2 = width * (1 - 0.43 * lift), h2 = paws.height * (1 - lift);
      ctx2.drawImage(
        paws,
        sourceX,
        0,
        width,
        paws.height,
        422 + (width - w2) / 2 + 7 * lift,
        529 + paws.height - h2 - 11 * lift,
        w2,
        h2
      );
    }
    return { body, rest, slot, drawLiftingPaw };
  }

  // src/renderer/kurocat/handoverLite/art/accessories/layout.json
  var layout_default = { angles: [-45, -42, -36, -30, -24, -18, -12, -6, 0, 6, 12, 18, 24, 30, 36, 42, 45], cols: 5, parts: { headset: { x: 320, y: 80, w: 364, h: 228, sw: 302, sh: 189, top: 0 }, back: { x: 392, y: 81, w: 220, h: 81, sw: 183, sh: 67, top: 756 }, band: { x: 374, y: 250, w: 257, h: 69, sw: 213, sh: 57, top: 1024 }, bell: { x: 405, y: 292, w: 194, h: 54, sw: 161, sh: 45, top: 1081 } } };

  // src/renderer/kurocat/handoverLite/accessories.ts
  var collarColors = { red: "#d9483b", blue: "#3d7cc9", pink: "#e57b98", green: "#4fa368" };
  async function prepareAccessories(load) {
    const atlas = await load("accessories/gear.webp");
    const { angles, cols, parts } = layout_default;
    const collarFirst = angles.indexOf(-12);
    const collarRows = Math.ceil((angles.indexOf(12) - collarFirst + 1) / cols);
    const bands = /* @__PURE__ */ new Map();
    function tintedBand(color) {
      let band = bands.get(color);
      if (!band) {
        const p = parts.band;
        band = document.createElement("canvas");
        band.width = cols * p.sw;
        band.height = collarRows * p.sh;
        const g = band.getContext("2d");
        g.drawImage(atlas, 0, p.top, band.width, band.height, 0, 0, band.width, band.height);
        g.globalCompositeOperation = "source-in";
        g.fillStyle = collarColors[color];
        g.fillRect(0, 0, band.width, band.height);
        bands.set(color, band);
      }
      return band;
    }
    const draw = (ctx, head, settings, behind = false) => {
      function view(yaw) {
        return angles.indexOf(angles.reduce((nearest, candidate) => Math.abs(candidate - yaw) < Math.abs(nearest - yaw) ? candidate : nearest));
      }
      const i = view(head.yaw);
      const scale = head.width / 281.47;
      function paint(part, source, top, offsetX = 0, offsetY = 0, horizontal = 1, vertical = 1, frame = i) {
        const p = parts[part];
        ctx.drawImage(
          source,
          frame % cols * p.sw,
          top + Math.floor(frame / cols) * p.sh,
          p.sw,
          p.sh,
          head.x + ((p.x - 504.54) * horizontal + offsetX) * scale,
          head.y + (p.y - 190.37 + offsetY) * scale,
          p.w * horizontal * scale,
          p.h * vertical * scale
        );
      }
      if (behind) {
        if (settings.headphones) paint("back", atlas, parts.back.top);
        return;
      }
      if (settings.collar !== "none") {
        const signedTurn = Math.max(-1, Math.min(1, head.yaw / 45));
        const turn = Math.abs(signedTurn);
        const bandView = view(12 * signedTurn);
        const stripFrame = bandView - collarFirst;
        const width = 1 - 0.32 * turn;
        const inset = 40 * signedTurn;
        const height = 1 - 0.3 * turn;
        const lower = 43 * turn;
        const bandY = lower + (parts.band.y - 295) * (height - 1);
        const bellY = lower + (308 - 295) * (height - 1);
        const bellLateral = -120 * Math.sin(angles[bandView] * Math.PI / 180);
        paint("band", tintedBand(settings.collar), 0, inset, bandY, width, height, stripFrame);
        paint("bell", atlas, parts.bell.top, inset + bellLateral * (width - 1), bellY, 1, 1, stripFrame);
      }
      if (settings.headphones) paint("headset", atlas, parts.headset.top);
    };
    draw.dispose = () => {
      for (const band of bands.values()) {
        band.width = 1;
        band.height = 1;
      }
      bands.clear();
    };
    return draw;
  }

  // src/renderer/kurocat/handoverLite/imageLoader.ts
  function inferImageMime(name) {
    const lower = name.toLowerCase();
    if (lower.endsWith(".webp")) return "image/webp";
    if (lower.endsWith(".png")) return "image/png";
    if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
    return "";
  }
  function revokeObjectUrlSafe(objectUrl) {
    if (!objectUrl) return;
    if (typeof URL === "undefined" || typeof URL.revokeObjectURL !== "function") return;
    try {
      URL.revokeObjectURL(objectUrl);
    } catch {
    }
  }
  function loadImageElement(src, crossOrigin) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      if (crossOrigin) {
        image.crossOrigin = crossOrigin;
      }
      let settled = false;
      const cleanup = () => {
        image.onload = null;
        image.onerror = null;
      };
      const finishLoaded = () => {
        if (settled) return;
        settled = true;
        cleanup();
        if (image.naturalWidth === 0 || image.naturalHeight === 0) {
          reject(new Error("Decoded handover image has zero dimensions: " + src));
          return;
        }
        if (typeof image.decode === "function") {
          image.decode().then(
            () => resolve({ image, decoded: true }),
            () => resolve({ image, decoded: false })
          );
        } else {
          resolve({ image, decoded: false });
        }
      };
      image.onload = finishLoaded;
      image.onerror = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error("Failed to load handover image: " + src));
      };
      image.src = src;
      if (image.complete && image.naturalWidth > 0 && !settled) {
        finishLoaded();
      }
    });
  }
  async function loadDirectFallback(assetUrl) {
    try {
      const { image } = await loadImageElement(assetUrl, "anonymous");
      return image;
    } catch {
      const { image } = await loadImageElement(assetUrl);
      return image;
    }
  }
  function prefersDirectHttpImageLoad() {
    if (typeof window === "undefined" || !window.location) return false;
    const proto = window.location.protocol;
    if (proto !== "http:" && proto !== "https:") return false;
    const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";
    const isChromium = /Chrome|Chromium|Edg\//i.test(ua);
    return isChromium;
  }
  async function loadHandoverImage(name, assetUrl, onRetainObjectUrl) {
    if (prefersDirectHttpImageLoad()) {
      try {
        const { image } = await loadImageElement(assetUrl, "anonymous");
        return image;
      } catch {
      }
    }
    if (typeof fetch === "function" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
      let objectUrl = null;
      try {
        const response = await fetch(assetUrl);
        if (!response.ok) {
          throw new Error("HTTP " + response.status + " fetching handover image " + name);
        }
        const inferredMime = inferImageMime(name);
        let blob = typeof response.blob === "function" ? await response.blob() : new Blob([await response.arrayBuffer()], { type: inferredMime });
        if (inferredMime && (!blob.type || blob.type === "application/octet-stream") && typeof blob.slice === "function") {
          blob = blob.slice(0, blob.size, inferredMime);
        }
        objectUrl = URL.createObjectURL(blob);
        const { image, decoded } = await loadImageElement(objectUrl);
        const createdUrl = objectUrl;
        objectUrl = null;
        if (decoded || !onRetainObjectUrl) {
          revokeObjectUrlSafe(createdUrl);
        } else {
          onRetainObjectUrl(createdUrl);
        }
        return image;
      } catch (fetchErr) {
        revokeObjectUrlSafe(objectUrl);
        objectUrl = null;
        try {
          return await loadDirectFallback(assetUrl);
        } catch (directErr) {
          throw directErr instanceof Error ? directErr : fetchErr;
        }
      }
    }
    return loadDirectFallback(assetUrl);
  }

  // src/renderer/kurocat/handoverLite/scene.ts
  init_canvasPool();
  var HandoverCancelledError = class extends Error {
    constructor() {
      super("Handover preparation cancelled");
      this.name = "HandoverCancelledError";
    }
  };
  function url(name) {
    return `stage-asset://handover/${name}`;
  }
  var WARM_IDLE_TTL_MS = 6e3;
  var MAX_WARM_RESIDENTS = 1;
  var MAX_WARM_GUESTS = 1;
  var MAX_WARM_SEATS = 2;
  var warmImages = /* @__PURE__ */ new Map();
  var warmImageObjectUrls = /* @__PURE__ */ new Map();
  var warmData = /* @__PURE__ */ new Map();
  var warmSeats = /* @__PURE__ */ new Map();
  var warmSeatSlots = /* @__PURE__ */ new Map();
  var warmResidents = /* @__PURE__ */ new Map();
  var warmGuests = /* @__PURE__ */ new Map();
  var pinnedSeats = /* @__PURE__ */ new Map();
  var pinnedResidents = /* @__PURE__ */ new Map();
  var pinnedGuests = /* @__PURE__ */ new Map();
  var warmGear;
  var warmGearReady;
  var activeScenes = 0;
  var flushTimer = null;
  var postFlushTrimTimer = null;
  var onWarmCacheFlushed = null;
  var onActorLayerFlush = null;
  var onPrepareTrim = null;
  var lastPrepareTrimAt = 0;
  var prepareTrimTimer = null;
  var prepareChain = Promise.resolve();
  function schedulePostPrepareTrim() {
    if (!onPrepareTrim) return;
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    if (now - lastPrepareTrimAt < 2e3 || prepareTrimTimer !== null) return;
    prepareTrimTimer = setTimeout(() => {
      prepareTrimTimer = null;
      lastPrepareTrimAt = typeof performance !== "undefined" ? performance.now() : Date.now();
      onPrepareTrim?.();
    }, 600);
  }
  function pinKey(map, key) {
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  function unpinKey(map, key) {
    const next = (map.get(key) ?? 0) - 1;
    if (next <= 0) map.delete(key);
    else map.set(key, next);
  }
  function disposeSeatPromise(sp) {
    void sp.then((s) => {
      if (!isPooledCanvas(s.body)) s.body.width = s.body.height = 1;
      if (!isPooledCanvas(s.rest)) s.rest.width = s.rest.height = 1;
    }).catch(() => {
    });
  }
  function disposeActorPromise(ap) {
    void ap.then((fn) => {
      fn.dispose?.();
    }).catch(() => {
    });
  }
  function releaseSharedImageKey(name) {
    const p = warmImages.get(name);
    if (p) {
      warmImages.delete(name);
      void p.then((img) => {
        img.src = "";
      }).catch(() => {
      });
    }
    const objUrl = warmImageObjectUrls.get(name);
    if (objUrl) {
      warmImageObjectUrls.delete(name);
      revokeObjectUrlSafe(objUrl);
    }
  }
  function isTransientSourceImage(name) {
    if (name === "seats/coverage.webp") return true;
    if (name.startsWith("seats/") && name !== "seats/tucked.webp") return true;
    if (name === "cast-resident/coverage.webp") return true;
    if (name.startsWith("cast-resident/") && name !== "cast-resident/ragdoll.webp" && name !== "cast-resident/ruff.webp") {
      return true;
    }
    if (name === "cast-guest/head-coverage.webp") return true;
    if (name.startsWith("cast-guest/") && (name.endsWith("/coat.webp") || name.endsWith("/coat-keys.webp") || name.endsWith("/face.webp"))) {
      return true;
    }
    return false;
  }
  function createScopedArtLoader() {
    const transientEntries = [];
    const load = (name) => {
      if (!isTransientSourceImage(name)) {
        return loadSharedImage(name);
      }
      const entry = {
        promise: Promise.resolve(null)
      };
      entry.promise = loadHandoverImage(name, url(name), (objectUrl) => {
        entry.objectUrl = objectUrl;
      });
      transientEntries.push(entry);
      return entry.promise;
    };
    const release = () => {
      for (const entry of transientEntries) {
        void entry.promise.then((img) => {
          img.src = "";
        }).catch(() => {
        });
        if (entry.objectUrl) {
          revokeObjectUrlSafe(entry.objectUrl);
          entry.objectUrl = void 0;
        }
      }
      transientEntries.length = 0;
    };
    return { load, release };
  }
  function cancelWarmFlush() {
    if (flushTimer !== null) {
      clearTimeout(flushTimer);
      flushTimer = null;
    }
    if (postFlushTrimTimer !== null) {
      clearTimeout(postFlushTrimTimer);
      postFlushTrimTimer = null;
    }
  }
  function flushHandoverWarmCache() {
    cancelWarmFlush();
    for (const ap of warmResidents.values()) disposeActorPromise(ap);
    warmResidents.clear();
    for (const ap of warmGuests.values()) disposeActorPromise(ap);
    warmGuests.clear();
    for (const sp of warmSeats.values()) disposeSeatPromise(sp);
    warmSeats.clear();
    warmSeatSlots.clear();
    warmGear?.dispose?.();
    warmGear = void 0;
    warmGearReady = void 0;
    for (const key of Array.from(warmImages.keys())) {
      releaseSharedImageKey(key);
    }
    warmData.clear();
    releaseCanvasPool();
    onActorLayerFlush?.();
  }
  function scheduleWarmFlush() {
    cancelWarmFlush();
    if (activeScenes > 0) return;
    flushTimer = setTimeout(() => {
      flushTimer = null;
      if (activeScenes === 0) {
        flushHandoverWarmCache();
        if (onWarmCacheFlushed) {
          postFlushTrimTimer = setTimeout(() => {
            postFlushTrimTimer = null;
            if (activeScenes === 0) {
              onWarmCacheFlushed?.();
            }
          }, 500);
        }
      }
    }, WARM_IDLE_TTL_MS);
  }
  function evictUnpinnedExcept(map, pinned, keep, max, onEvict) {
    for (const key of Array.from(map.keys())) {
      if (map.size <= max) break;
      if (keep.has(key) || (pinned.get(key) ?? 0) > 0) continue;
      const val = map.get(key);
      map.delete(key);
      if (val !== void 0) onEvict?.(val, key);
    }
  }
  function touchLru(map, key, val) {
    map.delete(key);
    map.set(key, val);
  }
  function loadSharedImage(name) {
    let ready = warmImages.get(name);
    if (!ready) {
      const assetUrl = url(name);
      const task = loadHandoverImage(name, assetUrl, (objectUrl) => {
        if (warmImages.get(name) === task) {
          const prev = warmImageObjectUrls.get(name);
          if (prev && prev !== objectUrl) revokeObjectUrlSafe(prev);
          warmImageObjectUrls.set(name, objectUrl);
        } else {
          revokeObjectUrlSafe(objectUrl);
        }
      }).catch((err) => {
        if (warmImages.get(name) === task) {
          warmImages.delete(name);
          const retained = warmImageObjectUrls.get(name);
          if (retained) {
            warmImageObjectUrls.delete(name);
            revokeObjectUrlSafe(retained);
          }
        }
        throw err;
      });
      ready = task;
      warmImages.set(name, ready);
    }
    return ready;
  }
  function pruneUnusedSharedImages(from, to, keepGear) {
    const keep = /* @__PURE__ */ new Set(["seats/tucked.webp"]);
    if (from === "siamese") {
      keep.add("resident-part/motion.webp");
    } else {
      if (from === "ragdoll") keep.add("cast-resident/ragdoll.webp");
      if (from !== "black") keep.add("cast-resident/ruff.webp");
    }
    if (to === "black") {
      keep.add("guest-part/lighting.webp");
      keep.add("guest-part/face.webp");
      keep.add("guest-part/neck.webp");
      keep.add("guest-part/lids.webp");
    } else {
      keep.add("cast-guest/neck.webp");
      keep.add(`cast-guest/${to}/eyes.webp`);
    }
    if (keepGear || warmGear) {
      keep.add("accessories/gear.webp");
    }
    for (const key of Array.from(warmImages.keys())) {
      if (!keep.has(key)) {
        releaseSharedImageKey(key);
      }
    }
  }
  function loadSharedData(name) {
    let ready = warmData.get(name);
    if (!ready) {
      ready = fetch(url(name)).then((response) => {
        if (!response.ok) throw new Error("Unavailable handover data " + name);
        return response.json();
      }).catch((err) => {
        if (warmData.get(name) === ready) warmData.delete(name);
        throw err;
      });
      warmData.set(name, ready);
    }
    return ready;
  }
  function allocateSeatSlot() {
    let slot0Used = false;
    for (const s of warmSeatSlots.values()) {
      if (s === 0) slot0Used = true;
    }
    return slot0Used ? 1 : 0;
  }
  function getSharedSeat(id, keepIds) {
    let ready = warmSeats.get(id);
    if (ready) {
      touchLru(warmSeats, id, ready);
      return ready;
    }
    evictUnpinnedExcept(warmSeats, pinnedSeats, keepIds, MAX_WARM_SEATS - 1, (sp, evictedId) => {
      warmSeatSlots.delete(evictedId);
      disposeSeatPromise(sp);
    });
    const slot = allocateSeatSlot();
    warmSeatSlots.set(id, slot);
    ready = (async () => {
      const art = createScopedArtLoader();
      try {
        return await prepareSeat(id, art.load, loadSharedData("seats/layout.json"), slot);
      } finally {
        art.release();
      }
    })().catch((err) => {
      if (warmSeats.get(id) === ready) {
        warmSeats.delete(id);
        warmSeatSlots.delete(id);
      }
      throw err;
    });
    warmSeats.set(id, ready);
    return ready;
  }
  function getSharedResident(id, seat, isCancelled) {
    let ready = warmResidents.get(id);
    if (ready) {
      touchLru(warmResidents, id, ready);
      return ready;
    }
    evictUnpinnedExcept(warmResidents, pinnedResidents, /* @__PURE__ */ new Set([id]), 0, (ap) => {
      disposeActorPromise(ap);
    });
    ready = (async () => {
      if (isCancelled?.()) throw new HandoverCancelledError();
      if (id === "siamese") {
        const actors = installActors(
          (path) => path === "base/siamese.webp" ? Promise.resolve(seat.rest) : loadSharedImage(path),
          loadSharedData
        );
        await actors.prepareResident();
        if (isCancelled?.()) {
          actors.dispose?.();
          throw new HandoverCancelledError();
        }
        const draw = actors.drawResident;
        draw.dispose = () => actors.dispose?.();
        return draw;
      }
      const art = createScopedArtLoader();
      try {
        const { prepareCastResident: prepareCastResident2 } = await Promise.resolve().then(() => (init_castResident(), castResident_exports));
        if (isCancelled?.()) throw new HandoverCancelledError();
        const draw = await prepareCastResident2(id, art.load, loadSharedData, seat.rest, isCancelled);
        if (!draw || isCancelled?.()) throw new HandoverCancelledError();
        return draw;
      } finally {
        art.release();
      }
    })().catch((err) => {
      if (warmResidents.get(id) === ready) warmResidents.delete(id);
      throw err;
    });
    warmResidents.set(id, ready);
    return ready;
  }
  function getSharedGuest(id, seat, isCancelled) {
    let ready = warmGuests.get(id);
    if (ready) {
      touchLru(warmGuests, id, ready);
      return ready;
    }
    evictUnpinnedExcept(warmGuests, pinnedGuests, /* @__PURE__ */ new Set([id]), 0, (ap) => {
      disposeActorPromise(ap);
    });
    ready = (async () => {
      if (isCancelled?.()) throw new HandoverCancelledError();
      if (id === "black") {
        const actors = installActors(
          (path) => path === "base/black.webp" ? Promise.resolve(seat.rest) : loadSharedImage(path),
          loadSharedData
        );
        await actors.prepareGuest();
        if (isCancelled?.()) {
          actors.dispose?.();
          throw new HandoverCancelledError();
        }
        const draw = actors.drawGuest;
        draw.dispose = () => actors.dispose?.();
        return draw;
      }
      const art = createScopedArtLoader();
      let ownershipTransferred = false;
      try {
        const { prepareCastGuest: prepareCastGuest2 } = await Promise.resolve().then(() => (init_castGuest(), castGuest_exports));
        if (isCancelled?.()) throw new HandoverCancelledError();
        ownershipTransferred = true;
        const draw = await prepareCastGuest2(
          id,
          art.load,
          loadSharedData,
          seat.body,
          seat.rest,
          isCancelled,
          art.release
        );
        if (!draw || isCancelled?.()) {
          draw?.dispose?.();
          art.release();
          throw new HandoverCancelledError();
        }
        return draw;
      } catch (err) {
        if (!ownershipTransferred) art.release();
        throw err;
      }
    })().catch((err) => {
      if (warmGuests.get(id) === ready) warmGuests.delete(id);
      throw err;
    });
    warmGuests.set(id, ready);
    return ready;
  }
  function loadSharedGear() {
    return warmGearReady ??= prepareAccessories(loadSharedImage).then((paint) => {
      warmGear = paint;
    }).catch((err) => {
      warmGearReady = void 0;
      throw err;
    });
  }
  async function prepareActorScene(from, to, accessories, isCancelled) {
    cancelWarmFlush();
    const prevTurn = prepareChain;
    let releaseTurn;
    prepareChain = new Promise((resolve) => {
      releaseTurn = resolve;
    });
    await prevTurn;
    if (isCancelled?.()) {
      releaseTurn();
      scheduleWarmFlush();
      throw new HandoverCancelledError();
    }
    activeScenes++;
    pinKey(pinnedResidents, from);
    pinKey(pinnedGuests, to);
    pinKey(pinnedSeats, from);
    pinKey(pinnedSeats, to);
    let released = false;
    let drawResidentPose;
    let drawGuest;
    let opening;
    const releasePins = () => {
      unpinKey(pinnedResidents, from);
      unpinKey(pinnedGuests, to);
      unpinKey(pinnedSeats, from);
      unpinKey(pinnedSeats, to);
      if (drawResidentPose?.isComplete?.() === false && (pinnedResidents.get(from) ?? 0) === 0) {
        const cached = warmResidents.get(from);
        if (cached) {
          warmResidents.delete(from);
          disposeActorPromise(cached);
        }
      }
      if (drawGuest?.isComplete?.() === false && (pinnedGuests.get(to) ?? 0) === 0) {
        const cached = warmGuests.get(to);
        if (cached) {
          warmGuests.delete(to);
          disposeActorPromise(cached);
        }
      }
      evictUnpinnedExcept(warmResidents, pinnedResidents, /* @__PURE__ */ new Set(), MAX_WARM_RESIDENTS, (ap) => {
        disposeActorPromise(ap);
      });
      evictUnpinnedExcept(warmGuests, pinnedGuests, /* @__PURE__ */ new Set(), MAX_WARM_GUESTS, (ap) => {
        disposeActorPromise(ap);
      });
      evictUnpinnedExcept(warmSeats, pinnedSeats, /* @__PURE__ */ new Set(), MAX_WARM_SEATS, (sp, evictedId) => {
        warmSeatSlots.delete(evictedId);
        disposeSeatPromise(sp);
      });
    };
    function activeGear() {
      const gear = accessories?.();
      return gear && (gear.headphones || gear.collar !== "none") ? gear : void 0;
    }
    try {
      const keepSeats = /* @__PURE__ */ new Set([from, to]);
      const fromSeat = await getSharedSeat(from, keepSeats);
      if (isCancelled?.()) throw new HandoverCancelledError();
      const toSeat = from === to ? fromSeat : await getSharedSeat(to, keepSeats);
      if (isCancelled?.()) throw new HandoverCancelledError();
      opening = fromSeat;
      const gearNow = activeGear();
      [drawResidentPose, drawGuest] = await Promise.all([
        getSharedResident(from, fromSeat, isCancelled),
        getSharedGuest(to, toSeat, isCancelled),
        gearNow ? loadSharedGear() : void 0
      ]);
      if (isCancelled?.()) throw new HandoverCancelledError();
      pruneUnusedSharedImages(from, to, Boolean(gearNow));
      schedulePostPrepareTrim();
    } catch (err) {
      activeScenes = Math.max(0, activeScenes - 1);
      releasePins();
      scheduleWarmFlush();
      throw err;
    } finally {
      releaseTurn();
    }
    const residentDraw = drawResidentPose;
    const guestDraw = drawGuest;
    function drawResident(ctx, seconds, behind) {
      const pose = residentDraw(ctx, seconds, behind);
      const lift = (seconds - castContact) / 0.06;
      if (lift > 0 && lift < 1) opening.drawLiftingPaw(ctx, lift);
      return pose;
    }
    function paintActor(ctx, time, draw, gear) {
      ctx.save();
      const paintGear = warmGear;
      if (paintGear && gear) {
        const behind = gear.headphones ? (head2) => paintGear(ctx, head2, gear, true) : void 0;
        const head = draw(ctx, time, behind)?.head;
        if (head) paintGear(ctx, head, gear);
      } else {
        draw(ctx, time);
      }
      ctx.restore();
    }
    return {
      drawResident,
      drawGuest: guestDraw,
      paintCats(ctx, seconds) {
        const gear = activeGear();
        if (gear && !warmGearReady) void loadSharedGear().catch(() => {
        });
        paintActor(ctx, seconds, drawResident, gear);
        paintActor(ctx, seconds, guestDraw, gear);
      },
      pumpWarmup(budgetMs) {
        if (released) return;
        const start = performance.now();
        if (residentDraw.pump && residentDraw.isComplete?.() === false) {
          residentDraw.pump(Math.min(budgetMs, 3));
        }
        const remaining = budgetMs - (performance.now() - start);
        if (remaining > 0.4 && guestDraw.pump && guestDraw.isComplete?.() === false) {
          guestDraw.pump(remaining);
        }
      },
      dispose() {
        if (released) return;
        released = true;
        activeScenes = Math.max(0, activeScenes - 1);
        releasePins();
        scheduleWarmFlush();
      }
    };
  }

  // src/renderer/BongoCatWidget.tsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var ROTATE_MS = 6e3;
  var HANDOVER_STAGE_W = 1536;
  var HANDOVER_STAGE_H = 592;
  var HANDOVER_SCALE = 0.5;
  function resolveKuroCatSkin(skinId) {
    return SELECTABLE_KURO_CATS.find((s) => s.id === skinId) ?? SELECTABLE_KURO_CATS[0];
  }
  function BongoCatWidget({
    todos,
    todoIntervalMinutes,
    playerVisible,
    stageOpen,
    selectedTodoIndex,
    previewSignal,
    catSkin,
    resolvedTheme,
    onChangeCatSkin,
    onSelectTodoIndex,
    onToggleStage
  }) {
    const [cardHovered, setCardHovered] = (0, import_react.useState)(false);
    const [holoPulse, setHoloPulse] = (0, import_react.useState)(false);
    const canvasRef = (0, import_react.useRef)(null);
    const handoverCanvasRef = (0, import_react.useRef)(null);
    const engineRef = (0, import_react.useRef)(null);
    const prevSkinIdRef = (0, import_react.useRef)(resolveKuroCatSkin(catSkin).id);
    const handoverSeqRef = (0, import_react.useRef)(0);
    const pulseTimerRef = (0, import_react.useRef)(null);
    const pendingTodos = (0, import_react.useMemo)(() => todos.filter((t2) => !t2.done), [todos]);
    const pendingCount = pendingTodos.length;
    (0, import_react.useEffect)(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const engine = new KuroCatEngine(canvas, { embedded: true });
      engineRef.current = engine;
      engine.setFpsCap(60);
      engine.setEyeGazeMode("screen");
      engine.setMouseVisible(true);
      engine.setKeyboardConfig("65", "viewer", resolvedTheme === "light");
      const initialSkin = resolveKuroCatSkin(catSkin);
      prevSkinIdRef.current = initialSkin.id;
      engine.setCatAppearance(initialSkin.id, initialSkin);
      engine.resize();
      engine.start();
      const offInput = window.stageApi.onInputActivity((evt) => {
        switch (evt.type) {
          case "keyDown":
            engine.onKeyDown(evt.vk, evt.repeat);
            break;
          case "keyUp":
            engine.onKeyUp(evt.vk);
            break;
          case "mouseDown":
            engine.onMouseDown(evt.button);
            break;
          case "mouseUp":
            engine.onMouseUp(evt.button);
            break;
          case "mouse":
            engine.onGlobalMouseMove(evt.nx, evt.ny);
            break;
        }
      });
      return () => {
        offInput();
        handoverSeqRef.current += 1;
        engine.setHideCatForHandover(false);
        engine.stop();
        engine.releaseCachedResources();
        if (engineRef.current === engine) {
          engineRef.current = null;
        }
        if (pulseTimerRef.current !== null) {
          window.clearTimeout(pulseTimerRef.current);
          pulseTimerRef.current = null;
        }
      };
    }, []);
    (0, import_react.useEffect)(() => {
      const engine = engineRef.current;
      if (!engine) return;
      const nextSkin = resolveKuroCatSkin(catSkin);
      const fromId = prevSkinIdRef.current;
      const toId = nextSkin.id;
      if (fromId === toId) return;
      prevSkinIdRef.current = toId;
      const prevSkin = resolveKuroCatSkin(fromId);
      if (!isCastSkin(prevSkin) || !isCastSkin(nextSkin)) {
        engine.setHideCatForHandover(false);
        engine.setCatAppearance(nextSkin.id, nextSkin);
        return;
      }
      const seq = ++handoverSeqRef.current;
      let cancelled = false;
      let rafId = 0;
      let scene = null;
      const cleanupOverlay = () => {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        const hc = handoverCanvasRef.current;
        if (hc) {
          const ctx = hc.getContext("2d");
          if (ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, hc.width, hc.height);
          }
          hc.style.display = "none";
        }
        if (scene) {
          scene.dispose();
          scene = null;
        }
      };
      void prepareActorScene(prevSkin.id, nextSkin.id, void 0, () => cancelled || handoverSeqRef.current !== seq).then((prepared) => {
        if (cancelled || handoverSeqRef.current !== seq) {
          prepared.dispose();
          return;
        }
        scene = prepared;
        const hc = handoverCanvasRef.current;
        if (!hc) {
          engine.setHideCatForHandover(false);
          engine.setCatAppearance(nextSkin.id, nextSkin);
          cleanupOverlay();
          return;
        }
        hc.width = Math.ceil(HANDOVER_STAGE_W * HANDOVER_SCALE);
        hc.height = Math.ceil(HANDOVER_STAGE_H * HANDOVER_SCALE);
        hc.style.display = "block";
        const ctx = hc.getContext("2d");
        if (!ctx) {
          engine.setHideCatForHandover(false);
          engine.setCatAppearance(nextSkin.id, nextSkin);
          cleanupOverlay();
          return;
        }
        engine.setHideCatForHandover(true);
        const startAt = performance.now();
        const tick = (now) => {
          if (cancelled || handoverSeqRef.current !== seq || !scene) {
            cleanupOverlay();
            return;
          }
          const elapsed = (now - startAt) / 1e3;
          if (elapsed >= castDuration) {
            cleanupOverlay();
            engine.setCatAppearance(nextSkin.id, nextSkin);
            engine.setHideCatForHandover(false);
            return;
          }
          ctx.setTransform(HANDOVER_SCALE, 0, 0, HANDOVER_SCALE, 0, 0);
          ctx.clearRect(0, 0, HANDOVER_STAGE_W, HANDOVER_STAGE_H);
          scene.pumpWarmup?.(2);
          scene.paintCats(ctx, elapsed);
          rafId = window.requestAnimationFrame(tick);
        };
        rafId = window.requestAnimationFrame(tick);
      }).catch((err) => {
        console.warn("[KuroCat] Handover failed:", err);
        if (!cancelled && handoverSeqRef.current === seq) {
          cleanupOverlay();
          engine.setCatAppearance(nextSkin.id, nextSkin);
          engine.setHideCatForHandover(false);
        }
      });
      return () => {
        cancelled = true;
        cleanupOverlay();
      };
    }, [catSkin]);
    (0, import_react.useEffect)(() => {
      const engine = engineRef.current;
      if (!engine) return;
      engine.setKeyboardConfig("65", "viewer", resolvedTheme === "light");
    }, [resolvedTheme]);
    const triggerHoloFlash = () => {
      setHoloPulse(true);
      if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = window.setTimeout(() => {
        setHoloPulse(false);
        pulseTimerRef.current = null;
      }, 3200);
    };
    (0, import_react.useEffect)(() => {
      if (todoIntervalMinutes <= 0 || pendingCount === 0) return;
      const ms = todoIntervalMinutes * 6e4;
      const timer = window.setInterval(() => {
        onSelectTodoIndex((selectedTodoIndex + 1) % pendingCount);
        triggerHoloFlash();
      }, ms);
      return () => window.clearInterval(timer);
    }, [todoIntervalMinutes, pendingCount, selectedTodoIndex, onSelectTodoIndex]);
    (0, import_react.useEffect)(() => {
      if (previewSignal <= 0) return;
      triggerHoloFlash();
      if (pendingCount > 1) {
        const rot = window.setInterval(() => {
          onSelectTodoIndex((selectedTodoIndex + 1) % pendingCount);
        }, ROTATE_MS);
        const stop = window.setTimeout(() => window.clearInterval(rot), ROTATE_MS * 2);
        return () => {
          window.clearInterval(rot);
          window.clearTimeout(stop);
        };
      }
    }, [previewSignal, pendingCount, selectedTodoIndex, onSelectTodoIndex]);
    const safeIdx = pendingCount > 0 ? selectedTodoIndex % pendingCount : 0;
    const currentTodo = pendingTodos[safeIdx] ?? null;
    const activeSkin = resolveKuroCatSkin(catSkin);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "stg-cat-dock", "data-player": playerVisible ? "true" : "false", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "stg-holo-rail", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "div",
        {
          className: "stg-holo-mini-card",
          role: "button",
          tabIndex: 0,
          "data-interactive": "true",
          "data-active": stageOpen ? "true" : void 0,
          "data-hovered": cardHovered ? "true" : void 0,
          "data-pulse": holoPulse ? "true" : void 0,
          title: currentTodo ? `\u5F85\u529E (${safeIdx + 1}/${pendingCount}): ${currentTodo.text}
\u70B9\u51FB\u5C55\u5F00\u5168\u606F\u5F85\u529E\u9762\u677F` : "\u70B9\u51FB\u6DFB\u52A0\u6216\u7BA1\u7406\u5F85\u529E\u4E8B\u9879",
          onMouseEnter: () => setCardHovered(true),
          onMouseLeave: () => setCardHovered(false),
          onClick: onToggleStage,
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onToggleStage();
            }
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "stg-holo-corner-badge", children: pendingCount > 0 ? pendingCount : "0" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "stg-holo-mini-top", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "stg-holo-mini-tag", children: pendingCount > 0 ? `\u5F85\u529E ${safeIdx + 1}/${pendingCount}` : "\u5F85\u529E\u6E05\u5355" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "stg-holo-mini-dot" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "stg-holo-mini-preview", children: currentTodo ? currentTodo.text : "\u5168\u90E8\u5B8C\u6210 \xB7 \u70B9\u51FB\u7BA1\u7406\u5F85\u529E" })
          ]
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          className: "stg-cat-trigger",
          "data-interactive": "true",
          title: `KuroCat (${activeSkin.emoji ?? "\u{1F431}"} ${activeSkin.name}) \xB7 \u5DE6\u952E\u5C55\u5F00\u5F85\u529E\uFF0C\u53F3\u952E\u6362\u732B\uFF08\u542B\u4EA4\u63A5\u52A8\u753B\uFF09`,
          onPointerMove: (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            engineRef.current?.onWindowCursor(e.clientX - rect.left, e.clientY - rect.top, true);
          },
          onPointerLeave: () => {
            engineRef.current?.onWindowCursor(0, 0, false);
          },
          onClick: (e) => {
            engineRef.current?.onCatTapAtClientPoint(e.clientX, e.clientY);
            onToggleStage();
          },
          onContextMenu: (e) => {
            e.preventDefault();
            const idx = SELECTABLE_KURO_CATS.findIndex((s) => s.id === activeSkin.id);
            const next = SELECTABLE_KURO_CATS[(idx + 1) % SELECTABLE_KURO_CATS.length];
            onChangeCatSkin(next.id);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("canvas", { ref: handoverCanvasRef, className: "stg-kurocat-handover" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("canvas", { ref: canvasRef, className: "stg-kurocat-canvas" })
          ]
        }
      )
    ] });
  }
  function HoloTodoStageCard({
    todos,
    todoIntervalMinutes,
    selectedTodoIndex,
    onSelectTodoIndex,
    onUpdateTodos,
    onClose
  }) {
    const [newTodoText, setNewTodoText] = (0, import_react.useState)("");
    const pendingCount = (0, import_react.useMemo)(() => todos.filter((t2) => !t2.done).length, [todos]);
    (0, import_react.useEffect)(() => {
      const onKeyDown = (e) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }, [onClose]);
    const handleAdd = () => {
      const trimmed = newTodoText.trim();
      if (!trimmed) return;
      onUpdateTodos([
        ...todos,
        { id: `todo-${Date.now().toString(36)}`, text: trimmed.slice(0, 120), done: false }
      ]);
      setNewTodoText("");
    };
    let pendingCursor = -1;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "stg-holo-stage-card", "data-interactive": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "stg-holo-scanlines", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "stg-holo-stage-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "stg-holo-chip", children: "HOLO" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "stg-holo-stage-title", children: [
          "\u5F85\u529E\u5168\u606F\u5C4F\u5E55 \xB7 \u672A\u5B8C\u6210 ",
          pendingCount,
          "/",
          todos.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "stg-icon-btn",
            title: "\u6536\u8D77\u5168\u606F\u5F85\u529E\u5C4F\u5E55",
            onClick: onClose,
            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CloseIcon, {})
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "stg-holo-stage-body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "stg-settings-input-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              type: "text",
              className: "stg-input",
              value: newTodoText,
              placeholder: "\u8F93\u5165\u65B0\u7684\u5F85\u529E\u4E8B\u9879\uFF0C\u56DE\u8F66\u6295\u5C04\u5230\u5168\u606F\u5361\u7247...",
              onChange: (e) => setNewTodoText(e.target.value),
              onKeyDown: (e) => {
                if (e.key === "Enter") handleAdd();
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "stg-btn", "data-primary": "true", onClick: handleAdd, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(PlusIcon, {}),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "\u6DFB\u52A0" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "stg-holo-todo-list", children: [
          todos.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "stg-todo-empty", children: "\u6682\u65E0\u5F85\u529E\u4E8B\u9879\uFF0C\u6DFB\u52A0\u4E00\u6761\u5C31\u4F1A\u663E\u793A\u5728\u5C0F\u732B\u9762\u524D\u7684\u5168\u606F\u5C0F\u5361\u4E0A" }),
          todos.map((item) => {
            if (!item.done) pendingCursor += 1;
            const idxForPending = !item.done ? pendingCursor : -1;
            const isPinned = idxForPending >= 0 && pendingCount > 0 && idxForPending === selectedTodoIndex % pendingCount;
            return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "div",
              {
                className: "stg-holo-todo-row",
                "data-done": item.done ? "true" : void 0,
                "data-pinned": isPinned ? "true" : void 0,
                onClick: () => {
                  if (idxForPending >= 0) onSelectTodoIndex(idxForPending);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "stg-todo-check",
                      "data-done": item.done ? "true" : void 0,
                      title: item.done ? "\u6807\u4E3A\u672A\u5B8C\u6210" : "\u6807\u4E3A\u5DF2\u5B8C\u6210",
                      onClick: (e) => {
                        e.stopPropagation();
                        onUpdateTodos(todos.map((t2) => t2.id === item.id ? { ...t2, done: !t2.done } : t2));
                      },
                      children: item.done && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CheckIcon, {})
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "stg-todo-text", title: item.text, children: item.text }),
                  isPinned && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "stg-holo-Pin", children: "\u5F53\u524D\u5C55\u793A" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "stg-bubble-icon-btn",
                      title: "\u5220\u9664",
                      onClick: (e) => {
                        e.stopPropagation();
                        onUpdateTodos(todos.filter((t2) => t2.id !== item.id));
                      },
                      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TrashIcon, {})
                    }
                  )
                ]
              },
              item.id
            );
          })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "stg-holo-stage-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "stg-holo-hint", children: "\u70B9\u51FB\u672A\u5B8C\u6210\u9879\u53EF\u5207\u6362\u5C0F\u732B\u9762\u524D\u5C0F\u5361\u5C55\u793A" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "select",
            {
              className: "stg-select",
              style: { width: 136 },
              value: todoIntervalMinutes,
              onChange: (e) => onUpdateTodos([...todos], Number(e.target.value)),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: 60, children: "\u6BCF 60 \u5206\u949F\u8F6E\u64AD" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: 30, children: "\u6BCF 30 \u5206\u949F\u8F6E\u64AD" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: 15, children: "\u6BCF 15 \u5206\u949F\u8F6E\u64AD" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: 120, children: "\u6BCF 120 \u5206\u949F\u8F6E\u64AD" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: 0, children: "\u4EC5\u624B\u52A8\u5207\u6362" })
              ]
            }
          )
        ] })
      ] })
    ] });
  }

  // src/renderer/SiriMusicOrb.tsx
  var import_react2 = __toESM(require_react());
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  var EMPTY_MEDIA = {
    available: true,
    hasSession: false,
    title: "",
    artist: "",
    status: "idle",
    thumbnailDataUrl: null
  };
  var EMPTY_LIBRARY = {
    folderPath: "",
    tracks: []
  };
  var DROPLET_LEAVE_GRACE_MS = 160;
  var VOLUME_HUD_TIMEOUT_MS = 1200;
  var WAVE_FRONT_STROKE_PATH = "M 0 0 C 18 -12, 32 -12, 50 0 C 68 12, 82 12, 100 0 C 118 -12, 132 -12, 150 0 C 168 12, 182 12, 200 0";
  var WAVE_FRONT_FILL_PATH = `${WAVE_FRONT_STROKE_PATH} L 200 120 L 0 120 Z`;
  var WAVE_BACK_FILL_PATH = "M 0 3 C 18 10, 32 10, 50 3 C 68 -7, 82 -7, 100 3 C 118 10, 132 10, 150 3 C 168 -7, 182 -7, 200 3 L 200 120 L 0 120 Z";
  function HorizonPearlSvg({ volume, playing }) {
    const clampedVol = Math.max(0, Math.min(100, volume));
    const waterY = 92 - clampedVol / 100 * 82;
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("svg", { className: "stg-horizon-orb", viewBox: "0 0 100 100", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("defs", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("clipPath", { id: "stg-pearl-clip", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "50", cy: "50", r: "49" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("radialGradient", { id: "stg-pearl-dark", cx: "55%", cy: "22%", r: "68%", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "0%", stopColor: "#3c424d" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "48%", stopColor: "#1b1f27" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "100%", stopColor: "#090b0f" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("linearGradient", { id: "stg-pearl-silver", x1: "25%", y1: "0%", x2: "72%", y2: "85%", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "0%", stopColor: "#6a7585" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "28%", stopColor: "#a7b2c0" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "56%", stopColor: "#e5ebf3" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "82%", stopColor: "#aeb8c7" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "100%", stopColor: "#4f5866" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("radialGradient", { id: "stg-pearl-rim", cx: "50%", cy: "50%", r: "50%", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "76%", stopColor: "rgba(0,0,0,0)" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "94%", stopColor: "rgba(12,16,24,0.36)" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "100%", stopColor: "rgba(255,255,255,0.42)" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("filter", { id: "stg-horizon-blur", x: "-30%", y: "-30%", width: "160%", height: "160%", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("feGaussianBlur", { stdDeviation: "3.4" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("filter", { id: "stg-horizon-glow", x: "-30%", y: "-30%", width: "160%", height: "160%", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("feGaussianBlur", { stdDeviation: "1.6" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("g", { clipPath: "url(#stg-pearl-clip)", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "0", y: "0", width: "100", height: "100", fill: "url(#stg-pearl-dark)" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "g",
          {
            className: "stg-water-level",
            "data-playing": playing ? "true" : void 0,
            style: { transform: `translateY(${waterY.toFixed(1)}px)` },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("g", { className: "stg-water-wave-back", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: WAVE_BACK_FILL_PATH, fill: "rgba(56, 189, 248, 0.24)" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("g", { className: "stg-water-wave-front", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: WAVE_FRONT_FILL_PATH, fill: "url(#stg-pearl-silver)" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("g", { transform: "translate(0, -3)", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "path",
                  {
                    d: WAVE_FRONT_STROKE_PATH,
                    fill: "none",
                    stroke: "#f59e0b",
                    strokeWidth: "6.5",
                    opacity: "0.82",
                    filter: "url(#stg-horizon-blur)"
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("g", { transform: "translate(0, 3)", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "path",
                  {
                    d: WAVE_FRONT_STROKE_PATH,
                    fill: "none",
                    stroke: "#38bdf8",
                    strokeWidth: "6.5",
                    opacity: "0.78",
                    filter: "url(#stg-horizon-blur)"
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "path",
                  {
                    d: WAVE_FRONT_STROKE_PATH,
                    fill: "none",
                    stroke: "#ffffff",
                    strokeWidth: "3.6",
                    opacity: "0.96",
                    filter: "url(#stg-horizon-glow)"
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ellipse", { cx: "48", cy: "86", rx: "30", ry: "9", fill: "rgba(255,255,255,0.28)", filter: "url(#stg-horizon-blur)" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "0", y: "0", width: "100", height: "100", fill: "url(#stg-pearl-rim)" })
      ] })
    ] });
  }
  function SiriMusicOrb({ musicSource, musicWebUrl, musicVolume }) {
    const [smtcMedia, setSmtcMedia] = (0, import_react2.useState)(EMPTY_MEDIA);
    const [webMedia, setWebMedia] = (0, import_react2.useState)(EMPTY_MEDIA);
    const [localLib, setLocalLib] = (0, import_react2.useState)(EMPTY_LIBRARY);
    const [trackIndex, setTrackIndex] = (0, import_react2.useState)(0);
    const [localPlaying, setLocalPlaying] = (0, import_react2.useState)(false);
    const [hovered, setHovered] = (0, import_react2.useState)(false);
    const [volume, setVolume] = (0, import_react2.useState)(() => Math.max(0, Math.min(100, Math.round(musicVolume))));
    const [volHudVisible, setVolHudVisible] = (0, import_react2.useState)(false);
    const audioRef = (0, import_react2.useRef)(null);
    const clusterRef = (0, import_react2.useRef)(null);
    const hoverTimerRef = (0, import_react2.useRef)(null);
    const volHudTimerRef = (0, import_react2.useRef)(null);
    const volSaveTimerRef = (0, import_react2.useRef)(null);
    const pendingVolRef = (0, import_react2.useRef)(musicVolume);
    const lastWheelAtRef = (0, import_react2.useRef)(0);
    const wheelHandlerRef = (0, import_react2.useRef)(() => {
    });
    (0, import_react2.useEffect)(() => {
      if (Date.now() - lastWheelAtRef.current < 450) return;
      const clean = Math.max(0, Math.min(100, Math.round(musicVolume)));
      setVolume(clean);
      pendingVolRef.current = clean;
    }, [musicVolume]);
    const setHoveredWithGrace = (0, import_react2.useCallback)((enter) => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
      if (enter) {
        setHovered(true);
      } else {
        hoverTimerRef.current = window.setTimeout(() => {
          hoverTimerRef.current = null;
          setHovered(false);
        }, DROPLET_LEAVE_GRACE_MS);
      }
    }, []);
    (0, import_react2.useEffect)(() => () => {
      if (hoverTimerRef.current !== null) window.clearTimeout(hoverTimerRef.current);
      if (volHudTimerRef.current !== null) window.clearTimeout(volHudTimerRef.current);
      if (volSaveTimerRef.current !== null) window.clearTimeout(volSaveTimerRef.current);
    }, []);
    (0, import_react2.useEffect)(() => {
      void window.stageApi.getMediaState().then(setSmtcMedia).catch(() => void 0);
      void window.stageApi.getWebMusicState().then(setWebMedia).catch(() => void 0);
      void window.stageApi.getLocalMusic().then(setLocalLib).catch(() => void 0);
      const offMedia = window.stageApi.onMediaState(setSmtcMedia);
      const offWeb = window.stageApi.onWebMusicState(setWebMedia);
      const offLocal = window.stageApi.onLocalMusicChanged((lib) => {
        setLocalLib(lib);
        setTrackIndex(0);
        if (!lib.folderPath || lib.tracks.length === 0) {
          setLocalPlaying(false);
        }
      });
      return () => {
        offMedia();
        offWeb();
        offLocal();
      };
    }, []);
    const isLocalMode = musicSource === "local";
    const isWebMode = musicSource === "web";
    const tracks = localLib.tracks;
    const safeTrackIdx = tracks.length > 0 ? trackIndex % tracks.length : 0;
    const currentTrack = tracks[safeTrackIdx] ?? null;
    (0, import_react2.useEffect)(() => {
      const audio = audioRef.current;
      if (!audio || !isLocalMode || !currentTrack) return;
      audio.volume = Math.max(0, Math.min(1, volume / 100));
      audio.muted = volume === 0;
      if (localPlaying) {
        void audio.play().catch(() => {
          setLocalPlaying(false);
        });
      } else {
        audio.pause();
      }
    }, [isLocalMode, currentTrack?.streamUrl, localPlaying, volume]);
    const isPlaying = isWebMode ? webMedia.status === "playing" : isLocalMode ? localPlaying && Boolean(currentTrack) : smtcMedia.status === "playing";
    const coverUrl = isWebMode ? webMedia.thumbnailDataUrl : isLocalMode ? currentTrack?.coverDataUrl ?? null : smtcMedia.thumbnailDataUrl;
    const showAlbumCover = isPlaying && Boolean(coverUrl);
    const trackLabel = isWebMode ? webMedia.title ? `${webMedia.title}${webMedia.artist ? ` \xB7 ${webMedia.artist}` : ""}` : webMedia.hasSession ? "\u7F51\u9875\u97F3\u4E50\u5DF2\u5C31\u7EEA \xB7 \u5DE6\u952E\u64AD\u653E/\u6682\u505C" : musicWebUrl ? "\u7F51\u9875\u97F3\u4E50 \xB7 \u5DE6\u952E\u6253\u5F00\u767B\u5F55/\u9009\u6B4C" : "\u7F51\u9875\u97F3\u4E50 \xB7 \u53F3\u952E/\u70B9\u51FB\u6253\u5F00\u97F3\u4E50\u7F51\u5740" : isLocalMode ? currentTrack ? `${currentTrack.title}${currentTrack.artist ? ` \xB7 ${currentTrack.artist}` : ""}` : "\u6587\u4EF6\u5939\u6682\u65E0\u97F3\u9891 \xB7 \u53F3\u952E\u66F4\u6362\u64AD\u653E\u6587\u4EF6\u5939" : smtcMedia.title ? `${smtcMedia.title}${smtcMedia.artist ? ` \xB7 ${smtcMedia.artist}` : ""}` : smtcMedia.hasSession ? "\u7CFB\u7EDF\u5A92\u4F53\u4F1A\u8BDD\u5DF2\u8FDE\u63A5 \xB7 \u53F3\u952E\u9009\u97F3\u4E50\u6E90" : "\u70B9\u51FB\u64AD\u653E/\u6682\u505C \xB7 \u6EDA\u8F6E\u8C03\u97F3\u91CF \xB7 \u53F3\u952E\u8BBE\u7F6E";
    const handleWheelVolume = (0, import_react2.useCallback)((e) => {
      if (Math.abs(e.deltaY) < 0.5) return;
      e.preventDefault();
      e.stopPropagation();
      lastWheelAtRef.current = Date.now();
      const up = e.deltaY < 0;
      const step = musicSource === "smtc" ? 4 : 5;
      const nextVol = Math.max(0, Math.min(100, pendingVolRef.current + (up ? step : -step)));
      pendingVolRef.current = nextVol;
      setVolume(nextVol);
      setVolHudVisible(true);
      if (volHudTimerRef.current !== null) window.clearTimeout(volHudTimerRef.current);
      volHudTimerRef.current = window.setTimeout(() => {
        volHudTimerRef.current = null;
        setVolHudVisible(false);
      }, VOLUME_HUD_TIMEOUT_MS);
      if (musicSource === "local") {
        const audio = audioRef.current;
        if (audio) {
          audio.volume = nextVol / 100;
          audio.muted = nextVol === 0;
        }
      } else if (musicSource === "smtc") {
        void window.stageApi.adjustSystemVolume(up ? "up" : "down", 2);
      }
      if (volSaveTimerRef.current !== null) window.clearTimeout(volSaveTimerRef.current);
      volSaveTimerRef.current = window.setTimeout(() => {
        volSaveTimerRef.current = null;
        void window.stageApi.setMusicVolume(pendingVolRef.current);
      }, 60);
    }, [musicSource]);
    wheelHandlerRef.current = handleWheelVolume;
    (0, import_react2.useEffect)(() => {
      const el = clusterRef.current;
      if (!el) return;
      const onNativeWheel = (e) => {
        wheelHandlerRef.current(e);
      };
      el.addEventListener("wheel", onNativeWheel, { passive: false });
      return () => {
        el.removeEventListener("wheel", onNativeWheel);
      };
    }, []);
    const handlePrev = () => {
      if (isWebMode) {
        void window.stageApi.webMusicControl("prev");
        return;
      }
      if (isLocalMode) {
        if (tracks.length === 0) return;
        setTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
        setLocalPlaying(true);
        return;
      }
      void window.stageApi.mediaControl("prev");
    };
    const handleNext = () => {
      if (isWebMode) {
        void window.stageApi.webMusicControl("next");
        return;
      }
      if (isLocalMode) {
        if (tracks.length === 0) return;
        setTrackIndex((prev) => (prev + 1) % tracks.length);
        setLocalPlaying(true);
        return;
      }
      void window.stageApi.mediaControl("next");
    };
    const handleTogglePlay = async () => {
      if (isWebMode) {
        if (!webMedia.hasSession && webMedia.status === "idle") {
          await window.stageApi.openWebMusicWindow(musicWebUrl || void 0);
          return;
        }
        await window.stageApi.webMusicControl("toggle");
        return;
      }
      if (isLocalMode) {
        if (tracks.length === 0) {
          await window.stageApi.pickMusicFolder();
          return;
        }
        setLocalPlaying((p) => !p);
        return;
      }
      await window.stageApi.mediaControl("toggle");
    };
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "stg-orb-dock", children: [
      isLocalMode && currentTrack && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "audio",
        {
          ref: audioRef,
          src: currentTrack.streamUrl,
          preload: "metadata",
          onEnded: () => {
            if (tracks.length > 0) {
              setTrackIndex((prev) => (prev + 1) % tracks.length);
              setLocalPlaying(true);
            }
          }
        }
      ),
      (hovered || volHudVisible) && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "stg-orb-tooltip", title: trackLabel, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "stg-orb-status-dot", "data-playing": isPlaying ? "true" : void 0 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "stg-orb-track", children: trackLabel }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "stg-orb-vol-badge", "data-active": volHudVisible ? "true" : void 0, children: volume === 0 ? "\u9759\u97F3" : `${volume}%` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "div",
        {
          ref: clusterRef,
          className: "stg-drop-cluster",
          "data-interactive": "true",
          "data-hovered": hovered ? "true" : void 0,
          "data-playing": isPlaying ? "true" : void 0,
          onMouseEnter: () => setHoveredWithGrace(true),
          onMouseLeave: () => setHoveredWithGrace(false),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "stg-drop-side stg-drop-left", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                type: "button",
                className: "stg-orb-mini-btn",
                title: "\u4E0A\u4E00\u9996",
                "aria-label": "\u4E0A\u4E00\u9996",
                onClick: (e) => {
                  e.stopPropagation();
                  handlePrev();
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PrevTrackIcon, {})
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "button",
              {
                type: "button",
                className: "stg-drop-sphere",
                title: `${trackLabel}\uFF08\u97F3\u91CF ${volume}% \xB7 \u6EDA\u8F6E\u8C03\u8282 \xB7 \u53F3\u952E\u5207\u6362\u97F3\u4E50\u6E90/\u7F51\u9875\u767B\u5F55\uFF09`,
                "aria-label": "\u64AD\u653E\u6216\u6682\u505C\u97F3\u4E50\uFF0C\u6EDA\u8F6E\u8C03\u8282\u97F3\u91CF\u4E0E\u6C34\u4F4D\uFF0C\u53F3\u952E\u9009\u62E9\u97F3\u4E50\u6E90\u6216\u7F51\u9875\u767B\u5F55",
                onClick: () => void handleTogglePlay(),
                onContextMenu: (e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  void window.stageApi.showMusicContextMenu();
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "stg-blackhole-halo", "aria-hidden": "true" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "stg-blackhole-disk", "aria-hidden": "true" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "stg-drop-body", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(HorizonPearlSvg, { volume, playing: isPlaying }),
                    coverUrl && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "img",
                      {
                        className: "stg-drop-cover",
                        "data-visible": showAlbumCover ? "true" : void 0,
                        "data-dimmed": volHudVisible ? "true" : void 0,
                        src: coverUrl,
                        alt: currentTrack?.title || (isWebMode ? webMedia.title : smtcMedia.title) || "Album Cover",
                        draggable: false
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "stg-drop-meniscus" }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "stg-drop-play-overlay", "data-vol-hud": volHudVisible ? "true" : void 0, children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PauseIcon, {}) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PlayIcon, {}) })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "stg-drop-side stg-drop-right", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                type: "button",
                className: "stg-orb-mini-btn",
                title: "\u4E0B\u4E00\u9996",
                "aria-label": "\u4E0B\u4E00\u9996",
                onClick: (e) => {
                  e.stopPropagation();
                  handleNext();
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(NextTrackIcon, {})
              }
            ) })
          ]
        }
      )
    ] });
  }

  // src/renderer/StageWorkspace.tsx
  var import_jsx_runtime4 = __toESM(require_jsx_runtime());
  var POLL_INTERVAL_MS = 4e3;
  var HOVER_IN_DELAY_MS = 90;
  var HOVER_OUT_DELAY_MS = 160;
  var MIN_STAGE_WIDTH = 300;
  var MAX_STAGE_WIDTH = 540;
  var MAX_TEXTAREA_HEIGHT = 280;
  var DEFAULT_SHORTCUTS = [
    { id: "red", label: "\u533A\u57DF\u622A\u5C4F", actionType: "hotkey", target: "Win+Shift+S" },
    { id: "yellow", label: "\u663E\u793A\u684C\u9762", actionType: "hotkey", target: "Win+D" },
    { id: "green", label: "\u526A\u8D34\u677F\u5386\u53F2", actionType: "hotkey", target: "Win+V" }
  ];
  var HOTKEY_PRESETS = [
    "Win+Shift+S",
    "Win+D",
    "Win+V",
    "Win+E",
    "Alt+Tab",
    "Ctrl+Shift+Esc"
  ];
  function formatRecordedHotkey(e) {
    const ignoreOnly = /* @__PURE__ */ new Set(["Control", "Shift", "Alt", "Meta", "OS"]);
    if (ignoreOnly.has(e.key)) return null;
    const parts = [];
    if (e.ctrlKey) parts.push("Ctrl");
    if (e.altKey) parts.push("Alt");
    if (e.shiftKey) parts.push("Shift");
    if (e.metaKey) parts.push("Win");
    const specialMap = {
      " ": "Space",
      Escape: "Esc",
      ArrowUp: "Up",
      ArrowDown: "Down",
      ArrowLeft: "Left",
      ArrowRight: "Right",
      Delete: "Delete",
      Insert: "Insert",
      Backspace: "Backspace",
      Enter: "Enter",
      Tab: "Tab"
    };
    let keyName = specialMap[e.key] ?? (e.key.length === 1 ? e.key.toUpperCase() : e.key);
    if (e.code === "PrintScreen") keyName = "PrintScreen";
    if (parts.length === 0 && !/^F([1-9]|1\d|2[0-4])$/i.test(keyName) && keyName !== "PrintScreen") {
      return null;
    }
    parts.push(keyName);
    return parts.join("+");
  }
  function cellKey(rowNumber, colIndex) {
    return `${rowNumber}:${colIndex}`;
  }
  function shortenTicketId(idText) {
    const trimmed = idText.trim();
    if (trimmed.length <= 8) return trimmed;
    const tailMatch = /(?:^|[-_#])([A-Za-z]?\d{1,4})$/.exec(trimmed);
    if (tailMatch) return `#${tailMatch[1]}`;
    return trimmed.slice(-7);
  }
  function getStatusTone(row2) {
    const text = row2.cells.join(" ");
    if (/已完成|已关闭|已解决|done|closed|resolved/i.test(text)) return "ok";
    if (/p0|p1|紧急|严重|critical|urgent|blocker/i.test(text)) return "err";
    if (/p2|高|待处理|待确认|high|pending/i.test(text)) return "warn";
    return "accent";
  }
  function collectDirtyEdits(snapshot, drafts) {
    if (!snapshot) return [];
    const edits = [];
    for (const row2 of snapshot.rows) {
      for (let colOffset = 0; colOffset < row2.cells.length; colOffset += 1) {
        const colIndex = colOffset + 2;
        const key = cellKey(row2.rowNumber, colIndex);
        if (Object.hasOwn(drafts, key) && drafts[key] !== row2.cells[colOffset]) {
          edits.push({ rowNumber: row2.rowNumber, colIndex, value: drafts[key] });
        }
      }
    }
    return edits;
  }
  function syncTextareaHeight(el) {
    el.style.height = "0px";
    const rawHeight = el.scrollHeight;
    const nextHeight = Math.min(Math.max(rawHeight, 28), MAX_TEXTAREA_HEIGHT);
    el.style.height = `${nextHeight}px`;
    el.style.overflowY = rawHeight > MAX_TEXTAREA_HEIGHT ? "auto" : "hidden";
  }
  function AutoTextarea({
    value,
    flash,
    placeholder,
    ariaLabel,
    onChange,
    onBlur,
    onKeyDown
  }) {
    const ref = (0, import_react3.useRef)(null);
    (0, import_react3.useLayoutEffect)(() => {
      if (ref.current) syncTextareaHeight(ref.current);
    }, [value]);
    (0, import_react3.useEffect)(() => {
      const el = ref.current;
      if (!el || typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(() => {
        syncTextareaHeight(el);
      });
      ro.observe(el);
      return () => {
        ro.disconnect();
      };
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "textarea",
      {
        ref,
        rows: 1,
        className: "stg-textarea",
        "aria-label": ariaLabel,
        "data-flash": flash,
        value,
        placeholder,
        onChange: (e) => onChange(e.target.value),
        onBlur: (e) => onBlur(e.currentTarget.value),
        onKeyDown
      }
    );
  }
  function StageWorkspace() {
    const [snapshot, setSnapshot] = (0, import_react3.useState)(null);
    const [loading, setLoading] = (0, import_react3.useState)(true);
    const [prefs, setPrefs] = (0, import_react3.useState)({
      theme: "system",
      resolvedTheme: "light",
      alwaysOnTop: true,
      displayId: null,
      hidden: false,
      stageWidth: 344,
      showCat: true,
      catSkin: "black",
      showPlayer: true,
      musicSource: "smtc",
      musicFolder: "",
      musicWebUrl: "",
      musicVolume: 65,
      trafficLights: DEFAULT_SHORTCUTS,
      todos: [],
      todoIntervalMinutes: 60
    });
    const [settingsOpen, setSettingsOpen] = (0, import_react3.useState)(false);
    const [settingsTab, setSettingsTab] = (0, import_react3.useState)("general");
    const [pathInput, setPathInput] = (0, import_react3.useState)("");
    const [webMusicUrlInput, setWebMusicUrlInput] = (0, import_react3.useState)("");
    const [shortcutDrafts, setShortcutDrafts] = (0, import_react3.useState)([...DEFAULT_SHORTCUTS]);
    const [hoveredLightId, setHoveredLightId] = (0, import_react3.useState)(null);
    const [lightsExpanded, setLightsExpanded] = (0, import_react3.useState)(false);
    const [todoStageOpen, setTodoStageOpen] = (0, import_react3.useState)(false);
    const [selectedTodoIndex, setSelectedTodoIndex] = (0, import_react3.useState)(0);
    const [bubblePreviewSignal, setBubblePreviewSignal] = (0, import_react3.useState)(0);
    const [settingsTodoInput, setSettingsTodoInput] = (0, import_react3.useState)("");
    const [activeRowNumber, setActiveRowNumber] = (0, import_react3.useState)(null);
    const [hoveredRow, setHoveredRow] = (0, import_react3.useState)(null);
    const [stageWidth, setStageWidth] = (0, import_react3.useState)(344);
    const [resizing, setResizing] = (0, import_react3.useState)(false);
    const [nowTick, setNowTick] = (0, import_react3.useState)(() => Date.now());
    const [drafts, setDrafts] = (0, import_react3.useState)({});
    const [fieldStatus, setFieldStatus] = (0, import_react3.useState)({});
    const [fieldErrors, setFieldErrors] = (0, import_react3.useState)({});
    const [stale, setStale] = (0, import_react3.useState)(false);
    const [conflict, setConflict] = (0, import_react3.useState)(false);
    const [confirmRefresh, setConfirmRefresh] = (0, import_react3.useState)(false);
    const [bannerError, setBannerError] = (0, import_react3.useState)(null);
    const [globalSavedPulse, setGlobalSavedPulse] = (0, import_react3.useState)(false);
    const snapshotRef = (0, import_react3.useRef)(null);
    const draftsRef = (0, import_react3.useRef)({});
    const versionRef = (0, import_react3.useRef)(null);
    const conflictRef = (0, import_react3.useRef)(false);
    const resizingRef = (0, import_react3.useRef)(false);
    const saveQueueRef = (0, import_react3.useRef)(Promise.resolve());
    const hoverInTimerRef = (0, import_react3.useRef)(null);
    const hoverOutTimerRef = (0, import_react3.useRef)(null);
    const lightsLeaveTimerRef = (0, import_react3.useRef)(null);
    const flashTimersRef = (0, import_react3.useRef)(/* @__PURE__ */ new Map());
    const savedPulseTimerRef = (0, import_react3.useRef)(null);
    snapshotRef.current = snapshot;
    draftsRef.current = drafts;
    conflictRef.current = conflict;
    resizingRef.current = resizing;
    const dirtyEdits = (0, import_react3.useMemo)(() => collectDirtyEdits(snapshot, drafts), [snapshot, drafts]);
    const hasDirty = dirtyEdits.length > 0;
    const hasSaving = Object.values(fieldStatus).some((s) => s === "saving");
    const hasFieldError = Object.values(fieldStatus).some((s) => s === "error");
    const activeRow = (0, import_react3.useMemo)(
      () => activeRowNumber === null ? null : snapshot?.rows.find((r) => r.rowNumber === activeRowNumber) ?? null,
      [activeRowNumber, snapshot]
    );
    const categoryOptions = snapshot?.categoryOptions ?? DEFAULT_SERVICE_CATEGORIES;
    const slaColOffset = (0, import_react3.useMemo)(() => {
      const idx = (snapshot?.headers ?? []).findIndex((h, i) => i > 0 && isSlaHeader(h));
      return idx > 0 ? idx - 1 : -1;
    }, [snapshot?.headers]);
    const categoryColOffset = (0, import_react3.useMemo)(() => {
      const idx = (snapshot?.headers ?? []).findIndex((h, i) => i > 0 && isServiceCategoryHeader(h));
      return idx > 0 ? idx - 1 : -1;
    }, [snapshot?.headers]);
    const subCategoryColOffset = (0, import_react3.useMemo)(() => {
      const idx = (snapshot?.headers ?? []).findIndex((h, i) => i > 0 && isServiceSubCategoryHeader(h));
      return idx > 0 ? idx - 1 : -1;
    }, [snapshot?.headers]);
    (0, import_react3.useEffect)(() => {
      const timer = window.setInterval(() => setNowTick(Date.now()), 6e4);
      return () => window.clearInterval(timer);
    }, []);
    const clearHoverTimers = (0, import_react3.useCallback)(() => {
      if (hoverInTimerRef.current !== null) {
        window.clearTimeout(hoverInTimerRef.current);
        hoverInTimerRef.current = null;
      }
      if (hoverOutTimerRef.current !== null) {
        window.clearTimeout(hoverOutTimerRef.current);
        hoverOutTimerRef.current = null;
      }
    }, []);
    const setLightsHoverWithGrace = (0, import_react3.useCallback)((enter) => {
      if (lightsLeaveTimerRef.current !== null) {
        window.clearTimeout(lightsLeaveTimerRef.current);
        lightsLeaveTimerRef.current = null;
      }
      if (enter) {
        setLightsExpanded(true);
      } else {
        lightsLeaveTimerRef.current = window.setTimeout(() => {
          lightsLeaveTimerRef.current = null;
          setLightsExpanded(false);
          setHoveredLightId(null);
        }, 180);
      }
    }, []);
    (0, import_react3.useEffect)(() => () => {
      clearHoverTimers();
      if (lightsLeaveTimerRef.current !== null) {
        window.clearTimeout(lightsLeaveTimerRef.current);
      }
      for (const timer of flashTimersRef.current.values()) {
        window.clearTimeout(timer);
      }
      if (savedPulseTimerRef.current !== null) {
        window.clearTimeout(savedPulseTimerRef.current);
      }
    }, [clearHoverTimers]);
    (0, import_react3.useEffect)(() => {
      let lastInteractive = null;
      const pushInteractive = (next) => {
        if (lastInteractive === next) return;
        lastInteractive = next;
        window.stageApi.setInteractive(next);
      };
      const onPointerMove = (e) => {
        if (resizingRef.current) {
          pushInteractive(true);
          return;
        }
        const el = document.elementFromPoint(e.clientX, e.clientY);
        const hit = Boolean(el?.closest('[data-interactive="true"]'));
        pushInteractive(hit);
      };
      const onMouseLeave = () => {
        if (!resizingRef.current) pushInteractive(false);
      };
      const offBlur = window.stageApi.onWindowBlur(() => {
        lastInteractive = null;
      });
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onMouseLeave);
      return () => {
        offBlur();
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("mouseleave", onMouseLeave);
      };
    }, []);
    const triggerGlobalSavedPulse = (0, import_react3.useCallback)(() => {
      setGlobalSavedPulse(true);
      if (savedPulseTimerRef.current !== null) {
        window.clearTimeout(savedPulseTimerRef.current);
      }
      savedPulseTimerRef.current = window.setTimeout(() => {
        setGlobalSavedPulse(false);
        savedPulseTimerRef.current = null;
      }, 2600);
    }, []);
    const markFieldSaved = (0, import_react3.useCallback)((key) => {
      const prevTimer = flashTimersRef.current.get(key);
      if (prevTimer !== void 0) window.clearTimeout(prevTimer);
      setFieldStatus((prev) => ({ ...prev, [key]: "saved" }));
      const timer = window.setTimeout(() => {
        flashTimersRef.current.delete(key);
        setFieldStatus((prev) => {
          if (prev[key] !== "saved") return prev;
          const next = { ...prev };
          delete next[key];
          return next;
        });
      }, 900);
      flashTimersRef.current.set(key, timer);
    }, []);
    const applySnapshot = (0, import_react3.useCallback)((next) => {
      snapshotRef.current = next;
      versionRef.current = next.version;
      setSnapshot(next);
      setPathInput(next.excelPath);
      setDrafts({});
      setFieldStatus({});
      setFieldErrors({});
      setStale(false);
      setConflict(false);
      setConfirmRefresh(false);
      setBannerError(null);
      setActiveRowNumber((prev) => prev !== null && next.rows.some((r) => r.rowNumber === prev) ? prev : null);
    }, []);
    const loadData = (0, import_react3.useCallback)(async (sheetName, preferToday = false) => {
      setLoading(true);
      setBannerError(null);
      try {
        const next = await window.stageApi.invoke("load", {
          ...sheetName ? { sheetName } : {},
          ...preferToday ? { preferToday: true } : {}
        });
        applySnapshot(next);
      } catch (err) {
        setBannerError(err instanceof Error ? err.message : "\u52A0\u8F7D\u4E8B\u4EF6\u5355\u5931\u8D25");
      } finally {
        setLoading(false);
      }
    }, [applySnapshot]);
    (0, import_react3.useEffect)(() => {
      void window.stageApi.getPrefs().then((p) => {
        setPrefs(p);
        setStageWidth(p.stageWidth);
        setWebMusicUrlInput(p.musicWebUrl);
        setShortcutDrafts(p.trafficLights.map((item) => ({ ...item })));
      });
      void loadData(void 0, true);
      const offPrefs = window.stageApi.onPrefsChanged((p) => {
        setPrefs(p);
        setStageWidth(p.stageWidth);
        setWebMusicUrlInput(p.musicWebUrl);
        setShortcutDrafts(p.trafficLights.map((item) => ({ ...item })));
        if (!p.showCat) {
          setTodoStageOpen(false);
        }
      });
      const offBlur = window.stageApi.onWindowBlur(() => {
        if (document.activeElement instanceof HTMLTextAreaElement) {
          document.activeElement.blur();
        }
      });
      const offRefresh = window.stageApi.onTriggerRefresh(() => {
        void loadData(snapshotRef.current?.activeSheet ?? void 0, true);
      });
      return () => {
        offPrefs();
        offBlur();
        offRefresh();
      };
    }, [loadData]);
    const checkStatus = (0, import_react3.useCallback)(async () => {
      if (loading || !snapshotRef.current?.exists) return;
      try {
        const now = /* @__PURE__ */ new Date();
        const currentTodayStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
        const dateChanged = snapshotRef.current.todaySheetName !== currentTodayStr;
        const res = await window.stageApi.invoke("check-status", {
          knownVersion: versionRef.current
        });
        if (res.stale || dateChanged) {
          setStale(true);
          if (collectDirtyEdits(snapshotRef.current, draftsRef.current).length > 0) {
            setConflict(true);
          }
        }
      } catch {
      }
    }, [loading]);
    (0, import_react3.useEffect)(() => {
      if (prefs.hidden) return;
      const timer = window.setInterval(() => {
        void checkStatus();
      }, POLL_INTERVAL_MS);
      const onFocus = () => {
        void checkStatus();
      };
      window.addEventListener("focus", onFocus);
      return () => {
        window.clearInterval(timer);
        window.removeEventListener("focus", onFocus);
      };
    }, [checkStatus, prefs.hidden]);
    const enqueueSave = (0, import_react3.useCallback)((task) => {
      const next = saveQueueRef.current.catch(() => void 0).then(task);
      saveQueueRef.current = next;
      return next;
    }, []);
    const saveCell = (0, import_react3.useCallback)((rowNumber, colIndex, value, forceOverwrite = false) => {
      return enqueueSave(async () => {
        const snap = snapshotRef.current;
        if (!snap || !snap.activeSheet) return false;
        const targetRow = snap.rows.find((r) => r.rowNumber === rowNumber);
        if (!targetRow) return false;
        const committed = targetRow.cells[colIndex - 2];
        const key = cellKey(rowNumber, colIndex);
        if (value === committed && fieldStatus[key] !== "error") {
          setDrafts((prev) => {
            if (!Object.hasOwn(prev, key)) return prev;
            const copy = { ...prev };
            delete copy[key];
            return copy;
          });
          return true;
        }
        if (conflictRef.current && !forceOverwrite) {
          setFieldStatus((prev) => ({ ...prev, [key]: "error" }));
          setFieldErrors((prev) => ({ ...prev, [key]: "Excel \u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5148\u5237\u65B0\u6216\u9009\u62E9\u8986\u76D6" }));
          return false;
        }
        setFieldStatus((prev) => ({ ...prev, [key]: "saving" }));
        setFieldErrors((prev) => {
          if (!Object.hasOwn(prev, key)) return prev;
          const copy = { ...prev };
          delete copy[key];
          return copy;
        });
        try {
          const res = await window.stageApi.invoke("save-cell", {
            sheetName: snap.activeSheet,
            rowNumber,
            colIndex,
            value,
            expectedVersion: versionRef.current,
            forceOverwrite
          });
          if (res.saved) {
            versionRef.current = res.version;
            setSnapshot((prev) => {
              if (!prev) return prev;
              const updatedRows = prev.rows.map((row2) => {
                if (row2.rowNumber !== rowNumber) return row2;
                const nextCells = [...row2.cells];
                nextCells[colIndex - 2] = value;
                return { ...row2, cells: nextCells };
              });
              return { ...prev, rows: updatedRows, version: res.version };
            });
            setDrafts((prev) => {
              if (prev[key] !== value) return prev;
              const copy = { ...prev };
              delete copy[key];
              return copy;
            });
            setStale(false);
            setConflict(false);
            setBannerError(null);
            markFieldSaved(key);
            triggerGlobalSavedPulse();
            return true;
          }
          if (res.conflict) {
            setStale(true);
            setConflict(true);
            setFieldStatus((prev) => ({ ...prev, [key]: "error" }));
            setFieldErrors((prev) => ({ ...prev, [key]: "\u786C\u76D8 Excel \u5DF2\u66F4\u65B0\uFF0C\u81EA\u52A8\u4FDD\u5B58\u5DF2\u6682\u505C" }));
            return false;
          }
          setFieldStatus((prev) => ({ ...prev, [key]: "error" }));
          setFieldErrors((prev) => ({ ...prev, [key]: res.error ?? "\u4FDD\u5B58\u5931\u8D25" }));
          return false;
        } catch (err) {
          setFieldStatus((prev) => ({ ...prev, [key]: "error" }));
          setFieldErrors((prev) => ({ ...prev, [key]: err instanceof Error ? err.message : "\u4FDD\u5B58\u5931\u8D25" }));
          return false;
        }
      });
    }, [enqueueSave, fieldStatus, markFieldSaved, triggerGlobalSavedPulse]);
    const saveAllDirty = (0, import_react3.useCallback)((forceOverwrite = false) => {
      return enqueueSave(async () => {
        const snap = snapshotRef.current;
        if (!snap || !snap.activeSheet) return false;
        const edits = collectDirtyEdits(snap, draftsRef.current);
        if (edits.length === 0) {
          setBannerError(null);
          return true;
        }
        if (conflictRef.current && !forceOverwrite) {
          return false;
        }
        setFieldStatus((prev) => {
          const next = { ...prev };
          for (const edit of edits) next[cellKey(edit.rowNumber, edit.colIndex)] = "saving";
          return next;
        });
        try {
          const res = await window.stageApi.invoke("save-batch", {
            sheetName: snap.activeSheet,
            edits,
            expectedVersion: versionRef.current,
            forceOverwrite
          });
          if (res.saved) {
            versionRef.current = res.version;
            const editMap = new Map(edits.map((e) => [cellKey(e.rowNumber, e.colIndex), e.value]));
            setSnapshot((prev) => {
              if (!prev) return prev;
              const updatedRows = prev.rows.map((row2) => {
                const nextCells = [...row2.cells];
                let touched = false;
                for (let colOffset = 0; colOffset < row2.cells.length; colOffset += 1) {
                  const k = cellKey(row2.rowNumber, colOffset + 2);
                  const v = editMap.get(k);
                  if (v !== void 0) {
                    nextCells[colOffset] = v;
                    touched = true;
                  }
                }
                return touched ? { ...row2, cells: nextCells } : row2;
              });
              return { ...prev, rows: updatedRows, version: res.version };
            });
            setDrafts((prev) => {
              const copy = { ...prev };
              for (const edit of edits) {
                const k = cellKey(edit.rowNumber, edit.colIndex);
                if (copy[k] === edit.value) delete copy[k];
              }
              return copy;
            });
            setFieldErrors((prev) => {
              const copy = { ...prev };
              for (const edit of edits) delete copy[cellKey(edit.rowNumber, edit.colIndex)];
              return copy;
            });
            for (const edit of edits) {
              markFieldSaved(cellKey(edit.rowNumber, edit.colIndex));
            }
            setStale(false);
            setConflict(false);
            setBannerError(null);
            triggerGlobalSavedPulse();
            return true;
          }
          if (res.conflict) {
            setStale(true);
            setConflict(true);
            setFieldStatus((prev) => {
              const next = { ...prev };
              for (const edit of edits) next[cellKey(edit.rowNumber, edit.colIndex)] = "error";
              return next;
            });
            return false;
          }
          setFieldStatus((prev) => {
            const next = { ...prev };
            for (const edit of edits) next[cellKey(edit.rowNumber, edit.colIndex)] = "error";
            return next;
          });
          setBannerError(res.error ?? "\u4FDD\u5B58\u5931\u8D25");
          return false;
        } catch (err) {
          setBannerError(err instanceof Error ? err.message : "\u4FDD\u5B58\u5931\u8D25");
          return false;
        }
      });
    }, [enqueueSave, markFieldSaved, triggerGlobalSavedPulse]);
    const nowDate = (0, import_react3.useMemo)(() => new Date(nowTick), [nowTick]);
    const getCellDisplayValue = (0, import_react3.useCallback)((row2, colOffset) => {
      if (colOffset < 0 || colOffset >= row2.cells.length) return "";
      const k = cellKey(row2.rowNumber, colOffset + 2);
      return Object.hasOwn(drafts, k) ? drafts[k] : row2.cells[colOffset] ?? "";
    }, [drafts]);
    const getRowSla = (0, import_react3.useCallback)((row2) => {
      if (slaColOffset < 0) return null;
      return evaluateSla(getCellDisplayValue(row2, slaColOffset), nowDate);
    }, [getCellDisplayValue, nowDate, slaColOffset]);
    const saveEditsBatch = (0, import_react3.useCallback)((edits) => {
      if (edits.length === 0) return Promise.resolve(true);
      if (edits.length === 1) {
        return saveCell(edits[0].rowNumber, edits[0].colIndex, edits[0].value, false);
      }
      return enqueueSave(async () => {
        const snap = snapshotRef.current;
        if (!snap || !snap.activeSheet) return false;
        if (conflictRef.current) return false;
        setFieldStatus((prev) => {
          const next = { ...prev };
          for (const edit of edits) next[cellKey(edit.rowNumber, edit.colIndex)] = "saving";
          return next;
        });
        try {
          const res = await window.stageApi.invoke("save-batch", {
            sheetName: snap.activeSheet,
            edits,
            expectedVersion: versionRef.current,
            forceOverwrite: false
          });
          if (res.saved) {
            versionRef.current = res.version;
            const editMap = new Map(edits.map((e) => [cellKey(e.rowNumber, e.colIndex), e.value]));
            setSnapshot((prev) => {
              if (!prev) return prev;
              const updatedRows = prev.rows.map((r) => {
                const nextCells = [...r.cells];
                let touched = false;
                for (let c = 0; c < r.cells.length; c += 1) {
                  const v = editMap.get(cellKey(r.rowNumber, c + 2));
                  if (v !== void 0) {
                    nextCells[c] = v;
                    touched = true;
                  }
                }
                return touched ? { ...r, cells: nextCells } : r;
              });
              return { ...prev, rows: updatedRows, version: res.version };
            });
            setDrafts((prev) => {
              const copy = { ...prev };
              for (const edit of edits) {
                const k = cellKey(edit.rowNumber, edit.colIndex);
                if (copy[k] === edit.value) delete copy[k];
              }
              return copy;
            });
            for (const edit of edits) markFieldSaved(cellKey(edit.rowNumber, edit.colIndex));
            setStale(false);
            setConflict(false);
            setBannerError(null);
            triggerGlobalSavedPulse();
            return true;
          }
          if (res.conflict) {
            setStale(true);
            setConflict(true);
          }
          setFieldStatus((prev) => {
            const next = { ...prev };
            for (const edit of edits) next[cellKey(edit.rowNumber, edit.colIndex)] = "error";
            return next;
          });
          return false;
        } catch (err) {
          setBannerError(err instanceof Error ? err.message : "\u4FDD\u5B58\u5931\u8D25");
          return false;
        }
      });
    }, [enqueueSave, markFieldSaved, saveCell, triggerGlobalSavedPulse]);
    const handleRefreshClick = (0, import_react3.useCallback)(() => {
      if (hasDirty && !stale) {
        setConfirmRefresh(true);
        return;
      }
      void loadData(snapshotRef.current?.activeSheet ?? void 0, true);
    }, [hasDirty, loadData, stale]);
    const handleToggleHidden = (0, import_react3.useCallback)((nextHidden) => {
      setSettingsOpen(false);
      setTodoStageOpen(false);
      if (nextHidden) {
        window.stageApi.setInteractive(false);
      }
      void window.stageApi.updatePrefs({ hidden: nextHidden });
    }, []);
    const handleToggleTodoStage = (0, import_react3.useCallback)(() => {
      clearHoverTimers();
      if (document.activeElement instanceof HTMLTextAreaElement) {
        document.activeElement.blur();
      }
      setActiveRowNumber(null);
      setTodoStageOpen((prev) => !prev);
    }, [clearHoverTimers]);
    const handleExecuteTrafficLight = (0, import_react3.useCallback)(async (light) => {
      switch (light.actionType) {
        case "hotkey": {
          if (!light.target.trim()) {
            setSettingsTab("shortcuts");
            setSettingsOpen(true);
            return;
          }
          const ok = await window.stageApi.triggerHotkey(light.target);
          if (!ok) setBannerError(`\u65E0\u6548\u5FEB\u6377\u952E\u6216\u65E0\u6CD5\u53D1\u9001\uFF1A${light.target}`);
          return;
        }
        case "url": {
          if (!light.target.trim()) {
            setSettingsTab("shortcuts");
            setSettingsOpen(true);
            return;
          }
          const ok = await window.stageApi.openExternal(light.target);
          if (!ok) setBannerError(`\u65E0\u6CD5\u6253\u5F00\u7F51\u5740\uFF1A${light.target}`);
          return;
        }
        case "path": {
          if (!light.target.trim()) {
            setSettingsTab("shortcuts");
            setSettingsOpen(true);
            return;
          }
          const ok = await window.stageApi.openPath(light.target);
          if (!ok) setBannerError(`\u65E0\u6CD5\u6253\u5F00\u8DEF\u5F84\uFF1A${light.target}`);
          return;
        }
        case "open-excel": {
          const ok = await window.stageApi.openBoundExcel();
          if (!ok) setBannerError("\u65E0\u6CD5\u6253\u5F00\u7ED1\u5B9A\u7684 Excel \u6587\u4EF6");
          return;
        }
        case "settings": {
          setSettingsTab("general");
          setSettingsOpen((v) => !v);
          return;
        }
        case "todos": {
          if (prefs.showCat) {
            handleToggleTodoStage();
          } else {
            setSettingsTab("todos");
            setSettingsOpen(true);
          }
          return;
        }
        case "refresh": {
          handleRefreshClick();
          return;
        }
        case "toggle-hide": {
          handleToggleHidden(true);
          return;
        }
      }
    }, [handleRefreshClick, handleToggleHidden, handleToggleTodoStage, prefs.showCat]);
    const handleUpdateTodos = (0, import_react3.useCallback)((nextTodos, nextInterval) => {
      void window.stageApi.updatePrefs({
        todos: nextTodos,
        ...typeof nextInterval === "number" ? { todoIntervalMinutes: nextInterval } : {}
      });
    }, []);
    const handleSaveShortcuts = (0, import_react3.useCallback)(() => {
      void window.stageApi.updatePrefs({ trafficLights: shortcutDrafts }).then(() => {
        triggerGlobalSavedPulse();
      });
    }, [shortcutDrafts, triggerGlobalSavedPulse]);
    const handleRailMouseEnter = (0, import_react3.useCallback)((rowNumber) => {
      clearHoverTimers();
      if (hoveredRow !== null) {
        setHoveredRow(rowNumber);
        return;
      }
      hoverInTimerRef.current = window.setTimeout(() => {
        hoverInTimerRef.current = null;
        setHoveredRow(rowNumber);
      }, HOVER_IN_DELAY_MS);
    }, [clearHoverTimers, hoveredRow]);
    const handleRailMouseLeave = (0, import_react3.useCallback)((rowNumber) => {
      clearHoverTimers();
      hoverOutTimerRef.current = window.setTimeout(() => {
        hoverOutTimerRef.current = null;
        setHoveredRow((prev) => prev === rowNumber ? null : prev);
      }, HOVER_OUT_DELAY_MS);
    }, [clearHoverTimers]);
    const handleSelectStage = (0, import_react3.useCallback)((rowNumber) => {
      clearHoverTimers();
      if (document.activeElement instanceof HTMLTextAreaElement) {
        document.activeElement.blur();
      }
      setTodoStageOpen(false);
      setActiveRowNumber((prev) => prev === rowNumber ? null : rowNumber);
    }, [clearHoverTimers]);
    const handleOpenHyperlink = (0, import_react3.useCallback)((e, url2) => {
      e.stopPropagation();
      if (!url2) return;
      void window.stageApi.openExternal(url2);
    }, []);
    const handleStartResize = (0, import_react3.useCallback)((e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      const startX = e.clientX;
      const startWidth = stageWidth;
      setResizing(true);
      const onMove = (ev) => {
        const delta = startX - ev.clientX;
        const clamped = Math.round(Math.min(MAX_STAGE_WIDTH, Math.max(MIN_STAGE_WIDTH, startWidth + delta)));
        setStageWidth(clamped);
      };
      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        setResizing(false);
        setStageWidth((current) => {
          void window.stageApi.updatePrefs({ stageWidth: current });
          return current;
        });
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    }, [stageWidth]);
    const handleApplyPath = (0, import_react3.useCallback)(async () => {
      const trimmed = pathInput.trim();
      if (!trimmed) return;
      setLoading(true);
      try {
        const next = await window.stageApi.invoke("set-config", { excelPath: trimmed });
        applySnapshot(next);
        setSettingsOpen(false);
      } catch (err) {
        setBannerError(err instanceof Error ? err.message : "\u66F4\u65B0\u8DEF\u5F84\u5931\u8D25");
      } finally {
        setLoading(false);
      }
    }, [applySnapshot, pathInput]);
    const handleBrowseExcel = (0, import_react3.useCallback)(async () => {
      const picked = await window.stageApi.pickExcelFile();
      if (picked) {
        applySnapshot(picked);
        setSettingsOpen(false);
      }
    }, [applySnapshot]);
    const handleSwitchSheet = (0, import_react3.useCallback)(async (nextSheet) => {
      if (!nextSheet) return;
      if (hasDirty && !conflict) {
        const ok = await saveAllDirty(false);
        if (!ok) return;
      }
      setLoading(true);
      try {
        const next = await window.stageApi.invoke("set-config", {
          excelPath: snapshotRef.current?.excelPath ?? pathInput.trim(),
          preferredSheet: nextSheet
        });
        applySnapshot(next);
      } catch (err) {
        setBannerError(err instanceof Error ? err.message : "\u5207\u6362\u5DE5\u4F5C\u8868\u5931\u8D25");
      } finally {
        setLoading(false);
      }
    }, [applySnapshot, conflict, hasDirty, pathInput, saveAllDirty]);
    const handleCreateSample = (0, import_react3.useCallback)(async () => {
      setLoading(true);
      try {
        const next = await window.stageApi.invoke("create-sample", {
          excelPath: pathInput.trim() || void 0
        });
        applySnapshot(next);
        setSettingsOpen(false);
      } catch (err) {
        setBannerError(err instanceof Error ? err.message : "\u751F\u6210\u793A\u4F8B Excel \u5931\u8D25");
      } finally {
        setLoading(false);
      }
    }, [applySnapshot, pathInput]);
    if (prefs.hidden) {
      const alertDotColor = hasFieldError || conflict ? "var(--stg-err-fg)" : stale ? "var(--stg-warn-border)" : hasDirty ? "var(--stg-accent)" : null;
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stg-root", "data-theme": prefs.resolvedTheme, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "button",
        {
          type: "button",
          className: "stg-peek",
          "data-interactive": "true",
          title: "\u5C55\u5F00\u4E8B\u4EF6\u5355\u524D\u53F0\u8C03\u5EA6\u53F0 (Alt+Shift+E)",
          onClick: () => handleToggleHidden(false),
          children: [
            alertDotColor && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-peek-dot", style: { background: alertDotColor } }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PeekLeftIcon, {})
          ]
        }
      ) });
    }
    let statusBtnState = "idle";
    let statusDotTone = "ok";
    let statusLabel = "\u5DF2\u4FDD\u5B58";
    if (loading) {
      statusDotTone = "busy";
      statusLabel = "\u52A0\u8F7D\u4E2D";
    } else if (hasSaving) {
      statusDotTone = "busy";
      statusLabel = "\u4FDD\u5B58\u4E2D";
    } else if (conflict) {
      statusBtnState = "error";
      statusDotTone = "warn";
      statusLabel = "\u6709\u51B2\u7A81";
    } else if (hasFieldError || bannerError) {
      statusBtnState = "error";
      statusDotTone = "err";
      statusLabel = "\u91CD\u8BD5\u4FDD\u5B58";
    } else if (hasDirty) {
      statusBtnState = "dirty";
      statusDotTone = "accent";
      statusLabel = `\u4FDD\u5B58(${dirtyEdits.length})`;
    } else if (globalSavedPulse) {
      statusBtnState = "saved";
      statusDotTone = "ok";
      statusLabel = "\u5DF2\u4FDD\u5B58";
    } else if (snapshot?.activeSheet) {
      statusDotTone = stale ? "warn" : "ok";
      statusLabel = snapshot.activeSheet;
    }
    const railBottomOffset = prefs.showCat && prefs.showPlayer ? 268 : prefs.showCat ? 192 : prefs.showPlayer ? 92 : 18;
    const rootVars = {
      "--stg-stage-width": `${stageWidth}px`,
      "--stg-rail-bottom": `${railBottomOffset}px`
    };
    const hoveredLight = prefs.trafficLights.find((l) => l.id === hoveredLightId) ?? null;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-root", "data-theme": prefs.resolvedTheme, style: rootVars, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-top-area", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-toolbar-shell", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
            "div",
            {
              className: "stg-toolbar",
              "data-interactive": "true",
              "data-active": String(settingsOpen || hasDirty || stale || hasFieldError),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: "stg-status-btn",
                    "data-state": statusBtnState,
                    title: hasDirty || hasFieldError ? "\u70B9\u51FB\u7ACB\u5373\u4FDD\u5B58\u4FEE\u6539\u5230 Excel" : "\u5931\u7126\u81EA\u52A8\u4FDD\u5B58 \xB7 \u60AC\u505C\u4E0B\u65B9\u5C55\u5F00\u5FEB\u6377\u7EA2\u7EFF\u706F",
                    onMouseEnter: () => setLightsHoverWithGrace(true),
                    onMouseLeave: () => setLightsHoverWithGrace(false),
                    onClick: () => {
                      if (hasDirty || hasFieldError) {
                        void saveAllDirty(false);
                      } else {
                        void checkStatus();
                      }
                    },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-dot", "data-tone": statusDotTone }),
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: statusLabel })
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: "stg-icon-btn",
                    title: stale ? "\u68C0\u6D4B\u5230\u786C\u76D8 Excel \u5DF2\u66F4\u65B0\uFF0C\u70B9\u51FB\u5237\u65B0" : "\u4ECE\u786C\u76D8\u5237\u65B0 Excel",
                    disabled: loading,
                    onClick: handleRefreshClick,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(RefreshIcon, { spinning: loading }),
                      stale && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-badge-dot" })
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "stg-icon-btn",
                    title: "\u5DE5\u4F5C\u8868\u3001\u6302\u4EF6\u4E0E\u5FEB\u6377\u8BBE\u7F6E",
                    onClick: () => setSettingsOpen((v) => !v),
                    children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(SettingsIcon, {})
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "stg-icon-btn",
                    title: "\u8D34\u8FB9\u6536\u8D77 (Alt+Shift+E)",
                    onClick: () => handleToggleHidden(true),
                    children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CollapseRightIcon, {})
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
            "div",
            {
              className: "stg-lights-dock",
              "data-interactive": "true",
              "data-expanded": lightsExpanded ? "true" : void 0,
              onMouseEnter: () => setLightsHoverWithGrace(true),
              onMouseLeave: () => setLightsHoverWithGrace(false),
              children: [
                hoveredLight && lightsExpanded && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-light-tip", children: hoveredLight.actionType === "hotkey" && hoveredLight.target ? `${hoveredLight.label} (${hoveredLight.target})` : hoveredLight.label }),
                prefs.trafficLights.map((light) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "stg-light-dot",
                    "data-color": light.id,
                    "aria-label": light.label,
                    title: light.target ? `${light.label} (${light.target}) \xB7 \u53F3\u952E\u81EA\u5B9A\u4E49` : `${light.label} \xB7 \u53F3\u952E\u81EA\u5B9A\u4E49`,
                    onMouseDown: (e) => e.preventDefault(),
                    onMouseEnter: () => setHoveredLightId(light.id),
                    onMouseLeave: () => setHoveredLightId((prev) => prev === light.id ? null : prev),
                    onContextMenu: (e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSettingsTab("shortcuts");
                      setSettingsOpen(true);
                    },
                    onClick: () => void handleExecuteTrafficLight(light),
                    children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TrafficLightGlyph, { actionType: light.actionType })
                  },
                  light.id
                ))
              ]
            }
          )
        ] }),
        confirmRefresh && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-banner", "data-interactive": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(WarnIcon, {}),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-banner-text", children: "\u5F53\u524D\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u5237\u65B0\u5C06\u4E22\u5F03\u672A\u843D\u76D8\u5185\u5BB9" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-banner-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "stg-mini-pill",
                "data-primary": "true",
                onClick: () => {
                  setConfirmRefresh(false);
                  void loadData(snapshot?.activeSheet ?? void 0, true);
                },
                children: "\u5237\u65B0"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "stg-mini-pill",
                onClick: () => setConfirmRefresh(false),
                children: "\u53D6\u6D88"
              }
            )
          ] })
        ] }),
        !confirmRefresh && (stale || conflict) && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-banner", "data-interactive": "true", "data-tone": conflict ? "error" : void 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(WarnIcon, {}),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-banner-text", children: conflict ? "\u786C\u76D8 Excel \u5DF2\u6709\u66F4\u65B0\uFF0C\u5B58\u5728\u672C\u5730\u4FEE\u6539\uFF0C\u81EA\u52A8\u4FDD\u5B58\u5DF2\u6682\u505C" : "\u68C0\u6D4B\u5230 Excel \u5DF2\u66F4\u65B0\uFF0C\u5F53\u524D\u975E\u6700\u65B0\u6570\u636E\uFF0C\u8BF7\u5148\u5237\u65B0" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-banner-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "stg-mini-pill",
                "data-primary": !conflict,
                onClick: () => void loadData(snapshot?.activeSheet ?? void 0, true),
                children: conflict ? "\u653E\u5F03\u5E76\u5237\u65B0" : "\u5237\u65B0"
              }
            ),
            conflict && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "stg-mini-pill",
                "data-primary": "true",
                onClick: () => void saveAllDirty(true),
                children: "\u8986\u76D6\u4FDD\u5B58"
              }
            )
          ] })
        ] }),
        bannerError && !conflict && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-banner", "data-interactive": "true", "data-tone": "error", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(WarnIcon, {}),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-banner-text", children: bannerError }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              className: "stg-mini-pill",
              onClick: () => setBannerError(null),
              children: "\u5173\u95ED"
            }
          )
        ] }),
        settingsOpen && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings", "data-interactive": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-title", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "\u8C03\u5EA6\u53F0\u8BBE\u7F6E\uFF08\u4E09\u7AEF\u5171\u4EAB Excel\uFF09" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "stg-mini-pill",
                onClick: () => setSettingsOpen(false),
                children: "\u5173\u95ED"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-tabs", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "stg-tab",
                "data-active": settingsTab === "general" ? "true" : void 0,
                onClick: () => setSettingsTab("general"),
                children: "\u8868\u683C\u4E0E\u6302\u4EF6"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "stg-tab",
                "data-active": settingsTab === "shortcuts" ? "true" : void 0,
                onClick: () => setSettingsTab("shortcuts"),
                children: "\u7EA2\u7EFF\u706F\u5FEB\u6377"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "stg-tab",
                "data-active": settingsTab === "todos" ? "true" : void 0,
                onClick: () => setSettingsTab("todos"),
                children: "\u5F85\u529E\u63D0\u9192"
              }
            )
          ] }),
          settingsTab === "general" && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-label", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
                  "\u5DE5\u4F5C\u8868\uFF08\u9ED8\u8BA4\u5339\u914D\u5F53\u65E5 ",
                  snapshot?.todaySheetName ?? "",
                  "\uFF09"
                ] }),
                snapshot && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
                  "\u5171 ",
                  snapshot.totalDataRows,
                  " \u6761 \xB7 \u5C55\u793A\u524D ",
                  snapshot.rows.length,
                  " \u6761"
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                "select",
                {
                  className: "stg-select",
                  value: snapshot?.activeSheet ?? "",
                  disabled: !snapshot || snapshot.sheets.length === 0,
                  onChange: (e) => void handleSwitchSheet(e.target.value),
                  children: [
                    !snapshot?.activeSheet && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "", children: "\u8BF7\u9009\u62E9\u5DE5\u4F5C\u8868..." }),
                    (snapshot?.sheets ?? []).map((name) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("option", { value: name, children: [
                      name,
                      name === snapshot?.todaySheetName ? "\uFF08\u4ECA\u65E5\uFF09" : ""
                    ] }, name))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stg-settings-label", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "\u672C\u5730 Excel \u6587\u4EF6\u8DEF\u5F84 (.xlsx)" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-input-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "input",
                  {
                    type: "text",
                    className: "stg-input",
                    value: pathInput,
                    placeholder: "\u4F8B\u5982 D:\\Tickets\\incidents.xlsx",
                    onChange: (e) => setPathInput(e.target.value),
                    onKeyDown: (e) => {
                      if (e.key === "Enter") void handleApplyPath();
                    }
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "stg-btn", onClick: () => void handleBrowseExcel(), children: "\u6D4F\u89C8..." }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "stg-btn",
                    "data-primary": "true",
                    onClick: () => void handleApplyPath(),
                    children: "\u5E94\u7528"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "div",
              {
                className: "stg-toggle-card",
                onClick: () => void window.stageApi.updatePrefs({ showCat: !prefs.showCat }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-toggle-meta", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-toggle-title", children: "\u663E\u793A\u952E\u76D8\u5C0F\u732B" }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-toggle-sub", children: "\u5C0F\u732B\u539F\u5730\u62CD\u952E\u76D8\u4E92\u52A8\uFF0C\u9762\u524D\u60AC\u6D6E\u5168\u606F\u5F85\u529E\u5C0F\u5361\uFF08\u70B9\u51FB\u5F39\u51FA\u5168\u606F\u5927\u5361\uFF09" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "stg-switch",
                      role: "switch",
                      "aria-checked": prefs.showCat,
                      "data-on": prefs.showCat ? "true" : void 0,
                      onClick: (e) => {
                        e.stopPropagation();
                        void window.stageApi.updatePrefs({ showCat: !prefs.showCat });
                      },
                      children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-switch-thumb" })
                    }
                  )
                ]
              }
            ),
            prefs.showCat && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-section", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stg-settings-label", children: "KuroCat \u684C\u5BA0\u76AE\u80A4\uFF08\u4E5F\u53EF\u53F3\u952E\u732B\u732B\u5FEB\u6377\u5207\u6362\uFF09" }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "select",
                {
                  className: "stg-select",
                  value: prefs.catSkin,
                  onChange: (e) => void window.stageApi.updatePrefs({ catSkin: e.target.value }),
                  children: SELECTABLE_KURO_CATS.map((skin) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: skin.id, children: (skin.emoji ? `${skin.emoji} ` : "") + skin.name }, skin.id))
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "div",
              {
                className: "stg-toggle-card",
                onClick: () => void window.stageApi.updatePrefs({ showPlayer: !prefs.showPlayer }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-toggle-meta", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-toggle-title", children: "\u663E\u793A\u6C34\u6EF4\u64AD\u653E\u5668" }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-toggle-sub", children: "\u6DB2\u6001\u6C34\u4F4D\u968F\u97F3\u91CF\u5347\u964D \xB7 \u6EDA\u8F6E\u8C03\u97F3\u91CF\uFF0C\u652F\u6301\u7F51\u9875\u97F3\u4E50\u767B\u5F55\u540E\u540E\u53F0\u64AD\u653E" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "stg-switch",
                      role: "switch",
                      "aria-checked": prefs.showPlayer,
                      "data-on": prefs.showPlayer ? "true" : void 0,
                      onClick: (e) => {
                        e.stopPropagation();
                        void window.stageApi.updatePrefs({ showPlayer: !prefs.showPlayer });
                      },
                      children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-switch-thumb" })
                    }
                  )
                ]
              }
            ),
            prefs.showPlayer && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-label", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "\u97F3\u4E50\u64AD\u653E\u6E90" }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
                    "\u60AC\u505C\u7403\u4F53\u6EDA\u8F6E\u8C03\u97F3\u91CF \xB7 ",
                    prefs.musicVolume,
                    "%"
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                  "select",
                  {
                    className: "stg-select",
                    value: prefs.musicSource,
                    onChange: (e) => void window.stageApi.updatePrefs({ musicSource: e.target.value }),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "smtc", children: "\u7CFB\u7EDF\u5A92\u4F53\u63A7\u5236 (Windows SMTC)" }),
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "local", children: "\u672C\u5730\u97F3\u4E50\u6587\u4EF6\u5939" }),
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "web", children: "\u7F51\u9875\u97F3\u4E50\u7F51\u7AD9\uFF08\u7403\u5185\u767B\u5F55\u540E\u53F0\u64AD\u653E\uFF09" })
                    ]
                  }
                )
              ] }),
              prefs.musicSource === "local" && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stg-settings-label", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "\u672C\u5730\u97F3\u4E50\u64AD\u653E\u6587\u4EF6\u5939" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-input-row", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "input",
                    {
                      type: "text",
                      className: "stg-input",
                      readOnly: true,
                      value: prefs.musicFolder || "\u672A\u9009\u62E9\u672C\u5730\u97F3\u4E50\u6587\u4EF6\u5939",
                      title: prefs.musicFolder
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "stg-btn", onClick: () => void window.stageApi.pickMusicFolder(), children: "\u9009\u62E9..." }),
                  prefs.musicFolder && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "stg-btn",
                      onClick: () => void window.stageApi.updatePrefs({ musicFolder: "", musicSource: "smtc" }),
                      children: "\u6E05\u9664"
                    }
                  )
                ] })
              ] }),
              prefs.musicSource === "web" && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stg-settings-label", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "\u97F3\u4E50\u7F51\u7AD9\u5730\u5740\uFF08\u767B\u5F55\u540E\u5173\u95ED\u7A97\u53E3\u5373\u5728\u7403\u5185\u540E\u53F0\u64AD\u653E\uFF09" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-input-row", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "input",
                    {
                      type: "text",
                      className: "stg-input",
                      value: webMusicUrlInput,
                      placeholder: "\u4F8B\u5982 https://music.163.com \u6216\u79C1\u4EBA\u97F3\u4E50\u7AD9",
                      onChange: (e) => setWebMusicUrlInput(e.target.value),
                      onKeyDown: (e) => {
                        if (e.key === "Enter") {
                          void window.stageApi.openWebMusicWindow(webMusicUrlInput.trim() || void 0);
                        }
                      }
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "stg-btn",
                      "data-primary": "true",
                      onClick: () => void window.stageApi.openWebMusicWindow(webMusicUrlInput.trim() || void 0),
                      children: "\u6253\u5F00\u767B\u5F55"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "stg-btn",
                      onClick: () => void window.stageApi.clearWebMusicSession(),
                      title: "\u6E05\u9664\u7F51\u9875\u97F3\u4E50 Cookie \u4E0E\u767B\u5F55\u72B6\u6001",
                      children: "\u6E05\u7F13\u5B58"
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-input-row", style: { justifyContent: "space-between", alignItems: "center" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { style: { fontSize: 11, color: "var(--stg-label-3)" }, children: [
                "\u5BBD ",
                stageWidth,
                "px \xB7 \u5FEB\u6377\u952E Alt+Shift+E"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "stg-btn", onClick: () => void handleCreateSample(), children: "\u751F\u6210\u793A\u4F8B\u8868" })
            ] })
          ] }),
          settingsTab === "shortcuts" && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            shortcutDrafts.map((item, idx) => {
              const needsTarget = item.actionType === "hotkey" || item.actionType === "url" || item.actionType === "path";
              const colorTitle = item.id === "red" ? "\u7EA2\u706F\uFF08\u5DE6\uFF09" : item.id === "yellow" ? "\u9EC4\u706F\uFF08\u4E2D\uFF09" : "\u7EFF\u706F\uFF08\u53F3\uFF09";
              return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-shortcut-card", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-shortcut-head", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-dot-sample", "data-color": item.id }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: colorTitle })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-input-row", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "input",
                    {
                      type: "text",
                      className: "stg-input",
                      style: { width: 112, flex: "none" },
                      value: item.label,
                      placeholder: "\u63D0\u793A\u540D\u79F0",
                      onChange: (e) => {
                        const next = [...shortcutDrafts];
                        next[idx] = { ...item, label: e.target.value };
                        setShortcutDrafts(next);
                      }
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                    "select",
                    {
                      className: "stg-select",
                      value: item.actionType,
                      onChange: (e) => {
                        const actionType = e.target.value;
                        const next = [...shortcutDrafts];
                        next[idx] = { ...item, actionType };
                        setShortcutDrafts(next);
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "hotkey", children: "\u89E6\u53D1\u5FEB\u6377\u952E\u7EC4\u5408" }),
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "url", children: "\u6253\u5F00\u7F51\u5740" }),
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "path", children: "\u6253\u5F00\u5E94\u7528/\u6587\u4EF6" }),
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "open-excel", children: "\u6253\u5F00\u5F53\u524D Excel" }),
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "settings", children: "\u6253\u5F00\u8BBE\u7F6E\u9762\u677F" }),
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "todos", children: "\u6253\u5F00\u5F85\u529E\u63D0\u9192" }),
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "refresh", children: "\u5237\u65B0\u8868\u683C\u6570\u636E" }),
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "toggle-hide", children: "\u8D34\u8FB9\u6536\u8D77\u7A97\u53E3" })
                      ]
                    }
                  )
                ] }),
                needsTarget && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-input-row", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "input",
                    {
                      type: "text",
                      className: "stg-input",
                      value: item.target,
                      placeholder: item.actionType === "hotkey" ? "\u6309\u4E0B\u5FEB\u6377\u952E\u5F55\u5236\u6216\u8F93\u5165\u5982 Win+Shift+S" : item.actionType === "url" ? "https://..." : "\u672C\u5730\u7A0B\u5E8F\u6216\u6587\u4EF6\u8DEF\u5F84",
                      onChange: (e) => {
                        const next = [...shortcutDrafts];
                        next[idx] = { ...item, target: e.target.value };
                        setShortcutDrafts(next);
                      },
                      onKeyDown: (e) => {
                        if (item.actionType !== "hotkey") return;
                        const recorded = formatRecordedHotkey(e);
                        if (!recorded) return;
                        e.preventDefault();
                        const next = [...shortcutDrafts];
                        next[idx] = { ...item, target: recorded };
                        setShortcutDrafts(next);
                      }
                    }
                  ),
                  item.actionType === "path" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "stg-btn",
                      onClick: async () => {
                        const picked = await window.stageApi.pickAnyFile();
                        if (!picked) return;
                        const next = [...shortcutDrafts];
                        next[idx] = { ...item, target: picked };
                        setShortcutDrafts(next);
                      },
                      children: "\u9009\u62E9"
                    }
                  )
                ] }),
                item.actionType === "hotkey" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stg-hotkey-chips", children: HOTKEY_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "stg-hotkey-chip",
                    "data-active": item.target === preset ? "true" : void 0,
                    onClick: () => {
                      const next = [...shortcutDrafts];
                      next[idx] = { ...item, target: preset };
                      setShortcutDrafts(next);
                    },
                    children: preset
                  },
                  preset
                )) })
              ] }, item.id);
            }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stg-settings-input-row", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "stg-btn",
                "data-primary": "true",
                onClick: handleSaveShortcuts,
                children: "\u4FDD\u5B58\u7EA2\u7EFF\u706F\u914D\u7F6E"
              }
            ) })
          ] }),
          settingsTab === "todos" && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-input-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "input",
                {
                  type: "text",
                  className: "stg-input",
                  value: settingsTodoInput,
                  placeholder: "\u6DFB\u52A0\u5F85\u529E\u63D0\u9192\u4E8B\u9879\uFF08\u56DE\u8F66\u65B0\u589E\uFF09...",
                  onChange: (e) => setSettingsTodoInput(e.target.value),
                  onKeyDown: (e) => {
                    if (e.key === "Enter" && settingsTodoInput.trim()) {
                      handleUpdateTodos([
                        ...prefs.todos,
                        { id: `todo-${Date.now().toString(36)}`, text: settingsTodoInput.trim().slice(0, 120), done: false }
                      ]);
                      setSettingsTodoInput("");
                    }
                  }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "button",
                {
                  type: "button",
                  className: "stg-btn",
                  "data-primary": "true",
                  onClick: () => {
                    if (!settingsTodoInput.trim()) return;
                    handleUpdateTodos([
                      ...prefs.todos,
                      { id: `todo-${Date.now().toString(36)}`, text: settingsTodoInput.trim().slice(0, 120), done: false }
                    ]);
                    setSettingsTodoInput("");
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PlusIcon, {})
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-todo-list", children: [
              prefs.todos.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stg-todo-empty", children: "\u6682\u65E0\u5F85\u529E\u63D0\u9192\u4E8B\u9879" }),
              prefs.todos.map((item) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-todo-row", "data-done": item.done ? "true" : void 0, children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "stg-todo-check",
                    "data-done": item.done ? "true" : void 0,
                    onClick: () => handleUpdateTodos(prefs.todos.map((t2) => t2.id === item.id ? { ...t2, done: !t2.done } : t2)),
                    children: item.done && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CheckIcon, {})
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-todo-text", title: item.text, children: item.text }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "stg-bubble-icon-btn",
                    onClick: () => handleUpdateTodos(prefs.todos.filter((t2) => t2.id !== item.id)),
                    children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TrashIcon, {})
                  }
                )
              ] }, item.id))
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-settings-input-row", style: { justifyContent: "space-between", alignItems: "center" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                "select",
                {
                  className: "stg-select",
                  style: { width: 154 },
                  value: prefs.todoIntervalMinutes,
                  onChange: (e) => handleUpdateTodos([...prefs.todos], Number(e.target.value)),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: 60, children: "\u6BCF 60 \u5206\u949F\u81EA\u52A8\u8F6E\u64AD" }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: 30, children: "\u6BCF 30 \u5206\u949F\u81EA\u52A8\u8F6E\u64AD" }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: 15, children: "\u6BCF 15 \u5206\u949F\u81EA\u52A8\u8F6E\u64AD" }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: 120, children: "\u6BCF 120 \u5206\u949F\u81EA\u52A8\u8F6E\u64AD" }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: 0, children: "\u4EC5\u624B\u52A8\u5207\u6362" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "button",
                {
                  type: "button",
                  className: "stg-btn",
                  disabled: !prefs.showCat,
                  title: prefs.showCat ? "\u5F39\u51FA\u9762\u524D\u5168\u606F\u5F85\u529E\u5C4F\u5E55" : "\u8BF7\u5148\u5728\u300C\u8868\u683C\u4E0E\u6302\u4EF6\u300D\u5F00\u542F\u952E\u76D8\u5C0F\u732B",
                  onClick: () => {
                    setSettingsOpen(false);
                    setBubblePreviewSignal((s) => s + 1);
                    setActiveRowNumber(null);
                    setTodoStageOpen(true);
                  },
                  children: "\u5F39\u51FA\u5168\u606F\u5C4F\u5E55"
                }
              )
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-rail-wrap", children: [
        snapshot && (!snapshot.exists || snapshot.rows.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-empty-card", "data-interactive": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { children: snapshot.error ?? `\u5DE5\u4F5C\u8868 "${snapshot.activeSheet ?? ""}" \u6682\u65E0\u4E8B\u4EF6\u5355\u6570\u636E` }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-banner-actions", children: [
            !snapshot.exists && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "stg-btn",
                "data-primary": "true",
                onClick: () => void handleCreateSample(),
                children: "\u751F\u6210\u793A\u4F8B Excel"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "stg-btn",
                onClick: () => setSettingsOpen(true),
                children: "\u6253\u5F00\u8BBE\u7F6E"
              }
            )
          ] })
        ] }),
        (snapshot?.rows ?? []).map((row2, idx) => {
          const isActive = activeRowNumber === row2.rowNumber;
          const isHovered = hoveredRow === row2.rowNumber;
          const rowSla = getRowSla(row2);
          const rowHasDirty = row2.cells.some((cellVal, colOffset) => {
            const k = cellKey(row2.rowNumber, colOffset + 2);
            return Object.hasOwn(drafts, k) && drafts[k] !== cellVal;
          });
          const badgeTone = rowSla ? rowSla.tone : rowHasDirty ? "accent" : getStatusTone(row2);
          const previewText = row2.cells.find((c) => c.trim() !== "") ?? "\uFF08\u70B9\u51FB\u5C55\u5F00\u7F16\u8F91\u8BE6\u60C5\uFF09";
          const hoverTip = rowSla ? `${row2.idText}
${previewText}
SLA: ${rowSla.label}` : `${row2.idText}
${previewText}`;
          return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
            "div",
            {
              className: "stg-mini-card",
              "data-interactive": "true",
              "data-active": isActive ? "true" : void 0,
              "data-hovered": isHovered ? "true" : void 0,
              onMouseEnter: () => handleRailMouseEnter(row2.rowNumber),
              onMouseLeave: () => handleRailMouseLeave(row2.rowNumber),
              onClick: () => handleSelectStage(row2.rowNumber),
              title: isHovered ? void 0 : hoverTip,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "span",
                  {
                    className: "stg-corner-badge",
                    "data-tone": badgeTone,
                    title: rowSla ? `SLA: ${rowSla.label}` : void 0,
                    children: idx + 1
                  }
                ),
                isHovered && rowSla && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-mini-sla", "data-tone": rowSla.tone, children: rowSla.shortLabel }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-mini-top", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-mini-id", children: isHovered || isActive ? row2.idText : shortenTicketId(row2.idText) }),
                  row2.hyperlink && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-mini-link", title: "\u5305\u542B\u8D85\u94FE\u63A5", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ExternalLinkIcon, {}) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stg-mini-preview", children: previewText })
              ]
            },
            row2.rowNumber
          );
        })
      ] }),
      activeRow && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "div",
        {
          className: "stg-stage-card",
          "data-interactive": "true",
          "data-resizing": resizing ? "true" : void 0,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "div",
              {
                className: "stg-resize-handle",
                title: "\u5DE6\u53F3\u62D6\u62FD\u8C03\u6574\u5361\u7247\u5BBD\u5EA6",
                onPointerDown: handleStartResize
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-stage-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "span",
                {
                  className: "stg-dot",
                  "data-tone": getRowSla(activeRow)?.tone ?? (activeRow.cells.some((c, i) => {
                    const k = cellKey(activeRow.rowNumber, i + 2);
                    return Object.hasOwn(drafts, k) && drafts[k] !== c;
                  }) ? "accent" : getStatusTone(activeRow))
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-stage-id", title: activeRow.idText, children: activeRow.idText }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                "button",
                {
                  type: "button",
                  className: "stg-open-link",
                  disabled: !activeRow.hyperlink,
                  title: activeRow.hyperlink ?? "\u8BE5\u4E8B\u4EF6\u5355\u672A\u914D\u7F6E\u8D85\u94FE\u63A5",
                  onClick: (e) => handleOpenHyperlink(e, activeRow.hyperlink),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ExternalLinkIcon, {}),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "\u6253\u5F00" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "button",
                {
                  type: "button",
                  className: "stg-icon-btn",
                  title: "\u5173\u95ED\u5F53\u524D\u524D\u53F0\u5361\u7247",
                  onClick: () => {
                    if (document.activeElement instanceof HTMLTextAreaElement) {
                      document.activeElement.blur();
                    }
                    setActiveRowNumber(null);
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CloseIcon, {})
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stg-stage-form", children: (() => {
              const hasCategoryPair = categoryColOffset >= 0 && subCategoryColOffset >= 0;
              const firstCategoryOffset = hasCategoryPair ? Math.min(categoryColOffset, subCategoryColOffset) : -1;
              const secondCategoryOffset = hasCategoryPair ? Math.max(categoryColOffset, subCategoryColOffset) : -1;
              const renderCategoryDropdown = (offset, isParent) => {
                const colIndex = offset + 2;
                const key = cellKey(activeRow.rowNumber, colIndex);
                const headerName = snapshot?.headers[colIndex - 1] ?? (isParent ? "\u670D\u52A1\u5206\u7C7B" : "\u670D\u52A1\u5B50\u5206\u7C7B");
                const value = getCellDisplayValue(activeRow, offset);
                const status = fieldStatus[key];
                const errText = fieldErrors[key];
                const flash = status === "saved" || status === "error" ? status : void 0;
                const parentValue = categoryColOffset >= 0 ? getCellDisplayValue(activeRow, categoryColOffset).trim() : "";
                const baseOptions = isParent ? Object.keys(categoryOptions) : parentValue ? categoryOptions[parentValue] ?? [] : [];
                const optionList = value.trim() !== "" && !baseOptions.includes(value.trim()) ? [value.trim(), ...baseOptions] : baseOptions;
                return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-field", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-field-head", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-field-label", title: headerName, children: headerName }),
                    status === "saving" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-field-state", "data-state": "saving", children: "\u4FDD\u5B58\u4E2D..." }),
                    status === "saved" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-field-state", "data-state": "saved", children: "\u5DF2\u4FDD\u5B58" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                    "select",
                    {
                      className: "stg-select",
                      "aria-label": headerName,
                      "data-flash": flash,
                      disabled: !isParent && !parentValue,
                      value: value.trim(),
                      onChange: (e) => {
                        const nextVal = e.target.value;
                        if (isParent) {
                          const nextSubs = categoryOptions[nextVal] ?? [];
                          const subColIdx = subCategoryColOffset + 2;
                          const subKey = cellKey(activeRow.rowNumber, subColIdx);
                          const curSub = subCategoryColOffset >= 0 ? getCellDisplayValue(activeRow, subCategoryColOffset).trim() : "";
                          const resetSub = subCategoryColOffset >= 0 && curSub !== "" && !nextSubs.includes(curSub);
                          setDrafts((prev) => ({
                            ...prev,
                            [key]: nextVal,
                            ...resetSub ? { [subKey]: "" } : {}
                          }));
                          const edits = [{ rowNumber: activeRow.rowNumber, colIndex, value: nextVal }];
                          if (resetSub) {
                            edits.push({ rowNumber: activeRow.rowNumber, colIndex: subColIdx, value: "" });
                          }
                          void saveEditsBatch(edits);
                        } else {
                          setDrafts((prev) => ({ ...prev, [key]: nextVal }));
                          void saveCell(activeRow.rowNumber, colIndex, nextVal, false);
                        }
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "", children: isParent ? "\u9009\u62E9\u670D\u52A1\u5206\u7C7B..." : parentValue ? "\u9009\u62E9\u670D\u52A1\u5B50\u5206\u7C7B..." : "\u8BF7\u5148\u9009\u670D\u52A1\u5206\u7C7B" }),
                        optionList.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: opt, children: opt }, opt))
                      ]
                    }
                  ),
                  errText && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-field-error", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: errText }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "stg-retry-link",
                        onClick: () => void saveCell(activeRow.rowNumber, colIndex, value, conflict),
                        children: conflict ? "\u5F3A\u5236\u8986\u76D6" : "\u91CD\u8BD5"
                      }
                    )
                  ] })
                ] }, key);
              };
              return activeRow.cells.map((cellValue, colOffset) => {
                if (hasCategoryPair && colOffset === secondCategoryOffset) {
                  return null;
                }
                if (hasCategoryPair && colOffset === firstCategoryOffset) {
                  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-field-pair", children: [
                    renderCategoryDropdown(categoryColOffset, true),
                    renderCategoryDropdown(subCategoryColOffset, false)
                  ] }, `cat-pair-${activeRow.rowNumber}`);
                }
                const colIndex = colOffset + 2;
                const key = cellKey(activeRow.rowNumber, colIndex);
                const headerName = snapshot?.headers[colIndex - 1] ?? `\u5217 ${colIndex}`;
                const value = Object.hasOwn(drafts, key) ? drafts[key] : cellValue;
                const status = fieldStatus[key];
                const errText = fieldErrors[key];
                const flash = status === "saved" || status === "error" ? status : void 0;
                const cellSla = colOffset === slaColOffset ? evaluateSla(value, nowDate) : null;
                return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-field", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-field-head", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-field-label", title: headerName, children: headerName }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
                      cellSla && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-sla-pill", "data-tone": cellSla.tone, children: cellSla.label }),
                      status === "saving" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-field-state", "data-state": "saving", children: "\u4FDD\u5B58\u4E2D..." }),
                      status === "saved" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "stg-field-state", "data-state": "saved", children: "\u5DF2\u4FDD\u5B58" })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    AutoTextarea,
                    {
                      ariaLabel: headerName,
                      value,
                      flash,
                      placeholder: `\u8F93\u5165${headerName}...`,
                      onChange: (nextVal) => {
                        setDrafts((prev) => ({ ...prev, [key]: nextVal }));
                        if (fieldStatus[key] === "error") {
                          setFieldStatus((prev) => {
                            const copy = { ...prev };
                            delete copy[key];
                            return copy;
                          });
                        }
                      },
                      onBlur: (currentVal) => {
                        void saveCell(activeRow.rowNumber, colIndex, currentVal, false);
                      },
                      onKeyDown: (e) => {
                        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
                          e.preventDefault();
                          void saveCell(activeRow.rowNumber, colIndex, e.currentTarget.value, false);
                        } else if (e.key === "Escape") {
                          e.currentTarget.blur();
                          setActiveRowNumber(null);
                        }
                      }
                    }
                  ),
                  errText && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "stg-field-error", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: errText }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "stg-retry-link",
                        onClick: () => void saveCell(activeRow.rowNumber, colIndex, value, conflict),
                        children: conflict ? "\u5F3A\u5236\u8986\u76D6" : "\u91CD\u8BD5"
                      }
                    )
                  ] })
                ] }, key);
              });
            })() })
          ]
        },
        activeRow.rowNumber
      ),
      prefs.showCat && todoStageOpen && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        HoloTodoStageCard,
        {
          todos: prefs.todos,
          todoIntervalMinutes: prefs.todoIntervalMinutes,
          selectedTodoIndex,
          onSelectTodoIndex: setSelectedTodoIndex,
          onUpdateTodos: handleUpdateTodos,
          onClose: () => setTodoStageOpen(false)
        }
      ),
      prefs.showCat && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        BongoCatWidget,
        {
          todos: prefs.todos,
          todoIntervalMinutes: prefs.todoIntervalMinutes,
          playerVisible: prefs.showPlayer,
          stageOpen: todoStageOpen,
          selectedTodoIndex,
          previewSignal: bubblePreviewSignal,
          catSkin: prefs.catSkin,
          resolvedTheme: prefs.resolvedTheme,
          onChangeCatSkin: (nextId) => void window.stageApi.updatePrefs({ catSkin: nextId }),
          onSelectTodoIndex: setSelectedTodoIndex,
          onToggleStage: handleToggleTodoStage
        }
      ),
      prefs.showPlayer && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        SiriMusicOrb,
        {
          musicSource: prefs.musicSource,
          musicWebUrl: prefs.musicWebUrl,
          musicVolume: prefs.musicVolume
        }
      )
    ] });
  }

  // src/renderer/styles.ts
  var STAGE_CSS = `
html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  background: transparent !important;
  overflow: hidden;
  user-select: none;
}

.stg-root {
  position: relative;
  width: 100%;
  height: 100%;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 13px;
  line-height: 1.4;
  color: var(--stg-label-1);

  --stg-glass-bg: rgba(250, 252, 255, 0.84);
  --stg-rail-glass: rgba(252, 253, 255, 0.82);
  --stg-rail-hover-glass: rgba(255, 255, 255, 0.94);
  --stg-input-bg: rgba(255, 255, 255, 0.92);
  --stg-input-hover-bg: rgba(243, 245, 249, 0.96);
  --stg-rim: rgba(255, 255, 255, 0.72);
  --stg-border: rgba(15, 23, 42, 0.14);
  --stg-border-soft: rgba(15, 23, 42, 0.08);
  --stg-border-input: rgba(15, 23, 42, 0.16);
  --stg-accent: rgb(56, 114, 230);
  --stg-label-1: rgb(15, 17, 21);
  --stg-label-2: rgb(88, 94, 102);
  --stg-label-3: rgb(129, 135, 144);
  --stg-hover-fill: rgba(15, 23, 42, 0.06);
  --stg-warn-fg: rgb(176, 92, 10);
  --stg-warn-bg: rgba(254, 245, 231, 0.95);
  --stg-warn-border: rgb(245, 158, 11);
  --stg-ok-fg: rgb(22, 163, 74);
  --stg-err-fg: rgb(220, 38, 38);
  --stg-err-bg: rgba(239, 68, 68, 0.10);
  --stg-shadow-rail: -8px 10px 24px rgba(15, 23, 42, 0.18), -2px 3px 8px rgba(15, 23, 42, 0.08);
  --stg-shadow-rail-hover: -14px 16px 34px rgba(15, 23, 42, 0.24), -3px 5px 12px rgba(15, 23, 42, 0.10);
  --stg-shadow-stage: -18px 26px 64px rgba(15, 23, 42, 0.24), -4px 8px 20px rgba(15, 23, 42, 0.10);
  --stg-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.stg-root,
.stg-root * {
  box-sizing: border-box;
}

.stg-root[data-theme='dark'] {
  --stg-glass-bg: rgba(34, 36, 42, 0.86);
  --stg-rail-glass: rgba(40, 42, 48, 0.80);
  --stg-rail-hover-glass: rgba(50, 52, 60, 0.94);
  --stg-input-bg: rgba(22, 23, 28, 0.92);
  --stg-input-hover-bg: rgba(44, 46, 54, 0.95);
  --stg-rim: rgba(255, 255, 255, 0.18);
  --stg-border: rgba(255, 255, 255, 0.16);
  --stg-border-soft: rgba(255, 255, 255, 0.10);
  --stg-border-input: rgba(255, 255, 255, 0.20);
  --stg-accent: rgb(110, 166, 255);
  --stg-label-1: rgb(245, 246, 249);
  --stg-label-2: rgb(194, 199, 208);
  --stg-label-3: rgb(146, 152, 164);
  --stg-hover-fill: rgba(255, 255, 255, 0.09);
  --stg-warn-fg: rgb(251, 191, 36);
  --stg-warn-bg: rgba(92, 56, 10, 0.92);
  --stg-warn-border: rgba(245, 158, 11, 0.65);
  --stg-err-fg: rgb(248, 113, 113);
  --stg-err-bg: rgba(127, 29, 29, 0.42);
  --stg-shadow-rail: -10px 12px 28px rgba(0, 0, 0, 0.48), -2px 4px 10px rgba(0, 0, 0, 0.28);
  --stg-shadow-rail-hover: -16px 20px 40px rgba(0, 0, 0, 0.60), -4px 6px 14px rgba(0, 0, 0, 0.34);
  --stg-shadow-stage: -20px 28px 68px rgba(0, 0, 0, 0.65), -4px 8px 22px rgba(0, 0, 0, 0.36);
}

/* Hidden Zen Peek ear */
.stg-peek {
  pointer-events: auto;
  position: fixed;
  top: 44px;
  right: 0;
  width: 18px;
  height: 48px;
  padding: 0;
  border: 1px solid var(--stg-border);
  border-right: none;
  border-radius: 11px 0 0 11px;
  background: var(--stg-rail-glass);
  backdrop-filter: blur(20px) saturate(180%);
  color: var(--stg-label-2);
  box-shadow: var(--stg-shadow-rail);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0.72;
  transition: width 180ms var(--stg-ease), opacity 180ms ease;
}

.stg-peek:hover {
  width: 26px;
  opacity: 1;
  color: var(--stg-label-1);
}

.stg-peek-dot {
  position: absolute;
  top: 6px;
  left: 4px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

/* Top Floating Control Pill + macOS Traffic Lights Bar */
.stg-top-area {
  position: fixed;
  top: 10px;
  right: 10px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
  z-index: 46;
  pointer-events: none;
}

.stg-toolbar-shell {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  pointer-events: none;
}

.stg-toolbar {
  position: relative;
  z-index: 2;
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 30px;
  padding: 0 7px 0 9px;
  border-radius: 12px;
  border: 1px solid var(--stg-border);
  background: var(--stg-glass-bg);
  backdrop-filter: blur(22px) saturate(180%);
  box-shadow: var(--stg-shadow-rail), inset 0 1px 0 var(--stg-rim);
  opacity: 0.90;
  transition: opacity 160ms ease, transform 180ms var(--stg-ease);
}

.stg-toolbar:hover,
.stg-toolbar[data-active='true'] {
  opacity: 1;
}

/* Left-docked 3 separated traffic lights tucked directly under the 20261128 control */
.stg-lights-dock {
  position: relative;
  z-index: 1;
  margin-left: 11px;
  margin-top: -5px;
  padding: 2px 6px 10px 4px;
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: gap 220ms var(--stg-ease);
}

.stg-lights-dock[data-expanded='true'] {
  gap: 9px;
  padding-bottom: 16px;
}

.stg-light-dot {
  position: relative;
  width: 12px;
  height: 12px;
  padding: 0;
  border: none;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: rgba(15, 23, 42, 0.78);
  transform: translateY(-2px) scale(0.84);
  opacity: 0.92;
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.45), 0 1px 3px rgba(0, 0, 0, 0.24);
  transition:
    transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 160ms ease,
    box-shadow 180ms ease,
    filter 140ms ease;
}

.stg-light-dot:nth-of-type(1) { transition-delay: 0ms; }
.stg-light-dot:nth-of-type(2) { transition-delay: 35ms; }
.stg-light-dot:nth-of-type(3) { transition-delay: 70ms; }

.stg-light-dot[data-color='red'] { background: linear-gradient(145deg, #ff6d66, #ff453a); }
.stg-light-dot[data-color='yellow'] { background: linear-gradient(145deg, #ffd252, #f5b301); }
.stg-light-dot[data-color='green'] { background: linear-gradient(145deg, #3bd653, #24b33b); }

.stg-light-dot svg {
  opacity: 0;
  transition: opacity 140ms ease;
}

.stg-lights-dock[data-expanded='true'] .stg-light-dot {
  transform: translateY(10px) scale(1.08);
  opacity: 1;
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.52), 0 4px 10px rgba(0, 0, 0, 0.28);
}

.stg-lights-dock[data-expanded='true'] .stg-light-dot svg {
  opacity: 0.92;
}

.stg-lights-dock[data-expanded='true'] .stg-light-dot:hover {
  transform: translateY(10px) scale(1.24);
  filter: brightness(1.08);
  transition-delay: 0ms;
}

.stg-light-tip {
  position: absolute;
  right: calc(100% + 6px);
  top: 15px;
  transform: translateY(-50%);
  pointer-events: none;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--stg-border);
  background: var(--stg-glass-bg);
  backdrop-filter: blur(16px);
  color: var(--stg-label-1);
  font-size: 10.5px;
  font-weight: 500;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
}

.stg-status-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 7px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--stg-label-2);
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, color 140ms ease;
}

.stg-status-btn:hover {
  background: var(--stg-hover-fill);
  color: var(--stg-label-1);
}

.stg-status-btn[data-state='dirty'] {
  background: rgba(56, 114, 230, 0.15);
  color: var(--stg-accent);
}

.stg-status-btn[data-state='error'] {
  background: var(--stg-err-bg);
  color: var(--stg-err-fg);
}

.stg-status-btn[data-state='saved'] {
  color: var(--stg-ok-fg);
}

.stg-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex: none;
  background: var(--stg-label-3);
}

.stg-dot[data-tone='ok'] { background: var(--stg-ok-fg); }
.stg-dot[data-tone='busy'] { background: var(--stg-accent); animation: stg-pulse 1s infinite ease-in-out; }
.stg-dot[data-tone='warn'] { background: var(--stg-warn-border); }
.stg-dot[data-tone='err'] { background: var(--stg-err-fg); }
.stg-dot[data-tone='accent'] { background: var(--stg-accent); }

@keyframes stg-pulse {
  0%, 100% { opacity: 0.45; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1.12); }
}

.stg-icon-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--stg-label-2);
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;
}

.stg-icon-btn:hover {
  background: var(--stg-hover-fill);
  color: var(--stg-label-1);
}

.stg-badge-dot {
  position: absolute;
  top: 3px;
  right: 3px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--stg-warn-border);
}

.stg-spin {
  animation: stg-spin 0.8s linear infinite;
}

@keyframes stg-spin {
  to { transform: rotate(360deg); }
}

/* Alert & Conflict Banner */
.stg-banner {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 11px;
  max-width: 360px;
  border-radius: 11px;
  border: 1px solid var(--stg-warn-border);
  background: var(--stg-warn-bg);
  backdrop-filter: blur(20px) saturate(170%);
  color: var(--stg-warn-fg);
  font-size: 11.5px;
  line-height: 1.35;
  box-shadow: var(--stg-shadow-rail);
}

.stg-banner[data-tone='error'] {
  border-color: var(--stg-err-fg);
  background: var(--stg-glass-bg);
  color: var(--stg-err-fg);
}

.stg-banner-text {
  flex: 1;
  min-width: 0;
}

.stg-banner-actions {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
}

.stg-mini-pill {
  height: 21px;
  padding: 0 8px;
  border: 1px solid currentColor;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}

.stg-mini-pill:hover {
  background: var(--stg-hover-fill);
}

.stg-mini-pill[data-primary='true'] {
  background: var(--stg-accent);
  border-color: var(--stg-accent);
  color: #fff;
}

/* Settings Popover */
.stg-settings {
  pointer-events: auto;
  width: 368px;
  max-height: calc(100vh - 96px);
  overflow-y: auto;
  padding: 13px 14px;
  border-radius: 14px;
  border: 1px solid var(--stg-border);
  background: var(--stg-glass-bg);
  backdrop-filter: blur(26px) saturate(185%);
  box-shadow: var(--stg-shadow-stage), inset 0 1px 0 var(--stg-rim);
  display: flex;
  flex-direction: column;
  gap: 10px;
  scrollbar-width: thin;
}

.stg-settings-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  font-weight: 600;
}

.stg-tabs {
  display: flex;
  gap: 4px;
  padding: 3px;
  border-radius: 9px;
  background: var(--stg-hover-fill);
}

.stg-tab {
  flex: 1;
  height: 25px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--stg-label-2);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;
}

.stg-tab[data-active='true'] {
  background: var(--stg-input-bg);
  color: var(--stg-label-1);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
}

.stg-settings-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stg-settings-label {
  font-size: 11px;
  color: var(--stg-label-2);
  display: flex;
  justify-content: space-between;
}

.stg-settings-input-row {
  display: flex;
  gap: 6px;
}

.stg-toggle-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 10px;
  border-radius: 9px;
  border: 1px solid var(--stg-border-soft);
  background: var(--stg-hover-fill);
  cursor: pointer;
}

.stg-toggle-meta {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.stg-toggle-title {
  font-size: 12px;
  font-weight: 500;
  color: var(--stg-label-1);
}

.stg-toggle-sub {
  font-size: 10.5px;
  color: var(--stg-label-3);
}

.stg-switch {
  position: relative;
  width: 34px;
  height: 19px;
  border-radius: 999px;
  border: none;
  padding: 0;
  flex: none;
  cursor: pointer;
  background: var(--stg-border-input);
  transition: background 160ms ease;
}

.stg-switch[data-on='true'] {
  background: var(--stg-accent);
}

.stg-switch-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28);
  transition: transform 160ms var(--stg-ease);
}

.stg-switch[data-on='true'] .stg-switch-thumb {
  transform: translateX(15px);
}

.stg-shortcut-card {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 8px 9px;
  border-radius: 9px;
  border: 1px solid var(--stg-border-soft);
  background: var(--stg-hover-fill);
}

.stg-shortcut-head {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  color: var(--stg-label-2);
}

.stg-dot-sample {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex: none;
}

.stg-dot-sample[data-color='red'] { background: #ff5f57; }
.stg-dot-sample[data-color='yellow'] { background: #febc2e; }
.stg-dot-sample[data-color='green'] { background: #28c840; }

.stg-hotkey-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.stg-hotkey-chip {
  height: 20px;
  padding: 0 6px;
  border-radius: 5px;
  border: 1px solid var(--stg-border);
  background: var(--stg-input-bg);
  color: var(--stg-label-2);
  font-family: inherit;
  font-size: 10px;
  cursor: pointer;
}

.stg-hotkey-chip:hover {
  border-color: var(--stg-accent);
  color: var(--stg-label-1);
}

.stg-hotkey-chip[data-active='true'] {
  border-color: var(--stg-accent);
  background: rgba(56, 114, 230, 0.16);
  color: var(--stg-accent);
  font-weight: 600;
}

.stg-input,
.stg-select {
  width: 100%;
  min-width: 0;
  height: 28px;
  padding: 0 8px;
  border: 1px solid var(--stg-border-input);
  border-radius: 7px;
  background: var(--stg-input-bg);
  color: var(--stg-label-1);
  font-family: inherit;
  font-size: 12px;
  outline: none;
}

.stg-input:focus,
.stg-select:focus {
  box-shadow: 0 0 0 2px rgba(56, 114, 230, 0.25);
  border-color: var(--stg-accent);
}

.stg-btn {
  height: 28px;
  padding: 0 10px;
  border: 1px solid var(--stg-border-input);
  border-radius: 7px;
  background: var(--stg-input-bg);
  color: var(--stg-label-1);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.stg-btn:hover {
  background: var(--stg-hover-fill);
}

.stg-btn[data-primary='true'] {
  background: var(--stg-accent);
  border-color: var(--stg-accent);
  color: #fff;
}

/* =========================================================
 * iPadOS Stage Manager Right-Edge 3D Rail
 * ========================================================= */
.stg-rail-wrap {
  position: fixed;
  top: 76px;
  right: 0;
  bottom: var(--stg-rail-bottom, 180px);
  width: 304px;
  padding: 8px 12px 18px 16px;
  overflow-y: auto;
  overflow-x: visible;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 7px;
  pointer-events: none;
  perspective: 920px;
  perspective-origin: 100% 50%;
  scrollbar-width: none;
}

.stg-rail-wrap::-webkit-scrollbar {
  display: none;
}

.stg-mini-card {
  pointer-events: auto;
  position: relative;
  flex: none;
  width: 106px;
  min-height: 44px;
  padding: 6px 9px 6px 14px;
  border-radius: 13px;
  border: 1px solid var(--stg-border);
  background: var(--stg-rail-glass);
  backdrop-filter: blur(22px) saturate(185%);
  box-shadow: var(--stg-shadow-rail), inset 0 1px 0 var(--stg-rim);
  transform-origin: right center;
  transform: rotateY(-20deg) translateZ(0);
  transform-style: preserve-3d;
  overflow: visible;
  cursor: pointer;
  opacity: 0.88;
  transition:
    transform 230ms var(--stg-ease),
    width 230ms var(--stg-ease),
    background 160ms ease,
    box-shadow 230ms var(--stg-ease),
    opacity 160ms ease,
    border-color 160ms ease;
}

.stg-mini-card[data-hovered='true'] {
  width: 192px;
  background: var(--stg-rail-hover-glass);
  transform: translateX(-16px) rotateY(-4deg) scale(1.06);
  box-shadow: var(--stg-shadow-rail-hover), inset 0 1px 0 var(--stg-rim);
  opacity: 1;
  z-index: 25;
}

.stg-mini-card[data-active='true'] {
  border-color: var(--stg-accent);
  background: var(--stg-rail-hover-glass);
  transform: translateX(-8px) rotateY(-8deg);
  box-shadow: 0 0 0 1.5px var(--stg-accent), var(--stg-shadow-rail-hover);
  opacity: 1;
  z-index: 20;
}

.stg-mini-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}

.stg-mini-id {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--stg-label-1);
}

.stg-mini-link {
  flex: none;
  color: var(--stg-accent);
  display: inline-flex;
  opacity: 0.85;
}

.stg-mini-preview {
  margin-top: 3px;
  font-size: 10.5px;
  line-height: 1.3;
  color: var(--stg-label-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stg-mini-card[data-hovered='true'] .stg-mini-preview {
  white-space: normal;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

/* iPad Stage Manager bottom-left corner app-icon badge */
.stg-corner-badge {
  position: absolute;
  left: -6px;
  bottom: -4px;
  width: 19px;
  height: 19px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 9.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #fff;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.35);
}

.stg-corner-badge[data-tone='err'] { background: linear-gradient(135deg, #f43f5e, #dc2626); }
.stg-corner-badge[data-tone='warn'] { background: linear-gradient(135deg, #fbbf24, #d97706); }
.stg-corner-badge[data-tone='ok'] { background: linear-gradient(135deg, #34d399, #16a34a); }
.stg-corner-badge[data-tone='accent'] { background: linear-gradient(135deg, #60a5fa, #3b6fe0); }

/* Hovered mini-card SLA remaining working hours pill beside corner badge */
.stg-mini-sla {
  position: absolute;
  left: 17px;
  bottom: -5px;
  height: 16px;
  padding: 0 5px;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 9.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: #fff;
  pointer-events: none;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.35);
}

.stg-mini-sla[data-tone='err'] { background: linear-gradient(135deg, #f43f5e, #dc2626); }
.stg-mini-sla[data-tone='warn'] { background: linear-gradient(135deg, #fbbf24, #d97706); }
.stg-mini-sla[data-tone='ok'] { background: linear-gradient(135deg, #34d399, #16a34a); }

/* =========================================================
 * Foreground "On Stage" Floating Card
 * ========================================================= */
.stg-stage-card {
  pointer-events: auto;
  position: fixed;
  top: 76px;
  right: 132px;
  width: var(--stg-stage-width, 344px);
  max-height: calc(100vh - 96px);
  border-radius: 18px;
  border: 1px solid var(--stg-border);
  background: var(--stg-glass-bg);
  backdrop-filter: blur(28px) saturate(190%);
  box-shadow: var(--stg-shadow-stage), inset 0 1px 0 var(--stg-rim);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 35;
  animation: stg-stage-in 240ms var(--stg-ease);
}

@keyframes stg-stage-in {
  from {
    opacity: 0;
    transform: translateX(22px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}

.stg-resize-handle {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 7px;
  cursor: ew-resize;
  z-index: 10;
  touch-action: none;
}

.stg-resize-handle:hover::after,
.stg-stage-card[data-resizing='true'] .stg-resize-handle::after {
  content: '';
  position: absolute;
  left: 2px;
  top: 20px;
  bottom: 20px;
  width: 2.5px;
  border-radius: 2px;
  background: var(--stg-accent);
  opacity: 0.7;
}

.stg-stage-head {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 8px 10px 8px 14px;
  border-bottom: 1px solid var(--stg-border-soft);
}

.stg-stage-id {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--stg-label-1);
  user-select: text;
  cursor: text;
}

.stg-open-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 24px;
  padding: 0 9px;
  border: none;
  border-radius: 7px;
  background: rgba(56, 114, 230, 0.14);
  color: var(--stg-accent);
  font-family: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.stg-open-link:hover:not(:disabled) {
  background: rgba(56, 114, 230, 0.24);
}

.stg-open-link:disabled {
  background: transparent;
  color: var(--stg-label-3);
  opacity: 0.45;
  cursor: not-allowed;
}

.stg-stage-form {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 11px 13px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  scrollbar-width: thin;
}

.stg-stage-form::-webkit-scrollbar {
  width: 4px;
}

.stg-stage-form::-webkit-scrollbar-thumb {
  border-radius: 4px;
  background: var(--stg-border);
}

.stg-field {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.stg-field-pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  align-items: start;
}

.stg-select[data-flash='saved'] {
  border-color: var(--stg-ok-fg);
  box-shadow: 0 0 0 1px var(--stg-ok-fg);
}

.stg-select[data-flash='error'] {
  border-color: var(--stg-err-fg);
  box-shadow: 0 0 0 1px var(--stg-err-fg);
}

.stg-sla-pill {
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 600;
  white-space: nowrap;
  color: #fff;
}

.stg-sla-pill[data-tone='err'] { background: linear-gradient(135deg, #f43f5e, #dc2626); }
.stg-sla-pill[data-tone='warn'] { background: linear-gradient(135deg, #fbbf24, #d97706); }
.stg-sla-pill[data-tone='ok'] { background: linear-gradient(135deg, #34d399, #16a34a); }

.stg-field-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.stg-field-label {
  font-size: 11px;
  font-weight: 500;
  color: var(--stg-label-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stg-field-state {
  font-size: 10.5px;
  color: var(--stg-label-3);
  white-space: nowrap;
}

.stg-field-state[data-state='saved'] { color: var(--stg-ok-fg); }
.stg-field-state[data-state='saving'] { color: var(--stg-accent); }
.stg-field-state[data-state='error'] { color: var(--stg-err-fg); }

.stg-textarea {
  width: 100%;
  min-height: 28px;
  max-height: 280px;
  padding: 5px 8px;
  border: 1px solid var(--stg-border-input);
  border-radius: 8px;
  background: var(--stg-input-bg);
  color: var(--stg-label-1);
  font-family: inherit;
  font-size: 12.5px;
  line-height: 19px;
  resize: none;
  overflow-y: hidden;
  outline: none;
  user-select: text;
  transition: box-shadow 180ms ease, background 150ms ease, border-color 180ms ease;
}

.stg-textarea:hover {
  background: var(--stg-input-hover-bg);
}

.stg-textarea:focus {
  background: var(--stg-input-bg);
  border-color: var(--stg-accent);
  box-shadow: 0 0 0 2px rgba(56, 114, 230, 0.22);
}

.stg-textarea[data-flash='saved'] {
  border-color: var(--stg-ok-fg);
  box-shadow: 0 0 0 1px var(--stg-ok-fg);
}

.stg-textarea[data-flash='error'] {
  border-color: var(--stg-err-fg);
  box-shadow: 0 0 0 1px var(--stg-err-fg);
}

.stg-field-error {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11px;
  color: var(--stg-err-fg);
}

.stg-retry-link {
  padding: 0;
  border: none;
  background: none;
  color: var(--stg-accent);
  font-family: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  white-space: nowrap;
}

.stg-empty-card {
  pointer-events: auto;
  width: 268px;
  max-width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1px solid var(--stg-border);
  background: var(--stg-glass-bg);
  backdrop-filter: blur(22px) saturate(180%);
  box-shadow: var(--stg-shadow-rail);
  font-size: 12px;
  line-height: 1.5;
  color: var(--stg-label-2);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* =========================================================
 * Stationary Classic Bongo Cat (~60% protrusion) + Stage-Manager Holographic Todo Screen
 * ========================================================= */
.stg-cat-dock {
  position: fixed;
  right: -4px;
  bottom: 88px;
  z-index: 42;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.stg-cat-dock[data-player='false'] {
  bottom: 14px;
}

.stg-holo-rail {
  width: 248px;
  padding: 2px 14px 2px 34px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  perspective: 920px;
  perspective-origin: 100% 50%;
  pointer-events: none;
}

.stg-holo-mini-card {
  pointer-events: auto;
  position: relative;
  width: 106px;
  min-height: 44px;
  padding: 6px 9px 6px 14px;
  border-radius: 13px;
  border: 1px solid rgba(56, 189, 248, 0.56);
  background:
    repeating-linear-gradient(
      0deg,
      rgba(56, 189, 248, 0.08) 0px,
      rgba(56, 189, 248, 0.08) 1px,
      transparent 1px,
      transparent 4px
    ),
    linear-gradient(145deg, rgba(224, 247, 255, 0.58), rgba(186, 230, 253, 0.36));
  backdrop-filter: blur(18px) saturate(190%);
  box-shadow:
    -8px 10px 24px rgba(14, 165, 233, 0.24),
    0 0 18px rgba(56, 189, 248, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.72);
  transform-origin: right center;
  transform: rotateY(-20deg) translateZ(0);
  transform-style: preserve-3d;
  overflow: visible;
  cursor: pointer;
  opacity: 0.94;
  transition:
    transform 230ms var(--stg-ease),
    width 230ms var(--stg-ease),
    background 160ms ease,
    box-shadow 230ms var(--stg-ease),
    border-color 160ms ease;
}

.stg-root[data-theme='dark'] .stg-holo-mini-card {
  border-color: rgba(56, 189, 248, 0.62);
  background:
    repeating-linear-gradient(
      0deg,
      rgba(56, 189, 248, 0.10) 0px,
      rgba(56, 189, 248, 0.10) 1px,
      transparent 1px,
      transparent 4px
    ),
    linear-gradient(145deg, rgba(12, 34, 58, 0.68), rgba(14, 52, 82, 0.48));
  box-shadow:
    -10px 12px 28px rgba(0, 0, 0, 0.45),
    0 0 22px rgba(34, 211, 238, 0.30),
    inset 0 1px 0 rgba(125, 211, 252, 0.45);
}

/* Faint holographic projection cone connecting down to Bongo Cat's keyboard */
.stg-holo-mini-card::after {
  content: '';
  position: absolute;
  left: 14%;
  right: 14%;
  bottom: -9px;
  height: 9px;
  background: linear-gradient(to bottom, rgba(56, 189, 248, 0.36), transparent);
  clip-path: polygon(12% 0%, 88% 0%, 72% 100%, 28% 100%);
  pointer-events: none;
}

.stg-holo-mini-card[data-hovered='true'] {
  width: 192px;
  transform: translateX(-16px) rotateY(-4deg) scale(1.06);
  box-shadow:
    -14px 16px 34px rgba(14, 165, 233, 0.30),
    0 0 24px rgba(56, 189, 248, 0.44),
    inset 0 1px 0 rgba(255, 255, 255, 0.80);
  opacity: 1;
  z-index: 25;
}

.stg-holo-mini-card[data-active='true'] {
  border-color: rgb(34, 211, 238);
  transform: translateX(-8px) rotateY(-8deg);
  box-shadow:
    0 0 0 1.5px rgba(34, 211, 238, 0.85),
    0 0 26px rgba(34, 211, 238, 0.48);
  opacity: 1;
  z-index: 20;
}

.stg-holo-mini-card[data-pulse='true'] {
  box-shadow:
    0 0 0 2px rgba(56, 189, 248, 0.9),
    0 0 28px rgba(34, 211, 238, 0.65);
}

.stg-holo-corner-badge {
  position: absolute;
  left: -6px;
  bottom: -4px;
  width: 19px;
  height: 19px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 9.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #fff;
  background: linear-gradient(135deg, #22d3ee, #0284c7);
  box-shadow: 0 3px 10px rgba(14, 165, 233, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.55);
}

.stg-holo-mini-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
}

.stg-holo-mini-tag {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2px;
  color: rgb(2, 132, 199);
}

.stg-root[data-theme='dark'] .stg-holo-mini-tag {
  color: rgb(103, 232, 249);
}

.stg-holo-mini-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgb(34, 211, 238);
  box-shadow: 0 0 8px rgba(34, 211, 238, 0.95);
}

.stg-holo-mini-preview {
  margin-top: 2px;
  font-size: 10.5px;
  line-height: 1.3;
  color: var(--stg-label-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stg-holo-mini-card[data-hovered='true'] .stg-holo-mini-preview {
  white-space: normal;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

/* KuroCat Canvas 2D Pet */
.stg-cat-trigger {
  pointer-events: auto;
  position: relative;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  margin-top: -6px;
  filter: drop-shadow(-3px 6px 10px rgba(0, 0, 0, 0.24));
}

.stg-kurocat-canvas {
  display: block;
  width: 152px;
  height: 158px;
  background: transparent;
}

.stg-kurocat-handover {
  display: none;
  position: absolute;
  right: -12px;
  bottom: 22px;
  width: 392px;
  height: 151px;
  pointer-events: none;
  z-index: 2;
}

/* Foreground Holographic Todo Stage Card (same position as .stg-stage-card) */
.stg-holo-stage-card {
  pointer-events: auto;
  position: fixed;
  top: 76px;
  right: 132px;
  width: var(--stg-stage-width, 344px);
  max-height: calc(100vh - 96px);
  border-radius: 18px;
  border: 1px solid rgba(56, 189, 248, 0.58);
  background:
    linear-gradient(155deg, rgba(226, 246, 255, 0.72), rgba(240, 249, 255, 0.54));
  backdrop-filter: blur(22px) saturate(195%);
  box-shadow:
    -18px 24px 60px rgba(14, 165, 233, 0.22),
    0 0 32px rgba(56, 189, 248, 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.75);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 36;
  animation: stg-stage-in 240ms var(--stg-ease);
}

.stg-root[data-theme='dark'] .stg-holo-stage-card {
  border-color: rgba(56, 189, 248, 0.56);
  background:
    linear-gradient(155deg, rgba(10, 28, 48, 0.74), rgba(14, 42, 68, 0.58));
  box-shadow:
    -20px 28px 66px rgba(0, 0, 0, 0.62),
    0 0 34px rgba(34, 211, 238, 0.24),
    inset 0 1px 0 rgba(125, 211, 252, 0.35);
}

.stg-holo-scanlines {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    0deg,
    rgba(56, 189, 248, 0.05) 0px,
    rgba(56, 189, 248, 0.05) 1px,
    transparent 1px,
    transparent 5px
  );
  z-index: 0;
}

.stg-holo-stage-head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 8px 10px 8px 14px;
  border-bottom: 1px solid rgba(56, 189, 248, 0.26);
}

.stg-holo-chip {
  padding: 1px 6px;
  border-radius: 5px;
  border: 1px solid rgba(56, 189, 248, 0.62);
  background: rgba(56, 189, 248, 0.16);
  color: rgb(2, 132, 199);
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.8px;
}

.stg-root[data-theme='dark'] .stg-holo-chip {
  color: rgb(103, 232, 249);
}

.stg-holo-stage-title {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--stg-label-1);
}

.stg-holo-stage-body {
  position: relative;
  z-index: 1;
  padding: 12px 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.stg-holo-todo-list {
  max-height: 290px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 6px;
  scrollbar-width: thin;
}

.stg-holo-todo-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 9px;
  border: 1px solid rgba(56, 189, 248, 0.20);
  background: rgba(255, 255, 255, 0.38);
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;
}

.stg-root[data-theme='dark'] .stg-holo-todo-row {
  background: rgba(15, 36, 58, 0.50);
}

.stg-holo-todo-row:hover {
  border-color: rgba(56, 189, 248, 0.56);
}

.stg-holo-todo-row[data-pinned='true'] {
  border-color: rgb(34, 211, 238);
  box-shadow: 0 0 12px rgba(34, 211, 238, 0.24);
}

.stg-holo-todo-row[data-done='true'] .stg-todo-text {
  text-decoration: line-through;
  color: var(--stg-label-3);
}

.stg-holo-Pin {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(34, 211, 238, 0.22);
  color: rgb(2, 132, 199);
  font-size: 9.5px;
  font-weight: 600;
  white-space: nowrap;
}

.stg-root[data-theme='dark'] .stg-holo-Pin {
  color: rgb(103, 232, 249);
}

.stg-holo-stage-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 4px;
  border-top: 1px solid rgba(56, 189, 248, 0.18);
}

.stg-holo-hint {
  font-size: 10.5px;
  color: var(--stg-label-2);
}

.stg-bubble-icon-btn {
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--stg-label-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.stg-bubble-icon-btn:hover {
  background: var(--stg-hover-fill);
  color: var(--stg-label-1);
}

.stg-todo-list {
  max-height: 185px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 5px;
  scrollbar-width: thin;
}

.stg-todo-empty {
  padding: 8px 4px;
  font-size: 11px;
  color: var(--stg-label-3);
  text-align: center;
}

.stg-todo-row {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 7px;
  border-radius: 8px;
  background: var(--stg-hover-fill);
}

.stg-todo-check {
  width: 17px;
  height: 17px;
  padding: 0;
  flex: none;
  border-radius: 5px;
  border: 1px solid var(--stg-border-input);
  background: var(--stg-input-bg);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.stg-todo-check[data-done='true'] {
  background: var(--stg-ok-fg);
  border-color: var(--stg-ok-fg);
}

.stg-todo-text {
  flex: 1;
  min-width: 0;
  font-size: 11.5px;
  color: var(--stg-label-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stg-todo-row[data-done='true'] .stg-todo-text {
  text-decoration: line-through;
  color: var(--stg-label-3);
}

/* =========================================================
 * Water-Droplet Floating Music Player + Black-Hole Hover Halo
 * ========================================================= */
.stg-orb-dock {
  position: fixed;
  right: 12px;
  bottom: 12px;
  z-index: 45;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.stg-orb-tooltip {
  pointer-events: none;
  max-width: 230px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--stg-border);
  background: var(--stg-glass-bg);
  backdrop-filter: blur(20px) saturate(185%);
  box-shadow: var(--stg-shadow-rail);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--stg-label-1);
  animation: stg-stage-in 180ms var(--stg-ease);
}

.stg-orb-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex: none;
  background: var(--stg-label-3);
}

.stg-orb-status-dot[data-playing='true'] {
  background: #f59e0b;
  box-shadow: 0 0 8px rgba(245, 158, 11, 0.85);
}

.stg-orb-track {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stg-orb-vol-badge {
  flex: none;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  background: rgba(56, 189, 248, 0.16);
  color: rgb(2, 132, 199);
  transition: transform 140ms var(--stg-ease), background 140ms ease, color 140ms ease;
}

.stg-root[data-theme='dark'] .stg-orb-vol-badge {
  color: rgb(125, 211, 252);
}

.stg-orb-vol-badge[data-active='true'] {
  transform: scale(1.06);
  background: rgba(245, 158, 11, 0.24);
  color: rgb(217, 119, 6);
}

.stg-root[data-theme='dark'] .stg-orb-vol-badge[data-active='true'] {
  color: rgb(252, 211, 77);
}

.stg-drop-cluster {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  padding: 6px 6px 4px;
  transition: gap 240ms var(--stg-ease);
}

.stg-drop-cluster[data-hovered='true'] {
  gap: 10px;
}

.stg-drop-side {
  width: 0;
  opacity: 0;
  overflow: hidden;
  pointer-events: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: width 240ms var(--stg-ease), opacity 180ms ease, transform 240ms var(--stg-ease);
}

.stg-drop-left {
  transform: translateX(8px) scale(0.84);
}

.stg-drop-right {
  transform: translateX(-8px) scale(0.84);
}

.stg-drop-cluster[data-hovered='true'] .stg-drop-side {
  width: 28px;
  opacity: 1;
  pointer-events: auto;
  transform: translateX(0) scale(1);
}

.stg-orb-mini-btn {
  width: 28px;
  height: 28px;
  padding: 0;
  flex: none;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.36);
  background: var(--stg-glass-bg);
  backdrop-filter: blur(20px) saturate(190%);
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.55);
  color: var(--stg-label-1);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 140ms var(--stg-ease), background 140ms ease;
}

.stg-orb-mini-btn:hover {
  transform: scale(1.1);
  background: var(--stg-rail-hover-glass);
}

/* Chromatic-Horizon Glass Sphere: shrinks when idle, enlarges on hover with Black-Hole halo */
.stg-drop-sphere {
  position: relative;
  width: 34px;
  height: 34px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: width 260ms var(--stg-ease), height 260ms var(--stg-ease), filter 220ms ease;
  filter: drop-shadow(0 5px 12px rgba(15, 23, 42, 0.34));
}

.stg-drop-cluster[data-hovered='true'] .stg-drop-sphere {
  width: 58px;
  height: 58px;
  filter: drop-shadow(0 0 18px rgba(249, 115, 22, 0.45));
}

/* Black-hole photon ring + relativistic accretion halo (shown on hover) */
.stg-blackhole-halo {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 74px;
  height: 74px;
  margin-left: -37px;
  margin-top: -37px;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
  transform: scale(0.55);
  background:
    radial-gradient(circle, rgba(2, 6, 23, 0.85) 36%, rgba(255, 247, 237, 0.92) 48%, rgba(249, 115, 22, 0.80) 58%, rgba(129, 140, 248, 0.35) 72%, transparent 78%),
    conic-gradient(
      from 0deg,
      rgba(255, 247, 237, 0.92),
      rgba(245, 158, 11, 0.88),
      rgba(234, 88, 12, 0.78),
      rgba(99, 102, 241, 0.72),
      rgba(255, 247, 237, 0.92)
    );
  filter: blur(2.2px);
  transition: opacity 240ms ease, transform 280ms var(--stg-ease);
}

.stg-blackhole-disk {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 84px;
  height: 24px;
  margin-left: -42px;
  margin-top: -12px;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
  transform: rotate(-14deg) scale(0.55);
  background: radial-gradient(ellipse at center, transparent 36%, rgba(254, 215, 170, 0.82) 56%, rgba(249, 115, 22, 0.56) 72%, transparent 82%);
  filter: blur(1.8px);
  transition: opacity 240ms ease, transform 280ms var(--stg-ease);
}

.stg-drop-cluster[data-hovered='true'] .stg-blackhole-halo {
  opacity: 0.94;
  transform: scale(1);
  animation: stg-blackhole-spin 5.5s linear infinite;
}

.stg-drop-cluster[data-hovered='true'] .stg-blackhole-disk {
  opacity: 0.88;
  transform: rotate(-14deg) scale(1);
}

@keyframes stg-blackhole-spin {
  to { transform: scale(1) rotate(360deg); }
}

.stg-drop-body {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  background: #141820;
  box-shadow:
    inset 0 2px 5px rgba(255, 255, 255, 0.52),
    inset 0 -5px 10px rgba(15, 23, 42, 0.42);
}

.stg-horizon-orb {
  width: 100%;
  height: 100%;
  display: block;
}

.stg-water-level {
  transition: transform 240ms var(--stg-ease);
}

.stg-water-wave-front {
  animation: stg-wave-flow 4.4s linear infinite;
}

.stg-water-wave-back {
  animation: stg-wave-flow-rev 6.2s linear infinite;
}

.stg-water-level[data-playing='true'] .stg-water-wave-front {
  animation-duration: 2.3s;
}

.stg-water-level[data-playing='true'] .stg-water-wave-back {
  animation-duration: 3.4s;
}

@keyframes stg-wave-flow {
  0% { transform: translateX(0px); }
  100% { transform: translateX(-100px); }
}

@keyframes stg-wave-flow-rev {
  0% { transform: translateX(-100px); }
  100% { transform: translateX(0px); }
}

.stg-drop-cover {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 240ms ease;
  display: block;
}

.stg-drop-cover[data-visible='true'] {
  opacity: 1;
}

.stg-drop-cover[data-visible='true'][data-dimmed='true'] {
  opacity: 0.2;
}

.stg-drop-meniscus {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  pointer-events: none;
  background:
    radial-gradient(ellipse 62% 28% at 48% 16%, rgba(255, 255, 255, 0.34), transparent 72%),
    radial-gradient(ellipse 72% 24% at 50% 90%, rgba(255, 255, 255, 0.24), transparent 78%);
}

.stg-drop-play-overlay {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background: rgba(15, 23, 42, 0.34);
  opacity: 0;
  transition: opacity 160ms ease;
}

.stg-drop-sphere:hover .stg-drop-play-overlay:not([data-vol-hud='true']) {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .stg-mini-card,
  .stg-holo-mini-card,
  .stg-holo-stage-card,
  .stg-stage-card,
  .stg-peek,
  .stg-toolbar,
  .stg-lights-dock,
  .stg-light-dot,
  .stg-cat-paw,
  .stg-drop-sphere,
  .stg-drop-side,
  .stg-blackhole-halo,
  .stg-blackhole-disk,
  .stg-water-level,
  .stg-water-wave-front,
  .stg-water-wave-back {
    transition: none !important;
    animation: none !important;
  }
}
`;

  // src/renderer/index.tsx
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  var styleTag = document.createElement("style");
  styleTag.textContent = STAGE_CSS;
  document.head.appendChild(styleTag);
  var container = document.getElementById("root");
  if (container) {
    (0, import_client.createRoot)(container).render(/* @__PURE__ */ (0, import_jsx_runtime5.jsx)(StageWorkspace, {}));
  }
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
