function webdriver(){
    return navigator.webdriver || Object.prototype.hasOwnProperty.call(navigator, "webdriver")
}
function webdriver_advance(){
    var i;
    const n = [
    "webdriver",
    "__webdriverFunc",
    "__lastWatirAlert",
    "__lastWatirConfirm",
    "__lastWatirPrompt",
    "_WEBDRIVER_ELEM_CACHE",
    "ChromeDriverw",
    "ClientUtils",
    "__utils__",
    "__nw_windows",
    "__nw_remove_all_listeners",
    "__nw_ondestruct",
    "__nw_removeOuterEventCB",
    "__nw_ondocumentcreated",
    "__nw_initwindow",
    "BrowserAutomationStudio_GetFrameIndex",
    "BrowserAutomationStudio_Open",
    "BrowserAutomationStudio_GetInternalBoundingRect",
    "BrowserAutomationStudio_ScrollToElement",
    "BrowserAutomationStudio_ScrollToCoordinates",
    "BrowserAutomationStudio_ScrollUp",
    "BrowserAutomationStudio_ScrollToCoordinatesNoResult",
    "BrowserAutomationStudio_FindElement",
    "BrowserAutomationStudio_Sleep",
    "browser_automation_studio_frame_find_result",
    "browser_automation_studio_eval",
    "browser_automation_studio_result",
    "browser_automation_studio_inspect_result",
    "BrowserAutomationStudio_RecaptchaSolved",
    "BrowserAutomationStudio_OriginalDate",
    "BrowserAutomationStudio_MatchAllIteration",
    "BrowserAutomationStudio_SetGeolocation",
    "BrowserAutomationStudio_GeolocationRestore"
]
    for (const x in n) {
        const c = n[x];
        if (window[c])
            return !![]
    }
    const r = [
    "__webdriver_script_fn",
    "__driver_evaluate",
    "__webdriver_evaluate",
    "__fxdriver_evaluate",
    "__driver_unwrapped",
    "__webdriver_unwrapped",
    "__fxdriver_unwrapped",
    "__webdriver_script_func",
    "__webdriver_script_function",
    "$cdc_asdjflasutopfhvcZLmcf",
    "$cdc_asdjflasutopfhvcZLmcfl_",
    "$chrome_asyncScriptInfo",
    "__$webdriverAsyncExecutor",
    "webdriver",
    "driver-evaluate",
    "webdriver-evaluate",
    "webdriverCommand",
    "webdriver-evaluate-response"
]
    for (const x in r) {
        const c = r[x];
        if (window.document[c])
            return !![]
    }
    for (const x in window.document)
        if (x.match(/\$[a-z]dc_/) && window.document[x].cache_)
            return !![];
    if (window.external && window["external"]["toString"]() && window.external["toString"]()["indexOf"]("Sequentum") != -1)
        return !![];
    let a;
    try {
        null[0]()
    } catch (x) {
        a = x
    }
    const o = [
    "phantomjs",
    "selenium",
    "triflejs",
    "specterjs",
    "slimerjs",
    "casperjs"
]
    for (const x of o)
        if (((i = a["stack"]) == null ? void 0 : i["toString"]()["toLowerCase"]())["indexOf"](x) > -1)
            return !![];
    return ![]
}
function selenium (){
    const t = Be;
    for (const n in window)
        if (/^([a-z]){3}_.*_(Array|Promise|Symbol|Proxy|JSON|Object)$/.test(n))
            return !![];
    return ["_Selenium_IDE_Recorder"in window, "callSelenium"in window, "_selenium"in window, "calledSelenium"in window, "__webdriver_script_fn"in document, "__driver_evaluate"in document, "__webdriver_evaluate"in document, "__selenium_evaluate" in document, "__fxdriver_evaluate"in document, "__driver_unwrapped"in document, "__webdriver_unwrapped"in document, "__selenium_unwrapped"in document, "__fxdriver_unwrapped"in document, "__webdriver_script_func"in document, "selenium-evaluate"in document, document["documentElement"]["getAttribute"]("selenium") !== null, document["documentElement"]["getAttribute"]("webdriver") !== null, document["documentElement"]["getAttribute"]("driver") !== null]["some"](n=>n)
}
function nightmareJs(){
    return ["__nightmare" in window, "nightmare" in window].some(n=>n)
}
function phantomJS(){
    return ["callPhantom"in window, "_phantom"in window, "Buffer"in window, "spawn"in window, "PhantomEmitter"in window, /PhantomJS/.test(navigator.userAgent)]["some"](n=>n)
}
function awesomium(){
    return ["awesomium"in window]["some"](n=>n)
}
function cef(){
    return ["RunPerfTest"in window]["some"](n=>n)
}
function cefsharp(){
    return ["CefSharp"in window]["some"](n=>n)
}
function coachjs(){
    return ["emit" in window]["some"](n=>n)
}
function fminer(){
    return ["fmget_targets" in window]["some"](n=>n)
}
function geb(){
    return ["geb"in window].some(t=>t)
}
function phantomas(){
    return ["__phantomas" in window]["some"](n=>n)
}
function rhino(){
    return ["spawn"in window]["some"](n=>n)
}
function webdriverio(){
    return ["wdioElectron"in window]["some"](n=>n)
}
function headlessChrome(){
    return ["domAutomation" in window, "domAutomationController" in window].some(n=>n)
}

function CDP() {
    let r = !1;
    const a = new window["Error"];
    return window["Object"]["defineProperty"](a, "stack", {
        configurable: !1,
        enumerable: !1,
        get: function() {
            return r = !0,
            ""
        }
    }),
    window["console"]["debug"](a), r
}

function DevTool() {
    return new Promise(e => {
        var code = `
            onmessage = function() {
                postMessage("before");
                debugger;
                postMessage("after");
            };
        `;
        const x = new Blob([code],{
            type: "application/javascript"
        })
          , s = URL["createObjectURL"](x)
          , d = new Worker(s);
        let u;
        d["onmessage"] = function(f) {
            if (f["data"] === "before")
                u = performance["now"](),
                setTimeout( () => {
                    e(!0),
                    d["terminate"](),
                    URL["revokeObjectURL"](s)
                }
                , 500);
            else if (f.data === "after") {
                const _ = performance["now"](), O = _ - u;
                e(O > 100),
                d["terminate"](),
                URL["revokeObjectURL"](s)
            }
        }
        ,
        d["postMessage"]("")
    }
    )
}