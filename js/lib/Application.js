/* ──────────────────────────────────────────┐
* class name : Application
* description : Main Code( aka. flash에서의 Document Class )
* create date :
* creator : JGY
* modify:
* usage:
└────────────────────────────────────────── */

/**
 * 프로그램의 실행을 관리하는 클래스
 *
 * 프로그램 시작 시 페이지 생성, 화면 초기화, 화면 스케일 조정, 메시지 수신 및 콘텐츠 표시 등의 초기화 작업을 수행한다.
 *
 * 실행 순서
 * 1. setupInit()으로 페이지 생성 함수를 등록
 * 2. window.load 이벤트에서 페이지 생성
 * 3. 프로그램 초기화(init)
 * 4. 콘텐츠 표시(showContent)
 */
class Application {

    /**
     * 프로그램을 초기화
     */
    constructor() {
        this.pages = [];
        this.initPage = undefined;
        this.tioShow = undefined;
        this.isNoDelay = false;

        this.root = document.querySelector('#wrap');

        // 우클릭 방지
        window.oncontextmenu = function (event) {
            event.preventDefault();
            event.stopPropagation();
            return false;
        };

        // 더블클릭 방지
        document.addEventListener('dblclick', function (event) {
            event.preventDefault();
            event.stopPropagation();
        }, {
            passive: false,
        });

        // 이미지 드래그 비활성화
        for (const image of document.querySelectorAll('img')) {
            image.draggable = false;
        }

        // load 이벤트 등록
        window.addEventListener('load', function () {
            console.log('load complete');

            this.pages = this.initPage();
            this.init();
        }.bind(this));

        // 메시지 이벤트 등록
        this.messageHandler = this.hnMessage.bind(this);
        window.addEventListener(EVENT_MESSAGE, this.messageHandler);
    }

    /**
     * 페이지 생성 함수를 등록
     *
     * load 이벤트가 발생하면 등록된 함수를 호출하여 프로그램에서 사용할 페이지 객체를 생성한다.
     *
     * @param {Function} initPage
     */
    setupInit(page) {
        this.initPage = page;
    }

    /**
     * 콘텐츠 표시 지연을 비활성화한다.
     *
     * 기본적으로는 1초 후 콘텐츠를 표시하지만, 호출 시 즉시 콘텐츠를 표시한다.
     */
    noDelay() {
        this.isNoDelay = true;
    }


    /**
     * 프로그램 초기화를 수행
     */
    init() {
        // 공통 리소스(버튼 효과음)를 등록
        audioManager.add({
            id: 'button',
            src: 'media/audio/button.mp3',
            ignoreStop: true,
        });

        // 화면 스케일을 적용
        this.initScale();

        // 콘텐츠 표시를 시작
        if (this.isNoDelay) {
            this.showContent()
        }
        else {
            this.tioShow = setTimeout(function () {
                this.showContent()
            }, 1000);
        }
    }

    /**
     * 프로그램 화면을 표시한다.
     */
    showContent() {

        // 숨겨진 루트 요소를 표시
        if (this.root) {
            this.root.classList.remove('hidden');
        }

        if (this.tioShow) {
            clearTimeout(this.tioShow);
        }

        // 모든 페이지를 초기화
        if (this.pages.length === 1) {
            const page = this.pages[0];

            page.init();
            page.activate();
        }
        else {
            for (const page of this.pages) {
                page.init();
            }
        }

        // CONTENT_READY 메시지를 전송
        dispatchMessage(window, {
            message: 'CONTENT_READY',
        });
    }

    /**
     * 프로그램 메시지를 처리한다.
     *
     * 외부에서 전달된 메시지를 수신하여 필요한 동작을 수행한다.
     *
     * @param {CustomEvent} event
     */
    hnMessage(e) {
        /*
        event.data: 전달받은 실제 데이터 (객체, 문자열 등)
        event.origin: 메시지를 보낸 발신자의 출처 (예: https://example.com)
        event.source: 메시지를 보낸 window 객체에 대한 참조
        */
        let detail = e.detail;
        console.log('hnMessage ::', detail.message);
    }

    /**
     * 화면 크기 변경 이벤트를 등록하고 프로그램 스케일을 초기화한다.
     *
     * resize 및 orientationchange 이벤트 발생 시 화면 크기를 다시 계산한다.
     */
    initScale() {
        const self = this;

        this.setScale();

        setTimeout(function () {
            self.setScale();
        }, 50);

        window.addEventListener('resize', function () {
            self.setScale();
        });

        window.addEventListener('orientationchange', function () {
            setTimeout(function () {
                self.setScale();
            }, 1000);
        });
    }

    /**
     * 프로그램 화면의 스케일을 계산하여 적용한다.
     *
     * 기준 해상도(BASE_WIDTH, BASE_HEIGHT)를 유지하면서 브라우저 크기에 맞게 비율을 조정하고 화면 중앙에 배치한다.
     */
    setScale() {
        if (!this.root) {
            return;
        }

        const scale = Math.min(
            window.innerWidth / BASE_WIDTH,
            window.innerHeight / BASE_HEIGHT
        );

        const x = (window.innerWidth - BASE_WIDTH * scale) / 2;
        const y = (window.innerHeight - BASE_HEIGHT * scale) / 2;

        this.root.style.transformOrigin = 'top left';
        this.root.style.left = `${x}px`;
        this.root.style.top = `${y}px`;
        this.root.style.transform = `scale(${scale})`;

        window.bound.x = x;
        window.bound.y = y;
        window.bound.scale = scale;
    }
}







/* let T = new class {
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
        for (let e of ((0, s._)(this, "root", void 0), (0, s._)(this, "pages", []), (0, s._)(this, "initPage", void 0), (0, s._)(this, "tioShow", void 0), (0, s._)(this, "isNoDelay", !1), (0, s._)(this, "messageHandler", void 0), window.oncontextmenu = e => (e.preventDefault(), e.stopPropagation(), !1), document.addEventListener("dblclick", function (e) {
            e.preventDefault(), e.stopPropagation()
        }, {
            passive: !1
        }), this.root = document.querySelector("#wrap"), Array.from(document.querySelectorAll("img")))) e.draggable = !1;
        window.addEventListener("load", () => {
            console.log("load complete"), this.pages = this.initPage(), this.init()
        }), this.messageHandler = this.hnMessage.bind(this), window.addEventListener("MESSAGE", this.messageHandler)
    }
};
T.setupInit(function () {
    return [new M({
        root: ".root"
    })]
});
T.noDelay(); */
