/**
 *  * IMPORTANT: 원본 i = new o(t);
 * HTMLAudioElement를 래핑한 오디오 객체
 *
 * 하나의 오디오 파일을 제어하기 위한 클래스로,
 * HTMLAudioElement를 생성하여 재생, 정지, 일시정지,
 * 탐색(seek), 재생 속도 및 볼륨 변경 기능을 제공한다.
 *
 * 또한 HTMLAudioElement의 play, pause, ended 이벤트를
 * 내부 이벤트 시스템으로 관리하여 AudioManager에서
 * 일관된 방식으로 사용할 수 있도록 한다.
 */
class Sound {
    /**
     * Sound 객체를 생성한다.
     *
     * HTMLAudioElement를 생성하고,
     * 재생 이벤트(play, pause, ended)를 내부 이벤트 시스템과 연결한다.
     *
     * @param {Object} audioOption
     * @param {string} audioOption.src          오디오 경로
     * @param {boolean} [audioOption.loop]      반복 재생 여부
     * @param {number} [audioOption.volume]     초기 볼륨(0~1)
     * @param {boolean} [audioOption.autoplay]  생성 후 즉시 재생 여부
     */
    constructor(audioOption) {
        /**
         * 실제 오디오 객체
         * @type {HTMLAudioElement}
         */
        this.audio = new Audio();

        /**
         * 생성 시 전달된 오디오 옵션
         */
        this.audioOption = audioOption;

        /**
         * 내부 이벤트 목록
         *
         * AudioManager는 HTMLAudioElement를 직접 사용하지 않고
         * 이 이벤트 시스템을 통해 play, pause, ended 이벤트를 처리한다.
         */
        this.eventMap = {
            play: [],
            pause: [],
            ended: [],
        };

        /**
         * HTMLAudioElement 이벤트 바인딩 함수
         */
        this.bindPlay = this.hnPlay.bind(this);
        this.bindPause = this.hnPause.bind(this);
        this.bindEnded = this.hnEnded.bind(this);

        this.audio.preload = 'none';
        this.audio.src = audioOption.src;

        if (audioOption.loop) {
            this.audio.loop = audioOption.loop;
        }

        if (audioOption.volume) {
            this.audio.volume = audioOption.volume;
        }

        if (audioOption.autoplay) {
            this.play();
        }

        this.audio.addEventListener('play', this.bindPlay);
        this.audio.addEventListener('pause', this.bindPause);
        this.audio.addEventListener('ended', this.bindEnded);
    }





    /**
     * 일시정지 여부를 반환한다.
     *
     * stop() 상태와 구분하기 위해
     * currentTime이 0인 경우는 false를 반환한다.
     *
     * @returns {boolean}
     */
    get paused() {
        return this.audio.paused && this.audio.currentTime !== 0;
    }

    /**
     * 현재 재생 위치(second)를 반환한다.
     *
     * @returns {number}
     */
    get currentTime() {
        return this.audio.currentTime;
    }

    /**
     * 전체 재생 시간(second)를 반환한다.
     *
     * @returns {number}
     */
    get duration() {
        return this.audio.duration;
    }

    /**
     * 볼륨을 변경한다.
     *
     * 0~1 범위만 허용한다.
     *
     * @param {number} volume
     */
    set volume(volume) {
        if (volume < 0 || volume > 1) {
            return;
        }

        this.audio.volume = volume;
    }

    /**
     * 볼륨값을 반환한다.
     *
     * @returns {number}
     */
    get volume() {
        return this.audio.volume;
    }




    /**
     * 이벤트를 등록한다.
     *
     * 사용 예)
     * on('ended', callback);
     * on('ended', callback, true);   // 한 번만 실행
     *
     * 세 번째 인수(arguments[2])에 true를 전달하면
     * 이벤트는 한 번만 실행된 후 자동으로 제거된다.
     *
     * @param {string} eventName 이벤트 이름
     * @param {Function} callback 이벤트 발생 시 실행할 콜백 함수
     * @param {boolean} [once] true이면 한 번만 실행 후 자동으로 제거된다.
     */
    on(eventName, callback) {
        let once = false;

        if (arguments.length > 2 && arguments[2] !== undefined) {
            once = arguments[2];
        }

        this.eventMap[eventName].push({
            fn: callback,
            once: once,
        });
    }

    /**
     * 이벤트를 제거한다.
     *
     * callback을 전달하면 해당 이벤트만 제거하고,
     * 전달하지 않으면 해당 이벤트를 모두 제거한다.
     *
     * @param {string} eventName
     * @param {Function} callback
     */
    off(eventName, callback) {
        let listeners = this.eventMap[eventName];

        if (callback) {
            for (let index = 0; index < listeners.length; ++index) {
                if (callback === listeners[index].fn) {
                    listeners.splice(index, 1);
                    break;
                }
            }
        }
        else {
            this.eventMap[eventName] = [];
        }
    }

    /**
     * 등록된 모든 이벤트를 제거한다.
     */
    offAll() {
        for (let eventName of Object.keys(this.eventMap)) {
            this.eventMap[eventName] = [];
        }
    }

    /**
     * 등록된 이벤트를 실행한다.
     *
     * once=true인 이벤트는 실행 후 자동 제거된다.
     *
     * @param {string} eventName
     */
    emit(eventName) {
        let listeners = this.eventMap[eventName];

        for (let index = listeners.length - 1; index >= 0; --index) {
            let listener = listeners[index];

            listener.fn();

            if (listener.once) {
                this.off(eventName, listener.fn);
            }
        }
    }

    /**
     * HTMLAudioElement의 play 이벤트를 내부 이벤트로 전달한다.
     *
     * @private
     */
    hnPlay() {
        this.emit('play');
    }

    /**
     * HTMLAudioElement의 pause 이벤트를 내부 이벤트로 전달한다.
     *
     * @private
     */
    hnPause() {
        this.emit('pause');
    }

    /**
     * 재생 종료 처리
     *
     * 종료 시 재생 위치를 초기화하고
     * ended 이벤트를 발생시킨다.
     *
     * @private
     */
    hnEnded() {
        this.stop();
        this.emit('ended');
    }

    /**
     * 오디오를 미리 로드한다.
     */
    load() {
        this.audio.load();
    }

    /**
     * 처음부터 재생한다.
     *
     * 기존에 재생 중이었다면 정지 후 처음부터 다시 시작한다.
     */
    play() {
        this.stop();

        this.audio.play().catch(function (error) {
            console.log('@@ :: ', error);
        });
    }

    /**
     * 일시정지된 오디오를 이어서 재생한다.
     */
    resume() {
        this.audio.play();
    }

    /**
     * 현재 재생 중인 오디오를 일시정지한다.
     */
    pause() {
        this.audio.pause();
    }

    /**
     * 재생을 정지하고 재생 위치를 처음으로 되돌린다.
     */
    stop() {
        if (this.audio.readyState > 0) {
            this.audio.pause();
            this.audio.currentTime = 0;
        }
    }

    /**
     * 지정한 위치(ms)로 이동한다.
     *
     * AudioManager에서는 millisecond 단위를 사용하므로
     * second 단위로 변환하여 적용한다.
     *
     * @param {number} millisecond
     */
    seek(millisecond) {
        this.audio.currentTime = millisecond / 1000;
    }

    /**
     * 현재 재생 위치(second)를 변경한다.
     *
     * @param {number} second
     */
    setCurrentTime(second) {
        this.audio.currentTime = second;
    }

    /**
     * 재생 속도를 변경한다.
     *
     * @param {number} speed
     */
    setSpeed(speed) {
        this.audio.playbackRate = speed;
    }
}




/*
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
*/
