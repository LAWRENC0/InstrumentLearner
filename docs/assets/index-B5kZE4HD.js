var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function k(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function A(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ee=/\/+/g;function te(e,t){return typeof e==`object`&&e&&e.key!=null?A(``+e.key):t.toString(36)}function ne(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function re(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,re(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+te(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(ee,`$&/`)+`/`),re(o,r,i,``,function(e){return e})):o!=null&&(k(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ee,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+te(a,u),c+=re(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+te(a,u++),c+=re(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return re(ne(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function j(e,t,n){if(e==null)return e;var r=[],i=0;return re(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ie(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var ae=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function oe(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,ae)}catch(e){ae(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function M(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else oe(M.bind(null,e))}var N={map:j,forEach:function(e,t,n){j(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return j(e,function(){t++}),t},toArray:function(e){return j(e,function(e){return e})||[]},only:function(e){if(!k(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=N,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=M,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=k,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ie}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=oe,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.0`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&ee(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ee(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function ee(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,ee(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.0`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var D=Object.assign,O=Symbol.for(`react.element`),k=Symbol.for(`react.transitional.element`),A=Symbol.for(`react.portal`),ee=Symbol.for(`react.fragment`),te=Symbol.for(`react.strict_mode`),ne=Symbol.for(`react.profiler`),re=Symbol.for(`react.consumer`),j=Symbol.for(`react.context`),ie=Symbol.for(`react.forward_ref`),ae=Symbol.for(`react.suspense`),oe=Symbol.for(`react.suspense_list`),M=Symbol.for(`react.memo`),N=Symbol.for(`react.lazy`),se=Symbol.for(`react.activity`),ce=Symbol.for(`react.legacy_hidden`),le=Symbol.for(`react.memo_cache_sentinel`),ue=Symbol.for(`react.view_transition`),P=Symbol.for(`react.recoverable`),de=Symbol.iterator;function fe(e){return typeof e!=`object`||!e?null:(e=de&&e[de]||e[`@@iterator`],typeof e==`function`?e:null)}var pe=Symbol.for(`react.client.reference`);function F(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===pe?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ee:return`Fragment`;case ne:return`Profiler`;case te:return`StrictMode`;case ae:return`Suspense`;case oe:return`SuspenseList`;case se:return`Activity`;case ue:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case A:return`Portal`;case j:return e.displayName||`Context`;case re:return(e._context.displayName||`Context`)+`.Consumer`;case ie:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case M:return t=e.displayName||null,t===null?F(e.type)||`Memo`:t;case N:t=e._payload,e=e._init;try{return F(e(t))}catch{}}return null}var me=Array.isArray,I=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,L=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,he={pending:!1,data:null,method:null,action:null},ge=[],_e=-1;function ve(e){return{current:e}}function ye(e){0>_e||(e.current=ge[_e],ge[_e]=null,_e--)}function R(e,t){_e++,ge[_e]=e.current,e.current=t}var be=ve(null),xe=ve(null),Se=ve(null),Ce=ve(null);function we(e,t){switch(R(Se,t),R(xe,e),R(be,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}ye(be),R(be,e)}function Te(){ye(be),ye(xe),ye(Se)}function Ee(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,R(Ce,e)),t=be.current;var n=dp(t,e.type);t!==n&&(R(xe,e),R(be,n))}function De(e){xe.current===e&&(ye(be),ye(xe)),Ce.current===e&&(ye(Ce),sh._currentValue=he)}var Oe,ke;function Ae(e){if(Oe===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Oe=t&&t[1]||``,ke=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Oe+e+ke}var je=!1;function Me(e,t){if(!e||je)return``;je=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{je=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ae(n):``}function Ne(e,t){switch(e.tag){case 26:case 27:case 5:return Ae(e.type);case 16:return Ae(`Lazy`);case 13:return e.child!==t&&t!==null?Ae(`Suspense Fallback`):Ae(`Suspense`);case 19:return Ae(`SuspenseList`);case 0:case 15:return Me(e.type,!1);case 11:return Me(e.type.render,!1);case 1:return Me(e.type,!0);case 31:return Ae(`Activity`);case 30:return Ae(`ViewTransition`);default:return``}}function Pe(e){try{var t=``,n=null;do t+=Ne(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Fe=Object.prototype.hasOwnProperty,Ie=t.unstable_scheduleCallback,Le=t.unstable_cancelCallback,Re=t.unstable_shouldYield,ze=t.unstable_requestPaint,Be=t.unstable_now,Ve=t.unstable_getCurrentPriorityLevel,He=t.unstable_ImmediatePriority,Ue=t.unstable_UserBlockingPriority,We=t.unstable_NormalPriority,Ge=t.unstable_LowPriority,Ke=t.unstable_IdlePriority,qe=t.log,Je=t.unstable_setDisableYieldValue,Ye=null,Xe=null;function Ze(e){if(typeof qe==`function`&&Je(e),Xe&&typeof Xe.setStrictMode==`function`)try{Xe.setStrictMode(Ye,e)}catch{}}var Qe=Math.clz32?Math.clz32:tt,$e=Math.log,et=Math.LN2;function tt(e){return e>>>=0,e===0?32:31-($e(e)/et|0)|0}var nt=256,rt=262144,it=4194304;function at(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ot(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=at(n))):i=at(o):i=at(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=at(n))):i=at(o)):i=at(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function st(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ct(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Qe(n),i=1<<r;t|=e[r],n&=~i}return t}function lt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ut(){var e=it;return it<<=1,!(it&62914560)&&(it=4194304),e}function dt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ft(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function pt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Qe(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&mt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function mt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Qe(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function ht(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Qe(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function gt(e,t){var n=t&-t;return n=n&42?1:_t(n),(n&(e.suspendedLanes|t))===0?n:0}function _t(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function vt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function yt(){var e=L.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function bt(e,t){var n=L.p;try{return L.p=e,t()}finally{L.p=n}}var xt=Math.random().toString(36).slice(2),St=`__reactFiber$`+xt,Ct=`__reactProps$`+xt,wt=`__reactContainer$`+xt,Tt=`__reactEvents$`+xt,Et=`__reactListeners$`+xt,Dt=`__reactHandles$`+xt,Ot=`__reactResources$`+xt,kt=`__reactMarker$`+xt,At=`__reactLoad$`+xt;function jt(e){delete e[St],delete e[Ct],delete e[Et],delete e[Dt]}function Mt(e){var t;if(t=e[St])return t;for(var n=e.parentNode;n;){if(t=n[wt]||n[St]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[St])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Nt(e){if(e=e[St]||e[wt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Pt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Ft(e){var t=e[Ot];return t||=e[Ot]={hoistableStyles:new Map,hoistableScripts:new Map},t}function It(e){e[kt]=!0}function Lt(e){e[At]=void 0}var Rt=new Set,zt={};function Bt(e,t){Vt(e,t),Vt(e+`Capture`,t)}function Vt(e,t){for(zt[e]=t,e=0;e<t.length;e++)Rt.add(t[e])}var Ht=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Ut={},Wt={};function Gt(e){return Fe.call(Wt,e)?!0:Fe.call(Ut,e)?!1:Ht.test(e)?Wt[e]=!0:(Ut[e]=!0,!1)}var z=!1;function Kt(){var e=z;return z=!1,e}function qt(e,t,n){if(Gt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Jt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Yt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function B(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Xt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Zt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Qt(e){if(!e._valueTracker){var t=Xt(e)?`checked`:`value`;e._valueTracker=Zt(e,t,``+e[t])}}function $t(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Xt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var en=/[\n"\\]/g;function tn(e){return e.replace(en,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function nn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+B(t)):e.value!==``+B(t)&&(e.value=``+B(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):an(e,B(n)):o===`number`&&e.value==t?an(e,B(e.value)):an(e,B(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+B(s):e.removeAttribute(`name`)}function rn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Qt(e);return}n=n==null?``:``+B(n),t=t==null?n:``+B(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Qt(e)}function an(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function on(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+B(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function sn(e,t,n){if(t!=null&&(t=``+B(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+B(n)}function cn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(me(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=B(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Qt(e)}function ln(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var un=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function dn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||un.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function fn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,z=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(dn(e,a,r),z=!0)}else for(var o in t)t.hasOwnProperty(o)&&dn(e,o,t[o])}function pn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var mn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),hn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function gn(e){return hn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function _n(){}var vn=null;function yn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var bn=null,xn=null;function Sn(e){var t=Nt(e);if(t&&(e=t.stateNode)){var n=e[Ct]||null;a:switch(e=t.stateNode,t.type){case`input`:if(nn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+tn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Ct]||null;if(!a)throw Error(i(90));nn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&$t(r)}break a;case`textarea`:sn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&on(e,!!n.multiple,t,!1)}}}var Cn=!1;function wn(e,t,n){if(Cn)return e(t,n);Cn=!0;try{return e(t)}finally{if(Cn=!1,(bn!==null||xn!==null)&&(zd(),bn&&(t=bn,e=xn,xn=bn=null,Sn(t),e)))for(t=0;t<e.length;t++)Sn(e[t])}}function Tn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Ct]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var En=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Dn=!1;if(En)try{var On={};Object.defineProperty(On,"passive",{get:function(){Dn=!0}}),window.addEventListener(`test`,On,On),window.removeEventListener(`test`,On,On)}catch{Dn=!1}var kn=null,An=null,jn=null;function Mn(){if(jn)return jn;var e,t=An,n=t.length,r,i=`value`in kn?kn.value:kn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return jn=i.slice(e,1<r?1-r:void 0)}function Nn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Pn(){return!0}function Fn(){return!1}function In(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Pn:Fn,this.isPropagationStopped=Fn,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Pn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Pn)},persist:function(){},isPersistent:Pn}),t}var Ln={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rn=In(Ln),zn=D({},Ln,{view:0,detail:0}),Bn=In(zn),Vn,Hn,Un,Wn=D({},zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Un&&(Un&&e.type===`mousemove`?(Vn=e.screenX-Un.screenX,Hn=e.screenY-Un.screenY):Hn=Vn=0,Un=e),Vn)},movementY:function(e){return`movementY`in e?e.movementY:Hn}}),Gn=In(Wn),Kn=In(D({},Wn,{dataTransfer:0})),qn=In(D({},zn,{relatedTarget:0})),Jn=In(D({},Ln,{animationName:0,elapsedTime:0,pseudoElement:0})),Yn=In(D({},Ln,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Xn=In(D({},Ln,{data:0})),Zn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Qn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},$n={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function er(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=$n[e])?!!t[e]:!1}function tr(){return er}var nr=In(D({},zn,{key:function(e){if(e.key){var t=Zn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Nn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Qn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tr,charCode:function(e){return e.type===`keypress`?Nn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Nn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),rr=In(D({},Wn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),ir=In(D({},Ln,{submitter:0})),ar=In(D({},zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tr})),or=In(D({},Ln,{propertyName:0,elapsedTime:0,pseudoElement:0})),sr=In(D({},Wn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),cr=In(D({},Ln,{newState:0,oldState:0,source:0})),lr=[9,13,27,32],ur=En&&`CompositionEvent`in window,dr=null;En&&`documentMode`in document&&(dr=document.documentMode);var fr=En&&`TextEvent`in window&&!dr,pr=En&&(!ur||dr&&8<dr&&11>=dr),mr=` `,hr=!1;function gr(e,t){switch(e){case`keyup`:return lr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function _r(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var vr=!1;function yr(e,t){switch(e){case`compositionend`:return _r(t);case`keypress`:return t.which===32?(hr=!0,mr):null;case`textInput`:return e=t.data,e===mr&&hr?null:e;default:return null}}function br(e,t){if(vr)return e===`compositionend`||!ur&&gr(e,t)?(e=Mn(),jn=An=kn=null,vr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return pr&&t.locale!==`ko`?null:t.data;default:return null}}var xr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!xr[e.type]:t===`textarea`}function Cr(e,t,n,r){bn?xn?xn.push(r):xn=[r]:bn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Rn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var wr=null,Tr=null;function Er(e){Vf(e,0)}function Dr(e){if($t(Pt(e)))return e}function Or(e,t){if(e===`change`)return t}var kr=!1;if(En){var Ar;if(En){var jr=`oninput`in document;if(!jr){var Mr=document.createElement(`div`);Mr.setAttribute(`oninput`,`return;`),jr=typeof Mr.oninput==`function`}Ar=jr}else Ar=!1;kr=Ar&&(!document.documentMode||9<document.documentMode)}function Nr(){wr&&(wr.detachEvent(`onpropertychange`,Pr),Tr=wr=null)}function Pr(e){if(e.propertyName===`value`&&Dr(Tr)){var t=[];Cr(t,Tr,e,yn(e)),wn(Er,t)}}function Fr(e,t,n){e===`focusin`?(Nr(),wr=t,Tr=n,wr.attachEvent(`onpropertychange`,Pr)):e===`focusout`&&Nr()}function Ir(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Dr(Tr)}function Lr(e,t){if(e===`click`)return Dr(t)}function Rr(e,t){if(e===`input`||e===`change`)return Dr(t)}function zr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Br=typeof Object.is==`function`?Object.is:zr;function Vr(e,t){if(Br(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Fe.call(t,i)||!Br(e[i],t[i]))return!1}return!0}function Hr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Ur(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Wr(e,t){var n=Ur(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Ur(n)}}function Gr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Gr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Kr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Hr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Hr(e.document)}return t}function qr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Jr=En&&`documentMode`in document&&11>=document.documentMode,Yr=null,Xr=null,Zr=null,Qr=!1;function $r(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Qr||Yr==null||Yr!==Hr(r)||(r=Yr,`selectionStart`in r&&qr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Zr&&Vr(Zr,r)||(Zr=r,r=Jf(Xr,`onSelect`),0<r.length&&(t=new Rn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Yr)))}function ei(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ti={animationend:ei(`Animation`,`AnimationEnd`),animationiteration:ei(`Animation`,`AnimationIteration`),animationstart:ei(`Animation`,`AnimationStart`),transitionrun:ei(`Transition`,`TransitionRun`),transitionstart:ei(`Transition`,`TransitionStart`),transitioncancel:ei(`Transition`,`TransitionCancel`),transitionend:ei(`Transition`,`TransitionEnd`)},ni={},ri={};En&&(ri=document.createElement(`div`).style,`AnimationEvent`in window||(delete ti.animationend.animation,delete ti.animationiteration.animation,delete ti.animationstart.animation),`TransitionEvent`in window||delete ti.transitionend.transition);function ii(e){if(ni[e])return ni[e];if(!ti[e])return e;var t=ti[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ri)return ni[e]=t[n];return e}var ai=ii(`animationend`),oi=ii(`animationiteration`),si=ii(`animationstart`),ci=ii(`transitionrun`),li=ii(`transitionstart`),ui=ii(`transitioncancel`),di=ii(`transitionend`),fi=new Map,pi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);pi.push(`scrollEnd`);function mi(e,t){fi.set(e,t),Bt(t,[e])}var hi=0;function gi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=hi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function _i(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function vi(e,t){return e=_i(e),t=_i(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var yi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},bi=[],xi=0,Si=0;function Ci(){for(var e=xi,t=Si=xi=0;t<e;){var n=bi[t];bi[t++]=null;var r=bi[t];bi[t++]=null;var i=bi[t];bi[t++]=null;var a=bi[t];if(bi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Di(n,i,a)}}function wi(e,t,n,r){bi[xi++]=e,bi[xi++]=t,bi[xi++]=n,bi[xi++]=r,Si|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ti(e,t,n,r){return wi(e,t,n,r),Oi(e)}function Ei(e,t){return wi(e,null,null,t),Oi(e)}function Di(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Qe(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Oi(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ki={};function Ai(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ji(e,t,n,r){return new Ai(e,t,n,r)}function Mi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ni(e,t){var n=e.alternate;return n===null?(n=ji(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Pi(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Fi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Mi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,be.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case se:return e=ji(31,n,t,a),e.elementType=se,e.lanes=o,e;case ee:return Ii(n.children,a,o,t);case te:s=8,a|=24;break;case ne:return e=ji(12,n,t,a|2),e.elementType=ne,e.lanes=o,e;case ae:return e=ji(13,n,t,a),e.elementType=ae,e.lanes=o,e;case oe:return e=ji(19,n,t,a),e.elementType=oe,e.lanes=o,e;case ce:case ue:return e=a|32,e=ji(30,n,t,e),e.elementType=ue,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case j:s=10;break a;case re:s=9;break a;case ie:s=11;break a;case M:s=14;break a;case N:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=ji(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ii(e,t,n,r){return e=ji(7,e,r,t),e.lanes=n,e}function Li(e,t,n){return e=ji(6,e,null,t),e.lanes=n,e}function Ri(e){var t=ji(18,null,null,0);return t.stateNode=e,t}function zi(e,t,n){return t=ji(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Bi=new WeakMap;function Vi(e,t){if(typeof e==`object`&&e){var n=Bi.get(e);return n===void 0?(t={value:e,source:t,stack:Pe(t)},Bi.set(e,t),t):n}return{value:e,source:t,stack:Pe(t)}}var Hi=[],Ui=0,Wi=null,Gi=0,Ki=[],qi=0,Ji=null,Yi=1,Xi=``;function Zi(e,t){Hi[Ui++]=Gi,Hi[Ui++]=Wi,Wi=e,Gi=t}function Qi(e,t,n){Ki[qi++]=Yi,Ki[qi++]=Xi,Ki[qi++]=Ji,Ji=e;var r=Yi;e=Xi;var i=32-Qe(r)-1;r&=~(1<<i),n+=1;var a=32-Qe(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Yi=1<<32-Qe(t)+i|n<<i|r,Xi=a+e}else Yi=1<<a|n<<i|r,Xi=e}function $i(e){e.return!==null&&(Zi(e,1),Qi(e,1,0))}function ea(e){for(;e===Wi;)Wi=Hi[--Ui],Hi[Ui]=null,Gi=Hi[--Ui],Hi[Ui]=null;for(;e===Ji;)Ji=Ki[--qi],Ki[qi]=null,Xi=Ki[--qi],Ki[qi]=null,Yi=Ki[--qi],Ki[qi]=null}function ta(e,t){Ki[qi++]=Yi,Ki[qi++]=Xi,Ki[qi++]=Ji,Yi=t.id,Xi=t.overflow,Ji=e}var na=null,V=null,H=!1,ra=null,ia=!1,aa=Error(i(519));function oa(e){throw fa(Vi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),aa}function sa(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[St]=e,t[Ct]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),rn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),cn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=_n),t=!0):t=!1,t||oa(e,!0)}function ca(e){for(na=e.return;na;)switch(na.tag){case 5:case 31:case 13:ia=!1;return;case 27:case 3:ia=!0;return;default:na=na.return}}function la(e){if(e!==na)return!1;if(!H)return ca(e),H=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&V&&oa(e),ca(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));V=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));V=dm(e)}else t===27?(t=V,Sp(e.type)?(e=um,um=null,V=e):V=t):V=na?lm(e.stateNode.nextSibling):null;return!0}function ua(){V=na=null,H=!1}function da(){var e=ra;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),ra=null),e}function fa(e){ra===null?ra=[e]:ra.push(e)}var pa=ve(null),ma=null,ha=null;function ga(e,t,n){R(pa,t._currentValue),t._currentValue=n}function _a(e){e._currentValue=pa.current,ye(pa)}function va(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ya(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),va(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),va(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),va(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ba(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Br(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Ce.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&ya(t,e,n,r),t.flags|=262144,e!==null}function xa(e){for(e=e.firstContext;e!==null;){if(!Br(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Sa(e){ma=e,ha=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ca(e){return Ta(ma,e)}function wa(e,t){return ma===null&&Sa(e),Ta(e,t)}function Ta(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ha===null){if(e===null)throw Error(i(308));ha=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ha=ha.next=t;return n}var Ea=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Da=t.unstable_scheduleCallback,Oa=t.unstable_NormalPriority,ka={$$typeof:j,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Aa(){return{controller:new Ea,data:new Map,refCount:0}}function ja(e){e.refCount--,e.refCount===0&&Da(Oa,function(){e.controller.abort()})}function Ma(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Na=null;function Pa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Fa=null,Ia=0,La=0,Ra=null;function za(e,t){if(Fa===null){var n=Fa=[];Ia=0,La=Pf(),Ra={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ia++,t.then(Ba,Ba),t}function Ba(){if(--Ia===0&&(Na=null,Fa!==null)){Ra!==null&&(Ra.status=`fulfilled`);var e=Fa;Fa=null,La=0,Ra=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Va(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ha=I.S;I.S=function(e,t){if(hd=Be(),typeof t==`object`&&t&&typeof t.then==`function`&&za(e,t),Na!==null)for(var n=bf;n!==null;)Ma(n,Na),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ma(r,n),r=r.next;if(La!==0){r=Na,r===null&&(r=Na=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ha!==null&&Ha(e,t)};var Ua=ve(null);function Wa(){var e=Ua.current;return e===null?q.pooledCache:e}function Ga(e,t){t===null?R(Ua,Ua.current):R(Ua,t.pool)}function Ka(){var e=Wa();return e===null?null:{parent:ka._currentValue,pool:e}}var qa=Error(i(460)),Ja=Error(i(474)),Ya=Error(i(542)),Xa={then:function(){}};function Za(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Qa(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(_n,_n),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,no(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(_n,_n);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,no(e),e}throw eo=t,qa}}function $a(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(eo=e,qa):e}}var eo=null;function to(){if(eo===null)throw Error(i(459));var e=eo;return eo=null,e}function no(e){if(e===qa||e===Ya)throw Error(i(483))}var ro=null,io=0;function ao(e){var t=io;return io+=1,ro===null&&(ro=[]),Qa(ro,e,t)}function oo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function so(e,t){throw t.$$typeof===O?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function co(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ni(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Li(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ee?(e=d(e,t,n.props.children,r,n.key),oo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===N&&$a(i)===t.type)?(t=a(t,n.props),oo(t,n),t.return=e,t):(t=Fi(n.type,n.key,n.props,null,e.mode,r),oo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=zi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Ii(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Li(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case k:return n=Fi(t.type,t.key,t.props,null,e.mode,n),oo(n,t),n.return=e,n;case A:return t=zi(t,e.mode,n),t.return=e,t;case N:return t=$a(t),f(e,t,n)}if(me(t)||fe(t))return t=Ii(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,ao(t),n);if(t.$$typeof===j)return f(e,wa(e,t),n);so(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case k:return n.key===i?l(e,t,n,r):null;case A:return n.key===i?u(e,t,n,r):null;case N:return n=$a(n),p(e,t,n,r)}if(me(n)||fe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,ao(n),r);if(n.$$typeof===j)return p(e,t,wa(e,n),r);so(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case k:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case A:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case N:return r=$a(r),m(e,t,n,r,i)}if(me(r)||fe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,ao(r),i);if(r.$$typeof===j)return m(e,t,n,wa(t,r),i);so(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),H&&Zi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return H&&Zi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),H&&Zi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),H&&Zi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return H&&Zi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),H&&Zi(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ee&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case k:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===ee){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),oo(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===N&&$a(l)===r.type){n(e,r.sibling),c=a(r,o.props),oo(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===ee?(c=Ii(o.props.children,e.mode,c,o.key),oo(c,o),c.return=e,e=c):(c=Fi(o.type,o.key,o.props,null,e.mode,c),oo(c,o),c.return=e,e=c)}return s(e);case A:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=zi(o,e.mode,c),c.return=e,e=c}return s(e);case N:return o=$a(o),_(e,r,o,c)}if(me(o))return h(e,r,o,c);if(fe(o)){if(l=fe(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,ao(o),c);if(o.$$typeof===j)return _(e,r,wa(e,o),c);so(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Li(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{io=0;var i=_(e,t,n,r);return ro=null,i}catch(t){if(t===qa||t===Ya)throw t;var a=ji(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var lo=co(!0),uo=co(!1),fo=!1;function po(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ho(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function go(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Oi(e),Di(e,null,n),t}return wi(e,r,t,n),Oi(e)}function _o(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ht(e,n)}}function vo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var yo=!1;function bo(){if(yo){var e=Ra;if(e!==null)throw e}}function xo(e,t,n,r){yo=!1;var i=e.updateQueue;fo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===La&&(yo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=D({},d,f);break a;case 2:fo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function So(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Co(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)So(n[e],t)}var wo=ve(null),To=ve(0);function Eo(e,t){e=id,R(To,e),R(wo,t),id=e|t.baseLanes}function Do(){R(To,id),R(wo,wo.current)}function Oo(){id=To.current,ye(wo),ye(To)}var ko=ve(null),Ao=null;function jo(e){var t=e.alternate;R(Io,Io.current&1),R(ko,e),Ao===null&&(t===null||wo.current!==null||t.memoizedState!==null)&&(Ao=e)}function Mo(e){R(Io,Io.current),R(ko,e),Ao===null&&(Ao=e)}function No(e){e.tag===22?(R(Io,Io.current),R(ko,e),Ao===null&&(Ao=e)):Po()}function Po(){R(Io,Io.current),R(ko,ko.current)}function Fo(e){ye(ko),Ao===e&&(Ao=null),ye(Io)}var Io=ve(0);function Lo(e,t){R(ko,ko.current),R(Io,t)}function Ro(e){ye(Io),ye(ko),Ao===e&&(Ao=null)}function zo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Bo=0,U=null,W=null,Vo=null,Ho=!1,Uo=!1,Wo=!1,Go=0,Ko=0,qo=null,Jo=0;function Yo(){throw Error(i(321))}function Xo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Br(e[n],t[n]))return!1;return!0}function Zo(e,t,n,r,i,a){return Bo=a,U=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,I.H=e===null||e.memoizedState===null?mc:hc,Wo=!1,a=n(r,i),Wo=!1,Uo&&(a=$o(t,n,r,i)),Qo(e),a}function Qo(e){I.H=pc;var t=W!==null&&W.next!==null;if(Bo=0,Vo=W=U=null,Ho=!1,Ko=0,qo=null,t)throw Error(i(300));e===null||Mc||(e=e.dependencies,e!==null&&xa(e)&&(Mc=!0))}function $o(e,t,n,r){U=e;var a=0;do{if(Uo&&(qo=null),Ko=0,Uo=!1,25<=a)throw Error(i(301));if(a+=1,Vo=W=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}I.H=gc,o=t(n,r)}while(Uo);return o}function es(){var e=I.H,t=e.useState()[0];return t=typeof t.then==`function`?ss(t):t,e=e.useState()[0],(W===null?null:W.memoizedState)!==e&&(U.flags|=1024),t}function ts(){var e=Go!==0;return Go=0,e}function ns(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function rs(e){if(Ho){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ho=!1}Bo=0,Vo=W=U=null,Uo=!1,Ko=Go=0,qo=null}function is(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vo===null?U.memoizedState=Vo=e:Vo=Vo.next=e,Vo}function as(){if(W===null){var e=U.alternate;e=e===null?null:e.memoizedState}else e=W.next;var t=Vo===null?U.memoizedState:Vo.next;if(t!==null)Vo=t,W=e;else{if(e===null)throw U.alternate===null?Error(i(467)):Error(i(310));W=e,e={memoizedState:W.memoizedState,baseState:W.baseState,baseQueue:W.baseQueue,queue:W.queue,next:null},Vo===null?U.memoizedState=Vo=e:Vo=Vo.next=e}return Vo}function os(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ss(e){var t=Ko;return Ko+=1,qo===null&&(qo=[]),e=Qa(qo,e,t),t=U,(Vo===null?t.memoizedState:Vo.next)===null&&(t=t.alternate,I.H=t===null||t.memoizedState===null?mc:hc),e}function cs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ss(e);if(e.$$typeof===P)return;if(e.$$typeof===j)return Ca(e)}throw Error(i(438,String(e)))}function ls(e){var t=null,n=U.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=U.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=os(),U.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=le;return t.index++,n}function us(e,t){return typeof t==`function`?t(e):t}function ds(e){return fs(as(),W,e)}function fs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Bo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===La&&(d=!0);else if((Bo&p)===p){u=u.next,p===La&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,U.lanes|=p,od|=p;f=u.action,Wo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,U.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Br(o,e.memoizedState)&&(Mc=!0,d&&(n=Ra,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function ps(e){var t=as(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Br(o,t.memoizedState)||(Mc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ms(e,t,n){var r=U,a=as(),o=H;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Br((W||a).memoizedState,n);if(s&&(a.memoizedState=n,Mc=!0),a=a.queue,zs(_s.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Vo!==null&&!!(Vo.memoizedState.tag&1),Ps(e?9:8,{destroy:void 0},gs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,q===null)throw Error(i(349));o||Bo&127||hs(r,t,n)}return n}function hs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=U.updateQueue,t===null?(t=os(),U.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function gs(e,t,n,r){t.value=n,t.getSnapshot=r,vs(t)&&ys(e)}function _s(e,t,n){return n(function(){vs(t)&&ys(e)})}function vs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Br(e,n)}catch{return!0}}function ys(e){var t=Ei(e,2);t!==null&&Pd(t,e,2)}function bs(e){var t=is();if(typeof e==`function`){var n=e;if(e=n(),Wo){Ze(!0);try{n()}finally{Ze(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:e},t}function xs(e,t,n,r){return e.baseState=n,fs(e,W,typeof r==`function`?r:us)}function Ss(e,t,n,r,a){if(uc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};I.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Cs(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Cs(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=I.T,o={};o.types=a===null?null:a.types,I.T=o;try{var s=n(i,r),c=I.S;c!==null&&c(o,s),ws(e,t,s)}catch(n){Es(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),I.T=a}}else try{a=n(i,r),ws(e,t,a)}catch(n){Es(e,t,n)}}function ws(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ts(e,t,n)},function(n){return Es(e,t,n)}):Ts(e,t,n)}function Ts(e,t,n){t.status=`fulfilled`,t.value=n,Ds(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Cs(e,n)))}function Es(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ds(t),t=t.next;while(t!==r)}e.action=null}function Ds(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Os(e,t){return t}function ks(e,t){if(H){var n=q.formState;if(n!==null){a:{var r=U;if(H){if(V){b:{for(var i=V,a=ia;i.nodeType!==8;){if(!a){i=null;break b}if(i=lm(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){V=lm(i.nextSibling),r=i.data===`F!`;break a}}oa(r)}r=!1}r&&(t=n[0])}}return n=is(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:t},n.queue=r,n=sc.bind(null,U,r),r.dispatch=n,r=bs(!1),a=lc.bind(null,U,!1,r.queue),r=is(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ss.bind(null,U,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function As(e){return js(as(),W,e)}function js(e,t,n){if(t=fs(e,t,Os)[0],e=ds(us)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ss(t)}catch(e){throw e===qa?Ya:e}else r=t;t=as();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(U.flags|=2048,Ps(9,{destroy:void 0},Ms.bind(null,i,n),null)),[r,a,e]}function Ms(e,t){e.action=t}function Ns(e){var t=as(),n=W;if(n!==null)return js(t,n,e);as(),t=t.memoizedState,n=as();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ps(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=U.updateQueue,t===null&&(t=os(),U.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Fs(){return as().memoizedState}function Is(e,t,n,r){var i=is();U.flags|=e,i.memoizedState=Ps(1|t,{destroy:void 0},n,r===void 0?null:r)}function Ls(e,t,n,r){var i=as();r=r===void 0?null:r;var a=i.memoizedState.inst;W!==null&&r!==null&&Xo(r,W.memoizedState.deps)?i.memoizedState=Ps(t,a,n,r):(U.flags|=e,i.memoizedState=Ps(1|t,a,n,r))}function Rs(e,t){Is(8390656,8,e,t)}function zs(e,t){Ls(2048,8,e,t)}function Bs(e){U.flags|=4;var t=U.updateQueue;if(t===null)t=os(),U.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Vs(e){var t=as().memoizedState;return Bs({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Hs(e,t){return Ls(4,2,e,t)}function Us(e,t){return Ls(4,4,e,t)}function Ws(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Gs(e,t,n){n=n==null?null:n.concat([e]),Ls(4,4,Ws.bind(null,t,e),n)}function Ks(){}function qs(e,t){var n=as();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Xo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Js(e,t){var n=as();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Xo(t,r[1]))return r[0];if(r=e(),Wo){Ze(!0);try{e()}finally{Ze(!1)}}return n.memoizedState=[r,t],r}function Ys(e,t,n){return n===void 0||Bo&1073741824&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),U.lanes|=e,od|=e,n)}function Xs(e,t,n,r){return Br(n,t)?n:wo.current===null?!(Bo&106)||Bo&1073741824&&!(Y&261930)?(Mc=!0,e.memoizedState=n):(e=Md(),U.lanes|=e,od|=e,t):(e=Ys(e,n,r),Br(e,t)||(Mc=!0),e)}function Zs(e,t,n,r,i){var a=L.p;L.p=a!==0&&8>a?a:8;var o=I.T,s={};s.types=o===null?null:o.types,I.T=s,lc(e,!1,t,n);try{var c=i(),l=I.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?cc(e,t,Va(c,r),jd(e)):cc(e,t,r,jd(e))}catch(n){cc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{L.p=a,o!==null&&s.types!==null&&(o.types=s.types),I.T=o}}function Qs(){}function $s(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=ec(e).queue;Zs(e,a,t,he,n===null?Qs:function(){return tc(e),n(r)})}function ec(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:he,baseState:he,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:he},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function tc(e){var t=ec(e);t.next===null&&(t=e.alternate.memoizedState),cc(e,t.next.queue,{},jd())}function nc(){return Ca(sh)}function rc(){return as().memoizedState}function ic(){return as().memoizedState}function ac(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=ho(n);var r=go(t,e,n);r!==null&&(Pd(r,t,n),_o(r,t,n)),t={cache:Aa()},e.payload=t;return}t=t.return}}function oc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},uc(e)?dc(t,n):(n=Ti(e,t,n,r),n!==null&&(Pd(n,e,r),fc(n,t,r)))}function sc(e,t,n){cc(e,t,n,jd())}function cc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(uc(e))dc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Br(s,o))return wi(e,t,i,0),q===null&&Ci(),!1}catch{}if(n=Ti(e,t,i,r),n!==null)return Pd(n,e,r),fc(n,t,r),!0}return!1}function lc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uc(e)){if(t)throw Error(i(479))}else t=Ti(e,n,r,2),t!==null&&Pd(t,e,2)}function uc(e){var t=e.alternate;return e===U||t!==null&&t===U}function dc(e,t){Uo=Ho=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function fc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ht(e,n)}}var pc={readContext:Ca,use:cs,useCallback:Yo,useContext:Yo,useEffect:Yo,useImperativeHandle:Yo,useLayoutEffect:Yo,useInsertionEffect:Yo,useMemo:Yo,useReducer:Yo,useRef:Yo,useState:Yo,useDebugValue:Yo,useDeferredValue:Yo,useTransition:Yo,useSyncExternalStore:Yo,useId:Yo,useHostTransitionStatus:Yo,useFormState:Yo,useActionState:Yo,useOptimistic:Yo,useMemoCache:Yo,useCacheRefresh:Yo,useEffectEvent:Yo},mc={readContext:Ca,use:cs,useCallback:function(e,t){return is().memoizedState=[e,t===void 0?null:t],e},useContext:Ca,useEffect:Rs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Is(4194308,4,Ws.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Is(4194308,4,e,t)},useInsertionEffect:function(e,t){Is(4,2,e,t)},useMemo:function(e,t){var n=is();t=t===void 0?null:t;var r=e();if(Wo){Ze(!0);try{e()}finally{Ze(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=is();if(n!==void 0){var i=n(t);if(Wo){Ze(!0);try{n(t)}finally{Ze(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=oc.bind(null,U,e),[r.memoizedState,e]},useRef:function(e){var t=is();return e={current:e},t.memoizedState=e},useState:function(e){e=bs(e);var t=e.queue,n=sc.bind(null,U,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ks,useDeferredValue:function(e,t){return Ys(is(),e,t)},useTransition:function(){var e=bs(!1);return e=Zs.bind(null,U,e.queue,!0,!1),is().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=U,a=is();if(H){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||hs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Rs(_s.bind(null,r,o,e),[e]),r.flags|=2048,Ps(9,{destroy:void 0},gs.bind(null,r,o,n,t),null),n},useId:function(){var e=is(),t=q.identifierPrefix;if(H){var n=Xi,r=Yi;n=(r&~(1<<32-Qe(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Go++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Jo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:nc,useFormState:ks,useActionState:ks,useOptimistic:function(e){var t=is();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=lc.bind(null,U,!0,n),n.dispatch=t,[e,t]},useMemoCache:ls,useCacheRefresh:function(){return is().memoizedState=ac.bind(null,U)},useEffectEvent:function(e){var t=is(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},hc={readContext:Ca,use:cs,useCallback:qs,useContext:Ca,useEffect:zs,useImperativeHandle:Gs,useInsertionEffect:Hs,useLayoutEffect:Us,useMemo:Js,useReducer:ds,useRef:Fs,useState:function(){return ds(us)},useDebugValue:Ks,useDeferredValue:function(e,t){return Xs(as(),W.memoizedState,e,t)},useTransition:function(){var e=ds(us)[0],t=as().memoizedState;return[typeof e==`boolean`?e:ss(e),t]},useSyncExternalStore:ms,useId:rc,useHostTransitionStatus:nc,useFormState:As,useActionState:As,useOptimistic:function(e,t){return xs(as(),W,e,t)},useMemoCache:ls,useCacheRefresh:ic,useEffectEvent:Vs},gc={readContext:Ca,use:cs,useCallback:qs,useContext:Ca,useEffect:zs,useImperativeHandle:Gs,useInsertionEffect:Hs,useLayoutEffect:Us,useMemo:Js,useReducer:ps,useRef:Fs,useState:function(){return ps(us)},useDebugValue:Ks,useDeferredValue:function(e,t){var n=as();return W===null?Ys(n,e,t):Xs(n,W.memoizedState,e,t)},useTransition:function(){var e=ps(us)[0],t=as().memoizedState;return[typeof e==`boolean`?e:ss(e),t]},useSyncExternalStore:ms,useId:rc,useHostTransitionStatus:nc,useFormState:Ns,useActionState:Ns,useOptimistic:function(e,t){var n=as();return W===null?(n.baseState=e,[e,n.queue.dispatch]):xs(n,W,e,t)},useMemoCache:ls,useCacheRefresh:ic,useEffectEvent:Vs};function _c(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var vc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=ho(r);i.payload=t,n!=null&&(i.callback=n),t=go(e,i,r),t!==null&&(Pd(t,e,r),_o(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=ho(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=go(e,i,r),t!==null&&(Pd(t,e,r),_o(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=ho(n);r.tag=2,t!=null&&(r.callback=t),t=go(e,r,n),t!==null&&(Pd(t,e,n),_o(t,e,n))}};function yc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Vr(n,r)||!Vr(i,a):!0}function bc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&vc.enqueueReplaceState(t,t.state,null)}function xc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=D({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Sc(e){yi(e)}function Cc(e){console.error(e)}function wc(e){yi(e)}function Tc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ec(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Dc(e,t,n){return n=ho(n),n.tag=3,n.payload={element:null},n.callback=function(){Tc(e,t)},n}function Oc(e){return e=ho(e),e.tag=3,e}function kc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ec(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ec(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Ac(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ba(t,n,a,!0),n=ko.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ao===null?Kd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Xa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===Xa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(H)return t=ko.current,t===null?(r!==aa&&(t=Error(i(423),{cause:r}),fa(Vi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Vi(r,n),a=Dc(e.stateNode,r,a),vo(e,a),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==aa&&(e=Error(i(422),{cause:r}),fa(Vi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Vi(o,n),dd===null?dd=[o]:dd.push(o),ad!==4&&(ad=2),t===null)return!0;r=Vi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Dc(n.stateNode,r,e),vo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(vd===null||!vd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Oc(a),kc(a,e,n,r),vo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var jc=Error(i(461)),Mc=!1;function Nc(e,t,n,r){t.child=e===null?uo(t,null,n,r):lo(t,e.child,n,r)}function Pc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Sa(t),r=Zo(e,t,n,o,a,i),s=ts(),e!==null&&!Mc?(ns(e,t,i),cl(e,t,i)):(H&&s&&$i(t),t.flags|=1,Nc(e,t,r,i),t.child)}function Fc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Mi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Ic(e,t,a,r,i)):(e=Fi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!ll(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Vr:n,n(o,r)&&e.ref===t.ref)return cl(e,t,i)}return t.flags|=1,e=Ni(a,r),e.ref=t.ref,e.return=t,t.child=e}function Ic(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Vr(a,r)&&e.ref===t.ref){if(Mc=!1,t.pendingProps=r=a,ll(e,i))e.flags&131072&&(Mc=!0);else return t.lanes=e.lanes,cl(e,t,i)}}return Wc(e,t,n,r,i)}function Lc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return zc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ga(t,a===null?null:a.cachePool),a===null?Do():Eo(t,a),No(t);else return r=t.lanes=536870912,zc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ga(t,null),Do(),Po()):(Ga(t,a.cachePool),Eo(t,a),Po(),t.memoizedState=null);return Nc(e,t,i,n),t.child}function Rc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function zc(e,t,n,r,i){var a=Wa();return a=a===null?null:{parent:ka._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ga(t,null),Do(),No(t),e!==null&&ba(e,t,r,!0),t.childLanes=i,null}function Bc(e,t){return t=$c({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Vc(e,t,n){return lo(t,e.child,null,n),e=Bc(t,t.pendingProps),e.flags|=2,Fo(t),t.memoizedState=null,e}function Hc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(H){if(r.mode===`hidden`)return e=Bc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Rc(null,e);if(Mo(t),(e=V)?(e=am(e,ia),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ji===null?null:{id:Yi,overflow:Xi},retryLane:536870912,hydrationErrors:null},n=Ri(e),n.return=t,t.child=n,na=t,V=null)):e=null,e===null)throw oa(t);return t.lanes=536870912,null}return Bc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Mo(t),a){if(t.flags&256)t.flags&=-257,t=Vc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Mc||ba(e,t,n,!1),a=(n&e.childLanes)!==0,Mc||a){if(wo.current===null){if(r=q,r!==null&&(s=gt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Ei(e,s),Pd(r,e,s),jc;Kd()}t=Vc(e,t,n)}else e=o.treeContext,V=lm(s.nextSibling),na=t,H=!0,ra=null,ia=!1,e!==null&&ta(t,e),t=Bc(t,r),t.flags|=134221824;return t}return e=Ni(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Uc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Wc(e,t,n,r,i){return Sa(t),n=Zo(e,t,n,r,void 0,i),r=ts(),e!==null&&!Mc?(ns(e,t,i),cl(e,t,i)):(H&&r&&$i(t),t.flags|=1,Nc(e,t,n,i),t.child)}function Gc(e,t,n,r,i,a){return Sa(t),t.updateQueue=null,n=$o(t,r,n,i),Qo(e),r=ts(),e!==null&&!Mc?(ns(e,t,a),cl(e,t,a)):(H&&r&&$i(t),t.flags|=1,Nc(e,t,n,a),t.child)}function Kc(e,t,n,r,i){if(Sa(t),t.stateNode===null){var a=ki,o=n.contextType;typeof o==`object`&&o&&(a=Ca(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=vc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},po(t),o=n.contextType,a.context=typeof o==`object`&&o?Ca(o):ki,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(_c(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&vc.enqueueReplaceState(a,a.state,null),xo(t,r,a,i),bo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=xc(n,s);a.props=c;var l=a.context,u=n.contextType;o=ki,typeof u==`object`&&u&&(o=Ca(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&bc(t,a,r,o),fo=!1;var f=t.memoizedState;a.state=f,xo(t,r,a,i),bo(),l=t.memoizedState,s||f!==l||fo?(typeof d==`function`&&(_c(t,n,d,r),l=t.memoizedState),(c=fo||yc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,mo(e,t),o=t.memoizedProps,u=xc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ki,typeof l==`object`&&l&&(c=Ca(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&bc(t,a,r,c),fo=!1,f=t.memoizedState,a.state=f,xo(t,r,a,i),bo();var p=t.memoizedState;o!==d||f!==p||fo||e!==null&&e.dependencies!==null&&xa(e.dependencies)?(typeof s==`function`&&(_c(t,n,s,r),p=t.memoizedState),(u=fo||yc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&xa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Uc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=lo(t,e.child,null,i),t.child=lo(t,null,n,i)):Nc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=cl(e,t,i),e}function qc(e,t,n,r){return ua(),t.flags|=256,Nc(e,t,n,r),t.child}var Jc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yc(e){return{baseLanes:e,cachePool:Ka()}}function Xc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function Zc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Io.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(H){if(i?jo(t):Po(),(e=V)?(e=am(e,ia),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ji===null?null:{id:Yi,overflow:Xi},retryLane:536870912,hydrationErrors:null},n=Ri(e),n.return=t,t.child=n,na=t,V=null)):e=null,e===null)throw oa(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Po(),i=t.mode,a=$c({mode:`hidden`,children:a},i),r=Ii(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Yc(n),r.childLanes=Xc(e,o,n),t.memoizedState=Jc,Rc(null,r)):(jo(t),Qc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return tl(e,t,a,o,r,c,s,n)}return i?(Po(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ni(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Ii(i,a,n,null),i.flags|=2):i=Ni(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Rc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Yc(n):(a=i.cachePool,a===null?a=Ka():(s=ka._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Xc(e,o,n),t.memoizedState=Jc,Rc(e.child,r)):(jo(t),n=e.child,e=n.sibling,n=Ni(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Qc(e,t){return t=$c({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function $c(e,t){return e=ji(22,e,null,t),e.lanes=0,e}function el(e,t,n){return lo(t,e.child,null,n),e=Qc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function tl(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(jo(t),t.flags&=-257,el(e,t,c)):t.memoizedState===null?(Po(),o=a.fallback,s=t.mode,a=$c({mode:`visible`,children:a.children},s),o=Ii(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,lo(t,e.child,null,c),a=t.child,a.memoizedState=Yc(c),a.childLanes=Xc(e,r,c),t.memoizedState=Jc,Rc(null,a)):(Po(),t.child=e.child,t.flags|=128,null);if(jo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,fa({value:a,source:null,stack:null})),el(e,t,c)}if(Mc||ba(e,t,c,!1),r=(c&e.childLanes)!==0,Mc||r){if(wo.current!==null)return el(e,t,c);if(r=q,r!==null&&(a=gt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Ei(e,a),Pd(r,e,a),jc;return om(o)||Kd(),el(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,V=lm(o.nextSibling),na=t,H=!0,ra=null,ia=!1,e!==null&&ta(t,e),t=Qc(t,a.children),t.flags|=134221824,t)}function nl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),va(e.return,t,n)}function rl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&zo(n)===null&&(t=e),e=e.sibling}return t}function il(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function al(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ol(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Io.current;if(t.flags&128)return Lo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Lo(t,o),i===`backwards`&&e!==null?(al(e),Nc(e,t,r,n),al(e)):Nc(e,t,r,n),r=H?Gi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&nl(e,n,t);else if(e.tag===19)nl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=rl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,al(t)),il(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&zo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}il(t,!0,n,null,a,r);break;case`together`:il(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=rl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),il(t,!1,i,n,a,r)}return t.child}function sl(e,t,n){var r=t.pendingProps;return ga(t,t.type,r.value),Nc(e,t,r.children,n),t.child}function cl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ba(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ni(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ni(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ll(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&xa(e)))}function ul(e,t,n){switch(t.tag){case 3:we(t,t.stateNode.containerInfo),ga(t,ka,e.memoizedState.cache),ua();break;case 27:case 5:Ee(t);break;case 4:we(t,t.stateNode.containerInfo);break;case 10:ga(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Mo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return jo(t),t.flags|=128,null;r=ba(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Zc(e,t,n):(jo(t),e=cl(e,t,n),e===null?null:e.sibling)}jo(t);break;case 19:if(t.flags&128)return ol(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ba(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ol(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Lo(t,Io.current),r)break;return null;case 22:return t.lanes=0,Lc(e,t,n,t.pendingProps);case 24:ga(t,ka,e.memoizedState.cache)}return cl(e,t,n)}function dl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Mc=!0;else{if(!ll(e,n)&&!(t.flags&128))return Mc=!1,ul(e,t,n);Mc=!!(e.flags&131072)}}else Mc=!1,H&&t.flags&1048576&&Qi(t,Gi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=$a(t.elementType),t.type=e,typeof e==`function`)Mi(e)?(r=xc(e,r),t.tag=1,t=Kc(null,t,e,r,n)):(t.tag=0,t=Wc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ie){t.tag=11,t=Pc(null,t,e,r,n);break a}if(a===M){t.tag=14,t=Fc(null,t,e,r,n);break a}if(a===j){t.tag=10,t.type=e,t=sl(null,t,n);break a}}throw t=F(e)||e,Error(i(306,t,``))}}return t;case 0:return Wc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=xc(r,t.pendingProps),Kc(e,t,r,a,n);case 3:a:{if(we(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,mo(e,t),xo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ga(t,ka,r),r!==o.cache&&ya(t,[ka],n,!0),bo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=qc(e,t,r,n);break a}if(r!==a){a=Vi(Error(i(424)),t),fa(a),t=qc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(V=lm(e.firstChild),na=t,H=!0,ra=null,ia=!0,n=uo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ua(),r===a){t=cl(e,t,n);break a}Nc(e,t,r,n)}t=t.child}return t;case 26:return Uc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:H||(t.stateNode=fp(t.type,t.pendingProps,Se.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ee(t),e===null&&H&&(r=t.stateNode=hm(t.type,t.pendingProps,Se.current),na=t,ia=!0,a=V,Sp(t.type)?(um=a,V=lm(r.firstChild)):V=a),Nc(e,t,t.pendingProps.children,n),Uc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&H&&((a=r=V)&&(r=rm(r,t.type,t.pendingProps,ia),r===null?a=!1:(t.stateNode=r,na=t,V=lm(r.firstChild),ia=!1,a=!0)),a||oa(t)),Ee(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Zo(e,t,es,null,null,n),sh._currentValue=a),Uc(e,t),Nc(e,t,r,n),t.child;case 6:return e===null&&H&&((e=n=V)&&(n=im(n,t.pendingProps,ia),n===null?e=!1:(t.stateNode=n,na=t,V=null,e=!0)),e||oa(t)),null;case 13:return Zc(e,t,n);case 4:return we(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=lo(t,null,r,n):Nc(e,t,r,n),t.child;case 11:return Pc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Uc(e,t),Nc(e,t,r,n),t.child;case 8:return Nc(e,t,t.pendingProps.children,n),t.child;case 12:return Nc(e,t,t.pendingProps.children,n),t.child;case 10:return sl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Sa(t),a=Ca(a),r=r(a),t.flags|=1,Nc(e,t,r,n),t.child;case 14:return Fc(e,t,t.type,t.pendingProps,n);case 15:return Ic(e,t,t.type,t.pendingProps,n);case 19:return ol(e,t,n);case 31:return Hc(e,t,n);case 22:return Lc(e,t,n,t.pendingProps);case 24:return Sa(t),r=Ca(ka),e===null?(a=Wa(),a===null&&(a=q,o=Aa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},po(t),ga(t,ka,a)):((e.lanes&n)!==0&&(mo(e,t),xo(t,null,null,n),bo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ga(t,ka,r),r!==a.cache&&ya(t,[ka],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ga(t,ka,r))),Nc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:H&&$i(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Uc(e,t),Nc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function fl(e){e.flags|=4}function pl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw eo=Xa,Ja}}else e.flags&=-16777217}function ml(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw eo=Xa,Ja}}function hl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:ut(),e.lanes|=t,ud|=t)}function gl(e,t){if(!H)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function _l(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function vl(e,t,n){var r=t.pendingProps;switch(ea(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _l(t),null;case 1:return _l(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),_a(ka),Te(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(la(t)?fl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,da())),_l(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(fl(t),o===null?(_l(t),pl(t,a,null,r,n)):(_l(t),ml(t,o))):o?o===e.memoizedState?(_l(t),t.flags&=-16777217):(fl(t),_l(t),ml(t,o)):(e=e.memoizedProps,e!==r&&fl(t),_l(t),pl(t,a,e,r,n)),null;case 27:if(De(t),n=Se.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&fl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return _l(t),t.subtreeFlags&=-33554433,null}e=be.current,la(t)?sa(t,e):(e=hm(a,r,n),t.stateNode=e,fl(t))}return _l(t),t.subtreeFlags&=-33554433,null;case 5:if(De(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&fl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return _l(t),t.subtreeFlags&=-33554433,null}if(o=be.current,la(t))sa(t,o);else{var s=lp(Se.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[St]=t,o[Ct]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&fl(t)}}return _l(t),t.subtreeFlags&=-33554433,pl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&fl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Se.current,la(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=na,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[St]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||oa(t,!0)}else e=lp(e).createTextNode(r),e[St]=t,t.stateNode=e}return _l(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=la(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[St]=t}else ua(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;_l(t),e=!1}else n=da(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Fo(t),t):(Fo(t),null);if(t.flags&128)throw Error(i(558))}return _l(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=la(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[St]=t}else ua(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;_l(t),a=!1}else a=da(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Fo(t),t):(Fo(t),null)}return Fo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),hl(t,t.updateQueue),_l(t),null);case 4:return Te(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,_l(t),null;case 10:return _a(t.type),_l(t),null;case 19:if(Ro(t),r=t.memoizedState,r===null)return _l(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)gl(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=zo(e),o!==null){for(t.flags|=128,gl(r,!1),e=o.updateQueue,t.updateQueue=e,hl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Pi(n,e),n=n.sibling;return Lo(t,Io.current&1|2),H&&Zi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Be()>gd&&(t.flags|=128,a=!0,gl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=zo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,hl(t,e),gl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!H)return _l(t),null}else 2*Be()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,a=!0,gl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Be(),e.sibling=null,o=Io.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||H?Lo(t,o):(n=o,R(ko,t),R(Io,n),Ao===null&&(Ao=t)),H&&Zi(t,r.treeForkCount),e}return _l(t),null;case 22:case 23:return Fo(t),Oo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(_l(t),t.subtreeFlags&6&&(t.flags|=8192)):_l(t),n=t.updateQueue,n!==null&&hl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&ye(Ua),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),_a(ka),_l(t),null;case 25:return null;case 30:return t.flags|=33554432,_l(t),null}throw Error(i(156,t.tag))}function yl(e,t){switch(ea(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return _a(ka),Te(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return De(t),null;case 31:if(t.memoizedState!==null){if(Fo(t),t.alternate===null)throw Error(i(340));ua()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Fo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ua()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ro(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Te(),null;case 10:return _a(t.type),null;case 22:case 23:return Fo(t),Oo(),e!==null&&ye(Ua),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return _a(ka),null;case 25:return null;default:return null}}function bl(e,t){switch(ea(t),t.tag){case 3:_a(ka),Te();break;case 26:case 27:case 5:De(t);break;case 4:Te();break;case 31:t.memoizedState!==null&&Fo(t);break;case 13:Fo(t);break;case 19:Ro(t);break;case 10:_a(t.type);break;case 22:case 23:Fo(t),Oo(),e!==null&&ye(Ua);break;case 24:_a(ka)}}function xl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Sl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Cl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Co(t,n)}catch(t){Z(e,e.return,t)}}}function wl(e,t,n){n.props=xc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Tl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=gi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function El(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Dl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Ol(e){for(var t=e.return;t!==null&&(jl(t)&&em(e.stateNode,t.stateNode),!Al(t));)t=t.return}function kl(e){for(var t=e.return;t!==null&&(jl(t)&&tm(e.stateNode,t.stateNode),!Al(t));)t=t.return}function Al(e){return e.tag===5||e.tag===3||e.tag===27}function jl(e){return e&&e.tag===7&&e.stateNode!==null}function Ml(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Nl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Ct]=t}catch(t){Z(e,e.return,t)}}function Pl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Fl(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Pl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Il(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=_n)),Dl(e,r),z=!0;else if(i!==4&&(i===27&&(Dl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Il(e,t,n,r),e=e.sibling;e!==null;)Il(e,t,n,r),e=e.sibling}function Ll(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Dl(e,r),z=!0;else if(i!==4&&(i===27&&(Dl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Ll(e,t,n,r),e=e.sibling;e!==null;)Ll(e,t,n,r),e=e.sibling}function Rl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[St]=e,t[Ct]=n}catch(t){Z(e,e.return,t)}}var zl=!1,Bl=null;function Vl(e){(e.tag===30||e.subtreeFlags&33554432)&&(zl=!0)}var Hl=null;function Ul(){var e=Hl;return Hl=null,e}var Wl=0;function Gl(e,t,n,r,i){return Wl=0,Kl(e.child,t,n,r,i)}function Kl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);zl=!0,Tp(o,Wl===0?t:t+`_`+Wl,n),Wl++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Kl(e.child,t,n,r,i)&&(a=!0));e=e.sibling}return a}function ql(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||ql(e.child,t)),e=e.sibling}function Jl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Jl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=vi(t.default,t.share),t!==`none`&&(Gl(e,n,t,null,!1)||ql(e.child,!1))}e=e.sibling}}function Yl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=gi(r,n),a=vi(r.default,n.paired?r.share:r.enter);a===`none`?Jl(e):Gl(e,i,a,null,!1)?(Jl(e),n.paired||t||Nd(e,r.onEnter)):ql(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Yl(e,t),e=e.sibling;else Jl(e)}function Xl(e){if(Bl!==null&&Bl.size!==0){var t=Bl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=vi(n.default,n.share);if(a!==`none`&&(Gl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):ql(e.child,!1)),t.delete(r),t.size===0)break}}}Xl(e)}e=e.sibling}}}function Zl(e){if(e.tag===30){var t=e.memoizedProps,n=gi(t,e.stateNode),r=Bl===null?void 0:Bl.get(n),i=vi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Gl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Bl.delete(n),Nd(e,t.onShare)):ql(e.child,!1)),Bl!==null&&Xl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e),e=e.sibling;else Bl!==null&&Xl(e)}function Ql(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=gi(t,e.stateNode);t=vi(t.default,t.update),e.flags&=-5,t!==`none`&&Gl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Ql(e);e=e.sibling}}function $l(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,ql(e.child,!1))}$l(e)}e=e.sibling}}function eu(e){if(e.tag===30)e.stateNode.paired=null,ql(e.child,!1),$l(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else $l(e)}function tu(e){for(e=e.child;e!==null;)e.tag===30?ql(e.child,!1):e.subtreeFlags&33554432&&tu(e),e=e.sibling}function nu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Wl<a.length){var l=a[Wl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Wl===0?n:n+`_`+Wl,i),s&&e.flags&4||(Hl===null&&(Hl=[]),Hl.push(c,Wl===0?r:r+`_`+Wl,t.memoizedProps)),Wl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:nu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ru(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=gi(n,r),a=vi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Wl=0,i=nu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ru(e,t);e=e.sibling}}var iu=!1,G=!1,au=!1,ou=!1,su=typeof WeakSet==`function`?WeakSet:Set,cu=null,lu=!1,uu=!1,du=!1,fu=!1;function pu(e,t,n){if(e=e.containerInfo,sp=gh,e=Kr(e),qr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,cu=t,t=n?9270:1024;cu!==null;){if(e=cu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Zl(r[a]);if(e.alternate===null&&e.flags&2)n&&Vl(e),mu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Zl(r),mu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Vl(e),mu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,cu=r):(n&&Ql(e),mu(n))}}Bl=null}function mu(e){for(;cu!==null;){var t=cu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=xc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=gi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=vi(a.default,a.update),a!==`none`&&Gl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,cu=r;break}cu=t.return}}function hu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Fu(e,n),r&4&&xl(5,n);break;case 1:if(Fu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=xc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Cl(n),r&512&&Tl(n,n.return);break;case 3:if(Fu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Co(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Rl(n);case 26:case 5:Fu(e,n),t===null&&r&4&&Ml(n),r&512&&Tl(n,n.return);break;case 12:Fu(e,n);break;case 31:Fu(e,n),r&4&&wu(e,n);break;case 13:Fu(e,n),r&4&&Tu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||iu,!r){var a=t!==null&&t.memoizedState!==null||G;t=iu,i=G,iu=r,(G=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Lu(e,n,r)):Fu(e,n),iu=t,G=i}break;case 30:Fu(e,n),r&512&&Tl(n,n.return);break;case 7:r&512&&Tl(n,n.return);default:Fu(e,n)}}function gu(e,t){for(e=e.child;e!==null;)_u(e,t),e=e.sibling}function _u(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}vu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,z=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&gu(e,t);break;default:gu(e,t)}}function vu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:_u(n,r);break a;case 22:n.memoizedState===null&&vu(n,r);break a;default:vu(n,r)}}e=e.sibling}}function yu(e){var t=e.alternate;t!==null&&(e.alternate=null,yu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&jt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var bu=null,xu=!1;function Su(e,t,n){for(n=n.child;n!==null;)Cu(e,t,n),n=n.sibling}function Cu(e,t,n){if(Xe&&typeof Xe.onCommitFiberUnmount==`function`)try{Xe.onCommitFiberUnmount(Ye,n)}catch{}switch(n.tag){case 26:G||El(n,t),Su(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!G&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:G||El(n,t),kl(n);var r=bu,i=xu;Sp(n.type)&&(bu=n.stateNode,xu=!1),Su(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),bu=r,xu=i;break;case 5:G||El(n,t),kl(n);case 6:if(n.tag===6&&kl(n),r=bu,i=xu,bu=null,Su(e,t,n),bu=r,xu=i,bu!==null){if(xu)try{(bu.nodeType===9?bu.body:bu.nodeName===`HTML`?bu.ownerDocument.body:bu).removeChild(n.stateNode),z=!0}catch(e){Z(n,t,e)}else try{bu.removeChild(n.stateNode),z=!0}catch(e){Z(n,t,e)}}break;case 18:bu!==null&&(xu?(e=bu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(bu,n.stateNode));break;case 4:r=bu,i=xu,bu=n.stateNode.containerInfo,xu=!0,Su(e,t,n),bu=r,xu=i;break;case 0:case 11:case 14:case 15:Sl(2,n,t),G||Sl(4,n,t),Su(e,t,n);break;case 1:G||(El(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&wl(n,t,r)),Su(e,t,n);break;case 21:Su(e,t,n);break;case 22:G=(r=G)||n.memoizedState!==null,Su(e,t,n),G=r;break;case 30:El(n,t),Su(e,t,n);break;case 7:G||El(n,t),Su(e,t,n);break;default:Su(e,t,n)}}function wu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Eu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new su),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new su),t;default:throw Error(i(435,e.tag))}}function Du(e,t){var n=Eu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Ou(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){bu=l.stateNode,xu=!1;break a}break;case 5:bu=l.stateNode,xu=!1;break a;case 3:case 4:bu=l.stateNode.containerInfo,xu=!0;break a}l=l.return}if(bu===null)throw Error(i(160));Cu(s,c,o),bu=null,xu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Au(t,e,n),t=t.sibling}var ku=null;function Au(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Ou(t,e,n),ju(e),a&4&&(Sl(3,e,e.return),xl(3,e),Sl(5,e,e.return));break;case 1:Ou(t,e,n),ju(e),a&512&&(G||r===null||El(r,r.return)),a&64&&iu&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ku,Ou(t,e,n),ju(e),a&512&&(G||r===null||El(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(iu)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[kt]||r[St]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[St]=e,It(r),t=r;break a;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[St]=e,It(r),t=r}e.stateNode=t}}else iu||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Nl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||G||t.parentNode.removeChild(t)):a.count--,n===null?iu||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Ou(t,e,n),ju(e),a&512&&(G||r===null||El(r,r.return)),r!==null&&a&4&&Nl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=au,au=!1,Ou(t,e,n),au=o,ju(e),a&512&&(G||r===null||El(r,r.return)),e.flags&32){t=e.stateNode;try{ln(t,``),z=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Nl(e,t,r===null?t:r.memoizedProps)),a&1024&&(ou=!0);break;case 6:if(Ou(t,e,n),ju(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,z=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(z=!1,Wm=null,o=ku,ku=bm(t.containerInfo),Ou(t,e,n),ku=o,ju(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}ou&&(ou=!1,Mu(e)),z=!1;break;case 4:a=au,au=iu,r=Kt(),o=ku,ku=bm(e.stateNode.containerInfo),Ou(t,e,n),ju(e),ku=o,z&&uu&&(du=!0),z=r,au=a;break;case 12:Ou(t,e,n),ju(e);break;case 31:Ou(t,e,n),ju(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 13:Ou(t,e,n),ju(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=Be()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=iu,l=G,u=au;iu=c||o,au=u||o,G=l||s,Ou(t,e,n),G=l,au=u,iu=c,ju(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||iu||G||(t=s||G,n=iu,r=G,iu=o||iu,G=t,Iu(e,2),iu=n,G=r),!o&&au||gu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Du(e,n))));break;case 19:Ou(t,e,n),ju(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 30:a&512&&(G||r===null||El(r,r.return)),a=Kt(),o=uu,s=(n&335544064)===n,c=e.memoizedProps,uu=s&&vi(c.default,c.update)!==`none`,Ou(t,e,n),ju(e),s&&r!==null&&z&&(e.flags|=4),uu=o,z=a;break;case 21:break;case 7:a&512&&(G||r===null||El(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Ou(t,e,n),ju(e)}}function ju(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Pl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(jl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Al(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Ll(e,Fl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(ln(l,``),n.flags&=-33),Ll(e,Fl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Il(e,Fl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Mu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Mu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Nu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Pu(t,e),t=t.sibling;else ru(t,!1)}function Pu(e,t){var n=e.alternate;if(n===null)Yl(e,!1);else switch(e.tag){case 3:if(fu=lu=!1,Ul(),Nu(t,e),!lu&&!du){if(e=Hl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),fu=!0}Hl=null;break;case 5:Nu(t,e);break;case 4:r=lu,lu=!1,Nu(t,e),lu&&(du=!0),lu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Nu(t,e):Yl(e,!1));break;case 30:r=lu,i=Ul(),lu=!1,Nu(t,e),lu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=gi(a,o),o=gi(n.memoizedProps,o);var s=vi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Wl=0,t=nu(e,n,t,o,s,a,!0),Wl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Hl=i):i!==null&&(i.push.apply(i,Hl),Hl=i),lu=e.flags&32?!0:r;break;default:Nu(t,e)}}function Fu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hu(e,t.alternate,t),t=t.sibling}function Iu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Sl(4,n,n.return),Iu(n,r);break;case 1:El(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&wl(n,n.return,i),Iu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:El(n,n.return),n.tag!==5&&n.tag!==27||kl(n),Iu(n,r);break;case 6:kl(n);break;case 26:El(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||G||i.parentNode.removeChild(i),Iu(n,r);break;case 22:n.memoizedState===null&&Iu(n,r);break;case 30:El(n,n.return),Iu(n,r);break;case 7:El(n,n.return);default:Iu(n,r)}e=e.sibling}}function Lu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Lu(i,a,n),xl(4,a);break;case 1:if(Lu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)So(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Cl(a),Tl(a,a.return);break;case 27:n&2&&Rl(a);case 5:a.tag!==5&&a.tag!==27||Ol(a),Lu(i,a,n),s&&r===null&&o&4&&Ml(a),Tl(a,a.return);break;case 6:Ol(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||iu||Km(bm(c.ownerDocument),a.type,c),Lu(i,a,n),s&&r===null&&o&4&&Ml(a),Tl(a,a.return);break;case 12:Lu(i,a,n);break;case 31:Lu(i,a,n),s&&o&4&&wu(i,a);break;case 13:Lu(i,a,n),s&&o&4&&Tu(i,a);break;case 22:a.memoizedState===null&&Lu(i,a,n),Tl(a,a.return);break;case 30:Lu(i,a,n),Tl(a,a.return);break;case 7:Tl(a,a.return);default:Lu(i,a,n)}t=t.sibling}}function Ru(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ja(n))}function zu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ja(e))}function Bu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Vu(e,t,n,r),t=t.sibling;else i&&tu(t)}function Vu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&eu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Bu(e,t,n,r),a&2048&&xl(9,t);break;case 1:Bu(e,t,n,r);break;case 3:Bu(e,t,n,r),i&&fu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&ja(a)));break;case 12:if(a&2048){Bu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Bu(e,t,n,r);break;case 31:Bu(e,t,n,r);break;case 13:Bu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&eu(t),o._visibility&2?Bu(e,t,n,r):(o._visibility|=2,Hu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&eu(s),o._visibility&2?Bu(e,t,n,r):Uu(e,t)),a&2048&&Ru(s,t);break;case 24:Bu(e,t,n,r),a&2048&&zu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(ql(a.child,!0),ql(t.child,!0))),Bu(e,t,n,r);break;default:Bu(e,t,n,r)}}function Hu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Hu(a,o,s,c,i),xl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Hu(a,o,s,c,i)):u._visibility&2?Hu(a,o,s,c,i):Uu(a,o),i&&l&2048&&Ru(o.alternate,o);break;case 24:Hu(a,o,s,c,i),i&&l&2048&&zu(o.alternate,o);break;default:Hu(a,o,s,c,i)}t=t.sibling}}function Uu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Uu(n,r),i&2048&&Ru(r.alternate,r);break;case 24:Uu(n,r),i&2048&&zu(r.alternate,r);break;default:Uu(n,r)}t=t.sibling}}var Wu=8192;function Gu(e,t,n){if(e.subtreeFlags&Wu)for(e=e.child;e!==null;)Ku(e,t,n),e=e.sibling}function Ku(e,t,n){switch(e.tag){case 26:Gu(e,t,n),e.flags&Wu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ku,e.memoizedState,e.memoizedProps));break;case 5:Gu(e,t,n),e.flags&Wu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ku;ku=bm(e.stateNode.containerInfo),Gu(e,t,n),ku=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Wu,Wu=16777216,Gu(e,t,n),Wu=r):Gu(e,t,n));break;case 30:if((e.flags&Wu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Bl===null&&(Bl=new Map),Bl.set(r,i)}Gu(e,t,n);break;default:Gu(e,t,n)}}function qu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ju(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Yu(e),e=e.sibling}function Yu(e){switch(e.tag){case 0:case 11:case 15:Ju(e),e.flags&2048&&Sl(9,e,e.return);break;case 3:Ju(e);break;case 12:Ju(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Xu(e)):Ju(e);break;default:Ju(e)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Sl(8,t,t.return),Xu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Xu(t));break;default:Xu(t)}e=e.sibling}}function Zu(e,t){for(;cu!==null;){var n=cu;switch(n.tag){case 0:case 11:case 15:Sl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ja(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,cu=r;else a:for(n=e;cu!==null;){r=cu;var i=r.sibling,a=r.return;if(yu(r),r===n){cu=null;break a}if(i!==null){i.return=a,cu=i;break a}cu=a}}}var Qu={getCacheForType:function(e){var t=Ca(ka),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ca(ka).controller.signal}},$u=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return K&2&&Y!==0?Y&-Y:I.T===null?yt():Pf()}function Md(){if(ld===0){if(!(Y&536870912)||H){var e=rt;rt<<=1,!(rt&3932160)&&(rt=262144),ld=e}else ld=536870912}return e=ko.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(gi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,Y,ld,!1)),ft(e,n),(!(K&2)||e!==q)&&(e===q&&(!(K&2)&&(sd|=n),ad===4&&Rd(e,Y,ld,!1)),Ef(e))}function Fd(e,t,n){if(K&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||st(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){nd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n)){a=qd(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=o,sd|=o,a=4;break a}o=fd,fd=a,o!==null&&(fd===null?fd=o:fd.push.apply(fd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!td);break a;case 2:fd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=md+300-Be(),10<a)){if(Rd(r,t,ld,!td),ot(r,0,!0)!==0)break a;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,o,`Throttled`,-0,0),a);break a}Id(r,n,fd,_d,pd,t,ld,sd,ud,td,o,null,-0,0)}break}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;if(d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:_n},Bl=null,Ku(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-Be():(a&4194048)===a?hd-Be():0,m=eh(d,m),m!==null)){Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l);return}nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Br(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=ct(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Qe(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&mt(e,n,t)}function zd(){return K&6?!0:(Df(0,!1),!1)}function Bd(){if(J!==null){if(X===0)var e=J.return;else e=J,ha=ma=null,rs(e),ro=null,io=0,e=J;for(;e!==null;)bl(e.alternate,e),e=e.return;J=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),q=e,J=n=Ni(e.current,null),Y=t,X=0,ed=null,td=!1,nd=st(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=ct(e,t),Ci(),n}function Hd(e,t){U=null,I.H=pc,t===qa||t===Ya?(t=to(),X=3):t===Ja?(t=to(),X=4):X=t===jc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,J===null&&(ad=1,Tc(e,Vi(t,e.current)))}function Ud(){var e=ko.current;return e===null?!0:(Y&4194048)===Y?Ao===null:(Y&62914560)===Y||Y&536870912?e===Ao:!1}function Wd(){var e=I.H;return I.H=pc,e===null?pc:e}function Gd(){var e=I.A;return I.A=Qu,e}function Kd(){ad=4,td||(Y&4194048)!==Y&&ko.current!==null||(nd=!0),!(od&134217727)&&!(sd&134217727)||q===null||Rd(q,Y,ld,!1)}function qd(e,t,n){var r=K;K|=2;var i=Wd(),a=Gd();(q!==e||Y!==t)&&(_d=null,Vd(e,t)),t=!1;var o=ad;a:do try{if(X!==0&&J!==null){var s=J,c=ed;switch(X){case 8:Bd(),o=6;break a;case 3:case 2:case 9:case 6:ko.current===null&&(t=!0);var l=X;if(X=0,ed=null,$d(e,s,c,l),n&&nd){o=0;break a}break;default:l=X,X=0,ed=null,$d(e,s,c,l)}}Jd(),o=ad;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,ha=ma=null,K=r,I.H=i,I.A=a,J===null&&(q=null,Y=0,Ci()),o}function Jd(){for(;J!==null;)Zd(J)}function Yd(e,t){var n=K;K|=2;var r=Wd(),a=Gd();q!==e||Y!==t?(_d=null,gd=Be()+500,Vd(e,t)):nd=st(e,t);a:do try{if(X!==0&&J!==null){t=J;var o=ed;b:switch(X){case 1:X=0,ed=null,$d(e,t,o,1);break;case 2:case 9:if(Za(o)){X=0,ed=null,Qd(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),Ef(e)},o.then(t,t);break a;case 3:X=7;break a;case 4:X=5;break a;case 7:Za(o)?(X=0,ed=null,Qd(t)):(X=0,ed=null,$d(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Ym(s):c.stateNode.complete){X=0,ed=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,ef(u))}break b}}X=0,ed=null,$d(e,t,o,5);break;case 6:X=0,ed=null,$d(e,t,o,6);break;case 8:Bd(),ad=6;break a;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return ha=ma=null,I.H=r,I.A=a,K=n,J===null?(q=null,Y=0,Ci(),ad):0}function Xd(){for(;J!==null&&!Re();)Zd(J)}function Zd(e){var t=dl(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Gc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=Gc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:rs(t);var r=t;r===na&&(H?(ca(r),r.tag===5&&r.stateNode!=null&&(V=r.stateNode)):(ca(r),H=!0));default:bl(n,t),t=J=Pi(t,id),t=dl(n,t,id)}e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function $d(e,t,n,r){ha=ma=null,rs(t),ro=null,io=0;var i=t.return;try{if(Ac(e,i,t,n,Y)){ad=1,Tc(e,Vi(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;ad=1,Tc(e,Vi(n,e.current)),J=null;return}t.flags&32768?(H||r===1?e=!0:nd||Y&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=ko.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,td);return}e=t.return;var n=vl(t.alternate,t,id);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ad===0&&(ad=5)}function tf(e,t){do{var n=yl(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);ad=6,J=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(yd!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===q&&(J=q=null,Y=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Si,pt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Pa(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(We,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),zl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=I.T,I.T=null,i=L.p,L.p=2,a=K,K|=4;try{pu(e,t,n)}finally{K=a,L.p=i,I.T=r}}yd=1,zl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){if(yd!==0){var t=bd.onRecoverableError;t(e,{componentStack:null})}}function of(){yd===3&&(yd=0,Pu(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=I.T,I.T=null;var i=L.p;L.p=2;var a=K;K|=4;try{uu=du=!1,Au(t,e,n),n=cp;var o=Kr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Gr(s.ownerDocument.documentElement,s)){if(c!==null&&qr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Wr(s,h),v=Wr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{K=a,L.p=i,I.T=r}}e.current=t,yd=2}}function cf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=I.T,I.T=null;var r=L.p;L.p=2;var i=K;K|=4;try{hu(e,t.alternate,t)}finally{K=i,L.p=r,I.T=n}}yd=3}}function lf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,ze();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),vt(r),n=n.stateNode,Xe&&typeof Xe.onCommitFiberRoot==`function`)try{Xe.onCommitFiberRoot(Ye,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=I.T,a=L.p,L.p=2,I.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{I.T=n,L.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ja(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=vt(Sd),r=I.T,a=L.p;try{L.p=32>n?32:n,I.T=null,n=wd,wd=null;var o=bd,s=Sd;if(yd=0,xd=bd=null,Sd=0,K&6)throw Error(i(331));var c=K;if(K|=4,Yu(o.current),Vu(o,o.current,s,n),K=c,Df(0,!1),Xe&&typeof Xe.onPostCommitFiberRoot==`function`)try{Xe.onPostCommitFiberRoot(Ye,o)}catch{}return!0}finally{L.p=a,I.T=r,uf(e,t)}}function pf(e,t,n){t=Vi(n,t),t=Dc(e.stateNode,t,2),e=go(e,t,2),e!==null&&(ft(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=Vi(n,e),n=Oc(2),r=go(t,n,2),r!==null&&(kc(n,r,t,e),ft(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new $u;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(ad===4||ad===3&&(Y&62914560)===Y&&300>Be()-md?K&2?cd|=n:Vd(e,0):cd|=n,ud===Y&&(ud=0)),Ef(e)}function gf(e,t){t===0&&(t=ut()),e=Ei(e,t),e!==null&&(ft(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ie(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Qe(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Y,a=ot(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||st(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Be(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Qe(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=lt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=ot(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Le(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||st(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Le(r),vt(n)){case 2:case 8:n=Ue;break;case 32:n=We;break;case 268435456:n=Ke;break;default:n=We}return r=jf.bind(null,e),n=Ie(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Le(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=Y;return r=ot(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Be()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){K&6?Ie(He,Of):kf()})}function Pf(){if(Tf===0){var e=La;e===0&&(e=nt,nt<<=1,!(nt&261888)&&(nt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:gn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Ct]||null).action),o=r.submitter;o&&(t=(t=o[Ct]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Rn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);$s(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),$s(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<pi.length;Lf++){var Rf=pi[Lf];mi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}mi(ai,`onAnimationEnd`),mi(oi,`onAnimationIteration`),mi(si,`onAnimationStart`),mi(`dblclick`,`onDoubleClick`),mi(`focusin`,`onFocus`),mi(`focusout`,`onBlur`),mi(ci,`onTransitionRun`),mi(li,`onTransitionStart`),mi(ui,`onTransitionCancel`),mi(di,`onTransitionEnd`),Vt(`onMouseEnter`,[`mouseout`,`mouseover`]),Vt(`onMouseLeave`,[`mouseout`,`mouseover`]),Vt(`onPointerEnter`,[`pointerout`,`pointerover`]),Vt(`onPointerLeave`,[`pointerout`,`pointerover`]),Bt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Bt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Bt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Bt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Bt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Bt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){yi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){yi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Tt];n===void 0&&(n=t[Tt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Rt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Dn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Mt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}wn(function(){var r=a,i=yn(n),s=[];a:{var c=fi.get(e);if(c!==void 0){var l=Rn,u=e;switch(e){case`keypress`:if(Nn(n)===0)break a;case`keydown`:case`keyup`:l=nr;break;case`focusin`:u=`focus`,l=qn;break;case`focusout`:u=`blur`,l=qn;break;case`beforeblur`:case`afterblur`:l=qn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Gn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Kn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=ar;break;case ai:case oi:case si:l=Jn;break;case di:l=or;break;case`scroll`:case`scrollend`:l=Bn;break;case`wheel`:l=sr;break;case`copy`:case`cut`:case`paste`:l=Yn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=rr;break;case`submit`:l=ir;break;case`toggle`:case`beforetoggle`:l=cr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Tn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==vn&&(u=n.relatedTarget||n.fromElement)&&(Mt(u)||u[wt]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Mt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Gn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=rr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Pt(c),h=l==null?u:Pt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Mt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?E(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}a:{if(c=r?Pt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Or;else if(Sr(c)){if(kr)_=Rr;else{_=Ir;var v=Fr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&pn(r.elementType)&&(_=Or):_=Lr;if(_&&=_(e,r)){Cr(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?Pt(r):window,e){case`focusin`:(Sr(v)||v.contentEditable===`true`)&&(Yr=v,Xr=r,Zr=null);break;case`focusout`:Zr=Xr=Yr=null;break;case`mousedown`:Qr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Qr=!1,$r(s,n,i);break;case`selectionchange`:if(Jr)break;case`keydown`:case`keyup`:$r(s,n,i)}var y;if(ur)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else vr?gr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(pr&&n.locale!==`ko`&&(vr||b!==`onCompositionStart`?b===`onCompositionEnd`&&vr&&(y=Mn()):(kn=i,An=`value`in kn?kn.value:kn.textContent,vr=!0)),v=Jf(r,b),0<v.length&&(b=new Xn(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=_r(n),y!==null&&(b.data=y)))),(y=fr?yr(e,n):br(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new Xn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Tn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Tn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Tn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Tn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||ln(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&ln(e,``+r);else return;break;case`className`:Jt(e,`class`,r);break;case`tabIndex`:Jt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Jt(e,n,r);break;case`style`:fn(e,r,o);return;case`data`:if(t!==`object`){Jt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=gn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=gn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=_n);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=gn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),qt(e,`popover`,r);break;case`xlinkActuate`:Yt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Yt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Yt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Yt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Yt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Yt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Yt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Yt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Yt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:qt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=mn.get(n)||n,qt(e,n,r);else return}z=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:fn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)ln(e,r);else if(typeof r==`number`||typeof r==`bigint`)ln(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=_n);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!zt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Ct]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}z=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):qt(e,n,r)}return}z=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}rn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&on(e,!!r,n,!0):on(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}cn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(pn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(z=!0),o=m;break;case`name`:m!==f&&(z=!0),a=m;break;case`checked`:m!==f&&(z=!0),u=m;break;case`defaultChecked`:m!==f&&(z=!0),d=m;break;case`value`:m!==f&&(z=!0),s=m;break;case`defaultValue`:m!==f&&(z=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}nn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(z=!0),p=o;break;case`defaultValue`:o!==l&&(z=!0),c=o;break;case`multiple`:o!==l&&(z=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?on(e,!!n,n?[]:``,!1):on(e,!!n,t,!0)):on(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(z=!0),p=a;break;case`defaultValue`:a!==o&&(z=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}sn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(z=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(pn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[St]=r,n[Ct]=t,np(n,e,t),It(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[kt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:D({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag!==6&&(e=b(e),t.observe(e),!1)}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag!==6&&(e=b(e),t.unobserve(e),!1)}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Mt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=E(n,a,T),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=E(r,a,T),t===null?t=!1:(h(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),jt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[kt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===_n&&(e.onclick=null),jt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);jt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=L.d;L.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Nt(e);t!==null&&t.tag===5&&t.type===`form`?tc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=tn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),It(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+tn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+tn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+tn(n.imageSizes)+`"]`)):i+=`[href="`+tn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=D({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[At]=!0,o.onload=o.onerror=function(){Lt(o)}),It(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+tn(r)+`"][href="`+tn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=D({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),It(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Ft(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=D({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);It(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Ft(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=D({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),It(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Ft(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=D({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),It(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Se.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Ft(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Ft(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Ft(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+tn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[At]){r.loading=1;return}}else t=e.createElement(`link`),t[At]=!0,t.onload=t.onerror=Lt.bind(null,t),np(t,`link`,n),It(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+tn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+tn(n.href)+`"]`);if(r)return t.instance=r,It(r),r;var a=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),It(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,It(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),It(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,It(a),a):(r=n,(a=vm.get(o))&&(r=D({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),It(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[kt]||a[St]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,It(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),It(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:j,Provider:null,Consumer:null,_currentValue:he,_currentValue2:he,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=dt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=dt(0),this.hiddenUpdates=dt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=ji(3,null,null,t),e.current=a,a.stateNode=e,t=Aa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},po(a),e}function uh(e){return e?(e=ki,e):ki}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=ho(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=go(e,r,t),n!==null&&(Pd(n,e,t),_o(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Ei(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=_t(t);var n=Ei(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=I.T;I.T=null;var a=L.p;try{L.p=2,yh(e,t,n,r)}finally{L.p=a,I.T=i}}function vh(e,t,n,r){var i=I.T;I.T=null;var a=L.p;try{L.p=8,yh(e,t,n,r)}finally{L.p=a,I.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Nt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=at(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Qe(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(K&6)&&(gd=Be()+500,Df(0,!1))}}break;case 31:case 13:s=Ei(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=yn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Mt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ve()){case He:return 2;case Ue:return 8;case We:case Ge:return 32;case Ke:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Nt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Mt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,bt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,bt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);vn=r,n.target.dispatchEvent(r),vn=null}else return t=Nt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Nt(n);a!==null&&(e.splice(t,3),t-=3,$s(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Ct]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Ct]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;dh(n,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[wt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=yt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.0`)throw Error(i(527,Kh,`19.3.0`));L.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.0`,rendererPackageName:`react-dom`,currentDispatcherRef:I,reconcilerVersion:`19.3.0`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{Ye=Jh.inject(qh),Xe=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Sc,s=Cc,c=wc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[wt]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),v=o(((e,t)=>{t.exports=_()})),y=c(g(),1),b=c(u(),1),x=v();function S({open:e,onClose:t,title:n,children:r}){return(0,b.useEffect)(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,t]),e?(0,x.jsxs)(`div`,{className:`fixed inset-0 z-50`,style:{animation:`fade-in 0.2s ease both`},children:[(0,x.jsx)(`button`,{type:`button`,"aria-label":`Close ${n}`,onClick:t,className:`absolute inset-0 bg-slate-950/85 backdrop-blur-xl`}),(0,x.jsxs)(`section`,{role:`dialog`,"aria-modal":`true`,"aria-label":n,style:{animation:`sheet-up 0.38s cubic-bezier(0.2, 0.8, 0.2, 1) both`},className:`glass-strong absolute inset-x-2 bottom-2 flex max-h-[85vh] flex-col rounded-[2rem] md:inset-x-auto md:bottom-6 md:left-1/2 md:w-[28rem] md:max-h-[80vh] md:-translate-x-1/2`,children:[(0,x.jsx)(`div`,{className:`flex justify-center pt-3`,children:(0,x.jsx)(`span`,{className:`sheet-grip`,"aria-hidden":`true`})}),(0,x.jsxs)(`div`,{className:`flex items-center justify-between px-6 pb-3 pt-3`,children:[(0,x.jsx)(`p`,{className:`text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]`,children:n}),(0,x.jsx)(`button`,{type:`button`,onClick:t,className:`glass-btn px-4 py-1.5 text-sm font-semibold text-slate-100`,children:`Done`})]}),(0,x.jsx)(`div`,{className:`overflow-y-auto overscroll-contain px-6 pb-8 pt-2`,children:r})]})]}):null}var C=`https://github.com/LAWRENC0/InstrumentLearner/issues/new`,w=null,T=new Set;function E(e){e!==w&&(w=e,T.forEach(e=>e()))}function D(){return(0,b.useSyncExternalStore)(e=>(T.add(e),()=>T.delete(e)),()=>w,()=>null)}function O(e){let t=typeof window>`u`?``:` · ${window.innerWidth}px wide`;return`${C}?${new URLSearchParams({template:`feedback.yml`,title:`[Feedback] ${e}`,where:`${e} · build 2026-12-02${t}`})}`}var k=[{id:`guitar`,label:`Guitar`},{id:`trumpet`,label:`Trumpet`},{id:`piano`,label:`Piano`},{id:`drums`,label:`Drums`},{id:`earTraining`,label:`Ear Training`},{id:`theory`,label:`Theory`}],A=[`Register & Intonation`,`Register Graph`,`Scale Fingering Chart`,`Interval Shift`,`Melodies`],ee=[`Patterns`,`Metronome`],te=[`Guess the Note`,`Build Scale`,`Guess the Scale`,`Recognize Chord`,`Build Chord`,`Recognize Interval`,`Build Interval`,`Chord Inversions`,`Chord Builder`],ne=[`Interval Recognition`,`Diatonic Note Recognition`,`Chord Quality Recognition`,`Chord Inversion Recognition`,`Chord Relation Recognition`];function re(e,t){return e===null?[]:e===`guitar`?t:e===`trumpet`?A:e===`piano`?te:e===`drums`?ee:e===`theory`?[`Browse topics`]:ne}function j({active:e,onClick:t,children:n,className:r=``}){return(0,x.jsx)(`button`,{type:`button`,onClick:t,"aria-pressed":e,className:`glass-btn rounded-2xl px-4 py-3 text-left text-sm font-semibold text-slate-100 ${r}`,children:n})}function ie({title:e,children:t}){return(0,x.jsxs)(`div`,{className:`mb-6 last:mb-0`,children:[(0,x.jsx)(`p`,{className:`mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400`,children:e}),t]})}function ae(){return(0,x.jsx)(`svg`,{viewBox:`0 0 24 24`,className:`h-4 w-4`,"aria-hidden":`true`,children:(0,x.jsx)(`path`,{d:`M4 7h16M4 12h16M4 17h10`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.2`,strokeLinecap:`round`})})}function oe({instrument:e,mode:t,guitarModes:n,difficulty:r,difficulties:i,exercise:a,exercises:o,menuOpen:s,onOpenMenu:c,onCloseMenu:l,onInstrumentChange:u,onModeChange:d,onDifficultyChange:f,onExerciseChange:p}){let m=e===null?`Instrument Learner`:k.find(t=>t.id===e)?.label??`Guitar`,h=re(e,n),g=e===`guitar`&&i?.length>0,_=e===`guitar`&&o?.length>0,v=[t,g?r:null,_?a:null].filter(Boolean).join(` · `),y=D(),b=[e===null?`Start screen`:m,e===null?null:v,e===`theory`?y:null].filter(Boolean).join(` › `);return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`header`,{className:`sticky top-0 z-40 px-3 pt-3 md:px-6`,children:(0,x.jsxs)(`div`,{className:`glass-strong mx-auto flex max-w-7xl items-center gap-3 rounded-[1.5rem] px-3 py-2.5`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:c,"aria-haspopup":`dialog`,"aria-expanded":s,className:`btn-accent flex shrink-0 items-center gap-2 px-4 py-2.5 text-sm`,children:(0,x.jsxs)(`span`,{className:`relative z-10 flex items-center gap-2`,children:[(0,x.jsx)(ae,{}),`Menu`]})}),(0,x.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,x.jsx)(`p`,{className:`truncate text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)]`,children:m}),(0,x.jsx)(`p`,{className:`truncate text-base font-semibold text-white`,children:v})]})]})}),(0,x.jsxs)(S,{open:s,onClose:l,title:`Instrument Learner`,children:[(0,x.jsx)(ie,{title:`Instrument`,children:(0,x.jsx)(`div`,{className:`grid grid-cols-2 gap-2`,children:k.map(t=>(0,x.jsx)(j,{active:e===t.id,onClick:()=>u(t.id),children:t.label},t.id))})}),e!==null&&(0,x.jsx)(ie,{title:`Mode`,children:(0,x.jsx)(`div`,{className:`flex flex-col gap-2`,children:h.map(e=>(0,x.jsx)(j,{active:t===e,onClick:()=>d(e),children:e},e))})}),g&&(0,x.jsx)(ie,{title:`Difficulty`,children:(0,x.jsx)(`div`,{className:`grid grid-cols-2 gap-2`,children:i.map(e=>(0,x.jsx)(j,{active:r===e,onClick:()=>f(e),children:e},e))})}),_&&(0,x.jsx)(ie,{title:`Exercise`,children:(0,x.jsx)(`div`,{className:`flex flex-col gap-2`,children:o.map(e=>(0,x.jsx)(j,{active:a===e,onClick:()=>p(e),children:e},e))})}),(0,x.jsx)(ie,{title:`Feedback`,children:(0,x.jsxs)(`a`,{href:O(b),target:`_blank`,rel:`noreferrer`,onClick:e=>{e.currentTarget.href=O(b)},className:`glass-btn block px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:[`Send feedback or a question`,(0,x.jsx)(`span`,{className:`mt-0.5 block text-xs font-normal leading-snug text-slate-400`,children:`Opens GitHub (free account needed). The page you are on is filled in for you.`})]})})]})]})}var M=[`C`,`C#`,`D`,`D#`,`E`,`F`,`F#`,`G`,`G#`,`A`,`A#`,`B`],N=[`E4`,`B3`,`G3`,`D3`,`A2`,`E2`],se={unison:0,m2:1,M2:2,m3:3,M3:4,P4:5,tritone:6,P5:7,m6:8,M6:9,m7:10,M7:11,octave:12},ce={unison:`unison`,m2:`m2`,M2:`M2`,m3:`m3`,M3:`M3`,P4:`P4`,tritone:`tritone`,P5:`P5`,m6:`m6`,M6:`M6`,m7:`m7`,M7:`M7`,octave:`octave`},le={major:[0,4,7],minor:[0,3,7],diminished:[0,3,6],augmented:[0,4,8]};function ue(e){return{Cb:`B`,Db:`C#`,Eb:`D#`,Fb:`E`,Gb:`F#`,Ab:`G#`,Bb:`A#`}[e]??e.replace(`b`,`#`)}function P(e){let t=/^([A-G](?:#|b)?)(-?\d)?$/.exec(e.trim());if(!t)throw Error(`Invalid note: ${e}`);let[,n,r]=t,i=ue(n),a=M.indexOf(i),o=r===void 0?4:Number(r);if(a===-1)throw Error(`Unsupported pitch: ${n}`);return(o+1)*12+a}function de(e){let t=(e%12+12)%12,n=Math.floor(e/12)-1;return`${M[t]}${n}`}function fe(e,t){return e<0||e>=N.length?null:de(P(N[e])+t)}function pe(e){let t=[],n=F(e);for(let e=0;e<N.length;e+=1)for(let r=0;r<=15;r+=1){let i=fe(e,r);F(i)===n&&t.push({string:e,fret:r,note:i})}return t.length?t[Math.floor(Math.random()*t.length)]:{string:0,fret:0,note:e}}function F(e){let t=/^([A-G](?:#|b)?)/.exec(e);if(!t)return null;let n=ue(t[1]);return M.indexOf(n)}function me(e){return M[(e%12+12)%12]??null}function I(e,t,n=`any`,r=0,i=15){let a=(F(e)+t)%12,o=[];for(let e=0;e<N.length;e+=1)if(n===`any`||String(e+1)===String(n))for(let t=r;t<=i;t+=1){let n=fe(e,t);F(n)===a&&o.push({string:e,fret:t,note:n})}return o}function L(e,t){let n=P(e);return(le[t]??le.major).map(e=>de(n+e))}function he(e,t){let n=P(e),r={major:[0,4,7],minor:[0,3,7],7:[0,4,7,10],maj7:[0,4,7,11],m7:[0,3,7,10],minmaj7:[0,3,7,11],sus4:[0,5,7],sus2:[0,2,7],add9:[0,4,7,14],9:[0,4,7,10,14],maj9:[0,4,7,11,14],m9:[0,3,7,10,14],11:[0,4,7,10,14,17],13:[0,4,7,10,14,21],aug:[0,4,8],dim:[0,3,6],dim7:[0,3,6,9],"half-dim7":[0,3,6,10]};return(r[t]??r[7]).map(e=>de(n+e))}function ge(e,t){let n=e===`major`?[`major`,`minor`,`minor`,`major`,`major`,`minor`,`diminished`]:[`minor`,`diminished`,`major`,`minor`,`minor`,`major`,`major`];return n[(t-1)%n.length]}function _e(e,t,n){let r=t===`major`?[0,2,4,5,7,9,11]:[0,2,3,5,7,8,10],i=ge(t,n),a=de(P(e)+r[(n-1)%r.length]);return{root:a,notes:L(a,i),quality:i}}var ve=[0,3,5,7,10];function ye(e,t,n=15){let r=((t-1)%5+5)%5,i=N.length-1,a=P(N[i]),o=(F(e)-F(N[i])+12)%12,s=e=>{let t=[],n=a+e;for(let e=0;e<12;e+=1){t.push(n);let i=ve[(r+e)%5],a=ve[(r+e+1)%5];n+=(a-i+12)%12}let o=[];for(let e=0;e<N.length;e+=1){let n=i-e,r=P(N[n]);[t[2*e],t[2*e+1]].forEach(e=>{let t=e-r;o.push({string:n,fret:t,note:fe(n,t)})})}return o},c=o+ve[r],l=s(c);return Math.max(...l.map(e=>e.fret))>n&&(c-=12,l=s(c)),l.filter(e=>e.fret>=0&&e.fret<=n)}function R(e){return ce[e]??e}var be=`instrumentLearner.showFretNumbers`,xe=new Set;function Se(){try{return window.localStorage.getItem(be)!==`false`}catch{return!0}}var Ce=Se();function we(e){Ce=typeof e==`function`?e(Ce):e;try{window.localStorage.setItem(be,String(Ce))}catch{}xe.forEach(e=>e())}function Te(e){return xe.add(e),()=>xe.delete(e)}function Ee(){return[(0,b.useSyncExternalStore)(Te,()=>Ce,()=>!0),we]}var De=15,Oe=[3,5,7,9,15],ke=[12],Ae=40,je=48,Me=10,Ne=44,Pe=Array.from({length:De},(e,t)=>2**(-t/24)-2**(-(t+1)/24)).map(e=>`minmax(0, ${(e*100).toFixed(3)}fr)`).join(` `),Fe=`${Ae}px ${je}px ${Me}px ${Pe}`,Ie=98,Le=[{px:1,wound:!1},{px:1.5,wound:!1},{px:2,wound:!1},{px:2.5,wound:!0},{px:3.2,wound:!0},{px:4,wound:!0}],Re=N.map((e,t)=>{let n=e.replace(/-?\d+$/,``);return t===0?n.toLowerCase():n}),ze={backgroundColor:`#4a2a18`,backgroundImage:[`repeating-linear-gradient(0deg, rgba(0,0,0,0.10) 0 1px, transparent 1px 6px)`,`repeating-linear-gradient(0deg, rgba(255,210,160,0.05) 0 2px, transparent 2px 11px)`,`linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 86%, rgba(0,0,0,0.35) 100%)`].join(`,`),boxShadow:`inset 0 0 30px rgba(0,0,0,0.5)`},Be={boxShadow:`inset -2px 0 0 #d4d4d8, inset -3px 0 0 rgba(0,0,0,0.45)`},Ve={background:`linear-gradient(90deg, #cfc2a3, #f4eedd 45%, #cfc2a3)`,boxShadow:`2px 0 4px rgba(0,0,0,0.55)`},He={background:`radial-gradient(circle at 30% 30%, #ffffff, #ddd5c3 55%, #a99f88)`,opacity:.85,boxShadow:`0 1px 2px rgba(0,0,0,0.5)`};function Ue({px:e,wound:t}){return{top:`calc(50% - ${e/2}px)`,height:`${e}px`,left:Ae,background:t?`repeating-linear-gradient(90deg, #d2b27a 0 2px, #8c6a34 2px 3px)`:`linear-gradient(180deg, #f8fafc, #94a3b8)`,boxShadow:`0 1px 2px rgba(0,0,0,0.65)`}}var We={box:`bg-cyan-300/30 ring-2 ring-cyan-200/70`,root:`bg-cyan-400 text-slate-950 ring-2 ring-cyan-100`,selected:`bg-emerald-300 text-slate-950`,correct:`bg-yellow-300 text-slate-950`,wrong:`bg-red-400 text-slate-950`,missed:`border-2 border-dashed border-yellow-300 bg-yellow-300/15 text-yellow-100`,highlighted:`bg-amber-300 text-slate-950 ring-2 ring-amber-100`,allSelected:`bg-amber-100/30 ring-1 ring-amber-100/40`,dragPreview:`bg-cyan-100/25 ring-2 ring-cyan-100/70`,scale:`bg-sky-300/20 ring-1 ring-sky-200/30`};function Ge({rootPosition:e,selectedNotes:t=[],answerState:n,onToggle:r,revealNames:i,boxPositions:a=[],requiredString:o=`any`,requiredStrings:s=[],validPositions:c=[],highlightedPosition:l=null,showAllSelectedNotes:u=!1,showScaleNotes:d=!1,scalePitchClasses:f=[],onDragTranspose:p,getExplorerDragPreview:m,displayScaleDegrees:h=!1,scaleRoot:g=null,scaleType:_=`major`,showFretNumbers:v,customMarkers:y=null}){let[S]=Ee(),C=v??S,w=(0,b.useRef)(null),T=(0,b.useRef)(!1),[E,D]=(0,b.useState)(null),O=e=>{if(!p||!w.current||!e)return;let t=e.closest(`button[data-string][data-fret]`);t&&D({start:w.current,target:{string:Number(t.dataset.string),fret:Number(t.dataset.fret)}})},{selectedKeys:k,validKeys:A,boxKeys:ee,rootKey:te,highlightedKey:ne,selectedPitchClasses:re}=(0,b.useMemo)(()=>{let n=e=>`${e.string}-${e.fret}`;return{selectedKeys:new Set(t.map(n)),validKeys:new Set(c.map(n)),boxKeys:new Set(a.map(n)),rootKey:e?n(e):null,highlightedKey:l?n(l):null,selectedPitchClasses:new Set(t.map(e=>F(e.note)))}},[t,c,a,e,l]),j=n===`submitted`,ie=_===`minor`?[`1`,`2`,`b3`,`4`,`5`,`b6`,`b7`]:[`1`,`2`,`3`,`4`,`5`,`6`,`7`],ae=[`1`,`b2`,`2`,`b3`,`3`,`4`,`b5`,`5`,`b6`,`6`,`b7`,`7`],oe=e=>{if(!h||!g)return e.replace(/-?\d+$/,``);let t=(F(e)-F(g)+12)%12,n=(_===`minor`?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]).indexOf(t);return n>=0?ie[n]:ae[t]},M=(0,b.useMemo)(()=>{if(!E||!m)return new Set;let e=m(E.start,E.target);return new Set((e??[]).map(e=>`${e.string}-${e.fret}`))},[E,m]);function se(e,t){if(y?.has(e))return`custom`;let n=k.has(e),r=A.has(e);return j&&n?r?`correct`:`wrong`:n?`selected`:M.has(e)?`dragPreview`:u&&re.has(F(t))?`allSelected`:d&&f.includes(F(t))?`scale`:j&&r?`missed`:e===ne?`highlighted`:e===te?`root`:ee.has(e)?`box`:null}return(0,x.jsx)(`div`,{className:`overflow-x-auto overscroll-x-contain glass p-2 shadow-2xl shadow-black/40 md:p-4`,children:(0,x.jsxs)(`div`,{className:`min-w-[600px] md:min-w-[820px]`,children:[(0,x.jsxs)(`div`,{className:`relative overflow-hidden rounded-md border border-black/70`,style:ze,onPointerMove:e=>O(e.target),onPointerUp:()=>{if(!p||!w.current||!E)return;let e=w.current,t=E.target;w.current=null,D(null),(e.string!==t.string||e.fret!==t.fret)&&(T.current=!0,p(e,t))},onPointerCancel:()=>{w.current=null,D(null)},children:[(0,x.jsx)(`div`,{className:`pointer-events-none absolute inset-y-0 right-0 grid`,style:{left:Ie,gridTemplateColumns:Pe},"aria-hidden":`true`,children:Array.from({length:De},(e,t)=>{let n=t+1,r=Oe.includes(n),i=ke.includes(n);return(0,x.jsxs)(`div`,{className:`relative`,children:[r&&(0,x.jsx)(`span`,{className:`absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full`,style:He}),i&&[`33.33%`,`66.67%`].map(e=>(0,x.jsx)(`span`,{className:`absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full`,style:{...He,top:e}},e))]},`inlay-${n}`)})}),N.map((e,t)=>{let n=s.length>0?s.includes(t):o!==`any`&&String(t+1)===String(o);return(0,x.jsxs)(`div`,{className:[`relative grid`,n?`bg-cyan-200/10`:``].join(` `),style:{gridTemplateColumns:Fe,height:Ne},children:[(0,x.jsx)(`div`,{className:[`flex items-center justify-center bg-[#2a170d] text-sm font-semibold`,n?`text-cyan-200`:`text-amber-100/80`].join(` `),title:`String ${t+1}`,children:i?Re[t]:``}),Array.from({length:16},(e,n)=>{let a=`${t}-${n}`,o=a===te,s=fe(t,n),c=se(a,s),l=c===`custom`?y.get(a):null,u=i&&c&&c!==`box`,d=n===0,f=(0,x.jsxs)(`button`,{"data-string":t,"data-fret":n,type:`button`,onPointerDown:e=>{p&&k.has(a)&&(e.preventDefault(),w.current={string:t,fret:n},D({start:{string:t,fret:n},target:{string:t,fret:n}}))},onPointerEnter:e=>O(e.target),onClick:()=>{if(T.current){T.current=!1;return}r(t,n)},"aria-pressed":k.has(a),"aria-label":`${s} on string ${t+1}, ${d?`open`:`fret ${n}`}`,className:[`group relative flex h-full w-full items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-300`,d?`bg-[#2a170d]`:``].join(` `),style:{...d?{}:Be,touchAction:p&&k.has(a)?`none`:`manipulation`},children:[(0,x.jsx)(`span`,{className:`pointer-events-none absolute z-20 h-6 w-6 rounded-full bg-white/0 transition-colors group-hover:bg-white/20`}),c&&(0,x.jsx)(`span`,{className:[`pointer-events-none absolute z-20 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold shadow-md shadow-black/50`,l?l.className:We[c],ee.has(a)&&c!==`box`?`ring-2 ring-cyan-200/70`:``,o&&c!==`root`&&c!==`box`?`ring-2 ring-cyan-300 ring-offset-1 ring-offset-black/50`:``].join(` `),children:l?l.label:u?oe(s):``})]},a);return n===1?(0,x.jsx)(Ke,{children:f},a):f}),(0,x.jsx)(`span`,{className:`pointer-events-none absolute right-0 z-10`,style:Ue(Le[t])})]},`string-${t}`)})]}),C&&(0,x.jsxs)(`div`,{className:`mt-1.5 grid text-xs text-slate-500`,style:{gridTemplateColumns:Fe},"aria-hidden":`true`,children:[(0,x.jsx)(`span`,{}),(0,x.jsx)(`span`,{className:`text-center`,children:`open`}),(0,x.jsx)(`span`,{}),Array.from({length:De},(e,t)=>{let n=t+1,r=Oe.includes(n)||ke.includes(n);return(0,x.jsx)(`span`,{className:[`text-center`,r?`font-semibold text-slate-300`:``].join(` `),children:n},`fret-num-${n}`)})]})]})})}function Ke({children:e}){return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`div`,{style:Ve,"aria-hidden":`true`}),e]})}function qe({onSubmit:e,onNew:t,newLabel:n=`New Question`,onExtra:r,extraLabel:i,onControls:a}){let o=`min-w-0 flex-1 rounded-2xl px-2 py-3 text-center text-sm font-semibold leading-tight transition`;return(0,x.jsx)(`div`,{className:`sticky bottom-3 z-30 mt-8 px-1 pb-[env(safe-area-inset-bottom)]`,children:(0,x.jsxs)(`div`,{className:`glass-strong mx-auto flex max-w-2xl gap-2 rounded-[1.75rem] p-2`,children:[a&&(0,x.jsx)(`button`,{type:`button`,onClick:a,className:`${o} glass-btn text-slate-100`,children:`Controls`}),e&&(0,x.jsx)(`button`,{type:`button`,onClick:e,className:`${o} btn-success`,children:`Submit`}),r&&(0,x.jsx)(`button`,{type:`button`,onClick:r,className:`${o} glass-btn text-slate-100`,children:i}),t&&(0,x.jsx)(`button`,{type:`button`,onClick:t,className:`${o} btn-accent`,children:n})]})})}var Je=[`Intervals`,`Fill in the Chords`,`Guess the Note`,`Scale & Triads`,`Fretboard Explorer`,`Pentatonics`,`Chord Builder`,`Tuner`],Ye=[`Easy`,`Hard`],Xe=[`Find triad`,`Highlight degree`],Ze=[`I`,`II`,`III`,`IV`,`V`,`VI`,`VII`];function Qe(e){return e[Math.floor(Math.random()*e.length)]}function $e(e,t){return Math.floor(Math.random()*(t-e+1))+e}function et(e,t=`any`,n=0,r=15){return t!==`any`&&(e=e.filter(e=>String(e.string+1)===String(t))),e.filter(e=>e.fret>=n&&e.fret<=r)}var tt=15;function nt(e,t,{maxSpan:n=3,maxFret:r=tt}={}){let i=e.map(F),a=t.map(e=>{let t=[];for(let n=0;n<=r;n+=1){let r=fe(e,n),a=i.indexOf(F(r));a!==-1&&t.push({string:e,fret:n,note:r,tone:a})}return t}),o=e=>a[0].flatMap(t=>a[1].flatMap(n=>a[2].flatMap(r=>{if(new Set([t.tone,n.tone,r.tone]).size!==3)return[];let i=[t.fret,n.fret,r.fret],a=Math.max(...i)-Math.min(...i);return a<=e?[{positions:[t,n,r],span:a}]:[]})));for(let e=n;e<=n+2;e+=1){let t=o(e);if(t.length)return t}return[]}function rt(e){let t=new Map;return e.forEach(e=>t.set(`${e.string}-${e.fret}`,e)),[...t.values()]}var it={Easy:[`major`,`minor`,`aug`,`dim`],Hard:[`7`,`maj7`,`m7`,`minmaj7`,`dim7`,`half-dim7`]},at={major:`major`,minor:`minor`,aug:`augmented`,dim:`diminished`,7:`dominant 7th`,maj7:`major 7th`,m7:`minor 7th`,minmaj7:`minor-major 7th`,dim7:`fully diminished 7th`,"half-dim7":`half-diminished 7th`};function ot(e=`Easy`){let t=Qe(M),n=Qe(it[e]??it.Easy),r=he(t,n),i=$e(0,r.length-1),a=r[i],o=pe(a);return{mode:`Fill in the Chords`,difficulty:e,rootNote:t,rootPosition:o,highlightedPosition:o,chordPitchClasses:r.map(F),chordQuality:n,chordToneNames:r.map(e=>e.replace(/-?\d+$/,``)),validPositions:r.flatMap(e=>I(e,0,`any`)),requiredString:`any`,prompt:`The highlighted note is the ${[`root`,`third`,`fifth`,`seventh`][i]} of a ${at[n]} chord. Find all chord tones.`,boxPositions:[]}}function st(){let e=pe(Qe(M));return{mode:`Guess the Note`,rootPosition:null,highlightedPosition:e,validPositions:[e],boxPositions:[],requiredString:`any`,prompt:`What note is highlighted?`}}function ct(e=`Find triad`,t=null){let n=t?.rootNote??Qe(M),r=t?.scaleType??Qe([`major`,`minor`]),i=$e(0,3),a=[i,i+1,i+2],o=Qe(nt(_e(n,r,1).notes,a)).positions.map(e=>({...e,highlighted:!0})),s=$e(1,7),c=Math.random()<.8?a:(()=>{let e=$e(0,3);return[e,e+1,e+2]})(),l=_e(n,r,s);if(e===`Highlight degree`){let t=nt(l.notes,c);return{mode:`Scale & Triads`,scaleTriadExercise:e,rootNote:n,scaleType:r,rootPosition:null,validPositions:rt(t.flatMap(e=>e.positions)),boxPositions:o,requiredString:`any`,requiredStrings:c,targetStrings:c,targetDegree:s,validShapes:t,prompt:`Highlight the triad on degree ${Ze[s-1]} of the ${n} ${r} scale.`}}let u=nt(l.notes,c);return{mode:`Scale & Triads`,scaleTriadExercise:e,rootNote:n,scaleType:r,rootPosition:null,validPositions:rt(u.flatMap(e=>e.positions)),validShapes:u,boxPositions:o,requiredString:`any`,requiredStrings:c,targetStrings:c,targetDegree:s,prompt:`Highlighted is fundamental. Find the triad on degree ${Ze[s-1]} on strings ${c.map(e=>e+1).join(`, `)}.`}}function lt(){let e=Qe([`major`,`minor`]),t=Qe(M),n=$e(1,5),r=e===`major`?[{label:`tonic`,semitones:0},{label:`2nd`,semitones:2},{label:`3rd`,semitones:4},{label:`5th`,semitones:7},{label:`6th`,semitones:9}]:[{label:`tonic`,semitones:0},{label:`minor 3rd`,semitones:3},{label:`4th`,semitones:5},{label:`5th`,semitones:7},{label:`minor 7th`,semitones:10}],i=Qe(r),a=ye(e===`major`?de(P(t)-3):t,n),o=e=>(F(e.note)-F(t)+12)%12,s=Math.random(),c=s<.34?`find-degree`:s<.67?`identify-degree`:`identify-fundamental`;if(c===`find-degree`)return{mode:`Pentatonics`,rootNote:t,rootPosition:null,validPositions:a.filter(e=>o(e)===i.semitones),boxPositions:a,requiredString:`any`,pentatonicExercise:`find-degree`,pentatonicScaleType:e,pentatonicAnswer:i.label,prompt:`Find the ${i.label} of the ${t} ${e} pentatonic scale.`};if(c===`identify-fundamental`){let n=Math.max(...a.map(e=>e.string)),i=a.filter(e=>e.string===n).reduce((e,t)=>t.fret<e.fret?t:e),s=r.find(e=>e.semitones===o(i));return{mode:`Pentatonics`,rootNote:t,rootPosition:null,highlightedPosition:i,validPositions:[i],boxPositions:a,requiredString:`any`,pentatonicExercise:`identify-fundamental`,pentatonicScaleType:e,pentatonicAnswer:s.label,prompt:`What degree of the ${t} ${e} pentatonic scale is the lowest note of this box?`}}let l=Qe(a.filter(e=>o(e)===i.semitones));return{mode:`Pentatonics`,rootNote:t,rootPosition:null,highlightedPosition:l,validPositions:[l],boxPositions:a,requiredString:`any`,pentatonicExercise:`identify-degree`,pentatonicScaleType:e,pentatonicAnswer:i.label,prompt:`What degree of the ${t} ${e} pentatonic scale is the highlighted note?`}}function ut(e,t=`Easy`,n=`Find triad`,r=null){switch(e){case`Intervals`:{let t=Qe(M),n=Qe(Object.keys(se)),r=pe(t),i=Math.random()>.5?`any`:String($e(1,6));return{mode:e,rootNote:t,rootPosition:r,validPositions:et(I(t,se[n],i),i),requiredString:i,intervalLabel:R(n),semitones:se[n],prompt:dt({intervalLabel:R(n),semitones:se[n],requiredString:i},`both`),boxPositions:[]}}case`Fill in the Chords`:return ot(t);case`Guess the Note`:return st();case`Fretboard Explorer`:return{mode:`Fretboard Explorer`,rootPosition:null,highlightedPosition:null,validPositions:[],boxPositions:[],requiredString:`any`};case`Scale & Triads`:return ct(n,r);case`Pentatonics`:return lt();default:return ut(`Intervals`,t)}}function dt({intervalLabel:e,semitones:t,requiredString:n=`any`},r=`both`){return`Find the ${r===`name`?e:r===`semitones`?`${t} semitone${t===1?``:`s`}`:`${e} (${t})`} of the highlighted note${n===`any`?``:` on string ${n}`}.`}var ft=[`identify-degree`,`identify-fundamental`],pt=[`C`,`C#`,`D`,`D#`,`E`,`F`,`F#`,`G`,`G#`,`A`,`A#`,`B`],mt=`px-3 py-2.5 text-sm font-semibold transition`,ht=`field px-3 py-2.5 text-sm`;function gt({question:e,selectedDegree:t,answerState:n,onSelect:r}){if(!ft.includes(e.pentatonicExercise))return null;let i=e.pentatonicScaleType===`major`?[`tonic`,`2nd`,`3rd`,`5th`,`6th`]:[`tonic`,`minor 3rd`,`4th`,`5th`,`minor 7th`];return(0,x.jsxs)(`div`,{className:`glass p-3`,children:[(0,x.jsx)(`p`,{className:`mb-2 text-xs uppercase tracking-[0.2em] text-cyan-200`,children:`Degree`}),(0,x.jsx)(`div`,{className:`grid grid-cols-3 gap-2 sm:grid-cols-5`,children:i.map(i=>(0,x.jsx)(`button`,{type:`button`,onClick:()=>r(i),className:[`rounded-lg border px-2 py-2.5 text-sm transition`,n===`submitted`&&t===i&&t===e.pentatonicAnswer?`border-yellow-200 bg-yellow-300 text-slate-950`:n===`submitted`&&t===i?`border-red-200 bg-red-400 text-slate-950`:t===i?`border-cyan-300 bg-cyan-400/20 text-cyan-100`:`glass-btn text-slate-200`].join(` `),"aria-pressed":t===i,children:i},i))})]})}function _t({mode:e,question:t,selectedNotes:n,answerState:r,answerMessage:i,revealNames:a,selectedDegree:o,guessAnswer:s,onGuessAnswerChange:c,onToggleNote:l,onSelectDegree:u,onSubmit:d,onNewQuestion:f,onNewScale:p,onClearSelection:m,onOpenControls:h,explorerScaleLocked:g,onExplorerScaleLock:_,explorerScaleType:v,onExplorerScaleTypeChange:y,explorerScaleRoot:b,onExplorerScaleRootChange:S,explorerShift:C,onExplorerShiftChange:w,onExplorerShiftApply:T,explorerShowAll:E,onExplorerShowAll:D,explorerShowScale:O,onExplorerShowScale:k,explorerScalePitchClasses:A,onExplorerDrag:ee,getExplorerDragPreview:te,displayScaleDegrees:ne,displayScaleRoot:re,displayScaleType:j,intervalDisplay:ie=`both`,showFretNumbers:ae}){let oe=e===`Fretboard Explorer`,M=ft.includes(t.pentatonicExercise),N=e===`Scale & Triads`&&t.scaleTriadExercise===`Highlight degree`,se=e===`Intervals`&&t.semitones!==void 0?dt(t,ie):t.prompt;return(0,x.jsxs)(`div`,{className:`space-y-4`,children:[(0,x.jsxs)(`main`,{className:[`grid grid-cols-[minmax(0,1fr)] gap-4 lg:items-end`,M?`lg:grid-cols-[1.2fr_0.8fr]`:``].join(` `),children:[(0,x.jsxs)(`section`,{className:`space-y-4`,children:[(se||i)&&(0,x.jsxs)(`div`,{className:`glass p-4 text-center`,children:[se&&(0,x.jsx)(`p`,{className:`text-lg font-medium text-white`,children:se}),i&&(0,x.jsx)(`p`,{className:`mt-2 text-sm text-cyan-200`,children:i})]}),(0,x.jsx)(Ge,{rootPosition:t.rootPosition,selectedNotes:n,answerState:r,onToggle:l,revealNames:a,boxPositions:t.boxPositions,requiredString:t.requiredString,requiredStrings:t.requiredStrings,validPositions:t.validPositions,highlightedPosition:t.highlightedPosition,showAllSelectedNotes:oe&&E,showScaleNotes:oe&&O,scalePitchClasses:A,onDragTranspose:oe?ee:null,getExplorerDragPreview:oe?te:null,displayScaleDegrees:ne,scaleRoot:re,scaleType:j,showFretNumbers:ae}),oe&&(0,x.jsxs)(`div`,{className:`space-y-3 glass p-3`,children:[(0,x.jsxs)(`div`,{className:`grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center`,children:[(0,x.jsxs)(`button`,{type:`button`,onClick:_,"aria-pressed":g,className:`${mt} glass-btn text-violet-200`,children:[`Scale lock: `,g?`ON`:`OFF`]}),(0,x.jsxs)(`select`,{value:v,onChange:e=>y(e.target.value),"aria-label":`Scale type`,className:ht,children:[(0,x.jsx)(`option`,{value:`major`,children:`Major`}),(0,x.jsx)(`option`,{value:`minor`,children:`Minor`})]}),(0,x.jsx)(`select`,{value:b,onChange:e=>S(e.target.value),"aria-label":`Scale root`,className:ht,children:pt.map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))}),(0,x.jsxs)(`button`,{type:`button`,onClick:D,"aria-pressed":E,className:`${mt} glass-btn text-amber-200`,children:[`Matching notes: `,E?`ON`:`OFF`]}),(0,x.jsxs)(`button`,{type:`button`,onClick:k,"aria-pressed":O,className:`${mt} glass-btn text-sky-200`,children:[`Scale notes: `,O?`ON`:`OFF`]})]}),(0,x.jsxs)(`form`,{className:`flex gap-2`,onSubmit:e=>{e.preventDefault(),T()},children:[(0,x.jsx)(`input`,{type:`number`,value:C,onChange:e=>w(e.target.value),placeholder:g?`Shift in scale steps`:`Shift in semitones`,"aria-label":`Semitone or scale-step shift`,className:`${ht} min-w-0 flex-1 placeholder:text-slate-400`}),(0,x.jsx)(`button`,{type:`submit`,className:`${mt} glass-btn text-cyan-200`,children:`Apply shift`})]})]}),e===`Guess the Note`&&(0,x.jsx)(`input`,{type:`text`,value:s,onChange:e=>c(e.target.value),onKeyDown:e=>{e.key===`Enter`&&d()},disabled:r===`submitted`,placeholder:`Type the note (e.g. E, C#, Db)`,"aria-label":`Note answer`,className:`w-full glass-btn px-4 py-3 text-center text-base text-slate-100 placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none`})]}),M&&(0,x.jsx)(`aside`,{className:`space-y-4`,children:(0,x.jsx)(gt,{question:t,selectedDegree:o,answerState:r,onSelect:u})})]}),(0,x.jsx)(qe,{onControls:h,onSubmit:oe?null:d,onNew:oe?m:f,newLabel:oe?`Clear selection`:`New Question`,onExtra:N?p:null,extraLabel:`New Scale`})]})}var vt=.9,yt=.85,bt=.004;function xt(e,t,n=55,r=1500){let i=e.length,a=0;for(let t=0;t<i;t+=1)a+=e[t]*e[t];if(Math.sqrt(a/i)<bt)return null;let o=Math.min(Math.ceil(t/n)+2,Math.floor(i/2)),s=Math.max(2,Math.floor(t/r)),c=new Float32Array(o+1),l=2*a;for(let t=0;t<=o;t+=1){let n=0;for(let r=0;r+t<i;r+=1)n+=e[r]*e[r+t];c[t]=l>0?2*n/l:0,l-=e[t]*e[t]+e[i-1-t]*e[i-1-t]}let u=[],d=1;for(;d<o&&c[d]>0;)d+=1;for(;d<o;){for(;d<o&&c[d]<=0;)d+=1;let e=-1;for(;d<o&&c[d]>0;)(e<0||c[d]>c[e])&&(e=d),d+=1;e>=s&&e+1<o&&u.push(e)}if(!u.length)return null;let f=Math.max(...u.map(e=>c[e]));if(f<yt)return null;let p=u.find(e=>c[e]>=f*vt),[m,h,g]=[c[p-1],c[p],c[p+1]],_=m-2*h+g;return{frequency:t/(p+(_===0?0:.5*(m-g)/_)),clarity:h}}var St=(e,t=440)=>69+12*Math.log2(e/t),Ct=4096,wt=70,Tt=512,Et=900;function Dt(e){return e?.name===`NotAllowedError`?`Microphone blocked. Allow it in the browser settings for this site.`:e?.name===`NotFoundError`?`No microphone found.`:`The microphone could not be opened.`}function Ot({minFrequency:e=55,maxFrequency:t=1500}={}){let[n,r]=(0,b.useState)(!1),[i,a]=(0,b.useState)(``),[o,s]=(0,b.useState)(null),c=(0,b.useRef)(null),l=(0,b.useCallback)(()=>{let e=c.current;c.current=null,e&&(e.cancelled=!0,clearInterval(e.timer),e.stream?.getTracks().forEach(e=>e.stop()),e.context?.close()),r(!1),s(null)},[]),u=(0,b.useCallback)(async()=>{if(c.current)return;if(a(``),!navigator.mediaDevices?.getUserMedia){a(`The microphone needs a secure (https) page.`);return}let n={cancelled:!1};c.current=n;try{if(n.context=new(window.AudioContext||window.webkitAudioContext),n.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}),n.cancelled){n.stream.getTracks().forEach(e=>e.stop());return}await n.context.resume();let i=n.context.createAnalyser();i.fftSize=Ct,n.context.createMediaStreamSource(n.stream).connect(i);let a=new Float32Array(Ct),o=[],c=0,l=0,u=0,d=!0,f=n.context.currentTime;n.timer=setInterval(()=>{i.getFloatTimeDomainData(a);let r=xt(a,n.context.sampleRate,e,t),p=performance.now(),m=n.context.currentTime,h=Math.min(Ct,Math.round((m-f)*n.context.sampleRate));f=m;for(let e=Ct-h;e+Tt<=Ct;e+=Tt){let t=0;for(let n=e;n<e+Tt;n+=1)t+=a[n]*a[n];let n=Math.sqrt(t/Tt);n<u*.5?d=!0:d&&n>Math.max(u*.7,bt)&&(l+=1,d=!1,u=n),u=Math.max(n,u*.995)}if(!r){p-c>150&&(d=!0),p-c>Et&&(o=[],s(null));return}let g=o[o.length-1];(p-c>300||g&&Math.abs(12*Math.log2(r.frequency/g))>.7)&&(o=[]),c=p,o=[...o,r.frequency].slice(-5),!(o.length<2)&&s({frequency:[...o].sort((e,t)=>e-t)[Math.floor(o.length/2)],attack:l,time:p})},wt),r(!0)}catch(e){c.current===n&&l(),a(Dt(e))}},[e,t,l]);return(0,b.useEffect)(()=>{let e=()=>{document.hidden&&l()};return document.addEventListener(`visibilitychange`,e),()=>{document.removeEventListener(`visibilitychange`,e),l()}},[l]),{active:n,error:i,pitch:o,start:u,stop:l}}var kt=5,At=15,jt=e=>Math.abs(e)<=kt?`emerald`:Math.abs(e)<=At?`amber`:`red`,Mt={emerald:`text-emerald-300`,amber:`text-amber-300`,red:`text-red-300`},Nt={emerald:`bg-emerald-300`,amber:`bg-amber-300`,red:`bg-red-400`};function Pt(e){let t=Math.round(e);return Math.abs(e)<=kt?`in tune`:`${t>0?`+`:``}${t}¢ ${t>0?`sharp`:`flat`}`}var Ft=e=>Mt[jt(e)];function It({cents:e,className:t=`h-2`}){let n=e===null?50:50+Math.max(-50,Math.min(50,e));return(0,x.jsxs)(`div`,{className:`relative w-full rounded-full bg-slate-950/60 ${t}`,"aria-hidden":`true`,children:[(0,x.jsx)(`span`,{className:`absolute inset-y-0 left-[45%] w-[10%] bg-emerald-300/20`}),(0,x.jsx)(`span`,{className:`absolute inset-y-0 left-1/2 w-px bg-white/60`}),e!==null&&(0,x.jsx)(`span`,{className:`absolute -inset-y-1 w-1.5 -translate-x-1/2 rounded-full transition-[left] duration-100 ${Nt[jt(e)]}`,style:{left:`${n}%`}})]})}function Lt({formatNote:e,noteOffset:t=0,targetMidi:n=null,onlyTarget:r=!1,onPitch:i,minFrequency:a=112,maxFrequency:o=1500}){let{active:s,error:c,pitch:l,start:u,stop:d}=Ot({minFrequency:a,maxFrequency:o}),f=l?St(l.frequency):null,p=f===null?null:Math.round(f),m=f===null?null:(f-p)*100,h=p!==null&&p===n,g=r&&!h,_=(0,b.useRef)(i);return(0,b.useEffect)(()=>{_.current=i}),(0,b.useEffect)(()=>{if(!l)return;let e=St(l.frequency),t=Math.round(e);_.current?.({nearest:t,exact:e,cents:(e-t)*100,attack:l.attack,time:l.time})},[l]),(0,x.jsx)(`div`,{className:`glass mb-4 px-3 py-2`,children:(0,x.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:s?d:u,"aria-pressed":s,className:`glass-btn shrink-0 px-3 py-1.5 text-xs font-semibold text-slate-100`,children:s?`Mic on`:`Mic off`}),s&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`span`,{className:`w-12 shrink-0 text-center text-lg font-bold text-white`,children:p===null||g?`–`:e(p+t)}),(0,x.jsx)(It,{cents:g?null:m}),(0,x.jsxs)(`span`,{className:`w-20 shrink-0 text-right text-xs font-semibold ${m===null||g?`text-slate-400`:Ft(m)}`,children:[m===null||g?`listening`:Pt(m),h?` ✓`:``]})]}),!s&&(0,x.jsx)(`span`,{className:`text-xs text-slate-400`,children:c||`Check your pitch while you play`})]})})}var Rt=P(`Bb2`),zt=Rt,Bt=P(`C6`),Vt=[0,25,50,75,100],Ht={1:-2,2:-1,3:-3},Ut=10,Wt=50,Gt=7,z=20,Kt=40,qt=50,Jt={"":0,1:0,2:0,3:0,"1-2":10,"1-3":30,"2-3":15,"1-2-3":45},Yt=[`C`,`Db`,`D`,`Eb`,`E`,`F`,`Gb`,`G`,`Ab`,`A`,`Bb`,`B`];function B(e){let t=(e%12+12)%12,n=Math.floor(e/12)-1;return`${Yt[t]}${n}`}function Xt(e){return e.reduce((e,t)=>e+(Ht[t]??0),0)}function Zt(e){return Jt[[...e].sort((e,t)=>e-t).join(`-`)]??0}function Qt(e,t,n){return(e.includes(1)?t/100*Kt:0)+(e.includes(3)?n/100*qt:0)}function $t({partial:e,valves:t,pump1:n,pump3:r}){let i=Xt(t),a=Zt(t),o=Qt(t,n,r),s=440*2**((Rt-69+i)/12)*e*2**((a-o)/1200),c=69+12*Math.log2(s/440),l=Math.round(c);return{frequency:s,exactMidi:c,nearestMidi:l,note:B(l),centsFromTarget:(c-l)*100,combinationCorrection:a,pumpCorrection:o}}function en(e,t,n){let r=(r,i)=>Math.abs(($t({partial:e,valves:t,pump1:r,pump3:i}).exactMidi-n)*100);if(r(0,0)<=Gt)return{pump1:0,pump3:0};let i=[];for(let e of t.includes(1)?Vt:[0])for(let n of t.includes(3)?Vt:[0])i.push({pump1:e,pump3:n,error:r(e,n),slides:Number(e>0)+Number(n>0)});return i.sort((e,n)=>Number(e.error>Gt)-Number(n.error>Gt)||(e.error<=Gt?e.slides-n.slides:0)||(e.error<=Gt&&t.includes(3)?Number(e.pump1>0)-Number(n.pump1>0):0)||e.error-n.error||e.pump1+e.pump3-(n.pump1+n.pump3)),{pump1:i[0].pump1,pump3:i[0].pump3}}function tn(e,t){let n=$t(e),r=Math.abs((n.exactMidi-t)*100),i=e.pump1>0&&!e.valves.includes(1)||e.pump3>0&&!e.valves.includes(3),a=en(e.partial,e.valves,t),o=Math.abs(($t({...e,...a}).exactMidi-t)*100),s=r<=Ut||r<=z&&r<=o+.01,c=`outOfTune`;return r>Wt?c=`wrong`:s&&!i&&(c=`optimal`),{...n,targetMidi:t,targetNote:B(t),distanceCents:r,idleSlides:i,bestSlides:a,bestPossibleCents:o,quality:c}}var nn=[[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]];function rn({configuration:e,distanceCents:t}){return[Number(t>z),Number(e.partial===7),Math.abs(Xt(e.valves)),Number(e.valves.length===1&&e.valves[0]===3)]}function an(e,t){let n=rn(e),r=rn(t),i=n.findIndex((e,t)=>e!==r[t]);return i<0?0:n[i]-r[i]}function on(e,t=1,n=8){let r=[];for(let i=t;i<=n;i+=1)for(let t of nn){if($t({partial:i,valves:[],pump1:0,pump3:0}).nearestMidi+Xt(t)!==e)continue;let n={partial:i,valves:t,...en(i,t,e)};r.push({...tn(n,e),configuration:n})}return r.sort(an)}function sn(e){return on(e)[0]??null}function cn({pump1:e,pump3:t}){let n=[e>0&&`1st ${e}%`,t>0&&`3rd ${t}%`].filter(Boolean);return n.length?n.join(` + `):`closed`}function ln(e){let t=e.valves.length?e.valves.join(`+`):`open`;return`${e.partial===1?`pedal`:`partial ${e.partial}`}, valves ${t}, slides ${cn(e)}`}function un(){let e=[];for(let t=zt;t<=Bt;t+=1)sn(t)&&e.push(t);return e}function dn(e=null,t=null){let n=un();if(e!==null&&t!==null){let r=e+t;return n.includes(r)?r:n.reduce((e,t)=>Math.abs(t-r)<Math.abs(e-r)?t:e,n[0])}return n[Math.floor(Math.random()*n.length)]}function fn(e){return e+2}function pn(e,t){return B(t?fn(e):e)}var mn=[1,2,3],hn={1:-2,2:-1,3:-3};function gn(e){return mn.map(t=>e.includes(t)?`●`:`−`).join(``)}function _n({configuration:e,showSlides:t=!0,className:n=``}){return(0,x.jsxs)(`div`,{className:n,children:[(0,x.jsx)(`div`,{children:`P${e.partial}  ${gn(e.valves)}`}),t&&(0,x.jsxs)(`div`,{className:`text-base font-medium`,children:[`Slides: `,cn(e)]})]})}function vn(e,t=0){let n=B(e.targetMidi+t),r=B(e.nearestMidi+t),i=`${e.distanceCents.toFixed(0)} cents ${e.exactMidi<e.targetMidi?`flat`:`sharp`}`,a=e.possibleSolution?` Standard fingering: ${ln(e.possibleSolution.configuration)}.`:``;if(e.quality===`wrong`)return`Not ${n}: this fingering produces ${r}.${a}`;if(e.quality===`optimal`){let t=e.distanceCents>10?` That is as close as this fingering gets (${i}); adjust with the lips.`:``;return`Correct: ${n}, ${e.distanceCents<1?`in tune`:i}.${t}`}return e.idleSlides?`Right note, but a slide is extended while its valve is open, so it does nothing.`:e.bestPossibleCents<e.distanceCents-.01?`Right note, but ${i}. For this fingering set the slides to: ${cn(e.bestSlides)}.`:`Right note, but ${i}, and the slides cannot fix this fingering.${a}`}function yn({partial:e,setPartial:t,valves:n,onToggleValve:r,pump1:i,setPump1:a,pump3:o,setPump3:s}){let c=t=>{let n=12*Math.log2(t/e);return`${n>=0?`+`:``}${n.toFixed(2)}`};return(0,x.jsx)(`section`,{className:`glass p-5 shadow-2xl`,children:(0,x.jsxs)(`div`,{className:`grid gap-3 md:grid-cols-[1fr_1.1fr_1fr] md:items-stretch`,children:[(0,x.jsxs)(`label`,{className:`flex flex-col gap-3 glass-inset p-4`,children:[(0,x.jsx)(`span`,{className:`text-xs uppercase tracking-[0.2em] text-amber-200`,children:`Partial`}),(0,x.jsx)(`input`,{type:`range`,min:`1`,max:8,value:e,onChange:e=>t(Number(e.target.value)),className:`accent-amber-300`}),(0,x.jsxs)(`div`,{className:`flex items-center justify-center gap-4`,children:[(0,x.jsxs)(`div`,{className:`flex w-16 flex-col items-center gap-1`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:()=>t(e=>Math.max(1,e-1)),disabled:e===1,"aria-label":`Decrease partial`,className:`flex h-11 w-11 items-center justify-center rounded-lg border border-amber-200/40 text-amber-100 transition enabled:hover:border-amber-100 enabled:hover:bg-amber-200/10 disabled:cursor-not-allowed disabled:opacity-30`,children:(0,x.jsx)(`svg`,{viewBox:`0 0 24 24`,className:`h-7 w-7`,"aria-hidden":`true`,children:(0,x.jsx)(`path`,{d:`M15 5 8 12l7 7`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`2.5`})})}),(0,x.jsx)(`span`,{className:`text-center text-xs text-amber-100/70`,children:e>1?c(e-1):`—`})]}),(0,x.jsx)(`span`,{className:`min-w-12 text-center text-3xl font-bold text-white`,children:e}),(0,x.jsxs)(`div`,{className:`flex w-16 flex-col items-center gap-1`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:()=>t(e=>Math.min(8,e+1)),disabled:e===8,"aria-label":`Increase partial`,className:`flex h-11 w-11 items-center justify-center rounded-lg border border-amber-200/40 text-amber-100 transition enabled:hover:border-amber-100 enabled:hover:bg-amber-200/10 disabled:cursor-not-allowed disabled:opacity-30`,children:(0,x.jsx)(`svg`,{viewBox:`0 0 24 24`,className:`h-7 w-7`,"aria-hidden":`true`,children:(0,x.jsx)(`path`,{d:`m9 5 7 7-7 7`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`2.5`})})}),(0,x.jsx)(`span`,{className:`text-center text-xs text-amber-100/70`,children:e<8?c(e+1):`—`})]})]})]}),(0,x.jsxs)(`div`,{className:`glass-inset p-3`,children:[(0,x.jsx)(`p`,{className:`mb-2 text-center text-xs uppercase tracking-[0.2em] text-amber-200`,children:`Valves`}),(0,x.jsx)(`div`,{className:`flex justify-center gap-3`,children:mn.map(e=>(0,x.jsxs)(`button`,{type:`button`,onClick:()=>r(e),className:[`flex h-16 w-16 flex-col items-center justify-center rounded-full border-4 font-bold transition`,n.includes(e)?`border-amber-200 bg-amber-300 text-amber-950 shadow-[0_0_24px_rgba(252,211,77,0.45)]`:`border-white/35 bg-white/5 text-slate-100 backdrop-blur-md hover:border-amber-200`].join(` `),children:[(0,x.jsx)(`span`,{className:`text-2xl`,children:e}),(0,x.jsxs)(`span`,{className:`text-[10px] uppercase`,children:[hn[e],` st`]})]},e))})]}),(0,x.jsxs)(`div`,{className:`space-y-3 glass-inset p-4`,children:[(0,x.jsx)(`p`,{className:`text-xs uppercase tracking-[0.2em] text-amber-200`,children:`Tuning slides`}),(0,x.jsxs)(`label`,{className:`flex flex-col gap-1 text-sm text-slate-200`,children:[`1st slide: `,i,`%`,(0,x.jsx)(`input`,{type:`range`,min:`0`,max:`4`,step:`1`,value:Vt.indexOf(i),onChange:e=>a(Vt[Number(e.target.value)]),className:`accent-amber-300`})]}),(0,x.jsxs)(`label`,{className:`flex flex-col gap-1 text-sm text-slate-200`,children:[`3rd slide: `,o,`%`,(0,x.jsx)(`input`,{type:`range`,min:`0`,max:`4`,step:`1`,value:Vt.indexOf(o),onChange:e=>s(Vt[Number(e.target.value)]),className:`accent-amber-300`})]})]})]})})}var bn=[{title:`Symphony No. 5, opening (Beethoven)`,kind:`Melody`,level:`Easy`,tonic:0,mode:`minor`,source:`Wikipedia: Symphony No. 5 (Beethoven)`,url:`https://en.wikipedia.org/wiki/Symphony_No._5_(Beethoven)`,notes:[67,67,67,63,65,65,65,62]},{title:`Symphony No. 40, opening (Mozart)`,kind:`Melody`,level:`Easy`,tonic:7,mode:`minor`,source:`Wikipedia: Symphony No. 40 (Mozart)`,url:`https://en.wikipedia.org/wiki/Symphony_No._40_(Mozart)`,notes:[63,62,62,63,62,62,63,62,62,70,70,69,67,67,65,63,63,62,60,60]},{title:`Aura Lea`,kind:`Melody`,level:`Easy`,tonic:7,mode:`major`,source:`Wikipedia: Aura Lea`,url:`https://en.wikipedia.org/wiki/Aura_Lea`,notes:[62,67,66,67,69,64,69,67,66,64,66,67,62,67,66,67,69,64,69,67,66,64,66,67]},{title:`Twinkle, Twinkle, Little Star`,kind:`Melody`,level:`Easy`,tonic:0,mode:`major`,source:`Wikipedia: Twinkle, Twinkle, Little Star`,url:`https://en.wikipedia.org/wiki/Twinkle,_Twinkle,_Little_Star`,notes:[60,60,67,67,69,69,67,65,65,64,64,62,62,60,67,67,65,65,64,64,62,67,67,65,65,64,64,62,60,60,67,67,69,69,67,65,65,64,64,62,62,60]},{title:`Symphony No. 7, first theme (Beethoven)`,kind:`Melody`,level:`Easy`,tonic:9,mode:`major`,source:`Wikipedia: Symphony No. 7 (Beethoven)`,url:`https://en.wikipedia.org/wiki/Symphony_No._7_(Beethoven)`,notes:[76,74,73,74,66,68,69,69,69,71,73,73,71,71,73,74,76,74,73,74,66,68,69,69,69,69,73,71,69]},{title:`When the Saints Go Marching In`,kind:`Melody`,level:`Easy`,tonic:7,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[67,71,72,74,67,71,72,74,67,71,72,74,71,67,71,69,71,69,67,67,71,74,74,72,71,72,74,71,67,69,67]},{title:`Dies irae (chant)`,kind:`Melody`,level:`Easy`,tonic:2,mode:`minor`,source:`Wikipedia: Dies irae`,url:`https://en.wikipedia.org/wiki/Dies_irae`,notes:[65,64,65,62,64,60,62,62,65,65,67,65,64,62,60,64,65,64,62,57,60,62,62,62,60,64,65,64,62]},{title:`Hava Nagila`,kind:`Melody`,level:`Easy`,tonic:2,mode:`phrygian dominant`,source:`Wikipedia: Hava Nagila`,url:`https://en.wikipedia.org/wiki/Hava_Nagila`,notes:[62,62,66,63,62,66,66,69,67,66,67,67,70,69,67,66,63,62,63,62,66,66,63,62,62,62,63,63,62,60,60,60,60,63,62,60,60,67,66,63,62,63,62]},{title:`Oh! Susanna`,kind:`Melody`,level:`Easy`,tonic:7,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[67,69,71,74,74,76,74,71,67,69,71,71,69,67,69,67,69,71,74,74,76,74,71,67,69,71,71,69,69,67,72,72,76,76,76,76,74,74,71,67,69,67,69,71,74,74,76,74,71,67,69,71,71,69,69,67]},{title:`Ode to Joy (Beethoven)`,kind:`Melody`,level:`Easy`,tonic:7,mode:`major`,source:`Wikipedia: Ode to Joy`,url:`https://en.wikipedia.org/wiki/Ode_to_Joy`,notes:[71,71,72,74,74,72,71,69,67,67,69,71,71,69,69,71,71,72,74,74,72,71,69,67,67,69,71,69,67,67,69,69,71,67,69,71,72,71,67,69,71,72,71,69,67,69,62,71,71,72,74,74,72,71,69,67,67,69,71,69,67,67]},{title:`John Brown's Body`,kind:`Melody`,level:`Easy`,tonic:2,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[66,67,69,69,69,67,66,69,74,76,78,78,78,76,74,74,69,71,69,71,73,74,76,74,71,69,71,69,67,66,66,67,69,69,69,67,66,69,74,76,78,78,78,76,74,74,74,76,76,74,73,74,74,74,74,74]},{title:`Frère Jacques`,kind:`Melody`,level:`Easy`,tonic:5,mode:`major`,source:`Wikipedia: Frère Jacques`,url:`https://en.wikipedia.org/wiki/Fr%C3%A8re_Jacques`,notes:[65,67,69,65,65,67,69,65,69,70,72,69,70,72,72,74,72,70,69,65,72,74,72,70,69,65,65,60,65,65,60,65]},{title:`Amazing Grace`,kind:`Melody`,level:`Easy`,tonic:7,mode:`major`,source:`Wikipedia: Amazing Grace`,url:`https://en.wikipedia.org/wiki/Amazing_Grace`,notes:[62,67,71,67,71,69,67,64,62,62,67,71,67,71,69,74,71,74,71,74,71,67,62,64,67,67,64,62,62,67,71,67,71,69,67]},{title:`1-2-3-5 cell`,kind:`Lick`,level:`Easy`,tonic:0,mode:`major`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[60,62,64,67,64,62,60]},{title:`The Lick`,kind:`Lick`,level:`Easy`,tonic:2,mode:`minor`,source:`Wikipedia: The Lick`,url:`https://en.wikipedia.org/wiki/The_Lick`,notes:[62,64,65,67,64,60,62]},{title:`ii-V-I arpeggio and scale (Dm7 G7 Cmaj7)`,kind:`Lick`,level:`Easy`,tonic:0,mode:`major`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[62,65,69,72,71,69,67,65,64]},{title:`Major pentatonic run`,kind:`Lick`,level:`Easy`,tonic:0,mode:`major`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[60,62,64,67,69,72,69,67,64,62,60]},{title:`Minor pentatonic run`,kind:`Lick`,level:`Easy`,tonic:9,mode:`minor`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[69,72,74,76,79,76,74,72,69]},{title:`Thirds through the scale`,kind:`Lick`,level:`Easy`,tonic:0,mode:`major`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[60,64,62,65,64,67,65,69,67,71,69,72,71,74,72]},{title:`Blues scale descent`,kind:`Lick`,level:`Easy`,tonic:0,mode:`blues`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[72,70,67,66,65,63,60]},{title:`Eine kleine Nachtmusik, opening (Mozart)`,kind:`Melody`,level:`Medium`,tonic:7,mode:`major`,source:`Wikipedia: Eine kleine Nachtmusik`,url:`https://en.wikipedia.org/wiki/Eine_kleine_Nachtmusik`,notes:[67,62,67,62,67,62,67,71,74,72,69,72,69,72,69,66,69,62]},{title:`Assembly (bugle call)`,kind:`Melody`,level:`Medium`,tonic:0,mode:`major`,source:`Wikipedia: Assembly (bugle call)`,url:`https://en.wikipedia.org/wiki/Assembly_(bugle_call)`,notes:[67,67,72,67,72,76,72,72,72,76,72,76,79,76,72,76,79,76,72,67,67,67,72,72,72,72]},{title:`Lullaby (Brahms)`,kind:`Melody`,level:`Medium`,tonic:3,mode:`major`,source:`Wikipedia: Brahms's Lullaby`,url:`https://en.wikipedia.org/wiki/Brahms's_Lullaby`,notes:[67,67,70,67,67,70,67,70,75,74,72,72,70,65,67,68,65,65,67,68,65,68,74,72,70,74,75,63,63,75,72,68,70,67,63,68,70,72,70,63,63,75,72,68,70,67,63,68,67,65,63]},{title:`Cock of the North`,kind:`Melody`,level:`Medium`,tonic:9,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[64,62,61,62,61,61,59,57,57,61,64,66,64,61,62,61,61,59,57,59,61,59,59,64,62,61,62,61,61,59,57,57,61,64,66,64,61,61,59,61,59,57,57,64,66,68,69,64,66,64,69,64,66,64,61,62,61,61,59,57,59,61,62,64,66,68,69,64,66,64,69,64,66,64,61,61,59,61,59,57,57]},{title:`Scarborough Fair (Sharp version)`,kind:`Melody`,level:`Medium`,tonic:7,mode:`minor`,source:`Wikipedia: Scarborough Fair (ballad)`,url:`https://en.wikipedia.org/wiki/Scarborough_Fair_(ballad)`,notes:[67,69,67,65,67,69,70,72,70,69,67,69,70,69,67,67,70,72,74,67,74,74,76,74,72,74,67,67,65,67,69,70,72,70,69,69,67,62,64,66,67]},{title:`Auld Lang Syne`,kind:`Melody`,level:`Medium`,tonic:5,mode:`major`,source:`Wikipedia: Auld Lang Syne`,url:`https://en.wikipedia.org/wiki/Auld_Lang_Syne`,notes:[60,65,65,65,69,67,65,67,69,65,65,69,72,74,74,72,69,69,65,67,65,67,69,65,62,62,60,65,74,72,69,69,65,67,65,67,74,72,69,69,72,74,74,72,69,69,65,67,65,67,69,65,62,62,60,65]},{title:`God Rest You Merry, Gentlemen`,kind:`Melody`,level:`Medium`,tonic:4,mode:`minor`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[64,64,71,71,69,67,66,64,62,64,66,67,69,71,64,64,71,71,69,67,66,64,62,64,66,67,69,71,71,72,69,71,72,74,76,71,69,67,64,66,67,69,67,69,71,72,71,71,69,67,66,64,67,66,64,69,67,69,71,72,74,76,71,69,67,66,64]},{title:`Minuet in G (Petzold)`,kind:`Melody`,level:`Medium`,tonic:7,mode:`major`,source:`Wikipedia: Minuets in G major and G minor`,url:`https://en.wikipedia.org/wiki/Minuets_in_G_major_and_G_minor`,notes:[74,67,69,71,72,74,67,67,76,72,74,76,78,79,67,67,72,74,72,71,69,71,72,71,69,67,66,67,69,71,67,69]},{title:`In the Hall of the Mountain King (Grieg)`,kind:`Melody`,level:`Medium`,tonic:11,mode:`minor`,source:`Wikipedia: In the Hall of the Mountain King`,url:`https://en.wikipedia.org/wiki/In_the_Hall_of_the_Mountain_King`,notes:[59,61,62,64,66,62,66,65,61,65,64,60,64,59,61,62,64,66,62,66,71,69,66,62,66,69]},{title:`La Cucaracha`,kind:`Melody`,level:`Medium`,tonic:5,mode:`major`,source:`Wikipedia: La Cucaracha`,url:`https://en.wikipedia.org/wiki/La_Cucaracha`,notes:[60,60,60,65,69,60,60,60,65,69,65,65,64,64,62,62,60,60,60,60,64,67,60,60,60,64,67,72,74,72,70,69,67,65,60,60,65,65,69,69,72,69,72,74,72,70,69,72,70,67,60,60,64,64,67,67,70,67,72,74,72,70,69,67,69,65]},{title:`Turkish March, opening (Mozart)`,kind:`Melody`,level:`Medium`,tonic:9,mode:`minor`,source:`Wikipedia: Piano Sonata No. 11 (Mozart)`,url:`https://en.wikipedia.org/wiki/Piano_Sonata_No._11_(Mozart)`,notes:[59,57,56,57,60,62,60,59,60,64,65,64,63,64,71,69,68,69,71,69,68,69,72]},{title:`Taps (bugle call)`,kind:`Melody`,level:`Medium`,tonic:0,mode:`major`,source:`Traditional; note set and length as on Wikipedia`,url:`https://en.wikipedia.org/wiki/Taps_(bugle_call)`,notes:[67,67,72,67,72,76,67,72,76,67,72,76,67,72,76,72,76,79,76,72,67,67,67,72]},{title:`Korobeiniki`,kind:`Melody`,level:`Medium`,tonic:9,mode:`minor`,source:`Wikipedia: Korobeiniki`,url:`https://en.wikipedia.org/wiki/Korobeiniki`,notes:[64,68,71,68,64,69,72,76,74,72,71,72,74,76,72,69,69,77,79,81,79,77,76,77,76,74,72,71,72,74,76,72,69,69]},{title:`Bebop dominant descent (G7)`,kind:`Lick`,level:`Medium`,tonic:7,mode:`mixolydian`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[79,78,77,76,74,72,71,69,67]},{title:`Enclosures around the C triad`,kind:`Lick`,level:`Medium`,tonic:0,mode:`major`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[62,59,60,65,63,64,69,66,67,64,60]},{title:`Guide tones of a ii-V-I (Dm7 G7 Cmaj7)`,kind:`Lick`,level:`Medium`,tonic:0,mode:`major`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[65,72,65,71,64,71,72]},{title:`ii-V-I with tritone substitute (Dm7 Db7 Cmaj7)`,kind:`Lick`,level:`Medium`,tonic:0,mode:`major`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[62,65,69,72,71,68,65,61,60,64,67,71,72]},{title:`Triad inversions, broken`,kind:`Lick`,level:`Medium`,tonic:0,mode:`major`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[60,64,67,64,67,72,67,72,76,72,67,64,60]},{title:`Altered dominant to minor (G7alt Cm)`,kind:`Lick`,level:`Medium`,tonic:0,mode:`minor`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[71,68,67,63,61,59,61,63,65,67,68,67,72]},{title:`Für Elise, opening (Beethoven)`,kind:`Melody`,level:`Hard`,tonic:9,mode:`minor`,source:`Wikipedia: Für Elise`,url:`https://en.wikipedia.org/wiki/Für_Elise`,notes:[76,75,76,75,76,71,74,72,69,60,64,69,71,64,68,71,72,64,76,75,76,75,76,71,74,72]},{title:`Keel Row`,kind:`Melody`,level:`Hard`,tonic:9,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[76,74,73,69,73,74,71,74,73,69,73,71,68,64,74,73,69,73,74,71,74,73,69,71,68,69,69,71,73,76,76,81,78,76,74,73,69,73,71,68,64,74,73,76,76,81,78,76,74,73,69,71,68,69]},{title:`Swallowtail`,kind:`Melody`,level:`Hard`,tonic:4,mode:`minor`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[64,66,67,64,64,71,64,64,67,64,64,71,69,67,66,62,62,69,62,62,74,73,74,69,67,66,67,64,64,71,64,64,67,64,64,71,73,74,73,74,69,67,66,67,64,64,64,71,71,73,74,76,78,76,78,76,74,71,71,73,74,76,78,76,74,71,74,71,73,74,76,78,76,78,76,74,71,74,73,74,69,67,66,67,64,64,64]},{title:`Turkey in the Straw`,kind:`Melody`,level:`Hard`,tonic:7,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[71,69,67,66,67,69,67,59,60,62,64,62,59,62,67,69,71,71,71,69,67,69,71,69,69,71,69,67,66,67,69,67,59,60,62,64,62,59,62,67,69,71,74,76,74,71,67,69,71,69,67,69,71,74,71,74,74,71,74,71,74,72,76,72,76,76,72,76,72,76,78,79,79,74,74,71,74,71,69,67,69,71,74,76,74,71,67,69,71,69,67]},{title:`Londonderry Air (Danny Boy tune)`,kind:`Melody`,level:`Hard`,tonic:3,mode:`major`,source:`Wikipedia: Londonderry Air`,url:`https://en.wikipedia.org/wiki/Londonderry_Air`,notes:[62,63,65,67,65,67,72,70,67,65,63,60,63,67,68,70,72,70,67,63,67,65,62,63,65,67,65,67,72,70,67,65,63,60,59,60,62,63,65,67,68,67,65,63,65,63,70,72,74,75,74,74,72,70,67,70,67,63,70,72,74,75,74,74,72,70,67,65,70,70,70,79,77,77,75,72,75,70,67,63,62,63,65,67,72,70,67,65,63,60,62,63]},{title:`Soldiers' Joy`,kind:`Melody`,level:`Hard`,tonic:2,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[66,67,69,66,62,66,69,66,62,66,69,74,74,73,71,69,66,62,66,69,66,62,66,67,64,64,66,67,69,66,62,66,69,66,62,66,69,74,74,79,78,81,78,74,76,79,76,73,76,74,74,74,76,78,78,74,78,81,79,78,76,76,73,76,79,78,76,78,78,74,78,81,79,78,76,74,73,71,69,74,76,78,74,78,74,78,81,79,78,76,73,76,73,76,79,78,76,78,81,78,74,76,79,76,73,76,74,74]},{title:`Morpeth Rant`,kind:`Melody`,level:`Hard`,tonic:2,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[69,74,69,67,66,62,66,69,71,67,71,74,73,69,73,76,78,78,74,79,78,76,74,73,76,76,69,74,69,67,66,62,66,69,71,67,71,74,73,69,73,76,78,78,74,79,78,76,74,69,74,74,78,76,74,78,81,78,74,78,81,78,79,78,76,78,79,76,78,79,78,76,74,73,74,76,79,78,76,78,79,78,78,74,78,81,78,74,78,81,78,79,78,76,78,79,76,78,79,78,76,74,73,76,81,79,78,74,74]},{title:`Fisher's Hornpipe`,kind:`Melody`,level:`Hard`,tonic:2,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[69,71,73,74,69,66,69,67,71,69,67,66,69,66,69,67,71,69,67,66,62,66,62,67,64,67,64,66,62,66,62,64,69,69,71,73,74,69,66,69,67,71,69,67,66,69,66,69,67,71,69,67,66,69,74,69,78,76,74,73,74,78,74,73,74,76,73,69,73,76,73,79,76,78,74,69,74,78,74,81,78,76,73,69,73,76,73,79,78,76,74,73,71,69,69,71,67,62,67,71,67,74,71,69,66,62,66,69,66,74,69,71,74,73,71,69,67,66,64,62,66,62]},{title:`Irish Washerwoman`,kind:`Melody`,level:`Hard`,tonic:7,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[74,72,71,67,67,62,67,67,71,67,71,74,72,71,72,69,69,64,69,69,72,69,72,76,74,72,71,67,67,62,67,67,71,67,71,74,72,71,72,71,72,69,74,72,71,67,67,67,79,79,74,79,79,74,79,79,74,79,83,81,79,78,74,78,78,74,78,78,74,78,81,79,78,76,79,79,74,79,79,72,79,79,71,79,71,72,71,72,69,74,72,71,67,67,67]},{title:`Harvest Home`,kind:`Melody`,level:`Hard`,tonic:2,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[69,66,62,69,66,69,62,69,66,69,74,76,78,76,74,73,71,69,76,69,78,69,79,69,78,69,76,74,73,71,69,67,66,64,62,69,66,69,62,69,66,69,74,76,78,76,74,73,71,69,76,69,78,69,79,76,73,76,74,78,74,73,74,76,69,69,69,69,78,69,69,69,69,79,69,69,69,69,78,69,69,69,69,76,69,78,69,79,69,78,69,76,78,76,74,73,71,69,71,69,67,66,64,62,69,66,69,62,69,66,69,74,76,78,76,74,73,71,69,76,69,78,69,79,76,73,76,74,78,74]},{title:`Sailor's Hornpipe`,kind:`Melody`,level:`Hard`,tonic:7,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[79,78,79,67,67,74,72,71,74,79,79,83,81,79,81,69,69,69,67,66,69,74,74,76,78,79,78,76,74,76,74,72,71,72,71,69,67,67,66,64,62,64,67,66,69,67,71,69,72,71,67,67,74,72,71,74,79,74,71,74,79,74,76,72,72,76,74,73,76,81,76,73,76,81,76,78,74,74,71,72,76,76,74,72,71,72,71,69,67,67,66,64,62,64,67,66,69,67,71,69,72,71,67,67]},{title:`Devil Among the Tailors`,kind:`Melody`,level:`Hard`,tonic:9,mode:`major`,source:`Nottingham Music Database (traditional)`,url:`https://github.com/jukedeck/nottingham-dataset`,notes:[76,80,81,76,80,81,76,80,81,76,81,78,76,74,73,74,78,71,78,74,78,71,78,74,78,83,81,80,76,78,80,81,76,80,81,76,80,81,76,81,78,76,74,73,74,76,78,74,76,73,71,69,64,68,69,76,74,73,76,69,76,73,76,69,76,73,76,81,80,78,76,74,73,74,78,71,78,74,78,71,78,74,78,83,81,80,78,76,74,73,76,69,76,73,76,69,76,73,76,81,80,78,76,74,73,74,76,78,74,76,73,71,69,64,68,69]},{title:`Diminished pattern (whole-half)`,kind:`Lick`,level:`Hard`,tonic:0,mode:`diminished`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[60,62,63,65,66,68,69,71,72,75,74,72,71,69,68,66,65,63,62,60]},{title:`ii-V-I with a flat nine (Dm7 G7b9 Cmaj7)`,kind:`Lick`,level:`Hard`,tonic:0,mode:`major`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[62,65,69,72,71,74,77,80,79,76,72]},{title:`Minor ii-V-i (Bm7b5 E7b9 Am)`,kind:`Lick`,level:`Hard`,tonic:9,mode:`minor`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[71,74,77,81,80,77,74,71,72,69,64,69]},{title:`Chromatic approach chain`,kind:`Lick`,level:`Hard`,tonic:0,mode:`major`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[63,64,66,67,71,72,75,76,73,74,71,72,68,69,66,67,64,60]},{title:`Blues riff with the flat third to third`,kind:`Lick`,level:`Hard`,tonic:0,mode:`blues`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[67,69,72,75,76,72,69,67,63,64,60]},{title:`1-2-3-5 cells in major thirds (B D G Bb Eb)`,kind:`Lick`,level:`Hard`,tonic:11,mode:`major`,source:`Practice pattern (standard jazz vocabulary, written for this app)`,url:``,notes:[59,61,63,66,62,64,66,69,67,69,71,74,70,72,74,77,75]}],xn=2,Sn=54,Cn=84,wn=130,Tn=700,En=45,Dn=`All`,On=e=>B(e).replace(/\d+$/,``);function kn(){let[e,t]=(0,b.useState)(`Easy`),[n,r]=(0,b.useState)(Dn),[i,a]=(0,b.useState)(bn[0].title),[o,s]=(0,b.useState)(0),[c,l]=(0,b.useState)(!0),[u,d]=(0,b.useState)(!0),[f,p]=(0,b.useState)(!0),[m,h]=(0,b.useState)(!0),[g,_]=(0,b.useState)(0),[v,y]=(0,b.useState)(!1),S=(0,b.useRef)({since:null,usedAttack:-1,movedAt:0}),C=(0,b.useRef)(null),w=(0,b.useMemo)(()=>bn.filter(t=>(e===Dn||t.level===e)&&(n===Dn||t.kind===n)),[e,n]),T=w.find(e=>e.title===i)??w[0],E=Math.min(...T.notes),D=Math.max(...T.notes),O=Sn-E,k=Cn-D,A=(0,b.useMemo)(()=>T.notes.map(e=>e+o-xn),[T,o]),ee=(0,b.useMemo)(()=>A.map(e=>sn(e).configuration),[A]),te=c?xn:0,ne=`${On(60+T.tonic+o-xn+te)} ${T.mode}`,re=g>=A.length,j=(e=0)=>{S.current={...S.current,since:null},_(e),y(!1)},ie=e=>{a(e.title),s(0),j()},ae=(e,n)=>{t(e),r(n);let i=t=>(e===Dn||t.level===e)&&(n===Dn||t.kind===n);i(T)||ie(bn.find(i))},oe=e=>ie(w[(w.indexOf(T)+e+w.length)%w.length]),M=()=>{let e=w.filter(e=>e!==T);e.length&&ie(e[Math.floor(Math.random()*e.length)])},N=e=>{s(t=>Math.max(O,Math.min(k,t+e))),j()},se=({nearest:e,cents:t,attack:n,time:r})=>{if(re)return;let i=S.current,a=e===A[g]&&Math.abs(t)<=En,o=g>0&&A[g]===A[g-1];if(!a){i.since=null,y(g>0?e!==A[g-1]:!0);return}y(!1),!(o&&n===i.usedAttack&&r-i.movedAt<Tn)&&(i.since??=r,!(r-i.since<wn)&&(S.current={since:null,usedAttack:n,movedAt:r},_(g+1)))};(0,b.useEffect)(()=>{g>0&&C.current?.scrollIntoView({block:`nearest`,behavior:`smooth`})},[g]);let ce=`glass-btn px-3 py-1.5 text-xs font-semibold text-slate-100 disabled:opacity-40`;return(0,x.jsxs)(`div`,{className:`space-y-4`,children:[(0,x.jsxs)(`section`,{className:`glass space-y-3 p-3`,children:[(0,x.jsxs)(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[[Dn,`Easy`,`Medium`,`Hard`].map(t=>(0,x.jsx)(`button`,{type:`button`,"aria-pressed":e===t,onClick:()=>ae(t,n),className:ce,children:t},t)),(0,x.jsxs)(`select`,{value:n,onChange:t=>ae(e,t.target.value),"aria-label":`Type`,className:`field px-2 py-1.5 text-xs`,children:[(0,x.jsx)(`option`,{value:Dn,children:`Melodies and licks`}),(0,x.jsx)(`option`,{value:`Melody`,children:`Melodies`}),(0,x.jsx)(`option`,{value:`Lick`,children:`Licks`})]})]}),(0,x.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:()=>oe(-1),className:ce,"aria-label":`Previous`,children:`‹`}),(0,x.jsx)(`select`,{value:T.title,onChange:e=>ie(w.find(t=>t.title===e.target.value)),"aria-label":`Melody`,className:`field min-w-0 flex-1 px-3 py-2 text-sm`,children:w.map(e=>(0,x.jsx)(`option`,{value:e.title,children:e.title},e.title))}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>oe(1),className:ce,"aria-label":`Next`,children:`›`}),(0,x.jsx)(`button`,{type:`button`,onClick:M,className:ce,children:`Random`})]}),(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-2`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:()=>N(-12),disabled:o-12<O,className:ce,children:`−8va`}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>N(-1),disabled:o<=O,className:ce,"aria-label":`Down a semitone`,children:`−1`}),(0,x.jsxs)(`button`,{type:`button`,onClick:()=>{s(0),j()},className:`${ce} min-w-32`,title:`Back to the original key`,children:[ne,o!==0&&` (${o>0?`+`:``}${o})`]}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>N(1),disabled:o>=k,className:ce,"aria-label":`Up a semitone`,children:`+1`}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>N(12),disabled:o+12>k,className:ce,children:`+8va`})]}),(0,x.jsxs)(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:()=>l(e=>!e),className:ce,children:c?`Pitch: Bb trumpet`:`Pitch: concert`}),(0,x.jsxs)(`button`,{type:`button`,onClick:()=>d(e=>!e),className:ce,children:[`Names `,u?`ON`:`OFF`]}),(0,x.jsxs)(`button`,{type:`button`,onClick:()=>p(e=>!e),className:ce,children:[`Slides `,f?`ON`:`OFF`]}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>h(e=>!e),className:ce,children:m?`Feedback: wrong notes too`:`Feedback: only correct`}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>j(),className:ce,children:`Restart`})]})]}),(0,x.jsx)(`div`,{className:`sticky top-20 z-30`,children:(0,x.jsx)(Lt,{formatNote:B,noteOffset:te,targetMidi:re?null:A[g],onlyTarget:!m,onPitch:se})}),(0,x.jsxs)(`section`,{className:`glass p-3`,children:[(0,x.jsx)(`p`,{className:`mb-3 text-center text-sm ${re?`font-semibold text-emerald-300`:`text-slate-400`}`,"aria-live":`polite`,children:re?`Finished! Restart, or try another key.`:`Note ${g+1} of ${A.length}. Tap a note to start from it.`}),(0,x.jsx)(`div`,{className:`grid grid-cols-4 gap-1.5 sm:grid-cols-6 lg:grid-cols-8`,children:ee.map((e,t)=>{let n=t===g;return(0,x.jsxs)(`button`,{type:`button`,ref:n?C:null,onClick:()=>j(t),"aria-current":n?`step`:void 0,className:[`scroll-mt-40 scroll-mb-24 rounded-xl border px-1 py-2 text-center leading-tight transition-colors`,t<g?`border-emerald-300/40 bg-emerald-400/20`:n&&v&&m?`border-red-300 bg-red-500/25`:n?`border-amber-200 bg-amber-300/20`:`border-white/10 bg-slate-950/40`].join(` `),children:[u&&(0,x.jsx)(`span`,{className:`block text-base font-bold text-white`,children:B(A[t]+te)}),(0,x.jsx)(`span`,{className:`block whitespace-pre text-sm font-semibold text-cyan-200`,children:`P${e.partial} ${gn(e.valves)}`}),f&&(0,x.jsx)(`span`,{className:`block text-[10px] text-amber-200`,children:e.pump1||e.pump3?cn(e):` `})]},t)})}),(0,x.jsxs)(`p`,{className:`mt-3 text-center text-xs text-slate-500`,children:[T.level,` · `,T.kind,` ·`,` `,T.url?(0,x.jsx)(`a`,{href:T.url,target:`_blank`,rel:`noreferrer`,className:`underline`,children:T.source}):T.source]})]})]})}var An=new Set([1,3,6,8,10]);function jn({targetMidi:e,producedMidi:t,showProducedNote:n,bbNotation:r,result:i}){let a=(0,b.useRef)(null),o=r?2:0,s=zt+o-1,c=Bt+o+1,l=Array.from({length:c-s+1},(e,t)=>s+t),u=l.filter(e=>!An.has(e%12)),d=e+o,f=d>=s&&d<=c;return(0,b.useEffect)(()=>{let e=a.current;if(!e)return;let t=u.filter(e=>e<d).length;e.scrollTo({left:Math.max(0,t*32-e.clientWidth/2),behavior:`smooth`})},[d]),(0,x.jsx)(`div`,{ref:a,className:`mb-5 overflow-x-auto overscroll-x-contain glass p-3`,children:(0,x.jsxs)(`div`,{className:`relative mx-auto h-24 min-w-fit`,style:{width:`${u.length*32}px`},children:[(0,x.jsx)(`div`,{className:`absolute inset-x-0 bottom-0 flex h-20`,children:u.map(e=>(0,x.jsx)(`div`,{className:[`relative h-full w-8 shrink-0 border-r border-slate-500/70`,e===d&&f?`z-[2] border-2 border-emerald-200 bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.9)]`:`bg-slate-100`].join(` `),children:e%12==0&&(0,x.jsxs)(`span`,{className:`absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] text-slate-600`,children:[`C`,Math.floor(e/12)-1]})},e))}),l.filter(e=>An.has(e%12)).map(e=>{let t=u.filter(t=>t<e).length;return(0,x.jsx)(`div`,{className:[`absolute top-0 z-10 h-12 w-5 -translate-x-1/2 rounded-b border border-slate-950`,e===d?`z-20 border-2 border-emerald-200 bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.9)]`:`bg-slate-900`].join(` `),style:{left:`${t*32}px`}},e)}),n&&(0,x.jsx)(`span`,{className:[`absolute bottom-[-3px] z-20 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-slate-950`,`transition-[left] duration-300 ease-out`,i?i.quality===`wrong`?`bg-red-400`:`bg-amber-300`:`bg-cyan-300`].join(` `),style:{left:`${(e=>{let t=u.reduce((t,n,r)=>n<=e?r:t,0),n=u[t],r=u[t+1]??n,i=r===n?0:(e-n)/(r-n);return Math.max(4,Math.min(u.length*32-4,(t+i)*32+16))})(t)}px`},title:`Produced pitch`})]})})}var Mn=[{id:`low`,label:`Low to middle`,low:52,high:65},{id:`staff`,label:`Staff`,low:58,high:72},{id:`full`,label:`Full range`,low:52,high:82}],Nn=350,Pn=40;function Fn(e,t){let{low:n,high:r}=Mn.find(t=>t.id===e),i=un().filter(e=>e>=n&&e<=r&&e!==t);return i[Math.floor(Math.random()*i.length)]}function In(){let[e,t]=(0,b.useState)(`staff`),[n,r]=(0,b.useState)(()=>Fn(`staff`,null)),[i,a]=(0,b.useState)(!0),[o,s]=(0,b.useState)(!0),[c,l]=(0,b.useState)(!0),[u,d]=(0,b.useState)(!1),[f,p]=(0,b.useState)(!1),[m,h]=(0,b.useState)(null),[g,_]=(0,b.useState)(null),v=(0,b.useRef)({since:null,solvedAt:null}),y=i?2:0,C=sn(n).configuration,w=(t=e)=>{r(Fn(t,n)),_(null),h(null),d(!1),v.current={since:null,solvedAt:null}},T=({nearest:e,exact:t,cents:r,time:i})=>{let a=v.current;if(h({nearest:e,exact:t,cents:r}),a.solvedAt!==null){c&&i-a.solvedAt>900&&w();return}if(e!==n||Math.abs(r)>Pn){a.since=null;return}if(a.since??=i,i-a.since>=Nn&&(a.solvedAt=i,_(r),c)){let e=a;setTimeout(()=>{v.current===e&&w()},1500)}},E=m!==null&&m.nearest===n,D=m!==null&&(o||E),O=`Play this note`;return g===null?m&&o&&!E?O=`${B(m.nearest+y)} is too ${m.nearest>n?`high`:`low`}`:E&&(O=`Hold it`):O=`Correct (${g>=0?`+`:``}${g.toFixed(0)} cents)`,(0,x.jsxs)(`div`,{className:`space-y-4`,children:[(0,x.jsx)(Lt,{formatNote:B,noteOffset:y,targetMidi:n,onlyTarget:!o,onPitch:T}),(0,x.jsxs)(`section`,{className:`glass p-5 text-center`,children:[(0,x.jsx)(`p`,{className:`text-5xl font-bold text-white`,children:B(n+y)}),(0,x.jsx)(`p`,{className:`mb-4 mt-2 text-base font-semibold ${g===null?m&&o&&!E?`text-red-300`:`text-slate-300`:`text-emerald-300`}`,"aria-live":`polite`,children:O}),(0,x.jsx)(jn,{targetMidi:n,producedMidi:(m?.exact??n)+y,showProducedNote:D,bbNotation:i,result:{quality:E?`optimal`:`wrong`}}),u?(0,x.jsxs)(`p`,{className:`text-lg font-semibold text-cyan-200`,children:[`P${C.partial}  ${gn(C.valves)}`,(0,x.jsxs)(`span`,{className:`ml-3 text-sm text-amber-200`,children:[`Slides: `,cn(C)]})]}):(0,x.jsx)(`button`,{type:`button`,onClick:()=>d(!0),className:`glass-btn px-4 py-2 text-sm text-slate-100`,children:`Show fingering`})]}),(0,x.jsx)(qe,{onControls:()=>p(!0),onNew:()=>w(),newLabel:`Next note`}),(0,x.jsx)(S,{open:f,onClose:()=>p(!1),title:`Controls`,children:(0,x.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,x.jsxs)(`button`,{type:`button`,onClick:()=>s(e=>!e),className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:[`Feedback: `,o?`show wrong notes`:`only when correct`]}),(0,x.jsxs)(`button`,{type:`button`,onClick:()=>l(e=>!e),className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:[`Next note: `,c?`automatic`:`manual`]}),(0,x.jsxs)(`button`,{type:`button`,onClick:()=>a(e=>!e),className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:[`Pitch: `,i?`Bb trumpet`:`concert`]}),(0,x.jsx)(`div`,{className:`grid grid-cols-3 gap-2`,children:Mn.map(n=>(0,x.jsx)(`button`,{type:`button`,"aria-pressed":e===n.id,onClick:()=>{t(n.id),w(n.id)},className:`glass-btn px-2 py-3 text-sm font-semibold text-slate-100`,children:n.label},n.id))})]})})]})}var Ln=[`Semitones`,`Named`],Rn={1:`minor 2nd`,2:`major 2nd`,3:`minor 3rd`,4:`major 3rd`,5:`perfect 4th`,6:`tritone`,7:`perfect 5th`,8:`minor 6th`,9:`major 6th`,10:`minor 7th`,11:`major 7th`,12:`octave`},zn=null;function Bn(){if(!zn){zn=new Map;for(let e of un()){let t=sn(e);t&&zn.set(e,t.configuration)}}return zn}function Vn(e,t){if(t===`Semitones`)return`${e>0?`+`:`-`}${Math.abs(e)}`;let n=Rn[Math.abs(e)];return`${/^[aeiou]/.test(n)?`an`:`a`} ${n} ${e>0?`above`:`below`}`}var Hn=e=>e[Math.floor(Math.random()*e.length)];function Un(e,t=new Set(un())){let n=[];for(let r=-12;r<=12;r+=1)r!==0&&t.has(e+r)&&n.push(r);return n}function Wn(){let e=new Set(un()),[t,n]=Hn([...Bn().entries()].filter(([t])=>Un(t,e).length>0)),r=Hn(Un(t,e));return{startMidi:t,startConfiguration:n,semitones:r,targetMidi:t+r}}var Gn={Semitones:`semitones from the current note (+ up, - down)`,Named:`above or below the current note`};function Kn(){let[e,t]=(0,b.useState)(()=>Wn()),[n,r]=(0,b.useState)(`Semitones`),[i,a]=(0,b.useState)(!1),[o,s]=(0,b.useState)(!1),[c,l]=(0,b.useState)(1),[u,d]=(0,b.useState)([]),[f,p]=(0,b.useState)(0),[m,h]=(0,b.useState)(0),[g,_]=(0,b.useState)(null),v=Vn(e.semitones,n),y=B(e.startMidi),C=B(e.targetMidi),w=e=>{d(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e].sort((e,t)=>e-t))},T=()=>{t(Wn()),_(null),l(1),d([]),p(0),h(0)},E=()=>{let t={partial:c,valves:u,pump1:f,pump3:m},n=tn(t,e.targetMidi);_({...n,configuration:t,possibleSolution:sn(e.targetMidi)})},D=g?g.quality===`wrong`?`bg-red-500/15 text-red-200`:g.quality===`optimal`?`bg-emerald-500/15 text-emerald-200`:`bg-yellow-500/15 text-yellow-200`:``;return(0,x.jsxs)(`div`,{className:`space-y-4`,children:[(0,x.jsx)(Lt,{formatNote:B}),(0,x.jsxs)(`section`,{className:`glass p-5 text-center shadow-xl`,children:[(0,x.jsx)(`p`,{className:`text-xs uppercase tracking-[0.25em] text-cyan-300`,children:`Current note`}),(0,x.jsx)(_n,{configuration:e.startConfiguration,className:`mt-2 text-2xl font-bold leading-snug text-cyan-100`}),i&&(0,x.jsxs)(`p`,{className:`mt-1 text-sm text-slate-300`,children:[`Sounds like `,y]})]}),(0,x.jsxs)(`section`,{className:`glass p-5 text-center`,children:[(0,x.jsx)(`p`,{className:`text-xs uppercase tracking-[0.25em] text-amber-200`,children:`Play`}),(0,x.jsx)(`p`,{className:`mt-2 text-3xl font-bold text-white`,children:v}),(0,x.jsx)(`p`,{className:`mt-1 text-sm text-slate-400`,children:Gn[n]})]}),g&&(0,x.jsxs)(`section`,{className:`rounded-2xl px-5 py-4 text-center text-sm ${D}`,children:[(0,x.jsx)(`p`,{children:vn(g)}),(0,x.jsxs)(`p`,{className:`mt-2 text-xs opacity-80`,children:[y,` `,v,` = `,C]}),g.possibleSolution&&(0,x.jsxs)(`p`,{className:`mt-1 text-xs opacity-80`,children:[`Target fingering: P`,g.possibleSolution.configuration.partial,` `,`· `,g.possibleSolution.configuration.valves.length?g.possibleSolution.configuration.valves.join(`+`):`open`,` `,`· slides `,cn(g.possibleSolution.configuration)]})]}),(0,x.jsx)(yn,{partial:c,setPartial:l,valves:u,onToggleValve:w,pump1:f,setPump1:p,pump3:m,setPump3:h}),(0,x.jsx)(qe,{onControls:()=>s(!0),onSubmit:E,onNew:T}),(0,x.jsxs)(S,{open:o,onClose:()=>s(!1),title:`Controls`,children:[(0,x.jsx)(`p`,{className:`mb-2 text-xs uppercase tracking-[0.2em] text-slate-400`,children:`Task format`}),(0,x.jsx)(`div`,{className:`mb-6 grid grid-cols-2 gap-2`,children:Ln.map(e=>(0,x.jsx)(`button`,{type:`button`,onClick:()=>r(e),"aria-pressed":n===e,className:`rounded-xl border px-4 py-3 text-sm font-semibold transition ${n===e?`glass-btn is-on text-white`:`glass-btn text-slate-200`}`,children:e},e))}),(0,x.jsxs)(`button`,{type:`button`,onClick:()=>a(e=>!e),className:`w-full glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:[i?`Hide`:`Show`,` current note name`]})]})]})}var qn=new Set([1,3,6,8,10]);function Jn(e=null,t=null,n=!1){let r=e!==null&&Math.random()<.5,i=dn(e,r?t??Math.floor(Math.random()*15)-7:null);return{targetMidi:i,previousMidi:e,offset:r?i-e:null,prompt:pn(i,n)}}function Yn({valves:e,pump1:t,pump3:n,partial:r,bbNotation:i,producedPreview:a,scale:o,onScaleChange:s}){let c=o===`cents`?360:460,l=o===`cents`?{left:156,right:24,top:12,bottom:34}:{left:156,right:24,top:18,bottom:42},u=Array.from({length:8},(r,i)=>{let a=i+1;return{partial:a,...$t({partial:a,valves:e,pump1:t,pump3:n})}}),d=Math.floor(Math.min(zt,...u.map(e=>e.exactMidi))),f=Math.ceil(Math.max(...u.map(e=>e.exactMidi))),p=(c-l.top-l.bottom)/(f-d+1),m=e=>l.left+(e-1)/7*(900-l.left-l.right),h=e=>o===`keyboard`?l.top+(f+.5-e)*p:l.top+(1-(e- -50)/100)*(c-l.top-l.bottom),g=a.exactMidi,_=Array.from({length:f-d+1},(e,t)=>f-t),v=e=>qn.has(e%12),y=o===`keyboard`?_:[-50,-25,0,25,50],b=e=>B(i?e.nearestMidi+2:e.nearestMidi),S={transition:`cy 350ms ease, y 350ms ease, y1 350ms ease, y2 350ms ease`};return(0,x.jsxs)(`section`,{className:`glass p-5 shadow-xl`,children:[(0,x.jsx)(`div`,{className:`mb-3 flex flex-wrap items-baseline justify-end gap-2`,children:(0,x.jsx)(`div`,{className:`flex flex-wrap items-center justify-end`,children:(0,x.jsxs)(`button`,{type:`button`,onClick:()=>s(o===`keyboard`?`cents`:`keyboard`),"aria-pressed":o===`cents`,className:`glass-btn px-3 py-1.5 text-xs font-semibold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/20`,children:[`Y axis: `,o===`keyboard`?`keyboard`:`cents`]})})}),(0,x.jsx)(`div`,{className:`overflow-x-auto`,children:(0,x.jsxs)(`svg`,{viewBox:`0 0 900 ${c}`,className:`mx-auto min-w-[560px] w-full md:min-w-[620px]`,role:`img`,"aria-label":`Trumpet register graph`,children:[(0,x.jsx)(`rect`,{x:l.left,y:l.top,width:900-l.left-l.right,height:c-l.top-l.bottom,fill:`rgba(15,23,42,.7)`,rx:`12`}),o===`keyboard`?(0,x.jsx)(`g`,{"aria-label":`Chromatic keyboard`,children:_.map(e=>{let t=l.top+(f-e)*p,n=v(e);return(0,x.jsxs)(`g`,{children:[(0,x.jsx)(`rect`,{x:l.left-128,y:t,width:n?81.92:128,height:p,fill:n?`#1e293b`:`#f8fafc`,stroke:`#64748b`,strokeWidth:`0.6`}),(0,x.jsx)(`text`,{x:l.left-128+(n?81.92:128)-5,y:t+p*.72,textAnchor:`end`,fill:n?`#e2e8f0`:`#334155`,fontSize:`14`,children:B(e)})]},e)})}):(0,x.jsx)(`g`,{"aria-label":`Cents deviation axis`,children:y.map(e=>(0,x.jsxs)(`g`,{children:[(0,x.jsx)(`line`,{x1:l.left,x2:900-l.right,y1:h(e),y2:h(e),stroke:e===0?`#f8fafc`:`rgba(148,163,184,.3)`,strokeWidth:e===0?2:1}),(0,x.jsxs)(`text`,{x:l.left-12,y:h(e)+4,textAnchor:`end`,fill:`#cbd5e1`,fontSize:`18`,children:[e>0?`+${e}`:e,`¢`]})]},e))}),o===`keyboard`&&u.map(e=>(0,x.jsx)(`line`,{x1:l.left,x2:900-l.right,y1:h(e.exactMidi),y2:h(e.exactMidi),stroke:e.partial===r?`#67e8f9`:`#22d3ee`,strokeWidth:e.partial===r?2:1.5,strokeOpacity:e.partial===r?.8:.25,style:S},`guide-${e.partial}`)),u.map(e=>(0,x.jsxs)(`g`,{children:[(0,x.jsx)(`circle`,{cx:m(e.partial),cy:h(o===`keyboard`?e.exactMidi:e.centsFromTarget),r:e.partial===r?11:8,fill:e.partial===r?`#67e8f9`:`#22d3ee`,fillOpacity:e.partial===r?1:.34,stroke:e.partial===r?`#ecfeff`:`none`,strokeWidth:`2`,style:S}),(0,x.jsx)(`text`,{x:m(e.partial),y:Math.max(l.top+12,h(o===`keyboard`?e.exactMidi:e.centsFromTarget)-15),textAnchor:`middle`,fill:e.partial===r?`#ecfeff`:`#a5f3fc`,fontSize:`17`,style:S,children:b(e)}),(0,x.jsx)(`text`,{x:m(e.partial),y:c-l.bottom+25,textAnchor:`middle`,fill:`#cbd5e1`,fontSize:`19`,children:e.partial})]},e.partial)),(0,x.jsx)(`line`,{x1:m(r),x2:m(r),y1:h(o===`keyboard`?g:a.centsFromTarget),y2:c-l.bottom,stroke:`#67e8f9`,strokeDasharray:`4 4`,opacity:`.7`,style:S})]})}),(0,x.jsxs)(`div`,{className:`flex justify-between px-2 text-xs uppercase tracking-wider text-slate-400`,children:[(0,x.jsx)(`span`,{children:o===`keyboard`?`Keyboard pitch range`:`Distance from closest note (cents)`}),(0,x.jsx)(`span`,{children:`Partial / register`})]})]})}var Xn={major:[0,2,4,7,9],minor:[0,3,5,7,10]},Zn={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10]},Qn=[`I`,`bII`,`II`,`bIII`,`III`,`IV`,`bV`,`V`,`bVI`,`VI`,`bVII`,`VII`];function $n(){let[e,t]=(0,b.useState)(`C`),[n,r]=(0,b.useState)(`major`),[i,a]=(0,b.useState)(1),[o,s]=(0,b.useState)(8),[c,l]=(0,b.useState)(!1),[u,d]=(0,b.useState)(!0),[f,p]=(0,b.useState)(!1),[m,h]=(0,b.useState)(!1),[g,_]=(0,b.useState)(new Set),v=(0,b.useMemo)(()=>{let t=P(`${e}4`),r=new Set(Zn[n].map(e=>(t+e)%12)),i=[];for(let e=zt;e<=Bt;e+=1)r.has(e%12)&&i.push({degree:Zn[n].findIndex(n=>(t+n)%12==e%12)+1,midi:e});return i},[e,n]),y=(0,b.useMemo)(()=>v.map(t=>{let n=on(t.midi,i,o),r=((t.midi-P(`${e}4`))%12+12)%12;return{...t,degreeLabel:Qn[r],configurations:n,primary:n[0]??null,alternative:n[1]??null}}).filter(e=>e.configurations.length>0),[v,e,i,o]),S=e=>{let t=Number(e);a(Math.min(t,o))},C=e=>{let t=Number(e);s(Math.max(t,i))};return(0,x.jsxs)(`section`,{className:`space-y-3 glass p-3 shadow-xl`,children:[(0,x.jsx)(Lt,{formatNote:B,noteOffset:m?2:0}),(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-2`,children:[(0,x.jsx)(`select`,{value:e,onChange:e=>t(e.target.value),className:`glass-btn px-2 py-1.5 text-sm text-cyan-100`,"aria-label":`Scale fundamental`,children:M.map(e=>(0,x.jsx)(`option`,{children:e},e))}),(0,x.jsxs)(`select`,{value:n,onChange:e=>r(e.target.value),className:`glass-btn px-2 py-1.5 text-sm text-cyan-100`,"aria-label":`Scale quality`,children:[(0,x.jsx)(`option`,{value:`major`,children:`Major`}),(0,x.jsx)(`option`,{value:`minor`,children:`Minor`})]}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>l(e=>!e),className:`glass-btn px-2 py-1.5 text-xs text-cyan-100`,children:c?`Show notes`:`Show degrees`}),(0,x.jsxs)(`button`,{type:`button`,onClick:()=>d(e=>!e),className:`glass-btn px-2 py-1.5 text-xs text-cyan-100`,children:[`Slides `,u?`ON`:`OFF`]}),(0,x.jsxs)(`button`,{type:`button`,onClick:()=>p(e=>!e),"aria-pressed":f,className:`glass-btn px-2 py-1.5 text-xs text-amber-100`,children:[`Pentatonic `,f?`ON`:`OFF`]}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>h(e=>!e),className:`glass-btn px-2 py-1.5 text-xs text-cyan-100`,children:m?`Pitch: Bb trumpet`:`Pitch: concert`})]}),(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300`,children:[(0,x.jsxs)(`label`,{children:[`Partial min `,(0,x.jsx)(`input`,{type:`range`,min:`1`,max:o,value:i,onChange:e=>S(e.target.value),className:`mx-1 align-middle accent-cyan-300`}),i]}),(0,x.jsxs)(`label`,{children:[`max `,(0,x.jsx)(`input`,{type:`range`,min:i,max:8,value:o,onChange:e=>C(e.target.value),className:`mx-1 align-middle accent-cyan-300`}),o]})]}),(0,x.jsx)(`div`,{className:`grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4`,children:y.map(t=>{let r=g.has(t.midi)&&t.alternative?t.alternative:t.primary,i=Xn[n].includes(((t.midi-P(`${e}4`))%12+12)%12),a=t.midi+(m?2:0);return(0,x.jsxs)(`div`,{className:`relative min-h-[104px] glass-inset p-3 text-sm text-slate-200 ${f&&i?`outline outline-2 -outline-offset-4 outline-dashed outline-amber-300`:``}`,children:[t.alternative&&(0,x.jsx)(`button`,{type:`button`,onClick:()=>_(e=>{let n=new Set(e);return n.has(t.midi)?n.delete(t.midi):n.add(t.midi),n}),className:`absolute right-1 top-1 flex h-9 w-9 items-center justify-center glass-btn text-base font-semibold text-cyan-200`,"aria-label":`Toggle alternative for ${B(a)}`,children:g.has(t.midi)?`A`:`+`}),(0,x.jsx)(`div`,{className:`text-center text-2xl font-bold leading-tight text-white`,children:c?`${t.degreeLabel}${Math.floor(a/12)-1}`:B(a)}),(0,x.jsx)(`div`,{className:`mt-2 text-center text-xl font-semibold leading-tight text-cyan-200`,children:`P${r.configuration.partial}  ${gn(r.configuration.valves)}`}),u&&r&&(0,x.jsxs)(`div`,{className:`mt-1 text-center text-base font-medium leading-tight text-amber-200`,children:[`Slides: `,cn(r.configuration)]})]},t.midi)})})]})}function er({mode:e=`Register & Intonation`}){let[t,n]=(0,b.useState)(!1),[r,i]=(0,b.useState)(()=>Jn()),[a,o]=(0,b.useState)(1),[s,c]=(0,b.useState)([]),[l,u]=(0,b.useState)(0),[d,f]=(0,b.useState)(0),[p,m]=(0,b.useState)(`keyboard`),[h,g]=(0,b.useState)(null),[_,v]=(0,b.useState)(!1),[y,C]=(0,b.useState)(!1),[w,T]=(0,b.useState)(`fingering`),E=$t({partial:a,valves:s,pump1:l,pump3:d}),D=e===`Register Graph`,O=e===`Scale Fingering Chart`,k=B(t?fn(E.nearestMidi):E.nearestMidi),A=t?`written for Bb trumpet`:`concert pitch`,ee=()=>{i(Jn(r.targetMidi,null,t)),g(null),o(1),c([]),u(0),f(0)},te=e=>{c(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e].sort((e,t)=>e-t))},ne=()=>{let e=tn({partial:a,valves:s,pump1:l,pump3:d},r.targetMidi);g({...e,configuration:{partial:a,valves:s,pump1:l,pump3:d},possibleSolution:sn(r.targetMidi)}),v(!0)};if(e===`Interval Shift`)return(0,x.jsx)(Kn,{});if(e===`Melodies`)return(0,x.jsx)(kn,{});let re=!O&&!D,j=re&&(0,x.jsx)(`div`,{className:`grid grid-cols-2 gap-2`,children:[[`fingering`,`Set the fingering`],[`play`,`Play the note`]].map(([e,t])=>(0,x.jsx)(`button`,{type:`button`,onClick:()=>T(e),"aria-pressed":w===e,className:`glass-btn px-3 py-2.5 text-sm font-semibold text-slate-100`,children:t},e))});return re&&w===`play`?(0,x.jsxs)(`div`,{className:`space-y-4`,children:[j,(0,x.jsx)(In,{})]}):(0,x.jsxs)(`div`,{className:`space-y-6`,children:[j,!O&&(0,x.jsx)(Lt,{formatNote:B,noteOffset:t?2:0,targetMidi:D?E.nearestMidi:r.targetMidi}),O?(0,x.jsx)($n,{}):D?(0,x.jsx)(Yn,{valves:s,pump1:l,pump3:d,partial:a,bbNotation:t,producedPreview:E,scale:p,onScaleChange:m}):(0,x.jsx)(`section`,{className:`glass p-5`,children:(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`div`,{className:`mb-3 flex flex-wrap items-center justify-center gap-6`,children:[(0,x.jsx)(`p`,{className:`text-center text-3xl font-bold text-white`,children:pn(r.targetMidi,t)}),_&&(0,x.jsxs)(`p`,{className:[`text-center text-3xl font-bold`,h?h.quality===`wrong`?`text-red-300`:`text-amber-300`:`text-cyan-200`].join(` `),children:[k,` `,E.centsFromTarget>=0?`+`:``,E.centsFromTarget.toFixed(1),` cents`]})]}),(0,x.jsx)(jn,{targetMidi:r.targetMidi,producedMidi:E.exactMidi+(t?2:0),showProducedNote:_,bbNotation:t,result:h}),h&&(0,x.jsxs)(`div`,{className:[`mt-4 rounded-xl px-4 py-3 text-center text-sm`,h.quality===`wrong`?`bg-red-500/15 text-red-200`:h.quality===`optimal`?`bg-emerald-500/15 text-emerald-200`:`bg-yellow-500/15 text-yellow-200`].join(` `),children:[(0,x.jsx)(`p`,{children:vn(h,t?2:0)}),(0,x.jsxs)(`p`,{className:`mt-1 text-xs opacity-80`,children:[`Displayed in `,A,`; nearest note: `,B(t?fn(h.nearestMidi):h.nearestMidi),`.`]})]}),h?.possibleSolution&&(0,x.jsxs)(`p`,{className:`mt-3 text-center text-sm text-amber-200`,children:[`Possible: `,ln(h.possibleSolution.configuration),` `,`· `,h.possibleSolution.distanceCents.toFixed(1),` cents`]})]})}),!O&&(0,x.jsx)(yn,{partial:a,setPartial:o,valves:s,onToggleValve:te,pump1:l,setPump1:u,pump3:d,setPump3:f}),!O&&(0,x.jsx)(qe,{onControls:()=>C(!0),onSubmit:D?null:ne,onNew:D?null:ee}),!O&&(0,x.jsx)(S,{open:y,onClose:()=>C(!1),title:`Controls`,children:(0,x.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,x.jsxs)(`button`,{type:`button`,onClick:()=>n(e=>!e),className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:[`Pitch: `,t?`Bb trumpet`:`concert`]}),!D&&(0,x.jsx)(`button`,{type:`button`,onClick:()=>v(e=>!e),className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:_?`Hide note`:`Show note`})]})})]})}var tr={c:0,d:2,e:4,f:5,g:7,a:9,b:11},nr={"#":1,"♯":1,sharp:1,b:-1,"♭":-1,flat:-1};function rr(e){if(typeof e!=`string`)return null;let t=e.trim().toLowerCase().replace(/\s+/g,``),n=/^([a-g])(#|♯|♭|b|sharp|flat)?$/.exec(t);if(!n)return null;let r=n[2]?nr[n[2]]:0;return(tr[n[1]]+r+12)%12}function ir(e){return M[(e%12+12)%12]}function ar(e){if(typeof e!=`string`)return null;let t=e.trim().toLowerCase(),n=/^(.+?)\s*(major|minor|maj|min|m)?$/.exec(t);if(!n)return null;let r=rr(n[1]);if(r===null)return null;let i=n[2];return{pitchClass:r,type:i===`minor`||i===`min`||i===`m`?`minor`:`major`}}var or={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10]};function sr(e,t){return or[t].map(t=>(e+t)%12)}var cr=M.flatMap((e,t)=>[`major`,`minor`].map(n=>({name:`${e} ${n}`,root:t,type:n,pitchClasses:sr(t,n)})));function lr(e){let t=[...new Set(e)];if(t.length<6)return null;let n=null;for(let e of cr){let r=new Set(e.pitchClasses),i=t.filter(e=>!r.has(e)).length,a=e.pitchClasses.filter(e=>!t.includes(e)).length;if(i>1||a>1)continue;let o=i*10+a;(!n||o<n.score)&&(n={...e,extra:i,missing:a,score:o})}return n}var ur=new Set([1,3,6,8,10]),dr={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10]},fr=48,pr=32,mr=[[0,`Unison`],[1,`m2`],[2,`M2`],[3,`m3`],[4,`M3`],[5,`P4`],[6,`Tritone`],[7,`P5`],[8,`m6`],[9,`M6`],[10,`m7`],[11,`M7`],[12,`Octave`]],hr=[[`major`,`Major`],[`minor`,`Minor`],[`aug`,`Augmented`],[`dim`,`Diminished`],[`7`,`Dominant 7`],[`maj7`,`Major 7`],[`m7`,`Minor 7`],[`9`,`Dominant 9`],[`maj9`,`Major 9`],[`m9`,`Minor 9`],[`11`,`Dominant 11`]];function gr(e){return e[Math.floor(Math.random()*e.length)]}function _r(e,t){let n=F(e);return dr[t].map(e=>(n+e)%12)}function vr(e,t){let n=t.filter(t=>!e.includes(t)),r=e.filter(e=>!t.includes(e)),i=[];return n.length&&i.push(`Missing: ${n.map(me).join(`, `)}.`),r.length&&i.push(`Extra: ${r.map(me).join(`, `)}.`),i.join(` `)}function yr(e){return mr.find(([t])=>t===e)?.[1]??`${e} semitones`}function br(e,t,n=0){let r=P(`${e}4`),i=he(`${e}4`,t).map(e=>P(e)-r);return i.map((e,t)=>i[(t+n)%i.length]+(t<n?12:0)).map(e=>r+e)}function xr(e){let t=gr(M);if(e===`Recognize Chord`||e===`Build Chord`){let[e]=gr(hr);return{root:t,quality:e,voicing:br(t,e),highlightedMidi:P(`${t}4`)}}if(e===`Recognize Interval`||e===`Build Interval`){let[e]=gr(mr.slice(1)),n=P(`${t}4`);return{root:t,semitones:e,voicing:[n,n+e],highlightedMidi:n}}if(e===`Chord Inversions`){let[e]=gr([hr[0],hr[1],hr[2]]),n=Math.floor(Math.random()*3);return{root:t,quality:e,inversion:n,voicing:br(t,e,n),highlightedMidi:P(`${t}4`)}}return{root:t,type:gr([`major`,`minor`]),highlightedMidi:fr+Math.floor(Math.random()*36)}}function Sr({highlightedKeys:e,selectedKeys:t,answerState:n,onToggle:r,revealNames:i,missedKeys:a,focusMidi:o,resetKey:s,scaleCheck:c=null}){let l=(0,b.useRef)(null),u=Array.from({length:36},(e,t)=>fr+t),d=u.filter(e=>!ur.has(e%12)),f=new Map(d.map((e,t)=>[e,t]));(0,b.useEffect)(()=>{let e=l.current;if(!e||o==null)return;let t=(f.get(o)??f.get(o-1)??0)*pr+pr/2;e.scrollTo({left:Math.max(0,t-e.clientWidth/2),behavior:`smooth`})},[o,s]);let p=e=>n===`submitted`?c?c.has(e%12)?`!bg-sky-400`:`!bg-red-400`:`!bg-emerald-300`:`!bg-cyan-300`,m=(n,r=!1)=>[r?`border-slate-950`:`relative border-slate-950`,r?`absolute top-0 z-10 h-24 w-5 -translate-x-1/2 rounded-b border bg-slate-900`:`h-full w-8 shrink-0 border-r bg-slate-100 text-slate-700`,e.has(String(n))?`!bg-cyan-300`:``,a.has(String(n))?`!bg-yellow-300`:``,t.has(String(n))?p(n):``].join(` `);return(0,x.jsx)(`div`,{ref:l,className:`overflow-x-auto overscroll-x-contain glass p-3 md:p-4`,children:(0,x.jsxs)(`div`,{className:`relative mx-auto h-44 min-w-fit`,style:{width:`${d.length*pr}px`},children:[(0,x.jsx)(`div`,{className:`absolute inset-x-0 bottom-0 flex h-36`,children:d.map(e=>(0,x.jsx)(`button`,{type:`button`,onClick:()=>r(e),"aria-label":de(e),"aria-pressed":t.has(String(e)),className:m(e),children:i&&(0,x.jsx)(`span`,{className:`absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px]`,children:de(e).replace(/-?\d+$/,``)})},e))}),u.filter(e=>ur.has(e%12)).map(e=>(0,x.jsx)(`button`,{type:`button`,onClick:()=>r(e),"aria-label":de(e),"aria-pressed":t.has(String(e)),className:m(e,!0),style:{left:(f.get(e-1)??0)*pr+pr},children:i&&(0,x.jsx)(`span`,{className:`pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 text-[9px] text-white`,children:de(e).replace(/-?\d+$/,``)})},e))]})})}var Cr=`rounded-xl border px-3 py-2.5 text-sm transition`;function wr({mode:e=`Guess the Note`}){let[t,n]=(0,b.useState)(()=>xr(e)),[r,i]=(0,b.useState)([]),[a,o]=(0,b.useState)(``),[s,c]=(0,b.useState)(`idle`),[l,u]=(0,b.useState)(``),[d,f]=(0,b.useState)(!1),[p,m]=(0,b.useState)(!0),[h,g]=(0,b.useState)(!1),_=(0,b.useRef)(null),v=e.includes(`Chord`),y=e.includes(`Interval`),C=(0,b.useMemo)(()=>t.type?_r(t.root,t.type):[],[t]),w=e=>{if(!p||typeof window>`u`)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let n=_.current??new t;_.current=n;let r=n.createOscillator(),i=n.createGain();r.frequency.value=440*2**((e-69)/12),i.gain.setValueAtTime(1e-4,n.currentTime),i.gain.exponentialRampToValueAtTime(.06,n.currentTime+.02),i.gain.exponentialRampToValueAtTime(1e-4,n.currentTime+.3),r.connect(i),i.connect(n.destination),r.start(),r.stop(n.currentTime+.32)},T=new Set(e===`Guess the Note`?[String(t.highlightedMidi)]:e===`Guess the Scale`?Array.from({length:36},(e,t)=>fr+t).filter(e=>C.includes(e%12)).map(String):v&&e!==`Build Chord`&&e!==`Chord Inversions`||y&&e!==`Build Interval`?(t.voicing??[]).map(String):e===`Build Interval`?[String(t.highlightedMidi)]:[]),E=new Set(r.map(e=>String(e.midi))),D=s===`submitted`?new Set(e===`Build Scale`?Array.from({length:36},(e,t)=>fr+t).filter(e=>C.includes(e%12)&&!E.has(String(e))).map(String):(t.voicing??[]).filter(e=>!E.has(String(e))).map(String)):new Set,O=()=>{n(xr(e)),i([]),o(``),c(`idle`),u(``),f(!1)},k=t=>{(s!==`submitted`||[`Build Scale`,`Build Chord`,`Build Interval`].includes(e))&&(i(e=>e.some(e=>e.midi===t)?e.filter(e=>e.midi!==t):[...e,{midi:t,note:de(t)}]),w(t),c(`idle`),u(``))},A=new Set(r.map(e=>F(e.note))),ee=new Set((t.voicing??[]).map(e=>F(de(e)))),te=()=>{if((e===`Guess the Note`||e===`Guess the Scale`)&&!a.trim()){u(`Type an answer first.`);return}if((e===`Recognize Chord`||e===`Recognize Interval`)&&a===``){u(`Choose an answer first.`);return}let n=!1;if(e===`Guess the Note`){let e=rr(a);n=e!==null&&e===F(de(t.highlightedMidi)),u(e===null?`Enter a note such as E, C#, Db, or g sharp.`:n?`Correct note.`:`Not quite. The note is ${de(t.highlightedMidi).replace(/-?d+$/,``)}.`)}else if(e===`Guess the Scale`){let e=ar(a),r=e?sr(e.pitchClass,e.type):[];n=r.length===C.length&&r.every(e=>C.includes(e)),u(n?`Correct scale.`:e?`Not quite. You entered ${ir(e.pitchClass)} ${e.type}; the target is ${t.root} ${t.type}.`:`Enter a scale as a note followed by major or minor, for example E major or g sharp minor.`)}else if(e===`Recognize Chord`)n=a===t.quality,u(n?`Correct chord quality.`:`Not quite. It is ${hr.find(([e])=>e===t.quality)?.[1]}.`);else if(e===`Recognize Interval`)n=Number(a)===t.semitones,u(n?`Correct interval.`:`Not quite. It is ${mr.find(([e])=>e===t.semitones)?.[1]}.`);else if(e===`Build Scale`){let e=[...A],t=e.filter(e=>!C.includes(e));n=C.filter(e=>!A.has(e)).length===0&&t.length===0;let r=lr(e),i=vr(e,C);u(n?`Correct scale.`:`Not quite. ${r?`Maybe you were thinking of ${r.name}? `:``}${i||`Select at least one octave of every scale note.`}`)}else if(n=A.size===ee.size&&[...A].every(e=>ee.has(e))&&r.length===ee.size,e===`Chord Inversions`){let e=r.map(e=>e.midi).sort((e,t)=>e-t),i=[...t.voicing].sort((e,t)=>e-t);n=e.length===i.length&&e.every((e,t)=>e===i[t]),u(n?`Correct inversion.`:`Not quite. Expected: ${i.map(e=>de(e).replace(/-?\d+$/,``)).join(`, `)}.`)}else if(e===`Build Interval`){let e=r.map(e=>e.midi).sort((e,t)=>e-t),i=e.length===2?e[1]-e[0]:null;n=i===t.semitones,u(n?`Correct interval.`:i===null?`Select two notes. Expected a ${yr(t.semitones)}.`:`Not quite. You selected a ${yr(i)}; expected a ${yr(t.semitones)}.`)}else u(n?`Correct chord.`:`Not quite. ${vr([...A],[...ee])||`Select the requested chord tones.`}`);c(`submitted`),f(!0)},ne=e===`Guess the Note`?`What note is highlighted?`:e===`Build Scale`?`Select the notes in the ${t.root} ${t.type} scale.`:e===`Guess the Scale`?`What scale is highlighted?`:e===`Recognize Chord`?`What chord quality is being played?`:e===`Build Chord`?`Build a ${hr.find(([e])=>e===t.quality)?.[1]} chord on ${t.root}.`:e===`Recognize Interval`?`What interval is being played?`:e===`Build Interval`?`Build a ${mr.find(([e])=>e===t.semitones)?.[1]} above ${t.root}.`:`Play the ${[`root position`,`1st inversion`,`2nd inversion`][t.inversion]} of a ${t.root} ${t.quality} triad.`,re=e===`Recognize Chord`?hr.map(([e,t])=>[e,t]):e===`Recognize Interval`?mr.map(([e,t])=>[String(e),t]):null,j=t.highlightedMidi??t.voicing?.[0]??null;return(0,x.jsxs)(`div`,{className:`space-y-4`,children:[(0,x.jsxs)(`div`,{className:`glass p-4 text-center`,children:[(0,x.jsx)(`p`,{className:`text-lg font-medium text-white`,children:ne}),l&&(0,x.jsx)(`p`,{className:`mt-2 text-sm text-cyan-200`,children:l})]}),(0,x.jsx)(Sr,{highlightedKeys:T,selectedKeys:E,missedKeys:D,scaleCheck:e===`Build Scale`?new Set(C):null,answerState:s,onToggle:k,revealNames:d,focusMidi:j,resetKey:t}),re&&(0,x.jsx)(`div`,{className:`grid grid-cols-2 gap-2 sm:grid-cols-4`,children:re.map(([e,t])=>(0,x.jsx)(`button`,{type:`button`,onClick:()=>{o(e),c(`idle`),u(``)},className:`${Cr} ${a===e?`glass-btn is-on text-white`:`glass-btn text-slate-200`}`,children:t},e))}),[`Guess the Note`,`Guess the Scale`].includes(e)&&(0,x.jsx)(`input`,{value:a,onChange:e=>{o(e.target.value),c(`idle`)},onKeyDown:e=>{e.key===`Enter`&&te()},"aria-label":`Your answer`,placeholder:e===`Guess the Note`?`Type a note (e.g. C#, Db)`:`Type a scale (e.g. E major)`,className:`w-full glass-btn px-4 py-3 text-center text-base text-slate-100 placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none`}),(0,x.jsx)(qe,{onControls:()=>g(!0),onSubmit:te,onNew:O}),(0,x.jsx)(S,{open:h,onClose:()=>g(!1),title:`Controls`,children:(0,x.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:()=>f(e=>!e),className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:d?`Hide notes`:`Show notes`}),(0,x.jsxs)(`button`,{type:`button`,onClick:()=>m(e=>!e),className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:[`Audio `,p?`ON`:`OFF`]})]})})]})}var Tr=[0,2,4,5,7,9,11],Er=[0,2,3,5,7,8,10],Dr=[`major`,`minor`,`minor`,`major`,`major`,`minor`,`diminished`],Or=[`minor`,`diminished`,`major`,`minor`,`minor`,`major`,`major`],kr=[`I`,`bII`,`II`,`bIII`,`III`,`IV`,`bV`,`V`,`bVI`,`VI`,`bVII`,`VII`],Ar=[{offset:5,quality:`minor`},{offset:4,quality:`major`},{offset:2,quality:`major`},{offset:9,quality:`major`},{offset:10,quality:`major`}],jr=[`major`,`minor`],Mr=[`Easy`,`Medium`,`Hard`];function Nr(e,t,n){let r=kr[((e-n)%12+12)%12];return t===`major`?r:t===`minor`?r.toLowerCase():`${r.toLowerCase()}°`}function Pr(e,t,n,r){return{root:e,quality:t,kind:r,label:Nr(e,t,n)}}function Fr(e,t){let n=t===`major`?Tr:Er,r=t===`major`?Dr:Or;return n.map((t,n)=>Pr((e+t)%12,r[n],e,`diatonic`))}function Ir(e,t){let n=t===`major`?e:(e+3)%12,r=Fr(e,t);return Ar.map(({offset:t,quality:r})=>Pr((n+t)%12,r,e,`borrowed`)).filter(e=>!r.some(t=>t.root===e.root&&t.quality===e.quality))}function Lr(e,t,n){let r=Fr(t,n);return e===`Easy`?r:[...r,...Ir(t,n)]}function Rr(e,t,n=4){let r=e+12*(n+1);return(t===`major`?[0,4,7]:t===`minor`?[0,3,7]:t===`diminished`?[0,3,6]:[0,4,8]).map(e=>r+e)}function zr(e,t){let n=[...e].sort((e,t)=>e-t);for(let e=0;e<t;e+=1)n.push(n.shift()+12);return n}var Br=[`Root position`,`1st inversion`,`2nd inversion`],Vr=e=>e[Math.floor(Math.random()*e.length)];function Hr(e){if(e===`Hard`){let t={root:Math.floor(Math.random()*12),quality:Vr([`major`,`minor`])},n;do n={root:Math.floor(Math.random()*12),quality:Vr([`major`,`minor`])};while(n.root===t.root&&n.quality===t.quality);return{level:e,first:t,second:n}}let t=Math.floor(Math.random()*12),n=Vr(jr),r=Vr(Fr(t,n)),i=Lr(e,t,n);return{level:e,tonic:t,type:n,first:r,second:Vr(i.filter(e=>e.root!==r.root||e.quality!==r.quality)),pool:i}}var Ur=[[1,`minor 2nd`],[2,`major 2nd`],[3,`minor 3rd`],[4,`major 3rd`],[5,`perfect 4th`],[6,`tritone`],[7,`perfect 5th`],[8,`minor 6th`],[9,`major 6th`],[10,`minor 7th`],[11,`major 7th`],[12,`octave`]],Wr=[[`2`,2],[`3`,4],[`4`,5],[`5`,7],[`6`,9],[`7`,11]],Gr=[[`major`,`major`],[`minor`,`minor`],[`aug`,`augmented`],[`dim`,`diminished`],[`7`,`dominant 7th`],[`maj7`,`major 7th`],[`m7`,`minor 7th`]],Kr=[[`major`,`major`],[`minor`,`minor`],[`augmented`,`augmented`],[`diminished`,`diminished`]],qr=e=>e[Math.floor(Math.random()*e.length)],Jr=(e,t)=>P(`${e}4`)+t;function Yr(e,t,n,r=.8){if(!n||typeof window>`u`)return;let i=window.AudioContext||window.webkitAudioContext;if(!i)return;let a=e.current??new i;e.current=a;let o=[[1,1],[2,.45],[3,.25],[4,.12]];t.forEach((e,t)=>{let n=a.currentTime+t*r,i=.16/Math.sqrt(e.length);e.forEach(e=>{let t=440*2**((e-69)/12),r=a.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(i,n+.02),r.gain.exponentialRampToValueAtTime(1e-4,n+1.1),r.connect(a.destination),o.forEach(([e,i])=>{let o=a.createOscillator(),s=a.createGain();o.type=`sine`,o.frequency.value=t*e,s.gain.value=i,o.connect(s),s.connect(r),o.start(n),o.stop(n+1.15)})})})}function Xr(e,{level:t=`Easy`,randomInversion:n=!1}={}){let r=qr(M.map((e,t)=>t)),i=M[r];if(e===`Interval Recognition`){let[e,t]=qr(Ur);return{semitones:e,label:t,notes:[Jr(i,0),Jr(i,e)]}}if(e===`Diatonic Note Recognition`){let[e]=qr(Wr),t=qr([`major`,`minor`]),n=t===`major`?[0,2,4,5,7,9,11]:[0,2,3,5,7,8,10];return{root:i,degree:e,scaleType:t,notes:[Jr(i,0),Jr(i,n[Number(e)-1])]}}if(e===`Chord Quality Recognition`){let[e,t]=qr(Gr),r=he(`${i}4`,e).map(P);return{root:i,quality:e,label:t,groups:[zr(r,n?Math.floor(Math.random()*r.length):0)]}}if(e===`Chord Inversion Recognition`){let[e,t]=qr(Kr),n=Math.floor(Math.random()*3);return{root:i,quality:e,label:t,inversion:n,groups:[zr(Rr(r,e,4),n)]}}let a=Hr(t),o=[Rr(a.first.root,a.first.quality,4),Rr(a.second.root,a.second.quality,4)];return{...a,groups:o}}function Zr({active:e,onClick:t,children:n}){return(0,x.jsx)(`button`,{type:`button`,onClick:t,"aria-pressed":e,className:`glass-btn px-3 py-2.5 text-sm font-semibold text-slate-100`,children:n})}function Qr({mode:e=`Interval Recognition`}){let[t,n]=(0,b.useState)(`Easy`),[r,i]=(0,b.useState)(!1),[a,o]=(0,b.useState)(()=>Xr(e,{level:t,randomInversion:r})),[s,c]=(0,b.useState)(``),[l,u]=(0,b.useState)(null),[d,f]=(0,b.useState)(null),[p,m]=(0,b.useState)(`idle`),[h,g]=(0,b.useState)(``),[_,v]=(0,b.useState)(!0),[y,C]=(0,b.useState)(!1),w=(0,b.useRef)(null),T=e===`Chord Relation Recognition`,E=T&&t===`Hard`,D=(n={})=>{o(Xr(e,{level:t,randomInversion:r,...n})),c(``),u(null),f(null),m(`idle`),g(``)},O=t=>{n(t),o(Xr(e,{level:t,randomInversion:r})),c(``),u(null),f(null),m(`idle`),g(``)},k=()=>{let e=a.groups??a.notes.map(e=>[e]);Yr(w,e,_,T?1.4:.8)},A=e=>{c(e),m(`idle`),g(``)},ee=()=>{if(E){if(l===null||d===null){g(`Choose a root and a quality first.`);return}let e=l===a.second.root&&d===a.second.quality,t=`${M[a.second.root]} ${a.second.quality}`;g(e?`Correct. The second chord is ${t}.`:`Not quite. The second chord is ${t}.`),m(`submitted`);return}if(s===``){g(`Choose an answer first.`);return}if(T){let e=s===a.second.label;g(e?`Correct. The second chord is ${a.second.label}.`:`Not quite. The second chord is ${a.second.label} (${M[a.second.root]} ${a.second.quality}). The first chord was ${a.first.label}.`),m(`submitted`);return}let t=e===`Interval Recognition`?String(a.semitones):e===`Diatonic Note Recognition`?a.degree:e===`Chord Quality Recognition`?a.quality:String(a.inversion),n=s===t,r;r=e===`Interval Recognition`?a.label:e===`Diatonic Note Recognition`?`degree ${a.degree} of the ${a.root} ${a.scaleType} scale`:e===`Chord Quality Recognition`?`${a.root} ${a.label}`:`${Br[a.inversion].toLowerCase()} of ${a.root} ${a.label}`,g(n?`Correct.`:`Not quite. The answer is ${r}.`),m(`submitted`)},te=e===`Interval Recognition`?`Identify the interval.`:e===`Diatonic Note Recognition`?`The first note is the tonic of a ${a.root} ${a.scaleType} scale. Identify the second note.`:e===`Chord Quality Recognition`?`Identify the chord quality${r?` (the inversion varies)`:``}.`:e===`Chord Inversion Recognition`?`This chord is ${a.root} ${a.label}. Which inversion is played?`:E?`Identify the second chord: its root and quality.`:`The first chord belongs to a key. Identify the second chord as a Roman numeral.`,ne=e===`Interval Recognition`?Ur.map(([e,t])=>[String(e),t]):e===`Diatonic Note Recognition`?Wr.map(([e])=>[e,`degree ${e}`]):e===`Chord Quality Recognition`?Gr.map(([e,t])=>[e,t]):e===`Chord Inversion Recognition`?Br.map((e,t)=>[String(t),e]):E?null:a.pool.map(e=>[e.label,e.label]);return(0,x.jsxs)(`div`,{className:`space-y-4`,children:[(0,x.jsxs)(`section`,{className:`glass p-5 text-center`,children:[(0,x.jsx)(`p`,{className:`text-lg font-medium text-white`,children:te}),T&&!E&&(0,x.jsxs)(`p`,{className:`mt-2 text-sm text-slate-300`,children:[`Key: `,a.tonic===void 0?``:`${M[a.tonic]} ${a.type}`]}),h&&(0,x.jsx)(`p`,{className:`mt-2 text-sm text-cyan-200`,children:h})]}),(0,x.jsxs)(`section`,{className:`glass p-5 text-center`,children:[(0,x.jsx)(`p`,{className:`text-sm text-slate-300`,children:`Listen, then choose your answer.`}),(0,x.jsx)(`button`,{type:`button`,onClick:k,className:`btn-accent mt-4 px-6 py-3 text-base`,children:`Play exercise`})]}),T&&(0,x.jsx)(`div`,{className:`grid grid-cols-3 gap-2`,children:Mr.map(e=>(0,x.jsxs)(Zr,{active:t===e,onClick:()=>O(e),children:[e,e===`Hard`?` · non-diatonic`:``]},e))}),E?(0,x.jsxs)(`div`,{className:`space-y-3`,children:[(0,x.jsx)(`div`,{className:`grid grid-cols-4 gap-2`,children:M.map((e,t)=>(0,x.jsx)(`button`,{type:`button`,onClick:()=>{u(t),m(`idle`),g(``)},"aria-pressed":l===t,className:`glass-btn px-2 py-3 text-sm font-semibold text-slate-100`,children:e},e))}),(0,x.jsx)(`div`,{className:`grid grid-cols-2 gap-2`,children:[[`major`,`Major`],[`minor`,`Minor`]].map(([e,t])=>(0,x.jsx)(`button`,{type:`button`,onClick:()=>{f(e),m(`idle`),g(``)},"aria-pressed":d===e,className:`glass-btn px-3 py-3 text-sm font-semibold text-slate-100`,children:t},e))})]}):(0,x.jsx)(`div`,{className:`grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4`,children:ne.map(([e,t])=>(0,x.jsx)(`button`,{type:`button`,onClick:()=>A(e),"aria-pressed":s===e,className:`glass-btn px-3 py-3 text-sm font-semibold text-slate-100`,children:t},e))}),(0,x.jsx)(qe,{onControls:()=>C(!0),onSubmit:ee,onNew:()=>D()}),(0,x.jsx)(S,{open:y,onClose:()=>C(!1),title:`Controls`,children:(0,x.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,x.jsxs)(`button`,{type:`button`,onClick:()=>v(e=>!e),className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:[`Audio `,_?`ON`:`OFF`]}),e===`Chord Quality Recognition`&&(0,x.jsxs)(`button`,{type:`button`,onClick:()=>i(e=>!e),"aria-pressed":r,className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:[`Random inversions: `,r?`ON`:`OFF`]})]})})]})}var $r=`# Music theory

The theory shared by every instrument in the app. Each topic gives the idea, a worked example and an exercise. Diagrams appear only where they show something the text cannot.

## Notes and pitch names
@group Foundations

- Western music uses twelve pitch classes: C, C♯/D♭, D, D♯/E♭, E, F, F♯/G♭, G, G♯/A♭, A, A♯/B♭, B.
- After B the cycle starts again at C.
- Two notes with the same name in different octaves are the same pitch class.
- A **semitone** is one step: one key on a piano, one fret on a guitar.
- A **tone** (whole step) is two semitones.
- **Enharmonic** names describe the same pitch. C♯ and D♭ are both pitch class 1. The context decides the name: in A major you write G♯, not A♭.
- Sharps raise a note by a semitone; flats lower it by one.

Example: E♯ is the same pitch as F, and B♯ is the same as C. These come up in keys with many sharps or flats.

{{scale: C chromatic | piano | All twelve notes of the octave: each black key is one note with two names (C♯ = D♭ and so on).}}

Exercise: write the enharmonic spelling of every note in the A♭ major scale, then in G♯ major. Compare the two.

## Intervals
@group Foundations

- An interval is the distance between two notes.
- Its **number** counts letter names, including both ends. C to E is a third.
- Its **quality** says how big it is: major, minor, perfect, augmented or diminished.
- Semitone sizes:
  - Minor 2nd: 1. Major 2nd: 2.
  - Minor 3rd: 3. Major 3rd: 4.
  - Perfect 4th: 5. Tritone: 6.
  - Perfect 5th: 7. Minor 6th: 8. Major 6th: 9.
  - Minor 7th: 10. Major 7th: 11. Octave: 12.
- To **invert** an interval, move the lower note up an octave. The numbers add to 9, and the qualities flip: major becomes minor, perfect stays perfect, augmented becomes diminished.
- Consonant intervals (3rds, 5ths, 6ths, octaves) sound stable. Dissonant ones (2nds, 7ths, the tritone) want to move.

Example: C to G is a perfect 5th (7 semitones). Inverted, G to C is a perfect 4th (5 semitones). 7 + 5 = 12.

{{notes: C G | guitar piano | Every C and G: on the keyboard count the 7 semitones; on the fretboard each G sits two frets above a C on the next string up (three frets when crossing from G to B).}}

Exercise: name the interval between each pair of adjacent notes in C major. Then invert each one and name the result.

## Ear training with intervals
@group Foundations

- Learn intervals from music you know, and check each reference on your instrument.
- A reliable reference for the perfect 5th: the first leap in "Twinkle, Twinkle, Little Star", from C to G.
- Sing the top note, then the bottom, then fill the gap.
- The tritone is the hardest to place, because it sits between two stable intervals.

Exercise: each day, practise one interval. Listen to ten songs and write down each example you find.

## Scales
@group Foundations

- A **scale** is an ordered set of pitches within an octave. Each scale is listed here as its steps from the tonic.
- **Major:** 0 2 4 5 7 9 11. The steps are whole, whole, half, whole, whole, whole, half.
- **Natural minor:** 0 2 3 5 7 8 10.
- **Harmonic minor:** 0 2 3 5 7 8 11. The raised seventh gives a leading tone and a major dominant chord.
- **Melodic minor:** 0 2 3 5 7 9 11 going up.

{{scale: C major | guitar piano | C major: the half steps fall between E–F and B–C, the white keys with no black key between them.}}

- **Pentatonic scales** have five notes.
  - Major pentatonic: 0 2 4 7 9.
  - Minor pentatonic: 0 3 5 7 10.
- **Blues scale:** the minor pentatonic with a ♭5 added: 0 3 5 6 7 10.
- **Whole-tone scale:** six equal steps (0 2 4 6 8 10). It sounds unresolved.
- **Diminished scale:** alternating whole and half steps (0 2 3 5 6 8 9 11).

{{scale: A minor pentatonic | guitar piano | A minor pentatonic: five notes and no half steps, which is why it is so hard to hit a clashing note with it.}}

Exercise: play each scale from C, then from A. Sing its tonic chord after each one.

## Modes of the major scale
@group Foundations

- A mode uses the notes of a parent scale, but starts on a different degree.
- The seven modes of the major scale are Ionian (the major scale), Dorian, Phrygian, Lydian, Mixolydian, Aeolian (the natural minor) and Locrian.
- Each mode has a **characteristic note**, the one that sets it apart from its parent:
  - Dorian: the major sixth.
  - Phrygian: the flat second.
  - Lydian: the raised fourth.
  - Mixolydian: the flat seventh.
  - Locrian: the flat second and flat fifth.
- Modes can be ordered by **brightness**:
  - Bright modes have a major third: Lydian, Ionian, Mixolydian (brightest first).
  - Dark modes have a minor third: Dorian, Aeolian, Phrygian, Locrian (darkest last).

Example: D Dorian uses exactly the notes of C major, but D is the centre. Its characteristic note is B♮, the major sixth.

{{scale: D dorian | guitar piano | D Dorian uses the same notes as C major (all white keys) with D as the centre. Listen for B♮, its characteristic note.}}

Practical use:
- A minor chord with a major sixth suggests Dorian.
- A dominant chord over a major key suggests Mixolydian.
- A major chord with a raised fourth suggests Lydian.

Exercise: play C major starting on each of its seven notes. Name each mode, then say its characteristic note.

Sources: Open Music Theory v2, "Introduction to Diatonic Modes" and "Diatonic Modes".

## Modes of melodic and harmonic minor
@group Foundations

Each scale can be started on any of its seven notes, like the major scale. The numbers are semitones above the mode's own root.

### Modes of melodic minor (jazz minor)

The **melodic minor** here means the ascending form (A B C D E F♯ G♯), used both up and down, as in jazz.

1. **Melodic minor** (0 2 3 5 7 9 11). Chord: m(maj7) or m6. A minor tonic with a bright top.
2. **Dorian ♭2** (0 1 3 5 7 9 10). Chord: a sus chord with ♭9. Sometimes called Phrygian ♮6.
3. **Lydian augmented** (0 2 4 6 8 9 11). Chord: maj7♯5.
4. **Lydian dominant** (0 2 4 6 7 9 10). Chord: 7♯11. Also called the "overtone" or "acoustic" scale. Fits the tritone substitute and a non-resolving dominant.
5. **Mixolydian ♭6** (0 2 4 5 7 8 10). Chord: 7♭13. Also called the Hindu or Aeolian dominant scale.
6. **Locrian ♮2** (0 2 3 5 6 8 10). Chord: m7♭5 (half-diminished). The usual jazz choice for the iiø7 of a minor ii–V.
7. **Altered**, or super-Locrian (0 1 3 4 6 8 10). Chord: 7alt (♭9, ♯9, ♯11, ♭13). The standard sound of a dominant resolving to a minor or major tonic with maximum tension.

{{scale: G lydian dominant | guitar piano | G Lydian dominant: G Mixolydian with a raised fourth (C♯). The scale for G7♯11 and for tritone substitutes.}}

{{scale: G altered | guitar piano | G altered: every tension a dominant can carry (♭9, ♯9, ♯11, ♭13) around the guide tones B and F.}}

Example: in C, the melodic minor of A♭ (A♭ B♭ C♭ D♭ E♭ F G) contains G altered. One parent scale gives the altered dominant (on G), the Lydian dominant (on D♭, the tritone substitute) and the half-diminished (on F). That is why these three chords share notes so easily.

### Modes of harmonic minor

The **harmonic minor** (A B C D E F G♯) has an augmented second between its sixth and seventh notes, which colours every mode.

1. **Harmonic minor** (0 2 3 5 7 8 11). Chord: m(maj7). The classical minor key, with a leading tone.
2. **Locrian ♮6** (0 1 3 5 6 9 10). Chord: m7♭5.
3. **Ionian ♯5** (0 2 4 5 8 9 11). Chord: maj7♯5.
4. **Dorian ♯4** (0 2 3 6 7 9 10). Chord: m7♯11. Common in Eastern European and klezmer melodies (sometimes called Ukrainian Dorian).
5. **Phrygian dominant** (0 1 4 5 7 8 10). Chord: 7♭9♭13. The V of a minor key, and the home scale of flamenco and much Middle-Eastern music.
6. **Lydian ♯2** (0 3 4 6 7 9 11). Chord: maj7♯11 with a ♯9 colour.
7. **Ultralocrian**, or altered ♭♭7 (0 1 3 4 6 8 9). Chord: diminished seventh.

{{scale: E phrygian dominant | guitar piano | E Phrygian dominant, the fifth mode of A harmonic minor: the V-chord scale in A minor and the home scale of flamenco.}}

Example: over G7♭9 resolving to Cm, play G Phrygian dominant (the fifth mode of C harmonic minor). Over G7 with a raised eleventh that does not resolve, play G Lydian dominant (the fourth mode of D melodic minor).

Exercise: build every harmonic minor mode on A, play each over a drone on its root, and name the note that makes it sound different from the closest major-scale mode.

Exercise: for each melodic minor mode on C, name the chord it fits and one place in a ii–V–I where you could use it.

Sources: Open Music Theory v2, "Chord-Scale Theory"; Novik, Lydian Chromatic Concept thesis (University of Colorado). Names vary between books: "Phrygian ♮6" and "Dorian ♭2" are the same mode, and some writers call Mixolydian ♭6 "Aeolian dominant".

## Keys and key signatures
@group Foundations

- The **key** is the tonal centre of a piece. The **key signature** shows which notes are sharp or flat in that key.
- The full picture of keys, relatives and signatures is in the Circle of fifths topic below.
- The **relative minor** is three semitones below its major. C major and A minor share a key signature.
- The **parallel minor** shares the tonic. C major and C minor are parallel.

{{scale: G major | guitar piano | G major: one sharp (F♯). This is the key signature written out as notes.}}

Exercise: write every key signature from zero to seven sharps and from zero to seven flats, then check them against the circle.

## Circle of fifths
@group Foundations

The circle of fifths puts the twelve keys in a ring, so that neighbours are a perfect fifth apart. One picture shows key signatures, relative keys, chord relationships and the most common harmonic moves.

### The layout

- Start at C at the top. Going clockwise, each key is a perfect fifth higher: C, G, D, A, E, B, F♯, C♯.
- Going counterclockwise, each key is a perfect fifth lower: C, F, B♭, E♭, A♭, D♭, G♭.
- The two directions meet at the bottom, where F♯ and G♭ (and C♯ and D♭) are the same pitches written two ways.
- Each major key has a relative minor on the inside of the ring, three semitones below it.

{{circle: fifths | Each step clockwise adds a sharp; each step anticlockwise adds a flat. The inner ring shows each key's relative minor.}}

Exercise: starting at C, walk clockwise and name each key. Then walk counterclockwise. Each key differs from its neighbour by one note.

### Key signatures

- One step clockwise adds one sharp. One step counterclockwise adds one flat.
- The order of the sharps is F C G D A E B. The order of the flats is B E A D G C F.
- **Sharp keys:** the last sharp added is the leading tone of the key. G major has one sharp (F♯), D major has two (F♯ C♯), A major has three (F♯ C♯ G♯).
- **Flat keys:** the key name is the second-to-last flat. B♭ major has two flats (B♭ E♭), so its name comes from B. E♭ major has three (B♭ E♭ A♭), so its name comes from E. F major has one flat (B♭), and its name is F.

Example: E major has four sharps: F♯, C♯, G♯ and D♯. It sits four steps clockwise from C.

Exercise: write the key signature of every major key from C to F♯, then from C to G♭, without looking at the ring. Check your answers against it.

### Relative keys

- A major key and its relative minor share a key signature.
- To find the relative minor of a major key, go down three semitones. C major gives A minor; D major gives B minor.
- To find the relative major of a minor key, go up three semitones. A minor gives C major.
- On the ring, a relative minor sits directly inside its major key.

Exercise: write the relative minor of every major key on the ring. Play each minor scale and hear that it uses the same notes as its major partner.

### Neighbours and shared notes

- Keys next to each other differ by one note. C major and G major share six notes; G has one extra note, F♯.
- Keys two steps apart differ by two notes. D major has two notes that C major lacks: F♯ and C♯.
- Keys on opposite sides of the ring share very few notes. C major and F♯ major share only B and F.

Smooth key changes go to a neighbour. Dramatic changes jump across the ring.

Exercise: pick a major key. Name its two neighbours and the key opposite it. For each one, count the notes the two scales share.

### Chords in a key

- A key's I chord is the key itself. Its IV chord is one step counterclockwise. Its V chord is one step clockwise.
- In C major: C (I), F (IV, counterclockwise) and G (V, clockwise).
- The V is the strongest pull to the tonic because a dominant always points one step clockwise, toward its target.
- The minor chords of a key (ii, iii, vi) are the relative minors of its neighbours. In C: Dm is the relative minor of F, Em of G, and Am of C.

Example: in C major, Dm (ii) is the relative minor of F major, which sits next to C. Em (iii) belongs to G major. Am (vi) is the relative minor of C itself.

Exercise: pick a key. Find its I, IV and V on the ring, then find its ii, iii and vi and name the relative keys they belong to.

### Secondary dominants on the ring

- A secondary dominant is the V chord of a chord other than the tonic.
- It sits one step clockwise of its target. A7 is one step clockwise of D, so A7 is the secondary dominant of Dm.
- The secondary dominants of C major are A7, B7, C7, D7, E7 and F♯7. Each one is a V chord pointing to a diatonic chord.

Exercise: write the secondary dominants of G major. Check that each one sits one step clockwise of its target.

### Chains of fifths and ii–V moves

- A chain of descending fifths (C – F – B♭ – E♭) moves counterclockwise round the ring. Each chord is the V of the next one.
- A ii–V–I is a short chain of this kind: the ii is the dominant of the V, and the V is the dominant of the I.
- Long chains are common in jazz standards and in classical sequences.

Example: Dm7 – G7 – Cmaj7. The roots move D to G to C, each a fifth up. That is clockwise round the ring, and each root pulls to the next.

Exercise: play the descending chain C7 – F7 – B♭7 – E♭7 – A♭maj7. Then play the shorter Dm7 – G7 – Cmaj7 and hear the same pull to rest.

### Changing key with the ring

- To move to a key next to yours, use the V of the new key. Play that V, then its tonic.
- The V chord of the new key is often a secondary dominant in the old key, so the change feels natural.
- For a wider move, use a chord that belongs to both keys, such as a shared chord between neighbours.

Example: to move from C to G major, play D7 (the V of G), then G. D7 is a secondary dominant in C, so the change is smooth.

Exercise: move from C to F major with C7 (the V of F), then F. Then move from C to D major with A7, then D.

### Enharmonic keys

- F♯ major and G♭ major sound the same but are written differently. So are C♯ and D♭ major.
- Choose the spelling that matches the notation. A piece in F♯ major uses six sharps; the same music in G♭ major uses six flats.

Exercise: write the scales of F♯ major and G♭ major. Compare the notes and their names.

### Practising with the ring

- Learn the ring as a sequence of fifths, not a list of keys.
- Move between keys by neighbours first. Practise the far keys later.
- Check any key signature by counting from C.

Exercise: for one week, practise a different key each day, in ring order. Each day, play the scale, the I, IV and V chords, and the relative minor.

## Triads and their qualities
@group Chords

- A **triad** stacks two thirds: root, third, fifth.
- Major: 0 4 7. Minor: 0 3 7. Diminished: 0 3 6. Augmented: 0 4 8.
- The third sets the brightness or darkness. The fifth sets stability or tension.
- A **suspended** chord replaces the third: sus2 is 0 2 7 and sus4 is 0 5 7. It is neither major nor minor.

{{chords: C Cm Caug Cdim Csus4 | guitar piano | The four triad qualities and sus4 on one root: only the third and the fifth change between them.}}

Exercise: play the four triads on C. Then move each one up a semitone and say what changed.

## Seventh chords and extensions
@group Chords

- A seventh chord adds a seventh to a triad. The five common types:
  - Major seventh: 0 4 7 11 (major triad + major seventh).
  - Dominant seventh: 0 4 7 10 (major triad + minor seventh).
  - Minor seventh: 0 3 7 10 (minor triad + minor seventh).
  - Half-diminished (m7♭5): 0 3 6 10 (diminished triad + minor seventh).
  - Fully diminished seventh: 0 3 6 9 (diminished triad + diminished seventh). It divides the octave into four equal minor thirds, so only three different diminished sevenths exist.
- Two less common types:
  - **Minor-major seventh**, m(maj7): 0 3 7 11. The tonic chord of harmonic and melodic minor, and the second chord of the minor "line cliché" (Cm – Cm(maj7) – Cm7 – Cm6).
  - **Augmented major seventh**, maj7♯5: 0 4 8 11. Built on the third degree of harmonic or melodic minor.
- **Sixth chords** add a major sixth instead of a seventh: C6 is C E G A, Cm6 is C E♭ G A. They act like a tonic and often replace a maj7 or m7 tonic.
- **Extensions** are notes above the octave: ninth (2nd), eleventh (4th), thirteenth (6th).
- **Alterations** change a note of a dominant: ♭9, ♯9, ♯11, ♭13.

{{notes: C Eb G B | piano | The minor-major seventh, C–E♭–G–B: a minor triad under a major seventh.}}

Chord symbols:
- Cmaj7 is major seventh.
- C7 is dominant seventh.
- Cm7 is minor seventh.
- Cø is half-diminished.
- Cdim7 is fully diminished.

{{chords: Cmaj7 C7 Cm7 Cø Cdim7 | guitar piano | The five common seventh chords on C. Compare neighbours to see which single note changes.}}

Exercise: for each chord of C major's diatonic set, write its seventh, ninth, eleventh and thirteenth.

## Diatonic chords and Roman numerals
@group Chords

- A **diatonic chord** is built on each degree, using only the notes of the key.
- In a major key: I major, ii minor, iii minor, IV major, V major, vi minor, vii° diminished.
- In a natural minor key: i minor, ii° diminished, III major, iv minor, v minor, VI major, VII major.
- In a **harmonic minor** key (raised seventh): i, ii°, III+ (augmented), iv, **V** (major), VI, **vii°**. This is the version used for cadences in minor, because V needs the leading tone.
- In a **melodic minor** key (raised sixth and seventh): i, ii, III+, IV, V, vi°, vii°. In practice, minor-key music mixes all three forms.
- **Diatonic seventh chords:**
  - Major key: Imaj7, ii7, iii7, IVmaj7, V7, vi7, viiø7. Only V is a dominant seventh.
  - Harmonic minor: i(maj7), iiø7, III+maj7, iv7, V7, VImaj7, vii°7. The vii°7 is a fully diminished seventh.
- **Roman numerals:** upper case is major, lower case is minor, ° is diminished. A flat before the numeral lowers the root: ♭VII in C is B♭ major.
- **Harmonic function:**
  - Tonic (I, iii, vi).
  - Subdominant (ii, IV).
  - Dominant (V, vii°).
  - The usual motion is tonic, subdominant, dominant, tonic.

{{chords: C Dm Em F G Am Bdim | guitar piano | The seven diatonic chords of C major, I to vii°.}}

{{chords: Am Bdim E Am | guitar piano | ii° – V – i in A minor: the E major chord borrows G♯ from harmonic minor to make the cadence pull.}}

Example: in A minor, Am – Dm – E7 – Am uses the natural-minor i and iv but the harmonic-minor V (E major, with G♯).

Exercise: harmonise the melody of "Ode to Joy" (E E F G G F E D C C D E E D D) with I, IV, V and vi. Write the Roman numeral under each chord.

## Cadences
@group Chords

- **Authentic cadence:** V to I.
  - **Perfect** (PAC): both chords in root position and the tonic in the top voice.
  - **Imperfect** (IAC): any authentic cadence that misses one of those conditions.
- **Plagal cadence:** IV to I, the "Amen" cadence.
- **Half cadence:** any chord to V. It ends a phrase open, like a question.
- **Deceptive cadence:** V to vi. The bass resolves as expected; the harmony moves on.
- **Phrygian half cadence:** iv6 to V, in minor only. The bass falls a half step from the lowered sixth degree to the fifth (in A minor, F to E). Common in baroque music.

{{chords: G C | guitar piano | V – I, the authentic cadence: listen to B rising to C.}}

Exercise: harmonise a four-bar phrase that ends on each cadence type, in C major.

Sources: Open Music Theory v2, "Introduction to Harmony, Cadences, and Phrase Endings" and "La (Scale Degree 6) in the Bass".

## Inversions and figured bass
@group Chords

- An **inversion** puts a chord tone other than the root in the bass.
  - Root position: the root is lowest.
  - First inversion: the third is lowest.
  - Second inversion: the fifth is lowest.
  - Third inversion (seventh chords only): the seventh is lowest.
- **Figured bass** shows the intervals above the bass.
  - Triads:
    - Root position: no figure, or 5/3.
    - First inversion: 6.
    - Second inversion: 6/4.
  - Seventh chords:
    - Root position: 7.
    - First inversion: 6/5.
    - Second inversion: 4/3.
    - Third inversion: 4/2, or just 2. The seventh is in the bass and normally falls by step, so V4/2 goes to I6.
- **Slash chords** name the bass in lead sheets: C/E is first inversion, C/G is second inversion, G7/F is third inversion.
- A **pedal** is a bass note held while the upper voices move.

### The three common six-four chords

A second-inversion triad sounds unstable, so classical harmony uses it in three set ways:
- **Cadential six-four:** I6/4 – V. The six-four decorates the V that follows; many analysts write it as V6/4–5/3. Bass: the dominant, held.
- **Passing six-four:** a six-four on a bass that passes by step, as in I – V6/4 – I6 (bass C – D – E).
- **Pedal (neighbour) six-four:** I – IV6/4 – I over a held bass (C – F/C – C).

{{chords: C C/E C/G | guitar piano | C in root position, first and second inversion: the bass changes, the chord does not.}}

{{chords: G7 G7/B G7/D G7/F | guitar piano | G7 in all four positions (7, 6/5, 4/3, 4/2). The figure names the intervals above each bass.}}

Example: the bass line C – G – G – C, with the chords C, C/G, G and C. The C/G is a cadential six-four, which expects the V to follow.

Example: G7/F (V4/2) – C/E (I6). The F in the bass falls to E, as the seventh of a dominant should.

Exercise: write the figured bass for C, C/E, C/G, Am, Am/C and Am/E.

Exercise: write the figures for G7, G7/B, G7/D and G7/F, then resolve each one to a C chord with correct bass motion (G7/B goes to C, G7/D to C or C/E, G7/F to C/E).

Sources: Open Music Theory v2, "Inversion and Figured Bass" and "Six-Four Chords"; Prout, Harmony: Its Theory and Practice (public domain).

## Voicings
@group Chords

- A **close voicing** packs the notes within an octave.
- An **open voicing** spreads them across more than an octave.
- **Drop 2:** take the second-highest note of a close chord and drop it an octave. The standard guitar voicing on four adjacent strings.
- **Drop 3:** drop the third-highest note an octave. It leaves a gap between the bass and the rest, so on guitar it skips a string (for example strings 6, 4, 3, 2).
- **Drop 2 and 4:** drop both the second and fourth notes. Wide and open, good for big-band and piano left-hand spreads.
- **Shell voicing:** only the third and seventh, which define the quality.
- **Rootless voicing:** no root, because the bass plays it.
- **Quartal voicing:** stacked fourths instead of thirds (D G C F). Common in modal jazz.

Doubling, when a triad has to fill four voices (classical part-writing):
- In root position, double the root.
- Never double the leading tone or a chromatic note that has to resolve. Doubling it would force parallel octaves.
- In first inversion, double whichever note gives the smoothest lines; avoid doubling the bass if it is the leading tone.
- In a cadential six-four, double the bass (the fifth of the tonic chord).
- A seventh chord in four voices needs no doubling. Leave out the fifth if a voice is needed elsewhere, and double the root.

Guidelines for jazz and pop voicings:
- Space chords like the harmonic series: wide intervals low, close intervals high.
- Put extensions (9, 11, 13) in the upper voices.
- If you double a note, double the bass or the root.
- Leaving out the fifth is almost always fine.
- Use "lazy" voice leading: move each voice as little as possible. A common pattern leads the third of one chord to the seventh of the next, while the ninth moves to the thirteenth.
- Break the guidelines only on purpose.

Example: Cmaj7 close is C E G B. Drop 2 moves G down an octave, giving G C E B from low to high. Drop 3 moves the third note from the top (E) down an octave instead, giving E C G B.

Example: in Dm7 – G7, the third of Dm7 (F) stays as the seventh of G7, and the seventh of Dm7 (C) falls a half step to B, the third of G7.

Exercise: voice Dm7 – G7 – Cmaj7 in close position, then in drop-2. Keep the common notes in the same voice.

Sources: Open Music Theory v2, "Jazz Voicings".

## Voice leading
@group Chords

- Voice leading is how each line moves from one chord to the next.
- Move by step where you can, and keep common tones in place.
- The leading tone resolves up to the tonic. The seventh of a dominant resolves down.
- Avoid parallel fifths and octaves between the outer voices.

Example: G7 (G B D F) to C (C E G). B rises to C, F falls to E, D falls to C, and G stays as a common tone.

{{chords: G7 C | guitar piano | G7 to C: follow each voice. B rises to C, F falls to E, G stays.}}

Exercise: write a four-part version of C – Am – F – G – C, where each voice moves the smallest possible distance.

## Secondary dominants
@group Harmonic movement

- A secondary dominant is the V chord of a chord other than the tonic. It is written V/x.
- In C major: A7 (V/ii), B7 (V/iii), C7 (V/IV), D7 (V/V) and E7 (V/vi).
- It briefly tonicises its target. It is not a modulation unless the new key lasts.
- Secondary dominants and **secondary leading-tone chords** (vii°/x or vii°7/x) together are called **applied chords**. Read V/ii as "five of two".
- Another way to see them: an applied chord is a diatonic chord with a raised note. ii (Dm) becomes II♯ (D major), which is V/V.
- Applied chords almost always add accidentals, usually ones that raise a note.
- vii° has no secondary dominant, because a diminished chord cannot act as a temporary tonic.

### Secondary ii–V

- In jazz, a secondary dominant usually brings its own ii chord: the **secondary ii–V**, written ii/x – V/x.
- In C, aiming at Dm7: Em7 – A7 – Dm7. Em7 is "two of two", A7 is "five of two".
- Aiming at a minor target, the ii is often half-diminished: Eø – A7♭9 – Dm7.

### Chains and deceptive resolutions

- **Chains of dominants:** each dominant resolves to another dominant, round the circle of fifths: E7 – A7 – D7 – G7 – C. This is the bridge of rhythm changes and the "ragtime progression".
- **Deceptive resolution:** an applied V can move somewhere other than its target. E7 (V/vi) going to F instead of Am is the applied version of V – vi.

{{chords: A7 B7 C7 D7 E7 | guitar piano | Every secondary dominant in C: the V7 of ii, iii, IV, V and vi.}}

{{chords: Em7 A7 Dm7 G7 C | guitar piano | A secondary ii–V (Em7 – A7) into Dm7, then the main ii–V home to C.}}

Example: C – E7 – Am – A7 – Dm – D7 – G7 – C. E7, A7 and D7 are all secondary dominants.

Exercise: replace each secondary dominant in the example with its target chord, and hear what the V/x was adding.

Exercise: in F major, write the secondary ii–V into each diatonic chord except the diminished one (for example Am7 – D7 into Gm7).

Sources: Open Music Theory v2, "Tonicization".

## Borrowed chords (modal interchange)
@group Harmonic movement

- A borrowed chord comes from the parallel minor, or from another mode with the same tonic. It adds colour; it is not a modulation.
- **Mixture changes a chord's quality, not its function.** Fm in C is still a subdominant, just a darker one.
- Mixture is much more common in major keys, borrowing from the parallel minor.
- A flat before the Roman numeral marks a lowered root: ♭VI is A♭ in C.
- In C major, the common borrowings are iv (Fm), ♭VI (A♭), ♭VII (B♭), ♭III (E♭) and v (Gm).
- In jazz, the most common mixture is iiø7 in place of ii7 (Dø7 for Dm7 in C) and V7♭9 in place of V7 (G7♭9). Both borrow the lowered sixth degree (A♭ in C).
- The borrowings used in this app: IVm (Fm), IIIM (E major), IIM (D major), VIM (A major) and VIIb (B♭ major). In a minor key they are taken from the relative major.

Common uses:
- Ballad colour: C – Am – Fm – C. The Fm adds a bittersweet darkening.
- Rock colour: C – B♭ – C. A plagal sound with no leading tone.
- Pop cadence: A♭ – B♭ – C. The ♭VI and ♭VII lead into the tonic.

{{chords: C Fm C | guitar piano | C – Fm – C: the borrowed minor iv. Only one note changes, A to A♭.}}

Exercise: write four-bar progressions in C, one for each borrowed chord in the list. Circle the borrowed chord.

Sources: Open Music Theory v2, "Modal Mixture" and "Substitutions"; Mount, Fundamentals, Function, and Form (chromatic harmony).

## Chromatic predominants: Neapolitan and augmented sixths
@group Harmonic movement

Two chromatic chords that do the job of a predominant (ii or IV) with more drama. Both lead to V.

### Neapolitan sixth (♭II6)

- A major triad built on the lowered second degree. In C: D♭ major.
- It is almost always in first inversion, with the fourth degree in the bass (F in C), so it is written ♭II6.
- It works like a chromatic ii°6 and appears before a cadence.
- In voice leading, the lowered second (D♭) falls to the leading tone (B) as the music moves to V.
- It is used in major and minor keys, but more often in minor.

{{chords: Db/F G7 C | guitar piano | The Neapolitan in first inversion, then V7 and I: listen to D♭ falling to B.}}

Exercise: in A minor, play B♭/D (the Neapolitan), then E7, then A minor. Listen for B♭ falling to G♯.

### Augmented sixth chords

- A group of chromatic predominants built around one interval: an augmented sixth between the lowered sixth degree and the raised fourth degree. In C: A♭ and F♯.
- They have no root, and they resolve to a root-position V. The two notes of the augmented sixth spread out by half step to the octave on the dominant (A♭ to G, F♯ to G).
- There are three types. Each adds notes to the A♭–F♯ pair:
  - **Italian (It+6):** adds the tonic. In C: A♭ C F♯.
  - **French (Fr+6):** adds the tonic and the second degree. In C: A♭ C D F♯.
  - **German (Ger+6):** adds the tonic and the lowered third degree. In C: A♭ C E♭ F♯.
- They are more common in minor keys.
- The German sixth sounds exactly like a dominant seventh (A♭7) but is spelled and resolved differently. That double identity is a classic way to change key.

{{notes: Ab C F# | piano | The Italian sixth in C: A♭ and F♯ move outward by half step to the two Gs of the V chord.}}

Example: in C minor, play A♭ C E♭ F♯ (German sixth), then a C minor six-four, then G7, then C minor.

Exercise: build the Italian, French and German sixths in A minor, and resolve each to E major.

Sources: Open Music Theory v2, "Neapolitan 6th (♭II6)" and "Augmented Sixth Chords".

## Chord substitution
@group Harmonic movement

- **Dominant on the same root:** when a progression moves by fifth, its first chord can become a dominant seventh on the same root. Dm7 – G7 becomes D7 – G7, which makes D7 an applied chord (V/V).
- **Relative substitution:** replace a major chord with its relative minor, or the reverse. C and Am share two of three notes.
- **Tritone substitution (SubV):** replace a dominant seventh with the one a tritone away. G7 becomes D♭7. Both share the same tritone (B and F), with roles swapped, and both resolve to C with the bass a half step apart.
  - It works on secondary dominants too: A7 (V/ii) becomes E♭7 (SubV/ii), so C – E♭7 – Dm7 has a chromatic bass C – E♭ – D.
  - The substitute can bring its own ii: Dm7 – G7 – C becomes A♭m7 – D♭7 – C. A♭m7 is the "related ii" of D♭7.
  - A whole progression can be tritone-substituted in turn: E7 – A7 – D7 – G7 – C becomes E7 – E♭7 – D7 – D♭7 – C, a chromatic descent.
- **Cycle substitution (back-cycling):** put the dominant of a chord in front of it, then the dominant of that dominant, and so on. A two-bar G7 can become D7 – G7; a four-bar C can end with A7 – D7 – G7. This is how many turnarounds are built.
- **Backdoor dominant:** end ♭VII7 – I instead of V – I, often as iv7 – ♭VII7 – I (Fm7 – B♭7 – C). Common in jazz and gospel.
- **Diminished passing chord:** a diminished seventh between chords whose roots are a whole step apart (C – C♯°7 – Dm7). C♯°7 contains the notes of A7♭9 without its root, so it acts as V/ii.
- **Diminished for dominant:** any diminished seventh a half step above a dominant's root contains that dominant's 3, 5, 7 and ♭9 (B°7 = G7♭9 without G).
- Keep the function. A tonic substitute should sound like a tonic, a dominant substitute like a dominant.

{{chords: G7 Db7 | guitar piano | G7 and its tritone substitute D♭7 share the same tritone (B–F, spelled C♭–F in D♭7).}}

{{chords: Abm7 Db7 C | guitar piano | The tritone substitute with its own ii: A♭m7 – D♭7 – C, a bass line falling by half steps to C.}}

Example: the turnaround C – A7 – Dm7 – G7, tritone-substituted on the second and fourth chords, becomes C – E♭7 – Dm7 – D♭7 – C: a chromatic bass line C – E♭ – D – D♭ – C.

Exercise: take a twelve-bar blues in F. Substitute the V7 in bar 9 with a tritone substitution, then play both versions.

Exercise: start from four bars of Cmaj7 that lead back to Cmaj7. Keep bar 1, then back-cycle A7 – D7 – G7 into bars 2–4. Then tritone-substitute one of the three and compare the bass lines.

Sources: Open Music Theory v2, "Substitutions".

## Chord-scale relationships
@group Chords

- Each chord has scales that fit it:
  - Major seventh: Ionian or Lydian.
  - Dominant seventh: Mixolydian, or Lydian dominant and altered when the chord is altered.
  - Minor seventh: Dorian.
  - Half-diminished: Locrian ♮2.
- Chord tones are the most stable notes. The scale you pick decides which extensions sound right.
- **Chord-scale theory** treats the notes of a thirteenth chord as a seven-note scale. It is an approach to improvising more than a theory of harmony.
- Method:
  - Find the key centre and each chord's Roman numeral.
  - Use the mode with the same number. A ii chord in major takes the second mode (Dorian); a V takes the fifth (Mixolydian).
  - When improvising, place chord tones on the downbeats so the line stays connected to the harmony.
- Its roots are in George Russell's *Lydian Chromatic Concept of Tonal Organization*, the first theoretical system to come out of jazz. Russell built it on the Lydian scale, which he heard as a stack of perfect fifths.

Example: over Dm7 – G7 – Cmaj7 in C, play D Dorian, G Mixolydian and C Ionian. All three use the same seven notes, so the job is to aim at each chord's own tones on the strong beats. If Dm7 has a raised eleventh (G♯), that note is outside the key: the fitting scale is D Dorian ♯4 (the fourth mode of A harmonic minor), which keeps the minor third F and adds G♯.

{{scalemap: D dorian m7 | Over Dm7, D Dorian: the coloured notes are the chord tones to aim for on strong beats.}}
{{scalemap: G mixolydian 7 | Over G7, G Mixolydian: the same seven notes, but now B and F (the guide tones) are the targets.}}
{{scalemap: C major maj7 | Over Cmaj7, C Ionian: again the same notes, with the Cmaj7 tones coloured.}}

Exercise: for each diatonic chord in C major, name two scales that fit it.

Sources: Open Music Theory v2, "Chord-Scale Theory"; Novik, Lydian Chromatic Concept thesis (University of Colorado).

## Genre progressions
@group Form, rhythm and genre

A quick index: one signature progression per style. Each style has a full topic in the **Progression standards** or **Genres and styles** group, with variants, diagrams and sources.

- **Classical / galant:** Prinner IV – I6 – vii°6 – I; lament bass i – v6 – iv6 – V. → Classical and galant schemas
- **Pop:** I – V – vi – IV and I – vi – IV – V. → Pop and rock harmonic schemas
- **Blues:** I7 I7 I7 I7 / IV7 IV7 I7 I7 / V7 IV7 I7 V7. → The blues
- **Jazz:** ii7 – V7 – Imaj7; turnaround I – VI7 – ii – V; backdoor iv7 – ♭VII7 – I. → Jazz standard progressions
- **Gospel:** 3–6–2–5–1 and the 1–4 walk-up. → Gospel progressions
- **Neo-soul / R&B:** IVmaj7 – iv6 – I; Dm9 – G13 – Cmaj9. → Neo-soul and modern R&B progressions
- **Country:** I – IV – V with II7 (V/V). → Country, bluegrass and the Nashville numbers
- **Rock:** I – ♭VII – IV; ♭VI – ♭VII – I. **Metal:** i – ♭VI – ♭VII; i – ♭II. → Rock and metal progressions
- **EDM:** i – VI – III – VII. **J-pop:** IVmaj7 – V7 – iii7 – vi. → Pop loops, EDM and the royal road
- **Reggae:** I – IV with off-beat skank. → Reggae, ska and rocksteady
- **Celtic:** Em – D (Dorian), A – G (Mixolydian). → Celtic and modal folk
- **Salsa:** I – IV – V – IV montuno. **Tango:** i – V7 in minor. → Latin progressions
- **Flamenco:** Am – G – F – E landing on E as home. → Flamenco harmony
- **Brazilian:** I – VI7 – ii – V; Cmaj7 – D7 – Dm7 – D♭7. → Brazilian standard progressions

Exercise: pick three styles from the list and write an eight-bar phrase on each signature progression. Play them in C, then in A minor, and describe what makes each one sound like its style.

## Form and phrase structure
@group Form, rhythm and genre

### Small units

- A **motive** is the smallest recognisable idea: a few notes with a distinctive rhythm or contour. Beethoven's Fifth opens with one (short-short-short-long).
- A **basic idea** is a two-bar unit, often made of one or two motives.
- A **phrase** is a complete musical thought, usually four or eight bars, that ends with a cadence.

### Two phrase archetypes

- **Sentence** (usually eight bars):
  - Presentation (bars 1–4): the basic idea, then its repetition, often over tonic then dominant.
  - Continuation (bars 5–8): the idea breaks into smaller pieces (fragmentation), the harmony speeds up, and a cadence closes it.
  - Proportions 2 + 2 + 4.
- **Period** (two phrases):
  - Antecedent: a basic idea and a contrasting idea, ending on a weak cadence (usually a half cadence).
  - Consequent: the same basic idea again, ending on a stronger cadence (usually a PAC).
  - **Parallel period:** both phrases start the same way. **Contrasting period:** they start differently.
- Not every phrase fits these; many are hybrids or unique forms.

### Larger forms

- Common forms:
  - **Strophic (AAA):** the same multi-phrase unit repeated, as in much early rock and roll.
  - **AABA, or 32-bar song form:** an eight-bar strophe twice, a contrasting eight-bar bridge, then the strophe again. Common before the 1970s, and the basis of many jazz standards.
  - **Verse–chorus:** the main lyric and the most memorable music are split between verse and chorus. Optional sections are prechorus, bridge and postchorus. It has dominated rock since the 1960s.
  - **Rondo (ABACA):** a returning main section, as in traditional Brazilian choro.
  - **Binary (AB) and ternary (ABA):** two parts, or a return to the first part after a contrast. Common in dances and classical movements.
  - **12-bar blues:** a harmonic form, repeated as a chorus. See **The blues**.

Example: "Twinkle, Twinkle, Little Star" opens with a four-bar phrase that ends on the tonic. The first eight bars are made of two-bar ideas.

Example: the opening of "Ode to Joy" is a parallel period. Phrase one ends E – D – D (a half cadence on V), phrase two starts the same and ends D – C – C (an authentic cadence on I).

Exercise: write an eight-bar period in D major: an antecedent that ends on V, then a consequent that ends on I.

Exercise: write an eight-bar sentence: a two-bar idea, the same idea a step higher, then four bars that break it into one-bar pieces and end with a cadence.

Sources: Open Music Theory v2, "Foundational Concepts for Phrase-Level Forms", "The Phrase, Archetypes, and Unique Forms", "AABA Form and Strophic Form" and "Verse-Chorus Form"; Farinha, choro dissertation (York University).

## Rhythm and meter
@group Form, rhythm and genre

- **Simple meter** (2/4, 3/4, 4/4) divides each beat into two. **Compound meter** (6/8, 9/8) divides each beat into three.
- Count the subdivision out loud: "1 e & a 2 e & a".
- **Syncopation** stresses weak beats or off-beats.
- **Hemiola** groups two bars of 3/4 as three bars of 2/4.
- **Swing eighths** are written as straight eighths but played unevenly, roughly 2:1, like the first and third notes of a triplet.
- **Backbeat** is the accent on beats 2 and 4 of a 4/4 bar. It is central to jazz, rock, soul and pop.

Exercise: clap one bar of 4/4 with eighth notes, then with triplets. Count each one out loud.

Exercise: play a scale in straight eighths, then swung. Then clap on 2 and 4 while you play.

Sources: Open Music Theory v2, "Swing Rhythms".

## Notation and lead sheets
@group Form, rhythm and genre

- A lead sheet shows the melody and chord symbols above the staff. Chord symbols name chords directly, without reference to a key.
- **Default qualities.** Unless the symbol says otherwise:
  - A triad is major (C is C E G).
  - An added seventh is minor (C7 is C E G B♭).
  - Every other extension is major or perfect (C9 has D, not D♭).
- **The five parts of a chord symbol**, in order:
  1. The triad: C, C– or Cm (minor), C° or Cdim, C+ or Caug, Csus.
  2. A sixth or seventh: 6, 7, maj7 (or Δ7).
  3. Natural extensions: 9, 11, 13.
  4. Altered notes: ♭9, ♯9, ♯11, ♭5, ♯5, ♭13.
  5. A bass note after a slash.
  - Example with all five: CΔ9♯11/D is C E G B D F♯ with D in the bass.
- **Quirks to memorise:**
  - An extension implies the seventh and the extensions below it. C9 includes B♭; C13 implies B♭, D and F.
  - In practice a C13 with a major third leaves out the eleventh (F clashes with E).
  - C°7 is fully diminished (C E♭ G♭ B♭♭). The half-diminished chord is written Cø7 or Cm7♭5.
  - Do not write CΔ for a plain triad: Δ means a major seventh.
  - C6 is a triad with a major sixth. C6/9 adds the ninth. A 6 chord can usually be treated like a maj7 chord when improvising.
  - Cadd9 is a triad with a ninth and no seventh. C5 is a power chord (no third).
- **Slash chords** are either inversions (C/E) or a non-chord bass for colour (CΔ7/D♭). A polychord, written like a fraction with one chord over another, is different: it stacks two complete chords.
- Read repeats, endings and D.C./D.S. instructions in full before playing.
- To transpose a sheet, move every root by the same interval. Keep the Roman numerals, then rebuild the chords.

{{chords: C Cm7 C7 Cmaj7 Cadd9 Csus4 C/G | guitar piano | One root, seven chord symbols: hear what each suffix adds or changes.}}

Exercise: write the chord symbols for a twelve-bar blues in F with dominant sevenths. Then transpose them up a major third.

Exercise: spell every note of C9, Cm11, C13 (as played, without the eleventh), Cø7 and C6/9.

Sources: Open Music Theory v2, "Chord Symbols"; Jazz Theory (MTC130), "Understanding Chord Symbols".

## Reharmonisation
@group Harmonic movement

- Reharmonising replaces the chords under a melody. Keep the melody notes as chord tones or extensions.
- Method: pick a melody note, find the chords that contain it, then choose the one with the function you want.
- Tools: secondary dominants, tritone substitutions, borrowed chords, passing diminished chords.

Example: "Twinkle, Twinkle" as C – F – C – G – C can become C – A7 – Dm – G7 – C, with the same melody.

Exercise: reharmonise a four-bar melody of your choice in two different ways.

## Counterpoint basics
@group Form, rhythm and genre

- Counterpoint combines independent melodic lines.
- Teaching usually starts from a **cantus firmus**: a given, slow line in whole notes. A second line is written against it.
- Consonances:
  - Perfect: unison, fifth, octave.
  - Imperfect: third, sixth.
  - The fourth counts as a dissonance against the bass.
- Types of motion between two lines: contrary (opposite directions, the best for independence), oblique (one line holds), similar, and parallel.
- Avoid parallel fifths and octaves, and avoid reaching a fifth or octave by similar motion with a leap in the top voice ("hidden" or "direct" fifths and octaves).

### The five species

Each species adds one new rhythmic possibility:
1. **First species:** note against note. Only consonances. Start and end on a perfect consonance; prefer imperfect consonances in between.
2. **Second species:** two notes against one. The downbeat is consonant; the second note may be a dissonance if it is a **passing tone** (filling a third by step).
3. **Third species:** four notes against one. Adds the **neighbour tone** (step away and back) and the **cambiata**, a set figure that leaves a dissonance by leap.
4. **Fourth species:** the line is syncopated, tied over each barline. This creates **suspensions**: a note held over the change, made dissonant, then resolved down by step (7–6, 4–3, and 9–8 or 2–3 against the bass).
5. **Fifth species (florid):** a free mix of all the above, closest to real music.

Example: against the cantus firmus C D F E D C, the line C B A C B C works in first species. The intervals are octave, sixth, third, sixth, sixth, octave. Most moves are contrary, the two sixths in a row are allowed (imperfect consonances), and B rises to C at the end as a leading tone. A line like G A … would fail at once: C–G then D–A are parallel fifths.

Exercise: write a first-species line above the cantus firmus C D F E D C. Label every interval and check for parallel fifths and octaves.

Exercise: rewrite your line in fourth species, tying each note over the barline, and find where a 7–6 suspension appears.

Sources: Open Music Theory v2 (counterpoint unit); Prout, Counterpoint: Strict and Free (public domain).

## Ear training: chord types and inversions
@group Ear and practice

- Chord quality is heard in the third:
  - Major is bright.
  - Minor is dark.
  - Diminished is tense.
  - Augmented is floating.
- A dominant seventh is recognised by its tritone and its pull to resolve.
- Inversions are heard in the bass: the lowest note is the one that sounds like the chord's base.
- Method: play a chord, sing the bass, sing the top note, then name the quality.

{{chords: C Cm Caug Cdim | guitar piano | The four qualities on C for ear practice: play each one, sing its bass and top note, then name it.}}

Exercise: play random triads and identify quality and inversion without looking. Repeat with twenty chords.

## Practice principles
@group Ear and practice

- Play every concept on your instrument. Reading alone is not enough.
- Start slowly with a metronome. Speed comes after accuracy.
- Keep a notebook of progressions you like, and analyse each one with Roman numerals.
- Transpose everything. A concept learned in one key is only half learned.

## Creative chord choices: the seven strands
@group Harmonic movement

Adapted from *Creative Chord Choices* by Michael K. A key centre has more chords available than its seven diatonic ones. Seven families of chords can attach to a key, and each one is a route back home. The strands are equal. Examples are in C major.

The seven strands:
1. Diatonic chords.
2. Secondary dominants.
3. Modal interchange (borrowed chords).
4. ii–V progressions.
5. Tritone substitutions.
6. Diminished chords.
7. V alternatives.

### Strand 1: diatonic chords

- These exist natively in the key. They are the home base.
- Every other strand returns to them.

Exercise: write a four-chord progression in C that ends on C. Play it in G, D and F.

### Strand 2: secondary dominants

- A secondary dominant is the dominant of a diatonic chord, written V/x.
- Each one sits a fifth above its target, so it pulls to it.
- The tonic is the exception: its dominant is already diatonic.

{{chords: C E7 Am7 A7 Dm7 D7 G7 C | guitar piano | The chain C – E7 – Am7 – A7 – Dm7 – D7 – G7 – C: each dominant falls a fifth to its target.}}

Exercise: replace each secondary dominant in the example with its target chord. Listen to what is lost.

### Strand 3: modal interchange

- Modal interchange borrows chords from another mode with the same tonic, then returns home.
- The author mostly uses three minor modes: Dorian, Phrygian and Aeolian.
- Think in scale degrees. The same numbers work in every key.

The most used options, and the mode each one comes from:
- bII maj7 (Phrygian).
- II ø (Aeolian).
- bIII maj7 (Dorian or Aeolian).
- IV m7 (Aeolian or Phrygian).
- V m7 (Aeolian or Dorian).
- V ø (Phrygian; used rarely).
- bVI maj7 (Aeolian or Phrygian).
- bVII 7 (Aeolian).

In C major these are D♭maj7, Dø, E♭maj7, Fm7, Gm7, Gø, A♭maj7 and B♭7.

{{chords: Dbmaj7 Dø Ebmaj7 Fm7 Gm7 Gø Abmaj7 Bb7 | guitar piano | The borrowed chords available in C major, from C minor and the other modes on C.}}

Some of these overlap with diatonic chords, so the list is a set of colours rather than new chords.

Exercise: write a four-bar progression in C with one chord from this list per bar. Name each one's mode.

### Strand 4: ii–V progressions

- Any secondary dominant can be preceded by the ii chord of its target. That pair is a ii–V.
- Major ii–V: in C, heading to F, use Gm7 (the ii of F), then C7 (the V of F).

{{chords: Gm7 C7 F | guitar piano | A ii–V aimed at F (IV) instead of the tonic.}}

- Minor ii–V: when the target is minor, the ii is half-diminished and the V is altered. In C heading to Am: Bø, then E7alt.

{{chords: Bø E7alt Am | guitar piano | A minor ii–V aimed at Am (vi).}}

The author also uses these ii–Vs, named by their relation to each other:
- Backdoor: Fm7 – B♭7 – C. Borrowed from E♭ major.
- Tritone: A♭m7 – D♭7 – C.
- Am7 – D7 – F.
- Bm7 – E7 – F.

{{chords: Fm7 Bb7 C | guitar piano | The backdoor ii–V: Fm7 – B♭7 resolving to C.}}

Exercise: for each non-standard ii–V, find the diatonic ii and V it borrows. Then write one of your own that resolves to F.

### Strand 5: tritone substitutions

- Any dominant seventh can be replaced by the one a tritone away. The two share the same tritone, with roles swapped.
- The tritone is the only interval that is the same whether you go up or down.
- A tritone substitute sits a half step above its target. Habit: play a dominant seventh a half step above the chord you are heading to.

The secondary dominants above, with tritone substitutions: C – B♭7 – Am – G♭7 – F – A♭7 – G. Each substitute leads by a half step.

{{chords: C Bb7 Am Gb7 F Ab7 G | guitar piano | Each secondary dominant replaced by its tritone substitute: every substitute slides down a half step into its target.}}

Exercise: play both versions. Name the half step in each substitution.

### Strand 6: diminished chords

- A diminished seventh is built from stacked minor thirds. It is not diatonic to any major key, so it works like a secondary dominant.
- It is closely related to a dominant seventh: lower one of its notes by a half step and you get a dominant chord.
- Rule: for any chord you are heading to, play a diminished seventh a semitone below it. Its note a semitone below the target resolves up.

Example: C♯°7 leads to Dm, because C♯ resolves up to D.

{{chords: C#o7 Dm | guitar piano | C♯°7 to Dm: the diminished chord acting as a leading-tone chord.}}

Exercise: for each diatonic chord of C, play the diminished seventh a semitone below it, then the chord. Note which bass sounds best.

### Strand 7: V alternatives

- These non-diatonic chords can replace the V (G7 in C) and still lead home.
- Raise the root of G7 by a half step: G♯°7. All four of its spellings lead to C.
- Lower one note of G♯°7 by a half step to get dominant chords:
  - A♭ to G gives G7.
  - B to B♭ gives B♭7.
  - D to D♭ gives D♭7.
  - F to E gives E7, which the author does not use.
- Raising one note of the diminished chord by a half step gives four chords, each with two names: Bø (= Dm6), Dø (= Fm6), Fø (= A♭m6) and G♯ø (= Bm6).

{{chords: Abo7 Bb7 Db7 E7 | guitar piano | G♯°7 (spelled A♭°7) and the dominants you get by lowering one of its notes a half step: B♭7, D♭7 and E7 (the fourth is G7 itself).}}

{{chords: Bø Dø Fø G#ø | guitar piano | The four chords you get by raising one note of G♯°7: each is a half-diminished chord that is also a minor sixth (Bø = Dm6, Dø = Fm6, Fø = A♭m6, G♯ø = Bm6).}}

Exercise: play G7 – C, then each V alternative – C. Rate how strongly each one pulls home.

### Using the strands together

- Keep returning to the key centre. Each strand adds or replaces one chord, which can change a progression a lot.
- Learn the sound of each movement, such as bVI – bVII – I or ii–V/IV. You will then hear them in other music.
- Simple progressions are valid. Different musicians aim for different results.

Practice routine:
- Pick one key and play its seven diatonic chords.
- Add one strand at a time, always returning to the tonic.
- Improvise a four-bar loop with each strand before moving on.

Exercise: spend a week on each strand. At the end of each week, write a progression that uses it.

Sources: [Modal interchange overview, FaChords](https://www.fachords.com/modal-interchanges/), [Figured bass, Wikipedia](https://en.wikipedia.org/wiki/Inversion_(music)), [Figured bass tips, Jade Bultitude](https://jadebultitude.com/figured-bass/).

## Pop and rock harmonic schemas
@group Genres and styles

A **schema** is a chord pattern that stays recognisable even when a chord is swapped or the pattern starts at a different point. Pop harmony is largely built from a few families of schemas.

### Blues-based schemas

All of these use plagal motion (IV to I) rather than V to I.

- **I – IV vamp:** two chords, very common in R&B and soul.
- **Plagal sigh:** IV – iv – I. The top voice falls 6 – ♭6 – 5 (A – A♭ – G in C), often at the end of a phrase.
- **Double plagal:** ♭VII – IV – I. ♭VII is the "IV of IV". The coda of the Beatles' "Hey Jude" is the best-known example.
- **Extended plagal:** ♭VI – ♭III – ♭VII – IV – I, a chain of plagal moves.

{{chords: F Fm C | guitar piano | The plagal sigh IV – iv – I: the top voice falls A – A♭ – G.}}

### Four-chord schemas

All use I, IV, V and vi, so they sound related. The order is what tells them apart.

- **Doo-wop:** I – vi – IV – V, common in 1950s and 1960s pop. Variation: I – vi – ii – V.
- **Singer/songwriter:** I – V – vi – IV or vi – IV – I – V, common in 1990s songwriting. Heard in the relative minor, it is i – VI – III – VII.
- **Hopscotch:** IV – V – vi – I, common since about 2010.

{{chords: C Am F G | guitar piano | Doo-wop, I – vi – IV – V: the four chords every four-chord schema is built from.}}

### Classical, puff and modal schemas

- **Classical schemas in pop:** the lament (a descending bass line) and the circle-of-fifths sequence.
- **Puff schemas:** I – III♯ – IV, where III is major (E major in C), heading for IV like a deceptive move.
- **Modal schemas:**
  - Mixolydian: ♭VII acts like a dominant. The "subtonic shuttle" rocks ♭VII – I (B♭ – C).
  - Aeolian: ♭VI – ♭VII – i, the Aeolian cadence.
  - Dorian: a major IV with a minor tonic (Am – D).
  - Lydian: a major II with a major tonic (C – D).

{{chords: Bb F C | guitar piano | The double plagal ♭VII – IV – I: two falling fourths into C.}}

Exercise: take one song you know and decide which schema its chorus uses. Then rotate the schema (start it on a different chord) and hear whether it still sounds like the same family.

Sources: Open Music Theory v2, "Blues-Based Schemas", "Four-Chord Schemas", "Puff Schemas" and "Modal Schemas".

## The blues
@group Genres and styles

The blues grew up in the United States in the late 1800s. Together with ragtime, it fed directly into jazz, and it still shapes popular music.

### Harmony and form

- In a standard 12-bar blues, **every chord is a dominant seventh**, including the tonic. That is the main difference from classical harmony, where only V is a dominant seventh.
- Blues harmony leans on plagal motion (IV to I) as much as on V to I.
- **Basic 12-bar blues in F:**
  - Bars 1–4: F7 F7 F7 F7.
  - Bars 5–8: B♭7 B♭7 F7 F7.
  - Bars 9–12: C7 B♭7 F7 C7.
- The lyrics often follow **AAB form**: a line, the same line again (bars 5–8), then an answering line (bars 9–12).
- The blues is a schema, so it survives many changes and still sounds like the blues.

{{chords: F7 Bb7 C7 | guitar piano | The three chords of a blues in F, all dominant sevenths: I7, IV7 and V7.}}

### Variations

- **8-bar and 16-bar blues:** many versions exist. Most 16-bar forms extend part of the 12-bar form.
- **24-bar blues:** usually the 12-bar form with every chord held twice as long.
- **Minor blues:** the tonic and subdominant are minor.
- **Jazz blues (in F):** F7 | B♭7 | F7 | F7 | B♭7 | B♭7 | F7 | F7 | Gm7 | C7 | F7 D7 | Gm7 C7. Bar 2 goes to IV early (a "quick change"), bars 9–10 become ii–V, and the last two bars turn around. Some players use Am7 (iii) instead of F7 in bar 11.
- **Bird blues:** Charlie Parker's "Blues for Alice" (1951) fills the form with ii–V chains. It still reaches IV in bar 5 and keeps the jazz-blues ending.

{{chords: Gm7 C7 F7 D7 | guitar piano | The jazz-blues additions in F: the ii–V of bars 9–10 and the D7 turnaround of bar 11.}}

### Improvising on the blues

A practice order that builds from simple to detailed:
1. Play the minor pentatonic of the key over the whole form (in F: F A♭ B♭ C E♭).
2. Play each chord's triad, in different inversions, and improvise only with triad notes.
3. Play the four-note arpeggios (1 3 5 7) up, down and mixed.
4. Find the **guide tones**, the third and seventh of each chord, and connect them from chord to chord.
5. Learn the chord scales: Mixolydian on the dominant chords, Dorian on the minor chords.
6. Connect the guide tones with scale notes in between, by half step where you can.

{{scalemap: F blues 7 | The F blues scale against an F7 chord: R, 5 and ♭7 are chord tones; the grey ♭3 and ♭5 are the blue notes that rub against the chord.}}

Exercise: compose a 12-bar riff blues in F on the F minor pentatonic. Write a three- or four-bar melody, repeat it in bars 5–8, and write new material for bars 9–12 that returns to the opening idea.

Sources: Open Music Theory v2, "Blues Harmony" and "Blues-Based Schemas"; Jazz Theory (MTC130), "The Blues", "Blues Improv Strategies" and "F Blues Composition Assignment"; BYU-Idaho, blues chapter (8-, 16- and 24-bar forms).

## Jazz harmony and improvisation
@group Genres and styles

Jazz harmony is tonal harmony with every chord expanded: sevenths are the default, extensions are common, and substitutions are part of the language. The details of chord symbols, voicings, substitutions and chord scales each have their own topic; this one connects them.

### The core progressions

- **ii – V – I:** ii7 – V7 – Imaj7, the basic cadence. In C: Dm7 – G7 – Cmaj7.
- **Minor ii – V – i:** iiø7 – V7♭9 – i. In C minor: Dø7 – G7♭9 – Cm.
- **Turnaround:** I – vi – ii – V, which loops back to the top of a form. Each chord can be made a dominant (I – VI7 – II7 – V7).

{{chords: Dm7 G7 Cmaj7 | guitar piano | The major ii–V–I in C.}}

{{chords: Dø G7b9 Cm | guitar piano | The minor ii–V–i in C minor: a half-diminished ii and a V7♭9.}}

### Making it sound like jazz

- Substitute: applied dominants, mixture (iiø7 and V7♭9 in major), tritone substitutions. See **Chord substitution**.
- Voice it: shell voicings (third and seventh), rootless voicings, guide tones moving third to seventh. See **Voicings**.
- Think in chord scales: see **Chord-scale relationships**.

### Bebop scales and the Barry Harris approach

- A **bebop scale** adds one chromatic note to a seven-note scale, so that the chord tones fall on the strong beats of a line of eighth notes.
- Pianist and teacher Barry Harris treats that added note as a full member of the scale, not just a passing note. His **major sixth diminished scale** on C is C D E F G A♭ A B: it alternates the notes of C6 (C E G A) with the notes of a diminished seventh chord (D F A♭ B).
- Harris does not think in modes. To play the notes of E Phrygian, he would think of the C major scale started from its third note.

{{notes: C D E F G Ab A B | piano | The C major sixth diminished scale: the notes of C6 alternating with a diminished seventh chord.}}

### Playing outside

- **Playing outside** means leaving the key on purpose, then returning. One well-documented technique is the **side-slip**: moving a phrase a half step away from the key and back. Miles Davis's playing is a classic source of examples.
- **Superimposition** lays a different chord or scale over the written harmony.

Exercise: over a ii – V – I in C, play only the guide tones, as two lines: F – F – E (third of Dm7, seventh of G7, third of Cmaj7) and C – B – B (seventh of Dm7, third of G7, seventh of Cmaj7). Then add one bebop line per chord with chord tones on beats 1 and 3.

Sources: Open Music Theory v2 (jazz unit: "Chord Symbols", "Jazz Voicings", "Substitutions", "Chord-Scale Theory"); Jazz Theory (MTC130) handouts; Kelly, Rasmussen and Roberts, A Guide to Exploring Jazz Improvisation, Book 1; Caldeira, bebop and Barry Harris thesis (Évora, Portuguese); Dean-Lewis, Playing Outside thesis (City, University of London).

## Rhythm changes and the 32-bar song form
@group Genres and styles

After the blues, the most important jazz form is the 32-bar AABA song form, and its most famous progression is **rhythm changes**.

- **AABA:** an eight-bar A section, repeated, then an eight-bar bridge (B), then A again. Thirty-two bars in all.
- **Rhythm changes** are the chords of George and Ira Gershwin's "I Got Rhythm" (1930). Jazz musicians usually play them in B♭.
- **A section:** a chain of I – vi – ii – V turnarounds. In B♭: B♭ – G7 – Cm7 – F7, repeated with small variations.
- **Bridge:** a chain of dominants moving round the circle of fifths, two bars each: III7 – VI7 – II7 – V7. In B♭: D7 – G7 – C7 – F7.
- Players embellish both sections freely. Famous bridge variations include Sonny Stitt's "The Eternal Triangle".
- Tunes on rhythm changes include "Anthropology", "Oleo", "Moose the Mooche", "Cotton Tail", "Lester Leaps In" and "Rhythm-a-Ning".

{{chords: Bb G7 Cm7 F7 | guitar piano | The A-section turnaround of rhythm changes in B♭.}}

{{chords: D7 G7 C7 F7 | guitar piano | The bridge: four dominants moving round the circle of fifths.}}

Exercise: write a Roman numeral analysis of rhythm changes in B♭, then transpose it to F. Compose an eight-bar A-section melody over it.

Sources: Jazz Theory (MTC130), "Rhythm Changes and the 32-bar Song Form"; Open Music Theory v2, "AABA Form and Strophic Form".

## Choro and samba
@group Genres and styles

Choro and samba are two of the main traditions of Brazilian popular music, both from Rio de Janeiro. They share instruments (guitar, seven-string guitar, cavaquinho, pandeiro) and much of their harmony.

### Choro

- Traditional choro is in **rondo form with three sections**. The choro-samba often has only two: Pixinguinha's "Lamentos" (1928) surprised listeners for exactly that reason.
- The harmony is tonal and busy:
  - Harmonic sequences.
  - Chromatic and stepwise lines in the bass and melody.
  - **Diminished passing chords** between chords a step apart (C – C♯°7 – Dm7), or as neighbours (G – G° – G).
  - Secondary dominants.
- **Baixaria** is the countermelody played in the low register of the guitar, a speciality of the seven-string guitar. It answers and decorates the melody between phrases.

{{chords: C C#o7 Dm7 G7 | guitar piano | A diminished passing chord between I and ii, the choro trademark.}}

### Samba rhythm

- Musicologist Carlos Sandroni describes two rhythmic archetypes in samba:
  - The **tresillo paradigm:** 3 + 3 + 2 pulses, shared with many Afro-Atlantic musics.
  - The **Estácio paradigm:** a 16-pulse pattern grouped 7 + 9 (or 9 + 7). It came with the surdo-and-tamborim batucada of Rio's Estácio generation and became established as the samba rhythm from then on.
- On piano and guitar, samba accompaniment imitates the pandeiro and the cavaquinho: short syncopated figures with many **anticipations** (chords that arrive just before the beat).
- **Partido alto** is a samba style built around improvised verses in a group setting, with its own characteristic accompaniment pattern.

Exercise: play C – C♯°7 – Dm7 – G7 – C with a steady syncopated pattern. Make the diminished chord land just before the beat.

Sources: Farinha, choro piano dissertation (York University); Simas, harmony in waltz, choro and samba (UFPE, Portuguese); Borges, seven-string guitar in choro (UnB, Portuguese); Livramento, the guitar in samba (UDESC, Portuguese), citing Sandroni (2001).

## Bossa nova harmony
@group Genres and styles

Bossa nova peaked between about 1958 and 1962, shaped above all by João Gilberto's guitar and singing. Its harmony sounds new, but a detailed study of its songs shows that it stays tonal.

- **Tonal underneath.** The study compares bossa nova harmonisations of songs with older versions. Where the two versions keep the same root (about three-quarters of the chord pairs), about 82% of the bossa nova sound comes simply from adding notes to the same chord and function. The traditional functions (tonic, subdominant, dominant) are all still there.
- **Recurring devices:**
  - A descending chromatic bass.
  - Chromatic motion inside chords of the same root and function.
  - High pedal notes.
  - Substitute dominants.
  - Descending chromatic lines in the top voice, and parallel chromatic motion.
  - Major seventh chords everywhere.
  - Small chromatic "clichés" on added notes: the ninth falling to the flat ninth, and the thirteenth falling to the flat thirteenth.
- **Voice leading on the guitar.** The guitar part moves in four careful voices, and many chord choices follow from that voice leading rather than from the melody. When the guitar leaves out the third, the chord can sound ambiguous.
- **Performance.** The singer and guitarist share the work equally, with a cool, unforced voice instead of virtuoso display.

{{chords: G9 G7b9 Cmaj7 | guitar piano | The 9 → ♭9 cliché on a dominant, then the resolution.}}

Example: Cmaj7 – A7♭9 – Dm9 – G13 – Cmaj7. Each chord keeps its classical function; the extensions give the colour.

Exercise: take a plain progression (C – Am – Dm – G7) and turn it into bossa nova by adding a seventh or ninth to every chord, then add one 9 → ♭9 cliché on a dominant.

Sources: Gava, The Harmonic Language of Bossa Nova (UNESP, 1994, Portuguese).

## Afro-Cuban clave and salsa
@group Genres and styles

In Afro-Cuban music and salsa, the **clave** is the rhythmic skeleton. Every part has to fit with it, even when nobody plays it.

- The clave is a five-note rhythm over two halves, called **sides**:
  - The **3-side** has three onsets.
  - The **2-side** has two onsets.
  - A tune is in **3-2** or **2-3** clave depending on which side comes first. The opposition of the two sides is the core idea.
- **Son clave** is the default in salsa. Rumba clave and Brazilian clave also exist. In 4/4, 3-2 son clave falls on beat 1, the "and" of 2 and beat 4, then on beats 2 and 3 of the next bar. Rumba clave moves the third note of the 3-side half a beat later.
- Other parts are heard as **with-clave** (onsets on the clave's) or **counter-clave** (against it). That push and pull creates tension and release.
- **Piano montuno** (also called guajeo): a repeating, syncopated piano figure that outlines the harmony and lines up with the clave.
- **Tumbao:** the bass ostinato. It repeats the same 3-side-like rhythm in every bar, with its first note tied over from the previous bar, so on its own it doesn't show which side is which.
- **Cascara:** the pattern played on the side of the timbales.
- In some genres, such as mambo, nobody plays the clave. It is carried by the melody and the accompaniment instead.

Exercise: count 1 & 2 & 3 & 4 & over two bars and clap 3-2 son clave. Then switch to 2-3 by starting on the second bar. Then tap a tumbao rhythm (anticipating each downbeat) against it.

Sources: Bin Md Tarip, Theoretical Perspectives on Clave in Salsa Music (University of British Columbia, 2016).

## R&B and soul harmony
@group Genres and styles

- R&B and soul often sit on a **two-chord vamp**, usually I – IV.
- Chords are richer than in rock: major sevenths, minor sevenths and ninths are normal.
- **Borrowed chords** add colour. A common example is I – ♭VIImaj7 – IVmaj7, three major chords that sound bright and wistful at once.
- **Secondary dominants** such as III7 and VI7 appear briefly, for a beat or two, to colour a transition.
- **Passing diminished sevenths**, taken from jazz, fill the gap between two chords a step apart.

{{chords: Cmaj7 Bbmaj7 Fmaj7 | guitar piano | I – ♭VIImaj7 – IVmaj7: three major seventh chords, bright and wistful.}}

Exercise: build an eight-bar vamp on Cmaj7 – Fmaj7, then add a passing diminished seventh and one borrowed ♭VIImaj7.

Sources: Open Music Theory v2, "Blues-Based Schemas"; Jiang, R&B harmony and chord structures (Atlantis Press). Only one R&B-specific source is in the library so far, so this topic is shorter than the others.

## Flamenco harmony
@group Genres and styles

Flamenco is the music of Andalusia in southern Spain. Its harmony mixes a modal system (often traced to Arab and Andalusian practice) with European chords.

### The flamenco mode

- Most flamenco sits in a **Phrygian** mode, but the tonic chord is **major**. On E: the scale is E F G A B C D, and the home chord is E major (E G♯ B).
- So G and G♯ both appear: G in the melody and the chords that lead home, G♯ in the tonic chord itself. One writer describes the music as moving constantly between E Phrygian and E Phrygian dominant.
- Guitarists often add the ♭2 (F) to the tonic chord, which keeps the Phrygian colour even on the major chord.

{{scale: E phrygian dominant | guitar piano | The flamenco mode on E: Phrygian, with the major third G♯ in the home chord.}}

### The Andalusian cadence

- Four chords falling by step: **Am – G – F – E**.
- **Disputed labelling.** Two readings exist:
  - Tonal: i – ♭VII – ♭VI – V in A minor. E is a dominant that wants to go back to Am.
  - Modal: iv – ♭III – ♭II – I in E Phrygian. E is the tonic, and the cadence ends at home.
  - Flamenco musicians hear E as home, so flamenco studies usually use the modal reading. In pop and classical contexts (the lament bass) the tonal reading is normal.

{{chords: Am G F E | guitar piano | The Andalusian cadence por arriba, landing on E.}}

### Positions (keys)

Guitarists name keys by position, not by note name, and change actual pitch with a capo.
- **Por arriba:** the E position. Cadence Am – G – F – E. Used for soleá.
- **Por medio:** the A position. Cadence Dm – C – B♭ – A. Used for bulerías and many other palos.
- Other positions exist (for example on F♯ and on B), each with its own open-string colour.

{{chords: Dm C Bb A | guitar piano | The same cadence por medio, landing on A.}}

### Compás and cambio

- A **palo** is a flamenco form or style; each has its own rhythm (**compás**), mood and usual position.
- Soleá, bulerías and soleá por bulerías use a **12-beat compás**. A common way to count it puts accents on 3, 6, 8, 10 and 12. Chord changes tend to land on those accents.
- A **cambio** is a move to another tonal area, typically to the relative major (C major in por arriba), with its own V – I, before falling back to the Phrygian home through the Andalusian cadence.
- Some palos, such as many fandangos, put the sung verse in a major key and the guitar interludes in the Phrygian mode.

Example: one simple way to fill a 12-beat cycle por arriba, rocking between the tonic and ♭II so that changes fall near the accents: E (beats 1–2), F (3), E (4–5), F (6), G (7), F (8), E (9–12). A cambio could then go G7 – C before returning F – E. (An illustration, not a transcription of a specific palo.)

Exercise: play the Andalusian cadence por arriba and por medio, landing each chord on the accented beats of the 12-beat count. Then add the ♭2 to each final chord.

Sources: Moore, [The Flamenco Key: Phrygian Mode, Andalucian Cadence, and Cambios](https://pages.ucsd.edu/~moore/solbul.pdf) (UCSD); Manuel, [Evolution and Structure in Flamenco Harmony](https://academiccommons.columbia.edu/doi/10.7916/D8902FFS/download) (Columbia Academic Commons); Wikipedia, [Andalusian cadence](https://en.wikipedia.org/wiki/Andalusian_cadence), [Flamenco mode](https://en.wikipedia.org/wiki/Flamenco_mode) and [Palo (flamenco)](https://en.wikipedia.org/wiki/Palo_(flamenco)); Briscoe, [Un Sabor de Flamenco](https://nicbriscoe.substack.com/p/un-sabor-de-flamenco-part-1-of-2); [Berklee](https://www.berklee.edu/node/2352286). The accent pattern and the positions follow Moore; flamenco teachers differ on details.

## Classical and galant schemas
@group Progression standards

Eighteenth-century musicians learned stock patterns by heart and combined them, much as jazz players learn licks. Modern theorists call them **galant schemas**. Each one is a bass line, a melody line and typical chords, laid out in **stages**. Several names come from the theorist Joseph Riepel (Monte, Fonte, Ponte); others are named after modern theorists (the Meyer). Scale degrees are given as numbers (1 = tonic).

### Opening schemas

- **Romanesca:** bass falls 1 – 7 – 6 – 3 (a leaping version uses 1 – 5 – 6 – 3).
  - Chords: I – V6 – vi – I6. In C: C – G/B – Am – C/E.
  - Pachelbel's Canon is built on a closely related falling pattern: I – V – vi – iii – IV – I – IV – V (in D: D A Bm F♯m G D G A).
- **Do–Re–Mi:** melody 1 – 2 – 3 over bass 1 – 7 – 1. Chords I – V6 – I (C – G/B – C).
- **Meyer:** melody 1 – 7 … 4 – 3, bass 1 – 2 … 7 – 1. Chords I – V4/3 – V6/5 – I (C – G7/D – G7/B – C). A question-and-answer pair in four stages.

{{chords: C G/B Am C/E | guitar piano | The Romanesca: the bass falls C – B – A – E under I – V6 – vi – I6.}}

{{chords: C G7/D G7/B C | guitar piano | The Meyer: I – V4/3 – V6/5 – I, a four-stage question and answer.}}

### Answering and sequential schemas

- **Prinner:** the typical answer to an opening.
  - Bass falls 4 – 3 – 2 – 1. Melody falls 6 – 5 – 4 – 3, a tenth above.
  - Chords IV – I6 – vii°6 – I (F – C/E – Bdim/D – C), often with a 7–6 suspension on the third stage.
  - A common variant inserts V before the last stage: F – C/E – Bdim/D – G7 – C.
  - The **modulating Prinner** moves the same shape up a fifth to reach the dominant key: C – G/B – F♯dim/A – G.
- **Monte:** a rising sequence, "climbing the mountain". V7/IV – IV – V7/V – V (C7/E – F – D7/F♯ – G).
- **Fonte:** a falling sequence, "the fountain". First a minor step, then the same a tone lower in major: V7/ii – ii – V7 – I (A7/C♯ – Dm – G7/B – C).
- **Ponte:** "the bridge". A dominant held over a pedal before the return of the opening: G – G7 over a held G.

{{chords: F C/E Bdim/D G7 C | guitar piano | The Prinner with the extra dominant: bass F – E – D – G – C.}}

{{chords: C7/E F D7/F# G | guitar piano | The Monte: climbing by step, each chord preceded by its own dominant.}}

{{chords: A7/C# Dm G7/B C | guitar piano | The Fonte: falling by step, first to Dm, then a tone lower to C.}}

### Closing schemas

- **Quiescenza:** after a cadence, over a held tonic in the bass. The melody turns ♭7 – 6 – 7 – 1. Chords I7 – IV/I – V7/I – I (C7 – F/C – G7/C – C). It says "this is the end" in many classical and baroque pieces.

{{chords: C7 F/C G7/C C | guitar piano | The Quiescenza: closing chords over a held C in the bass.}}

### Basses and sequences used in every style

- **Lament bass:** a bass falling by step from 1 to 5 in minor.
  - Diatonic: A – G – F – E, harmonised i – v6 – iv6 – V (Am – Em/G – Dm/F – E).
  - Chromatic: A – G♯ – G – F♯ – F – E, the "chromatic fourth" of many baroque laments.
  - Replacing iv6 with an augmented sixth chord on F gives a classic chromatic version.
  - In pop the same bass appears as i – ♭VII – ♭VI – V (Am – G – F – E), which flamenco calls the Andalusian cadence.
- **Circle-of-fifths sequence:** every root falls a fifth.
  - Major: I – IV – vii° – iii – vi – ii – V – I (C F Bdim Em Am Dm G C).
  - Minor: i – iv – VII – III – VI – ii° – V – i (Am Dm G C F Bdim E Am).
  - Its jazz form adds sevenths: see **Jazz standard progressions** ("Autumn Leaves").
- **Rule of the octave:** a standard eighteenth-century way to harmonise a scale in the bass. Root-position chords on 1 and 5; first-inversion and 6/5 chords on most other degrees, so the bass can move by step.

{{chords: Am Em/G Dm/F E | guitar piano | The lament bass A – G – F – E, harmonised.}}

{{chords: C F Bdim Em Am Dm G C | guitar piano | The circle-of-fifths sequence in C: every root falls a fifth.}}

Example: an eight-bar phrase built from schemas in C: Romanesca (C – G/B – Am – C/E), then Prinner (F – C/E – Bdim/D – C), then a cadence (F – G7 – C).

Exercise: write a four-bar melody over a Prinner in G major. Keep the melody a tenth above the bass (E – D – C – B over C – B – A – G).

Exercise: harmonise a falling A minor bass A – G – F – E twice: once with the lament chords, once as the Andalusian cadence. Describe the difference.

Sources: Open Music Theory v2, "Galant Schemas", "Galant Schemas – Summary", "The Rule of the Octave", "Augmented Sixth Chords" and "Classical Schemas (in a Pop Context)". The schema names come from Robert Gjerdingen's *Music in the Galant Style* (2007, not freely available); here they are summarised through Open Music Theory.

## Jazz standard progressions
@group Progression standards

The progressions jazz musicians expect to meet in the standard repertoire. Examples are in C unless stated.

### Cadences

- **Major ii – V – I:** Dm7 – G7 – Cmaj7.
- **Minor ii – V – i:** Dø – G7♭9 – Cm6 (or Cm(maj7)).
- **Tritone ii – V:** Dm7 – D♭7 – Cmaj7. With the substitute's own ii: A♭m7 – D♭7 – Cmaj7.
- **Backdoor:** Fm7 – B♭7 – Cmaj7 (iv7 – ♭VII7 – I). Named by educator Jerry Coker. Some tunes use a major IV instead ("Cherokee").
- **Minor plagal:** Fm6 – Cmaj7. Used as a gentle ending.

{{chords: Dm7 G7 Cmaj7 | guitar piano | The basic major ii–V–I.}}

{{chords: Fm7 Bb7 Cmaj7 | guitar piano | The backdoor cadence iv7 – ♭VII7 – I.}}

### Turnarounds

Two-bar patterns that lead back to the top of a form:
- I – vi – ii – V: C – Am7 – Dm7 – G7.
- I – VI7 – ii – V: C – A7 – Dm7 – G7 (A7 is V/ii).
- iii – VI7 – ii – V: Em7 – A7 – Dm7 – G7. The ii is tonicised with its own ii – V.
- I – ♯I°7 – ii – V: C – C♯°7 – Dm7 – G7 (the diminished replaces A7).
- **Tritone turnaround:** I – ♭III7 – ♭VI7 – ♭II7 (C – E♭7 – A♭7 – D♭7). Every chord after I is the tritone substitute of the I – VI7 – II7 – V7 version. Tadd Dameron's "Lady Bird" ends with a close relative (Cmaj7 – E♭7 – A♭maj7 – D♭7).

{{chords: C A7 Dm7 G7 | guitar piano | The turnaround I – VI7 – ii – V.}}

{{chords: C Eb7 Ab7 Db7 | guitar piano | The tritone turnaround: every chord after I is a tritone substitute.}}

### Cycle progressions

- **Ragtime progression:** III7 – VI7 – II7 – V7 – I (E7 – A7 – D7 – G7 – C). Each dominant resolves to the next, round the circle of fifths. Found in ragtime and far beyond: "Sweet Georgia Brown" and Sonny Rollins's "Doxy" use it, and so does the bridge of rhythm changes.
- **Diatonic cycle with the relative minor:** ii – V – I – IV – iiø – V – i. In G minor / B♭ major ("Autumn Leaves"): Cm7 – F7 – B♭maj7 – E♭maj7 – Am7♭5 – D7♭9 – Gm. A circle-of-fifths sequence with sevenths, landing first in the major key, then in its relative minor.
- **Cycle plus a shift:** "All the Things You Are" opens Fm7 – B♭m7 – E♭7 – A♭maj7 – D♭maj7, a cycle in A♭, then G7 – Cmaj7 jumps to a new key a major third away.

{{chords: E7 A7 D7 G7 C | guitar piano | The ragtime progression: dominants round the circle of fifths into C.}}

{{chords: Cm7 F7 Bbmaj7 Ebmaj7 Am7b5 D7b9 Gm | guitar piano | The "Autumn Leaves" cycle: a ii–V–I in B♭, then a minor ii–V–i in G minor.}}

### Minor-key devices

- **Line cliché:** a minor chord held while one voice falls chromatically: Cm – Cm(maj7) – Cm7 – Cm6 (C – B – B♭ – A). Often the line is put in the bass instead.
- **Minor turnaround:** i – VI7 – iiø – V7 (Cm – A♭7 – Dø – G7). A♭7 here doubles as a German augmented sixth.

{{chords: Cm Cm/B Cm/Bb Cm/A | guitar piano | The line cliché with the falling line in the bass: C – B – B♭ – A under a C minor chord.}}

### Coltrane changes

- John Coltrane's "Giant Steps" (1960) moves between three keys a **major third** apart: B, G and E♭. Each new key is reached through its own V7 or ii – V.
  - Opening: Bmaj7 – D7 | Gmaj7 – B♭7 | E♭maj7 | Am7 – D7 | Gmaj7 …
- The same idea can replace a plain ii – V – I. In C: Dm7 – E♭7 – A♭maj7 – B7 – Emaj7 – G7 – Cmaj7. The three tonics C, A♭ and E split the octave into equal major thirds. Coltrane used this in "Countdown", a reworking of "Tune Up".

{{chords: Bmaj7 D7 Gmaj7 Bb7 Ebmaj7 | guitar piano | The opening of "Giant Steps": tonics B, G and E♭, a major third apart.}}

### Modal jazz

- Chords last many bars and are defined by a mode, not by cadences.
- **"So What"** (Miles Davis, 1959): 32-bar AABA. The A sections are D Dorian (Dm7), the bridge moves up a half step to E♭ Dorian (E♭m7). John Coltrane's "Impressions" uses the same plan.
- The **"So What chord"**, associated with Bill Evans: three stacked fourths with a major third on top. Over D: E A D G B.
- Modal tunes favour quartal voicings, sus chords and pedal points.

Example: a 32-bar chorus in C that uses five devices: bars 1–8 a cycle (Cmaj7 – A7 – Dm7 – G7, then Em7 – A7 – Dm7 – G7), bars 9–16 the same with a backdoor ending (Fm7 – B♭7), bridge as the ragtime progression, last A with a tritone turnaround.

Exercise: play each turnaround in the list in three keys (C, F, B♭). Then improvise four bars on each, using only chord tones.

Exercise: rewrite "Dm7 – G7 – Cmaj7" in five ways: tritone ii – V, backdoor, minor ii – V, Coltrane substitution, and minor plagal.

Sources: Open Music Theory v2, "ii–V–I" (turnarounds) and "Chord-Scale Theory" (Giant Steps); Hutchinson, Music Theory for the 21st-Century Classroom ("Mr. P.C." and the German sixth); Wikipedia, [Coltrane changes](https://en.wikipedia.org/wiki/Coltrane_changes), [Giant Steps](https://en.wikipedia.org/wiki/Giant_Steps_(composition)), [Backdoor progression](https://en.wikipedia.org/wiki/Backdoor_progression), [Ragtime progression](https://en.wikipedia.org/wiki/Ragtime_progression) and [So What](https://en.wikipedia.org/wiki/So_What_(Miles_Davis_composition)); [Learn Jazz Standards, backdoor progression](https://www.learnjazzstandards.com/blog/learning-jazz/jazz-theory/backdoor-progression/); Évora jazz piano trio thesis ("Autumn Leaves" transcription). The exact voicing Evans played on "So What" is not confirmed by a transcription; the stacked-fourths shape is the standard description.

## Gospel progressions
@group Progression standards

**Source note:** these come from widely used teaching sites, not from scholarly studies. The library still has no academic gospel source, so treat details as common practice rather than established fact.

Gospel players name chords by scale-degree numbers, so the progressions are known as "1–4", "2–5–1", "7–3–6" and so on. Examples in C.

### Core moves

- **1–4 walk-up:** move from I to IV by step through ii and iii: C – Dm7 – Em7 – F. Often with passing slash chords (C – Dm7 – C/E – F).
- **2–5–1:** Dm7 – G7 – C, usually with extensions and altered dominants (G13, G7♭9).
- **3–6–2–5–1:** Em7 – A7 – Dm7 – G7 – C. A cycle into the tonic; A7 is often altered.
- **7–3–6:** Bø – E7alt – Am7. A minor ii – V into vi, which then often continues into 2–5–1.
- **Plagal "amen" endings:** F – C, and the darker F – Fm6 – C (IV – iv6 – I).
- **Backdoor ending:** B♭7 – C (♭VII7 – I).

{{chords: C Dm7 Em7 F | guitar piano | The 1–4 walk-up: C to F by step through Dm7 and Em7.}}

{{chords: Bø E7alt Am7 | guitar piano | The 7–3–6: a minor ii–V into Am7.}}

### Bass walk-ups

- From 2 up to 4: D – E – F under Dm7 – C/E – F.
- From 2 up to 5: D – E – F – F♯ – G under Dm7 – C/E – F – F♯°7 – C/G (or G7).
- The diminished chord on the raised fourth (F♯°7) is a gospel favourite on the way to the dominant or to C/G.

{{chords: Dm7 C/E F F#o7 C/G | guitar piano | The bass walk-up from 2 to 5: D – E – F – F♯ – G.}}

Example: a full ending in C: C – Em7 – A7 – Dm7 – G7 – C, then the amen: F – Fm6 – C.

Exercise: play the 1–4 walk-up in C, F and G. Then insert a 7–3–6 before the 2–5–1 of a cadence and hear how much further from home it starts.

Sources: [Hear and Play, the 1–4 walk-up](https://www.hearandplay.com/main/classic-1-4-walk-up-chord-progression); [Pianote, gospel piano 101](https://www.pianote.com/blog/gospel-piano-101/); [PianoGroove, gospel progressions](https://www.pianogroove.com/?p=5342).

## Neo-soul and modern R&B progressions
@group Progression standards

### Chord colour first

- Extended chords are the default: minor ninths and elevenths on ii and vi, major ninths on I and IV, thirteenths on dominants.
- Thirds are sometimes left out, so chords float between major and minor.
- Progressions are often familiar (ii – V – I, IV – I) with these colours: Dm9 – G13 – Cmaj9.

{{chords: Dm9 G13 Cmaj9 | guitar piano | ii–V–I with neo-soul colours: minor ninth, thirteenth, major ninth.}}

### Standard moves

- **Minor plagal:** IVmaj7 – iv6 – I. In G: Cmaj7 – Cm6 – G. A softer replacement for V – I.
- **Three major chords:** I – ♭VIImaj7 – IVmaj7 (C – B♭maj7 – Fmaj7), bright and wistful at once.
- **Passing diminished:** a diminished seventh between two chords a whole step apart: Dm7 – E♭°7 – Em7.
- **Dorian vamp:** i9 – IV9 (Cm9 – F9). The major IV with a minor tonic gives the Dorian sound.

{{chords: Cmaj7 Cm6 G | guitar piano | The minor plagal move IVmaj7 – iv6 – I (in G).}}

{{chords: Dm7 D#o7 Em7 | guitar piano | A passing diminished chord between ii and iii.}}

### The "Just the Two of Us" progression

- Grover Washington Jr. and Bill Withers's "Just the Two of Us" (1980) loops D♭maj7 – C7 – Fm7 (often followed by E♭m7 – A♭7 or Fm7 – E♭7 back to the top).
- **Disputed key.** Some analyses read it in F minor (♭VImaj7 – V7 – i7). Japanese pop theory names it from A♭ major (IVmaj7 – III7 – vi7), where it is called the "Just the Two of Us progression", a close relative of the royal road (see **Pop loops, EDM and the royal road**).
- Either way, the core is a major seventh chord falling a half step to a dominant that resolves to a minor chord.

{{chords: Dbmaj7 C7 Fm7 | guitar piano | The "Just the Two of Us" loop.}}

Example: an R&B eight-bar loop in G: Cmaj7 – Cm6 – Gmaj7 – Em9 | Am9 – D13 – Gmaj7 – G7.

Exercise: take a four-chord pop loop (C – G – Am – F) and turn it into neo-soul: add ninths, swap F for Fmaj7 – Fm6, and leave the third out of one chord.

Sources: Jiang, R&B harmony and chord structures (Atlantis Press), for IVmaj7 – iv6 – I, I – ♭VIImaj7 – IVmaj7 and the passing diminished; [Hooktheory, Just the Two of Us](https://www.hooktheory.com/theorytab/view/grover-washington-jr-and-bill-withers/just-the-two-of-us); [MuseScore, the jazz chords of Just the Two of Us](https://musescore.com/news/features/the-jazz-chords-of-just-the-two-of-us-a-guide-to-extensions-and-voice-leading/); [eMastered, neo-soul progressions](https://emastered.com/blog/neo-soul-chord-progressions); Open Music Theory v2, "Modal Schemas" (Dorian IV).

## Country, bluegrass and the Nashville numbers
@group Progression standards

### Progressions

- **I – IV – V** is the core, inherited from old-time and folk music. Chords are mostly major triads and dominant sevenths.
- Common orderings: I – IV – I – V – I; I – V – IV – I; V – IV – I; I – V – IV – V.
- With a minor chord: I – vi – IV – V, vi – IV – I – V, I – ii – V, and I – iii – IV.
- **II7 (V/V):** a major II before V is a country and bluegrass signature: G – A7 – D7 – G.
- **Ragtime progression:** III7 – VI7 – II7 – V7 – I (B7 – E7 – A7 – D7 – G in G). Common in bluegrass and western swing; Reverend Gary Davis's "Salty Dog" uses it.

{{chords: G C D7 | guitar piano | I – IV – V7 in G, the core of country.}}

{{chords: G A7 D7 G | guitar piano | The country II7 (V/V) move: G – A7 – D7 – G.}}

### The Nashville Number System

- Session charts in Nashville write chords as **Arabic numbers** for scale degrees: 1, 4, 5. The same chart works in any key, so a singer can ask for a new key and the band reads the same page.
- Popularised in the late 1950s by Neal Matthews Jr. of the Jordanaires, building on the shape-note and scale-degree traditions.
- Conventions (details vary between players):
  - Minor chords: a dash or "m" after the number (6-).
  - Qualities and extensions are added as usual (5⁷, 4maj7).
  - Inversions use a slash: 1/3 is the I chord with its third in the bass.
  - Each number usually means one bar; several numbers grouped together share a bar.
  - Extra symbols mark pushes (anticipations) and held chords.

Example: a verse chart "1 1 4 1 | 1 1 5 5 | 1 1 4 4 | 1 5 1 1" in G is G G C G | G G D D | G G C C | G D G G. In A it is the same chart read with A, D and E.

Exercise: write a 16-bar country song chart in numbers, using I – IV – V and one II7. Play it in G, then in E without rewriting the chart.

Sources: Wikipedia, [Nashville Number System](https://en.wikipedia.org/wiki/Nashville_Number_System) and [Ragtime progression](https://en.wikipedia.org/wiki/Ragtime_progression); [FaChords, Nashville number system](https://fachords.com/nashville-number-system); [Uberchord, country progressions](https://www.uberchord.com/?p=17072).

## Rock and metal progressions
@group Progression standards

### Rock

- Rock often replaces V – I with **plagal** and **modal** motion:
  - **Mixolydian:** I – ♭VII – IV – I (D – C – G – D). ♭VII is "IV of IV", so this is a double plagal chain.
  - **Aeolian cadence:** ♭VI – ♭VII – I (A♭ – B♭ – C). The tonic can be major (a Picardy-like lift) or minor.
  - **Aeolian shuttle:** i – ♭VII – ♭VI – ♭VII (Am – G – F – G).
  - **Subtonic shuttle:** I – ♭VII rocking back and forth.
  - **Borrowed ♭III:** I – ♭III – IV (E – G – A), a blues-rock staple from the minor pentatonic.
- **Power chords** (root and fifth, written 5) are the default sound of distorted guitar.

{{chords: D C G D | guitar piano | Mixolydian rock: I – ♭VII – IV – I in D.}}

{{chords: Ab Bb C | guitar piano | The Aeolian cadence ♭VI – ♭VII – I.}}

### Metal

- Scholar Esa Lilja argues that metal harmony tends towards **plagal** motion and the darker modes (Aeolian, Phrygian, Locrian), while distortion makes even power chords sound major-tinted. The scale is minor; the chords sound bright and heavy at once.
- Typical progressions and riffs (examples on E, the open low string):
  - **Aeolian:** i – ♭VI – ♭VII (Em – C – D), often as E5 – C5 – D5.
  - **Phrygian:** i – ♭II (E5 – F5). The half step above the tonic is the darkest sound in the style.
  - **Tritone:** i – ♭V (E5 – B♭5), from the Locrian mode and the blues ♭5.
  - **Pedal riffs:** a repeated low tonic with chords or single notes moving above it.
  - **Chromatic riffs:** power chords sliding by half step.
- Each metal subgenre has its own harmonic habits; one recent study found clear signatures per subgenre.

{{chords: E5 C5 D5 | guitar piano | The Aeolian metal riff i – ♭VI – ♭VII on E.}}

{{chords: E5 F5 | guitar piano | The Phrygian move i – ♭II: a half step above the tonic.}}

Example: a riff in E: E5 (two bars, with open-string pedal) – F5 – E5 – C5 – D5 – E5.

Exercise: write one four-bar riff for each of the three metal modes (Aeolian, Phrygian, Locrian) on the open E string. Name the chord that gives each mode away.

Sources: Open Music Theory v2, "Blues-Based Schemas" and "Modal Schemas"; Lilja, [Harmonic function and modality in classic heavy metal](https://uis.brage.unit.no/uis-xmlui/handle/11250/3047843) (2019) and [conference paper](https://iipc.utu.fi/MHM/Lilja2.pdf) (2015); [McGill paper on rock harmony](https://escholarship.mcgill.ca/downloads/73666866p) (double-plagal and Aeolian progressions); [Huddersfield thesis on 21st-century metal](https://pure.hud.ac.uk/en/studentTheses/harmonic-structures-of-21st-century-heavy-metal/). The specific riff types are common practice; the sources discuss modes and function more than named riffs.

## Pop loops, EDM and the royal road
@group Progression standards

For the classic four-chord pop schemas (doo-wop, singer/songwriter, hopscotch), see **Pop and rock harmonic schemas**.

### EDM loops

- Dance music usually repeats one four-bar loop for most of a track. Tension comes from the arrangement (builds, breakdowns, drops), not from changing the chords.
- Most loops are in **minor**. Common ones, in A minor:
  - i – VI – III – VII: Am – F – C – G. The same chords as the pop vi – IV – I – V, started on the minor chord.
  - i – VII – VI – VII: Am – G – F – G (the Aeolian shuttle).
  - i – III – VII – VI: Am – C – G – F.
  - i – VI – iv – VII: Am – F – Dm – G.
- **Source note:** these lists come from producer guides, not corpus studies. One vendor reports that 90% of the tracks in its own dataset use a minor tonic; treat that as one dataset, not a general fact.

{{chords: Am F C G | guitar piano | The common EDM minor loop i – VI – III – VII.}}

### J-pop: the royal road

- The **royal road progression** (ōdō shinkō) is the signature progression of Japanese pop: **IVmaj7 – V7 – iii7 – vi**. In C: Fmaj7 – G7 – Em7 – Am.
  - It avoids the tonic, so it keeps moving. iii7 – vi works like a soft V/vi – vi.
  - Extended form: IVmaj7 – V7 – iii7 – vi – ii7 – V7 – I.
  - A common variant makes iii a dominant (E7), which turns it into a true V/vi.
  - Minor-key forms: ♭VImaj7 – ♭VII7 – v7 – i, and iv7 – v7 – ♭IIImaj7 – ♭VI.
- The **Komuro progression**, vi – IV – V – I (Am – F – G – C), is named after producer Tetsuya Komuro, who used it heavily in the 1990s.

{{chords: Fmaj7 G7 Em7 Am | guitar piano | The royal road IVmaj7 – V7 – iii7 – vi in C.}}

Example: a J-pop chorus in C: Fmaj7 – G7 – Em7 – Am | Dm7 – G7 – C – C.

Exercise: play the royal road in C, then the variant with E7. Then rewrite an EDM loop (Am – F – C – G) as the royal road in A minor's relative major and compare the mood.

Sources: [Violet Recording, EDM progressions](https://violetrecording.com/edm-chord-progressions/); [Sample Focus, popular EDM progressions](https://blog.samplefocus.com/blog/the-most-popular-chord-progressions-in-edm); [Mixed In Key, best chords for EDM](https://mixedinkey.com/captain-plugins/wiki/best-chords-for-edm/); Wikipedia, [Royal road progression](https://en.wikipedia.org/wiki/Royal_road_progression); [Music Theory Online article on the royal road](https://mtosmt.org/issues/mto.26.32.1/mto.26.32.1.li.php); Open Music Theory v2, "Four-Chord Schemas". The Komuro name is common in Japanese theory writing but not covered by the sources above.

## Reggae, ska and rocksteady
@group Progression standards

### Style and rhythm

- **Ska** (early 1960s Jamaica) was fast, with prominent horns. It slowed into **rocksteady** in the mid-1960s, with more romantic lyrics and less horn. **Reggae** followed, with simpler chords and the bass brought to the front.
- The **skank:** short chords on the off-beats, usually on guitar and keyboard, while bass and drums stress the beats.
- The **one drop:** the drummer leaves beat one empty and hits kick and snare (often a rim click) together on beat three.

### Progressions

- Harmony is simple, so the groove and the bass line carry the song.
  - I – IV: G – C (roots and one-drop).
  - I – IV – V – IV: G – C – D – C (roots and ska).
  - I – ii: a two-chord vamp a step apart (G – Am).
  - Minor versions: i – iv (Am – Dm).
- **Sources disagree** on which two-chord vamp is the most typical (I – IV or I – ii), and many famous songs break these patterns.

{{chords: G C D C | guitar piano | The roots and ska progression I – IV – V – IV.}}

Example: an eight-bar roots verse in G: G – C – G – C | G – C – D – C, with every chord played as a short off-beat skank.

Exercise: play I – IV in G with chords only on the "and" of each beat. Then add a one-drop pattern by tapping beat three only.

Sources: Hutchinson, Music Theory for the 21st-Century Classroom, "Accompanimental Textures" (reggae off-beats); [Splice, reggae chord progressions](https://splice.com/blog/reggae-chord-progressions/); [Orphiq, reggae chord progressions](https://orphiq.com/resources/reggae-chord-progressions); [Guitar World, Bob Marley rhythm styles](https://guitarworld.com/lessons/bob-marley-reggae-rhythm-guitar); Wikipedia, [Reggae](https://en.wikipedia.org/wiki/Reggae) and [One drop rhythm](https://en.wikipedia.org/wiki/One_drop_rhythm).

## Celtic and modal folk
@group Progression standards

### Modes

- Irish and Scottish traditional tunes use four modes: **Ionian** (major), **Mixolydian**, **Dorian** and **Aeolian**. When players call a tune "modal", they usually mean Dorian.

### Chords

- **Dorian and Aeolian tunes:** a minor home chord and a major chord a step below.
  - E Dorian: Em – D. A Aeolian: Am – G, sometimes with F.
- **Mixolydian tunes:** two major chords a step apart.
  - A Mixolydian: A – G. D Mixolydian: D – C.
- **Major tunes:** an eight-bar part starts on I and moves to IV or V as the melody demands.
- **Accompaniment is light.** The melody comes first, and there is no set chord progression for most tunes; different players harmonise the same tune differently.
  - Guitar and bouzouki players use drones, power chords and open voicings that leave the mode to the melody.
  - Many play countermelodies instead of block chords.
  - DADGAD tuning (guitar) and GDAD (bouzouki) make these open sounds easy.

{{chords: Em D | guitar piano | Dorian folk harmony: a minor home chord and a major chord a step below.}}

{{chords: A G | guitar piano | Mixolydian folk harmony: two major chords a step apart.}}

Example: an E Dorian reel, eight bars: Em | Em | D | D | Em | Em | D | Em.

Exercise: take a Dorian tune you know and accompany it three ways: with Em – D, with E5 – D5 power chords, and with a held E drone only.

Sources: [Slow Players, modes and keys](https://slowplayers.org/modes-keys/); Wikipedia, [Irish traditional music](https://en.wikipedia.org/wiki/Irish_traditional_music) and [Gaelic folk music](https://en.wikipedia.org/wiki/Gaelic_folk_music). These are teaching and community sources rather than scholarship, and they sometimes label modes differently.

## Latin progressions: son montuno, salsa and tango
@group Progression standards

### Son montuno and salsa

- The **montuno** section of a son or salsa tune repeats a short vamp under improvised vocals or solos. The piano guajeo and the chord changes line up with the clave (see **Afro-Cuban clave and salsa**).
- Common vamps:
  - I – IV – V – IV: C – F – G – F.
  - ii – V: Dm7 – G7.
  - Minor: i – iv – V7 (Am – Dm – E7).
  - Dorian minor: im7 – IV7 (Am7 – D7).
  - i – ♭VI – V – ♭VI (Am – F – E – F).
- Solos often sit on a single one- or two-chord vamp for a long time.

{{chords: C F G F | guitar piano | The montuno vamp I – IV – V – IV.}}

{{chords: Am Dm E7 | guitar piano | A minor montuno vamp i – iv – V7.}}

### Argentine tango

- Tango harmony uses the ordinary chords and progressions of common-practice tonality, with a strong preference for **minor keys** and chromatic colour.
- Typical habits:
  - Long stretches that alternate tonic and dominant (i – V7 – i).
  - Contrasting middle sections in the **relative major**, or in the dominant or subdominant key.
- From the 1950s, Astor Piazzolla brought in jazz harmony (extended chords, tritone substitutes), the basis of tango nuevo.
- **Source note:** the sources describe tango harmony only in general terms. A detailed list of standard tango progressions was not found in free sources.

{{chords: Am E7 Dm Am | guitar piano | A tango phrase alternating tonic and dominant in A minor.}}

Example: a tango phrase in A minor: Am – E7 – Am – E7 | Dm – Am – E7 – Am, then a middle section in C major: C – G7 – C – G7.

Exercise: play I – IV – V – IV in C as a montuno, with each chord change landing just before the beat. Then play the tango phrase above with a strong accent on every beat.

Sources: [Premier Guitar, montunos made easy](https://www.premierguitar.com/montunos-made-easy); [Piano With Jonny, piano montunos](https://pianowithjonny.com/piano-lessons/piano-montunos-the-complete-guide/); Wikipedia, [Guajeo](https://en.wikipedia.org/wiki/Guajeo) and [Tango music](https://en.wikipedia.org/wiki/Tango_music); Turci-Escobar, [review of Link and Wendland, *Tracing Tangueros*](https://mtosmt.org/issues/mto.19.25.3/mto.19.25.3.turciescobar.php) (Music Theory Online); [A Brief Harmony of Tango](https://elvictrolerocastizo.blogspot.com/2017/12/a-brief-harmony-of-tango-part-iii.html) (blog series); Bin Md Tarip, clave in salsa (UBC).

## Brazilian standard progressions
@group Progression standards

For background, see **Choro and samba** and **Bossa nova harmony**. Examples in C.

### Samba and choro

- **I – VI7 – ii – V:** C – A7 – Dm7 – G7. The standard turnaround; A7 is often A7♭9.
- **Diminished ladder:** a rising bass with diminished chords between diatonic ones: C – C♯°7 – Dm7 – D♯°7 – Em7.
- **Neighbour diminished:** G – G°7 – G, decorating a held chord.

{{chords: C A7 Dm7 G7 | guitar piano | The samba and choro turnaround I – VI7 – ii – V.}}

{{chords: C C#o7 Dm7 D#o7 Em7 | guitar piano | The diminished ladder: a rising bass with diminished chords between diatonic ones.}}

### Bossa nova

- **The "Ipanema" move:** I – II7 – ii7 – ♭II7 – I. In C: Cmaj7 – D7 – Dm7 – D♭7 – Cmaj7. D7 is a V/V that does not resolve, often played with a raised eleventh (Lydian dominant); D♭7 is the tritone substitute of G7. "The Girl from Ipanema" opens this way in F (Fmaj7 – G7 – Gm7 – G♭7).
- **I – V7♭5/V:** "Desafinado" opens with a jump from the tonic to D7♭5 (in C), an unusual, non-smooth move.
- **Major and minor ii – Vs together:** tunes such as "Manhã de Carnaval" move between a minor key and its relative major using minor ii – Vs (Bø – E7 into Am) and major ii – Vs (Dm7 – G7 into C).
- **Descending chromatic bass** under one chord or through a cadence: Am – Am/G♯ – Am/G – D/F♯ – Fmaj7 – E7.

{{chords: Cmaj7 D7 Dm7 Db7 Cmaj7 | guitar piano | The "Ipanema" move I – II7 – ii7 – ♭II7 – I.}}

{{chords: Am Am/G# Am/G D/F# Fmaj7 E7 | guitar piano | A descending chromatic bass through a cadence in A minor.}}

Example: an eight-bar bossa in C: Cmaj7 | D7 | Dm7 | D♭7 | Cmaj7 | A7♭9 | Dm9 | G13.

Exercise: play the diminished ladder from C up to F (C – C♯°7 – Dm7 – D♯°7 – Em7 – F) with a samba rhythm. Then play the Ipanema move in F and in C.

Sources: Farinha, choro piano dissertation (York University); Simas, harmony in waltz, choro and samba (UFPE, Portuguese); Gava, The Harmonic Language of Bossa Nova (UNESP, Portuguese); [Jazzadvice, The Girl from Ipanema](https://www.jazzadvice.com/lessons/how-to-play-the-girl-from-ipanema/); [JazzStandards.com, bossa nova](https://www.jazzstandards.com/theory/bossa-nova.htm); [All About Jazz, Desafinado](https://www.allaboutjazz.com/desafinado-by-antonio-carlos-jobim-newton-mendonca-and-jon-hendricks-antonio-carlos-jobim-by-tish-oney.php); [Piano With Jonny, the Jobim progression](https://pianowithjonny.com/piano-lessons/the-jobim-chord-progression/).
`,ei=`# Guitar\r
\r
Everything specific to the six-string guitar in standard tuning: the fretboard, shapes, scale patterns and the technique of both hands. Read the music theory file alongside this one. In this file, "string 1" is the high E, as in the app.\r
\r
How to use this file: learn the fretboard maps first, then the shapes, then the technique. The **Styles and progressions** group applies the theory file's progression library to the guitar: blues, jazz, Brazilian, flamenco and rhythm guitar across styles. Every technique has an exercise. Play them slowly with a metronome; speed comes last.\r
\r
## Standard tuning and string numbers\r
@group Fretboard\r
\r
- Strings from low to high: E2, A2, D3, G3, B3, E4. The guitar sounds an octave lower than it is written on the staff (the usual notation is written an octave higher).\r
- The app numbers strings 1 (high E) to 6 (low E). In real life guitarists often count the other way. Be careful when a teacher or tab uses a different convention.\r
- A **capo** raises all open strings. A capo on fret 2 makes the open strings sound like D A D G B E tuned up a whole step.\r
- Tuning drop D (low E down to D) gives the low string a root that sits below the open chord shapes.\r
\r
Exercise: play each open string and sing its note name. Then play the open strings again, this time naming the interval between each pair (perfect 4ths, except G to B, a major 3rd).\r
\r
## Fret = semitone\r
@group Fretboard\r
\r
- Each fret is one semitone higher than the one before. Fret 12 is an octave above the open string, fret 5 is a perfect 4th, fret 7 is a perfect 5th.\r
- The fret markers are single dots at 3, 5, 7, 9 and 15, and a double dot at 12.\r
- Frets get closer as you go up the neck. Each fret is about 5.6 % narrower than the one before, because of equal temperament.\r
- Pressing a string just behind the fret wire gives a clean note with the least effort. Pressing in the middle of the fret goes flat, and pressing too far back can mute.\r
\r
Exercise: play fret 12 on each string, then fret 7, and sing the note you hear. Confirm the octave and the fifth against the open strings.\r
\r
## Note maps for every string (frets 0 to 12)\r
@group Fretboard\r
\r
{{scale: C major | guitar | Every natural note (no sharps or flats) on the neck: the landmarks from which every other note is one fret away.}}\r
\r
Read a string as a row. The same letter names come back every 12 frets.\r
\r
- **String 6 (E2)**: E F F♯ G G♯ A A♯ B C C♯ D D♯ E\r
- **String 5 (A2)**: A A♯ B C C♯ D D♯ E F F♯ G G♯ A\r
- **String 4 (D3)**: D D♯ E F F♯ G G♯ A A♯ B C C♯ D\r
- **String 3 (G3)**: G G♯ A A♯ B C C♯ D D♯ E F F♯ G\r
- **String 2 (B3)**: B C C♯ D D♯ E F F♯ G G♯ A A♯ B\r
- **String 1 (E4)**: E F F♯ G G♯ A A♯ B C C♯ D D♯ E\r
\r
Memory tip: the natural notes on string 6 (E F G A B C D E) appear at frets 0, 1, 3, 5, 7, 8, 10, 12. Those are your landmarks.\r
\r
Exercise: write the note map for all six strings from memory, then check each row against this list. Do it again from fret 12 down.\r
\r
## Intervals between strings\r
@group Fretboard\r
\r
{{notes: C E | guitar | Every C and E: each E a major third above a C sits on the next string up, one fret lower (the same fret when crossing from G to B).}}\r
{{notes: C G | guitar | Every C and G: each G a fifth above a C sits on the next string up, two frets higher (three when crossing from G to B).}}\r
\r
- Moving from one string up to the next (toward string 1), the open note rises by 5 semitones, except from string 3 (G) to string 2 (B), which rises by 4.\r
- To find an interval on an adjacent string: new fret = old fret + (interval in semitones − string step). The string step is 5, or 4 for the G–B pair.\r
- Example: from string 5 fret 3 (C) to string 4, the major 3rd (4 semitones) lands on fret 3 + 4 − 5 = 2, which is E. C to E is a major 3rd ✓.\r
- On one string: 2 frets is a whole tone, 3 frets a minor 3rd, 4 frets a major 3rd, 5 frets a perfect 4th, 7 frets a perfect 5th, 12 frets an octave.\r
- The same formula works across two strings apart: subtract two string steps (10, or 9 across G–B).\r
\r
Exercise: pick any note on string 6 and find its perfect 5th, major 3rd and minor 7th on strings 5, 4 and 3, using the formula. Check each answer on the note map.\r
\r
## Octaves and unisons\r
@group Fretboard\r
\r
{{notes: C | guitar | Every C on the neck: the octave shape is two strings up and two frets up, or three frets when the shape crosses the B string.}}\r
\r
- An octave shape is the same letter name two strings across, one octave higher. From string 6 open (E2), the octave is string 4 fret 2 (E3): two strings toward string 1, and two frets higher. It is useful for playing a melody with two voices.\r
- Unisons across strings: the same note on two strings, for example string 5 fret 5 (D) and string 4 open (D).\r
- Octave shapes give a fuller sound and make it easy to double a melody.\r
\r
Exercise: play the octave shape of each note of the C major scale on strings 6 and 4. Then do the same on 5 and 3.\r
\r
## Triads\r
@group Chords and shapes\r
\r
A triad on guitar uses three different notes on **three adjacent strings**. There are four such string sets: 6–5–4, 5–4–3, 4–3–2 and 3–2–1. Each set holds every triad in three inversions, so four sets × three inversions gives twelve shapes per chord quality, covering the whole neck.\r
\r
### How to read the diagrams\r
\r
- Each diagram shows **one string set** and **all three inversions** of the triad on it, from the open strings to fret 15:\r
  - Cyan: **root position** (the root is the lowest of the three notes).\r
  - Amber: **1st inversion** (the third is lowest).\r
  - Pink: **2nd inversion** (the fifth is lowest).\r
  - A white ring marks the **root** in every shape.\r
- Labels show chord degrees (R, 3, 5). Use **Show notes** to see note names, and the **Root** menu to move the whole map to another chord.\r
- Going up one string set, the shapes repeat in the same order: root position, then 1st inversion, then 2nd inversion, then root position again 12 frets higher.\r
- **The B string bends the shapes.** Strings are tuned in fourths except G to B (a major third). Any shape that crosses from string 3 to string 2 has its upper note one fret higher than on the other string sets. That is why sets 4–3–2 and 3–2–1 look different from 6–5–4 and 5–4–3.\r
- Triads on adjacent strings sound lighter than full chords or drop-2 voicings. Use them when a bassist or pianist already covers the low end, and to see the chord tones under every scale position.\r
\r
Example: G major on strings 3–2–1, going up the neck. 1st inversion: string 3 fret 4 (B), string 2 fret 3 (D), string 1 fret 3 (G). 2nd inversion: frets 7, 8, 7 (D, G, B). Root position: frets 12, 12, 10 (G, B, D). The familiar open shape (G and B open, G on string 1 fret 3) doubles the root and leaves out the fifth, so it is not a three-note triad on this set.\r
\r
### Major triads (R 3 5)\r
\r
- Major third plus minor third: R – 3 – 5, intervals 0, 4, 7.\r
- The bright, stable chord of I, IV and V in major keys.\r
\r
{{triads: major | 6 5 4 | All three inversions of the major triad on each string set. Pick a root and play the shapes in order up the neck.}}\r
{{triads: major | 5 4 3}}\r
{{triads: major | 4 3 2}}\r
{{triads: major | 3 2 1}}\r
\r
Exercise: choose C as the root. On each string set, play the three shapes in order up the neck and back, saying the bass degree aloud (R, 3, 5) as you play each one.\r
\r
### Minor triads (R ♭3 5)\r
\r
- Minor third plus major third: R – ♭3 – 5, intervals 0, 3, 7.\r
- Every minor shape is its major shape with the **third one fret lower**. Compare each diagram with the one above it.\r
\r
{{triads: minor | 6 5 4 | The same maps for the minor triad: compare with the major maps above, only the third moves.}}\r
{{triads: minor | 5 4 3}}\r
{{triads: minor | 4 3 2}}\r
{{triads: minor | 3 2 1}}\r
\r
Exercise: on strings 3–2–1, alternate C major and C minor in each inversion. Only one finger moves each time: the one on the third.\r
\r
### Diminished triads (R ♭3 ♭5)\r
\r
- Two minor thirds: R – ♭3 – ♭5, intervals 0, 3, 6. The span from root to fifth is a tritone.\r
- The vii° chord of a major key, and the ii° chord of a minor key. It sounds tense and wants to resolve.\r
- Each shape is the minor shape with the **fifth one fret lower**.\r
\r
{{triads: diminished | 6 5 4 | The diminished triad on each string set: the minor shapes with the fifth one fret lower.}}\r
{{triads: diminished | 5 4 3}}\r
{{triads: diminished | 4 3 2}}\r
{{triads: diminished | 3 2 1}}\r
\r
Exercise: in C major, play B diminished (vii°) in each inversion on strings 4–3–2, and resolve each shape to the nearest C major shape on the same strings.\r
\r
### Augmented triads (R 3 ♯5)\r
\r
- Two major thirds: R – 3 – ♯5, intervals 0, 4, 8.\r
- **Symmetrical:** the three notes divide the octave into equal major thirds, so every inversion is itself an augmented triad with a different root. C augmented (C E G♯) in 1st inversion has the same notes as E augmented; in 2nd inversion, the same as G♯ augmented.\r
- So on each string set the three inversions are **the same shape**, moved up four frets each time. Only four augmented triads exist with different notes.\r
- Common as a passing chord (I – I+ – vi, or V+ resolving to I).\r
\r
{{triads: augmented | 6 5 4 | The augmented triad on each string set: one shape repeated every four frets.}}\r
{{triads: augmented | 5 4 3}}\r
{{triads: augmented | 4 3 2}}\r
{{triads: augmented | 3 2 1}}\r
\r
Exercise: play C – C+ – Am on strings 3–2–1, keeping C and E in place while G rises to G♯ and then to A.\r
\r
Exercise: for one root, play all four qualities in root position on the same string set. Name which notes moved each time (major to minor: the third; minor to diminished: the fifth; major to augmented: the fifth).\r
\r
Sources: the theory file, **Triads and their qualities** and **Inversions and figured bass**; Kelly, Rasmussen and Roberts, *A Guide to Exploring Jazz Improvisation, Book 1* (triads through inversions in all keys); Jazz Theory (MTC130), "Jazz Masterclass: Triads". The shapes are generated by the app from the standard tuning.\r
\r
## Seventh chords: drop 2 and drop 3\r
@group Chords and shapes\r
\r
A four-note seventh chord in close position (all notes within an octave) is hard to finger on guitar. Guitarists spread it out by moving one note down an octave, which gives the two standard families of seventh-chord voicings.\r
\r
### The two voicing families\r
\r
- **Drop 2:** take a close voicing and move the **second-highest** note down an octave. The result sits on **four adjacent strings**: 4–3–2–1, 5–4–3–2 or 6–5–4–3.\r
  - Example: Cmaj7 close is C E G B (low to high). Dropping G gives G C E B. On strings 4–1: fret 5 (G), fret 5 (C), fret 5 (E), fret 7 (B).\r
  - The most used jazz and pop voicing on the top four strings.\r
- **Drop 3:** move the **third-highest** note down an octave instead. The bass is now far below the other three notes, so the shape **skips a string**: 6–4–3–2 or 5–3–2–1.\r
  - Example: Cmaj7 close C E G B → drop 3 gives E C G B; in root position (C B E G) on strings 6–4–3–2: frets 8, 9, 9, 8.\r
  - A full, low sound with the root or another chord tone in the bass, common in jazz rhythm guitar.\r
- Each family has **four inversions**, one per chord tone in the bass. Like the triads, they climb the neck in order: root position, 1st, 2nd, 3rd inversion, then root position again 12 frets higher.\r
- **Shell voicings** keep only the root, 3rd and 7th: for G7, G B F. Three notes, very clear in a band.\r
\r
### How to read the maps\r
\r
- One map per string set, all four inversions at once: cyan root position, amber 1st inversion (3rd in the bass), pink 2nd inversion (5th in the bass), green 3rd inversion (7th in the bass). The white ring marks the root.\r
- The first three maps in each section are drop 2, the last two drop 3.\r
- Use **Root** to move the map to any chord and **Show notes** to see note names.\r
\r
### Major seventh (R 3 5 7)\r
\r
{{voicings: maj7 drop2 | 4 3 2 1 | Drop-2 maj7 on the top four strings: the brightest, most common jazz maj7 shapes.}}\r
{{voicings: maj7 drop2 | 5 4 3 2}}\r
{{voicings: maj7 drop2 | 6 5 4 3}}\r
{{voicings: maj7 drop3 | 6 4 3 2 | Drop-3 maj7 with the bass on string 6 or 5 (string 5 or 4 is skipped).}}\r
{{voicings: maj7 drop3 | 5 3 2 1}}\r
\r
### Dominant seventh (R 3 5 ♭7)\r
\r
{{voicings: 7 drop2 | 4 3 2 1 | Drop-2 dominant sevenths: compare with maj7 above, only the 7th has moved down a fret.}}\r
{{voicings: 7 drop2 | 5 4 3 2}}\r
{{voicings: 7 drop2 | 6 5 4 3}}\r
{{voicings: 7 drop3 | 6 4 3 2 | Drop-3 dominant sevenths, the classic jazz rhythm-guitar shapes.}}\r
{{voicings: 7 drop3 | 5 3 2 1}}\r
\r
### Minor seventh (R ♭3 5 ♭7)\r
\r
{{voicings: m7 drop2 | 4 3 2 1 | Drop-2 minor sevenths: the dominant shapes with the 3rd one fret lower.}}\r
{{voicings: m7 drop2 | 5 4 3 2}}\r
{{voicings: m7 drop2 | 6 5 4 3}}\r
{{voicings: m7 drop3 | 6 4 3 2 | Drop-3 minor sevenths.}}\r
{{voicings: m7 drop3 | 5 3 2 1}}\r
\r
### Half-diminished (R ♭3 ♭5 ♭7)\r
\r
{{voicings: m7b5 drop2 | 4 3 2 1 | Drop-2 half-diminished chords: the m7 shapes with the 5th one fret lower. The iiø7 of a minor ii–V.}}\r
{{voicings: m7b5 drop2 | 5 4 3 2}}\r
{{voicings: m7b5 drop2 | 6 5 4 3}}\r
{{voicings: m7b5 drop3 | 6 4 3 2 | Drop-3 half-diminished chords.}}\r
{{voicings: m7b5 drop3 | 5 3 2 1}}\r
\r
### Diminished seventh (R ♭3 ♭5 °7)\r
\r
- Symmetrical, like the augmented triad: the notes divide the octave into four minor thirds, so every inversion is the same shape moved up three frets, and is itself a diminished seventh on another root.\r
\r
{{voicings: dim7 drop2 | 4 3 2 1 | Drop-2 diminished sevenths: one shape repeated every three frets.}}\r
{{voicings: dim7 drop2 | 5 4 3 2}}\r
{{voicings: dim7 drop2 | 6 5 4 3}}\r
{{voicings: dim7 drop3 | 6 4 3 2 | Drop-3 diminished sevenths.}}\r
{{voicings: dim7 drop3 | 5 3 2 1}}\r
\r
Example: a ii–V–I in C on strings 4–1 without leaving frets 5–8: Dm7 at frets 7-7-6-8 (2nd inversion), G7 at 5-7-6-7 (root position), Cmaj7 at 5-5-5-7 (2nd inversion). Only one or two notes move each time, by a step: the 7th of Dm7 (C) falls to the 3rd of G7 (B), and the 7th of G7 (F) falls to the 3rd of Cmaj7 (E).\r
\r
Exercise: on strings 4–1, play Dm7 – G7 – Cmaj7 three times, starting from a different inversion of Dm7 each time. Move each voice as little as possible.\r
\r
Exercise: choose one string set and play all five qualities on one root in root position. Name the note that changes each time (maj7 → 7: the 7th; 7 → m7: the 3rd; m7 → m7♭5: the 5th; m7♭5 → dim7: the 7th).\r
\r
Sources: Open Music Theory v2, "Jazz Voicings" (drop 2 and drop 3); the theory file, **Voicings** and **Seventh chords and extensions**. The shapes are generated by the app from the standard tuning.\r
\r
## Extended chords: 9, 11, 13\r
@group Chords and shapes\r
\r
{{chords: G9 G11 G13 | guitar piano | Dominant ninth, eleventh and thirteenth on G: compare which chord tones each shape leaves out.}}\r
\r
- A **9th chord** adds the 9th (2nd) above the 7th. On guitar the 9th is often played on the top string, one or two frets above the root.\r
- Dominant 9 shape: strings 6–1 with the root low, the 3rd and 7th in the middle, the 9th on top.\r
- **11th and 13th** chords are dense. Omit the 3rd or the 11th to keep clarity: a 13th chord usually leaves out the 11th.\r
- Practice: play the 9 chord, then the 9 without the 5th, then the 13 without the 11th. Hear the difference.\r
\r
Exercise: write the dominant 9, 11 and 13 chords on the string set 4–1 for the root G. List which chord tones you chose to leave out and why.\r
\r
## Power chords\r
@group Chords and shapes\r
\r
{{chords: A5 E5 | guitar piano | Power chords with the root on string 6 and on string 5.}}\r
\r
- A **power chord** is a root and a fifth, played on two or three strings. It has no 3rd, so it is neither major nor minor.\r
- Shapes: the E power chord (string 6 fret n, string 5 fret n + 2, string 4 fret n + 2), the A power chord (string 5 fret n, string 4 fret n + 2, string 3 fret n + 2).\r
- Play them with the first and third finger, or the first and the fourth in a stretch. Use down-strokes for rock and metal.\r
- Distortion amplifies the 5th and the octave, which is why power chords sound strong. Clean power chords sound thin.\r
\r
Exercise: play the power chord on each string from the root A (string 6 fret 5, string 5 fret 7, string 4 fret 7). Then move it up and down the neck, chromatically.\r
\r
## Barre chords\r
@group Chords and shapes\r
\r
{{chords: F Bb Gm | guitar piano | Three chords usually played as barre chords; use Next shape to find the barre version.}}\r
\r
- A **barre chord** uses one finger as a movable nut across several strings. Choose a barre shape (E or A) and move it: the root follows the barred fret.\r
- **E-shape barre** (from the open E major, 0 2 2 1 0 0): with the barre at fret n, string 6 is fret n (root), string 5 is fret n+2 (fifth), string 4 is fret n+2 (octave), string 3 is fret n+1 (third), strings 2 and 1 are fret n. Name the chord by the root on string 6 (fret 5 = A, fret 7 = B).\r
- **A-shape barre** (from the open A major, x 0 2 2 2 0): with the barre at fret n, string 5 is fret n (root), string 4 is fret n+2 (fifth), string 3 is fret n+2 (octave), string 2 is fret n+2 (third), string 1 is fret n. Name the chord by the root on string 5.\r
- Technique: place the barre just behind the fret, with the bony edge of the index finger, not the pad. Keep the thumb behind the neck, around the middle of its back, for leverage.\r
- Tension: if the barre buzzes, roll the finger slightly toward the nut or raise the elbow.\r
\r
Exercise: play the E-shape major barre at frets 1 to 12 (F to E) and the A-shape at frets 1 to 12. Name each chord as you play it.\r
\r
## The CAGED system\r
@group Chords and shapes\r
\r
{{chords: C G A E D | guitar piano | The five open shapes that give the CAGED system its name.}}\r
\r
- The **CAGED** system links five open chord shapes (C, A, G, E, D) to five positions on the neck. Each shape can be moved up and down with a barre, and the scale or arpeggio that goes with each shape covers the neck in a repeating pattern.\r
- Use CAGED to find a chord or scale in any key: find the open shape, slide it to the root you want, and the pattern follows.\r
- Example: G major is available as the open G shape, the E shape at fret 3, the D shape at fret 5, the C shape at fret 7, and the A shape at fret 10. Each is the same chord, with a different voicing.\r
\r
Exercise: play a C major chord in each of the five CAGED shapes, all over the neck, then name the position.\r
\r
## Scale positions (three notes per string)\r
@group Scales and positions\r
\r
{{scalemap: C major maj7 | C major over the whole neck, with the Cmaj7 chord tones coloured as landmarks inside each position.}}\r
\r
- Major scales are often played with three notes on each string in a movable pattern. This is the most common fingering for lead playing, because it is tidy and logical.\r
- Example: C major in a three-notes-per-string position, starting on the low E at fret 8 (C): string 6 frets 8, 10, 12 (C D E); string 5 frets 8, 10, 12 (F G A); string 4 frets 9, 10, 12 (B C D); string 3 frets 9, 10, 12 (E F G); string 2 frets 1, 3, 5 (C D E); string 1 frets 1, 3, 5 (F G A). Check the notes against the note maps before you play it.\r
- The pattern moves to any key by shifting every note the same number of frets (a whole tone up is two frets, and so on).\r
- Fingering: use one finger per fret. On a string with three notes, play 1, 3, 4 on the first string, then shift to 1, 2, 4 on the next.\r
- Modes are the same notes as the parent scale, played from a different starting note. Dorian from D is the C major pattern started on the second degree.\r
\r
Exercise: play the C major scale in one position up and down, naming each note. Then play the D Dorian from the same shape by starting on D.\r
\r
## Pentatonic scales in depth\r
@group Scales and positions\r
\r
{{scalemap: A minor pentatonic m7 | A minor pentatonic over the whole neck: the coloured notes are the Am7 chord tones, so each box shows its chord shape.}}\r
{{scalemap: A blues m7 | The A blues scale: the same boxes plus the ♭5 (grey) between the 4 and the 5.}}\r
\r
- The **minor pentatonic** (1 ♭3 4 5 ♭7) is the core blues and rock scale. Its five boxes cover the whole neck.\r
- Box 1 for A minor (root A on string 6 fret 5): string 6 frets 5 and 8 (A, C); string 5 frets 5 and 7 (D, E); string 4 frets 5 and 7 (G, A); string 3 frets 5 and 7 (C, D); string 2 frets 5 and 8 (E, G); string 1 frets 5 and 8 (A, C).\r
- The five boxes connect at their shared notes. Box 1 is the lowest position; each box uses the next root note.\r
- The **major pentatonic** of a root uses the same notes as the minor pentatonic of the note three semitones below it. So C major pentatonic is played with the A minor boxes, starting from the C.\r
- The **blues scale** adds the ♭5 to the minor pentatonic. Play it as the minor pentatonic box with the ♭5 added between the 4th and the 5th.\r
\r
Exercise: play box 1 of A minor pentatonic up and down, then play it in the other four boxes. Then play the blues scale from the same box, adding the ♭5 between the 4th and 5th.\r
\r
## Scales in other positions and modes\r
@group Scales and positions\r
\r
{{scalemap: D dorian m7 | D Dorian with the Dm7 chord tones coloured; the grey 6 (B) is the note that makes it Dorian.}}\r
{{scalemap: G mixolydian 7 | G Mixolydian with the G7 chord tones coloured; the ♭7 (F) is what separates it from G major.}}\r
\r
- Each mode can be played in any position. Use the root note of the mode to find the box, then count the notes of the mode from the root.\r
- Dorian example: D Dorian is the C major shape started on D. Frets are the same as the C major pattern, the sound changes because the tonic changes.\r
- The harmonic minor and melodic minor shapes are one fret different from the major pattern: lower the 3rd, then the 6th or 7th, as the mode requires.\r
- Use the modes over chords: Dm7 with D Dorian, G7 with G Mixolydian (the major pattern with the ♭7), Cmaj7 with C Lydian (the major pattern with the ♯4).\r
\r
Exercise: over a Dm7 – G7 – Cmaj7 progression, play D Dorian, G Mixolydian and C Lydian from the same string pattern, moving with the chords.\r
\r
## Arpeggios across the neck\r
@group Scales and positions\r
\r
An arpeggio is a chord played one note at a time. These maps show every tone of a chord on the whole neck, coloured by degree, so you can see the chord inside any position and connect its shapes.\r
\r
- Cyan is the root, amber the 3rd, pink the 5th and green the 7th.\r
- Read a map in two ways:\r
  - **In one position:** pick a four- or five-fret area and play every coloured note in it, low to high and back. That is the arpeggio in that position.\r
  - **Along one string:** follow a single colour up the neck to see where the root (or 3rd, or 5th) sits on each string.\r
- Compare maps: major and minor differ only in the amber notes; maj7, 7 and m7 differ in the green and amber notes.\r
\r
{{arpeggio: major | Every major-triad tone on the neck: the frame of every major chord shape.}}\r
{{arpeggio: minor | The minor triad: the same frame with each 3rd (amber) one fret lower.}}\r
{{arpeggio: maj7 | The major seventh arpeggio: the major triad plus the 7th, one fret below each root.}}\r
{{arpeggio: 7 | The dominant seventh arpeggio: the ♭7 sits two frets below each root.}}\r
{{arpeggio: m7 | The minor seventh arpeggio.}}\r
{{arpeggio: m7b5 | The half-diminished arpeggio: the m7 with each 5th one fret lower.}}\r
{{arpeggio: dim7 | The diminished seventh arpeggio: four notes a minor third apart, the same pattern every three frets.}}\r
\r
Exercise: choose a position (say frets 5–8) and play the C major, C minor, Cmaj7, C7 and Cm7 arpeggios in that position without moving your hand. Name the note that changes each time.\r
\r
Exercise: play the Am7 arpeggio across the whole neck on one string pair at a time, sliding up to the next position on each root.\r
\r
Sources: the theory file, **Triads and their qualities** and **Seventh chords and extensions**; Kelly, Rasmussen and Roberts, *A Guide to Exploring Jazz Improvisation, Book 1* (arpeggios as the step after triads). The maps are generated by the app from the standard tuning.\r
\r
## Modes with their chord tones\r
@group Scales and positions\r
\r
Each mode of the major scale goes with one diatonic seventh chord. These maps show the mode on the whole neck with that chord's tones coloured and the other notes grey. The grey notes are the mode's colour; the coloured ones are the safe targets.\r
\r
- Each map starts on the root used in the theory file's example (all seven modes are white-key modes of C major); use **Root** to move it.\r
- Look for the **characteristic note** of each mode among the grey notes (named below).\r
\r
{{scalemap: C major maj7 | Ionian over Cmaj7: the grey 4 (F) is the one note to treat with care over the chord.}}\r
{{scalemap: D dorian m7 | Dorian over Dm7: the grey 6 (B) is what makes it Dorian rather than Aeolian.}}\r
{{scalemap: E phrygian m7 | Phrygian over Em7: the grey ♭2 (F) gives its dark, Spanish colour.}}\r
{{scalemap: F lydian maj7 | Lydian over Fmaj7: the grey ♯4 (B) is its bright characteristic note.}}\r
{{scalemap: G mixolydian 7 | Mixolydian over G7: a major scale whose 7th is lowered, so the chord is a dominant.}}\r
{{scalemap: A aeolian m7 | Aeolian (natural minor) over Am7: the grey ♭6 (F) separates it from Dorian.}}\r
{{scalemap: B locrian m7b5 | Locrian over Bm7♭5: the grey ♭2 (C) is why jazz players often prefer Locrian ♮2 here.}}\r
\r
Exercise: over a drone or a held chord, play each map in one position. Start and end every phrase on a coloured note, and lean on the grey characteristic note once per phrase.\r
\r
Sources: the theory file, **Modes of the major scale** and **Chord-scale relationships**; Open Music Theory v2, "Chord-Scale Theory". The maps are generated by the app from the standard tuning.\r
\r
## Picking hand: how to hold the pick\r
@group Picking\r
\r
- Hold the pick between the thumb and the side of the index finger, with the pick resting on the pad of the thumb. The index finger rests on the pick's edge and bends slightly at the knuckle.\r
- Keep the grip light: the pick should be held firmly enough not to slip, but not gripped like a vice. Tension in the wrist and forearm is the most common cause of fatigue and poor tone.\r
- The exposed tip is usually a few millimetres. A longer tip sounds brighter and gives more attack; a shorter tip sounds warmer and is easier to control.\r
- Pick angle: the pick is nearly parallel to the string, with the tip angled so that its leading edge strikes the string. Too flat and the pick scrapes; too steep and it catches.\r
- Pick thickness changes everything: thin picks (0.5 to 0.6 mm) bend and are good for strumming; medium (0.7 to 0.8 mm) suit most players; thick (1 mm and above) give control for lead and metal.\r
\r
Exercise: hold the pick with the grip described above and play open strings with a down-stroke at 60 BPM for one minute. Stop if the forearm tenses; keep the wrist loose and the motion from the wrist and elbow.\r
\r
## Picking motion and anchoring\r
@group Picking\r
\r
- Anchor the picking hand on the bridge or the lower body of the guitar (the pinky or the side of the hand). The anchor gives control; the picking comes from the wrist and forearm, and the fingers stay still.\r
- The stroke is a small arc: the pick moves in and out of the string, not from the arm alone. Keep the motion short for speed.\r
- Strumming: the wrist and forearm move together. Keep the hand steady and relaxed; loose wrists give a more natural rhythm.\r
\r
Exercise: play a steady eighth-note pattern on the open E string (down, up, down, up) for 2 minutes, keeping the wrist still and the forearm moving.\r
\r
## Alternate picking\r
@group Picking\r
\r
- **Alternate picking** alternates down and up strokes on every note. It is the standard technique for single-note lines.\r
- Rules: the down-stroke starts on the beat, the up-stroke fills the gap. Keep the picking hand moving even when the notes are not played (for rests, keep the motion going).\r
- Start slowly. Play each note with the same volume; increase the tempo only when the sound is even.\r
\r
Exercise: play the C major scale in eighth notes at 80 BPM with strict alternate picking. Then do the same at 100, 120 and 140 BPM, one step at a time.\r
\r
## Economy picking\r
@group Picking\r
\r
- **Economy picking** uses the direction of the pick to choose the stroke, so that you move from one string to the next with the least motion. When the next note is on a lower string, use a down-stroke; when it is on a higher string, use an up-stroke, if the notes are in a single direction.\r
- It is faster than alternate picking on scale patterns that cross strings. It needs practice to keep the sound even.\r
- Example: a three-note pattern on strings 3 to 1 (notes going up across strings): use a down-stroke, then up, and the rest follows the direction of the notes.\r
\r
Exercise: play the C major box (three notes per string) with economy picking, then with alternate picking. Compare the speed and the evenness.\r
\r
## Sweep picking\r
@group Picking\r
\r
{{arpeggio: A m7 | Every Am7 chord tone on the neck: a sweep shape takes one or two neighbouring tones per string, in order.}}\r
\r
- **Sweep picking** plays an arpeggio across several strings with one continuous motion of the pick, down or up, without changing the direction of the stroke.\r
- Technique: the pick glides across the strings. Lift the fretting fingers to create a single pick stroke on each string, and keep the stroke light.\r
- Practice: play a minor arpeggio across three strings with one down-stroke, then the reverse with one up-stroke.\r
\r
Exercise: sweep an Am7 arpeggio (A C E G) across strings 4–2, slowly, one stroke per note.\r
\r
## Hybrid picking\r
@group Picking\r
\r
- **Hybrid picking** uses the pick for the main notes and the middle or ring fingers of the picking hand for notes on other strings. Common in country (the "chicken picking" style) and in jazz guitar.\r
- Grip: the pick is held as usual, with the middle finger and ring finger free to pluck the higher strings.\r
- Practice: play a country lick with the pick on the low strings and the middle finger on the high strings.\r
\r
Exercise: play the root and fifth of a G major chord with the pick on the low strings and the middle finger on the high G and B strings. Practise the switch until it is smooth.\r
\r
## Fingerstyle\r
@group Picking\r
\r
- **Fingerstyle** uses the fingers of the picking hand: thumb (p) for the lowest strings, index (i), middle (m) and ring (a). The little finger usually rests on the body.\r
- Common patterns: the Travis picking pattern (thumb on the bass, index and middle on the treble), the arpeggio pattern (p i m a), and the chord-melody approach.\r
- Technique: pluck with the fleshy part of the finger, keep the nail short, and let each finger rest on the next string after it plays.\r
\r
Exercise: play p i m a on the open strings E A D G B E in a steady pattern, then play the Travis pattern over a C major chord.\r
\r
## Fretting hand\r
@group Fretting and legato\r
\r
- The thumb sits behind the neck, roughly opposite the middle or index finger. Keep it relaxed; a thumb that clamps the neck causes tension in the whole hand.\r
- Use the fingertips, close to the fret wire, with the fingers arched. Flat fingers mute adjacent strings.\r
- One finger per fret: index 1, middle 2, ring 3, little finger 4. Keep the fingers spread so they can reach their frets without moving the hand.\r
- Fret with enough pressure to make the note sound clean, and no more. Excess force causes sharp or flat notes and fatigue.\r
\r
Exercise: play 1-2-3-4 across frets 1 to 4 on each string, one finger per fret. Keep all four fingers down while you play, and release them one by one.\r
\r
## Hammer-ons and pull-offs\r
@group Fretting and legato\r
\r
- A **hammer-on** sounds a higher note by fretting it firmly without picking. A **pull-off** sounds a lower note by lifting a finger off a fretted note with a slight downward pluck of the finger.\r
- Technique: the hammer-on comes from the fingertip hitting the string, close to the fret. The pull-off is a snap of the fingertip sideways and downward, not a lift upward.\r
- Power: a strong hammer-on needs real force; a weak one is inaudible. Practice both at a volume you can hear clearly.\r
\r
Exercise: play the pattern 5 (pick), hammer 7, pull-off 5, on each string, slowly, then speed it up. The phrase should be evenly loud.\r
\r
## Trills\r
@group Fretting and legato\r
\r
- A **trill** alternates rapidly between two adjacent notes using hammer-ons and pull-offs, with one pick at the start.\r
- Example: frets 5 and 6 on string 3, using fingers 1 and 2 (or 3 and 4). Pick the first note, then alternate hammer and pull for the length of the note.\r
- Speed comes from the fingertips, not the wrist. Keep the fingers close to the fret.\r
\r
Exercise: trill frets 5 and 6 for four beats, then eight beats, then sixteen. Increase the length and the speed.\r
\r
## Slides\r
@group Fretting and legato\r
\r
- A **slide** moves the fretting finger along the string from one fret to another, with the note sounding continuously. Pick the first note and slide to the target fret.\r
- Types: legato slide (no pick on the second note), shift slide (pick on both notes), and a slide into a note from below.\r
- Practice the slide with a steady pressure, and keep the note in tune at the end.\r
\r
Exercise: slide from fret 5 to fret 7 on the B string, picking only the first note. Then pick both notes and compare.\r
\r
## Bends\r
@group Fretting and legato\r
\r
- A **bend** raises the pitch of a fretted note by pushing the string sideways or up. A full bend is roughly a whole tone (two semitones); a half bend is about a semitone.\r
- Technique: use the strongest fingers (ring finger, or the middle and ring together). Push with the fingertip from the side of the string, not the top.\r
- Check the bend against a reference note: bend fret 7 on the G string toward the note played on fret 9 of the same string, and match the pitch by ear.\r
- Release: bring the string back down smoothly to the original note. Practise bends and releases with a tuner.\r
- **Pre-bend**: bend the string before picking, then pick and release to the target note.\r
- **Unison bend**: bend a note on one string to match the pitch of an open or fretted note on the next string. Common in rock and blues.\r
\r
Exercise: bend the G string at fret 7 up a whole step, holding for two beats, then release. Repeat for a half step. Then do a unison bend: bend the G string at fret 5 (C) up a whole step until it matches the B string at fret 3 (D), and check it by ear.\r
\r
## Vibrato\r
@group Fretting and legato\r
\r
- **Vibrato** is the controlled wobble of pitch. Finger vibrato moves the fingertip along the string, wrist vibrato rotates the hand, arm vibrato moves the whole forearm.\r
- Vibrato width is the distance of the pitch change (narrow for jazz, wide for blues and rock). Speed is the number of waves per second.\r
- Practice: play the note, then rock the fingertip along the string at a steady rate. Start slow and steady, then speed up without losing the centre pitch.\r
\r
Exercise: hold a note at fret 7 on the high E string, and produce a steady vibrato for eight beats at 60 BPM, then 120 BPM.\r
\r
## Muting and palm muting\r
@group Muting and harmonics\r
\r
- **Palm muting** rests the side of the picking hand on the strings just before the bridge. The sound is short and percussive. Used in rock and metal riffs.\r
- Left-hand muting: a finger lightly touching the strings you are not playing stops unwanted noise.\r
- Muting is part of the sound. A good palm mute is consistent in pressure and placement.\r
\r
Exercise: play a palm-muted eighth-note riff on string 6 (E, E, G, E, B, E) at 100 BPM. Keep the mute consistent: same place, same pressure.\r
\r
## Pinch harmonics\r
@group Muting and harmonics\r
\r
- A **pinch harmonic** is produced by touching the string lightly with the side of the picking thumb just after the pick strikes it. The thumb damps the fundamental and lets the harmonic ring.\r
- Technique: the pick hits the string with its tip, and the side of the thumb touches the string at the same instant. The result is a bright, squealing tone.\r
- Practice on the open G string first. Without the left hand, just aim for the change in tone.\r
- The thumb contact should be light, not a forceful stop. Move the thumb slightly away from the pick until you find the harmonic.\r
- The sweet spot differs from guitar to guitar. Once you can do it on open strings, move to fretted notes.\r
- Pitch: the harmonic sounds above the fretted note. The exact pitch depends on where the thumb touches the string, so it can be an octave or more above the fretted note. Use a tuner to find the notes you can produce.\r
\r
Exercise: produce a pinch harmonic on the open G string ten times in a row. Then do it on fret 5 and fret 7 of the same string.\r
\r
## Natural harmonics\r
@group Muting and harmonics\r
\r
- A **natural harmonic** is produced by lightly touching the string directly over fret 12, 7 or 5, then picking. The note sounds an octave (fret 12), an octave and a fifth (fret 7), or two octaves (fret 5) above the open string.\r
- Use them for tuning: the harmonic at fret 12 should match the fretted note at fret 12. If they differ, the intonation is off.\r
- Harmonics sound clear and bell-like. Play them in lines by moving the finger between the harmonic points.\r
\r
Exercise: play the natural harmonics at frets 5, 7 and 12 on each string. Name the notes you hear, then check them against the open string.\r
\r
## Artificial harmonics\r
@group Muting and harmonics\r
\r
- An **artificial harmonic** is made by fretting a note with the fretting hand and touching a point 12 frets above with the picking hand's finger or the side of the index finger. The pick then sounds the harmonic.\r
- Technique: pick with the pick, touch lightly with the other finger, and move it along the string to find the harmonic. It sounds cleanly at the 12-fret point above the fretted note.\r
- Use them for melodic harmonics and for pitch shifts.\r
\r
Exercise: fret the note on string 6 at fret 3, touch the string 12 frets above (fret 15), and pick. Name the harmonic. Repeat on other frets.\r
\r
## Tapping\r
@group Fretting and legato\r
\r
{{arpeggio: A minor | Every A minor chord tone: a tapping arpeggio takes a tapped note high on one string and two fretted notes below it.}}\r
\r
- **Tapping** sounds notes by hammering a finger of the picking hand onto a fret, then pulling off or hammering the other hand's fingers.\r
- Two-hand tapping: the fretting hand plays the bass or chords, the picking hand taps the melody. Used in rock and fusion.\r
- Technique: tap with the tip of the middle or index finger of the picking hand, firm and close to the fret. Lift quickly to avoid buzzing. The tapping finger stays on the fretboard.\r
- Single-hand tapping: the picking hand taps and pulls off, the fretting hand holds a chord. Good for arpeggios.\r
- Practice: a three-note pattern (tap 12, pull to 10, pull to 8) on one string. Then add the second finger.\r
\r
Exercise: play the arpeggio of A minor (A C E) using tapping on the 12th fret of strings 1 and 2 with pull-offs. Start at 60 BPM, increase slowly.\r
\r
## Legato and sweep combinations\r
@group Fretting and legato\r
\r
- Combining hammer-ons, pull-offs and slides with alternate picking gives a legato line. Use the picking hand only for the notes that need a fresh attack.\r
- Typical legato lick: pick 5, hammer 7, pull 5, slide 9. The sound flows.\r
\r
Exercise: play a legato lick in A minor pentatonic, picking only every fourth note.\r
\r
## Tremolo picking\r
@group Picking\r
\r
- **Tremolo picking** repeats one note very fast with the pick. Technique: relax the wrist, and let the pick move in a small arc.\r
- Use it for rock and metal sustains and for flamenco.\r
\r
Exercise: tremolo-pick the open G string for eight beats at 120 BPM, then 140 BPM.\r
\r
## Whammy and tremolo bar\r
@group Fretting and legato\r
\r
- A **tremolo bar** (whammy bar) changes the pitch of all the strings. Press and release smoothly. Overuse goes out of tune; keep the movement small.\r
\r
Exercise: play a chord and move the bar gently up and down, returning to the original pitch.\r
\r
## Chord-melody and comping\r
@group Chords and shapes\r
\r
{{chords: Dm7 G7 Cmaj7 | guitar piano | ii–V–I shapes for comping; use Next shape to find voicings that stay in one area of the neck.}}\r
\r
- **Comping** is accompanying: playing chords in the rhythm of the music. Use shell voicings, drop-2 chords or rootless chords so that the bass and the melody have room.\r
- **Chord-melody** plays the melody and the harmony at the same time, with the melody on top. Use the top string for the melody note and the lower strings for the chord.\r
\r
Exercise: play a simple melody (Twinkle Twinkle) with chords underneath: the melody on string 1, the chords on strings 2 to 5.\r
\r
## Progressions on the fretboard\r
@group Styles and progressions\r
\r
The music theory file lists the standard progressions of each style (group **Progression standards**). This topic shows how a guitarist finds them quickly.\r
\r
### Roots on strings 6 and 5\r
\r
- With a root on string 6 at fret n:\r
  - **IV** is on string 5 at the same fret n.\r
  - **V** is on string 5 at fret n + 2.\r
  - **vi** (relative minor) is on string 6 at fret n − 3 (or n + 9).\r
- So I – IV – V is one E-shape barre and two A-shape barres a whole step apart. In G: G at fret 3 (string 6), C at fret 3 (string 5), D at fret 5 (string 5).\r
- This box is the same in every key. It is the guitarist's version of the **Nashville numbers**: think 1 – 4 – 5 – 6, not letter names.\r
\r
{{chords: G C D Em | guitar | The 1–4–5–6 box in G: roots on strings 6 and 5, all within two frets.}}\r
\r
### Circle-of-fifths movement\r
\r
- When roots fall by fifths (ii – V – I, the ragtime progression, "Autumn Leaves"), alternate shapes: root on string 6, then root on string 5, then string 6 again. The hand barely moves.\r
- Example in C: Dm7 (root string 5, fret 5) – G7 (root string 6, fret 3) – Cmaj7 (root string 5, fret 3).\r
- With drop-2 voicings on strings 4–1, every chord of a cycle can be reached within two frets.\r
\r
{{chords: Dm7 G7 Cmaj7 | guitar | Use Next shape to find Dm7, G7 and Cmaj7 with roots on strings 5, 6 and 5.}}\r
\r
{{chords: E7 A7 D7 G7 C | guitar | A full cycle of fifths to practise alternating string 6 and string 5 roots.}}\r
\r
### Open-string keys\r
\r
- Many styles are built around open strings:\r
  - Rock, country, folk and bluegrass favour **E, A, D and G**, where the open strings ring as roots and drones.\r
  - Flamenco uses the **E position** (por arriba) and **A position** (por medio), and a capo to change pitch without changing shapes.\r
  - Celtic accompanists often retune to **DADGAD**, so open strings make drones in D.\r
- A **capo** turns any open-string progression into another key with the same shapes: C – Am – F – G with a capo at fret 2 sounds as D – Bm – G – A.\r
\r
Example: the Mixolydian rock progression I – ♭VII – IV – I in D is D – C – G – D, all open chords.\r
\r
Exercise: play I – IV – V – vi in G, C, D and A using only the string 6 / string 5 box. Say the numbers aloud, not the letters.\r
\r
Exercise: play the "Autumn Leaves" cycle (Cm7 – F7 – B♭maj7 – E♭maj7 – Am7♭5 – D7♭9 – Gm) alternating string 5 and string 6 roots, without moving more than three frets.\r
\r
Sources: the music theory file, **Progression standards** group; Wikipedia, [Nashville Number System](https://en.wikipedia.org/wiki/Nashville_Number_System); Moore, [The Flamenco Key](https://pages.ucsd.edu/~moore/solbul.pdf) (positions); [Slow Players, modes and keys](https://slowplayers.org/modes-keys/) (DADGAD).\r
\r
## Blues guitar: inflections and positions\r
@group Styles and progressions\r
\r
### String inflections\r
\r
- A **string bend** raises a fretted note by pushing the string sideways. Blues players bend most often by a semitone or a whole tone, and sometimes by a tone and a half.\r
- A **bend and release** gives three pitches from one pluck: the note, the bent note, and the note again.\r
- Many blues bends are **between** the equal-tempered notes. One study counts over a hundred inflections in a single period of Lonnie Johnson's recordings, many of them not matching equal temperament.\r
- **The "blue third":** the third of the key, played somewhere between minor and major. Ethnomusicologist Gerhard Kubik describes this "neutral" third as roughly 320 to 360 cents above the root (a minor third is 300, a major third 400). On guitar this is a quarter-tone bend of the minor third.\r
- T-Bone Walker changed his wound G string for a plain one so that he could bend more: an early example of choosing strings for the style.\r
\r
### Positions and motion\r
\r
- The pentatonic boxes are tied to chord shapes. The study maps the scale onto the C, A and G shapes of the CAGED system, each within a four-fret span.\r
- Lonnie Johnson often linked two of these areas by **sliding with the third finger** along one string.\r
- The study's central idea: blues lines come from the **layout of the fretboard and the movements of the hand** as much as from scales. Players develop motives (short figures) for each of the I, IV and V chords and vary them.\r
- The **blue fifth** (♭5) is used sparingly but in an attention-drawing way, which may be why writers have given it so much weight.\r
\r
{{scalemap: A blues 7 | The A blues scale against an A7 chord: R, 5 and ♭7 are chord tones; the grey ♭3 sits a half step below the chord's third (C♯), the note blues players bend toward.}}\r
\r
Example: over A7 in an A blues, bend C (string 3, fret 5) up a quarter tone toward C♯ and release. Over D7, aim for C as the seventh of D7 without bending.\r
\r
Exercise: write one short motive for each chord of a 12-bar blues in A (A7, D7, E7). Play the whole form using only those three motives, varied each time.\r
\r
Exercise: play C on string 3 (fret 5), then bend it slowly from C to C♯ and stop at three points on the way. Sing each pitch. Decide which one sounds most "blue" over an A7 chord.\r
\r
Sources: Nelson, *Melodic Improvisation on a Twelve-Bar Blues Model* thesis (City, University of London), on Lonnie Johnson and T-Bone Walker, citing Kubik (1999); Open Music Theory v2, "Blues Harmony".\r
\r
## Jazz guitar: comping the standard progressions\r
@group Styles and progressions\r
\r
- **Shell voicings** on the low strings: root on string 6 or 5, plus the third and seventh. They outline the harmony and leave room for a pianist or soloist.\r
  - For a ii – V – I in C: Dm7 (D on string 5, F and C above), G7 (G on string 6, F and B), Cmaj7 (C on string 5, E and B).\r
- **Drop-2 voicings** on strings 4–1 or 3–1 for a lighter, higher sound. Keep common tones on the same string and move other voices by step.\r
- **Guide-tone line:** in a ii – V – I, the seventh of each chord falls a half step to the third of the next. Play only those two notes on strings 3 and 2 and listen to the line.\r
- Apply the same shapes to the jazz progressions in the theory file:\r
  - **Turnarounds:** C – A7 – Dm7 – G7, then the tritone version C – E♭7 – Dm7 – D♭7 (the bass moves by half step).\r
  - **Backdoor:** Fm7 – B♭7 – Cmaj7.\r
  - **Minor ii – V:** Dø – G7♭9 – Cm6.\r
  - **"So What":** quartal voicings (stacked fourths) on strings 4–1 over Dm7 and E♭m7.\r
\r
{{chords: Dm7 G7 Cmaj7 | guitar | ii–V–I in C for shell and drop-2 practice.}}\r
\r
{{chords: C Eb7 Dm7 Db7 | guitar | The turnaround with tritone substitutes: a bass line falling by half steps.}}\r
\r
{{chords: Dø G7b9 Cm6 | guitar | The minor ii–V–i in C minor.}}\r
\r
Example: comp a two-bar turnaround in C: Cmaj7 (two beats), A7 (two beats), Dm7 (two beats), G7 (two beats), with each chord short and on beats 2 and 4.\r
\r
Exercise: play the "Autumn Leaves" cycle with shell voicings only, then with drop-2 voicings on strings 4–1. Record both and compare.\r
\r
Sources: Open Music Theory v2, "Jazz Voicings" and "ii–V–I"; the music theory file, **Jazz standard progressions**.\r
\r
## Brazilian guitar: samba, choro and the seven-string\r
@group Styles and progressions\r
\r
### The samba levada\r
\r
- A **levada** is the rhythmic accompaniment pattern played by the guitarist's right hand.\r
- The roles are split, like a percussion section:\r
  - The **thumb** plays the bass notes, in the role of the surdo (bass drum).\r
  - The **fingers** play short block chords on the higher strings, in the rhythm of the tamborim.\r
- The best-known tamborim pattern, called **teleco-teco** by musicians, groups 16 pulses as 2 + 2 + 3 + 2 + 2 + 2 + 3. The name itself is the rhythm: "te-co" is a group of two, "te-le-co" a group of three.\r
- In partido alto, the same pattern appears in the pandeiro, rotated, so guitar and percussion cross and complete each other.\r
- Chord changes are often **anticipated**: they arrive a sixteenth before the bar. In a progression such as F – D7 – Gm – C7, the guitarist's chord pulls fall on the three-pulse groups.\r
\r
{{chords: F D7 Gm C7 | guitar | The progression from the samba levada example.}}\r
\r
### Choro and the seven-string guitar\r
\r
- The **seven-string guitar** adds a low string below the sixth. Traditionally it is tuned to **C**; some players argue for **B**, which continues the fourths between the bass strings. Modern strings make C, B and even A possible.\r
- **Dino Sete Cordas** (from the 1950s–60s) defined the traditional style, with a steel seventh string played with a thumbpick for volume. Later players moved to nylon strings for more tone colour; Raphael Rabello extended the style with solo virtuosity.\r
- **Baixaria** is the bass counter-melody that answers the melody:\r
  - It works as **question and answer** with the soloist.\r
  - It leads the changes between sections and the returns to the A section.\r
  - Some baixarias are fixed by the composer ("baixaria de obrigação") and appear in the score.\r
  - **Slurs** (hammer-ons and pull-offs) are essential: the note is plucked once and the left hand links it to the next.\r
  - Modern players colour baixarias with substitutions, for example an arpeggio of G♭7 (the tritone substitute) before F instead of the diatonic C7.\r
- Choro harmony (diminished passing chords, secondary dominants, I – VI7 – ii – V) is covered in the theory file under **Brazilian standard progressions**.\r
\r
{{chords: C C#o7 Dm7 G7 | guitar | I – ♯I°7 – ii – V, the choro move a baixaria often links.}}\r
\r
### Bossa nova guitar\r
\r
- The guitar moves in **four careful voices**, and many chord choices follow from smooth voice leading rather than from the melody.\r
- Leaving out the third of a chord makes it ambiguous, a sound bossa nova guitarists use on purpose.\r
- The thumb keeps a steady bass on beats 1 and 2 (in 2/4), while the fingers play syncopated chords.\r
\r
Example: a samba levada on F – D7 – Gm – C7: thumb on the root of each chord on the beat, fingers on the top three strings following 2 + 2 + 3 + 2 + 2 + 2 + 3, with each new chord arriving a sixteenth early.\r
\r
Exercise: clap the 2 + 2 + 3 + 2 + 2 + 2 + 3 pattern while saying "te-co te-co te-le-co te-co te-co te-co te-le-co". Then play it with your fingers on one chord, with your thumb on beats 1 and 2.\r
\r
Exercise: write a two-bar baixaria that leads from G7 to C, ending on the C in the bass. Use at least one slur.\r
\r
Sources: Livramento, the guitar in samba (UDESC, Portuguese), for the levada, teleco-teco and partido alto; Borges, the seven-string guitar in choro (UnB, Portuguese), for tuning, strings and baixaria, citing Braga (2004) and Carrilho; Gava, The Harmonic Language of Bossa Nova (UNESP, Portuguese).\r
\r
## Flamenco guitar: positions, compás and right hand\r
@group Styles and progressions\r
\r
### Positions\r
\r
- Flamenco guitarists think in **positions**, not keys. Each position has its own chord shapes and open-string colours; a capo moves it to suit the singer.\r
  - **Por arriba** (E position): Am – G – F – E. The home chord is E major, over a Phrygian scale.\r
  - **Por medio** (A position): Dm – C – B♭ – A.\r
- See **Flamenco harmony** in the theory file for the mode, the Andalusian cadence and the 12-beat compás.\r
\r
{{chords: Am G F E | guitar | The Andalusian cadence por arriba (E position).}}\r
\r
{{chords: Dm C Bb A | guitar | The same cadence por medio (A position).}}\r
\r
### Right-hand techniques\r
\r
- **Rasgueado:** strumming with the fingers, often flicking them out one after another for a rolling burst. Used to accompany song and dance.\r
- **Picado:** single-note runs played with rest strokes, alternating index and middle fingers.\r
- **Tremolo:** the flamenco pattern is p – i – a – m – i (thumb, then four notes on the treble string). The classical tremolo is p – a – m – i, with three treble notes.\r
- **Alzapúa:** a thumb technique that uses down- and up-strokes, thought to come from plectrum playing. Considered one of the hardest techniques.\r
- **Golpe:** tapping the soundboard with a finger, usually on a tap-plate (golpeador) that protects the top.\r
- Many flamenco players support the guitar with the upper right arm at the elbow, which frees the hand for these techniques.\r
\r
Example: in por arriba, rock between E and F with rasgueados on the accents of the compás (3, 6, 8, 10, 12), then play the Andalusian cadence once to close.\r
\r
Exercise: play the flamenco tremolo (p – i – a – m – i) on string 1 over an open E bass, slowly, until all four treble notes are even. Then compare with the classical p – a – m – i.\r
\r
Sources: [Richter Guitar, flamenco techniques and definitions](https://richterguitar.com/flamenco-guitar/flamenco-guitar-techniques-and-definitions/); Wikipedia, [Rasgueado](https://en.wikipedia.org/wiki/Rasgueado) and [Flamenco guitar](https://en.wikipedia.org/wiki/Flamenco_guitar); Moore, [The Flamenco Key](https://pages.ucsd.edu/~moore/solbul.pdf). The techniques are described here only in outline; learning them properly needs a teacher or a dedicated method.\r
\r
## Rhythm guitar across styles\r
@group Styles and progressions\r
\r
How the same few chords change character with the right-hand pattern. Each style's progressions are in the theory file's **Progression standards** group.\r
\r
- **Reggae:** short chords on the off-beats (the skank), usually small triads on the top three or four strings, cut short by releasing the left-hand pressure. Bass and drums carry the beats. Progressions are simple: I – IV, I – IV – V – IV.\r
- **Rock:** power chords and open chords, often on modal progressions such as I – ♭VII – IV (D – C – G) or ♭VI – ♭VII – I (A♭ – B♭ – C).\r
- **Metal:** palm-muted power chords on a low pedal tone, with Aeolian (E5 – C5 – D5), Phrygian (E5 – F5) or tritone (E5 – B♭5) moves.\r
- **Country and bluegrass:** "boom-chick" (bass note on the beat, chord strum after), with alternating bass between root and fifth, on I – IV – V and II7.\r
- **Celtic:** open drones and power chords in DADGAD, with a minor home chord and a major chord a step below (Em – D) for Dorian tunes.\r
- **Salsa and Latin:** guitar parts follow the clave and the piano montuno; see **Afro-Cuban clave and salsa** in the theory file.\r
\r
{{chords: G C D C | guitar | The progression to play in each rhythm style.}}\r
\r
{{chords: E5 F5 | guitar | The Phrygian metal move i – ♭II on power chords.}}\r
\r
Exercise: play G – C – D – C four times, once in each style: reggae skank, rock eighth notes, country boom-chick, and a palm-muted metal version (G5 – C5 – D5 – C5). Keep the tempo the same.\r
\r
Sources: [Guitar World, Bob Marley rhythm styles](https://guitarworld.com/lessons/bob-marley-reggae-rhythm-guitar); [Splice, reggae chord progressions](https://splice.com/blog/reggae-chord-progressions/); Lilja, [Harmonic function and modality in classic heavy metal](https://uis.brage.unit.no/uis-xmlui/handle/11250/3047843); Open Music Theory v2, "Modal Schemas"; [Slow Players, modes and keys](https://slowplayers.org/modes-keys/).\r
\r
## Genre-specific technique\r
@group Genres and practice\r
\r
- **Blues**: bends (half and full), vibrato, the minor pentatonic with the blue note (♭5), call and response, the shuffle rhythm (triplet feel).\r
- **Rock**: power chords, palm muting, pentatonic riffs, double-stop bends, hammer-ons and pull-offs for speed.\r
- **Metal**: gallop picking (down-up-down pattern on fast eighths), palm muting, pinch harmonics, tremolo, down-tuned strings.\r
- **Jazz**: ii–V–I voicings with extensions, the guide-tone (3rd and 7th) line, single-note lines in modes, the chord-melody approach.\r
- **Country**: hybrid picking, bends with the pedal steel feel, the Travis picking pattern, the open chords.\r
- **Flamenco**: rasgueado (fanned strumming with the fingers), tremolo, golpe (tapping the body), Phrygian scales, the Andalusian cadence.\r
- **Fingerstyle folk**: Travis picking, alternate bass patterns, open tunings.\r
\r
For each style's chord progressions and a deeper look at blues, jazz, Brazilian and flamenco guitar, see the **Styles and progressions** group.\r
\r
Exercise: choose one genre above and learn one signature technique, then play a short phrase in that style over a I–IV–V progression in A.\r
\r
## Practice map\r
@group Genres and practice\r
\r
- Name every note on the neck within the first position (frets 0 to 4). Then name the notes on frets 5 to 9, and then 9 to 12.\r
- Play a major scale in one position, then the next. Say each note aloud, and sing the interval to the next.\r
- Practise one triad on every string set, and name the chord tones and their roles.\r
- Use the metronome: start at 60 BPM, increase by 5 when the tempo is clean for a full minute.\r
- Record yourself at each tempo. Listen for uneven volume and buzzing.\r
\r
Sources: the fretboard, shapes and scale patterns are standard guitar references. The pinch harmonic and tapping descriptions were checked against lesson sites (for example [Rockschool pinch harmonics lessons, MusicGurus](https://www.musicgurus.com/courses/rockschool-guitar-online-video-tutorial-grade-6/lessons/pinched-harmonics-rockschool-guitar-grade6) and [Loudwire guitar terms](https://loudwire.com/guitar-terms-every-player-should-know/)).\r
`,ti=`# Trumpet\r
\r
Everything specific to the B♭ trumpet: transposition, valves and slides, the harmonic series, embouchure, air, tonguing, range, pedal tones, flexibility, intonation, mutes and practice. Read the music theory file alongside this one, especially the sections on intervals and the harmonic series.\r
\r
How to use this file: read a topic, do its exercise with a tuner and a metronome, and write down what you hear. The **Styles and improvisation** group applies the theory file's progression library to the trumpet: chord symbols in written pitch, a blues practice order, jazz articulation and progression drills. Many trumpet skills are physical, so short daily sessions beat one long one.\r
\r
A note on sources: this file mixes well-established principles with approaches that teachers disagree about. Where that happens, both views are given and marked **(disputed)**. Settle those questions with a method book such as Farkas's *The Art of Brass Playing* or a qualified teacher.\r
\r
## Transposition: written and sounding pitch\r
@group Basics\r
\r
{{notes: C E G | piano | The same chord twice: concert C–E–G, and below it the trumpet's written D–F♯–A, a whole step higher.}}\r
{{notes: D F# A | piano}}\r
\r
- A B♭ trumpet is a transposing instrument. The written note sounds a major second (whole step) lower. Written C sounds B♭; written D sounds C.\r
- Concert pitch is what the listener hears. Written pitch is what the player reads. The app shows concert pitch by default; the "Bb trumpet" option shows written pitch.\r
- A trumpet part is written a major second higher than the concert line. A concert C major part is written in D major for trumpet, so the key signature has two more sharps (or two fewer flats).\r
- Intervals are identical in written and concert pitch, because both notes move by the same amount. This is why the Interval Shift game does not change with the Bb option.\r
\r
Example: a concert line C – E – G – C (C major triad) is written D – F♯ – A – D for the trumpet.\r
\r
Exercise: write a concert C major scale, then write the trumpet part in D major. Check that the intervals between notes are unchanged.\r
\r
## Valves and slides\r
@group Basics\r
\r
- Three piston valves change the length of tubing. Valve 1 lowers the pitch by 2 semitones, valve 2 by 1, valve 3 by 3.\r
- Combinations add the lowerings: 1+2 lowers by 3, 2+3 by 4, 1+3 by 5, 1+2+3 by 6.\r
- Each valve loop has a slide ring: pulling a slide lengthens its tube. The 1st and 3rd slides are the ones used for intonation in most charts. The main tuning slide sets the overall pitch.\r
- A lower-pitched note needs more tube length. The valve loops and the slides are measured in the same unit (the effect of a slide is the same as adding tubing), which is why a slide correction changes every note played with that valve.\r
\r
Exercise: play the open G, then press valve 1 and valve 2 separately, then together. Write down the pitch of each.\r
\r
## The harmonic series and partials\r
@group Basics\r
\r
{{notes: Bb Bb F Bb D F Ab Bb | piano | The pitch classes of the open (no valves) harmonic series: a B♭ major chord plus A♭, the flat seventh partial.}}\r
\r
- A trumpet is a brass instrument with a tube of about 1.47 m. The bore is mostly cylindrical and flares at the bell. The pitch you produce depends on how you buzz your lips and on the tube length the valves select.\r
- Each note is a **partial** of the harmonic series: partial 1 is the fundamental (the pedal), partial 2 is an octave above, partial 3 a fifth above that, and so on. Partial n sounds at n times the fundamental frequency.\r
- With the same valves, changing the lip buzz moves to a different partial. Valves and slides move the whole series.\r
- The harmonics are not equal to equal temperament. Partial 7 is about 31 cents flat of the equal-tempered note, which is why the app's seventh partial is shown as out of tune.\r
\r
Example: with no valves, the partials sound roughly B♭ (fundamental), B♭ (octave), F (fifth), B♭ (two octaves), D (major third above that), F, A♭ (flat), B♭. The notes of a B♭ major chord appear naturally.\r
\r
Exercise: play open partials 2 to 6 (lip slurs, no valves) and tune each one with a tuner. Note which one is most out of tune.\r
\r
## Embouchure: the lip setup\r
@group Embouchure and air\r
\r
- The **embouchure** is the lips and the facial muscles around them. They hold a seal with the mouthpiece and leave a small opening, the **aperture**, for the air.\r
- **Two separate jobs** (Porter): the **set** (how the lips are prepared) and the **transition** (how you move between notes). A good set can be ruined by bad movement.\r
- **Ready to vibrate:** like a drum head or a guitar string, the lips should be flat and slightly taut, held still at the rim and free in the middle.\r
\r
### The four-step set (Charlie Porter)\r
\r
Learn it on a visualizer (a ring the size of the rim; a scissor handle works), then the mouthpiece, then the trumpet.\r
1. **Hide the red.** Teeth lightly touching, press the lips together so the red part disappears. Do not curl the lips over the teeth.\r
2. **Seal.** Place the ring with firm, painless pressure, equal on the upper and lower teeth. Do not open the lips while placing it.\r
3. **Pull apart.** With the pressure kept, pull the upper lip up and the lower lip down. Exaggerate at first, then use about 3 to 6 mm. The pressure holds the opening in place.\r
4. **Wet the centre once**, breathe through the corners and blow.\r
\r
Test: you should get **air alone** first, then a buzz from the same setting. A rattle in the air means the lips still touch. Air but no buzz means they are too far apart.\r
\r
Avoid in step 3:\r
- Opening the jaw without moving the lips on the rim.\r
- Stretching sideways (the "smile" embouchure).\r
- Puckering forward.\r
\r
### Points of agreement and disagreement\r
\r
- Porter and Davis agree: the rim should sit **outside the red** of the lips, and the lips should not be pinched together at the centre.\r
- Davis's ideal: support at the corners, a relaxed centre. He rarely advises changing an embouchure, and sees most "chop problems" as air problems.\r
- **Disputed:** placement. Davis accepts more upper lip, more lower lip, or off-centre. Porter teaches equal weight on both rows of teeth. Centred placement and more upper lip both have professional users.\r
- **Notes should start with air** ("foo"), not by the lips bursting open ("poo"). Otherwise the lips and the tongue both articulate, and the attack is unclear.\r
\r
Exercise: do the four steps five times on the visualizer for each time on the mouthpiece. Each time, check air alone, then air into buzz.\r
\r
Exercise: on the visualizer, with air only, move from a wide opening to a small one and back without bunching the chin.\r
\r
Sources: Charlie Porter, How To Form a Trumpet Embouchure in Four Steps ([steps 1 and 2](https://youtu.be/lLE_-ly8hrQ?t=730), [step 3](https://youtu.be/lLE_-ly8hrQ?t=1084), [step 4](https://youtu.be/lLE_-ly8hrQ?t=1274), [starting notes with air](https://youtu.be/lLE_-ly8hrQ?t=1804)); Bryan Davis, Trumpet A-Z ([E for Embouchure](https://youtu.be/g5s4tkbCyOI?t=121)).\r
\r
## Air and breath support\r
@group Embouchure and air\r
\r
- **Less air than you think.** The mouthpiece throat is small, and air that cannot pass backs up. Davis traces mouthpiece pressure, pinching, throat tension and a feeling of back-pressure to **overblowing**.\r
- **Release, do not push.** Davis describes playing as releasing well-supported air. If it feels like blowing, you are probably overblowing.\r
- **Higher notes use less air** at the same loudness, so blowing harder to go up works against you.\r
\r
### Find the right amount\r
\r
1. Play a written G in the staff and keep the pitch in mind.\r
2. Blow through the mouthpiece alone, softly, then hard, then find the point where air passes most freely. Puffing cheeks or a swelling neck mean too much.\r
3. Play the G with exactly that air.\r
\r
### Breathing\r
\r
- Take the breath you would take before a physical effort, such as a dive or a sprint start.\r
- Keep the chest up while you play, instead of letting it sink as the air runs out. That is Davis's support.\r
- **Disputed:** what the belly does. Davis says the core engages, the chest rises and the belly does **not** push out. Many methods teach a low breath where the belly and ribs expand. Use the one that leaves you full, free and without tension.\r
\r
Exercise: play a loud G with the chest held up until the air is gone, with a crescendo at the end. Notice the upper abdominal muscles that work: these are the ones Davis uses for core compression.\r
\r
Exercise: spend part of each day playing as softly as possible with a clear tone. It trains the lips to respond to little air.\r
\r
Sources: Bryan Davis, Trumpet A-Z ([A for Air](https://youtu.be/pQkc2hkdhNk?t=95), [B for Breathing](https://youtu.be/QS7C4Z0yq6Y?t=62), [O for Overblowing](https://youtu.be/cZ4o-1LBU9c?t=98), [R for Release](https://youtu.be/wUltmo4HyKo?t=93), [U for Upper Register](https://youtu.be/D241W7v97Jo?t=155)).\r
\r
## What changes the pitch: four views\r
@group Embouchure and air\r
\r
With the valves unchanged, what moves you to the next partial? Good players disagree, and each describes what they feel. Treat these as ways to practise, not as settled physics.\r
\r
- **Chris Coletti: lip tension.** The main mechanism is how taut the lip muscles are inside the mouthpiece.\r
  - Muscles only pull, so tension comes from opposing muscles resisting each other. The lips firm up **without changing position**.\r
  - His tests: change the aperture, or the air, on one note, and the note does not have to change.\r
- **Charlie Porter: smaller aperture, flat lips.** Going up, the aperture gets smaller but never closes. Muscles that pull the lips apart balance the ones that close them, and the lips draw in toward the teeth, so a smaller area vibrates.\r
- **Bryan Davis: three compressions.** Air speed is controlled by the **core**, the **tongue level** and the **lips**. He relies mostly on the core, uses the tongue for fine movement, and avoids the lips. He says aperture pinching is the method most players learn first, and the least efficient.\r
- **John Dante: the tongue.** A flat tongue, with its sides between the back teeth, seals the mouth. The middle of the tongue rises to compress the air.\r
\r
What they share:\r
- Do **not** pinch the lips shut, and do not force more air.\r
- Practise softly, where force cannot hide a problem.\r
\r
Two cautions:\r
- Davis says a note an octave higher needs half the air at twice the speed. Take it as a practical picture, not a measured law.\r
- Coletti notes that scans of elite horn players show the tongue moving during a change of note and then coming back down, so its motion may matter more than its position.\r
\r
Exercise: hold a middle G and change one thing at a time: air, aperture, tongue. Note what changes the loudness, the tone or the pitch, then decide which view describes your own playing.\r
\r
Sources: Chris Coletti for tonebase Brass, How to Play High Notes ([lip tension](https://youtu.be/gl277WWoUHw?t=93), [aperture and air tests](https://youtu.be/gl277WWoUHw?t=318), [the tongue](https://youtu.be/gl277WWoUHw?t=412)); Porter ([balanced muscles](https://youtu.be/lLE_-ly8hrQ?t=2094), [vibrating area](https://youtu.be/lLE_-ly8hrQ?t=2478)); Davis ([T for Three](https://youtu.be/bGQ1PD8bo3o?t=124), [his balance](https://youtu.be/pOODnmpVQ8g?t=341)); John Dante ([tongue seal](https://youtu.be/LGg2byID3Xs?t=157)).\r
\r
## Tonguing and articulation\r
@group Embouchure and air\r
\r
- **Tonguing is a release** (Davis): the tongue starts in the way of the air, and moving it away starts the note. Moving the tongue into the air adds an extra motion.\r
- Tonguing starts a note cleanly. The tongue touches just behind the upper front teeth (the alveolar ridge), then releases to start the buzz.\r
- Syllables: "too", "tah" or "dah" for a normal attack. "Doo" softens the attack; "tu" is clear and fast. Try each to hear the change.\r
- Single tonguing: one stroke per note. Double tonguing ("tu-ku") and triple tonguing ("tu-tu-ku") are used in fast passages. Practise them slowly and evenly.\r
- **Whistling shows the tongue's job** (Davis): the tongue moves while the jaw and the lips stay still, and higher notes need less air, not more. The contact point behind the teeth moves further back as you go up.\r
- **Keep the jaw out of it** (Davis): if the jaw drops with the tongue on low notes, it may not come back up in time, and slurs become slow.\r
- Legato means the tongue barely interrupts the airflow. Slurs are played with no tonguing between notes.\r
- **Disputed:** the tongue position for high and low notes.\r
  - The traditional view uses a high "ee" shape for high notes and a low "ah" shape for low ones.\r
  - Davis agrees the tongue moves, but avoids vowels because they change his sound.\r
  - Dante keeps the tongue flat with its sides between the back teeth, and lets only the middle rise and the tip articulate.\r
  - Coletti says the tongue's motion helps a change of note, but its position does not set the note.\r
\r
Exercise: play one note eight times, tonguing each time with "tu" at the same tempo. Then do the same with "du", then "ta". Listen for the clearest attack.\r
\r
Exercise: whistle an arpeggio in front of a mirror, then tongue it while whistling. Copy the same tongue motion on the trumpet, with the jaw still.\r
\r
Sources: Davis, Trumpet A-Z ([R for Release](https://youtu.be/wUltmo4HyKo?t=219), [W for Whistle](https://youtu.be/pOODnmpVQ8g?t=155), [J for Jaw](https://youtu.be/yzaUZHAni0Q?t=91)); Dante, The #1 Tongue Position Mistake ([tongue position](https://youtu.be/LGg2byID3Xs?t=92)); Coletti ([the tongue](https://youtu.be/gl277WWoUHw?t=412)).\r
\r
## Range: low, middle and high\r
@group Range and tone\r
\r
- Practical range for most players runs from about F♯3 (written, sounding E3) to about C6 (written, sounding B♭5). The app's fingerings cover the pedal B♭2 and concert E3 to B♭5 (written F♯3 to C6).\r
- **Low register** (roughly the pedal up to the first partials): the lips are relaxed and vibrate more, the air moves slowly and steadily, and the mouthpiece pressure is light. Low notes need air more than pressure.\r
- **Middle register** (about the staff range): the most common playing area. The balance of air and lip tension is at its most efficient here.\r
- **High register** (above the staff): firmer lips, more compression and a **smaller** quantity of air. Porter, Coletti and Davis all warn against squeezing the lips together and against pressing the mouthpiece harder.\r
- **Disputed:** the pivot. Some players move the trumpet slightly as they go up (bell moving down), which changes the angle of the lips on the mouthpiece. Others say the pivot should be kept small or avoided. Test with a mirror and a tuner.\r
\r
### Building range\r
\r
- **Think falsetto** (Davis): like a singer changing register, use more core support and a smaller air column instead of pushing.\r
- **Approach new notes from familiar ones:** first a fast slur through the partials, then arpeggios, then melodies, and only then pick the note out directly.\r
- **Repeat, but rest.** A new note needs very many easy repetitions. Secure the highest note you play comfortably before adding the next.\r
- **Start high notes softly.** Porter approaches them as soft notes and backs off the air.\r
- **Keep the same loudness going up** (Davis): ride the core support up and ease off the volume. Without that, the top notes come out louder and the lips work harder.\r
\r
Exercise: with valves 1+3, slur a soft G major triad up and down. Add the F above, then the upper G, getting softer as you rise. Then move up by half steps through the valves.\r
\r
Exercise: find your highest comfortable note. Approach it twenty times by soft arpeggio, resting whenever the lips feel tired. Add a half step only when it is secure.\r
\r
Sources: Davis, Trumpet A-Z ([F for Falsetto](https://youtu.be/gUXeH5i1T7g?t=280), [S for Shortcuts](https://youtu.be/s8MI5HRqN90?t=249), [V for Volume](https://youtu.be/ndM8D86kTyE?t=309)); Porter ([high notes as soft notes](https://youtu.be/lLE_-ly8hrQ?t=3013)).\r
\r
## Pedal tones\r
@group Range and tone\r
\r
- A **pedal tone** is a fundamental (partial 1) played with the valves. Pedals sit in the bottom of the register.\r
- **Disputed:** their value for range. One view holds that pedals help set a good lip position and help build a stable embouchure. A counter view notes that many pedal players let their lips roll out and that pedals alone do not build the muscles needed for the high register.\r
- Practical routine most teachers accept: play pedals softly, with a relaxed embouchure and steady air, for short sessions. Then return to the middle register with the same setup.\r
- Each valve combination has its own pedal, partial 1 of that combination. The app's charts show only the open pedal, B♭2.\r
\r
Exercise: play the pedal B♭ (no valves, soft), then the pedal with valve 2 (A), then valves 1+2 (G). Use a tuner. Hold each for four beats.\r
\r
## Lip slurs\r
@group Range and tone\r
\r
- A **lip slur** changes partial without changing valves. The name is misleading: how much is lips, tongue and air is disputed (see **What changes the pitch: four views**).\r
- Slur exercise: play open partials 2 to 6 in one slurred phrase, then back down. Keep the air steady and the tone even.\r
- Lip slurs train the embouchure's flexibility and help you hear the harmonic series.\r
\r
Exercise: slur from the open B♭ up to the octave and back, then add valves to shift the whole pattern to other keys (press valves 1+2 for G, valve 2 for A, and so on).\r
\r
## Valve combinations and fingering alternatives\r
@group Fingerings and effects\r
\r
- Many notes have several valve combinations, each with a different tuning. The conventional fingering is the one most in tune without slide help.\r
- Combinations 1+3 and 1+2+3 are the most out of tune; they often need the 1st and 3rd slides. Learn your own corrections.\r
- Alternative fingerings: a note can be played with an open valve on a higher partial, or with valves on a lower partial. The two may differ in tone colour and tuning.\r
- The app's Scale Fingering Chart lists the alternatives for each note in a scale. Pentatonic notes can be outlined to find the common fingerings.\r
\r
Exercise: choose one note (for example the D). Play it on every partial and valve combination that produces it, and rank them by tuning and ease.\r
\r
## Half valves, trills and valve effects\r
@group Fingerings and effects\r
\r
- **Half valve** (or half-valve) technique: the valve is pressed partway. It can change tuning and tone colour, and is used for special effects (a "shake" or a bent note). Keep the valve controlled, not loose.\r
- **Valve trill**: alternate two valve combinations quickly, for example open and valve 1 (a whole step between them), or valves 2 and 1+2. Press with the fingers, not the wrist.\r
- Fall (the note drops in pitch as the air slows) and doit (the note rises at the end): used as expressive ends. Practise by slowing the air and lowering the lips, or by raising the air speed.\r
\r
Exercise: trill open and valve 2 (a semitone apart) for eight beats, then valve 1 and open (a whole step) for eight beats. Keep the trill even and in tune.\r
\r
## Flutter tongue, growl and effects\r
@group Fingerings and effects\r
\r
- **Flutter tongue**: the tongue rolls or vibrates as the air passes, producing a rough, fluttering sound. Practice by saying "rrr" into the mouthpiece with a steady air stream.\r
- **Growl** (singing and buzzing): sing a note while playing it. The effect is a split sound, used in jazz and contemporary music.\r
- **Mutes**: straight mute (sharper, quieter, slightly sharp in pitch), cup mute (softer, warmer), harmon mute (nasal, classic jazz). A mute changes the tuning, so adjust the slides and listen again.\r
\r
Exercise: play one note with a straight mute, then with a cup mute, then with a harmon. Tune each with the tuner and note the slide change needed.\r
\r
## Dynamics and articulation control\r
@group Range and tone\r
\r
- Louder playing needs more air and a firm but relaxed embouchure, not more mouthpiece pressure.\r
- Softer playing needs slow, steady air and a smaller aperture. Avoid letting the lips collapse.\r
- Crescendo and diminuendo: change the air speed smoothly. Practice by holding a long note and varying the dynamic over eight beats.\r
\r
Exercise: play a long note from pianissimo to fortissimo over eight beats, then back to pianissimo. Keep the pitch stable throughout.\r
\r
- Davis's advice:\r
  - Practise technical studies softly by default, as Clarke's book asks.\r
  - Notes tend to sink as they get louder and rise as they get softer. Hold the pitch.\r
  - Your best loud sound is at about 75 to 80 % of your maximum effort.\r
  - Do not exaggerate the crescendo in rising lines. Later, practise getting softer as you rise.\r
\r
Sources: Davis, Trumpet A-Z ([D for Dynamics](https://youtu.be/A5HIsTtW25Y?t=94)).\r
\r
## Note bends, buzzing and the pencil exercise\r
@group Range and tone\r
\r
### Note bends\r
\r
- A **bend** lowers a note a half step without changing the fingering. A **reverse bend** keeps the pitch while you finger a half step higher.\r
- Davis bends with the core and the tongue level rather than the lips, and uses bends daily to focus the air and strengthen the corners. Whistle the bend first.\r
\r
### Buzzing (disputed)\r
\r
- **Lip buzzing** (no mouthpiece): Davis finds it valuable but easy to overdo.\r
  - Say "m", blow gently, then grip at the corners rather than pinching the centre.\r
  - Stay low: he buzzes no higher than low C. Start with about 30 seconds a day.\r
- **Mouthpiece buzzing:** useful for a steady air column, but it is not how the lips work on the trumpet.\r
  - Davis's test: take the trumpet off while playing. Only a whisper of air means efficient playing; a buzz means overblowing.\r
  - Porter uses the mouthpiece as a step between the visualizer and the trumpet, and Coletti to feel the lips firm up without blowing or pressing harder.\r
\r
### Pencil exercise\r
\r
- Davis prefers this version: hold a pencil **gently between the teeth**, close the lips around it and blow without letting air escape. Alternate 5 to 6 seconds on and off for about a minute.\r
- He advises against holding it up with the lips, which can teach pinching. It supplements playing and does not replace it. Do not overdo it.\r
\r
Exercise: play G, bend it to F♯ and return, all with open valves. Then play G, and finger A♭ (2+3) while keeping the pitch G. Work down by half steps.\r
\r
Sources: Davis, Trumpet A-Z ([N for Note Bending](https://youtu.be/HOSbz-GGWiA?t=92), [bends in E](https://youtu.be/g5s4tkbCyOI?t=215), [L for Lip Buzzing](https://youtu.be/liI9OxLQEcY?t=216), [mouthpiece test](https://youtu.be/cZ4o-1LBU9c?t=190), [I for Isometrics](https://youtu.be/iQ5xlCtgTrs?t=157)); Porter ([order of practice](https://youtu.be/lLE_-ly8hrQ?t=2637)); Coletti ([mouthpiece](https://youtu.be/gl277WWoUHw?t=255)).\r
\r
## Posture, hands and mouthpiece pressure\r
@group Embouchure and air\r
\r
- **Posture** (Davis): stand or sit up straight, with the head over the centre of the body. Feet shoulder-width apart and level, knees unlocked. When sitting, keep the thighs about level and do not lean back. Hold the arms away from the chest.\r
- **Pressure is never zero.** A little more in the high register is normal. The aim is a **grip** of the lips on the mouthpiece, not mashing it into them.\r
- **Left hand:** reach the slides comfortably if you need them. Davis finds that a hand touching the bell section damps the sound.\r
- **Right hand:** fingers in line with the valves, knuckles slightly bent, pads on the buttons. Keep the fingers close to the valves and press them firmly.\r
\r
Exercise: rest the trumpet on the open left hand, with the little finger out of the ring and the right thumb off the leadpipe. Play soft studies this way to learn how little pressure you need.\r
\r
Sources: Davis, Trumpet A-Z ([P for Posture](https://youtu.be/1CH0EqpWM6U?t=124), [G for Grip](https://youtu.be/HDsPNP00yJQ?t=187), [H for Hands](https://youtu.be/GF_q71iuH0Y?t=94)).\r
\r
## Mouthpieces, care and time off\r
@group Intonation and practice\r
\r
- **Mouthpiece** (Davis): comfort first, then sound.\r
  - A shallow cup brightens the sound but does not by itself make high notes easier. It also needs less air.\r
  - A slightly smaller diameter often does help. He suggests the smallest that is comfortable and sounds right for the style.\r
  - What suits another player may not suit you.\r
- **Wet or dry lips:** great players do both. Staying hydrated matters more.\r
- **Cleaning:** take it apart, pull a flexible brush through every tube with a little dish soap, and rinse with lukewarm (not hot) water. Let it dry, then grease the ends of the slides and oil the valves and casings. Davis does it monthly, and cleans mouthpieces daily.\r
- **Time off:** efficient players lose coordination more than strength. Restart gently.\r
\r
Sources: Davis, Trumpet A-Z ([M for Mouthpiece](https://youtu.be/b78U1z4TM7Q?t=155), [X for Xerochilia](https://youtu.be/rX3uG1s7fCg?t=62), [Y for Yuck](https://youtu.be/dFsvZNxzqCE?t=91), [Z for Zero](https://youtu.be/hSKvwKPAT9U?t=220)).\r
\r
## Intonation and tuning\r
@group Intonation and practice\r
\r
{{notes: Bb C D Eb F G A | piano | The concert B♭ major scale to check note by note with a tuner.}}\r
\r
- Intonation is measured in cents from equal temperament. A note 20 cents sharp is audible; 50 cents is a quarter of a semitone and clearly wrong.\r
- Many intonation problems come from valve combinations. Pull a slide to make a note flatter, push it in to make it sharper.\r
- **Slides can only flatten.** Sharp combinations (1+2, 2+3, 1+3, 1+2+3) need a slide; the flat fifth partial (written D5, E♭5, E5) is adjusted with the lips or another fingering.\r
- The app's slide percentages are approximate, because slide lengths differ between trumpets. Use the pitch meter at the top of each trumpet mode to find your own positions.\r
- Use a tuner in practice. Play a long tone, adjust the slide only for the valves that need it, then check the whole range.\r
- Good intonation also depends on air speed: a note played too softly often goes flat.\r
\r
Exercise: play a B♭ major scale with a tuner, noting each note's cents deviation. Correct only the notes outside 10 cents, then play it again.\r
\r
## Practice routine: warm-up, long tones, flexibility\r
@group Intonation and practice\r
\r
- Warm-up (5 minutes): breathe, buzz on the mouthpiece, play long tones on the middle register, then slur from low to high.\r
- Long tones (10 minutes): hold each note of a scale for eight beats, steady and in tune. Vary the dynamic.\r
- Flexibility (10 minutes): lip slurs between partials, then lip slurs with valves.\r
- Technique (15 minutes): scales in all keys, articulation patterns, one register study.\r
- Repertoire (rest of session): the music you need for your playing.\r
- Rest: take two minutes between sections. Stop before the lips tire; fatigue causes bad habits.\r
\r
How to practise (Davis):\r
- **Work in short bursts on fresh lips**, so tiredness does not become part of the habit.\r
- **Change the order** of everything except a short warm-up.\r
- **Separate** warm-up, maintenance and new work. Well-learned exercises need only two or three visits a week.\r
- **Slow practice:** subdivide the beat in your head, and make each change of note smooth before adding speed.\r
- **Competence is the first stage.** Then repeat until it is as easy and beautiful as you can make it.\r
- For books, he recommends Arban and Clarke's *Technical Studies*, from the beginning.\r
\r
Sources: Davis, Trumpet A-Z ([C for Coordination](https://youtu.be/RfEwl3-fip0?t=94), [K for Kinesthesia](https://youtu.be/FgZPbRRP0VE?t=156), [Q for Quality](https://youtu.be/hQVGQnxjSQM?t=188)).\r
\r
Exercise: write your own 40-minute routine using the sections above. Keep it for two weeks, then review what improved.\r
\r
## Common problems and fixes\r
@group Intonation and practice\r
\r
- Lips tire quickly: check mouthpiece pressure (too much), check air (too little), and rest more often.\r
- Notes are flat in the high register: increase air speed; do not push the mouthpiece in.\r
- Notes crack when you move between registers: practise the slur across the break slowly, with a steady air stream.\r
- Sharp in the low register: check the air, which may be too fast; relax the lips.\r
- Buzzing on the mouthpiece is unstable: check the embouchure setup in a mirror; relax the corners.\r
\r
Exercise: record yourself on a scale, then name one problem in the recording and work on it for five minutes each day.\r
\r
## Ear training for trumpet\r
@group Intonation and practice\r
\r
- Identify intervals by the lip and valve shape: a major third and a minor third feel different in the embouchure as well as the ear.\r
- Sing before you play: sing each note of a scale before playing it, then check.\r
- Use the Interval Shift game in the app to practise intervals from a given fingering.\r
\r
Exercise: play a random note, sing the note a perfect fifth above, then play it. Check by tuner.\r
\r
## Reading chord symbols on B♭ trumpet\r
@group Styles and improvisation\r
\r
- Chord symbols on a trumpet part are transposed like the notes: **up a whole step** from concert pitch. A concert F7 is written G7.\r
- Rhythm-section players read concert pitch, so check which version a chart shows before you improvise.\r
- Common jazz keys and what the trumpet reads:\r
  - Concert F → written G.\r
  - Concert B♭ → written C.\r
  - Concert E♭ → written F.\r
  - Concert C → written D.\r
- The Roman numerals do not change. A concert ii – V – I in B♭ (Cm7 – F7 – B♭maj7) is written Dm7 – G7 – Cmaj7, still ii – V – I.\r
\r
### The blues in written pitch\r
\r
- **Basic blues, concert F, written G:** G7 (4 bars) | C7 (2) | G7 (2) | D7 | C7 | G7 | D7.\r
- **Jazz blues, written G:** G7 | C7 | G7 | G7 | C7 | C7 | G7 | G7 | Am7 | D7 | G7 E7 | Am7 D7. Some players use Bm7 (iii) instead of G7 in bar 11.\r
- **Bird blues** (Charlie Parker's "Blues for Alice"), written G: it opens Gmaj7 | F♯ø B7 | Em7 A7 | Dm7 G7 | C7 …, a chain of ii – Vs that still reaches IV (C7) in bar 5 and ends like the jazz blues.\r
\r
{{chords: G7 C7 D7 | piano | The three chords of the blues in written G (concert F).}}\r
\r
### Other standard progressions, written\r
\r
- **Rhythm changes,** concert B♭, written C: C – A7 – Dm7 – G7 (A sections), E7 – A7 – D7 – G7 (bridge).\r
- **Minor ii – V – i,** concert G minor, written A minor: Bø – E7♭9 – Am.\r
- **Andalusian cadence,** concert A minor, written B minor: Bm – A – G – F♯.\r
\r
Exercise: write out a concert F jazz blues in written pitch, bar by bar. Then do the same for concert B♭ (written C).\r
\r
Sources: Jazz Theory (MTC130), "The Blues" and "The Blues: Improv Strategies" (B♭ instrument editions); the music theory file, **The blues** and **Jazz standard progressions**.\r
\r
## Improvising on the blues: a trumpet practice order\r
@group Styles and improvisation\r
\r
This order comes from the course handouts for B♭ instruments. Concert F blues = **written G blues**.\r
\r
1. **Minor pentatonic** of the written key over the whole form: G B♭ C D F.\r
2. **Triads** of each chord (G, C, D), in different inversions. Improvise with triad notes only.\r
3. **Four-note arpeggios** (1 3 5 7): up, down, and up one chord, down the next.\r
4. **Guide tones:** the third and seventh of each chord, connected chord to chord.\r
   - G7: B and F. C7: E and B♭. D7: F♯ and C. Am7: C and G.\r
   - From G7 to C7, the seventh F falls a half step to the third E; the third B falls a half step to B♭, the seventh of C7.\r
5. **Chord scales:** Mixolydian on the dominant chords, Dorian on the minor chords.\r
6. **Connect the guide tones** with scale notes in between, by half step where possible. Write out your own solos this way.\r
\r
{{scale: G blues | piano | The written G blues scale (concert F blues).}}\r
\r
### Building blocks to practise every day\r
\r
From *A Guide to Exploring Jazz Improvisation*, which is written for any instrument:\r
- **Scales:** all twelve major scales, plus Dorian and Mixolydian, at quarter note = 92 or slower. Cycle through keys in different orders (round the circle, by half step, by whole step).\r
- **Triads:** 1 3 5 up through the keys in half steps, then 5 3 1, then alternating up and down, then spaced in whole steps and in fourths. Then minor, diminished and augmented, then seventh chords.\r
- **Intervals:** one interval a week, from minor thirds up to major sevenths, moved through the keys.\r
- **Rhythm:** off-beats; groups of four or five eighth notes followed by an eighth rest (so the pattern moves across the beat); triplets. Apply each rhythm to scales and triads, then to a tune.\r
\r
Example: over written G7 – C7, play the line D – E – F (G7) then E (C7): the last note of G7 is its seventh, falling by half step to the third of C7.\r
\r
Exercise: play a whole written G blues using only guide tones as long notes. Then fill the gaps with scale notes, keeping the guide tones on beat 1 of each bar.\r
\r
Sources: Jazz Theory (MTC130), "The Blues: Improv Strategies" (B♭ trumpet edition); Kelly, Rasmussen and Roberts, *A Guide to Exploring Jazz Improvisation, Book 1* (CC BY 4.0).\r
\r
## Jazz articulation and swing on trumpet\r
@group Styles and improvisation\r
\r
- Jazz articulation is lighter and more legato than classical. Teachers often replace the classical "ta" with a softer **"da"** or **"doo"**.\r
- A common set of syllables (conventions differ between teachers):\r
  - **"Doo":** long notes on the beat.\r
  - **"Dah":** accented long notes, on or off the beat.\r
  - **"Dn"** (or "nn"): **ghost notes**, swallowed so they are barely heard.\r
- Swing eighths are played long–short (roughly 2:1, see **Rhythm and meter** in the theory file). Many teachers say the special jazz articulation rules apply **only to eighth notes**.\r
- A widely taught habit: tongue the off-beat eighths and slur into the next on-beat, so the off-beats are lightly accented. This gives the line its swing.\r
- Lead trumpeter Mike Lovatt teaches using a soft "d" tongue to accent notes inside a legato line, rather than slurring everything.\r
- Dynamics move constantly inside a phrase; jazz phrasing is shaped by small changes of volume.\r
- Expressive effects (falls, doits, shakes, growl, mutes) are covered in **Half valves, trills and valve effects** and **Flutter tongue, growl and effects**.\r
\r
Example: a swung written-G scale: G (doo) A (dah, tongued off-beat) slurred to B, C (tongued off-beat) slurred to D, and so on, with every off-beat slightly accented.\r
\r
Exercise: play a written G major scale in swung eighths three ways: all tongued, all slurred, then tonguing the off-beats and slurring to the on-beats. Record all three and listen for which one swings.\r
\r
Sources: Florida Bandmasters Association, [How to "Doo-Dit": classical vs jazz articulation](https://fba.flmusiced.org/media/2648/how-to-doo-dit-classical-vs-jazz-articulation.pdf); [Mike Lovatt, articulation in swing style (MusicGurus)](https://www.musicgurus.com/courses/explore-swing-style-on-the-trumpet-mike-lovatt/lessons/articulation-slinky-swing-style-trumpet-mike-lovatt); [Hickey's jazz method sample](https://www.hickeys.com/samples/094/sku94937.pdf); Open Music Theory v2, "Swing Rhythms". These are teaching materials rather than research, and teachers disagree on the exact syllables.\r
\r
## Playing the progression library on trumpet\r
@group Styles and improvisation\r
\r
A trumpet plays one note at a time, so the way to learn a progression is to **arpeggiate it** and to find a **guide-tone line** through it. All examples are in written pitch.\r
\r
- **Arpeggio drill:** play each chord of the progression as 1 3 5 7, one chord per bar, then 7 5 3 1, then alternate. Keep the time steady.\r
- **Guide-tone drill:** play only the third or seventh of each chord, choosing whichever is closest to the last note.\r
- Progressions to work through (from the theory file's **Progression standards**):\r
  - **ii – V – I:** Dm7 – G7 – Cmaj7. Guide tones F – F – E, C – B – B.\r
  - **Minor ii – V – i:** Bø – E7♭9 – Am. Over E7♭9 use E Phrygian dominant (the fifth mode of A harmonic minor).\r
  - **Turnaround:** C – A7 – Dm7 – G7. The C♯ in A7 leads up to D.\r
  - **Ragtime progression:** E7 – A7 – D7 – G7 – C. Each third falls a half step to the next seventh.\r
  - **Andalusian cadence:** Am – G – F – E (in E Phrygian with G♯ on the last chord).\r
  - **Bossa nova "Ipanema" move:** Cmaj7 – D7 – Dm7 – D♭7. Over D7 play D Lydian dominant (with G♯); over D♭7, aim for C♭ (B) and F, the guide tones shared with G7.\r
- Brass and the harmonic series: arpeggios that sit on one valve combination (for example C – E – G on open valves, written) are the natural starting point; the others need clean valve changes.\r
\r
{{chords: Dm7 G7 Cmaj7 | piano | ii–V–I in written C, for the arpeggio and guide-tone drills.}}\r
\r
{{chords: E7 A7 D7 G7 C | piano | The ragtime progression in written C.}}\r
\r
Example: the guide-tone line through written C – A7 – Dm7 – G7 – C: E (third of C) – C♯ (third of A7) – C (seventh of Dm7) – B (third of G7) – C.\r
\r
Exercise: choose three progressions from the list. Play each one as arpeggios for four choruses, then as a guide-tone line, then improvise using only chord tones on the beat.\r
\r
Sources: the music theory file, **Jazz standard progressions**, **Brazilian standard progressions** and **Flamenco harmony**; Jazz Theory (MTC130) handouts; Kelly, Rasmussen and Roberts, *A Guide to Exploring Jazz Improvisation, Book 1*.\r
\r
## Practice map\r
@group Intonation and practice\r
\r
- Learn the pentatonic fingerings and their slide positions first.\r
- Use the scale fingering chart to learn a major scale in one octave, then extend it.\r
- Play the partials 2 to 6 as lip slurs and tune each one with a tuner.\r
- Practise intervals with the Interval Shift game.\r
- Keep a practice notebook: date, what you played, and one thing that improved.\r
\r
Sources: the transposition, valve lowering and harmonic series are standard, and were checked against web sources ([Transposition for Trumpet, Jade Bultitude](https://jadebultitude.com/transposition-for-trumpet/); [Reading transposing instruments, teoria.com](https://www.teoria.com/en/articles/transposing/02.php)). The embouchure, range, tongue and pedal-tone points were checked against trumpet pedagogy sites, which disagree on several points; those points are marked **(disputed)** above (for example [Trumpet Embouchures, bbtrumpet.com](https://www.bbtrumpet.com/?p=1300) and [Extend Your Trumpet Range with Pedal Tones, bbtrumpet.com](https://www.bbtrumpet.com/?p=1646)). For the core embouchure and range method, Farkas's *The Art of Brass Playing* is the standard reference.\r
`,ni=`# Piano

Everything specific to the piano keyboard: layout, hand position, fingering, touch and tone, pedalling, ornaments, the common accompaniment patterns, chord voicings and inversions, and comping. Read the music theory file alongside this one.

How to use this file: learn the layout and hand position first, then work through the technique sections slowly. The **Styles and progressions** group applies the theory file's progression library to the keyboard: jazz voicings from stride to Bill Evans, choro, salsa montuno, gospel and R&B. Every section has an exercise, and the diagrams show chord shapes on a keyboard.

A note on sources: where experienced teachers disagree, both views are given and marked **(disputed)**.

## Keyboard layout
@group Basics

{{scale: C major | piano | The white keys are exactly the C major scale.}}

- A piano has 88 keys, from A0 to C8. The app's keyboard shows three octaves at a time for exercises.
- An octave is 12 keys: seven white and five black. Black keys come in groups of two and three.
- Each white key is a natural. E and F have no black key between them, and neither do B and C. So E♯ is F and B♯ is C.
- Middle C (C4) sits near the centre of the keyboard, just left of a group of two black keys. It is the reference point for reading the staff.

Exercise: find every C on the keyboard by sight, then play them from the lowest to the highest. Count the octaves between them.

## Hand position and posture
@group Basics

- Sit with the bench at a height where the forearms are roughly level with the keys. Feet flat on the floor, the back upright but relaxed.
- Curve the fingers as if holding a ball. The fingertips touch the keys, not the flat pads.
- Keep the wrist level with the forearm. A raised or dropped wrist causes tension and limits speed.
- The "bridge" of the hand (the knuckles) stays firm and stable; the fingers do the moving.
- Fingers are numbered 1 (thumb) to 5 (little finger) in both hands.

Exercise: play a five-finger pattern (C D E F G) with the hand held still and only the fingers moving. Check that the wrist stays level and the knuckles hold their shape.

## Finger independence
@group Basics

- Independence means one finger can move while the others stay still. It is the basis of all piano technique.
- Exercise: press one key with each finger in turn, while the other fingers rest on their keys. Then play two fingers at once, and vary which ones move.
- Traditional drill books (Hanon's *The Virtuoso Pianist* is the best known) use patterns that build independence through repetition.

Exercise: play a five-finger pattern on C with the fingers 1-2-3-4-5, then 5-4-3-2-1, with each finger lifting only when it must. Repeat for 10 minutes, slowly.

## Touch and tone
@group Basics

- Tone depends on how the key is pressed, not how hard. Weight comes from the arm, which rests on the keys; the finger shapes the sound.
- **Legato**: each note sounds until the next begins. Use finger-to-finger overlap: the next finger lands before the previous one lifts.
- **Staccato**: short, separated notes. Lift quickly, and keep the wrist loose so the key springs back.
- **Tenuto**: a note held to its full value, slightly emphasised.
- **Portato**: between legato and staccato, each note lightly separated.
- **Accent**: a firm press from the arm, not a stab from the finger.
- Avoid squeezing the keys. Tension in the shoulders and forearm is the main cause of poor tone.

Exercise: play a C major scale in legato, then in staccato, then in portato. Listen to the difference in the sound.

## Scales and fingering
@group Scales and chords

{{scale: C major | piano | C major (white keys only) and B major (five black keys), whose fingering is different.}}
{{scale: B major | piano}}

- C major: right hand 1 2 3 1 2 3 4 5 going up, and 5 4 3 2 1 3 2 1 for the left hand going up.
- The thumb tucks under the hand (or the hand crosses over) at the point where the fingers reach the 3rd or 4th note. Keep the wrist quiet and move the arm so the thumb is ready.
- Most major scales follow the same finger pattern as C major, transposed to the new starting note. The thumb crosses at the same point in both hands.
- Black-key scales (for example E♭ or A major) have their own fingering: the thumb plays on black keys in some scales, and the 3rd finger crosses over. Learn them separately.
- Minor scales use the same patterns as major, with the 3rd note in a different position.

Exercise: play the C major scale hands separately, then together, at a steady tempo. Then play the B major scale, which uses black keys and needs its own fingering. Mark the fingering you chose for every note.

## Arpeggios and broken chords
@group Scales and chords

{{chords: C Dm G7 | piano | Three chords to practise as arpeggios in both hands.}}

- An **arpeggio** plays the notes of a chord one after another. A **broken chord** plays them in a fixed pattern.
- Common fingering for an arpeggio of C major (right hand): 1 3 5 1 3 5 going up, then reversed going down.
- Practise each arpeggio in all keys, then add a fingering pattern: thumb on the root, the other fingers in order.
- Arpeggios make chord inversions easy to hear: the bass note changes, and the shape changes with it.

Exercise: play the C major, D minor and G7 arpeggios in both hands, right hand going up and left hand going down.

## Chord voicings
@group Scales and chords

{{chords: Cmaj7 Dm7 G7 | piano | Three seventh chords to voice: use Next inversion to compare their positions.}}

- **Close voicing**: all notes packed within an octave. Bright and dense.
- **Open voicing**: notes spread across more than an octave. Clearer, more resonant.
- **Drop 2**: take the second-highest note of a close chord and drop it an octave. The most common shape for four-note chords on piano.
- **Spread voicing**: a wide interval in the bass with close notes above. Full and warm in the low register.
- **Doubling**: double the root in both hands for a fuller sound. Double the third only when needed.


Exercise: voice the progression ii–V–I (Dm7 – G7 – Cmaj7) in close position, then in drop-2. Keep the common notes in the same hand and finger.

## Inversions
@group Scales and chords

{{chords: C C/E C/G | piano | C and F in root position, first and second inversion.}}
{{chords: F F/A F/C | piano}}

- **Root position**: the root is the lowest note. Figured bass: no figure, or 5/3.
- **First inversion**: the third is the lowest note. Figured bass: 6. A C major triad in first inversion is E – G – C (E in the bass).
- **Second inversion**: the fifth is the lowest note. Figured bass: 6/4. Second inversion chords often sit before a dominant, because the bass stays on the fifth.
- Chord symbols show the bass with a slash: C/E is first inversion, C/G is second inversion.

Exercise: play each triad (C, F, G, Am) in root, first and second inversion, naming the bass note aloud before each chord.

## Pedalling
@group Pedalling and ornaments

{{chords: C F G C | piano | I – IV – V – I, for practising a pedal change on every chord.}}

- **Sustain pedal** (right pedal): lifts the dampers so the strings ring. It is the most used pedal. Change it with each new harmony to keep the sound clear.
- **Half pedalling**: pressing the pedal partway, so the dampers lightly touch the strings. Used to blend chords while keeping some clarity. Good for a smoothing effect.
- **Pedal changes**: lift the pedal a little before each chord change, then press again after the new chord is played. This avoids blur.
- **Una corda** (soft pedal, left): on a grand piano it shifts the action so the hammers strike fewer strings, changing the tone colour as well as the volume. On an upright, it moves the hammers closer to the strings and works differently.
- **Sostenuto** (middle pedal): on many grand pianos it holds only the notes already pressed when the pedal goes down. On some pianos the middle pedal is a practice pedal that softens the sound instead. Check what your instrument does.

Exercise: play a slow I–IV–V–I progression. Change the sustain pedal with each chord, then try half-pedalling on the same progression. Listen for the difference in clarity.

## Ornaments
@group Pedalling and ornaments

- **Trill**: rapid alternation between a note and the note above, with an even rhythm. Use strong fingers (2-3 or 3-4), with the forearm rotating to drive the trill.
- **Mordent**: a single quick alternation with the note below (or above) the main note, then back. Short and crisp.
- **Turn**: the main note surrounded by the notes above and below it. Four quick notes in a fixed order.
- **Appoggiatura**: a leaning note that takes part of the main note's value and resolves onto it. Used to add tension.
- **Acciaccatura**: a crushed grace note played almost at the same time as the main note, then released at once.
- **Tremolo**: a rapid repetition of a note or chord. Keep the wrist loose and the motion small.

Exercise: play a trill on D and E for eight beats, then a mordent on C, then a turn on G. Each one should sound clear and in time.

## Accompaniment patterns
@group Accompaniment and jazz

- **Alberti bass**: a repeating broken-chord figure in the left hand, root–fifth–third–fifth (for example C–G–E–G). Common in classical music.
- **Stride**: a bass note on the first and third beats (root or fifth), with a chord on the second and fourth. Used in ragtime and jazz.
- **Boogie-woogie**: a walking left-hand pattern, root–sixth–flat seventh–sixth. Fast, rhythmic and repetitive.
- **Block chords**: the notes of a chord played together in both hands. Common in pop and gospel.
- **Rolled chords**: the notes of a chord played quickly from bottom to top. Used to give a chord emphasis.
- **Blues shuffle**: a triplet feel with the root and the fifth alternating in the left hand.

Exercise: play a C major chord with each pattern above, in turn. Hold the chord for eight beats per pattern and keep the tempo steady.

## Comping and jazz voicings
@group Accompaniment and jazz

{{chords: Dm7 G7 Cmaj7 | piano | The ii–V–I to comp with shells and rootless voicings.}}

- **Comping** is accompanying: playing chords in rhythm while leaving space for other players.
- **Shell voicings**: only the third and seventh of the chord, sometimes with the root. Clear and light, used with a bassist. For a G7, the shell is B and F.
- **Rootless voicings**: no root; the bass plays it. The chord is built from the third, fifth, seventh and an extension above. Used in jazz.
- **Upper structures**: a triad played above a different bass note, to create extensions. For example, a D major triad over a C bass gives C9♯11: the D is the 9th and the F♯ is the raised 11th.
- Left-hand voicings are usually lower and simpler. Right-hand voicings sit higher and move more freely.

For the history of these voicings (stride, locked hands, Bud Powell, Bill Evans) and two complete rootless voicing sets, see **Jazz piano: from stride to rootless voicings**.

Exercise: comp a ii–V–I (Dm7 – G7 – Cmaj7) with shell voicings in the left hand and rootless voicings in the right. Keep the chords moving smoothly.

## Voice leading at the keyboard
@group Accompaniment and jazz

{{chords: C Am F G C | piano | I – vi – IV – V – I, to voice-lead with the smallest moves.}}

- Keep common tones in the same voice when moving between chords. A I–IV move often keeps the C in place.
- Move the other voices by step where possible. Whole and half steps are smoother than leaps.
- When the bass moves by a fifth, check that the upper voices move in the opposite direction. Avoid parallel fifths and octaves in the outer voices.

Exercise: write a four-part version of I–vi–IV–V–I in C, where each voice moves by the smallest possible distance.

## Secondary dominants, tritone subs and borrowed chords on the keyboard
@group Accompaniment and jazz

- A secondary dominant is played exactly like the dominant 7th chord it is: A7 is A C♯ E G.
- A tritone substitution changes the dominant chord to the one a tritone away, with the same two inner notes swapped. G7 (G B D F) and D♭7 (D♭ F A♭ B) share the B and F.
- A borrowed chord uses notes from the parallel minor. Fm in C is F A♭ C, the iv chord.

{{chords: G7 Db7 Fm | piano | A secondary dominant, a tritone substitute and a borrowed chord, as keyboard shapes.}}

Exercise: play G7 and D♭7 one after the other, with the same hand position, and listen for the half step to C.

## Progressions at the keyboard
@group Styles and progressions

The music theory file lists the standard progressions of each style (group **Progression standards**). This topic is about playing them well on the piano.

### Split the jobs between the hands

- **Left hand:** the bass, or the bass plus a shell (root and seventh, or root and third).
- **Right hand:** the rest of the chord, the melody, or both.
- Keep the hands out of each other's register: a left hand that sits too high blurs the right; a left-hand chord too low (below about the C an octave below middle C) sounds muddy.

### Voice-lead every progression

- Keep common notes in place and move the others by the smallest step.
- In any chain of roots falling by fifths (ii – V – I, the ragtime progression, "Autumn Leaves"), the seventh of one chord falls a half step to the third of the next. Practise just those two notes in the right hand while the left plays roots.
- In C: Dm7 – G7 – Cmaj7 gives the lines C – B – B (seventh, third, seventh) and F – F – E (third, seventh, third).

{{chords: Dm7 G7 Cmaj7 | piano | The ii–V–I whose guide-tone lines are described above.}}

### Classical schemas at the keyboard

- Eighteenth-century keyboard players learned harmony by playing stock bass lines and adding the upper voices (the **partimento** tradition). The galant schemas in the theory file are exactly those patterns.
- Practise them with the bass in the left hand and the melody plus one inner voice in the right:
  - **Prinner:** bass F – E – D – C, right hand A – G – F – E above it (parallel tenths).
  - **Romanesca:** bass C – B – A – E, chords C – G/B – Am – C/E.
  - **Lament bass:** A – G – F – E in the left hand, chords Am – Em/G – Dm/F – E.

{{chords: F C/E Bdim/D C | piano | The Prinner at the keyboard.}}

{{chords: Am Em/G Dm/F E | piano | The lament bass at the keyboard.}}

Exercise: play I – vi – ii – V – I in all twelve keys with the left hand on roots and the right hand on three-note voicings that move by step.

Exercise: play the Prinner in C, G and F. Keep the right hand a tenth above the left throughout.

Sources: Open Music Theory v2, "Galant Schemas", "The Rule of the Octave" and "Jazz Voicings"; the music theory file, **Progression standards**.

## Jazz piano: from stride to rootless voicings
@group Styles and progressions

The jazz piano trio study traces how the pianist's left hand moved from playing the beat to playing colour.

### Stride and swing left hands

- In **stride**, the left hand plays low notes on beats 1 and 3 and mid-range chords on 2 and 4, while the right hand plays the melody.
- Teacher John Mehegan points out that stride uses a **single note or a tenth** in the bass instead of the octave of ragtime. That makes the left hand lighter and faster.
- Swing-era pianists turned the tenth into a pattern of its own: tenth – chord – tenth – chord, or **streams of tenths** moving in parallel (diatonic or chromatic), sometimes played with the thumb's upper note first ("backward tenths").
- Boogie-woogie, from the blues, uses a repeating walking bass figure in the left hand.

### Locked hands (block chords)

- The melody note is doubled an octave lower, and the notes of the chord are packed between the two, so the whole texture moves in parallel with the melody.
- Pianist **Milt Buckner** created the style around 1942 (with Lionel Hampton). George Shearing made it famous and credited Buckner. Nat King Cole, Bud Powell and Bill Evans all used it.
- Example: for a Cmaj7 under melody note B, play C E G B with B doubled.

### Shells and rootless voicings

- **Bud Powell** reduced the left hand to sparse **shells** (root and third, or root and seventh) and used distinctive four-note voicings; in "Un Poco Loco" he harmonises the melody with a major seventh ♭5 voicing (1 – 3 – ♭5 – 7).
- **Bill Evans** moved the left hand up to just below and above middle C with **four-note rootless voicings**: guide tones (thirds and sevenths) plus colour notes and extensions. They voice-lead smoothly and leave the root to the bassist.
- Two voicing sets for ii – V – I in C (names vary; Mehegan called one of them the "A form"):
  - **Third on the bottom:** Dm9 = F A C E, G13 = F A B E, Cmaj9 = E G B D.
  - **Seventh on the bottom:** Dm9 = C E F A, G13 = B E F A, Cmaj9 = B D E G.
  - Alternating the two sets keeps every voice within a step.
- Opening up these voicings as "drop 2" gives a wider, shimmering sound.

{{notes: F A C E | piano | The notes of the third-on-bottom Dm9 voicing (F A C E); play them as one close group above middle C.}}

{{notes: F A B E | piano | G13 in the same set (F A B E): only C has moved, down to B.}}

{{notes: E G B D | piano | Cmaj9 (E G B D): every voice moves by a step or less.}}

Example: the "Autumn Leaves" cycle (Cm7 – F7 – B♭maj7 – E♭maj7 – Am7♭5 – D7♭9 – Gm) with left-hand rootless voicings alternating third-on-bottom and seventh-on-bottom, right hand playing the melody.

Exercise: play ii – V – I in all twelve keys with both rootless sets. Then play a melody in locked hands over the same progression.

Sources: Muscarella, *The Twentieth Century Jazz Piano Trio* (thesis, University of Évora), citing Mehegan, LaVerne and Billy Taylor; Open Music Theory v2, "Jazz Voicings".

## Choro and Brazilian piano
@group Styles and progressions

### Background

- Choro piano was shaped by two composers, **Ernesto Nazareth** and **Chiquinha Gonzaga**, and by the **pianeiros**: popular pianists who played in shops, cinemas and dance halls and wrote the rhythms of choro down for piano.
- Choro grew from European dances (polka, waltz) mixed with the Cuban **habanera** and Afro-Brazilian syncopation.
- A typical choro is in **rondo form with three sections** (A, B, C). B and C usually change key, and each returns to A.
- The bass line is expressive and active, held in the pianist's left hand, just as the seven-string guitar's baixaria does in a band.

### The four subgenres

- **Waltz:** left hand oom-pah-pah (bass, chord, chord), strongly influenced by Chopin in Nazareth's case.
- **Maxixe:** a lively syncopated dance; its rhythmic cells sit in both hands.
- **Brazilian tango:** a duple-metre dance built on the **habanera rhythm** (in 2/4: dotted eighth, sixteenth, two eighths). It is a cousin of the maxixe, not of the Argentine tango.
- **Choro-samba:** samba rhythm patterns, diminished passing chords and melodic anticipations.

{{chords: C C#o7 Dm7 G7 | piano | The choro-samba move with a diminished passing chord.}}

### Keyboard habits

- Chromatic scales and runs in the left hand under chords in the right (a Nazareth trademark, and hard for pianists trained only in popular styles).
- Diminished passing chords between chords a step apart (C – C♯°7 – Dm7).
- Anticipated chords that arrive just before the beat.

Example: a Brazilian tango left hand in C: C (dotted eighth) – G (sixteenth) – E – G (eighths), with the right hand playing a syncopated melody above.

Exercise: play C – C♯°7 – Dm7 – G7 – C with a habanera left hand, then with a waltz left hand in 3/4, and hear how the same chords change style.

Sources: Farinha, *Choro piano* dissertation (York University), on Nazareth, Gonzaga, the pianeiros and the choro subgenres; Simas, harmony in waltz, choro and samba (UFPE, Portuguese).

## Salsa montuno and Latin piano
@group Styles and progressions

- The **piano montuno** (also called guajeo) is a repeating two-bar figure that outlines the harmony in a syncopated rhythm. It is the piano's main job in salsa.
- It must line up with the **clave**: a montuno written for 3-2 clave starts on the other bar for 2-3. The study analyses a standard montuno in C in both versions.
- With the clave, the montuno makes the downbeat of the 2-side bar as strong as the first downbeat, so the two bars balance.
- The **tumbao** is the bass part, with its anticipated notes; the piano stays above it.
- Common montuno harmonies: I – IV – V – IV (C – F – G – F), ii – V (Dm7 – G7), minor i – iv – V7 (Am – Dm – E7). Pianists often play montunos in octaves in the right hand with chord notes filled in.
- Tango piano (Argentine) is mostly common-practice minor-key harmony; see **Latin progressions** in the theory file.

{{chords: C F G F | piano | The montuno vamp I – IV – V – IV.}}

{{chords: Am Dm E7 | piano | A minor montuno vamp.}}

Example: in 2-3 clave, start the montuno on the bar with two clave notes. Play broken C and F chords on the off-beats of bar one, then G and F in bar two, so a chord change falls just before each downbeat.

Exercise: clap 3-2 son clave with your left hand on your knee and play a two-bar montuno on C – F – G – F with the right. Then switch to 2-3 by starting the montuno on its second bar.

Sources: Bin Md Tarip, *Theoretical Perspectives on Clave in Salsa Music* (University of British Columbia), citing Mauleón's *Salsa Guidebook*; [Piano With Jonny, piano montunos](https://pianowithjonny.com/piano-lessons/piano-montunos-the-complete-guide/).

## Gospel and R&B at the keyboard
@group Styles and progressions

**Source note:** the gospel moves come from teaching sites, not scholarly studies.

- **Bass walk-ups in the left hand:** from I to IV, step through ii and iii (C – D – E – F) with matching right-hand chords (C – Dm7 – Em7 – F). From 2 to 5: D – E – F – F♯ – G under Dm7 – C/E – F – F♯°7 – C/G.
- **7–3–6:** Bø – E7alt – Am7, a minor ii – V into vi, usually followed by Dm7 – G7 – C.
- **Amen endings:** F – C, or F – Fm6 – C.
- **Right-hand triads over left-hand bass:** many gospel and R&B colours are a simple triad over a different bass note (an upper structure). D major over C gives C with ♯11 colour; B♭ over C gives C9sus.
- **R&B and neo-soul:** IVmaj7 – iv6 – I (Cmaj7 – Cm6 – G in G), and ii9 – V13 – Imaj9 with rootless voicings.

{{chords: Dm7 C/E F F#o7 C/G | piano | The gospel walk-up from 2 to 5.}}

{{chords: Bø E7alt Am7 | piano | The 7–3–6.}}

{{chords: Cmaj7 Cm6 G | piano | The minor plagal R&B move (in G).}}

Exercise: play a 3–6–2–5–1 (Em7 – A7 – Dm7 – G7 – C) with right-hand triads over left-hand roots, then insert a 7–3–6 before it and finish with an amen ending.

Sources: [Hear and Play, the 1–4 walk-up](https://www.hearandplay.com/main/classic-1-4-walk-up-chord-progression); [Pianote, gospel piano 101](https://www.pianote.com/blog/gospel-piano-101/); [PianoGroove, gospel progressions](https://www.pianogroove.com/?p=5342); Jiang, R&B harmony (Atlantis Press).

## Accompaniment textures across styles
@group Styles and progressions

The same chords sound like a different style with a different left- and right-hand pattern. These add to **Accompaniment patterns**.

- **Polka:** bass on the beats, short chords on the off-beats ("oom-pah") in 2/4.
- **Reggae:** short chords on the off-beats, with the bass carrying the downbeats. On keyboards the off-beat chord is often played as a quick double stab.
- **Habanera / Brazilian tango:** the habanera rhythm in the left hand (dotted eighth, sixteenth, two eighths).
- **Waltz:** bass on beat 1, chord on beats 2 and 3.
- **Montuno:** a syncopated two-bar figure tied to the clave.
- **Stride:** bass (single note or tenth) on 1 and 3, chord on 2 and 4.
- **Boogie-woogie:** a walking left-hand ostinato on the blues progression.
- **Gospel and pop ballad:** sustained block chords, with octaves in the left hand and the melody on top.

{{chords: G C D C | piano | The progression to play in each texture.}}

Exercise: play G – C – D – C in each texture above. Keep the tempo the same and decide which texture suits which progression from the theory file.

Sources: Hutchinson, *Music Theory for the 21st-Century Classroom*, "Accompanimental Textures" (polka, reggae off-beats); Farinha, choro piano dissertation (habanera, waltz); Muscarella, jazz piano trio thesis (stride, boogie-woogie); Bin Md Tarip, clave in salsa (montuno).

## Pianistic technique: arm weight, wrist and fingers
@group Basics

- Arm weight: let the arm drop into the key. The forearm is heavy; the fingers only guide it.
- Wrist: keep it loose and level for most playing. A slightly raised wrist helps with light notes; a lower wrist with weight helps with loud notes.
- Fingers: the finger pad and tip touch the key. Strong fingers (2, 3, 4) are the ones for most passages.
- Shoulders and neck: relaxed. Tension travels into the hands.

Exercise: play a slow scale and drop the arm for each note in turn. Feel the weight travel from the shoulder to the key.

## Practice routine
@group Practice

- Warm-up (5 minutes): five-finger patterns, slow and even.
- Scales and arpeggios (10 minutes): all keys, with fingering written in.
- Chords and voicings (10 minutes): one voicing type at a time, all keys.
- Technique (10 minutes): one ornament or one pattern.
- Repertoire: the music you need to learn.
- Recording: listen back once a week to check your tone and evenness.

Exercise: write your own 40-minute routine. Keep it for two weeks, then review it.

## Common problems and fixes
@group Practice

- Uneven scales: check the thumb crossing; slow down and mark every fingering.
- Tense hands: check the shoulders and arms; play with a lighter touch and let the arm weight do the work.
- Blurry pedalling: change the pedal with each harmony, and lift it slightly before a change.
- Weak left hand: play the left hand alone, slowly, with a metronome, for five minutes a day.

Exercise: play a short passage that causes trouble, first very slowly, then at speed. Record both and listen.

## Ear training for piano
@group Practice

- Learn to hear the bass note of a chord before the rest. In an inversion, the bass note is the one the ear picks out first.
- Play a short phrase and identify the interval by hand distance before naming it, then check by ear.
- Sing the root and the third of each chord you play. This links the sound to the keyboard shape.
- Use the Build Chord and Chord Inversions exercises in the app to check your shapes against the theory.

Exercise: play a random chord, sing its bass note, then identify its quality. Check with the keyboard.

## Practice map
@group Practice

- Play each triad in root position, first and second inversion, and name the notes aloud.
- Play I–IV–V–I in all twelve keys, using the same voice leading.
- Practise one ornament each day.
- Learn one accompaniment pattern per week, and use it with a real song.

Sources: the layout, fingering, pedal and ornament descriptions are standard keyboard teaching, and were cross-checked against piano pedal references ([Piano pedals, Wikipedia](https://en.wikipedia.org/wiki/Piano_pedals); [Piano pedals explained, flowkey](https://flowkey.com/en/piano-guide/piano-pedals)). The sostenuto pedal is described as it varies between pianos. The inversion conventions follow the figured bass checks in the music theory file.
`,ri=`# Drums\r
\r
Everything specific to the drum kit and to hand percussion: sitting, setting up, holding the sticks, every sound of the kit, rudiments, time and feel, and the grooves of each style.\r
\r
How to use this file: set up your seat and pedals first, then learn the strokes, then the sounds. Many topics contain patterns you can open, hear and slow down. The **Patterns** mode has the whole collection, and the **Metronome** mode works on its own.\r
\r
A note on sources: the Sources line under a topic lists pages that were read for it. Points marked **(common practice)** come from general drumming knowledge instead. Where sources disagree, both views are given and marked **(disputed)**. Right-handed setups are described; swap sides if you lead with the left.\r
\r
## Sitting at the kit\r
@group Posture and setup\r
\r
Build the kit around your body, starting from the seat. Comfort and good posture are not the same: a habit can feel comfortable and still be bad for your back.\r
\r
### Order\r
\r
1. Throne height.\r
2. Pedals, where your feet fall.\r
3. Snare, centred between your legs.\r
4. Toms, in front of you.\r
5. Hi-hat and ride, then the other cymbals.\r
\r
### The throne\r
\r
- Start with the hips **slightly above the knees**. Sitting too low is more common than too high, and loads the lower back.\r
- Sit upright on the front part of the seat **(common practice)**, with both feet able to rest on the pedals without effort.\r
- **Disputed:** the exact height.\r
  - One teacher starts with a right angle at the knees, then adjusts.\r
  - Another prefers thighs sloping slightly down, so that they come level when the leg is lifted.\r
  - Both agree that too low strains the hips and back. Too high costs balance and leg power.\r
\r
### Reach\r
\r
- Everything should be playable without leaning, twisting or lifting the shoulders.\r
- Nothing you play often should be further round than 90 degrees to either side.\r
- Keep cymbals below head height, close enough to touch with your hand.\r
\r
Exercise: sit with eyes closed and arms hanging, then lift the forearms. The stick tips should land in the centre of the snare. Open your eyes and move the drum, not your body.\r
\r
Sources: Ryan Alexander Bloom, [Drum Kit Ergonomics and Setup](https://bloomdrums.com/drum-kit-ergonomics-and-setup/); Drumeo, [Setup Guide](https://www.drumeo.com/getting-started/setting-up-your-kit); Modern Drummer, [a round-up of drummers on setup](https://www.moderndrummer.com/?p=27571).\r
\r
## Where the feet and pedals go\r
@group Posture and setup\r
\r
- Put your feet down naturally first: legs in a **V** with the snare between them. Then bring the pedals to the feet, each in line with its leg.\r
- **Distance:** the heel should be under the knee or slightly ahead of it. If the knee is over the laces you are too close; if it is well behind the heel you are too far.\r
- **The kick drum is not the centre of the kit.** The snare is. If the kick points straight ahead, your spine twists to the right all day. Let it point slightly right, or turn your body slightly left.\r
- The front of the kick drum is raised a little on its spurs.\r
- Level the hi-hat stand so that its pedal sits flat and all its feet touch the floor.\r
- Use a rug so nothing creeps **(common practice)**.\r
\r
Exercise: with the kit silent, alternate right and left heel taps for a minute. If a knee drifts inward or a hip tightens, move that pedal.\r
\r
Sources: Bloom, [Drum Kit Ergonomics and Setup](https://bloomdrums.com/drum-kit-ergonomics-and-setup/); Drumeo, [Setup Guide](https://www.drumeo.com/getting-started/setting-up-your-kit); Sweetwater, [How to Assemble a Drum Set](https://www.sweetwater.com/sweetcare/articles/how-to-assemble-a-drum-set/).\r
\r
## Placing the snare, toms and cymbals\r
@group Posture and setup\r
\r
- **Snare:** flat or nearly flat for matched grip. The rim is above the thigh, so your hand clears your leg, but low enough that the elbow does not rise. Suggestions range from just above the knee to two or three inches above it. Test: you can play a normal stroke and a rimshot with the same motion.\r
- **Distance of the snare:** stick tip to the centre of the head with the upper arm hanging.\r
- **Toms:** as centred in front of you as the mounts allow, tilted slightly toward you. Steep angles make the stick dig in **(common practice)**. Line up the floor tom's near rim with the snare rim.\r
- **Ride:** on the right, low enough that the elbow stays down.\r
- **Hi-hat:** above the snare, with room for the left stick to move under the right arm. One guide suggests 3–6 inches (8–15 cm).\r
- **Crash cymbals:** within reach, not overhead. **Disputed:** one drummer suggests a little above eye level; Bloom says below head height to protect the shoulder.\r
- Put felts above and below every cymbal, and leave the wing nut loose enough for the cymbal to swing **(the looseness is common practice)**. A clamped cymbal can crack.\r
\r
Exercise: play one stroke on each surface in a circle, very slowly. Any reach that moves your hips or shoulders is a piece to bring closer.\r
\r
Sources: Bloom, [Drum Kit Ergonomics and Setup](https://bloomdrums.com/drum-kit-ergonomics-and-setup/); Modern Drummer, [setup round-up](https://www.moderndrummer.com/?p=27571); Drumeo, [Setup Guide](https://www.drumeo.com/getting-started/setting-up-your-kit); Not So Modern Drummer, [Hi Hat Quick Start Guide](https://www.notsomoderndrummer.com/not-so-modern-drummer/2020/1/28/2t94gjwfmhkprnc4v1xg2nmoumft9v).\r
\r
## Adjusting the hi-hat: every screw and what it does\r
@group Posture and setup\r
\r
### Putting it together\r
\r
1. Set the stand firmly on the floor with the legs fully open.\r
2. Place the **bottom cymbal bell down** on the felt. It is usually the heavier of the two.\r
3. Put the **clutch** through the top cymbal: felt, cymbal, felt, then the bottom nut.\r
4. Slide the clutch on the rod. Press the pedal down about an inch, then tighten the clutch. When you release the foot, the cymbals are open.\r
\r
### The adjustments\r
\r
- **Clutch height (the gap).** The most important control.\r
  - A small gap: the foot needs little travel, and the sound changes quickly from closed to loose. Easier while the foot is untrained.\r
  - A large gap: more travel, louder foot "chick" and splashes, fully open sound.\r
  - **Disputed:** how big. One guide starts at 1–2 inches (3–5 cm); another says to start smaller and open it as your foot improves.\r
- **Bottom cymbal tilt screw.** Tilting the bottom cymbal slightly stops **air lock**, where the two cymbals trap air and go "fft" or stick together. It also changes how they touch: more tilt, more sizzle.\r
- **Top cymbal nuts on the clutch.** Leave the cymbal slightly loose. Too tight responds badly; too loose sounds washy and rattles.\r
- **Spring tension.** Stronger gives a faster return and suits heavier cymbals; weaker is lighter on the leg.\r
- **Stand height.** Changes the angle of the right arm. Re-check that the left hand can still play a full backstroke.\r
\r
### The range of sounds\r
\r
Once the gap suits you, all of these come from foot pressure, not from moving the screws.\r
\r
- **Tight:** full weight. Short and dry.\r
- **Closed:** normal weight. The everyday sound.\r
- **Three-quarters:** a little less pressure. The cymbals rub slightly, so it is louder and longer.\r
- **Half open:** the edges just touch. A wide, washy rock sound.\r
- **Open:** the cymbals do not touch. Rings until you close it.\r
- **Foot chick:** close with the foot only. Press firmly and hold.\r
- **Foot splash:** close and release at once, so the cymbals ring.\r
\r
{{pattern: openhat | Hear one open note choked by closing the hat on beat 1.}}\r
{{pattern: disco | Open hats on every upbeat: the foot rises and falls once per beat.}}\r
{{pattern: hatswing | Half-open and closed hats as the main timekeeper.}}\r
\r
Exercise: play steady eighths with one hand. Over eight bars, let the foot go gradually from tight to half open and back. Then try the same with the clutch one centimetre higher and lower, and keep the setting that gave you most control.\r
\r
Sources: Not So Modern Drummer, [Hi Hat Quick Start Guide](https://www.notsomoderndrummer.com/not-so-modern-drummer/2020/1/28/2t94gjwfmhkprnc4v1xg2nmoumft9v); Music Laboratory, [Hihat adjustment](https://www.asahi-net.or.jp/~hb9t-ktd/music/English/Research/Drum/hihat_tuning.html); Sweetwater, [How to Assemble a Drum Set](https://www.sweetwater.com/sweetcare/articles/how-to-assemble-a-drum-set/); Drumeo, [Setup Guide](https://www.drumeo.com/getting-started/setting-up-your-kit); Wikipedia, [Hi-hat](https://en.wikipedia.org/wiki/Hi-hat). The names of the in-between positions are common practice.\r
\r
## Heads, tuning and muffling\r
@group Posture and setup\r
\r
- Every drum has a **batter** head (struck), which controls attack and ring, and a **resonant** head, which controls sustain and timbre.\r
\r
### Tuning a head\r
\r
1. Seat the head and finger-tighten every rod evenly.\r
2. Tighten one rod with the key, then the **opposite** one by the same amount, and so on across the drum.\r
3. Repeat until the wrinkles are gone and you hear a low note.\r
4. Continue in small steps, at most a quarter turn each.\r
5. Tap near each rod and match the pitches.\r
6. Do the other head, then compare the drums with each other.\r
\r
### Starting points\r
\r
- **Snare:** resonant head higher than the batter, often about a fifth. Do not overtighten the thin bottom head.\r
- **Kick:** the front head is usually looser than the batter and gives the main tone. A small offset hole lets air out and a microphone in. A pillow or blanket shortens the sound.\r
- **Toms:** choose pitches that step down clearly.\r
- **Snare wires:** the strainer lever turns them on and off, and its knob sets their tension. Too tight chokes soft notes; too loose rattles **(common practice)**.\r
- **Muffling:** gels, rings or tape near the edge reduce ring. Use the least that works.\r
\r
Exercise: loosen a tom completely and tune it from zero twice, writing down the pitch at each rod. Compare the second attempt with the first.\r
\r
Sources: Wikipedia, [Drum tuning](https://en.wikipedia.org/wiki/Drum_tuning), [Drum kit](https://en.wikipedia.org/wiki/Drum_kit) and [Snare drum](https://en.wikipedia.org/wiki/Snare_drum); Sweetwater, [How to Assemble a Drum Set](https://www.sweetwater.com/sweetcare/articles/how-to-assemble-a-drum-set/).\r
\r
## Protecting your hearing and your body\r
@group Posture and setup\r
\r
- NIOSH's recommended limit is **85 dB(A) averaged over eight hours**. Loud music passes that quickly, and hearing loss is permanent.\r
- A NIOSH study of school band rehearsals measured an average of 92 dB(A) for one director. NIOSH advises checking sound levels regularly and starting a prevention programme above the limit.\r
- Wear earplugs made for musicians, and have your hearing checked **(common practice)**.\r
- Rest your ears between sessions, and practise on pads or with quieter sticks when you can **(common practice)**.\r
- Warm up slowly. Pain, numbness or tingling means stop **(common practice)**; see a professional if it returns.\r
\r
Exercise: play your usual routine with earplugs for a week. Notice which strokes you were playing harder than needed.\r
\r
Sources: NIOSH, [hearing loss among musicians](https://archive.cdc.gov/www_cdc_gov/niosh/newsroom/feature/hearingloss.html).\r
\r
## Holding the sticks\r
@group Hands\r
\r
### Matched grip\r
\r
Both hands the same. The stick is held at a **fulcrum**, between the thumb and the first finger, the second finger, or both. The other fingers stay in light contact. Hold it about a third from the back, where it bounces longest **(common practice)**.\r
\r
- **German:** palms facing down, moved mainly by the wrist. Most power.\r
- **French:** palms facing each other, moved mainly by the fingers. Fast and light, good on the ride.\r
- **American:** palms at about 45 degrees, wrist and fingers together. The general-purpose grip.\r
\r
### Traditional grip\r
\r
- The right hand is overhand. The left is underhand: the stick rests between thumb and index finger and on the ring finger's cuticle, and the wrist turns like a doorknob.\r
- It comes from marching with a drum slung to one side. It survives in jazz and marching, and helps with brush sweeps.\r
- **Disputed:** whether to learn it. Drumeo's view is that outside jazz and marching, matched grip is enough for most people. Many jazz drummers prefer the feel.\r
\r
### Checks\r
\r
- Loose enough that the stick rebounds by itself, firm enough that it does not fly.\r
- No gap between thumb and first finger in matched grip **(common practice)**.\r
- Shoulders down, elbows hanging.\r
\r
Exercise: drop the stick and let it bounce until it stops. Move the fulcrum forward and back until you get the most bounces. Mark the place.\r
\r
Sources: Wikipedia, [Grip (percussion)](https://en.wikipedia.org/wiki/Grip_(percussion)); Drumeo, [Is Traditional Grip Dead?](https://www.drumeo.com/beat/traditional-grip-vs-matched-grip/).\r
\r
## The four strokes\r
@group Hands\r
\r
Every pattern of loud and soft notes is made of four strokes. What matters is where the stick **starts** and where it **ends** **(common practice)**.\r
\r
- **Full:** starts high, ends high. Loud, then ready for another loud note.\r
- **Down:** starts high, ends low. Loud, then ready for a soft note.\r
- **Tap:** starts low, ends low. Soft.\r
- **Up:** starts low, ends high. Soft, then ready for a loud note.\r
\r
Example: in an accented paradiddle (R L R R), the hands play down, up, tap, tap: the left hand's soft note lifts to prepare its own accent.\r
\r
{{pattern: r16 | The accented paradiddle: watch the stick heights, not just the volume.}}\r
\r
Exercise: play eighth notes with one hand and accent the first of four, then the second, third and fourth. Name the stroke of every note.\r
\r
Sources: Wikipedia, [Moeller method](https://en.wikipedia.org/wiki/Moeller_method), which lists the four strokes.\r
\r
## Rebound, fingers and the Moeller whip\r
@group Hands\r
\r
- **Rebound:** let the head return the stick. Squeezing after the stroke kills both speed and tone **(common practice)**.\r
- **Wrist, then fingers:** use the wrist for moderate speeds, and let the fingers take over as the speed grows.\r
- **Moeller technique:** a relaxed **whipping** motion of the arm and hand that gets several notes from one movement. It is named after Sanford Moeller, who described it after watching Civil War-era drummers; Jim Chapin spread it.\r
  - In groups of two: down, up.\r
  - In groups of three: down, tap, up. The accent comes from the whip.\r
  - **Disputed:** whether it depends on rebound. Chapin taught that every note is a real stroke; Dave Weckl says rebound is used.\r
\r
Exercise: without sticks, flick water from your fingertips. Then with sticks, play triplets accenting the first note, letting one relaxed drop of the arm carry all three.\r
\r
Sources: Wikipedia, [Moeller method](https://en.wikipedia.org/wiki/Moeller_method) and [Grip (percussion)](https://en.wikipedia.org/wiki/Grip_(percussion)).\r
\r
## Foot technique: kick and hi-hat\r
@group Feet\r
\r
### Kick\r
\r
- **Heel down:** the whole foot on the plate, moved by the ankle. Best for soft playing and control.\r
- **Heel up:** the heel is lifted, the ball of the foot plays, and the leg helps. Best for volume and accents.\r
- **Leg stroke:** the heel lifts with a small hop, the leg drops, the ball of the foot strikes and the heel comes to rest. It lets the leg relax between notes.\r
- **Doubles:** use one leg movement for two notes: one as the knee drops, one from the ankle as it rises. Or **slide** the foot forward for the second note.\r
- **Disputed:** leaving the beater in the head ("burying").\r
  - For: a dry, short sound **(common practice)**; many drummers feel comfortable with it.\r
  - Against: one ergonomics article says that holding it there keeps the leg tense, and can reduce tone and volume.\r
  - Letting it rebound gives an open, longer note.\r
- **Beater:** felt is warmer, wood and plastic are brighter and more clicky **(the sound is common practice)**.\r
- **Spring:** tighter returns faster, looser is easier to push.\r
\r
### Hi-hat foot\r
\r
- **Chick:** press the ball of the foot and hold, for a clear closing sound. In jazz it falls on 2 and 4.\r
- **Splash:** touch and release.\r
- **Heel-toe rocking:** heel on 1 and 3, toe on 2 and 4 keeps the leg in time **(common practice)**.\r
\r
### Two feet\r
\r
- With a double pedal, keep both legs at the same distance and angle.\r
- A drop clutch lets the hi-hat stay closed while the left foot is on the second pedal.\r
\r
{{pattern: foot-ost | The samba foot ostinato: kick and hi-hat feet alone.}}\r
{{pattern: gallop | The metal gallop, for controlled doubles.}}\r
\r
Exercise: play one note per beat at 60 BPM, eight bars heel down and eight heel up, at the same volume. Then play every stroke once buried and once rebounding, and listen to the length.\r
\r
Sources: Music Laboratory, [Bass drum technique](https://www.asahi-net.or.jp/~hb9t-ktd/music/English/Research/Drum/bass_technique.html) (ankle, knee, up-down and sliding methods); MusicRadar, [Foot and leg strokes](https://www.musicradar.com/tuition/drums/drum-techniques-foot-and-leg-strokes-207586); Wikipedia, [Bass drum](https://en.wikipedia.org/wiki/Bass_drum), [Hi-hat](https://en.wikipedia.org/wiki/Hi-hat).\r
\r
## Sounds of the snare drum\r
@group Sounds\r
\r
- **Centre:** full and dry. **Toward the edge:** more ring and more snare response at low volume **(common practice)**.\r
- **Ghost note:** a very soft note between the main ones. Play it as a tap from low height.\r
- **Rimshot:** head and rim struck together by the same stick. Loud and bright.\r
  - Marching players distinguish the normal rimshot (tip about 3 inches from the rim), the **ping** (about 1 inch) and the **gock** (tip at the centre).\r
- **Stick shot:** one stick pressed on head and rim, struck by the other. Softer and easier than a rimshot.\r
- **Cross-stick** (side stick): the tip rests on the head and the shaft hits the opposite rim. A dry click like claves, used in bossa nova and ballads. Often confused with the rimshot.\r
- **Buzz:** press lightly so the stick bounces many times.\r
- **Flam and drag:** one or two soft grace notes before the main note.\r
- **Snares off:** the drum sounds like a small tom.\r
- **Other beaters:** brushes, rods and mallets. See **Sticks, brushes, rods and mallets**.\r
\r
{{pattern: funk2 | Ghost notes against loud backbeats.}}\r
{{pattern: bossa | The cross-stick as a clave.}}\r
{{pattern: r20 | Flams.}}\r
{{pattern: r04 | The buzz roll.}}\r
\r
Exercise: play a bar of eighths moving from edge to centre and back. Then alternate normal stroke, rimshot and cross-stick without changing your seat or arm height.\r
\r
Sources: Wikipedia, [Rimshot](https://en.wikipedia.org/wiki/Rimshot), [Ghost note](https://en.wikipedia.org/wiki/Ghost_note), [Drum roll](https://en.wikipedia.org/wiki/Drum_roll), [Snare drum](https://en.wikipedia.org/wiki/Snare_drum).\r
\r
## Sounds of the cymbals\r
@group Sounds\r
\r
- **Parts:** the **bell** (high ping), the **bow** (ride area near the bell, crash area near the edge) and the **edge**.\r
- **Ride:** tip on the bow for a clear "ping", shoulder on the bell for a cutting tone. A flat ride has no bell and is dry and quiet.\r
- **Crash:** use a **glancing** blow with the shoulder or shaft, letting the stick bounce off. Straight, hard hits on the edge shorten a cymbal's life.\r
- **Choke:** hit, then grab the cymbal to stop it.\r
- **China:** trashy and explosive. **Splash:** short and bright.\r
- **Mallet swell:** soft roll growing louder **(common practice)**.\r
- **Hi-hat:** see **Adjusting the hi-hat**.\r
\r
{{pattern: swing | The ride as timekeeper.}}\r
{{pattern: funk1 | The hi-hat as timekeeper.}}\r
\r
Exercise: find five sounds on your ride alone: tip near the bell, tip mid-bow, shoulder on the bell, shaft on the edge, and a soft shoulder crash.\r
\r
Sources: Wikipedia, [Cymbal](https://en.wikipedia.org/wiki/Cymbal), [Ride cymbal](https://en.wikipedia.org/wiki/Ride_cymbal), [Crash cymbal](https://en.wikipedia.org/wiki/Crash_cymbal), [Cymbal choke](https://en.wikipedia.org/wiki/Cymbal_choke), [Drum stick](https://en.wikipedia.org/wiki/Drum_stick).\r
\r
## Sticks, brushes, rods and mallets\r
@group Sounds\r
\r
- **Sticks** are usually hickory, also maple (lighter) or oak (heavier) **(weights are common practice)**.\r
  - Parts: tip, shoulder, shaft, butt. Each gives a different sound.\r
  - Tips are wood or nylon; nylon is brighter on cymbals **(common practice)**.\r
  - Numbers describe weight: a lower number is generally heavier. **7A** is a common jazz stick, **5A** the general-purpose one, **5B** heavier. Makers differ.\r
- **Brushes:** fans of wire or nylon. Nylon is usually louder than wire. The fan can be retracted **(common practice)**.\r
- **Rods:** bundles of thin dowels, between brushes and sticks in volume **(common practice)**.\r
- **Mallets:** soft felt heads, for swells and dark tom sounds.\r
\r
Exercise: play one slow groove with sticks, the butt ends, rods, brushes and hands. Write one word for each sound.\r
\r
Sources: Wikipedia, [Drum stick](https://en.wikipedia.org/wiki/Drum_stick), [Percussion mallet](https://en.wikipedia.org/wiki/Percussion_mallet), [Drum kit](https://en.wikipedia.org/wiki/Drum_kit).\r
\r
## Brush technique\r
@group Sounds\r
\r
- **The key idea is sideways motion.** A brush moving across the head sustains, which a stick cannot do. Taps add the attack.\r
- **Grip:** BYU advises keeping the thumb on top, as in French grip, for the widest motion.\r
\r
### The basic pattern\r
\r
- Right hand: the swing ride pattern, tapped.\r
- Left hand: clockwise circles, starting at 9 o'clock. The hands trade places on 2 and 4.\r
- For ballads, both hands stir in opposite directions toward the inside of the drum.\r
\r
### Two ways of thinking\r
\r
- **One staccato hand, one legato hand:** the classic approach.\r
- **Both hands legato** (Ed Soph): alternate right and left sweeps, making accents by pressing more of the fan into the head. Use the front part of the fan.\r
- **Direction:** Soph prefers counterclockwise, BYU teaches clockwise. Choose what feels natural.\r
\r
{{pattern: brballad | A ballad stir with almost no attack.}}\r
{{pattern: brswing | The basic swing: sweep plus taps.}}\r
{{pattern: brshuffle | A shuffle with taps on 2 and 4.}}\r
{{pattern: brtrain | A train beat, tapped.}}\r
\r
Exercise: make one continuous circle per two beats with the left hand alone for two minutes, with no audible start or stop. Then add taps on 2 and 4, then the ride pattern.\r
\r
Sources: BYU Percussion, [Brushes](https://percussion.byu.edu/brushes); Ed Soph in Modern Drummer, [Foundational Brush Technique](https://www.moderndrummer.com/article/foundational-brush-technique/) (the free part of the article).\r
\r
## Hand percussion\r
@group Sounds\r
\r
### Congas and bongos\r
\r
- **Open tone:** fingers rebound from near the edge, and the note rings. **Slap:** sharp and high. **Bass:** palm near the centre. **Muted:** the hand stays on the skin **(the hand descriptions are common practice)**.\r
- A conga should be tight enough for the slap to speak. A head that is too loose gives little rebound and can hurt the hands.\r
- **Tumbao** is the basic conga part; **martillo** ("hammer") is the steady eighth-note bongo part.\r
\r
### Djembe and cajón\r
\r
- Djembe: **bass**, **tone** and **slap**. For the tone, the whole fingers touch; for the slap, mainly the fingertips.\r
- Cajón: bass in the middle of the face, slap near the top edge **(common practice)**.\r
\r
### Timbales, bells and small percussion\r
\r
- Timbales: shell patterns are called **cáscara**; rimshots and rolls mark the sections.\r
- **Cowbell**, **claves**, **güiro**, **agogô**, **triangle**, **pandeiro** and **shaker** keep the timeline. In a section, each player repeats one part.\r
- Surdo: the bass drums of samba. The deepest sounds on 2 and a smaller one on 1.\r
\r
{{pattern: tumbao | Conga tumbao.}}\r
{{pattern: martillo | Bongo martillo.}}\r
{{pattern: son32 | Claves: the son clave.}}\r
{{pattern: chacha | Bell, güiro and conga together.}}\r
{{pattern: batucada | A small samba section. Tap a name to mute parts.}}\r
\r
Exercise: open the batucada, mute everything except the surdo, and add one voice at a time. Clap the missing part.\r
\r
Sources: Wikipedia, [Conga](https://en.wikipedia.org/wiki/Conga), [Bongo drum](https://en.wikipedia.org/wiki/Bongo_drum), [Djembe](https://en.wikipedia.org/wiki/Djembe), [Cajón](https://en.wikipedia.org/wiki/Caj%C3%B3n), [Timbales](https://en.wikipedia.org/wiki/Timbales), [Surdo](https://en.wikipedia.org/wiki/Surdo), [Tumbao](https://en.wikipedia.org/wiki/Tumbao).\r
\r
## Rudiments\r
@group Vocabulary\r
\r
Rudiments are the short sticking patterns that drum parts are built from. They come from military drumming. The Percussive Arts Society lists **40**: the older 26 plus drum corps, orchestral and European ones, in four families.\r
\r
- **Rolls** (15): single strokes, multiple bounces and double strokes.\r
- **Diddles** (4): the paradiddles.\r
- **Flams** (11): one grace note.\r
- **Drags** (10): two grace notes.\r
\r
### Learn these first\r
\r
{{pattern: r01 | Single stroke roll: even hands.}}\r
{{pattern: r06 | Double stroke roll: make the second note as strong as the first.}}\r
{{pattern: r16 | Single paradiddle: frees either hand to move to another drum.}}\r
{{pattern: r20 | Flam: one thick note, not two.}}\r
{{pattern: r31 | Drag: the grace notes stay low and soft.}}\r
\r
### Then\r
\r
{{pattern: r07 | Five stroke roll: two doubles and an accent.}}\r
{{pattern: r08 | Six stroke roll: accents at both ends, very useful on the kit.}}\r
{{pattern: r17 | Double paradiddle, in six.}}\r
{{pattern: r21 | Flam accent, in three.}}\r
{{pattern: r28 | Swiss army triplet.}}\r
{{pattern: r38 | Single ratamacue.}}\r
\r
### Using them on the kit\r
\r
- Move the accents to the toms and leave the rest on the snare.\r
- Split the hands: right on the ride, left on the snare.\r
- Give one hand's notes to the kick.\r
\r
{{pattern: fill5 | A paradiddle split between two drums.}}\r
{{pattern: fill6 | A six-stroke roll as a fill.}}\r
\r
Exercise: take one rudiment a week. Play it slow to fast to slow in one minute, then with the metronome, then orchestrated in three ways. All 40 are in the Patterns mode under **Rudiments**.\r
\r
Sources: Percussive Arts Society, [International Drum Rudiments](https://pas.org/resources/rudiments); Wikipedia, [Drum rudiment](https://en.wikipedia.org/wiki/Drum_rudiment). The family sizes come from a search summary of a MuseScore guide and match the numbering used here. The stickings are written out for this app.\r
\r
## Reading drum notation\r
@group Vocabulary\r
\r
- Drum music uses a **neutral clef**. Each line or space is a drum, and the score usually has a key, because assignments vary.\r
- Drums use normal note heads; cymbals use **x** heads. A common layout, from the bottom up: kick, floor tom, snare, toms, hi-hat, ride, crash **(common practice)**.\r
- Ghost notes are in brackets, accents have **>**, an open hi-hat has a small circle, and a cross above it means closed **(common practice)**.\r
\r
### The grid in this app\r
\r
- One row per sound, one column per step, read left to right. The counts are written below.\r
- A filled cell is a hit: faint is soft, the accent colour is normal, white is an accent. Amber cells with a letter are ornaments: **ƒ** flam, **d** drag, **z** buzz. The sticking row shows R and L.\r
- Four steps per beat: 1 e & a. Two: 1 &. Three: 1 & a of a triplet.\r
\r
{{pattern: rock1 | Read it one row at a time, then in pairs, then all together.}}\r
\r
Exercise: say the counts aloud and clap one row. Then add the foot for the kick row.\r
\r
Sources: Wikipedia, [Percussion notation](https://en.wikipedia.org/wiki/Percussion_notation).\r
\r
## Timekeeping and practice with a metronome\r
@group Time and feel\r
\r
- **Subdivide.** Feel the smallest note of the groove all the time.\r
- **Play in the middle of the click.** If the click disappears under your note, you are exactly on it **(common practice)**.\r
- If you rush, practise the phrase while lowering the tempo a little each time.\r
\r
### Ways to use the Metronome mode\r
\r
- **Clicks on 2 and 4:** switch beats 1 and 3 off. The click becomes your hi-hat foot.\r
- **One click per bar:** switch off all but beat 1.\r
- **Silent bars:** it goes quiet and you must arrive with it.\r
- **Speed up:** small automatic steps, useful for rudiments.\r
- **Subdivisions:** sixteenths at slow tempos expose uneven hands.\r
\r
{{pattern: quarters | All limbs together: the first timing test.}}\r
\r
Exercise: groove for two bars with the click and two without, at 60, 90 and 120. Record yourself. Slow tempos are the hardest.\r
\r
Sources: Wikipedia, [Metronome](https://en.wikipedia.org/wiki/Metronome).\r
\r
## Swing, shuffle and microtiming\r
@group Time and feel\r
\r
- **Straight:** each beat divides equally. **Swung:** pairs are long–short.\r
- The common description is a triplet (2:1), but in jazz the ratio usually lies **between 1:1 and 3:1**, and is usually wider at slow tempos and narrower at fast ones.\r
- **Shuffle** plays the first and last triplet on every beat. **Swing** leaves some out, as in the ride pattern.\r
- **Swung sixteenths:** straight eighths with the sixteenths swung. Common in hip-hop, go-go and New Orleans-influenced funk.\r
- **Ahead and behind:** playing slightly before or after the pulse creates urgency or relaxation. The other limbs stay steady **(common practice)**.\r
\r
{{pattern: swing | Triplet swing.}}\r
{{pattern: shuffle | Shuffle.}}\r
{{pattern: fastswing | Nearly straight at high speed.}}\r
{{pattern: halfswung | Swung sixteenths.}}\r
\r
Exercise: in the Patterns mode open **Basic rock beat** and move the Swing slider from straight to 67 % (triplet) and beyond. Stop where it feels best at 80 BPM, then at 160.\r
\r
Sources: Wikipedia, [Swing time](https://en.wikipedia.org/wiki/Swing_time).\r
\r
## Half time, double time and the backbeat\r
@group Time and feel\r
\r
- The **backbeat** is the accent on 2 and 4.\r
- **Half time:** the backbeat falls once per bar, on 3. The tempo has not changed, but it feels half as fast.\r
- **Double time:** the backbeat is on every "and".\r
\r
{{pattern: rock1 | Normal time.}}\r
{{pattern: half | Half time.}}\r
{{pattern: double | Double time.}}\r
\r
Exercise: play four bars of each at 90 BPM without stopping. Keep the hi-hat the same throughout.\r
\r
Sources: Wikipedia, [Half-time (music)](https://en.wikipedia.org/wiki/Half-time_(music)), [Drum beat](https://en.wikipedia.org/wiki/Drum_beat).\r
\r
## Independence and polyrhythm\r
@group Time and feel\r
\r
- Independence is really **coordination**: learn exactly which limbs sound together at each step, then repeat until it is one gesture.\r
- **Ostinato method:** fix a pattern in two or three limbs and vary the last one.\r
- **3 against 2** (hemiola) is the base of most polyrhythm. Learn the combined rhythm first.\r
\r
{{pattern: hands8 | Alternating hands over a steady foot.}}\r
{{pattern: jazz-ind | Ride pattern plus the middle triplet.}}\r
{{pattern: p3-2 | 3 against 2.}}\r
{{pattern: p4-3 | 4 against 3.}}\r
\r
Exercise: keep the swing ride and hi-hat foot. Read any easy rhythm with the left hand, then with the kick.\r
\r
Sources: Wikipedia, [Polyrhythm](https://en.wikipedia.org/wiki/Polyrhythm), [Hemiola](https://en.wikipedia.org/wiki/Hemiola). The practice methods are common practice.\r
\r
## Linear drumming and fills\r
@group Vocabulary\r
\r
- **Linear:** no two voices sound at once. Stickings spread over hands and feet make grooves and fills.\r
- A **fill** is a short break that fills a gap or signals the end of a phrase. The job is to lead into the next bar, so the tempo matters more than the notes.\r
- Usual shape: start late in the bar, end with a crash and kick on the next 1 **(common practice)**.\r
\r
{{pattern: linear1 | A linear groove.}}\r
{{pattern: fill1 | Sixteenths round the kit.}}\r
{{pattern: fill3 | Triplets with the kick.}}\r
{{pattern: fill4 | Two hands, two kicks.}}\r
\r
Exercise: play three bars of groove and one bar of fill, over and over, with silent bars in the metronome. Simplify the fill until you land with the click.\r
\r
Sources: Wikipedia, [Linear drumming](https://en.wikipedia.org/wiki/Linear_drumming), [Fill (music)](https://en.wikipedia.org/wiki/Fill_(music)).\r
\r
## Rock and pop\r
@group Styles\r
\r
- The skeleton: kick on 1 and 3, snare on 2 and 4, eighths on the hi-hat.\r
- Most variety comes from the **kick**, which usually follows the bass line **(common practice)**.\r
- **Four on the floor**, **half time**, sixteenth hats and tom grooves change the energy between sections.\r
- **Motorik:** the steady, hardly changing 4/4 of German bands such as Can and Neu!.\r
- **Bo Diddley beat:** a 3–2 clave on the toms.\r
\r
{{pattern: rock1 | The basic beat.}}\r
{{pattern: rock3 | A syncopated kick.}}\r
{{pattern: sixteen | Sixteenth hats with one hand.}}\r
{{pattern: motorik | Motorik.}}\r
{{pattern: bodiddley | Bo Diddley.}}\r
{{pattern: ballad68 | A 6/8 ballad.}}\r
\r
Exercise: keep the hands of the basic beat and write eight different kick rows.\r
\r
Sources: Drum Practice Pro, [drum beats](https://www.drumpracticepro.com/drum-beats); Wikipedia, [Four on the floor](https://en.wikipedia.org/wiki/Four_on_the_floor_(music)), [Motorik](https://en.wikipedia.org/wiki/Motorik), [Bo Diddley beat](https://en.wikipedia.org/wiki/Bo_Diddley_beat).\r
\r
## Blues and shuffle\r
@group Styles\r
\r
- The shuffle is the main feel; slow blues is often in 12/8.\r
- **Double shuffle:** both hands shuffle, and only the backbeats are loud.\r
- **Half-time shuffle:** Bernard Purdie's version adds triplet ghost notes under a half-time backbeat. Relatives are heard in "Fool in the Rain" and "Rosanna".\r
\r
{{pattern: shuffle | Basic shuffle.}}\r
{{pattern: slowblues | 12/8 slow blues.}}\r
{{pattern: dblshuffle | Double shuffle.}}\r
{{pattern: halfshuffle | Half-time shuffle.}}\r
{{pattern: purdie | With ghost notes.}}\r
\r
Exercise: play the left hand of the Purdie type alone, with the ghosts almost inaudible. Add the hat, then the kick.\r
\r
Sources: Wikipedia, [Bernard Purdie](https://en.wikipedia.org/wiki/Bernard_Purdie), [Swing time](https://en.wikipedia.org/wiki/Swing_time).\r
\r
## Jazz\r
@group Styles\r
\r
- **Ride cymbal:** carries the time. Kenny Clarke moved the four-beat pulse from the bass drum to the ride, which freed the other limbs.\r
- **Hi-hat foot** on 2 and 4.\r
- **Feathering:** a very soft kick on all four beats.\r
- **Comping:** snare and kick answer the soloist.\r
- **Jo Jones** and others kept time on the opening and closing hi-hat.\r
- Play quieter than you think: the cymbal leads **(common practice)**.\r
\r
{{pattern: swing | Ride and hi-hat foot.}}\r
{{pattern: feather | Add the feathered kick.}}\r
{{pattern: comp1 | Snare comping.}}\r
{{pattern: comp2 | Comping between snare and kick.}}\r
{{pattern: jazzwaltz | Jazz waltz.}}\r
{{pattern: brswing | With brushes.}}\r
\r
Exercise: play only the ride for five minutes with clicks on 2 and 4. It should swing alone before you add anything.\r
\r
Sources: Wikipedia, [Jazz drumming](https://en.wikipedia.org/wiki/Jazz_drumming), [Hi-hat](https://en.wikipedia.org/wiki/Hi-hat); Drum Practice Pro, [drum beats](https://www.drumpracticepro.com/drum-beats).\r
\r
## Funk, soul and New Orleans\r
@group Styles\r
\r
- **The One:** James Brown's groove put a heavy emphasis on the first beat.\r
- **Sixteenths:** slower tempos leave room for sixteenth-note syncopation, and for swung sixteenths.\r
- **Ghost notes** fill the space between loud backbeats.\r
- **New Orleans:** second-line snare playing comes from parade bands and lies between straight and swung **(the in-between feel is common practice)**. It shaped early jazz and rhythm and blues.\r
\r
{{pattern: funk1 | On the One.}}\r
{{pattern: funk2 | Ghost notes.}}\r
{{pattern: funk3 | Displaced backbeat.}}\r
{{pattern: motown | Snare on every beat.}}\r
{{pattern: gm-neworleans-secondline | Second line, from a drummer's recording.}}\r
{{pattern: gm-neworleans-funk | New Orleans funk, from a drummer's recording.}}\r
\r
Exercise: play the ghost-note funk with the ghosts too loud, then too soft, then right. Record all three.\r
\r
Sources: Wikipedia, [Funk](https://en.wikipedia.org/wiki/Funk), [Ghost note](https://en.wikipedia.org/wiki/Ghost_note), [Second line](https://en.wikipedia.org/wiki/Second_line_(parades)); [Groove MIDI Dataset](https://magenta.tensorflow.org/datasets/groove) (CC BY 4.0).\r
\r
## Hip-hop and electronic styles\r
@group Styles\r
\r
- **Boom bap:** hard kick and snappy snare, often with sampled drums.\r
- **Trap:** 808 kicks, fast divided hats and a half-time snare, around 140 BPM counted double.\r
- **House:** four on the floor with claps on 2 and 4, about 115–130 BPM.\r
- **Disco:** four on the floor with open hats off the beat.\r
- **Drum and bass:** fast broken beats, usually 165–185 BPM. The Amen break is the most famous source.\r
- **Dubstep:** about 132–142 BPM with the snare on 3.\r
\r
{{pattern: boombap | Boom bap.}}\r
{{pattern: trap | Trap.}}\r
{{pattern: house | House.}}\r
{{pattern: disco | Disco.}}\r
{{pattern: dnb | Drum and bass two-step.}}\r
{{pattern: dubstep | Dubstep.}}\r
\r
Exercise: play the drum-and-bass two-step at 90 and raise it 5 BPM at a time with relaxed hands.\r
\r
Sources: Wikipedia, [Boom bap](https://en.wikipedia.org/wiki/Boom_bap), [Trap music](https://en.wikipedia.org/wiki/Trap_music), [House music](https://en.wikipedia.org/wiki/House_music), [Disco](https://en.wikipedia.org/wiki/Disco), [Drum and bass](https://en.wikipedia.org/wiki/Drum_and_bass), [Dubstep](https://en.wikipedia.org/wiki/Dubstep).\r
\r
## Metal and punk\r
@group Styles\r
\r
- **Skank beat** and **D-beat:** driving punk patterns. The D-beat is named after the band Discharge.\r
- **Gallop:** one eighth and two sixteenths on the kick.\r
- **Blast beats:** the traditional blast is a single-stroke roll between cymbal and snare, with the kick under the cymbal. The hammer blast plays them together; bomb and freehand blasts are further types.\r
- Speed comes from small motions and relaxed grips, not force **(common practice)**.\r
\r
{{pattern: punk | Punk eighths.}}\r
{{pattern: skank | Skank beat.}}\r
{{pattern: dbeat | D-beat.}}\r
{{pattern: gallop | Gallop.}}\r
{{pattern: blast | Traditional blast.}}\r
\r
Exercise: play the blast at 90 BPM for a minute. Raise it by 4 BPM only if the shoulders stayed loose.\r
\r
Sources: Wikipedia, [Blast beat](https://en.wikipedia.org/wiki/Blast_beat), [D-beat](https://en.wikipedia.org/wiki/D-beat), [Drum beat](https://en.wikipedia.org/wiki/Drum_beat).\r
\r
## Reggae and ska\r
@group Styles\r
\r
- **One drop:** beat 1 is empty; kick and cross-stick land together on 3. Popularised by Carlton Barrett.\r
- **Rockers** adds the kick on every quarter note, and **steppers** on every eighth. **Disputed:** many players use "steppers" for the quarter-note version.\r
- **Ska:** faster, with the off-beat hat and the accent on the third beat.\r
- **Dembow:** the "boom-ch-boom-chick" of reggaeton, from Jamaican dancehall.\r
- The hi-hat is often slightly swung **(common practice)**.\r
\r
{{pattern: onedrop | One drop.}}\r
{{pattern: rockers | Rockers.}}\r
{{pattern: steppers | Steppers.}}\r
{{pattern: ska | Ska.}}\r
{{pattern: dembow | Dembow.}}\r
\r
Exercise: play the one drop for three minutes without adding a kick on 1.\r
\r
Sources: Wikipedia, [One drop rhythm](https://en.wikipedia.org/wiki/One_drop_rhythm), [Ska](https://en.wikipedia.org/wiki/Ska), [Dembow beat](https://en.wikipedia.org/wiki/Dembow_beat).\r
\r
## Country, marches and dances\r
@group Styles\r
\r
- **Train beat:** alternating sixteenths on the snare with accents, sticks or brushes.\r
- **Two-step**, **waltz** and **polka** alternate a low beat with light ones.\r
- **March:** the snare tells the story; rudiments come from here.\r
\r
{{pattern: train | Train beat.}}\r
{{pattern: gm-country | Train beat, from a drummer's recording.}}\r
{{pattern: waltz | Waltz.}}\r
{{pattern: march | March.}}\r
\r
Exercise: play the train beat with the accents on the "and", then on the beat, keeping the hands alternating.\r
\r
Sources: Wikipedia, [Polka](https://en.wikipedia.org/wiki/Polka), [Drum rudiment](https://en.wikipedia.org/wiki/Drum_rudiment); [Groove MIDI Dataset](https://magenta.tensorflow.org/datasets/groove). The rest is common practice.\r
\r
## Afro-Cuban\r
@group Styles\r
\r
- **Clave** is a five-stroke pattern that organises everything else. **Son** and **rumba** clave differ in one stroke; each can start on the 3 side or the 2 side.\r
- **Tumbao** (congas), **martillo** (bongos), **cáscara** (timbale shells) and bells interlock.\r
- **Songo:** Los Van Van's 1970s mix of rumba and North American funk, played on a timbale and drum-kit hybrid. Changuito developed it.\r
- **6/8 bell:** seven strokes over four beats.\r
\r
{{pattern: son32 | Son clave 3–2.}}\r
{{pattern: son23 | Son clave 2–3.}}\r
{{pattern: rumba32 | Rumba clave.}}\r
{{pattern: bell68 | 6/8 bell.}}\r
{{pattern: gm-latin-brazilian-songo | Songo, from a drummer's recording (the dataset files it under Brazilian).}}\r
{{pattern: section | A small section: mute parts and play them.}}\r
\r
Exercise: sing the clave while playing the pulse with your foot. Then clap the pulse and tap the clave with your foot.\r
\r
Sources: Wikipedia, [Clave (rhythm)](https://en.wikipedia.org/wiki/Clave_(rhythm)), [Songo music](https://en.wikipedia.org/wiki/Songo_music), [Timbales](https://en.wikipedia.org/wiki/Timbales), [Tumbao](https://en.wikipedia.org/wiki/Tumbao).\r
\r
## Brazilian\r
@group Styles\r
\r
- **Samba:** felt in two. The deepest surdo marks 2. On the kit, the kick plays the beat and its pickup.\r
- **Bossa nova:** the surdo idea on the kick, the tamborim idea on the cross-stick. Its "clave" is like son clave with the 2 side pushed later.\r
- **Baião:** from the zabumba drum, with triangle.\r
- **Maracatu, ijexá, samba-reggae, frevo:** from Recife and Bahia **(the places are common knowledge)**, each with its own drum parts.\r
\r
{{pattern: samba | Samba for drum set.}}\r
{{pattern: bossa | Bossa nova.}}\r
{{pattern: baiao | Baião.}}\r
{{pattern: gm-latin-brazilian-samba | Samba on the snare, from a drummer's recording.}}\r
{{pattern: gm-latin-brazilian-sambareggae | Samba-reggae, from a drummer's recording.}}\r
{{pattern: gm-latin-brazilian-maracatu | Maracatu, from a drummer's recording.}}\r
\r
Exercise: play the samba feet alone until you can talk over them, then add the ride.\r
\r
Sources: Wikipedia, [Samba](https://en.wikipedia.org/wiki/Samba), [Surdo](https://en.wikipedia.org/wiki/Surdo), [Bossa nova](https://en.wikipedia.org/wiki/Bossa_nova), [Baião](https://en.wikipedia.org/wiki/Bai%C3%A3o_(music)); Livramento, the guitar in samba (UDESC), for the teleco-teco grouping; [Groove MIDI Dataset](https://magenta.tensorflow.org/datasets/groove).\r
\r
## Caribbean, African and other styles\r
@group Styles\r
\r
- **Tresillo** (3+3+2) underlies many styles on both sides of the Atlantic.\r
- **Merengue:** tambora and güira. **Cumbia:** a steady scraper. **Soca** and **calypso:** four on the floor with off-beats **(soca is common practice)**.\r
- **Afrobeat:** interlocking parts over long grooves, mixing West African music with funk and jazz.\r
- **Highlife**, **chacarera** and **joropo** show how 3 and 2 mix.\r
\r
{{pattern: tresillo | Tresillo.}}\r
{{pattern: merengue | Merengue.}}\r
{{pattern: gm-afrobeat | Afrobeat, from a drummer's recording.}}\r
{{pattern: gm-highlife | Highlife, from a drummer's recording.}}\r
{{pattern: gm-latin-chacarera | Chacarera, from a drummer's recording.}}\r
\r
Exercise: clap tresillo over a four-beat foot, then shift it to start on beat 2.\r
\r
Sources: Wikipedia, [Tumbao](https://en.wikipedia.org/wiki/Tumbao), [Merengue](https://en.wikipedia.org/wiki/Merengue_music), [Cumbia](https://en.wikipedia.org/wiki/Cumbia), [Afrobeat](https://en.wikipedia.org/wiki/Afrobeat); [Groove MIDI Dataset](https://magenta.tensorflow.org/datasets/groove).\r
\r
## Odd meters\r
@group Styles\r
\r
- Think in **groups of two and three**. 5/8 is 3+2 or 2+3; 7/8 is 2+2+3 in some order; 11/8 can be 3+3+3+2.\r
- Count the groups, not the total: "1 2, 1 2, 1 2 3".\r
\r
{{pattern: five | 5/4 rock.}}\r
{{pattern: seven8 | 7/8 as 2+2+3.}}\r
{{pattern: nine8 | 9/8 as 2+2+2+3.}}\r
{{pattern: jazz54 | Swing in 5/4.}}\r
\r
Exercise: clap the first note of each group while tapping every eighth. Reorder the groups and feel the change.\r
\r
Sources: common practice.\r
\r
## Practice plan and common problems\r
@group Practice\r
\r
### A 40-minute session\r
\r
- 5 minutes: slow strokes, one hand at a time.\r
- 10 minutes: one or two rudiments, slow to fast to slow.\r
- 10 minutes: one groove at three tempos, with the metronome.\r
- 10 minutes: one coordination pattern or fill.\r
- 5 minutes: play along with music you love.\r
\r
### Problems and fixes\r
\r
- **Rushing fills:** sing the subdivision and play half as many notes.\r
- **Weak second note in doubles:** slow down, and play both notes from the wrist.\r
- **Stiff shoulders:** check the seat and the reach before blaming the hands.\r
- **Flams between limbs:** play the limbs together very slowly until you hear one sound.\r
- **Uneven hat:** record only the hat.\r
\r
Exercise: record one minute of a simple groove every week at the same tempo, and keep the recordings.\r
\r
Sources: common practice.\r
`,ii={major:[0,2,4,5,7,9,11],ionian:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],aeolian:[0,2,3,5,7,8,10],"harmonic minor":[0,2,3,5,7,8,11],"melodic minor":[0,2,3,5,7,9,11],dorian:[0,2,3,5,7,9,10],phrygian:[0,1,3,5,7,8,10],lydian:[0,2,4,6,7,9,11],mixolydian:[0,2,4,5,7,9,10],locrian:[0,1,3,5,6,8,10],"lydian dominant":[0,2,4,6,7,9,10],altered:[0,1,3,4,6,8,10],"phrygian dominant":[0,1,4,5,7,8,10],"minor pentatonic":[0,3,5,7,10],"major pentatonic":[0,2,4,7,9],blues:[0,3,5,6,7,10],"whole tone":[0,2,4,6,8,10],diminished:[0,2,3,5,6,8,9,11],chromatic:[0,1,2,3,4,5,6,7,8,9,10,11]};function ai(e){let t=e.trim().toLowerCase(),n=/^([a-g](?:#|b|♯|♭)?)\s+(.+)$/.exec(t);if(!n)return null;let r=rr(n[1]),i=n[2].trim(),a=ii[i];return r===null||!a?null:{root:r,name:i,pcs:a.map(e=>(r+e)%12)}}function oi(e){let t=e.trim().split(/\s+/).filter(Boolean),n=t.map(rr);return!t.length||n.some(e=>e===null)?null:{pcs:[...new Set(n)],names:t}}var si=[{id:`quarters`,title:`Quarter notes, all four limbs`,genre:`Coordination`,level:`Easy`,bpm:70,beats:4,sub:1,rows:{r:`xxxx`,s:`xxxx`,k:`xxxx`,p:`xxxx`},note:`Every limb together: listen for one sound, with no flams between limbs.`,source:`Common practice, written out for this app`,url:``},{id:`hands8`,title:`Eighth notes, hands alternating`,genre:`Coordination`,level:`Easy`,bpm:70,beats:4,sub:2,rows:{s:`XxXxXxXx`,k:`x-x-x-x-`,st:`RLRLRLRL`},note:`Right hand on the beat, left hand on the "and".`,source:`Common practice, written out for this app`,url:``},{id:`rock1`,title:`Basic rock beat`,genre:`Rock & Pop`,level:`Easy`,bpm:90,beats:4,sub:2,rows:{h:`xxxxxxxx`,s:`--X---X-`,k:`X---X---`},note:`Kick on 1 and 3, snare on 2 and 4, hi-hat eighths.`,source:`Drum Practice Pro: drum beats`,url:`https://www.drumpracticepro.com/drum-beats`},{id:`rock2`,title:`Rock beat with an extra kick`,genre:`Rock & Pop`,level:`Easy`,bpm:95,beats:4,sub:2,rows:{h:`xxxxxxxx`,s:`--X---X-`,k:`X---XX--`},note:`The extra kick on "3 and" pushes toward 4.`,source:`Common practice, written out for this app`,url:``},{id:`rock3`,title:`Rock beat with syncopated kick`,genre:`Rock & Pop`,level:`Easy`,bpm:100,beats:4,sub:2,rows:{h:`xxxxxxxx`,s:`--X---X-`,k:`X--x-X--`},note:``,source:`Common practice, written out for this app`,url:``},{id:`quarterhat`,title:`Quarter-note hat`,genre:`Rock & Pop`,level:`Easy`,bpm:80,beats:4,sub:2,rows:{h:`x-x-x-x-`,s:`--X---X-`,k:`X---X--x`},note:``,source:`Common practice, written out for this app`,url:``},{id:`four`,title:`Four on the floor`,genre:`Rock & Pop`,level:`Easy`,bpm:110,beats:4,sub:2,rows:{h:`xxxxxxxx`,s:`--X---X-`,k:`X-X-X-X-`},note:`Kick on every beat.`,source:`Wikipedia: Four on the floor (music)`,url:`https://en.wikipedia.org/wiki/Four_on_the_floor_(music)`},{id:`half`,title:`Half-time rock`,genre:`Rock & Pop`,level:`Easy`,bpm:80,beats:4,sub:2,rows:{h:`xxxxxxxx`,s:`----X---`,k:`X--x--x-`},note:`The backbeat moves to beat 3, so the music feels half as fast.`,source:`Wikipedia: Half-time (music)`,url:`https://en.wikipedia.org/wiki/Half-time_(music)`},{id:`openhat`,title:`Open hat on the last "and"`,genre:`Rock & Pop`,level:`Easy`,bpm:95,beats:4,sub:2,rows:{h:`xxxxxxx-`,o:`-------X`,s:`--X---X-`,k:`X---X---`},note:`Lift the hat foot on the last "and" and close it on 1.`,source:`Common practice, written out for this app`,url:``},{id:`ballad68`,title:`6/8 ballad`,genre:`Rock & Pop`,level:`Easy`,bpm:55,beats:2,sub:6,rows:{h:`x-x-x-x-x-x-`,s:`------X-----`,k:`X---------x-`},note:`Two big beats, each in three. Snare on the second.`,source:`Wikipedia: Drum beat`,url:`https://en.wikipedia.org/wiki/Drum_beat`,time:`6/8`},{id:`slow12`,title:`12/8 slow rock`,genre:`Rock & Pop`,level:`Easy`,bpm:60,beats:4,sub:3,rows:{h:`xxxxxxxxxxxx`,s:`---X-----X--`,k:`X-----X-x---`},note:``,source:`Common practice, written out for this app`,url:``,time:`12/8`},{id:`waltzrock`,title:`Rock waltz`,genre:`Rock & Pop`,level:`Easy`,bpm:110,beats:3,sub:2,rows:{h:`xxxxxx`,s:`--x-X-`,k:`X-----`},note:``,source:`Common practice, written out for this app`,url:``,time:`3/4`},{id:`shuffle`,title:`Basic shuffle`,genre:`Blues & Shuffle`,level:`Easy`,bpm:100,beats:4,sub:3,rows:{h:`x-xx-xx-xx-x`,s:`---X-----X--`,k:`X-----X-----`},note:`First and last note of each triplet.`,source:`Wikipedia: Swing time`,url:`https://en.wikipedia.org/wiki/Swing_time`},{id:`shuffleride`,title:`Ride shuffle, kick on every beat`,genre:`Blues & Shuffle`,level:`Easy`,bpm:110,beats:4,sub:3,rows:{r:`x-xx-xx-xx-x`,s:`---X-----X--`,k:`x--x--x--x--`,p:`---x-----x--`},note:``,source:`Common practice, written out for this app`,url:``},{id:`slowblues`,title:`12/8 slow blues`,genre:`Blues & Shuffle`,level:`Easy`,bpm:60,beats:4,sub:3,rows:{r:`xxxxxxxxxxxx`,s:`---X-----X--`,k:`X----xX-----`,p:`---x-----x--`},note:``,source:`Common practice, written out for this app`,url:``,time:`12/8`},{id:`swing`,title:`Swing ride pattern`,genre:`Jazz`,level:`Easy`,bpm:120,beats:4,sub:3,rows:{r:`x--x-xx--x-x`,p:`---x-----x--`},note:`Ride: 1, 2-and, 3, 4-and, with the "and" on the last triplet. Hi-hat foot on 2 and 4.`,source:`Wikipedia: Jazz drumming`,url:`https://en.wikipedia.org/wiki/Jazz_drumming`},{id:`swingcross`,title:`Swing with cross-stick on 4`,genre:`Jazz`,level:`Easy`,bpm:115,beats:4,sub:3,rows:{r:`x--x-xx--x-x`,p:`---x-----x--`,x:`---------x--`},note:``,source:`Common practice, written out for this app`,url:``},{id:`twobeat`,title:`Two-beat feel`,genre:`Jazz`,level:`Easy`,bpm:120,beats:4,sub:3,rows:{h:`x--x-xx--x-x`,k:`x-----x-----`,p:`---x-----x--`},note:`Kick on 1 and 3.`,source:`Common practice, written out for this app`,url:``},{id:`brswing`,title:`Swing: left hand stirs, right hand taps`,genre:`Brushes`,level:`Easy`,bpm:110,beats:4,sub:3,rows:{bs:`x-----x-----`,bt:`x--x-xx--x-x`,p:`---x-----x--`},note:`The sweeping hand gives the sustain, the tapping hand the ride pattern.`,source:`Stir and tap roles as in BYU Percussion: brushes`,url:`https://percussion.byu.edu/brushes`},{id:`brballad`,title:`Ballad stir, both hands`,genre:`Brushes`,level:`Easy`,bpm:60,beats:4,sub:1,rows:{bs:`xxxx`,p:`-x-x`,kf:`o-o-`},note:`Both hands circle in opposite directions; there is hardly any attack.`,source:`Stir and tap roles as in BYU Percussion: brushes`,url:`https://percussion.byu.edu/brushes`},{id:`funk1`,title:`On the One`,genre:`Funk & Soul`,level:`Easy`,bpm:95,beats:4,sub:4,rows:{h:`x-x-x-x-x-x-x-x-`,s:`----X-------X---`,k:`X-x-------x-----`},note:`Put the weight on beat 1.`,source:`Wikipedia: Funk`,url:`https://en.wikipedia.org/wiki/Funk`},{id:`motown`,title:`Snare on every beat`,genre:`Funk & Soul`,level:`Easy`,bpm:120,beats:4,sub:2,rows:{h:`xxxxxxxx`,s:`x-x-x-x-`,k:`X--xX--x`},note:`A 1960s soul sound.`,source:`Common practice, written out for this app`,url:``},{id:`soul`,title:`Soul`,genre:`Funk & Soul`,level:`Easy`,bpm:85,beats:4,sub:4,rows:{h:`x-x-x-x-x-x-x-x-`,s:`----X-------X---`,k:`X-----x-x-----x-`},note:``,source:`Common practice, written out for this app`,url:``},{id:`boombap`,title:`Boom bap`,genre:`Hip-hop & Electronic`,level:`Easy`,bpm:90,beats:4,sub:4,rows:{h:`x-x-x-x-x-x-x-x-`,s:`----X-------X---`,k:`X------x-xx-----`},note:`Hard kick and snappy snare.`,source:`Wikipedia: Boom bap`,url:`https://en.wikipedia.org/wiki/Boom_bap`,swing:58},{id:`disco`,title:`Disco`,genre:`Hip-hop & Electronic`,level:`Easy`,bpm:118,beats:4,sub:4,rows:{h:`x---x---x---x---`,o:`--X---X---X---X-`,s:`----X-------X---`,k:`X---X---X---X---`},note:`Open hat on every upbeat over four on the floor.`,source:`Wikipedia: Disco`,url:`https://en.wikipedia.org/wiki/Disco`},{id:`house`,title:`House`,genre:`Hip-hop & Electronic`,level:`Easy`,bpm:124,beats:4,sub:4,rows:{k:`X---X---X---X---`,cp:`----X-------X---`,o:`--x---x---x---x-`,sh:`xoxoxoxoxoxoxoxo`},note:``,source:`Wikipedia: House music`,url:`https://en.wikipedia.org/wiki/House_music`},{id:`techno`,title:`Techno`,genre:`Hip-hop & Electronic`,level:`Easy`,bpm:132,beats:4,sub:4,rows:{e8:`X---X---X---X---`,eh:`x-x-x-x-x-x-x-x-`,o:`--x---x---x---x-`,cp:`------------x---`},note:``,source:`Common practice, written out for this app`,url:``},{id:`electro`,title:`Electro`,genre:`Hip-hop & Electronic`,level:`Easy`,bpm:118,beats:4,sub:4,rows:{e8:`X-----X---X-----`,es:`----X-------X---`,eh:`xoxoxoxoxoxoxoxo`},note:``,source:`Common practice, written out for this app`,url:``},{id:`punk`,title:`Punk eighths`,genre:`Metal & Punk`,level:`Easy`,bpm:170,beats:4,sub:2,rows:{h:`xxxxxxxx`,s:`--X---X-`,k:`X---XX--`},note:``,source:`Common practice, written out for this app`,url:``},{id:`onedrop`,title:`One drop`,genre:`Reggae & Ska`,level:`Easy`,bpm:72,beats:4,sub:2,rows:{h:`xxxxxxxx`,x:`----X---`,k:`----X---`},note:`Beat 1 is left empty; kick and cross-stick together on 3.`,source:`Wikipedia: One drop rhythm`,url:`https://en.wikipedia.org/wiki/One_drop_rhythm`},{id:`rockers`,title:`Rockers`,genre:`Reggae & Ska`,level:`Easy`,bpm:75,beats:4,sub:2,rows:{h:`xxxxxxxx`,x:`----X---`,k:`X-X-X-X-`},note:`The one drop with the kick on every quarter note. Many players call this version steppers.`,source:`Wikipedia: One drop rhythm`,url:`https://en.wikipedia.org/wiki/One_drop_rhythm`},{id:`steppers`,title:`Steppers`,genre:`Reggae & Ska`,level:`Easy`,bpm:78,beats:4,sub:2,rows:{h:`xxxxxxxx`,x:`----X---`,k:`XxXxXxXx`},note:`Kick on every eighth note, as the source defines it; names vary between players.`,source:`Wikipedia: One drop rhythm`,url:`https://en.wikipedia.org/wiki/One_drop_rhythm`},{id:`ska`,title:`Ska`,genre:`Reggae & Ska`,level:`Easy`,bpm:130,beats:4,sub:2,rows:{h:`-x-x-x-x`,x:`----X---`,k:`----X---`},note:`Off-beat hat; kick and side stick accent the third beat.`,source:`Wikipedia: Ska`,url:`https://en.wikipedia.org/wiki/Ska`},{id:`dembow`,title:`Dembow`,genre:`Reggae & Ska`,level:`Easy`,bpm:92,beats:4,sub:4,rows:{k:`X---X---X---X---`,s:`---X--X----X--X-`,h:`x-x-x-x-x-x-x-x-`},note:`Boom-ch-boom-chick, the core of reggaeton.`,source:`Wikipedia: Dembow beat`,url:`https://en.wikipedia.org/wiki/Dembow_beat`},{id:`twostep`,title:`Country two-step`,genre:`Country & Folk`,level:`Easy`,bpm:120,beats:4,sub:2,rows:{h:`xxxxxxxx`,x:`--X---X-`,k:`X---X---`},note:``,source:`Common practice, written out for this app`,url:``},{id:`polka`,title:`Polka`,genre:`Country & Folk`,level:`Easy`,bpm:120,beats:2,sub:2,rows:{h:`xxxx`,s:`-X-X`,k:`X-X-`},note:`A dance in 2/4.`,source:`Wikipedia: Polka`,url:`https://en.wikipedia.org/wiki/Polka`,time:`2/4`},{id:`march`,title:`March`,genre:`Country & Folk`,level:`Easy`,bpm:110,beats:4,sub:4,rows:{s:`X-xxX-xxX-xxX-xx`,k:`X---X---X---X---`},note:``,source:`Common practice, written out for this app`,url:``},{id:`waltz`,title:`Waltz`,genre:`Country & Folk`,level:`Easy`,bpm:120,beats:3,sub:1,rows:{k:`X--`,x:`-xx`,p:`-xx`},note:`One low beat and two light ones.`,source:`Common practice, written out for this app`,url:``,time:`3/4`},{id:`jig`,title:`6/8 jig`,genre:`Country & Folk`,level:`Easy`,bpm:110,beats:2,sub:3,rows:{r:`xxxxxx`,k:`X--x--`,x:`---x--`},note:``,source:`Common practice, written out for this app`,url:``,time:`6/8`},{id:`son32`,title:`Son clave 3-2`,genre:`Afro-Cuban`,level:`Easy`,bpm:95,beats:4,sub:4,rows:{cl:`x--x--x---x-x---`,k:`x---x---x---x---`},note:`Tap the pulse with your foot.`,source:`Wikipedia: Clave (rhythm)`,url:`https://en.wikipedia.org/wiki/Clave_(rhythm)`},{id:`son23`,title:`Son clave 2-3`,genre:`Afro-Cuban`,level:`Easy`,bpm:95,beats:4,sub:4,rows:{cl:`--x-x---x--x--x-`,k:`x---x---x---x---`},note:`The same clave starting on the 2 side.`,source:`Wikipedia: Clave (rhythm)`,url:`https://en.wikipedia.org/wiki/Clave_(rhythm)`},{id:`chacha`,title:`Cha-cha-chá`,genre:`Afro-Cuban`,level:`Easy`,bpm:115,beats:4,sub:2,rows:{cb:`X-X-X-X-`,gu:`x---x---`,gus:`--xx--xx`,com:`--X-----`,coh:`------XX`},note:`Bell on the beat, güiro long-short-short.`,source:`Common practice, written out for this app`,url:``},{id:`bolero`,title:`Bolero`,genre:`Afro-Cuban`,level:`Easy`,bpm:80,beats:4,sub:2,rows:{sh:`xxxxxxxx`,x:`X--x--X-`,coh:`------xx`,kf:`x---x---`},note:``,source:`Common practice, written out for this app`,url:``},{id:`tresillo`,title:`Tresillo`,genre:`Caribbean & World`,level:`Easy`,bpm:95,beats:4,sub:2,rows:{k:`X--X--X-`,h:`xxxxxxxx`},note:`3 + 3 + 2, a cell shared by many Caribbean and African-American styles.`,source:`Wikipedia: Tumbao`,url:`https://en.wikipedia.org/wiki/Tumbao`},{id:`cumbia`,title:`Cumbia`,genre:`Caribbean & World`,level:`Easy`,bpm:95,beats:4,sub:2,rows:{gu:`x-xxx-xx`,k:`X---X---`,coh:`---x---x`},note:`The scraper's "chu-chucu-chu".`,source:`Wikipedia: Cumbia`,url:`https://en.wikipedia.org/wiki/Cumbia`},{id:`cajon`,title:`Cajón pop groove`,genre:`Caribbean & World`,level:`Easy`,bpm:95,beats:4,sub:4,rows:{cjk:`X-------X-x-----`,cjs:`--o-X-o---o-X-oo`},note:``,source:`Common practice, written out for this app`,url:``},{id:`djembe`,title:`Djembe accompaniment`,genre:`Caribbean & World`,level:`Easy`,bpm:100,beats:4,sub:4,rows:{dj:`X---x-x-X---x-x-`,k:`x-------x-------`},note:`A simple practice accompaniment, not a traditional repertoire piece.`,source:`Common practice, written out for this app`,url:``},{id:`fill1`,title:`Sixteenths round the kit`,genre:`Fills`,level:`Easy`,bpm:90,beats:4,sub:4,rows:{s:`xxxx------------`,t1:`----xxxx--------`,t2:`--------xxxx----`,t3:`------------xxxx`,k:`x---x---x---x---`,st:`RLRLRLRLRLRLRLRL`},note:`A fill marks the end of a phrase. Keep the tempo.`,source:`Wikipedia: Fill (music)`,url:`https://en.wikipedia.org/wiki/Fill_(music)`},{id:`fill2`,title:`Beat and half-bar fill`,genre:`Fills`,level:`Easy`,bpm:90,beats:4,sub:4,rows:{h:`x-x-x-x---------`,s:`----X---xxxx----`,t3:`------------xxxx`,k:`X---------------`},note:``,source:`Common practice, written out for this app`,url:``},{id:`r01`,title:`1. Single stroke roll`,genre:`Rudiments`,level:`Easy`,bpm:80,beats:4,sub:4,rows:{s:`xxxxxxxxxxxxxxxx`,st:`RLRLRLRLRLRLRLRL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r02`,title:`2. Single stroke four`,genre:`Rudiments`,level:`Easy`,bpm:70,beats:4,sub:6,rows:{s:`xxxX--xxxX--xxxX--xxxX--`,st:`RLRL--RLRL--RLRL--RLRL--`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r06`,title:`6. Double stroke open roll`,genre:`Rudiments`,level:`Easy`,bpm:70,beats:4,sub:4,rows:{s:`xxxxxxxxxxxxxxxx`,st:`RRLLRRLLRRLLRRLL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r07`,title:`7. Five stroke roll`,genre:`Rudiments`,level:`Easy`,bpm:60,beats:4,sub:8,rows:{s:`xxxxX---xxxxX---xxxxX---xxxxX---`,st:`RRLLR---LLRRL---RRLLR---LLRRL---`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r16`,title:`16. Single paradiddle`,genre:`Rudiments`,level:`Easy`,bpm:75,beats:4,sub:4,rows:{s:`XxxxXxxxXxxxXxxx`,st:`RLRRLRLLRLRRLRLL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r20`,title:`20. Flam`,genre:`Rudiments`,level:`Easy`,bpm:70,beats:4,sub:2,rows:{s:`F-F-F-F-`,st:`R-L-R-L-`},note:`A soft grace note just before the main stroke, from the other hand.`,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r31`,title:`31. Drag`,genre:`Rudiments`,level:`Easy`,bpm:70,beats:4,sub:2,rows:{s:`D-D-D-D-`,st:`R-L-R-L-`},note:`Two soft grace notes before the main stroke.`,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`gm-latin-chacarera`,title:`Chacarera in 3/4 (played)`,genre:`Caribbean & World`,level:`Easy`,bpm:157,beats:3,sub:4,rows:{x:`x-----x-----`,h:`x-x-x-o-x-o-`,k:`----x---x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`,time:`3/4`},{id:`gm-pop-groove7`,title:`Pop rock (played)`,genre:`Rock & Pop`,level:`Easy`,bpm:138,beats:4,sub:4,rows:{k:`x-------x---x---`,h:`X-x-X-x-X-x-X-x-`,s:`----X-----------`,rs:`------------X---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-rock-groove8`,title:`Slow rock (played)`,genre:`Rock & Pop`,level:`Easy`,bpm:65,beats:4,sub:4,rows:{p:`o---------------`,k:`x------ox-------`,h:`X-X-X-X-X-x-X-X-`,s:`----X-------X---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-rock-rockabilly`,title:`Rockabilly (played)`,genre:`Rock & Pop`,level:`Easy`,bpm:200,beats:4,sub:4,rows:{s:`x-o---o-o-o---o-`,k:`X--oo---x-------`,rs:`----X-------X---`,p:`----x-------x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-soul-groove10`,title:`Soul (played)`,genre:`Funk & Soul`,level:`Easy`,bpm:102,beats:4,sub:4,rows:{k:`x---------X----o`,h:`x-x-X-x-x-x-x-x-`,rs:`----X-------X---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-soul-groove4`,title:`Relaxed soul (played)`,genre:`Funk & Soul`,level:`Easy`,bpm:80,beats:4,sub:4,rows:{h:`x-o-x-ox-ox-x-xx`,k:`x-------x-------`,s:`----X-------X---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-soul-motown`,title:`Motown with toms (played)`,genre:`Funk & Soul`,level:`Easy`,bpm:104,beats:4,sub:4,rows:{k:`x-----o-o-----o-`,r:`x---x---x---x---`,p:`----x-------x---`,s:`----X-----------`,t1:`----------o-x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`foot-ost`,title:`Samba foot ostinato`,genre:`Coordination`,level:`Medium`,bpm:90,beats:4,sub:4,rows:{k:`x--xx--xx--xx--x`,p:`--x---x---x---x-`},note:`Feet alone until automatic, then add any hand pattern.`,source:`Common practice, written out for this app`,url:``},{id:`jazz-ind`,title:`Ride with the middle triplet on the snare`,genre:`Coordination`,level:`Medium`,bpm:90,beats:4,sub:3,rows:{r:`x--x-xx--x-x`,p:`---x-----x--`,s:`-o--o--o--o-`},note:`Keep the ride unchanged while the left hand plays the middle triplet.`,source:`Common practice, written out for this app`,url:``},{id:`p3-2`,title:`3 against 2`,genre:`Coordination`,level:`Medium`,bpm:70,beats:2,sub:6,rows:{r:`x---x---x---`,k:`x-----x-----`},note:`Three even notes in the hands over two in the foot.`,source:`Wikipedia: Polyrhythm`,url:`https://en.wikipedia.org/wiki/Polyrhythm`},{id:`double`,title:`Double-time rock`,genre:`Rock & Pop`,level:`Medium`,bpm:90,beats:4,sub:2,rows:{h:`xxxxxxxx`,s:`-X-X-X-X`,k:`X-X-X-X-`},note:`Snare on every "and": the pulse feels twice as fast.`,source:`Common practice, written out for this app`,url:``},{id:`sixteen`,title:`Sixteenth-note hat, one hand`,genre:`Rock & Pop`,level:`Medium`,bpm:75,beats:4,sub:4,rows:{h:`XoxoXoxoXoxoXoxo`,s:`----X-------X---`,k:`X-------X-x-----`},note:``,source:`Common practice, written out for this app`,url:``},{id:`sixteen2`,title:`Sixteenth-note hat, two hands`,genre:`Rock & Pop`,level:`Medium`,bpm:95,beats:4,sub:4,rows:{h:`xxxx-xxxxxxx-xxx`,s:`----X-------X---`,k:`X-------X-------`,st:`RLRLRLRLRLRLRLRL`},note:`Alternate hands on the hat; the right hand leaves it for the backbeat.`,source:`Common practice, written out for this app`,url:``},{id:`tomgroove`,title:`Tom groove`,genre:`Rock & Pop`,level:`Medium`,bpm:100,beats:4,sub:4,rows:{t3:`x-x-x-x-x-x-x-x-`,t1:`---x--x----x--x-`,s:`----X-------X---`,k:`X---X---X---X---`},note:``,source:`Common practice, written out for this app`,url:``},{id:`motorik`,title:`Motorik`,genre:`Rock & Pop`,level:`Medium`,bpm:130,beats:4,sub:2,rows:{h:`xxxxxxxx`,s:`--X---X-`,k:`xx-xxx-x`},note:`A steady, driving 4/4 that hardly changes. Kick details vary; this is one common version.`,source:`Wikipedia: Motorik`,url:`https://en.wikipedia.org/wiki/Motorik`},{id:`bodiddley`,title:`Bo Diddley beat`,genre:`Rock & Pop`,level:`Medium`,bpm:100,beats:4,sub:4,rows:{t3:`X--X--X---X-X---`,t1:`-oo-oo-ooo-o-ooo`,k:`X---X---X---X---`,sh:`x-x-x-x-x-x-x-x-`},note:`A 3-2 son clave played on the toms.`,source:`Wikipedia: Bo Diddley beat`,url:`https://en.wikipedia.org/wiki/Bo_Diddley_beat`},{id:`dblshuffle`,title:`Double shuffle`,genre:`Blues & Shuffle`,level:`Medium`,bpm:110,beats:4,sub:3,rows:{r:`x-xx-xx-xx-x`,s:`o-oX-oo-oX-o`,k:`x--x--x--x--`,p:`---x-----x--`},note:`Both hands shuffle; only the backbeats are accented.`,source:`Common practice, written out for this app`,url:``},{id:`halfshuffle`,title:`Half-time shuffle`,genre:`Blues & Shuffle`,level:`Medium`,bpm:120,beats:4,sub:3,rows:{h:`x-xx-xx-xx-x`,s:`------X-----`,k:`X----x--x---`},note:`Backbeat on 3.`,source:`Wikipedia: Bernard Purdie`,url:`https://en.wikipedia.org/wiki/Bernard_Purdie`},{id:`feather`,title:`Swing with feathered kick`,genre:`Jazz`,level:`Medium`,bpm:120,beats:4,sub:3,rows:{r:`x--x-xx--x-x`,p:`---x-----x--`,kf:`o--o--o--o--`},note:`The kick is felt more than heard.`,source:`Drum Practice Pro: drum beats`,url:`https://www.drumpracticepro.com/drum-beats`},{id:`hatswing`,title:`Hi-hat swing, opening and closing`,genre:`Jazz`,level:`Medium`,bpm:140,beats:4,sub:3,rows:{hh:`x-----x-----`,h:`---x-x---x-x`},note:`Half-open on 1 and 3, closed on 2 and 4: an early way of keeping time.`,source:`Wikipedia: Hi-hat`,url:`https://en.wikipedia.org/wiki/Hi-hat`},{id:`comp1`,title:`Comping: snare on the "and" of 2 and 4`,genre:`Jazz`,level:`Medium`,bpm:130,beats:4,sub:3,rows:{r:`x--x-xx--x-x`,p:`---x-----x--`,s:`-----x-----x`,kf:`o--o--o--o--`},note:`Comping answers the soloist; keep it lighter than the ride.`,source:`Wikipedia: Jazz drumming`,url:`https://en.wikipedia.org/wiki/Jazz_drumming`},{id:`charleston`,title:`Comping the Charleston figure`,genre:`Jazz`,level:`Medium`,bpm:130,beats:4,sub:3,rows:{r:`x--x-xx--x-x`,p:`---x-----x--`,s:`x----x------`},note:`Beat 1 and the "and" of 2.`,source:`Common practice, written out for this app`,url:``},{id:`jazzwaltz`,title:`Jazz waltz`,genre:`Jazz`,level:`Medium`,bpm:150,beats:3,sub:3,rows:{r:`x--x-xx--`,p:`---x-----`,k:`x--------`,x:`-----x---`},note:``,source:`Common practice, written out for this app`,url:``,time:`3/4`},{id:`brwaltz`,title:`Brush waltz`,genre:`Brushes`,level:`Medium`,bpm:130,beats:3,sub:3,rows:{bs:`x--------`,bt:`x--x-xx-o`,p:`---x-----`},note:`A light flick just before the next bar articulates the time.`,source:`Common practice, written out for this app`,url:``,time:`3/4`},{id:`brshuffle`,title:`Brush shuffle`,genre:`Brushes`,level:`Medium`,bpm:110,beats:4,sub:3,rows:{bt:`o-oX-oo-oX-o`,bs:`x-----x-----`,kf:`x--x--x--x--`,p:`---x-----x--`},note:`Taps on 2 and 4 over the sweep.`,source:`Common practice, written out for this app`,url:``},{id:`brtrain`,title:`Brush train beat`,genre:`Brushes`,level:`Medium`,bpm:110,beats:4,sub:4,rows:{bt:`ooXoooXoooXoooXo`,kf:`x---x---x---x---`,st:`RLRLRLRLRLRLRLRL`},note:`Alternating sixteenths, accenting each "and".`,source:`Common practice, written out for this app`,url:``},{id:`brbossa`,title:`Brush bossa`,genre:`Brushes`,level:`Medium`,bpm:125,beats:4,sub:4,rows:{bt:`x-x-x-x-x-x-x-x-`,x:`x--x--x---x--x--`,kf:`x--xx--xx--xx--x`},note:``,source:`Wikipedia: Bossa nova`,url:`https://en.wikipedia.org/wiki/Bossa_nova`},{id:`funk2`,title:`Funk with ghost notes`,genre:`Funk & Soul`,level:`Medium`,bpm:95,beats:4,sub:4,rows:{h:`x-x-x-x-x-x-x-x-`,s:`----X--o-o--X--o`,k:`X-x-------x-----`},note:`Ghost notes are played very softly between the main notes.`,source:`Wikipedia: Ghost note`,url:`https://en.wikipedia.org/wiki/Ghost_note`},{id:`funk4`,title:`Open hat on the upbeat`,genre:`Funk & Soul`,level:`Medium`,bpm:100,beats:4,sub:4,rows:{h:`x-x-x---x-x-x-x-`,o:`------X---------`,s:`----X--o-o--X---`,k:`X--x----x-x-----`},note:``,source:`Common practice, written out for this app`,url:``},{id:`halfswung`,title:`Swung sixteenth groove`,genre:`Funk & Soul`,level:`Medium`,bpm:88,beats:4,sub:4,rows:{h:`xoxoxoxoxoxoxoxo`,s:`----X-------X---`,k:`X--x---x--x-----`},note:`Straight eighths, swung sixteenths.`,source:`Wikipedia: Swing time`,url:`https://en.wikipedia.org/wiki/Swing_time`,swing:62},{id:`gogo`,title:`Go-go`,genre:`Funk & Soul`,level:`Medium`,bpm:90,beats:4,sub:4,rows:{h:`x-x-x-x-x-x-x-x-`,s:`----X-------X---`,k:`X--x--x---x--x--`,coh:`--o-x-o---o-x-oo`,cb:`x---x---x-x-x---`},note:`Syncopated kick and snare with congas and cowbell on top. One of many versions.`,source:`Wikipedia: Go-go`,url:`https://en.wikipedia.org/wiki/Go-go`,swing:64},{id:`clavefunk`,title:`Clave-based funk`,genre:`Funk & Soul`,level:`Medium`,bpm:110,beats:4,sub:4,rows:{r:`x-x-x-x-x-x-x-x-`,s:`----x--x----x---`,k:`x--x--x---x-----`},note:``,source:`Common practice, written out for this app`,url:``},{id:`trap`,title:`Trap`,genre:`Hip-hop & Electronic`,level:`Medium`,bpm:140,beats:4,sub:4,rows:{e8:`X-----x---x-----`,es:`--------X-------`,eh:`xxxxxxxxxxxXxxXX`},note:`Counted at 140 with the snare on 3 (a half-time feel). Real tracks add much faster hat rolls.`,source:`Wikipedia: Trap music`,url:`https://en.wikipedia.org/wiki/Trap_music`},{id:`dubstep`,title:`Dubstep`,genre:`Hip-hop & Electronic`,level:`Medium`,bpm:140,beats:4,sub:4,rows:{e8:`X-----x---------`,es:`--------X-------`,eh:`x--x--x--x--x-x-`},note:`Snare on beat 3.`,source:`Wikipedia: Dubstep`,url:`https://en.wikipedia.org/wiki/Dubstep`},{id:`dnb`,title:`Drum and bass two-step`,genre:`Hip-hop & Electronic`,level:`Medium`,bpm:172,beats:4,sub:4,rows:{h:`x-x-x-x-x-x-x-x-`,s:`----X-------X---`,k:`X---------X-----`},note:`Usually 165 to 185 BPM.`,source:`Wikipedia: Drum and bass`,url:`https://en.wikipedia.org/wiki/Drum_and_bass`},{id:`newjack`,title:`New jack swing`,genre:`Hip-hop & Electronic`,level:`Medium`,bpm:105,beats:4,sub:4,rows:{h:`xxxxxxxxxxxxxxxx`,s:`----X-------X---`,k:`X--x--x--xx-----`},note:`Swung sixteenths.`,source:`Wikipedia: New jack swing`,url:`https://en.wikipedia.org/wiki/New_jack_swing`,swing:64},{id:`skank`,title:`Skank beat`,genre:`Metal & Punk`,level:`Medium`,bpm:190,beats:4,sub:2,rows:{h:`x-x-x-x-`,s:`-X-X-X-X`,k:`X-X-X-X-`},note:`Alternating kick and snare; a half-time relative of the blast beat.`,source:`Wikipedia: Blast beat`,url:`https://en.wikipedia.org/wiki/Blast_beat`},{id:`dbeat`,title:`D-beat`,genre:`Metal & Punk`,level:`Medium`,bpm:160,beats:4,sub:4,rows:{o:`x---x---x---x---`,s:`----X-------X---`,k:`X--x--x-X--x--x-`},note:`The hardcore punk beat associated with Discharge. Kick details vary.`,source:`Wikipedia: D-beat`,url:`https://en.wikipedia.org/wiki/D-beat`},{id:`gallop`,title:`Metal gallop`,genre:`Metal & Punk`,level:`Medium`,bpm:120,beats:4,sub:4,rows:{h:`x-x-x-x-x-x-x-x-`,s:`----X-------X---`,k:`x-xxx-xxx-xxx-xx`},note:`One eighth and two sixteenths on the kick.`,source:`Wikipedia: Drum beat`,url:`https://en.wikipedia.org/wiki/Drum_beat`},{id:`breakdown`,title:`Breakdown`,genre:`Metal & Punk`,level:`Medium`,bpm:75,beats:4,sub:4,rows:{ch:`X---X---X---X---`,s:`--------X-------`,k:`X--xx---X-xx-x--`},note:``,source:`Common practice, written out for this app`,url:``},{id:`onedrops`,title:`One drop, shuffled hat`,genre:`Reggae & Ska`,level:`Medium`,bpm:72,beats:4,sub:3,rows:{h:`x-xx-xx-xx-x`,x:`------X-----`,k:`------X-----`},note:``,source:`Wikipedia: One drop rhythm`,url:`https://en.wikipedia.org/wiki/One_drop_rhythm`},{id:`ska2`,title:`Two-tone ska`,genre:`Reggae & Ska`,level:`Medium`,bpm:150,beats:4,sub:2,rows:{h:`-X-X-X-X`,s:`--X---X-`,k:`X-X-X-X-`},note:``,source:`Common practice, written out for this app`,url:``},{id:`train`,title:`Train beat`,genre:`Country & Folk`,level:`Medium`,bpm:110,beats:4,sub:4,rows:{s:`ooXoooXoooXoooXo`,k:`x---x---x---x---`,p:`--x---x---x---x-`,st:`RLRLRLRLRLRLRLRL`},note:`Alternating sixteenths with accents on the "and".`,source:`Common practice, written out for this app`,url:``},{id:`rumba32`,title:`Rumba clave 3-2`,genre:`Afro-Cuban`,level:`Medium`,bpm:95,beats:4,sub:4,rows:{cl:`x--x---x--x-x---`,k:`x---x---x---x---`},note:`The third stroke is later than in son clave.`,source:`Wikipedia: Clave (rhythm)`,url:`https://en.wikipedia.org/wiki/Clave_(rhythm)`},{id:`bell68`,title:`Standard bell in 6/8`,genre:`Afro-Cuban`,level:`Medium`,bpm:105,beats:4,sub:3,rows:{cb:`x-x-xx-x-x-x`,k:`x--x--x--x--`},note:`Seven strokes over four beats; feel it in four and in six.`,source:`Wikipedia: Clave (rhythm)`,url:`https://en.wikipedia.org/wiki/Clave_(rhythm)`,time:`12/8`},{id:`tumbao`,title:`Conga tumbao`,genre:`Afro-Cuban`,level:`Medium`,bpm:95,beats:4,sub:2,rows:{com:`ooXooo--`,coh:`------XX`},note:`Quiet heel and toe, a slap on 2, open tones on 4 and "4 and".`,source:`Wikipedia: Tumbao`,url:`https://en.wikipedia.org/wiki/Tumbao`},{id:`martillo`,title:`Bongo martillo`,genre:`Afro-Cuban`,level:`Medium`,bpm:100,beats:4,sub:2,rows:{bh1:`XoxoXo-o`,bl1:`------X-`},note:`Steady eighths on the small drum; the low drum answers on 4.`,source:`Common practice, written out for this app`,url:``},{id:`bossa`,title:`Bossa nova`,genre:`Brazilian`,level:`Medium`,bpm:125,beats:4,sub:4,rows:{h:`x-x-x-x-x-x-x-x-`,x:`x--x--x---x--x--`,k:`x--xx--xx--xx--x`},note:`Kick from the surdo; cross-stick on the bossa clave, whose 2 side is pushed.`,source:`Wikipedia: Bossa nova`,url:`https://en.wikipedia.org/wiki/Bossa_nova`},{id:`samba`,title:`Samba for drum set`,genre:`Brazilian`,level:`Medium`,bpm:100,beats:4,sub:4,rows:{r:`x-xxx-xxx-xxx-xx`,k:`x--xx--xx--xx--x`,p:`--x---x---x---x-`},note:`The same kick appears in the recorded sambas of the Groove MIDI Dataset.`,source:`Common practice, written out for this app`,url:``},{id:`teleco`,title:`Tamborim teleco-teco`,genre:`Brazilian`,level:`Medium`,bpm:100,beats:4,sub:4,rows:{wh:`x-x-x--x-x-x-x--`,mk:`----X-------X---`},note:`Sixteen pulses grouped 2+2+3+2+2+2+3.`,source:`Livramento, the guitar in samba (UDESC)`,url:``},{id:`baiao`,title:`Baião`,genre:`Brazilian`,level:`Medium`,bpm:105,beats:4,sub:4,rows:{k:`X--x----X--x----`,x:`------X-------X-`,h:`x-x-x-x-x-x-x-x-`,tri:`--x---x---x---x-`,trm:`o-ooo-ooo-ooo-oo`},note:`From the zabumba drum, with triangle.`,source:`Wikipedia: Baião (music)`,url:`https://en.wikipedia.org/wiki/Baião_(music)`},{id:`cinquillo`,title:`Cinquillo`,genre:`Caribbean & World`,level:`Medium`,bpm:95,beats:4,sub:2,rows:{wh:`x-xx-xx-`,k:`x---x---`},note:`Five notes over eight pulses.`,source:`Common practice, written out for this app`,url:``},{id:`soca`,title:`Soca`,genre:`Caribbean & World`,level:`Medium`,bpm:125,beats:4,sub:4,rows:{k:`X---X---X---X---`,s:`---X--X----X--X-`,h:`--x---x---x---x-`,cb:`x-x-x-x-x-x-x-x-`},note:``,source:`Common practice, written out for this app`,url:``},{id:`merengue`,title:`Merengue`,genre:`Caribbean & World`,level:`Medium`,bpm:130,beats:4,sub:4,rows:{gu:`x---x---x---x---`,gus:`--xx--xx--xx--xx`,k:`X---X---X---X---`,til:`------------xxxx`},note:`Güira and tambora.`,source:`Wikipedia: Merengue music`,url:`https://en.wikipedia.org/wiki/Merengue_music`},{id:`five`,title:`5/4 rock (3+2)`,genre:`Odd Meters`,level:`Medium`,bpm:110,beats:5,sub:2,rows:{h:`xxxxxxxxxx`,s:`----X---X-`,k:`X--x--X---`},note:``,source:`Common practice, written out for this app`,url:``,time:`5/4`},{id:`five8`,title:`5/8 (3+2)`,genre:`Odd Meters`,level:`Medium`,bpm:200,beats:5,sub:1,rows:{r:`xxxxx`,k:`X--x-`,x:`--x-x`},note:`BPM counts eighth notes.`,source:`Common practice, written out for this app`,url:``,time:`5/8`},{id:`seven8`,title:`7/8 (2+2+3)`,genre:`Odd Meters`,level:`Medium`,bpm:200,beats:7,sub:1,rows:{h:`xxxxxxx`,s:`----X--`,k:`X-x----`},note:`BPM counts eighth notes.`,source:`Common practice, written out for this app`,url:``,time:`7/8`},{id:`seven4`,title:`7/4 rock`,genre:`Odd Meters`,level:`Medium`,bpm:120,beats:7,sub:2,rows:{h:`xxxxxxxxxxxxxx`,s:`--X---X---X---`,k:`X---X---X---X-`},note:``,source:`Common practice, written out for this app`,url:``,time:`7/4`},{id:`fill3`,title:`Triplets: hand, hand, foot`,genre:`Fills`,level:`Medium`,bpm:80,beats:4,sub:3,rows:{s:`x--x--------`,t1:`------x-----`,t3:`---------x--`,t2:`-x--x--x--x-`,k:`--x--x--x--x`},note:``,source:`Common practice, written out for this app`,url:``},{id:`fill4`,title:`Linear RLKK sixteenths`,genre:`Fills`,level:`Medium`,bpm:85,beats:4,sub:4,rows:{s:`xx--xx----------`,t1:`--------xx------`,t3:`------------xx--`,k:`--xx--xx--xx--xx`},note:`Two hands, two kicks.`,source:`Wikipedia: Linear drumming`,url:`https://en.wikipedia.org/wiki/Linear_drumming`},{id:`fill7`,title:`Flams after a crash`,genre:`Fills`,level:`Medium`,bpm:90,beats:4,sub:4,rows:{s:`----F---F-F-F---`,c:`X---------------`,k:`X---------------`},note:``,source:`Common practice, written out for this app`,url:``},{id:`fill8`,title:`Buzz-roll build`,genre:`Fills`,level:`Medium`,bpm:90,beats:4,sub:2,rows:{s:`ZZZZZZZZ`,k:`x-x-x-x-`},note:`Let the bounces of both hands blend.`,source:`Wikipedia: Drum roll`,url:`https://en.wikipedia.org/wiki/Drum_roll`},{id:`r03`,title:`3. Single stroke seven`,genre:`Rudiments`,level:`Medium`,bpm:60,beats:4,sub:6,rows:{s:`xxxxxxX-----xxxxxxX-----`,st:`RLRLRLR-----LRLRLRL-----`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r04`,title:`4. Multiple bounce roll`,genre:`Rudiments`,level:`Medium`,bpm:80,beats:4,sub:2,rows:{s:`ZZZZZZZZ`,st:`RLRLRLRL`},note:`Each stroke buzzes; overlap the hands.`,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r05`,title:`5. Triple stroke roll`,genre:`Rudiments`,level:`Medium`,bpm:70,beats:4,sub:3,rows:{s:`xxxxxxxxxxxx`,st:`RRRLLLRRRLLL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r08`,title:`8. Six stroke roll`,genre:`Rudiments`,level:`Medium`,bpm:60,beats:4,sub:8,rows:{s:`X-xxxxX-X-xxxxX-X-xxxxX-X-xxxxX-`,st:`R-LLRRL-R-LLRRL-R-LLRRL-R-LLRRL-`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r09`,title:`9. Seven stroke roll`,genre:`Rudiments`,level:`Medium`,bpm:60,beats:4,sub:8,rows:{s:`xxxxxxX-xxxxxxX-xxxxxxX-xxxxxxX-`,st:`RRLLRRL-RRLLRRL-RRLLRRL-RRLLRRL-`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r10`,title:`10. Nine stroke roll`,genre:`Rudiments`,level:`Medium`,bpm:60,beats:4,sub:8,rows:{s:`xxxxxxxxX-------xxxxxxxxX-------`,st:`RRLLRRLLR-------LLRRLLRRL-------`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r11`,title:`11. Ten stroke roll`,genre:`Rudiments`,level:`Medium`,bpm:60,beats:4,sub:8,rows:{s:`xxxxxxxxX-X-----xxxxxxxxX-X-----`,st:`RRLLRRLLR-L-----RRLLRRLLR-L-----`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r12`,title:`12. Eleven stroke roll`,genre:`Rudiments`,level:`Medium`,bpm:60,beats:4,sub:8,rows:{s:`xxxxxxxxxxX-----xxxxxxxxxxX-----`,st:`RRLLRRLLRRL-----RRLLRRLLRRL-----`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r17`,title:`17. Double paradiddle`,genre:`Rudiments`,level:`Medium`,bpm:60,beats:4,sub:6,rows:{s:`XxxxxxXxxxxxXxxxxxXxxxxx`,st:`RLRLRRLRLRLLRLRLRRLRLRLL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r18`,title:`18. Triple paradiddle`,genre:`Rudiments`,level:`Medium`,bpm:75,beats:4,sub:4,rows:{s:`XxxxxxxxXxxxxxxx`,st:`RLRLRLRRLRLRLRLL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r19`,title:`19. Single paradiddle-diddle`,genre:`Rudiments`,level:`Medium`,bpm:60,beats:4,sub:6,rows:{s:`XxxxxxXxxxxxXxxxxxXxxxxx`,st:`RLRRLLRLRRLLRLRRLLRLRRLL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r21`,title:`21. Flam accent`,genre:`Rudiments`,level:`Medium`,bpm:80,beats:4,sub:3,rows:{s:`FxxFxxFxxFxx`,st:`RLRLRLRLRLRL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r22`,title:`22. Flam tap`,genre:`Rudiments`,level:`Medium`,bpm:75,beats:4,sub:4,rows:{s:`FxFxFxFxFxFxFxFx`,st:`RRLLRRLLRRLLRRLL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r23`,title:`23. Flamacue`,genre:`Rudiments`,level:`Medium`,bpm:75,beats:4,sub:4,rows:{s:`FXxxF---FXxxF---`,st:`RLRLR---RLRLR---`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r24`,title:`24. Flam paradiddle`,genre:`Rudiments`,level:`Medium`,bpm:70,beats:4,sub:4,rows:{s:`FxxxFxxxFxxxFxxx`,st:`RLRRLRLLRLRRLRLL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r28`,title:`28. Swiss army triplet`,genre:`Rudiments`,level:`Medium`,bpm:80,beats:4,sub:3,rows:{s:`FxxFxxFxxFxx`,st:`RRLRRLRRLRRL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r32`,title:`32. Single drag tap`,genre:`Rudiments`,level:`Medium`,bpm:70,beats:4,sub:2,rows:{s:`DXDXDXDX`,st:`RLLRRLLR`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r33`,title:`33. Double drag tap`,genre:`Rudiments`,level:`Medium`,bpm:75,beats:4,sub:3,rows:{s:`DDXDDXDDXDDX`,st:`RRLLLRRRLLLR`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r34`,title:`34. Lesson 25`,genre:`Rudiments`,level:`Medium`,bpm:75,beats:4,sub:4,rows:{s:`DxX-DxX-DxX-DxX-`,st:`RLR-RLR-RLR-RLR-`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r38`,title:`38. Single ratamacue`,genre:`Rudiments`,level:`Medium`,bpm:65,beats:4,sub:6,rows:{s:`DxxX--DxxX--DxxX--DxxX--`,st:`RLRL--LRLR--RLRL--LRLR--`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`gm-afrobeat`,title:`Afrobeat (played)`,genre:`Caribbean & World`,level:`Medium`,bpm:85,beats:4,sub:4,rows:{h:`x---x-xx--X--X--`,k:`X-X---xx--X--x--`,o:`--X-------------`,p:`----o-----------`,s:`----X----X--X---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-afrocuban-bembe`,title:`Bembé for drum set (played)`,genre:`Afro-Cuban`,level:`Medium`,bpm:122,beats:4,sub:3,rows:{k:`o-----------`,p:`xo-x--x--x--`,r:`x-x-ox-x-x-x`,x:`--x-----x---`,t1:`-----x----xx`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-afrocuban-calypso`,title:`Calypso (played)`,genre:`Caribbean & World`,level:`Medium`,bpm:124,beats:4,sub:4,rows:{b:`X---X---X---X---`,k:`o---o---o---o---`,s:`-o-x-------x----`,p:`--x---x---x---x-`,r:`--o-------x-----`,rs:`------X--x----X-`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-country`,title:`Train beat (played)`,genre:`Country & Folk`,level:`Medium`,bpm:114,beats:4,sub:4,rows:{k:`x---x---x---x---`,s:`xoxooXooooxooXoo`,p:`--x---x---x---x-`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-dance-disco`,title:`Disco with busy kick (played)`,genre:`Hip-hop & Electronic`,level:`Medium`,bpm:137,beats:4,sub:4,rows:{k:`X--x----X--x-x--`,h:`Xxox-xxxxxxx-xox`,rs:`----X-----------`,s:`------------X---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-funk`,title:`Funk with ghost notes (played)`,genre:`Funk & Soul`,level:`Medium`,bpm:100,beats:4,sub:4,rows:{k:`x-x-------x-----`,h:`x---x-oox---x-oo`,s:`-o--Xo-x-o--Xo-o`,o:`--x-------x-----`,p:`----x-------x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-funk-groove1`,title:`Fast funk on the ride (played)`,genre:`Funk & Soul`,level:`Medium`,bpm:138,beats:4,sub:4,rows:{p:`x---x---x---x---`,k:`o-o-------oo----`,r:`x-x-X-x-x-x-X-x-`,s:`-o-----x-o-----x`,rs:`----X-------X---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-funk-groove2`,title:`Funk with open hat (played)`,genre:`Funk & Soul`,level:`Medium`,bpm:105,beats:4,sub:4,rows:{k:`o--o---o-oo-----`,h:`x-o-x-o-o---x-x-`,s:`----x-------x---`,o:`----------x-----`,p:`------------x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-hiphop-groove6`,title:`Hip-hop sixteenths (played)`,genre:`Hip-hop & Electronic`,level:`Medium`,bpm:87,beats:4,sub:4,rows:{k:`x--x---x-xx--x-x`,h:`xoxoxoxoxoxoxoxo`,rs:`----X-------x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-jazz-march`,title:`Street march (played)`,genre:`Country & Folk`,level:`Medium`,bpm:120,beats:4,sub:4,rows:{k:`x---x---x---x---`,s:`xxoooxxooxxxxoox`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-jazz-fusion`,title:`Fusion (played)`,genre:`Jazz`,level:`Medium`,bpm:96,beats:4,sub:4,rows:{p:`x---x---x---x---`,r:`x-o-x-o-X-oox-oo`,k:`x-----x---------`,s:`-o---o-o-o---o--`,rs:`---X------------`,x:`------------x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-latin-brazilian-baiao`,title:`Baião (played)`,genre:`Brazilian`,level:`Medium`,bpm:95,beats:4,sub:4,rows:{k:`x--x----o--o----`,h:`xxX-xo--oo--xo--`,o:`------X---X---X-`,x:`------x-------x-`,p:`--------x---x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-latin-brazilian-bossa`,title:`Bossa on the ride (played)`,genre:`Brazilian`,level:`Medium`,bpm:127,beats:4,sub:4,rows:{k:`o-----o-oo----o-`,r:`o-o-x-x-x-o-x-x-`,s:`-oo--o-------o--`,p:`----x-------x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-latin-brazilian-ijexa`,title:`Ijexá (played)`,genre:`Brazilian`,level:`Medium`,bpm:108,beats:4,sub:4,rows:{b:`X-X-X-X-xX---xX-`,p:`x---o---x---x---`,k:`----o-o-----o-o-`,rs:`---------X------`,r:`-----------X----`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-latin-brazilian-sambareggae`,title:`Samba-reggae (played)`,genre:`Brazilian`,level:`Medium`,bpm:96,beats:4,sub:4,rows:{t1:`x-------x-------`,k:`xo--o---o---o---`,s:`-oox-o-o-oox----`,p:`--x---x---x---o-`,t2:`----x-x---------`,t3:`------------xxxx`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-latin-merengue`,title:`Merengue on the kit (played)`,genre:`Caribbean & World`,level:`Medium`,bpm:158,beats:4,sub:4,rows:{t2:`X---------------`,k:`X---x---x---x---`,s:`---xX-xxx-------`,rs:`----------X-----`,t1:`------------xxxX`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-latin-reggaeton`,title:`Reggaeton on the kit (played)`,genre:`Reggae & Ska`,level:`Medium`,bpm:90,beats:4,sub:4,rows:{h:`o-x-o-x-o-x-x-x-`,k:`x---x---x---x---`,x:`---x--x----x--x-`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-latin-venezuelan-joropo`,title:`Joropo (played)`,genre:`Caribbean & World`,level:`Medium`,bpm:80,beats:4,sub:4,rows:{h:`xoxxxoxxxxxxxxx-`,k:`x--oo--oo--oo--o`,s:`---------------x`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-neworleans-secondline`,title:`Second line (played)`,genre:`New Orleans`,level:`Medium`,bpm:99,beats:4,sub:4,rows:{rs:`X--X--X--X--X---`,k:`o---o---o---o---`,s:`-o--ox-xo-oxxxxx`,x:`--x-------------`,p:`--x---x---x---x-`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-neworleans-chacha`,title:`New Orleans cha-cha (played)`,genre:`New Orleans`,level:`Medium`,bpm:124,beats:4,sub:4,rows:{h:`x-x-x-x-x-x-x-x-`,x:`o---o---o---o---`,t2:`--o-------------`,s:`--o-----o-o-----`,k:`------o---o---o-`,p:`--------x---o---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-reggae-slow`,title:`Slow reggae (played)`,genre:`Reggae & Ska`,level:`Medium`,bpm:64,beats:4,sub:4,rows:{p:`o---------------`,k:`x---x---x---x---`,h:`ooXoxoxXxxxxxoxX`,x:`----x-------x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-rock-indie`,title:`Indie rock on the ride (played)`,genre:`Rock & Pop`,level:`Medium`,bpm:104,beats:4,sub:4,rows:{k:`x-xx--x-X-----o-`,r:`X-x-x-X-X-xxX-x-`,p:`x-x-x---x---x-x-`,s:`-x---x------X--o`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-rock`,title:`Tom rock groove (played)`,genre:`Rock & Pop`,level:`Medium`,bpm:100,beats:4,sub:4,rows:{t2:`x-xxX-xxx-xxX-xx`,k:`X---X---X---X---`,s:`----X-------X---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-soul-groove3`,title:`Sixteenth soul (played)`,genre:`Funk & Soul`,level:`Medium`,bpm:86,beats:4,sub:4,rows:{h:`XooxXooxXooxXoxo`,k:`x--o-----ox--o-o`,s:`----X--x----x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-soul-groove9`,title:`Soul with ghost notes (played)`,genre:`Funk & Soul`,level:`Medium`,bpm:105,beats:4,sub:4,rows:{s:`o-o-x----oo-X---`,h:`x-x-X-x-x-x-x-o-`,k:`o---------o----o`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-middleeastern`,title:`Middle Eastern style (played)`,genre:`Caribbean & World`,level:`Medium`,bpm:126,beats:4,sub:4,rows:{h:`x-x-o-x-x-o-x-o-`,k:`o-----o-o-------`,s:`--x--o-o-------o`,p:`----x-----------`,rs:`------------x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`p4-3`,title:`4 against 3`,genre:`Coordination`,level:`Hard`,bpm:30,beats:1,sub:12,rows:{r:`x--x--x--x--`,k:`x---x---x---`},note:`Four even notes against three. Learn the combined rhythm first.`,source:`Wikipedia: Polyrhythm`,url:`https://en.wikipedia.org/wiki/Polyrhythm`},{id:`hemiola`,title:`Hemiola over two bars of 3/4`,genre:`Coordination`,level:`Hard`,bpm:120,beats:6,sub:2,rows:{r:`x-x-x-x-x-x-`,k:`x-----x-----`,s:`x---x---x---`},note:`The kick marks two bars of three; the snare groups the same six beats in twos.`,source:`Wikipedia: Hemiola`,url:`https://en.wikipedia.org/wiki/Hemiola`,time:`3/4`},{id:`purdie`,title:`Half-time shuffle with ghost notes`,genre:`Blues & Shuffle`,level:`Hard`,bpm:110,beats:4,sub:3,rows:{h:`x-xx-xx-xx-x`,s:`-o--o-Xo--o-`,k:`X----x--x---`},note:`The Purdie type: ghost the middle triplets under a half-time backbeat.`,source:`Wikipedia: Bernard Purdie`,url:`https://en.wikipedia.org/wiki/Bernard_Purdie`},{id:`comp2`,title:`Comping between snare and kick`,genre:`Jazz`,level:`Hard`,bpm:140,beats:4,sub:3,rows:{r:`x--x-xx--x-x`,p:`---x-----x--`,s:`--x-----x---`,k:`-----x-----x`},note:``,source:`Common practice, written out for this app`,url:``},{id:`fastswing`,title:`Up-tempo ride`,genre:`Jazz`,level:`Hard`,bpm:260,beats:4,sub:2,rows:{r:`x-xxx-xx`,p:`--x---x-`},note:`Swing tends to get narrower as the tempo rises.`,source:`Wikipedia: Swing time`,url:`https://en.wikipedia.org/wiki/Swing_time`,swing:54},{id:`jazz54`,title:`Swing in 5/4`,genre:`Jazz`,level:`Hard`,bpm:160,beats:5,sub:3,rows:{r:`x--x-xx--x--x-x`,p:`---x-----x-----`,k:`x--------x-----`},note:`Feel it as 3 + 2.`,source:`Common practice, written out for this app`,url:``,time:`5/4`},{id:`brflutter`,title:`Brush ride with a flutter`,genre:`Brushes`,level:`Hard`,bpm:90,beats:4,sub:3,rows:{br:`x--x-xx--x-x`,bt:`---x-----x--`,bf:`---------x--`,p:`---x-----x--`},note:``,source:`Common practice, written out for this app`,url:``},{id:`funk3`,title:`Displaced backbeat`,genre:`Funk & Soul`,level:`Hard`,bpm:100,beats:4,sub:4,rows:{h:`x-x-x-x-x-x-x-x-`,s:`----X--o-o-o--X-`,k:`X-x-------x-----`},note:`The second backbeat arrives half a beat late.`,source:`Common practice, written out for this app`,url:``},{id:`linear1`,title:`Linear funk`,genre:`Funk & Soul`,level:`Hard`,bpm:90,beats:4,sub:4,rows:{h:`x--x--x---x---x-`,s:`-o--X---oo--X--o`,k:`--x--x-x---x-x--`},note:`No two voices sound together.`,source:`Wikipedia: Linear drumming`,url:`https://en.wikipedia.org/wiki/Linear_drumming`},{id:`breakbeat`,title:`Breakbeat with ghost notes`,genre:`Hip-hop & Electronic`,level:`Hard`,bpm:140,beats:4,sub:4,rows:{h:`x-x-x-x-x-x-x-x-`,s:`----X--o-o--X--o`,k:`X-X-------XX----`},note:`The kind of funk break that jungle and drum and bass sped up.`,source:`Wikipedia: Breakbeat`,url:`https://en.wikipedia.org/wiki/Breakbeat`},{id:`dblkick`,title:`Double-kick sixteenths`,genre:`Metal & Punk`,level:`Hard`,bpm:110,beats:4,sub:4,rows:{c:`x---------------`,r:`--x-x-x-x-x-x-x-`,s:`----X-------X---`,k:`xxxxxxxxxxxxxxxx`},note:``,source:`Common practice, written out for this app`,url:``},{id:`blast`,title:`Traditional blast beat`,genre:`Metal & Punk`,level:`Hard`,bpm:180,beats:4,sub:4,rows:{r:`x-x-x-x-x-x-x-x-`,k:`x-x-x-x-x-x-x-x-`,s:`-x-x-x-x-x-x-x-x`},note:`A single-stroke roll between cymbal and snare, with the kick under every cymbal note.`,source:`Wikipedia: Blast beat`,url:`https://en.wikipedia.org/wiki/Blast_beat`},{id:`hammer`,title:`Hammer blast`,genre:`Metal & Punk`,level:`Hard`,bpm:180,beats:4,sub:2,rows:{r:`xxxxxxxx`,s:`xxxxxxxx`,k:`xxxxxxxx`},note:`Hands and foot together.`,source:`Wikipedia: Blast beat`,url:`https://en.wikipedia.org/wiki/Blast_beat`},{id:`bomb`,title:`Bomb blast`,genre:`Metal & Punk`,level:`Hard`,bpm:160,beats:4,sub:4,rows:{r:`x-x-x-x-x-x-x-x-`,s:`-x-x-x-x-x-x-x-x`,k:`xxxxxxxxxxxxxxxx`},note:`A blast in the hands over double-kick sixteenths.`,source:`Wikipedia: Blast beat`,url:`https://en.wikipedia.org/wiki/Blast_beat`},{id:`section`,title:`Salsa section: clave, bell, congas`,genre:`Afro-Cuban`,level:`Hard`,bpm:95,beats:4,sub:4,rows:{cl:`--x-x---x--x--x-`,cb:`x---x-x-x---x-x-`,com:`o-o-X-o-o-o-----`,coh:`------------X-X-`},note:`Several players at once: pick one part and play it along.`,source:`Common practice, written out for this app`,url:``},{id:`batucada`,title:`Batucada section`,genre:`Brazilian`,level:`Hard`,bpm:105,beats:4,sub:4,rows:{mk:`----X-------X---`,t3:`x-------x-------`,s:`XooXXooXXooXXooX`,sh:`XooXXooXXooXXooX`,ah:`x-x---x-x-----x-`,al:`----x-----x-x---`},note:`Counted in 2/4, the deepest surdo sounds on 2 and a higher one on 1.`,source:`Wikipedia: Surdo`,url:`https://en.wikipedia.org/wiki/Surdo`},{id:`sambawaltz`,title:`Samba in 3/4`,genre:`Brazilian`,level:`Hard`,bpm:110,beats:3,sub:4,rows:{r:`x-xxx-xxx-xx`,k:`x--xx--xx--x`,p:`--x---x---x-`},note:``,source:`Common practice, written out for this app`,url:``,time:`3/4`},{id:`afrobeat`,title:`Afrobeat`,genre:`Caribbean & World`,level:`Hard`,bpm:105,beats:4,sub:4,rows:{h:`x-x-x-x-x-x-x-x-`,s:`----X--o-o--X--o`,k:`X-----X-X-----X-`,sh:`xxxxxxxxxxxxxxxx`},note:`Interlocking parts over a long groove.`,source:`Wikipedia: Afrobeat`,url:`https://en.wikipedia.org/wiki/Afrobeat`},{id:`gahu`,title:`Gahu bell timeline`,genre:`Caribbean & World`,level:`Hard`,bpm:100,beats:4,sub:4,rows:{al:`X---------------`,ah:`---x--x---x---x-`,k:`x---x---x---x---`},note:`A five-stroke West African timeline against four beats.`,source:`Common practice, written out for this app`,url:``},{id:`nine8`,title:`9/8 (2+2+2+3)`,genre:`Odd Meters`,level:`Hard`,bpm:220,beats:9,sub:1,rows:{h:`xxxxxxxxx`,k:`X---x----`,x:`--x---x--`},note:`BPM counts eighth notes.`,source:`Common practice, written out for this app`,url:``,time:`9/8`},{id:`eleven8`,title:`11/8 (3+3+3+2)`,genre:`Odd Meters`,level:`Hard`,bpm:230,beats:11,sub:1,rows:{h:`xxxxxxxxxxx`,k:`X--x--x--x-`,s:`--x--x--x--`},note:`BPM counts eighth notes.`,source:`Common practice, written out for this app`,url:``,time:`11/8`},{id:`fill5`,title:`Paradiddle between two drums`,genre:`Fills`,level:`Hard`,bpm:85,beats:4,sub:4,rows:{t3:`x-xx-x--x-xx-x--`,s:`-x--x-xx-x--x-xx`,st:`RLRRLRLLRLRRLRLL`},note:`Right hand on the floor tom, left on the snare.`,source:`Common practice, written out for this app`,url:``},{id:`fill6`,title:`Six-stroke fill`,genre:`Fills`,level:`Hard`,bpm:80,beats:4,sub:6,rows:{s:`-xxxx--xxxx--xxxx-------`,t3:`X-----X-----X-----------`,t1:`-----X-----X-----X------`,c:`------------------X-----`,k:`------------------X-----`,st:`RLLRRLRLLRRLRLLRRLR-----`},note:`Accents on the toms, doubles on the snare.`,source:`Common practice, written out for this app`,url:``},{id:`r13`,title:`13. Thirteen stroke roll`,genre:`Rudiments`,level:`Hard`,bpm:60,beats:4,sub:8,rows:{s:`xxxxxxxxxxxxX---xxxxxxxxxxxxX---`,st:`RRLLRRLLRRLLR---LLRRLLRRLLRRL---`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r14`,title:`14. Fifteen stroke roll`,genre:`Rudiments`,level:`Hard`,bpm:60,beats:4,sub:8,rows:{s:`xxxxxxxxxxxxxxX-xxxxxxxxxxxxxxX-`,st:`RRLLRRLLRRLLRRL-RRLLRRLLRRLLRRL-`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r15`,title:`15. Seventeen stroke roll`,genre:`Rudiments`,level:`Hard`,bpm:60,beats:4,sub:8,rows:{s:`xxxxxxxxxxxxxxxxX---------------`,st:`RRLLRRLLRRLLRRLLR---------------`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r25`,title:`25. Single flammed mill`,genre:`Rudiments`,level:`Hard`,bpm:70,beats:4,sub:4,rows:{s:`FxxxFxxxFxxxFxxx`,st:`RRLRLLRLRRLRLLRL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r26`,title:`26. Flam paradiddle-diddle`,genre:`Rudiments`,level:`Hard`,bpm:60,beats:4,sub:6,rows:{s:`FxxxxxFxxxxxFxxxxxFxxxxx`,st:`RLRRLLLRLLRRRLRRLLLRLLRR`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r27`,title:`27. Pataflafla`,genre:`Rudiments`,level:`Hard`,bpm:70,beats:4,sub:4,rows:{s:`FxxFFxxFFxxFFxxF`,st:`RLRLRLRLRLRLRLRL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r29`,title:`29. Inverted flam tap`,genre:`Rudiments`,level:`Hard`,bpm:75,beats:4,sub:4,rows:{s:`FxFxFxFxFxFxFxFx`,st:`RLLRRLLRRLLRRLLR`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r30`,title:`30. Flam drag`,genre:`Rudiments`,level:`Hard`,bpm:70,beats:4,sub:6,rows:{s:`F-xxx-F-xxx-F-xxx-F-xxx-`,st:`R-LLR-L-RRL-R-LLR-L-RRL-`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r35`,title:`35. Single dragadiddle`,genre:`Rudiments`,level:`Hard`,bpm:60,beats:4,sub:8,rows:{s:`xxx-x-x-xxx-x-x-xxx-x-x-xxx-x-x-`,st:`RRL-R-R-LLR-L-L-RRL-R-R-LLR-L-L-`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r36`,title:`36. Drag paradiddle #1`,genre:`Rudiments`,level:`Hard`,bpm:60,beats:4,sub:6,rows:{s:`X-DxxxX-DxxxX-DxxxX-Dxxx`,st:`R-RLRRL-LRLLR-RLRRL-LRLL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r37`,title:`37. Drag paradiddle #2`,genre:`Rudiments`,level:`Hard`,bpm:65,beats:4,sub:4,rows:{s:`X-D-DxxxX-D-Dxxx`,st:`R-R-RLRRL-L-LRLL`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r39`,title:`39. Double ratamacue`,genre:`Rudiments`,level:`Hard`,bpm:65,beats:4,sub:6,rows:{s:`D--DxxX-----D--DxxX-----`,st:`R--RLRL-----L--LRLR-----`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`r40`,title:`40. Triple ratamacue`,genre:`Rudiments`,level:`Hard`,bpm:65,beats:4,sub:6,rows:{s:`D--D--DxxX--D--D--DxxX--`,st:`R--R--RLRL--L--L--LRLR--`},note:``,source:`PAS International Drum Rudiments (names and order)`,url:`https://pas.org/resources/rudiments`},{id:`gm-funk-groove5`,title:`Sixteenth funk with ghosts (played)`,genre:`Funk & Soul`,level:`Hard`,bpm:84,beats:4,sub:4,rows:{s:`o---x--o-o--x--o`,k:`xx-x------x--x--`,h:`oxxoooxxoxxoxoxx`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-highlife`,title:`Highlife (played)`,genre:`Caribbean & World`,level:`Hard`,bpm:126,beats:4,sub:4,rows:{k:`X---x---x---x---`,r:`X-x-XX-xX-x-xX-x`,s:`xxoX--X-xx-x--X-`,p:`--x---x---x---x-`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-hiphop`,title:`Hip-hop with open hats (played)`,genre:`Hip-hop & Electronic`,level:`Hard`,bpm:90,beats:4,sub:4,rows:{p:`x-o-x---x---x-o-`,h:`xo--Xo--xx--xx--`,k:`x-xx-xx-------x-`,o:`--X---X---X---X-`,s:`----X-------X---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-jazz-funk`,title:`Jazz-funk (played)`,genre:`Jazz`,level:`Hard`,bpm:116,beats:4,sub:4,rows:{k:`x--o----o--o----`,r:`X-xxx-xxx-xxx-xx`,s:`-oo-xo-o-oo-xo-x`,p:`--x---X---X---X-`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-latin-brazilian-frevo`,title:`Frevo (played)`,genre:`Brazilian`,level:`Hard`,bpm:133,beats:4,sub:4,rows:{rs:`X--XX-X--X------`,k:`oo--o---o---oo--`,s:`-ox--o-ox-xxXxox`,p:`--x-o-x---x---x-`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-latin-brazilian-maracatu`,title:`Maracatu (played)`,genre:`Brazilian`,level:`Hard`,bpm:96,beats:4,sub:4,rows:{x:`x-----x---------`,k:`x---o-o--o---o-o`,s:`ooooxo-oxxooxxoo`,p:`--x---x---x---x-`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-latin-brazilian-samba`,title:`Samba on the snare (played)`,genre:`Brazilian`,level:`Hard`,bpm:89,beats:4,sub:4,rows:{s:`xxxx-oXoxoxx-xox`,k:`o--oo--oo--oo--o`,p:`--o---x---o---x-`,t3:`----x-------x---`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-latin-brazilian-songo`,title:`Songo (played)`,genre:`Afro-Cuban`,level:`Hard`,bpm:120,beats:4,sub:4,rows:{p:`x-x-x-x-x-x-x-x-`,k:`X--x--x-X--x--x-`,b:`X---------------`,s:`--Xo-X-X-Xx--x--`,r:`----X-x-X---X---`,t1:`---------------X`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-latin-samba`,title:`Samba on the ride (played)`,genre:`Brazilian`,level:`Hard`,bpm:116,beats:4,sub:4,rows:{r:`xxx-xox-xox-xxx-`,p:`o-x-o-x-o-x-o-x-`,s:`o--oo--oo--oo--o`,k:`o--oo--oo--oo--o`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-neworleans-funk`,title:`New Orleans funk (played)`,genre:`New Orleans`,level:`Hard`,bpm:90,beats:4,sub:4,rows:{k:`X--ox--ox--ox--o`,rs:`X-----X---X-----`,s:`-oxXxx-ooX-o-xox`,p:`--o---o---o---o-`,t3:`------------X-X-`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`,swing:58},{id:`gm-neworleans-shuffle`,title:`New Orleans shuffle (played)`,genre:`New Orleans`,level:`Hard`,bpm:104,beats:4,sub:4,rows:{s:`ooXoooXooxXxooXx`,k:`xo-o--xoo--o--x-`,p:`--x---x---x---x-`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`},{id:`gm-rock-prog`,title:`Progressive rock in 5/4 (played)`,genre:`Odd Meters`,level:`Hard`,bpm:110,beats:5,sub:4,rows:{s:`o--------o-o----o--o`,p:`x---x---x---x---x---`,k:`x--x------x---------`,r:`x-ox-x-ox-x-ox-x-ox-`,rs:`-----x---------X----`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`,time:`5/4`},{id:`gm-rock-shuffle`,title:`Snare shuffle (played)`,genre:`Blues & Shuffle`,level:`Hard`,bpm:85,beats:4,sub:4,rows:{p:`o-x-o-x-x-x-x-x-`,k:`x---xo--x---xo--`,s:`ooxoooxxooxoooxo`,o:`-o---o---o---o--`},note:`One bar from a drummer's recording, moved to the grid.`,source:`Groove MIDI Dataset (Google, CC BY 4.0)`,url:`https://magenta.tensorflow.org/datasets/groove`,swing:59}],ci=new Map(si.map(e=>[e.id,e])),li=[`Coordination`,`Rock & Pop`,`Blues & Shuffle`,`Jazz`,`Brushes`,`Funk & Soul`,`Hip-hop & Electronic`,`Metal & Punk`,`Reggae & Ska`,`Country & Folk`,`Afro-Cuban`,`Brazilian`,`Caribbean & World`,`Odd Meters`,`Fills`,`Rudiments`,`New Orleans`],ui=[{id:`music-theory`,title:`General theory`,text:$r},{id:`guitar`,title:`Guitar`,text:ei},{id:`trumpet`,title:`Trumpet`,text:ti},{id:`piano`,title:`Piano`,text:ni},{id:`drums`,title:`Drums`,text:ri}],di=[`guitar`,`piano`];function fi(e){let t=(e??``).trim().split(/\s+/).filter(Boolean);return t.length?t:di}var pi=[`major`,`minor`,`diminished`,`augmented`,`maj7`,`7`,`m7`,`m7b5`,`dim7`],mi=e=>({type:`p`,text:`(Unknown diagram: ${e})`});function hi(e){let t=/^\{\{(chords?|scale|notes|circle|triads|voicings|arpeggio|scalemap|pattern):(.*)\}\}$/.exec(e.trim());if(!t)return null;let n=t[1],r=t[2].split(`|`).map(e=>e.trim()),i=r[0];if(n===`circle`)return{type:`circle`,description:r[1]||``};if(n===`pattern`){let t=ci.get(i);return t?{type:`pattern`,pattern:t,label:t.title,instruments:[`drums`],description:r[1]||``}:mi(e.trim())}if(n===`arpeggio`||n===`scalemap`){let t=i.split(/\s+/),a=t.length>1&&/^[A-G][#b]?$/.test(t[0])?rr(t.shift()):0,o=t.pop();if(!pi.includes(o))return mi(e.trim());let s=r[1]||``;if(n===`arpeggio`)return{type:`arpeggio`,chord:o,root:a,label:`${o} arpeggio`,instruments:[`guitar`],description:s};let c=t.join(` `);return ii[c]?{type:`scalemap`,scale:c,chord:o,root:a,label:`${c} + ${o}`,instruments:[`guitar`],description:s}:mi(e.trim())}if(n===`triads`||n===`voicings`){let[t,n=`close`]=i.split(/\s+/),a=(r[1]??``).split(/\s+/).filter(Boolean).map(Number),o=[`maj7`,`7`,`m7`,`m7b5`,`dim7`].includes(t)?4:3;return pi.includes(t)&&[`close`,`drop2`,`drop3`].includes(n)&&a.length===o&&a.every(e=>e>=1&&e<=6)&&a.every((e,t)=>t===0||e<a[t-1])?{type:`voicings`,chord:t,voicing:n,strings:a,label:`${n===`close`?``:`${n.replace(`drop`,`drop `)} · `}strings ${a.join(`–`)}`,instruments:[`guitar`],description:r[2]||``}:mi(e.trim())}let a=fi(r[1]),o=r[2]||``;if(n.startsWith(`chord`))return{type:`shapes`,items:i.split(/\s+/).filter(Boolean).map(e=>({name:e})),instruments:a,description:o};let s=n===`scale`?ai(i):oi(i);return s?{type:`pitches`,label:n===`scale`?i:s.names.join(` `),pcs:s.pcs,instruments:a,description:o}:mi(e.trim())}function gi(e){let t=/^(Example|Exercise)(?:\s*\d*)?:\s*(.*)$/s.exec(e);return t?{type:`callout`,label:t[1],text:t[2]}:{type:`p`,text:e}}function _i(e){let t=[],n=[],r=null,i=()=>{n.length&&t.push(gi(n.join(` `))),n=[]},a=()=>{r&&t.push(r),r=null};for(let o of e){let e=o.replace(/\s+$/,``);if(!e.trim()){i(),a();continue}if(e.startsWith(`### `)){i(),a(),t.push({type:`h3`,text:e.slice(4).trim()});continue}let s=hi(e);if(s){i(),a(),t.push(s);continue}let c=/^(\s*)- (.*)$/.exec(e),l=/^(\s*)\d+\. (.*)$/.exec(e);if(c||l){i();let e=c??l,t=c?`ul`:`ol`,n=e[1].length>=2;if((!r||r.type!==t)&&(a(),r={type:t,items:[]}),n&&r.items.length){let t=r.items[r.items.length-1];t.children=[...t.children??[],e[2]]}else r.items.push({text:e[2],children:[]});continue}a(),n.push(e.trim())}return i(),a(),t}function vi({id:e,title:t,text:n}){let r=n.split(`
`),i=[],a=null,o=[];for(let e of r)if(!e.startsWith(`# `)){if(e.startsWith(`## `)){a={title:e.slice(3).trim(),group:`Other`,lines:[]},i.push(a);continue}if(a&&a.lines.every(e=>!e.trim())&&e.startsWith(`@group `)){a.group=e.slice(7).trim();continue}(a?a.lines:o).push(e)}return{id:e,title:t,intro:_i(o),topics:i.map(e=>({title:e.title,group:e.group,blocks:_i(e.lines)}))}}var yi=ui.map(vi);function bi(e){let t=[],n=/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g,r=0,i;for(;(i=n.exec(e))!==null;){i.index>r&&t.push({kind:`text`,text:e.slice(r,i.index)});let n=i[0];if(n.startsWith(`**`))t.push({kind:`bold`,text:n.slice(2,-2)});else if(n.startsWith("`"))t.push({kind:`code`,text:n.slice(1,-1)});else{let e=/^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(n);t.push({kind:`link`,text:e[1],href:e[2]})}r=i.index+n.length}return r<e.length&&t.push({kind:`text`,text:e.slice(r)}),t}function xi(e){return[e.title,...e.blocks.flatMap(e=>e.items?e.items.flatMap(e=>[e.text,...e.children??[]]):e.type===`shapes`?[...e.items.map(e=>e.name),e.description??``]:e.type===`pitches`||[`voicings`,`arpeggio`,`scalemap`,`pattern`].includes(e.type)?[e.label,e.description??``]:[e.text??``])].join(` `).toLowerCase()}var Si={"":[0,4,7],maj:[0,4,7],m:[0,3,7],aug:[0,4,8],dim:[0,3,6],o:[0,3,6,9],ø:[0,3,6,10],m7b5:[0,3,6,10],5:[0,7],sus4:[0,5,7],add9:[0,4,7,2],6:[0,4,7,9],m6:[0,3,7,9],7:[0,4,7,10],maj7:[0,4,7,11],m7:[0,3,7,10],"7#9":[0,4,7,10,3],"7alt":[0,4,6,10,1,8],"7b9":[0,4,7,10,1],9:[0,4,7,10,2],m9:[0,3,7,10,2],maj9:[0,4,7,11,2],11:[0,4,7,10,2,5],13:[0,4,7,10,2,9]},Ci={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function wi(e){let t=/^([A-G])([#b]?)(.*)$/.exec(e.trim());if(!t)return null;let n=(Ci[t[1]]+(t[2]===`#`?1:t[2]===`b`?-1:0)+12)%12,r=t[3];return(r===`M`||r===`Δ`)&&(r=``),(r===`M7`||r===`Δ7`)&&(r=`maj7`),(r===`min`||r===`-`)&&(r=`m`),(r===`o`||r===`°`||r===`dim`)&&(r=`dim`),(r===`o7`||r===`°7`||r===`dim7`)&&(r=`o`),(r===`Ø`||r===`ø7`||r===`Ø7`)&&(r=`ø`),(r===`mb5`||r===`m7♭5`||r===`m7-5`)&&(r=`m7b5`),r in Si?{root:n,quality:r,name:e.trim()}:null}function Ti(e){return Si[e.quality].map(t=>(e.root+t)%12)}var Ei=(()=>{let e=[];for(let t=1;t<64;t+=1){let n=[];for(let e=0;e<6;e+=1)t&1<<e&&n.push(e);n.length>=3&&e.push(n)}return e})();function Di(e,t,n,r=200){let i=new Set(e),a=[...t],o=new Map;for(let e of Ei){let t=e.map(e=>{let t=[];for(let n=0;n<=12;n+=1){let r=P(fe(e,n))%12;i.has(r)&&t.push(n)}return t});if(t.some(e=>e.length===0))continue;let r=e[e.length-1]-e[0]+1-e.length,s=6-e.length,c=[],l=i=>{if(i===e.length){let t=c.filter(e=>e>0),i=t.length?Math.max(...t)-Math.min(...t):0;if(i>4)return;let l=e.map((e,t)=>({string:e,fret:c[t],note:fe(e,c[t])})),u=new Set(l.map(e=>P(e.note)%12));if(!a.every(e=>u.has(e))||P(l.reduce((e,t)=>P(t.note)<P(e.note)?t:e).note)%12!==n)return;let d=l.map(e=>`${e.string}:${e.fret}`).join(` `),f=i*2+r*3+s*1.5+c.reduce((e,t)=>e+t,0)/10;(!o.has(d)||o.get(d).cost>f)&&o.set(d,{cost:f,positions:l});return}for(let e of t[i])c[i]=e,l(i+1)};l(0)}return[...o.values()].sort((e,t)=>e.cost-t.cost).slice(0,r).map(e=>e.positions)}function Oi(e,t){let n=[...new Set(e)],r=48+(t+12)%12,i=[r];return n.forEach(e=>{if(e===t)return;let n=r+(e-t+12)%12;for(;n<=i[i.length-1];)n+=12;i.push(n)}),i}function ki(e,t=null){let n=Ti(e),r=new Set(n);return t!==null&&r.add(t),Di(r,new Set(r),t??e.root,500)}function Ai(e,t=null){return Oi(Ti(e),t??e.root)}var ji=()=>{},Mi=[`root position`,`1st inversion`,`2nd inversion`,`3rd inversion`,`4th inversion`],Ni=48,Pi=83;function Fi(e){return M[(e%12+12)%12]}function Ii({name:e,instruments:t}){let[n,r]=e.split(`/`),i=wi(n);if(!i)return(0,x.jsxs)(`p`,{className:`text-sm text-rose-300`,children:[`Unknown chord: `,e]});let a=Ti(i),o=r?rr(r):null,s=o!==null&&!a.includes(o),[c,l]=(0,b.useState)(0),[u,d]=(0,b.useState)(()=>o!==null&&a.includes(o)?a.indexOf(o):0),f=s?o:a[u%a.length],p=!s&&a.length>1,m=Mi[u]??`inversion ${u}`,h=t.includes(`guitar`)?ki(i,f):[],g=h.length?h[c%h.length]:[],_=t.includes(`piano`)?Ai(i,f):[];return(0,x.jsxs)(`figure`,{className:`glass-inset p-3`,children:[(0,x.jsxs)(`div`,{className:`mb-2 flex flex-wrap items-center justify-between gap-2`,children:[(0,x.jsxs)(`figcaption`,{className:`text-sm font-semibold text-white`,children:[e,(0,x.jsxs)(`span`,{className:`ml-2 text-xs font-normal text-slate-400`,children:[`bass `,Fi(f),s?``:` · ${m}`]})]}),(0,x.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[p&&(0,x.jsx)(`button`,{type:`button`,onClick:()=>{d(e=>(e+1)%a.length),l(0)},className:`glass-btn px-3 py-1.5 text-xs font-semibold text-slate-100`,children:`Next inversion`}),t.includes(`guitar`)&&h.length>1&&(0,x.jsxs)(`button`,{type:`button`,onClick:()=>l(e=>e+1),className:`glass-btn px-3 py-1.5 text-xs font-semibold text-slate-100`,children:[`Next shape (`,c%h.length+1,`/`,h.length,`)`]})]})]}),t.includes(`guitar`)&&(g.length?(0,x.jsx)(`div`,{className:`overflow-x-auto overscroll-x-contain`,children:(0,x.jsx)(Ge,{rootPosition:null,selectedNotes:g,answerState:`idle`,onToggle:ji,revealNames:!0,boxPositions:[],validPositions:[],highlightedPosition:null,requiredString:`any`,requiredStrings:[],scalePitchClasses:[],displayScaleDegrees:!1,scaleType:`major`})}):(0,x.jsx)(`p`,{className:`text-xs text-slate-400`,children:`No guitar shape found for this bass within four frets.`})),t.includes(`piano`)&&(0,x.jsx)(`div`,{className:`mt-3`,children:(0,x.jsx)(Sr,{highlightedKeys:new Set(_.map(String)),selectedKeys:new Set(_.map(String)),missedKeys:new Set,answerState:`idle`,onToggle:ji,revealNames:!0,focusMidi:null,resetKey:`${e}-${f}`})})]})}function Li({items:e,instruments:t}){return(0,x.jsx)(`div`,{className:`mt-4 space-y-4`,children:e.map((e,n)=>(0,x.jsx)(Ii,{name:e.name,instruments:t},`${n}-${e.name}`))})}function Ri({label:e,pcs:t,instruments:n}){let r=new Set(t),i=[];for(let e=Ni;e<=Pi;e+=1)r.has(e%12)&&i.push(e);let a=[];for(let e=0;e<6;e+=1)for(let t=0;t<=12;t+=1){let n=fe(e,t);r.has(P(n)%12)&&a.push({string:e,fret:t,note:n})}return(0,x.jsxs)(`figure`,{className:`glass-inset p-3`,children:[(0,x.jsxs)(`figcaption`,{className:`mb-2 text-sm font-semibold text-white`,children:[e,(0,x.jsx)(`span`,{className:`ml-2 text-xs font-normal text-slate-400`,children:t.map(Fi).join(` `)})]}),n.includes(`guitar`)&&(0,x.jsx)(`div`,{className:`overflow-x-auto overscroll-x-contain`,children:(0,x.jsx)(Ge,{rootPosition:null,selectedNotes:a,answerState:`idle`,onToggle:ji,revealNames:!1,boxPositions:[],validPositions:[],highlightedPosition:null,requiredString:`any`,requiredStrings:[],scalePitchClasses:[],displayScaleDegrees:!1,scaleType:`major`})}),n.includes(`piano`)&&(0,x.jsx)(`div`,{className:`mt-3`,children:(0,x.jsx)(Sr,{highlightedKeys:new Set(i.map(String)),selectedKeys:new Set,missedKeys:new Set,answerState:`idle`,onToggle:ji,revealNames:!1,focusMidi:null,resetKey:e})})]})}var zi=[`C`,`G`,`D`,`A`,`E`,`B`,`F♯ / G♭`,`C♯ / D♭`,`A♭`,`E♭`,`B♭`,`F`],Bi=[`a`,`e`,`b`,`f♯`,`c♯`,`g♯`,`d♯ / e♭`,`b♭`,`f`,`c`,`g`,`d`],Vi=[`0`,`1♯`,`2♯`,`3♯`,`4♯`,`5♯`,`6`,`7♯`,`4♭`,`3♭`,`2♭`,`1♭`],Hi=340,Ui=Hi/2,Wi=128,Gi=80;function Ki(e,t){let n=(e*30-90)*(Math.PI/180);return{x:Ui+t*Math.cos(n),y:Ui+t*Math.sin(n)}}function qi(){return(0,x.jsxs)(`figure`,{className:`glass-inset p-3`,children:[(0,x.jsxs)(`figcaption`,{className:`mb-2 text-sm font-semibold text-white`,children:[`The circle of fifths`,(0,x.jsx)(`span`,{className:`ml-2 text-xs font-normal text-slate-400`,children:`clockwise = up a fifth`})]}),(0,x.jsxs)(`svg`,{viewBox:`0 0 ${Hi} ${Hi}`,role:`img`,"aria-label":`Circle of fifths with major keys outside and relative minors inside`,className:`mx-auto w-full max-w-[340px]`,children:[(0,x.jsx)(`circle`,{cx:Ui,cy:Ui,r:150,fill:`none`,stroke:`rgba(255,255,255,0.12)`,strokeWidth:`1`}),(0,x.jsx)(`circle`,{cx:Ui,cy:Ui,r:56,fill:`none`,stroke:`rgba(255,255,255,0.08)`,strokeWidth:`1`}),zi.map((e,t)=>{let n=Ki(t,Wi),r=Ki(t,Gi),i=Ki(t,150),a=t===0;return(0,x.jsxs)(`g`,{children:[(0,x.jsx)(`line`,{x1:Ki(t,56).x,y1:Ki(t,56).y,x2:Ki(t,150).x,y2:Ki(t,150).y,stroke:`rgba(255,255,255,0.06)`}),(0,x.jsx)(`text`,{x:n.x,y:n.y,textAnchor:`middle`,dominantBaseline:`middle`,style:{fill:a?`var(--accent)`:`#f8fafc`},fontSize:`16`,fontWeight:`700`,children:e}),(0,x.jsx)(`text`,{x:r.x,y:r.y,textAnchor:`middle`,dominantBaseline:`middle`,fill:`#cbd5e1`,fontSize:`12`,children:Bi[t]}),(0,x.jsx)(`text`,{x:i.x,y:i.y,textAnchor:`middle`,dominantBaseline:`middle`,fill:`#94a3b8`,fontSize:`10`,children:Vi[t]})]},e)})]}),(0,x.jsx)(`p`,{className:`mt-3 text-xs leading-relaxed text-slate-400`,children:`The small numbers are each key's signature. Sharps grow clockwise from C; flats grow counterclockwise.`})]})}var Ji=()=>{},Yi=15,Xi={major:{intervals:[0,4,7],degrees:[`R`,`3`,`5`],name:`major`,symbol:``},minor:{intervals:[0,3,7],degrees:[`R`,`♭3`,`5`],name:`minor`,symbol:`m`},diminished:{intervals:[0,3,6],degrees:[`R`,`♭3`,`♭5`],name:`diminished`,symbol:`°`},augmented:{intervals:[0,4,8],degrees:[`R`,`3`,`♯5`],name:`augmented`,symbol:`+`},maj7:{intervals:[0,4,7,11],degrees:[`R`,`3`,`5`,`7`],name:`maj7`,symbol:`maj7`},7:{intervals:[0,4,7,10],degrees:[`R`,`3`,`5`,`♭7`],name:`7`,symbol:`7`},m7:{intervals:[0,3,7,10],degrees:[`R`,`♭3`,`5`,`♭7`],name:`m7`,symbol:`m7`},m7b5:{intervals:[0,3,6,10],degrees:[`R`,`♭3`,`♭5`,`♭7`],name:`m7♭5`,symbol:`m7♭5`},dim7:{intervals:[0,3,6,9],degrees:[`R`,`♭3`,`♭5`,`°7`],name:`dim7`,symbol:`°7`}},Zi={close:{label:`close`,order:(e,t)=>Array.from({length:t},(n,r)=>(e+r)%t)},drop2:{label:`drop 2`,order:e=>[e,(e+2)%4,(e+3)%4,(e+1)%4]},drop3:{label:`drop 3`,order:e=>[e,(e+3)%4,(e+1)%4,(e+2)%4]}},Qi=[{className:`bg-cyan-400 text-slate-950`,swatch:`bg-cyan-400`},{className:`bg-amber-300 text-slate-950`,swatch:`bg-amber-300`},{className:`bg-fuchsia-300 text-slate-950`,swatch:`bg-fuchsia-300`},{className:`bg-emerald-300 text-slate-950`,swatch:`bg-emerald-300`}],$i=[`Root position`,`1st inversion`,`2nd inversion`,`3rd inversion`],ea=`ring-2 ring-white ring-offset-1 ring-offset-black/60`,ta=`bg-slate-500 text-white ring-1 ring-slate-300/60`,na=[`R`,`♭2`,`2`,`♭3`,`3`,`4`,`♯4`,`5`,`♭6`,`6`,`♭7`,`7`];function V(e,t,n,r){let{intervals:i}=Xi[t],a=i.length,o=r.map(e=>e-1),s=o.map(e=>P(fe(e,0))),c=(e,t)=>((t-e)%12+12)%12||12,l=[];for(let t=0;t<a;t+=1){let r=Zi[n].order(t,a),u=r.map(t=>(e+i[t])%12);for(let e=0;e<=Yi;e+=1){let n=[s[0]+e];if(n[0]%12!==u[0])continue;for(let e=1;e<u.length;e+=1)n.push(n[e-1]+c(u[e-1],u[e]));let i=n.map((e,t)=>e-s[t]);i.some(e=>e<0||e>Yi)||l.push({inversion:t,positions:i.map((e,t)=>({string:o[t],fret:e,tone:r[t]}))})}}return l}function H({title:e,subtitle:t,root:n,onRoot:r,showNotes:i,onToggleNotes:a}){return(0,x.jsxs)(`div`,{className:`mb-2 flex flex-wrap items-center justify-between gap-2`,children:[(0,x.jsxs)(`figcaption`,{className:`text-sm font-semibold text-white`,children:[e,t&&(0,x.jsx)(`span`,{className:`ml-2 text-xs font-normal text-slate-400`,children:t})]}),(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,x.jsxs)(`label`,{className:`flex items-center gap-1.5 text-xs text-slate-400`,children:[`Root`,(0,x.jsx)(`select`,{value:n,onChange:e=>r(Number(e.target.value)),className:`field px-2 py-1.5 text-xs`,children:M.map((e,t)=>(0,x.jsx)(`option`,{value:t,children:e},e))})]}),(0,x.jsx)(`button`,{type:`button`,onClick:a,className:`glass-btn px-3 py-1.5 text-xs font-semibold text-slate-100`,children:i?`Show degrees`:`Show notes`})]})]})}function ra({items:e,root:t=!0}){return(0,x.jsxs)(`div`,{className:`mt-2 flex flex-wrap gap-3 text-xs text-slate-300`,children:[e.map(e=>(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5`,children:[(0,x.jsx)(`span`,{className:`h-3 w-3 rounded-full ${e.swatch}`,"aria-hidden":`true`}),e.label]},e.label)),t&&(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5`,children:[(0,x.jsx)(`span`,{className:`h-3 w-3 rounded-full bg-slate-500 ${ea}`,"aria-hidden":`true`}),`ring = root`]})]})}function ia({markers:e,focusStrings:t=[]}){return(0,x.jsx)(`div`,{className:`overflow-x-auto overscroll-x-contain`,children:(0,x.jsx)(Ge,{rootPosition:null,selectedNotes:[],customMarkers:e,answerState:`idle`,onToggle:Ji,revealNames:!0,requiredStrings:t})})}var aa=(e,t)=>M[(e+t)%12];function oa({type:e,voicing:t=`close`,strings:n}){let[r,i]=(0,b.useState)(0),[a,o]=(0,b.useState)(!1),{intervals:s,degrees:c,name:l}=Xi[e],u=(0,b.useMemo)(()=>{let i=new Map;return V(r,e,t,n).forEach(({inversion:e,positions:t})=>{t.forEach(({string:t,fret:n,tone:o})=>{i.set(`${t}-${n}`,{label:a?aa(r,s[o]):c[o],className:`${Qi[e].className} ${o===0?ea:``}`})})}),i},[r,e,t,n,a,s,c]),d=$i.slice(0,s.length).map((e,t)=>({label:e,swatch:Qi[t].swatch}));return(0,x.jsxs)(`figure`,{className:`glass-inset p-3`,children:[(0,x.jsx)(H,{title:`${M[r]} ${l}`,subtitle:`${t===`close`?``:`${Zi[t].label} · `}strings ${n.join(`–`)}`,root:r,onRoot:i,showNotes:a,onToggleNotes:()=>o(e=>!e)}),(0,x.jsx)(ia,{markers:u,focusStrings:n.map(e=>e-1)}),(0,x.jsx)(ra,{items:d})]})}function sa({type:e,initialRoot:t=0}){let[n,r]=(0,b.useState)(t),[i,a]=(0,b.useState)(!1),{intervals:o,degrees:s,name:c}=Xi[e],l=(0,b.useMemo)(()=>{let e=new Map;return N.forEach((t,r)=>{for(let t=0;t<=Yi;t+=1){let a=P(fe(r,t))%12,c=o.findIndex(e=>(n+e)%12===a);c<0||e.set(`${r}-${t}`,{label:i?aa(n,o[c]):s[c],className:`${Qi[c].className} ${c===0?ea:``}`})}}),e},[n,i,o,s]);return(0,x.jsxs)(`figure`,{className:`glass-inset p-3`,children:[(0,x.jsx)(H,{title:`${M[n]} ${c} arpeggio`,root:n,onRoot:r,showNotes:i,onToggleNotes:()=>a(e=>!e)}),(0,x.jsx)(ia,{markers:l}),(0,x.jsx)(ra,{items:s.map((e,t)=>({label:e,swatch:Qi[t].swatch})),root:!1})]})}function ca({scale:e,chord:t,initialRoot:n=0}){let[r,i]=(0,b.useState)(n),[a,o]=(0,b.useState)(!1),{intervals:s,degrees:c,symbol:l}=Xi[t],u=ii[e],d=(0,b.useMemo)(()=>{let e=new Map;return N.forEach((t,n)=>{for(let t=0;t<=Yi;t+=1){let i=P(fe(n,t))%12,o=(i-r+12)%12;if(!u.includes(o))continue;let l=s.indexOf(o);e.set(`${n}-${t}`,{label:a?M[i]:l>=0?c[l]:na[o],className:l>=0?`${Qi[l].className} ${l===0?ea:``}`:ta})}}),e},[r,a,u,s,c]),f=[...c.map((e,t)=>({label:`chord ${e}`,swatch:Qi[t].swatch})),{label:`other scale notes`,swatch:`bg-slate-500 ring-1 ring-slate-300/60`}];return(0,x.jsxs)(`figure`,{className:`glass-inset p-3`,children:[(0,x.jsx)(H,{title:`${M[r]} ${e}`,subtitle:`chord tones of ${M[r]}${l}`,root:r,onRoot:i,showNotes:a,onToggleNotes:()=>o(e=>!e)}),(0,x.jsx)(ia,{markers:d}),(0,x.jsx)(ra,{items:f,root:!1})]})}var la=e=>Math.max(20,Math.min(300,Math.round(e)));function ua({bpm:e,onChange:t}){let n=(0,b.useRef)([]),r=()=>{let e=performance.now(),r=n.current[n.current.length-1];n.current=r!==void 0&&e-r>2500?[e]:[...n.current,e].slice(-5),n.current.length>1&&t(la(6e4/((e-n.current[0])/(n.current.length-1))))},i=`glass-btn px-3 py-2 text-sm font-semibold text-slate-100`;return(0,x.jsxs)(`div`,{className:`space-y-2`,children:[(0,x.jsxs)(`div`,{className:`flex items-center justify-center gap-2`,children:[(0,x.jsx)(`button`,{type:`button`,className:i,onClick:()=>t(la(e-5)),children:`−5`}),(0,x.jsx)(`button`,{type:`button`,className:i,onClick:()=>t(la(e-1)),children:`−1`}),(0,x.jsxs)(`p`,{className:`w-24 text-center text-2xl font-bold text-white`,children:[e,(0,x.jsx)(`span`,{className:`ml-1 text-xs font-normal text-slate-400`,children:`BPM`})]}),(0,x.jsx)(`button`,{type:`button`,className:i,onClick:()=>t(la(e+1)),children:`+1`}),(0,x.jsx)(`button`,{type:`button`,className:i,onClick:()=>t(la(e+5)),children:`+5`})]}),(0,x.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,x.jsx)(`input`,{type:`range`,min:20,max:300,value:e,onChange:e=>t(Number(e.target.value)),"aria-label":`Tempo in BPM`,className:`min-w-0 flex-1 accent-[var(--accent)]`}),(0,x.jsx)(`button`,{type:`button`,className:i,onClick:r,children:`Tap`})]})]})}var da=`/InstrumentLearner/samples/drums/`,fa={st:`Sticking`,c:`Crash`,ch:`China`,spl:`Splash`,r:`Ride`,b:`Ride bell`,br:`Ride (brush)`,h:`Hi-hat`,hq:`Hat 3/4 closed`,hh:`Hat half open`,o:`Hat open`,p:`Hat pedal`,sp:`Hat foot splash`,eh:`Electronic hat`,t1:`High tom`,t2:`Mid tom`,t3:`Floor tom`,bs:`Brush sweep`,bt:`Brush tap`,bf:`Brush flutter`,s:`Snare`,rs:`Rimshot`,x:`Cross-stick`,so:`Snare, wires off`,es:`Electronic snare`,cp:`Clap`,cl:`Claves`,cb:`Cowbell`,ah:`Agogô high`,al:`Agogô low`,wh:`Woodblock high`,wl:`Woodblock low`,tri:`Triangle`,trm:`Triangle muted`,sh:`Shaker`,ta:`Tambourine`,ca:`Cabasa`,gu:`Güiro long`,gus:`Güiro short`,com:`Conga heel, slap`,coh:`Conga open`,col:`Tumba`,bh1:`Bongo high`,bl1:`Bongo low`,tih:`Timbale high`,til:`Timbale low`,cjs:`Cajón slap`,cjk:`Cajón bass`,dj:`Djembe`,mk:`Surdo`,k:`Kick`,kf:`Kick feathered`,e8:`808 kick`},pa=Object.keys(fa),ma={h:.5,hq:.5,hh:.5,o:.45,p:.5,sp:.5,r:.5,b:.55,br:.6,c:.6,ch:.5,kf:.6,bs:.6,bt:.8,bf:.5,sh:.4,eh:.4,tri:.35,trm:.35,gu:.4,gus:.4,cl:.6,cb:.45,wh:.5},ha={o:.28,x:.65,X:1,F:.9,D:.9,Z:.7},ga=new Set([`o`,`hh`,`sp`]),_a=new Set([`h`,`hq`,`p`,`o`,`hh`,`sp`]),va=null,ya=null,ba=new Map,xa=new Map,Sa=null;function Ca(){if(!va){va=new(window.AudioContext||window.webkitAudioContext);let e=va.createDynamicsCompressor();e.threshold.value=-8,e.ratio.value=8,ya=va.createGain(),ya.gain.value=.9,ya.connect(e),e.connect(va.destination)}return va}var wa=e=>e===`t2`?`t1`:e;function Ta(e){if(!ba.has(e)){let t=fetch(`${da}${e}.flac`).then(t=>{if(!t.ok)throw Error(`Missing sample ${e}`);return t.arrayBuffer()}).then(e=>Ca().decodeAudioData(e)).then(t=>xa.set(e,t));t.catch(()=>ba.delete(e)),ba.set(e,t)}return ba.get(e)}function Ea(e){let t=Object.keys(e.rows).filter(e=>e!==`st`).map(wa);return t.includes(`s`)&&t.push(`g`,`z`),Promise.all(t.map(Ta))}function Da(e,t,n){let r=xa.get(wa(e));if(!r)return;let i=va.createBufferSource();i.buffer=r,e===`t2`&&(i.playbackRate.value=.82);let a=va.createGain();a.gain.value=n*(ma[e]??1),i.connect(a),a.connect(ya),i.start(t),_a.has(e)&&(Sa?.gain.setTargetAtTime(0,t,.012),Sa=ga.has(e)?a:null)}function Oa(e,t,n){if(t!==`-`){if(e===`s`){if(t===`o`){Da(`g`,n,.24);return}if(t===`Z`){Da(`z`,n,.7);return}t===`F`&&Da(`g`,n-.028,.26),t===`D`&&(Da(`g`,n-.075,.22),Da(`g`,n-.04,.25))}Da(e,n,ha[t])}}function ka(e,t){let n=va.createOscillator(),r=va.createGain();n.type=`square`,n.frequency.value={accent:1900,beat:1300,sub:950}[e],r.gain.setValueAtTime({accent:.34,beat:.24,sub:.1}[e],t),r.gain.exponentialRampToValueAtTime(1e-4,t+.045),n.connect(r),r.connect(ya),n.start(t),n.stop(t+.05)}var Aa=null;function ja({play:e,onStep:t,onStop:n}){Aa?.();let r=Ca();r.resume();let i=0,a=r.currentTime+.15,o=[],s=0,c=()=>{let t=document.hidden?1.6:.14;for(a<r.currentTime&&(a=r.currentTime+.05);a<r.currentTime+t;){let t=e(i,a);o.push({step:i,time:a}),a+=t,i+=1}},l=()=>{let e=null;for(;o.length&&o[0].time<=r.currentTime;)e=o.shift();e&&t?.(e.step),s=requestAnimationFrame(l)},u=setInterval(c,25);c(),s=requestAnimationFrame(l);let d=()=>{clearInterval(u),cancelAnimationFrame(s),o=[],Aa===d&&(Aa=null),n?.()};return Aa=d,d}function Ma(e,t,n,r=50){let i=60/t/n;return r===50||n%2?i:i*2*(e%2==0?r/100:1-r/100)}var Na={F:`ƒ`,D:`d`,Z:`z`},Pa={"-":``,o:`bg-[color-mix(in_srgb,var(--accent)_28%,transparent)]`,x:`bg-[color-mix(in_srgb,var(--accent)_75%,transparent)]`,X:`bg-white`,F:`bg-amber-200 text-slate-950`,D:`bg-amber-200 text-slate-950`,Z:`bg-amber-200 text-slate-950`};function Fa(e,t){let n=e%t;return n===0?String(e/t+1):t===2?`&`:t===3?[``,`&`,`a`][n]:t===4?[``,`e`,`&`,`a`][n]:``}function Ia({pattern:e,compact:t=!1}){let[n,r]=(0,b.useState)(e.bpm),[i,a]=(0,b.useState)(e.swing??50),[o,s]=(0,b.useState)(!1),[c,l]=(0,b.useState)(()=>new Set),[u,d]=(0,b.useState)(!1),[f,p]=(0,b.useState)(``),[m,h]=(0,b.useState)(-1),g=(0,b.useRef)({bpm:n,swing:i,click:o,muted:c}),_=(0,b.useRef)(null),v=(0,b.useRef)(0);(0,b.useEffect)(()=>{g.current={bpm:n,swing:i,click:o,muted:c}}),(0,b.useEffect)(()=>()=>{v.current+=1,_.current?.()},[]);let{beats:y,sub:S,rows:C}=e,w=y*S,T=Object.keys(C).sort((e,t)=>pa.indexOf(e)-pa.indexOf(t)),E=S===2||S===4,D=Object.values(C).some(e=>/[FDZ]/.test(e)),O=async()=>{v.current+=1;let t=v.current;if(u){_.current?.();return}p(`Loading sounds…`);try{await Ea(e)}catch{t===v.current&&p(`The sounds could not be loaded.`);return}t===v.current&&(p(``),d(!0),_.current=ja({play:(e,t)=>{let n=e%w,r=g.current;return T.forEach(e=>{e!==`st`&&!r.muted.has(e)&&Oa(e,C[e][n],t)}),r.click&&n%S===0&&ka(n===0?`accent`:`beat`,t),Ma(n,r.bpm,S,r.swing)},onStep:e=>h(e%w),onStop:()=>{d(!1),h(-1),_.current=null}}))},k=e=>l(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}),A={gridTemplateColumns:`6.5rem repeat(${w}, minmax(${w>24?15:17}px, 1fr))`},ee=`sticky left-0 z-10 truncate bg-slate-950/90 py-1 pr-2 text-right text-[11px]`;return(0,x.jsxs)(`div`,{className:`space-y-4`,children:[(0,x.jsx)(`div`,{className:`overflow-x-auto overscroll-x-contain`,children:(0,x.jsxs)(`div`,{className:`w-max min-w-full`,children:[T.map(e=>(0,x.jsxs)(`div`,{className:`grid items-stretch ${c.has(e)?`opacity-30`:``}`,style:A,children:[e===`st`?(0,x.jsx)(`span`,{className:`${ee} text-slate-400`,children:fa.st}):(0,x.jsx)(`button`,{type:`button`,onClick:()=>k(e),"aria-pressed":!c.has(e),title:`Mute or unmute`,className:`${ee} font-semibold text-slate-200`,children:fa[e]}),[...C[e]].map((t,n)=>(0,x.jsx)(`span`,{className:[`flex h-7 items-center justify-center border-b border-l border-b-slate-950/60 text-[11px] font-bold`,n%S===0?`border-l-white/40`:`border-l-slate-950/60`,e===`st`?`text-slate-200`:Pa[t],n===m?t===`-`||e===`st`?`bg-white/20`:`brightness-125 ring-2 ring-inset ring-white`:``].join(` `),children:e===`st`?t.replace(`-`,``):Na[t]},n))]},e)),(0,x.jsxs)(`div`,{className:`grid`,style:A,"aria-hidden":`true`,children:[(0,x.jsx)(`span`,{}),Array.from({length:w},(e,t)=>(0,x.jsx)(`span`,{className:`pt-1 text-center text-[10px] ${t%S===0?`font-semibold text-slate-200`:`text-slate-500`}`,children:Fa(t,S)},t))]})]})}),(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-2`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:O,className:`btn-accent px-6 py-2.5 text-sm`,children:u?`Stop`:`Play`}),(0,x.jsxs)(`button`,{type:`button`,onClick:()=>s(e=>!e),"aria-pressed":o,className:`glass-btn px-3 py-2 text-xs font-semibold text-slate-100`,children:[`Metronome `,o?`ON`:`OFF`]}),n!==e.bpm&&(0,x.jsxs)(`button`,{type:`button`,onClick:()=>r(e.bpm),className:`glass-btn px-3 py-2 text-xs text-slate-100`,children:[`Reset to `,e.bpm]})]}),f&&(0,x.jsx)(`p`,{className:`text-center text-sm text-slate-300`,"aria-live":`polite`,children:f}),(0,x.jsx)(ua,{bpm:n,onChange:r}),!t&&E&&(0,x.jsxs)(`label`,{className:`flex items-center gap-3 text-xs text-slate-300`,children:[`Swing`,(0,x.jsx)(`input`,{type:`range`,min:`50`,max:`75`,value:i,onChange:e=>a(Number(e.target.value)),className:`min-w-0 flex-1 accent-[var(--accent)]`}),(0,x.jsx)(`span`,{className:`w-24 text-right`,children:i===50?`straight`:`${i}%${i===67?` triplet`:``}`})]}),!t&&(0,x.jsxs)(`p`,{className:`flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-slate-400`,children:[[[`o`,`soft`],[`x`,`normal`],[`X`,`accent`]].map(([e,t])=>(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5`,children:[(0,x.jsx)(`span`,{className:`h-3 w-3 ${Pa[e]}`,"aria-hidden":`true`}),t]},e)),D&&(0,x.jsx)(`span`,{children:`ƒ flam · d drag · z buzz`}),(0,x.jsx)(`span`,{children:`Tap a name to mute it.`})]})]})}function La({text:e}){return bi(e).map((e,t)=>e.kind===`bold`?(0,x.jsx)(`strong`,{className:`font-semibold text-white`,children:e.text},t):e.kind===`code`?(0,x.jsx)(`code`,{className:`rounded-md bg-slate-950/60 px-1.5 py-0.5 text-[0.9em] text-[var(--accent)]`,children:e.text},t):e.kind===`link`?(0,x.jsx)(`a`,{href:e.href,target:`_blank`,rel:`noreferrer`,className:`text-[var(--accent)] underline underline-offset-4`,children:e.text},t):(0,x.jsx)(`span`,{children:e.text},t))}function Ra({items:e,ordered:t}){return(0,x.jsx)(t?`ol`:`ul`,{className:`mt-3 space-y-2 text-[15px] leading-relaxed text-slate-300 ${t?`list-decimal pl-6`:`list-none`}`,children:e.map((e,n)=>(0,x.jsxs)(`li`,{className:t?``:`relative pl-5 before:absolute before:left-1 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--accent)]`,children:[(0,x.jsx)(La,{text:e.text}),e.children?.length>0&&(0,x.jsx)(`ul`,{className:`mt-2 space-y-1.5 border-l border-white/10 pl-4 text-[14px] text-slate-400`,children:e.children.map((e,t)=>(0,x.jsx)(`li`,{className:`relative pl-3 before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-slate-500`,children:(0,x.jsx)(La,{text:e})},t))})]},n))})}function za({label:e,text:t}){let n=e===`Exercise`;return(0,x.jsxs)(`aside`,{className:`mt-4 rounded-2xl border-l-4 bg-slate-950/40 px-4 py-3 text-[15px] leading-relaxed text-slate-200 ${n?`border-amber-300`:`border-[var(--accent)]`}`,children:[(0,x.jsx)(`p`,{className:`mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${n?`text-amber-200`:`text-[var(--accent)]`}`,children:e}),(0,x.jsx)(`p`,{children:(0,x.jsx)(La,{text:t})})]})}var Ba=e=>e.type===`shapes`?e.items.map(e=>e.name):[e.label];function Va({block:e}){let t;return t=e.type===`shapes`?(0,x.jsx)(Li,{items:e.items,instruments:e.instruments}):e.type===`voicings`?(0,x.jsx)(`div`,{className:`mt-4`,children:(0,x.jsx)(oa,{type:e.chord,voicing:e.voicing,strings:e.strings})}):e.type===`pattern`?(0,x.jsxs)(`figure`,{className:`glass-inset mt-4 p-3`,children:[(0,x.jsx)(`figcaption`,{className:`mb-2 text-sm font-semibold text-white`,children:e.pattern.title}),(0,x.jsx)(Ia,{pattern:e.pattern,compact:!0})]}):e.type===`arpeggio`?(0,x.jsx)(`div`,{className:`mt-4`,children:(0,x.jsx)(sa,{type:e.chord,initialRoot:e.root})}):e.type===`scalemap`?(0,x.jsx)(`div`,{className:`mt-4`,children:(0,x.jsx)(ca,{scale:e.scale,chord:e.chord,initialRoot:e.root})}):(0,x.jsx)(`div`,{className:`mt-4`,children:(0,x.jsx)(Ri,{label:e.label,pcs:e.pcs,instruments:e.instruments})}),(0,x.jsxs)(x.Fragment,{children:[e.description&&(0,x.jsx)(`p`,{className:`mt-4 text-sm leading-relaxed text-slate-300`,children:(0,x.jsx)(La,{text:e.description})}),t]})}function Ha(e){let t=[];return e.forEach(e=>{let n=t[t.length-1];e.description||!n?t.push({description:e.description,labels:[...Ba(e)]}):n.labels.push(...Ba(e))}),t}function Ua({blocks:e}){let[t,n]=(0,b.useState)(!1),[r,i]=Ee(),a=[...new Set(e.flatMap(e=>e.instruments))],o=a.includes(`drums`)?`pattern`:`diagram`,s=e.reduce((e,t)=>e+Ba(t).length,0);return(0,x.jsxs)(`div`,{className:`mt-4 rounded-2xl border border-white/10 bg-slate-950/30 p-3`,children:[!t&&(0,x.jsx)(`div`,{className:`mb-3 space-y-2`,children:Ha(e).map((e,t)=>(0,x.jsxs)(`div`,{children:[e.description&&(0,x.jsx)(`p`,{className:`text-sm leading-relaxed text-slate-300`,children:(0,x.jsx)(La,{text:e.description})}),(0,x.jsx)(`div`,{className:`mt-1.5 flex flex-wrap gap-1.5`,children:e.labels.map((e,t)=>(0,x.jsx)(`span`,{className:`rounded-lg bg-white/5 px-2 py-1 text-xs font-medium text-slate-400`,children:e},`${e}-${t}`))})]},t))}),(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:()=>n(e=>!e),"aria-expanded":t,className:`glass-btn shrink-0 px-3 py-1.5 text-xs font-semibold text-slate-100`,children:t?`Hide ${o}s`:`Show ${s===1?o:`${s} ${o}s`}`}),(0,x.jsx)(`span`,{className:`text-[11px] uppercase tracking-[0.15em] text-slate-500`,children:a.join(` · `)}),t&&a.includes(`guitar`)&&(0,x.jsx)(`button`,{type:`button`,onClick:()=>i(e=>!e),"aria-pressed":r,className:`glass-btn ml-auto px-3 py-1.5 text-xs font-semibold text-slate-100`,children:r?`Hide fret numbers`:`Show fret numbers`})]}),t&&e.map((e,t)=>(0,x.jsx)(Va,{block:e},t))]})}var Wa=[`shapes`,`pitches`,`voicings`,`arpeggio`,`scalemap`,`pattern`],Ga=e=>Wa.includes(e.type);function Ka({blocks:e}){let t=[];return e.forEach(e=>{let n=t[t.length-1];Ga(e)&&n?.type===`diagram-group`?n.blocks.push(e):Ga(e)?t.push({type:`diagram-group`,blocks:[e]}):t.push(e)}),t.map((e,t)=>e.type===`diagram-group`?(0,x.jsx)(Ua,{blocks:e.blocks},t):e.type===`circle`?(0,x.jsxs)(`div`,{children:[e.description&&(0,x.jsx)(`p`,{className:`mt-4 text-sm leading-relaxed text-slate-300`,children:(0,x.jsx)(La,{text:e.description})}),(0,x.jsx)(qi,{})]},t):e.type===`h3`?(0,x.jsxs)(`h3`,{className:`mt-7 flex items-center gap-3 text-[17px] font-semibold text-white first:mt-0`,children:[(0,x.jsx)(`span`,{className:`h-5 w-1 rounded-full bg-[var(--accent)]`,"aria-hidden":`true`}),e.text]},t):e.type===`callout`?(0,x.jsx)(za,{label:e.label,text:e.text},t):e.type===`p`?(0,x.jsx)(`p`,{className:`mt-3 text-[15px] leading-relaxed text-slate-300`,children:(0,x.jsx)(La,{text:e.text})},t):(0,x.jsx)(Ra,{items:e.items,ordered:e.type===`ol`},t))}function qa(){let[e,t]=(0,b.useState)(yi[0].id),[n,r]=(0,b.useState)(null),[i,a]=(0,b.useState)(``),o=yi.find(t=>t.id===e);(0,b.useEffect)(()=>(E(n===null?o.title:`${o.title} › ${o.topics[n].title}`),()=>E(null)),[o,n]);let s=i.trim().toLowerCase(),c=(0,b.useMemo)(()=>o.topics.map((e,t)=>({topic:e,index:t})).filter(({topic:e})=>!s||xi(e).includes(s)),[o,s]),l=(0,b.useMemo)(()=>{let e=[],t=new Map;return c.forEach(n=>{let r=n.topic.group??`Other`;t.has(r)||(t.set(r,[]),e.push(r)),t.get(r).push(n)}),e.map(e=>({name:e,items:t.get(e)}))},[c]);if(n!==null){let e=o.topics[n];return(0,x.jsxs)(`article`,{className:`space-y-4`,children:[(0,x.jsxs)(`button`,{type:`button`,onClick:()=>r(null),className:`glass-btn px-4 py-2.5 text-sm font-semibold text-slate-100`,children:[`← Back to `,o.title]}),(0,x.jsxs)(`section`,{className:`glass p-5 md:p-8`,children:[(0,x.jsxs)(`p`,{className:`text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)]`,children:[o.title,e.group?` · ${e.group}`:``]}),(0,x.jsx)(`h2`,{className:`mt-1 text-2xl font-bold text-white`,children:e.title}),(0,x.jsx)(`div`,{className:`mt-2 border-t border-white/10 pt-2`,children:(0,x.jsx)(Ka,{blocks:e.blocks})})]})]})}return(0,x.jsxs)(`div`,{className:`space-y-4`,children:[(0,x.jsxs)(`section`,{className:`glass p-4`,children:[(0,x.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:yi.map(n=>(0,x.jsx)(`button`,{type:`button`,onClick:()=>{t(n.id),a(``)},"aria-pressed":e===n.id,className:`glass-btn px-4 py-2.5 text-sm font-semibold text-slate-100`,children:n.title},n.id))}),(0,x.jsx)(`input`,{type:`search`,value:i,onChange:e=>a(e.target.value),placeholder:`Search ${o.title.toLowerCase()} topics`,"aria-label":`Search topics`,className:`field mt-3 w-full px-4 py-3 text-sm`})]}),!s&&o.intro.length>0&&(0,x.jsx)(`section`,{className:`glass p-5`,children:(0,x.jsx)(Ka,{blocks:o.intro})}),c.length===0&&(0,x.jsxs)(`p`,{className:`glass p-5 text-sm text-slate-300`,children:[`No topic matches “`,i,`”.`]}),l.map(e=>(0,x.jsxs)(`section`,{className:`space-y-2`,children:[(0,x.jsx)(`h2`,{className:`px-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)]`,children:e.name}),(0,x.jsx)(`div`,{className:`grid gap-2 sm:grid-cols-2`,children:e.items.map(({topic:e,index:t})=>(0,x.jsx)(`button`,{type:`button`,onClick:()=>r(t),className:`glass-btn px-4 py-4 text-left text-sm font-semibold text-slate-100`,children:e.title},e.title))})]},e.name))]})}var Ja=[{id:`major`,label:`Major`,third:4,fifth:7},{id:`minor`,label:`Minor`,third:3,fifth:7},{id:`dim`,label:`Diminished`,third:3,fifth:6},{id:`aug`,label:`Augmented`,third:4,fifth:8},{id:`sus2`,label:`Sus2`,third:2,fifth:7},{id:`sus4`,label:`Sus4`,third:5,fifth:7},{id:`power`,label:`Power (5)`,third:null,fifth:7}],Ya=[{id:`none`,label:`None`,offset:null},{id:`b7`,label:`♭7`,offset:10},{id:`maj7`,label:`maj7`,offset:11},{id:`dim7`,label:`dim7`,offset:9}],Xa=[[[0,4,7],``],[[0,3,7],`m`],[[0,3,6],`dim`],[[0,4,8],`aug`],[[0,2,7],`sus2`],[[0,5,7],`sus4`],[[0,7],`5`],[[0,4,7,9],`6`],[[0,3,7,9],`m6`],[[0,4,7,10],`7`],[[0,3,7,10],`m7`],[[0,4,7,11],`maj7`],[[0,3,7,11],`mMaj7`],[[0,3,6,10],`m7♭5`],[[0,3,6,9],`dim7`],[[0,4,8,10],`7♯5`],[[0,2,4,7],`add9`],[[0,2,3,7],`m add9`],[[0,2,4,7,10],`9`],[[0,2,3,7,10],`m9`],[[0,2,4,7,11],`maj9`],[[0,1,4,7,10],`7♭9`],[[0,3,4,7,10],`7♯9`]],Za=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);function Qa(e,t){return[...new Set(e.map(e=>((e-t)%12+12)%12))].sort((e,t)=>e-t)}function $a(e,t,n){let r=[],i=[...new Set(e)];for(let e of i){let n=Qa(i,e),a=null,o=Xa.find(([e])=>Za(e,n));if(o&&(a=o[1]),a===null&&n.includes(7)){let e=n.filter(e=>e!==7),t=Xa.find(([t])=>Za(t,e));t&&(a=`${t[1]}(no5)`)}if(a===null)continue;let s=t!==null&&t!==e?`/${M[t]}`:``;r.push({root:e,name:`${M[e]}${a}${s}`})}return r.sort((e,t)=>e.root===n?-1:+(t.root===n)),r}function eo(e){let t=Ja.find(t=>t.id===e.colour),n=[0];t.third!==null&&n.push(t.third),(e.fifth||t.id===`power`||t.id===`dim`||t.id===`aug`)&&n.push(t.fifth);let r=Ya.find(t=>t.id===e.seventh);return r.offset!==null&&n.push(r.offset),e.ninth&&n.push(2),n.map(t=>(e.root+t)%12)}function to(e){let t=$a(eo(e),e.bass,e.root),n=t.find(t=>t.root===e.root),r=n?n.name.slice(M[e.root].length).split(`/`)[0]:`(custom)`,i=e.bass!==null&&e.bass!==e.root?`/${e.bassName}`:``;return{primary:`${e.rootName}${r}${i}`,alternatives:t.filter(t=>t.root!==e.root).map(e=>e.name)}}function no(e){let t=eo(e);if(e.bass===null)return{...e,bass:t[1]??null,bassName:t[1]===void 0?null:M[t[1]]};let n=t.indexOf(e.bass),r=n>=0&&n+1<t.length?t[n+1]:null;return{...e,bass:r,bassName:r===null?null:M[r]}}function ro(e){return e.bass===null||e.bass===e.root?`root position`:[`root position`,`1st inversion`,`2nd inversion`,`3rd inversion`,`4th inversion`][eo(e).indexOf(e.bass)]??`inversion`}var io={bass:null,bassName:null},ao=(e,t)=>({root:t,rootName:M[t]}),oo=[{id:`up5`,label:`Up a 5th (its dominant)`,hint:`The V of the chord: pulls to it`,available:()=>!0,apply:e=>({...e,...io,...ao(e,(e.root+7)%12),colour:`major`,seventh:`b7`,ninth:!1,fifth:!0})},{id:`down5`,label:`Down a 5th`,hint:`Same quality, the chord a fifth below`,available:()=>!0,apply:e=>({...e,...io,...ao(e,(e.root+5)%12)})},{id:`tritone`,label:`Tritone substitution`,hint:`Replaces this chord's dominant (its V) with the dominant a tritone away: a half step above the target`,available:e=>e.colour===`major`||e.seventh===`b7`,apply:e=>({...e,...io,...ao(e,(e.root+1)%12),colour:`major`,seventh:`b7`,ninth:!1,fifth:!0})},{id:`relative`,label:`Relative minor / major`,hint:`Same key signature: minor 3rd below, or major 3rd above`,available:e=>e.colour===`major`||e.colour===`minor`,apply:e=>e.colour===`major`?{...e,...io,...ao(e,(e.root+9)%12),colour:`minor`}:{...e,...io,...ao(e,(e.root+3)%12),colour:`major`}},{id:`parallel`,label:`Parallel minor / major`,hint:`Same root, the other mode`,available:e=>e.colour===`major`||e.colour===`minor`,apply:e=>({...e,...io,colour:e.colour===`major`?`minor`:`major`})},{id:`dim7below`,label:`Diminished 7th a semitone below`,hint:`A diminished chord whose note a semitone below resolves up to this chord`,available:()=>!0,apply:e=>({...e,...io,...ao(e,(e.root+11)%12),colour:`dim`,seventh:`dim7`,ninth:!1,fifth:!0})}],so=[`C`,`D`,`E`,`F`,`G`,`A`,`B`],co={C:0,D:2,E:4,F:5,G:7,A:9,B:11},lo=[{id:-1,label:`♭`,suffix:`b`},{id:0,label:`♮`,suffix:``},{id:1,label:`♯`,suffix:`#`}],uo=()=>{};function fo(e,t){let n=lo.find(e=>e.id===t).suffix;return{root:(co[e]+t+12)%12,rootName:`${e}${n}`}}function po(e){return e.endsWith(`#`)?1:e.endsWith(`b`)?-1:0}var mo={root:0,rootName:`C`,colour:`major`,seventh:`none`,ninth:!1,fifth:!0,bass:null,bassName:null};function ho({active:e,onClick:t,children:n,disabled:r=!1,title:i}){return(0,x.jsx)(`button`,{type:`button`,onClick:t,"aria-pressed":e,disabled:r,title:i,className:`glass-btn px-3 py-2.5 text-sm font-semibold text-slate-100 disabled:opacity-40`,children:n})}function go({title:e,children:t}){return(0,x.jsxs)(`div`,{className:`space-y-2`,children:[(0,x.jsx)(`p`,{className:`text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400`,children:e}),t]})}function _o({instrument:e}){let[t,n]=(0,b.useState)([mo]),[r,i]=(0,b.useState)(0),[a,o]=Ee(),s=t[t.length-1],c=to(s),l=eo(s),u=s.bass??s.root,d=new Set(l);d.add(u);let f=new Set(d),p=e===`guitar`?Di(d,f,u,500):[],m=p.length?p[r%p.length]:[],h=e=>{n(t=>[...t,{...t[t.length-1],...e}]),i(0)},g=e=>{n(t=>[...t,e]),i(0)},_=()=>{n(e=>e.length>1?e.slice(0,-1):e),i(0)},v=s.rootName[0],y=po(s.rootName),S=(e,t)=>{let{root:n,rootName:r}=fo(e,t);h({root:n,rootName:r,bass:null,bassName:null})},C=(e,t)=>{let{root:n,rootName:r}=fo(e,t);h({bass:n,bassName:r})},w=()=>h({bass:null,bassName:null}),T=e===`piano`?Oi([...l,u],u):[],E=e===`guitar`&&p.length===0,D=s.bass===null?null:M[s.bass][0],O=s.bass===null?0:po(M[s.bass]);return(0,x.jsxs)(`div`,{className:`space-y-4`,children:[(0,x.jsxs)(`section`,{className:`glass p-5 text-center`,children:[(0,x.jsx)(`p`,{className:`text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)]`,children:`Chord builder`}),(0,x.jsx)(`p`,{className:`mt-2 text-4xl font-bold text-white`,children:c.primary}),c.alternatives.length>0&&(0,x.jsxs)(`p`,{className:`mt-2 text-sm text-slate-300`,children:[`(also: `,c.alternatives.join(`, `),`)`]}),(0,x.jsxs)(`p`,{className:`mt-2 text-xs text-slate-400`,children:[s.bass===null||s.bass===s.root?`Root position`:ro(s),` · `,`notes: `,l.map(e=>M[e]).join(` `)]})]}),(0,x.jsxs)(`section`,{className:`glass space-y-5 p-5`,children:[(0,x.jsxs)(go,{title:`Root`,children:[(0,x.jsx)(`div`,{className:`grid grid-cols-7 gap-1`,children:so.map(e=>(0,x.jsx)(ho,{active:v===e,onClick:()=>S(e,y),children:e},e))}),(0,x.jsx)(`div`,{className:`grid grid-cols-3 gap-1`,children:lo.map(e=>(0,x.jsx)(ho,{active:y===e.id,onClick:()=>S(v,e.id),children:e.label},e.id))})]}),(0,x.jsx)(go,{title:`Colour`,children:(0,x.jsx)(`div`,{className:`grid grid-cols-2 gap-2 sm:grid-cols-4`,children:Ja.map(e=>(0,x.jsx)(ho,{active:s.colour===e.id,onClick:()=>h({colour:e.id}),children:e.label},e.id))})}),(0,x.jsx)(go,{title:`Seventh`,children:(0,x.jsx)(`div`,{className:`grid grid-cols-4 gap-2`,children:Ya.map(e=>(0,x.jsx)(ho,{active:s.seventh===e.id,onClick:()=>h({seventh:e.id}),children:e.label},e.id))})}),(0,x.jsx)(go,{title:`Extensions`,children:(0,x.jsxs)(`div`,{className:`grid grid-cols-2 gap-2`,children:[(0,x.jsxs)(ho,{active:s.ninth,onClick:()=>h({ninth:!s.ninth}),children:[`9th: `,s.ninth?`on`:`off`]}),(0,x.jsxs)(ho,{active:s.fifth,onClick:()=>h({fifth:!s.fifth}),children:[`5th: `,s.fifth?`on`:`off`]})]})}),(0,x.jsxs)(go,{title:`Bass (slash chord)`,children:[(0,x.jsxs)(`div`,{className:`grid grid-cols-8 gap-1`,children:[(0,x.jsx)(ho,{active:s.bass===null,onClick:w,children:`Root`}),so.map(e=>(0,x.jsx)(ho,{active:D===e,onClick:()=>C(e,O),children:e},e))]}),(0,x.jsx)(`div`,{className:`grid grid-cols-3 gap-1`,children:lo.map(e=>(0,x.jsx)(ho,{active:s.bass!==null&&O===e.id,disabled:s.bass===null,onClick:()=>C(D,e.id),children:e.label},e.id))})]})]}),(0,x.jsxs)(`section`,{className:`glass space-y-4 p-5`,children:[(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,x.jsxs)(`p`,{className:`text-sm text-slate-300`,children:[`Inversion: `,(0,x.jsx)(`span`,{className:`font-semibold text-white`,children:s.bass===null||s.bass===s.root?`root position`:ro(s)}),e===`guitar`&&p.length>0&&(0,x.jsxs)(`span`,{className:`ml-2 text-xs text-slate-400`,children:[`shape `,r%p.length+1,` of `,p.length]})]}),(0,x.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:()=>g(no(s)),className:`btn-accent px-4 py-2.5 text-sm`,children:`Next inversion`}),e===`guitar`&&p.length>1&&(0,x.jsx)(`button`,{type:`button`,onClick:()=>i(e=>e+1),className:`glass-btn px-4 py-2.5 text-sm font-semibold text-slate-100`,children:`Next shape`}),(0,x.jsx)(`button`,{type:`button`,onClick:_,disabled:t.length===1,className:`glass-btn px-4 py-2.5 text-sm font-semibold text-slate-100 disabled:opacity-40`,children:`Undo`})]})]}),(0,x.jsx)(go,{title:`Move to…`,children:(0,x.jsx)(`div`,{className:`grid gap-2 sm:grid-cols-2`,children:oo.map(e=>(0,x.jsxs)(`button`,{type:`button`,disabled:!e.available(s),title:e.hint,onClick:()=>g(e.apply(s)),className:`glass-btn px-4 py-3 text-left disabled:opacity-40`,children:[(0,x.jsx)(`span`,{className:`block text-sm font-semibold text-slate-100`,children:e.label}),(0,x.jsx)(`span`,{className:`mt-0.5 block text-xs leading-snug text-slate-400`,children:e.hint})]},e.id))})})]}),(0,x.jsxs)(`section`,{className:`glass p-4`,children:[(0,x.jsxs)(`div`,{className:`mb-3 flex flex-wrap items-center justify-between gap-2`,children:[(0,x.jsx)(`p`,{className:`text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400`,children:e===`guitar`?`Shape on the fretboard`:`Keys`}),e===`guitar`&&(0,x.jsx)(`button`,{type:`button`,onClick:()=>o(e=>!e),"aria-pressed":a,className:`glass-btn px-3 py-1.5 text-xs font-semibold text-slate-100`,children:a?`Hide fret numbers`:`Show fret numbers`})]}),e===`guitar`?E?(0,x.jsx)(`p`,{className:`text-sm text-slate-400`,children:`No guitar shape for these notes within the neck. Try another inversion or colour.`}):(0,x.jsx)(`div`,{className:`overflow-x-auto overscroll-x-contain`,children:(0,x.jsx)(Ge,{rootPosition:null,selectedNotes:m,answerState:`idle`,onToggle:uo,revealNames:!0,boxPositions:[],validPositions:[],highlightedPosition:null,requiredString:`any`,requiredStrings:[],scalePitchClasses:[],displayScaleDegrees:!1,scaleType:`major`})}):(0,x.jsx)(Sr,{highlightedKeys:new Set(T.map(String)),selectedKeys:new Set(T.map(String)),missedKeys:new Set,answerState:`idle`,onToggle:uo,revealNames:!0,focusMidi:null,resetKey:t.length})]}),(0,x.jsx)(qe,{onNew:()=>n([mo]),newLabel:`Start over`})]})}var vo={Standard:[`E2`,`A2`,`D3`,`G3`,`B3`,`E4`],"Drop D":[`D2`,`A2`,`D3`,`G3`,`B3`,`E4`],"Half step down":[`Eb2`,`Ab2`,`Db3`,`Gb3`,`Bb3`,`Eb4`],"Whole step down":[`D2`,`G2`,`C3`,`F3`,`A3`,`D4`],DADGAD:[`D2`,`A2`,`D3`,`G3`,`A3`,`D4`],"Open G":[`D2`,`G2`,`D3`,`G3`,`B3`,`D4`],"Open D":[`D2`,`A2`,`D3`,`F#3`,`A3`,`D4`]};function yo(){let[e,t]=(0,b.useState)(`Standard`),[n,r]=(0,b.useState)(null),[i,a]=(0,b.useState)(440),{active:o,error:s,pitch:c,start:l,stop:u}=Ot({minFrequency:55,maxFrequency:700}),d=vo[e],f=c?St(c.frequency,i):null,p=n;p===null&&f!==null&&(p=d.reduce((e,t,n)=>Math.abs(P(t)-f)<Math.abs(P(d[e])-f)?n:e,0));let m=f===null?null:(f-P(d[p]))*100,h=m===null?o?`Play one string`:`Turn on the microphone to start`:Math.abs(m)<=5?`In tune`:m<0?`Too low: tighten the string`:`Too high: loosen the string`;return(0,x.jsxs)(`div`,{className:`mx-auto max-w-2xl space-y-4`,children:[(0,x.jsxs)(`section`,{className:`glass p-6 text-center`,children:[(0,x.jsx)(`p`,{className:`text-7xl font-bold text-white`,children:p===null?`–`:d[p].replace(/\d/,``)}),(0,x.jsxs)(`p`,{className:`mt-1 text-sm text-slate-400`,children:[p===null?`No string detected`:`String ${6-p}`,c?` · ${c.frequency.toFixed(1)} Hz`:``]}),(0,x.jsx)(`div`,{className:`mt-6`,children:(0,x.jsx)(It,{cents:m,className:`h-4`})}),(0,x.jsxs)(`div`,{className:`mt-1 flex justify-between text-xs text-slate-500`,children:[(0,x.jsx)(`span`,{children:`-50¢`}),(0,x.jsx)(`span`,{children:`0`}),(0,x.jsx)(`span`,{children:`+50¢`})]}),(0,x.jsx)(`p`,{className:`mt-4 text-lg font-semibold ${m===null?`text-slate-300`:Ft(m)}`,children:h}),m!==null&&Math.abs(m)>5&&(0,x.jsx)(`p`,{className:`text-sm text-slate-400`,children:Math.abs(m)>100?`${(m/100).toFixed(1)} semitones`:Pt(m)}),(0,x.jsx)(`button`,{type:`button`,onClick:o?u:l,className:`btn-accent mt-5 px-6 py-3 text-sm`,children:o?`Turn off microphone`:`Turn on microphone`}),s&&(0,x.jsx)(`p`,{className:`mt-3 text-sm text-rose-300`,children:s}),(0,x.jsx)(`p`,{className:`mt-3 text-xs text-slate-500`,children:`Sound is analysed on your device and is not recorded.`})]}),(0,x.jsxs)(`section`,{className:`glass space-y-4 p-4`,children:[(0,x.jsx)(`div`,{className:`grid grid-cols-6 gap-2`,children:d.map((t,i)=>(0,x.jsx)(`button`,{type:`button`,"aria-pressed":n===i,"aria-label":`Lock string ${6-i}, ${t}`,onClick:()=>r(e=>e===i?null:i),className:`glass-btn px-1 py-3 text-center text-sm font-semibold ${p===i&&n===null?`text-emerald-300`:`text-slate-100`}`,children:t},`${e}-${i}`))}),(0,x.jsx)(`p`,{className:`text-xs text-slate-400`,children:n===null?`The string is detected automatically. Tap one to lock it.`:`Locked. Tap it again for automatic detection.`}),(0,x.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,x.jsxs)(`label`,{className:`flex items-center gap-2 text-sm text-slate-300`,children:[`Tuning`,(0,x.jsx)(`select`,{value:e,onChange:e=>{t(e.target.value),r(null)},className:`field px-3 py-2 text-sm`,children:Object.keys(vo).map(e=>(0,x.jsx)(`option`,{children:e},e))})]}),(0,x.jsxs)(`label`,{className:`flex items-center gap-2 text-sm text-slate-300`,children:[`A4`,(0,x.jsx)(`select`,{value:i,onChange:e=>a(Number(e.target.value)),className:`field px-3 py-2 text-sm`,children:[432,438,440,441,442,443,444].map(e=>(0,x.jsxs)(`option`,{value:e,children:[e,` Hz`]},e))})]})]})]})]})}var bo=`All`,xo=(e,t)=>si.filter(n=>(e===bo||n.level===e)&&(t===bo||n.genre===t));function So(){let[e,t]=(0,b.useState)(`Easy`),[n,r]=(0,b.useState)(bo),[i,a]=(0,b.useState)(`rock1`),o=xo(e,n),s=o.find(e=>e.id===i)??o[0],c=(e,n)=>{let i=xo(e,n).length?e:bo,o=xo(i,n);t(i),r(n),o.includes(s)||a(o[0].id)},l=e=>a(o[(o.indexOf(s)+e+o.length)%o.length].id),u=()=>{let e=o.filter(e=>e!==s);e.length&&a(e[Math.floor(Math.random()*e.length)].id)},d=`glass-btn px-3 py-1.5 text-xs font-semibold text-slate-100`;return(0,x.jsxs)(`div`,{className:`mx-auto max-w-4xl space-y-4`,children:[(0,x.jsxs)(`section`,{className:`glass space-y-3 p-3`,children:[(0,x.jsxs)(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[[bo,`Easy`,`Medium`,`Hard`].map(t=>(0,x.jsx)(`button`,{type:`button`,"aria-pressed":e===t,onClick:()=>c(t,n),className:d,children:t},t)),(0,x.jsxs)(`select`,{value:n,onChange:t=>c(e,t.target.value),"aria-label":`Genre`,className:`field px-2 py-1.5 text-xs`,children:[(0,x.jsx)(`option`,{value:bo,children:`All genres`}),li.map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))]})]}),(0,x.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:()=>l(-1),className:d,"aria-label":`Previous`,children:`‹`}),(0,x.jsx)(`select`,{value:s.id,onChange:e=>a(e.target.value),"aria-label":`Pattern`,className:`field min-w-0 flex-1 px-3 py-2 text-sm`,children:o.map(e=>(0,x.jsx)(`option`,{value:e.id,children:e.title},e.id))}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>l(1),className:d,"aria-label":`Next`,children:`›`}),(0,x.jsx)(`button`,{type:`button`,onClick:u,className:d,children:`Random`})]}),(0,x.jsxs)(`p`,{className:`text-center text-xs text-slate-500`,children:[o.length,` pattern`,o.length===1?``:`s`]})]}),(0,x.jsxs)(`section`,{className:`glass p-4`,children:[(0,x.jsx)(`h2`,{className:`text-lg font-bold text-white`,children:s.title}),(0,x.jsxs)(`p`,{className:`mb-3 mt-0.5 text-xs text-slate-400`,children:[s.genre,` · `,s.level,` · `,s.time??`${s.beats}/4`]}),s.note&&(0,x.jsx)(`p`,{className:`mb-3 text-sm leading-relaxed text-slate-300`,children:s.note}),(0,x.jsx)(Ia,{pattern:s},s.id),(0,x.jsx)(`p`,{className:`mt-3 text-center text-[11px] text-slate-500`,children:s.url?(0,x.jsx)(`a`,{href:s.url,target:`_blank`,rel:`noreferrer`,className:`underline`,children:s.source}):s.source})]})]})}var Co=[[1,`Beats`],[2,`Eighths`],[3,`Triplets`],[4,`16ths`]],wo={accent:`beat`,beat:`off`,off:`accent`},To=e=>Array.from({length:e},(e,t)=>t===0?`accent`:`beat`);function Eo(){let[e,t]=(0,b.useState)(90),[n,r]=(0,b.useState)(()=>To(4)),[i,a]=(0,b.useState)(1),[o,s]=(0,b.useState)(0),[c,l]=(0,b.useState)(0),[u,d]=(0,b.useState)(!1),[f,p]=(0,b.useState)({beat:-1,gap:!1}),m=(0,b.useRef)(null),h=(0,b.useRef)(null);(0,b.useEffect)(()=>{m.current={bpm:e,beats:n,sub:i,silent:o,speedUp:c}}),(0,b.useEffect)(()=>()=>h.current?.(),[]);let g=()=>{if(u){h.current?.();return}d(!0);let e={beat:0,part:0,bar:0},n=new Map;h.current=ja({play:(r,i)=>{let a=m.current;e.beat>=a.beats.length&&(e.beat=0),e.part>=a.sub&&(e.part=0);let o=a.silent>0&&e.bar%(2+a.silent)>=2,s=a.beats[e.beat];!o&&e.part>0?ka(`sub`,i):!o&&s!==`off`&&ka(s,i),n.set(r,{beat:e.beat,gap:o});let c=60/a.bpm/a.sub;return e.part+=1,e.part>=a.sub&&(e.part=0,e.beat+=1),e.beat>=a.beats.length&&(e.beat=0,e.bar+=1,a.speedUp&&e.bar%4==0&&(m.current={...a,bpm:la(a.bpm+a.speedUp)},t(m.current.bpm))),c},onStep:e=>{p(n.get(e)),n.delete(e)},onStop:()=>{d(!1),p({beat:-1,gap:!1}),h.current=null}})},_=`glass-btn px-3 py-2 text-xs font-semibold text-slate-100 disabled:opacity-40`;return(0,x.jsxs)(`div`,{className:`mx-auto max-w-xl space-y-4`,children:[(0,x.jsxs)(`section`,{className:`glass space-y-5 p-5`,children:[(0,x.jsx)(`div`,{className:`flex flex-wrap justify-center gap-2`,children:n.map((e,t)=>{let n=f.beat===t&&!f.gap?`scale-110 border-[var(--accent)] bg-[var(--accent)] text-slate-950`:e===`accent`?`border-[var(--accent)] text-white`:e===`beat`?`border-white/40 text-slate-200`:`border-dashed border-white/20 text-slate-500`;return(0,x.jsx)(`button`,{type:`button`,"aria-label":`Beat ${t+1}: ${e}`,onClick:()=>r(e=>e.map((e,n)=>n===t?wo[e]:e)),className:`flex h-12 w-12 items-center justify-center rounded-full border-2 text-base font-bold ${n}`,children:t+1},t)})}),(0,x.jsx)(`p`,{className:`text-center text-xs text-slate-500`,children:f.gap?`Silent bar: keep the time yourself`:`Tap a beat to change it: accent, normal, off`}),(0,x.jsx)(`div`,{className:`text-center`,children:(0,x.jsx)(`button`,{type:`button`,onClick:g,className:`btn-accent px-10 py-3 text-base`,children:u?`Stop`:`Start`})}),(0,x.jsx)(ua,{bpm:e,onChange:t})]}),(0,x.jsxs)(`section`,{className:`glass space-y-4 p-4 text-sm text-slate-300`,children:[(0,x.jsxs)(`div`,{className:`flex items-center justify-between gap-3`,children:[(0,x.jsx)(`span`,{children:`Beats per bar`}),(0,x.jsxs)(`span`,{className:`flex items-center gap-2`,children:[(0,x.jsx)(`button`,{type:`button`,className:_,disabled:n.length<=1,"aria-label":`Fewer beats`,onClick:()=>r(To(n.length-1)),children:`−`}),(0,x.jsx)(`span`,{className:`w-6 text-center font-semibold text-white`,children:n.length}),(0,x.jsx)(`button`,{type:`button`,className:_,disabled:n.length>=12,"aria-label":`More beats`,onClick:()=>r(To(n.length+1)),children:`+`})]})]}),(0,x.jsx)(`div`,{className:`grid grid-cols-4 gap-2`,children:Co.map(([e,t])=>(0,x.jsx)(`button`,{type:`button`,"aria-pressed":i===e,onClick:()=>a(e),className:_,children:t},e))}),(0,x.jsxs)(`label`,{className:`flex items-center justify-between gap-3`,children:[`Silent bars after every 2 bars`,(0,x.jsx)(`select`,{value:o,onChange:e=>s(Number(e.target.value)),className:`field px-3 py-2 text-sm`,children:[0,1,2,4].map(e=>(0,x.jsx)(`option`,{value:e,children:e===0?`none`:e},e))})]}),(0,x.jsxs)(`label`,{className:`flex items-center justify-between gap-3`,children:[`Speed up every 4 bars`,(0,x.jsx)(`select`,{value:c,onChange:e=>l(Number(e.target.value)),className:`field px-3 py-2 text-sm`,children:[0,1,2,5].map(e=>(0,x.jsx)(`option`,{value:e,children:e===0?`off`:`+${e} BPM`},e))})]})]})]})}var Do=15,Oo=e=>P(fe(e,0)),ko=e=>(e%12+12)%12;function Ao(e){return[...new Set(e)].map(me).join(`, `)}function jo(e,t,n=null){let r=new Set(e.map(e=>F(e.note))),i=[...t].filter(e=>!r.has(e)),a=[...r].filter(e=>!t.has(e)),o=n?` Expected strings: ${[...n].map(e=>e+1).join(`, `)}.`:``,s=[];return i.length&&s.push(`Missing: ${Ao(i)}.`),a.length&&s.push(`Extra: ${Ao(a)}.`),`${s.join(` `)}${o}`.trim()}function Mo(e,t){return[...new Set(e.map(e=>(F(e.note)-F(t)+12)%12))].map(e=>ce[Object.keys(se).find(t=>se[t]===e)]??`${e} semitones`).join(`, `)}function No(e,t,n=0){if(!e.length)return e;let r=new Set(t),i=e.map(e=>{let t=P(e.note),n=Oo(e.string),i=null,a=null;for(let e=0;e<=Do;e+=1){let o=n+e;r.has(ko(o))&&(o<=t&&(i=o),o>=t&&a===null&&(a=o))}let o=[...new Set([i,a].filter(e=>e!==null))];return{position:e,midi:t,open:n,options:o.length?o:[t]}}),a=e=>{let t=0,r=0,a=0;for(let n=0;n<i.length;n+=1){let o=e[n]-i[n].midi;r+=Math.abs(o),a+=o;for(let r=n+1;r<i.length;r+=1)t+=Math.abs(e[r]-e[n]-(i[r].midi-i[n].midi))}return t+.5*r-.001*n*a},o=e=>e.options.reduce((t,r)=>{let i=Math.abs(t-e.midi),a=Math.abs(r-e.midi);return a<i||a===i&&n>0&&r>t?r:t},e.options[0]),s=i.filter(e=>e.options.length>1).length,c;if(s>10)c=i.map(o);else{let e=1/0,t=[],n=r=>{if(r===i.length){let n=a(t);n<e&&(e=n,c=[...t]);return}i[r].options.forEach(e=>{t[r]=e,n(r+1)})};n(0)}return i.map((e,t)=>{let n=c[t]-e.open;return{...e.position,fret:n,note:fe(e.position.string,n)}})}function Po(){let[e,t]=(0,b.useState)(Je[0]),[n,r]=(0,b.useState)(Ye[0]),[i,a]=(0,b.useState)(Xe[0]),[o,s]=(0,b.useState)(()=>ut(Je[0],Ye[0],Xe[0])),[c,l]=(0,b.useState)([]),[u,d]=(0,b.useState)(!1),[f,p]=(0,b.useState)(!1),[m,h]=(0,b.useState)(`idle`),[g,_]=(0,b.useState)(``),[v,y]=(0,b.useState)(``),[x,S]=(0,b.useState)(``),[C,w]=(0,b.useState)(!0),[T,E]=(0,b.useState)(!1),[D,O]=(0,b.useState)(`major`),[k,A]=(0,b.useState)(`C`),[ee,te]=(0,b.useState)(``),[ne,re]=(0,b.useState)(!1),[j,ie]=(0,b.useState)(!1),ae=(0,b.useRef)(null),oe=(t=e,r=n,a=i,c=null)=>{let u=c??(a===`Highlight degree`&&o.mode===`Scale & Triads`?{rootNote:o.rootNote,scaleType:o.scaleType}:null);s(ut(t,r,a,u)),l([]),d(!1),p(!1),h(`idle`),_(``),y(``),S(``)},M=t=>{r(t),oe(e,t)},N=t=>{a(t),oe(e,n,t)},le=()=>{oe(e,n,i,{})},ue=e=>{if(!C||typeof window>`u`)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let n=ae.current??new t;ae.current=n;let r=440*2**((P(e)-69)/12),i=n.createOscillator(),a=n.createGain();i.type=`sine`,i.frequency.value=r,a.gain.setValueAtTime(1e-4,n.currentTime),a.gain.exponentialRampToValueAtTime(.07,n.currentTime+.02),a.gain.exponentialRampToValueAtTime(1e-4,n.currentTime+.36),i.connect(a),a.connect(n.destination),i.start(),i.stop(n.currentTime+.38)},de=(e=D,t=k)=>{let n=e===`major`?[0,2,4,5,7,9,11]:[0,2,3,5,7,8,10],r=F(t);return n.map(e=>(r+e)%12)},pe=(t,n)=>{if(m===`submitted`)return;let r={string:t,fret:n,note:fe(t,n)};e===`Fretboard Explorer`&&T&&([r]=No([r],de()));let i=`${r.string}-${r.fret}`;l(e=>e.some(e=>`${e.string}-${e.fret}`===i)?e.filter(e=>`${e.string}-${e.fret}`!==i):[...e,r]),C&&ue(r.note)},me=(e,t,n)=>{let r=Math.floor(n/t.length),i=(n%t.length+t.length)%t.length;return e+r*12+t[i]},I=(e,t,n)=>{let r=D===`major`?[0,2,4,5,7,9,11]:[0,2,3,5,7,8,10],i=P(k),a=P(e.note),o=Math.floor((a-i)/12)*r.length,s=Array.from({length:r.length*2+1},(e,t)=>o-r.length+t),c=s.reduce((e,t)=>Math.abs(me(i,r,t)-a)<Math.abs(me(i,r,e)-a)?t:e,s[0]),l=me(i,r,c+n),u=P(fe(e.string,0)),d=[l-u,l-u-12,l-u+12].filter(e=>e>=0&&e<=15);if(!d.length)return null;let f=d[0];return{...e,fret:f,note:fe(e.string,f)}},L=(e,t=!1)=>{if(!Number.isInteger(e)||c.length===0)return;let n=de();if(T&&!t){l(t=>t.map(t=>I(t,n,e)??t));return}l(t=>{let n=t.map(t=>({...t,fret:t.fret+e})),r=[0,-12,12].find(e=>n.every(t=>t.fret+e>=0&&t.fret+e<=Do));return r===void 0?t:n.map(e=>{let t=e.fret+r;return{...e,fret:t,note:fe(e.string,t)}})})},he=()=>{l([]),h(`idle`),_(``),d(!1)},ge=(e,t)=>{if(!e||!t)return null;let n=t.string-e.string,r=P(fe(e.string,e.fret)),i=P(fe(t.string,t.fret))-r;if(n===0&&i===0||!c.every(e=>e.string+n>=0&&e.string+n<6))return null;let a=c.map(e=>{let t=e.string+n,r=P(e.note)+i-Oo(t);return{...e,string:t,fret:r}}),o=[0,-12,12].find(e=>a.every(t=>t.fret+e>=0&&t.fret+e<=Do));if(o===void 0)return null;let s=a.map(e=>{let t=e.fret+o;return{...e,fret:t,note:fe(e.string,t)}});return T?No(s,de(),Math.sign(i)):s};return{mode:e,setMode:t,difficulty:n,changeDifficulty:M,scaleTriadExercise:i,changeScaleTriadExercise:N,requestNewScale:le,question:o,selectedNotes:c,revealNames:u,answerState:m,answerMessage:g,guessAnswer:x,setGuessAnswer:S,selectedDegree:v,setSelectedDegree:y,audioEnabled:C,setAudioEnabled:w,requestNewQuestion:oe,handleToggleNote:pe,handleSubmit:()=>{let t=new Set(c.map(e=>`${e.string}-${e.fret}`));if(e===`Guess the Note`){let e=rr(x),t=F(o.highlightedPosition.note);if(e===null){_(`Enter a note name such as E, C#, Db, or g sharp.`);return}_(e===t?`Correct note.`:`Not quite. You entered ${x.trim()}; the highlighted note is ${o.highlightedPosition.note.replace(/\d+$/,``)}.`),h(`submitted`),d(!0);return}if(e===`Pentatonics`&&[`identify-degree`,`identify-fundamental`].includes(o.pentatonicExercise)){if(!v){_(`Choose a degree before submitting.`);return}let e=v===o.pentatonicAnswer;_(e?`Correct degree.`:`Not quite. You chose ${v}; the highlighted note is the ${o.pentatonicAnswer}.`),h(`submitted`),d(!0);return}if(c.length===0){_(`No notes selected. Select the note or notes requested by the question.`),h(`submitted`),d(!0);return}if(e===`Intervals`){let e=o.validPositions.length?(F(o.validPositions[0].note)-F(o.rootNote)+12)%12:null,t=Mo(c,o.rootNote),n=c.every(e=>F(e.note)===F(o.validPositions[0]?.note));_(n?`Correct interval.`:`Not quite. You selected: ${t||`no recognizable interval`}. Expected: ${ce[Object.keys(se).find(t=>se[t]===e)]??`the requested interval`}.`)}if(e===`Pentatonics`&&o.pentatonicExercise===`find-degree`){let e=new Set(o.validPositions.map(e=>F(e.note))),t=new Set(c.map(e=>F(e.note))),n=c.length>0&&[...t].every(t=>e.has(t))&&[...e].every(e=>t.has(e));_(n?`Correct ${o.pentatonicAnswer}.`:`Not quite. Find the ${o.pentatonicAnswer}; ${jo(c,e)}`)}if(e===`Fill in the Chords`){let e=new Set(c.map(e=>F(e.note))),n=new Set(o.chordPitchClasses),r=`${o.highlightedPosition.string}-${o.highlightedPosition.fret}`,i=c.length===n.size&&e.size===n.size&&[...e].every(e=>n.has(e)),a=t.has(r);_(i&&a?`Correct chord, including the highlighted note.`:`Not quite. ${jo(c,n)} The highlighted note must also be selected.`)}if(e===`Scale & Triads`&&o.scaleTriadExercise===`Highlight degree`){let e=new Set(o.targetStrings),t=c.map(e=>e.string),n=new Set(c.map(e=>F(e.note))),r=new Set(o.validPositions.map(e=>F(e.note))),i=c.length===3&&new Set(t).size===3&&t.every(t=>e.has(t))&&n.size===r.size&&[...n].every(e=>r.has(e));_(i?`Correct triad.`:`Not quite. ${jo(c,r,e)} Select one note on each requested string.`)}if(e===`Scale & Triads`&&o.scaleTriadExercise!==`Highlight degree`){let e=new Set(o.targetStrings),t=c.map(e=>e.string),n=new Set(c.map(e=>F(e.note))),r=new Set(o.validPositions.map(e=>F(e.note))),i=c.length===3&&new Set(t).size===3&&t.every(t=>e.has(t)),a=n.size===r.size&&[...n].every(e=>r.has(e));_(i&&a?`Correct triad and string set.`:`Not quite. ${jo(c,r,e)} The three notes must form one playable shape.`)}h(`submitted`),d(!0)},clearSelection:he,setRevealNames:d,setAnswerState:h,setAnswerMessage:_,explorerScaleLocked:T,setExplorerScaleLocked:E,explorerScaleType:D,setExplorerScaleType:O,explorerScaleRoot:k,setExplorerScaleRoot:A,explorerShift:ee,setExplorerShift:te,explorerShowAll:ne,setExplorerShowAll:re,applyExplorerShift:L,handleExplorerDrag:(e,t)=>{let n=ge(e,t);n&&l(n)},displayScaleDegrees:f,setDisplayScaleDegrees:p,displayScaleRoot:e===`Fretboard Explorer`?k:o.rootNote,displayScaleType:e===`Fretboard Explorer`?D:o.scaleType??`major`,explorerShowScale:j,setExplorerShowScale:ie,explorerScalePitchClasses:de(),toggleExplorerScaleLock:()=>{let e=!T;E(e),e&&l(e=>No(e,de()))},changeExplorerScaleType:e=>{O(e),T&&l(t=>No(t,de(e,k)))},changeExplorerScaleRoot:e=>{A(e),T&&l(t=>No(t,de(D,e)))},getExplorerDragPreview:ge}}function Fo(){let[e,t]=(0,b.useState)(null),[n,r]=(0,b.useState)(`Register & Intonation`),[i,a]=(0,b.useState)(`Guess the Note`),[o,s]=(0,b.useState)(`Patterns`),[c,l]=(0,b.useState)(`Interval Recognition`),[u,d]=(0,b.useState)(!0),[f,p]=(0,b.useState)(!1),[m,h]=(0,b.useState)(`both`),[g,_]=Ee(),v=Po(),y={guitar:e=>{v.setMode(e),v.requestNewQuestion(e)},trumpet:r,piano:a,drums:s,earTraining:l,theory:()=>{}},C=e===null?null:{guitar:v.mode,trumpet:n,piano:i,drums:o,earTraining:c,theory:`Browse topics`}[e],w=()=>d(!1),T=()=>p(!1),E=e=>{t(e),p(!1)},D=t=>{y[e]?.(t),d(!1)},O=e===`guitar`;return(0,x.jsxs)(`div`,{className:`app-root min-h-screen text-slate-100`,"data-instrument":e,children:[(0,x.jsx)(oe,{instrument:e,mode:C,guitarModes:Je,difficulty:v.difficulty,difficulties:O&&v.mode===`Fill in the Chords`?Ye:[],exercise:v.scaleTriadExercise,exercises:O&&v.mode===`Scale & Triads`?Xe:[],menuOpen:u,onOpenMenu:()=>d(!0),onCloseMenu:w,onInstrumentChange:E,onModeChange:D,onDifficultyChange:e=>{v.changeDifficulty(e),d(!1)},onExerciseChange:e=>{v.changeScaleTriadExercise(e),d(!1)}}),(0,x.jsx)(`div`,{className:`mx-auto max-w-7xl px-4 py-6 md:px-8`,children:e===null?(0,x.jsxs)(`section`,{className:`glass mx-auto max-w-md p-8 text-center`,children:[(0,x.jsx)(`p`,{className:`text-lg font-semibold text-white`,children:`Choose an instrument to begin`}),(0,x.jsx)(`p`,{className:`mt-2 text-sm text-slate-400`,children:`Open the menu and pick an instrument, then a mode.`}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>d(!0),className:`btn-accent mt-5 px-6 py-3 text-sm`,children:`Open menu`})]}):e===`trumpet`?(0,x.jsx)(er,{mode:n}):e===`piano`&&i===`Chord Builder`?(0,x.jsx)(_o,{instrument:`piano`},`piano-builder`):e===`piano`?(0,x.jsx)(wr,{mode:i},i):e===`drums`?o===`Metronome`?(0,x.jsx)(Eo,{}):(0,x.jsx)(So,{}):e===`earTraining`?(0,x.jsx)(Qr,{mode:c},c):e===`theory`?(0,x.jsx)(qa,{}):v.mode===`Chord Builder`?(0,x.jsx)(_o,{instrument:`guitar`},`guitar-builder`):v.mode===`Tuner`?(0,x.jsx)(yo,{}):(0,x.jsx)(_t,{...v,onGuessAnswerChange:e=>{v.setGuessAnswer(e),v.setAnswerState(`idle`),v.setAnswerMessage(``)},onToggleNote:v.handleToggleNote,onToggleReveal:()=>v.setRevealNames(e=>!e),onSelectDegree:e=>{v.setSelectedDegree(e),v.setAnswerState(`idle`),v.setAnswerMessage(``)},onSubmit:v.handleSubmit,onNewQuestion:()=>v.requestNewQuestion(v.mode),onNewScale:v.requestNewScale,onClearSelection:v.clearSelection,onOpenControls:()=>p(!0),explorerScaleLocked:v.explorerScaleLocked,onExplorerScaleLock:v.toggleExplorerScaleLock,explorerScaleType:v.explorerScaleType,onExplorerScaleTypeChange:v.changeExplorerScaleType,explorerScaleRoot:v.explorerScaleRoot,onExplorerScaleRootChange:v.changeExplorerScaleRoot,explorerShift:v.explorerShift,onExplorerShiftChange:v.setExplorerShift,onExplorerShiftApply:()=>v.applyExplorerShift(Number(v.explorerShift)),explorerShowAll:v.explorerShowAll,onExplorerShowAll:()=>v.setExplorerShowAll(e=>!e),explorerShowScale:v.explorerShowScale,onExplorerShowScale:()=>v.setExplorerShowScale(e=>!e),explorerScalePitchClasses:v.explorerScalePitchClasses,onExplorerDrag:v.handleExplorerDrag,getExplorerDragPreview:v.getExplorerDragPreview,displayScaleDegrees:v.displayScaleDegrees,onToggleDisplayScaleDegrees:()=>v.setDisplayScaleDegrees(e=>!e),displayScaleRoot:v.displayScaleRoot,displayScaleType:v.displayScaleType,intervalDisplay:m,showFretNumbers:g})}),O&&(0,x.jsx)(S,{open:f,onClose:T,title:`Controls`,children:(0,x.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:()=>v.setRevealNames(e=>!e),className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:v.revealNames?`Hide notes`:`Show notes`}),v.revealNames&&(0,x.jsxs)(`button`,{type:`button`,onClick:()=>v.setDisplayScaleDegrees(e=>!e),className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:[v.displayScaleDegrees?`Show notes`:`Show degrees`,` (`,v.displayScaleRoot,` `,v.displayScaleType===`minor`?`min`:`maj`,`)`]}),v.mode===`Intervals`&&(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`p`,{className:`mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400`,children:`Interval shown as`}),(0,x.jsx)(`div`,{className:`grid grid-cols-3 gap-2`,children:[[`both`,`Both`],[`name`,`Name`],[`semitones`,`Semitones`]].map(([e,t])=>(0,x.jsx)(`button`,{type:`button`,onClick:()=>h(e),"aria-pressed":m===e,className:`glass-btn px-2 py-3 text-sm font-semibold text-slate-100`,children:t},e))})]}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>_(e=>!e),"aria-pressed":g,className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:g?`Hide fret numbers`:`Show fret numbers`}),(0,x.jsxs)(`button`,{type:`button`,onClick:()=>v.setAudioEnabled(e=>!e),className:`glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100`,children:[`Audio `,v.audioEnabled?`ON`:`OFF`]})]})})]})}y.createRoot(document.getElementById(`root`)).render((0,x.jsx)(b.StrictMode,{children:(0,x.jsx)(Fo,{})}));