/* ──────────────────────────────────────────────────────
/*
/*
//* 2026-07-02 08:20:15 - JGY : 디버그 창
/*
/*
/* ────────────────────────────────────────────────────── */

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
                        let e = new (window.AudioContext || window.webkitAudioContext);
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



/* ──────────────────────────────────────────────────────
/*
/*
//* 2026-07-02 08:20:15 - JGY : 입력처리
/*
/*
/* ────────────────────────────────────────────────────── */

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
            this.input.style.height = `${e + i / 2}px`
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
