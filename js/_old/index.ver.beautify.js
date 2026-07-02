(() => {
    "use strict";
    var e = {
            610: function(e, t, i) {
                var s = i(412);
                class o {
                    on(e, t) {
                        let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                        this.eventMap[e].push({
                            fn: t,
                            once: i
                        })
                    }
                    off(e, t) {
                        let i = this.eventMap[e];
                        if (t) {
                            for (let e = 0; e < i.length; ++e)
                                if (t === i[e].fn) {
                                    i.splice(e, 1);
                                    break
                                }
                        } else this.eventMap[e] = []
                    }
                    offAll() {
                        for (let e of Object.keys(this.eventMap)) this.eventMap[e] = []
                    }
                    emit(e) {
                        let t = this.eventMap[e];
                        for (let i = t.length - 1; i >= 0; --i) {
                            let s = t[i];
                            s.fn(), s.once && this.off(e, s.fn)
                        }
                    }
                    hnPlay() {
                        this.emit("play")
                    }
                    hnPause() {
                        this.emit("pause")
                    }
                    hnEnded() {
                        this.stop(), this.emit("ended")
                    }
                    load() {
                        this.audio.load()
                    }
                    play() {
                        this.stop(), this.audio.play().catch(e => {
                            console.log("@@ :: ", e)
                        })
                    }
                    resume() {
                        this.audio.play()
                    }
                    pause() {
                        this.audio.pause()
                    }
                    stop() {
                        this.audio.readyState > 0 && (this.audio.pause(), this.audio.currentTime = 0)
                    }
                    seek(e) {
                        this.audio.currentTime = e / 1e3
                    }
                    setCurrentTime(e) {
                        this.audio.currentTime = e
                    }
                    setSpeed(e) {
                        this.audio.playbackRate = e
                    }
                    get paused() {
                        let e = !1;
                        return this.audio.paused && 0 !== this.audio.currentTime && (e = !0), e
                    }
                    get currentTime() {
                        return this.audio.currentTime
                    }
                    get duration() {
                        return this.audio.duration
                    }
                    set volume(e) {
                        e < 0 || e > 1 || (this.audio.volume = e)
                    }
                    constructor(e) {
                        (0, s._)(this, "audio", void 0), (0, s._)(this, "eventMap", void 0), (0, s._)(this, "audioOption", void 0), (0, s._)(this, "bindPlay", void 0), (0, s._)(this, "bindPause", void 0), (0, s._)(this, "bindEnded", void 0), this.audioOption = e, this.audio = new Audio, this.audio.preload = "none", this.audio.src = e.src, e.loop && (this.audio.loop = e.loop), e.volume && (this.audio.volume = e.volume), e.autoplay && this.play(), this.eventMap = {
                            play: [],
                            pause: [],
                            ended: []
                        }, this.bindPlay = this.hnPlay.bind(this), this.bindPause = this.hnPause.bind(this), this.bindEnded = this.hnEnded.bind(this), this.audio.addEventListener("play", this.bindPlay), this.audio.addEventListener("pause", this.bindPause), this.audio.addEventListener("ended", this.bindEnded)
                    }
                }
                let a = new class {
                    add(e) {
                        if (Array.isArray(e))
                            for (let t of e) this._add(t);
                        else this._add(e)
                    }
                    _add(e) {
                        if (this.isContain(e.id)) return void console.log(`${e.id} \u{C624}\u{B514}\u{C624} \u{C544}\u{C774}\u{B514}\u{B294} \u{C774}\u{BBF8} \u{AC00}\u{C9C0}\u{ACE0} \u{C788}\u{C74C}`);
                        let t = Object.assign({
                                volume: 1,
                                loop: !1,
                                ignoreStop: !1,
                                tag: "default"
                            }, e),
                            i = new o(t);
                        this.sounds.set(e.id, {
                            sound: i,
                            ...t
                        })
                    }
                    get(e) {
                        var t;
                        return (null == (t = this.sounds.get(e)) ? void 0 : t.sound) ?? null
                    }
                    on(e, t, i) {
                        let s = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
                            o = this.get(e);
                        o && o.on(t, i, s)
                    }
                    off(e, t, i) {
                        let s = this.get(e);
                        s && s.off(t, i)
                    }
                    play(e, t) {
                        let i = this.get(e);
                        i && (t && (this.off(e, "ended"), this.on(e, "ended", t, !0)), i.play())
                    }
                    resume(e, t) {
                        let i = this.get(e);
                        i && (t && (this.off(e, "ended"), this.on(e, "ended", t, !0)), i.resume())
                    }
                    pause(e) {
                        let t = this.get(e);
                        t && t.pause()
                    }
                    stop(e) {
                        let t = this.get(e);
                        t && t.stop()
                    }
                    seek(e, t) {
                        let i = this.get(e);
                        i && i.seek(t)
                    }
                    stopAll() {
                        for (let e of this.sounds.values()) e.ignoreStop || "bgm" === e.tag || e.sound.stop()
                    }
                    resumeAll() {
                        for (let e of this.pauseSounds) e.resume();
                        this.pauseSounds = []
                    }
                    pauseAll() {
                        for (let e of this.sounds.values()) e.sound.paused || (e.sound.pause(), this.pauseSounds.push(e.sound))
                    }
                    getPaused(e) {
                        let t = this.get(e);
                        return !!t && t.paused
                    }
                    getDuration(e) {
                        let t = -1,
                            i = this.get(e);
                        return i ? t = i.duration : t
                    }
                    getCurrentTime(e) {
                        let t = -1,
                            i = this.get(e);
                        return i ? t = i.currentTime : t
                    }
                    setCurrentTime(e, t) {
                        let i = this.get(e);
                        i && i.setCurrentTime(t)
                    }
                    setSpeed(e, t) {
                        let i = this.get(e);
                        i && i.setSpeed(t)
                    }
                    setVolume(e, t) {
                        if (t) {
                            let i = this.get(t);
                            i && (i.volume = e)
                        } else
                            for (let t of this.sounds.values()) t.sound.volume = e
                    }
                    loadAll() {
                        for (let e of this.sounds.values()) e.sound.load()
                    }
                    isContain(e) {
                        let t = !1;
                        for (let i of this.sounds.keys())
                            if (e === i) {
                                t = !0;
                                break
                            } return t
                    }
                    constructor() {
                        (0, s._)(this, "sounds", new Map), (0, s._)(this, "pauseSounds", []), this.sounds = new Map, this.pauseSounds = []
                    }
                };
                var n = i(950);

                function r(e, t) {
                    let i = new CustomEvent("MESSAGE", {
                        detail: t
                    });
                    e.dispatchEvent(i)
                }

                function h(e, t) {
                    return getComputedStyle(e).getPropertyValue(t)
                }

                function d() {
                    let e = new n.M().getDevice();
                    return ("mobile" === e.type || "tablet" === e.type) && ("iPhone" === e.model || "iPad" === e.model)
                }
                i(736), window.bound = {
                    x: 0,
                    y: 0,
                    scale: 1
                }, window.globalVolume = 1, window.getZoomRate = () => window.bound.scale;
                var u = i(450),
                    l = i(370);
                class c {
                    start() {
                        this.resume()
                    }
                    end() {
                        r(window, {
                            message: "FRAME_CALL_END",
                            mc: this.mc
                        }), this.dispose()
                    }
                    dispose() {
                        this.mc && (this.pause(), this.queue = null)
                    }
                    resume() {
                        this.mc && (this.mc.addEventListener("tick", this.bindTick), this.mc.visible = !0, this.mc.gotoAndPlay(this.s))
                    }
                    pause() {
                        this.mc && (this.mc.removeEventListener("tick", this.bindTick), this.mc.stop())
                    }
                    hnTick() {
                        let e, t;
                        if (this.queue) {
                            for (let [i, s] of this.queue)
                                if ("string" == typeof i && ("end" === i && this.mc.currentFrame === this.mc.totalFrames - 1 || this.mc.currentLabel === i) || this.mc.currentFrame === i) {
                                    e = i, t = s;
                                    break
                                }
                            "string" == typeof this.e ? this.mc.currentLabel === this.e && this.end() : this.mc.currentFrame === this.e && this.end(), e && t && this.executeQueue(e, t)
                        }
                    }
                    executeQueue(e, t) {
                        t(), this.queue && this.queue.delete(e)
                    }
                    constructor(e, t, i, o) {
                        (0, s._)(this, "mc", void 0), (0, s._)(this, "s", void 0), (0, s._)(this, "e", void 0), (0, s._)(this, "queue", void 0), (0, s._)(this, "bindTick", void 0), this.mc = e, this.s = t, this.e = i, this.queue = o, this.queue || (this.queue = new Map), this.bindTick = this.hnTick.bind(this)
                    }
                }
                window.createjs = l.Z;





                class g {
                    getContainer() {
                        if (!this.container) throw Error("Container not initialized");
                        return this.container
                    }
                    init() {
                        let e = Object.keys(window.AdobeAn.compositions)[0],
                            t = window.AdobeAn.compositions[e],
                            i = new l.Z.LoadQueue(!1);
                        i.installPlugin(l.Z.Sound), i.addEventListener("fileload", e => {
                            this.handleFileLoad(e, t)
                        }), i.addEventListener("complete", e => {
                            this.handleComplete(e, t)
                        });
                        let s = t.getLibrary();
                        l.Z.MotionGuidePlugin.install();
                        let o = s.properties.manifest;
                        if (d()) o.map(e => {
                            this.args.manifestSrc && (e.src = this.args.manifestSrc.concat("/", e.src))
                        }), o.length > 0 ? i.loadManifest(o) : this.setupComplete(s);
                        else {
                            let e = [];
                            o.map(t => {
                                this.args.manifestSrc && (t.src = this.args.manifestSrc.concat("/", t.src)), -1 === t.src.indexOf(".mp3") ? e.push(t) : a.add({
                                    id: t.id,
                                    src: t.src,
                                    tag: this.args.stageContent
                                })
                            }), e.length > 0 ? i.loadManifest(e) : this.setupComplete(s)
                        }
                    }
                    handleFileLoad(e, t) {
                        let i = t.getImages();
                        (null == e ? void 0 : e.item.type) === "image" && (i[e.item.id] = e.result)
                    }
                    handleComplete(e, t) {
                        let i = t.getLibrary(),
                            s = t.getSpriteSheet(),
                            o = e.target,
                            a = i.ssMetadata;
                        for (let e = 0; e < a.length; e++) s[a[e].name] = new l.Z.SpriteSheet({
                            images: [o.getResult(a[e].name)],
                            frames: a[e].frames
                        });
                        this.setupComplete(i)
                    }
                    setupComplete(e) {
                        if (this.lib = e, this.exportRoot = new e[this.args.stageContent], this.exportRoot.name = `exportRoot_${this.args.stageContent}`, this.stage = new e.Stage(this.canvas), l.Z.Touch.enable(this.stage, !0, !1), this.stage.enableMouseOver(), this.addGlobal(), this.canvas && g.SCALE_UP && ! function() {
                                let e = new n.M().getDevice();
                                return "mobile" === e.type || "tablet" === e.type
                            }()) {
                            let e = this.args.canvasSize.w,
                                t = this.args.canvasSize.h;
                            this.canvas.style.width = `${e}px`, this.canvas.style.height = `${t}px`, this.canvas.width = 2 * e, this.canvas.height = 2 * t, this.stage.scaleX = 2, this.stage.scaleY = 2
                        }
                        l.Z.Ticker.framerate = e.properties.fps, l.Z.Ticker.timingMode = l.Z.Ticker.TIMEOUT, l.Z.Ticker.interval = 30, l.Z.Ticker.addEventListener("tick", this.stage), this.stage.addChild(this.exportRoot), this.stage.tickEnabled = !1, r(window, {
                            message: g.READY_COMPLETE,
                            self: this
                        }), this.args.autoplay && this.start()
                    }
                    start() {
                        this.stage.tickEnabled = !0, r(window, {
                            message: g.START,
                            self: this
                        })
                    }
                    pause() {
                        this.stage && (this.stage.tickEnabled = !1)
                    }
                    resume() {
                        this.stage && (this.stage.tickEnabled = !0)
                    }
                    addGlobal() {
                        window.playSound = this.playSound.bind(this)
                    }
                    playSound(e, t, i) {
                        d() ? l.Z.Sound.play(e, {
                            interrupt: l.Z.Sound.INTERRUPT_EARLY,
                            loop: t,
                            offset: i
                        }) : a.play(e)
                    }
                    play(e, t, i, s) {
                        let o, a = "end" === i ? e.totalFrames - 1 : i,
                            n = new Map(s);
                        this.frameCallMap.has(e) ? (o = this.frameCallMap.get(e)) && (o.dispose(), o = new c(e, t, a, n), this.frameCallMap.set(e, o), o.start()) : (o = new c(e, t, a, n), this.frameCallMap.set(e, o), o.start())
                    }
                    stopPlayQueue(e) {
                        for (let [t, i] of this.frameCallMap) t === e && (i.dispose(), this.frameCallMap.delete(t))
                    }
                    stopAllPlayQueue() {
                        for (let [e, t] of this.frameCallMap) t.dispose(), this.frameCallMap.delete(e)
                    }
                    playOnce(e) {
                        return new Promise(t => {
                            this.play(e, 0, "end", [
                                ["end", () => {
                                    t()
                                }]
                            ])
                        })
                    }
                    playOnceLabelMC(e, t) {
                        return new Promise(i => {
                            if (this.hasLabel(e, t)) {
                                e.gotoAndStop(t);
                                let s = this.getChildAt(e, 0);
                                this.play(s, 0, "end", [
                                    ["end", () => {
                                        i()
                                    }]
                                ])
                            } else console.log(`\u{BB34}\u{BE44}\u{D074}\u{B9BD}\u{C5D0} ${t}\u{B77C}\u{BCA8}\u{C774} \u{C5C6}\u{C74C}`), i()
                        })
                    }
                    lock() {
                        console.log("lock cc"), this.exportRoot.mouseEnabled = !1
                    }
                    unlock() {
                        console.log("unlock cc"), this.exportRoot.mouseEnabled = !0
                    }
                    getRoot() {
                        return this.exportRoot
                    }
                    getLib() {
                        return this.lib
                    }
                    getStage() {
                        return this.stage
                    }
                    getCanvas() {
                        return this.canvas
                    }
                    get(e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
                        return t ? t.getChildByName(e) : this.exportRoot.getChildByName(e)
                    }
                    find(e) {
                        let t, i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                            s = (t = i || this.exportRoot).getChildByName(e);
                        if (s) return s;
                        {
                            let i = t.children;
                            for (let t = 0; t < i.length; ++t) {
                                let s = i[t];
                                if (s instanceof l.Z.MovieClip) {
                                    let t = this.find(e, s);
                                    if (t) return t
                                }
                            }
                        }
                    }
                    setHitArea(e) {
                        let t = e.nominalBounds,
                            i = new l.Z.Shape;
                        i.graphics.beginFill("#ff0000").drawRect(t.x, t.y, t.width, t.height), e.hitArea = i
                    }
                    getBound(e) {
                        let t = e.getBounds();
                        return t || (t = e.nominalBounds), t
                    }
                    getNominalBound(e) {
                        return e.nominalBounds
                    }
                    hitTest(e, t, i) {
                        if (!e.visible || !e.mouseEnabled) return !1;
                        let s = e.globalToLocal(t, i),
                            o = this.getBound(e);
                        return !!(s.x >= 0) && !!(s.x <= o.width) && !!(s.y >= 0) && !!(s.y <= o.height)
                    }
                    overlap(e, t) {
                        let i = this.setupPoint(e),
                            s = this.setupPoint(t);
                        return !(i.tr.y > s.bl.y) && !(i.bl.y < s.tr.y) && !(i.tr.x < s.bl.x) && !(i.bl.x > s.tr.x)
                    }
                    setupPoint(e) {
                        let t = this.getBound(e),
                            i = {
                                x: e.x - e.regX,
                                y: e.y - e.regY
                            },
                            s = e.parent.localToGlobal(i.x, i.y);
                        return {
                            tr: {
                                x: s.x + t.width,
                                y: s.y
                            },
                            bl: {
                                x: s.x,
                                y: s.y + t.height
                            }
                        }
                    }
                    disableButton(e) {
                        e.alpha = .5, e.mouseEnabled = !1
                    }
                    enableButton(e) {
                        e.alpha = 1, e.mouseEnabled = !0
                    }
                    isClicked(e, t) {
                        if (e.name === t) return !0;
                        let i = e.parent;
                        for (; i;) {
                            if (i.name === t) return !0;
                            i = i.parent
                        }
                        return !1
                    }
                    alignInY(e) {
                        let t = 0,
                            i = 0,
                            s = 0,
                            o = 0;
                        for (let a = 0; a < e.length; ++a)
                            for (let n = a + 1; n < e.length; ++n)
                                if (t = Math.floor(e[a].x), s = Math.floor(e[a].y), i = Math.floor(e[n].x), s > (o = Math.floor(e[n].y))) {
                                    let t = e[a];
                                    e[a] = e[n], e[n] = t
                                } else if (5 > Math.abs(s - o) && t > i) {
                            let t = e[a];
                            e[a] = e[n], e[n] = t
                        }
                    }
                    alignInX(e) {
                        let t = 0,
                            i = 0,
                            s = 0,
                            o = 0;
                        for (let a = 0; a < e.length; ++a)
                            for (let n = a + 1; n < e.length; ++n)
                                if (t = Math.floor(e[a].x), s = Math.floor(e[a].y), i = Math.floor(e[n].x), o = Math.floor(e[n].y), t > i) {
                                    let t = e[a];
                                    e[a] = e[n], e[n] = t
                                } else if (5 > Math.abs(t - i) && s > o) {
                            let t = e[a];
                            e[a] = e[n], e[n] = t
                        }
                    }
                    getMovieClipsByName(e, t) {
                        let i = [],
                            s = 0;
                        for (;;) {
                            let o = this.find(`${e}_${s}`, t);
                            if (!o) break;
                            i.push(o), s++
                        }
                        return 0 === i.length && console.warn(`${e} \u{BB34}\u{BE44}\u{D074}\u{B9BD}\u{C744} \u{CC3E}\u{C744}\u{C218} \u{C5C6}\u{C74C}`), i
                    }
                    getChildAt(e, t) {
                        return e.getChildAt(t)
                    }
                    hasLabel(e, t) {
                        return e.labels.some(e => e.label === t)
                    }
                    constructor(e) {
                        var t;
                        (0, s._)(this, "args", void 0), (0, s._)(this, "doc", document), (0, s._)(this, "container", void 0), (0, s._)(this, "canvas", void 0), (0, s._)(this, "exportRoot", void 0), (0, s._)(this, "stage", void 0), (0, s._)(this, "lib", void 0), (0, s._)(this, "frameCallMap", new Map), this.args = e;
                        let i = this.doc.querySelector(this.args.node);
                        if (!i) throw Error(`Container not found: ${this.args.node}`);
                        this.container = i, this.container.style.width = `${this.args.canvasSize.w}px`, this.container.style.height = `${this.args.canvasSize.h}px`, this.canvas = this.doc.createElement("canvas"), this.canvas.style.position = "absolute", this.canvas.width = this.args.canvasSize.w, this.canvas.height = this.args.canvasSize.h, this.container.appendChild(this.canvas), (t = this.args.src, new Promise((e, i) => {
                            let s = document.createElement("script");
                            s.src = t, s.async = !1, document.body.appendChild(s), s.addEventListener("load", () => {
                                e()
                            }), s.addEventListener("error", () => {
                                i(Error(`${t} \u{C2A4}\u{D06C}\u{B9BD}\u{D2B8} \u{B85C}\u{B4DC} \u{C2E4}\u{D328}`))
                            })
                        })).then(() => {
                            console.log(`animate cc :: ${this.args.src}`), this.init()
                        }), window.addEventListener("MESSAGE", e => {
                            let t = e.detail;
                            if ("FRAME_CALL_END" === t.message) {
                                let e = t.mc;
                                for (let [t] of this.frameCallMap) t === e && this.frameCallMap.delete(t)
                            }
                        })
                    }
                }(0, s._)(g, "START", "ccstart"), (0, s._)(g, "READY_COMPLETE", "ccreadycomplete"), (0, s._)(g, "SCALE_UP", !0);










                class p {
                    init() {
                        this.setupCC(), this.setupEvent()
                    }
                    reset() {}
                    activate() {
                        this.isActive = !0
                    }
                    deactivate() {
                        this.isActive = !1
                    }
                    hnMessage(e) {
                        this.isActive && e.detail.message === g.READY_COMPLETE && this.initCC()
                    }
                    setupEvent() {
                        this.messageHandler = this.hnMessage.bind(this), window.addEventListener("MESSAGE", this.messageHandler)
                    }
                    setupCC() {
                        this.props.cc && (this.cc = new g(this.props.cc))
                    }
                    initCC() {
                        this.cc && this.cc.start()
                    }
                    playButtonAudio() {
                        a.play("button")
                    }
                    constructor(e) {
                        (0, s._)(this, "props", void 0), (0, s._)(this, "root", void 0), (0, s._)(this, "cc", void 0), (0, s._)(this, "isActive", !0), (0, s._)(this, "messageHandler", void 0);
                        let {
                            root: t
                        } = e;
                        this.props = e, this.root = document.querySelector(t)
                    }
                }




                class m {
                    restrictInput() {
                        let e = document.createElement("div");
                        e.classList.add("copy-input");
                        let t = document.querySelector(".root");
                        if (!t) throw Error("Root element not found");
                        t.appendChild(e), e.style.fontFamily = h(this.input, "font-family"), e.style.fontSize = h(this.input, "font-size"), e.style.lineHeight = h(this.input, "line-height"), e.style.textAlign = h(this.input, "text-align"), e.style.padding = h(this.input, "padding"), e.style.letterSpacing = h(this.input, "letter-spacing"), e.style.textIndent = h(this.input, "text-indent"), this.input.addEventListener("input", () => {
                            e.innerText = this.input.value;
                            let t = e.clientWidth,
                                i = this.input.offsetWidth,
                                s = this.input.selectionStart;
                            if (i < t && s) {
                                let t = this.input.value.slice(0, s - 1),
                                    i = this.input.value.slice(s);
                                this.input.value = t.concat(i), e.innerText = this.input.value
                            }
                        })
                    }
                    restrictTextarea() {
                        let e = Number.parseFloat(h(this.input, "line-height").replace("px", "")),
                            t = Number.parseFloat(h(this.input, "font-size").replace("px", ""));
                        console.log("font size :: ", t, ", line height :: ", e);
                        let i = e - t;
                        if (i > 0) {
                            let e = this.input.getBoundingClientRect().height / window.bound.scale;
                            this.input.style.height = `${e+i/2}px`
                        }
                        this.input.addEventListener("beforeinput", e => {
                            "insertLineBreak" === e.inputType ? this.filter = e.inputType : " " === e.data && (this.filter = e.data)
                        }), this.input.addEventListener("input", t => {
                            if ("insertFromPaste" === t.inputType) {
                                let i = "",
                                    s = this.input.value;
                                for (let o = 0; o < s.length; ++o) {
                                    this.input.value = "";
                                    let a = s.charAt(o);
                                    if (i = i.concat(a), this.input.value = i, this.checkLimit(e, t)) break
                                }
                            } else this.checkLimit(e, t)
                        })
                    }
                    checkLimit(e, t) {
                        let i = this.input.offsetHeight,
                            s = this.input.scrollHeight,
                            o = this.input.selectionStart;
                        if (this.input.value = this.input.value.replace(/ {2,}/g, " "), i < s && o) {
                            let e = this.input.value.slice(0, o - 1),
                                t = this.input.value.slice(o);
                            return this.input.value = e.concat(t), !0
                        }
                        return !1
                    }
                    constructor(e) {
                        (0, s._)(this, "input", void 0), (0, s._)(this, "filter", void 0), (0, s._)(this, "prevValue", void 0), this.input = e, this.filter = "", this.prevValue = "", this.input instanceof HTMLInputElement ? this.restrictInput() : (this.input, HTMLTextAreaElement), this.input.setAttribute("autocomplete", "off"), this.input.setAttribute("spellcheck", "false")
                    }
                }
                let v = `
<svg preserveAspectRatio="none" width="34" height="22" viewBox="0 0 34 22">
  <g>
    <path
      d="M25.2 19.25q3.2-1.85 3.25-4.9v-.05q0-2.75-3.55-4.8-3.5-1.9-7.75-1.9-4.7 0-8.15 1.8-3.65 2-3.65 4.9v.05q.1 3 3.3 4.8 3.1 1.85 7.95 1.85 5.4 0 8.6-1.75m-2.1-2.45q-.155.737-.5 1.3-.559.871-1.6 1.3-.958.392-3.15.45h-.65q-2.35 0-4.4-2.3-1.35-1.5-1.75-3.2-.3-.9-.3-1.9v-.45q.287-3.35 4.7-3.35.69 0 1.3.05 1.642.221 2.7.95 1.4 1 2.5 3.25.35.8.65 1.45.5 1.4.5 2.45z"
    />
    <path
      fill-opacity=".004"
      d="M22.6 18.1q.345-.563.5-1.3 0-1.05-.5-2.45-.3-.65-.65-1.45-1.1-2.25-2.5-3.25-1.058-.729-2.7-.95-2.371.59-4.6 2.15-.779.565-1.4 1.15v.45q0 1 .3 1.9.4 1.7 1.75 3.2 2.05 2.3 4.4 2.3h.65q2.571-.468 4.75-1.75z"
    />
  </g>
</svg>
`,
                    f = `
<svg preserveAspectRatio="none" width="20" height="36" viewBox="0 0 20 36">
  <path
    d="M19.2 2.9q-4.9 3.3-6.9 3.3l-.9-.1q.8-1.4.8-2.6 0-2.4-2.7-2.4-1.5 0-2.5.8t-1 2.1q0 3.2 4.7 3.2 2.6 0 6.2-1.2l-5.1 11.35q-2.9 1.1-4.1 1.1h-1.1q.8-1.4.8-2.5 0-2.35-2.85-2.35-1.45 0-2.55.8-1.2.8-1.2 2 0 3.45 4.55 3.45 3.15 0 5.85-1.35l-7.3 16.45h2.3l13-32.05z"
  />
</svg>
`,
                    C = `
<svg preserveAspectRatio="none" width="14" height="24" viewBox="0 0 14 24">
  <path
    d="M6.65 3.1q0-2.4-2.8-2.4-1.3 0-2.4.7-1.1.8-1.1 1.8 0 3.7 4.7 3.7 2.2 0 6.4-1.3l-8 17.65h2.1l8.1-20.75q-3.8 3.4-7.1 3.4l-.7-.2q.8-1.3.8-2.6z"
  />
</svg>
`,
                    w = `
<svg preserveAspectRatio="none" width="22" height="24" viewBox="0 0 22 24">
  <path
    d="M21.3 4.4q0-1.05-.7-1.75-.65-.7-1.65-.7-.95 0-1.65.7-.7.75-.7 1.75 0 .85.7 1.55.8.7 1.65.7 1 0 1.65-.7.7-.6.7-1.55m-14.2-1.2q0-2.5-2.9-2.5-1.25 0-2.35.8-1.15.75-1.15 1.85 0 3.6 4.7 3.6 2.4 0 6.45-1.3l-8 17.7h2.1l8.05-20.8q-3.65 3.4-7.05 3.4l-.7-.15q.85-1.55.85-2.6z"
  />
</svg>
`,
                    b = `
<svg preserveAspectRatio="none" width="14" height="40" viewBox="0 0 14 40">
  <path
    d="M5.85 8.3q0 3.8-5.1 8.6l4.75 5.7q1.95 2.4 2.9 3.8-1.5-.9-3-.9-2.2 0-3.6 1.85-1.45 1.75-1.45 4.05 0 2.45 3.2 5.35 2.8 2.6 4.05 2.6.3 0 .4-.3-3.25-3-3.25-5.75 0-1.7 1.3-2.65 1.35-.95 3.25-.95 1.75 0 4.25 1.05-.15-.45-3.9-5-2.35-3-2.35-4.65 0-2.5 4.7-8.3l-8.95-12.2q-.8.15-.8.7 0-.4 1.85 2.5 1.75 2.75 1.75 4.5z"
  />
</svg>
`,
                    x = `
<svg preserveAspectRatio="none" width="22" height="40" viewBox="0 0 22 40">
  <path
    d="M3.5.65q-.9.15-.9.6 3.7 4.4 3.7 7 0 3.95-5.15 8.6.75.95 4.7 5.7 2.05 2.45 3 3.85-1.7-.85-3.1-.85-2.15 0-3.6 1.85-1.4 1.7-1.4 4.1 0 2.35 3.15 5.3 2.85 2.6 4.1 2.6.3 0 .35-.3-3.15-2.9-3.15-5.7 0-1.7 1.3-2.7 1.25-.9 3.15-.9 1.95 0 4.35 1-.35-.45-3.95-5.1-2.4-3-2.4-4.5 0-2.8 4.8-8.35l-8.95-12.2m17.85 13.75q0-1.05-.7-1.75-.65-.7-1.65-.7-.95 0-1.65.7-.7.75-.7 1.75 0 .85.7 1.55.8.7 1.65.7 1 0 1.65-.7.7-.6.7-1.55z"
  />
</svg>
`,
                    y = `
<svg preserveAspectRatio="none" width="22" height="8" viewBox="0 0 22 8">
  <path d="M3.95.8v6h14v-6h-14z" />
  <path
    class="line"
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M1.15 7.2h19.7"
    fill="none"
  />
</svg>
`,
                    A = `
<svg preserveAspectRatio="none" width="26" height="10" viewBox="0 0 26 10">
  <path
    d="M3.45 2.85v6h14.1v-6h-14.1m21.5 1.15q.7-.65.7-1.6 0-1-.7-1.7t-1.7-.7q-.95 0-1.6.7-.7.7-.7 1.7 0 .85.7 1.6.75.7 1.6.7 1 0 1.7-.7z"
  />
  <path
    class="line"
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M.55 9.25h19.7"
    fill="none"
  />
</svg>
`,
                    D = `
<svg preserveAspectRatio="none" width="22" height="8" viewBox="0 0 22 8">
  <path fill="#292929" d="M3.95 1.15v6h14v-6h-14z" />
  <path
    class="line"
    stroke="#292929"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M1.1.8h19.7"
    fill="none"
  />
</svg>
`,
                    q = [{
                        default: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M24.3 7.2q-1.3-2.2-2.05-4.5-.55-1.6-.7-1.6h-.7v38.45q-1.5-1.5-4.45-1.5-3.95 0-7.6 2.75-3.75 2.75-3.75 5.95 0 1.95 1.6 3.2 1.5 1.05 3.95 1.05 4.05 0 7.7-2.65 3.7-2.7 3.7-5.95v-19.3q2.6.4 6.45 3.85 4 3.55 4 5.75 0 1.25-1 6.05 0 .35.35.35.8 0 1.6-2.5.85-2.35.85-3.8 0-1.9-.6-3.5.85-1.6.85-4.35 0-4.25-2.25-7.15-2.65-3.15-3.95-4.75-2.25-2.8-4-5.85m5.6 16.6q-2.2-2.2-2.4-2.45-2.75-3.35-4.45-7.45 2.45.75 7.8 6 1.95 2.6 1.95 5.8l-.05 1.45q-.55-1.05-2.85-3.35z"
  />
</svg>
`,
                        "under-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M5.9 43.75q-.85 1.447-.85 3 0 1.95 1.6 3.2 1.5 1.05 3.95 1.05 4.05 0 7.7-2.65 2.917-2.129 3.5-4.6h-15.9m2.9-2.95q-1.93 1.415-2.9 2.95h15.9q.2-.663.2-1.35v-11.05h-1.15v8.2q-1.5-1.5-4.45-1.5-3.95 0-7.6 2.75m15.5-33.6q-1.3-2.2-2.05-4.5-.55-1.6-.7-1.6h-.7v30.25h1.15v-8.25q2.6.4 6.45 3.85 4 3.55 4 5.75 0 1.25-1 6.05 0 .35.35.35.8 0 1.6-2.5.85-2.35.85-3.8 0-1.9-.6-3.5.85-1.6.85-4.35 0-4.25-2.25-7.15-2.65-3.15-3.95-4.75-2.25-2.8-4-5.85m5.6 16.6q-2.2-2.2-2.4-2.45-2.75-3.35-4.45-7.45 2.45.75 7.8 6 1.95 2.6 1.95 5.8l-.05 1.45q-.55-1.05-2.85-3.35z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M22 31.35h3.3m-23.75 12.4h4.375m-4.375-12.4h19.3m-14.925 12.4h15.9m-.975-12.4h1.15m-.175 12.4h3.475"
    fill="none"
  />
</svg>
`,
                        "under-si": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M17.4 38h-2.2q-.575.05-1.15.15-2.75.55-5.25 2.5-3.7 2.7-3.7 6 0 1.95 1.6 3.2 1.5 1.05 3.95 1.05 4 0 7.65-2.7 3.75-2.7 3.75-5.95v-4.25h-1.15v1.45q-.9-.9-2.45-1.3-.5-.1-1.05-.15m-2.2 0h2.2q-.525-.05-1.1-.05-.55 0-1.1.05m6.3-36.95h-.6v36.95h1.15v-15.05q2.55.45 6.35 3.85 3.95 3.55 3.95 5.85 0 .6-.45 3-.55 2.45-.55 2.95 0 .4.5.4.65 0 1.55-2.5.8-2.35.8-3.85 0-1.85-.5-3.45.75-1.6.75-4.4 0-4.2-2.25-7.1-.15-.25-3.85-4.7-2.35-2.9-4.1-6-1.3-2.2-2.05-4.45-.55-1.5-.7-1.5m1.55 12.75q2.4.75 7.7 6.05 2 2.25 2 5.75l-.1 1.4q-.5-1.1-2.8-3.35-2.2-2.15-2.4-2.35-2.4-3-4.4-7.5z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M22.05 38h3.25m-10.1 0h2.225m4.625 0h-4.625m-15.875 0h13.65"
    fill="none"
  />
</svg>
`,
                        do: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M5.65 44.25l-.1.2q-.45 1.1-.45 2.25 0 1.95 1.6 3.1 1.5 1.15 3.95 1.15 4 0 7.65-2.65 2.45-1.85 3.3-3.85l.05-.2h-16m26.55-26.5q-.15-.25-3.85-4.75-2.35-2.9-4.1-5.9-1.3-2.25-2.05-4.55-.55-1.5-.7-1.5h-.6v38.45q-1.5-1.5-4.6-1.5-3.95 0-7.5 2.65-2.277 1.755-3.15 3.6h16q.4-.959.4-2v-19.25q2.55.45 6.35 3.9 3.95 3.5 3.95 5.75 0 .6-.45 3.1-.55 2.4-.55 2.95 0 .35.5.35.65 0 1.55-2.5.8-2.4.8-3.9 0-1.8-.5-3.4.75-1.6.75-4.45 0-4.15-2.25-7.05m-2.35 5.9q-2.2-2.1-2.4-2.35-2.4-2.95-4.4-7.45 2.4.75 7.7 6 2 2.3 2 5.85l-.1 1.35q-.5-1.05-2.8-3.4z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M21.675 44.25h3.625m-23.75 0h20.125"
    fill="none"
  />
</svg>
`,
                        reverse: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M22.65 5.4q0-2-1.55-3.2-1.6-1.15-4.1-1.15-4 0-7.55 2.75-3.75 2.75-3.75 5.95v41.2h.7q.45-1.05 1.2-2.95 1.7-4 4.7-7.95.95-1.1 2.75-3.15 1.95-2.05 2.8-3.1 2.9-3.8 2.9-7.7 0-2.8-.75-4.3.45-1.6.45-3.5 0-3.1-1.85-6.65 4.05-2.65 4.05-6.25m-5.2 6.95q1.15 2.8 1.15 5.15 0 2.75-1.2 4.5t-5.15 4.7q-2.5 2.05-5.4 2.35v-16.5q1.5 1.45 4.4 1.45 3.1 0 6.2-1.65m-1.1 19.35q-5.55 5.6-8.45 6.45 1.75-3.9 2.8-5.5 1.7-2.35 5.2-5.25 2.25-1.9 3.15-3.4v1.35q0 3.4-2.7 6.35z"
  />
</svg>
`,
                        "upper-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M6.3 7.4q-.55 1.1-.55 2.35v41.2h.6q.25 0 1.25-2.95 1.65-4.05 4.7-8 .75-.95 2.8-3.15 1.85-1.9 2.75-3.1 2.95-3.65 2.95-7.65 0-2.9-.8-4.3.45-1.6.45-3.6 0-3.15-1.85-6.55 2.9-2 3.75-4.25h-16.05m5 6.6q2.9 0 6.15-1.75 1.15 2.65 1.15 5.2 0 2.75-1.2 4.5-1.15 1.75-5.1 4.8-2.3 1.8-5.4 2.25v-16.5q1.5 1.5 4.4 1.5m-3.4 24.15q1.75-3.9 2.9-5.5 1.65-2.4 5.05-5.25 2.45-1.95 3.2-3.5l.1 1.4q0 3.35-2.75 6.3-5.6 5.65-8.5 6.55m14.8-32.85q0-1.9-1.6-3.1-1.6-1.15-4.1-1.15-3.95 0-7.5 2.65-2.35 1.8-3.2 3.7h16.05q.35-1 .35-2.1z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M22.35 7.4h2.95m-23.75 0h20.8"
    fill="none"
  />
</svg>
`
                    }, {
                        default: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M32.1 17.6l-4.3-5.6q-1.9-2.55-2.35-3.35-.65-1.1-3.5-7.55h-.8v38.45q-1.45-1.5-4.45-1.5-3.95 0-7.6 2.65-3.75 2.75-3.75 6 0 2 1.6 3.2 1.5 1.1 3.95 1.1 4.05 0 7.7-2.7 3.7-2.75 3.7-6v-28.8q1.05.15 1.75.55.55.2 2.35 1.45 6.1 4.3 6.1 9.5 0 4.35-1.45 7.95-.3.5-.3.9 0 .35.4.35.8 0 1.95-3.4 1.05-3.5 1.05-6.4 0-3.45-2.05-6.8z"
  />
</svg>
`,
                        "under-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M6.15 43.75q-.8 1.42-.8 2.95 0 2 1.6 3.2 1.5 1.1 3.95 1.1 4.05 0 7.7-2.7 2.86-2.126 3.5-4.55h-15.95m2.95-3.05q-1.984 1.455-2.95 3.05h15.95q.2-.712.2-1.45v-10.95h-1.15v8.2q-1.45-1.5-4.45-1.5-3.95 0-7.6 2.65m23-23.1l-4.3-5.6q-1.9-2.55-2.35-3.35-.65-1.1-3.5-7.55h-.8v30.25h1.15v-17.85q1.05.15 1.75.55.55.2 2.35 1.45 6.1 4.3 6.1 9.5 0 4.35-1.45 7.95-.3.5-.3.9 0 .35.4.35.8 0 1.95-3.4 1.05-3.5 1.05-6.4 0-3.45-2.05-6.8z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M22.3 31.35h3.3m-23.75 12.4h4.325m-4.325-12.4h19.3m-14.975 12.4h15.925m-.95-12.4h1.15m-.2 12.4h3.5"
    fill="none"
  />
</svg>
`,
                        "under-si": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M17.7 38h-2.2q-.575.05-1.15.15-2.8.55-5.35 2.55-3.7 2.75-3.7 5.95 0 1.95 1.55 3.2 1.55 1.05 4 1.05 4 0 7.65-2.7 3.75-2.65 3.75-5.9v-4.3h-1.15v1.45q-.9-.9-2.35-1.3-.5-.1-1.05-.15m-2.2 0h2.2q-.525-.05-1.1-.05-.55 0-1.1.05m6.35-36.95h-.75v36.95h1.15v-24.55q1.05.15 1.7.5.55.25 2.4 1.55 6.1 4.25 6.1 9.45 0 4.3-1.45 7.9l-.3.9q0 .4.35.4.85 0 2-3.4 1.05-3.55 1.05-6.45 0-3.45-2.05-6.7l-4.3-5.7q-1.9-2.55-2.4-3.35-.6-1.05-3.5-7.5z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M22.25 38h3.35m-10.1 0h2.225m4.525 0h-4.525m-15.875 0h13.65"
    fill="none"
  />
</svg>
`,
                        do: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M5.85 44.25l-.1.25q-.45 1.1-.45 2.25 0 1.95 1.6 3.2 1.5 1.05 3.95 1.05 4.05 0 7.7-2.65 2.4-1.85 3.25-3.85l.1-.25h-16.05m18.15-30.2q.55.25 2.35 1.45 6.1 4.35 6.1 9.5 0 4.35-1.45 7.95-.3.6-.3.9 0 .4.35.4.85 0 2-3.45 1.05-3.5 1.05-6.4 0-3.5-2.05-6.7l-4.3-5.7q-1.9-2.5-2.4-3.35-.6-1.05-3.5-7.55h-.75v38.45q-1.5-1.5-4.45-1.5-4.05 0-7.65 2.65-2.246 1.731-3.15 3.55h16.05q.35-.936.35-1.95v-28.8q1.05.15 1.75.55z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M21.9 44.25h3.7m-23.75 0h20.049999999999997"
    fill="none"
  />
</svg>
`,
                        reverse: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M22.95 5.4q0-1.95-1.6-3.2-1.55-1.1-4.05-1.1-4 0-7.6 2.7-3.7 2.75-3.7 5.95v41.2h.6q.5 0 .5-.9 2.6-6.55 5.5-9.95 4.05-4.45 5.7-6.75 2.75-3.7 2.75-7.2 0-2.45-1.4-6.65-1.5-4.65-2.85-4.65-.15 0-.25.4.15-.15 1.45 3.35 1.45 3.9 1.45 5.65 0 3.55-1.4 5.75-1.4 2.25-6.2 6.05-2.7 2.2-4.75 2.45v-25.9q1.55 1.45 4.45 1.45 3.95 0 7.6-2.7 3.8-2.75 3.8-5.95z"
  />
</svg>
`,
                        "upper-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M6.5 7.4q-.55 1.1-.55 2.35v41.2h.65q.5 0 .5-.9 2.6-6.55 5.5-10 1.95-2.3 5.7-6.7 2.7-3.75 2.7-7.25 0-2.4-1.35-6.7-1.5-4.65-2.9-4.65-.05 0-.2.45.15-.05 1.45 3.4 1.45 3.85 1.45 5.6 0 3.6-1.4 5.8-1.45 2.3-6.25 6-2.65 2.25-4.7 2.45v-25.9q1.55 1.45 4.4 1.45 3.95 0 7.6-2.65 2.6-1.9 3.45-3.95h-16.05m16.45-2q0-2-1.55-3.2-1.6-1.15-4.1-1.15-4.05 0-7.6 2.75-2.3 1.7-3.2 3.6h16.05q.4-1 .4-2z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M22.55 7.4h3.05m-23.75 0h20.700000000000003"
    fill="none"
  />
</svg>
`
                    }, {
                        default: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M26.4 44.85q0 .85.7 1.55.75.65 1.6.65.95 0 1.75-.65.65-.65.65-1.55 0-1-.65-1.65-.7-.7-1.75-.7-.95 0-1.6.7-.7.65-.7 1.65m-2.3-30.75q.65.3 2.4 1.5 6 4.2 6 9.55 0 4.55-1.4 7.85-.3.6-.3.95 0 .4.4.4.85 0 1.95-3.45 1.1-3.5 1.1-6.4 0-3.25-2.05-6.75l-4.45-5.65q-1.8-2.35-2.35-3.4-.3-.65-3.4-7.55h-.75v38.55q-1.6-1.6-4.6-1.6-3.95 0-7.5 2.7-3.75 2.75-3.75 5.95 0 2 1.6 3.2 1.55 1.15 3.95 1.15 4.05 0 7.7-2.65 3.7-2.75 3.7-6.05v-28.75q1.1.15 1.75.45z"
  />
</svg>
`,
                        "under-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M6.25 43.8q-.8 1.401-.8 2.9 0 2 1.6 3.2 1.5 1.05 3.9 1.05 4.05 0 7.7-2.65 2.904-2.13 3.55-4.5h-15.95m2.9-3.05q-1.966 1.462-2.9 3.05h15.95q.2-.69.2-1.4v-11h-1.15v8.15q-1.65-1.55-4.6-1.55-3.95 0-7.5 2.75m13.25-27.15q1.05.05 1.75.45.45.2 2.35 1.5 5.95 4.25 5.95 9.45 0 4.7-1.4 7.95l-.3.9q0 .45.45.45.8 0 1.9-3.5 1.1-3.5 1.1-6.4 0-3.35-2.05-6.7l-4.4-5.65q-1.8-2.45-2.35-3.45-.35-.75-3.45-7.55h-.7v30.35h1.15v-17.8m6.3 22.35q-.95 0-1.6.7-.7.7-.7 1.7 0 .8.7 1.5.75.7 1.6.7.95 0 1.65-.7.7-.6.7-1.5 0-1-.7-1.7-.6-.7-1.65-.7z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M22.4 31.4h3.2m-23.75 12.4h4.4m-4.4-12.4h19.4m-15 12.4h15.95m-.95-12.4h1.15m-.2 12.4h3.4"
    fill="none"
  />
</svg>
`,
                        "under-si": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M9.15 40.8q-3.75 2.75-3.75 5.95 0 2 1.6 3.2 1.55 1.15 3.95 1.15 4.05 0 7.7-2.65 3.7-2.75 3.7-6.05v-4.35h-1.1v1.65q-1.6-1.6-4.6-1.6-3.95 0-7.5 2.7m14.95-26.7q.65.3 2.4 1.5 6 4.2 6 9.55 0 4.55-1.4 7.85-.3.6-.3.95 0 .4.4.4.85 0 1.95-3.45 1.1-3.5 1.1-6.4 0-3.25-2.05-6.75l-4.45-5.65q-1.8-2.35-2.35-3.4-.3-.65-3.4-7.55h-.75v36.9h1.1v-24.4q1.1.15 1.75.45m2.3 30.75q0 .85.7 1.55.75.65 1.6.65.95 0 1.75-.65.65-.65.65-1.55 0-1-.65-1.65-.7-.7-1.75-.7-.95 0-1.6.7-.7.65-.7 1.65z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M22.35 38.05h3.25m-23.75 0h20.5"
    fill="none"
  />
</svg>
`,
                        do: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M6 44.3q-.55 1.167-.55 2.4 0 2 1.6 3.2 1.5 1.05 3.9 1.05 4.05 0 7.7-2.65 2.596-1.904 3.4-4h-16.05m16.4-30.7q1.05.05 1.75.45.45.2 2.35 1.5 5.95 4.25 5.95 9.45 0 4.7-1.4 7.95l-.3.9q0 .45.45.45.8 0 1.9-3.5 1.1-3.5 1.1-6.4 0-3.35-2.05-6.7l-4.4-5.65q-1.8-2.45-2.35-3.45-.35-.75-3.45-7.55h-.7v38.5q-1.65-1.55-4.6-1.55-3.95 0-7.5 2.75-2.274 1.69-3.15 3.55h16.05q.35-.931.35-1.9v-28.8m6.3 22.35q-.95 0-1.6.7-.7.7-.7 1.7 0 .8.7 1.5.75.7 1.6.7.95 0 1.65-.7.7-.6.7-1.5 0-1-.7-1.7-.6-.7-1.65-.7z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M22.05 44.3h3.55m-23.75 0h20.200000000000003"
    fill="none"
  />
</svg>
`,
                        reverse: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M22.95 5.45q0-1.95-1.5-3.2-1.6-1.15-4.1-1.15-3.95 0-7.6 2.75-3.75 2.75-3.75 5.95v41.2h.6q.55 0 .55-.85 2.45-6.25 5.45-10.05 4.15-4.4 5.75-6.6 2.8-3.8 2.8-7.35 0-2.4-1.45-6.6-1.5-4.65-2.9-4.65l-.15.4q.15.05 1.35 3.4 1.45 3.9 1.45 5.65 0 3.6-1.35 5.7-1.45 2.3-6.25 6.1-2.55 2.15-4.7 2.35v-25.9q1.5 1.45 4.4 1.45 4.05 0 7.7-2.65 3.7-2.75 3.7-5.95m8.75 2.05q0-1-.65-1.75-.7-.65-1.75-.65-.95 0-1.6.65-.7.75-.7 1.75 0 .85.7 1.55.75.65 1.6.65.95 0 1.75-.65.65-.6.65-1.55z"
  />
</svg>
`,
                        "upper-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M6.45 9.45q-.5 1.134-.5 2.35v41.2h.65q.5 0 .5-.9 2.35-6.25 5.5-10.05 4-4.45 5.6-6.65 2.85-3.8 2.85-7.25 0-2.5-1.45-6.7-1.55-4.6-2.9-4.6-.15 0-.15.35 0-.45 1.45 3.45 1.45 3.85 1.45 5.6 0 3.5-1.4 5.75-1.45 2.25-6.2 6.1-2.85 2.2-4.75 2.4v-25.95q1.7 1.5 4.4 1.5 4 0 7.65-2.65 2.557-1.884 3.4-3.95h-16.1m16.1 0q.4-1.004.4-2.05 0-1.9-1.6-3.15-1.55-1.15-4.05-1.15-4.05 0-7.6 2.7-2.369 1.705-3.25 3.65h16.1m8.5-4.45q.7-.65.7-1.5 0-1-.7-1.7-.65-.65-1.65-.65-.9 0-1.6.65-.7.7-.7 1.7 0 .85.7 1.5.75.7 1.6.7 1 0 1.65-.7z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M22.55 9.45h3.05m-23.75 0h20.700000000000003"
    fill="none"
  />
</svg>
`,
                        "on-line": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M28.7 35.95q-.95 0-1.6.7-.7.7-.7 1.7 0 .8.7 1.5.75.7 1.6.7.95 0 1.65-.7.7-.6.7-1.5 0-1-.7-1.7-.6-.7-1.65-.7m-6.3-22.35q1.05.05 1.75.45.45.2 2.35 1.5 5.95 4.25 5.95 9.45 0 4.7-1.4 7.95l-.3.9q0 .45.45.45.8 0 1.9-3.5 1.1-3.5 1.1-6.4 0-3.35-2.05-6.7l-4.4-5.65q-1.8-2.45-2.35-3.45-.35-.75-3.45-7.55h-.7v38.5q-1.65-1.55-4.6-1.55-3.95 0-7.5 2.75-3.7 2.75-3.7 5.95 0 2 1.6 3.2 1.5 1.05 3.9 1.05 4.05 0 7.7-2.65 3.75-2.75 3.75-5.9v-28.8z"
  />
</svg>
`,
                        "on-line-reverse": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M22.95 7.4q0-1.9-1.6-3.15-1.55-1.15-4.05-1.15-4.05 0-7.6 2.7-3.75 2.7-3.75 6v41.2h.65q.5 0 .5-.9 2.35-6.25 5.5-10.05 4-4.45 5.6-6.65 2.85-3.8 2.85-7.25 0-2.5-1.45-6.7-1.55-4.6-2.9-4.6-.15 0-.15.35 0-.45 1.45 3.45 1.45 3.85 1.45 5.6 0 3.5-1.4 5.75-1.45 2.25-6.25 6.1-2.8 2.2-4.7 2.4v-25.95q1.7 1.5 4.4 1.5 3.95 0 7.6-2.65 3.85-2.8 3.85-6m8.1-2.4q.7-.65.7-1.5 0-1-.7-1.7-.65-.65-1.65-.65-.9 0-1.6.65-.7.7-.7 1.7 0 .85.7 1.5.75.7 1.6.7 1 0 1.65-.7z"
  />
</svg>
`
                    }, {
                        default: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M25.55 1.1v38.5q-1.6-1.6-4.55-1.6-3.9 0-7.55 2.7-3.8 2.75-3.8 6 0 2 1.6 3.2 1.5 1.05 3.95 1.05 4.05 0 7.7-2.65 3.7-2.65 3.7-5.95v-41.25h-1.05z"
  />
</svg>
`,
                        "under-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M10.5 43.75q-.85 1.42-.85 2.95 0 2 1.6 3.2 1.5 1.05 3.95 1.05 4.05 0 7.7-2.65 2.898-2.076 3.5-4.55h-15.9m2.95-3.05q-2.011 1.455-2.95 3.05h15.9q.2-.685.2-1.4v-11h-1.05v8.25q-1.6-1.6-4.55-1.6-3.9 0-7.55 2.7m13.15-39.6h-1.05v30.25h1.05v-30.25z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M26.6 31.35h3.3m-23.75 12.4h4.35m-4.35-12.4h19.4m-15.05 12.4h15.925m-.875-12.4h1.05m-.175 12.4h3.475"
    fill="none"
  />
</svg>
`,
                        "under-si": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M22 38q-.525-.05-1.1-.05-.55 0-1.1.05h2.2m-2.2 0q-.55.05-1.1.15-2.75.55-5.35 2.5-3.75 2.7-3.75 6 0 1.95 1.55 3.2 1.55 1.05 3.95 1.05 4.05 0 7.7-2.7 3.75-2.65 3.75-5.9v-4.3h-1.1v1.55q-.95-1-2.5-1.4-.45-.1-.95-.15h-2.2m6.75-36.95h-1.1v36.95h1.1v-36.95z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M26.55 38h3.35m-23.75 0h13.65m2.2 0h4.550000000000001m-6.75 0h2.2"
    fill="none"
  />
</svg>
`,
                        do: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M10.15 44.25l-.1.25q-.45 1.1-.45 2.25 0 1.95 1.6 3.2 1.55 1.05 3.95 1.05 4.05 0 7.7-2.65 2.5-1.75 3.35-3.85l.05-.25h-16.1m16.4-43.15h-1.05v38.55q-1.6-1.6-4.55-1.6-3.9 0-7.55 2.65-2.339 1.731-3.25 3.55h16.1q.3-.925.3-1.85v-41.3z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M26.275 44.25h3.625m-23.75 0h20.125"
    fill="none"
  />
</svg>
`,
                        reverse: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M11.4 12.5q1.45 1.5 4.45 1.5 4 0 7.65-2.65 3.75-2.65 3.75-5.95 0-1.95-1.6-3.2-1.55-1.15-4.05-1.15-3.85 0-7.5 2.7-3.8 2.7-3.8 6v41.2h1.1v-38.45z"
  />
</svg>
`,
                        "upper-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M25.65 2.2q-1.6-1.15-4.1-1.15-3.85 0-7.5 2.65-2.35 1.8-3.3 3.7h16.15q.3-1 .3-2 0-2-1.55-3.2m-2.2 9.15q2.6-1.85 3.45-3.95h-16.15q-.5 1.1-.5 2.35v41.2h1.1v-38.45q1.45 1.5 4.45 1.5 4 0 7.65-2.65z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M26.9 7.4h3m-23.75 0h20.75"
    fill="none"
  />
</svg>
`
                    }, {
                        default: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M29.9 42.4q-.8 0-1.6.7-.65.75-.65 1.65 0 .85.65 1.6.8.65 1.6.65 1 0 1.75-.65.7-.7.7-1.6 0-1-.7-1.65-.75-.7-1.75-.7m-6.3-41.3h-1.1v38.5q-1.55-1.55-4.6-1.55-3.9 0-7.45 2.65-3.8 2.75-3.8 6 0 2 1.6 3.25 1.55 1.05 3.95 1.05 3.95 0 7.65-2.7 3.75-2.7 3.75-6v-41.2z"
  />
</svg>
`,
                        "under-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M7.45 43.8q-.8 1.426-.8 2.95 0 2 1.6 3.2 1.5 1.05 3.9 1.05 4.05 0 7.7-2.65 2.917-2.139 3.55-4.55h-15.95m3-3.1q-2.018 1.487-3 3.1h15.95q.2-.689.2-1.4v-11h-1.15v8.25q-1.6-1.6-4.6-1.6-3.85 0-7.4 2.65m13.15-39.6h-1.15v30.3h1.15v-30.3m7.95 35.6q-.7-.7-1.65-.7-.85 0-1.6.7-.7.75-.7 1.65 0 .85.7 1.6.75.7 1.6.7.95 0 1.65-.7.7-.65.7-1.6 0-.95-.7-1.65z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M23.6 31.4h3.2m-23.75 12.4h4.425m-4.425-12.4h19.4m-14.975 12.4h15.95m-.975-12.4h1.15m-.175 12.4h3.375"
    fill="none"
  />
</svg>
`,
                        "under-si": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M18.95 38.05h-2.15q-3.287.314-6.35 2.6-3.8 2.75-3.8 6 0 2 1.6 3.25 1.55 1.05 3.95 1.05 3.95 0 7.65-2.7 3.75-2.7 3.75-6v-4.2h-1.1v1.5q-1.271-1.271-3.55-1.5m-2.15 0h2.15q-.502-.05-1.05-.05-.535 0-1.1.05m6.8-37h-1.1v37h1.1v-37m6.3 41.3q-.8 0-1.6.7-.65.75-.65 1.65 0 .85.65 1.6.8.65 1.6.65 1 0 1.75-.65.7-.7.7-1.6 0-1-.7-1.65-.75-.7-1.75-.7z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M23.6 38.05h3.2m-9.975 0h2.125m4.65 0h-4.65m-15.9 0h13.775"
    fill="none"
  />
</svg>
`,
                        do: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M7.2 44.3q-.55 1.168-.55 2.4 0 2 1.6 3.2 1.5 1.05 3.9 1.05 4.05 0 7.7-2.65 2.582-1.893 3.35-4h-16m16.4-43.25h-1.15v38.55q-1.6-1.6-4.6-1.6-3.85 0-7.4 2.65-2.359 1.738-3.25 3.65h16q.4-.953.4-1.95v-41.3m7.95 35.6q-.7-.7-1.65-.7-.85 0-1.6.7-.7.75-.7 1.65 0 .85.7 1.6.75.7 1.6.7.95 0 1.65-.7.7-.65.7-1.6 0-.95-.7-1.65z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M23.225 44.3h3.575m-23.75 0h20.174999999999997"
    fill="none"
  />
</svg>
`,
                        reverse: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M24.15 5.3q0-1.9-1.55-3.1-1.6-1.15-4.1-1.15-3.85 0-7.5 2.65-3.8 2.75-3.8 6.05v41.2h1.15v-38.55q1.6 1.6 4.5 1.6 3.9 0 7.55-2.65 3.75-2.75 3.75-6.05m8.05 3.6q.7-.6.7-1.5 0-1-.7-1.7t-1.75-.7q-.9 0-1.6.7-.65.7-.65 1.7 0 .85.65 1.5.8.7 1.6.7 1 0 1.75-.7z"
  />
</svg>
`,
                        "upper-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M20.45 13.35q2.534-1.859 3.35-3.9h-16.1q-.5 1.117-.5 2.3v41.2h1.05v-38.45q1.55 1.55 4.5 1.55 4.05 0 7.7-2.7m3.35-3.9q.4-.979.4-2 0-2-1.65-3.25-1.5-1.15-4-1.15-3.95 0-7.5 2.7-2.448 1.749-3.35 3.7h16.1m9.2-6q0-1-.7-1.7-.7-.65-1.65-.65t-1.6.65q-.7.7-.7 1.7 0 .85.7 1.65.75.65 1.6.65.95 0 1.65-.65.7-.75.7-1.65z"
  />
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M23.8 9.45h3m-23.75 0h20.75"
    fill="none"
  />
</svg>
`,
                        "on-line": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M31.55 36.65q-.7-.7-1.65-.7-.85 0-1.6.7-.7.75-.7 1.65 0 .85.7 1.6.75.7 1.6.7.95 0 1.65-.7.7-.65.7-1.6 0-.95-.7-1.65m-7.95-35.6h-1.15v38.55q-1.6-1.6-4.6-1.6-3.85 0-7.4 2.65-3.8 2.8-3.8 6.05 0 2 1.6 3.2 1.5 1.05 3.9 1.05 4.05 0 7.7-2.65 3.75-2.75 3.75-5.95v-41.3z"
  />
</svg>
`,
                        "on-line-reverse": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <path
    d="M24.2 7.45q0-2-1.65-3.25-1.5-1.15-4-1.15-3.95 0-7.5 2.7-3.85 2.75-3.85 6v41.2h1.05v-38.45q1.55 1.55 4.5 1.55 4.05 0 7.7-2.7 3.75-2.75 3.75-5.9m8.8-4q0-1-.7-1.7-.7-.65-1.65-.65t-1.6.65q-.7.7-.7 1.7 0 .85.7 1.65.75.65 1.6.65.95 0 1.65-.65.7-.75.7-1.65z"
  />
</svg>
`
                    }, {
                        default: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      fill-opacity=".004"
      d="M26.6 39.65v3q0 2.483-1.75 4.5 1.95-2.13 1.95-4.75v-2.65l-.2-.1m-15.45 2.7q.767-.962 1.85-1.9 3.35-2.8 7.05-2.8 3.8 0 5.5 1.9v-.45q-1-1-2.65-1.4-1.15-.3-2.65-.3-3.75 0-7.1 2.8-1.202 1.056-2 2.15m4.15-.45q-4.5 2.9-4.5 5.4 0 2.35 2.75 2.35 3.25 0 7.5-2.8 4.5-2.9 4.5-5.4 0-2.3-2.8-2.3-3.15 0-7.45 2.75z"
    />
    <path
      d="M26.6.9h-1.05v38.650000000000006q-1.7-1.9-5.5-1.9-3.7 0-7.05 2.8-1.083.938-1.85 1.9-1.5 2.083-1.5 4.35 0 2.1 1.75 3.25 1.65 1.15 4.25 1.15 4.2 0 7.55-2.45.953-.715 1.65-1.5 1.75-2.017 1.75-4.5v-41.75m-15.8 46.4q0-2.5 4.5-5.4 4.3-2.75 7.45-2.75 2.8 0 2.8 2.3 0 2.5-4.5 5.4-4.25 2.8-7.5 2.8-2.75 0-2.75-2.35z"
    />
  </g>
</svg>
`,
                        "under-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      fill-opacity=".004"
      d="M15.3 41.85q-1.591 1.019-2.65 2h11.95q1-1.27 1-2.45 0-2.3-2.85-2.3-3.1 0-7.45 2.75m-2.65 2q-1.8 1.762-1.8 3.4 0 2.35 2.7 2.35 3.25 0 7.55-2.8 2.375-1.531 3.5-2.95h-11.95m-2.35 0h-.15q-.65 1.429-.65 2.95 0 2.15 1.75 3.3 1.65 1.1 4.25 1.1 4.2 0 7.55-2.4-3.277 2.25-7.35 2.25-2.6 0-4.25-1.15-1.75-1.1-1.75-3.25 0-1.442.6-2.8m2.75-3.45q.634-.538 1.25-1-.743.517-1.5 1.15-1.801 1.583-2.65 3.3h.15q.842-1.798 2.75-3.45z"
    />
    <path
      d="M10.85 47.25q0-1.638 1.8-3.4h-2.35q-.6 1.358-.6 2.8 0 2.15 1.75 3.25 1.65 1.15 4.25 1.15 4.073 0 7.35-2.25l.1-.1.1-.05q2.77-2.118 3.25-4.8h-1.9q-1.125 1.419-3.5 2.95-4.3 2.8-7.55 2.8-2.7 0-2.7-2.35m3.45-7.85q-.616.462-1.25 1-1.908 1.652-2.75 3.45h2.35q1.059-.981 2.65-2 4.35-2.75 7.45-2.75 2.85 0 2.85 2.3 0 1.18-1 2.45h1.9q.15-.61.15-1.25v-11.15h-1.05v8.05q-1.7-1.9-5.5-1.9-3.029 0-5.8 1.8m12.35-38.55h-1.05v30.6h1.05v-30.6z"
    />
  </g>
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M26.65 31.45h3.25m-19.725 12.4h2.5m11.925 0h1.925m-.925-12.4h1.05m-13.975 12.4h11.925m-18.45 0h4.025m16.35 0h3.375m-23.75-12.4h19.45"
    fill="none"
  />
</svg>
`,
                        "under-si": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      fill-opacity=".004"
      d="M25.55 39.5v-.35q-.94-.94-2.45-1.35h-.8q2.102.416 3.25 1.7m1.05.2v2.9q0 3.45-3.4 6-.519.379-1.05.7.636-.36 1.25-.8 3.4-2.6 3.4-6.05v-2.65l-.2-.1m-11.3 2.15q-4.5 2.9-4.5 5.4 0 2.35 2.75 2.35 3.25 0 7.5-2.8 4.5-2.9 4.5-5.4 0-2.3-2.8-2.3-3.15 0-7.45 2.75m2.8-4.05h-.45q-2.334.64-4.5 2.45l-.45.4.3-.25q2.455-2.052 5.1-2.6m-.45 0h.45q.961-.2 1.95-.2 1.233 0 2.25.2h.8l-.2-.05q-1.15-.3-2.65-.3-1.326 0-2.6.35z"
    />
    <path
      d="M20.05 37.6q-.989 0-1.95.2h4.2q-1.017-.2-2.25-.2m-7.05 2.8l-.3.25-.1.1q-2.95 2.759-2.95 5.9 0 2.1 1.75 3.25 1.65 1.15 4.25 1.15 3.55 0 6.5-1.75.531-.321 1.05-.7 3.4-2.55 3.4-6v-4.8h-1.05v1.7000000000000002q-1.148-1.284-3.25-1.7h-4.2q-2.645.548-5.1 2.6m-2.2 6.85q0-2.5 4.5-5.4 4.3-2.75 7.45-2.75 2.8 0 2.8 2.3 0 2.5-4.5 5.4-4.25 2.8-7.5 2.8-2.75 0-2.75-2.35m15.8-46.4h-1.05v36.95h1.05v-36.95z"
    />
  </g>
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M26.6 37.8h3.3m-12.25 0h.45m5 0h-5m5 0h3.5m-20.45 0h11.5"
    fill="none"
  />
</svg>
`,
                        do: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      fill-opacity=".004"
      d="M26.65 44.05h-.2q-.585 2.552-3.25 4.55-3.35 2.45-7.55 2.45-2.6 0-4.25-1.15l.2.15q1.65 1.1 4.25 1.1 4.2 0 7.55-2.4 2.718-2.078 3.25-4.7m-.05-4.1v2.65q0 .746-.15 1.45h.2q.15-.658.15-1.35v-2.65l-.2-.1m-11.3 1.9q-1.754 1.13-2.85 2.2h11.9q1.2-1.377 1.2-2.65 0-2.3-2.8-2.3-3.15 0-7.45 2.75m-2.85 2.2q-1.65 1.674-1.65 3.2 0 2.35 2.75 2.35 3.25 0 7.5-2.8 2.208-1.423 3.3-2.75h-11.9m13.1-4.55v-.1q-.554-.554-1.3-.95.755.441 1.3 1.05z"
    />
    <path
      d="M12.45 44.05h-2.3q-.5 1.264-.5 2.6 0 2.017 1.6 3.15l.15.1q1.65 1.15 4.25 1.15 4.2 0 7.55-2.45 2.665-1.998 3.25-4.55h-2.1q-1.092 1.327-3.3 2.75-4.25 2.8-7.5 2.8-2.75 0-2.75-2.35 0-1.526 1.65-3.2m14.15-43.2h-1.05v38.65q-.545-.609-1.3-1.05-1.619-.85-4.2-.85-3.7 0-7.05 2.8-2.014 1.744-2.85 3.65h2.3q1.096-1.07 2.85-2.2 4.3-2.75 7.45-2.75 2.8 0 2.8 2.3 0 1.273-1.2 2.65h2.1q.15-.704.15-1.45v-41.75z"
    />
  </g>
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M26.675 44.05h3.225m-19.725 0h2.3m13.975 0h-13.975000000000001m-6.325 0h4.025m16.275 0h.225"
    fill="none"
  />
</svg>
`,
                        reverse: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      fill-opacity=".004"
      d="M10.2 10q0 .514.1.95v-1q0-3.35 3.35-6.25.813-.7 1.65-1.25-.914.559-1.8 1.3-3.3 2.9-3.3 6.25m14.15 1.5q-.242.21-.5.4-3.35 2.45-7.6 2.45-3.2 0-4.9-1.65v.1q.269.282.6.5 1.65 1.1 4.25 1.1 4.2 0 7.55-2.4.313-.239.6-.5m2.8-6.7v-1.5l-1-.55q.769.875 1 2.05m-5.45 5.3q4.5-2.9 4.5-5.4 0-2.3-2.8-2.3-3.15 0-7.45 2.8-4.6 2.9-4.6 5.35 0 2.35 2.85 2.35 3.25 0 7.5-2.8z"
    />
    <path
      d="M26.15 2.75q-.303-.313-.7-.6-1.75-1.25-4.8-1.25-1.88 0-3.65.7l-1.7.85q-.837.55-1.65 1.25-3.35 2.9-3.35 6.25v41.1h1.05v-38.35q1.7 1.65 4.9 1.65 4.25 0 7.6-2.45.258-.19.5-.4 2.9-2.366 2.9-5.6 0-.575-.1-1.1-.231-1.175-1-2.05m.05 1.95q0 2.5-4.5 5.4-4.25 2.8-7.5 2.8-2.85 0-2.85-2.35 0-2.45 4.6-5.35 4.3-2.8 7.45-2.8 2.8 0 2.8 2.3z"
    />
  </g>
</svg>
`,
                        "upper-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      fill-opacity=".004"
      d="M10.7 7.5h-.05q-.45 1.17-.45 2.4 0 .364.05.7v-.7q0-1.234.45-2.4m-.05 0h.05q.802-2 2.95-3.8 2.442-2.109 5.1-2.7-2.725.54-5.25 2.65-2.088 1.835-2.85 3.85m14.2 0q1.35-1.469 1.35-2.85 0-2.3-2.8-2.3-3.1 0-7.4 2.85-1.871 1.192-3 2.3h11.85m-3.2 2.55q2.086-1.306 3.2-2.55h-11.85q-1.55 1.587-1.55 3 0 2.35 2.7 2.35 3.3 0 7.5-2.8m-10.2 2.6v.15q.229.222.5.4.685.456 1.5.7-1.177-.402-2-1.25m14.65-10v.1q.811.86 1.05 2.05v-1.6l-1.05-.55m-.7-.5q.269.189.5.4-.81-.81-2.05-1.25.866.342 1.55.85z"
    />
    <path
      d="M24.85 7.5q-1.114 1.244-3.2 2.55-4.2 2.8-7.5 2.8-2.7 0-2.7-2.35 0-1.413 1.55-3h-2.3q-.45 1.166-.45 2.4v41.150000000000006h1.2v-38.4q.823.848 2 1.25 1.247.45 2.85.45 4.25 0 7.5-2.45 2.634-1.909 3.25-4.4h-2.2m1.25-4.75l-.2-.2q-.231-.211-.5-.4-.684-.508-1.55-.85-.3-.063-.6-.15-1.112-.29-2.55-.3h-.1q-.913.088-1.85.15-2.658.591-5.1 2.7-2.148 1.8-2.95 3.8h2.3q1.129-1.108 3-2.3 4.3-2.85 7.4-2.85 2.8 0 2.8 2.3 0 1.381-1.35 2.85h2.2q.2-.772.2-1.6 0-.569-.1-1.1-.239-1.19-1.05-2.05z"
    />
  </g>
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M27.05 7.5h2.85m-19.2 0h2.325m11.85 0h2.175m-20.9 0h4.5m2.375 0h11.85m-14.225 0h.05"
    fill="none"
  />
  <path d="M25.9 2.55l.2.1" fill="none" />
</svg>
`
                    }, {
                        default: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      fill-opacity=".004"
      d="M23.95 39.7v2.95q0 1.963-1.1 3.6 1.25-1.734 1.25-3.8v-2.65l-.15-.1m-3.75-1.95q-1.15-.3-2.65-.3-3.75 0-7.1 2.8-1.464 1.287-2.3 2.65.831-1.265 2.2-2.45 3.3-2.8 7-2.8 3.75 0 5.5 1.95v-.45q-1-1-2.65-1.4m-.1 1.4q-3.15 0-7.45 2.85-4.55 2.85-4.55 5.3 0 2.35 2.8 2.35 3.25 0 7.5-2.8 4.45-2.9 4.45-5.4 0-2.3-2.75-2.3z"
    />
    <path
      d="M23.95.9h-1.1v38.7q-1.75-1.95-5.5-1.95-3.7 0-7 2.8-1.369 1.185-2.2 2.45-1.15 1.86-1.15 3.9 0 2.05 1.75 3.2 1.6 1.1 4.2 1.1 4.25 0 7.6-2.4 1.493-1.12 2.3-2.45 1.1-1.637 1.1-3.6v-41.75m-11.3 41.1q4.3-2.85 7.45-2.85 2.75 0 2.75 2.3 0 2.5-4.45 5.4-4.25 2.8-7.5 2.8-2.8 0-2.8-2.35 0-2.45 4.55-5.3m17.65.3q-.85 0-1.6.65-.7.8-.7 1.7 0 .85.7 1.5.75.7 1.6.7.95 0 1.75-.7.65-.6.65-1.5 0-1-.65-1.7-.8-.65-1.75-.65z"
    />
  </g>
</svg>
`,
                        "under-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      fill-opacity=".004"
      d="M10.25 43.6q-2.2 1.948-2.2 3.7 0 2.35 2.75 2.35 3.25 0 7.6-2.8 2.569-1.693 3.65-3.25h-11.8m9.8-4.5q-3.1 0-7.45 2.8-1.362.868-2.35 1.7h11.8q.75-1.11.75-2.15 0-2.35-2.75-2.35m-12.3 4.5h-.3q-.65 1.429-.65 2.95 0 2.065 1.6 3.2-1.4-1.117-1.4-3.05 0-1.601.75-3.1m-.3 0h.3q.851-1.636 2.6-3.15 3.25-2.8 7-2.8 3.8 0 5.45 1.9v-.2l-.1-.05v.1l-.2-.2q-1-1-2.65-1.4-1.15-.3-2.65-.3-3.75 0-7.1 2.8-1.801 1.583-2.65 3.3z"
    />
    <path
      d="M12.6 41.9q4.35-2.8 7.45-2.8 2.75 0 2.75 2.35 0 1.04-.75 2.15h1.8q.1-.467.1-.95v-11.45h-1.15v8.35q-1.65-1.9-5.45-1.9-3.75 0-7 2.8-1.749 1.514-2.6 3.15h2.5q.988-.832 2.35-1.7m-4.85 1.7q-.75 1.499-.75 3.1 0 1.933 1.4 3.05l.15.1.2.15q1.6 1.1 4.15 1.1 4.25 0 7.6-2.4 2.967-2.236 3.35-5.1h-1.8q-1.081 1.557-3.65 3.25-4.35 2.8-7.6 2.8-2.75 0-2.75-2.35 0-1.752 2.2-3.7h-2.5m16.2-42.7h-1.15v30.3h1.15v-30.3m6.3 34.9q-.9 0-1.6.7-.7.7-.7 1.65 0 .85.7 1.55.75.7 1.6.7 1 0 1.7-.7.65-.6.65-1.55 0-.95-.65-1.65t-1.7-.7z"
    />
  </g>
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M23.95 31.2h3.25m-19.725 12.4h2.8m11.775 0h1.825m-1.075-12.4h1.15m-20.5 12.4h4.025m2.8 0h11.775m1.825 0h3.325m-23.75-12.4h19.35"
    fill="none"
  />
  <path id="c" d="M22.5 39.2l.2.1" fill="none" />
</svg>
`,
                        "under-si": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      fill-opacity=".004"
      d="M22.85 39.6v-.4q-.94-.94-2.45-1.35h-.85q2.11.424 3.3 1.75m1.25.25l-.15-.1v2.9q0 2.511-1.75 4.5 1.9-2.071 1.9-4.65v-2.65m-9.15-2q-2.334.64-4.5 2.45-.975.856-1.65 1.75.648-.819 1.55-1.6 2.418-2.052 5.05-2.6h-.45m5.25-.05q-1.15-.3-2.65-.3-1.326 0-2.6.35h.45q.961-.2 1.95-.2 1.201 0 2.2.2h.85l-.2-.05m-.1 1.35q-3.15 0-7.45 2.85-4.55 2.85-4.55 5.3 0 2.35 2.8 2.35 3.25 0 7.5-2.8 4.45-2.9 4.45-5.4 0-2.3-2.75-2.3z"
    />
    <path
      d="M17.35 37.65q-.989 0-1.95.2h4.15q-.999-.2-2.2-.2m-8.55 4.4q-1.8 2.229-1.8 4.75 0 2.05 1.75 3.2 1.6 1.1 4.2 1.1 4.25 0 7.6-2.4.961-.721 1.65-1.55 1.75-1.989 1.75-4.5v-4.8h-1.1v1.75q-1.19-1.326-3.3-1.75h-4.15q-2.632.548-5.05 2.6-.902.781-1.55 1.6m3.85-.05q4.3-2.85 7.45-2.85 2.75 0 2.75 2.3 0 2.5-4.45 5.4-4.25 2.8-7.5 2.8-2.8 0-2.8-2.35 0-2.45 4.55-5.3m11.3-41.1h-1.1v36.95h1.1v-36.95m6.35 41.4q-.85 0-1.6.65-.7.8-.7 1.7 0 .85.7 1.5.75.7 1.6.7.95 0 1.75-.7.65-.6.65-1.5 0-1-.65-1.7-.8-.65-1.75-.65z"
    />
  </g>
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M23.95 37.85h3.25m-23.75 0h11.5m5.45 0h3.5500000000000003m-3.55 0h-5.45"
    fill="none"
  />
</svg>
`,
                        do: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      fill-opacity=".004"
      d="M23.95 44.1h-.15q-.595 2.561-3.3 4.6-3.35 2.4-7.6 2.4-2.432 0-4-1 1.65 1.1 4.25 1.1 4.2 0 7.55-2.4 2.718-2.078 3.25-4.7m.15-4l-.15-.1v2.65q0 .745-.15 1.45h.15q.15-.658.15-1.35v-2.65m-11.5 1.8q-1.774 1.13-2.85 2.2h11.9q1.15-1.377 1.15-2.65 0-2.35-2.75-2.35-3.1 0-7.45 2.8m-2.85 2.2q-1.7 1.674-1.7 3.2 0 2.35 2.75 2.35 3.25 0 7.6-2.8 2.159-1.423 3.25-2.75h-11.9m13.05-4.55v-.15q-.612-.593-1.45-1 .858.468 1.45 1.15z"
    />
    <path
      d="M9.75 44.1h-2.25q-.5 1.264-.5 2.6 0 2.15 1.75 3.3l.15.1q1.568 1 4 1 4.25 0 7.6-2.4 2.705-2.039 3.3-4.6h-2.15q-1.091 1.327-3.25 2.75-4.35 2.8-7.6 2.8-2.75 0-2.75-2.35 0-1.526 1.7-3.2m14.2-43.2h-1.15v38.65q-.592-.682-1.45-1.15-1.563-.75-4-.75-3.75 0-7 2.8-2.014 1.744-2.85 3.65h2.25q1.076-1.07 2.85-2.2 4.35-2.8 7.45-2.8 2.75 0 2.75 2.35 0 1.273-1.15 2.65h2.15q.15-.705.15-1.45v-41.75m6.3 34.9q-.9 0-1.6.7-.7.7-.7 1.65 0 .85.7 1.55.75.7 1.6.7 1 0 1.7-.7.65-.6.65-1.55 0-.95-.65-1.65t-1.7-.7z"
    />
  </g>
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M23.975 44.1h3.225m-19.675 0h2.225m11.9 0h2.15m-20.35 0h4.075m2.225 0h11.9m2.15 0h.175"
    fill="none"
  />
</svg>
`,
                        reverse: `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      fill-opacity=".004"
      d="M8.75 12.75v.2q.229.222.5.4 1.238.825 3 1-2.214-.276-3.5-1.6m5.85-11.2q-1.945.7-3.8 2.25-3.3 2.9-3.3 6.25 0 .364.05.7v-.75q0-3.35 3.4-6.2 1.776-1.534 3.65-2.25m6.5 10.45l-.4.3.35-.25.3-.25-.25.2m2.3-9.2v.05q.811.861 1.05 2.05v-1.55l-1.05-.55m.1 1.95q0-2.3-2.8-2.3-3.1 0-7.4 2.85-4.55 2.9-4.55 5.3 0 2.35 2.7 2.35 3.3 0 7.5-2.8 4.55-2.85 4.55-5.4z"
    />
    <path
      d="M23.4 2.85l-.1-.1q-.27-.268-.6-.5-1.75-1.3-4.7-1.3-1.732 0-3.4.6-1.874.716-3.65 2.25-3.4 2.85-3.4 6.2v41.15h1.2v-38.400000000000006q1.286 1.324 3.5 1.6l1.25.1h.1q3.839-.027 6.95-2.1l.15-.05.4-.3.25-.2q3.2-2.424 3.2-5.8 0-.568-.1-1.1-.239-1.189-1.05-2.05m-2.7-.4q2.8 0 2.8 2.3 0 2.55-4.55 5.4-4.2 2.8-7.5 2.8-2.7 0-2.7-2.35 0-2.4 4.55-5.3 4.3-2.85 7.4-2.85m11.9 3.4q-.7-.7-1.75-.7-.9 0-1.6.7-.7.75-.7 1.75 0 .8.7 1.5.75.7 1.6.7 1 0 1.75-.7.65-.6.65-1.5 0-1-.65-1.75z"
    />
  </g>
  <path d="M23.3 2.75l.1.05" fill="none" />
</svg>
`,
                        "upper-ra": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      fill-opacity=".004"
      d="M10.25 9.25q-1.6 1.62-1.6 3.1 0 2.3 2.8 2.3 3.2 0 7.55-2.8 2.09-1.338 3.2-2.6h-11.95m-2.25 0h-.05q-.45 1.17-.45 2.4 0 .364.05.7v-.6q0-1.29.45-2.5m14.2 0q1.25-1.424 1.25-2.75 0-2.35-2.8-2.35-3.1 0-7.45 2.8-1.857 1.183-2.95 2.3h11.95m1-4.95q-1-1-2.65-1.4-1.15-.3-2.65-.3-3.75 0-7.1 2.8-2.088 1.835-2.85 3.85h.05q.821-1.981 2.9-3.75 3.3-2.8 7-2.8 3.05 0 4.8 1.2 1.42 1.075 1.75 2.7v-1.65l-1.05-.55v.1l-.2-.2z"
    />
    <path
      d="M24.35 9.25h-2.15q-1.11 1.262-3.2 2.6-4.35 2.8-7.55 2.8-2.8 0-2.8-2.3 0-1.48 1.6-3.1h-2.25q-.45 1.21-.45 2.5v41.050000000000004h1.1v-38.3q1.75 1.6 4.85 1.6 4.25 0 7.6-2.45 2.634-1.909 3.25-4.4m-2.15 0h2.15q.2-.772.2-1.6 0-.546-.1-1.05-.33-1.625-1.75-2.7-1.75-1.2-4.8-1.2-3.7 0-7 2.8-2.079 1.769-2.9 3.75h2.25q1.093-1.117 2.95-2.3 4.35-2.8 7.45-2.8 2.8 0 2.8 2.35 0 1.326-1.25 2.75m11.15-5.95q0-1-.7-1.65-.65-.7-1.65-.7-.9 0-1.6.7-.7.65-.7 1.65 0 .85.7 1.55.75.65 1.6.65 1 0 1.65-.65.7-.7.7-1.55z"
    />
  </g>
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M27.2 9.25h-5m-18.75 0h4.5m14.25 0h-14.249999999999998"
    fill="none"
  />
  <path d="M23.2 4.3l.2.1" fill="none" />
</svg>
`,
                        "on-line": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      d="M30.25 35.8q-.9 0-1.6.7-.7.7-.7 1.65 0 .85.7 1.55.75.7 1.6.7 1 0 1.65-.7.7-.6.7-1.55 0-.95-.7-1.65-.6-.7-1.65-.7m-6.3-34.9h-1.15v38.65q-1.65-1.9-5.5-1.9-3.7 0-6.95 2.8-3.35 2.9-3.35 6.25 0 2.15 1.75 3.3 1.6 1.1 4.15 1.1 4.25 0 7.6-2.4 3.45-2.6 3.45-6.05v-41.75m-11.35 41q4.35-2.8 7.45-2.8.637 0 1.1.1.957.27 1.35.95.3.531.3 1.3 0 2.5-4.4 5.4-4.35 2.8-7.6 2.8-2.75 0-2.75-2.35 0-2.5 4.55-5.4z"
    />
    <path
      fill-opacity=".004"
      d="M20.05 39.1q-3.1 0-7.45 2.8-4.55 2.9-4.55 5.4 0 2.35 2.75 2.35 3.25 0 7.6-2.8 4.4-2.9 4.4-5.4 0-.769-.3-1.3l-.4-.2v.05q-.1-.05-.15-.15-.353-.353-.8-.65-.463-.1-1.1-.1z"
    />
  </g>
  <path d="M21.95 39.85l.15.1" fill="none" />
</svg>
`,
                        "on-line-reverse": `
<svg preserveAspectRatio="none" width="36" height="52" viewBox="0 0 36 52">
  <g>
    <path
      d="M24.55 7.65q0-2.35-1.85-3.75-1.75-1.2-4.8-1.2-3.7 0-7 2.8-3.35 2.85-3.35 6.25v41.05h1.1v-38.3q1.75 1.6 4.85 1.6 4.25 0 7.6-2.45 3.45-2.5 3.45-6m-3.9-3.5q.834 0 1.4.2.687.241 1 .75.4.544.4 1.4 0 2.5-4.45 5.35-4.35 2.8-7.55 2.8-2.8 0-2.8-2.3 0-2.5 4.55-5.4 4.35-2.8 7.45-2.8m12.7-.85q0-1-.7-1.65-.65-.7-1.65-.7-.9 0-1.6.7-.7.65-.7 1.65 0 .85.7 1.55.75.65 1.6.65 1 0 1.65-.65.7-.7.7-1.55z"
    />
    <path
      fill-opacity=".004"
      d="M22.65 4.85q-.27-.27-.6-.5-.566-.2-1.4-.2-3.1 0-7.45 2.8-4.55 2.9-4.55 5.4 0 2.3 2.8 2.3 3.2 0 7.55-2.8 4.45-2.85 4.45-5.35 0-.856-.4-1.4l-.25-.15v.05q-.1-.05-.15-.15z"
    />
  </g>
  <path d="M22.65 4.85l.15.1" fill="none" />
</svg>
`
                    }, {
                        default: v,
                        "under-ra": `
<svg preserveAspectRatio="none" width="34" height="22" viewBox="0 0 34 22">
  <g>
    <path
      fill-opacity=".004"
      d="M22.6 14.25q-.25-.65-.65-1.35-1.05-2.25-2.5-3.25-1.4-1-3.9-1-.697 0-1.3.05-1.117.645-2.2 1.55-.629.553-1.15 1.1-.1.516-.1 1.1 0 .9.2 1.8h11.6m-.25 4.2v-.05q.57-.625.75-1.6 0-1.1-.5-2.55h-11.6q.45 1.8 1.85 3.3 2.05 2.3 4.4 2.3 2.164 0 3.3-.3.903-.443 1.75-1.05l.05-.05m2.3-9.1l-.2-.2q-1-1-2.65-1.4-1.15-.3-2.65-.3-.874 0-1.75.15 3.961.048 7.25 1.75m0 0l.3.15q.397.229.75.45v-.15l-1.05-.55v.1z"
    />
    <path
      d="M22.35 18.4v.05q-.481.613-1.3.95-.218.089-.5.15-1.136.3-3.3.3-2.35 0-4.4-2.3-1.4-1.5-1.85-3.3h-5.6q0 3.1 3.25 4.9 1.371.818 3.1 1.25 1.167.456 2.65.5 1.087.1 2.25.1 5.4 0 8.6-1.75 3.25-1.85 3.25-5h-5.9q.5 1.45.5 2.55-.18.975-.75 1.6m2.6-8.9l-.3-.15q-3.289-1.702-7.25-1.75h-.2q-4.75 0-8.15 1.8-3.65 2-3.65 4.85h5.6q-.2-.9-.2-1.8 0-.584.1-1.1.521-2.229 3.35-2.65.603-.05 1.3-.05 2.5 0 3.9 1 1.45 1 2.5 3.25.4.7.65 1.35h5.9q0-2.398-2.8-4.3-.353-.221-.75-.45z"
    />
  </g>
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M5.4 14.25h5.6m17.5 0h-17.5m-9.1 0h3.5m23.1 0h3.6m-30.2-12.4h30.2"
    fill="none"
  />
  <path d="M24.45 9.15l.2.1" fill="none" />
</svg>
`,
                        "under-si": `
<svg preserveAspectRatio="none" width="34" height="22" viewBox="0 0 34 22">
  <g>
    <path
      d="M18.5 7.65q-.681-.05-1.4-.05-2.092 0-4 .35h7.65q-1.07-.219-2.25-.3m2.95.45q-.335-.082-.7-.15h-7.65l-.7.15q-1.85.45-3.45 1.3-3.6 2-3.6 4.9 0 3.05 3.25 4.85 1.396.833 3.15 1.3 2.041.521 4.55.55h.3q5.35 0 8.55-1.75 3.25-1.85 3.25-4.95 0-2.237-2.35-4-.538-.418-1.2-.8-1.65-.95-3.4-1.4m1.6 8.7q-.4 1.9-2.05 2.6-1.15.5-3.8.5-2.35 0-4.45-2.35-2.05-2.25-2.05-5.05v-.3q.186-3.388 4.35-3.55h.4q2.5 0 3.95 1 1.45 1 2.5 3.3 1.15 2.2 1.15 3.85z"
    />
    <path
      fill-opacity=".004"
      d="M21 19.4q1.65-.7 2.05-2.6 0-1.65-1.15-3.85-1.05-2.3-2.5-3.3t-3.95-1h-.4q-1.359.671-2.65 1.75-.996.876-1.7 1.8v.3q0 2.8 2.05 5.05 2.1 2.35 4.45 2.35 2.65 0 3.8-.5m1.35-11.45h-1.6q.365.068.7.15 1.75.45 3.4 1.4.662.382 1.2.8v-.35l-1.05-.55v.1l-.2-.2q-.94-.94-2.45-1.35m-1.6 0h1.6l-.2-.05q-1.15-.3-2.65-.3-.497 0-1 .05 1.18.081 2.25.3m-4.45 13.05q-2.509-.029-4.55-.55 1.415.6 3.35.6.616 0 1.2-.05z"
    />
  </g>
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M20.775 7.95h11.325m-30.2 0h18.875"
    fill="none"
  />
  <path d="M24.8 9.3l.2.1" fill="none" />
</svg>
`,
                        do: `
<svg preserveAspectRatio="none" width="34" height="22" viewBox="0 0 34 22">
  <g>
    <path
      fill-opacity=".004"
      d="M22.65 14.4l-.15-.25h-11.55l.1.25q.4 1.7 1.75 3.2 2.05 2.3 4.45 2.3 2.65 0 3.8-.45 1.65-.7 2.05-2.6 0-1.05-.45-2.45m-.15-.25q-.266-.551-.55-1.2-1.05-2.25-2.5-3.25t-3.95-1h-.8q-1.17.655-2.3 1.6-.952.836-1.65 1.7v.5q0 .862.2 1.65h11.55m3.55-4.3l-1.05-.55v.1l-.2-.2q-1-1-2.65-1.4-1.15-.3-2.65-.3-.896 0-1.8.15 3.94.13 7.2 1.9.63.359 1.15.75v-.45z"
    />
    <path
      d="M28.5 14.15h-6l.15.25q.45 1.4.45 2.45-.4 1.9-2.05 2.6-1.15.45-3.8.45-2.4 0-4.45-2.3-1.35-1.5-1.75-3.2l-.1-.25h-5.6v.25q.1 3 3.3 4.8 3.1 1.85 7.95 1.85 5.4 0 8.6-1.75 3.2-1.85 3.3-4.9v-.25m-2.45-3.85q-.52-.391-1.15-.75-3.26-1.77-7.2-1.9h-.55q-4.7 0-8.15 1.8-3.523 1.931-3.65 4.7h5.6q-.2-.788-.2-1.65v-.5q.289-2.991 3.95-3.3h.8q2.5 0 3.95 1 1.45 1 2.5 3.25.284.649.55 1.2h6q-.108-2.147-2.45-3.85z"
    />
  </g>
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M32.1 14.15h-9.575m-20.625 0h3.45m17.175 0h-17.175"
    fill="none"
  />
  <path d="M24.8 9.2l.2.1" fill="none" />
</svg>
`,
                        reverse: v,
                        "upper-ra": `
<svg preserveAspectRatio="none" width="34" height="22" viewBox="0 0 34 22">
  <g>
    <path
      fill-opacity=".004"
      d="M22.65 14.4l-.15-.25h-11.55l.1.25q.4 1.7 1.75 3.2 2.05 2.3 4.45 2.3 2.65 0 3.8-.45 1.65-.7 2.05-2.6 0-1.05-.45-2.45m-.15-.25q-.266-.551-.55-1.2-1.05-2.25-2.5-3.25t-3.95-1h-.8q-1.17.655-2.3 1.6-.952.836-1.65 1.7v.5q0 .862.2 1.65h11.55m3.55-4.3l-1.05-.55v.1l-.2-.2q-1-1-2.65-1.4-1.15-.3-2.65-.3-.896 0-1.8.15 3.94.13 7.2 1.9.63.359 1.15.75v-.45z"
    />
    <path
      d="M28.5 14.15h-6l.15.25q.45 1.4.45 2.45-.4 1.9-2.05 2.6-1.15.45-3.8.45-2.4 0-4.45-2.3-1.35-1.5-1.75-3.2l-.1-.25h-5.6v.25q.1 3 3.3 4.8 3.1 1.85 7.95 1.85 5.4 0 8.6-1.75 3.2-1.85 3.3-4.9v-.25m-2.45-3.85q-.52-.391-1.15-.75-3.26-1.77-7.2-1.9h-.55q-4.7 0-8.15 1.8-3.523 1.931-3.65 4.7h5.6q-.2-.788-.2-1.65v-.5q.289-2.991 3.95-3.3h.8q2.5 0 3.95 1 1.45 1 2.5 3.25.284.649.55 1.2h6q-.108-2.147-2.45-3.85z"
    />
  </g>
  <path
    stroke="#000"
    stroke-width="1.5"
    stroke-linejoin="bevel"
    d="M32.1 14.15h-9.575m-20.625 0h3.45m17.175 0h-17.175"
    fill="none"
  />
  <path d="M24.8 9.2l.2.1" fill="none" />
</svg>
`
                    }, {
                        default: f,
                        "under-ra": f,
                        "under-si": f,
                        do: f,
                        reverse: f,
                        "upper-ra": f
                    }, {
                        default: C,
                        "under-ra": C,
                        "under-si": C,
                        do: C,
                        reverse: C,
                        "upper-ra": C
                    }, {
                        default: w,
                        "under-ra": w,
                        "under-si": w,
                        do: w,
                        reverse: w,
                        "upper-ra": w
                    }, {
                        default: b,
                        "under-ra": b,
                        "under-si": b,
                        do: b,
                        reverse: b,
                        "upper-ra": b
                    }, {
                        default: x,
                        "under-ra": x,
                        "under-si": x,
                        do: x,
                        reverse: x,
                        "upper-ra": x
                    }, {
                        default: y,
                        "under-ra": y,
                        "under-si": y,
                        do: y,
                        reverse: y,
                        "upper-ra": y
                    }, {
                        default: A,
                        "under-ra": A,
                        "under-si": A,
                        do: A,
                        reverse: A,
                        "upper-ra": A
                    }, {
                        default: D,
                        "under-ra": D,
                        "under-si": D,
                        do: D,
                        reverse: D,
                        "upper-ra": D
                    }];
                class L {
                    initElement() {
                        this.attachedNotes = [], this.box = this.root.querySelector(".note-container"), this.areas = Array.from(this.root.querySelectorAll(".area"))
                    }
                    initEventListener() {
                        this.root.addEventListener("click", e => {
                            if (this.isDeleteMode) {
                                let t = window.musicPlayingState;
                                if (null == t ? void 0 : t.isPlaying) return void console.log("⚠️ 재생 중에는 음표를 삭제할 수 없습니다");
                                let i = e.target;
                                console.log("target :: ", i);
                                let s = i.closest(".note-wrap");
                                if (s) {
                                    let e = Array.from(this.box.children).indexOf(s),
                                        t = s.querySelector(".note");
                                    t.removeEventListener("pointerdown", this.downHandler), this.attachedBeat -= Number.parseFloat(t.dataset.beat ?? "1"), s.remove(), console.log("total attached beat :: ", this.attachedBeat), r(window, {
                                        message: "REMOVED_NOTE",
                                        self: this,
                                        noteIndex: e
                                    })
                                }
                            }
                        }), this.downHandler = this.hnDown.bind(this), this.moveHandler = this.hnMove.bind(this), this.upHandler = this.hnUp.bind(this)
                    }
                    clear() {
                        for (let e of (this.box.innerHTML = "", this.attachedBeat = 0, this.attachedNotes)) e.removeEventListener("pointerdown", this.downHandler);
                        this.attachedNotes = []
                    }
                    set deleteMode(e) {
                        this.isDeleteMode = e, console.log("deleteMode :: ", e), e ? this.root.classList.add("delete-mode") : this.root.classList.remove("delete-mode")
                    }
                    hasPointer(e, t) {
                        var i = this.root;
                        if (!i || "function" != typeof i.getBoundingClientRect) return console.error("유효한 엘리먼트가 아닙니다."), !1;
                        let s = i.getBoundingClientRect();
                        return e >= s.left && e <= s.right && t >= s.top && t <= s.bottom
                    }
                    resetClosestArea() {
                        this.closestArea && (this.closestArea.classList.remove("on"), this.closestArea = null)
                    }
                    updateClosestArea(e, t) {
                        let i = 1 / 0,
                            s = this.root.getBoundingClientRect();
                        for (let o of (e -= s.left, t -= s.top, this.areas)) {
                            let a = o.getBoundingClientRect(),
                                n = a.top - s.top + a.height / 2,
                                r = Math.abs(t - n),
                                h = a.left - s.left,
                                d = h + a.width;
                            e >= h && e <= d && r < i && (i = r, this.closestArea = o)
                        }
                        i > 10 && (this.closestArea = null);
                        let o = this.closestArea;
                        for (let e of this.areas) e.classList.remove("on");
                        if (o) {
                            var a, n;
                            o.classList.add("on");
                            let e = this.areas.length - 1 - this.areas.indexOf(o);
                            null == (a = (n = window).debugLog) || a.call(n, "\uD83D\uDCE4 PLAY_SYLLABLE 메시지 전송", {
                                areaIndex: e
                            }), r(window, {
                                message: "PLAY_SYLLABLE",
                                self: this,
                                areaIndex: e
                            })
                        }
                    }
                    attachNote(e, t, i) {
                        let s = window.musicPlayingState;
                        if (null == s ? void 0 : s.isPlaying) {
                            console.log("⚠️ 재생 중에는 음표를 추가할 수 없습니다"), r(window, {
                                message: "CANCEL_DRAG",
                                self: this
                            });
                            return
                        }
                        if (!this.closestArea) return void r(window, {
                            message: "CANCEL_DRAG",
                            self: this
                        });
                        let o = Number.parseFloat(e.dataset.beat ?? "1");
                        if (this.attachedBeat + o > this.MAXIMUM_BEAT) return void r(window, {
                            message: "OVER_MAXIMUM_BEAT",
                            self: this
                        });
                        let a = e.querySelector(".head"),
                            n = Array.from(this.box.children),
                            d = -1;
                        for (let e = 0, t = n.length; e < t; ++e)
                            if (function(e, t) {
                                    let i = e.getBoundingClientRect(),
                                        s = t.getBoundingClientRect(),
                                        o = i.left,
                                        a = i.top,
                                        n = i.right,
                                        r = i.bottom,
                                        h = s.left,
                                        d = s.top,
                                        u = s.right,
                                        l = s.bottom,
                                        c = !0;
                                    o < h && n < h && (c = !1), o > u && n > u && (c = !1);
                                    let g = !0;
                                    return a < d && r < d && (g = !1), a > l && r > l && (g = !1), c && g
                                }(a, n[e])) {
                                console.log("hit :: ", e), d = e;
                                break
                            } let l = Number.parseInt(e.dataset.itemIndex ?? "-1"),
                            c = document.createElement("div");
                        if (c.classList.add("note-wrap"), c.style.width = `${this.wrapWidth[l]}px`, c.appendChild(e), d > -1) {
                            let e = n[d];
                            e.nextSibling ? this.box.insertBefore(c, e.nextSibling) : this.box.appendChild(c)
                        } else this.box.appendChild(c);
                        let g = window.bound.scale ?? 1,
                            p = this.root.getBoundingClientRect(),
                            m = this.closestArea.getBoundingClientRect();
                        a.getBoundingClientRect();
                        let v = e.offsetHeight;
                        if (l < 8) {
                            let t = Number.parseFloat(h(a, "left").replace("px", ""));
                            console.log("defaultHeadX :: ", t);
                            let i = (m.top - p.top + m.height) / g - v + 1;
                            if (this.closestArea.dataset.reverse && l < 7) {
                                e.classList.add("reverse");
                                let t = Number.parseFloat(h(a, "top").replace("px", ""));
                                i = (m.top - p.top) / g - t
                            }
                            let s = this.closestArea.dataset.scale;
                            if (s && e.classList.add(s), this.closestArea.dataset.line) {
                                e.classList.add("line");
                                let t = Number.parseFloat(h(a, "top").replace("px", ""));
                                i = (m.top - p.top) / g - t
                            }
                            let o = e.querySelector(".svg-wrap");
                            if (e.classList.contains("reverse") && (o.innerHTML = q[l].reverse), e.classList.contains("under-ra") && (o.innerHTML = q[l]["under-ra"]), e.classList.contains("under-si") && (o.innerHTML = q[l]["under-si"]), e.classList.contains("do") && (o.innerHTML = q[l].do), e.classList.contains("upper-ra")) {
                                o.innerHTML = q[l]["upper-ra"];
                                let e = Number.parseFloat(h(a, "top").replace("px", ""));
                                i = (m.top - p.top) / g - e
                            }
                            e.classList.contains("line") && q[l]["on-line"] && (o.innerHTML = q[l]["on-line"]), e.classList.contains("line") && e.classList.contains("reverse") && q[l]["on-line-reverse"] && (o.innerHTML = q[l]["on-line-reverse"]);
                            let n = this.getPrevNote(e);
                            8 === Number.parseInt((null == n ? void 0 : n.dataset.itemIndex) ?? "-1") && (c.style.marginLeft = "1px"), u.p8.set(e, {
                                x: -t,
                                y: i
                            }), e.addEventListener("pointerdown", this.downHandler), this.attachedNotes.push(e);
                            let d = this.areas.length - 1 - this.areas.indexOf(this.closestArea);
                            console.log(`item index : ${l}, area index : ${this.areas.length-1-d}`);
                            let f = Array.from(this.box.children).indexOf(c);
                            console.log("note index :: ", f), r(window, {
                                message: "ADDED_NOTE",
                                self: this,
                                note: e,
                                itemIndex: l,
                                areaIndex: d,
                                noteIndex: f
                            })
                        } else {
                            let t, i = 0;
                            switch (l) {
                                case 8:
                                    let s = this.getPrevNote(e);
                                    0 === Number.parseInt((null == s ? void 0 : s.dataset.itemIndex) ?? "-1") && (c.style.marginLeft = "1px"), t = 39;
                                    break;
                                case 9: {
                                    let i = this.getPrevNote(e),
                                        s = Number.parseInt((null == i ? void 0 : i.dataset.itemIndex) ?? "-1");
                                    (0 === s || 8 === s) && (c.style.marginLeft = "2px"), t = 39
                                }
                                break;
                                case 10: {
                                    let i = this.getPrevNote(e),
                                        s = Number.parseInt((null == i ? void 0 : i.dataset.itemIndex) ?? "-1");
                                    (0 === s || 8 === s) && (c.style.marginLeft = "2px"), t = 39
                                }
                                break;
                                case 11: {
                                    let i = this.getPrevNote(e),
                                        s = Number.parseInt((null == i ? void 0 : i.dataset.itemIndex) ?? "-1");
                                    (0 === s || 8 === s) && (c.style.marginLeft = "2px"), t = 31
                                }
                                break;
                                case 12: {
                                    let i = this.getPrevNote(e),
                                        s = Number.parseInt((null == i ? void 0 : i.dataset.itemIndex) ?? "-1");
                                    (0 === s || 8 === s) && (c.style.marginLeft = "2px"), t = 31
                                }
                                break;
                                case 13: {
                                    let i = this.getPrevNote(e),
                                        s = Number.parseInt((null == i ? void 0 : i.dataset.itemIndex) ?? "-1");
                                    (0 === s || 8 === s) && (c.style.marginLeft = "2px"), t = 42
                                }
                                break;
                                case 14: {
                                    let i = this.getPrevNote(e),
                                        s = Number.parseInt((null == i ? void 0 : i.dataset.itemIndex) ?? "-1");
                                    (0 === s || 8 === s) && (c.style.marginLeft = "2px"), t = 40
                                }
                                break;
                                case 15:
                                    i = 125, t = 36
                            }
                            u.p8.set(e, {
                                x: i,
                                y: t
                            });
                            let o = Array.from(this.box.children).indexOf(c);
                            console.log("note index :: ", o), r(window, {
                                message: "ADDED_NOTE",
                                self: this,
                                note: e,
                                itemIndex: l,
                                areaIndex: 0,
                                noteIndex: o
                            })
                        }
                        this.attachedBeat += Number.parseFloat(e.dataset.beat ?? "1"), console.log("total attached beat :: ", this.attachedBeat), this.resetClosestArea()
                    }
                    is(e) {
                        let t = this.getPrevNote(e);
                        return t && "8" === t.dataset.itemIndex ? 6 : 3
                    }
                    updateNotePreview(e) {
                        if (!e) return;
                        let t = Number.parseInt(e.dataset.itemIndex ?? "-1");
                        if (t >= 8) return;
                        if (!this.closestArea) return void this.resetToDefaultState(e, t);
                        let i = this.closestArea.dataset.scale ?? "",
                            s = this.isReverseScale(i),
                            o = this.closestArea.dataset.line;
                        if (s !== e.classList.contains("reverse") && t < 7) {
                            let a = e.querySelector(".head");
                            if (!a) return;
                            let n = a.getBoundingClientRect().top;
                            this.updatePreviewStyles(e, t, i, s, o), e.offsetHeight;
                            let r = e.querySelector(".head");
                            if (!r) return;
                            let h = r.getBoundingClientRect().top,
                                d = window.bound.scale ?? 1,
                                l = u.p8.getProperty(e, "y");
                            u.p8.set(e, {
                                y: l + (n - h) / d
                            })
                        } else this.updatePreviewStyles(e, t, i, s, o)
                    }
                    resetToDefaultState(e, t) {
                        if (e.classList.contains("reverse") && t < 7) {
                            let i = e.querySelector(".head");
                            if (i) {
                                let s = i.getBoundingClientRect().top;
                                this.removeScaleName(e), e.classList.remove("reverse", "line");
                                let o = e.querySelector(".svg-wrap");
                                o && (o.innerHTML = q[t].default), e.offsetHeight;
                                let a = e.querySelector(".head");
                                if (a) {
                                    let t = a.getBoundingClientRect().top,
                                        i = window.bound.scale ?? 1,
                                        o = u.p8.getProperty(e, "y");
                                    u.p8.set(e, {
                                        y: o + (s - t) / i
                                    })
                                }
                            }
                        } else {
                            this.removeScaleName(e), e.classList.remove("reverse", "line");
                            let i = e.querySelector(".svg-wrap");
                            i && (i.innerHTML = q[t].default)
                        }
                    }
                    updatePreviewStyles(e, t, i, s, o) {
                        this.removeScaleName(e), i && e.classList.add(i), o ? e.classList.add("line") : e.classList.remove("line"), s && t < 7 ? e.classList.add("reverse") : e.classList.remove("reverse");
                        let a = e.querySelector(".svg-wrap");
                        a && (s && t < 7 ? this.updatePreviewReverseSvg(t, i, a, o) : this.updatePreviewNormalSvg(t, i, a, o))
                    }
                    updatePreviewReverseSvg(e, t, i, s) {
                        if ("upper-ra" === t && q[e]["upper-ra"]) {
                            i.innerHTML = q[e]["upper-ra"];
                            return
                        }
                        q[e]["on-line-reverse"] && s ? i.innerHTML = q[e]["on-line-reverse"] : i.innerHTML = q[e].reverse
                    }
                    updatePreviewNormalSvg(e, t, i, s) {
                        switch (t) {
                            case "under-ra":
                                i.innerHTML = q[e]["under-ra"];
                                break;
                            case "under-si":
                                i.innerHTML = q[e]["under-si"];
                                break;
                            case "do":
                                i.innerHTML = q[e].do;
                                break;
                            default:
                                q[e]["on-line"] && s ? i.innerHTML = q[e]["on-line"] : i.innerHTML = q[e].default
                        }
                    }
                    getPrevNote(e) {
                        let t = Array.from(this.box.querySelectorAll(".note"));
                        return t[t.indexOf(e) - 1]
                    }
                    globalToLocal(e, t) {
                        let i = this.root.getBoundingClientRect();
                        return {
                            lx: e - i.left,
                            ly: t - i.top
                        }
                    }
                    hnDown(e) {
                        if ("pen" === e.pointerType && 0 === e.pressure) return;
                        let t = window.musicPlayingState;
                        if (null == t ? void 0 : t.isPlaying) return void console.log("⚠️ 재생 중에는 음표를 수정할 수 없습니다");
                        this.note = e.currentTarget, this.downY = e.clientY - this.note.getBoundingClientRect().top, document.addEventListener("pointermove", this.moveHandler), document.addEventListener("pointerup", this.upHandler)
                    }
                    hnMove(e) {
                        if (!this.note) return;
                        let t = Number.parseInt(this.note.dataset.itemIndex ?? "-1"),
                            i = window.bound.scale ?? 1,
                            {
                                ly: s
                            } = this.globalToLocal(e.clientX, e.clientY),
                            o = (s - this.downY) / i;
                        o = this.constrainHeadToAreas(o), u.p8.set(this.note, {
                            y: o
                        }), this.updateClosestAreaFromHead(), this.shouldProcessAreaChange(t) && this.processAreaChange(e, t, o, i)
                    }
                    constrainHeadToAreas(e) {
                        if (!this.note || 0 === this.areas.length) return e;
                        let t = this.note.querySelector(".head");
                        if (!t) return e;
                        let i = window.bound.scale ?? 1,
                            s = this.areas[0],
                            o = this.areas[this.areas.length - 1],
                            a = s.getBoundingClientRect(),
                            n = o.getBoundingClientRect(),
                            r = this.note.style.transform;
                        u.p8.set(this.note, {
                            y: e
                        });
                        let h = t.getBoundingClientRect();
                        return (this.note.style.transform = r, h.top < a.top) ? e + (a.top - h.top) / i : h.bottom > n.bottom ? e + (n.bottom - h.bottom) / i : e
                    }
                    updateClosestAreaFromHead() {
                        if (!this.note) return;
                        let e = this.note.querySelector(".head");
                        if (!e) return;
                        let t = e.getBoundingClientRect(),
                            i = t.x + t.width / 2,
                            s = t.y + t.height / 2;
                        this.hasPointer(i, s) && (this.resetClosestArea(), this.updateClosestArea(i, s))
                    }
                    shouldProcessAreaChange(e) {
                        return !!(this.closestArea && e > -1 && e < 8 && this.currentArea !== this.closestArea)
                    }
                    processAreaChange(e, t, i, s) {
                        if (!this.closestArea || !this.note) return;
                        this.currentArea = this.closestArea;
                        let o = this.closestArea.dataset.scale ?? "",
                            a = this.isReverseScale(o),
                            n = this.note.classList.contains("reverse");
                        this.removeScaleName(this.note), this.note.classList.add(o), a !== n ? this.handleReverseStateChange(e, t, i, s, a, o) : (this.handleSvgChange(t, a, o), u.p8.set(this.note, {
                            y: i
                        }))
                    }
                    isReverseScale(e) {
                        return ["si", "upper-do", "upper-re", "upper-mi", "upper-pa", "upper-sol", "upper-ra"].includes(e)
                    }
                    handleReverseStateChange(e, t, i, s, o, a) {
                        if (!this.note) return;
                        let n = this.note.querySelector(".head");
                        if (!n) return;
                        let r = n.getBoundingClientRect().top;
                        console.log("beforeHeadAbsoluteY :: ", r), this.updateReverseState(o), this.updateSvg(t, o, a), this.note.offsetHeight;
                        let h = this.note.querySelector(".head");
                        if (!h) return;
                        let d = h.getBoundingClientRect().top;
                        console.log("afterHeadAbsoluteY :: ", d);
                        let l = i + (r - d) / s;
                        console.log("newY :: ", l = this.constrainHeadToAreas(l)), u.p8.set(this.note, {
                            y: l
                        }), this.downY = e.clientY - this.note.getBoundingClientRect().top
                    }
                    handleSvgChange(e, t, i) {
                        this.updateSvg(e, t, i)
                    }
                    updateReverseState(e) {
                        this.note && (e ? this.note.classList.add("reverse") : this.note.classList.remove("reverse"))
                    }
                    updateSvg(e, t, i) {
                        if (!this.note) return;
                        let s = this.note.querySelector(".svg-wrap");
                        s && (t ? this.updateReverseSvg(e, i, s) : this.updateNormalSvg(e, i, s))
                    }
                    updateReverseSvg(e, t, i) {
                        var s;
                        if ("upper-ra" === t && q[e]["upper-ra"]) {
                            i.innerHTML = q[e]["upper-ra"];
                            return
                        }
                        q[e]["on-line-reverse"] && (null == (s = this.currentArea) ? void 0 : s.dataset.line) ? i.innerHTML = q[e]["on-line-reverse"] : i.innerHTML = q[e].reverse
                    }
                    updateNormalSvg(e, t, i) {
                        switch (t) {
                            case "under-ra":
                                i.innerHTML = q[e]["under-ra"];
                                break;
                            case "under-si":
                                i.innerHTML = q[e]["under-si"];
                                break;
                            case "do":
                                i.innerHTML = q[e].do;
                                break;
                            case "mi":
                            case "sol":
                                q[e]["on-line"] ? i.innerHTML = q[e]["on-line"] : i.innerHTML = q[e].default;
                                break;
                            default:
                                i.innerHTML = q[e].default
                        }
                    }
                    hnUp(e) {
                        this.note && (this.finalizeNotePosition(), this.resetClosestArea(), this.note = null, this.currentArea = null, document.removeEventListener("pointermove", this.moveHandler), document.removeEventListener("pointerup", this.upHandler))
                    }
                    finalizeNotePosition() {
                        if (!this.note || !this.closestArea) return;
                        let e = Number.parseInt(this.note.dataset.itemIndex ?? "-1"),
                            t = window.bound.scale ?? 1,
                            i = this.root.getBoundingClientRect(),
                            s = this.closestArea.getBoundingClientRect(),
                            o = this.note.offsetHeight;
                        if (e < 8) {
                            this.note.setAttribute("class", `note note-${e}`);
                            let a = this.note.querySelector(".head"),
                                n = (s.top - i.top + s.height) / t - o + 1;
                            if (this.closestArea.dataset.reverse && e < 7) {
                                this.note.classList.add("reverse");
                                let e = Number.parseFloat(h(a, "top").replace("px", ""));
                                n = (s.top - i.top) / t - e
                            }
                            let d = this.closestArea.dataset.scale;
                            if (d && this.note.classList.add(d), this.closestArea.dataset.line) {
                                this.note.classList.add("line");
                                let e = Number.parseFloat(h(a, "top").replace("px", ""));
                                n = (s.top - i.top) / t - e
                            }
                            if (this.note.classList.contains("upper-ra")) {
                                let e = Number.parseFloat(h(a, "top").replace("px", ""));
                                n = (s.top - i.top) / t - e
                            }
                            u.p8.set(this.note, {
                                y: n
                            });
                            let l = this.areas.length - 1 - this.areas.indexOf(this.closestArea);
                            console.log(`item index : ${e}, area index : ${this.areas.length-1-l}`);
                            let c = Array.from(this.box.children).indexOf(this.note.closest(".note-wrap"));
                            console.log("note index :: ", c), r(window, {
                                message: "MOVED_NOTE",
                                self: this,
                                note: this.note,
                                itemIndex: e,
                                areaIndex: l,
                                noteIndex: c
                            })
                        }
                    }
                    removeScaleName(e) {
                        e && (e.classList.remove("under-ra"), e.classList.remove("under-si"), e.classList.remove("do"), e.classList.remove("re"), e.classList.remove("mi"), e.classList.remove("pa"), e.classList.remove("sol"), e.classList.remove("ra"), e.classList.remove("si"), e.classList.remove("upper-do"), e.classList.remove("upper-re"), e.classList.remove("upper-mi"), e.classList.remove("upper-pa"), e.classList.remove("upper-sol"), e.classList.remove("upper-ra"))
                    }
                    constructor(e) {
                        (0, s._)(this, "root", void 0), (0, s._)(this, "box", void 0), (0, s._)(this, "note", void 0), (0, s._)(this, "closestArea", void 0), (0, s._)(this, "currentArea", void 0), (0, s._)(this, "areas", void 0), (0, s._)(this, "attachedNotes", void 0), (0, s._)(this, "downY", void 0), (0, s._)(this, "WIDTH_BASIC", 16), (0, s._)(this, "WIDTH_BASIC_REST", 16.5), (0, s._)(this, "wrapWidth", [this.WIDTH_BASIC, 2 * this.WIDTH_BASIC, 3 * this.WIDTH_BASIC, 4 * this.WIDTH_BASIC, 6 * this.WIDTH_BASIC, 8 * this.WIDTH_BASIC, 12 * this.WIDTH_BASIC, 16 * this.WIDTH_BASIC, this.WIDTH_BASIC_REST, 2 * this.WIDTH_BASIC_REST, 3 * this.WIDTH_BASIC_REST, 4 * this.WIDTH_BASIC_REST, 6 * this.WIDTH_BASIC_REST, 8 * this.WIDTH_BASIC_REST, 12 * this.WIDTH_BASIC_REST, 268]), (0, s._)(this, "MAXIMUM_BEAT", 4), (0, s._)(this, "attachedBeat", 0), (0, s._)(this, "isDeleteMode", !1), (0, s._)(this, "downHandler", void 0), (0, s._)(this, "moveHandler", void 0), (0, s._)(this, "upHandler", void 0), this.root = e, this.initElement(), this.initEventListener()
                    }
                }
                var _ = i(306),
                    S = i.n(_);
                class B {
                    createDebugWindow() {
                        if (!this.isEnabled || this.debugWindow) return;
                        this.debugWindow = document.createElement("div"), this.debugWindow.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            width: 400px;
            height: 300px;
            background: rgba(0, 0, 0, 0.9);
            color: white;
            border: 2px solid #333;
            border-radius: 8px;
            z-index: 10000;
            font-family: monospace;
            font-size: 12px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
        `;
                        let e = document.createElement("div");
                        e.style.cssText = `
            background: #333;
            padding: 8px;
            font-weight: bold;
            border-bottom: 1px solid #555;
            display: flex;
            justify-content: space-between;
            align-items: center;
        `, e.textContent = "\uD83D\uDC1B Debug Window";
                        let t = document.createElement("button");
                        t.textContent = "❌", t.style.cssText = `
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            font-size: 16px;
        `, t.onclick = () => this.closeDebugWindow(), e.appendChild(t), this.logContainer = document.createElement("div"), this.logContainer.style.cssText = `
            flex: 1;
            overflow-y: auto;
            padding: 8px;
            line-height: 1.4;
        `;
                        let i = document.createElement("button");
                        i.textContent = "\uD83D\uDDD1️ Clear", i.style.cssText = `
            background: #444;
            border: none;
            color: white;
            padding: 8px;
            cursor: pointer;
            border-top: 1px solid #555;
        `, i.onclick = () => this.clearLogs(), this.debugWindow.appendChild(e), this.debugWindow.appendChild(this.logContainer), this.debugWindow.appendChild(i), document.body.appendChild(this.debugWindow), window.debugLog = this.debugLog.bind(this), this.debugLog("\uD83D\uDD27 Debug window initialized")
                    }
                    closeDebugWindow() {
                        this.debugWindow && (document.body.removeChild(this.debugWindow), this.debugWindow = null, this.logContainer = null)
                    }
                    clearLogs() {
                        this.logContainer && (this.logContainer.innerHTML = "")
                    }
                    debugLog(e) {
                        if (!this.isEnabled) return void console.log(e);
                        if (console.log(e), this.logContainer || this.createDebugWindow(), this.logContainer) {
                            let t = document.createElement("div");
                            t.style.cssText = `
                padding: 2px 0;
                border-bottom: 1px solid #333;
                word-wrap: break-word;
            `;
                            let i = new Date().toLocaleTimeString();
                            t.textContent = `[${i}] ${e}`, this.logContainer.appendChild(t), this.logContainer.scrollTop = this.logContainer.scrollHeight
                        }
                    }
                    setEnabled(e) {
                        if (this.isEnabled = e, !e && this.debugWindow && this.closeDebugWindow(), !e) {
                            this.isShowingGuide = !1;
                            let e = document.querySelector(".audio-activation-guide");
                            e && e.remove()
                        }
                    }
                    isDebugEnabled() {
                        return this.isEnabled
                    }
                    showAudioActivationGuide() {
                        if (this.isShowingGuide) return this.debugLog("⚠️ 오디오 활성화 안내창이 이미 표시 중이므로 무시"), Promise.resolve(!1);
                        let e = document.querySelector(".audio-activation-guide");
                        e && (this.debugLog("\uD83D\uDDD1️ 기존 오디오 활성화 안내창 제거"), e.remove()), this.isShowingGuide = !0;
                        let t = document.createElement("div");
                        t.className = "audio-activation-guide", t.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10001;
            text-align: center;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            max-width: 400px;
            animation: fadeIn 0.3s ease-out;
        `, t.innerHTML = `
            <style>
                @keyframes fadeIn {
                    from { opacity: 0; transform: translate(-50%, -60%); }
                    to { opacity: 1; transform: translate(-50%, -50%); }
                }
            </style>
            <div style="font-size: 48px; margin-bottom: 20px;">\u{1F3B5}</div>
            <h2 style="margin: 0 0 15px 0; font-size: 24px;">\u{C624}\u{B514}\u{C624} \u{D65C}\u{C131}\u{D654} \u{D544}\u{C694}</h2>
            <p style="margin: 0 0 25px 0; line-height: 1.5; opacity: 0.9;">
                \u{BE0C}\u{B77C}\u{C6B0}\u{C800} \u{BCF4}\u{C548} \u{C815}\u{CC45}\u{C73C}\u{B85C} \u{C778}\u{D574} \u{C0AC}\u{C6A9}\u{C790} \u{C0C1}\u{D638}\u{C791}\u{C6A9}\u{C774} \u{D544}\u{C694}\u{D569}\u{B2C8}\u{B2E4}.<br>
                \u{C544}\u{B798} \u{BC84}\u{D2BC}\u{C744} \u{D074}\u{B9AD}\u{D558}\u{C5EC} \u{C624}\u{B514}\u{C624}\u{B97C} \u{D65C}\u{C131}\u{D654}\u{D574}\u{C8FC}\u{C138}\u{C694}.
            </p>
            <button id="activateAudioBtn" style="
                background: rgba(255,255,255,0.2);
                border: 2px solid white;
                color: white;
                padding: 12px 30px;
                border-radius: 25px;
                cursor: pointer;
                font-size: 16px;
                font-weight: bold;
                transition: all 0.3s ease;
                margin-right: 10px;
            ">\u{1F50A} \u{C624}\u{B514}\u{C624} \u{D65C}\u{C131}\u{D654}</button>
            <button id="skipAudioBtn" style="
                background: transparent;
                border: 1px solid rgba(255,255,255,0.5);
                color: rgba(255,255,255,0.8);
                padding: 12px 20px;
                border-radius: 25px;
                cursor: pointer;
                font-size: 14px;
                transition: all 0.3s ease;
            ">\u{AC74}\u{B108}\u{B6F0}\u{AE30}</button>
        `, document.body.appendChild(t);
                        let i = t.querySelector("#activateAudioBtn"),
                            s = t.querySelector("#skipAudioBtn");
                        return i.onmouseover = () => {
                            i.style.background = "rgba(255,255,255,0.3)", i.style.transform = "scale(1.05)"
                        }, i.onmouseout = () => {
                            i.style.background = "rgba(255,255,255,0.2)", i.style.transform = "scale(1)"
                        }, new Promise(e => {
                            i.onclick = async () => {
                                this.debugLog("\uD83D\uDD18 수동 오디오 활성화 버튼 클릭됨");
                                try {
                                    if (window.AudioContext || window.webkitAudioContext) {
                                        let e = new(window.AudioContext || window.webkitAudioContext);
                                        await e.resume(), e.close(), this.debugLog("✅ 수동 오디오 활성화 성공!")
                                    }
                                } catch (e) {
                                    this.debugLog(`\u{274C} \u{C218}\u{B3D9} \u{C624}\u{B514}\u{C624} \u{D65C}\u{C131}\u{D654} \u{C2E4}\u{D328}: ${e}`)
                                }
                                document.body.removeChild(t), this.isShowingGuide = !1, e(!0)
                            }, s.onclick = () => {
                                this.debugLog("⏭️ 오디오 활성화 건너뛰기"), document.body.removeChild(t), this.isShowingGuide = !1, e(!1)
                            }, setTimeout(() => {
                                this.isShowingGuide && t.parentNode && (this.debugLog("⏰ 오디오 활성화 안내창 30초 타임아웃 - 자동 닫기"), document.body.removeChild(t), this.isShowingGuide = !1, e(!1))
                            }, 3e4)
                        })
                    }
                    constructor(e = !1) {
                        (0, s._)(this, "debugWindow", null), (0, s._)(this, "logContainer", null), (0, s._)(this, "isEnabled", !1), (0, s._)(this, "isShowingGuide", !1), this.isEnabled = e
                    }
                }
                let E = [
                    ["./media/audio/notes/note_0/01-03_16분-라3.wav", "./media/audio/notes/note_0/01-04_16분-시3.wav", "./media/audio/notes/note_0/01-05_16분-도4.wav", "./media/audio/notes/note_0/01-06_16분-레4.wav", "./media/audio/notes/note_0/01-07_16분-미4.wav", "./media/audio/notes/note_0/01-08_16분-파4.wav", "./media/audio/notes/note_0/01-09_16분-솔4.wav", "./media/audio/notes/note_0/01-10_16분-라4.wav", "./media/audio/notes/note_0/01-11_16분-시4.wav", "./media/audio/notes/note_0/01-12_16분-도5.wav", "./media/audio/notes/note_0/01-13_16분-레5.wav", "./media/audio/notes/note_0/01-14_16분-미5.wav", "./media/audio/notes/note_0/01-15_16분-파5.wav", "./media/audio/notes/note_0/01-16_16분-솔5.wav", "./media/audio/notes/note_0/01-17_16분-라5.wav"],
                    ["./media/audio/notes/note_1/02-03_8분-라3.wav", "./media/audio/notes/note_1/02-04_8분-시3.wav", "./media/audio/notes/note_1/02-05_8분-도4.wav", "./media/audio/notes/note_1/02-06_8분-레4.wav", "./media/audio/notes/note_1/02-07_8분-미4.wav", "./media/audio/notes/note_1/02-08_8분-파4.wav", "./media/audio/notes/note_1/02-09_8분-솔4.wav", "./media/audio/notes/note_1/02-10_8분-라4.wav", "./media/audio/notes/note_1/02-11_8분-시4.wav", "./media/audio/notes/note_1/02-12_8분-도5.wav", "./media/audio/notes/note_1/02-13_8분-레5.wav", "./media/audio/notes/note_1/02-14_8분-미5.wav", "./media/audio/notes/note_1/02-15_8분-파5.wav", "./media/audio/notes/note_1/02-16_8분-솔5.wav", "./media/audio/notes/note_1/02-17_8분-라5.wav"],
                    ["./media/audio/notes/note_2/03-03_점8분-라3.wav", "./media/audio/notes/note_2/03-04_점8분-시3.wav", "./media/audio/notes/note_2/03-05_점8분-도4.wav", "./media/audio/notes/note_2/03-06_점8분-레4.wav", "./media/audio/notes/note_2/03-07_점8분-미4.wav", "./media/audio/notes/note_2/03-08_점8분-파4.wav", "./media/audio/notes/note_2/03-09_점8분-솔4.wav", "./media/audio/notes/note_2/03-10_점8분-라4.wav", "./media/audio/notes/note_2/03-11_점8분-시4.wav", "./media/audio/notes/note_2/03-12_점8분-도5.wav", "./media/audio/notes/note_2/03-13_점8분-레5.wav", "./media/audio/notes/note_2/03-14_점8분-미5.wav", "./media/audio/notes/note_2/03-15_점8분-파5.wav", "./media/audio/notes/note_2/03-16_점8분-솔5.wav", "./media/audio/notes/note_2/03-17_점8분-라5.wav"],
                    ["./media/audio/notes/note_3/04-03_4분-라3.wav", "./media/audio/notes/note_3/04-04_4분-시3.wav", "./media/audio/notes/note_3/04-05_4분-도4.wav", "./media/audio/notes/note_3/04-06_4분-레4.wav", "./media/audio/notes/note_3/04-07_4분-미4.wav", "./media/audio/notes/note_3/04-08_4분-파4.wav", "./media/audio/notes/note_3/04-09_4분-솔4.wav", "./media/audio/notes/note_3/04-10_4분-라4.wav", "./media/audio/notes/note_3/04-11_4분-시4.wav", "./media/audio/notes/note_3/04-12_4분-도5.wav", "./media/audio/notes/note_3/04-13_4분-레5.wav", "./media/audio/notes/note_3/04-14_4분-미5.wav", "./media/audio/notes/note_3/04-15_4분-파5.wav", "./media/audio/notes/note_3/04-16_4분-솔5.wav", "./media/audio/notes/note_3/04-17_4분-라5.wav"],
                    ["./media/audio/notes/note_4/05-03_점4분-라3.wav", "./media/audio/notes/note_4/05-04_점4분-시3.wav", "./media/audio/notes/note_4/05-05_점4분-도4.wav", "./media/audio/notes/note_4/05-06_점4분-레4.wav", "./media/audio/notes/note_4/05-07_점4분-미4.wav", "./media/audio/notes/note_4/05-08_점4분-파4.wav", "./media/audio/notes/note_4/05-09_점4분-솔4.wav", "./media/audio/notes/note_4/05-10_점4분-라4.wav", "./media/audio/notes/note_4/05-11_점4분-시4.wav", "./media/audio/notes/note_4/05-12_점4분-도5.wav", "./media/audio/notes/note_4/05-13_점4분-레5.wav", "./media/audio/notes/note_4/05-14_점4분-미5.wav", "./media/audio/notes/note_4/05-15_점4분-파5.wav", "./media/audio/notes/note_4/05-16_점4분-솔5.wav", "./media/audio/notes/note_4/05-17_점4분-라5.wav"],
                    ["./media/audio/notes/note_5/06-03_2분-라3.wav", "./media/audio/notes/note_5/06-04_2분-시3.wav", "./media/audio/notes/note_5/06-05_2분-도4.wav", "./media/audio/notes/note_5/06-06_2분-레4.wav", "./media/audio/notes/note_5/06-07_2분-미4.wav", "./media/audio/notes/note_5/06-08_2분-파4.wav", "./media/audio/notes/note_5/06-09_2분-솔4.wav", "./media/audio/notes/note_5/06-10_2분-라4.wav", "./media/audio/notes/note_5/06-11_2분-시4.wav", "./media/audio/notes/note_5/06-12_2분-도5.wav", "./media/audio/notes/note_5/06-13_2분-레5.wav", "./media/audio/notes/note_5/06-14_2분-미5.wav", "./media/audio/notes/note_5/06-15_2분-파5.wav", "./media/audio/notes/note_5/06-16_2분-솔5.wav", "./media/audio/notes/note_5/06-17_2분-라5.wav"],
                    ["./media/audio/notes/note_6/07-03_점2분-라3.wav", "./media/audio/notes/note_6/07-04_점2분-시3.wav", "./media/audio/notes/note_6/07-05_점2분-도4.wav", "./media/audio/notes/note_6/07-06_점2분-레4.wav", "./media/audio/notes/note_6/07-07_점2분-미4.wav", "./media/audio/notes/note_6/07-08_점2분-파4.wav", "./media/audio/notes/note_6/07-09_점2분-솔4.wav", "./media/audio/notes/note_6/07-10_점2분-라4.wav", "./media/audio/notes/note_6/07-11_점2분-시4.wav", "./media/audio/notes/note_6/07-12_점2분-도5.wav", "./media/audio/notes/note_6/07-13_점2분-레5.wav", "./media/audio/notes/note_6/07-14_점2분-미5.wav", "./media/audio/notes/note_6/07-15_점2분-파5.wav", "./media/audio/notes/note_6/07-16_점2분-솔5.wav", "./media/audio/notes/note_6/07-17_점2분-라5.wav"],
                    ["./media/audio/notes/note_7/08-03_온-라3.wav", "./media/audio/notes/note_7/08-04_온-시3.wav", "./media/audio/notes/note_7/08-05_온-도4.wav", "./media/audio/notes/note_7/08-06_온-레4.wav", "./media/audio/notes/note_7/08-07_온-미4.wav", "./media/audio/notes/note_7/08-08_온-파4.wav", "./media/audio/notes/note_7/08-09_온-솔4.wav", "./media/audio/notes/note_7/08-10_온-라4.wav", "./media/audio/notes/note_7/08-11_온-시4.wav", "./media/audio/notes/note_7/08-12_온-도5.wav", "./media/audio/notes/note_7/08-13_온-레5.wav", "./media/audio/notes/note_7/08-14_온-미5.wav", "./media/audio/notes/note_7/08-15_온-파5.wav", "./media/audio/notes/note_7/08-16_온-솔5.wav", "./media/audio/notes/note_7/08-17_온-라5.wav"],
                    ["./media/audio/mute/16분쉼표.wav"],
                    ["./media/audio/mute/8분쉼표.wav"],
                    ["./media/audio/mute/점8분쉼표.wav"],
                    ["./media/audio/mute/4분쉼표.wav"],
                    ["./media/audio/mute/점4분쉼표.wav"],
                    ["./media/audio/mute/2분쉼표.wav"],
                    ["./media/audio/mute/점2분쉼표.wav"],
                    ["./media/audio/mute/온쉼표.wav"]
                ];
                class M extends p {
                    async initAudioSystem() {
                        this.debugLog("오디오 시스템 초기화 시작");
                        try {
                            if (this.audioContext) try {
                                this.stopAllSources(), this.stopPreviewSound(), this.masterGainNode && this.masterGainNode.disconnect(), this.cleanupMediaStreamResources(), "closed" !== this.audioContext.state && await this.audioContext.close()
                            } catch (e) {
                                console.warn("AudioContext 정리 중 에러:", e)
                            }
                            await this.manageMemory();
                            let e = window.AudioContext || window.webkitAudioContext;
                            this.audioContext = new e({
                                latencyHint: "interactive",
                                sampleRate: 44100
                            }), this.masterGainNode = this.audioContext.createGain(), this.masterGainNode.gain.value = 1, this.masterGainNode.connect(this.audioContext.destination), this.setupBackgroundAudio(), await this.loadEssentialAudioBuffers(), this.setupPreviewBuffers(), this.audioContextCreationTime = Date.now(), this.debugLog("오디오 시스템 초기화 완료", {
                                audioContextState: this.audioContext.state,
                                loadedBuffers: this.audioBuffers.size
                            }), this.isIOS() && this.activateAudioContext({
                                source: "init-ios",
                                performTest: !1
                            }).catch(() => {})
                        } catch (e) {
                            throw console.error("오디오 시스템 초기화 실패:", e), e
                        }
                    }
                    setupBackgroundAudio() {
                        this.debugLog("MediaStream 백그라운드 오디오 지원 설정");
                        try {
                            this.mediaStreamDestination = this.audioContext.createMediaStreamDestination(), this.masterGainNode.connect(this.mediaStreamDestination), this.streamAudioElement && this.streamAudioElement.remove(), this.streamAudioElement = document.createElement("audio"), this.streamAudioElement.setAttribute("playsinline", ""), this.streamAudioElement.muted = !0, this.streamAudioElement.loop = !0, this.streamAudioElement.style.display = "none", this.streamAudioElement.preload = "auto", this.streamAudioElement.srcObject = this.mediaStreamDestination.stream, document.body.appendChild(this.streamAudioElement), this.streamAudioElement.play().then(() => {
                                this.debugLog("Stream audio 요소 재생 시작")
                            }).catch(() => {
                                this.debugLog("⚠️ Stream audio 자동 재생 실패 - 사용자 상호작용 대기")
                            }), this.debugLog("MediaStream 백그라운드 오디오 설정 완료")
                        } catch (e) {
                            console.warn("MediaStream 설정 실패 (기본 방식으로 폴백):", e), this.mediaStreamDestination = null, this.streamAudioElement = null
                        }
                    }
                    cleanupMediaStreamResources() {
                        this.debugLog("\uD83E\uDDF9 MediaStream 리소스 정리");
                        try {
                            this.streamAudioElement && (this.streamAudioElement.pause(), this.streamAudioElement.srcObject = null, this.streamAudioElement.remove(), this.streamAudioElement = null, this.debugLog("\uD83D\uDDD1️ Stream Audio 요소 제거 완료")), this.mediaStreamDestination && (this.mediaStreamDestination.stream.getTracks().forEach(e => {
                                e.stop()
                            }), this.mediaStreamDestination = null, this.debugLog("\uD83D\uDDD1️ MediaStreamDestination 정리 완료"))
                        } catch (e) {
                            console.warn("MediaStream 리소스 정리 중 에러:", {
                                error: e instanceof Error ? e.message : String(e)
                            })
                        }
                    }
                    async manageMemory() {
                        let e = Date.now();
                        if (!(e - this.lastMemoryCheck < this.memoryCheckInterval)) {
                            this.lastMemoryCheck = e;
                            try {
                                let e = this.getMemoryInfo();
                                if (e.usedMemory && e.usedMemory > this.maxMemoryUsage || this.audioBufferMemoryUsage > .7 * this.maxMemoryUsage) {
                                    this.debugLog("메모리 사용량 초과 - 버퍼 정리 시작");
                                    let e = Array.from(this.audioBuffers.keys()),
                                        t = new Set;
                                    for (let e = 0; e < E[0].length; e++) t.add(`0-${e}`);
                                    this.totalNoteData.forEach(e => {
                                        t.add(`${e.itemIndex}-${e.areaIndex}`)
                                    });
                                    let i = 0;
                                    e.forEach(e => {
                                        !t.has(e) && (this.audioBuffers.delete(e), i++)
                                    }), this.recalculateAudioBufferMemory(), this.debugLog("메모리 정리 완료", {
                                        removedBuffers: i
                                    }), "undefined" != typeof window && window.gc && window.gc()
                                }
                            } catch (e) {
                                this.handleError("메모리 정리", e)
                            }
                        }
                    }
                    getMemoryInfo() {
                        try {
                            let e = window.performance;
                            if (e && e.memory) return {
                                usedMemory: e.memory.usedJSHeapSize,
                                totalMemory: e.memory.totalJSHeapSize,
                                memoryLimit: e.memory.jsHeapSizeLimit
                            }
                        } catch (e) {
                            console.warn("메모리 정보 접근 불가:", {
                                error: e instanceof Error ? e.message : String(e)
                            })
                        }
                        return {
                            usedMemory: null,
                            totalMemory: null,
                            memoryLimit: null
                        }
                    }
                    recalculateAudioBufferMemory() {
                        this.audioBufferMemoryUsage = 0, this.audioBuffers.forEach(e => {
                            this.audioBufferMemoryUsage += e.numberOfChannels * e.length * 4
                        })
                    }
                    isIOSSafari() {
                        if (null !== this._isIOSSafari) return this._isIOSSafari;
                        let e = navigator.userAgent,
                            t = /iPad|iPhone|iPod/.test(e),
                            i = /Safari/.test(e) && !/CriOS|FxiOS|EdgiOS/.test(e);
                        return this._isIOSSafari = t && i, this.debugLog("\uD83D\uDD0D 브라우저 감지 결과 (쫀시됨)", {
                            userAgent: e.substring(0, 100),
                            isIOS: t,
                            isSafari: i,
                            isIOSSafari: this._isIOSSafari
                        }), this._isIOSSafari
                    }
                    isIOS() {
                        if (null !== this._isIOS) return this._isIOS;
                        let e = navigator.userAgent;
                        return this._isIOS = /iPad|iPhone|iPod/.test(e) || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 1, this.debugLog("\uD83D\uDD0D iOS 감지 결과 (캐싱됨)", {
                            userAgent: e.substring(0, 100),
                            isIOS: this._isIOS,
                            platform: navigator.platform,
                            maxTouchPoints: navigator.maxTouchPoints
                        }), this._isIOS
                    }
                    async activateAudioContext(e) {
                        let {
                            source: t,
                            withTimeout: i = !1,
                            performTest: s = !0,
                            forceRecreate: o = !1
                        } = e;
                        this.debugLog(`\u{1F504} AudioContext \u{D65C}\u{C131}\u{D654} \u{C2DC}\u{B3C4}: ${t}`, {
                            currentState: this.audioContext.state,
                            activated: this.audioContextActivated,
                            withTimeout: i,
                            performTest: s,
                            forceRecreate: o
                        });
                        try {
                            if (o) return await this.recreateAudioContext(), !0;
                            if ("running" === this.audioContext.state && this.audioContextActivated) return this.debugLog("ℹ️ AudioContext는 이미 활성화됨"), !0;
                            if (("suspended" === this.audioContext.state || "interrupted" === this.audioContext.state) && (i ? await this.resumeWithTimeout(t) || this.debugLog(`\u{23F0} ${t}\u{C5D0}\u{C11C} resume \u{D0C0}\u{C784}\u{C544}\u{C6C3}`) : await this.resumeAudioContextInternal()), s) {
                                if (await this.performTestPlayback(t) && "running" === this.audioContext.state) return this.audioContextActivated = !0, this.removeActivationListeners(), !0
                            } else if ("running" === this.audioContext.state) return this.audioContextActivated = !0, !0;
                            return !1
                        } catch (e) {
                            this.debugLog(`\u{274C} AudioContext \u{D65C}\u{C131}\u{D654} \u{C2E4}\u{D328}: ${t}`, {
                                error: e instanceof Error ? e.message : String(e)
                            });
                            try {
                                return await this.recreateAudioContext(), this.debugLog("AudioContext 완전 재생성으로 복구 성공"), !0
                            } catch (e) {
                                return this.debugLog("❌ AudioContext 완전 재생성도 실패", {
                                    error: e instanceof Error ? e.message : String(e)
                                }), !1
                            }
                        }
                    }
                    async resumeAudioContextInternal() {
                        if (this.isIOS()) try {
                            let e = this.audioContext._context || this.audioContext;
                            await e.resume(), this.debugLog("iOS AudioContext resume 성공")
                        } catch (e) {
                            this.debugLog("⚠️ 내부 AudioContext resume 실패, 일반 resume 시도"), await this.audioContext.resume()
                        } else await this.audioContext.resume();
                        if ("running" !== this.audioContext.state) throw Error(`AudioContext \u{C0C1}\u{D0DC} \u{BCF5}\u{AD6C} \u{C2E4}\u{D328}: ${this.audioContext.state}`)
                    }
                    async resumeWithTimeout(e) {
                        return new Promise(t => {
                            let i = !1,
                                s = setTimeout(() => {
                                    i || (i = !0, t(!1))
                                }, 2e3);
                            this.audioContext.resume().then(() => {
                                i || (i = !0, clearTimeout(s), this.debugLog(`AudioContext resume \u{C131}\u{ACF5}: ${e}`), t(!0))
                            }).catch(o => {
                                i || (i = !0, clearTimeout(s), console.warn(`AudioContext resume \u{C2E4}\u{D328}: ${e}`, {
                                    error: o.message
                                }), t(!1))
                            })
                        })
                    }
                    async recreateAudioContext() {
                        this.debugLog("\uD83D\uDD04 AudioContext 완전 재생성 시작 (다중 탭 최적화)");
                        try {
                            await this.initAudioSystem(), this.debugLog("✅ AudioContext 완전 재생성 완료 (최적화됨)", {
                                state: this.audioContext.state,
                                currentTime: this.audioContext.currentTime,
                                sampleRate: this.audioContext.sampleRate,
                                bufferCount: this.audioBuffers.size,
                                memoryUsage: this.audioBufferMemoryUsage,
                                creationTime: this.audioContextCreationTime
                            })
                        } catch (e) {
                            throw this.debugLog("❌ AudioContext 재생성 실패", {
                                error: e instanceof Error ? e.message : String(e)
                            }), e
                        }
                    }
                    async loadEssentialAudioBuffers() {
                        this.debugLog("⚡ 필수 AudioBuffer만 로드 시작");
                        let e = [];
                        for (let t = 0; t < E[0].length; t++) {
                            let i = E[0][t],
                                s = `0-${t}`;
                            this.audioBuffers.has(s) || e.push(this.loadAudioBuffer(i, s))
                        }
                        if (!this.audioBuffers.has("8-0"))
                            if (E.length > 8 && E[8] && E[8].length > 0) {
                                let t = E[8][0];
                                e.push(this.loadAudioBuffer(t, "8-0")), this.debugLog("\uD83D\uDCE6 16분쉼표 버퍼 로드 예약", {
                                    key: "8-0",
                                    url: t,
                                    syllableUrlsLength: E.length
                                })
                            } else this.debugLog("❌ 16분쉼표 URL을 찾을 수 없음", {
                                syllableUrlsLength: E.length,
                                index8Exists: E.length > 8,
                                index8Data: E[8]
                            });
                        this.totalNoteData.forEach(t => {
                            let i = `${t.itemIndex}-${t.areaIndex}`;
                            if (!this.audioBuffers.has(i) && t.itemIndex < E.length && t.areaIndex < E[t.itemIndex].length) {
                                let s = E[t.itemIndex][t.areaIndex];
                                e.push(this.loadAudioBuffer(s, i))
                            }
                        }), e.length > 0 ? (await Promise.all(e), this.debugLog("\uD83C\uDFB6 필수 오디오 버퍼 로드 완료", {
                            loadedBuffers: e.length,
                            totalBuffers: this.audioBuffers.size,
                            has16thRest: this.audioBuffers.has("8-0")
                        })) : this.debugLog("ℹ️ 모든 필수 버퍼가 이미 로드되어 있음"), this.setupPreviewBuffers()
                    }
                    async loadAudioBuffer(e, t) {
                        try {
                            let i = await fetch(e, {
                                cache: "force-cache",
                                priority: "high"
                            });
                            if (!i.ok) throw Error(`HTTP ${i.status}: ${i.statusText}`);
                            let s = await i.arrayBuffer(),
                                o = await this.audioContext.decodeAudioData(s),
                                a = o.numberOfChannels * o.length * 4;
                            this.audioBuffers.set(t, o), this.audioBufferMemoryUsage += a, this.debugLog("\uD83D\uDCE6 AudioBuffer 로드 완료", {
                                key: t,
                                url: e.substring(e.lastIndexOf("/") + 1),
                                channels: o.numberOfChannels,
                                length: o.length,
                                duration: o.duration.toFixed(2) + "s",
                                memorySize: (a / 1024 / 1024).toFixed(2) + "MB",
                                totalMemoryUsage: (this.audioBufferMemoryUsage / 1024 / 1024).toFixed(2) + "MB"
                            })
                        } catch (i) {
                            this.debugLog("❌ 오디오 로드 실패", {
                                key: t,
                                url: e.substring(e.lastIndexOf("/") + 1),
                                error: i instanceof Error ? i.message : String(i)
                            })
                        }
                    }
                    setupPreviewBuffers() {
                        for (let e = 0; e < E[0].length; e++) {
                            let t = this.audioBuffers.get(`0-${e}`);
                            t && this.previewBuffers.push(t)
                        }
                        this.debugLog("\uD83D\uDCE6 미리보기 버퍼 설정 완료", {
                            previewBuffersCount: this.previewBuffers.length
                        })
                    }
                    setupAudioContextActivation() {
                        let e = e => async t => {
                            var i;
                            if (!this.audioContextActivated) {
                                this.debugLog(`\u{1F5B1}\u{FE0F} ${e} \u{C774}\u{BCA4}\u{D2B8} \u{AC10}\u{C9C0} - AudioContext \u{AC15}\u{C81C} \u{D65C}\u{C131}\u{D654} \u{C2DC}\u{B3C4}`, {
                                    eventType: e,
                                    target: null == (i = t.target) ? void 0 : i.tagName,
                                    audioContextState: this.audioContext.state
                                });
                                try {
                                    "suspended" === this.audioContext.state && (await this.audioContext.resume(), this.debugLog("AudioContext resume 성공", {
                                        eventType: e,
                                        newState: this.audioContext.state,
                                        currentTime: this.audioContext.currentTime
                                    })), this.debugLog("\uD83E\uDDEA 테스트 재생 시도 전 상태", {
                                        eventType: e,
                                        audioContextState: this.audioContext.state,
                                        currentTime: this.audioContext.currentTime
                                    });
                                    let t = this.audioContext.createBuffer(1, 1, this.audioContext.sampleRate),
                                        i = this.audioContext.createBufferSource();
                                    i.buffer = t, i.connect(this.audioContext.destination), i.start(), setTimeout(() => {
                                        "running" === this.audioContext.state ? (this.audioContextActivated = !0, this.debugLog("\uD83C\uDF89 AudioContext 완전 활성화 완료", {
                                            eventType: e,
                                            finalState: this.audioContext.state,
                                            currentTime: this.audioContext.currentTime
                                        }), this.removeActivationListeners()) : this.debugLog("❌ AudioContext 여전히 비활성 상태", {
                                            eventType: e,
                                            state: this.audioContext.state,
                                            reason: "브라우저가 이 이벤트를 유효한 사용자 상호작용으로 인식하지 않음"
                                        })
                                    }, 100)
                                } catch (t) {
                                    this.debugLog("❌ AudioContext 활성화 실패", {
                                        eventType: e,
                                        error: t instanceof Error ? t.message : String(t),
                                        audioContextState: this.audioContext.state
                                    })
                                }
                            }
                        };
                        this.clickHandler = e("click"), this.pointerdownHandler = e("pointerdown"), this.touchstartHandler = e("touchstart"), document.addEventListener("click", this.clickHandler), document.addEventListener("pointerdown", this.pointerdownHandler), document.addEventListener("touchstart", this.touchstartHandler), this.debugLog("\uD83D\uDC46 AudioContext 활성화를 위한 이벤트 리스너 등록 완료", {
                            registeredEvents: ["click", "pointerdown", "touchstart"]
                        })
                    }
                    removeActivationListeners() {
                        this.clickHandler && document.removeEventListener("click", this.clickHandler), this.pointerdownHandler && document.removeEventListener("pointerdown", this.pointerdownHandler), this.touchstartHandler && document.removeEventListener("touchstart", this.touchstartHandler), this.debugLog("\uD83D\uDDD1️ 활성화 이벤트 리스너 모두 제거 완료")
                    }
                    async performTestPlayback(e) {
                        try {
                            let t = this.audioContext.createBuffer(1, 1, this.audioContext.sampleRate),
                                i = this.audioContext.createBufferSource();
                            return i.buffer = t, i.connect(this.audioContext.destination), i.start(), new Promise(t => {
                                setTimeout(() => {
                                    this.debugLog(`\u{1F50D} ${e}\u{C5D0}\u{C11C} \u{CD5C}\u{C885} \u{C0C1}\u{D0DC} \u{D655}\u{C778}`, {
                                        state: this.audioContext.state,
                                        currentTime: this.audioContext.currentTime
                                    }), "running" === this.audioContext.state ? (this.debugLog(`\u{1F389} ${e}\u{C5D0}\u{C11C} AudioContext \u{C644}\u{C804} \u{D65C}\u{C131}\u{D654} \u{C131}\u{ACF5}!`), t(!0)) : (this.debugLog(`\u{274C} ${e}\u{C5D0}\u{C11C} AudioContext \u{D65C}\u{C131}\u{D654} \u{C2E4}\u{D328}`, {
                                        state: this.audioContext.state,
                                        suggestion: "마우스 클릭이 필요할 수 있습니다"
                                    }), t(!1))
                                }, 100)
                            })
                        } catch (t) {
                            return this.debugLog(`\u{274C} ${e}\u{C5D0}\u{C11C} \u{D14C}\u{C2A4}\u{D2B8} \u{C7AC}\u{C0DD} \u{C911} \u{C5D0}\u{B7EC}`, {
                                error: t instanceof Error ? t.message : String(t)
                            }), !1
                        }
                    }
                    debugLog(e, t) {
                        if (this.isDebugMode) try {
                            let i = t && this.isDebugMode ? `${e} | ${JSON.stringify(t,null,2)}` : e;
                            this.debugWindow.debugLog(i)
                        } catch (t) {
                            this.debugWindow.debugLog(`${e} [DEBUG_ERROR: ${t}]`)
                        }
                    }
                    handleError(e, t) {
                        let i = t instanceof Error ? t.message : String(t);
                        return this.isDebugMode && this.debugLog(`\u{274C} ${e} \u{C5D0}\u{B7EC}`, {
                            error: i
                        }), i
                    }
                    initElement() {
                        this.mainEl = document.querySelector(".main"), this.items = Array.from(document.querySelectorAll(".item"));
                        let e = Array.from(document.querySelectorAll(".sect"));
                        for (let e of (this.btnDelete = document.querySelector(".btn-delete"), this.btnDeleteAll = document.querySelector(".btn-delete-all"), this.btnSave = document.querySelector(".btn-save"), this.btnPlay = document.querySelector(".btn-play"), this.btnStop = document.querySelector(".btn-stop"), this.popupAlert = document.querySelector(".popup-alert"), this.btnPopupAlert = document.querySelector(".btn-popup-alert"), this.popupInfo = document.querySelector(".popup-info"), this.inputs = Array.from(document.querySelectorAll(".input")), this.inputs)) e.autocomplete = "off", e.spellcheck = !1, e.ariaLabel = e.ariaLabel || "입력 칸", new m(e);
                        this.containers = e.map(e => new L(e)), this.groupNoteData = this.containers.map(() => []), this.groupNotes = this.containers.map(() => [])
                    }
                    initEventListener() {
                        for (let e of (this.downHandler = this.hnDown.bind(this), this.moveHandler = this.hnMove.bind(this), this.upHandler = this.hnUp.bind(this), this.items)) e.addEventListener("pointerdown", this.downHandler), e.addEventListener("pointerover", t => {
                            "pen" !== t.pointerType && e.classList.add("over")
                        }), e.addEventListener("pointerout", t => {
                            "pen" !== t.pointerType && e.classList.remove("over")
                        });
                        for (let e of (this.btnDelete.addEventListener("pointerover", e => {
                                "pen" === e.pointerType || this.btnDelete.classList.contains("on") || this.btnDelete.classList.add("over")
                            }), this.btnDelete.addEventListener("pointerout", e => {
                                "pen" === e.pointerType || this.btnDelete.classList.contains("on") || this.btnDelete.classList.remove("over")
                            }), this.btnDeleteAll.addEventListener("pointerover", e => {
                                "pen" !== e.pointerType && this.btnDeleteAll.classList.add("over")
                            }), this.btnDeleteAll.addEventListener("pointerout", e => {
                                "pen" !== e.pointerType && this.btnDeleteAll.classList.remove("over")
                            }), this.btnSave.addEventListener("pointerover", e => {
                                "pen" !== e.pointerType && this.btnSave.classList.add("over")
                            }), this.btnSave.addEventListener("pointerout", e => {
                                "pen" !== e.pointerType && this.btnSave.classList.remove("over")
                            }), this.btnPlay.addEventListener("pointerover", e => {
                                "pen" !== e.pointerType && this.btnPlay.classList.add("over")
                            }), this.btnPlay.addEventListener("pointerout", e => {
                                "pen" !== e.pointerType && this.btnPlay.classList.remove("over")
                            }), this.btnStop.addEventListener("pointerover", e => {
                                "pen" !== e.pointerType && this.btnStop.classList.add("over")
                            }), this.btnStop.addEventListener("pointerout", e => {
                                "pen" !== e.pointerType && this.btnStop.classList.remove("over")
                            }), this.btnPlay.addEventListener("click", () => {
                                this.isProcessingPlayback || (this.isPlaying ? this.pauseMusic() : this.playMusic())
                            }), this.btnStop.addEventListener("click", () => {
                                this.stopMusic()
                            }), this.btnDelete.addEventListener("click", () => {
                                if (this.isPlaying) return void this.debugLog("⚠️ 재생 중에는 삭제 모드를 사용할 수 없습니다");
                                if (this.btnDelete.classList.toggle("on"), this.btnDelete.classList.contains("on"))
                                    for (let e of this.containers) e.deleteMode = !0;
                                else
                                    for (let e of this.containers) e.deleteMode = !1
                            }), this.btnDeleteAll.addEventListener("click", () => {
                                if (this.isPlaying) return void this.debugLog("⚠️ 재생 중에는 모든 음표를 삭제할 수 없습니다");
                                for (let e of this.containers) e.deleteMode = !1, e.clear();
                                this.btnDelete.classList.remove("on"), this.stopMusic(), this.removedAllNotes()
                            }), this.btnSave.addEventListener("click", () => {
                                this.saveImg()
                            }), this.btnPopupAlert.addEventListener("click", () => {
                                this.hidePopupAlert()
                            }), this.popupInfo.addEventListener("click", async () => {
                                this.isIOS() && this.wasInBackground ? await this.handleReactivationClick() : this.popupInfo.classList.add("hidden")
                            }), this.inputs)) e.addEventListener("focus", () => {
                            e.parentElement.classList.add("hide-placeholder")
                        }), e.addEventListener("blur", () => {
                            this.updatePlaceholder(e)
                        });
                        window.addEventListener("MESSAGE", async e => {
                            let t = e.detail;
                            switch (t.message) {
                                case "OVER_MAXIMUM_BEAT":
                                    this.resetClosestArea(), this.cancelDrag(), this.showPopupAlert();
                                    break;
                                case "OVERLAP_NOTE":
                                    this.cancelDrag();
                                case "CANCEL_DRAG":
                                    this.cancelDrag();
                                    break;
                                case "ADDED_NOTE":
                                    await this.addedNote(t.self, t.itemIndex, t.areaIndex, t.noteIndex, t.note);
                                    break;
                                case "MOVED_NOTE":
                                    await this.movedNote(t.self, t.itemIndex, t.areaIndex, t.noteIndex);
                                    break;
                                case "REMOVED_NOTE":
                                    this.removedNote(t.self, t.noteIndex);
                                    break;
                                case "PLAY_SYLLABLE":
                                    this.debugLog("\uD83D\uDCE8 PLAY_SYLLABLE 메시지 수신", {
                                        areaIndex: t.areaIndex
                                    }), this.playSyllable(t.areaIndex)
                            }
                        }), this.setupMultiTabAudioManagement()
                    }
                    setupMultiTabAudioManagement() {
                        this.debugLog("\uD83D\uDD04 다중 탭 오디오 관리 시스템 설정"), document.addEventListener("visibilitychange", async () => {
                            var e;
                            let t = this.isTabActive;
                            this.isTabActive = !document.hidden, this.debugLog("\uD83D\uDC41️ 탭 가시성 변경 감지", {
                                visibilityState: document.visibilityState,
                                hidden: document.hidden,
                                wasActive: t,
                                isActive: this.isTabActive,
                                audioContextState: null == (e = this.audioContext) ? void 0 : e.state,
                                audioContextActivated: this.audioContextActivated,
                                tabTransition: t !== this.isTabActive ? this.isTabActive ? "background→foreground" : "foreground→background" : "no change"
                            }), this.isTabActive && !t ? (this.wasInBackground = !0, this.debugLog("\uD83C\uDF05 백그라운드에서 복귀 감지", {
                                wasInBackground: this.wasInBackground,
                                isIOS: this.isIOS()
                            }), await this.handleTabActivation()) : !this.isTabActive && t && this.handleTabDeactivation()
                        }), window.addEventListener("focus", async () => {
                            this.isTabActive && (this.debugLog("\uD83C\uDFAF 윈도우 포커스 획득"), await this.handleTabActivation())
                        }), window.addEventListener("blur", () => {
                            this.debugLog("\uD83D\uDE34 윈도우 포커스 상실"), this.handleTabDeactivation()
                        }), window.addEventListener("beforeunload", () => {
                            this.debugLog("\uD83D\uDC4B 페이지 언로드 - 오디오 리소스 정리"), this.cleanupAudioResourcesOnUnload()
                        })
                    }
                    async handleTabActivation() {
                        this.debugLog("\uD83C\uDF05 탭 활성화 - 오디오 시스템 복구 시작");
                        try {
                            if (this.isIOS() && this.wasInBackground) {
                                this.debugLog("\uD83D\uDCF1 iOS 백그라운드 복귀 - 사용자 상호작용 팝업 표시"), this.showReactivationPopup();
                                return
                            }
                            if (this.isIOS()) this.debugLog("iOS AudioContext 재생성"), await this.recreateAudioContext(), this.audioContextActivated = !0, this.debugLog("✅ iOS 탭 활성화 복구 완료");
                            else try {
                                if (await this.activateAudioContext({
                                        source: "tab-activation"
                                    }), !await this.verifyAudioPlaybackCapability()) throw this.debugLog("⚠️ AudioContext 복구 후에도 재생 불가 - 완전 재생성 시도"), Error("AudioContext resume으로 복구되지 않음");
                                this.debugLog("✅ 일반 브라우저 탭 활성화 복구 완료")
                            } catch (e) {
                                this.debugLog("❌ 기본 복구 실패, 완전 재생성 시도", {
                                    error: e instanceof Error ? e.message : String(e)
                                }), await this.recreateAudioContext(), this.audioContextActivated = !0, this.debugLog("✅ 완전 재생성으로 탭 활성화 복구 완료")
                            }
                        } catch (e) {
                            this.debugLog("❌ 탭 활성화 복구 완전 실패", {
                                error: e instanceof Error ? e.message : String(e)
                            }), this.setupUserInteractionRecovery()
                        }
                    }
                    handleTabDeactivation() {
                        this.debugLog("\uD83C\uDF19 탭 비활성화 - 리소스 보존 모드");
                        try {
                            this.isPlaying && (this.debugLog("⏸️ 백그라운드 진입으로 인한 음악 재생 일시정지"), this.pauseMusic()), this.stopPreviewSound(), this.audioBufferMemoryUsage > .8 * this.maxMemoryUsage && setTimeout(async () => {
                                await this.manageMemory()
                            }, 1e3), this.debugLog("✅ 탭 비활성화 처리 완료")
                        } catch (e) {
                            this.debugLog("❌ 탭 비활성화 처리 중 에러", {
                                error: e instanceof Error ? e.message : String(e)
                            })
                        }
                    }
                    cleanupAudioResourcesOnUnload() {
                        try {
                            if (this.stopAllSources(), this.stopPreviewSound(), this.removeUserInteractionRecovery(), this.cleanupMediaStreamResources(), this.audioContext && "closed" !== this.audioContext.state) {
                                var e;
                                null == (e = this.masterGainNode) || e.disconnect(), this.audioContext.close()
                            }
                            this.debugLog("✅ 페이지 언로드 시 오디오 리소스 정리 완료")
                        } catch (e) {
                            console.warn("페이지 언로드 중 오디오 정리 에러:", e)
                        }
                    }
                    setupUserInteractionRecovery() {
                        var e;
                        if (this.debugLog("\uD83E\uDD1D 사용자 상호작용 기반 복구 메커니즘 설정"), this.audioContextActivated) return void this.debugLog("ℹ️ AudioContext가 이미 활성화되어 복구 설정 생략");
                        let t = async e => {
                            var t, i;
                            this.debugLog("\uD83D\uDC46 사용자 상호작용 감지 - 자동 복구 시도", {
                                eventType: e.type,
                                target: null == (t = e.target) ? void 0 : t.tagName,
                                audioContextState: null == (i = this.audioContext) ? void 0 : i.state,
                                timestamp: Date.now()
                            });
                            try {
                                this.audioContext && "closed" !== this.audioContext.state ? ("suspended" === this.audioContext.state || "interrupted" === this.audioContext.state) && (this.debugLog("\uD83D\uDD04 AudioContext 복구 시도"), await this.activateAudioContext({
                                    source: "user-interaction-recovery"
                                })) : (this.debugLog("\uD83D\uDD04 AudioContext가 없거나 닫혀있음 - 완전 재생성"), await this.recreateAudioContext()), "running" === this.audioContext.state ? (this.audioContextActivated = !0, this.debugLog("✅ 사용자 상호작용 기반 자동 복구 성공", {
                                    finalState: this.audioContext.state,
                                    currentTime: this.audioContext.currentTime
                                }), this.removeUserInteractionRecovery()) : this.debugLog("⚠️ 복구 후에도 AudioContext 상태가 비정상", {
                                    state: this.audioContext.state
                                })
                            } catch (e) {
                                this.debugLog("❌ 사용자 상호작용 기반 자동 복구 실패", {
                                    error: e instanceof Error ? e.message : String(e)
                                })
                            }
                        }, i = ["click", "touchstart", "keydown", "pointerdown"];
                        i.forEach(e => {
                            document.addEventListener(e, t, {
                                once: !1,
                                capture: !0,
                                passive: !0
                            })
                        }), this.userInteractionRecoveryHandler = t, this.debugLog("\uD83D\uDD27 사용자 상호작용 복구 리스너 등록 완료", {
                            eventTypes: i,
                            audioContextState: null == (e = this.audioContext) ? void 0 : e.state
                        })
                    }
                    removeUserInteractionRecovery() {
                        this.userInteractionRecoveryHandler && (["click", "touchstart", "keydown", "pointerdown"].forEach(e => {
                            document.removeEventListener(e, this.userInteractionRecoveryHandler, {
                                capture: !0
                            })
                        }), this.userInteractionRecoveryHandler = null, this.debugLog("\uD83D\uDDD1️ 사용자 상호작용 복구 리스너 제거 완료"))
                    }
                    async verifyAudioPlaybackCapability() {
                        if (this.debugLog("\uD83E\uDDEA 실제 오디오 재생 가능성 검증 시작"), !this.audioContext || "running" !== this.audioContext.state) {
                            var e;
                            return this.debugLog("❌ AudioContext가 running 상태가 아님", {
                                exists: !!this.audioContext,
                                state: null == (e = this.audioContext) ? void 0 : e.state
                            }), !1
                        }
                        return this.masterGainNode ? new Promise(e => {
                            let t = !1,
                                i = setTimeout(() => {
                                    t || (t = !0, console.warn("오디오 재생 검증 타임아웃"), e(!1))
                                }, 500);
                            try {
                                let s = this.audioContext.createBuffer(1, .01 * this.audioContext.sampleRate, this.audioContext.sampleRate);
                                s.getChannelData(0).fill(0);
                                let o = this.audioContext.createBufferSource();
                                o.buffer = s;
                                let a = this.audioContext.createGain();
                                a.gain.setValueAtTime(.001, this.audioContext.currentTime), o.connect(a), a.connect(this.masterGainNode), o.onended = () => {
                                    t || (t = !0, clearTimeout(i), this.debugLog("✅ 오디오 재생 가능성 검증 성공", {
                                        contextState: this.audioContext.state,
                                        currentTime: this.audioContext.currentTime
                                    }), e(!0))
                                }, o.start(this.audioContext.currentTime)
                            } catch (s) {
                                t || (t = !0, clearTimeout(i), this.debugLog("❌ 오디오 재생 검증 중 에러", {
                                    error: s instanceof Error ? s.message : String(s)
                                }), e(!1))
                            }
                        }) : (this.debugLog("❌ masterGainNode가 없음"), !1)
                    }
                    async ensureAudioSystemReady() {
                        this.debugLog("\uD83D\uDD0D 오디오 시스템 준비도 종합 검증 시작");
                        try {
                            if (!this.audioContext) return this.debugLog("❌ AudioContext가 존재하지 않음"), !1;
                            if ("closed" === this.audioContext.state) {
                                this.debugLog("❌ AudioContext가 닫혀있음 - 재생성 필요");
                                try {
                                    await this.recreateAudioContext(), this.audioContextActivated = !0
                                } catch (e) {
                                    return this.debugLog("❌ AudioContext 재생성 실패", {
                                        error: e instanceof Error ? e.message : String(e)
                                    }), !1
                                }
                            } else if ("suspended" === this.audioContext.state || "interrupted" === this.audioContext.state) {
                                this.debugLog("⚠️ AudioContext 복구 필요", {
                                    currentState: this.audioContext.state
                                });
                                try {
                                    await this.activateAudioContext({
                                        source: "play-music"
                                    })
                                } catch (e) {
                                    this.debugLog("❌ AudioContext 복구 실패, 재생성 시도", {
                                        error: e instanceof Error ? e.message : String(e)
                                    });
                                    try {
                                        await this.recreateAudioContext(), this.audioContextActivated = !0
                                    } catch (e) {
                                        return this.debugLog("❌ AudioContext 재생성도 실패", {
                                            error: e instanceof Error ? e.message : String(e)
                                        }), !1
                                    }
                                }
                            }
                            if (!this.masterGainNode) return this.debugLog("❌ MasterGainNode가 존재하지 않음"), !1;
                            let e = this.totalNoteData.length,
                                t = this.audioBuffers.size;
                            if (e > 0 && 0 === t) {
                                this.debugLog("❌ 필요한 AudioBuffer가 로드되지 않음", {
                                    requiredBuffers: e,
                                    loadedBuffers: t
                                });
                                try {
                                    await this.loadEssentialAudioBuffers(), this.debugLog("✅ 필수 AudioBuffer 로드 완료")
                                } catch (e) {
                                    return this.debugLog("❌ 필수 AudioBuffer 로드 실패", {
                                        error: e instanceof Error ? e.message : String(e)
                                    }), !1
                                }
                            }
                            if (this.isIOS())
                                if (this.mediaStreamDestination) {
                                    if (!(this.streamAudioElement && !this.streamAudioElement.paused) && this.streamAudioElement) try {
                                        await this.streamAudioElement.play(), this.debugLog("✅ StreamAudioElement 재시작 성공")
                                    } catch (e) {
                                        this.debugLog("⚠️ StreamAudioElement 재시작 실패 - 사용자 상호작용 필요", {
                                            error: e instanceof Error ? e.message : String(e)
                                        })
                                    }
                                } else this.debugLog("⚠️ iOS에서 MediaStreamDestination 없음 - 백그라운드 재생 제한될 수 있음");
                            if (!await this.verifyAudioPlaybackCapability()) return this.debugLog("❌ 실제 오디오 재생 불가능"), !1;
                            return this.debugLog("✅ 오디오 시스템 준비도 검증 완료", {
                                audioContextState: this.audioContext.state,
                                audioContextActivated: this.audioContextActivated,
                                masterGainNodeExists: !!this.masterGainNode,
                                loadedBuffers: this.audioBuffers.size,
                                requiredBuffers: this.totalNoteData.length,
                                hasMediaStreamDestination: !!this.mediaStreamDestination,
                                isIOS: this.isIOS()
                            }), !0
                        } catch (e) {
                            return this.debugLog("❌ 오디오 시스템 준비도 검증 중 에러", {
                                error: e instanceof Error ? e.message : String(e)
                            }), !1
                        }
                    }
                    removedAllNotes() {
                        this.groupNoteData = this.containers.map(() => []), this.groupNotes = this.containers.map(() => []), this.totalNoteData = [], this.totalNotes = [], this.pausedTime = 0, this.updateControl()
                    }
                    updateControl() {
                        let e = this.totalNoteData.length > 0;
                        this.btnPlay.classList.toggle("disable", !e), this.btnStop.classList.toggle("disable", !this.isPlaying && 0 === this.pausedTime)
                    }
                    updateGlobalPlayingState() {
                        window.musicPlayingState = {
                            isPlaying: this.isPlaying,
                            isPaused: this.pausedTime > 0
                        }
                    }
                    removedNote(e, t) {
                        let i = this.containers.indexOf(e);
                        this.groupNoteData[i] && (this.groupNoteData[i].splice(t, 1), this.totalNoteData = this.groupNoteData.flat()), this.groupNotes[i] && (this.groupNotes[i].splice(t, 1), this.totalNotes = this.groupNotes.flat()), this.isPlaying ? (this.stopMusic(), this.debugLog("\uD83D\uDD04 재생 중 음표 삭제로 인한 재생 정지")) : this.pausedTime > 0 && (this.pausedTime = 0, this.resetPlaybackUI(), this.debugLog("\uD83D\uDD04 일시정지 상태에서 음표 삭제로 인한 초기화")), this.updateControl(), this.updateGlobalPlayingState()
                    }
                    playSyllable(e) {
                        var t, i;
                        if (this.debugLog("\uD83C\uDFB5 playSyllable 호출됨", {
                                areaIndex: e,
                                currentAreaIndex: this.currentAreaIndex,
                                audioContextState: this.audioContext.state,
                                audioContextActivated: this.audioContextActivated,
                                previewBuffersLength: this.previewBuffers.length,
                                noteItemIndex: null == (t = this.note) ? void 0 : t.dataset.itemIndex
                            }), this.currentAreaIndex === e) return void this.debugLog("⏭️ 같은 areaIndex이므로 재생하지 않음");
                        if (this.note && Number.parseInt(this.note.dataset.itemIndex ?? "-1") > 7) return void this.debugLog("\uD83D\uDD07 쉼표이므로 재생하지 않음");
                        let s = this.previewBuffers[e];
                        if (this.debugLog("\uD83D\uDD0D buffer 찾기", {
                                areaIndex: e,
                                bufferExists: !!s
                            }), s) {
                            if (this.debugLog("✅ buffer 찾음, AudioContext 상태 확인", {
                                    audioContextState: this.audioContext.state,
                                    audioContextActivated: this.audioContextActivated
                                }), !this.audioContextActivated) return void this.debugLog("⚠️ AudioContext가 아직 활성화되지 않음");
                            switch (this.audioContext.state) {
                                case "suspended":
                                    this.debugLog("⏸️ AudioContext suspended, resume 시도");
                                    let e = setTimeout(() => {
                                        console.warn("AudioContext resume 타임아웃")
                                    }, 5e3);
                                    this.audioContext.resume().then(() => {
                                        clearTimeout(e), this.debugLog("AudioContext resume 성공", {
                                            newState: this.audioContext.state,
                                            currentTime: this.audioContext.currentTime
                                        }), this.playPreviewSound(s)
                                    }).catch(t => {
                                        clearTimeout(e), this.debugLog("❌ AudioContext resume 실패", {
                                            error: t.message,
                                            errorType: t.constructor.name,
                                            audioContextState: this.audioContext.state
                                        })
                                    }), setTimeout(() => {
                                        this.debugLog("\uD83D\uDD0D resume 1초 후 상태 체크", {
                                            state: this.audioContext.state,
                                            currentTime: this.audioContext.currentTime
                                        })
                                    }, 1e3);
                                    break;
                                case "running":
                                    this.debugLog("▶️ AudioContext running, playPreviewSound 바로 호출"), this.playPreviewSound(s);
                                    break;
                                case "closed":
                                    this.debugLog("❌ AudioContext closed - 재생 불가");
                                    break;
                                case "interrupted":
                                    this.debugLog("⚠️ AudioContext interrupted - resume 시도"), this.audioContext.resume().then(() => {
                                        this.debugLog("✅ AudioContext interrupt 해제, playPreviewSound 호출"), this.playPreviewSound(s)
                                    }).catch(e => {
                                        this.debugLog("❌ AudioContext interrupt 해제 실패", {
                                            error: e.message
                                        })
                                    });
                                    break;
                                default:
                                    this.debugLog("❓ AudioContext 알 수 없는 상태", {
                                        state: this.audioContext.state,
                                        allStates: ["suspended", "running", "closed", "interrupted"],
                                        willTryPlayAnyway: !0
                                    }), this.playPreviewSound(s)
                            }
                        } else this.debugLog("❌ buffer를 찾을 수 없음", {
                            areaIndex: e,
                            previewBuffersLength: this.previewBuffers.length,
                            syllableUrlsLength: null == (i = E[0]) ? void 0 : i.length
                        });
                        this.currentAreaIndex = e
                    }
                    playPreviewSound(e) {
                        this.debugLog("playPreviewSound 호출", {
                            bufferDuration: e.duration,
                            audioContextCurrentTime: this.audioContext.currentTime,
                            audioContextState: this.audioContext.state
                        }), this.stopPreviewSound();
                        try {
                            let t = this.audioContext.createBufferSource();
                            t.buffer = e, t.connect(this.masterGainNode);
                            let i = this.audioContext.currentTime + .001;
                            t.start(i), this.currentPreviewSource = t
                        } catch (e) {
                            this.debugLog("❌ playPreviewSound 에러 발생", {
                                error: e instanceof Error ? e.message : String(e)
                            })
                        }
                    }
                    stopPreviewSound() {
                        if (this.currentPreviewSource) {
                            try {
                                this.currentPreviewSource.stop()
                            } catch (e) {}
                            this.currentPreviewSource = null
                        }
                    }
                    stopAllSources() {
                        this.playingSchedule.forEach(e => {
                            if (e.source) try {
                                e.source.stop()
                            } catch (e) {}
                        }), this.playingSchedule = []
                    }
                    logPerformanceMetrics() {}
                    async addedNote(e, t, i, s, o) {
                        let a = this.containers.indexOf(e),
                            n = this.groupNoteData[a];
                        n || (n = [], this.groupNoteData[a] = n), n.splice(s, 0, {
                            itemIndex: t,
                            areaIndex: i
                        }), this.totalNoteData = this.groupNoteData.flat(), this.groupNotes[a] || (this.groupNotes[a] = []), this.groupNotes[a].splice(s, 0, o), this.totalNotes = this.groupNotes.flat();
                        let r = `${t}-${i}`;
                        if (!this.audioBuffers.has(r) && t < E.length && i < E[t].length) {
                            let e = E[t][i];
                            try {
                                await this.loadAudioBuffer(e, r), this.debugLog(`\u{2705} \u{C74C}\u{D45C} \u{CD94}\u{AC00} \u{C2DC} \u{BC84}\u{D37C} \u{B85C}\u{B4DC} \u{C131}\u{ACF5}: ${r}`)
                            } catch (e) {
                                this.debugLog(`\u{274C} \u{C74C}\u{D45C} \u{CD94}\u{AC00} \u{C2DC} \u{BC84}\u{D37C} \u{B85C}\u{B4DC} \u{C2E4}\u{D328}: ${r}`, {
                                    error: e instanceof Error ? e.message : String(e)
                                })
                            }
                        }
                        this.isPlaying ? (this.stopMusic(), this.debugLog("\uD83D\uDD04 재생 중 음표 추가로 인한 재생 정지")) : this.pausedTime > 0 && (this.pausedTime = 0, this.resetPlaybackUI(), this.debugLog("\uD83D\uDD04 일시정지 상태에서 음표 추가로 인한 초기화")), this.updateControl(), this.updateGlobalPlayingState()
                    }
                    async movedNote(e, t, i, s) {
                        let o = this.containers.indexOf(e);
                        this.groupNoteData[o] && (this.groupNoteData[o][s] = {
                            itemIndex: t,
                            areaIndex: i
                        }, this.totalNoteData = this.groupNoteData.flat());
                        let a = `${t}-${i}`;
                        if (!this.audioBuffers.has(a) && t < E.length && i < E[t].length) {
                            let e = E[t][i];
                            try {
                                await this.loadAudioBuffer(e, a), this.debugLog(`\u{2705} \u{C74C}\u{D45C} \u{C774}\u{B3D9} \u{C2DC} \u{BC84}\u{D37C} \u{B85C}\u{B4DC} \u{C131}\u{ACF5}: ${a}`)
                            } catch (e) {
                                this.debugLog(`\u{274C} \u{C74C}\u{D45C} \u{C774}\u{B3D9} \u{C2DC} \u{BC84}\u{D37C} \u{B85C}\u{B4DC} \u{C2E4}\u{D328}: ${a}`, {
                                    error: e instanceof Error ? e.message : String(e)
                                })
                            }
                        }
                        this.isPlaying ? (this.stopMusic(), this.debugLog("\uD83D\uDD04 재생 중 음표 이동으로 인한 재생 정지")) : this.pausedTime > 0 && (this.pausedTime = 0, this.resetPlaybackUI(), this.debugLog("\uD83D\uDD04 일시정지 상태에서 음표 이동으로 인한 초기화")), this.updateControl(), this.updateGlobalPlayingState()
                    }
                    calculateBeatsInContainer(e) {
                        let t = this.groupNoteData[e];
                        if (!t) return 0;
                        let i = 0;
                        for (let e of t) i += this.beatValues[e.itemIndex] || 0;
                        return i
                    }
                    createPaddedNoteData() {
                        let e = [],
                            t = 0,
                            i = 0;
                        this.debugLog("\uD83C\uDFBC 패딩 데이터 생성 시작", {
                            totalContainers: this.containers.length,
                            targetBeatsPerMeasure: 4
                        });
                        for (let s = 0; s < this.containers.length; s++) {
                            let o = this.groupNoteData[s] || [];
                            for (let i of (0 === o.length && this.debugLog(`\u{1F4E6} \u{CEE8}\u{D14C}\u{C774}\u{B108} ${s}: \u{BE48} \u{B9C8}\u{B514} - \u{D328}\u{B529}\u{C73C}\u{B85C} \u{CC44}\u{C6C0}`), o)) e.push({
                                noteData: i,
                                originalIndex: t
                            }), t++;
                            let a = this.calculateBeatsInContainer(s);
                            if (a < 4) {
                                let t = 4 - a,
                                    n = Math.round(t / .25);
                                this.debugLog(`\u{1F3B5} \u{CEE8}\u{D14C}\u{C774}\u{B108} ${s} \u{D328}\u{B529} \u{CD94}\u{AC00}`, {
                                    noteCount: o.length,
                                    currentBeats: a,
                                    missingBeats: t,
                                    sixteenthRestCount: n,
                                    noteData: o
                                });
                                for (let t = 0; t < n; t++) e.push({
                                    noteData: {
                                        itemIndex: 8,
                                        areaIndex: 0
                                    },
                                    originalIndex: -1
                                }), i++
                            } else 4 === a ? this.debugLog(`\u{2705} \u{CEE8}\u{D14C}\u{C774}\u{B108} ${s}: \u{C815}\u{D655}\u{D788} 4\u{BC15}\u{C790}`, {
                                noteCount: o.length,
                                currentBeats: a
                            }) : a > 4 && this.debugLog(`\u{26A0}\u{FE0F} \u{CEE8}\u{D14C}\u{C774}\u{B108} ${s}: 4\u{BC15}\u{C790} \u{CD08}\u{ACFC}`, {
                                noteCount: o.length,
                                currentBeats: a,
                                overflowBeats: a - 4
                            })
                        }
                        return this.debugLog("\uD83D\uDCCA 패딩 데이터 생성 완료", {
                            originalNotes: t,
                            totalPadding: i,
                            totalData: e.length
                        }), e
                    }
                    async playMusic() {
                        this.isProcessingPlayback = !0;
                        try {
                            var e;
                            if (!this.audioBuffers.has("8-0") && (this.debugLog("⚠️ 16분쉼표 버퍼 미로드 - 즉시 로드 시도"), E.length > 8 && E[8] && E[8].length > 0)) try {
                                await this.loadAudioBuffer(E[8][0], "8-0"), this.debugLog("✅ 16분쉼표 버퍼 로드 성공")
                            } catch (e) {
                                this.debugLog("❌ 16분쉼표 버퍼 로드 실패", {
                                    error: e
                                })
                            }
                            if (this.debugLog("playMusic 시작", {
                                    audioContextState: null == (e = this.audioContext) ? void 0 : e.state,
                                    totalNotes: this.totalNoteData.length,
                                    loadedBuffers: this.audioBuffers.size,
                                    sixteenthRestBufferLoaded: this.audioBuffers.has("8-0")
                                }), !await this.ensureAudioSystemReady()) {
                                console.warn("오디오 시스템 준비 실패"), this.setupUserInteractionRecovery();
                                return
                            }
                            if (this.isPlaying) return void this.debugLog("⚠️ 이미 재생 중이므로 무시");
                            if (this.pausedTime > 0) {
                                this.debugLog("▶️ pause 상태에서 resume 재생"), this.resumeMusic();
                                return
                            }
                            this.stopAllSources(), this.stopPreviewSound(), this.clearAllHighlightTimeouts(), this.stopVisualFeedback(), this.isPlaying = !0, this.pausedTime = 0, this.scheduleAllNotes(), this.btnPlay.classList.add("on"), this.btnPlay.classList.add("playing"), this.updateControl(), this.updateGlobalPlayingState(), this.startVisualFeedback(), this.logPerformanceMetrics()
                        } finally {
                            setTimeout(() => {
                                this.isProcessingPlayback = !1
                            }, 100)
                        }
                    }
                    scheduleAllNotes() {
                        this.playingSchedule = [];
                        let e = this.createPaddedNoteData(),
                            t = this.audioContext.currentTime + .005,
                            i = 0,
                            s = 0;
                        this.debugLog("오디오 스케줄링 시작", {
                            totalNotes: e.length
                        });
                        for (let o = 0; o < e.length; o++) {
                            let a = e[o],
                                n = `${a.noteData.itemIndex}-${a.noteData.areaIndex}`,
                                r = this.audioBuffers.get(n);
                            if (r) {
                                let e = this.audioContext.createBufferSource();
                                e.buffer = r, e.connect(this.masterGainNode), this.mediaStreamDestination || console.warn("MediaStreamDestination 없음 - iOS Safari 백그라운드 지원 불가");
                                let s = t + i;
                                e.start(s), this.playingSchedule.push({
                                    buffer: r,
                                    startTime: s,
                                    source: e
                                }), -1 !== a.originalIndex && a.originalIndex < this.totalNotes.length ? this.scheduleHighlight(a.originalIndex, s) : -1 === a.originalIndex && (this.scheduleHighlightReset(s), this.debugLog("\uD83C\uDFB5 16분쉼표 패딩 재생", {
                                    startTime: s,
                                    buffer: r ? "loaded" : "missing"
                                })), i += r.duration
                            } else s++, console.warn(`\u{BC84}\u{D37C}\u{AC00} \u{B85C}\u{B4DC}\u{B418}\u{C9C0} \u{C54A}\u{C74C}: ${n}`, {
                                itemIndex: a.noteData.itemIndex,
                                areaIndex: a.noteData.areaIndex,
                                originalIndex: a.originalIndex
                            }), -1 !== a.originalIndex ? this.debugLog(`\u{26A0}\u{FE0F} \u{C74C}\u{D45C} \u{BC84}\u{D37C} \u{B204}\u{B77D}: ${n}`, {
                                noteIndex: a.originalIndex,
                                totalNotes: this.totalNotes.length
                            }) : this.debugLog(`\u{26A0}\u{FE0F} 16\u{BD84}\u{C27C}\u{D45C} \u{D328}\u{B529} \u{BC84}\u{D37C} \u{B204}\u{B77D}`, {
                                key: n,
                                expectedKey: "8-0"
                            }), i += .125
                        }
                        this.startTime = t, this.debugLog("오디오 스케줄링 완료", {
                            scheduledNotes: this.playingSchedule.length,
                            skippedNotes: s,
                            totalRequested: e.length
                        })
                    }
                    scheduleHighlight(e, t) {
                        let i = (t - this.audioContext.currentTime) * 1e3;
                        if (i > 0) {
                            let t = window.setTimeout(() => {
                                this.isPlaying && (this.totalNotes.forEach(e => e.classList.remove("on")), e < this.totalNotes.length && this.totalNotes[e].classList.add("on"))
                            }, i);
                            this.highlightTimeouts.push(t)
                        } else this.isPlaying && (this.totalNotes.forEach(e => e.classList.remove("on")), e < this.totalNotes.length && this.totalNotes[e].classList.add("on"))
                    }
                    scheduleHighlightReset(e) {
                        let t = (e - this.audioContext.currentTime) * 1e3;
                        if (t > 0) {
                            let e = window.setTimeout(() => {
                                this.isPlaying && this.totalNotes.forEach(e => e.classList.remove("on"))
                            }, t);
                            this.highlightTimeouts.push(e)
                        } else this.isPlaying && this.totalNotes.forEach(e => e.classList.remove("on"))
                    }
                    clearAllHighlightTimeouts() {
                        this.highlightTimeouts.forEach(e => window.clearTimeout(e)), this.highlightTimeouts = []
                    }
                    resetPlaybackUI() {
                        this.btnPlay.classList.remove("playing"), this.totalNotes.forEach(e => e.classList.remove("on")), this.clearAllHighlightTimeouts()
                    }
                    startVisualFeedback() {
                        this.stopVisualFeedback();
                        let e = () => {
                            if (!this.isPlaying) return;
                            let t = this.audioContext.currentTime;
                            if (this.playingSchedule.length > 0) {
                                let e = this.playingSchedule[this.playingSchedule.length - 1];
                                if (t >= e.startTime + e.buffer.duration) {
                                    console.log("\uD83C\uDFB5 재생 완료 감지"), this.stopMusic();
                                    return
                                }
                            }
                            setTimeout(() => {
                                this.visualFeedbackId = requestAnimationFrame(e)
                            }, 100)
                        };
                        this.visualFeedbackId = requestAnimationFrame(e)
                    }
                    stopVisualFeedback() {
                        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
                        if (null !== this.visualFeedbackId && (cancelAnimationFrame(this.visualFeedbackId), this.visualFeedbackId = null), e)
                            for (let e of this.totalNotes) e.classList.remove("on")
                    }
                    pauseMusic() {
                        this.isProcessingPlayback = !0;
                        try {
                            if (!this.isPlaying) return;
                            this.pausedTime = this.audioContext.currentTime - this.startTime, this.stopAllSources(), this.clearAllHighlightTimeouts(), this.stopVisualFeedback(!1), this.isPlaying = !1, this.btnPlay.classList.remove("on"), this.updateControl(), this.updateGlobalPlayingState()
                        } finally {
                            setTimeout(() => {
                                this.isProcessingPlayback = !1
                            }, 100)
                        }
                    }
                    resumeMusic() {
                        if (this.isPlaying) return;
                        this.clearAllHighlightTimeouts(), this.playingSchedule = [];
                        let e = this.createPaddedNoteData(),
                            t = 0,
                            i = -1,
                            s = 0;
                        for (let o = 0; o < e.length; o++) {
                            let a = e[o],
                                n = `${a.noteData.itemIndex}-${a.noteData.areaIndex}`,
                                r = this.audioBuffers.get(n);
                            if (r) {
                                let e = t + r.duration;
                                if (this.pausedTime >= t && this.pausedTime < e) {
                                    i = o, s = this.pausedTime - t;
                                    break
                                }
                                if (this.pausedTime < t) {
                                    i = o, s = 0;
                                    break
                                }
                                t = e
                            }
                        }
                        if (-1 === i) return void this.stopMusic();
                        let o = this.audioContext.currentTime + .005,
                            a = 0;
                        for (let t = i; t < e.length; t++) {
                            let n = e[t],
                                r = `${n.noteData.itemIndex}-${n.noteData.areaIndex}`,
                                h = this.audioBuffers.get(r);
                            if (h) {
                                let e = this.audioContext.createBufferSource();
                                if (e.buffer = h, e.connect(this.masterGainNode), t === i && s > 0) {
                                    let t = h.duration - s;
                                    if (t > .01) {
                                        let i = o + a;
                                        e.start(i, s), this.playingSchedule.push({
                                            buffer: h,
                                            startTime: i,
                                            source: e
                                        }), -1 !== n.originalIndex && n.originalIndex < this.totalNotes.length ? this.scheduleHighlight(n.originalIndex, i) : -1 === n.originalIndex && this.scheduleHighlightReset(i), a += t
                                    }
                                } else {
                                    let t = o + a;
                                    e.start(t), this.playingSchedule.push({
                                        buffer: h,
                                        startTime: t,
                                        source: e
                                    }), -1 !== n.originalIndex && n.originalIndex < this.totalNotes.length ? this.scheduleHighlight(n.originalIndex, t) : -1 === n.originalIndex && this.scheduleHighlightReset(t), a += h.duration
                                }
                            }
                        }
                        this.isPlaying = !0, this.startTime = o - this.pausedTime, this.btnPlay.classList.add("on"), this.updateControl(), this.startVisualFeedback()
                    }
                    stopMusic() {
                        this.stopAllSources(), this.stopPreviewSound(), this.clearAllHighlightTimeouts(), this.stopVisualFeedback(), this.isPlaying = !1, this.pausedTime = 0, this.btnPlay.classList.remove("on"), this.btnPlay.classList.remove("playing"), this.updateControl(), this.updateGlobalPlayingState(), this.isProcessingPlayback = !1
                    }
                    hnDown(e) {
                        if ("pen" === e.pointerType && 0 === e.pressure) return;
                        if (this.isPlaying) return void this.debugLog("⚠️ 재생 중에는 음표를 추가할 수 없습니다");
                        this.debugLog("\uD83C\uDFAF 드래그 시작", {
                            audioContextState: this.audioContext.state,
                            audioContextActivated: this.audioContextActivated,
                            currentTime: this.audioContext.currentTime
                        }), this.audioContextActivated && "suspended" !== this.audioContext.state && "interrupted" !== this.audioContext.state || this.activateAudioContext({
                            source: "drag",
                            withTimeout: !0
                        }).catch(e => {
                            this.debugLog("AudioContext 활성화 실패 (드래그는 계속)", {
                                error: e
                            })
                        });
                        let t = e.currentTarget,
                            i = this.items.indexOf(t),
                            s = t.dataset.beat;
                        this.note = this.createNote(i, s ?? "1");
                        let o = this.note.querySelector(".head"),
                            a = o.offsetWidth,
                            n = o.offsetHeight,
                            r = o.offsetLeft,
                            h = o.offsetTop,
                            d = window.bound.scale ?? 1,
                            {
                                x: l,
                                y: c
                            } = this.globalToLocal(e.clientX, e.clientY),
                            g = l / d - (r + a / 2),
                            p = c / d - (h + n / 2);
                        for (let e of (u.p8.set(this.note, {
                                x: g,
                                y: p
                            }), this.dragOffsetX = l / d - g, this.dragOffsetY = c / d - p, this.containers)) e.deleteMode = !1;
                        this.btnDelete.classList.remove("on", "over"), document.addEventListener("pointermove", this.moveHandler), document.addEventListener("pointerup", this.upHandler)
                    }
                    hnMove(e) {
                        if (!this.note) return;
                        let t = window.bound.scale ?? 1,
                            {
                                x: i,
                                y: s
                            } = this.globalToLocal(e.clientX, e.clientY),
                            o = i / t - this.dragOffsetX,
                            a = s / t - this.dragOffsetY;
                        u.p8.set(this.note, {
                            x: o,
                            y: a
                        }), this.resetClosestArea();
                        let n = !1;
                        for (let e of this.containers) {
                            let i = this.note.querySelector(".head").getBoundingClientRect(),
                                o = i.x + i.width / 2,
                                r = i.y + i.height / 2;
                            if (e.hasPointer(o, r)) {
                                this.resetClosestArea(), e.updateClosestArea(o, r), e.updateNotePreview(this.note);
                                let i = u.p8.getProperty(this.note, "y");
                                Math.abs(i - a) > .1 && (this.dragOffsetY = s / t - i), n = !0;
                                break
                            }
                        }
                        if (!n) {
                            let e = u.p8.getProperty(this.note, "y");
                            this.containers.length > 0 && this.containers[0].updateNotePreview(this.note);
                            let i = u.p8.getProperty(this.note, "y");
                            Math.abs(i - e) > .1 && (this.dragOffsetY = s / t - i), this.currentAreaIndex = -1
                        }
                    }
                    hnUp(e) {
                        if (!this.note) return;
                        let t = !1;
                        for (let i of this.containers) {
                            let s = this.note.querySelector(".head").getBoundingClientRect(),
                                o = s.x + s.width / 2,
                                a = s.y + s.height / 2;
                            if (i.hasPointer(o, a)) {
                                i.attachNote(this.note, e.clientX, e.clientY), t = !0;
                                break
                            }
                        }
                        t || this.cancelDrag(), document.removeEventListener("pointermove", this.moveHandler), document.removeEventListener("pointerup", this.upHandler)
                    }
                    cancelDrag() {
                        this.note && (this.note.remove(), this.note = null)
                    }
                    resetClosestArea() {
                        for (let e of this.containers) e.resetClosestArea()
                    }
                    createNote(e, t) {
                        let i = document.createElement("div");
                        i.classList.add("note", `note-${e}`);
                        let s = document.createElement("div");
                        s.classList.add("svg-wrap"), s.innerHTML = q[e].default, i.appendChild(s);
                        let o = document.createElement("div");
                        return o.classList.add("head"), i.appendChild(o), i.dataset.itemIndex = e.toString(), i.dataset.beat = t, this.mainEl.appendChild(i), i
                    }
                    showPopupAlert() {
                        this.popupAlert.classList.remove("hidden")
                    }
                    hidePopupAlert() {
                        this.popupAlert.classList.add("hidden")
                    }
                    updatePlaceholder(e) {
                        let t = e.value.length > 0;
                        e.parentElement.classList.toggle("hide-placeholder", t)
                    }
                    saveImg() {
                        let e = this.mainEl;
                        this.hideInputPlaceholder();
                        let t = prompt("저장할 파일 이름을 입력하세요:", "capture");
                        if (t) {
                            console.log(S());
                            let i = {
                                width: 2 * e.offsetWidth,
                                height: 2 * e.offsetHeight,
                                style: {
                                    transform: "scale(2)",
                                    transformOrigin: "top left"
                                }
                            };
                            S().toPng(e, i).then(e => {
                                console.log(e), this.restoreInputPlaceholder();
                                let i = document.createElement("a");
                                i.href = e, i.download = `${t}.png`, document.body.appendChild(i), i.click(), document.body.removeChild(i)
                            }).catch(e => {
                                console.error("캡처 실패:", e)
                            })
                        } else this.restoreInputPlaceholder()
                    }
                    hideInputPlaceholder() {
                        for (let e of this.inputs) e.parentElement.classList.add("hide-placeholder")
                    }
                    restoreInputPlaceholder() {
                        for (let e of this.inputs) this.updatePlaceholder(e)
                    }
                    globalToLocal(e, t) {
                        let i = this.mainEl.getBoundingClientRect();
                        return {
                            x: e - i.left,
                            y: t - i.top
                        }
                    }
                    showReactivationPopup() {
                        this.debugLog("\uD83D\uDCE2 iOS 백그라운드 복귀 - 오디오 재활성화 팝업 표시"), this.popupInfo.classList.remove("hidden")
                    }
                    async handleReactivationClick() {
                        this.debugLog("\uD83C\uDFAF 오디오 재활성화 팝업 클릭 - 복구 시작");
                        try {
                            if (this.popupInfo.classList.add("hidden"), this.debugLog("\uD83D\uDD04 iOS AudioContext 완전 재생성"), await this.recreateAudioContext(), await this.activateAudioContext({
                                    source: "reactivation-popup",
                                    forceRecreate: !1,
                                    performTest: !0
                                }) && this.debugLog("✅ AudioContext 활성화 성공"), this.streamAudioElement) try {
                                await this.streamAudioElement.play(), this.debugLog("\uD83C\uDFB5 Stream audio element 재시작 성공")
                            } catch (e) {
                                this.debugLog("⚠️ Stream audio element 재시작 실패", {
                                    error: e instanceof Error ? e.message : String(e)
                                })
                            }
                            this.wasInBackground = !1, this.audioContextActivated = !0, this.debugLog("✅ 팝업 클릭으로 오디오 재활성화 완료")
                        } catch (e) {
                            this.debugLog("❌ 팝업 클릭 재활성화 실패", {
                                error: e instanceof Error ? e.message : String(e)
                            }), this.setupUserInteractionRecovery()
                        }
                    }
                    constructor(e) {
                        super(e), (0, s._)(this, "mainEl", void 0), (0, s._)(this, "items", void 0), (0, s._)(this, "note", void 0), (0, s._)(this, "btnDelete", void 0), (0, s._)(this, "btnDeleteAll", void 0), (0, s._)(this, "btnSave", void 0), (0, s._)(this, "btnPlay", void 0), (0, s._)(this, "btnStop", void 0), (0, s._)(this, "popupAlert", void 0), (0, s._)(this, "btnPopupAlert", void 0), (0, s._)(this, "popupInfo", void 0), (0, s._)(this, "audioContext", void 0), (0, s._)(this, "masterGainNode", void 0), (0, s._)(this, "audioBuffers", new Map), (0, s._)(this, "previewBuffers", []), (0, s._)(this, "mediaStreamDestination", null), (0, s._)(this, "streamAudioElement", null), (0, s._)(this, "playingSchedule", []), (0, s._)(this, "isPlaying", !1), (0, s._)(this, "startTime", 0), (0, s._)(this, "pausedTime", 0), (0, s._)(this, "isProcessingPlayback", !1), (0, s._)(this, "visualFeedbackId", null), (0, s._)(this, "highlightTimeouts", []), (0, s._)(this, "currentAreaIndex", -1), (0, s._)(this, "currentPreviewSource", null), (0, s._)(this, "debugWindow", void 0), (0, s._)(this, "isDebugMode", !1), (0, s._)(this, "audioContextActivated", !1), (0, s._)(this, "clickHandler", null), (0, s._)(this, "pointerdownHandler", null), (0, s._)(this, "touchstartHandler", null), (0, s._)(this, "userInteractionRecoveryHandler", null), (0, s._)(this, "audioContextCreationTime", 0), (0, s._)(this, "lastMemoryCheck", 0), (0, s._)(this, "memoryCheckInterval", 1e4), (0, s._)(this, "maxMemoryUsage", 0xb400000), (0, s._)(this, "audioBufferMemoryUsage", 0), (0, s._)(this, "isTabActive", !0), (0, s._)(this, "wasInBackground", !1), (0, s._)(this, "_isIOSSafari", null), (0, s._)(this, "_isIOS", null), (0, s._)(this, "inputs", void 0), (0, s._)(this, "containers", void 0), (0, s._)(this, "groupNoteData", []), (0, s._)(this, "totalNoteData", []), (0, s._)(this, "groupNotes", []), (0, s._)(this, "totalNotes", []), (0, s._)(this, "beatValues", {
                            0: .25,
                            1: .5,
                            2: .75,
                            3: 1,
                            4: 1.5,
                            5: 2,
                            6: 3,
                            7: 4,
                            8: .25,
                            9: .5,
                            10: .75,
                            11: 1,
                            12: 1.5,
                            13: 2,
                            14: 3,
                            15: 4
                        }), (0, s._)(this, "dragOffsetX", 0), (0, s._)(this, "dragOffsetY", 0), (0, s._)(this, "downHandler", void 0), (0, s._)(this, "moveHandler", void 0), (0, s._)(this, "upHandler", void 0), this.debugWindow = new B(this.isDebugMode), this.initElement(), this.initEventListener(), this.isDebugMode && this.debugWindow.createDebugWindow(), this.setupAudioContextActivation(), this.initAudioSystem().catch(e => {
                            console.error("오디오 시스템 초기화 실패:", e)
                        })
                    }
                }
                let T = new class {
                    setupInit(e) {
                        this.initPage = e
                    }
                    noDelay() {
                        this.isNoDelay = !0
                    }
                    init() {
                        this.initScale(), i.e("184").then(i.t.bind(i, 343, 17)).then(e => {
                            let {
                                default: t
                            } = e;
                            console.log(t);
                            a.add({
                                id: "button",
                                src: t,
                                ignoreStop: !0
                            })
                        }), this.isNoDelay ? this.showContent() : this.tioShow = setTimeout(() => {
                            this.showContent()
                        }, 1e3)
                    }
                    showContent() {
                        if (this.root && this.root.classList.remove("hidden"), this.tioShow && clearTimeout(this.tioShow), 1 === this.pages.length) {
                            let e = this.pages[0];
                            e.init(), e.activate()
                        } else
                            for (let e of this.pages) e.init();
                        r(window, {
                            message: "CONTENT_READY"
                        })
                    }
                    hnMessage(e) {
                        let t = e.detail;
                        console.log("hnMessage :: ", t.message), t.message
                    }
                    initScale() {
                        this.setScale(), setTimeout(() => {
                            this.setScale()
                        }, 50), window.addEventListener("resize", () => {
                            this.setScale()
                        }), window.addEventListener("orientationchange", () => {
                            setTimeout(() => {
                                this.setScale()
                            }, 1e3)
                        })
                    }
                    setScale() {
                        this.root && (window.bound = function(e, t, i) {
                            let s = Math.min(window.innerWidth / 1280, window.innerHeight / 720),
                                o = (window.innerWidth - 1280 * s) / 2,
                                a = (window.innerHeight - 720 * s) / 2;
                            return e.style.transformOrigin = "top left", e.style.left = `${o}px`, e.style.top = `${a}px`, e.style.transform = `scale(${s})`, {
                                x: o,
                                y: a,
                                scale: s
                            }
                        }(this.root, 1280, 720))
                    }
                    constructor() {
                        for (let e of ((0, s._)(this, "root", void 0), (0, s._)(this, "pages", []), (0, s._)(this, "initPage", void 0), (0, s._)(this, "tioShow", void 0), (0, s._)(this, "isNoDelay", !1), (0, s._)(this, "messageHandler", void 0), window.oncontextmenu = e => (e.preventDefault(), e.stopPropagation(), !1), document.addEventListener("dblclick", function(e) {
                                e.preventDefault(), e.stopPropagation()
                            }, {
                                passive: !1
                            }), this.root = document.querySelector("#wrap"), Array.from(document.querySelectorAll("img")))) e.draggable = !1, console.log(e);
                        window.addEventListener("load", () => {
                            console.log("load complete"), this.pages = this.initPage(), this.init()
                        }), this.messageHandler = this.hnMessage.bind(this), window.addEventListener("MESSAGE", this.messageHandler)
                    }
                };
                T.setupInit(function() {
                    return [new M({
                        root: ".root"
                    })]
                }), T.noDelay()
            }
        },
        t = {};

    function i(s) {
        var o = t[s];
        if (void 0 !== o) return o.exports;
        var a = t[s] = {
            id: s,
            loaded: !1,
            exports: {}
        };
        return e[s].call(a.exports, a, a.exports, i), a.loaded = !0, a.exports
    }
    i.m = e, i.n = e => {
        var t = e && e.__esModule ? () => e.default : () => e;
        return i.d(t, {
            a: t
        }), t
    }, (() => {
        var e, t = Object.getPrototypeOf ? e => Object.getPrototypeOf(e) : e => e.__proto__;
        i.t = function(s, o) {
            if (1 & o && (s = this(s)), 8 & o || "object" == typeof s && s && (4 & o && s.__esModule || 16 & o && "function" == typeof s.then)) return s;
            var a = Object.create(null);
            i.r(a);
            var n = {};
            e = e || [null, t({}), t([]), t(t)];
            for (var r = 2 & o && s;
                "object" == typeof r && !~e.indexOf(r); r = t(r)) Object.getOwnPropertyNames(r).forEach(e => {
                n[e] = () => s[e]
            });
            return n.default = () => s, i.d(a, n), a
        }
    })(), i.d = (e, t) => {
        for (var s in t) i.o(t, s) && !i.o(e, s) && Object.defineProperty(e, s, {
            enumerable: !0,
            get: t[s]
        })
    }, i.f = {}, i.e = e => Promise.all(Object.keys(i.f).reduce((t, s) => (i.f[s](e, t), t), [])), i.hmd = e => ((e = Object.create(e)).children || (e.children = []), Object.defineProperty(e, "exports", {
        enumerable: !0,
        set: () => {
            throw Error("ES Modules may not assign module.exports or exports.*, Use ESM export syntax, instead: " + e.id)
        }
    }), e), i.u = e => "js/async/" + e + ".js", i.miniCssF = e => "" + e + ".css", i.g = (() => {
        if ("object" == typeof globalThis) return globalThis;
        try {
            return this || Function("return this")()
        } catch (e) {
            if ("object" == typeof window) return window
        }
    })(), i.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), (() => {
        var e = {},
            t = "rsbuild-vanilla-ts:";
        i.l = function(s, o, a, n) {
            if (e[s]) return void e[s].push(o);
            if (void 0 !== a)
                for (var r, h, d = document.getElementsByTagName("script"), u = 0; u < d.length; u++) {
                    var l = d[u];
                    if (l.getAttribute("src") == s || l.getAttribute("data-webpack") == t + a) {
                        r = l;
                        break
                    }
                }
            r || (h = !0, (r = document.createElement("script")).charset = "utf-8", r.timeout = 120, i.nc && r.setAttribute("nonce", i.nc), r.setAttribute("data-webpack", t + a), r.src = s), e[s] = [o];
            var c = function(t, i) {
                    r.onerror = r.onload = null, clearTimeout(g);
                    var o = e[s];
                    if (delete e[s], r.parentNode && r.parentNode.removeChild(r), o && o.forEach(function(e) {
                            return e(i)
                        }), t) return t(i)
                },
                g = setTimeout(c.bind(null, void 0, {
                    type: "timeout",
                    target: r
                }), 12e4);
            r.onerror = c.bind(null, r.onerror), r.onload = c.bind(null, r.onload), h && document.head.appendChild(r)
        }
    })(), i.r = e => {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
            value: "Module"
        }), Object.defineProperty(e, "__esModule", {
            value: !0
        })
    }, (() => {
        var e = [];
        i.O = (t, s, o, a) => {
            if (s) {
                a = a || 0;
                for (var n = e.length; n > 0 && e[n - 1][2] > a; n--) e[n] = e[n - 1];
                e[n] = [s, o, a];
                return
            }
            for (var r = 1 / 0, n = 0; n < e.length; n++) {
                for (var [s, o, a] = e[n], h = !0, d = 0; d < s.length; d++)(!1 & a || r >= a) && Object.keys(i.O).every(e => i.O[e](s[d])) ? s.splice(d--, 1) : (h = !1, a < r && (r = a));
                if (h) {
                    e.splice(n--, 1);
                    var u = o();
                    void 0 !== u && (t = u)
                }
            }
            return t
        }
    })(), i.rv = () => "1.3.9", (() => {
        i.g.importScripts && (e = i.g.location + "");
        var e, t = i.g.document;
        if (!e && t && (t.currentScript && "SCRIPT" === t.currentScript.tagName.toUpperCase() && (e = t.currentScript.src), !e)) {
            var s = t.getElementsByTagName("script");
            if (s.length)
                for (var o = s.length - 1; o > -1 && (!e || !/^http(s?):/.test(e));) e = s[o--].src
        }
        if (!e) throw Error("Automatic publicPath is not supported in this browser");
        i.p = (e = e.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/")) + "../"
    })(), (() => {
        var e = {
            980: 0
        };
        i.f.j = function(t, s) {
            var o = i.o(e, t) ? e[t] : void 0;
            if (0 !== o)
                if (o) s.push(o[2]);
                else {
                    var a = new Promise((i, s) => o = e[t] = [i, s]);
                    s.push(o[2] = a);
                    var n = i.p + i.u(t),
                        r = Error();
                    i.l(n, function(s) {
                        if (i.o(e, t) && (0 !== (o = e[t]) && (e[t] = void 0), o)) {
                            var a = s && ("load" === s.type ? "missing" : s.type),
                                n = s && s.target && s.target.src;
                            r.message = "Loading chunk " + t + " failed.\n(" + a + ": " + n + ")", r.name = "ChunkLoadError", r.type = a, r.request = n, o[1](r)
                        }
                    }, "chunk-" + t, t)
                }
        }, i.O.j = t => 0 === e[t];
        var t = (t, s) => {
                var o, a, [n, r, h] = s,
                    d = 0;
                if (n.some(t => 0 !== e[t])) {
                    for (o in r) i.o(r, o) && (i.m[o] = r[o]);
                    if (h) var u = h(i)
                }
                for (t && t(s); d < n.length; d++) a = n[d], i.o(e, a) && e[a] && e[a][0](), e[a] = 0;
                return i.O(u)
            },
            s = self.webpackChunkrsbuild_vanilla_ts = self.webpackChunkrsbuild_vanilla_ts || [];
        s.forEach(t.bind(null, 0)), s.push = t.bind(null, s.push.bind(s))
    })(), i.ruid = "bundler=rspack@1.3.9";
    var s = i.O(void 0, ["971"], function() {
        return i(610)
    });
    s = i.O(s)
})();
