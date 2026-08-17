function eh(e,n){for(var t=0;t<n.length;t++){const r=n[t];if(typeof r!="string"&&!Array.isArray(r)){for(const l in r)if(l!=="default"&&!(l in e)){const a=Object.getOwnPropertyDescriptor(r,l);a&&Object.defineProperty(e,l,a.get?a:{enumerable:!0,get:()=>r[l]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const a of l)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(l){const a={};return l.integrity&&(a.integrity=l.integrity),l.referrerPolicy&&(a.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?a.credentials="include":l.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(l){if(l.ep)return;l.ep=!0;const a=t(l);fetch(l.href,a)}})();function nh(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Hu={exports:{}},Ol={},qu={exports:{}},q={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cs=Symbol.for("react.element"),th=Symbol.for("react.portal"),rh=Symbol.for("react.fragment"),sh=Symbol.for("react.strict_mode"),lh=Symbol.for("react.profiler"),ah=Symbol.for("react.provider"),ih=Symbol.for("react.context"),oh=Symbol.for("react.forward_ref"),ch=Symbol.for("react.suspense"),uh=Symbol.for("react.memo"),dh=Symbol.for("react.lazy"),Zo=Symbol.iterator;function fh(e){return e===null||typeof e!="object"?null:(e=Zo&&e[Zo]||e["@@iterator"],typeof e=="function"?e:null)}var Vu={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Wu=Object.assign,Qu={};function rr(e,n,t){this.props=e,this.context=n,this.refs=Qu,this.updater=t||Vu}rr.prototype.isReactComponent={};rr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};rr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ku(){}Ku.prototype=rr.prototype;function Ui(e,n,t){this.props=e,this.context=n,this.refs=Qu,this.updater=t||Vu}var Bi=Ui.prototype=new Ku;Bi.constructor=Ui;Wu(Bi,rr.prototype);Bi.isPureReactComponent=!0;var ec=Array.isArray,Gu=Object.prototype.hasOwnProperty,$i={current:null},Xu={key:!0,ref:!0,__self:!0,__source:!0};function Ju(e,n,t){var r,l={},a=null,i=null;if(n!=null)for(r in n.ref!==void 0&&(i=n.ref),n.key!==void 0&&(a=""+n.key),n)Gu.call(n,r)&&!Xu.hasOwnProperty(r)&&(l[r]=n[r]);var o=arguments.length-2;if(o===1)l.children=t;else if(1<o){for(var c=Array(o),u=0;u<o;u++)c[u]=arguments[u+2];l.children=c}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)l[r]===void 0&&(l[r]=o[r]);return{$$typeof:cs,type:e,key:a,ref:i,props:l,_owner:$i.current}}function mh(e,n){return{$$typeof:cs,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function Hi(e){return typeof e=="object"&&e!==null&&e.$$typeof===cs}function hh(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var nc=/\/+/g;function na(e,n){return typeof e=="object"&&e!==null&&e.key!=null?hh(""+e.key):n.toString(36)}function Ds(e,n,t,r,l){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(a){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case cs:case th:i=!0}}if(i)return i=e,l=l(i),e=r===""?"."+na(i,0):r,ec(l)?(t="",e!=null&&(t=e.replace(nc,"$&/")+"/"),Ds(l,n,t,"",function(u){return u})):l!=null&&(Hi(l)&&(l=mh(l,t+(!l.key||i&&i.key===l.key?"":(""+l.key).replace(nc,"$&/")+"/")+e)),n.push(l)),1;if(i=0,r=r===""?".":r+":",ec(e))for(var o=0;o<e.length;o++){a=e[o];var c=r+na(a,o);i+=Ds(a,n,t,c,l)}else if(c=fh(e),typeof c=="function")for(e=c.call(e),o=0;!(a=e.next()).done;)a=a.value,c=r+na(a,o++),i+=Ds(a,n,t,c,l);else if(a==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return i}function ws(e,n,t){if(e==null)return e;var r=[],l=0;return Ds(e,r,"","",function(a){return n.call(t,a,l++)}),r}function ph(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Oe={current:null},Is={transition:null},xh={ReactCurrentDispatcher:Oe,ReactCurrentBatchConfig:Is,ReactCurrentOwner:$i};function Yu(){throw Error("act(...) is not supported in production builds of React.")}q.Children={map:ws,forEach:function(e,n,t){ws(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return ws(e,function(){n++}),n},toArray:function(e){return ws(e,function(n){return n})||[]},only:function(e){if(!Hi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};q.Component=rr;q.Fragment=rh;q.Profiler=lh;q.PureComponent=Ui;q.StrictMode=sh;q.Suspense=ch;q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=xh;q.act=Yu;q.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Wu({},e.props),l=e.key,a=e.ref,i=e._owner;if(n!=null){if(n.ref!==void 0&&(a=n.ref,i=$i.current),n.key!==void 0&&(l=""+n.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(c in n)Gu.call(n,c)&&!Xu.hasOwnProperty(c)&&(r[c]=n[c]===void 0&&o!==void 0?o[c]:n[c])}var c=arguments.length-2;if(c===1)r.children=t;else if(1<c){o=Array(c);for(var u=0;u<c;u++)o[u]=arguments[u+2];r.children=o}return{$$typeof:cs,type:e.type,key:l,ref:a,props:r,_owner:i}};q.createContext=function(e){return e={$$typeof:ih,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:ah,_context:e},e.Consumer=e};q.createElement=Ju;q.createFactory=function(e){var n=Ju.bind(null,e);return n.type=e,n};q.createRef=function(){return{current:null}};q.forwardRef=function(e){return{$$typeof:oh,render:e}};q.isValidElement=Hi;q.lazy=function(e){return{$$typeof:dh,_payload:{_status:-1,_result:e},_init:ph}};q.memo=function(e,n){return{$$typeof:uh,type:e,compare:n===void 0?null:n}};q.startTransition=function(e){var n=Is.transition;Is.transition={};try{e()}finally{Is.transition=n}};q.unstable_act=Yu;q.useCallback=function(e,n){return Oe.current.useCallback(e,n)};q.useContext=function(e){return Oe.current.useContext(e)};q.useDebugValue=function(){};q.useDeferredValue=function(e){return Oe.current.useDeferredValue(e)};q.useEffect=function(e,n){return Oe.current.useEffect(e,n)};q.useId=function(){return Oe.current.useId()};q.useImperativeHandle=function(e,n,t){return Oe.current.useImperativeHandle(e,n,t)};q.useInsertionEffect=function(e,n){return Oe.current.useInsertionEffect(e,n)};q.useLayoutEffect=function(e,n){return Oe.current.useLayoutEffect(e,n)};q.useMemo=function(e,n){return Oe.current.useMemo(e,n)};q.useReducer=function(e,n,t){return Oe.current.useReducer(e,n,t)};q.useRef=function(e){return Oe.current.useRef(e)};q.useState=function(e){return Oe.current.useState(e)};q.useSyncExternalStore=function(e,n,t){return Oe.current.useSyncExternalStore(e,n,t)};q.useTransition=function(){return Oe.current.useTransition()};q.version="18.3.1";qu.exports=q;var j=qu.exports;const Zu=nh(j),gh=eh({__proto__:null,default:Zu},[j]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yh=j,vh=Symbol.for("react.element"),wh=Symbol.for("react.fragment"),jh=Object.prototype.hasOwnProperty,Nh=yh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,bh={key:!0,ref:!0,__self:!0,__source:!0};function ed(e,n,t){var r,l={},a=null,i=null;t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),n.ref!==void 0&&(i=n.ref);for(r in n)jh.call(n,r)&&!bh.hasOwnProperty(r)&&(l[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)l[r]===void 0&&(l[r]=n[r]);return{$$typeof:vh,type:e,key:a,ref:i,props:l,_owner:Nh.current}}Ol.Fragment=wh;Ol.jsx=ed;Ol.jsxs=ed;Hu.exports=Ol;var s=Hu.exports,nd={exports:{}},Ke={},td={exports:{}},rd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(L,F){var S=L.length;L.push(F);e:for(;0<S;){var M=S-1>>>1,I=L[M];if(0<l(I,F))L[M]=F,L[S]=I,S=M;else break e}}function t(L){return L.length===0?null:L[0]}function r(L){if(L.length===0)return null;var F=L[0],S=L.pop();if(S!==F){L[0]=S;e:for(var M=0,I=L.length,E=I>>>1;M<E;){var D=2*(M+1)-1,B=L[D],z=D+1,V=L[z];if(0>l(B,S))z<I&&0>l(V,B)?(L[M]=V,L[z]=S,M=z):(L[M]=B,L[D]=S,M=D);else if(z<I&&0>l(V,S))L[M]=V,L[z]=S,M=z;else break e}}return F}function l(L,F){var S=L.sortIndex-F.sortIndex;return S!==0?S:L.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var i=Date,o=i.now();e.unstable_now=function(){return i.now()-o}}var c=[],u=[],f=1,d=null,p=3,x=!1,y=!1,v=!1,N=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(L){for(var F=t(u);F!==null;){if(F.callback===null)r(u);else if(F.startTime<=L)r(u),F.sortIndex=F.expirationTime,n(c,F);else break;F=t(u)}}function b(L){if(v=!1,g(L),!y)if(t(c)!==null)y=!0,ae(k);else{var F=t(u);F!==null&&Te(b,F.startTime-L)}}function k(L,F){y=!1,v&&(v=!1,m(T),T=-1),x=!0;var S=p;try{for(g(F),d=t(c);d!==null&&(!(d.expirationTime>F)||L&&!J());){var M=d.callback;if(typeof M=="function"){d.callback=null,p=d.priorityLevel;var I=M(d.expirationTime<=F);F=e.unstable_now(),typeof I=="function"?d.callback=I:d===t(c)&&r(c),g(F)}else r(c);d=t(c)}if(d!==null)var E=!0;else{var D=t(u);D!==null&&Te(b,D.startTime-F),E=!1}return E}finally{d=null,p=S,x=!1}}var C=!1,O=null,T=-1,Q=5,P=-1;function J(){return!(e.unstable_now()-P<Q)}function je(){if(O!==null){var L=e.unstable_now();P=L;var F=!0;try{F=O(!0,L)}finally{F?Ce():(C=!1,O=null)}}else C=!1}var Ce;if(typeof h=="function")Ce=function(){h(je)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,$e=de.port2;de.port1.onmessage=je,Ce=function(){$e.postMessage(null)}}else Ce=function(){N(je,0)};function ae(L){O=L,C||(C=!0,Ce())}function Te(L,F){T=N(function(){L(e.unstable_now())},F)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(L){L.callback=null},e.unstable_continueExecution=function(){y||x||(y=!0,ae(k))},e.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Q=0<L?Math.floor(1e3/L):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return t(c)},e.unstable_next=function(L){switch(p){case 1:case 2:case 3:var F=3;break;default:F=p}var S=p;p=F;try{return L()}finally{p=S}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(L,F){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var S=p;p=L;try{return F()}finally{p=S}},e.unstable_scheduleCallback=function(L,F,S){var M=e.unstable_now();switch(typeof S=="object"&&S!==null?(S=S.delay,S=typeof S=="number"&&0<S?M+S:M):S=M,L){case 1:var I=-1;break;case 2:I=250;break;case 5:I=1073741823;break;case 4:I=1e4;break;default:I=5e3}return I=S+I,L={id:f++,callback:F,priorityLevel:L,startTime:S,expirationTime:I,sortIndex:-1},S>M?(L.sortIndex=S,n(u,L),t(c)===null&&L===t(u)&&(v?(m(T),T=-1):v=!0,Te(b,S-M))):(L.sortIndex=I,n(c,L),y||x||(y=!0,ae(k))),L},e.unstable_shouldYield=J,e.unstable_wrapCallback=function(L){var F=p;return function(){var S=p;p=F;try{return L.apply(this,arguments)}finally{p=S}}}})(rd);td.exports=rd;var kh=td.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sh=j,Qe=kh;function _(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var sd=new Set,Br={};function _t(e,n){Gt(e,n),Gt(e+"Capture",n)}function Gt(e,n){for(Br[e]=n,e=0;e<n.length;e++)sd.add(n[e])}var Cn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ua=Object.prototype.hasOwnProperty,_h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,tc={},rc={};function Eh(e){return Ua.call(rc,e)?!0:Ua.call(tc,e)?!1:_h.test(e)?rc[e]=!0:(tc[e]=!0,!1)}function Ch(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Ph(e,n,t,r){if(n===null||typeof n>"u"||Ch(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Le(e,n,t,r,l,a,i){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=a,this.removeEmptyString=i}var we={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){we[e]=new Le(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];we[n]=new Le(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){we[e]=new Le(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){we[e]=new Le(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){we[e]=new Le(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){we[e]=new Le(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){we[e]=new Le(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){we[e]=new Le(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){we[e]=new Le(e,5,!1,e.toLowerCase(),null,!1,!1)});var qi=/[\-:]([a-z])/g;function Vi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(qi,Vi);we[n]=new Le(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(qi,Vi);we[n]=new Le(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(qi,Vi);we[n]=new Le(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){we[e]=new Le(e,1,!1,e.toLowerCase(),null,!1,!1)});we.xlinkHref=new Le("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){we[e]=new Le(e,1,!1,e.toLowerCase(),null,!0,!0)});function Wi(e,n,t,r){var l=we.hasOwnProperty(n)?we[n]:null;(l!==null?l.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Ph(n,t,l,r)&&(t=null),r||l===null?Eh(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):l.mustUseProperty?e[l.propertyName]=t===null?l.type===3?!1:"":t:(n=l.attributeName,r=l.attributeNamespace,t===null?e.removeAttribute(n):(l=l.type,t=l===3||l===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var Tn=Sh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,js=Symbol.for("react.element"),Ot=Symbol.for("react.portal"),Lt=Symbol.for("react.fragment"),Qi=Symbol.for("react.strict_mode"),Ba=Symbol.for("react.profiler"),ld=Symbol.for("react.provider"),ad=Symbol.for("react.context"),Ki=Symbol.for("react.forward_ref"),$a=Symbol.for("react.suspense"),Ha=Symbol.for("react.suspense_list"),Gi=Symbol.for("react.memo"),Fn=Symbol.for("react.lazy"),id=Symbol.for("react.offscreen"),sc=Symbol.iterator;function mr(e){return e===null||typeof e!="object"?null:(e=sc&&e[sc]||e["@@iterator"],typeof e=="function"?e:null)}var se=Object.assign,ta;function _r(e){if(ta===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);ta=n&&n[1]||""}return`
`+ta+e}var ra=!1;function sa(e,n){if(!e||ra)return"";ra=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(u){var r=u}Reflect.construct(e,[],n)}else{try{n.call()}catch(u){r=u}e.call(n.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var l=u.stack.split(`
`),a=r.stack.split(`
`),i=l.length-1,o=a.length-1;1<=i&&0<=o&&l[i]!==a[o];)o--;for(;1<=i&&0<=o;i--,o--)if(l[i]!==a[o]){if(i!==1||o!==1)do if(i--,o--,0>o||l[i]!==a[o]){var c=`
`+l[i].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=i&&0<=o);break}}}finally{ra=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?_r(e):""}function Rh(e){switch(e.tag){case 5:return _r(e.type);case 16:return _r("Lazy");case 13:return _r("Suspense");case 19:return _r("SuspenseList");case 0:case 2:case 15:return e=sa(e.type,!1),e;case 11:return e=sa(e.type.render,!1),e;case 1:return e=sa(e.type,!0),e;default:return""}}function qa(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Lt:return"Fragment";case Ot:return"Portal";case Ba:return"Profiler";case Qi:return"StrictMode";case $a:return"Suspense";case Ha:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ad:return(e.displayName||"Context")+".Consumer";case ld:return(e._context.displayName||"Context")+".Provider";case Ki:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Gi:return n=e.displayName||null,n!==null?n:qa(e.type)||"Memo";case Fn:n=e._payload,e=e._init;try{return qa(e(n))}catch{}}return null}function Oh(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return qa(n);case 8:return n===Qi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Zn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function od(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Lh(e){var n=od(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var l=t.get,a=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(i){r=""+i,a.call(this,i)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ns(e){e._valueTracker||(e._valueTracker=Lh(e))}function cd(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=od(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function el(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Va(e,n){var t=n.checked;return se({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function lc(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Zn(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function ud(e,n){n=n.checked,n!=null&&Wi(e,"checked",n,!1)}function Wa(e,n){ud(e,n);var t=Zn(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Qa(e,n.type,t):n.hasOwnProperty("defaultValue")&&Qa(e,n.type,Zn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function ac(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Qa(e,n,t){(n!=="number"||el(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Er=Array.isArray;function Ht(e,n,t,r){if(e=e.options,n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Zn(t),n=null,l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function Ka(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(_(91));return se({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ic(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(_(92));if(Er(t)){if(1<t.length)throw Error(_(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Zn(t)}}function dd(e,n){var t=Zn(n.value),r=Zn(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function oc(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function fd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ga(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?fd(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var bs,md=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,l){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,l)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(bs=bs||document.createElement("div"),bs.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=bs.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function $r(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Rr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Th=["Webkit","ms","Moz","O"];Object.keys(Rr).forEach(function(e){Th.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Rr[n]=Rr[e]})});function hd(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Rr.hasOwnProperty(e)&&Rr[e]?(""+n).trim():n+"px"}function pd(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,l=hd(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,l):e[t]=l}}var Ah=se({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Xa(e,n){if(n){if(Ah[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(_(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(_(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(_(61))}if(n.style!=null&&typeof n.style!="object")throw Error(_(62))}}function Ja(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ya=null;function Xi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Za=null,qt=null,Vt=null;function cc(e){if(e=fs(e)){if(typeof Za!="function")throw Error(_(280));var n=e.stateNode;n&&(n=zl(n),Za(e.stateNode,e.type,n))}}function xd(e){qt?Vt?Vt.push(e):Vt=[e]:qt=e}function gd(){if(qt){var e=qt,n=Vt;if(Vt=qt=null,cc(e),n)for(e=0;e<n.length;e++)cc(n[e])}}function yd(e,n){return e(n)}function vd(){}var la=!1;function wd(e,n,t){if(la)return e(n,t);la=!0;try{return yd(e,n,t)}finally{la=!1,(qt!==null||Vt!==null)&&(vd(),gd())}}function Hr(e,n){var t=e.stateNode;if(t===null)return null;var r=zl(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(_(231,n,typeof t));return t}var ei=!1;if(Cn)try{var hr={};Object.defineProperty(hr,"passive",{get:function(){ei=!0}}),window.addEventListener("test",hr,hr),window.removeEventListener("test",hr,hr)}catch{ei=!1}function Mh(e,n,t,r,l,a,i,o,c){var u=Array.prototype.slice.call(arguments,3);try{n.apply(t,u)}catch(f){this.onError(f)}}var Or=!1,nl=null,tl=!1,ni=null,zh={onError:function(e){Or=!0,nl=e}};function Fh(e,n,t,r,l,a,i,o,c){Or=!1,nl=null,Mh.apply(zh,arguments)}function Dh(e,n,t,r,l,a,i,o,c){if(Fh.apply(this,arguments),Or){if(Or){var u=nl;Or=!1,nl=null}else throw Error(_(198));tl||(tl=!0,ni=u)}}function Et(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function jd(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function uc(e){if(Et(e)!==e)throw Error(_(188))}function Ih(e){var n=e.alternate;if(!n){if(n=Et(e),n===null)throw Error(_(188));return n!==e?null:e}for(var t=e,r=n;;){var l=t.return;if(l===null)break;var a=l.alternate;if(a===null){if(r=l.return,r!==null){t=r;continue}break}if(l.child===a.child){for(a=l.child;a;){if(a===t)return uc(l),e;if(a===r)return uc(l),n;a=a.sibling}throw Error(_(188))}if(t.return!==r.return)t=l,r=a;else{for(var i=!1,o=l.child;o;){if(o===t){i=!0,t=l,r=a;break}if(o===r){i=!0,r=l,t=a;break}o=o.sibling}if(!i){for(o=a.child;o;){if(o===t){i=!0,t=a,r=l;break}if(o===r){i=!0,r=a,t=l;break}o=o.sibling}if(!i)throw Error(_(189))}}if(t.alternate!==r)throw Error(_(190))}if(t.tag!==3)throw Error(_(188));return t.stateNode.current===t?e:n}function Nd(e){return e=Ih(e),e!==null?bd(e):null}function bd(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=bd(e);if(n!==null)return n;e=e.sibling}return null}var kd=Qe.unstable_scheduleCallback,dc=Qe.unstable_cancelCallback,Uh=Qe.unstable_shouldYield,Bh=Qe.unstable_requestPaint,oe=Qe.unstable_now,$h=Qe.unstable_getCurrentPriorityLevel,Ji=Qe.unstable_ImmediatePriority,Sd=Qe.unstable_UserBlockingPriority,rl=Qe.unstable_NormalPriority,Hh=Qe.unstable_LowPriority,_d=Qe.unstable_IdlePriority,Ll=null,xn=null;function qh(e){if(xn&&typeof xn.onCommitFiberRoot=="function")try{xn.onCommitFiberRoot(Ll,e,void 0,(e.current.flags&128)===128)}catch{}}var un=Math.clz32?Math.clz32:Qh,Vh=Math.log,Wh=Math.LN2;function Qh(e){return e>>>=0,e===0?32:31-(Vh(e)/Wh|0)|0}var ks=64,Ss=4194304;function Cr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function sl(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,l=e.suspendedLanes,a=e.pingedLanes,i=t&268435455;if(i!==0){var o=i&~l;o!==0?r=Cr(o):(a&=i,a!==0&&(r=Cr(a)))}else i=t&~l,i!==0?r=Cr(i):a!==0&&(r=Cr(a));if(r===0)return 0;if(n!==0&&n!==r&&!(n&l)&&(l=r&-r,a=n&-n,l>=a||l===16&&(a&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-un(n),l=1<<t,r|=e[t],n&=~l;return r}function Kh(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Gh(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,a=e.pendingLanes;0<a;){var i=31-un(a),o=1<<i,c=l[i];c===-1?(!(o&t)||o&r)&&(l[i]=Kh(o,n)):c<=n&&(e.expiredLanes|=o),a&=~o}}function ti(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ed(){var e=ks;return ks<<=1,!(ks&4194240)&&(ks=64),e}function aa(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function us(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-un(n),e[n]=t}function Xh(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var l=31-un(t),a=1<<l;n[l]=0,r[l]=-1,e[l]=-1,t&=~a}}function Yi(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-un(t),l=1<<r;l&n|e[r]&n&&(e[r]|=n),t&=~l}}var G=0;function Cd(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Pd,Zi,Rd,Od,Ld,ri=!1,_s=[],qn=null,Vn=null,Wn=null,qr=new Map,Vr=new Map,In=[],Jh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function fc(e,n){switch(e){case"focusin":case"focusout":qn=null;break;case"dragenter":case"dragleave":Vn=null;break;case"mouseover":case"mouseout":Wn=null;break;case"pointerover":case"pointerout":qr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Vr.delete(n.pointerId)}}function pr(e,n,t,r,l,a){return e===null||e.nativeEvent!==a?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:a,targetContainers:[l]},n!==null&&(n=fs(n),n!==null&&Zi(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function Yh(e,n,t,r,l){switch(n){case"focusin":return qn=pr(qn,e,n,t,r,l),!0;case"dragenter":return Vn=pr(Vn,e,n,t,r,l),!0;case"mouseover":return Wn=pr(Wn,e,n,t,r,l),!0;case"pointerover":var a=l.pointerId;return qr.set(a,pr(qr.get(a)||null,e,n,t,r,l)),!0;case"gotpointercapture":return a=l.pointerId,Vr.set(a,pr(Vr.get(a)||null,e,n,t,r,l)),!0}return!1}function Td(e){var n=ot(e.target);if(n!==null){var t=Et(n);if(t!==null){if(n=t.tag,n===13){if(n=jd(t),n!==null){e.blockedOn=n,Ld(e.priority,function(){Rd(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Us(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=si(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);Ya=r,t.target.dispatchEvent(r),Ya=null}else return n=fs(t),n!==null&&Zi(n),e.blockedOn=t,!1;n.shift()}return!0}function mc(e,n,t){Us(e)&&t.delete(n)}function Zh(){ri=!1,qn!==null&&Us(qn)&&(qn=null),Vn!==null&&Us(Vn)&&(Vn=null),Wn!==null&&Us(Wn)&&(Wn=null),qr.forEach(mc),Vr.forEach(mc)}function xr(e,n){e.blockedOn===n&&(e.blockedOn=null,ri||(ri=!0,Qe.unstable_scheduleCallback(Qe.unstable_NormalPriority,Zh)))}function Wr(e){function n(l){return xr(l,e)}if(0<_s.length){xr(_s[0],e);for(var t=1;t<_s.length;t++){var r=_s[t];r.blockedOn===e&&(r.blockedOn=null)}}for(qn!==null&&xr(qn,e),Vn!==null&&xr(Vn,e),Wn!==null&&xr(Wn,e),qr.forEach(n),Vr.forEach(n),t=0;t<In.length;t++)r=In[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<In.length&&(t=In[0],t.blockedOn===null);)Td(t),t.blockedOn===null&&In.shift()}var Wt=Tn.ReactCurrentBatchConfig,ll=!0;function ep(e,n,t,r){var l=G,a=Wt.transition;Wt.transition=null;try{G=1,eo(e,n,t,r)}finally{G=l,Wt.transition=a}}function np(e,n,t,r){var l=G,a=Wt.transition;Wt.transition=null;try{G=4,eo(e,n,t,r)}finally{G=l,Wt.transition=a}}function eo(e,n,t,r){if(ll){var l=si(e,n,t,r);if(l===null)xa(e,n,r,al,t),fc(e,r);else if(Yh(l,e,n,t,r))r.stopPropagation();else if(fc(e,r),n&4&&-1<Jh.indexOf(e)){for(;l!==null;){var a=fs(l);if(a!==null&&Pd(a),a=si(e,n,t,r),a===null&&xa(e,n,r,al,t),a===l)break;l=a}l!==null&&r.stopPropagation()}else xa(e,n,r,null,t)}}var al=null;function si(e,n,t,r){if(al=null,e=Xi(r),e=ot(e),e!==null)if(n=Et(e),n===null)e=null;else if(t=n.tag,t===13){if(e=jd(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return al=e,null}function Ad(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($h()){case Ji:return 1;case Sd:return 4;case rl:case Hh:return 16;case _d:return 536870912;default:return 16}default:return 16}}var Bn=null,no=null,Bs=null;function Md(){if(Bs)return Bs;var e,n=no,t=n.length,r,l="value"in Bn?Bn.value:Bn.textContent,a=l.length;for(e=0;e<t&&n[e]===l[e];e++);var i=t-e;for(r=1;r<=i&&n[t-r]===l[a-r];r++);return Bs=l.slice(e,1<r?1-r:void 0)}function $s(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Es(){return!0}function hc(){return!1}function Ge(e){function n(t,r,l,a,i){this._reactName=t,this._targetInst=l,this.type=r,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Es:hc,this.isPropagationStopped=hc,this}return se(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Es)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Es)},persist:function(){},isPersistent:Es}),n}var sr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},to=Ge(sr),ds=se({},sr,{view:0,detail:0}),tp=Ge(ds),ia,oa,gr,Tl=se({},ds,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ro,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==gr&&(gr&&e.type==="mousemove"?(ia=e.screenX-gr.screenX,oa=e.screenY-gr.screenY):oa=ia=0,gr=e),ia)},movementY:function(e){return"movementY"in e?e.movementY:oa}}),pc=Ge(Tl),rp=se({},Tl,{dataTransfer:0}),sp=Ge(rp),lp=se({},ds,{relatedTarget:0}),ca=Ge(lp),ap=se({},sr,{animationName:0,elapsedTime:0,pseudoElement:0}),ip=Ge(ap),op=se({},sr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),cp=Ge(op),up=se({},sr,{data:0}),xc=Ge(up),dp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},fp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hp(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=mp[e])?!!n[e]:!1}function ro(){return hp}var pp=se({},ds,{key:function(e){if(e.key){var n=dp[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=$s(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?fp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ro,charCode:function(e){return e.type==="keypress"?$s(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?$s(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),xp=Ge(pp),gp=se({},Tl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gc=Ge(gp),yp=se({},ds,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ro}),vp=Ge(yp),wp=se({},sr,{propertyName:0,elapsedTime:0,pseudoElement:0}),jp=Ge(wp),Np=se({},Tl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),bp=Ge(Np),kp=[9,13,27,32],so=Cn&&"CompositionEvent"in window,Lr=null;Cn&&"documentMode"in document&&(Lr=document.documentMode);var Sp=Cn&&"TextEvent"in window&&!Lr,zd=Cn&&(!so||Lr&&8<Lr&&11>=Lr),yc=" ",vc=!1;function Fd(e,n){switch(e){case"keyup":return kp.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Dd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Tt=!1;function _p(e,n){switch(e){case"compositionend":return Dd(n);case"keypress":return n.which!==32?null:(vc=!0,yc);case"textInput":return e=n.data,e===yc&&vc?null:e;default:return null}}function Ep(e,n){if(Tt)return e==="compositionend"||!so&&Fd(e,n)?(e=Md(),Bs=no=Bn=null,Tt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return zd&&n.locale!=="ko"?null:n.data;default:return null}}var Cp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Cp[e.type]:n==="textarea"}function Id(e,n,t,r){xd(r),n=il(n,"onChange"),0<n.length&&(t=new to("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Tr=null,Qr=null;function Pp(e){Xd(e,0)}function Al(e){var n=zt(e);if(cd(n))return e}function Rp(e,n){if(e==="change")return n}var Ud=!1;if(Cn){var ua;if(Cn){var da="oninput"in document;if(!da){var jc=document.createElement("div");jc.setAttribute("oninput","return;"),da=typeof jc.oninput=="function"}ua=da}else ua=!1;Ud=ua&&(!document.documentMode||9<document.documentMode)}function Nc(){Tr&&(Tr.detachEvent("onpropertychange",Bd),Qr=Tr=null)}function Bd(e){if(e.propertyName==="value"&&Al(Qr)){var n=[];Id(n,Qr,e,Xi(e)),wd(Pp,n)}}function Op(e,n,t){e==="focusin"?(Nc(),Tr=n,Qr=t,Tr.attachEvent("onpropertychange",Bd)):e==="focusout"&&Nc()}function Lp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Al(Qr)}function Tp(e,n){if(e==="click")return Al(n)}function Ap(e,n){if(e==="input"||e==="change")return Al(n)}function Mp(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var fn=typeof Object.is=="function"?Object.is:Mp;function Kr(e,n){if(fn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var l=t[r];if(!Ua.call(n,l)||!fn(e[l],n[l]))return!1}return!0}function bc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function kc(e,n){var t=bc(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=bc(t)}}function $d(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?$d(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Hd(){for(var e=window,n=el();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=el(e.document)}return n}function lo(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function zp(e){var n=Hd(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&$d(t.ownerDocument.documentElement,t)){if(r!==null&&lo(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=t.textContent.length,a=Math.min(r.start,l);r=r.end===void 0?a:Math.min(r.end,l),!e.extend&&a>r&&(l=r,r=a,a=l),l=kc(t,a);var i=kc(t,r);l&&i&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),a>r?(e.addRange(n),e.extend(i.node,i.offset)):(n.setEnd(i.node,i.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Fp=Cn&&"documentMode"in document&&11>=document.documentMode,At=null,li=null,Ar=null,ai=!1;function Sc(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ai||At==null||At!==el(r)||(r=At,"selectionStart"in r&&lo(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ar&&Kr(Ar,r)||(Ar=r,r=il(li,"onSelect"),0<r.length&&(n=new to("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=At)))}function Cs(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Mt={animationend:Cs("Animation","AnimationEnd"),animationiteration:Cs("Animation","AnimationIteration"),animationstart:Cs("Animation","AnimationStart"),transitionend:Cs("Transition","TransitionEnd")},fa={},qd={};Cn&&(qd=document.createElement("div").style,"AnimationEvent"in window||(delete Mt.animationend.animation,delete Mt.animationiteration.animation,delete Mt.animationstart.animation),"TransitionEvent"in window||delete Mt.transitionend.transition);function Ml(e){if(fa[e])return fa[e];if(!Mt[e])return e;var n=Mt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in qd)return fa[e]=n[t];return e}var Vd=Ml("animationend"),Wd=Ml("animationiteration"),Qd=Ml("animationstart"),Kd=Ml("transitionend"),Gd=new Map,_c="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function nt(e,n){Gd.set(e,n),_t(n,[e])}for(var ma=0;ma<_c.length;ma++){var ha=_c[ma],Dp=ha.toLowerCase(),Ip=ha[0].toUpperCase()+ha.slice(1);nt(Dp,"on"+Ip)}nt(Vd,"onAnimationEnd");nt(Wd,"onAnimationIteration");nt(Qd,"onAnimationStart");nt("dblclick","onDoubleClick");nt("focusin","onFocus");nt("focusout","onBlur");nt(Kd,"onTransitionEnd");Gt("onMouseEnter",["mouseout","mouseover"]);Gt("onMouseLeave",["mouseout","mouseover"]);Gt("onPointerEnter",["pointerout","pointerover"]);Gt("onPointerLeave",["pointerout","pointerover"]);_t("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_t("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_t("onBeforeInput",["compositionend","keypress","textInput","paste"]);_t("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_t("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_t("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Up=new Set("cancel close invalid load scroll toggle".split(" ").concat(Pr));function Ec(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Dh(r,n,void 0,e),e.currentTarget=null}function Xd(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],l=r.event;r=r.listeners;e:{var a=void 0;if(n)for(var i=r.length-1;0<=i;i--){var o=r[i],c=o.instance,u=o.currentTarget;if(o=o.listener,c!==a&&l.isPropagationStopped())break e;Ec(l,o,u),a=c}else for(i=0;i<r.length;i++){if(o=r[i],c=o.instance,u=o.currentTarget,o=o.listener,c!==a&&l.isPropagationStopped())break e;Ec(l,o,u),a=c}}}if(tl)throw e=ni,tl=!1,ni=null,e}function Y(e,n){var t=n[di];t===void 0&&(t=n[di]=new Set);var r=e+"__bubble";t.has(r)||(Jd(n,e,2,!1),t.add(r))}function pa(e,n,t){var r=0;n&&(r|=4),Jd(t,e,r,n)}var Ps="_reactListening"+Math.random().toString(36).slice(2);function Gr(e){if(!e[Ps]){e[Ps]=!0,sd.forEach(function(t){t!=="selectionchange"&&(Up.has(t)||pa(t,!1,e),pa(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ps]||(n[Ps]=!0,pa("selectionchange",!1,n))}}function Jd(e,n,t,r){switch(Ad(n)){case 1:var l=ep;break;case 4:l=np;break;default:l=eo}t=l.bind(null,n,t,e),l=void 0,!ei||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):l!==void 0?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function xa(e,n,t,r,l){var a=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var o=r.stateNode.containerInfo;if(o===l||o.nodeType===8&&o.parentNode===l)break;if(i===4)for(i=r.return;i!==null;){var c=i.tag;if((c===3||c===4)&&(c=i.stateNode.containerInfo,c===l||c.nodeType===8&&c.parentNode===l))return;i=i.return}for(;o!==null;){if(i=ot(o),i===null)return;if(c=i.tag,c===5||c===6){r=a=i;continue e}o=o.parentNode}}r=r.return}wd(function(){var u=a,f=Xi(t),d=[];e:{var p=Gd.get(e);if(p!==void 0){var x=to,y=e;switch(e){case"keypress":if($s(t)===0)break e;case"keydown":case"keyup":x=xp;break;case"focusin":y="focus",x=ca;break;case"focusout":y="blur",x=ca;break;case"beforeblur":case"afterblur":x=ca;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=pc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=sp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=vp;break;case Vd:case Wd:case Qd:x=ip;break;case Kd:x=jp;break;case"scroll":x=tp;break;case"wheel":x=bp;break;case"copy":case"cut":case"paste":x=cp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=gc}var v=(n&4)!==0,N=!v&&e==="scroll",m=v?p!==null?p+"Capture":null:p;v=[];for(var h=u,g;h!==null;){g=h;var b=g.stateNode;if(g.tag===5&&b!==null&&(g=b,m!==null&&(b=Hr(h,m),b!=null&&v.push(Xr(h,b,g)))),N)break;h=h.return}0<v.length&&(p=new x(p,y,null,t,f),d.push({event:p,listeners:v}))}}if(!(n&7)){e:{if(p=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",p&&t!==Ya&&(y=t.relatedTarget||t.fromElement)&&(ot(y)||y[Pn]))break e;if((x||p)&&(p=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,x?(y=t.relatedTarget||t.toElement,x=u,y=y?ot(y):null,y!==null&&(N=Et(y),y!==N||y.tag!==5&&y.tag!==6)&&(y=null)):(x=null,y=u),x!==y)){if(v=pc,b="onMouseLeave",m="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(v=gc,b="onPointerLeave",m="onPointerEnter",h="pointer"),N=x==null?p:zt(x),g=y==null?p:zt(y),p=new v(b,h+"leave",x,t,f),p.target=N,p.relatedTarget=g,b=null,ot(f)===u&&(v=new v(m,h+"enter",y,t,f),v.target=g,v.relatedTarget=N,b=v),N=b,x&&y)n:{for(v=x,m=y,h=0,g=v;g;g=Pt(g))h++;for(g=0,b=m;b;b=Pt(b))g++;for(;0<h-g;)v=Pt(v),h--;for(;0<g-h;)m=Pt(m),g--;for(;h--;){if(v===m||m!==null&&v===m.alternate)break n;v=Pt(v),m=Pt(m)}v=null}else v=null;x!==null&&Cc(d,p,x,v,!1),y!==null&&N!==null&&Cc(d,N,y,v,!0)}}e:{if(p=u?zt(u):window,x=p.nodeName&&p.nodeName.toLowerCase(),x==="select"||x==="input"&&p.type==="file")var k=Rp;else if(wc(p))if(Ud)k=Ap;else{k=Lp;var C=Op}else(x=p.nodeName)&&x.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(k=Tp);if(k&&(k=k(e,u))){Id(d,k,t,f);break e}C&&C(e,p,u),e==="focusout"&&(C=p._wrapperState)&&C.controlled&&p.type==="number"&&Qa(p,"number",p.value)}switch(C=u?zt(u):window,e){case"focusin":(wc(C)||C.contentEditable==="true")&&(At=C,li=u,Ar=null);break;case"focusout":Ar=li=At=null;break;case"mousedown":ai=!0;break;case"contextmenu":case"mouseup":case"dragend":ai=!1,Sc(d,t,f);break;case"selectionchange":if(Fp)break;case"keydown":case"keyup":Sc(d,t,f)}var O;if(so)e:{switch(e){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else Tt?Fd(e,t)&&(T="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(T="onCompositionStart");T&&(zd&&t.locale!=="ko"&&(Tt||T!=="onCompositionStart"?T==="onCompositionEnd"&&Tt&&(O=Md()):(Bn=f,no="value"in Bn?Bn.value:Bn.textContent,Tt=!0)),C=il(u,T),0<C.length&&(T=new xc(T,e,null,t,f),d.push({event:T,listeners:C}),O?T.data=O:(O=Dd(t),O!==null&&(T.data=O)))),(O=Sp?_p(e,t):Ep(e,t))&&(u=il(u,"onBeforeInput"),0<u.length&&(f=new xc("onBeforeInput","beforeinput",null,t,f),d.push({event:f,listeners:u}),f.data=O))}Xd(d,n)})}function Xr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function il(e,n){for(var t=n+"Capture",r=[];e!==null;){var l=e,a=l.stateNode;l.tag===5&&a!==null&&(l=a,a=Hr(e,t),a!=null&&r.unshift(Xr(e,a,l)),a=Hr(e,n),a!=null&&r.push(Xr(e,a,l))),e=e.return}return r}function Pt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Cc(e,n,t,r,l){for(var a=n._reactName,i=[];t!==null&&t!==r;){var o=t,c=o.alternate,u=o.stateNode;if(c!==null&&c===r)break;o.tag===5&&u!==null&&(o=u,l?(c=Hr(t,a),c!=null&&i.unshift(Xr(t,c,o))):l||(c=Hr(t,a),c!=null&&i.push(Xr(t,c,o)))),t=t.return}i.length!==0&&e.push({event:n,listeners:i})}var Bp=/\r\n?/g,$p=/\u0000|\uFFFD/g;function Pc(e){return(typeof e=="string"?e:""+e).replace(Bp,`
`).replace($p,"")}function Rs(e,n,t){if(n=Pc(n),Pc(e)!==n&&t)throw Error(_(425))}function ol(){}var ii=null,oi=null;function ci(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ui=typeof setTimeout=="function"?setTimeout:void 0,Hp=typeof clearTimeout=="function"?clearTimeout:void 0,Rc=typeof Promise=="function"?Promise:void 0,qp=typeof queueMicrotask=="function"?queueMicrotask:typeof Rc<"u"?function(e){return Rc.resolve(null).then(e).catch(Vp)}:ui;function Vp(e){setTimeout(function(){throw e})}function ga(e,n){var t=n,r=0;do{var l=t.nextSibling;if(e.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(r===0){e.removeChild(l),Wr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=l}while(t);Wr(n)}function Qn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function Oc(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var lr=Math.random().toString(36).slice(2),pn="__reactFiber$"+lr,Jr="__reactProps$"+lr,Pn="__reactContainer$"+lr,di="__reactEvents$"+lr,Wp="__reactListeners$"+lr,Qp="__reactHandles$"+lr;function ot(e){var n=e[pn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Pn]||t[pn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Oc(e);e!==null;){if(t=e[pn])return t;e=Oc(e)}return n}e=t,t=e.parentNode}return null}function fs(e){return e=e[pn]||e[Pn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function zt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(_(33))}function zl(e){return e[Jr]||null}var fi=[],Ft=-1;function tt(e){return{current:e}}function Z(e){0>Ft||(e.current=fi[Ft],fi[Ft]=null,Ft--)}function X(e,n){Ft++,fi[Ft]=e.current,e.current=n}var et={},Ee=tt(et),Fe=tt(!1),gt=et;function Xt(e,n){var t=e.type.contextTypes;if(!t)return et;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var l={},a;for(a in t)l[a]=n[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=l),l}function De(e){return e=e.childContextTypes,e!=null}function cl(){Z(Fe),Z(Ee)}function Lc(e,n,t){if(Ee.current!==et)throw Error(_(168));X(Ee,n),X(Fe,t)}function Yd(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var l in r)if(!(l in n))throw Error(_(108,Oh(e)||"Unknown",l));return se({},t,r)}function ul(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||et,gt=Ee.current,X(Ee,e),X(Fe,Fe.current),!0}function Tc(e,n,t){var r=e.stateNode;if(!r)throw Error(_(169));t?(e=Yd(e,n,gt),r.__reactInternalMemoizedMergedChildContext=e,Z(Fe),Z(Ee),X(Ee,e)):Z(Fe),X(Fe,t)}var bn=null,Fl=!1,ya=!1;function Zd(e){bn===null?bn=[e]:bn.push(e)}function Kp(e){Fl=!0,Zd(e)}function rt(){if(!ya&&bn!==null){ya=!0;var e=0,n=G;try{var t=bn;for(G=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}bn=null,Fl=!1}catch(l){throw bn!==null&&(bn=bn.slice(e+1)),kd(Ji,rt),l}finally{G=n,ya=!1}}return null}var Dt=[],It=0,dl=null,fl=0,Je=[],Ye=0,yt=null,kn=1,Sn="";function at(e,n){Dt[It++]=fl,Dt[It++]=dl,dl=e,fl=n}function ef(e,n,t){Je[Ye++]=kn,Je[Ye++]=Sn,Je[Ye++]=yt,yt=e;var r=kn;e=Sn;var l=32-un(r)-1;r&=~(1<<l),t+=1;var a=32-un(n)+l;if(30<a){var i=l-l%5;a=(r&(1<<i)-1).toString(32),r>>=i,l-=i,kn=1<<32-un(n)+l|t<<l|r,Sn=a+e}else kn=1<<a|t<<l|r,Sn=e}function ao(e){e.return!==null&&(at(e,1),ef(e,1,0))}function io(e){for(;e===dl;)dl=Dt[--It],Dt[It]=null,fl=Dt[--It],Dt[It]=null;for(;e===yt;)yt=Je[--Ye],Je[Ye]=null,Sn=Je[--Ye],Je[Ye]=null,kn=Je[--Ye],Je[Ye]=null}var We=null,Ve=null,ne=!1,cn=null;function nf(e,n){var t=Ze(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function Ac(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,We=e,Ve=Qn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,We=e,Ve=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=yt!==null?{id:kn,overflow:Sn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Ze(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,We=e,Ve=null,!0):!1;default:return!1}}function mi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function hi(e){if(ne){var n=Ve;if(n){var t=n;if(!Ac(e,n)){if(mi(e))throw Error(_(418));n=Qn(t.nextSibling);var r=We;n&&Ac(e,n)?nf(r,t):(e.flags=e.flags&-4097|2,ne=!1,We=e)}}else{if(mi(e))throw Error(_(418));e.flags=e.flags&-4097|2,ne=!1,We=e}}}function Mc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;We=e}function Os(e){if(e!==We)return!1;if(!ne)return Mc(e),ne=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!ci(e.type,e.memoizedProps)),n&&(n=Ve)){if(mi(e))throw tf(),Error(_(418));for(;n;)nf(e,n),n=Qn(n.nextSibling)}if(Mc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){Ve=Qn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}Ve=null}}else Ve=We?Qn(e.stateNode.nextSibling):null;return!0}function tf(){for(var e=Ve;e;)e=Qn(e.nextSibling)}function Jt(){Ve=We=null,ne=!1}function oo(e){cn===null?cn=[e]:cn.push(e)}var Gp=Tn.ReactCurrentBatchConfig;function yr(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(_(309));var r=t.stateNode}if(!r)throw Error(_(147,e));var l=r,a=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===a?n.ref:(n=function(i){var o=l.refs;i===null?delete o[a]:o[a]=i},n._stringRef=a,n)}if(typeof e!="string")throw Error(_(284));if(!t._owner)throw Error(_(290,e))}return e}function Ls(e,n){throw e=Object.prototype.toString.call(n),Error(_(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function zc(e){var n=e._init;return n(e._payload)}function rf(e){function n(m,h){if(e){var g=m.deletions;g===null?(m.deletions=[h],m.flags|=16):g.push(h)}}function t(m,h){if(!e)return null;for(;h!==null;)n(m,h),h=h.sibling;return null}function r(m,h){for(m=new Map;h!==null;)h.key!==null?m.set(h.key,h):m.set(h.index,h),h=h.sibling;return m}function l(m,h){return m=Jn(m,h),m.index=0,m.sibling=null,m}function a(m,h,g){return m.index=g,e?(g=m.alternate,g!==null?(g=g.index,g<h?(m.flags|=2,h):g):(m.flags|=2,h)):(m.flags|=1048576,h)}function i(m){return e&&m.alternate===null&&(m.flags|=2),m}function o(m,h,g,b){return h===null||h.tag!==6?(h=Sa(g,m.mode,b),h.return=m,h):(h=l(h,g),h.return=m,h)}function c(m,h,g,b){var k=g.type;return k===Lt?f(m,h,g.props.children,b,g.key):h!==null&&(h.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Fn&&zc(k)===h.type)?(b=l(h,g.props),b.ref=yr(m,h,g),b.return=m,b):(b=Gs(g.type,g.key,g.props,null,m.mode,b),b.ref=yr(m,h,g),b.return=m,b)}function u(m,h,g,b){return h===null||h.tag!==4||h.stateNode.containerInfo!==g.containerInfo||h.stateNode.implementation!==g.implementation?(h=_a(g,m.mode,b),h.return=m,h):(h=l(h,g.children||[]),h.return=m,h)}function f(m,h,g,b,k){return h===null||h.tag!==7?(h=mt(g,m.mode,b,k),h.return=m,h):(h=l(h,g),h.return=m,h)}function d(m,h,g){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Sa(""+h,m.mode,g),h.return=m,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case js:return g=Gs(h.type,h.key,h.props,null,m.mode,g),g.ref=yr(m,null,h),g.return=m,g;case Ot:return h=_a(h,m.mode,g),h.return=m,h;case Fn:var b=h._init;return d(m,b(h._payload),g)}if(Er(h)||mr(h))return h=mt(h,m.mode,g,null),h.return=m,h;Ls(m,h)}return null}function p(m,h,g,b){var k=h!==null?h.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return k!==null?null:o(m,h,""+g,b);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case js:return g.key===k?c(m,h,g,b):null;case Ot:return g.key===k?u(m,h,g,b):null;case Fn:return k=g._init,p(m,h,k(g._payload),b)}if(Er(g)||mr(g))return k!==null?null:f(m,h,g,b,null);Ls(m,g)}return null}function x(m,h,g,b,k){if(typeof b=="string"&&b!==""||typeof b=="number")return m=m.get(g)||null,o(h,m,""+b,k);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case js:return m=m.get(b.key===null?g:b.key)||null,c(h,m,b,k);case Ot:return m=m.get(b.key===null?g:b.key)||null,u(h,m,b,k);case Fn:var C=b._init;return x(m,h,g,C(b._payload),k)}if(Er(b)||mr(b))return m=m.get(g)||null,f(h,m,b,k,null);Ls(h,b)}return null}function y(m,h,g,b){for(var k=null,C=null,O=h,T=h=0,Q=null;O!==null&&T<g.length;T++){O.index>T?(Q=O,O=null):Q=O.sibling;var P=p(m,O,g[T],b);if(P===null){O===null&&(O=Q);break}e&&O&&P.alternate===null&&n(m,O),h=a(P,h,T),C===null?k=P:C.sibling=P,C=P,O=Q}if(T===g.length)return t(m,O),ne&&at(m,T),k;if(O===null){for(;T<g.length;T++)O=d(m,g[T],b),O!==null&&(h=a(O,h,T),C===null?k=O:C.sibling=O,C=O);return ne&&at(m,T),k}for(O=r(m,O);T<g.length;T++)Q=x(O,m,T,g[T],b),Q!==null&&(e&&Q.alternate!==null&&O.delete(Q.key===null?T:Q.key),h=a(Q,h,T),C===null?k=Q:C.sibling=Q,C=Q);return e&&O.forEach(function(J){return n(m,J)}),ne&&at(m,T),k}function v(m,h,g,b){var k=mr(g);if(typeof k!="function")throw Error(_(150));if(g=k.call(g),g==null)throw Error(_(151));for(var C=k=null,O=h,T=h=0,Q=null,P=g.next();O!==null&&!P.done;T++,P=g.next()){O.index>T?(Q=O,O=null):Q=O.sibling;var J=p(m,O,P.value,b);if(J===null){O===null&&(O=Q);break}e&&O&&J.alternate===null&&n(m,O),h=a(J,h,T),C===null?k=J:C.sibling=J,C=J,O=Q}if(P.done)return t(m,O),ne&&at(m,T),k;if(O===null){for(;!P.done;T++,P=g.next())P=d(m,P.value,b),P!==null&&(h=a(P,h,T),C===null?k=P:C.sibling=P,C=P);return ne&&at(m,T),k}for(O=r(m,O);!P.done;T++,P=g.next())P=x(O,m,T,P.value,b),P!==null&&(e&&P.alternate!==null&&O.delete(P.key===null?T:P.key),h=a(P,h,T),C===null?k=P:C.sibling=P,C=P);return e&&O.forEach(function(je){return n(m,je)}),ne&&at(m,T),k}function N(m,h,g,b){if(typeof g=="object"&&g!==null&&g.type===Lt&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case js:e:{for(var k=g.key,C=h;C!==null;){if(C.key===k){if(k=g.type,k===Lt){if(C.tag===7){t(m,C.sibling),h=l(C,g.props.children),h.return=m,m=h;break e}}else if(C.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Fn&&zc(k)===C.type){t(m,C.sibling),h=l(C,g.props),h.ref=yr(m,C,g),h.return=m,m=h;break e}t(m,C);break}else n(m,C);C=C.sibling}g.type===Lt?(h=mt(g.props.children,m.mode,b,g.key),h.return=m,m=h):(b=Gs(g.type,g.key,g.props,null,m.mode,b),b.ref=yr(m,h,g),b.return=m,m=b)}return i(m);case Ot:e:{for(C=g.key;h!==null;){if(h.key===C)if(h.tag===4&&h.stateNode.containerInfo===g.containerInfo&&h.stateNode.implementation===g.implementation){t(m,h.sibling),h=l(h,g.children||[]),h.return=m,m=h;break e}else{t(m,h);break}else n(m,h);h=h.sibling}h=_a(g,m.mode,b),h.return=m,m=h}return i(m);case Fn:return C=g._init,N(m,h,C(g._payload),b)}if(Er(g))return y(m,h,g,b);if(mr(g))return v(m,h,g,b);Ls(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,h!==null&&h.tag===6?(t(m,h.sibling),h=l(h,g),h.return=m,m=h):(t(m,h),h=Sa(g,m.mode,b),h.return=m,m=h),i(m)):t(m,h)}return N}var Yt=rf(!0),sf=rf(!1),ml=tt(null),hl=null,Ut=null,co=null;function uo(){co=Ut=hl=null}function fo(e){var n=ml.current;Z(ml),e._currentValue=n}function pi(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Qt(e,n){hl=e,co=Ut=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(ze=!0),e.firstContext=null)}function tn(e){var n=e._currentValue;if(co!==e)if(e={context:e,memoizedValue:n,next:null},Ut===null){if(hl===null)throw Error(_(308));Ut=e,hl.dependencies={lanes:0,firstContext:e}}else Ut=Ut.next=e;return n}var ct=null;function mo(e){ct===null?ct=[e]:ct.push(e)}function lf(e,n,t,r){var l=n.interleaved;return l===null?(t.next=t,mo(n)):(t.next=l.next,l.next=t),n.interleaved=t,Rn(e,r)}function Rn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Dn=!1;function ho(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function af(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function _n(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Kn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,Rn(e,t)}return l=r.interleaved,l===null?(n.next=n,mo(r)):(n.next=l.next,l.next=n),r.interleaved=n,Rn(e,t)}function Hs(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Yi(e,t)}}function Fc(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var l=null,a=null;if(t=t.firstBaseUpdate,t!==null){do{var i={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};a===null?l=a=i:a=a.next=i,t=t.next}while(t!==null);a===null?l=a=n:a=a.next=n}else l=a=n;t={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function pl(e,n,t,r){var l=e.updateQueue;Dn=!1;var a=l.firstBaseUpdate,i=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var c=o,u=c.next;c.next=null,i===null?a=u:i.next=u,i=c;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==i&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=c))}if(a!==null){var d=l.baseState;i=0,f=u=c=null,o=a;do{var p=o.lane,x=o.eventTime;if((r&p)===p){f!==null&&(f=f.next={eventTime:x,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var y=e,v=o;switch(p=n,x=t,v.tag){case 1:if(y=v.payload,typeof y=="function"){d=y.call(x,d,p);break e}d=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=v.payload,p=typeof y=="function"?y.call(x,d,p):y,p==null)break e;d=se({},d,p);break e;case 2:Dn=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,p=l.effects,p===null?l.effects=[o]:p.push(o))}else x={eventTime:x,lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=x,c=d):f=f.next=x,i|=p;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;p=o,o=p.next,p.next=null,l.lastBaseUpdate=p,l.shared.pending=null}}while(!0);if(f===null&&(c=d),l.baseState=c,l.firstBaseUpdate=u,l.lastBaseUpdate=f,n=l.shared.interleaved,n!==null){l=n;do i|=l.lane,l=l.next;while(l!==n)}else a===null&&(l.shared.lanes=0);wt|=i,e.lanes=i,e.memoizedState=d}}function Dc(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],l=r.callback;if(l!==null){if(r.callback=null,r=t,typeof l!="function")throw Error(_(191,l));l.call(r)}}}var ms={},gn=tt(ms),Yr=tt(ms),Zr=tt(ms);function ut(e){if(e===ms)throw Error(_(174));return e}function po(e,n){switch(X(Zr,n),X(Yr,e),X(gn,ms),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Ga(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Ga(n,e)}Z(gn),X(gn,n)}function Zt(){Z(gn),Z(Yr),Z(Zr)}function of(e){ut(Zr.current);var n=ut(gn.current),t=Ga(n,e.type);n!==t&&(X(Yr,e),X(gn,t))}function xo(e){Yr.current===e&&(Z(gn),Z(Yr))}var te=tt(0);function xl(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var va=[];function go(){for(var e=0;e<va.length;e++)va[e]._workInProgressVersionPrimary=null;va.length=0}var qs=Tn.ReactCurrentDispatcher,wa=Tn.ReactCurrentBatchConfig,vt=0,re=null,fe=null,he=null,gl=!1,Mr=!1,es=0,Xp=0;function Ne(){throw Error(_(321))}function yo(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!fn(e[t],n[t]))return!1;return!0}function vo(e,n,t,r,l,a){if(vt=a,re=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,qs.current=e===null||e.memoizedState===null?ex:nx,e=t(r,l),Mr){a=0;do{if(Mr=!1,es=0,25<=a)throw Error(_(301));a+=1,he=fe=null,n.updateQueue=null,qs.current=tx,e=t(r,l)}while(Mr)}if(qs.current=yl,n=fe!==null&&fe.next!==null,vt=0,he=fe=re=null,gl=!1,n)throw Error(_(300));return e}function wo(){var e=es!==0;return es=0,e}function hn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return he===null?re.memoizedState=he=e:he=he.next=e,he}function rn(){if(fe===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=fe.next;var n=he===null?re.memoizedState:he.next;if(n!==null)he=n,fe=e;else{if(e===null)throw Error(_(310));fe=e,e={memoizedState:fe.memoizedState,baseState:fe.baseState,baseQueue:fe.baseQueue,queue:fe.queue,next:null},he===null?re.memoizedState=he=e:he=he.next=e}return he}function ns(e,n){return typeof n=="function"?n(e):n}function ja(e){var n=rn(),t=n.queue;if(t===null)throw Error(_(311));t.lastRenderedReducer=e;var r=fe,l=r.baseQueue,a=t.pending;if(a!==null){if(l!==null){var i=l.next;l.next=a.next,a.next=i}r.baseQueue=l=a,t.pending=null}if(l!==null){a=l.next,r=r.baseState;var o=i=null,c=null,u=a;do{var f=u.lane;if((vt&f)===f)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var d={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(o=c=d,i=r):c=c.next=d,re.lanes|=f,wt|=f}u=u.next}while(u!==null&&u!==a);c===null?i=r:c.next=o,fn(r,n.memoizedState)||(ze=!0),n.memoizedState=r,n.baseState=i,n.baseQueue=c,t.lastRenderedState=r}if(e=t.interleaved,e!==null){l=e;do a=l.lane,re.lanes|=a,wt|=a,l=l.next;while(l!==e)}else l===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Na(e){var n=rn(),t=n.queue;if(t===null)throw Error(_(311));t.lastRenderedReducer=e;var r=t.dispatch,l=t.pending,a=n.memoizedState;if(l!==null){t.pending=null;var i=l=l.next;do a=e(a,i.action),i=i.next;while(i!==l);fn(a,n.memoizedState)||(ze=!0),n.memoizedState=a,n.baseQueue===null&&(n.baseState=a),t.lastRenderedState=a}return[a,r]}function cf(){}function uf(e,n){var t=re,r=rn(),l=n(),a=!fn(r.memoizedState,l);if(a&&(r.memoizedState=l,ze=!0),r=r.queue,jo(mf.bind(null,t,r,e),[e]),r.getSnapshot!==n||a||he!==null&&he.memoizedState.tag&1){if(t.flags|=2048,ts(9,ff.bind(null,t,r,l,n),void 0,null),pe===null)throw Error(_(349));vt&30||df(t,n,l)}return l}function df(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=re.updateQueue,n===null?(n={lastEffect:null,stores:null},re.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function ff(e,n,t,r){n.value=t,n.getSnapshot=r,hf(n)&&pf(e)}function mf(e,n,t){return t(function(){hf(n)&&pf(e)})}function hf(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!fn(e,t)}catch{return!0}}function pf(e){var n=Rn(e,1);n!==null&&dn(n,e,1,-1)}function Ic(e){var n=hn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:e},n.queue=e,e=e.dispatch=Zp.bind(null,re,e),[n.memoizedState,e]}function ts(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=re.updateQueue,n===null?(n={lastEffect:null,stores:null},re.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function xf(){return rn().memoizedState}function Vs(e,n,t,r){var l=hn();re.flags|=e,l.memoizedState=ts(1|n,t,void 0,r===void 0?null:r)}function Dl(e,n,t,r){var l=rn();r=r===void 0?null:r;var a=void 0;if(fe!==null){var i=fe.memoizedState;if(a=i.destroy,r!==null&&yo(r,i.deps)){l.memoizedState=ts(n,t,a,r);return}}re.flags|=e,l.memoizedState=ts(1|n,t,a,r)}function Uc(e,n){return Vs(8390656,8,e,n)}function jo(e,n){return Dl(2048,8,e,n)}function gf(e,n){return Dl(4,2,e,n)}function yf(e,n){return Dl(4,4,e,n)}function vf(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function wf(e,n,t){return t=t!=null?t.concat([e]):null,Dl(4,4,vf.bind(null,n,e),t)}function No(){}function jf(e,n){var t=rn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&yo(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function Nf(e,n){var t=rn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&yo(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function bf(e,n,t){return vt&21?(fn(t,n)||(t=Ed(),re.lanes|=t,wt|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,ze=!0),e.memoizedState=t)}function Jp(e,n){var t=G;G=t!==0&&4>t?t:4,e(!0);var r=wa.transition;wa.transition={};try{e(!1),n()}finally{G=t,wa.transition=r}}function kf(){return rn().memoizedState}function Yp(e,n,t){var r=Xn(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Sf(e))_f(n,t);else if(t=lf(e,n,t,r),t!==null){var l=Re();dn(t,e,r,l),Ef(t,n,r)}}function Zp(e,n,t){var r=Xn(e),l={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Sf(e))_f(n,l);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=n.lastRenderedReducer,a!==null))try{var i=n.lastRenderedState,o=a(i,t);if(l.hasEagerState=!0,l.eagerState=o,fn(o,i)){var c=n.interleaved;c===null?(l.next=l,mo(n)):(l.next=c.next,c.next=l),n.interleaved=l;return}}catch{}finally{}t=lf(e,n,l,r),t!==null&&(l=Re(),dn(t,e,r,l),Ef(t,n,r))}}function Sf(e){var n=e.alternate;return e===re||n!==null&&n===re}function _f(e,n){Mr=gl=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Ef(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Yi(e,t)}}var yl={readContext:tn,useCallback:Ne,useContext:Ne,useEffect:Ne,useImperativeHandle:Ne,useInsertionEffect:Ne,useLayoutEffect:Ne,useMemo:Ne,useReducer:Ne,useRef:Ne,useState:Ne,useDebugValue:Ne,useDeferredValue:Ne,useTransition:Ne,useMutableSource:Ne,useSyncExternalStore:Ne,useId:Ne,unstable_isNewReconciler:!1},ex={readContext:tn,useCallback:function(e,n){return hn().memoizedState=[e,n===void 0?null:n],e},useContext:tn,useEffect:Uc,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Vs(4194308,4,vf.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Vs(4194308,4,e,n)},useInsertionEffect:function(e,n){return Vs(4,2,e,n)},useMemo:function(e,n){var t=hn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=hn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Yp.bind(null,re,e),[r.memoizedState,e]},useRef:function(e){var n=hn();return e={current:e},n.memoizedState=e},useState:Ic,useDebugValue:No,useDeferredValue:function(e){return hn().memoizedState=e},useTransition:function(){var e=Ic(!1),n=e[0];return e=Jp.bind(null,e[1]),hn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=re,l=hn();if(ne){if(t===void 0)throw Error(_(407));t=t()}else{if(t=n(),pe===null)throw Error(_(349));vt&30||df(r,n,t)}l.memoizedState=t;var a={value:t,getSnapshot:n};return l.queue=a,Uc(mf.bind(null,r,a,e),[e]),r.flags|=2048,ts(9,ff.bind(null,r,a,t,n),void 0,null),t},useId:function(){var e=hn(),n=pe.identifierPrefix;if(ne){var t=Sn,r=kn;t=(r&~(1<<32-un(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=es++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Xp++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},nx={readContext:tn,useCallback:jf,useContext:tn,useEffect:jo,useImperativeHandle:wf,useInsertionEffect:gf,useLayoutEffect:yf,useMemo:Nf,useReducer:ja,useRef:xf,useState:function(){return ja(ns)},useDebugValue:No,useDeferredValue:function(e){var n=rn();return bf(n,fe.memoizedState,e)},useTransition:function(){var e=ja(ns)[0],n=rn().memoizedState;return[e,n]},useMutableSource:cf,useSyncExternalStore:uf,useId:kf,unstable_isNewReconciler:!1},tx={readContext:tn,useCallback:jf,useContext:tn,useEffect:jo,useImperativeHandle:wf,useInsertionEffect:gf,useLayoutEffect:yf,useMemo:Nf,useReducer:Na,useRef:xf,useState:function(){return Na(ns)},useDebugValue:No,useDeferredValue:function(e){var n=rn();return fe===null?n.memoizedState=e:bf(n,fe.memoizedState,e)},useTransition:function(){var e=Na(ns)[0],n=rn().memoizedState;return[e,n]},useMutableSource:cf,useSyncExternalStore:uf,useId:kf,unstable_isNewReconciler:!1};function an(e,n){if(e&&e.defaultProps){n=se({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function xi(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:se({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Il={isMounted:function(e){return(e=e._reactInternals)?Et(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=Re(),l=Xn(e),a=_n(r,l);a.payload=n,t!=null&&(a.callback=t),n=Kn(e,a,l),n!==null&&(dn(n,e,l,r),Hs(n,e,l))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=Re(),l=Xn(e),a=_n(r,l);a.tag=1,a.payload=n,t!=null&&(a.callback=t),n=Kn(e,a,l),n!==null&&(dn(n,e,l,r),Hs(n,e,l))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Re(),r=Xn(e),l=_n(t,r);l.tag=2,n!=null&&(l.callback=n),n=Kn(e,l,r),n!==null&&(dn(n,e,r,t),Hs(n,e,r))}};function Bc(e,n,t,r,l,a,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,i):n.prototype&&n.prototype.isPureReactComponent?!Kr(t,r)||!Kr(l,a):!0}function Cf(e,n,t){var r=!1,l=et,a=n.contextType;return typeof a=="object"&&a!==null?a=tn(a):(l=De(n)?gt:Ee.current,r=n.contextTypes,a=(r=r!=null)?Xt(e,l):et),n=new n(t,a),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Il,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=a),n}function $c(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Il.enqueueReplaceState(n,n.state,null)}function gi(e,n,t,r){var l=e.stateNode;l.props=t,l.state=e.memoizedState,l.refs={},ho(e);var a=n.contextType;typeof a=="object"&&a!==null?l.context=tn(a):(a=De(n)?gt:Ee.current,l.context=Xt(e,a)),l.state=e.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(xi(e,n,a,t),l.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(n=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),n!==l.state&&Il.enqueueReplaceState(l,l.state,null),pl(e,t,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function er(e,n){try{var t="",r=n;do t+=Rh(r),r=r.return;while(r);var l=t}catch(a){l=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:n,stack:l,digest:null}}function ba(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function yi(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var rx=typeof WeakMap=="function"?WeakMap:Map;function Pf(e,n,t){t=_n(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){wl||(wl=!0,Ci=r),yi(e,n)},t}function Rf(e,n,t){t=_n(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=n.value;t.payload=function(){return r(l)},t.callback=function(){yi(e,n)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(t.callback=function(){yi(e,n),typeof r!="function"&&(Gn===null?Gn=new Set([this]):Gn.add(this));var i=n.stack;this.componentDidCatch(n.value,{componentStack:i!==null?i:""})}),t}function Hc(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new rx;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(t)||(l.add(t),e=gx.bind(null,e,n,t),n.then(e,e))}function qc(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Vc(e,n,t,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=_n(-1,1),n.tag=2,Kn(t,n,1))),t.lanes|=1),e)}var sx=Tn.ReactCurrentOwner,ze=!1;function Pe(e,n,t,r){n.child=e===null?sf(n,null,t,r):Yt(n,e.child,t,r)}function Wc(e,n,t,r,l){t=t.render;var a=n.ref;return Qt(n,l),r=vo(e,n,t,r,a,l),t=wo(),e!==null&&!ze?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,On(e,n,l)):(ne&&t&&ao(n),n.flags|=1,Pe(e,n,r,l),n.child)}function Qc(e,n,t,r,l){if(e===null){var a=t.type;return typeof a=="function"&&!Ro(a)&&a.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=a,Of(e,n,a,r,l)):(e=Gs(t.type,null,r,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(a=e.child,!(e.lanes&l)){var i=a.memoizedProps;if(t=t.compare,t=t!==null?t:Kr,t(i,r)&&e.ref===n.ref)return On(e,n,l)}return n.flags|=1,e=Jn(a,r),e.ref=n.ref,e.return=n,n.child=e}function Of(e,n,t,r,l){if(e!==null){var a=e.memoizedProps;if(Kr(a,r)&&e.ref===n.ref)if(ze=!1,n.pendingProps=r=a,(e.lanes&l)!==0)e.flags&131072&&(ze=!0);else return n.lanes=e.lanes,On(e,n,l)}return vi(e,n,t,r,l)}function Lf(e,n,t){var r=n.pendingProps,l=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},X($t,qe),qe|=t;else{if(!(t&1073741824))return e=a!==null?a.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,X($t,qe),qe|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:t,X($t,qe),qe|=r}else a!==null?(r=a.baseLanes|t,n.memoizedState=null):r=t,X($t,qe),qe|=r;return Pe(e,n,l,t),n.child}function Tf(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function vi(e,n,t,r,l){var a=De(t)?gt:Ee.current;return a=Xt(n,a),Qt(n,l),t=vo(e,n,t,r,a,l),r=wo(),e!==null&&!ze?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,On(e,n,l)):(ne&&r&&ao(n),n.flags|=1,Pe(e,n,t,l),n.child)}function Kc(e,n,t,r,l){if(De(t)){var a=!0;ul(n)}else a=!1;if(Qt(n,l),n.stateNode===null)Ws(e,n),Cf(n,t,r),gi(n,t,r,l),r=!0;else if(e===null){var i=n.stateNode,o=n.memoizedProps;i.props=o;var c=i.context,u=t.contextType;typeof u=="object"&&u!==null?u=tn(u):(u=De(t)?gt:Ee.current,u=Xt(n,u));var f=t.getDerivedStateFromProps,d=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function";d||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==r||c!==u)&&$c(n,i,r,u),Dn=!1;var p=n.memoizedState;i.state=p,pl(n,r,i,l),c=n.memoizedState,o!==r||p!==c||Fe.current||Dn?(typeof f=="function"&&(xi(n,t,f,r),c=n.memoizedState),(o=Dn||Bc(n,t,o,r,p,c,u))?(d||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=c),i.props=r,i.state=c,i.context=u,r=o):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{i=n.stateNode,af(e,n),o=n.memoizedProps,u=n.type===n.elementType?o:an(n.type,o),i.props=u,d=n.pendingProps,p=i.context,c=t.contextType,typeof c=="object"&&c!==null?c=tn(c):(c=De(t)?gt:Ee.current,c=Xt(n,c));var x=t.getDerivedStateFromProps;(f=typeof x=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==d||p!==c)&&$c(n,i,r,c),Dn=!1,p=n.memoizedState,i.state=p,pl(n,r,i,l);var y=n.memoizedState;o!==d||p!==y||Fe.current||Dn?(typeof x=="function"&&(xi(n,t,x,r),y=n.memoizedState),(u=Dn||Bc(n,t,u,r,p,y,c)||!1)?(f||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,y,c),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,y,c)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=y),i.props=r,i.state=y,i.context=c,r=u):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),r=!1)}return wi(e,n,t,r,a,l)}function wi(e,n,t,r,l,a){Tf(e,n);var i=(n.flags&128)!==0;if(!r&&!i)return l&&Tc(n,t,!1),On(e,n,a);r=n.stateNode,sx.current=n;var o=i&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&i?(n.child=Yt(n,e.child,null,a),n.child=Yt(n,null,o,a)):Pe(e,n,o,a),n.memoizedState=r.state,l&&Tc(n,t,!0),n.child}function Af(e){var n=e.stateNode;n.pendingContext?Lc(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Lc(e,n.context,!1),po(e,n.containerInfo)}function Gc(e,n,t,r,l){return Jt(),oo(l),n.flags|=256,Pe(e,n,t,r),n.child}var ji={dehydrated:null,treeContext:null,retryLane:0};function Ni(e){return{baseLanes:e,cachePool:null,transitions:null}}function Mf(e,n,t){var r=n.pendingProps,l=te.current,a=!1,i=(n.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:(l&2)!==0),o?(a=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),X(te,l&1),e===null)return hi(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(i=r.children,e=r.fallback,a?(r=n.mode,a=n.child,i={mode:"hidden",children:i},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=i):a=$l(i,r,0,null),e=mt(e,r,t,null),a.return=n,e.return=n,a.sibling=e,n.child=a,n.child.memoizedState=Ni(t),n.memoizedState=ji,e):bo(n,i));if(l=e.memoizedState,l!==null&&(o=l.dehydrated,o!==null))return lx(e,n,i,r,o,l,t);if(a){a=r.fallback,i=n.mode,l=e.child,o=l.sibling;var c={mode:"hidden",children:r.children};return!(i&1)&&n.child!==l?(r=n.child,r.childLanes=0,r.pendingProps=c,n.deletions=null):(r=Jn(l,c),r.subtreeFlags=l.subtreeFlags&14680064),o!==null?a=Jn(o,a):(a=mt(a,i,t,null),a.flags|=2),a.return=n,r.return=n,r.sibling=a,n.child=r,r=a,a=n.child,i=e.child.memoizedState,i=i===null?Ni(t):{baseLanes:i.baseLanes|t,cachePool:null,transitions:i.transitions},a.memoizedState=i,a.childLanes=e.childLanes&~t,n.memoizedState=ji,r}return a=e.child,e=a.sibling,r=Jn(a,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function bo(e,n){return n=$l({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Ts(e,n,t,r){return r!==null&&oo(r),Yt(n,e.child,null,t),e=bo(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function lx(e,n,t,r,l,a,i){if(t)return n.flags&256?(n.flags&=-257,r=ba(Error(_(422))),Ts(e,n,i,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(a=r.fallback,l=n.mode,r=$l({mode:"visible",children:r.children},l,0,null),a=mt(a,l,i,null),a.flags|=2,r.return=n,a.return=n,r.sibling=a,n.child=r,n.mode&1&&Yt(n,e.child,null,i),n.child.memoizedState=Ni(i),n.memoizedState=ji,a);if(!(n.mode&1))return Ts(e,n,i,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var o=r.dgst;return r=o,a=Error(_(419)),r=ba(a,r,void 0),Ts(e,n,i,r)}if(o=(i&e.childLanes)!==0,ze||o){if(r=pe,r!==null){switch(i&-i){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|i)?0:l,l!==0&&l!==a.retryLane&&(a.retryLane=l,Rn(e,l),dn(r,e,l,-1))}return Po(),r=ba(Error(_(421))),Ts(e,n,i,r)}return l.data==="$?"?(n.flags|=128,n.child=e.child,n=yx.bind(null,e),l._reactRetry=n,null):(e=a.treeContext,Ve=Qn(l.nextSibling),We=n,ne=!0,cn=null,e!==null&&(Je[Ye++]=kn,Je[Ye++]=Sn,Je[Ye++]=yt,kn=e.id,Sn=e.overflow,yt=n),n=bo(n,r.children),n.flags|=4096,n)}function Xc(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),pi(e.return,n,t)}function ka(e,n,t,r,l){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:l}:(a.isBackwards=n,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=t,a.tailMode=l)}function zf(e,n,t){var r=n.pendingProps,l=r.revealOrder,a=r.tail;if(Pe(e,n,r.children,t),r=te.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Xc(e,t,n);else if(e.tag===19)Xc(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(X(te,r),!(n.mode&1))n.memoizedState=null;else switch(l){case"forwards":for(t=n.child,l=null;t!==null;)e=t.alternate,e!==null&&xl(e)===null&&(l=t),t=t.sibling;t=l,t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null),ka(n,!1,l,t,a);break;case"backwards":for(t=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&xl(e)===null){n.child=l;break}e=l.sibling,l.sibling=t,t=l,l=e}ka(n,!0,t,null,a);break;case"together":ka(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Ws(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function On(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),wt|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(_(153));if(n.child!==null){for(e=n.child,t=Jn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Jn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function ax(e,n,t){switch(n.tag){case 3:Af(n),Jt();break;case 5:of(n);break;case 1:De(n.type)&&ul(n);break;case 4:po(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,l=n.memoizedProps.value;X(ml,r._currentValue),r._currentValue=l;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(X(te,te.current&1),n.flags|=128,null):t&n.child.childLanes?Mf(e,n,t):(X(te,te.current&1),e=On(e,n,t),e!==null?e.sibling:null);X(te,te.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return zf(e,n,t);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),X(te,te.current),r)break;return null;case 22:case 23:return n.lanes=0,Lf(e,n,t)}return On(e,n,t)}var Ff,bi,Df,If;Ff=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};bi=function(){};Df=function(e,n,t,r){var l=e.memoizedProps;if(l!==r){e=n.stateNode,ut(gn.current);var a=null;switch(t){case"input":l=Va(e,l),r=Va(e,r),a=[];break;case"select":l=se({},l,{value:void 0}),r=se({},r,{value:void 0}),a=[];break;case"textarea":l=Ka(e,l),r=Ka(e,r),a=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ol)}Xa(t,r);var i;t=null;for(u in l)if(!r.hasOwnProperty(u)&&l.hasOwnProperty(u)&&l[u]!=null)if(u==="style"){var o=l[u];for(i in o)o.hasOwnProperty(i)&&(t||(t={}),t[i]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Br.hasOwnProperty(u)?a||(a=[]):(a=a||[]).push(u,null));for(u in r){var c=r[u];if(o=l!=null?l[u]:void 0,r.hasOwnProperty(u)&&c!==o&&(c!=null||o!=null))if(u==="style")if(o){for(i in o)!o.hasOwnProperty(i)||c&&c.hasOwnProperty(i)||(t||(t={}),t[i]="");for(i in c)c.hasOwnProperty(i)&&o[i]!==c[i]&&(t||(t={}),t[i]=c[i])}else t||(a||(a=[]),a.push(u,t)),t=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(a=a||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(a=a||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Br.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&Y("scroll",e),a||o===c||(a=[])):(a=a||[]).push(u,c))}t&&(a=a||[]).push("style",t);var u=a;(n.updateQueue=u)&&(n.flags|=4)}};If=function(e,n,t,r){t!==r&&(n.flags|=4)};function vr(e,n){if(!ne)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function be(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function ix(e,n,t){var r=n.pendingProps;switch(io(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return be(n),null;case 1:return De(n.type)&&cl(),be(n),null;case 3:return r=n.stateNode,Zt(),Z(Fe),Z(Ee),go(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Os(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,cn!==null&&(Oi(cn),cn=null))),bi(e,n),be(n),null;case 5:xo(n);var l=ut(Zr.current);if(t=n.type,e!==null&&n.stateNode!=null)Df(e,n,t,r,l),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(_(166));return be(n),null}if(e=ut(gn.current),Os(n)){r=n.stateNode,t=n.type;var a=n.memoizedProps;switch(r[pn]=n,r[Jr]=a,e=(n.mode&1)!==0,t){case"dialog":Y("cancel",r),Y("close",r);break;case"iframe":case"object":case"embed":Y("load",r);break;case"video":case"audio":for(l=0;l<Pr.length;l++)Y(Pr[l],r);break;case"source":Y("error",r);break;case"img":case"image":case"link":Y("error",r),Y("load",r);break;case"details":Y("toggle",r);break;case"input":lc(r,a),Y("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},Y("invalid",r);break;case"textarea":ic(r,a),Y("invalid",r)}Xa(t,a),l=null;for(var i in a)if(a.hasOwnProperty(i)){var o=a[i];i==="children"?typeof o=="string"?r.textContent!==o&&(a.suppressHydrationWarning!==!0&&Rs(r.textContent,o,e),l=["children",o]):typeof o=="number"&&r.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&Rs(r.textContent,o,e),l=["children",""+o]):Br.hasOwnProperty(i)&&o!=null&&i==="onScroll"&&Y("scroll",r)}switch(t){case"input":Ns(r),ac(r,a,!0);break;case"textarea":Ns(r),oc(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=ol)}r=l,n.updateQueue=r,r!==null&&(n.flags|=4)}else{i=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=fd(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(t,{is:r.is}):(e=i.createElement(t),t==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,t),e[pn]=n,e[Jr]=r,Ff(e,n,!1,!1),n.stateNode=e;e:{switch(i=Ja(t,r),t){case"dialog":Y("cancel",e),Y("close",e),l=r;break;case"iframe":case"object":case"embed":Y("load",e),l=r;break;case"video":case"audio":for(l=0;l<Pr.length;l++)Y(Pr[l],e);l=r;break;case"source":Y("error",e),l=r;break;case"img":case"image":case"link":Y("error",e),Y("load",e),l=r;break;case"details":Y("toggle",e),l=r;break;case"input":lc(e,r),l=Va(e,r),Y("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=se({},r,{value:void 0}),Y("invalid",e);break;case"textarea":ic(e,r),l=Ka(e,r),Y("invalid",e);break;default:l=r}Xa(t,l),o=l;for(a in o)if(o.hasOwnProperty(a)){var c=o[a];a==="style"?pd(e,c):a==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&md(e,c)):a==="children"?typeof c=="string"?(t!=="textarea"||c!=="")&&$r(e,c):typeof c=="number"&&$r(e,""+c):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Br.hasOwnProperty(a)?c!=null&&a==="onScroll"&&Y("scroll",e):c!=null&&Wi(e,a,c,i))}switch(t){case"input":Ns(e),ac(e,r,!1);break;case"textarea":Ns(e),oc(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Zn(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?Ht(e,!!r.multiple,a,!1):r.defaultValue!=null&&Ht(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=ol)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return be(n),null;case 6:if(e&&n.stateNode!=null)If(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(_(166));if(t=ut(Zr.current),ut(gn.current),Os(n)){if(r=n.stateNode,t=n.memoizedProps,r[pn]=n,(a=r.nodeValue!==t)&&(e=We,e!==null))switch(e.tag){case 3:Rs(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Rs(r.nodeValue,t,(e.mode&1)!==0)}a&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[pn]=n,n.stateNode=r}return be(n),null;case 13:if(Z(te),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ne&&Ve!==null&&n.mode&1&&!(n.flags&128))tf(),Jt(),n.flags|=98560,a=!1;else if(a=Os(n),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(_(318));if(a=n.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(_(317));a[pn]=n}else Jt(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;be(n),a=!1}else cn!==null&&(Oi(cn),cn=null),a=!0;if(!a)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||te.current&1?me===0&&(me=3):Po())),n.updateQueue!==null&&(n.flags|=4),be(n),null);case 4:return Zt(),bi(e,n),e===null&&Gr(n.stateNode.containerInfo),be(n),null;case 10:return fo(n.type._context),be(n),null;case 17:return De(n.type)&&cl(),be(n),null;case 19:if(Z(te),a=n.memoizedState,a===null)return be(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)vr(a,!1);else{if(me!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=xl(e),i!==null){for(n.flags|=128,vr(a,!1),r=i.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)a=t,e=r,a.flags&=14680066,i=a.alternate,i===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,a.type=i.type,e=i.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return X(te,te.current&1|2),n.child}e=e.sibling}a.tail!==null&&oe()>nr&&(n.flags|=128,r=!0,vr(a,!1),n.lanes=4194304)}else{if(!r)if(e=xl(i),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),vr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!ne)return be(n),null}else 2*oe()-a.renderingStartTime>nr&&t!==1073741824&&(n.flags|=128,r=!0,vr(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(t=a.last,t!==null?t.sibling=i:n.child=i,a.last=i)}return a.tail!==null?(n=a.tail,a.rendering=n,a.tail=n.sibling,a.renderingStartTime=oe(),n.sibling=null,t=te.current,X(te,r?t&1|2:t&1),n):(be(n),null);case 22:case 23:return Co(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?qe&1073741824&&(be(n),n.subtreeFlags&6&&(n.flags|=8192)):be(n),null;case 24:return null;case 25:return null}throw Error(_(156,n.tag))}function ox(e,n){switch(io(n),n.tag){case 1:return De(n.type)&&cl(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Zt(),Z(Fe),Z(Ee),go(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return xo(n),null;case 13:if(Z(te),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(_(340));Jt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Z(te),null;case 4:return Zt(),null;case 10:return fo(n.type._context),null;case 22:case 23:return Co(),null;case 24:return null;default:return null}}var As=!1,Se=!1,cx=typeof WeakSet=="function"?WeakSet:Set,A=null;function Bt(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){ie(e,n,r)}else t.current=null}function ki(e,n,t){try{t()}catch(r){ie(e,n,r)}}var Jc=!1;function ux(e,n){if(ii=ll,e=Hd(),lo(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var l=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{t.nodeType,a.nodeType}catch{t=null;break e}var i=0,o=-1,c=-1,u=0,f=0,d=e,p=null;n:for(;;){for(var x;d!==t||l!==0&&d.nodeType!==3||(o=i+l),d!==a||r!==0&&d.nodeType!==3||(c=i+r),d.nodeType===3&&(i+=d.nodeValue.length),(x=d.firstChild)!==null;)p=d,d=x;for(;;){if(d===e)break n;if(p===t&&++u===l&&(o=i),p===a&&++f===r&&(c=i),(x=d.nextSibling)!==null)break;d=p,p=d.parentNode}d=x}t=o===-1||c===-1?null:{start:o,end:c}}else t=null}t=t||{start:0,end:0}}else t=null;for(oi={focusedElem:e,selectionRange:t},ll=!1,A=n;A!==null;)if(n=A,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,A=e;else for(;A!==null;){n=A;try{var y=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var v=y.memoizedProps,N=y.memoizedState,m=n.stateNode,h=m.getSnapshotBeforeUpdate(n.elementType===n.type?v:an(n.type,v),N);m.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var g=n.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_(163))}}catch(b){ie(n,n.return,b)}if(e=n.sibling,e!==null){e.return=n.return,A=e;break}A=n.return}return y=Jc,Jc=!1,y}function zr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var a=l.destroy;l.destroy=void 0,a!==void 0&&ki(n,t,a)}l=l.next}while(l!==r)}}function Ul(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Si(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Uf(e){var n=e.alternate;n!==null&&(e.alternate=null,Uf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[pn],delete n[Jr],delete n[di],delete n[Wp],delete n[Qp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Bf(e){return e.tag===5||e.tag===3||e.tag===4}function Yc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Bf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function _i(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ol));else if(r!==4&&(e=e.child,e!==null))for(_i(e,n,t),e=e.sibling;e!==null;)_i(e,n,t),e=e.sibling}function Ei(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ei(e,n,t),e=e.sibling;e!==null;)Ei(e,n,t),e=e.sibling}var xe=null,on=!1;function zn(e,n,t){for(t=t.child;t!==null;)$f(e,n,t),t=t.sibling}function $f(e,n,t){if(xn&&typeof xn.onCommitFiberUnmount=="function")try{xn.onCommitFiberUnmount(Ll,t)}catch{}switch(t.tag){case 5:Se||Bt(t,n);case 6:var r=xe,l=on;xe=null,zn(e,n,t),xe=r,on=l,xe!==null&&(on?(e=xe,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):xe.removeChild(t.stateNode));break;case 18:xe!==null&&(on?(e=xe,t=t.stateNode,e.nodeType===8?ga(e.parentNode,t):e.nodeType===1&&ga(e,t),Wr(e)):ga(xe,t.stateNode));break;case 4:r=xe,l=on,xe=t.stateNode.containerInfo,on=!0,zn(e,n,t),xe=r,on=l;break;case 0:case 11:case 14:case 15:if(!Se&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var a=l,i=a.destroy;a=a.tag,i!==void 0&&(a&2||a&4)&&ki(t,n,i),l=l.next}while(l!==r)}zn(e,n,t);break;case 1:if(!Se&&(Bt(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(o){ie(t,n,o)}zn(e,n,t);break;case 21:zn(e,n,t);break;case 22:t.mode&1?(Se=(r=Se)||t.memoizedState!==null,zn(e,n,t),Se=r):zn(e,n,t);break;default:zn(e,n,t)}}function Zc(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new cx),n.forEach(function(r){var l=vx.bind(null,e,r);t.has(r)||(t.add(r),r.then(l,l))})}}function ln(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var l=t[r];try{var a=e,i=n,o=i;e:for(;o!==null;){switch(o.tag){case 5:xe=o.stateNode,on=!1;break e;case 3:xe=o.stateNode.containerInfo,on=!0;break e;case 4:xe=o.stateNode.containerInfo,on=!0;break e}o=o.return}if(xe===null)throw Error(_(160));$f(a,i,l),xe=null,on=!1;var c=l.alternate;c!==null&&(c.return=null),l.return=null}catch(u){ie(l,n,u)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Hf(n,e),n=n.sibling}function Hf(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ln(n,e),mn(e),r&4){try{zr(3,e,e.return),Ul(3,e)}catch(v){ie(e,e.return,v)}try{zr(5,e,e.return)}catch(v){ie(e,e.return,v)}}break;case 1:ln(n,e),mn(e),r&512&&t!==null&&Bt(t,t.return);break;case 5:if(ln(n,e),mn(e),r&512&&t!==null&&Bt(t,t.return),e.flags&32){var l=e.stateNode;try{$r(l,"")}catch(v){ie(e,e.return,v)}}if(r&4&&(l=e.stateNode,l!=null)){var a=e.memoizedProps,i=t!==null?t.memoizedProps:a,o=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&ud(l,a),Ja(o,i);var u=Ja(o,a);for(i=0;i<c.length;i+=2){var f=c[i],d=c[i+1];f==="style"?pd(l,d):f==="dangerouslySetInnerHTML"?md(l,d):f==="children"?$r(l,d):Wi(l,f,d,u)}switch(o){case"input":Wa(l,a);break;case"textarea":dd(l,a);break;case"select":var p=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!a.multiple;var x=a.value;x!=null?Ht(l,!!a.multiple,x,!1):p!==!!a.multiple&&(a.defaultValue!=null?Ht(l,!!a.multiple,a.defaultValue,!0):Ht(l,!!a.multiple,a.multiple?[]:"",!1))}l[Jr]=a}catch(v){ie(e,e.return,v)}}break;case 6:if(ln(n,e),mn(e),r&4){if(e.stateNode===null)throw Error(_(162));l=e.stateNode,a=e.memoizedProps;try{l.nodeValue=a}catch(v){ie(e,e.return,v)}}break;case 3:if(ln(n,e),mn(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Wr(n.containerInfo)}catch(v){ie(e,e.return,v)}break;case 4:ln(n,e),mn(e);break;case 13:ln(n,e),mn(e),l=e.child,l.flags&8192&&(a=l.memoizedState!==null,l.stateNode.isHidden=a,!a||l.alternate!==null&&l.alternate.memoizedState!==null||(_o=oe())),r&4&&Zc(e);break;case 22:if(f=t!==null&&t.memoizedState!==null,e.mode&1?(Se=(u=Se)||f,ln(n,e),Se=u):ln(n,e),mn(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!f&&e.mode&1)for(A=e,f=e.child;f!==null;){for(d=A=f;A!==null;){switch(p=A,x=p.child,p.tag){case 0:case 11:case 14:case 15:zr(4,p,p.return);break;case 1:Bt(p,p.return);var y=p.stateNode;if(typeof y.componentWillUnmount=="function"){r=p,t=p.return;try{n=r,y.props=n.memoizedProps,y.state=n.memoizedState,y.componentWillUnmount()}catch(v){ie(r,t,v)}}break;case 5:Bt(p,p.return);break;case 22:if(p.memoizedState!==null){nu(d);continue}}x!==null?(x.return=p,A=x):nu(d)}f=f.sibling}e:for(f=null,d=e;;){if(d.tag===5){if(f===null){f=d;try{l=d.stateNode,u?(a=l.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=d.stateNode,c=d.memoizedProps.style,i=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=hd("display",i))}catch(v){ie(e,e.return,v)}}}else if(d.tag===6){if(f===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(v){ie(e,e.return,v)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===e)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===e)break e;for(;d.sibling===null;){if(d.return===null||d.return===e)break e;f===d&&(f=null),d=d.return}f===d&&(f=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:ln(n,e),mn(e),r&4&&Zc(e);break;case 21:break;default:ln(n,e),mn(e)}}function mn(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Bf(t)){var r=t;break e}t=t.return}throw Error(_(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&($r(l,""),r.flags&=-33);var a=Yc(e);Ei(e,a,l);break;case 3:case 4:var i=r.stateNode.containerInfo,o=Yc(e);_i(e,o,i);break;default:throw Error(_(161))}}catch(c){ie(e,e.return,c)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function dx(e,n,t){A=e,qf(e)}function qf(e,n,t){for(var r=(e.mode&1)!==0;A!==null;){var l=A,a=l.child;if(l.tag===22&&r){var i=l.memoizedState!==null||As;if(!i){var o=l.alternate,c=o!==null&&o.memoizedState!==null||Se;o=As;var u=Se;if(As=i,(Se=c)&&!u)for(A=l;A!==null;)i=A,c=i.child,i.tag===22&&i.memoizedState!==null?tu(l):c!==null?(c.return=i,A=c):tu(l);for(;a!==null;)A=a,qf(a),a=a.sibling;A=l,As=o,Se=u}eu(e)}else l.subtreeFlags&8772&&a!==null?(a.return=l,A=a):eu(e)}}function eu(e){for(;A!==null;){var n=A;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:Se||Ul(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!Se)if(t===null)r.componentDidMount();else{var l=n.elementType===n.type?t.memoizedProps:an(n.type,t.memoizedProps);r.componentDidUpdate(l,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=n.updateQueue;a!==null&&Dc(n,a,r);break;case 3:var i=n.updateQueue;if(i!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Dc(n,i,t)}break;case 5:var o=n.stateNode;if(t===null&&n.flags&4){t=o;var c=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&t.focus();break;case"img":c.src&&(t.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var u=n.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var d=f.dehydrated;d!==null&&Wr(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_(163))}Se||n.flags&512&&Si(n)}catch(p){ie(n,n.return,p)}}if(n===e){A=null;break}if(t=n.sibling,t!==null){t.return=n.return,A=t;break}A=n.return}}function nu(e){for(;A!==null;){var n=A;if(n===e){A=null;break}var t=n.sibling;if(t!==null){t.return=n.return,A=t;break}A=n.return}}function tu(e){for(;A!==null;){var n=A;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{Ul(4,n)}catch(c){ie(n,t,c)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var l=n.return;try{r.componentDidMount()}catch(c){ie(n,l,c)}}var a=n.return;try{Si(n)}catch(c){ie(n,a,c)}break;case 5:var i=n.return;try{Si(n)}catch(c){ie(n,i,c)}}}catch(c){ie(n,n.return,c)}if(n===e){A=null;break}var o=n.sibling;if(o!==null){o.return=n.return,A=o;break}A=n.return}}var fx=Math.ceil,vl=Tn.ReactCurrentDispatcher,ko=Tn.ReactCurrentOwner,nn=Tn.ReactCurrentBatchConfig,W=0,pe=null,ue=null,ye=0,qe=0,$t=tt(0),me=0,rs=null,wt=0,Bl=0,So=0,Fr=null,Me=null,_o=0,nr=1/0,Nn=null,wl=!1,Ci=null,Gn=null,Ms=!1,$n=null,jl=0,Dr=0,Pi=null,Qs=-1,Ks=0;function Re(){return W&6?oe():Qs!==-1?Qs:Qs=oe()}function Xn(e){return e.mode&1?W&2&&ye!==0?ye&-ye:Gp.transition!==null?(Ks===0&&(Ks=Ed()),Ks):(e=G,e!==0||(e=window.event,e=e===void 0?16:Ad(e.type)),e):1}function dn(e,n,t,r){if(50<Dr)throw Dr=0,Pi=null,Error(_(185));us(e,t,r),(!(W&2)||e!==pe)&&(e===pe&&(!(W&2)&&(Bl|=t),me===4&&Un(e,ye)),Ie(e,r),t===1&&W===0&&!(n.mode&1)&&(nr=oe()+500,Fl&&rt()))}function Ie(e,n){var t=e.callbackNode;Gh(e,n);var r=sl(e,e===pe?ye:0);if(r===0)t!==null&&dc(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&dc(t),n===1)e.tag===0?Kp(ru.bind(null,e)):Zd(ru.bind(null,e)),qp(function(){!(W&6)&&rt()}),t=null;else{switch(Cd(r)){case 1:t=Ji;break;case 4:t=Sd;break;case 16:t=rl;break;case 536870912:t=_d;break;default:t=rl}t=Yf(t,Vf.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Vf(e,n){if(Qs=-1,Ks=0,W&6)throw Error(_(327));var t=e.callbackNode;if(Kt()&&e.callbackNode!==t)return null;var r=sl(e,e===pe?ye:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=Nl(e,r);else{n=r;var l=W;W|=2;var a=Qf();(pe!==e||ye!==n)&&(Nn=null,nr=oe()+500,ft(e,n));do try{px();break}catch(o){Wf(e,o)}while(!0);uo(),vl.current=a,W=l,ue!==null?n=0:(pe=null,ye=0,n=me)}if(n!==0){if(n===2&&(l=ti(e),l!==0&&(r=l,n=Ri(e,l))),n===1)throw t=rs,ft(e,0),Un(e,r),Ie(e,oe()),t;if(n===6)Un(e,r);else{if(l=e.current.alternate,!(r&30)&&!mx(l)&&(n=Nl(e,r),n===2&&(a=ti(e),a!==0&&(r=a,n=Ri(e,a))),n===1))throw t=rs,ft(e,0),Un(e,r),Ie(e,oe()),t;switch(e.finishedWork=l,e.finishedLanes=r,n){case 0:case 1:throw Error(_(345));case 2:it(e,Me,Nn);break;case 3:if(Un(e,r),(r&130023424)===r&&(n=_o+500-oe(),10<n)){if(sl(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){Re(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=ui(it.bind(null,e,Me,Nn),n);break}it(e,Me,Nn);break;case 4:if(Un(e,r),(r&4194240)===r)break;for(n=e.eventTimes,l=-1;0<r;){var i=31-un(r);a=1<<i,i=n[i],i>l&&(l=i),r&=~a}if(r=l,r=oe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*fx(r/1960))-r,10<r){e.timeoutHandle=ui(it.bind(null,e,Me,Nn),r);break}it(e,Me,Nn);break;case 5:it(e,Me,Nn);break;default:throw Error(_(329))}}}return Ie(e,oe()),e.callbackNode===t?Vf.bind(null,e):null}function Ri(e,n){var t=Fr;return e.current.memoizedState.isDehydrated&&(ft(e,n).flags|=256),e=Nl(e,n),e!==2&&(n=Me,Me=t,n!==null&&Oi(n)),e}function Oi(e){Me===null?Me=e:Me.push.apply(Me,e)}function mx(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var l=t[r],a=l.getSnapshot;l=l.value;try{if(!fn(a(),l))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Un(e,n){for(n&=~So,n&=~Bl,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-un(n),r=1<<t;e[t]=-1,n&=~r}}function ru(e){if(W&6)throw Error(_(327));Kt();var n=sl(e,0);if(!(n&1))return Ie(e,oe()),null;var t=Nl(e,n);if(e.tag!==0&&t===2){var r=ti(e);r!==0&&(n=r,t=Ri(e,r))}if(t===1)throw t=rs,ft(e,0),Un(e,n),Ie(e,oe()),t;if(t===6)throw Error(_(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,it(e,Me,Nn),Ie(e,oe()),null}function Eo(e,n){var t=W;W|=1;try{return e(n)}finally{W=t,W===0&&(nr=oe()+500,Fl&&rt())}}function jt(e){$n!==null&&$n.tag===0&&!(W&6)&&Kt();var n=W;W|=1;var t=nn.transition,r=G;try{if(nn.transition=null,G=1,e)return e()}finally{G=r,nn.transition=t,W=n,!(W&6)&&rt()}}function Co(){qe=$t.current,Z($t)}function ft(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Hp(t)),ue!==null)for(t=ue.return;t!==null;){var r=t;switch(io(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&cl();break;case 3:Zt(),Z(Fe),Z(Ee),go();break;case 5:xo(r);break;case 4:Zt();break;case 13:Z(te);break;case 19:Z(te);break;case 10:fo(r.type._context);break;case 22:case 23:Co()}t=t.return}if(pe=e,ue=e=Jn(e.current,null),ye=qe=n,me=0,rs=null,So=Bl=wt=0,Me=Fr=null,ct!==null){for(n=0;n<ct.length;n++)if(t=ct[n],r=t.interleaved,r!==null){t.interleaved=null;var l=r.next,a=t.pending;if(a!==null){var i=a.next;a.next=l,r.next=i}t.pending=r}ct=null}return e}function Wf(e,n){do{var t=ue;try{if(uo(),qs.current=yl,gl){for(var r=re.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}gl=!1}if(vt=0,he=fe=re=null,Mr=!1,es=0,ko.current=null,t===null||t.return===null){me=1,rs=n,ue=null;break}e:{var a=e,i=t.return,o=t,c=n;if(n=ye,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,f=o,d=f.tag;if(!(f.mode&1)&&(d===0||d===11||d===15)){var p=f.alternate;p?(f.updateQueue=p.updateQueue,f.memoizedState=p.memoizedState,f.lanes=p.lanes):(f.updateQueue=null,f.memoizedState=null)}var x=qc(i);if(x!==null){x.flags&=-257,Vc(x,i,o,a,n),x.mode&1&&Hc(a,u,n),n=x,c=u;var y=n.updateQueue;if(y===null){var v=new Set;v.add(c),n.updateQueue=v}else y.add(c);break e}else{if(!(n&1)){Hc(a,u,n),Po();break e}c=Error(_(426))}}else if(ne&&o.mode&1){var N=qc(i);if(N!==null){!(N.flags&65536)&&(N.flags|=256),Vc(N,i,o,a,n),oo(er(c,o));break e}}a=c=er(c,o),me!==4&&(me=2),Fr===null?Fr=[a]:Fr.push(a),a=i;do{switch(a.tag){case 3:a.flags|=65536,n&=-n,a.lanes|=n;var m=Pf(a,c,n);Fc(a,m);break e;case 1:o=c;var h=a.type,g=a.stateNode;if(!(a.flags&128)&&(typeof h.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(Gn===null||!Gn.has(g)))){a.flags|=65536,n&=-n,a.lanes|=n;var b=Rf(a,o,n);Fc(a,b);break e}}a=a.return}while(a!==null)}Gf(t)}catch(k){n=k,ue===t&&t!==null&&(ue=t=t.return);continue}break}while(!0)}function Qf(){var e=vl.current;return vl.current=yl,e===null?yl:e}function Po(){(me===0||me===3||me===2)&&(me=4),pe===null||!(wt&268435455)&&!(Bl&268435455)||Un(pe,ye)}function Nl(e,n){var t=W;W|=2;var r=Qf();(pe!==e||ye!==n)&&(Nn=null,ft(e,n));do try{hx();break}catch(l){Wf(e,l)}while(!0);if(uo(),W=t,vl.current=r,ue!==null)throw Error(_(261));return pe=null,ye=0,me}function hx(){for(;ue!==null;)Kf(ue)}function px(){for(;ue!==null&&!Uh();)Kf(ue)}function Kf(e){var n=Jf(e.alternate,e,qe);e.memoizedProps=e.pendingProps,n===null?Gf(e):ue=n,ko.current=null}function Gf(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=ox(t,n),t!==null){t.flags&=32767,ue=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{me=6,ue=null;return}}else if(t=ix(t,n,qe),t!==null){ue=t;return}if(n=n.sibling,n!==null){ue=n;return}ue=n=e}while(n!==null);me===0&&(me=5)}function it(e,n,t){var r=G,l=nn.transition;try{nn.transition=null,G=1,xx(e,n,t,r)}finally{nn.transition=l,G=r}return null}function xx(e,n,t,r){do Kt();while($n!==null);if(W&6)throw Error(_(327));t=e.finishedWork;var l=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(_(177));e.callbackNode=null,e.callbackPriority=0;var a=t.lanes|t.childLanes;if(Xh(e,a),e===pe&&(ue=pe=null,ye=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Ms||(Ms=!0,Yf(rl,function(){return Kt(),null})),a=(t.flags&15990)!==0,t.subtreeFlags&15990||a){a=nn.transition,nn.transition=null;var i=G;G=1;var o=W;W|=4,ko.current=null,ux(e,t),Hf(t,e),zp(oi),ll=!!ii,oi=ii=null,e.current=t,dx(t),Bh(),W=o,G=i,nn.transition=a}else e.current=t;if(Ms&&(Ms=!1,$n=e,jl=l),a=e.pendingLanes,a===0&&(Gn=null),qh(t.stateNode),Ie(e,oe()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)l=n[t],r(l.value,{componentStack:l.stack,digest:l.digest});if(wl)throw wl=!1,e=Ci,Ci=null,e;return jl&1&&e.tag!==0&&Kt(),a=e.pendingLanes,a&1?e===Pi?Dr++:(Dr=0,Pi=e):Dr=0,rt(),null}function Kt(){if($n!==null){var e=Cd(jl),n=nn.transition,t=G;try{if(nn.transition=null,G=16>e?16:e,$n===null)var r=!1;else{if(e=$n,$n=null,jl=0,W&6)throw Error(_(331));var l=W;for(W|=4,A=e.current;A!==null;){var a=A,i=a.child;if(A.flags&16){var o=a.deletions;if(o!==null){for(var c=0;c<o.length;c++){var u=o[c];for(A=u;A!==null;){var f=A;switch(f.tag){case 0:case 11:case 15:zr(8,f,a)}var d=f.child;if(d!==null)d.return=f,A=d;else for(;A!==null;){f=A;var p=f.sibling,x=f.return;if(Uf(f),f===u){A=null;break}if(p!==null){p.return=x,A=p;break}A=x}}}var y=a.alternate;if(y!==null){var v=y.child;if(v!==null){y.child=null;do{var N=v.sibling;v.sibling=null,v=N}while(v!==null)}}A=a}}if(a.subtreeFlags&2064&&i!==null)i.return=a,A=i;else e:for(;A!==null;){if(a=A,a.flags&2048)switch(a.tag){case 0:case 11:case 15:zr(9,a,a.return)}var m=a.sibling;if(m!==null){m.return=a.return,A=m;break e}A=a.return}}var h=e.current;for(A=h;A!==null;){i=A;var g=i.child;if(i.subtreeFlags&2064&&g!==null)g.return=i,A=g;else e:for(i=h;A!==null;){if(o=A,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Ul(9,o)}}catch(k){ie(o,o.return,k)}if(o===i){A=null;break e}var b=o.sibling;if(b!==null){b.return=o.return,A=b;break e}A=o.return}}if(W=l,rt(),xn&&typeof xn.onPostCommitFiberRoot=="function")try{xn.onPostCommitFiberRoot(Ll,e)}catch{}r=!0}return r}finally{G=t,nn.transition=n}}return!1}function su(e,n,t){n=er(t,n),n=Pf(e,n,1),e=Kn(e,n,1),n=Re(),e!==null&&(us(e,1,n),Ie(e,n))}function ie(e,n,t){if(e.tag===3)su(e,e,t);else for(;n!==null;){if(n.tag===3){su(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Gn===null||!Gn.has(r))){e=er(t,e),e=Rf(n,e,1),n=Kn(n,e,1),e=Re(),n!==null&&(us(n,1,e),Ie(n,e));break}}n=n.return}}function gx(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=Re(),e.pingedLanes|=e.suspendedLanes&t,pe===e&&(ye&t)===t&&(me===4||me===3&&(ye&130023424)===ye&&500>oe()-_o?ft(e,0):So|=t),Ie(e,n)}function Xf(e,n){n===0&&(e.mode&1?(n=Ss,Ss<<=1,!(Ss&130023424)&&(Ss=4194304)):n=1);var t=Re();e=Rn(e,n),e!==null&&(us(e,n,t),Ie(e,t))}function yx(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Xf(e,t)}function vx(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(t=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(_(314))}r!==null&&r.delete(n),Xf(e,t)}var Jf;Jf=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Fe.current)ze=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return ze=!1,ax(e,n,t);ze=!!(e.flags&131072)}else ze=!1,ne&&n.flags&1048576&&ef(n,fl,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Ws(e,n),e=n.pendingProps;var l=Xt(n,Ee.current);Qt(n,t),l=vo(null,n,r,e,l,t);var a=wo();return n.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,De(r)?(a=!0,ul(n)):a=!1,n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,ho(n),l.updater=Il,n.stateNode=l,l._reactInternals=n,gi(n,r,e,t),n=wi(null,n,r,!0,a,t)):(n.tag=0,ne&&a&&ao(n),Pe(null,n,l,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Ws(e,n),e=n.pendingProps,l=r._init,r=l(r._payload),n.type=r,l=n.tag=jx(r),e=an(r,e),l){case 0:n=vi(null,n,r,e,t);break e;case 1:n=Kc(null,n,r,e,t);break e;case 11:n=Wc(null,n,r,e,t);break e;case 14:n=Qc(null,n,r,an(r.type,e),t);break e}throw Error(_(306,r,""))}return n;case 0:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:an(r,l),vi(e,n,r,l,t);case 1:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:an(r,l),Kc(e,n,r,l,t);case 3:e:{if(Af(n),e===null)throw Error(_(387));r=n.pendingProps,a=n.memoizedState,l=a.element,af(e,n),pl(n,r,null,t);var i=n.memoizedState;if(r=i.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},n.updateQueue.baseState=a,n.memoizedState=a,n.flags&256){l=er(Error(_(423)),n),n=Gc(e,n,r,t,l);break e}else if(r!==l){l=er(Error(_(424)),n),n=Gc(e,n,r,t,l);break e}else for(Ve=Qn(n.stateNode.containerInfo.firstChild),We=n,ne=!0,cn=null,t=sf(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Jt(),r===l){n=On(e,n,t);break e}Pe(e,n,r,t)}n=n.child}return n;case 5:return of(n),e===null&&hi(n),r=n.type,l=n.pendingProps,a=e!==null?e.memoizedProps:null,i=l.children,ci(r,l)?i=null:a!==null&&ci(r,a)&&(n.flags|=32),Tf(e,n),Pe(e,n,i,t),n.child;case 6:return e===null&&hi(n),null;case 13:return Mf(e,n,t);case 4:return po(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Yt(n,null,r,t):Pe(e,n,r,t),n.child;case 11:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:an(r,l),Wc(e,n,r,l,t);case 7:return Pe(e,n,n.pendingProps,t),n.child;case 8:return Pe(e,n,n.pendingProps.children,t),n.child;case 12:return Pe(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,l=n.pendingProps,a=n.memoizedProps,i=l.value,X(ml,r._currentValue),r._currentValue=i,a!==null)if(fn(a.value,i)){if(a.children===l.children&&!Fe.current){n=On(e,n,t);break e}}else for(a=n.child,a!==null&&(a.return=n);a!==null;){var o=a.dependencies;if(o!==null){i=a.child;for(var c=o.firstContext;c!==null;){if(c.context===r){if(a.tag===1){c=_n(-1,t&-t),c.tag=2;var u=a.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?c.next=c:(c.next=f.next,f.next=c),u.pending=c}}a.lanes|=t,c=a.alternate,c!==null&&(c.lanes|=t),pi(a.return,t,n),o.lanes|=t;break}c=c.next}}else if(a.tag===10)i=a.type===n.type?null:a.child;else if(a.tag===18){if(i=a.return,i===null)throw Error(_(341));i.lanes|=t,o=i.alternate,o!==null&&(o.lanes|=t),pi(i,t,n),i=a.sibling}else i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===n){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}Pe(e,n,l.children,t),n=n.child}return n;case 9:return l=n.type,r=n.pendingProps.children,Qt(n,t),l=tn(l),r=r(l),n.flags|=1,Pe(e,n,r,t),n.child;case 14:return r=n.type,l=an(r,n.pendingProps),l=an(r.type,l),Qc(e,n,r,l,t);case 15:return Of(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:an(r,l),Ws(e,n),n.tag=1,De(r)?(e=!0,ul(n)):e=!1,Qt(n,t),Cf(n,r,l),gi(n,r,l,t),wi(null,n,r,!0,e,t);case 19:return zf(e,n,t);case 22:return Lf(e,n,t)}throw Error(_(156,n.tag))};function Yf(e,n){return kd(e,n)}function wx(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ze(e,n,t,r){return new wx(e,n,t,r)}function Ro(e){return e=e.prototype,!(!e||!e.isReactComponent)}function jx(e){if(typeof e=="function")return Ro(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ki)return 11;if(e===Gi)return 14}return 2}function Jn(e,n){var t=e.alternate;return t===null?(t=Ze(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function Gs(e,n,t,r,l,a){var i=2;if(r=e,typeof e=="function")Ro(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Lt:return mt(t.children,l,a,n);case Qi:i=8,l|=8;break;case Ba:return e=Ze(12,t,n,l|2),e.elementType=Ba,e.lanes=a,e;case $a:return e=Ze(13,t,n,l),e.elementType=$a,e.lanes=a,e;case Ha:return e=Ze(19,t,n,l),e.elementType=Ha,e.lanes=a,e;case id:return $l(t,l,a,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ld:i=10;break e;case ad:i=9;break e;case Ki:i=11;break e;case Gi:i=14;break e;case Fn:i=16,r=null;break e}throw Error(_(130,e==null?e:typeof e,""))}return n=Ze(i,t,n,l),n.elementType=e,n.type=r,n.lanes=a,n}function mt(e,n,t,r){return e=Ze(7,e,r,n),e.lanes=t,e}function $l(e,n,t,r){return e=Ze(22,e,r,n),e.elementType=id,e.lanes=t,e.stateNode={isHidden:!1},e}function Sa(e,n,t){return e=Ze(6,e,null,n),e.lanes=t,e}function _a(e,n,t){return n=Ze(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Nx(e,n,t,r,l){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=aa(0),this.expirationTimes=aa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=aa(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Oo(e,n,t,r,l,a,i,o,c){return e=new Nx(e,n,t,o,c),n===1?(n=1,a===!0&&(n|=8)):n=0,a=Ze(3,null,null,n),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},ho(a),e}function bx(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ot,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function Zf(e){if(!e)return et;e=e._reactInternals;e:{if(Et(e)!==e||e.tag!==1)throw Error(_(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(De(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(_(171))}if(e.tag===1){var t=e.type;if(De(t))return Yd(e,t,n)}return n}function em(e,n,t,r,l,a,i,o,c){return e=Oo(t,r,!0,e,l,a,i,o,c),e.context=Zf(null),t=e.current,r=Re(),l=Xn(t),a=_n(r,l),a.callback=n??null,Kn(t,a,l),e.current.lanes=l,us(e,l,r),Ie(e,r),e}function Hl(e,n,t,r){var l=n.current,a=Re(),i=Xn(l);return t=Zf(t),n.context===null?n.context=t:n.pendingContext=t,n=_n(a,i),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Kn(l,n,i),e!==null&&(dn(e,l,i,a),Hs(e,l,i)),i}function bl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function lu(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Lo(e,n){lu(e,n),(e=e.alternate)&&lu(e,n)}function kx(){return null}var nm=typeof reportError=="function"?reportError:function(e){console.error(e)};function To(e){this._internalRoot=e}ql.prototype.render=To.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(_(409));Hl(e,n,null,null)};ql.prototype.unmount=To.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;jt(function(){Hl(null,e,null,null)}),n[Pn]=null}};function ql(e){this._internalRoot=e}ql.prototype.unstable_scheduleHydration=function(e){if(e){var n=Od();e={blockedOn:null,target:e,priority:n};for(var t=0;t<In.length&&n!==0&&n<In[t].priority;t++);In.splice(t,0,e),t===0&&Td(e)}};function Ao(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Vl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function au(){}function Sx(e,n,t,r,l){if(l){if(typeof r=="function"){var a=r;r=function(){var u=bl(i);a.call(u)}}var i=em(n,r,e,0,null,!1,!1,"",au);return e._reactRootContainer=i,e[Pn]=i.current,Gr(e.nodeType===8?e.parentNode:e),jt(),i}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var o=r;r=function(){var u=bl(c);o.call(u)}}var c=Oo(e,0,!1,null,null,!1,!1,"",au);return e._reactRootContainer=c,e[Pn]=c.current,Gr(e.nodeType===8?e.parentNode:e),jt(function(){Hl(n,c,t,r)}),c}function Wl(e,n,t,r,l){var a=t._reactRootContainer;if(a){var i=a;if(typeof l=="function"){var o=l;l=function(){var c=bl(i);o.call(c)}}Hl(n,i,e,l)}else i=Sx(t,n,e,l,r);return bl(i)}Pd=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Cr(n.pendingLanes);t!==0&&(Yi(n,t|1),Ie(n,oe()),!(W&6)&&(nr=oe()+500,rt()))}break;case 13:jt(function(){var r=Rn(e,1);if(r!==null){var l=Re();dn(r,e,1,l)}}),Lo(e,1)}};Zi=function(e){if(e.tag===13){var n=Rn(e,134217728);if(n!==null){var t=Re();dn(n,e,134217728,t)}Lo(e,134217728)}};Rd=function(e){if(e.tag===13){var n=Xn(e),t=Rn(e,n);if(t!==null){var r=Re();dn(t,e,n,r)}Lo(e,n)}};Od=function(){return G};Ld=function(e,n){var t=G;try{return G=e,n()}finally{G=t}};Za=function(e,n,t){switch(n){case"input":if(Wa(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var l=zl(r);if(!l)throw Error(_(90));cd(r),Wa(r,l)}}}break;case"textarea":dd(e,t);break;case"select":n=t.value,n!=null&&Ht(e,!!t.multiple,n,!1)}};yd=Eo;vd=jt;var _x={usingClientEntryPoint:!1,Events:[fs,zt,zl,xd,gd,Eo]},wr={findFiberByHostInstance:ot,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ex={bundleType:wr.bundleType,version:wr.version,rendererPackageName:wr.rendererPackageName,rendererConfig:wr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Tn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Nd(e),e===null?null:e.stateNode},findFiberByHostInstance:wr.findFiberByHostInstance||kx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zs=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zs.isDisabled&&zs.supportsFiber)try{Ll=zs.inject(Ex),xn=zs}catch{}}Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_x;Ke.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ao(n))throw Error(_(200));return bx(e,n,null,t)};Ke.createRoot=function(e,n){if(!Ao(e))throw Error(_(299));var t=!1,r="",l=nm;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),n=Oo(e,1,!1,null,null,t,!1,r,l),e[Pn]=n.current,Gr(e.nodeType===8?e.parentNode:e),new To(n)};Ke.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(_(188)):(e=Object.keys(e).join(","),Error(_(268,e)));return e=Nd(n),e=e===null?null:e.stateNode,e};Ke.flushSync=function(e){return jt(e)};Ke.hydrate=function(e,n,t){if(!Vl(n))throw Error(_(200));return Wl(null,e,n,!0,t)};Ke.hydrateRoot=function(e,n,t){if(!Ao(e))throw Error(_(405));var r=t!=null&&t.hydratedSources||null,l=!1,a="",i=nm;if(t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),n=em(n,null,e,1,t??null,l,!1,a,i),e[Pn]=n.current,Gr(e),r)for(e=0;e<r.length;e++)t=r[e],l=t._getVersion,l=l(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,l]:n.mutableSourceEagerHydrationData.push(t,l);return new ql(n)};Ke.render=function(e,n,t){if(!Vl(n))throw Error(_(200));return Wl(null,e,n,!1,t)};Ke.unmountComponentAtNode=function(e){if(!Vl(e))throw Error(_(40));return e._reactRootContainer?(jt(function(){Wl(null,null,e,!1,function(){e._reactRootContainer=null,e[Pn]=null})}),!0):!1};Ke.unstable_batchedUpdates=Eo;Ke.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!Vl(t))throw Error(_(200));if(e==null||e._reactInternals===void 0)throw Error(_(38));return Wl(e,n,t,!1,r)};Ke.version="18.3.1-next-f1338f8080-20240426";function tm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(tm)}catch(e){console.error(e)}}tm(),nd.exports=Ke;var Cx=nd.exports,rm,iu=Cx;rm=iu.createRoot,iu.hydrateRoot;/**
 * @remix-run/router v1.23.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ss(){return ss=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},ss.apply(null,arguments)}var Hn;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Hn||(Hn={}));const ou="popstate";function Px(e){e===void 0&&(e={});function n(r,l){let{pathname:a,search:i,hash:o}=r.location;return Li("",{pathname:a,search:i,hash:o},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function t(r,l){return typeof l=="string"?l:kl(l)}return Ox(n,t,null,e)}function ce(e,n){if(e===!1||e===null||typeof e>"u")throw new Error(n)}function Mo(e,n){if(!e){typeof console<"u"&&console.warn(n);try{throw new Error(n)}catch{}}}function Rx(){return Math.random().toString(36).substr(2,8)}function cu(e,n){return{usr:e.state,key:e.key,idx:n}}function Li(e,n,t,r){return t===void 0&&(t=null),ss({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof n=="string"?ar(n):n,{state:t,key:n&&n.key||r||Rx()})}function kl(e){let{pathname:n="/",search:t="",hash:r=""}=e;return t&&t!=="?"&&(n+=t.charAt(0)==="?"?t:"?"+t),r&&r!=="#"&&(n+=r.charAt(0)==="#"?r:"#"+r),n}function ar(e){let n={};if(e){let t=e.indexOf("#");t>=0&&(n.hash=e.substr(t),e=e.substr(0,t));let r=e.indexOf("?");r>=0&&(n.search=e.substr(r),e=e.substr(0,r)),e&&(n.pathname=e)}return n}function Ox(e,n,t,r){r===void 0&&(r={});let{window:l=document.defaultView,v5Compat:a=!1}=r,i=l.history,o=Hn.Pop,c=null,u=f();u==null&&(u=0,i.replaceState(ss({},i.state,{idx:u}),""));function f(){return(i.state||{idx:null}).idx}function d(){o=Hn.Pop;let N=f(),m=N==null?null:N-u;u=N,c&&c({action:o,location:v.location,delta:m})}function p(N,m){o=Hn.Push;let h=Li(v.location,N,m);u=f()+1;let g=cu(h,u),b=v.createHref(h);try{i.pushState(g,"",b)}catch(k){if(k instanceof DOMException&&k.name==="DataCloneError")throw k;l.location.assign(b)}a&&c&&c({action:o,location:v.location,delta:1})}function x(N,m){o=Hn.Replace;let h=Li(v.location,N,m);u=f();let g=cu(h,u),b=v.createHref(h);i.replaceState(g,"",b),a&&c&&c({action:o,location:v.location,delta:0})}function y(N){let m=l.location.origin!=="null"?l.location.origin:l.location.href,h=typeof N=="string"?N:kl(N);return h=h.replace(/ $/,"%20"),ce(m,"No window.location.(origin|href) available to create URL for href: "+h),new URL(h,m)}let v={get action(){return o},get location(){return e(l,i)},listen(N){if(c)throw new Error("A history only accepts one active listener");return l.addEventListener(ou,d),c=N,()=>{l.removeEventListener(ou,d),c=null}},createHref(N){return n(l,N)},createURL:y,encodeLocation(N){let m=y(N);return{pathname:m.pathname,search:m.search,hash:m.hash}},push:p,replace:x,go(N){return i.go(N)}};return v}var uu;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(uu||(uu={}));function Lx(e,n,t){return t===void 0&&(t="/"),Tx(e,n,t)}function Tx(e,n,t,r){let l=typeof n=="string"?ar(n):n,a=zo(l.pathname||"/",t);if(a==null)return null;let i=sm(e);Ax(i);let o=null,c=Wx(a);for(let u=0;o==null&&u<i.length;++u)o=Hx(i[u],c);return o}function sm(e,n,t,r){n===void 0&&(n=[]),t===void 0&&(t=[]),r===void 0&&(r="");let l=(a,i,o)=>{let c={relativePath:o===void 0?a.path||"":o,caseSensitive:a.caseSensitive===!0,childrenIndex:i,route:a};c.relativePath.startsWith("/")&&(ce(c.relativePath.startsWith(r),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(r.length));let u=Yn([r,c.relativePath]),f=t.concat(c);a.children&&a.children.length>0&&(ce(a.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),sm(a.children,n,f,u)),!(a.path==null&&!a.index)&&n.push({path:u,score:Bx(u,a.index),routesMeta:f})};return e.forEach((a,i)=>{var o;if(a.path===""||!((o=a.path)!=null&&o.includes("?")))l(a,i);else for(let c of lm(a.path))l(a,i,c)}),n}function lm(e){let n=e.split("/");if(n.length===0)return[];let[t,...r]=n,l=t.endsWith("?"),a=t.replace(/\?$/,"");if(r.length===0)return l?[a,""]:[a];let i=lm(r.join("/")),o=[];return o.push(...i.map(c=>c===""?a:[a,c].join("/"))),l&&o.push(...i),o.map(c=>e.startsWith("/")&&c===""?"/":c)}function Ax(e){e.sort((n,t)=>n.score!==t.score?t.score-n.score:$x(n.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}const Mx=/^:[\w-]+$/,zx=3,Fx=2,Dx=1,Ix=10,Ux=-2,du=e=>e==="*";function Bx(e,n){let t=e.split("/"),r=t.length;return t.some(du)&&(r+=Ux),n&&(r+=Fx),t.filter(l=>!du(l)).reduce((l,a)=>l+(Mx.test(a)?zx:a===""?Dx:Ix),r)}function $x(e,n){return e.length===n.length&&e.slice(0,-1).every((r,l)=>r===n[l])?e[e.length-1]-n[n.length-1]:0}function Hx(e,n,t){let{routesMeta:r}=e,l={},a="/",i=[];for(let o=0;o<r.length;++o){let c=r[o],u=o===r.length-1,f=a==="/"?n:n.slice(a.length)||"/",d=qx({path:c.relativePath,caseSensitive:c.caseSensitive,end:u},f),p=c.route;if(!d)return null;Object.assign(l,d.params),i.push({params:l,pathname:Yn([a,d.pathname]),pathnameBase:Jx(Yn([a,d.pathnameBase])),route:p}),d.pathnameBase!=="/"&&(a=Yn([a,d.pathnameBase]))}return i}function qx(e,n){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[t,r]=Vx(e.path,e.caseSensitive,e.end),l=n.match(t);if(!l)return null;let a=l[0],i=a.replace(/(.)\/+$/,"$1"),o=l.slice(1);return{params:r.reduce((u,f,d)=>{let{paramName:p,isOptional:x}=f;if(p==="*"){let v=o[d]||"";i=a.slice(0,a.length-v.length).replace(/(.)\/+$/,"$1")}const y=o[d];return x&&!y?u[p]=void 0:u[p]=(y||"").replace(/%2F/g,"/"),u},{}),pathname:a,pathnameBase:i,pattern:e}}function Vx(e,n,t){n===void 0&&(n=!1),t===void 0&&(t=!0),Mo(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],l="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(i,o,c)=>(r.push({paramName:o,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),l+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?l+="\\/*$":e!==""&&e!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,n?void 0:"i"),r]}function Wx(e){try{return e.split("/").map(n=>decodeURIComponent(n).replace(/\//g,"%2F")).join("/")}catch(n){return Mo(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+n+").")),e}}function zo(e,n){if(n==="/")return e;if(!e.toLowerCase().startsWith(n.toLowerCase()))return null;let t=n.endsWith("/")?n.length-1:n.length,r=e.charAt(t);return r&&r!=="/"?null:e.slice(t)||"/"}const Qx=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Kx=e=>Qx.test(e);function Gx(e,n){n===void 0&&(n="/");let{pathname:t,search:r="",hash:l=""}=typeof e=="string"?ar(e):e,a;if(t)if(Kx(t))a=t;else{if(t.includes("//")){let i=t;t=am(t),Mo(!1,"Pathnames cannot have embedded double slashes - normalizing "+(i+" -> "+t))}t.startsWith("/")?a=fu(t.substring(1),"/"):a=fu(t,n)}else a=n;return{pathname:a,search:Yx(r),hash:Zx(l)}}function fu(e,n){let t=n.replace(/\/+$/,"").split("/");return e.split("/").forEach(l=>{l===".."?t.length>1&&t.pop():l!=="."&&t.push(l)}),t.length>1?t.join("/"):"/"}function Ea(e,n,t,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+n+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Xx(e){return e.filter((n,t)=>t===0||n.route.path&&n.route.path.length>0)}function Fo(e,n){let t=Xx(e);return n?t.map((r,l)=>l===t.length-1?r.pathname:r.pathnameBase):t.map(r=>r.pathnameBase)}function Do(e,n,t,r){r===void 0&&(r=!1);let l;typeof e=="string"?l=ar(e):(l=ss({},e),ce(!l.pathname||!l.pathname.includes("?"),Ea("?","pathname","search",l)),ce(!l.pathname||!l.pathname.includes("#"),Ea("#","pathname","hash",l)),ce(!l.search||!l.search.includes("#"),Ea("#","search","hash",l)));let a=e===""||l.pathname==="",i=a?"/":l.pathname,o;if(i==null)o=t;else{let d=n.length-1;if(!r&&i.startsWith("..")){let p=i.split("/");for(;p[0]==="..";)p.shift(),d-=1;l.pathname=p.join("/")}o=d>=0?n[d]:"/"}let c=Gx(l,o),u=i&&i!=="/"&&i.endsWith("/"),f=(a||i===".")&&t.endsWith("/");return!c.pathname.endsWith("/")&&(u||f)&&(c.pathname+="/"),c}const am=e=>e.replace(/\/\/+/g,"/"),Yn=e=>am(e.join("/")),Jx=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Yx=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,Zx=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function e0(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const im=["post","put","patch","delete"];new Set(im);const n0=["get",...im];new Set(n0);/**
 * React Router v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ls(){return ls=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},ls.apply(null,arguments)}const Io=j.createContext(null),t0=j.createContext(null),st=j.createContext(null),Ql=j.createContext(null),An=j.createContext({outlet:null,matches:[],isDataRoute:!1}),om=j.createContext(null);function r0(e,n){let{relative:t}=n===void 0?{}:n;ir()||ce(!1);let{basename:r,navigator:l}=j.useContext(st),{hash:a,pathname:i,search:o}=um(e,{relative:t}),c=i;return r!=="/"&&(c=i==="/"?r:Yn([r,i])),l.createHref({pathname:c,search:o,hash:a})}function ir(){return j.useContext(Ql)!=null}function or(){return ir()||ce(!1),j.useContext(Ql).location}function cm(e){j.useContext(st).static||j.useLayoutEffect(e)}function Xe(){let{isDataRoute:e}=j.useContext(An);return e?x0():s0()}function s0(){ir()||ce(!1);let e=j.useContext(Io),{basename:n,future:t,navigator:r}=j.useContext(st),{matches:l}=j.useContext(An),{pathname:a}=or(),i=JSON.stringify(Fo(l,t.v7_relativeSplatPath)),o=j.useRef(!1);return cm(()=>{o.current=!0}),j.useCallback(function(u,f){if(f===void 0&&(f={}),!o.current)return;if(typeof u=="number"){r.go(u);return}let d=Do(u,JSON.parse(i),a,f.relative==="path");e==null&&n!=="/"&&(d.pathname=d.pathname==="/"?n:Yn([n,d.pathname])),(f.replace?r.replace:r.push)(d,f.state,f)},[n,r,i,a,e])}function Kl(){let{matches:e}=j.useContext(An),n=e[e.length-1];return n?n.params:{}}function um(e,n){let{relative:t}=n===void 0?{}:n,{future:r}=j.useContext(st),{matches:l}=j.useContext(An),{pathname:a}=or(),i=JSON.stringify(Fo(l,r.v7_relativeSplatPath));return j.useMemo(()=>Do(e,JSON.parse(i),a,t==="path"),[e,i,a,t])}function l0(e,n){return a0(e,n)}function a0(e,n,t,r){ir()||ce(!1);let{navigator:l}=j.useContext(st),{matches:a}=j.useContext(An),i=a[a.length-1],o=i?i.params:{};i&&i.pathname;let c=i?i.pathnameBase:"/";i&&i.route;let u=or(),f;if(n){var d;let N=typeof n=="string"?ar(n):n;c==="/"||(d=N.pathname)!=null&&d.startsWith(c)||ce(!1),f=N}else f=u;let p=f.pathname||"/",x=p;if(c!=="/"){let N=c.replace(/^\//,"").split("/");x="/"+p.replace(/^\//,"").split("/").slice(N.length).join("/")}let y=Lx(e,{pathname:x}),v=d0(y&&y.map(N=>Object.assign({},N,{params:Object.assign({},o,N.params),pathname:Yn([c,l.encodeLocation?l.encodeLocation(N.pathname).pathname:N.pathname]),pathnameBase:N.pathnameBase==="/"?c:Yn([c,l.encodeLocation?l.encodeLocation(N.pathnameBase).pathname:N.pathnameBase])})),a,t,r);return n&&v?j.createElement(Ql.Provider,{value:{location:ls({pathname:"/",search:"",hash:"",state:null,key:"default"},f),navigationType:Hn.Pop}},v):v}function i0(){let e=p0(),n=e0(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),t=e instanceof Error?e.stack:null,l={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return j.createElement(j.Fragment,null,j.createElement("h2",null,"Unexpected Application Error!"),j.createElement("h3",{style:{fontStyle:"italic"}},n),t?j.createElement("pre",{style:l},t):null,null)}const o0=j.createElement(i0,null);class c0 extends j.Component{constructor(n){super(n),this.state={location:n.location,revalidation:n.revalidation,error:n.error}}static getDerivedStateFromError(n){return{error:n}}static getDerivedStateFromProps(n,t){return t.location!==n.location||t.revalidation!=="idle"&&n.revalidation==="idle"?{error:n.error,location:n.location,revalidation:n.revalidation}:{error:n.error!==void 0?n.error:t.error,location:t.location,revalidation:n.revalidation||t.revalidation}}componentDidCatch(n,t){console.error("React Router caught the following error during render",n,t)}render(){return this.state.error!==void 0?j.createElement(An.Provider,{value:this.props.routeContext},j.createElement(om.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function u0(e){let{routeContext:n,match:t,children:r}=e,l=j.useContext(Io);return l&&l.static&&l.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(l.staticContext._deepestRenderedBoundaryId=t.route.id),j.createElement(An.Provider,{value:n},r)}function d0(e,n,t,r){var l;if(n===void 0&&(n=[]),t===void 0&&(t=null),r===void 0&&(r=null),e==null){var a;if(!t)return null;if(t.errors)e=t.matches;else if((a=r)!=null&&a.v7_partialHydration&&n.length===0&&!t.initialized&&t.matches.length>0)e=t.matches;else return null}let i=e,o=(l=t)==null?void 0:l.errors;if(o!=null){let f=i.findIndex(d=>d.route.id&&(o==null?void 0:o[d.route.id])!==void 0);f>=0||ce(!1),i=i.slice(0,Math.min(i.length,f+1))}let c=!1,u=-1;if(t&&r&&r.v7_partialHydration)for(let f=0;f<i.length;f++){let d=i[f];if((d.route.HydrateFallback||d.route.hydrateFallbackElement)&&(u=f),d.route.id){let{loaderData:p,errors:x}=t,y=d.route.loader&&p[d.route.id]===void 0&&(!x||x[d.route.id]===void 0);if(d.route.lazy||y){c=!0,u>=0?i=i.slice(0,u+1):i=[i[0]];break}}}return i.reduceRight((f,d,p)=>{let x,y=!1,v=null,N=null;t&&(x=o&&d.route.id?o[d.route.id]:void 0,v=d.route.errorElement||o0,c&&(u<0&&p===0?(g0("route-fallback"),y=!0,N=null):u===p&&(y=!0,N=d.route.hydrateFallbackElement||null)));let m=n.concat(i.slice(0,p+1)),h=()=>{let g;return x?g=v:y?g=N:d.route.Component?g=j.createElement(d.route.Component,null):d.route.element?g=d.route.element:g=f,j.createElement(u0,{match:d,routeContext:{outlet:f,matches:m,isDataRoute:t!=null},children:g})};return t&&(d.route.ErrorBoundary||d.route.errorElement||p===0)?j.createElement(c0,{location:t.location,revalidation:t.revalidation,component:v,error:x,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0}}):h()},null)}var dm=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(dm||{}),fm=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(fm||{});function f0(e){let n=j.useContext(Io);return n||ce(!1),n}function m0(e){let n=j.useContext(t0);return n||ce(!1),n}function h0(e){let n=j.useContext(An);return n||ce(!1),n}function mm(e){let n=h0(),t=n.matches[n.matches.length-1];return t.route.id||ce(!1),t.route.id}function p0(){var e;let n=j.useContext(om),t=m0(),r=mm();return n!==void 0?n:(e=t.errors)==null?void 0:e[r]}function x0(){let{router:e}=f0(dm.UseNavigateStable),n=mm(fm.UseNavigateStable),t=j.useRef(!1);return cm(()=>{t.current=!0}),j.useCallback(function(l,a){a===void 0&&(a={}),t.current&&(typeof l=="number"?e.navigate(l):e.navigate(l,ls({fromRouteId:n},a)))},[e,n])}const mu={};function g0(e,n,t){mu[e]||(mu[e]=!0)}function y0(e,n){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function Ir(e){let{to:n,replace:t,state:r,relative:l}=e;ir()||ce(!1);let{future:a,static:i}=j.useContext(st),{matches:o}=j.useContext(An),{pathname:c}=or(),u=Xe(),f=Do(n,Fo(o,a.v7_relativeSplatPath),c,l==="path"),d=JSON.stringify(f);return j.useEffect(()=>u(JSON.parse(d),{replace:t,state:r,relative:l}),[u,d,l,t,r]),null}function ee(e){ce(!1)}function v0(e){let{basename:n="/",children:t=null,location:r,navigationType:l=Hn.Pop,navigator:a,static:i=!1,future:o}=e;ir()&&ce(!1);let c=n.replace(/^\/*/,"/"),u=j.useMemo(()=>({basename:c,navigator:a,static:i,future:ls({v7_relativeSplatPath:!1},o)}),[c,o,a,i]);typeof r=="string"&&(r=ar(r));let{pathname:f="/",search:d="",hash:p="",state:x=null,key:y="default"}=r,v=j.useMemo(()=>{let N=zo(f,c);return N==null?null:{location:{pathname:N,search:d,hash:p,state:x,key:y},navigationType:l}},[c,f,d,p,x,y,l]);return v==null?null:j.createElement(st.Provider,{value:u},j.createElement(Ql.Provider,{children:t,value:v}))}function w0(e){let{children:n,location:t}=e;return l0(Ti(n),t)}new Promise(()=>{});function Ti(e,n){n===void 0&&(n=[]);let t=[];return j.Children.forEach(e,(r,l)=>{if(!j.isValidElement(r))return;let a=[...n,l];if(r.type===j.Fragment){t.push.apply(t,Ti(r.props.children,a));return}r.type!==ee&&ce(!1),!r.props.index||!r.props.children||ce(!1);let i={id:r.props.id||a.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(i.children=Ti(r.props.children,a)),t.push(i)}),t}/**
 * React Router DOM v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ai(){return Ai=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},Ai.apply(null,arguments)}function j0(e,n){if(e==null)return{};var t={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(n.indexOf(r)!==-1)continue;t[r]=e[r]}return t}function N0(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function b0(e,n){return e.button===0&&(!n||n==="_self")&&!N0(e)}const k0=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],S0="6";try{window.__reactRouterVersion=S0}catch{}const _0="startTransition",hu=gh[_0];function E0(e){let{basename:n,children:t,future:r,window:l}=e,a=j.useRef();a.current==null&&(a.current=Px({window:l,v5Compat:!0}));let i=a.current,[o,c]=j.useState({action:i.action,location:i.location}),{v7_startTransition:u}=r||{},f=j.useCallback(d=>{u&&hu?hu(()=>c(d)):c(d)},[c,u]);return j.useLayoutEffect(()=>i.listen(f),[i,f]),j.useEffect(()=>y0(r),[r]),j.createElement(v0,{basename:n,children:t,location:o.location,navigationType:o.action,navigator:i,future:r})}const C0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",P0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,H=j.forwardRef(function(n,t){let{onClick:r,relative:l,reloadDocument:a,replace:i,state:o,target:c,to:u,preventScrollReset:f,viewTransition:d}=n,p=j0(n,k0),{basename:x}=j.useContext(st),y,v=!1;if(typeof u=="string"&&P0.test(u)&&(y=u,C0))try{let g=new URL(window.location.href),b=u.startsWith("//")?new URL(g.protocol+u):new URL(u),k=zo(b.pathname,x);b.origin===g.origin&&k!=null?u=k+b.search+b.hash:v=!0}catch{}let N=r0(u,{relative:l}),m=R0(u,{replace:i,state:o,target:c,preventScrollReset:f,relative:l,viewTransition:d});function h(g){r&&r(g),g.defaultPrevented||m(g)}return j.createElement("a",Ai({},p,{href:y||N,onClick:v||a?r:h,ref:t,target:c}))});var pu;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(pu||(pu={}));var xu;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(xu||(xu={}));function R0(e,n){let{target:t,replace:r,state:l,preventScrollReset:a,relative:i,viewTransition:o}=n===void 0?{}:n,c=Xe(),u=or(),f=um(e,{relative:i});return j.useCallback(d=>{if(b0(d,t)){d.preventDefault();let p=r!==void 0?r:kl(u)===kl(f);c(e,{replace:p,state:l,preventScrollReset:a,relative:i,viewTransition:o})}},[u,c,f,r,l,t,e,a,i,o])}/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hm=(...e)=>e.filter((n,t,r)=>!!n&&n.trim()!==""&&r.indexOf(n)===t).join(" ").trim();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L0=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(n,t,r)=>r?r.toUpperCase():t.toLowerCase());/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gu=e=>{const n=L0(e);return n.charAt(0).toUpperCase()+n.slice(1)};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ca={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T0=e=>{for(const n in e)if(n.startsWith("aria-")||n==="role"||n==="title")return!0;return!1},A0=j.createContext({}),M0=()=>j.useContext(A0),z0=j.forwardRef(({color:e,size:n,strokeWidth:t,absoluteStrokeWidth:r,className:l="",children:a,iconNode:i,...o},c)=>{const{size:u=24,strokeWidth:f=2,absoluteStrokeWidth:d=!1,color:p="currentColor",className:x=""}=M0()??{},y=r??d?Number(t??f)*24/Number(n??u):t??f;return j.createElement("svg",{ref:c,...Ca,width:n??u??Ca.width,height:n??u??Ca.height,stroke:e??p,strokeWidth:y,className:hm("lucide",x,l),...!a&&!T0(o)&&{"aria-hidden":"true"},...o},[...i.map(([v,N])=>j.createElement(v,N)),...Array.isArray(a)?a:[a]])});/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U=(e,n)=>{const t=j.forwardRef(({className:r,...l},a)=>j.createElement(z0,{ref:a,iconNode:n,className:hm(`lucide-${O0(gu(e))}`,`lucide-${e}`,r),...l}));return t.displayName=gu(e),t};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],D0=U("activity",F0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Ln=U("arrow-left",I0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],ve=U("arrow-right",U0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B0=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],$0=U("arrow-up-right",B0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],q0=U("badge-check",H0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],Sl=U("boxes",V0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0=[["path",{d:"M16 14v2.2l1.6 1",key:"fo4ql5"}],["path",{d:"M16 2v3",key:"otl347"}],["path",{d:"M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338",key:"7hb8p4"}],["path",{d:"M3 9h5.859",key:"numkqi"}],["path",{d:"M8 2v3",key:"1ioesn"}],["circle",{cx:"16",cy:"16",r:"6",key:"qoo3c4"}]],ht=U("calendar-clock",W0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q0=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 13h.01",key:"1sbv64"}],["path",{d:"M12 13h.01",key:"y0uutt"}],["path",{d:"M16 13h.01",key:"wip0gl"}],["path",{d:"M8 17h.01",key:"p3bg7i"}],["path",{d:"M12 17h.01",key:"p32p05"}],["path",{d:"M16 17h.01",key:"ql8jdd"}]],K0=U("calendar-days",Q0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],X0=U("chevron-down",G0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],Y0=U("circle-alert",J0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z0=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],eg=U("circle-check-big",Z0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Uo=U("circle-check",ng);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]],rg=U("clock",tg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]],lg=U("credit-card",sg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],_l=U("eye-off",ag);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],as=U("eye",ig);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],cg=U("file-text",og);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],yu=U("house",ug);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["path",{d:"M6 3h12",key:"ggurg9"}],["path",{d:"M6 8h12",key:"6g4wlu"}],["path",{d:"m6 13 8.5 8",key:"u1kupk"}],["path",{d:"M6 13h3",key:"wdp6ag"}],["path",{d:"M9 13c6.667 0 6.667-10 0-10",key:"1nkvk2"}]],fg=U("indian-rupee",dg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]],hg=U("layout-dashboard",mg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]],Mi=U("lock-keyhole",pg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Ur=U("lock",xg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],vu=U("log-out",gg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],El=U("mail",yg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],wg=U("menu",vg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=[["path",{d:"M5 12h14",key:"1ays0h"}]],pm=U("minus",jg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ng=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],en=U("package",Ng);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],kg=U("phone",bg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=[["path",{d:"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z",key:"wa1lgi"}],["path",{d:"m8.5 8.5 7 7",key:"rvfmvr"}]],_g=U("pill",Sg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eg=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Gl=U("plus",Eg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cg=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],Pg=U("printer",Cg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rg=[["path",{d:"M12 17V7",key:"pyj7ub"}],["path",{d:"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8",key:"1elt7d"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",key:"ycz6yz"}]],xm=U("receipt",Rg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Og=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Nt=U("refresh-cw",Og);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lg=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],En=U("search",Lg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ue=U("shield-check",Tg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag=[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]],pt=U("shopping-bag",Ag);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],Xs=U("shopping-cart",Mg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],Fg=U("sliders-horizontal",zg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dg=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],gm=U("trash-2",Dg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ig=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],Ug=U("trending-up",Ig);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],yn=U("triangle-alert",Bg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $g=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]],ym=U("truck",$g);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hg=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],vn=U("user",Hg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qg=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],vm=U("x",qg);function wm(e,n){return function(){return e.apply(n,arguments)}}const{toString:Vg}=Object.prototype,{getPrototypeOf:tr}=Object,{iterator:hs,toStringTag:jm}=Symbol,Cl=(({hasOwnProperty:e})=>(n,t)=>e.call(n,t))(Object.prototype),is=(e,n)=>{let t=e;const r=[];for(;t!=null&&t!==Object.prototype;){if(r.indexOf(t)!==-1)return!1;if(r.push(t),Cl(t,n))return!0;t=tr(t)}return!1},Wg=(e,n)=>e!=null&&is(e,n)?e[n]:void 0,Bo=(e=>n=>{const t=Vg.call(n);return e[t]||(e[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),sn=e=>(e=e.toLowerCase(),n=>Bo(n)===e),Xl=e=>n=>typeof n===e,{isArray:bt}=Array,kt=Xl("undefined");function cr(e){return e!==null&&!kt(e)&&e.constructor!==null&&!kt(e.constructor)&&Be(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}const Nm=sn("ArrayBuffer");function Qg(e){let n;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?n=ArrayBuffer.isView(e):n=e&&e.buffer&&Nm(e.buffer),n}const Kg=Xl("string"),Be=Xl("function"),bm=Xl("number"),ur=e=>e!==null&&typeof e=="object",Gg=e=>e===!0||e===!1,Js=e=>{if(!ur(e))return!1;const n=tr(e);return(n===null||n===Object.prototype||tr(n)===null)&&!is(e,jm)&&!is(e,hs)},Xg=e=>{if(!ur(e)||cr(e))return!1;try{return Object.keys(e).length===0&&Object.getPrototypeOf(e)===Object.prototype}catch{return!1}},Jg=sn("Date"),Yg=sn("File"),Zg=e=>!!(e&&typeof e.uri<"u"),ey=e=>e&&typeof e.getParts<"u",ny=sn("Blob"),ty=sn("FileList"),ry=sn("Set"),sy=e=>ur(e)&&Be(e.pipe);function ly(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const wu=ly(),ju=typeof wu.FormData<"u"?wu.FormData:void 0,ay=e=>{if(!e)return!1;if(ju&&e instanceof ju)return!0;const n=tr(e);if(!n||n===Object.prototype||!Be(e.append))return!1;const t=Bo(e);return t==="formdata"||t==="object"&&Be(e.toString)&&e.toString()==="[object FormData]"},iy=sn("URLSearchParams"),[oy,cy,uy,dy]=["ReadableStream","Request","Response","Headers"].map(sn),fy=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function ps(e,n,{allOwnKeys:t=!1}={}){if(e===null||typeof e>"u")return;let r,l;if(typeof e!="object"&&(e=[e]),bt(e))for(r=0,l=e.length;r<l;r++)n.call(null,e[r],r,e);else{if(cr(e))return;const a=t?Object.getOwnPropertyNames(e):Object.keys(e),i=a.length;let o;for(r=0;r<i;r++)o=a[r],n.call(null,e[o],o,e)}}function km(e,n){if(cr(e))return null;n=n.toLowerCase();const t=Object.keys(e);let r=t.length,l;for(;r-- >0;)if(l=t[r],n===l.toLowerCase())return l;return null}const dt=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Sm=e=>!kt(e)&&e!==dt;function zi(...e){const{caseless:n,skipUndefined:t}=Sm(this)&&this||{},r={},l=(a,i)=>{if(i==="__proto__"||i==="constructor"||i==="prototype")return;const o=n&&typeof i=="string"&&km(r,i)||i,c=Cl(r,o)?r[o]:void 0;Js(c)&&Js(a)?r[o]=zi(c,a):Js(a)?r[o]=zi({},a):bt(a)?r[o]=a.slice():(!t||!kt(a))&&(r[o]=a)};for(let a=0,i=e.length;a<i;a++){const o=e[a];if(!o||cr(o)||(ps(o,l),typeof o!="object"||bt(o)))continue;const c=Object.getOwnPropertySymbols(o);for(let u=0;u<c.length;u++){const f=c[u];ky.call(o,f)&&l(o[f],f)}}return r}const my=(e,n,t,{allOwnKeys:r}={})=>(ps(n,(l,a)=>{t&&Be(l)?Object.defineProperty(e,a,{__proto__:null,value:wm(l,t),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(e,a,{__proto__:null,value:l,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:r}),e),hy=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),py=(e,n,t,r)=>{e.prototype=Object.create(n.prototype,r),Object.defineProperty(e.prototype,"constructor",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(e,"super",{__proto__:null,value:n.prototype}),t&&Object.assign(e.prototype,t)},xy=(e,n,t,r)=>{let l,a,i;const o={};if(n=n||{},e==null)return n;do{for(l=Object.getOwnPropertyNames(e),a=l.length;a-- >0;)i=l[a],(!r||r(i,e,n))&&!o[i]&&(n[i]=e[i],o[i]=!0);e=t!==!1&&tr(e)}while(e&&(!t||t(e,n))&&e!==Object.prototype);return n},gy=(e,n,t)=>{e=String(e),(t===void 0||t>e.length)&&(t=e.length),t-=n.length;const r=e.indexOf(n,t);return r!==-1&&r===t},yy=e=>{if(!e)return null;if(bt(e))return e;let n=e.length;if(!bm(n))return null;const t=new Array(n);for(;n-- >0;)t[n]=e[n];return t},vy=(e=>n=>e&&n instanceof e)(typeof Uint8Array<"u"&&tr(Uint8Array)),wy=(e,n)=>{const r=(e&&e[hs]).call(e);let l;for(;(l=r.next())&&!l.done;){const a=l.value;n.call(e,a[0],a[1])}},jy=(e,n)=>{let t;const r=[];for(;(t=e.exec(n))!==null;)r.push(t);return r},Ny=sn("HTMLFormElement"),by=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,r,l){return r.toUpperCase()+l}),{propertyIsEnumerable:ky}=Object.prototype,Sy=sn("RegExp"),_m=(e,n)=>{const t=Object.getOwnPropertyDescriptors(e),r={};ps(t,(l,a)=>{let i;(i=n(l,a,e))!==!1&&(r[a]=i||l)}),Object.defineProperties(e,r)},_y=e=>{_m(e,(n,t)=>{if(Be(e)&&["arguments","caller","callee"].includes(t))return!1;const r=e[t];if(Be(r)){if(n.enumerable=!1,"writable"in n){n.writable=!1;return}n.set||(n.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},Ey=(e,n)=>{const t={},r=l=>{l.forEach(a=>{t[a]=!0})};return bt(e)?r(e):r(String(e).split(n)),t},Cy=()=>{},Py=(e,n)=>e!=null&&Number.isFinite(e=+e)?e:n;function Ry(e){return!!(e&&Be(e.append)&&e[jm]==="FormData"&&e[hs])}const Oy=e=>{const n=new WeakSet,t=r=>{if(ur(r)){if(n.has(r))return;if(cr(r))return r;if(!("toJSON"in r)){n.add(r);let l;if(ry(r)){l=[];for(const a of r){const i=t(a);!kt(i)&&l.push(i)}}else l=bt(r)?[]:{},ps(r,(a,i)=>{const o=t(a);!kt(o)&&(l[i]=o)});return n.delete(r),l}}return r};return t(e)},Ly=sn("AsyncFunction"),Ty=e=>e&&(ur(e)||Be(e))&&Be(e.then)&&Be(e.catch),Em=((e,n)=>e?setImmediate:n?((t,r)=>(dt.addEventListener("message",({source:l,data:a})=>{l===dt&&a===t&&r.length&&r.shift()()},!1),l=>{r.push(l),dt.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",Be(dt.postMessage)),Ay=typeof queueMicrotask<"u"?queueMicrotask.bind(dt):typeof process<"u"&&process.nextTick||Em,Cm=e=>e!=null&&Be(e[hs]),My=e=>e!=null&&is(e,hs)&&Cm(e),w={isArray:bt,isArrayBuffer:Nm,isBuffer:cr,isFormData:ay,isArrayBufferView:Qg,isString:Kg,isNumber:bm,isBoolean:Gg,isObject:ur,isPlainObject:Js,isEmptyObject:Xg,isReadableStream:oy,isRequest:cy,isResponse:uy,isHeaders:dy,isUndefined:kt,isDate:Jg,isFile:Yg,isReactNativeBlob:Zg,isReactNative:ey,isBlob:ny,isRegExp:Sy,isFunction:Be,isStream:sy,isURLSearchParams:iy,isTypedArray:vy,isFileList:ty,forEach:ps,merge:zi,extend:my,trim:fy,stripBOM:hy,inherits:py,toFlatObject:xy,kindOf:Bo,kindOfTest:sn,endsWith:gy,toArray:yy,forEachEntry:wy,matchAll:jy,isHTMLForm:Ny,hasOwnProperty:Cl,hasOwnProp:Cl,hasOwnInPrototypeChain:is,getSafeProp:Wg,reduceDescriptors:_m,freezeMethods:_y,toObjectSet:Ey,toCamelCase:by,noop:Cy,toFiniteNumber:Py,findKey:km,global:dt,isContextDefined:Sm,isSpecCompliantForm:Ry,toJSONObject:Oy,isAsyncFn:Ly,isThenable:Ty,setImmediate:Em,asap:Ay,isIterable:Cm,isSafeIterable:My},zy=w.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),Fy=e=>{const n={};let t,r,l;return e&&e.split(`
`).forEach(function(i){l=i.indexOf(":"),t=i.substring(0,l).trim().toLowerCase(),r=i.substring(l+1).trim();const o=w.hasOwnProp(n,t);!t||o&&w.hasOwnProp(zy,t)||(t==="set-cookie"?o?n[t].push(r):n[t]=[r]:n[t]=o?n[t]+", "+r:r)}),n};function Dy(e){let n=0,t=e.length;for(;n<t;){const r=e.charCodeAt(n);if(r!==9&&r!==32)break;n+=1}for(;t>n;){const r=e.charCodeAt(t-1);if(r!==9&&r!==32)break;t-=1}return n===0&&t===e.length?e:e.slice(n,t)}const Iy=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),Uy=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function $o(e,n){return w.isArray(e)?e.map(t=>$o(t,n)):Dy(String(e).replace(n,""))}const By=e=>$o(e,Iy),$y=e=>$o(e,Uy);function Pm(e){const n=Object.create(null);return w.forEach(e.toJSON(),(t,r)=>{n[r]=$y(t)}),n}const Nu=Symbol("internals");function jr(e){return e&&String(e).trim().toLowerCase()}function Ys(e){return e===!1||e==null?e:w.isArray(e)?e.map(Ys):By(String(e))}function Hy(e){const n=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;for(;r=t.exec(e);)n[r[1]]=r[2];return n}const qy=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function Pa(e){let n=0,t=e.length;for(;n<t;){const r=e.charCodeAt(n);if(r!==9&&r!==32)break;n+=1}for(;t>n;){const r=e.charCodeAt(t-1);if(r!==9&&r!==32)break;t-=1}return n===0&&t===e.length?e:e.slice(n,t)}function Vy(e){const n=e.length-1;if(n<1||e.charCodeAt(0)!==34||e.charCodeAt(n)!==34)return e;let t="";for(let r=1;r<n;r++){const l=e.charCodeAt(r);if(l===34||l===92&&(r+=1,r>=n))return e;t+=e[r]}return t}function Wy(e){const n=Object.create(null),t=String(e);let r=0,l=!1,a=!1;function i(o){const c=Pa(t.slice(r,o)),u=c.indexOf("=");if(u<1)return;const f=Pa(c.slice(0,u));if(!qy.test(f))return;const d=f.toLowerCase();if(d==="__proto__"||d==="constructor"||d==="prototype")return;const p=Pa(c.slice(u+1));n[d]=Vy(p)}for(let o=0;o<t.length;o++){const c=t.charCodeAt(o);l?a?a=!1:c===92?a=!0:c===34&&(l=!1):c===34?l=!0:(c===44||c===59)&&(i(o),r=o+1)}return i(t.length),n}const Qy=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());function Ra(e,n,t,r,l){if(w.isFunction(r))return r.call(this,n,t);if(l&&(n=t),!!w.isString(n)){if(w.isString(r))return n.indexOf(r)!==-1;if(w.isRegExp(r))return r.test(n)}}function Ky(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(n,t,r)=>t.toUpperCase()+r)}function Gy(e,n){const t=w.toCamelCase(" "+n);["get","set","has"].forEach(r=>{Object.defineProperty(e,r+t,{__proto__:null,value:function(l,a,i){return this[r].call(this,n,l,a,i)},configurable:!0})})}let _e=class{constructor(n){n&&this.set(n)}set(n,t,r){const l=this;function a(o,c,u){const f=jr(c);if(!f)return;const d=w.findKey(l,f);(!d||l[d]===void 0||u===!0||u===void 0&&l[d]!==!1)&&(l[d||c]=Ys(o))}const i=(o,c)=>w.forEach(o,(u,f)=>a(u,f,c));if(w.isPlainObject(n)||n instanceof this.constructor)i(n,t);else if(w.isString(n)&&(n=n.trim())&&!Qy(n))i(Fy(n),t);else if(w.isObject(n)&&w.isSafeIterable(n)){let o=Object.create(null),c,u;for(const f of n){if(!w.isArray(f))throw new TypeError("Object iterator must return a key-value pair");u=f[0],w.hasOwnProp(o,u)?(c=o[u],o[u]=w.isArray(c)?[...c,f[1]]:[c,f[1]]):o[u]=f[1]}i(o,t)}else n!=null&&a(t,n,r);return this}get(n,t){if(n=jr(n),n){const r=w.findKey(this,n);if(r){const l=this[r];if(!t)return l;if(t===!0)return Hy(l);if(w.isFunction(t))return t.call(this,l,r);if(w.isRegExp(t))return t.exec(l);throw new TypeError("parser must be boolean|regexp|function")}}}has(n,t){if(n=jr(n),n){const r=w.findKey(this,n);return!!(r&&this[r]!==void 0&&(!t||Ra(this,this[r],r,t)))}return!1}delete(n,t){const r=this;let l=!1;function a(i){if(i=jr(i),i){const o=w.findKey(r,i);o&&(!t||Ra(r,r[o],o,t))&&(delete r[o],l=!0)}}return w.isArray(n)?n.forEach(a):a(n),l}clear(n){const t=Object.keys(this);let r=t.length,l=!1;for(;r--;){const a=t[r];(!n||Ra(this,this[a],a,n,!0))&&(delete this[a],l=!0)}return l}normalize(n){const t=this,r={};return w.forEach(this,(l,a)=>{const i=w.findKey(r,a);if(i){t[i]=Ys(l),delete t[a];return}const o=n?Ky(a):String(a).trim();o!==a&&delete t[a],t[o]=Ys(l),r[o]=!0}),this}concat(...n){return this.constructor.concat(this,...n)}toJSON(n){const t=Object.create(null);return w.forEach(this,(r,l)=>{r!=null&&r!==!1&&(t[l]=n&&w.isArray(r)?r.join(", "):r)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([n,t])=>n+": "+t).join(`
`)}getSetCookie(){const n=this.get("set-cookie");return w.isArray(n)?n:n==null||n===!1?[]:[n]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(n){return n instanceof this?n:new this(n)}static parseParameters(n){return Wy(n)}static concat(n,...t){const r=new this(n);return t.forEach(l=>r.set(l)),r}static accessor(n){const r=(this[Nu]=this[Nu]={accessors:{}}).accessors,l=this.prototype;function a(i){const o=jr(i);r[o]||(Gy(l,i),r[o]=!0)}return w.isArray(n)?n.forEach(a):a(n),this}};_e.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);w.reduceDescriptors(_e.prototype,({value:e},n)=>{let t=n[0].toUpperCase()+n.slice(1);return{get:()=>e,set(r){this[t]=r}}});w.freezeMethods(_e);const Pl="[REDACTED ****]";function Xy(e){if(w.hasOwnProp(e,"toJSON"))return!0;let n=Object.getPrototypeOf(e);for(;n&&n!==Object.prototype;){if(w.hasOwnProp(n,"toJSON"))return!0;n=Object.getPrototypeOf(n)}return!1}function Jy(e,n){const t=new Set(n.map(a=>String(a).toLowerCase())),r=[],l=a=>{if(a===null||typeof a!="object"||w.isBuffer(a))return a;if(r.indexOf(a)!==-1)return;a instanceof _e&&(a=a.toJSON()),r.push(a);let i;if(w.isArray(a))i=[],a.forEach((o,c)=>{const u=l(o);w.isUndefined(u)||(i[c]=u)});else{if(!w.isPlainObject(a)&&Xy(a))return r.pop(),a;i=Object.create(null);for(const[o,c]of Object.entries(a)){const u=t.has(o.toLowerCase())?Pl:l(c);w.isUndefined(u)||(i[o]=u)}}return r.pop(),i};return l(e)}function bu(e){try{return String(e)}catch{return""}}function Yy(e){return e.errors.map(t=>{try{return t&&t.message?bu(t.message):bu(t)}catch{return""}}).filter(Boolean).join("; ")||e.name||"AggregateError"}let R=class Rm extends Error{static from(n,t,r,l,a,i){let o=n.message;!o&&w.isArray(n.errors)&&n.errors.length&&(o=Yy(n));const c=new Rm(o,t||n.code,r,l,a);return Object.defineProperty(c,"cause",{__proto__:null,value:n,writable:!0,enumerable:!1,configurable:!0}),c.name=n.name,n.status!=null&&c.status==null&&(c.status=n.status),i&&Object.assign(c,i),c}constructor(n,t,r,l,a){super(n),Object.defineProperty(this,"message",{__proto__:null,value:n,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,t&&(this.code=t),r&&(this.config=r),l&&(this.request=l),a&&(this.response=a,this.status=a.status)}toJSON(){const n=this.config,t=n&&w.hasOwnProp(n,"redact")?n.redact:void 0,r=w.isArray(t)&&t.length>0?Jy(n,t):w.toJSONObject(n);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:r,code:this.code,status:this.status}}};R.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";R.ERR_BAD_OPTION="ERR_BAD_OPTION";R.ECONNABORTED="ECONNABORTED";R.ETIMEDOUT="ETIMEDOUT";R.ECONNREFUSED="ECONNREFUSED";R.ERR_NETWORK="ERR_NETWORK";R.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";R.ERR_DEPRECATED="ERR_DEPRECATED";R.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";R.ERR_BAD_REQUEST="ERR_BAD_REQUEST";R.ERR_CANCELED="ERR_CANCELED";R.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";R.ERR_INVALID_URL="ERR_INVALID_URL";R.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const Zy=null,Om=100;function Fi(e){return w.isPlainObject(e)||w.isArray(e)}function Lm(e){return w.endsWith(e,"[]")?e.slice(0,-2):e}function Oa(e,n,t){return e?e.concat(n).map(function(l,a){return l=Lm(l),!t&&a?"["+l+"]":l}).join(t?".":""):n}function ev(e){return w.isArray(e)&&!e.some(Fi)}const nv=w.toFlatObject(w,{},null,function(n){return/^is[A-Z]/.test(n)});function Jl(e,n,t){if(!w.isObject(e))throw new TypeError("target must be an object");n=n||new FormData,t=w.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(h,g){return!w.isUndefined(g[h])});const r=t.metaTokens,l=t.visitor||y,a=t.dots,i=t.indexes,o=t.Blob||typeof Blob<"u"&&Blob,c=t.maxDepth===void 0?Om:t.maxDepth,u=o&&w.isSpecCompliantForm(n),f=[];if(!w.isFunction(l))throw new TypeError("visitor must be a function");function d(m){if(m===null)return"";if(w.isDate(m))return m.toISOString();if(w.isBoolean(m))return m.toString();if(!u&&w.isBlob(m))throw new R("Blob is not supported. Use a Buffer instead.");if(w.isArrayBuffer(m)||w.isTypedArray(m)){if(u&&typeof o=="function")return new o([m]);throw new R("Blob is not supported. Use a Buffer instead.",R.ERR_NOT_SUPPORT)}return m}function p(m){if(m>c)throw new R("Object is too deeply nested ("+m+" levels). Max depth: "+c,R.ERR_FORM_DATA_DEPTH_EXCEEDED)}function x(m,h){if(c===1/0)return JSON.stringify(m);const g=[];return JSON.stringify(m,function(k,C){if(!w.isObject(C))return C;for(;g.length&&g[g.length-1]!==this;)g.pop();return g.push(C),p(h+g.length-1),C})}function y(m,h,g){let b=m;if(w.isReactNative(n)&&w.isReactNativeBlob(m))return n.append(Oa(g,h,a),d(m)),!1;if(m&&!g&&typeof m=="object"){if(w.endsWith(h,"{}"))h=r?h:h.slice(0,-2),m=x(m,1);else if(w.isArray(m)&&ev(m)||(w.isFileList(m)||w.endsWith(h,"[]"))&&(b=w.toArray(m)))return h=Lm(h),b.forEach(function(C,O){!(w.isUndefined(C)||C===null)&&n.append(i===!0?Oa([h],O,a):i===null?h:h+"[]",d(C))}),!1}return Fi(m)?!0:(n.append(Oa(g,h,a),d(m)),!1)}const v=Object.assign(nv,{defaultVisitor:y,convertValue:d,isVisitable:Fi});function N(m,h,g=0){if(!w.isUndefined(m)){if(p(g),f.indexOf(m)!==-1)throw new Error("Circular reference detected in "+h.join("."));f.push(m),w.forEach(m,function(k,C){(!(w.isUndefined(k)||k===null)&&l.call(n,k,w.isString(C)?C.trim():C,h,v))===!0&&N(k,h?h.concat(C):[C],g+1)}),f.pop()}}if(!w.isObject(e))throw new TypeError("data must be an object");return N(e),n}function ku(e){const n={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(e).replace(/[!'()~]|%20/g,function(r){return n[r]})}function Ho(e,n){this._pairs=[],e&&Jl(e,this,n)}const Tm=Ho.prototype;Tm.append=function(n,t){this._pairs.push([n,t])};Tm.toString=function(n){const t=n?r=>n.call(this,r,ku):ku;return this._pairs.map(function(l){return t(l[0])+"="+t(l[1])},"").join("&")};function tv(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function Am(e,n,t){if(!n)return e;e=e||"";const r=w.isFunction(t)?{serialize:t}:t,l=w.getSafeProp(r,"encode")||tv,a=w.getSafeProp(r,"serialize");let i;if(a?i=a(n,r):i=w.isURLSearchParams(n)?n.toString():new Ho(n,r).toString(l),i){const o=e.indexOf("#");o!==-1&&(e=e.slice(0,o)),e+=(e.indexOf("?")===-1?"?":"&")+i}return e}class Su{constructor(){this.handlers=[]}use(n,t,r){return this.handlers.push({fulfilled:n,rejected:t,synchronous:r?r.synchronous:!1,runWhen:r?r.runWhen:null}),this.handlers.length-1}eject(n){this.handlers[n]&&(this.handlers[n]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(n){w.forEach(this.handlers,function(r){r!==null&&n(r)})}}const qo={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},rv=typeof URLSearchParams<"u"?URLSearchParams:Ho,sv=typeof FormData<"u"?FormData:null,lv=typeof Blob<"u"?Blob:null,av={isBrowser:!0,classes:{URLSearchParams:rv,FormData:sv,Blob:lv},protocols:["http","https","file","blob","url","data"]},Vo=typeof window<"u"&&typeof document<"u",Di=typeof navigator=="object"&&navigator||void 0,iv=Vo&&(!Di||["ReactNative","NativeScript","NS"].indexOf(Di.product)<0),ov=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",cv=Vo&&window.location.href||"http://localhost",uv=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Vo,hasStandardBrowserEnv:iv,hasStandardBrowserWebWorkerEnv:ov,navigator:Di,origin:cv},Symbol.toStringTag,{value:"Module"})),ge={...uv,...av};function dv(e,n){return Jl(e,new ge.classes.URLSearchParams,{visitor:function(t,r,l,a){return ge.isNode&&w.isBuffer(t)?(this.append(r,t.toString("base64")),!1):a.defaultVisitor.apply(this,arguments)},...n})}const _u=Om;function Mm(e){if(e>_u)throw new R("FormData field is too deeply nested ("+e+" levels). Max depth: "+_u,R.ERR_FORM_DATA_DEPTH_EXCEEDED)}function fv(e){const n=[],t=/[^.[\]]+|\[([^.[\]]*)]/g;let r;for(;(r=t.exec(e))!==null;)Mm(n.length),n.push(r[0]==="[]"?"":r[1]||r[0]);return n}function mv(e){const n={},t=Object.keys(e);let r;const l=t.length;let a;for(r=0;r<l;r++)a=t[r],n[a]=e[a];return n}function zm(e){function n(t,r,l,a){Mm(a);let i=t[a++];if(i==="__proto__")return!0;const o=Number.isFinite(+i),c=a>=t.length;return i=!i&&w.isArray(l)?l.length:i,c?(w.hasOwnProp(l,i)?l[i]=w.isArray(l[i])?l[i].concat(r):[l[i],r]:l[i]=r,!o):((!w.hasOwnProp(l,i)||!w.isObject(l[i]))&&(l[i]=[]),n(t,r,l[i],a)&&w.isArray(l[i])&&(l[i]=mv(l[i])),!o)}if(w.isFormData(e)&&w.isFunction(e.entries)){const t={};return w.forEachEntry(e,(r,l)=>{n(fv(r),l,t,0)}),t}return null}const Rt=(e,n)=>e!=null&&w.hasOwnProp(e,n)?e[n]:void 0;function hv(e,n,t){if(w.isString(e))try{return(n||JSON.parse)(e),w.trim(e)}catch(r){if(r.name!=="SyntaxError")throw r}return(t||JSON.stringify)(e)}const xs={transitional:qo,adapter:["xhr","http","fetch"],transformRequest:[function(n,t){const r=t.getContentType()||"",l=r.indexOf("application/json")>-1,a=w.isObject(n);if(a&&w.isHTMLForm(n)&&(n=new FormData(n)),w.isFormData(n))return l?JSON.stringify(zm(n)):n;if(w.isArrayBuffer(n)||w.isBuffer(n)||w.isStream(n)||w.isFile(n)||w.isBlob(n)||w.isReadableStream(n))return n;if(w.isArrayBufferView(n))return n.buffer;if(w.isURLSearchParams(n))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),n.toString();let o;if(a){const c=Rt(this,"formSerializer");if(r.indexOf("application/x-www-form-urlencoded")>-1)return dv(n,c).toString();if((o=w.isFileList(n))||r.indexOf("multipart/form-data")>-1){const u=Rt(this,"env"),f=u&&u.FormData;return Jl(o?{"files[]":n}:n,f&&new f,c)}}return a||l?(t.setContentType("application/json",!1),hv(n)):n}],transformResponse:[function(n){const t=Rt(this,"transitional")||xs.transitional,r=t&&t.forcedJSONParsing,l=Rt(this,"responseType"),a=l==="json";if(w.isResponse(n)||w.isReadableStream(n))return n;if(n&&w.isString(n)&&(r&&!l||a)){const o=!(t&&t.silentJSONParsing)&&a;try{return JSON.parse(n,Rt(this,"parseReviver"))}catch(c){if(o)throw c.name==="SyntaxError"?R.from(c,R.ERR_BAD_RESPONSE,this,null,Rt(this,"response")):c}}return n}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:ge.classes.FormData,Blob:ge.classes.Blob},validateStatus:function(n){return n>=200&&n<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};w.forEach(["delete","get","head","post","put","patch","query"],e=>{xs.headers[e]={}});function La(e,n){const t=this||xs,r=n||t,l=_e.from(r.headers);let a=r.data;return w.forEach(e,function(o){a=o.call(t,a,l.normalize(),n?n.status:void 0)}),l.normalize(),a}function Fm(e){return!!(e&&e.__CANCEL__)}let gs=class extends R{constructor(n,t,r){super(n??"canceled",R.ERR_CANCELED,t,r),this.name="CanceledError",this.__CANCEL__=!0}};function Dm(e,n,t){const r=t.config.validateStatus;!t.status||!r||r(t.status)?e(t):n(new R("Request failed with status code "+t.status,t.status>=400&&t.status<500?R.ERR_BAD_REQUEST:R.ERR_BAD_RESPONSE,t.config,t.request,t))}function pv(e){const n=/^([-+\w]{1,25}):(?:\/\/)?/.exec(e);return n&&n[1]||""}function xv(e,n){e=e||10;const t=new Array(e),r=new Array(e);let l=0,a=0,i;return n=n!==void 0?n:1e3,function(c){const u=Date.now(),f=r[a];i||(i=u),t[l]=c,r[l]=u;let d=a,p=0;for(;d!==l;)p+=t[d++],d=d%e;if(l=(l+1)%e,l===a&&(a=(a+1)%e),u-i<n)return;const x=f&&u-f;return x?Math.round(p*1e3/x):void 0}}function gv(e,n){let t=0,r=1e3/n,l,a;const i=(u,f=Date.now())=>{t=f,l=null,a&&(clearTimeout(a),a=null),e(...u)};return[(...u)=>{const f=Date.now(),d=f-t;d>=r?i(u,f):(l=u,a||(a=setTimeout(()=>{a=null,i(l)},r-d)))},()=>l&&i(l)]}const Rl=(e,n,t=3)=>{let r=0;const l=xv(50,250);return gv(a=>{if(!a||typeof a.loaded!="number")return;const i=a.loaded,o=a.lengthComputable?a.total:void 0,c=Math.max(0,o!=null?Math.min(i,o):i),u=Math.max(0,c-r),f=l(u);r=Math.max(r,c);const d={loaded:c,total:o,progress:o?c/o:void 0,bytes:u,rate:f||void 0,estimated:f&&o?(o-c)/f:void 0,event:a,lengthComputable:o!=null,[n?"download":"upload"]:!0};e(d)},t)},Eu=(e,n)=>{const t=e!=null;return[r=>n[0]({lengthComputable:t,total:e,loaded:r}),n[1]]},Cu=(e,n=w.asap)=>(...t)=>n(()=>e(...t)),yv=ge.hasStandardBrowserEnv?((e,n)=>t=>(t=new URL(t,ge.origin),e.protocol===t.protocol&&e.host===t.host&&(n||e.port===t.port)))(new URL(ge.origin),ge.navigator&&/(msie|trident)/i.test(ge.navigator.userAgent)):()=>!0,vv=ge.hasStandardBrowserEnv?{write(e,n,t,r,l,a,i){if(typeof document>"u")return;const o=[`${e}=${encodeURIComponent(n)}`];w.isNumber(t)&&o.push(`expires=${new Date(t).toUTCString()}`),w.isString(r)&&o.push(`path=${r}`),w.isString(l)&&o.push(`domain=${l}`),a===!0&&o.push("secure"),w.isString(i)&&o.push(`SameSite=${i}`),document.cookie=o.join("; ")},read(e){if(typeof document>"u")return null;const n=document.cookie.split(";");for(let t=0;t<n.length;t++){const r=n[t].replace(/^\s+/,""),l=r.indexOf("=");if(l!==-1&&r.slice(0,l)===e)try{return decodeURIComponent(r.slice(l+1))}catch{return r.slice(l+1)}}return null},remove(e){this.write(e,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function wv(e){return typeof e!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function jv(e,n){if(!n)return e;let t=e.length;for(;t>0&&e.charCodeAt(t-1)===47;)t--;return e.slice(0,t)+"/"+n.replace(/^\/+/,"")}const Nv=/^https?:(?!\/\/)/i,bv=/[\t\n\r]/g;function kv(e){let n=0;for(;n<e.length&&e.charCodeAt(n)<=32;)n++;return e.slice(n)}function Sv(e){return kv(e).replace(bv,"")}function _v(e){return e&&e.replace(/(^|&)([^=&]*=)?[^&]+/g,(n,t,r="")=>`${t}${r}${Pl}`)}function Ev(e){const n=e.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${Pl}@`),t=n.indexOf("#"),l=(t===-1?n:n.slice(0,t)).replace(/([?&][^=&#]*=)[^&#]*/g,`$1${Pl}`);return t===-1?l:`${l}#${_v(n.slice(t+1))}`}function Pu(e,n){if(typeof e=="string"){const t=Sv(e);if(Nv.test(t))throw new R(`Invalid URL ${JSON.stringify(Ev(t))}: missing "//" after protocol`,R.ERR_INVALID_URL,n)}}function Im(e,n,t,r){Pu(n,r);let l=!wv(n);return e&&(l||t===!1)?(Pu(e,r),jv(e,n)):n}const Ru=e=>e instanceof _e?{...e}:e,Cv=e=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(e).concat(Object.getOwnPropertySymbols(e).filter(n=>Object.getOwnPropertyDescriptor(e,n).enumerable)):Object.keys(e);function St(e,n){e=e||{},n=n||{};const t=Object.create(null);Object.defineProperty(t,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function r(f,d,p,x){return w.isPlainObject(f)&&w.isPlainObject(d)?w.merge.call({caseless:x},f,d):w.isPlainObject(d)?w.merge({},d):w.isArray(d)?d.slice():d}function l(f,d,p,x){if(w.isUndefined(d)){if(!w.isUndefined(f))return r(void 0,f,p,x)}else return r(f,d,p,x)}function a(f,d){if(!w.isUndefined(d))return r(void 0,d)}function i(f,d){if(w.isUndefined(d)){if(!w.isUndefined(f))return r(void 0,f)}else return r(void 0,d)}function o(f){const d=w.hasOwnProp(n,"transitional")?n.transitional:void 0;if(!w.isUndefined(d))if(w.isPlainObject(d)){if(w.hasOwnProp(d,f))return d[f]}else return;const p=w.hasOwnProp(e,"transitional")?e.transitional:void 0;if(w.isPlainObject(p)&&w.hasOwnProp(p,f))return p[f]}function c(f,d,p){if(w.hasOwnProp(n,p))return r(f,d);if(w.hasOwnProp(e,p))return r(void 0,f)}const u={url:a,method:a,data:a,baseURL:i,transformRequest:i,transformResponse:i,paramsSerializer:i,timeout:i,timeoutMessage:i,withCredentials:i,withXSRFToken:i,adapter:i,responseType:i,xsrfCookieName:i,xsrfHeaderName:i,onUploadProgress:i,onDownloadProgress:i,decompress:i,maxContentLength:i,maxBodyLength:i,beforeRedirect:i,transport:i,httpAgent:i,httpsAgent:i,cancelToken:i,socketPath:i,allowedSocketPaths:i,responseEncoding:i,validateStatus:c,headers:(f,d,p)=>l(Ru(f),Ru(d),p,!0)};return w.forEach(Cv({...e,...n}),function(d){if(d==="__proto__"||d==="constructor"||d==="prototype")return;const p=w.hasOwnProp(u,d)?u[d]:l,x=w.hasOwnProp(e,d)?e[d]:void 0,y=w.hasOwnProp(n,d)?n[d]:void 0,v=p(x,y,d);w.isUndefined(v)&&p!==c||(t[d]=v)}),w.hasOwnProp(n,"validateStatus")&&w.isUndefined(n.validateStatus)&&o("validateStatusUndefinedResolves")===!1&&(w.hasOwnProp(e,"validateStatus")?t.validateStatus=r(void 0,e.validateStatus):delete t.validateStatus),t}const Pv=["content-type","content-length"];function Rv(e,n,t){if(t!=="content-only"){e.set(n);return}Object.entries(n||{}).forEach(([r,l])=>{Pv.includes(r.toLowerCase())&&e.set(r,l)})}const Ov=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(n,t)=>String.fromCharCode(parseInt(t,16)));function Um(e){const n=St({},e),t=p=>w.hasOwnProp(n,p)?n[p]:void 0,r=t("data");let l=t("withXSRFToken");const a=t("xsrfHeaderName"),i=t("xsrfCookieName");let o=t("headers");const c=t("auth"),u=t("baseURL"),f=t("allowAbsoluteUrls"),d=t("url");if(n.headers=o=_e.from(o),n.url=Am(Im(u,d,f,n),t("params"),t("paramsSerializer")),c){const p=w.getSafeProp(c,"username")||"",x=w.getSafeProp(c,"password")||"";try{o.set("Authorization","Basic "+btoa(p+":"+(x?Ov(x):"")))}catch(y){throw R.from(y,R.ERR_BAD_OPTION_VALUE,e)}}if(w.isFormData(r)&&(ge.hasStandardBrowserEnv||ge.hasStandardBrowserWebWorkerEnv||w.isReactNative(r)?o.setContentType(void 0):w.isFunction(r.getHeaders)&&Rv(o,r.getHeaders(),t("formDataHeaderPolicy"))),ge.hasStandardBrowserEnv&&(w.isFunction(l)&&(l=l(n)),l===!0||l==null&&yv(n.url))){const x=a&&i&&vv.read(i);x&&o.set(a,x)}return n}const Lv=typeof XMLHttpRequest<"u",Tv=Lv&&function(e){return new Promise(function(t,r){const l=Um(e);let a=l.data;const i=_e.from(l.headers).normalize();let{responseType:o,onUploadProgress:c,onDownloadProgress:u}=l,f,d,p,x,y;function v(){x&&x(),y&&y(),l.cancelToken&&l.cancelToken.unsubscribe(f),l.signal&&l.signal.removeEventListener("abort",f)}let N=new XMLHttpRequest;N.open(l.method.toUpperCase(),l.url,!0),N.timeout=l.timeout;function m(){if(!N)return;const g=_e.from("getAllResponseHeaders"in N&&N.getAllResponseHeaders()),k={data:!o||o==="text"||o==="json"?N.responseText:N.response,status:N.status,statusText:N.statusText,headers:g,config:e,request:N};Dm(function(O){t(O),v()},function(O){r(O),v()},k),N=null}"onloadend"in N?N.onloadend=m:N.onreadystatechange=function(){!N||N.readyState!==4||N.status===0&&!(N.responseURL&&N.responseURL.startsWith("file:"))||setTimeout(m)},N.onabort=function(){N&&(r(new R("Request aborted",R.ECONNABORTED,e,N)),v(),N=null)},N.onerror=function(b){const k=b&&b.message?b.message:"Network Error",C=new R(k,R.ERR_NETWORK,e,N);C.event=b||null,r(C),v(),N=null},N.ontimeout=function(){let b=l.timeout?"timeout of "+l.timeout+"ms exceeded":"timeout exceeded";const k=l.transitional||qo;l.timeoutErrorMessage&&(b=l.timeoutErrorMessage),r(new R(b,k.clarifyTimeoutError?R.ETIMEDOUT:R.ECONNABORTED,e,N)),v(),N=null},a===void 0&&i.setContentType(null),"setRequestHeader"in N&&w.forEach(Pm(i),function(b,k){N.setRequestHeader(k,b)}),w.isUndefined(l.withCredentials)||(N.withCredentials=!!l.withCredentials),o&&o!=="json"&&(N.responseType=l.responseType),u&&([p,y]=Rl(u,!0),N.addEventListener("progress",p)),c&&N.upload&&([d,x]=Rl(c),N.upload.addEventListener("progress",d),N.upload.addEventListener("loadend",x)),(l.cancelToken||l.signal)&&(f=g=>{N&&(r(!g||g.type?new gs(null,e,N):g),N.abort(),v(),N=null)},l.cancelToken&&l.cancelToken.subscribe(f),l.signal&&(l.signal.aborted?f():l.signal.addEventListener("abort",f)));const h=pv(l.url);if(h&&!ge.protocols.includes(h)){r(new R("Unsupported protocol "+h+":",R.ERR_BAD_REQUEST,e)),v();return}N.send(a||null)})},Av=(e,n)=>{if(e=e?e.filter(Boolean):[],!n&&!e.length)return;const t=new AbortController;let r=!1;const l=function(c){if(!r){r=!0,i();const u=c instanceof Error?c:this.reason;t.abort(u instanceof R?u:new gs(u instanceof Error?u.message:u))}};let a=n&&setTimeout(()=>{a=null,l(new R(`timeout of ${n}ms exceeded`,R.ETIMEDOUT))},n);const i=()=>{e&&(a&&clearTimeout(a),a=null,e.forEach(c=>{c.unsubscribe?c.unsubscribe(l):c.removeEventListener("abort",l)}),e=null)};e.forEach(c=>{if(!r){if(c.aborted){l.call(c);return}c.addEventListener("abort",l,{once:!0})}});const{signal:o}=t;return o.unsubscribe=()=>w.asap(i),o},Mv=function*(e,n){let t=e.byteLength;if(t<n){yield e;return}let r=0,l;for(;r<t;)l=r+n,yield e.slice(r,l),r=l},zv=async function*(e,n){for await(const t of Fv(e))yield*Mv(t,n)},Fv=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}const n=e.getReader();try{for(;;){const{done:t,value:r}=await n.read();if(t)break;yield r}}finally{await n.cancel()}},Ou=(e,n,t,r)=>{const l=zv(e,n);let a=0,i,o=c=>{i||(i=!0,r&&r(c))};return new ReadableStream({async pull(c){try{const{done:u,value:f}=await l.next();if(u){o(),c.close();return}let d=f.byteLength;if(t){let p=a+=d;t(p)}c.enqueue(new Uint8Array(f))}catch(u){throw o(u),u}},cancel(c){return o(c),l.return()}},{highWaterMark:2})},Lu=e=>e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102,Bm=(e,n,t)=>n+2<t&&Lu(e.charCodeAt(n+1))&&Lu(e.charCodeAt(n+2)),Tu=e=>e<=57?e-48:(e&223)-55,Dv=e=>e>=65&&e<=90||e>=97&&e<=122||e>=48&&e<=57||e===43||e===47||e===45||e===95,Iv=e=>e===9||e===10||e===12||e===13||e===32,Uv=e=>{const n=Math.floor(e/4),t=e%4;return n*3+(t===2?1:t===3?2:0)},Bv=e=>{const n=e.length;let t=0;return n>0&&e.charCodeAt(n-1)===61&&(t++,n>1&&e.charCodeAt(n-2)===61&&t++),Math.floor((n-t)*3/4)},$v=e=>{const n=e.length;let t=0,r=0,l=!1;for(let a=0;a<n;a++){let i=e.charCodeAt(a);if(i===37&&Bm(e,a,n)&&(i=Tu(e.charCodeAt(a+1))*16+Tu(e.charCodeAt(a+2)),a+=2),!Iv(i)){if(i===61){r++;continue}if(!Dv(i)||r>0){l=!0;continue}t++}}return l||r>2||r>0&&(t+r)%4!==0||t%4===1?Bv(e):Uv(t)},Hv=(e,n)=>{if(!e||typeof e!="string"||!e.startsWith("data:"))return 0;const t=e.indexOf(",");if(t<0)return 0;const r=e.slice(5,t),l=e.slice(t+1);if(/;base64/i.test(r))return n(l);let i=0;for(let o=0,c=l.length;o<c;o++){const u=l.charCodeAt(o);if(u===37&&Bm(l,o,c))i+=1,o+=2;else if(u<128)i+=1;else if(u<2048)i+=2;else if(u>=55296&&u<=56319&&o+1<c){const f=l.charCodeAt(o+1);f>=56320&&f<=57343?(i+=4,o++):i+=3}else i+=3}return i};function qv(e){const n=typeof e=="string"?e.indexOf("#"):-1;return Hv(n===-1?e:e.slice(0,n),$v)}const Wo="1.19.0",Au=64*1024,{isFunction:Fs}=w,Vv=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(n,t)=>String.fromCharCode(parseInt(t,16))),Mu=e=>{if(!w.isString(e))return e;try{return decodeURIComponent(e)}catch{return e}},zu=(e,...n)=>{try{return!!e(...n)}catch{return!1}},Wv=e=>{const n=e.indexOf("://");let t=e;return n!==-1&&(t=t.slice(n+3)),t.includes("@")||t.includes(":")},Qv=e=>{const n=w.global!==void 0&&w.global!==null?w.global:globalThis,{ReadableStream:t,TextEncoder:r}=n;e=w.merge.call({skipUndefined:!0},{Request:n.Request,Response:n.Response},e);const{fetch:l,Request:a,Response:i}=e,o=l?Fs(l):typeof fetch=="function",c=Fs(a),u=Fs(i);if(!o)return!1;const f=o&&Fs(t),d=o&&(typeof r=="function"?(m=>h=>m.encode(h))(new r):async m=>new Uint8Array(await new a(m).arrayBuffer())),p=c&&f&&zu(()=>{let m=!1;const h=new a(ge.origin,{body:new t,method:"POST",get duplex(){return m=!0,"half"}}),g=h.headers.has("Content-Type");return h.body!=null&&h.body.cancel(),m&&!g}),x=u&&f&&zu(()=>w.isReadableStream(new i("").body)),y={stream:x&&(m=>m.body)};o&&["text","arrayBuffer","blob","formData","stream"].forEach(m=>{!y[m]&&(y[m]=(h,g)=>{let b=h&&h[m];if(b)return b.call(h);throw new R(`Response type '${m}' is not supported`,R.ERR_NOT_SUPPORT,g)})});const v=async m=>{if(m==null)return 0;if(w.isBlob(m))return m.size;if(w.isSpecCompliantForm(m))return(await new a(ge.origin,{method:"POST",body:m}).arrayBuffer()).byteLength;if(w.isArrayBufferView(m)||w.isArrayBuffer(m))return m.byteLength;if(w.isURLSearchParams(m)&&(m=m+""),w.isString(m))return(await d(m)).byteLength},N=async(m,h)=>{const g=w.toFiniteNumber(m.getContentLength());return g??v(h)};return async m=>{let{url:h,method:g,data:b,signal:k,cancelToken:C,timeout:O,onDownloadProgress:T,onUploadProgress:Q,responseType:P,headers:J,withCredentials:je="same-origin",fetchOptions:Ce,maxContentLength:de,maxBodyLength:$e}=Um(m);const ae=w.isNumber(de)&&de>-1,Te=w.isNumber($e)&&$e>-1,L=z=>w.hasOwnProp(m,z)?m[z]:void 0;let F=l||fetch;P=P?(P+"").toLowerCase():"text";let S=Av([k,C&&C.toAbortSignal()],O),M=null;const I=S&&S.unsubscribe&&(()=>{S.unsubscribe()});let E,D=null;const B=()=>new R("Request body larger than maxBodyLength limit",R.ERR_BAD_REQUEST,m,M);try{let z;const V=L("auth");if(V){const $=w.getSafeProp(V,"username")||"",He=w.getSafeProp(V,"password")||"";z={username:$,password:He}}if(Wv(h)){const $=new URL(h,ge.origin);if(!z&&($.username||$.password)){const He=Mu($.username),Mn=Mu($.password);z={username:He,password:Mn}}($.username||$.password)&&($.username="",$.password="",h=$.href)}if(z&&(J.delete("authorization"),J.set("Authorization","Basic "+btoa(Vv((z.username||"")+":"+(z.password||""))))),ae&&typeof h=="string"&&h.startsWith("data:")&&qv(h)>de)throw new R("maxContentLength size of "+de+" exceeded",R.ERR_BAD_RESPONSE,m,M);if(Te&&g!=="get"&&g!=="head"){const $=await v(b);if(typeof $=="number"&&isFinite($)&&(E=$,$>$e))throw B()}const dr=Te&&(w.isReadableStream(b)||w.isStream(b)),vs=($,He,Mn)=>Ou($,Au,lt=>{if(Te&&lt>$e)throw D=B();He&&He(lt)},Mn);if(p&&g!=="get"&&g!=="head"&&(Q||dr)){if(E=E??await N(J,b),E!==0||dr){let $=new a(h,{method:"POST",body:b,duplex:"half"}),He;if(w.isFormData(b)&&(He=$.headers.get("content-type"))&&J.setContentType(He),$.body){const[Mn,lt]=Q&&Eu(E,Rl(Cu(Q)))||[];b=vs($.body,Mn,lt)}}}else if(dr&&!c&&f&&g!=="get"&&g!=="head")b=vs(b);else if(dr&&c&&!p&&g!=="get"&&g!=="head")throw new R("Stream request bodies are not supported by the current fetch implementation",R.ERR_NOT_SUPPORT,m,M);w.isString(je)||(je=je?"include":"omit");const Ct=c&&"credentials"in a.prototype;if(w.isFormData(b)){const $=J.getContentType();$&&/^multipart\/form-data/i.test($)&&!/boundary=/i.test($)&&J.delete("content-type")}J.set("User-Agent","axios/"+Wo,!1);const Xo={...Ce,signal:S,method:g.toUpperCase(),headers:Pm(J.normalize()),body:b,duplex:"half",credentials:Ct?je:void 0};M=c&&new a(h,Xo);let wn=await(c?F(M,Ce):F(h,Xo));const Jo=_e.from(wn.headers);if(ae){const $=w.toFiniteNumber(Jo.getContentLength());if($!=null&&$>de)throw new R("maxContentLength size of "+de+" exceeded",R.ERR_BAD_RESPONSE,m,M)}const ea=x&&(P==="stream"||P==="response");if(x&&wn.body&&(T||ae||ea&&I)){const $={};["status","statusText","headers"].forEach(fr=>{$[fr]=wn[fr]});const He=w.toFiniteNumber(Jo.getContentLength()),[Mn,lt]=T&&Eu(He,Rl(Cu(T),!0))||[];let Yo=0;const Zm=fr=>{if(ae&&(Yo=fr,Yo>de))throw new R("maxContentLength size of "+de+" exceeded",R.ERR_BAD_RESPONSE,m,M);Mn&&Mn(fr)};wn=new i(Ou(wn.body,Au,Zm,()=>{lt&&lt(),I&&I()}),$)}P=P||"text";let jn=await y[w.findKey(y,P)||"text"](wn,m);if(ae&&!x&&!ea){let $;if(jn!=null&&(typeof jn.byteLength=="number"?$=jn.byteLength:typeof jn.size=="number"?$=jn.size:typeof jn=="string"&&($=typeof r=="function"?new r().encode(jn).byteLength:jn.length)),typeof $=="number"&&$>de)throw new R("maxContentLength size of "+de+" exceeded",R.ERR_BAD_RESPONSE,m,M)}return!ea&&I&&I(),await new Promise(($,He)=>{Dm($,He,{data:jn,headers:_e.from(wn.headers),status:wn.status,statusText:wn.statusText,config:m,request:M})})}catch(z){if(I&&I(),S&&S.aborted&&S.reason instanceof R){const V=S.reason;throw V.config=m,M&&(V.request=M),z!==V&&Object.defineProperty(V,"cause",{__proto__:null,value:z,writable:!0,enumerable:!1,configurable:!0}),V}if(D)throw M&&!D.request&&(D.request=M),D;if(z instanceof R)throw M&&!z.request&&(z.request=M),z;if(z&&z.name==="TypeError"&&/Load failed|fetch/i.test(z.message)){const V=new R("Network Error",R.ERR_NETWORK,m,M,z&&z.response);throw Object.defineProperty(V,"cause",{__proto__:null,value:z.cause||z,writable:!0,enumerable:!1,configurable:!0}),V}throw R.from(z,z&&z.code,m,M,z&&z.response)}}},Kv=new Map,$m=e=>{let n=e&&e.env||{};const{fetch:t,Request:r,Response:l}=n,a=[r,l,t];let i=a.length,o=i,c,u,f=Kv;for(;o--;)c=a[o],u=f.get(c),u===void 0&&f.set(c,u=o?new Map:Qv(n)),f=u;return u};$m();const Qo={http:Zy,xhr:Tv,fetch:{get:$m}};w.forEach(Qo,(e,n)=>{if(e){try{Object.defineProperty(e,"name",{__proto__:null,value:n})}catch{}Object.defineProperty(e,"adapterName",{__proto__:null,value:n})}});const Fu=e=>`- ${e}`,Gv=e=>w.isFunction(e)||e===null||e===!1;function Xv(e,n){e=w.isArray(e)?e:[e];const{length:t}=e;let r,l;const a={};for(let i=0;i<t;i++){r=e[i];let o;if(l=r,!Gv(r)&&(l=Qo[(o=String(r)).toLowerCase()],l===void 0))throw new R(`Unknown adapter '${o}'`);if(l&&(w.isFunction(l)||(l=l.get(n))))break;a[o||"#"+i]=l}if(!l){const i=Object.entries(a).map(([c,u])=>`adapter ${c} `+(u===!1?"is not supported by the environment":"is not available in the build"));let o=t?i.length>1?`since :
`+i.map(Fu).join(`
`):" "+Fu(i[0]):"as no adapter specified";throw new R("There is no suitable adapter to dispatch the request "+o,R.ERR_NOT_SUPPORT)}return l}const Hm={getAdapter:Xv,adapters:Qo};function Ta(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new gs(null,e)}function Aa(e){return Ta(e),e.headers=_e.from(e.headers),e.data=La.call(e,e.transformRequest),["post","put","patch"].indexOf(e.method)!==-1&&e.headers.setContentType("application/x-www-form-urlencoded",!1),Hm.getAdapter(e.adapter||xs.adapter,e)(e).then(function(r){Ta(e),e.response=r;try{r.data=La.call(e,e.transformResponse,r)}finally{delete e.response}return r.headers=_e.from(r.headers),r},function(r){if(!Fm(r)&&(Ta(e),r&&r.response)){e.response=r.response;try{r.response.data=La.call(e,e.transformResponse,r.response)}finally{delete e.response}r.response.headers=_e.from(r.response.headers)}return Promise.reject(r)})}const Yl={};["object","boolean","number","function","string","symbol"].forEach((e,n)=>{Yl[e]=function(r){return typeof r===e||"a"+(n<1?"n ":" ")+e}});const Du={};Yl.transitional=function(n,t,r){function l(a,i){return"[Axios v"+Wo+"] Transitional option '"+a+"'"+i+(r?". "+r:"")}return(a,i,o)=>{if(n===!1)throw new R(l(i," has been removed"+(t?" in "+t:"")),R.ERR_DEPRECATED);return t&&!Du[i]&&(Du[i]=!0,console.warn(l(i," has been deprecated since v"+t+" and will be removed in the near future"))),n?n(a,i,o):!0}};Yl.spelling=function(n){return(t,r)=>(console.warn(`${r} is likely a misspelling of ${n}`),!0)};function Jv(e,n,t){if(typeof e!="object"||e===null)throw new R("options must be an object",R.ERR_BAD_OPTION_VALUE);const r=Object.keys(e);let l=r.length;for(;l-- >0;){const a=r[l],i=Object.prototype.hasOwnProperty.call(n,a)?n[a]:void 0;if(i){const o=e[a],c=o===void 0||i(o,a,e);if(c!==!0)throw new R("option "+a+" must be "+c,R.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new R("Unknown option "+a,R.ERR_BAD_OPTION)}}const Zs={assertOptions:Jv,validators:Yl},ke=Zs.validators;let xt=class{constructor(n){this.defaults=n||{},this.interceptors={request:new Su,response:new Su}}async request(n,t){try{return await this._request(n,t)}catch(r){if(r instanceof Error){let l={};Error.captureStackTrace?Error.captureStackTrace(l):l=new Error;const a=(()=>{if(!l.stack)return"";const i=l.stack.indexOf(`
`);return i===-1?"":l.stack.slice(i+1)})();try{if(!r.stack)r.stack=a;else if(a){const i=a.indexOf(`
`),o=i===-1?-1:a.indexOf(`
`,i+1),c=o===-1?"":a.slice(o+1);String(r.stack).endsWith(c)||(r.stack+=`
`+a)}}catch{}}throw r}}_request(n,t){typeof n=="string"?(t=t||{},t.url=n):t=n||{},t=St(this.defaults,t);const{transitional:r,paramsSerializer:l,headers:a}=t;r!==void 0&&Zs.assertOptions(r,{silentJSONParsing:ke.transitional(ke.boolean),forcedJSONParsing:ke.transitional(ke.boolean),clarifyTimeoutError:ke.transitional(ke.boolean),legacyInterceptorReqResOrdering:ke.transitional(ke.boolean),advertiseZstdAcceptEncoding:ke.transitional(ke.boolean),validateStatusUndefinedResolves:ke.transitional(ke.boolean)},!1),l!=null&&(w.isFunction(l)?t.paramsSerializer={serialize:l}:Zs.assertOptions(l,{encode:ke.function,serialize:ke.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),Zs.assertOptions(t,{baseUrl:ke.spelling("baseURL"),withXsrfToken:ke.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let i=a&&w.merge(a.common,a[t.method]);a&&w.forEach(["delete","get","head","post","put","patch","query","common"],y=>{delete a[y]}),t.headers=_e.concat(i,a);const o=[];let c=!0;this.interceptors.request.forEach(function(v){if(typeof v.runWhen=="function"&&v.runWhen(t)===!1)return;c=c&&v.synchronous;const N=t.transitional||qo;N&&N.legacyInterceptorReqResOrdering?o.unshift(v.fulfilled,v.rejected):o.push(v.fulfilled,v.rejected)});const u=[];this.interceptors.response.forEach(function(v){u.push(v.fulfilled,v.rejected)});let f,d=0,p;if(!c){const y=[Aa.bind(this),void 0];for(y.unshift(...o),y.push(...u),p=y.length,f=Promise.resolve(t);d<p;)f=f.then(y[d++],y[d++]);return f}p=o.length;let x=t;for(;d<p;){const y=o[d++],v=o[d++];try{x=y?y(x):x}catch(N){if(!v){f=Promise.reject(N);break}try{const m=v.call(this,N);w.isThenable(m)&&(f=Promise.resolve(m).then(()=>Aa.call(this,x)))}catch(m){f=Promise.reject(m)}break}}if(!f)try{f=Aa.call(this,x)}catch(y){f=Promise.reject(y)}for(d=0,p=u.length;d<p;)f=f.then(u[d++],u[d++]);return f}getUri(n){n=St(this.defaults,n);const t=Im(n.baseURL,n.url,n.allowAbsoluteUrls,n);return Am(t,n.params,n.paramsSerializer)}};w.forEach(["delete","get","head","options"],function(n){xt.prototype[n]=function(t,r){return this.request(St(r||{},{method:n,url:t,data:r&&w.hasOwnProp(r,"data")?r.data:void 0}))}});w.forEach(["post","put","patch","query"],function(n){function t(r){return function(a,i,o){return this.request(St(o||{},{method:n,headers:r?{"Content-Type":"multipart/form-data"}:{},url:a,data:i}))}}xt.prototype[n]=t(),n!=="query"&&(xt.prototype[n+"Form"]=t(!0))});let Yv=class qm{constructor(n){if(typeof n!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(a){t=a});const r=this;this.promise.then(l=>{if(!r._listeners)return;let a=r._listeners.length;for(;a-- >0;)r._listeners[a](l);r._listeners=null}),this.promise.then=l=>{let a;const i=new Promise(o=>{r.subscribe(o),a=o}).then(l);return i.cancel=function(){r.unsubscribe(a)},i},n(function(a,i,o){r.reason||(r.reason=new gs(a,i,o),t(r.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(n){if(this.reason){n(this.reason);return}this._listeners?this._listeners.push(n):this._listeners=[n]}unsubscribe(n){if(!this._listeners)return;const t=this._listeners.indexOf(n);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const n=new AbortController,t=r=>{n.abort(r)};return this.subscribe(t),n.signal.unsubscribe=()=>this.unsubscribe(t),n.signal}static source(){let n;return{token:new qm(function(l){n=l}),cancel:n}}};function Zv(e){return function(t){return e.apply(null,t)}}function e1(e){return w.isObject(e)&&e.isAxiosError===!0}const Ii={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(Ii).forEach(([e,n])=>{Ii[n]=e});function Vm(e){const n=new xt(e),t=wm(xt.prototype.request,n);return w.extend(t,xt.prototype,n,{allOwnKeys:!0}),w.extend(t,n,null,{allOwnKeys:!0}),t.create=function(l){return Vm(St(e,l))},t}const le=Vm(xs);le.Axios=xt;le.CanceledError=gs;le.CancelToken=Yv;le.isCancel=Fm;le.VERSION=Wo;le.toFormData=Jl;le.AxiosError=R;le.Cancel=le.CanceledError;le.all=function(n){return Promise.all(n)};le.spread=Zv;le.isAxiosError=e1;le.mergeConfig=St;le.AxiosHeaders=_e;le.formToJSON=e=>zm(w.isHTMLForm(e)?new FormData(e):e);le.getAdapter=Hm.getAdapter;le.HttpStatusCode=Ii;le.default=le;const{Axios:G1,AxiosError:X1,CanceledError:J1,isCancel:Y1,CancelToken:Z1,VERSION:ew,all:nw,Cancel:tw,isAxiosError:rw,spread:sw,toFormData:lw,AxiosHeaders:aw,HttpStatusCode:iw,formToJSON:ow,getAdapter:cw,mergeConfig:uw,create:dw}=le,Ko="https://ganga-medicals.onrender.com/api".replace(/\/+$/,"")+"/",K=le.create({baseURL:Ko,withCredentials:!1,headers:{"Content-Type":"application/json"}});function n1(){return localStorage.getItem("access_token")}function t1(){return localStorage.getItem("refresh_token")}function Wm(e){e&&(localStorage.setItem("access_token",e),K.defaults.headers.common.Authorization=`Bearer ${e}`)}function Iu(){localStorage.removeItem("access_token"),localStorage.removeItem("refresh_token"),delete K.defaults.headers.common.Authorization}K.interceptors.request.use(e=>{const n=n1();return n&&(e.headers=e.headers||{},e.headers.Authorization=`Bearer ${n}`),e},e=>Promise.reject(e));let Ma=!1,os=[];function r1(e,n){os.push({resolve:e,reject:n})}function s1(e){os.forEach(({resolve:n})=>{n(e)}),os=[]}function l1(e){os.forEach(({reject:n})=>{n(e)}),os=[]}K.interceptors.response.use(e=>e,async e=>{var l;const n=e.config,t=e.response;if(!t||t.status!==401||!n||n._retry)return Promise.reject(e);n._retry=!0;const r=t1();if(!r)return Iu(),Uu(),Promise.reject(e);if(Ma)return new Promise((a,i)=>{r1(a,i)}).then(a=>(n.headers=n.headers||{},n.headers.Authorization=`Bearer ${a}`,K(n)));Ma=!0;try{const i=(l=(await le.post(`${Ko}auth/token/refresh/`,{refresh:r},{headers:{"Content-Type":"application/json"}})).data)==null?void 0:l.access;if(!i)throw new Error("Access token was not returned by refresh endpoint.");return Wm(i),s1(i),n.headers=n.headers||{},n.headers.Authorization=`Bearer ${i}`,K(n)}catch(a){return l1(a),Iu(),Uu(),Promise.reject(a)}finally{Ma=!1}});function Uu(){window.location.pathname!=="/login"&&(window.location.href="/login")}async function a1(e,n){var a,i;const t=await le.post(`${Ko}auth/token/`,{username:e,password:n},{headers:{"Content-Type":"application/json"}}),r=(a=t.data)==null?void 0:a.access,l=(i=t.data)==null?void 0:i.refresh;if(!r)throw new Error("Login failed: access token was not returned.");return localStorage.setItem("access_token",r),l&&localStorage.setItem("refresh_token",l),Wm(r),t.data}function Zl(e){return K.get("products/",{params:e})}function Qm(e){return K.get(`products/${e}/`)}function i1(e){return K.post("products/",e)}function o1(e,n){return K.put(`products/${e}/`,n)}function c1(e){return K.delete(`products/${e}/`)}function u1(e){return K.get("products/low_stock/",{params:e})}function d1(e){return K.get("products/expiring_soon/",{params:e})}function Km(e){return K.post("orders/",e)}function Gm(e={}){return K.get("orders/",{params:e})}function f1(e){return K.get(`orders/${e}/`)}function m1(e){return K.post("payments/create-order/",{amount:e})}function h1(e){return K.post("payments/verify/",e)}function p1(){return K.get("reports/")}function Xm(e){return K.get("inventory/",{params:e})}function x1(e){return K.post("inventory/",e)}function g1(){return K.get("inventory/low-stock/")}function y1(){return K.get("inventory/expiring/")}function v1(){return K.get("inventory/stock-history/")}function w1(e=!0){try{localStorage.removeItem("access_token"),localStorage.removeItem("refresh_token")}catch(n){console.error("Failed to clear authentication tokens:",n)}e&&window.location.replace("/login")}const Jm=j.createContext(null);function j1({children:e}){const n=Xe(),[t,r]=j.useState(null),[l,a]=j.useState(!!localStorage.getItem("access_token")),[i,o]=j.useState(!0),c=["ADMIN","SUPER_ADMIN"].includes((t==null?void 0:t.role)||""),u=v=>{v?K.defaults.headers.common.Authorization=`Bearer ${v}`:delete K.defaults.headers.common.Authorization},f=()=>{try{w1(!1)}catch(v){console.error("Logout service error:",v)}u(null),a(!1),r(null)},d=async()=>{try{const N=(await K.get("auth/users/me/")).data;return r(N),a(!0),N}catch(v){return console.error("Failed to fetch current user:",v),f(),null}};j.useEffect(()=>{let v=!0;return(async()=>{const m=localStorage.getItem("access_token");if(!m){v&&o(!1);return}u(m);try{await d()}finally{v&&o(!1)}})(),()=>{v=!1}},[]);const y={user:t,isAuthenticated:l,isAdmin:c,loading:i,login:async(v,N)=>{try{const m=await a1(v,N),h=localStorage.getItem("access_token");if(!h)throw new Error("Login succeeded but access token was not found.");u(h);const g=await d();if(!g)throw new Error("Unable to load user profile.");return{...m,user:g}}catch(m){throw console.error("Login error:",m),f(),m}},logout:()=>{f(),n("/login",{replace:!0})}};return s.jsx(Jm.Provider,{value:y,children:e})}function ys(){const e=j.useContext(Jm);if(!e)throw new Error("useAuth must be used inside AuthProvider");return e}function N1(){const[e,n]=j.useState(""),[t,r]=j.useState(""),[l,a]=j.useState(!1),[i,o]=j.useState(!1),[c,u]=j.useState(""),f=Xe(),d=ys(),p=y=>{var N;const v=(N=y==null?void 0:y.response)==null?void 0:N.data;if(!v)return(y==null?void 0:y.message)||"Unable to connect to the server.";if(v.detail)return String(v.detail);if(v.non_field_errors)return Array.isArray(v.non_field_errors)?v.non_field_errors.join(" "):String(v.non_field_errors);if(typeof v=="object"){const m=Object.entries(v).flatMap(([h,g])=>(Array.isArray(g)?g:[g]).map(k=>h==="non_field_errors"?String(k):`${h}: ${k}`));if(m.length>0)return m.join(" ")}return"Invalid username or password."},x=async y=>{var v;if(y.preventDefault(),!i){u(""),o(!0);try{const N=await d.login(e.trim(),t),m=(v=N==null?void 0:N.user)==null?void 0:v.role;if(m==="ADMIN"||m==="SUPER_ADMIN"){f("/admin",{replace:!0});return}f("/products",{replace:!0})}catch(N){console.error("Login failed:",N),u(p(N))}finally{o(!1)}}};return s.jsxs("div",{className:`
      min-h-screen
      bg-slate-950
      flex
      items-center
      justify-center
      p-4
      sm:p-6
    `,children:[s.jsxs("div",{className:`
        fixed
        inset-0
        overflow-hidden
        pointer-events-none
      `,children:[s.jsx("div",{className:`
          absolute
          -top-40
          -right-40
          h-96
          w-96
          rounded-full
          bg-emerald-500/20
          blur-3xl`}),s.jsx("div",{className:`
          absolute
          -bottom-40
          -left-40
          h-96
          w-96
          rounded-full
          bg-blue-500/20
          blur-3xl`})]}),s.jsx("div",{className:`
        relative
        w-full
        max-w-5xl
        overflow-hidden
        rounded-3xl
        bg-white
        shadow-2xl
      `,children:s.jsxs("div",{className:`
          grid
          min-h-[620px]
          md:grid-cols-2
        `,children:[s.jsxs("div",{className:`
            relative
            hidden
            overflow-hidden
            bg-gradient-to-br
            from-emerald-600
            via-green-600
            to-teal-700
            p-10
            text-white
            md:flex
          `,children:[s.jsxs("div",{className:`
              absolute
              inset-0
              opacity-10
            `,children:[s.jsx("div",{className:`
                absolute
                -right-20
                -top-20
                h-72
                w-72
                rounded-full
                border-[40px]
                border-white`}),s.jsx("div",{className:`
                absolute
                -bottom-20
                -left-20
                h-72
                w-72
                rounded-full
                border-[40px]
                border-white`})]}),s.jsxs("div",{className:`
              relative
              z-10
              flex
              w-full
              flex-col
              justify-between
            `,children:[s.jsxs("div",{className:`
                flex
                items-center
                gap-3
              `,children:[s.jsx("div",{className:`
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-white/20
                  bg-white/15
                  text-xl
                  font-bold
                  backdrop-blur-sm
                `,children:"G"}),s.jsxs("div",{children:[s.jsx("h1",{className:`
                    text-xl
                    font-bold
                  `,children:"Ganga Medicals"}),s.jsx("p",{className:`
                    text-xs
                    text-green-100
                  `,children:"Pharmacy Management System"})]})]}),s.jsxs("div",{className:"mt-20",children:[s.jsxs("div",{className:`
                  mb-5
                  inline-flex
                  items-center
                  rounded-full
                  bg-white/10
                  px-4
                  py-2
                  text-sm
                  backdrop-blur-sm
                `,children:[s.jsx(Ue,{className:`
                    mr-2
                    h-4
                    w-4
                  `}),"Secure pharmacy platform"]}),s.jsx("h2",{className:`
                  max-w-md
                  text-4xl
                  font-bold
                  leading-tight
                `,children:"Everything you need to manage your pharmacy."}),s.jsx("p",{className:`
                  mt-5
                  max-w-md
                  leading-relaxed
                  text-green-50/90
                `,children:"Manage medicines, inventory, orders and pharmacy operations from one secure and easy-to-use platform."}),s.jsxs("div",{className:`
                  mt-8
                  space-y-3
                `,children:[s.jsx(za,{text:"Secure authentication"}),s.jsx(za,{text:"Inventory management"}),s.jsx(za,{text:"Fast pharmacy operations"})]})]}),s.jsx("p",{className:`
                text-sm
                text-green-100
              `,children:"© 2026 Ganga Medicals"})]})]}),s.jsx("div",{className:`
            flex
            items-center
            justify-center
            px-6
            py-10
            sm:px-10
            lg:px-14
          `,children:s.jsxs("div",{className:`
              w-full
              max-w-md
            `,children:[s.jsxs("div",{className:`
                mb-8
                flex
                items-center
                gap-3
                md:hidden
              `,children:[s.jsx("div",{className:`
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-emerald-600
                  font-bold
                  text-white
                `,children:"G"}),s.jsxs("div",{children:[s.jsx("h1",{className:`
                    font-bold
                    text-slate-900
                  `,children:"Ganga Medicals"}),s.jsx("p",{className:`
                    text-xs
                    text-slate-500
                  `,children:"Pharmacy Management System"})]})]}),s.jsxs("div",{className:"mb-8",children:[s.jsx("p",{className:`
                  mb-2
                  text-sm
                  font-semibold
                  tracking-wide
                  text-emerald-600
                `,children:"WELCOME BACK"}),s.jsx("h2",{className:`
                  text-3xl
                  font-bold
                  tracking-tight
                  text-slate-900
                `,children:"Sign in to your account"}),s.jsx("p",{className:`
                  mt-2
                  text-sm
                  leading-relaxed
                  text-slate-500
                `,children:"Enter your credentials to access your pharmacy dashboard."})]}),c&&s.jsx("div",{role:"alert","aria-live":"polite",className:`
                    mb-5
                    rounded-xl
                    border
                    border-red-200
                    bg-red-50
                    px-4
                    py-3
                    text-sm
                    leading-relaxed
                    text-red-700
                  `,children:c}),s.jsxs("form",{onSubmit:x,className:"space-y-5",children:[s.jsxs("div",{children:[s.jsx("label",{htmlFor:"username",className:`
                      mb-2
                      block
                      text-sm
                      font-semibold
                      text-slate-700
                    `,children:"Username"}),s.jsxs("div",{className:"relative",children:[s.jsx(vn,{className:`
                      absolute
                      left-4
                      top-1/2
                      h-5
                      w-5
                      -translate-y-1/2
                      text-slate-400
                    `}),s.jsx("input",{id:"username",name:"username",type:"text",placeholder:"Enter your username",value:e,onChange:y=>n(y.target.value),required:!0,autoComplete:"username",autoFocus:!0,disabled:i,className:`
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        py-3.5
                        pl-12
                        pr-4
                        text-sm
                        text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-emerald-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-emerald-500/10
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                      `})]})]}),s.jsxs("div",{children:[s.jsxs("div",{className:`
                    mb-2
                    flex
                    items-center
                    justify-between
                  `,children:[s.jsx("label",{htmlFor:"password",className:`
                        block
                        text-sm
                        font-semibold
                        text-slate-700
                      `,children:"Password"}),s.jsx(H,{to:"/forgot-password",className:`
                        text-xs
                        font-semibold
                        text-emerald-600
                        transition
                        hover:text-emerald-700
                      `,children:"Forgot password?"})]}),s.jsxs("div",{className:"relative",children:[s.jsx(Ur,{className:`
                      absolute
                      left-4
                      top-1/2
                      h-5
                      w-5
                      -translate-y-1/2
                      text-slate-400
                    `}),s.jsx("input",{id:"password",name:"password",type:l?"text":"password",placeholder:"Enter your password",value:t,onChange:y=>r(y.target.value),required:!0,autoComplete:"current-password",disabled:i,className:`
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        py-3.5
                        pl-12
                        pr-12
                        text-sm
                        text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-emerald-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-emerald-500/10
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                      `}),s.jsx("button",{type:"button",onClick:()=>a(y=>!y),disabled:i,"aria-label":l?"Hide password":"Show password",className:`
                        absolute
                        right-4
                        top-1/2
                        -translate-y-1/2
                        text-slate-400
                        transition
                        hover:text-slate-700
                        disabled:cursor-not-allowed
                      `,children:l?s.jsx(_l,{className:"h-5 w-5"}):s.jsx(as,{className:"h-5 w-5"})})]})]}),s.jsx("div",{className:`
                  flex
                  items-center
                `,children:s.jsxs("label",{className:`
                    flex
                    cursor-pointer
                    items-center
                    gap-2
                  `,children:[s.jsx("input",{type:"checkbox",disabled:i,className:`
                        h-4
                        w-4
                        rounded
                        border-slate-300
                        text-emerald-600
                        focus:ring-emerald-500
                      `}),s.jsx("span",{className:`
                      text-sm
                      text-slate-600
                    `,children:"Remember me"})]})}),s.jsx("button",{type:"submit",disabled:i||!e.trim()||!t,className:`
                    group
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-emerald-600
                    px-5
                    py-3.5
                    text-sm
                    font-semibold
                    text-white
                    shadow-lg
                    shadow-emerald-600/20
                    transition
                    hover:bg-emerald-700
                    hover:shadow-emerald-600/30
                    focus:outline-none
                    focus:ring-4
                    focus:ring-emerald-500/20
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  `,children:i?s.jsxs(s.Fragment,{children:[s.jsx("span",{className:`
                        h-5
                        w-5
                        animate-spin
                        rounded-full
                        border-2
                        border-white/30
                        border-t-white`}),"Signing in..."]}):s.jsxs(s.Fragment,{children:["Sign In",s.jsx(ve,{className:`
                        h-4
                        w-4
                        transition-transform
                        group-hover:translate-x-1
                      `})]})})]}),s.jsxs("div",{className:`
                mt-7
                text-center
                text-sm
                text-slate-500
              `,children:["Don't have an account?"," ",s.jsx(H,{to:"/register",className:`
                    font-semibold
                    text-emerald-600
                    transition
                    hover:text-emerald-700
                  `,children:"Create an account"})]}),s.jsxs("div",{className:`
                mt-8
                flex
                items-center
                justify-center
                gap-2
                text-center
                text-xs
                text-slate-400
              `,children:[s.jsx(Ue,{className:"h-4 w-4"}),"Secure login protected by JWT authentication"]})]})})]})})]})}function za({text:e}){return s.jsxs("div",{className:`
      flex
      items-center
      gap-3
      text-sm
      text-green-50
    `,children:[s.jsx("div",{className:`
        flex
        h-6
        w-6
        shrink-0
        items-center
        justify-center
        rounded-full
        bg-white/15
      `,children:"✓"}),s.jsx("span",{children:e})]})}function b1(){const[e,n]=j.useState(""),[t,r]=j.useState(""),[l,a]=j.useState(""),[i,o]=j.useState(!1),[c,u]=j.useState(!1),[f,d]=j.useState(""),p=Xe(),x=ys(),y=async v=>{var N;v.preventDefault(),d(""),u(!0);try{await K.post("auth/users/",{username:e,email:t,password:l}),await x.login(e,l),p("/products",{replace:!0})}catch(m){console.error("Registration error:",m);const h=((N=m==null?void 0:m.response)==null?void 0:N.data)||(m==null?void 0:m.message)||"Something went wrong while creating your account.";if(typeof h=="object"){const g=Object.values(h).flat().map(String);d(g.length>0?g.join(" "):"Registration failed.")}else d(String(h))}finally{u(!1)}};return s.jsxs("div",{className:`
      min-h-screen
      bg-slate-950
      flex
      items-center
      justify-center
      p-4
      sm:p-6
    `,children:[s.jsxs("div",{className:`
        fixed
        inset-0
        overflow-hidden
        pointer-events-none
      `,children:[s.jsx("div",{className:`
          absolute
          -top-40
          -right-40
          h-96
          w-96
          rounded-full
          bg-emerald-500/20
          blur-3xl
        `}),s.jsx("div",{className:`
          absolute
          -bottom-40
          -left-40
          h-96
          w-96
          rounded-full
          bg-blue-500/20
          blur-3xl
        `})]}),s.jsx("div",{className:`
        relative
        w-full
        max-w-5xl
        overflow-hidden
        rounded-3xl
        bg-white
        shadow-2xl
      `,children:s.jsxs("div",{className:`
          grid
          min-h-[650px]
          md:grid-cols-2
        `,children:[s.jsxs("div",{className:`
            relative
            hidden
            overflow-hidden
            bg-gradient-to-br
            from-emerald-600
            via-green-600
            to-teal-700
            p-10
            text-white
            md:flex
          `,children:[s.jsxs("div",{className:`
              absolute
              inset-0
              opacity-10
            `,children:[s.jsx("div",{className:`
                absolute
                -right-20
                -top-20
                h-72
                w-72
                rounded-full
                border-[40px]
                border-white
              `}),s.jsx("div",{className:`
                absolute
                -bottom-20
                -left-20
                h-72
                w-72
                rounded-full
                border-[40px]
                border-white
              `})]}),s.jsxs("div",{className:`
              relative
              z-10
              flex
              w-full
              flex-col
              justify-between
            `,children:[s.jsxs("div",{children:[s.jsxs("div",{className:`
                  flex
                  items-center
                  gap-3
                `,children:[s.jsx("div",{className:`
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-white/20
                    bg-white/15
                    text-xl
                    font-bold
                    backdrop-blur-sm
                  `,children:"G"}),s.jsxs("div",{children:[s.jsx("h1",{className:`
                      text-xl
                      font-bold
                    `,children:"Ganga Medicals"}),s.jsx("p",{className:`
                      text-xs
                      text-green-100
                    `,children:"Pharmacy Management System"})]})]}),s.jsxs("div",{className:"mt-24",children:[s.jsxs("div",{className:`
                    mb-5
                    inline-flex
                    items-center
                    rounded-full
                    bg-white/10
                    px-4
                    py-2
                    text-sm
                    backdrop-blur-sm
                  `,children:[s.jsx(Ue,{className:`
                      mr-2
                      h-4
                      w-4
                    `}),"Secure pharmacy platform"]}),s.jsxs("h2",{className:`
                    max-w-md
                    text-4xl
                    font-bold
                    leading-tight
                  `,children:["Manage your pharmacy",s.jsx("span",{className:`
                      block
                      text-green-100
                    `,children:"smarter and faster."})]}),s.jsx("p",{className:`
                    mt-5
                    max-w-md
                    leading-relaxed
                    text-green-50/90
                  `,children:"Manage products, inventory, orders and pharmacy operations from one secure platform."}),s.jsxs("div",{className:`
                    mt-8
                    space-y-3
                  `,children:[s.jsx(Fa,{text:"Secure authentication"}),s.jsx(Fa,{text:"Inventory management"}),s.jsx(Fa,{text:"Fast pharmacy operations"})]})]})]}),s.jsx("p",{className:`
                text-sm
                text-green-100
              `,children:"© 2026 Ganga Medicals"})]})]}),s.jsx("div",{className:`
            flex
            items-center
            justify-center
            px-6
            py-10
            sm:px-10
            lg:px-14
          `,children:s.jsxs("div",{className:`
              w-full
              max-w-md
            `,children:[s.jsxs("div",{className:`
                mb-8
                flex
                items-center
                gap-3
                md:hidden
              `,children:[s.jsx("div",{className:`
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-emerald-600
                  font-bold
                  text-white
                `,children:"G"}),s.jsxs("div",{children:[s.jsx("h1",{className:`
                    font-bold
                    text-slate-900
                  `,children:"Ganga Medicals"}),s.jsx("p",{className:`
                    text-xs
                    text-slate-500
                  `,children:"Pharmacy Management System"})]})]}),s.jsxs("div",{className:"mb-8",children:[s.jsx("p",{className:`
                  mb-2
                  text-sm
                  font-semibold
                  tracking-wide
                  text-emerald-600
                `,children:"CREATE ACCOUNT"}),s.jsx("h2",{className:`
                  text-3xl
                  font-bold
                  tracking-tight
                  text-slate-900
                `,children:"Get started"}),s.jsx("p",{className:`
                  mt-2
                  text-sm
                  leading-relaxed
                  text-slate-500
                `,children:"Create your account to access the pharmacy platform."})]}),f&&s.jsx("div",{role:"alert",className:`
                    mb-5
                    rounded-xl
                    border
                    border-red-200
                    bg-red-50
                    px-4
                    py-3
                    text-sm
                    leading-relaxed
                    text-red-700
                  `,children:f}),s.jsxs("form",{onSubmit:y,className:"space-y-5",children:[s.jsxs("div",{children:[s.jsx("label",{htmlFor:"username",className:`
                      mb-2
                      block
                      text-sm
                      font-semibold
                      text-slate-700
                    `,children:"Username"}),s.jsxs("div",{className:"relative",children:[s.jsx(vn,{className:`
                      absolute
                      left-4
                      top-1/2
                      h-5
                      w-5
                      -translate-y-1/2
                      text-slate-400
                    `}),s.jsx("input",{id:"username",type:"text",placeholder:"Enter your username",value:e,onChange:v=>n(v.target.value),required:!0,autoComplete:"username",disabled:c,className:`
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        py-3.5
                        pl-12
                        pr-4
                        text-sm
                        text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-emerald-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-emerald-500/10
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                      `})]})]}),s.jsxs("div",{children:[s.jsx("label",{htmlFor:"email",className:`
                      mb-2
                      block
                      text-sm
                      font-semibold
                      text-slate-700
                    `,children:"Email Address"}),s.jsxs("div",{className:"relative",children:[s.jsx(El,{className:`
                      absolute
                      left-4
                      top-1/2
                      h-5
                      w-5
                      -translate-y-1/2
                      text-slate-400
                    `}),s.jsx("input",{id:"email",type:"email",placeholder:"you@example.com",value:t,onChange:v=>r(v.target.value),required:!0,autoComplete:"email",disabled:c,className:`
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        py-3.5
                        pl-12
                        pr-4
                        text-sm
                        text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-emerald-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-emerald-500/10
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                      `})]})]}),s.jsxs("div",{children:[s.jsx("label",{htmlFor:"password",className:`
                      mb-2
                      block
                      text-sm
                      font-semibold
                      text-slate-700
                    `,children:"Password"}),s.jsxs("div",{className:"relative",children:[s.jsx(Ur,{className:`
                      absolute
                      left-4
                      top-1/2
                      h-5
                      w-5
                      -translate-y-1/2
                      text-slate-400
                    `}),s.jsx("input",{id:"password",type:i?"text":"password",placeholder:"Create a strong password",value:l,onChange:v=>a(v.target.value),required:!0,minLength:8,autoComplete:"new-password",disabled:c,className:`
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        py-3.5
                        pl-12
                        pr-12
                        text-sm
                        text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-emerald-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-emerald-500/10
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                      `}),s.jsx("button",{type:"button",onClick:()=>o(!i),disabled:c,"aria-label":i?"Hide password":"Show password",className:`
                        absolute
                        right-4
                        top-1/2
                        -translate-y-1/2
                        text-slate-400
                        transition
                        hover:text-slate-700
                        disabled:cursor-not-allowed
                      `,children:i?s.jsx(_l,{className:"h-5 w-5"}):s.jsx(as,{className:"h-5 w-5"})})]}),s.jsx("p",{className:`
                    mt-2
                    text-xs
                    text-slate-400
                  `,children:"Use at least 8 characters."})]}),s.jsx("button",{type:"submit",disabled:c,className:`
                    group
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-emerald-600
                    px-5
                    py-3.5
                    text-sm
                    font-semibold
                    text-white
                    shadow-lg
                    shadow-emerald-600/20
                    transition
                    hover:bg-emerald-700
                    hover:shadow-emerald-600/30
                    focus:outline-none
                    focus:ring-4
                    focus:ring-emerald-500/20
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  `,children:c?s.jsxs(s.Fragment,{children:[s.jsx("span",{className:`
                        h-5
                        w-5
                        animate-spin
                        rounded-full
                        border-2
                        border-white/30
                        border-t-white`}),"Creating account..."]}):s.jsxs(s.Fragment,{children:["Create Account",s.jsx(ve,{className:`
                        h-4
                        w-4
                        transition-transform
                        group-hover:translate-x-1
                      `})]})})]}),s.jsxs("div",{className:`
                mt-7
                text-center
                text-sm
                text-slate-500
              `,children:["Already have an account?"," ",s.jsx(H,{to:"/login",className:`
                    font-semibold
                    text-emerald-600
                    transition
                    hover:text-emerald-700
                  `,children:"Sign in"})]}),s.jsxs("div",{className:`
                mt-8
                flex
                items-center
                justify-center
                gap-2
                text-xs
                text-slate-400
              `,children:[s.jsx(Ue,{className:"h-4 w-4"}),"Your account is protected with secure authentication"]})]})})]})})]})}function Fa({text:e}){return s.jsxs("div",{className:`
      flex
      items-center
      gap-3
      text-sm
      text-green-50
    `,children:[s.jsx("div",{className:`
        flex
        h-6
        w-6
        items-center
        justify-center
        rounded-full
        bg-white/15
      `,children:"✓"}),e]})}function k1(){const[e,n]=j.useState(""),[t,r]=j.useState(!1),[l,a]=j.useState(!1),[i,o]=j.useState(""),c=f=>{var p;const d=(p=f==null?void 0:f.response)==null?void 0:p.data;if(!d)return(f==null?void 0:f.message)||"Unable to connect to the server.";if(d.detail)return String(d.detail);if(d.email)return Array.isArray(d.email)?d.email.join(" "):String(d.email);if(typeof d=="object"){const x=Object.values(d).flat().map(String);if(x.length)return x.join(" ")}return"Unable to process your request."},u=async f=>{if(f.preventDefault(),o(""),a(!1),!e.trim()){o("Please enter your email address.");return}r(!0);try{await K.post("auth/users/reset_password/",{email:e.trim()}),a(!0)}catch(d){console.error("Password reset request failed:",d),o(c(d))}finally{r(!1)}};return s.jsxs("div",{className:`\r
      min-h-screen\r
      bg-slate-950\r
      flex\r
      items-center\r
      justify-center\r
      p-4\r
      sm:p-6\r
    `,children:[s.jsxs("div",{className:`\r
        fixed\r
        inset-0\r
        overflow-hidden\r
        pointer-events-none\r
      `,children:[s.jsx("div",{className:`\r
          absolute\r
          -top-40\r
          -right-40\r
          h-96\r
          w-96\r
          rounded-full\r
          bg-emerald-500/20\r
          blur-3xl`}),s.jsx("div",{className:`\r
          absolute\r
          -bottom-40\r
          -left-40\r
          h-96\r
          w-96\r
          rounded-full\r
          bg-blue-500/20\r
          blur-3xl`})]}),s.jsxs("div",{className:`\r
        relative\r
        w-full\r
        max-w-lg\r
        rounded-3xl\r
        bg-white\r
        p-6\r
        shadow-2xl\r
        sm:p-10\r
      `,children:[s.jsxs("div",{className:`\r
          mb-8\r
          flex\r
          items-center\r
          gap-3\r
        `,children:[s.jsx("div",{className:`\r
            flex\r
            h-11\r
            w-11\r
            items-center\r
            justify-center\r
            rounded-xl\r
            bg-emerald-600\r
            text-xl\r
            font-bold\r
            text-white\r
          `,children:"G"}),s.jsxs("div",{children:[s.jsx("h1",{className:`\r
              font-bold\r
              text-slate-900\r
            `,children:"Ganga Medicals"}),s.jsx("p",{className:`\r
              text-xs\r
              text-slate-500\r
            `,children:"Pharmacy Management System"})]})]}),l?s.jsxs("div",{className:"py-6 text-center",children:[s.jsx("div",{className:`\r
              mx-auto\r
              mb-6\r
              flex\r
              h-16\r
              w-16\r
              items-center\r
              justify-center\r
              rounded-full\r
              bg-emerald-50\r
              text-emerald-600\r
            `,children:s.jsx(Uo,{className:`\r
                h-8\r
                w-8\r
              `})}),s.jsx("h2",{className:`\r
              text-2xl\r
              font-bold\r
              text-slate-900\r
            `,children:"Check your email"}),s.jsxs("p",{className:`\r
              mx-auto\r
              mt-3\r
              max-w-sm\r
              text-sm\r
              leading-relaxed\r
              text-slate-500\r
            `,children:["If an account exists for"," ",s.jsx("strong",{className:"text-slate-700",children:e}),", a password reset link has been sent."]}),s.jsx("div",{className:`\r
              mt-6\r
              rounded-xl\r
              bg-slate-50\r
              px-4\r
              py-3\r
              text-xs\r
              leading-relaxed\r
              text-slate-500\r
            `,children:"Check your inbox and spam folder. The reset link may expire after a limited amount of time."}),s.jsxs(H,{to:"/login",className:`\r
                mt-6\r
                inline-flex\r
                items-center\r
                justify-center\r
                gap-2\r
                rounded-xl\r
                bg-emerald-600\r
                px-6\r
                py-3\r
                text-sm\r
                font-semibold\r
                text-white\r
                transition\r
                hover:bg-emerald-700\r
              `,children:["Back to Sign In",s.jsx(ve,{className:"h-4 w-4"})]})]}):s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"mb-8",children:[s.jsx("div",{className:`\r
                mb-4\r
                flex\r
                h-12\r
                w-12\r
                items-center\r
                justify-center\r
                rounded-2xl\r
                bg-emerald-50\r
                text-emerald-600\r
              `,children:s.jsx(El,{className:"h-6 w-6"})}),s.jsx("p",{className:`\r
                mb-2\r
                text-sm\r
                font-semibold\r
                tracking-wide\r
                text-emerald-600\r
              `,children:"PASSWORD RECOVERY"}),s.jsx("h2",{className:`\r
                text-3xl\r
                font-bold\r
                tracking-tight\r
                text-slate-900\r
              `,children:"Forgot your password?"}),s.jsx("p",{className:`\r
                mt-2\r
                text-sm\r
                leading-relaxed\r
                text-slate-500\r
              `,children:"Enter the email address associated with your account and we'll send you a password reset link."})]}),i&&s.jsx("div",{role:"alert",className:`\r
                  mb-5\r
                  rounded-xl\r
                  border\r
                  border-red-200\r
                  bg-red-50\r
                  px-4\r
                  py-3\r
                  text-sm\r
                  text-red-700\r
                `,children:i}),s.jsxs("form",{onSubmit:u,className:"space-y-5",children:[s.jsxs("div",{children:[s.jsx("label",{htmlFor:"email",className:`\r
                    mb-2\r
                    block\r
                    text-sm\r
                    font-semibold\r
                    text-slate-700\r
                  `,children:"Email Address"}),s.jsxs("div",{className:"relative",children:[s.jsx(El,{className:`\r
                    absolute\r
                    left-4\r
                    top-1/2\r
                    h-5\r
                    w-5\r
                    -translate-y-1/2\r
                    text-slate-400\r
                  `}),s.jsx("input",{id:"email",name:"email",type:"email",value:e,onChange:f=>n(f.target.value),placeholder:"you@example.com",required:!0,autoComplete:"email",disabled:t,autoFocus:!0,className:`\r
                      w-full\r
                      rounded-xl\r
                      border\r
                      border-slate-200\r
                      bg-slate-50\r
                      py-3.5\r
                      pl-12\r
                      pr-4\r
                      text-sm\r
                      text-slate-900\r
                      outline-none\r
                      transition\r
                      placeholder:text-slate-400\r
                      focus:border-emerald-500\r
                      focus:bg-white\r
                      focus:ring-4\r
                      focus:ring-emerald-500/10\r
                      disabled:cursor-not-allowed\r
                      disabled:opacity-60\r
                    `})]})]}),s.jsx("button",{type:"submit",disabled:t||!e.trim(),className:`\r
                  group\r
                  flex\r
                  w-full\r
                  items-center\r
                  justify-center\r
                  gap-2\r
                  rounded-xl\r
                  bg-emerald-600\r
                  px-5\r
                  py-3.5\r
                  text-sm\r
                  font-semibold\r
                  text-white\r
                  shadow-lg\r
                  shadow-emerald-600/20\r
                  transition\r
                  hover:bg-emerald-700\r
                  focus:outline-none\r
                  focus:ring-4\r
                  focus:ring-emerald-500/20\r
                  disabled:cursor-not-allowed\r
                  disabled:opacity-60\r
                `,children:t?s.jsxs(s.Fragment,{children:[s.jsx("span",{className:`\r
                      h-5\r
                      w-5\r
                      animate-spin\r
                      rounded-full\r
                      border-2\r
                      border-white/30\r
                      border-t-white`}),"Sending reset link..."]}):s.jsxs(s.Fragment,{children:["Send Reset Link",s.jsx(ve,{className:`\r
                      h-4\r
                      w-4\r
                      transition-transform\r
                      group-hover:translate-x-1\r
                    `})]})})]}),s.jsx("div",{className:`\r
              mt-7\r
              text-center\r
            `,children:s.jsxs(H,{to:"/login",className:`\r
                  inline-flex\r
                  items-center\r
                  gap-2\r
                  text-sm\r
                  font-semibold\r
                  text-slate-500\r
                  transition\r
                  hover:text-emerald-600\r
                `,children:[s.jsx(Ln,{className:"h-4 w-4"}),"Back to Sign In"]})})]}),s.jsxs("div",{className:`\r
          mt-8\r
          flex\r
          items-center\r
          justify-center\r
          gap-2\r
          text-center\r
          text-xs\r
          text-slate-400\r
        `,children:[s.jsx(Ue,{className:"h-4 w-4"}),"Secure password recovery"]})]})]})}function S1(){const{uid:e,token:n}=Kl();Xe();const[t,r]=j.useState(""),[l,a]=j.useState(""),[i,o]=j.useState(!1),[c,u]=j.useState(!1),[f,d]=j.useState(!1),[p,x]=j.useState(!1),[y,v]=j.useState(""),N=h=>{var b;const g=(b=h==null?void 0:h.response)==null?void 0:b.data;if(!g)return(h==null?void 0:h.message)||"Unable to connect to the server.";if(g.detail)return String(g.detail);if(g.new_password)return Array.isArray(g.new_password)?g.new_password.join(" "):String(g.new_password);if(typeof g=="object"){const k=Object.values(g).flat().map(String);if(k.length)return k.join(" ")}return"Unable to reset your password."},m=async h=>{if(h.preventDefault(),v(""),!e||!n){v("Invalid or incomplete password reset link.");return}if(t.length<8){v("Password must contain at least 8 characters.");return}if(t!==l){v("Passwords do not match.");return}d(!0);try{await K.post("auth/users/reset_password_confirm/",{uid:e,token:n,new_password:t}),x(!0)}catch(g){console.error("Password reset failed:",g),v(N(g))}finally{d(!1)}};return s.jsxs("div",{className:`\r
      min-h-screen\r
      bg-slate-950\r
      flex\r
      items-center\r
      justify-center\r
      p-4\r
      sm:p-6\r
    `,children:[s.jsxs("div",{className:`\r
        fixed\r
        inset-0\r
        overflow-hidden\r
        pointer-events-none\r
      `,children:[s.jsx("div",{className:`\r
          absolute\r
          -top-40\r
          -right-40\r
          h-96\r
          w-96\r
          rounded-full\r
          bg-emerald-500/20\r
          blur-3xl`}),s.jsx("div",{className:`\r
          absolute\r
          -bottom-40\r
          -left-40\r
          h-96\r
          w-96\r
          rounded-full\r
          bg-blue-500/20\r
          blur-3xl `})]}),s.jsxs("div",{className:`\r
        relative\r
        w-full\r
        max-w-lg\r
        rounded-3xl\r
        bg-white\r
        p-6\r
        shadow-2xl\r
        sm:p-10\r
      `,children:[s.jsxs("div",{className:`\r
          mb-8\r
          flex\r
          items-center\r
          gap-3\r
        `,children:[s.jsx("div",{className:`\r
            flex\r
            h-11\r
            w-11\r
            items-center\r
            justify-center\r
            rounded-xl\r
            bg-emerald-600\r
            text-xl\r
            font-bold\r
            text-white\r
          `,children:"G"}),s.jsxs("div",{children:[s.jsx("h1",{className:`\r
              font-bold\r
              text-slate-900\r
            `,children:"Ganga Medicals"}),s.jsx("p",{className:`\r
              text-xs\r
              text-slate-500\r
            `,children:"Pharmacy Management System"})]})]}),p?s.jsxs("div",{className:`\r
            py-6\r
            text-center\r
          `,children:[s.jsx("div",{className:`\r
              mx-auto\r
              mb-6\r
              flex\r
              h-16\r
              w-16\r
              items-center\r
              justify-center\r
              rounded-full\r
              bg-emerald-50\r
              text-emerald-600\r
            `,children:s.jsx(Uo,{className:"h-8 w-8"})}),s.jsx("h2",{className:`\r
              text-2xl\r
              font-bold\r
              text-slate-900\r
            `,children:"Password reset successful"}),s.jsx("p",{className:`\r
              mx-auto\r
              mt-3\r
              max-w-sm\r
              text-sm\r
              leading-relaxed\r
              text-slate-500\r
            `,children:"Your password has been changed successfully. You can now sign in with your new password."}),s.jsxs(H,{to:"/login",className:`\r
                mt-6\r
                inline-flex\r
                items-center\r
                justify-center\r
                gap-2\r
                rounded-xl\r
                bg-emerald-600\r
                px-6\r
                py-3\r
                text-sm\r
                font-semibold\r
                text-white\r
                transition\r
                hover:bg-emerald-700\r
              `,children:["Continue to Sign In",s.jsx(ve,{className:"h-4 w-4"})]})]}):s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"mb-8",children:[s.jsx("div",{className:`\r
                mb-4\r
                flex\r
                h-12\r
                w-12\r
                items-center\r
                justify-center\r
                rounded-2xl\r
                bg-emerald-50\r
                text-emerald-600\r
              `,children:s.jsx(Ur,{className:"h-6 w-6"})}),s.jsx("p",{className:`\r
                mb-2\r
                text-sm\r
                font-semibold\r
                tracking-wide\r
                text-emerald-600\r
              `,children:"PASSWORD RESET"}),s.jsx("h2",{className:`\r
                text-3xl\r
                font-bold\r
                tracking-tight\r
                text-slate-900\r
              `,children:"Create a new password"}),s.jsx("p",{className:`\r
                mt-2\r
                text-sm\r
                leading-relaxed\r
                text-slate-500\r
              `,children:"Choose a strong password for your Ganga Medicals account."})]}),y&&s.jsx("div",{role:"alert",className:`\r
                  mb-5\r
                  rounded-xl\r
                  border\r
                  border-red-200\r
                  bg-red-50\r
                  px-4\r
                  py-3\r
                  text-sm\r
                  leading-relaxed\r
                  text-red-700\r
                `,children:y}),s.jsxs("form",{onSubmit:m,className:"space-y-5",children:[s.jsxs("div",{children:[s.jsx("label",{htmlFor:"password",className:`\r
                    mb-2\r
                    block\r
                    text-sm\r
                    font-semibold\r
                    text-slate-700\r
                  `,children:"New Password"}),s.jsxs("div",{className:"relative",children:[s.jsx(Ur,{className:`\r
                    absolute\r
                    left-4\r
                    top-1/2\r
                    h-5\r
                    w-5\r
                    -translate-y-1/2\r
                    text-slate-400\r
                  `}),s.jsx("input",{id:"password",type:i?"text":"password",value:t,onChange:h=>r(h.target.value),placeholder:"Enter new password",required:!0,minLength:8,autoComplete:"new-password",disabled:f,className:`\r
                      w-full\r
                      rounded-xl\r
                      border\r
                      border-slate-200\r
                      bg-slate-50\r
                      py-3.5\r
                      pl-12\r
                      pr-12\r
                      text-sm\r
                      text-slate-900\r
                      outline-none\r
                      transition\r
                      placeholder:text-slate-400\r
                      focus:border-emerald-500\r
                      focus:bg-white\r
                      focus:ring-4\r
                      focus:ring-emerald-500/10\r
                      disabled:cursor-not-allowed\r
                      disabled:opacity-60\r
                    `}),s.jsx("button",{type:"button",onClick:()=>o(h=>!h),disabled:f,"aria-label":i?"Hide password":"Show password",className:`\r
                      absolute\r
                      right-4\r
                      top-1/2\r
                      -translate-y-1/2\r
                      text-slate-400\r
                      transition\r
                      hover:text-slate-700\r
                    `,children:i?s.jsx(_l,{className:"h-5 w-5"}):s.jsx(as,{className:"h-5 w-5"})})]}),s.jsx("p",{className:`\r
                  mt-2\r
                  text-xs\r
                  text-slate-400\r
                `,children:"Use at least 8 characters."})]}),s.jsxs("div",{children:[s.jsx("label",{htmlFor:"confirmPassword",className:`\r
                    mb-2\r
                    block\r
                    text-sm\r
                    font-semibold\r
                    text-slate-700\r
                  `,children:"Confirm Password"}),s.jsxs("div",{className:"relative",children:[s.jsx(Ur,{className:`\r
                    absolute\r
                    left-4\r
                    top-1/2\r
                    h-5\r
                    w-5\r
                    -translate-y-1/2\r
                    text-slate-400\r
                  `}),s.jsx("input",{id:"confirmPassword",type:c?"text":"password",value:l,onChange:h=>a(h.target.value),placeholder:"Confirm your password",required:!0,minLength:8,autoComplete:"new-password",disabled:f,className:`\r
                      w-full\r
                      rounded-xl\r
                      border\r
                      border-slate-200\r
                      bg-slate-50\r
                      py-3.5\r
                      pl-12\r
                      pr-12\r
                      text-sm\r
                      text-slate-900\r
                      outline-none\r
                      transition\r
                      placeholder:text-slate-400\r
                      focus:border-emerald-500\r
                      focus:bg-white\r
                      focus:ring-4\r
                      focus:ring-emerald-500/10\r
                      disabled:cursor-not-allowed\r
                      disabled:opacity-60\r
                    `}),s.jsx("button",{type:"button",onClick:()=>u(h=>!h),disabled:f,"aria-label":c?"Hide password":"Show password",className:`\r
                      absolute\r
                      right-4\r
                      top-1/2\r
                      -translate-y-1/2\r
                      text-slate-400\r
                      transition\r
                      hover:text-slate-700\r
                    `,children:c?s.jsx(_l,{className:"h-5 w-5"}):s.jsx(as,{className:"h-5 w-5"})})]})]}),s.jsx("button",{type:"submit",disabled:f||!t||!l,className:`\r
                  group\r
                  flex\r
                  w-full\r
                  items-center\r
                  justify-center\r
                  gap-2\r
                  rounded-xl\r
                  bg-emerald-600\r
                  px-5\r
                  py-3.5\r
                  text-sm\r
                  font-semibold\r
                  text-white\r
                  shadow-lg\r
                  shadow-emerald-600/20\r
                  transition\r
                  hover:bg-emerald-700\r
                  focus:outline-none\r
                  focus:ring-4\r
                  focus:ring-emerald-500/20\r
                  disabled:cursor-not-allowed\r
                  disabled:opacity-60\r
                `,children:f?s.jsxs(s.Fragment,{children:[s.jsx("span",{className:`\r
                      h-5\r
                      w-5\r
                      animate-spin\r
                      rounded-full\r
                      border-2\r
                      border-white/30\r
                      border-t-white`}),"Resetting password..."]}):s.jsxs(s.Fragment,{children:["Reset Password",s.jsx(ve,{className:`\r
                      h-4\r
                      w-4\r
                      transition-transform\r
                      group-hover:translate-x-1\r
                    `})]})})]}),s.jsx("div",{className:`\r
              mt-7\r
              text-center\r
            `,children:s.jsx(H,{to:"/login",className:`\r
                  text-sm\r
                  font-semibold\r
                  text-emerald-600\r
                  transition\r
                  hover:text-emerald-700\r
                `,children:"Back to Sign In"})})]}),s.jsxs("div",{className:`\r
          mt-8\r
          flex\r
          items-center\r
          justify-center\r
          gap-2\r
          text-center\r
          text-xs\r
          text-slate-400\r
        `,children:[s.jsx(Ue,{className:"h-4 w-4"}),"Secure password recovery"]})]})]})}function _1(){const[e,n]=j.useState(null),[t,r]=j.useState(null),[l,a]=j.useState(!0),i=async()=>{a(!0),r(null);try{const o=await p1();n(o.data)}catch(o){console.error(o),r(o)}finally{a(!1)}};return j.useEffect(()=>{i()},[]),s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`
        border-b
        border-slate-200
        bg-white
      `,children:s.jsx("div",{className:`
          mx-auto
          max-w-7xl
          px-4
          py-6
          sm:px-6
          lg:px-8
        `,children:s.jsxs("div",{className:`
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          `,children:[s.jsxs("div",{className:"flex items-center gap-4",children:[s.jsx("div",{className:`
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-xl
                bg-emerald-50
              `,children:s.jsx(hg,{className:"h-6 w-6 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wider
                  text-emerald-600
                `,children:"Ganga Medicals"}),s.jsx("h1",{className:`
                  mt-1
                  text-2xl
                  font-bold
                  tracking-tight
                  text-slate-900
                `,children:"Admin Dashboard"}),s.jsx("p",{className:`
                  mt-1
                  text-sm
                  text-slate-500
                `,children:"Monitor your pharmacy operations and inventory."})]})]}),s.jsxs("button",{type:"button",onClick:i,disabled:l,className:`
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-2.5
                text-sm
                font-semibold
                text-slate-700
                shadow-sm
                transition
                hover:bg-slate-50
                disabled:cursor-not-allowed
                disabled:opacity-50
              `,children:[s.jsx(Nt,{className:`
                  h-4
                  w-4
                  ${l?"animate-spin":""}
                `}),"Refresh"]})]})})}),s.jsxs("main",{className:`
        mx-auto
        max-w-7xl
        px-4
        py-8
        sm:px-6
        lg:px-8
      `,children:[s.jsxs("div",{className:`
          mb-8
          grid
          gap-4
          sm:grid-cols-3
        `,children:[s.jsx(br,{to:"/admin/products",icon:s.jsx(en,{className:"h-5 w-5"}),title:"Manage Products",description:"Add, edit and manage medicines",iconClass:"bg-emerald-50 text-emerald-600"}),s.jsx(br,{to:"/admin/inventory",icon:s.jsx(Sl,{className:"h-5 w-5"}),title:"Inventory",description:"Manage batches, stock and inventory",iconClass:"bg-blue-50 text-blue-600"}),s.jsx(br,{to:"/admin/billing",icon:s.jsx(xm,{className:"h-5 w-5"}),title:"Billing",description:"Create bills and manage sales",iconClass:"bg-blue-50 text-blue-600"}),s.jsx(br,{to:"/admin/products/low_stock",icon:s.jsx(yn,{className:"h-5 w-5"}),title:"Low Stock",description:"View products that need restocking",iconClass:"bg-amber-50 text-amber-600"}),s.jsx(br,{to:"/admin/products/expiring_soon",icon:s.jsx(ht,{className:"h-5 w-5"}),title:"Expiring Soon",description:"Check products nearing expiry",iconClass:"bg-red-50 text-red-600"})]}),t&&s.jsxs("div",{role:"alert",className:`
              mb-8
              flex
              items-center
              justify-between
              gap-4
              rounded-2xl
              border
              border-red-200
              bg-red-50
              p-5
              text-red-700
            `,children:[s.jsxs("div",{children:[s.jsx("p",{className:"font-semibold",children:"Failed to load dashboard"}),s.jsx("p",{className:"mt-1 text-sm text-red-600",children:"Please check your connection and try again."})]}),s.jsx("button",{type:"button",onClick:i,className:`
                rounded-lg
                bg-white
                px-3
                py-2
                text-sm
                font-semibold
                text-red-600
                shadow-sm
                transition
                hover:bg-red-100
              `,children:"Try Again"})]}),l&&!e&&s.jsx("div",{className:`
            grid
            gap-5
            sm:grid-cols-2
            lg:grid-cols-3
          `,children:[1,2,3,4,5].map(o=>s.jsx("div",{className:`
                  h-36
                  animate-pulse
                  rounded-2xl
                  bg-slate-200
                `},o))}),e&&s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:`
              mb-5
              flex
              items-center
              gap-2
            `,children:[s.jsx(D0,{className:"h-5 w-5 text-emerald-600"}),s.jsx("h2",{className:`
                text-lg
                font-bold
                text-slate-900
              `,children:"Overview"})]}),s.jsxs("div",{className:`
              grid
              gap-5
              sm:grid-cols-2
              lg:grid-cols-3
            `,children:[s.jsx(Nr,{title:"Total Products",value:e.products_count,icon:s.jsx(en,{className:"h-5 w-5"}),iconClass:"bg-emerald-50 text-emerald-600",description:"Products in inventory"}),s.jsx(Nr,{title:"Total Orders",value:e.orders_count,icon:s.jsx(pt,{className:"h-5 w-5"}),iconClass:"bg-blue-50 text-blue-600",description:"Orders received"}),s.jsx(Nr,{title:"Total Sales",value:`₹${e.total_sales}`,icon:s.jsx(fg,{className:"h-5 w-5"}),iconClass:"bg-violet-50 text-violet-600",description:"Total revenue",highlight:!0}),s.jsx(Nr,{title:"Low Stock",value:e.low_stock_count,icon:s.jsx(yn,{className:"h-5 w-5"}),iconClass:"bg-amber-50 text-amber-600",description:"Products need attention",warning:e.low_stock_count>0}),s.jsx(Nr,{title:"Expiring Soon",value:e.expiring_soon_count,icon:s.jsx(ht,{className:"h-5 w-5"}),iconClass:"bg-red-50 text-red-600",description:"Products nearing expiry",warning:e.expiring_soon_count>0}),s.jsxs("div",{className:`
                rounded-2xl
                bg-gradient-to-br
                from-emerald-600
                to-teal-700
                p-6
                text-white
                shadow-lg
                shadow-emerald-600/10
              `,children:[s.jsxs("div",{className:`
                  flex
                  items-center
                  justify-between
                `,children:[s.jsx("div",{className:`
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    bg-white/15
                  `,children:s.jsx(Ug,{className:"h-5 w-5"})}),s.jsx("span",{className:`
                    rounded-full
                    bg-white/10
                    px-2.5
                    py-1
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-wide
                  `,children:"Pharmacy"})]}),s.jsx("h3",{className:`
                  mt-5
                  text-lg
                  font-bold
                `,children:"Ganga Medicals"}),s.jsx("p",{className:`
                  mt-2
                  text-sm
                  leading-relaxed
                  text-green-50/80
                `,children:"Manage your pharmacy inventory, products and orders efficiently."})]})]}),s.jsxs("div",{className:`
              mt-8
              grid
              gap-5
              lg:grid-cols-2
            `,children:[s.jsxs("div",{className:`
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
              `,children:[s.jsx("div",{className:`
                  flex
                  items-start
                  justify-between
                `,children:s.jsxs("div",{className:"flex gap-3",children:[s.jsx("div",{className:`
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-xl
                      bg-amber-50
                    `,children:s.jsx(yn,{className:"h-5 w-5 text-amber-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:`
                        font-bold
                        text-slate-900
                      `,children:"Stock Monitoring"}),s.jsx("p",{className:`
                        mt-1
                        text-xs
                        text-slate-500
                      `,children:"Keep your inventory healthy"})]})]})}),s.jsxs("div",{className:`
                  mt-5
                  flex
                  items-center
                  justify-between
                  rounded-xl
                  bg-amber-50
                  p-4
                `,children:[s.jsxs("div",{children:[s.jsx("p",{className:`
                      text-2xl
                      font-bold
                      text-amber-700
                    `,children:e.low_stock_count}),s.jsx("p",{className:`
                      mt-1
                      text-xs
                      text-amber-700/70
                    `,children:"Low stock products"})]}),s.jsxs(H,{to:"/admin/products/low_stock",className:`
                      inline-flex
                      items-center
                      gap-1
                      text-xs
                      font-semibold
                      text-amber-700
                      hover:text-amber-800
                    `,children:["View",s.jsx(ve,{className:"h-3.5 w-3.5"})]})]})]}),s.jsxs("div",{className:`
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
              `,children:[s.jsxs("div",{className:"flex gap-3",children:[s.jsx("div",{className:`
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    bg-red-50
                  `,children:s.jsx(ht,{className:"h-5 w-5 text-red-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:`
                      font-bold
                      text-slate-900
                    `,children:"Expiry Monitoring"}),s.jsx("p",{className:`
                      mt-1
                      text-xs
                      text-slate-500
                    `,children:"Monitor medicines nearing expiry"})]})]}),s.jsxs("div",{className:`
                  mt-5
                  flex
                  items-center
                  justify-between
                  rounded-xl
                  bg-red-50
                  p-4
                `,children:[s.jsxs("div",{children:[s.jsx("p",{className:`
                      text-2xl
                      font-bold
                      text-red-700
                    `,children:e.expiring_soon_count}),s.jsx("p",{className:`
                      mt-1
                      text-xs
                      text-red-700/70
                    `,children:"Products expiring soon"})]}),s.jsxs(H,{to:"/admin/products/expiring_soon",className:`
                      inline-flex
                      items-center
                      gap-1
                      text-xs
                      font-semibold
                      text-red-700
                      hover:text-red-800
                    `,children:["View",s.jsx(ve,{className:"h-3.5 w-3.5"})]})]})]})]})]})]})]})}function Nr({title:e,value:n,icon:t,iconClass:r,description:l,highlight:a=!1,warning:i=!1}){return s.jsxs("div",{className:`
      group
      rounded-2xl
      border
      bg-white
      p-6
      shadow-sm
      transition
      hover:-translate-y-0.5
      hover:shadow-md

      ${i?"border-amber-200":"border-slate-200"}
    `,children:[s.jsxs("div",{className:`
        flex
        items-start
        justify-between
      `,children:[s.jsx("div",{className:`
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          ${r}
        `,children:t}),a&&s.jsx("span",{className:`
            rounded-full
            bg-emerald-50
            px-2.5
            py-1
            text-[10px]
            font-semibold
            text-emerald-700
          `,children:"Revenue"})]}),s.jsxs("div",{className:"mt-5",children:[s.jsx("p",{className:`
          text-sm
          font-medium
          text-slate-500
        `,children:e}),s.jsx("p",{className:`
          mt-1
          text-3xl
          font-bold
          tracking-tight
          text-slate-900
        `,children:n}),s.jsx("p",{className:`
          mt-2
          text-xs
          text-slate-400
        `,children:l})]})]})}function br({to:e,icon:n,title:t,description:r,iconClass:l}){return s.jsxs(H,{to:e,className:`
        group
        flex
        items-center
        gap-4
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm
        transition
        hover:-translate-y-0.5
        hover:border-emerald-200
        hover:shadow-md
      `,children:[s.jsx("div",{className:`
        flex
        h-11
        w-11
        shrink-0
        items-center
        justify-center
        rounded-xl
        ${l}
      `,children:n}),s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsx("h3",{className:`
          text-sm
          font-bold
          text-slate-900
        `,children:t}),s.jsx("p",{className:`
          mt-1
          text-xs
          text-slate-500
        `,children:r})]}),s.jsx(ve,{className:`
        h-4
        w-4
        shrink-0
        text-slate-300
        transition
        group-hover:translate-x-1
        group-hover:text-emerald-600
      `})]})}function E1(){const[e,n]=j.useState([]),[t,r]=j.useState(!0),[l,a]=j.useState(""),i=Xe();async function o(){var x;r(!0);try{const y=await Zl();n(Array.isArray(y.data)?y.data:((x=y.data)==null?void 0:x.results)||[])}catch(y){console.error(y)}finally{r(!1)}}j.useEffect(()=>{o()},[]);const c=async x=>{if(confirm("Delete this product?"))try{await c1(x),o()}catch(y){console.error(y),alert("Delete failed")}},u=j.useMemo(()=>{const x=l.toLowerCase().trim();return x?e.filter(y=>{var v;return(v=y.name)==null?void 0:v.toLowerCase().includes(x)}):e},[e,l]),f=e.length,d=e.filter(x=>Number(x.stock)<=10).length,p=e.filter(x=>Number(x.stock)<=0).length;return s.jsx("div",{className:"min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8",children:s.jsxs("div",{className:"max-w-7xl mx-auto",children:[s.jsxs("div",{className:"flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between mb-8",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center gap-2 text-sm text-slate-500 mb-2",children:[s.jsx(H,{to:"/admin",className:"hover:text-slate-900 transition",children:"Admin"}),s.jsx("span",{children:"/"}),s.jsx("span",{className:"text-slate-700",children:"Products"})]}),s.jsx("h1",{className:"text-2xl sm:text-3xl font-bold text-slate-900",children:"Products"}),s.jsx("p",{className:"mt-1 text-sm text-slate-500",children:"Manage your medical store inventory and product details."})]}),s.jsxs(H,{to:"/admin/products/create",className:`
              inline-flex items-center justify-center gap-2
              rounded-xl bg-slate-900
              px-5 py-3
              text-sm font-semibold text-white
              shadow-sm
              hover:bg-slate-800
              transition
            `,children:[s.jsx("span",{className:"text-lg leading-none",children:"+"}),"Add Product"]})]}),s.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6",children:[s.jsx("div",{className:"bg-white border border-slate-200 rounded-2xl p-5 shadow-sm",children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("p",{className:"text-sm text-slate-500",children:"Total Products"}),s.jsx("p",{className:"text-2xl font-bold text-slate-900 mt-1",children:f})]}),s.jsx("div",{className:"w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600",children:s.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"})})})]})}),s.jsx("div",{className:"bg-white border border-slate-200 rounded-2xl p-5 shadow-sm",children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("p",{className:"text-sm text-slate-500",children:"Low Stock"}),s.jsx("p",{className:"text-2xl font-bold text-amber-600 mt-1",children:d})]}),s.jsx(H,{to:"/admin/products/low_stock",className:"w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 hover:bg-amber-100 transition",children:s.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M12 9v4m0 4h.01M10.29 3.86l-7.36 12.75A2 2 0 004.66 20h14.68a2 2 0 001.73-3.39L13.71 3.86a2 2 0 00-3.42 0z"})})})]})}),s.jsx("div",{className:"bg-white border border-slate-200 rounded-2xl p-5 shadow-sm",children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("p",{className:"text-sm text-slate-500",children:"Out of Stock"}),s.jsx("p",{className:"text-2xl font-bold text-red-600 mt-1",children:p})]}),s.jsx("div",{className:"w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-red-600",children:s.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M6 18L18 6M6 6l12 12"})})})]})})]}),s.jsxs("div",{className:"bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden",children:[s.jsx("div",{className:"p-4 sm:p-5 border-b border-slate-200",children:s.jsxs("div",{className:"flex flex-col md:flex-row gap-3 md:items-center md:justify-between",children:[s.jsxs("div",{className:"relative w-full md:max-w-md",children:[s.jsx("svg",{className:"absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"})}),s.jsx("input",{type:"text",value:l,onChange:x=>a(x.target.value),placeholder:"Search products...",className:`
                    w-full
                    rounded-xl
                    border border-slate-200
                    bg-slate-50
                    py-3 pl-10 pr-4
                    text-sm text-slate-900
                    outline-none
                    focus:border-slate-400
                    focus:bg-white
                    transition
                  `})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(H,{to:"/admin/products/low_stock",className:`
                    rounded-lg
                    border border-amber-200
                    bg-amber-50
                    px-3 py-2
                    text-xs font-medium
                    text-amber-700
                    hover:bg-amber-100
                    transition
                  `,children:"Low Stock"}),s.jsx(H,{to:"/admin/products/expiring_soon",className:`
                    rounded-lg
                    border border-red-200
                    bg-red-50
                    px-3 py-2
                    text-xs font-medium
                    text-red-700
                    hover:bg-red-100
                    transition
                  `,children:"Expiring Soon"})]})]})}),t?s.jsxs("div",{className:"p-12 flex flex-col items-center justify-center",children:[s.jsx("div",{className:"w-8 h-8 border-2 border-slate-200 border-t-slate-800 rounded-full animate-spin"}),s.jsx("p",{className:"mt-4 text-sm text-slate-500",children:"Loading products..."})]}):u.length===0?s.jsxs("div",{className:"p-12 text-center",children:[s.jsx("div",{className:"mx-auto w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400",children:s.jsx("svg",{className:"w-7 h-7",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",d:"M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"})})}),s.jsx("h3",{className:"mt-4 text-base font-semibold text-slate-900",children:"No products found"}),s.jsx("p",{className:"mt-1 text-sm text-slate-500",children:l?"Try a different search term.":"Start adding products to your inventory."}),!l&&s.jsx(H,{to:"/admin/products/create",className:"inline-flex mt-5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition",children:"Add your first product"})]}):s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"hidden md:block overflow-x-auto",children:s.jsxs("table",{className:"w-full",children:[s.jsx("thead",{children:s.jsxs("tr",{className:"bg-slate-50 border-b border-slate-200",children:[s.jsx("th",{className:"text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Product"}),s.jsx("th",{className:"text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Price"}),s.jsx("th",{className:"text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Stock"}),s.jsx("th",{className:"text-right px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Actions"})]})}),s.jsx("tbody",{className:"divide-y divide-slate-100",children:u.map(x=>{var N,m;const y=Number(x.stock||0),v=y<=0?"out":y<=10?"low":"good";return s.jsxs("tr",{className:"hover:bg-slate-50/70 transition",children:[s.jsx("td",{className:"px-5 py-4",children:s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("div",{className:"w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-semibold",children:((m=(N=x.name)==null?void 0:N.charAt(0))==null?void 0:m.toUpperCase())||"P"}),s.jsxs("div",{children:[s.jsx("p",{className:"font-semibold text-sm text-slate-900",children:x.name}),s.jsxs("p",{className:"text-xs text-slate-400 mt-0.5",children:["Product #",x.id]})]})]})}),s.jsx("td",{className:"px-5 py-4",children:s.jsxs("span",{className:"text-sm font-semibold text-slate-900",children:["₹",Number(x.price||0).toFixed(2)]})}),s.jsxs("td",{className:"px-5 py-4",children:[v==="out"&&s.jsx("span",{className:"inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700",children:"Out of stock"}),v==="low"&&s.jsxs("span",{className:"inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700",children:[y," units · Low"]}),v==="good"&&s.jsxs("span",{className:"inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700",children:[y," units"]})]}),s.jsx("td",{className:"px-5 py-4",children:s.jsxs("div",{className:"flex justify-end items-center gap-2",children:[s.jsx("button",{onClick:()=>i(`/admin/products/${x.id}/edit`),className:`
                                  rounded-lg
                                  border border-slate-200
                                  px-3 py-1.5
                                  text-xs font-medium
                                  text-slate-700
                                  hover:bg-slate-100
                                  transition
                                `,children:"Edit"}),s.jsx("button",{onClick:()=>c(x.id),className:`
                                  rounded-lg
                                  border border-red-100
                                  bg-red-50
                                  px-3 py-1.5
                                  text-xs font-medium
                                  text-red-600
                                  hover:bg-red-100
                                  transition
                                `,children:"Delete"})]})})]},x.id)})})]})}),s.jsx("div",{className:"md:hidden divide-y divide-slate-100",children:u.map(x=>{var v,N;const y=Number(x.stock||0);return s.jsxs("div",{className:"p-4",children:[s.jsxs("div",{className:"flex items-start justify-between gap-3",children:[s.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[s.jsx("div",{className:"w-10 h-10 shrink-0 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-semibold",children:((N=(v=x.name)==null?void 0:v.charAt(0))==null?void 0:N.toUpperCase())||"P"}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("p",{className:"font-semibold text-sm text-slate-900 truncate",children:x.name}),s.jsxs("p",{className:"text-xs text-slate-400 mt-0.5",children:["Product #",x.id]})]})]}),s.jsxs("p",{className:"text-sm font-semibold text-slate-900 whitespace-nowrap",children:["₹",Number(x.price||0).toFixed(2)]})]}),s.jsxs("div",{className:"mt-4 flex items-center justify-between",children:[s.jsx("div",{children:y<=0?s.jsx("span",{className:"inline-flex rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700",children:"Out of stock"}):y<=10?s.jsxs("span",{className:"inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700",children:[y," units · Low"]}):s.jsxs("span",{className:"inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700",children:[y," units"]})}),s.jsxs("div",{className:"flex gap-2",children:[s.jsx("button",{onClick:()=>i(`/admin/products/${x.id}/edit`),className:"rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700",children:"Edit"}),s.jsx("button",{onClick:()=>c(x.id),className:"rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600",children:"Delete"})]})]})]},x.id)})}),s.jsx("div",{className:"border-t border-slate-200 px-5 py-3 bg-slate-50",children:s.jsxs("p",{className:"text-xs text-slate-500",children:["Showing"," ",s.jsx("span",{className:"font-semibold text-slate-700",children:u.length})," ","of"," ",s.jsx("span",{className:"font-semibold text-slate-700",children:e.length})," ","products"]})})]})]})]})})}function Bu(){const{id:e}=Kl(),n=!!e,[t,r]=j.useState({name:"",category:"human",brand:"",description:"",price:0,stock:0,expiry_date:"",batch_number:"",image:"",requires_prescription:!1}),[l,a]=j.useState(!1),i=Xe();j.useEffect(()=>{let c=!0;return n&&(async()=>{try{const u=await Qm(e);c&&r({...u.data,category:u.data.category||"human",brand:u.data.brand||"",description:u.data.description||"",expiry_date:u.data.expiry_date||"",batch_number:u.data.batch_number||"",image:u.data.image||"",requires_prescription:!!u.data.requires_prescription})}catch(u){console.error(u)}})(),()=>c=!1},[e,n]);const o=async c=>{c.preventDefault(),a(!0);try{n?await o1(e,t):await i1(t),i("/admin/products")}catch(u){console.error(u),alert("Save failed")}finally{a(!1)}};return s.jsxs("div",{className:"max-w-2xl mx-auto bg-white p-6 rounded shadow",children:[s.jsxs("h2",{className:"text-xl font-semibold mb-4",children:[n?"Edit":"Create"," Product"]}),s.jsxs("form",{onSubmit:o,className:"space-y-3",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Name"}),s.jsx("input",{required:!0,value:t.name,onChange:c=>r({...t,name:c.target.value}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Description"}),s.jsx("textarea",{value:t.description,onChange:c=>r({...t,description:c.target.value}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Category"}),s.jsxs("select",{value:t.category,onChange:c=>r({...t,category:c.target.value}),className:"w-full p-2 border rounded",children:[s.jsx("option",{value:"human",children:"Human"}),s.jsx("option",{value:"veterinary",children:"Veterinary"}),s.jsx("option",{value:"otc",children:"OTC"})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Brand"}),s.jsx("input",{value:t.brand,onChange:c=>r({...t,brand:c.target.value}),className:"w-full p-2 border rounded"})]})]}),s.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Price"}),s.jsx("input",{type:"number",value:t.price,onChange:c=>r({...t,price:Number(c.target.value)}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Stock"}),s.jsx("input",{type:"number",value:t.stock,onChange:c=>r({...t,stock:Number(c.target.value)}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Requires Rx"}),s.jsxs("select",{value:String(t.requires_prescription),onChange:c=>r({...t,requires_prescription:c.target.value==="true"}),className:"w-full p-2 border rounded",children:[s.jsx("option",{value:"false",children:"No"}),s.jsx("option",{value:"true",children:"Yes"})]})]})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Expiry Date"}),s.jsx("input",{type:"date",value:t.expiry_date,onChange:c=>r({...t,expiry_date:c.target.value}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Batch Number"}),s.jsx("input",{value:t.batch_number,onChange:c=>r({...t,batch_number:c.target.value}),className:"w-full p-2 border rounded"})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Image URL"}),s.jsx("input",{type:"url",value:t.image,onChange:c=>r({...t,image:c.target.value}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("button",{className:"bg-blue-600 text-white px-4 py-2 rounded",disabled:l,children:l?"Saving...":"Save"}),s.jsx("button",{type:"button",className:"text-gray-600",onClick:()=>i(-1),children:"Cancel"})]})]})]})}function C1(){Xe();const[e,n]=j.useState([]),[t,r]=j.useState(!0),[l,a]=j.useState(""),[i,o]=j.useState(""),c=async()=>{r(!0),a("");try{const p=await u1({threshold:10});n(p.data)}catch(p){console.error(p),a("Failed to load low-stock products.")}finally{r(!1)}};j.useEffect(()=>{c()},[]);const u=e.filter(p=>{var x;return(x=p.name)==null?void 0:x.toLowerCase().includes(i.toLowerCase())}),f=p=>p<=0?{label:"Out of Stock",className:"bg-red-100 text-red-700"}:p<=5?{label:"Critical",className:"bg-red-100 text-red-700"}:{label:"Low Stock",className:"bg-amber-100 text-amber-700"},d=p=>`https://ganga-medicals.onrender.com/admin/products/product/${p}/change/`;return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`\r
        border-b\r
        border-slate-200\r
        bg-white\r
      `,children:s.jsxs("div",{className:`\r
          mx-auto\r
          max-w-7xl\r
          px-4\r
          py-6\r
          sm:px-6\r
          lg:px-8\r
        `,children:[s.jsxs("a",{href:"/admin",className:`\r
              mb-4\r
              inline-flex\r
              items-center\r
              gap-2\r
              text-sm\r
              font-medium\r
              text-slate-500\r
              transition\r
              hover:text-emerald-600\r
            `,children:[s.jsx(Ln,{className:"h-4 w-4"}),"Back to Dashboard"]}),s.jsxs("div",{className:`\r
            flex\r
            flex-col\r
            gap-5\r
            sm:flex-row\r
            sm:items-center\r
            sm:justify-between\r
          `,children:[s.jsxs("div",{className:`\r
              flex\r
              items-center\r
              gap-4\r
            `,children:[s.jsx("div",{className:`\r
                flex\r
                h-12\r
                w-12\r
                shrink-0\r
                items-center\r
                justify-center\r
                rounded-xl\r
                bg-amber-50\r
              `,children:s.jsx(yn,{className:"h-6 w-6 text-amber-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
                  text-xs\r
                  font-semibold\r
                  uppercase\r
                  tracking-wider\r
                  text-amber-600\r
                `,children:"Inventory Alert"}),s.jsx("h1",{className:`\r
                  mt-1\r
                  text-2xl\r
                  font-bold\r
                  tracking-tight\r
                  text-slate-900\r
                `,children:"Low Stock Products"}),s.jsx("p",{className:`\r
                  mt-1\r
                  text-sm\r
                  text-slate-500\r
                `,children:"Products with stock below 10 units."})]})]}),s.jsxs("button",{type:"button",onClick:c,disabled:t,className:`\r
                inline-flex\r
                items-center\r
                justify-center\r
                gap-2\r
                rounded-xl\r
                border\r
                border-slate-200\r
                bg-white\r
                px-4\r
                py-2.5\r
                text-sm\r
                font-semibold\r
                text-slate-700\r
                shadow-sm\r
                transition\r
                hover:bg-slate-50\r
                disabled:cursor-not-allowed\r
                disabled:opacity-50\r
              `,children:[s.jsx(Nt,{className:`
                  h-4
                  w-4
                  ${t?"animate-spin":""}
                `}),"Refresh"]})]})]})}),s.jsxs("main",{className:`\r
        mx-auto\r
        max-w-7xl\r
        px-4\r
        py-8\r
        sm:px-6\r
        lg:px-8\r
      `,children:[l&&s.jsxs("div",{className:`\r
            mb-6\r
            flex\r
            items-center\r
            justify-between\r
            gap-4\r
            rounded-2xl\r
            border\r
            border-red-200\r
            bg-red-50\r
            p-5\r
            text-red-700\r
          `,children:[s.jsxs("div",{className:`\r
              flex\r
              items-center\r
              gap-3\r
            `,children:[s.jsx(yn,{className:"h-5 w-5"}),s.jsx("p",{className:"text-sm font-medium",children:l})]}),s.jsx("button",{type:"button",onClick:c,className:`\r
                rounded-lg\r
                bg-white\r
                px-3\r
                py-2\r
                text-xs\r
                font-semibold\r
                text-red-600\r
                shadow-sm\r
                hover:bg-red-100\r
              `,children:"Try Again"})]}),s.jsxs("div",{className:`\r
          mb-6\r
          grid\r
          gap-4\r
          sm:grid-cols-3\r
        `,children:[s.jsx(Da,{icon:s.jsx(en,{className:"h-5 w-5"}),iconClass:"bg-slate-100 text-slate-600",title:"Low Stock Products",value:e.length,description:"Below 10 units"}),s.jsx(Da,{icon:s.jsx(yn,{className:"h-5 w-5"}),iconClass:"bg-red-50 text-red-600",title:"Critical Stock",value:e.filter(p=>Number(p.stock)<=5).length,description:"5 units or less"}),s.jsx(Da,{icon:s.jsx(Sl,{className:"h-5 w-5"}),iconClass:"bg-orange-50 text-orange-600",title:"Out of Stock",value:e.filter(p=>Number(p.stock)<=0).length,description:"Requires immediate action"})]}),s.jsxs("section",{className:`\r
          overflow-hidden\r
          rounded-2xl\r
          border\r
          border-slate-200\r
          bg-white\r
          shadow-sm\r
        `,children:[s.jsxs("div",{className:`\r
            flex\r
            flex-col\r
            gap-4\r
            border-b\r
            border-slate-100\r
            p-5\r
            sm:flex-row\r
            sm:items-center\r
            sm:justify-between\r
            sm:px-6\r
          `,children:[s.jsxs("div",{children:[s.jsx("h2",{className:`\r
                font-bold\r
                text-slate-900\r
              `,children:"Inventory Alerts"}),s.jsx("p",{className:`\r
                mt-1\r
                text-xs\r
                text-slate-500\r
              `,children:"Review and update products that need restocking."})]}),s.jsxs("div",{className:`\r
              relative\r
              w-full\r
              sm:w-64\r
            `,children:[s.jsx(En,{className:`\r
                  absolute\r
                  left-3\r
                  top-1/2\r
                  h-4\r
                  w-4\r
                  -translate-y-1/2\r
                  text-slate-400\r
                `}),s.jsx("input",{type:"search",value:i,onChange:p=>o(p.target.value),placeholder:"Search products...",className:`\r
                  w-full\r
                  rounded-xl\r
                  border\r
                  border-slate-200\r
                  bg-slate-50\r
                  py-2.5\r
                  pl-10\r
                  pr-4\r
                  text-sm\r
                  outline-none\r
                  transition\r
                  placeholder:text-slate-400\r
                  focus:border-emerald-500\r
                  focus:bg-white\r
                  focus:ring-4\r
                  focus:ring-emerald-500/10\r
                `})]})]}),t&&s.jsx("div",{className:"space-y-3 p-6",children:[1,2,3,4].map(p=>s.jsx("div",{className:`\r
                    h-16\r
                    animate-pulse\r
                    rounded-xl\r
                    bg-slate-100\r
                  `},p))}),!t&&e.length===0&&s.jsxs("div",{className:`\r
              flex\r
              min-h-[300px]\r
              flex-col\r
              items-center\r
              justify-center\r
              px-6\r
              text-center\r
            `,children:[s.jsx("div",{className:`\r
                flex\r
                h-16\r
                w-16\r
                items-center\r
                justify-center\r
                rounded-full\r
                bg-emerald-50\r
              `,children:s.jsx(en,{className:"h-7 w-7 text-emerald-600"})}),s.jsx("h3",{className:`\r
                mt-5\r
                font-bold\r
                text-slate-900\r
              `,children:"Inventory looks good"}),s.jsx("p",{className:`\r
                mt-2\r
                max-w-sm\r
                text-sm\r
                text-slate-500\r
              `,children:"No products are currently below the low-stock threshold."})]}),!t&&e.length>0&&u.length===0&&s.jsxs("div",{className:`\r
                p-10\r
                text-center\r
              `,children:[s.jsx(En,{className:`\r
                    mx-auto\r
                    h-8\r
                    w-8\r
                    text-slate-300\r
                  `}),s.jsx("p",{className:`\r
                  mt-3\r
                  text-sm\r
                  font-medium\r
                  text-slate-600\r
                `,children:"No products found"})]}),!t&&u.length>0&&s.jsx("div",{className:"overflow-x-auto",children:s.jsxs("table",{className:`\r
                  w-full\r
                  min-w-[800px]\r
                  text-left\r
                `,children:[s.jsx("thead",{children:s.jsxs("tr",{className:`\r
                      border-b\r
                      border-slate-100\r
                      bg-slate-50/70\r
                    `,children:[s.jsx("th",{className:`\r
                        px-6\r
                        py-4\r
                        text-xs\r
                        font-semibold\r
                        uppercase\r
                        tracking-wide\r
                        text-slate-400\r
                      `,children:"Product"}),s.jsx("th",{className:`\r
                        px-6\r
                        py-4\r
                        text-xs\r
                        font-semibold\r
                        uppercase\r
                        tracking-wide\r
                        text-slate-400\r
                      `,children:"Current Stock"}),s.jsx("th",{className:`\r
                        px-6\r
                        py-4\r
                        text-xs\r
                        font-semibold\r
                        uppercase\r
                        tracking-wide\r
                        text-slate-400\r
                      `,children:"Status"}),s.jsx("th",{className:`\r
                        px-6\r
                        py-4\r
                        text-right\r
                        text-xs\r
                        font-semibold\r
                        uppercase\r
                        tracking-wide\r
                        text-slate-400\r
                      `,children:"Action"})]})}),s.jsx("tbody",{className:`\r
                    divide-y\r
                    divide-slate-100\r
                  `,children:u.map(p=>{const x=Number(p.stock),y=f(x);return s.jsxs("tr",{className:`\r
                            transition\r
                            hover:bg-slate-50\r
                          `,children:[s.jsx("td",{className:"px-6 py-4",children:s.jsxs("div",{className:`\r
                              flex\r
                              items-center\r
                              gap-3\r
                            `,children:[s.jsx("div",{className:`\r
                                flex\r
                                h-10\r
                                w-10\r
                                shrink-0\r
                                items-center\r
                                justify-center\r
                                rounded-xl\r
                                bg-slate-100\r
                              `,children:s.jsx(en,{className:"h-5 w-5 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
                                  text-sm\r
                                  font-semibold\r
                                  text-slate-900\r
                                `,children:p.name}),p.brand&&s.jsx("p",{className:`\r
                                    mt-0.5\r
                                    text-xs\r
                                    text-slate-500\r
                                  `,children:p.brand})]})]})}),s.jsx("td",{className:"px-6 py-4",children:s.jsxs("div",{className:`\r
                              flex\r
                              items-center\r
                              gap-3\r
                            `,children:[s.jsx("span",{className:`
                                text-lg
                                font-bold

                                ${x<=5?"text-red-600":"text-amber-600"}
                              `,children:x}),s.jsx("span",{className:`\r
                                text-xs\r
                                text-slate-400\r
                              `,children:"units"})]})}),s.jsx("td",{className:"px-6 py-4",children:s.jsx("span",{className:`
                              inline-flex
                              items-center
                              rounded-full
                              px-3
                              py-1.5
                              text-xs
                              font-semibold
                              ${y.className}
                            `,children:y.label})}),s.jsx("td",{className:`\r
                            px-6\r
                            py-4\r
                            text-right\r
                          `,children:s.jsxs("a",{href:d(p.id),target:"_blank",rel:"noopener noreferrer",className:`\r
    inline-flex\r
    items-center\r
    gap-2\r
    rounded-xl\r
    bg-emerald-600\r
    px-4\r
    py-2.5\r
    text-xs\r
    font-semibold\r
    text-white\r
    shadow-sm\r
    transition\r
    hover:bg-emerald-700\r
    hover:shadow-md\r
  `,children:["Manage Product",s.jsx(ve,{className:"h-3.5 w-3.5"})]})})]},p.id)})})]})}),!t&&u.length>0&&s.jsx("div",{className:`\r
                divide-y\r
                divide-slate-100\r
                md:hidden\r
              `,children:u.map(p=>{const x=Number(p.stock),y=f(x);return s.jsxs("div",{className:"p-5",children:[s.jsxs("div",{className:`\r
                        flex\r
                        items-start\r
                        justify-between\r
                        gap-4\r
                      `,children:[s.jsxs("div",{className:`\r
                          flex\r
                          gap-3\r
                        `,children:[s.jsx("div",{className:`\r
                            flex\r
                            h-10\r
                            w-10\r
                            shrink-0\r
                            items-center\r
                            justify-center\r
                            rounded-xl\r
                            bg-slate-100\r
                          `,children:s.jsx(en,{className:"h-5 w-5 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
                              text-sm\r
                              font-semibold\r
                              text-slate-900\r
                            `,children:p.name}),p.brand&&s.jsx("p",{className:`\r
                                mt-1\r
                                text-xs\r
                                text-slate-500\r
                              `,children:p.brand})]})]}),s.jsx("span",{className:`
                          shrink-0
                          rounded-full
                          px-2.5
                          py-1
                          text-[10px]
                          font-semibold
                          ${y.className}
                        `,children:y.label})]}),s.jsx("div",{className:`\r
                        mt-4\r
                        rounded-xl\r
                        bg-slate-50\r
                        p-4\r
                      `,children:s.jsxs("div",{className:`\r
                          flex\r
                          items-center\r
                          justify-between\r
                        `,children:[s.jsxs("div",{children:[s.jsx("p",{className:`\r
                              text-[10px]\r
                              font-semibold\r
                              uppercase\r
                              tracking-wide\r
                              text-slate-400\r
                            `,children:"Current Stock"}),s.jsxs("p",{className:`
                              mt-1
                              text-xl
                              font-bold

                              ${x<=5?"text-red-600":"text-amber-600"}
                            `,children:[x,s.jsx("span",{className:`\r
                                ml-1\r
                                text-xs\r
                                font-medium\r
                                text-slate-400\r
                              `,children:"units"})]})]}),s.jsxs("a",{href:d(p.id),target:"_blank",rel:"noopener noreferrer",className:`\r
    inline-flex\r
    items-center\r
    gap-2\r
    rounded-xl\r
    bg-emerald-600\r
    px-4\r
    py-2.5\r
    text-xs\r
    font-semibold\r
    text-white\r
    shadow-sm\r
    transition\r
    hover:bg-emerald-700\r
    hover:shadow-md\r
  `,children:["Manage Product",s.jsx(ve,{className:"h-3.5 w-3.5"})]})]})})]},p.id)})})]}),s.jsxs("div",{className:`\r
          mt-6\r
          flex\r
          items-center\r
          justify-between\r
          gap-4\r
        `,children:[s.jsx("p",{className:`\r
            text-xs\r
            text-slate-400\r
          `,children:"Low stock threshold: 10 units"}),s.jsxs("a",{href:"https://ganga-medicals.onrender.com/admin/products/product",target:"_blank",rel:"noopener noreferrer",className:`\r
              inline-flex\r
              items-center\r
              gap-2\r
              rounded-xl\r
              border\r
              border-slate-200\r
              bg-white\r
              px-4\r
              py-2.5\r
              text-sm\r
              font-semibold\r
              text-slate-700\r
              shadow-sm\r
              transition\r
              hover:bg-slate-50\r
            `,children:["Manage All Products",s.jsx(ve,{className:"h-4 w-4"})]})]})]})]})}function Da({icon:e,iconClass:n,title:t,value:r,description:l}){return s.jsxs("div",{className:`\r
      rounded-2xl\r
      border\r
      border-slate-200\r
      bg-white\r
      p-5\r
      shadow-sm\r
    `,children:[s.jsx("div",{className:`
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-xl
        ${n}
      `,children:e}),s.jsx("p",{className:`\r
        mt-4\r
        text-xs\r
        font-medium\r
        text-slate-500\r
      `,children:t}),s.jsx("p",{className:`\r
        mt-1\r
        text-2xl\r
        font-bold\r
        text-slate-900\r
      `,children:r}),s.jsx("p",{className:`\r
        mt-1\r
        text-xs\r
        text-slate-400\r
      `,children:l})]})}function P1(){const[e,n]=j.useState([]),[t,r]=j.useState(!0),[l,a]=j.useState(""),[i,o]=j.useState(""),c=async()=>{r(!0),a("");try{const x=await d1({days:30});n(x.data)}catch(x){console.error(x),a("Failed to load expiring products.")}finally{r(!1)}};j.useEffect(()=>{c()},[]);const u=e.filter(x=>{var y;return(y=x.name)==null?void 0:y.toLowerCase().includes(i.toLowerCase())}),f=x=>{if(!x)return null;const y=new Date,v=new Date(x);y.setHours(0,0,0,0),v.setHours(0,0,0,0);const N=v.getTime()-y.getTime();return Math.ceil(N/(1e3*60*60*24))},d=x=>x?new Date(x).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):"N/A",p=x=>x===null?{label:"Unknown",className:"bg-slate-100 text-slate-600"}:x<0?{label:"Expired",className:"bg-red-100 text-red-700"}:x<=7?{label:"Critical",className:"bg-red-100 text-red-700"}:x<=15?{label:"Urgent",className:"bg-orange-100 text-orange-700"}:{label:"Expiring Soon",className:"bg-amber-100 text-amber-700"};return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`\r
        border-b\r
        border-slate-200\r
        bg-white\r
      `,children:s.jsxs("div",{className:`\r
          mx-auto\r
          max-w-7xl\r
          px-4\r
          py-6\r
          sm:px-6\r
          lg:px-8\r
        `,children:[s.jsxs(H,{to:"/admin",className:`\r
              mb-4\r
              inline-flex\r
              items-center\r
              gap-2\r
              text-sm\r
              font-medium\r
              text-slate-500\r
              transition\r
              hover:text-emerald-600\r
            `,children:[s.jsx(Ln,{className:"h-4 w-4"}),"Back to Dashboard"]}),s.jsxs("div",{className:`\r
            flex\r
            flex-col\r
            gap-5\r
            sm:flex-row\r
            sm:items-center\r
            sm:justify-between\r
          `,children:[s.jsxs("div",{className:`\r
              flex\r
              items-center\r
              gap-4\r
            `,children:[s.jsx("div",{className:`\r
                flex\r
                h-12\r
                w-12\r
                shrink-0\r
                items-center\r
                justify-center\r
                rounded-xl\r
                bg-red-50\r
              `,children:s.jsx(ht,{className:"h-6 w-6 text-red-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
                  text-xs\r
                  font-semibold\r
                  uppercase\r
                  tracking-wider\r
                  text-red-600\r
                `,children:"Inventory Alert"}),s.jsx("h1",{className:`\r
                  mt-1\r
                  text-2xl\r
                  font-bold\r
                  tracking-tight\r
                  text-slate-900\r
                `,children:"Expiring Soon"}),s.jsx("p",{className:`\r
                  mt-1\r
                  text-sm\r
                  text-slate-500\r
                `,children:"Products expiring within the next 30 days."})]})]}),s.jsxs("button",{type:"button",onClick:c,disabled:t,className:`\r
                inline-flex\r
                items-center\r
                justify-center\r
                gap-2\r
                rounded-xl\r
                border\r
                border-slate-200\r
                bg-white\r
                px-4\r
                py-2.5\r
                text-sm\r
                font-semibold\r
                text-slate-700\r
                shadow-sm\r
                transition\r
                hover:bg-slate-50\r
                disabled:cursor-not-allowed\r
                disabled:opacity-50\r
              `,children:[s.jsx(Nt,{className:`
                  h-4
                  w-4
                  ${t?"animate-spin":""}
                `}),"Refresh"]})]})]})}),s.jsxs("main",{className:`\r
        mx-auto\r
        max-w-7xl\r
        px-4\r
        py-8\r
        sm:px-6\r
        lg:px-8\r
      `,children:[l&&s.jsxs("div",{className:`\r
            mb-6\r
            flex\r
            items-center\r
            justify-between\r
            gap-4\r
            rounded-2xl\r
            border\r
            border-red-200\r
            bg-red-50\r
            p-5\r
            text-red-700\r
          `,children:[s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx(yn,{className:"h-5 w-5"}),s.jsx("p",{className:"text-sm font-medium",children:l})]}),s.jsx("button",{onClick:c,className:`\r
                rounded-lg\r
                bg-white\r
                px-3\r
                py-2\r
                text-xs\r
                font-semibold\r
                text-red-600\r
                shadow-sm\r
                hover:bg-red-100\r
              `,children:"Try Again"})]}),s.jsxs("div",{className:`\r
          mb-6\r
          grid\r
          gap-4\r
          sm:grid-cols-3\r
        `,children:[s.jsx(Ia,{icon:s.jsx(en,{className:"h-5 w-5"}),iconClass:"bg-slate-100 text-slate-600",title:"Expiring Products",value:e.length,description:"Within 30 days"}),s.jsx(Ia,{icon:s.jsx(yn,{className:"h-5 w-5"}),iconClass:"bg-red-50 text-red-600",title:"Critical",value:e.filter(x=>f(x.expiry_date)<=7).length,description:"7 days or less"}),s.jsx(Ia,{icon:s.jsx(rg,{className:"h-5 w-5"}),iconClass:"bg-amber-50 text-amber-600",title:"Upcoming",value:e.filter(x=>{const y=f(x.expiry_date);return y>7&&y<=30}).length,description:"8–30 days remaining"})]}),s.jsxs("section",{className:`\r
          overflow-hidden\r
          rounded-2xl\r
          border\r
          border-slate-200\r
          bg-white\r
          shadow-sm\r
        `,children:[s.jsxs("div",{className:`\r
            flex\r
            flex-col\r
            gap-4\r
            border-b\r
            border-slate-100\r
            p-5\r
            sm:flex-row\r
            sm:items-center\r
            sm:justify-between\r
            sm:px-6\r
          `,children:[s.jsxs("div",{children:[s.jsx("h2",{className:`\r
                font-bold\r
                text-slate-900\r
              `,children:"Expiring Products"}),s.jsx("p",{className:`\r
                mt-1\r
                text-xs\r
                text-slate-500\r
              `,children:"Review products that require attention."})]}),s.jsxs("div",{className:`\r
              relative\r
              w-full\r
              sm:w-64\r
            `,children:[s.jsx(En,{className:`\r
                  absolute\r
                  left-3\r
                  top-1/2\r
                  h-4\r
                  w-4\r
                  -translate-y-1/2\r
                  text-slate-400\r
                `}),s.jsx("input",{type:"search",value:i,onChange:x=>o(x.target.value),placeholder:"Search products...",className:`\r
                  w-full\r
                  rounded-xl\r
                  border\r
                  border-slate-200\r
                  bg-slate-50\r
                  py-2.5\r
                  pl-10\r
                  pr-4\r
                  text-sm\r
                  outline-none\r
                  transition\r
                  placeholder:text-slate-400\r
                  focus:border-emerald-500\r
                  focus:bg-white\r
                  focus:ring-4\r
                  focus:ring-emerald-500/10\r
                `})]})]}),t&&s.jsx("div",{className:`\r
              space-y-3\r
              p-6\r
            `,children:[1,2,3,4].map(x=>s.jsx("div",{className:`\r
                    h-16\r
                    animate-pulse\r
                    rounded-xl\r
                    bg-slate-100\r
                  `},x))}),!t&&e.length===0&&s.jsxs("div",{className:`\r
              flex\r
              min-h-[300px]\r
              flex-col\r
              items-center\r
              justify-center\r
              px-6\r
              text-center\r
            `,children:[s.jsx("div",{className:`\r
                flex\r
                h-16\r
                w-16\r
                items-center\r
                justify-center\r
                rounded-full\r
                bg-emerald-50\r
              `,children:s.jsx(ht,{className:"h-7 w-7 text-emerald-600"})}),s.jsx("h3",{className:`\r
                mt-5\r
                font-bold\r
                text-slate-900\r
              `,children:"No expiring products"}),s.jsx("p",{className:`\r
                mt-2\r
                max-w-sm\r
                text-sm\r
                text-slate-500\r
              `,children:"Great! There are currently no products expiring within the next 30 days."})]}),!t&&e.length>0&&u.length===0&&s.jsxs("div",{className:`\r
                p-10\r
                text-center\r
              `,children:[s.jsx(En,{className:`\r
                  mx-auto\r
                  h-8\r
                  w-8\r
                  text-slate-300`}),s.jsx("p",{className:`\r
                  mt-3\r
                  text-sm\r
                  font-medium\r
                  text-slate-600\r
                `,children:"No products found"})]}),!t&&u.length>0&&s.jsx("div",{className:"overflow-x-auto",children:s.jsxs("table",{className:`\r
                  w-full\r
                  min-w-[700px]\r
                  text-left\r
                `,children:[s.jsx("thead",{children:s.jsxs("tr",{className:`\r
                      border-b\r
                      border-slate-100\r
                      bg-slate-50/70\r
                    `,children:[s.jsx("th",{className:`\r
                        px-6\r
                        py-4\r
                        text-xs\r
                        font-semibold\r
                        uppercase\r
                        tracking-wide\r
                        text-slate-400\r
                      `,children:"Product"}),s.jsx("th",{className:`\r
                        px-6\r
                        py-4\r
                        text-xs\r
                        font-semibold\r
                        uppercase\r
                        tracking-wide\r
                        text-slate-400\r
                      `,children:"Expiry Date"}),s.jsx("th",{className:`\r
                        px-6\r
                        py-4\r
                        text-xs\r
                        font-semibold\r
                        uppercase\r
                        tracking-wide\r
                        text-slate-400\r
                      `,children:"Time Remaining"}),s.jsx("th",{className:`\r
                        px-6\r
                        py-4\r
                        text-xs\r
                        font-semibold\r
                        uppercase\r
                        tracking-wide\r
                        text-slate-400\r
                      `,children:"Status"})]})}),s.jsx("tbody",{className:`\r
                    divide-y\r
                    divide-slate-100\r
                  `,children:u.map(x=>{const y=f(x.expiry_date),v=p(y);return s.jsxs("tr",{className:`\r
                            transition\r
                            hover:bg-slate-50\r
                          `,children:[s.jsx("td",{className:"px-6 py-4",children:s.jsxs("div",{className:`\r
                              flex\r
                              items-center\r
                              gap-3\r
                            `,children:[s.jsx("div",{className:`\r
                                flex\r
                                h-10\r
                                w-10\r
                                shrink-0\r
                                items-center\r
                                justify-center\r
                                rounded-xl\r
                                bg-slate-100\r
                              `,children:s.jsx(en,{className:"h-5 w-5 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
                                  text-sm\r
                                  font-semibold\r
                                  text-slate-900\r
                                `,children:x.name}),x.brand&&s.jsx("p",{className:`\r
                                    mt-0.5\r
                                    text-xs\r
                                    text-slate-500\r
                                  `,children:x.brand})]})]})}),s.jsx("td",{className:"px-6 py-4",children:s.jsxs("div",{className:`\r
                              flex\r
                              items-center\r
                              gap-2\r
                              text-sm\r
                              font-medium\r
                              text-slate-700\r
                            `,children:[s.jsx(ht,{className:"h-4 w-4 text-slate-400"}),d(x.expiry_date)]})}),s.jsx("td",{className:"px-6 py-4",children:s.jsx("span",{className:`
                              text-sm
                              font-semibold

                              ${y<=7?"text-red-600":y<=15?"text-orange-600":"text-amber-600"}
                            `,children:y<0?`${Math.abs(y)} days ago`:y===0?"Expires today":`${y} days`})}),s.jsx("td",{className:"px-6 py-4",children:s.jsx("span",{className:`
                              inline-flex
                              items-center
                              rounded-full
                              px-3
                              py-1.5
                              text-xs
                              font-semibold
                              ${v.className}
                            `,children:v.label})})]},x.id)})})]})}),!t&&u.length>0&&s.jsx("div",{className:`\r
                divide-y\r
                divide-slate-100\r
                md:hidden\r
              `,children:u.map(x=>{const y=f(x.expiry_date),v=p(y);return s.jsxs("div",{className:"p-5",children:[s.jsxs("div",{className:`\r
                        flex\r
                        items-start\r
                        justify-between\r
                        gap-4\r
                      `,children:[s.jsxs("div",{className:`\r
                          flex\r
                          gap-3\r
                        `,children:[s.jsx("div",{className:`\r
                            flex\r
                            h-10\r
                            w-10\r
                            shrink-0\r
                            items-center\r
                            justify-center\r
                            rounded-xl\r
                            bg-slate-100\r
                          `,children:s.jsx(en,{className:"h-5 w-5 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
                              text-sm\r
                              font-semibold\r
                              text-slate-900\r
                            `,children:x.name}),x.brand&&s.jsx("p",{className:`\r
                                mt-1\r
                                text-xs\r
                                text-slate-500\r
                              `,children:x.brand})]})]}),s.jsx("span",{className:`
                          shrink-0
                          rounded-full
                          px-2.5
                          py-1
                          text-[10px]
                          font-semibold
                          ${v.className}
                        `,children:v.label})]}),s.jsxs("div",{className:`\r
                        mt-4\r
                        grid\r
                        grid-cols-2\r
                        gap-3\r
                      `,children:[s.jsxs("div",{className:`\r
                          rounded-xl\r
                          bg-slate-50\r
                          p-3\r
                        `,children:[s.jsx("p",{className:`\r
                            text-[10px]\r
                            font-semibold\r
                            uppercase\r
                            tracking-wide\r
                            text-slate-400\r
                          `,children:"Expiry"}),s.jsx("p",{className:`\r
                            mt-1\r
                            text-sm\r
                            font-semibold\r
                            text-slate-700\r
                          `,children:d(x.expiry_date)})]}),s.jsxs("div",{className:`\r
                          rounded-xl\r
                          bg-slate-50\r
                          p-3\r
                        `,children:[s.jsx("p",{className:`\r
                            text-[10px]\r
                            font-semibold\r
                            uppercase\r
                            tracking-wide\r
                            text-slate-400\r
                          `,children:"Remaining"}),s.jsx("p",{className:`
                            mt-1
                            text-sm
                            font-semibold

                            ${y<=7?"text-red-600":y<=15?"text-orange-600":"text-amber-600"}
                          `,children:y<0?`${Math.abs(y)} days ago`:y===0?"Today":`${y} days`})]})]})]},x.id)})})]}),s.jsx("div",{className:`\r
          mt-6\r
          flex\r
          justify-end\r
        `,children:s.jsxs(H,{to:"/admin/products",className:`\r
              inline-flex\r
              items-center\r
              gap-2\r
              rounded-xl\r
              border\r
              border-slate-200\r
              bg-white\r
              px-4\r
              py-2.5\r
              text-sm\r
              font-semibold\r
              text-slate-700\r
              shadow-sm\r
              transition\r
              hover:bg-slate-50\r
            `,children:["Manage Products",s.jsx(ve,{className:"h-4 w-4"})]})})]})]})}function Ia({icon:e,iconClass:n,title:t,value:r,description:l}){return s.jsxs("div",{className:`\r
      rounded-2xl\r
      border\r
      border-slate-200\r
      bg-white\r
      p-5\r
      shadow-sm\r
    `,children:[s.jsx("div",{className:`\r
        flex\r
        items-center\r
        justify-between\r
      `,children:s.jsx("div",{className:`
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl
          ${n}
        `,children:e})}),s.jsx("p",{className:`\r
        mt-4\r
        text-xs\r
        font-medium\r
        text-slate-500\r
      `,children:t}),s.jsx("p",{className:`\r
        mt-1\r
        text-2xl\r
        font-bold\r
        text-slate-900\r
      `,children:r}),s.jsx("p",{className:`\r
        mt-1\r
        text-xs\r
        text-slate-400\r
      `,children:l})]})}function R1(){const[e,n]=j.useState([]),[t,r]=j.useState([]),[l,a]=j.useState(!0),[i,o]=j.useState(!1),[c,u]=j.useState(null),[f,d]=j.useState(""),[p,x]=j.useState([]),[y,v]=j.useState(!1),[N,m]=j.useState([]),[h,g]=j.useState([]),[b,k]=j.useState(!1),[C,O]=j.useState(!1),[T,Q]=j.useState(!1),[P,J]=j.useState({product:"",batch_number:"",manufacturing_date:"",expiry_date:"",purchase_price:"",mrp:"",selling_price:"",quantity:"",low_stock_threshold:"10",is_active:!0}),je=async()=>{var S,M,I;try{a(!0),u(null);const E=await Xm();n(((S=E.data)==null?void 0:S.results)||E.data||[])}catch(E){console.error("Inventory loading failed:",E),u(((I=(M=E.response)==null?void 0:M.data)==null?void 0:I.detail)||"Failed to load inventory.")}finally{a(!1)}},Ce=async()=>{var S;try{o(!0);const M=await Zl({page_size:1e3});r(((S=M.data)==null?void 0:S.results)||M.data||[])}catch(M){console.error("Products loading failed:",M),u("Failed to load products.")}finally{o(!1)}},de=async()=>{var S,M;try{k(!0);const[I,E]=await Promise.all([g1(),y1()]);m(((S=I.data)==null?void 0:S.results)||I.data||[]),g(((M=E.data)==null?void 0:M.results)||E.data||[])}catch(I){console.error("Inventory alerts loading failed:",I)}finally{k(!1)}},$e=async()=>{var S;try{v(!0);const M=await v1();x(((S=M.data)==null?void 0:S.results)||M.data||[])}catch(M){console.error("Stock history loading failed:",M)}finally{v(!1)}};j.useEffect(()=>{je(),Ce(),$e(),de()},[]);const ae=S=>{const{name:M,value:I,type:E,checked:D}=S.target;J(B=>({...B,[M]:E==="checkbox"?D:I}))},Te=()=>{J({product:"",batch_number:"",manufacturing_date:"",expiry_date:"",purchase_price:"",mrp:"",selling_price:"",quantity:"",low_stock_threshold:"10",is_active:!0})},L=async S=>{var M;if(S.preventDefault(),!P.product){u("Please select a product.");return}if(!P.batch_number.trim()){u("Batch number is required.");return}if(!P.purchase_price){u("Purchase price is required.");return}if(!P.mrp){u("MRP is required.");return}if(!P.selling_price){u("Selling price is required.");return}if(P.quantity===""||Number(P.quantity)<0){u("Quantity must be zero or greater.");return}try{Q(!0),u(null);const I={product:Number(P.product),batch_number:P.batch_number.trim(),manufacturing_date:P.manufacturing_date||null,expiry_date:P.expiry_date||null,purchase_price:P.purchase_price,mrp:P.mrp,selling_price:P.selling_price,quantity:Number(P.quantity),low_stock_threshold:Number(P.low_stock_threshold||10),is_active:P.is_active};await x1(I),O(!1),Te(),await Promise.all([je(),Ce(),de(),$e()])}catch(I){console.error("Add batch failed:",I);const E=(M=I.response)==null?void 0:M.data;if(E&&typeof E=="object"){const D=Object.entries(E).map(([B,z])=>{const V=Array.isArray(z)?z.join(", "):String(z);return`${B}: ${V}`}).join(" | ");u(D||"Failed to add batch.")}else u("Failed to add batch.")}finally{Q(!1)}},F=e.filter(S=>{var D,B;const M=((D=S.product_name)==null?void 0:D.toLowerCase())||"",I=((B=S.batch_number)==null?void 0:B.toLowerCase())||"",E=f.toLowerCase();return M.includes(E)||I.includes(E)});return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:"border-b border-slate-200 bg-white",children:s.jsx("div",{className:`\r
          mx-auto\r
          max-w-7xl\r
          px-4\r
          py-6\r
          sm:px-6\r
          lg:px-8\r
        `,children:s.jsxs("div",{className:`\r
            flex\r
            flex-col\r
            gap-4\r
            sm:flex-row\r
            sm:items-center\r
            sm:justify-between\r
          `,children:[s.jsxs("div",{className:"flex items-center gap-4",children:[s.jsx("div",{className:`\r
                flex\r
                h-12\r
                w-12\r
                items-center\r
                justify-center\r
                rounded-xl\r
                bg-blue-50\r
              `,children:s.jsx(Sl,{className:`\r
                  h-6\r
                  w-6\r
                  text-blue-600\r
                `})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
                  text-xs\r
                  font-semibold\r
                  uppercase\r
                  tracking-wider\r
                  text-blue-600\r
                `,children:"Ganga Medicals"}),s.jsx("h1",{className:`\r
                  mt-1\r
                  text-2xl\r
                  font-bold\r
                  text-slate-900\r
                `,children:"Inventory"}),s.jsx("p",{className:`\r
                  mt-1\r
                  text-sm\r
                  text-slate-500\r
                `,children:"Manage medicine batches and stock."})]})]}),s.jsxs("div",{className:"flex gap-3",children:[s.jsxs("button",{type:"button",onClick:()=>{je(),Ce(),de(),$e()},disabled:l,className:`\r
                  inline-flex\r
                  items-center\r
                  gap-2\r
                  rounded-xl\r
                  border\r
                  border-slate-200\r
                  bg-white\r
                  px-4\r
                  py-2.5\r
                  text-sm\r
                  font-semibold\r
                  text-slate-700\r
                  shadow-sm\r
                  hover:bg-slate-50\r
                  disabled:opacity-50\r
                `,children:[s.jsx(Nt,{className:`
                    h-4
                    w-4
                    ${l?"animate-spin":""}
                  `}),"Refresh"]}),s.jsxs("button",{type:"button",onClick:()=>{u(null),O(!0),Ce()},className:`\r
                  inline-flex\r
                  items-center\r
                  gap-2\r
                  rounded-xl\r
                  bg-emerald-600\r
                  px-4\r
                  py-2.5\r
                  text-sm\r
                  font-semibold\r
                  text-white\r
                  shadow-sm\r
                  hover:bg-emerald-700\r
                `,children:[s.jsx(Gl,{className:"h-4 w-4"}),"Add Batch"]})]})]})})}),s.jsxs("main",{className:`\r
        mx-auto\r
        max-w-7xl\r
        px-4\r
        py-8\r
        sm:px-6\r
        lg:px-8\r
      `,children:[c&&s.jsxs("div",{className:`\r
            mb-6\r
            flex\r
            items-start\r
            justify-between\r
            rounded-xl\r
            border\r
            border-red-200\r
            bg-red-50\r
            p-4\r
            text-sm\r
            text-red-700\r
          `,children:[s.jsx("span",{children:c}),s.jsx("button",{type:"button",onClick:()=>u(null),className:"ml-4 font-bold",children:"×"})]}),s.jsx("div",{className:`\r
          mb-6\r
          rounded-2xl\r
          border\r
          border-slate-200\r
          bg-white\r
          p-4\r
          shadow-sm\r
        `,children:s.jsxs("div",{className:`\r
            relative\r
            max-w-md\r
          `,children:[s.jsx(En,{className:`\r
              absolute\r
              left-3\r
              top-1/2\r
              h-4\r
              w-4\r
              -translate-y-1/2\r
              text-slate-400\r
            `}),s.jsx("input",{type:"text",value:f,onChange:S=>d(S.target.value),placeholder:"Search medicine or batch...",className:`\r
                w-full\r
                rounded-xl\r
                border\r
                border-slate-200\r
                py-2.5\r
                pl-10\r
                pr-4\r
                text-sm\r
                outline-none\r
                focus:border-emerald-500\r
                focus:ring-2\r
                focus:ring-emerald-100\r
              `})]})}),s.jsxs("div",{className:`\r
          mb-6\r
          grid\r
          gap-4\r
          sm:grid-cols-2\r
        `,children:[s.jsx("div",{className:`\r
            rounded-2xl\r
            border\r
            border-amber-200\r
            bg-amber-50\r
            p-5\r
          `,children:s.jsxs("div",{className:`\r
              flex\r
              items-center\r
              justify-between\r
            `,children:[s.jsxs("div",{children:[s.jsx("p",{className:`\r
                  text-sm\r
                  font-semibold\r
                  text-amber-800\r
                `,children:"Low Stock"}),s.jsx("p",{className:`\r
                  mt-2\r
                  text-3xl\r
                  font-bold\r
                  text-amber-900\r
                `,children:b?"—":N.length}),s.jsx("p",{className:`\r
                  mt-1\r
                  text-xs\r
                  text-amber-700\r
                `,children:"Batches need restocking"})]}),s.jsx(yn,{className:`\r
                h-8\r
                w-8\r
                text-amber-600\r
              `})]})}),s.jsx("div",{className:`\r
            rounded-2xl\r
            border\r
            border-red-200\r
            bg-red-50\r
            p-5\r
          `,children:s.jsxs("div",{className:`\r
              flex\r
              items-center\r
              justify-between\r
            `,children:[s.jsxs("div",{children:[s.jsx("p",{className:`\r
                  text-sm\r
                  font-semibold\r
                  text-red-800\r
                `,children:"Expiring Soon"}),s.jsx("p",{className:`\r
                  mt-2\r
                  text-3xl\r
                  font-bold\r
                  text-red-900\r
                `,children:b?"—":h.length}),s.jsx("p",{className:`\r
                  mt-1\r
                  text-xs\r
                  text-red-700\r
                `,children:"Batches approaching expiry"})]}),s.jsx(ht,{className:`\r
                h-8\r
                w-8\r
                text-red-600\r
              `})]})})]}),s.jsxs("div",{className:`\r
          overflow-hidden\r
          rounded-2xl\r
          border\r
          border-slate-200\r
          bg-white\r
          shadow-sm\r
        `,children:[s.jsxs("div",{className:`\r
            border-b\r
            border-slate-200\r
            px-6\r
            py-4\r
          `,children:[s.jsx("h2",{className:`\r
              font-bold\r
              text-slate-900\r
            `,children:"Current Stock"}),s.jsxs("p",{className:`\r
              mt-1\r
              text-xs\r
              text-slate-500\r
            `,children:[F.length," batch",F.length!==1?"es":""]})]}),l?s.jsx("div",{className:`\r
              p-10\r
              text-center\r
              text-sm\r
              text-slate-500\r
            `,children:"Loading inventory..."}):F.length===0?s.jsxs("div",{className:`\r
              p-10\r
              text-center\r
            `,children:[s.jsx(Sl,{className:`\r
                mx-auto\r
                h-10\r
                w-10\r
                text-slate-300\r
              `}),s.jsx("p",{className:`\r
                mt-3\r
                font-semibold\r
                text-slate-700\r
              `,children:"No inventory found"}),s.jsx("p",{className:`\r
                mt-1\r
                text-sm\r
                text-slate-400\r
              `,children:"Add a product batch to start managing stock."})]}):s.jsx("div",{className:"overflow-x-auto",children:s.jsxs("table",{className:`\r
                min-w-full\r
                text-sm\r
              `,children:[s.jsx("thead",{className:`\r
                  border-b\r
                  border-slate-200\r
                  bg-slate-50\r
                `,children:s.jsxs("tr",{children:[s.jsx("th",{className:`\r
                      px-6\r
                      py-3\r
                      text-left\r
                      font-semibold\r
                      text-slate-600\r
                    `,children:"Product"}),s.jsx("th",{className:`\r
                      px-6\r
                      py-3\r
                      text-left\r
                      font-semibold\r
                      text-slate-600\r
                    `,children:"Batch"}),s.jsx("th",{className:`\r
                      px-6\r
                      py-3\r
                      text-left\r
                      font-semibold\r
                      text-slate-600\r
                    `,children:"Expiry"}),s.jsx("th",{className:`\r
                      px-6\r
                      py-3\r
                      text-right\r
                      font-semibold\r
                      text-slate-600\r
                    `,children:"MRP"}),s.jsx("th",{className:`\r
                      px-6\r
                      py-3\r
                      text-right\r
                      font-semibold\r
                      text-slate-600\r
                    `,children:"Quantity"}),s.jsx("th",{className:`\r
                      px-6\r
                      py-3\r
                      text-center\r
                      font-semibold\r
                      text-slate-600\r
                    `,children:"Status"})]})}),s.jsx("tbody",{className:`\r
                  divide-y\r
                  divide-slate-100\r
                `,children:F.map(S=>s.jsxs("tr",{className:"hover:bg-slate-50",children:[s.jsx("td",{className:`\r
                          px-6\r
                          py-4\r
                          font-semibold\r
                          text-slate-900\r
                        `,children:S.product_name||"-"}),s.jsx("td",{className:`\r
                          px-6\r
                          py-4\r
                          text-slate-600\r
                        `,children:S.batch_number}),s.jsx("td",{className:`\r
                          px-6\r
                          py-4\r
                          text-slate-600\r
                        `,children:S.expiry_date||"-"}),s.jsxs("td",{className:`\r
                          px-6\r
                          py-4\r
                          text-right\r
                          font-medium\r
                          text-slate-900\r
                        `,children:["₹",S.mrp]}),s.jsx("td",{className:`\r
                          px-6\r
                          py-4\r
                          text-right\r
                          font-semibold\r
                          text-slate-900\r
                        `,children:S.quantity}),s.jsx("td",{className:`\r
                          px-6\r
                          py-4\r
                          text-center\r
                        `,children:S.quantity===0?s.jsx("span",{className:`\r
                              inline-flex\r
                              rounded-full\r
                              bg-red-50\r
                              px-3\r
                              py-1\r
                              text-xs\r
                              font-semibold\r
                              text-red-700\r
                            `,children:"Out of Stock"}):S.is_low_stock?s.jsxs("span",{className:`\r
                              inline-flex\r
                              items-center\r
                              gap-1\r
                              rounded-full\r
                              bg-amber-50\r
                              px-3\r
                              py-1\r
                              text-xs\r
                              font-semibold\r
                              text-amber-700\r
                            `,children:[s.jsx(yn,{className:"h-3 w-3"}),"Low Stock"]}):s.jsx("span",{className:`\r
                              rounded-full\r
                              bg-emerald-50\r
                              px-3\r
                              py-1\r
                              text-xs\r
                              font-semibold\r
                              text-emerald-700\r
                            `,children:"In Stock"})})]},S.id))})]})})]}),s.jsxs("div",{className:`\r
          mt-8\r
          overflow-hidden\r
          rounded-2xl\r
          border\r
          border-slate-200\r
          bg-white\r
          shadow-sm\r
        `,children:[s.jsxs("div",{className:`\r
            border-b\r
            border-slate-200\r
            px-6\r
            py-4\r
          `,children:[s.jsx("h2",{className:`\r
              font-bold\r
              text-slate-900\r
            `,children:"Stock History"}),s.jsx("p",{className:`\r
              mt-1\r
              text-xs\r
              text-slate-500\r
            `,children:"Recent inventory movements"})]}),y?s.jsx("div",{className:`\r
              p-8\r
              text-center\r
              text-sm\r
              text-slate-500\r
            `,children:"Loading stock history..."}):p.length===0?s.jsx("div",{className:`\r
              p-8\r
              text-center\r
              text-sm\r
              text-slate-500\r
            `,children:"No stock transactions found."}):s.jsx("div",{className:"overflow-x-auto",children:s.jsxs("table",{className:`\r
                min-w-full\r
                text-sm\r
              `,children:[s.jsx("thead",{className:`\r
                  border-b\r
                  border-slate-200\r
                  bg-slate-50\r
                `,children:s.jsxs("tr",{children:[s.jsx("th",{className:"px-6 py-3 text-left font-semibold text-slate-600",children:"Product"}),s.jsx("th",{className:"px-6 py-3 text-left font-semibold text-slate-600",children:"Batch"}),s.jsx("th",{className:"px-6 py-3 text-left font-semibold text-slate-600",children:"Type"}),s.jsx("th",{className:"px-6 py-3 text-right font-semibold text-slate-600",children:"Quantity"}),s.jsx("th",{className:"px-6 py-3 text-left font-semibold text-slate-600",children:"Reference"}),s.jsx("th",{className:"px-6 py-3 text-left font-semibold text-slate-600",children:"Date"})]})}),s.jsx("tbody",{className:`\r
                  divide-y\r
                  divide-slate-100\r
                `,children:p.map(S=>s.jsxs("tr",{className:"hover:bg-slate-50",children:[s.jsx("td",{className:`\r
                          px-6\r
                          py-4\r
                          font-semibold\r
                          text-slate-900\r
                        `,children:S.product_name||"-"}),s.jsx("td",{className:`\r
                          px-6\r
                          py-4\r
                          text-slate-600\r
                        `,children:S.batch_number||"-"}),s.jsx("td",{className:"px-6 py-4",children:s.jsx(O1,{type:S.transaction_type})}),s.jsx("td",{className:`\r
                          px-6\r
                          py-4\r
                          text-right\r
                          font-semibold\r
                        `,children:s.jsxs("span",{className:S.quantity>=0?"text-emerald-600":"text-red-600",children:[S.quantity>=0?"+":"",S.quantity]})}),s.jsx("td",{className:`\r
                          px-6\r
                          py-4\r
                          text-slate-500\r
                        `,children:S.reference||"-"}),s.jsx("td",{className:`\r
                          px-6\r
                          py-4\r
                          text-slate-500\r
                        `,children:S.created_at?new Date(S.created_at).toLocaleString():"-"})]},S.id))})]})})]})]}),C&&s.jsx("div",{className:`\r
          fixed\r
          inset-0\r
          z-50\r
          flex\r
          items-center\r
          justify-center\r
          bg-black/50\r
          p-4\r
        `,children:s.jsxs("div",{className:`\r
            max-h-[95vh]\r
            w-full\r
            max-w-2xl\r
            overflow-y-auto\r
            rounded-2xl\r
            bg-white\r
            shadow-2xl\r
          `,children:[s.jsxs("div",{className:`\r
              flex\r
              items-center\r
              justify-between\r
              border-b\r
              border-slate-200\r
              px-6\r
              py-5\r
            `,children:[s.jsxs("div",{children:[s.jsx("h2",{className:`\r
                  text-lg\r
                  font-bold\r
                  text-slate-900\r
                `,children:"Add New Batch"}),s.jsx("p",{className:`\r
                  mt-1\r
                  text-sm\r
                  text-slate-500\r
                `,children:"Add a medicine batch to inventory."})]}),s.jsx("button",{type:"button",onClick:()=>{T||(O(!1),Te(),u(null))},className:`\r
                  rounded-lg\r
                  p-2\r
                  text-slate-400\r
                  hover:bg-slate-100\r
                  hover:text-slate-700\r
                `,children:s.jsx(vm,{className:"h-5 w-5"})})]}),s.jsxs("form",{onSubmit:L,className:"space-y-5 p-6",children:[s.jsxs("div",{children:[s.jsx("label",{className:`\r
                  mb-1.5\r
                  block\r
                  text-sm\r
                  font-semibold\r
                  text-slate-700\r
                `,children:"Product"}),s.jsxs("select",{name:"product",value:P.product,onChange:ae,required:!0,disabled:i,className:`\r
                    w-full\r
                    rounded-xl\r
                    border\r
                    border-slate-200\r
                    bg-white\r
                    px-4\r
                    py-3\r
                    text-sm\r
                    outline-none\r
                    focus:border-emerald-500\r
                    focus:ring-2\r
                    focus:ring-emerald-100\r
                  `,children:[s.jsx("option",{value:"",children:i?"Loading products...":"Select medicine"}),t.map(S=>s.jsxs("option",{value:S.id,children:[S.name,S.brand?` - ${S.brand}`:""]},S.id))]})]}),s.jsxs("div",{children:[s.jsx("label",{className:`\r
                  mb-1.5\r
                  block\r
                  text-sm\r
                  font-semibold\r
                  text-slate-700\r
                `,children:"Batch Number"}),s.jsx("input",{type:"text",name:"batch_number",value:P.batch_number,onChange:ae,required:!0,placeholder:"Example: BATCH001",className:`\r
                    w-full\r
                    rounded-xl\r
                    border\r
                    border-slate-200\r
                    px-4\r
                    py-3\r
                    text-sm\r
                    outline-none\r
                    focus:border-emerald-500\r
                    focus:ring-2\r
                    focus:ring-emerald-100\r
                  `})]}),s.jsxs("div",{className:`\r
                grid\r
                gap-4\r
                sm:grid-cols-2\r
              `,children:[s.jsxs("div",{children:[s.jsx("label",{className:`\r
                    mb-1.5\r
                    block\r
                    text-sm\r
                    font-semibold\r
                    text-slate-700\r
                  `,children:"Manufacturing Date"}),s.jsx("input",{type:"date",name:"manufacturing_date",value:P.manufacturing_date,onChange:ae,className:`\r
                      w-full\r
                      rounded-xl\r
                      border\r
                      border-slate-200\r
                      px-4\r
                      py-3\r
                      text-sm\r
                      outline-none\r
                      focus:border-emerald-500\r
                    `})]}),s.jsxs("div",{children:[s.jsx("label",{className:`\r
                    mb-1.5\r
                    block\r
                    text-sm\r
                    font-semibold\r
                    text-slate-700\r
                  `,children:"Expiry Date"}),s.jsx("input",{type:"date",name:"expiry_date",value:P.expiry_date,onChange:ae,className:`\r
                      w-full\r
                      rounded-xl\r
                      border\r
                      border-slate-200\r
                      px-4\r
                      py-3\r
                      text-sm\r
                      outline-none\r
                      focus:border-emerald-500\r
                    `})]})]}),s.jsxs("div",{className:`\r
                grid\r
                gap-4\r
                sm:grid-cols-3\r
              `,children:[s.jsxs("div",{children:[s.jsx("label",{className:`\r
                    mb-1.5\r
                    block\r
                    text-sm\r
                    font-semibold\r
                    text-slate-700\r
                  `,children:"Purchase Price"}),s.jsx("input",{type:"number",step:"0.01",min:"0",name:"purchase_price",value:P.purchase_price,onChange:ae,required:!0,className:`\r
                      w-full\r
                      rounded-xl\r
                      border\r
                      border-slate-200\r
                      px-4\r
                      py-3\r
                      text-sm\r
                      outline-none\r
                      focus:border-emerald-500\r
                    `})]}),s.jsxs("div",{children:[s.jsx("label",{className:`\r
                    mb-1.5\r
                    block\r
                    text-sm\r
                    font-semibold\r
                    text-slate-700\r
                  `,children:"MRP"}),s.jsx("input",{type:"number",step:"0.01",min:"0",name:"mrp",value:P.mrp,onChange:ae,required:!0,className:`\r
                      w-full\r
                      rounded-xl\r
                      border\r
                      border-slate-200\r
                      px-4\r
                      py-3\r
                      text-sm\r
                      outline-none\r
                      focus:border-emerald-500\r
                    `})]}),s.jsxs("div",{children:[s.jsx("label",{className:`\r
                    mb-1.5\r
                    block\r
                    text-sm\r
                    font-semibold\r
                    text-slate-700\r
                  `,children:"Selling Price"}),s.jsx("input",{type:"number",step:"0.01",min:"0",name:"selling_price",value:P.selling_price,onChange:ae,required:!0,className:`\r
                      w-full\r
                      rounded-xl\r
                      border\r
                      border-slate-200\r
                      px-4\r
                      py-3\r
                      text-sm\r
                      outline-none\r
                      focus:border-emerald-500\r
                    `})]})]}),s.jsxs("div",{className:`\r
                grid\r
                gap-4\r
                sm:grid-cols-2\r
              `,children:[s.jsxs("div",{children:[s.jsx("label",{className:`\r
                    mb-1.5\r
                    block\r
                    text-sm\r
                    font-semibold\r
                    text-slate-700\r
                  `,children:"Quantity"}),s.jsx("input",{type:"number",min:"0",name:"quantity",value:P.quantity,onChange:ae,required:!0,className:`\r
                      w-full\r
                      rounded-xl\r
                      border\r
                      border-slate-200\r
                      px-4\r
                      py-3\r
                      text-sm\r
                      outline-none\r
                      focus:border-emerald-500\r
                    `})]}),s.jsxs("div",{children:[s.jsx("label",{className:`\r
                    mb-1.5\r
                    block\r
                    text-sm\r
                    font-semibold\r
                    text-slate-700\r
                  `,children:"Low Stock Threshold"}),s.jsx("input",{type:"number",min:"0",name:"low_stock_threshold",value:P.low_stock_threshold,onChange:ae,className:`\r
                      w-full\r
                      rounded-xl\r
                      border\r
                      border-slate-200\r
                      px-4\r
                      py-3\r
                      text-sm\r
                      outline-none\r
                      focus:border-emerald-500\r
                    `})]})]}),s.jsxs("label",{className:`\r
                flex\r
                items-center\r
                gap-3\r
                rounded-xl\r
                border\r
                border-slate-200\r
                p-4\r
              `,children:[s.jsx("input",{type:"checkbox",name:"is_active",checked:P.is_active,onChange:ae,className:`\r
                    h-4\r
                    w-4\r
                    rounded\r
                  `}),s.jsx("span",{className:`\r
                  text-sm\r
                  font-medium\r
                  text-slate-700\r
                `,children:"Active batch"})]}),s.jsxs("div",{className:`\r
                flex\r
                justify-end\r
                gap-3\r
                border-t\r
                border-slate-200\r
                pt-5\r
              `,children:[s.jsx("button",{type:"button",disabled:T,onClick:()=>{O(!1),Te(),u(null)},className:`\r
                    rounded-xl\r
                    border\r
                    border-slate-200\r
                    bg-white\r
                    px-5\r
                    py-2.5\r
                    text-sm\r
                    font-semibold\r
                    text-slate-700\r
                    hover:bg-slate-50\r
                    disabled:opacity-50\r
                  `,children:"Cancel"}),s.jsxs("button",{type:"submit",disabled:T||i,className:`\r
                    inline-flex\r
                    items-center\r
                    gap-2\r
                    rounded-xl\r
                    bg-emerald-600\r
                    px-5\r
                    py-2.5\r
                    text-sm\r
                    font-semibold\r
                    text-white\r
                    hover:bg-emerald-700\r
                    disabled:cursor-not-allowed\r
                    disabled:opacity-50\r
                  `,children:[T&&s.jsx(Nt,{className:`\r
                      h-4\r
                      w-4\r
                      animate-spin\r
                    `}),T?"Adding...":"Add Batch"]})]})]})]})})]})}function O1({type:e}){const n={purchase:"Purchase",sale:"Sale",sale_return:"Sale Return",purchase_return:"Purchase Return",adjustment:"Adjustment",expired:"Expired",damaged:"Damaged"},t={purchase:"bg-emerald-50 text-emerald-700",sale:"bg-blue-50 text-blue-700",sale_return:"bg-violet-50 text-violet-700",purchase_return:"bg-orange-50 text-orange-700",adjustment:"bg-amber-50 text-amber-700",expired:"bg-red-50 text-red-700",damaged:"bg-red-50 text-red-700"};return s.jsx("span",{className:`
        inline-flex
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        ${t[e]||"bg-slate-50 text-slate-700"}
      `,children:n[e]||e})}function Ae({children:e,adminOnly:n=!1}){const{isAdmin:t,isAuthenticated:r,loading:l}=ys();return l?s.jsx("div",{className:"p-6 text-gray-600",children:"Loading..."}):r?n&&!t?s.jsx(Ir,{to:"/",replace:!0}):e:s.jsx(Ir,{to:"/login",replace:!0})}function L1(){var p,x;const{isAuthenticated:e,isAdmin:n,user:t,logout:r}=ys(),[l,a]=j.useState(!1),[i,o]=j.useState(!1),c=or(),u=y=>c.pathname===y,f=((x=(p=t==null?void 0:t.username)==null?void 0:p.charAt(0))==null?void 0:x.toUpperCase())||"U",d=()=>{a(!1)};return s.jsx("header",{className:`
      sticky
      top-0
      z-50
      border-b
      border-slate-200
      bg-white/95
      backdrop-blur-md
    `,children:s.jsxs("div",{className:`
        mx-auto
        max-w-7xl
        px-4
        sm:px-6
        lg:px-8
      `,children:[s.jsxs("div",{className:`
          flex
          h-16
          items-center
          justify-between
        `,children:[s.jsxs(H,{to:"/",onClick:d,className:"flex items-center gap-3",children:[s.jsx("div",{className:`
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-gradient-to-br
              from-emerald-500
              to-teal-600
              text-white
              shadow-md
              shadow-emerald-600/20
            `,children:s.jsx("span",{className:"text-lg font-bold",children:"G"})}),s.jsxs("div",{className:"hidden sm:block",children:[s.jsx("div",{className:`
                text-base
                font-bold
                tracking-tight
                text-slate-900
              `,children:"Ganga Medicals"}),s.jsx("div",{className:`
                text-[10px]
                font-medium
                uppercase
                tracking-wider
                text-emerald-600
              `,children:"Pharmacy"})]})]}),s.jsxs("nav",{className:`
            hidden
            items-center
            gap-1
            md:flex
          `,children:[s.jsx(kr,{to:"/",icon:s.jsx(yu,{className:"h-4 w-4"}),active:u("/"),children:"Home"}),s.jsx(kr,{to:"/products",icon:s.jsx(en,{className:"h-4 w-4"}),active:u("/products"),children:"Products"}),s.jsx(kr,{to:"/cart",icon:s.jsx(Xs,{className:"h-4 w-4"}),active:u("/cart"),children:"Cart"}),e&&s.jsx(kr,{to:"/profile",icon:s.jsx(vn,{className:"h-4 w-4"}),active:u("/profile"),children:"Profile"}),n&&s.jsx(kr,{to:"/admin",icon:s.jsx(Ue,{className:"h-4 w-4"}),active:u("/admin"),children:"Admin"})]}),s.jsxs("div",{className:`
            flex
            items-center
            gap-2
          `,children:[s.jsx(H,{to:"/cart",className:`
                relative
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                text-slate-500
                transition
                hover:bg-emerald-50
                hover:text-emerald-600
              `,"aria-label":"Shopping cart",children:s.jsx(Xs,{className:"h-5 w-5"})}),e?s.jsxs("div",{className:"relative",children:[s.jsxs("button",{type:"button",onClick:()=>o(!i),className:`
                    flex
                    items-center
                    gap-2
                    rounded-xl
                    p-1.5
                    transition
                    hover:bg-slate-100
                  `,children:[s.jsx("div",{className:`
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-lg
                    bg-gradient-to-br
                    from-emerald-500
                    to-teal-600
                    text-sm
                    font-bold
                    text-white
                  `,children:f}),s.jsxs("div",{className:`
                    hidden
                    text-left
                    lg:block
                  `,children:[s.jsx("p",{className:`
                      max-w-[120px]
                      truncate
                      text-xs
                      font-semibold
                      text-slate-800
                    `,children:(t==null?void 0:t.username)||"Account"}),(t==null?void 0:t.role)&&s.jsx("p",{className:`
                        text-[10px]
                        font-medium
                        uppercase
                        tracking-wide
                        text-emerald-600
                      `,children:t.role})]}),s.jsx(X0,{className:`
                      hidden
                      h-4
                      w-4
                      text-slate-400
                      lg:block
                    `})]}),i&&s.jsxs(s.Fragment,{children:[s.jsx("button",{type:"button","aria-label":"Close menu",className:`
                        fixed
                        inset-0
                        z-40
                        cursor-default
                      `,onClick:()=>o(!1)}),s.jsxs("div",{className:`
                      absolute
                      right-0
                      top-12
                      z-50
                      w-64
                      overflow-hidden
                      rounded-2xl
                      border
                      border-slate-200
                      bg-white
                      shadow-xl
                    `,children:[s.jsx("div",{className:`
                        border-b
                        border-slate-100
                        bg-slate-50
                        p-4
                      `,children:s.jsxs("div",{className:`
                          flex
                          items-center
                          gap-3
                        `,children:[s.jsx("div",{className:`
                            flex
                            h-10
                            w-10
                            items-center
                            justify-center
                            rounded-xl
                            bg-emerald-600
                            text-sm
                            font-bold
                            text-white
                          `,children:f}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("p",{className:`
                              truncate
                              text-sm
                              font-semibold
                              text-slate-900
                            `,children:(t==null?void 0:t.username)||"Account"}),s.jsx("p",{className:`
                              truncate
                              text-xs
                              text-slate-500
                            `,children:(t==null?void 0:t.email)||""})]})]})}),s.jsxs("div",{className:"p-2",children:[s.jsx($u,{to:"/profile",icon:s.jsx(vn,{className:"h-4 w-4"}),onClick:()=>o(!1),children:"My Profile"}),n&&s.jsx($u,{to:"/admin",icon:s.jsx(Ue,{className:"h-4 w-4"}),onClick:()=>o(!1),children:"Admin Dashboard"})]}),s.jsx("div",{className:`
                        border-t
                        border-slate-100
                        p-2
                      `,children:s.jsxs("button",{type:"button",onClick:()=>{o(!1),r()},className:`
                            flex
                            w-full
                            items-center
                            gap-3
                            rounded-xl
                            px-3
                            py-2.5
                            text-sm
                            font-medium
                            text-red-600
                            transition
                            hover:bg-red-50
                          `,children:[s.jsx(vu,{className:"h-4 w-4"}),"Logout"]})})]})]})]}):s.jsxs("div",{className:`
                hidden
                items-center
                gap-2
                sm:flex
              `,children:[s.jsx(H,{to:"/login",className:`
                    rounded-xl
                    px-4
                    py-2.5
                    text-sm
                    font-semibold
                    text-slate-600
                    transition
                    hover:bg-slate-100
                    hover:text-slate-900
                  `,children:"Login"}),s.jsx(H,{to:"/register",className:`
                    rounded-xl
                    bg-emerald-600
                    px-4
                    py-2.5
                    text-sm
                    font-semibold
                    text-white
                    shadow-md
                    shadow-emerald-600/20
                    transition
                    hover:bg-emerald-700
                  `,children:"Register"})]}),s.jsx("button",{type:"button",onClick:()=>a(!l),className:`
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                text-slate-600
                transition
                hover:bg-slate-100
                md:hidden
              `,"aria-label":l?"Close navigation":"Open navigation",children:l?s.jsx(vm,{className:"h-5 w-5"}):s.jsx(wg,{className:"h-5 w-5"})})]})]}),l&&s.jsxs("div",{className:`
            border-t
            border-slate-100
            py-3
            md:hidden
          `,children:[s.jsxs("div",{className:"space-y-1",children:[s.jsx(Sr,{to:"/",icon:s.jsx(yu,{className:"h-5 w-5"}),active:u("/"),onClick:d,children:"Home"}),s.jsx(Sr,{to:"/products",icon:s.jsx(en,{className:"h-5 w-5"}),active:u("/products"),onClick:d,children:"Products"}),s.jsx(Sr,{to:"/cart",icon:s.jsx(Xs,{className:"h-5 w-5"}),active:u("/cart"),onClick:d,children:"Cart"}),e&&s.jsx(Sr,{to:"/profile",icon:s.jsx(vn,{className:"h-5 w-5"}),active:u("/profile"),onClick:d,children:"Profile"}),n&&s.jsx(Sr,{to:"/admin",icon:s.jsx(Ue,{className:"h-5 w-5"}),active:u("/admin"),onClick:d,children:"Admin Dashboard"})]}),e?s.jsxs("button",{type:"button",onClick:()=>{d(),r()},className:`
                  mt-3
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-red-100
                  bg-red-50
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  text-red-600
                `,children:[s.jsx(vu,{className:"h-5 w-5"}),"Logout"]}):s.jsxs("div",{className:`
                mt-3
                grid
                grid-cols-2
                gap-2
                border-t
                border-slate-100
                pt-3
              `,children:[s.jsx(H,{to:"/login",onClick:d,className:`
                    flex
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-slate-200
                    px-4
                    py-3
                    text-sm
                    font-semibold
                    text-slate-700
                  `,children:"Login"}),s.jsx(H,{to:"/register",onClick:d,className:`
                    flex
                    items-center
                    justify-center
                    rounded-xl
                    bg-emerald-600
                    px-4
                    py-3
                    text-sm
                    font-semibold
                    text-white
                  `,children:"Register"})]})]})]})})}function kr({to:e,icon:n,active:t,children:r}){return s.jsxs(H,{to:e,className:`
        flex
        items-center
        gap-2
        rounded-xl
        px-3.5
        py-2.5
        text-sm
        font-medium
        transition

        ${t?"bg-emerald-50 text-emerald-700":"text-slate-600 hover:bg-slate-100 hover:text-slate-900"}
      `,children:[n,r]})}function Sr({to:e,icon:n,active:t,onClick:r,children:l}){return s.jsxs(H,{to:e,onClick:r,className:`
        flex
        items-center
        gap-3
        rounded-xl
        px-4
        py-3
        text-sm
        font-semibold
        transition

        ${t?"bg-emerald-50 text-emerald-700":"text-slate-600 hover:bg-slate-50 hover:text-slate-900"}
      `,children:[n,l]})}function $u({to:e,icon:n,onClick:t,children:r}){return s.jsxs(H,{to:e,onClick:t,className:`
        flex
        items-center
        gap-3
        rounded-xl
        px-3
        py-2.5
        text-sm
        font-medium
        text-slate-600
        transition
        hover:bg-slate-50
        hover:text-slate-900
      `,children:[n,r]})}function T1(){return s.jsx("div",{className:`
      flex
      h-full
      w-full
      items-center
      justify-center
      bg-gradient-to-br
      from-emerald-50
      to-slate-100
      text-emerald-300
    `,children:s.jsx(en,{className:"h-12 w-12",strokeWidth:1.5})})}function A1({product:e}){const n=e.image||e.image_url||null,t=Number(e.stock||0),r=t<=0,l=t>0&&t<=5;return s.jsxs(H,{to:`/products/${e.id}`,className:`
        group
        block
        h-full
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-emerald-200
        hover:shadow-xl
        hover:shadow-slate-200/70
        focus:outline-none
        focus:ring-4
        focus:ring-emerald-500/10
      `,children:[s.jsxs("div",{className:`
        relative
        aspect-[4/3]
        overflow-hidden
        bg-slate-50
      `,children:[n?s.jsx("img",{src:n,alt:e.name,loading:"lazy",className:`
              h-full
              w-full
              object-cover
              transition-transform
              duration-500
              group-hover:scale-105
            `}):s.jsx(T1,{}),s.jsx("div",{className:`
          pointer-events-none
          absolute
          inset-0
          bg-gradient-to-t
          from-slate-900/10
          via-transparent
          to-transparent
          opacity-0
          transition
          duration-300
          group-hover:opacity-100
        `}),s.jsx("div",{className:`
          absolute
          left-3
          top-3
        `,children:s.jsx("span",{className:`
            inline-flex
            items-center
            rounded-full
            border
            border-white/60
            bg-white/90
            px-2.5
            py-1
            text-[11px]
            font-semibold
            text-slate-700
            shadow-sm
            backdrop-blur
          `,children:e.category||"Medicine"})}),e.requires_prescription&&s.jsx("div",{className:`
            absolute
            right-3
            top-3
          `,children:s.jsxs("span",{className:`
              inline-flex
              items-center
              gap-1
              rounded-full
              bg-amber-50
              px-2.5
              py-1
              text-[11px]
              font-semibold
              text-amber-700
              shadow-sm
            `,children:[s.jsx(Ue,{className:"h-3 w-3"}),"Prescription"]})})]}),s.jsxs("div",{className:"p-4 sm:p-5",children:[e.brand&&s.jsx("p",{className:`
            mb-1
            text-[11px]
            font-semibold
            uppercase
            tracking-wider
            text-emerald-600
          `,children:e.brand}),s.jsxs("div",{className:`
          flex
          items-start
          justify-between
          gap-3
        `,children:[s.jsx("h3",{className:`
            line-clamp-2
            min-h-[3rem]
            text-base
            font-bold
            leading-6
            text-slate-900
            transition-colors
            group-hover:text-emerald-700
          `,children:e.name}),s.jsx("div",{className:`
            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center
            rounded-full
            border
            border-slate-200
            text-slate-400
            transition-all
            duration-300
            group-hover:border-emerald-200
            group-hover:bg-emerald-50
            group-hover:text-emerald-600
          `,children:s.jsx($0,{className:"h-4 w-4"})})]}),e.description?s.jsx("p",{className:`
            mt-2
            line-clamp-2
            min-h-[2.5rem]
            text-sm
            leading-5
            text-slate-500
          `,children:e.description}):s.jsx("p",{className:`
            mt-2
            min-h-[2.5rem]
            text-sm
            text-slate-400
          `,children:"Quality healthcare product from Ganga Medicals."}),s.jsx("div",{className:`
          my-4
          border-t
          border-slate-100
        `}),s.jsxs("div",{className:`
          flex
          items-end
          justify-between
          gap-3
        `,children:[s.jsxs("div",{children:[s.jsx("p",{className:`
              mb-1
              text-xs
              font-medium
              text-slate-400
            `,children:"Price"}),s.jsxs("p",{className:`
              text-xl
              font-bold
              tracking-tight
              text-emerald-600
            `,children:["₹",Number(e.price||0).toFixed(2)]})]}),s.jsxs("div",{className:"text-right",children:[s.jsx("p",{className:`
              mb-1
              text-xs
              font-medium
              text-slate-400
            `,children:"Availability"}),r?s.jsx("span",{className:`
                inline-flex
                items-center
                gap-1.5
                rounded-full
                bg-red-50
                px-2.5
                py-1
                text-xs
                font-semibold
                text-red-600
              `,children:"Out of stock"}):l?s.jsxs("span",{className:`
                inline-flex
                items-center
                gap-1.5
                rounded-full
                bg-amber-50
                px-2.5
                py-1
                text-xs
                font-semibold
                text-amber-700
              `,children:["Only ",t," left"]}):s.jsx("span",{className:`
                inline-flex
                items-center
                gap-1.5
                rounded-full
                bg-emerald-50
                px-2.5
                py-1
                text-xs
                font-semibold
                text-emerald-700
              `,children:"In stock"})]})]}),s.jsxs("div",{className:`
          mt-4
          flex
          items-center
          justify-center
          gap-2
          rounded-xl
          bg-slate-50
          px-4
          py-2.5
          text-sm
          font-semibold
          text-slate-600
          transition-all
          duration-300
          group-hover:bg-emerald-600
          group-hover:text-white
        `,children:[s.jsx(Xs,{className:`
            h-4
            w-4
          `}),"View Product"]})]})]})}function M1(){const[e,n]=j.useState([]),[t,r]=j.useState(!0),[l,a]=j.useState(""),[i,o]=j.useState("any");async function c(d){var p;r(!0);try{const x=await Zl(d);n(Array.isArray(x.data)?x.data:((p=x.data)==null?void 0:p.results)||[])}catch(x){console.error(x)}finally{r(!1)}}j.useEffect(()=>{c()},[]);const u=d=>{d==null||d.preventDefault();const p={};l&&(p.search=l),i==="true"&&(p.requires_prescription=!0),i==="false"&&(p.requires_prescription=!1),c(p)},f=()=>{a(""),o("any"),c()};return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`
        border-b
        border-slate-200
        bg-white
      `,children:s.jsx("div",{className:`
          mx-auto
          max-w-7xl
          px-4
          py-8
          sm:px-6
          lg:px-8
        `,children:s.jsxs("div",{className:`
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-end
            sm:justify-between
          `,children:[s.jsxs("div",{children:[s.jsxs("div",{className:`
                mb-2
                flex
                items-center
                gap-2
                text-sm
                font-semibold
                text-emerald-600
              `,children:[s.jsx(_g,{className:"h-4 w-4"}),"Ganga Medicals"]}),s.jsx("h1",{className:`
                text-3xl
                font-bold
                tracking-tight
                text-slate-900
                sm:text-4xl
              `,children:"Medicines & Products"}),s.jsx("p",{className:`
                mt-2
                max-w-2xl
                text-sm
                leading-relaxed
                text-slate-500
              `,children:"Browse our range of medicines and healthcare products."})]}),s.jsx("div",{className:`
              inline-flex
              w-fit
              items-center
              rounded-full
              border
              border-slate-200
              bg-slate-50
              px-4
              py-2
              text-sm
              font-medium
              text-slate-600
            `,children:t?"Loading products...":`${e.length} product${e.length!==1?"s":""}`})]})})}),s.jsxs("main",{className:`
        mx-auto
        max-w-7xl
        px-4
        py-6
        sm:px-6
        sm:py-8
        lg:px-8
      `,children:[s.jsxs("div",{className:`
          mb-8
          rounded-2xl
          border
          border-slate-200
          bg-white
          p-4
          shadow-sm
          sm:p-5
        `,children:[s.jsxs("div",{className:`
            mb-4
            flex
            items-center
            gap-2
          `,children:[s.jsx("div",{className:`
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-xl
              bg-emerald-50
              text-emerald-600
            `,children:s.jsx(Fg,{className:"h-4 w-4"})}),s.jsxs("div",{children:[s.jsx("h2",{className:`
                text-sm
                font-semibold
                text-slate-900
              `,children:"Find Products"}),s.jsx("p",{className:`
                text-xs
                text-slate-500
              `,children:"Search and filter the product catalogue"})]})]}),s.jsxs("form",{onSubmit:u,className:`
              grid
              grid-cols-1
              gap-3
              lg:grid-cols-[1fr_240px_auto]
            `,children:[s.jsxs("div",{className:"relative",children:[s.jsx(En,{className:`
                absolute
                left-4
                top-1/2
                h-5
                w-5
                -translate-y-1/2
                text-slate-400
              `}),s.jsx("input",{value:l,onChange:d=>a(d.target.value),placeholder:"Search medicines, brands...","aria-label":"Search products",className:`
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  py-3
                  pl-12
                  pr-4
                  text-sm
                  text-slate-900
                  outline-none
                  transition
                  placeholder:text-slate-400
                  hover:border-slate-300
                  focus:border-emerald-500
                  focus:bg-white
                  focus:ring-4
                  focus:ring-emerald-500/10
                `})]}),s.jsxs("select",{value:i,onChange:d=>o(d.target.value),"aria-label":"Prescription filter",className:`
                w-full
                rounded-xl
                border
                border-slate-200
                bg-slate-50
                px-4
                py-3
                text-sm
                font-medium
                text-slate-700
                outline-none
                transition
                hover:border-slate-300
                focus:border-emerald-500
                focus:bg-white
                focus:ring-4
                focus:ring-emerald-500/10
              `,children:[s.jsx("option",{value:"any",children:"All Products"}),s.jsx("option",{value:"false",children:"No Prescription"}),s.jsx("option",{value:"true",children:"Requires Prescription"})]}),s.jsxs("div",{className:`
              flex
              gap-2
            `,children:[s.jsxs("button",{type:"submit",disabled:t,className:`
                  flex
                  flex-1
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-emerald-600
                  px-5
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-sm
                  shadow-emerald-600/20
                  transition
                  hover:bg-emerald-700
                  focus:outline-none
                  focus:ring-4
                  focus:ring-emerald-500/20
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                `,children:[s.jsx(En,{className:"h-4 w-4"}),"Search"]}),s.jsx("button",{type:"button",onClick:f,disabled:t,"aria-label":"Clear filters",title:"Clear filters",className:`
                  flex
                  h-11
                  w-11
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  text-slate-500
                  transition
                  hover:border-slate-300
                  hover:bg-slate-50
                  hover:text-slate-700
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                `,children:s.jsx(Nt,{className:"h-4 w-4"})})]})]})]}),t?s.jsx("div",{className:`
            grid
            grid-cols-1
            gap-5
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          `,children:Array.from({length:8}).map((d,p)=>s.jsxs("div",{className:`
                    overflow-hidden
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    shadow-sm
                  `,children:[s.jsx("div",{className:`
                    h-52
                    animate-pulse
                    bg-slate-100`}),s.jsxs("div",{className:"space-y-3 p-5",children:[s.jsx("div",{className:`
                      h-4
                      w-3/4
                      animate-pulse
                      rounded
                      bg-slate-100`}),s.jsx("div",{className:`
                      h-3
                      w-1/2
                      animate-pulse
                      rounded
                      bg-slate-100`}),s.jsx("div",{className:`
                      h-9
                      w-full
                      animate-pulse
                      rounded-xl
                      bg-slate-100`})]})]},p))}):e.length===0?s.jsxs("div",{className:`
            rounded-2xl
            border
            border-dashed
            border-slate-300
            bg-white
            px-6
            py-16
            text-center
          `,children:[s.jsx("div",{className:`
              mx-auto
              mb-5
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              bg-slate-100
              text-slate-400
            `,children:s.jsx(En,{className:"h-7 w-7"})}),s.jsx("h3",{className:`
              text-lg
              font-semibold
              text-slate-900
            `,children:"No products found"}),s.jsx("p",{className:`
              mx-auto
              mt-2
              max-w-md
              text-sm
              leading-relaxed
              text-slate-500
            `,children:"We couldn't find any products matching your current search or filter. Try changing your search criteria."}),s.jsxs("button",{type:"button",onClick:f,className:`
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-emerald-600
                px-5
                py-2.5
                text-sm
                font-semibold
                text-white
                transition
                hover:bg-emerald-700
              `,children:[s.jsx(Nt,{className:"h-4 w-4"}),"Clear Filters"]})]}):s.jsx("div",{className:`
            grid
            grid-cols-1
            gap-5
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          `,children:e.map(d=>s.jsx("div",{className:`
                  transition
                  duration-300
                  hover:-translate-y-1
                `,children:s.jsx(A1,{product:d})},d.id))})]})]})}const Ym=j.createContext();function z1({children:e}){const[n,t]=j.useState([]);function r(c,u=1){t(f=>f.find(p=>p.product.id===c.id)?f.map(p=>p.product.id===c.id?{...p,qty:p.qty+u}:p):[...f,{product:c,qty:u}])}function l(c,u){t(f=>f.map(d=>d.product.id===c?{...d,qty:u}:d).filter(d=>d.qty>0))}function a(c){t(u=>u.filter(f=>f.product.id!==c))}function i(){t([])}const o=n.reduce((c,u)=>c+u.product.price*u.qty,0);return s.jsx(Ym.Provider,{value:{items:n,addToCart:r,updateQty:l,removeItem:a,clearCart:i,total:o},children:e})}function Go(){return j.useContext(Ym)}function F1(){const{id:e}=Kl(),[n,t]=j.useState(null),[r,l]=j.useState(!0),[a,i]=j.useState(1),{addToCart:o}=Go(),c=Xe();if(j.useEffect(()=>{let d=!0;async function p(){try{const x=await Qm(e);d&&t(x.data)}catch(x){console.error(x)}finally{d&&l(!1)}}return p(),()=>{d=!1}},[e]),r)return s.jsx("div",{children:"Loading..."});if(!n)return s.jsx("div",{children:"Product not found"});n.image||n.image_url;const u=Number(n.stock)<=0,f=()=>{const d=Math.max(1,Number(a)||1);o(n,d),c("/cart")};return s.jsx("div",{className:"max-w-3xl mx-auto bg-white p-6 rounded shadow",children:s.jsxs("div",{className:"flex gap-6",children:[s.jsx("div",{className:"w-48 h-48 bg-gray-100 flex items-center justify-center overflow-hidden rounded",children:n.image?s.jsx("img",{src:n.image,alt:n.name,className:"w-full h-full object-cover"}):s.jsx("span",{className:"text-gray-400"})}),s.jsxs("div",{className:"flex-1",children:[s.jsx("h1",{className:"text-2xl font-semibold",children:n.name}),s.jsx("p",{className:"text-gray-600 my-2",children:n.description}),s.jsxs("div",{className:"text-green-600 text-xl font-bold",children:["Rs. ",n.price]}),s.jsxs("div",{className:"mt-2 text-sm text-gray-500",children:["Stock: ",n.stock]}),n.requires_prescription?s.jsx("div",{className:"mt-1 text-sm text-orange-600",children:"Prescription required"}):null,s.jsxs("div",{className:"mt-4 flex items-center gap-2",children:[s.jsx("input",{type:"number",min:"1",max:Math.max(1,Number(n.stock)||1),value:a,onChange:d=>i(d.target.value),className:"w-24 p-2 border rounded",disabled:u}),s.jsx("button",{onClick:f,disabled:u,className:"bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400",children:u?"Out of stock":"Add to cart"})]})]})]})})}function D1(){var l,a,i,o,c;const{user:e}=ys();if(!e)return s.jsx("div",{className:"min-h-screen bg-slate-50 flex items-center justify-center px-4",children:s.jsxs("div",{className:`\r
          w-full\r
          max-w-md\r
          rounded-2xl\r
          border\r
          border-slate-200\r
          bg-white\r
          p-8\r
          text-center\r
          shadow-sm\r
        `,children:[s.jsx("div",{className:`\r
            mx-auto\r
            flex\r
            h-16\r
            w-16\r
            items-center\r
            justify-center\r
            rounded-full\r
            bg-slate-100\r
          `,children:s.jsx(vn,{className:"h-7 w-7 text-slate-400"})}),s.jsx("h2",{className:`\r
            mt-5\r
            text-xl\r
            font-bold\r
            text-slate-900\r
          `,children:"You're not signed in"}),s.jsx("p",{className:`\r
            mt-2\r
            text-sm\r
            leading-relaxed\r
            text-slate-500\r
          `,children:"Please sign in to view your profile and account information."})]})});const n=((a=(l=e.username)==null?void 0:l.charAt(0))==null?void 0:a.toUpperCase())||"U",t=e.date_joined?new Date(e.date_joined).toLocaleDateString("en-IN",{day:"2-digit",month:"long",year:"numeric"}):"Not available",r=((c=(o=(i=e.role)==null?void 0:i.replaceAll("_"," "))==null?void 0:o.toLowerCase())==null?void 0:c.replace(/\b\w/g,u=>u.toUpperCase()))||"User";return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`\r
        bg-gradient-to-br\r
        from-emerald-600\r
        via-green-600\r
        to-teal-700\r
      `,children:s.jsx("div",{className:`\r
          mx-auto\r
          max-w-5xl\r
          px-4\r
          pb-28\r
          pt-10\r
          sm:px-6\r
          lg:px-8\r
        `,children:s.jsxs("div",{className:"flex items-center gap-4 text-white",children:[s.jsx("div",{className:`\r
              flex\r
              h-12\r
              w-12\r
              items-center\r
              justify-center\r
              rounded-xl\r
              bg-white/15\r
              text-lg\r
              font-bold\r
              backdrop-blur-sm\r
            `,children:"G"}),s.jsxs("div",{children:[s.jsx("h1",{className:"text-lg font-bold",children:"Ganga Medicals"}),s.jsx("p",{className:"text-sm text-green-100",children:"Pharmacy Management System"})]})]})})}),s.jsxs("main",{className:`\r
        mx-auto\r
        -mt-20\r
        max-w-5xl\r
        px-4\r
        pb-12\r
        sm:px-6\r
        lg:px-8\r
      `,children:[s.jsx("div",{className:`\r
          overflow-hidden\r
          rounded-2xl\r
          border\r
          border-slate-200\r
          bg-white\r
          shadow-lg\r
        `,children:s.jsx("div",{className:"p-6 sm:p-8",children:s.jsx("div",{className:`\r
              flex\r
              flex-col\r
              gap-6\r
              sm:flex-row\r
              sm:items-center\r
              sm:justify-between\r
            `,children:s.jsxs("div",{className:"flex items-center gap-5",children:[s.jsxs("div",{className:`\r
                  relative\r
                  flex\r
                  h-20\r
                  w-20\r
                  shrink-0\r
                  items-center\r
                  justify-center\r
                  rounded-2xl\r
                  bg-gradient-to-br\r
                  from-emerald-500\r
                  to-teal-600\r
                  text-2xl\r
                  font-bold\r
                  text-white\r
                  shadow-lg\r
                  shadow-emerald-600/20\r
                `,children:[n,s.jsx("div",{className:`\r
                    absolute\r
                    -bottom-1\r
                    -right-1\r
                    flex\r
                    h-7\r
                    w-7\r
                    items-center\r
                    justify-center\r
                    rounded-full\r
                    border-4\r
                    border-white\r
                    bg-emerald-500\r
                  `,children:s.jsx(q0,{className:"h-3.5 w-3.5 text-white"})})]}),s.jsxs("div",{children:[s.jsx("h2",{className:`\r
                    text-2xl\r
                    font-bold\r
                    text-slate-900\r
                  `,children:e.username}),s.jsx("p",{className:`\r
                    mt-1\r
                    text-sm\r
                    text-slate-500\r
                  `,children:e.email}),s.jsx("div",{className:"mt-3",children:s.jsxs("span",{className:`\r
                      inline-flex\r
                      items-center\r
                      gap-1.5\r
                      rounded-full\r
                      bg-emerald-50\r
                      px-3\r
                      py-1.5\r
                      text-xs\r
                      font-semibold\r
                      text-emerald-700\r
                    `,children:[s.jsx(Ue,{className:"h-3.5 w-3.5"}),r]})})]})]})})})}),s.jsxs("div",{className:`\r
          mt-6\r
          grid\r
          gap-6\r
          lg:grid-cols-[1fr_320px]\r
        `,children:[s.jsxs("section",{className:`\r
            rounded-2xl\r
            border\r
            border-slate-200\r
            bg-white\r
            shadow-sm\r
          `,children:[s.jsx("div",{className:`\r
              border-b\r
              border-slate-100\r
              px-6\r
              py-5\r
            `,children:s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("div",{className:`\r
                  flex\r
                  h-10\r
                  w-10\r
                  items-center\r
                  justify-center\r
                  rounded-xl\r
                  bg-emerald-50\r
                `,children:s.jsx(vn,{className:"h-5 w-5 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:`\r
                    font-bold\r
                    text-slate-900\r
                  `,children:"Account Information"}),s.jsx("p",{className:`\r
                    mt-0.5\r
                    text-xs\r
                    text-slate-500\r
                  `,children:"Your account details"})]})]})}),s.jsxs("div",{className:`\r
              grid\r
              gap-0\r
              sm:grid-cols-2\r
            `,children:[s.jsx("div",{className:`\r
                border-b\r
                border-slate-100\r
                p-6\r
                sm:border-r\r
              `,children:s.jsxs("div",{className:"flex items-start gap-3",children:[s.jsx("div",{className:`\r
                    mt-0.5\r
                    flex\r
                    h-9\r
                    w-9\r
                    shrink-0\r
                    items-center\r
                    justify-center\r
                    rounded-lg\r
                    bg-slate-100\r
                  `,children:s.jsx(vn,{className:"h-4 w-4 text-slate-500"})}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("p",{className:`\r
                      text-xs\r
                      font-medium\r
                      uppercase\r
                      tracking-wide\r
                      text-slate-400\r
                    `,children:"Username"}),s.jsx("p",{className:`\r
                      mt-1\r
                      break-words\r
                      text-sm\r
                      font-semibold\r
                      text-slate-900\r
                    `,children:e.username})]})]})}),s.jsx("div",{className:`\r
                border-b\r
                border-slate-100\r
                p-6\r
              `,children:s.jsxs("div",{className:"flex items-start gap-3",children:[s.jsx("div",{className:`\r
                    mt-0.5\r
                    flex\r
                    h-9\r
                    w-9\r
                    shrink-0\r
                    items-center\r
                    justify-center\r
                    rounded-lg\r
                    bg-slate-100\r
                  `,children:s.jsx(El,{className:"h-4 w-4 text-slate-500"})}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("p",{className:`\r
                      text-xs\r
                      font-medium\r
                      uppercase\r
                      tracking-wide\r
                      text-slate-400\r
                    `,children:"Email Address"}),s.jsx("p",{className:`\r
                      mt-1\r
                      break-all\r
                      text-sm\r
                      font-semibold\r
                      text-slate-900\r
                    `,children:e.email||"Not provided"})]})]})}),s.jsx("div",{className:`\r
                border-b\r
                border-slate-100\r
                p-6\r
                sm:border-r\r
                sm:border-b-0\r
              `,children:s.jsxs("div",{className:"flex items-start gap-3",children:[s.jsx("div",{className:`\r
                    mt-0.5\r
                    flex\r
                    h-9\r
                    w-9\r
                    shrink-0\r
                    items-center\r
                    justify-center\r
                    rounded-lg\r
                    bg-slate-100\r
                  `,children:s.jsx(Ue,{className:"h-4 w-4 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
                      text-xs\r
                      font-medium\r
                      uppercase\r
                      tracking-wide\r
                      text-slate-400\r
                    `,children:"Account Role"}),s.jsx("p",{className:`\r
                      mt-1\r
                      text-sm\r
                      font-semibold\r
                      text-slate-900\r
                    `,children:r})]})]})}),s.jsx("div",{className:"p-6",children:s.jsxs("div",{className:"flex items-start gap-3",children:[s.jsx("div",{className:`\r
                    mt-0.5\r
                    flex\r
                    h-9\r
                    w-9\r
                    shrink-0\r
                    items-center\r
                    justify-center\r
                    rounded-lg\r
                    bg-slate-100\r
                  `,children:s.jsx(K0,{className:"h-4 w-4 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
                      text-xs\r
                      font-medium\r
                      uppercase\r
                      tracking-wide\r
                      text-slate-400\r
                    `,children:"Member Since"}),s.jsx("p",{className:`\r
                      mt-1\r
                      text-sm\r
                      font-semibold\r
                      text-slate-900\r
                    `,children:t})]})]})})]})]}),s.jsxs("aside",{children:[s.jsxs("div",{className:`\r
              rounded-2xl\r
              border\r
              border-slate-200\r
              bg-white\r
              p-6\r
              shadow-sm\r
            `,children:[s.jsx("div",{className:`\r
                flex\r
                h-11\r
                w-11\r
                items-center\r
                justify-center\r
                rounded-xl\r
                bg-emerald-50\r
              `,children:s.jsx(Mi,{className:"h-5 w-5 text-emerald-600"})}),s.jsx("h3",{className:`\r
                mt-4\r
                font-bold\r
                text-slate-900\r
              `,children:"Account Security"}),s.jsx("p",{className:`\r
                mt-2\r
                text-sm\r
                leading-relaxed\r
                text-slate-500\r
              `,children:"Your account is protected using secure JWT authentication."}),s.jsxs("div",{className:`\r
                mt-5\r
                rounded-xl\r
                bg-emerald-50\r
                p-4\r
              `,children:[s.jsxs("div",{className:`\r
                  flex\r
                  items-center\r
                  gap-2\r
                `,children:[s.jsx("div",{className:`\r
                    h-2\r
                    w-2\r
                    rounded-full\r
                    bg-emerald-500\r
                  `}),s.jsx("span",{className:`\r
                    text-xs\r
                    font-semibold\r
                    text-emerald-700\r
                  `,children:"Authentication Active"})]}),s.jsx("p",{className:`\r
                  mt-2\r
                  text-xs\r
                  leading-relaxed\r
                  text-emerald-700/70\r
                `,children:"Your session is authenticated and protected."})]})]}),s.jsxs("div",{className:`\r
              mt-6\r
              rounded-2xl\r
              bg-gradient-to-br\r
              from-emerald-600\r
              to-teal-700\r
              p-6\r
              text-white\r
              shadow-lg\r
              shadow-emerald-600/10\r
            `,children:[s.jsx("div",{className:`\r
                flex\r
                h-10\r
                w-10\r
                items-center\r
                justify-center\r
                rounded-xl\r
                bg-white/15\r
              `,children:s.jsx("span",{className:"font-bold",children:"G"})}),s.jsx("h3",{className:`\r
                mt-5\r
                font-bold\r
              `,children:"Ganga Medicals"}),s.jsx("p",{className:`\r
                mt-2\r
                text-sm\r
                leading-relaxed\r
                text-green-50/80\r
              `,children:"Retail | Human & Veterinary Medicines"})]})]})]})]})]})}function I1(){const{items:e,updateQty:n,removeItem:t,total:r}=Go(),l=Xe(),a=o=>{n(o.product.id,o.qty+1)},i=o=>{o.qty<=1||n(o.product.id,o.qty-1)};return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("header",{className:"border-b border-slate-200 bg-white",children:s.jsx("div",{className:"mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8",children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("h1",{className:"text-2xl font-bold tracking-tight text-slate-900",children:"Shopping Cart"}),s.jsx("p",{className:"mt-1 text-sm text-slate-500",children:"Review your products before checkout"})]}),s.jsxs(H,{to:"/products",className:`
                hidden sm:flex
                items-center gap-2
                rounded-xl
                border border-slate-200
                bg-white
                px-4 py-2.5
                text-sm font-semibold
                text-slate-700
                transition
                hover:border-emerald-200
                hover:bg-emerald-50
                hover:text-emerald-700
              `,children:[s.jsx(Ln,{className:"h-4 w-4"}),"Continue Shopping"]})]})})}),s.jsx("main",{className:"mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8",children:e.length===0?s.jsx("div",{className:`
            flex
            min-h-[500px]
            items-center
            justify-center
          `,children:s.jsxs("div",{className:"w-full max-w-md text-center",children:[s.jsx("div",{className:`
                mx-auto
                flex
                h-24
                w-24
                items-center
                justify-center
                rounded-full
                bg-emerald-50
              `,children:s.jsx(pt,{className:"h-10 w-10 text-emerald-600"})}),s.jsx("h2",{className:`
                mt-6
                text-2xl
                font-bold
                text-slate-900
              `,children:"Your cart is empty"}),s.jsx("p",{className:`
                mt-2
                text-sm
                leading-relaxed
                text-slate-500
              `,children:"You haven't added any products yet. Browse our products and add something to your cart."}),s.jsxs(H,{to:"/products",className:`
                  mt-7
                  inline-flex
                  items-center
                  gap-2
                  rounded-xl
                  bg-emerald-600
                  px-6
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-lg
                  shadow-emerald-600/20
                  transition
                  hover:bg-emerald-700
                `,children:["Browse Products",s.jsx(ve,{className:"h-4 w-4"})]})]})}):s.jsxs("div",{className:`
            grid
            gap-8
            lg:grid-cols-[1fr_380px]
          `,children:[s.jsxs("section",{children:[s.jsxs("div",{className:`
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-white
                shadow-sm
              `,children:[s.jsx("div",{className:`
                  border-b
                  border-slate-200
                  px-5
                  py-5
                  sm:px-6
                `,children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("h2",{className:`
                        font-bold
                        text-slate-900
                      `,children:"Cart Items"}),s.jsxs("p",{className:`
                        mt-1
                        text-sm
                        text-slate-500
                      `,children:[e.length," ",e.length===1?"product":"products"]})]}),s.jsx("div",{className:`
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-xl
                      bg-emerald-50
                    `,children:s.jsx(pt,{className:"h-5 w-5 text-emerald-600"})})]})}),s.jsx("div",{className:"divide-y divide-slate-100",children:e.map(o=>{const c=o.product,u=Number(c.price)*o.qty;return s.jsx("div",{className:`
                          p-5
                          transition
                          hover:bg-slate-50/70
                          sm:p-6
                        `,children:s.jsxs("div",{className:`
                          flex
                          gap-4
                        `,children:[s.jsx("div",{className:`
                            h-24
                            w-24
                            shrink-0
                            overflow-hidden
                            rounded-xl
                            border
                            border-slate-200
                            bg-slate-50
                            sm:h-28
                            sm:w-28
                          `,children:c.image?s.jsx("img",{src:c.image,alt:c.name,className:`
                                  h-full
                                  w-full
                                  object-cover
                                `}):s.jsx("div",{className:`
                                flex
                                h-full
                                w-full
                                items-center
                                justify-center
                                text-slate-400
                              `,children:s.jsx(pt,{className:"h-7 w-7"})})}),s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsxs("div",{className:`
                              flex
                              items-start
                              justify-between
                              gap-3
                            `,children:[s.jsxs("div",{children:[s.jsx("h3",{className:`
                                  font-semibold
                                  text-slate-900
                                `,children:c.name}),c.brand&&s.jsx("p",{className:`
                                    mt-1
                                    text-xs
                                    text-slate-500
                                  `,children:c.brand}),s.jsxs("p",{className:`
                                  mt-2
                                  text-sm
                                  font-semibold
                                  text-emerald-600
                                `,children:["₹",c.price]})]}),s.jsx("button",{type:"button",onClick:()=>t(c.id),"aria-label":`Remove ${c.name}`,className:`
                                  rounded-lg
                                  p-2
                                  text-slate-400
                                  transition
                                  hover:bg-red-50
                                  hover:text-red-600
                                `,children:s.jsx(gm,{className:"h-4 w-4"})})]}),s.jsxs("div",{className:`
                              mt-4
                              flex
                              items-center
                              justify-between
                              gap-4
                            `,children:[s.jsxs("div",{className:`
                                flex
                                items-center
                                rounded-xl
                                border
                                border-slate-200
                                bg-white
                              `,children:[s.jsx("button",{type:"button",onClick:()=>i(o),disabled:o.qty<=1,"aria-label":"Decrease quantity",className:`
                                    flex
                                    h-9
                                    w-9
                                    items-center
                                    justify-center
                                    rounded-l-xl
                                    text-slate-500
                                    transition
                                    hover:bg-slate-100
                                    disabled:cursor-not-allowed
                                    disabled:opacity-40
                                  `,children:s.jsx(pm,{className:"h-4 w-4"})}),s.jsx("span",{className:`
                                  flex
                                  h-9
                                  min-w-10
                                  items-center
                                  justify-center
                                  border-x
                                  border-slate-200
                                  text-sm
                                  font-semibold
                                  text-slate-900
                                `,children:o.qty}),s.jsx("button",{type:"button",onClick:()=>a(o),"aria-label":"Increase quantity",className:`
                                    flex
                                    h-9
                                    w-9
                                    items-center
                                    justify-center
                                    rounded-r-xl
                                    text-slate-500
                                    transition
                                    hover:bg-slate-100
                                  `,children:s.jsx(Gl,{className:"h-4 w-4"})})]}),s.jsxs("p",{className:`
                                text-sm
                                font-bold
                                text-slate-900
                              `,children:["₹",u.toFixed(2)]})]})]})]})},c.id)})})]}),s.jsxs(H,{to:"/products",className:`
                  mt-4
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  text-slate-700
                  transition
                  hover:bg-slate-50
                  sm:hidden
                `,children:[s.jsx(Ln,{className:"h-4 w-4"}),"Continue Shopping"]})]}),s.jsx("aside",{children:s.jsxs("div",{className:`
                sticky
                top-6
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
              `,children:[s.jsx("h2",{className:`
                  text-lg
                  font-bold
                  text-slate-900
                `,children:"Order Summary"}),s.jsxs("div",{className:`
                  mt-6
                  space-y-4
                  text-sm
                `,children:[s.jsxs("div",{className:`
                    flex
                    justify-between
                    text-slate-600
                  `,children:[s.jsx("span",{children:"Subtotal"}),s.jsxs("span",{children:["₹",Number(r).toFixed(2)]})]}),s.jsxs("div",{className:`
                    flex
                    justify-between
                    text-slate-600
                  `,children:[s.jsx("span",{children:"Delivery"}),s.jsx("span",{className:"font-semibold text-emerald-600",children:"Free"})]})]}),s.jsx("div",{className:`
                  my-6
                  border-t
                  border-slate-200
                  pt-5
                `,children:s.jsxs("div",{className:`
                    flex
                    items-center
                    justify-between
                  `,children:[s.jsx("span",{className:`
                      font-semibold
                      text-slate-900
                    `,children:"Total"}),s.jsxs("span",{className:`
                      text-2xl
                      font-bold
                      text-slate-900
                    `,children:["₹",Number(r).toFixed(2)]})]})}),s.jsxs("button",{type:"button",onClick:()=>l("/checkout"),className:`
                    group
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-emerald-600
                    px-5
                    py-3.5
                    text-sm
                    font-semibold
                    text-white
                    shadow-lg
                    shadow-emerald-600/20
                    transition
                    hover:bg-emerald-700
                    hover:shadow-emerald-600/30
                    focus:outline-none
                    focus:ring-4
                    focus:ring-emerald-500/20
                  `,children:["Proceed to Checkout",s.jsx(ve,{className:`
                      h-4
                      w-4
                      transition-transform
                      group-hover:translate-x-1
                    `})]}),s.jsxs("div",{className:`
                  mt-6
                  space-y-4
                  border-t
                  border-slate-100
                  pt-6
                `,children:[s.jsxs("div",{className:"flex gap-3",children:[s.jsx("div",{className:`
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-lg
                      bg-emerald-50
                    `,children:s.jsx(ym,{className:"h-4 w-4 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
                        text-xs
                        font-semibold
                        text-slate-800
                      `,children:"Fast Service"}),s.jsx("p",{className:`
                        mt-0.5
                        text-xs
                        text-slate-500
                      `,children:"Quick and reliable order processing"})]})]}),s.jsxs("div",{className:"flex gap-3",children:[s.jsx("div",{className:`
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-lg
                      bg-emerald-50
                    `,children:s.jsx(Ue,{className:"h-4 w-4 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
                        text-xs
                        font-semibold
                        text-slate-800
                      `,children:"Secure Checkout"}),s.jsx("p",{className:`
                        mt-0.5
                        text-xs
                        text-slate-500
                      `,children:"Your payment information is protected"})]})]})]})]})})]})})]})}function U1(){const{items:e,total:n,clearCart:t}=Go(),r=Xe(),[l,a]=j.useState(""),[i,o]=j.useState(""),[c,u]=j.useState(!1),[f,d]=j.useState(""),p=async()=>{var x,y;if(d(""),e.length===0){d("Your cart is empty. Please add products before checkout.");return}if(!window.Razorpay){d("Razorpay checkout failed to load. Please refresh the page and try again.");return}if(!l.trim()){d("Please enter the customer name.");return}if(!i.trim()){d("Please enter the customer phone number.");return}u(!0);try{const N=(await m1(n)).data.order,m={key:"rzp_test_TNXTDXZeVZNLUX",amount:N.amount,currency:N.currency||"INR",name:"Ganga Medicals",description:"Pharmacy order payment",order_id:N.id,prefill:{name:l,contact:i},theme:{color:"#059669"},handler:async function(g){var b;try{((b=(await h1({razorpay_order_id:g.razorpay_order_id,razorpay_payment_id:g.razorpay_payment_id,razorpay_signature:g.razorpay_signature})).data)==null?void 0:b.status)==="verified"?(await Km({customer_name:l||void 0,customer_phone:i||void 0,items:e.map(C=>({product_id:C.product.id,quantity:C.qty,unit_price:C.product.price}))}),t(),alert("Payment successful and order placed"),r("/products")):d("Payment verification failed. Please contact support if money was deducted.")}catch(k){console.error(k),d("Payment verification error. Please contact support if money was deducted.")}},modal:{ondismiss:function(){u(!1)}}},h=new window.Razorpay(m);h.on("payment.failed",function(g){var b;console.error("Razorpay payment failed:",g.error),d(((b=g==null?void 0:g.error)==null?void 0:b.description)||"Payment failed. Please try again."),u(!1)}),h.open()}catch(v){console.error(v),d(((y=(x=v==null?void 0:v.response)==null?void 0:x.data)==null?void 0:y.detail)||"Could not initiate payment. Please try again."),u(!1)}};return e.length===0?s.jsx("div",{className:"min-h-screen bg-slate-50",children:s.jsx("div",{className:`
          mx-auto
          flex
          min-h-[70vh]
          max-w-md
          items-center
          justify-center
          px-4
        `,children:s.jsxs("div",{className:`
            w-full
            rounded-2xl
            border
            border-slate-200
            bg-white
            p-8
            text-center
            shadow-sm
          `,children:[s.jsx("div",{className:`
              mx-auto
              flex
              h-20
              w-20
              items-center
              justify-center
              rounded-full
              bg-emerald-50
            `,children:s.jsx(pt,{className:"h-9 w-9 text-emerald-600"})}),s.jsx("h2",{className:`
              mt-6
              text-2xl
              font-bold
              text-slate-900
            `,children:"Your cart is empty"}),s.jsx("p",{className:`
              mt-2
              text-sm
              leading-relaxed
              text-slate-500
            `,children:"Add some products to your cart before proceeding to checkout."}),s.jsxs(H,{to:"/products",className:`
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-emerald-600
                px-6
                py-3
                text-sm
                font-semibold
                text-white
                shadow-lg
                shadow-emerald-600/20
                transition
                hover:bg-emerald-700
              `,children:["Browse Products",s.jsx(ve,{className:"h-4 w-4"})]})]})})}):s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`
        border-b
        border-slate-200
        bg-white
      `,children:s.jsxs("div",{className:`
          mx-auto
          max-w-7xl
          px-4
          py-6
          sm:px-6
          lg:px-8
        `,children:[s.jsxs(H,{to:"/cart",className:`
              mb-4
              inline-flex
              items-center
              gap-2
              text-sm
              font-medium
              text-slate-500
              transition
              hover:text-emerald-600
            `,children:[s.jsx(Ln,{className:"h-4 w-4"}),"Back to Cart"]}),s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("div",{className:`
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              bg-emerald-50
            `,children:s.jsx(lg,{className:"h-5 w-5 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("h1",{className:`
                text-2xl
                font-bold
                tracking-tight
                text-slate-900
              `,children:"Checkout"}),s.jsx("p",{className:`
                mt-1
                text-sm
                text-slate-500
              `,children:"Complete your order securely"})]})]})]})}),s.jsx("main",{className:`
        mx-auto
        max-w-7xl
        px-4
        py-8
        sm:px-6
        lg:px-8
      `,children:s.jsxs("div",{className:`
          grid
          gap-8
          lg:grid-cols-[1fr_400px]
        `,children:[s.jsxs("div",{className:"space-y-6",children:[s.jsxs("section",{className:`
              overflow-hidden
              rounded-2xl
              border
              border-slate-200
              bg-white
              shadow-sm
            `,children:[s.jsx("div",{className:`
                border-b
                border-slate-100
                px-6
                py-5
              `,children:s.jsxs("div",{className:`
                  flex
                  items-center
                  gap-3
                `,children:[s.jsx("div",{className:`
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    bg-emerald-50
                  `,children:s.jsx(vn,{className:"h-5 w-5 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("h2",{className:`
                      font-bold
                      text-slate-900
                    `,children:"Customer Information"}),s.jsx("p",{className:`
                      mt-0.5
                      text-xs
                      text-slate-500
                    `,children:"Enter your contact details"})]})]})}),s.jsxs("div",{className:`
                grid
                gap-5
                p-6
                sm:grid-cols-2
              `,children:[s.jsxs("div",{children:[s.jsx("label",{htmlFor:"customerName",className:`
                      mb-2
                      block
                      text-sm
                      font-semibold
                      text-slate-700
                    `,children:"Customer Name"}),s.jsxs("div",{className:"relative",children:[s.jsx(vn,{className:`
                        absolute
                        left-4
                        top-1/2
                        h-5
                        w-5
                        -translate-y-1/2
                        text-slate-400
                      `}),s.jsx("input",{id:"customerName",type:"text",value:l,onChange:x=>a(x.target.value),placeholder:"Enter your name",autoComplete:"name",className:`
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        py-3.5
                        pl-12
                        pr-4
                        text-sm
                        text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-emerald-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-emerald-500/10
                      `})]})]}),s.jsxs("div",{children:[s.jsx("label",{htmlFor:"customerPhone",className:`
                      mb-2
                      block
                      text-sm
                      font-semibold
                      text-slate-700
                    `,children:"Phone Number"}),s.jsxs("div",{className:"relative",children:[s.jsx(kg,{className:`
                        absolute
                        left-4
                        top-1/2
                        h-5
                        w-5
                        -translate-y-1/2
                        text-slate-400
                      `}),s.jsx("input",{id:"customerPhone",type:"tel",value:i,onChange:x=>o(x.target.value),placeholder:"Enter phone number",autoComplete:"tel",className:`
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        py-3.5
                        pl-12
                        pr-4
                        text-sm
                        text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-emerald-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-emerald-500/10
                      `})]})]})]})]}),s.jsxs("section",{className:`
              overflow-hidden
              rounded-2xl
              border
              border-slate-200
              bg-white
              shadow-sm
            `,children:[s.jsxs("div",{className:`
                flex
                items-center
                justify-between
                border-b
                border-slate-100
                px-6
                py-5
              `,children:[s.jsxs("div",{children:[s.jsx("h2",{className:`
                    font-bold
                    text-slate-900
                  `,children:"Order Items"}),s.jsxs("p",{className:`
                    mt-1
                    text-xs
                    text-slate-500
                  `,children:[e.length," ",e.length===1?"product":"products"]})]}),s.jsx(pt,{className:"h-5 w-5 text-slate-400"})]}),s.jsx("div",{className:"divide-y divide-slate-100",children:e.map(x=>{const y=x.product,v=Number(y.price)*x.qty;return s.jsxs("div",{className:`
                        flex
                        gap-4
                        p-5
                        sm:p-6
                      `,children:[s.jsx("div",{className:`
                        h-20
                        w-20
                        shrink-0
                        overflow-hidden
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                      `,children:y.image?s.jsx("img",{src:y.image,alt:y.name,className:`
                              h-full
                              w-full
                              object-cover
                            `}):s.jsx("div",{className:`
                            flex
                            h-full
                            w-full
                            items-center
                            justify-center
                          `,children:s.jsx(pt,{className:"h-6 w-6 text-slate-300"})})}),s.jsx("div",{className:`
                        min-w-0
                        flex-1
                      `,children:s.jsxs("div",{className:`
                          flex
                          items-start
                          justify-between
                          gap-4
                        `,children:[s.jsxs("div",{children:[s.jsx("h3",{className:`
                              text-sm
                              font-semibold
                              text-slate-900
                            `,children:y.name}),y.brand&&s.jsx("p",{className:`
                                mt-1
                                text-xs
                                text-slate-500
                              `,children:y.brand}),s.jsxs("p",{className:`
                              mt-2
                              text-xs
                              text-slate-500
                            `,children:["Quantity: ",x.qty]})]}),s.jsxs("p",{className:`
                            whitespace-nowrap
                            text-sm
                            font-bold
                            text-slate-900
                          `,children:["₹",v.toFixed(2)]})]})})]},y.id)})})]}),s.jsx("div",{className:`
              rounded-2xl
              border
              border-emerald-100
              bg-emerald-50
              p-5
            `,children:s.jsxs("div",{className:`
                flex
                gap-4
              `,children:[s.jsx("div",{className:`
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-white
                `,children:s.jsx(Ue,{className:"h-5 w-5 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:`
                    text-sm
                    font-semibold
                    text-emerald-900
                  `,children:"Secure Payment"}),s.jsx("p",{className:`
                    mt-1
                    text-xs
                    leading-relaxed
                    text-emerald-700
                  `,children:"Your payment is securely processed through Razorpay. We never store your card or payment credentials."})]})]})})]}),s.jsx("aside",{children:s.jsxs("div",{className:`
              sticky
              top-24
              overflow-hidden
              rounded-2xl
              border
              border-slate-200
              bg-white
              shadow-sm
            `,children:[s.jsxs("div",{className:`
                border-b
                border-slate-100
                bg-slate-50
                px-6
                py-5
              `,children:[s.jsx("h2",{className:`
                  text-lg
                  font-bold
                  text-slate-900
                `,children:"Order Summary"}),s.jsx("p",{className:`
                  mt-1
                  text-xs
                  text-slate-500
                `,children:"Review your payment details"})]}),s.jsxs("div",{className:"p-6",children:[s.jsxs("div",{className:`
                  space-y-4
                  text-sm
                `,children:[s.jsxs("div",{className:`
                    flex
                    justify-between
                    text-slate-600
                  `,children:[s.jsx("span",{children:"Subtotal"}),s.jsxs("span",{className:"font-medium text-slate-900",children:["₹",Number(n).toFixed(2)]})]}),s.jsxs("div",{className:`
                    flex
                    justify-between
                    text-slate-600
                  `,children:[s.jsx("span",{children:"Delivery"}),s.jsx("span",{className:`
                      font-semibold
                      text-emerald-600
                    `,children:"Free"})]})]}),s.jsxs("div",{className:`
                  my-6
                  border-t
                  border-slate-200
                  pt-5
                `,children:[s.jsxs("div",{className:`
                    flex
                    items-center
                    justify-between
                  `,children:[s.jsx("span",{className:`
                      font-semibold
                      text-slate-900
                    `,children:"Total"}),s.jsxs("span",{className:`
                      text-2xl
                      font-bold
                      text-slate-900
                    `,children:["₹",Number(n).toFixed(2)]})]}),s.jsx("p",{className:`
                    mt-1
                    text-right
                    text-xs
                    text-slate-400
                  `,children:"Inclusive of applicable taxes"})]}),f&&s.jsxs("div",{role:"alert",className:`
                      mb-5
                      flex
                      gap-3
                      rounded-xl
                      border
                      border-red-200
                      bg-red-50
                      p-4
                      text-sm
                      text-red-700
                    `,children:[s.jsx(Y0,{className:`
                        mt-0.5
                        h-5
                        w-5
                        shrink-0
                      `}),s.jsx("span",{children:f})]}),s.jsx("button",{type:"button",onClick:p,disabled:c,className:`
                    group
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-emerald-600
                    px-5
                    py-4
                    text-sm
                    font-semibold
                    text-white
                    shadow-lg
                    shadow-emerald-600/20
                    transition
                    hover:bg-emerald-700
                    hover:shadow-emerald-600/30
                    focus:outline-none
                    focus:ring-4
                    focus:ring-emerald-500/20
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  `,children:c?s.jsxs(s.Fragment,{children:[s.jsx("span",{className:`
                        h-5
                        w-5
                        animate-spin
                        rounded-full
                        border-2
                        border-white/30
                        border-t-white`}),"Processing Payment..."]}):s.jsxs(s.Fragment,{children:[s.jsx(Mi,{className:"h-4 w-4 "}),"Pay ₹",Number(n).toFixed(2),s.jsx(ve,{className:`
                          h-4
                          w-4
                          transition-transform
                          group-hover:translate-x-1
                        `})]})}),s.jsxs("div",{className:`
                  mt-4
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-xs
                  text-slate-400
                `,children:[s.jsx(Mi,{className:"h-3.5 w-3.5"}),"Secure payment powered by Razorpay"]}),s.jsxs("div",{className:`
                  mt-6
                  space-y-4
                  border-t
                  border-slate-100
                  pt-6
                `,children:[s.jsxs("div",{className:`
                    flex
                    items-start
                    gap-3
                  `,children:[s.jsx("div",{className:`
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-lg
                      bg-emerald-50
                    `,children:s.jsx(ym,{className:"h-4 w-4 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
                        text-xs
                        font-semibold
                        text-slate-800
                      `,children:"Fast Order Processing"}),s.jsx("p",{className:`
                        mt-0.5
                        text-xs
                        text-slate-500
                      `,children:"Your order will be processed quickly."})]})]}),s.jsxs("div",{className:`
                    flex
                    items-start
                    gap-3
                  `,children:[s.jsx("div",{className:`
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-lg
                      bg-emerald-50
                    `,children:s.jsx(Uo,{className:"h-4 w-4 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
                        text-xs
                        font-semibold
                        text-slate-800
                      `,children:"Verified Payment"}),s.jsx("p",{className:`
                        mt-0.5
                        text-xs
                        text-slate-500
                      `,children:"Payments are verified securely."})]})]})]})]})]})})]})})]})}function B1(){const[e,n]=j.useState([]),[t,r]=j.useState(!0);j.useEffect(()=>{l()},[]);async function l(){var i;try{r(!0);const o=await Gm();n(((i=o.data)==null?void 0:i.results)||o.data||[])}catch(o){console.error(o)}finally{r(!1)}}const a=e.reduce((i,o)=>i+Number(o.total_amount||0),0);return s.jsxs("div",{className:"mx-auto max-w-7xl space-y-6",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[s.jsxs("div",{children:[s.jsx("h1",{className:"text-2xl font-bold",children:"Billing"}),s.jsx("p",{className:"text-sm text-slate-500",children:"Manage medical store sales and invoices"})]}),s.jsxs("div",{className:"flex gap-3",children:[s.jsxs(H,{to:"/admin/billing/history",className:"inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-3 font-semibold",children:[s.jsx(cg,{className:"h-4 w-4"}),"Sales History"]}),s.jsxs(H,{to:"/admin/billing/new",className:"inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white hover:bg-emerald-700",children:[s.jsx(Gl,{className:"h-4 w-4"}),"New Bill"]})]})]}),s.jsxs("div",{className:"grid gap-4 md:grid-cols-3",children:[s.jsxs("div",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("div",{className:"text-sm text-slate-500",children:"Total Bills"}),s.jsx("div",{className:"mt-2 text-2xl font-bold",children:e.length})]}),s.jsxs("div",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("div",{className:"text-sm text-slate-500",children:"Total Sales"}),s.jsxs("div",{className:"mt-2 text-2xl font-bold",children:["₹",a.toFixed(2)]})]}),s.jsxs("div",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("div",{className:"text-sm text-slate-500",children:"Latest Bill"}),s.jsx("div",{className:"mt-2 text-2xl font-bold",children:e.length?`#${e[0].id}`:"-"})]})]}),s.jsxs("div",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsxs("div",{className:"mb-4 flex items-center gap-2",children:[s.jsx(xm,{className:"h-5 w-5"}),s.jsx("h2",{className:"font-semibold",children:"Recent Bills"})]}),t?s.jsx("div",{className:"py-8 text-center",children:"Loading..."}):e.length===0?s.jsx("div",{className:"py-8 text-center text-slate-500",children:"No bills yet."}):s.jsx("div",{className:"divide-y",children:e.slice(0,10).map(i=>s.jsxs(H,{to:`/admin/billing/${i.id}`,className:"flex items-center justify-between gap-4 py-4 hover:bg-slate-50",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"font-semibold",children:["Bill #",i.id]}),s.jsx("div",{className:"text-sm text-slate-500",children:i.customer_name||"Walk-in Customer"})]}),s.jsxs("div",{className:"text-right",children:[s.jsxs("div",{className:"font-semibold",children:["₹",Number(i.total_amount).toFixed(2)]}),s.jsx("div",{className:"text-xs uppercase text-slate-500",children:i.payment_method||"-"})]})]},i.id))})]})]})}function $1(){const e=Xe(),[n,t]=j.useState([]),[r,l]=j.useState([]),[a,i]=j.useState(""),[o,c]=j.useState(null),[u,f]=j.useState(null),[d,p]=j.useState(1),[x,y]=j.useState([]),[v,N]=j.useState(""),[m,h]=j.useState(""),[g,b]=j.useState("0"),[k,C]=j.useState("cash"),[O,T]=j.useState(!1),[Q,P]=j.useState(""),[J,je]=j.useState(!1);j.useEffect(()=>{Ce()},[]);async function Ce(){var E,D,B;try{const z=await Zl();t(((E=z.data)==null?void 0:E.results)||z.data||[])}catch(z){console.error(z),P(((B=(D=z.response)==null?void 0:D.data)==null?void 0:B.detail)||"Unable to load products.")}}async function de(E){var D;c(E),f(null);try{const B=await Xm({product:E.id,is_active:!0}),z=((D=B.data)==null?void 0:D.results)||B.data||[];l(z.filter(V=>V.product===E.id&&V.is_active&&V.quantity>0))}catch(B){console.error(B),P("Unable to load product batches.")}}const $e=j.useMemo(()=>{const E=a.trim().toLowerCase();return E?n.filter(D=>{var B,z;return((B=D.name)==null?void 0:B.toLowerCase().includes(E))||((z=D.brand)==null?void 0:z.toLowerCase().includes(E))}).slice(0,10):n.slice(0,10)},[n,a]);function ae(){if(!o){P("Select a product.");return}if(!u){P("Select a batch.");return}const E=Number(d);if(!Number.isInteger(E)||E<=0){P("Enter a valid quantity.");return}if(E>u.quantity){P("Quantity exceeds available stock.");return}const D=x.findIndex(B=>B.batch_id===u.id);if(D>=0){const B=[...x],z=B[D].quantity+E;if(z>u.quantity){P("Quantity exceeds available stock.");return}B[D]={...B[D],quantity:z},y(B)}else y([...x,{product_id:o.id,product_name:o.name,batch_id:u.id,batch_number:u.batch_number,quantity:E,unit_price:Number(u.selling_price),available_quantity:u.quantity}]);p(1),c(null),f(null),l([]),i(""),P("")}function Te(E){y(x.filter((D,B)=>B!==E))}function L(E,D){const B=[...x],z=B[E],V=z.quantity+D;if(V<=0){Te(E);return}V>z.available_quantity||(z.quantity=V,y(B))}const F=x.reduce((E,D)=>E+D.quantity*Number(D.unit_price),0),S=Math.max(0,Number(g)||0),M=Math.max(0,F-S);async function I(){var E,D,B,z;if(!x.length){P("Add at least one item.");return}if(S>F){P("Discount cannot exceed subtotal.");return}T(!0),P("");try{const V={customer_name:v.trim()||null,customer_phone:m.trim()||null,payment_method:k,discount:S.toFixed(2),items:x.map(Ct=>({product_id:Ct.product_id,batch_id:Ct.batch_id,quantity:Ct.quantity,unit_price:Number(Ct.unit_price).toFixed(2)}))},vs=(await Km(V)).data.id;je(!0),setTimeout(()=>{e(`/admin/billing/${vs}`)},500)}catch(V){console.error(V),P(((D=(E=V.response)==null?void 0:E.data)==null?void 0:D.detail)||((z=(B=V.response)==null?void 0:B.data)==null?void 0:z.message)||"Unable to create bill.")}finally{T(!1)}}return s.jsxs("div",{className:"mx-auto max-w-7xl space-y-6",children:[s.jsxs("div",{className:"flex items-center gap-4",children:[s.jsx(H,{to:"/admin/billing",className:"rounded-xl border bg-white p-2",children:s.jsx(Ln,{className:"h-5 w-5"})}),s.jsxs("div",{children:[s.jsx("h1",{className:"text-2xl font-bold",children:"New Bill"}),s.jsx("p",{className:"text-sm text-slate-500",children:"Create a new customer sale"})]})]}),Q&&s.jsx("div",{className:"rounded-xl bg-red-50 p-4 text-sm text-red-700",children:Q}),J&&s.jsxs("div",{className:"flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700",children:[s.jsx(eg,{className:"h-5 w-5"}),"Bill created successfully."]}),s.jsxs("div",{className:"grid gap-6 lg:grid-cols-3",children:[s.jsxs("div",{className:"space-y-6 lg:col-span-2",children:[s.jsxs("section",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("h2",{className:"mb-4 font-semibold",children:"Customer"}),s.jsxs("div",{className:"grid gap-4 md:grid-cols-2",children:[s.jsx("input",{value:v,onChange:E=>N(E.target.value),placeholder:"Customer name",className:"rounded-xl border px-4 py-3"}),s.jsx("input",{value:m,onChange:E=>h(E.target.value),placeholder:"Phone number",className:"rounded-xl border px-4 py-3"})]})]}),s.jsxs("section",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("h2",{className:"mb-4 font-semibold",children:"Add Product"}),s.jsxs("div",{className:"relative",children:[s.jsx(En,{className:"absolute left-3 top-3.5 h-5 w-5 text-slate-400"}),s.jsx("input",{value:a,onChange:E=>i(E.target.value),placeholder:"Search medicine...",className:"w-full rounded-xl border py-3 pl-10 pr-4"})]}),a&&$e.length>0&&s.jsx("div",{className:"mt-2 divide-y rounded-xl border",children:$e.map(E=>s.jsxs("button",{type:"button",onClick:()=>de(E),className:"block w-full p-3 text-left hover:bg-slate-50",children:[s.jsx("div",{className:"font-medium",children:E.name}),E.brand&&s.jsx("div",{className:"text-xs text-slate-500",children:E.brand})]},E.id))}),o&&s.jsxs("div",{className:"mt-5 rounded-xl border p-4",children:[s.jsx("div",{className:"mb-3 font-semibold",children:o.name}),s.jsx("label",{className:"mb-2 block text-sm",children:"Select Batch"}),s.jsxs("select",{value:(u==null?void 0:u.id)||"",onChange:E=>{const D=r.find(B=>B.id===Number(E.target.value));f(D||null)},className:"w-full rounded-xl border px-4 py-3",children:[s.jsx("option",{value:"",children:"Select batch"}),r.map(E=>s.jsxs("option",{value:E.id,children:[E.batch_number," — Stock ",E.quantity," — ₹",E.selling_price]},E.id))]}),u&&s.jsxs("div",{className:"mt-4 grid gap-4 md:grid-cols-3",children:[s.jsxs("div",{children:[s.jsx("label",{className:"text-xs text-slate-500",children:"MRP"}),s.jsxs("div",{className:"font-semibold",children:["₹",u.mrp]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"text-xs text-slate-500",children:"Selling Price"}),s.jsxs("div",{className:"font-semibold",children:["₹",u.selling_price]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"text-xs text-slate-500",children:"Available"}),s.jsx("div",{className:"font-semibold",children:u.quantity})]})]}),s.jsxs("div",{className:"mt-4 flex gap-3",children:[s.jsx("input",{type:"number",min:"1",value:d,onChange:E=>p(E.target.value),className:"w-32 rounded-xl border px-4 py-3"}),s.jsx("button",{type:"button",onClick:ae,className:"rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700",children:"Add to Bill"})]})]})]}),s.jsxs("section",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("h2",{className:"mb-4 font-semibold",children:"Bill Items"}),x.length?s.jsx("div",{className:"space-y-3",children:x.map((E,D)=>s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4",children:[s.jsxs("div",{children:[s.jsx("div",{className:"font-semibold",children:E.product_name}),s.jsxs("div",{className:"text-xs text-slate-500",children:["Batch ",E.batch_number]}),s.jsxs("div",{className:"text-sm",children:["₹",E.unit_price]})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("button",{type:"button",onClick:()=>L(D,-1),className:"rounded-lg border p-2",children:s.jsx(pm,{className:"h-4 w-4"})}),s.jsx("span",{className:"w-8 text-center",children:E.quantity}),s.jsx("button",{type:"button",onClick:()=>L(D,1),className:"rounded-lg border p-2",children:s.jsx(Gl,{className:"h-4 w-4"})}),s.jsx("button",{type:"button",onClick:()=>Te(D),className:"ml-2 rounded-lg p-2 text-red-600",children:s.jsx(gm,{className:"h-4 w-4"})})]}),s.jsxs("div",{className:"font-semibold",children:["₹",(E.quantity*Number(E.unit_price)).toFixed(2)]})]},E.batch_id))}):s.jsx("div",{className:"py-10 text-center text-sm text-slate-500",children:"No products added."})]})]}),s.jsxs("aside",{className:"h-fit rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("h2",{className:"mb-5 text-lg font-bold",children:"Bill Summary"}),s.jsxs("div",{className:"space-y-3 text-sm",children:[s.jsxs("div",{className:"flex justify-between",children:[s.jsx("span",{children:"Subtotal"}),s.jsxs("span",{children:["₹",F.toFixed(2)]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block",children:"Discount"}),s.jsx("input",{type:"number",min:"0",value:g,onChange:E=>b(E.target.value),className:"w-full rounded-xl border px-4 py-3"})]}),s.jsxs("div",{className:"border-t pt-4",children:[s.jsx("label",{className:"mb-1 block",children:"Payment Method"}),s.jsxs("select",{value:k,onChange:E=>C(E.target.value),className:"w-full rounded-xl border px-4 py-3",children:[s.jsx("option",{value:"cash",children:"Cash"}),s.jsx("option",{value:"upi",children:"UPI"}),s.jsx("option",{value:"card",children:"Card"}),s.jsx("option",{value:"razorpay",children:"Razorpay"})]})]}),s.jsxs("div",{className:"flex justify-between border-t pt-4 text-lg font-bold",children:[s.jsx("span",{children:"Total"}),s.jsxs("span",{children:["₹",M.toFixed(2)]})]}),s.jsx("button",{type:"button",disabled:O||!x.length,onClick:I,className:"mt-4 w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50",children:O?"Creating Bill...":"Complete Bill"})]})]})]})]})}function H1(){var c;const{id:e}=Kl(),[n,t]=j.useState(null),[r,l]=j.useState(!0),[a,i]=j.useState("");j.useEffect(()=>{o()},[e]);async function o(){var u,f;try{l(!0);const d=await f1(e);t(d.data)}catch(d){console.error(d),i(((f=(u=d.response)==null?void 0:u.data)==null?void 0:f.detail)||"Unable to load bill.")}finally{l(!1)}}return r?s.jsx("div",{className:"p-8 text-center",children:"Loading bill..."}):a?s.jsx("div",{className:"rounded-xl bg-red-50 p-4 text-red-700",children:a}):n?s.jsxs("div",{className:"mx-auto max-w-3xl",children:[s.jsxs("div",{className:"mb-6 flex items-center justify-between",children:[s.jsxs(H,{to:"/admin/billing",className:"flex items-center gap-2",children:[s.jsx(Ln,{className:"h-5 w-5"}),"Billing"]}),s.jsxs("button",{type:"button",onClick:()=>window.print(),className:"flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-white",children:[s.jsx(Pg,{className:"h-4 w-4"}),"Print"]})]}),s.jsxs("div",{className:"rounded-2xl bg-white p-8 shadow-sm",children:[s.jsxs("div",{className:"border-b pb-6",children:[s.jsx("h1",{className:"text-2xl font-bold",children:"Ganga Medicals"}),s.jsxs("p",{className:"text-sm text-slate-500",children:["Invoice #",n.id]})]}),s.jsxs("div",{className:"grid gap-4 border-b py-6 md:grid-cols-2",children:[s.jsxs("div",{children:[s.jsx("div",{className:"text-xs text-slate-500",children:"Customer"}),s.jsx("div",{className:"font-medium",children:n.customer_name||"Walk-in Customer"})]}),s.jsxs("div",{children:[s.jsx("div",{className:"text-xs text-slate-500",children:"Phone"}),s.jsx("div",{children:n.customer_phone||"-"})]}),s.jsxs("div",{children:[s.jsx("div",{className:"text-xs text-slate-500",children:"Payment"}),s.jsx("div",{className:"uppercase",children:n.payment_method||"-"})]}),s.jsxs("div",{children:[s.jsx("div",{className:"text-xs text-slate-500",children:"Status"}),s.jsx("div",{className:"capitalize",children:n.status})]})]}),s.jsxs("div",{className:"py-6",children:[s.jsxs("div",{className:"grid grid-cols-5 gap-3 border-b pb-3 text-xs font-semibold text-slate-500",children:[s.jsx("span",{className:"col-span-2",children:"Product"}),s.jsx("span",{children:"Batch"}),s.jsx("span",{children:"Qty"}),s.jsx("span",{className:"text-right",children:"Amount"})]}),s.jsx("div",{className:"divide-y",children:(c=n.items)==null?void 0:c.map(u=>{var f;return s.jsxs("div",{className:"grid grid-cols-5 gap-3 py-4 text-sm",children:[s.jsx("div",{className:"col-span-2 font-medium",children:(f=u.product)==null?void 0:f.name}),s.jsx("div",{children:u.batch_number||"-"}),s.jsx("div",{children:u.quantity}),s.jsxs("div",{className:"text-right",children:["₹",(Number(u.quantity)*Number(u.unit_price)).toFixed(2)]})]},u.id)})})]}),s.jsxs("div",{className:"ml-auto max-w-xs space-y-3 border-t pt-6",children:[s.jsxs("div",{className:"flex justify-between",children:[s.jsx("span",{children:"Subtotal"}),s.jsxs("span",{children:["₹",Number(n.subtotal||0).toFixed(2)]})]}),s.jsxs("div",{className:"flex justify-between",children:[s.jsx("span",{children:"Discount"}),s.jsxs("span",{children:["₹",Number(n.discount||0).toFixed(2)]})]}),s.jsxs("div",{className:"flex justify-between border-t pt-3 text-lg font-bold",children:[s.jsx("span",{children:"Total"}),s.jsxs("span",{children:["₹",Number(n.total_amount||0).toFixed(2)]})]})]})]})]}):null}function q1(){const[e,n]=j.useState([]),[t,r]=j.useState(!0),[l,a]=j.useState("");j.useEffect(()=>{i()},[]);async function i(){var o,c,u;try{r(!0);const f=await Gm();n(((o=f.data)==null?void 0:o.results)||f.data||[])}catch(f){console.error(f),a(((u=(c=f.response)==null?void 0:c.data)==null?void 0:u.detail)||"Unable to load sales.")}finally{r(!1)}}return s.jsxs("div",{className:"mx-auto max-w-7xl space-y-6",children:[s.jsxs("div",{className:"flex items-center gap-4",children:[s.jsx(H,{to:"/admin/billing",className:"rounded-xl border bg-white p-2",children:s.jsx(Ln,{className:"h-5 w-5"})}),s.jsxs("div",{children:[s.jsx("h1",{className:"text-2xl font-bold",children:"Sales History"}),s.jsx("p",{className:"text-sm text-slate-500",children:"View completed and previous bills"})]})]}),l&&s.jsx("div",{className:"rounded-xl bg-red-50 p-4 text-red-700",children:l}),s.jsx("div",{className:"overflow-hidden rounded-2xl bg-white shadow-sm",children:t?s.jsx("div",{className:"p-8 text-center",children:"Loading sales..."}):s.jsx("div",{className:"overflow-x-auto",children:s.jsxs("table",{className:"w-full text-sm",children:[s.jsx("thead",{className:"bg-slate-50 text-left",children:s.jsxs("tr",{children:[s.jsx("th",{className:"px-5 py-4",children:"Bill"}),s.jsx("th",{className:"px-5 py-4",children:"Customer"}),s.jsx("th",{className:"px-5 py-4",children:"Payment"}),s.jsx("th",{className:"px-5 py-4",children:"Status"}),s.jsx("th",{className:"px-5 py-4",children:"Total"}),s.jsx("th",{className:"px-5 py-4"})]})}),s.jsx("tbody",{className:"divide-y",children:e.map(o=>s.jsxs("tr",{children:[s.jsxs("td",{className:"px-5 py-4 font-medium",children:["#",o.id]}),s.jsx("td",{className:"px-5 py-4",children:o.customer_name||"Walk-in Customer"}),s.jsx("td",{className:"px-5 py-4 uppercase",children:o.payment_method||"-"}),s.jsx("td",{className:"px-5 py-4 capitalize",children:o.status}),s.jsxs("td",{className:"px-5 py-4 font-semibold",children:["₹",Number(o.total_amount).toFixed(2)]}),s.jsx("td",{className:"px-5 py-4",children:s.jsx(H,{to:`/admin/billing/${o.id}`,className:"inline-flex rounded-lg border p-2",children:s.jsx(as,{className:"h-4 w-4"})})})]},o.id))})]})})})]})}function V1(){return s.jsxs("div",{className:"min-h-screen bg-gray-50",children:[s.jsx(L1,{}),s.jsx("main",{className:"p-4",children:s.jsxs(w0,{children:[s.jsx(ee,{path:"/",element:s.jsx(Ir,{to:"/products",replace:!0})}),s.jsx(ee,{path:"/register",element:s.jsx(b1,{})}),s.jsx(ee,{path:"/login",element:s.jsx(N1,{})}),s.jsx(ee,{path:"/forgot-password",element:s.jsx(k1,{})}),s.jsx(ee,{path:"/reset-password/:uid/:token",element:s.jsx(S1,{})}),s.jsx(ee,{path:"/products",element:s.jsx(M1,{})}),s.jsx(ee,{path:"/products/:id",element:s.jsx(F1,{})}),s.jsx(ee,{path:"/profile",element:s.jsx(Ae,{children:s.jsx(D1,{})})}),s.jsx(ee,{path:"/cart",element:s.jsx(Ae,{children:s.jsx(I1,{})})}),s.jsx(ee,{path:"/checkout",element:s.jsx(Ae,{children:s.jsx(U1,{})})}),s.jsx(ee,{path:"/admin",element:s.jsx(Ae,{adminOnly:!0,children:s.jsx(_1,{})})}),s.jsx(ee,{path:"/admin/billing",element:s.jsx(Ae,{adminOnly:!0,children:s.jsx(B1,{})})}),s.jsx(ee,{path:"/admin/billing/new",element:s.jsx(Ae,{adminOnly:!0,children:s.jsx($1,{})})}),s.jsx(ee,{path:"/admin/billing/:id",element:s.jsx(Ae,{adminOnly:!0,children:s.jsx(H1,{})})}),s.jsx(ee,{path:"/admin/billing/history",element:s.jsx(Ae,{adminOnly:!0,children:s.jsx(q1,{})})}),s.jsx(ee,{path:"/admin/products",element:s.jsx(Ae,{adminOnly:!0,children:s.jsx(E1,{})})}),s.jsx(ee,{path:"/admin/products/create",element:s.jsx(Ae,{adminOnly:!0,children:s.jsx(Bu,{})})}),s.jsx(ee,{path:"/admin/products/:id/edit",element:s.jsx(Ae,{adminOnly:!0,children:s.jsx(Bu,{})})}),s.jsx(ee,{path:"/admin/inventory",element:s.jsx(Ae,{adminOnly:!0,children:s.jsx(R1,{})})}),s.jsx(ee,{path:"/admin/products/low_stock",element:s.jsx(Ae,{adminOnly:!0,children:s.jsx(C1,{})})}),s.jsx(ee,{path:"/admin/products/expiring_soon",element:s.jsx(Ae,{adminOnly:!0,children:s.jsx(P1,{})})}),s.jsx(ee,{path:"/tailwind-test",element:s.jsx(Ir,{to:"/products",replace:!0})}),s.jsx(ee,{path:"*",element:s.jsx(Ir,{to:"/",replace:!0})})]})})]})}rm(document.getElementById("root")).render(s.jsx(Zu.StrictMode,{children:s.jsx(E0,{future:{v7_startTransition:!0,v7_relativeSplatPath:!0},children:s.jsx(j1,{children:s.jsx(z1,{children:s.jsx(V1,{})})})})}));
