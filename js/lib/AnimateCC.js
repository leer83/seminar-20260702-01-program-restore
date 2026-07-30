/* ──────────────────────────────────────────┐
 * file name : animateCC.js
 * description : Adobe AnimateCC 관리용 코드모음(미사용)
 * create date : 2026-07-16 14:17:21
 * creator : JGY
 * modify:
 * usage:
└────────────────────────────────────────── */

/**
 * CreateJS MovieClip의 구간 재생을 관리하는 클래스.
 *
 * MovieClip을 시작 프레임부터 종료 프레임(또는 Label)까지 재생하며, 특정 프레임 또는 Label에서 콜백을 실행할 수 있다.
 *
 * 종료 조건에 도달하면 재생을 중지하고 등록된 이벤트를 해제한다.
 *
 * CC.play()에서 생성되어 하나의 MovieClip 재생 작업을 관리한다.
 */
class MovieClipPlayer {

    /**
     * MovieClipPlayer를 생성한다.
     *
     * @param {createjs.MovieClip} movieClip 재생을 제어할 MovieClip
     * @param {number} startFrame 재생을 시작할 프레임 번호
     * @param {number|string} endFrame 재생을 종료할 프레임 번호 또는 Label 이름
     * @param {Map<number|string, Function>} frameCallbackMap 특정 프레임 또는 Label에서 실행할 콜백 목록
     */
    constructor(movieClip, startFrame, endFrame, frameCallbackMap) {
        this.movieClip = movieClip;
        this.startFrame = startFrame;
        this.endFrame = endFrame;

        this.frameCallbackMap = frameCallbackMap;

        if (!this.frameCallbackMap) {
            this.frameCallbackMap = new Map();
        }

        this.tickHandler = this.handleTick.bind(this);
    }

    /**
     * MovieClip 재생을 시작한다.
     *
     * 내부적으로 resume()을 호출하여 Tick 이벤트를 등록하고 지정된 시작 프레임부터 재생한다.
     */
    start() {
        this.resume();
    }

    /**
     * MovieClip 재생을 종료한다.
     *
     * FRAME_CALL_END 메시지를 전송한 뒤 내부 리소스를 정리한다.
     */
    end() {
        dispatchMessage(window, {
            message: 'FRAME_CALL_END',
            mc: this.movieClip,
        });

        this.dispose();
    }

    /**
     * MovieClipPlayer를 정리한다.
     *
     * MovieClip 재생을 중지하고 프레임 콜백 정보를 제거한다.
     */
    dispose() {
        if (!this.movieClip) {
            return;
        }

        this.pause();
        this.frameCallbackMap = null;
    }

    /**
     * MovieClip 재생을 시작하거나 다시 이어서 재생한다.
     *
     * Tick 이벤트를 등록하고 지정된 시작 프레임부터 재생을 시작한다.
     */
    resume() {
        if (!this.movieClip) {
            return;
        }

        this.movieClip.addEventListener('tick', this.tickHandler);
        this.movieClip.visible = true;
        this.movieClip.gotoAndPlay(this.startFrame);
    }

    /**
     * MovieClip 재생을 일시 정지한다.
     *
     * Tick 이벤트를 제거하고 현재 프레임에서 재생을 멈춘다.
     */
    pause() {
        if (!this.movieClip) {
            return;
        }

        this.movieClip.removeEventListener('tick', this.tickHandler);
        this.movieClip.stop();
    }

    /**
     * Tick 이벤트를 처리한다.
     *
     * 매 프레임마다 현재 프레임(Label)을 확인하여 등록된 콜백을 실행하고, 종료 프레임에 도달하면 재생을 종료한다.
     */
    handleTick() {
        let callbackKey;
        let callback;

        if (!this.frameCallbackMap) {
            return;
        }

        for (let entry of this.frameCallbackMap) {
            let frame = entry[0];
            let frameCallback = entry[1];

            if (typeof frame === 'string') {
                if (
                    (frame === 'end' && this.movieClip.currentFrame === this.movieClip.totalFrames - 1) ||
                    this.movieClip.currentLabel === frame
                ) {
                    callbackKey = frame;
                    callback = frameCallback;
                    break;
                }
            }
            else if (this.movieClip.currentFrame === frame) {
                callbackKey = frame;
                callback = frameCallback;
                break;
            }
        }

        if (typeof this.endFrame === 'string') {
            if (this.movieClip.currentLabel === this.endFrame) {
                this.end();
            }
        }
        else {
            if (this.movieClip.currentFrame === this.endFrame) {
                this.end();
            }
        }

        if (callbackKey && callback) {
            this.executeQueue(callbackKey, callback);
        }
    }

    /**
     * 등록된 프레임 콜백을 실행한다.
     *
     * 실행이 완료된 콜백은 중복 실행되지 않도록 목록에서 제거한다.
     *
     * @param {number|string} key 프레임 번호 또는 Label 이름
     * @param {Function} callback 실행할 콜백 함수
     */
    executeQueue(key, callback) {
        callback();

        if (this.frameCallbackMap) {
            this.frameCallbackMap.delete(key);
        }
    }
}

/*
class c {
    start() {
        this.resume()
    }
    end() {
        dispatchMessage(window, {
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
*/


































// NOTE: 원본 코드를 기능별로 분리
/*
CC
│
├── Animate JS 로드
├── Manifest 로드
├── Image 로드
├── Audio 등록
├── Stage 생성
├── ExportRoot 생성
├── Canvas 생성
├── Tick 시작/정지
├── MovieClip 재생 관리(MovieClipPlayer)
├── DisplayObject 탐색
├── HitTest
├── 충돌 판정
├── 버튼 활성/비활성
└── 각종 유틸 함수
*/
class CC {


    //-------------------------------------------------------- 생성 및 컨테이너
    constructor(options) {
        this.options = options;

        this.document = document;

        this.container = undefined;
        this.canvas = undefined;
        this.exportRoot = undefined;
        this.stage = undefined;
        this.library = undefined;

        /**
         * MovieClip별 MovieClipPlayer를 관리한다.
         *
         * key   : createjs.MovieClip
         * value : MovieClipPlayer
         */
        this.movieClipPlayerMap = new Map();

        let container = this.document.querySelector(this.options.node);

        if (!container) {
            throw new Error(`Container not found: ${this.options.node}`);
        }

        this.container = container;

        this.container.style.width = `${this.options.canvasSize.w}px`;
        this.container.style.height = `${this.options.canvasSize.h}px`;

        this.canvas = this.document.createElement('canvas');
        this.canvas.style.position = 'absolute';
        this.canvas.width = this.options.canvasSize.w;
        this.canvas.height = this.options.canvasSize.h;

        this.container.appendChild(this.canvas);



        const self = this;

        this.loadScript(this.options.src).then(function () {
            console.log(`animate cc :: ${self.options.src}`);
            self.init();
        });

        window.addEventListener('MESSAGE', function (event) {
            let detail = event.detail;

            if (detail.message !== 'FRAME_CALL_END') {
                return;
            }

            let movieClip = detail.mc;

            for (let entry of self.movieClipPlayerMap) {
                let targetMovieClip = entry[0];

                if (targetMovieClip === movieClip) {
                    self.movieClipPlayerMap.delete(targetMovieClip);
                    break;
                }
            }
        });
    }

    /**
     * CC가 생성한 Container를 반환한다.
     *
     * @returns {HTMLElement}
     */
    getContainer() {
        if (!this.container) {
            throw new Error('Container not initialized');
        }

        return this.container;
    }






    //-------------------------------------------------------- Animate CC 초기화

    /**
     * Animate JS 파일을 동적으로 로드한다.
     *
     * @param {string} scriptPath
     * @returns {Promise}
     */
    loadScript(scriptPath) {
        return new Promise(function (resolve, reject) {

            let script = document.createElement('script');

            script.src = scriptPath;
            script.async = false;

            document.body.appendChild(script);

            script.addEventListener('load', function () {
                resolve();
            });

            script.addEventListener('error', function () {
                reject(new Error(`${scriptPath} 스크립트 로드 실패`));
            });

        });
    }


    /**
     * Adobe Animate CC(CreateJS) 콘텐츠를 초기화한다.
     */
    init() {
        let compositionId = Object.keys(window.AdobeAn.compositions)[0];
        let composition = window.AdobeAn.compositions[compositionId];

        let loadQueue = new createjs.LoadQueue(false);

        loadQueue.installPlugin(createjs.Sound);

        const self = this;

        loadQueue.addEventListener('fileload', function (event) {
            self.handleFileLoad(event, composition);
        });

        loadQueue.addEventListener('complete', function (event) {
            self.handleComplete(event, composition);
        });

        let library = composition.getLibrary();

        createjs.MotionGuidePlugin.install();

        let manifest = library.properties.manifest;

        if (isIOSDevice()) {

            for (let manifestItem of manifest) {

                if (this.options.manifestSrc) {
                    manifestItem.src = this.options.manifestSrc + '/' + manifestItem.src;
                }
            }

            if (manifest.length > 0) {
                loadQueue.loadManifest(manifest);
            }
            else {
                this.setupComplete(library);
            }
        }
        else {

            let imageManifest = [];

            for (let manifestItem of manifest) {

                if (this.options.manifestSrc) {
                    manifestItem.src = this.options.manifestSrc + '/' + manifestItem.src;
                }

                if (manifestItem.src.indexOf('.mp3') === -1) {
                    imageManifest.push(manifestItem);
                }
                else {
                    audioManager.add({
                        id: manifestItem.id,
                        src: manifestItem.src,
                        tag: this.options.stageContent,
                    });
                }
            }

            if (imageManifest.length > 0) {
                loadQueue.loadManifest(imageManifest);
            }
            else {
                this.setupComplete(library);
            }
        }
    }


    /**
     * 이미지 파일이 로드될 때 호출된다.
     *
     * Adobe Animate Library의 Images 객체에
     * 로드된 이미지를 등록한다.
     */
    handleFileLoad(event, composition) {
        let imageMap = composition.getImages();

        if (!event) {
            return;
        }

        if (!event.item) {
            return;
        }

        if (event.item.type !== 'image') {
            return;
        }

        imageMap[event.item.id] = event.result;
    }

    /**
     * Manifest 로딩이 완료되면 호출된다.
     *
     * SpriteSheet를 생성한 뒤
     * CreateJS 실행 환경 초기화를 진행한다.
     */
    handleComplete(event, composition) {

        let library = composition.getLibrary();
        let spriteSheetMap = composition.getSpriteSheet();

        let loadQueue = event.target;

        let spriteSheetMetadata = library.ssMetadata;

        for (let index = 0; index < spriteSheetMetadata.length; index++) {

            let spriteSheetInfo = spriteSheetMetadata[index];

            spriteSheetMap[spriteSheetInfo.name] = new createjs.SpriteSheet({
                images: [
                    loadQueue.getResult(spriteSheetInfo.name),
                ],
                frames: spriteSheetInfo.frames,
            });
        }

        this.setupComplete(library);
    }





    /**
     * Animate 리소스 로딩이 완료된 후
     * Stage를 구성하고 실행 준비를 완료한다.
     *
     * @param {Object} library Adobe Animate Library
     */
    setupComplete(library) {
        this.library = library;

        this.createStage();

        this.setupCanvasScale();

        this.setupTicker();

        this.setupStage();

        dispatchMessage(window, {
            message: CC.READY_COMPLETE,
            self: this,
        });

        if (this.options.autoplay) {
            this.start();
        }
    }



    /**
     * ExportRoot와 Stage를 생성하고 CreateJS 기본 기능을 초기화한다.
     */
    createStage() {
        this.exportRoot = new this.library[this.options.stageContent];
        this.exportRoot.name = 'exportRoot_' + this.options.stageContent;

        this.stage = new this.library.Stage(this.canvas);

        createjs.Touch.enable(this.stage, true, false);
        this.stage.enableMouseOver();

        this.addGlobal();
    }

    /**
     * PC 환경에서 Canvas를 2배 해상도로 설정한다.
     *
     * 모바일에서는 기본 크기를 유지한다.
     */
    setupCanvasScale() {
        if (!this.canvas) {
            return;
        }

        if (!CC.SCALE_UP) {
            return;
        }

        let device = new Device().getDevice();

        if (device.type === 'mobile' || device.type === 'tablet') {
            return;
        }

        let width = this.options.canvasSize.w;
        let height = this.options.canvasSize.h;

        this.canvas.style.width = width + 'px';
        this.canvas.style.height = height + 'px';

        this.canvas.width = width * 2;
        this.canvas.height = height * 2;

        this.stage.scaleX = 2;
        this.stage.scaleY = 2;
    }

    /**
     * CreateJS Ticker를 설정한다.
     */
    setupTicker() {
        createjs.Ticker.framerate = this.library.properties.fps;
        createjs.Ticker.timingMode = createjs.Ticker.TIMEOUT;
        createjs.Ticker.interval = 30;

        createjs.Ticker.addEventListener('tick', this.stage);
    }

    /**
     * Stage에 ExportRoot를 추가하고
     * 초기 상태를 설정한다.
     */
    setupStage() {
        this.stage.addChild(this.exportRoot);

        this.stage.tickEnabled = false;
    }



    //-------------------------------------------------------- Stage 제어

    /**
     * Stage의 업데이트를 시작한다.
     *
     * CreateJS Ticker를 활성화하고
     * CC 시작 완료 메시지를 전달한다.
     */
    start() {
        this.stage.tickEnabled = true;

        dispatchMessage(window, {
            message: CC.START,
            self: this,
        });
    }

    /**
     * Stage 업데이트를 일시 정지한다.
     *
     * 화면은 유지되며 Ticker만 중지된다.
     */
    pause() {
        if (!this.stage) {
            return;
        }

        this.stage.tickEnabled = false;
    }

    /**
     * Stage 업데이트를 다시 시작한다.
     *
     * pause()로 중지된 Ticker를 다시 활성화한다.
     */
    resume() {
        if (!this.stage) {
            return;
        }

        this.stage.tickEnabled = true;
    }



    //-------------------------------------------------------- 전역 함수

    /**
     * Animate CC에서 사용할 전역 함수를 등록한다.
     *
     * Animate에서 playSound()를 호출하면
     * 이 클래스의 playSound()가 실행된다.
     */
    addGlobal() {
        let self = this;

        window.playSound = function (soundId, loop, offset) {
            self.playSound(soundId, loop, offset);
        };
    }

    /**
     * 효과음을 재생한다.
     *
     * iOS에서는 CreateJS Sound를 사용하고,
     * 그 외 환경에서는 AudioManager를 사용한다.
     *
     * @param {string} soundId 재생할 사운드 ID
     * @param {number} loop 반복 횟수(CreateJS 방식)
     * @param {number} offset 시작 위치(ms)
     */
    playSound(soundId, loop, offset) {

        // iOS의 정책(자동 재생, WebAudio 제한 등) 때문에 CreateJS Sound만 예외적으로 남겨둠
        if (isIOSDevice()) {

            createjs.Sound.play(soundId, {
                interrupt: createjs.Sound.INTERRUPT_EARLY,
                loop: loop,
                offset: offset,
            });

            return;
        }

        audioManager.play(soundId);
    }




    //-------------------------------------------------------- MovieClip 재생

    /**
     * MovieClip을 지정한 프레임부터 재생한다.
     *
     * 기존에 같은 MovieClip이 재생 중이라면
     * 이전 MovieClipPlayer를 제거한 후 새로 생성한다.
     *
     * @param {createjs.MovieClip} movieClip
     * @param {number|string} startFrame 시작 프레임 또는 라벨
     * @param {number|string} endFrame 종료 프레임 또는 'end'
     * @param {Array<[number|string, Function]>} frameCallbackEntries 프레임(또는 라벨)과 실행할 콜백의 엔트리 목록
     */
    play(movieClip, startFrame, endFrame, frameCallbackEntries) {

        let targetEndFrame = endFrame;

        if (endFrame === 'end') {
            targetEndFrame = movieClip.totalFrames - 1;
        }

        let frameCallbackMap = new Map(frameCallbackEntries);

        let player = this.movieClipPlayerMap.get(movieClip);

        if (player) {
            player.dispose();
        }

        player = new MovieClipPlayer(
            movieClip,
            startFrame,
            targetEndFrame,
            frameCallbackMap
        );

        this.movieClipPlayerMap.set(movieClip, player);

        player.start();
    }

    /**
     * 지정한 MovieClip의 재생을 중지한다.
     *
     * @param {createjs.MovieClip} movieClip
     */
    stopPlayQueue(movieClip) {

        for (let [targetMovieClip, player] of this.movieClipPlayerMap) {

            if (targetMovieClip !== movieClip) {
                continue;
            }

            player.dispose();

            this.movieClipPlayerMap.delete(targetMovieClip);

            break;
        }
    }

    /**
     * 등록된 모든 MovieClip 재생을 중지한다.
     */
    stopAllPlayQueue() {

        for (let [movieClip, player] of this.movieClipPlayerMap) {

            player.dispose();

            this.movieClipPlayerMap.delete(movieClip);
        }
    }


    /**
     * MovieClip을 한 번만 재생하고 종료를 기다린다.
     *
     * 마지막 프레임까지 재생이 완료되면 Promise가 resolve된다.
     *
     * @param {createjs.MovieClip} movieClip
     * @returns {Promise<void>}
     */
    playOnce(movieClip) {
        let self = this;

        return new Promise(function (resolve) {
            self.play(movieClip, 0, 'end', [
                [
                    'end',
                    function () {
                        resolve();
                    },
                ],
            ]);
        });
    }

    /**
     * MovieClip의 특정 라벨을 찾아 내부 MovieClip을 한 번 재생한다.
     *
     * 지정한 라벨이 존재하지 않으면 즉시 종료된다.
     *
     * @param {createjs.MovieClip} movieClip
     * @param {string} labelName
     * @returns {Promise<void>}
     */
    playOnceLabelMC(movieClip, labelName) {
        let self = this;

        return new Promise(function (resolve) {

            if (!self.hasLabel(movieClip, labelName)) {
                console.log(`무비클립에 ${labelName} 라벨이 없음`);
                resolve();
                return;
            }

            movieClip.gotoAndStop(labelName);

            let childMovieClip = self.getChildAt(movieClip, 0);

            self.play(childMovieClip, 0, 'end', [
                [
                    'end',
                    function () {
                        resolve();
                    },
                ],
            ]);
        });
    }



    //-------------------------------------------------------- 입력 제어

    /**
     * Stage의 입력을 잠근다.
     *
     * ExportRoot의 마우스 입력을 비활성화하여
     * 모든 버튼 및 객체의 클릭을 막는다.
     */
    lock() {
        console.log('lock cc');

        this.exportRoot.mouseEnabled = false;
    }

    /**
     * Stage의 입력을 해제한다.
     *
     * ExportRoot의 마우스 입력을 활성화하여
     * 모든 버튼 및 객체의 클릭을 허용한다.
     */
    unlock() {
        console.log('unlock cc');

        this.exportRoot.mouseEnabled = true;
    }





    //-------------------------------------------------------- 객체 접근

    /**
     * ExportRoot를 반환한다.
     *
     * @returns {createjs.MovieClip}
     */
    getRoot() {
        return this.exportRoot;
    }

    /**
     * Adobe Animate Library를 반환한다.
     *
     * @returns {Object}
     */
    getLib() {
        return this.library;
    }

    /**
     * CreateJS Stage를 반환한다.
     *
     * @returns {createjs.Stage}
     */
    getStage() {
        return this.stage;
    }

    /**
     * Canvas 요소를 반환한다.
     *
     * @returns {HTMLCanvasElement}
     */
    getCanvas() {
        return this.canvas;
    }




    //-------------------------------------------------------- DisplayObject 검색

    /**
     * ExportRoot 또는 지정한 부모 객체에서
     * 이름으로 DisplayObject를 찾는다.
     *
     * @param {string} name 객체 이름
     * @param {createjs.Container} parent 검색을 시작할 부모 객체
     * @returns {createjs.DisplayObject|null}
     */
    get(name, parent) {

        if (!parent) {
            parent = this.exportRoot;
        }

        return parent.getChildByName(name);
    }

    /**
     * ExportRoot 또는 지정한 부모 객체를 기준으로
     * 이름에 해당하는 DisplayObject를 재귀적으로 검색한다.
     *
     * @param {string} name 찾을 객체 이름
     * @param {createjs.Container} parent 검색을 시작할 부모 객체
     * @returns {createjs.DisplayObject|null}
     */
    find(name, parent) {

        let target = parent;

        if (!target) {
            target = this.exportRoot;
        }

        let child = target.getChildByName(name);

        if (child) {
            return child;
        }

        let children = target.children;

        for (let displayObject of children) {

            if (!(displayObject instanceof createjs.MovieClip)) {
                continue;
            }

            let result = this.find(name, displayObject);

            if (result) {
                return result;
            }
        }

        return null;
    }


    /**
     * 이름 규칙(name_0, name_1, ...)을 갖는 MovieClip들을 모두 찾는다.
     *
     * @param {string} baseName
     * @param {createjs.Container} parent
     * @returns {Array<createjs.MovieClip>}
     */
    getMovieClipsByName(baseName, parent) {

        let movieClips = [];
        let index = 0;

        while (true) {

            let movieClip = this.find(baseName + '_' + index, parent);

            if (!movieClip) {
                break;
            }

            movieClips.push(movieClip);

            index++;
        }

        if (movieClips.length === 0) {
            console.warn(baseName + ' 무비클립을 찾을수 없음');
        }

        return movieClips;
    }

    /**
     * 지정한 인덱스의 자식 객체를 반환한다.
     *
     * @param {createjs.Container} container
     * @param {number} index
     * @returns {createjs.DisplayObject}
     */
    getChildAt(container, index) {
        return container.getChildAt(index);
    }

    /**
     * MovieClip에 지정한 라벨이 존재하는지 확인한다.
     *
     * @param {createjs.MovieClip} movieClip
     * @param {string} labelName
     * @returns {boolean}
     */
    hasLabel(movieClip, labelName) {

        return movieClip.labels.some(function (labelInfo) {
            return labelInfo.label === labelName;
        });
    }




    //-------------------------------------------------------- 충돌 및 좌표

    /**
     * DisplayObject의 nominalBounds를 기준으로 HitArea를 설정한다.
     *
     * HitArea는 실제 화면에 표시되지 않으며,
     * 마우스 이벤트 판정 영역으로만 사용된다.
     *
     * @param {createjs.DisplayObject} displayObject
     */
    setHitArea(displayObject) {
        let bounds = displayObject.nominalBounds;

        let hitArea = new createjs.Shape();

        hitArea.graphics
            .beginFill('#ff0000')
            .drawRect(
                bounds.x,
                bounds.y,
                bounds.width,
                bounds.height
            );

        displayObject.hitArea = hitArea;
    }

    /**
     * DisplayObject의 경계 영역(Bounds)을 반환한다.
     *
     * getBounds()가 없으면 nominalBounds를 대신 사용한다.
     *
     * @param {createjs.DisplayObject} displayObject
     * @returns {createjs.Rectangle}
     */
    getBound(displayObject) {
        let bounds = displayObject.getBounds();

        if (!bounds) {
            bounds = displayObject.nominalBounds;
        }

        return bounds;
    }

    /**
     * DisplayObject의 nominalBounds를 반환한다.
     *
     * @param {createjs.DisplayObject} displayObject
     * @returns {createjs.Rectangle}
     */
    getNominalBound(displayObject) {
        return displayObject.nominalBounds;
    }

    /**
     * 지정한 좌표가 DisplayObject 내부에 포함되는지 검사한다.
     *
     * 객체가 보이지 않거나(mouseEnabled=false 포함)
     * 입력이 비활성화된 경우에는 항상 false를 반환한다.
     *
     * @param {createjs.DisplayObject} displayObject
     * @param {number} stageX
     * @param {number} stageY
     * @returns {boolean}
     */
    hitTest(displayObject, stageX, stageY) {

        if (!displayObject.visible || !displayObject.mouseEnabled) {
            return false;
        }

        let localPoint = displayObject.globalToLocal(stageX, stageY);

        let bounds = this.getBound(displayObject);

        return (
            localPoint.x >= 0 &&
            localPoint.x <= bounds.width &&
            localPoint.y >= 0 &&
            localPoint.y <= bounds.height
        );
    }




    /**
     * 두 DisplayObject가 서로 겹치는지 검사한다.
     *
     * 각 객체의 전역 좌표를 계산한 후
     * 사각형 충돌(AABB) 방식으로 판정한다.
     *
     * @param {createjs.DisplayObject} displayObjectA
     * @param {createjs.DisplayObject} displayObjectB
     * @returns {boolean}
     */
    overlap(displayObjectA, displayObjectB) {
        let pointA = this.setupPoint(displayObjectA);
        let pointB = this.setupPoint(displayObjectB);

        if (pointA.topRight.y > pointB.bottomLeft.y) {
            return false;
        }

        if (pointA.bottomLeft.y < pointB.topRight.y) {
            return false;
        }

        if (pointA.topRight.x < pointB.bottomLeft.x) {
            return false;
        }

        if (pointA.bottomLeft.x > pointB.topRight.x) {
            return false;
        }

        return true;
    }

    /**
     * DisplayObject의 전역 좌표 기준 경계 정보를 계산한다.
     *
     * registrationPoint(regX, regY)를 고려하여
     * 좌상단 기준 좌표를 계산한 뒤,
     * 우상단(topRight)과 좌하단(bottomLeft) 좌표를 반환한다.
     *
     * @param {createjs.DisplayObject} displayObject
     * @returns {{
     *     topRight: {x:number, y:number},
     *     bottomLeft: {x:number, y:number}
     * }}
     */
    setupPoint(displayObject) {
        let bounds = this.getBound(displayObject);

        let localPoint = {
            x: displayObject.x - displayObject.regX,
            y: displayObject.y - displayObject.regY,
        };

        let globalPoint = displayObject.parent.localToGlobal(localPoint.x, localPoint.y);

        return {
            topRight: {
                x: globalPoint.x + bounds.width,
                y: globalPoint.y,
            },
            bottomLeft: {
                x: globalPoint.x,
                y: globalPoint.y + bounds.height,
            },
        };
    }




    //-------------------------------------------------------- UI 유틸리티

    /**
     * 버튼을 비활성화한다.
     *
     * 버튼을 반투명하게 표시하고
     * 마우스 입력을 받을 수 없도록 설정한다.
     *
     * @param {createjs.DisplayObject} button
     */
    disableButton(button) {
        button.alpha = 0.5;
        button.mouseEnabled = false;
    }

    /**
     * 버튼을 활성화한다.
     *
     * 버튼의 투명도를 원래대로 복원하고
     * 마우스 입력을 받을 수 있도록 설정한다.
     *
     * @param {createjs.DisplayObject} button
     */
    enableButton(button) {
        button.alpha = 1;
        button.mouseEnabled = true;
    }

    /**
     * 클릭한 DisplayObject가 지정한 이름의 객체인지 확인한다.
     *
     * 부모 객체를 따라 올라가며 이름을 검사하므로,
     * 자식 객체를 클릭한 경우에도 부모 MovieClip 이름으로 판별할 수 있다.
     *
     * @param {createjs.DisplayObject} displayObject
     * @param {string} targetName
     * @returns {boolean}
     */
    isClicked(displayObject, targetName) {

        if (displayObject.name === targetName) {
            return true;
        }

        let parent = displayObject.parent;

        while (parent) {

            if (parent.name === targetName) {
                return true;
            }

            parent = parent.parent;
        }

        return false;
    }

    /**
     * DisplayObject 배열을 왼쪽에서 오른쪽 순으로 정렬한다.
     *
     * x좌표를 우선 비교하고,
     * x좌표 차이가 5px 미만이면 y좌표를 기준으로 정렬한다.
     *
     * @param {Array<createjs.DisplayObject>} displayObjects
     */
    alignInX(displayObjects) {

        let currentX = 0;
        let nextX = 0;
        let currentY = 0;
        let nextY = 0;

        for (let currentIndex = 0; currentIndex < displayObjects.length; ++currentIndex) {

            for (let nextIndex = currentIndex + 1; nextIndex < displayObjects.length; ++nextIndex) {

                currentX = Math.floor(displayObjects[currentIndex].x);
                currentY = Math.floor(displayObjects[currentIndex].y);

                nextX = Math.floor(displayObjects[nextIndex].x);
                nextY = Math.floor(displayObjects[nextIndex].y);

                if (currentX > nextX) {

                    let temp = displayObjects[currentIndex];
                    displayObjects[currentIndex] = displayObjects[nextIndex];
                    displayObjects[nextIndex] = temp;
                }
                else if (
                    Math.abs(currentX - nextX) < 5 &&
                    currentY > nextY
                ) {

                    let temp = displayObjects[currentIndex];
                    displayObjects[currentIndex] = displayObjects[nextIndex];
                    displayObjects[nextIndex] = temp;
                }
            }
        }
    }

    /**
     * DisplayObject 배열을 위에서 아래 순으로 정렬한다.
     *
     * y좌표를 우선 비교하고,
     * y좌표 차이가 5px 미만이면 x좌표를 기준으로 정렬한다.
     *
     * @param {Array<createjs.DisplayObject>} displayObjects
     */
    alignInY(displayObjects) {

        let currentX = 0;
        let nextX = 0;
        let currentY = 0;
        let nextY = 0;

        for (let currentIndex = 0; currentIndex < displayObjects.length; ++currentIndex) {

            for (let nextIndex = currentIndex + 1; nextIndex < displayObjects.length; ++nextIndex) {

                currentX = Math.floor(displayObjects[currentIndex].x);
                currentY = Math.floor(displayObjects[currentIndex].y);

                nextX = Math.floor(displayObjects[nextIndex].x);
                nextY = Math.floor(displayObjects[nextIndex].y);

                if (currentY > nextY) {

                    let temp = displayObjects[currentIndex];
                    displayObjects[currentIndex] = displayObjects[nextIndex];
                    displayObjects[nextIndex] = temp;
                }
                else if (
                    Math.abs(currentY - nextY) < 5 &&
                    currentX > nextX
                ) {

                    let temp = displayObjects[currentIndex];
                    displayObjects[currentIndex] = displayObjects[nextIndex];
                    displayObjects[nextIndex] = temp;
                }
            }
        }
    }
}
CC.START = 'ccstart';
CC.READY_COMPLETE = 'ccreadycomplete';
CC.SCALE_UP = true;
/* class g {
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
        if (isIOSDevice()) o.map(e => {
            this.args.manifestSrc && (e.src = this.args.manifestSrc.concat("/", e.src))
        }), o.length > 0 ? i.loadManifest(o) : this.setupComplete(s);
        else {
            let e = [];
            o.map(t => {
                this.args.manifestSrc && (t.src = this.args.manifestSrc.concat("/", t.src)), -1 === t.src.indexOf(".mp3") ? e.push(t) : audioManager.add({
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
        if (this.lib = e, this.exportRoot = new e[this.args.stageContent], this.exportRoot.name = `exportRoot_${this.args.stageContent}`, this.stage = new e.Stage(this.canvas), l.Z.Touch.enable(this.stage, !0, !1), this.stage.enableMouseOver(), this.addGlobal(), this.canvas && g.SCALE_UP && ! function () {
            let e = new n.M().getDevice();
            return "mobile" === e.type || "tablet" === e.type
        }()) {
            let e = this.args.canvasSize.w,
                t = this.args.canvasSize.h;
            this.canvas.style.width = `${e}px`, this.canvas.style.height = `${t}px`, this.canvas.width = 2 * e, this.canvas.height = 2 * t, this.stage.scaleX = 2, this.stage.scaleY = 2
        }
        l.Z.Ticker.framerate = e.properties.fps, l.Z.Ticker.timingMode = l.Z.Ticker.TIMEOUT, l.Z.Ticker.interval = 30, l.Z.Ticker.addEventListener("tick", this.stage), this.stage.addChild(this.exportRoot), this.stage.tickEnabled = !1, dispatchMessage(window, {
            message: g.READY_COMPLETE,
            self: this
        }), this.args.autoplay && this.start()
    }
    start() {
        this.stage.tickEnabled = !0, dispatchMessage(window, {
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
        isIOSDevice() ? l.Z.Sound.play(e, {
            interrupt: l.Z.Sound.INTERRUPT_EARLY,
            loop: t,
            offset: i
        }) : audioManager.play(e)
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
            } else console.log(`무비클립에 ${t}라벨이 없음`), i()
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
        for (; ;) {
            let o = this.find(`${e}_${s}`, t);
            if (!o) break;
            i.push(o), s++
        }
        return 0 === i.length && console.warn(`${e} 무비클립을 찾을수 없음`), i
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
                i(Error(`${t} 스크립트 로드 실패`))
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
} (0, s._)(g, "START", "ccstart"), (0, s._)(g, "READY_COMPLETE", "ccreadycomplete"), (0, s._)(g, "SCALE_UP", !0); */
