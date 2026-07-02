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
            } (0, s._)(g, "START", "ccstart"), (0, s._)(g, "READY_COMPLETE", "ccreadycomplete"), (0, s._)(g, "SCALE_UP", !0);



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

                class M extends p {
                    async initAudioSystem() {
                        console.log("오디오 시스템 초기화 시작");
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
                            }), this.masterGainNode = this.audioContext.createGain(), this.masterGainNode.gain.value = 1, this.masterGainNode.connect(this.audioContext.destination), this.setupBackgroundAudio(), await this.loadEssentialAudioBuffers(), this.setupPreviewBuffers(), this.audioContextCreationTime = Date.now(), console.log("오디오 시스템 초기화 완료", {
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
                        console.log("MediaStream 백그라운드 오디오 지원 설정");
                        try {
                            this.mediaStreamDestination = this.audioContext.createMediaStreamDestination(), this.masterGainNode.connect(this.mediaStreamDestination), this.streamAudioElement && this.streamAudioElement.remove(), this.streamAudioElement = document.createElement("audio"), this.streamAudioElement.setAttribute("playsinline", ""), this.streamAudioElement.muted = !0, this.streamAudioElement.loop = !0, this.streamAudioElement.style.display = "none", this.streamAudioElement.preload = "auto", this.streamAudioElement.srcObject = this.mediaStreamDestination.stream, document.body.appendChild(this.streamAudioElement), this.streamAudioElement.play().then(() => {
                                console.log("Stream audio 요소 재생 시작")
                            }).catch(() => {
                                console.log("⚠️ Stream audio 자동 재생 실패 - 사용자 상호작용 대기")
                            }), console.log("MediaStream 백그라운드 오디오 설정 완료")
                        } catch (e) {
                            console.warn("MediaStream 설정 실패 (기본 방식으로 폴백):", e), this.mediaStreamDestination = null, this.streamAudioElement = null
                        }
                    }
                    cleanupMediaStreamResources() {
                        console.log("\uD83E\uDDF9 MediaStream 리소스 정리");
                        try {
                            this.streamAudioElement && (this.streamAudioElement.pause(), this.streamAudioElement.srcObject = null, this.streamAudioElement.remove(), this.streamAudioElement = null, console.log("\uD83D\uDDD1️ Stream Audio 요소 제거 완료")), this.mediaStreamDestination && (this.mediaStreamDestination.stream.getTracks().forEach(e => {
                                e.stop()
                            }), this.mediaStreamDestination = null, console.log("\uD83D\uDDD1️ MediaStreamDestination 정리 완료"))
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
                                    console.log("메모리 사용량 초과 - 버퍼 정리 시작");
                                    let e = Array.from(this.audioBuffers.keys()),
                                        t = new Set;
                                    for (let e = 0; e < E[0].length; e++) t.add(`0-${e}`);
                                    this.totalNoteData.forEach(e => {
                                        t.add(`${e.itemIndex}-${e.areaIndex}`)
                                    });
                                    let i = 0;
                                    e.forEach(e => {
                                        !t.has(e) && (this.audioBuffers.delete(e), i++)
                                    }), this.recalculateAudioBufferMemory(), console.log("메모리 정리 완료", {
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
                        return this._isIOSSafari = t && i, console.log("\uD83D\uDD0D 브라우저 감지 결과 (쫀시됨)", {
                            userAgent: e.substring(0, 100),
                            isIOS: t,
                            isSafari: i,
                            isIOSSafari: this._isIOSSafari
                        }), this._isIOSSafari
                    }
                    isIOS() {
                        if (null !== this._isIOS) return this._isIOS;
                        let e = navigator.userAgent;
                        return this._isIOS = /iPad|iPhone|iPod/.test(e) || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 1, console.log("\uD83D\uDD0D iOS 감지 결과 (캐싱됨)", {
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
                        console.log(`\u{1F504} AudioContext \u{D65C}\u{C131}\u{D654} \u{C2DC}\u{B3C4}: ${t}`, {
                            currentState: this.audioContext.state,
                            activated: this.audioContextActivated,
                            withTimeout: i,
                            performTest: s,
                            forceRecreate: o
                        });
                        try {
                            if (o) return await this.recreateAudioContext(), !0;
                            if ("running" === this.audioContext.state && this.audioContextActivated) return console.log("ℹ️ AudioContext는 이미 활성화됨"), !0;
                            if (("suspended" === this.audioContext.state || "interrupted" === this.audioContext.state) && (i ? await this.resumeWithTimeout(t) || console.log(`\u{23F0} ${t}\u{C5D0}\u{C11C} resume \u{D0C0}\u{C784}\u{C544}\u{C6C3}`) : await this.resumeAudioContextInternal()), s) {
                                if (await this.performTestPlayback(t) && "running" === this.audioContext.state) return this.audioContextActivated = !0, this.removeActivationListeners(), !0
                            } else if ("running" === this.audioContext.state) return this.audioContextActivated = !0, !0;
                            return !1
                        } catch (e) {
                            console.log(`\u{274C} AudioContext \u{D65C}\u{C131}\u{D654} \u{C2E4}\u{D328}: ${t}`, {
                                error: e instanceof Error ? e.message : String(e)
                            });
                            try {
                                return await this.recreateAudioContext(), console.log("AudioContext 완전 재생성으로 복구 성공"), !0
                            } catch (e) {
                                return console.log("❌ AudioContext 완전 재생성도 실패", {
                                    error: e instanceof Error ? e.message : String(e)
                                }), !1
                            }
                        }
                    }
                    async resumeAudioContextInternal() {
                        if (this.isIOS()) try {
                            let e = this.audioContext._context || this.audioContext;
                            await e.resume(), console.log("iOS AudioContext resume 성공")
                        } catch (e) {
                            console.log("⚠️ 내부 AudioContext resume 실패, 일반 resume 시도"), await this.audioContext.resume()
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
                                i || (i = !0, clearTimeout(s), console.log(`AudioContext resume \u{C131}\u{ACF5}: ${e}`), t(!0))
                            }).catch(o => {
                                i || (i = !0, clearTimeout(s), console.warn(`AudioContext resume \u{C2E4}\u{D328}: ${e}`, {
                                    error: o.message
                                }), t(!1))
                            })
                        })
                    }
                    async recreateAudioContext() {
                        console.log("\uD83D\uDD04 AudioContext 완전 재생성 시작 (다중 탭 최적화)");
                        try {
                            await this.initAudioSystem(), console.log("✅ AudioContext 완전 재생성 완료 (최적화됨)", {
                                state: this.audioContext.state,
                                currentTime: this.audioContext.currentTime,
                                sampleRate: this.audioContext.sampleRate,
                                bufferCount: this.audioBuffers.size,
                                memoryUsage: this.audioBufferMemoryUsage,
                                creationTime: this.audioContextCreationTime
                            })
                        } catch (e) {
                            throw console.log("❌ AudioContext 재생성 실패", {
                                error: e instanceof Error ? e.message : String(e)
                            }), e
                        }
                    }
                    async loadEssentialAudioBuffers() {
                        console.log("⚡ 필수 AudioBuffer만 로드 시작");
                        let e = [];
                        for (let t = 0; t < E[0].length; t++) {
                            let i = E[0][t],
                                s = `0-${t}`;
                            this.audioBuffers.has(s) || e.push(this.loadAudioBuffer(i, s))
                        }
                        if (!this.audioBuffers.has("8-0"))
                            if (E.length > 8 && E[8] && E[8].length > 0) {
                                let t = E[8][0];
                                e.push(this.loadAudioBuffer(t, "8-0")), console.log("\uD83D\uDCE6 16분쉼표 버퍼 로드 예약", {
                                    key: "8-0",
                                    url: t,
                                    syllableUrlsLength: E.length
                                })
                            } else console.log("❌ 16분쉼표 URL을 찾을 수 없음", {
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
                        }), e.length > 0 ? (await Promise.all(e), console.log("\uD83C\uDFB6 필수 오디오 버퍼 로드 완료", {
                            loadedBuffers: e.length,
                            totalBuffers: this.audioBuffers.size,
                            has16thRest: this.audioBuffers.has("8-0")
                        })) : console.log("ℹ️ 모든 필수 버퍼가 이미 로드되어 있음"), this.setupPreviewBuffers()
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
                            this.audioBuffers.set(t, o), this.audioBufferMemoryUsage += a, console.log("\uD83D\uDCE6 AudioBuffer 로드 완료", {
                                key: t,
                                url: e.substring(e.lastIndexOf("/") + 1),
                                channels: o.numberOfChannels,
                                length: o.length,
                                duration: o.duration.toFixed(2) + "s",
                                memorySize: (a / 1024 / 1024).toFixed(2) + "MB",
                                totalMemoryUsage: (this.audioBufferMemoryUsage / 1024 / 1024).toFixed(2) + "MB"
                            })
                        } catch (i) {
                            console.log("❌ 오디오 로드 실패", {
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
                        console.log("\uD83D\uDCE6 미리보기 버퍼 설정 완료", {
                            previewBuffersCount: this.previewBuffers.length
                        })
                    }
                    setupAudioContextActivation() {
                        let e = e => async t => {
                            var i;
                            if (!this.audioContextActivated) {
                                console.log(`\u{1F5B1}\u{FE0F} ${e} \u{C774}\u{BCA4}\u{D2B8} \u{AC10}\u{C9C0} - AudioContext \u{AC15}\u{C81C} \u{D65C}\u{C131}\u{D654} \u{C2DC}\u{B3C4}`, {
                                    eventType: e,
                                    target: null == (i = t.target) ? void 0 : i.tagName,
                                    audioContextState: this.audioContext.state
                                });
                                try {
                                    "suspended" === this.audioContext.state && (await this.audioContext.resume(), console.log("AudioContext resume 성공", {
                                        eventType: e,
                                        newState: this.audioContext.state,
                                        currentTime: this.audioContext.currentTime
                                    })), console.log("\uD83E\uDDEA 테스트 재생 시도 전 상태", {
                                        eventType: e,
                                        audioContextState: this.audioContext.state,
                                        currentTime: this.audioContext.currentTime
                                    });
                                    let t = this.audioContext.createBuffer(1, 1, this.audioContext.sampleRate),
                                        i = this.audioContext.createBufferSource();
                                    i.buffer = t, i.connect(this.audioContext.destination), i.start(), setTimeout(() => {
                                        "running" === this.audioContext.state ? (this.audioContextActivated = !0, console.log("\uD83C\uDF89 AudioContext 완전 활성화 완료", {
                                            eventType: e,
                                            finalState: this.audioContext.state,
                                            currentTime: this.audioContext.currentTime
                                        }), this.removeActivationListeners()) : console.log("❌ AudioContext 여전히 비활성 상태", {
                                            eventType: e,
                                            state: this.audioContext.state,
                                            reason: "브라우저가 이 이벤트를 유효한 사용자 상호작용으로 인식하지 않음"
                                        })
                                    }, 100)
                                } catch (t) {
                                    console.log("❌ AudioContext 활성화 실패", {
                                        eventType: e,
                                        error: t instanceof Error ? t.message : String(t),
                                        audioContextState: this.audioContext.state
                                    })
                                }
                            }
                        };
                        this.clickHandler = e("click"), this.pointerdownHandler = e("pointerdown"), this.touchstartHandler = e("touchstart"), document.addEventListener("click", this.clickHandler), document.addEventListener("pointerdown", this.pointerdownHandler), document.addEventListener("touchstart", this.touchstartHandler), console.log("\uD83D\uDC46 AudioContext 활성화를 위한 이벤트 리스너 등록 완료", {
                            registeredEvents: ["click", "pointerdown", "touchstart"]
                        })
                    }
                    removeActivationListeners() {
                        this.clickHandler && document.removeEventListener("click", this.clickHandler), this.pointerdownHandler && document.removeEventListener("pointerdown", this.pointerdownHandler), this.touchstartHandler && document.removeEventListener("touchstart", this.touchstartHandler), console.log("\uD83D\uDDD1️ 활성화 이벤트 리스너 모두 제거 완료")
                    }
                    async performTestPlayback(e) {
                        try {
                            let t = this.audioContext.createBuffer(1, 1, this.audioContext.sampleRate),
                                i = this.audioContext.createBufferSource();
                            return i.buffer = t, i.connect(this.audioContext.destination), i.start(), new Promise(t => {
                                setTimeout(() => {
                                    console.log(`\u{1F50D} ${e}\u{C5D0}\u{C11C} \u{CD5C}\u{C885} \u{C0C1}\u{D0DC} \u{D655}\u{C778}`, {
                                        state: this.audioContext.state,
                                        currentTime: this.audioContext.currentTime
                                    }), "running" === this.audioContext.state ? (console.log(`\u{1F389} ${e}\u{C5D0}\u{C11C} AudioContext \u{C644}\u{C804} \u{D65C}\u{C131}\u{D654} \u{C131}\u{ACF5}!`), t(!0)) : (console.log(`\u{274C} ${e}\u{C5D0}\u{C11C} AudioContext \u{D65C}\u{C131}\u{D654} \u{C2E4}\u{D328}`, {
                                        state: this.audioContext.state,
                                        suggestion: "마우스 클릭이 필요할 수 있습니다"
                                    }), t(!1))
                                }, 100)
                            })
                        } catch (t) {
                            return console.log(`\u{274C} ${e}\u{C5D0}\u{C11C} \u{D14C}\u{C2A4}\u{D2B8} \u{C7AC}\u{C0DD} \u{C911} \u{C5D0}\u{B7EC}`, {
                                error: t instanceof Error ? t.message : String(t)
                            }), !1
                        }
                    }
                    /* debugLog(e, t) {
                        if (this.isDebugMode) try {
                            let i = t && this.isDebugMode ? `${e} | ${JSON.stringify(t,null,2)}` : e;
                            this.debugWindow.debugLog(i)
                        } catch (t) {
                            this.debugWindow.debugLog(`${e} [DEBUG_ERROR: ${t}]`)
                        }
                    } */
                    handleError(e, t) {
                        let i = t instanceof Error ? t.message : String(t);
                        return this.isDebugMode && console.log(`\u{274C} ${e} \u{C5D0}\u{B7EC}`, {
                            error: i
                        }), i
                    }
                    initElement() {
                        this.mainEl = document.querySelector(".main"), this.items = Array.from(document.querySelectorAll(".item"));
                        let e = Array.from(document.querySelectorAll(".sect"));
                        for (let e of (this.btnDelete = document.querySelector(".btn-delete"), this.btnDeleteAll = document.querySelector(".btn-delete-all"), /* this.btnSave = document.querySelector(".btn-save"), */ this.btnPlay = document.querySelector(".btn-play"), this.btnStop = document.querySelector(".btn-stop"), this.popupAlert = document.querySelector(".popup-alert"), this.btnPopupAlert = document.querySelector(".btn-popup-alert"), this.popupInfo = document.querySelector(".popup-info"), this.inputs = Array.from(document.querySelectorAll(".input")), this.inputs)) e.autocomplete = "off", e.spellcheck = !1, e.ariaLabel = e.ariaLabel || "입력 칸", new m(e);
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
                            }), /* this.btnSave.addEventListener("pointerover", e => {
                                "pen" !== e.pointerType && this.btnSave.classList.add("over")
                            }), this.btnSave.addEventListener("pointerout", e => {
                                "pen" !== e.pointerType && this.btnSave.classList.remove("over")
                            }),  */this.btnPlay.addEventListener("pointerover", e => {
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
                                if (this.isPlaying) return void console.log("⚠️ 재생 중에는 삭제 모드를 사용할 수 없습니다");
                                if (this.btnDelete.classList.toggle("on"), this.btnDelete.classList.contains("on"))
                                    for (let e of this.containers) e.deleteMode = !0;
                                else
                                    for (let e of this.containers) e.deleteMode = !1
                            }), this.btnDeleteAll.addEventListener("click", () => {
                                if (this.isPlaying) return void console.log("⚠️ 재생 중에는 모든 음표를 삭제할 수 없습니다");
                                for (let e of this.containers) e.deleteMode = !1, e.clear();
                                this.btnDelete.classList.remove("on"), this.stopMusic(), this.removedAllNotes()
                            }), /* this.btnSave.addEventListener("click", () => {
                                this.saveImg()
                            }),  */this.btnPopupAlert.addEventListener("click", () => {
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
                                    console.log("\uD83D\uDCE8 PLAY_SYLLABLE 메시지 수신", {
                                        areaIndex: t.areaIndex
                                    }), this.playSyllable(t.areaIndex)
                            }
                        }), this.setupMultiTabAudioManagement()
                    }
                    setupMultiTabAudioManagement() {
                        console.log("\uD83D\uDD04 다중 탭 오디오 관리 시스템 설정"), document.addEventListener("visibilitychange", async () => {
                            var e;
                            let t = this.isTabActive;
                            this.isTabActive = !document.hidden, console.log("\uD83D\uDC41️ 탭 가시성 변경 감지", {
                                visibilityState: document.visibilityState,
                                hidden: document.hidden,
                                wasActive: t,
                                isActive: this.isTabActive,
                                audioContextState: null == (e = this.audioContext) ? void 0 : e.state,
                                audioContextActivated: this.audioContextActivated,
                                tabTransition: t !== this.isTabActive ? this.isTabActive ? "background→foreground" : "foreground→background" : "no change"
                            }), this.isTabActive && !t ? (this.wasInBackground = !0, console.log("\uD83C\uDF05 백그라운드에서 복귀 감지", {
                                wasInBackground: this.wasInBackground,
                                isIOS: this.isIOS()
                            }), await this.handleTabActivation()) : !this.isTabActive && t && this.handleTabDeactivation()
                        }), window.addEventListener("focus", async () => {
                            this.isTabActive && (console.log("\uD83C\uDFAF 윈도우 포커스 획득"), await this.handleTabActivation())
                        }), window.addEventListener("blur", () => {
                            console.log("\uD83D\uDE34 윈도우 포커스 상실"), this.handleTabDeactivation()
                        }), window.addEventListener("beforeunload", () => {
                            console.log("\uD83D\uDC4B 페이지 언로드 - 오디오 리소스 정리"), this.cleanupAudioResourcesOnUnload()
                        })
                    }
                    async handleTabActivation() {
                        console.log("\uD83C\uDF05 탭 활성화 - 오디오 시스템 복구 시작");
                        try {
                            if (this.isIOS() && this.wasInBackground) {
                                console.log("\uD83D\uDCF1 iOS 백그라운드 복귀 - 사용자 상호작용 팝업 표시"), this.showReactivationPopup();
                                return
                            }
                            if (this.isIOS()) console.log("iOS AudioContext 재생성"), await this.recreateAudioContext(), this.audioContextActivated = !0, console.log("✅ iOS 탭 활성화 복구 완료");
                            else try {
                                if (await this.activateAudioContext({
                                        source: "tab-activation"
                                    }), !await this.verifyAudioPlaybackCapability()) throw console.log("⚠️ AudioContext 복구 후에도 재생 불가 - 완전 재생성 시도"), Error("AudioContext resume으로 복구되지 않음");
                                console.log("✅ 일반 브라우저 탭 활성화 복구 완료")
                            } catch (e) {
                                console.log("❌ 기본 복구 실패, 완전 재생성 시도", {
                                    error: e instanceof Error ? e.message : String(e)
                                }), await this.recreateAudioContext(), this.audioContextActivated = !0, console.log("✅ 완전 재생성으로 탭 활성화 복구 완료")
                            }
                        } catch (e) {
                            console.log("❌ 탭 활성화 복구 완전 실패", {
                                error: e instanceof Error ? e.message : String(e)
                            }), this.setupUserInteractionRecovery()
                        }
                    }
                    handleTabDeactivation() {
                        console.log("\uD83C\uDF19 탭 비활성화 - 리소스 보존 모드");
                        try {
                            this.isPlaying && (console.log("⏸️ 백그라운드 진입으로 인한 음악 재생 일시정지"), this.pauseMusic()), this.stopPreviewSound(), this.audioBufferMemoryUsage > .8 * this.maxMemoryUsage && setTimeout(async () => {
                                await this.manageMemory()
                            }, 1e3), console.log("✅ 탭 비활성화 처리 완료")
                        } catch (e) {
                            console.log("❌ 탭 비활성화 처리 중 에러", {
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
                            console.log("✅ 페이지 언로드 시 오디오 리소스 정리 완료")
                        } catch (e) {
                            console.warn("페이지 언로드 중 오디오 정리 에러:", e)
                        }
                    }
                    setupUserInteractionRecovery() {
                        var e;
                        if (console.log("\uD83E\uDD1D 사용자 상호작용 기반 복구 메커니즘 설정"), this.audioContextActivated) return void console.log("ℹ️ AudioContext가 이미 활성화되어 복구 설정 생략");
                        let t = async e => {
                            var t, i;
                            console.log("\uD83D\uDC46 사용자 상호작용 감지 - 자동 복구 시도", {
                                eventType: e.type,
                                target: null == (t = e.target) ? void 0 : t.tagName,
                                audioContextState: null == (i = this.audioContext) ? void 0 : i.state,
                                timestamp: Date.now()
                            });
                            try {
                                this.audioContext && "closed" !== this.audioContext.state ? ("suspended" === this.audioContext.state || "interrupted" === this.audioContext.state) && (console.log("\uD83D\uDD04 AudioContext 복구 시도"), await this.activateAudioContext({
                                    source: "user-interaction-recovery"
                                })) : (console.log("\uD83D\uDD04 AudioContext가 없거나 닫혀있음 - 완전 재생성"), await this.recreateAudioContext()), "running" === this.audioContext.state ? (this.audioContextActivated = !0, console.log("✅ 사용자 상호작용 기반 자동 복구 성공", {
                                    finalState: this.audioContext.state,
                                    currentTime: this.audioContext.currentTime
                                }), this.removeUserInteractionRecovery()) : console.log("⚠️ 복구 후에도 AudioContext 상태가 비정상", {
                                    state: this.audioContext.state
                                })
                            } catch (e) {
                                console.log("❌ 사용자 상호작용 기반 자동 복구 실패", {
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
                        }), this.userInteractionRecoveryHandler = t, console.log("\uD83D\uDD27 사용자 상호작용 복구 리스너 등록 완료", {
                            eventTypes: i,
                            audioContextState: null == (e = this.audioContext) ? void 0 : e.state
                        })
                    }
                    removeUserInteractionRecovery() {
                        this.userInteractionRecoveryHandler && (["click", "touchstart", "keydown", "pointerdown"].forEach(e => {
                            document.removeEventListener(e, this.userInteractionRecoveryHandler, {
                                capture: !0
                            })
                        }), this.userInteractionRecoveryHandler = null, console.log("\uD83D\uDDD1️ 사용자 상호작용 복구 리스너 제거 완료"))
                    }
                    async verifyAudioPlaybackCapability() {
                        if (console.log("\uD83E\uDDEA 실제 오디오 재생 가능성 검증 시작"), !this.audioContext || "running" !== this.audioContext.state) {
                            var e;
                            return console.log("❌ AudioContext가 running 상태가 아님", {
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
                                    t || (t = !0, clearTimeout(i), console.log("✅ 오디오 재생 가능성 검증 성공", {
                                        contextState: this.audioContext.state,
                                        currentTime: this.audioContext.currentTime
                                    }), e(!0))
                                }, o.start(this.audioContext.currentTime)
                            } catch (s) {
                                t || (t = !0, clearTimeout(i), console.log("❌ 오디오 재생 검증 중 에러", {
                                    error: s instanceof Error ? s.message : String(s)
                                }), e(!1))
                            }
                        }) : (console.log("❌ masterGainNode가 없음"), !1)
                    }
                    async ensureAudioSystemReady() {
                        console.log("\uD83D\uDD0D 오디오 시스템 준비도 종합 검증 시작");
                        try {
                            if (!this.audioContext) return console.log("❌ AudioContext가 존재하지 않음"), !1;
                            if ("closed" === this.audioContext.state) {
                                console.log("❌ AudioContext가 닫혀있음 - 재생성 필요");
                                try {
                                    await this.recreateAudioContext(), this.audioContextActivated = !0
                                } catch (e) {
                                    return console.log("❌ AudioContext 재생성 실패", {
                                        error: e instanceof Error ? e.message : String(e)
                                    }), !1
                                }
                            } else if ("suspended" === this.audioContext.state || "interrupted" === this.audioContext.state) {
                                console.log("⚠️ AudioContext 복구 필요", {
                                    currentState: this.audioContext.state
                                });
                                try {
                                    await this.activateAudioContext({
                                        source: "play-music"
                                    })
                                } catch (e) {
                                    console.log("❌ AudioContext 복구 실패, 재생성 시도", {
                                        error: e instanceof Error ? e.message : String(e)
                                    });
                                    try {
                                        await this.recreateAudioContext(), this.audioContextActivated = !0
                                    } catch (e) {
                                        return console.log("❌ AudioContext 재생성도 실패", {
                                            error: e instanceof Error ? e.message : String(e)
                                        }), !1
                                    }
                                }
                            }
                            if (!this.masterGainNode) return console.log("❌ MasterGainNode가 존재하지 않음"), !1;
                            let e = this.totalNoteData.length,
                                t = this.audioBuffers.size;
                            if (e > 0 && 0 === t) {
                                console.log("❌ 필요한 AudioBuffer가 로드되지 않음", {
                                    requiredBuffers: e,
                                    loadedBuffers: t
                                });
                                try {
                                    await this.loadEssentialAudioBuffers(), console.log("✅ 필수 AudioBuffer 로드 완료")
                                } catch (e) {
                                    return console.log("❌ 필수 AudioBuffer 로드 실패", {
                                        error: e instanceof Error ? e.message : String(e)
                                    }), !1
                                }
                            }
                            if (this.isIOS())
                                if (this.mediaStreamDestination) {
                                    if (!(this.streamAudioElement && !this.streamAudioElement.paused) && this.streamAudioElement) try {
                                        await this.streamAudioElement.play(), console.log("✅ StreamAudioElement 재시작 성공")
                                    } catch (e) {
                                        console.log("⚠️ StreamAudioElement 재시작 실패 - 사용자 상호작용 필요", {
                                            error: e instanceof Error ? e.message : String(e)
                                        })
                                    }
                                } else console.log("⚠️ iOS에서 MediaStreamDestination 없음 - 백그라운드 재생 제한될 수 있음");
                            if (!await this.verifyAudioPlaybackCapability()) return console.log("❌ 실제 오디오 재생 불가능"), !1;
                            return console.log("✅ 오디오 시스템 준비도 검증 완료", {
                                audioContextState: this.audioContext.state,
                                audioContextActivated: this.audioContextActivated,
                                masterGainNodeExists: !!this.masterGainNode,
                                loadedBuffers: this.audioBuffers.size,
                                requiredBuffers: this.totalNoteData.length,
                                hasMediaStreamDestination: !!this.mediaStreamDestination,
                                isIOS: this.isIOS()
                            }), !0
                        } catch (e) {
                            return console.log("❌ 오디오 시스템 준비도 검증 중 에러", {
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
                        this.groupNoteData[i] && (this.groupNoteData[i].splice(t, 1), this.totalNoteData = this.groupNoteData.flat()), this.groupNotes[i] && (this.groupNotes[i].splice(t, 1), this.totalNotes = this.groupNotes.flat()), this.isPlaying ? (this.stopMusic(), console.log("\uD83D\uDD04 재생 중 음표 삭제로 인한 재생 정지")) : this.pausedTime > 0 && (this.pausedTime = 0, this.resetPlaybackUI(), console.log("\uD83D\uDD04 일시정지 상태에서 음표 삭제로 인한 초기화")), this.updateControl(), this.updateGlobalPlayingState()
                    }
                    playSyllable(e) {
                        var t, i;
                        if (console.log("\uD83C\uDFB5 playSyllable 호출됨", {
                                areaIndex: e,
                                currentAreaIndex: this.currentAreaIndex,
                                audioContextState: this.audioContext.state,
                                audioContextActivated: this.audioContextActivated,
                                previewBuffersLength: this.previewBuffers.length,
                                noteItemIndex: null == (t = this.note) ? void 0 : t.dataset.itemIndex
                            }), this.currentAreaIndex === e) return void console.log("⏭️ 같은 areaIndex이므로 재생하지 않음");
                        if (this.note && Number.parseInt(this.note.dataset.itemIndex ?? "-1") > 7) return void console.log("\uD83D\uDD07 쉼표이므로 재생하지 않음");
                        let s = this.previewBuffers[e];
                        if (console.log("\uD83D\uDD0D buffer 찾기", {
                                areaIndex: e,
                                bufferExists: !!s
                            }), s) {
                            if (console.log("✅ buffer 찾음, AudioContext 상태 확인", {
                                    audioContextState: this.audioContext.state,
                                    audioContextActivated: this.audioContextActivated
                                }), !this.audioContextActivated) return void console.log("⚠️ AudioContext가 아직 활성화되지 않음");
                            switch (this.audioContext.state) {
                                case "suspended":
                                    console.log("⏸️ AudioContext suspended, resume 시도");
                                    let e = setTimeout(() => {
                                        console.warn("AudioContext resume 타임아웃")
                                    }, 5e3);
                                    this.audioContext.resume().then(() => {
                                        clearTimeout(e), console.log("AudioContext resume 성공", {
                                            newState: this.audioContext.state,
                                            currentTime: this.audioContext.currentTime
                                        }), this.playPreviewSound(s)
                                    }).catch(t => {
                                        clearTimeout(e), console.log("❌ AudioContext resume 실패", {
                                            error: t.message,
                                            errorType: t.constructor.name,
                                            audioContextState: this.audioContext.state
                                        })
                                    }), setTimeout(() => {
                                        console.log("\uD83D\uDD0D resume 1초 후 상태 체크", {
                                            state: this.audioContext.state,
                                            currentTime: this.audioContext.currentTime
                                        })
                                    }, 1e3);
                                    break;
                                case "running":
                                    console.log("▶️ AudioContext running, playPreviewSound 바로 호출"), this.playPreviewSound(s);
                                    break;
                                case "closed":
                                    console.log("❌ AudioContext closed - 재생 불가");
                                    break;
                                case "interrupted":
                                    console.log("⚠️ AudioContext interrupted - resume 시도"), this.audioContext.resume().then(() => {
                                        console.log("✅ AudioContext interrupt 해제, playPreviewSound 호출"), this.playPreviewSound(s)
                                    }).catch(e => {
                                        console.log("❌ AudioContext interrupt 해제 실패", {
                                            error: e.message
                                        })
                                    });
                                    break;
                                default:
                                    console.log("❓ AudioContext 알 수 없는 상태", {
                                        state: this.audioContext.state,
                                        allStates: ["suspended", "running", "closed", "interrupted"],
                                        willTryPlayAnyway: !0
                                    }), this.playPreviewSound(s)
                            }
                        } else console.log("❌ buffer를 찾을 수 없음", {
                            areaIndex: e,
                            previewBuffersLength: this.previewBuffers.length,
                            syllableUrlsLength: null == (i = E[0]) ? void 0 : i.length
                        });
                        this.currentAreaIndex = e
                    }
                    playPreviewSound(e) {
                        console.log("playPreviewSound 호출", {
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
                            console.log("❌ playPreviewSound 에러 발생", {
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
                                await this.loadAudioBuffer(e, r), console.log(`\u{2705} \u{C74C}\u{D45C} \u{CD94}\u{AC00} \u{C2DC} \u{BC84}\u{D37C} \u{B85C}\u{B4DC} \u{C131}\u{ACF5}: ${r}`)
                            } catch (e) {
                                console.log(`\u{274C} \u{C74C}\u{D45C} \u{CD94}\u{AC00} \u{C2DC} \u{BC84}\u{D37C} \u{B85C}\u{B4DC} \u{C2E4}\u{D328}: ${r}`, {
                                    error: e instanceof Error ? e.message : String(e)
                                })
                            }
                        }
                        this.isPlaying ? (this.stopMusic(), console.log("\uD83D\uDD04 재생 중 음표 추가로 인한 재생 정지")) : this.pausedTime > 0 && (this.pausedTime = 0, this.resetPlaybackUI(), console.log("\uD83D\uDD04 일시정지 상태에서 음표 추가로 인한 초기화")), this.updateControl(), this.updateGlobalPlayingState()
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
                                await this.loadAudioBuffer(e, a), console.log(`\u{2705} \u{C74C}\u{D45C} \u{C774}\u{B3D9} \u{C2DC} \u{BC84}\u{D37C} \u{B85C}\u{B4DC} \u{C131}\u{ACF5}: ${a}`)
                            } catch (e) {
                                console.log(`\u{274C} \u{C74C}\u{D45C} \u{C774}\u{B3D9} \u{C2DC} \u{BC84}\u{D37C} \u{B85C}\u{B4DC} \u{C2E4}\u{D328}: ${a}`, {
                                    error: e instanceof Error ? e.message : String(e)
                                })
                            }
                        }
                        this.isPlaying ? (this.stopMusic(), console.log("\uD83D\uDD04 재생 중 음표 이동으로 인한 재생 정지")) : this.pausedTime > 0 && (this.pausedTime = 0, this.resetPlaybackUI(), console.log("\uD83D\uDD04 일시정지 상태에서 음표 이동으로 인한 초기화")), this.updateControl(), this.updateGlobalPlayingState()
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
                        console.log("\uD83C\uDFBC 패딩 데이터 생성 시작", {
                            totalContainers: this.containers.length,
                            targetBeatsPerMeasure: 4
                        });
                        for (let s = 0; s < this.containers.length; s++) {
                            let o = this.groupNoteData[s] || [];
                            for (let i of (0 === o.length && console.log(`\u{1F4E6} \u{CEE8}\u{D14C}\u{C774}\u{B108} ${s}: \u{BE48} \u{B9C8}\u{B514} - \u{D328}\u{B529}\u{C73C}\u{B85C} \u{CC44}\u{C6C0}`), o)) e.push({
                                noteData: i,
                                originalIndex: t
                            }), t++;
                            let a = this.calculateBeatsInContainer(s);
                            if (a < 4) {
                                let t = 4 - a,
                                    n = Math.round(t / .25);
                                console.log(`\u{1F3B5} \u{CEE8}\u{D14C}\u{C774}\u{B108} ${s} \u{D328}\u{B529} \u{CD94}\u{AC00}`, {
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
                            } else 4 === a ? console.log(`\u{2705} \u{CEE8}\u{D14C}\u{C774}\u{B108} ${s}: \u{C815}\u{D655}\u{D788} 4\u{BC15}\u{C790}`, {
                                noteCount: o.length,
                                currentBeats: a
                            }) : a > 4 && console.log(`\u{26A0}\u{FE0F} \u{CEE8}\u{D14C}\u{C774}\u{B108} ${s}: 4\u{BC15}\u{C790} \u{CD08}\u{ACFC}`, {
                                noteCount: o.length,
                                currentBeats: a,
                                overflowBeats: a - 4
                            })
                        }
                        return console.log("\uD83D\uDCCA 패딩 데이터 생성 완료", {
                            originalNotes: t,
                            totalPadding: i,
                            totalData: e.length
                        }), e
                    }
                    async playMusic() {
                        this.isProcessingPlayback = !0;
                        try {
                            var e;
                            if (!this.audioBuffers.has("8-0") && (console.log("⚠️ 16분쉼표 버퍼 미로드 - 즉시 로드 시도"), E.length > 8 && E[8] && E[8].length > 0)) try {
                                await this.loadAudioBuffer(E[8][0], "8-0"), console.log("✅ 16분쉼표 버퍼 로드 성공")
                            } catch (e) {
                                console.log("❌ 16분쉼표 버퍼 로드 실패", {
                                    error: e
                                })
                            }
                            if (console.log("playMusic 시작", {
                                    audioContextState: null == (e = this.audioContext) ? void 0 : e.state,
                                    totalNotes: this.totalNoteData.length,
                                    loadedBuffers: this.audioBuffers.size,
                                    sixteenthRestBufferLoaded: this.audioBuffers.has("8-0")
                                }), !await this.ensureAudioSystemReady()) {
                                console.warn("오디오 시스템 준비 실패"), this.setupUserInteractionRecovery();
                                return
                            }
                            if (this.isPlaying) return void console.log("⚠️ 이미 재생 중이므로 무시");
                            if (this.pausedTime > 0) {
                                console.log("▶️ pause 상태에서 resume 재생"), this.resumeMusic();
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
                        console.log("오디오 스케줄링 시작", {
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
                                }), -1 !== a.originalIndex && a.originalIndex < this.totalNotes.length ? this.scheduleHighlight(a.originalIndex, s) : -1 === a.originalIndex && (this.scheduleHighlightReset(s), console.log("\uD83C\uDFB5 16분쉼표 패딩 재생", {
                                    startTime: s,
                                    buffer: r ? "loaded" : "missing"
                                })), i += r.duration
                            } else s++, console.warn(`\u{BC84}\u{D37C}\u{AC00} \u{B85C}\u{B4DC}\u{B418}\u{C9C0} \u{C54A}\u{C74C}: ${n}`, {
                                itemIndex: a.noteData.itemIndex,
                                areaIndex: a.noteData.areaIndex,
                                originalIndex: a.originalIndex
                            }), -1 !== a.originalIndex ? console.log(`\u{26A0}\u{FE0F} \u{C74C}\u{D45C} \u{BC84}\u{D37C} \u{B204}\u{B77D}: ${n}`, {
                                noteIndex: a.originalIndex,
                                totalNotes: this.totalNotes.length
                            }) : console.log(`\u{26A0}\u{FE0F} 16\u{BD84}\u{C27C}\u{D45C} \u{D328}\u{B529} \u{BC84}\u{D37C} \u{B204}\u{B77D}`, {
                                key: n,
                                expectedKey: "8-0"
                            }), i += .125
                        }
                        this.startTime = t, console.log("오디오 스케줄링 완료", {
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
                        if (this.isPlaying) return void console.log("⚠️ 재생 중에는 음표를 추가할 수 없습니다");
                        console.log("\uD83C\uDFAF 드래그 시작", {
                            audioContextState: this.audioContext.state,
                            audioContextActivated: this.audioContextActivated,
                            currentTime: this.audioContext.currentTime
                        }), this.audioContextActivated && "suspended" !== this.audioContext.state && "interrupted" !== this.audioContext.state || this.activateAudioContext({
                            source: "drag",
                            withTimeout: !0
                        }).catch(e => {
                            console.log("AudioContext 활성화 실패 (드래그는 계속)", {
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
                    /* saveImg() {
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
                    } */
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
                        console.log("\uD83D\uDCE2 iOS 백그라운드 복귀 - 오디오 재활성화 팝업 표시"), this.popupInfo.classList.remove("hidden")
                    }
                    async handleReactivationClick() {
                        console.log("\uD83C\uDFAF 오디오 재활성화 팝업 클릭 - 복구 시작");
                        try {
                            if (this.popupInfo.classList.add("hidden"), console.log("\uD83D\uDD04 iOS AudioContext 완전 재생성"), await this.recreateAudioContext(), await this.activateAudioContext({
                                    source: "reactivation-popup",
                                    forceRecreate: !1,
                                    performTest: !0
                                }) && console.log("✅ AudioContext 활성화 성공"), this.streamAudioElement) try {
                                await this.streamAudioElement.play(), console.log("\uD83C\uDFB5 Stream audio element 재시작 성공")
                            } catch (e) {
                                console.log("⚠️ Stream audio element 재시작 실패", {
                                    error: e instanceof Error ? e.message : String(e)
                                })
                            }
                            this.wasInBackground = !1, this.audioContextActivated = !0, console.log("✅ 팝업 클릭으로 오디오 재활성화 완료")
                        } catch (e) {
                            console.log("❌ 팝업 클릭 재활성화 실패", {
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
                        }), (0, s._)(this, "dragOffsetX", 0), (0, s._)(this, "dragOffsetY", 0), (0, s._)(this, "downHandler", void 0), (0, s._)(this, "moveHandler", void 0), (0, s._)(this, "upHandler", void 0), /* this.debugWindow = new B(this.isDebugMode), */ this.initElement(), this.initEventListener(), this.isDebugMode && this.debugWindow.createDebugWindow(), this.setupAudioContextActivation(), this.initAudioSystem().catch(e => {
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
                            }), this.root = document.querySelector("#wrap"), Array.from(document.querySelectorAll("img")))) e.draggable = !1;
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
