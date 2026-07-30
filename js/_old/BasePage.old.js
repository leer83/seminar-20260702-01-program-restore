/* ──────────────────────────────────────────┐
* class name : BasePage
* description :
* 모든 페이지의 공통 기능을 제공하는 부모 클래스
* - 페이지의 초기화, 활성화/비활성화 상태 관리,
*   CC(CreateJS) 객체 생성 및 시작,
*   메시지 이벤트 처리 등의 공통 기능을 제공한다.
* - 실제 페이지는 BasePage를 상속받아 구현한다.
* create date :
* creator : JGY
* modify:
* usage:
└────────────────────────────────────────── */

class BasePage {

    constructor(pageOption) {
        /**
         * 생성 시 전달된 페이지 옵션
         */
        this.props = pageOption;

        /**
         * 페이지의 최상위 DOM 요소
         *
         * @type {HTMLElement}
         */
        this.root = document.querySelector(pageOption.root);

        /**
         * 페이지에서 사용하는 CC 객체
         */
        this.cc = undefined;

        /**
         * 현재 페이지 활성 여부
         */
        this.isActive = true;

        /**
         * MESSAGE 이벤트 핸들러
         */
        this.messageHandler = undefined;
    }

    /**
     * 페이지를 초기화한다.
     *
     * CC 객체를 생성하고 이벤트를 등록한다.
     */
    init() {
        this.setupCC();
        this.setupEvent();
    }

    /**
     * 페이지 상태를 초기화한다.
     *
     * 자식 클래스에서 재정의하여 사용한다.
     */
    reset() {

    }

    /**
     * 페이지를 활성 상태로 변경한다.
     */
    activate() {
        this.isActive = true;
    }

    /**
     * 페이지를 비활성 상태로 변경한다.
     */
    deactivate() {
        this.isActive = false;
    }

    /**
     * 프로그램 메시지를 처리한다.
     *
     * 페이지가 활성 상태이고 READY_COMPLETE 메시지를 수신하면 CC를 시작한다.
     *
     * @param {CustomEvent} e
     */
    hnMessage(e) {
        this.isActive && e.detail.message === g.READY_COMPLETE && this.initCC();
    }

    /**
     * 프로그램 메시지 이벤트를 등록한다.
     */
    setupEvent() {
        this.messageHandler = this.hnMessage.bind(this), window.addEventListener("MESSAGE", this.messageHandler);
    }

    /**
     * 페이지에서 사용할 CC 객체를 생성한다.
     */
    setupCC() {
        this.props.cc && (this.cc = new g(this.props.cc));
    }

    /**
     * 생성된 CC 객체를 시작한다.
     */
    initCC() {
        this.cc && this.cc.start()
    }

    /**
     * 버튼 효과음을 재생한다.
     */
    playButtonAudio() {
        audioManager.play('button');
    }
}
/* class p {
    init() {
        this.setupCC();
        this.setupEvent()
    }
    reset() { }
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
        audioManager.play("button")
    }
    constructor(e) {
        (0, s._)(this, "props", void 0), (0, s._)(this, "root", void 0), (0, s._)(this, "cc", void 0), (0, s._)(this, "isActive", !0), (0, s._)(this, "messageHandler", void 0);
        let {
            root: t
        } = e;
        this.props = e, this.root = document.querySelector(t)
    }
} */
