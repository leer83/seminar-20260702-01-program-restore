/* ──────────────────────────────────────────┐
 * file name : common.js
 * description : COMMON 값 + UTIL 함수 모음
 * create date : 2026-07-16 13:44:47
 * creator : JGY
 * modify:
 * usage:
└────────────────────────────────────────── */

/* ──────────────────────────────────────────────────────
* COMMON 값 + UTIL 함수 모음
/* ────────────────────────────────────────────────────── */
const BASE_WIDTH = 1280;
const BASE_HEIGHT = 720;

window.bound = {
    x: 0,
    y: 0,
    scale: 1,
};
window.globalVolume = 1;
window.getZoomRate = function () {
    return window.bound.scale;
};


const EVENT_MESSAGE = 'MESSAGE';

/**
 * CustomEvent('MESSAGE')를 생성해서 dispatch하는 함수
 * @param {*} target
 * @param {*} detail
 */
function dispatchMessage(target, detail) {
    const event = new CustomEvent(EVENT_MESSAGE, {
        detail: detail,
    });

    target.dispatchEvent(event);
}


// Element의 Computed Style 값을 문자열로 반환
/*
function h(e, t) {
    return getComputedStyle(e).getPropertyValue(t)
}
*/
function getStyle(element, property) {
    return getComputedStyle(element).getPropertyValue(property);
}


// UAParser를 이용해 iOS(iPhone/iPad)인지 확인하는 함수
/* function d() {
    let e = new n.M().getDevice();
    return ("mobile" === e.type || "tablet" === e.type) && ("iPhone" === e.model || "iPad" === e.model)
} */
function isIOSDevice() {
    // const device = new UAParser().getDevice();
    const device = new n.M().getDevice();

    return (
        (device.type === 'mobile' || device.type === 'tablet') &&
        (device.model === 'iPhone' || device.model === 'iPad')
    );
}
