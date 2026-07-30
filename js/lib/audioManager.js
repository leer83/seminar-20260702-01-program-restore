
// 원본 a클래스
/**
 * 프로그램에서 사용하는 모든 오디오를 관리하는 클래스
 *
 * Sound 객체를 생성 및 관리하며,
 * 오디오 등록, 재생, 정지, 이벤트 처리 등의 기능을 제공한다.
 */


/**
 * IMPORTANT: 원본 let a = new class {
 * 오디오 리소스를 등록하고 관리하는 클래스
 *
 * AudioManager
 *      └── Sound
 *              └── HTMLAudioElement
 *
 * 프로그램에서 사용하는 모든 Sound 객체를 생성 및 관리하며,
 * 오디오 등록, 조회, 재생, 정지, 일시정지, 볼륨 제어,
 * 이벤트 등록 및 전체 제어 기능을 제공한다.
 *
 * 각 Sound 객체는 오디오 ID를 기준으로 Map에 저장되며,
 * AudioManager를 통해 일관된 방식으로 접근할 수 있다.
 */
class AudioManager {
    //-------------------------------------------------------- 생성
    /**
     * AudioManager를 초기화한다.
     *
     * sounds      : 등록된 오디오 목록
     * pauseSounds : pauseAll()로 일시정지한 오디오 목록
     */
    constructor() {
        this.sounds = new Map();
        this.pauseSounds = [];
    }

    //-------------------------------------------------------- 등록
    /**
     * 하나 이상의 오디오 정보를 등록한다.
     *
     * @param {Object|Object[]} audioInfo
     */
    add(audioInfo) {
        if (Array.isArray(audioInfo)) {
            for (let item of audioInfo) {
                this._add(item);
            }
        } else {
            this._add(audioInfo);
        }
    }

    /**
     * 오디오 정보를 내부 Map에 등록한다.
     * 기본 옵션(volume, loop 등)을 적용한 후 Sound 객체를 생성한다.
     *
     * @param {Object} audioInfo
     * @private
     */
    _add(audioInfo) {
        if (this.isContain(audioInfo.id)) {
            console.log(`${audioInfo.id} 오디오 아이디는 이미 가지고 있음`);
            return;
        }

        /**
         * 오디오 등록 시 사용하는 기본 옵션
         */
        const DEFAULT_AUDIO_OPTION  = {
            volume: 1,
            loop: false,
            ignoreStop: false,
            tag: 'default',
        };

        let soundOption = Object.assign({}, DEFAULT_AUDIO_OPTION, audioInfo);

        let sound = new Sound(soundOption);

        let audioData = Object.assign({}, soundOption);
        audioData.sound = sound;

        this.sounds.set(audioInfo.id, audioData);
    }


    //-------------------------------------------------------- 조회
    /**
     * 등록된 오디오의 Sound 객체를 반환한다.
     *
     * @param {string} audioId
     * @returns {Sound|null}
     */
    get(audioId) {
        let audioData = this.sounds.get(audioId);

        return audioData ? audioData.sound : null;
    }


    /**
     * 지정한 ID의 오디오가 등록되어 있는지 확인한다.
     *
     * @param {string} audioId
     * @returns {boolean}
     */
    isContain(audioId) {
        for (let id of this.sounds.keys()) {
            if (audioId === id) {
                return true;
            }
        }

        return false;
    }







    //-------------------------------------------------------- 이벤트

    /**
     * 오디오 이벤트를 등록한다.
     *
     * once=true인 경우 한 번만 실행된다.
     *
     * @param {string} audioId
     * @param {string} eventName
     * @param {Function} callback
     * @param {boolean} once
     */

    on(audioId, eventName, callback) {
        let once = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
        let sound = this.get(audioId);

        if (sound) {
            sound.on(eventName, callback, once);
        }
    }
    /**
     * 등록된 오디오 이벤트를 제거한다.
     *
     * @param {string} audioId
     * @param {string} eventName
     * @param {Function} callback
     */
    off(audioId, eventName, callback) {
        let sound = this.get(audioId);

        if (sound) {
            sound.off(eventName, callback);
        }
    }







    //-------------------------------------------------------- 재생 제어


    /**
     * 지정한 오디오를 재생한다.
     *
     * endedCallback을 전달하면 재생 종료 시 한 번만 호출된다.
     *
     * @param {string} audioId
     * @param {Function} endedCallback
     */
    play(audioId, endedCallback) {
        let sound = this.get(audioId);

        if (sound) {
            if (endedCallback) {
                this.off(audioId, 'ended');
                this.on(audioId, 'ended', endedCallback, true);
            }

            sound.play();
        }
    }
    /**
     * 일시정지된 오디오를 이어서 재생한다.
     *
     * endedCallback을 전달하면 재생 종료 시 한 번만 호출된다.
     *
     * @param {string} audioId
     * @param {Function} endedCallback
     */
    resume(audioId, endedCallback) {
        let sound = this.get(audioId);

        if (sound) {
            if (endedCallback) {
                this.off(audioId, 'ended');
                this.on(audioId, 'ended', endedCallback, true);
            }

            sound.resume();
        }
    }
    /**
     * 지정한 오디오를 일시정지한다.
     *
     * @param {string} audioId
     */
    pause(audioId) {
        let sound = this.get(audioId);

        if (sound) {
            sound.pause();
        }
    }
    /**
     * 지정한 오디오를 정지한다.
     *
     * @param {string} audioId
     */
    stop(audioId) {
        let sound = this.get(audioId);

        if (sound) {
            sound.stop();
        }
    }



    /**
     * pauseAll() 호출 시 일시정지했던 오디오만 다시 재생한다.
     *
     * stop()된 오디오나 원래 재생 중이 아니었던 오디오는
     * resume 대상에 포함되지 않는다.
     */
    resumeAll() {
        for (let sound of this.pauseSounds) {
            sound.resume();
        }

        this.pauseSounds = [];
    }
    /**
     * 현재 재생 중인 모든 오디오를 일시정지한다.
     *
     * 이미 정지된 오디오는 제외하며,
     * 이후 resumeAll()을 위해 pauseSounds에 저장한다.
     */
    pauseAll() {
        for (let audioData of this.sounds.values()) {
            if (!audioData.sound.paused) {
                audioData.sound.pause();
                this.pauseSounds.push(audioData.sound);
            }
        }
    }


    /**
     * 모든 효과음을 정지한다.
     *
     * ignoreStop=true 이거나
     * tag가 'bgm'인 오디오는 정지하지 않는다.
     */
    stopAll() {
        for (let audioData of this.sounds.values()) {
            if (audioData.ignoreStop || audioData.tag === 'bgm') {
                continue;
            }

            audioData.sound.stop();
        }
    }




    //-------------------------------------------------------- 재생 상태 조회
    /**
     * 지정한 오디오가 일시정지 상태인지 반환한다.
     *
     * @param {string} audioId
     * @returns {boolean}
     */
    getPaused(audioId) {
        let sound = this.get(audioId);

        return sound ? sound.paused : false;
    }



    /**
     * 현재 재생 위치를 반환한다.
     *
     * 존재하지 않으면 -1을 반환한다.
     *
     * @param {string} audioId
     * @returns {number}
     */
    getCurrentTime(audioId) {
        let sound = this.get(audioId);

        return sound ? sound.currentTime : -1;
    }


    /**
     * 오디오의 전체 재생 시간을 반환한다.
     *
     * 존재하지 않으면 -1을 반환한다.
     *
     * @param {string} audioId
     * @returns {number}
     */
    getDuration(audioId) {
        let sound = this.get(audioId);

        return sound ? sound.duration : -1;
    }




    //-------------------------------------------------------- 재생 위치 제어

    /**
     * 지정한 위치(seconds)로 재생 위치를 이동한다.
     *
     * @param {string} audioId
     * @param {number} currentTime
     */
    seek(audioId, currentTime) {
        let sound = this.get(audioId);

        if (sound) {
            sound.seek(currentTime);
        }
    }




    /**
     * 현재 재생 위치를 변경한다.
     *
     * @param {string} audioId
     * @param {number} currentTime
     */
    setCurrentTime(audioId, currentTime) {
        let sound = this.get(audioId);

        if (sound) {
            sound.setCurrentTime(currentTime);
        }
    }







    //-------------------------------------------------------- 속성 변경

    /**
     * 재생 속도를 변경한다.
     *
     * @param {string} audioId
     * @param {number} speed
     */
    setSpeed(audioId, speed) {
        let sound = this.get(audioId);

        if (sound) {
            sound.setSpeed(speed);
        }
    }
    /**
     * 볼륨을 변경한다.
     *
     * audioId를 전달하면 해당 오디오만 변경하고,
     * 전달하지 않으면 모든 오디오의 볼륨을 변경한다.
     *
     * @param {number} volume
     * @param {string} audioId
     */
    setVolume(volume, audioId) {
        if (audioId) {
            let sound = this.get(audioId);

            if (sound) {
                sound.volume = volume;
            }
        } else {
            for (let audioData of this.sounds.values()) {
                audioData.sound.volume = volume;
            }
        }
    }


    //-------------------------------------------------------- 기타
    /**
     * 등록된 모든 오디오를 미리 로드한다.
     */
    loadAll() {
        for (let audioData of this.sounds.values()) {
            audioData.sound.load();
        }
    }
}



/*
let a = new class {
    add(e) {
        if (Array.isArray(e))
            for (let t of e) this._add(t);
        else this._add(e)
    }
    _add(e) {
        if (this.isContain(e.id)) return void console.log(`${e.id} 오디오 아이디는 이미 가지고 있음`);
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
*/
