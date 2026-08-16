function Ym(e,n){for(var t=0;t<n.length;t++){const r=n[t];if(typeof r!="string"&&!Array.isArray(r)){for(const l in r)if(l!=="default"&&!(l in e)){const a=Object.getOwnPropertyDescriptor(r,l);a&&Object.defineProperty(e,l,a.get?a:{enumerable:!0,get:()=>r[l]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const a of l)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(l){const a={};return l.integrity&&(a.integrity=l.integrity),l.referrerPolicy&&(a.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?a.credentials="include":l.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(l){if(l.ep)return;l.ep=!0;const a=t(l);fetch(l.href,a)}})();function Zm(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Hu={exports:{}},Ol={},Vu={exports:{}},H={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cs=Symbol.for("react.element"),eh=Symbol.for("react.portal"),nh=Symbol.for("react.fragment"),th=Symbol.for("react.strict_mode"),rh=Symbol.for("react.profiler"),sh=Symbol.for("react.provider"),lh=Symbol.for("react.context"),ah=Symbol.for("react.forward_ref"),ih=Symbol.for("react.suspense"),oh=Symbol.for("react.memo"),ch=Symbol.for("react.lazy"),Zo=Symbol.iterator;function uh(e){return e===null||typeof e!="object"?null:(e=Zo&&e[Zo]||e["@@iterator"],typeof e=="function"?e:null)}var Wu={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},qu=Object.assign,Qu={};function rr(e,n,t){this.props=e,this.context=n,this.refs=Qu,this.updater=t||Wu}rr.prototype.isReactComponent={};rr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};rr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ku(){}Ku.prototype=rr.prototype;function Ii(e,n,t){this.props=e,this.context=n,this.refs=Qu,this.updater=t||Wu}var Ui=Ii.prototype=new Ku;Ui.constructor=Ii;qu(Ui,rr.prototype);Ui.isPureReactComponent=!0;var ec=Array.isArray,Gu=Object.prototype.hasOwnProperty,$i={current:null},Xu={key:!0,ref:!0,__self:!0,__source:!0};function Ju(e,n,t){var r,l={},a=null,i=null;if(n!=null)for(r in n.ref!==void 0&&(i=n.ref),n.key!==void 0&&(a=""+n.key),n)Gu.call(n,r)&&!Xu.hasOwnProperty(r)&&(l[r]=n[r]);var o=arguments.length-2;if(o===1)l.children=t;else if(1<o){for(var c=Array(o),u=0;u<o;u++)c[u]=arguments[u+2];l.children=c}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)l[r]===void 0&&(l[r]=o[r]);return{$$typeof:cs,type:e,key:a,ref:i,props:l,_owner:$i.current}}function dh(e,n){return{$$typeof:cs,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function Bi(e){return typeof e=="object"&&e!==null&&e.$$typeof===cs}function fh(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var nc=/\/+/g;function ea(e,n){return typeof e=="object"&&e!==null&&e.key!=null?fh(""+e.key):n.toString(36)}function Fs(e,n,t,r,l){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(a){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case cs:case eh:i=!0}}if(i)return i=e,l=l(i),e=r===""?"."+ea(i,0):r,ec(l)?(t="",e!=null&&(t=e.replace(nc,"$&/")+"/"),Fs(l,n,t,"",function(u){return u})):l!=null&&(Bi(l)&&(l=dh(l,t+(!l.key||i&&i.key===l.key?"":(""+l.key).replace(nc,"$&/")+"/")+e)),n.push(l)),1;if(i=0,r=r===""?".":r+":",ec(e))for(var o=0;o<e.length;o++){a=e[o];var c=r+ea(a,o);i+=Fs(a,n,t,c,l)}else if(c=uh(e),typeof c=="function")for(e=c.call(e),o=0;!(a=e.next()).done;)a=a.value,c=r+ea(a,o++),i+=Fs(a,n,t,c,l);else if(a==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return i}function ws(e,n,t){if(e==null)return e;var r=[],l=0;return Fs(e,r,"","",function(a){return n.call(t,a,l++)}),r}function mh(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Ce={current:null},Is={transition:null},hh={ReactCurrentDispatcher:Ce,ReactCurrentBatchConfig:Is,ReactCurrentOwner:$i};function Yu(){throw Error("act(...) is not supported in production builds of React.")}H.Children={map:ws,forEach:function(e,n,t){ws(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return ws(e,function(){n++}),n},toArray:function(e){return ws(e,function(n){return n})||[]},only:function(e){if(!Bi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};H.Component=rr;H.Fragment=nh;H.Profiler=rh;H.PureComponent=Ii;H.StrictMode=th;H.Suspense=ih;H.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=hh;H.act=Yu;H.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=qu({},e.props),l=e.key,a=e.ref,i=e._owner;if(n!=null){if(n.ref!==void 0&&(a=n.ref,i=$i.current),n.key!==void 0&&(l=""+n.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(c in n)Gu.call(n,c)&&!Xu.hasOwnProperty(c)&&(r[c]=n[c]===void 0&&o!==void 0?o[c]:n[c])}var c=arguments.length-2;if(c===1)r.children=t;else if(1<c){o=Array(c);for(var u=0;u<c;u++)o[u]=arguments[u+2];r.children=o}return{$$typeof:cs,type:e.type,key:l,ref:a,props:r,_owner:i}};H.createContext=function(e){return e={$$typeof:lh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:sh,_context:e},e.Consumer=e};H.createElement=Ju;H.createFactory=function(e){var n=Ju.bind(null,e);return n.type=e,n};H.createRef=function(){return{current:null}};H.forwardRef=function(e){return{$$typeof:ah,render:e}};H.isValidElement=Bi;H.lazy=function(e){return{$$typeof:ch,_payload:{_status:-1,_result:e},_init:mh}};H.memo=function(e,n){return{$$typeof:oh,type:e,compare:n===void 0?null:n}};H.startTransition=function(e){var n=Is.transition;Is.transition={};try{e()}finally{Is.transition=n}};H.unstable_act=Yu;H.useCallback=function(e,n){return Ce.current.useCallback(e,n)};H.useContext=function(e){return Ce.current.useContext(e)};H.useDebugValue=function(){};H.useDeferredValue=function(e){return Ce.current.useDeferredValue(e)};H.useEffect=function(e,n){return Ce.current.useEffect(e,n)};H.useId=function(){return Ce.current.useId()};H.useImperativeHandle=function(e,n,t){return Ce.current.useImperativeHandle(e,n,t)};H.useInsertionEffect=function(e,n){return Ce.current.useInsertionEffect(e,n)};H.useLayoutEffect=function(e,n){return Ce.current.useLayoutEffect(e,n)};H.useMemo=function(e,n){return Ce.current.useMemo(e,n)};H.useReducer=function(e,n,t){return Ce.current.useReducer(e,n,t)};H.useRef=function(e){return Ce.current.useRef(e)};H.useState=function(e){return Ce.current.useState(e)};H.useSyncExternalStore=function(e,n,t){return Ce.current.useSyncExternalStore(e,n,t)};H.useTransition=function(){return Ce.current.useTransition()};H.version="18.3.1";Vu.exports=H;var j=Vu.exports;const Zu=Zm(j),ph=Ym({__proto__:null,default:Zu},[j]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xh=j,gh=Symbol.for("react.element"),yh=Symbol.for("react.fragment"),vh=Object.prototype.hasOwnProperty,wh=xh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,jh={key:!0,ref:!0,__self:!0,__source:!0};function ed(e,n,t){var r,l={},a=null,i=null;t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),n.ref!==void 0&&(i=n.ref);for(r in n)vh.call(n,r)&&!jh.hasOwnProperty(r)&&(l[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)l[r]===void 0&&(l[r]=n[r]);return{$$typeof:gh,type:e,key:a,ref:i,props:l,_owner:wh.current}}Ol.Fragment=yh;Ol.jsx=ed;Ol.jsxs=ed;Hu.exports=Ol;var s=Hu.exports,nd={exports:{}},He={},td={exports:{}},rd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(O,z){var M=O.length;O.push(z);e:for(;0<M;){var I=M-1>>>1,G=O[I];if(0<l(G,z))O[I]=z,O[M]=G,M=I;else break e}}function t(O){return O.length===0?null:O[0]}function r(O){if(O.length===0)return null;var z=O[0],M=O.pop();if(M!==z){O[0]=M;e:for(var I=0,G=O.length,P=G>>>1;I<P;){var F=2*(I+1)-1,V=O[F],A=F+1,q=O[A];if(0>l(V,M))A<G&&0>l(q,V)?(O[I]=q,O[A]=M,I=A):(O[I]=V,O[F]=M,I=F);else if(A<G&&0>l(q,M))O[I]=q,O[A]=M,I=A;else break e}}return z}function l(O,z){var M=O.sortIndex-z.sortIndex;return M!==0?M:O.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var i=Date,o=i.now();e.unstable_now=function(){return i.now()-o}}var c=[],u=[],f=1,d=null,p=3,x=!1,y=!1,v=!1,N=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(O){for(var z=t(u);z!==null;){if(z.callback===null)r(u);else if(z.startTime<=O)r(u),z.sortIndex=z.expirationTime,n(c,z);else break;z=t(u)}}function b(O){if(v=!1,g(O),!y)if(t(c)!==null)y=!0,nn(S);else{var z=t(u);z!==null&&dn(b,z.startTime-O)}}function S(O,z){y=!1,v&&(v=!1,m(R),R=-1),x=!0;var M=p;try{for(g(z),d=t(c);d!==null&&(!(d.expirationTime>z)||O&&!J());){var I=d.callback;if(typeof I=="function"){d.callback=null,p=d.priorityLevel;var G=I(d.expirationTime<=z);z=e.unstable_now(),typeof G=="function"?d.callback=G:d===t(c)&&r(c),g(z)}else r(c);d=t(c)}if(d!==null)var P=!0;else{var F=t(u);F!==null&&dn(b,F.startTime-z),P=!1}return P}finally{d=null,p=M,x=!1}}var k=!1,_=null,R=-1,$=5,T=-1;function J(){return!(e.unstable_now()-T<$)}function qe(){if(_!==null){var O=e.unstable_now();T=O;var z=!0;try{z=_(!0,O)}finally{z?un():(k=!1,_=null)}}else k=!1}var un;if(typeof h=="function")un=function(){h(qe)};else if(typeof MessageChannel<"u"){var Se=new MessageChannel,vn=Se.port2;Se.port1.onmessage=qe,un=function(){vn.postMessage(null)}}else un=function(){N(qe,0)};function nn(O){_=O,k||(k=!0,un())}function dn(O,z){R=N(function(){O(e.unstable_now())},z)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(O){O.callback=null},e.unstable_continueExecution=function(){y||x||(y=!0,nn(S))},e.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<O?Math.floor(1e3/O):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return t(c)},e.unstable_next=function(O){switch(p){case 1:case 2:case 3:var z=3;break;default:z=p}var M=p;p=z;try{return O()}finally{p=M}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(O,z){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var M=p;p=O;try{return z()}finally{p=M}},e.unstable_scheduleCallback=function(O,z,M){var I=e.unstable_now();switch(typeof M=="object"&&M!==null?(M=M.delay,M=typeof M=="number"&&0<M?I+M:I):M=I,O){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=M+G,O={id:f++,callback:z,priorityLevel:O,startTime:M,expirationTime:G,sortIndex:-1},M>I?(O.sortIndex=M,n(u,O),t(c)===null&&O===t(u)&&(v?(m(R),R=-1):v=!0,dn(b,M-I))):(O.sortIndex=G,n(c,O),y||x||(y=!0,nn(S))),O},e.unstable_shouldYield=J,e.unstable_wrapCallback=function(O){var z=p;return function(){var M=p;p=z;try{return O.apply(this,arguments)}finally{p=M}}}})(rd);td.exports=rd;var Nh=td.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bh=j,Be=Nh;function E(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var sd=new Set,$r={};function St(e,n){Kt(e,n),Kt(e+"Capture",n)}function Kt(e,n){for($r[e]=n,e=0;e<n.length;e++)sd.add(n[e])}var Cn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ia=Object.prototype.hasOwnProperty,kh=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,tc={},rc={};function Sh(e){return Ia.call(rc,e)?!0:Ia.call(tc,e)?!1:kh.test(e)?rc[e]=!0:(tc[e]=!0,!1)}function Eh(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function _h(e,n,t,r){if(n===null||typeof n>"u"||Eh(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Pe(e,n,t,r,l,a,i){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=a,this.removeEmptyString=i}var ye={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ye[e]=new Pe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];ye[n]=new Pe(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ye[e]=new Pe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ye[e]=new Pe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ye[e]=new Pe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ye[e]=new Pe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ye[e]=new Pe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ye[e]=new Pe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ye[e]=new Pe(e,5,!1,e.toLowerCase(),null,!1,!1)});var Hi=/[\-:]([a-z])/g;function Vi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(Hi,Vi);ye[n]=new Pe(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(Hi,Vi);ye[n]=new Pe(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(Hi,Vi);ye[n]=new Pe(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ye[e]=new Pe(e,1,!1,e.toLowerCase(),null,!1,!1)});ye.xlinkHref=new Pe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ye[e]=new Pe(e,1,!1,e.toLowerCase(),null,!0,!0)});function Wi(e,n,t,r){var l=ye.hasOwnProperty(n)?ye[n]:null;(l!==null?l.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(_h(n,t,l,r)&&(t=null),r||l===null?Sh(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):l.mustUseProperty?e[l.propertyName]=t===null?l.type===3?!1:"":t:(n=l.attributeName,r=l.attributeNamespace,t===null?e.removeAttribute(n):(l=l.type,t=l===3||l===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var Tn=bh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,js=Symbol.for("react.element"),Rt=Symbol.for("react.portal"),Ot=Symbol.for("react.fragment"),qi=Symbol.for("react.strict_mode"),Ua=Symbol.for("react.profiler"),ld=Symbol.for("react.provider"),ad=Symbol.for("react.context"),Qi=Symbol.for("react.forward_ref"),$a=Symbol.for("react.suspense"),Ba=Symbol.for("react.suspense_list"),Ki=Symbol.for("react.memo"),Dn=Symbol.for("react.lazy"),id=Symbol.for("react.offscreen"),sc=Symbol.iterator;function mr(e){return e===null||typeof e!="object"?null:(e=sc&&e[sc]||e["@@iterator"],typeof e=="function"?e:null)}var se=Object.assign,na;function Er(e){if(na===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);na=n&&n[1]||""}return`
`+na+e}var ta=!1;function ra(e,n){if(!e||ta)return"";ta=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(u){var r=u}Reflect.construct(e,[],n)}else{try{n.call()}catch(u){r=u}e.call(n.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var l=u.stack.split(`
`),a=r.stack.split(`
`),i=l.length-1,o=a.length-1;1<=i&&0<=o&&l[i]!==a[o];)o--;for(;1<=i&&0<=o;i--,o--)if(l[i]!==a[o]){if(i!==1||o!==1)do if(i--,o--,0>o||l[i]!==a[o]){var c=`
`+l[i].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=i&&0<=o);break}}}finally{ta=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?Er(e):""}function Ch(e){switch(e.tag){case 5:return Er(e.type);case 16:return Er("Lazy");case 13:return Er("Suspense");case 19:return Er("SuspenseList");case 0:case 2:case 15:return e=ra(e.type,!1),e;case 11:return e=ra(e.type.render,!1),e;case 1:return e=ra(e.type,!0),e;default:return""}}function Ha(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ot:return"Fragment";case Rt:return"Portal";case Ua:return"Profiler";case qi:return"StrictMode";case $a:return"Suspense";case Ba:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ad:return(e.displayName||"Context")+".Consumer";case ld:return(e._context.displayName||"Context")+".Provider";case Qi:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ki:return n=e.displayName||null,n!==null?n:Ha(e.type)||"Memo";case Dn:n=e._payload,e=e._init;try{return Ha(e(n))}catch{}}return null}function Ph(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ha(n);case 8:return n===qi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Zn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function od(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Rh(e){var n=od(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var l=t.get,a=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(i){r=""+i,a.call(this,i)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ns(e){e._valueTracker||(e._valueTracker=Rh(e))}function cd(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=od(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function el(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Va(e,n){var t=n.checked;return se({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function lc(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Zn(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function ud(e,n){n=n.checked,n!=null&&Wi(e,"checked",n,!1)}function Wa(e,n){ud(e,n);var t=Zn(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?qa(e,n.type,t):n.hasOwnProperty("defaultValue")&&qa(e,n.type,Zn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function ac(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function qa(e,n,t){(n!=="number"||el(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var _r=Array.isArray;function Bt(e,n,t,r){if(e=e.options,n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Zn(t),n=null,l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function Qa(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(E(91));return se({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ic(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(E(92));if(_r(t)){if(1<t.length)throw Error(E(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Zn(t)}}function dd(e,n){var t=Zn(n.value),r=Zn(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function oc(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function fd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ka(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?fd(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var bs,md=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,l){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,l)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(bs=bs||document.createElement("div"),bs.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=bs.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Br(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Rr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Oh=["Webkit","ms","Moz","O"];Object.keys(Rr).forEach(function(e){Oh.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Rr[n]=Rr[e]})});function hd(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Rr.hasOwnProperty(e)&&Rr[e]?(""+n).trim():n+"px"}function pd(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,l=hd(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,l):e[t]=l}}var Lh=se({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ga(e,n){if(n){if(Lh[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(E(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(E(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(E(61))}if(n.style!=null&&typeof n.style!="object")throw Error(E(62))}}function Xa(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ja=null;function Gi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ya=null,Ht=null,Vt=null;function cc(e){if(e=fs(e)){if(typeof Ya!="function")throw Error(E(280));var n=e.stateNode;n&&(n=zl(n),Ya(e.stateNode,e.type,n))}}function xd(e){Ht?Vt?Vt.push(e):Vt=[e]:Ht=e}function gd(){if(Ht){var e=Ht,n=Vt;if(Vt=Ht=null,cc(e),n)for(e=0;e<n.length;e++)cc(n[e])}}function yd(e,n){return e(n)}function vd(){}var sa=!1;function wd(e,n,t){if(sa)return e(n,t);sa=!0;try{return yd(e,n,t)}finally{sa=!1,(Ht!==null||Vt!==null)&&(vd(),gd())}}function Hr(e,n){var t=e.stateNode;if(t===null)return null;var r=zl(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(E(231,n,typeof t));return t}var Za=!1;if(Cn)try{var hr={};Object.defineProperty(hr,"passive",{get:function(){Za=!0}}),window.addEventListener("test",hr,hr),window.removeEventListener("test",hr,hr)}catch{Za=!1}function Th(e,n,t,r,l,a,i,o,c){var u=Array.prototype.slice.call(arguments,3);try{n.apply(t,u)}catch(f){this.onError(f)}}var Or=!1,nl=null,tl=!1,ei=null,Ah={onError:function(e){Or=!0,nl=e}};function Mh(e,n,t,r,l,a,i,o,c){Or=!1,nl=null,Th.apply(Ah,arguments)}function zh(e,n,t,r,l,a,i,o,c){if(Mh.apply(this,arguments),Or){if(Or){var u=nl;Or=!1,nl=null}else throw Error(E(198));tl||(tl=!0,ei=u)}}function Et(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function jd(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function uc(e){if(Et(e)!==e)throw Error(E(188))}function Dh(e){var n=e.alternate;if(!n){if(n=Et(e),n===null)throw Error(E(188));return n!==e?null:e}for(var t=e,r=n;;){var l=t.return;if(l===null)break;var a=l.alternate;if(a===null){if(r=l.return,r!==null){t=r;continue}break}if(l.child===a.child){for(a=l.child;a;){if(a===t)return uc(l),e;if(a===r)return uc(l),n;a=a.sibling}throw Error(E(188))}if(t.return!==r.return)t=l,r=a;else{for(var i=!1,o=l.child;o;){if(o===t){i=!0,t=l,r=a;break}if(o===r){i=!0,r=l,t=a;break}o=o.sibling}if(!i){for(o=a.child;o;){if(o===t){i=!0,t=a,r=l;break}if(o===r){i=!0,r=a,t=l;break}o=o.sibling}if(!i)throw Error(E(189))}}if(t.alternate!==r)throw Error(E(190))}if(t.tag!==3)throw Error(E(188));return t.stateNode.current===t?e:n}function Nd(e){return e=Dh(e),e!==null?bd(e):null}function bd(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=bd(e);if(n!==null)return n;e=e.sibling}return null}var kd=Be.unstable_scheduleCallback,dc=Be.unstable_cancelCallback,Fh=Be.unstable_shouldYield,Ih=Be.unstable_requestPaint,ie=Be.unstable_now,Uh=Be.unstable_getCurrentPriorityLevel,Xi=Be.unstable_ImmediatePriority,Sd=Be.unstable_UserBlockingPriority,rl=Be.unstable_NormalPriority,$h=Be.unstable_LowPriority,Ed=Be.unstable_IdlePriority,Ll=null,pn=null;function Bh(e){if(pn&&typeof pn.onCommitFiberRoot=="function")try{pn.onCommitFiberRoot(Ll,e,void 0,(e.current.flags&128)===128)}catch{}}var an=Math.clz32?Math.clz32:Wh,Hh=Math.log,Vh=Math.LN2;function Wh(e){return e>>>=0,e===0?32:31-(Hh(e)/Vh|0)|0}var ks=64,Ss=4194304;function Cr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function sl(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,l=e.suspendedLanes,a=e.pingedLanes,i=t&268435455;if(i!==0){var o=i&~l;o!==0?r=Cr(o):(a&=i,a!==0&&(r=Cr(a)))}else i=t&~l,i!==0?r=Cr(i):a!==0&&(r=Cr(a));if(r===0)return 0;if(n!==0&&n!==r&&!(n&l)&&(l=r&-r,a=n&-n,l>=a||l===16&&(a&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-an(n),l=1<<t,r|=e[t],n&=~l;return r}function qh(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qh(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,a=e.pendingLanes;0<a;){var i=31-an(a),o=1<<i,c=l[i];c===-1?(!(o&t)||o&r)&&(l[i]=qh(o,n)):c<=n&&(e.expiredLanes|=o),a&=~o}}function ni(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function _d(){var e=ks;return ks<<=1,!(ks&4194240)&&(ks=64),e}function la(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function us(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-an(n),e[n]=t}function Kh(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var l=31-an(t),a=1<<l;n[l]=0,r[l]=-1,e[l]=-1,t&=~a}}function Ji(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-an(t),l=1<<r;l&n|e[r]&n&&(e[r]|=n),t&=~l}}var Q=0;function Cd(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Pd,Yi,Rd,Od,Ld,ti=!1,Es=[],Vn=null,Wn=null,qn=null,Vr=new Map,Wr=new Map,In=[],Gh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function fc(e,n){switch(e){case"focusin":case"focusout":Vn=null;break;case"dragenter":case"dragleave":Wn=null;break;case"mouseover":case"mouseout":qn=null;break;case"pointerover":case"pointerout":Vr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wr.delete(n.pointerId)}}function pr(e,n,t,r,l,a){return e===null||e.nativeEvent!==a?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:a,targetContainers:[l]},n!==null&&(n=fs(n),n!==null&&Yi(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function Xh(e,n,t,r,l){switch(n){case"focusin":return Vn=pr(Vn,e,n,t,r,l),!0;case"dragenter":return Wn=pr(Wn,e,n,t,r,l),!0;case"mouseover":return qn=pr(qn,e,n,t,r,l),!0;case"pointerover":var a=l.pointerId;return Vr.set(a,pr(Vr.get(a)||null,e,n,t,r,l)),!0;case"gotpointercapture":return a=l.pointerId,Wr.set(a,pr(Wr.get(a)||null,e,n,t,r,l)),!0}return!1}function Td(e){var n=ot(e.target);if(n!==null){var t=Et(n);if(t!==null){if(n=t.tag,n===13){if(n=jd(t),n!==null){e.blockedOn=n,Ld(e.priority,function(){Rd(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Us(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=ri(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);Ja=r,t.target.dispatchEvent(r),Ja=null}else return n=fs(t),n!==null&&Yi(n),e.blockedOn=t,!1;n.shift()}return!0}function mc(e,n,t){Us(e)&&t.delete(n)}function Jh(){ti=!1,Vn!==null&&Us(Vn)&&(Vn=null),Wn!==null&&Us(Wn)&&(Wn=null),qn!==null&&Us(qn)&&(qn=null),Vr.forEach(mc),Wr.forEach(mc)}function xr(e,n){e.blockedOn===n&&(e.blockedOn=null,ti||(ti=!0,Be.unstable_scheduleCallback(Be.unstable_NormalPriority,Jh)))}function qr(e){function n(l){return xr(l,e)}if(0<Es.length){xr(Es[0],e);for(var t=1;t<Es.length;t++){var r=Es[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Vn!==null&&xr(Vn,e),Wn!==null&&xr(Wn,e),qn!==null&&xr(qn,e),Vr.forEach(n),Wr.forEach(n),t=0;t<In.length;t++)r=In[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<In.length&&(t=In[0],t.blockedOn===null);)Td(t),t.blockedOn===null&&In.shift()}var Wt=Tn.ReactCurrentBatchConfig,ll=!0;function Yh(e,n,t,r){var l=Q,a=Wt.transition;Wt.transition=null;try{Q=1,Zi(e,n,t,r)}finally{Q=l,Wt.transition=a}}function Zh(e,n,t,r){var l=Q,a=Wt.transition;Wt.transition=null;try{Q=4,Zi(e,n,t,r)}finally{Q=l,Wt.transition=a}}function Zi(e,n,t,r){if(ll){var l=ri(e,n,t,r);if(l===null)pa(e,n,r,al,t),fc(e,r);else if(Xh(l,e,n,t,r))r.stopPropagation();else if(fc(e,r),n&4&&-1<Gh.indexOf(e)){for(;l!==null;){var a=fs(l);if(a!==null&&Pd(a),a=ri(e,n,t,r),a===null&&pa(e,n,r,al,t),a===l)break;l=a}l!==null&&r.stopPropagation()}else pa(e,n,r,null,t)}}var al=null;function ri(e,n,t,r){if(al=null,e=Gi(r),e=ot(e),e!==null)if(n=Et(e),n===null)e=null;else if(t=n.tag,t===13){if(e=jd(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return al=e,null}function Ad(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Uh()){case Xi:return 1;case Sd:return 4;case rl:case $h:return 16;case Ed:return 536870912;default:return 16}default:return 16}}var $n=null,eo=null,$s=null;function Md(){if($s)return $s;var e,n=eo,t=n.length,r,l="value"in $n?$n.value:$n.textContent,a=l.length;for(e=0;e<t&&n[e]===l[e];e++);var i=t-e;for(r=1;r<=i&&n[t-r]===l[a-r];r++);return $s=l.slice(e,1<r?1-r:void 0)}function Bs(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function _s(){return!0}function hc(){return!1}function Ve(e){function n(t,r,l,a,i){this._reactName=t,this._targetInst=l,this.type=r,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?_s:hc,this.isPropagationStopped=hc,this}return se(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=_s)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=_s)},persist:function(){},isPersistent:_s}),n}var sr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},no=Ve(sr),ds=se({},sr,{view:0,detail:0}),ep=Ve(ds),aa,ia,gr,Tl=se({},ds,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:to,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==gr&&(gr&&e.type==="mousemove"?(aa=e.screenX-gr.screenX,ia=e.screenY-gr.screenY):ia=aa=0,gr=e),aa)},movementY:function(e){return"movementY"in e?e.movementY:ia}}),pc=Ve(Tl),np=se({},Tl,{dataTransfer:0}),tp=Ve(np),rp=se({},ds,{relatedTarget:0}),oa=Ve(rp),sp=se({},sr,{animationName:0,elapsedTime:0,pseudoElement:0}),lp=Ve(sp),ap=se({},sr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ip=Ve(ap),op=se({},sr,{data:0}),xc=Ve(op),cp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},up={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},dp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fp(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=dp[e])?!!n[e]:!1}function to(){return fp}var mp=se({},ds,{key:function(e){if(e.key){var n=cp[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Bs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?up[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:to,charCode:function(e){return e.type==="keypress"?Bs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Bs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),hp=Ve(mp),pp=se({},Tl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gc=Ve(pp),xp=se({},ds,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:to}),gp=Ve(xp),yp=se({},sr,{propertyName:0,elapsedTime:0,pseudoElement:0}),vp=Ve(yp),wp=se({},Tl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),jp=Ve(wp),Np=[9,13,27,32],ro=Cn&&"CompositionEvent"in window,Lr=null;Cn&&"documentMode"in document&&(Lr=document.documentMode);var bp=Cn&&"TextEvent"in window&&!Lr,zd=Cn&&(!ro||Lr&&8<Lr&&11>=Lr),yc=" ",vc=!1;function Dd(e,n){switch(e){case"keyup":return Np.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Lt=!1;function kp(e,n){switch(e){case"compositionend":return Fd(n);case"keypress":return n.which!==32?null:(vc=!0,yc);case"textInput":return e=n.data,e===yc&&vc?null:e;default:return null}}function Sp(e,n){if(Lt)return e==="compositionend"||!ro&&Dd(e,n)?(e=Md(),$s=eo=$n=null,Lt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return zd&&n.locale!=="ko"?null:n.data;default:return null}}var Ep={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Ep[e.type]:n==="textarea"}function Id(e,n,t,r){xd(r),n=il(n,"onChange"),0<n.length&&(t=new no("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Tr=null,Qr=null;function _p(e){Xd(e,0)}function Al(e){var n=Mt(e);if(cd(n))return e}function Cp(e,n){if(e==="change")return n}var Ud=!1;if(Cn){var ca;if(Cn){var ua="oninput"in document;if(!ua){var jc=document.createElement("div");jc.setAttribute("oninput","return;"),ua=typeof jc.oninput=="function"}ca=ua}else ca=!1;Ud=ca&&(!document.documentMode||9<document.documentMode)}function Nc(){Tr&&(Tr.detachEvent("onpropertychange",$d),Qr=Tr=null)}function $d(e){if(e.propertyName==="value"&&Al(Qr)){var n=[];Id(n,Qr,e,Gi(e)),wd(_p,n)}}function Pp(e,n,t){e==="focusin"?(Nc(),Tr=n,Qr=t,Tr.attachEvent("onpropertychange",$d)):e==="focusout"&&Nc()}function Rp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Al(Qr)}function Op(e,n){if(e==="click")return Al(n)}function Lp(e,n){if(e==="input"||e==="change")return Al(n)}function Tp(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var cn=typeof Object.is=="function"?Object.is:Tp;function Kr(e,n){if(cn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var l=t[r];if(!Ia.call(n,l)||!cn(e[l],n[l]))return!1}return!0}function bc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function kc(e,n){var t=bc(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=bc(t)}}function Bd(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Bd(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Hd(){for(var e=window,n=el();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=el(e.document)}return n}function so(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Ap(e){var n=Hd(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Bd(t.ownerDocument.documentElement,t)){if(r!==null&&so(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=t.textContent.length,a=Math.min(r.start,l);r=r.end===void 0?a:Math.min(r.end,l),!e.extend&&a>r&&(l=r,r=a,a=l),l=kc(t,a);var i=kc(t,r);l&&i&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),a>r?(e.addRange(n),e.extend(i.node,i.offset)):(n.setEnd(i.node,i.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Mp=Cn&&"documentMode"in document&&11>=document.documentMode,Tt=null,si=null,Ar=null,li=!1;function Sc(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;li||Tt==null||Tt!==el(r)||(r=Tt,"selectionStart"in r&&so(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ar&&Kr(Ar,r)||(Ar=r,r=il(si,"onSelect"),0<r.length&&(n=new no("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Tt)))}function Cs(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var At={animationend:Cs("Animation","AnimationEnd"),animationiteration:Cs("Animation","AnimationIteration"),animationstart:Cs("Animation","AnimationStart"),transitionend:Cs("Transition","TransitionEnd")},da={},Vd={};Cn&&(Vd=document.createElement("div").style,"AnimationEvent"in window||(delete At.animationend.animation,delete At.animationiteration.animation,delete At.animationstart.animation),"TransitionEvent"in window||delete At.transitionend.transition);function Ml(e){if(da[e])return da[e];if(!At[e])return e;var n=At[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Vd)return da[e]=n[t];return e}var Wd=Ml("animationend"),qd=Ml("animationiteration"),Qd=Ml("animationstart"),Kd=Ml("transitionend"),Gd=new Map,Ec="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function nt(e,n){Gd.set(e,n),St(n,[e])}for(var fa=0;fa<Ec.length;fa++){var ma=Ec[fa],zp=ma.toLowerCase(),Dp=ma[0].toUpperCase()+ma.slice(1);nt(zp,"on"+Dp)}nt(Wd,"onAnimationEnd");nt(qd,"onAnimationIteration");nt(Qd,"onAnimationStart");nt("dblclick","onDoubleClick");nt("focusin","onFocus");nt("focusout","onBlur");nt(Kd,"onTransitionEnd");Kt("onMouseEnter",["mouseout","mouseover"]);Kt("onMouseLeave",["mouseout","mouseover"]);Kt("onPointerEnter",["pointerout","pointerover"]);Kt("onPointerLeave",["pointerout","pointerover"]);St("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));St("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));St("onBeforeInput",["compositionend","keypress","textInput","paste"]);St("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));St("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));St("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fp=new Set("cancel close invalid load scroll toggle".split(" ").concat(Pr));function _c(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,zh(r,n,void 0,e),e.currentTarget=null}function Xd(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],l=r.event;r=r.listeners;e:{var a=void 0;if(n)for(var i=r.length-1;0<=i;i--){var o=r[i],c=o.instance,u=o.currentTarget;if(o=o.listener,c!==a&&l.isPropagationStopped())break e;_c(l,o,u),a=c}else for(i=0;i<r.length;i++){if(o=r[i],c=o.instance,u=o.currentTarget,o=o.listener,c!==a&&l.isPropagationStopped())break e;_c(l,o,u),a=c}}}if(tl)throw e=ei,tl=!1,ei=null,e}function Y(e,n){var t=n[ui];t===void 0&&(t=n[ui]=new Set);var r=e+"__bubble";t.has(r)||(Jd(n,e,2,!1),t.add(r))}function ha(e,n,t){var r=0;n&&(r|=4),Jd(t,e,r,n)}var Ps="_reactListening"+Math.random().toString(36).slice(2);function Gr(e){if(!e[Ps]){e[Ps]=!0,sd.forEach(function(t){t!=="selectionchange"&&(Fp.has(t)||ha(t,!1,e),ha(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ps]||(n[Ps]=!0,ha("selectionchange",!1,n))}}function Jd(e,n,t,r){switch(Ad(n)){case 1:var l=Yh;break;case 4:l=Zh;break;default:l=Zi}t=l.bind(null,n,t,e),l=void 0,!Za||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):l!==void 0?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function pa(e,n,t,r,l){var a=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var o=r.stateNode.containerInfo;if(o===l||o.nodeType===8&&o.parentNode===l)break;if(i===4)for(i=r.return;i!==null;){var c=i.tag;if((c===3||c===4)&&(c=i.stateNode.containerInfo,c===l||c.nodeType===8&&c.parentNode===l))return;i=i.return}for(;o!==null;){if(i=ot(o),i===null)return;if(c=i.tag,c===5||c===6){r=a=i;continue e}o=o.parentNode}}r=r.return}wd(function(){var u=a,f=Gi(t),d=[];e:{var p=Gd.get(e);if(p!==void 0){var x=no,y=e;switch(e){case"keypress":if(Bs(t)===0)break e;case"keydown":case"keyup":x=hp;break;case"focusin":y="focus",x=oa;break;case"focusout":y="blur",x=oa;break;case"beforeblur":case"afterblur":x=oa;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=pc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=tp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=gp;break;case Wd:case qd:case Qd:x=lp;break;case Kd:x=vp;break;case"scroll":x=ep;break;case"wheel":x=jp;break;case"copy":case"cut":case"paste":x=ip;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=gc}var v=(n&4)!==0,N=!v&&e==="scroll",m=v?p!==null?p+"Capture":null:p;v=[];for(var h=u,g;h!==null;){g=h;var b=g.stateNode;if(g.tag===5&&b!==null&&(g=b,m!==null&&(b=Hr(h,m),b!=null&&v.push(Xr(h,b,g)))),N)break;h=h.return}0<v.length&&(p=new x(p,y,null,t,f),d.push({event:p,listeners:v}))}}if(!(n&7)){e:{if(p=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",p&&t!==Ja&&(y=t.relatedTarget||t.fromElement)&&(ot(y)||y[Pn]))break e;if((x||p)&&(p=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,x?(y=t.relatedTarget||t.toElement,x=u,y=y?ot(y):null,y!==null&&(N=Et(y),y!==N||y.tag!==5&&y.tag!==6)&&(y=null)):(x=null,y=u),x!==y)){if(v=pc,b="onMouseLeave",m="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(v=gc,b="onPointerLeave",m="onPointerEnter",h="pointer"),N=x==null?p:Mt(x),g=y==null?p:Mt(y),p=new v(b,h+"leave",x,t,f),p.target=N,p.relatedTarget=g,b=null,ot(f)===u&&(v=new v(m,h+"enter",y,t,f),v.target=g,v.relatedTarget=N,b=v),N=b,x&&y)n:{for(v=x,m=y,h=0,g=v;g;g=Ct(g))h++;for(g=0,b=m;b;b=Ct(b))g++;for(;0<h-g;)v=Ct(v),h--;for(;0<g-h;)m=Ct(m),g--;for(;h--;){if(v===m||m!==null&&v===m.alternate)break n;v=Ct(v),m=Ct(m)}v=null}else v=null;x!==null&&Cc(d,p,x,v,!1),y!==null&&N!==null&&Cc(d,N,y,v,!0)}}e:{if(p=u?Mt(u):window,x=p.nodeName&&p.nodeName.toLowerCase(),x==="select"||x==="input"&&p.type==="file")var S=Cp;else if(wc(p))if(Ud)S=Lp;else{S=Rp;var k=Pp}else(x=p.nodeName)&&x.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(S=Op);if(S&&(S=S(e,u))){Id(d,S,t,f);break e}k&&k(e,p,u),e==="focusout"&&(k=p._wrapperState)&&k.controlled&&p.type==="number"&&qa(p,"number",p.value)}switch(k=u?Mt(u):window,e){case"focusin":(wc(k)||k.contentEditable==="true")&&(Tt=k,si=u,Ar=null);break;case"focusout":Ar=si=Tt=null;break;case"mousedown":li=!0;break;case"contextmenu":case"mouseup":case"dragend":li=!1,Sc(d,t,f);break;case"selectionchange":if(Mp)break;case"keydown":case"keyup":Sc(d,t,f)}var _;if(ro)e:{switch(e){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else Lt?Dd(e,t)&&(R="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(R="onCompositionStart");R&&(zd&&t.locale!=="ko"&&(Lt||R!=="onCompositionStart"?R==="onCompositionEnd"&&Lt&&(_=Md()):($n=f,eo="value"in $n?$n.value:$n.textContent,Lt=!0)),k=il(u,R),0<k.length&&(R=new xc(R,e,null,t,f),d.push({event:R,listeners:k}),_?R.data=_:(_=Fd(t),_!==null&&(R.data=_)))),(_=bp?kp(e,t):Sp(e,t))&&(u=il(u,"onBeforeInput"),0<u.length&&(f=new xc("onBeforeInput","beforeinput",null,t,f),d.push({event:f,listeners:u}),f.data=_))}Xd(d,n)})}function Xr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function il(e,n){for(var t=n+"Capture",r=[];e!==null;){var l=e,a=l.stateNode;l.tag===5&&a!==null&&(l=a,a=Hr(e,t),a!=null&&r.unshift(Xr(e,a,l)),a=Hr(e,n),a!=null&&r.push(Xr(e,a,l))),e=e.return}return r}function Ct(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Cc(e,n,t,r,l){for(var a=n._reactName,i=[];t!==null&&t!==r;){var o=t,c=o.alternate,u=o.stateNode;if(c!==null&&c===r)break;o.tag===5&&u!==null&&(o=u,l?(c=Hr(t,a),c!=null&&i.unshift(Xr(t,c,o))):l||(c=Hr(t,a),c!=null&&i.push(Xr(t,c,o)))),t=t.return}i.length!==0&&e.push({event:n,listeners:i})}var Ip=/\r\n?/g,Up=/\u0000|\uFFFD/g;function Pc(e){return(typeof e=="string"?e:""+e).replace(Ip,`
`).replace(Up,"")}function Rs(e,n,t){if(n=Pc(n),Pc(e)!==n&&t)throw Error(E(425))}function ol(){}var ai=null,ii=null;function oi(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ci=typeof setTimeout=="function"?setTimeout:void 0,$p=typeof clearTimeout=="function"?clearTimeout:void 0,Rc=typeof Promise=="function"?Promise:void 0,Bp=typeof queueMicrotask=="function"?queueMicrotask:typeof Rc<"u"?function(e){return Rc.resolve(null).then(e).catch(Hp)}:ci;function Hp(e){setTimeout(function(){throw e})}function xa(e,n){var t=n,r=0;do{var l=t.nextSibling;if(e.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(r===0){e.removeChild(l),qr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=l}while(t);qr(n)}function Qn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function Oc(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var lr=Math.random().toString(36).slice(2),hn="__reactFiber$"+lr,Jr="__reactProps$"+lr,Pn="__reactContainer$"+lr,ui="__reactEvents$"+lr,Vp="__reactListeners$"+lr,Wp="__reactHandles$"+lr;function ot(e){var n=e[hn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Pn]||t[hn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Oc(e);e!==null;){if(t=e[hn])return t;e=Oc(e)}return n}e=t,t=e.parentNode}return null}function fs(e){return e=e[hn]||e[Pn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Mt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(E(33))}function zl(e){return e[Jr]||null}var di=[],zt=-1;function tt(e){return{current:e}}function Z(e){0>zt||(e.current=di[zt],di[zt]=null,zt--)}function X(e,n){zt++,di[zt]=e.current,e.current=n}var et={},ke=tt(et),Te=tt(!1),gt=et;function Gt(e,n){var t=e.type.contextTypes;if(!t)return et;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var l={},a;for(a in t)l[a]=n[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=l),l}function Ae(e){return e=e.childContextTypes,e!=null}function cl(){Z(Te),Z(ke)}function Lc(e,n,t){if(ke.current!==et)throw Error(E(168));X(ke,n),X(Te,t)}function Yd(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var l in r)if(!(l in n))throw Error(E(108,Ph(e)||"Unknown",l));return se({},t,r)}function ul(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||et,gt=ke.current,X(ke,e),X(Te,Te.current),!0}function Tc(e,n,t){var r=e.stateNode;if(!r)throw Error(E(169));t?(e=Yd(e,n,gt),r.__reactInternalMemoizedMergedChildContext=e,Z(Te),Z(ke),X(ke,e)):Z(Te),X(Te,t)}var bn=null,Dl=!1,ga=!1;function Zd(e){bn===null?bn=[e]:bn.push(e)}function qp(e){Dl=!0,Zd(e)}function rt(){if(!ga&&bn!==null){ga=!0;var e=0,n=Q;try{var t=bn;for(Q=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}bn=null,Dl=!1}catch(l){throw bn!==null&&(bn=bn.slice(e+1)),kd(Xi,rt),l}finally{Q=n,ga=!1}}return null}var Dt=[],Ft=0,dl=null,fl=0,Qe=[],Ke=0,yt=null,kn=1,Sn="";function at(e,n){Dt[Ft++]=fl,Dt[Ft++]=dl,dl=e,fl=n}function ef(e,n,t){Qe[Ke++]=kn,Qe[Ke++]=Sn,Qe[Ke++]=yt,yt=e;var r=kn;e=Sn;var l=32-an(r)-1;r&=~(1<<l),t+=1;var a=32-an(n)+l;if(30<a){var i=l-l%5;a=(r&(1<<i)-1).toString(32),r>>=i,l-=i,kn=1<<32-an(n)+l|t<<l|r,Sn=a+e}else kn=1<<a|t<<l|r,Sn=e}function lo(e){e.return!==null&&(at(e,1),ef(e,1,0))}function ao(e){for(;e===dl;)dl=Dt[--Ft],Dt[Ft]=null,fl=Dt[--Ft],Dt[Ft]=null;for(;e===yt;)yt=Qe[--Ke],Qe[Ke]=null,Sn=Qe[--Ke],Qe[Ke]=null,kn=Qe[--Ke],Qe[Ke]=null}var $e=null,Ue=null,ne=!1,ln=null;function nf(e,n){var t=Ge(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function Ac(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,$e=e,Ue=Qn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,$e=e,Ue=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=yt!==null?{id:kn,overflow:Sn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Ge(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,$e=e,Ue=null,!0):!1;default:return!1}}function fi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function mi(e){if(ne){var n=Ue;if(n){var t=n;if(!Ac(e,n)){if(fi(e))throw Error(E(418));n=Qn(t.nextSibling);var r=$e;n&&Ac(e,n)?nf(r,t):(e.flags=e.flags&-4097|2,ne=!1,$e=e)}}else{if(fi(e))throw Error(E(418));e.flags=e.flags&-4097|2,ne=!1,$e=e}}}function Mc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;$e=e}function Os(e){if(e!==$e)return!1;if(!ne)return Mc(e),ne=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!oi(e.type,e.memoizedProps)),n&&(n=Ue)){if(fi(e))throw tf(),Error(E(418));for(;n;)nf(e,n),n=Qn(n.nextSibling)}if(Mc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){Ue=Qn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}Ue=null}}else Ue=$e?Qn(e.stateNode.nextSibling):null;return!0}function tf(){for(var e=Ue;e;)e=Qn(e.nextSibling)}function Xt(){Ue=$e=null,ne=!1}function io(e){ln===null?ln=[e]:ln.push(e)}var Qp=Tn.ReactCurrentBatchConfig;function yr(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(E(309));var r=t.stateNode}if(!r)throw Error(E(147,e));var l=r,a=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===a?n.ref:(n=function(i){var o=l.refs;i===null?delete o[a]:o[a]=i},n._stringRef=a,n)}if(typeof e!="string")throw Error(E(284));if(!t._owner)throw Error(E(290,e))}return e}function Ls(e,n){throw e=Object.prototype.toString.call(n),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function zc(e){var n=e._init;return n(e._payload)}function rf(e){function n(m,h){if(e){var g=m.deletions;g===null?(m.deletions=[h],m.flags|=16):g.push(h)}}function t(m,h){if(!e)return null;for(;h!==null;)n(m,h),h=h.sibling;return null}function r(m,h){for(m=new Map;h!==null;)h.key!==null?m.set(h.key,h):m.set(h.index,h),h=h.sibling;return m}function l(m,h){return m=Jn(m,h),m.index=0,m.sibling=null,m}function a(m,h,g){return m.index=g,e?(g=m.alternate,g!==null?(g=g.index,g<h?(m.flags|=2,h):g):(m.flags|=2,h)):(m.flags|=1048576,h)}function i(m){return e&&m.alternate===null&&(m.flags|=2),m}function o(m,h,g,b){return h===null||h.tag!==6?(h=ka(g,m.mode,b),h.return=m,h):(h=l(h,g),h.return=m,h)}function c(m,h,g,b){var S=g.type;return S===Ot?f(m,h,g.props.children,b,g.key):h!==null&&(h.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Dn&&zc(S)===h.type)?(b=l(h,g.props),b.ref=yr(m,h,g),b.return=m,b):(b=Gs(g.type,g.key,g.props,null,m.mode,b),b.ref=yr(m,h,g),b.return=m,b)}function u(m,h,g,b){return h===null||h.tag!==4||h.stateNode.containerInfo!==g.containerInfo||h.stateNode.implementation!==g.implementation?(h=Sa(g,m.mode,b),h.return=m,h):(h=l(h,g.children||[]),h.return=m,h)}function f(m,h,g,b,S){return h===null||h.tag!==7?(h=mt(g,m.mode,b,S),h.return=m,h):(h=l(h,g),h.return=m,h)}function d(m,h,g){if(typeof h=="string"&&h!==""||typeof h=="number")return h=ka(""+h,m.mode,g),h.return=m,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case js:return g=Gs(h.type,h.key,h.props,null,m.mode,g),g.ref=yr(m,null,h),g.return=m,g;case Rt:return h=Sa(h,m.mode,g),h.return=m,h;case Dn:var b=h._init;return d(m,b(h._payload),g)}if(_r(h)||mr(h))return h=mt(h,m.mode,g,null),h.return=m,h;Ls(m,h)}return null}function p(m,h,g,b){var S=h!==null?h.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return S!==null?null:o(m,h,""+g,b);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case js:return g.key===S?c(m,h,g,b):null;case Rt:return g.key===S?u(m,h,g,b):null;case Dn:return S=g._init,p(m,h,S(g._payload),b)}if(_r(g)||mr(g))return S!==null?null:f(m,h,g,b,null);Ls(m,g)}return null}function x(m,h,g,b,S){if(typeof b=="string"&&b!==""||typeof b=="number")return m=m.get(g)||null,o(h,m,""+b,S);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case js:return m=m.get(b.key===null?g:b.key)||null,c(h,m,b,S);case Rt:return m=m.get(b.key===null?g:b.key)||null,u(h,m,b,S);case Dn:var k=b._init;return x(m,h,g,k(b._payload),S)}if(_r(b)||mr(b))return m=m.get(g)||null,f(h,m,b,S,null);Ls(h,b)}return null}function y(m,h,g,b){for(var S=null,k=null,_=h,R=h=0,$=null;_!==null&&R<g.length;R++){_.index>R?($=_,_=null):$=_.sibling;var T=p(m,_,g[R],b);if(T===null){_===null&&(_=$);break}e&&_&&T.alternate===null&&n(m,_),h=a(T,h,R),k===null?S=T:k.sibling=T,k=T,_=$}if(R===g.length)return t(m,_),ne&&at(m,R),S;if(_===null){for(;R<g.length;R++)_=d(m,g[R],b),_!==null&&(h=a(_,h,R),k===null?S=_:k.sibling=_,k=_);return ne&&at(m,R),S}for(_=r(m,_);R<g.length;R++)$=x(_,m,R,g[R],b),$!==null&&(e&&$.alternate!==null&&_.delete($.key===null?R:$.key),h=a($,h,R),k===null?S=$:k.sibling=$,k=$);return e&&_.forEach(function(J){return n(m,J)}),ne&&at(m,R),S}function v(m,h,g,b){var S=mr(g);if(typeof S!="function")throw Error(E(150));if(g=S.call(g),g==null)throw Error(E(151));for(var k=S=null,_=h,R=h=0,$=null,T=g.next();_!==null&&!T.done;R++,T=g.next()){_.index>R?($=_,_=null):$=_.sibling;var J=p(m,_,T.value,b);if(J===null){_===null&&(_=$);break}e&&_&&J.alternate===null&&n(m,_),h=a(J,h,R),k===null?S=J:k.sibling=J,k=J,_=$}if(T.done)return t(m,_),ne&&at(m,R),S;if(_===null){for(;!T.done;R++,T=g.next())T=d(m,T.value,b),T!==null&&(h=a(T,h,R),k===null?S=T:k.sibling=T,k=T);return ne&&at(m,R),S}for(_=r(m,_);!T.done;R++,T=g.next())T=x(_,m,R,T.value,b),T!==null&&(e&&T.alternate!==null&&_.delete(T.key===null?R:T.key),h=a(T,h,R),k===null?S=T:k.sibling=T,k=T);return e&&_.forEach(function(qe){return n(m,qe)}),ne&&at(m,R),S}function N(m,h,g,b){if(typeof g=="object"&&g!==null&&g.type===Ot&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case js:e:{for(var S=g.key,k=h;k!==null;){if(k.key===S){if(S=g.type,S===Ot){if(k.tag===7){t(m,k.sibling),h=l(k,g.props.children),h.return=m,m=h;break e}}else if(k.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Dn&&zc(S)===k.type){t(m,k.sibling),h=l(k,g.props),h.ref=yr(m,k,g),h.return=m,m=h;break e}t(m,k);break}else n(m,k);k=k.sibling}g.type===Ot?(h=mt(g.props.children,m.mode,b,g.key),h.return=m,m=h):(b=Gs(g.type,g.key,g.props,null,m.mode,b),b.ref=yr(m,h,g),b.return=m,m=b)}return i(m);case Rt:e:{for(k=g.key;h!==null;){if(h.key===k)if(h.tag===4&&h.stateNode.containerInfo===g.containerInfo&&h.stateNode.implementation===g.implementation){t(m,h.sibling),h=l(h,g.children||[]),h.return=m,m=h;break e}else{t(m,h);break}else n(m,h);h=h.sibling}h=Sa(g,m.mode,b),h.return=m,m=h}return i(m);case Dn:return k=g._init,N(m,h,k(g._payload),b)}if(_r(g))return y(m,h,g,b);if(mr(g))return v(m,h,g,b);Ls(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,h!==null&&h.tag===6?(t(m,h.sibling),h=l(h,g),h.return=m,m=h):(t(m,h),h=ka(g,m.mode,b),h.return=m,m=h),i(m)):t(m,h)}return N}var Jt=rf(!0),sf=rf(!1),ml=tt(null),hl=null,It=null,oo=null;function co(){oo=It=hl=null}function uo(e){var n=ml.current;Z(ml),e._currentValue=n}function hi(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function qt(e,n){hl=e,oo=It=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(Le=!0),e.firstContext=null)}function Ye(e){var n=e._currentValue;if(oo!==e)if(e={context:e,memoizedValue:n,next:null},It===null){if(hl===null)throw Error(E(308));It=e,hl.dependencies={lanes:0,firstContext:e}}else It=It.next=e;return n}var ct=null;function fo(e){ct===null?ct=[e]:ct.push(e)}function lf(e,n,t,r){var l=n.interleaved;return l===null?(t.next=t,fo(n)):(t.next=l.next,l.next=t),n.interleaved=t,Rn(e,r)}function Rn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Fn=!1;function mo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function af(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function En(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Kn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,Rn(e,t)}return l=r.interleaved,l===null?(n.next=n,fo(r)):(n.next=l.next,l.next=n),r.interleaved=n,Rn(e,t)}function Hs(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Ji(e,t)}}function Dc(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var l=null,a=null;if(t=t.firstBaseUpdate,t!==null){do{var i={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};a===null?l=a=i:a=a.next=i,t=t.next}while(t!==null);a===null?l=a=n:a=a.next=n}else l=a=n;t={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function pl(e,n,t,r){var l=e.updateQueue;Fn=!1;var a=l.firstBaseUpdate,i=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var c=o,u=c.next;c.next=null,i===null?a=u:i.next=u,i=c;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==i&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=c))}if(a!==null){var d=l.baseState;i=0,f=u=c=null,o=a;do{var p=o.lane,x=o.eventTime;if((r&p)===p){f!==null&&(f=f.next={eventTime:x,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var y=e,v=o;switch(p=n,x=t,v.tag){case 1:if(y=v.payload,typeof y=="function"){d=y.call(x,d,p);break e}d=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=v.payload,p=typeof y=="function"?y.call(x,d,p):y,p==null)break e;d=se({},d,p);break e;case 2:Fn=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,p=l.effects,p===null?l.effects=[o]:p.push(o))}else x={eventTime:x,lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=x,c=d):f=f.next=x,i|=p;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;p=o,o=p.next,p.next=null,l.lastBaseUpdate=p,l.shared.pending=null}}while(!0);if(f===null&&(c=d),l.baseState=c,l.firstBaseUpdate=u,l.lastBaseUpdate=f,n=l.shared.interleaved,n!==null){l=n;do i|=l.lane,l=l.next;while(l!==n)}else a===null&&(l.shared.lanes=0);wt|=i,e.lanes=i,e.memoizedState=d}}function Fc(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],l=r.callback;if(l!==null){if(r.callback=null,r=t,typeof l!="function")throw Error(E(191,l));l.call(r)}}}var ms={},xn=tt(ms),Yr=tt(ms),Zr=tt(ms);function ut(e){if(e===ms)throw Error(E(174));return e}function ho(e,n){switch(X(Zr,n),X(Yr,e),X(xn,ms),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Ka(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Ka(n,e)}Z(xn),X(xn,n)}function Yt(){Z(xn),Z(Yr),Z(Zr)}function of(e){ut(Zr.current);var n=ut(xn.current),t=Ka(n,e.type);n!==t&&(X(Yr,e),X(xn,t))}function po(e){Yr.current===e&&(Z(xn),Z(Yr))}var te=tt(0);function xl(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ya=[];function xo(){for(var e=0;e<ya.length;e++)ya[e]._workInProgressVersionPrimary=null;ya.length=0}var Vs=Tn.ReactCurrentDispatcher,va=Tn.ReactCurrentBatchConfig,vt=0,re=null,ue=null,fe=null,gl=!1,Mr=!1,es=0,Kp=0;function ve(){throw Error(E(321))}function go(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!cn(e[t],n[t]))return!1;return!0}function yo(e,n,t,r,l,a){if(vt=a,re=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Vs.current=e===null||e.memoizedState===null?Yp:Zp,e=t(r,l),Mr){a=0;do{if(Mr=!1,es=0,25<=a)throw Error(E(301));a+=1,fe=ue=null,n.updateQueue=null,Vs.current=ex,e=t(r,l)}while(Mr)}if(Vs.current=yl,n=ue!==null&&ue.next!==null,vt=0,fe=ue=re=null,gl=!1,n)throw Error(E(300));return e}function vo(){var e=es!==0;return es=0,e}function mn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fe===null?re.memoizedState=fe=e:fe=fe.next=e,fe}function Ze(){if(ue===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=ue.next;var n=fe===null?re.memoizedState:fe.next;if(n!==null)fe=n,ue=e;else{if(e===null)throw Error(E(310));ue=e,e={memoizedState:ue.memoizedState,baseState:ue.baseState,baseQueue:ue.baseQueue,queue:ue.queue,next:null},fe===null?re.memoizedState=fe=e:fe=fe.next=e}return fe}function ns(e,n){return typeof n=="function"?n(e):n}function wa(e){var n=Ze(),t=n.queue;if(t===null)throw Error(E(311));t.lastRenderedReducer=e;var r=ue,l=r.baseQueue,a=t.pending;if(a!==null){if(l!==null){var i=l.next;l.next=a.next,a.next=i}r.baseQueue=l=a,t.pending=null}if(l!==null){a=l.next,r=r.baseState;var o=i=null,c=null,u=a;do{var f=u.lane;if((vt&f)===f)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var d={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(o=c=d,i=r):c=c.next=d,re.lanes|=f,wt|=f}u=u.next}while(u!==null&&u!==a);c===null?i=r:c.next=o,cn(r,n.memoizedState)||(Le=!0),n.memoizedState=r,n.baseState=i,n.baseQueue=c,t.lastRenderedState=r}if(e=t.interleaved,e!==null){l=e;do a=l.lane,re.lanes|=a,wt|=a,l=l.next;while(l!==e)}else l===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function ja(e){var n=Ze(),t=n.queue;if(t===null)throw Error(E(311));t.lastRenderedReducer=e;var r=t.dispatch,l=t.pending,a=n.memoizedState;if(l!==null){t.pending=null;var i=l=l.next;do a=e(a,i.action),i=i.next;while(i!==l);cn(a,n.memoizedState)||(Le=!0),n.memoizedState=a,n.baseQueue===null&&(n.baseState=a),t.lastRenderedState=a}return[a,r]}function cf(){}function uf(e,n){var t=re,r=Ze(),l=n(),a=!cn(r.memoizedState,l);if(a&&(r.memoizedState=l,Le=!0),r=r.queue,wo(mf.bind(null,t,r,e),[e]),r.getSnapshot!==n||a||fe!==null&&fe.memoizedState.tag&1){if(t.flags|=2048,ts(9,ff.bind(null,t,r,l,n),void 0,null),me===null)throw Error(E(349));vt&30||df(t,n,l)}return l}function df(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=re.updateQueue,n===null?(n={lastEffect:null,stores:null},re.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function ff(e,n,t,r){n.value=t,n.getSnapshot=r,hf(n)&&pf(e)}function mf(e,n,t){return t(function(){hf(n)&&pf(e)})}function hf(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!cn(e,t)}catch{return!0}}function pf(e){var n=Rn(e,1);n!==null&&on(n,e,1,-1)}function Ic(e){var n=mn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:e},n.queue=e,e=e.dispatch=Jp.bind(null,re,e),[n.memoizedState,e]}function ts(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=re.updateQueue,n===null?(n={lastEffect:null,stores:null},re.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function xf(){return Ze().memoizedState}function Ws(e,n,t,r){var l=mn();re.flags|=e,l.memoizedState=ts(1|n,t,void 0,r===void 0?null:r)}function Fl(e,n,t,r){var l=Ze();r=r===void 0?null:r;var a=void 0;if(ue!==null){var i=ue.memoizedState;if(a=i.destroy,r!==null&&go(r,i.deps)){l.memoizedState=ts(n,t,a,r);return}}re.flags|=e,l.memoizedState=ts(1|n,t,a,r)}function Uc(e,n){return Ws(8390656,8,e,n)}function wo(e,n){return Fl(2048,8,e,n)}function gf(e,n){return Fl(4,2,e,n)}function yf(e,n){return Fl(4,4,e,n)}function vf(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function wf(e,n,t){return t=t!=null?t.concat([e]):null,Fl(4,4,vf.bind(null,n,e),t)}function jo(){}function jf(e,n){var t=Ze();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&go(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function Nf(e,n){var t=Ze();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&go(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function bf(e,n,t){return vt&21?(cn(t,n)||(t=_d(),re.lanes|=t,wt|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,Le=!0),e.memoizedState=t)}function Gp(e,n){var t=Q;Q=t!==0&&4>t?t:4,e(!0);var r=va.transition;va.transition={};try{e(!1),n()}finally{Q=t,va.transition=r}}function kf(){return Ze().memoizedState}function Xp(e,n,t){var r=Xn(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Sf(e))Ef(n,t);else if(t=lf(e,n,t,r),t!==null){var l=_e();on(t,e,r,l),_f(t,n,r)}}function Jp(e,n,t){var r=Xn(e),l={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Sf(e))Ef(n,l);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=n.lastRenderedReducer,a!==null))try{var i=n.lastRenderedState,o=a(i,t);if(l.hasEagerState=!0,l.eagerState=o,cn(o,i)){var c=n.interleaved;c===null?(l.next=l,fo(n)):(l.next=c.next,c.next=l),n.interleaved=l;return}}catch{}finally{}t=lf(e,n,l,r),t!==null&&(l=_e(),on(t,e,r,l),_f(t,n,r))}}function Sf(e){var n=e.alternate;return e===re||n!==null&&n===re}function Ef(e,n){Mr=gl=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function _f(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Ji(e,t)}}var yl={readContext:Ye,useCallback:ve,useContext:ve,useEffect:ve,useImperativeHandle:ve,useInsertionEffect:ve,useLayoutEffect:ve,useMemo:ve,useReducer:ve,useRef:ve,useState:ve,useDebugValue:ve,useDeferredValue:ve,useTransition:ve,useMutableSource:ve,useSyncExternalStore:ve,useId:ve,unstable_isNewReconciler:!1},Yp={readContext:Ye,useCallback:function(e,n){return mn().memoizedState=[e,n===void 0?null:n],e},useContext:Ye,useEffect:Uc,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Ws(4194308,4,vf.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Ws(4194308,4,e,n)},useInsertionEffect:function(e,n){return Ws(4,2,e,n)},useMemo:function(e,n){var t=mn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=mn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Xp.bind(null,re,e),[r.memoizedState,e]},useRef:function(e){var n=mn();return e={current:e},n.memoizedState=e},useState:Ic,useDebugValue:jo,useDeferredValue:function(e){return mn().memoizedState=e},useTransition:function(){var e=Ic(!1),n=e[0];return e=Gp.bind(null,e[1]),mn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=re,l=mn();if(ne){if(t===void 0)throw Error(E(407));t=t()}else{if(t=n(),me===null)throw Error(E(349));vt&30||df(r,n,t)}l.memoizedState=t;var a={value:t,getSnapshot:n};return l.queue=a,Uc(mf.bind(null,r,a,e),[e]),r.flags|=2048,ts(9,ff.bind(null,r,a,t,n),void 0,null),t},useId:function(){var e=mn(),n=me.identifierPrefix;if(ne){var t=Sn,r=kn;t=(r&~(1<<32-an(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=es++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Kp++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Zp={readContext:Ye,useCallback:jf,useContext:Ye,useEffect:wo,useImperativeHandle:wf,useInsertionEffect:gf,useLayoutEffect:yf,useMemo:Nf,useReducer:wa,useRef:xf,useState:function(){return wa(ns)},useDebugValue:jo,useDeferredValue:function(e){var n=Ze();return bf(n,ue.memoizedState,e)},useTransition:function(){var e=wa(ns)[0],n=Ze().memoizedState;return[e,n]},useMutableSource:cf,useSyncExternalStore:uf,useId:kf,unstable_isNewReconciler:!1},ex={readContext:Ye,useCallback:jf,useContext:Ye,useEffect:wo,useImperativeHandle:wf,useInsertionEffect:gf,useLayoutEffect:yf,useMemo:Nf,useReducer:ja,useRef:xf,useState:function(){return ja(ns)},useDebugValue:jo,useDeferredValue:function(e){var n=Ze();return ue===null?n.memoizedState=e:bf(n,ue.memoizedState,e)},useTransition:function(){var e=ja(ns)[0],n=Ze().memoizedState;return[e,n]},useMutableSource:cf,useSyncExternalStore:uf,useId:kf,unstable_isNewReconciler:!1};function rn(e,n){if(e&&e.defaultProps){n=se({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function pi(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:se({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Il={isMounted:function(e){return(e=e._reactInternals)?Et(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=_e(),l=Xn(e),a=En(r,l);a.payload=n,t!=null&&(a.callback=t),n=Kn(e,a,l),n!==null&&(on(n,e,l,r),Hs(n,e,l))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=_e(),l=Xn(e),a=En(r,l);a.tag=1,a.payload=n,t!=null&&(a.callback=t),n=Kn(e,a,l),n!==null&&(on(n,e,l,r),Hs(n,e,l))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=_e(),r=Xn(e),l=En(t,r);l.tag=2,n!=null&&(l.callback=n),n=Kn(e,l,r),n!==null&&(on(n,e,r,t),Hs(n,e,r))}};function $c(e,n,t,r,l,a,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,i):n.prototype&&n.prototype.isPureReactComponent?!Kr(t,r)||!Kr(l,a):!0}function Cf(e,n,t){var r=!1,l=et,a=n.contextType;return typeof a=="object"&&a!==null?a=Ye(a):(l=Ae(n)?gt:ke.current,r=n.contextTypes,a=(r=r!=null)?Gt(e,l):et),n=new n(t,a),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Il,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=a),n}function Bc(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Il.enqueueReplaceState(n,n.state,null)}function xi(e,n,t,r){var l=e.stateNode;l.props=t,l.state=e.memoizedState,l.refs={},mo(e);var a=n.contextType;typeof a=="object"&&a!==null?l.context=Ye(a):(a=Ae(n)?gt:ke.current,l.context=Gt(e,a)),l.state=e.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(pi(e,n,a,t),l.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(n=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),n!==l.state&&Il.enqueueReplaceState(l,l.state,null),pl(e,t,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Zt(e,n){try{var t="",r=n;do t+=Ch(r),r=r.return;while(r);var l=t}catch(a){l=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:n,stack:l,digest:null}}function Na(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function gi(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var nx=typeof WeakMap=="function"?WeakMap:Map;function Pf(e,n,t){t=En(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){wl||(wl=!0,_i=r),gi(e,n)},t}function Rf(e,n,t){t=En(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=n.value;t.payload=function(){return r(l)},t.callback=function(){gi(e,n)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(t.callback=function(){gi(e,n),typeof r!="function"&&(Gn===null?Gn=new Set([this]):Gn.add(this));var i=n.stack;this.componentDidCatch(n.value,{componentStack:i!==null?i:""})}),t}function Hc(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new nx;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(t)||(l.add(t),e=px.bind(null,e,n,t),n.then(e,e))}function Vc(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Wc(e,n,t,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=En(-1,1),n.tag=2,Kn(t,n,1))),t.lanes|=1),e)}var tx=Tn.ReactCurrentOwner,Le=!1;function Ee(e,n,t,r){n.child=e===null?sf(n,null,t,r):Jt(n,e.child,t,r)}function qc(e,n,t,r,l){t=t.render;var a=n.ref;return qt(n,l),r=yo(e,n,t,r,a,l),t=vo(),e!==null&&!Le?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,On(e,n,l)):(ne&&t&&lo(n),n.flags|=1,Ee(e,n,r,l),n.child)}function Qc(e,n,t,r,l){if(e===null){var a=t.type;return typeof a=="function"&&!Po(a)&&a.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=a,Of(e,n,a,r,l)):(e=Gs(t.type,null,r,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(a=e.child,!(e.lanes&l)){var i=a.memoizedProps;if(t=t.compare,t=t!==null?t:Kr,t(i,r)&&e.ref===n.ref)return On(e,n,l)}return n.flags|=1,e=Jn(a,r),e.ref=n.ref,e.return=n,n.child=e}function Of(e,n,t,r,l){if(e!==null){var a=e.memoizedProps;if(Kr(a,r)&&e.ref===n.ref)if(Le=!1,n.pendingProps=r=a,(e.lanes&l)!==0)e.flags&131072&&(Le=!0);else return n.lanes=e.lanes,On(e,n,l)}return yi(e,n,t,r,l)}function Lf(e,n,t){var r=n.pendingProps,l=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},X($t,Ie),Ie|=t;else{if(!(t&1073741824))return e=a!==null?a.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,X($t,Ie),Ie|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:t,X($t,Ie),Ie|=r}else a!==null?(r=a.baseLanes|t,n.memoizedState=null):r=t,X($t,Ie),Ie|=r;return Ee(e,n,l,t),n.child}function Tf(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function yi(e,n,t,r,l){var a=Ae(t)?gt:ke.current;return a=Gt(n,a),qt(n,l),t=yo(e,n,t,r,a,l),r=vo(),e!==null&&!Le?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,On(e,n,l)):(ne&&r&&lo(n),n.flags|=1,Ee(e,n,t,l),n.child)}function Kc(e,n,t,r,l){if(Ae(t)){var a=!0;ul(n)}else a=!1;if(qt(n,l),n.stateNode===null)qs(e,n),Cf(n,t,r),xi(n,t,r,l),r=!0;else if(e===null){var i=n.stateNode,o=n.memoizedProps;i.props=o;var c=i.context,u=t.contextType;typeof u=="object"&&u!==null?u=Ye(u):(u=Ae(t)?gt:ke.current,u=Gt(n,u));var f=t.getDerivedStateFromProps,d=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function";d||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==r||c!==u)&&Bc(n,i,r,u),Fn=!1;var p=n.memoizedState;i.state=p,pl(n,r,i,l),c=n.memoizedState,o!==r||p!==c||Te.current||Fn?(typeof f=="function"&&(pi(n,t,f,r),c=n.memoizedState),(o=Fn||$c(n,t,o,r,p,c,u))?(d||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=c),i.props=r,i.state=c,i.context=u,r=o):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{i=n.stateNode,af(e,n),o=n.memoizedProps,u=n.type===n.elementType?o:rn(n.type,o),i.props=u,d=n.pendingProps,p=i.context,c=t.contextType,typeof c=="object"&&c!==null?c=Ye(c):(c=Ae(t)?gt:ke.current,c=Gt(n,c));var x=t.getDerivedStateFromProps;(f=typeof x=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==d||p!==c)&&Bc(n,i,r,c),Fn=!1,p=n.memoizedState,i.state=p,pl(n,r,i,l);var y=n.memoizedState;o!==d||p!==y||Te.current||Fn?(typeof x=="function"&&(pi(n,t,x,r),y=n.memoizedState),(u=Fn||$c(n,t,u,r,p,y,c)||!1)?(f||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,y,c),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,y,c)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=y),i.props=r,i.state=y,i.context=c,r=u):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),r=!1)}return vi(e,n,t,r,a,l)}function vi(e,n,t,r,l,a){Tf(e,n);var i=(n.flags&128)!==0;if(!r&&!i)return l&&Tc(n,t,!1),On(e,n,a);r=n.stateNode,tx.current=n;var o=i&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&i?(n.child=Jt(n,e.child,null,a),n.child=Jt(n,null,o,a)):Ee(e,n,o,a),n.memoizedState=r.state,l&&Tc(n,t,!0),n.child}function Af(e){var n=e.stateNode;n.pendingContext?Lc(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Lc(e,n.context,!1),ho(e,n.containerInfo)}function Gc(e,n,t,r,l){return Xt(),io(l),n.flags|=256,Ee(e,n,t,r),n.child}var wi={dehydrated:null,treeContext:null,retryLane:0};function ji(e){return{baseLanes:e,cachePool:null,transitions:null}}function Mf(e,n,t){var r=n.pendingProps,l=te.current,a=!1,i=(n.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:(l&2)!==0),o?(a=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),X(te,l&1),e===null)return mi(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(i=r.children,e=r.fallback,a?(r=n.mode,a=n.child,i={mode:"hidden",children:i},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=i):a=Bl(i,r,0,null),e=mt(e,r,t,null),a.return=n,e.return=n,a.sibling=e,n.child=a,n.child.memoizedState=ji(t),n.memoizedState=wi,e):No(n,i));if(l=e.memoizedState,l!==null&&(o=l.dehydrated,o!==null))return rx(e,n,i,r,o,l,t);if(a){a=r.fallback,i=n.mode,l=e.child,o=l.sibling;var c={mode:"hidden",children:r.children};return!(i&1)&&n.child!==l?(r=n.child,r.childLanes=0,r.pendingProps=c,n.deletions=null):(r=Jn(l,c),r.subtreeFlags=l.subtreeFlags&14680064),o!==null?a=Jn(o,a):(a=mt(a,i,t,null),a.flags|=2),a.return=n,r.return=n,r.sibling=a,n.child=r,r=a,a=n.child,i=e.child.memoizedState,i=i===null?ji(t):{baseLanes:i.baseLanes|t,cachePool:null,transitions:i.transitions},a.memoizedState=i,a.childLanes=e.childLanes&~t,n.memoizedState=wi,r}return a=e.child,e=a.sibling,r=Jn(a,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function No(e,n){return n=Bl({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Ts(e,n,t,r){return r!==null&&io(r),Jt(n,e.child,null,t),e=No(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function rx(e,n,t,r,l,a,i){if(t)return n.flags&256?(n.flags&=-257,r=Na(Error(E(422))),Ts(e,n,i,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(a=r.fallback,l=n.mode,r=Bl({mode:"visible",children:r.children},l,0,null),a=mt(a,l,i,null),a.flags|=2,r.return=n,a.return=n,r.sibling=a,n.child=r,n.mode&1&&Jt(n,e.child,null,i),n.child.memoizedState=ji(i),n.memoizedState=wi,a);if(!(n.mode&1))return Ts(e,n,i,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var o=r.dgst;return r=o,a=Error(E(419)),r=Na(a,r,void 0),Ts(e,n,i,r)}if(o=(i&e.childLanes)!==0,Le||o){if(r=me,r!==null){switch(i&-i){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|i)?0:l,l!==0&&l!==a.retryLane&&(a.retryLane=l,Rn(e,l),on(r,e,l,-1))}return Co(),r=Na(Error(E(421))),Ts(e,n,i,r)}return l.data==="$?"?(n.flags|=128,n.child=e.child,n=xx.bind(null,e),l._reactRetry=n,null):(e=a.treeContext,Ue=Qn(l.nextSibling),$e=n,ne=!0,ln=null,e!==null&&(Qe[Ke++]=kn,Qe[Ke++]=Sn,Qe[Ke++]=yt,kn=e.id,Sn=e.overflow,yt=n),n=No(n,r.children),n.flags|=4096,n)}function Xc(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),hi(e.return,n,t)}function ba(e,n,t,r,l){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:l}:(a.isBackwards=n,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=t,a.tailMode=l)}function zf(e,n,t){var r=n.pendingProps,l=r.revealOrder,a=r.tail;if(Ee(e,n,r.children,t),r=te.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Xc(e,t,n);else if(e.tag===19)Xc(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(X(te,r),!(n.mode&1))n.memoizedState=null;else switch(l){case"forwards":for(t=n.child,l=null;t!==null;)e=t.alternate,e!==null&&xl(e)===null&&(l=t),t=t.sibling;t=l,t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null),ba(n,!1,l,t,a);break;case"backwards":for(t=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&xl(e)===null){n.child=l;break}e=l.sibling,l.sibling=t,t=l,l=e}ba(n,!0,t,null,a);break;case"together":ba(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function qs(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function On(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),wt|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(E(153));if(n.child!==null){for(e=n.child,t=Jn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Jn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function sx(e,n,t){switch(n.tag){case 3:Af(n),Xt();break;case 5:of(n);break;case 1:Ae(n.type)&&ul(n);break;case 4:ho(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,l=n.memoizedProps.value;X(ml,r._currentValue),r._currentValue=l;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(X(te,te.current&1),n.flags|=128,null):t&n.child.childLanes?Mf(e,n,t):(X(te,te.current&1),e=On(e,n,t),e!==null?e.sibling:null);X(te,te.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return zf(e,n,t);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),X(te,te.current),r)break;return null;case 22:case 23:return n.lanes=0,Lf(e,n,t)}return On(e,n,t)}var Df,Ni,Ff,If;Df=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Ni=function(){};Ff=function(e,n,t,r){var l=e.memoizedProps;if(l!==r){e=n.stateNode,ut(xn.current);var a=null;switch(t){case"input":l=Va(e,l),r=Va(e,r),a=[];break;case"select":l=se({},l,{value:void 0}),r=se({},r,{value:void 0}),a=[];break;case"textarea":l=Qa(e,l),r=Qa(e,r),a=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ol)}Ga(t,r);var i;t=null;for(u in l)if(!r.hasOwnProperty(u)&&l.hasOwnProperty(u)&&l[u]!=null)if(u==="style"){var o=l[u];for(i in o)o.hasOwnProperty(i)&&(t||(t={}),t[i]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&($r.hasOwnProperty(u)?a||(a=[]):(a=a||[]).push(u,null));for(u in r){var c=r[u];if(o=l!=null?l[u]:void 0,r.hasOwnProperty(u)&&c!==o&&(c!=null||o!=null))if(u==="style")if(o){for(i in o)!o.hasOwnProperty(i)||c&&c.hasOwnProperty(i)||(t||(t={}),t[i]="");for(i in c)c.hasOwnProperty(i)&&o[i]!==c[i]&&(t||(t={}),t[i]=c[i])}else t||(a||(a=[]),a.push(u,t)),t=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(a=a||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(a=a||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&($r.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&Y("scroll",e),a||o===c||(a=[])):(a=a||[]).push(u,c))}t&&(a=a||[]).push("style",t);var u=a;(n.updateQueue=u)&&(n.flags|=4)}};If=function(e,n,t,r){t!==r&&(n.flags|=4)};function vr(e,n){if(!ne)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function we(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function lx(e,n,t){var r=n.pendingProps;switch(ao(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return we(n),null;case 1:return Ae(n.type)&&cl(),we(n),null;case 3:return r=n.stateNode,Yt(),Z(Te),Z(ke),xo(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Os(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,ln!==null&&(Ri(ln),ln=null))),Ni(e,n),we(n),null;case 5:po(n);var l=ut(Zr.current);if(t=n.type,e!==null&&n.stateNode!=null)Ff(e,n,t,r,l),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(E(166));return we(n),null}if(e=ut(xn.current),Os(n)){r=n.stateNode,t=n.type;var a=n.memoizedProps;switch(r[hn]=n,r[Jr]=a,e=(n.mode&1)!==0,t){case"dialog":Y("cancel",r),Y("close",r);break;case"iframe":case"object":case"embed":Y("load",r);break;case"video":case"audio":for(l=0;l<Pr.length;l++)Y(Pr[l],r);break;case"source":Y("error",r);break;case"img":case"image":case"link":Y("error",r),Y("load",r);break;case"details":Y("toggle",r);break;case"input":lc(r,a),Y("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},Y("invalid",r);break;case"textarea":ic(r,a),Y("invalid",r)}Ga(t,a),l=null;for(var i in a)if(a.hasOwnProperty(i)){var o=a[i];i==="children"?typeof o=="string"?r.textContent!==o&&(a.suppressHydrationWarning!==!0&&Rs(r.textContent,o,e),l=["children",o]):typeof o=="number"&&r.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&Rs(r.textContent,o,e),l=["children",""+o]):$r.hasOwnProperty(i)&&o!=null&&i==="onScroll"&&Y("scroll",r)}switch(t){case"input":Ns(r),ac(r,a,!0);break;case"textarea":Ns(r),oc(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=ol)}r=l,n.updateQueue=r,r!==null&&(n.flags|=4)}else{i=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=fd(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(t,{is:r.is}):(e=i.createElement(t),t==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,t),e[hn]=n,e[Jr]=r,Df(e,n,!1,!1),n.stateNode=e;e:{switch(i=Xa(t,r),t){case"dialog":Y("cancel",e),Y("close",e),l=r;break;case"iframe":case"object":case"embed":Y("load",e),l=r;break;case"video":case"audio":for(l=0;l<Pr.length;l++)Y(Pr[l],e);l=r;break;case"source":Y("error",e),l=r;break;case"img":case"image":case"link":Y("error",e),Y("load",e),l=r;break;case"details":Y("toggle",e),l=r;break;case"input":lc(e,r),l=Va(e,r),Y("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=se({},r,{value:void 0}),Y("invalid",e);break;case"textarea":ic(e,r),l=Qa(e,r),Y("invalid",e);break;default:l=r}Ga(t,l),o=l;for(a in o)if(o.hasOwnProperty(a)){var c=o[a];a==="style"?pd(e,c):a==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&md(e,c)):a==="children"?typeof c=="string"?(t!=="textarea"||c!=="")&&Br(e,c):typeof c=="number"&&Br(e,""+c):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&($r.hasOwnProperty(a)?c!=null&&a==="onScroll"&&Y("scroll",e):c!=null&&Wi(e,a,c,i))}switch(t){case"input":Ns(e),ac(e,r,!1);break;case"textarea":Ns(e),oc(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Zn(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?Bt(e,!!r.multiple,a,!1):r.defaultValue!=null&&Bt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=ol)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return we(n),null;case 6:if(e&&n.stateNode!=null)If(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(E(166));if(t=ut(Zr.current),ut(xn.current),Os(n)){if(r=n.stateNode,t=n.memoizedProps,r[hn]=n,(a=r.nodeValue!==t)&&(e=$e,e!==null))switch(e.tag){case 3:Rs(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Rs(r.nodeValue,t,(e.mode&1)!==0)}a&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[hn]=n,n.stateNode=r}return we(n),null;case 13:if(Z(te),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ne&&Ue!==null&&n.mode&1&&!(n.flags&128))tf(),Xt(),n.flags|=98560,a=!1;else if(a=Os(n),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(E(318));if(a=n.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(E(317));a[hn]=n}else Xt(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;we(n),a=!1}else ln!==null&&(Ri(ln),ln=null),a=!0;if(!a)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||te.current&1?de===0&&(de=3):Co())),n.updateQueue!==null&&(n.flags|=4),we(n),null);case 4:return Yt(),Ni(e,n),e===null&&Gr(n.stateNode.containerInfo),we(n),null;case 10:return uo(n.type._context),we(n),null;case 17:return Ae(n.type)&&cl(),we(n),null;case 19:if(Z(te),a=n.memoizedState,a===null)return we(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)vr(a,!1);else{if(de!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=xl(e),i!==null){for(n.flags|=128,vr(a,!1),r=i.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)a=t,e=r,a.flags&=14680066,i=a.alternate,i===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,a.type=i.type,e=i.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return X(te,te.current&1|2),n.child}e=e.sibling}a.tail!==null&&ie()>er&&(n.flags|=128,r=!0,vr(a,!1),n.lanes=4194304)}else{if(!r)if(e=xl(i),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),vr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!ne)return we(n),null}else 2*ie()-a.renderingStartTime>er&&t!==1073741824&&(n.flags|=128,r=!0,vr(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(t=a.last,t!==null?t.sibling=i:n.child=i,a.last=i)}return a.tail!==null?(n=a.tail,a.rendering=n,a.tail=n.sibling,a.renderingStartTime=ie(),n.sibling=null,t=te.current,X(te,r?t&1|2:t&1),n):(we(n),null);case 22:case 23:return _o(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?Ie&1073741824&&(we(n),n.subtreeFlags&6&&(n.flags|=8192)):we(n),null;case 24:return null;case 25:return null}throw Error(E(156,n.tag))}function ax(e,n){switch(ao(n),n.tag){case 1:return Ae(n.type)&&cl(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Yt(),Z(Te),Z(ke),xo(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return po(n),null;case 13:if(Z(te),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(E(340));Xt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Z(te),null;case 4:return Yt(),null;case 10:return uo(n.type._context),null;case 22:case 23:return _o(),null;case 24:return null;default:return null}}var As=!1,Ne=!1,ix=typeof WeakSet=="function"?WeakSet:Set,L=null;function Ut(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){ae(e,n,r)}else t.current=null}function bi(e,n,t){try{t()}catch(r){ae(e,n,r)}}var Jc=!1;function ox(e,n){if(ai=ll,e=Hd(),so(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var l=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{t.nodeType,a.nodeType}catch{t=null;break e}var i=0,o=-1,c=-1,u=0,f=0,d=e,p=null;n:for(;;){for(var x;d!==t||l!==0&&d.nodeType!==3||(o=i+l),d!==a||r!==0&&d.nodeType!==3||(c=i+r),d.nodeType===3&&(i+=d.nodeValue.length),(x=d.firstChild)!==null;)p=d,d=x;for(;;){if(d===e)break n;if(p===t&&++u===l&&(o=i),p===a&&++f===r&&(c=i),(x=d.nextSibling)!==null)break;d=p,p=d.parentNode}d=x}t=o===-1||c===-1?null:{start:o,end:c}}else t=null}t=t||{start:0,end:0}}else t=null;for(ii={focusedElem:e,selectionRange:t},ll=!1,L=n;L!==null;)if(n=L,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,L=e;else for(;L!==null;){n=L;try{var y=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var v=y.memoizedProps,N=y.memoizedState,m=n.stateNode,h=m.getSnapshotBeforeUpdate(n.elementType===n.type?v:rn(n.type,v),N);m.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var g=n.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(E(163))}}catch(b){ae(n,n.return,b)}if(e=n.sibling,e!==null){e.return=n.return,L=e;break}L=n.return}return y=Jc,Jc=!1,y}function zr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var a=l.destroy;l.destroy=void 0,a!==void 0&&bi(n,t,a)}l=l.next}while(l!==r)}}function Ul(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function ki(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Uf(e){var n=e.alternate;n!==null&&(e.alternate=null,Uf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[hn],delete n[Jr],delete n[ui],delete n[Vp],delete n[Wp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function $f(e){return e.tag===5||e.tag===3||e.tag===4}function Yc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||$f(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Si(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ol));else if(r!==4&&(e=e.child,e!==null))for(Si(e,n,t),e=e.sibling;e!==null;)Si(e,n,t),e=e.sibling}function Ei(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ei(e,n,t),e=e.sibling;e!==null;)Ei(e,n,t),e=e.sibling}var he=null,sn=!1;function zn(e,n,t){for(t=t.child;t!==null;)Bf(e,n,t),t=t.sibling}function Bf(e,n,t){if(pn&&typeof pn.onCommitFiberUnmount=="function")try{pn.onCommitFiberUnmount(Ll,t)}catch{}switch(t.tag){case 5:Ne||Ut(t,n);case 6:var r=he,l=sn;he=null,zn(e,n,t),he=r,sn=l,he!==null&&(sn?(e=he,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):he.removeChild(t.stateNode));break;case 18:he!==null&&(sn?(e=he,t=t.stateNode,e.nodeType===8?xa(e.parentNode,t):e.nodeType===1&&xa(e,t),qr(e)):xa(he,t.stateNode));break;case 4:r=he,l=sn,he=t.stateNode.containerInfo,sn=!0,zn(e,n,t),he=r,sn=l;break;case 0:case 11:case 14:case 15:if(!Ne&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var a=l,i=a.destroy;a=a.tag,i!==void 0&&(a&2||a&4)&&bi(t,n,i),l=l.next}while(l!==r)}zn(e,n,t);break;case 1:if(!Ne&&(Ut(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(o){ae(t,n,o)}zn(e,n,t);break;case 21:zn(e,n,t);break;case 22:t.mode&1?(Ne=(r=Ne)||t.memoizedState!==null,zn(e,n,t),Ne=r):zn(e,n,t);break;default:zn(e,n,t)}}function Zc(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new ix),n.forEach(function(r){var l=gx.bind(null,e,r);t.has(r)||(t.add(r),r.then(l,l))})}}function tn(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var l=t[r];try{var a=e,i=n,o=i;e:for(;o!==null;){switch(o.tag){case 5:he=o.stateNode,sn=!1;break e;case 3:he=o.stateNode.containerInfo,sn=!0;break e;case 4:he=o.stateNode.containerInfo,sn=!0;break e}o=o.return}if(he===null)throw Error(E(160));Bf(a,i,l),he=null,sn=!1;var c=l.alternate;c!==null&&(c.return=null),l.return=null}catch(u){ae(l,n,u)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Hf(n,e),n=n.sibling}function Hf(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(tn(n,e),fn(e),r&4){try{zr(3,e,e.return),Ul(3,e)}catch(v){ae(e,e.return,v)}try{zr(5,e,e.return)}catch(v){ae(e,e.return,v)}}break;case 1:tn(n,e),fn(e),r&512&&t!==null&&Ut(t,t.return);break;case 5:if(tn(n,e),fn(e),r&512&&t!==null&&Ut(t,t.return),e.flags&32){var l=e.stateNode;try{Br(l,"")}catch(v){ae(e,e.return,v)}}if(r&4&&(l=e.stateNode,l!=null)){var a=e.memoizedProps,i=t!==null?t.memoizedProps:a,o=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&ud(l,a),Xa(o,i);var u=Xa(o,a);for(i=0;i<c.length;i+=2){var f=c[i],d=c[i+1];f==="style"?pd(l,d):f==="dangerouslySetInnerHTML"?md(l,d):f==="children"?Br(l,d):Wi(l,f,d,u)}switch(o){case"input":Wa(l,a);break;case"textarea":dd(l,a);break;case"select":var p=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!a.multiple;var x=a.value;x!=null?Bt(l,!!a.multiple,x,!1):p!==!!a.multiple&&(a.defaultValue!=null?Bt(l,!!a.multiple,a.defaultValue,!0):Bt(l,!!a.multiple,a.multiple?[]:"",!1))}l[Jr]=a}catch(v){ae(e,e.return,v)}}break;case 6:if(tn(n,e),fn(e),r&4){if(e.stateNode===null)throw Error(E(162));l=e.stateNode,a=e.memoizedProps;try{l.nodeValue=a}catch(v){ae(e,e.return,v)}}break;case 3:if(tn(n,e),fn(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{qr(n.containerInfo)}catch(v){ae(e,e.return,v)}break;case 4:tn(n,e),fn(e);break;case 13:tn(n,e),fn(e),l=e.child,l.flags&8192&&(a=l.memoizedState!==null,l.stateNode.isHidden=a,!a||l.alternate!==null&&l.alternate.memoizedState!==null||(So=ie())),r&4&&Zc(e);break;case 22:if(f=t!==null&&t.memoizedState!==null,e.mode&1?(Ne=(u=Ne)||f,tn(n,e),Ne=u):tn(n,e),fn(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!f&&e.mode&1)for(L=e,f=e.child;f!==null;){for(d=L=f;L!==null;){switch(p=L,x=p.child,p.tag){case 0:case 11:case 14:case 15:zr(4,p,p.return);break;case 1:Ut(p,p.return);var y=p.stateNode;if(typeof y.componentWillUnmount=="function"){r=p,t=p.return;try{n=r,y.props=n.memoizedProps,y.state=n.memoizedState,y.componentWillUnmount()}catch(v){ae(r,t,v)}}break;case 5:Ut(p,p.return);break;case 22:if(p.memoizedState!==null){nu(d);continue}}x!==null?(x.return=p,L=x):nu(d)}f=f.sibling}e:for(f=null,d=e;;){if(d.tag===5){if(f===null){f=d;try{l=d.stateNode,u?(a=l.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=d.stateNode,c=d.memoizedProps.style,i=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=hd("display",i))}catch(v){ae(e,e.return,v)}}}else if(d.tag===6){if(f===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(v){ae(e,e.return,v)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===e)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===e)break e;for(;d.sibling===null;){if(d.return===null||d.return===e)break e;f===d&&(f=null),d=d.return}f===d&&(f=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:tn(n,e),fn(e),r&4&&Zc(e);break;case 21:break;default:tn(n,e),fn(e)}}function fn(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if($f(t)){var r=t;break e}t=t.return}throw Error(E(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Br(l,""),r.flags&=-33);var a=Yc(e);Ei(e,a,l);break;case 3:case 4:var i=r.stateNode.containerInfo,o=Yc(e);Si(e,o,i);break;default:throw Error(E(161))}}catch(c){ae(e,e.return,c)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function cx(e,n,t){L=e,Vf(e)}function Vf(e,n,t){for(var r=(e.mode&1)!==0;L!==null;){var l=L,a=l.child;if(l.tag===22&&r){var i=l.memoizedState!==null||As;if(!i){var o=l.alternate,c=o!==null&&o.memoizedState!==null||Ne;o=As;var u=Ne;if(As=i,(Ne=c)&&!u)for(L=l;L!==null;)i=L,c=i.child,i.tag===22&&i.memoizedState!==null?tu(l):c!==null?(c.return=i,L=c):tu(l);for(;a!==null;)L=a,Vf(a),a=a.sibling;L=l,As=o,Ne=u}eu(e)}else l.subtreeFlags&8772&&a!==null?(a.return=l,L=a):eu(e)}}function eu(e){for(;L!==null;){var n=L;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:Ne||Ul(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!Ne)if(t===null)r.componentDidMount();else{var l=n.elementType===n.type?t.memoizedProps:rn(n.type,t.memoizedProps);r.componentDidUpdate(l,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=n.updateQueue;a!==null&&Fc(n,a,r);break;case 3:var i=n.updateQueue;if(i!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Fc(n,i,t)}break;case 5:var o=n.stateNode;if(t===null&&n.flags&4){t=o;var c=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&t.focus();break;case"img":c.src&&(t.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var u=n.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var d=f.dehydrated;d!==null&&qr(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(E(163))}Ne||n.flags&512&&ki(n)}catch(p){ae(n,n.return,p)}}if(n===e){L=null;break}if(t=n.sibling,t!==null){t.return=n.return,L=t;break}L=n.return}}function nu(e){for(;L!==null;){var n=L;if(n===e){L=null;break}var t=n.sibling;if(t!==null){t.return=n.return,L=t;break}L=n.return}}function tu(e){for(;L!==null;){var n=L;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{Ul(4,n)}catch(c){ae(n,t,c)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var l=n.return;try{r.componentDidMount()}catch(c){ae(n,l,c)}}var a=n.return;try{ki(n)}catch(c){ae(n,a,c)}break;case 5:var i=n.return;try{ki(n)}catch(c){ae(n,i,c)}}}catch(c){ae(n,n.return,c)}if(n===e){L=null;break}var o=n.sibling;if(o!==null){o.return=n.return,L=o;break}L=n.return}}var ux=Math.ceil,vl=Tn.ReactCurrentDispatcher,bo=Tn.ReactCurrentOwner,Je=Tn.ReactCurrentBatchConfig,W=0,me=null,ce=null,xe=0,Ie=0,$t=tt(0),de=0,rs=null,wt=0,$l=0,ko=0,Dr=null,Oe=null,So=0,er=1/0,Nn=null,wl=!1,_i=null,Gn=null,Ms=!1,Bn=null,jl=0,Fr=0,Ci=null,Qs=-1,Ks=0;function _e(){return W&6?ie():Qs!==-1?Qs:Qs=ie()}function Xn(e){return e.mode&1?W&2&&xe!==0?xe&-xe:Qp.transition!==null?(Ks===0&&(Ks=_d()),Ks):(e=Q,e!==0||(e=window.event,e=e===void 0?16:Ad(e.type)),e):1}function on(e,n,t,r){if(50<Fr)throw Fr=0,Ci=null,Error(E(185));us(e,t,r),(!(W&2)||e!==me)&&(e===me&&(!(W&2)&&($l|=t),de===4&&Un(e,xe)),Me(e,r),t===1&&W===0&&!(n.mode&1)&&(er=ie()+500,Dl&&rt()))}function Me(e,n){var t=e.callbackNode;Qh(e,n);var r=sl(e,e===me?xe:0);if(r===0)t!==null&&dc(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&dc(t),n===1)e.tag===0?qp(ru.bind(null,e)):Zd(ru.bind(null,e)),Bp(function(){!(W&6)&&rt()}),t=null;else{switch(Cd(r)){case 1:t=Xi;break;case 4:t=Sd;break;case 16:t=rl;break;case 536870912:t=Ed;break;default:t=rl}t=Yf(t,Wf.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Wf(e,n){if(Qs=-1,Ks=0,W&6)throw Error(E(327));var t=e.callbackNode;if(Qt()&&e.callbackNode!==t)return null;var r=sl(e,e===me?xe:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=Nl(e,r);else{n=r;var l=W;W|=2;var a=Qf();(me!==e||xe!==n)&&(Nn=null,er=ie()+500,ft(e,n));do try{mx();break}catch(o){qf(e,o)}while(!0);co(),vl.current=a,W=l,ce!==null?n=0:(me=null,xe=0,n=de)}if(n!==0){if(n===2&&(l=ni(e),l!==0&&(r=l,n=Pi(e,l))),n===1)throw t=rs,ft(e,0),Un(e,r),Me(e,ie()),t;if(n===6)Un(e,r);else{if(l=e.current.alternate,!(r&30)&&!dx(l)&&(n=Nl(e,r),n===2&&(a=ni(e),a!==0&&(r=a,n=Pi(e,a))),n===1))throw t=rs,ft(e,0),Un(e,r),Me(e,ie()),t;switch(e.finishedWork=l,e.finishedLanes=r,n){case 0:case 1:throw Error(E(345));case 2:it(e,Oe,Nn);break;case 3:if(Un(e,r),(r&130023424)===r&&(n=So+500-ie(),10<n)){if(sl(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){_e(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=ci(it.bind(null,e,Oe,Nn),n);break}it(e,Oe,Nn);break;case 4:if(Un(e,r),(r&4194240)===r)break;for(n=e.eventTimes,l=-1;0<r;){var i=31-an(r);a=1<<i,i=n[i],i>l&&(l=i),r&=~a}if(r=l,r=ie()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*ux(r/1960))-r,10<r){e.timeoutHandle=ci(it.bind(null,e,Oe,Nn),r);break}it(e,Oe,Nn);break;case 5:it(e,Oe,Nn);break;default:throw Error(E(329))}}}return Me(e,ie()),e.callbackNode===t?Wf.bind(null,e):null}function Pi(e,n){var t=Dr;return e.current.memoizedState.isDehydrated&&(ft(e,n).flags|=256),e=Nl(e,n),e!==2&&(n=Oe,Oe=t,n!==null&&Ri(n)),e}function Ri(e){Oe===null?Oe=e:Oe.push.apply(Oe,e)}function dx(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var l=t[r],a=l.getSnapshot;l=l.value;try{if(!cn(a(),l))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Un(e,n){for(n&=~ko,n&=~$l,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-an(n),r=1<<t;e[t]=-1,n&=~r}}function ru(e){if(W&6)throw Error(E(327));Qt();var n=sl(e,0);if(!(n&1))return Me(e,ie()),null;var t=Nl(e,n);if(e.tag!==0&&t===2){var r=ni(e);r!==0&&(n=r,t=Pi(e,r))}if(t===1)throw t=rs,ft(e,0),Un(e,n),Me(e,ie()),t;if(t===6)throw Error(E(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,it(e,Oe,Nn),Me(e,ie()),null}function Eo(e,n){var t=W;W|=1;try{return e(n)}finally{W=t,W===0&&(er=ie()+500,Dl&&rt())}}function jt(e){Bn!==null&&Bn.tag===0&&!(W&6)&&Qt();var n=W;W|=1;var t=Je.transition,r=Q;try{if(Je.transition=null,Q=1,e)return e()}finally{Q=r,Je.transition=t,W=n,!(W&6)&&rt()}}function _o(){Ie=$t.current,Z($t)}function ft(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,$p(t)),ce!==null)for(t=ce.return;t!==null;){var r=t;switch(ao(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&cl();break;case 3:Yt(),Z(Te),Z(ke),xo();break;case 5:po(r);break;case 4:Yt();break;case 13:Z(te);break;case 19:Z(te);break;case 10:uo(r.type._context);break;case 22:case 23:_o()}t=t.return}if(me=e,ce=e=Jn(e.current,null),xe=Ie=n,de=0,rs=null,ko=$l=wt=0,Oe=Dr=null,ct!==null){for(n=0;n<ct.length;n++)if(t=ct[n],r=t.interleaved,r!==null){t.interleaved=null;var l=r.next,a=t.pending;if(a!==null){var i=a.next;a.next=l,r.next=i}t.pending=r}ct=null}return e}function qf(e,n){do{var t=ce;try{if(co(),Vs.current=yl,gl){for(var r=re.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}gl=!1}if(vt=0,fe=ue=re=null,Mr=!1,es=0,bo.current=null,t===null||t.return===null){de=1,rs=n,ce=null;break}e:{var a=e,i=t.return,o=t,c=n;if(n=xe,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,f=o,d=f.tag;if(!(f.mode&1)&&(d===0||d===11||d===15)){var p=f.alternate;p?(f.updateQueue=p.updateQueue,f.memoizedState=p.memoizedState,f.lanes=p.lanes):(f.updateQueue=null,f.memoizedState=null)}var x=Vc(i);if(x!==null){x.flags&=-257,Wc(x,i,o,a,n),x.mode&1&&Hc(a,u,n),n=x,c=u;var y=n.updateQueue;if(y===null){var v=new Set;v.add(c),n.updateQueue=v}else y.add(c);break e}else{if(!(n&1)){Hc(a,u,n),Co();break e}c=Error(E(426))}}else if(ne&&o.mode&1){var N=Vc(i);if(N!==null){!(N.flags&65536)&&(N.flags|=256),Wc(N,i,o,a,n),io(Zt(c,o));break e}}a=c=Zt(c,o),de!==4&&(de=2),Dr===null?Dr=[a]:Dr.push(a),a=i;do{switch(a.tag){case 3:a.flags|=65536,n&=-n,a.lanes|=n;var m=Pf(a,c,n);Dc(a,m);break e;case 1:o=c;var h=a.type,g=a.stateNode;if(!(a.flags&128)&&(typeof h.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(Gn===null||!Gn.has(g)))){a.flags|=65536,n&=-n,a.lanes|=n;var b=Rf(a,o,n);Dc(a,b);break e}}a=a.return}while(a!==null)}Gf(t)}catch(S){n=S,ce===t&&t!==null&&(ce=t=t.return);continue}break}while(!0)}function Qf(){var e=vl.current;return vl.current=yl,e===null?yl:e}function Co(){(de===0||de===3||de===2)&&(de=4),me===null||!(wt&268435455)&&!($l&268435455)||Un(me,xe)}function Nl(e,n){var t=W;W|=2;var r=Qf();(me!==e||xe!==n)&&(Nn=null,ft(e,n));do try{fx();break}catch(l){qf(e,l)}while(!0);if(co(),W=t,vl.current=r,ce!==null)throw Error(E(261));return me=null,xe=0,de}function fx(){for(;ce!==null;)Kf(ce)}function mx(){for(;ce!==null&&!Fh();)Kf(ce)}function Kf(e){var n=Jf(e.alternate,e,Ie);e.memoizedProps=e.pendingProps,n===null?Gf(e):ce=n,bo.current=null}function Gf(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=ax(t,n),t!==null){t.flags&=32767,ce=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{de=6,ce=null;return}}else if(t=lx(t,n,Ie),t!==null){ce=t;return}if(n=n.sibling,n!==null){ce=n;return}ce=n=e}while(n!==null);de===0&&(de=5)}function it(e,n,t){var r=Q,l=Je.transition;try{Je.transition=null,Q=1,hx(e,n,t,r)}finally{Je.transition=l,Q=r}return null}function hx(e,n,t,r){do Qt();while(Bn!==null);if(W&6)throw Error(E(327));t=e.finishedWork;var l=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(E(177));e.callbackNode=null,e.callbackPriority=0;var a=t.lanes|t.childLanes;if(Kh(e,a),e===me&&(ce=me=null,xe=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Ms||(Ms=!0,Yf(rl,function(){return Qt(),null})),a=(t.flags&15990)!==0,t.subtreeFlags&15990||a){a=Je.transition,Je.transition=null;var i=Q;Q=1;var o=W;W|=4,bo.current=null,ox(e,t),Hf(t,e),Ap(ii),ll=!!ai,ii=ai=null,e.current=t,cx(t),Ih(),W=o,Q=i,Je.transition=a}else e.current=t;if(Ms&&(Ms=!1,Bn=e,jl=l),a=e.pendingLanes,a===0&&(Gn=null),Bh(t.stateNode),Me(e,ie()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)l=n[t],r(l.value,{componentStack:l.stack,digest:l.digest});if(wl)throw wl=!1,e=_i,_i=null,e;return jl&1&&e.tag!==0&&Qt(),a=e.pendingLanes,a&1?e===Ci?Fr++:(Fr=0,Ci=e):Fr=0,rt(),null}function Qt(){if(Bn!==null){var e=Cd(jl),n=Je.transition,t=Q;try{if(Je.transition=null,Q=16>e?16:e,Bn===null)var r=!1;else{if(e=Bn,Bn=null,jl=0,W&6)throw Error(E(331));var l=W;for(W|=4,L=e.current;L!==null;){var a=L,i=a.child;if(L.flags&16){var o=a.deletions;if(o!==null){for(var c=0;c<o.length;c++){var u=o[c];for(L=u;L!==null;){var f=L;switch(f.tag){case 0:case 11:case 15:zr(8,f,a)}var d=f.child;if(d!==null)d.return=f,L=d;else for(;L!==null;){f=L;var p=f.sibling,x=f.return;if(Uf(f),f===u){L=null;break}if(p!==null){p.return=x,L=p;break}L=x}}}var y=a.alternate;if(y!==null){var v=y.child;if(v!==null){y.child=null;do{var N=v.sibling;v.sibling=null,v=N}while(v!==null)}}L=a}}if(a.subtreeFlags&2064&&i!==null)i.return=a,L=i;else e:for(;L!==null;){if(a=L,a.flags&2048)switch(a.tag){case 0:case 11:case 15:zr(9,a,a.return)}var m=a.sibling;if(m!==null){m.return=a.return,L=m;break e}L=a.return}}var h=e.current;for(L=h;L!==null;){i=L;var g=i.child;if(i.subtreeFlags&2064&&g!==null)g.return=i,L=g;else e:for(i=h;L!==null;){if(o=L,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Ul(9,o)}}catch(S){ae(o,o.return,S)}if(o===i){L=null;break e}var b=o.sibling;if(b!==null){b.return=o.return,L=b;break e}L=o.return}}if(W=l,rt(),pn&&typeof pn.onPostCommitFiberRoot=="function")try{pn.onPostCommitFiberRoot(Ll,e)}catch{}r=!0}return r}finally{Q=t,Je.transition=n}}return!1}function su(e,n,t){n=Zt(t,n),n=Pf(e,n,1),e=Kn(e,n,1),n=_e(),e!==null&&(us(e,1,n),Me(e,n))}function ae(e,n,t){if(e.tag===3)su(e,e,t);else for(;n!==null;){if(n.tag===3){su(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Gn===null||!Gn.has(r))){e=Zt(t,e),e=Rf(n,e,1),n=Kn(n,e,1),e=_e(),n!==null&&(us(n,1,e),Me(n,e));break}}n=n.return}}function px(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=_e(),e.pingedLanes|=e.suspendedLanes&t,me===e&&(xe&t)===t&&(de===4||de===3&&(xe&130023424)===xe&&500>ie()-So?ft(e,0):ko|=t),Me(e,n)}function Xf(e,n){n===0&&(e.mode&1?(n=Ss,Ss<<=1,!(Ss&130023424)&&(Ss=4194304)):n=1);var t=_e();e=Rn(e,n),e!==null&&(us(e,n,t),Me(e,t))}function xx(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Xf(e,t)}function gx(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(t=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(E(314))}r!==null&&r.delete(n),Xf(e,t)}var Jf;Jf=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Te.current)Le=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return Le=!1,sx(e,n,t);Le=!!(e.flags&131072)}else Le=!1,ne&&n.flags&1048576&&ef(n,fl,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;qs(e,n),e=n.pendingProps;var l=Gt(n,ke.current);qt(n,t),l=yo(null,n,r,e,l,t);var a=vo();return n.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Ae(r)?(a=!0,ul(n)):a=!1,n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,mo(n),l.updater=Il,n.stateNode=l,l._reactInternals=n,xi(n,r,e,t),n=vi(null,n,r,!0,a,t)):(n.tag=0,ne&&a&&lo(n),Ee(null,n,l,t),n=n.child),n;case 16:r=n.elementType;e:{switch(qs(e,n),e=n.pendingProps,l=r._init,r=l(r._payload),n.type=r,l=n.tag=vx(r),e=rn(r,e),l){case 0:n=yi(null,n,r,e,t);break e;case 1:n=Kc(null,n,r,e,t);break e;case 11:n=qc(null,n,r,e,t);break e;case 14:n=Qc(null,n,r,rn(r.type,e),t);break e}throw Error(E(306,r,""))}return n;case 0:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:rn(r,l),yi(e,n,r,l,t);case 1:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:rn(r,l),Kc(e,n,r,l,t);case 3:e:{if(Af(n),e===null)throw Error(E(387));r=n.pendingProps,a=n.memoizedState,l=a.element,af(e,n),pl(n,r,null,t);var i=n.memoizedState;if(r=i.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},n.updateQueue.baseState=a,n.memoizedState=a,n.flags&256){l=Zt(Error(E(423)),n),n=Gc(e,n,r,t,l);break e}else if(r!==l){l=Zt(Error(E(424)),n),n=Gc(e,n,r,t,l);break e}else for(Ue=Qn(n.stateNode.containerInfo.firstChild),$e=n,ne=!0,ln=null,t=sf(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Xt(),r===l){n=On(e,n,t);break e}Ee(e,n,r,t)}n=n.child}return n;case 5:return of(n),e===null&&mi(n),r=n.type,l=n.pendingProps,a=e!==null?e.memoizedProps:null,i=l.children,oi(r,l)?i=null:a!==null&&oi(r,a)&&(n.flags|=32),Tf(e,n),Ee(e,n,i,t),n.child;case 6:return e===null&&mi(n),null;case 13:return Mf(e,n,t);case 4:return ho(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Jt(n,null,r,t):Ee(e,n,r,t),n.child;case 11:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:rn(r,l),qc(e,n,r,l,t);case 7:return Ee(e,n,n.pendingProps,t),n.child;case 8:return Ee(e,n,n.pendingProps.children,t),n.child;case 12:return Ee(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,l=n.pendingProps,a=n.memoizedProps,i=l.value,X(ml,r._currentValue),r._currentValue=i,a!==null)if(cn(a.value,i)){if(a.children===l.children&&!Te.current){n=On(e,n,t);break e}}else for(a=n.child,a!==null&&(a.return=n);a!==null;){var o=a.dependencies;if(o!==null){i=a.child;for(var c=o.firstContext;c!==null;){if(c.context===r){if(a.tag===1){c=En(-1,t&-t),c.tag=2;var u=a.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?c.next=c:(c.next=f.next,f.next=c),u.pending=c}}a.lanes|=t,c=a.alternate,c!==null&&(c.lanes|=t),hi(a.return,t,n),o.lanes|=t;break}c=c.next}}else if(a.tag===10)i=a.type===n.type?null:a.child;else if(a.tag===18){if(i=a.return,i===null)throw Error(E(341));i.lanes|=t,o=i.alternate,o!==null&&(o.lanes|=t),hi(i,t,n),i=a.sibling}else i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===n){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}Ee(e,n,l.children,t),n=n.child}return n;case 9:return l=n.type,r=n.pendingProps.children,qt(n,t),l=Ye(l),r=r(l),n.flags|=1,Ee(e,n,r,t),n.child;case 14:return r=n.type,l=rn(r,n.pendingProps),l=rn(r.type,l),Qc(e,n,r,l,t);case 15:return Of(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:rn(r,l),qs(e,n),n.tag=1,Ae(r)?(e=!0,ul(n)):e=!1,qt(n,t),Cf(n,r,l),xi(n,r,l,t),vi(null,n,r,!0,e,t);case 19:return zf(e,n,t);case 22:return Lf(e,n,t)}throw Error(E(156,n.tag))};function Yf(e,n){return kd(e,n)}function yx(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ge(e,n,t,r){return new yx(e,n,t,r)}function Po(e){return e=e.prototype,!(!e||!e.isReactComponent)}function vx(e){if(typeof e=="function")return Po(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Qi)return 11;if(e===Ki)return 14}return 2}function Jn(e,n){var t=e.alternate;return t===null?(t=Ge(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function Gs(e,n,t,r,l,a){var i=2;if(r=e,typeof e=="function")Po(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Ot:return mt(t.children,l,a,n);case qi:i=8,l|=8;break;case Ua:return e=Ge(12,t,n,l|2),e.elementType=Ua,e.lanes=a,e;case $a:return e=Ge(13,t,n,l),e.elementType=$a,e.lanes=a,e;case Ba:return e=Ge(19,t,n,l),e.elementType=Ba,e.lanes=a,e;case id:return Bl(t,l,a,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ld:i=10;break e;case ad:i=9;break e;case Qi:i=11;break e;case Ki:i=14;break e;case Dn:i=16,r=null;break e}throw Error(E(130,e==null?e:typeof e,""))}return n=Ge(i,t,n,l),n.elementType=e,n.type=r,n.lanes=a,n}function mt(e,n,t,r){return e=Ge(7,e,r,n),e.lanes=t,e}function Bl(e,n,t,r){return e=Ge(22,e,r,n),e.elementType=id,e.lanes=t,e.stateNode={isHidden:!1},e}function ka(e,n,t){return e=Ge(6,e,null,n),e.lanes=t,e}function Sa(e,n,t){return n=Ge(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function wx(e,n,t,r,l){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=la(0),this.expirationTimes=la(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=la(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Ro(e,n,t,r,l,a,i,o,c){return e=new wx(e,n,t,o,c),n===1?(n=1,a===!0&&(n|=8)):n=0,a=Ge(3,null,null,n),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},mo(a),e}function jx(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Rt,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function Zf(e){if(!e)return et;e=e._reactInternals;e:{if(Et(e)!==e||e.tag!==1)throw Error(E(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Ae(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(E(171))}if(e.tag===1){var t=e.type;if(Ae(t))return Yd(e,t,n)}return n}function em(e,n,t,r,l,a,i,o,c){return e=Ro(t,r,!0,e,l,a,i,o,c),e.context=Zf(null),t=e.current,r=_e(),l=Xn(t),a=En(r,l),a.callback=n??null,Kn(t,a,l),e.current.lanes=l,us(e,l,r),Me(e,r),e}function Hl(e,n,t,r){var l=n.current,a=_e(),i=Xn(l);return t=Zf(t),n.context===null?n.context=t:n.pendingContext=t,n=En(a,i),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Kn(l,n,i),e!==null&&(on(e,l,i,a),Hs(e,l,i)),i}function bl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function lu(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Oo(e,n){lu(e,n),(e=e.alternate)&&lu(e,n)}function Nx(){return null}var nm=typeof reportError=="function"?reportError:function(e){console.error(e)};function Lo(e){this._internalRoot=e}Vl.prototype.render=Lo.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(E(409));Hl(e,n,null,null)};Vl.prototype.unmount=Lo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;jt(function(){Hl(null,e,null,null)}),n[Pn]=null}};function Vl(e){this._internalRoot=e}Vl.prototype.unstable_scheduleHydration=function(e){if(e){var n=Od();e={blockedOn:null,target:e,priority:n};for(var t=0;t<In.length&&n!==0&&n<In[t].priority;t++);In.splice(t,0,e),t===0&&Td(e)}};function To(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Wl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function au(){}function bx(e,n,t,r,l){if(l){if(typeof r=="function"){var a=r;r=function(){var u=bl(i);a.call(u)}}var i=em(n,r,e,0,null,!1,!1,"",au);return e._reactRootContainer=i,e[Pn]=i.current,Gr(e.nodeType===8?e.parentNode:e),jt(),i}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var o=r;r=function(){var u=bl(c);o.call(u)}}var c=Ro(e,0,!1,null,null,!1,!1,"",au);return e._reactRootContainer=c,e[Pn]=c.current,Gr(e.nodeType===8?e.parentNode:e),jt(function(){Hl(n,c,t,r)}),c}function ql(e,n,t,r,l){var a=t._reactRootContainer;if(a){var i=a;if(typeof l=="function"){var o=l;l=function(){var c=bl(i);o.call(c)}}Hl(n,i,e,l)}else i=bx(t,n,e,l,r);return bl(i)}Pd=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Cr(n.pendingLanes);t!==0&&(Ji(n,t|1),Me(n,ie()),!(W&6)&&(er=ie()+500,rt()))}break;case 13:jt(function(){var r=Rn(e,1);if(r!==null){var l=_e();on(r,e,1,l)}}),Oo(e,1)}};Yi=function(e){if(e.tag===13){var n=Rn(e,134217728);if(n!==null){var t=_e();on(n,e,134217728,t)}Oo(e,134217728)}};Rd=function(e){if(e.tag===13){var n=Xn(e),t=Rn(e,n);if(t!==null){var r=_e();on(t,e,n,r)}Oo(e,n)}};Od=function(){return Q};Ld=function(e,n){var t=Q;try{return Q=e,n()}finally{Q=t}};Ya=function(e,n,t){switch(n){case"input":if(Wa(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var l=zl(r);if(!l)throw Error(E(90));cd(r),Wa(r,l)}}}break;case"textarea":dd(e,t);break;case"select":n=t.value,n!=null&&Bt(e,!!t.multiple,n,!1)}};yd=Eo;vd=jt;var kx={usingClientEntryPoint:!1,Events:[fs,Mt,zl,xd,gd,Eo]},wr={findFiberByHostInstance:ot,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Sx={bundleType:wr.bundleType,version:wr.version,rendererPackageName:wr.rendererPackageName,rendererConfig:wr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Tn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Nd(e),e===null?null:e.stateNode},findFiberByHostInstance:wr.findFiberByHostInstance||Nx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zs=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zs.isDisabled&&zs.supportsFiber)try{Ll=zs.inject(Sx),pn=zs}catch{}}He.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=kx;He.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!To(n))throw Error(E(200));return jx(e,n,null,t)};He.createRoot=function(e,n){if(!To(e))throw Error(E(299));var t=!1,r="",l=nm;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),n=Ro(e,1,!1,null,null,t,!1,r,l),e[Pn]=n.current,Gr(e.nodeType===8?e.parentNode:e),new Lo(n)};He.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=Nd(n),e=e===null?null:e.stateNode,e};He.flushSync=function(e){return jt(e)};He.hydrate=function(e,n,t){if(!Wl(n))throw Error(E(200));return ql(null,e,n,!0,t)};He.hydrateRoot=function(e,n,t){if(!To(e))throw Error(E(405));var r=t!=null&&t.hydratedSources||null,l=!1,a="",i=nm;if(t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),n=em(n,null,e,1,t??null,l,!1,a,i),e[Pn]=n.current,Gr(e),r)for(e=0;e<r.length;e++)t=r[e],l=t._getVersion,l=l(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,l]:n.mutableSourceEagerHydrationData.push(t,l);return new Vl(n)};He.render=function(e,n,t){if(!Wl(n))throw Error(E(200));return ql(null,e,n,!1,t)};He.unmountComponentAtNode=function(e){if(!Wl(e))throw Error(E(40));return e._reactRootContainer?(jt(function(){ql(null,null,e,!1,function(){e._reactRootContainer=null,e[Pn]=null})}),!0):!1};He.unstable_batchedUpdates=Eo;He.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!Wl(t))throw Error(E(200));if(e==null||e._reactInternals===void 0)throw Error(E(38));return ql(e,n,t,!1,r)};He.version="18.3.1-next-f1338f8080-20240426";function tm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(tm)}catch(e){console.error(e)}}tm(),nd.exports=He;var Ex=nd.exports,rm,iu=Ex;rm=iu.createRoot,iu.hydrateRoot;/**
 * @remix-run/router v1.23.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ss(){return ss=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},ss.apply(null,arguments)}var Hn;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Hn||(Hn={}));const ou="popstate";function _x(e){e===void 0&&(e={});function n(r,l){let{pathname:a,search:i,hash:o}=r.location;return Oi("",{pathname:a,search:i,hash:o},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function t(r,l){return typeof l=="string"?l:kl(l)}return Px(n,t,null,e)}function oe(e,n){if(e===!1||e===null||typeof e>"u")throw new Error(n)}function Ao(e,n){if(!e){typeof console<"u"&&console.warn(n);try{throw new Error(n)}catch{}}}function Cx(){return Math.random().toString(36).substr(2,8)}function cu(e,n){return{usr:e.state,key:e.key,idx:n}}function Oi(e,n,t,r){return t===void 0&&(t=null),ss({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof n=="string"?ar(n):n,{state:t,key:n&&n.key||r||Cx()})}function kl(e){let{pathname:n="/",search:t="",hash:r=""}=e;return t&&t!=="?"&&(n+=t.charAt(0)==="?"?t:"?"+t),r&&r!=="#"&&(n+=r.charAt(0)==="#"?r:"#"+r),n}function ar(e){let n={};if(e){let t=e.indexOf("#");t>=0&&(n.hash=e.substr(t),e=e.substr(0,t));let r=e.indexOf("?");r>=0&&(n.search=e.substr(r),e=e.substr(0,r)),e&&(n.pathname=e)}return n}function Px(e,n,t,r){r===void 0&&(r={});let{window:l=document.defaultView,v5Compat:a=!1}=r,i=l.history,o=Hn.Pop,c=null,u=f();u==null&&(u=0,i.replaceState(ss({},i.state,{idx:u}),""));function f(){return(i.state||{idx:null}).idx}function d(){o=Hn.Pop;let N=f(),m=N==null?null:N-u;u=N,c&&c({action:o,location:v.location,delta:m})}function p(N,m){o=Hn.Push;let h=Oi(v.location,N,m);u=f()+1;let g=cu(h,u),b=v.createHref(h);try{i.pushState(g,"",b)}catch(S){if(S instanceof DOMException&&S.name==="DataCloneError")throw S;l.location.assign(b)}a&&c&&c({action:o,location:v.location,delta:1})}function x(N,m){o=Hn.Replace;let h=Oi(v.location,N,m);u=f();let g=cu(h,u),b=v.createHref(h);i.replaceState(g,"",b),a&&c&&c({action:o,location:v.location,delta:0})}function y(N){let m=l.location.origin!=="null"?l.location.origin:l.location.href,h=typeof N=="string"?N:kl(N);return h=h.replace(/ $/,"%20"),oe(m,"No window.location.(origin|href) available to create URL for href: "+h),new URL(h,m)}let v={get action(){return o},get location(){return e(l,i)},listen(N){if(c)throw new Error("A history only accepts one active listener");return l.addEventListener(ou,d),c=N,()=>{l.removeEventListener(ou,d),c=null}},createHref(N){return n(l,N)},createURL:y,encodeLocation(N){let m=y(N);return{pathname:m.pathname,search:m.search,hash:m.hash}},push:p,replace:x,go(N){return i.go(N)}};return v}var uu;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(uu||(uu={}));function Rx(e,n,t){return t===void 0&&(t="/"),Ox(e,n,t)}function Ox(e,n,t,r){let l=typeof n=="string"?ar(n):n,a=Mo(l.pathname||"/",t);if(a==null)return null;let i=sm(e);Lx(i);let o=null,c=Vx(a);for(let u=0;o==null&&u<i.length;++u)o=$x(i[u],c);return o}function sm(e,n,t,r){n===void 0&&(n=[]),t===void 0&&(t=[]),r===void 0&&(r="");let l=(a,i,o)=>{let c={relativePath:o===void 0?a.path||"":o,caseSensitive:a.caseSensitive===!0,childrenIndex:i,route:a};c.relativePath.startsWith("/")&&(oe(c.relativePath.startsWith(r),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(r.length));let u=Yn([r,c.relativePath]),f=t.concat(c);a.children&&a.children.length>0&&(oe(a.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),sm(a.children,n,f,u)),!(a.path==null&&!a.index)&&n.push({path:u,score:Ix(u,a.index),routesMeta:f})};return e.forEach((a,i)=>{var o;if(a.path===""||!((o=a.path)!=null&&o.includes("?")))l(a,i);else for(let c of lm(a.path))l(a,i,c)}),n}function lm(e){let n=e.split("/");if(n.length===0)return[];let[t,...r]=n,l=t.endsWith("?"),a=t.replace(/\?$/,"");if(r.length===0)return l?[a,""]:[a];let i=lm(r.join("/")),o=[];return o.push(...i.map(c=>c===""?a:[a,c].join("/"))),l&&o.push(...i),o.map(c=>e.startsWith("/")&&c===""?"/":c)}function Lx(e){e.sort((n,t)=>n.score!==t.score?t.score-n.score:Ux(n.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}const Tx=/^:[\w-]+$/,Ax=3,Mx=2,zx=1,Dx=10,Fx=-2,du=e=>e==="*";function Ix(e,n){let t=e.split("/"),r=t.length;return t.some(du)&&(r+=Fx),n&&(r+=Mx),t.filter(l=>!du(l)).reduce((l,a)=>l+(Tx.test(a)?Ax:a===""?zx:Dx),r)}function Ux(e,n){return e.length===n.length&&e.slice(0,-1).every((r,l)=>r===n[l])?e[e.length-1]-n[n.length-1]:0}function $x(e,n,t){let{routesMeta:r}=e,l={},a="/",i=[];for(let o=0;o<r.length;++o){let c=r[o],u=o===r.length-1,f=a==="/"?n:n.slice(a.length)||"/",d=Bx({path:c.relativePath,caseSensitive:c.caseSensitive,end:u},f),p=c.route;if(!d)return null;Object.assign(l,d.params),i.push({params:l,pathname:Yn([a,d.pathname]),pathnameBase:Gx(Yn([a,d.pathnameBase])),route:p}),d.pathnameBase!=="/"&&(a=Yn([a,d.pathnameBase]))}return i}function Bx(e,n){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[t,r]=Hx(e.path,e.caseSensitive,e.end),l=n.match(t);if(!l)return null;let a=l[0],i=a.replace(/(.)\/+$/,"$1"),o=l.slice(1);return{params:r.reduce((u,f,d)=>{let{paramName:p,isOptional:x}=f;if(p==="*"){let v=o[d]||"";i=a.slice(0,a.length-v.length).replace(/(.)\/+$/,"$1")}const y=o[d];return x&&!y?u[p]=void 0:u[p]=(y||"").replace(/%2F/g,"/"),u},{}),pathname:a,pathnameBase:i,pattern:e}}function Hx(e,n,t){n===void 0&&(n=!1),t===void 0&&(t=!0),Ao(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],l="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(i,o,c)=>(r.push({paramName:o,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),l+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?l+="\\/*$":e!==""&&e!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,n?void 0:"i"),r]}function Vx(e){try{return e.split("/").map(n=>decodeURIComponent(n).replace(/\//g,"%2F")).join("/")}catch(n){return Ao(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+n+").")),e}}function Mo(e,n){if(n==="/")return e;if(!e.toLowerCase().startsWith(n.toLowerCase()))return null;let t=n.endsWith("/")?n.length-1:n.length,r=e.charAt(t);return r&&r!=="/"?null:e.slice(t)||"/"}const Wx=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,qx=e=>Wx.test(e);function Qx(e,n){n===void 0&&(n="/");let{pathname:t,search:r="",hash:l=""}=typeof e=="string"?ar(e):e,a;if(t)if(qx(t))a=t;else{if(t.includes("//")){let i=t;t=am(t),Ao(!1,"Pathnames cannot have embedded double slashes - normalizing "+(i+" -> "+t))}t.startsWith("/")?a=fu(t.substring(1),"/"):a=fu(t,n)}else a=n;return{pathname:a,search:Xx(r),hash:Jx(l)}}function fu(e,n){let t=n.replace(/\/+$/,"").split("/");return e.split("/").forEach(l=>{l===".."?t.length>1&&t.pop():l!=="."&&t.push(l)}),t.length>1?t.join("/"):"/"}function Ea(e,n,t,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+n+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Kx(e){return e.filter((n,t)=>t===0||n.route.path&&n.route.path.length>0)}function zo(e,n){let t=Kx(e);return n?t.map((r,l)=>l===t.length-1?r.pathname:r.pathnameBase):t.map(r=>r.pathnameBase)}function Do(e,n,t,r){r===void 0&&(r=!1);let l;typeof e=="string"?l=ar(e):(l=ss({},e),oe(!l.pathname||!l.pathname.includes("?"),Ea("?","pathname","search",l)),oe(!l.pathname||!l.pathname.includes("#"),Ea("#","pathname","hash",l)),oe(!l.search||!l.search.includes("#"),Ea("#","search","hash",l)));let a=e===""||l.pathname==="",i=a?"/":l.pathname,o;if(i==null)o=t;else{let d=n.length-1;if(!r&&i.startsWith("..")){let p=i.split("/");for(;p[0]==="..";)p.shift(),d-=1;l.pathname=p.join("/")}o=d>=0?n[d]:"/"}let c=Qx(l,o),u=i&&i!=="/"&&i.endsWith("/"),f=(a||i===".")&&t.endsWith("/");return!c.pathname.endsWith("/")&&(u||f)&&(c.pathname+="/"),c}const am=e=>e.replace(/\/\/+/g,"/"),Yn=e=>am(e.join("/")),Gx=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Xx=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,Jx=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function Yx(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const im=["post","put","patch","delete"];new Set(im);const Zx=["get",...im];new Set(Zx);/**
 * React Router v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ls(){return ls=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},ls.apply(null,arguments)}const Fo=j.createContext(null),e0=j.createContext(null),st=j.createContext(null),Ql=j.createContext(null),An=j.createContext({outlet:null,matches:[],isDataRoute:!1}),om=j.createContext(null);function n0(e,n){let{relative:t}=n===void 0?{}:n;ir()||oe(!1);let{basename:r,navigator:l}=j.useContext(st),{hash:a,pathname:i,search:o}=um(e,{relative:t}),c=i;return r!=="/"&&(c=i==="/"?r:Yn([r,i])),l.createHref({pathname:c,search:o,hash:a})}function ir(){return j.useContext(Ql)!=null}function or(){return ir()||oe(!1),j.useContext(Ql).location}function cm(e){j.useContext(st).static||j.useLayoutEffect(e)}function We(){let{isDataRoute:e}=j.useContext(An);return e?h0():t0()}function t0(){ir()||oe(!1);let e=j.useContext(Fo),{basename:n,future:t,navigator:r}=j.useContext(st),{matches:l}=j.useContext(An),{pathname:a}=or(),i=JSON.stringify(zo(l,t.v7_relativeSplatPath)),o=j.useRef(!1);return cm(()=>{o.current=!0}),j.useCallback(function(u,f){if(f===void 0&&(f={}),!o.current)return;if(typeof u=="number"){r.go(u);return}let d=Do(u,JSON.parse(i),a,f.relative==="path");e==null&&n!=="/"&&(d.pathname=d.pathname==="/"?n:Yn([n,d.pathname])),(f.replace?r.replace:r.push)(d,f.state,f)},[n,r,i,a,e])}function Kl(){let{matches:e}=j.useContext(An),n=e[e.length-1];return n?n.params:{}}function um(e,n){let{relative:t}=n===void 0?{}:n,{future:r}=j.useContext(st),{matches:l}=j.useContext(An),{pathname:a}=or(),i=JSON.stringify(zo(l,r.v7_relativeSplatPath));return j.useMemo(()=>Do(e,JSON.parse(i),a,t==="path"),[e,i,a,t])}function r0(e,n){return s0(e,n)}function s0(e,n,t,r){ir()||oe(!1);let{navigator:l}=j.useContext(st),{matches:a}=j.useContext(An),i=a[a.length-1],o=i?i.params:{};i&&i.pathname;let c=i?i.pathnameBase:"/";i&&i.route;let u=or(),f;if(n){var d;let N=typeof n=="string"?ar(n):n;c==="/"||(d=N.pathname)!=null&&d.startsWith(c)||oe(!1),f=N}else f=u;let p=f.pathname||"/",x=p;if(c!=="/"){let N=c.replace(/^\//,"").split("/");x="/"+p.replace(/^\//,"").split("/").slice(N.length).join("/")}let y=Rx(e,{pathname:x}),v=c0(y&&y.map(N=>Object.assign({},N,{params:Object.assign({},o,N.params),pathname:Yn([c,l.encodeLocation?l.encodeLocation(N.pathname).pathname:N.pathname]),pathnameBase:N.pathnameBase==="/"?c:Yn([c,l.encodeLocation?l.encodeLocation(N.pathnameBase).pathname:N.pathnameBase])})),a,t,r);return n&&v?j.createElement(Ql.Provider,{value:{location:ls({pathname:"/",search:"",hash:"",state:null,key:"default"},f),navigationType:Hn.Pop}},v):v}function l0(){let e=m0(),n=Yx(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),t=e instanceof Error?e.stack:null,l={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return j.createElement(j.Fragment,null,j.createElement("h2",null,"Unexpected Application Error!"),j.createElement("h3",{style:{fontStyle:"italic"}},n),t?j.createElement("pre",{style:l},t):null,null)}const a0=j.createElement(l0,null);class i0 extends j.Component{constructor(n){super(n),this.state={location:n.location,revalidation:n.revalidation,error:n.error}}static getDerivedStateFromError(n){return{error:n}}static getDerivedStateFromProps(n,t){return t.location!==n.location||t.revalidation!=="idle"&&n.revalidation==="idle"?{error:n.error,location:n.location,revalidation:n.revalidation}:{error:n.error!==void 0?n.error:t.error,location:t.location,revalidation:n.revalidation||t.revalidation}}componentDidCatch(n,t){console.error("React Router caught the following error during render",n,t)}render(){return this.state.error!==void 0?j.createElement(An.Provider,{value:this.props.routeContext},j.createElement(om.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function o0(e){let{routeContext:n,match:t,children:r}=e,l=j.useContext(Fo);return l&&l.static&&l.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(l.staticContext._deepestRenderedBoundaryId=t.route.id),j.createElement(An.Provider,{value:n},r)}function c0(e,n,t,r){var l;if(n===void 0&&(n=[]),t===void 0&&(t=null),r===void 0&&(r=null),e==null){var a;if(!t)return null;if(t.errors)e=t.matches;else if((a=r)!=null&&a.v7_partialHydration&&n.length===0&&!t.initialized&&t.matches.length>0)e=t.matches;else return null}let i=e,o=(l=t)==null?void 0:l.errors;if(o!=null){let f=i.findIndex(d=>d.route.id&&(o==null?void 0:o[d.route.id])!==void 0);f>=0||oe(!1),i=i.slice(0,Math.min(i.length,f+1))}let c=!1,u=-1;if(t&&r&&r.v7_partialHydration)for(let f=0;f<i.length;f++){let d=i[f];if((d.route.HydrateFallback||d.route.hydrateFallbackElement)&&(u=f),d.route.id){let{loaderData:p,errors:x}=t,y=d.route.loader&&p[d.route.id]===void 0&&(!x||x[d.route.id]===void 0);if(d.route.lazy||y){c=!0,u>=0?i=i.slice(0,u+1):i=[i[0]];break}}}return i.reduceRight((f,d,p)=>{let x,y=!1,v=null,N=null;t&&(x=o&&d.route.id?o[d.route.id]:void 0,v=d.route.errorElement||a0,c&&(u<0&&p===0?(p0("route-fallback"),y=!0,N=null):u===p&&(y=!0,N=d.route.hydrateFallbackElement||null)));let m=n.concat(i.slice(0,p+1)),h=()=>{let g;return x?g=v:y?g=N:d.route.Component?g=j.createElement(d.route.Component,null):d.route.element?g=d.route.element:g=f,j.createElement(o0,{match:d,routeContext:{outlet:f,matches:m,isDataRoute:t!=null},children:g})};return t&&(d.route.ErrorBoundary||d.route.errorElement||p===0)?j.createElement(i0,{location:t.location,revalidation:t.revalidation,component:v,error:x,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0}}):h()},null)}var dm=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(dm||{}),fm=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(fm||{});function u0(e){let n=j.useContext(Fo);return n||oe(!1),n}function d0(e){let n=j.useContext(e0);return n||oe(!1),n}function f0(e){let n=j.useContext(An);return n||oe(!1),n}function mm(e){let n=f0(),t=n.matches[n.matches.length-1];return t.route.id||oe(!1),t.route.id}function m0(){var e;let n=j.useContext(om),t=d0(),r=mm();return n!==void 0?n:(e=t.errors)==null?void 0:e[r]}function h0(){let{router:e}=u0(dm.UseNavigateStable),n=mm(fm.UseNavigateStable),t=j.useRef(!1);return cm(()=>{t.current=!0}),j.useCallback(function(l,a){a===void 0&&(a={}),t.current&&(typeof l=="number"?e.navigate(l):e.navigate(l,ls({fromRouteId:n},a)))},[e,n])}const mu={};function p0(e,n,t){mu[e]||(mu[e]=!0)}function x0(e,n){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function Ir(e){let{to:n,replace:t,state:r,relative:l}=e;ir()||oe(!1);let{future:a,static:i}=j.useContext(st),{matches:o}=j.useContext(An),{pathname:c}=or(),u=We(),f=Do(n,zo(o,a.v7_relativeSplatPath),c,l==="path"),d=JSON.stringify(f);return j.useEffect(()=>u(JSON.parse(d),{replace:t,state:r,relative:l}),[u,d,l,t,r]),null}function ee(e){oe(!1)}function g0(e){let{basename:n="/",children:t=null,location:r,navigationType:l=Hn.Pop,navigator:a,static:i=!1,future:o}=e;ir()&&oe(!1);let c=n.replace(/^\/*/,"/"),u=j.useMemo(()=>({basename:c,navigator:a,static:i,future:ls({v7_relativeSplatPath:!1},o)}),[c,o,a,i]);typeof r=="string"&&(r=ar(r));let{pathname:f="/",search:d="",hash:p="",state:x=null,key:y="default"}=r,v=j.useMemo(()=>{let N=Mo(f,c);return N==null?null:{location:{pathname:N,search:d,hash:p,state:x,key:y},navigationType:l}},[c,f,d,p,x,y,l]);return v==null?null:j.createElement(st.Provider,{value:u},j.createElement(Ql.Provider,{children:t,value:v}))}function y0(e){let{children:n,location:t}=e;return r0(Li(n),t)}new Promise(()=>{});function Li(e,n){n===void 0&&(n=[]);let t=[];return j.Children.forEach(e,(r,l)=>{if(!j.isValidElement(r))return;let a=[...n,l];if(r.type===j.Fragment){t.push.apply(t,Li(r.props.children,a));return}r.type!==ee&&oe(!1),!r.props.index||!r.props.children||oe(!1);let i={id:r.props.id||a.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(i.children=Li(r.props.children,a)),t.push(i)}),t}/**
 * React Router DOM v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ti(){return Ti=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},Ti.apply(null,arguments)}function v0(e,n){if(e==null)return{};var t={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(n.indexOf(r)!==-1)continue;t[r]=e[r]}return t}function w0(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function j0(e,n){return e.button===0&&(!n||n==="_self")&&!w0(e)}const N0=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],b0="6";try{window.__reactRouterVersion=b0}catch{}const k0="startTransition",hu=ph[k0];function S0(e){let{basename:n,children:t,future:r,window:l}=e,a=j.useRef();a.current==null&&(a.current=_x({window:l,v5Compat:!0}));let i=a.current,[o,c]=j.useState({action:i.action,location:i.location}),{v7_startTransition:u}=r||{},f=j.useCallback(d=>{u&&hu?hu(()=>c(d)):c(d)},[c,u]);return j.useLayoutEffect(()=>i.listen(f),[i,f]),j.useEffect(()=>x0(r),[r]),j.createElement(g0,{basename:n,children:t,location:o.location,navigationType:o.action,navigator:i,future:r})}const E0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",_0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,B=j.forwardRef(function(n,t){let{onClick:r,relative:l,reloadDocument:a,replace:i,state:o,target:c,to:u,preventScrollReset:f,viewTransition:d}=n,p=v0(n,N0),{basename:x}=j.useContext(st),y,v=!1;if(typeof u=="string"&&_0.test(u)&&(y=u,E0))try{let g=new URL(window.location.href),b=u.startsWith("//")?new URL(g.protocol+u):new URL(u),S=Mo(b.pathname,x);b.origin===g.origin&&S!=null?u=S+b.search+b.hash:v=!0}catch{}let N=n0(u,{relative:l}),m=C0(u,{replace:i,state:o,target:c,preventScrollReset:f,relative:l,viewTransition:d});function h(g){r&&r(g),g.defaultPrevented||m(g)}return j.createElement("a",Ti({},p,{href:y||N,onClick:v||a?r:h,ref:t,target:c}))});var pu;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(pu||(pu={}));var xu;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(xu||(xu={}));function C0(e,n){let{target:t,replace:r,state:l,preventScrollReset:a,relative:i,viewTransition:o}=n===void 0?{}:n,c=We(),u=or(),f=um(e,{relative:i});return j.useCallback(d=>{if(j0(d,t)){d.preventDefault();let p=r!==void 0?r:kl(u)===kl(f);c(e,{replace:p,state:l,preventScrollReset:a,relative:i,viewTransition:o})}},[u,c,f,r,l,t,e,a,i,o])}/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hm=(...e)=>e.filter((n,t,r)=>!!n&&n.trim()!==""&&r.indexOf(n)===t).join(" ").trim();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P0=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R0=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(n,t,r)=>r?r.toUpperCase():t.toLowerCase());/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gu=e=>{const n=R0(e);return n.charAt(0).toUpperCase()+n.slice(1)};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _a={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0=e=>{for(const n in e)if(n.startsWith("aria-")||n==="role"||n==="title")return!0;return!1},L0=j.createContext({}),T0=()=>j.useContext(L0),A0=j.forwardRef(({color:e,size:n,strokeWidth:t,absoluteStrokeWidth:r,className:l="",children:a,iconNode:i,...o},c)=>{const{size:u=24,strokeWidth:f=2,absoluteStrokeWidth:d=!1,color:p="currentColor",className:x=""}=T0()??{},y=r??d?Number(t??f)*24/Number(n??u):t??f;return j.createElement("svg",{ref:c,..._a,width:n??u??_a.width,height:n??u??_a.height,stroke:e??p,strokeWidth:y,className:hm("lucide",x,l),...!a&&!O0(o)&&{"aria-hidden":"true"},...o},[...i.map(([v,N])=>j.createElement(v,N)),...Array.isArray(a)?a:[a]])});/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=(e,n)=>{const t=j.forwardRef(({className:r,...l},a)=>j.createElement(A0,{ref:a,iconNode:n,className:hm(`lucide-${P0(gu(e))}`,`lucide-${e}`,r),...l}));return t.displayName=gu(e),t};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M0=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],z0=D("activity",M0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D0=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Ln=D("arrow-left",D0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],ge=D("arrow-right",F0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],U0=D("arrow-up-right",I0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],B0=D("badge-check",$0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],Sl=D("boxes",H0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0=[["path",{d:"M16 14v2.2l1.6 1",key:"fo4ql5"}],["path",{d:"M16 2v3",key:"otl347"}],["path",{d:"M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338",key:"7hb8p4"}],["path",{d:"M3 9h5.859",key:"numkqi"}],["path",{d:"M8 2v3",key:"1ioesn"}],["circle",{cx:"16",cy:"16",r:"6",key:"qoo3c4"}]],ht=D("calendar-clock",V0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 13h.01",key:"1sbv64"}],["path",{d:"M12 13h.01",key:"y0uutt"}],["path",{d:"M16 13h.01",key:"wip0gl"}],["path",{d:"M8 17h.01",key:"p3bg7i"}],["path",{d:"M12 17h.01",key:"p32p05"}],["path",{d:"M16 17h.01",key:"ql8jdd"}]],q0=D("calendar-days",W0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q0=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],K0=D("chevron-down",Q0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],X0=D("circle-alert",G0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J0=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],Y0=D("circle-check-big",J0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Io=D("circle-check",Z0);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]],ng=D("clock",eg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]],rg=D("credit-card",tg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],El=D("eye-off",sg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],as=D("eye",lg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],ig=D("file-text",ag);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],yu=D("house",og);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=[["path",{d:"M6 3h12",key:"ggurg9"}],["path",{d:"M6 8h12",key:"6g4wlu"}],["path",{d:"m6 13 8.5 8",key:"u1kupk"}],["path",{d:"M6 13h3",key:"wdp6ag"}],["path",{d:"M9 13c6.667 0 6.667-10 0-10",key:"1nkvk2"}]],ug=D("indian-rupee",cg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]],fg=D("layout-dashboard",dg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]],Ai=D("lock-keyhole",mg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Ur=D("lock",hg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],vu=D("log-out",pg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],_l=D("mail",xg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],yg=D("menu",gg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=[["path",{d:"M5 12h14",key:"1ays0h"}]],pm=D("minus",vg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],Xe=D("package",wg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],Ng=D("phone",jg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["path",{d:"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z",key:"wa1lgi"}],["path",{d:"m8.5 8.5 7 7",key:"rvfmvr"}]],kg=D("pill",bg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Gl=D("plus",Sg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eg=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],_g=D("printer",Eg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cg=[["path",{d:"M12 17V7",key:"pyj7ub"}],["path",{d:"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8",key:"1elt7d"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",key:"ycz6yz"}]],Pg=D("receipt",Cg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rg=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],nr=D("refresh-cw",Rg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Og=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],_n=D("search",Og);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lg=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ze=D("shield-check",Lg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg=[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]],pt=D("shopping-bag",Tg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],Xs=D("shopping-cart",Ag);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],zg=D("sliders-horizontal",Mg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dg=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],xm=D("trash-2",Dg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fg=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],Ig=D("trending-up",Fg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ug=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],gn=D("triangle-alert",Ug);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $g=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]],gm=D("truck",$g);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],yn=D("user",Bg);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hg=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Vg=D("x",Hg);function ym(e,n){return function(){return e.apply(n,arguments)}}const{toString:Wg}=Object.prototype,{getPrototypeOf:tr}=Object,{iterator:hs,toStringTag:vm}=Symbol,Cl=(({hasOwnProperty:e})=>(n,t)=>e.call(n,t))(Object.prototype),is=(e,n)=>{let t=e;const r=[];for(;t!=null&&t!==Object.prototype;){if(r.indexOf(t)!==-1)return!1;if(r.push(t),Cl(t,n))return!0;t=tr(t)}return!1},qg=(e,n)=>e!=null&&is(e,n)?e[n]:void 0,Uo=(e=>n=>{const t=Wg.call(n);return e[t]||(e[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),en=e=>(e=e.toLowerCase(),n=>Uo(n)===e),Xl=e=>n=>typeof n===e,{isArray:Nt}=Array,bt=Xl("undefined");function cr(e){return e!==null&&!bt(e)&&e.constructor!==null&&!bt(e.constructor)&&De(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}const wm=en("ArrayBuffer");function Qg(e){let n;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?n=ArrayBuffer.isView(e):n=e&&e.buffer&&wm(e.buffer),n}const Kg=Xl("string"),De=Xl("function"),jm=Xl("number"),ur=e=>e!==null&&typeof e=="object",Gg=e=>e===!0||e===!1,Js=e=>{if(!ur(e))return!1;const n=tr(e);return(n===null||n===Object.prototype||tr(n)===null)&&!is(e,vm)&&!is(e,hs)},Xg=e=>{if(!ur(e)||cr(e))return!1;try{return Object.keys(e).length===0&&Object.getPrototypeOf(e)===Object.prototype}catch{return!1}},Jg=en("Date"),Yg=en("File"),Zg=e=>!!(e&&typeof e.uri<"u"),ey=e=>e&&typeof e.getParts<"u",ny=en("Blob"),ty=en("FileList"),ry=en("Set"),sy=e=>ur(e)&&De(e.pipe);function ly(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const wu=ly(),ju=typeof wu.FormData<"u"?wu.FormData:void 0,ay=e=>{if(!e)return!1;if(ju&&e instanceof ju)return!0;const n=tr(e);if(!n||n===Object.prototype||!De(e.append))return!1;const t=Uo(e);return t==="formdata"||t==="object"&&De(e.toString)&&e.toString()==="[object FormData]"},iy=en("URLSearchParams"),[oy,cy,uy,dy]=["ReadableStream","Request","Response","Headers"].map(en),fy=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function ps(e,n,{allOwnKeys:t=!1}={}){if(e===null||typeof e>"u")return;let r,l;if(typeof e!="object"&&(e=[e]),Nt(e))for(r=0,l=e.length;r<l;r++)n.call(null,e[r],r,e);else{if(cr(e))return;const a=t?Object.getOwnPropertyNames(e):Object.keys(e),i=a.length;let o;for(r=0;r<i;r++)o=a[r],n.call(null,e[o],o,e)}}function Nm(e,n){if(cr(e))return null;n=n.toLowerCase();const t=Object.keys(e);let r=t.length,l;for(;r-- >0;)if(l=t[r],n===l.toLowerCase())return l;return null}const dt=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,bm=e=>!bt(e)&&e!==dt;function Mi(...e){const{caseless:n,skipUndefined:t}=bm(this)&&this||{},r={},l=(a,i)=>{if(i==="__proto__"||i==="constructor"||i==="prototype")return;const o=n&&typeof i=="string"&&Nm(r,i)||i,c=Cl(r,o)?r[o]:void 0;Js(c)&&Js(a)?r[o]=Mi(c,a):Js(a)?r[o]=Mi({},a):Nt(a)?r[o]=a.slice():(!t||!bt(a))&&(r[o]=a)};for(let a=0,i=e.length;a<i;a++){const o=e[a];if(!o||cr(o)||(ps(o,l),typeof o!="object"||Nt(o)))continue;const c=Object.getOwnPropertySymbols(o);for(let u=0;u<c.length;u++){const f=c[u];ky.call(o,f)&&l(o[f],f)}}return r}const my=(e,n,t,{allOwnKeys:r}={})=>(ps(n,(l,a)=>{t&&De(l)?Object.defineProperty(e,a,{__proto__:null,value:ym(l,t),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(e,a,{__proto__:null,value:l,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:r}),e),hy=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),py=(e,n,t,r)=>{e.prototype=Object.create(n.prototype,r),Object.defineProperty(e.prototype,"constructor",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(e,"super",{__proto__:null,value:n.prototype}),t&&Object.assign(e.prototype,t)},xy=(e,n,t,r)=>{let l,a,i;const o={};if(n=n||{},e==null)return n;do{for(l=Object.getOwnPropertyNames(e),a=l.length;a-- >0;)i=l[a],(!r||r(i,e,n))&&!o[i]&&(n[i]=e[i],o[i]=!0);e=t!==!1&&tr(e)}while(e&&(!t||t(e,n))&&e!==Object.prototype);return n},gy=(e,n,t)=>{e=String(e),(t===void 0||t>e.length)&&(t=e.length),t-=n.length;const r=e.indexOf(n,t);return r!==-1&&r===t},yy=e=>{if(!e)return null;if(Nt(e))return e;let n=e.length;if(!jm(n))return null;const t=new Array(n);for(;n-- >0;)t[n]=e[n];return t},vy=(e=>n=>e&&n instanceof e)(typeof Uint8Array<"u"&&tr(Uint8Array)),wy=(e,n)=>{const r=(e&&e[hs]).call(e);let l;for(;(l=r.next())&&!l.done;){const a=l.value;n.call(e,a[0],a[1])}},jy=(e,n)=>{let t;const r=[];for(;(t=e.exec(n))!==null;)r.push(t);return r},Ny=en("HTMLFormElement"),by=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,r,l){return r.toUpperCase()+l}),{propertyIsEnumerable:ky}=Object.prototype,Sy=en("RegExp"),km=(e,n)=>{const t=Object.getOwnPropertyDescriptors(e),r={};ps(t,(l,a)=>{let i;(i=n(l,a,e))!==!1&&(r[a]=i||l)}),Object.defineProperties(e,r)},Ey=e=>{km(e,(n,t)=>{if(De(e)&&["arguments","caller","callee"].includes(t))return!1;const r=e[t];if(De(r)){if(n.enumerable=!1,"writable"in n){n.writable=!1;return}n.set||(n.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},_y=(e,n)=>{const t={},r=l=>{l.forEach(a=>{t[a]=!0})};return Nt(e)?r(e):r(String(e).split(n)),t},Cy=()=>{},Py=(e,n)=>e!=null&&Number.isFinite(e=+e)?e:n;function Ry(e){return!!(e&&De(e.append)&&e[vm]==="FormData"&&e[hs])}const Oy=e=>{const n=new WeakSet,t=r=>{if(ur(r)){if(n.has(r))return;if(cr(r))return r;if(!("toJSON"in r)){n.add(r);let l;if(ry(r)){l=[];for(const a of r){const i=t(a);!bt(i)&&l.push(i)}}else l=Nt(r)?[]:{},ps(r,(a,i)=>{const o=t(a);!bt(o)&&(l[i]=o)});return n.delete(r),l}}return r};return t(e)},Ly=en("AsyncFunction"),Ty=e=>e&&(ur(e)||De(e))&&De(e.then)&&De(e.catch),Sm=((e,n)=>e?setImmediate:n?((t,r)=>(dt.addEventListener("message",({source:l,data:a})=>{l===dt&&a===t&&r.length&&r.shift()()},!1),l=>{r.push(l),dt.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",De(dt.postMessage)),Ay=typeof queueMicrotask<"u"?queueMicrotask.bind(dt):typeof process<"u"&&process.nextTick||Sm,Em=e=>e!=null&&De(e[hs]),My=e=>e!=null&&is(e,hs)&&Em(e),w={isArray:Nt,isArrayBuffer:wm,isBuffer:cr,isFormData:ay,isArrayBufferView:Qg,isString:Kg,isNumber:jm,isBoolean:Gg,isObject:ur,isPlainObject:Js,isEmptyObject:Xg,isReadableStream:oy,isRequest:cy,isResponse:uy,isHeaders:dy,isUndefined:bt,isDate:Jg,isFile:Yg,isReactNativeBlob:Zg,isReactNative:ey,isBlob:ny,isRegExp:Sy,isFunction:De,isStream:sy,isURLSearchParams:iy,isTypedArray:vy,isFileList:ty,forEach:ps,merge:Mi,extend:my,trim:fy,stripBOM:hy,inherits:py,toFlatObject:xy,kindOf:Uo,kindOfTest:en,endsWith:gy,toArray:yy,forEachEntry:wy,matchAll:jy,isHTMLForm:Ny,hasOwnProperty:Cl,hasOwnProp:Cl,hasOwnInPrototypeChain:is,getSafeProp:qg,reduceDescriptors:km,freezeMethods:Ey,toObjectSet:_y,toCamelCase:by,noop:Cy,toFiniteNumber:Py,findKey:Nm,global:dt,isContextDefined:bm,isSpecCompliantForm:Ry,toJSONObject:Oy,isAsyncFn:Ly,isThenable:Ty,setImmediate:Sm,asap:Ay,isIterable:Em,isSafeIterable:My},zy=w.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),Dy=e=>{const n={};let t,r,l;return e&&e.split(`
`).forEach(function(i){l=i.indexOf(":"),t=i.substring(0,l).trim().toLowerCase(),r=i.substring(l+1).trim();const o=w.hasOwnProp(n,t);!t||o&&w.hasOwnProp(zy,t)||(t==="set-cookie"?o?n[t].push(r):n[t]=[r]:n[t]=o?n[t]+", "+r:r)}),n};function Fy(e){let n=0,t=e.length;for(;n<t;){const r=e.charCodeAt(n);if(r!==9&&r!==32)break;n+=1}for(;t>n;){const r=e.charCodeAt(t-1);if(r!==9&&r!==32)break;t-=1}return n===0&&t===e.length?e:e.slice(n,t)}const Iy=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),Uy=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function $o(e,n){return w.isArray(e)?e.map(t=>$o(t,n)):Fy(String(e).replace(n,""))}const $y=e=>$o(e,Iy),By=e=>$o(e,Uy);function _m(e){const n=Object.create(null);return w.forEach(e.toJSON(),(t,r)=>{n[r]=By(t)}),n}const Nu=Symbol("internals");function jr(e){return e&&String(e).trim().toLowerCase()}function Ys(e){return e===!1||e==null?e:w.isArray(e)?e.map(Ys):$y(String(e))}function Hy(e){const n=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;for(;r=t.exec(e);)n[r[1]]=r[2];return n}const Vy=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function Ca(e){let n=0,t=e.length;for(;n<t;){const r=e.charCodeAt(n);if(r!==9&&r!==32)break;n+=1}for(;t>n;){const r=e.charCodeAt(t-1);if(r!==9&&r!==32)break;t-=1}return n===0&&t===e.length?e:e.slice(n,t)}function Wy(e){const n=e.length-1;if(n<1||e.charCodeAt(0)!==34||e.charCodeAt(n)!==34)return e;let t="";for(let r=1;r<n;r++){const l=e.charCodeAt(r);if(l===34||l===92&&(r+=1,r>=n))return e;t+=e[r]}return t}function qy(e){const n=Object.create(null),t=String(e);let r=0,l=!1,a=!1;function i(o){const c=Ca(t.slice(r,o)),u=c.indexOf("=");if(u<1)return;const f=Ca(c.slice(0,u));if(!Vy.test(f))return;const d=f.toLowerCase();if(d==="__proto__"||d==="constructor"||d==="prototype")return;const p=Ca(c.slice(u+1));n[d]=Wy(p)}for(let o=0;o<t.length;o++){const c=t.charCodeAt(o);l?a?a=!1:c===92?a=!0:c===34&&(l=!1):c===34?l=!0:(c===44||c===59)&&(i(o),r=o+1)}return i(t.length),n}const Qy=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());function Pa(e,n,t,r,l){if(w.isFunction(r))return r.call(this,n,t);if(l&&(n=t),!!w.isString(n)){if(w.isString(r))return n.indexOf(r)!==-1;if(w.isRegExp(r))return r.test(n)}}function Ky(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(n,t,r)=>t.toUpperCase()+r)}function Gy(e,n){const t=w.toCamelCase(" "+n);["get","set","has"].forEach(r=>{Object.defineProperty(e,r+t,{__proto__:null,value:function(l,a,i){return this[r].call(this,n,l,a,i)},configurable:!0})})}let be=class{constructor(n){n&&this.set(n)}set(n,t,r){const l=this;function a(o,c,u){const f=jr(c);if(!f)return;const d=w.findKey(l,f);(!d||l[d]===void 0||u===!0||u===void 0&&l[d]!==!1)&&(l[d||c]=Ys(o))}const i=(o,c)=>w.forEach(o,(u,f)=>a(u,f,c));if(w.isPlainObject(n)||n instanceof this.constructor)i(n,t);else if(w.isString(n)&&(n=n.trim())&&!Qy(n))i(Dy(n),t);else if(w.isObject(n)&&w.isSafeIterable(n)){let o=Object.create(null),c,u;for(const f of n){if(!w.isArray(f))throw new TypeError("Object iterator must return a key-value pair");u=f[0],w.hasOwnProp(o,u)?(c=o[u],o[u]=w.isArray(c)?[...c,f[1]]:[c,f[1]]):o[u]=f[1]}i(o,t)}else n!=null&&a(t,n,r);return this}get(n,t){if(n=jr(n),n){const r=w.findKey(this,n);if(r){const l=this[r];if(!t)return l;if(t===!0)return Hy(l);if(w.isFunction(t))return t.call(this,l,r);if(w.isRegExp(t))return t.exec(l);throw new TypeError("parser must be boolean|regexp|function")}}}has(n,t){if(n=jr(n),n){const r=w.findKey(this,n);return!!(r&&this[r]!==void 0&&(!t||Pa(this,this[r],r,t)))}return!1}delete(n,t){const r=this;let l=!1;function a(i){if(i=jr(i),i){const o=w.findKey(r,i);o&&(!t||Pa(r,r[o],o,t))&&(delete r[o],l=!0)}}return w.isArray(n)?n.forEach(a):a(n),l}clear(n){const t=Object.keys(this);let r=t.length,l=!1;for(;r--;){const a=t[r];(!n||Pa(this,this[a],a,n,!0))&&(delete this[a],l=!0)}return l}normalize(n){const t=this,r={};return w.forEach(this,(l,a)=>{const i=w.findKey(r,a);if(i){t[i]=Ys(l),delete t[a];return}const o=n?Ky(a):String(a).trim();o!==a&&delete t[a],t[o]=Ys(l),r[o]=!0}),this}concat(...n){return this.constructor.concat(this,...n)}toJSON(n){const t=Object.create(null);return w.forEach(this,(r,l)=>{r!=null&&r!==!1&&(t[l]=n&&w.isArray(r)?r.join(", "):r)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([n,t])=>n+": "+t).join(`
`)}getSetCookie(){const n=this.get("set-cookie");return w.isArray(n)?n:n==null||n===!1?[]:[n]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(n){return n instanceof this?n:new this(n)}static parseParameters(n){return qy(n)}static concat(n,...t){const r=new this(n);return t.forEach(l=>r.set(l)),r}static accessor(n){const r=(this[Nu]=this[Nu]={accessors:{}}).accessors,l=this.prototype;function a(i){const o=jr(i);r[o]||(Gy(l,i),r[o]=!0)}return w.isArray(n)?n.forEach(a):a(n),this}};be.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);w.reduceDescriptors(be.prototype,({value:e},n)=>{let t=n[0].toUpperCase()+n.slice(1);return{get:()=>e,set(r){this[t]=r}}});w.freezeMethods(be);const Pl="[REDACTED ****]";function Xy(e){if(w.hasOwnProp(e,"toJSON"))return!0;let n=Object.getPrototypeOf(e);for(;n&&n!==Object.prototype;){if(w.hasOwnProp(n,"toJSON"))return!0;n=Object.getPrototypeOf(n)}return!1}function Jy(e,n){const t=new Set(n.map(a=>String(a).toLowerCase())),r=[],l=a=>{if(a===null||typeof a!="object"||w.isBuffer(a))return a;if(r.indexOf(a)!==-1)return;a instanceof be&&(a=a.toJSON()),r.push(a);let i;if(w.isArray(a))i=[],a.forEach((o,c)=>{const u=l(o);w.isUndefined(u)||(i[c]=u)});else{if(!w.isPlainObject(a)&&Xy(a))return r.pop(),a;i=Object.create(null);for(const[o,c]of Object.entries(a)){const u=t.has(o.toLowerCase())?Pl:l(c);w.isUndefined(u)||(i[o]=u)}}return r.pop(),i};return l(e)}function bu(e){try{return String(e)}catch{return""}}function Yy(e){return e.errors.map(t=>{try{return t&&t.message?bu(t.message):bu(t)}catch{return""}}).filter(Boolean).join("; ")||e.name||"AggregateError"}let C=class Cm extends Error{static from(n,t,r,l,a,i){let o=n.message;!o&&w.isArray(n.errors)&&n.errors.length&&(o=Yy(n));const c=new Cm(o,t||n.code,r,l,a);return Object.defineProperty(c,"cause",{__proto__:null,value:n,writable:!0,enumerable:!1,configurable:!0}),c.name=n.name,n.status!=null&&c.status==null&&(c.status=n.status),i&&Object.assign(c,i),c}constructor(n,t,r,l,a){super(n),Object.defineProperty(this,"message",{__proto__:null,value:n,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,t&&(this.code=t),r&&(this.config=r),l&&(this.request=l),a&&(this.response=a,this.status=a.status)}toJSON(){const n=this.config,t=n&&w.hasOwnProp(n,"redact")?n.redact:void 0,r=w.isArray(t)&&t.length>0?Jy(n,t):w.toJSONObject(n);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:r,code:this.code,status:this.status}}};C.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";C.ERR_BAD_OPTION="ERR_BAD_OPTION";C.ECONNABORTED="ECONNABORTED";C.ETIMEDOUT="ETIMEDOUT";C.ECONNREFUSED="ECONNREFUSED";C.ERR_NETWORK="ERR_NETWORK";C.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";C.ERR_DEPRECATED="ERR_DEPRECATED";C.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";C.ERR_BAD_REQUEST="ERR_BAD_REQUEST";C.ERR_CANCELED="ERR_CANCELED";C.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";C.ERR_INVALID_URL="ERR_INVALID_URL";C.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const Zy=null,Pm=100;function zi(e){return w.isPlainObject(e)||w.isArray(e)}function Rm(e){return w.endsWith(e,"[]")?e.slice(0,-2):e}function Ra(e,n,t){return e?e.concat(n).map(function(l,a){return l=Rm(l),!t&&a?"["+l+"]":l}).join(t?".":""):n}function ev(e){return w.isArray(e)&&!e.some(zi)}const nv=w.toFlatObject(w,{},null,function(n){return/^is[A-Z]/.test(n)});function Jl(e,n,t){if(!w.isObject(e))throw new TypeError("target must be an object");n=n||new FormData,t=w.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(h,g){return!w.isUndefined(g[h])});const r=t.metaTokens,l=t.visitor||y,a=t.dots,i=t.indexes,o=t.Blob||typeof Blob<"u"&&Blob,c=t.maxDepth===void 0?Pm:t.maxDepth,u=o&&w.isSpecCompliantForm(n),f=[];if(!w.isFunction(l))throw new TypeError("visitor must be a function");function d(m){if(m===null)return"";if(w.isDate(m))return m.toISOString();if(w.isBoolean(m))return m.toString();if(!u&&w.isBlob(m))throw new C("Blob is not supported. Use a Buffer instead.");if(w.isArrayBuffer(m)||w.isTypedArray(m)){if(u&&typeof o=="function")return new o([m]);throw new C("Blob is not supported. Use a Buffer instead.",C.ERR_NOT_SUPPORT)}return m}function p(m){if(m>c)throw new C("Object is too deeply nested ("+m+" levels). Max depth: "+c,C.ERR_FORM_DATA_DEPTH_EXCEEDED)}function x(m,h){if(c===1/0)return JSON.stringify(m);const g=[];return JSON.stringify(m,function(S,k){if(!w.isObject(k))return k;for(;g.length&&g[g.length-1]!==this;)g.pop();return g.push(k),p(h+g.length-1),k})}function y(m,h,g){let b=m;if(w.isReactNative(n)&&w.isReactNativeBlob(m))return n.append(Ra(g,h,a),d(m)),!1;if(m&&!g&&typeof m=="object"){if(w.endsWith(h,"{}"))h=r?h:h.slice(0,-2),m=x(m,1);else if(w.isArray(m)&&ev(m)||(w.isFileList(m)||w.endsWith(h,"[]"))&&(b=w.toArray(m)))return h=Rm(h),b.forEach(function(k,_){!(w.isUndefined(k)||k===null)&&n.append(i===!0?Ra([h],_,a):i===null?h:h+"[]",d(k))}),!1}return zi(m)?!0:(n.append(Ra(g,h,a),d(m)),!1)}const v=Object.assign(nv,{defaultVisitor:y,convertValue:d,isVisitable:zi});function N(m,h,g=0){if(!w.isUndefined(m)){if(p(g),f.indexOf(m)!==-1)throw new Error("Circular reference detected in "+h.join("."));f.push(m),w.forEach(m,function(S,k){(!(w.isUndefined(S)||S===null)&&l.call(n,S,w.isString(k)?k.trim():k,h,v))===!0&&N(S,h?h.concat(k):[k],g+1)}),f.pop()}}if(!w.isObject(e))throw new TypeError("data must be an object");return N(e),n}function ku(e){const n={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(e).replace(/[!'()~]|%20/g,function(r){return n[r]})}function Bo(e,n){this._pairs=[],e&&Jl(e,this,n)}const Om=Bo.prototype;Om.append=function(n,t){this._pairs.push([n,t])};Om.toString=function(n){const t=n?r=>n.call(this,r,ku):ku;return this._pairs.map(function(l){return t(l[0])+"="+t(l[1])},"").join("&")};function tv(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function Lm(e,n,t){if(!n)return e;e=e||"";const r=w.isFunction(t)?{serialize:t}:t,l=w.getSafeProp(r,"encode")||tv,a=w.getSafeProp(r,"serialize");let i;if(a?i=a(n,r):i=w.isURLSearchParams(n)?n.toString():new Bo(n,r).toString(l),i){const o=e.indexOf("#");o!==-1&&(e=e.slice(0,o)),e+=(e.indexOf("?")===-1?"?":"&")+i}return e}class Su{constructor(){this.handlers=[]}use(n,t,r){return this.handlers.push({fulfilled:n,rejected:t,synchronous:r?r.synchronous:!1,runWhen:r?r.runWhen:null}),this.handlers.length-1}eject(n){this.handlers[n]&&(this.handlers[n]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(n){w.forEach(this.handlers,function(r){r!==null&&n(r)})}}const Ho={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},rv=typeof URLSearchParams<"u"?URLSearchParams:Bo,sv=typeof FormData<"u"?FormData:null,lv=typeof Blob<"u"?Blob:null,av={isBrowser:!0,classes:{URLSearchParams:rv,FormData:sv,Blob:lv},protocols:["http","https","file","blob","url","data"]},Vo=typeof window<"u"&&typeof document<"u",Di=typeof navigator=="object"&&navigator||void 0,iv=Vo&&(!Di||["ReactNative","NativeScript","NS"].indexOf(Di.product)<0),ov=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",cv=Vo&&window.location.href||"http://localhost",uv=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Vo,hasStandardBrowserEnv:iv,hasStandardBrowserWebWorkerEnv:ov,navigator:Di,origin:cv},Symbol.toStringTag,{value:"Module"})),pe={...uv,...av};function dv(e,n){return Jl(e,new pe.classes.URLSearchParams,{visitor:function(t,r,l,a){return pe.isNode&&w.isBuffer(t)?(this.append(r,t.toString("base64")),!1):a.defaultVisitor.apply(this,arguments)},...n})}const Eu=Pm;function Tm(e){if(e>Eu)throw new C("FormData field is too deeply nested ("+e+" levels). Max depth: "+Eu,C.ERR_FORM_DATA_DEPTH_EXCEEDED)}function fv(e){const n=[],t=/[^.[\]]+|\[([^.[\]]*)]/g;let r;for(;(r=t.exec(e))!==null;)Tm(n.length),n.push(r[0]==="[]"?"":r[1]||r[0]);return n}function mv(e){const n={},t=Object.keys(e);let r;const l=t.length;let a;for(r=0;r<l;r++)a=t[r],n[a]=e[a];return n}function Am(e){function n(t,r,l,a){Tm(a);let i=t[a++];if(i==="__proto__")return!0;const o=Number.isFinite(+i),c=a>=t.length;return i=!i&&w.isArray(l)?l.length:i,c?(w.hasOwnProp(l,i)?l[i]=w.isArray(l[i])?l[i].concat(r):[l[i],r]:l[i]=r,!o):((!w.hasOwnProp(l,i)||!w.isObject(l[i]))&&(l[i]=[]),n(t,r,l[i],a)&&w.isArray(l[i])&&(l[i]=mv(l[i])),!o)}if(w.isFormData(e)&&w.isFunction(e.entries)){const t={};return w.forEachEntry(e,(r,l)=>{n(fv(r),l,t,0)}),t}return null}const Pt=(e,n)=>e!=null&&w.hasOwnProp(e,n)?e[n]:void 0;function hv(e,n,t){if(w.isString(e))try{return(n||JSON.parse)(e),w.trim(e)}catch(r){if(r.name!=="SyntaxError")throw r}return(t||JSON.stringify)(e)}const xs={transitional:Ho,adapter:["xhr","http","fetch"],transformRequest:[function(n,t){const r=t.getContentType()||"",l=r.indexOf("application/json")>-1,a=w.isObject(n);if(a&&w.isHTMLForm(n)&&(n=new FormData(n)),w.isFormData(n))return l?JSON.stringify(Am(n)):n;if(w.isArrayBuffer(n)||w.isBuffer(n)||w.isStream(n)||w.isFile(n)||w.isBlob(n)||w.isReadableStream(n))return n;if(w.isArrayBufferView(n))return n.buffer;if(w.isURLSearchParams(n))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),n.toString();let o;if(a){const c=Pt(this,"formSerializer");if(r.indexOf("application/x-www-form-urlencoded")>-1)return dv(n,c).toString();if((o=w.isFileList(n))||r.indexOf("multipart/form-data")>-1){const u=Pt(this,"env"),f=u&&u.FormData;return Jl(o?{"files[]":n}:n,f&&new f,c)}}return a||l?(t.setContentType("application/json",!1),hv(n)):n}],transformResponse:[function(n){const t=Pt(this,"transitional")||xs.transitional,r=t&&t.forcedJSONParsing,l=Pt(this,"responseType"),a=l==="json";if(w.isResponse(n)||w.isReadableStream(n))return n;if(n&&w.isString(n)&&(r&&!l||a)){const o=!(t&&t.silentJSONParsing)&&a;try{return JSON.parse(n,Pt(this,"parseReviver"))}catch(c){if(o)throw c.name==="SyntaxError"?C.from(c,C.ERR_BAD_RESPONSE,this,null,Pt(this,"response")):c}}return n}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:pe.classes.FormData,Blob:pe.classes.Blob},validateStatus:function(n){return n>=200&&n<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};w.forEach(["delete","get","head","post","put","patch","query"],e=>{xs.headers[e]={}});function Oa(e,n){const t=this||xs,r=n||t,l=be.from(r.headers);let a=r.data;return w.forEach(e,function(o){a=o.call(t,a,l.normalize(),n?n.status:void 0)}),l.normalize(),a}function Mm(e){return!!(e&&e.__CANCEL__)}let gs=class extends C{constructor(n,t,r){super(n??"canceled",C.ERR_CANCELED,t,r),this.name="CanceledError",this.__CANCEL__=!0}};function zm(e,n,t){const r=t.config.validateStatus;!t.status||!r||r(t.status)?e(t):n(new C("Request failed with status code "+t.status,t.status>=400&&t.status<500?C.ERR_BAD_REQUEST:C.ERR_BAD_RESPONSE,t.config,t.request,t))}function pv(e){const n=/^([-+\w]{1,25}):(?:\/\/)?/.exec(e);return n&&n[1]||""}function xv(e,n){e=e||10;const t=new Array(e),r=new Array(e);let l=0,a=0,i;return n=n!==void 0?n:1e3,function(c){const u=Date.now(),f=r[a];i||(i=u),t[l]=c,r[l]=u;let d=a,p=0;for(;d!==l;)p+=t[d++],d=d%e;if(l=(l+1)%e,l===a&&(a=(a+1)%e),u-i<n)return;const x=f&&u-f;return x?Math.round(p*1e3/x):void 0}}function gv(e,n){let t=0,r=1e3/n,l,a;const i=(u,f=Date.now())=>{t=f,l=null,a&&(clearTimeout(a),a=null),e(...u)};return[(...u)=>{const f=Date.now(),d=f-t;d>=r?i(u,f):(l=u,a||(a=setTimeout(()=>{a=null,i(l)},r-d)))},()=>l&&i(l)]}const Rl=(e,n,t=3)=>{let r=0;const l=xv(50,250);return gv(a=>{if(!a||typeof a.loaded!="number")return;const i=a.loaded,o=a.lengthComputable?a.total:void 0,c=Math.max(0,o!=null?Math.min(i,o):i),u=Math.max(0,c-r),f=l(u);r=Math.max(r,c);const d={loaded:c,total:o,progress:o?c/o:void 0,bytes:u,rate:f||void 0,estimated:f&&o?(o-c)/f:void 0,event:a,lengthComputable:o!=null,[n?"download":"upload"]:!0};e(d)},t)},_u=(e,n)=>{const t=e!=null;return[r=>n[0]({lengthComputable:t,total:e,loaded:r}),n[1]]},Cu=(e,n=w.asap)=>(...t)=>n(()=>e(...t)),yv=pe.hasStandardBrowserEnv?((e,n)=>t=>(t=new URL(t,pe.origin),e.protocol===t.protocol&&e.host===t.host&&(n||e.port===t.port)))(new URL(pe.origin),pe.navigator&&/(msie|trident)/i.test(pe.navigator.userAgent)):()=>!0,vv=pe.hasStandardBrowserEnv?{write(e,n,t,r,l,a,i){if(typeof document>"u")return;const o=[`${e}=${encodeURIComponent(n)}`];w.isNumber(t)&&o.push(`expires=${new Date(t).toUTCString()}`),w.isString(r)&&o.push(`path=${r}`),w.isString(l)&&o.push(`domain=${l}`),a===!0&&o.push("secure"),w.isString(i)&&o.push(`SameSite=${i}`),document.cookie=o.join("; ")},read(e){if(typeof document>"u")return null;const n=document.cookie.split(";");for(let t=0;t<n.length;t++){const r=n[t].replace(/^\s+/,""),l=r.indexOf("=");if(l!==-1&&r.slice(0,l)===e)try{return decodeURIComponent(r.slice(l+1))}catch{return r.slice(l+1)}}return null},remove(e){this.write(e,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function wv(e){return typeof e!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function jv(e,n){if(!n)return e;let t=e.length;for(;t>0&&e.charCodeAt(t-1)===47;)t--;return e.slice(0,t)+"/"+n.replace(/^\/+/,"")}const Nv=/^https?:(?!\/\/)/i,bv=/[\t\n\r]/g;function kv(e){let n=0;for(;n<e.length&&e.charCodeAt(n)<=32;)n++;return e.slice(n)}function Sv(e){return kv(e).replace(bv,"")}function Ev(e){return e&&e.replace(/(^|&)([^=&]*=)?[^&]+/g,(n,t,r="")=>`${t}${r}${Pl}`)}function _v(e){const n=e.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${Pl}@`),t=n.indexOf("#"),l=(t===-1?n:n.slice(0,t)).replace(/([?&][^=&#]*=)[^&#]*/g,`$1${Pl}`);return t===-1?l:`${l}#${Ev(n.slice(t+1))}`}function Pu(e,n){if(typeof e=="string"){const t=Sv(e);if(Nv.test(t))throw new C(`Invalid URL ${JSON.stringify(_v(t))}: missing "//" after protocol`,C.ERR_INVALID_URL,n)}}function Dm(e,n,t,r){Pu(n,r);let l=!wv(n);return e&&(l||t===!1)?(Pu(e,r),jv(e,n)):n}const Ru=e=>e instanceof be?{...e}:e,Cv=e=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(e).concat(Object.getOwnPropertySymbols(e).filter(n=>Object.getOwnPropertyDescriptor(e,n).enumerable)):Object.keys(e);function kt(e,n){e=e||{},n=n||{};const t=Object.create(null);Object.defineProperty(t,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function r(f,d,p,x){return w.isPlainObject(f)&&w.isPlainObject(d)?w.merge.call({caseless:x},f,d):w.isPlainObject(d)?w.merge({},d):w.isArray(d)?d.slice():d}function l(f,d,p,x){if(w.isUndefined(d)){if(!w.isUndefined(f))return r(void 0,f,p,x)}else return r(f,d,p,x)}function a(f,d){if(!w.isUndefined(d))return r(void 0,d)}function i(f,d){if(w.isUndefined(d)){if(!w.isUndefined(f))return r(void 0,f)}else return r(void 0,d)}function o(f){const d=w.hasOwnProp(n,"transitional")?n.transitional:void 0;if(!w.isUndefined(d))if(w.isPlainObject(d)){if(w.hasOwnProp(d,f))return d[f]}else return;const p=w.hasOwnProp(e,"transitional")?e.transitional:void 0;if(w.isPlainObject(p)&&w.hasOwnProp(p,f))return p[f]}function c(f,d,p){if(w.hasOwnProp(n,p))return r(f,d);if(w.hasOwnProp(e,p))return r(void 0,f)}const u={url:a,method:a,data:a,baseURL:i,transformRequest:i,transformResponse:i,paramsSerializer:i,timeout:i,timeoutMessage:i,withCredentials:i,withXSRFToken:i,adapter:i,responseType:i,xsrfCookieName:i,xsrfHeaderName:i,onUploadProgress:i,onDownloadProgress:i,decompress:i,maxContentLength:i,maxBodyLength:i,beforeRedirect:i,transport:i,httpAgent:i,httpsAgent:i,cancelToken:i,socketPath:i,allowedSocketPaths:i,responseEncoding:i,validateStatus:c,headers:(f,d,p)=>l(Ru(f),Ru(d),p,!0)};return w.forEach(Cv({...e,...n}),function(d){if(d==="__proto__"||d==="constructor"||d==="prototype")return;const p=w.hasOwnProp(u,d)?u[d]:l,x=w.hasOwnProp(e,d)?e[d]:void 0,y=w.hasOwnProp(n,d)?n[d]:void 0,v=p(x,y,d);w.isUndefined(v)&&p!==c||(t[d]=v)}),w.hasOwnProp(n,"validateStatus")&&w.isUndefined(n.validateStatus)&&o("validateStatusUndefinedResolves")===!1&&(w.hasOwnProp(e,"validateStatus")?t.validateStatus=r(void 0,e.validateStatus):delete t.validateStatus),t}const Pv=["content-type","content-length"];function Rv(e,n,t){if(t!=="content-only"){e.set(n);return}Object.entries(n||{}).forEach(([r,l])=>{Pv.includes(r.toLowerCase())&&e.set(r,l)})}const Ov=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(n,t)=>String.fromCharCode(parseInt(t,16)));function Fm(e){const n=kt({},e),t=p=>w.hasOwnProp(n,p)?n[p]:void 0,r=t("data");let l=t("withXSRFToken");const a=t("xsrfHeaderName"),i=t("xsrfCookieName");let o=t("headers");const c=t("auth"),u=t("baseURL"),f=t("allowAbsoluteUrls"),d=t("url");if(n.headers=o=be.from(o),n.url=Lm(Dm(u,d,f,n),t("params"),t("paramsSerializer")),c){const p=w.getSafeProp(c,"username")||"",x=w.getSafeProp(c,"password")||"";try{o.set("Authorization","Basic "+btoa(p+":"+(x?Ov(x):"")))}catch(y){throw C.from(y,C.ERR_BAD_OPTION_VALUE,e)}}if(w.isFormData(r)&&(pe.hasStandardBrowserEnv||pe.hasStandardBrowserWebWorkerEnv||w.isReactNative(r)?o.setContentType(void 0):w.isFunction(r.getHeaders)&&Rv(o,r.getHeaders(),t("formDataHeaderPolicy"))),pe.hasStandardBrowserEnv&&(w.isFunction(l)&&(l=l(n)),l===!0||l==null&&yv(n.url))){const x=a&&i&&vv.read(i);x&&o.set(a,x)}return n}const Lv=typeof XMLHttpRequest<"u",Tv=Lv&&function(e){return new Promise(function(t,r){const l=Fm(e);let a=l.data;const i=be.from(l.headers).normalize();let{responseType:o,onUploadProgress:c,onDownloadProgress:u}=l,f,d,p,x,y;function v(){x&&x(),y&&y(),l.cancelToken&&l.cancelToken.unsubscribe(f),l.signal&&l.signal.removeEventListener("abort",f)}let N=new XMLHttpRequest;N.open(l.method.toUpperCase(),l.url,!0),N.timeout=l.timeout;function m(){if(!N)return;const g=be.from("getAllResponseHeaders"in N&&N.getAllResponseHeaders()),S={data:!o||o==="text"||o==="json"?N.responseText:N.response,status:N.status,statusText:N.statusText,headers:g,config:e,request:N};zm(function(_){t(_),v()},function(_){r(_),v()},S),N=null}"onloadend"in N?N.onloadend=m:N.onreadystatechange=function(){!N||N.readyState!==4||N.status===0&&!(N.responseURL&&N.responseURL.startsWith("file:"))||setTimeout(m)},N.onabort=function(){N&&(r(new C("Request aborted",C.ECONNABORTED,e,N)),v(),N=null)},N.onerror=function(b){const S=b&&b.message?b.message:"Network Error",k=new C(S,C.ERR_NETWORK,e,N);k.event=b||null,r(k),v(),N=null},N.ontimeout=function(){let b=l.timeout?"timeout of "+l.timeout+"ms exceeded":"timeout exceeded";const S=l.transitional||Ho;l.timeoutErrorMessage&&(b=l.timeoutErrorMessage),r(new C(b,S.clarifyTimeoutError?C.ETIMEDOUT:C.ECONNABORTED,e,N)),v(),N=null},a===void 0&&i.setContentType(null),"setRequestHeader"in N&&w.forEach(_m(i),function(b,S){N.setRequestHeader(S,b)}),w.isUndefined(l.withCredentials)||(N.withCredentials=!!l.withCredentials),o&&o!=="json"&&(N.responseType=l.responseType),u&&([p,y]=Rl(u,!0),N.addEventListener("progress",p)),c&&N.upload&&([d,x]=Rl(c),N.upload.addEventListener("progress",d),N.upload.addEventListener("loadend",x)),(l.cancelToken||l.signal)&&(f=g=>{N&&(r(!g||g.type?new gs(null,e,N):g),N.abort(),v(),N=null)},l.cancelToken&&l.cancelToken.subscribe(f),l.signal&&(l.signal.aborted?f():l.signal.addEventListener("abort",f)));const h=pv(l.url);if(h&&!pe.protocols.includes(h)){r(new C("Unsupported protocol "+h+":",C.ERR_BAD_REQUEST,e)),v();return}N.send(a||null)})},Av=(e,n)=>{if(e=e?e.filter(Boolean):[],!n&&!e.length)return;const t=new AbortController;let r=!1;const l=function(c){if(!r){r=!0,i();const u=c instanceof Error?c:this.reason;t.abort(u instanceof C?u:new gs(u instanceof Error?u.message:u))}};let a=n&&setTimeout(()=>{a=null,l(new C(`timeout of ${n}ms exceeded`,C.ETIMEDOUT))},n);const i=()=>{e&&(a&&clearTimeout(a),a=null,e.forEach(c=>{c.unsubscribe?c.unsubscribe(l):c.removeEventListener("abort",l)}),e=null)};e.forEach(c=>{if(!r){if(c.aborted){l.call(c);return}c.addEventListener("abort",l,{once:!0})}});const{signal:o}=t;return o.unsubscribe=()=>w.asap(i),o},Mv=function*(e,n){let t=e.byteLength;if(t<n){yield e;return}let r=0,l;for(;r<t;)l=r+n,yield e.slice(r,l),r=l},zv=async function*(e,n){for await(const t of Dv(e))yield*Mv(t,n)},Dv=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}const n=e.getReader();try{for(;;){const{done:t,value:r}=await n.read();if(t)break;yield r}}finally{await n.cancel()}},Ou=(e,n,t,r)=>{const l=zv(e,n);let a=0,i,o=c=>{i||(i=!0,r&&r(c))};return new ReadableStream({async pull(c){try{const{done:u,value:f}=await l.next();if(u){o(),c.close();return}let d=f.byteLength;if(t){let p=a+=d;t(p)}c.enqueue(new Uint8Array(f))}catch(u){throw o(u),u}},cancel(c){return o(c),l.return()}},{highWaterMark:2})},Lu=e=>e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102,Im=(e,n,t)=>n+2<t&&Lu(e.charCodeAt(n+1))&&Lu(e.charCodeAt(n+2)),Tu=e=>e<=57?e-48:(e&223)-55,Fv=e=>e>=65&&e<=90||e>=97&&e<=122||e>=48&&e<=57||e===43||e===47||e===45||e===95,Iv=e=>e===9||e===10||e===12||e===13||e===32,Uv=e=>{const n=Math.floor(e/4),t=e%4;return n*3+(t===2?1:t===3?2:0)},$v=e=>{const n=e.length;let t=0;return n>0&&e.charCodeAt(n-1)===61&&(t++,n>1&&e.charCodeAt(n-2)===61&&t++),Math.floor((n-t)*3/4)},Bv=e=>{const n=e.length;let t=0,r=0,l=!1;for(let a=0;a<n;a++){let i=e.charCodeAt(a);if(i===37&&Im(e,a,n)&&(i=Tu(e.charCodeAt(a+1))*16+Tu(e.charCodeAt(a+2)),a+=2),!Iv(i)){if(i===61){r++;continue}if(!Fv(i)||r>0){l=!0;continue}t++}}return l||r>2||r>0&&(t+r)%4!==0||t%4===1?$v(e):Uv(t)},Hv=(e,n)=>{if(!e||typeof e!="string"||!e.startsWith("data:"))return 0;const t=e.indexOf(",");if(t<0)return 0;const r=e.slice(5,t),l=e.slice(t+1);if(/;base64/i.test(r))return n(l);let i=0;for(let o=0,c=l.length;o<c;o++){const u=l.charCodeAt(o);if(u===37&&Im(l,o,c))i+=1,o+=2;else if(u<128)i+=1;else if(u<2048)i+=2;else if(u>=55296&&u<=56319&&o+1<c){const f=l.charCodeAt(o+1);f>=56320&&f<=57343?(i+=4,o++):i+=3}else i+=3}return i};function Vv(e){const n=typeof e=="string"?e.indexOf("#"):-1;return Hv(n===-1?e:e.slice(0,n),Bv)}const Wo="1.19.0",Au=64*1024,{isFunction:Ds}=w,Wv=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(n,t)=>String.fromCharCode(parseInt(t,16))),Mu=e=>{if(!w.isString(e))return e;try{return decodeURIComponent(e)}catch{return e}},zu=(e,...n)=>{try{return!!e(...n)}catch{return!1}},qv=e=>{const n=e.indexOf("://");let t=e;return n!==-1&&(t=t.slice(n+3)),t.includes("@")||t.includes(":")},Qv=e=>{const n=w.global!==void 0&&w.global!==null?w.global:globalThis,{ReadableStream:t,TextEncoder:r}=n;e=w.merge.call({skipUndefined:!0},{Request:n.Request,Response:n.Response},e);const{fetch:l,Request:a,Response:i}=e,o=l?Ds(l):typeof fetch=="function",c=Ds(a),u=Ds(i);if(!o)return!1;const f=o&&Ds(t),d=o&&(typeof r=="function"?(m=>h=>m.encode(h))(new r):async m=>new Uint8Array(await new a(m).arrayBuffer())),p=c&&f&&zu(()=>{let m=!1;const h=new a(pe.origin,{body:new t,method:"POST",get duplex(){return m=!0,"half"}}),g=h.headers.has("Content-Type");return h.body!=null&&h.body.cancel(),m&&!g}),x=u&&f&&zu(()=>w.isReadableStream(new i("").body)),y={stream:x&&(m=>m.body)};o&&["text","arrayBuffer","blob","formData","stream"].forEach(m=>{!y[m]&&(y[m]=(h,g)=>{let b=h&&h[m];if(b)return b.call(h);throw new C(`Response type '${m}' is not supported`,C.ERR_NOT_SUPPORT,g)})});const v=async m=>{if(m==null)return 0;if(w.isBlob(m))return m.size;if(w.isSpecCompliantForm(m))return(await new a(pe.origin,{method:"POST",body:m}).arrayBuffer()).byteLength;if(w.isArrayBufferView(m)||w.isArrayBuffer(m))return m.byteLength;if(w.isURLSearchParams(m)&&(m=m+""),w.isString(m))return(await d(m)).byteLength},N=async(m,h)=>{const g=w.toFiniteNumber(m.getContentLength());return g??v(h)};return async m=>{let{url:h,method:g,data:b,signal:S,cancelToken:k,timeout:_,onDownloadProgress:R,onUploadProgress:$,responseType:T,headers:J,withCredentials:qe="same-origin",fetchOptions:un,maxContentLength:Se,maxBodyLength:vn}=Fm(m);const nn=w.isNumber(Se)&&Se>-1,dn=w.isNumber(vn)&&vn>-1,O=A=>w.hasOwnProp(m,A)?m[A]:void 0;let z=l||fetch;T=T?(T+"").toLowerCase():"text";let M=Av([S,k&&k.toAbortSignal()],_),I=null;const G=M&&M.unsubscribe&&(()=>{M.unsubscribe()});let P,F=null;const V=()=>new C("Request body larger than maxBodyLength limit",C.ERR_BAD_REQUEST,m,I);try{let A;const q=O("auth");if(q){const U=w.getSafeProp(q,"username")||"",Fe=w.getSafeProp(q,"password")||"";A={username:U,password:Fe}}if(qv(h)){const U=new URL(h,pe.origin);if(!A&&(U.username||U.password)){const Fe=Mu(U.username),Mn=Mu(U.password);A={username:Fe,password:Mn}}(U.username||U.password)&&(U.username="",U.password="",h=U.href)}if(A&&(J.delete("authorization"),J.set("Authorization","Basic "+btoa(Wv((A.username||"")+":"+(A.password||""))))),nn&&typeof h=="string"&&h.startsWith("data:")&&Vv(h)>Se)throw new C("maxContentLength size of "+Se+" exceeded",C.ERR_BAD_RESPONSE,m,I);if(dn&&g!=="get"&&g!=="head"){const U=await v(b);if(typeof U=="number"&&isFinite(U)&&(P=U,U>vn))throw V()}const dr=dn&&(w.isReadableStream(b)||w.isStream(b)),vs=(U,Fe,Mn)=>Ou(U,Au,lt=>{if(dn&&lt>vn)throw F=V();Fe&&Fe(lt)},Mn);if(p&&g!=="get"&&g!=="head"&&($||dr)){if(P=P??await N(J,b),P!==0||dr){let U=new a(h,{method:"POST",body:b,duplex:"half"}),Fe;if(w.isFormData(b)&&(Fe=U.headers.get("content-type"))&&J.setContentType(Fe),U.body){const[Mn,lt]=$&&_u(P,Rl(Cu($)))||[];b=vs(U.body,Mn,lt)}}}else if(dr&&!c&&f&&g!=="get"&&g!=="head")b=vs(b);else if(dr&&c&&!p&&g!=="get"&&g!=="head")throw new C("Stream request bodies are not supported by the current fetch implementation",C.ERR_NOT_SUPPORT,m,I);w.isString(qe)||(qe=qe?"include":"omit");const _t=c&&"credentials"in a.prototype;if(w.isFormData(b)){const U=J.getContentType();U&&/^multipart\/form-data/i.test(U)&&!/boundary=/i.test(U)&&J.delete("content-type")}J.set("User-Agent","axios/"+Wo,!1);const Xo={...un,signal:M,method:g.toUpperCase(),headers:_m(J.normalize()),body:b,duplex:"half",credentials:_t?qe:void 0};I=c&&new a(h,Xo);let wn=await(c?z(I,un):z(h,Xo));const Jo=be.from(wn.headers);if(nn){const U=w.toFiniteNumber(Jo.getContentLength());if(U!=null&&U>Se)throw new C("maxContentLength size of "+Se+" exceeded",C.ERR_BAD_RESPONSE,m,I)}const Zl=x&&(T==="stream"||T==="response");if(x&&wn.body&&(R||nn||Zl&&G)){const U={};["status","statusText","headers"].forEach(fr=>{U[fr]=wn[fr]});const Fe=w.toFiniteNumber(Jo.getContentLength()),[Mn,lt]=R&&_u(Fe,Rl(Cu(R),!0))||[];let Yo=0;const Jm=fr=>{if(nn&&(Yo=fr,Yo>Se))throw new C("maxContentLength size of "+Se+" exceeded",C.ERR_BAD_RESPONSE,m,I);Mn&&Mn(fr)};wn=new i(Ou(wn.body,Au,Jm,()=>{lt&&lt(),G&&G()}),U)}T=T||"text";let jn=await y[w.findKey(y,T)||"text"](wn,m);if(nn&&!x&&!Zl){let U;if(jn!=null&&(typeof jn.byteLength=="number"?U=jn.byteLength:typeof jn.size=="number"?U=jn.size:typeof jn=="string"&&(U=typeof r=="function"?new r().encode(jn).byteLength:jn.length)),typeof U=="number"&&U>Se)throw new C("maxContentLength size of "+Se+" exceeded",C.ERR_BAD_RESPONSE,m,I)}return!Zl&&G&&G(),await new Promise((U,Fe)=>{zm(U,Fe,{data:jn,headers:be.from(wn.headers),status:wn.status,statusText:wn.statusText,config:m,request:I})})}catch(A){if(G&&G(),M&&M.aborted&&M.reason instanceof C){const q=M.reason;throw q.config=m,I&&(q.request=I),A!==q&&Object.defineProperty(q,"cause",{__proto__:null,value:A,writable:!0,enumerable:!1,configurable:!0}),q}if(F)throw I&&!F.request&&(F.request=I),F;if(A instanceof C)throw I&&!A.request&&(A.request=I),A;if(A&&A.name==="TypeError"&&/Load failed|fetch/i.test(A.message)){const q=new C("Network Error",C.ERR_NETWORK,m,I,A&&A.response);throw Object.defineProperty(q,"cause",{__proto__:null,value:A.cause||A,writable:!0,enumerable:!1,configurable:!0}),q}throw C.from(A,A&&A.code,m,I,A&&A.response)}}},Kv=new Map,Um=e=>{let n=e&&e.env||{};const{fetch:t,Request:r,Response:l}=n,a=[r,l,t];let i=a.length,o=i,c,u,f=Kv;for(;o--;)c=a[o],u=f.get(c),u===void 0&&f.set(c,u=o?new Map:Qv(n)),f=u;return u};Um();const qo={http:Zy,xhr:Tv,fetch:{get:Um}};w.forEach(qo,(e,n)=>{if(e){try{Object.defineProperty(e,"name",{__proto__:null,value:n})}catch{}Object.defineProperty(e,"adapterName",{__proto__:null,value:n})}});const Du=e=>`- ${e}`,Gv=e=>w.isFunction(e)||e===null||e===!1;function Xv(e,n){e=w.isArray(e)?e:[e];const{length:t}=e;let r,l;const a={};for(let i=0;i<t;i++){r=e[i];let o;if(l=r,!Gv(r)&&(l=qo[(o=String(r)).toLowerCase()],l===void 0))throw new C(`Unknown adapter '${o}'`);if(l&&(w.isFunction(l)||(l=l.get(n))))break;a[o||"#"+i]=l}if(!l){const i=Object.entries(a).map(([c,u])=>`adapter ${c} `+(u===!1?"is not supported by the environment":"is not available in the build"));let o=t?i.length>1?`since :
`+i.map(Du).join(`
`):" "+Du(i[0]):"as no adapter specified";throw new C("There is no suitable adapter to dispatch the request "+o,C.ERR_NOT_SUPPORT)}return l}const $m={getAdapter:Xv,adapters:qo};function La(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new gs(null,e)}function Ta(e){return La(e),e.headers=be.from(e.headers),e.data=Oa.call(e,e.transformRequest),["post","put","patch"].indexOf(e.method)!==-1&&e.headers.setContentType("application/x-www-form-urlencoded",!1),$m.getAdapter(e.adapter||xs.adapter,e)(e).then(function(r){La(e),e.response=r;try{r.data=Oa.call(e,e.transformResponse,r)}finally{delete e.response}return r.headers=be.from(r.headers),r},function(r){if(!Mm(r)&&(La(e),r&&r.response)){e.response=r.response;try{r.response.data=Oa.call(e,e.transformResponse,r.response)}finally{delete e.response}r.response.headers=be.from(r.response.headers)}return Promise.reject(r)})}const Yl={};["object","boolean","number","function","string","symbol"].forEach((e,n)=>{Yl[e]=function(r){return typeof r===e||"a"+(n<1?"n ":" ")+e}});const Fu={};Yl.transitional=function(n,t,r){function l(a,i){return"[Axios v"+Wo+"] Transitional option '"+a+"'"+i+(r?". "+r:"")}return(a,i,o)=>{if(n===!1)throw new C(l(i," has been removed"+(t?" in "+t:"")),C.ERR_DEPRECATED);return t&&!Fu[i]&&(Fu[i]=!0,console.warn(l(i," has been deprecated since v"+t+" and will be removed in the near future"))),n?n(a,i,o):!0}};Yl.spelling=function(n){return(t,r)=>(console.warn(`${r} is likely a misspelling of ${n}`),!0)};function Jv(e,n,t){if(typeof e!="object"||e===null)throw new C("options must be an object",C.ERR_BAD_OPTION_VALUE);const r=Object.keys(e);let l=r.length;for(;l-- >0;){const a=r[l],i=Object.prototype.hasOwnProperty.call(n,a)?n[a]:void 0;if(i){const o=e[a],c=o===void 0||i(o,a,e);if(c!==!0)throw new C("option "+a+" must be "+c,C.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new C("Unknown option "+a,C.ERR_BAD_OPTION)}}const Zs={assertOptions:Jv,validators:Yl},je=Zs.validators;let xt=class{constructor(n){this.defaults=n||{},this.interceptors={request:new Su,response:new Su}}async request(n,t){try{return await this._request(n,t)}catch(r){if(r instanceof Error){let l={};Error.captureStackTrace?Error.captureStackTrace(l):l=new Error;const a=(()=>{if(!l.stack)return"";const i=l.stack.indexOf(`
`);return i===-1?"":l.stack.slice(i+1)})();try{if(!r.stack)r.stack=a;else if(a){const i=a.indexOf(`
`),o=i===-1?-1:a.indexOf(`
`,i+1),c=o===-1?"":a.slice(o+1);String(r.stack).endsWith(c)||(r.stack+=`
`+a)}}catch{}}throw r}}_request(n,t){typeof n=="string"?(t=t||{},t.url=n):t=n||{},t=kt(this.defaults,t);const{transitional:r,paramsSerializer:l,headers:a}=t;r!==void 0&&Zs.assertOptions(r,{silentJSONParsing:je.transitional(je.boolean),forcedJSONParsing:je.transitional(je.boolean),clarifyTimeoutError:je.transitional(je.boolean),legacyInterceptorReqResOrdering:je.transitional(je.boolean),advertiseZstdAcceptEncoding:je.transitional(je.boolean),validateStatusUndefinedResolves:je.transitional(je.boolean)},!1),l!=null&&(w.isFunction(l)?t.paramsSerializer={serialize:l}:Zs.assertOptions(l,{encode:je.function,serialize:je.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),Zs.assertOptions(t,{baseUrl:je.spelling("baseURL"),withXsrfToken:je.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let i=a&&w.merge(a.common,a[t.method]);a&&w.forEach(["delete","get","head","post","put","patch","query","common"],y=>{delete a[y]}),t.headers=be.concat(i,a);const o=[];let c=!0;this.interceptors.request.forEach(function(v){if(typeof v.runWhen=="function"&&v.runWhen(t)===!1)return;c=c&&v.synchronous;const N=t.transitional||Ho;N&&N.legacyInterceptorReqResOrdering?o.unshift(v.fulfilled,v.rejected):o.push(v.fulfilled,v.rejected)});const u=[];this.interceptors.response.forEach(function(v){u.push(v.fulfilled,v.rejected)});let f,d=0,p;if(!c){const y=[Ta.bind(this),void 0];for(y.unshift(...o),y.push(...u),p=y.length,f=Promise.resolve(t);d<p;)f=f.then(y[d++],y[d++]);return f}p=o.length;let x=t;for(;d<p;){const y=o[d++],v=o[d++];try{x=y?y(x):x}catch(N){if(!v){f=Promise.reject(N);break}try{const m=v.call(this,N);w.isThenable(m)&&(f=Promise.resolve(m).then(()=>Ta.call(this,x)))}catch(m){f=Promise.reject(m)}break}}if(!f)try{f=Ta.call(this,x)}catch(y){f=Promise.reject(y)}for(d=0,p=u.length;d<p;)f=f.then(u[d++],u[d++]);return f}getUri(n){n=kt(this.defaults,n);const t=Dm(n.baseURL,n.url,n.allowAbsoluteUrls,n);return Lm(t,n.params,n.paramsSerializer)}};w.forEach(["delete","get","head","options"],function(n){xt.prototype[n]=function(t,r){return this.request(kt(r||{},{method:n,url:t,data:r&&w.hasOwnProp(r,"data")?r.data:void 0}))}});w.forEach(["post","put","patch","query"],function(n){function t(r){return function(a,i,o){return this.request(kt(o||{},{method:n,headers:r?{"Content-Type":"multipart/form-data"}:{},url:a,data:i}))}}xt.prototype[n]=t(),n!=="query"&&(xt.prototype[n+"Form"]=t(!0))});let Yv=class Bm{constructor(n){if(typeof n!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(a){t=a});const r=this;this.promise.then(l=>{if(!r._listeners)return;let a=r._listeners.length;for(;a-- >0;)r._listeners[a](l);r._listeners=null}),this.promise.then=l=>{let a;const i=new Promise(o=>{r.subscribe(o),a=o}).then(l);return i.cancel=function(){r.unsubscribe(a)},i},n(function(a,i,o){r.reason||(r.reason=new gs(a,i,o),t(r.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(n){if(this.reason){n(this.reason);return}this._listeners?this._listeners.push(n):this._listeners=[n]}unsubscribe(n){if(!this._listeners)return;const t=this._listeners.indexOf(n);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const n=new AbortController,t=r=>{n.abort(r)};return this.subscribe(t),n.signal.unsubscribe=()=>this.unsubscribe(t),n.signal}static source(){let n;return{token:new Bm(function(l){n=l}),cancel:n}}};function Zv(e){return function(t){return e.apply(null,t)}}function e1(e){return w.isObject(e)&&e.isAxiosError===!0}const Fi={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(Fi).forEach(([e,n])=>{Fi[n]=e});function Hm(e){const n=new xt(e),t=ym(xt.prototype.request,n);return w.extend(t,xt.prototype,n,{allOwnKeys:!0}),w.extend(t,n,null,{allOwnKeys:!0}),t.create=function(l){return Hm(kt(e,l))},t}const le=Hm(xs);le.Axios=xt;le.CanceledError=gs;le.CancelToken=Yv;le.isCancel=Mm;le.VERSION=Wo;le.toFormData=Jl;le.AxiosError=C;le.Cancel=le.CanceledError;le.all=function(n){return Promise.all(n)};le.spread=Zv;le.isAxiosError=e1;le.mergeConfig=kt;le.AxiosHeaders=be;le.formToJSON=e=>Am(w.isHTMLForm(e)?new FormData(e):e);le.getAdapter=$m.getAdapter;le.HttpStatusCode=Fi;le.default=le;const{Axios:K1,AxiosError:G1,CanceledError:X1,isCancel:J1,CancelToken:Y1,VERSION:Z1,all:ew,Cancel:nw,isAxiosError:tw,spread:rw,toFormData:sw,AxiosHeaders:lw,HttpStatusCode:aw,formToJSON:iw,getAdapter:ow,mergeConfig:cw,create:uw}=le,Qo="https://ganga-medicals.onrender.com/api".replace(/\/+$/,"")+"/",K=le.create({baseURL:Qo,withCredentials:!1,headers:{"Content-Type":"application/json"}});function n1(){return localStorage.getItem("access_token")}function t1(){return localStorage.getItem("refresh_token")}function Vm(e){e&&(localStorage.setItem("access_token",e),K.defaults.headers.common.Authorization=`Bearer ${e}`)}function Iu(){localStorage.removeItem("access_token"),localStorage.removeItem("refresh_token"),delete K.defaults.headers.common.Authorization}K.interceptors.request.use(e=>{const n=n1();return n&&(e.headers=e.headers||{},e.headers.Authorization=`Bearer ${n}`),e},e=>Promise.reject(e));let Aa=!1,os=[];function r1(e,n){os.push({resolve:e,reject:n})}function s1(e){os.forEach(({resolve:n})=>{n(e)}),os=[]}function l1(e){os.forEach(({reject:n})=>{n(e)}),os=[]}K.interceptors.response.use(e=>e,async e=>{var l;const n=e.config,t=e.response;if(!t||t.status!==401||!n||n._retry)return Promise.reject(e);n._retry=!0;const r=t1();if(!r)return Iu(),Uu(),Promise.reject(e);if(Aa)return new Promise((a,i)=>{r1(a,i)}).then(a=>(n.headers=n.headers||{},n.headers.Authorization=`Bearer ${a}`,K(n)));Aa=!0;try{const i=(l=(await le.post(`${Qo}auth/token/refresh/`,{refresh:r},{headers:{"Content-Type":"application/json"}})).data)==null?void 0:l.access;if(!i)throw new Error("Access token was not returned by refresh endpoint.");return Vm(i),s1(i),n.headers=n.headers||{},n.headers.Authorization=`Bearer ${i}`,K(n)}catch(a){return l1(a),Iu(),Uu(),Promise.reject(a)}finally{Aa=!1}});function Uu(){window.location.pathname!=="/login"&&(window.location.href="/login")}async function a1(e,n){var a,i;const t=await le.post(`${Qo}auth/token/`,{username:e,password:n},{headers:{"Content-Type":"application/json"}}),r=(a=t.data)==null?void 0:a.access,l=(i=t.data)==null?void 0:i.refresh;if(!r)throw new Error("Login failed: access token was not returned.");return localStorage.setItem("access_token",r),l&&localStorage.setItem("refresh_token",l),Vm(r),t.data}function Ko(e){return K.get("products/",{params:e})}function Wm(e){return K.get(`products/${e}/`)}function i1(e){return K.post("products/",e)}function o1(e,n){return K.put(`products/${e}/`,n)}function c1(e){return K.delete(`products/${e}/`)}function u1(e){return K.get("products/low_stock/",{params:e})}function d1(e){return K.get("products/expiring_soon/",{params:e})}function qm(e){return K.post("orders/",e)}function Qm(e={}){return K.get("orders/",{params:e})}function f1(e){return K.get(`orders/${e}/`)}function m1(e){return K.post("payments/create-order/",{amount:e})}function h1(e){return K.post("payments/verify/",e)}function p1(){return K.get("reports/")}function Km(e){return K.get("inventory/",{params:e})}function x1(){return K.get("inventory/low-stock/")}function g1(){return K.get("inventory/expiring/")}function y1(){return K.get("inventory/stock-history/")}function v1(e=!0){try{localStorage.removeItem("access_token"),localStorage.removeItem("refresh_token")}catch(n){console.error("Failed to clear authentication tokens:",n)}e&&window.location.replace("/login")}const Gm=j.createContext(null);function w1({children:e}){const n=We(),[t,r]=j.useState(null),[l,a]=j.useState(!!localStorage.getItem("access_token")),[i,o]=j.useState(!0),c=["ADMIN","SUPER_ADMIN"].includes((t==null?void 0:t.role)||""),u=v=>{v?K.defaults.headers.common.Authorization=`Bearer ${v}`:delete K.defaults.headers.common.Authorization},f=()=>{try{v1(!1)}catch(v){console.error("Logout service error:",v)}u(null),a(!1),r(null)},d=async()=>{try{const N=(await K.get("auth/users/me/")).data;return r(N),a(!0),N}catch(v){return console.error("Failed to fetch current user:",v),f(),null}};j.useEffect(()=>{let v=!0;return(async()=>{const m=localStorage.getItem("access_token");if(!m){v&&o(!1);return}u(m);try{await d()}finally{v&&o(!1)}})(),()=>{v=!1}},[]);const y={user:t,isAuthenticated:l,isAdmin:c,loading:i,login:async(v,N)=>{try{const m=await a1(v,N),h=localStorage.getItem("access_token");if(!h)throw new Error("Login succeeded but access token was not found.");u(h);const g=await d();if(!g)throw new Error("Unable to load user profile.");return{...m,user:g}}catch(m){throw console.error("Login error:",m),f(),m}},logout:()=>{f(),n("/login",{replace:!0})}};return s.jsx(Gm.Provider,{value:y,children:e})}function ys(){const e=j.useContext(Gm);if(!e)throw new Error("useAuth must be used inside AuthProvider");return e}function j1(){const[e,n]=j.useState(""),[t,r]=j.useState(""),[l,a]=j.useState(!1),[i,o]=j.useState(!1),[c,u]=j.useState(""),f=We(),d=ys(),p=y=>{var N;const v=(N=y==null?void 0:y.response)==null?void 0:N.data;if(!v)return(y==null?void 0:y.message)||"Unable to connect to the server.";if(v.detail)return String(v.detail);if(v.non_field_errors)return Array.isArray(v.non_field_errors)?v.non_field_errors.join(" "):String(v.non_field_errors);if(typeof v=="object"){const m=Object.entries(v).flatMap(([h,g])=>(Array.isArray(g)?g:[g]).map(S=>h==="non_field_errors"?String(S):`${h}: ${S}`));if(m.length>0)return m.join(" ")}return"Invalid username or password."},x=async y=>{var v;if(y.preventDefault(),!i){u(""),o(!0);try{const N=await d.login(e.trim(),t),m=(v=N==null?void 0:N.user)==null?void 0:v.role;if(m==="ADMIN"||m==="SUPER_ADMIN"){f("/admin",{replace:!0});return}f("/products",{replace:!0})}catch(N){console.error("Login failed:",N),u(p(N))}finally{o(!1)}}};return s.jsxs("div",{className:`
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
                `,children:[s.jsx(ze,{className:`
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
                `,children:[s.jsx(Ma,{text:"Secure authentication"}),s.jsx(Ma,{text:"Inventory management"}),s.jsx(Ma,{text:"Fast pharmacy operations"})]})]}),s.jsx("p",{className:`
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
                    `,children:"Username"}),s.jsxs("div",{className:"relative",children:[s.jsx(yn,{className:`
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
                      `,children:"Password"}),s.jsx(B,{to:"/forgot-password",className:`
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
                      `,children:l?s.jsx(El,{className:"h-5 w-5"}):s.jsx(as,{className:"h-5 w-5"})})]})]}),s.jsx("div",{className:`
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
                        border-t-white`}),"Signing in..."]}):s.jsxs(s.Fragment,{children:["Sign In",s.jsx(ge,{className:`
                        h-4
                        w-4
                        transition-transform
                        group-hover:translate-x-1
                      `})]})})]}),s.jsxs("div",{className:`
                mt-7
                text-center
                text-sm
                text-slate-500
              `,children:["Don't have an account?"," ",s.jsx(B,{to:"/register",className:`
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
              `,children:[s.jsx(ze,{className:"h-4 w-4"}),"Secure login protected by JWT authentication"]})]})})]})})]})}function Ma({text:e}){return s.jsxs("div",{className:`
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
      `,children:"✓"}),s.jsx("span",{children:e})]})}function N1(){const[e,n]=j.useState(""),[t,r]=j.useState(""),[l,a]=j.useState(""),[i,o]=j.useState(!1),[c,u]=j.useState(!1),[f,d]=j.useState(""),p=We(),x=ys(),y=async v=>{var N;v.preventDefault(),d(""),u(!0);try{await K.post("auth/users/",{username:e,email:t,password:l}),await x.login(e,l),p("/products",{replace:!0})}catch(m){console.error("Registration error:",m);const h=((N=m==null?void 0:m.response)==null?void 0:N.data)||(m==null?void 0:m.message)||"Something went wrong while creating your account.";if(typeof h=="object"){const g=Object.values(h).flat().map(String);d(g.length>0?g.join(" "):"Registration failed.")}else d(String(h))}finally{u(!1)}};return s.jsxs("div",{className:`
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
                  `,children:[s.jsx(ze,{className:`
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
                  `,children:[s.jsx(za,{text:"Secure authentication"}),s.jsx(za,{text:"Inventory management"}),s.jsx(za,{text:"Fast pharmacy operations"})]})]})]}),s.jsx("p",{className:`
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
                    `,children:"Username"}),s.jsxs("div",{className:"relative",children:[s.jsx(yn,{className:`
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
                    `,children:"Email Address"}),s.jsxs("div",{className:"relative",children:[s.jsx(_l,{className:`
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
                      `,children:i?s.jsx(El,{className:"h-5 w-5"}):s.jsx(as,{className:"h-5 w-5"})})]}),s.jsx("p",{className:`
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
                        border-t-white`}),"Creating account..."]}):s.jsxs(s.Fragment,{children:["Create Account",s.jsx(ge,{className:`
                        h-4
                        w-4
                        transition-transform
                        group-hover:translate-x-1
                      `})]})})]}),s.jsxs("div",{className:`
                mt-7
                text-center
                text-sm
                text-slate-500
              `,children:["Already have an account?"," ",s.jsx(B,{to:"/login",className:`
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
              `,children:[s.jsx(ze,{className:"h-4 w-4"}),"Your account is protected with secure authentication"]})]})})]})})]})}function za({text:e}){return s.jsxs("div",{className:`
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
      `,children:"✓"}),e]})}function b1(){const[e,n]=j.useState(""),[t,r]=j.useState(!1),[l,a]=j.useState(!1),[i,o]=j.useState(""),c=f=>{var p;const d=(p=f==null?void 0:f.response)==null?void 0:p.data;if(!d)return(f==null?void 0:f.message)||"Unable to connect to the server.";if(d.detail)return String(d.detail);if(d.email)return Array.isArray(d.email)?d.email.join(" "):String(d.email);if(typeof d=="object"){const x=Object.values(d).flat().map(String);if(x.length)return x.join(" ")}return"Unable to process your request."},u=async f=>{if(f.preventDefault(),o(""),a(!1),!e.trim()){o("Please enter your email address.");return}r(!0);try{await K.post("auth/users/reset_password/",{email:e.trim()}),a(!0)}catch(d){console.error("Password reset request failed:",d),o(c(d))}finally{r(!1)}};return s.jsxs("div",{className:`\r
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
            `,children:s.jsx(Io,{className:`\r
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
            `,children:"Check your inbox and spam folder. The reset link may expire after a limited amount of time."}),s.jsxs(B,{to:"/login",className:`\r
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
              `,children:["Back to Sign In",s.jsx(ge,{className:"h-4 w-4"})]})]}):s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"mb-8",children:[s.jsx("div",{className:`\r
                mb-4\r
                flex\r
                h-12\r
                w-12\r
                items-center\r
                justify-center\r
                rounded-2xl\r
                bg-emerald-50\r
                text-emerald-600\r
              `,children:s.jsx(_l,{className:"h-6 w-6"})}),s.jsx("p",{className:`\r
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
                  `,children:"Email Address"}),s.jsxs("div",{className:"relative",children:[s.jsx(_l,{className:`\r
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
                      border-t-white`}),"Sending reset link..."]}):s.jsxs(s.Fragment,{children:["Send Reset Link",s.jsx(ge,{className:`\r
                      h-4\r
                      w-4\r
                      transition-transform\r
                      group-hover:translate-x-1\r
                    `})]})})]}),s.jsx("div",{className:`\r
              mt-7\r
              text-center\r
            `,children:s.jsxs(B,{to:"/login",className:`\r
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
        `,children:[s.jsx(ze,{className:"h-4 w-4"}),"Secure password recovery"]})]})]})}function k1(){const{uid:e,token:n}=Kl();We();const[t,r]=j.useState(""),[l,a]=j.useState(""),[i,o]=j.useState(!1),[c,u]=j.useState(!1),[f,d]=j.useState(!1),[p,x]=j.useState(!1),[y,v]=j.useState(""),N=h=>{var b;const g=(b=h==null?void 0:h.response)==null?void 0:b.data;if(!g)return(h==null?void 0:h.message)||"Unable to connect to the server.";if(g.detail)return String(g.detail);if(g.new_password)return Array.isArray(g.new_password)?g.new_password.join(" "):String(g.new_password);if(typeof g=="object"){const S=Object.values(g).flat().map(String);if(S.length)return S.join(" ")}return"Unable to reset your password."},m=async h=>{if(h.preventDefault(),v(""),!e||!n){v("Invalid or incomplete password reset link.");return}if(t.length<8){v("Password must contain at least 8 characters.");return}if(t!==l){v("Passwords do not match.");return}d(!0);try{await K.post("auth/users/reset_password_confirm/",{uid:e,token:n,new_password:t}),x(!0)}catch(g){console.error("Password reset failed:",g),v(N(g))}finally{d(!1)}};return s.jsxs("div",{className:`\r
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
            `,children:s.jsx(Io,{className:"h-8 w-8"})}),s.jsx("h2",{className:`\r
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
            `,children:"Your password has been changed successfully. You can now sign in with your new password."}),s.jsxs(B,{to:"/login",className:`\r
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
              `,children:["Continue to Sign In",s.jsx(ge,{className:"h-4 w-4"})]})]}):s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"mb-8",children:[s.jsx("div",{className:`\r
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
                    `,children:i?s.jsx(El,{className:"h-5 w-5"}):s.jsx(as,{className:"h-5 w-5"})})]}),s.jsx("p",{className:`\r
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
                    `,children:c?s.jsx(El,{className:"h-5 w-5"}):s.jsx(as,{className:"h-5 w-5"})})]})]}),s.jsx("button",{type:"submit",disabled:f||!t||!l,className:`\r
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
                      border-t-white`}),"Resetting password..."]}):s.jsxs(s.Fragment,{children:["Reset Password",s.jsx(ge,{className:`\r
                      h-4\r
                      w-4\r
                      transition-transform\r
                      group-hover:translate-x-1\r
                    `})]})})]}),s.jsx("div",{className:`\r
              mt-7\r
              text-center\r
            `,children:s.jsx(B,{to:"/login",className:`\r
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
        `,children:[s.jsx(ze,{className:"h-4 w-4"}),"Secure password recovery"]})]})]})}function S1(){const[e,n]=j.useState(null),[t,r]=j.useState(null),[l,a]=j.useState(!0),i=async()=>{a(!0),r(null);try{const o=await p1();n(o.data)}catch(o){console.error(o),r(o)}finally{a(!1)}};return j.useEffect(()=>{i()},[]),s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`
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
              `,children:s.jsx(fg,{className:"h-6 w-6 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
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
              `,children:[s.jsx(nr,{className:`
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
        `,children:[s.jsx(br,{to:"/admin/products",icon:s.jsx(Xe,{className:"h-5 w-5"}),title:"Manage Products",description:"Add, edit and manage medicines",iconClass:"bg-emerald-50 text-emerald-600"}),s.jsx(br,{to:"/admin/inventory",icon:s.jsx(Sl,{className:"h-5 w-5"}),title:"Inventory",description:"Manage batches, stock and inventory",iconClass:"bg-blue-50 text-blue-600"}),s.jsx(br,{to:"/admin/billing",icon:s.jsx(Receipt,{className:"h-5 w-5"}),title:"Billing",description:"Create bills and manage sales",iconClass:"bg-blue-50 text-blue-600"}),s.jsx(br,{to:"/admin/products/low_stock",icon:s.jsx(gn,{className:"h-5 w-5"}),title:"Low Stock",description:"View products that need restocking",iconClass:"bg-amber-50 text-amber-600"}),s.jsx(br,{to:"/admin/products/expiring_soon",icon:s.jsx(ht,{className:"h-5 w-5"}),title:"Expiring Soon",description:"Check products nearing expiry",iconClass:"bg-red-50 text-red-600"})]}),t&&s.jsxs("div",{role:"alert",className:`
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
            `,children:[s.jsx(z0,{className:"h-5 w-5 text-emerald-600"}),s.jsx("h2",{className:`
                text-lg
                font-bold
                text-slate-900
              `,children:"Overview"})]}),s.jsxs("div",{className:`
              grid
              gap-5
              sm:grid-cols-2
              lg:grid-cols-3
            `,children:[s.jsx(Nr,{title:"Total Products",value:e.products_count,icon:s.jsx(Xe,{className:"h-5 w-5"}),iconClass:"bg-emerald-50 text-emerald-600",description:"Products in inventory"}),s.jsx(Nr,{title:"Total Orders",value:e.orders_count,icon:s.jsx(pt,{className:"h-5 w-5"}),iconClass:"bg-blue-50 text-blue-600",description:"Orders received"}),s.jsx(Nr,{title:"Total Sales",value:`₹${e.total_sales}`,icon:s.jsx(ug,{className:"h-5 w-5"}),iconClass:"bg-violet-50 text-violet-600",description:"Total revenue",highlight:!0}),s.jsx(Nr,{title:"Low Stock",value:e.low_stock_count,icon:s.jsx(gn,{className:"h-5 w-5"}),iconClass:"bg-amber-50 text-amber-600",description:"Products need attention",warning:e.low_stock_count>0}),s.jsx(Nr,{title:"Expiring Soon",value:e.expiring_soon_count,icon:s.jsx(ht,{className:"h-5 w-5"}),iconClass:"bg-red-50 text-red-600",description:"Products nearing expiry",warning:e.expiring_soon_count>0}),s.jsxs("div",{className:`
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
                  `,children:s.jsx(Ig,{className:"h-5 w-5"})}),s.jsx("span",{className:`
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
                    `,children:s.jsx(gn,{className:"h-5 w-5 text-amber-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:`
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
                    `,children:"Low stock products"})]}),s.jsxs(B,{to:"/admin/products/low_stock",className:`
                      inline-flex
                      items-center
                      gap-1
                      text-xs
                      font-semibold
                      text-amber-700
                      hover:text-amber-800
                    `,children:["View",s.jsx(ge,{className:"h-3.5 w-3.5"})]})]})]}),s.jsxs("div",{className:`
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
                    `,children:"Products expiring soon"})]}),s.jsxs(B,{to:"/admin/products/expiring_soon",className:`
                      inline-flex
                      items-center
                      gap-1
                      text-xs
                      font-semibold
                      text-red-700
                      hover:text-red-800
                    `,children:["View",s.jsx(ge,{className:"h-3.5 w-3.5"})]})]})]})]})]})]})]})}function Nr({title:e,value:n,icon:t,iconClass:r,description:l,highlight:a=!1,warning:i=!1}){return s.jsxs("div",{className:`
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
        `,children:l})]})]})}function br({to:e,icon:n,title:t,description:r,iconClass:l}){return s.jsxs(B,{to:e,className:`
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
        `,children:r})]}),s.jsx(ge,{className:`
        h-4
        w-4
        shrink-0
        text-slate-300
        transition
        group-hover:translate-x-1
        group-hover:text-emerald-600
      `})]})}function E1(){const[e,n]=j.useState([]),[t,r]=j.useState(!0),[l,a]=j.useState(""),i=We();async function o(){var x;r(!0);try{const y=await Ko();n(Array.isArray(y.data)?y.data:((x=y.data)==null?void 0:x.results)||[])}catch(y){console.error(y)}finally{r(!1)}}j.useEffect(()=>{o()},[]);const c=async x=>{if(confirm("Delete this product?"))try{await c1(x),o()}catch(y){console.error(y),alert("Delete failed")}},u=j.useMemo(()=>{const x=l.toLowerCase().trim();return x?e.filter(y=>{var v;return(v=y.name)==null?void 0:v.toLowerCase().includes(x)}):e},[e,l]),f=e.length,d=e.filter(x=>Number(x.stock)<=10).length,p=e.filter(x=>Number(x.stock)<=0).length;return s.jsx("div",{className:"min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8",children:s.jsxs("div",{className:"max-w-7xl mx-auto",children:[s.jsxs("div",{className:"flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between mb-8",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center gap-2 text-sm text-slate-500 mb-2",children:[s.jsx(B,{to:"/admin",className:"hover:text-slate-900 transition",children:"Admin"}),s.jsx("span",{children:"/"}),s.jsx("span",{className:"text-slate-700",children:"Products"})]}),s.jsx("h1",{className:"text-2xl sm:text-3xl font-bold text-slate-900",children:"Products"}),s.jsx("p",{className:"mt-1 text-sm text-slate-500",children:"Manage your medical store inventory and product details."})]}),s.jsxs(B,{to:"/admin/products/create",className:`
              inline-flex items-center justify-center gap-2
              rounded-xl bg-slate-900
              px-5 py-3
              text-sm font-semibold text-white
              shadow-sm
              hover:bg-slate-800
              transition
            `,children:[s.jsx("span",{className:"text-lg leading-none",children:"+"}),"Add Product"]})]}),s.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6",children:[s.jsx("div",{className:"bg-white border border-slate-200 rounded-2xl p-5 shadow-sm",children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("p",{className:"text-sm text-slate-500",children:"Total Products"}),s.jsx("p",{className:"text-2xl font-bold text-slate-900 mt-1",children:f})]}),s.jsx("div",{className:"w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600",children:s.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"})})})]})}),s.jsx("div",{className:"bg-white border border-slate-200 rounded-2xl p-5 shadow-sm",children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("p",{className:"text-sm text-slate-500",children:"Low Stock"}),s.jsx("p",{className:"text-2xl font-bold text-amber-600 mt-1",children:d})]}),s.jsx(B,{to:"/admin/products/low_stock",className:"w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 hover:bg-amber-100 transition",children:s.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M12 9v4m0 4h.01M10.29 3.86l-7.36 12.75A2 2 0 004.66 20h14.68a2 2 0 001.73-3.39L13.71 3.86a2 2 0 00-3.42 0z"})})})]})}),s.jsx("div",{className:"bg-white border border-slate-200 rounded-2xl p-5 shadow-sm",children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("p",{className:"text-sm text-slate-500",children:"Out of Stock"}),s.jsx("p",{className:"text-2xl font-bold text-red-600 mt-1",children:p})]}),s.jsx("div",{className:"w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-red-600",children:s.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M6 18L18 6M6 6l12 12"})})})]})})]}),s.jsxs("div",{className:"bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden",children:[s.jsx("div",{className:"p-4 sm:p-5 border-b border-slate-200",children:s.jsxs("div",{className:"flex flex-col md:flex-row gap-3 md:items-center md:justify-between",children:[s.jsxs("div",{className:"relative w-full md:max-w-md",children:[s.jsx("svg",{className:"absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"})}),s.jsx("input",{type:"text",value:l,onChange:x=>a(x.target.value),placeholder:"Search products...",className:`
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
                  `})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(B,{to:"/admin/products/low_stock",className:`
                    rounded-lg
                    border border-amber-200
                    bg-amber-50
                    px-3 py-2
                    text-xs font-medium
                    text-amber-700
                    hover:bg-amber-100
                    transition
                  `,children:"Low Stock"}),s.jsx(B,{to:"/admin/products/expiring_soon",className:`
                    rounded-lg
                    border border-red-200
                    bg-red-50
                    px-3 py-2
                    text-xs font-medium
                    text-red-700
                    hover:bg-red-100
                    transition
                  `,children:"Expiring Soon"})]})]})}),t?s.jsxs("div",{className:"p-12 flex flex-col items-center justify-center",children:[s.jsx("div",{className:"w-8 h-8 border-2 border-slate-200 border-t-slate-800 rounded-full animate-spin"}),s.jsx("p",{className:"mt-4 text-sm text-slate-500",children:"Loading products..."})]}):u.length===0?s.jsxs("div",{className:"p-12 text-center",children:[s.jsx("div",{className:"mx-auto w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400",children:s.jsx("svg",{className:"w-7 h-7",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",d:"M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"})})}),s.jsx("h3",{className:"mt-4 text-base font-semibold text-slate-900",children:"No products found"}),s.jsx("p",{className:"mt-1 text-sm text-slate-500",children:l?"Try a different search term.":"Start adding products to your inventory."}),!l&&s.jsx(B,{to:"/admin/products/create",className:"inline-flex mt-5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition",children:"Add your first product"})]}):s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"hidden md:block overflow-x-auto",children:s.jsxs("table",{className:"w-full",children:[s.jsx("thead",{children:s.jsxs("tr",{className:"bg-slate-50 border-b border-slate-200",children:[s.jsx("th",{className:"text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Product"}),s.jsx("th",{className:"text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Price"}),s.jsx("th",{className:"text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Stock"}),s.jsx("th",{className:"text-right px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Actions"})]})}),s.jsx("tbody",{className:"divide-y divide-slate-100",children:u.map(x=>{var N,m;const y=Number(x.stock||0),v=y<=0?"out":y<=10?"low":"good";return s.jsxs("tr",{className:"hover:bg-slate-50/70 transition",children:[s.jsx("td",{className:"px-5 py-4",children:s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("div",{className:"w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-semibold",children:((m=(N=x.name)==null?void 0:N.charAt(0))==null?void 0:m.toUpperCase())||"P"}),s.jsxs("div",{children:[s.jsx("p",{className:"font-semibold text-sm text-slate-900",children:x.name}),s.jsxs("p",{className:"text-xs text-slate-400 mt-0.5",children:["Product #",x.id]})]})]})}),s.jsx("td",{className:"px-5 py-4",children:s.jsxs("span",{className:"text-sm font-semibold text-slate-900",children:["₹",Number(x.price||0).toFixed(2)]})}),s.jsxs("td",{className:"px-5 py-4",children:[v==="out"&&s.jsx("span",{className:"inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700",children:"Out of stock"}),v==="low"&&s.jsxs("span",{className:"inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700",children:[y," units · Low"]}),v==="good"&&s.jsxs("span",{className:"inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700",children:[y," units"]})]}),s.jsx("td",{className:"px-5 py-4",children:s.jsxs("div",{className:"flex justify-end items-center gap-2",children:[s.jsx("button",{onClick:()=>i(`/admin/products/${x.id}/edit`),className:`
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
                                `,children:"Delete"})]})})]},x.id)})})]})}),s.jsx("div",{className:"md:hidden divide-y divide-slate-100",children:u.map(x=>{var v,N;const y=Number(x.stock||0);return s.jsxs("div",{className:"p-4",children:[s.jsxs("div",{className:"flex items-start justify-between gap-3",children:[s.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[s.jsx("div",{className:"w-10 h-10 shrink-0 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-semibold",children:((N=(v=x.name)==null?void 0:v.charAt(0))==null?void 0:N.toUpperCase())||"P"}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("p",{className:"font-semibold text-sm text-slate-900 truncate",children:x.name}),s.jsxs("p",{className:"text-xs text-slate-400 mt-0.5",children:["Product #",x.id]})]})]}),s.jsxs("p",{className:"text-sm font-semibold text-slate-900 whitespace-nowrap",children:["₹",Number(x.price||0).toFixed(2)]})]}),s.jsxs("div",{className:"mt-4 flex items-center justify-between",children:[s.jsx("div",{children:y<=0?s.jsx("span",{className:"inline-flex rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700",children:"Out of stock"}):y<=10?s.jsxs("span",{className:"inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700",children:[y," units · Low"]}):s.jsxs("span",{className:"inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700",children:[y," units"]})}),s.jsxs("div",{className:"flex gap-2",children:[s.jsx("button",{onClick:()=>i(`/admin/products/${x.id}/edit`),className:"rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700",children:"Edit"}),s.jsx("button",{onClick:()=>c(x.id),className:"rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600",children:"Delete"})]})]})]},x.id)})}),s.jsx("div",{className:"border-t border-slate-200 px-5 py-3 bg-slate-50",children:s.jsxs("p",{className:"text-xs text-slate-500",children:["Showing"," ",s.jsx("span",{className:"font-semibold text-slate-700",children:u.length})," ","of"," ",s.jsx("span",{className:"font-semibold text-slate-700",children:e.length})," ","products"]})})]})]})]})})}function $u(){const{id:e}=Kl(),n=!!e,[t,r]=j.useState({name:"",category:"human",brand:"",description:"",price:0,stock:0,expiry_date:"",batch_number:"",image:"",requires_prescription:!1}),[l,a]=j.useState(!1),i=We();j.useEffect(()=>{let c=!0;return n&&(async()=>{try{const u=await Wm(e);c&&r({...u.data,category:u.data.category||"human",brand:u.data.brand||"",description:u.data.description||"",expiry_date:u.data.expiry_date||"",batch_number:u.data.batch_number||"",image:u.data.image||"",requires_prescription:!!u.data.requires_prescription})}catch(u){console.error(u)}})(),()=>c=!1},[e,n]);const o=async c=>{c.preventDefault(),a(!0);try{n?await o1(e,t):await i1(t),i("/admin/products")}catch(u){console.error(u),alert("Save failed")}finally{a(!1)}};return s.jsxs("div",{className:"max-w-2xl mx-auto bg-white p-6 rounded shadow",children:[s.jsxs("h2",{className:"text-xl font-semibold mb-4",children:[n?"Edit":"Create"," Product"]}),s.jsxs("form",{onSubmit:o,className:"space-y-3",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Name"}),s.jsx("input",{required:!0,value:t.name,onChange:c=>r({...t,name:c.target.value}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Description"}),s.jsx("textarea",{value:t.description,onChange:c=>r({...t,description:c.target.value}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Category"}),s.jsxs("select",{value:t.category,onChange:c=>r({...t,category:c.target.value}),className:"w-full p-2 border rounded",children:[s.jsx("option",{value:"human",children:"Human"}),s.jsx("option",{value:"veterinary",children:"Veterinary"}),s.jsx("option",{value:"otc",children:"OTC"})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Brand"}),s.jsx("input",{value:t.brand,onChange:c=>r({...t,brand:c.target.value}),className:"w-full p-2 border rounded"})]})]}),s.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Price"}),s.jsx("input",{type:"number",value:t.price,onChange:c=>r({...t,price:Number(c.target.value)}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Stock"}),s.jsx("input",{type:"number",value:t.stock,onChange:c=>r({...t,stock:Number(c.target.value)}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Requires Rx"}),s.jsxs("select",{value:String(t.requires_prescription),onChange:c=>r({...t,requires_prescription:c.target.value==="true"}),className:"w-full p-2 border rounded",children:[s.jsx("option",{value:"false",children:"No"}),s.jsx("option",{value:"true",children:"Yes"})]})]})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Expiry Date"}),s.jsx("input",{type:"date",value:t.expiry_date,onChange:c=>r({...t,expiry_date:c.target.value}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Batch Number"}),s.jsx("input",{value:t.batch_number,onChange:c=>r({...t,batch_number:c.target.value}),className:"w-full p-2 border rounded"})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm",children:"Image URL"}),s.jsx("input",{type:"url",value:t.image,onChange:c=>r({...t,image:c.target.value}),className:"w-full p-2 border rounded"})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("button",{className:"bg-blue-600 text-white px-4 py-2 rounded",disabled:l,children:l?"Saving...":"Save"}),s.jsx("button",{type:"button",className:"text-gray-600",onClick:()=>i(-1),children:"Cancel"})]})]})]})}function _1(){We();const[e,n]=j.useState([]),[t,r]=j.useState(!0),[l,a]=j.useState(""),[i,o]=j.useState(""),c=async()=>{r(!0),a("");try{const p=await u1({threshold:10});n(p.data)}catch(p){console.error(p),a("Failed to load low-stock products.")}finally{r(!1)}};j.useEffect(()=>{c()},[]);const u=e.filter(p=>{var x;return(x=p.name)==null?void 0:x.toLowerCase().includes(i.toLowerCase())}),f=p=>p<=0?{label:"Out of Stock",className:"bg-red-100 text-red-700"}:p<=5?{label:"Critical",className:"bg-red-100 text-red-700"}:{label:"Low Stock",className:"bg-amber-100 text-amber-700"},d=p=>`https://ganga-medicals.onrender.com/admin/products/product/${p}/change/`;return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`\r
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
              `,children:s.jsx(gn,{className:"h-6 w-6 text-amber-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
              `,children:[s.jsx(nr,{className:`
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
            `,children:[s.jsx(gn,{className:"h-5 w-5"}),s.jsx("p",{className:"text-sm font-medium",children:l})]}),s.jsx("button",{type:"button",onClick:c,className:`\r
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
        `,children:[s.jsx(Da,{icon:s.jsx(Xe,{className:"h-5 w-5"}),iconClass:"bg-slate-100 text-slate-600",title:"Low Stock Products",value:e.length,description:"Below 10 units"}),s.jsx(Da,{icon:s.jsx(gn,{className:"h-5 w-5"}),iconClass:"bg-red-50 text-red-600",title:"Critical Stock",value:e.filter(p=>Number(p.stock)<=5).length,description:"5 units or less"}),s.jsx(Da,{icon:s.jsx(Sl,{className:"h-5 w-5"}),iconClass:"bg-orange-50 text-orange-600",title:"Out of Stock",value:e.filter(p=>Number(p.stock)<=0).length,description:"Requires immediate action"})]}),s.jsxs("section",{className:`\r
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
            `,children:[s.jsx(_n,{className:`\r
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
              `,children:s.jsx(Xe,{className:"h-7 w-7 text-emerald-600"})}),s.jsx("h3",{className:`\r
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
              `,children:[s.jsx(_n,{className:`\r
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
                              `,children:s.jsx(Xe,{className:"h-5 w-5 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
  `,children:["Manage Product",s.jsx(ge,{className:"h-3.5 w-3.5"})]})})]},p.id)})})]})}),!t&&u.length>0&&s.jsx("div",{className:`\r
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
                          `,children:s.jsx(Xe,{className:"h-5 w-5 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
  `,children:["Manage Product",s.jsx(ge,{className:"h-3.5 w-3.5"})]})]})})]},p.id)})})]}),s.jsxs("div",{className:`\r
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
            `,children:["Manage All Products",s.jsx(ge,{className:"h-4 w-4"})]})]})]})]})}function Da({icon:e,iconClass:n,title:t,value:r,description:l}){return s.jsxs("div",{className:`\r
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
      `,children:l})]})}function C1(){const[e,n]=j.useState([]),[t,r]=j.useState(!0),[l,a]=j.useState(""),[i,o]=j.useState(""),c=async()=>{r(!0),a("");try{const x=await d1({days:30});n(x.data)}catch(x){console.error(x),a("Failed to load expiring products.")}finally{r(!1)}};j.useEffect(()=>{c()},[]);const u=e.filter(x=>{var y;return(y=x.name)==null?void 0:y.toLowerCase().includes(i.toLowerCase())}),f=x=>{if(!x)return null;const y=new Date,v=new Date(x);y.setHours(0,0,0,0),v.setHours(0,0,0,0);const N=v.getTime()-y.getTime();return Math.ceil(N/(1e3*60*60*24))},d=x=>x?new Date(x).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):"N/A",p=x=>x===null?{label:"Unknown",className:"bg-slate-100 text-slate-600"}:x<0?{label:"Expired",className:"bg-red-100 text-red-700"}:x<=7?{label:"Critical",className:"bg-red-100 text-red-700"}:x<=15?{label:"Urgent",className:"bg-orange-100 text-orange-700"}:{label:"Expiring Soon",className:"bg-amber-100 text-amber-700"};return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`\r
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
        `,children:[s.jsxs(B,{to:"/admin",className:`\r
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
              `,children:[s.jsx(nr,{className:`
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
          `,children:[s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx(gn,{className:"h-5 w-5"}),s.jsx("p",{className:"text-sm font-medium",children:l})]}),s.jsx("button",{onClick:c,className:`\r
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
        `,children:[s.jsx(Fa,{icon:s.jsx(Xe,{className:"h-5 w-5"}),iconClass:"bg-slate-100 text-slate-600",title:"Expiring Products",value:e.length,description:"Within 30 days"}),s.jsx(Fa,{icon:s.jsx(gn,{className:"h-5 w-5"}),iconClass:"bg-red-50 text-red-600",title:"Critical",value:e.filter(x=>f(x.expiry_date)<=7).length,description:"7 days or less"}),s.jsx(Fa,{icon:s.jsx(ng,{className:"h-5 w-5"}),iconClass:"bg-amber-50 text-amber-600",title:"Upcoming",value:e.filter(x=>{const y=f(x.expiry_date);return y>7&&y<=30}).length,description:"8–30 days remaining"})]}),s.jsxs("section",{className:`\r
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
            `,children:[s.jsx(_n,{className:`\r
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
              `,children:[s.jsx(_n,{className:`\r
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
                              `,children:s.jsx(Xe,{className:"h-5 w-5 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
                          `,children:s.jsx(Xe,{className:"h-5 w-5 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
        `,children:s.jsxs(B,{to:"/admin/products",className:`\r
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
            `,children:["Manage Products",s.jsx(ge,{className:"h-4 w-4"})]})})]})]})}function Fa({icon:e,iconClass:n,title:t,value:r,description:l}){return s.jsxs("div",{className:`\r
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
      `,children:l})]})}function P1(){const[e,n]=j.useState([]),[t,r]=j.useState(!0),[l,a]=j.useState(null),[i,o]=j.useState(""),[c,u]=j.useState([]),[f,d]=j.useState(!1),[p,x]=j.useState([]),[y,v]=j.useState([]),[N,m]=j.useState(!1),h=async()=>{var k,_,R;try{r(!0),a(null);const $=await Km();n(((k=$.data)==null?void 0:k.results)||$.data||[])}catch($){console.error("Inventory loading failed:",$),a(((R=(_=$.response)==null?void 0:_.data)==null?void 0:R.detail)||"Failed to load inventory.")}finally{r(!1)}},g=async()=>{var k,_;try{m(!0);const[R,$]=await Promise.all([x1(),g1()]);x(((k=R.data)==null?void 0:k.results)||R.data||[]),v(((_=$.data)==null?void 0:_.results)||$.data||[])}catch(R){console.error("Inventory alerts loading failed:",R)}finally{m(!1)}},b=async()=>{var k;try{d(!0);const _=await y1();u(((k=_.data)==null?void 0:k.results)||_.data||[])}catch(_){console.error("Stock history loading failed:",_)}finally{d(!1)}};j.useEffect(()=>{h(),b(),g()},[]);const S=e.filter(k=>{var T,J;const _=((T=k.product_name)==null?void 0:T.toLowerCase())||"",R=((J=k.batch_number)==null?void 0:J.toLowerCase())||"",$=i.toLowerCase();return _.includes($)||R.includes($)});return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:"border-b border-slate-200 bg-white",children:s.jsx("div",{className:`\r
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
              `,children:s.jsx(Sl,{className:"h-6 w-6 text-blue-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
                `,children:"Manage medicine batches and stock."})]})]}),s.jsxs("div",{className:"flex gap-3",children:[s.jsxs("button",{type:"button",onClick:h,disabled:t,className:`\r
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
                `,children:[s.jsx(nr,{className:`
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
                `,children:[s.jsx(Gl,{className:"h-4 w-4"}),"Add Batch"]})]})]})})}),s.jsxs("main",{className:`\r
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
          `,children:[s.jsx(_n,{className:`\r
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
        `,children:N?"—":p.length}),s.jsx("p",{className:`\r
          mt-1\r
          text-xs\r
          text-amber-700\r
        `,children:"Batches need restocking"})]}),s.jsx(gn,{className:`\r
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
        `,children:N?"—":y.length}),s.jsx("p",{className:`\r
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
            `,children:[S.length," batch",S.length!==1?"es":""]})]}),s.jsxs("div",{className:`\r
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
              `,children:k.batch_number||"-"}),s.jsx("td",{className:"px-6 py-4",children:s.jsx(R1,{type:k.transaction_type})}),s.jsx("td",{className:`\r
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
            `,children:"Loading inventory..."}):S.length===0?s.jsxs("div",{className:`\r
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
                `,children:s.jsxs("tr",{children:[s.jsx("th",{className:"px-6 py-3 text-left font-semibold text-slate-600",children:"Product"}),s.jsx("th",{className:"px-6 py-3 text-left font-semibold text-slate-600",children:"Batch"}),s.jsx("th",{className:"px-6 py-3 text-left font-semibold text-slate-600",children:"Expiry"}),s.jsx("th",{className:"px-6 py-3 text-right font-semibold text-slate-600",children:"MRP"}),s.jsx("th",{className:"px-6 py-3 text-right font-semibold text-slate-600",children:"Quantity"}),s.jsx("th",{className:"px-6 py-3 text-center font-semibold text-slate-600",children:"Status"})]})}),s.jsx("tbody",{className:`\r
                  divide-y\r
                  divide-slate-100\r
                `,children:S.map(k=>s.jsxs("tr",{className:"hover:bg-slate-50",children:[s.jsx("td",{className:`\r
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
                          `,children:[s.jsx(gn,{className:"h-3 w-3"}),"Low Stock"]}):s.jsx("span",{className:`\r
                            rounded-full\r
                            bg-emerald-50\r
                            px-3\r
                            py-1\r
                            text-xs\r
                            font-semibold\r
                            text-emerald-700\r
                          `,children:"In Stock"})})]},k.id))})]})})]})]})]})}function R1({type:e}){const n={purchase:"Purchase",sale:"Sale",sale_return:"Sale Return",purchase_return:"Purchase Return",adjustment:"Adjustment",expired:"Expired",damaged:"Damaged"},t={purchase:"bg-emerald-50 text-emerald-700",sale:"bg-blue-50 text-blue-700",sale_return:"bg-violet-50 text-violet-700",purchase_return:"bg-orange-50 text-orange-700",adjustment:"bg-amber-50 text-amber-700",expired:"bg-red-50 text-red-700",damaged:"bg-red-50 text-red-700"};return s.jsx("span",{className:`
        inline-flex
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        ${t[e]||"bg-slate-50 text-slate-700"}
      `,children:n[e]||e})}function Re({children:e,adminOnly:n=!1}){const{isAdmin:t,isAuthenticated:r,loading:l}=ys();return l?s.jsx("div",{className:"p-6 text-gray-600",children:"Loading..."}):r?n&&!t?s.jsx(Ir,{to:"/",replace:!0}):e:s.jsx(Ir,{to:"/login",replace:!0})}function O1(){var p,x;const{isAuthenticated:e,isAdmin:n,user:t,logout:r}=ys(),[l,a]=j.useState(!1),[i,o]=j.useState(!1),c=or(),u=y=>c.pathname===y,f=((x=(p=t==null?void 0:t.username)==null?void 0:p.charAt(0))==null?void 0:x.toUpperCase())||"U",d=()=>{a(!1)};return s.jsx("header",{className:`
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
        `,children:[s.jsxs(B,{to:"/",onClick:d,className:"flex items-center gap-3",children:[s.jsx("div",{className:`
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
          `,children:[s.jsx(kr,{to:"/",icon:s.jsx(yu,{className:"h-4 w-4"}),active:u("/"),children:"Home"}),s.jsx(kr,{to:"/products",icon:s.jsx(Xe,{className:"h-4 w-4"}),active:u("/products"),children:"Products"}),s.jsx(kr,{to:"/cart",icon:s.jsx(Xs,{className:"h-4 w-4"}),active:u("/cart"),children:"Cart"}),e&&s.jsx(kr,{to:"/profile",icon:s.jsx(yn,{className:"h-4 w-4"}),active:u("/profile"),children:"Profile"}),n&&s.jsx(kr,{to:"/admin",icon:s.jsx(ze,{className:"h-4 w-4"}),active:u("/admin"),children:"Admin"})]}),s.jsxs("div",{className:`
            flex
            items-center
            gap-2
          `,children:[s.jsx(B,{to:"/cart",className:`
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
                      `,children:t.role})]}),s.jsx(K0,{className:`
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
                            `,children:(t==null?void 0:t.email)||""})]})]})}),s.jsxs("div",{className:"p-2",children:[s.jsx(Bu,{to:"/profile",icon:s.jsx(yn,{className:"h-4 w-4"}),onClick:()=>o(!1),children:"My Profile"}),n&&s.jsx(Bu,{to:"/admin",icon:s.jsx(ze,{className:"h-4 w-4"}),onClick:()=>o(!1),children:"Admin Dashboard"})]}),s.jsx("div",{className:`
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
              `,children:[s.jsx(B,{to:"/login",className:`
                    rounded-xl
                    px-4
                    py-2.5
                    text-sm
                    font-semibold
                    text-slate-600
                    transition
                    hover:bg-slate-100
                    hover:text-slate-900
                  `,children:"Login"}),s.jsx(B,{to:"/register",className:`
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
              `,"aria-label":l?"Close navigation":"Open navigation",children:l?s.jsx(Vg,{className:"h-5 w-5"}):s.jsx(yg,{className:"h-5 w-5"})})]})]}),l&&s.jsxs("div",{className:`
            border-t
            border-slate-100
            py-3
            md:hidden
          `,children:[s.jsxs("div",{className:"space-y-1",children:[s.jsx(Sr,{to:"/",icon:s.jsx(yu,{className:"h-5 w-5"}),active:u("/"),onClick:d,children:"Home"}),s.jsx(Sr,{to:"/products",icon:s.jsx(Xe,{className:"h-5 w-5"}),active:u("/products"),onClick:d,children:"Products"}),s.jsx(Sr,{to:"/cart",icon:s.jsx(Xs,{className:"h-5 w-5"}),active:u("/cart"),onClick:d,children:"Cart"}),e&&s.jsx(Sr,{to:"/profile",icon:s.jsx(yn,{className:"h-5 w-5"}),active:u("/profile"),onClick:d,children:"Profile"}),n&&s.jsx(Sr,{to:"/admin",icon:s.jsx(ze,{className:"h-5 w-5"}),active:u("/admin"),onClick:d,children:"Admin Dashboard"})]}),e?s.jsxs("button",{type:"button",onClick:()=>{d(),r()},className:`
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
              `,children:[s.jsx(B,{to:"/login",onClick:d,className:`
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
                  `,children:"Login"}),s.jsx(B,{to:"/register",onClick:d,className:`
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
                  `,children:"Register"})]})]})]})})}function kr({to:e,icon:n,active:t,children:r}){return s.jsxs(B,{to:e,className:`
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
      `,children:[n,r]})}function Sr({to:e,icon:n,active:t,onClick:r,children:l}){return s.jsxs(B,{to:e,onClick:r,className:`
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
      `,children:[n,l]})}function Bu({to:e,icon:n,onClick:t,children:r}){return s.jsxs(B,{to:e,onClick:t,className:`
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
      `,children:[n,r]})}function L1(){return s.jsx("div",{className:`
      flex
      h-full
      w-full
      items-center
      justify-center
      bg-gradient-to-br
      from-emerald-50
      to-slate-100
      text-emerald-300
    `,children:s.jsx(Xe,{className:"h-12 w-12",strokeWidth:1.5})})}function T1({product:e}){const n=e.image||e.image_url||null,t=Number(e.stock||0),r=t<=0,l=t>0&&t<=5;return s.jsxs(B,{to:`/products/${e.id}`,className:`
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
            `}):s.jsx(L1,{}),s.jsx("div",{className:`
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
            `,children:[s.jsx(ze,{className:"h-3 w-3"}),"Prescription"]})})]}),s.jsxs("div",{className:"p-4 sm:p-5",children:[e.brand&&s.jsx("p",{className:`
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
          `,children:s.jsx(U0,{className:"h-4 w-4"})})]}),e.description?s.jsx("p",{className:`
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
          `}),"View Product"]})]})]})}function A1(){const[e,n]=j.useState([]),[t,r]=j.useState(!0),[l,a]=j.useState(""),[i,o]=j.useState("any");async function c(d){var p;r(!0);try{const x=await Ko(d);n(Array.isArray(x.data)?x.data:((p=x.data)==null?void 0:p.results)||[])}catch(x){console.error(x)}finally{r(!1)}}j.useEffect(()=>{c()},[]);const u=d=>{d==null||d.preventDefault();const p={};l&&(p.search=l),i==="true"&&(p.requires_prescription=!0),i==="false"&&(p.requires_prescription=!1),c(p)},f=()=>{a(""),o("any"),c()};return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`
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
              `,children:[s.jsx(kg,{className:"h-4 w-4"}),"Ganga Medicals"]}),s.jsx("h1",{className:`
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
            `,children:s.jsx(zg,{className:"h-4 w-4"})}),s.jsxs("div",{children:[s.jsx("h2",{className:`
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
            `,children:[s.jsxs("div",{className:"relative",children:[s.jsx(_n,{className:`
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
                `,children:[s.jsx(_n,{className:"h-4 w-4"}),"Search"]}),s.jsx("button",{type:"button",onClick:f,disabled:t,"aria-label":"Clear filters",title:"Clear filters",className:`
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
                `,children:s.jsx(nr,{className:"h-4 w-4"})})]})]})]}),t?s.jsx("div",{className:`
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
            `,children:s.jsx(_n,{className:"h-7 w-7"})}),s.jsx("h3",{className:`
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
              `,children:[s.jsx(nr,{className:"h-4 w-4"}),"Clear Filters"]})]}):s.jsx("div",{className:`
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
                `,children:s.jsx(T1,{product:d})},d.id))})]})]})}const Xm=j.createContext();function M1({children:e}){const[n,t]=j.useState([]);function r(c,u=1){t(f=>f.find(p=>p.product.id===c.id)?f.map(p=>p.product.id===c.id?{...p,qty:p.qty+u}:p):[...f,{product:c,qty:u}])}function l(c,u){t(f=>f.map(d=>d.product.id===c?{...d,qty:u}:d).filter(d=>d.qty>0))}function a(c){t(u=>u.filter(f=>f.product.id!==c))}function i(){t([])}const o=n.reduce((c,u)=>c+u.product.price*u.qty,0);return s.jsx(Xm.Provider,{value:{items:n,addToCart:r,updateQty:l,removeItem:a,clearCart:i,total:o},children:e})}function Go(){return j.useContext(Xm)}function z1(){const{id:e}=Kl(),[n,t]=j.useState(null),[r,l]=j.useState(!0),[a,i]=j.useState(1),{addToCart:o}=Go(),c=We();if(j.useEffect(()=>{let d=!0;async function p(){try{const x=await Wm(e);d&&t(x.data)}catch(x){console.error(x)}finally{d&&l(!1)}}return p(),()=>{d=!1}},[e]),r)return s.jsx("div",{children:"Loading..."});if(!n)return s.jsx("div",{children:"Product not found"});n.image||n.image_url;const u=Number(n.stock)<=0,f=()=>{const d=Math.max(1,Number(a)||1);o(n,d),c("/cart")};return s.jsx("div",{className:"max-w-3xl mx-auto bg-white p-6 rounded shadow",children:s.jsxs("div",{className:"flex gap-6",children:[s.jsx("div",{className:"w-48 h-48 bg-gray-100 flex items-center justify-center overflow-hidden rounded",children:n.image?s.jsx("img",{src:n.image,alt:n.name,className:"w-full h-full object-cover"}):s.jsx("span",{className:"text-gray-400"})}),s.jsxs("div",{className:"flex-1",children:[s.jsx("h1",{className:"text-2xl font-semibold",children:n.name}),s.jsx("p",{className:"text-gray-600 my-2",children:n.description}),s.jsxs("div",{className:"text-green-600 text-xl font-bold",children:["Rs. ",n.price]}),s.jsxs("div",{className:"mt-2 text-sm text-gray-500",children:["Stock: ",n.stock]}),n.requires_prescription?s.jsx("div",{className:"mt-1 text-sm text-orange-600",children:"Prescription required"}):null,s.jsxs("div",{className:"mt-4 flex items-center gap-2",children:[s.jsx("input",{type:"number",min:"1",max:Math.max(1,Number(n.stock)||1),value:a,onChange:d=>i(d.target.value),className:"w-24 p-2 border rounded",disabled:u}),s.jsx("button",{onClick:f,disabled:u,className:"bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400",children:u?"Out of stock":"Add to cart"})]})]})]})})}function D1(){var l,a,i,o,c;const{user:e}=ys();if(!e)return s.jsx("div",{className:"min-h-screen bg-slate-50 flex items-center justify-center px-4",children:s.jsxs("div",{className:`\r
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
          `,children:s.jsx(yn,{className:"h-7 w-7 text-slate-400"})}),s.jsx("h2",{className:`\r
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
                  `,children:s.jsx(B0,{className:"h-3.5 w-3.5 text-white"})})]}),s.jsxs("div",{children:[s.jsx("h2",{className:`\r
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
                    `,children:[s.jsx(ze,{className:"h-3.5 w-3.5"}),r]})})]})]})})})}),s.jsxs("div",{className:`\r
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
                `,children:s.jsx(yn,{className:"h-5 w-5 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:`\r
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
                  `,children:s.jsx(yn,{className:"h-4 w-4 text-slate-500"})}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("p",{className:`\r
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
                  `,children:s.jsx(_l,{className:"h-4 w-4 text-slate-500"})}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("p",{className:`\r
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
                  `,children:s.jsx(ze,{className:"h-4 w-4 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
                  `,children:s.jsx(q0,{className:"h-4 w-4 text-slate-500"})}),s.jsxs("div",{children:[s.jsx("p",{className:`\r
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
              `,children:s.jsx(Ai,{className:"h-5 w-5 text-emerald-600"})}),s.jsx("h3",{className:`\r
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
              `,children:"Retail | Human & Veterinary Medicines"})]})]})]})]})]})}function F1(){const{items:e,updateQty:n,removeItem:t,total:r}=Go(),l=We(),a=o=>{n(o.product.id,o.qty+1)},i=o=>{o.qty<=1||n(o.product.id,o.qty-1)};return s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("header",{className:"border-b border-slate-200 bg-white",children:s.jsx("div",{className:"mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8",children:s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("h1",{className:"text-2xl font-bold tracking-tight text-slate-900",children:"Shopping Cart"}),s.jsx("p",{className:"mt-1 text-sm text-slate-500",children:"Review your products before checkout"})]}),s.jsxs(B,{to:"/products",className:`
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
              `,children:"You haven't added any products yet. Browse our products and add something to your cart."}),s.jsxs(B,{to:"/products",className:`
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
                `,children:["Browse Products",s.jsx(ge,{className:"h-4 w-4"})]})]})}):s.jsxs("div",{className:`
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
                                `,children:s.jsx(xm,{className:"h-4 w-4"})})]}),s.jsxs("div",{className:`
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
                              `,children:["₹",u.toFixed(2)]})]})]})]})},c.id)})})]}),s.jsxs(B,{to:"/products",className:`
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
                  `,children:["Proceed to Checkout",s.jsx(ge,{className:`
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
                    `,children:s.jsx(gm,{className:"h-4 w-4 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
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
                    `,children:s.jsx(ze,{className:"h-4 w-4 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
                        text-xs
                        font-semibold
                        text-slate-800
                      `,children:"Secure Checkout"}),s.jsx("p",{className:`
                        mt-0.5
                        text-xs
                        text-slate-500
                      `,children:"Your payment information is protected"})]})]})]})]})})]})})]})}function I1(){const{items:e,total:n,clearCart:t}=Go(),r=We(),[l,a]=j.useState(""),[i,o]=j.useState(""),[c,u]=j.useState(!1),[f,d]=j.useState(""),p=async()=>{var x,y;if(d(""),e.length===0){d("Your cart is empty. Please add products before checkout.");return}if(!window.Razorpay){d("Razorpay checkout failed to load. Please refresh the page and try again.");return}if(!l.trim()){d("Please enter the customer name.");return}if(!i.trim()){d("Please enter the customer phone number.");return}u(!0);try{const N=(await m1(n)).data.order,m={key:"rzp_test_TNXTDXZeVZNLUX",amount:N.amount,currency:N.currency||"INR",name:"Ganga Medicals",description:"Pharmacy order payment",order_id:N.id,prefill:{name:l,contact:i},theme:{color:"#059669"},handler:async function(g){var b;try{((b=(await h1({razorpay_order_id:g.razorpay_order_id,razorpay_payment_id:g.razorpay_payment_id,razorpay_signature:g.razorpay_signature})).data)==null?void 0:b.status)==="verified"?(await qm({customer_name:l||void 0,customer_phone:i||void 0,items:e.map(k=>({product_id:k.product.id,quantity:k.qty,unit_price:k.product.price}))}),t(),alert("Payment successful and order placed"),r("/products")):d("Payment verification failed. Please contact support if money was deducted.")}catch(S){console.error(S),d("Payment verification error. Please contact support if money was deducted.")}},modal:{ondismiss:function(){u(!1)}}},h=new window.Razorpay(m);h.on("payment.failed",function(g){var b;console.error("Razorpay payment failed:",g.error),d(((b=g==null?void 0:g.error)==null?void 0:b.description)||"Payment failed. Please try again."),u(!1)}),h.open()}catch(v){console.error(v),d(((y=(x=v==null?void 0:v.response)==null?void 0:x.data)==null?void 0:y.detail)||"Could not initiate payment. Please try again."),u(!1)}};return e.length===0?s.jsx("div",{className:"min-h-screen bg-slate-50",children:s.jsx("div",{className:`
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
            `,children:"Add some products to your cart before proceeding to checkout."}),s.jsxs(B,{to:"/products",className:`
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
              `,children:["Browse Products",s.jsx(ge,{className:"h-4 w-4"})]})]})})}):s.jsxs("div",{className:"min-h-screen bg-slate-50",children:[s.jsx("div",{className:`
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
        `,children:[s.jsxs(B,{to:"/cart",className:`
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
            `,children:s.jsx(rg,{className:"h-5 w-5 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("h1",{className:`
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
                  `,children:s.jsx(yn,{className:"h-5 w-5 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("h2",{className:`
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
                    `,children:"Customer Name"}),s.jsxs("div",{className:"relative",children:[s.jsx(yn,{className:`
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
                    `,children:"Phone Number"}),s.jsxs("div",{className:"relative",children:[s.jsx(Ng,{className:`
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
                `,children:s.jsx(ze,{className:"h-5 w-5 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:`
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
                    `,children:[s.jsx(X0,{className:`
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
                        border-t-white`}),"Processing Payment..."]}):s.jsxs(s.Fragment,{children:[s.jsx(Ai,{className:"h-4 w-4 "}),"Pay ₹",Number(n).toFixed(2),s.jsx(ge,{className:`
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
                `,children:[s.jsx(Ai,{className:"h-3.5 w-3.5"}),"Secure payment powered by Razorpay"]}),s.jsxs("div",{className:`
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
                    `,children:s.jsx(gm,{className:"h-4 w-4 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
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
                    `,children:s.jsx(Io,{className:"h-4 w-4 text-emerald-600"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
                        text-xs
                        font-semibold
                        text-slate-800
                      `,children:"Verified Payment"}),s.jsx("p",{className:`
                        mt-0.5
                        text-xs
                        text-slate-500
                      `,children:"Payments are verified securely."})]})]})]})]})]})})]})})]})}function U1(){const[e,n]=j.useState([]),[t,r]=j.useState(!0);j.useEffect(()=>{l()},[]);async function l(){var i;try{r(!0);const o=await Qm();n(((i=o.data)==null?void 0:i.results)||o.data||[])}catch(o){console.error(o)}finally{r(!1)}}const a=e.reduce((i,o)=>i+Number(o.total_amount||0),0);return s.jsxs("div",{className:"mx-auto max-w-7xl space-y-6",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[s.jsxs("div",{children:[s.jsx("h1",{className:"text-2xl font-bold",children:"Billing"}),s.jsx("p",{className:"text-sm text-slate-500",children:"Manage medical store sales and invoices"})]}),s.jsxs("div",{className:"flex gap-3",children:[s.jsxs(B,{to:"/admin/billing/history",className:"inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-3 font-semibold",children:[s.jsx(ig,{className:"h-4 w-4"}),"Sales History"]}),s.jsxs(B,{to:"/admin/billing/new",className:"inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white hover:bg-emerald-700",children:[s.jsx(Gl,{className:"h-4 w-4"}),"New Bill"]})]})]}),s.jsxs("div",{className:"grid gap-4 md:grid-cols-3",children:[s.jsxs("div",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("div",{className:"text-sm text-slate-500",children:"Total Bills"}),s.jsx("div",{className:"mt-2 text-2xl font-bold",children:e.length})]}),s.jsxs("div",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("div",{className:"text-sm text-slate-500",children:"Total Sales"}),s.jsxs("div",{className:"mt-2 text-2xl font-bold",children:["₹",a.toFixed(2)]})]}),s.jsxs("div",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("div",{className:"text-sm text-slate-500",children:"Latest Bill"}),s.jsx("div",{className:"mt-2 text-2xl font-bold",children:e.length?`#${e[0].id}`:"-"})]})]}),s.jsxs("div",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsxs("div",{className:"mb-4 flex items-center gap-2",children:[s.jsx(Pg,{className:"h-5 w-5"}),s.jsx("h2",{className:"font-semibold",children:"Recent Bills"})]}),t?s.jsx("div",{className:"py-8 text-center",children:"Loading..."}):e.length===0?s.jsx("div",{className:"py-8 text-center text-slate-500",children:"No bills yet."}):s.jsx("div",{className:"divide-y",children:e.slice(0,10).map(i=>s.jsxs(B,{to:`/admin/billing/${i.id}`,className:"flex items-center justify-between gap-4 py-4 hover:bg-slate-50",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"font-semibold",children:["Bill #",i.id]}),s.jsx("div",{className:"text-sm text-slate-500",children:i.customer_name||"Walk-in Customer"})]}),s.jsxs("div",{className:"text-right",children:[s.jsxs("div",{className:"font-semibold",children:["₹",Number(i.total_amount).toFixed(2)]}),s.jsx("div",{className:"text-xs uppercase text-slate-500",children:i.payment_method||"-"})]})]},i.id))})]})]})}function $1(){const e=We(),[n,t]=j.useState([]),[r,l]=j.useState([]),[a,i]=j.useState(""),[o,c]=j.useState(null),[u,f]=j.useState(null),[d,p]=j.useState(1),[x,y]=j.useState([]),[v,N]=j.useState(""),[m,h]=j.useState(""),[g,b]=j.useState("0"),[S,k]=j.useState("cash"),[_,R]=j.useState(!1),[$,T]=j.useState(""),[J,qe]=j.useState(!1);j.useEffect(()=>{un()},[]);async function un(){var P,F,V;try{const A=await Ko();t(((P=A.data)==null?void 0:P.results)||A.data||[])}catch(A){console.error(A),T(((V=(F=A.response)==null?void 0:F.data)==null?void 0:V.detail)||"Unable to load products.")}}async function Se(P){var F;c(P),f(null);try{const V=await Km({product:P.id,is_active:!0}),A=((F=V.data)==null?void 0:F.results)||V.data||[];l(A.filter(q=>q.product===P.id&&q.is_active&&q.quantity>0))}catch(V){console.error(V),T("Unable to load product batches.")}}const vn=j.useMemo(()=>{const P=a.trim().toLowerCase();return P?n.filter(F=>{var V,A;return((V=F.name)==null?void 0:V.toLowerCase().includes(P))||((A=F.brand)==null?void 0:A.toLowerCase().includes(P))}).slice(0,10):n.slice(0,10)},[n,a]);function nn(){if(!o){T("Select a product.");return}if(!u){T("Select a batch.");return}const P=Number(d);if(!Number.isInteger(P)||P<=0){T("Enter a valid quantity.");return}if(P>u.quantity){T("Quantity exceeds available stock.");return}const F=x.findIndex(V=>V.batch_id===u.id);if(F>=0){const V=[...x],A=V[F].quantity+P;if(A>u.quantity){T("Quantity exceeds available stock.");return}V[F]={...V[F],quantity:A},y(V)}else y([...x,{product_id:o.id,product_name:o.name,batch_id:u.id,batch_number:u.batch_number,quantity:P,unit_price:Number(u.selling_price),available_quantity:u.quantity}]);p(1),c(null),f(null),l([]),i(""),T("")}function dn(P){y(x.filter((F,V)=>V!==P))}function O(P,F){const V=[...x],A=V[P],q=A.quantity+F;if(q<=0){dn(P);return}q>A.available_quantity||(A.quantity=q,y(V))}const z=x.reduce((P,F)=>P+F.quantity*Number(F.unit_price),0),M=Math.max(0,Number(g)||0),I=Math.max(0,z-M);async function G(){var P,F,V,A;if(!x.length){T("Add at least one item.");return}if(M>z){T("Discount cannot exceed subtotal.");return}R(!0),T("");try{const q={customer_name:v.trim()||null,customer_phone:m.trim()||null,payment_method:S,discount:M.toFixed(2),items:x.map(_t=>({product_id:_t.product_id,batch_id:_t.batch_id,quantity:_t.quantity,unit_price:Number(_t.unit_price).toFixed(2)}))},vs=(await qm(q)).data.id;qe(!0),setTimeout(()=>{e(`/admin/billing/${vs}`)},500)}catch(q){console.error(q),T(((F=(P=q.response)==null?void 0:P.data)==null?void 0:F.detail)||((A=(V=q.response)==null?void 0:V.data)==null?void 0:A.message)||"Unable to create bill.")}finally{R(!1)}}return s.jsxs("div",{className:"mx-auto max-w-7xl space-y-6",children:[s.jsxs("div",{className:"flex items-center gap-4",children:[s.jsx(B,{to:"/admin/billing",className:"rounded-xl border bg-white p-2",children:s.jsx(Ln,{className:"h-5 w-5"})}),s.jsxs("div",{children:[s.jsx("h1",{className:"text-2xl font-bold",children:"New Bill"}),s.jsx("p",{className:"text-sm text-slate-500",children:"Create a new customer sale"})]})]}),$&&s.jsx("div",{className:"rounded-xl bg-red-50 p-4 text-sm text-red-700",children:$}),J&&s.jsxs("div",{className:"flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700",children:[s.jsx(Y0,{className:"h-5 w-5"}),"Bill created successfully."]}),s.jsxs("div",{className:"grid gap-6 lg:grid-cols-3",children:[s.jsxs("div",{className:"space-y-6 lg:col-span-2",children:[s.jsxs("section",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("h2",{className:"mb-4 font-semibold",children:"Customer"}),s.jsxs("div",{className:"grid gap-4 md:grid-cols-2",children:[s.jsx("input",{value:v,onChange:P=>N(P.target.value),placeholder:"Customer name",className:"rounded-xl border px-4 py-3"}),s.jsx("input",{value:m,onChange:P=>h(P.target.value),placeholder:"Phone number",className:"rounded-xl border px-4 py-3"})]})]}),s.jsxs("section",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("h2",{className:"mb-4 font-semibold",children:"Add Product"}),s.jsxs("div",{className:"relative",children:[s.jsx(_n,{className:"absolute left-3 top-3.5 h-5 w-5 text-slate-400"}),s.jsx("input",{value:a,onChange:P=>i(P.target.value),placeholder:"Search medicine...",className:"w-full rounded-xl border py-3 pl-10 pr-4"})]}),a&&vn.length>0&&s.jsx("div",{className:"mt-2 divide-y rounded-xl border",children:vn.map(P=>s.jsxs("button",{type:"button",onClick:()=>Se(P),className:"block w-full p-3 text-left hover:bg-slate-50",children:[s.jsx("div",{className:"font-medium",children:P.name}),P.brand&&s.jsx("div",{className:"text-xs text-slate-500",children:P.brand})]},P.id))}),o&&s.jsxs("div",{className:"mt-5 rounded-xl border p-4",children:[s.jsx("div",{className:"mb-3 font-semibold",children:o.name}),s.jsx("label",{className:"mb-2 block text-sm",children:"Select Batch"}),s.jsxs("select",{value:(u==null?void 0:u.id)||"",onChange:P=>{const F=r.find(V=>V.id===Number(P.target.value));f(F||null)},className:"w-full rounded-xl border px-4 py-3",children:[s.jsx("option",{value:"",children:"Select batch"}),r.map(P=>s.jsxs("option",{value:P.id,children:[P.batch_number," — Stock ",P.quantity," — ₹",P.selling_price]},P.id))]}),u&&s.jsxs("div",{className:"mt-4 grid gap-4 md:grid-cols-3",children:[s.jsxs("div",{children:[s.jsx("label",{className:"text-xs text-slate-500",children:"MRP"}),s.jsxs("div",{className:"font-semibold",children:["₹",u.mrp]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"text-xs text-slate-500",children:"Selling Price"}),s.jsxs("div",{className:"font-semibold",children:["₹",u.selling_price]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"text-xs text-slate-500",children:"Available"}),s.jsx("div",{className:"font-semibold",children:u.quantity})]})]}),s.jsxs("div",{className:"mt-4 flex gap-3",children:[s.jsx("input",{type:"number",min:"1",value:d,onChange:P=>p(P.target.value),className:"w-32 rounded-xl border px-4 py-3"}),s.jsx("button",{type:"button",onClick:nn,className:"rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700",children:"Add to Bill"})]})]})]}),s.jsxs("section",{className:"rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("h2",{className:"mb-4 font-semibold",children:"Bill Items"}),x.length?s.jsx("div",{className:"space-y-3",children:x.map((P,F)=>s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4",children:[s.jsxs("div",{children:[s.jsx("div",{className:"font-semibold",children:P.product_name}),s.jsxs("div",{className:"text-xs text-slate-500",children:["Batch ",P.batch_number]}),s.jsxs("div",{className:"text-sm",children:["₹",P.unit_price]})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("button",{type:"button",onClick:()=>O(F,-1),className:"rounded-lg border p-2",children:s.jsx(pm,{className:"h-4 w-4"})}),s.jsx("span",{className:"w-8 text-center",children:P.quantity}),s.jsx("button",{type:"button",onClick:()=>O(F,1),className:"rounded-lg border p-2",children:s.jsx(Gl,{className:"h-4 w-4"})}),s.jsx("button",{type:"button",onClick:()=>dn(F),className:"ml-2 rounded-lg p-2 text-red-600",children:s.jsx(xm,{className:"h-4 w-4"})})]}),s.jsxs("div",{className:"font-semibold",children:["₹",(P.quantity*Number(P.unit_price)).toFixed(2)]})]},P.batch_id))}):s.jsx("div",{className:"py-10 text-center text-sm text-slate-500",children:"No products added."})]})]}),s.jsxs("aside",{className:"h-fit rounded-2xl bg-white p-5 shadow-sm",children:[s.jsx("h2",{className:"mb-5 text-lg font-bold",children:"Bill Summary"}),s.jsxs("div",{className:"space-y-3 text-sm",children:[s.jsxs("div",{className:"flex justify-between",children:[s.jsx("span",{children:"Subtotal"}),s.jsxs("span",{children:["₹",z.toFixed(2)]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block",children:"Discount"}),s.jsx("input",{type:"number",min:"0",value:g,onChange:P=>b(P.target.value),className:"w-full rounded-xl border px-4 py-3"})]}),s.jsxs("div",{className:"border-t pt-4",children:[s.jsx("label",{className:"mb-1 block",children:"Payment Method"}),s.jsxs("select",{value:S,onChange:P=>k(P.target.value),className:"w-full rounded-xl border px-4 py-3",children:[s.jsx("option",{value:"cash",children:"Cash"}),s.jsx("option",{value:"upi",children:"UPI"}),s.jsx("option",{value:"card",children:"Card"}),s.jsx("option",{value:"razorpay",children:"Razorpay"})]})]}),s.jsxs("div",{className:"flex justify-between border-t pt-4 text-lg font-bold",children:[s.jsx("span",{children:"Total"}),s.jsxs("span",{children:["₹",I.toFixed(2)]})]}),s.jsx("button",{type:"button",disabled:_||!x.length,onClick:G,className:"mt-4 w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50",children:_?"Creating Bill...":"Complete Bill"})]})]})]})]})}function B1(){var c;const{id:e}=Kl(),[n,t]=j.useState(null),[r,l]=j.useState(!0),[a,i]=j.useState("");j.useEffect(()=>{o()},[e]);async function o(){var u,f;try{l(!0);const d=await f1(e);t(d.data)}catch(d){console.error(d),i(((f=(u=d.response)==null?void 0:u.data)==null?void 0:f.detail)||"Unable to load bill.")}finally{l(!1)}}return r?s.jsx("div",{className:"p-8 text-center",children:"Loading bill..."}):a?s.jsx("div",{className:"rounded-xl bg-red-50 p-4 text-red-700",children:a}):n?s.jsxs("div",{className:"mx-auto max-w-3xl",children:[s.jsxs("div",{className:"mb-6 flex items-center justify-between",children:[s.jsxs(B,{to:"/admin/billing",className:"flex items-center gap-2",children:[s.jsx(Ln,{className:"h-5 w-5"}),"Billing"]}),s.jsxs("button",{type:"button",onClick:()=>window.print(),className:"flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-white",children:[s.jsx(_g,{className:"h-4 w-4"}),"Print"]})]}),s.jsxs("div",{className:"rounded-2xl bg-white p-8 shadow-sm",children:[s.jsxs("div",{className:"border-b pb-6",children:[s.jsx("h1",{className:"text-2xl font-bold",children:"Ganga Medicals"}),s.jsxs("p",{className:"text-sm text-slate-500",children:["Invoice #",n.id]})]}),s.jsxs("div",{className:"grid gap-4 border-b py-6 md:grid-cols-2",children:[s.jsxs("div",{children:[s.jsx("div",{className:"text-xs text-slate-500",children:"Customer"}),s.jsx("div",{className:"font-medium",children:n.customer_name||"Walk-in Customer"})]}),s.jsxs("div",{children:[s.jsx("div",{className:"text-xs text-slate-500",children:"Phone"}),s.jsx("div",{children:n.customer_phone||"-"})]}),s.jsxs("div",{children:[s.jsx("div",{className:"text-xs text-slate-500",children:"Payment"}),s.jsx("div",{className:"uppercase",children:n.payment_method||"-"})]}),s.jsxs("div",{children:[s.jsx("div",{className:"text-xs text-slate-500",children:"Status"}),s.jsx("div",{className:"capitalize",children:n.status})]})]}),s.jsxs("div",{className:"py-6",children:[s.jsxs("div",{className:"grid grid-cols-5 gap-3 border-b pb-3 text-xs font-semibold text-slate-500",children:[s.jsx("span",{className:"col-span-2",children:"Product"}),s.jsx("span",{children:"Batch"}),s.jsx("span",{children:"Qty"}),s.jsx("span",{className:"text-right",children:"Amount"})]}),s.jsx("div",{className:"divide-y",children:(c=n.items)==null?void 0:c.map(u=>{var f;return s.jsxs("div",{className:"grid grid-cols-5 gap-3 py-4 text-sm",children:[s.jsx("div",{className:"col-span-2 font-medium",children:(f=u.product)==null?void 0:f.name}),s.jsx("div",{children:u.batch_number||"-"}),s.jsx("div",{children:u.quantity}),s.jsxs("div",{className:"text-right",children:["₹",(Number(u.quantity)*Number(u.unit_price)).toFixed(2)]})]},u.id)})})]}),s.jsxs("div",{className:"ml-auto max-w-xs space-y-3 border-t pt-6",children:[s.jsxs("div",{className:"flex justify-between",children:[s.jsx("span",{children:"Subtotal"}),s.jsxs("span",{children:["₹",Number(n.subtotal||0).toFixed(2)]})]}),s.jsxs("div",{className:"flex justify-between",children:[s.jsx("span",{children:"Discount"}),s.jsxs("span",{children:["₹",Number(n.discount||0).toFixed(2)]})]}),s.jsxs("div",{className:"flex justify-between border-t pt-3 text-lg font-bold",children:[s.jsx("span",{children:"Total"}),s.jsxs("span",{children:["₹",Number(n.total_amount||0).toFixed(2)]})]})]})]})]}):null}function H1(){const[e,n]=j.useState([]),[t,r]=j.useState(!0),[l,a]=j.useState("");j.useEffect(()=>{i()},[]);async function i(){var o,c,u;try{r(!0);const f=await Qm();n(((o=f.data)==null?void 0:o.results)||f.data||[])}catch(f){console.error(f),a(((u=(c=f.response)==null?void 0:c.data)==null?void 0:u.detail)||"Unable to load sales.")}finally{r(!1)}}return s.jsxs("div",{className:"mx-auto max-w-7xl space-y-6",children:[s.jsxs("div",{className:"flex items-center gap-4",children:[s.jsx(B,{to:"/admin/billing",className:"rounded-xl border bg-white p-2",children:s.jsx(Ln,{className:"h-5 w-5"})}),s.jsxs("div",{children:[s.jsx("h1",{className:"text-2xl font-bold",children:"Sales History"}),s.jsx("p",{className:"text-sm text-slate-500",children:"View completed and previous bills"})]})]}),l&&s.jsx("div",{className:"rounded-xl bg-red-50 p-4 text-red-700",children:l}),s.jsx("div",{className:"overflow-hidden rounded-2xl bg-white shadow-sm",children:t?s.jsx("div",{className:"p-8 text-center",children:"Loading sales..."}):s.jsx("div",{className:"overflow-x-auto",children:s.jsxs("table",{className:"w-full text-sm",children:[s.jsx("thead",{className:"bg-slate-50 text-left",children:s.jsxs("tr",{children:[s.jsx("th",{className:"px-5 py-4",children:"Bill"}),s.jsx("th",{className:"px-5 py-4",children:"Customer"}),s.jsx("th",{className:"px-5 py-4",children:"Payment"}),s.jsx("th",{className:"px-5 py-4",children:"Status"}),s.jsx("th",{className:"px-5 py-4",children:"Total"}),s.jsx("th",{className:"px-5 py-4"})]})}),s.jsx("tbody",{className:"divide-y",children:e.map(o=>s.jsxs("tr",{children:[s.jsxs("td",{className:"px-5 py-4 font-medium",children:["#",o.id]}),s.jsx("td",{className:"px-5 py-4",children:o.customer_name||"Walk-in Customer"}),s.jsx("td",{className:"px-5 py-4 uppercase",children:o.payment_method||"-"}),s.jsx("td",{className:"px-5 py-4 capitalize",children:o.status}),s.jsxs("td",{className:"px-5 py-4 font-semibold",children:["₹",Number(o.total_amount).toFixed(2)]}),s.jsx("td",{className:"px-5 py-4",children:s.jsx(B,{to:`/admin/billing/${o.id}`,className:"inline-flex rounded-lg border p-2",children:s.jsx(as,{className:"h-4 w-4"})})})]},o.id))})]})})})]})}function V1(){return s.jsxs("div",{className:"min-h-screen bg-gray-50",children:[s.jsx(O1,{}),s.jsx("main",{className:"p-4",children:s.jsxs(y0,{children:[s.jsx(ee,{path:"/",element:s.jsx(Ir,{to:"/products",replace:!0})}),s.jsx(ee,{path:"/register",element:s.jsx(N1,{})}),s.jsx(ee,{path:"/login",element:s.jsx(j1,{})}),s.jsx(ee,{path:"/forgot-password",element:s.jsx(b1,{})}),s.jsx(ee,{path:"/reset-password/:uid/:token",element:s.jsx(k1,{})}),s.jsx(ee,{path:"/products",element:s.jsx(A1,{})}),s.jsx(ee,{path:"/products/:id",element:s.jsx(z1,{})}),s.jsx(ee,{path:"/profile",element:s.jsx(Re,{children:s.jsx(D1,{})})}),s.jsx(ee,{path:"/cart",element:s.jsx(Re,{children:s.jsx(F1,{})})}),s.jsx(ee,{path:"/checkout",element:s.jsx(Re,{children:s.jsx(I1,{})})}),s.jsx(ee,{path:"/admin",element:s.jsx(Re,{adminOnly:!0,children:s.jsx(S1,{})})}),s.jsx(ee,{path:"/admin/billing",element:s.jsx(Re,{adminOnly:!0,children:s.jsx(U1,{})})}),s.jsx(ee,{path:"/admin/billing/new",element:s.jsx(Re,{adminOnly:!0,children:s.jsx($1,{})})}),s.jsx(ee,{path:"/admin/billing/:id",element:s.jsx(Re,{adminOnly:!0,children:s.jsx(B1,{})})}),s.jsx(ee,{path:"/admin/billing/history",element:s.jsx(Re,{adminOnly:!0,children:s.jsx(H1,{})})}),s.jsx(ee,{path:"/admin/products",element:s.jsx(Re,{adminOnly:!0,children:s.jsx(E1,{})})}),s.jsx(ee,{path:"/admin/products/create",element:s.jsx(Re,{adminOnly:!0,children:s.jsx($u,{})})}),s.jsx(ee,{path:"/admin/products/:id/edit",element:s.jsx(Re,{adminOnly:!0,children:s.jsx($u,{})})}),s.jsx(ee,{path:"/admin/inventory",element:s.jsx(Re,{adminOnly:!0,children:s.jsx(P1,{})})}),s.jsx(ee,{path:"/admin/products/low_stock",element:s.jsx(Re,{adminOnly:!0,children:s.jsx(_1,{})})}),s.jsx(ee,{path:"/admin/products/expiring_soon",element:s.jsx(Re,{adminOnly:!0,children:s.jsx(C1,{})})}),s.jsx(ee,{path:"/tailwind-test",element:s.jsx(Ir,{to:"/products",replace:!0})}),s.jsx(ee,{path:"*",element:s.jsx(Ir,{to:"/",replace:!0})})]})})]})}rm(document.getElementById("root")).render(s.jsx(Zu.StrictMode,{children:s.jsx(S0,{future:{v7_startTransition:!0,v7_relativeSplatPath:!0},children:s.jsx(w1,{children:s.jsx(M1,{children:s.jsx(V1,{})})})})}));
