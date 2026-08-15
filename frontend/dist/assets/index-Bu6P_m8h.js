function Qm(e,n){for(var t=0;t<n.length;t++){const r=n[t];if(typeof r!="string"&&!Array.isArray(r)){for(const l in r)if(l!=="default"&&!(l in e)){const a=Object.getOwnPropertyDescriptor(r,l);a&&Object.defineProperty(e,l,a.get?a:{enumerable:!0,get:()=>r[l]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const a of l)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(l){const a={};return l.integrity&&(a.integrity=l.integrity),l.referrerPolicy&&(a.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?a.credentials="include":l.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(l){if(l.ep)return;l.ep=!0;const a=t(l);fetch(l.href,a)}})();function Km(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Uu={exports:{}},_l={},$u={exports:{}},F={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ls=Symbol.for("react.element"),Gm=Symbol.for("react.portal"),Xm=Symbol.for("react.fragment"),Jm=Symbol.for("react.strict_mode"),Ym=Symbol.for("react.profiler"),Zm=Symbol.for("react.provider"),eh=Symbol.for("react.context"),nh=Symbol.for("react.forward_ref"),th=Symbol.for("react.suspense"),rh=Symbol.for("react.memo"),sh=Symbol.for("react.lazy"),Xo=Symbol.iterator;function lh(e){return e===null||typeof e!="object"?null:(e=Xo&&e[Xo]||e["@@iterator"],typeof e=="function"?e:null)}var Bu={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Hu=Object.assign,Vu={};function tr(e,n,t){this.props=e,this.context=n,this.refs=Vu,this.updater=t||Bu}tr.prototype.isReactComponent={};tr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};tr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Wu(){}Wu.prototype=tr.prototype;function Mi(e,n,t){this.props=e,this.context=n,this.refs=Vu,this.updater=t||Bu}var Di=Mi.prototype=new Wu;Di.constructor=Mi;Hu(Di,tr.prototype);Di.isPureReactComponent=!0;var Jo=Array.isArray,qu=Object.prototype.hasOwnProperty,zi={current:null},Qu={key:!0,ref:!0,__self:!0,__source:!0};function Ku(e,n,t){var r,l={},a=null,i=null;if(n!=null)for(r in n.ref!==void 0&&(i=n.ref),n.key!==void 0&&(a=""+n.key),n)qu.call(n,r)&&!Qu.hasOwnProperty(r)&&(l[r]=n[r]);var o=arguments.length-2;if(o===1)l.children=t;else if(1<o){for(var c=Array(o),u=0;u<o;u++)c[u]=arguments[u+2];l.children=c}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)l[r]===void 0&&(l[r]=o[r]);return{$$typeof:ls,type:e,key:a,ref:i,props:l,_owner:zi.current}}function ah(e,n){return{$$typeof:ls,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function Fi(e){return typeof e=="object"&&e!==null&&e.$$typeof===ls}function ih(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Yo=/\/+/g;function Gl(e,n){return typeof e=="object"&&e!==null&&e.key!=null?ih(""+e.key):n.toString(36)}function Ms(e,n,t,r,l){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(a){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case ls:case Gm:i=!0}}if(i)return i=e,l=l(i),e=r===""?"."+Gl(i,0):r,Jo(l)?(t="",e!=null&&(t=e.replace(Yo,"$&/")+"/"),Ms(l,n,t,"",function(u){return u})):l!=null&&(Fi(l)&&(l=ah(l,t+(!l.key||i&&i.key===l.key?"":(""+l.key).replace(Yo,"$&/")+"/")+e)),n.push(l)),1;if(i=0,r=r===""?".":r+":",Jo(e))for(var o=0;o<e.length;o++){a=e[o];var c=r+Gl(a,o);i+=Ms(a,n,t,c,l)}else if(c=lh(e),typeof c=="function")for(e=c.call(e),o=0;!(a=e.next()).done;)a=a.value,c=r+Gl(a,o++),i+=Ms(a,n,t,c,l);else if(a==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return i}function xs(e,n,t){if(e==null)return e;var r=[],l=0;return Ms(e,r,"","",function(a){return n.call(t,a,l++)}),r}function oh(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var ke={current:null},Ds={transition:null},ch={ReactCurrentDispatcher:ke,ReactCurrentBatchConfig:Ds,ReactCurrentOwner:zi};function Gu(){throw Error("act(...) is not supported in production builds of React.")}F.Children={map:xs,forEach:function(e,n,t){xs(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return xs(e,function(){n++}),n},toArray:function(e){return xs(e,function(n){return n})||[]},only:function(e){if(!Fi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};F.Component=tr;F.Fragment=Xm;F.Profiler=Ym;F.PureComponent=Mi;F.StrictMode=Jm;F.Suspense=th;F.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ch;F.act=Gu;F.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Hu({},e.props),l=e.key,a=e.ref,i=e._owner;if(n!=null){if(n.ref!==void 0&&(a=n.ref,i=zi.current),n.key!==void 0&&(l=""+n.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(c in n)qu.call(n,c)&&!Qu.hasOwnProperty(c)&&(r[c]=n[c]===void 0&&o!==void 0?o[c]:n[c])}var c=arguments.length-2;if(c===1)r.children=t;else if(1<c){o=Array(c);for(var u=0;u<c;u++)o[u]=arguments[u+2];r.children=o}return{$$typeof:ls,type:e.type,key:l,ref:a,props:r,_owner:i}};F.createContext=function(e){return e={$$typeof:eh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Zm,_context:e},e.Consumer=e};F.createElement=Ku;F.createFactory=function(e){var n=Ku.bind(null,e);return n.type=e,n};F.createRef=function(){return{current:null}};F.forwardRef=function(e){return{$$typeof:nh,render:e}};F.isValidElement=Fi;F.lazy=function(e){return{$$typeof:sh,_payload:{_status:-1,_result:e},_init:oh}};F.memo=function(e,n){return{$$typeof:rh,type:e,compare:n===void 0?null:n}};F.startTransition=function(e){var n=Ds.transition;Ds.transition={};try{e()}finally{Ds.transition=n}};F.unstable_act=Gu;F.useCallback=function(e,n){return ke.current.useCallback(e,n)};F.useContext=function(e){return ke.current.useContext(e)};F.useDebugValue=function(){};F.useDeferredValue=function(e){return ke.current.useDeferredValue(e)};F.useEffect=function(e,n){return ke.current.useEffect(e,n)};F.useId=function(){return ke.current.useId()};F.useImperativeHandle=function(e,n,t){return ke.current.useImperativeHandle(e,n,t)};F.useInsertionEffect=function(e,n){return ke.current.useInsertionEffect(e,n)};F.useLayoutEffect=function(e,n){return ke.current.useLayoutEffect(e,n)};F.useMemo=function(e,n){return ke.current.useMemo(e,n)};F.useReducer=function(e,n,t){return ke.current.useReducer(e,n,t)};F.useRef=function(e){return ke.current.useRef(e)};F.useState=function(e){return ke.current.useState(e)};F.useSyncExternalStore=function(e,n,t){return ke.current.useSyncExternalStore(e,n,t)};F.useTransition=function(){return ke.current.useTransition()};F.version="18.3.1";$u.exports=F;var N=$u.exports;const Xu=Km(N),uh=Qm({__proto__:null,default:Xu},[N]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dh=N,fh=Symbol.for("react.element"),mh=Symbol.for("react.fragment"),hh=Object.prototype.hasOwnProperty,ph=dh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,xh={key:!0,ref:!0,__self:!0,__source:!0};function Ju(e,n,t){var r,l={},a=null,i=null;t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),n.ref!==void 0&&(i=n.ref);for(r in n)hh.call(n,r)&&!xh.hasOwnProperty(r)&&(l[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)l[r]===void 0&&(l[r]=n[r]);return{$$typeof:fh,type:e,key:a,ref:i,props:l,_owner:ph.current}}_l.Fragment=mh;_l.jsx=Ju;_l.jsxs=Ju;Uu.exports=_l;var s=Uu.exports,Yu={exports:{}},Ue={},Zu={exports:{}},ed={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(P,A){var T=P.length;P.push(A);e:for(;0<T;){var z=T-1>>>1,V=P[z];if(0<l(V,A))P[z]=A,P[T]=V,T=z;else break e}}function t(P){return P.length===0?null:P[0]}function r(P){if(P.length===0)return null;var A=P[0],T=P.pop();if(T!==A){P[0]=T;e:for(var z=0,V=P.length,Xe=V>>>1;z<Xe;){var Ae=2*(z+1)-1,St=P[Ae],I=Ae+1,ue=P[I];if(0>l(St,T))I<V&&0>l(ue,St)?(P[z]=ue,P[I]=T,z=I):(P[z]=St,P[Ae]=T,z=Ae);else if(I<V&&0>l(ue,T))P[z]=ue,P[I]=T,z=I;else break e}}return A}function l(P,A){var T=P.sortIndex-A.sortIndex;return T!==0?T:P.id-A.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var i=Date,o=i.now();e.unstable_now=function(){return i.now()-o}}var c=[],u=[],f=1,d=null,p=3,g=!1,y=!1,v=!1,j=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(P){for(var A=t(u);A!==null;){if(A.callback===null)r(u);else if(A.startTime<=P)r(u),A.sortIndex=A.expirationTime,n(c,A);else break;A=t(u)}}function b(P){if(v=!1,x(P),!y)if(t(c)!==null)y=!0,hn(k);else{var A=t(u);A!==null&&nt(b,A.startTime-P)}}function k(P,A){y=!1,v&&(v=!1,m(O),O=-1),g=!0;var T=p;try{for(x(A),d=t(c);d!==null&&(!(d.expirationTime>A)||P&&!re());){var z=d.callback;if(typeof z=="function"){d.callback=null,p=d.priorityLevel;var V=z(d.expirationTime<=A);A=e.unstable_now(),typeof V=="function"?d.callback=V:d===t(c)&&r(c),x(A)}else r(c);d=t(c)}if(d!==null)var Xe=!0;else{var Ae=t(u);Ae!==null&&nt(b,Ae.startTime-A),Xe=!1}return Xe}finally{d=null,p=T,g=!1}}var S=!1,_=null,O=-1,H=5,L=-1;function re(){return!(e.unstable_now()-L<H)}function ln(){if(_!==null){var P=e.unstable_now();L=P;var A=!0;try{A=_(!0,P)}finally{A?_n():(S=!1,_=null)}}else S=!1}var _n;if(typeof h=="function")_n=function(){h(ln)};else if(typeof MessageChannel<"u"){var Te=new MessageChannel,kt=Te.port2;Te.port1.onmessage=ln,_n=function(){kt.postMessage(null)}}else _n=function(){j(ln,0)};function hn(P){_=P,S||(S=!0,_n())}function nt(P,A){O=j(function(){P(e.unstable_now())},A)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(P){P.callback=null},e.unstable_continueExecution=function(){y||g||(y=!0,hn(k))},e.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<P?Math.floor(1e3/P):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return t(c)},e.unstable_next=function(P){switch(p){case 1:case 2:case 3:var A=3;break;default:A=p}var T=p;p=A;try{return P()}finally{p=T}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(P,A){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var T=p;p=P;try{return A()}finally{p=T}},e.unstable_scheduleCallback=function(P,A,T){var z=e.unstable_now();switch(typeof T=="object"&&T!==null?(T=T.delay,T=typeof T=="number"&&0<T?z+T:z):T=z,P){case 1:var V=-1;break;case 2:V=250;break;case 5:V=1073741823;break;case 4:V=1e4;break;default:V=5e3}return V=T+V,P={id:f++,callback:A,priorityLevel:P,startTime:T,expirationTime:V,sortIndex:-1},T>z?(P.sortIndex=T,n(u,P),t(c)===null&&P===t(u)&&(v?(m(O),O=-1):v=!0,nt(b,T-z))):(P.sortIndex=V,n(c,P),y||g||(y=!0,hn(k))),P},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(P){var A=p;return function(){var T=p;p=A;try{return P.apply(this,arguments)}finally{p=T}}}})(ed);Zu.exports=ed;var gh=Zu.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yh=N,Ie=gh;function E(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var nd=new Set,Fr={};function Nt(e,n){qt(e,n),qt(e+"Capture",n)}function qt(e,n){for(Fr[e]=n,e=0;e<n.length;e++)nd.add(n[e])}var Nn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Aa=Object.prototype.hasOwnProperty,vh=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Zo={},ec={};function wh(e){return Aa.call(ec,e)?!0:Aa.call(Zo,e)?!1:vh.test(e)?ec[e]=!0:(Zo[e]=!0,!1)}function jh(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Nh(e,n,t,r){if(n===null||typeof n>"u"||jh(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Se(e,n,t,r,l,a,i){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=a,this.removeEmptyString=i}var pe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){pe[e]=new Se(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];pe[n]=new Se(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){pe[e]=new Se(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){pe[e]=new Se(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){pe[e]=new Se(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){pe[e]=new Se(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){pe[e]=new Se(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){pe[e]=new Se(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){pe[e]=new Se(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ii=/[\-:]([a-z])/g;function Ui(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(Ii,Ui);pe[n]=new Se(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(Ii,Ui);pe[n]=new Se(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(Ii,Ui);pe[n]=new Se(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){pe[e]=new Se(e,1,!1,e.toLowerCase(),null,!1,!1)});pe.xlinkHref=new Se("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){pe[e]=new Se(e,1,!1,e.toLowerCase(),null,!0,!0)});function $i(e,n,t,r){var l=pe.hasOwnProperty(n)?pe[n]:null;(l!==null?l.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Nh(n,t,l,r)&&(t=null),r||l===null?wh(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):l.mustUseProperty?e[l.propertyName]=t===null?l.type===3?!1:"":t:(n=l.attributeName,r=l.attributeNamespace,t===null?e.removeAttribute(n):(l=l.type,t=l===3||l===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var En=yh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,gs=Symbol.for("react.element"),_t=Symbol.for("react.portal"),Pt=Symbol.for("react.fragment"),Bi=Symbol.for("react.strict_mode"),Ma=Symbol.for("react.profiler"),td=Symbol.for("react.provider"),rd=Symbol.for("react.context"),Hi=Symbol.for("react.forward_ref"),Da=Symbol.for("react.suspense"),za=Symbol.for("react.suspense_list"),Vi=Symbol.for("react.memo"),Ln=Symbol.for("react.lazy"),sd=Symbol.for("react.offscreen"),nc=Symbol.iterator;function dr(e){return e===null||typeof e!="object"?null:(e=nc&&e[nc]||e["@@iterator"],typeof e=="function"?e:null)}var Y=Object.assign,Xl;function br(e){if(Xl===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Xl=n&&n[1]||""}return`
`+Xl+e}var Jl=!1;function Yl(e,n){if(!e||Jl)return"";Jl=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(u){var r=u}Reflect.construct(e,[],n)}else{try{n.call()}catch(u){r=u}e.call(n.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var l=u.stack.split(`
`),a=r.stack.split(`
`),i=l.length-1,o=a.length-1;1<=i&&0<=o&&l[i]!==a[o];)o--;for(;1<=i&&0<=o;i--,o--)if(l[i]!==a[o]){if(i!==1||o!==1)do if(i--,o--,0>o||l[i]!==a[o]){var c=`
`+l[i].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=i&&0<=o);break}}}finally{Jl=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?br(e):""}function bh(e){switch(e.tag){case 5:return br(e.type);case 16:return br("Lazy");case 13:return br("Suspense");case 19:return br("SuspenseList");case 0:case 2:case 15:return e=Yl(e.type,!1),e;case 11:return e=Yl(e.type.render,!1),e;case 1:return e=Yl(e.type,!0),e;default:return""}}function Fa(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Pt:return"Fragment";case _t:return"Portal";case Ma:return"Profiler";case Bi:return"StrictMode";case Da:return"Suspense";case za:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case rd:return(e.displayName||"Context")+".Consumer";case td:return(e._context.displayName||"Context")+".Provider";case Hi:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Vi:return n=e.displayName||null,n!==null?n:Fa(e.type)||"Memo";case Ln:n=e._payload,e=e._init;try{return Fa(e(n))}catch{}}return null}function kh(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Fa(n);case 8:return n===Bi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Gn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ld(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Sh(e){var n=ld(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var l=t.get,a=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(i){r=""+i,a.call(this,i)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ys(e){e._valueTracker||(e._valueTracker=Sh(e))}function ad(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=ld(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Js(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ia(e,n){var t=n.checked;return Y({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function tc(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Gn(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function id(e,n){n=n.checked,n!=null&&$i(e,"checked",n,!1)}function Ua(e,n){id(e,n);var t=Gn(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?$a(e,n.type,t):n.hasOwnProperty("defaultValue")&&$a(e,n.type,Gn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function rc(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function $a(e,n,t){(n!=="number"||Js(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var kr=Array.isArray;function Ut(e,n,t,r){if(e=e.options,n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Gn(t),n=null,l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function Ba(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(E(91));return Y({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function sc(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(E(92));if(kr(t)){if(1<t.length)throw Error(E(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Gn(t)}}function od(e,n){var t=Gn(n.value),r=Gn(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function lc(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function cd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ha(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?cd(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var vs,ud=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,l){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,l)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(vs=vs||document.createElement("div"),vs.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=vs.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Ir(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Cr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Eh=["Webkit","ms","Moz","O"];Object.keys(Cr).forEach(function(e){Eh.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Cr[n]=Cr[e]})});function dd(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Cr.hasOwnProperty(e)&&Cr[e]?(""+n).trim():n+"px"}function fd(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,l=dd(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,l):e[t]=l}}var Ch=Y({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Va(e,n){if(n){if(Ch[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(E(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(E(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(E(61))}if(n.style!=null&&typeof n.style!="object")throw Error(E(62))}}function Wa(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var qa=null;function Wi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Qa=null,$t=null,Bt=null;function ac(e){if(e=os(e)){if(typeof Qa!="function")throw Error(E(280));var n=e.stateNode;n&&(n=Tl(n),Qa(e.stateNode,e.type,n))}}function md(e){$t?Bt?Bt.push(e):Bt=[e]:$t=e}function hd(){if($t){var e=$t,n=Bt;if(Bt=$t=null,ac(e),n)for(e=0;e<n.length;e++)ac(n[e])}}function pd(e,n){return e(n)}function xd(){}var Zl=!1;function gd(e,n,t){if(Zl)return e(n,t);Zl=!0;try{return pd(e,n,t)}finally{Zl=!1,($t!==null||Bt!==null)&&(xd(),hd())}}function Ur(e,n){var t=e.stateNode;if(t===null)return null;var r=Tl(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(E(231,n,typeof t));return t}var Ka=!1;if(Nn)try{var fr={};Object.defineProperty(fr,"passive",{get:function(){Ka=!0}}),window.addEventListener("test",fr,fr),window.removeEventListener("test",fr,fr)}catch{Ka=!1}function _h(e,n,t,r,l,a,i,o,c){var u=Array.prototype.slice.call(arguments,3);try{n.apply(t,u)}catch(f){this.onError(f)}}var _r=!1,Ys=null,Zs=!1,Ga=null,Ph={onError:function(e){_r=!0,Ys=e}};function Rh(e,n,t,r,l,a,i,o,c){_r=!1,Ys=null,_h.apply(Ph,arguments)}function Oh(e,n,t,r,l,a,i,o,c){if(Rh.apply(this,arguments),_r){if(_r){var u=Ys;_r=!1,Ys=null}else throw Error(E(198));Zs||(Zs=!0,Ga=u)}}function bt(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function yd(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function ic(e){if(bt(e)!==e)throw Error(E(188))}function Lh(e){var n=e.alternate;if(!n){if(n=bt(e),n===null)throw Error(E(188));return n!==e?null:e}for(var t=e,r=n;;){var l=t.return;if(l===null)break;var a=l.alternate;if(a===null){if(r=l.return,r!==null){t=r;continue}break}if(l.child===a.child){for(a=l.child;a;){if(a===t)return ic(l),e;if(a===r)return ic(l),n;a=a.sibling}throw Error(E(188))}if(t.return!==r.return)t=l,r=a;else{for(var i=!1,o=l.child;o;){if(o===t){i=!0,t=l,r=a;break}if(o===r){i=!0,r=l,t=a;break}o=o.sibling}if(!i){for(o=a.child;o;){if(o===t){i=!0,t=a,r=l;break}if(o===r){i=!0,r=a,t=l;break}o=o.sibling}if(!i)throw Error(E(189))}}if(t.alternate!==r)throw Error(E(190))}if(t.tag!==3)throw Error(E(188));return t.stateNode.current===t?e:n}function vd(e){return e=Lh(e),e!==null?wd(e):null}function wd(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=wd(e);if(n!==null)return n;e=e.sibling}return null}var jd=Ie.unstable_scheduleCallback,oc=Ie.unstable_cancelCallback,Th=Ie.unstable_shouldYield,Ah=Ie.unstable_requestPaint,ne=Ie.unstable_now,Mh=Ie.unstable_getCurrentPriorityLevel,qi=Ie.unstable_ImmediatePriority,Nd=Ie.unstable_UserBlockingPriority,el=Ie.unstable_NormalPriority,Dh=Ie.unstable_LowPriority,bd=Ie.unstable_IdlePriority,Pl=null,un=null;function zh(e){if(un&&typeof un.onCommitFiberRoot=="function")try{un.onCommitFiberRoot(Pl,e,void 0,(e.current.flags&128)===128)}catch{}}var nn=Math.clz32?Math.clz32:Uh,Fh=Math.log,Ih=Math.LN2;function Uh(e){return e>>>=0,e===0?32:31-(Fh(e)/Ih|0)|0}var ws=64,js=4194304;function Sr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function nl(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,l=e.suspendedLanes,a=e.pingedLanes,i=t&268435455;if(i!==0){var o=i&~l;o!==0?r=Sr(o):(a&=i,a!==0&&(r=Sr(a)))}else i=t&~l,i!==0?r=Sr(i):a!==0&&(r=Sr(a));if(r===0)return 0;if(n!==0&&n!==r&&!(n&l)&&(l=r&-r,a=n&-n,l>=a||l===16&&(a&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-nn(n),l=1<<t,r|=e[t],n&=~l;return r}function $h(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bh(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,a=e.pendingLanes;0<a;){var i=31-nn(a),o=1<<i,c=l[i];c===-1?(!(o&t)||o&r)&&(l[i]=$h(o,n)):c<=n&&(e.expiredLanes|=o),a&=~o}}function Xa(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function kd(){var e=ws;return ws<<=1,!(ws&4194240)&&(ws=64),e}function ea(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function as(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-nn(n),e[n]=t}function Hh(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var l=31-nn(t),a=1<<l;n[l]=0,r[l]=-1,e[l]=-1,t&=~a}}function Qi(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-nn(t),l=1<<r;l&n|e[r]&n&&(e[r]|=n),t&=~l}}var B=0;function Sd(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Ed,Ki,Cd,_d,Pd,Ja=!1,Ns=[],In=null,Un=null,$n=null,$r=new Map,Br=new Map,An=[],Vh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function cc(e,n){switch(e){case"focusin":case"focusout":In=null;break;case"dragenter":case"dragleave":Un=null;break;case"mouseover":case"mouseout":$n=null;break;case"pointerover":case"pointerout":$r.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Br.delete(n.pointerId)}}function mr(e,n,t,r,l,a){return e===null||e.nativeEvent!==a?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:a,targetContainers:[l]},n!==null&&(n=os(n),n!==null&&Ki(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function Wh(e,n,t,r,l){switch(n){case"focusin":return In=mr(In,e,n,t,r,l),!0;case"dragenter":return Un=mr(Un,e,n,t,r,l),!0;case"mouseover":return $n=mr($n,e,n,t,r,l),!0;case"pointerover":var a=l.pointerId;return $r.set(a,mr($r.get(a)||null,e,n,t,r,l)),!0;case"gotpointercapture":return a=l.pointerId,Br.set(a,mr(Br.get(a)||null,e,n,t,r,l)),!0}return!1}function Rd(e){var n=lt(e.target);if(n!==null){var t=bt(n);if(t!==null){if(n=t.tag,n===13){if(n=yd(t),n!==null){e.blockedOn=n,Pd(e.priority,function(){Cd(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function zs(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Ya(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);qa=r,t.target.dispatchEvent(r),qa=null}else return n=os(t),n!==null&&Ki(n),e.blockedOn=t,!1;n.shift()}return!0}function uc(e,n,t){zs(e)&&t.delete(n)}function qh(){Ja=!1,In!==null&&zs(In)&&(In=null),Un!==null&&zs(Un)&&(Un=null),$n!==null&&zs($n)&&($n=null),$r.forEach(uc),Br.forEach(uc)}function hr(e,n){e.blockedOn===n&&(e.blockedOn=null,Ja||(Ja=!0,Ie.unstable_scheduleCallback(Ie.unstable_NormalPriority,qh)))}function Hr(e){function n(l){return hr(l,e)}if(0<Ns.length){hr(Ns[0],e);for(var t=1;t<Ns.length;t++){var r=Ns[t];r.blockedOn===e&&(r.blockedOn=null)}}for(In!==null&&hr(In,e),Un!==null&&hr(Un,e),$n!==null&&hr($n,e),$r.forEach(n),Br.forEach(n),t=0;t<An.length;t++)r=An[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<An.length&&(t=An[0],t.blockedOn===null);)Rd(t),t.blockedOn===null&&An.shift()}var Ht=En.ReactCurrentBatchConfig,tl=!0;function Qh(e,n,t,r){var l=B,a=Ht.transition;Ht.transition=null;try{B=1,Gi(e,n,t,r)}finally{B=l,Ht.transition=a}}function Kh(e,n,t,r){var l=B,a=Ht.transition;Ht.transition=null;try{B=4,Gi(e,n,t,r)}finally{B=l,Ht.transition=a}}function Gi(e,n,t,r){if(tl){var l=Ya(e,n,t,r);if(l===null)ua(e,n,r,rl,t),cc(e,r);else if(Wh(l,e,n,t,r))r.stopPropagation();else if(cc(e,r),n&4&&-1<Vh.indexOf(e)){for(;l!==null;){var a=os(l);if(a!==null&&Ed(a),a=Ya(e,n,t,r),a===null&&ua(e,n,r,rl,t),a===l)break;l=a}l!==null&&r.stopPropagation()}else ua(e,n,r,null,t)}}var rl=null;function Ya(e,n,t,r){if(rl=null,e=Wi(r),e=lt(e),e!==null)if(n=bt(e),n===null)e=null;else if(t=n.tag,t===13){if(e=yd(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return rl=e,null}function Od(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Mh()){case qi:return 1;case Nd:return 4;case el:case Dh:return 16;case bd:return 536870912;default:return 16}default:return 16}}var Dn=null,Xi=null,Fs=null;function Ld(){if(Fs)return Fs;var e,n=Xi,t=n.length,r,l="value"in Dn?Dn.value:Dn.textContent,a=l.length;for(e=0;e<t&&n[e]===l[e];e++);var i=t-e;for(r=1;r<=i&&n[t-r]===l[a-r];r++);return Fs=l.slice(e,1<r?1-r:void 0)}function Is(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function bs(){return!0}function dc(){return!1}function $e(e){function n(t,r,l,a,i){this._reactName=t,this._targetInst=l,this.type=r,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?bs:dc,this.isPropagationStopped=dc,this}return Y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=bs)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=bs)},persist:function(){},isPersistent:bs}),n}var rr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ji=$e(rr),is=Y({},rr,{view:0,detail:0}),Gh=$e(is),na,ta,pr,Rl=Y({},is,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==pr&&(pr&&e.type==="mousemove"?(na=e.screenX-pr.screenX,ta=e.screenY-pr.screenY):ta=na=0,pr=e),na)},movementY:function(e){return"movementY"in e?e.movementY:ta}}),fc=$e(Rl),Xh=Y({},Rl,{dataTransfer:0}),Jh=$e(Xh),Yh=Y({},is,{relatedTarget:0}),ra=$e(Yh),Zh=Y({},rr,{animationName:0,elapsedTime:0,pseudoElement:0}),ep=$e(Zh),np=Y({},rr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),tp=$e(np),rp=Y({},rr,{data:0}),mc=$e(rp),sp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ap={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ip(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=ap[e])?!!n[e]:!1}function Yi(){return ip}var op=Y({},is,{key:function(e){if(e.key){var n=sp[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Is(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?lp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yi,charCode:function(e){return e.type==="keypress"?Is(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Is(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),cp=$e(op),up=Y({},Rl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hc=$e(up),dp=Y({},is,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yi}),fp=$e(dp),mp=Y({},rr,{propertyName:0,elapsedTime:0,pseudoElement:0}),hp=$e(mp),pp=Y({},Rl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),xp=$e(pp),gp=[9,13,27,32],Zi=Nn&&"CompositionEvent"in window,Pr=null;Nn&&"documentMode"in document&&(Pr=document.documentMode);var yp=Nn&&"TextEvent"in window&&!Pr,Td=Nn&&(!Zi||Pr&&8<Pr&&11>=Pr),pc=" ",xc=!1;function Ad(e,n){switch(e){case"keyup":return gp.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Md(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Rt=!1;function vp(e,n){switch(e){case"compositionend":return Md(n);case"keypress":return n.which!==32?null:(xc=!0,pc);case"textInput":return e=n.data,e===pc&&xc?null:e;default:return null}}function wp(e,n){if(Rt)return e==="compositionend"||!Zi&&Ad(e,n)?(e=Ld(),Fs=Xi=Dn=null,Rt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Td&&n.locale!=="ko"?null:n.data;default:return null}}var jp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function gc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!jp[e.type]:n==="textarea"}function Dd(e,n,t,r){md(r),n=sl(n,"onChange"),0<n.length&&(t=new Ji("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Rr=null,Vr=null;function Np(e){Qd(e,0)}function Ol(e){var n=Tt(e);if(ad(n))return e}function bp(e,n){if(e==="change")return n}var zd=!1;if(Nn){var sa;if(Nn){var la="oninput"in document;if(!la){var yc=document.createElement("div");yc.setAttribute("oninput","return;"),la=typeof yc.oninput=="function"}sa=la}else sa=!1;zd=sa&&(!document.documentMode||9<document.documentMode)}function vc(){Rr&&(Rr.detachEvent("onpropertychange",Fd),Vr=Rr=null)}function Fd(e){if(e.propertyName==="value"&&Ol(Vr)){var n=[];Dd(n,Vr,e,Wi(e)),gd(Np,n)}}function kp(e,n,t){e==="focusin"?(vc(),Rr=n,Vr=t,Rr.attachEvent("onpropertychange",Fd)):e==="focusout"&&vc()}function Sp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ol(Vr)}function Ep(e,n){if(e==="click")return Ol(n)}function Cp(e,n){if(e==="input"||e==="change")return Ol(n)}function _p(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var rn=typeof Object.is=="function"?Object.is:_p;function Wr(e,n){if(rn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var l=t[r];if(!Aa.call(n,l)||!rn(e[l],n[l]))return!1}return!0}function wc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function jc(e,n){var t=wc(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=wc(t)}}function Id(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Id(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Ud(){for(var e=window,n=Js();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Js(e.document)}return n}function eo(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Pp(e){var n=Ud(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Id(t.ownerDocument.documentElement,t)){if(r!==null&&eo(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=t.textContent.length,a=Math.min(r.start,l);r=r.end===void 0?a:Math.min(r.end,l),!e.extend&&a>r&&(l=r,r=a,a=l),l=jc(t,a);var i=jc(t,r);l&&i&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),a>r?(e.addRange(n),e.extend(i.node,i.offset)):(n.setEnd(i.node,i.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Rp=Nn&&"documentMode"in document&&11>=document.documentMode,Ot=null,Za=null,Or=null,ei=!1;function Nc(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ei||Ot==null||Ot!==Js(r)||(r=Ot,"selectionStart"in r&&eo(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Or&&Wr(Or,r)||(Or=r,r=sl(Za,"onSelect"),0<r.length&&(n=new Ji("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Ot)))}function ks(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Lt={animationend:ks("Animation","AnimationEnd"),animationiteration:ks("Animation","AnimationIteration"),animationstart:ks("Animation","AnimationStart"),transitionend:ks("Transition","TransitionEnd")},aa={},$d={};Nn&&($d=document.createElement("div").style,"AnimationEvent"in window||(delete Lt.animationend.animation,delete Lt.animationiteration.animation,delete Lt.animationstart.animation),"TransitionEvent"in window||delete Lt.transitionend.transition);function Ll(e){if(aa[e])return aa[e];if(!Lt[e])return e;var n=Lt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in $d)return aa[e]=n[t];return e}var Bd=Ll("animationend"),Hd=Ll("animationiteration"),Vd=Ll("animationstart"),Wd=Ll("transitionend"),qd=new Map,bc="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Jn(e,n){qd.set(e,n),Nt(n,[e])}for(var ia=0;ia<bc.length;ia++){var oa=bc[ia],Op=oa.toLowerCase(),Lp=oa[0].toUpperCase()+oa.slice(1);Jn(Op,"on"+Lp)}Jn(Bd,"onAnimationEnd");Jn(Hd,"onAnimationIteration");Jn(Vd,"onAnimationStart");Jn("dblclick","onDoubleClick");Jn("focusin","onFocus");Jn("focusout","onBlur");Jn(Wd,"onTransitionEnd");qt("onMouseEnter",["mouseout","mouseover"]);qt("onMouseLeave",["mouseout","mouseover"]);qt("onPointerEnter",["pointerout","pointerover"]);qt("onPointerLeave",["pointerout","pointerover"]);Nt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Nt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Nt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Nt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Nt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Nt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Er="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Tp=new Set("cancel close invalid load scroll toggle".split(" ").concat(Er));function kc(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Oh(r,n,void 0,e),e.currentTarget=null}function Qd(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],l=r.event;r=r.listeners;e:{var a=void 0;if(n)for(var i=r.length-1;0<=i;i--){var o=r[i],c=o.instance,u=o.currentTarget;if(o=o.listener,c!==a&&l.isPropagationStopped())break e;kc(l,o,u),a=c}else for(i=0;i<r.length;i++){if(o=r[i],c=o.instance,u=o.currentTarget,o=o.listener,c!==a&&l.isPropagationStopped())break e;kc(l,o,u),a=c}}}if(Zs)throw e=Ga,Zs=!1,Ga=null,e}function Q(e,n){var t=n[li];t===void 0&&(t=n[li]=new Set);var r=e+"__bubble";t.has(r)||(Kd(n,e,2,!1),t.add(r))}function ca(e,n,t){var r=0;n&&(r|=4),Kd(t,e,r,n)}var Ss="_reactListening"+Math.random().toString(36).slice(2);function qr(e){if(!e[Ss]){e[Ss]=!0,nd.forEach(function(t){t!=="selectionchange"&&(Tp.has(t)||ca(t,!1,e),ca(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ss]||(n[Ss]=!0,ca("selectionchange",!1,n))}}function Kd(e,n,t,r){switch(Od(n)){case 1:var l=Qh;break;case 4:l=Kh;break;default:l=Gi}t=l.bind(null,n,t,e),l=void 0,!Ka||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):l!==void 0?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function ua(e,n,t,r,l){var a=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var o=r.stateNode.containerInfo;if(o===l||o.nodeType===8&&o.parentNode===l)break;if(i===4)for(i=r.return;i!==null;){var c=i.tag;if((c===3||c===4)&&(c=i.stateNode.containerInfo,c===l||c.nodeType===8&&c.parentNode===l))return;i=i.return}for(;o!==null;){if(i=lt(o),i===null)return;if(c=i.tag,c===5||c===6){r=a=i;continue e}o=o.parentNode}}r=r.return}gd(function(){var u=a,f=Wi(t),d=[];e:{var p=qd.get(e);if(p!==void 0){var g=Ji,y=e;switch(e){case"keypress":if(Is(t)===0)break e;case"keydown":case"keyup":g=cp;break;case"focusin":y="focus",g=ra;break;case"focusout":y="blur",g=ra;break;case"beforeblur":case"afterblur":g=ra;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=fc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=Jh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=fp;break;case Bd:case Hd:case Vd:g=ep;break;case Wd:g=hp;break;case"scroll":g=Gh;break;case"wheel":g=xp;break;case"copy":case"cut":case"paste":g=tp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=hc}var v=(n&4)!==0,j=!v&&e==="scroll",m=v?p!==null?p+"Capture":null:p;v=[];for(var h=u,x;h!==null;){x=h;var b=x.stateNode;if(x.tag===5&&b!==null&&(x=b,m!==null&&(b=Ur(h,m),b!=null&&v.push(Qr(h,b,x)))),j)break;h=h.return}0<v.length&&(p=new g(p,y,null,t,f),d.push({event:p,listeners:v}))}}if(!(n&7)){e:{if(p=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",p&&t!==qa&&(y=t.relatedTarget||t.fromElement)&&(lt(y)||y[bn]))break e;if((g||p)&&(p=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,g?(y=t.relatedTarget||t.toElement,g=u,y=y?lt(y):null,y!==null&&(j=bt(y),y!==j||y.tag!==5&&y.tag!==6)&&(y=null)):(g=null,y=u),g!==y)){if(v=fc,b="onMouseLeave",m="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(v=hc,b="onPointerLeave",m="onPointerEnter",h="pointer"),j=g==null?p:Tt(g),x=y==null?p:Tt(y),p=new v(b,h+"leave",g,t,f),p.target=j,p.relatedTarget=x,b=null,lt(f)===u&&(v=new v(m,h+"enter",y,t,f),v.target=x,v.relatedTarget=j,b=v),j=b,g&&y)n:{for(v=g,m=y,h=0,x=v;x;x=Et(x))h++;for(x=0,b=m;b;b=Et(b))x++;for(;0<h-x;)v=Et(v),h--;for(;0<x-h;)m=Et(m),x--;for(;h--;){if(v===m||m!==null&&v===m.alternate)break n;v=Et(v),m=Et(m)}v=null}else v=null;g!==null&&Sc(d,p,g,v,!1),y!==null&&j!==null&&Sc(d,j,y,v,!0)}}e:{if(p=u?Tt(u):window,g=p.nodeName&&p.nodeName.toLowerCase(),g==="select"||g==="input"&&p.type==="file")var k=bp;else if(gc(p))if(zd)k=Cp;else{k=Sp;var S=kp}else(g=p.nodeName)&&g.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(k=Ep);if(k&&(k=k(e,u))){Dd(d,k,t,f);break e}S&&S(e,p,u),e==="focusout"&&(S=p._wrapperState)&&S.controlled&&p.type==="number"&&$a(p,"number",p.value)}switch(S=u?Tt(u):window,e){case"focusin":(gc(S)||S.contentEditable==="true")&&(Ot=S,Za=u,Or=null);break;case"focusout":Or=Za=Ot=null;break;case"mousedown":ei=!0;break;case"contextmenu":case"mouseup":case"dragend":ei=!1,Nc(d,t,f);break;case"selectionchange":if(Rp)break;case"keydown":case"keyup":Nc(d,t,f)}var _;if(Zi)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else Rt?Ad(e,t)&&(O="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(O="onCompositionStart");O&&(Td&&t.locale!=="ko"&&(Rt||O!=="onCompositionStart"?O==="onCompositionEnd"&&Rt&&(_=Ld()):(Dn=f,Xi="value"in Dn?Dn.value:Dn.textContent,Rt=!0)),S=sl(u,O),0<S.length&&(O=new mc(O,e,null,t,f),d.push({event:O,listeners:S}),_?O.data=_:(_=Md(t),_!==null&&(O.data=_)))),(_=yp?vp(e,t):wp(e,t))&&(u=sl(u,"onBeforeInput"),0<u.length&&(f=new mc("onBeforeInput","beforeinput",null,t,f),d.push({event:f,listeners:u}),f.data=_))}Qd(d,n)})}function Qr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function sl(e,n){for(var t=n+"Capture",r=[];e!==null;){var l=e,a=l.stateNode;l.tag===5&&a!==null&&(l=a,a=Ur(e,t),a!=null&&r.unshift(Qr(e,a,l)),a=Ur(e,n),a!=null&&r.push(Qr(e,a,l))),e=e.return}return r}function Et(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Sc(e,n,t,r,l){for(var a=n._reactName,i=[];t!==null&&t!==r;){var o=t,c=o.alternate,u=o.stateNode;if(c!==null&&c===r)break;o.tag===5&&u!==null&&(o=u,l?(c=Ur(t,a),c!=null&&i.unshift(Qr(t,c,o))):l||(c=Ur(t,a),c!=null&&i.push(Qr(t,c,o)))),t=t.return}i.length!==0&&e.push({event:n,listeners:i})}var Ap=/\r\n?/g,Mp=/\u0000|\uFFFD/g;function Ec(e){return(typeof e=="string"?e:""+e).replace(Ap,`
`).replace(Mp,"")}function Es(e,n,t){if(n=Ec(n),Ec(e)!==n&&t)throw Error(E(425))}function ll(){}var ni=null,ti=null;function ri(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var si=typeof setTimeout=="function"?setTimeout:void 0,Dp=typeof clearTimeout=="function"?clearTimeout:void 0,Cc=typeof Promise=="function"?Promise:void 0,zp=typeof queueMicrotask=="function"?queueMicrotask:typeof Cc<"u"?function(e){return Cc.resolve(null).then(e).catch(Fp)}:si;function Fp(e){setTimeout(function(){throw e})}function da(e,n){var t=n,r=0;do{var l=t.nextSibling;if(e.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(r===0){e.removeChild(l),Hr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=l}while(t);Hr(n)}function Bn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function _c(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var sr=Math.random().toString(36).slice(2),cn="__reactFiber$"+sr,Kr="__reactProps$"+sr,bn="__reactContainer$"+sr,li="__reactEvents$"+sr,Ip="__reactListeners$"+sr,Up="__reactHandles$"+sr;function lt(e){var n=e[cn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[bn]||t[cn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=_c(e);e!==null;){if(t=e[cn])return t;e=_c(e)}return n}e=t,t=e.parentNode}return null}function os(e){return e=e[cn]||e[bn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Tt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(E(33))}function Tl(e){return e[Kr]||null}var ai=[],At=-1;function Yn(e){return{current:e}}function K(e){0>At||(e.current=ai[At],ai[At]=null,At--)}function W(e,n){At++,ai[At]=e.current,e.current=n}var Xn={},je=Yn(Xn),_e=Yn(!1),ht=Xn;function Qt(e,n){var t=e.type.contextTypes;if(!t)return Xn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var l={},a;for(a in t)l[a]=n[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=l),l}function Pe(e){return e=e.childContextTypes,e!=null}function al(){K(_e),K(je)}function Pc(e,n,t){if(je.current!==Xn)throw Error(E(168));W(je,n),W(_e,t)}function Gd(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var l in r)if(!(l in n))throw Error(E(108,kh(e)||"Unknown",l));return Y({},t,r)}function il(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Xn,ht=je.current,W(je,e),W(_e,_e.current),!0}function Rc(e,n,t){var r=e.stateNode;if(!r)throw Error(E(169));t?(e=Gd(e,n,ht),r.__reactInternalMemoizedMergedChildContext=e,K(_e),K(je),W(je,e)):K(_e),W(_e,t)}var yn=null,Al=!1,fa=!1;function Xd(e){yn===null?yn=[e]:yn.push(e)}function $p(e){Al=!0,Xd(e)}function Zn(){if(!fa&&yn!==null){fa=!0;var e=0,n=B;try{var t=yn;for(B=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}yn=null,Al=!1}catch(l){throw yn!==null&&(yn=yn.slice(e+1)),jd(qi,Zn),l}finally{B=n,fa=!1}}return null}var Mt=[],Dt=0,ol=null,cl=0,Be=[],He=0,pt=null,vn=1,wn="";function rt(e,n){Mt[Dt++]=cl,Mt[Dt++]=ol,ol=e,cl=n}function Jd(e,n,t){Be[He++]=vn,Be[He++]=wn,Be[He++]=pt,pt=e;var r=vn;e=wn;var l=32-nn(r)-1;r&=~(1<<l),t+=1;var a=32-nn(n)+l;if(30<a){var i=l-l%5;a=(r&(1<<i)-1).toString(32),r>>=i,l-=i,vn=1<<32-nn(n)+l|t<<l|r,wn=a+e}else vn=1<<a|t<<l|r,wn=e}function no(e){e.return!==null&&(rt(e,1),Jd(e,1,0))}function to(e){for(;e===ol;)ol=Mt[--Dt],Mt[Dt]=null,cl=Mt[--Dt],Mt[Dt]=null;for(;e===pt;)pt=Be[--He],Be[He]=null,wn=Be[--He],Be[He]=null,vn=Be[--He],Be[He]=null}var Fe=null,ze=null,G=!1,en=null;function Yd(e,n){var t=Ve(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function Oc(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,Fe=e,ze=Bn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,Fe=e,ze=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=pt!==null?{id:vn,overflow:wn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Ve(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,Fe=e,ze=null,!0):!1;default:return!1}}function ii(e){return(e.mode&1)!==0&&(e.flags&128)===0}function oi(e){if(G){var n=ze;if(n){var t=n;if(!Oc(e,n)){if(ii(e))throw Error(E(418));n=Bn(t.nextSibling);var r=Fe;n&&Oc(e,n)?Yd(r,t):(e.flags=e.flags&-4097|2,G=!1,Fe=e)}}else{if(ii(e))throw Error(E(418));e.flags=e.flags&-4097|2,G=!1,Fe=e}}}function Lc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Fe=e}function Cs(e){if(e!==Fe)return!1;if(!G)return Lc(e),G=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!ri(e.type,e.memoizedProps)),n&&(n=ze)){if(ii(e))throw Zd(),Error(E(418));for(;n;)Yd(e,n),n=Bn(n.nextSibling)}if(Lc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){ze=Bn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}ze=null}}else ze=Fe?Bn(e.stateNode.nextSibling):null;return!0}function Zd(){for(var e=ze;e;)e=Bn(e.nextSibling)}function Kt(){ze=Fe=null,G=!1}function ro(e){en===null?en=[e]:en.push(e)}var Bp=En.ReactCurrentBatchConfig;function xr(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(E(309));var r=t.stateNode}if(!r)throw Error(E(147,e));var l=r,a=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===a?n.ref:(n=function(i){var o=l.refs;i===null?delete o[a]:o[a]=i},n._stringRef=a,n)}if(typeof e!="string")throw Error(E(284));if(!t._owner)throw Error(E(290,e))}return e}function _s(e,n){throw e=Object.prototype.toString.call(n),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Tc(e){var n=e._init;return n(e._payload)}function ef(e){function n(m,h){if(e){var x=m.deletions;x===null?(m.deletions=[h],m.flags|=16):x.push(h)}}function t(m,h){if(!e)return null;for(;h!==null;)n(m,h),h=h.sibling;return null}function r(m,h){for(m=new Map;h!==null;)h.key!==null?m.set(h.key,h):m.set(h.index,h),h=h.sibling;return m}function l(m,h){return m=qn(m,h),m.index=0,m.sibling=null,m}function a(m,h,x){return m.index=x,e?(x=m.alternate,x!==null?(x=x.index,x<h?(m.flags|=2,h):x):(m.flags|=2,h)):(m.flags|=1048576,h)}function i(m){return e&&m.alternate===null&&(m.flags|=2),m}function o(m,h,x,b){return h===null||h.tag!==6?(h=va(x,m.mode,b),h.return=m,h):(h=l(h,x),h.return=m,h)}function c(m,h,x,b){var k=x.type;return k===Pt?f(m,h,x.props.children,b,x.key):h!==null&&(h.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Ln&&Tc(k)===h.type)?(b=l(h,x.props),b.ref=xr(m,h,x),b.return=m,b):(b=qs(x.type,x.key,x.props,null,m.mode,b),b.ref=xr(m,h,x),b.return=m,b)}function u(m,h,x,b){return h===null||h.tag!==4||h.stateNode.containerInfo!==x.containerInfo||h.stateNode.implementation!==x.implementation?(h=wa(x,m.mode,b),h.return=m,h):(h=l(h,x.children||[]),h.return=m,h)}function f(m,h,x,b,k){return h===null||h.tag!==7?(h=ut(x,m.mode,b,k),h.return=m,h):(h=l(h,x),h.return=m,h)}function d(m,h,x){if(typeof h=="string"&&h!==""||typeof h=="number")return h=va(""+h,m.mode,x),h.return=m,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case gs:return x=qs(h.type,h.key,h.props,null,m.mode,x),x.ref=xr(m,null,h),x.return=m,x;case _t:return h=wa(h,m.mode,x),h.return=m,h;case Ln:var b=h._init;return d(m,b(h._payload),x)}if(kr(h)||dr(h))return h=ut(h,m.mode,x,null),h.return=m,h;_s(m,h)}return null}function p(m,h,x,b){var k=h!==null?h.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return k!==null?null:o(m,h,""+x,b);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case gs:return x.key===k?c(m,h,x,b):null;case _t:return x.key===k?u(m,h,x,b):null;case Ln:return k=x._init,p(m,h,k(x._payload),b)}if(kr(x)||dr(x))return k!==null?null:f(m,h,x,b,null);_s(m,x)}return null}function g(m,h,x,b,k){if(typeof b=="string"&&b!==""||typeof b=="number")return m=m.get(x)||null,o(h,m,""+b,k);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case gs:return m=m.get(b.key===null?x:b.key)||null,c(h,m,b,k);case _t:return m=m.get(b.key===null?x:b.key)||null,u(h,m,b,k);case Ln:var S=b._init;return g(m,h,x,S(b._payload),k)}if(kr(b)||dr(b))return m=m.get(x)||null,f(h,m,b,k,null);_s(h,b)}return null}function y(m,h,x,b){for(var k=null,S=null,_=h,O=h=0,H=null;_!==null&&O<x.length;O++){_.index>O?(H=_,_=null):H=_.sibling;var L=p(m,_,x[O],b);if(L===null){_===null&&(_=H);break}e&&_&&L.alternate===null&&n(m,_),h=a(L,h,O),S===null?k=L:S.sibling=L,S=L,_=H}if(O===x.length)return t(m,_),G&&rt(m,O),k;if(_===null){for(;O<x.length;O++)_=d(m,x[O],b),_!==null&&(h=a(_,h,O),S===null?k=_:S.sibling=_,S=_);return G&&rt(m,O),k}for(_=r(m,_);O<x.length;O++)H=g(_,m,O,x[O],b),H!==null&&(e&&H.alternate!==null&&_.delete(H.key===null?O:H.key),h=a(H,h,O),S===null?k=H:S.sibling=H,S=H);return e&&_.forEach(function(re){return n(m,re)}),G&&rt(m,O),k}function v(m,h,x,b){var k=dr(x);if(typeof k!="function")throw Error(E(150));if(x=k.call(x),x==null)throw Error(E(151));for(var S=k=null,_=h,O=h=0,H=null,L=x.next();_!==null&&!L.done;O++,L=x.next()){_.index>O?(H=_,_=null):H=_.sibling;var re=p(m,_,L.value,b);if(re===null){_===null&&(_=H);break}e&&_&&re.alternate===null&&n(m,_),h=a(re,h,O),S===null?k=re:S.sibling=re,S=re,_=H}if(L.done)return t(m,_),G&&rt(m,O),k;if(_===null){for(;!L.done;O++,L=x.next())L=d(m,L.value,b),L!==null&&(h=a(L,h,O),S===null?k=L:S.sibling=L,S=L);return G&&rt(m,O),k}for(_=r(m,_);!L.done;O++,L=x.next())L=g(_,m,O,L.value,b),L!==null&&(e&&L.alternate!==null&&_.delete(L.key===null?O:L.key),h=a(L,h,O),S===null?k=L:S.sibling=L,S=L);return e&&_.forEach(function(ln){return n(m,ln)}),G&&rt(m,O),k}function j(m,h,x,b){if(typeof x=="object"&&x!==null&&x.type===Pt&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case gs:e:{for(var k=x.key,S=h;S!==null;){if(S.key===k){if(k=x.type,k===Pt){if(S.tag===7){t(m,S.sibling),h=l(S,x.props.children),h.return=m,m=h;break e}}else if(S.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Ln&&Tc(k)===S.type){t(m,S.sibling),h=l(S,x.props),h.ref=xr(m,S,x),h.return=m,m=h;break e}t(m,S);break}else n(m,S);S=S.sibling}x.type===Pt?(h=ut(x.props.children,m.mode,b,x.key),h.return=m,m=h):(b=qs(x.type,x.key,x.props,null,m.mode,b),b.ref=xr(m,h,x),b.return=m,m=b)}return i(m);case _t:e:{for(S=x.key;h!==null;){if(h.key===S)if(h.tag===4&&h.stateNode.containerInfo===x.containerInfo&&h.stateNode.implementation===x.implementation){t(m,h.sibling),h=l(h,x.children||[]),h.return=m,m=h;break e}else{t(m,h);break}else n(m,h);h=h.sibling}h=wa(x,m.mode,b),h.return=m,m=h}return i(m);case Ln:return S=x._init,j(m,h,S(x._payload),b)}if(kr(x))return y(m,h,x,b);if(dr(x))return v(m,h,x,b);_s(m,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,h!==null&&h.tag===6?(t(m,h.sibling),h=l(h,x),h.return=m,m=h):(t(m,h),h=va(x,m.mode,b),h.return=m,m=h),i(m)):t(m,h)}return j}var Gt=ef(!0),nf=ef(!1),ul=Yn(null),dl=null,zt=null,so=null;function lo(){so=zt=dl=null}function ao(e){var n=ul.current;K(ul),e._currentValue=n}function ci(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Vt(e,n){dl=e,so=zt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(Ce=!0),e.firstContext=null)}function Qe(e){var n=e._currentValue;if(so!==e)if(e={context:e,memoizedValue:n,next:null},zt===null){if(dl===null)throw Error(E(308));zt=e,dl.dependencies={lanes:0,firstContext:e}}else zt=zt.next=e;return n}var at=null;function io(e){at===null?at=[e]:at.push(e)}function tf(e,n,t,r){var l=n.interleaved;return l===null?(t.next=t,io(n)):(t.next=l.next,l.next=t),n.interleaved=t,kn(e,r)}function kn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Tn=!1;function oo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function rf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function jn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Hn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,$&2){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,kn(e,t)}return l=r.interleaved,l===null?(n.next=n,io(r)):(n.next=l.next,l.next=n),r.interleaved=n,kn(e,t)}function Us(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Qi(e,t)}}function Ac(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var l=null,a=null;if(t=t.firstBaseUpdate,t!==null){do{var i={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};a===null?l=a=i:a=a.next=i,t=t.next}while(t!==null);a===null?l=a=n:a=a.next=n}else l=a=n;t={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function fl(e,n,t,r){var l=e.updateQueue;Tn=!1;var a=l.firstBaseUpdate,i=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var c=o,u=c.next;c.next=null,i===null?a=u:i.next=u,i=c;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==i&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=c))}if(a!==null){var d=l.baseState;i=0,f=u=c=null,o=a;do{var p=o.lane,g=o.eventTime;if((r&p)===p){f!==null&&(f=f.next={eventTime:g,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var y=e,v=o;switch(p=n,g=t,v.tag){case 1:if(y=v.payload,typeof y=="function"){d=y.call(g,d,p);break e}d=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=v.payload,p=typeof y=="function"?y.call(g,d,p):y,p==null)break e;d=Y({},d,p);break e;case 2:Tn=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,p=l.effects,p===null?l.effects=[o]:p.push(o))}else g={eventTime:g,lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=g,c=d):f=f.next=g,i|=p;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;p=o,o=p.next,p.next=null,l.lastBaseUpdate=p,l.shared.pending=null}}while(!0);if(f===null&&(c=d),l.baseState=c,l.firstBaseUpdate=u,l.lastBaseUpdate=f,n=l.shared.interleaved,n!==null){l=n;do i|=l.lane,l=l.next;while(l!==n)}else a===null&&(l.shared.lanes=0);gt|=i,e.lanes=i,e.memoizedState=d}}function Mc(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],l=r.callback;if(l!==null){if(r.callback=null,r=t,typeof l!="function")throw Error(E(191,l));l.call(r)}}}var cs={},dn=Yn(cs),Gr=Yn(cs),Xr=Yn(cs);function it(e){if(e===cs)throw Error(E(174));return e}function co(e,n){switch(W(Xr,n),W(Gr,e),W(dn,cs),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Ha(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Ha(n,e)}K(dn),W(dn,n)}function Xt(){K(dn),K(Gr),K(Xr)}function sf(e){it(Xr.current);var n=it(dn.current),t=Ha(n,e.type);n!==t&&(W(Gr,e),W(dn,t))}function uo(e){Gr.current===e&&(K(dn),K(Gr))}var X=Yn(0);function ml(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ma=[];function fo(){for(var e=0;e<ma.length;e++)ma[e]._workInProgressVersionPrimary=null;ma.length=0}var $s=En.ReactCurrentDispatcher,ha=En.ReactCurrentBatchConfig,xt=0,J=null,ae=null,oe=null,hl=!1,Lr=!1,Jr=0,Hp=0;function xe(){throw Error(E(321))}function mo(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!rn(e[t],n[t]))return!1;return!0}function ho(e,n,t,r,l,a){if(xt=a,J=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,$s.current=e===null||e.memoizedState===null?Qp:Kp,e=t(r,l),Lr){a=0;do{if(Lr=!1,Jr=0,25<=a)throw Error(E(301));a+=1,oe=ae=null,n.updateQueue=null,$s.current=Gp,e=t(r,l)}while(Lr)}if($s.current=pl,n=ae!==null&&ae.next!==null,xt=0,oe=ae=J=null,hl=!1,n)throw Error(E(300));return e}function po(){var e=Jr!==0;return Jr=0,e}function on(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return oe===null?J.memoizedState=oe=e:oe=oe.next=e,oe}function Ke(){if(ae===null){var e=J.alternate;e=e!==null?e.memoizedState:null}else e=ae.next;var n=oe===null?J.memoizedState:oe.next;if(n!==null)oe=n,ae=e;else{if(e===null)throw Error(E(310));ae=e,e={memoizedState:ae.memoizedState,baseState:ae.baseState,baseQueue:ae.baseQueue,queue:ae.queue,next:null},oe===null?J.memoizedState=oe=e:oe=oe.next=e}return oe}function Yr(e,n){return typeof n=="function"?n(e):n}function pa(e){var n=Ke(),t=n.queue;if(t===null)throw Error(E(311));t.lastRenderedReducer=e;var r=ae,l=r.baseQueue,a=t.pending;if(a!==null){if(l!==null){var i=l.next;l.next=a.next,a.next=i}r.baseQueue=l=a,t.pending=null}if(l!==null){a=l.next,r=r.baseState;var o=i=null,c=null,u=a;do{var f=u.lane;if((xt&f)===f)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var d={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(o=c=d,i=r):c=c.next=d,J.lanes|=f,gt|=f}u=u.next}while(u!==null&&u!==a);c===null?i=r:c.next=o,rn(r,n.memoizedState)||(Ce=!0),n.memoizedState=r,n.baseState=i,n.baseQueue=c,t.lastRenderedState=r}if(e=t.interleaved,e!==null){l=e;do a=l.lane,J.lanes|=a,gt|=a,l=l.next;while(l!==e)}else l===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function xa(e){var n=Ke(),t=n.queue;if(t===null)throw Error(E(311));t.lastRenderedReducer=e;var r=t.dispatch,l=t.pending,a=n.memoizedState;if(l!==null){t.pending=null;var i=l=l.next;do a=e(a,i.action),i=i.next;while(i!==l);rn(a,n.memoizedState)||(Ce=!0),n.memoizedState=a,n.baseQueue===null&&(n.baseState=a),t.lastRenderedState=a}return[a,r]}function lf(){}function af(e,n){var t=J,r=Ke(),l=n(),a=!rn(r.memoizedState,l);if(a&&(r.memoizedState=l,Ce=!0),r=r.queue,xo(uf.bind(null,t,r,e),[e]),r.getSnapshot!==n||a||oe!==null&&oe.memoizedState.tag&1){if(t.flags|=2048,Zr(9,cf.bind(null,t,r,l,n),void 0,null),ce===null)throw Error(E(349));xt&30||of(t,n,l)}return l}function of(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=J.updateQueue,n===null?(n={lastEffect:null,stores:null},J.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function cf(e,n,t,r){n.value=t,n.getSnapshot=r,df(n)&&ff(e)}function uf(e,n,t){return t(function(){df(n)&&ff(e)})}function df(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!rn(e,t)}catch{return!0}}function ff(e){var n=kn(e,1);n!==null&&tn(n,e,1,-1)}function Dc(e){var n=on();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Yr,lastRenderedState:e},n.queue=e,e=e.dispatch=qp.bind(null,J,e),[n.memoizedState,e]}function Zr(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=J.updateQueue,n===null?(n={lastEffect:null,stores:null},J.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function mf(){return Ke().memoizedState}function Bs(e,n,t,r){var l=on();J.flags|=e,l.memoizedState=Zr(1|n,t,void 0,r===void 0?null:r)}function Ml(e,n,t,r){var l=Ke();r=r===void 0?null:r;var a=void 0;if(ae!==null){var i=ae.memoizedState;if(a=i.destroy,r!==null&&mo(r,i.deps)){l.memoizedState=Zr(n,t,a,r);return}}J.flags|=e,l.memoizedState=Zr(1|n,t,a,r)}function zc(e,n){return Bs(8390656,8,e,n)}function xo(e,n){return Ml(2048,8,e,n)}function hf(e,n){return Ml(4,2,e,n)}function pf(e,n){return Ml(4,4,e,n)}function xf(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function gf(e,n,t){return t=t!=null?t.concat([e]):null,Ml(4,4,xf.bind(null,n,e),t)}function go(){}function yf(e,n){var t=Ke();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&mo(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function vf(e,n){var t=Ke();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&mo(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function wf(e,n,t){return xt&21?(rn(t,n)||(t=kd(),J.lanes|=t,gt|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,Ce=!0),e.memoizedState=t)}function Vp(e,n){var t=B;B=t!==0&&4>t?t:4,e(!0);var r=ha.transition;ha.transition={};try{e(!1),n()}finally{B=t,ha.transition=r}}function jf(){return Ke().memoizedState}function Wp(e,n,t){var r=Wn(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Nf(e))bf(n,t);else if(t=tf(e,n,t,r),t!==null){var l=be();tn(t,e,r,l),kf(t,n,r)}}function qp(e,n,t){var r=Wn(e),l={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Nf(e))bf(n,l);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=n.lastRenderedReducer,a!==null))try{var i=n.lastRenderedState,o=a(i,t);if(l.hasEagerState=!0,l.eagerState=o,rn(o,i)){var c=n.interleaved;c===null?(l.next=l,io(n)):(l.next=c.next,c.next=l),n.interleaved=l;return}}catch{}finally{}t=tf(e,n,l,r),t!==null&&(l=be(),tn(t,e,r,l),kf(t,n,r))}}function Nf(e){var n=e.alternate;return e===J||n!==null&&n===J}function bf(e,n){Lr=hl=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function kf(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Qi(e,t)}}var pl={readContext:Qe,useCallback:xe,useContext:xe,useEffect:xe,useImperativeHandle:xe,useInsertionEffect:xe,useLayoutEffect:xe,useMemo:xe,useReducer:xe,useRef:xe,useState:xe,useDebugValue:xe,useDeferredValue:xe,useTransition:xe,useMutableSource:xe,useSyncExternalStore:xe,useId:xe,unstable_isNewReconciler:!1},Qp={readContext:Qe,useCallback:function(e,n){return on().memoizedState=[e,n===void 0?null:n],e},useContext:Qe,useEffect:zc,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Bs(4194308,4,xf.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Bs(4194308,4,e,n)},useInsertionEffect:function(e,n){return Bs(4,2,e,n)},useMemo:function(e,n){var t=on();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=on();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Wp.bind(null,J,e),[r.memoizedState,e]},useRef:function(e){var n=on();return e={current:e},n.memoizedState=e},useState:Dc,useDebugValue:go,useDeferredValue:function(e){return on().memoizedState=e},useTransition:function(){var e=Dc(!1),n=e[0];return e=Vp.bind(null,e[1]),on().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=J,l=on();if(G){if(t===void 0)throw Error(E(407));t=t()}else{if(t=n(),ce===null)throw Error(E(349));xt&30||of(r,n,t)}l.memoizedState=t;var a={value:t,getSnapshot:n};return l.queue=a,zc(uf.bind(null,r,a,e),[e]),r.flags|=2048,Zr(9,cf.bind(null,r,a,t,n),void 0,null),t},useId:function(){var e=on(),n=ce.identifierPrefix;if(G){var t=wn,r=vn;t=(r&~(1<<32-nn(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Jr++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Hp++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Kp={readContext:Qe,useCallback:yf,useContext:Qe,useEffect:xo,useImperativeHandle:gf,useInsertionEffect:hf,useLayoutEffect:pf,useMemo:vf,useReducer:pa,useRef:mf,useState:function(){return pa(Yr)},useDebugValue:go,useDeferredValue:function(e){var n=Ke();return wf(n,ae.memoizedState,e)},useTransition:function(){var e=pa(Yr)[0],n=Ke().memoizedState;return[e,n]},useMutableSource:lf,useSyncExternalStore:af,useId:jf,unstable_isNewReconciler:!1},Gp={readContext:Qe,useCallback:yf,useContext:Qe,useEffect:xo,useImperativeHandle:gf,useInsertionEffect:hf,useLayoutEffect:pf,useMemo:vf,useReducer:xa,useRef:mf,useState:function(){return xa(Yr)},useDebugValue:go,useDeferredValue:function(e){var n=Ke();return ae===null?n.memoizedState=e:wf(n,ae.memoizedState,e)},useTransition:function(){var e=xa(Yr)[0],n=Ke().memoizedState;return[e,n]},useMutableSource:lf,useSyncExternalStore:af,useId:jf,unstable_isNewReconciler:!1};function Ye(e,n){if(e&&e.defaultProps){n=Y({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function ui(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:Y({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Dl={isMounted:function(e){return(e=e._reactInternals)?bt(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=be(),l=Wn(e),a=jn(r,l);a.payload=n,t!=null&&(a.callback=t),n=Hn(e,a,l),n!==null&&(tn(n,e,l,r),Us(n,e,l))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=be(),l=Wn(e),a=jn(r,l);a.tag=1,a.payload=n,t!=null&&(a.callback=t),n=Hn(e,a,l),n!==null&&(tn(n,e,l,r),Us(n,e,l))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=be(),r=Wn(e),l=jn(t,r);l.tag=2,n!=null&&(l.callback=n),n=Hn(e,l,r),n!==null&&(tn(n,e,r,t),Us(n,e,r))}};function Fc(e,n,t,r,l,a,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,i):n.prototype&&n.prototype.isPureReactComponent?!Wr(t,r)||!Wr(l,a):!0}function Sf(e,n,t){var r=!1,l=Xn,a=n.contextType;return typeof a=="object"&&a!==null?a=Qe(a):(l=Pe(n)?ht:je.current,r=n.contextTypes,a=(r=r!=null)?Qt(e,l):Xn),n=new n(t,a),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Dl,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=a),n}function Ic(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Dl.enqueueReplaceState(n,n.state,null)}function di(e,n,t,r){var l=e.stateNode;l.props=t,l.state=e.memoizedState,l.refs={},oo(e);var a=n.contextType;typeof a=="object"&&a!==null?l.context=Qe(a):(a=Pe(n)?ht:je.current,l.context=Qt(e,a)),l.state=e.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(ui(e,n,a,t),l.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(n=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),n!==l.state&&Dl.enqueueReplaceState(l,l.state,null),fl(e,t,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Jt(e,n){try{var t="",r=n;do t+=bh(r),r=r.return;while(r);var l=t}catch(a){l=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:n,stack:l,digest:null}}function ga(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function fi(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Xp=typeof WeakMap=="function"?WeakMap:Map;function Ef(e,n,t){t=jn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){gl||(gl=!0,Ni=r),fi(e,n)},t}function Cf(e,n,t){t=jn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=n.value;t.payload=function(){return r(l)},t.callback=function(){fi(e,n)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(t.callback=function(){fi(e,n),typeof r!="function"&&(Vn===null?Vn=new Set([this]):Vn.add(this));var i=n.stack;this.componentDidCatch(n.value,{componentStack:i!==null?i:""})}),t}function Uc(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Xp;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(t)||(l.add(t),e=ux.bind(null,e,n,t),n.then(e,e))}function $c(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Bc(e,n,t,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=jn(-1,1),n.tag=2,Hn(t,n,1))),t.lanes|=1),e)}var Jp=En.ReactCurrentOwner,Ce=!1;function Ne(e,n,t,r){n.child=e===null?nf(n,null,t,r):Gt(n,e.child,t,r)}function Hc(e,n,t,r,l){t=t.render;var a=n.ref;return Vt(n,l),r=ho(e,n,t,r,a,l),t=po(),e!==null&&!Ce?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,Sn(e,n,l)):(G&&t&&no(n),n.flags|=1,Ne(e,n,r,l),n.child)}function Vc(e,n,t,r,l){if(e===null){var a=t.type;return typeof a=="function"&&!So(a)&&a.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=a,_f(e,n,a,r,l)):(e=qs(t.type,null,r,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(a=e.child,!(e.lanes&l)){var i=a.memoizedProps;if(t=t.compare,t=t!==null?t:Wr,t(i,r)&&e.ref===n.ref)return Sn(e,n,l)}return n.flags|=1,e=qn(a,r),e.ref=n.ref,e.return=n,n.child=e}function _f(e,n,t,r,l){if(e!==null){var a=e.memoizedProps;if(Wr(a,r)&&e.ref===n.ref)if(Ce=!1,n.pendingProps=r=a,(e.lanes&l)!==0)e.flags&131072&&(Ce=!0);else return n.lanes=e.lanes,Sn(e,n,l)}return mi(e,n,t,r,l)}function Pf(e,n,t){var r=n.pendingProps,l=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},W(It,De),De|=t;else{if(!(t&1073741824))return e=a!==null?a.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,W(It,De),De|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:t,W(It,De),De|=r}else a!==null?(r=a.baseLanes|t,n.memoizedState=null):r=t,W(It,De),De|=r;return Ne(e,n,l,t),n.child}function Rf(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function mi(e,n,t,r,l){var a=Pe(t)?ht:je.current;return a=Qt(n,a),Vt(n,l),t=ho(e,n,t,r,a,l),r=po(),e!==null&&!Ce?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,Sn(e,n,l)):(G&&r&&no(n),n.flags|=1,Ne(e,n,t,l),n.child)}function Wc(e,n,t,r,l){if(Pe(t)){var a=!0;il(n)}else a=!1;if(Vt(n,l),n.stateNode===null)Hs(e,n),Sf(n,t,r),di(n,t,r,l),r=!0;else if(e===null){var i=n.stateNode,o=n.memoizedProps;i.props=o;var c=i.context,u=t.contextType;typeof u=="object"&&u!==null?u=Qe(u):(u=Pe(t)?ht:je.current,u=Qt(n,u));var f=t.getDerivedStateFromProps,d=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function";d||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==r||c!==u)&&Ic(n,i,r,u),Tn=!1;var p=n.memoizedState;i.state=p,fl(n,r,i,l),c=n.memoizedState,o!==r||p!==c||_e.current||Tn?(typeof f=="function"&&(ui(n,t,f,r),c=n.memoizedState),(o=Tn||Fc(n,t,o,r,p,c,u))?(d||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=c),i.props=r,i.state=c,i.context=u,r=o):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{i=n.stateNode,rf(e,n),o=n.memoizedProps,u=n.type===n.elementType?o:Ye(n.type,o),i.props=u,d=n.pendingProps,p=i.context,c=t.contextType,typeof c=="object"&&c!==null?c=Qe(c):(c=Pe(t)?ht:je.current,c=Qt(n,c));var g=t.getDerivedStateFromProps;(f=typeof g=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==d||p!==c)&&Ic(n,i,r,c),Tn=!1,p=n.memoizedState,i.state=p,fl(n,r,i,l);var y=n.memoizedState;o!==d||p!==y||_e.current||Tn?(typeof g=="function"&&(ui(n,t,g,r),y=n.memoizedState),(u=Tn||Fc(n,t,u,r,p,y,c)||!1)?(f||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,y,c),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,y,c)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=y),i.props=r,i.state=y,i.context=c,r=u):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),r=!1)}return hi(e,n,t,r,a,l)}function hi(e,n,t,r,l,a){Rf(e,n);var i=(n.flags&128)!==0;if(!r&&!i)return l&&Rc(n,t,!1),Sn(e,n,a);r=n.stateNode,Jp.current=n;var o=i&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&i?(n.child=Gt(n,e.child,null,a),n.child=Gt(n,null,o,a)):Ne(e,n,o,a),n.memoizedState=r.state,l&&Rc(n,t,!0),n.child}function Of(e){var n=e.stateNode;n.pendingContext?Pc(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Pc(e,n.context,!1),co(e,n.containerInfo)}function qc(e,n,t,r,l){return Kt(),ro(l),n.flags|=256,Ne(e,n,t,r),n.child}var pi={dehydrated:null,treeContext:null,retryLane:0};function xi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Lf(e,n,t){var r=n.pendingProps,l=X.current,a=!1,i=(n.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:(l&2)!==0),o?(a=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),W(X,l&1),e===null)return oi(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(i=r.children,e=r.fallback,a?(r=n.mode,a=n.child,i={mode:"hidden",children:i},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=i):a=Il(i,r,0,null),e=ut(e,r,t,null),a.return=n,e.return=n,a.sibling=e,n.child=a,n.child.memoizedState=xi(t),n.memoizedState=pi,e):yo(n,i));if(l=e.memoizedState,l!==null&&(o=l.dehydrated,o!==null))return Yp(e,n,i,r,o,l,t);if(a){a=r.fallback,i=n.mode,l=e.child,o=l.sibling;var c={mode:"hidden",children:r.children};return!(i&1)&&n.child!==l?(r=n.child,r.childLanes=0,r.pendingProps=c,n.deletions=null):(r=qn(l,c),r.subtreeFlags=l.subtreeFlags&14680064),o!==null?a=qn(o,a):(a=ut(a,i,t,null),a.flags|=2),a.return=n,r.return=n,r.sibling=a,n.child=r,r=a,a=n.child,i=e.child.memoizedState,i=i===null?xi(t):{baseLanes:i.baseLanes|t,cachePool:null,transitions:i.transitions},a.memoizedState=i,a.childLanes=e.childLanes&~t,n.memoizedState=pi,r}return a=e.child,e=a.sibling,r=qn(a,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function yo(e,n){return n=Il({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Ps(e,n,t,r){return r!==null&&ro(r),Gt(n,e.child,null,t),e=yo(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Yp(e,n,t,r,l,a,i){if(t)return n.flags&256?(n.flags&=-257,r=ga(Error(E(422))),Ps(e,n,i,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(a=r.fallback,l=n.mode,r=Il({mode:"visible",children:r.children},l,0,null),a=ut(a,l,i,null),a.flags|=2,r.return=n,a.return=n,r.sibling=a,n.child=r,n.mode&1&&Gt(n,e.child,null,i),n.child.memoizedState=xi(i),n.memoizedState=pi,a);if(!(n.mode&1))return Ps(e,n,i,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var o=r.dgst;return r=o,a=Error(E(419)),r=ga(a,r,void 0),Ps(e,n,i,r)}if(o=(i&e.childLanes)!==0,Ce||o){if(r=ce,r!==null){switch(i&-i){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|i)?0:l,l!==0&&l!==a.retryLane&&(a.retryLane=l,kn(e,l),tn(r,e,l,-1))}return ko(),r=ga(Error(E(421))),Ps(e,n,i,r)}return l.data==="$?"?(n.flags|=128,n.child=e.child,n=dx.bind(null,e),l._reactRetry=n,null):(e=a.treeContext,ze=Bn(l.nextSibling),Fe=n,G=!0,en=null,e!==null&&(Be[He++]=vn,Be[He++]=wn,Be[He++]=pt,vn=e.id,wn=e.overflow,pt=n),n=yo(n,r.children),n.flags|=4096,n)}function Qc(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),ci(e.return,n,t)}function ya(e,n,t,r,l){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:l}:(a.isBackwards=n,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=t,a.tailMode=l)}function Tf(e,n,t){var r=n.pendingProps,l=r.revealOrder,a=r.tail;if(Ne(e,n,r.children,t),r=X.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Qc(e,t,n);else if(e.tag===19)Qc(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(W(X,r),!(n.mode&1))n.memoizedState=null;else switch(l){case"forwards":for(t=n.child,l=null;t!==null;)e=t.alternate,e!==null&&ml(e)===null&&(l=t),t=t.sibling;t=l,t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null),ya(n,!1,l,t,a);break;case"backwards":for(t=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&ml(e)===null){n.child=l;break}e=l.sibling,l.sibling=t,t=l,l=e}ya(n,!0,t,null,a);break;case"together":ya(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Hs(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Sn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),gt|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(E(153));if(n.child!==null){for(e=n.child,t=qn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=qn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Zp(e,n,t){switch(n.tag){case 3:Of(n),Kt();break;case 5:sf(n);break;case 1:Pe(n.type)&&il(n);break;case 4:co(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,l=n.memoizedProps.value;W(ul,r._currentValue),r._currentValue=l;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(W(X,X.current&1),n.flags|=128,null):t&n.child.childLanes?Lf(e,n,t):(W(X,X.current&1),e=Sn(e,n,t),e!==null?e.sibling:null);W(X,X.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Tf(e,n,t);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),W(X,X.current),r)break;return null;case 22:case 23:return n.lanes=0,Pf(e,n,t)}return Sn(e,n,t)}var Af,gi,Mf,Df;Af=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};gi=function(){};Mf=function(e,n,t,r){var l=e.memoizedProps;if(l!==r){e=n.stateNode,it(dn.current);var a=null;switch(t){case"input":l=Ia(e,l),r=Ia(e,r),a=[];break;case"select":l=Y({},l,{value:void 0}),r=Y({},r,{value:void 0}),a=[];break;case"textarea":l=Ba(e,l),r=Ba(e,r),a=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ll)}Va(t,r);var i;t=null;for(u in l)if(!r.hasOwnProperty(u)&&l.hasOwnProperty(u)&&l[u]!=null)if(u==="style"){var o=l[u];for(i in o)o.hasOwnProperty(i)&&(t||(t={}),t[i]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Fr.hasOwnProperty(u)?a||(a=[]):(a=a||[]).push(u,null));for(u in r){var c=r[u];if(o=l!=null?l[u]:void 0,r.hasOwnProperty(u)&&c!==o&&(c!=null||o!=null))if(u==="style")if(o){for(i in o)!o.hasOwnProperty(i)||c&&c.hasOwnProperty(i)||(t||(t={}),t[i]="");for(i in c)c.hasOwnProperty(i)&&o[i]!==c[i]&&(t||(t={}),t[i]=c[i])}else t||(a||(a=[]),a.push(u,t)),t=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(a=a||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(a=a||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Fr.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&Q("scroll",e),a||o===c||(a=[])):(a=a||[]).push(u,c))}t&&(a=a||[]).push("style",t);var u=a;(n.updateQueue=u)&&(n.flags|=4)}};Df=function(e,n,t,r){t!==r&&(n.flags|=4)};function gr(e,n){if(!G)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ge(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function ex(e,n,t){var r=n.pendingProps;switch(to(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ge(n),null;case 1:return Pe(n.type)&&al(),ge(n),null;case 3:return r=n.stateNode,Xt(),K(_e),K(je),fo(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Cs(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,en!==null&&(Si(en),en=null))),gi(e,n),ge(n),null;case 5:uo(n);var l=it(Xr.current);if(t=n.type,e!==null&&n.stateNode!=null)Mf(e,n,t,r,l),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(E(166));return ge(n),null}if(e=it(dn.current),Cs(n)){r=n.stateNode,t=n.type;var a=n.memoizedProps;switch(r[cn]=n,r[Kr]=a,e=(n.mode&1)!==0,t){case"dialog":Q("cancel",r),Q("close",r);break;case"iframe":case"object":case"embed":Q("load",r);break;case"video":case"audio":for(l=0;l<Er.length;l++)Q(Er[l],r);break;case"source":Q("error",r);break;case"img":case"image":case"link":Q("error",r),Q("load",r);break;case"details":Q("toggle",r);break;case"input":tc(r,a),Q("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},Q("invalid",r);break;case"textarea":sc(r,a),Q("invalid",r)}Va(t,a),l=null;for(var i in a)if(a.hasOwnProperty(i)){var o=a[i];i==="children"?typeof o=="string"?r.textContent!==o&&(a.suppressHydrationWarning!==!0&&Es(r.textContent,o,e),l=["children",o]):typeof o=="number"&&r.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&Es(r.textContent,o,e),l=["children",""+o]):Fr.hasOwnProperty(i)&&o!=null&&i==="onScroll"&&Q("scroll",r)}switch(t){case"input":ys(r),rc(r,a,!0);break;case"textarea":ys(r),lc(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=ll)}r=l,n.updateQueue=r,r!==null&&(n.flags|=4)}else{i=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=cd(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(t,{is:r.is}):(e=i.createElement(t),t==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,t),e[cn]=n,e[Kr]=r,Af(e,n,!1,!1),n.stateNode=e;e:{switch(i=Wa(t,r),t){case"dialog":Q("cancel",e),Q("close",e),l=r;break;case"iframe":case"object":case"embed":Q("load",e),l=r;break;case"video":case"audio":for(l=0;l<Er.length;l++)Q(Er[l],e);l=r;break;case"source":Q("error",e),l=r;break;case"img":case"image":case"link":Q("error",e),Q("load",e),l=r;break;case"details":Q("toggle",e),l=r;break;case"input":tc(e,r),l=Ia(e,r),Q("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=Y({},r,{value:void 0}),Q("invalid",e);break;case"textarea":sc(e,r),l=Ba(e,r),Q("invalid",e);break;default:l=r}Va(t,l),o=l;for(a in o)if(o.hasOwnProperty(a)){var c=o[a];a==="style"?fd(e,c):a==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&ud(e,c)):a==="children"?typeof c=="string"?(t!=="textarea"||c!=="")&&Ir(e,c):typeof c=="number"&&Ir(e,""+c):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Fr.hasOwnProperty(a)?c!=null&&a==="onScroll"&&Q("scroll",e):c!=null&&$i(e,a,c,i))}switch(t){case"input":ys(e),rc(e,r,!1);break;case"textarea":ys(e),lc(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Gn(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?Ut(e,!!r.multiple,a,!1):r.defaultValue!=null&&Ut(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=ll)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return ge(n),null;case 6:if(e&&n.stateNode!=null)Df(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(E(166));if(t=it(Xr.current),it(dn.current),Cs(n)){if(r=n.stateNode,t=n.memoizedProps,r[cn]=n,(a=r.nodeValue!==t)&&(e=Fe,e!==null))switch(e.tag){case 3:Es(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Es(r.nodeValue,t,(e.mode&1)!==0)}a&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[cn]=n,n.stateNode=r}return ge(n),null;case 13:if(K(X),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(G&&ze!==null&&n.mode&1&&!(n.flags&128))Zd(),Kt(),n.flags|=98560,a=!1;else if(a=Cs(n),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(E(318));if(a=n.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(E(317));a[cn]=n}else Kt(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;ge(n),a=!1}else en!==null&&(Si(en),en=null),a=!0;if(!a)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||X.current&1?ie===0&&(ie=3):ko())),n.updateQueue!==null&&(n.flags|=4),ge(n),null);case 4:return Xt(),gi(e,n),e===null&&qr(n.stateNode.containerInfo),ge(n),null;case 10:return ao(n.type._context),ge(n),null;case 17:return Pe(n.type)&&al(),ge(n),null;case 19:if(K(X),a=n.memoizedState,a===null)return ge(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)gr(a,!1);else{if(ie!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=ml(e),i!==null){for(n.flags|=128,gr(a,!1),r=i.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)a=t,e=r,a.flags&=14680066,i=a.alternate,i===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,a.type=i.type,e=i.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return W(X,X.current&1|2),n.child}e=e.sibling}a.tail!==null&&ne()>Yt&&(n.flags|=128,r=!0,gr(a,!1),n.lanes=4194304)}else{if(!r)if(e=ml(i),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),gr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!G)return ge(n),null}else 2*ne()-a.renderingStartTime>Yt&&t!==1073741824&&(n.flags|=128,r=!0,gr(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(t=a.last,t!==null?t.sibling=i:n.child=i,a.last=i)}return a.tail!==null?(n=a.tail,a.rendering=n,a.tail=n.sibling,a.renderingStartTime=ne(),n.sibling=null,t=X.current,W(X,r?t&1|2:t&1),n):(ge(n),null);case 22:case 23:return bo(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?De&1073741824&&(ge(n),n.subtreeFlags&6&&(n.flags|=8192)):ge(n),null;case 24:return null;case 25:return null}throw Error(E(156,n.tag))}function nx(e,n){switch(to(n),n.tag){case 1:return Pe(n.type)&&al(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Xt(),K(_e),K(je),fo(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return uo(n),null;case 13:if(K(X),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(E(340));Kt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return K(X),null;case 4:return Xt(),null;case 10:return ao(n.type._context),null;case 22:case 23:return bo(),null;case 24:return null;default:return null}}var Rs=!1,ve=!1,tx=typeof WeakSet=="function"?WeakSet:Set,R=null;function Ft(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){ee(e,n,r)}else t.current=null}function yi(e,n,t){try{t()}catch(r){ee(e,n,r)}}var Kc=!1;function rx(e,n){if(ni=tl,e=Ud(),eo(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var l=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{t.nodeType,a.nodeType}catch{t=null;break e}var i=0,o=-1,c=-1,u=0,f=0,d=e,p=null;n:for(;;){for(var g;d!==t||l!==0&&d.nodeType!==3||(o=i+l),d!==a||r!==0&&d.nodeType!==3||(c=i+r),d.nodeType===3&&(i+=d.nodeValue.length),(g=d.firstChild)!==null;)p=d,d=g;for(;;){if(d===e)break n;if(p===t&&++u===l&&(o=i),p===a&&++f===r&&(c=i),(g=d.nextSibling)!==null)break;d=p,p=d.parentNode}d=g}t=o===-1||c===-1?null:{start:o,end:c}}else t=null}t=t||{start:0,end:0}}else t=null;for(ti={focusedElem:e,selectionRange:t},tl=!1,R=n;R!==null;)if(n=R,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,R=e;else for(;R!==null;){n=R;try{var y=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var v=y.memoizedProps,j=y.memoizedState,m=n.stateNode,h=m.getSnapshotBeforeUpdate(n.elementType===n.type?v:Ye(n.type,v),j);m.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var x=n.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(E(163))}}catch(b){ee(n,n.return,b)}if(e=n.sibling,e!==null){e.return=n.return,R=e;break}R=n.return}return y=Kc,Kc=!1,y}function Tr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var a=l.destroy;l.destroy=void 0,a!==void 0&&yi(n,t,a)}l=l.next}while(l!==r)}}function zl(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function vi(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function zf(e){var n=e.alternate;n!==null&&(e.alternate=null,zf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[cn],delete n[Kr],delete n[li],delete n[Ip],delete n[Up])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ff(e){return e.tag===5||e.tag===3||e.tag===4}function Gc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ff(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wi(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ll));else if(r!==4&&(e=e.child,e!==null))for(wi(e,n,t),e=e.sibling;e!==null;)wi(e,n,t),e=e.sibling}function ji(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ji(e,n,t),e=e.sibling;e!==null;)ji(e,n,t),e=e.sibling}var de=null,Ze=!1;function Rn(e,n,t){for(t=t.child;t!==null;)If(e,n,t),t=t.sibling}function If(e,n,t){if(un&&typeof un.onCommitFiberUnmount=="function")try{un.onCommitFiberUnmount(Pl,t)}catch{}switch(t.tag){case 5:ve||Ft(t,n);case 6:var r=de,l=Ze;de=null,Rn(e,n,t),de=r,Ze=l,de!==null&&(Ze?(e=de,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):de.removeChild(t.stateNode));break;case 18:de!==null&&(Ze?(e=de,t=t.stateNode,e.nodeType===8?da(e.parentNode,t):e.nodeType===1&&da(e,t),Hr(e)):da(de,t.stateNode));break;case 4:r=de,l=Ze,de=t.stateNode.containerInfo,Ze=!0,Rn(e,n,t),de=r,Ze=l;break;case 0:case 11:case 14:case 15:if(!ve&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var a=l,i=a.destroy;a=a.tag,i!==void 0&&(a&2||a&4)&&yi(t,n,i),l=l.next}while(l!==r)}Rn(e,n,t);break;case 1:if(!ve&&(Ft(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(o){ee(t,n,o)}Rn(e,n,t);break;case 21:Rn(e,n,t);break;case 22:t.mode&1?(ve=(r=ve)||t.memoizedState!==null,Rn(e,n,t),ve=r):Rn(e,n,t);break;default:Rn(e,n,t)}}function Xc(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new tx),n.forEach(function(r){var l=fx.bind(null,e,r);t.has(r)||(t.add(r),r.then(l,l))})}}function Je(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var l=t[r];try{var a=e,i=n,o=i;e:for(;o!==null;){switch(o.tag){case 5:de=o.stateNode,Ze=!1;break e;case 3:de=o.stateNode.containerInfo,Ze=!0;break e;case 4:de=o.stateNode.containerInfo,Ze=!0;break e}o=o.return}if(de===null)throw Error(E(160));If(a,i,l),de=null,Ze=!1;var c=l.alternate;c!==null&&(c.return=null),l.return=null}catch(u){ee(l,n,u)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Uf(n,e),n=n.sibling}function Uf(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Je(n,e),an(e),r&4){try{Tr(3,e,e.return),zl(3,e)}catch(v){ee(e,e.return,v)}try{Tr(5,e,e.return)}catch(v){ee(e,e.return,v)}}break;case 1:Je(n,e),an(e),r&512&&t!==null&&Ft(t,t.return);break;case 5:if(Je(n,e),an(e),r&512&&t!==null&&Ft(t,t.return),e.flags&32){var l=e.stateNode;try{Ir(l,"")}catch(v){ee(e,e.return,v)}}if(r&4&&(l=e.stateNode,l!=null)){var a=e.memoizedProps,i=t!==null?t.memoizedProps:a,o=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&id(l,a),Wa(o,i);var u=Wa(o,a);for(i=0;i<c.length;i+=2){var f=c[i],d=c[i+1];f==="style"?fd(l,d):f==="dangerouslySetInnerHTML"?ud(l,d):f==="children"?Ir(l,d):$i(l,f,d,u)}switch(o){case"input":Ua(l,a);break;case"textarea":od(l,a);break;case"select":var p=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!a.multiple;var g=a.value;g!=null?Ut(l,!!a.multiple,g,!1):p!==!!a.multiple&&(a.defaultValue!=null?Ut(l,!!a.multiple,a.defaultValue,!0):Ut(l,!!a.multiple,a.multiple?[]:"",!1))}l[Kr]=a}catch(v){ee(e,e.return,v)}}break;case 6:if(Je(n,e),an(e),r&4){if(e.stateNode===null)throw Error(E(162));l=e.stateNode,a=e.memoizedProps;try{l.nodeValue=a}catch(v){ee(e,e.return,v)}}break;case 3:if(Je(n,e),an(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Hr(n.containerInfo)}catch(v){ee(e,e.return,v)}break;case 4:Je(n,e),an(e);break;case 13:Je(n,e),an(e),l=e.child,l.flags&8192&&(a=l.memoizedState!==null,l.stateNode.isHidden=a,!a||l.alternate!==null&&l.alternate.memoizedState!==null||(jo=ne())),r&4&&Xc(e);break;case 22:if(f=t!==null&&t.memoizedState!==null,e.mode&1?(ve=(u=ve)||f,Je(n,e),ve=u):Je(n,e),an(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!f&&e.mode&1)for(R=e,f=e.child;f!==null;){for(d=R=f;R!==null;){switch(p=R,g=p.child,p.tag){case 0:case 11:case 14:case 15:Tr(4,p,p.return);break;case 1:Ft(p,p.return);var y=p.stateNode;if(typeof y.componentWillUnmount=="function"){r=p,t=p.return;try{n=r,y.props=n.memoizedProps,y.state=n.memoizedState,y.componentWillUnmount()}catch(v){ee(r,t,v)}}break;case 5:Ft(p,p.return);break;case 22:if(p.memoizedState!==null){Yc(d);continue}}g!==null?(g.return=p,R=g):Yc(d)}f=f.sibling}e:for(f=null,d=e;;){if(d.tag===5){if(f===null){f=d;try{l=d.stateNode,u?(a=l.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=d.stateNode,c=d.memoizedProps.style,i=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=dd("display",i))}catch(v){ee(e,e.return,v)}}}else if(d.tag===6){if(f===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(v){ee(e,e.return,v)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===e)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===e)break e;for(;d.sibling===null;){if(d.return===null||d.return===e)break e;f===d&&(f=null),d=d.return}f===d&&(f=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:Je(n,e),an(e),r&4&&Xc(e);break;case 21:break;default:Je(n,e),an(e)}}function an(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Ff(t)){var r=t;break e}t=t.return}throw Error(E(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Ir(l,""),r.flags&=-33);var a=Gc(e);ji(e,a,l);break;case 3:case 4:var i=r.stateNode.containerInfo,o=Gc(e);wi(e,o,i);break;default:throw Error(E(161))}}catch(c){ee(e,e.return,c)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function sx(e,n,t){R=e,$f(e)}function $f(e,n,t){for(var r=(e.mode&1)!==0;R!==null;){var l=R,a=l.child;if(l.tag===22&&r){var i=l.memoizedState!==null||Rs;if(!i){var o=l.alternate,c=o!==null&&o.memoizedState!==null||ve;o=Rs;var u=ve;if(Rs=i,(ve=c)&&!u)for(R=l;R!==null;)i=R,c=i.child,i.tag===22&&i.memoizedState!==null?Zc(l):c!==null?(c.return=i,R=c):Zc(l);for(;a!==null;)R=a,$f(a),a=a.sibling;R=l,Rs=o,ve=u}Jc(e)}else l.subtreeFlags&8772&&a!==null?(a.return=l,R=a):Jc(e)}}function Jc(e){for(;R!==null;){var n=R;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:ve||zl(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!ve)if(t===null)r.componentDidMount();else{var l=n.elementType===n.type?t.memoizedProps:Ye(n.type,t.memoizedProps);r.componentDidUpdate(l,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=n.updateQueue;a!==null&&Mc(n,a,r);break;case 3:var i=n.updateQueue;if(i!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Mc(n,i,t)}break;case 5:var o=n.stateNode;if(t===null&&n.flags&4){t=o;var c=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&t.focus();break;case"img":c.src&&(t.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var u=n.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var d=f.dehydrated;d!==null&&Hr(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(E(163))}ve||n.flags&512&&vi(n)}catch(p){ee(n,n.return,p)}}if(n===e){R=null;break}if(t=n.sibling,t!==null){t.return=n.return,R=t;break}R=n.return}}function Yc(e){for(;R!==null;){var n=R;if(n===e){R=null;break}var t=n.sibling;if(t!==null){t.return=n.return,R=t;break}R=n.return}}function Zc(e){for(;R!==null;){var n=R;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{zl(4,n)}catch(c){ee(n,t,c)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var l=n.return;try{r.componentDidMount()}catch(c){ee(n,l,c)}}var a=n.return;try{vi(n)}catch(c){ee(n,a,c)}break;case 5:var i=n.return;try{vi(n)}catch(c){ee(n,i,c)}}}catch(c){ee(n,n.return,c)}if(n===e){R=null;break}var o=n.sibling;if(o!==null){o.return=n.return,R=o;break}R=n.return}}var lx=Math.ceil,xl=En.ReactCurrentDispatcher,vo=En.ReactCurrentOwner,qe=En.ReactCurrentBatchConfig,$=0,ce=null,le=null,me=0,De=0,It=Yn(0),ie=0,es=null,gt=0,Fl=0,wo=0,Ar=null,Ee=null,jo=0,Yt=1/0,gn=null,gl=!1,Ni=null,Vn=null,Os=!1,zn=null,yl=0,Mr=0,bi=null,Vs=-1,Ws=0;function be(){return $&6?ne():Vs!==-1?Vs:Vs=ne()}function Wn(e){return e.mode&1?$&2&&me!==0?me&-me:Bp.transition!==null?(Ws===0&&(Ws=kd()),Ws):(e=B,e!==0||(e=window.event,e=e===void 0?16:Od(e.type)),e):1}function tn(e,n,t,r){if(50<Mr)throw Mr=0,bi=null,Error(E(185));as(e,t,r),(!($&2)||e!==ce)&&(e===ce&&(!($&2)&&(Fl|=t),ie===4&&Mn(e,me)),Re(e,r),t===1&&$===0&&!(n.mode&1)&&(Yt=ne()+500,Al&&Zn()))}function Re(e,n){var t=e.callbackNode;Bh(e,n);var r=nl(e,e===ce?me:0);if(r===0)t!==null&&oc(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&oc(t),n===1)e.tag===0?$p(eu.bind(null,e)):Xd(eu.bind(null,e)),zp(function(){!($&6)&&Zn()}),t=null;else{switch(Sd(r)){case 1:t=qi;break;case 4:t=Nd;break;case 16:t=el;break;case 536870912:t=bd;break;default:t=el}t=Gf(t,Bf.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Bf(e,n){if(Vs=-1,Ws=0,$&6)throw Error(E(327));var t=e.callbackNode;if(Wt()&&e.callbackNode!==t)return null;var r=nl(e,e===ce?me:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=vl(e,r);else{n=r;var l=$;$|=2;var a=Vf();(ce!==e||me!==n)&&(gn=null,Yt=ne()+500,ct(e,n));do try{ox();break}catch(o){Hf(e,o)}while(!0);lo(),xl.current=a,$=l,le!==null?n=0:(ce=null,me=0,n=ie)}if(n!==0){if(n===2&&(l=Xa(e),l!==0&&(r=l,n=ki(e,l))),n===1)throw t=es,ct(e,0),Mn(e,r),Re(e,ne()),t;if(n===6)Mn(e,r);else{if(l=e.current.alternate,!(r&30)&&!ax(l)&&(n=vl(e,r),n===2&&(a=Xa(e),a!==0&&(r=a,n=ki(e,a))),n===1))throw t=es,ct(e,0),Mn(e,r),Re(e,ne()),t;switch(e.finishedWork=l,e.finishedLanes=r,n){case 0:case 1:throw Error(E(345));case 2:st(e,Ee,gn);break;case 3:if(Mn(e,r),(r&130023424)===r&&(n=jo+500-ne(),10<n)){if(nl(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){be(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=si(st.bind(null,e,Ee,gn),n);break}st(e,Ee,gn);break;case 4:if(Mn(e,r),(r&4194240)===r)break;for(n=e.eventTimes,l=-1;0<r;){var i=31-nn(r);a=1<<i,i=n[i],i>l&&(l=i),r&=~a}if(r=l,r=ne()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*lx(r/1960))-r,10<r){e.timeoutHandle=si(st.bind(null,e,Ee,gn),r);break}st(e,Ee,gn);break;case 5:st(e,Ee,gn);break;default:throw Error(E(329))}}}return Re(e,ne()),e.callbackNode===t?Bf.bind(null,e):null}function ki(e,n){var t=Ar;return e.current.memoizedState.isDehydrated&&(ct(e,n).flags|=256),e=vl(e,n),e!==2&&(n=Ee,Ee=t,n!==null&&Si(n)),e}function Si(e){Ee===null?Ee=e:Ee.push.apply(Ee,e)}function ax(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var l=t[r],a=l.getSnapshot;l=l.value;try{if(!rn(a(),l))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Mn(e,n){for(n&=~wo,n&=~Fl,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-nn(n),r=1<<t;e[t]=-1,n&=~r}}function eu(e){if($&6)throw Error(E(327));Wt();var n=nl(e,0);if(!(n&1))return Re(e,ne()),null;var t=vl(e,n);if(e.tag!==0&&t===2){var r=Xa(e);r!==0&&(n=r,t=ki(e,r))}if(t===1)throw t=es,ct(e,0),Mn(e,n),Re(e,ne()),t;if(t===6)throw Error(E(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,st(e,Ee,gn),Re(e,ne()),null}function No(e,n){var t=$;$|=1;try{return e(n)}finally{$=t,$===0&&(Yt=ne()+500,Al&&Zn())}}function yt(e){zn!==null&&zn.tag===0&&!($&6)&&Wt();var n=$;$|=1;var t=qe.transition,r=B;try{if(qe.transition=null,B=1,e)return e()}finally{B=r,qe.transition=t,$=n,!($&6)&&Zn()}}function bo(){De=It.current,K(It)}function ct(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Dp(t)),le!==null)for(t=le.return;t!==null;){var r=t;switch(to(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&al();break;case 3:Xt(),K(_e),K(je),fo();break;case 5:uo(r);break;case 4:Xt();break;case 13:K(X);break;case 19:K(X);break;case 10:ao(r.type._context);break;case 22:case 23:bo()}t=t.return}if(ce=e,le=e=qn(e.current,null),me=De=n,ie=0,es=null,wo=Fl=gt=0,Ee=Ar=null,at!==null){for(n=0;n<at.length;n++)if(t=at[n],r=t.interleaved,r!==null){t.interleaved=null;var l=r.next,a=t.pending;if(a!==null){var i=a.next;a.next=l,r.next=i}t.pending=r}at=null}return e}function Hf(e,n){do{var t=le;try{if(lo(),$s.current=pl,hl){for(var r=J.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}hl=!1}if(xt=0,oe=ae=J=null,Lr=!1,Jr=0,vo.current=null,t===null||t.return===null){ie=1,es=n,le=null;break}e:{var a=e,i=t.return,o=t,c=n;if(n=me,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,f=o,d=f.tag;if(!(f.mode&1)&&(d===0||d===11||d===15)){var p=f.alternate;p?(f.updateQueue=p.updateQueue,f.memoizedState=p.memoizedState,f.lanes=p.lanes):(f.updateQueue=null,f.memoizedState=null)}var g=$c(i);if(g!==null){g.flags&=-257,Bc(g,i,o,a,n),g.mode&1&&Uc(a,u,n),n=g,c=u;var y=n.updateQueue;if(y===null){var v=new Set;v.add(c),n.updateQueue=v}else y.add(c);break e}else{if(!(n&1)){Uc(a,u,n),ko();break e}c=Error(E(426))}}else if(G&&o.mode&1){var j=$c(i);if(j!==null){!(j.flags&65536)&&(j.flags|=256),Bc(j,i,o,a,n),ro(Jt(c,o));break e}}a=c=Jt(c,o),ie!==4&&(ie=2),Ar===null?Ar=[a]:Ar.push(a),a=i;do{switch(a.tag){case 3:a.flags|=65536,n&=-n,a.lanes|=n;var m=Ef(a,c,n);Ac(a,m);break e;case 1:o=c;var h=a.type,x=a.stateNode;if(!(a.flags&128)&&(typeof h.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Vn===null||!Vn.has(x)))){a.flags|=65536,n&=-n,a.lanes|=n;var b=Cf(a,o,n);Ac(a,b);break e}}a=a.return}while(a!==null)}qf(t)}catch(k){n=k,le===t&&t!==null&&(le=t=t.return);continue}break}while(!0)}function Vf(){var e=xl.current;return xl.current=pl,e===null?pl:e}function ko(){(ie===0||ie===3||ie===2)&&(ie=4),ce===null||!(gt&268435455)&&!(Fl&268435455)||Mn(ce,me)}function vl(e,n){var t=$;$|=2;var r=Vf();(ce!==e||me!==n)&&(gn=null,ct(e,n));do try{ix();break}catch(l){Hf(e,l)}while(!0);if(lo(),$=t,xl.current=r,le!==null)throw Error(E(261));return ce=null,me=0,ie}function ix(){for(;le!==null;)Wf(le)}function ox(){for(;le!==null&&!Th();)Wf(le)}function Wf(e){var n=Kf(e.alternate,e,De);e.memoizedProps=e.pendingProps,n===null?qf(e):le=n,vo.current=null}function qf(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=nx(t,n),t!==null){t.flags&=32767,le=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ie=6,le=null;return}}else if(t=ex(t,n,De),t!==null){le=t;return}if(n=n.sibling,n!==null){le=n;return}le=n=e}while(n!==null);ie===0&&(ie=5)}function st(e,n,t){var r=B,l=qe.transition;try{qe.transition=null,B=1,cx(e,n,t,r)}finally{qe.transition=l,B=r}return null}function cx(e,n,t,r){do Wt();while(zn!==null);if($&6)throw Error(E(327));t=e.finishedWork;var l=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(E(177));e.callbackNode=null,e.callbackPriority=0;var a=t.lanes|t.childLanes;if(Hh(e,a),e===ce&&(le=ce=null,me=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Os||(Os=!0,Gf(el,function(){return Wt(),null})),a=(t.flags&15990)!==0,t.subtreeFlags&15990||a){a=qe.transition,qe.transition=null;var i=B;B=1;var o=$;$|=4,vo.current=null,rx(e,t),Uf(t,e),Pp(ti),tl=!!ni,ti=ni=null,e.current=t,sx(t),Ah(),$=o,B=i,qe.transition=a}else e.current=t;if(Os&&(Os=!1,zn=e,yl=l),a=e.pendingLanes,a===0&&(Vn=null),zh(t.stateNode),Re(e,ne()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)l=n[t],r(l.value,{componentStack:l.stack,digest:l.digest});if(gl)throw gl=!1,e=Ni,Ni=null,e;return yl&1&&e.tag!==0&&Wt(),a=e.pendingLanes,a&1?e===bi?Mr++:(Mr=0,bi=e):Mr=0,Zn(),null}function Wt(){if(zn!==null){var e=Sd(yl),n=qe.transition,t=B;try{if(qe.transition=null,B=16>e?16:e,zn===null)var r=!1;else{if(e=zn,zn=null,yl=0,$&6)throw Error(E(331));var l=$;for($|=4,R=e.current;R!==null;){var a=R,i=a.child;if(R.flags&16){var o=a.deletions;if(o!==null){for(var c=0;c<o.length;c++){var u=o[c];for(R=u;R!==null;){var f=R;switch(f.tag){case 0:case 11:case 15:Tr(8,f,a)}var d=f.child;if(d!==null)d.return=f,R=d;else for(;R!==null;){f=R;var p=f.sibling,g=f.return;if(zf(f),f===u){R=null;break}if(p!==null){p.return=g,R=p;break}R=g}}}var y=a.alternate;if(y!==null){var v=y.child;if(v!==null){y.child=null;do{var j=v.sibling;v.sibling=null,v=j}while(v!==null)}}R=a}}if(a.subtreeFlags&2064&&i!==null)i.return=a,R=i;else e:for(;R!==null;){if(a=R,a.flags&2048)switch(a.tag){case 0:case 11:case 15:Tr(9,a,a.return)}var m=a.sibling;if(m!==null){m.return=a.return,R=m;break e}R=a.return}}var h=e.current;for(R=h;R!==null;){i=R;var x=i.child;if(i.subtreeFlags&2064&&x!==null)x.return=i,R=x;else e:for(i=h;R!==null;){if(o=R,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:zl(9,o)}}catch(k){ee(o,o.return,k)}if(o===i){R=null;break e}var b=o.sibling;if(b!==null){b.return=o.return,R=b;break e}R=o.return}}if($=l,Zn(),un&&typeof un.onPostCommitFiberRoot=="function")try{un.onPostCommitFiberRoot(Pl,e)}catch{}r=!0}return r}finally{B=t,qe.transition=n}}return!1}function nu(e,n,t){n=Jt(t,n),n=Ef(e,n,1),e=Hn(e,n,1),n=be(),e!==null&&(as(e,1,n),Re(e,n))}function ee(e,n,t){if(e.tag===3)nu(e,e,t);else for(;n!==null;){if(n.tag===3){nu(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Vn===null||!Vn.has(r))){e=Jt(t,e),e=Cf(n,e,1),n=Hn(n,e,1),e=be(),n!==null&&(as(n,1,e),Re(n,e));break}}n=n.return}}function ux(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=be(),e.pingedLanes|=e.suspendedLanes&t,ce===e&&(me&t)===t&&(ie===4||ie===3&&(me&130023424)===me&&500>ne()-jo?ct(e,0):wo|=t),Re(e,n)}function Qf(e,n){n===0&&(e.mode&1?(n=js,js<<=1,!(js&130023424)&&(js=4194304)):n=1);var t=be();e=kn(e,n),e!==null&&(as(e,n,t),Re(e,t))}function dx(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Qf(e,t)}function fx(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(t=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(E(314))}r!==null&&r.delete(n),Qf(e,t)}var Kf;Kf=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||_e.current)Ce=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return Ce=!1,Zp(e,n,t);Ce=!!(e.flags&131072)}else Ce=!1,G&&n.flags&1048576&&Jd(n,cl,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Hs(e,n),e=n.pendingProps;var l=Qt(n,je.current);Vt(n,t),l=ho(null,n,r,e,l,t);var a=po();return n.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Pe(r)?(a=!0,il(n)):a=!1,n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,oo(n),l.updater=Dl,n.stateNode=l,l._reactInternals=n,di(n,r,e,t),n=hi(null,n,r,!0,a,t)):(n.tag=0,G&&a&&no(n),Ne(null,n,l,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Hs(e,n),e=n.pendingProps,l=r._init,r=l(r._payload),n.type=r,l=n.tag=hx(r),e=Ye(r,e),l){case 0:n=mi(null,n,r,e,t);break e;case 1:n=Wc(null,n,r,e,t);break e;case 11:n=Hc(null,n,r,e,t);break e;case 14:n=Vc(null,n,r,Ye(r.type,e),t);break e}throw Error(E(306,r,""))}return n;case 0:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Ye(r,l),mi(e,n,r,l,t);case 1:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Ye(r,l),Wc(e,n,r,l,t);case 3:e:{if(Of(n),e===null)throw Error(E(387));r=n.pendingProps,a=n.memoizedState,l=a.element,rf(e,n),fl(n,r,null,t);var i=n.memoizedState;if(r=i.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},n.updateQueue.baseState=a,n.memoizedState=a,n.flags&256){l=Jt(Error(E(423)),n),n=qc(e,n,r,t,l);break e}else if(r!==l){l=Jt(Error(E(424)),n),n=qc(e,n,r,t,l);break e}else for(ze=Bn(n.stateNode.containerInfo.firstChild),Fe=n,G=!0,en=null,t=nf(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Kt(),r===l){n=Sn(e,n,t);break e}Ne(e,n,r,t)}n=n.child}return n;case 5:return sf(n),e===null&&oi(n),r=n.type,l=n.pendingProps,a=e!==null?e.memoizedProps:null,i=l.children,ri(r,l)?i=null:a!==null&&ri(r,a)&&(n.flags|=32),Rf(e,n),Ne(e,n,i,t),n.child;case 6:return e===null&&oi(n),null;case 13:return Lf(e,n,t);case 4:return co(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Gt(n,null,r,t):Ne(e,n,r,t),n.child;case 11:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Ye(r,l),Hc(e,n,r,l,t);case 7:return Ne(e,n,n.pendingProps,t),n.child;case 8:return Ne(e,n,n.pendingProps.children,t),n.child;case 12:return Ne(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,l=n.pendingProps,a=n.memoizedProps,i=l.value,W(ul,r._currentValue),r._currentValue=i,a!==null)if(rn(a.value,i)){if(a.children===l.children&&!_e.current){n=Sn(e,n,t);break e}}else for(a=n.child,a!==null&&(a.return=n);a!==null;){var o=a.dependencies;if(o!==null){i=a.child;for(var c=o.firstContext;c!==null;){if(c.context===r){if(a.tag===1){c=jn(-1,t&-t),c.tag=2;var u=a.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?c.next=c:(c.next=f.next,f.next=c),u.pending=c}}a.lanes|=t,c=a.alternate,c!==null&&(c.lanes|=t),ci(a.return,t,n),o.lanes|=t;break}c=c.next}}else if(a.tag===10)i=a.type===n.type?null:a.child;else if(a.tag===18){if(i=a.return,i===null)throw Error(E(341));i.lanes|=t,o=i.alternate,o!==null&&(o.lanes|=t),ci(i,t,n),i=a.sibling}else i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===n){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}Ne(e,n,l.children,t),n=n.child}return n;case 9:return l=n.type,r=n.pendingProps.children,Vt(n,t),l=Qe(l),r=r(l),n.flags|=1,Ne(e,n,r,t),n.child;case 14:return r=n.type,l=Ye(r,n.pendingProps),l=Ye(r.type,l),Vc(e,n,r,l,t);case 15:return _f(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Ye(r,l),Hs(e,n),n.tag=1,Pe(r)?(e=!0,il(n)):e=!1,Vt(n,t),Sf(n,r,l),di(n,r,l,t),hi(null,n,r,!0,e,t);case 19:return Tf(e,n,t);case 22:return Pf(e,n,t)}throw Error(E(156,n.tag))};function Gf(e,n){return jd(e,n)}function mx(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ve(e,n,t,r){return new mx(e,n,t,r)}function So(e){return e=e.prototype,!(!e||!e.isReactComponent)}function hx(e){if(typeof e=="function")return So(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Hi)return 11;if(e===Vi)return 14}return 2}function qn(e,n){var t=e.alternate;return t===null?(t=Ve(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function qs(e,n,t,r,l,a){var i=2;if(r=e,typeof e=="function")So(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Pt:return ut(t.children,l,a,n);case Bi:i=8,l|=8;break;case Ma:return e=Ve(12,t,n,l|2),e.elementType=Ma,e.lanes=a,e;case Da:return e=Ve(13,t,n,l),e.elementType=Da,e.lanes=a,e;case za:return e=Ve(19,t,n,l),e.elementType=za,e.lanes=a,e;case sd:return Il(t,l,a,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case td:i=10;break e;case rd:i=9;break e;case Hi:i=11;break e;case Vi:i=14;break e;case Ln:i=16,r=null;break e}throw Error(E(130,e==null?e:typeof e,""))}return n=Ve(i,t,n,l),n.elementType=e,n.type=r,n.lanes=a,n}function ut(e,n,t,r){return e=Ve(7,e,r,n),e.lanes=t,e}function Il(e,n,t,r){return e=Ve(22,e,r,n),e.elementType=sd,e.lanes=t,e.stateNode={isHidden:!1},e}function va(e,n,t){return e=Ve(6,e,null,n),e.lanes=t,e}function wa(e,n,t){return n=Ve(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function px(e,n,t,r,l){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ea(0),this.expirationTimes=ea(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ea(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Eo(e,n,t,r,l,a,i,o,c){return e=new px(e,n,t,o,c),n===1?(n=1,a===!0&&(n|=8)):n=0,a=Ve(3,null,null,n),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},oo(a),e}function xx(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:_t,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function Xf(e){if(!e)return Xn;e=e._reactInternals;e:{if(bt(e)!==e||e.tag!==1)throw Error(E(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Pe(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(E(171))}if(e.tag===1){var t=e.type;if(Pe(t))return Gd(e,t,n)}return n}function Jf(e,n,t,r,l,a,i,o,c){return e=Eo(t,r,!0,e,l,a,i,o,c),e.context=Xf(null),t=e.current,r=be(),l=Wn(t),a=jn(r,l),a.callback=n??null,Hn(t,a,l),e.current.lanes=l,as(e,l,r),Re(e,r),e}function Ul(e,n,t,r){var l=n.current,a=be(),i=Wn(l);return t=Xf(t),n.context===null?n.context=t:n.pendingContext=t,n=jn(a,i),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Hn(l,n,i),e!==null&&(tn(e,l,i,a),Us(e,l,i)),i}function wl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function tu(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Co(e,n){tu(e,n),(e=e.alternate)&&tu(e,n)}function gx(){return null}var Yf=typeof reportError=="function"?reportError:function(e){console.error(e)};function _o(e){this._internalRoot=e}$l.prototype.render=_o.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(E(409));Ul(e,n,null,null)};$l.prototype.unmount=_o.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;yt(function(){Ul(null,e,null,null)}),n[bn]=null}};function $l(e){this._internalRoot=e}$l.prototype.unstable_scheduleHydration=function(e){if(e){var n=_d();e={blockedOn:null,target:e,priority:n};for(var t=0;t<An.length&&n!==0&&n<An[t].priority;t++);An.splice(t,0,e),t===0&&Rd(e)}};function Po(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Bl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ru(){}function yx(e,n,t,r,l){if(l){if(typeof r=="function"){var a=r;r=function(){var u=wl(i);a.call(u)}}var i=Jf(n,r,e,0,null,!1,!1,"",ru);return e._reactRootContainer=i,e[bn]=i.current,qr(e.nodeType===8?e.parentNode:e),yt(),i}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var o=r;r=function(){var u=wl(c);o.call(u)}}var c=Eo(e,0,!1,null,null,!1,!1,"",ru);return e._reactRootContainer=c,e[bn]=c.current,qr(e.nodeType===8?e.parentNode:e),yt(function(){Ul(n,c,t,r)}),c}function Hl(e,n,t,r,l){var a=t._reactRootContainer;if(a){var i=a;if(typeof l=="function"){var o=l;l=function(){var c=wl(i);o.call(c)}}Ul(n,i,e,l)}else i=yx(t,n,e,l,r);return wl(i)}Ed=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Sr(n.pendingLanes);t!==0&&(Qi(n,t|1),Re(n,ne()),!($&6)&&(Yt=ne()+500,Zn()))}break;case 13:yt(function(){var r=kn(e,1);if(r!==null){var l=be();tn(r,e,1,l)}}),Co(e,1)}};Ki=function(e){if(e.tag===13){var n=kn(e,134217728);if(n!==null){var t=be();tn(n,e,134217728,t)}Co(e,134217728)}};Cd=function(e){if(e.tag===13){var n=Wn(e),t=kn(e,n);if(t!==null){var r=be();tn(t,e,n,r)}Co(e,n)}};_d=function(){return B};Pd=function(e,n){var t=B;try{return B=e,n()}finally{B=t}};Qa=function(e,n,t){switch(n){case"input":if(Ua(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var l=Tl(r);if(!l)throw Error(E(90));ad(r),Ua(r,l)}}}break;case"textarea":od(e,t);break;case"select":n=t.value,n!=null&&Ut(e,!!t.multiple,n,!1)}};pd=No;xd=yt;var vx={usingClientEntryPoint:!1,Events:[os,Tt,Tl,md,hd,No]},yr={findFiberByHostInstance:lt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wx={bundleType:yr.bundleType,version:yr.version,rendererPackageName:yr.rendererPackageName,rendererConfig:yr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:En.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=vd(e),e===null?null:e.stateNode},findFiberByHostInstance:yr.findFiberByHostInstance||gx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ls=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ls.isDisabled&&Ls.supportsFiber)try{Pl=Ls.inject(wx),un=Ls}catch{}}Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vx;Ue.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Po(n))throw Error(E(200));return xx(e,n,null,t)};Ue.createRoot=function(e,n){if(!Po(e))throw Error(E(299));var t=!1,r="",l=Yf;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),n=Eo(e,1,!1,null,null,t,!1,r,l),e[bn]=n.current,qr(e.nodeType===8?e.parentNode:e),new _o(n)};Ue.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=vd(n),e=e===null?null:e.stateNode,e};Ue.flushSync=function(e){return yt(e)};Ue.hydrate=function(e,n,t){if(!Bl(n))throw Error(E(200));return Hl(null,e,n,!0,t)};Ue.hydrateRoot=function(e,n,t){if(!Po(e))throw Error(E(405));var r=t!=null&&t.hydratedSources||null,l=!1,a="",i=Yf;if(t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),n=Jf(n,null,e,1,t??null,l,!1,a,i),e[bn]=n.current,qr(e),r)for(e=0;e<r.length;e++)t=r[e],l=t._getVersion,l=l(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,l]:n.mutableSourceEagerHydrationData.push(t,l);return new $l(n)};Ue.render=function(e,n,t){if(!Bl(n))throw Error(E(200));return Hl(null,e,n,!1,t)};Ue.unmountComponentAtNode=function(e){if(!Bl(e))throw Error(E(40));return e._reactRootContainer?(yt(function(){Hl(null,null,e,!1,function(){e._reactRootContainer=null,e[bn]=null})}),!0):!1};Ue.unstable_batchedUpdates=No;Ue.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!Bl(t))throw Error(E(200));if(e==null||e._reactInternals===void 0)throw Error(E(38));return Hl(e,n,t,!1,r)};Ue.version="18.3.1-next-f1338f8080-20240426";function Zf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Zf)}catch(e){console.error(e)}}Zf(),Yu.exports=Ue;var jx=Yu.exports,em,su=jx;em=su.createRoot,su.hydrateRoot;/**
 * @remix-run/router v1.23.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ns(){return ns=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},ns.apply(null,arguments)}var Fn;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Fn||(Fn={}));const lu="popstate";function Nx(e){e===void 0&&(e={});function n(r,l){let{pathname:a,search:i,hash:o}=r.location;return Ei("",{pathname:a,search:i,hash:o},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function t(r,l){return typeof l=="string"?l:jl(l)}return kx(n,t,null,e)}function te(e,n){if(e===!1||e===null||typeof e>"u")throw new Error(n)}function Ro(e,n){if(!e){typeof console<"u"&&console.warn(n);try{throw new Error(n)}catch{}}}function bx(){return Math.random().toString(36).substr(2,8)}function au(e,n){return{usr:e.state,key:e.key,idx:n}}function Ei(e,n,t,r){return t===void 0&&(t=null),ns({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof n=="string"?lr(n):n,{state:t,key:n&&n.key||r||bx()})}function jl(e){let{pathname:n="/",search:t="",hash:r=""}=e;return t&&t!=="?"&&(n+=t.charAt(0)==="?"?t:"?"+t),r&&r!=="#"&&(n+=r.charAt(0)==="#"?r:"#"+r),n}function lr(e){let n={};if(e){let t=e.indexOf("#");t>=0&&(n.hash=e.substr(t),e=e.substr(0,t));let r=e.indexOf("?");r>=0&&(n.search=e.substr(r),e=e.substr(0,r)),e&&(n.pathname=e)}return n}function kx(e,n,t,r){r===void 0&&(r={});let{window:l=document.defaultView,v5Compat:a=!1}=r,i=l.history,o=Fn.Pop,c=null,u=f();u==null&&(u=0,i.replaceState(ns({},i.state,{idx:u}),""));function f(){return(i.state||{idx:null}).idx}function d(){o=Fn.Pop;let j=f(),m=j==null?null:j-u;u=j,c&&c({action:o,location:v.location,delta:m})}function p(j,m){o=Fn.Push;let h=Ei(v.location,j,m);u=f()+1;let x=au(h,u),b=v.createHref(h);try{i.pushState(x,"",b)}catch(k){if(k instanceof DOMException&&k.name==="DataCloneError")throw k;l.location.assign(b)}a&&c&&c({action:o,location:v.location,delta:1})}function g(j,m){o=Fn.Replace;let h=Ei(v.location,j,m);u=f();let x=au(h,u),b=v.createHref(h);i.replaceState(x,"",b),a&&c&&c({action:o,location:v.location,delta:0})}function y(j){let m=l.location.origin!=="null"?l.location.origin:l.location.href,h=typeof j=="string"?j:jl(j);return h=h.replace(/ $/,"%20"),te(m,"No window.location.(origin|href) available to create URL for href: "+h),new URL(h,m)}let v={get action(){return o},get location(){return e(l,i)},listen(j){if(c)throw new Error("A history only accepts one active listener");return l.addEventListener(lu,d),c=j,()=>{l.removeEventListener(lu,d),c=null}},createHref(j){return n(l,j)},createURL:y,encodeLocation(j){let m=y(j);return{pathname:m.pathname,search:m.search,hash:m.hash}},push:p,replace:g,go(j){return i.go(j)}};return v}var iu;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(iu||(iu={}));function Sx(e,n,t){return t===void 0&&(t="/"),Ex(e,n,t)}function Ex(e,n,t,r){let l=typeof n=="string"?lr(n):n,a=Oo(l.pathname||"/",t);if(a==null)return null;let i=nm(e);Cx(i);let o=null,c=Ix(a);for(let u=0;o==null&&u<i.length;++u)o=Dx(i[u],c);return o}function nm(e,n,t,r){n===void 0&&(n=[]),t===void 0&&(t=[]),r===void 0&&(r="");let l=(a,i,o)=>{let c={relativePath:o===void 0?a.path||"":o,caseSensitive:a.caseSensitive===!0,childrenIndex:i,route:a};c.relativePath.startsWith("/")&&(te(c.relativePath.startsWith(r),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(r.length));let u=Qn([r,c.relativePath]),f=t.concat(c);a.children&&a.children.length>0&&(te(a.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),nm(a.children,n,f,u)),!(a.path==null&&!a.index)&&n.push({path:u,score:Ax(u,a.index),routesMeta:f})};return e.forEach((a,i)=>{var o;if(a.path===""||!((o=a.path)!=null&&o.includes("?")))l(a,i);else for(let c of tm(a.path))l(a,i,c)}),n}function tm(e){let n=e.split("/");if(n.length===0)return[];let[t,...r]=n,l=t.endsWith("?"),a=t.replace(/\?$/,"");if(r.length===0)return l?[a,""]:[a];let i=tm(r.join("/")),o=[];return o.push(...i.map(c=>c===""?a:[a,c].join("/"))),l&&o.push(...i),o.map(c=>e.startsWith("/")&&c===""?"/":c)}function Cx(e){e.sort((n,t)=>n.score!==t.score?t.score-n.score:Mx(n.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}const _x=/^:[\w-]+$/,Px=3,Rx=2,Ox=1,Lx=10,Tx=-2,ou=e=>e==="*";function Ax(e,n){let t=e.split("/"),r=t.length;return t.some(ou)&&(r+=Tx),n&&(r+=Rx),t.filter(l=>!ou(l)).reduce((l,a)=>l+(_x.test(a)?Px:a===""?Ox:Lx),r)}function Mx(e,n){return e.length===n.length&&e.slice(0,-1).every((r,l)=>r===n[l])?e[e.length-1]-n[n.length-1]:0}function Dx(e,n,t){let{routesMeta:r}=e,l={},a="/",i=[];for(let o=0;o<r.length;++o){let c=r[o],u=o===r.length-1,f=a==="/"?n:n.slice(a.length)||"/",d=zx({path:c.relativePath,caseSensitive:c.caseSensitive,end:u},f),p=c.route;if(!d)return null;Object.assign(l,d.params),i.push({params:l,pathname:Qn([a,d.pathname]),pathnameBase:Vx(Qn([a,d.pathnameBase])),route:p}),d.pathnameBase!=="/"&&(a=Qn([a,d.pathnameBase]))}return i}function zx(e,n){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[t,r]=Fx(e.path,e.caseSensitive,e.end),l=n.match(t);if(!l)return null;let a=l[0],i=a.replace(/(.)\/+$/,"$1"),o=l.slice(1);return{params:r.reduce((u,f,d)=>{let{paramName:p,isOptional:g}=f;if(p==="*"){let v=o[d]||"";i=a.slice(0,a.length-v.length).replace(/(.)\/+$/,"$1")}const y=o[d];return g&&!y?u[p]=void 0:u[p]=(y||"").replace(/%2F/g,"/"),u},{}),pathname:a,pathnameBase:i,pattern:e}}function Fx(e,n,t){n===void 0&&(n=!1),t===void 0&&(t=!0),Ro(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],l="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(i,o,c)=>(r.push({paramName:o,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),l+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?l+="\\/*$":e!==""&&e!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,n?void 0:"i"),r]}function Ix(e){try{return e.split("/").map(n=>decodeURIComponent(n).replace(/\//g,"%2F")).join("/")}catch(n){return Ro(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+n+").")),e}}function Oo(e,n){if(n==="/")return e;if(!e.toLowerCase().startsWith(n.toLowerCase()))return null;let t=n.endsWith("/")?n.length-1:n.length,r=e.charAt(t);return r&&r!=="/"?null:e.slice(t)||"/"}const Ux=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,$x=e=>Ux.test(e);function Bx(e,n){n===void 0&&(n="/");let{pathname:t,search:r="",hash:l=""}=typeof e=="string"?lr(e):e,a;if(t)if($x(t))a=t;else{if(t.includes("//")){let i=t;t=rm(t),Ro(!1,"Pathnames cannot have embedded double slashes - normalizing "+(i+" -> "+t))}t.startsWith("/")?a=cu(t.substring(1),"/"):a=cu(t,n)}else a=n;return{pathname:a,search:Wx(r),hash:qx(l)}}function cu(e,n){let t=n.replace(/\/+$/,"").split("/");return e.split("/").forEach(l=>{l===".."?t.length>1&&t.pop():l!=="."&&t.push(l)}),t.length>1?t.join("/"):"/"}function ja(e,n,t,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+n+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Hx(e){return e.filter((n,t)=>t===0||n.route.path&&n.route.path.length>0)}function Lo(e,n){let t=Hx(e);return n?t.map((r,l)=>l===t.length-1?r.pathname:r.pathnameBase):t.map(r=>r.pathnameBase)}function To(e,n,t,r){r===void 0&&(r=!1);let l;typeof e=="string"?l=lr(e):(l=ns({},e),te(!l.pathname||!l.pathname.includes("?"),ja("?","pathname","search",l)),te(!l.pathname||!l.pathname.includes("#"),ja("#","pathname","hash",l)),te(!l.search||!l.search.includes("#"),ja("#","search","hash",l)));let a=e===""||l.pathname==="",i=a?"/":l.pathname,o;if(i==null)o=t;else{let d=n.length-1;if(!r&&i.startsWith("..")){let p=i.split("/");for(;p[0]==="..";)p.shift(),d-=1;l.pathname=p.join("/")}o=d>=0?n[d]:"/"}let c=Bx(l,o),u=i&&i!=="/"&&i.endsWith("/"),f=(a||i===".")&&t.endsWith("/");return!c.pathname.endsWith("/")&&(u||f)&&(c.pathname+="/"),c}const rm=e=>e.replace(/\/\/+/g,"/"),Qn=e=>rm(e.join("/")),Vx=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Wx=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,qx=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function Qx(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const sm=["post","put","patch","delete"];new Set(sm);const Kx=["get",...sm];new Set(Kx);/**
 * React Router v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ts(){return ts=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},ts.apply(null,arguments)}const Ao=N.createContext(null),Gx=N.createContext(null),et=N.createContext(null),Vl=N.createContext(null),Cn=N.createContext({outlet:null,matches:[],isDataRoute:!1}),lm=N.createContext(null);function Xx(e,n){let{relative:t}=n===void 0?{}:n;ar()||te(!1);let{basename:r,navigator:l}=N.useContext(et),{hash:a,pathname:i,search:o}=im(e,{relative:t}),c=i;return r!=="/"&&(c=i==="/"?r:Qn([r,i])),l.createHref({pathname:c,search:o,hash:a})}function ar(){return N.useContext(Vl)!=null}function ir(){return ar()||te(!1),N.useContext(Vl).location}function am(e){N.useContext(et).static||N.useLayoutEffect(e)}function sn(){let{isDataRoute:e}=N.useContext(Cn);return e?c0():Jx()}function Jx(){ar()||te(!1);let e=N.useContext(Ao),{basename:n,future:t,navigator:r}=N.useContext(et),{matches:l}=N.useContext(Cn),{pathname:a}=ir(),i=JSON.stringify(Lo(l,t.v7_relativeSplatPath)),o=N.useRef(!1);return am(()=>{o.current=!0}),N.useCallback(function(u,f){if(f===void 0&&(f={}),!o.current)return;if(typeof u=="number"){r.go(u);return}let d=To(u,JSON.parse(i),a,f.relative==="path");e==null&&n!=="/"&&(d.pathname=d.pathname==="/"?n:Qn([n,d.pathname])),(f.replace?r.replace:r.push)(d,f.state,f)},[n,r,i,a,e])}function Mo(){let{matches:e}=N.useContext(Cn),n=e[e.length-1];return n?n.params:{}}function im(e,n){let{relative:t}=n===void 0?{}:n,{future:r}=N.useContext(et),{matches:l}=N.useContext(Cn),{pathname:a}=ir(),i=JSON.stringify(Lo(l,r.v7_relativeSplatPath));return N.useMemo(()=>To(e,JSON.parse(i),a,t==="path"),[e,i,a,t])}function Yx(e,n){return Zx(e,n)}function Zx(e,n,t,r){ar()||te(!1);let{navigator:l}=N.useContext(et),{matches:a}=N.useContext(Cn),i=a[a.length-1],o=i?i.params:{};i&&i.pathname;let c=i?i.pathnameBase:"/";i&&i.route;let u=ir(),f;if(n){var d;let j=typeof n=="string"?lr(n):n;c==="/"||(d=j.pathname)!=null&&d.startsWith(c)||te(!1),f=j}else f=u;let p=f.pathname||"/",g=p;if(c!=="/"){let j=c.replace(/^\//,"").split("/");g="/"+p.replace(/^\//,"").split("/").slice(j.length).join("/")}let y=Sx(e,{pathname:g}),v=s0(y&&y.map(j=>Object.assign({},j,{params:Object.assign({},o,j.params),pathname:Qn([c,l.encodeLocation?l.encodeLocation(j.pathname).pathname:j.pathname]),pathnameBase:j.pathnameBase==="/"?c:Qn([c,l.encodeLocation?l.encodeLocation(j.pathnameBase).pathname:j.pathnameBase])})),a,t,r);return n&&v?N.createElement(Vl.Provider,{value:{location:ts({pathname:"/",search:"",hash:"",state:null,key:"default"},f),navigationType:Fn.Pop}},v):v}function e0(){let e=o0(),n=Qx(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),t=e instanceof Error?e.stack:null,l={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return N.createElement(N.Fragment,null,N.createElement("h2",null,"Unexpected Application Error!"),N.createElement("h3",{style:{fontStyle:"italic"}},n),t?N.createElement("pre",{style:l},t):null,null)}const n0=N.createElement(e0,null);class t0 extends N.Component{constructor(n){super(n),this.state={location:n.location,revalidation:n.revalidation,error:n.error}}static getDerivedStateFromError(n){return{error:n}}static getDerivedStateFromProps(n,t){return t.location!==n.location||t.revalidation!=="idle"&&n.revalidation==="idle"?{error:n.error,location:n.location,revalidation:n.revalidation}:{error:n.error!==void 0?n.error:t.error,location:t.location,revalidation:n.revalidation||t.revalidation}}componentDidCatch(n,t){console.error("React Router caught the following error during render",n,t)}render(){return this.state.error!==void 0?N.createElement(Cn.Provider,{value:this.props.routeContext},N.createElement(lm.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function r0(e){let{routeContext:n,match:t,children:r}=e,l=N.useContext(Ao);return l&&l.static&&l.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(l.staticContext._deepestRenderedBoundaryId=t.route.id),N.createElement(Cn.Provider,{value:n},r)}function s0(e,n,t,r){var l;if(n===void 0&&(n=[]),t===void 0&&(t=null),r===void 0&&(r=null),e==null){var a;if(!t)return null;if(t.errors)e=t.matches;else if((a=r)!=null&&a.v7_partialHydration&&n.length===0&&!t.initialized&&t.matches.length>0)e=t.matches;else return null}let i=e,o=(l=t)==null?void 0:l.errors;if(o!=null){let f=i.findIndex(d=>d.route.id&&(o==null?void 0:o[d.route.id])!==void 0);f>=0||te(!1),i=i.slice(0,Math.min(i.length,f+1))}let c=!1,u=-1;if(t&&r&&r.v7_partialHydration)for(let f=0;f<i.length;f++){let d=i[f];if((d.route.HydrateFallback||d.route.hydrateFallbackElement)&&(u=f),d.route.id){let{loaderData:p,errors:g}=t,y=d.route.loader&&p[d.route.id]===void 0&&(!g||g[d.route.id]===void 0);if(d.route.lazy||y){c=!0,u>=0?i=i.slice(0,u+1):i=[i[0]];break}}}return i.reduceRight((f,d,p)=>{let g,y=!1,v=null,j=null;t&&(g=o&&d.route.id?o[d.route.id]:void 0,v=d.route.errorElement||n0,c&&(u<0&&p===0?(u0("route-fallback"),y=!0,j=null):u===p&&(y=!0,j=d.route.hydrateFallbackElement||null)));let m=n.concat(i.slice(0,p+1)),h=()=>{let x;return g?x=v:y?x=j:d.route.Component?x=N.createElement(d.route.Component,null):d.route.element?x=d.route.element:x=f,N.createElement(r0,{match:d,routeContext:{outlet:f,matches:m,isDataRoute:t!=null},children:x})};return t&&(d.route.ErrorBoundary||d.route.errorElement||p===0)?N.createElement(t0,{location:t.location,revalidation:t.revalidation,component:v,error:g,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0}}):h()},null)}var om=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(om||{}),cm=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(cm||{});function l0(e){let n=N.useContext(Ao);return n||te(!1),n}function a0(e){let n=N.useContext(Gx);return n||te(!1),n}function i0(e){let n=N.useContext(Cn);return n||te(!1),n}function um(e){let n=i0(),t=n.matches[n.matches.length-1];return t.route.id||te(!1),t.route.id}function o0(){var e;let n=N.useContext(lm),t=a0(),r=um();return n!==void 0?n:(e=t.errors)==null?void 0:e[r]}function c0(){let{router:e}=l0(om.UseNavigateStable),n=um(cm.UseNavigateStable),t=N.useRef(!1);return am(()=>{t.current=!0}),N.useCallback(function(l,a){a===void 0&&(a={}),t.current&&(typeof l=="number"?e.navigate(l):e.navigate(l,ts({fromRouteId:n},a)))},[e,n])}const uu={};function u0(e,n,t){uu[e]||(uu[e]=!0)}function d0(e,n){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function Dr(e){let{to:n,replace:t,state:r,relative:l}=e;ar()||te(!1);let{future:a,static:i}=N.useContext(et),{matches:o}=N.useContext(Cn),{pathname:c}=ir(),u=sn(),f=To(n,Lo(o,a.v7_relativeSplatPath),c,l==="path"),d=JSON.stringify(f);return N.useEffect(()=>u(JSON.parse(d),{replace:t,state:r,relative:l}),[u,d,l,t,r]),null}function se(e){te(!1)}function f0(e){let{basename:n="/",children:t=null,location:r,navigationType:l=Fn.Pop,navigator:a,static:i=!1,future:o}=e;ar()&&te(!1);let c=n.replace(/^\/*/,"/"),u=N.useMemo(()=>({basename:c,navigator:a,static:i,future:ts({v7_relativeSplatPath:!1},o)}),[c,o,a,i]);typeof r=="string"&&(r=lr(r));let{pathname:f="/",search:d="",hash:p="",state:g=null,key:y="default"}=r,v=N.useMemo(()=>{let j=Oo(f,c);return j==null?null:{location:{pathname:j,search:d,hash:p,state:g,key:y},navigationType:l}},[c,f,d,p,g,y,l]);return v==null?null:N.createElement(et.Provider,{value:u},N.createElement(Vl.Provider,{children:t,value:v}))}function m0(e){let{children:n,location:t}=e;return Yx(Ci(n),t)}new Promise(()=>{});function Ci(e,n){n===void 0&&(n=[]);let t=[];return N.Children.forEach(e,(r,l)=>{if(!N.isValidElement(r))return;let a=[...n,l];if(r.type===N.Fragment){t.push.apply(t,Ci(r.props.children,a));return}r.type!==se&&te(!1),!r.props.index||!r.props.children||te(!1);let i={id:r.props.id||a.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(i.children=Ci(r.props.children,a)),t.push(i)}),t}/**
 * React Router DOM v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function _i(){return _i=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},_i.apply(null,arguments)}function h0(e,n){if(e==null)return{};var t={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(n.indexOf(r)!==-1)continue;t[r]=e[r]}return t}function p0(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function x0(e,n){return e.button===0&&(!n||n==="_self")&&!p0(e)}const g0=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],y0="6";try{window.__reactRouterVersion=y0}catch{}const v0="startTransition",du=uh[v0];function w0(e){let{basename:n,children:t,future:r,window:l}=e,a=N.useRef();a.current==null&&(a.current=Nx({window:l,v5Compat:!0}));let i=a.current,[o,c]=N.useState({action:i.action,location:i.location}),{v7_startTransition:u}=r||{},f=N.useCallback(d=>{u&&du?du(()=>c(d)):c(d)},[c,u]);return N.useLayoutEffect(()=>i.listen(f),[i,f]),N.useEffect(()=>d0(r),[r]),N.createElement(f0,{basename:n,children:t,location:o.location,navigationType:o.action,navigator:i,future:r})}const j0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",N0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,U=N.forwardRef(function(n,t){let{onClick:r,relative:l,reloadDocument:a,replace:i,state:o,target:c,to:u,preventScrollReset:f,viewTransition:d}=n,p=h0(n,g0),{basename:g}=N.useContext(et),y,v=!1;if(typeof u=="string"&&N0.test(u)&&(y=u,j0))try{let x=new URL(window.location.href),b=u.startsWith("//")?new URL(x.protocol+u):new URL(u),k=Oo(b.pathname,g);b.origin===x.origin&&k!=null?u=k+b.search+b.hash:v=!0}catch{}let j=Xx(u,{relative:l}),m=b0(u,{replace:i,state:o,target:c,preventScrollReset:f,relative:l,viewTransition:d});function h(x){r&&r(x),x.defaultPrevented||m(x)}return N.createElement("a",_i({},p,{href:y||j,onClick:v||a?r:h,ref:t,target:c}))});var fu;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(fu||(fu={}));var mu;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(mu||(mu={}));function b0(e,n){let{target:t,replace:r,state:l,preventScrollReset:a,relative:i,viewTransition:o}=n===void 0?{}:n,c=sn(),u=ir(),f=im(e,{relative:i});return N.useCallback(d=>{if(x0(d,t)){d.preventDefault();let p=r!==void 0?r:jl(u)===jl(f);c(e,{replace:p,state:l,preventScrollReset:a,relative:i,viewTransition:o})}},[u,c,f,r,l,t,e,a,i,o])}/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dm=(...e)=>e.filter((n,t,r)=>!!n&&n.trim()!==""&&r.indexOf(n)===t).join(" ").trim();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k0=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S0=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(n,t,r)=>r?r.toUpperCase():t.toLowerCase());/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hu=e=>{const n=S0(e);return n.charAt(0).toUpperCase()+n.slice(1)};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Na={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E0=e=>{for(const n in e)if(n.startsWith("aria-")||n==="role"||n==="title")return!0;return!1},C0=N.createContext({}),_0=()=>N.useContext(C0),P0=N.forwardRef(({color:e,size:n,strokeWidth:t,absoluteStrokeWidth:r,className:l="",children:a,iconNode:i,...o},c)=>{const{size:u=24,strokeWidth:f=2,absoluteStrokeWidth:d=!1,color:p="currentColor",className:g=""}=_0()??{},y=r??d?Number(t??f)*24/Number(n??u):t??f;return N.createElement("svg",{ref:c,...Na,width:n??u??Na.width,height:n??u??Na.height,stroke:e??p,strokeWidth:y,className:dm("lucide",g,l),...!a&&!E0(o)&&{"aria-hidden":"true"},...o},[...i.map(([v,j])=>N.createElement(v,j)),...Array.isArray(a)?a:[a]])});/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=(e,n)=>{const t=N.forwardRef(({className:r,...l},a)=>N.createElement(P0,{ref:a,iconNode:n,className:dm(`lucide-${k0(hu(e))}`,`lucide-${e}`,r),...l}));return t.displayName=hu(e),t};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R0=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],O0=D("activity",R0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L0=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Zt=D("arrow-left",L0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T0=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],he=D("arrow-right",T0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A0=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],M0=D("arrow-up-right",A0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],z0=D("badge-check",D0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],Pi=D("boxes",F0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0=[["path",{d:"M16 14v2.2l1.6 1",key:"fo4ql5"}],["path",{d:"M16 2v3",key:"otl347"}],["path",{d:"M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338",key:"7hb8p4"}],["path",{d:"M3 9h5.859",key:"numkqi"}],["path",{d:"M8 2v3",key:"1ioesn"}],["circle",{cx:"16",cy:"16",r:"6",key:"qoo3c4"}]],dt=D("calendar-clock",I0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 13h.01",key:"1sbv64"}],["path",{d:"M12 13h.01",key:"y0uutt"}],["path",{d:"M16 13h.01",key:"wip0gl"}],["path",{d:"M8 17h.01",key:"p3bg7i"}],["path",{d:"M12 17h.01",key:"p32p05"}],["path",{d:"M16 17h.01",key:"ql8jdd"}]],$0=D("calendar-days",U0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B0=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],H0=D("chevron-down",B0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],W0=D("circle-alert",V0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Do=D("circle-check",q0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]],K0=D("clock",Q0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]],X0=D("credit-card",G0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J0=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Nl=D("eye-off",J0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y0=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],bl=D("eye",Y0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z0=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],pu=D("house",Z0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg=[["path",{d:"M6 3h12",key:"ggurg9"}],["path",{d:"M6 8h12",key:"6g4wlu"}],["path",{d:"m6 13 8.5 8",key:"u1kupk"}],["path",{d:"M6 13h3",key:"wdp6ag"}],["path",{d:"M9 13c6.667 0 6.667-10 0-10",key:"1nkvk2"}]],ng=D("indian-rupee",eg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]],rg=D("layout-dashboard",tg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]],Ri=D("lock-keyhole",sg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],zr=D("lock",lg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],xu=D("log-out",ag);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],kl=D("mail",ig);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],cg=D("menu",og);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M5 12h14",key:"1ays0h"}]],dg=D("minus",ug);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],We=D("package",fg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],hg=D("phone",mg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=[["path",{d:"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z",key:"wa1lgi"}],["path",{d:"m8.5 8.5 7 7",key:"rvfmvr"}]],xg=D("pill",pg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],fm=D("plus",gg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],er=D("refresh-cw",yg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Kn=D("search",vg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Oe=D("shield-check",wg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]],ft=D("shopping-bag",jg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ng=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],Qs=D("shopping-cart",Ng);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],kg=D("sliders-horizontal",bg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Eg=D("trash-2",Sg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cg=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],_g=D("trending-up",Cg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pg=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],fn=D("triangle-alert",Pg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rg=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]],mm=D("truck",Rg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Og=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],mn=D("user",Og);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lg=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Tg=D("x",Lg);function hm(e,n){return function(){return e.apply(n,arguments)}}const{toString:Ag}=Object.prototype,{getPrototypeOf:nr}=Object,{iterator:us,toStringTag:pm}=Symbol,Sl=(({hasOwnProperty:e})=>(n,t)=>e.call(n,t))(Object.prototype),rs=(e,n)=>{let t=e;const r=[];for(;t!=null&&t!==Object.prototype;){if(r.indexOf(t)!==-1)return!1;if(r.push(t),Sl(t,n))return!0;t=nr(t)}return!1},Mg=(e,n)=>e!=null&&rs(e,n)?e[n]:void 0,zo=(e=>n=>{const t=Ag.call(n);return e[t]||(e[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),Ge=e=>(e=e.toLowerCase(),n=>zo(n)===e),Wl=e=>n=>typeof n===e,{isArray:vt}=Array,wt=Wl("undefined");function or(e){return e!==null&&!wt(e)&&e.constructor!==null&&!wt(e.constructor)&&Le(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}const xm=Ge("ArrayBuffer");function Dg(e){let n;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?n=ArrayBuffer.isView(e):n=e&&e.buffer&&xm(e.buffer),n}const zg=Wl("string"),Le=Wl("function"),gm=Wl("number"),cr=e=>e!==null&&typeof e=="object",Fg=e=>e===!0||e===!1,Ks=e=>{if(!cr(e))return!1;const n=nr(e);return(n===null||n===Object.prototype||nr(n)===null)&&!rs(e,pm)&&!rs(e,us)},Ig=e=>{if(!cr(e)||or(e))return!1;try{return Object.keys(e).length===0&&Object.getPrototypeOf(e)===Object.prototype}catch{return!1}},Ug=Ge("Date"),$g=Ge("File"),Bg=e=>!!(e&&typeof e.uri<"u"),Hg=e=>e&&typeof e.getParts<"u",Vg=Ge("Blob"),Wg=Ge("FileList"),qg=Ge("Set"),Qg=e=>cr(e)&&Le(e.pipe);function Kg(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const gu=Kg(),yu=typeof gu.FormData<"u"?gu.FormData:void 0,Gg=e=>{if(!e)return!1;if(yu&&e instanceof yu)return!0;const n=nr(e);if(!n||n===Object.prototype||!Le(e.append))return!1;const t=zo(e);return t==="formdata"||t==="object"&&Le(e.toString)&&e.toString()==="[object FormData]"},Xg=Ge("URLSearchParams"),[Jg,Yg,Zg,ey]=["ReadableStream","Request","Response","Headers"].map(Ge),ny=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function ds(e,n,{allOwnKeys:t=!1}={}){if(e===null||typeof e>"u")return;let r,l;if(typeof e!="object"&&(e=[e]),vt(e))for(r=0,l=e.length;r<l;r++)n.call(null,e[r],r,e);else{if(or(e))return;const a=t?Object.getOwnPropertyNames(e):Object.keys(e),i=a.length;let o;for(r=0;r<i;r++)o=a[r],n.call(null,e[o],o,e)}}function ym(e,n){if(or(e))return null;n=n.toLowerCase();const t=Object.keys(e);let r=t.length,l;for(;r-- >0;)if(l=t[r],n===l.toLowerCase())return l;return null}const ot=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,vm=e=>!wt(e)&&e!==ot;function Oi(...e){const{caseless:n,skipUndefined:t}=vm(this)&&this||{},r={},l=(a,i)=>{if(i==="__proto__"||i==="constructor"||i==="prototype")return;const o=n&&typeof i=="string"&&ym(r,i)||i,c=Sl(r,o)?r[o]:void 0;Ks(c)&&Ks(a)?r[o]=Oi(c,a):Ks(a)?r[o]=Oi({},a):vt(a)?r[o]=a.slice():(!t||!wt(a))&&(r[o]=a)};for(let a=0,i=e.length;a<i;a++){const o=e[a];if(!o||or(o)||(ds(o,l),typeof o!="object"||vt(o)))continue;const c=Object.getOwnPropertySymbols(o);for(let u=0;u<c.length;u++){const f=c[u];my.call(o,f)&&l(o[f],f)}}return r}const ty=(e,n,t,{allOwnKeys:r}={})=>(ds(n,(l,a)=>{t&&Le(l)?Object.defineProperty(e,a,{__proto__:null,value:hm(l,t),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(e,a,{__proto__:null,value:l,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:r}),e),ry=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),sy=(e,n,t,r)=>{e.prototype=Object.create(n.prototype,r),Object.defineProperty(e.prototype,"constructor",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(e,"super",{__proto__:null,value:n.prototype}),t&&Object.assign(e.prototype,t)},ly=(e,n,t,r)=>{let l,a,i;const o={};if(n=n||{},e==null)return n;do{for(l=Object.getOwnPropertyNames(e),a=l.length;a-- >0;)i=l[a],(!r||r(i,e,n))&&!o[i]&&(n[i]=e[i],o[i]=!0);e=t!==!1&&nr(e)}while(e&&(!t||t(e,n))&&e!==Object.prototype);return n},ay=(e,n,t)=>{e=String(e),(t===void 0||t>e.length)&&(t=e.length),t-=n.length;const r=e.indexOf(n,t);return r!==-1&&r===t},iy=e=>{if(!e)return null;if(vt(e))return e;let n=e.length;if(!gm(n))return null;const t=new Array(n);for(;n-- >0;)t[n]=e[n];return t},oy=(e=>n=>e&&n instanceof e)(typeof Uint8Array<"u"&&nr(Uint8Array)),cy=(e,n)=>{const r=(e&&e[us]).call(e);let l;for(;(l=r.next())&&!l.done;){const a=l.value;n.call(e,a[0],a[1])}},uy=(e,n)=>{let t;const r=[];for(;(t=e.exec(n))!==null;)r.push(t);return r},dy=Ge("HTMLFormElement"),fy=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,r,l){return r.toUpperCase()+l}),{propertyIsEnumerable:my}=Object.prototype,hy=Ge("RegExp"),wm=(e,n)=>{const t=Object.getOwnPropertyDescriptors(e),r={};ds(t,(l,a)=>{let i;(i=n(l,a,e))!==!1&&(r[a]=i||l)}),Object.defineProperties(e,r)},py=e=>{wm(e,(n,t)=>{if(Le(e)&&["arguments","caller","callee"].includes(t))return!1;const r=e[t];if(Le(r)){if(n.enumerable=!1,"writable"in n){n.writable=!1;return}n.set||(n.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},xy=(e,n)=>{const t={},r=l=>{l.forEach(a=>{t[a]=!0})};return vt(e)?r(e):r(String(e).split(n)),t},gy=()=>{},yy=(e,n)=>e!=null&&Number.isFinite(e=+e)?e:n;function vy(e){return!!(e&&Le(e.append)&&e[pm]==="FormData"&&e[us])}const wy=e=>{const n=new WeakSet,t=r=>{if(cr(r)){if(n.has(r))return;if(or(r))return r;if(!("toJSON"in r)){n.add(r);let l;if(qg(r)){l=[];for(const a of r){const i=t(a);!wt(i)&&l.push(i)}}else l=vt(r)?[]:{},ds(r,(a,i)=>{const o=t(a);!wt(o)&&(l[i]=o)});return n.delete(r),l}}return r};return t(e)},jy=Ge("AsyncFunction"),Ny=e=>e&&(cr(e)||Le(e))&&Le(e.then)&&Le(e.catch),jm=((e,n)=>e?setImmediate:n?((t,r)=>(ot.addEventListener("message",({source:l,data:a})=>{l===ot&&a===t&&r.length&&r.shift()()},!1),l=>{r.push(l),ot.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",Le(ot.postMessage)),by=typeof queueMicrotask<"u"?queueMicrotask.bind(ot):typeof process<"u"&&process.nextTick||jm,Nm=e=>e!=null&&Le(e[us]),ky=e=>e!=null&&rs(e,us)&&Nm(e),w={isArray:vt,isArrayBuffer:xm,isBuffer:or,isFormData:Gg,isArrayBufferView:Dg,isString:zg,isNumber:gm,isBoolean:Fg,isObject:cr,isPlainObject:Ks,isEmptyObject:Ig,isReadableStream:Jg,isRequest:Yg,isResponse:Zg,isHeaders:ey,isUndefined:wt,isDate:Ug,isFile:$g,isReactNativeBlob:Bg,isReactNative:Hg,isBlob:Vg,isRegExp:hy,isFunction:Le,isStream:Qg,isURLSearchParams:Xg,isTypedArray:oy,isFileList:Wg,forEach:ds,merge:Oi,extend:ty,trim:ny,stripBOM:ry,inherits:sy,toFlatObject:ly,kindOf:zo,kindOfTest:Ge,endsWith:ay,toArray:iy,forEachEntry:cy,matchAll:uy,isHTMLForm:dy,hasOwnProperty:Sl,hasOwnProp:Sl,hasOwnInPrototypeChain:rs,getSafeProp:Mg,reduceDescriptors:wm,freezeMethods:py,toObjectSet:xy,toCamelCase:fy,noop:gy,toFiniteNumber:yy,findKey:ym,global:ot,isContextDefined:vm,isSpecCompliantForm:vy,toJSONObject:wy,isAsyncFn:jy,isThenable:Ny,setImmediate:jm,asap:by,isIterable:Nm,isSafeIterable:ky},Sy=w.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),Ey=e=>{const n={};let t,r,l;return e&&e.split(`
`).forEach(function(i){l=i.indexOf(":"),t=i.substring(0,l).trim().toLowerCase(),r=i.substring(l+1).trim();const o=w.hasOwnProp(n,t);!t||o&&w.hasOwnProp(Sy,t)||(t==="set-cookie"?o?n[t].push(r):n[t]=[r]:n[t]=o?n[t]+", "+r:r)}),n};function Cy(e){let n=0,t=e.length;for(;n<t;){const r=e.charCodeAt(n);if(r!==9&&r!==32)break;n+=1}for(;t>n;){const r=e.charCodeAt(t-1);if(r!==9&&r!==32)break;t-=1}return n===0&&t===e.length?e:e.slice(n,t)}const _y=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),Py=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function Fo(e,n){return w.isArray(e)?e.map(t=>Fo(t,n)):Cy(String(e).replace(n,""))}const Ry=e=>Fo(e,_y),Oy=e=>Fo(e,Py);function bm(e){const n=Object.create(null);return w.forEach(e.toJSON(),(t,r)=>{n[r]=Oy(t)}),n}const vu=Symbol("internals");function vr(e){return e&&String(e).trim().toLowerCase()}function Gs(e){return e===!1||e==null?e:w.isArray(e)?e.map(Gs):Ry(String(e))}function Ly(e){const n=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;for(;r=t.exec(e);)n[r[1]]=r[2];return n}const Ty=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function ba(e){let n=0,t=e.length;for(;n<t;){const r=e.charCodeAt(n);if(r!==9&&r!==32)break;n+=1}for(;t>n;){const r=e.charCodeAt(t-1);if(r!==9&&r!==32)break;t-=1}return n===0&&t===e.length?e:e.slice(n,t)}function Ay(e){const n=e.length-1;if(n<1||e.charCodeAt(0)!==34||e.charCodeAt(n)!==34)return e;let t="";for(let r=1;r<n;r++){const l=e.charCodeAt(r);if(l===34||l===92&&(r+=1,r>=n))return e;t+=e[r]}return t}function My(e){const n=Object.create(null),t=String(e);let r=0,l=!1,a=!1;function i(o){const c=ba(t.slice(r,o)),u=c.indexOf("=");if(u<1)return;const f=ba(c.slice(0,u));if(!Ty.test(f))return;const d=f.toLowerCase();if(d==="__proto__"||d==="constructor"||d==="prototype")return;const p=ba(c.slice(u+1));n[d]=Ay(p)}for(let o=0;o<t.length;o++){const c=t.charCodeAt(o);l?a?a=!1:c===92?a=!0:c===34&&(l=!1):c===34?l=!0:(c===44||c===59)&&(i(o),r=o+1)}return i(t.length),n}const Dy=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());function ka(e,n,t,r,l){if(w.isFunction(r))return r.call(this,n,t);if(l&&(n=t),!!w.isString(n)){if(w.isString(r))return n.indexOf(r)!==-1;if(w.isRegExp(r))return r.test(n)}}function zy(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(n,t,r)=>t.toUpperCase()+r)}function Fy(e,n){const t=w.toCamelCase(" "+n);["get","set","has"].forEach(r=>{Object.defineProperty(e,r+t,{__proto__:null,value:function(l,a,i){return this[r].call(this,n,l,a,i)},configurable:!0})})}let we=class{constructor(n){n&&this.set(n)}set(n,t,r){const l=this;function a(o,c,u){const f=vr(c);if(!f)return;const d=w.findKey(l,f);(!d||l[d]===void 0||u===!0||u===void 0&&l[d]!==!1)&&(l[d||c]=Gs(o))}const i=(o,c)=>w.forEach(o,(u,f)=>a(u,f,c));if(w.isPlainObject(n)||n instanceof this.constructor)i(n,t);else if(w.isString(n)&&(n=n.trim())&&!Dy(n))i(Ey(n),t);else if(w.isObject(n)&&w.isSafeIterable(n)){let o=Object.create(null),c,u;for(const f of n){if(!w.isArray(f))throw new TypeError("Object iterator must return a key-value pair");u=f[0],w.hasOwnProp(o,u)?(c=o[u],o[u]=w.isArray(c)?[...c,f[1]]:[c,f[1]]):o[u]=f[1]}i(o,t)}else n!=null&&a(t,n,r);return this}get(n,t){if(n=vr(n),n){const r=w.findKey(this,n);if(r){const l=this[r];if(!t)return l;if(t===!0)return Ly(l);if(w.isFunction(t))return t.call(this,l,r);if(w.isRegExp(t))return t.exec(l);throw new TypeError("parser must be boolean|regexp|function")}}}has(n,t){if(n=vr(n),n){const r=w.findKey(this,n);return!!(r&&this[r]!==void 0&&(!t||ka(this,this[r],r,t)))}return!1}delete(n,t){const r=this;let l=!1;function a(i){if(i=vr(i),i){const o=w.findKey(r,i);o&&(!t||ka(r,r[o],o,t))&&(delete r[o],l=!0)}}return w.isArray(n)?n.forEach(a):a(n),l}clear(n){const t=Object.keys(this);let r=t.length,l=!1;for(;r--;){const a=t[r];(!n||ka(this,this[a],a,n,!0))&&(delete this[a],l=!0)}return l}normalize(n){const t=this,r={};return w.forEach(this,(l,a)=>{const i=w.findKey(r,a);if(i){t[i]=Gs(l),delete t[a];return}const o=n?zy(a):String(a).trim();o!==a&&delete t[a],t[o]=Gs(l),r[o]=!0}),this}concat(...n){return this.constructor.concat(this,...n)}toJSON(n){const t=Object.create(null);return w.forEach(this,(r,l)=>{r!=null&&r!==!1&&(t[l]=n&&w.isArray(r)?r.join(", "):r)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([n,t])=>n+": "+t).join(`
`)}getSetCookie(){const n=this.get("set-cookie");return w.isArray(n)?n:n==null||n===!1?[]:[n]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(n){return n instanceof this?n:new this(n)}static parseParameters(n){return My(n)}static concat(n,...t){const r=new this(n);return t.forEach(l=>r.set(l)),r}static accessor(n){const r=(this[vu]=this[vu]={accessors:{}}).accessors,l=this.prototype;function a(i){const o=vr(i);r[o]||(Fy(l,i),r[o]=!0)}return w.isArray(n)?n.forEach(a):a(n),this}};we.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);w.reduceDescriptors(we.prototype,({value:e},n)=>{let t=n[0].toUpperCase()+n.slice(1);return{get:()=>e,set(r){this[t]=r}}});w.freezeMethods(we);const El="[REDACTED ****]";function Iy(e){if(w.hasOwnProp(e,"toJSON"))return!0;let n=Object.getPrototypeOf(e);for(;n&&n!==Object.prototype;){if(w.hasOwnProp(n,"toJSON"))return!0;n=Object.getPrototypeOf(n)}return!1}function Uy(e,n){const t=new Set(n.map(a=>String(a).toLowerCase())),r=[],l=a=>{if(a===null||typeof a!="object"||w.isBuffer(a))return a;if(r.indexOf(a)!==-1)return;a instanceof we&&(a=a.toJSON()),r.push(a);let i;if(w.isArray(a))i=[],a.forEach((o,c)=>{const u=l(o);w.isUndefined(u)||(i[c]=u)});else{if(!w.isPlainObject(a)&&Iy(a))return r.pop(),a;i=Object.create(null);for(const[o,c]of Object.entries(a)){const u=t.has(o.toLowerCase())?El:l(c);w.isUndefined(u)||(i[o]=u)}}return r.pop(),i};return l(e)}function wu(e){try{return String(e)}catch{return""}}function $y(e){return e.errors.map(t=>{try{return t&&t.message?wu(t.message):wu(t)}catch{return""}}).filter(Boolean).join("; ")||e.name||"AggregateError"}let C=class km extends Error{static from(n,t,r,l,a,i){let o=n.message;!o&&w.isArray(n.errors)&&n.errors.length&&(o=$y(n));const c=new km(o,t||n.code,r,l,a);return Object.defineProperty(c,"cause",{__proto__:null,value:n,writable:!0,enumerable:!1,configurable:!0}),c.name=n.name,n.status!=null&&c.status==null&&(c.status=n.status),i&&Object.assign(c,i),c}constructor(n,t,r,l,a){super(n),Object.defineProperty(this,"message",{__proto__:null,value:n,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,t&&(this.code=t),r&&(this.config=r),l&&(this.request=l),a&&(this.response=a,this.status=a.status)}toJSON(){const n=this.config,t=n&&w.hasOwnProp(n,"redact")?n.redact:void 0,r=w.isArray(t)&&t.length>0?Uy(n,t):w.toJSONObject(n);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:r,code:this.code,status:this.status}}};C.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";C.ERR_BAD_OPTION="ERR_BAD_OPTION";C.ECONNABORTED="ECONNABORTED";C.ETIMEDOUT="ETIMEDOUT";C.ECONNREFUSED="ECONNREFUSED";C.ERR_NETWORK="ERR_NETWORK";C.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";C.ERR_DEPRECATED="ERR_DEPRECATED";C.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";C.ERR_BAD_REQUEST="ERR_BAD_REQUEST";C.ERR_CANCELED="ERR_CANCELED";C.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";C.ERR_INVALID_URL="ERR_INVALID_URL";C.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const By=null,Sm=100;function Li(e){return w.isPlainObject(e)||w.isArray(e)}function Em(e){return w.endsWith(e,"[]")?e.slice(0,-2):e}function Sa(e,n,t){return e?e.concat(n).map(function(l,a){return l=Em(l),!t&&a?"["+l+"]":l}).join(t?".":""):n}function Hy(e){return w.isArray(e)&&!e.some(Li)}const Vy=w.toFlatObject(w,{},null,function(n){return/^is[A-Z]/.test(n)});function ql(e,n,t){if(!w.isObject(e))throw new TypeError("target must be an object");n=n||new FormData,t=w.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(h,x){return!w.isUndefined(x[h])});const r=t.metaTokens,l=t.visitor||y,a=t.dots,i=t.indexes,o=t.Blob||typeof Blob<"u"&&Blob,c=t.maxDepth===void 0?Sm:t.maxDepth,u=o&&w.isSpecCompliantForm(n),f=[];if(!w.isFunction(l))throw new TypeError("visitor must be a function");function d(m){if(m===null)return"";if(w.isDate(m))return m.toISOString();if(w.isBoolean(m))return m.toString();if(!u&&w.isBlob(m))throw new C("Blob is not supported. Use a Buffer instead.");if(w.isArrayBuffer(m)||w.isTypedArray(m)){if(u&&typeof o=="function")return new o([m]);throw new C("Blob is not supported. Use a Buffer instead.",C.ERR_NOT_SUPPORT)}return m}function p(m){if(m>c)throw new C("Object is too deeply nested ("+m+" levels). Max depth: "+c,C.ERR_FORM_DATA_DEPTH_EXCEEDED)}function g(m,h){if(c===1/0)return JSON.stringify(m);const x=[];return JSON.stringify(m,function(k,S){if(!w.isObject(S))return S;for(;x.length&&x[x.length-1]!==this;)x.pop();return x.push(S),p(h+x.length-1),S})}function y(m,h,x){let b=m;if(w.isReactNative(n)&&w.isReactNativeBlob(m))return n.append(Sa(x,h,a),d(m)),!1;if(m&&!x&&typeof m=="object"){if(w.endsWith(h,"{}"))h=r?h:h.slice(0,-2),m=g(m,1);else if(w.isArray(m)&&Hy(m)||(w.isFileList(m)||w.endsWith(h,"[]"))&&(b=w.toArray(m)))return h=Em(h),b.forEach(function(S,_){!(w.isUndefined(S)||S===null)&&n.append(i===!0?Sa([h],_,a):i===null?h:h+"[]",d(S))}),!1}return Li(m)?!0:(n.append(Sa(x,h,a),d(m)),!1)}const v=Object.assign(Vy,{defaultVisitor:y,convertValue:d,isVisitable:Li});function j(m,h,x=0){if(!w.isUndefined(m)){if(p(x),f.indexOf(m)!==-1)throw new Error("Circular reference detected in "+h.join("."));f.push(m),w.forEach(m,function(k,S){(!(w.isUndefined(k)||k===null)&&l.call(n,k,w.isString(S)?S.trim():S,h,v))===!0&&j(k,h?h.concat(S):[S],x+1)}),f.pop()}}if(!w.isObject(e))throw new TypeError("data must be an object");return j(e),n}function ju(e){const n={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(e).replace(/[!'()~]|%20/g,function(r){return n[r]})}function Io(e,n){this._pairs=[],e&&ql(e,this,n)}const Cm=Io.prototype;Cm.append=function(n,t){this._pairs.push([n,t])};Cm.toString=function(n){const t=n?r=>n.call(this,r,ju):ju;return this._pairs.map(function(l){return t(l[0])+"="+t(l[1])},"").join("&")};function Wy(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function _m(e,n,t){if(!n)return e;e=e||"";const r=w.isFunction(t)?{serialize:t}:t,l=w.getSafeProp(r,"encode")||Wy,a=w.getSafeProp(r,"serialize");let i;if(a?i=a(n,r):i=w.isURLSearchParams(n)?n.toString():new Io(n,r).toString(l),i){const o=e.indexOf("#");o!==-1&&(e=e.slice(0,o)),e+=(e.indexOf("?")===-1?"?":"&")+i}return e}class Nu{constructor(){this.handlers=[]}use(n,t,r){return this.handlers.push({fulfilled:n,rejected:t,synchronous:r?r.synchronous:!1,runWhen:r?r.runWhen:null}),this.handlers.length-1}eject(n){this.handlers[n]&&(this.handlers[n]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(n){w.forEach(this.handlers,function(r){r!==null&&n(r)})}}const Uo={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},qy=typeof URLSearchParams<"u"?URLSearchParams:Io,Qy=typeof FormData<"u"?FormData:null,Ky=typeof Blob<"u"?Blob:null,Gy={isBrowser:!0,classes:{URLSearchParams:qy,FormData:Qy,Blob:Ky},protocols:["http","https","file","blob","url","data"]},$o=typeof window<"u"&&typeof document<"u",Ti=typeof navigator=="object"&&navigator||void 0,Xy=$o&&(!Ti||["ReactNative","NativeScript","NS"].indexOf(Ti.product)<0),Jy=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",Yy=$o&&window.location.href||"http://localhost",Zy=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:$o,hasStandardBrowserEnv:Xy,hasStandardBrowserWebWorkerEnv:Jy,navigator:Ti,origin:Yy},Symbol.toStringTag,{value:"Module"})),fe={...Zy,...Gy};function ev(e,n){return ql(e,new fe.classes.URLSearchParams,{visitor:function(t,r,l,a){return fe.isNode&&w.isBuffer(t)?(this.append(r,t.toString("base64")),!1):a.defaultVisitor.apply(this,arguments)},...n})}const bu=Sm;function Pm(e){if(e>bu)throw new C("FormData field is too deeply nested ("+e+" levels). Max depth: "+bu,C.ERR_FORM_DATA_DEPTH_EXCEEDED)}function nv(e){const n=[],t=/[^.[\]]+|\[([^.[\]]*)]/g;let r;for(;(r=t.exec(e))!==null;)Pm(n.length),n.push(r[0]==="[]"?"":r[1]||r[0]);return n}function tv(e){const n={},t=Object.keys(e);let r;const l=t.length;let a;for(r=0;r<l;r++)a=t[r],n[a]=e[a];return n}function Rm(e){function n(t,r,l,a){Pm(a);let i=t[a++];if(i==="__proto__")return!0;const o=Number.isFinite(+i),c=a>=t.length;return i=!i&&w.isArray(l)?l.length:i,c?(w.hasOwnProp(l,i)?l[i]=w.isArray(l[i])?l[i].concat(r):[l[i],r]:l[i]=r,!o):((!w.hasOwnProp(l,i)||!w.isObject(l[i]))&&(l[i]=[]),n(t,r,l[i],a)&&w.isArray(l[i])&&(l[i]=tv(l[i])),!o)}if(w.isFormData(e)&&w.isFunction(e.entries)){const t={};return w.forEachEntry(e,(r,l)=>{n(nv(r),l,t,0)}),t}return null}const Ct=(e,n)=>e!=null&&w.hasOwnProp(e,n)?e[n]:void 0;function rv(e,n,t){if(w.isString(e))try{return(n||JSON.parse)(e),w.trim(e)}catch(r){if(r.name!=="SyntaxError")throw r}return(t||JSON.stringify)(e)}const fs={transitional:Uo,adapter:["xhr","http","fetch"],transformRequest:[function(n,t){const r=t.getContentType()||"",l=r.indexOf("application/json")>-1,a=w.isObject(n);if(a&&w.isHTMLForm(n)&&(n=new FormData(n)),w.isFormData(n))return l?JSON.stringify(Rm(n)):n;if(w.isArrayBuffer(n)||w.isBuffer(n)||w.isStream(n)||w.isFile(n)||w.isBlob(n)||w.isReadableStream(n))return n;if(w.isArrayBufferView(n))return n.buffer;if(w.isURLSearchParams(n))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),n.toString();let o;if(a){const c=Ct(this,"formSerializer");if(r.indexOf("application/x-www-form-urlencoded")>-1)return ev(n,c).toString();if((o=w.isFileList(n))||r.indexOf("multipart/form-data")>-1){const u=Ct(this,"env"),f=u&&u.FormData;return ql(o?{"files[]":n}:n,f&&new f,c)}}return a||l?(t.setContentType("application/json",!1),rv(n)):n}],transformResponse:[function(n){const t=Ct(this,"transitional")||fs.transitional,r=t&&t.forcedJSONParsing,l=Ct(this,"responseType"),a=l==="json";if(w.isResponse(n)||w.isReadableStream(n))return n;if(n&&w.isString(n)&&(r&&!l||a)){const o=!(t&&t.silentJSONParsing)&&a;try{return JSON.parse(n,Ct(this,"parseReviver"))}catch(c){if(o)throw c.name==="SyntaxError"?C.from(c,C.ERR_BAD_RESPONSE,this,null,Ct(this,"response")):c}}return n}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:fe.classes.FormData,Blob:fe.classes.Blob},validateStatus:function(n){return n>=200&&n<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};w.forEach(["delete","get","head","post","put","patch","query"],e=>{fs.headers[e]={}});function Ea(e,n){const t=this||fs,r=n||t,l=we.from(r.headers);let a=r.data;return w.forEach(e,function(o){a=o.call(t,a,l.normalize(),n?n.status:void 0)}),l.normalize(),a}function Om(e){return!!(e&&e.__CANCEL__)}let ms=class extends C{constructor(n,t,r){super(n??"canceled",C.ERR_CANCELED,t,r),this.name="CanceledError",this.__CANCEL__=!0}};function Lm(e,n,t){const r=t.config.validateStatus;!t.status||!r||r(t.status)?e(t):n(new C("Request failed with status code "+t.status,t.status>=400&&t.status<500?C.ERR_BAD_REQUEST:C.ERR_BAD_RESPONSE,t.config,t.request,t))}function sv(e){const n=/^([-+\w]{1,25}):(?:\/\/)?/.exec(e);return n&&n[1]||""}function lv(e,n){e=e||10;const t=new Array(e),r=new Array(e);let l=0,a=0,i;return n=n!==void 0?n:1e3,function(c){const u=Date.now(),f=r[a];i||(i=u),t[l]=c,r[l]=u;let d=a,p=0;for(;d!==l;)p+=t[d++],d=d%e;if(l=(l+1)%e,l===a&&(a=(a+1)%e),u-i<n)return;const g=f&&u-f;return g?Math.round(p*1e3/g):void 0}}function av(e,n){let t=0,r=1e3/n,l,a;const i=(u,f=Date.now())=>{t=f,l=null,a&&(clearTimeout(a),a=null),e(...u)};return[(...u)=>{const f=Date.now(),d=f-t;d>=r?i(u,f):(l=u,a||(a=setTimeout(()=>{a=null,i(l)},r-d)))},()=>l&&i(l)]}const Cl=(e,n,t=3)=>{let r=0;const l=lv(50,250);return av(a=>{if(!a||typeof a.loaded!="number")return;const i=a.loaded,o=a.lengthComputable?a.total:void 0,c=Math.max(0,o!=null?Math.min(i,o):i),u=Math.max(0,c-r),f=l(u);r=Math.max(r,c);const d={loaded:c,total:o,progress:o?c/o:void 0,bytes:u,rate:f||void 0,estimated:f&&o?(o-c)/f:void 0,event:a,lengthComputable:o!=null,[n?"download":"upload"]:!0};e(d)},t)},ku=(e,n)=>{const t=e!=null;return[r=>n[0]({lengthComputable:t,total:e,loaded:r}),n[1]]},Su=(e,n=w.asap)=>(...t)=>n(()=>e(...t)),iv=fe.hasStandardBrowserEnv?((e,n)=>t=>(t=new URL(t,fe.origin),e.protocol===t.protocol&&e.host===t.host&&(n||e.port===t.port)))(new URL(fe.origin),fe.navigator&&/(msie|trident)/i.test(fe.navigator.userAgent)):()=>!0,ov=fe.hasStandardBrowserEnv?{write(e,n,t,r,l,a,i){if(typeof document>"u")return;const o=[`${e}=${encodeURIComponent(n)}`];w.isNumber(t)&&o.push(`expires=${new Date(t).toUTCString()}`),w.isString(r)&&o.push(`path=${r}`),w.isString(l)&&o.push(`domain=${l}`),a===!0&&o.push("secure"),w.isString(i)&&o.push(`SameSite=${i}`),document.cookie=o.join("; ")},read(e){if(typeof document>"u")return null;const n=document.cookie.split(";");for(let t=0;t<n.length;t++){const r=n[t].replace(/^\s+/,""),l=r.indexOf("=");if(l!==-1&&r.slice(0,l)===e)try{return decodeURIComponent(r.slice(l+1))}catch{return r.slice(l+1)}}return null},remove(e){this.write(e,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function cv(e){return typeof e!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function uv(e,n){if(!n)return e;let t=e.length;for(;t>0&&e.charCodeAt(t-1)===47;)t--;return e.slice(0,t)+"/"+n.replace(/^\/+/,"")}const dv=/^https?:(?!\/\/)/i,fv=/[\t\n\r]/g;function mv(e){let n=0;for(;n<e.length&&e.charCodeAt(n)<=32;)n++;return e.slice(n)}function hv(e){return mv(e).replace(fv,"")}function pv(e){return e&&e.replace(/(^|&)([^=&]*=)?[^&]+/g,(n,t,r="")=>`${t}${r}${El}`)}function xv(e){const n=e.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${El}@`),t=n.indexOf("#"),l=(t===-1?n:n.slice(0,t)).replace(/([?&][^=&#]*=)[^&#]*/g,`$1${El}`);return t===-1?l:`${l}#${pv(n.slice(t+1))}`}function Eu(e,n){if(typeof e=="string"){const t=hv(e);if(dv.test(t))throw new C(`Invalid URL ${JSON.stringify(xv(t))}: missing "//" after protocol`,C.ERR_INVALID_URL,n)}}function Tm(e,n,t,r){Eu(n,r);let l=!cv(n);return e&&(l||t===!1)?(Eu(e,r),uv(e,n)):n}const Cu=e=>e instanceof we?{...e}:e,gv=e=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(e).concat(Object.getOwnPropertySymbols(e).filter(n=>Object.getOwnPropertyDescriptor(e,n).enumerable)):Object.keys(e);function jt(e,n){e=e||{},n=n||{};const t=Object.create(null);Object.defineProperty(t,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function r(f,d,p,g){return w.isPlainObject(f)&&w.isPlainObject(d)?w.merge.call({caseless:g},f,d):w.isPlainObject(d)?w.merge({},d):w.isArray(d)?d.slice():d}function l(f,d,p,g){if(w.isUndefined(d)){if(!w.isUndefined(f))return r(void 0,f,p,g)}else return r(f,d,p,g)}function a(f,d){if(!w.isUndefined(d))return r(void 0,d)}function i(f,d){if(w.isUndefined(d)){if(!w.isUndefined(f))return r(void 0,f)}else return r(void 0,d)}function o(f){const d=w.hasOwnProp(n,"transitional")?n.transitional:void 0;if(!w.isUndefined(d))if(w.isPlainObject(d)){if(w.hasOwnProp(d,f))return d[f]}else return;const p=w.hasOwnProp(e,"transitional")?e.transitional:void 0;if(w.isPlainObject(p)&&w.hasOwnProp(p,f))return p[f]}function c(f,d,p){if(w.hasOwnProp(n,p))return r(f,d);if(w.hasOwnProp(e,p))return r(void 0,f)}const u={url:a,method:a,data:a,baseURL:i,transformRequest:i,transformResponse:i,paramsSerializer:i,timeout:i,timeoutMessage:i,withCredentials:i,withXSRFToken:i,adapter:i,responseType:i,xsrfCookieName:i,xsrfHeaderName:i,onUploadProgress:i,onDownloadProgress:i,decompress:i,maxContentLength:i,maxBodyLength:i,beforeRedirect:i,transport:i,httpAgent:i,httpsAgent:i,cancelToken:i,socketPath:i,allowedSocketPaths:i,responseEncoding:i,validateStatus:c,headers:(f,d,p)=>l(Cu(f),Cu(d),p,!0)};return w.forEach(gv({...e,...n}),function(d){if(d==="__proto__"||d==="constructor"||d==="prototype")return;const p=w.hasOwnProp(u,d)?u[d]:l,g=w.hasOwnProp(e,d)?e[d]:void 0,y=w.hasOwnProp(n,d)?n[d]:void 0,v=p(g,y,d);w.isUndefined(v)&&p!==c||(t[d]=v)}),w.hasOwnProp(n,"validateStatus")&&w.isUndefined(n.validateStatus)&&o("validateStatusUndefinedResolves")===!1&&(w.hasOwnProp(e,"validateStatus")?t.validateStatus=r(void 0,e.validateStatus):delete t.validateStatus),t}const yv=["content-type","content-length"];function vv(e,n,t){if(t!=="content-only"){e.set(n);return}Object.entries(n||{}).forEach(([r,l])=>{yv.includes(r.toLowerCase())&&e.set(r,l)})}const wv=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(n,t)=>String.fromCharCode(parseInt(t,16)));function Am(e){const n=jt({},e),t=p=>w.hasOwnProp(n,p)?n[p]:void 0,r=t("data");let l=t("withXSRFToken");const a=t("xsrfHeaderName"),i=t("xsrfCookieName");let o=t("headers");const c=t("auth"),u=t("baseURL"),f=t("allowAbsoluteUrls"),d=t("url");if(n.headers=o=we.from(o),n.url=_m(Tm(u,d,f,n),t("params"),t("paramsSerializer")),c){const p=w.getSafeProp(c,"username")||"",g=w.getSafeProp(c,"password")||"";try{o.set("Authorization","Basic "+btoa(p+":"+(g?wv(g):"")))}catch(y){throw C.from(y,C.ERR_BAD_OPTION_VALUE,e)}}if(w.isFormData(r)&&(fe.hasStandardBrowserEnv||fe.hasStandardBrowserWebWorkerEnv||w.isReactNative(r)?o.setContentType(void 0):w.isFunction(r.getHeaders)&&vv(o,r.getHeaders(),t("formDataHeaderPolicy"))),fe.hasStandardBrowserEnv&&(w.isFunction(l)&&(l=l(n)),l===!0||l==null&&iv(n.url))){const g=a&&i&&ov.read(i);g&&o.set(a,g)}return n}const jv=typeof XMLHttpRequest<"u",Nv=jv&&function(e){return new Promise(function(t,r){const l=Am(e);let a=l.data;const i=we.from(l.headers).normalize();let{responseType:o,onUploadProgress:c,onDownloadProgress:u}=l,f,d,p,g,y;function v(){g&&g(),y&&y(),l.cancelToken&&l.cancelToken.unsubscribe(f),l.signal&&l.signal.removeEventListener("abort",f)}let j=new XMLHttpRequest;j.open(l.method.toUpperCase(),l.url,!0),j.timeout=l.timeout;function m(){if(!j)return;const x=we.from("getAllResponseHeaders"in j&&j.getAllResponseHeaders()),k={data:!o||o==="text"||o==="json"?j.responseText:j.response,status:j.status,statusText:j.statusText,headers:x,config:e,request:j};Lm(function(_){t(_),v()},function(_){r(_),v()},k),j=null}"onloadend"in j?j.onloadend=m:j.onreadystatechange=function(){!j||j.readyState!==4||j.status===0&&!(j.responseURL&&j.responseURL.startsWith("file:"))||setTimeout(m)},j.onabort=function(){j&&(r(new C("Request aborted",C.ECONNABORTED,e,j)),v(),j=null)},j.onerror=function(b){const k=b&&b.message?b.message:"Network Error",S=new C(k,C.ERR_NETWORK,e,j);S.event=b||null,r(S),v(),j=null},j.ontimeout=function(){let b=l.timeout?"timeout of "+l.timeout+"ms exceeded":"timeout exceeded";const k=l.transitional||Uo;l.timeoutErrorMessage&&(b=l.timeoutErrorMessage),r(new C(b,k.clarifyTimeoutError?C.ETIMEDOUT:C.ECONNABORTED,e,j)),v(),j=null},a===void 0&&i.setContentType(null),"setRequestHeader"in j&&w.forEach(bm(i),function(b,k){j.setRequestHeader(k,b)}),w.isUndefined(l.withCredentials)||(j.withCredentials=!!l.withCredentials),o&&o!=="json"&&(j.responseType=l.responseType),u&&([p,y]=Cl(u,!0),j.addEventListener("progress",p)),c&&j.upload&&([d,g]=Cl(c),j.upload.addEventListener("progress",d),j.upload.addEventListener("loadend",g)),(l.cancelToken||l.signal)&&(f=x=>{j&&(r(!x||x.type?new ms(null,e,j):x),j.abort(),v(),j=null)},l.cancelToken&&l.cancelToken.subscribe(f),l.signal&&(l.signal.aborted?f():l.signal.addEventListener("abort",f)));const h=sv(l.url);if(h&&!fe.protocols.includes(h)){r(new C("Unsupported protocol "+h+":",C.ERR_BAD_REQUEST,e)),v();return}j.send(a||null)})},bv=(e,n)=>{if(e=e?e.filter(Boolean):[],!n&&!e.length)return;const t=new AbortController;let r=!1;const l=function(c){if(!r){r=!0,i();const u=c instanceof Error?c:this.reason;t.abort(u instanceof C?u:new ms(u instanceof Error?u.message:u))}};let a=n&&setTimeout(()=>{a=null,l(new C(`timeout of ${n}ms exceeded`,C.ETIMEDOUT))},n);const i=()=>{e&&(a&&clearTimeout(a),a=null,e.forEach(c=>{c.unsubscribe?c.unsubscribe(l):c.removeEventListener("abort",l)}),e=null)};e.forEach(c=>{if(!r){if(c.aborted){l.call(c);return}c.addEventListener("abort",l,{once:!0})}});const{signal:o}=t;return o.unsubscribe=()=>w.asap(i),o},kv=function*(e,n){let t=e.byteLength;if(t<n){yield e;return}let r=0,l;for(;r<t;)l=r+n,yield e.slice(r,l),r=l},Sv=async function*(e,n){for await(const t of Ev(e))yield*kv(t,n)},Ev=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}const n=e.getReader();try{for(;;){const{done:t,value:r}=await n.read();if(t)break;yield r}}finally{await n.cancel()}},_u=(e,n,t,r)=>{const l=Sv(e,n);let a=0,i,o=c=>{i||(i=!0,r&&r(c))};return new ReadableStream({async pull(c){try{const{done:u,value:f}=await l.next();if(u){o(),c.close();return}let d=f.byteLength;if(t){let p=a+=d;t(p)}c.enqueue(new Uint8Array(f))}catch(u){throw o(u),u}},cancel(c){return o(c),l.return()}},{highWaterMark:2})},Pu=e=>e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102,Mm=(e,n,t)=>n+2<t&&Pu(e.charCodeAt(n+1))&&Pu(e.charCodeAt(n+2)),Ru=e=>e<=57?e-48:(e&223)-55,Cv=e=>e>=65&&e<=90||e>=97&&e<=122||e>=48&&e<=57||e===43||e===47||e===45||e===95,_v=e=>e===9||e===10||e===12||e===13||e===32,Pv=e=>{const n=Math.floor(e/4),t=e%4;return n*3+(t===2?1:t===3?2:0)},Rv=e=>{const n=e.length;let t=0;return n>0&&e.charCodeAt(n-1)===61&&(t++,n>1&&e.charCodeAt(n-2)===61&&t++),Math.floor((n-t)*3/4)},Ov=e=>{const n=e.length;let t=0,r=0,l=!1;for(let a=0;a<n;a++){let i=e.charCodeAt(a);if(i===37&&Mm(e,a,n)&&(i=Ru(e.charCodeAt(a+1))*16+Ru(e.charCodeAt(a+2)),a+=2),!_v(i)){if(i===61){r++;continue}if(!Cv(i)||r>0){l=!0;continue}t++}}return l||r>2||r>0&&(t+r)%4!==0||t%4===1?Rv(e):Pv(t)},Lv=(e,n)=>{if(!e||typeof e!="string"||!e.startsWith("data:"))return 0;const t=e.indexOf(",");if(t<0)return 0;const r=e.slice(5,t),l=e.slice(t+1);if(/;base64/i.test(r))return n(l);let i=0;for(let o=0,c=l.length;o<c;o++){const u=l.charCodeAt(o);if(u===37&&Mm(l,o,c))i+=1,o+=2;else if(u<128)i+=1;else if(u<2048)i+=2;else if(u>=55296&&u<=56319&&o+1<c){const f=l.charCodeAt(o+1);f>=56320&&f<=57343?(i+=4,o++):i+=3}else i+=3}return i};function Tv(e){const n=typeof e=="string"?e.indexOf("#"):-1;return Lv(n===-1?e:e.slice(0,n),Ov)}const Bo="1.19.0",Ou=64*1024,{isFunction:Ts}=w,Av=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(n,t)=>String.fromCharCode(parseInt(t,16))),Lu=e=>{if(!w.isString(e))return e;try{return decodeURIComponent(e)}catch{return e}},Tu=(e,...n)=>{try{return!!e(...n)}catch{return!1}},Mv=e=>{const n=e.indexOf("://");let t=e;return n!==-1&&(t=t.slice(n+3)),t.includes("@")||t.includes(":")},Dv=e=>{const n=w.global!==void 0&&w.global!==null?w.global:globalThis,{ReadableStream:t,TextEncoder:r}=n;e=w.merge.call({skipUndefined:!0},{Request:n.Request,Response:n.Response},e);const{fetch:l,Request:a,Response:i}=e,o=l?Ts(l):typeof fetch=="function",c=Ts(a),u=Ts(i);if(!o)return!1;const f=o&&Ts(t),d=o&&(typeof r=="function"?(m=>h=>m.encode(h))(new r):async m=>new Uint8Array(await new a(m).arrayBuffer())),p=c&&f&&Tu(()=>{let m=!1;const h=new a(fe.origin,{body:new t,method:"POST",get duplex(){return m=!0,"half"}}),x=h.headers.has("Content-Type");return h.body!=null&&h.body.cancel(),m&&!x}),g=u&&f&&Tu(()=>w.isReadableStream(new i("").body)),y={stream:g&&(m=>m.body)};o&&["text","arrayBuffer","blob","formData","stream"].forEach(m=>{!y[m]&&(y[m]=(h,x)=>{let b=h&&h[m];if(b)return b.call(h);throw new C(`Response type '${m}' is not supported`,C.ERR_NOT_SUPPORT,x)})});const v=async m=>{if(m==null)return 0;if(w.isBlob(m))return m.size;if(w.isSpecCompliantForm(m))return(await new a(fe.origin,{method:"POST",body:m}).arrayBuffer()).byteLength;if(w.isArrayBufferView(m)||w.isArrayBuffer(m))return m.byteLength;if(w.isURLSearchParams(m)&&(m=m+""),w.isString(m))return(await d(m)).byteLength},j=async(m,h)=>{const x=w.toFiniteNumber(m.getContentLength());return x??v(h)};return async m=>{let{url:h,method:x,data:b,signal:k,cancelToken:S,timeout:_,onDownloadProgress:O,onUploadProgress:H,responseType:L,headers:re,withCredentials:ln="same-origin",fetchOptions:_n,maxContentLength:Te,maxBodyLength:kt}=Am(m);const hn=w.isNumber(Te)&&Te>-1,nt=w.isNumber(kt)&&kt>-1,P=I=>w.hasOwnProp(m,I)?m[I]:void 0;let A=l||fetch;L=L?(L+"").toLowerCase():"text";let T=bv([k,S&&S.toAbortSignal()],_),z=null;const V=T&&T.unsubscribe&&(()=>{T.unsubscribe()});let Xe,Ae=null;const St=()=>new C("Request body larger than maxBodyLength limit",C.ERR_BAD_REQUEST,m,z);try{let I;const ue=P("auth");if(ue){const M=w.getSafeProp(ue,"username")||"",Me=w.getSafeProp(ue,"password")||"";I={username:M,password:Me}}if(Mv(h)){const M=new URL(h,fe.origin);if(!I&&(M.username||M.password)){const Me=Lu(M.username),Pn=Lu(M.password);I={username:Me,password:Pn}}(M.username||M.password)&&(M.username="",M.password="",h=M.href)}if(I&&(re.delete("authorization"),re.set("Authorization","Basic "+btoa(Av((I.username||"")+":"+(I.password||""))))),hn&&typeof h=="string"&&h.startsWith("data:")&&Tv(h)>Te)throw new C("maxContentLength size of "+Te+" exceeded",C.ERR_BAD_RESPONSE,m,z);if(nt&&x!=="get"&&x!=="head"){const M=await v(b);if(typeof M=="number"&&isFinite(M)&&(Xe=M,M>kt))throw St()}const ps=nt&&(w.isReadableStream(b)||w.isStream(b)),qo=(M,Me,Pn)=>_u(M,Ou,tt=>{if(nt&&tt>kt)throw Ae=St();Me&&Me(tt)},Pn);if(p&&x!=="get"&&x!=="head"&&(H||ps)){if(Xe=Xe??await j(re,b),Xe!==0||ps){let M=new a(h,{method:"POST",body:b,duplex:"half"}),Me;if(w.isFormData(b)&&(Me=M.headers.get("content-type"))&&re.setContentType(Me),M.body){const[Pn,tt]=H&&ku(Xe,Cl(Su(H)))||[];b=qo(M.body,Pn,tt)}}}else if(ps&&!c&&f&&x!=="get"&&x!=="head")b=qo(b);else if(ps&&c&&!p&&x!=="get"&&x!=="head")throw new C("Stream request bodies are not supported by the current fetch implementation",C.ERR_NOT_SUPPORT,m,z);w.isString(ln)||(ln=ln?"include":"omit");const Wm=c&&"credentials"in a.prototype;if(w.isFormData(b)){const M=re.getContentType();M&&/^multipart\/form-data/i.test(M)&&!/boundary=/i.test(M)&&re.delete("content-type")}re.set("User-Agent","axios/"+Bo,!1);const Qo={..._n,signal:T,method:x.toUpperCase(),headers:bm(re.normalize()),body:b,duplex:"half",credentials:Wm?ln:void 0};z=c&&new a(h,Qo);let pn=await(c?A(z,_n):A(h,Qo));const Ko=we.from(pn.headers);if(hn){const M=w.toFiniteNumber(Ko.getContentLength());if(M!=null&&M>Te)throw new C("maxContentLength size of "+Te+" exceeded",C.ERR_BAD_RESPONSE,m,z)}const Kl=g&&(L==="stream"||L==="response");if(g&&pn.body&&(O||hn||Kl&&V)){const M={};["status","statusText","headers"].forEach(ur=>{M[ur]=pn[ur]});const Me=w.toFiniteNumber(Ko.getContentLength()),[Pn,tt]=O&&ku(Me,Cl(Su(O),!0))||[];let Go=0;const qm=ur=>{if(hn&&(Go=ur,Go>Te))throw new C("maxContentLength size of "+Te+" exceeded",C.ERR_BAD_RESPONSE,m,z);Pn&&Pn(ur)};pn=new i(_u(pn.body,Ou,qm,()=>{tt&&tt(),V&&V()}),M)}L=L||"text";let xn=await y[w.findKey(y,L)||"text"](pn,m);if(hn&&!g&&!Kl){let M;if(xn!=null&&(typeof xn.byteLength=="number"?M=xn.byteLength:typeof xn.size=="number"?M=xn.size:typeof xn=="string"&&(M=typeof r=="function"?new r().encode(xn).byteLength:xn.length)),typeof M=="number"&&M>Te)throw new C("maxContentLength size of "+Te+" exceeded",C.ERR_BAD_RESPONSE,m,z)}return!Kl&&V&&V(),await new Promise((M,Me)=>{Lm(M,Me,{data:xn,headers:we.from(pn.headers),status:pn.status,statusText:pn.statusText,config:m,request:z})})}catch(I){if(V&&V(),T&&T.aborted&&T.reason instanceof C){const ue=T.reason;throw ue.config=m,z&&(ue.request=z),I!==ue&&Object.defineProperty(ue,"cause",{__proto__:null,value:I,writable:!0,enumerable:!1,configurable:!0}),ue}if(Ae)throw z&&!Ae.request&&(Ae.request=z),Ae;if(I instanceof C)throw z&&!I.request&&(I.request=z),I;if(I&&I.name==="TypeError"&&/Load failed|fetch/i.test(I.message)){const ue=new C("Network Error",C.ERR_NETWORK,m,z,I&&I.response);throw Object.defineProperty(ue,"cause",{__proto__:null,value:I.cause||I,writable:!0,enumerable:!1,configurable:!0}),ue}throw C.from(I,I&&I.code,m,z,I&&I.response)}}},zv=new Map,Dm=e=>{let n=e&&e.env||{};const{fetch:t,Request:r,Response:l}=n,a=[r,l,t];let i=a.length,o=i,c,u,f=zv;for(;o--;)c=a[o],u=f.get(c),u===void 0&&f.set(c,u=o?new Map:Dv(n)),f=u;return u};Dm();const Ho={http:By,xhr:Nv,fetch:{get:Dm}};w.forEach(Ho,(e,n)=>{if(e){try{Object.defineProperty(e,"name",{__proto__:null,value:n})}catch{}Object.defineProperty(e,"adapterName",{__proto__:null,value:n})}});const Au=e=>`- ${e}`,Fv=e=>w.isFunction(e)||e===null||e===!1;function Iv(e,n){e=w.isArray(e)?e:[e];const{length:t}=e;let r,l;const a={};for(let i=0;i<t;i++){r=e[i];let o;if(l=r,!Fv(r)&&(l=Ho[(o=String(r)).toLowerCase()],l===void 0))throw new C(`Unknown adapter '${o}'`);if(l&&(w.isFunction(l)||(l=l.get(n))))break;a[o||"#"+i]=l}if(!l){const i=Object.entries(a).map(([c,u])=>`adapter ${c} `+(u===!1?"is not supported by the environment":"is not available in the build"));let o=t?i.length>1?`since :
`+i.map(Au).join(`
`):" "+Au(i[0]):"as no adapter specified";throw new C("There is no suitable adapter to dispatch the request "+o,C.ERR_NOT_SUPPORT)}return l}const zm={getAdapter:Iv,adapters:Ho};function Ca(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new ms(null,e)}function _a(e){return Ca(e),e.headers=we.from(e.headers),e.data=Ea.call(e,e.transformRequest),["post","put","patch"].indexOf(e.method)!==-1&&e.headers.setContentType("application/x-www-form-urlencoded",!1),zm.getAdapter(e.adapter||fs.adapter,e)(e).then(function(r){Ca(e),e.response=r;try{r.data=Ea.call(e,e.transformResponse,r)}finally{delete e.response}return r.headers=we.from(r.headers),r},function(r){if(!Om(r)&&(Ca(e),r&&r.response)){e.response=r.response;try{r.response.data=Ea.call(e,e.transformResponse,r.response)}finally{delete e.response}r.response.headers=we.from(r.response.headers)}return Promise.reject(r)})}const Ql={};["object","boolean","number","function","string","symbol"].forEach((e,n)=>{Ql[e]=function(r){return typeof r===e||"a"+(n<1?"n ":" ")+e}});const Mu={};Ql.transitional=function(n,t,r){function l(a,i){return"[Axios v"+Bo+"] Transitional option '"+a+"'"+i+(r?". "+r:"")}return(a,i,o)=>{if(n===!1)throw new C(l(i," has been removed"+(t?" in "+t:"")),C.ERR_DEPRECATED);return t&&!Mu[i]&&(Mu[i]=!0,console.warn(l(i," has been deprecated since v"+t+" and will be removed in the near future"))),n?n(a,i,o):!0}};Ql.spelling=function(n){return(t,r)=>(console.warn(`${r} is likely a misspelling of ${n}`),!0)};function Uv(e,n,t){if(typeof e!="object"||e===null)throw new C("options must be an object",C.ERR_BAD_OPTION_VALUE);const r=Object.keys(e);let l=r.length;for(;l-- >0;){const a=r[l],i=Object.prototype.hasOwnProperty.call(n,a)?n[a]:void 0;if(i){const o=e[a],c=o===void 0||i(o,a,e);if(c!==!0)throw new C("option "+a+" must be "+c,C.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new C("Unknown option "+a,C.ERR_BAD_OPTION)}}const Xs={assertOptions:Uv,validators:Ql},ye=Xs.validators;let mt=class{constructor(n){this.defaults=n||{},this.interceptors={request:new Nu,response:new Nu}}async request(n,t){try{return await this._request(n,t)}catch(r){if(r instanceof Error){let l={};Error.captureStackTrace?Error.captureStackTrace(l):l=new Error;const a=(()=>{if(!l.stack)return"";const i=l.stack.indexOf(`
`);return i===-1?"":l.stack.slice(i+1)})();try{if(!r.stack)r.stack=a;else if(a){const i=a.indexOf(`
`),o=i===-1?-1:a.indexOf(`
`,i+1),c=o===-1?"":a.slice(o+1);String(r.stack).endsWith(c)||(r.stack+=`
`+a)}}catch{}}throw r}}_request(n,t){typeof n=="string"?(t=t||{},t.url=n):t=n||{},t=jt(this.defaults,t);const{transitional:r,paramsSerializer:l,headers:a}=t;r!==void 0&&Xs.assertOptions(r,{silentJSONParsing:ye.transitional(ye.boolean),forcedJSONParsing:ye.transitional(ye.boolean),clarifyTimeoutError:ye.transitional(ye.boolean),legacyInterceptorReqResOrdering:ye.transitional(ye.boolean),advertiseZstdAcceptEncoding:ye.transitional(ye.boolean),validateStatusUndefinedResolves:ye.transitional(ye.boolean)},!1),l!=null&&(w.isFunction(l)?t.paramsSerializer={serialize:l}:Xs.assertOptions(l,{encode:ye.function,serialize:ye.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),Xs.assertOptions(t,{baseUrl:ye.spelling("baseURL"),withXsrfToken:ye.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let i=a&&w.merge(a.common,a[t.method]);a&&w.forEach(["delete","get","head","post","put","patch","query","common"],y=>{delete a[y]}),t.headers=we.concat(i,a);const o=[];let c=!0;this.interceptors.request.forEach(function(v){if(typeof v.runWhen=="function"&&v.runWhen(t)===!1)return;c=c&&v.synchronous;const j=t.transitional||Uo;j&&j.legacyInterceptorReqResOrdering?o.unshift(v.fulfilled,v.rejected):o.push(v.fulfilled,v.rejected)});const u=[];this.interceptors.response.forEach(function(v){u.push(v.fulfilled,v.rejected)});let f,d=0,p;if(!c){const y=[_a.bind(this),void 0];for(y.unshift(...o),y.push(...u),p=y.length,f=Promise.resolve(t);d<p;)f=f.then(y[d++],y[d++]);return f}p=o.length;let g=t;for(;d<p;){const y=o[d++],v=o[d++];try{g=y?y(g):g}catch(j){if(!v){f=Promise.reject(j);break}try{const m=v.call(this,j);w.isThenable(m)&&(f=Promise.resolve(m).then(()=>_a.call(this,g)))}catch(m){f=Promise.reject(m)}break}}if(!f)try{f=_a.call(this,g)}catch(y){f=Promise.reject(y)}for(d=0,p=u.length;d<p;)f=f.then(u[d++],u[d++]);return f}getUri(n){n=jt(this.defaults,n);const t=Tm(n.baseURL,n.url,n.allowAbsoluteUrls,n);return _m(t,n.params,n.paramsSerializer)}};w.forEach(["delete","get","head","options"],function(n){mt.prototype[n]=function(t,r){return this.request(jt(r||{},{method:n,url:t,data:r&&w.hasOwnProp(r,"data")?r.data:void 0}))}});w.forEach(["post","put","patch","query"],function(n){function t(r){return function(a,i,o){return this.request(jt(o||{},{method:n,headers:r?{"Content-Type":"multipart/form-data"}:{},url:a,data:i}))}}mt.prototype[n]=t(),n!=="query"&&(mt.prototype[n+"Form"]=t(!0))});let $v=class Fm{constructor(n){if(typeof n!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(a){t=a});const r=this;this.promise.then(l=>{if(!r._listeners)return;let a=r._listeners.length;for(;a-- >0;)r._listeners[a](l);r._listeners=null}),this.promise.then=l=>{let a;const i=new Promise(o=>{r.subscribe(o),a=o}).then(l);return i.cancel=function(){r.unsubscribe(a)},i},n(function(a,i,o){r.reason||(r.reason=new ms(a,i,o),t(r.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(n){if(this.reason){n(this.reason);return}this._listeners?this._listeners.push(n):this._listeners=[n]}unsubscribe(n){if(!this._listeners)return;const t=this._listeners.indexOf(n);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const n=new AbortController,t=r=>{n.abort(r)};return this.subscribe(t),n.signal.unsubscribe=()=>this.unsubscribe(t),n.signal}static source(){let n;return{token:new Fm(function(l){n=l}),cancel:n}}};function Bv(e){return function(t){return e.apply(null,t)}}function Hv(e){return w.isObject(e)&&e.isAxiosError===!0}const Ai={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(Ai).forEach(([e,n])=>{Ai[n]=e});function Im(e){const n=new mt(e),t=hm(mt.prototype.request,n);return w.extend(t,mt.prototype,n,{allOwnKeys:!0}),w.extend(t,n,null,{allOwnKeys:!0}),t.create=function(l){return Im(jt(e,l))},t}const Z=Im(fs);Z.Axios=mt;Z.CanceledError=ms;Z.CancelToken=$v;Z.isCancel=Om;Z.VERSION=Bo;Z.toFormData=ql;Z.AxiosError=C;Z.Cancel=Z.CanceledError;Z.all=function(n){return Promise.all(n)};Z.spread=Bv;Z.isAxiosError=Hv;Z.mergeConfig=jt;Z.AxiosHeaders=we;Z.formToJSON=e=>Rm(w.isHTMLForm(e)?new FormData(e):e);Z.getAdapter=zm.getAdapter;Z.HttpStatusCode=Ai;Z.default=Z;const{Axios:T1,AxiosError:A1,CanceledError:M1,isCancel:D1,CancelToken:z1,VERSION:F1,all:I1,Cancel:U1,isAxiosError:$1,spread:B1,toFormData:H1,AxiosHeaders:V1,HttpStatusCode:W1,formToJSON:q1,getAdapter:Q1,mergeConfig:K1,create:G1}=Z,Vo="https://ganga-medicals.onrender.com/api".replace(/\/+$/,"")+"/",q=Z.create({baseURL:Vo,withCredentials:!1,headers:{"Content-Type":"application/json"}});function Vv(){return localStorage.getItem("access_token")}function Wv(){return localStorage.getItem("refresh_token")}function Um(e){e&&(localStorage.setItem("access_token",e),q.defaults.headers.common.Authorization=`Bearer ${e}`)}function Du(){localStorage.removeItem("access_token"),localStorage.removeItem("refresh_token"),delete q.defaults.headers.common.Authorization}q.interceptors.request.use(e=>{const n=Vv();return n&&(e.headers=e.headers||{},e.headers.Authorization=`Bearer ${n}`),e},e=>Promise.reject(e));let Pa=!1,ss=[];function qv(e,n){ss.push({resolve:e,reject:n})}function Qv(e){ss.forEach(({resolve:n})=>{n(e)}),ss=[]}function Kv(e){ss.forEach(({reject:n})=>{n(e)}),ss=[]}q.interceptors.response.use(e=>e,async e=>{var l;const n=e.config,t=e.response;if(!t||t.status!==401||!n||n._retry)return Promise.reject(e);n._retry=!0;const r=Wv();if(!r)return Du(),zu(),Promise.reject(e);if(Pa)return new Promise((a,i)=>{qv(a,i)}).then(a=>(n.headers=n.headers||{},n.headers.Authorization=`Bearer ${a}`,q(n)));Pa=!0;try{const i=(l=(await Z.post(`${Vo}auth/token/refresh/`,{refresh:r},{headers:{"Content-Type":"application/json"}})).data)==null?void 0:l.access;if(!i)throw new Error("Access token was not returned by refresh endpoint.");return Um(i),Qv(i),n.headers=n.headers||{},n.headers.Authorization=`Bearer ${i}`,q(n)}catch(a){return Kv(a),Du(),zu(),Promise.reject(a)}finally{Pa=!1}});function zu(){window.location.pathname!=="/login"&&(window.location.href="/login")}async function Gv(e,n){var a,i;const t=await Z.post(`${Vo}auth/token/`,{username:e,password:n},{headers:{"Content-Type":"application/json"}}),r=(a=t.data)==null?void 0:a.access,l=(i=t.data)==null?void 0:i.refresh;if(!r)throw new Error("Login failed: access token was not returned.");return localStorage.setItem("access_token",r),l&&localStorage.setItem("refresh_token",l),Um(r),t.data}function $m(e){return q.get("products/",{params:e})}function Bm(e){return q.get(`products/${e}/`)}function Xv(e){return q.post("products/",e)}function Jv(e,n){return q.put(`products/${e}/`,n)}function Yv(e){return q.delete(`products/${e}/`)}function Zv(e){return q.get("products/low_stock/",{params:e})}function e1(e){return q.get("products/expiring_soon/",{params:e})}function n1(e){return q.post("orders/",e)}function t1(e){return q.post("payments/create-order/",{amount:e})}function r1(e){return q.post("payments/verify/",e)}function s1(){return q.get("reports/")}function l1(){return q.get("inventory/low-stock/")}function a1(){return q.get("inventory/expiring/")}function i1(){return q.get("inventory/stock-history/")}function o1(e=!0){try{localStorage.removeItem("access_token"),localStorage.removeItem("refresh_token")}catch(n){console.error("Failed to clear authentication tokens:",n)}e&&window.location.replace("/login")}const Hm=N.createContext(null);function c1({children:e}){const n=sn(),[t,r]=N.useState(null),[l,a]=N.useState(!!localStorage.getItem("access_token")),[i,o]=N.useState(!0),c=["ADMIN","SUPER_ADMIN"].includes((t==null?void 0:t.role)||""),u=v=>{v?q.defaults.headers.common.Authorization=`Bearer ${v}`:delete q.defaults.headers.common.Authorization},f=()=>{try{o1(!1)}catch(v){console.error("Logout service error:",v)}u(null),a(!1),r(null)},d=async()=>{try{const j=(await q.get("auth/users/me/")).data;return r(j),a(!0),j}catch(v){return console.error("Failed to fetch current user:",v),f(),null}};N.useEffect(()=>{let v=!0;return(async()=>{const m=localStorage.getItem("access_token");if(!m){v&&o(!1);return}u(m);try{await d()}finally{v&&o(!1)}})(),()=>{v=!1}},[]);const y={user:t,isAuthenticated:l,isAdmin:c,loading:i,login:async(v,j)=>{try{const m=await Gv(v,j),h=localStorage.getItem("access_token");if(!h)throw new Error("Login succeeded but access token was not found.");u(h);const x=await d();if(!x)throw new Error("Unable to load user profile.");return{...m,user:x}}catch(m){throw console.error("Login error:",m),f(),m}},logout:()=>{f(),n("/login",{replace:!0})}};return s.jsx(Hm.Provider,{value:y,children:e})}function hs(){const e=N.useContext(Hm);if(!e)throw new Error("useAuth must be used inside AuthProvider");return e}function u1(){const[e,n]=N.useState(""),[t,r]=N.useState(""),[l,a]=N.useState(!1),[i,o]=N.useState(!1),[c,u]=N.useState(""),f=sn(),d=hs(),p=y=>{var j;const v=(j=y==null?void 0:y.response)==null?void 0:j.data;if(!v)return(y==null?void 0:y.message)||"Unable to connect to the server.";if(v.detail)return String(v.detail);if(v.non_field_errors)return Array.isArray(v.non_field_errors)?v.non_field_errors.join(" "):String(v.non_field_errors);if(typeof v=="object"){const m=Object.entries(v).flatMap(([h,x])=>(Array.isArray(x)?x:[x]).map(k=>h==="non_field_errors"?String(k):`${h}: ${k}`));if(m.length>0)return m.join(" ")}return"Invalid username or password."},g=async y=>{var v;if(y.preventDefault(),!i){u(""),o(!0);try{const j=await d.login(e.trim(),t),m=(v=j==null?void 0:j.user)==null?void 0:v.role;if(m==="ADMIN"||m==="SUPER_ADMIN"){f("/admin",{replace:!0});return}f("/products",{replace:!0})}catch(j){console.error("Login failed:",j),u(p(j))}finally{o(!1)}}};return s.jsxs("div",{className:`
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
                `,children:[s.jsx(Oe,{className:`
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
                `,children:[s.jsx(Ra,{text:"Secure authentication"}),s.jsx(Ra,{text:"Inventory management"}),s.jsx(Ra,{text:"Fast pharmacy operations"})]})]}),s.jsx("p",{className:`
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
                  `,children:c}),s.jsxs("form",{onSubmit:g,className:"space-y-5",children:[s.jsxs("div",{children:[s.jsx("label",{htmlFor:"username",className:`
                      mb-2
                      block
                      text-sm
                      font-semibold
                      text-slate-700
                    `,children:"Username"}),s.jsxs("div",{className:"relative",children:[s.jsx(mn,{className:`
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
                      `,children:"Password"}),s.jsx(U,{to:"/forgot-password",className:`
                        text-xs
                        font-semibold
                        text-emerald-600
                        transition
                        hover:text-emerald-700
                      `,children:"Forgot password?"})]}),s.jsxs("div",{className:"relative",children:[s.jsx(zr,{className:`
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
                      `,children:l?s.jsx(Nl,{className:"h-5 w-5"}):s.jsx(bl,{className:"h-5 w-5"})})]})]}),s.jsx("div",{className:`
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
                        border-t-white`}),"Signing in..."]}):s.jsxs(s.Fragment,{children:["Sign In",s.jsx(he,{className:`
                        h-4
                        w-4
                        transition-transform
                        group-hover:translate-x-1
                      `})]})})]}),s.jsxs("div",{className:`
                mt-7
                text-center
                text-sm
                text-slate-500
              `,children:["Don't have an account?"," ",s.jsx(U,{to:"/register",className:`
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
              `,children:[s.jsx(Oe,{className:"h-4 w-4"}),"Secure login protected by JWT authentication"]})]})})]})})]})}function Ra({text:e}){return s.jsxs("div",{className:`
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
      `,children:"✓"}),s.jsx("span",{children:e})]})}function d1(){const[e,n]=N.useState(""),[t,r]=N.useState(""),[l,a]=N.useState(""),[i,o]=N.useState(!1),[c,u]=N.useState(!1),[f,d]=N.useState(""),p=sn(),g=hs(),y=async v=>{var j;v.preventDefault(),d(""),u(!0);try{await q.post("auth/users/",{username:e,email:t,password:l}),await g.login(e,l),p("/products",{replace:!0})}catch(m){console.error("Registration error:",m);const h=((j=m==null?void 0:m.response)==null?void 0:j.data)||(m==null?void 0:m.message)||"Something went wrong while creating your account.";if(typeof h=="object"){const x=Object.values(h).flat().map(String);d(x.length>0?x.join(" "):"Registration failed.")}else d(String(h))}finally{u(!1)}};return s.jsxs("div",{className:`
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
                  `,children:[s.jsx(Oe,{className:`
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
                  `,children:[s.jsx(Oa,{text:"Secure authentication"}),s.jsx(Oa,{text:"Inventory management"}),s.jsx(Oa,{text:"Fast pharmacy operations"})]})]})]}),s.jsx("p",{className:`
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
                    `,children:"Username"}),s.jsxs("div",{className:"relative",children:[s.jsx(mn,{className:`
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
                    `,children:"Email Address"}),s.jsxs("div",{className:"relative",children:[s.jsx(kl,{className:`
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
                    `,children:"Password"}),s.jsxs("div",{className:"relative",children:[s.jsx(zr,{className:`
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
                      `,children:i?s.jsx(Nl,{className:"h-5 w-5"}):s.jsx(bl,{className:"h-5 w-5"})})]}),s.jsx("p",{className:`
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
                        border-t-white`}),"Creating account..."]}):s.jsxs(s.Fragment,{children:["Create Account",s.jsx(he,{className:`
                        h-4
                        w-4
                        transition-transform
                        group-hover:translate-x-1
                      `})]})})]}),s.jsxs("div",{className:`
                mt-7
                text-center
                text-sm
                text-slate-500
              `,children:["Already have an account?"," ",s.jsx(U,{to:"/login",className:`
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
              `,children:[s.jsx(Oe,{className:"h-4 w-4"}),"Your account is protected with secure authentication"]})]})})]})})]})}function Oa({text:e}){return s.jsxs("div",{className:`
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
      `,children:"✓"}),e]})}function f1(){const[e,n]=N.useState(""),[t,r]=N.useState(!1),[l,a]=N.useState(!1),[i,o]=N.useState(""),c=f=>{var p;const d=(p=f==null?void 0:f.response)==null?void 0:p.data;if(!d)return(f==null?void 0:f.message)||"Unable to connect to the server.";if(d.detail)return String(d.detail);if(d.email)return Array.isArray(d.email)?d.email.join(" "):String(d.email);if(typeof d=="object"){const g=Object.values(d).flat().map(String);if(g.length)return g.join(" ")}return"Unable to process your request."},u=async f=>{if(f.preventDefault(),o(""),a(!1),!e.trim()){o("Please enter your email address.");return}r(!0);try{await q.post("auth/users/reset_password/",{email:e.trim()}),a(!0)}catch(d){console.error("Password reset request failed:",d),o(c(d))}finally{r(!1)}};return s.jsxs("div",{className:`\r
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
            `,children:s.jsx(Do,{className:`\r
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
            `,children:"Check your inbox and spam folder. The reset link may expire after a limited amount of time."}),s.jsxs(U,{to:"/login",className:`\r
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
              `,children:["Back to Sign In",s.jsx(he,{className:"h-4 w-4"})]})]}):s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"mb-8",children:[s.jsx("div",{className:`\r
                mb-4\r
                flex\r
                h-12\r
                w-12\r
                items-center\r
                justify-center\r
                rounded-2xl\r
                bg-emerald-50\r
                text-emerald-600\r
              `,children:s.jsx(kl,{className:"h-6 w-6"})}),s.jsx("p",{className:`\r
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
                  `,children:"Email Address"}),s.jsxs("div",{className:"relative",children:[s.jsx(kl,{className:`\r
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
                      border-t-white`}),"Sending reset link..."]}):s.jsxs(s.Fragment,{children:["Send Reset Link",s.jsx(he,{className:`\r
                      h-4\r
                      w-4\r
                      transition-transform\r
                      group-hover:translate-x-1\r
                    `})]})})]}),s.jsx("div",{className:`\r
              mt-7\r
              text-center\r
            `,children:s.jsxs(U,{to:"/login",className:`\r
                  inline-flex\r
                  items-center\r
                  gap-2\r
                  text-sm\r
                  font-semibold\r
                  text-slate-500\r
                  transition\r
                  hover:text-emerald-600\r
                `,children:[s.jsx(Zt,{className:"h-4 w-4"}),"Back to Sign In"]})})]}),s.jsxs("div",{className:`\r
          mt-8\r
          flex\r
          items-center\r
          justify-center\r
          gap-2\r
          text-center\r
          text-xs\r
          text-slate-400\r
        `,children:[s.jsx(Oe,{className:"h-4 w-4"}),"Secure password recovery"]})]})]})}function m1(){const{uid:e,token:n}=Mo();sn();const[t,r]=N.useState(""),[l,a]=N.useState(""),[i,o]=N.useState(!1),[c,u]=N.useState(!1),[f,d]=N.useState(!1),[p,g]=N.useState(!1),[y,v]=N.useState(""),j=h=>{var b;const x=(b=h==null?void 0:h.response)==null?void 0:b.data;if(!x)return(h==null?void 0:h.message)||"Unable to connect to the server.";if(x.detail)return String(x.detail);if(x.new_password)return Array.isArray(x.new_password)?x.new_password.join(" "):String(x.new_password);if(typeof x=="object"){const k=Object.values(x).flat().map(String);if(k.length)return k.join(" ")}return"Unable to reset your password."},m=async h=>{if(h.preventDefault(),v(""),!e||!n){v("Invalid or incomplete password reset link.");return}if(t.length<8){v("Password must contain at least 8 characters.");return}if(t!==l){v("Passwords do not match.");return}d(!0);try{await q.post("auth/users/reset_password_confirm/",{uid:e,token:n,new_password:t}),g(!0)}catch(x){console.error("Password reset failed:",x),v(j(x))}finally{d(!1)}};return s.jsxs("div",{className:`\r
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
            `,children:s.jsx(Do,{className:"h-8 w-8"})}),s.jsx("h2",{className:`\r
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
            `,children:"Your password has been changed successfully. You can now sign in with your new password."}),s.jsxs(U,{to:"/login",className:`\r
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
              `,children:["Continue to Sign In",s.jsx(he,{className:"h-4 w-4"})]})]}):s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"mb-8",children:[s.jsx("div",{className:`\r
                mb-4\r
                flex\r
                h-12\r
                w-12\r
                items-center\r
                justify-center\r
                rounded-2xl\r
                bg-emerald-50\r
                text-emerald-600\r
              `,children:s.jsx(zr,{className:"h-6 w-6"})}),s.jsx("p",{className:`\r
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
                  `,children:"New Password"}),s.jsxs("div",{className:"relative",children:[s.jsx(zr,{className:`\r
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
                    `,children:i?s.jsx(Nl,{className:"h-5 w-5"}):s.jsx(bl,{className:"h-5 w-5"})})]}),s.jsx("p",{className:`\r
                  mt-2\r
                  text-xs\r
                  text-slate-400\r
                `,children:"Use at least 8 characters."})]}),s.jsxs("div",{children:[s.jsx("label",{htmlFor:"confirmPassword",className:`\r
                    mb-2\r
                    block\r
                    text-sm\r
                    font-semibold\r
                    text-slate-700\r
                  `,children:"Confirm Password"}),s.jsxs("div",{className:"relative",children:[s.jsx(zr,{className:`\r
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
                    `,children:c?s.jsx(Nl,{className:"h-5 w-5"}):s.jsx(bl,{className:"h-5 w-5"})})]})]}),s.jsx("button",{type:"submit",disabled:f||!t||!l,className:`\r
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
                      border-t-white`}),"Resetting password..."]}):s.jsxs(s.Fragment,{children:["Reset Password",s.jsx(he,{className:`\r
                      h-4\r
                      w-4\r
                      transition-transform\r
                      group-hover:translate-x-1\r
                    `})]})})]}),s.jsx("div",{className:`\r
              mt-7\r
              text-center\r
            `,children:s.jsx(U,{to:"/login",className:`\r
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
        `,children:[s.jsx(Oe,{className:"h-4 w-4"}),"Secure password recovery"]})]})]})}function h1(){const[e,n]=N.useState(null),[t,r]=N.useState(null),[l,a]=N.useState(!0),i=async()=>{a(!0),r(null);try{const o=await s1();n(o.data)}catch(o){console.error(o),r(o)}finally{a(!1)}};return N.useEffect(()=>{i()},[]),s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`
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
              `,children:s.jsx(rg,{className:"h-6 w-6 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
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
              `,children:[s.jsx(er,{className:`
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
        `,children:[s.jsx(As,{to:"/admin/products",icon:s.jsx(We,{className:"h-5 w-5"}),title:"Manage Products",description:"Add, edit and manage medicines",iconClass:"bg-emerald-50 text-emerald-600"}),s.jsx(As,{to:"/admin/inventory",icon:s.jsx(Boxes,{className:"h-5 w-5"}),title:"Inventory",description:"Manage batches, stock and inventory",iconClass:"bg-blue-50 text-blue-600"}),s.jsx(As,{to:"/admin/products/low_stock",icon:s.jsx(fn,{className:"h-5 w-5"}),title:"Low Stock",description:"View products that need restocking",iconClass:"bg-amber-50 text-amber-600"}),s.jsx(As,{to:"/admin/products/expiring_soon",icon:s.jsx(dt,{className:"h-5 w-5"}),title:"Expiring Soon",description:"Check products nearing expiry",iconClass:"bg-red-50 text-red-600"})]}),t&&s.jsxs("div",{role:"alert",className:`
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
            `,children:[s.jsx(O0,{className:"h-5 w-5 text-emerald-600"}),s.jsx("h2",{className:`
                text-lg
                font-bold
                text-slate-900
              `,children:"Overview"})]}),s.jsxs("div",{className:`
              grid
              gap-5
              sm:grid-cols-2
              lg:grid-cols-3
            `,children:[s.jsx(wr,{title:"Total Products",value:e.products_count,icon:s.jsx(We,{className:"h-5 w-5"}),iconClass:"bg-emerald-50 text-emerald-600",description:"Products in inventory"}),s.jsx(wr,{title:"Total Orders",value:e.orders_count,icon:s.jsx(ft,{className:"h-5 w-5"}),iconClass:"bg-blue-50 text-blue-600",description:"Orders received"}),s.jsx(wr,{title:"Total Sales",value:`₹${e.total_sales}`,icon:s.jsx(ng,{className:"h-5 w-5"}),iconClass:"bg-violet-50 text-violet-600",description:"Total revenue",highlight:!0}),s.jsx(wr,{title:"Low Stock",value:e.low_stock_count,icon:s.jsx(fn,{className:"h-5 w-5"}),iconClass:"bg-amber-50 text-amber-600",description:"Products need attention",warning:e.low_stock_count>0}),s.jsx(wr,{title:"Expiring Soon",value:e.expiring_soon_count,icon:s.jsx(dt,{className:"h-5 w-5"}),iconClass:"bg-red-50 text-red-600",description:"Products nearing expiry",warning:e.expiring_soon_count>0}),s.jsxs("div",{className:`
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
                  `,children:s.jsx(_g,{className:"h-5 w-5"})}),s.jsx("span",{className:`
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
                    `,children:s.jsx(fn,{className:"h-5 w-5 text-amber-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:`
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
                    `,children:"Low stock products"})]}),s.jsxs(U,{to:"/admin/products/low_stock",className:`
                      inline-flex
                      items-center
                      gap-1
                      text-xs
                      font-semibold
                      text-amber-700
                      hover:text-amber-800
                    `,children:["View",s.jsx(he,{className:"h-3.5 w-3.5"})]})]})]}),s.jsxs("div",{className:`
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
                  `,children:s.jsx(dt,{className:"h-5 w-5 text-red-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:`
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
                    `,children:"Products expiring soon"})]}),s.jsxs(U,{to:"/admin/products/expiring_soon",className:`
                      inline-flex
                      items-center
                      gap-1
                      text-xs
                      font-semibold
                      text-red-700
                      hover:text-red-800
                    `,children:["View",s.jsx(he,{className:"h-3.5 w-3.5"})]})]})]})]})]})]})]})}function wr({title:e,value:n,icon:t,iconClass:r,description:l,highlight:a=!1,warning:i=!1}){return s.jsxs("div",{className:`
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
        `,children:l})]})]})}function As({to:e,icon:n,title:t,description:r,iconClass:l}){return s.jsxs(U,{to:e,className:`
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
        `,children:r})]}),s.jsx(he,{className:`
        h-4
        w-4
        shrink-0
        text-slate-300
        transition
        group-hover:translate-x-1
        group-hover:text-emerald-600
      `})]})}function p1(){const[e,n]=N.useState([]),[t,r]=N.useState(!0),[l,a]=N.useState(""),i=sn();async function o(){var g;r(!0);try{const y=await $m();n(Array.isArray(y.data)?y.data:((g=y.data)==null?void 0:g.results)||[])}catch(y){console.error(y)}finally{r(!1)}}N.useEffect(()=>{o()},[]);const c=async g=>{if(confirm("Delete this product?"))try{await Yv(g),o()}catch(y){console.error(y),alert("Delete failed")}},u=N.useMemo(()=>{const g=l.toLowerCase().trim();return g?e.filter(y=>{var v;return(v=y.name)==null?void 0:v.toLowerCase().includes(g)}):e},[e,l]),f=e.length,d=e.filter(g=>Number(g.stock)<=10).length,p=e.filter(g=>Number(g.stock)<=0).length;return s.jsx("div",{className:"min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8",children:s.jsxs("div",{className:"max-w-7xl mx-auto",children:[s.jsxs("div",{className:"flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between mb-8",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center gap-2 text-sm text-slate-500 mb-2",children:[s.jsx(U,{to:"/admin",className:"hover:text-slate-900 transition",children:"Admin"}),s.jsx("span",{children:"/"}),s.jsx("span",{className:"text-slate-700",children:"Products"})]}),s.jsx("h1",{className:"text-2xl sm:text-3xl font-bold text-slate-900",children:"Products"}),s.jsx("p",{className:"mt-1 text-sm text-slate-500",children:"Manage your medical store inventory and product details."})]}),s.jsxs(U,{to:"/admin/products/create",className:`
              inline-flex items-center justify-center gap-2
              rounded-xl bg-slate-900
              px-5 py-3
              text-sm font-semibold text-white
              shadow-sm
              hover:bg-slate-800
              transition
            `,children:[s.jsx("span",{className:"text-lg leading-none",children:"+"}),"Add Product"]})]}),s.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6",children:[s.jsx("div",{className:"bg-white border border-slate-200 rounded-2xl p-5 shadow-sm",children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("p",{className:"text-sm text-slate-500",children:"Total Products"}),s.jsx("p",{className:"text-2xl font-bold text-slate-900 mt-1",children:f})]}),s.jsx("div",{className:"w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600",children:s.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"})})})]})}),s.jsx("div",{className:"bg-white border border-slate-200 rounded-2xl p-5 shadow-sm",children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("p",{className:"text-sm text-slate-500",children:"Low Stock"}),s.jsx("p",{className:"text-2xl font-bold text-amber-600 mt-1",children:d})]}),s.jsx(U,{to:"/admin/products/low_stock",className:"w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 hover:bg-amber-100 transition",children:s.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M12 9v4m0 4h.01M10.29 3.86l-7.36 12.75A2 2 0 004.66 20h14.68a2 2 0 001.73-3.39L13.71 3.86a2 2 0 00-3.42 0z"})})})]})}),s.jsx("div",{className:"bg-white border border-slate-200 rounded-2xl p-5 shadow-sm",children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("p",{className:"text-sm text-slate-500",children:"Out of Stock"}),s.jsx("p",{className:"text-2xl font-bold text-red-600 mt-1",children:p})]}),s.jsx("div",{className:"w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-red-600",children:s.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M6 18L18 6M6 6l12 12"})})})]})})]}),s.jsxs("div",{className:"bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden",children:[s.jsx("div",{className:"p-4 sm:p-5 border-b border-slate-200",children:s.jsxs("div",{className:"flex flex-col md:flex-row gap-3 md:items-center md:justify-between",children:[s.jsxs("div",{className:"relative w-full md:max-w-md",children:[s.jsx("svg",{className:"absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"})}),s.jsx("input",{type:"text",value:l,onChange:g=>a(g.target.value),placeholder:"Search products...",className:`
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
                  `})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(U,{to:"/admin/products/low_stock",className:`
                    rounded-lg
                    border border-amber-200
                    bg-amber-50
                    px-3 py-2
                    text-xs font-medium
                    text-amber-700
                    hover:bg-amber-100
                    transition
                  `,children:"Low Stock"}),s.jsx(U,{to:"/admin/products/expiring_soon",className:`
                    rounded-lg
                    border border-red-200
                    bg-red-50
                    px-3 py-2
                    text-xs font-medium
                    text-red-700
                    hover:bg-red-100
                    transition
                  `,children:"Expiring Soon"})]})]})}),t?s.jsxs("div",{className:"p-12 flex flex-col items-center justify-center",children:[s.jsx("div",{className:"w-8 h-8 border-2 border-slate-200 border-t-slate-800 rounded-full animate-spin"}),s.jsx("p",{className:"mt-4 text-sm text-slate-500",children:"Loading products..."})]}):u.length===0?s.jsxs("div",{className:"p-12 text-center",children:[s.jsx("div",{className:"mx-auto w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400",children:s.jsx("svg",{className:"w-7 h-7",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",d:"M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"})})}),s.jsx("h3",{className:"mt-4 text-base font-semibold text-slate-900",children:"No products found"}),s.jsx("p",{className:"mt-1 text-sm text-slate-500",children:l?"Try a different search term.":"Start adding products to your inventory."}),!l&&s.jsx(U,{to:"/admin/products/create",className:"inline-flex mt-5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition",children:"Add your first product"})]}):s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"hidden md:block overflow-x-auto",children:s.jsxs("table",{className:"w-full",children:[s.jsx("thead",{children:s.jsxs("tr",{className:"bg-slate-50 border-b border-slate-200",children:[s.jsx("th",{className:"text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Product"}),s.jsx("th",{className:"text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Price"}),s.jsx("th",{className:"text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Stock"}),s.jsx("th",{className:"text-right px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Actions"})]})}),s.jsx("tbody",{className:"divide-y divide-slate-100",children:u.map(g=>{var j,m;const y=Number(g.stock||0),v=y<=0?"out":y<=10?"low":"good";return s.jsxs("tr",{className:"hover:bg-slate-50/70 transition",children:[s.jsx("td",{className:"px-5 py-4",children:s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("div",{className:"w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-semibold",children:((m=(j=g.name)==null?void 0:j.charAt(0))==null?void 0:m.toUpperCase())||"P"}),s.jsxs("div",{children:[s.jsx("p",{className:"font-semibold text-sm text-slate-900",children:g.name}),s.jsxs("p",{className:"text-xs text-slate-400 mt-0.5",children:["Product #",g.id]})]})]})}),s.jsx("td",{className:"px-5 py-4",children:s.jsxs("span",{className:"text-sm font-semibold text-slate-900",children:["₹",Number(g.price||0).toFixed(2)]})}),s.jsxs("td",{className:"px-5 py-4",children:[v==="out"&&s.jsx("span",{className:"inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700",children:"Out of stock"}),v==="low"&&s.jsxs("span",{className:"inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700",children:[y," units · Low"]}),v==="good"&&s.jsxs("span",{className:"inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700",children:[y," units"]})]}),s.jsx("td",{className:"px-5 py-4",children:s.jsxs("div",{className:"flex justify-end items-center gap-2",children:[s.jsx("button",{onClick:()=>i(`/admin/products/${g.id}/edit`),className:`
                                  rounded-lg
                                  border border-slate-200
                                  px-3 py-1.5
                                  text-xs font-medium
                                  text-slate-700
                                  hover:bg-slate-100
                                  transition
                                `,children:"Edit"}),s.jsx("button",{onClick:()=>c(g.id),className:`
                                  rounded-lg
                                  border border-red-100
                                  bg-red-50
                                  px-3 py-1.5
                                  text-xs font-medium
                                  text-red-600
                                  hover:bg-red-100
                                  transition
                                `,children:"Delete"})]})})]},g.id)})})]})}),s.jsx("div",{className:"md:hidden divide-y divide-slate-100",children:u.map(g=>{var v,j;const y=Number(g.stock||0);return s.jsxs("div",{className:"p-4",children:[s.jsxs("div",{className:"flex items-start justify-between gap-3",children:[s.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[s.jsx("div",{className:"w-10 h-10 shrink-0 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-semibold",children:((j=(v=g.name)==null?void 0:v.charAt(0))==null?void 0:j.toUpperCase())||"P"}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("p",{className:"font-semibold text-sm text-slate-900 truncate",children:g.name}),s.jsxs("p",{className:"text-xs text-slate-400 mt-0.5",children:["Product #",g.id]})]})]}),s.jsxs("p",{className:"text-sm font-semibold text-slate-900 whitespace-nowrap",children:["₹",Number(g.price||0).toFixed(2)]})]}),s.jsxs("div",{className:"mt-4 flex items-center justify-between",children:[s.jsx("div",{children:y<=0?s.jsx("span",{className:"inline-flex rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700",children:"Out of stock"}):y<=10?s.jsxs("span",{className:"inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700",children:[y," units · Low"]}):s.jsxs("span",{className:"inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700",children:[y," units"]})}),s.jsxs("div",{className:"flex gap-2",children:[s.jsx("button",{onClick:()=>i(`/admin/products/${g.id}/edit`),className:"rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700",children:"Edit"}),s.jsx("button",{onClick:()=>c(g.id),className:"rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600",children:"Delete"})]})]})]},g.id)})}),s.jsx("div",{className:"border-t border-slate-200 px-5 py-3 bg-slate-50",children:s.jsxs("p",{className:"text-xs text-slate-500",children:["Showing"," ",s.jsx("span",{className:"font-semibold text-slate-700",children:u.length})," ","of"," ",s.jsx("span",{className:"font-semibold text-slate-700",children:e.length})," ","products"]})})]})]})]})})}function Fu(){const{id:e}=Mo(),n=!!e,[t,r]=N.useState({name:"",category:"human",brand:"",description:"",price:0,stock:0,expiry_date:"",batch_number:"",image:"",requires_prescription:!1}),[l,a]=N.useState(!1),i=sn();N.useEffect(()=>{let c=!0;return n&&(async()=>{try{const u=await Bm(e);c&&r({...u.data,category:u.data.category||"human",brand:u.data.brand||"",description:u.data.description||"",expiry_date:u.data.expiry_date||"",batch_number:u.data.batch_number||"",image:u.data.image||"",requires_prescription:!!u.data.requires_prescription})}catch(u){console.error(u)}})(),()=>c=!1},[e,n]);const o=async c=>{c.preventDefault(),a(!0);try{n?await Jv(e,t):await Xv(t),i("/admin/products")}catch(u){console.error(u),alert("Save failed")}finally{a(!1)}};return s.jsxs("div",{className:"max-w-2xl mx-auto bg-white p-6 rounded shadow",children:[s.jsxs("h2",{className:"text-xl font-semibold mb-4",children:[n?"Edit":"Create"," Product"]}),s.jsxs("form",{onSubmit:o,className:"space-y-3",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Name"}),s.jsx("input",{required:!0,value:t.name,onChange:c=>r({...t,name:c.target.value}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Description"}),s.jsx("textarea",{value:t.description,onChange:c=>r({...t,description:c.target.value}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Category"}),s.jsxs("select",{value:t.category,onChange:c=>r({...t,category:c.target.value}),className:"w-full p-2 border rounded",children:[s.jsx("option",{value:"human",children:"Human"}),s.jsx("option",{value:"veterinary",children:"Veterinary"}),s.jsx("option",{value:"otc",children:"OTC"})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Brand"}),s.jsx("input",{value:t.brand,onChange:c=>r({...t,brand:c.target.value}),className:"w-full p-2 border rounded"})]})]}),s.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Price"}),s.jsx("input",{type:"number",value:t.price,onChange:c=>r({...t,price:Number(c.target.value)}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Stock"}),s.jsx("input",{type:"number",value:t.stock,onChange:c=>r({...t,stock:Number(c.target.value)}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Requires Rx"}),s.jsxs("select",{value:String(t.requires_prescription),onChange:c=>r({...t,requires_prescription:c.target.value==="true"}),className:"w-full p-2 border rounded",children:[s.jsx("option",{value:"false",children:"No"}),s.jsx("option",{value:"true",children:"Yes"})]})]})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Expiry Date"}),s.jsx("input",{type:"date",value:t.expiry_date,onChange:c=>r({...t,expiry_date:c.target.value}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Batch Number"}),s.jsx("input",{value:t.batch_number,onChange:c=>r({...t,batch_number:c.target.value}),className:"w-full p-2 border rounded"})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Image URL"}),s.jsx("input",{type:"url",value:t.image,onChange:c=>r({...t,image:c.target.value}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("button",{className:"bg-blue-600 text-white px-4 py-2 rounded",disabled:l,children:l?"Saving...":"Save"}),s.jsx("button",{type:"button",className:"text-gray-600",onClick:()=>i(-1),children:"Cancel"})]})]})]})}function x1(){const[e,n]=N.useState([]),[t,r]=N.useState(!0),[l,a]=N.useState(""),[i,o]=N.useState(""),c=async()=>{r(!0),a("");try{const p=await Zv({threshold:10});n(p.data)}catch(p){console.error(p),a("Failed to load low-stock products.")}finally{r(!1)}};N.useEffect(()=>{c()},[]);const u=e.filter(p=>{var g;return(g=p.name)==null?void 0:g.toLowerCase().includes(i.toLowerCase())}),f=p=>p<=0?{label:"Out of Stock",className:"bg-red-100 text-red-700"}:p<=5?{label:"Critical",className:"bg-red-100 text-red-700"}:{label:"Low Stock",className:"bg-amber-100 text-amber-700"},d=p=>`https://ganga-medicals.onrender.com/admin/products/${p}/change/`;return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`\r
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
            `,children:[s.jsx(Zt,{className:"h-4 w-4"}),"Back to Dashboard"]}),s.jsxs("div",{className:`\r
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
              `,children:s.jsx(fn,{className:"h-6 w-6 text-amber-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
              `,children:[s.jsx(er,{className:`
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
            `,children:[s.jsx(fn,{className:"h-5 w-5"}),s.jsx("p",{className:"text-sm font-medium",children:l})]}),s.jsx("button",{type:"button",onClick:c,className:`\r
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
        `,children:[s.jsx(La,{icon:s.jsx(We,{className:"h-5 w-5"}),iconClass:"bg-slate-100 text-slate-600",title:"Low Stock Products",value:e.length,description:"Below 10 units"}),s.jsx(La,{icon:s.jsx(fn,{className:"h-5 w-5"}),iconClass:"bg-red-50 text-red-600",title:"Critical Stock",value:e.filter(p=>Number(p.stock)<=5).length,description:"5 units or less"}),s.jsx(La,{icon:s.jsx(Pi,{className:"h-5 w-5"}),iconClass:"bg-orange-50 text-orange-600",title:"Out of Stock",value:e.filter(p=>Number(p.stock)<=0).length,description:"Requires immediate action"})]}),s.jsxs("section",{className:`\r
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
            `,children:[s.jsx(Kn,{className:`\r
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
              `,children:s.jsx(We,{className:"h-7 w-7 text-emerald-600"})}),s.jsx("h3",{className:`\r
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
              `,children:[s.jsx(Kn,{className:`\r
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
                  `,children:u.map(p=>{const g=Number(p.stock),y=f(g);return s.jsxs("tr",{className:`\r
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
                              `,children:s.jsx(We,{className:"h-5 w-5 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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

                                ${g<=5?"text-red-600":"text-amber-600"}
                              `,children:g}),s.jsx("span",{className:`\r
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
                              `,children:["Manage Product",s.jsx(he,{className:"h-3.5 w-3.5"})]})})]},p.id)})})]})}),!t&&u.length>0&&s.jsx("div",{className:`\r
                divide-y\r
                divide-slate-100\r
                md:hidden\r
              `,children:u.map(p=>{const g=Number(p.stock),y=f(g);return s.jsxs("div",{className:"p-5",children:[s.jsxs("div",{className:`\r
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
                          `,children:s.jsx(We,{className:"h-5 w-5 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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

                              ${g<=5?"text-red-600":"text-amber-600"}
                            `,children:[g,s.jsx("span",{className:`\r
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
                            `,children:["Manage",s.jsx(he,{className:"h-3.5 w-3.5"})]})]})})]},p.id)})})]}),s.jsxs("div",{className:`\r
          mt-6\r
          flex\r
          items-center\r
          justify-between\r
          gap-4\r
        `,children:[s.jsx("p",{className:`\r
            text-xs\r
            text-slate-400\r
          `,children:"Low stock threshold: 10 units"}),s.jsxs("a",{href:"http://127.0.0.1:8000/admin/products/",target:"_blank",rel:"noopener noreferrer",className:`\r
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
            `,children:["Manage All Products",s.jsx(he,{className:"h-4 w-4"})]})]})]})]})}function La({icon:e,iconClass:n,title:t,value:r,description:l}){return s.jsxs("div",{className:`\r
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
      `,children:l})]})}function g1(){const[e,n]=N.useState([]),[t,r]=N.useState(!0),[l,a]=N.useState(""),[i,o]=N.useState(""),c=async()=>{r(!0),a("");try{const g=await e1({days:30});n(g.data)}catch(g){console.error(g),a("Failed to load expiring products.")}finally{r(!1)}};N.useEffect(()=>{c()},[]);const u=e.filter(g=>{var y;return(y=g.name)==null?void 0:y.toLowerCase().includes(i.toLowerCase())}),f=g=>{if(!g)return null;const y=new Date,v=new Date(g);y.setHours(0,0,0,0),v.setHours(0,0,0,0);const j=v.getTime()-y.getTime();return Math.ceil(j/(1e3*60*60*24))},d=g=>g?new Date(g).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):"N/A",p=g=>g===null?{label:"Unknown",className:"bg-slate-100 text-slate-600"}:g<0?{label:"Expired",className:"bg-red-100 text-red-700"}:g<=7?{label:"Critical",className:"bg-red-100 text-red-700"}:g<=15?{label:"Urgent",className:"bg-orange-100 text-orange-700"}:{label:"Expiring Soon",className:"bg-amber-100 text-amber-700"};return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`\r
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
        `,children:[s.jsxs(U,{to:"/admin",className:`\r
              mb-4\r
              inline-flex\r
              items-center\r
              gap-2\r
              text-sm\r
              font-medium\r
              text-slate-500\r
              transition\r
              hover:text-emerald-600\r
            `,children:[s.jsx(Zt,{className:"h-4 w-4"}),"Back to Dashboard"]}),s.jsxs("div",{className:`\r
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
              `,children:s.jsx(dt,{className:"h-6 w-6 text-red-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
              `,children:[s.jsx(er,{className:`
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
          `,children:[s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx(fn,{className:"h-5 w-5"}),s.jsx("p",{className:"text-sm font-medium",children:l})]}),s.jsx("button",{onClick:c,className:`\r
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
        `,children:[s.jsx(Ta,{icon:s.jsx(We,{className:"h-5 w-5"}),iconClass:"bg-slate-100 text-slate-600",title:"Expiring Products",value:e.length,description:"Within 30 days"}),s.jsx(Ta,{icon:s.jsx(fn,{className:"h-5 w-5"}),iconClass:"bg-red-50 text-red-600",title:"Critical",value:e.filter(g=>f(g.expiry_date)<=7).length,description:"7 days or less"}),s.jsx(Ta,{icon:s.jsx(K0,{className:"h-5 w-5"}),iconClass:"bg-amber-50 text-amber-600",title:"Upcoming",value:e.filter(g=>{const y=f(g.expiry_date);return y>7&&y<=30}).length,description:"8–30 days remaining"})]}),s.jsxs("section",{className:`\r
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
            `,children:[s.jsx(Kn,{className:`\r
                  absolute\r
                  left-3\r
                  top-1/2\r
                  h-4\r
                  w-4\r
                  -translate-y-1/2\r
                  text-slate-400\r
                `}),s.jsx("input",{type:"search",value:i,onChange:g=>o(g.target.value),placeholder:"Search products...",className:`\r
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
            `,children:[1,2,3,4].map(g=>s.jsx("div",{className:`\r
                    h-16\r
                    animate-pulse\r
                    rounded-xl\r
                    bg-slate-100\r
                  `},g))}),!t&&e.length===0&&s.jsxs("div",{className:`\r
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
              `,children:s.jsx(dt,{className:"h-7 w-7 text-emerald-600"})}),s.jsx("h3",{className:`\r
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
              `,children:[s.jsx(Kn,{className:`\r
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
                  `,children:u.map(g=>{const y=f(g.expiry_date),v=p(y);return s.jsxs("tr",{className:`\r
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
                              `,children:s.jsx(We,{className:"h-5 w-5 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
                                  text-sm\r
                                  font-semibold\r
                                  text-slate-900\r
                                `,children:g.name}),g.brand&&s.jsx("p",{className:`\r
                                    mt-0.5\r
                                    text-xs\r
                                    text-slate-500\r
                                  `,children:g.brand})]})]})}),s.jsx("td",{className:"px-6 py-4",children:s.jsxs("div",{className:`\r
                              flex\r
                              items-center\r
                              gap-2\r
                              text-sm\r
                              font-medium\r
                              text-slate-700\r
                            `,children:[s.jsx(dt,{className:"h-4 w-4 text-slate-400"}),d(g.expiry_date)]})}),s.jsx("td",{className:"px-6 py-4",children:s.jsx("span",{className:`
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
                            `,children:v.label})})]},g.id)})})]})}),!t&&u.length>0&&s.jsx("div",{className:`\r
                divide-y\r
                divide-slate-100\r
                md:hidden\r
              `,children:u.map(g=>{const y=f(g.expiry_date),v=p(y);return s.jsxs("div",{className:"p-5",children:[s.jsxs("div",{className:`\r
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
                          `,children:s.jsx(We,{className:"h-5 w-5 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
                              text-sm\r
                              font-semibold\r
                              text-slate-900\r
                            `,children:g.name}),g.brand&&s.jsx("p",{className:`\r
                                mt-1\r
                                text-xs\r
                                text-slate-500\r
                              `,children:g.brand})]})]}),s.jsx("span",{className:`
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
                          `,children:d(g.expiry_date)})]}),s.jsxs("div",{className:`\r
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
                          `,children:y<0?`${Math.abs(y)} days ago`:y===0?"Today":`${y} days`})]})]})]},g.id)})})]}),s.jsx("div",{className:`\r
          mt-6\r
          flex\r
          justify-end\r
        `,children:s.jsxs(U,{to:"/admin/products",className:`\r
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
            `,children:["Manage Products",s.jsx(he,{className:"h-4 w-4"})]})})]})]})}function Ta({icon:e,iconClass:n,title:t,value:r,description:l}){return s.jsxs("div",{className:`\r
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
      `,children:l})]})}function On({children:e,adminOnly:n=!1}){const{isAdmin:t,isAuthenticated:r,loading:l}=hs();return l?s.jsx("div",{className:"p-6 text-gray-600",children:"Loading..."}):r?n&&!t?s.jsx(Dr,{to:"/",replace:!0}):e:s.jsx(Dr,{to:"/login",replace:!0})}function y1(){var p,g;const{isAuthenticated:e,isAdmin:n,user:t,logout:r}=hs(),[l,a]=N.useState(!1),[i,o]=N.useState(!1),c=ir(),u=y=>c.pathname===y,f=((g=(p=t==null?void 0:t.username)==null?void 0:p.charAt(0))==null?void 0:g.toUpperCase())||"U",d=()=>{a(!1)};return s.jsx("header",{className:`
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
        `,children:[s.jsxs(U,{to:"/",onClick:d,className:"flex items-center gap-3",children:[s.jsx("div",{className:`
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
          `,children:[s.jsx(jr,{to:"/",icon:s.jsx(pu,{className:"h-4 w-4"}),active:u("/"),children:"Home"}),s.jsx(jr,{to:"/products",icon:s.jsx(We,{className:"h-4 w-4"}),active:u("/products"),children:"Products"}),s.jsx(jr,{to:"/cart",icon:s.jsx(Qs,{className:"h-4 w-4"}),active:u("/cart"),children:"Cart"}),e&&s.jsx(jr,{to:"/profile",icon:s.jsx(mn,{className:"h-4 w-4"}),active:u("/profile"),children:"Profile"}),n&&s.jsx(jr,{to:"/admin",icon:s.jsx(Oe,{className:"h-4 w-4"}),active:u("/admin"),children:"Admin"})]}),s.jsxs("div",{className:`
            flex
            items-center
            gap-2
          `,children:[s.jsx(U,{to:"/cart",className:`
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
              `,"aria-label":"Shopping cart",children:s.jsx(Qs,{className:"h-5 w-5"})}),e?s.jsxs("div",{className:"relative",children:[s.jsxs("button",{type:"button",onClick:()=>o(!i),className:`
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
                      `,children:t.role})]}),s.jsx(H0,{className:`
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
                            `,children:(t==null?void 0:t.email)||""})]})]})}),s.jsxs("div",{className:"p-2",children:[s.jsx(Iu,{to:"/profile",icon:s.jsx(mn,{className:"h-4 w-4"}),onClick:()=>o(!1),children:"My Profile"}),n&&s.jsx(Iu,{to:"/admin",icon:s.jsx(Oe,{className:"h-4 w-4"}),onClick:()=>o(!1),children:"Admin Dashboard"})]}),s.jsx("div",{className:`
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
                          `,children:[s.jsx(xu,{className:"h-4 w-4"}),"Logout"]})})]})]})]}):s.jsxs("div",{className:`
                hidden
                items-center
                gap-2
                sm:flex
              `,children:[s.jsx(U,{to:"/login",className:`
                    rounded-xl
                    px-4
                    py-2.5
                    text-sm
                    font-semibold
                    text-slate-600
                    transition
                    hover:bg-slate-100
                    hover:text-slate-900
                  `,children:"Login"}),s.jsx(U,{to:"/register",className:`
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
              `,"aria-label":l?"Close navigation":"Open navigation",children:l?s.jsx(Tg,{className:"h-5 w-5"}):s.jsx(cg,{className:"h-5 w-5"})})]})]}),l&&s.jsxs("div",{className:`
            border-t
            border-slate-100
            py-3
            md:hidden
          `,children:[s.jsxs("div",{className:"space-y-1",children:[s.jsx(Nr,{to:"/",icon:s.jsx(pu,{className:"h-5 w-5"}),active:u("/"),onClick:d,children:"Home"}),s.jsx(Nr,{to:"/products",icon:s.jsx(We,{className:"h-5 w-5"}),active:u("/products"),onClick:d,children:"Products"}),s.jsx(Nr,{to:"/cart",icon:s.jsx(Qs,{className:"h-5 w-5"}),active:u("/cart"),onClick:d,children:"Cart"}),e&&s.jsx(Nr,{to:"/profile",icon:s.jsx(mn,{className:"h-5 w-5"}),active:u("/profile"),onClick:d,children:"Profile"}),n&&s.jsx(Nr,{to:"/admin",icon:s.jsx(Oe,{className:"h-5 w-5"}),active:u("/admin"),onClick:d,children:"Admin Dashboard"})]}),e?s.jsxs("button",{type:"button",onClick:()=>{d(),r()},className:`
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
                `,children:[s.jsx(xu,{className:"h-5 w-5"}),"Logout"]}):s.jsxs("div",{className:`
                mt-3
                grid
                grid-cols-2
                gap-2
                border-t
                border-slate-100
                pt-3
              `,children:[s.jsx(U,{to:"/login",onClick:d,className:`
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
                  `,children:"Login"}),s.jsx(U,{to:"/register",onClick:d,className:`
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
                  `,children:"Register"})]})]})]})})}function jr({to:e,icon:n,active:t,children:r}){return s.jsxs(U,{to:e,className:`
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
      `,children:[n,r]})}function Nr({to:e,icon:n,active:t,onClick:r,children:l}){return s.jsxs(U,{to:e,onClick:r,className:`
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
      `,children:[n,l]})}function Iu({to:e,icon:n,onClick:t,children:r}){return s.jsxs(U,{to:e,onClick:t,className:`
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
      `,children:[n,r]})}function v1(){return s.jsx("div",{className:`
      flex
      h-full
      w-full
      items-center
      justify-center
      bg-gradient-to-br
      from-emerald-50
      to-slate-100
      text-emerald-300
    `,children:s.jsx(We,{className:"h-12 w-12",strokeWidth:1.5})})}function w1({product:e}){const n=e.image||e.image_url||null,t=Number(e.stock||0),r=t<=0,l=t>0&&t<=5;return s.jsxs(U,{to:`/products/${e.id}`,className:`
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
            `}):s.jsx(v1,{}),s.jsx("div",{className:`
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
            `,children:[s.jsx(Oe,{className:"h-3 w-3"}),"Prescription"]})})]}),s.jsxs("div",{className:"p-4 sm:p-5",children:[e.brand&&s.jsx("p",{className:`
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
          `,children:s.jsx(M0,{className:"h-4 w-4"})})]}),e.description?s.jsx("p",{className:`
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
        `,children:[s.jsx(Qs,{className:`
            h-4
            w-4
          `}),"View Product"]})]})]})}function j1(){const[e,n]=N.useState([]),[t,r]=N.useState(!0),[l,a]=N.useState(""),[i,o]=N.useState("any");async function c(d){var p;r(!0);try{const g=await $m(d);n(Array.isArray(g.data)?g.data:((p=g.data)==null?void 0:p.results)||[])}catch(g){console.error(g)}finally{r(!1)}}N.useEffect(()=>{c()},[]);const u=d=>{d==null||d.preventDefault();const p={};l&&(p.search=l),i==="true"&&(p.requires_prescription=!0),i==="false"&&(p.requires_prescription=!1),c(p)},f=()=>{a(""),o("any"),c()};return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`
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
              `,children:[s.jsx(xg,{className:"h-4 w-4"}),"Ganga Medicals"]}),s.jsx("h1",{className:`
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
            `,children:s.jsx(kg,{className:"h-4 w-4"})}),s.jsxs("div",{children:[s.jsx("h2",{className:`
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
            `,children:[s.jsxs("div",{className:"relative",children:[s.jsx(Kn,{className:`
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
                `,children:[s.jsx(Kn,{className:"h-4 w-4"}),"Search"]}),s.jsx("button",{type:"button",onClick:f,disabled:t,"aria-label":"Clear filters",title:"Clear filters",className:`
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
                `,children:s.jsx(er,{className:"h-4 w-4"})})]})]})]}),t?s.jsx("div",{className:`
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
            `,children:s.jsx(Kn,{className:"h-7 w-7"})}),s.jsx("h3",{className:`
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
              `,children:[s.jsx(er,{className:"h-4 w-4"}),"Clear Filters"]})]}):s.jsx("div",{className:`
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
                `,children:s.jsx(w1,{product:d})},d.id))})]})]})}const Vm=N.createContext();function N1({children:e}){const[n,t]=N.useState([]);function r(c,u=1){t(f=>f.find(p=>p.product.id===c.id)?f.map(p=>p.product.id===c.id?{...p,qty:p.qty+u}:p):[...f,{product:c,qty:u}])}function l(c,u){t(f=>f.map(d=>d.product.id===c?{...d,qty:u}:d).filter(d=>d.qty>0))}function a(c){t(u=>u.filter(f=>f.product.id!==c))}function i(){t([])}const o=n.reduce((c,u)=>c+u.product.price*u.qty,0);return s.jsx(Vm.Provider,{value:{items:n,addToCart:r,updateQty:l,removeItem:a,clearCart:i,total:o},children:e})}function Wo(){return N.useContext(Vm)}function b1(){const{id:e}=Mo(),[n,t]=N.useState(null),[r,l]=N.useState(!0),[a,i]=N.useState(1),{addToCart:o}=Wo(),c=sn();if(N.useEffect(()=>{let d=!0;async function p(){try{const g=await Bm(e);d&&t(g.data)}catch(g){console.error(g)}finally{d&&l(!1)}}return p(),()=>{d=!1}},[e]),r)return s.jsx("div",{children:"Loading..."});if(!n)return s.jsx("div",{children:"Product not found"});n.image||n.image_url;const u=Number(n.stock)<=0,f=()=>{const d=Math.max(1,Number(a)||1);o(n,d),c("/cart")};return s.jsx("div",{className:"max-w-3xl mx-auto bg-white p-6 rounded shadow",children:s.jsxs("div",{className:"flex gap-6",children:[s.jsx("div",{className:"w-48 h-48 bg-gray-100 flex items-center justify-center overflow-hidden rounded",children:n.image?s.jsx("img",{src:n.image,alt:n.name,className:"w-full h-full object-cover"}):s.jsx("span",{className:"text-gray-400"})}),s.jsxs("div",{className:"flex-1",children:[s.jsx("h1",{className:"text-2xl font-semibold",children:n.name}),s.jsx("p",{className:"text-gray-600 my-2",children:n.description}),s.jsxs("div",{className:"text-green-600 text-xl font-bold",children:["Rs. ",n.price]}),s.jsxs("div",{className:"mt-2 text-sm text-gray-500",children:["Stock: ",n.stock]}),n.requires_prescription?s.jsx("div",{className:"mt-1 text-sm text-orange-600",children:"Prescription required"}):null,s.jsxs("div",{className:"mt-4 flex items-center gap-2",children:[s.jsx("input",{type:"number",min:"1",max:Math.max(1,Number(n.stock)||1),value:a,onChange:d=>i(d.target.value),className:"w-24 p-2 border rounded",disabled:u}),s.jsx("button",{onClick:f,disabled:u,className:"bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400",children:u?"Out of stock":"Add to cart"})]})]})]})})}function k1(){var l,a,i,o,c;const{user:e}=hs();if(!e)return s.jsx("div",{className:"min-h-screen bg-slate-50 flex items-center justify-center px-4",children:s.jsxs("div",{className:`\r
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
          `,children:s.jsx(mn,{className:"h-7 w-7 text-slate-400"})}),s.jsx("h2",{className:`\r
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
                  `,children:s.jsx(z0,{className:"h-3.5 w-3.5 text-white"})})]}),s.jsxs("div",{children:[s.jsx("h2",{className:`\r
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
                    `,children:[s.jsx(Oe,{className:"h-3.5 w-3.5"}),r]})})]})]})})})}),s.jsxs("div",{className:`\r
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
                `,children:s.jsx(mn,{className:"h-5 w-5 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:`\r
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
                  `,children:s.jsx(mn,{className:"h-4 w-4 text-slate-500"})}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("p",{className:`\r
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
                  `,children:s.jsx(kl,{className:"h-4 w-4 text-slate-500"})}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("p",{className:`\r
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
                  `,children:s.jsx(Oe,{className:"h-4 w-4 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
                  `,children:s.jsx($0,{className:"h-4 w-4 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
              `,children:s.jsx(Ri,{className:"h-5 w-5 text-emerald-600"})}),s.jsx("h3",{className:`\r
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
              `,children:"Retail | Human & Veterinary Medicines"})]})]})]})]})]})}function S1(){const{items:e,updateQty:n,removeItem:t,total:r}=Wo(),l=sn(),a=o=>{n(o.product.id,o.qty+1)},i=o=>{o.qty<=1||n(o.product.id,o.qty-1)};return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("header",{className:"border-b border-slate-200 bg-white",children:s.jsx("div",{className:"mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8",children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("h1",{className:"text-2xl font-bold tracking-tight text-slate-900",children:"Shopping Cart"}),s.jsx("p",{className:"mt-1 text-sm text-slate-500",children:"Review your products before checkout"})]}),s.jsxs(U,{to:"/products",className:`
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
              `,children:[s.jsx(Zt,{className:"h-4 w-4"}),"Continue Shopping"]})]})})}),s.jsx("main",{className:"mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8",children:e.length===0?s.jsx("div",{className:`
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
              `,children:s.jsx(ft,{className:"h-10 w-10 text-emerald-600"})}),s.jsx("h2",{className:`
                mt-6
                text-2xl
                font-bold
                text-slate-900
              `,children:"Your cart is empty"}),s.jsx("p",{className:`
                mt-2
                text-sm
                leading-relaxed
                text-slate-500
              `,children:"You haven't added any products yet. Browse our products and add something to your cart."}),s.jsxs(U,{to:"/products",className:`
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
                `,children:["Browse Products",s.jsx(he,{className:"h-4 w-4"})]})]})}):s.jsxs("div",{className:`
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
                    `,children:s.jsx(ft,{className:"h-5 w-5 text-emerald-600"})})]})}),s.jsx("div",{className:"divide-y divide-slate-100",children:e.map(o=>{const c=o.product,u=Number(c.price)*o.qty;return s.jsx("div",{className:`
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
                              `,children:s.jsx(ft,{className:"h-7 w-7"})})}),s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsxs("div",{className:`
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
                                `,children:s.jsx(Eg,{className:"h-4 w-4"})})]}),s.jsxs("div",{className:`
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
                                  `,children:s.jsx(dg,{className:"h-4 w-4"})}),s.jsx("span",{className:`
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
                                  `,children:s.jsx(fm,{className:"h-4 w-4"})})]}),s.jsxs("p",{className:`
                                text-sm
                                font-bold
                                text-slate-900
                              `,children:["₹",u.toFixed(2)]})]})]})]})},c.id)})})]}),s.jsxs(U,{to:"/products",className:`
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
                `,children:[s.jsx(Zt,{className:"h-4 w-4"}),"Continue Shopping"]})]}),s.jsx("aside",{children:s.jsxs("div",{className:`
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
                  `,children:["Proceed to Checkout",s.jsx(he,{className:`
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
                    `,children:s.jsx(mm,{className:"h-4 w-4 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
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
                    `,children:s.jsx(Oe,{className:"h-4 w-4 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
                        text-xs
                        font-semibold
                        text-slate-800
                      `,children:"Secure Checkout"}),s.jsx("p",{className:`
                        mt-0.5
                        text-xs
                        text-slate-500
                      `,children:"Your payment information is protected"})]})]})]})]})})]})})]})}function E1(){const{items:e,total:n,clearCart:t}=Wo(),r=sn(),[l,a]=N.useState(""),[i,o]=N.useState(""),[c,u]=N.useState(!1),[f,d]=N.useState(""),p=async()=>{var g,y;if(d(""),e.length===0){d("Your cart is empty. Please add products before checkout.");return}if(!window.Razorpay){d("Razorpay checkout failed to load. Please refresh the page and try again.");return}if(!l.trim()){d("Please enter the customer name.");return}if(!i.trim()){d("Please enter the customer phone number.");return}u(!0);try{const j=(await t1(n)).data.order,m={key:"rzp_test_TNXTDXZeVZNLUX",amount:j.amount,currency:j.currency||"INR",name:"Ganga Medicals",description:"Pharmacy order payment",order_id:j.id,prefill:{name:l,contact:i},theme:{color:"#059669"},handler:async function(x){var b;try{((b=(await r1({razorpay_order_id:x.razorpay_order_id,razorpay_payment_id:x.razorpay_payment_id,razorpay_signature:x.razorpay_signature})).data)==null?void 0:b.status)==="verified"?(await n1({customer_name:l||void 0,customer_phone:i||void 0,items:e.map(S=>({product_id:S.product.id,quantity:S.qty,unit_price:S.product.price}))}),t(),alert("Payment successful and order placed"),r("/products")):d("Payment verification failed. Please contact support if money was deducted.")}catch(k){console.error(k),d("Payment verification error. Please contact support if money was deducted.")}},modal:{ondismiss:function(){u(!1)}}},h=new window.Razorpay(m);h.on("payment.failed",function(x){var b;console.error("Razorpay payment failed:",x.error),d(((b=x==null?void 0:x.error)==null?void 0:b.description)||"Payment failed. Please try again."),u(!1)}),h.open()}catch(v){console.error(v),d(((y=(g=v==null?void 0:v.response)==null?void 0:g.data)==null?void 0:y.detail)||"Could not initiate payment. Please try again."),u(!1)}};return e.length===0?s.jsx("div",{className:"min-h-screen bg-slate-50",children:s.jsx("div",{className:`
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
            `,children:s.jsx(ft,{className:"h-9 w-9 text-emerald-600"})}),s.jsx("h2",{className:`
              mt-6
              text-2xl
              font-bold
              text-slate-900
            `,children:"Your cart is empty"}),s.jsx("p",{className:`
              mt-2
              text-sm
              leading-relaxed
              text-slate-500
            `,children:"Add some products to your cart before proceeding to checkout."}),s.jsxs(U,{to:"/products",className:`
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
              `,children:["Browse Products",s.jsx(he,{className:"h-4 w-4"})]})]})})}):s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`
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
        `,children:[s.jsxs(U,{to:"/cart",className:`
              mb-4
              inline-flex
              items-center
              gap-2
              text-sm
              font-medium
              text-slate-500
              transition
              hover:text-emerald-600
            `,children:[s.jsx(Zt,{className:"h-4 w-4"}),"Back to Cart"]}),s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("div",{className:`
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              bg-emerald-50
            `,children:s.jsx(X0,{className:"h-5 w-5 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("h1",{className:`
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
                  `,children:s.jsx(mn,{className:"h-5 w-5 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("h2",{className:`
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
                    `,children:"Customer Name"}),s.jsxs("div",{className:"relative",children:[s.jsx(mn,{className:`
                        absolute
                        left-4
                        top-1/2
                        h-5
                        w-5
                        -translate-y-1/2
                        text-slate-400
                      `}),s.jsx("input",{id:"customerName",type:"text",value:l,onChange:g=>a(g.target.value),placeholder:"Enter your name",autoComplete:"name",className:`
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
                    `,children:"Phone Number"}),s.jsxs("div",{className:"relative",children:[s.jsx(hg,{className:`
                        absolute
                        left-4
                        top-1/2
                        h-5
                        w-5
                        -translate-y-1/2
                        text-slate-400
                      `}),s.jsx("input",{id:"customerPhone",type:"tel",value:i,onChange:g=>o(g.target.value),placeholder:"Enter phone number",autoComplete:"tel",className:`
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
                  `,children:[e.length," ",e.length===1?"product":"products"]})]}),s.jsx(ft,{className:"h-5 w-5 text-slate-400"})]}),s.jsx("div",{className:"divide-y divide-slate-100",children:e.map(g=>{const y=g.product,v=Number(y.price)*g.qty;return s.jsxs("div",{className:`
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
                          `,children:s.jsx(ft,{className:"h-6 w-6 text-slate-300"})})}),s.jsx("div",{className:`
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
                            `,children:["Quantity: ",g.qty]})]}),s.jsxs("p",{className:`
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
                `,children:s.jsx(Oe,{className:"h-5 w-5 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:`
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
                    `,children:[s.jsx(W0,{className:`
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
                        border-t-white`}),"Processing Payment..."]}):s.jsxs(s.Fragment,{children:[s.jsx(Ri,{className:"h-4 w-4 "}),"Pay ₹",Number(n).toFixed(2),s.jsx(he,{className:`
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
                `,children:[s.jsx(Ri,{className:"h-3.5 w-3.5"}),"Secure payment powered by Razorpay"]}),s.jsxs("div",{className:`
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
                    `,children:s.jsx(mm,{className:"h-4 w-4 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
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
                    `,children:s.jsx(Do,{className:"h-4 w-4 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
                        text-xs
                        font-semibold
                        text-slate-800
                      `,children:"Verified Payment"}),s.jsx("p",{className:`
                        mt-0.5
                        text-xs
                        text-slate-500
                      `,children:"Payments are verified securely."})]})]})]})]})]})})]})})]})}function C1(){const[e,n]=N.useState([]),[t,r]=N.useState(!0),[l,a]=N.useState(null),[i,o]=N.useState(""),[c,u]=N.useState([]),[f,d]=N.useState(!1),[p,g]=N.useState([]),[y,v]=N.useState([]),[j,m]=N.useState(!1),h=async()=>{var k,S;try{m(!0);const[_,O]=await Promise.all([l1(),a1()]);g(((k=_.data)==null?void 0:k.results)||_.data||[]),v(((S=O.data)==null?void 0:S.results)||O.data||[])}catch(_){console.error("Inventory alerts loading failed:",_)}finally{m(!1)}},x=async()=>{var k;try{d(!0);const S=await i1();u(((k=S.data)==null?void 0:k.results)||S.data||[])}catch(S){console.error("Stock history loading failed:",S)}finally{d(!1)}};N.useEffect(()=>{loadInventory(),x(),h()},[]);const b=e.filter(k=>{var H,L;const S=((H=k.product_name)==null?void 0:H.toLowerCase())||"",_=((L=k.batch_number)==null?void 0:L.toLowerCase())||"",O=i.toLowerCase();return S.includes(O)||_.includes(O)});return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:"border-b border-slate-200 bg-white",children:s.jsx("div",{className:`\r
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
              `,children:s.jsx(Pi,{className:"h-6 w-6 text-blue-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
                `,children:"Manage medicine batches and stock."})]})]}),s.jsxs("div",{className:"flex gap-3",children:[s.jsxs("button",{type:"button",onClick:loadInventory,disabled:t,className:`\r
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
                `,children:[s.jsx(er,{className:`
                    h-4
                    w-4
                    ${t?"animate-spin":""}
                  `}),"Refresh"]}),s.jsxs("button",{type:"button",className:`\r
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
                `,children:[s.jsx(fm,{className:"h-4 w-4"}),"Add Batch"]})]})]})})}),s.jsxs("main",{className:`\r
        mx-auto\r
        max-w-7xl\r
        px-4\r
        py-8\r
        sm:px-6\r
        lg:px-8\r
      `,children:[s.jsx("div",{className:`\r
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
          `,children:[s.jsx(Kn,{className:`\r
              absolute\r
              left-3\r
              top-1/2\r
              h-4\r
              w-4\r
              -translate-y-1/2\r
              text-slate-400\r
            `}),s.jsx("input",{type:"text",value:i,onChange:k=>o(k.target.value),placeholder:"Search medicine or batch...",className:`\r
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
              `})]})}),l&&s.jsx("div",{className:`\r
            mb-6\r
            rounded-xl\r
            border\r
            border-red-200\r
            bg-red-50\r
            p-4\r
            text-sm\r
            text-red-700\r
          `,children:"Failed to load inventory. Please refresh and try again."}),s.jsxs("div",{className:`\r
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
        `,children:j?"—":p.length}),s.jsx("p",{className:`\r
          mt-1\r
          text-xs\r
          text-amber-700\r
        `,children:"Batches need restocking"})]}),s.jsx(fn,{className:`\r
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
        `,children:j?"—":y.length}),s.jsx("p",{className:`\r
          mt-1\r
          text-xs\r
          text-red-700\r
        `,children:"Batches approaching expiry"})]}),s.jsx(dt,{className:`\r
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
            `,children:[b.length," batch",b.length!==1?"es":""]})]}),s.jsxs("div",{className:`\r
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
    `,children:"Recent inventory movements"})]}),f?s.jsx("div",{className:`\r
      p-8\r
      text-center\r
      text-sm\r
      text-slate-500\r
    `,children:"Loading stock history..."}):c.length===0?s.jsx("div",{className:`\r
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
        `,children:c.map(k=>s.jsxs("tr",{className:"hover:bg-slate-50",children:[s.jsx("td",{className:`\r
                px-6\r
                py-4\r
                font-semibold\r
                text-slate-900\r
              `,children:k.product_name||"-"}),s.jsx("td",{className:`\r
                px-6\r
                py-4\r
                text-slate-600\r
              `,children:k.batch_number||"-"}),s.jsx("td",{className:"px-6 py-4",children:s.jsx(_1,{type:k.transaction_type})}),s.jsx("td",{className:`\r
                px-6\r
                py-4\r
                text-right\r
                font-semibold\r
              `,children:s.jsxs("span",{className:k.quantity>=0?"text-emerald-600":"text-red-600",children:[k.quantity>=0?"+":"",k.quantity]})}),s.jsx("td",{className:`\r
                px-6\r
                py-4\r
                text-slate-500\r
              `,children:k.reference||"-"}),s.jsx("td",{className:`\r
                px-6\r
                py-4\r
                text-slate-500\r
              `,children:k.created_at?new Date(k.created_at).toLocaleString():"-"})]},k.id))})]})})]}),t?s.jsx("div",{className:`\r
              p-10\r
              text-center\r
              text-sm\r
              text-slate-500\r
            `,children:"Loading inventory..."}):b.length===0?s.jsxs("div",{className:`\r
              p-10\r
              text-center\r
            `,children:[s.jsx(Pi,{className:`\r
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
                `,children:s.jsxs("tr",{children:[s.jsx("th",{className:"px-6 py-3 text-left font-semibold text-slate-600",children:"Product"}),s.jsx("th",{className:"px-6 py-3 text-left font-semibold text-slate-600",children:"Batch"}),s.jsx("th",{className:"px-6 py-3 text-left font-semibold text-slate-600",children:"Expiry"}),s.jsx("th",{className:"px-6 py-3 text-right font-semibold text-slate-600",children:"MRP"}),s.jsx("th",{className:"px-6 py-3 text-right font-semibold text-slate-600",children:"Quantity"}),s.jsx("th",{className:"px-6 py-3 text-center font-semibold text-slate-600",children:"Status"})]})}),s.jsx("tbody",{className:`\r
                  divide-y\r
                  divide-slate-100\r
                `,children:b.map(k=>s.jsxs("tr",{className:"hover:bg-slate-50",children:[s.jsx("td",{className:`\r
                        px-6\r
                        py-4\r
                        font-semibold\r
                        text-slate-900\r
                      `,children:k.product_name||"-"}),s.jsx("td",{className:`\r
                        px-6\r
                        py-4\r
                        text-slate-600\r
                      `,children:k.batch_number}),s.jsx("td",{className:`\r
                        px-6\r
                        py-4\r
                        text-slate-600\r
                      `,children:k.expiry_date||"-"}),s.jsxs("td",{className:`\r
                        px-6\r
                        py-4\r
                        text-right\r
                        font-medium\r
                        text-slate-900\r
                      `,children:["₹",k.mrp]}),s.jsx("td",{className:`\r
                        px-6\r
                        py-4\r
                        text-right\r
                        font-semibold\r
                        text-slate-900\r
                      `,children:k.quantity}),s.jsx("td",{className:`\r
                        px-6\r
                        py-4\r
                        text-center\r
                      `,children:k.quantity===0?s.jsx("span",{className:`\r
                            inline-flex\r
                            rounded-full\r
                            bg-red-50\r
                            px-3\r
                            py-1\r
                            text-xs\r
                            font-semibold\r
                            text-red-700\r
                          `,children:"Out of Stock"}):k.is_low_stock?s.jsxs("span",{className:`\r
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
                          `,children:[s.jsx(fn,{className:"h-3 w-3"}),"Low Stock"]}):s.jsx("span",{className:`\r
                            rounded-full\r
                            bg-emerald-50\r
                            px-3\r
                            py-1\r
                            text-xs\r
                            font-semibold\r
                            text-emerald-700\r
                          `,children:"In Stock"})})]},k.id))})]})})]})]})]})}function _1({type:e}){const n={purchase:"Purchase",sale:"Sale",sale_return:"Sale Return",purchase_return:"Purchase Return",adjustment:"Adjustment",expired:"Expired",damaged:"Damaged"},t={purchase:"bg-emerald-50 text-emerald-700",sale:"bg-blue-50 text-blue-700",sale_return:"bg-violet-50 text-violet-700",purchase_return:"bg-orange-50 text-orange-700",adjustment:"bg-amber-50 text-amber-700",expired:"bg-red-50 text-red-700",damaged:"bg-red-50 text-red-700"};return s.jsx("span",{className:`
        inline-flex
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        ${t[e]||"bg-slate-50 text-slate-700"}
      `,children:n[e]||e})}function P1(){return s.jsxs("div",{className:"min-h-screen bg-gray-50",children:[s.jsx(y1,{}),s.jsx("main",{className:"p-4",children:s.jsxs(m0,{children:[s.jsx(se,{path:"/",element:s.jsx(Dr,{to:"/products",replace:!0})}),s.jsx(se,{path:"/register",element:s.jsx(d1,{})}),s.jsx(se,{path:"/login",element:s.jsx(u1,{})}),s.jsx(se,{path:"/forgot-password",element:s.jsx(f1,{})}),s.jsx(se,{path:"/reset-password/:uid/:token",element:s.jsx(m1,{})}),s.jsx(se,{path:"/products",element:s.jsx(j1,{})}),s.jsx(se,{path:"/products/:id",element:s.jsx(b1,{})}),s.jsx(se,{path:"/profile",element:s.jsx(On,{children:s.jsx(k1,{})})}),s.jsx(se,{path:"/cart",element:s.jsx(S1,{})}),s.jsx(se,{path:"/checkout",element:s.jsx(On,{children:s.jsx(E1,{})})}),s.jsx(se,{path:"/admin",element:s.jsx(On,{adminOnly:!0,children:s.jsx(h1,{})})}),s.jsx(se,{path:"/admin/products",element:s.jsx(On,{adminOnly:!0,children:s.jsx(p1,{})})}),s.jsx(se,{path:"/admin/products/create",element:s.jsx(On,{adminOnly:!0,children:s.jsx(Fu,{})})}),s.jsx(se,{path:"/admin/products/:id/edit",element:s.jsx(On,{adminOnly:!0,children:s.jsx(Fu,{})})}),s.jsx(se,{path:"/admin/inventory",element:s.jsx(C1,{})}),s.jsx(se,{path:"/admin/products/low_stock",element:s.jsx(On,{adminOnly:!0,children:s.jsx(x1,{})})}),s.jsx(se,{path:"/admin/products/expiring_soon",element:s.jsx(On,{adminOnly:!0,children:s.jsx(g1,{})})}),s.jsx(se,{path:"/tailwind-test",element:s.jsx(Dr,{to:"/products",replace:!0})}),s.jsx(se,{path:"*",element:s.jsx(Dr,{to:"/",replace:!0})})]})})]})}em(document.getElementById("root")).render(s.jsx(Xu.StrictMode,{children:s.jsx(w0,{future:{v7_startTransition:!0,v7_relativeSplatPath:!0},children:s.jsx(c1,{children:s.jsx(N1,{children:s.jsx(P1,{})})})})}));
