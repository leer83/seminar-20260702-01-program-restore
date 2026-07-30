/* ──────────────────────────────────────────┐
 * file name : BasePage.js
 * description :
 * 페이지의 기본 동작을 담당하는 베이스 클래스
 * 모든 페이지의 공통 기능을 제공하는 부모 클래스
 * - 페이지의 초기화, 활성화/비활성화 상태 관리,
 *   CC(CreateJS) 객체 생성 및 시작,
 *   메시지 이벤트 처리 등의 공통 기능을 제공한다.
 * - 실제 페이지는 BasePage를 상속받아 구현한다.
 * create date : 2026-07-29 17:52:14
 * creator : JGY
 * modify:
 * usage:
└────────────────────────────────────────── */

/*
BasePage
│
├── root 관리
├── 활성화/비활성화
├── MESSAGE 수신
├── AnimateCC 생성
├── AnimateCC 시작
└── 버튼 효과음 */


/**
 * 페이지의 기본 동작을 담당하는 베이스 클래스.
 *
 * 모든 콘텐츠 페이지(M 클래스 등)는 Page를 상속받으며,
 * Animate CC 초기화, 활성화 상태 관리, 메시지 처리 등의 공통 기능을 제공한다.
 */
class BasePage {

	// =============================================================================
	// 생성
	// =============================================================================

	/**
	 * @param {Object} props
	 * @param {string} props.root 페이지 루트 선택자
	 * @param {Object} [props.cc] Animate CC 설정
	 */
	constructor(props) {

		this.props = props;

		this.root = document.querySelector(props.root);

		/**
		 * Animate CC 관리자
		 * @type {CC|null}
		 */
		this.cc = null;

		/**
		 * 현재 페이지 활성 여부
		 * @type {boolean}
		 */
		this.isActive = true;

		/**
		 * MESSAGE 이벤트 핸들러
		 * @type {Function}
		 */
		this.messageHandler = null;
	}


	// =============================================================================
	// 초기화
	// =============================================================================

	/**
	 * 페이지를 초기화한다.
	 *
	 * - Animate CC 생성
	 * - 이벤트 등록
	 */
	init() {
		this.setupCC();
		this.setupEvent();
	}

	/**
	 * Animate CC 객체를 생성한다.
	 */
	setupCC() {
		if (!this.props.cc) {
			return;
		}

		this.cc = new CC(this.props.cc);
	}

	/**
	 * 페이지에서 사용할 이벤트를 등록한다.
	 */
	setupEvent() {
		this.messageHandler = this.hnMessage.bind(this);

		window.addEventListener(EVENT_MESSAGE, this.messageHandler);
	}

	/**
	 * Animate CC 재생을 시작한다.
	 */
	initCC() {
		if (!this.cc) {
			return;
		}

		this.cc.start();
	}


	// =============================================================================
	// 페이지 상태
	// =============================================================================

	/**
	 * 페이지를 초기 상태로 되돌린다.
	 *
	 * 자식 클래스에서 재정의하여 사용한다.
	 */
	reset() {

	}

	/**
	 * 페이지를 활성화한다.
	 */
	activate() {

		this.isActive = true;
	}

	/**
	 * 페이지를 비활성화한다.
	 */
	deactivate() {

		this.isActive = false;
	}


	// =============================================================================
	// 이벤트
	// =============================================================================

	/**
	 * MESSAGE 이벤트를 처리한다.
	 *
	 * Animate CC 준비가 완료되면 재생을 시작한다.
	 *
	 * @param {CustomEvent} event
	 */
	hnMessage(event) {
		if (!this.isActive) {
			return;
		}

		if (event.detail.message === CC.READY_COMPLETE) {
			this.initCC();
		}
	}


	// =============================================================================
	// 오디오
	// =============================================================================

	/**
	 * 버튼 효과음을 재생한다.
	 */
	playButtonAudio() {
		audioManager.play('button');
	}
}

/* class p {
    // complete
    init() {
        this.setupCC();
        this.setupEvent()
    }
    // complete
    reset() { }

    // complete
    activate() {
        this.isActive = !0
    }

    // complete
    deactivate() {
        this.isActive = !1
    }

    // complete
    hnMessage(e) {
        this.isActive && e.detail.message === g.READY_COMPLETE && this.initCC()
    }
    // complete
    setupEvent() {
        this.messageHandler = this.hnMessage.bind(this), window.addEventListener("MESSAGE", this.messageHandler)
    }
    // complete
    setupCC() {
        this.props.cc && (this.cc = new g(this.props.cc))
    }
    // complete
    initCC() {
        this.cc && this.cc.start()
    }

    // complete
    playButtonAudio() {
        audioManager.play("button")
    }
    // complete
    constructor(e) {
        (0, s._)(this, "props", void 0), (0, s._)(this, "root", void 0), (0, s._)(this, "cc", void 0), (0, s._)(this, "isActive", !0), (0, s._)(this, "messageHandler", void 0);
        let {
            root: t
        } = e;
        this.props = e, this.root = document.querySelector(t)
    }
} */
