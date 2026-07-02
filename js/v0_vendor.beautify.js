/*! For license information please see vendor.js.LICENSE.txt */
(self.webpackChunkrsbuild_vanilla_ts = self.webpackChunkrsbuild_vanilla_ts || []).push([
    ["971"], {
        736: function() {},
        370: function(t, e, i) {
            "use strict";
            i.d(e, {
                Z: () => E
            }), t = i.hmd(t);
            var r, n, a, o, h, u, l, c, d, _, f, p, g, m, v, b, w, y, T, x = x || {};
            x.extend = function(t, e) {
                    function i() {
                        this.constructor = t
                    }
                    return i.prototype = e.prototype, t.prototype = new i
                }, (x = x || {}).promote = function(t, e) {
                    var i = t.prototype,
                        r = Object.getPrototypeOf && Object.getPrototypeOf(i) || i.__proto__;
                    if (r)
                        for (var n in i[(e += "_") + "constructor"] = r.constructor, r) i.hasOwnProperty(n) && "function" == typeof r[n] && (i[e + n] = r[n]);
                    return t
                }, (x = x || {}).indexOf = function(t, e) {
                    for (var i = 0, r = t.length; r > i; i++)
                        if (e === t[i]) return i;
                    return -1
                }, x = x || {},
                function() {
                    function t() {
                        throw "UID cannot be instantiated"
                    }
                    t._nextID = 0, t.get = function() {
                        return t._nextID++
                    }, x.UID = t
                }(), (x = x || {}).deprecate = function(t, e) {
                    return function() {
                        var i = "Deprecated property or method '" + e + "'. See docs for info.";
                        return console && (console.warn ? console.warn(i) : console.log(i)), t && t.apply(this, arguments)
                    }
                }, x = x || {},
                function() {
                    function t(t, e, i) {
                        this.type = t, this.target = null, this.currentTarget = null, this.eventPhase = 0, this.bubbles = !!e, this.cancelable = !!i, this.timeStamp = (new Date).getTime(), this.defaultPrevented = !1, this.propagationStopped = !1, this.immediatePropagationStopped = !1, this.removed = !1
                    }
                    var e = t.prototype;
                    e.preventDefault = function() {
                        this.defaultPrevented = this.cancelable && !0
                    }, e.stopPropagation = function() {
                        this.propagationStopped = !0
                    }, e.stopImmediatePropagation = function() {
                        this.immediatePropagationStopped = this.propagationStopped = !0
                    }, e.remove = function() {
                        this.removed = !0
                    }, e.clone = function() {
                        return new t(this.type, this.bubbles, this.cancelable)
                    }, e.set = function(t) {
                        for (var e in t) this[e] = t[e];
                        return this
                    }, e.toString = function() {
                        return "[Event (type=" + this.type + ")]"
                    }, x.Event = t
                }(), x = x || {},
                function() {
                    function t() {
                        this._listeners = null, this._captureListeners = null
                    }
                    var e = t.prototype;
                    t.initialize = function(t) {
                        t.addEventListener = e.addEventListener, t.on = e.on, t.removeEventListener = t.off = e.removeEventListener, t.removeAllEventListeners = e.removeAllEventListeners, t.hasEventListener = e.hasEventListener, t.dispatchEvent = e.dispatchEvent, t._dispatchEvent = e._dispatchEvent, t.willTrigger = e.willTrigger
                    }, e.addEventListener = function(t, e, i) {
                        var r = i ? this._captureListeners = this._captureListeners || {} : this._listeners = this._listeners || {},
                            n = r[t];
                        return n && this.removeEventListener(t, e, i), (n = r[t]) ? n.push(e) : r[t] = [e], e
                    }, e.on = function(t, e, i, r, n, a) {
                        return e.handleEvent && (i = i || e, e = e.handleEvent), i = i || this, this.addEventListener(t, function(t) {
                            e.call(i, t, n), r && t.remove()
                        }, a)
                    }, e.removeEventListener = function(t, e, i) {
                        var r = i ? this._captureListeners : this._listeners;
                        if (r) {
                            var n = r[t];
                            if (n) {
                                for (var a = 0, o = n.length; o > a; a++)
                                    if (n[a] == e) {
                                        1 == o ? delete r[t] : n.splice(a, 1);
                                        break
                                    }
                            }
                        }
                    }, e.off = e.removeEventListener, e.removeAllEventListeners = function(t) {
                        t ? (this._listeners && delete this._listeners[t], this._captureListeners && delete this._captureListeners[t]) : this._listeners = this._captureListeners = null
                    }, e.dispatchEvent = function(t, e, i) {
                        if ("string" == typeof t) {
                            var r = this._listeners;
                            if (!(e || r && r[t])) return !0;
                            t = new x.Event(t, e, i)
                        } else t.target && t.clone && (t = t.clone());
                        try {
                            t.target = this
                        } catch (t) {}
                        if (t.bubbles && this.parent) {
                            for (var n = this, a = [n]; n.parent;) a.push(n = n.parent);
                            var o, h = a.length;
                            for (o = h - 1; o >= 0 && !t.propagationStopped; o--) a[o]._dispatchEvent(t, 1 + (0 == o));
                            for (o = 1; h > o && !t.propagationStopped; o++) a[o]._dispatchEvent(t, 3)
                        } else this._dispatchEvent(t, 2);
                        return !t.defaultPrevented
                    }, e.hasEventListener = function(t) {
                        var e = this._listeners,
                            i = this._captureListeners;
                        return !!(e && e[t] || i && i[t])
                    }, e.willTrigger = function(t) {
                        for (var e = this; e;) {
                            if (e.hasEventListener(t)) return !0;
                            e = e.parent
                        }
                        return !1
                    }, e.toString = function() {
                        return "[EventDispatcher]"
                    }, e._dispatchEvent = function(t, e) {
                        var i, r, n = 2 >= e ? this._captureListeners : this._listeners;
                        if (t && n && (r = n[t.type]) && (i = r.length)) {
                            try {
                                t.currentTarget = this
                            } catch (t) {}
                            try {
                                t.eventPhase = 0 | e
                            } catch (t) {}
                            t.removed = !1, r = r.slice();
                            for (var a = 0; i > a && !t.immediatePropagationStopped; a++) {
                                var o = r[a];
                                o.handleEvent ? o.handleEvent(t) : o(t), t.removed && (this.off(t.type, o, 1 == e), t.removed = !1)
                            }
                        }
                        2 === e && this._dispatchEvent(t, 2.1)
                    }, x.EventDispatcher = t
                }(), x = x || {},
                function() {
                    function t() {
                        throw "Ticker cannot be instantiated."
                    }
                    t.RAF_SYNCHED = "synched", t.RAF = "raf", t.TIMEOUT = "timeout", t.timingMode = null, t.maxDelta = 0, t.paused = !1, t.removeEventListener = null, t.removeAllEventListeners = null, t.dispatchEvent = null, t.hasEventListener = null, t._listeners = null, x.EventDispatcher.initialize(t), t._addEventListener = t.addEventListener, t.addEventListener = function() {
                        return t._inited || t.init(), t._addEventListener.apply(t, arguments)
                    }, t._inited = !1, t._startTime = 0, t._pausedTime = 0, t._ticks = 0, t._pausedTicks = 0, t._interval = 50, t._lastTime = 0, t._times = null, t._tickTimes = null, t._timerId = null, t._raf = !0, t._setInterval = function(e) {
                        t._interval = e, t._inited && t._setupTick()
                    }, t.setInterval = x.deprecate(t._setInterval, "Ticker.setInterval"), t._getInterval = function() {
                        return t._interval
                    }, t.getInterval = x.deprecate(t._getInterval, "Ticker.getInterval"), t._setFPS = function(e) {
                        t._setInterval(1e3 / e)
                    }, t.setFPS = x.deprecate(t._setFPS, "Ticker.setFPS"), t._getFPS = function() {
                        return 1e3 / t._interval
                    }, t.getFPS = x.deprecate(t._getFPS, "Ticker.getFPS");
                    try {
                        Object.defineProperties(t, {
                            interval: {
                                get: t._getInterval,
                                set: t._setInterval
                            },
                            framerate: {
                                get: t._getFPS,
                                set: t._setFPS
                            }
                        })
                    } catch (t) {
                        console.log(t)
                    }
                    t.init = function() {
                        t._inited || (t._inited = !0, t._times = [], t._tickTimes = [], t._startTime = t._getTime(), t._times.push(t._lastTime = 0), t.interval = t._interval)
                    }, t.reset = function() {
                        if (t._raf) {
                            var e = window.cancelAnimationFrame || window.webkitCancelAnimationFrame || window.mozCancelAnimationFrame || window.oCancelAnimationFrame || window.msCancelAnimationFrame;
                            e && e(t._timerId)
                        } else clearTimeout(t._timerId);
                        t.removeAllEventListeners("tick"), t._timerId = t._times = t._tickTimes = null, t._startTime = t._lastTime = t._ticks = t._pausedTime = 0, t._inited = !1
                    }, t.getMeasuredTickTime = function(e) {
                        var i = 0,
                            r = t._tickTimes;
                        if (!r || r.length < 1) return -1;
                        e = Math.min(r.length, e || 0 | t._getFPS());
                        for (var n = 0; e > n; n++) i += r[n];
                        return i / e
                    }, t.getMeasuredFPS = function(e) {
                        var i = t._times;
                        return !i || i.length < 2 ? -1 : (e = Math.min(i.length - 1, e || 0 | t._getFPS()), 1e3 / ((i[0] - i[e]) / e))
                    }, t.getTime = function(e) {
                        return t._startTime ? t._getTime() - (e ? t._pausedTime : 0) : -1
                    }, t.getEventTime = function(e) {
                        return t._startTime ? (t._lastTime || t._startTime) - (e ? t._pausedTime : 0) : -1
                    }, t.getTicks = function(e) {
                        return t._ticks - (e ? t._pausedTicks : 0)
                    }, t._handleSynch = function() {
                        t._timerId = null, t._setupTick(), t._getTime() - t._lastTime >= .97 * (t._interval - 1) && t._tick()
                    }, t._handleRAF = function() {
                        t._timerId = null, t._setupTick(), t._tick()
                    }, t._handleTimeout = function() {
                        t._timerId = null, t._setupTick(), t._tick()
                    }, t._setupTick = function() {
                        if (null == t._timerId) {
                            var e = t.timingMode;
                            if (e == t.RAF_SYNCHED || e == t.RAF) {
                                var i = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.oRequestAnimationFrame || window.msRequestAnimationFrame;
                                if (i) return t._timerId = i(e == t.RAF ? t._handleRAF : t._handleSynch), void(t._raf = !0)
                            }
                            t._raf = !1, t._timerId = setTimeout(t._handleTimeout, t._interval)
                        }
                    }, t._tick = function() {
                        var e = t.paused,
                            i = t._getTime(),
                            r = i - t._lastTime;
                        if (t._lastTime = i, t._ticks++, e && (t._pausedTicks++, t._pausedTime += r), t.hasEventListener("tick")) {
                            var n = new x.Event("tick"),
                                a = t.maxDelta;
                            n.delta = a && r > a ? a : r, n.paused = e, n.time = i, n.runTime = i - t._pausedTime, t.dispatchEvent(n)
                        }
                        for (t._tickTimes.unshift(t._getTime() - i); t._tickTimes.length > 100;) t._tickTimes.pop();
                        for (t._times.unshift(i); t._times.length > 100;) t._times.pop()
                    };
                    var e = window,
                        i = e.performance.now || e.performance.mozNow || e.performance.msNow || e.performance.oNow || e.performance.webkitNow;
                    t._getTime = function() {
                        return (i && i.call(e.performance) || (new Date).getTime()) - t._startTime
                    }, x.Ticker = t
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.readyState = t.readyState, this._video = t, this._canvas = null, this._lastTime = -1, this.readyState < 2 && t.addEventListener("canplaythrough", this._videoReady.bind(this))
                    }
                    var e = t.prototype;
                    e.getImage = function() {
                        if (!(this.readyState < 2)) {
                            var t = this._canvas,
                                e = this._video;
                            if (t || ((t = this._canvas = x.createCanvas ? x.createCanvas() : document.createElement("canvas")).width = e.videoWidth, t.height = e.videoHeight), e.readyState >= 2 && e.currentTime !== this._lastTime) {
                                var i = t.getContext("2d");
                                i.clearRect(0, 0, t.width, t.height), i.drawImage(e, 0, 0, t.width, t.height), this._lastTime = e.currentTime
                            }
                            return t
                        }
                    }, e._videoReady = function() {
                        this.readyState = 2
                    }, x.VideoBuffer = t
                }(), x = x || {},
                function() {
                    function t(t, e, i, r, n, a, o, h, u, l, c) {
                        this.Event_constructor(t, e, i), this.stageX = r, this.stageY = n, this.rawX = null == u ? r : u, this.rawY = null == l ? n : l, this.nativeEvent = a, this.pointerID = o, this.primary = !!h, this.relatedTarget = c
                    }
                    var e = x.extend(t, x.Event);
                    e._get_localX = function() {
                        return this.currentTarget.globalToLocal(this.rawX, this.rawY).x
                    }, e._get_localY = function() {
                        return this.currentTarget.globalToLocal(this.rawX, this.rawY).y
                    }, e._get_isTouch = function() {
                        return -1 !== this.pointerID
                    };
                    try {
                        Object.defineProperties(e, {
                            localX: {
                                get: e._get_localX
                            },
                            localY: {
                                get: e._get_localY
                            },
                            isTouch: {
                                get: e._get_isTouch
                            }
                        })
                    } catch (t) {}
                    e.clone = function() {
                        return new t(this.type, this.bubbles, this.cancelable, this.stageX, this.stageY, this.nativeEvent, this.pointerID, this.primary, this.rawX, this.rawY)
                    }, e.toString = function() {
                        return "[MouseEvent (type=" + this.type + " stageX=" + this.stageX + " stageY=" + this.stageY + ")]"
                    }, x.MouseEvent = x.promote(t, "Event")
                }(), x = x || {},
                function() {
                    function t(t, e, i, r, n, a) {
                        this.setValues(t, e, i, r, n, a)
                    }
                    var e = t.prototype;
                    t.DEG_TO_RAD = Math.PI / 180, t.identity = null, e.setValues = function(t, e, i, r, n, a) {
                        return this.a = null == t ? 1 : t, this.b = e || 0, this.c = i || 0, this.d = null == r ? 1 : r, this.tx = n || 0, this.ty = a || 0, this
                    }, e.append = function(t, e, i, r, n, a) {
                        var o = this.a,
                            h = this.b,
                            u = this.c,
                            l = this.d;
                        return (1 != t || 0 != e || 0 != i || 1 != r) && (this.a = o * t + u * e, this.b = h * t + l * e, this.c = o * i + u * r, this.d = h * i + l * r), this.tx = o * n + u * a + this.tx, this.ty = h * n + l * a + this.ty, this
                    }, e.prepend = function(t, e, i, r, n, a) {
                        var o = this.a,
                            h = this.c,
                            u = this.tx;
                        return this.a = t * o + i * this.b, this.b = e * o + r * this.b, this.c = t * h + i * this.d, this.d = e * h + r * this.d, this.tx = t * u + i * this.ty + n, this.ty = e * u + r * this.ty + a, this
                    }, e.appendMatrix = function(t) {
                        return this.append(t.a, t.b, t.c, t.d, t.tx, t.ty)
                    }, e.prependMatrix = function(t) {
                        return this.prepend(t.a, t.b, t.c, t.d, t.tx, t.ty)
                    }, e.appendTransform = function(e, i, r, n, a, o, h, u, l) {
                        if (a % 360) var c = a * t.DEG_TO_RAD,
                            d = Math.cos(c),
                            _ = Math.sin(c);
                        else d = 1, _ = 0;
                        return o || h ? (o *= t.DEG_TO_RAD, h *= t.DEG_TO_RAD, this.append(Math.cos(h), Math.sin(h), -Math.sin(o), Math.cos(o), e, i), this.append(d * r, _ * r, -_ * n, d * n, 0, 0)) : this.append(d * r, _ * r, -_ * n, d * n, e, i), (u || l) && (this.tx -= u * this.a + l * this.c, this.ty -= u * this.b + l * this.d), this
                    }, e.prependTransform = function(e, i, r, n, a, o, h, u, l) {
                        if (a % 360) var c = a * t.DEG_TO_RAD,
                            d = Math.cos(c),
                            _ = Math.sin(c);
                        else d = 1, _ = 0;
                        return (u || l) && (this.tx -= u, this.ty -= l), o || h ? (o *= t.DEG_TO_RAD, h *= t.DEG_TO_RAD, this.prepend(d * r, _ * r, -_ * n, d * n, 0, 0), this.prepend(Math.cos(h), Math.sin(h), -Math.sin(o), Math.cos(o), e, i)) : this.prepend(d * r, _ * r, -_ * n, d * n, e, i), this
                    }, e.rotate = function(e) {
                        var i = Math.cos(e *= t.DEG_TO_RAD),
                            r = Math.sin(e),
                            n = this.a,
                            a = this.b;
                        return this.a = n * i + this.c * r, this.b = a * i + this.d * r, this.c = -n * r + this.c * i, this.d = -a * r + this.d * i, this
                    }, e.skew = function(e, i) {
                        return e *= t.DEG_TO_RAD, i *= t.DEG_TO_RAD, this.append(Math.cos(i), Math.sin(i), -Math.sin(e), Math.cos(e), 0, 0), this
                    }, e.scale = function(t, e) {
                        return this.a *= t, this.b *= t, this.c *= e, this.d *= e, this
                    }, e.translate = function(t, e) {
                        return this.tx += this.a * t + this.c * e, this.ty += this.b * t + this.d * e, this
                    }, e.identity = function() {
                        return this.a = this.d = 1, this.b = this.c = this.tx = this.ty = 0, this
                    }, e.invert = function() {
                        var t = this.a,
                            e = this.b,
                            i = this.c,
                            r = this.d,
                            n = this.tx,
                            a = t * r - e * i;
                        return this.a = r / a, this.b = -e / a, this.c = -i / a, this.d = t / a, this.tx = (i * this.ty - r * n) / a, this.ty = -(t * this.ty - e * n) / a, this
                    }, e.isIdentity = function() {
                        return 0 === this.tx && 0 === this.ty && 1 === this.a && 0 === this.b && 0 === this.c && 1 === this.d
                    }, e.equals = function(t) {
                        return this.tx === t.tx && this.ty === t.ty && this.a === t.a && this.b === t.b && this.c === t.c && this.d === t.d
                    }, e.transformPoint = function(t, e, i) {
                        return (i = i || {}).x = t * this.a + e * this.c + this.tx, i.y = t * this.b + e * this.d + this.ty, i
                    }, e.decompose = function(e) {
                        null == e && (e = {}), e.x = this.tx, e.y = this.ty, e.scaleX = Math.sqrt(this.a * this.a + this.b * this.b), e.scaleY = Math.sqrt(this.c * this.c + this.d * this.d);
                        var i = Math.atan2(-this.c, this.d),
                            r = Math.atan2(this.b, this.a);
                        return 1e-5 > Math.abs(1 - i / r) ? (e.rotation = r / t.DEG_TO_RAD, this.a < 0 && this.d >= 0 && (e.rotation += e.rotation <= 0 ? 180 : -180), e.skewX = e.skewY = 0) : (e.skewX = i / t.DEG_TO_RAD, e.skewY = r / t.DEG_TO_RAD), e
                    }, e.copy = function(t) {
                        return this.setValues(t.a, t.b, t.c, t.d, t.tx, t.ty)
                    }, e.clone = function() {
                        return new t(this.a, this.b, this.c, this.d, this.tx, this.ty)
                    }, e.toString = function() {
                        return "[Matrix2D (a=" + this.a + " b=" + this.b + " c=" + this.c + " d=" + this.d + " tx=" + this.tx + " ty=" + this.ty + ")]"
                    }, t.identity = new t, x.Matrix2D = t
                }(), x = x || {},
                function() {
                    function t(t, e, i, r, n) {
                        this.setValues(t, e, i, r, n)
                    }
                    var e = t.prototype;
                    e.setValues = function(t, e, i, r, n) {
                        return this.visible = null == t || !!t, this.alpha = null == e ? 1 : e, this.shadow = i, this.compositeOperation = r, this.matrix = n || this.matrix && this.matrix.identity() || new x.Matrix2D, this
                    }, e.append = function(t, e, i, r, n) {
                        return this.alpha *= e, this.shadow = i || this.shadow, this.compositeOperation = r || this.compositeOperation, this.visible = this.visible && t, n && this.matrix.appendMatrix(n), this
                    }, e.prepend = function(t, e, i, r, n) {
                        return this.alpha *= e, this.shadow = this.shadow || i, this.compositeOperation = this.compositeOperation || r, this.visible = this.visible && t, n && this.matrix.prependMatrix(n), this
                    }, e.identity = function() {
                        return this.visible = !0, this.alpha = 1, this.shadow = this.compositeOperation = null, this.matrix.identity(), this
                    }, e.clone = function() {
                        return new t(this.alpha, this.shadow, this.compositeOperation, this.visible, this.matrix.clone())
                    }, x.DisplayProps = t
                }(), x = x || {},
                function() {
                    function t(t, e) {
                        this.setValues(t, e)
                    }
                    var e = t.prototype;
                    e.setValues = function(t, e) {
                        return this.x = t || 0, this.y = e || 0, this
                    }, e.copy = function(t) {
                        return this.x = t.x, this.y = t.y, this
                    }, e.clone = function() {
                        return new t(this.x, this.y)
                    }, e.toString = function() {
                        return "[Point (x=" + this.x + " y=" + this.y + ")]"
                    }, x.Point = t
                }(), x = x || {},
                function() {
                    function t(t, e, i, r) {
                        this.setValues(t, e, i, r)
                    }
                    var e = t.prototype;
                    e.setValues = function(t, e, i, r) {
                        return this.x = t || 0, this.y = e || 0, this.width = i || 0, this.height = r || 0, this
                    }, e.extend = function(t, e, i, r) {
                        return r = r || 0, t + (i = i || 0) > this.x + this.width && (this.width = t + i - this.x), e + r > this.y + this.height && (this.height = e + r - this.y), t < this.x && (this.width += this.x - t, this.x = t), e < this.y && (this.height += this.y - e, this.y = e), this
                    }, e.pad = function(t, e, i, r) {
                        return this.x -= e, this.y -= t, this.width += e + r, this.height += t + i, this
                    }, e.copy = function(t) {
                        return this.setValues(t.x, t.y, t.width, t.height)
                    }, e.contains = function(t, e, i, r) {
                        return i = i || 0, r = r || 0, t >= this.x && t + i <= this.x + this.width && e >= this.y && e + r <= this.y + this.height
                    }, e.union = function(t) {
                        return this.clone().extend(t.x, t.y, t.width, t.height)
                    }, e.intersection = function(e) {
                        var i = e.x,
                            r = e.y,
                            n = i + e.width,
                            a = r + e.height;
                        return this.x > i && (i = this.x), this.y > r && (r = this.y), this.x + this.width < n && (n = this.x + this.width), this.y + this.height < a && (a = this.y + this.height), i >= n || r >= a ? null : new t(i, r, n - i, a - r)
                    }, e.intersects = function(t) {
                        return t.x <= this.x + this.width && this.x <= t.x + t.width && t.y <= this.y + this.height && this.y <= t.y + t.height
                    }, e.isEmpty = function() {
                        return this.width <= 0 || this.height <= 0
                    }, e.clone = function() {
                        return new t(this.x, this.y, this.width, this.height)
                    }, e.toString = function() {
                        return "[Rectangle (x=" + this.x + " y=" + this.y + " width=" + this.width + " height=" + this.height + ")]"
                    }, x.Rectangle = t
                }(), x = x || {},
                function() {
                    function t(t, e, i, r, n, a, o) {
                        t.addEventListener && (this.target = t, this.overLabel = null == i ? "over" : i, this.outLabel = null == e ? "out" : e, this.downLabel = null == r ? "down" : r, this.play = n, this._isPressed = !1, this._isOver = !1, this._enabled = !1, t.mouseChildren = !1, this.enabled = !0, this.handleEvent({}), a && (o && (a.actionsEnabled = !1, a.gotoAndStop && a.gotoAndStop(o)), t.hitArea = a))
                    }
                    var e = t.prototype;
                    e._setEnabled = function(t) {
                        if (t != this._enabled) {
                            var e = this.target;
                            this._enabled = t, t ? (e.cursor = "pointer", e.addEventListener("rollover", this), e.addEventListener("rollout", this), e.addEventListener("mousedown", this), e.addEventListener("pressup", this), e._reset && (e.__reset = e._reset, e._reset = this._reset)) : (e.cursor = null, e.removeEventListener("rollover", this), e.removeEventListener("rollout", this), e.removeEventListener("mousedown", this), e.removeEventListener("pressup", this), e.__reset && (e._reset = e.__reset, delete e.__reset))
                        }
                    }, e.setEnabled = x.deprecate(e._setEnabled, "ButtonHelper.setEnabled"), e._getEnabled = function() {
                        return this._enabled
                    }, e.getEnabled = x.deprecate(e._getEnabled, "ButtonHelper.getEnabled");
                    try {
                        Object.defineProperties(e, {
                            enabled: {
                                get: e._getEnabled,
                                set: e._setEnabled
                            }
                        })
                    } catch (t) {}
                    e.toString = function() {
                        return "[ButtonHelper]"
                    }, e.handleEvent = function(t) {
                        var e, i = this.target,
                            r = t.type;
                        "mousedown" == r ? (this._isPressed = !0, e = this.downLabel) : "pressup" == r ? (this._isPressed = !1, e = this._isOver ? this.overLabel : this.outLabel) : "rollover" == r ? (this._isOver = !0, e = this._isPressed ? this.downLabel : this.overLabel) : (this._isOver = !1, e = this._isPressed ? this.overLabel : this.outLabel), this.play ? i.gotoAndPlay && i.gotoAndPlay(e) : i.gotoAndStop && i.gotoAndStop(e)
                    }, e._reset = function() {
                        var t = this.paused;
                        this.__reset(), this.paused = t
                    }, x.ButtonHelper = t
                }(), x = x || {},
                function() {
                    function t(t, e, i, r) {
                        this.color = t || "black", this.offsetX = e || 0, this.offsetY = i || 0, this.blur = r || 0
                    }
                    var e = t.prototype;
                    t.identity = new t("transparent", 0, 0, 0), e.toString = function() {
                        return "[Shadow]"
                    }, e.clone = function() {
                        return new t(this.color, this.offsetX, this.offsetY, this.blur)
                    }, x.Shadow = t
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.EventDispatcher_constructor(), this.complete = !0, this.framerate = 0, this._animations = null, this._frames = null, this._images = null, this._data = null, this._loadCount = 0, this._frameHeight = 0, this._frameWidth = 0, this._numFrames = 0, this._regX = 0, this._regY = 0, this._spacing = 0, this._margin = 0, this._parseData(t)
                    }
                    var e = x.extend(t, x.EventDispatcher);
                    e._getAnimations = function() {
                        return this._animations.slice()
                    }, e.getAnimations = x.deprecate(e._getAnimations, "SpriteSheet.getAnimations");
                    try {
                        Object.defineProperties(e, {
                            animations: {
                                get: e._getAnimations
                            }
                        })
                    } catch (t) {}
                    e.getNumFrames = function(t) {
                        if (null == t) return this._frames ? this._frames.length : this._numFrames || 0;
                        var e = this._data[t];
                        return null == e ? 0 : e.frames.length
                    }, e.getAnimation = function(t) {
                        return this._data[t]
                    }, e.getFrame = function(t) {
                        var e;
                        return this._frames && (e = this._frames[t]) ? e : null
                    }, e.getFrameBounds = function(t, e) {
                        var i = this.getFrame(t);
                        return i ? (e || new x.Rectangle).setValues(-i.regX, -i.regY, i.rect.width, i.rect.height) : null
                    }, e.toString = function() {
                        return "[SpriteSheet]"
                    }, e.clone = function() {
                        throw "SpriteSheet cannot be cloned."
                    }, e._parseData = function(t) {
                        var e, i, r, n;
                        if (null != t) {
                            if (this.framerate = t.framerate || 0, t.images && (i = t.images.length) > 0)
                                for (n = this._images = [], e = 0; i > e; e++) {
                                    var a = t.images[e];
                                    if ("string" == typeof a) {
                                        var o = a;
                                        (a = document.createElement("img")).src = o
                                    }
                                    n.push(a), a.getContext || a.naturalWidth || (this._loadCount++, this.complete = !1, function(t, e) {
                                        a.onload = function() {
                                            t._handleImageLoad(e)
                                        }
                                    }(this, o), function(t, e) {
                                        a.onerror = function() {
                                            t._handleImageError(e)
                                        }
                                    }(this, o))
                                }
                            if (null == t.frames);
                            else if (Array.isArray(t.frames))
                                for (this._frames = [], n = t.frames, e = 0, i = n.length; i > e; e++) {
                                    var h = n[e];
                                    this._frames.push({
                                        image: this._images[h[4] ? h[4] : 0],
                                        rect: new x.Rectangle(h[0], h[1], h[2], h[3]),
                                        regX: h[5] || 0,
                                        regY: h[6] || 0
                                    })
                                } else r = t.frames, this._frameWidth = r.width, this._frameHeight = r.height, this._regX = r.regX || 0, this._regY = r.regY || 0, this._spacing = r.spacing || 0, this._margin = r.margin || 0, this._numFrames = r.count, 0 == this._loadCount && this._calculateFrames();
                            if (this._animations = [], null != (r = t.animations))
                                for (u in this._data = {}, r) {
                                    var u, l = {
                                            name: u
                                        },
                                        c = r[u];
                                    if ("number" == typeof c) n = l.frames = [c];
                                    else if (Array.isArray(c))
                                        if (1 == c.length) l.frames = [c[0]];
                                        else
                                            for (l.speed = c[3], l.next = c[2], n = l.frames = [], e = c[0]; e <= c[1]; e++) n.push(e);
                                    else {
                                        l.speed = c.speed, l.next = c.next;
                                        var d = c.frames;
                                        n = l.frames = "number" == typeof d ? [d] : d.slice(0)
                                    }(!0 === l.next || void 0 === l.next) && (l.next = u), (!1 === l.next || n.length < 2 && l.next == u) && (l.next = null), l.speed || (l.speed = 1), this._animations.push(u), this._data[u] = l
                                }
                        }
                    }, e._handleImageLoad = function(t) {
                        0 == --this._loadCount && (this._calculateFrames(), this.complete = !0, this.dispatchEvent("complete"))
                    }, e._handleImageError = function(t) {
                        var e = new x.Event("error");
                        e.src = t, this.dispatchEvent(e), 0 == --this._loadCount && this.dispatchEvent("complete")
                    }, e._calculateFrames = function() {
                        if (!this._frames && 0 != this._frameWidth) {
                            this._frames = [];
                            var t = this._numFrames || 1e5,
                                e = 0,
                                i = this._frameWidth,
                                r = this._frameHeight,
                                n = this._spacing,
                                a = this._margin;
                            t: for (var o = 0, h = this._images; o < h.length; o++)
                                for (var u = h[o], l = u.width || u.naturalWidth, c = u.height || u.naturalHeight, d = a; c - a - r >= d;) {
                                    for (var _ = a; l - a - i >= _;) {
                                        if (e >= t) break t;
                                        e++, this._frames.push({
                                            image: u,
                                            rect: new x.Rectangle(_, d, i, r),
                                            regX: this._regX,
                                            regY: this._regY
                                        }), _ += i + n
                                    }
                                    d += r + n
                                }
                            this._numFrames = e
                        }
                    }, x.SpriteSheet = x.promote(t, "EventDispatcher")
                }(), x = x || {},
                function() {
                    function t() {
                        this.command = null, this._stroke = null, this._strokeStyle = null, this._oldStrokeStyle = null, this._strokeDash = null, this._oldStrokeDash = null, this._strokeIgnoreScale = !1, this._fill = null, this._instructions = [], this._commitIndex = 0, this._activeInstructions = [], this._dirty = !1, this._storeIndex = 0, this.clear()
                    }
                    var e = t.prototype;
                    t.getRGB = function(t, e, i, r) {
                        return null != t && null == i && (r = e, i = 255 & t, e = t >> 8 & 255, t = t >> 16 & 255), null == r ? "rgb(" + t + "," + e + "," + i + ")" : "rgba(" + t + "," + e + "," + i + "," + r + ")"
                    }, t.getHSL = function(t, e, i, r) {
                        return null == r ? "hsl(" + t % 360 + "," + e + "%," + i + "%)" : "hsla(" + t % 360 + "," + e + "%," + i + "%," + r + ")"
                    }, t.BASE_64 = {
                        A: 0,
                        B: 1,
                        C: 2,
                        D: 3,
                        E: 4,
                        F: 5,
                        G: 6,
                        H: 7,
                        I: 8,
                        J: 9,
                        K: 10,
                        L: 11,
                        M: 12,
                        N: 13,
                        O: 14,
                        P: 15,
                        Q: 16,
                        R: 17,
                        S: 18,
                        T: 19,
                        U: 20,
                        V: 21,
                        W: 22,
                        X: 23,
                        Y: 24,
                        Z: 25,
                        a: 26,
                        b: 27,
                        c: 28,
                        d: 29,
                        e: 30,
                        f: 31,
                        g: 32,
                        h: 33,
                        i: 34,
                        j: 35,
                        k: 36,
                        l: 37,
                        m: 38,
                        n: 39,
                        o: 40,
                        p: 41,
                        q: 42,
                        r: 43,
                        s: 44,
                        t: 45,
                        u: 46,
                        v: 47,
                        w: 48,
                        x: 49,
                        y: 50,
                        z: 51,
                        0: 52,
                        1: 53,
                        2: 54,
                        3: 55,
                        4: 56,
                        5: 57,
                        6: 58,
                        7: 59,
                        8: 60,
                        9: 61,
                        "+": 62,
                        "/": 63
                    }, t.STROKE_CAPS_MAP = ["butt", "round", "square"], t.STROKE_JOINTS_MAP = ["miter", "round", "bevel"];
                    var i = x.createCanvas ? x.createCanvas() : document.createElement("canvas");
                    i.getContext && (t._ctx = i.getContext("2d"), i.width = i.height = 1), e._getInstructions = function() {
                        return this._updateInstructions(), this._instructions
                    }, e.getInstructions = x.deprecate(e._getInstructions, "Graphics.getInstructions");
                    try {
                        Object.defineProperties(e, {
                            instructions: {
                                get: e._getInstructions
                            }
                        })
                    } catch (t) {}
                    e.isEmpty = function() {
                        return !(this._instructions.length || this._activeInstructions.length)
                    }, e.draw = function(t, e) {
                        this._updateInstructions();
                        for (var i = this._instructions, r = this._storeIndex, n = i.length; n > r; r++) i[r].exec(t, e)
                    }, e.drawAsPath = function(t) {
                        this._updateInstructions();
                        for (var e, i = this._instructions, r = this._storeIndex, n = i.length; n > r; r++) !1 !== (e = i[r]).path && e.exec(t)
                    }, e.moveTo = function(e, i) {
                        return this.append(new t.MoveTo(e, i), !0)
                    }, e.lineTo = function(e, i) {
                        return this.append(new t.LineTo(e, i))
                    }, e.arcTo = function(e, i, r, n, a) {
                        return this.append(new t.ArcTo(e, i, r, n, a))
                    }, e.arc = function(e, i, r, n, a, o) {
                        return this.append(new t.Arc(e, i, r, n, a, o))
                    }, e.quadraticCurveTo = function(e, i, r, n) {
                        return this.append(new t.QuadraticCurveTo(e, i, r, n))
                    }, e.bezierCurveTo = function(e, i, r, n, a, o) {
                        return this.append(new t.BezierCurveTo(e, i, r, n, a, o))
                    }, e.rect = function(e, i, r, n) {
                        return this.append(new t.Rect(e, i, r, n))
                    }, e.closePath = function() {
                        return this._activeInstructions.length ? this.append(new t.ClosePath) : this
                    }, e.clear = function() {
                        return this._instructions.length = this._activeInstructions.length = this._commitIndex = 0, this._strokeStyle = this._oldStrokeStyle = this._stroke = this._fill = this._strokeDash = this._oldStrokeDash = null, this._dirty = this._strokeIgnoreScale = !1, this
                    }, e.beginFill = function(e) {
                        return this._setFill(e ? new t.Fill(e) : null)
                    }, e.beginLinearGradientFill = function(e, i, r, n, a, o) {
                        return this._setFill((new t.Fill).linearGradient(e, i, r, n, a, o))
                    }, e.beginRadialGradientFill = function(e, i, r, n, a, o, h, u) {
                        return this._setFill((new t.Fill).radialGradient(e, i, r, n, a, o, h, u))
                    }, e.beginBitmapFill = function(e, i, r) {
                        return this._setFill(new t.Fill(null, r).bitmap(e, i))
                    }, e.endFill = function() {
                        return this.beginFill()
                    }, e.setStrokeStyle = function(e, i, r, n, a) {
                        return this._updateInstructions(!0), this._strokeStyle = this.command = new t.StrokeStyle(e, i, r, n, a), this._stroke && (this._stroke.ignoreScale = a), this._strokeIgnoreScale = a, this
                    }, e.setStrokeDash = function(e, i) {
                        return this._updateInstructions(!0), this._strokeDash = this.command = new t.StrokeDash(e, i), this
                    }, e.beginStroke = function(e) {
                        return this._setStroke(e ? new t.Stroke(e) : null)
                    }, e.beginLinearGradientStroke = function(e, i, r, n, a, o) {
                        return this._setStroke((new t.Stroke).linearGradient(e, i, r, n, a, o))
                    }, e.beginRadialGradientStroke = function(e, i, r, n, a, o, h, u) {
                        return this._setStroke((new t.Stroke).radialGradient(e, i, r, n, a, o, h, u))
                    }, e.beginBitmapStroke = function(e, i) {
                        return this._setStroke((new t.Stroke).bitmap(e, i))
                    }, e.endStroke = function() {
                        return this.beginStroke()
                    }, e.curveTo = e.quadraticCurveTo, e.drawRect = e.rect, e.drawRoundRect = function(t, e, i, r, n) {
                        return this.drawRoundRectComplex(t, e, i, r, n, n, n, n)
                    }, e.drawRoundRectComplex = function(e, i, r, n, a, o, h, u) {
                        return this.append(new t.RoundRect(e, i, r, n, a, o, h, u))
                    }, e.drawCircle = function(e, i, r) {
                        return this.append(new t.Circle(e, i, r))
                    }, e.drawEllipse = function(e, i, r, n) {
                        return this.append(new t.Ellipse(e, i, r, n))
                    }, e.drawPolyStar = function(e, i, r, n, a, o) {
                        return this.append(new t.PolyStar(e, i, r, n, a, o))
                    }, e.append = function(t, e) {
                        return this._activeInstructions.push(t), this.command = t, e || (this._dirty = !0), this
                    }, e.decodePath = function(e) {
                        for (var i = [this.moveTo, this.lineTo, this.quadraticCurveTo, this.bezierCurveTo, this.closePath], r = [2, 2, 4, 6, 0], n = 0, a = e.length, o = [], h = 0, u = 0, l = t.BASE_64; a > n;) {
                            var c = e.charAt(n),
                                d = l[c],
                                _ = d >> 3,
                                f = i[_];
                            if (!f || 3 & d) throw "bad path data (@" + n + "): " + c;
                            var p = r[_];
                            _ || (h = u = 0), o.length = 0, n++;
                            for (var g = (d >> 2 & 1) + 2, m = 0; p > m; m++) {
                                var v = l[e.charAt(n)],
                                    b = v >> 5 ? -1 : 1;
                                v = (31 & v) << 6 | l[e.charAt(n + 1)], 3 == g && (v = v << 6 | l[e.charAt(n + 2)]), v = b * v / 10, m % 2 ? h = v += h : u = v += u, o[m] = v, n += g
                            }
                            f.apply(this, o)
                        }
                        return this
                    }, e.store = function() {
                        return this._updateInstructions(!0), this._storeIndex = this._instructions.length, this
                    }, e.unstore = function() {
                        return this._storeIndex = 0, this
                    }, e.clone = function() {
                        var e = new t;
                        return e.command = this.command, e._stroke = this._stroke, e._strokeStyle = this._strokeStyle, e._strokeDash = this._strokeDash, e._strokeIgnoreScale = this._strokeIgnoreScale, e._fill = this._fill, e._instructions = this._instructions.slice(), e._commitIndex = this._commitIndex, e._activeInstructions = this._activeInstructions.slice(), e._dirty = this._dirty, e._storeIndex = this._storeIndex, e
                    }, e.toString = function() {
                        return "[Graphics]"
                    }, e.mt = e.moveTo, e.lt = e.lineTo, e.at = e.arcTo, e.bt = e.bezierCurveTo, e.qt = e.quadraticCurveTo, e.a = e.arc, e.r = e.rect, e.cp = e.closePath, e.c = e.clear, e.f = e.beginFill, e.lf = e.beginLinearGradientFill, e.rf = e.beginRadialGradientFill, e.bf = e.beginBitmapFill, e.ef = e.endFill, e.ss = e.setStrokeStyle, e.sd = e.setStrokeDash, e.s = e.beginStroke, e.ls = e.beginLinearGradientStroke, e.rs = e.beginRadialGradientStroke, e.bs = e.beginBitmapStroke, e.es = e.endStroke, e.dr = e.drawRect, e.rr = e.drawRoundRect, e.rc = e.drawRoundRectComplex, e.dc = e.drawCircle, e.de = e.drawEllipse, e.dp = e.drawPolyStar, e.p = e.decodePath, e._updateInstructions = function(e) {
                        var i = this._instructions,
                            r = this._activeInstructions,
                            n = this._commitIndex;
                        if (this._dirty && r.length) {
                            i.length = n, i.push(t.beginCmd);
                            var a = r.length,
                                o = i.length;
                            i.length = o + a;
                            for (var h = 0; a > h; h++) i[h + o] = r[h];
                            this._fill && i.push(this._fill), this._stroke && (this._strokeDash !== this._oldStrokeDash && i.push(this._strokeDash), this._strokeStyle !== this._oldStrokeStyle && i.push(this._strokeStyle), e && (this._oldStrokeStyle = this._strokeStyle, this._oldStrokeDash = this._strokeDash), i.push(this._stroke)), this._dirty = !1
                        }
                        e && (r.length = 0, this._commitIndex = i.length)
                    }, e._setFill = function(t) {
                        return this._updateInstructions(!0), this.command = this._fill = t, this
                    }, e._setStroke = function(t) {
                        return this._updateInstructions(!0), (this.command = this._stroke = t) && (t.ignoreScale = this._strokeIgnoreScale), this
                    }, (t.LineTo = function(t, e) {
                        this.x = t, this.y = e
                    }).prototype.exec = function(t) {
                        t.lineTo(this.x, this.y)
                    }, (t.MoveTo = function(t, e) {
                        this.x = t, this.y = e
                    }).prototype.exec = function(t) {
                        t.moveTo(this.x, this.y)
                    }, (t.ArcTo = function(t, e, i, r, n) {
                        this.x1 = t, this.y1 = e, this.x2 = i, this.y2 = r, this.radius = n
                    }).prototype.exec = function(t) {
                        t.arcTo(this.x1, this.y1, this.x2, this.y2, this.radius)
                    }, (t.Arc = function(t, e, i, r, n, a) {
                        this.x = t, this.y = e, this.radius = i, this.startAngle = r, this.endAngle = n, this.anticlockwise = !!a
                    }).prototype.exec = function(t) {
                        t.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, this.anticlockwise)
                    }, (t.QuadraticCurveTo = function(t, e, i, r) {
                        this.cpx = t, this.cpy = e, this.x = i, this.y = r
                    }).prototype.exec = function(t) {
                        t.quadraticCurveTo(this.cpx, this.cpy, this.x, this.y)
                    }, (t.BezierCurveTo = function(t, e, i, r, n, a) {
                        this.cp1x = t, this.cp1y = e, this.cp2x = i, this.cp2y = r, this.x = n, this.y = a
                    }).prototype.exec = function(t) {
                        t.bezierCurveTo(this.cp1x, this.cp1y, this.cp2x, this.cp2y, this.x, this.y)
                    }, (t.Rect = function(t, e, i, r) {
                        this.x = t, this.y = e, this.w = i, this.h = r
                    }).prototype.exec = function(t) {
                        t.rect(this.x, this.y, this.w, this.h)
                    }, (t.ClosePath = function() {}).prototype.exec = function(t) {
                        t.closePath()
                    }, (t.BeginPath = function() {}).prototype.exec = function(t) {
                        t.beginPath()
                    }, (e = (t.Fill = function(t, e) {
                        this.style = t, this.matrix = e
                    }).prototype).exec = function(t) {
                        if (this.style) {
                            t.fillStyle = this.style;
                            var e = this.matrix;
                            e && (t.save(), t.transform(e.a, e.b, e.c, e.d, e.tx, e.ty)), t.fill(), e && t.restore()
                        }
                    }, e.linearGradient = function(e, i, r, n, a, o) {
                        for (var h = this.style = t._ctx.createLinearGradient(r, n, a, o), u = 0, l = e.length; l > u; u++) h.addColorStop(i[u], e[u]);
                        return h.props = {
                            colors: e,
                            ratios: i,
                            x0: r,
                            y0: n,
                            x1: a,
                            y1: o,
                            type: "linear"
                        }, this
                    }, e.radialGradient = function(e, i, r, n, a, o, h, u) {
                        for (var l = this.style = t._ctx.createRadialGradient(r, n, a, o, h, u), c = 0, d = e.length; d > c; c++) l.addColorStop(i[c], e[c]);
                        return l.props = {
                            colors: e,
                            ratios: i,
                            x0: r,
                            y0: n,
                            r0: a,
                            x1: o,
                            y1: h,
                            r1: u,
                            type: "radial"
                        }, this
                    }, e.bitmap = function(e, i) {
                        return (e.naturalWidth || e.getContext || e.readyState >= 2) && ((this.style = t._ctx.createPattern(e, i || "")).props = {
                            image: e,
                            repetition: i,
                            type: "bitmap"
                        }), this
                    }, e.path = !1, (e = (t.Stroke = function(t, e) {
                        this.style = t, this.ignoreScale = e
                    }).prototype).exec = function(t) {
                        this.style && (t.strokeStyle = this.style, this.ignoreScale && (t.save(), t.setTransform(1, 0, 0, 1, 0, 0)), t.stroke(), this.ignoreScale && t.restore())
                    }, e.linearGradient = t.Fill.prototype.linearGradient, e.radialGradient = t.Fill.prototype.radialGradient, e.bitmap = t.Fill.prototype.bitmap, e.path = !1, (e = (t.StrokeStyle = function(t, e, i, r, n) {
                        this.width = t, this.caps = e, this.joints = i, this.miterLimit = r, this.ignoreScale = n
                    }).prototype).exec = function(e) {
                        e.lineWidth = null == this.width ? "1" : this.width, e.lineCap = null == this.caps ? "butt" : isNaN(this.caps) ? this.caps : t.STROKE_CAPS_MAP[this.caps], e.lineJoin = null == this.joints ? "miter" : isNaN(this.joints) ? this.joints : t.STROKE_JOINTS_MAP[this.joints], e.miterLimit = null == this.miterLimit ? "10" : this.miterLimit, e.ignoreScale = null != this.ignoreScale && this.ignoreScale
                    }, e.path = !1, (t.StrokeDash = function(t, e) {
                        this.segments = t, this.offset = e || 0
                    }).prototype.exec = function(e) {
                        e.setLineDash && (e.setLineDash(this.segments || t.StrokeDash.EMPTY_SEGMENTS), e.lineDashOffset = this.offset || 0)
                    }, t.StrokeDash.EMPTY_SEGMENTS = [], (t.RoundRect = function(t, e, i, r, n, a, o, h) {
                        this.x = t, this.y = e, this.w = i, this.h = r, this.radiusTL = n, this.radiusTR = a, this.radiusBR = o, this.radiusBL = h
                    }).prototype.exec = function(t) {
                        var e = (l > u ? u : l) / 2,
                            i = 0,
                            r = 0,
                            n = 0,
                            a = 0,
                            o = this.x,
                            h = this.y,
                            u = this.w,
                            l = this.h,
                            c = this.radiusTL,
                            d = this.radiusTR,
                            _ = this.radiusBR,
                            f = this.radiusBL;
                        0 > c && (c *= i = -1), c > e && (c = e), 0 > d && (d *= r = -1), d > e && (d = e), 0 > _ && (_ *= n = -1), _ > e && (_ = e), 0 > f && (f *= a = -1), f > e && (f = e), t.moveTo(o + u - d, h), t.arcTo(o + u + d * r, h - d * r, o + u, h + d, d), t.lineTo(o + u, h + l - _), t.arcTo(o + u + _ * n, h + l + _ * n, o + u - _, h + l, _), t.lineTo(o + f, h + l), t.arcTo(o - f * a, h + l + f * a, o, h + l - f, f), t.lineTo(o, h + c), t.arcTo(o - c * i, h - c * i, o + c, h, c), t.closePath()
                    }, (t.Circle = function(t, e, i) {
                        this.x = t, this.y = e, this.radius = i
                    }).prototype.exec = function(t) {
                        t.arc(this.x, this.y, this.radius, 0, 2 * Math.PI)
                    }, (t.Ellipse = function(t, e, i, r) {
                        this.x = t, this.y = e, this.w = i, this.h = r
                    }).prototype.exec = function(t) {
                        var e = this.x,
                            i = this.y,
                            r = this.w,
                            n = this.h,
                            a = r / 2 * .5522848,
                            o = n / 2 * .5522848,
                            h = e + r,
                            u = i + n,
                            l = e + r / 2,
                            c = i + n / 2;
                        t.moveTo(e, c), t.bezierCurveTo(e, c - o, l - a, i, l, i), t.bezierCurveTo(l + a, i, h, c - o, h, c), t.bezierCurveTo(h, c + o, l + a, u, l, u), t.bezierCurveTo(l - a, u, e, c + o, e, c)
                    }, (t.PolyStar = function(t, e, i, r, n, a) {
                        this.x = t, this.y = e, this.radius = i, this.sides = r, this.pointSize = n, this.angle = a
                    }).prototype.exec = function(t) {
                        var e = this.x,
                            i = this.y,
                            r = this.radius,
                            n = (this.angle || 0) / 180 * Math.PI,
                            a = this.sides,
                            o = 1 - (this.pointSize || 0),
                            h = Math.PI / a;
                        t.moveTo(e + Math.cos(n) * r, i + Math.sin(n) * r);
                        for (var u = 0; a > u; u++) n += h, 1 != o && t.lineTo(e + Math.cos(n) * r * o, i + Math.sin(n) * r * o), n += h, t.lineTo(e + Math.cos(n) * r, i + Math.sin(n) * r);
                        t.closePath()
                    }, t.beginCmd = new t.BeginPath, x.Graphics = t
                }(), x = x || {},
                function() {
                    function t() {
                        this.EventDispatcher_constructor(), this.alpha = 1, this.cacheCanvas = null, this.bitmapCache = null, this.id = x.UID.get(), this.mouseEnabled = !0, this.tickEnabled = !0, this.name = null, this.parent = null, this.regX = 0, this.regY = 0, this.rotation = 0, this.scaleX = 1, this.scaleY = 1, this.skewX = 0, this.skewY = 0, this.shadow = null, this.visible = !0, this.x = 0, this.y = 0, this.transformMatrix = null, this.compositeOperation = null, this.snapToPixel = !0, this.filters = null, this.mask = null, this.hitArea = null, this.cursor = null, this._props = new x.DisplayProps, this._rectangle = new x.Rectangle, this._bounds = null, this._webGLRenderStyle = t._StageGL_NONE
                    }
                    var e = x.extend(t, x.EventDispatcher);
                    t._MOUSE_EVENTS = ["click", "dblclick", "mousedown", "mouseout", "mouseover", "pressmove", "pressup", "rollout", "rollover"], t.suppressCrossDomainErrors = !1, t._snapToPixelEnabled = !1, t._StageGL_NONE = 0, t._StageGL_SPRITE = 1, t._StageGL_BITMAP = 2;
                    var i = x.createCanvas ? x.createCanvas() : document.createElement("canvas");
                    i.getContext && (t._hitTestCanvas = i, t._hitTestContext = i.getContext("2d"), i.width = i.height = 1), e._getStage = function() {
                        for (var t = this, e = x.Stage; t.parent;) t = t.parent;
                        return t instanceof e ? t : null
                    }, e.getStage = x.deprecate(e._getStage, "DisplayObject.getStage");
                    try {
                        Object.defineProperties(e, {
                            stage: {
                                get: e._getStage
                            },
                            cacheID: {
                                get: function() {
                                    return this.bitmapCache && this.bitmapCache.cacheID
                                },
                                set: function(t) {
                                    this.bitmapCache && (this.bitmapCache.cacheID = t)
                                }
                            },
                            scale: {
                                get: function() {
                                    return this.scaleX
                                },
                                set: function(t) {
                                    this.scaleX = this.scaleY = t
                                }
                            }
                        })
                    } catch (t) {}
                    e.isVisible = function() {
                        return !!(this.visible && this.alpha > 0 && 0 != this.scaleX && 0 != this.scaleY)
                    }, e.draw = function(t, e) {
                        var i = this.bitmapCache;
                        return !!i && !e && i.draw(t)
                    }, e.updateContext = function(e) {
                        var i = this.mask,
                            r = this._props.matrix;
                        i && i.graphics && !i.graphics.isEmpty() && (i.getMatrix(r), e.transform(r.a, r.b, r.c, r.d, r.tx, r.ty), i.graphics.drawAsPath(e), e.clip(), r.invert(), e.transform(r.a, r.b, r.c, r.d, r.tx, r.ty)), this.getMatrix(r);
                        var n = r.tx,
                            a = r.ty;
                        t._snapToPixelEnabled && this.snapToPixel && (n = n + (0 > n ? -.5 : .5) | 0, a = a + (0 > a ? -.5 : .5) | 0), e.transform(r.a, r.b, r.c, r.d, n, a), e.globalAlpha *= this.alpha, this.compositeOperation && (e.globalCompositeOperation = this.compositeOperation), this.shadow && this._applyShadow(e, this.shadow)
                    }, e.cache = function(t, e, i, r, n, a) {
                        this.bitmapCache || (this.bitmapCache = new x.BitmapCache), this.bitmapCache.define(this, t, e, i, r, n, a)
                    }, e.updateCache = function(t) {
                        if (!this.bitmapCache) throw "cache() must be called before updateCache()";
                        this.bitmapCache.update(t)
                    }, e.uncache = function() {
                        this.bitmapCache && (this.bitmapCache.release(), this.bitmapCache = void 0)
                    }, e.getCacheDataURL = function() {
                        return this.bitmapCache ? this.bitmapCache.getDataURL() : null
                    }, e.localToGlobal = function(t, e, i) {
                        return this.getConcatenatedMatrix(this._props.matrix).transformPoint(t, e, i || new x.Point)
                    }, e.globalToLocal = function(t, e, i) {
                        return this.getConcatenatedMatrix(this._props.matrix).invert().transformPoint(t, e, i || new x.Point)
                    }, e.localToLocal = function(t, e, i, r) {
                        return r = this.localToGlobal(t, e, r), i.globalToLocal(r.x, r.y, r)
                    }, e.setTransform = function(t, e, i, r, n, a, o, h, u) {
                        return this.x = t || 0, this.y = e || 0, this.scaleX = null == i ? 1 : i, this.scaleY = null == r ? 1 : r, this.rotation = n || 0, this.skewX = a || 0, this.skewY = o || 0, this.regX = h || 0, this.regY = u || 0, this
                    }, e.getMatrix = function(t) {
                        var e = t && t.identity() || new x.Matrix2D;
                        return this.transformMatrix ? e.copy(this.transformMatrix) : e.appendTransform(this.x, this.y, this.scaleX, this.scaleY, this.rotation, this.skewX, this.skewY, this.regX, this.regY)
                    }, e.getConcatenatedMatrix = function(t) {
                        for (var e = this, i = this.getMatrix(t); e = e.parent;) i.prependMatrix(e.getMatrix(e._props.matrix));
                        return i
                    }, e.getConcatenatedDisplayProps = function(t) {
                        t = t ? t.identity() : new x.DisplayProps;
                        var e = this,
                            i = e.getMatrix(t.matrix);
                        do t.prepend(e.visible, e.alpha, e.shadow, e.compositeOperation), e != this && i.prependMatrix(e.getMatrix(e._props.matrix)); while (e = e.parent);
                        return t
                    }, e.hitTest = function(e, i) {
                        var r = t._hitTestContext;
                        r.setTransform(1, 0, 0, 1, -e, -i), this.draw(r);
                        var n = this._testHit(r);
                        return r.setTransform(1, 0, 0, 1, 0, 0), r.clearRect(0, 0, 2, 2), n
                    }, e.set = function(t) {
                        for (var e in t) this[e] = t[e];
                        return this
                    }, e.getBounds = function() {
                        if (this._bounds) return this._rectangle.copy(this._bounds);
                        var t = this.cacheCanvas;
                        if (t) {
                            var e = this._cacheScale;
                            return this._rectangle.setValues(this._cacheOffsetX, this._cacheOffsetY, t.width / e, t.height / e)
                        }
                        return null
                    }, e.getTransformedBounds = function() {
                        return this._getBounds()
                    }, e.setBounds = function(t, e, i, r) {
                        return null == t ? void(this._bounds = t) : void(this._bounds = (this._bounds || new x.Rectangle).setValues(t, e, i, r))
                    }, e.clone = function() {
                        return this._cloneProps(new t)
                    }, e.toString = function() {
                        return "[DisplayObject (name=" + this.name + ")]"
                    }, e._updateState = null, e._cloneProps = function(t) {
                        return t.alpha = this.alpha, t.mouseEnabled = this.mouseEnabled, t.tickEnabled = this.tickEnabled, t.name = this.name, t.regX = this.regX, t.regY = this.regY, t.rotation = this.rotation, t.scaleX = this.scaleX, t.scaleY = this.scaleY, t.shadow = this.shadow, t.skewX = this.skewX, t.skewY = this.skewY, t.visible = this.visible, t.x = this.x, t.y = this.y, t.compositeOperation = this.compositeOperation, t.snapToPixel = this.snapToPixel, t.filters = null == this.filters ? null : this.filters.slice(0), t.mask = this.mask, t.hitArea = this.hitArea, t.cursor = this.cursor, t._bounds = this._bounds, t
                    }, e._applyShadow = function(t, e) {
                        t.shadowColor = (e = e || Shadow.identity).color, t.shadowOffsetX = e.offsetX, t.shadowOffsetY = e.offsetY, t.shadowBlur = e.blur
                    }, e._tick = function(t) {
                        var e = this._listeners;
                        e && e.tick && (t.target = null, t.propagationStopped = t.immediatePropagationStopped = !1, this.dispatchEvent(t))
                    }, e._testHit = function(e) {
                        try {
                            var i = e.getImageData(0, 0, 1, 1).data[3] > 1
                        } catch (e) {
                            if (!t.suppressCrossDomainErrors) throw "An error has occurred. This is most likely due to security restrictions on reading canvas pixel data with local or cross-domain images."
                        }
                        return i
                    }, e._getBounds = function(t, e) {
                        return this._transformBounds(this.getBounds(), t, e)
                    }, e._transformBounds = function(t, e, i) {
                        if (!t) return t;
                        var r = t.x,
                            n = t.y,
                            a = t.width,
                            o = t.height,
                            h = this._props.matrix;
                        h = i ? h.identity() : this.getMatrix(h), (r || n) && h.appendTransform(0, 0, 1, 1, 0, 0, 0, -r, -n), e && h.prependMatrix(e);
                        var u = a * h.a,
                            l = a * h.b,
                            c = o * h.c,
                            d = o * h.d,
                            _ = h.tx,
                            f = h.ty,
                            p = _,
                            g = _,
                            m = f,
                            v = f;
                        return (r = u + _) < p ? p = r : r > g && (g = r), (r = u + c + _) < p ? p = r : r > g && (g = r), (r = c + _) < p ? p = r : r > g && (g = r), (n = l + f) < m ? m = n : n > v && (v = n), (n = l + d + f) < m ? m = n : n > v && (v = n), (n = d + f) < m ? m = n : n > v && (v = n), t.setValues(p, m, g - p, v - m)
                    }, e._hasMouseEventListener = function() {
                        for (var e = t._MOUSE_EVENTS, i = 0, r = e.length; r > i; i++)
                            if (this.hasEventListener(e[i])) return !0;
                        return !!this.cursor
                    }, x.DisplayObject = x.promote(t, "EventDispatcher")
                }(), x = x || {},
                function() {
                    function t() {
                        this.DisplayObject_constructor(), this.children = [], this.mouseChildren = !0, this.tickChildren = !0
                    }
                    var e = x.extend(t, x.DisplayObject);
                    e._getNumChildren = function() {
                        return this.children.length
                    }, e.getNumChildren = x.deprecate(e._getNumChildren, "Container.getNumChildren");
                    try {
                        Object.defineProperties(e, {
                            numChildren: {
                                get: e._getNumChildren
                            }
                        })
                    } catch (t) {}
                    e.initialize = t, e.isVisible = function() {
                        var t = this.cacheCanvas || this.children.length;
                        return !!(this.visible && this.alpha > 0 && 0 != this.scaleX && 0 != this.scaleY && t)
                    }, e.draw = function(t, e) {
                        if (this.DisplayObject_draw(t, e)) return !0;
                        for (var i = this.children.slice(), r = 0, n = i.length; n > r; r++) {
                            var a = i[r];
                            a.isVisible() && (t.save(), a.updateContext(t), a.draw(t), t.restore())
                        }
                        return !0
                    }, e.addChild = function(t) {
                        if (null == t) return t;
                        var e = arguments.length;
                        if (e > 1) {
                            for (var i = 0; e > i; i++) this.addChild(arguments[i]);
                            return arguments[e - 1]
                        }
                        var r = t.parent,
                            n = r === this;
                        return r && r._removeChildAt(x.indexOf(r.children, t), n), t.parent = this, this.children.push(t), n || t.dispatchEvent("added"), t
                    }, e.addChildAt = function(t, e) {
                        var i = arguments.length,
                            r = arguments[i - 1];
                        if (0 > r || r > this.children.length) return arguments[i - 2];
                        if (i > 2) {
                            for (var n = 0; i - 1 > n; n++) this.addChildAt(arguments[n], r + n);
                            return arguments[i - 2]
                        }
                        var a = t.parent,
                            o = a === this;
                        return a && a._removeChildAt(x.indexOf(a.children, t), o), t.parent = this, this.children.splice(e, 0, t), o || t.dispatchEvent("added"), t
                    }, e.removeChild = function(t) {
                        var e = arguments.length;
                        if (e > 1) {
                            for (var i = !0, r = 0; e > r; r++) i = i && this.removeChild(arguments[r]);
                            return i
                        }
                        return this._removeChildAt(x.indexOf(this.children, t))
                    }, e.removeChildAt = function(t) {
                        var e = arguments.length;
                        if (e > 1) {
                            for (var i = [], r = 0; e > r; r++) i[r] = arguments[r];
                            i.sort(function(t, e) {
                                return e - t
                            });
                            for (var n = !0, r = 0; e > r; r++) n = n && this._removeChildAt(i[r]);
                            return n
                        }
                        return this._removeChildAt(t)
                    }, e.removeAllChildren = function() {
                        for (var t = this.children; t.length;) this._removeChildAt(0)
                    }, e.getChildAt = function(t) {
                        return this.children[t]
                    }, e.getChildByName = function(t) {
                        for (var e = this.children, i = 0, r = e.length; r > i; i++)
                            if (e[i].name == t) return e[i];
                        return null
                    }, e.sortChildren = function(t) {
                        this.children.sort(t)
                    }, e.getChildIndex = function(t) {
                        return x.indexOf(this.children, t)
                    }, e.swapChildrenAt = function(t, e) {
                        var i = this.children,
                            r = i[t],
                            n = i[e];
                        r && n && (i[t] = n, i[e] = r)
                    }, e.swapChildren = function(t, e) {
                        for (var i, r, n = this.children, a = 0, o = n.length; o > a && (n[a] == t && (i = a), n[a] == e && (r = a), null == i || null == r); a++);
                        a != o && (n[i] = e, n[r] = t)
                    }, e.setChildIndex = function(t, e) {
                        var i = this.children,
                            r = i.length;
                        if (!(t.parent != this || 0 > e || e >= r)) {
                            for (var n = 0; r > n && i[n] != t; n++);
                            n != r && n != e && (i.splice(n, 1), i.splice(e, 0, t))
                        }
                    }, e.contains = function(t) {
                        for (; t;) {
                            if (t == this) return !0;
                            t = t.parent
                        }
                        return !1
                    }, e.hitTest = function(t, e) {
                        return null != this.getObjectUnderPoint(t, e)
                    }, e.getObjectsUnderPoint = function(t, e, i) {
                        var r = [],
                            n = this.localToGlobal(t, e);
                        return this._getObjectsUnderPoint(n.x, n.y, r, i > 0, 1 == i), r
                    }, e.getObjectUnderPoint = function(t, e, i) {
                        var r = this.localToGlobal(t, e);
                        return this._getObjectsUnderPoint(r.x, r.y, null, i > 0, 1 == i)
                    }, e.getBounds = function() {
                        return this._getBounds(null, !0)
                    }, e.getTransformedBounds = function() {
                        return this._getBounds()
                    }, e.clone = function(e) {
                        var i = this._cloneProps(new t);
                        return e && this._cloneChildren(i), i
                    }, e.toString = function() {
                        return "[Container (name=" + this.name + ")]"
                    }, e._tick = function(t) {
                        if (this.tickChildren)
                            for (var e = this.children.length - 1; e >= 0; e--) {
                                var i = this.children[e];
                                i.tickEnabled && i._tick && i._tick(t)
                            }
                        this.DisplayObject__tick(t)
                    }, e._cloneChildren = function(t) {
                        t.children.length && t.removeAllChildren();
                        for (var e = t.children, i = 0, r = this.children.length; r > i; i++) {
                            var n = this.children[i].clone(!0);
                            n.parent = t, e.push(n)
                        }
                    }, e._removeChildAt = function(t, e) {
                        if (0 > t || t > this.children.length - 1) return !1;
                        var i = this.children[t];
                        return i && (i.parent = null), this.children.splice(t, 1), e || i.dispatchEvent("removed"), !0
                    }, e._getObjectsUnderPoint = function(e, i, r, n, a, o) {
                        if (!(o = o || 0) && !this._testMask(this, e, i)) return null;
                        var h, u = x.DisplayObject._hitTestContext;
                        a = a || n && this._hasMouseEventListener();
                        for (var l = this.children, c = l.length, d = c - 1; d >= 0; d--) {
                            var _ = l[d],
                                f = _.hitArea;
                            if (_.visible && (f || _.isVisible()) && (!n || _.mouseEnabled) && (f || this._testMask(_, e, i)))
                                if (!f && _ instanceof t) {
                                    var p = _._getObjectsUnderPoint(e, i, r, n, a, o + 1);
                                    if (!r && p) return n && !this.mouseChildren ? this : p
                                } else {
                                    if (n && !a && !_._hasMouseEventListener()) continue;
                                    var g = _.getConcatenatedDisplayProps(_._props);
                                    if (h = g.matrix, f && (h.appendMatrix(f.getMatrix(f._props.matrix)), g.alpha = f.alpha), u.globalAlpha = g.alpha, u.setTransform(h.a, h.b, h.c, h.d, h.tx - e, h.ty - i), (f || _).draw(u), !this._testHit(u)) continue;
                                    if (u.setTransform(1, 0, 0, 1, 0, 0), u.clearRect(0, 0, 2, 2), !r) return n && !this.mouseChildren ? this : _;
                                    r.push(_)
                                }
                        }
                        return null
                    }, e._testMask = function(t, e, i) {
                        var r = t.mask;
                        if (!r || !r.graphics || r.graphics.isEmpty()) return !0;
                        var n = this._props.matrix,
                            a = t.parent;
                        n = a ? a.getConcatenatedMatrix(n) : n.identity(), n = r.getMatrix(r._props.matrix).prependMatrix(n);
                        var o = x.DisplayObject._hitTestContext;
                        return o.setTransform(n.a, n.b, n.c, n.d, n.tx - e, n.ty - i), r.graphics.drawAsPath(o), o.fillStyle = "#000", o.fill(), !!this._testHit(o) && (o.setTransform(1, 0, 0, 1, 0, 0), o.clearRect(0, 0, 2, 2), !0)
                    }, e._getBounds = function(t, e) {
                        var i = this.DisplayObject_getBounds();
                        if (i) return this._transformBounds(i, t, e);
                        var r = this._props.matrix;
                        r = e ? r.identity() : this.getMatrix(r), t && r.prependMatrix(t);
                        for (var n = this.children.length, a = null, o = 0; n > o; o++) {
                            var h = this.children[o];
                            h.visible && (i = h._getBounds(r)) && (a ? a.extend(i.x, i.y, i.width, i.height) : a = i.clone())
                        }
                        return a
                    }, x.Container = x.promote(t, "DisplayObject")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.Container_constructor(), this.autoClear = !0, this.canvas = "string" == typeof t ? document.getElementById(t) : t, this.mouseX = 0, this.mouseY = 0, this.drawRect = null, this.snapToPixelEnabled = !1, this.mouseInBounds = !1, this.tickOnUpdate = !0, this.mouseMoveOutside = !1, this.preventSelection = !0, this._pointerData = {}, this._pointerCount = 0, this._primaryPointerID = null, this._mouseOverIntervalID = null, this._nextStage = null, this._prevStage = null, this.enableDOMEvents(!0)
                    }
                    var e = x.extend(t, x.Container);
                    e._get_nextStage = function() {
                        return this._nextStage
                    }, e._set_nextStage = function(t) {
                        this._nextStage && (this._nextStage._prevStage = null), t && (t._prevStage = this), this._nextStage = t
                    };
                    try {
                        Object.defineProperties(e, {
                            nextStage: {
                                get: e._get_nextStage,
                                set: e._set_nextStage
                            }
                        })
                    } catch (t) {}
                    e.update = function(t) {
                        if (this.canvas && (this.tickOnUpdate && this.tick(t), !1 !== this.dispatchEvent("drawstart", !1, !0))) {
                            x.DisplayObject._snapToPixelEnabled = this.snapToPixelEnabled;
                            var e = this.drawRect,
                                i = this.canvas.getContext("2d");
                            i.setTransform(1, 0, 0, 1, 0, 0), this.autoClear && (e ? i.clearRect(e.x, e.y, e.width, e.height) : i.clearRect(0, 0, this.canvas.width + 1, this.canvas.height + 1)), i.save(), this.drawRect && (i.beginPath(), i.rect(e.x, e.y, e.width, e.height), i.clip()), this.updateContext(i), this.draw(i, !1), i.restore(), this.dispatchEvent("drawend")
                        }
                    }, e.tick = function(t) {
                        if (this.tickEnabled && !1 !== this.dispatchEvent("tickstart", !1, !0)) {
                            var e = new x.Event("tick");
                            if (t)
                                for (var i in t) t.hasOwnProperty(i) && (e[i] = t[i]);
                            this._tick(e), this.dispatchEvent("tickend")
                        }
                    }, e.handleEvent = function(t) {
                        "tick" == t.type && this.update(t)
                    }, e.clear = function() {
                        if (this.canvas) {
                            var t = this.canvas.getContext("2d");
                            t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, this.canvas.width + 1, this.canvas.height + 1)
                        }
                    }, e.toDataURL = function(t, e) {
                        var i, r = this.canvas.getContext("2d"),
                            n = this.canvas.width,
                            a = this.canvas.height;
                        if (t) {
                            i = r.getImageData(0, 0, n, a);
                            var o = r.globalCompositeOperation;
                            r.globalCompositeOperation = "destination-over", r.fillStyle = t, r.fillRect(0, 0, n, a)
                        }
                        var h = this.canvas.toDataURL(e || "image/png");
                        return t && (r.putImageData(i, 0, 0), r.globalCompositeOperation = o), h
                    }, e.enableMouseOver = function(t) {
                        if (this._mouseOverIntervalID && (clearInterval(this._mouseOverIntervalID), this._mouseOverIntervalID = null, 0 == t && this._testMouseOver(!0)), null == t) t = 20;
                        else if (0 >= t) return;
                        var e = this;
                        this._mouseOverIntervalID = setInterval(function() {
                            e._testMouseOver()
                        }, 1e3 / Math.min(50, t))
                    }, e.enableDOMEvents = function(t) {
                        null == t && (t = !0);
                        var e, i, r = this._eventListeners;
                        if (!t && r) {
                            for (e in r)(i = r[e]).t.removeEventListener(e, i.f, !1);
                            this._eventListeners = null
                        } else if (t && !r && this.canvas) {
                            var n = window.addEventListener ? window : document,
                                a = this;
                            for (e in (r = this._eventListeners = {}).mouseup = {
                                    t: n,
                                    f: function(t) {
                                        a._handleMouseUp(t)
                                    }
                                }, r.mousemove = {
                                    t: n,
                                    f: function(t) {
                                        a._handleMouseMove(t)
                                    }
                                }, r.dblclick = {
                                    t: this.canvas,
                                    f: function(t) {
                                        a._handleDoubleClick(t)
                                    }
                                }, r.mousedown = {
                                    t: this.canvas,
                                    f: function(t) {
                                        a._handleMouseDown(t)
                                    }
                                }, r)(i = r[e]).t.addEventListener(e, i.f, !1)
                        }
                    }, e.clone = function() {
                        throw "Stage cannot be cloned."
                    }, e.toString = function() {
                        return "[Stage (name=" + this.name + ")]"
                    }, e._getElementRect = function(t) {
                        try {
                            e = t.getBoundingClientRect()
                        } catch (i) {
                            e = {
                                top: t.offsetTop,
                                left: t.offsetLeft,
                                width: t.offsetWidth,
                                height: t.offsetHeight
                            }
                        }
                        var e, i = (window.pageXOffset || document.scrollLeft || 0) - (document.clientLeft || document.body.clientLeft || 0),
                            r = (window.pageYOffset || document.scrollTop || 0) - (document.clientTop || document.body.clientTop || 0),
                            n = window.getComputedStyle ? getComputedStyle(t, null) : t.currentStyle,
                            a = parseInt(n.paddingLeft) + parseInt(n.borderLeftWidth),
                            o = parseInt(n.paddingTop) + parseInt(n.borderTopWidth),
                            h = parseInt(n.paddingRight) + parseInt(n.borderRightWidth),
                            u = parseInt(n.paddingBottom) + parseInt(n.borderBottomWidth);
                        return {
                            left: e.left + i + a,
                            right: e.right + i - h,
                            top: e.top + r + o,
                            bottom: e.bottom + r - u
                        }
                    }, e._getPointerData = function(t) {
                        var e = this._pointerData[t];
                        return e || (e = this._pointerData[t] = {
                            x: 0,
                            y: 0
                        }), e
                    }, e._handleMouseMove = function(t) {
                        t || (t = window.event), this._handlePointerMove(-1, t, t.pageX, t.pageY)
                    }, e._handlePointerMove = function(t, e, i, r, n) {
                        if ((!this._prevStage || void 0 !== n) && this.canvas) {
                            var a = this._nextStage,
                                o = this._getPointerData(t),
                                h = o.inBounds;
                            this._updatePointerPosition(t, e, i, r), (h || o.inBounds || this.mouseMoveOutside) && (-1 === t && !h == o.inBounds && this._dispatchMouseEvent(this, h ? "mouseleave" : "mouseenter", !1, t, o, e), this._dispatchMouseEvent(this, "stagemousemove", !1, t, o, e), this._dispatchMouseEvent(o.target, "pressmove", !0, t, o, e)), a && a._handlePointerMove(t, e, i, r, null)
                        }
                    }, e._updatePointerPosition = function(t, e, i, r) {
                        var n = this._getElementRect(this.canvas);
                        i -= n.left, r -= n.top;
                        var a = this.canvas.width,
                            o = this.canvas.height;
                        i /= (n.right - n.left) / a, r /= (n.bottom - n.top) / o;
                        var h = this._getPointerData(t);
                        (h.inBounds = i >= 0 && r >= 0 && a - 1 >= i && o - 1 >= r) ? (h.x = i, h.y = r) : this.mouseMoveOutside && (h.x = 0 > i ? 0 : i > a - 1 ? a - 1 : i, h.y = 0 > r ? 0 : r > o - 1 ? o - 1 : r), h.posEvtObj = e, h.rawX = i, h.rawY = r, (t === this._primaryPointerID || -1 === t) && (this.mouseX = h.x, this.mouseY = h.y, this.mouseInBounds = h.inBounds)
                    }, e._handleMouseUp = function(t) {
                        this._handlePointerUp(-1, t, !1)
                    }, e._handlePointerUp = function(t, e, i, r) {
                        var n = this._nextStage,
                            a = this._getPointerData(t);
                        if (!this._prevStage || void 0 !== r) {
                            var o = null,
                                h = a.target;
                            !r && (h || n) && (o = this._getObjectsUnderPoint(a.x, a.y, null, !0)), a.down && (this._dispatchMouseEvent(this, "stagemouseup", !1, t, a, e, o), a.down = !1), o == h && this._dispatchMouseEvent(h, "click", !0, t, a, e), this._dispatchMouseEvent(h, "pressup", !0, t, a, e), i ? (t == this._primaryPointerID && (this._primaryPointerID = null), delete this._pointerData[t]) : a.target = null, n && n._handlePointerUp(t, e, i, r || o && this)
                        }
                    }, e._handleMouseDown = function(t) {
                        this._handlePointerDown(-1, t, t.pageX, t.pageY)
                    }, e._handlePointerDown = function(t, e, i, r, n) {
                        this.preventSelection && e.preventDefault(), (null == this._primaryPointerID || -1 === t) && (this._primaryPointerID = t), null != r && this._updatePointerPosition(t, e, i, r);
                        var a = null,
                            o = this._nextStage,
                            h = this._getPointerData(t);
                        n || (a = h.target = this._getObjectsUnderPoint(h.x, h.y, null, !0)), h.inBounds && (this._dispatchMouseEvent(this, "stagemousedown", !1, t, h, e, a), h.down = !0), this._dispatchMouseEvent(a, "mousedown", !0, t, h, e), o && o._handlePointerDown(t, e, i, r, n || a && this)
                    }, e._testMouseOver = function(t, e, i) {
                        if (!this._prevStage || void 0 !== e) {
                            var r = this._nextStage;
                            if (!this._mouseOverIntervalID) return void(r && r._testMouseOver(t, e, i));
                            var n = this._getPointerData(-1);
                            if (n && (t || this.mouseX != this._mouseOverX || this.mouseY != this._mouseOverY || !this.mouseInBounds)) {
                                var a, o, h, u = n.posEvtObj,
                                    l = i || u && u.target == this.canvas,
                                    c = null,
                                    d = -1,
                                    _ = "";
                                !e && (t || this.mouseInBounds && l) && (c = this._getObjectsUnderPoint(this.mouseX, this.mouseY, null, !0), this._mouseOverX = this.mouseX, this._mouseOverY = this.mouseY);
                                var f = this._mouseOverTarget || [],
                                    p = f[f.length - 1],
                                    g = this._mouseOverTarget = [];
                                for (a = c; a;) g.unshift(a), _ || (_ = a.cursor), a = a.parent;
                                for (this.canvas.style.cursor = _, !e && i && (i.canvas.style.cursor = _), o = 0, h = g.length; h > o && g[o] == f[o]; o++) d = o;
                                for (p != c && this._dispatchMouseEvent(p, "mouseout", !0, -1, n, u, c), o = f.length - 1; o > d; o--) this._dispatchMouseEvent(f[o], "rollout", !1, -1, n, u, c);
                                for (o = g.length - 1; o > d; o--) this._dispatchMouseEvent(g[o], "rollover", !1, -1, n, u, p);
                                p != c && this._dispatchMouseEvent(c, "mouseover", !0, -1, n, u, p), r && r._testMouseOver(t, e || c && this, i || l && this)
                            }
                        }
                    }, e._handleDoubleClick = function(t, e) {
                        var i = null,
                            r = this._nextStage,
                            n = this._getPointerData(-1);
                        e || (i = this._getObjectsUnderPoint(n.x, n.y, null, !0), this._dispatchMouseEvent(i, "dblclick", !0, -1, n, t)), r && r._handleDoubleClick(t, e || i && this)
                    }, e._dispatchMouseEvent = function(t, e, i, r, n, a, o) {
                        if (t && (i || t.hasEventListener(e))) {
                            var h = new x.MouseEvent(e, i, !1, n.x, n.y, a, r, r === this._primaryPointerID || -1 === r, n.rawX, n.rawY, o);
                            t.dispatchEvent(h)
                        }
                    }, x.Stage = x.promote(t, "Container")
                }(), x = x || {},
                function() {
                    function t(e, i) {
                        if (this.Stage_constructor(e), void 0 !== i) {
                            if ("object" != typeof i) throw "Invalid options object";
                            var r = i.premultiply,
                                n = i.transparent,
                                a = i.antialias,
                                o = i.preserveBuffer,
                                h = i.autoPurge
                        }
                        this.vocalDebug = !1, this._preserveBuffer = o || !1, this._antialias = a || !1, this._transparent = n || !1, this._premultiply = r || !1, this._autoPurge = void 0, this.autoPurge = h, this._viewportWidth = 0, this._viewportHeight = 0, this._projectionMatrix = null, this._webGLContext = null, this._clearColor = {
                            r: .5,
                            g: .5,
                            b: .5,
                            a: 0
                        }, this._maxCardsPerBatch = t.DEFAULT_MAX_BATCH_SIZE, this._activeShader = null, this._vertices = null, this._vertexPositionBuffer = null, this._uvs = null, this._uvPositionBuffer = null, this._indices = null, this._textureIndexBuffer = null, this._alphas = null, this._alphaBuffer = null, this._textureDictionary = [], this._textureIDs = {}, this._batchTextures = [], this._baseTextures = [], this._batchTextureCount = 8, this._lastTextureInsert = -1, this._batchID = 0, this._drawID = 0, this._slotBlacklist = [], this._isDrawing = 0, this._lastTrackedCanvas = 0, this.isCacheControlled = !1, this._cacheContainer = new x.Container, this._initializeWebGL()
                    }
                    var e = x.extend(t, x.Stage);
                    t.buildUVRects = function(t, e, i) {
                        if (!t || !t._frames) return null;
                        void 0 === e && (e = -1), void 0 === i && (i = !1);
                        for (var r = -1 != e && i ? e : 0, n = -1 != e && i ? e + 1 : t._frames.length, a = r; n > a; a++) {
                            var o = t._frames[a];
                            if (!(o.uvRect || o.image.width <= 0 || o.image.height <= 0)) {
                                var h = o.rect;
                                o.uvRect = {
                                    t: h.y / o.image.height,
                                    l: h.x / o.image.width,
                                    b: (h.y + h.height) / o.image.height,
                                    r: (h.x + h.width) / o.image.width
                                }
                            }
                        }
                        return t._frames[-1 != e ? e : 0].uvRect || {
                            t: 0,
                            l: 0,
                            b: 1,
                            r: 1
                        }
                    }, t.isWebGLActive = function(t) {
                        return t && t instanceof WebGLRenderingContext && "undefined" != typeof WebGLRenderingContext
                    }, t.VERTEX_PROPERTY_COUNT = 6, t.INDICIES_PER_CARD = 6, t.DEFAULT_MAX_BATCH_SIZE = 1e4, t.WEBGL_MAX_INDEX_NUM = 65536, t.UV_RECT = {
                        t: 0,
                        l: 0,
                        b: 1,
                        r: 1
                    };
                    try {
                        t.COVER_VERT = new Float32Array([-1, 1, 1, 1, -1, -1, 1, 1, 1, -1, -1, -1]), t.COVER_UV = new Float32Array([0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1]), t.COVER_UV_FLIP = new Float32Array([0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0])
                    } catch (t) {}
                    t.REGULAR_VARYING_HEADER = "precision mediump float;varying vec2 vTextureCoord;varying lowp float indexPicker;varying lowp float alphaValue;", t.REGULAR_VERTEX_HEADER = t.REGULAR_VARYING_HEADER + "attribute vec2 vertexPosition;attribute vec2 uvPosition;attribute lowp float textureIndex;attribute lowp float objectAlpha;uniform mat4 pMatrix;", t.REGULAR_FRAGMENT_HEADER = t.REGULAR_VARYING_HEADER + "uniform sampler2D uSampler[{{count}}];", t.REGULAR_VERTEX_BODY = "void main(void) {gl_Position = vec4((vertexPosition.x * pMatrix[0][0]) + pMatrix[3][0],(vertexPosition.y * pMatrix[1][1]) + pMatrix[3][1],pMatrix[3][2],1.0);alphaValue = objectAlpha;indexPicker = textureIndex;vTextureCoord = uvPosition;}", t.REGULAR_FRAGMENT_BODY = "void main(void) {vec4 color = vec4(1.0, 0.0, 0.0, 1.0);if (indexPicker <= 0.5) {color = texture2D(uSampler[0], vTextureCoord);{{alternates}}}{{fragColor}}}", t.REGULAR_FRAG_COLOR_NORMAL = "gl_FragColor = vec4(color.rgb, color.a * alphaValue);", t.REGULAR_FRAG_COLOR_PREMULTIPLY = "if(color.a > 0.0035) {gl_FragColor = vec4(color.rgb/color.a, color.a * alphaValue);} else {gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);}", t.PARTICLE_VERTEX_BODY = t.REGULAR_VERTEX_BODY, t.PARTICLE_FRAGMENT_BODY = t.REGULAR_FRAGMENT_BODY, t.COVER_VARYING_HEADER = "precision mediump float;varying highp vec2 vRenderCoord;varying highp vec2 vTextureCoord;", t.COVER_VERTEX_HEADER = t.COVER_VARYING_HEADER + "attribute vec2 vertexPosition;attribute vec2 uvPosition;uniform float uUpright;", t.COVER_FRAGMENT_HEADER = t.COVER_VARYING_HEADER + "uniform sampler2D uSampler;", t.COVER_VERTEX_BODY = "void main(void) {gl_Position = vec4(vertexPosition.x, vertexPosition.y, 0.0, 1.0);vRenderCoord = uvPosition;vTextureCoord = vec2(uvPosition.x, abs(uUpright - uvPosition.y));}", t.COVER_FRAGMENT_BODY = "void main(void) {vec4 color = texture2D(uSampler, vRenderCoord);gl_FragColor = color;}", e._get_isWebGL = function() {
                        return !!this._webGLContext
                    }, e._set_autoPurge = function(t) {
                        -1 != (t = isNaN(t) ? 1200 : t) && (t = 10 > t ? 10 : t), this._autoPurge = t
                    }, e._get_autoPurge = function() {
                        return Number(this._autoPurge)
                    };
                    try {
                        Object.defineProperties(e, {
                            isWebGL: {
                                get: e._get_isWebGL
                            },
                            autoPurge: {
                                get: e._get_autoPurge,
                                set: e._set_autoPurge
                            }
                        })
                    } catch (t) {}
                    e._initializeWebGL = function() {
                        if (this.canvas) {
                            if (!this._webGLContext || this._webGLContext.canvas !== this.canvas) {
                                var t = {
                                        depth: !1,
                                        alpha: this._transparent,
                                        stencil: !0,
                                        antialias: this._antialias,
                                        premultipliedAlpha: this._premultiply,
                                        preserveDrawingBuffer: this._preserveBuffer
                                    },
                                    e = this._webGLContext = this._fetchWebGLContext(this.canvas, t);
                                if (!e) return null;
                                this.updateSimultaneousTextureCount(e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS)), this._maxTextureSlots = e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS), this._createBuffers(e), this._initTextures(e), e.disable(e.DEPTH_TEST), e.enable(e.BLEND), e.blendFuncSeparate(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, this._premultiply), this._webGLContext.clearColor(this._clearColor.r, this._clearColor.g, this._clearColor.b, this._clearColor.a), this.updateViewport(this._viewportWidth || this.canvas.width, this._viewportHeight || this.canvas.height)
                            }
                        } else this._webGLContext = null;
                        return this._webGLContext
                    }, e.update = function(t) {
                        if (this.canvas) {
                            if (this.tickOnUpdate && this.tick(t), this.dispatchEvent("drawstart"), this.autoClear && this.clear(), this._webGLContext) this._batchDraw(this, this._webGLContext), -1 == this._autoPurge || this._drawID % (this._autoPurge / 2 | 0) || this.purgeTextures(this._autoPurge);
                            else {
                                var e = this.canvas.getContext("2d");
                                e.save(), this.updateContext(e), this.draw(e, !1), e.restore()
                            }
                            this.dispatchEvent("drawend")
                        }
                    }, e.clear = function() {
                        if (this.canvas)
                            if (t.isWebGLActive(this._webGLContext)) {
                                var e = this._webGLContext,
                                    i = this._clearColor,
                                    r = this._transparent ? i.a : 1;
                                this._webGLContext.clearColor(i.r * r, i.g * r, i.b * r, r), e.clear(e.COLOR_BUFFER_BIT), this._webGLContext.clearColor(i.r, i.g, i.b, i.a)
                            } else this.Stage_clear()
                    }, e.draw = function(e, i) {
                        if (e === this._webGLContext && t.isWebGLActive(this._webGLContext)) {
                            var r = this._webGLContext;
                            return this._batchDraw(this, r, i), !0
                        }
                        return this.Stage_draw(e, i)
                    }, e.cacheDraw = function(e, i, r) {
                        if (t.isWebGLActive(this._webGLContext)) {
                            var n = this._webGLContext;
                            return this._cacheDraw(n, e, i, r), !0
                        }
                        return !1
                    }, e.protectTextureSlot = function(t, e) {
                        if (t > this._maxTextureSlots || 0 > t) throw "Slot outside of acceptable range";
                        this._slotBlacklist[t] = !!e
                    }, e.getTargetRenderTexture = function(t, e, i) {
                        var r, n = !1,
                            a = this._webGLContext;
                        if (void 0 !== t.__lastRT && t.__lastRT === t.__rtA && (n = !0), n ? (void 0 === t.__rtB ? t.__rtB = this.getRenderBufferTexture(e, i) : ((e != t.__rtB._width || i != t.__rtB._height) && this.resizeTexture(t.__rtB, e, i), this.setTextureParams(a)), r = t.__rtB) : (void 0 === t.__rtA ? t.__rtA = this.getRenderBufferTexture(e, i) : ((e != t.__rtA._width || i != t.__rtA._height) && this.resizeTexture(t.__rtA, e, i), this.setTextureParams(a)), r = t.__rtA), !r) throw "Problems creating render textures, known causes include using too much VRAM by not releasing WebGL texture instances";
                        return t.__lastRT = r, r
                    }, e.releaseTexture = function(t) {
                        var e, i;
                        if (t) {
                            if (t.children)
                                for (e = 0, i = t.children.length; i > e; e++) this.releaseTexture(t.children[e]);
                            t.cacheCanvas && t.uncache();
                            var r = void 0;
                            if (void 0 !== t._storeID) {
                                if (t === this._textureDictionary[t._storeID]) return this._killTextureObject(t), void(t._storeID = void 0);
                                r = t
                            } else if (2 === t._webGLRenderStyle) r = t.image;
                            else if (1 === t._webGLRenderStyle) {
                                for (e = 0, i = t.spriteSheet._images.length; i > e; e++) this.releaseTexture(t.spriteSheet._images[e]);
                                return
                            }
                            if (void 0 === r) return void(this.vocalDebug && console.log("No associated texture found on release"));
                            this._killTextureObject(this._textureDictionary[r._storeID]), r._storeID = void 0
                        }
                    }, e.purgeTextures = function(t) {
                        void 0 == t && (t = 100);
                        for (var e = this._textureDictionary, i = e.length, r = 0; i > r; r++) {
                            var n = e[r];
                            n && n._drawID + t <= this._drawID && this._killTextureObject(n)
                        }
                    }, e.updateSimultaneousTextureCount = function(t) {
                        var e = this._webGLContext,
                            i = !1;
                        for ((1 > t || isNaN(t)) && (t = 1), this._batchTextureCount = t; !i;) try {
                            this._activeShader = this._fetchShaderProgram(e), i = !0
                        } catch (t) {
                            if (1 == this._batchTextureCount) throw "Cannot compile shader " + t;
                            this._batchTextureCount -= 4, this._batchTextureCount < 1 && (this._batchTextureCount = 1), this.vocalDebug && console.log("Reducing desired texture count due to errors: " + this._batchTextureCount)
                        }
                    }, e.updateViewport = function(t, e) {
                        this._viewportWidth = 0 | t, this._viewportHeight = 0 | e;
                        var i = this._webGLContext;
                        i && (i.viewport(0, 0, this._viewportWidth, this._viewportHeight), this._projectionMatrix = new Float32Array([2 / this._viewportWidth, 0, 0, 0, 0, -2 / this._viewportHeight, 1, 0, 0, 0, 1, 0, -1, 1, .1, 0]), this._projectionMatrixFlip = new Float32Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), this._projectionMatrixFlip.set(this._projectionMatrix), this._projectionMatrixFlip[5] *= -1, this._projectionMatrixFlip[13] *= -1)
                    }, e.getFilterShader = function(t) {
                        t || (t = this);
                        var e = this._webGLContext,
                            i = this._activeShader;
                        if (t._builtShader) i = t._builtShader, t.shaderParamSetup && (e.useProgram(i), t.shaderParamSetup(e, this, i));
                        else try {
                            i = this._fetchShaderProgram(e, "filter", t.VTX_SHADER_BODY, t.FRAG_SHADER_BODY, t.shaderParamSetup && t.shaderParamSetup.bind(t)), t._builtShader = i, i._name = t.toString()
                        } catch (t) {
                            console && console.log("SHADER SWITCH FAILURE", t)
                        }
                        return i
                    }, e.getBaseTexture = function(t, e) {
                        var i = Math.ceil(t > 0 ? t : 1) || 1,
                            r = Math.ceil(e > 0 ? e : 1) || 1,
                            n = this._webGLContext,
                            a = n.createTexture();
                        return this.resizeTexture(a, i, r), this.setTextureParams(n, !1), a
                    }, e.resizeTexture = function(t, e, i) {
                        var r = this._webGLContext;
                        r.bindTexture(r.TEXTURE_2D, t), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, e, i, 0, r.RGBA, r.UNSIGNED_BYTE, null), t.width = e, t.height = i
                    }, e.getRenderBufferTexture = function(t, e) {
                        var i = this._webGLContext,
                            r = this.getBaseTexture(t, e);
                        if (!r) return null;
                        var n = i.createFramebuffer();
                        return n ? (r.width = t, r.height = e, i.bindFramebuffer(i.FRAMEBUFFER, n), i.framebufferTexture2D(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, r, 0), n._renderTexture = r, r._frameBuffer = n, r._storeID = this._textureDictionary.length, this._textureDictionary[r._storeID] = r, i.bindFramebuffer(i.FRAMEBUFFER, null), r) : null
                    }, e.setTextureParams = function(t, e) {
                        e && this._antialias ? (t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR)) : (t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.NEAREST), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.NEAREST)), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE)
                    }, e.setClearColor = function(t) {
                        var e, i, r, n, a;
                        "string" == typeof t ? 0 == t.indexOf("#") ? (4 == t.length && (t = "#" + t.charAt(1) + t.charAt(1) + t.charAt(2) + t.charAt(2) + t.charAt(3) + t.charAt(3)), e = Number("0x" + t.slice(1, 3)) / 255, i = Number("0x" + t.slice(3, 5)) / 255, r = Number("0x" + t.slice(5, 7)) / 255, n = Number("0x" + t.slice(7, 9)) / 255) : 0 == t.indexOf("rgba(") && (e = Number((a = t.slice(5, -1).split(","))[0]) / 255, i = Number(a[1]) / 255, r = Number(a[2]) / 255, n = Number(a[3])) : (e = ((0xff000000 & t) >>> 24) / 255, i = ((0xff0000 & t) >>> 16) / 255, r = ((65280 & t) >>> 8) / 255, n = (255 & t) / 255), this._clearColor.r = e || 0, this._clearColor.g = i || 0, this._clearColor.b = r || 0, this._clearColor.a = n || 0, this._webGLContext && this._webGLContext.clearColor(this._clearColor.r, this._clearColor.g, this._clearColor.b, this._clearColor.a)
                    }, e.toString = function() {
                        return "[StageGL (name=" + this.name + ")]"
                    }, e._fetchWebGLContext = function(t, e) {
                        var i;
                        try {
                            i = t.getContext("webgl", e) || t.getContext("experimental-webgl", e)
                        } catch (t) {}
                        if (i) i.viewportWidth = t.width, i.viewportHeight = t.height;
                        else {
                            var r = "Could not initialize WebGL";
                            console.error ? console.error(r) : console.log(r)
                        }
                        return i
                    }, e._fetchShaderProgram = function(e, i, r, n, a) {
                        switch (e.useProgram(null), i) {
                            case "filter":
                                h = t.COVER_VERTEX_HEADER + (r || t.COVER_VERTEX_BODY), o = t.COVER_FRAGMENT_HEADER + (n || t.COVER_FRAGMENT_BODY);
                                break;
                            case "particle":
                                h = t.REGULAR_VERTEX_HEADER + t.PARTICLE_VERTEX_BODY, o = t.REGULAR_FRAGMENT_HEADER + t.PARTICLE_FRAGMENT_BODY;
                                break;
                            case "override":
                                h = t.REGULAR_VERTEX_HEADER + (r || t.REGULAR_VERTEX_BODY), o = t.REGULAR_FRAGMENT_HEADER + (n || t.REGULAR_FRAGMENT_BODY);
                                break;
                            default:
                                h = t.REGULAR_VERTEX_HEADER + t.REGULAR_VERTEX_BODY, o = t.REGULAR_FRAGMENT_HEADER + t.REGULAR_FRAGMENT_BODY
                        }
                        var o, h, u = this._createShader(e, e.VERTEX_SHADER, h),
                            l = this._createShader(e, e.FRAGMENT_SHADER, o),
                            c = e.createProgram();
                        if (e.attachShader(c, u), e.attachShader(c, l), e.linkProgram(c), c._type = i, !e.getProgramParameter(c, e.LINK_STATUS)) throw e.useProgram(this._activeShader), e.getProgramInfoLog(c);
                        if (e.useProgram(c), "filter" === i) c.vertexPositionAttribute = e.getAttribLocation(c, "vertexPosition"), e.enableVertexAttribArray(c.vertexPositionAttribute), c.uvPositionAttribute = e.getAttribLocation(c, "uvPosition"), e.enableVertexAttribArray(c.uvPositionAttribute), c.samplerUniform = e.getUniformLocation(c, "uSampler"), e.uniform1i(c.samplerUniform, 0), c.uprightUniform = e.getUniformLocation(c, "uUpright"), e.uniform1f(c.uprightUniform, 0), a && a(e, this, c);
                        else {
                            c.vertexPositionAttribute = e.getAttribLocation(c, "vertexPosition"), e.enableVertexAttribArray(c.vertexPositionAttribute), c.uvPositionAttribute = e.getAttribLocation(c, "uvPosition"), e.enableVertexAttribArray(c.uvPositionAttribute), c.textureIndexAttribute = e.getAttribLocation(c, "textureIndex"), e.enableVertexAttribArray(c.textureIndexAttribute), c.alphaAttribute = e.getAttribLocation(c, "objectAlpha"), e.enableVertexAttribArray(c.alphaAttribute);
                            for (var d = [], _ = 0; _ < this._batchTextureCount; _++) d[_] = _;
                            c.samplerData = d, c.samplerUniform = e.getUniformLocation(c, "uSampler"), e.uniform1iv(c.samplerUniform, d), c.pMatrixUniform = e.getUniformLocation(c, "pMatrix")
                        }
                        return e.useProgram(this._activeShader), c
                    }, e._createShader = function(e, i, r) {
                        r = r.replace(/{{count}}/g, this._batchTextureCount);
                        for (var n = "", a = 1; a < this._batchTextureCount; a++) n += "} else if (indexPicker <= " + a + ".5) { color = texture2D(uSampler[" + a + "], vTextureCoord);";
                        r = (r = r.replace(/{{alternates}}/g, n)).replace(/{{fragColor}}/g, this._premultiply ? t.REGULAR_FRAG_COLOR_PREMULTIPLY : t.REGULAR_FRAG_COLOR_NORMAL);
                        var o = e.createShader(i);
                        if (e.shaderSource(o, r), e.compileShader(o), !e.getShaderParameter(o, e.COMPILE_STATUS)) throw e.getShaderInfoLog(o);
                        return o
                    }, e._createBuffers = function(e) {
                        var i, r, n, a = this._maxCardsPerBatch * t.INDICIES_PER_CARD,
                            o = this._vertexPositionBuffer = e.createBuffer();
                        e.bindBuffer(e.ARRAY_BUFFER, o), i = 2;
                        var h = this._vertices = new Float32Array(a * i);
                        for (r = 0, n = h.length; n > r; r += i) h[r] = h[r + 1] = 0;
                        e.bufferData(e.ARRAY_BUFFER, h, e.DYNAMIC_DRAW), o.itemSize = i, o.numItems = a;
                        var u = this._uvPositionBuffer = e.createBuffer();
                        e.bindBuffer(e.ARRAY_BUFFER, u), i = 2;
                        var l = this._uvs = new Float32Array(a * i);
                        for (r = 0, n = l.length; n > r; r += i) l[r] = l[r + 1] = 0;
                        e.bufferData(e.ARRAY_BUFFER, l, e.DYNAMIC_DRAW), u.itemSize = i, u.numItems = a;
                        var c = this._textureIndexBuffer = e.createBuffer();
                        e.bindBuffer(e.ARRAY_BUFFER, c), i = 1;
                        var d = this._indices = new Float32Array(a * i);
                        for (r = 0, n = d.length; n > r; r++) d[r] = 0;
                        e.bufferData(e.ARRAY_BUFFER, d, e.DYNAMIC_DRAW), c.itemSize = i, c.numItems = a;
                        var _ = this._alphaBuffer = e.createBuffer();
                        e.bindBuffer(e.ARRAY_BUFFER, _), i = 1;
                        var f = this._alphas = new Float32Array(a * i);
                        for (r = 0, n = f.length; n > r; r++) f[r] = 1;
                        e.bufferData(e.ARRAY_BUFFER, f, e.DYNAMIC_DRAW), _.itemSize = i, _.numItems = a
                    }, e._initTextures = function() {
                        this._lastTextureInsert = -1, this._textureDictionary = [], this._textureIDs = {}, this._baseTextures = [], this._batchTextures = [];
                        for (var t = 0; t < this._batchTextureCount; t++) {
                            var e = this.getBaseTexture();
                            if (this._baseTextures[t] = this._batchTextures[t] = e, !e) throw "Problems creating basic textures, known causes include using too much VRAM by not releasing WebGL texture instances"
                        }
                    }, e._loadTextureImage = function(t, e) {
                        var i = e.src;
                        i || (e._isCanvas = !0, i = e.src = "canvas_" + this._lastTrackedCanvas++);
                        var r = this._textureIDs[i];
                        void 0 === r && (r = this._textureIDs[i] = this._textureDictionary.length), void 0 === this._textureDictionary[r] && (this._textureDictionary[r] = this.getBaseTexture());
                        var n = this._textureDictionary[r];
                        if (n) n._batchID = this._batchID, n._storeID = r, n._imageData = e, this._insertTextureInBatch(t, n), e._storeID = r, e.complete || e.naturalWidth || e._isCanvas ? this._updateTextureImageData(t, e) : e.addEventListener("load", this._updateTextureImageData.bind(this, t, e));
                        else {
                            var a = "Problem creating desired texture, known causes include using too much VRAM by not releasing WebGL texture instances";
                            console.error && console.error(a) || console.log(a), (n = this._baseTextures[0])._batchID = this._batchID, n._storeID = -1, n._imageData = n, this._insertTextureInBatch(t, n)
                        }
                        return n
                    }, e._updateTextureImageData = function(t, e) {
                        var i = e.width & e.width - 1 || e.height & e.height - 1,
                            r = this._textureDictionary[e._storeID];
                        t.activeTexture(t.TEXTURE0 + r._activeIndex), t.bindTexture(t.TEXTURE_2D, r), r.isPOT = !i, this.setTextureParams(t, r.isPOT);
                        try {
                            t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, e)
                        } catch (t) {
                            var n = "\nAn error has occurred. This is most likely due to security restrictions on WebGL images with local or cross-domain origins";
                            console.error ? (console.error(n), console.error(t)) : console && (console.log(n), console.log(t))
                        }
                        e._invalid = !1, r._w = e.width, r._h = e.height, this.vocalDebug && (i && console.warn("NPOT(Non Power of Two) Texture: " + e.src), (e.width > t.MAX_TEXTURE_SIZE || e.height > t.MAX_TEXTURE_SIZE) && console && console.error("Oversized Texture: " + e.width + "x" + e.height + " vs " + t.MAX_TEXTURE_SIZE + "max"))
                    }, e._insertTextureInBatch = function(t, e) {
                        if (this._batchTextures[e._activeIndex] !== e) {
                            var i = -1,
                                r = (this._lastTextureInsert + 1) % this._batchTextureCount,
                                n = r;
                            do {
                                if (this._batchTextures[n]._batchID != this._batchID && !this._slotBlacklist[n]) {
                                    i = n;
                                    break
                                }
                                n = (n + 1) % this._batchTextureCount
                            } while (n !== r); - 1 === i && (this.batchReason = "textureOverflow", this._drawBuffers(t), this.batchCardCount = 0, i = r), this._batchTextures[i] = e, e._activeIndex = i;
                            var a = e._imageData;
                            a && a._invalid && void 0 !== e._drawID ? this._updateTextureImageData(t, a) : (t.activeTexture(t.TEXTURE0 + i), t.bindTexture(t.TEXTURE_2D, e), this.setTextureParams(t)), this._lastTextureInsert = i
                        } else {
                            var a = e._imageData;
                            void 0 != e._storeID && a && a._invalid && this._updateTextureImageData(t, a)
                        }
                        e._drawID = this._drawID, e._batchID = this._batchID
                    }, e._killTextureObject = function(t) {
                        if (t) {
                            var e = this._webGLContext;
                            if (void 0 !== t._storeID && t._storeID >= 0) {
                                for (var i in this._textureDictionary[t._storeID] = void 0, this._textureIDs) this._textureIDs[i] == t._storeID && delete this._textureIDs[i];
                                t._imageData && (t._imageData._storeID = void 0), t._imageData = t._storeID = void 0
                            }
                            void 0 !== t._activeIndex && this._batchTextures[t._activeIndex] === t && (this._batchTextures[t._activeIndex] = this._baseTextures[t._activeIndex]);
                            try {
                                t._frameBuffer && e.deleteFramebuffer(t._frameBuffer), t._frameBuffer = void 0
                            } catch (t) {
                                this.vocalDebug && console.log(t)
                            }
                            try {
                                e.deleteTexture(t)
                            } catch (t) {
                                this.vocalDebug && console.log(t)
                            }
                        }
                    }, e._backupBatchTextures = function(t, e) {
                        var i = this._webGLContext;
                        this._backupTextures || (this._backupTextures = []), void 0 === e && (e = this._backupTextures);
                        for (var r = 0; r < this._batchTextureCount; r++) i.activeTexture(i.TEXTURE0 + r), t ? this._batchTextures[r] = e[r] : (e[r] = this._batchTextures[r], this._batchTextures[r] = this._baseTextures[r]), i.bindTexture(i.TEXTURE_2D, this._batchTextures[r]), this.setTextureParams(i, this._batchTextures[r].isPOT);
                        t && e === this._backupTextures && (this._backupTextures = [])
                    }, e._batchDraw = function(t, e, i) {
                        this._isDrawing > 0 && this._drawBuffers(e), this._isDrawing++, this._drawID++, this.batchCardCount = 0, this.depth = 0, this._appendToBatchGroup(t, e, new x.Matrix2D, this.alpha, i), this.batchReason = "drawFinish", this._drawBuffers(e), this._isDrawing--
                    }, e._cacheDraw = function(t, e, i, r) {
                        var n, a = this._activeShader,
                            o = this._slotBlacklist,
                            h = this._maxTextureSlots - 1,
                            u = this._viewportWidth,
                            l = this._viewportHeight;
                        this.protectTextureSlot(h, !0);
                        var c = e.getMatrix();
                        (c = c.clone()).scale(1 / r.scale, 1 / r.scale), (c = c.invert()).translate(-r.offX / r.scale * e.scaleX, -r.offY / r.scale * e.scaleY);
                        var d = this._cacheContainer;
                        d.children = [e], d.transformMatrix = c, this._backupBatchTextures(!1), i && i.length ? this._drawFilters(e, i, r) : this.isCacheControlled ? (t.clear(t.COLOR_BUFFER_BIT), this._batchDraw(d, t, !0)) : (t.activeTexture(t.TEXTURE0 + h), e.cacheCanvas = this.getTargetRenderTexture(e, r._drawWidth, r._drawHeight), n = e.cacheCanvas, t.bindFramebuffer(t.FRAMEBUFFER, n._frameBuffer), this.updateViewport(r._drawWidth, r._drawHeight), this._projectionMatrix = this._projectionMatrixFlip, t.clear(t.COLOR_BUFFER_BIT), this._batchDraw(d, t, !0), t.bindFramebuffer(t.FRAMEBUFFER, null), this.updateViewport(u, l)), this._backupBatchTextures(!0), this.protectTextureSlot(h, !1), this._activeShader = a, this._slotBlacklist = o
                    }, e._drawFilters = function(t, e, i) {
                        var r, n = this._webGLContext,
                            a = this._maxTextureSlots - 1,
                            o = this._viewportWidth,
                            h = this._viewportHeight,
                            u = this._cacheContainer,
                            l = e.length;
                        n.activeTexture(n.TEXTURE0 + a), r = this.getTargetRenderTexture(t, i._drawWidth, i._drawHeight), n.bindFramebuffer(n.FRAMEBUFFER, r._frameBuffer), this.updateViewport(i._drawWidth, i._drawHeight), n.clear(n.COLOR_BUFFER_BIT), this._batchDraw(u, n, !0), n.activeTexture(n.TEXTURE0), n.bindTexture(n.TEXTURE_2D, r), this.setTextureParams(n);
                        var c = !1,
                            d = 0,
                            _ = e[0];
                        do this._activeShader = this.getFilterShader(_), this._activeShader && (n.activeTexture(n.TEXTURE0 + a), r = this.getTargetRenderTexture(t, i._drawWidth, i._drawHeight), n.bindFramebuffer(n.FRAMEBUFFER, r._frameBuffer), n.viewport(0, 0, i._drawWidth, i._drawHeight), n.clear(n.COLOR_BUFFER_BIT), this._drawCover(n, c), n.activeTexture(n.TEXTURE0), n.bindTexture(n.TEXTURE_2D, r), this.setTextureParams(n), (l > 1 || e[0]._multiPass) && (c = !c), _ = null !== _._multiPass ? _._multiPass : e[++d]); while (_);
                        this.isCacheControlled ? (n.bindFramebuffer(n.FRAMEBUFFER, null), this.updateViewport(o, h), this._activeShader = this.getFilterShader(this), n.clear(n.COLOR_BUFFER_BIT), this._drawCover(n, c)) : (c && (n.activeTexture(n.TEXTURE0 + a), r = this.getTargetRenderTexture(t, i._drawWidth, i._drawHeight), n.bindFramebuffer(n.FRAMEBUFFER, r._frameBuffer), this._activeShader = this.getFilterShader(this), n.viewport(0, 0, i._drawWidth, i._drawHeight), n.clear(n.COLOR_BUFFER_BIT), this._drawCover(n, !c)), n.bindFramebuffer(n.FRAMEBUFFER, null), this.updateViewport(o, h), t.cacheCanvas = r)
                    }, e._appendToBatchGroup = function(e, i, r, n, a) {
                        e._glMtx || (e._glMtx = new x.Matrix2D);
                        var o = e._glMtx;
                        o.copy(r), e.transformMatrix ? o.appendMatrix(e.transformMatrix) : o.appendTransform(e.x, e.y, e.scaleX, e.scaleY, e.rotation, e.skewX, e.skewY, e.regX, e.regY);
                        for (var h, u, l, c, d = e.children.length, _ = 0; d > _; _++) {
                            var f = e.children[_];
                            if (f.visible && n)
                                if ((!f.cacheCanvas || a) && (f._updateState && f._updateState(), f.children)) this._appendToBatchGroup(f, i, o, f.alpha * n);
                                else {
                                    this.batchCardCount + 1 > this._maxCardsPerBatch && (this.batchReason = "vertexOverflow", this._drawBuffers(i), this.batchCardCount = 0), f._glMtx || (f._glMtx = new x.Matrix2D);
                                    var p = f._glMtx;
                                    p.copy(o), f.transformMatrix ? p.appendMatrix(f.transformMatrix) : p.appendTransform(f.x, f.y, f.scaleX, f.scaleY, f.rotation, f.skewX, f.skewY, f.regX, f.regY);
                                    var g, m, v, b, w, y, T = f.cacheCanvas && !a;
                                    if (2 === f._webGLRenderStyle || T) v = !a && f.cacheCanvas || f.image;
                                    else {
                                        if (1 !== f._webGLRenderStyle || null === (b = f.spriteSheet.getFrame(f.currentFrame))) continue;
                                        v = b.image
                                    }
                                    var E = this._uvs,
                                        S = this._vertices,
                                        A = this._indices,
                                        P = this._alphas;
                                    if (v) {
                                        if (void 0 === v._storeID) w = this._loadTextureImage(i, v), this._insertTextureInBatch(i, w);
                                        else {
                                            if (!(w = this._textureDictionary[v._storeID])) {
                                                this.vocalDebug && console.log("Texture should not be looked up while not being stored.");
                                                continue
                                            }
                                            w._batchID !== this._batchID && this._insertTextureInBatch(i, w)
                                        }
                                        if (m = w._activeIndex, 2 === f._webGLRenderStyle || T) !T && f.sourceRect ? (f._uvRect || (f._uvRect = {}), y = f.sourceRect, (g = f._uvRect).t = y.y / v.height, g.l = y.x / v.width, g.b = (y.y + y.height) / v.height, g.r = (y.x + y.width) / v.width, h = 0, u = 0, l = y.width + h, c = y.height + u) : (g = t.UV_RECT, T ? (h = (y = f.bitmapCache).x + y._filterOffX / y.scale, u = y.y + y._filterOffY / y.scale, l = y._drawWidth / y.scale + h, c = y._drawHeight / y.scale + u) : (h = 0, u = 0, l = v.width + h, c = v.height + u));
                                        else if (1 === f._webGLRenderStyle) {
                                            var R = b.rect;
                                            (g = b.uvRect) || (g = t.buildUVRects(f.spriteSheet, f.currentFrame, !1)), h = -b.regX, u = -b.regY, l = R.width - b.regX, c = R.height - b.regY
                                        }
                                        var L = this.batchCardCount * t.INDICIES_PER_CARD,
                                            C = 2 * L;
                                        S[C] = h * p.a + u * p.c + p.tx, S[C + 1] = h * p.b + u * p.d + p.ty, S[C + 2] = h * p.a + c * p.c + p.tx, S[C + 3] = h * p.b + c * p.d + p.ty, S[C + 4] = l * p.a + u * p.c + p.tx, S[C + 5] = l * p.b + u * p.d + p.ty, S[C + 6] = S[C + 2], S[C + 7] = S[C + 3], S[C + 8] = S[C + 4], S[C + 9] = S[C + 5], S[C + 10] = l * p.a + c * p.c + p.tx, S[C + 11] = l * p.b + c * p.d + p.ty, E[C] = g.l, E[C + 1] = g.t, E[C + 2] = g.l, E[C + 3] = g.b, E[C + 4] = g.r, E[C + 5] = g.t, E[C + 6] = g.l, E[C + 7] = g.b, E[C + 8] = g.r, E[C + 9] = g.t, E[C + 10] = g.r, E[C + 11] = g.b, A[L] = A[L + 1] = A[L + 2] = A[L + 3] = A[L + 4] = A[L + 5] = m, P[L] = P[L + 1] = P[L + 2] = P[L + 3] = P[L + 4] = P[L + 5] = f.alpha * n, this.batchCardCount++
                                    }
                                }
                        }
                    }, e._drawBuffers = function(e) {
                        if (!(this.batchCardCount <= 0)) {
                            this.vocalDebug && console.log("Draw[" + this._drawID + ":" + this._batchID + "] : " + this.batchReason);
                            var i = this._activeShader,
                                r = this._vertexPositionBuffer,
                                n = this._textureIndexBuffer,
                                a = this._uvPositionBuffer,
                                o = this._alphaBuffer;
                            e.useProgram(i), e.bindBuffer(e.ARRAY_BUFFER, r), e.vertexAttribPointer(i.vertexPositionAttribute, r.itemSize, e.FLOAT, !1, 0, 0), e.bufferSubData(e.ARRAY_BUFFER, 0, this._vertices), e.bindBuffer(e.ARRAY_BUFFER, n), e.vertexAttribPointer(i.textureIndexAttribute, n.itemSize, e.FLOAT, !1, 0, 0), e.bufferSubData(e.ARRAY_BUFFER, 0, this._indices), e.bindBuffer(e.ARRAY_BUFFER, a), e.vertexAttribPointer(i.uvPositionAttribute, a.itemSize, e.FLOAT, !1, 0, 0), e.bufferSubData(e.ARRAY_BUFFER, 0, this._uvs), e.bindBuffer(e.ARRAY_BUFFER, o), e.vertexAttribPointer(i.alphaAttribute, o.itemSize, e.FLOAT, !1, 0, 0), e.bufferSubData(e.ARRAY_BUFFER, 0, this._alphas), e.uniformMatrix4fv(i.pMatrixUniform, e.FALSE, this._projectionMatrix);
                            for (var h = 0; h < this._batchTextureCount; h++) {
                                var u = this._batchTextures[h];
                                e.activeTexture(e.TEXTURE0 + h), e.bindTexture(e.TEXTURE_2D, u), this.setTextureParams(e, u.isPOT)
                            }
                            e.drawArrays(e.TRIANGLES, 0, this.batchCardCount * t.INDICIES_PER_CARD), this._batchID++
                        }
                    }, e._drawCover = function(e, i) {
                        this._isDrawing > 0 && this._drawBuffers(e), this.vocalDebug && console.log("Draw[" + this._drawID + ":" + this._batchID + "] : Cover");
                        var r = this._activeShader,
                            n = this._vertexPositionBuffer,
                            a = this._uvPositionBuffer;
                        e.clear(e.COLOR_BUFFER_BIT), e.useProgram(r), e.bindBuffer(e.ARRAY_BUFFER, n), e.vertexAttribPointer(r.vertexPositionAttribute, n.itemSize, e.FLOAT, !1, 0, 0), e.bufferSubData(e.ARRAY_BUFFER, 0, t.COVER_VERT), e.bindBuffer(e.ARRAY_BUFFER, a), e.vertexAttribPointer(r.uvPositionAttribute, a.itemSize, e.FLOAT, !1, 0, 0), e.bufferSubData(e.ARRAY_BUFFER, 0, i ? t.COVER_UV_FLIP : t.COVER_UV), e.uniform1i(r.samplerUniform, 0), e.uniform1f(r.uprightUniform, +!i), e.drawArrays(e.TRIANGLES, 0, t.INDICIES_PER_CARD)
                    }, x.StageGL = x.promote(t, "Stage")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.DisplayObject_constructor(), "string" == typeof t ? (this.image = document.createElement("img"), this.image.src = t) : this.image = t, this.sourceRect = null, this._webGLRenderStyle = x.DisplayObject._StageGL_BITMAP
                    }
                    var e = x.extend(t, x.DisplayObject);
                    e.initialize = t, e.isVisible = function() {
                        var t = this.image,
                            e = this.cacheCanvas || t && (t.naturalWidth || t.getContext || t.readyState >= 2);
                        return !!(this.visible && this.alpha > 0 && 0 != this.scaleX && 0 != this.scaleY && e)
                    }, e.draw = function(t, e) {
                        if (this.DisplayObject_draw(t, e)) return !0;
                        var i = this.image,
                            r = this.sourceRect;
                        if (i.getImage && (i = i.getImage()), !i) return !0;
                        if (r) {
                            var n = r.x,
                                a = r.y,
                                o = n + r.width,
                                h = a + r.height,
                                u = 0,
                                l = 0,
                                c = i.width,
                                d = i.height;
                            0 > n && (u -= n, n = 0), o > c && (o = c), 0 > a && (l -= a, a = 0), h > d && (h = d), t.drawImage(i, n, a, o - n, h - a, u, l, o - n, h - a)
                        } else t.drawImage(i, 0, 0);
                        return !0
                    }, e.getBounds = function() {
                        var t = this.DisplayObject_getBounds();
                        if (t) return t;
                        var e = this.image,
                            i = this.sourceRect || e;
                        return e && (e.naturalWidth || e.getContext || e.readyState >= 2) ? this._rectangle.setValues(0, 0, i.width, i.height) : null
                    }, e.clone = function(e) {
                        var i = this.image;
                        i && e && (i = i.cloneNode());
                        var r = new t(i);
                        return this.sourceRect && (r.sourceRect = this.sourceRect.clone()), this._cloneProps(r), r
                    }, e.toString = function() {
                        return "[Bitmap (name=" + this.name + ")]"
                    }, x.Bitmap = x.promote(t, "DisplayObject")
                }(), x = x || {},
                function() {
                    function t(t, e) {
                        this.DisplayObject_constructor(), this.currentFrame = 0, this.currentAnimation = null, this.paused = !0, this.spriteSheet = t, this.currentAnimationFrame = 0, this.framerate = 0, this._animation = null, this._currentFrame = null, this._skipAdvance = !1, this._webGLRenderStyle = x.DisplayObject._StageGL_SPRITE, null != e && this.gotoAndPlay(e)
                    }
                    var e = x.extend(t, x.DisplayObject);
                    e.initialize = t, e.isVisible = function() {
                        var t = this.cacheCanvas || this.spriteSheet.complete;
                        return !!(this.visible && this.alpha > 0 && 0 != this.scaleX && 0 != this.scaleY && t)
                    }, e.draw = function(t, e) {
                        if (this.DisplayObject_draw(t, e)) return !0;
                        this._normalizeFrame();
                        var i = this.spriteSheet.getFrame(0 | this._currentFrame);
                        if (!i) return !1;
                        var r = i.rect;
                        return r.width && r.height && t.drawImage(i.image, r.x, r.y, r.width, r.height, -i.regX, -i.regY, r.width, r.height), !0
                    }, e.play = function() {
                        this.paused = !1
                    }, e.stop = function() {
                        this.paused = !0
                    }, e.gotoAndPlay = function(t) {
                        this.paused = !1, this._skipAdvance = !0, this._goto(t)
                    }, e.gotoAndStop = function(t) {
                        this.paused = !0, this._goto(t)
                    }, e.advance = function(t) {
                        var e = this.framerate || this.spriteSheet.framerate;
                        this._normalizeFrame(e && null != t ? t / (1e3 / e) : 1)
                    }, e.getBounds = function() {
                        return this.DisplayObject_getBounds() || this.spriteSheet.getFrameBounds(this.currentFrame, this._rectangle)
                    }, e.clone = function() {
                        return this._cloneProps(new t(this.spriteSheet))
                    }, e.toString = function() {
                        return "[Sprite (name=" + this.name + ")]"
                    }, e._cloneProps = function(t) {
                        return this.DisplayObject__cloneProps(t), t.currentFrame = this.currentFrame, t.currentAnimation = this.currentAnimation, t.paused = this.paused, t.currentAnimationFrame = this.currentAnimationFrame, t.framerate = this.framerate, t._animation = this._animation, t._currentFrame = this._currentFrame, t._skipAdvance = this._skipAdvance, t
                    }, e._tick = function(t) {
                        this.paused || (this._skipAdvance || this.advance(t && t.delta), this._skipAdvance = !1), this.DisplayObject__tick(t)
                    }, e._normalizeFrame = function(t) {
                        t = t || 0;
                        var e, i = this._animation,
                            r = this.paused,
                            n = this._currentFrame;
                        if (i) {
                            var a = i.speed || 1,
                                o = this.currentAnimationFrame;
                            if (o + t * a >= (e = i.frames.length)) {
                                var h = i.next;
                                if (this._dispatchAnimationEnd(i, n, r, h, e - 1)) return;
                                if (h) return this._goto(h, t - (e - o) / a);
                                this.paused = !0, o = i.frames.length - 1
                            } else o += t * a;
                            this.currentAnimationFrame = o, this._currentFrame = i.frames[0 | o]
                        } else if ((n = this._currentFrame += t) >= (e = this.spriteSheet.getNumFrames()) && e > 0 && !this._dispatchAnimationEnd(i, n, r, e - 1) && (this._currentFrame -= e) >= e) return this._normalizeFrame();
                        n = 0 | this._currentFrame, this.currentFrame != n && (this.currentFrame = n, this.dispatchEvent("change"))
                    }, e._dispatchAnimationEnd = function(t, e, i, r, n) {
                        var a = t ? t.name : null;
                        if (this.hasEventListener("animationend")) {
                            var o = new x.Event("animationend");
                            o.name = a, o.next = r, this.dispatchEvent(o)
                        }
                        var h = this._animation != t || this._currentFrame != e;
                        return h || i || !this.paused || (this.currentAnimationFrame = n, h = !0), h
                    }, e._goto = function(t, e) {
                        if (this.currentAnimationFrame = 0, isNaN(t)) {
                            var i = this.spriteSheet.getAnimation(t);
                            i && (this._animation = i, this.currentAnimation = t, this._normalizeFrame(e))
                        } else this.currentAnimation = this._animation = null, this._currentFrame = t, this._normalizeFrame()
                    }, x.Sprite = x.promote(t, "DisplayObject")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.DisplayObject_constructor(), this.graphics = t || new x.Graphics
                    }
                    var e = x.extend(t, x.DisplayObject);
                    e.isVisible = function() {
                        var t = this.cacheCanvas || this.graphics && !this.graphics.isEmpty();
                        return !!(this.visible && this.alpha > 0 && 0 != this.scaleX && 0 != this.scaleY && t)
                    }, e.draw = function(t, e) {
                        return !!this.DisplayObject_draw(t, e) || (this.graphics.draw(t, this), !0)
                    }, e.clone = function(e) {
                        var i = e && this.graphics ? this.graphics.clone() : this.graphics;
                        return this._cloneProps(new t(i))
                    }, e.toString = function() {
                        return "[Shape (name=" + this.name + ")]"
                    }, x.Shape = x.promote(t, "DisplayObject")
                }(), x = x || {},
                function() {
                    function t(t, e, i) {
                        this.DisplayObject_constructor(), this.text = t, this.font = e, this.color = i, this.textAlign = "left", this.textBaseline = "top", this.maxWidth = null, this.outline = 0, this.lineHeight = 0, this.lineWidth = null
                    }
                    var e = x.extend(t, x.DisplayObject),
                        i = x.createCanvas ? x.createCanvas() : document.createElement("canvas");
                    i.getContext && (t._workingContext = i.getContext("2d"), i.width = i.height = 1), t.H_OFFSETS = {
                        start: 0,
                        left: 0,
                        center: -.5,
                        end: -1,
                        right: -1
                    }, t.V_OFFSETS = {
                        top: 0,
                        hanging: -.01,
                        middle: -.4,
                        alphabetic: -.8,
                        ideographic: -.85,
                        bottom: -1
                    }, e.isVisible = function() {
                        var t = this.cacheCanvas || null != this.text && "" !== this.text;
                        return !!(this.visible && this.alpha > 0 && 0 != this.scaleX && 0 != this.scaleY && t)
                    }, e.draw = function(t, e) {
                        if (this.DisplayObject_draw(t, e)) return !0;
                        var i = this.color || "#000";
                        return this.outline ? (t.strokeStyle = i, t.lineWidth = +this.outline) : t.fillStyle = i, this._drawText(this._prepContext(t)), !0
                    }, e.getMeasuredWidth = function() {
                        return this._getMeasuredWidth(this.text)
                    }, e.getMeasuredLineHeight = function() {
                        return 1.2 * this._getMeasuredWidth("M")
                    }, e.getMeasuredHeight = function() {
                        return this._drawText(null, {}).height
                    }, e.getBounds = function() {
                        var e = this.DisplayObject_getBounds();
                        if (e) return e;
                        if (null == this.text || "" === this.text) return null;
                        var i = this._drawText(null, {}),
                            r = this.maxWidth && this.maxWidth < i.width ? this.maxWidth : i.width,
                            n = r * t.H_OFFSETS[this.textAlign || "left"],
                            a = (this.lineHeight || this.getMeasuredLineHeight()) * t.V_OFFSETS[this.textBaseline || "top"];
                        return this._rectangle.setValues(n, a, r, i.height)
                    }, e.getMetrics = function() {
                        var e = {
                            lines: []
                        };
                        return e.lineHeight = this.lineHeight || this.getMeasuredLineHeight(), e.vOffset = e.lineHeight * t.V_OFFSETS[this.textBaseline || "top"], this._drawText(null, e, e.lines)
                    }, e.clone = function() {
                        return this._cloneProps(new t(this.text, this.font, this.color))
                    }, e.toString = function() {
                        return "[Text (text=" + (this.text.length > 20 ? this.text.substr(0, 17) + "..." : this.text) + ")]"
                    }, e._cloneProps = function(t) {
                        return this.DisplayObject__cloneProps(t), t.textAlign = this.textAlign, t.textBaseline = this.textBaseline, t.maxWidth = this.maxWidth, t.outline = this.outline, t.lineHeight = this.lineHeight, t.lineWidth = this.lineWidth, t
                    }, e._prepContext = function(t) {
                        return t.font = this.font || "10px sans-serif", t.textAlign = this.textAlign || "left", t.textBaseline = this.textBaseline || "top", t.lineJoin = "miter", t.miterLimit = 2.5, t
                    }, e._drawText = function(e, i, r) {
                        var n = !!e;
                        n || ((e = t._workingContext).save(), this._prepContext(e));
                        for (var a = this.lineHeight || this.getMeasuredLineHeight(), o = 0, h = 0, u = String(this.text).split(/(?:\r\n|\r|\n)/), l = 0, c = u.length; c > l; l++) {
                            var d = u[l],
                                _ = null;
                            if (null != this.lineWidth && (_ = e.measureText(d).width) > this.lineWidth) {
                                var f = d.split(/(\s)/);
                                d = f[0], _ = e.measureText(d).width;
                                for (var p = 1, g = f.length; g > p; p += 2) {
                                    var m = e.measureText(f[p] + f[p + 1]).width;
                                    _ + m > this.lineWidth ? (n && this._drawTextLine(e, d, h * a), r && r.push(d), _ > o && (o = _), d = f[p + 1], _ = e.measureText(d).width, h++) : (d += f[p] + f[p + 1], _ += m)
                                }
                            }
                            n && this._drawTextLine(e, d, h * a), r && r.push(d), i && null == _ && (_ = e.measureText(d).width), _ > o && (o = _), h++
                        }
                        return i && (i.width = o, i.height = h * a), n || e.restore(), i
                    }, e._drawTextLine = function(t, e, i) {
                        this.outline ? t.strokeText(e, 0, i, this.maxWidth || 65535) : t.fillText(e, 0, i, this.maxWidth || 65535)
                    }, e._getMeasuredWidth = function(e) {
                        var i = t._workingContext;
                        i.save();
                        var r = this._prepContext(i).measureText(e).width;
                        return i.restore(), r
                    }, x.Text = x.promote(t, "DisplayObject")
                }(), x = x || {},
                function() {
                    function t(t, e) {
                        this.Container_constructor(), this.text = t || "", this.spriteSheet = e, this.lineHeight = 0, this.letterSpacing = 0, this.spaceWidth = 0, this._oldProps = {
                            text: 0,
                            spriteSheet: 0,
                            lineHeight: 0,
                            letterSpacing: 0,
                            spaceWidth: 0
                        }, this._oldStage = null, this._drawAction = null
                    }
                    var e = x.extend(t, x.Container);
                    t.maxPoolSize = 100, t._spritePool = [], e.draw = function(t, e) {
                        this.DisplayObject_draw(t, e) || (this._updateState(), this.Container_draw(t, e))
                    }, e.getBounds = function() {
                        return this._updateText(), this.Container_getBounds()
                    }, e.isVisible = function() {
                        var t = this.cacheCanvas || this.spriteSheet && this.spriteSheet.complete && this.text;
                        return !!(this.visible && this.alpha > 0 && 0 !== this.scaleX && 0 !== this.scaleY && t)
                    }, e.clone = function() {
                        return this._cloneProps(new t(this.text, this.spriteSheet))
                    }, e.addChild = e.addChildAt = e.removeChild = e.removeChildAt = e.removeAllChildren = function() {}, e._updateState = function() {
                        this._updateText()
                    }, e._cloneProps = function(t) {
                        return this.Container__cloneProps(t), t.lineHeight = this.lineHeight, t.letterSpacing = this.letterSpacing, t.spaceWidth = this.spaceWidth, t
                    }, e._getFrameIndex = function(t, e) {
                        var i, r = e.getAnimation(t);
                        return r || (t != (i = t.toUpperCase()) || t != (i = t.toLowerCase()) || (i = null), i && (r = e.getAnimation(i))), r && r.frames[0]
                    }, e._getFrame = function(t, e) {
                        var i = this._getFrameIndex(t, e);
                        return null == i ? i : e.getFrame(i)
                    }, e._getLineHeight = function(t) {
                        var e = this._getFrame("1", t) || this._getFrame("T", t) || this._getFrame("L", t) || t.getFrame(0);
                        return e ? e.rect.height : 1
                    }, e._getSpaceWidth = function(t) {
                        var e = this._getFrame("1", t) || this._getFrame("l", t) || this._getFrame("e", t) || this._getFrame("a", t) || t.getFrame(0);
                        return e ? e.rect.width : 1
                    }, e._updateText = function() {
                        var e, i = 0,
                            r = 0,
                            n = this._oldProps,
                            a = !1,
                            o = this.spaceWidth,
                            h = this.lineHeight,
                            u = this.spriteSheet,
                            l = t._spritePool,
                            c = this.children,
                            d = 0,
                            _ = c.length;
                        for (var f in n) n[f] != this[f] && (n[f] = this[f], a = !0);
                        if (a) {
                            var p = !!this._getFrame(" ", u);
                            p || o || (o = this._getSpaceWidth(u)), h || (h = this._getLineHeight(u));
                            for (var g = 0, m = this.text.length; m > g; g++) {
                                var v = this.text.charAt(g);
                                if (" " != v || p)
                                    if ("\n" != v && "\r" != v) {
                                        var b = this._getFrameIndex(v, u);
                                        null != b && (_ > d ? e = c[d] : (c.push(e = l.length ? l.pop() : new x.Sprite), e.parent = this, _++), e.spriteSheet = u, e.gotoAndStop(b), e.x = i, e.y = r, d++, i += e.getBounds().width + this.letterSpacing)
                                    } else "\r" == v && "\n" == this.text.charAt(g + 1) && g++, i = 0, r += h;
                                else i += o
                            }
                            for (; _ > d;) l.push(e = c.pop()), e.parent = null, _--;
                            l.length > t.maxPoolSize && (l.length = t.maxPoolSize)
                        }
                    }, x.BitmapText = x.promote(t, "Container")
                }(), x = x || {},
                function() {
                    function t(e) {
                        var i, r, n, a;
                        this.Container_constructor(), t.inited || t.init(), e instanceof String || arguments.length > 1 ? (i = e, r = arguments[1], n = arguments[2], a = arguments[3], null == n && (n = -1), e = null) : e && (i = e.mode, r = e.startPosition, n = e.loop, a = e.labels), e || (e = {
                            labels: a
                        }), this.mode = i || t.INDEPENDENT, this.startPosition = r || 0, this.loop = !0 === n ? -1 : n || 0, this.currentFrame = 0, this.paused = e.paused || !1, this.actionsEnabled = !0, this.autoReset = !0, this.frameBounds = this.frameBounds || e.frameBounds, this.framerate = null, e.useTicks = e.paused = !0, this.timeline = new x.Timeline(e), this._synchOffset = 0, this._rawPosition = -1, this._bound_resolveState = this._resolveState.bind(this), this._t = 0, this._managed = {}
                    }

                    function e() {
                        throw "MovieClipPlugin cannot be instantiated."
                    }
                    var i = x.extend(t, x.Container);
                    t.INDEPENDENT = "independent", t.SINGLE_FRAME = "single", t.SYNCHED = "synched", t.inited = !1, t.init = function() {
                        t.inited || (e.install(), t.inited = !0)
                    }, i._getLabels = function() {
                        return this.timeline.getLabels()
                    }, i.getLabels = x.deprecate(i._getLabels, "MovieClip.getLabels"), i._getCurrentLabel = function() {
                        return this.timeline.currentLabel
                    }, i.getCurrentLabel = x.deprecate(i._getCurrentLabel, "MovieClip.getCurrentLabel"), i._getDuration = function() {
                        return this.timeline.duration
                    }, i.getDuration = x.deprecate(i._getDuration, "MovieClip.getDuration");
                    try {
                        Object.defineProperties(i, {
                            labels: {
                                get: i._getLabels
                            },
                            currentLabel: {
                                get: i._getCurrentLabel
                            },
                            totalFrames: {
                                get: i._getDuration
                            },
                            duration: {
                                get: i._getDuration
                            }
                        })
                    } catch (t) {}
                    i.initialize = t, i.isVisible = function() {
                        return !!(this.visible && this.alpha > 0 && 0 != this.scaleX && 0 != this.scaleY)
                    }, i.draw = function(t, e) {
                        return !!this.DisplayObject_draw(t, e) || (this._updateState(), this.Container_draw(t, e), !0)
                    }, i.play = function() {
                        this.paused = !1
                    }, i.stop = function() {
                        this.paused = !0
                    }, i.gotoAndPlay = function(t) {
                        this.paused = !1, this._goto(t)
                    }, i.gotoAndStop = function(t) {
                        this.paused = !0, this._goto(t)
                    }, i.advance = function(e) {
                        var i = t.INDEPENDENT;
                        if (this.mode === i) {
                            for (var r = this, n = r.framerate;
                                (r = r.parent) && null === n;) r.mode === i && (n = r._framerate);
                            if (this._framerate = n, !this.paused) {
                                var a = null !== n && -1 !== n && null !== e ? e / (1e3 / n) + this._t : 1,
                                    o = 0 | a;
                                for (this._t = a - o; o--;) this._updateTimeline(this._rawPosition + 1, !1)
                            }
                        }
                    }, i.clone = function() {
                        throw "MovieClip cannot be cloned."
                    }, i.toString = function() {
                        return "[MovieClip (name=" + this.name + ")]"
                    }, i._updateState = function() {
                        (-1 === this._rawPosition || this.mode !== t.INDEPENDENT) && this._updateTimeline(-1)
                    }, i._tick = function(t) {
                        this.advance(t && t.delta), this.Container__tick(t)
                    }, i._goto = function(t) {
                        var e = this.timeline.resolve(t);
                        null != e && (this._t = 0, this._updateTimeline(e, !0))
                    }, i._reset = function() {
                        this._rawPosition = -1, this._t = this.currentFrame = 0, this.paused = !1
                    }, i._updateTimeline = function(e, i) {
                        var r = this.mode !== t.INDEPENDENT,
                            n = this.timeline;
                        r && (e = this.startPosition + (this.mode === t.SINGLE_FRAME ? 0 : this._synchOffset)), 0 > e && (e = 0), (this._rawPosition !== e || r) && (this._rawPosition = e, n.loop = this.loop, n.setPosition(e, r || !this.actionsEnabled, i, this._bound_resolveState))
                    }, i._renderFirstFrame = function() {
                        var t = this.timeline,
                            e = t.rawPosition;
                        t.setPosition(0, !0, !0, this._bound_resolveState), t.rawPosition = e
                    }, i._resolveState = function() {
                        var t = this.timeline;
                        for (var e in this.currentFrame = t.position, this._managed) this._managed[e] = 1;
                        for (var i = t.tweens, r = 0, n = i.length; n > r; r++) {
                            var a = i[r],
                                o = a.target;
                            if (o !== this && !a.passive) {
                                var h = a._stepPosition;
                                o instanceof x.DisplayObject ? this._addManagedChild(o, h) : this._setState(o.state, h)
                            }
                        }
                        var u = this.children;
                        for (r = u.length - 1; r >= 0; r--) {
                            var l = u[r].id;
                            1 === this._managed[l] && (this.removeChildAt(r), delete this._managed[l])
                        }
                    }, i._setState = function(t, e) {
                        if (t)
                            for (var i = t.length - 1; i >= 0; i--) {
                                var r = t[i],
                                    n = r.t,
                                    a = r.p;
                                for (var o in a) n[o] = a[o];
                                this._addManagedChild(n, e)
                            }
                    }, i._addManagedChild = function(e, i) {
                        e._off || (this.addChildAt(e, 0), e instanceof t && (e._synchOffset = i, e.mode === t.INDEPENDENT && e.autoReset && !this._managed[e.id] && e._reset()), this._managed[e.id] = 2)
                    }, i._getBounds = function(t, e) {
                        var i = this.DisplayObject_getBounds();
                        return i || this.frameBounds && (i = this._rectangle.copy(this.frameBounds[this.currentFrame])), i ? this._transformBounds(i, t, e) : this.Container__getBounds(t, e)
                    }, x.MovieClip = x.promote(t, "Container"), e.priority = 100, e.ID = "MovieClip", e.install = function() {
                        x.Tween._installPlugin(e)
                    }, e.init = function(i, r, n) {
                        "startPosition" === r && i.target instanceof t && i._addPlugin(e)
                    }, e.step = function(t, e, i) {}, e.change = function(t, e, i, r, n, a) {
                        return "startPosition" === i ? 1 === n ? e.props[i] : e.prev.props[i] : void 0
                    }
                }(), x = x || {},
                function() {
                    function t() {
                        throw "SpriteSheetUtils cannot be instantiated"
                    }
                    var e = x.createCanvas ? x.createCanvas() : document.createElement("canvas");
                    e.getContext && (t._workingCanvas = e, t._workingContext = e.getContext("2d"), e.width = e.height = 1), t.extractFrame = function(e, i) {
                        isNaN(i) && (i = e.getAnimation(i).frames[0]);
                        var r = e.getFrame(i);
                        if (!r) return null;
                        var n = r.rect,
                            a = t._workingCanvas;
                        a.width = n.width, a.height = n.height, t._workingContext.drawImage(r.image, n.x, n.y, n.width, n.height, 0, 0, n.width, n.height);
                        var o = document.createElement("img");
                        return o.src = a.toDataURL("image/png"), o
                    }, t.addFlippedFrames = x.deprecate(null, "SpriteSheetUtils.addFlippedFrames"), t.mergeAlpha = x.deprecate(null, "SpriteSheetUtils.mergeAlpha"), t._flip = function(e, i, r, n) {
                        for (var a = e._images, o = t._workingCanvas, h = t._workingContext, u = a.length / i, l = 0; u > l; l++) {
                            var c = a[l];
                            c.__tmp = l, h.setTransform(1, 0, 0, 1, 0, 0), h.clearRect(0, 0, o.width + 1, o.height + 1), o.width = c.width, o.height = c.height, h.setTransform(r ? -1 : 1, 0, 0, n ? -1 : 1, r ? c.width : 0, n ? c.height : 0), h.drawImage(c, 0, 0);
                            var d = document.createElement("img");
                            d.src = o.toDataURL("image/png"), d.width = c.width || c.naturalWidth, d.height = c.height || c.naturalHeight, a.push(d)
                        }
                        var _ = e._frames,
                            f = _.length / i;
                        for (l = 0; f > l; l++) {
                            var p = (c = _[l]).rect.clone(),
                                g = {
                                    image: d = a[c.image.__tmp + u * i],
                                    rect: p,
                                    regX: c.regX,
                                    regY: c.regY
                                };
                            r && (p.x = (d.width || d.naturalWidth) - p.x - p.width, g.regX = p.width - c.regX), n && (p.y = (d.height || d.naturalHeight) - p.y - p.height, g.regY = p.height - c.regY), _.push(g)
                        }
                        var m = "_" + (r ? "h" : "") + (n ? "v" : ""),
                            v = e._animations,
                            b = e._data,
                            w = v.length / i;
                        for (l = 0; w > l; l++) {
                            var y = v[l];
                            c = b[y];
                            var T = {
                                name: y + m,
                                speed: c.speed,
                                next: c.next,
                                frames: []
                            };
                            c.next && (T.next += m), _ = c.frames;
                            for (var x = 0, E = _.length; E > x; x++) T.frames.push(_[x] + f * i);
                            b[T.name] = T, v.push(T.name)
                        }
                    }, x.SpriteSheetUtils = t
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.EventDispatcher_constructor(), this.maxWidth = 2048, this.maxHeight = 2048, this.spriteSheet = null, this.scale = 1, this.padding = 1, this.timeSlice = .3, this.progress = -1, this.framerate = t || 0, this._frames = [], this._animations = {}, this._data = null, this._nextFrameIndex = 0, this._index = 0, this._timerID = null, this._scale = 1
                    }
                    var e = x.extend(t, x.EventDispatcher);
                    t.ERR_DIMENSIONS = "frame dimensions exceed max spritesheet dimensions", t.ERR_RUNNING = "a build is already running", e.addFrame = function(e, i, r, n, a) {
                        if (this._data) throw t.ERR_RUNNING;
                        var o = i || e.bounds || e.nominalBounds;
                        return !o && e.getBounds && (o = e.getBounds()), o ? (r = r || 1, this._frames.push({
                            source: e,
                            sourceRect: o,
                            scale: r,
                            funct: n,
                            data: a,
                            index: this._frames.length,
                            height: o.height * r
                        }) - 1) : null
                    }, e.addAnimation = function(e, i, r, n) {
                        if (this._data) throw t.ERR_RUNNING;
                        this._animations[e] = {
                            frames: i,
                            next: r,
                            speed: n
                        }
                    }, e.addMovieClip = function(e, i, r, n, a, o) {
                        if (this._data) throw t.ERR_RUNNING;
                        var h = e.frameBounds,
                            u = i || e.bounds || e.nominalBounds;
                        if (!u && e.getBounds && (u = e.getBounds()), u || h) {
                            var l, c, d = this._frames.length,
                                _ = e.timeline.duration;
                            for (l = 0; _ > l; l++) {
                                var f = h && h[l] ? h[l] : u;
                                this.addFrame(e, f, r, this._setupMovieClipFrame, {
                                    i: l,
                                    f: n,
                                    d: a
                                })
                            }
                            var p = e.timeline._labels,
                                g = [];
                            for (var m in p) g.push({
                                index: p[m],
                                label: m
                            });
                            if (g.length)
                                for (g.sort(function(t, e) {
                                        return t.index - e.index
                                    }), l = 0, c = g.length; c > l; l++) {
                                    for (var v = g[l].label, b = d + g[l].index, w = d + (l == c - 1 ? _ : g[l + 1].index), y = [], T = b; w > T; T++) y.push(T);
                                    (!o || (v = o(v, e, b, w))) && this.addAnimation(v, y, !0)
                                }
                        }
                    }, e.build = function() {
                        if (this._data) throw t.ERR_RUNNING;
                        for (this._startBuild(); this._drawNext(););
                        return this._endBuild(), this.spriteSheet
                    }, e.buildAsync = function(e) {
                        if (this._data) throw t.ERR_RUNNING;
                        this.timeSlice = e, this._startBuild();
                        var i = this;
                        this._timerID = setTimeout(function() {
                            i._run()
                        }, 50 - 50 * Math.max(.01, Math.min(.99, this.timeSlice || .3)))
                    }, e.stopAsync = function() {
                        clearTimeout(this._timerID), this._data = null
                    }, e.clone = function() {
                        throw "SpriteSheetBuilder cannot be cloned."
                    }, e.toString = function() {
                        return "[SpriteSheetBuilder]"
                    }, e._startBuild = function() {
                        var e = this.padding || 0;
                        this.progress = 0, this.spriteSheet = null, this._index = 0, this._scale = this.scale;
                        var i = [];
                        this._data = {
                            images: [],
                            frames: i,
                            framerate: this.framerate,
                            animations: this._animations
                        };
                        var r = this._frames.slice();
                        if (r.sort(function(t, e) {
                                return t.height <= e.height ? -1 : 1
                            }), r[r.length - 1].height + 2 * e > this.maxHeight) throw t.ERR_DIMENSIONS;
                        for (var n = 0, a = 0, o = 0; r.length;) {
                            var h = this._fillRow(r, n, o, i, e);
                            if (h.w > a && (a = h.w), n += h.h, !h.h || !r.length) {
                                var u = x.createCanvas ? x.createCanvas() : document.createElement("canvas");
                                u.width = this._getSize(a, this.maxWidth), u.height = this._getSize(n, this.maxHeight), this._data.images[o] = u, h.h || (a = n = 0, o++)
                            }
                        }
                    }, e._setupMovieClipFrame = function(t, e) {
                        var i = t.actionsEnabled;
                        t.actionsEnabled = !1, t.gotoAndStop(e.i), t.actionsEnabled = i, e.f && e.f(t, e.d, e.i)
                    }, e._getSize = function(t, e) {
                        for (var i = 4; Math.pow(2, ++i) < t;);
                        return Math.min(e, Math.pow(2, i))
                    }, e._fillRow = function(e, i, r, n, a) {
                        var o = this.maxWidth,
                            h = this.maxHeight;
                        i += a;
                        for (var u = h - i, l = a, c = 0, d = e.length - 1; d >= 0; d--) {
                            var _ = e[d],
                                f = this._scale * _.scale,
                                p = _.sourceRect,
                                g = _.source,
                                m = Math.floor(f * p.x - a),
                                v = Math.floor(f * p.y - a),
                                b = Math.ceil(f * p.height + 2 * a),
                                w = Math.ceil(f * p.width + 2 * a);
                            if (w > o) throw t.ERR_DIMENSIONS;
                            b > u || l + w > o || (_.img = r, _.rect = new x.Rectangle(l, i, w, b), c = c || b, e.splice(d, 1), n[_.index] = [l, i, w, b, r, Math.round(-m + f * g.regX - a), Math.round(-v + f * g.regY - a)], l += w)
                        }
                        return {
                            w: l,
                            h: c
                        }
                    }, e._endBuild = function() {
                        this.spriteSheet = new x.SpriteSheet(this._data), this._data = null, this.progress = 1, this.dispatchEvent("complete")
                    }, e._run = function() {
                        for (var t = 50 * Math.max(.01, Math.min(.99, this.timeSlice || .3)), e = (new Date).getTime() + t, i = !1; e > (new Date).getTime();)
                            if (!this._drawNext()) {
                                i = !0;
                                break
                            } if (i) this._endBuild();
                        else {
                            var r = this;
                            this._timerID = setTimeout(function() {
                                r._run()
                            }, 50 - t)
                        }
                        var n = this.progress = this._index / this._frames.length;
                        if (this.hasEventListener("progress")) {
                            var a = new x.Event("progress");
                            a.progress = n, this.dispatchEvent(a)
                        }
                    }, e._drawNext = function() {
                        var t = this._frames[this._index],
                            e = t.scale * this._scale,
                            i = t.rect,
                            r = t.sourceRect,
                            n = this._data.images[t.img].getContext("2d");
                        return t.funct && t.funct(t.source, t.data), n.save(), n.beginPath(), n.rect(i.x, i.y, i.width, i.height), n.clip(), n.translate(Math.ceil(i.x - r.x * e), Math.ceil(i.y - r.y * e)), n.scale(e, e), t.source.draw(n), n.restore(), ++this._index < this._frames.length
                    }, x.SpriteSheetBuilder = x.promote(t, "EventDispatcher")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.DisplayObject_constructor(), "string" == typeof t && (t = document.getElementById(t)), this.mouseEnabled = !1;
                        var e = t.style;
                        e.position = "absolute", e.transformOrigin = e.WebkitTransformOrigin = e.msTransformOrigin = e.MozTransformOrigin = e.OTransformOrigin = "0% 0%", this.htmlElement = t, this._oldProps = null, this._oldStage = null, this._drawAction = null
                    }
                    var e = x.extend(t, x.DisplayObject);
                    e.isVisible = function() {
                        return null != this.htmlElement
                    }, e.draw = function(t, e) {
                        return !0
                    }, e.cache = function() {}, e.uncache = function() {}, e.updateCache = function() {}, e.hitTest = function() {}, e.localToGlobal = function() {}, e.globalToLocal = function() {}, e.localToLocal = function() {}, e.clone = function() {
                        throw "DOMElement cannot be cloned."
                    }, e.toString = function() {
                        return "[DOMElement (name=" + this.name + ")]"
                    }, e._tick = function(t) {
                        var e = this.stage;
                        e && e !== this._oldStage && (this._drawAction && e.off("drawend", this._drawAction), this._drawAction = e.on("drawend", this._handleDrawEnd, this), this._oldStage = e), this.DisplayObject__tick(t)
                    }, e._handleDrawEnd = function(t) {
                        var e = this.htmlElement;
                        if (e) {
                            var i = e.style,
                                r = this.getConcatenatedDisplayProps(this._props),
                                n = r.matrix,
                                a = r.visible ? "visible" : "hidden";
                            if (a != i.visibility && (i.visibility = a), r.visible) {
                                var o = this._oldProps,
                                    h = o && o.matrix;
                                if (!h || !h.equals(n)) {
                                    var u = "matrix(" + (1e4 * n.a | 0) / 1e4 + "," + (1e4 * n.b | 0) / 1e4 + "," + (1e4 * n.c | 0) / 1e4 + "," + (1e4 * n.d | 0) / 1e4 + "," + (n.tx + .5 | 0);
                                    i.transform = i.WebkitTransform = i.OTransform = i.msTransform = u + "," + (n.ty + .5 | 0) + ")", i.MozTransform = u + "px," + (n.ty + .5 | 0) + "px)", o || (o = this._oldProps = new x.DisplayProps(!0, null)), o.matrix.copy(n)
                                }
                                o.alpha != r.alpha && (i.opacity = "" + (1e4 * r.alpha | 0) / 1e4, o.alpha = r.alpha)
                            }
                        }
                    }, x.DOMElement = x.promote(t, "DisplayObject")
                }(), x = x || {},
                function() {
                    function t() {
                        this.usesContext = !1, this._multiPass = null, this.VTX_SHADER_BODY = null, this.FRAG_SHADER_BODY = null
                    }
                    var e = t.prototype;
                    e.getBounds = function(t) {
                        return t
                    }, e.shaderParamSetup = function(t, e, i) {}, e.applyFilter = function(t, e, i, r, n, a, o, h) {
                        a = a || t, null == o && (o = e), null == h && (h = i);
                        try {
                            var u = t.getImageData(e, i, r, n)
                        } catch (t) {
                            return !1
                        }
                        return !!this._applyFilter(u) && (a.putImageData(u, o, h), !0)
                    }, e.toString = function() {
                        return "[Filter]"
                    }, e.clone = function() {
                        return new t
                    }, e._applyFilter = function(t) {
                        return !0
                    }, x.Filter = t
                }(), x = x || {},
                function() {
                    function t() {
                        this.width = void 0, this.height = void 0, this.x = void 0, this.y = void 0, this.scale = 1, this.offX = 0, this.offY = 0, this.cacheID = 0, this._filterOffX = 0, this._filterOffY = 0, this._cacheDataURLID = 0, this._cacheDataURL = null, this._drawWidth = 0, this._drawHeight = 0
                    }
                    var e = t.prototype;
                    t.getFilterBounds = function(t, e) {
                        e || (e = new x.Rectangle);
                        var i = t.filters,
                            r = i && i.length;
                        if (0 >= !!r) return e;
                        for (var n = 0; r > n; n++) {
                            var a = i[n];
                            if (a && a.getBounds) {
                                var o = a.getBounds();
                                o && (0 == n ? e.setValues(o.x, o.y, o.width, o.height) : e.extend(o.x, o.y, o.width, o.height))
                            }
                        }
                        return e
                    }, e.toString = function() {
                        return "[BitmapCache]"
                    }, e.define = function(t, e, i, r, n, a, o) {
                        if (!t) throw "No symbol to cache";
                        this._options = o, this.target = t, this.width = r >= 1 ? r : 1, this.height = n >= 1 ? n : 1, this.x = e || 0, this.y = i || 0, this.scale = a || 1, this.update()
                    }, e.update = function(e) {
                        if (!this.target) throw "define() must be called before update()";
                        var i = t.getFilterBounds(this.target),
                            r = this.target.cacheCanvas;
                        this._drawWidth = Math.ceil(this.width * this.scale) + i.width, this._drawHeight = Math.ceil(this.height * this.scale) + i.height, r && this._drawWidth == r.width && this._drawHeight == r.height || this._updateSurface(), this._filterOffX = i.x, this._filterOffY = i.y, this.offX = this.x * this.scale + this._filterOffX, this.offY = this.y * this.scale + this._filterOffY, this._drawToCache(e), this.cacheID = this.cacheID ? this.cacheID + 1 : 1
                    }, e.release = function() {
                        if (this._webGLCache) this._webGLCache.isCacheControlled || (this.__lastRT && (this.__lastRT = void 0), this.__rtA && this._webGLCache._killTextureObject(this.__rtA), this.__rtB && this._webGLCache._killTextureObject(this.__rtB), this.target && this.target.cacheCanvas && this._webGLCache._killTextureObject(this.target.cacheCanvas)), this._webGLCache = !1;
                        else {
                            var t = this.target.stage;
                            t instanceof x.StageGL && t.releaseTexture(this.target.cacheCanvas)
                        }
                        this.target = this.target.cacheCanvas = null, this.cacheID = this._cacheDataURLID = this._cacheDataURL = void 0, this.width = this.height = this.x = this.y = this.offX = this.offY = 0, this.scale = 1
                    }, e.getCacheDataURL = function() {
                        var t = this.target && this.target.cacheCanvas;
                        return t ? (this.cacheID != this._cacheDataURLID && (this._cacheDataURLID = this.cacheID, this._cacheDataURL = t.toDataURL ? t.toDataURL() : null), this._cacheDataURL) : null
                    }, e.draw = function(t) {
                        return !!this.target && (t.drawImage(this.target.cacheCanvas, this.x + this._filterOffX / this.scale, this.y + this._filterOffY / this.scale, this._drawWidth / this.scale, this._drawHeight / this.scale), !0)
                    }, e._updateSurface = function() {
                        if (!this._options || !this._options.useGL) {
                            var t = this.target.cacheCanvas;
                            return t || (t = this.target.cacheCanvas = x.createCanvas ? x.createCanvas() : document.createElement("canvas")), t.width = this._drawWidth, void(t.height = this._drawHeight)
                        }
                        if (!this._webGLCache)
                            if ("stage" === this._options.useGL) {
                                if (!this.target.stage || !this.target.stage.isWebGL) throw "Cannot use 'stage' for cache because the object's parent stage is " + (this.target.stage ? "non WebGL." : "not set, please addChild to the correct stage.");
                                this.target.cacheCanvas = !0, this._webGLCache = this.target.stage
                            } else if ("new" === this._options.useGL) this.target.cacheCanvas = document.createElement("canvas"), this._webGLCache = new x.StageGL(this.target.cacheCanvas, {
                            antialias: !0,
                            transparent: !0,
                            autoPurge: -1
                        }), this._webGLCache.isCacheControlled = !0;
                        else {
                            if (!(this._options.useGL instanceof x.StageGL)) throw "Invalid option provided to useGL, expected ['stage', 'new', StageGL, undefined], got " + this._options.useGL;
                            this.target.cacheCanvas = !0, this._webGLCache = this._options.useGL, this._webGLCache.isCacheControlled = !0
                        }
                        var t = this.target.cacheCanvas,
                            e = this._webGLCache;
                        e.isCacheControlled && (t.width = this._drawWidth, t.height = this._drawHeight, e.updateViewport(this._drawWidth, this._drawHeight)), this.target.filters ? (e.getTargetRenderTexture(this.target, this._drawWidth, this._drawHeight), e.getTargetRenderTexture(this.target, this._drawWidth, this._drawHeight)) : e.isCacheControlled || e.getTargetRenderTexture(this.target, this._drawWidth, this._drawHeight)
                    }, e._drawToCache = function(t) {
                        var e = this.target.cacheCanvas,
                            i = this.target,
                            r = this._webGLCache;
                        if (r) r.cacheDraw(i, i.filters, this), (e = this.target.cacheCanvas).width = this._drawWidth, e.height = this._drawHeight;
                        else {
                            var n = e.getContext("2d");
                            t || n.clearRect(0, 0, this._drawWidth + 1, this._drawHeight + 1), n.save(), n.globalCompositeOperation = t, n.setTransform(this.scale, 0, 0, this.scale, -this._filterOffX, -this._filterOffY), n.translate(-this.x, -this.y), i.draw(n, !0), n.restore(), i.filters && i.filters.length && this._applyFilters(n)
                        }
                        e._invalid = !0
                    }, e._applyFilters = function(t) {
                        var e, i = this.target.filters,
                            r = this._drawWidth,
                            n = this._drawHeight,
                            a = 0,
                            o = i[0];
                        do o.usesContext ? (e && (t.putImageData(e, 0, 0), e = null), o.applyFilter(t, 0, 0, r, n)) : (e || (e = t.getImageData(0, 0, r, n)), o._applyFilter(e)), o = null !== o._multiPass ? o._multiPass : i[++a]; while (o);
                        e && t.putImageData(e, 0, 0)
                    }, x.BitmapCache = t
                }(), x = x || {},
                function() {
                    function t(t, e, i) {
                        this.Filter_constructor(), this._blurX = t, this._blurXTable = [], this._lastBlurX = null, this._blurY = e, this._blurYTable = [], this._lastBlurY = null, this._quality, this._lastQuality = null, this.FRAG_SHADER_TEMPLATE = "uniform float xWeight[{{blurX}}];uniform float yWeight[{{blurY}}];uniform vec2 textureOffset;void main(void) {vec4 color = vec4(0.0);float xAdj = ({{blurX}}.0-1.0)/2.0;float yAdj = ({{blurY}}.0-1.0)/2.0;vec2 sampleOffset;for(int i=0; i<{{blurX}}; i++) {for(int j=0; j<{{blurY}}; j++) {sampleOffset = vRenderCoord + (textureOffset * vec2(float(i)-xAdj, float(j)-yAdj));color += texture2D(uSampler, sampleOffset) * (xWeight[i] * yWeight[j]);}}gl_FragColor = color.rgba;}", (isNaN(i) || 1 > i) && (i = 1), this.setQuality(0 | i)
                    }
                    var e = x.extend(t, x.Filter);
                    e.getBlurX = function() {
                        return this._blurX
                    }, e.getBlurY = function() {
                        return this._blurY
                    }, e.setBlurX = function(t) {
                        (isNaN(t) || 0 > t) && (t = 0), this._blurX = t
                    }, e.setBlurY = function(t) {
                        (isNaN(t) || 0 > t) && (t = 0), this._blurY = t
                    }, e.getQuality = function() {
                        return this._quality
                    }, e.setQuality = function(t) {
                        (isNaN(t) || 0 > t) && (t = 0), this._quality = 0 | t
                    }, e._getShader = function() {
                        var t = this._lastBlurX !== this._blurX,
                            e = this._lastBlurY !== this._blurY,
                            i = this._lastQuality !== this._quality;
                        return t || e || i ? ((t || i) && (this._blurXTable = this._getTable(this._blurX * this._quality)), (e || i) && (this._blurYTable = this._getTable(this._blurY * this._quality)), this._updateShader(), this._lastBlurX = this._blurX, this._lastBlurY = this._blurY, void(this._lastQuality = this._quality)) : this._compiledShader
                    }, e._setShader = function() {
                        this._compiledShader
                    };
                    try {
                        Object.defineProperties(e, {
                            blurX: {
                                get: e.getBlurX,
                                set: e.setBlurX
                            },
                            blurY: {
                                get: e.getBlurY,
                                set: e.setBlurY
                            },
                            quality: {
                                get: e.getQuality,
                                set: e.setQuality
                            },
                            _builtShader: {
                                get: e._getShader,
                                set: e._setShader
                            }
                        })
                    } catch (t) {
                        console.log(t)
                    }
                    e._getTable = function(t) {
                        if (1 >= t) return [1];
                        var e = [],
                            i = Math.ceil(2 * t);
                        i += i % 2 ? 0 : 1;
                        for (var r = i / 2 | 0, n = -r; r >= n; n++) {
                            var a = n / r * 4.2;
                            e.push(1 / Math.sqrt(2 * Math.PI) * Math.pow(Math.E, -(Math.pow(a, 2) / 4)))
                        }
                        var o = e.reduce(function(t, e) {
                            return t + e
                        });
                        return e.map(function(t, e, i) {
                            return t / o
                        })
                    }, e._updateShader = function() {
                        if (void 0 !== this._blurX && void 0 !== this._blurY) {
                            var t = this.FRAG_SHADER_TEMPLATE;
                            t = (t = t.replace(/\{\{blurX\}\}/g, this._blurXTable.length.toFixed(0))).replace(/\{\{blurY\}\}/g, this._blurYTable.length.toFixed(0)), this.FRAG_SHADER_BODY = t
                        }
                    }, e.shaderParamSetup = function(t, e, i) {
                        t.uniform1fv(t.getUniformLocation(i, "xWeight"), this._blurXTable), t.uniform1fv(t.getUniformLocation(i, "yWeight"), this._blurYTable), t.uniform2f(t.getUniformLocation(i, "textureOffset"), 2 / (e._viewportWidth * this._quality), 2 / (e._viewportHeight * this._quality))
                    }, t.MUL_TABLE = [1, 171, 205, 293, 57, 373, 79, 137, 241, 27, 391, 357, 41, 19, 283, 265, 497, 469, 443, 421, 25, 191, 365, 349, 335, 161, 155, 149, 9, 278, 269, 261, 505, 245, 475, 231, 449, 437, 213, 415, 405, 395, 193, 377, 369, 361, 353, 345, 169, 331, 325, 319, 313, 307, 301, 37, 145, 285, 281, 69, 271, 267, 263, 259, 509, 501, 493, 243, 479, 118, 465, 459, 113, 446, 55, 435, 429, 423, 209, 413, 51, 403, 199, 393, 97, 3, 379, 375, 371, 367, 363, 359, 355, 351, 347, 43, 85, 337, 333, 165, 327, 323, 5, 317, 157, 311, 77, 305, 303, 75, 297, 294, 73, 289, 287, 71, 141, 279, 277, 275, 68, 135, 67, 133, 33, 262, 260, 129, 511, 507, 503, 499, 495, 491, 61, 121, 481, 477, 237, 235, 467, 232, 115, 457, 227, 451, 7, 445, 221, 439, 218, 433, 215, 427, 425, 211, 419, 417, 207, 411, 409, 203, 202, 401, 399, 396, 197, 49, 389, 387, 385, 383, 95, 189, 47, 187, 93, 185, 23, 183, 91, 181, 45, 179, 89, 177, 11, 175, 87, 173, 345, 343, 341, 339, 337, 21, 167, 83, 331, 329, 327, 163, 81, 323, 321, 319, 159, 79, 315, 313, 39, 155, 309, 307, 153, 305, 303, 151, 75, 299, 149, 37, 295, 147, 73, 291, 145, 289, 287, 143, 285, 71, 141, 281, 35, 279, 139, 69, 275, 137, 273, 17, 271, 135, 269, 267, 133, 265, 33, 263, 131, 261, 130, 259, 129, 257, 1], t.SHG_TABLE = [0, 9, 10, 11, 9, 12, 10, 11, 12, 9, 13, 13, 10, 9, 13, 13, 14, 14, 14, 14, 10, 13, 14, 14, 14, 13, 13, 13, 9, 14, 14, 14, 15, 14, 15, 14, 15, 15, 14, 15, 15, 15, 14, 15, 15, 15, 15, 15, 14, 15, 15, 15, 15, 15, 15, 12, 14, 15, 15, 13, 15, 15, 15, 15, 16, 16, 16, 15, 16, 14, 16, 16, 14, 16, 13, 16, 16, 16, 15, 16, 13, 16, 15, 16, 14, 9, 16, 16, 16, 16, 16, 16, 16, 16, 16, 13, 14, 16, 16, 15, 16, 16, 10, 16, 15, 16, 14, 16, 16, 14, 16, 16, 14, 16, 16, 14, 15, 16, 16, 16, 14, 15, 14, 15, 13, 16, 16, 15, 17, 17, 17, 17, 17, 17, 14, 15, 17, 17, 16, 16, 17, 16, 15, 17, 16, 17, 11, 17, 16, 17, 16, 17, 16, 17, 17, 16, 17, 17, 16, 17, 17, 16, 16, 17, 17, 17, 16, 14, 17, 17, 17, 17, 15, 16, 14, 16, 15, 16, 13, 16, 15, 16, 14, 16, 15, 16, 12, 16, 15, 16, 17, 17, 17, 17, 17, 13, 16, 15, 17, 17, 17, 16, 15, 17, 17, 17, 16, 15, 17, 17, 14, 16, 17, 17, 16, 17, 17, 16, 15, 17, 16, 14, 17, 16, 15, 17, 16, 17, 17, 16, 17, 15, 16, 17, 14, 17, 16, 15, 17, 16, 17, 13, 17, 16, 17, 17, 16, 17, 14, 17, 16, 17, 16, 17, 16, 17, 9], e.getBounds = function(t) {
                        var e = 0 | this.blurX,
                            i = 0 | this.blurY;
                        if (0 >= e && 0 >= i) return t;
                        var r = Math.pow(this.quality, .2);
                        return (t || new x.Rectangle).pad(i * r + 1, e * r + 1, i * r + 1, e * r + 1)
                    }, e.clone = function() {
                        return new t(this.blurX, this.blurY, this.quality)
                    }, e.toString = function() {
                        return "[BlurFilter]"
                    }, e._applyFilter = function(e) {
                        var i = this._blurX >> 1;
                        if (isNaN(i) || 0 > i) return !1;
                        var r = this._blurY >> 1;
                        if (isNaN(r) || 0 > r || 0 == i && 0 == r) return !1;
                        var n = this.quality;
                        (isNaN(n) || 1 > n) && (n = 1), (n |= 0) > 3 && (n = 3), 1 > n && (n = 1);
                        var a = e.data,
                            o = 0,
                            h = 0,
                            u = 0,
                            l = 0,
                            c = 0,
                            d = 0,
                            _ = 0,
                            f = 0,
                            p = 0,
                            g = 0,
                            m = 0,
                            v = 0,
                            b = 0,
                            w = 0,
                            y = 0,
                            T = i + i + 1 | 0,
                            x = r + r + 1 | 0,
                            E = 0 | e.width,
                            S = 0 | e.height,
                            A = E - 1 | 0,
                            P = S - 1 | 0,
                            R = i + 1 | 0,
                            L = r + 1 | 0,
                            C = {
                                r: 0,
                                b: 0,
                                g: 0,
                                a: 0
                            },
                            I = C;
                        for (u = 1; T > u; u++) I = I.n = {
                            r: 0,
                            b: 0,
                            g: 0,
                            a: 0
                        };
                        I.n = C;
                        var D = {
                                r: 0,
                                b: 0,
                                g: 0,
                                a: 0
                            },
                            M = D;
                        for (u = 1; x > u; u++) M = M.n = {
                            r: 0,
                            b: 0,
                            g: 0,
                            a: 0
                        };
                        M.n = D;
                        for (var O = null, k = 0 | t.MUL_TABLE[i], F = 0 | t.SHG_TABLE[i], N = 0 | t.MUL_TABLE[r], B = 0 | t.SHG_TABLE[r]; n-- > 0;) {
                            _ = d = 0;
                            var U = k,
                                H = F;
                            for (h = S; --h > -1;) {
                                for (f = R * (v = a[0 | d]), p = R * (b = a[d + 1 | 0]), g = R * (w = a[d + 2 | 0]), m = R * (y = a[d + 3 | 0]), I = C, u = R; --u > -1;) I.r = v, I.g = b, I.b = w, I.a = y, I = I.n;
                                for (u = 1; R > u; u++) l = d + ((u > A ? A : u) << 2) | 0, f += I.r = a[l], p += I.g = a[l + 1], g += I.b = a[l + 2], m += I.a = a[l + 3], I = I.n;
                                for (O = C, o = 0; E > o; o++) a[d++] = f * U >>> H, a[d++] = p * U >>> H, a[d++] = g * U >>> H, a[d++] = m * U >>> H, l = _ + ((l = o + i + 1) < A ? l : A) << 2, f -= O.r - (O.r = a[l]), p -= O.g - (O.g = a[l + 1]), g -= O.b - (O.b = a[l + 2]), m -= O.a - (O.a = a[l + 3]), O = O.n;
                                _ += E
                            }
                            for (U = N, H = B, o = 0; E > o; o++) {
                                for (f = L * (v = a[d = o << 2]) | 0, p = L * (b = a[d + 1 | 0]) | 0, g = L * (w = a[d + 2 | 0]) | 0, m = L * (y = a[d + 3 | 0]) | 0, M = D, u = 0; L > u; u++) M.r = v, M.g = b, M.b = w, M.a = y, M = M.n;
                                for (c = E, u = 1; r >= u; u++) d = c + o << 2, f += M.r = a[d], p += M.g = a[d + 1], g += M.b = a[d + 2], m += M.a = a[d + 3], M = M.n, P > u && (c += E);
                                if (d = o, O = D, n > 0)
                                    for (h = 0; S > h; h++) a[(l = d << 2) + 3] = y = m * U >>> H, y > 0 ? (a[l] = f * U >>> H, a[l + 1] = p * U >>> H, a[l + 2] = g * U >>> H) : a[l] = a[l + 1] = a[l + 2] = 0, l = o + ((l = h + L) < P ? l : P) * E << 2, f -= O.r - (O.r = a[l]), p -= O.g - (O.g = a[l + 1]), g -= O.b - (O.b = a[l + 2]), m -= O.a - (O.a = a[l + 3]), O = O.n, d += E;
                                else
                                    for (h = 0; S > h; h++) a[(l = d << 2) + 3] = y = m * U >>> H, y > 0 ? (y = 255 / y, a[l] = (f * U >>> H) * y, a[l + 1] = (p * U >>> H) * y, a[l + 2] = (g * U >>> H) * y) : a[l] = a[l + 1] = a[l + 2] = 0, l = o + ((l = h + L) < P ? l : P) * E << 2, f -= O.r - (O.r = a[l]), p -= O.g - (O.g = a[l + 1]), g -= O.b - (O.b = a[l + 2]), m -= O.a - (O.a = a[l + 3]), O = O.n, d += E
                            }
                        }
                        return !0
                    }, x.BlurFilter = x.promote(t, "Filter")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.Filter_constructor(), this.alphaMap = t, this._alphaMap = null, this._mapData = null, this._mapTexture = null, this.FRAG_SHADER_BODY = "uniform sampler2D uAlphaSampler;void main(void) {vec4 color = texture2D(uSampler, vRenderCoord);vec4 alphaMap = texture2D(uAlphaSampler, vTextureCoord);gl_FragColor = vec4(color.rgb, color.a * (alphaMap.r * ceil(alphaMap.a)));}"
                    }
                    var e = x.extend(t, x.Filter);
                    e.shaderParamSetup = function(t, e, i) {
                        this._mapTexture || (this._mapTexture = t.createTexture()), t.activeTexture(t.TEXTURE1), t.bindTexture(t.TEXTURE_2D, this._mapTexture), e.setTextureParams(t), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, this.alphaMap), t.uniform1i(t.getUniformLocation(i, "uAlphaSampler"), 1)
                    }, e.clone = function() {
                        var e = new t(this.alphaMap);
                        return e._alphaMap = this._alphaMap, e._mapData = this._mapData, e
                    }, e.toString = function() {
                        return "[AlphaMapFilter]"
                    }, e._applyFilter = function(t) {
                        if (!this.alphaMap) return !0;
                        if (!this._prepAlphaMap()) return !1;
                        for (var e = t.data, i = this._mapData, r = 0, n = e.length; n > r; r += 4) e[r + 3] = i[r] || 0;
                        return !0
                    }, e._prepAlphaMap = function() {
                        if (!this.alphaMap) return !1;
                        if (this.alphaMap == this._alphaMap && this._mapData) return !0;
                        this._mapData = null;
                        var t, e = this._alphaMap = this.alphaMap,
                            i = e;
                        e instanceof HTMLCanvasElement ? t = i.getContext("2d") : ((i = x.createCanvas ? x.createCanvas() : document.createElement("canvas")).width = e.width, i.height = e.height, (t = i.getContext("2d")).drawImage(e, 0, 0));
                        try {
                            var r = t.getImageData(0, 0, e.width, e.height)
                        } catch (t) {
                            return !1
                        }
                        return this._mapData = r.data, !0
                    }, x.AlphaMapFilter = x.promote(t, "Filter")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.Filter_constructor(), this.mask = t, this.usesContext = !0, this.FRAG_SHADER_BODY = "uniform sampler2D uAlphaSampler;void main(void) {vec4 color = texture2D(uSampler, vRenderCoord);vec4 alphaMap = texture2D(uAlphaSampler, vTextureCoord);gl_FragColor = vec4(color.rgb, color.a * alphaMap.a);}"
                    }
                    var e = x.extend(t, x.Filter);
                    e.shaderParamSetup = function(t, e, i) {
                        this._mapTexture || (this._mapTexture = t.createTexture()), t.activeTexture(t.TEXTURE1), t.bindTexture(t.TEXTURE_2D, this._mapTexture), e.setTextureParams(t), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, this.mask), t.uniform1i(t.getUniformLocation(i, "uAlphaSampler"), 1)
                    }, e.applyFilter = function(t, e, i, r, n, a, o, h) {
                        return !this.mask || (a = a || t, null == o && (o = e), null == h && (h = i), a.save(), t == a && (a.globalCompositeOperation = "destination-in", a.drawImage(this.mask, o, h), a.restore(), !0))
                    }, e.clone = function() {
                        return new t(this.mask)
                    }, e.toString = function() {
                        return "[AlphaMaskFilter]"
                    }, x.AlphaMaskFilter = x.promote(t, "Filter")
                }(), x = x || {},
                function() {
                    function t(t, e, i, r, n, a, o, h) {
                        this.Filter_constructor(), this.redMultiplier = null != t ? t : 1, this.greenMultiplier = null != e ? e : 1, this.blueMultiplier = null != i ? i : 1, this.alphaMultiplier = null != r ? r : 1, this.redOffset = n || 0, this.greenOffset = a || 0, this.blueOffset = o || 0, this.alphaOffset = h || 0, this.FRAG_SHADER_BODY = "uniform vec4 uColorMultiplier;uniform vec4 uColorOffset;void main(void) {vec4 color = texture2D(uSampler, vRenderCoord);gl_FragColor = (color * uColorMultiplier) + uColorOffset;}"
                    }
                    var e = x.extend(t, x.Filter);
                    e.shaderParamSetup = function(t, e, i) {
                        t.uniform4f(t.getUniformLocation(i, "uColorMultiplier"), this.redMultiplier, this.greenMultiplier, this.blueMultiplier, this.alphaMultiplier), t.uniform4f(t.getUniformLocation(i, "uColorOffset"), this.redOffset / 255, this.greenOffset / 255, this.blueOffset / 255, this.alphaOffset / 255)
                    }, e.toString = function() {
                        return "[ColorFilter]"
                    }, e.clone = function() {
                        return new t(this.redMultiplier, this.greenMultiplier, this.blueMultiplier, this.alphaMultiplier, this.redOffset, this.greenOffset, this.blueOffset, this.alphaOffset)
                    }, e._applyFilter = function(t) {
                        for (var e = t.data, i = e.length, r = 0; i > r; r += 4) e[r] = e[r] * this.redMultiplier + this.redOffset, e[r + 1] = e[r + 1] * this.greenMultiplier + this.greenOffset, e[r + 2] = e[r + 2] * this.blueMultiplier + this.blueOffset, e[r + 3] = e[r + 3] * this.alphaMultiplier + this.alphaOffset;
                        return !0
                    }, x.ColorFilter = x.promote(t, "Filter")
                }(), x = x || {},
                function() {
                    function t(t, e, i, r) {
                        this.setColor(t, e, i, r)
                    }
                    var e = t.prototype;
                    t.DELTA_INDEX = [0, .01, .02, .04, .05, .06, .07, .08, .1, .11, .12, .14, .15, .16, .17, .18, .2, .21, .22, .24, .25, .27, .28, .3, .32, .34, .36, .38, .4, .42, .44, .46, .48, .5, .53, .56, .59, .62, .65, .68, .71, .74, .77, .8, .83, .86, .89, .92, .95, .98, 1, 1.06, 1.12, 1.18, 1.24, 1.3, 1.36, 1.42, 1.48, 1.54, 1.6, 1.66, 1.72, 1.78, 1.84, 1.9, 1.96, 2, 2.12, 2.25, 2.37, 2.5, 2.62, 2.75, 2.87, 3, 3.2, 3.4, 3.6, 3.8, 4, 4.3, 4.7, 4.9, 5, 5.5, 6, 6.5, 6.8, 7, 7.3, 7.5, 7.8, 8, 8.4, 8.7, 9, 9.4, 9.6, 9.8, 10], t.IDENTITY_MATRIX = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1], t.LENGTH = t.IDENTITY_MATRIX.length, e.setColor = function(t, e, i, r) {
                        return this.reset().adjustColor(t, e, i, r)
                    }, e.reset = function() {
                        return this.copy(t.IDENTITY_MATRIX)
                    }, e.adjustColor = function(t, e, i, r) {
                        return this.adjustHue(r), this.adjustContrast(e), this.adjustBrightness(t), this.adjustSaturation(i)
                    }, e.adjustBrightness = function(t) {
                        return 0 == t || isNaN(t) || (t = this._cleanValue(t, 255), this._multiplyMatrix([1, 0, 0, 0, t, 0, 1, 0, 0, t, 0, 0, 1, 0, t, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1])), this
                    }, e.adjustContrast = function(e) {
                        var i;
                        return 0 == e || isNaN(e) || (i = 0 > (e = this._cleanValue(e, 100)) ? 127 + e / 100 * 127 : 127 * (i = 0 == (i = e % 1) ? t.DELTA_INDEX[e] : t.DELTA_INDEX[0 | e] * (1 - i) + t.DELTA_INDEX[(0 | e) + 1] * i) + 127, this._multiplyMatrix([i / 127, 0, 0, 0, .5 * (127 - i), 0, i / 127, 0, 0, .5 * (127 - i), 0, 0, i / 127, 0, .5 * (127 - i), 0, 0, 0, 1, 0, 0, 0, 0, 0, 1])), this
                    }, e.adjustSaturation = function(t) {
                        if (0 == t || isNaN(t)) return this;
                        var e = 1 + ((t = this._cleanValue(t, 100)) > 0 ? 3 * t / 100 : t / 100);
                        return this._multiplyMatrix([.3086 * (1 - e) + e, .6094 * (1 - e), .082 * (1 - e), 0, 0, .3086 * (1 - e), .6094 * (1 - e) + e, .082 * (1 - e), 0, 0, .3086 * (1 - e), .6094 * (1 - e), .082 * (1 - e) + e, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1]), this
                    }, e.adjustHue = function(t) {
                        if (0 == t || isNaN(t)) return this;
                        var e = Math.cos(t = this._cleanValue(t, 180) / 180 * Math.PI),
                            i = Math.sin(t);
                        return this._multiplyMatrix([.213 + .787 * e + -(.213 * i), .715 + -(.715 * e) + -(.715 * i), .072 + -(.072 * e) + .928 * i, 0, 0, .213 + -(.213 * e) + .143 * i, .715 + .28500000000000003 * e + .14 * i, .072 + -(.072 * e) + -.283 * i, 0, 0, .213 + -(.213 * e) + -(.787 * i), .715 + -(.715 * e) + .715 * i, .072 + .928 * e + .072 * i, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1]), this
                    }, e.concat = function(e) {
                        return (e = this._fixMatrix(e)).length != t.LENGTH || this._multiplyMatrix(e), this
                    }, e.clone = function() {
                        return (new t).copy(this)
                    }, e.toArray = function() {
                        for (var e = [], i = 0, r = t.LENGTH; r > i; i++) e[i] = this[i];
                        return e
                    }, e.copy = function(e) {
                        for (var i = t.LENGTH, r = 0; i > r; r++) this[r] = e[r];
                        return this
                    }, e.toString = function() {
                        return "[ColorMatrix]"
                    }, e._multiplyMatrix = function(t) {
                        var e, i, r, n = [];
                        for (e = 0; 5 > e; e++) {
                            for (i = 0; 5 > i; i++) n[i] = this[i + 5 * e];
                            for (i = 0; 5 > i; i++) {
                                var a = 0;
                                for (r = 0; 5 > r; r++) a += t[i + 5 * r] * n[r];
                                this[i + 5 * e] = a
                            }
                        }
                    }, e._cleanValue = function(t, e) {
                        return Math.min(e, Math.max(-e, t))
                    }, e._fixMatrix = function(e) {
                        return e instanceof t && (e = e.toArray()), e.length < t.LENGTH ? e = e.slice(0, e.length).concat(t.IDENTITY_MATRIX.slice(e.length, t.LENGTH)) : e.length > t.LENGTH && (e = e.slice(0, t.LENGTH)), e
                    }, x.ColorMatrix = t
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.Filter_constructor(), this.matrix = t, this.FRAG_SHADER_BODY = "uniform mat4 uColorMatrix;uniform vec4 uColorMatrixOffset;void main(void) {vec4 color = texture2D(uSampler, vRenderCoord);mat4 m = uColorMatrix;vec4 newColor = vec4(0,0,0,0);newColor.r = color.r*m[0][0] + color.g*m[0][1] + color.b*m[0][2] + color.a*m[0][3];newColor.g = color.r*m[1][0] + color.g*m[1][1] + color.b*m[1][2] + color.a*m[1][3];newColor.b = color.r*m[2][0] + color.g*m[2][1] + color.b*m[2][2] + color.a*m[2][3];newColor.a = color.r*m[3][0] + color.g*m[3][1] + color.b*m[3][2] + color.a*m[3][3];gl_FragColor = newColor + uColorMatrixOffset;}"
                    }
                    var e = x.extend(t, x.Filter);
                    e.shaderParamSetup = function(t, e, i) {
                        var r = this.matrix,
                            n = new Float32Array([r[0], r[1], r[2], r[3], r[5], r[6], r[7], r[8], r[10], r[11], r[12], r[13], r[15], r[16], r[17], r[18]]);
                        t.uniformMatrix4fv(t.getUniformLocation(i, "uColorMatrix"), !1, n), t.uniform4f(t.getUniformLocation(i, "uColorMatrixOffset"), r[4] / 255, r[9] / 255, r[14] / 255, r[19] / 255)
                    }, e.toString = function() {
                        return "[ColorMatrixFilter]"
                    }, e.clone = function() {
                        return new t(this.matrix)
                    }, e._applyFilter = function(t) {
                        for (var e, i, r, n, a = t.data, o = a.length, h = this.matrix, u = h[0], l = h[1], c = h[2], d = h[3], _ = h[4], f = h[5], p = h[6], g = h[7], m = h[8], v = h[9], b = h[10], w = h[11], y = h[12], T = h[13], x = h[14], E = h[15], S = h[16], A = h[17], P = h[18], R = h[19], L = 0; o > L; L += 4) e = a[L], i = a[L + 1], r = a[L + 2], n = a[L + 3], a[L] = e * u + i * l + r * c + n * d + _, a[L + 1] = e * f + i * p + r * g + n * m + v, a[L + 2] = e * b + i * w + r * y + n * T + x, a[L + 3] = e * E + i * S + r * A + n * P + R;
                        return !0
                    }, x.ColorMatrixFilter = x.promote(t, "Filter")
                }(), x = x || {},
                function() {
                    function t() {
                        throw "Touch cannot be instantiated"
                    }
                    t.isSupported = function() {
                        return !!("ontouchstart" in window || window.navigator.msPointerEnabled && window.navigator.msMaxTouchPoints > 0 || window.navigator.pointerEnabled && window.navigator.maxTouchPoints > 0)
                    }, t.enable = function(e, i, r) {
                        return !!(e && e.canvas && t.isSupported()) && (!!e.__touch || (e.__touch = {
                            pointers: {},
                            multitouch: !i,
                            preventDefault: !r,
                            count: 0
                        }, "ontouchstart" in window ? t._IOS_enable(e) : (window.navigator.msPointerEnabled || window.navigator.pointerEnabled) && t._IE_enable(e), !0))
                    }, t.disable = function(e) {
                        e && ("ontouchstart" in window ? t._IOS_disable(e) : (window.navigator.msPointerEnabled || window.navigator.pointerEnabled) && t._IE_disable(e), delete e.__touch)
                    }, t._IOS_enable = function(e) {
                        var i = e.canvas,
                            r = e.__touch.f = function(i) {
                                t._IOS_handleEvent(e, i)
                            };
                        i.addEventListener("touchstart", r, !1), i.addEventListener("touchmove", r, !1), i.addEventListener("touchend", r, !1), i.addEventListener("touchcancel", r, !1)
                    }, t._IOS_disable = function(t) {
                        var e = t.canvas;
                        if (e) {
                            var i = t.__touch.f;
                            e.removeEventListener("touchstart", i, !1), e.removeEventListener("touchmove", i, !1), e.removeEventListener("touchend", i, !1), e.removeEventListener("touchcancel", i, !1)
                        }
                    }, t._IOS_handleEvent = function(t, e) {
                        if (t) {
                            t.__touch.preventDefault && e.preventDefault && e.preventDefault();
                            for (var i = e.changedTouches, r = e.type, n = 0, a = i.length; a > n; n++) {
                                var o = i[n],
                                    h = o.identifier;
                                o.target == t.canvas && ("touchstart" == r ? this._handleStart(t, h, e, o.pageX, o.pageY) : "touchmove" == r ? this._handleMove(t, h, e, o.pageX, o.pageY) : ("touchend" == r || "touchcancel" == r) && this._handleEnd(t, h, e))
                            }
                        }
                    }, t._IE_enable = function(e) {
                        var i = e.canvas,
                            r = e.__touch.f = function(i) {
                                t._IE_handleEvent(e, i)
                            };
                        void 0 === window.navigator.pointerEnabled ? (i.addEventListener("MSPointerDown", r, !1), window.addEventListener("MSPointerMove", r, !1), window.addEventListener("MSPointerUp", r, !1), window.addEventListener("MSPointerCancel", r, !1), e.__touch.preventDefault && (i.style.msTouchAction = "none")) : (i.addEventListener("pointerdown", r, !1), window.addEventListener("pointermove", r, !1), window.addEventListener("pointerup", r, !1), window.addEventListener("pointercancel", r, !1), e.__touch.preventDefault && (i.style.touchAction = "none")), e.__touch.activeIDs = {}
                    }, t._IE_disable = function(t) {
                        var e = t.__touch.f;
                        void 0 === window.navigator.pointerEnabled ? (window.removeEventListener("MSPointerMove", e, !1), window.removeEventListener("MSPointerUp", e, !1), window.removeEventListener("MSPointerCancel", e, !1), t.canvas && t.canvas.removeEventListener("MSPointerDown", e, !1)) : (window.removeEventListener("pointermove", e, !1), window.removeEventListener("pointerup", e, !1), window.removeEventListener("pointercancel", e, !1), t.canvas && t.canvas.removeEventListener("pointerdown", e, !1))
                    }, t._IE_handleEvent = function(t, e) {
                        if (t) {
                            t.__touch.preventDefault && e.preventDefault && e.preventDefault();
                            var i = e.type,
                                r = e.pointerId,
                                n = t.__touch.activeIDs;
                            if ("MSPointerDown" == i || "pointerdown" == i) {
                                if (e.srcElement != t.canvas) return;
                                n[r] = !0, this._handleStart(t, r, e, e.pageX, e.pageY)
                            } else n[r] && ("MSPointerMove" == i || "pointermove" == i ? this._handleMove(t, r, e, e.pageX, e.pageY) : ("MSPointerUp" == i || "MSPointerCancel" == i || "pointerup" == i || "pointercancel" == i) && (delete n[r], this._handleEnd(t, r, e)))
                        }
                    }, t._handleStart = function(t, e, i, r, n) {
                        var a = t.__touch;
                        if (a.multitouch || !a.count) {
                            var o = a.pointers;
                            o[e] || (o[e] = !0, a.count++, t._handlePointerDown(e, i, r, n))
                        }
                    }, t._handleMove = function(t, e, i, r, n) {
                        t.__touch.pointers[e] && t._handlePointerMove(e, i, r, n)
                    }, t._handleEnd = function(t, e, i) {
                        var r = t.__touch,
                            n = r.pointers;
                        n[e] && (r.count--, t._handlePointerUp(e, i, !0), delete n[e])
                    }, x.Touch = t
                }(), (r = (x = x || {}).EaselJS = x.EaselJS || {}).version = "1.0.0", r.buildDate = "Thu, 12 Oct 2017 16:34:10 GMT", (n = (x = x || {}).PreloadJS = x.PreloadJS || {}).version = "1.0.0", n.buildDate = "Thu, 12 Oct 2017 16:34:05 GMT", (x = x || {}).proxy = function(t, e) {
                    var i = Array.prototype.slice.call(arguments, 2);
                    return function() {
                        return t.apply(e, Array.prototype.slice.call(arguments, 0).concat(i))
                    }
                }, x = x || {},
                function() {
                    function t(t, e, i) {
                        this.Event_constructor("error"), this.title = t, this.message = e, this.data = i
                    }
                    x.extend(t, x.Event).clone = function() {
                        return new x.ErrorEvent(this.title, this.message, this.data)
                    }, x.ErrorEvent = x.promote(t, "Event")
                }(), x = x || {},
                function(t) {
                    function e(t, e) {
                        this.Event_constructor("progress"), this.loaded = t, this.total = null == e ? 1 : e, this.progress = 0 == e ? 0 : this.loaded / this.total
                    }
                    x.extend(e, x.Event).clone = function() {
                        return new x.ProgressEvent(this.loaded, this.total)
                    }, x.ProgressEvent = x.promote(e, "Event")
                }(window), (function() {
                    function e(t, i) {
                        function r(t) {
                            if (r[t] !== m) return r[t];
                            if ("bug-string-char-index" == t) e = !1;
                            else if ("json" == t) e = r("json-stringify") && r("json-parse");
                            else {
                                var e, n, o = '{"a":[1,true,false,null,"\\u0000\\b\\n\\f\\r\\t"]}';
                                if ("json-stringify" == t) {
                                    var u = i.stringify,
                                        c = "function" == typeof u && w;
                                    if (c) {
                                        (n = function() {
                                            return 1
                                        }).toJSON = n;
                                        try {
                                            c = "0" === u(0) && "0" === u(new a) && '""' == u(new h) && u(b) === m && u(m) === m && u() === m && "1" === u(n) && "[1]" == u([n]) && "[null]" == u([m]) && "null" == u(null) && "[null,null,null]" == u([m, b, null]) && u({
                                                a: [n, !0, !1, null, "\0\b\n\f\r	"]
                                            }) == o && "1" === u(null, n) && "[\n 1,\n 2\n]" == u([1, 2], null, 1) && '"-271821-04-20T00:00:00.000Z"' == u(new l(-864e13)) && '"+275760-09-13T00:00:00.000Z"' == u(new l(864e13)) && '"-000001-01-01T00:00:00.000Z"' == u(new l(-621987552e5)) && '"1969-12-31T23:59:59.999Z"' == u(new l(-1))
                                        } catch (t) {
                                            c = !1
                                        }
                                    }
                                    e = c
                                }
                                if ("json-parse" == t) {
                                    var d = i.parse;
                                    if ("function" == typeof d) try {
                                        if (0 === d("0") && !d(!1)) {
                                            n = d(o);
                                            var _ = 5 == n.a.length && 1 === n.a[0];
                                            if (_) {
                                                try {
                                                    _ = !d('"	"')
                                                } catch (t) {}
                                                if (_) try {
                                                    _ = 1 !== d("01")
                                                } catch (t) {}
                                                if (_) try {
                                                    _ = 1 !== d("1.")
                                                } catch (t) {}
                                            }
                                        }
                                    } catch (t) {
                                        _ = !1
                                    }
                                    e = _
                                }
                            }
                            return r[t] = !!e
                        }
                        t || (t = o.Object()), i || (i = o.Object());
                        var a = t.Number || o.Number,
                            h = t.String || o.String,
                            u = t.Object || o.Object,
                            l = t.Date || o.Date,
                            c = t.SyntaxError || o.SyntaxError,
                            d = t.TypeError || o.TypeError,
                            _ = t.Math || o.Math,
                            f = t.JSON || o.JSON;
                        "object" == typeof f && f && (i.stringify = f.stringify, i.parse = f.parse);
                        var p, g, m, v = u.prototype,
                            b = v.toString,
                            w = new l(-0xc782b5b800cec);
                        try {
                            w = -109252 == w.getUTCFullYear() && 0 === w.getUTCMonth() && 1 === w.getUTCDate() && 10 == w.getUTCHours() && 37 == w.getUTCMinutes() && 6 == w.getUTCSeconds() && 708 == w.getUTCMilliseconds()
                        } catch (t) {}
                        if (!r("json")) {
                            var y = "[object Function]",
                                T = "[object Number]",
                                x = "[object String]",
                                E = "[object Array]",
                                S = r("bug-string-char-index");
                            if (!w) var A = _.floor,
                                P = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
                                R = function(t, e) {
                                    return P[e] + 365 * (t - 1970) + A((t - 1969 + (e = +(e > 1))) / 4) - A((t - 1901 + e) / 100) + A((t - 1601 + e) / 400)
                                };
                            if ((p = v.hasOwnProperty) || (p = function(t) {
                                    var e, i = {};
                                    return (i.__proto__ = null, i.__proto__ = {
                                        toString: 1
                                    }, i).toString != b ? p = function(t) {
                                        var e = this.__proto__,
                                            i = t in (this.__proto__ = null, this);
                                        return this.__proto__ = e, i
                                    } : (e = i.constructor, p = function(t) {
                                        var i = (this.constructor || e).prototype;
                                        return t in this && !(t in i && this[t] === i[t])
                                    }), i = null, p.call(this, t)
                                }), g = function(t, e) {
                                    var i, r, a, o = 0;
                                    for (a in (i = function() {
                                            this.valueOf = 0
                                        }).prototype.valueOf = 0, r = new i) p.call(r, a) && o++;
                                    return i = r = null, o ? g = 2 == o ? function(t, e) {
                                        var i, r = {},
                                            n = b.call(t) == y;
                                        for (i in t) n && "prototype" == i || p.call(r, i) || (r[i] = 1, 0) || !p.call(t, i) || e(i)
                                    } : function(t, e) {
                                        var i, r, n = b.call(t) == y;
                                        for (i in t) n && "prototype" == i || !p.call(t, i) || (r = "constructor" === i) || e(i);
                                        (r || p.call(t, i = "constructor")) && e(i)
                                    } : (r = ["valueOf", "toString", "toLocaleString", "propertyIsEnumerable", "isPrototypeOf", "hasOwnProperty", "constructor"], g = function(t, e) {
                                        var i, a, o = b.call(t) == y,
                                            h = !o && "function" != typeof t.constructor && n[typeof t.hasOwnProperty] && t.hasOwnProperty || p;
                                        for (i in t) o && "prototype" == i || !h.call(t, i) || e(i);
                                        for (a = r.length; i = r[--a]; h.call(t, i) && e(i));
                                    }), g(t, e)
                                }, !r("json-stringify")) {
                                var L = {
                                        92: "\\\\",
                                        34: '\\"',
                                        8: "\\b",
                                        12: "\\f",
                                        10: "\\n",
                                        13: "\\r",
                                        9: "\\t"
                                    },
                                    C = function(t, e) {
                                        return ("000000" + (e || 0)).slice(-t)
                                    },
                                    I = function(t) {
                                        for (var e = '"', i = 0, r = t.length, n = !S || r > 10, a = n && (S ? t.split("") : t); r > i; i++) {
                                            var o = t.charCodeAt(i);
                                            switch (o) {
                                                case 8:
                                                case 9:
                                                case 10:
                                                case 12:
                                                case 13:
                                                case 34:
                                                case 92:
                                                    e += L[o];
                                                    break;
                                                default:
                                                    if (32 > o) {
                                                        e += "\\u00" + C(2, o.toString(16));
                                                        break
                                                    }
                                                    e += n ? a[i] : t.charAt(i)
                                            }
                                        }
                                        return e + '"'
                                    },
                                    D = function(t, e, i, r, n, a, o) {
                                        var h, u, l, c, _, f, v, w, y, S, P, L, M, O, k, F;
                                        try {
                                            h = e[t]
                                        } catch (t) {}
                                        if ("object" == typeof h && h)
                                            if ("[object Date]" != (u = b.call(h)) || p.call(h, "toJSON")) "function" == typeof h.toJSON && (u != T && u != x && u != E || p.call(h, "toJSON")) && (h = h.toJSON(t));
                                            else if (h > -1 / 0 && 1 / 0 > h) {
                                            if (R) {
                                                for (_ = A(h / 864e5), l = A(_ / 365.2425) + 1970 - 1; R(l + 1, 0) <= _; l++);
                                                for (c = A((_ - R(l, 0)) / 30.42); R(l, c + 1) <= _; c++);
                                                _ = 1 + _ - R(l, c), v = A((f = (h % 864e5 + 864e5) % 864e5) / 36e5) % 24, w = A(f / 6e4) % 60, y = A(f / 1e3) % 60, S = f % 1e3
                                            } else l = h.getUTCFullYear(), c = h.getUTCMonth(), _ = h.getUTCDate(), v = h.getUTCHours(), w = h.getUTCMinutes(), y = h.getUTCSeconds(), S = h.getUTCMilliseconds();
                                            h = (0 >= l || l >= 1e4 ? (0 > l ? "-" : "+") + C(6, 0 > l ? -l : l) : C(4, l)) + "-" + C(2, c + 1) + "-" + C(2, _) + "T" + C(2, v) + ":" + C(2, w) + ":" + C(2, y) + "." + C(3, S) + "Z"
                                        } else h = null;
                                        if (i && (h = i.call(e, t, h)), null === h) return "null";
                                        if ("[object Boolean]" == (u = b.call(h))) return "" + h;
                                        if (u == T) return h > -1 / 0 && 1 / 0 > h ? "" + h : "null";
                                        if (u == x) return I("" + h);
                                        if ("object" == typeof h) {
                                            for (O = o.length; O--;)
                                                if (o[O] === h) throw d();
                                            if (o.push(h), P = [], k = a, a += n, u == E) {
                                                for (M = 0, O = h.length; O > M; M++) L = D(M, h, i, r, n, a, o), P.push(L === m ? "null" : L);
                                                F = P.length ? n ? "[\n" + a + P.join(",\n" + a) + "\n" + k + "]" : "[" + P.join(",") + "]" : "[]"
                                            } else g(r || h, function(t) {
                                                var e = D(t, h, i, r, n, a, o);
                                                e !== m && P.push(I(t) + ":" + (n ? " " : "") + e)
                                            }), F = P.length ? n ? "{\n" + a + P.join(",\n" + a) + "\n" + k + "}" : "{" + P.join(",") + "}" : "{}";
                                            return o.pop(), F
                                        }
                                    };
                                i.stringify = function(t, e, i) {
                                    var r, a, o, h;
                                    if (n[typeof e] && e) {
                                        if ((h = b.call(e)) == y) a = e;
                                        else if (h == E) {
                                            o = {};
                                            for (var u, l = 0, c = e.length; c > l; u = e[l++], ((h = b.call(u)) == x || h == T) && (o[u] = 1));
                                        }
                                    }
                                    if (i)
                                        if ((h = b.call(i)) == T) {
                                            if ((i -= i % 1) > 0)
                                                for (r = "", i > 10 && (i = 10); r.length < i; r += " ");
                                        } else h == x && (r = i.length <= 10 ? i : i.slice(0, 10));
                                    return D("", ((u = {})[""] = t, u), a, o, r, "", [])
                                }
                            }
                            if (!r("json-parse")) {
                                var M, O, k = h.fromCharCode,
                                    F = {
                                        92: "\\",
                                        34: '"',
                                        47: "/",
                                        98: "\b",
                                        116: "	",
                                        110: "\n",
                                        102: "\f",
                                        114: "\r"
                                    },
                                    N = function() {
                                        throw M = O = null, c()
                                    },
                                    B = function() {
                                        for (var t, e, i, r, n, a = O, o = a.length; o > M;) switch (n = a.charCodeAt(M)) {
                                            case 9:
                                            case 10:
                                            case 13:
                                            case 32:
                                                M++;
                                                break;
                                            case 123:
                                            case 125:
                                            case 91:
                                            case 93:
                                            case 58:
                                            case 44:
                                                return t = S ? a.charAt(M) : a[M], M++, t;
                                            case 34:
                                                for (t = "@", M++; o > M;)
                                                    if (32 > (n = a.charCodeAt(M))) N();
                                                    else if (92 == n) switch (n = a.charCodeAt(++M)) {
                                                    case 92:
                                                    case 34:
                                                    case 47:
                                                    case 98:
                                                    case 116:
                                                    case 110:
                                                    case 102:
                                                    case 114:
                                                        t += F[n], M++;
                                                        break;
                                                    case 117:
                                                        for (e = ++M, i = M + 4; i > M; M++)(n = a.charCodeAt(M)) >= 48 && 57 >= n || n >= 97 && 102 >= n || n >= 65 && 70 >= n || N();
                                                        t += k("0x" + a.slice(e, M));
                                                        break;
                                                    default:
                                                        N()
                                                } else {
                                                    if (34 == n) break;
                                                    for (n = a.charCodeAt(M), e = M; n >= 32 && 92 != n && 34 != n;) n = a.charCodeAt(++M);
                                                    t += a.slice(e, M)
                                                }
                                                if (34 == a.charCodeAt(M)) return M++, t;
                                                N();
                                            default:
                                                if (e = M, 45 == n && (r = !0, n = a.charCodeAt(++M)), n >= 48 && 57 >= n) {
                                                    for (48 == n && (n = a.charCodeAt(M + 1)) >= 48 && 57 >= n && N(), r = !1; o > M && (n = a.charCodeAt(M)) >= 48 && 57 >= n; M++);
                                                    if (46 == a.charCodeAt(M)) {
                                                        for (i = ++M; o > i && (n = a.charCodeAt(i)) >= 48 && 57 >= n; i++);
                                                        i == M && N(), M = i
                                                    }
                                                    if (101 == (n = a.charCodeAt(M)) || 69 == n) {
                                                        for ((43 == (n = a.charCodeAt(++M)) || 45 == n) && M++, i = M; o > i && (n = a.charCodeAt(i)) >= 48 && 57 >= n; i++);
                                                        i == M && N(), M = i
                                                    }
                                                    return +a.slice(e, M)
                                                }
                                                if (r && N(), "true" == a.slice(M, M + 4)) return M += 4, !0;
                                                if ("false" == a.slice(M, M + 5)) return M += 5, !1;
                                                if ("null" == a.slice(M, M + 4)) return M += 4, null;
                                                N()
                                        }
                                        return "$"
                                    },
                                    U = function(t) {
                                        var e, i;
                                        if ("$" == t && N(), "string" == typeof t) {
                                            if ("@" == (S ? t.charAt(0) : t[0])) return t.slice(1);
                                            if ("[" == t) {
                                                for (e = [];
                                                    "]" != (t = B()); i || (i = !0)) i && ("," == t ? "]" == (t = B()) && N() : N()), "," == t && N(), e.push(U(t));
                                                return e
                                            }
                                            if ("{" == t) {
                                                for (e = {};
                                                    "}" != (t = B()); i || (i = !0)) i && ("," == t ? "}" == (t = B()) && N() : N()), ("," == t || "string" != typeof t || "@" != (S ? t.charAt(0) : t[0]) || ":" != B()) && N(), e[t.slice(1)] = U(B());
                                                return e
                                            }
                                            N()
                                        }
                                        return t
                                    },
                                    H = function(t, e, i) {
                                        var r = G(t, e, i);
                                        r === m ? delete t[e] : t[e] = r
                                    },
                                    G = function(t, e, i) {
                                        var r, n = t[e];
                                        if ("object" == typeof n && n)
                                            if (b.call(n) == E)
                                                for (r = n.length; r--;) H(n, r, i);
                                            else g(n, function(t) {
                                                H(n, t, i)
                                            });
                                        return i.call(t, e, n)
                                    };
                                i.parse = function(t, e) {
                                    var i, r;
                                    return M = 0, O = "" + t, i = U(B()), "$" != B() && N(), M = O = null, e && b.call(e) == y ? G(((r = {})[""] = i, r), "", e) : i
                                }
                            }
                        }
                        return i.runInContext = e, i
                    }
                    var r = "function" == typeof define && define.amd,
                        n = {
                            function: !0,
                            object: !0
                        },
                        a = n[typeof exports] && exports && !exports.nodeType && exports,
                        o = n[typeof window] && window || this,
                        h = a && n.object && t && !t.nodeType && "object" == typeof i.g && i.g;
                    if (h && (h.global === h || h.window === h || h.self === h) && (o = h), a && !r) e(o, a);
                    else {
                        var u = o.JSON,
                            l = o.JSON3,
                            c = !1,
                            d = e(o, o.JSON3 = {
                                noConflict: function() {
                                    return c || (c = !0, o.JSON = u, o.JSON3 = l, u = l = null), d
                                }
                            });
                        o.JSON = {
                            parse: d.parse,
                            stringify: d.stringify
                        }
                    }
                    r && define(function() {
                        return d
                    })
                }).call(void 0), (a = {}).a = function() {
                    return a.el("a")
                }, a.svg = function() {
                    return a.el("svg")
                }, a.object = function() {
                    return a.el("object")
                }, a.image = function() {
                    return a.el("image")
                }, a.img = function() {
                    return a.el("img")
                }, a.style = function() {
                    return a.el("style")
                }, a.link = function() {
                    return a.el("link")
                }, a.script = function() {
                    return a.el("script")
                }, a.audio = function() {
                    return a.el("audio")
                }, a.video = function() {
                    return a.el("video")
                }, a.text = function(t) {
                    return document.createTextNode(t)
                }, a.el = function(t) {
                    return document.createElement(t)
                }, x.Elements = a, (o = {}).ABSOLUTE_PATT = /^(?:\w+:)?\/{2}/i, o.RELATIVE_PATT = /^[.\/]*?\//i, o.EXTENSION_PATT = /\/?[^\/]+\.(\w{1,5})$/i, o.parseURI = function(t) {
                    var e, i = {
                        absolute: !1,
                        relative: !1,
                        protocol: null,
                        hostname: null,
                        port: null,
                        pathname: null,
                        search: null,
                        hash: null,
                        host: null
                    };
                    if (null == t) return i;
                    var r = x.Elements.a();
                    for (var n in r.href = t, i) n in r && (i[n] = r[n]);
                    var a = t.indexOf("?");
                    return a > -1 && (t = t.substr(0, a)), o.ABSOLUTE_PATT.test(t) ? i.absolute = !0 : o.RELATIVE_PATT.test(t) && (i.relative = !0), (e = t.match(o.EXTENSION_PATT)) && (i.extension = e[1].toLowerCase()), i
                }, o.formatQueryString = function(t, e) {
                    if (null == t) throw Error("You must specify data.");
                    var i = [];
                    for (var r in t) i.push(r + "=" + escape(t[r]));
                    return e && (i = i.concat(e)), i.join("&")
                }, o.buildURI = function(t, e) {
                    if (null == e) return t;
                    var i = [],
                        r = t.indexOf("?");
                    if (-1 != r) {
                        var n = t.slice(r + 1);
                        i = i.concat(n.split("&"))
                    }
                    return -1 != r ? t.slice(0, r) + "?" + this.formatQueryString(e, i) : t + "?" + this.formatQueryString(e, i)
                }, o.isCrossDomain = function(t) {
                    var e = x.Elements.a();
                    e.href = t.src;
                    var i = x.Elements.a();
                    return i.href = location.href, "" != e.hostname && (e.port != i.port || e.protocol != i.protocol || e.hostname != i.hostname)
                }, o.isLocal = function(t) {
                    var e = x.Elements.a();
                    return e.href = t.src, "" == e.hostname && "file:" == e.protocol
                }, x.URLUtils = o, (h = {
                    container: null
                }).appendToHead = function(t) {
                    h.getHead().appendChild(t)
                }, h.appendToBody = function(t) {
                    if (null == h.container) {
                        h.container = document.createElement("div"), h.container.id = "preloadjs-container";
                        var e = h.container.style;
                        e.visibility = "hidden", e.position = "absolute", e.width = h.container.style.height = "10px", e.overflow = "hidden", e.transform = e.msTransform = e.webkitTransform = e.oTransform = "translate(-10px, -10px)", h.getBody().appendChild(h.container)
                    }
                    h.container.appendChild(t)
                }, h.getHead = function() {
                    return document.head || document.getElementsByTagName("head")[0]
                }, h.getBody = function() {
                    return document.body || document.getElementsByTagName("body")[0]
                }, h.removeChild = function(t) {
                    t.parent && t.parent.removeChild(t)
                }, h.isImageTag = function(t) {
                    return t instanceof HTMLImageElement
                }, h.isAudioTag = function(t) {
                    return !!window.HTMLAudioElement && t instanceof HTMLAudioElement
                }, h.isVideoTag = function(t) {
                    return !!window.HTMLVideoElement && t instanceof HTMLVideoElement
                }, x.DomUtils = h, (u = {}).parseXML = function(t) {
                    var e = null;
                    try {
                        window.DOMParser && (e = (new DOMParser).parseFromString(t, "text/xml"))
                    } catch (t) {}
                    if (!e) try {
                        (e = new ActiveXObject("Microsoft.XMLDOM")).async = !1, e.loadXML(t)
                    } catch (t) {
                        e = null
                    }
                    return e
                }, u.parseJSON = function(t) {
                    if (null == t) return null;
                    try {
                        return JSON.parse(t)
                    } catch (t) {
                        throw t
                    }
                }, x.DataUtils = u, x = x || {}, (l = {}).BINARY = "binary", l.CSS = "css", l.FONT = "font", l.FONTCSS = "fontcss", l.IMAGE = "image", l.JAVASCRIPT = "javascript", l.JSON = "json", l.JSONP = "jsonp", l.MANIFEST = "manifest", l.SOUND = "sound", l.VIDEO = "video", l.SPRITESHEET = "spritesheet", l.SVG = "svg", l.TEXT = "text", l.XML = "xml", x.Types = l, x = x || {}, (c = {}).POST = "POST", c.GET = "GET", x.Methods = c, x = x || {},
                function() {
                    function t() {
                        this.src = null, this.type = null, this.id = null, this.maintainOrder = !1, this.callback = null, this.data = null, this.method = x.Methods.GET, this.values = null, this.headers = null, this.withCredentials = !1, this.mimeType = null, this.crossOrigin = null, this.loadTimeout = i.LOAD_TIMEOUT_DEFAULT
                    }
                    var e = t.prototype = {},
                        i = t;
                    i.LOAD_TIMEOUT_DEFAULT = 8e3, i.create = function(e) {
                        if ("string" == typeof e) {
                            var r = new t;
                            return r.src = e, r
                        }
                        if (e instanceof i) return e;
                        if (e instanceof Object && e.src) return null == e.loadTimeout && (e.loadTimeout = i.LOAD_TIMEOUT_DEFAULT), e;
                        throw Error("Type not recognized.")
                    }, e.set = function(t) {
                        for (var e in t) this[e] = t[e];
                        return this
                    }, x.LoadItem = i
                }(), (d = {}).isBinary = function(t) {
                    switch (t) {
                        case x.Types.IMAGE:
                        case x.Types.BINARY:
                            return !0;
                        default:
                            return !1
                    }
                }, d.isText = function(t) {
                    switch (t) {
                        case x.Types.TEXT:
                        case x.Types.JSON:
                        case x.Types.MANIFEST:
                        case x.Types.XML:
                        case x.Types.CSS:
                        case x.Types.SVG:
                        case x.Types.JAVASCRIPT:
                        case x.Types.SPRITESHEET:
                            return !0;
                        default:
                            return !1
                    }
                }, d.getTypeByExtension = function(t) {
                    if (null == t) return x.Types.TEXT;
                    switch (t.toLowerCase()) {
                        case "jpeg":
                        case "jpg":
                        case "gif":
                        case "png":
                        case "webp":
                        case "bmp":
                            return x.Types.IMAGE;
                        case "ogg":
                        case "mp3":
                        case "webm":
                            return x.Types.SOUND;
                        case "mp4":
                        case "webm":
                        case "ts":
                            return x.Types.VIDEO;
                        case "json":
                            return x.Types.JSON;
                        case "xml":
                            return x.Types.XML;
                        case "css":
                            return x.Types.CSS;
                        case "js":
                            return x.Types.JAVASCRIPT;
                        case "svg":
                            return x.Types.SVG;
                        default:
                            return x.Types.TEXT
                    }
                }, x.RequestUtils = d, x = x || {},
                function() {
                    function t(t, e, i) {
                        this.EventDispatcher_constructor(), this.loaded = !1, this.canceled = !1, this.progress = 0, this.type = i, this.resultFormatter = null, t ? this._item = x.LoadItem.create(t) : this._item = null, this._preferXHR = e, this._result = null, this._rawResult = null, this._loadedItems = null, this._tagSrcAttribute = null, this._tag = null
                    }
                    var e = x.extend(t, x.EventDispatcher);
                    try {
                        Object.defineProperties(t, {
                            POST: {
                                get: x.deprecate(function() {
                                    return x.Methods.POST
                                }, "AbstractLoader.POST")
                            },
                            GET: {
                                get: x.deprecate(function() {
                                    return x.Methods.GET
                                }, "AbstractLoader.GET")
                            },
                            BINARY: {
                                get: x.deprecate(function() {
                                    return x.Types.BINARY
                                }, "AbstractLoader.BINARY")
                            },
                            CSS: {
                                get: x.deprecate(function() {
                                    return x.Types.CSS
                                }, "AbstractLoader.CSS")
                            },
                            FONT: {
                                get: x.deprecate(function() {
                                    return x.Types.FONT
                                }, "AbstractLoader.FONT")
                            },
                            FONTCSS: {
                                get: x.deprecate(function() {
                                    return x.Types.FONTCSS
                                }, "AbstractLoader.FONTCSS")
                            },
                            IMAGE: {
                                get: x.deprecate(function() {
                                    return x.Types.IMAGE
                                }, "AbstractLoader.IMAGE")
                            },
                            JAVASCRIPT: {
                                get: x.deprecate(function() {
                                    return x.Types.JAVASCRIPT
                                }, "AbstractLoader.JAVASCRIPT")
                            },
                            JSON: {
                                get: x.deprecate(function() {
                                    return x.Types.JSON
                                }, "AbstractLoader.JSON")
                            },
                            JSONP: {
                                get: x.deprecate(function() {
                                    return x.Types.JSONP
                                }, "AbstractLoader.JSONP")
                            },
                            MANIFEST: {
                                get: x.deprecate(function() {
                                    return x.Types.MANIFEST
                                }, "AbstractLoader.MANIFEST")
                            },
                            SOUND: {
                                get: x.deprecate(function() {
                                    return x.Types.SOUND
                                }, "AbstractLoader.SOUND")
                            },
                            VIDEO: {
                                get: x.deprecate(function() {
                                    return x.Types.VIDEO
                                }, "AbstractLoader.VIDEO")
                            },
                            SPRITESHEET: {
                                get: x.deprecate(function() {
                                    return x.Types.SPRITESHEET
                                }, "AbstractLoader.SPRITESHEET")
                            },
                            SVG: {
                                get: x.deprecate(function() {
                                    return x.Types.SVG
                                }, "AbstractLoader.SVG")
                            },
                            TEXT: {
                                get: x.deprecate(function() {
                                    return x.Types.TEXT
                                }, "AbstractLoader.TEXT")
                            },
                            XML: {
                                get: x.deprecate(function() {
                                    return x.Types.XML
                                }, "AbstractLoader.XML")
                            }
                        })
                    } catch (t) {}
                    e.getItem = function() {
                        return this._item
                    }, e.getResult = function(t) {
                        return t ? this._rawResult : this._result
                    }, e.getTag = function() {
                        return this._tag
                    }, e.setTag = function(t) {
                        this._tag = t
                    }, e.load = function() {
                        this._createRequest(), this._request.on("complete", this, this), this._request.on("progress", this, this), this._request.on("loadStart", this, this), this._request.on("abort", this, this), this._request.on("timeout", this, this), this._request.on("error", this, this);
                        var t = new x.Event("initialize");
                        t.loader = this._request, this.dispatchEvent(t), this._request.load()
                    }, e.cancel = function() {
                        this.canceled = !0, this.destroy()
                    }, e.destroy = function() {
                        this._request && (this._request.removeAllEventListeners(), this._request.destroy()), this._request = null, this._item = null, this._rawResult = null, this._result = null, this._loadItems = null, this.removeAllEventListeners()
                    }, e.getLoadedItems = function() {
                        return this._loadedItems
                    }, e._createRequest = function() {
                        this._preferXHR ? this._request = new x.XHRRequest(this._item) : this._request = new x.TagRequest(this._item, this._tag || this._createTag(), this._tagSrcAttribute)
                    }, e._createTag = function(t) {
                        return null
                    }, e._sendLoadStart = function() {
                        this._isCanceled() || this.dispatchEvent("loadstart")
                    }, e._sendProgress = function(t) {
                        if (!this._isCanceled()) {
                            var e = null;
                            "number" == typeof t ? (this.progress = t, e = new x.ProgressEvent(this.progress)) : (e = t, this.progress = t.loaded / t.total, e.progress = this.progress, (isNaN(this.progress) || this.progress == 1 / 0) && (this.progress = 0)), this.hasEventListener("progress") && this.dispatchEvent(e)
                        }
                    }, e._sendComplete = function() {
                        if (!this._isCanceled()) {
                            this.loaded = !0;
                            var t = new x.Event("complete");
                            t.rawResult = this._rawResult, null != this._result && (t.result = this._result), this.dispatchEvent(t)
                        }
                    }, e._sendError = function(t) {
                        !this._isCanceled() && this.hasEventListener("error") && (null == t && (t = new x.ErrorEvent("PRELOAD_ERROR_EMPTY")), this.dispatchEvent(t))
                    }, e._isCanceled = function() {
                        return null == this.canceled
                    }, e.resultFormatter = null, e.handleEvent = function(t) {
                        switch (t.type) {
                            case "complete":
                                this._rawResult = t.target._response;
                                var e = this.resultFormatter && this.resultFormatter(this);
                                e instanceof Function ? e.call(this, x.proxy(this._resultFormatSuccess, this), x.proxy(this._resultFormatFailed, this)) : (this._result = e || this._rawResult, this._sendComplete());
                                break;
                            case "progress":
                                this._sendProgress(t);
                                break;
                            case "error":
                                this._sendError(t);
                                break;
                            case "loadstart":
                                this._sendLoadStart();
                                break;
                            case "abort":
                            case "timeout":
                                this._isCanceled() || this.dispatchEvent(new x.ErrorEvent("PRELOAD_" + t.type.toUpperCase() + "_ERROR"))
                        }
                    }, e._resultFormatSuccess = function(t) {
                        this._result = t, this._sendComplete()
                    }, e._resultFormatFailed = function(t) {
                        this._sendError(t)
                    }, e.toString = function() {
                        return "[PreloadJS AbstractLoader]"
                    }, x.AbstractLoader = x.promote(t, "EventDispatcher")
                }(), x = x || {},
                function() {
                    function t(t, e, i) {
                        this.AbstractLoader_constructor(t, e, i), this.resultFormatter = this._formatResult, this._tagSrcAttribute = "src", this.on("initialize", this._updateXHR, this)
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    e.load = function() {
                        this._tag || (this._tag = this._createTag(this._item.src)), this._tag.preload = "auto", this._tag.load(), this.AbstractLoader_load()
                    }, e._createTag = function() {}, e._createRequest = function() {
                        this._preferXHR ? this._request = new x.XHRRequest(this._item) : this._request = new x.MediaTagRequest(this._item, this._tag || this._createTag(), this._tagSrcAttribute)
                    }, e._updateXHR = function(t) {
                        t.loader.setResponseType && t.loader.setResponseType("blob")
                    }, e._formatResult = function(t) {
                        if (this._tag.removeEventListener && this._tag.removeEventListener("canplaythrough", this._loadedHandler), this._tag.onstalled = null, this._preferXHR) {
                            var e = window.URL || window.webkitURL,
                                i = t.getResult(!0);
                            t.getTag().src = e.createObjectURL(i)
                        }
                        return t.getTag()
                    }, x.AbstractMediaLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {}, _ = function(t) {
                    this._item = t
                }, (f = x.extend(_, x.EventDispatcher)).load = function() {}, f.destroy = function() {}, f.cancel = function() {}, x.AbstractRequest = x.promote(_, "EventDispatcher"), x = x || {},
                function() {
                    function t(t, e, i) {
                        this.AbstractRequest_constructor(t), this._tag = e, this._tagSrcAttribute = i, this._loadedHandler = x.proxy(this._handleTagComplete, this), this._addedToDOM = !1
                    }
                    var e = x.extend(t, x.AbstractRequest);
                    e.load = function() {
                        this._tag.onload = x.proxy(this._handleTagComplete, this), this._tag.onreadystatechange = x.proxy(this._handleReadyStateChange, this), this._tag.onerror = x.proxy(this._handleError, this);
                        var t = new x.Event("initialize");
                        t.loader = this._tag, this.dispatchEvent(t), this._loadTimeout = setTimeout(x.proxy(this._handleTimeout, this), this._item.loadTimeout), this._tag[this._tagSrcAttribute] = this._item.src, null == this._tag.parentNode && (x.DomUtils.appendToBody(this._tag), this._addedToDOM = !0)
                    }, e.destroy = function() {
                        this._clean(), this._tag = null, this.AbstractRequest_destroy()
                    }, e._handleReadyStateChange = function() {
                        clearTimeout(this._loadTimeout);
                        var t = this._tag;
                        ("loaded" == t.readyState || "complete" == t.readyState) && this._handleTagComplete()
                    }, e._handleError = function() {
                        this._clean(), this.dispatchEvent("error")
                    }, e._handleTagComplete = function() {
                        this._rawResult = this._tag, this._result = this.resultFormatter && this.resultFormatter(this) || this._rawResult, this._clean(), this.dispatchEvent("complete")
                    }, e._handleTimeout = function() {
                        this._clean(), this.dispatchEvent(new x.Event("timeout"))
                    }, e._clean = function() {
                        this._tag.onload = null, this._tag.onreadystatechange = null, this._tag.onerror = null, this._addedToDOM && null != this._tag.parentNode && this._tag.parentNode.removeChild(this._tag), clearTimeout(this._loadTimeout)
                    }, e._handleStalled = function() {}, x.TagRequest = x.promote(t, "AbstractRequest")
                }(), x = x || {},
                function() {
                    function t(t, e, i) {
                        this.AbstractRequest_constructor(t), this._tag = e, this._tagSrcAttribute = i, this._loadedHandler = x.proxy(this._handleTagComplete, this)
                    }
                    var e = x.extend(t, x.TagRequest);
                    e.load = function() {
                        var t = x.proxy(this._handleStalled, this);
                        this._stalledCallback = t;
                        var e = x.proxy(this._handleProgress, this);
                        this._handleProgress = e, this._tag.addEventListener("stalled", t), this._tag.addEventListener("progress", e), this._tag.addEventListener && this._tag.addEventListener("canplaythrough", this._loadedHandler, !1), this.TagRequest_load()
                    }, e._handleReadyStateChange = function() {
                        clearTimeout(this._loadTimeout);
                        var t = this._tag;
                        ("loaded" == t.readyState || "complete" == t.readyState) && this._handleTagComplete()
                    }, e._handleStalled = function() {}, e._handleProgress = function(t) {
                        if (t && !(t.loaded > 0 && 0 == t.total)) {
                            var e = new x.ProgressEvent(t.loaded, t.total);
                            this.dispatchEvent(e)
                        }
                    }, e._clean = function() {
                        this._tag.removeEventListener && this._tag.removeEventListener("canplaythrough", this._loadedHandler), this._tag.removeEventListener("stalled", this._stalledCallback), this._tag.removeEventListener("progress", this._progressCallback), this.TagRequest__clean()
                    }, x.MediaTagRequest = x.promote(t, "TagRequest")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.AbstractRequest_constructor(t), this._request = null, this._loadTimeout = null, this._xhrLevel = 1, this._response = null, this._rawResponse = null, this._canceled = !1, this._handleLoadStartProxy = x.proxy(this._handleLoadStart, this), this._handleProgressProxy = x.proxy(this._handleProgress, this), this._handleAbortProxy = x.proxy(this._handleAbort, this), this._handleErrorProxy = x.proxy(this._handleError, this), this._handleTimeoutProxy = x.proxy(this._handleTimeout, this), this._handleLoadProxy = x.proxy(this._handleLoad, this), this._handleReadyStateChangeProxy = x.proxy(this._handleReadyStateChange, this), this._createXHR(t)
                    }
                    var e = x.extend(t, x.AbstractRequest);
                    t.ACTIVEX_VERSIONS = ["Msxml2.XMLHTTP.6.0", "Msxml2.XMLHTTP.5.0", "Msxml2.XMLHTTP.4.0", "MSXML2.XMLHTTP.3.0", "MSXML2.XMLHTTP", "Microsoft.XMLHTTP"], e.getResult = function(t) {
                        return t && this._rawResponse ? this._rawResponse : this._response
                    }, e.cancel = function() {
                        this.canceled = !0, this._clean(), this._request.abort()
                    }, e.load = function() {
                        if (null == this._request) return void this._handleError();
                        null != this._request.addEventListener ? (this._request.addEventListener("loadstart", this._handleLoadStartProxy, !1), this._request.addEventListener("progress", this._handleProgressProxy, !1), this._request.addEventListener("abort", this._handleAbortProxy, !1), this._request.addEventListener("error", this._handleErrorProxy, !1), this._request.addEventListener("timeout", this._handleTimeoutProxy, !1), this._request.addEventListener("load", this._handleLoadProxy, !1), this._request.addEventListener("readystatechange", this._handleReadyStateChangeProxy, !1)) : (this._request.onloadstart = this._handleLoadStartProxy, this._request.onprogress = this._handleProgressProxy, this._request.onabort = this._handleAbortProxy, this._request.onerror = this._handleErrorProxy, this._request.ontimeout = this._handleTimeoutProxy, this._request.onload = this._handleLoadProxy, this._request.onreadystatechange = this._handleReadyStateChangeProxy), 1 == this._xhrLevel && (this._loadTimeout = setTimeout(x.proxy(this._handleTimeout, this), this._item.loadTimeout));
                        try {
                            this._item.values ? this._request.send(x.URLUtils.formatQueryString(this._item.values)) : this._request.send()
                        } catch (t) {
                            this.dispatchEvent(new x.ErrorEvent("XHR_SEND", null, t))
                        }
                    }, e.setResponseType = function(t) {
                        "blob" === t && (t = window.URL ? "blob" : "arraybuffer", this._responseType = t), this._request.responseType = t
                    }, e.getAllResponseHeaders = function() {
                        return this._request.getAllResponseHeaders instanceof Function ? this._request.getAllResponseHeaders() : null
                    }, e.getResponseHeader = function(t) {
                        return this._request.getResponseHeader instanceof Function ? this._request.getResponseHeader(t) : null
                    }, e._handleProgress = function(t) {
                        if (t && !(t.loaded > 0 && 0 == t.total)) {
                            var e = new x.ProgressEvent(t.loaded, t.total);
                            this.dispatchEvent(e)
                        }
                    }, e._handleLoadStart = function(t) {
                        clearTimeout(this._loadTimeout), this.dispatchEvent("loadstart")
                    }, e._handleAbort = function(t) {
                        this._clean(), this.dispatchEvent(new x.ErrorEvent("XHR_ABORTED", null, t))
                    }, e._handleError = function(t) {
                        this._clean(), this.dispatchEvent(new x.ErrorEvent(t.message))
                    }, e._handleReadyStateChange = function(t) {
                        4 == this._request.readyState && this._handleLoad()
                    }, e._handleLoad = function(t) {
                        if (!this.loaded) {
                            this.loaded = !0;
                            var e = this._checkError();
                            if (e) return void this._handleError(e);
                            if (this._response = this._getResponse(), "arraybuffer" === this._responseType) try {
                                this._response = new Blob([this._response])
                            } catch (t) {
                                if (window.BlobBuilder = window.BlobBuilder || window.WebKitBlobBuilder || window.MozBlobBuilder || window.MSBlobBuilder, "TypeError" === t.name && window.BlobBuilder) {
                                    var i = new BlobBuilder;
                                    i.append(this._response), this._response = i.getBlob()
                                }
                            }
                            this._clean(), this.dispatchEvent(new x.Event("complete"))
                        }
                    }, e._handleTimeout = function(t) {
                        this._clean(), this.dispatchEvent(new x.ErrorEvent("PRELOAD_TIMEOUT", null, t))
                    }, e._checkError = function() {
                        var t = parseInt(this._request.status);
                        return t >= 400 && 599 >= t ? Error(t) : 0 == t && /^https?:/.test(location.protocol) ? Error(0) : null
                    }, e._getResponse = function() {
                        if (null != this._response) return this._response;
                        if (null != this._request.response) return this._request.response;
                        try {
                            if (null != this._request.responseText) return this._request.responseText
                        } catch (t) {}
                        try {
                            if (null != this._request.responseXML) return this._request.responseXML
                        } catch (t) {}
                        return null
                    }, e._createXHR = function(t) {
                        var e = x.URLUtils.isCrossDomain(t),
                            i = {},
                            r = null;
                        if (window.XMLHttpRequest) r = new XMLHttpRequest, e && void 0 === r.withCredentials && window.XDomainRequest && (r = new XDomainRequest);
                        else {
                            for (var n = 0, a = s.ACTIVEX_VERSIONS.length; a > n; n++) {
                                var o = s.ACTIVEX_VERSIONS[n];
                                try {
                                    r = new ActiveXObject(o);
                                    break
                                } catch (t) {}
                            }
                            if (null == r) return !1
                        }
                        null == t.mimeType && x.RequestUtils.isText(t.type) && (t.mimeType = "text/plain; charset=utf-8"), t.mimeType && r.overrideMimeType && r.overrideMimeType(t.mimeType), this._xhrLevel = "string" == typeof r.responseType ? 2 : 1;
                        var h = null;
                        if (h = t.method == x.Methods.GET ? x.URLUtils.buildURI(t.src, t.values) : t.src, r.open(t.method || x.Methods.GET, h, !0), e && r instanceof XMLHttpRequest && 1 == this._xhrLevel && (i.Origin = location.origin), t.values && t.method == x.Methods.POST && (i["Content-Type"] = "application/x-www-form-urlencoded"), e || i["X-Requested-With"] || (i["X-Requested-With"] = "XMLHttpRequest"), t.headers)
                            for (var u in t.headers) i[u] = t.headers[u];
                        for (u in i) r.setRequestHeader(u, i[u]);
                        return r instanceof XMLHttpRequest && void 0 !== t.withCredentials && (r.withCredentials = t.withCredentials), this._request = r, !0
                    }, e._clean = function() {
                        clearTimeout(this._loadTimeout), null != this._request.removeEventListener ? (this._request.removeEventListener("loadstart", this._handleLoadStartProxy), this._request.removeEventListener("progress", this._handleProgressProxy), this._request.removeEventListener("abort", this._handleAbortProxy), this._request.removeEventListener("error", this._handleErrorProxy), this._request.removeEventListener("timeout", this._handleTimeoutProxy), this._request.removeEventListener("load", this._handleLoadProxy), this._request.removeEventListener("readystatechange", this._handleReadyStateChangeProxy)) : (this._request.onloadstart = null, this._request.onprogress = null, this._request.onabort = null, this._request.onerror = null, this._request.ontimeout = null, this._request.onload = null, this._request.onreadystatechange = null)
                    }, e.toString = function() {
                        return "[PreloadJS XHRRequest]"
                    }, x.XHRRequest = x.promote(t, "AbstractRequest")
                }(), x = x || {},
                function() {
                    function t(t, e, i) {
                        this.AbstractLoader_constructor(), this._plugins = [], this._typeCallbacks = {}, this._extensionCallbacks = {}, this.next = null, this.maintainScriptOrder = !0, this.stopOnError = !1, this._maxConnections = 1, this._availableLoaders = [x.FontLoader, x.ImageLoader, x.JavaScriptLoader, x.CSSLoader, x.JSONLoader, x.JSONPLoader, x.SoundLoader, x.ManifestLoader, x.SpriteSheetLoader, x.XMLLoader, x.SVGLoader, x.BinaryLoader, x.VideoLoader, x.TextLoader], this._defaultLoaderLength = this._availableLoaders.length, this.init(t, e, i)
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    try {
                        Object.defineProperties(t, {
                            POST: {
                                get: x.deprecate(function() {
                                    return x.Methods.POST
                                }, "AbstractLoader.POST")
                            },
                            GET: {
                                get: x.deprecate(function() {
                                    return x.Methods.GET
                                }, "AbstractLoader.GET")
                            },
                            BINARY: {
                                get: x.deprecate(function() {
                                    return x.Types.BINARY
                                }, "AbstractLoader.BINARY")
                            },
                            CSS: {
                                get: x.deprecate(function() {
                                    return x.Types.CSS
                                }, "AbstractLoader.CSS")
                            },
                            FONT: {
                                get: x.deprecate(function() {
                                    return x.Types.FONT
                                }, "AbstractLoader.FONT")
                            },
                            FONTCSS: {
                                get: x.deprecate(function() {
                                    return x.Types.FONTCSS
                                }, "AbstractLoader.FONTCSS")
                            },
                            IMAGE: {
                                get: x.deprecate(function() {
                                    return x.Types.IMAGE
                                }, "AbstractLoader.IMAGE")
                            },
                            JAVASCRIPT: {
                                get: x.deprecate(function() {
                                    return x.Types.JAVASCRIPT
                                }, "AbstractLoader.JAVASCRIPT")
                            },
                            JSON: {
                                get: x.deprecate(function() {
                                    return x.Types.JSON
                                }, "AbstractLoader.JSON")
                            },
                            JSONP: {
                                get: x.deprecate(function() {
                                    return x.Types.JSONP
                                }, "AbstractLoader.JSONP")
                            },
                            MANIFEST: {
                                get: x.deprecate(function() {
                                    return x.Types.MANIFEST
                                }, "AbstractLoader.MANIFEST")
                            },
                            SOUND: {
                                get: x.deprecate(function() {
                                    return x.Types.SOUND
                                }, "AbstractLoader.SOUND")
                            },
                            VIDEO: {
                                get: x.deprecate(function() {
                                    return x.Types.VIDEO
                                }, "AbstractLoader.VIDEO")
                            },
                            SPRITESHEET: {
                                get: x.deprecate(function() {
                                    return x.Types.SPRITESHEET
                                }, "AbstractLoader.SPRITESHEET")
                            },
                            SVG: {
                                get: x.deprecate(function() {
                                    return x.Types.SVG
                                }, "AbstractLoader.SVG")
                            },
                            TEXT: {
                                get: x.deprecate(function() {
                                    return x.Types.TEXT
                                }, "AbstractLoader.TEXT")
                            },
                            XML: {
                                get: x.deprecate(function() {
                                    return x.Types.XML
                                }, "AbstractLoader.XML")
                            }
                        })
                    } catch (t) {}
                    e.init = function(t, e, i) {
                        this.preferXHR = !0, this._preferXHR = !0, this.setPreferXHR(t), this._paused = !1, this._basePath = e, this._crossOrigin = i, this._loadStartWasDispatched = !1, this._currentlyLoadingScript = null, this._currentLoads = [], this._loadQueue = [], this._loadQueueBackup = [], this._loadItemsById = {}, this._loadItemsBySrc = {}, this._loadedResults = {}, this._loadedRawResults = {}, this._numItems = 0, this._numItemsLoaded = 0, this._scriptOrder = [], this._loadedScripts = [], this._lastProgress = NaN
                    }, e.registerLoader = function(t) {
                        if (!t || !t.canLoadItem) throw Error("loader is of an incorrect type.");
                        if (-1 != this._availableLoaders.indexOf(t)) throw Error("loader already exists.");
                        this._availableLoaders.unshift(t)
                    }, e.unregisterLoader = function(t) {
                        var e = this._availableLoaders.indexOf(t); - 1 != e && e < this._defaultLoaderLength - 1 && this._availableLoaders.splice(e, 1)
                    }, e.setPreferXHR = function(t) {
                        return this.preferXHR = 0 != t && null != window.XMLHttpRequest, this.preferXHR
                    }, e.removeAll = function() {
                        this.remove()
                    }, e.remove = function(t) {
                        var e = null;
                        if (t && !Array.isArray(t)) e = [t];
                        else if (t) e = t;
                        else if (arguments.length > 0) return;
                        var i = !1;
                        if (e) {
                            for (; e.length;) {
                                var r = e.pop(),
                                    n = this.getResult(r);
                                for (a = this._loadQueue.length - 1; a >= 0; a--)
                                    if ((o = this._loadQueue[a].getItem()).id == r || o.src == r) {
                                        this._loadQueue.splice(a, 1)[0].cancel();
                                        break
                                    } for (a = this._loadQueueBackup.length - 1; a >= 0; a--)
                                    if ((o = this._loadQueueBackup[a].getItem()).id == r || o.src == r) {
                                        this._loadQueueBackup.splice(a, 1)[0].cancel();
                                        break
                                    } if (n) this._disposeItem(this.getItem(r));
                                else
                                    for (var a = this._currentLoads.length - 1; a >= 0; a--) {
                                        var o = this._currentLoads[a].getItem();
                                        if (o.id == r || o.src == r) {
                                            this._currentLoads.splice(a, 1)[0].cancel(), i = !0;
                                            break
                                        }
                                    }
                            }
                            i && this._loadNext()
                        } else {
                            for (var h in this.close(), this._loadItemsById) this._disposeItem(this._loadItemsById[h]);
                            this.init(this.preferXHR, this._basePath)
                        }
                    }, e.reset = function() {
                        for (var t in this.close(), this._loadItemsById) this._disposeItem(this._loadItemsById[t]);
                        for (var e = [], i = 0, r = this._loadQueueBackup.length; r > i; i++) e.push(this._loadQueueBackup[i].getItem());
                        this.loadManifest(e, !1)
                    }, e.installPlugin = function(t) {
                        if (null != t && null != t.getPreloadHandlers) {
                            this._plugins.push(t);
                            var e = t.getPreloadHandlers();
                            if (e.scope = t, null != e.types)
                                for (var i = 0, r = e.types.length; r > i; i++) this._typeCallbacks[e.types[i]] = e;
                            if (null != e.extensions)
                                for (i = 0, r = e.extensions.length; r > i; i++) this._extensionCallbacks[e.extensions[i]] = e
                        }
                    }, e.setMaxConnections = function(t) {
                        this._maxConnections = t, !this._paused && this._loadQueue.length > 0 && this._loadNext()
                    }, e.loadFile = function(t, e, i) {
                        if (null == t) {
                            var r = new x.ErrorEvent("PRELOAD_NO_FILE");
                            return void this._sendError(r)
                        }
                        this._addItem(t, null, i), !1 !== e ? this.setPaused(!1) : this.setPaused(!0)
                    }, e.loadManifest = function(e, i, r) {
                        var n = null,
                            a = null;
                        if (Array.isArray(e)) {
                            if (0 == e.length) {
                                var o = new x.ErrorEvent("PRELOAD_MANIFEST_EMPTY");
                                return void this._sendError(o)
                            }
                            n = e
                        } else if ("string" == typeof e) n = [{
                            src: e,
                            type: t.MANIFEST
                        }];
                        else {
                            if ("object" != typeof e) {
                                var o = new x.ErrorEvent("PRELOAD_MANIFEST_NULL");
                                return void this._sendError(o)
                            }
                            if (void 0 !== e.src) {
                                if (null == e.type) e.type = t.MANIFEST;
                                else if (e.type != t.MANIFEST) {
                                    var o = new x.ErrorEvent("PRELOAD_MANIFEST_TYPE");
                                    this._sendError(o)
                                }
                                n = [e]
                            } else void 0 !== e.manifest && (n = e.manifest, a = e.path)
                        }
                        for (var h = 0, u = n.length; u > h; h++) this._addItem(n[h], a, r);
                        !1 !== i ? this.setPaused(!1) : this.setPaused(!0)
                    }, e.load = function() {
                        this.setPaused(!1)
                    }, e.getItem = function(t) {
                        return this._loadItemsById[t] || this._loadItemsBySrc[t]
                    }, e.getResult = function(t, e) {
                        var i = this._loadItemsById[t] || this._loadItemsBySrc[t];
                        if (null == i) return null;
                        var r = i.id;
                        return e && this._loadedRawResults[r] ? this._loadedRawResults[r] : this._loadedResults[r]
                    }, e.getItems = function(t) {
                        var e = [];
                        for (var i in this._loadItemsById) {
                            var r = this._loadItemsById[i],
                                n = this.getResult(i);
                            (!0 !== t || null != n) && e.push({
                                item: r,
                                result: n,
                                rawResult: this.getResult(i, !0)
                            })
                        }
                        return e
                    }, e.setPaused = function(t) {
                        this._paused = t, this._paused || this._loadNext()
                    }, e.close = function() {
                        for (; this._currentLoads.length;) this._currentLoads.pop().cancel();
                        this._scriptOrder.length = 0, this._loadedScripts.length = 0, this.loadStartWasDispatched = !1, this._itemCount = 0, this._lastProgress = NaN
                    }, e._addItem = function(t, e, i) {
                        var r = this._createLoadItem(t, e, i);
                        if (null != r) {
                            var n = this._createLoader(r);
                            null != n && ("plugins" in n && (n.plugins = this._plugins), r._loader = n, this._loadQueue.push(n), this._loadQueueBackup.push(n), this._numItems++, this._updateProgress(), (this.maintainScriptOrder && r.type == x.Types.JAVASCRIPT || !0 === r.maintainOrder) && (this._scriptOrder.push(r), this._loadedScripts.push(null)))
                        }
                    }, e._createLoadItem = function(t, e, i) {
                        var r = x.LoadItem.create(t);
                        if (null == r) return null;
                        var n = "",
                            a = i || this._basePath;
                        if (r.src instanceof Object) {
                            if (!r.type) return null;
                            if (e) {
                                n = e;
                                var o = x.URLUtils.parseURI(e);
                                null == a || o.absolute || o.relative || (n = a + n)
                            } else null != a && (n = a)
                        } else {
                            var h = x.URLUtils.parseURI(r.src);
                            h.extension && (r.ext = h.extension), null == r.type && (r.type = x.RequestUtils.getTypeByExtension(r.ext));
                            var u = r.src;
                            if (!h.absolute && !h.relative)
                                if (e) {
                                    n = e;
                                    var o = x.URLUtils.parseURI(e);
                                    u = e + u, null == a || o.absolute || o.relative || (n = a + n)
                                } else null != a && (n = a);
                            r.src = n + r.src
                        }
                        r.path = n, (void 0 === r.id || null === r.id || "" === r.id) && (r.id = u);
                        var l = this._typeCallbacks[r.type] || this._extensionCallbacks[r.ext];
                        if (l) {
                            var c = l.callback.call(l.scope, r, this);
                            if (!1 === c) return null;
                            !0 === c || null != c && (r._loader = c), null != (h = x.URLUtils.parseURI(r.src)).extension && (r.ext = h.extension)
                        }
                        return this._loadItemsById[r.id] = r, this._loadItemsBySrc[r.src] = r, null == r.crossOrigin && (r.crossOrigin = this._crossOrigin), r
                    }, e._createLoader = function(t) {
                        if (null != t._loader) return t._loader;
                        for (var e = this.preferXHR, i = 0; i < this._availableLoaders.length; i++) {
                            var r = this._availableLoaders[i];
                            if (r && r.canLoadItem(t)) return new r(t, e)
                        }
                        return null
                    }, e._loadNext = function() {
                        if (!this._paused) {
                            this._loadStartWasDispatched || (this._sendLoadStart(), this._loadStartWasDispatched = !0), this._numItems == this._numItemsLoaded ? (this.loaded = !0, this._sendComplete(), this.next && this.next.load && this.next.load()) : this.loaded = !1;
                            for (var t = 0; t < this._loadQueue.length && !(this._currentLoads.length >= this._maxConnections); t++) {
                                var e = this._loadQueue[t];
                                this._canStartLoad(e) && (this._loadQueue.splice(t, 1), t--, this._loadItem(e))
                            }
                        }
                    }, e._loadItem = function(t) {
                        t.on("fileload", this._handleFileLoad, this), t.on("progress", this._handleProgress, this), t.on("complete", this._handleFileComplete, this), t.on("error", this._handleError, this), t.on("fileerror", this._handleFileError, this), this._currentLoads.push(t), this._sendFileStart(t.getItem()), t.load()
                    }, e._handleFileLoad = function(t) {
                        t.target = null, this.dispatchEvent(t)
                    }, e._handleFileError = function(t) {
                        var e = new x.ErrorEvent("FILE_LOAD_ERROR", null, t.item);
                        this._sendError(e)
                    }, e._handleError = function(t) {
                        var e = t.target;
                        this._numItemsLoaded++, this._finishOrderedItem(e, !0), this._updateProgress();
                        var i = new x.ErrorEvent("FILE_LOAD_ERROR", null, e.getItem());
                        this._sendError(i), this.stopOnError ? this.setPaused(!0) : (this._removeLoadItem(e), this._cleanLoadItem(e), this._loadNext())
                    }, e._handleFileComplete = function(t) {
                        var e = t.target,
                            i = e.getItem(),
                            r = e.getResult();
                        this._loadedResults[i.id] = r;
                        var n = e.getResult(!0);
                        null != n && n !== r && (this._loadedRawResults[i.id] = n), this._saveLoadedItems(e), this._removeLoadItem(e), this._finishOrderedItem(e) || this._processFinishedLoad(i, e), this._cleanLoadItem(e)
                    }, e._saveLoadedItems = function(t) {
                        var e = t.getLoadedItems();
                        if (null !== e)
                            for (var i = 0; i < e.length; i++) {
                                var r = e[i].item;
                                this._loadItemsBySrc[r.src] = r, this._loadItemsById[r.id] = r, this._loadedResults[r.id] = e[i].result, this._loadedRawResults[r.id] = e[i].rawResult
                            }
                    }, e._finishOrderedItem = function(t, e) {
                        var i = t.getItem();
                        if (this.maintainScriptOrder && i.type == x.Types.JAVASCRIPT || i.maintainOrder) {
                            t instanceof x.JavaScriptLoader && (this._currentlyLoadingScript = !1);
                            var r = x.indexOf(this._scriptOrder, i);
                            return -1 != r && (this._loadedScripts[r] = !0 === e || i, this._checkScriptLoadOrder(), !0)
                        }
                        return !1
                    }, e._checkScriptLoadOrder = function() {
                        for (var t = this._loadedScripts.length, e = 0; t > e; e++) {
                            var i = this._loadedScripts[e];
                            if (null === i) break;
                            if (!0 !== i) {
                                var r = this._loadedResults[i.id];
                                i.type == x.Types.JAVASCRIPT && x.DomUtils.appendToHead(r);
                                var n = i._loader;
                                this._processFinishedLoad(i, n), this._loadedScripts[e] = !0
                            }
                        }
                    }, e._processFinishedLoad = function(t, e) {
                        if (this._numItemsLoaded++, !this.maintainScriptOrder && t.type == x.Types.JAVASCRIPT) {
                            var i = e.getTag();
                            x.DomUtils.appendToHead(i)
                        }
                        this._updateProgress(), this._sendFileComplete(t, e), this._loadNext()
                    }, e._canStartLoad = function(t) {
                        if (!this.maintainScriptOrder || t.preferXHR) return !0;
                        var e = t.getItem();
                        if (e.type != x.Types.JAVASCRIPT) return !0;
                        if (this._currentlyLoadingScript) return !1;
                        for (var i = this._scriptOrder.indexOf(e), r = 0; i > r;) {
                            if (null == this._loadedScripts[r]) return !1;
                            r++
                        }
                        return this._currentlyLoadingScript = !0, !0
                    }, e._removeLoadItem = function(t) {
                        for (var e = this._currentLoads.length, i = 0; e > i; i++)
                            if (this._currentLoads[i] == t) {
                                this._currentLoads.splice(i, 1);
                                break
                            }
                    }, e._cleanLoadItem = function(t) {
                        var e = t.getItem();
                        e && delete e._loader
                    }, e._handleProgress = function(t) {
                        var e = t.target;
                        this._sendFileProgress(e.getItem(), e.progress), this._updateProgress()
                    }, e._updateProgress = function() {
                        var t = this._numItemsLoaded / this._numItems,
                            e = this._numItems - this._numItemsLoaded;
                        if (e > 0) {
                            for (var i = 0, r = 0, n = this._currentLoads.length; n > r; r++) i += this._currentLoads[r].progress;
                            t += i / e * (e / this._numItems)
                        }
                        this._lastProgress != t && (this._sendProgress(t), this._lastProgress = t)
                    }, e._disposeItem = function(t) {
                        delete this._loadedResults[t.id], delete this._loadedRawResults[t.id], delete this._loadItemsById[t.id], delete this._loadItemsBySrc[t.src]
                    }, e._sendFileProgress = function(t, e) {
                        if (!this._isCanceled() && !this._paused && this.hasEventListener("fileprogress")) {
                            var i = new x.Event("fileprogress");
                            i.progress = e, i.loaded = e, i.total = 1, i.item = t, this.dispatchEvent(i)
                        }
                    }, e._sendFileComplete = function(t, e) {
                        if (!this._isCanceled() && !this._paused) {
                            var i = new x.Event("fileload");
                            i.loader = e, i.item = t, i.result = this._loadedResults[t.id], i.rawResult = this._loadedRawResults[t.id], t.completeHandler && t.completeHandler(i), this.hasEventListener("fileload") && this.dispatchEvent(i)
                        }
                    }, e._sendFileStart = function(t) {
                        var e = new x.Event("filestart");
                        e.item = t, this.hasEventListener("filestart") && this.dispatchEvent(e)
                    }, e.toString = function() {
                        return "[PreloadJS LoadQueue]"
                    }, x.LoadQueue = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.AbstractLoader_constructor(t, !0, x.Types.TEXT)
                    }(x.extend(t, x.AbstractLoader), t).canLoadItem = function(t) {
                        return t.type == x.Types.TEXT
                    }, x.TextLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.AbstractLoader_constructor(t, !0, x.Types.BINARY), this.on("initialize", this._updateXHR, this)
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    t.canLoadItem = function(t) {
                        return t.type == x.Types.BINARY
                    }, e._updateXHR = function(t) {
                        t.loader.setResponseType("arraybuffer")
                    }, x.BinaryLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t, e) {
                        this.AbstractLoader_constructor(t, e, x.Types.CSS), this.resultFormatter = this._formatResult, this._tagSrcAttribute = "href", e ? this._tag = x.Elements.style() : this._tag = x.Elements.link(), this._tag.rel = "stylesheet", this._tag.type = "text/css"
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    t.canLoadItem = function(t) {
                        return t.type == x.Types.CSS
                    }, e._formatResult = function(t) {
                        if (this._preferXHR) {
                            var e = t.getTag();
                            if (e.styleSheet) e.styleSheet.cssText = t.getResult(!0);
                            else {
                                var i = x.Elements.text(t.getResult(!0));
                                e.appendChild(i)
                            }
                        } else e = this._tag;
                        return x.DomUtils.appendToHead(e), e
                    }, x.CSSLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t, e) {
                        this.AbstractLoader_constructor(t, e, t.type), this._faces = {}, this._watched = [], this._count = 0, this._watchInterval = null, this._loadTimeout = null, this._injectCSS = void 0 === t.injectCSS || t.injectCSS, this.dispatchEvent("initialize")
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    t.canLoadItem = function(t) {
                        return t.type == x.Types.FONT || t.type == x.Types.FONTCSS
                    }, t.sampleText = "abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ", t._ctx = document.createElement("canvas").getContext("2d"), t._referenceFonts = ["serif", "monospace"], t.WEIGHT_REGEX = /[- ._]*(thin|normal|book|regular|medium|black|heavy|[1-9]00|(?:extra|ultra|semi|demi)?[- ._]*(?:light|bold))[- ._]*/gi, t.STYLE_REGEX = /[- ._]*(italic|oblique)[- ._]*/gi, t.FONT_FORMAT = {
                        woff2: "woff2",
                        woff: "woff",
                        ttf: "truetype",
                        otf: "truetype"
                    }, t.FONT_WEIGHT = {
                        thin: 100,
                        extralight: 200,
                        ultralight: 200,
                        light: 300,
                        semilight: 300,
                        demilight: 300,
                        book: "normal",
                        regular: "normal",
                        semibold: 600,
                        demibold: 600,
                        extrabold: 800,
                        ultrabold: 800,
                        black: 900,
                        heavy: 900
                    }, t.WATCH_DURATION = 10, e.load = function() {
                        if (this.type == x.Types.FONTCSS) {
                            if (!this._watchCSS()) return void this.AbstractLoader_load()
                        } else if (this._item.src instanceof Array) this._watchFontArray();
                        else {
                            var t = this._defFromSrc(this._item.src);
                            this._watchFont(t), this._injectStyleTag(this._cssFromDef(t))
                        }
                        this._loadTimeout = setTimeout(x.proxy(this._handleTimeout, this), this._item.loadTimeout), this.dispatchEvent("loadstart")
                    }, e._handleTimeout = function() {
                        this._stopWatching(), this.dispatchEvent(new x.ErrorEvent("PRELOAD_TIMEOUT"))
                    }, e._createRequest = function() {
                        return this._request
                    }, e.handleEvent = function(t) {
                        switch (t.type) {
                            case "complete":
                                this._rawResult = t.target._response, this._result = !0, this._parseCSS(this._rawResult);
                                break;
                            case "error":
                                this._stopWatching(), this.AbstractLoader_handleEvent(t)
                        }
                    }, e._watchCSS = function() {
                        var t = this._item.src;
                        return t instanceof HTMLStyleElement && (this._injectCSS && !t.parentNode && (document.head || document.getElementsByTagName("head")[0]).appendChild(t), this._injectCSS = !1, t = "\n" + t.textContent), -1 !== t.search(/\n|\r|@font-face/i) ? (this._parseCSS(t), !0) : (this._request = new x.XHRRequest(this._item), !1)
                    }, e._parseCSS = function(t) {
                        for (var e = /@font-face\s*\{([^}]+)}/g;;) {
                            var i = e.exec(t);
                            if (!i) break;
                            this._watchFont(this._parseFontFace(i[1]))
                        }
                        this._injectStyleTag(t)
                    }, e._watchFontArray = function() {
                        for (var t, e = this._item.src, i = "", r = e.length - 1; r >= 0; r--) {
                            var n = e[r];
                            t = "string" == typeof n ? this._defFromSrc(n) : this._defFromObj(n), this._watchFont(t), i += this._cssFromDef(t) + "\n"
                        }
                        this._injectStyleTag(i)
                    }, e._injectStyleTag = function(t) {
                        if (this._injectCSS) {
                            var e = document.head || document.getElementsByTagName("head")[0],
                                i = document.createElement("style");
                            i.type = "text/css", i.styleSheet ? i.styleSheet.cssText = t : i.appendChild(document.createTextNode(t)), e.appendChild(i)
                        }
                    }, e._parseFontFace = function(t) {
                        var e = this._getCSSValue(t, "font-family"),
                            i = this._getCSSValue(t, "src");
                        return e && i ? this._defFromObj({
                            family: e,
                            src: i,
                            style: this._getCSSValue(t, "font-style"),
                            weight: this._getCSSValue(t, "font-weight")
                        }) : null
                    }, e._watchFont = function(t) {
                        t && !this._faces[t.id] && (this._faces[t.id] = t, this._watched.push(t), this._count++, this._calculateReferenceSizes(t), this._startWatching())
                    }, e._startWatching = function() {
                        null == this._watchInterval && (this._watchInterval = setInterval(x.proxy(this._watch, this), t.WATCH_DURATION))
                    }, e._stopWatching = function() {
                        clearInterval(this._watchInterval), clearTimeout(this._loadTimeout), this._watchInterval = null
                    }, e._watch = function() {
                        for (var e = this._watched, i = t._referenceFonts, r = e.length, n = r - 1; n >= 0; n--)
                            for (var a = e[n], o = a.refs, h = o.length - 1; h >= 0; h--)
                                if (this._getTextWidth(a.family + "," + i[h], a.weight, a.style) != o[h]) {
                                    var u = new x.Event("fileload");
                                    a.type = "font-family", u.item = a, this.dispatchEvent(u), e.splice(n, 1);
                                    break
                                } if (r !== e.length) {
                            var u = new x.ProgressEvent(this._count - e.length, this._count);
                            this.dispatchEvent(u)
                        }
                        0 === r && (this._stopWatching(), this._sendComplete())
                    }, e._calculateReferenceSizes = function(e) {
                        for (var i = t._referenceFonts, r = e.refs = [], n = 0; n < i.length; n++) r[n] = this._getTextWidth(i[n], e.weight, e.style)
                    }, e._defFromSrc = function(e) {
                        var i, r = /[- ._]+/g,
                            n = e,
                            a = null; - 1 !== (i = n.search(/[?#]/)) && (n = n.substr(0, i)), -1 !== (i = n.lastIndexOf(".")) && (a = n.substr(i + 1), n = n.substr(0, i)), -1 !== (i = n.lastIndexOf("/")) && (n = n.substr(i + 1));
                        var o = n,
                            h = o.match(t.WEIGHT_REGEX);
                        h && (h = h[0], o = o.replace(h, ""), h = h.replace(r, "").toLowerCase());
                        var u = n.match(t.STYLE_REGEX);
                        u && (o = o.replace(u[0], ""), u = "italic"), o = o.replace(r, "");
                        var l = "local('" + n.replace(r, " ") + "'), url('" + e + "')",
                            c = t.FONT_FORMAT[a];
                        return c && (l += " format('" + c + "')"), this._defFromObj({
                            family: o,
                            weight: t.FONT_WEIGHT[h] || h,
                            style: u,
                            src: l
                        })
                    }, e._defFromObj = function(t) {
                        var e = {
                            family: t.family,
                            src: t.src,
                            style: t.style || "normal",
                            weight: t.weight || "normal"
                        };
                        return e.id = e.family + ";" + e.style + ";" + e.weight, e
                    }, e._cssFromDef = function(t) {
                        return "@font-face {\n	font-family: '" + t.family + "';\n	font-style: " + t.style + ";\n	font-weight: " + t.weight + ";\n	src: " + t.src + ";\n}"
                    }, e._getTextWidth = function(e, i, r) {
                        var n = t._ctx;
                        return n.font = r + " " + i + " 72px " + e, n.measureText(t.sampleText).width
                    }, e._getCSSValue = function(t, e) {
                        var i = RegExp(e + ":s*([^;}]+?)s*[;}]").exec(t);
                        return i && i[1] ? i[1] : null
                    }, x.FontLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t, e) {
                        this.AbstractLoader_constructor(t, e, x.Types.IMAGE), this.resultFormatter = this._formatResult, this._tagSrcAttribute = "src", x.DomUtils.isImageTag(t) ? this._tag = t : x.DomUtils.isImageTag(t.src) ? this._tag = t.src : x.DomUtils.isImageTag(t.tag) && (this._tag = t.tag), null != this._tag ? this._preferXHR = !1 : this._tag = x.Elements.img(), this.on("initialize", this._updateXHR, this)
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    t.canLoadItem = function(t) {
                        return t.type == x.Types.IMAGE
                    }, e.load = function() {
                        if ("" != this._tag.src && this._tag.complete) return void this._sendComplete();
                        var t = this._item.crossOrigin;
                        1 == t && (t = "Anonymous"), null == t || x.URLUtils.isLocal(this._item) || (this._tag.crossOrigin = t), this.AbstractLoader_load()
                    }, e._updateXHR = function(t) {
                        t.loader.mimeType = "text/plain; charset=x-user-defined-binary", t.loader.setResponseType && t.loader.setResponseType("blob")
                    }, e._formatResult = function(t) {
                        return this._formatImage
                    }, e._formatImage = function(t, e) {
                        var i = this._tag,
                            r = window.URL || window.webkitURL;
                        this._preferXHR && (r ? (i.src = r.createObjectURL(this.getResult(!0)), i.addEventListener("load", this._cleanUpURL, !1), i.addEventListener("error", this._cleanUpURL, !1)) : i.src = this._item.src), i.complete ? t(i) : (i.onload = x.proxy(function() {
                            t(this._tag), i.onload = i.onerror = null
                        }, this), i.onerror = x.proxy(function(t) {
                            e(new x.ErrorEvent("IMAGE_FORMAT", null, t)), i.onload = i.onerror = null
                        }, this))
                    }, e._cleanUpURL = function(t) {
                        (window.URL || window.webkitURL).revokeObjectURL(t.target.src)
                    }, x.ImageLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t, e) {
                        this.AbstractLoader_constructor(t, e, x.Types.JAVASCRIPT), this.resultFormatter = this._formatResult, this._tagSrcAttribute = "src", this.setTag(x.Elements.script())
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    t.canLoadItem = function(t) {
                        return t.type == x.Types.JAVASCRIPT
                    }, e._formatResult = function(t) {
                        var e = t.getTag();
                        return this._preferXHR && (e.text = t.getResult(!0)), e
                    }, x.JavaScriptLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.AbstractLoader_constructor(t, !0, x.Types.JSON), this.resultFormatter = this._formatResult
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    t.canLoadItem = function(t) {
                        return t.type == x.Types.JSON
                    }, e._formatResult = function(t) {
                        var e = null;
                        try {
                            e = x.DataUtils.parseJSON(t.getResult(!0))
                        } catch (t) {
                            var i = new x.ErrorEvent("JSON_FORMAT", null, t);
                            return this._sendError(i), t
                        }
                        return e
                    }, x.JSONLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.AbstractLoader_constructor(t, !1, x.Types.JSONP), this.setTag(x.Elements.script()), this.getTag().type = "text/javascript"
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    t.canLoadItem = function(t) {
                        return t.type == x.Types.JSONP
                    }, e.cancel = function() {
                        this.AbstractLoader_cancel(), this._dispose()
                    }, e.load = function() {
                        if (null == this._item.callback) throw Error("callback is required for loading JSONP requests.");
                        if (null != window[this._item.callback]) throw Error("JSONP callback '" + this._item.callback + "' already exists on window. You need to specify a different callback or re-name the current one.");
                        window[this._item.callback] = x.proxy(this._handleLoad, this), x.DomUtils.appendToBody(this._tag), this._loadTimeout = setTimeout(x.proxy(this._handleTimeout, this), this._item.loadTimeout), this._tag.src = this._item.src
                    }, e._handleLoad = function(t) {
                        this._result = this._rawResult = t, this._sendComplete(), this._dispose()
                    }, e._handleTimeout = function() {
                        this._dispose(), this.dispatchEvent(new x.ErrorEvent("timeout"))
                    }, e._dispose = function() {
                        x.DomUtils.removeChild(this._tag), delete window[this._item.callback], clearTimeout(this._loadTimeout)
                    }, x.JSONPLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t, e) {
                        this.AbstractLoader_constructor(t, e, x.Types.MANIFEST), this.plugins = null, this._manifestQueue = null
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    t.MANIFEST_PROGRESS = .25, t.canLoadItem = function(t) {
                        return t.type == x.Types.MANIFEST
                    }, e.load = function() {
                        this.AbstractLoader_load()
                    }, e._createRequest = function() {
                        null != this._item.callback ? this._request = new x.JSONPLoader(this._item) : this._request = new x.JSONLoader(this._item)
                    }, e.handleEvent = function(e) {
                        switch (e.type) {
                            case "complete":
                                return this._rawResult = e.target.getResult(!0), this._result = e.target.getResult(), this._sendProgress(t.MANIFEST_PROGRESS), void this._loadManifest(this._result);
                            case "progress":
                                return e.loaded *= t.MANIFEST_PROGRESS, this.progress = e.loaded / e.total, (isNaN(this.progress) || this.progress == 1 / 0) && (this.progress = 0), void this._sendProgress(e)
                        }
                        this.AbstractLoader_handleEvent(e)
                    }, e.destroy = function() {
                        this.AbstractLoader_destroy(), this._manifestQueue.close()
                    }, e._loadManifest = function(t) {
                        if (t && t.manifest) {
                            var e = this._manifestQueue = new x.LoadQueue(this._preferXHR);
                            e.on("fileload", this._handleManifestFileLoad, this), e.on("progress", this._handleManifestProgress, this), e.on("complete", this._handleManifestComplete, this, !0), e.on("error", this._handleManifestError, this, !0);
                            for (var i = 0, r = this.plugins.length; r > i; i++) e.installPlugin(this.plugins[i]);
                            e.loadManifest(t)
                        } else this._sendComplete()
                    }, e._handleManifestFileLoad = function(t) {
                        t.target = null, this.dispatchEvent(t)
                    }, e._handleManifestComplete = function(t) {
                        this._loadedItems = this._manifestQueue.getItems(!0), this._sendComplete()
                    }, e._handleManifestProgress = function(e) {
                        this.progress = e.progress * (1 - t.MANIFEST_PROGRESS) + t.MANIFEST_PROGRESS, this._sendProgress(this.progress)
                    }, e._handleManifestError = function(t) {
                        var e = new x.Event("fileerror");
                        e.item = t.data, this.dispatchEvent(e)
                    }, x.ManifestLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t, e) {
                        this.AbstractMediaLoader_constructor(t, e, x.Types.SOUND), x.DomUtils.isAudioTag(t) || x.DomUtils.isAudioTag(t.src) ? this._tag = t : x.DomUtils.isAudioTag(t.tag) && (this._tag = x.DomUtils.isAudioTag(t) ? t : t.src), null != this._tag && (this._preferXHR = !1)
                    }
                    var e = x.extend(t, x.AbstractMediaLoader);
                    t.canLoadItem = function(t) {
                        return t.type == x.Types.SOUND
                    }, e._createTag = function(t) {
                        var e = x.Elements.audio();
                        return e.autoplay = !1, e.preload = "none", e.src = t, e
                    }, x.SoundLoader = x.promote(t, "AbstractMediaLoader")
                }(), x = x || {},
                function() {
                    function t(t, e) {
                        this.AbstractMediaLoader_constructor(t, e, x.Types.VIDEO), x.DomUtils.isVideoTag(t) || x.DomUtils.isVideoTag(t.src) ? (this.setTag(x.DomUtils.isVideoTag(t) ? t : t.src), this._preferXHR = !1) : this.setTag(this._createTag())
                    }
                    x.extend(t, x.AbstractMediaLoader)._createTag = function() {
                        return x.Elements.video()
                    }, t.canLoadItem = function(t) {
                        return t.type == x.Types.VIDEO
                    }, x.VideoLoader = x.promote(t, "AbstractMediaLoader")
                }(), x = x || {},
                function() {
                    function t(t, e) {
                        this.AbstractLoader_constructor(t, e, x.Types.SPRITESHEET), this._manifestQueue = null
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    t.SPRITESHEET_PROGRESS = .25, t.canLoadItem = function(t) {
                        return t.type == x.Types.SPRITESHEET
                    }, e.destroy = function() {
                        this.AbstractLoader_destroy(), this._manifestQueue.close()
                    }, e._createRequest = function() {
                        null != this._item.callback ? this._request = new x.JSONPLoader(this._item) : this._request = new x.JSONLoader(this._item)
                    }, e.handleEvent = function(e) {
                        switch (e.type) {
                            case "complete":
                                return this._rawResult = e.target.getResult(!0), this._result = e.target.getResult(), this._sendProgress(t.SPRITESHEET_PROGRESS), void this._loadManifest(this._result);
                            case "progress":
                                return e.loaded *= t.SPRITESHEET_PROGRESS, this.progress = e.loaded / e.total, (isNaN(this.progress) || this.progress == 1 / 0) && (this.progress = 0), void this._sendProgress(e)
                        }
                        this.AbstractLoader_handleEvent(e)
                    }, e._loadManifest = function(t) {
                        if (t && t.images) {
                            var e = this._manifestQueue = new x.LoadQueue(this._preferXHR, this._item.path, this._item.crossOrigin);
                            e.on("complete", this._handleManifestComplete, this, !0), e.on("fileload", this._handleManifestFileLoad, this), e.on("progress", this._handleManifestProgress, this), e.on("error", this._handleManifestError, this, !0), e.loadManifest(t.images)
                        }
                    }, e._handleManifestFileLoad = function(t) {
                        var e = t.result;
                        if (null != e) {
                            var i = this.getResult().images,
                                r = i.indexOf(t.item.src);
                            i[r] = e
                        }
                    }, e._handleManifestComplete = function(t) {
                        this._result = new x.SpriteSheet(this._result), this._loadedItems = this._manifestQueue.getItems(!0), this._sendComplete()
                    }, e._handleManifestProgress = function(e) {
                        this.progress = e.progress * (1 - t.SPRITESHEET_PROGRESS) + t.SPRITESHEET_PROGRESS, this._sendProgress(this.progress)
                    }, e._handleManifestError = function(t) {
                        var e = new x.Event("fileerror");
                        e.item = t.data, this.dispatchEvent(e)
                    }, x.SpriteSheetLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t, e) {
                        this.AbstractLoader_constructor(t, e, x.Types.SVG), this.resultFormatter = this._formatResult, this._tagSrcAttribute = "data", e ? this.setTag(x.Elements.svg()) : (this.setTag(x.Elements.object()), this.getTag().type = "image/svg+xml")
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    t.canLoadItem = function(t) {
                        return t.type == x.Types.SVG
                    }, e._formatResult = function(t) {
                        var e = x.DataUtils.parseXML(t.getResult(!0)),
                            i = t.getTag();
                        if (!this._preferXHR && document.body.contains(i) && document.body.removeChild(i), null != e.documentElement) {
                            var r = e.documentElement;
                            return document.importNode && (r = document.importNode(r, !0)), i.appendChild(r), i
                        }
                        return e
                    }, x.SVGLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.AbstractLoader_constructor(t, !0, x.Types.XML), this.resultFormatter = this._formatResult
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    t.canLoadItem = function(t) {
                        return t.type == x.Types.XML
                    }, e._formatResult = function(t) {
                        return x.DataUtils.parseXML(t.getResult(!0))
                    }, x.XMLLoader = x.promote(t, "AbstractLoader")
                }(), (p = (x = x || {}).SoundJS = x.SoundJS || {}).version = "1.0.0", p.buildDate = "Thu, 12 Oct 2017 16:34:05 GMT", x = x || {},
                function() {
                    function t() {
                        throw "BrowserDetect cannot be instantiated"
                    }
                    var e = t.agent = window.navigator.userAgent;
                    t.isWindowPhone = e.indexOf("IEMobile") > -1 || e.indexOf("Windows Phone") > -1, t.isFirefox = e.indexOf("Firefox") > -1, t.isOpera = null != window.opera, t.isChrome = e.indexOf("Chrome") > -1, t.isIOS = (e.indexOf("iPod") > -1 || e.indexOf("iPhone") > -1 || e.indexOf("iPad") > -1) && !t.isWindowPhone, t.isAndroid = e.indexOf("Android") > -1 && !t.isWindowPhone, t.isBlackberry = e.indexOf("Blackberry") > -1, x.BrowserDetect = t
                }(), x = x || {}, m = (g = function() {
                    this.interrupt = null, this.delay = null, this.offset = null, this.loop = null, this.volume = null, this.pan = null, this.startTime = null, this.duration = null
                }).prototype = {}, g.create = function(t) {
                    if ("string" == typeof t) return console && (console.warn || console.log)("Deprecated behaviour. Sound.play takes a configuration object instead of individual arguments. See docs for info."), (new x.PlayPropsConfig).set({
                        interrupt: t
                    });
                    if (null == t || t instanceof g || t instanceof Object) return (new x.PlayPropsConfig).set(t);
                    if (null == t) throw Error("PlayProps configuration not recognized.")
                }, m.set = function(t) {
                    if (null != t)
                        for (var e in t) this[e] = t[e];
                    return this
                }, m.toString = function() {
                    return "[PlayPropsConfig]"
                }, x.PlayPropsConfig = g, x = x || {},
                function() {
                    function t() {
                        throw "Sound cannot be instantiated"
                    }

                    function e(t, e) {
                        this.init(t, e)
                    }
                    t.INTERRUPT_ANY = "any", t.INTERRUPT_EARLY = "early", t.INTERRUPT_LATE = "late", t.INTERRUPT_NONE = "none", t.PLAY_INITED = "playInited", t.PLAY_SUCCEEDED = "playSucceeded", t.PLAY_INTERRUPTED = "playInterrupted", t.PLAY_FINISHED = "playFinished", t.PLAY_FAILED = "playFailed", t.SUPPORTED_EXTENSIONS = ["mp3", "ogg", "opus", "mpeg", "wav", "m4a", "mp4", "aiff", "wma", "mid"], t.EXTENSION_MAP = {
                        m4a: "mp4"
                    }, t.FILE_PATTERN = /^(?:(\w+:)\/{2}(\w+(?:\.\w+)*\/?))?([\/.]*?(?:[^?]+)?\/)?((?:[^\/?]+)\.(\w+))(?:\?(\S+)?)?$/, t.defaultInterruptBehavior = t.INTERRUPT_NONE, t.alternateExtensions = [], t.activePlugin = null, t._masterVolume = 1, t._getMasterVolume = function() {
                        return this._masterVolume
                    }, t.getVolume = x.deprecate(t._getMasterVolume, "Sound.getVolume"), t._setMasterVolume = function(e) {
                        if (null != Number(e) && (t._masterVolume = e = Math.max(0, Math.min(1, e)), !this.activePlugin || !this.activePlugin.setVolume || !this.activePlugin.setVolume(e)))
                            for (var i = this._instances, r = 0, n = i.length; n > r; r++) i[r].setMasterVolume(e)
                    }, t.setVolume = x.deprecate(t._setMasterVolume, "Sound.setVolume"), t._masterMute = !1, t._getMute = function() {
                        return this._masterMute
                    }, t.getMute = x.deprecate(t._getMute, "Sound.getMute"), t._setMute = function(t) {
                        if (null != t && (this._masterMute = t, !this.activePlugin || !this.activePlugin.setMute || !this.activePlugin.setMute(t)))
                            for (var e = this._instances, i = 0, r = e.length; r > i; i++) e[i].setMasterMute(t)
                    }, t.setMute = x.deprecate(t._setMute, "Sound.setMute"), t._getCapabilities = function() {
                        return null == t.activePlugin ? null : t.activePlugin._capabilities
                    }, t.getCapabilities = x.deprecate(t._getCapabilities, "Sound.getCapabilities"), Object.defineProperties(t, {
                        volume: {
                            get: t._getMasterVolume,
                            set: t._setMasterVolume
                        },
                        muted: {
                            get: t._getMute,
                            set: t._setMute
                        },
                        capabilities: {
                            get: t._getCapabilities
                        }
                    }), t._pluginsRegistered = !1, t._lastID = 0, t._instances = [], t._idHash = {}, t._preloadHash = {}, t._defaultPlayPropsHash = {}, t.addEventListener = null, t.removeEventListener = null, t.removeAllEventListeners = null, t.dispatchEvent = null, t.hasEventListener = null, t._listeners = null, x.EventDispatcher.initialize(t), t.getPreloadHandlers = function() {
                        return {
                            callback: x.proxy(t.initLoad, t),
                            types: ["sound"],
                            extensions: t.SUPPORTED_EXTENSIONS
                        }
                    }, t._handleLoadComplete = function(e) {
                        var i = e.target.getItem().src;
                        if (t._preloadHash[i])
                            for (var r = 0, n = t._preloadHash[i].length; n > r; r++) {
                                var a = t._preloadHash[i][r];
                                if (t._preloadHash[i][r] = !0, t.hasEventListener("fileload")) {
                                    var e = new x.Event("fileload");
                                    e.src = a.src, e.id = a.id, e.data = a.data, e.sprite = a.sprite, t.dispatchEvent(e)
                                }
                            }
                    }, t._handleLoadError = function(e) {
                        var i = e.target.getItem().src;
                        if (t._preloadHash[i])
                            for (var r = 0, n = t._preloadHash[i].length; n > r; r++) {
                                var a = t._preloadHash[i][r];
                                if (t._preloadHash[i][r] = !1, t.hasEventListener("fileerror")) {
                                    var e = new x.Event("fileerror");
                                    e.src = a.src, e.id = a.id, e.data = a.data, e.sprite = a.sprite, t.dispatchEvent(e)
                                }
                            }
                    }, t._registerPlugin = function(e) {
                        return !!e.isSupported() && (t.activePlugin = new e, !0)
                    }, t.registerPlugins = function(e) {
                        t._pluginsRegistered = !0;
                        for (var i = 0, r = e.length; r > i; i++)
                            if (t._registerPlugin(e[i])) return !0;
                        return !1
                    }, t.initializeDefaultPlugins = function() {
                        return null != t.activePlugin || !t._pluginsRegistered && !!t.registerPlugins([x.WebAudioPlugin, x.HTMLAudioPlugin])
                    }, t.isReady = function() {
                        return null != t.activePlugin
                    }, t.initLoad = function(e) {
                        return "video" == e.type || t._registerSound(e)
                    }, t._registerSound = function(i) {
                        if (!t.initializeDefaultPlugins() || (i.src instanceof Object ? (a = t._parseSrc(i.src)).src = i.path + a.src : a = t._parsePath(i.src), null == a)) return !1;
                        i.src = a.src, i.type = "sound";
                        var r = i.data,
                            n = null;
                        if (null != r && (isNaN(r.channels) ? isNaN(r) || (n = parseInt(r)) : n = parseInt(r.channels), r.audioSprite))
                            for (var a, o, h = r.audioSprite.length; h--;) o = r.audioSprite[h], t._idHash[o.id] = {
                                src: i.src,
                                startTime: parseInt(o.startTime),
                                duration: parseInt(o.duration)
                            }, o.defaultPlayProps && (t._defaultPlayPropsHash[o.id] = x.PlayPropsConfig.create(o.defaultPlayProps));
                        null != i.id && (t._idHash[i.id] = {
                            src: i.src
                        });
                        var u = t.activePlugin.register(i);
                        return e.create(i.src, n), null != r && isNaN(r) ? i.data.channels = n || e.maxPerChannel() : i.data = n || e.maxPerChannel(), u.type && (i.type = u.type), i.defaultPlayProps && (t._defaultPlayPropsHash[i.src] = x.PlayPropsConfig.create(i.defaultPlayProps)), u
                    }, t.registerSound = function(e, i, r, n, a) {
                        var o = {
                            src: e,
                            id: i,
                            data: r,
                            defaultPlayProps: a
                        };
                        e instanceof Object && e.src && (n = i, o = e), (o = x.LoadItem.create(o)).path = n, null == n || o.src instanceof Object || (o.src = n + o.src);
                        var h = t._registerSound(o);
                        if (!h) return !1;
                        if (t._preloadHash[o.src] || (t._preloadHash[o.src] = []), t._preloadHash[o.src].push(o), 1 == t._preloadHash[o.src].length) h.on("complete", this._handleLoadComplete, this), h.on("error", this._handleLoadError, this), t.activePlugin.preload(h);
                        else if (1 == t._preloadHash[o.src][0]) return !0;
                        return o
                    }, t.registerSounds = function(t, e) {
                        var i = [];
                        t.path && (e ? e += t.path : e = t.path, t = t.manifest);
                        for (var r = 0, n = t.length; n > r; r++) i[r] = x.Sound.registerSound(t[r].src, t[r].id, t[r].data, e, t[r].defaultPlayProps);
                        return i
                    }, t.removeSound = function(i, r) {
                        var n;
                        if (null == t.activePlugin || (i instanceof Object && i.src && (i = i.src), i instanceof Object ? n = t._parseSrc(i) : (i = t._getSrcById(i).src, n = t._parsePath(i)), null == n)) return !1;
                        for (var a in i = n.src, null != r && (i = r + i), t._idHash) t._idHash[a].src == i && delete t._idHash[a];
                        return e.removeSrc(i), delete t._preloadHash[i], t.activePlugin.removeSound(i), !0
                    }, t.removeSounds = function(t, e) {
                        var i = [];
                        t.path && (e ? e += t.path : e = t.path, t = t.manifest);
                        for (var r = 0, n = t.length; n > r; r++) i[r] = x.Sound.removeSound(t[r].src, e);
                        return i
                    }, t.removeAllSounds = function() {
                        t._idHash = {}, t._preloadHash = {}, e.removeAll(), t.activePlugin && t.activePlugin.removeAllSounds()
                    }, t.loadComplete = function(e) {
                        if (!t.isReady()) return !1;
                        var i = t._parsePath(e);
                        return e = i ? t._getSrcById(i.src).src : t._getSrcById(e).src, void 0 != t._preloadHash[e] && 1 == t._preloadHash[e][0]
                    }, t._parsePath = function(e) {
                        "string" != typeof e && (e = e.toString());
                        var i = e.match(t.FILE_PATTERN);
                        if (null == i) return !1;
                        for (var r = i[4], n = i[5], a = t.capabilities, o = 0; !a[n];)
                            if (n = t.alternateExtensions[o++], o > t.alternateExtensions.length) return null;
                        return {
                            name: r,
                            src: e = e.replace("." + i[5], "." + n),
                            extension: n
                        }
                    }, t._parseSrc = function(e) {
                        var i = {
                                name: void 0,
                                src: void 0,
                                extension: void 0
                            },
                            r = t.capabilities;
                        for (var n in e)
                            if (e.hasOwnProperty(n) && r[n]) {
                                i.src = e[n], i.extension = n;
                                break
                            } if (!i.src) return !1;
                        var a = i.src.lastIndexOf("/");
                        return -1 != a ? i.name = i.src.slice(a + 1) : i.name = i.src, i
                    }, t.play = function(e, i) {
                        var r = x.PlayPropsConfig.create(i),
                            n = t.createInstance(e, r.startTime, r.duration);
                        return t._playInstance(n, r) || n._playFailed(), n
                    }, t.createInstance = function(i, r, n) {
                        if (!t.initializeDefaultPlugins()) return new x.DefaultSoundInstance(i, r, n);
                        var a = t._defaultPlayPropsHash[i];
                        i = t._getSrcById(i);
                        var o = t._parsePath(i.src),
                            h = null;
                        return null != o && null != o.src ? (e.create(o.src), null == r && (r = i.startTime), h = t.activePlugin.create(o.src, r, n || i.duration), (a = a || t._defaultPlayPropsHash[o.src]) && h.applyPlayProps(a)) : h = new x.DefaultSoundInstance(i, r, n), h.uniqueId = t._lastID++, h
                    }, t.stop = function() {
                        for (var t = this._instances, e = t.length; e--;) t[e].stop()
                    }, t.setDefaultPlayProps = function(e, i) {
                        e = t._getSrcById(e), t._defaultPlayPropsHash[t._parsePath(e.src).src] = x.PlayPropsConfig.create(i)
                    }, t.getDefaultPlayProps = function(e) {
                        return e = t._getSrcById(e), t._defaultPlayPropsHash[t._parsePath(e.src).src]
                    }, t._playInstance = function(e, i) {
                        var r = t._defaultPlayPropsHash[e.src] || {};
                        if (null == i.interrupt && (i.interrupt = r.interrupt || t.defaultInterruptBehavior), null == i.delay && (i.delay = r.delay || 0), null == i.offset && (i.offset = e.position), null == i.loop && (i.loop = e.loop), null == i.volume && (i.volume = e.volume), null == i.pan && (i.pan = e.pan), 0 == i.delay) {
                            if (!t._beginPlaying(e, i)) return !1
                        } else {
                            var n = setTimeout(function() {
                                t._beginPlaying(e, i)
                            }, i.delay);
                            e.delayTimeoutId = n
                        }
                        return this._instances.push(e), !0
                    }, t._beginPlaying = function(t, i) {
                        if (!e.add(t, i.interrupt)) return !1;
                        if (!t._beginPlaying(i)) {
                            var r = x.indexOf(this._instances, t);
                            return r > -1 && this._instances.splice(r, 1), !1
                        }
                        return !0
                    }, t._getSrcById = function(e) {
                        return t._idHash[e] || {
                            src: e
                        }
                    }, t._playFinished = function(t) {
                        e.remove(t);
                        var i = x.indexOf(this._instances, t);
                        i > -1 && this._instances.splice(i, 1)
                    }, x.Sound = t, e.channels = {}, e.create = function(t, i) {
                        return null == e.get(t) && (e.channels[t] = new e(t, i), !0)
                    }, e.removeSrc = function(t) {
                        var i = e.get(t);
                        return null != i && (i._removeAll(), delete e.channels[t], !0)
                    }, e.removeAll = function() {
                        for (var t in e.channels) e.channels[t]._removeAll();
                        e.channels = {}
                    }, e.add = function(t, i) {
                        var r = e.get(t.src);
                        return null != r && r._add(t, i)
                    }, e.remove = function(t) {
                        var i = e.get(t.src);
                        return null != i && (i._remove(t), !0)
                    }, e.maxPerChannel = function() {
                        return i.maxDefault
                    }, e.get = function(t) {
                        return e.channels[t]
                    };
                    var i = e.prototype;
                    i.constructor = e, i.src = null, i.max = null, i.maxDefault = 100, i.length = 0, i.init = function(t, e) {
                        this.src = t, this.max = e || this.maxDefault, -1 == this.max && (this.max = this.maxDefault), this._instances = []
                    }, i._get = function(t) {
                        return this._instances[t]
                    }, i._add = function(t, e) {
                        return !!this._getSlot(e, t) && (this._instances.push(t), this.length++, !0)
                    }, i._remove = function(t) {
                        var e = x.indexOf(this._instances, t);
                        return -1 != e && (this._instances.splice(e, 1), this.length--, !0)
                    }, i._removeAll = function() {
                        for (var t = this.length - 1; t >= 0; t--) this._instances[t].stop()
                    }, i._getSlot = function(e, i) {
                        var r, n;
                        if (e != t.INTERRUPT_NONE && null == (n = this._get(0))) return !0;
                        for (var a = 0, o = this.max; o > a; a++) {
                            if (null == (r = this._get(a))) return !0;
                            if (r.playState == t.PLAY_FINISHED || r.playState == t.PLAY_INTERRUPTED || r.playState == t.PLAY_FAILED) {
                                n = r;
                                break
                            }
                            e != t.INTERRUPT_NONE && (e == t.INTERRUPT_EARLY && r.position < n.position || e == t.INTERRUPT_LATE && r.position > n.position) && (n = r)
                        }
                        return null != n && (n._interrupt(), this._remove(n), !0)
                    }, i.toString = function() {
                        return "[Sound SoundChannel]"
                    }
                }(), x = x || {}, v = function(t, e, i, r) {
                    this.EventDispatcher_constructor(), this.src = t, this.uniqueId = -1, this.playState = null, this.delayTimeoutId = null, this._volume = 1, Object.defineProperty(this, "volume", {
                        get: this._getVolume,
                        set: this._setVolume
                    }), this.getVolume = x.deprecate(this._getVolume, "AbstractSoundInstance.getVolume"), this.setVolume = x.deprecate(this._setVolume, "AbstractSoundInstance.setVolume"), this._pan = 0, Object.defineProperty(this, "pan", {
                        get: this._getPan,
                        set: this._setPan
                    }), this.getPan = x.deprecate(this._getPan, "AbstractSoundInstance.getPan"), this.setPan = x.deprecate(this._setPan, "AbstractSoundInstance.setPan"), this._startTime = Math.max(0, e || 0), Object.defineProperty(this, "startTime", {
                        get: this._getStartTime,
                        set: this._setStartTime
                    }), this.getStartTime = x.deprecate(this._getStartTime, "AbstractSoundInstance.getStartTime"), this.setStartTime = x.deprecate(this._setStartTime, "AbstractSoundInstance.setStartTime"), this._duration = Math.max(0, i || 0), Object.defineProperty(this, "duration", {
                        get: this._getDuration,
                        set: this._setDuration
                    }), this.getDuration = x.deprecate(this._getDuration, "AbstractSoundInstance.getDuration"), this.setDuration = x.deprecate(this._setDuration, "AbstractSoundInstance.setDuration"), this._playbackResource = null, Object.defineProperty(this, "playbackResource", {
                        get: this._getPlaybackResource,
                        set: this._setPlaybackResource
                    }), !1 !== r && !0 !== r && this._setPlaybackResource(r), this.getPlaybackResource = x.deprecate(this._getPlaybackResource, "AbstractSoundInstance.getPlaybackResource"), this.setPlaybackResource = x.deprecate(this._setPlaybackResource, "AbstractSoundInstance.setPlaybackResource"), this._position = 0, Object.defineProperty(this, "position", {
                        get: this._getPosition,
                        set: this._setPosition
                    }), this.getPosition = x.deprecate(this._getPosition, "AbstractSoundInstance.getPosition"), this.setPosition = x.deprecate(this._setPosition, "AbstractSoundInstance.setPosition"), this._loop = 0, Object.defineProperty(this, "loop", {
                        get: this._getLoop,
                        set: this._setLoop
                    }), this.getLoop = x.deprecate(this._getLoop, "AbstractSoundInstance.getLoop"), this.setLoop = x.deprecate(this._setLoop, "AbstractSoundInstance.setLoop"), this._muted = !1, Object.defineProperty(this, "muted", {
                        get: this._getMuted,
                        set: this._setMuted
                    }), this.getMuted = x.deprecate(this._getMuted, "AbstractSoundInstance.getMuted"), this.setMuted = x.deprecate(this._setMuted, "AbstractSoundInstance.setMuted"), this._paused = !1, Object.defineProperty(this, "paused", {
                        get: this._getPaused,
                        set: this._setPaused
                    }), this.getPaused = x.deprecate(this._getPaused, "AbstractSoundInstance.getPaused"), this.setPaused = x.deprecate(this._setPaused, "AbstractSoundInstance.setPaused")
                }, (b = x.extend(v, x.EventDispatcher)).play = function(t) {
                    var e = x.PlayPropsConfig.create(t);
                    return this.playState == x.Sound.PLAY_SUCCEEDED ? (this.applyPlayProps(e), void(this._paused && this._setPaused(!1))) : (this._cleanUp(), x.Sound._playInstance(this, e), this)
                }, b.stop = function() {
                    return this._position = 0, this._paused = !1, this._handleStop(), this._cleanUp(), this.playState = x.Sound.PLAY_FINISHED, this
                }, b.destroy = function() {
                    this._cleanUp(), this.src = null, this.playbackResource = null, this.removeAllEventListeners()
                }, b.applyPlayProps = function(t) {
                    return null != t.offset && this._setPosition(t.offset), null != t.loop && this._setLoop(t.loop), null != t.volume && this._setVolume(t.volume), null != t.pan && this._setPan(t.pan), null != t.startTime && (this._setStartTime(t.startTime), this._setDuration(t.duration)), this
                }, b.toString = function() {
                    return "[AbstractSoundInstance]"
                }, b._getPaused = function() {
                    return this._paused
                }, b._setPaused = function(t) {
                    return !0 !== t && !1 !== t || this._paused == t || 1 == t && this.playState != x.Sound.PLAY_SUCCEEDED ? void 0 : (this._paused = t, t ? this._pause() : this._resume(), clearTimeout(this.delayTimeoutId), this)
                }, b._setVolume = function(t) {
                    return t == this._volume || (this._volume = Math.max(0, Math.min(1, t)), this._muted || this._updateVolume()), this
                }, b._getVolume = function() {
                    return this._volume
                }, b._setMuted = function(t) {
                    return !0 === t || !1 === t ? (this._muted = t, this._updateVolume(), this) : void 0
                }, b._getMuted = function() {
                    return this._muted
                }, b._setPan = function(t) {
                    return t == this._pan || (this._pan = Math.max(-1, Math.min(1, t)), this._updatePan()), this
                }, b._getPan = function() {
                    return this._pan
                }, b._getPosition = function() {
                    return this._paused || this.playState != x.Sound.PLAY_SUCCEEDED || (this._position = this._calculateCurrentPosition()), this._position
                }, b._setPosition = function(t) {
                    return this._position = Math.max(0, t), this.playState == x.Sound.PLAY_SUCCEEDED && this._updatePosition(), this
                }, b._getStartTime = function() {
                    return this._startTime
                }, b._setStartTime = function(t) {
                    return t == this._startTime || (this._startTime = Math.max(0, t || 0), this._updateStartTime()), this
                }, b._getDuration = function() {
                    return this._duration
                }, b._setDuration = function(t) {
                    return t == this._duration || (this._duration = Math.max(0, t || 0), this._updateDuration()), this
                }, b._setPlaybackResource = function(t) {
                    return this._playbackResource = t, 0 == this._duration && this._playbackResource && this._setDurationFromSource(), this
                }, b._getPlaybackResource = function() {
                    return this._playbackResource
                }, b._getLoop = function() {
                    return this._loop
                }, b._setLoop = function(t) {
                    null != this._playbackResource && (0 != this._loop && 0 == t ? this._removeLooping(t) : 0 == this._loop && 0 != t && this._addLooping(t)), this._loop = t
                }, b._sendEvent = function(t) {
                    var e = new x.Event(t);
                    this.dispatchEvent(e)
                }, b._cleanUp = function() {
                    clearTimeout(this.delayTimeoutId), this._handleCleanUp(), this._paused = !1, x.Sound._playFinished(this)
                }, b._interrupt = function() {
                    this._cleanUp(), this.playState = x.Sound.PLAY_INTERRUPTED, this._sendEvent("interrupted")
                }, b._beginPlaying = function(t) {
                    return this._setPosition(t.offset), this._setLoop(t.loop), this._setVolume(t.volume), this._setPan(t.pan), null != t.startTime && (this._setStartTime(t.startTime), this._setDuration(t.duration)), null != this._playbackResource && this._position < this._duration ? (this._paused = !1, this._handleSoundReady(), this.playState = x.Sound.PLAY_SUCCEEDED, this._sendEvent("succeeded"), !0) : (this._playFailed(), !1)
                }, b._playFailed = function() {
                    this._cleanUp(), this.playState = x.Sound.PLAY_FAILED, this._sendEvent("failed")
                }, b._handleSoundComplete = function(t) {
                    return this._position = 0, 0 != this._loop ? (this._loop--, this._handleLoop(), void this._sendEvent("loop")) : (this._cleanUp(), this.playState = x.Sound.PLAY_FINISHED, void this._sendEvent("complete"))
                }, b._handleSoundReady = function() {}, b._updateVolume = function() {}, b._updatePan = function() {}, b._updateStartTime = function() {}, b._updateDuration = function() {}, b._setDurationFromSource = function() {}, b._calculateCurrentPosition = function() {}, b._updatePosition = function() {}, b._removeLooping = function(t) {}, b._addLooping = function(t) {}, b._pause = function() {}, b._resume = function() {}, b._handleStop = function() {}, b._handleCleanUp = function() {}, b._handleLoop = function() {}, x.AbstractSoundInstance = x.promote(v, "EventDispatcher"), x.DefaultSoundInstance = x.AbstractSoundInstance, x = x || {}, y = (w = function() {
                    this._capabilities = null, this._loaders = {}, this._audioSources = {}, this._soundInstances = {}, this._volume = 1, this._loaderClass, this._soundInstanceClass
                }).prototype, w._capabilities = null, w.isSupported = function() {
                    return !0
                }, y.register = function(t) {
                    var e = this._loaders[t.src];
                    return e && !e.canceled ? this._loaders[t.src] : (this._audioSources[t.src] = !0, this._soundInstances[t.src] = [], (e = new this._loaderClass(t)).on("complete", this._handlePreloadComplete, this), this._loaders[t.src] = e, e)
                }, y.preload = function(t) {
                    t.on("error", this._handlePreloadError, this), t.load()
                }, y.isPreloadStarted = function(t) {
                    return null != this._audioSources[t]
                }, y.isPreloadComplete = function(t) {
                    return null != this._audioSources[t] && 1 != this._audioSources[t]
                }, y.removeSound = function(t) {
                    if (this._soundInstances[t]) {
                        for (var e = this._soundInstances[t].length; e--;) this._soundInstances[t][e].destroy();
                        delete this._soundInstances[t], delete this._audioSources[t], this._loaders[t] && this._loaders[t].destroy(), delete this._loaders[t]
                    }
                }, y.removeAllSounds = function() {
                    for (var t in this._audioSources) this.removeSound(t)
                }, y.create = function(t, e, i) {
                    this.isPreloadStarted(t) || this.preload(this.register(t));
                    var r = new this._soundInstanceClass(t, e, i, this._audioSources[t]);
                    return this._soundInstances[t] && this._soundInstances[t].push(r), r.setMasterVolume && r.setMasterVolume(x.Sound.volume), r.setMasterMute && r.setMasterMute(x.Sound.muted), r
                }, y.setVolume = function(t) {
                    return this._volume = t, this._updateVolume(), !0
                }, y.getVolume = function() {
                    return this._volume
                }, y.setMute = function(t) {
                    return this._updateVolume(), !0
                }, y.toString = function() {
                    return "[AbstractPlugin]"
                }, y._handlePreloadComplete = function(t) {
                    var e = t.target.getItem().src;
                    this._audioSources[e] = t.result;
                    for (var i = 0, r = this._soundInstances[e].length; r > i; i++) this._soundInstances[e][i].playbackResource = this._audioSources[e], this._soundInstances[e] = null
                }, y._handlePreloadError = function(t) {}, y._updateVolume = function() {}, x.AbstractPlugin = w, x = x || {},
                function() {
                    function t(t) {
                        this.AbstractLoader_constructor(t, !0, x.Types.SOUND)
                    }
                    var e = x.extend(t, x.AbstractLoader);
                    t.context = null, e.toString = function() {
                        return "[WebAudioLoader]"
                    }, e._createRequest = function() {
                        this._request = new x.XHRRequest(this._item, !1), this._request.setResponseType("arraybuffer")
                    }, e._sendComplete = function(e) {
                        t.context.decodeAudioData(this._rawResult, x.proxy(this._handleAudioDecoded, this), x.proxy(this._sendError, this))
                    }, e._handleAudioDecoded = function(t) {
                        this._result = t, this.AbstractLoader__sendComplete()
                    }, x.WebAudioLoader = x.promote(t, "AbstractLoader")
                }(), x = x || {},
                function() {
                    function t(t, e, r, n) {
                        this.AbstractSoundInstance_constructor(t, e, r, n), this.gainNode = i.context.createGain(), this.panNode = i.context.createPanner(), this.panNode.panningModel = i._panningModel, this.panNode.connect(this.gainNode), this._updatePan(), this.sourceNode = null, this._soundCompleteTimeout = null, this._sourceNodeNext = null, this._playbackStartTime = 0, this._endedHandler = x.proxy(this._handleSoundComplete, this)
                    }
                    var e = x.extend(t, x.AbstractSoundInstance),
                        i = t;
                    i.context = null, i._scratchBuffer = null, i.destinationNode = null, i._panningModel = "equalpower", e.destroy = function() {
                        this.AbstractSoundInstance_destroy(), this.panNode.disconnect(0), this.panNode = null, this.gainNode.disconnect(0), this.gainNode = null
                    }, e.toString = function() {
                        return "[WebAudioSoundInstance]"
                    }, e._updatePan = function() {
                        this.panNode.setPosition(this._pan, 0, -.5)
                    }, e._removeLooping = function(t) {
                        this._sourceNodeNext = this._cleanUpAudioNode(this._sourceNodeNext)
                    }, e._addLooping = function(t) {
                        this.playState == x.Sound.PLAY_SUCCEEDED && (this._sourceNodeNext = this._createAndPlayAudioNode(this._playbackStartTime, 0))
                    }, e._setDurationFromSource = function() {
                        this._duration = 1e3 * this.playbackResource.duration
                    }, e._handleCleanUp = function() {
                        this.sourceNode && this.playState == x.Sound.PLAY_SUCCEEDED && (this.sourceNode = this._cleanUpAudioNode(this.sourceNode), this._sourceNodeNext = this._cleanUpAudioNode(this._sourceNodeNext)), 0 != this.gainNode.numberOfOutputs && this.gainNode.disconnect(0), clearTimeout(this._soundCompleteTimeout), this._playbackStartTime = 0
                    }, e._cleanUpAudioNode = function(t) {
                        if (t) {
                            if (t.stop(0), t.disconnect(0), x.BrowserDetect.isIOS) try {
                                t.buffer = i._scratchBuffer
                            } catch (t) {}
                            t = null
                        }
                        return t
                    }, e._handleSoundReady = function(t) {
                        this.gainNode.connect(i.destinationNode);
                        var e = .001 * this._duration,
                            r = Math.min(.001 * Math.max(0, this._position), e);
                        this.sourceNode = this._createAndPlayAudioNode(i.context.currentTime - e, r), this._playbackStartTime = this.sourceNode.startTime - r, this._soundCompleteTimeout = setTimeout(this._endedHandler, 1e3 * (e - r)), 0 != this._loop && (this._sourceNodeNext = this._createAndPlayAudioNode(this._playbackStartTime, 0))
                    }, e._createAndPlayAudioNode = function(t, e) {
                        var r = i.context.createBufferSource();
                        r.buffer = this.playbackResource, r.connect(this.panNode);
                        var n = .001 * this._duration;
                        return r.startTime = t + n, r.start(r.startTime, e + .001 * this._startTime, n - e), r
                    }, e._pause = function() {
                        this._position = 1e3 * (i.context.currentTime - this._playbackStartTime), this.sourceNode = this._cleanUpAudioNode(this.sourceNode), this._sourceNodeNext = this._cleanUpAudioNode(this._sourceNodeNext), 0 != this.gainNode.numberOfOutputs && this.gainNode.disconnect(0), clearTimeout(this._soundCompleteTimeout)
                    }, e._resume = function() {
                        this._handleSoundReady()
                    }, e._updateVolume = function() {
                        var t = this._muted ? 0 : this._volume;
                        t != this.gainNode.gain.value && (this.gainNode.gain.value = t)
                    }, e._calculateCurrentPosition = function() {
                        return 1e3 * (i.context.currentTime - this._playbackStartTime)
                    }, e._updatePosition = function() {
                        this.sourceNode = this._cleanUpAudioNode(this.sourceNode), this._sourceNodeNext = this._cleanUpAudioNode(this._sourceNodeNext), clearTimeout(this._soundCompleteTimeout), this._paused || this._handleSoundReady()
                    }, e._handleLoop = function() {
                        this._cleanUpAudioNode(this.sourceNode), this.sourceNode = this._sourceNodeNext, this._playbackStartTime = this.sourceNode.startTime, this._sourceNodeNext = this._createAndPlayAudioNode(this._playbackStartTime, 0), this._soundCompleteTimeout = setTimeout(this._endedHandler, this._duration)
                    }, e._updateDuration = function() {
                        this.playState == x.Sound.PLAY_SUCCEEDED && (this._pause(), this._resume())
                    }, x.WebAudioSoundInstance = x.promote(t, "AbstractSoundInstance")
                }(), x = x || {},
                function() {
                    function t() {
                        this.AbstractPlugin_constructor(), this._panningModel = i._panningModel, this.context = i.context, this.dynamicsCompressorNode = this.context.createDynamicsCompressor(), this.dynamicsCompressorNode.connect(this.context.destination), this.gainNode = this.context.createGain(), this.gainNode.connect(this.dynamicsCompressorNode), x.WebAudioSoundInstance.destinationNode = this.gainNode, this._capabilities = i._capabilities, this._loaderClass = x.WebAudioLoader, this._soundInstanceClass = x.WebAudioSoundInstance, this._addPropsToClasses()
                    }
                    var e = x.extend(t, x.AbstractPlugin),
                        i = t;
                    i._capabilities = null, i._panningModel = "equalpower", i.context = null, i._scratchBuffer = null, i._unlocked = !1, i.DEFAULT_SAMPLE_RATE = 44100, i.isSupported = function() {
                        var t = x.BrowserDetect.isIOS || x.BrowserDetect.isAndroid || x.BrowserDetect.isBlackberry;
                        return !!("file:" != location.protocol || t || this._isFileXHRSupported()) && (i._generateCapabilities(), null != i.context)
                    }, i.playEmptySound = function() {
                        if (null != i.context) {
                            var t = i.context.createBufferSource();
                            t.buffer = i._scratchBuffer, t.connect(i.context.destination), t.start(0, 0, 0)
                        }
                    }, i._isFileXHRSupported = function() {
                        var t = !0,
                            e = new XMLHttpRequest;
                        try {
                            e.open("GET", "WebAudioPluginTest.fail", !1)
                        } catch (e) {
                            return t = !1
                        }
                        e.onerror = function() {
                            t = !1
                        }, e.onload = function() {
                            t = 404 == this.status || 200 == this.status || 0 == this.status && "" != this.response
                        };
                        try {
                            e.send()
                        } catch (e) {
                            t = !1
                        }
                        return t
                    }, i._generateCapabilities = function() {
                        if (null == i._capabilities) {
                            var t = document.createElement("audio");
                            if (null == t.canPlayType || null == i.context && (i.context = i._createAudioContext(), null == i.context)) return null;
                            null == i._scratchBuffer && (i._scratchBuffer = i.context.createBuffer(1, 1, 22050)), i._compatibilitySetUp(), "ontouchstart" in window && "running" != i.context.state && (i._unlock(), document.addEventListener("mousedown", i._unlock, !0), document.addEventListener("touchstart", i._unlock, !0), document.addEventListener("touchend", i._unlock, !0)), i._capabilities = {
                                panning: !0,
                                volume: !0,
                                tracks: -1
                            };
                            for (var e = x.Sound.SUPPORTED_EXTENSIONS, r = x.Sound.EXTENSION_MAP, n = 0, a = e.length; a > n; n++) {
                                var o = e[n],
                                    h = r[o] || o;
                                i._capabilities[o] = "no" != t.canPlayType("audio/" + o) && "" != t.canPlayType("audio/" + o) || "no" != t.canPlayType("audio/" + h) && "" != t.canPlayType("audio/" + h)
                            }
                            i.context.destination.numberOfChannels < 2 && (i._capabilities.panning = !1)
                        }
                    }, i._createAudioContext = function() {
                        var t = window.AudioContext || window.webkitAudioContext;
                        if (null == t) return null;
                        var e = new t;
                        if (/(iPhone|iPad)/i.test(navigator.userAgent) && e.sampleRate !== i.DEFAULT_SAMPLE_RATE) {
                            var r = e.createBuffer(1, 1, i.DEFAULT_SAMPLE_RATE),
                                n = e.createBufferSource();
                            n.buffer = r, n.connect(e.destination), n.start(0), n.disconnect(), e.close(), e = new t
                        }
                        return e
                    }, i._compatibilitySetUp = function() {
                        if (i._panningModel = "equalpower", !i.context.createGain) {
                            i.context.createGain = i.context.createGainNode;
                            var t = i.context.createBufferSource();
                            t.__proto__.start = t.__proto__.noteGrainOn, t.__proto__.stop = t.__proto__.noteOff, i._panningModel = 0
                        }
                    }, i._unlock = function() {
                        i._unlocked || (i.playEmptySound(), "running" == i.context.state && (document.removeEventListener("mousedown", i._unlock, !0), document.removeEventListener("touchend", i._unlock, !0), document.removeEventListener("touchstart", i._unlock, !0), i._unlocked = !0))
                    }, e.toString = function() {
                        return "[WebAudioPlugin]"
                    }, e._addPropsToClasses = function() {
                        var t = this._soundInstanceClass;
                        t.context = this.context, t._scratchBuffer = i._scratchBuffer, t.destinationNode = this.gainNode, t._panningModel = this._panningModel, this._loaderClass.context = this.context
                    }, e._updateVolume = function() {
                        var t = x.Sound._masterMute ? 0 : this._volume;
                        t != this.gainNode.gain.value && (this.gainNode.gain.value = t)
                    }, x.WebAudioPlugin = x.promote(t, "AbstractPlugin")
                }(), x = x || {},
                function() {
                    function t() {
                        throw "HTMLAudioTagPool cannot be instantiated"
                    }

                    function e(t) {
                        this._tags = []
                    }
                    t._tags = {}, t._tagPool = new e, t._tagUsed = {}, t.get = function(e) {
                        var i = t._tags[e];
                        return null == i ? (i = t._tags[e] = t._tagPool.get()).src = e : t._tagUsed[e] ? (i = t._tagPool.get()).src = e : t._tagUsed[e] = !0, i
                    }, t.set = function(e, i) {
                        i == t._tags[e] ? t._tagUsed[e] = !1 : t._tagPool.set(i)
                    }, t.remove = function(e) {
                        var i = t._tags[e];
                        return null != i && (t._tagPool.set(i), delete t._tags[e], delete t._tagUsed[e], !0)
                    }, t.getDuration = function(e) {
                        var i = t._tags[e];
                        return null != i && i.duration ? 1e3 * i.duration : 0
                    }, x.HTMLAudioTagPool = t;
                    var i = e.prototype;
                    i.constructor = e, i.get = function() {
                        var t;
                        return null == (t = 0 == this._tags.length ? this._createTag() : this._tags.pop()).parentNode && document.body.appendChild(t), t
                    }, i.set = function(t) {
                        -1 == x.indexOf(this._tags, t) && (this._tags.src = null, this._tags.push(t))
                    }, i.toString = function() {
                        return "[TagPool]"
                    }, i._createTag = function() {
                        var t = document.createElement("audio");
                        return t.autoplay = !1, t.preload = "none", t
                    }
                }(), x = x || {},
                function() {
                    function t(t, e, i, r) {
                        this.AbstractSoundInstance_constructor(t, e, i, r), this._audioSpriteStopTime = null, this._delayTimeoutId = null, this._endedHandler = x.proxy(this._handleSoundComplete, this), this._readyHandler = x.proxy(this._handleTagReady, this), this._stalledHandler = x.proxy(this._playFailed, this), this._audioSpriteEndHandler = x.proxy(this._handleAudioSpriteLoop, this), this._loopHandler = x.proxy(this._handleSoundComplete, this), i ? this._audioSpriteStopTime = .001 * (e + i) : this._duration = x.HTMLAudioTagPool.getDuration(this.src)
                    }
                    var e = x.extend(t, x.AbstractSoundInstance);
                    e.setMasterVolume = function(t) {
                        this._updateVolume()
                    }, e.setMasterMute = function(t) {
                        this._updateVolume()
                    }, e.toString = function() {
                        return "[HTMLAudioSoundInstance]"
                    }, e._removeLooping = function() {
                        null != this._playbackResource && (this._playbackResource.loop = !1, this._playbackResource.removeEventListener(x.HTMLAudioPlugin._AUDIO_SEEKED, this._loopHandler, !1))
                    }, e._addLooping = function() {
                        null == this._playbackResource || this._audioSpriteStopTime || (this._playbackResource.addEventListener(x.HTMLAudioPlugin._AUDIO_SEEKED, this._loopHandler, !1), this._playbackResource.loop = !0)
                    }, e._handleCleanUp = function() {
                        var t = this._playbackResource;
                        if (null != t) {
                            t.pause(), t.loop = !1, t.removeEventListener(x.HTMLAudioPlugin._AUDIO_ENDED, this._endedHandler, !1), t.removeEventListener(x.HTMLAudioPlugin._AUDIO_READY, this._readyHandler, !1), t.removeEventListener(x.HTMLAudioPlugin._AUDIO_STALLED, this._stalledHandler, !1), t.removeEventListener(x.HTMLAudioPlugin._AUDIO_SEEKED, this._loopHandler, !1), t.removeEventListener(x.HTMLAudioPlugin._TIME_UPDATE, this._audioSpriteEndHandler, !1);
                            try {
                                t.currentTime = this._startTime
                            } catch (t) {}
                            x.HTMLAudioTagPool.set(this.src, t), this._playbackResource = null
                        }
                    }, e._beginPlaying = function(t) {
                        return this._playbackResource = x.HTMLAudioTagPool.get(this.src), this.AbstractSoundInstance__beginPlaying(t)
                    }, e._handleSoundReady = function(t) {
                        if (4 !== this._playbackResource.readyState) {
                            var e = this._playbackResource;
                            return e.addEventListener(x.HTMLAudioPlugin._AUDIO_READY, this._readyHandler, !1), e.addEventListener(x.HTMLAudioPlugin._AUDIO_STALLED, this._stalledHandler, !1), e.preload = "auto", void e.load()
                        }
                        this._updateVolume(), this._playbackResource.currentTime = .001 * (this._startTime + this._position), this._audioSpriteStopTime ? this._playbackResource.addEventListener(x.HTMLAudioPlugin._TIME_UPDATE, this._audioSpriteEndHandler, !1) : (this._playbackResource.addEventListener(x.HTMLAudioPlugin._AUDIO_ENDED, this._endedHandler, !1), 0 != this._loop && (this._playbackResource.addEventListener(x.HTMLAudioPlugin._AUDIO_SEEKED, this._loopHandler, !1), this._playbackResource.loop = !0)), this._playbackResource.play()
                    }, e._handleTagReady = function(t) {
                        this._playbackResource.removeEventListener(x.HTMLAudioPlugin._AUDIO_READY, this._readyHandler, !1), this._playbackResource.removeEventListener(x.HTMLAudioPlugin._AUDIO_STALLED, this._stalledHandler, !1), this._handleSoundReady()
                    }, e._pause = function() {
                        this._playbackResource.pause()
                    }, e._resume = function() {
                        this._playbackResource.play()
                    }, e._updateVolume = function() {
                        if (null != this._playbackResource) {
                            var t = this._muted || x.Sound._masterMute ? 0 : this._volume * x.Sound._masterVolume;
                            t != this._playbackResource.volume && (this._playbackResource.volume = t)
                        }
                    }, e._calculateCurrentPosition = function() {
                        return 1e3 * this._playbackResource.currentTime - this._startTime
                    }, e._updatePosition = function() {
                        this._playbackResource.removeEventListener(x.HTMLAudioPlugin._AUDIO_SEEKED, this._loopHandler, !1), this._playbackResource.addEventListener(x.HTMLAudioPlugin._AUDIO_SEEKED, this._handleSetPositionSeek, !1);
                        try {
                            this._playbackResource.currentTime = .001 * (this._position + this._startTime)
                        } catch (t) {
                            this._handleSetPositionSeek(null)
                        }
                    }, e._handleSetPositionSeek = function(t) {
                        null != this._playbackResource && (this._playbackResource.removeEventListener(x.HTMLAudioPlugin._AUDIO_SEEKED, this._handleSetPositionSeek, !1), this._playbackResource.addEventListener(x.HTMLAudioPlugin._AUDIO_SEEKED, this._loopHandler, !1))
                    }, e._handleAudioSpriteLoop = function(t) {
                        this._playbackResource.currentTime <= this._audioSpriteStopTime || (this._playbackResource.pause(), 0 == this._loop ? this._handleSoundComplete(null) : (this._position = 0, this._loop--, this._playbackResource.currentTime = .001 * this._startTime, this._paused || this._playbackResource.play(), this._sendEvent("loop")))
                    }, e._handleLoop = function(t) {
                        0 == this._loop && (this._playbackResource.loop = !1, this._playbackResource.removeEventListener(x.HTMLAudioPlugin._AUDIO_SEEKED, this._loopHandler, !1))
                    }, e._updateStartTime = function() {
                        this._audioSpriteStopTime = .001 * (this._startTime + this._duration), this.playState == x.Sound.PLAY_SUCCEEDED && (this._playbackResource.removeEventListener(x.HTMLAudioPlugin._AUDIO_ENDED, this._endedHandler, !1), this._playbackResource.addEventListener(x.HTMLAudioPlugin._TIME_UPDATE, this._audioSpriteEndHandler, !1))
                    }, e._updateDuration = function() {
                        this._audioSpriteStopTime = .001 * (this._startTime + this._duration), this.playState == x.Sound.PLAY_SUCCEEDED && (this._playbackResource.removeEventListener(x.HTMLAudioPlugin._AUDIO_ENDED, this._endedHandler, !1), this._playbackResource.addEventListener(x.HTMLAudioPlugin._TIME_UPDATE, this._audioSpriteEndHandler, !1))
                    }, e._setDurationFromSource = function() {
                        this._duration = x.HTMLAudioTagPool.getDuration(this.src), this._playbackResource = null
                    }, x.HTMLAudioSoundInstance = x.promote(t, "AbstractSoundInstance")
                }(), x = x || {},
                function() {
                    function t() {
                        this.AbstractPlugin_constructor(), this._capabilities = i._capabilities, this._loaderClass = x.SoundLoader, this._soundInstanceClass = x.HTMLAudioSoundInstance
                    }
                    var e = x.extend(t, x.AbstractPlugin),
                        i = t;
                    i.MAX_INSTANCES = 30, i._AUDIO_READY = "canplaythrough", i._AUDIO_ENDED = "ended", i._AUDIO_SEEKED = "seeked", i._AUDIO_STALLED = "stalled", i._TIME_UPDATE = "timeupdate", i._capabilities = null, i.isSupported = function() {
                        return i._generateCapabilities(), null != i._capabilities
                    }, i._generateCapabilities = function() {
                        if (null == i._capabilities) {
                            var t = document.createElement("audio");
                            if (null == t.canPlayType) return null;
                            i._capabilities = {
                                panning: !1,
                                volume: !0,
                                tracks: -1
                            };
                            for (var e = x.Sound.SUPPORTED_EXTENSIONS, r = x.Sound.EXTENSION_MAP, n = 0, a = e.length; a > n; n++) {
                                var o = e[n],
                                    h = r[o] || o;
                                i._capabilities[o] = "no" != t.canPlayType("audio/" + o) && "" != t.canPlayType("audio/" + o) || "no" != t.canPlayType("audio/" + h) && "" != t.canPlayType("audio/" + h)
                            }
                        }
                    }, e.register = function(t) {
                        var e = x.HTMLAudioTagPool.get(t.src),
                            i = this.AbstractPlugin_register(t);
                        return i.setTag(e), i
                    }, e.removeSound = function(t) {
                        this.AbstractPlugin_removeSound(t), x.HTMLAudioTagPool.remove(t)
                    }, e.create = function(t, e, i) {
                        var r = this.AbstractPlugin_create(t, e, i);
                        return r.playbackResource = null, r
                    }, e.toString = function() {
                        return "[HTMLAudioPlugin]"
                    }, e.setVolume = e.getVolume = e.setMute = null, x.HTMLAudioPlugin = x.promote(t, "AbstractPlugin")
                }(), x = x || {},
                function() {
                    function t(t) {
                        this.EventDispatcher_constructor(), this.ignoreGlobalPause = !1, this.loop = 0, this.useTicks = !1, this.reversed = !1, this.bounce = !1, this.timeScale = 1, this.duration = 0, this.position = 0, this.rawPosition = -1, this._paused = !0, this._next = null, this._prev = null, this._parent = null, this._labels = null, this._labelList = null, t && (this.useTicks = !!t.useTicks, this.ignoreGlobalPause = !!t.ignoreGlobalPause, this.loop = !0 === t.loop ? -1 : t.loop || 0, this.reversed = !!t.reversed, this.bounce = !!t.bounce, this.timeScale = t.timeScale || 1, t.onChange && this.addEventListener("change", t.onChange), t.onComplete && this.addEventListener("complete", t.onComplete))
                    }
                    var e = x.extend(t, x.EventDispatcher);
                    e._setPaused = function(t) {
                        return x.Tween._register(this, t), this
                    }, e.setPaused = x.deprecate(e._setPaused, "AbstractTween.setPaused"), e._getPaused = function() {
                        return this._paused
                    }, e.getPaused = x.deprecate(e._getPaused, "AbstactTween.getPaused"), e._getCurrentLabel = function(t) {
                        var e = this.getLabels();
                        null == t && (t = this.position);
                        for (var i = 0, r = e.length; r > i && !(t < e[i].position); i++);
                        return 0 === i ? null : e[i - 1].label
                    }, e.getCurrentLabel = x.deprecate(e._getCurrentLabel, "AbstractTween.getCurrentLabel");
                    try {
                        Object.defineProperties(e, {
                            paused: {
                                set: e._setPaused,
                                get: e._getPaused
                            },
                            currentLabel: {
                                get: e._getCurrentLabel
                            }
                        })
                    } catch (t) {}
                    e.advance = function(t, e) {
                        this.setPosition(this.rawPosition + t * this.timeScale, e)
                    }, e.setPosition = function(t, e, i, r) {
                        var n = this.duration,
                            a = this.loop,
                            o = this.rawPosition,
                            h = 0,
                            u = 0,
                            l = !1;
                        if (0 > t && (t = 0), 0 === n) {
                            if (l = !0, -1 !== o) return l
                        } else {
                            if (h = t / n | 0, u = t - h * n, (l = -1 !== a && t >= a * n + n) && (t = (u = n) * (h = a) + n), t === o) return l;
                            !this.reversed != !(this.bounce && h % 2) && (u = n - u)
                        }
                        this.position = u, this.rawPosition = t, this._updatePosition(i, l), l && (this.paused = !0), r && r(this), e || this._runActions(o, t, i, !i && -1 === o), this.dispatchEvent("change"), l && this.dispatchEvent("complete")
                    }, e.calculatePosition = function(t) {
                        var e = this.duration,
                            i = this.loop,
                            r = 0,
                            n = 0;
                        return 0 === e ? 0 : (-1 !== i && t >= i * e + e ? (n = e, r = i) : 0 > t ? n = 0 : (r = t / e | 0, n = t - r * e), !this.reversed != !(this.bounce && r % 2) ? e - n : n)
                    }, e.getLabels = function() {
                        var t = this._labelList;
                        if (!t) {
                            t = this._labelList = [];
                            var e = this._labels;
                            for (var i in e) t.push({
                                label: i,
                                position: e[i]
                            });
                            t.sort(function(t, e) {
                                return t.position - e.position
                            })
                        }
                        return t
                    }, e.setLabels = function(t) {
                        this._labels = t, this._labelList = null
                    }, e.addLabel = function(t, e) {
                        this._labels || (this._labels = {}), this._labels[t] = e;
                        var i = this._labelList;
                        if (i) {
                            for (var r = 0, n = i.length; n > r && !(e < i[r].position); r++);
                            i.splice(r, 0, {
                                label: t,
                                position: e
                            })
                        }
                    }, e.gotoAndPlay = function(t) {
                        this.paused = !1, this._goto(t)
                    }, e.gotoAndStop = function(t) {
                        this.paused = !0, this._goto(t)
                    }, e.resolve = function(t) {
                        var e = Number(t);
                        return isNaN(e) && (e = this._labels && this._labels[t]), e
                    }, e.toString = function() {
                        return "[AbstractTween]"
                    }, e.clone = function() {
                        throw "AbstractTween can not be cloned."
                    }, e._init = function(t) {
                        t && t.paused || (this.paused = !1), t && null != t.position && this.setPosition(t.position)
                    }, e._updatePosition = function(t, e) {}, e._goto = function(t) {
                        var e = this.resolve(t);
                        null != e && this.setPosition(e, !1, !0)
                    }, e._runActions = function(t, e, i, r) {
                        if (this._actionHead || this.tweens) {
                            var n, a, o, h, u = this.duration,
                                l = this.reversed,
                                c = this.bounce,
                                d = this.loop;
                            if (0 === u ? (n = a = o = h = 0, l = c = !1) : (n = t / u | 0, a = e / u | 0, o = t - n * u, h = e - a * u), -1 !== d && (a > d && (h = u, a = d), n > d && (o = u, n = d)), i) return this._runActionsRange(h, h, i, r);
                            if (n !== a || o !== h || i || r) {
                                -1 === n && (n = o = 0);
                                var _ = e >= t,
                                    f = n;
                                do {
                                    var p = !l != !(c && f % 2),
                                        g = f === n ? o : _ ? 0 : u,
                                        m = f === a ? h : _ ? u : 0;
                                    if (p && (g = u - g, m = u - m), c && f !== n && g === m);
                                    else if (this._runActionsRange(g, m, i, r || f !== n && !c)) return !0;
                                    r = !1
                                } while (_ && ++f <= a || !_ && --f >= a)
                            }
                        }
                    }, e._runActionsRange = function(t, e, i, r) {}, x.AbstractTween = x.promote(t, "EventDispatcher")
                }(), x = x || {},
                function() {
                    function t(i, r) {
                        this.AbstractTween_constructor(r), this.pluginData = null, this.target = i, this.passive = !1, this._stepHead = new e(null, 0, 0, {}, null, !0), this._stepTail = this._stepHead, this._stepPosition = 0, this._actionHead = null, this._actionTail = null, this._plugins = null, this._pluginIds = null, this._injected = null, r && (this.pluginData = r.pluginData, r.override && t.removeTweens(i)), this.pluginData || (this.pluginData = {}), this._init(r)
                    }

                    function e(t, e, i, r, n, a) {
                        this.next = null, this.prev = t, this.t = e, this.d = i, this.props = r, this.ease = n, this.passive = a, this.index = t ? t.index + 1 : 0
                    }

                    function i(t, e, i, r, n) {
                        this.next = null, this.prev = t, this.t = e, this.d = 0, this.scope = i, this.funct = r, this.params = n
                    }
                    var r = x.extend(t, x.AbstractTween);
                    t.IGNORE = {}, t._tweens = [], t._plugins = null, t._tweenHead = null, t._tweenTail = null, t.get = function(e, i) {
                        return new t(e, i)
                    }, t.tick = function(e, i) {
                        for (var r = t._tweenHead; r;) {
                            var n = r._next;
                            i && !r.ignoreGlobalPause || r._paused || r.advance(r.useTicks ? 1 : e), r = n
                        }
                    }, t.handleEvent = function(t) {
                        "tick" === t.type && this.tick(t.delta, t.paused)
                    }, t.removeTweens = function(e) {
                        if (e.tweenjs_count) {
                            for (var i = t._tweenHead; i;) {
                                var r = i._next;
                                i.target === e && t._register(i, !0), i = r
                            }
                            e.tweenjs_count = 0
                        }
                    }, t.removeAllTweens = function() {
                        for (var e = t._tweenHead; e;) {
                            var i = e._next;
                            e._paused = !0, e.target && (e.target.tweenjs_count = 0), e._next = e._prev = null, e = i
                        }
                        t._tweenHead = t._tweenTail = null
                    }, t.hasActiveTweens = function(e) {
                        return e ? !!e.tweenjs_count : !!t._tweenHead
                    }, t._installPlugin = function(e) {
                        for (var i = e.priority = e.priority || 0, r = t._plugins = t._plugins || [], n = 0, a = r.length; a > n && !(i < r[n].priority); n++);
                        r.splice(n, 0, e)
                    }, t._register = function(e, i) {
                        var r = e.target;
                        if (!i && e._paused) {
                            r && (r.tweenjs_count = r.tweenjs_count ? r.tweenjs_count + 1 : 1);
                            var n = t._tweenTail;
                            n ? (t._tweenTail = n._next = e, e._prev = n) : t._tweenHead = t._tweenTail = e, !t._inited && x.Ticker && (x.Ticker.addEventListener("tick", t), t._inited = !0)
                        } else if (i && !e._paused) {
                            r && r.tweenjs_count--;
                            var a = e._next,
                                o = e._prev;
                            a ? a._prev = o : t._tweenTail = o, o ? o._next = a : t._tweenHead = a, e._next = e._prev = null
                        }
                        e._paused = i
                    }, r.wait = function(t, e) {
                        return t > 0 && this._addStep(+t, this._stepTail.props, null, e), this
                    }, r.to = function(t, e, i) {
                        (null == e || 0 > e) && (e = 0);
                        var r = this._addStep(+e, null, i);
                        return this._appendProps(t, r), this
                    }, r.label = function(t) {
                        return this.addLabel(t, this.duration), this
                    }, r.call = function(t, e, i) {
                        return this._addAction(i || this.target, t, e || [this])
                    }, r.set = function(t, e) {
                        return this._addAction(e || this.target, this._set, [t])
                    }, r.play = function(t) {
                        return this._addAction(t || this, this._set, [{
                            paused: !1
                        }])
                    }, r.pause = function(t) {
                        return this._addAction(t || this, this._set, [{
                            paused: !0
                        }])
                    }, r.w = r.wait, r.t = r.to, r.c = r.call, r.s = r.set, r.toString = function() {
                        return "[Tween]"
                    }, r.clone = function() {
                        throw "Tween can not be cloned."
                    }, r._addPlugin = function(t) {
                        var e = this._pluginIds || (this._pluginIds = {}),
                            i = t.ID;
                        if (i && !e[i]) {
                            e[i] = !0;
                            for (var r = this._plugins || (this._plugins = []), n = t.priority || 0, a = 0, o = r.length; o > a; a++)
                                if (n < r[a].priority) return void r.splice(a, 0, t);
                            r.push(t)
                        }
                    }, r._updatePosition = function(t, e) {
                        var i = this._stepHead.next,
                            r = this.position,
                            n = this.duration;
                        if (this.target && i) {
                            for (var a = i.next; a && a.t <= r;) a = (i = i.next).next;
                            var o = e ? 0 === n ? 1 : r / n : (r - i.t) / i.d;
                            this._updateTargetProps(i, o, e)
                        }
                        this._stepPosition = i ? r - i.t : 0
                    }, r._updateTargetProps = function(e, i, r) {
                        if (!(this.passive = !!e.passive)) {
                            var n, a, o, h, u = e.prev.props,
                                l = e.props;
                            (h = e.ease) && (i = h(i, 0, 1, 1));
                            var c = this._plugins;
                            t: for (var d in u) {
                                if (n = (a = u[d]) !== (o = l[d]) && "number" == typeof a ? a + (o - a) * i : i >= 1 ? o : a, c)
                                    for (var _ = 0, f = c.length; f > _; _++) {
                                        var p = c[_].change(this, e, d, n, i, r);
                                        if (p === t.IGNORE) continue t;
                                        void 0 !== p && (n = p)
                                    }
                                this.target[d] = n
                            }
                        }
                    }, r._runActionsRange = function(t, e, i, r) {
                        var n = t > e,
                            a = n ? this._actionTail : this._actionHead,
                            o = e,
                            h = t;
                        n && (o = t, h = e);
                        for (var u = this.position; a;) {
                            var l = a.t;
                            if ((l === e || l > h && o > l || r && l === t) && (a.funct.apply(a.scope, a.params), u !== this.position)) return !0;
                            a = n ? a.prev : a.next
                        }
                    }, r._appendProps = function(e, i, r) {
                        var n, a, o, h, u, l = this._stepHead.props,
                            c = this.target,
                            d = t._plugins,
                            _ = i.prev,
                            f = _.props,
                            p = i.props || (i.props = this._cloneProps(f)),
                            g = {};
                        for (n in e)
                            if (e.hasOwnProperty(n) && (g[n] = p[n] = e[n], void 0 === l[n])) {
                                if (h = void 0, d) {
                                    for (a = d.length - 1; a >= 0; a--)
                                        if (void 0 !== (o = d[a].init(this, n, h)) && (h = o), h === t.IGNORE) {
                                            delete p[n], delete g[n];
                                            break
                                        }
                                }
                                h !== t.IGNORE && (void 0 === h && (h = c[n]), f[n] = void 0 === h ? null : h)
                            } for (n in g) {
                            o = e[n];
                            for (var m, v = _;
                                (m = v) && (v = m.prev);)
                                if (v.props !== m.props) {
                                    if (void 0 !== v.props[n]) break;
                                    v.props[n] = f[n]
                                }
                        }
                        if (!1 !== r && (d = this._plugins))
                            for (a = d.length - 1; a >= 0; a--) d[a].step(this, i, g);
                        (u = this._injected) && (this._injected = null, this._appendProps(u, i, !1))
                    }, r._injectProp = function(t, e) {
                        (this._injected || (this._injected = {}))[t] = e
                    }, r._addStep = function(t, i, r, n) {
                        var a = new e(this._stepTail, this.duration, t, i, r, n || !1);
                        return this.duration += t, this._stepTail = this._stepTail.next = a
                    }, r._addAction = function(t, e, r) {
                        var n = new i(this._actionTail, this.duration, t, e, r);
                        return this._actionTail ? this._actionTail.next = n : this._actionHead = n, this._actionTail = n, this
                    }, r._set = function(t) {
                        for (var e in t) this[e] = t[e]
                    }, r._cloneProps = function(t) {
                        var e = {};
                        for (var i in t) e[i] = t[i];
                        return e
                    }, x.Tween = x.promote(t, "AbstractTween")
                }(), x = x || {},
                function() {
                    function t(t) {
                        var e, i;
                        t instanceof Array || null == t && arguments.length > 1 ? (e = t, i = arguments[1], t = arguments[2]) : t && (e = t.tweens, i = t.labels), this.AbstractTween_constructor(t), this.tweens = [], e && this.addTween.apply(this, e), this.setLabels(i), this._init(t)
                    }
                    var e = x.extend(t, x.AbstractTween);
                    e.addTween = function(t) {
                        t._parent && t._parent.removeTween(t);
                        var e = arguments.length;
                        if (e > 1) {
                            for (var i = 0; e > i; i++) this.addTween(arguments[i]);
                            return arguments[e - 1]
                        }
                        if (0 === e) return null;
                        this.tweens.push(t), t._parent = this, t.paused = !0;
                        var r = t.duration;
                        return t.loop > 0 && (r *= t.loop + 1), r > this.duration && (this.duration = r), this.rawPosition >= 0 && t.setPosition(this.rawPosition), t
                    }, e.removeTween = function(t) {
                        var e = arguments.length;
                        if (e > 1) {
                            for (var i = !0, r = 0; e > r; r++) i = i && this.removeTween(arguments[r]);
                            return i
                        }
                        if (0 === e) return !0;
                        for (var n = this.tweens, r = n.length; r--;)
                            if (n[r] === t) return n.splice(r, 1), t._parent = null, t.duration >= this.duration && this.updateDuration(), !0;
                        return !1
                    }, e.updateDuration = function() {
                        this.duration = 0;
                        for (var t = 0, e = this.tweens.length; e > t; t++) {
                            var i = this.tweens[t],
                                r = i.duration;
                            i.loop > 0 && (r *= i.loop + 1), r > this.duration && (this.duration = r)
                        }
                    }, e.toString = function() {
                        return "[Timeline]"
                    }, e.clone = function() {
                        throw "Timeline can not be cloned."
                    }, e._updatePosition = function(t, e) {
                        for (var i = this.position, r = 0, n = this.tweens.length; n > r; r++) this.tweens[r].setPosition(i, !0, t)
                    }, e._runActionsRange = function(t, e, i, r) {
                        for (var n = this.position, a = 0, o = this.tweens.length; o > a; a++)
                            if (this.tweens[a]._runActions(t, e, i, r), n !== this.position) return !0
                    }, x.Timeline = x.promote(t, "AbstractTween")
                }(), x = x || {},
                function() {
                    function t() {
                        throw "Ease cannot be instantiated."
                    }
                    t.linear = function(t) {
                        return t
                    }, t.none = t.linear, t.get = function(t) {
                        return -1 > t ? t = -1 : t > 1 && (t = 1),
                            function(e) {
                                return 0 == t ? e : 0 > t ? e * (-(e * t) + 1 + t) : e * ((2 - e) * t + (1 - t))
                            }
                    }, t.getPowIn = function(t) {
                        return function(e) {
                            return Math.pow(e, t)
                        }
                    }, t.getPowOut = function(t) {
                        return function(e) {
                            return 1 - Math.pow(1 - e, t)
                        }
                    }, t.getPowInOut = function(t) {
                        return function(e) {
                            return (e *= 2) < 1 ? .5 * Math.pow(e, t) : 1 - .5 * Math.abs(Math.pow(2 - e, t))
                        }
                    }, t.quadIn = t.getPowIn(2), t.quadOut = t.getPowOut(2), t.quadInOut = t.getPowInOut(2), t.cubicIn = t.getPowIn(3), t.cubicOut = t.getPowOut(3), t.cubicInOut = t.getPowInOut(3), t.quartIn = t.getPowIn(4), t.quartOut = t.getPowOut(4), t.quartInOut = t.getPowInOut(4), t.quintIn = t.getPowIn(5), t.quintOut = t.getPowOut(5), t.quintInOut = t.getPowInOut(5), t.sineIn = function(t) {
                        return 1 - Math.cos(t * Math.PI / 2)
                    }, t.sineOut = function(t) {
                        return Math.sin(t * Math.PI / 2)
                    }, t.sineInOut = function(t) {
                        return -.5 * (Math.cos(Math.PI * t) - 1)
                    }, t.getBackIn = function(t) {
                        return function(e) {
                            return e * e * ((t + 1) * e - t)
                        }
                    }, t.backIn = t.getBackIn(1.7), t.getBackOut = function(t) {
                        return function(e) {
                            return --e * e * ((t + 1) * e + t) + 1
                        }
                    }, t.backOut = t.getBackOut(1.7), t.getBackInOut = function(t) {
                        return t *= 1.525,
                            function(e) {
                                return (e *= 2) < 1 ? e * e * ((t + 1) * e - t) * .5 : .5 * ((e -= 2) * e * ((t + 1) * e + t) + 2)
                            }
                    }, t.backInOut = t.getBackInOut(1.7), t.circIn = function(t) {
                        return -(Math.sqrt(1 - t * t) - 1)
                    }, t.circOut = function(t) {
                        return Math.sqrt(1 - --t * t)
                    }, t.circInOut = function(t) {
                        return (t *= 2) < 1 ? -.5 * (Math.sqrt(1 - t * t) - 1) : .5 * (Math.sqrt(1 - (t -= 2) * t) + 1)
                    }, t.bounceIn = function(e) {
                        return 1 - t.bounceOut(1 - e)
                    }, t.bounceOut = function(t) {
                        return 1 / 2.75 > t ? 7.5625 * t * t : 2 / 2.75 > t ? 7.5625 * (t -= 1.5 / 2.75) * t + .75 : 2.5 / 2.75 > t ? 7.5625 * (t -= 2.25 / 2.75) * t + .9375 : 7.5625 * (t -= 2.625 / 2.75) * t + .984375
                    }, t.bounceInOut = function(e) {
                        return .5 > e ? .5 * t.bounceIn(2 * e) : .5 * t.bounceOut(2 * e - 1) + .5
                    }, t.getElasticIn = function(t, e) {
                        var i = 2 * Math.PI;
                        return function(r) {
                            if (0 == r || 1 == r) return r;
                            var n = e / i * Math.asin(1 / t);
                            return -(t * Math.pow(2, 10 * (r -= 1)) * Math.sin((r - n) * i / e))
                        }
                    }, t.elasticIn = t.getElasticIn(1, .3), t.getElasticOut = function(t, e) {
                        var i = 2 * Math.PI;
                        return function(r) {
                            if (0 == r || 1 == r) return r;
                            var n = e / i * Math.asin(1 / t);
                            return t * Math.pow(2, -10 * r) * Math.sin((r - n) * i / e) + 1
                        }
                    }, t.elasticOut = t.getElasticOut(1, .3), t.getElasticInOut = function(t, e) {
                        var i = 2 * Math.PI;
                        return function(r) {
                            var n = e / i * Math.asin(1 / t);
                            return (r *= 2) < 1 ? -.5 * (t * Math.pow(2, 10 * (r -= 1)) * Math.sin((r - n) * i / e)) : t * Math.pow(2, -10 * (r -= 1)) * Math.sin((r - n) * i / e) * .5 + 1
                        }
                    }, t.elasticInOut = t.getElasticInOut(1, .3 * 1.5), x.Ease = t
                }(), x = x || {},
                function() {
                    function t() {
                        throw "MotionGuidePlugin cannot be instantiated."
                    }
                    t.priority = 0, t.ID = "MotionGuide", t.install = function() {
                        return x.Tween._installPlugin(t), x.Tween.IGNORE
                    }, t.init = function(e, i, r) {
                        "guide" == i && e._addPlugin(t)
                    }, t.step = function(e, i, r) {
                        for (var n in r)
                            if ("guide" === n) {
                                var a = i.props.guide,
                                    o = t._solveGuideData(r.guide, a);
                                a.valid = !o;
                                var h = a.endData;
                                if (e._injectProp("x", h.x), e._injectProp("y", h.y), o || !a.orient) break;
                                if (a.startOffsetRot = (void 0 === i.prev.props.rotation ? e.target.rotation || 0 : i.prev.props.rotation) - a.startData.rotation, "fixed" == a.orient) a.endAbsRot = h.rotation + a.startOffsetRot, a.deltaRotation = 0;
                                else {
                                    var u = void 0 === r.rotation ? e.target.rotation || 0 : r.rotation,
                                        l = u - a.endData.rotation - a.startOffsetRot,
                                        c = l % 360;
                                    switch (a.endAbsRot = u, a.orient) {
                                        case "auto":
                                            a.deltaRotation = l;
                                            break;
                                        case "cw":
                                            a.deltaRotation = (c + 360) % 360 + 360 * Math.abs(l / 360 | 0);
                                            break;
                                        case "ccw":
                                            a.deltaRotation = (c - 360) % 360 + -360 * Math.abs(l / 360 | 0)
                                    }
                                }
                                e._injectProp("rotation", a.endAbsRot)
                            }
                    }, t.change = function(e, i, r, n, a, o) {
                        var h = i.props.guide;
                        if (h && i.props !== i.prev.props && h !== i.prev.props.guide) return "guide" === r && !h.valid || "x" == r || "y" == r || "rotation" === r && h.orient ? x.Tween.IGNORE : void t._ratioToPositionData(a, h, e.target)
                    }, t.debug = function(e, i, r) {
                        e = e.guide || e;
                        var n = t._findPathProblems(e);
                        if (n && console.error("MotionGuidePlugin Error found: \n" + n), !i) return n;
                        var a, o = e.path,
                            h = o.length;
                        for (i.save(), i.lineCap = "round", i.lineJoin = "miter", i.beginPath(), i.moveTo(o[0], o[1]), a = 2; h > a; a += 4) i.quadraticCurveTo(o[a], o[a + 1], o[a + 2], o[a + 3]);
                        i.strokeStyle = "black", i.lineWidth = 4.5, i.stroke(), i.strokeStyle = "white", i.lineWidth = 3, i.stroke(), i.closePath();
                        var u = r.length;
                        if (r && u) {
                            var l = {},
                                c = {};
                            t._solveGuideData(e, l);
                            for (var a = 0; u > a; a++) l.orient = "fixed", t._ratioToPositionData(r[a], l, c), i.beginPath(), i.moveTo(c.x, c.y), i.lineTo(c.x + 9 * Math.cos(.0174533 * c.rotation), c.y + 9 * Math.sin(.0174533 * c.rotation)), i.strokeStyle = "black", i.lineWidth = 4.5, i.stroke(), i.strokeStyle = "red", i.lineWidth = 3, i.stroke(), i.closePath()
                        }
                        return i.restore(), n
                    }, t._solveGuideData = function(e, i) {
                        var r = void 0;
                        if (r = t.debug(e)) return r;
                        var n = i.path = e.path;
                        i.orient = e.orient, i.subLines = [], i.totalLength = 0, i.startOffsetRot = 0, i.deltaRotation = 0, i.startData = {
                            ratio: 0
                        }, i.endData = {
                            ratio: 1
                        }, i.animSpan = 1;
                        var a, o, h, u, l, c, d, _, f, p = n.length,
                            g = {};
                        for (a = n[0], o = n[1], d = 2; p > d; d += 4) {
                            h = n[d], u = n[d + 1], l = n[d + 2], c = n[d + 3];
                            var m = {
                                    weightings: [],
                                    estLength: 0,
                                    portion: 0
                                },
                                v = a,
                                b = o;
                            for (_ = 1; 10 >= _; _++) {
                                t._getParamsForCurve(a, o, h, u, l, c, _ / 10, !1, g);
                                var w = g.x - v,
                                    y = g.y - b;
                                f = Math.sqrt(w * w + y * y), m.weightings.push(f), m.estLength += f, v = g.x, b = g.y
                            }
                            for (i.totalLength += m.estLength, _ = 0; 10 > _; _++) f = m.estLength, m.weightings[_] = m.weightings[_] / f;
                            i.subLines.push(m), a = l, o = c
                        }
                        f = i.totalLength;
                        var T = i.subLines.length;
                        for (d = 0; T > d; d++) i.subLines[d].portion = i.subLines[d].estLength / f;
                        var x = isNaN(e.start) ? 0 : e.start,
                            E = isNaN(e.end) ? 1 : e.end;
                        t._ratioToPositionData(x, i, i.startData), t._ratioToPositionData(E, i, i.endData), i.startData.ratio = x, i.endData.ratio = E, i.animSpan = i.endData.ratio - i.startData.ratio
                    }, t._ratioToPositionData = function(e, i, r) {
                        var n, a, o, h, u, l = i.subLines,
                            c = 0,
                            d = e * i.animSpan + i.startData.ratio;
                        for (a = l.length, n = 0; a > n; n++) {
                            if (c + (h = l[n].portion) >= d) {
                                u = n;
                                break
                            }
                            c += h
                        }
                        void 0 === u && (u = a - 1, c -= h);
                        var _ = l[u].weightings,
                            f = h;
                        for (a = _.length, n = 0; a > n && !(c + (h = _[n] * f) >= d); n++) c += h;
                        u = 4 * u + 2, o = n / 10 + (d - c) / h * .1;
                        var p = i.path;
                        return t._getParamsForCurve(p[u - 2], p[u - 1], p[u], p[u + 1], p[u + 2], p[u + 3], o, i.orient, r), i.orient && (e >= .99999 && 1.00001 >= e && void 0 !== i.endAbsRot ? r.rotation = i.endAbsRot : r.rotation += i.startOffsetRot + e * i.deltaRotation), r
                    }, t._getParamsForCurve = function(t, e, i, r, n, a, o, h, u) {
                        var l = 1 - o;
                        u.x = l * l * t + 2 * l * o * i + o * o * n, u.y = l * l * e + 2 * l * o * r + o * o * a, h && (u.rotation = 57.2957795 * Math.atan2((r - e) * l + (a - r) * o, (i - t) * l + (n - i) * o))
                    }, t._findPathProblems = function(t) {
                        var e = t.path,
                            i = e && e.length || 0;
                        if (6 > i || (i - 2) % 4) return "	Cannot parse 'path' array due to invalid number of entries in path. There should be an odd number of points, at least 3 points, and 2 entries per point (x & y). See 'CanvasRenderingContext2D.quadraticCurveTo' for details as 'path' models a quadratic bezier.\n\n" + ("Only [ " + i + " ] values found. Expected: ") + Math.max(4 * Math.ceil((i - 2) / 4) + 2, 6);
                        for (var r = 0; i > r; r++)
                            if (isNaN(e[r])) return "All data in path array must be numeric";
                        var n = t.start;
                        if (isNaN(n) && void 0 !== n) return "'start' out of bounds. Expected 0 to 1, got: " + n;
                        var a = t.end;
                        if (isNaN(a) && void 0 !== a) return "'end' out of bounds. Expected 0 to 1, got: " + a;
                        var o = t.orient;
                        return o && "fixed" != o && "auto" != o && "cw" != o && "ccw" != o ? 'Invalid orientation value. Expected ["fixed", "auto", "cw", "ccw", undefined], got: ' + o : void 0
                    }, x.MotionGuidePlugin = t
                }(), (T = (x = x || {}).TweenJS = x.TweenJS || {}).version = "1.0.0", T.buildDate = "Thu, 12 Oct 2017 16:34:05 GMT";
            let E = x
        },
        306: function(t) {
            ! function(e) {
                "use strict";
                var i = function() {
                        var t;
                        return {
                            escape: function(t) {
                                return t.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1")
                            },
                            parseExtension: e,
                            mimeType: function(t) {
                                var i, r, n = e(t).toLowerCase();
                                return ({
                                    woff: i = "application/font-woff",
                                    woff2: i,
                                    ttf: "application/font-truetype",
                                    eot: "application/vnd.ms-fontobject",
                                    png: "image/png",
                                    jpg: r = "image/jpeg",
                                    jpeg: r,
                                    gif: "image/gif",
                                    tiff: "image/tiff",
                                    svg: "image/svg+xml"
                                })[n] || ""
                            },
                            dataAsUrl: function(t, e) {
                                return "data:" + e + ";base64," + t
                            },
                            isDataUrl: function(t) {
                                return -1 !== t.search(/^(data:)/)
                            },
                            canvasToBlob: function(t) {
                                return t.toBlob ? new Promise(function(e) {
                                    t.toBlob(e)
                                }) : new Promise(function(e) {
                                    for (var i = window.atob(t.toDataURL().split(",")[1]), r = i.length, n = new Uint8Array(r), a = 0; a < r; a++) n[a] = i.charCodeAt(a);
                                    e(new Blob([n], {
                                        type: "image/png"
                                    }))
                                })
                            },
                            resolveUrl: function(t, e) {
                                var i = document.implementation.createHTMLDocument(),
                                    r = i.createElement("base");
                                i.head.appendChild(r);
                                var n = i.createElement("a");
                                return i.body.appendChild(n), r.href = e, n.href = t, n.href
                            },
                            getAndEncode: function(t) {
                                return h.impl.options.cacheBust && (t += (/\?/.test(t) ? "&" : "?") + new Date().getTime()), new Promise(function(e) {
                                    var i, r = new XMLHttpRequest;
                                    if (r.onreadystatechange = function() {
                                            if (4 === r.readyState) {
                                                if (200 !== r.status) return void(i ? e(i) : a("cannot fetch resource: " + t + ", status: " + r.status));
                                                var n = new FileReader;
                                                n.onloadend = function() {
                                                    e(n.result.split(/,/)[1])
                                                }, n.readAsDataURL(r.response)
                                            }
                                        }, r.ontimeout = function() {
                                            i ? e(i) : a("timeout of 30000ms occured while fetching resource: " + t)
                                        }, r.responseType = "blob", r.timeout = 3e4, r.open("GET", t, !0), r.send(), h.impl.options.imagePlaceholder) {
                                        var n = h.impl.options.imagePlaceholder.split(/,/);
                                        n && n[1] && (i = n[1])
                                    }

                                    function a(t) {
                                        console.error(t), e("")
                                    }
                                })
                            },
                            uid: (t = 0, function() {
                                return "u" + ("0000" + (1679616 * Math.random() | 0).toString(36)).slice(-4) + t++
                            }),
                            delay: function(t) {
                                return function(e) {
                                    return new Promise(function(i) {
                                        setTimeout(function() {
                                            i(e)
                                        }, t)
                                    })
                                }
                            },
                            asArray: function(t) {
                                for (var e = [], i = t.length, r = 0; r < i; r++) e.push(t[r]);
                                return e
                            },
                            escapeXhtml: function(t) {
                                return t.replace(/#/g, "%23").replace(/\n/g, "%0A")
                            },
                            makeImage: function(t) {
                                return new Promise(function(e, i) {
                                    var r = new Image;
                                    r.onload = function() {
                                        e(r)
                                    }, r.onerror = i, r.src = t
                                })
                            },
                            width: function(t) {
                                var e = i(t, "border-left-width"),
                                    r = i(t, "border-right-width");
                                return t.scrollWidth + e + r
                            },
                            height: function(t) {
                                var e = i(t, "border-top-width"),
                                    r = i(t, "border-bottom-width");
                                return t.scrollHeight + e + r
                            }
                        };

                        function e(t) {
                            var e = /\.([^\.\/]*?)$/g.exec(t);
                            return e ? e[1] : ""
                        }

                        function i(t, e) {
                            return parseFloat(window.getComputedStyle(t).getPropertyValue(e).replace("px", ""))
                        }
                    }(),
                    r = function() {
                        var t = /url\(['"]?([^'"]+?)['"]?\)/g;
                        return {
                            inlineAll: function(t, i, a) {
                                return e(t) ? Promise.resolve(t).then(r).then(function(e) {
                                    var r = Promise.resolve(t);
                                    return e.forEach(function(t) {
                                        r = r.then(function(e) {
                                            return n(e, t, i, a)
                                        })
                                    }), r
                                }) : Promise.resolve(t)
                            },
                            shouldProcess: e,
                            impl: {
                                readUrls: r,
                                inline: n
                            }
                        };

                        function e(e) {
                            return -1 !== e.search(t)
                        }

                        function r(e) {
                            for (var r, n = []; null !== (r = t.exec(e));) n.push(r[1]);
                            return n.filter(function(t) {
                                return !i.isDataUrl(t)
                            })
                        }

                        function n(t, e, r, n) {
                            return Promise.resolve(e).then(function(t) {
                                return r ? i.resolveUrl(t, r) : t
                            }).then(n || i.getAndEncode).then(function(t) {
                                return i.dataAsUrl(t, i.mimeType(e))
                            }).then(function(r) {
                                var n;
                                return t.replace((n = e, RegExp("(url\\(['\"]?)(" + i.escape(n) + ")(['\"]?\\))", "g")), "$1" + r + "$3")
                            })
                        }
                    }(),
                    n = function() {
                        return {
                            resolveAll: function() {
                                return t(document).then(function(t) {
                                    return Promise.all(t.map(function(t) {
                                        return t.resolve()
                                    }))
                                }).then(function(t) {
                                    return t.join("\n")
                                })
                            },
                            impl: {
                                readAll: t
                            }
                        };

                        function t() {
                            return Promise.resolve(i.asArray(document.styleSheets)).then(function(t) {
                                var e = [];
                                return t.forEach(function(t) {
                                    try {
                                        i.asArray(t.cssRules || []).forEach(e.push.bind(e))
                                    } catch (e) {
                                        console.log("Error while reading CSS rules from " + t.href, e.toString())
                                    }
                                }), e
                            }).then(function(t) {
                                return t.filter(function(t) {
                                    return t.type === CSSRule.FONT_FACE_RULE
                                }).filter(function(t) {
                                    return r.shouldProcess(t.style.getPropertyValue("src"))
                                })
                            }).then(function(e) {
                                return e.map(t)
                            });

                            function t(t) {
                                return {
                                    resolve: function() {
                                        var e = (t.parentStyleSheet || {}).href;
                                        return r.inlineAll(t.cssText, e)
                                    },
                                    src: function() {
                                        return t.style.getPropertyValue("src")
                                    }
                                }
                            }
                        }
                    }(),
                    a = function() {
                        return {
                            inlineAll: function e(n) {
                                var a, o;
                                return n instanceof Element ? ((o = (a = n).style.getPropertyValue("background")) ? r.inlineAll(o).then(function(t) {
                                    a.style.setProperty("background", t, a.style.getPropertyPriority("background"))
                                }).then(function() {
                                    return a
                                }) : Promise.resolve(a)).then(function() {
                                    return n instanceof HTMLImageElement ? t(n).inline() : Promise.all(i.asArray(n.childNodes).map(function(t) {
                                        return e(t)
                                    }))
                                }) : Promise.resolve(n)
                            },
                            impl: {
                                newImage: t
                            }
                        };

                        function t(t) {
                            return {
                                inline: function(e) {
                                    return i.isDataUrl(t.src) ? Promise.resolve() : Promise.resolve(t.src).then(e || i.getAndEncode).then(function(e) {
                                        return i.dataAsUrl(e, i.mimeType(t.src))
                                    }).then(function(e) {
                                        return new Promise(function(i, r) {
                                            t.onload = i, t.onerror = r, t.src = e
                                        })
                                    })
                                }
                            }
                        }
                    }(),
                    o = {
                        imagePlaceholder: void 0,
                        cacheBust: !1
                    },
                    h = {
                        toSvg: u,
                        toPng: function(t, e) {
                            return l(t, e || {}).then(function(t) {
                                return t.toDataURL()
                            })
                        },
                        toJpeg: function(t, e) {
                            return l(t, e = e || {}).then(function(t) {
                                return t.toDataURL("image/jpeg", e.quality || 1)
                            })
                        },
                        toBlob: function(t, e) {
                            return l(t, e || {}).then(i.canvasToBlob)
                        },
                        toPixelData: function(t, e) {
                            return l(t, e || {}).then(function(e) {
                                return e.getContext("2d").getImageData(0, 0, i.width(t), i.height(t)).data
                            })
                        },
                        impl: {
                            fontFaces: n,
                            images: a,
                            util: i,
                            inliner: r,
                            options: {}
                        }
                    };

                function u(t, e) {
                    var r;
                    return void 0 === (r = e = e || {}).imagePlaceholder ? h.impl.options.imagePlaceholder = o.imagePlaceholder : h.impl.options.imagePlaceholder = r.imagePlaceholder, void 0 === r.cacheBust ? h.impl.options.cacheBust = o.cacheBust : h.impl.options.cacheBust = r.cacheBust, Promise.resolve(t).then(function(t) {
                        return function t(e, r, n) {
                            return n || !r || r(e) ? Promise.resolve(e).then(function(t) {
                                return t instanceof HTMLCanvasElement ? i.makeImage(t.toDataURL()) : t.cloneNode(!1)
                            }).then(function(n) {
                                var a, o, h, u, l, c, d, _;
                                return a = e, o = n, h = r, 0 === (u = a.childNodes).length ? Promise.resolve(o) : (l = o, c = i.asArray(u), d = h, _ = Promise.resolve(), c.forEach(function(e) {
                                    _ = _.then(function() {
                                        return t(e, d)
                                    }).then(function(t) {
                                        t && l.appendChild(t)
                                    })
                                }), _).then(function() {
                                    return o
                                })
                            }).then(function(t) {
                                var r, n;
                                return r = e, (n = t) instanceof Element ? Promise.resolve().then(function() {
                                    var t, e, a, o;
                                    t = window.getComputedStyle(r), e = n.style, t.cssText ? e.cssText = t.cssText : (a = t, o = e, i.asArray(a).forEach(function(t) {
                                        o.setProperty(t, a.getPropertyValue(t), a.getPropertyPriority(t))
                                    }))
                                }).then(function() {
                                    [":before", ":after"].forEach(function(t) {
                                        ! function(t) {
                                            var e = window.getComputedStyle(r, t),
                                                a = e.getPropertyValue("content");
                                            if ("" !== a && "none" !== a) {
                                                var o, h, u, l, c, d, _, f = i.uid();
                                                n.className = n.className + " " + f;
                                                var p = document.createElement("style");
                                                p.appendChild((o = f, h = t, _ = (u = e).cssText ? (c = (l = u).getPropertyValue("content"), l.cssText + " content: " + c + ";") : (d = u, i.asArray(d).map(function(t) {
                                                    return t + ": " + d.getPropertyValue(t) + (d.getPropertyPriority(t) ? " !important" : "")
                                                }).join("; ") + ";"), document.createTextNode("." + o + ":" + h + "{" + _ + "}"))), n.appendChild(p)
                                            }
                                        }(t)
                                    })
                                }).then(function() {
                                    r instanceof HTMLTextAreaElement && (n.innerHTML = r.value), r instanceof HTMLInputElement && n.setAttribute("value", r.value)
                                }).then(function() {
                                    n instanceof SVGElement && (n.setAttribute("xmlns", "http://www.w3.org/2000/svg"), n instanceof SVGRectElement && ["width", "height"].forEach(function(t) {
                                        var e = n.getAttribute(t);
                                        e && n.style.setProperty(t, e)
                                    }))
                                }).then(function() {
                                    return n
                                }) : n
                            }) : Promise.resolve()
                        }(t, e.filter, !0)
                    }).then(c).then(d).then(function(t) {
                        return e.bgcolor && (t.style.backgroundColor = e.bgcolor), e.width && (t.style.width = e.width + "px"), e.height && (t.style.height = e.height + "px"), e.style && Object.keys(e.style).forEach(function(i) {
                            t.style[i] = e.style[i]
                        }), t
                    }).then(function(r) {
                        var n, a, o;
                        return n = r, a = e.width || i.width(t), o = e.height || i.height(t), Promise.resolve(n).then(function(t) {
                            return t.setAttribute("xmlns", "http://www.w3.org/1999/xhtml"), new XMLSerializer().serializeToString(t)
                        }).then(i.escapeXhtml).then(function(t) {
                            return '<foreignObject x="0" y="0" width="100%" height="100%">' + t + "</foreignObject>"
                        }).then(function(t) {
                            return '<svg xmlns="http://www.w3.org/2000/svg" width="' + a + '" height="' + o + '">' + t + "</svg>"
                        }).then(function(t) {
                            return "data:image/svg+xml;charset=utf-8," + t
                        })
                    })
                }

                function l(t, e) {
                    return u(t, e).then(i.makeImage).then(i.delay(100)).then(function(r) {
                        var n = function(t) {
                            var r = document.createElement("canvas");
                            if (r.width = e.width || i.width(t), r.height = e.height || i.height(t), e.bgcolor) {
                                var n = r.getContext("2d");
                                n.fillStyle = e.bgcolor, n.fillRect(0, 0, r.width, r.height)
                            }
                            return r
                        }(t);
                        return n.getContext("2d").drawImage(r, 0, 0), n
                    })
                }

                function c(t) {
                    return n.resolveAll().then(function(e) {
                        var i = document.createElement("style");
                        return t.appendChild(i), i.appendChild(document.createTextNode(e)), t
                    })
                }

                function d(t) {
                    return a.inlineAll(t).then(function() {
                        return t
                    })
                }
                t.exports = h
            }(0)
        },
        450: function(t, e, i) {
            "use strict";

            function r(t) {
                if (void 0 === t) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
                return t
            }

            function n(t, e) {
                t.prototype = Object.create(e.prototype), t.prototype.constructor = t, t.__proto__ = e
            }
            i.d(e, {
                p8: () => rU
            });
            var a, o, h, u, l, c, d, _, f, p, g, m, v, b, w, y, T, x, E, S, A, P, R, L, C, I, D, M, O, k = {
                    autoSleep: 120,
                    force3D: "auto",
                    nullTargetWarn: 1,
                    units: {
                        lineHeight: ""
                    }
                },
                F = {
                    duration: .5,
                    overwrite: !1,
                    delay: 0
                },
                N = 2 * Math.PI,
                B = N / 4,
                U = 0,
                H = Math.sqrt,
                G = Math.cos,
                X = Math.sin,
                Y = function(t) {
                    return "string" == typeof t
                },
                j = function(t) {
                    return "function" == typeof t
                },
                V = function(t) {
                    return "number" == typeof t
                },
                q = function(t) {
                    return void 0 === t
                },
                W = function(t) {
                    return "object" == typeof t
                },
                z = function(t) {
                    return !1 !== t
                },
                J = function() {
                    return "undefined" != typeof window
                },
                Q = function(t) {
                    return j(t) || Y(t)
                },
                $ = "function" == typeof ArrayBuffer && ArrayBuffer.isView || function() {},
                K = Array.isArray,
                Z = /(?:-?\.?\d|\.)+/gi,
                tt = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
                te = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
                ti = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
                tr = /[+-]=-?[.\d]+/,
                tn = /[^,'"\[\]\s]+/gi,
                ts = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
                ta = {},
                to = {},
                th = function(t) {
                    return (to = tB(t, ta)) && iD
                },
                tu = function(t, e) {
                    return console.warn("Invalid property", t, "set to", e, "Missing plugin? gsap.registerPlugin()")
                },
                tl = function(t, e) {
                    return !e && console.warn(t)
                },
                tc = function(t, e) {
                    return t && (ta[t] = e) && to && (to[t] = e) || ta
                },
                td = function() {
                    return 0
                },
                t_ = {
                    suppressEvents: !0,
                    isStart: !0,
                    kill: !1
                },
                tf = {
                    suppressEvents: !0,
                    kill: !1
                },
                tp = {
                    suppressEvents: !0
                },
                tg = {},
                tm = [],
                tv = {},
                tb = {},
                tw = {},
                ty = 30,
                tT = [],
                tx = "",
                tE = function(t) {
                    var e, i, r = t[0];
                    if (W(r) || j(r) || (t = [t]), !(e = (r._gsap || {}).harness)) {
                        for (i = tT.length; i-- && !tT[i].targetTest(r););
                        e = tT[i]
                    }
                    for (i = t.length; i--;) t[i] && (t[i]._gsap || (t[i]._gsap = new eq(t[i], e))) || t.splice(i, 1);
                    return t
                },
                tS = function(t) {
                    return t._gsap || tE(eh(t))[0]._gsap
                },
                tA = function(t, e, i) {
                    return (i = t[e]) && j(i) ? t[e]() : q(i) && t.getAttribute && t.getAttribute(e) || i
                },
                tP = function(t, e) {
                    return (t = t.split(",")).forEach(e) || t
                },
                tR = function(t) {
                    return Math.round(1e5 * t) / 1e5 || 0
                },
                tL = function(t) {
                    return Math.round(1e7 * t) / 1e7 || 0
                },
                tC = function(t, e) {
                    var i = e.charAt(0),
                        r = parseFloat(e.substr(2));
                    return t = parseFloat(t), "+" === i ? t + r : "-" === i ? t - r : "*" === i ? t * r : t / r
                },
                tI = function(t, e) {
                    for (var i = e.length, r = 0; 0 > t.indexOf(e[r]) && ++r < i;);
                    return r < i
                },
                tD = function() {
                    var t, e, i = tm.length,
                        r = tm.slice(0);
                    for (t = 0, tv = {}, tm.length = 0; t < i; t++)(e = r[t]) && e._lazy && (e.render(e._lazy[0], e._lazy[1], !0)._lazy = 0)
                },
                tM = function(t) {
                    return !!(t._initted || t._startAt || t.add)
                },
                tO = function(t, e, i, r) {
                    tm.length && !S && tD(), t.render(e, i, r || !!(S && e < 0 && tM(t))), tm.length && !S && tD()
                },
                tk = function(t) {
                    var e = parseFloat(t);
                    return (e || 0 === e) && (t + "").match(tn).length < 2 ? e : Y(t) ? t.trim() : t
                },
                tF = function(t) {
                    return t
                },
                tN = function(t, e) {
                    for (var i in e) i in t || (t[i] = e[i]);
                    return t
                },
                tB = function(t, e) {
                    for (var i in e) t[i] = e[i];
                    return t
                },
                tU = function t(e, i) {
                    for (var r in i) "__proto__" !== r && "constructor" !== r && "prototype" !== r && (e[r] = W(i[r]) ? t(e[r] || (e[r] = {}), i[r]) : i[r]);
                    return e
                },
                tH = function(t, e) {
                    var i, r = {};
                    for (i in t) i in e || (r[i] = t[i]);
                    return r
                },
                tG = function(t) {
                    var e, i = t.parent || P,
                        r = t.keyframes ? (e = K(t.keyframes), function(t, i) {
                            for (var r in i) r in t || "duration" === r && e || "ease" === r || (t[r] = i[r])
                        }) : tN;
                    if (z(t.inherit))
                        for (; i;) r(t, i.vars.defaults), i = i.parent || i._dp;
                    return t
                },
                tX = function(t, e) {
                    for (var i = t.length, r = i === e.length; r && i-- && t[i] === e[i];);
                    return i < 0
                },
                tY = function(t, e, i, r, n) {
                    void 0 === i && (i = "_first"), void 0 === r && (r = "_last");
                    var a, o = t[r];
                    if (n)
                        for (a = e[n]; o && o[n] > a;) o = o._prev;
                    return o ? (e._next = o._next, o._next = e) : (e._next = t[i], t[i] = e), e._next ? e._next._prev = e : t[r] = e, e._prev = o, e.parent = e._dp = t, e
                },
                tj = function(t, e, i, r) {
                    void 0 === i && (i = "_first"), void 0 === r && (r = "_last");
                    var n = e._prev,
                        a = e._next;
                    n ? n._next = a : t[i] === e && (t[i] = a), a ? a._prev = n : t[r] === e && (t[r] = n), e._next = e._prev = e.parent = null
                },
                tV = function(t, e) {
                    t.parent && (!e || t.parent.autoRemoveChildren) && t.parent.remove && t.parent.remove(t), t._act = 0
                },
                tq = function(t, e) {
                    if (t && (!e || e._end > t._dur || e._start < 0))
                        for (var i = t; i;) i._dirty = 1, i = i.parent;
                    return t
                },
                tW = function(t) {
                    for (var e = t.parent; e && e.parent;) e._dirty = 1, e.totalDuration(), e = e.parent;
                    return t
                },
                tz = function(t, e, i, r) {
                    return t._startAt && (S ? t._startAt.revert(tf) : t.vars.immediateRender && !t.vars.autoRevert || t._startAt.render(e, !0, r))
                },
                tJ = function(t) {
                    return t._repeat ? tQ(t._tTime, t = t.duration() + t._rDelay) * t : 0
                },
                tQ = function(t, e) {
                    var i = Math.floor(t = tL(t / e));
                    return t && i === t ? i - 1 : i
                },
                t$ = function(t, e) {
                    return (t - e._start) * e._ts + (e._ts >= 0 ? 0 : e._dirty ? e.totalDuration() : e._tDur)
                },
                tK = function(t) {
                    return t._end = tL(t._start + (t._tDur / Math.abs(t._ts || t._rts || 1e-8) || 0))
                },
                tZ = function(t, e) {
                    var i = t._dp;
                    return i && i.smoothChildTiming && t._ts && (t._start = tL(i._time - (t._ts > 0 ? e / t._ts : -(((t._dirty ? t.totalDuration() : t._tDur) - e) / t._ts))), tK(t), i._dirty || tq(i, t)), t
                },
                t0 = function(t, e) {
                    var i;
                    if ((e._time || !e._dur && e._initted || e._start < t._time && (e._dur || !e.add)) && (i = t$(t.rawTime(), e), (!e._dur || en(0, e.totalDuration(), i) - e._tTime > 1e-8) && e.render(i, !0)), tq(t, e)._dp && t._initted && t._time >= t._dur && t._ts) {
                        if (t._dur < t.duration())
                            for (i = t; i._dp;) i.rawTime() >= 0 && i.totalTime(i._tTime), i = i._dp;
                        t._zTime = -1e-8
                    }
                },
                t1 = function(t, e, i, r) {
                    return e.parent && tV(e), e._start = tL((V(i) ? i : i || t !== P ? ee(t, i, e) : t._time) + e._delay), e._end = tL(e._start + (e.totalDuration() / Math.abs(e.timeScale()) || 0)), tY(t, e, "_first", "_last", t._sort ? "_start" : 0), t4(e) || (t._recent = e), r || t0(t, e), t._ts < 0 && tZ(t, t._tTime), t
                },
                t2 = function(t, e) {
                    return (ta.ScrollTrigger || tu("scrollTrigger", e)) && ta.ScrollTrigger.create(e, t)
                },
                t5 = function(t, e, i, r, n) {
                    return (e4(t, e, n), t._initted) ? !i && t._pt && !S && (t._dur && !1 !== t.vars.lazy || !t._dur && t.vars.lazy) && D !== eI.frame ? (tm.push(t), t._lazy = [n, r], 1) : void 0 : 1
                },
                t3 = function t(e) {
                    var i = e.parent;
                    return i && i._ts && i._initted && !i._lock && (0 > i.rawTime() || t(i))
                },
                t4 = function(t) {
                    var e = t.data;
                    return "isFromStart" === e || "isStart" === e
                },
                t6 = function(t, e, i, r) {
                    var n, a, o, h = t.ratio,
                        u = e < 0 || !e && (!t._start && t3(t) && !(!t._initted && t4(t)) || (t._ts < 0 || t._dp._ts < 0) && !t4(t)) ? 0 : 1,
                        l = t._rDelay,
                        c = 0;
                    if (l && t._repeat && (a = tQ(c = en(0, t._tDur, e), l), t._yoyo && 1 & a && (u = 1 - u), a !== tQ(t._tTime, l) && (h = 1 - u, t.vars.repeatRefresh && t._initted && t.invalidate())), u !== h || S || r || 1e-8 === t._zTime || !e && t._zTime) {
                        if (!t._initted && t5(t, e, r, i, c)) return;
                        for (o = t._zTime, t._zTime = e || 1e-8 * !!i, i || (i = e && !o), t.ratio = u, t._from && (u = 1 - u), t._time = 0, t._tTime = c, n = t._pt; n;) n.r(u, n.d), n = n._next;
                        e < 0 && tz(t, e, i, !0), t._onUpdate && !i && eb(t, "onUpdate"), c && t._repeat && !i && t.parent && eb(t, "onRepeat"), (e >= t._tDur || e < 0) && t.ratio === u && (u && tV(t, 1), i || S || (eb(t, u ? "onComplete" : "onReverseComplete", !0), t._prom && t._prom()))
                    } else t._zTime || (t._zTime = e)
                },
                t7 = function(t, e, i) {
                    var r;
                    if (i > e)
                        for (r = t._first; r && r._start <= i;) {
                            if ("isPause" === r.data && r._start > e) return r;
                            r = r._next
                        } else
                            for (r = t._last; r && r._start >= i;) {
                                if ("isPause" === r.data && r._start < e) return r;
                                r = r._prev
                            }
                },
                t9 = function(t, e, i, r) {
                    var n = t._repeat,
                        a = tL(e) || 0,
                        o = t._tTime / t._tDur;
                    return o && !r && (t._time *= a / t._dur), t._dur = a, t._tDur = n ? n < 0 ? 1e10 : tL(a * (n + 1) + t._rDelay * n) : a, o > 0 && !r && tZ(t, t._tTime = t._tDur * o), t.parent && tK(t), i || tq(t.parent, t), t
                },
                t8 = function(t) {
                    return t instanceof ez ? tq(t) : t9(t, t._dur)
                },
                et = {
                    _start: 0,
                    endTime: td,
                    totalDuration: td
                },
                ee = function t(e, i, r) {
                    var n, a, o, h = e.labels,
                        u = e._recent || et,
                        l = e.duration() >= 1e8 ? u.endTime(!1) : e._dur;
                    return Y(i) && (isNaN(i) || i in h) ? (a = i.charAt(0), o = "%" === i.substr(-1), n = i.indexOf("="), "<" === a || ">" === a) ? (n >= 0 && (i = i.replace(/=/, "")), ("<" === a ? u._start : u.endTime(u._repeat >= 0)) + (parseFloat(i.substr(1)) || 0) * (o ? (n < 0 ? u : r).totalDuration() / 100 : 1)) : n < 0 ? (i in h || (h[i] = l), h[i]) : (a = parseFloat(i.charAt(n - 1) + i.substr(n + 1)), o && r && (a = a / 100 * (K(r) ? r[0] : r).totalDuration()), n > 1 ? t(e, i.substr(0, n - 1), r) + a : l + a) : null == i ? l : +i
                },
                ei = function(t, e, i) {
                    var r, n, a = V(e[1]),
                        o = (a ? 2 : 1) + (t < 2 ? 0 : 1),
                        h = e[o];
                    if (a && (h.duration = e[1]), h.parent = i, t) {
                        for (r = h, n = i; n && !("immediateRender" in r);) r = n.vars.defaults || {}, n = z(n.vars.inherit) && n.parent;
                        h.immediateRender = z(r.immediateRender), t < 2 ? h.runBackwards = 1 : h.startAt = e[o - 1]
                    }
                    return new ii(e[0], h, e[o + 1])
                },
                er = function(t, e) {
                    return t || 0 === t ? e(t) : e
                },
                en = function(t, e, i) {
                    return i < t ? t : i > e ? e : i
                },
                es = function(t, e) {
                    return Y(t) && (e = ts.exec(t)) ? e[1] : ""
                },
                ea = [].slice,
                eo = function(t, e) {
                    return t && W(t) && "length" in t && (!e && !t.length || t.length - 1 in t && W(t[0])) && !t.nodeType && t !== R
                },
                eh = function(t, e, i) {
                    var r;
                    return A && !e && A.selector ? A.selector(t) : Y(t) && !i && (L || !eD()) ? ea.call((e || C).querySelectorAll(t), 0) : K(t) ? (void 0 === r && (r = []), t.forEach(function(t) {
                        var e;
                        return Y(t) && !i || eo(t, 1) ? (e = r).push.apply(e, eh(t)) : r.push(t)
                    }) || r) : eo(t) ? ea.call(t, 0) : t ? [t] : []
                },
                eu = function(t) {
                    return t = eh(t)[0] || tl("Invalid scope") || {},
                        function(e) {
                            var i = t.current || t.nativeElement || t;
                            return eh(e, i.querySelectorAll ? i : i === t ? tl("Invalid scope") || C.createElement("div") : t)
                        }
                },
                el = function(t) {
                    return t.sort(function() {
                        return .5 - Math.random()
                    })
                },
                ec = function(t) {
                    if (j(t)) return t;
                    var e = W(t) ? t : {
                            each: t
                        },
                        i = eG(e.ease),
                        r = e.from || 0,
                        n = parseFloat(e.base) || 0,
                        a = {},
                        o = r > 0 && r < 1,
                        h = isNaN(r) || o,
                        u = e.axis,
                        l = r,
                        c = r;
                    return Y(r) ? l = c = ({
                            center: .5,
                            edges: .5,
                            end: 1
                        })[r] || 0 : !o && h && (l = r[0], c = r[1]),
                        function(t, o, d) {
                            var _, f, p, g, m, v, b, w, y, T = (d || e).length,
                                x = a[T];
                            if (!x) {
                                if (!(y = "auto" === e.grid ? 0 : (e.grid || [1, 1e8])[1])) {
                                    for (b = -1e8; b < (b = d[y++].getBoundingClientRect().left) && y < T;);
                                    y < T && y--
                                }
                                for (v = 0, x = a[T] = [], _ = h ? Math.min(y, T) * l - .5 : r % y, f = 1e8 === y ? 0 : h ? T * c / y - .5 : r / y | 0, b = 0, w = 1e8; v < T; v++) p = v % y - _, g = f - (v / y | 0), x[v] = m = u ? Math.abs("y" === u ? g : p) : H(p * p + g * g), m > b && (b = m), m < w && (w = m);
                                "random" === r && el(x), x.max = b - w, x.min = w, x.v = T = (parseFloat(e.amount) || parseFloat(e.each) * (y > T ? T - 1 : u ? "y" === u ? T / y : y : Math.max(y, T / y)) || 0) * ("edges" === r ? -1 : 1), x.b = T < 0 ? n - T : n, x.u = es(e.amount || e.each) || 0, i = i && T < 0 ? eU(i) : i
                            }
                            return T = (x[t] - x.min) / x.max || 0, tL(x.b + (i ? i(T) : T) * x.v) + x.u
                        }
                },
                ed = function(t) {
                    var e = Math.pow(10, ((t + "").split(".")[1] || "").length);
                    return function(i) {
                        var r = tL(Math.round(parseFloat(i) / t) * t * e);
                        return (r - r % 1) / e + (V(i) ? 0 : es(i))
                    }
                },
                e_ = function(t, e) {
                    var i, r, n = K(t);
                    return !n && W(t) && (i = n = t.radius || 1e8, t.values ? (r = !V((t = eh(t.values))[0])) && (i *= i) : t = ed(t.increment)), er(e, n ? j(t) ? function(e) {
                        return Math.abs((r = t(e)) - e) <= i ? r : e
                    } : function(e) {
                        for (var n, a, o = parseFloat(r ? e.x : e), h = parseFloat(r ? e.y : 0), u = 1e8, l = 0, c = t.length; c--;)(n = r ? (n = t[c].x - o) * n + (a = t[c].y - h) * a : Math.abs(t[c] - o)) < u && (u = n, l = c);
                        return l = !i || u <= i ? t[l] : e, r || l === e || V(e) ? l : l + es(e)
                    } : ed(t))
                },
                ef = function(t, e, i, r) {
                    return er(K(t) ? !e : !0 === i ? (i = 0, !1) : !r, function() {
                        return K(t) ? t[~~(Math.random() * t.length)] : (r = (i = i || 1e-5) < 1 ? Math.pow(10, (i + "").length - 2) : 1) && Math.floor(Math.round((t - i / 2 + Math.random() * (e - t + .99 * i)) / i) * i * r) / r
                    })
                },
                ep = function(t, e, i) {
                    return er(i, function(i) {
                        return t[~~e(i)]
                    })
                },
                eg = function(t) {
                    for (var e, i, r, n, a = 0, o = ""; ~(e = t.indexOf("random(", a));) r = t.indexOf(")", e), n = "[" === t.charAt(e + 7), i = t.substr(e + 7, r - e - 7).match(n ? tn : Z), o += t.substr(a, e - a) + ef(n ? i : +i[0], n ? 0 : +i[1], +i[2] || 1e-5), a = r + 1;
                    return o + t.substr(a, t.length - a)
                },
                em = function(t, e, i, r, n) {
                    var a = e - t,
                        o = r - i;
                    return er(n, function(e) {
                        return i + ((e - t) / a * o || 0)
                    })
                },
                ev = function(t, e, i) {
                    var r, n, a, o = t.labels,
                        h = 1e8;
                    for (r in o)(n = o[r] - e) < 0 == !!i && n && h > (n = Math.abs(n)) && (a = r, h = n);
                    return a
                },
                eb = function(t, e, i) {
                    var r, n, a, o = t.vars,
                        h = o[e],
                        u = A,
                        l = t._ctx;
                    if (h) return r = o[e + "Params"], n = o.callbackScope || t, i && tm.length && tD(), l && (A = l), a = r ? h.apply(n, r) : h.call(n), A = u, a
                },
                ew = function(t) {
                    return tV(t), t.scrollTrigger && t.scrollTrigger.kill(!!S), 1 > t.progress() && eb(t, "onInterrupt"), t
                },
                ey = [],
                eT = function(t) {
                    if (t)
                        if (t = !t.name && t.default || t, J() || t.headless) {
                            var e = t.name,
                                i = j(t),
                                r = e && !i && t.init ? function() {
                                    this._props = []
                                } : t,
                                n = {
                                    init: td,
                                    render: id,
                                    add: e2,
                                    kill: ip,
                                    modifier: i_,
                                    rawVars: 0
                                },
                                a = {
                                    targetTest: 0,
                                    get: 0,
                                    getSetter: ih,
                                    aliases: {},
                                    register: 0
                                };
                            if (eD(), t !== r) {
                                if (tb[e]) return;
                                tN(r, tN(tH(t, n), a)), tB(r.prototype, tB(n, tH(t, a))), tb[r.prop = e] = r, t.targetTest && (tT.push(r), tg[e] = 1), e = ("css" === e ? "CSS" : e.charAt(0).toUpperCase() + e.substr(1)) + "Plugin"
                            }
                            tc(e, r), t.register && t.register(iD, r, iv)
                        } else ey.push(t)
                },
                ex = {
                    aqua: [0, 255, 255],
                    lime: [0, 255, 0],
                    silver: [192, 192, 192],
                    black: [0, 0, 0],
                    maroon: [128, 0, 0],
                    teal: [0, 128, 128],
                    blue: [0, 0, 255],
                    navy: [0, 0, 128],
                    white: [255, 255, 255],
                    olive: [128, 128, 0],
                    yellow: [255, 255, 0],
                    orange: [255, 165, 0],
                    gray: [128, 128, 128],
                    purple: [128, 0, 128],
                    green: [0, 128, 0],
                    red: [255, 0, 0],
                    pink: [255, 192, 203],
                    cyan: [0, 255, 255],
                    transparent: [255, 255, 255, 0]
                },
                eE = function(t, e, i) {
                    return (6 * (t += t < 0 ? 1 : t > 1 ? -1 : 0) < 1 ? e + (i - e) * t * 6 : t < .5 ? i : 3 * t < 2 ? e + (i - e) * (2 / 3 - t) * 6 : e) * 255 + .5 | 0
                },
                eS = function(t, e, i) {
                    var r, n, a, o, h, u, l, c, d, _, f = t ? V(t) ? [t >> 16, t >> 8 & 255, 255 & t] : 0 : ex.black;
                    if (!f) {
                        if ("," === t.substr(-1) && (t = t.substr(0, t.length - 1)), ex[t]) f = ex[t];
                        else if ("#" === t.charAt(0)) {
                            if (t.length < 6 && (r = t.charAt(1), t = "#" + r + r + (n = t.charAt(2)) + n + (a = t.charAt(3)) + a + (5 === t.length ? t.charAt(4) + t.charAt(4) : "")), 9 === t.length) return [(f = parseInt(t.substr(1, 6), 16)) >> 16, f >> 8 & 255, 255 & f, parseInt(t.substr(7), 16) / 255];
                            f = [(t = parseInt(t.substr(1), 16)) >> 16, t >> 8 & 255, 255 & t]
                        } else if ("hsl" === t.substr(0, 3))
                            if (f = _ = t.match(Z), e) {
                                if (~t.indexOf("=")) return f = t.match(tt), i && f.length < 4 && (f[3] = 1), f
                            } else o = f[0] % 360 / 360, h = f[1] / 100, n = (u = f[2] / 100) <= .5 ? u * (h + 1) : u + h - u * h, r = 2 * u - n, f.length > 3 && (f[3] *= 1), f[0] = eE(o + 1 / 3, r, n), f[1] = eE(o, r, n), f[2] = eE(o - 1 / 3, r, n);
                        else f = t.match(Z) || ex.transparent;
                        f = f.map(Number)
                    }
                    return e && !_ && (r = f[0] / 255, u = ((l = Math.max(r, n = f[1] / 255, a = f[2] / 255)) + (c = Math.min(r, n, a))) / 2, l === c ? o = h = 0 : (d = l - c, h = u > .5 ? d / (2 - l - c) : d / (l + c), o = (l === r ? (n - a) / d + 6 * (n < a) : l === n ? (a - r) / d + 2 : (r - n) / d + 4) * 60), f[0] = ~~(o + .5), f[1] = ~~(100 * h + .5), f[2] = ~~(100 * u + .5)), i && f.length < 4 && (f[3] = 1), f
                },
                eA = function(t) {
                    var e = [],
                        i = [],
                        r = -1;
                    return t.split(eR).forEach(function(t) {
                        var n = t.match(te) || [];
                        e.push.apply(e, n), i.push(r += n.length + 1)
                    }), e.c = i, e
                },
                eP = function(t, e, i) {
                    var r, n, a, o, h = "",
                        u = (t + h).match(eR),
                        l = e ? "hsla(" : "rgba(",
                        c = 0;
                    if (!u) return t;
                    if (u = u.map(function(t) {
                            return (t = eS(t, e, 1)) && l + (e ? t[0] + "," + t[1] + "%," + t[2] + "%," + t[3] : t.join(",")) + ")"
                        }), i && (a = eA(t), (r = i.c).join(h) !== a.c.join(h)))
                        for (o = (n = t.replace(eR, "1").split(te)).length - 1; c < o; c++) h += n[c] + (~r.indexOf(c) ? u.shift() || l + "0,0,0,0)" : (a.length ? a : u.length ? u : i).shift());
                    if (!n)
                        for (o = (n = t.split(eR)).length - 1; c < o; c++) h += n[c] + u[c];
                    return h + n[o]
                },
                eR = function() {
                    var t, e = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";
                    for (t in ex) e += "|" + t + "\\b";
                    return RegExp(e + ")", "gi")
                }(),
                eL = /hsl[a]?\(/,
                eC = function(t) {
                    var e, i = t.join(" ");
                    if (eR.lastIndex = 0, eR.test(i)) return e = eL.test(i), t[1] = eP(t[1], e), t[0] = eP(t[0], e, eA(t[1])), !0
                },
                eI = (p = Date.now, g = 500, m = 33, b = v = p(), w = 1e3 / 240, y = 1e3 / 240, T = [], x = function t(e) {
                    var i, r, n, a, o = p() - b,
                        h = !0 === e;
                    if ((o > g || o < 0) && (v += o - m), b += o, ((i = (n = b - v) - y) > 0 || h) && (a = ++d.frame, _ = n - 1e3 * d.time, d.time = n /= 1e3, y += i + (i >= w ? 4 : w - i), r = 1), h || (u = l(t)), r)
                        for (f = 0; f < T.length; f++) T[f](n, _, a, e)
                }, d = {
                    time: 0,
                    frame: 0,
                    tick: function() {
                        x(!0)
                    },
                    deltaRatio: function(t) {
                        return _ / (1e3 / (t || 60))
                    },
                    wake: function() {
                        I && (!L && J() && (C = (R = L = window).document || {}, ta.gsap = iD, (R.gsapVersions || (R.gsapVersions = [])).push(iD.version), th(to || R.GreenSockGlobals || !R.gsap && R || {}), ey.forEach(eT)), c = "undefined" != typeof requestAnimationFrame && requestAnimationFrame, u && d.sleep(), l = c || function(t) {
                            return setTimeout(t, y - 1e3 * d.time + 1 | 0)
                        }, O = 1, x(2))
                    },
                    sleep: function() {
                        (c ? cancelAnimationFrame : clearTimeout)(u), O = 0, l = td
                    },
                    lagSmoothing: function(t, e) {
                        m = Math.min(e || 33, g = t || 1 / 0)
                    },
                    fps: function(t) {
                        w = 1e3 / (t || 240), y = 1e3 * d.time + w
                    },
                    add: function(t, e, i) {
                        var r = e ? function(e, i, n, a) {
                            t(e, i, n, a), d.remove(r)
                        } : t;
                        return d.remove(t), T[i ? "unshift" : "push"](r), eD(), r
                    },
                    remove: function(t, e) {
                        ~(e = T.indexOf(t)) && T.splice(e, 1) && f >= e && f--
                    },
                    _listeners: T
                }),
                eD = function() {
                    return !O && eI.wake()
                },
                eM = {},
                eO = /^[\d.\-M][\d.\-,\s]/,
                ek = /["']/g,
                eF = function(t) {
                    for (var e, i, r, n = {}, a = t.substr(1, t.length - 3).split(":"), o = a[0], h = 1, u = a.length; h < u; h++) i = a[h], e = h !== u - 1 ? i.lastIndexOf(",") : i.length, r = i.substr(0, e), n[o] = isNaN(r) ? r.replace(ek, "").trim() : +r, o = i.substr(e + 1).trim();
                    return n
                },
                eN = function(t) {
                    var e = t.indexOf("(") + 1,
                        i = t.indexOf(")"),
                        r = t.indexOf("(", e);
                    return t.substring(e, ~r && r < i ? t.indexOf(")", i + 1) : i)
                },
                eB = function(t) {
                    var e = (t + "").split("("),
                        i = eM[e[0]];
                    return i && e.length > 1 && i.config ? i.config.apply(null, ~t.indexOf("{") ? [eF(e[1])] : eN(t).split(",").map(tk)) : eM._CE && eO.test(t) ? eM._CE("", t) : i
                },
                eU = function(t) {
                    return function(e) {
                        return 1 - t(1 - e)
                    }
                },
                eH = function t(e, i) {
                    for (var r, n = e._first; n;) n instanceof ez ? t(n, i) : !n.vars.yoyoEase || n._yoyo && n._repeat || n._yoyo === i || (n.timeline ? t(n.timeline, i) : (r = n._ease, n._ease = n._yEase, n._yEase = r, n._yoyo = i)), n = n._next
                },
                eG = function(t, e) {
                    return t && (j(t) ? t : eM[t] || eB(t)) || e
                },
                eX = function(t, e, i, r) {
                    void 0 === i && (i = function(t) {
                        return 1 - e(1 - t)
                    }), void 0 === r && (r = function(t) {
                        return t < .5 ? e(2 * t) / 2 : 1 - e((1 - t) * 2) / 2
                    });
                    var n, a = {
                        easeIn: e,
                        easeOut: i,
                        easeInOut: r
                    };
                    return tP(t, function(t) {
                        for (var e in eM[t] = ta[t] = a, eM[n = t.toLowerCase()] = i, a) eM[n + ("easeIn" === e ? ".in" : "easeOut" === e ? ".out" : ".inOut")] = eM[t + "." + e] = a[e]
                    }), a
                },
                eY = function(t) {
                    return function(e) {
                        return e < .5 ? (1 - t(1 - 2 * e)) / 2 : .5 + t((e - .5) * 2) / 2
                    }
                },
                ej = function t(e, i, r) {
                    var n = i >= 1 ? i : 1,
                        a = (r || (e ? .3 : .45)) / (i < 1 ? i : 1),
                        o = a / N * (Math.asin(1 / n) || 0),
                        h = function(t) {
                            return 1 === t ? 1 : n * Math.pow(2, -10 * t) * X((t - o) * a) + 1
                        },
                        u = "out" === e ? h : "in" === e ? function(t) {
                            return 1 - h(1 - t)
                        } : eY(h);
                    return a = N / a, u.config = function(i, r) {
                        return t(e, i, r)
                    }, u
                },
                eV = function t(e, i) {
                    void 0 === i && (i = 1.70158);
                    var r = function(t) {
                            return t ? --t * t * ((i + 1) * t + i) + 1 : 0
                        },
                        n = "out" === e ? r : "in" === e ? function(t) {
                            return 1 - r(1 - t)
                        } : eY(r);
                    return n.config = function(i) {
                        return t(e, i)
                    }, n
                };
            tP("Linear,Quad,Cubic,Quart,Quint,Strong", function(t, e) {
                var i = e < 5 ? e + 1 : e;
                eX(t + ",Power" + (i - 1), e ? function(t) {
                    return Math.pow(t, i)
                } : function(t) {
                    return t
                }, function(t) {
                    return 1 - Math.pow(1 - t, i)
                }, function(t) {
                    return t < .5 ? Math.pow(2 * t, i) / 2 : 1 - Math.pow((1 - t) * 2, i) / 2
                })
            }), eM.Linear.easeNone = eM.none = eM.Linear.easeIn, eX("Elastic", ej("in"), ej("out"), ej()), eQ = 2 * (eJ = 1 / 2.75), e$ = 2.5 * eJ, eX("Bounce", function(t) {
                return 1 - eK(1 - t)
            }, eK = function(t) {
                return t < eJ ? 7.5625 * t * t : t < eQ ? 7.5625 * Math.pow(t - 1.5 / 2.75, 2) + .75 : t < e$ ? 7.5625 * (t -= 2.25 / 2.75) * t + .9375 : 7.5625 * Math.pow(t - 2.625 / 2.75, 2) + .984375
            }), eX("Expo", function(t) {
                return Math.pow(2, 10 * (t - 1)) * t + t * t * t * t * t * t * (1 - t)
            }), eX("Circ", function(t) {
                return -(H(1 - t * t) - 1)
            }), eX("Sine", function(t) {
                return 1 === t ? 1 : -G(t * B) + 1
            }), eX("Back", eV("in"), eV("out"), eV()), eM.SteppedEase = eM.steps = ta.SteppedEase = {
                config: function(t, e) {
                    void 0 === t && (t = 1);
                    var i = 1 / t,
                        r = t + +!e,
                        n = +!!e,
                        a = .99999999;
                    return function(t) {
                        return ((r * en(0, a, t) | 0) + n) * i
                    }
                }
            }, F.ease = eM["quad.out"], tP("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(t) {
                return tx += t + "," + t + "Params,"
            });
            var eq = function(t, e) {
                    this.id = U++, t._gsap = this, this.target = t, this.harness = e, this.get = e ? e.get : tA, this.set = e ? e.getSetter : ih
                },
                eW = function() {
                    function t(t) {
                        this.vars = t, this._delay = +t.delay || 0, (this._repeat = t.repeat === 1 / 0 ? -2 : t.repeat || 0) && (this._rDelay = t.repeatDelay || 0, this._yoyo = !!t.yoyo || !!t.yoyoEase), this._ts = 1, t9(this, +t.duration, 1, 1), this.data = t.data, A && (this._ctx = A, A.data.push(this)), O || eI.wake()
                    }
                    var e = t.prototype;
                    return e.delay = function(t) {
                        return t || 0 === t ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + t - this._delay), this._delay = t, this) : this._delay
                    }, e.duration = function(t) {
                        return arguments.length ? this.totalDuration(this._repeat > 0 ? t + (t + this._rDelay) * this._repeat : t) : this.totalDuration() && this._dur
                    }, e.totalDuration = function(t) {
                        return arguments.length ? (this._dirty = 0, t9(this, this._repeat < 0 ? t : (t - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur
                    }, e.totalTime = function(t, e) {
                        if (eD(), !arguments.length) return this._tTime;
                        var i = this._dp;
                        if (i && i.smoothChildTiming && this._ts) {
                            for (tZ(this, t), !i._dp || i.parent || t0(i, this); i && i.parent;) i.parent._time !== i._start + (i._ts >= 0 ? i._tTime / i._ts : -((i.totalDuration() - i._tTime) / i._ts)) && i.totalTime(i._tTime, !0), i = i.parent;
                            !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && t < this._tDur || this._ts < 0 && t > 0 || !this._tDur && !t) && t1(this._dp, this, this._start - this._delay)
                        }
                        return this._tTime === t && (this._dur || e) && (!this._initted || 1e-8 !== Math.abs(this._zTime)) && (t || this._initted || !this.add && !this._ptLookup) || (this._ts || (this._pTime = t), tO(this, t, e)), this
                    }, e.time = function(t, e) {
                        return arguments.length ? this.totalTime(Math.min(this.totalDuration(), t + tJ(this)) % (this._dur + this._rDelay) || (t ? this._dur : 0), e) : this._time
                    }, e.totalProgress = function(t, e) {
                        return arguments.length ? this.totalTime(this.totalDuration() * t, e) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0
                    }, e.progress = function(t, e) {
                        return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(1 & this.iteration()) ? 1 - t : t) + tJ(this), e) : this.duration() ? Math.min(1, this._time / this._dur) : +(this.rawTime() > 0)
                    }, e.iteration = function(t, e) {
                        var i = this.duration() + this._rDelay;
                        return arguments.length ? this.totalTime(this._time + (t - 1) * i, e) : this._repeat ? tQ(this._tTime, i) + 1 : 1
                    }, e.timeScale = function(t, e) {
                        if (!arguments.length) return -1e-8 === this._rts ? 0 : this._rts;
                        if (this._rts === t) return this;
                        var i = this.parent && this._ts ? t$(this.parent._time, this) : this._tTime;
                        return this._rts = +t || 0, this._ts = this._ps || -1e-8 === t ? 0 : this._rts, this.totalTime(en(-Math.abs(this._delay), this.totalDuration(), i), !1 !== e), tK(this), tW(this)
                    }, e.paused = function(t) {
                        return arguments.length ? (this._ps !== t && (this._ps = t, t ? (this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0) : (eD(), this._ts = this._rts, this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, 1 === this.progress() && 1e-8 !== Math.abs(this._zTime) && (this._tTime -= 1e-8)))), this) : this._ps
                    }, e.startTime = function(t) {
                        if (arguments.length) {
                            this._start = t;
                            var e = this.parent || this._dp;
                            return e && (e._sort || !this.parent) && t1(e, this, t - this._delay), this
                        }
                        return this._start
                    }, e.endTime = function(t) {
                        return this._start + (z(t) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1)
                    }, e.rawTime = function(t) {
                        var e = this.parent || this._dp;
                        return e ? t && (!this._ts || this._repeat && this._time && 1 > this.totalProgress()) ? this._tTime % (this._dur + this._rDelay) : this._ts ? t$(e.rawTime(t), this) : this._tTime : this._tTime
                    }, e.revert = function(t) {
                        void 0 === t && (t = tp);
                        var e = S;
                        return S = t, tM(this) && (this.timeline && this.timeline.revert(t), this.totalTime(-.01, t.suppressEvents)), "nested" !== this.data && !1 !== t.kill && this.kill(), S = e, this
                    }, e.globalTime = function(t) {
                        for (var e = this, i = arguments.length ? t : e.rawTime(); e;) i = e._start + i / (Math.abs(e._ts) || 1), e = e._dp;
                        return !this.parent && this._sat ? this._sat.globalTime(t) : i
                    }, e.repeat = function(t) {
                        return arguments.length ? (this._repeat = t === 1 / 0 ? -2 : t, t8(this)) : -2 === this._repeat ? 1 / 0 : this._repeat
                    }, e.repeatDelay = function(t) {
                        if (arguments.length) {
                            var e = this._time;
                            return this._rDelay = t, t8(this), e ? this.time(e) : this
                        }
                        return this._rDelay
                    }, e.yoyo = function(t) {
                        return arguments.length ? (this._yoyo = t, this) : this._yoyo
                    }, e.seek = function(t, e) {
                        return this.totalTime(ee(this, t), z(e))
                    }, e.restart = function(t, e) {
                        return this.play().totalTime(t ? -this._delay : 0, z(e)), this._dur || (this._zTime = -1e-8), this
                    }, e.play = function(t, e) {
                        return null != t && this.seek(t, e), this.reversed(!1).paused(!1)
                    }, e.reverse = function(t, e) {
                        return null != t && this.seek(t || this.totalDuration(), e), this.reversed(!0).paused(!1)
                    }, e.pause = function(t, e) {
                        return null != t && this.seek(t, e), this.paused(!0)
                    }, e.resume = function() {
                        return this.paused(!1)
                    }, e.reversed = function(t) {
                        return arguments.length ? (!!t !== this.reversed() && this.timeScale(-this._rts || (t ? -1e-8 : 0)), this) : this._rts < 0
                    }, e.invalidate = function() {
                        return this._initted = this._act = 0, this._zTime = -1e-8, this
                    }, e.isActive = function() {
                        var t, e = this.parent || this._dp,
                            i = this._start;
                        return !!(!e || this._ts && this._initted && e.isActive() && (t = e.rawTime(!0)) >= i && t < this.endTime(!0) - 1e-8)
                    }, e.eventCallback = function(t, e, i) {
                        var r = this.vars;
                        return arguments.length > 1 ? (e ? (r[t] = e, i && (r[t + "Params"] = i), "onUpdate" === t && (this._onUpdate = e)) : delete r[t], this) : r[t]
                    }, e.then = function(t) {
                        var e = this;
                        return new Promise(function(i) {
                            var r = j(t) ? t : tF,
                                n = function() {
                                    var t = e.then;
                                    e.then = null, j(r) && (r = r(e)) && (r.then || r === e) && (e.then = t), i(r), e.then = t
                                };
                            e._initted && 1 === e.totalProgress() && e._ts >= 0 || !e._tTime && e._ts < 0 ? n() : e._prom = n
                        })
                    }, e.kill = function() {
                        ew(this)
                    }, t
                }();
            tN(eW.prototype, {
                _time: 0,
                _start: 0,
                _end: 0,
                _tTime: 0,
                _tDur: 0,
                _dirty: 0,
                _repeat: 0,
                _yoyo: !1,
                parent: null,
                _initted: !1,
                _rDelay: 0,
                _ts: 1,
                _dp: 0,
                ratio: 0,
                _zTime: -1e-8,
                _prom: 0,
                _ps: !1,
                _rts: 1
            });
            var ez = function(t) {
                function e(e, i) {
                    var n;
                    return void 0 === e && (e = {}), (n = t.call(this, e) || this).labels = {}, n.smoothChildTiming = !!e.smoothChildTiming, n.autoRemoveChildren = !!e.autoRemoveChildren, n._sort = z(e.sortChildren), P && t1(e.parent || P, r(n), i), e.reversed && n.reverse(), e.paused && n.paused(!0), e.scrollTrigger && t2(r(n), e.scrollTrigger), n
                }
                n(e, t);
                var i = e.prototype;
                return i.to = function(t, e, i) {
                    return ei(0, arguments, this), this
                }, i.from = function(t, e, i) {
                    return ei(1, arguments, this), this
                }, i.fromTo = function(t, e, i, r) {
                    return ei(2, arguments, this), this
                }, i.set = function(t, e, i) {
                    return e.duration = 0, e.parent = this, tG(e).repeatDelay || (e.repeat = 0), e.immediateRender = !!e.immediateRender, new ii(t, e, ee(this, i), 1), this
                }, i.call = function(t, e, i) {
                    return t1(this, ii.delayedCall(0, t, e), i)
                }, i.staggerTo = function(t, e, i, r, n, a, o) {
                    return i.duration = e, i.stagger = i.stagger || r, i.onComplete = a, i.onCompleteParams = o, i.parent = this, new ii(t, i, ee(this, n)), this
                }, i.staggerFrom = function(t, e, i, r, n, a, o) {
                    return i.runBackwards = 1, tG(i).immediateRender = z(i.immediateRender), this.staggerTo(t, e, i, r, n, a, o)
                }, i.staggerFromTo = function(t, e, i, r, n, a, o, h) {
                    return r.startAt = i, tG(r).immediateRender = z(r.immediateRender), this.staggerTo(t, e, r, n, a, o, h)
                }, i.render = function(t, e, i) {
                    var r, n, a, o, h, u, l, c, d, _, f, p, g = this._time,
                        m = this._dirty ? this.totalDuration() : this._tDur,
                        v = this._dur,
                        b = t <= 0 ? 0 : tL(t),
                        w = this._zTime < 0 != t < 0 && (this._initted || !v);
                    if (this !== P && b > m && t >= 0 && (b = m), b !== this._tTime || i || w) {
                        if (g !== this._time && v && (b += this._time - g, t += this._time - g), r = b, d = this._start, u = !(c = this._ts), w && (v || (g = this._zTime), (t || !e) && (this._zTime = t)), this._repeat) {
                            if (f = this._yoyo, h = v + this._rDelay, this._repeat < -1 && t < 0) return this.totalTime(100 * h + t, e, i);
                            if (r = tL(b % h), b === m ? (o = this._repeat, r = v) : ((o = ~~(_ = tL(b / h))) && o === _ && (r = v, o--), r > v && (r = v)), _ = tQ(this._tTime, h), !g && this._tTime && _ !== o && this._tTime - _ * h - this._dur <= 0 && (_ = o), f && 1 & o && (r = v - r, p = 1), o !== _ && !this._lock) {
                                var y = f && 1 & _,
                                    T = y === (f && 1 & o);
                                if (o < _ && (y = !y), g = y ? 0 : b % v ? v : b, this._lock = 1, this.render(g || (p ? 0 : tL(o * h)), e, !v)._lock = 0, this._tTime = b, !e && this.parent && eb(this, "onRepeat"), this.vars.repeatRefresh && !p && (this.invalidate()._lock = 1), g && g !== this._time || !this._ts !== u || this.vars.onRepeat && !this.parent && !this._act || (v = this._dur, m = this._tDur, T && (this._lock = 2, g = y ? v : -1e-4, this.render(g, !0), this.vars.repeatRefresh && !p && this.invalidate()), this._lock = 0, !this._ts && !u)) return this;
                                eH(this, p)
                            }
                        }
                        if (this._hasPause && !this._forcing && this._lock < 2 && (l = t7(this, tL(g), tL(r))) && (b -= r - (r = l._start)), this._tTime = b, this._time = r, this._act = !c, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = t, g = 0), !g && b && !e && !_ && (eb(this, "onStart"), this._tTime !== b)) return this;
                        if (r >= g && t >= 0)
                            for (n = this._first; n;) {
                                if (a = n._next, (n._act || r >= n._start) && n._ts && l !== n) {
                                    if (n.parent !== this) return this.render(t, e, i);
                                    if (n.render(n._ts > 0 ? (r - n._start) * n._ts : (n._dirty ? n.totalDuration() : n._tDur) + (r - n._start) * n._ts, e, i), r !== this._time || !this._ts && !u) {
                                        l = 0, a && (b += this._zTime = -1e-8);
                                        break
                                    }
                                }
                                n = a
                            } else {
                                n = this._last;
                                for (var x = t < 0 ? t : r; n;) {
                                    if (a = n._prev, (n._act || x <= n._end) && n._ts && l !== n) {
                                        if (n.parent !== this) return this.render(t, e, i);
                                        if (n.render(n._ts > 0 ? (x - n._start) * n._ts : (n._dirty ? n.totalDuration() : n._tDur) + (x - n._start) * n._ts, e, i || S && tM(n)), r !== this._time || !this._ts && !u) {
                                            l = 0, a && (b += this._zTime = x ? -1e-8 : 1e-8);
                                            break
                                        }
                                    }
                                    n = a
                                }
                            }
                        if (l && !e && (this.pause(), l.render(r >= g ? 0 : -1e-8)._zTime = r >= g ? 1 : -1, this._ts)) return this._start = d, tK(this), this.render(t, e, i);
                        this._onUpdate && !e && eb(this, "onUpdate", !0), (b === m && this._tTime >= this.totalDuration() || !b && g) && (d === this._start || Math.abs(c) !== Math.abs(this._ts)) && !this._lock && ((t || !v) && (b === m && this._ts > 0 || !b && this._ts < 0) && tV(this, 1), e || t < 0 && !g || !b && !g && m || (eb(this, b === m && t >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(b < m && this.timeScale() > 0) && this._prom()))
                    }
                    return this
                }, i.add = function(t, e) {
                    var i = this;
                    if (V(e) || (e = ee(this, e, t)), !(t instanceof eW)) {
                        if (K(t)) return t.forEach(function(t) {
                            return i.add(t, e)
                        }), this;
                        if (Y(t)) return this.addLabel(t, e);
                        if (!j(t)) return this;
                        t = ii.delayedCall(0, t)
                    }
                    return this !== t ? t1(this, t, e) : this
                }, i.getChildren = function(t, e, i, r) {
                    void 0 === t && (t = !0), void 0 === e && (e = !0), void 0 === i && (i = !0), void 0 === r && (r = -1e8);
                    for (var n = [], a = this._first; a;) a._start >= r && (a instanceof ii ? e && n.push(a) : (i && n.push(a), t && n.push.apply(n, a.getChildren(!0, e, i)))), a = a._next;
                    return n
                }, i.getById = function(t) {
                    for (var e = this.getChildren(1, 1, 1), i = e.length; i--;)
                        if (e[i].vars.id === t) return e[i]
                }, i.remove = function(t) {
                    return Y(t) ? this.removeLabel(t) : j(t) ? this.killTweensOf(t) : (t.parent === this && tj(this, t), t === this._recent && (this._recent = this._last), tq(this))
                }, i.totalTime = function(e, i) {
                    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = tL(eI.time - (this._ts > 0 ? e / this._ts : -((this.totalDuration() - e) / this._ts)))), t.prototype.totalTime.call(this, e, i), this._forcing = 0, this) : this._tTime
                }, i.addLabel = function(t, e) {
                    return this.labels[t] = ee(this, e), this
                }, i.removeLabel = function(t) {
                    return delete this.labels[t], this
                }, i.addPause = function(t, e, i) {
                    var r = ii.delayedCall(0, e || td, i);
                    return r.data = "isPause", this._hasPause = 1, t1(this, r, ee(this, t))
                }, i.removePause = function(t) {
                    var e = this._first;
                    for (t = ee(this, t); e;) e._start === t && "isPause" === e.data && tV(e), e = e._next
                }, i.killTweensOf = function(t, e, i) {
                    for (var r = this.getTweensOf(t, i), n = r.length; n--;) eZ !== r[n] && r[n].kill(t, e);
                    return this
                }, i.getTweensOf = function(t, e) {
                    for (var i, r = [], n = eh(t), a = this._first, o = V(e); a;) a instanceof ii ? tI(a._targets, n) && (o ? (!eZ || a._initted && a._ts) && a.globalTime(0) <= e && a.globalTime(a.totalDuration()) > e : !e || a.isActive()) && r.push(a) : (i = a.getTweensOf(n, e)).length && r.push.apply(r, i), a = a._next;
                    return r
                }, i.tweenTo = function(t, e) {
                    e = e || {};
                    var i, r = this,
                        n = ee(r, t),
                        a = e,
                        o = a.startAt,
                        h = a.onStart,
                        u = a.onStartParams,
                        l = a.immediateRender,
                        c = ii.to(r, tN({
                            ease: e.ease || "none",
                            lazy: !1,
                            immediateRender: !1,
                            time: n,
                            overwrite: "auto",
                            duration: e.duration || Math.abs((n - (o && "time" in o ? o.time : r._time)) / r.timeScale()) || 1e-8,
                            onStart: function() {
                                if (r.pause(), !i) {
                                    var t = e.duration || Math.abs((n - (o && "time" in o ? o.time : r._time)) / r.timeScale());
                                    c._dur !== t && t9(c, t, 0, 1).render(c._time, !0, !0), i = 1
                                }
                                h && h.apply(c, u || [])
                            }
                        }, e));
                    return l ? c.render(0) : c
                }, i.tweenFromTo = function(t, e, i) {
                    return this.tweenTo(e, tN({
                        startAt: {
                            time: ee(this, t)
                        }
                    }, i))
                }, i.recent = function() {
                    return this._recent
                }, i.nextLabel = function(t) {
                    return void 0 === t && (t = this._time), ev(this, ee(this, t))
                }, i.previousLabel = function(t) {
                    return void 0 === t && (t = this._time), ev(this, ee(this, t), 1)
                }, i.currentLabel = function(t) {
                    return arguments.length ? this.seek(t, !0) : this.previousLabel(this._time + 1e-8)
                }, i.shiftChildren = function(t, e, i) {
                    void 0 === i && (i = 0);
                    for (var r, n = this._first, a = this.labels; n;) n._start >= i && (n._start += t, n._end += t), n = n._next;
                    if (e)
                        for (r in a) a[r] >= i && (a[r] += t);
                    return tq(this)
                }, i.invalidate = function(e) {
                    var i = this._first;
                    for (this._lock = 0; i;) i.invalidate(e), i = i._next;
                    return t.prototype.invalidate.call(this, e)
                }, i.clear = function(t) {
                    void 0 === t && (t = !0);
                    for (var e, i = this._first; i;) e = i._next, this.remove(i), i = e;
                    return this._dp && (this._time = this._tTime = this._pTime = 0), t && (this.labels = {}), tq(this)
                }, i.totalDuration = function(t) {
                    var e, i, r, n = 0,
                        a = this._last,
                        o = 1e8;
                    if (arguments.length) return this.timeScale((this._repeat < 0 ? this.duration() : this.totalDuration()) / (this.reversed() ? -t : t));
                    if (this._dirty) {
                        for (r = this.parent; a;) e = a._prev, a._dirty && a.totalDuration(), (i = a._start) > o && this._sort && a._ts && !this._lock ? (this._lock = 1, t1(this, a, i - a._delay, 1)._lock = 0) : o = i, i < 0 && a._ts && (n -= i, (!r && !this._dp || r && r.smoothChildTiming) && (this._start += i / this._ts, this._time -= i, this._tTime -= i), this.shiftChildren(-i, !1, -Infinity), o = 0), a._end > n && a._ts && (n = a._end), a = e;
                        t9(this, this === P && this._time > n ? this._time : n, 1, 1), this._dirty = 0
                    }
                    return this._tDur
                }, e.updateRoot = function(t) {
                    if (P._ts && (tO(P, t$(t, P)), D = eI.frame), eI.frame >= ty) {
                        ty += k.autoSleep || 120;
                        var e = P._first;
                        if ((!e || !e._ts) && k.autoSleep && eI._listeners.length < 2) {
                            for (; e && !e._ts;) e = e._next;
                            e || eI.sleep()
                        }
                    }
                }, e
            }(eW);
            tN(ez.prototype, {
                _lock: 0,
                _hasPause: 0,
                _forcing: 0
            });
            var eJ, eQ, e$, eK, eZ, e0, e1 = function(t, e, i, r, n, a, o) {
                    var h, u, l, c, d, _, f, p, g = new iv(this._pt, t, e, 0, 1, ic, null, n),
                        m = 0,
                        v = 0;
                    for (g.b = i, g.e = r, i += "", r += "", (f = ~r.indexOf("random(")) && (r = eg(r)), a && (a(p = [i, r], t, e), i = p[0], r = p[1]), u = i.match(ti) || []; h = ti.exec(r);) c = h[0], d = r.substring(m, h.index), l ? l = (l + 1) % 5 : "rgba(" === d.substr(-5) && (l = 1), c !== u[v++] && (_ = parseFloat(u[v - 1]) || 0, g._pt = {
                        _next: g._pt,
                        p: d || 1 === v ? d : ",",
                        s: _,
                        c: "=" === c.charAt(1) ? tC(_, c) - _ : parseFloat(c) - _,
                        m: l && l < 4 ? Math.round : 0
                    }, m = ti.lastIndex);
                    return g.c = m < r.length ? r.substring(m, r.length) : "", g.fp = o, (tr.test(r) || f) && (g.e = 0), this._pt = g, g
                },
                e2 = function(t, e, i, r, n, a, o, h, u, l) {
                    j(r) && (r = r(n || 0, t, a));
                    var c, d = t[e],
                        _ = "get" !== i ? i : j(d) ? u ? t[e.indexOf("set") || !j(t["get" + e.substr(3)]) ? e : "get" + e.substr(3)](u) : t[e]() : d,
                        f = j(d) ? u ? ia : is : ir;
                    if (Y(r) && (~r.indexOf("random(") && (r = eg(r)), "=" === r.charAt(1) && ((c = tC(_, r) + (es(_) || 0)) || 0 === c) && (r = c)), !l || _ !== r || e0) return isNaN(_ * r) || "" === r ? (d || e in t || tu(e, r), e1.call(this, t, e, _, r, f, h || k.stringFilter, u)) : (c = new iv(this._pt, t, e, +_ || 0, r - (_ || 0), "boolean" == typeof d ? il : iu, 0, f), u && (c.fp = u), o && c.modifier(o, this, t), this._pt = c)
                },
                e5 = function(t, e, i, r, n) {
                    if (j(t) && (t = e8(t, n, e, i, r)), !W(t) || t.style && t.nodeType || K(t) || $(t)) return Y(t) ? e8(t, n, e, i, r) : t;
                    var a, o = {};
                    for (a in t) o[a] = e8(t[a], n, e, i, r);
                    return o
                },
                e3 = function(t, e, i, r, n, a) {
                    var o, h, u, l;
                    if (tb[t] && !1 !== (o = new tb[t]).init(n, o.rawVars ? e[t] : e5(e[t], r, n, a, i), i, r, a) && (i._pt = h = new iv(i._pt, n, t, 0, 1, o.render, o, 0, o.priority), i !== M))
                        for (u = i._ptLookup[i._targets.indexOf(n)], l = o._props.length; l--;) u[o._props[l]] = h;
                    return o
                },
                e4 = function t(e, i, r) {
                    var n, a, o, h, u, l, c, d, _, f, p, g, m, v = e.vars,
                        b = v.ease,
                        w = v.startAt,
                        y = v.immediateRender,
                        T = v.lazy,
                        x = v.onUpdate,
                        A = v.runBackwards,
                        R = v.yoyoEase,
                        L = v.keyframes,
                        C = v.autoRevert,
                        I = e._dur,
                        D = e._startAt,
                        M = e._targets,
                        O = e.parent,
                        k = O && "nested" === O.data ? O.vars.targets : M,
                        N = "auto" === e._overwrite && !E,
                        B = e.timeline;
                    if (!B || L && b || (b = "none"), e._ease = eG(b, F.ease), e._yEase = R ? eU(eG(!0 === R ? b : R, F.ease)) : 0, R && e._yoyo && !e._repeat && (R = e._yEase, e._yEase = e._ease, e._ease = R), e._from = !B && !!v.runBackwards, !B || L && !v.stagger) {
                        if (g = (d = M[0] ? tS(M[0]).harness : 0) && v[d.prop], n = tH(v, tg), D && (D._zTime < 0 && D.progress(1), i < 0 && A && y && !C ? D.render(-1, !0) : D.revert(A && I ? tf : t_), D._lazy = 0), w) {
                            if (tV(e._startAt = ii.set(M, tN({
                                    data: "isStart",
                                    overwrite: !1,
                                    parent: O,
                                    immediateRender: !0,
                                    lazy: !D && z(T),
                                    startAt: null,
                                    delay: 0,
                                    onUpdate: x && function() {
                                        return eb(e, "onUpdate")
                                    },
                                    stagger: 0
                                }, w))), e._startAt._dp = 0, e._startAt._sat = e, i < 0 && (S || !y && !C) && e._startAt.revert(tf), y && I && i <= 0 && r <= 0) {
                                i && (e._zTime = i);
                                return
                            }
                        } else if (A && I && !D)
                            if (i && (y = !1), o = tN({
                                    overwrite: !1,
                                    data: "isFromStart",
                                    lazy: y && !D && z(T),
                                    immediateRender: y,
                                    stagger: 0,
                                    parent: O
                                }, n), g && (o[d.prop] = g), tV(e._startAt = ii.set(M, o)), e._startAt._dp = 0, e._startAt._sat = e, i < 0 && (S ? e._startAt.revert(tf) : e._startAt.render(-1, !0)), e._zTime = i, y) {
                                if (!i) return
                            } else t(e._startAt, 1e-8, 1e-8);
                        for (a = 0, e._pt = e._ptCache = 0, T = I && z(T) || T && !I; a < M.length; a++) {
                            if (c = (u = M[a])._gsap || tE(M)[a]._gsap, e._ptLookup[a] = f = {}, tv[c.id] && tm.length && tD(), p = k === M ? a : k.indexOf(u), d && !1 !== (_ = new d).init(u, g || n, e, p, k) && (e._pt = h = new iv(e._pt, u, _.name, 0, 1, _.render, _, 0, _.priority), _._props.forEach(function(t) {
                                    f[t] = h
                                }), _.priority && (l = 1)), !d || g)
                                for (o in n) tb[o] && (_ = e3(o, n, e, p, u, k)) ? _.priority && (l = 1) : f[o] = h = e2.call(e, u, o, "get", n[o], p, k, 0, v.stringFilter);
                            e._op && e._op[a] && e.kill(u, e._op[a]), N && e._pt && (eZ = e, P.killTweensOf(u, f, e.globalTime(i)), m = !e.parent, eZ = 0), e._pt && T && (tv[c.id] = 1)
                        }
                        l && im(e), e._onInit && e._onInit(e)
                    }
                    e._onUpdate = x, e._initted = (!e._op || e._pt) && !m, L && i <= 0 && B.render(1e8, !0, !0)
                },
                e6 = function(t, e, i, r, n, a, o, h) {
                    var u, l, c, d, _ = (t._pt && t._ptCache || (t._ptCache = {}))[e];
                    if (!_)
                        for (_ = t._ptCache[e] = [], c = t._ptLookup, d = t._targets.length; d--;) {
                            if ((u = c[d][e]) && u.d && u.d._pt)
                                for (u = u.d._pt; u && u.p !== e && u.fp !== e;) u = u._next;
                            if (!u) return e0 = 1, t.vars[e] = "+=0", e4(t, o), e0 = 0, h ? tl(e + " not eligible for reset") : 1;
                            _.push(u)
                        }
                    for (d = _.length; d--;)(u = (l = _[d])._pt || l).s = (r || 0 === r) && !n ? r : u.s + (r || 0) + a * u.c, u.c = i - u.s, l.e && (l.e = tR(i) + es(l.e)), l.b && (l.b = u.s + es(l.b))
                },
                e7 = function(t, e) {
                    var i, r, n, a, o = t[0] ? tS(t[0]).harness : 0,
                        h = o && o.aliases;
                    if (!h) return e;
                    for (r in i = tB({}, e), h)
                        if (r in i)
                            for (n = (a = h[r].split(",")).length; n--;) i[a[n]] = i[r];
                    return i
                },
                e9 = function(t, e, i, r) {
                    var n, a, o = e.ease || r || "power1.inOut";
                    if (K(e)) a = i[t] || (i[t] = []), e.forEach(function(t, i) {
                        return a.push({
                            t: i / (e.length - 1) * 100,
                            v: t,
                            e: o
                        })
                    });
                    else
                        for (n in e) a = i[n] || (i[n] = []), "ease" === n || a.push({
                            t: parseFloat(t),
                            v: e[n],
                            e: o
                        })
                },
                e8 = function(t, e, i, r, n) {
                    return j(t) ? t.call(e, i, r, n) : Y(t) && ~t.indexOf("random(") ? eg(t) : t
                },
                it = tx + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",
                ie = {};
            tP(it + ",id,stagger,delay,duration,paused,scrollTrigger", function(t) {
                return ie[t] = 1
            });
            var ii = function(t) {
                function e(e, i, n, a) {
                    "number" == typeof i && (n.duration = i, i = n, n = null);
                    var o, h, u, l, c, d, _, f, p = t.call(this, a ? i : tG(i)) || this,
                        g = p.vars,
                        m = g.duration,
                        v = g.delay,
                        b = g.immediateRender,
                        w = g.stagger,
                        y = g.overwrite,
                        T = g.keyframes,
                        x = g.defaults,
                        S = g.scrollTrigger,
                        A = g.yoyoEase,
                        R = i.parent || P,
                        L = (K(e) || $(e) ? V(e[0]) : "length" in i) ? [e] : eh(e);
                    if (p._targets = L.length ? tE(L) : tl("GSAP target " + e + " not found. https://gsap.com", !k.nullTargetWarn) || [], p._ptLookup = [], p._overwrite = y, T || w || Q(m) || Q(v)) {
                        if (i = p.vars, (o = p.timeline = new ez({
                                data: "nested",
                                defaults: x || {},
                                targets: R && "nested" === R.data ? R.vars.targets : L
                            })).kill(), o.parent = o._dp = r(p), o._start = 0, w || Q(m) || Q(v)) {
                            if (l = L.length, _ = w && ec(w), W(w))
                                for (c in w) ~it.indexOf(c) && (f || (f = {}), f[c] = w[c]);
                            for (h = 0; h < l; h++)(u = tH(i, ie)).stagger = 0, A && (u.yoyoEase = A), f && tB(u, f), d = L[h], u.duration = +e8(m, r(p), h, d, L), u.delay = (+e8(v, r(p), h, d, L) || 0) - p._delay, !w && 1 === l && u.delay && (p._delay = v = u.delay, p._start += v, u.delay = 0), o.to(d, u, _ ? _(h, d, L) : 0), o._ease = eM.none;
                            o.duration() ? m = v = 0 : p.timeline = 0
                        } else if (T) {
                            tG(tN(o.vars.defaults, {
                                ease: "none"
                            })), o._ease = eG(T.ease || i.ease || "none");
                            var C, I, D, M = 0;
                            if (K(T)) T.forEach(function(t) {
                                return o.to(L, t, ">")
                            }), o.duration();
                            else {
                                for (c in u = {}, T) "ease" === c || "easeEach" === c || e9(c, T[c], u, T.easeEach);
                                for (c in u)
                                    for (h = 0, C = u[c].sort(function(t, e) {
                                            return t.t - e.t
                                        }), M = 0; h < C.length; h++)(D = {
                                        ease: (I = C[h]).e,
                                        duration: (I.t - (h ? C[h - 1].t : 0)) / 100 * m
                                    })[c] = I.v, o.to(L, D, M), M += D.duration;
                                o.duration() < m && o.to({}, {
                                    duration: m - o.duration()
                                })
                            }
                        }
                        m || p.duration(m = o.duration())
                    } else p.timeline = 0;
                    return !0 !== y || E || (eZ = r(p), P.killTweensOf(L), eZ = 0), t1(R, r(p), n), i.reversed && p.reverse(), i.paused && p.paused(!0), (b || !m && !T && p._start === tL(R._time) && z(b) && function t(e) {
                        return !e || e._ts && t(e.parent)
                    }(r(p)) && "nested" !== R.data) && (p._tTime = -1e-8, p.render(Math.max(0, -v) || 0)), S && t2(r(p), S), p
                }
                n(e, t);
                var i = e.prototype;
                return i.render = function(t, e, i) {
                    var r, n, a, o, h, u, l, c, d, _ = this._time,
                        f = this._tDur,
                        p = this._dur,
                        g = t < 0,
                        m = t > f - 1e-8 && !g ? f : t < 1e-8 ? 0 : t;
                    if (p) {
                        if (m !== this._tTime || !t || i || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== g || this._lazy) {
                            if (r = m, c = this.timeline, this._repeat) {
                                if (o = p + this._rDelay, this._repeat < -1 && g) return this.totalTime(100 * o + t, e, i);
                                if (r = tL(m % o), m === f ? (a = this._repeat, r = p) : (a = ~~(h = tL(m / o))) && a === h ? (r = p, a--) : r > p && (r = p), (u = this._yoyo && 1 & a) && (d = this._yEase, r = p - r), h = tQ(this._tTime, o), r === _ && !i && this._initted && a === h) return this._tTime = m, this;
                                a !== h && (c && this._yEase && eH(c, u), this.vars.repeatRefresh && !u && !this._lock && r !== o && this._initted && (this._lock = i = 1, this.render(tL(o * a), !0).invalidate()._lock = 0))
                            }
                            if (!this._initted) {
                                if (t5(this, g ? t : r, i, e, m)) return this._tTime = 0, this;
                                if (_ !== this._time && !(i && this.vars.repeatRefresh && a !== h)) return this;
                                if (p !== this._dur) return this.render(t, e, i)
                            }
                            if (this._tTime = m, this._time = r, !this._act && this._ts && (this._act = 1, this._lazy = 0), this.ratio = l = (d || this._ease)(r / p), this._from && (this.ratio = l = 1 - l), !_ && m && !e && !h && (eb(this, "onStart"), this._tTime !== m)) return this;
                            for (n = this._pt; n;) n.r(l, n.d), n = n._next;
                            c && c.render(t < 0 ? t : c._dur * c._ease(r / this._dur), e, i) || this._startAt && (this._zTime = t), this._onUpdate && !e && (g && tz(this, t, e, i), eb(this, "onUpdate")), this._repeat && a !== h && this.vars.onRepeat && !e && this.parent && eb(this, "onRepeat"), (m === this._tDur || !m) && this._tTime === m && (g && !this._onUpdate && tz(this, t, !0, !0), (t || !p) && (m === this._tDur && this._ts > 0 || !m && this._ts < 0) && tV(this, 1), !e && !(g && !_) && (m || _ || u) && (eb(this, m === f ? "onComplete" : "onReverseComplete", !0), this._prom && !(m < f && this.timeScale() > 0) && this._prom()))
                        }
                    } else t6(this, t, e, i);
                    return this
                }, i.targets = function() {
                    return this._targets
                }, i.invalidate = function(e) {
                    return e && this.vars.runBackwards || (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(e), t.prototype.invalidate.call(this, e)
                }, i.resetTo = function(t, e, i, r, n) {
                    O || eI.wake(), this._ts || this.play();
                    var a = Math.min(this._dur, (this._dp._time - this._start) * this._ts);
                    return (this._initted || e4(this, a), e6(this, t, e, i, r, this._ease(a / this._dur), a, n)) ? this.resetTo(t, e, i, r, 1) : (tZ(this, 0), this.parent || tY(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0))
                }, i.kill = function(t, e) {
                    if (void 0 === e && (e = "all"), !t && (!e || "all" === e)) return this._lazy = this._pt = 0, this.parent ? ew(this) : this.scrollTrigger && this.scrollTrigger.kill(!!S), this;
                    if (this.timeline) {
                        var i = this.timeline.totalDuration();
                        return this.timeline.killTweensOf(t, e, eZ && !0 !== eZ.vars.overwrite)._first || ew(this), this.parent && i !== this.timeline.totalDuration() && t9(this, this._dur * this.timeline._tDur / i, 0, 1), this
                    }
                    var r, n, a, o, h, u, l, c = this._targets,
                        d = t ? eh(t) : c,
                        _ = this._ptLookup,
                        f = this._pt;
                    if ((!e || "all" === e) && tX(c, d)) return "all" === e && (this._pt = 0), ew(this);
                    for (r = this._op = this._op || [], "all" !== e && (Y(e) && (h = {}, tP(e, function(t) {
                            return h[t] = 1
                        }), e = h), e = e7(c, e)), l = c.length; l--;)
                        if (~d.indexOf(c[l]))
                            for (h in n = _[l], "all" === e ? (r[l] = e, o = n, a = {}) : (a = r[l] = r[l] || {}, o = e), o)(u = n && n[h]) && ("kill" in u.d && !0 !== u.d.kill(h) || tj(this, u, "_pt"), delete n[h]), "all" !== a && (a[h] = 1);
                    return this._initted && !this._pt && f && ew(this), this
                }, e.to = function(t, i) {
                    return new e(t, i, arguments[2])
                }, e.from = function(t, e) {
                    return ei(1, arguments)
                }, e.delayedCall = function(t, i, r, n) {
                    return new e(i, 0, {
                        immediateRender: !1,
                        lazy: !1,
                        overwrite: !1,
                        delay: t,
                        onComplete: i,
                        onReverseComplete: i,
                        onCompleteParams: r,
                        onReverseCompleteParams: r,
                        callbackScope: n
                    })
                }, e.fromTo = function(t, e, i) {
                    return ei(2, arguments)
                }, e.set = function(t, i) {
                    return i.duration = 0, i.repeatDelay || (i.repeat = 0), new e(t, i)
                }, e.killTweensOf = function(t, e, i) {
                    return P.killTweensOf(t, e, i)
                }, e
            }(eW);
            tN(ii.prototype, {
                _targets: [],
                _lazy: 0,
                _startAt: 0,
                _op: 0,
                _onInit: 0
            }), tP("staggerTo,staggerFrom,staggerFromTo", function(t) {
                ii[t] = function() {
                    var e = new ez,
                        i = ea.call(arguments, 0);
                    return i.splice("staggerFromTo" === t ? 5 : 4, 0, 0), e[t].apply(e, i)
                }
            });
            var ir = function(t, e, i) {
                    return t[e] = i
                },
                is = function(t, e, i) {
                    return t[e](i)
                },
                ia = function(t, e, i, r) {
                    return t[e](r.fp, i)
                },
                io = function(t, e, i) {
                    return t.setAttribute(e, i)
                },
                ih = function(t, e) {
                    return j(t[e]) ? is : q(t[e]) && t.setAttribute ? io : ir
                },
                iu = function(t, e) {
                    return e.set(e.t, e.p, Math.round((e.s + e.c * t) * 1e6) / 1e6, e)
                },
                il = function(t, e) {
                    return e.set(e.t, e.p, !!(e.s + e.c * t), e)
                },
                ic = function(t, e) {
                    var i = e._pt,
                        r = "";
                    if (!t && e.b) r = e.b;
                    else if (1 === t && e.e) r = e.e;
                    else {
                        for (; i;) r = i.p + (i.m ? i.m(i.s + i.c * t) : Math.round((i.s + i.c * t) * 1e4) / 1e4) + r, i = i._next;
                        r += e.c
                    }
                    e.set(e.t, e.p, r, e)
                },
                id = function(t, e) {
                    for (var i = e._pt; i;) i.r(t, i.d), i = i._next
                },
                i_ = function(t, e, i, r) {
                    for (var n, a = this._pt; a;) n = a._next, a.p === r && a.modifier(t, e, i), a = n
                },
                ip = function(t) {
                    for (var e, i, r = this._pt; r;) i = r._next, (r.p !== t || r.op) && r.op !== t ? r.dep || (e = 1) : tj(this, r, "_pt"), r = i;
                    return !e
                },
                ig = function(t, e, i, r) {
                    r.mSet(t, e, r.m.call(r.tween, i, r.mt), r)
                },
                im = function(t) {
                    for (var e, i, r, n, a = t._pt; a;) {
                        for (e = a._next, i = r; i && i.pr > a.pr;) i = i._next;
                        (a._prev = i ? i._prev : n) ? a._prev._next = a: r = a, (a._next = i) ? i._prev = a : n = a, a = e
                    }
                    t._pt = r
                },
                iv = function() {
                    function t(t, e, i, r, n, a, o, h, u) {
                        this.t = e, this.s = r, this.c = n, this.p = i, this.r = a || iu, this.d = o || this, this.set = h || ir, this.pr = u || 0, this._next = t, t && (t._prev = this)
                    }
                    return t.prototype.modifier = function(t, e, i) {
                        this.mSet = this.mSet || this.set, this.set = ig, this.m = t, this.mt = i, this.tween = e
                    }, t
                }();
            tP(tx + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger", function(t) {
                return tg[t] = 1
            }), ta.TweenMax = ta.TweenLite = ii, ta.TimelineLite = ta.TimelineMax = ez, P = new ez({
                sortChildren: !1,
                defaults: F,
                autoRemoveChildren: !0,
                id: "root",
                smoothChildTiming: !0
            }), k.stringFilter = eC;
            var ib = [],
                iw = {},
                iy = [],
                iT = 0,
                ix = 0,
                iE = function(t) {
                    return (iw[t] || iy).map(function(t) {
                        return t()
                    })
                },
                iS = function() {
                    var t = Date.now(),
                        e = [];
                    t - iT > 2 && (iE("matchMediaInit"), ib.forEach(function(t) {
                        var i, r, n, a, o = t.queries,
                            h = t.conditions;
                        for (r in o)(i = R.matchMedia(o[r]).matches) && (n = 1), i !== h[r] && (h[r] = i, a = 1);
                        a && (t.revert(), n && e.push(t))
                    }), iE("matchMediaRevert"), e.forEach(function(t) {
                        return t.onMatch(t, function(e) {
                            return t.add(null, e)
                        })
                    }), iT = t, iE("matchMedia"))
                },
                iA = function() {
                    function t(t, e) {
                        this.selector = e && eu(e), this.data = [], this._r = [], this.isReverted = !1, this.id = ix++, t && this.add(t)
                    }
                    var e = t.prototype;
                    return e.add = function(t, e, i) {
                        j(t) && (i = e, e = t, t = j);
                        var r = this,
                            n = function() {
                                var t, n = A,
                                    a = r.selector;
                                return n && n !== r && n.data.push(r), i && (r.selector = eu(i)), A = r, t = e.apply(r, arguments), j(t) && r._r.push(t), A = n, r.selector = a, r.isReverted = !1, t
                            };
                        return r.last = n, t === j ? n(r, function(t) {
                            return r.add(null, t)
                        }) : t ? r[t] = n : n
                    }, e.ignore = function(t) {
                        var e = A;
                        A = null, t(this), A = e
                    }, e.getTweens = function() {
                        var e = [];
                        return this.data.forEach(function(i) {
                            return i instanceof t ? e.push.apply(e, i.getTweens()) : i instanceof ii && !(i.parent && "nested" === i.parent.data) && e.push(i)
                        }), e
                    }, e.clear = function() {
                        this._r.length = this.data.length = 0
                    }, e.kill = function(t, e) {
                        var i = this;
                        if (t) {
                            for (var r, n = i.getTweens(), a = i.data.length; a--;) "isFlip" === (r = i.data[a]).data && (r.revert(), r.getChildren(!0, !0, !1).forEach(function(t) {
                                return n.splice(n.indexOf(t), 1)
                            }));
                            for (n.map(function(t) {
                                    return {
                                        g: t._dur || t._delay || t._sat && !t._sat.vars.immediateRender ? t.globalTime(0) : -1 / 0,
                                        t: t
                                    }
                                }).sort(function(t, e) {
                                    return e.g - t.g || -1 / 0
                                }).forEach(function(e) {
                                    return e.t.revert(t)
                                }), a = i.data.length; a--;)(r = i.data[a]) instanceof ez ? "nested" !== r.data && (r.scrollTrigger && r.scrollTrigger.revert(), r.kill()) : r instanceof ii || !r.revert || r.revert(t);
                            i._r.forEach(function(e) {
                                return e(t, i)
                            }), i.isReverted = !0
                        } else this.data.forEach(function(t) {
                            return t.kill && t.kill()
                        });
                        if (this.clear(), e)
                            for (var o = ib.length; o--;) ib[o].id === this.id && ib.splice(o, 1)
                    }, e.revert = function(t) {
                        this.kill(t || {})
                    }, t
                }(),
                iP = function() {
                    function t(t) {
                        this.contexts = [], this.scope = t, A && A.data.push(this)
                    }
                    var e = t.prototype;
                    return e.add = function(t, e, i) {
                        W(t) || (t = {
                            matches: t
                        });
                        var r, n, a, o = new iA(0, i || this.scope),
                            h = o.conditions = {};
                        for (n in A && !o.selector && (o.selector = A.selector), this.contexts.push(o), e = o.add("onMatch", e), o.queries = t, t) "all" === n ? a = 1 : (r = R.matchMedia(t[n])) && (0 > ib.indexOf(o) && ib.push(o), (h[n] = r.matches) && (a = 1), r.addListener ? r.addListener(iS) : r.addEventListener("change", iS));
                        return a && e(o, function(t) {
                            return o.add(null, t)
                        }), this
                    }, e.revert = function(t) {
                        this.kill(t || {})
                    }, e.kill = function(t) {
                        this.contexts.forEach(function(e) {
                            return e.kill(t, !0)
                        })
                    }, t
                }(),
                iR = {
                    registerPlugin: function() {
                        for (var t = arguments.length, e = Array(t), i = 0; i < t; i++) e[i] = arguments[i];
                        e.forEach(function(t) {
                            return eT(t)
                        })
                    },
                    timeline: function(t) {
                        return new ez(t)
                    },
                    getTweensOf: function(t, e) {
                        return P.getTweensOf(t, e)
                    },
                    getProperty: function(t, e, i, r) {
                        Y(t) && (t = eh(t)[0]);
                        var n = tS(t || {}).get,
                            a = i ? tF : tk;
                        return "native" === i && (i = ""), t ? e ? a((tb[e] && tb[e].get || n)(t, e, i, r)) : function(e, i, r) {
                            return a((tb[e] && tb[e].get || n)(t, e, i, r))
                        } : t
                    },
                    quickSetter: function(t, e, i) {
                        if ((t = eh(t)).length > 1) {
                            var r = t.map(function(t) {
                                    return iD.quickSetter(t, e, i)
                                }),
                                n = r.length;
                            return function(t) {
                                for (var e = n; e--;) r[e](t)
                            }
                        }
                        t = t[0] || {};
                        var a = tb[e],
                            o = tS(t),
                            h = o.harness && (o.harness.aliases || {})[e] || e,
                            u = a ? function(e) {
                                var r = new a;
                                M._pt = 0, r.init(t, i ? e + i : e, M, 0, [t]), r.render(1, r), M._pt && id(1, M)
                            } : o.set(t, h);
                        return a ? u : function(e) {
                            return u(t, h, i ? e + i : e, o, 1)
                        }
                    },
                    quickTo: function(t, e, i) {
                        var r, n = iD.to(t, tN(((r = {})[e] = "+=0.1", r.paused = !0, r.stagger = 0, r), i || {})),
                            a = function(t, i, r) {
                                return n.resetTo(e, t, i, r)
                            };
                        return a.tween = n, a
                    },
                    isTweening: function(t) {
                        return P.getTweensOf(t, !0).length > 0
                    },
                    defaults: function(t) {
                        return t && t.ease && (t.ease = eG(t.ease, F.ease)), tU(F, t || {})
                    },
                    config: function(t) {
                        return tU(k, t || {})
                    },
                    registerEffect: function(t) {
                        var e = t.name,
                            i = t.effect,
                            r = t.plugins,
                            n = t.defaults,
                            a = t.extendTimeline;
                        (r || "").split(",").forEach(function(t) {
                            return t && !tb[t] && !ta[t] && tl(e + " effect requires " + t + " plugin.")
                        }), tw[e] = function(t, e, r) {
                            return i(eh(t), tN(e || {}, n), r)
                        }, a && (ez.prototype[e] = function(t, i, r) {
                            return this.add(tw[e](t, W(i) ? i : (r = i) && {}, this), r)
                        })
                    },
                    registerEase: function(t, e) {
                        eM[t] = eG(e)
                    },
                    parseEase: function(t, e) {
                        return arguments.length ? eG(t, e) : eM
                    },
                    getById: function(t) {
                        return P.getById(t)
                    },
                    exportRoot: function(t, e) {
                        void 0 === t && (t = {});
                        var i, r, n = new ez(t);
                        for (n.smoothChildTiming = z(t.smoothChildTiming), P.remove(n), n._dp = 0, n._time = n._tTime = P._time, i = P._first; i;) r = i._next, (e || !(!i._dur && i instanceof ii && i.vars.onComplete === i._targets[0])) && t1(n, i, i._start - i._delay), i = r;
                        return t1(P, n, 0), n
                    },
                    context: function(t, e) {
                        return t ? new iA(t, e) : A
                    },
                    matchMedia: function(t) {
                        return new iP(t)
                    },
                    matchMediaRefresh: function() {
                        return ib.forEach(function(t) {
                            var e, i, r = t.conditions;
                            for (i in r) r[i] && (r[i] = !1, e = 1);
                            e && t.revert()
                        }) || iS()
                    },
                    addEventListener: function(t, e) {
                        var i = iw[t] || (iw[t] = []);
                        ~i.indexOf(e) || i.push(e)
                    },
                    removeEventListener: function(t, e) {
                        var i = iw[t],
                            r = i && i.indexOf(e);
                        r >= 0 && i.splice(r, 1)
                    },
                    utils: {
                        wrap: function t(e, i, r) {
                            var n = i - e;
                            return K(e) ? ep(e, t(0, e.length), i) : er(r, function(t) {
                                return (n + (t - e) % n) % n + e
                            })
                        },
                        wrapYoyo: function t(e, i, r) {
                            var n = i - e,
                                a = 2 * n;
                            return K(e) ? ep(e, t(0, e.length - 1), i) : er(r, function(t) {
                                return t = (a + (t - e) % a) % a || 0, e + (t > n ? a - t : t)
                            })
                        },
                        distribute: ec,
                        random: ef,
                        snap: e_,
                        normalize: function(t, e, i) {
                            return em(t, e, 0, 1, i)
                        },
                        getUnit: es,
                        clamp: function(t, e, i) {
                            return er(i, function(i) {
                                return en(t, e, i)
                            })
                        },
                        splitColor: eS,
                        toArray: eh,
                        selector: eu,
                        mapRange: em,
                        pipe: function() {
                            for (var t = arguments.length, e = Array(t), i = 0; i < t; i++) e[i] = arguments[i];
                            return function(t) {
                                return e.reduce(function(t, e) {
                                    return e(t)
                                }, t)
                            }
                        },
                        unitize: function(t, e) {
                            return function(i) {
                                return t(parseFloat(i)) + (e || es(i))
                            }
                        },
                        interpolate: function t(e, i, r, n) {
                            var a = isNaN(e + i) ? 0 : function(t) {
                                return (1 - t) * e + t * i
                            };
                            if (!a) {
                                var o, h, u, l, c, d = Y(e),
                                    _ = {};
                                if (!0 === r && (n = 1) && (r = null), d) e = {
                                    p: e
                                }, i = {
                                    p: i
                                };
                                else if (K(e) && !K(i)) {
                                    for (h = 1, u = [], c = (l = e.length) - 2; h < l; h++) u.push(t(e[h - 1], e[h]));
                                    l--, a = function(t) {
                                        var e = Math.min(c, ~~(t *= l));
                                        return u[e](t - e)
                                    }, r = i
                                } else n || (e = tB(K(e) ? [] : {}, e));
                                if (!u) {
                                    for (o in i) e2.call(_, e, o, "get", i[o]);
                                    a = function(t) {
                                        return id(t, _) || (d ? e.p : e)
                                    }
                                }
                            }
                            return er(r, a)
                        },
                        shuffle: el
                    },
                    install: th,
                    effects: tw,
                    ticker: eI,
                    updateRoot: ez.updateRoot,
                    plugins: tb,
                    globalTimeline: P,
                    core: {
                        PropTween: iv,
                        globals: tc,
                        Tween: ii,
                        Timeline: ez,
                        Animation: eW,
                        getCache: tS,
                        _removeLinkedListItem: tj,
                        reverting: function() {
                            return S
                        },
                        context: function(t) {
                            return t && A && (A.data.push(t), t._ctx = A), A
                        },
                        suppressOverwrites: function(t) {
                            return E = t
                        }
                    }
                };
            tP("to,from,fromTo,delayedCall,set,killTweensOf", function(t) {
                return iR[t] = ii[t]
            }), eI.add(ez.updateRoot), M = iR.to({}, {
                duration: 0
            });
            var iL = function(t, e) {
                    for (var i = t._pt; i && i.p !== e && i.op !== e && i.fp !== e;) i = i._next;
                    return i
                },
                iC = function(t, e) {
                    var i, r, n, a = t._targets;
                    for (i in e)
                        for (r = a.length; r--;)(n = t._ptLookup[r][i]) && (n = n.d) && (n._pt && (n = iL(n, i)), n && n.modifier && n.modifier(e[i], t, a[r], i))
                },
                iI = function(t, e) {
                    return {
                        name: t,
                        headless: 1,
                        rawVars: 1,
                        init: function(t, i, r) {
                            r._onInit = function(t) {
                                var r, n;
                                if (Y(i) && (r = {}, tP(i, function(t) {
                                        return r[t] = 1
                                    }), i = r), e) {
                                    for (n in r = {}, i) r[n] = e(i[n]);
                                    i = r
                                }
                                iC(t, i)
                            }
                        }
                    }
                },
                iD = iR.registerPlugin({
                    name: "attr",
                    init: function(t, e, i, r, n) {
                        var a, o, h;
                        for (a in this.tween = i, e) h = t.getAttribute(a) || "", (o = this.add(t, "setAttribute", (h || 0) + "", e[a], r, n, 0, 0, a)).op = a, o.b = h, this._props.push(a)
                    },
                    render: function(t, e) {
                        for (var i = e._pt; i;) S ? i.set(i.t, i.p, i.b, i) : i.r(t, i.d), i = i._next
                    }
                }, {
                    name: "endArray",
                    headless: 1,
                    init: function(t, e) {
                        for (var i = e.length; i--;) this.add(t, i, t[i] || 0, e[i], 0, 0, 0, 0, 0, 1)
                    }
                }, iI("roundProps", ed), iI("modifiers"), iI("snap", e_)) || iR;
            ii.version = ez.version = iD.version = "3.13.0", I = 1, J() && eD(), eM.Power0, eM.Power1, eM.Power2, eM.Power3, eM.Power4, eM.Linear, eM.Quad, eM.Cubic, eM.Quart, eM.Quint, eM.Strong, eM.Elastic, eM.Back, eM.SteppedEase, eM.Bounce, eM.Sine, eM.Expo, eM.Circ;
            var iM, iO, ik, iF, iN, iB, iU, iH = {},
                iG = 180 / Math.PI,
                iX = Math.PI / 180,
                iY = Math.atan2,
                ij = /([A-Z])/g,
                iV = /(left|right|width|margin|padding|x)/i,
                iq = /[\s,\(]\S/,
                iW = {
                    autoAlpha: "opacity,visibility",
                    scale: "scaleX,scaleY",
                    alpha: "opacity"
                },
                iz = function(t, e) {
                    return e.set(e.t, e.p, Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u, e)
                },
                iJ = function(t, e) {
                    return e.set(e.t, e.p, 1 === t ? e.e : Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u, e)
                },
                iQ = function(t, e) {
                    return e.set(e.t, e.p, t ? Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u : e.b, e)
                },
                i$ = function(t, e) {
                    var i = e.s + e.c * t;
                    e.set(e.t, e.p, ~~(i + (i < 0 ? -.5 : .5)) + e.u, e)
                },
                iK = function(t, e) {
                    return e.set(e.t, e.p, t ? e.e : e.b, e)
                },
                iZ = function(t, e) {
                    return e.set(e.t, e.p, 1 !== t ? e.b : e.e, e)
                },
                i0 = function(t, e, i) {
                    return t.style[e] = i
                },
                i1 = function(t, e, i) {
                    return t.style.setProperty(e, i)
                },
                i2 = function(t, e, i) {
                    return t._gsap[e] = i
                },
                i5 = function(t, e, i) {
                    return t._gsap.scaleX = t._gsap.scaleY = i
                },
                i3 = function(t, e, i, r, n) {
                    var a = t._gsap;
                    a.scaleX = a.scaleY = i, a.renderTransform(n, a)
                },
                i4 = function(t, e, i, r, n) {
                    var a = t._gsap;
                    a[e] = i, a.renderTransform(n, a)
                },
                i6 = "transform",
                i7 = i6 + "Origin",
                i9 = function t(e, i) {
                    var r = this,
                        n = this.target,
                        a = n.style,
                        o = n._gsap;
                    if (e in iH && a) {
                        if (this.tfm = this.tfm || {}, "transform" === e) return iW.transform.split(",").forEach(function(e) {
                            return t.call(r, e, i)
                        });
                        if (~(e = iW[e] || e).indexOf(",") ? e.split(",").forEach(function(t) {
                                return r.tfm[t] = rg(n, t)
                            }) : this.tfm[e] = o.x ? o[e] : rg(n, e), e === i7 && (this.tfm.zOrigin = o.zOrigin), this.props.indexOf(i6) >= 0) return;
                        o.svg && (this.svgo = n.getAttribute("data-svg-origin"), this.props.push(i7, i, "")), e = i6
                    }(a || i) && this.props.push(e, i, a[e])
                },
                i8 = function(t) {
                    t.translate && (t.removeProperty("translate"), t.removeProperty("scale"), t.removeProperty("rotate"))
                },
                rt = function() {
                    var t, e, i = this.props,
                        r = this.target,
                        n = r.style,
                        a = r._gsap;
                    for (t = 0; t < i.length; t += 3) i[t + 1] ? 2 === i[t + 1] ? r[i[t]](i[t + 2]) : r[i[t]] = i[t + 2] : i[t + 2] ? n[i[t]] = i[t + 2] : n.removeProperty("--" === i[t].substr(0, 2) ? i[t] : i[t].replace(ij, "-$1").toLowerCase());
                    if (this.tfm) {
                        for (e in this.tfm) a[e] = this.tfm[e];
                        a.svg && (a.renderTransform(), r.setAttribute("data-svg-origin", this.svgo || "")), (t = iB()) && t.isStart || n[i6] || (i8(n), a.zOrigin && n[i7] && (n[i7] += " " + a.zOrigin + "px", a.zOrigin = 0, a.renderTransform()), a.uncache = 1)
                    }
                },
                re = function(t, e) {
                    var i = {
                        target: t,
                        props: [],
                        revert: rt,
                        save: i9
                    };
                    return t._gsap || iD.core.getCache(t), e && t.style && t.nodeType && e.split(",").forEach(function(t) {
                        return i.save(t)
                    }), i
                },
                ri = function(t, e) {
                    var i = iM.createElementNS ? iM.createElementNS((e || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), t) : iM.createElement(t);
                    return i && i.style ? i : iM.createElement(t)
                },
                rr = function t(e, i, r) {
                    var n = getComputedStyle(e);
                    return n[i] || n.getPropertyValue(i.replace(ij, "-$1").toLowerCase()) || n.getPropertyValue(i) || !r && t(e, rs(i) || i, 1) || ""
                },
                rn = "O,Moz,ms,Ms,Webkit".split(","),
                rs = function(t, e, i) {
                    var r = (e || iF).style,
                        n = 5;
                    if (t in r && !i) return t;
                    for (t = t.charAt(0).toUpperCase() + t.substr(1); n-- && !(rn[n] + t in r););
                    return n < 0 ? null : (3 === n ? "ms" : n >= 0 ? rn[n] : "") + t
                },
                ra = function() {
                    "undefined" != typeof window && window.document && (iO = (iM = window.document).documentElement, iF = ri("div") || {
                        style: {}
                    }, ri("div"), i7 = (i6 = rs(i6)) + "Origin", iF.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", iU = !!rs("perspective"), iB = iD.core.reverting, ik = 1)
                },
                ro = function(t) {
                    var e, i = t.ownerSVGElement,
                        r = ri("svg", i && i.getAttribute("xmlns") || "http://www.w3.org/2000/svg"),
                        n = t.cloneNode(!0);
                    n.style.display = "block", r.appendChild(n), iO.appendChild(r);
                    try {
                        e = n.getBBox()
                    } catch (t) {}
                    return r.removeChild(n), iO.removeChild(r), e
                },
                rh = function(t, e) {
                    for (var i = e.length; i--;)
                        if (t.hasAttribute(e[i])) return t.getAttribute(e[i])
                },
                ru = function(t) {
                    var e, i;
                    try {
                        e = t.getBBox()
                    } catch (r) {
                        e = ro(t), i = 1
                    }
                    return e && (e.width || e.height) || i || (e = ro(t)), !e || e.width || e.x || e.y ? e : {
                        x: +rh(t, ["x", "cx", "x1"]) || 0,
                        y: +rh(t, ["y", "cy", "y1"]) || 0,
                        width: 0,
                        height: 0
                    }
                },
                rl = function(t) {
                    return !!(t.getCTM && (!t.parentNode || t.ownerSVGElement) && ru(t))
                },
                rc = function(t, e) {
                    if (e) {
                        var i, r = t.style;
                        e in iH && e !== i7 && (e = i6), r.removeProperty ? (("ms" === (i = e.substr(0, 2)) || "webkit" === e.substr(0, 6)) && (e = "-" + e), r.removeProperty("--" === i ? e : e.replace(ij, "-$1").toLowerCase())) : r.removeAttribute(e)
                    }
                },
                rd = function(t, e, i, r, n, a) {
                    var o = new iv(t._pt, e, i, 0, 1, a ? iZ : iK);
                    return t._pt = o, o.b = r, o.e = n, t._props.push(i), o
                },
                r_ = {
                    deg: 1,
                    rad: 1,
                    turn: 1
                },
                rf = {
                    grid: 1,
                    flex: 1
                },
                rp = function t(e, i, r, n) {
                    var a, o, h, u, l = parseFloat(r) || 0,
                        c = (r + "").trim().substr((l + "").length) || "px",
                        d = iF.style,
                        _ = iV.test(i),
                        f = "svg" === e.tagName.toLowerCase(),
                        p = (f ? "client" : "offset") + (_ ? "Width" : "Height"),
                        g = "px" === n,
                        m = "%" === n;
                    if (n === c || !l || r_[n] || r_[c]) return l;
                    if ("px" === c || g || (l = t(e, i, r, "px")), u = e.getCTM && rl(e), (m || "%" === c) && (iH[i] || ~i.indexOf("adius"))) return a = u ? e.getBBox()[_ ? "width" : "height"] : e[p], tR(m ? l / a * 100 : l / 100 * a);
                    if (d[_ ? "width" : "height"] = 100 + (g ? c : n), o = "rem" !== n && ~i.indexOf("adius") || "em" === n && e.appendChild && !f ? e : e.parentNode, u && (o = (e.ownerSVGElement || {}).parentNode), o && o !== iM && o.appendChild || (o = iM.body), (h = o._gsap) && m && h.width && _ && h.time === eI.time && !h.uncache) return tR(l / h.width * 100);
                    if (m && ("height" === i || "width" === i)) {
                        var v = e.style[i];
                        e.style[i] = 100 + n, a = e[p], v ? e.style[i] = v : rc(e, i)
                    } else(m || "%" === c) && !rf[rr(o, "display")] && (d.position = rr(e, "position")), o === e && (d.position = "static"), o.appendChild(iF), a = iF[p], o.removeChild(iF), d.position = "absolute";
                    return _ && m && ((h = tS(o)).time = eI.time, h.width = o[p]), tR(g ? a * l / 100 : a && l ? 100 / a * l : 0)
                },
                rg = function(t, e, i, r) {
                    var n;
                    return ik || ra(), e in iW && "transform" !== e && ~(e = iW[e]).indexOf(",") && (e = e.split(",")[0]), iH[e] && "transform" !== e ? (n = rR(t, r), n = "transformOrigin" !== e ? n[e] : n.svg ? n.origin : rL(rr(t, i7)) + " " + n.zOrigin + "px") : (!(n = t.style[e]) || "auto" === n || r || ~(n + "").indexOf("calc(")) && (n = ry[e] && ry[e](t, e, i) || rr(t, e) || tA(t, e) || +("opacity" === e)), i && !~(n + "").trim().indexOf(" ") ? rp(t, e, n, i) + i : n
                },
                rm = function(t, e, i, r) {
                    if (!i || "none" === i) {
                        var n = rs(e, t, 1),
                            a = n && rr(t, n, 1);
                        a && a !== i ? (e = n, i = a) : "borderColor" === e && (i = rr(t, "borderTopColor"))
                    }
                    var o, h, u, l, c, d, _, f, p, g, m, v = new iv(this._pt, t.style, e, 0, 1, ic),
                        b = 0,
                        w = 0;
                    if (v.b = i, v.e = r, i += "", "var(--" === (r += "").substring(0, 6) && (r = rr(t, r.substring(4, r.indexOf(")")))), "auto" === r && (d = t.style[e], t.style[e] = r, r = rr(t, e) || r, d ? t.style[e] = d : rc(t, e)), eC(o = [i, r]), i = o[0], r = o[1], u = i.match(te) || [], (r.match(te) || []).length) {
                        for (; h = te.exec(r);) _ = h[0], p = r.substring(b, h.index), c ? c = (c + 1) % 5 : ("rgba(" === p.substr(-5) || "hsla(" === p.substr(-5)) && (c = 1), _ !== (d = u[w++] || "") && (l = parseFloat(d) || 0, m = d.substr((l + "").length), "=" === _.charAt(1) && (_ = tC(l, _) + m), f = parseFloat(_), g = _.substr((f + "").length), b = te.lastIndex - g.length, g || (g = g || k.units[e] || m, b === r.length && (r += g, v.e += g)), m !== g && (l = rp(t, e, d, g) || 0), v._pt = {
                            _next: v._pt,
                            p: p || 1 === w ? p : ",",
                            s: l,
                            c: f - l,
                            m: c && c < 4 || "zIndex" === e ? Math.round : 0
                        });
                        v.c = b < r.length ? r.substring(b, r.length) : ""
                    } else v.r = "display" === e && "none" === r ? iZ : iK;
                    return tr.test(r) && (v.e = 0), this._pt = v, v
                },
                rv = {
                    top: "0%",
                    bottom: "100%",
                    left: "0%",
                    right: "100%",
                    center: "50%"
                },
                rb = function(t) {
                    var e = t.split(" "),
                        i = e[0],
                        r = e[1] || "50%";
                    return ("top" === i || "bottom" === i || "left" === r || "right" === r) && (t = i, i = r, r = t), e[0] = rv[i] || i, e[1] = rv[r] || r, e.join(" ")
                },
                rw = function(t, e) {
                    if (e.tween && e.tween._time === e.tween._dur) {
                        var i, r, n, a = e.t,
                            o = a.style,
                            h = e.u,
                            u = a._gsap;
                        if ("all" === h || !0 === h) o.cssText = "", r = 1;
                        else
                            for (n = (h = h.split(",")).length; --n > -1;) iH[i = h[n]] && (r = 1, i = "transformOrigin" === i ? i7 : i6), rc(a, i);
                        r && (rc(a, i6), u && (u.svg && a.removeAttribute("transform"), o.scale = o.rotate = o.translate = "none", rR(a, 1), u.uncache = 1, i8(o)))
                    }
                },
                ry = {
                    clearProps: function(t, e, i, r, n) {
                        if ("isFromStart" !== n.data) {
                            var a = t._pt = new iv(t._pt, e, i, 0, 0, rw);
                            return a.u = r, a.pr = -10, a.tween = n, t._props.push(i), 1
                        }
                    }
                },
                rT = [1, 0, 0, 1, 0, 0],
                rx = {},
                rE = function(t) {
                    return "matrix(1, 0, 0, 1, 0, 0)" === t || "none" === t || !t
                },
                rS = function(t) {
                    var e = rr(t, i6);
                    return rE(e) ? rT : e.substr(7).match(tt).map(tR)
                },
                rA = function(t, e) {
                    var i, r, n, a, o = t._gsap || tS(t),
                        h = t.style,
                        u = rS(t);
                    return o.svg && t.getAttribute("transform") ? "1,0,0,1,0,0" === (u = [(n = t.transform.baseVal.consolidate().matrix).a, n.b, n.c, n.d, n.e, n.f]).join(",") ? rT : u : (u !== rT || t.offsetParent || t === iO || o.svg || (n = h.display, h.display = "block", (i = t.parentNode) && (t.offsetParent || t.getBoundingClientRect().width) || (a = 1, r = t.nextElementSibling, iO.appendChild(t)), u = rS(t), n ? h.display = n : rc(t, "display"), a && (r ? i.insertBefore(t, r) : i ? i.appendChild(t) : iO.removeChild(t))), e && u.length > 6 ? [u[0], u[1], u[4], u[5], u[12], u[13]] : u)
                },
                rP = function(t, e, i, r, n, a) {
                    var o, h, u, l, c = t._gsap,
                        d = n || rA(t, !0),
                        _ = c.xOrigin || 0,
                        f = c.yOrigin || 0,
                        p = c.xOffset || 0,
                        g = c.yOffset || 0,
                        m = d[0],
                        v = d[1],
                        b = d[2],
                        w = d[3],
                        y = d[4],
                        T = d[5],
                        x = e.split(" "),
                        E = parseFloat(x[0]) || 0,
                        S = parseFloat(x[1]) || 0;
                    i ? d !== rT && (h = m * w - v * b) && (u = w / h * E + -b / h * S + (b * T - w * y) / h, l = -v / h * E + m / h * S - (m * T - v * y) / h, E = u, S = l) : (E = (o = ru(t)).x + (~x[0].indexOf("%") ? E / 100 * o.width : E), S = o.y + (~(x[1] || x[0]).indexOf("%") ? S / 100 * o.height : S)), r || !1 !== r && c.smooth ? (c.xOffset = p + ((y = E - _) * m + (T = S - f) * b) - y, c.yOffset = g + (y * v + T * w) - T) : c.xOffset = c.yOffset = 0, c.xOrigin = E, c.yOrigin = S, c.smooth = !!r, c.origin = e, c.originIsAbsolute = !!i, t.style[i7] = "0px 0px", a && (rd(a, c, "xOrigin", _, E), rd(a, c, "yOrigin", f, S), rd(a, c, "xOffset", p, c.xOffset), rd(a, c, "yOffset", g, c.yOffset)), t.setAttribute("data-svg-origin", E + " " + S)
                },
                rR = function(t, e) {
                    var i = t._gsap || new eq(t);
                    if ("x" in i && !e && !i.uncache) return i;
                    var r, n, a, o, h, u, l, c, d, _, f, p, g, m, v, b, w, y, T, x, E, S, A, P, R, L, C, I, D, M, O, F, N = t.style,
                        B = i.scaleX < 0,
                        U = getComputedStyle(t),
                        H = rr(t, i7) || "0";
                    return r = n = a = u = l = c = d = _ = f = 0, o = h = 1, i.svg = !!(t.getCTM && rl(t)), U.translate && (("none" !== U.translate || "none" !== U.scale || "none" !== U.rotate) && (N[i6] = ("none" !== U.translate ? "translate3d(" + (U.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + ("none" !== U.rotate ? "rotate(" + U.rotate + ") " : "") + ("none" !== U.scale ? "scale(" + U.scale.split(" ").join(",") + ") " : "") + ("none" !== U[i6] ? U[i6] : "")), N.scale = N.rotate = N.translate = "none"), m = rA(t, i.svg), i.svg && (i.uncache ? (R = t.getBBox(), H = i.xOrigin - R.x + "px " + (i.yOrigin - R.y) + "px", P = "") : P = !e && t.getAttribute("data-svg-origin"), rP(t, P || H, !!P || i.originIsAbsolute, !1 !== i.smooth, m)), p = i.xOrigin || 0, g = i.yOrigin || 0, m !== rT && (y = m[0], T = m[1], x = m[2], E = m[3], r = S = m[4], n = A = m[5], 6 === m.length ? (o = Math.sqrt(y * y + T * T), h = Math.sqrt(E * E + x * x), u = y || T ? iY(T, y) * iG : 0, (d = x || E ? iY(x, E) * iG + u : 0) && (h *= Math.abs(Math.cos(d * iX))), i.svg && (r -= p - (p * y + g * x), n -= g - (p * T + g * E))) : (F = m[6], M = m[7], C = m[8], I = m[9], D = m[10], O = m[11], r = m[12], n = m[13], a = m[14], l = (v = iY(F, D)) * iG, v && (P = S * (b = Math.cos(-v)) + C * (w = Math.sin(-v)), R = A * b + I * w, L = F * b + D * w, C = -(S * w) + C * b, I = -(A * w) + I * b, D = -(F * w) + D * b, O = -(M * w) + O * b, S = P, A = R, F = L), c = (v = iY(-x, D)) * iG, v && (P = y * (b = Math.cos(-v)) - C * (w = Math.sin(-v)), R = T * b - I * w, L = x * b - D * w, O = E * w + O * b, y = P, T = R, x = L), u = (v = iY(T, y)) * iG, v && (P = y * (b = Math.cos(v)) + T * (w = Math.sin(v)), R = S * b + A * w, T = T * b - y * w, A = A * b - S * w, y = P, S = R), l && Math.abs(l) + Math.abs(u) > 359.9 && (l = u = 0, c = 180 - c), o = tR(Math.sqrt(y * y + T * T + x * x)), h = tR(Math.sqrt(A * A + F * F)), d = Math.abs(v = iY(S, A)) > 2e-4 ? v * iG : 0, f = O ? 1 / (O < 0 ? -O : O) : 0), i.svg && (P = t.getAttribute("transform"), i.forceCSS = t.setAttribute("transform", "") || !rE(rr(t, i6)), P && t.setAttribute("transform", P))), Math.abs(d) > 90 && 270 > Math.abs(d) && (B ? (o *= -1, d += u <= 0 ? 180 : -180, u += u <= 0 ? 180 : -180) : (h *= -1, d += d <= 0 ? 180 : -180)), e = e || i.uncache, i.x = r - ((i.xPercent = r && (!e && i.xPercent || (Math.round(t.offsetWidth / 2) === Math.round(-r) ? -50 : 0))) ? t.offsetWidth * i.xPercent / 100 : 0) + "px", i.y = n - ((i.yPercent = n && (!e && i.yPercent || (Math.round(t.offsetHeight / 2) === Math.round(-n) ? -50 : 0))) ? t.offsetHeight * i.yPercent / 100 : 0) + "px", i.z = a + "px", i.scaleX = tR(o), i.scaleY = tR(h), i.rotation = tR(u) + "deg", i.rotationX = tR(l) + "deg", i.rotationY = tR(c) + "deg", i.skewX = d + "deg", i.skewY = _ + "deg", i.transformPerspective = f + "px", (i.zOrigin = parseFloat(H.split(" ")[2]) || !e && i.zOrigin || 0) && (N[i7] = rL(H)), i.xOffset = i.yOffset = 0, i.force3D = k.force3D, i.renderTransform = i.svg ? rO : iU ? rM : rI, i.uncache = 0, i
                },
                rL = function(t) {
                    return (t = t.split(" "))[0] + " " + t[1]
                },
                rC = function(t, e, i) {
                    var r = es(e);
                    return tR(parseFloat(e) + parseFloat(rp(t, "x", i + "px", r))) + r
                },
                rI = function(t, e) {
                    e.z = "0px", e.rotationY = e.rotationX = "0deg", e.force3D = 0, rM(t, e)
                },
                rD = "0deg",
                rM = function(t, e) {
                    var i = e || this,
                        r = i.xPercent,
                        n = i.yPercent,
                        a = i.x,
                        o = i.y,
                        h = i.z,
                        u = i.rotation,
                        l = i.rotationY,
                        c = i.rotationX,
                        d = i.skewX,
                        _ = i.skewY,
                        f = i.scaleX,
                        p = i.scaleY,
                        g = i.transformPerspective,
                        m = i.force3D,
                        v = i.target,
                        b = i.zOrigin,
                        w = "",
                        y = "auto" === m && t && 1 !== t || !0 === m;
                    if (b && (c !== rD || l !== rD)) {
                        var T, x = parseFloat(l) * iX,
                            E = Math.sin(x),
                            S = Math.cos(x);
                        a = rC(v, a, -(E * (T = Math.cos(x = parseFloat(c) * iX)) * b)), o = rC(v, o, -(-Math.sin(x) * b)), h = rC(v, h, -(S * T * b) + b)
                    }
                    "0px" !== g && (w += "perspective(" + g + ") "), (r || n) && (w += "translate(" + r + "%, " + n + "%) "), (y || "0px" !== a || "0px" !== o || "0px" !== h) && (w += "0px" !== h || y ? "translate3d(" + a + ", " + o + ", " + h + ") " : "translate(" + a + ", " + o + ") "), u !== rD && (w += "rotate(" + u + ") "), l !== rD && (w += "rotateY(" + l + ") "), c !== rD && (w += "rotateX(" + c + ") "), (d !== rD || _ !== rD) && (w += "skew(" + d + ", " + _ + ") "), (1 !== f || 1 !== p) && (w += "scale(" + f + ", " + p + ") "), v.style[i6] = w || "translate(0, 0)"
                },
                rO = function(t, e) {
                    var i, r, n, a, o, h = e || this,
                        u = h.xPercent,
                        l = h.yPercent,
                        c = h.x,
                        d = h.y,
                        _ = h.rotation,
                        f = h.skewX,
                        p = h.skewY,
                        g = h.scaleX,
                        m = h.scaleY,
                        v = h.target,
                        b = h.xOrigin,
                        w = h.yOrigin,
                        y = h.xOffset,
                        T = h.yOffset,
                        x = h.forceCSS,
                        E = parseFloat(c),
                        S = parseFloat(d);
                    _ = parseFloat(_), f = parseFloat(f), (p = parseFloat(p)) && (f += p = parseFloat(p), _ += p), _ || f ? (_ *= iX, f *= iX, i = Math.cos(_) * g, r = Math.sin(_) * g, n = -(Math.sin(_ - f) * m), a = Math.cos(_ - f) * m, f && (p *= iX, n *= o = Math.sqrt(1 + (o = Math.tan(f - p)) * o), a *= o, p && (i *= o = Math.sqrt(1 + (o = Math.tan(p)) * o), r *= o)), i = tR(i), r = tR(r), n = tR(n), a = tR(a)) : (i = g, a = m, r = n = 0), (E && !~(c + "").indexOf("px") || S && !~(d + "").indexOf("px")) && (E = rp(v, "x", c, "px"), S = rp(v, "y", d, "px")), (b || w || y || T) && (E = tR(E + b - (b * i + w * n) + y), S = tR(S + w - (b * r + w * a) + T)), (u || l) && (E = tR(E + u / 100 * (o = v.getBBox()).width), S = tR(S + l / 100 * o.height)), o = "matrix(" + i + "," + r + "," + n + "," + a + "," + E + "," + S + ")", v.setAttribute("transform", o), x && (v.style[i6] = o)
                },
                rk = function(t, e, i, r, n) {
                    var a, o, h = Y(n),
                        u = parseFloat(n) * (h && ~n.indexOf("rad") ? iG : 1) - r,
                        l = r + u + "deg";
                    return h && ("short" === (a = n.split("_")[1]) && (u %= 360) != u % 180 && (u += u < 0 ? 360 : -360), "cw" === a && u < 0 ? u = (u + 36e9) % 360 - 360 * ~~(u / 360) : "ccw" === a && u > 0 && (u = (u - 36e9) % 360 - 360 * ~~(u / 360))), t._pt = o = new iv(t._pt, e, i, r, u, iJ), o.e = l, o.u = "deg", t._props.push(i), o
                },
                rF = function(t, e) {
                    for (var i in e) t[i] = e[i];
                    return t
                },
                rN = function(t, e, i) {
                    var r, n, a, o, h, u, l, c = rF({}, i._gsap),
                        d = i.style;
                    for (n in c.svg ? (a = i.getAttribute("transform"), i.setAttribute("transform", ""), d[i6] = e, r = rR(i, 1), rc(i, i6), i.setAttribute("transform", a)) : (a = getComputedStyle(i)[i6], d[i6] = e, r = rR(i, 1), d[i6] = a), iH)(a = c[n]) !== (o = r[n]) && 0 > "perspective,force3D,transformOrigin,svgOrigin".indexOf(n) && (h = es(a) !== (l = es(o)) ? rp(i, n, a, l) : parseFloat(a), u = parseFloat(o), t._pt = new iv(t._pt, r, n, h, u - h, iz), t._pt.u = l || 0, t._props.push(n));
                    rF(r, c)
                };
            tP("padding,margin,Width,Radius", function(t, e) {
                var i = "Right",
                    r = "Bottom",
                    n = "Left",
                    a = (e < 3 ? ["Top", i, r, n] : ["Top" + n, "Top" + i, r + i, r + n]).map(function(i) {
                        return e < 2 ? t + i : "border" + i + t
                    });
                ry[e > 1 ? "border" + t : t] = function(t, e, i, r, n) {
                    var o, h;
                    if (arguments.length < 4) return 5 === (h = (o = a.map(function(e) {
                        return rg(t, e, i)
                    })).join(" ")).split(o[0]).length ? o[0] : h;
                    o = (r + "").split(" "), h = {}, a.forEach(function(t, e) {
                        return h[t] = o[e] = o[e] || o[(e - 1) / 2 | 0]
                    }), t.init(e, h, n)
                }
            });
            var rB = {
                name: "css",
                register: ra,
                targetTest: function(t) {
                    return t.style && t.nodeType
                },
                init: function(t, e, i, r, n) {
                    var a, o, h, u, l, c, d, _, f, p, g, m, v, b, w, y, T = this._props,
                        x = t.style,
                        E = i.vars.startAt;
                    for (d in ik || ra(), this.styles = this.styles || re(t), y = this.styles.props, this.tween = i, e)
                        if ("autoRound" !== d && (o = e[d], !(tb[d] && e3(d, e, i, r, t, n)))) {
                            if (l = typeof o, c = ry[d], "function" === l && (l = typeof(o = o.call(i, r, t, n))), "string" === l && ~o.indexOf("random(") && (o = eg(o)), c) c(this, t, d, o, i) && (w = 1);
                            else if ("--" === d.substr(0, 2)) a = (getComputedStyle(t).getPropertyValue(d) + "").trim(), o += "", eR.lastIndex = 0, eR.test(a) || (_ = es(a), f = es(o)), f ? _ !== f && (a = rp(t, d, a, f) + f) : _ && (o += _), this.add(x, "setProperty", a, o, r, n, 0, 0, d), T.push(d), y.push(d, 0, x[d]);
                            else if ("undefined" !== l) {
                                if (E && d in E ? (Y(a = "function" == typeof E[d] ? E[d].call(i, r, t, n) : E[d]) && ~a.indexOf("random(") && (a = eg(a)), es(a + "") || "auto" === a || (a += k.units[d] || es(rg(t, d)) || ""), "=" === (a + "").charAt(1) && (a = rg(t, d))) : a = rg(t, d), u = parseFloat(a), (p = "string" === l && "=" === o.charAt(1) && o.substr(0, 2)) && (o = o.substr(2)), h = parseFloat(o), d in iW && ("autoAlpha" === d && (1 === u && "hidden" === rg(t, "visibility") && h && (u = 0), y.push("visibility", 0, x.visibility), rd(this, x, "visibility", u ? "inherit" : "hidden", h ? "inherit" : "hidden", !h)), "scale" !== d && "transform" !== d && ~(d = iW[d]).indexOf(",") && (d = d.split(",")[0])), g = d in iH) {
                                    if (this.styles.save(d), "string" === l && "var(--" === o.substring(0, 6) && (h = parseFloat(o = rr(t, o.substring(4, o.indexOf(")"))))), m || ((v = t._gsap).renderTransform && !e.parseTransform || rR(t, e.parseTransform), b = !1 !== e.smoothOrigin && v.smooth, (m = this._pt = new iv(this._pt, x, i6, 0, 1, v.renderTransform, v, 0, -1)).dep = 1), "scale" === d) this._pt = new iv(this._pt, v, "scaleY", v.scaleY, (p ? tC(v.scaleY, p + h) : h) - v.scaleY || 0, iz), this._pt.u = 0, T.push("scaleY", d), d += "X";
                                    else if ("transformOrigin" === d) {
                                        y.push(i7, 0, x[i7]), o = rb(o), v.svg ? rP(t, o, 0, b, 0, this) : ((f = parseFloat(o.split(" ")[2]) || 0) !== v.zOrigin && rd(this, v, "zOrigin", v.zOrigin, f), rd(this, x, d, rL(a), rL(o)));
                                        continue
                                    } else if ("svgOrigin" === d) {
                                        rP(t, o, 1, b, 0, this);
                                        continue
                                    } else if (d in rx) {
                                        rk(this, v, d, u, p ? tC(u, p + o) : o);
                                        continue
                                    } else if ("smoothOrigin" === d) {
                                        rd(this, v, "smooth", v.smooth, o);
                                        continue
                                    } else if ("force3D" === d) {
                                        v[d] = o;
                                        continue
                                    } else if ("transform" === d) {
                                        rN(this, o, t);
                                        continue
                                    }
                                } else d in x || (d = rs(d) || d);
                                if (g || (h || 0 === h) && (u || 0 === u) && !iq.test(o) && d in x) _ = (a + "").substr((u + "").length), h || (h = 0), f = es(o) || (d in k.units ? k.units[d] : _), _ !== f && (u = rp(t, d, a, f)), this._pt = new iv(this._pt, g ? v : x, d, u, (p ? tC(u, p + h) : h) - u, !g && ("px" === f || "zIndex" === d) && !1 !== e.autoRound ? i$ : iz), this._pt.u = f || 0, _ !== f && "%" !== f && (this._pt.b = a, this._pt.r = iQ);
                                else if (d in x) rm.call(this, t, d, a, p ? p + o : o);
                                else if (d in t) this.add(t, d, a || t[d], p ? p + o : o, r, n);
                                else if ("parseTransform" !== d) {
                                    tu(d, o);
                                    continue
                                }
                                g || (d in x ? y.push(d, 0, x[d]) : "function" == typeof t[d] ? y.push(d, 2, t[d]()) : y.push(d, 1, a || t[d])), T.push(d)
                            }
                        } w && im(this)
                },
                render: function(t, e) {
                    if (e.tween._time || !iB())
                        for (var i = e._pt; i;) i.r(t, i.d), i = i._next;
                    else e.styles.revert()
                },
                get: rg,
                aliases: iW,
                getSetter: function(t, e, i) {
                    var r = iW[e];
                    return r && 0 > r.indexOf(",") && (e = r), e in iH && e !== i7 && (t._gsap.x || rg(t, "x")) ? i && iN === i ? "scale" === e ? i5 : i2 : (iN = i || {}, "scale" === e ? i3 : i4) : t.style && !q(t.style[e]) ? i0 : ~e.indexOf("-") ? i1 : ih(t, e)
                },
                core: {
                    _removeProperty: rc,
                    _getMatrix: rA
                }
            };
            iD.utils.checkPrefix = rs, iD.core.getStyleSaver = re, h = tP((a = "x,y,z,scale,scaleX,scaleY,xPercent,yPercent") + "," + (o = "rotation,rotationX,rotationY,skewX,skewY") + ",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", function(t) {
                iH[t] = 1
            }), tP(o, function(t) {
                k.units[t] = "deg", rx[t] = 1
            }), iW[h[13]] = a + "," + o, tP("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY", function(t) {
                var e = t.split(":");
                iW[e[1]] = h[e[0]]
            }), tP("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(t) {
                k.units[t] = "px"
            }), iD.registerPlugin(rB);
            var rU = iD.registerPlugin(rB) || iD;
            rU.core.Tween
        },
        412: function(t, e, i) {
            "use strict";

            function r(t, e, i) {
                return e in t ? Object.defineProperty(t, e, {
                    value: i,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = i, t
            }
            i.d(e, {
                _: () => r
            })
        },
        950: function(t, e, i) {
            "use strict";
            i.d(e, {
                M: () => tG
            });
            var r, n = "user-agent",
                a = "function",
                o = "undefined",
                h = "object",
                u = "string",
                l = "browser",
                c = "device",
                d = "engine",
                _ = "result",
                f = "name",
                p = "type",
                g = "vendor",
                m = "version",
                v = "architecture",
                b = "major",
                w = "model",
                y = "console",
                T = "mobile",
                x = "tablet",
                E = "smarttv",
                S = "wearable",
                A = "embedded",
                P = "inapp",
                R = "brands",
                L = "formFactors",
                C = "fullVersionList",
                I = "platform",
                D = "platformVersion",
                M = "bitness",
                O = "sec-ch-ua",
                k = O + "-full-version-list",
                F = O + "-arch",
                N = O + "-" + M,
                B = O + "-form-factors",
                U = O + "-" + T,
                H = O + "-" + w,
                G = O + "-" + I,
                X = G + "-version",
                Y = [R, C, T, w, I, D, v, L, M],
                j = "Amazon",
                V = "Apple",
                q = "ASUS",
                W = "BlackBerry",
                z = "Google",
                J = "Huawei",
                Q = "Lenovo",
                $ = "Honor",
                K = "Microsoft",
                Z = "Motorola",
                tt = "Nvidia",
                te = "OnePlus",
                ti = "OPPO",
                tr = "Samsung",
                tn = "Sharp",
                ts = "Sony",
                ta = "Xiaomi",
                to = "Zebra",
                th = "Chrome",
                tu = "Chromium",
                tl = "Chromecast",
                tc = "Firefox",
                td = "Opera",
                t_ = "Facebook",
                tf = "Sogou",
                tp = "Mobile ",
                tg = " Browser",
                tm = "Windows",
                tv = typeof window !== o && window.navigator ? window.navigator : void 0,
                tb = tv && tv.userAgentData ? tv.userAgentData : void 0,
                tw = function(t, e) {
                    var i = {},
                        r = e;
                    if (!tx(e))
                        for (var n in r = {}, e)
                            for (var a in e[n]) r[a] = e[n][a].concat(r[a] ? r[a] : []);
                    for (var o in t) i[o] = r[o] && r[o].length % 2 == 0 ? r[o].concat(t[o]) : t[o];
                    return i
                },
                ty = function(t) {
                    for (var e = {}, i = 0; i < t.length; i++) e[t[i].toUpperCase()] = t[i];
                    return e
                },
                tT = function(t, e) {
                    if (typeof t === h && t.length > 0) {
                        for (var i in t)
                            if (tA(t[i]) == tA(e)) return !0;
                        return !1
                    }
                    return !!tE(t) && -1 !== tA(e).indexOf(tA(t))
                },
                tx = function(t, e) {
                    for (var i in t) return /^(browser|cpu|device|engine|os)$/.test(i) || !!e && tx(t[i])
                },
                tE = function(t) {
                    return typeof t === u
                },
                tS = function(t) {
                    if (t) {
                        for (var e = [], i = tL(/\\?\"/g, t).split(","), r = 0; r < i.length; r++)
                            if (i[r].indexOf(";") > -1) {
                                var n = tI(i[r]).split(";v=");
                                e[r] = {
                                    brand: n[0],
                                    version: n[1]
                                }
                            } else e[r] = tI(i[r]);
                        return e
                    }
                },
                tA = function(t) {
                    return tE(t) ? t.toLowerCase() : t
                },
                tP = function(t) {
                    return tE(t) ? tL(/[^\d\.]/g, t).split(".")[0] : void 0
                },
                tR = function(t) {
                    for (var e in t) {
                        var i = t[e];
                        typeof i == h && 2 == i.length ? this[i[0]] = i[1] : this[i] = void 0
                    }
                    return this
                },
                tL = function(t, e) {
                    return tE(e) ? e.replace(t, "") : e
                },
                tC = function(t) {
                    return tL(/\\?\"/g, t)
                },
                tI = function(t, e) {
                    if (tE(t)) return t = tL(/^\s\s*/, t), typeof e === o ? t : t.substring(0, 500)
                },
                tD = function(t, e) {
                    if (t && e)
                        for (var i, r, n, o, u, l, c = 0; c < e.length && !u;) {
                            var d = e[c],
                                _ = e[c + 1];
                            for (i = r = 0; i < d.length && !u && d[i];)
                                if (u = d[i++].exec(t))
                                    for (n = 0; n < _.length; n++) l = u[++r], typeof(o = _[n]) === h && o.length > 0 ? 2 === o.length ? typeof o[1] == a ? this[o[0]] = o[1].call(this, l) : this[o[0]] = o[1] : 3 === o.length ? typeof o[1] !== a || o[1].exec && o[1].test ? this[o[0]] = l ? l.replace(o[1], o[2]) : void 0 : this[o[0]] = l ? o[1].call(this, l, o[2]) : void 0 : 4 === o.length && (this[o[0]] = l ? o[3].call(this, l.replace(o[1], o[2])) : void 0) : this[o] = l || void 0;
                            c += 2
                        }
                },
                tM = function(t, e) {
                    for (var i in e)
                        if (typeof e[i] === h && e[i].length > 0) {
                            for (var r = 0; r < e[i].length; r++)
                                if (tT(e[i][r], t)) return "?" === i ? void 0 : i
                        } else if (tT(e[i], t)) return "?" === i ? void 0 : i;
                    return e.hasOwnProperty("*") ? e["*"] : t
                },
                tO = {
                    ME: "4.90",
                    "NT 3.11": "NT3.51",
                    "NT 4.0": "NT4.0",
                    2e3: "NT 5.0",
                    XP: ["NT 5.1", "NT 5.2"],
                    Vista: "NT 6.0",
                    7: "NT 6.1",
                    8: "NT 6.2",
                    "8.1": "NT 6.3",
                    10: ["NT 6.4", "NT 10.0"],
                    RT: "ARM"
                },
                tk = {
                    embedded: "Automotive",
                    mobile: "Mobile",
                    tablet: ["Tablet", "EInk"],
                    smarttv: "TV",
                    wearable: "Watch",
                    xr: ["VR", "XR"],
                    "?": ["Desktop", "Unknown"],
                    "*": void 0
                },
                tF = {
                    browser: [
                        [/\b(?:crmo|crios)\/([\w\.]+)/i],
                        [m, [f, tp + "Chrome"]],
                        [/edg(?:e|ios|a)?\/([\w\.]+)/i],
                        [m, [f, "Edge"]],
                        [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
                        [f, m],
                        [/opios[\/ ]+([\w\.]+)/i],
                        [m, [f, td + " Mini"]],
                        [/\bop(?:rg)?x\/([\w\.]+)/i],
                        [m, [f, td + " GX"]],
                        [/\bopr\/([\w\.]+)/i],
                        [m, [f, td]],
                        [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
                        [m, [f, "Baidu"]],
                        [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
                        [m, [f, "Maxthon"]],
                        [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon|otter|dooble|(?:lg |qute)browser)\/([-\w\.]+)/i, /(heytap|ovi|115|surf)browser\/([\d\.]+)/i, /(ecosia|weibo)(?:__| \w+@)([\d\.]+)/i],
                        [f, m],
                        [/quark(?:pc)?\/([-\w\.]+)/i],
                        [m, [f, "Quark"]],
                        [/\bddg\/([\w\.]+)/i],
                        [m, [f, "DuckDuckGo"]],
                        [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
                        [m, [f, "UCBrowser"]],
                        [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
                        [m, [f, "WeChat"]],
                        [/konqueror\/([\w\.]+)/i],
                        [m, [f, "Konqueror"]],
                        [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
                        [m, [f, "IE"]],
                        [/ya(?:search)?browser\/([\w\.]+)/i],
                        [m, [f, "Yandex"]],
                        [/slbrowser\/([\w\.]+)/i],
                        [m, [f, "Smart " + Q + tg]],
                        [/(avast|avg)\/([\w\.]+)/i],
                        [
                            [f, /(.+)/, "$1 Secure" + tg], m
                        ],
                        [/\bfocus\/([\w\.]+)/i],
                        [m, [f, tc + " Focus"]],
                        [/\bopt\/([\w\.]+)/i],
                        [m, [f, td + " Touch"]],
                        [/coc_coc\w+\/([\w\.]+)/i],
                        [m, [f, "Coc Coc"]],
                        [/dolfin\/([\w\.]+)/i],
                        [m, [f, "Dolphin"]],
                        [/coast\/([\w\.]+)/i],
                        [m, [f, td + " Coast"]],
                        [/miuibrowser\/([\w\.]+)/i],
                        [m, [f, "MIUI" + tg]],
                        [/fxios\/([\w\.-]+)/i],
                        [m, [f, tp + tc]],
                        [/\bqihoobrowser\/?([\w\.]*)/i],
                        [m, [f, "360"]],
                        [/\b(qq)\/([\w\.]+)/i],
                        [
                            [f, /(.+)/, "$1Browser"], m
                        ],
                        [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
                        [
                            [f, /(.+)/, "$1" + tg], m
                        ],
                        [/samsungbrowser\/([\w\.]+)/i],
                        [m, [f, tr + " Internet"]],
                        [/metasr[\/ ]?([\d\.]+)/i],
                        [m, [f, tf + " Explorer"]],
                        [/(sogou)mo\w+\/([\d\.]+)/i],
                        [
                            [f, tf + " Mobile"], m
                        ],
                        [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
                        [f, m],
                        [/(lbbrowser|rekonq)/i],
                        [f],
                        [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
                        [m, f],
                        [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
                        [
                            [f, t_], m, [p, P]
                        ],
                        [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(instagram|snapchat)[\/ ]([-\w\.]+)/i],
                        [f, m, [p, P]],
                        [/\bgsa\/([\w\.]+) .*safari\//i],
                        [m, [f, "GSA"],
                            [p, P]
                        ],
                        [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
                        [m, [f, "TikTok"],
                            [p, P]
                        ],
                        [/\[(linkedin)app\]/i],
                        [f, [p, P]],
                        [/(chromium)[\/ ]([-\w\.]+)/i],
                        [f, m],
                        [/headlesschrome(?:\/([\w\.]+)| )/i],
                        [m, [f, th + " Headless"]],
                        [/ wv\).+(chrome)\/([\w\.]+)/i],
                        [
                            [f, th + " WebView"], m
                        ],
                        [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
                        [m, [f, "Android" + tg]],
                        [/chrome\/([\w\.]+) mobile/i],
                        [m, [f, tp + "Chrome"]],
                        [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
                        [f, m],
                        [/version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i],
                        [m, [f, tp + "Safari"]],
                        [/iphone .*mobile(?:\/\w+ | ?)safari/i],
                        [
                            [f, tp + "Safari"]
                        ],
                        [/version\/([\w\.\,]+) .*(safari)/i],
                        [m, f],
                        [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
                        [f, [m, "1"]],
                        [/(webkit|khtml)\/([\w\.]+)/i],
                        [f, m],
                        [/(?:mobile|tablet);.*(firefox)\/([\w\.-]+)/i],
                        [
                            [f, tp + tc], m
                        ],
                        [/(navigator|netscape\d?)\/([-\w\.]+)/i],
                        [
                            [f, "Netscape"], m
                        ],
                        [/(wolvic|librewolf)\/([\w\.]+)/i],
                        [f, m],
                        [/mobile vr; rv:([\w\.]+)\).+firefox/i],
                        [m, [f, tc + " Reality"]],
                        [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
                        [f, [m, /_/g, "."]],
                        [/(cobalt)\/([\w\.]+)/i],
                        [f, [m, /[^\d\.]+./, ""]]
                    ],
                    cpu: [
                        [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
                        [
                            [v, "amd64"]
                        ],
                        [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
                        [
                            [v, "ia32"]
                        ],
                        [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
                        [
                            [v, "arm64"]
                        ],
                        [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
                        [
                            [v, "armhf"]
                        ],
                        [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
                        [
                            [v, "arm"]
                        ],
                        [/((ppc|powerpc)(64)?)( mac|;|\))/i],
                        [
                            [v, /ower/, "", tA]
                        ],
                        [/ sun4\w[;\)]/i],
                        [
                            [v, "sparc"]
                        ],
                        [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
                        [
                            [v, tA]
                        ]
                    ],
                    device: [
                        [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
                        [w, [g, tr],
                            [p, x]
                        ],
                        [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
                        [w, [g, tr],
                            [p, T]
                        ],
                        [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
                        [w, [g, V],
                            [p, T]
                        ],
                        [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
                        [w, [g, V],
                            [p, x]
                        ],
                        [/(macintosh);/i],
                        [w, [g, V]],
                        [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
                        [w, [g, tn],
                            [p, T]
                        ],
                        [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
                        [w, [g, $],
                            [p, x]
                        ],
                        [/honor([-\w ]+)[;\)]/i],
                        [w, [g, $],
                            [p, T]
                        ],
                        [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
                        [w, [g, J],
                            [p, x]
                        ],
                        [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
                        [w, [g, J],
                            [p, T]
                        ],
                        [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
                        [
                            [w, /_/g, " "],
                            [g, ta],
                            [p, x]
                        ],
                        [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
                        [
                            [w, /_/g, " "],
                            [g, ta],
                            [p, T]
                        ],
                        [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
                        [w, [g, ti],
                            [p, T]
                        ],
                        [/\b(opd2(\d{3}a?))(?: bui|\))/i],
                        [w, [g, tM, {
                                OnePlus: ["304", "403", "203"],
                                "*": ti
                            }],
                            [p, x]
                        ],
                        [/(vivo (5r?|6|8l?|go|one|s|x[il]?[2-4]?)[\w\+ ]*)(?: bui|\))/i],
                        [w, [g, "BLU"],
                            [p, T]
                        ],
                        [/; vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
                        [w, [g, "Vivo"],
                            [p, T]
                        ],
                        [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
                        [w, [g, "Realme"],
                            [p, T]
                        ],
                        [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
                        [w, [g, Z],
                            [p, T]
                        ],
                        [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
                        [w, [g, Z],
                            [p, x]
                        ],
                        [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
                        [w, [g, "LG"],
                            [p, x]
                        ],
                        [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+(?!.*(?:browser|netcast|android tv|watch))(\w+)/i, /\blg-?([\d\w]+) bui/i],
                        [w, [g, "LG"],
                            [p, T]
                        ],
                        [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
                        [w, [g, Q],
                            [p, x]
                        ],
                        [/(nokia) (t[12][01])/i],
                        [g, w, [p, x]],
                        [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
                        [
                            [w, /_/g, " "],
                            [p, T],
                            [g, "Nokia"]
                        ],
                        [/(pixel (c|tablet))\b/i],
                        [w, [g, z],
                            [p, x]
                        ],
                        [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
                        [w, [g, z],
                            [p, T]
                        ],
                        [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
                        [w, [g, ts],
                            [p, T]
                        ],
                        [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
                        [
                            [w, "Xperia Tablet"],
                            [g, ts],
                            [p, x]
                        ],
                        [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
                        [w, [g, te],
                            [p, T]
                        ],
                        [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
                        [w, [g, j],
                            [p, x]
                        ],
                        [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
                        [
                            [w, /(.+)/g, "Fire Phone $1"],
                            [g, j],
                            [p, T]
                        ],
                        [/(playbook);[-\w\),; ]+(rim)/i],
                        [w, g, [p, x]],
                        [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
                        [w, [g, W],
                            [p, T]
                        ],
                        [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
                        [w, [g, q],
                            [p, x]
                        ],
                        [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
                        [w, [g, q],
                            [p, T]
                        ],
                        [/(nexus 9)/i],
                        [w, [g, "HTC"],
                            [p, x]
                        ],
                        [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
                        [g, [w, /_/g, " "],
                            [p, T]
                        ],
                        [/tcl (xess p17aa)/i, /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])(_\w(\w|\w\w))?(\)| bui)/i],
                        [w, [g, "TCL"],
                            [p, x]
                        ],
                        [/droid [\w\.]+; (418(?:7d|8v)|5087z|5102l|61(?:02[dh]|25[adfh]|27[ai]|56[dh]|59k|65[ah])|a509dl|t(?:43(?:0w|1[adepqu])|50(?:6d|7[adju])|6(?:09dl|10k|12b|71[efho]|76[hjk])|7(?:66[ahju]|67[hw]|7[045][bh]|71[hk]|73o|76[ho]|79w|81[hks]?|82h|90[bhsy]|99b)|810[hs]))(_\w(\w|\w\w))?(\)| bui)/i],
                        [w, [g, "TCL"],
                            [p, T]
                        ],
                        [/(itel) ((\w+))/i],
                        [
                            [g, tA], w, [p, tM, {
                                tablet: ["p10001l", "w7001"],
                                "*": "mobile"
                            }]
                        ],
                        [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
                        [w, [g, "Acer"],
                            [p, x]
                        ],
                        [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
                        [w, [g, "Meizu"],
                            [p, T]
                        ],
                        [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
                        [w, [g, "Ulefone"],
                            [p, T]
                        ],
                        [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
                        [w, [g, "Energizer"],
                            [p, T]
                        ],
                        [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
                        [w, [g, "Cat"],
                            [p, T]
                        ],
                        [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
                        [w, [g, "Smartfren"],
                            [p, T]
                        ],
                        [/droid.+; (a(?:015|06[35]|142p?))/i],
                        [w, [g, "Nothing"],
                            [p, T]
                        ],
                        [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
                        [w, [g, "Archos"],
                            [p, x]
                        ],
                        [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
                        [w, [g, "Archos"],
                            [p, T]
                        ],
                        [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
                        [g, w, [p, x]],
                        [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (blu|hmd|imo|tcl)[_ ]([\w\+ ]+?)(?: bui|\)|; r)/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
                        [g, w, [p, T]],
                        [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i],
                        [g, w, [p, x]],
                        [/(surface duo)/i],
                        [w, [g, K],
                            [p, x]
                        ],
                        [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
                        [w, [g, "Fairphone"],
                            [p, T]
                        ],
                        [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
                        [w, [g, tt],
                            [p, x]
                        ],
                        [/(sprint) (\w+)/i],
                        [g, w, [p, T]],
                        [/(kin\.[onetw]{3})/i],
                        [
                            [w, /\./g, " "],
                            [g, K],
                            [p, T]
                        ],
                        [/droid.+; ([c6]+|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
                        [w, [g, to],
                            [p, x]
                        ],
                        [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
                        [w, [g, to],
                            [p, T]
                        ],
                        [/smart-tv.+(samsung)/i],
                        [g, [p, E]],
                        [/hbbtv.+maple;(\d+)/i],
                        [
                            [w, /^/, "SmartTV"],
                            [g, tr],
                            [p, E]
                        ],
                        [/tcast.+(lg)e?. ([-\w]+)/i],
                        [g, w, [p, E]],
                        [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
                        [
                            [g, "LG"],
                            [p, E]
                        ],
                        [/(apple) ?tv/i],
                        [g, [w, V + " TV"],
                            [p, E]
                        ],
                        [/crkey.*devicetype\/chromecast/i],
                        [
                            [w, tl + " Third Generation"],
                            [g, z],
                            [p, E]
                        ],
                        [/crkey.*devicetype\/([^/]*)/i],
                        [
                            [w, /^/, "Chromecast "],
                            [g, z],
                            [p, E]
                        ],
                        [/fuchsia.*crkey/i],
                        [
                            [w, tl + " Nest Hub"],
                            [g, z],
                            [p, E]
                        ],
                        [/crkey/i],
                        [
                            [w, tl],
                            [g, z],
                            [p, E]
                        ],
                        [/(portaltv)/i],
                        [w, [g, t_],
                            [p, E]
                        ],
                        [/droid.+aft(\w+)( bui|\))/i],
                        [w, [g, j],
                            [p, E]
                        ],
                        [/(shield \w+ tv)/i],
                        [w, [g, tt],
                            [p, E]
                        ],
                        [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
                        [w, [g, tn],
                            [p, E]
                        ],
                        [/(bravia[\w ]+)( bui|\))/i],
                        [w, [g, ts],
                            [p, E]
                        ],
                        [/(mi(tv|box)-?\w+) bui/i],
                        [w, [g, ta],
                            [p, E]
                        ],
                        [/Hbbtv.*(technisat) (.*);/i],
                        [g, w, [p, E]],
                        [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
                        [
                            [g, tI],
                            [w, tI],
                            [p, E]
                        ],
                        [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
                        [w, [p, E]],
                        [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
                        [
                            [p, E]
                        ],
                        [/(ouya)/i, /(nintendo) (\w+)/i],
                        [g, w, [p, y]],
                        [/droid.+; (shield)( bui|\))/i],
                        [w, [g, tt],
                            [p, y]
                        ],
                        [/(playstation \w+)/i],
                        [w, [g, ts],
                            [p, y]
                        ],
                        [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
                        [w, [g, K],
                            [p, y]
                        ],
                        [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
                        [w, [g, tr],
                            [p, S]
                        ],
                        [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
                        [g, w, [p, S]],
                        [/(ow(?:19|20)?we?[1-3]{1,3})/i],
                        [w, [g, ti],
                            [p, S]
                        ],
                        [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
                        [w, [g, V],
                            [p, S]
                        ],
                        [/(opwwe\d{3})/i],
                        [w, [g, te],
                            [p, S]
                        ],
                        [/(moto 360)/i],
                        [w, [g, Z],
                            [p, S]
                        ],
                        [/(smartwatch 3)/i],
                        [w, [g, ts],
                            [p, S]
                        ],
                        [/(g watch r)/i],
                        [w, [g, "LG"],
                            [p, S]
                        ],
                        [/droid.+; (wt63?0{2,3})\)/i],
                        [w, [g, to],
                            [p, S]
                        ],
                        [/droid.+; (glass) \d/i],
                        [w, [g, z],
                            [p, "xr"]
                        ],
                        [/(pico) (4|neo3(?: link|pro)?)/i],
                        [g, w, [p, "xr"]],
                        [/(quest( \d| pro)?s?).+vr/i],
                        [w, [g, t_],
                            [p, "xr"]
                        ],
                        [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
                        [g, [p, A]],
                        [/(aeobc)\b/i],
                        [w, [g, j],
                            [p, A]
                        ],
                        [/(homepod).+mac os/i],
                        [w, [g, V],
                            [p, A]
                        ],
                        [/windows iot/i],
                        [
                            [p, A]
                        ],
                        [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+?(mobile|vr|\d) safari/i],
                        [w, [p, tM, {
                            mobile: "Mobile",
                            xr: "VR",
                            "*": x
                        }]],
                        [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
                        [
                            [p, x]
                        ],
                        [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
                        [
                            [p, T]
                        ],
                        [/droid .+?; ([\w\. -]+)( bui|\))/i],
                        [w, [g, "Generic"]]
                    ],
                    engine: [
                        [/windows.+ edge\/([\w\.]+)/i],
                        [m, [f, "EdgeHTML"]],
                        [/(arkweb)\/([\w\.]+)/i],
                        [f, m],
                        [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
                        [m, [f, "Blink"]],
                        [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
                        [f, m],
                        [/ladybird\//i],
                        [
                            [f, "LibWeb"]
                        ],
                        [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
                        [m, f]
                    ],
                    os: [
                        [/microsoft (windows) (vista|xp)/i],
                        [f, m],
                        [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
                        [f, [m, tM, tO]],
                        [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
                        [
                            [m, tM, tO],
                            [f, tm]
                        ],
                        [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
                        [
                            [m, /_/g, "."],
                            [f, "iOS"]
                        ],
                        [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
                        [
                            [f, "macOS"],
                            [m, /_/g, "."]
                        ],
                        [/android ([\d\.]+).*crkey/i],
                        [m, [f, tl + " Android"]],
                        [/fuchsia.*crkey\/([\d\.]+)/i],
                        [m, [f, tl + " Fuchsia"]],
                        [/crkey\/([\d\.]+).*devicetype\/smartspeaker/i],
                        [m, [f, tl + " SmartSpeaker"]],
                        [/linux.*crkey\/([\d\.]+)/i],
                        [m, [f, tl + " Linux"]],
                        [/crkey\/([\d\.]+)/i],
                        [m, [f, tl]],
                        [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
                        [m, f],
                        [/(ubuntu) ([\w\.]+) like android/i],
                        [
                            [f, /(.+)/, "$1 Touch"], m
                        ],
                        [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/\.; ]?([\d\.]*)/i],
                        [f, m],
                        [/\(bb(10);/i],
                        [m, [f, W]],
                        [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
                        [m, [f, "Symbian"]],
                        [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
                        [m, [f, tc + " OS"]],
                        [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
                        [m, [f, "webOS"]],
                        [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
                        [m, [f, "watchOS"]],
                        [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
                        [
                            [f, "Chrome OS"], m
                        ],
                        [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) (\w+)/i, /(xbox); +xbox ([^\);]+)/i, /(pico) .+os([\w\.]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
                        [f, m],
                        [/(sunos) ?([\w\.\d]*)/i],
                        [
                            [f, "Solaris"], m
                        ],
                        [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
                        [f, m]
                    ]
                },
                tN = (r = {
                    init: {},
                    isIgnore: {},
                    isIgnoreRgx: {},
                    toString: {}
                }, tR.call(r.init, [
                    [l, [f, m, b, p]],
                    ["cpu", [v]],
                    [c, [p, w, g]],
                    [d, [f, m]],
                    ["os", [f, m]]
                ]), tR.call(r.isIgnore, [
                    [l, [m, b]],
                    [d, [m]],
                    ["os", [m]]
                ]), tR.call(r.isIgnoreRgx, [
                    [l, / ?browser$/i],
                    ["os", / ?os$/i]
                ]), tR.call(r.toString, [
                    [l, [f, m]],
                    ["cpu", [v]],
                    [c, [g, w]],
                    [d, [f, m]],
                    ["os", [f, m]]
                ]), r),
                tB = function(t, e) {
                    var i = tN.init[e],
                        r = tN.isIgnore[e] || 0,
                        n = tN.isIgnoreRgx[e] || 0,
                        a = tN.toString[e] || 0;

                    function h() {
                        tR.call(this, i)
                    }
                    return h.prototype.getItem = function() {
                        return t
                    }, h.prototype.withClientHints = function() {
                        return tb ? tb.getHighEntropyValues(Y).then(function(e) {
                            return t.setCH(new tU(e, !1)).parseCH().get()
                        }) : t.parseCH().get()
                    }, h.prototype.withFeatureCheck = function() {
                        return t.detectFeature().get()
                    }, e != _ && (h.prototype.is = function(t) {
                        var e = !1;
                        for (var i in this)
                            if (this.hasOwnProperty(i) && !tT(r, i) && tA(n ? tL(n, this[i]) : this[i]) == tA(n ? tL(n, t) : t)) {
                                if (e = !0, t != o) break
                            } else if (t == o && e) {
                            e = !e;
                            break
                        }
                        return e
                    }, h.prototype.toString = function() {
                        var t = "";
                        for (var e in a) typeof this[a[e]] !== o && (t += (t ? " " : "") + this[a[e]]);
                        return t || o
                    }), tb || (h.prototype.then = function(t) {
                        var e = this,
                            i = function() {
                                for (var t in e) e.hasOwnProperty(t) && (this[t] = e[t])
                            };
                        i.prototype = {
                            is: h.prototype.is,
                            toString: h.prototype.toString
                        };
                        var r = new i;
                        return t(r), r
                    }), new h
                };

            function tU(t, e) {
                if (t = t || {}, tR.call(this, Y), e) tR.call(this, [
                    [R, tS(t[O])],
                    [C, tS(t[k])],
                    [T, /\?1/.test(t[U])],
                    [w, tC(t[H])],
                    [I, tC(t[G])],
                    [D, tC(t[X])],
                    [v, tC(t[F])],
                    [L, tS(t[B])],
                    [M, tC(t[N])]
                ]);
                else
                    for (var i in t) this.hasOwnProperty(i) && typeof t[i] !== o && (this[i] = t[i])
            }

            function tH(t, e, i, r) {
                return this.get = function(t) {
                    return t ? this.data.hasOwnProperty(t) ? this.data[t] : void 0 : this.data
                }, this.set = function(t, e) {
                    return this.data[t] = e, this
                }, this.setCH = function(t) {
                    return this.uaCH = t, this
                }, this.detectFeature = function() {
                    if (tv && tv.userAgent == this.ua) switch (this.itemType) {
                        case l:
                            tv.brave && typeof tv.brave.isBrave == a && this.set(f, "Brave");
                            break;
                        case c:
                            !this.get(p) && tb && tb[T] && this.set(p, T), "Macintosh" == this.get(w) && tv && typeof tv.standalone !== o && tv.maxTouchPoints && tv.maxTouchPoints > 2 && this.set(w, "iPad").set(p, x);
                            break;
                        case "os":
                            !this.get(f) && tb && tb[I] && this.set(f, tb[I]);
                            break;
                        case _:
                            var t = this.data,
                                e = function(e) {
                                    return t[e].getItem().detectFeature().get()
                                };
                            this.set(l, e(l)).set("cpu", e("cpu")).set(c, e(c)).set(d, e(d)).set("os", e("os"))
                    }
                    return this
                }, this.parseUA = function() {
                    return this.itemType != _ && tD.call(this.data, this.ua, this.rgxMap), this.itemType == l && this.set(b, tP(this.get(m))), this
                }, this.parseCH = function() {
                    var t = this.uaCH,
                        e = this.rgxMap;
                    switch (this.itemType) {
                        case l:
                        case d:
                            var i, r = t[C] || t[R];
                            if (r)
                                for (var n in r) {
                                    var a = r[n].brand || r[n],
                                        o = r[n].version;
                                    this.itemType == l && !/not.a.brand/i.test(a) && (!i || /chrom/i.test(i) && a != tu) && (a = tM(a, {
                                        Chrome: "Google Chrome",
                                        Edge: "Microsoft Edge",
                                        "Chrome WebView": "Android WebView",
                                        "Chrome Headless": "HeadlessChrome",
                                        "Huawei Browser": "HuaweiBrowser",
                                        "MIUI Browser": "Miui Browser",
                                        "Opera Mobi": "OperaMobile",
                                        Yandex: "YaBrowser"
                                    }), this.set(f, a).set(m, o).set(b, tP(o)), i = a), this.itemType == d && a == tu && this.set(m, o)
                                }
                            break;
                        case "cpu":
                            var h = t[v];
                            h && (h && "64" == t[M] && (h += "64"), tD.call(this.data, h + ";", e));
                            break;
                        case c:
                            if (t[T] && this.set(p, T), t[w] && (this.set(w, t[w]), !this.get(p) || !this.get(g))) {
                                var u, y = {};
                                tD.call(y, "droid 9; " + t[w] + ")", e), !this.get(p) && y.type && this.set(p, y.type), !this.get(g) && y.vendor && this.set(g, y.vendor)
                            }
                            if (t[L]) {
                                if ("string" != typeof t[L])
                                    for (var x = 0; !u && x < t[L].length;) u = tM(t[L][x++], tk);
                                else u = tM(t[L], tk);
                                this.set(p, u)
                            }
                            break;
                        case "os":
                            var E = t[I];
                            if (E) {
                                var S = t[D];
                                E == tm && (S = parseInt(tP(S), 10) >= 13 ? "11" : "10"), this.set(f, E).set(m, S)
                            }
                            this.get(f) == tm && "Xbox" == t[w] && this.set(f, "Xbox").set(m, void 0);
                            break;
                        case _:
                            var A = this.data,
                                P = function(e) {
                                    return A[e].getItem().setCH(t).parseCH().get()
                                };
                            this.set(l, P(l)).set("cpu", P("cpu")).set(c, P(c)).set(d, P(d)).set("os", P("os"))
                    }
                    return this
                }, tR.call(this, [
                    ["itemType", t],
                    ["ua", e],
                    ["uaCH", r],
                    ["rgxMap", i],
                    ["data", tB(this, t)]
                ]), this
            }

            function tG(t, e, i) {
                if (typeof t === h ? (tx(t, !0) ? (typeof e === h && (i = e), e = t) : (i = t, e = void 0), t = void 0) : typeof t !== u || tx(e, !0) || (i = e, e = void 0), i && typeof i.append === a) {
                    var r = {};
                    i.forEach(function(t, e) {
                        r[e] = t
                    }), i = r
                }
                if (!(this instanceof tG)) return new tG(t, e, i).getResult();
                var o = typeof t === u ? t : i && i[n] ? i[n] : tv && tv.userAgent ? tv.userAgent : "",
                    f = new tU(i, !0),
                    p = e ? tw(tF, e) : tF,
                    g = function(t) {
                        return t == _ ? function() {
                            return new tH(t, o, p, f).set("ua", o).set(l, this.getBrowser()).set("cpu", this.getCPU()).set(c, this.getDevice()).set(d, this.getEngine()).set("os", this.getOS()).get()
                        } : function() {
                            return new tH(t, o, p[t], f).parseUA().get()
                        }
                    };
                return tR.call(this, [
                    ["getBrowser", g(l)],
                    ["getCPU", g("cpu")],
                    ["getDevice", g(c)],
                    ["getEngine", g(d)],
                    ["getOS", g("os")],
                    ["getResult", g(_)],
                    ["getUA", function() {
                        return o
                    }],
                    ["setUA", function(t) {
                        return tE(t) && (o = t.length > 500 ? tI(t, 500) : t), this
                    }]
                ]).setUA(o), this
            }
            tG.VERSION = "2.0.3", tG.BROWSER = ty([f, m, b, p]), tG.CPU = ty([v]), tG.DEVICE = ty([w, g, p, y, T, E, x, S, A]), tG.ENGINE = tG.OS = ty([f, m])
        }
    }
]);
