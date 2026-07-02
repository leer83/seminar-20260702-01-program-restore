(function () {


    //
    /* var t = {};
    function i(s) {
        var o = t[s];
        if (void 0 !== o) return o.exports;
        var a = t[s] = {
            id: s,
            loaded: !1,
            exports: {}
        };
        return e[s].call(a.exports, a, a.exports, i), a.loaded = !0, a.exports;
    }

    var u = i(450);
 */
    /* ──────────────────────────────────────────────────────
    * UTIL 함수 모음
    /* ────────────────────────────────────────────────────── */
    function r(e, t) {
        let i = new CustomEvent("MESSAGE", {
            detail: t
        });
        e.dispatchEvent(i)
    }

    // e 요소의 t속성값을 읽어냄
    function h(e, t) {
        return getComputedStyle(e).getPropertyValue(t)
    }

    function d() {
        let e = new n.M().getDevice();
        return ("mobile" === e.type || "tablet" === e.type) && ("iPhone" === e.model || "iPad" === e.model)
    }

    window.bound = {
        x: 0,
        y: 0,
        scale: 1
    };
    window.globalVolume = 1;
    window.getZoomRate = () => window.bound.scale;













    /* ──────────────────────────────────────────────────────
    /*
    /*
    //* 2025-10-01 13:23:07 - JGY : 디버그용 테스터창
    /*
    /*
    /* ────────────────────────────────────────────────────── */
    class B {
        createDebugWindow() {
            console.warn('Class B');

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
        `, e.textContent = "🐛 Debug Window";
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
            i.textContent = "🗑️ Clear", i.style.cssText = `
            background: #444;
            border: none;
            color: white;
            padding: 8px;
            cursor: pointer;
            border-top: 1px solid #555;
        `, i.onclick = () => this.clearLogs(), this.debugWindow.appendChild(e), this.debugWindow.appendChild(this.logContainer), this.debugWindow.appendChild(i), document.body.appendChild(this.debugWindow), window.debugLog = this.debugLog.bind(this), this.debugLog("🔧 Debug window initialized")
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
                this.isShowingGuide = false;
                let e = document.querySelector(".audio-activation-guide");
                e && e.remove()
            }
        }
        isDebugEnabled() {
            return this.isEnabled
        }
        showAudioActivationGuide() {
            if (this.isShowingGuide) return this.debugLog("⚠️ 오디오 활성화 안내창이 이미 표시 중이므로 무시"), Promise.resolve(false);
            let e = document.querySelector(".audio-activation-guide");
            e && (this.debugLog("🗑️ 기존 오디오 활성화 안내창 제거"), e.remove()), this.isShowingGuide = true;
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
            <div style="font-size: 48px; margin-bottom: 20px;">🎵</div>
            <h2 style="margin: 0 0 15px 0; font-size: 24px;">
오디오 활성화 필요
</h2>
            <p style="margin: 0 0 25px 0; line-height: 1.5; opacity: 0.9;">
                브라우저 보안 정책으로 인해 사용자 상호작용이 필요합니다.<br>
                아래 버튼을 클릭하여 오디오를 활성화해주세요.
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
            ">🔊 오디오 활성화</button>
            <button id="skipAudioBtn" style="
                background: transparent;
                border: 1px solid rgba(255,255,255,0.5);
                color: rgba(255,255,255,0.8);
                padding: 12px 20px;
                border-radius: 25px;
                cursor: pointer;
                font-size: 14px;
                transition: all 0.3s ease;
            ">건너뛰기</button>
        `, document.body.appendChild(t);
            let i = t.querySelector("#activateAudioBtn"),
                s = t.querySelector("#skipAudioBtn");
            return i.onmouseover = () => {
                i.style.background = "rgba(255,255,255,0.3)", i.style.transform = "scale(1.05)"
            }, i.onmouseout = () => {
                i.style.background = "rgba(255,255,255,0.2)", i.style.transform = "scale(1)"
            }, new Promise(e => {
                i.onclick = async () => {
                    this.debugLog("🔘 수동 오디오 활성화 버튼 클릭됨");
                    try {
                        if (window.AudioContext || window.webkitAudioContext) {
                            // AudioContext 생성
                            let e = new (window.AudioContext || window.webkitAudioContext);
                            /*
                            var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                            */

                            await e.resume(), e.close(), this.debugLog("✅ 수동 오디오 활성화 성공!")
                        }
                    } catch (e) {
                        this.debugLog(`❌ 수동 오디오 활성화 실패: ${e}`)
                    }
                    document.body.removeChild(t), this.isShowingGuide = false, e(true)
                }, s.onclick = () => {
                    this.debugLog("⏭️ 오디오 활성화 건너뛰기"), document.body.removeChild(t), this.isShowingGuide = false, e(false)
                }, setTimeout(() => {
                    this.isShowingGuide && t.parentNode && (this.debugLog("⏰ 오디오 활성화 안내창 30초 타임아웃 - 자동 닫기"), document.body.removeChild(t), this.isShowingGuide = false, e(false))
                }, 30000)
            })
        }
        constructor(e = false) {

            //* HACK: 2025-10-01 14:55:52 - JGY: 코드 변경 ....
            /* (0, s._)(this, "debugWindow", null), (0, s._)(this, "logContainer", null), (0, s._)(this, "isEnabled", !1), (0, s._)(this, "isShowingGuide", !1), this.isEnabled = e */

            // 초기화
            this.debugWindow = null;
            this.logContainer = null;
            this.isEnabled = false;
            this.isShowingGuide = false;




            // 할당
            this.isEnabled = e;
        }
    }











    /* ──────────────────────────────────────────────────────
    /*
    /*
    //* 2025-10-01 11:17:15 - JGY : 입력처리( + 입력줄 제한)
    /*
    /*
    /* ────────────────────────────────────────────────────── */
    class m {
        //* HACK: 2025-11-07 17:34:57 - JGY : 정리
        /* restrictInput() {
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
                        if (i = i.concat(a), this.input.value = i, this.checkLimit(e, t)) break;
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
                return this.input.value = e.concat(t), true
            }
            return false
        } */

        /*
        💡 요약 설명
        메서드	역할
        restrictInput()	input 태그의 폭을 넘는 글자 입력을 막음
        restrictTextarea()	textarea에서 높이를 넘는 줄바꿈/붙여넣기 입력을 제한함
        checkLimit()	실제 요소의 scrollHeight를 비교해 넘친 경우 마지막 글자 삭제

        이 코드는 특히 한글 조합 입력 시 폭/높이 제한을 자연스럽게 유지하려는 목적으로 작성된 것 같습니다.
        */

        // 입력창에서 글자가 넘치지 않게 제한하는 클래스 메서드들
        restrictInput() {
            // 가상의 div 요소를 만들어 input의 스타일과 동일하게 설정
            let copy = document.createElement("div");
            copy.classList.add("copy-input");

            // 루트 요소 찾기
            let root = document.querySelector(".root");
            if (!root) throw Error("Root element not found");

            // 루트에 가상 div 추가
            root.appendChild(copy);

            // input과 동일한 스타일 복사
            copy.style.fontFamily = h(this.input, "font-family");
            copy.style.fontSize = h(this.input, "font-size");
            copy.style.lineHeight = h(this.input, "line-height");
            copy.style.textAlign = h(this.input, "text-align");
            copy.style.padding = h(this.input, "padding");
            copy.style.letterSpacing = h(this.input, "letter-spacing");
            copy.style.textIndent = h(this.input, "text-indent");

            // 입력 이벤트 감지
            this.input.addEventListener("input", () => {
                copy.innerText = this.input.value;

                // copy div의 너비와 실제 input의 너비 비교
                let copyWidth = copy.clientWidth;
                let inputWidth = this.input.offsetWidth;
                let cursorPos = this.input.selectionStart;

                // 내용이 input보다 커지면 직전 글자 삭제
                if (inputWidth < copyWidth && cursorPos) {
                    let before = this.input.value.slice(0, cursorPos - 1);
                    let after = this.input.value.slice(cursorPos);
                    this.input.value = before.concat(after);
                    copy.innerText = this.input.value;
                }
            });
        }

        restrictTextarea() {
            // line-height와 font-size 값 계산
            let lineHeight = parseFloat(h(this.input, "line-height").replace("px", ""));
            let fontSize = parseFloat(h(this.input, "font-size").replace("px", ""));
            console.log("font size :: ", fontSize, ", line height :: ", lineHeight);

            // 줄 간격(line-height - font-size)이 양수라면 높이 보정
            let diff = lineHeight - fontSize;
            if (diff > 0) {
                let currentHeight = this.input.getBoundingClientRect().height / window.bound.scale;
                this.input.style.height = `${currentHeight + diff / 2}px`;
            }

            // 입력 전(beforeinput) 이벤트 감시 (줄바꿈/공백 입력 감지)
            this.input.addEventListener("beforeinput", e => {
                if (e.inputType === "insertLineBreak") {
                    this.filter = e.inputType;
                } else if (e.data === " ") {
                    this.filter = e.data;
                }
            });

            // 입력 이벤트 (textarea 내용 제한)
            this.input.addEventListener("input", e => {
                if (e.inputType === "insertFromPaste") {
                    // 붙여넣기 시 한 글자씩 확인하며 제한 검사
                    let temp = "";
                    let text = this.input.value;

                    for (let i = 0; i < text.length; ++i) {
                        this.input.value = "";
                        let char = text.charAt(i);
                        temp = temp.concat(char);
                        this.input.value = temp;
                        if (this.checkLimit(lineHeight, e)) break;
                    }
                } else {
                    // 일반 입력 시 제한 검사
                    this.checkLimit(lineHeight, e);
                }
            });
        }

        checkLimit(lineHeight, e) {
            // 현재 textarea의 높이와 실제 내용 높이 비교
            let inputHeight = this.input.offsetHeight;
            let scrollHeight = this.input.scrollHeight;
            let cursorPos = this.input.selectionStart;

            // 공백이 2개 이상 연속되면 하나로 축소
            this.input.value = this.input.value.replace(/ {2,}/g, " ");

            // 내용이 영역을 넘으면 마지막 글자 제거
            if (inputHeight < scrollHeight && cursorPos) {
                let before = this.input.value.slice(0, cursorPos - 1);
                let after = this.input.value.slice(cursorPos);
                this.input.value = before.concat(after);
                return true;
            }

            return false;
        }


        constructor(e) {
            //* HACK: 2025-10-01 14:50:08 - JGY : 정리
            /*
            (0, s._)(this, "input", void 0), (0, s._)(this, "filter", void 0), (0, s._)(this, "prevValue", void 0), this.input = e, this.filter = "", this.prevValue = "", this.input instanceof HTMLInputElement ? this.restrictInput() : (this.input, HTMLTextAreaElement), this.input.setAttribute("autocomplete", "off"), this.input.setAttribute("spellcheck", "false")
            */


            // 초기화
            this.input = undefined;
            this.filter = undefined;
            this.prevValue = undefined;

            // 할당
            this.input = e;
            this.filter = "";
            this.prevValue = "";

            // input 요소라면 입력 제한 함수 호출
            if (this.input instanceof HTMLInputElement) {
                this.restrictInput();

                // textarea 요소라면 별도로 처리할 코드
                // 예: this.restrictTextArea(); (필요하면 정의)
            } else if (this.input instanceof HTMLTextAreaElement) {

                // 그 외 다른 요소가 들어왔을 때 처리
                // 필요 없으면 비워둬도 됨
            } else {

            }
            this.input.setAttribute("autocomplete", "off");
            this.input.setAttribute("spellcheck", "false");
        }
    }









    /* ──────────────────────────────────────────────────────
    /*
    /*
    //* 2025-12-18 16:20:35 - JGY : AnimateContentController( 원본 클래스명 class g )
    /*
    /*
    /* ────────────────────────────────────────────────────── */
    /**
     * AnimateContentController
     * ==================================================
     * [역할]
     *  - Adobe Animate (HTML5 Canvas)로 export된 콘텐츠를
     *    웹 애플리케이션에서 제어하기 위한 컨트롤러
     *
     * [사용 라이브러리]
     *  - CreateJS (Stage, MovieClip, Ticker, Sound, LoadQueue)
     *  - AdobeAn (Animate export runtime)
     *
     * [설계 의도]
     *  - 디자이너(Animate)와 개발자(JS)의 역할 분리
     *  - Animate 콘텐츠를 하나의 "엔진 모듈"처럼 사용
     */
    class AnimateContentController {
        /* =========================
         * static constants
         * ========================= */
        static START = "ccstart";
        static READY_COMPLETE = "ccreadycomplete";
        static SCALE_UP = true;

        /* =========================
         * constructor
         * ========================= */
        constructor(args) {
            this.args = args;

            // DOM
            this.doc = document;
            this.container = null;
            this.canvas = null;

            // CreateJS / Animate
            this.exportRoot = null;
            this.stage = null;
            this.lib = null;

            // MovieClip 재생 관리
            this.frameCallMap = new Map();

            // 컨테이너 확보
            const container = this.doc.querySelector(this.args.node);
            if (!container) {
                throw Error(`Container not found: ${this.args.node}`);
            }

            this.container = container;
            this.container.style.width = `${this.args.canvasSize.w}px`;
            this.container.style.height = `${this.args.canvasSize.h}px`;

            // Canvas 생성
            this.canvas = this.doc.createElement("canvas");
            this.canvas.style.position = "absolute";
            this.canvas.width = this.args.canvasSize.w;
            this.canvas.height = this.args.canvasSize.h;
            this.container.appendChild(this.canvas);

            // Animate export 스크립트 로드
            this.loadAnimateScript(this.args.src).then(() => {
                console.log(`animate cc :: ${this.args.src}`);
                this.init();
            });

            // MovieClip 종료 이벤트 수신
            window.addEventListener("MESSAGE", e => {
                const { message, mc } = e.detail || {};
                if (message === "FRAME_CALL_END") {
                    this.frameCallMap.delete(mc);
                }
            });
        }

        /* =========================
         * 초기화
         * ========================= */
        init() {
            // 첫 번째 composition 사용 (Animate 기본 패턴)
            const compositionId = Object.keys(window.AdobeAn.compositions)[0];
            const composition = window.AdobeAn.compositions[compositionId];

            const loadQueue = new createjs.LoadQueue(false);
            loadQueue.installPlugin(createjs.Sound);

            loadQueue.addEventListener("fileload", e =>
                this.handleFileLoad(e, composition)
            );
            loadQueue.addEventListener("complete", e =>
                this.handleComplete(e, composition)
            );

            const lib = composition.getLibrary();
            createjs.MotionGuidePlugin.install();

            const manifest = lib.properties.manifest;

            /**
             * [설계 의도]
             *  - 모바일 / 데스크톱 환경에 따라
             *    사운드 로딩 전략 분리
             */
            if (this.isDesktop()) {
                manifest.forEach(item => {
                    if (this.args.manifestSrc) {
                        item.src = `${this.args.manifestSrc}/${item.src}`;
                    }
                });
                manifest.length > 0
                    ? loadQueue.loadManifest(manifest)
                    : this.setupComplete(lib);
            } else {
                const imageManifest = [];
                manifest.forEach(item => {
                    if (this.args.manifestSrc) {
                        item.src = `${this.args.manifestSrc}/${item.src}`;
                    }
                    if (item.src.indexOf(".mp3") === -1) {
                        imageManifest.push(item);
                    } else {
                        // 모바일: 사운드는 AudioSystem에 위임
                        audioSystem.add({
                            id: item.id,
                            src: item.src,
                            tag: this.args.stageContent
                        });
                    }
                });
                imageManifest.length > 0
                    ? loadQueue.loadManifest(imageManifest)
                    : this.setupComplete(lib);
            }
        }

        /* =========================
         * 로딩 처리
         * ========================= */
        handleFileLoad(event, composition) {
            const images = composition.getImages();
            if (event?.item?.type === "image") {
                images[event.item.id] = event.result;
            }
        }

        handleComplete(event, composition) {
            const lib = composition.getLibrary();
            const spriteSheets = composition.getSpriteSheet();
            const queue = event.target;
            const metadata = lib.ssMetadata;

            metadata.forEach(data => {
                spriteSheets[data.name] = new createjs.SpriteSheet({
                    images: [queue.getResult(data.name)],
                    frames: data.frames
                });
            });

            this.setupComplete(lib);
        }

        /* =========================
         * Stage 구성 완료
         * ========================= */
        setupComplete(lib) {
            this.lib = lib;

            // Animate 루트 생성
            this.exportRoot = new lib[this.args.stageContent]();
            this.exportRoot.name = `exportRoot_${this.args.stageContent}`;

            this.stage = new lib.Stage(this.canvas);
            createjs.Touch.enable(this.stage, true, false);
            this.stage.enableMouseOver();

            this.addGlobalFunctions();

            // 데스크톱 고해상도 대응 (2x 스케일)
            if (
                this.canvas &&
                AnimateContentController.SCALE_UP &&
                !this.isMobileDevice()
            ) {
                const { w, h } = this.args.canvasSize;
                this.canvas.style.width = `${w}px`;
                this.canvas.style.height = `${h}px`;
                this.canvas.width = w * 2;
                this.canvas.height = h * 2;
                this.stage.scaleX = 2;
                this.stage.scaleY = 2;
            }

            // Ticker 설정
            createjs.Ticker.framerate = lib.properties.fps;
            createjs.Ticker.timingMode = createjs.Ticker.TIMEOUT;
            createjs.Ticker.interval = 30;
            createjs.Ticker.addEventListener("tick", this.stage);

            this.stage.addChild(this.exportRoot);
            this.stage.tickEnabled = false;

            // 시스템 준비 완료 알림
            dispatchMessage(window, {
                message: AnimateContentController.READY_COMPLETE,
                self: this
            });

            if (this.args.autoplay) {
                this.start();
            }
        }

        /* =========================
         * 재생 제어
         * ========================= */
        start() {
            this.stage.tickEnabled = true;
            dispatchMessage(window, {
                message: AnimateContentController.START,
                self: this
            });
        }

        pause() {
            if (this.stage) this.stage.tickEnabled = false;
        }

        resume() {
            if (this.stage) this.stage.tickEnabled = true;
        }

        /* =========================
         * 사운드 브리지
         * ========================= */
        addGlobalFunctions() {
            window.playSound = this.playSound.bind(this);
        }

        playSound(id, loop, offset) {
            if (this.isDesktop()) {
                createjs.Sound.play(id, {
                    interrupt: createjs.Sound.INTERRUPT_EARLY,
                    loop,
                    offset
                });
            } else {
                audioSystem.play(id);
            }
        }

        /* =========================
         * MovieClip 제어
         * ========================= */
        play(mc, startFrame, endFrame, frameCallbacks) {
            const targetEnd =
                endFrame === "end" ? mc.totalFrames - 1 : endFrame;
            const callbackMap = new Map(frameCallbacks);

            let controller = this.frameCallMap.get(mc);
            if (controller) controller.dispose();

            controller = new FrameCallController(
                mc,
                startFrame,
                targetEnd,
                callbackMap
            );

            this.frameCallMap.set(mc, controller);
            controller.start();
        }

        playOnce(mc) {
            return new Promise(resolve => {
                this.play(mc, 0, "end", [["end", resolve]]);
            });
        }

        /* =========================
         * 유틸 / 탐색
         * ========================= */
        get(name, parent = null) {
            return parent
                ? parent.getChildByName(name)
                : this.exportRoot.getChildByName(name);
        }

        find(name, parent = null) {
            const root = parent || this.exportRoot;
            const found = root.getChildByName(name);
            if (found) return found;

            for (const child of root.children) {
                if (child instanceof createjs.MovieClip) {
                    const result = this.find(name, child);
                    if (result) return result;
                }
            }
        }

        /* =========================
         * 환경 판별
         * ========================= */
        isDesktop() {
            // 기존 d() 함수 대응
            return !this.isMobileDevice();
        }

        isMobileDevice() {
            const device = new DeviceDetector().getDevice();
            return device.type === "mobile" || device.type === "tablet";
        }

        /* =========================
         * Script Loader
         * ========================= */
        loadAnimateScript(src) {
            return new Promise((resolve, reject) => {
                const script = document.createElement("script");
                script.src = src;
                script.async = false;
                document.body.appendChild(script);
                script.onload = resolve;
                script.onerror = () =>
                    reject(Error(`${src} 스크립트 로드 실패`));
            });
        }

        /* =========================
         * Getter
         * ========================= */
        getContainer() {
            if (!this.container) {
                throw Error("Container not initialized");
            }
            return this.container;
        }
    }















    /* ──────────────────────────────────────────────────────
    /*
    /*
    //* 2025-10-01 13:20:37 - JGY : 음표 드래그&드롭 + 삭제
    /*
    /*
    /* ────────────────────────────────────────────────────── */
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
            if (!i || "function" != typeof i.getBoundingClientRect) return console.error("유효한 엘리먼트가 아닙니다."), false;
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
                null == (a = (n = window).debugLog) || a.call(n, "📤 PLAY_SYLLABLE 메시지 전송", {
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
                if (function (e, t) {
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
                        c = true;
                    o < h && n < h && (c = false), o > u && n > u && (c = false);
                    let g = true;
                    return a < d && r < d && (g = false), a > l && r > l && (g = false), c && g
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
                console.log(`item index : ${l}, area index : ${this.areas.length - 1 - d}`);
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
                console.log(`item index : ${e}, area index : ${this.areas.length - 1 - l}`);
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
            console.warn('Class L');


            //* HACK: 2025-10-01 14:50:08 - JGY : 정리
            // (0, s._)(this, "root", void 0), (0, s._)(this, "box", void 0), (0, s._)(this, "note", void 0), (0, s._)(this, "closestArea", void 0), (0, s._)(this, "currentArea", void 0), (0, s._)(this, "areas", void 0), (0, s._)(this, "attachedNotes", void 0), (0, s._)(this, "downY", void 0), (0, s._)(this, "WIDTH_BASIC", 16), (0, s._)(this, "WIDTH_BASIC_REST", 16.5), (0, s._)(this, "wrapWidth", [this.WIDTH_BASIC, 2 * this.WIDTH_BASIC, 3 * this.WIDTH_BASIC, 4 * this.WIDTH_BASIC, 6 * this.WIDTH_BASIC, 8 * this.WIDTH_BASIC, 12 * this.WIDTH_BASIC, 16 * this.WIDTH_BASIC, this.WIDTH_BASIC_REST, 2 * this.WIDTH_BASIC_REST, 3 * this.WIDTH_BASIC_REST, 4 * this.WIDTH_BASIC_REST, 6 * this.WIDTH_BASIC_REST, 8 * this.WIDTH_BASIC_REST, 12 * this.WIDTH_BASIC_REST, 268]), (0, s._)(this, "MAXIMUM_BEAT", 4), (0, s._)(this, "attachedBeat", 0), (0, s._)(this, "isDeleteMode", false), (0, s._)(this, "downHandler", void 0), (0, s._)(this, "moveHandler", void 0), (0, s._)(this, "upHandler", void 0), this.root = e, this.initElement(), this.initEventListener()


            // 초기화
            this.root = undefined;
            this.box = undefined;
            this.note = undefined;
            this.closestArea = undefined;
            this.currentArea = undefined;
            this.areas = undefined;
            this.attachedNotes = undefined;
            this.downY = undefined;
            this.WIDTH_BASIC = 16;
            this.WIDTH_BASIC_REST = 16.5;
            this.wrapWidth = [
                this.WIDTH_BASIC,
                2 * this.WIDTH_BASIC,
                3 * this.WIDTH_BASIC,
                4 * this.WIDTH_BASIC,
                6 * this.WIDTH_BASIC,
                8 * this.WIDTH_BASIC,
                12 * this.WIDTH_BASIC,
                16 * this.WIDTH_BASIC,
                this.WIDTH_BASIC_REST,
                2 * this.WIDTH_BASIC_REST,
                3 * this.WIDTH_BASIC_REST,
                4 * this.WIDTH_BASIC_REST,
                6 * this.WIDTH_BASIC_REST,
                8 * this.WIDTH_BASIC_REST,
                12 * this.WIDTH_BASIC_REST,
                268
            ];
            this.MAXIMUM_BEAT = 4;
            this.attachedBeat = 0;
            this.isDeleteMode = false;
            this.downHandler = undefined;
            this.moveHandler = undefined;
            this.upHandler = undefined;


            // 할당
            this.root = e;

            // 실행
            this.initElement();
            this.initEventListener();

        }
    }















    /* ──────────────────────────────────────────────────────
    /*
    /*
    //* 2025-10-01 11:14:16 - JGY : 오디오 시스템 루트클래스(root class)
    /*
    /*
    /* ────────────────────────────────────────────────────── */
    class p {
        init() {
            this.setupCC(), this.setupEvent()
        }
        reset() { }
        activate() {
            this.isActive = true
        }
        deactivate() {
            this.isActive = false
        }
        hnMessage(e) {




            //* HACK: 2025-10-01 11:01:03 - JGY: g클래스 접근 삭제
            // this.isActive && e.detail.message === g.READY_COMPLETE && this.initCC()
            this.isActive && e.detail.message === 'ccreadycomplete' && this.initCC()




        }
        setupEvent() {
            this.messageHandler = this.hnMessage.bind(this), window.addEventListener("MESSAGE", this.messageHandler)
        }
        setupCC() {
            this.props.cc && (this.cc = new g(this.props.cc))

            console.log(this.cc);
        }
        initCC() {
            this.cc && this.cc.start()
        }
        playButtonAudio() {
            a.play("button")
        }
        constructor(e) {
            console.warn('Class p');

            //* HACK: 2025-10-01 14:39:52 - JGY : 정리
            /* (0, s._)(this, "props", void 0), (0, s._)(this, "root", void 0), (0, s._)(this, "cc", void 0), (0, s._)(this, "isActive", !0), (0, s._)(this, "messageHandler", void 0);
            let {
                root: t
            } = e;
            this.props = e, this.root = document.querySelector(t) */

            this.props = undefined;
            this.root = undefined;
            this.cc = undefined;
            this.isActive = true;
            this.messageHandler = undefined;


            let t = e.root;
            this.props = e;
            this.root = document.querySelector(t);

        }
    }
    /* ──────────────────────────────────────────────────────
    /*
    /*
    //* 2025-10-01 13:26:33 - JGY : 오디오 시스템
    /*
    /*
    /* ────────────────────────────────────────────────────── */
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
                }),

                /*
                iOS는:

                첫 터치 없으면 AudioContext 안 켜짐

                suspend/interrupt 이벤트 대응 필요

                Safari 전용 메모리 문제
                */

                    this.isIOS() && this.activateAudioContext({
                    source: "init-ios",
                    performTest: false
                }).catch(() => { })
            } catch (e) {
                throw console.error("오디오 시스템 초기화 실패:", e), e
            }
        }
        setupBackgroundAudio() {
            this.debugLog("MediaStream 백그라운드 오디오 지원 설정");
            try {
                this.mediaStreamDestination = this.audioContext.createMediaStreamDestination(), this.masterGainNode.connect(this.mediaStreamDestination), this.streamAudioElement && this.streamAudioElement.remove(), this.streamAudioElement = document.createElement("audio"), this.streamAudioElement.setAttribute("playsinline", ""), this.streamAudioElement.muted = true, this.streamAudioElement.loop = true, this.streamAudioElement.style.display = "none", this.streamAudioElement.preload = "auto", this.streamAudioElement.srcObject = this.mediaStreamDestination.stream, document.body.appendChild(this.streamAudioElement), this.streamAudioElement.play().then(() => {
                    this.debugLog("Stream audio 요소 재생 시작")
                }).catch(() => {
                    this.debugLog("⚠️ Stream audio 자동 재생 실패 - 사용자 상호작용 대기")
                }), this.debugLog("MediaStream 백그라운드 오디오 설정 완료")
            } catch (e) {
                console.warn("MediaStream 설정 실패 (기본 방식으로 폴백):", e), this.mediaStreamDestination = null, this.streamAudioElement = null
            }
        }
        cleanupMediaStreamResources() {
            this.debugLog("🧹 MediaStream 리소스 정리");
            try {
                this.streamAudioElement && (this.streamAudioElement.pause(), this.streamAudioElement.srcObject = null, this.streamAudioElement.remove(), this.streamAudioElement = null, this.debugLog("🗑️ Stream Audio 요소 제거 완료")), this.mediaStreamDestination && (this.mediaStreamDestination.stream.getTracks().forEach(e => {
                    e.stop()
                }), this.mediaStreamDestination = null, this.debugLog("🗑️ MediaStreamDestination 정리 완료"))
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
            return this._isIOSSafari = t && i, this.debugLog("🔍 브라우저 감지 결과 (쫀시됨)", {
                userAgent: e.substring(0, 100),
                isIOS: t,
                isSafari: i,
                isIOSSafari: this._isIOSSafari
            }), this._isIOSSafari
        }
        isIOS() {
            if (null !== this._isIOS) return this._isIOS;
            let e = navigator.userAgent;
            return this._isIOS = /iPad|iPhone|iPod/.test(e) || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 1, this.debugLog("🔍 iOS 감지 결과 (캐싱됨)", {
                userAgent: e.substring(0, 100),
                isIOS: this._isIOS,
                platform: navigator.platform,
                maxTouchPoints: navigator.maxTouchPoints
            }), this._isIOS
        }
        async activateAudioContext(e) {
            let {
                source: t,
                withTimeout: i = false,
                performTest: s = true,
                forceRecreate: o = false
            } = e;
            this.debugLog(`🔄 AudioContext 활성화 시도: ${t}`, {
                currentState: this.audioContext.state,
                activated: this.audioContextActivated,
                withTimeout: i,
                performTest: s,
                forceRecreate: o
            });
            try {
                if (o) return await this.recreateAudioContext(), true;
                if ("running" === this.audioContext.state && this.audioContextActivated) return this.debugLog("ℹ️ AudioContext는 이미 활성화됨"), true;
                if (("suspended" === this.audioContext.state || "interrupted" === this.audioContext.state) && (i ? await this.resumeWithTimeout(t) || this.debugLog(`⏰ ${t}에서 resume 타임아웃`) : await this.resumeAudioContextInternal()), s) {
                    if (await this.performTestPlayback(t) && "running" === this.audioContext.state) return this.audioContextActivated = true, this.removeActivationListeners(), true
                } else if ("running" === this.audioContext.state) return this.audioContextActivated = true, true;
                return false
            } catch (e) {
                this.debugLog(`❌ AudioContext 활성화 실패: ${t}`, {
                    error: e instanceof Error ? e.message : String(e)
                });
                try {
                    return await this.recreateAudioContext(), this.debugLog("AudioContext 완전 재생성으로 복구 성공"), true
                } catch (e) {
                    return this.debugLog("❌ AudioContext 완전 재생성도 실패", {
                        error: e instanceof Error ? e.message : String(e)
                    }), false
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
            if ("running" !== this.audioContext.state) throw Error(`AudioContext 상태 복구 실패: ${this.audioContext.state}`)
        }
        async resumeWithTimeout(e) {
            return new Promise(t => {
                let i = false,
                    s = setTimeout(() => {
                        i || (i = true, t(false))
                    }, 2000);
                this.audioContext.resume().then(() => {
                    i || (i = true, clearTimeout(s), this.debugLog(`AudioContext resume 성공: ${e}`), t(true))
                }).catch(o => {
                    i || (i = true, clearTimeout(s), console.warn(`AudioContext resume 실패: ${e}`, {
                        error: o.message
                    }), t(false))
                })
            })
        }
        async recreateAudioContext() {
            this.debugLog("🔄 AudioContext 완전 재생성 시작 (다중 탭 최적화)");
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
                    e.push(this.loadAudioBuffer(t, "8-0")), this.debugLog("📦 16분쉼표 버퍼 로드 예약", {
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
            }), e.length > 0 ? (await Promise.all(e), this.debugLog("🎶 필수 오디오 버퍼 로드 완료", {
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
                this.audioBuffers.set(t, o), this.audioBufferMemoryUsage += a, this.debugLog("📦 AudioBuffer 로드 완료", {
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
            this.debugLog("📦 미리보기 버퍼 설정 완료", {
                previewBuffersCount: this.previewBuffers.length
            })
        }
        setupAudioContextActivation() {
            let e = e => async t => {
                var i;
                if (!this.audioContextActivated) {
                    this.debugLog(`🖱️ ${e} 이벤트 감지 - AudioContext 강제 활성화 시도`, {
                        eventType: e,
                        target: null == (i = t.target) ? void 0 : i.tagName,
                        audioContextState: this.audioContext.state
                    });
                    try {
                        "suspended" === this.audioContext.state && (await this.audioContext.resume(), this.debugLog("AudioContext resume 성공", {
                            eventType: e,
                            newState: this.audioContext.state,
                            currentTime: this.audioContext.currentTime
                        })), this.debugLog("🧪 테스트 재생 시도 전 상태", {
                            eventType: e,
                            audioContextState: this.audioContext.state,
                            currentTime: this.audioContext.currentTime
                        });
                        let t = this.audioContext.createBuffer(1, 1, this.audioContext.sampleRate),
                            i = this.audioContext.createBufferSource();
                        i.buffer = t, i.connect(this.audioContext.destination), i.start(), setTimeout(() => {
                            "running" === this.audioContext.state ? (this.audioContextActivated = true, this.debugLog("🎉 AudioContext 완전 활성화 완료", {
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
            this.clickHandler = e("click"), this.pointerdownHandler = e("pointerdown"), this.touchstartHandler = e("touchstart"), document.addEventListener("click", this.clickHandler), document.addEventListener("pointerdown", this.pointerdownHandler), document.addEventListener("touchstart", this.touchstartHandler), this.debugLog("👆 AudioContext 활성화를 위한 이벤트 리스너 등록 완료", {
                registeredEvents: ["click", "pointerdown", "touchstart"]
            })
        }
        removeActivationListeners() {
            this.clickHandler && document.removeEventListener("click", this.clickHandler), this.pointerdownHandler && document.removeEventListener("pointerdown", this.pointerdownHandler), this.touchstartHandler && document.removeEventListener("touchstart", this.touchstartHandler), this.debugLog("🗑️ 활성화 이벤트 리스너 모두 제거 완료")
        }
        async performTestPlayback(e) {
            try {
                let t = this.audioContext.createBuffer(1, 1, this.audioContext.sampleRate),
                    i = this.audioContext.createBufferSource();
                return i.buffer = t, i.connect(this.audioContext.destination), i.start(), new Promise(t => {
                    setTimeout(() => {
                        this.debugLog(`🔍 ${e}에서 최종 상태 확인`, {
                            state: this.audioContext.state,
                            currentTime: this.audioContext.currentTime
                        }), "running" === this.audioContext.state ? (this.debugLog(`🎉 ${e}에서 AudioContext 완전 활성화 성공!`), t(true)) : (this.debugLog(`❌ ${e}에서 AudioContext 활성화 실패`, {
                            state: this.audioContext.state,
                            suggestion: "마우스 클릭이 필요할 수 있습니다"
                        }), t(false))
                    }, 100)
                })
            } catch (t) {
                return this.debugLog(`❌ ${e}에서 테스트 재생 중 에러`, {
                    error: t instanceof Error ? t.message : String(t)
                }), false
            }
        }
        debugLog(e, t) {
            if (this.isDebugMode) try {
                let i = t && this.isDebugMode ? `${e} | ${JSON.stringify(t, null, 2)}` : e;
                this.debugWindow.debugLog(i)
            } catch (t) {
                this.debugWindow.debugLog(`${e} [DEBUG_ERROR: ${t}]`)
            }
        }
        handleError(e, t) {
            let i = t instanceof Error ? t.message : String(t);
            return this.isDebugMode && this.debugLog(`❌ ${e} 에러`, {
                error: i
            }), i
        }


        initElement() {
            //* HACK: 2025-11-07 17:08:21 - JGY : 정리
            /* this.mainEl = document.querySelector(".main"), this.items = Array.from(document.querySelectorAll(".item"));
            let e = Array.from(document.querySelectorAll(".sect"));
            for (let e of (this.btnDelete = document.querySelector(".btn-delete"), this.btnDeleteAll = document.querySelector(".btn-delete-all"), this.btnSave = document.querySelector(".btn-save"), this.btnPlay = document.querySelector(".btn-play"), this.btnStop = document.querySelector(".btn-stop"), this.popupAlert = document.querySelector(".popup-alert"), this.btnPopupAlert = document.querySelector(".btn-popup-alert"), this.popupInfo = document.querySelector(".popup-info"), this.inputs = Array.from(document.querySelectorAll(".input")), this.inputs)) e.autocomplete = "off", e.spellcheck = false, e.ariaLabel = e.ariaLabel || "입력 칸", new m(e);
            this.containers = e.map(e => new L(e)), this.groupNoteData = this.containers.map(() => []), this.groupNotes = this.containers.map(() => []) */
            this.mainEl = document.querySelector(".main");
            this.items = Array.from(document.querySelectorAll(".item"));

            let e = Array.from(document.querySelectorAll(".sect"));

            // 버튼 및 팝업 요소들
            this.btnDelete = document.querySelector(".btn-delete");
            this.btnDeleteAll = document.querySelector(".btn-delete-all");
            this.btnSave = document.querySelector(".btn-save");
            this.btnPlay = document.querySelector(".btn-play");
            this.btnStop = document.querySelector(".btn-stop");
            this.popupAlert = document.querySelector(".popup-alert");
            this.btnPopupAlert = document.querySelector(".btn-popup-alert");
            this.popupInfo = document.querySelector(".popup-info");
            this.inputs = Array.from(document.querySelectorAll(".input"));

            // 입력 요소 설정 및 인스턴스 생성
            for (let input of this.inputs) {
                input.autocomplete = "off";
                input.spellcheck = false;
                input.ariaLabel = input.ariaLabel || "입력 칸";
                new m(input);
            }

            // 섹션 컨테이너 및 관련 데이터 초기화
            this.containers = e.map(section => new L(section));
            this.groupNoteData = this.containers.map(() => []);
            this.groupNotes = this.containers.map(() => []);
        }

        //* HACK: 2025-11-07 17:08:21 - JGY : 정리
        /* initEventListener() {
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
                    for (let e of this.containers) e.deleteMode = true;
                else
                    for (let e of this.containers) e.deleteMode = false
            }), this.btnDeleteAll.addEventListener("click", () => {
                if (this.isPlaying) return void this.debugLog("⚠️ 재생 중에는 모든 음표를 삭제할 수 없습니다");
                for (let e of this.containers) e.deleteMode = false, e.clear();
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
                        this.debugLog("📨 PLAY_SYLLABLE 메시지 수신", {
                            areaIndex: t.areaIndex
                        }), this.playSyllable(t.areaIndex)
                }
            }), this.setupMultiTabAudioManagement()
        } */



        /*
        코드 역할
        🎵 items 이벤트	악보 상의 아이템 클릭/드래그/hover 관리
        🎛️ 버튼 이벤트	재생·정지·저장·삭제 등 UI 제어
        🧩 입력창 이벤트	포커스 시 placeholder 숨기기, blur 시 복원
        📩 MESSAGE 이벤트	노트 추가·이동·삭제·겹침 등 시스템 이벤트 처리
        🔉 setupMultiTabAudioManagement()	여러 브라우저 탭 간 오디오 충돌 방지
        */
        initEventListener() {
            // 기본 포인터 이벤트 핸들러 바인딩
            this.downHandler = this.hnDown.bind(this);
            this.moveHandler = this.hnMove.bind(this);
            this.upHandler = this.hnUp.bind(this);

            // 🎵 각 item 요소에 이벤트 등록
            for (let item of this.items) {
                item.addEventListener("pointerdown", this.downHandler);

                item.addEventListener("pointerover", e => {
                    if (e.pointerType !== "pen") item.classList.add("over");
                });

                item.addEventListener("pointerout", e => {
                    if (e.pointerType !== "pen") item.classList.remove("over");
                });
            }

            // 🎛️ 버튼 hover 이벤트 (펜 입력 제외)
            // 삭제 버튼
            this.btnDelete.addEventListener("pointerover", e => {
                if (e.pointerType === "pen") return;
                if (!this.btnDelete.classList.contains("on"))
                    this.btnDelete.classList.add("over");
            });
            this.btnDelete.addEventListener("pointerout", e => {
                if (e.pointerType === "pen") return;
                if (!this.btnDelete.classList.contains("on"))
                    this.btnDelete.classList.remove("over");
            });

            // 전체삭제, 저장, 재생, 정지 버튼 hover
            const hoverButtons = [this.btnDeleteAll, this.btnSave, this.btnPlay, this.btnStop];
            for (let btn of hoverButtons) {
                btn.addEventListener("pointerover", e => {
                    if (e.pointerType !== "pen") btn.classList.add("over");
                });
                btn.addEventListener("pointerout", e => {
                    if (e.pointerType !== "pen") btn.classList.remove("over");
                });
            }

            // ▶️ 재생 / 일시정지
            this.btnPlay.addEventListener("click", () => {
                if (this.isProcessingPlayback) return;
                this.isPlaying ? this.pauseMusic() : this.playMusic();
            });

            // ⏹️ 정지
            this.btnStop.addEventListener("click", () => {
                this.stopMusic();
            });

            // 🗑️ 삭제 모드
            this.btnDelete.addEventListener("click", () => {
                if (this.isPlaying) {
                    this.debugLog("⚠️ 재생 중에는 삭제 모드를 사용할 수 없습니다");
                    return;
                }

                // toggle 상태에 따라 deleteMode on/off
                const active = this.btnDelete.classList.toggle("on");
                for (let container of this.containers) {
                    container.deleteMode = active;
                }
            });

            // 🧹 전체 삭제
            this.btnDeleteAll.addEventListener("click", () => {
                if (this.isPlaying) {
                    this.debugLog("⚠️ 재생 중에는 모든 음표를 삭제할 수 없습니다");
                    return;
                }

                for (let container of this.containers) {
                    container.deleteMode = false;
                    container.clear();
                }

                this.btnDelete.classList.remove("on");
                this.stopMusic();
                this.removedAllNotes();
            });

            // 💾 저장 버튼
            this.btnSave.addEventListener("click", () => {
                this.saveImg();
            });

            // ⚠️ 알림 팝업 닫기 버튼
            this.btnPopupAlert.addEventListener("click", () => {
                this.hidePopupAlert();
            });

            // ℹ️ 정보 팝업 클릭 시
            this.popupInfo.addEventListener("click", async () => {
                if (this.isIOS() && this.wasInBackground)
                    await this.handleReactivationClick();
                else
                    this.popupInfo.classList.add("hidden");
            });

            // 🧩 input 요소 focus/blur 이벤트
            for (let input of this.inputs) {
                input.addEventListener("focus", () => {
                    input.parentElement.classList.add("hide-placeholder");
                });
                input.addEventListener("blur", () => {
                    this.updatePlaceholder(input);
                });
            }

            // 📩 커스텀 MESSAGE 이벤트 수신
            window.addEventListener("MESSAGE", async e => {
                let msg = e.detail;

                switch (msg.message) {
                    case "OVER_MAXIMUM_BEAT":
                        this.resetClosestArea();
                        this.cancelDrag();
                        this.showPopupAlert();
                        break;

                    case "OVERLAP_NOTE":
                    case "CANCEL_DRAG":
                        this.cancelDrag();
                        break;

                    case "ADDED_NOTE":
                        await this.addedNote(
                            msg.self,
                            msg.itemIndex,
                            msg.areaIndex,
                            msg.noteIndex,
                            msg.note
                        );
                        break;

                    case "MOVED_NOTE":
                        await this.movedNote(
                            msg.self,
                            msg.itemIndex,
                            msg.areaIndex,
                            msg.noteIndex
                        );
                        break;

                    case "REMOVED_NOTE":
                        this.removedNote(msg.self, msg.noteIndex);
                        break;

                    case "PLAY_SYLLABLE":
                        this.debugLog("📨 PLAY_SYLLABLE 메시지 수신", {
                            areaIndex: msg.areaIndex,
                        });
                        this.playSyllable(msg.areaIndex);
                        break;
                }
            });

            // 🔉 다중 탭 오디오 관리 초기화
            this.setupMultiTabAudioManagement();
        }


        setupMultiTabAudioManagement() {
            this.debugLog("🔄 다중 탭 오디오 관리 시스템 설정"), document.addEventListener("visibilitychange", async () => {
                var e;
                let t = this.isTabActive;
                this.isTabActive = !document.hidden, this.debugLog("👁️️ 탭 가시성 변경 감지", {
                    visibilityState: document.visibilityState,
                    hidden: document.hidden,
                    wasActive: t,
                    isActive: this.isTabActive,
                    audioContextState: null == (e = this.audioContext) ? void 0 : e.state,
                    audioContextActivated: this.audioContextActivated,
                    tabTransition: t !== this.isTabActive ? this.isTabActive ? "background→foreground" : "foreground→background" : "no change"
                }), this.isTabActive && !t ? (this.wasInBackground = true, this.debugLog("🌅 백그라운드에서 복귀 감지", {
                    wasInBackground: this.wasInBackground,
                    isIOS: this.isIOS()
                }), await this.handleTabActivation()) : !this.isTabActive && t && this.handleTabDeactivation()
            }), window.addEventListener("focus", async () => {
                this.isTabActive && (this.debugLog("🎯 윈도우 포커스 획득"), await this.handleTabActivation())
            }), window.addEventListener("blur", () => {
                this.debugLog("😴 윈도우 포커스 상실"), this.handleTabDeactivation()
            }), window.addEventListener("beforeunload", () => {
                this.debugLog("👋 페이지 언로드 - 오디오 리소스 정리"), this.cleanupAudioResourcesOnUnload()
            })
        }
        async handleTabActivation() {
            this.debugLog("🌅 탭 활성화 - 오디오 시스템 복구 시작");
            try {
                if (this.isIOS() && this.wasInBackground) {
                    this.debugLog("📱 iOS 백그라운드 복귀 - 사용자 상호작용 팝업 표시"), this.showReactivationPopup();
                    return
                }
                if (this.isIOS()) this.debugLog("iOS AudioContext 재생성"), await this.recreateAudioContext(), this.audioContextActivated = true, this.debugLog("✅ iOS 탭 활성화 복구 완료");
                else try {
                    if (await this.activateAudioContext({
                        source: "tab-activation"
                    }), !await this.verifyAudioPlaybackCapability()) throw this.debugLog("⚠️ AudioContext 복구 후에도 재생 불가 - 완전 재생성 시도"), Error("AudioContext resume으로 복구되지 않음");
                    this.debugLog("✅ 일반 브라우저 탭 활성화 복구 완료")
                } catch (e) {
                    this.debugLog("❌ 기본 복구 실패, 완전 재생성 시도", {
                        error: e instanceof Error ? e.message : String(e)
                    }), await this.recreateAudioContext(), this.audioContextActivated = true, this.debugLog("✅ 완전 재생성으로 탭 활성화 복구 완료")
                }
            } catch (e) {
                this.debugLog("❌ 탭 활성화 복구 완전 실패", {
                    error: e instanceof Error ? e.message : String(e)
                }), this.setupUserInteractionRecovery()
            }
        }
        handleTabDeactivation() {
            this.debugLog("🌙 탭 비활성화 - 리소스 보존 모드");
            try {
                this.isPlaying && (this.debugLog("⏸️ 백그라운드 진입으로 인한 음악 재생 일시정지"), this.pauseMusic()), this.stopPreviewSound(), this.audioBufferMemoryUsage > 0.8 * this.maxMemoryUsage && setTimeout(async () => {
                    await this.manageMemory()
                }, 1000), this.debugLog("✅ 탭 비활성화 처리 완료")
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
            if (this.debugLog("🤝 사용자 상호작용 기반 복구 메커니즘 설정"), this.audioContextActivated) return void this.debugLog("ℹ️ AudioContext가 이미 활성화되어 복구 설정 생략");
            let t = async e => {
                var t, i;
                this.debugLog("👆 사용자 상호작용 감지 - 자동 복구 시도", {
                    eventType: e.type,
                    target: null == (t = e.target) ? void 0 : t.tagName,
                    audioContextState: null == (i = this.audioContext) ? void 0 : i.state,
                    timestamp: Date.now()
                });
                try {
                    this.audioContext && "closed" !== this.audioContext.state ? ("suspended" === this.audioContext.state || "interrupted" === this.audioContext.state) && (this.debugLog("🔄 AudioContext 복구 시도"), await this.activateAudioContext({
                        source: "user-interaction-recovery"
                    })) : (this.debugLog("🔄 AudioContext가 없거나 닫혀있음 - 완전 재생성"), await this.recreateAudioContext()), "running" === this.audioContext.state ? (this.audioContextActivated = true, this.debugLog("✅ 사용자 상호작용 기반 자동 복구 성공", {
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
                    once: false,
                    capture: true,
                    passive: true
                })
            }), this.userInteractionRecoveryHandler = t, this.debugLog("🔧 사용자 상호작용 복구 리스너 등록 완료", {
                eventTypes: i,
                audioContextState: null == (e = this.audioContext) ? void 0 : e.state
            })
        }
        removeUserInteractionRecovery() {
            this.userInteractionRecoveryHandler && (["click", "touchstart", "keydown", "pointerdown"].forEach(e => {
                document.removeEventListener(e, this.userInteractionRecoveryHandler, {
                    capture: true
                })
            }), this.userInteractionRecoveryHandler = null, this.debugLog("🗑️ 사용자 상호작용 복구 리스너 제거 완료"))
        }
        async verifyAudioPlaybackCapability() {
            if (this.debugLog("🧪 실제 오디오 재생 가능성 검증 시작"), !this.audioContext || "running" !== this.audioContext.state) {
                var e;
                return this.debugLog("❌ AudioContext가 running 상태가 아님", {
                    exists: !!this.audioContext,
                    state: null == (e = this.audioContext) ? void 0 : e.state
                }), false
            }
            return this.masterGainNode ? new Promise(e => {
                let t = false,
                    i = setTimeout(() => {
                        t || (t = true, console.warn("오디오 재생 검증 타임아웃"), e(false))
                    }, 500);
                try {
                    let s = this.audioContext.createBuffer(1, .01 * this.audioContext.sampleRate, this.audioContext.sampleRate);
                    s.getChannelData(0).fill(0);
                    let o = this.audioContext.createBufferSource();
                    o.buffer = s;
                    let a = this.audioContext.createGain();
                    a.gain.setValueAtTime(.001, this.audioContext.currentTime), o.connect(a), a.connect(this.masterGainNode), o.onended = () => {
                        t || (t = true, clearTimeout(i), this.debugLog("✅ 오디오 재생 가능성 검증 성공", {
                            contextState: this.audioContext.state,
                            currentTime: this.audioContext.currentTime
                        }), e(true))
                    }, o.start(this.audioContext.currentTime)
                } catch (s) {
                    t || (t = true, clearTimeout(i), this.debugLog("❌ 오디오 재생 검증 중 에러", {
                        error: s instanceof Error ? s.message : String(s)
                    }), e(false))
                }
            }) : (this.debugLog("❌ masterGainNode가 없음"), false)
        }
        async ensureAudioSystemReady() {
            this.debugLog("🔍 오디오 시스템 준비도 종합 검증 시작");
            try {
                if (!this.audioContext) return this.debugLog("❌ AudioContext가 존재하지 않음"), false;
                if ("closed" === this.audioContext.state) {
                    this.debugLog("❌ AudioContext가 닫혀있음 - 재생성 필요");
                    try {
                        await this.recreateAudioContext(), this.audioContextActivated = true
                    } catch (e) {
                        return this.debugLog("❌ AudioContext 재생성 실패", {
                            error: e instanceof Error ? e.message : String(e)
                        }), false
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
                            await this.recreateAudioContext(), this.audioContextActivated = true
                        } catch (e) {
                            return this.debugLog("❌ AudioContext 재생성도 실패", {
                                error: e instanceof Error ? e.message : String(e)
                            }), false
                        }
                    }
                }
                if (!this.masterGainNode) return this.debugLog("❌ MasterGainNode가 존재하지 않음"), false;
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
                        }), false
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
                if (!await this.verifyAudioPlaybackCapability()) return this.debugLog("❌ 실제 오디오 재생 불가능"), false;
                return this.debugLog("✅ 오디오 시스템 준비도 검증 완료", {
                    audioContextState: this.audioContext.state,
                    audioContextActivated: this.audioContextActivated,
                    masterGainNodeExists: !!this.masterGainNode,
                    loadedBuffers: this.audioBuffers.size,
                    requiredBuffers: this.totalNoteData.length,
                    hasMediaStreamDestination: !!this.mediaStreamDestination,
                    isIOS: this.isIOS()
                }), true
            } catch (e) {
                return this.debugLog("❌ 오디오 시스템 준비도 검증 중 에러", {
                    error: e instanceof Error ? e.message : String(e)
                }), false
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
            this.groupNoteData[i] && (this.groupNoteData[i].splice(t, 1), this.totalNoteData = this.groupNoteData.flat()), this.groupNotes[i] && (this.groupNotes[i].splice(t, 1), this.totalNotes = this.groupNotes.flat()), this.isPlaying ? (this.stopMusic(), this.debugLog("🔄 재생 중 음표 삭제로 인한 재생 정지")) : this.pausedTime > 0 && (this.pausedTime = 0, this.resetPlaybackUI(), this.debugLog("🔄 일시정지 상태에서 음표 삭제로 인한 초기화")), this.updateControl(), this.updateGlobalPlayingState()
        }
        playSyllable(e) {
            var t, i;
            if (this.debugLog("🎵 playSyllable 호출됨", {
                areaIndex: e,
                currentAreaIndex: this.currentAreaIndex,
                audioContextState: this.audioContext.state,
                audioContextActivated: this.audioContextActivated,
                previewBuffersLength: this.previewBuffers.length,
                noteItemIndex: null == (t = this.note) ? void 0 : t.dataset.itemIndex
            }), this.currentAreaIndex === e) return void this.debugLog("⏭️ 같은 areaIndex이므로 재생하지 않음");
            if (this.note && Number.parseInt(this.note.dataset.itemIndex ?? "-1") > 7) return void this.debugLog("🔇 쉼표이므로 재생하지 않음");
            let s = this.previewBuffers[e];
            if (this.debugLog("🔍 buffer 찾기", {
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
                        }, 5000);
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
                            this.debugLog("🔍 resume 1초 후 상태 체크", {
                                state: this.audioContext.state,
                                currentTime: this.audioContext.currentTime
                            })
                        }, 1000);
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
                            willTryPlayAnyway: true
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
                } catch (e) { }
                this.currentPreviewSource = null
            }
        }
        stopAllSources() {
            this.playingSchedule.forEach(e => {
                if (e.source) try {
                    e.source.stop()
                } catch (e) { }
            }), this.playingSchedule = []
        }
        logPerformanceMetrics() { }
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
                    await this.loadAudioBuffer(e, r), this.debugLog(`✅ 음표 추가 시 버퍼 로드 성공: ${r}`)
                } catch (e) {
                    this.debugLog(`❌ 음표 추가 시 버퍼 로드 실패: ${r}`, {
                        error: e instanceof Error ? e.message : String(e)
                    })
                }
            }
            this.isPlaying ? (this.stopMusic(), this.debugLog("🔄 재생 중 음표 추가로 인한 재생 정지")) : this.pausedTime > 0 && (this.pausedTime = 0, this.resetPlaybackUI(), this.debugLog("🔄 일시정지 상태에서 음표 추가로 인한 초기화")), this.updateControl(), this.updateGlobalPlayingState()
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
                    await this.loadAudioBuffer(e, a), this.debugLog(`✅ 음표 이동 시 버퍼 로드 성공: ${a}`)
                } catch (e) {
                    this.debugLog(`❌ 음표 이동 시 버퍼 로드 실패: ${a}`, {
                        error: e instanceof Error ? e.message : String(e)
                    })
                }
            }
            this.isPlaying ? (this.stopMusic(), this.debugLog("🔄 재생 중 음표 이동으로 인한 재생 정지")) : this.pausedTime > 0 && (this.pausedTime = 0, this.resetPlaybackUI(), this.debugLog("🔄 일시정지 상태에서 음표 이동으로 인한 초기화")), this.updateControl(), this.updateGlobalPlayingState()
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
            this.debugLog("🎼 패딩 데이터 생성 시작", {
                totalContainers: this.containers.length,
                targetBeatsPerMeasure: 4
            });
            for (let s = 0; s < this.containers.length; s++) {
                let o = this.groupNoteData[s] || [];
                for (let i of (0 === o.length && this.debugLog(`📦 컨테이너 ${s}: 빈 마디 - 패딩으로 채움`), o)) e.push({
                    noteData: i,
                    originalIndex: t
                }), t++;
                let a = this.calculateBeatsInContainer(s);
                if (a < 4) {
                    let t = 4 - a,
                        n = Math.round(t / 0.25);
                    this.debugLog(`🎵 컨테이너 ${s} 패딩 추가`, {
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
                } else 4 === a ? this.debugLog(`✅ 컨테이너 ${s}: 정확히 4박자`, {
                    noteCount: o.length,
                    currentBeats: a
                }) : a > 4 && this.debugLog(`⚠️ 컨테이너 ${s}: 4박자 초과`, {
                    noteCount: o.length,
                    currentBeats: a,
                    overflowBeats: a - 4
                })
            }
            return this.debugLog("📊 패딩 데이터 생성 완료", {
                originalNotes: t,
                totalPadding: i,
                totalData: e.length
            }), e
        }
        async playMusic() {
            this.isProcessingPlayback = true;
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
                this.stopAllSources(), this.stopPreviewSound(), this.clearAllHighlightTimeouts(), this.stopVisualFeedback(), this.isPlaying = true, this.pausedTime = 0, this.scheduleAllNotes(), this.btnPlay.classList.add("on"), this.btnPlay.classList.add("playing"), this.updateControl(), this.updateGlobalPlayingState(), this.startVisualFeedback(), this.logPerformanceMetrics()
            } finally {
                setTimeout(() => {
                    this.isProcessingPlayback = false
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
                    }), -1 !== a.originalIndex && a.originalIndex < this.totalNotes.length ? this.scheduleHighlight(a.originalIndex, s) : -1 === a.originalIndex && (this.scheduleHighlightReset(s), this.debugLog("🎵 16분쉼표 패딩 재생", {
                        startTime: s,
                        buffer: r ? "loaded" : "missing"
                    })), i += r.duration
                } else s++, console.warn(`버퍼가 로드되지 않음: ${n}`, {
                    itemIndex: a.noteData.itemIndex,
                    areaIndex: a.noteData.areaIndex,
                    originalIndex: a.originalIndex
                }), -1 !== a.originalIndex ? this.debugLog(`⚠️ 음표 버퍼 누락: ${n}`, {
                    noteIndex: a.originalIndex,
                    totalNotes: this.totalNotes.length
                }) : this.debugLog(`⚠️ 16분쉼표 패딩 버퍼 누락`, {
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
            let i = (t - this.audioContext.currentTime) * 1000;
            if (i > 0) {
                let t = window.setTimeout(() => {
                    this.isPlaying && (this.totalNotes.forEach(e => e.classList.remove("on")), e < this.totalNotes.length && this.totalNotes[e].classList.add("on"))
                }, i);
                this.highlightTimeouts.push(t)
            } else this.isPlaying && (this.totalNotes.forEach(e => e.classList.remove("on")), e < this.totalNotes.length && this.totalNotes[e].classList.add("on"))
        }
        scheduleHighlightReset(e) {
            let t = (e - this.audioContext.currentTime) * 1000;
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
                        console.log("🎵 재생 완료 감지"), this.stopMusic();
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
            this.isProcessingPlayback = true;
            try {
                if (!this.isPlaying) return;
                this.pausedTime = this.audioContext.currentTime - this.startTime, this.stopAllSources(), this.clearAllHighlightTimeouts(), this.stopVisualFeedback(false), this.isPlaying = false, this.btnPlay.classList.remove("on"), this.updateControl(), this.updateGlobalPlayingState()
            } finally {
                setTimeout(() => {
                    this.isProcessingPlayback = false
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
            this.isPlaying = true, this.startTime = o - this.pausedTime, this.btnPlay.classList.add("on"), this.updateControl(), this.startVisualFeedback()
        }
        stopMusic() {
            this.stopAllSources(), this.stopPreviewSound(), this.clearAllHighlightTimeouts(), this.stopVisualFeedback(), this.isPlaying = false, this.pausedTime = 0, this.btnPlay.classList.remove("on"), this.btnPlay.classList.remove("playing"), this.updateControl(), this.updateGlobalPlayingState(), this.isProcessingPlayback = false
        }
        hnDown(e) {
            if ("pen" === e.pointerType && 0 === e.pressure) return;
            if (this.isPlaying) return void this.debugLog("⚠️ 재생 중에는 음표를 추가할 수 없습니다");
            this.debugLog("🎯 드래그 시작", {
                audioContextState: this.audioContext.state,
                audioContextActivated: this.audioContextActivated,
                currentTime: this.audioContext.currentTime
            }), this.audioContextActivated && "suspended" !== this.audioContext.state && "interrupted" !== this.audioContext.state || this.activateAudioContext({
                source: "drag",
                withTimeout: true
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
            }), this.dragOffsetX = l / d - g, this.dragOffsetY = c / d - p, this.containers)) e.deleteMode = false;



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
            let n = false;
            for (let e of this.containers) {
                let i = this.note.querySelector(".head").getBoundingClientRect(),
                    o = i.x + i.width / 2,
                    r = i.y + i.height / 2;
                if (e.hasPointer(o, r)) {
                    this.resetClosestArea(), e.updateClosestArea(o, r), e.updateNotePreview(this.note);
                    let i = u.p8.getProperty(this.note, "y");
                    Math.abs(i - a) > .1 && (this.dragOffsetY = s / t - i), n = true;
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
            let t = false;
            for (let i of this.containers) {
                let s = this.note.querySelector(".head").getBoundingClientRect(),
                    o = s.x + s.width / 2,
                    a = s.y + s.height / 2;
                if (i.hasPointer(o, a)) {
                    i.attachNote(this.note, e.clientX, e.clientY), t = true;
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
            this.debugLog("📢 iOS 백그라운드 복귀 - 오디오 재활성화 팝업 표시"), this.popupInfo.classList.remove("hidden")
        }
        async handleReactivationClick() {
            this.debugLog("🎯 오디오 재활성화 팝업 클릭 - 복구 시작");
            try {
                if (this.popupInfo.classList.add("hidden"), this.debugLog("🔄 iOS AudioContext 완전 재생성"), await this.recreateAudioContext(), await this.activateAudioContext({
                    source: "reactivation-popup",
                    forceRecreate: false,
                    performTest: true
                }) && this.debugLog("✅ AudioContext 활성화 성공"), this.streamAudioElement) try {
                    await this.streamAudioElement.play(), this.debugLog("🎵 Stream audio element 재시작 성공")
                } catch (e) {
                    this.debugLog("⚠️ Stream audio element 재시작 실패", {
                        error: e instanceof Error ? e.message : String(e)
                    })
                }
                this.wasInBackground = false, this.audioContextActivated = true, this.debugLog("✅ 팝업 클릭으로 오디오 재활성화 완료")
            } catch (e) {
                this.debugLog("❌ 팝업 클릭 재활성화 실패", {
                    error: e instanceof Error ? e.message : String(e)
                }), this.setupUserInteractionRecovery()
            }
        }
        constructor(e) {
            console.warn('Class M');

            //* HACK: 2025-10-01 14:50:08 - JGY : 정리
            // super(e), (0, s._)(this, "mainEl", void 0), (0, s._)(this, "items", void 0), (0, s._)(this, "note", void 0), (0, s._)(this, "btnDelete", void 0), (0, s._)(this, "btnDeleteAll", void 0), (0, s._)(this, "btnSave", void 0), (0, s._)(this, "btnPlay", void 0), (0, s._)(this, "btnStop", void 0), (0, s._)(this, "popupAlert", void 0), (0, s._)(this, "btnPopupAlert", void 0), (0, s._)(this, "popupInfo", void 0), (0, s._)(this, "audioContext", void 0), (0, s._)(this, "masterGainNode", void 0), (0, s._)(this, "audioBuffers", new Map), (0, s._)(this, "previewBuffers", []), (0, s._)(this, "mediaStreamDestination", null), (0, s._)(this, "streamAudioElement", null), (0, s._)(this, "playingSchedule", []), (0, s._)(this, "isPlaying", !1), (0, s._)(this, "startTime", 0), (0, s._)(this, "pausedTime", 0), (0, s._)(this, "isProcessingPlayback", !1), (0, s._)(this, "visualFeedbackId", null), (0, s._)(this, "highlightTimeouts", []), (0, s._)(this, "currentAreaIndex", -1), (0, s._)(this, "currentPreviewSource", null), (0, s._)(this, "debugWindow", void 0), (0, s._)(this, "isDebugMode", !1), (0, s._)(this, "audioContextActivated", !1), (0, s._)(this, "clickHandler", null), (0, s._)(this, "pointerdownHandler", null), (0, s._)(this, "touchstartHandler", null), (0, s._)(this, "userInteractionRecoveryHandler", null), (0, s._)(this, "audioContextCreationTime", 0), (0, s._)(this, "lastMemoryCheck", 0), (0, s._)(this, "memoryCheckInterval", 10000), (0, s._)(this, "maxMemoryUsage", 0xb400000), (0, s._)(this, "audioBufferMemoryUsage", 0), (0, s._)(this, "isTabActive", !0), (0, s._)(this, "wasInBackground", !1), (0, s._)(this, "_isIOSSafari", null), (0, s._)(this, "_isIOS", null), (0, s._)(this, "inputs", void 0), (0, s._)(this, "containers", void 0), (0, s._)(this, "groupNoteData", []), (0, s._)(this, "totalNoteData", []), (0, s._)(this, "groupNotes", []), (0, s._)(this, "totalNotes", []), (0, s._)(this, "beatValues", {
            //     0: .25,
            //     1: .5,
            //     2: .75,
            //     3: 1,
            //     4: 1.5,
            //     5: 2,
            //     6: 3,
            //     7: 4,
            //     8: .25,
            //     9: .5,
            //     10: .75,
            //     11: 1,
            //     12: 1.5,
            //     13: 2,
            //     14: 3,
            //     15: 4
            // }), (0, s._)(this, "dragOffsetX", 0), (0, s._)(this, "dragOffsetY", 0), (0, s._)(this, "downHandler", void 0), (0, s._)(this, "moveHandler", void 0), (0, s._)(this, "upHandler", void 0), this.debugWindow = new B(this.isDebugMode), this.initElement(), this.initEventListener(), this.isDebugMode && this.debugWindow.createDebugWindow(), this.setupAudioContextActivation(), this.initAudioSystem().catch(e => {
            //     console.error("오디오 시스템 초기화 실패:", e)
            // })



            super(e);

            // 초기화
            this.mainEl = undefined;
            this.items = undefined;
            this.note = undefined;
            this.btnDelete = undefined;
            this.btnDeleteAll = undefined;
            this.btnSave = undefined;
            this.btnPlay = undefined;
            this.btnStop = undefined;
            this.popupAlert = undefined;
            this.btnPopupAlert = undefined;
            this.popupInfo = undefined;
            this.audioContext = undefined;
            this.masterGainNode = undefined;
            this.audioBuffers = new Map;
            this.previewBuffers = [];
            this.mediaStreamDestination = null;
            this.streamAudioElement = null;
            this.playingSchedule = [];
            this.isPlaying = false;
            this.startTime = 0;
            this.pausedTime = 0;
            this.isProcessingPlayback = false;
            this.visualFeedbackId = null;
            this.highlightTimeouts = [];
            this.currentAreaIndex = -1;
            this.currentPreviewSource = null;
            this.debugWindow = undefined;
            this.isDebugMode = false;
            this.audioContextActivated = false;
            this.clickHandler = null;
            this.pointerdownHandler = null;
            this.touchstartHandler = null;
            this.userInteractionRecoveryHandler = null;
            this.audioContextCreationTime = 0;
            this.lastMemoryCheck = 0;
            this.memoryCheckInterval = 10000;



            /*
            188743680 은 정확히 180MB(=180 * 1024 * 1024) 로 계산되는 값이야.

            이 값이 쓰인 이유는 보통:

            WebAudio 메모리 한계(200MB 근처) 대비 안전선 확보

            전체 AudioBuffer 메모리를 180MB로 제한하기 위함

            혹은 라이브러리 기본값을 그대로 가져온 것

            즉, 의도적으로 설정된 안전한 메모리 상한값이라고 보면 돼.
            */

            this.maxMemoryUsage = 188743680;



            this.audioBufferMemoryUsage = 0;
            this.isTabActive = true;
            this.wasInBackground = false;
            this._isIOSSafari = null;
            this._isIOS = null;
            this.inputs = undefined;
            this.containers = undefined;
            this.groupNoteData = [];
            this.totalNoteData = [];
            this.groupNotes = [];
            this.totalNotes = [];
            this.beatValues = {
                0: 0.25,
                1: 0.5,
                2: 0.75,
                3: 1,
                4: 1.5,
                5: 2,
                6: 3,
                7: 4,
                8: 0.25,
                9: 0.5,
                10: 0.75,
                11: 1,
                12: 1.5,
                13: 2,
                14: 3,
                15: 4,
            };
            this.dragOffsetX = 0;
            this.dragOffsetY = 0;
            this.downHandler = undefined;
            this.moveHandler = undefined;
            this.upHandler = undefined;



            //* 디버그 모드
            // this.isDebugMode = true;

            // 할당
            this.debugWindow = new B(this.isDebugMode);

            if (this.isDebugMode) {
                this.debugWindow.createDebugWindow();
                this.debugWindow.showAudioActivationGuide();
            }


            // 실행
            this.initElement();
            this.initEventListener();

            this.setupAudioContextActivation();
            this.initAudioSystem().catch(function (e) {
                console.error("오디오 시스템 초기화 실패:", e);
            });




        }
























    }

















    /* ──────────────────────────────────────────────────────
    /*
    /*
    //* 2025-10-01 13:36:04 - JGY : Main Code( aka. flash에서의 Document Class )
    /*
    /*
    /* ────────────────────────────────────────────────────── */
    // 익명 클래스 (Anonymous Class)
    let T = new class {
        setupInit(e) {
            this.initPage = e
        }
        noDelay() {
            this.isNoDelay = true
        }
        init() {


            //* HACK: 2025-10-01 13:50:48 - JGY: 정리...
            /* this.initScale(), i.e("184").then(i.t.bind(i, 343, 17)).then(e => {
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
            }, 1000) */
            this.initScale();
            /* i.e("184").then(i.t.bind(i, 343, 17)).then(e => {
                let {
                    default: t
                } = e;

                a.add({
                    id: "button",
                    src: t,
                    ignoreStop: !0
                })
            }); */
            if (this.isNoDelay) {
                this.showContent()
            }
            else {
                this.tioShow = setTimeout(() => {
                    this.showContent()
                }, 1000);
            }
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

            // 콤마 연산자(,) 를 사용한 문법
            console.log("hnMessage :: ", t.message), t.message

            // 아래코드와 동일
            /*
            console.log("hnMessage :: ", t.message);
            return t.message;
            */
        }
        initScale() {
            /* this.setScale(), setTimeout(() => {
                this.setScale()
            }, 50), window.addEventListener("resize", () => {
                this.setScale()
            }), window.addEventListener("orientationchange", () => {
                setTimeout(() => {
                    this.setScale()
                }, 1000)
            }) */
            this.setScale();
            setTimeout(() => {
                this.setScale()
            }, 50);
            window.addEventListener("resize", () => {
                this.setScale()
            });
            window.addEventListener("orientationchange", () => {
                setTimeout(() => {
                    this.setScale()
                }, 1000)
            });
        }
        setScale() {
            this.root && (window.bound = function (e, t, i) {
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

            console.warn('Class T');

            // HACK: 2025-10-01 14:37:39 - JGY : 코드 풀어쓰기
            /* for (let e of ((0, s._)(this, "root", void 0), (0, s._)(this, "pages", []), (0, s._)(this, "initPage", void 0), (0, s._)(this, "tioShow", void 0), (0, s._)(this, "isNoDelay", !1), (0, s._)(this, "messageHandler", void 0), window.oncontextmenu = e => (e.preventDefault(), e.stopPropagation(), !1), document.addEventListener("dblclick", function(e) {
                    e.preventDefault(), e.stopPropagation()
                }, {
                    passive: !1
                }), this.root = document.querySelector("#wrap"), Array.from(document.querySelectorAll("img")))) e.draggable = !1;
            window.addEventListener("load", () => {
                // console.log(this)
                console.log("load complete"), this.pages = this.initPage(), this.init()
            }), this.messageHandler = this.hnMessage.bind(this), window.addEventListener("MESSAGE", this.messageHandler) */




            // (0, s._)(this, "root", void 0));
            this.root = undefined;

            this.pages = [];
            this.initPage = undefined;
            this.tioShow = undefined;
            this.isNoDelay = false;
            this.messageHandler = undefined;

            // window.oncontextmenu = e => (e.preventDefault(), e.stopPropagation(), false);
            window.oncontextmenu = function (e) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }

            document.addEventListener("dblclick", function (e) {
                e.preventDefault();
                e.stopPropagation();
            }, {
                passive: false
            });

            this.root = document.querySelector("#wrap");

            for (let e of Array.from(document.querySelectorAll("img"))) {
                e.draggable = false;
            }


            window.addEventListener("load", () => {
                console.log("load complete");
                this.pages = this.initPage();
                this.init();
            });
            this.messageHandler = this.hnMessage.bind(this);
            window.addEventListener("MESSAGE", this.messageHandler);



        }
    };



    T.setupInit(function () {
        return [new M({
            root: ".root"
        })]
    });
    T.noDelay();
})();
