/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 354:
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
/*
 Modernizr 3.0.0pre (Custom Build) | MIT
*/
var aa=__webpack_require__(478),ca=__webpack_require__(178);function p(a){for(var b="https://reactjs.org/docs/error-decoder.html?invariant="+a,c=1;c<arguments.length;c++)b+="&args[]="+encodeURIComponent(arguments[c]);return"Minified React error #"+a+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var da=new Set,ea={};function fa(a,b){ha(a,b);ha(a+"Capture",b)}
function ha(a,b){ea[a]=b;for(a=0;a<b.length;a++)da.add(b[a])}
var ia=!("undefined"===typeof window||"undefined"===typeof window.document||"undefined"===typeof window.document.createElement),ja=Object.prototype.hasOwnProperty,ka=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,la=
{},ma={};function oa(a){if(ja.call(ma,a))return!0;if(ja.call(la,a))return!1;if(ka.test(a))return ma[a]=!0;la[a]=!0;return!1}function pa(a,b,c,d){if(null!==c&&0===c.type)return!1;switch(typeof b){case "function":case "symbol":return!0;case "boolean":if(d)return!1;if(null!==c)return!c.acceptsBooleans;a=a.toLowerCase().slice(0,5);return"data-"!==a&&"aria-"!==a;default:return!1}}
function qa(a,b,c,d){if(null===b||"undefined"===typeof b||pa(a,b,c,d))return!0;if(d)return!1;if(null!==c)switch(c.type){case 3:return!b;case 4:return!1===b;case 5:return isNaN(b);case 6:return isNaN(b)||1>b}return!1}function v(a,b,c,d,e,f,g){this.acceptsBooleans=2===b||3===b||4===b;this.attributeName=d;this.attributeNamespace=e;this.mustUseProperty=c;this.propertyName=a;this.type=b;this.sanitizeURL=f;this.removeEmptyString=g}var z={};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a){z[a]=new v(a,0,!1,a,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(a){var b=a[0];z[b]=new v(b,1,!1,a[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(a){z[a]=new v(a,2,!1,a.toLowerCase(),null,!1,!1)});
["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(a){z[a]=new v(a,2,!1,a,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a){z[a]=new v(a,3,!1,a.toLowerCase(),null,!1,!1)});
["checked","multiple","muted","selected"].forEach(function(a){z[a]=new v(a,3,!0,a,null,!1,!1)});["capture","download"].forEach(function(a){z[a]=new v(a,4,!1,a,null,!1,!1)});["cols","rows","size","span"].forEach(function(a){z[a]=new v(a,6,!1,a,null,!1,!1)});["rowSpan","start"].forEach(function(a){z[a]=new v(a,5,!1,a.toLowerCase(),null,!1,!1)});var ra=/[\-:]([a-z])/g;function sa(a){return a[1].toUpperCase()}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a){var b=a.replace(ra,
sa);z[b]=new v(b,1,!1,a,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a){var b=a.replace(ra,sa);z[b]=new v(b,1,!1,a,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(a){var b=a.replace(ra,sa);z[b]=new v(b,1,!1,a,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(a){z[a]=new v(a,1,!1,a.toLowerCase(),null,!1,!1)});
z.xlinkHref=new v("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(a){z[a]=new v(a,1,!1,a.toLowerCase(),null,!0,!0)});
function ta(a,b,c,d){var e=z.hasOwnProperty(b)?z[b]:null;if(null!==e?0!==e.type:d||!(2<b.length)||"o"!==b[0]&&"O"!==b[0]||"n"!==b[1]&&"N"!==b[1])qa(b,c,e,d)&&(c=null),d||null===e?oa(b)&&(null===c?a.removeAttribute(b):a.setAttribute(b,""+c)):e.mustUseProperty?a[e.propertyName]=null===c?3===e.type?!1:"":c:(b=e.attributeName,d=e.attributeNamespace,null===c?a.removeAttribute(b):(e=e.type,c=3===e||4===e&&!0===c?"":""+c,d?a.setAttributeNS(d,b,c):a.setAttribute(b,c)))}
var ua=aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,va=Symbol.for("react.element"),wa=Symbol.for("react.portal"),ya=Symbol.for("react.fragment"),za=Symbol.for("react.strict_mode"),Aa=Symbol.for("react.profiler"),Ba=Symbol.for("react.provider"),Ca=Symbol.for("react.context"),Da=Symbol.for("react.forward_ref"),Ea=Symbol.for("react.suspense"),Fa=Symbol.for("react.suspense_list"),Ga=Symbol.for("react.memo"),Ha=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");
var Ia=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var Ja=Symbol.iterator;function Ka(a){if(null===a||"object"!==typeof a)return null;a=Ja&&a[Ja]||a["@@iterator"];return"function"===typeof a?a:null}var A=Object.assign,La;function Ma(a){if(void 0===La)try{throw Error();}catch(c){var b=c.stack.trim().match(/\n( *(at )?)/);La=b&&b[1]||""}return"\n"+La+a}var Na=!1;
function Oa(a,b){if(!a||Na)return"";Na=!0;var c=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(b)if(b=function(){throw Error();},Object.defineProperty(b.prototype,"props",{set:function(){throw Error();}}),"object"===typeof Reflect&&Reflect.construct){try{Reflect.construct(b,[])}catch(l){var d=l}Reflect.construct(a,[],b)}else{try{b.call()}catch(l){d=l}a.call(b.prototype)}else{try{throw Error();}catch(l){d=l}a()}}catch(l){if(l&&d&&"string"===typeof l.stack){for(var e=l.stack.split("\n"),
f=d.stack.split("\n"),g=e.length-1,h=f.length-1;1<=g&&0<=h&&e[g]!==f[h];)h--;for(;1<=g&&0<=h;g--,h--)if(e[g]!==f[h]){if(1!==g||1!==h){do if(g--,h--,0>h||e[g]!==f[h]){var k="\n"+e[g].replace(" at new "," at ");a.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",a.displayName));return k}while(1<=g&&0<=h)}break}}}finally{Na=!1,Error.prepareStackTrace=c}return(a=a?a.displayName||a.name:"")?Ma(a):""}
function Pa(a){switch(a.tag){case 5:return Ma(a.type);case 16:return Ma("Lazy");case 13:return Ma("Suspense");case 19:return Ma("SuspenseList");case 0:case 2:case 15:return a=Oa(a.type,!1),a;case 11:return a=Oa(a.type.render,!1),a;case 1:return a=Oa(a.type,!0),a;default:return""}}
function Qa(a){if(null==a)return null;if("function"===typeof a)return a.displayName||a.name||null;if("string"===typeof a)return a;switch(a){case ya:return"Fragment";case wa:return"Portal";case Aa:return"Profiler";case za:return"StrictMode";case Ea:return"Suspense";case Fa:return"SuspenseList"}if("object"===typeof a)switch(a.$$typeof){case Ca:return(a.displayName||"Context")+".Consumer";case Ba:return(a._context.displayName||"Context")+".Provider";case Da:var b=a.render;a=a.displayName;a||(a=b.displayName||
b.name||"",a=""!==a?"ForwardRef("+a+")":"ForwardRef");return a;case Ga:return b=a.displayName||null,null!==b?b:Qa(a.type)||"Memo";case Ha:b=a._payload;a=a._init;try{return Qa(a(b))}catch(c){}}return null}
function Ra(a){var b=a.type;switch(a.tag){case 24:return"Cache";case 9:return(b.displayName||"Context")+".Consumer";case 10:return(b._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return a=b.render,a=a.displayName||a.name||"",b.displayName||(""!==a?"ForwardRef("+a+")":"ForwardRef");case 7:return"Fragment";case 5:return b;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Qa(b);case 8:return b===za?"StrictMode":"Mode";case 22:return"Offscreen";
case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if("function"===typeof b)return b.displayName||b.name||null;if("string"===typeof b)return b}return null}function Sa(a){switch(typeof a){case "boolean":case "number":case "string":case "undefined":return a;case "object":return a;default:return""}}
function Ta(a){var b=a.type;return(a=a.nodeName)&&"input"===a.toLowerCase()&&("checkbox"===b||"radio"===b)}
function Ua(a){var b=Ta(a)?"checked":"value",c=Object.getOwnPropertyDescriptor(a.constructor.prototype,b),d=""+a[b];if(!a.hasOwnProperty(b)&&"undefined"!==typeof c&&"function"===typeof c.get&&"function"===typeof c.set){var e=c.get,f=c.set;Object.defineProperty(a,b,{configurable:!0,get:function(){return e.call(this)},set:function(a){d=""+a;f.call(this,a)}});Object.defineProperty(a,b,{enumerable:c.enumerable});return{getValue:function(){return d},setValue:function(a){d=""+a},stopTracking:function(){a._valueTracker=
null;delete a[b]}}}}function Va(a){a._valueTracker||(a._valueTracker=Ua(a))}function Wa(a){if(!a)return!1;var b=a._valueTracker;if(!b)return!0;var c=b.getValue();var d="";a&&(d=Ta(a)?a.checked?"true":"false":a.value);a=d;return a!==c?(b.setValue(a),!0):!1}function Xa(a){a=a||("undefined"!==typeof document?document:void 0);if("undefined"===typeof a)return null;try{return a.activeElement||a.body}catch(b){return a.body}}
function Ya(a,b){var c=b.checked;return A({},b,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:null!=c?c:a._wrapperState.initialChecked})}function Za(a,b){var c=null==b.defaultValue?"":b.defaultValue,d=null!=b.checked?b.checked:b.defaultChecked;c=Sa(null!=b.value?b.value:c);a._wrapperState={initialChecked:d,initialValue:c,controlled:"checkbox"===b.type||"radio"===b.type?null!=b.checked:null!=b.value}}function ab(a,b){b=b.checked;null!=b&&ta(a,"checked",b,!1)}
function bb(a,b){ab(a,b);var c=Sa(b.value),d=b.type;if(null!=c)if("number"===d){if(0===c&&""===a.value||a.value!=c)a.value=""+c}else a.value!==""+c&&(a.value=""+c);else if("submit"===d||"reset"===d){a.removeAttribute("value");return}b.hasOwnProperty("value")?cb(a,b.type,c):b.hasOwnProperty("defaultValue")&&cb(a,b.type,Sa(b.defaultValue));null==b.checked&&null!=b.defaultChecked&&(a.defaultChecked=!!b.defaultChecked)}
function db(a,b,c){if(b.hasOwnProperty("value")||b.hasOwnProperty("defaultValue")){var d=b.type;if(!("submit"!==d&&"reset"!==d||void 0!==b.value&&null!==b.value))return;b=""+a._wrapperState.initialValue;c||b===a.value||(a.value=b);a.defaultValue=b}c=a.name;""!==c&&(a.name="");a.defaultChecked=!!a._wrapperState.initialChecked;""!==c&&(a.name=c)}
function cb(a,b,c){if("number"!==b||Xa(a.ownerDocument)!==a)null==c?a.defaultValue=""+a._wrapperState.initialValue:a.defaultValue!==""+c&&(a.defaultValue=""+c)}var eb=Array.isArray;
function fb(a,b,c,d){a=a.options;if(b){b={};for(var e=0;e<c.length;e++)b["$"+c[e]]=!0;for(c=0;c<a.length;c++)e=b.hasOwnProperty("$"+a[c].value),a[c].selected!==e&&(a[c].selected=e),e&&d&&(a[c].defaultSelected=!0)}else{c=""+Sa(c);b=null;for(e=0;e<a.length;e++){if(a[e].value===c){a[e].selected=!0;d&&(a[e].defaultSelected=!0);return}null!==b||a[e].disabled||(b=a[e])}null!==b&&(b.selected=!0)}}
function gb(a,b){if(null!=b.dangerouslySetInnerHTML)throw Error(p(91));return A({},b,{value:void 0,defaultValue:void 0,children:""+a._wrapperState.initialValue})}function hb(a,b){var c=b.value;if(null==c){c=b.children;b=b.defaultValue;if(null!=c){if(null!=b)throw Error(p(92));if(eb(c)){if(1<c.length)throw Error(p(93));c=c[0]}b=c}null==b&&(b="");c=b}a._wrapperState={initialValue:Sa(c)}}
function ib(a,b){var c=Sa(b.value),d=Sa(b.defaultValue);null!=c&&(c=""+c,c!==a.value&&(a.value=c),null==b.defaultValue&&a.defaultValue!==c&&(a.defaultValue=c));null!=d&&(a.defaultValue=""+d)}function jb(a){var b=a.textContent;b===a._wrapperState.initialValue&&""!==b&&null!==b&&(a.value=b)}function kb(a){switch(a){case "svg":return"http://www.w3.org/2000/svg";case "math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}
function lb(a,b){return null==a||"http://www.w3.org/1999/xhtml"===a?kb(b):"http://www.w3.org/2000/svg"===a&&"foreignObject"===b?"http://www.w3.org/1999/xhtml":a}
var mb,nb=function(a){return"undefined"!==typeof MSApp&&MSApp.execUnsafeLocalFunction?function(b,c,d,e){MSApp.execUnsafeLocalFunction(function(){return a(b,c,d,e)})}:a}(function(a,b){if("http://www.w3.org/2000/svg"!==a.namespaceURI||"innerHTML"in a)a.innerHTML=b;else{mb=mb||document.createElement("div");mb.innerHTML="<svg>"+b.valueOf().toString()+"</svg>";for(b=mb.firstChild;a.firstChild;)a.removeChild(a.firstChild);for(;b.firstChild;)a.appendChild(b.firstChild)}});
function ob(a,b){if(b){var c=a.firstChild;if(c&&c===a.lastChild&&3===c.nodeType){c.nodeValue=b;return}}a.textContent=b}
var pb={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,
zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qb=["Webkit","ms","Moz","O"];Object.keys(pb).forEach(function(a){qb.forEach(function(b){b=b+a.charAt(0).toUpperCase()+a.substring(1);pb[b]=pb[a]})});function rb(a,b,c){return null==b||"boolean"===typeof b||""===b?"":c||"number"!==typeof b||0===b||pb.hasOwnProperty(a)&&pb[a]?(""+b).trim():b+"px"}
function sb(a,b){a=a.style;for(var c in b)if(b.hasOwnProperty(c)){var d=0===c.indexOf("--"),e=rb(c,b[c],d);"float"===c&&(c="cssFloat");d?a.setProperty(c,e):a[c]=e}}var tb=A({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});
function ub(a,b){if(b){if(tb[a]&&(null!=b.children||null!=b.dangerouslySetInnerHTML))throw Error(p(137,a));if(null!=b.dangerouslySetInnerHTML){if(null!=b.children)throw Error(p(60));if("object"!==typeof b.dangerouslySetInnerHTML||!("__html"in b.dangerouslySetInnerHTML))throw Error(p(61));}if(null!=b.style&&"object"!==typeof b.style)throw Error(p(62));}}
function vb(a,b){if(-1===a.indexOf("-"))return"string"===typeof b.is;switch(a){case "annotation-xml":case "color-profile":case "font-face":case "font-face-src":case "font-face-uri":case "font-face-format":case "font-face-name":case "missing-glyph":return!1;default:return!0}}var wb=null;function xb(a){a=a.target||a.srcElement||window;a.correspondingUseElement&&(a=a.correspondingUseElement);return 3===a.nodeType?a.parentNode:a}var yb=null,zb=null,Ab=null;
function Bb(a){if(a=Cb(a)){if("function"!==typeof yb)throw Error(p(280));var b=a.stateNode;b&&(b=Db(b),yb(a.stateNode,a.type,b))}}function Eb(a){zb?Ab?Ab.push(a):Ab=[a]:zb=a}function Fb(){if(zb){var a=zb,b=Ab;Ab=zb=null;Bb(a);if(b)for(a=0;a<b.length;a++)Bb(b[a])}}function Gb(a,b){return a(b)}function Hb(){}var Ib=!1;function Jb(a,b,c){if(Ib)return a(b,c);Ib=!0;try{return Gb(a,b,c)}finally{if(Ib=!1,null!==zb||null!==Ab)Hb(),Fb()}}
function Kb(a,b){var c=a.stateNode;if(null===c)return null;var d=Db(c);if(null===d)return null;c=d[b];a:switch(b){case "onClick":case "onClickCapture":case "onDoubleClick":case "onDoubleClickCapture":case "onMouseDown":case "onMouseDownCapture":case "onMouseMove":case "onMouseMoveCapture":case "onMouseUp":case "onMouseUpCapture":case "onMouseEnter":(d=!d.disabled)||(a=a.type,d=!("button"===a||"input"===a||"select"===a||"textarea"===a));a=!d;break a;default:a=!1}if(a)return null;if(c&&"function"!==
typeof c)throw Error(p(231,b,typeof c));return c}var Lb=!1;if(ia)try{var Mb={};Object.defineProperty(Mb,"passive",{get:function(){Lb=!0}});window.addEventListener("test",Mb,Mb);window.removeEventListener("test",Mb,Mb)}catch(a){Lb=!1}function Nb(a,b,c,d,e,f,g,h,k){var l=Array.prototype.slice.call(arguments,3);try{b.apply(c,l)}catch(m){this.onError(m)}}var Ob=!1,Pb=null,Qb=!1,Rb=null,Sb={onError:function(a){Ob=!0;Pb=a}};function Tb(a,b,c,d,e,f,g,h,k){Ob=!1;Pb=null;Nb.apply(Sb,arguments)}
function Ub(a,b,c,d,e,f,g,h,k){Tb.apply(this,arguments);if(Ob){if(Ob){var l=Pb;Ob=!1;Pb=null}else throw Error(p(198));Qb||(Qb=!0,Rb=l)}}function Vb(a){var b=a,c=a;if(a.alternate)for(;b.return;)b=b.return;else{a=b;do b=a,0!==(b.flags&4098)&&(c=b.return),a=b.return;while(a)}return 3===b.tag?c:null}function Wb(a){if(13===a.tag){var b=a.memoizedState;null===b&&(a=a.alternate,null!==a&&(b=a.memoizedState));if(null!==b)return b.dehydrated}return null}function Xb(a){if(Vb(a)!==a)throw Error(p(188));}
function Yb(a){var b=a.alternate;if(!b){b=Vb(a);if(null===b)throw Error(p(188));return b!==a?null:a}for(var c=a,d=b;;){var e=c.return;if(null===e)break;var f=e.alternate;if(null===f){d=e.return;if(null!==d){c=d;continue}break}if(e.child===f.child){for(f=e.child;f;){if(f===c)return Xb(e),a;if(f===d)return Xb(e),b;f=f.sibling}throw Error(p(188));}if(c.return!==d.return)c=e,d=f;else{for(var g=!1,h=e.child;h;){if(h===c){g=!0;c=e;d=f;break}if(h===d){g=!0;d=e;c=f;break}h=h.sibling}if(!g){for(h=f.child;h;){if(h===
c){g=!0;c=f;d=e;break}if(h===d){g=!0;d=f;c=e;break}h=h.sibling}if(!g)throw Error(p(189));}}if(c.alternate!==d)throw Error(p(190));}if(3!==c.tag)throw Error(p(188));return c.stateNode.current===c?a:b}function Zb(a){a=Yb(a);return null!==a?$b(a):null}function $b(a){if(5===a.tag||6===a.tag)return a;for(a=a.child;null!==a;){var b=$b(a);if(null!==b)return b;a=a.sibling}return null}
var ac=ca.unstable_scheduleCallback,bc=ca.unstable_cancelCallback,cc=ca.unstable_shouldYield,dc=ca.unstable_requestPaint,B=ca.unstable_now,ec=ca.unstable_getCurrentPriorityLevel,fc=ca.unstable_ImmediatePriority,gc=ca.unstable_UserBlockingPriority,hc=ca.unstable_NormalPriority,ic=ca.unstable_LowPriority,jc=ca.unstable_IdlePriority,kc=null,lc=null;function mc(a){if(lc&&"function"===typeof lc.onCommitFiberRoot)try{lc.onCommitFiberRoot(kc,a,void 0,128===(a.current.flags&128))}catch(b){}}
var oc=Math.clz32?Math.clz32:nc,pc=Math.log,qc=Math.LN2;function nc(a){a>>>=0;return 0===a?32:31-(pc(a)/qc|0)|0}var rc=64,sc=4194304;
function tc(a){switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return a&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;
default:return a}}function uc(a,b){var c=a.pendingLanes;if(0===c)return 0;var d=0,e=a.suspendedLanes,f=a.pingedLanes,g=c&268435455;if(0!==g){var h=g&~e;0!==h?d=tc(h):(f&=g,0!==f&&(d=tc(f)))}else g=c&~e,0!==g?d=tc(g):0!==f&&(d=tc(f));if(0===d)return 0;if(0!==b&&b!==d&&0===(b&e)&&(e=d&-d,f=b&-b,e>=f||16===e&&0!==(f&4194240)))return b;0!==(d&4)&&(d|=c&16);b=a.entangledLanes;if(0!==b)for(a=a.entanglements,b&=d;0<b;)c=31-oc(b),e=1<<c,d|=a[c],b&=~e;return d}
function vc(a,b){switch(a){case 1:case 2:case 4:return b+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return b+5E3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}
function wc(a,b){for(var c=a.suspendedLanes,d=a.pingedLanes,e=a.expirationTimes,f=a.pendingLanes;0<f;){var g=31-oc(f),h=1<<g,k=e[g];if(-1===k){if(0===(h&c)||0!==(h&d))e[g]=vc(h,b)}else k<=b&&(a.expiredLanes|=h);f&=~h}}function xc(a){a=a.pendingLanes&-1073741825;return 0!==a?a:a&1073741824?1073741824:0}function yc(){var a=rc;rc<<=1;0===(rc&4194240)&&(rc=64);return a}function zc(a){for(var b=[],c=0;31>c;c++)b.push(a);return b}
function Ac(a,b,c){a.pendingLanes|=b;536870912!==b&&(a.suspendedLanes=0,a.pingedLanes=0);a=a.eventTimes;b=31-oc(b);a[b]=c}function Bc(a,b){var c=a.pendingLanes&~b;a.pendingLanes=b;a.suspendedLanes=0;a.pingedLanes=0;a.expiredLanes&=b;a.mutableReadLanes&=b;a.entangledLanes&=b;b=a.entanglements;var d=a.eventTimes;for(a=a.expirationTimes;0<c;){var e=31-oc(c),f=1<<e;b[e]=0;d[e]=-1;a[e]=-1;c&=~f}}
function Cc(a,b){var c=a.entangledLanes|=b;for(a=a.entanglements;c;){var d=31-oc(c),e=1<<d;e&b|a[d]&b&&(a[d]|=b);c&=~e}}var C=0;function Dc(a){a&=-a;return 1<a?4<a?0!==(a&268435455)?16:536870912:4:1}var Ec,Fc,Gc,Hc,Ic,Jc=!1,Kc=[],Lc=null,Mc=null,Nc=null,Oc=new Map,Pc=new Map,Qc=[],Rc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(a,b){switch(a){case "focusin":case "focusout":Lc=null;break;case "dragenter":case "dragleave":Mc=null;break;case "mouseover":case "mouseout":Nc=null;break;case "pointerover":case "pointerout":Oc.delete(b.pointerId);break;case "gotpointercapture":case "lostpointercapture":Pc.delete(b.pointerId)}}
function Tc(a,b,c,d,e,f){if(null===a||a.nativeEvent!==f)return a={blockedOn:b,domEventName:c,eventSystemFlags:d,nativeEvent:f,targetContainers:[e]},null!==b&&(b=Cb(b),null!==b&&Fc(b)),a;a.eventSystemFlags|=d;b=a.targetContainers;null!==e&&-1===b.indexOf(e)&&b.push(e);return a}
function Uc(a,b,c,d,e){switch(b){case "focusin":return Lc=Tc(Lc,a,b,c,d,e),!0;case "dragenter":return Mc=Tc(Mc,a,b,c,d,e),!0;case "mouseover":return Nc=Tc(Nc,a,b,c,d,e),!0;case "pointerover":var f=e.pointerId;Oc.set(f,Tc(Oc.get(f)||null,a,b,c,d,e));return!0;case "gotpointercapture":return f=e.pointerId,Pc.set(f,Tc(Pc.get(f)||null,a,b,c,d,e)),!0}return!1}
function Vc(a){var b=Wc(a.target);if(null!==b){var c=Vb(b);if(null!==c)if(b=c.tag,13===b){if(b=Wb(c),null!==b){a.blockedOn=b;Ic(a.priority,function(){Gc(c)});return}}else if(3===b&&c.stateNode.current.memoizedState.isDehydrated){a.blockedOn=3===c.tag?c.stateNode.containerInfo:null;return}}a.blockedOn=null}
function Xc(a){if(null!==a.blockedOn)return!1;for(var b=a.targetContainers;0<b.length;){var c=Yc(a.domEventName,a.eventSystemFlags,b[0],a.nativeEvent);if(null===c){c=a.nativeEvent;var d=new c.constructor(c.type,c);wb=d;c.target.dispatchEvent(d);wb=null}else return b=Cb(c),null!==b&&Fc(b),a.blockedOn=c,!1;b.shift()}return!0}function Zc(a,b,c){Xc(a)&&c.delete(b)}function $c(){Jc=!1;null!==Lc&&Xc(Lc)&&(Lc=null);null!==Mc&&Xc(Mc)&&(Mc=null);null!==Nc&&Xc(Nc)&&(Nc=null);Oc.forEach(Zc);Pc.forEach(Zc)}
function ad(a,b){a.blockedOn===b&&(a.blockedOn=null,Jc||(Jc=!0,ca.unstable_scheduleCallback(ca.unstable_NormalPriority,$c)))}
function bd(a){function b(b){return ad(b,a)}if(0<Kc.length){ad(Kc[0],a);for(var c=1;c<Kc.length;c++){var d=Kc[c];d.blockedOn===a&&(d.blockedOn=null)}}null!==Lc&&ad(Lc,a);null!==Mc&&ad(Mc,a);null!==Nc&&ad(Nc,a);Oc.forEach(b);Pc.forEach(b);for(c=0;c<Qc.length;c++)d=Qc[c],d.blockedOn===a&&(d.blockedOn=null);for(;0<Qc.length&&(c=Qc[0],null===c.blockedOn);)Vc(c),null===c.blockedOn&&Qc.shift()}var cd=ua.ReactCurrentBatchConfig,dd=!0;
function ed(a,b,c,d){var e=C,f=cd.transition;cd.transition=null;try{C=1,fd(a,b,c,d)}finally{C=e,cd.transition=f}}function gd(a,b,c,d){var e=C,f=cd.transition;cd.transition=null;try{C=4,fd(a,b,c,d)}finally{C=e,cd.transition=f}}
function fd(a,b,c,d){if(dd){var e=Yc(a,b,c,d);if(null===e)hd(a,b,d,id,c),Sc(a,d);else if(Uc(e,a,b,c,d))d.stopPropagation();else if(Sc(a,d),b&4&&-1<Rc.indexOf(a)){for(;null!==e;){var f=Cb(e);null!==f&&Ec(f);f=Yc(a,b,c,d);null===f&&hd(a,b,d,id,c);if(f===e)break;e=f}null!==e&&d.stopPropagation()}else hd(a,b,d,null,c)}}var id=null;
function Yc(a,b,c,d){id=null;a=xb(d);a=Wc(a);if(null!==a)if(b=Vb(a),null===b)a=null;else if(c=b.tag,13===c){a=Wb(b);if(null!==a)return a;a=null}else if(3===c){if(b.stateNode.current.memoizedState.isDehydrated)return 3===b.tag?b.stateNode.containerInfo:null;a=null}else b!==a&&(a=null);id=a;return null}
function jd(a){switch(a){case "cancel":case "click":case "close":case "contextmenu":case "copy":case "cut":case "auxclick":case "dblclick":case "dragend":case "dragstart":case "drop":case "focusin":case "focusout":case "input":case "invalid":case "keydown":case "keypress":case "keyup":case "mousedown":case "mouseup":case "paste":case "pause":case "play":case "pointercancel":case "pointerdown":case "pointerup":case "ratechange":case "reset":case "resize":case "seeked":case "submit":case "touchcancel":case "touchend":case "touchstart":case "volumechange":case "change":case "selectionchange":case "textInput":case "compositionstart":case "compositionend":case "compositionupdate":case "beforeblur":case "afterblur":case "beforeinput":case "blur":case "fullscreenchange":case "focus":case "hashchange":case "popstate":case "select":case "selectstart":return 1;case "drag":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "mousemove":case "mouseout":case "mouseover":case "pointermove":case "pointerout":case "pointerover":case "scroll":case "toggle":case "touchmove":case "wheel":case "mouseenter":case "mouseleave":case "pointerenter":case "pointerleave":return 4;
case "message":switch(ec()){case fc:return 1;case gc:return 4;case hc:case ic:return 16;case jc:return 536870912;default:return 16}default:return 16}}var kd=null,ld=null,md=null;function nd(){if(md)return md;var a,b=ld,c=b.length,d,e="value"in kd?kd.value:kd.textContent,f=e.length;for(a=0;a<c&&b[a]===e[a];a++);var g=c-a;for(d=1;d<=g&&b[c-d]===e[f-d];d++);return md=e.slice(a,1<d?1-d:void 0)}
function od(a){var b=a.keyCode;"charCode"in a?(a=a.charCode,0===a&&13===b&&(a=13)):a=b;10===a&&(a=13);return 32<=a||13===a?a:0}function pd(){return!0}function qd(){return!1}
function rd(a){function b(b,d,e,f,g){this._reactName=b;this._targetInst=e;this.type=d;this.nativeEvent=f;this.target=g;this.currentTarget=null;for(var c in a)a.hasOwnProperty(c)&&(b=a[c],this[c]=b?b(f):f[c]);this.isDefaultPrevented=(null!=f.defaultPrevented?f.defaultPrevented:!1===f.returnValue)?pd:qd;this.isPropagationStopped=qd;return this}A(b.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():"unknown"!==typeof a.returnValue&&
(a.returnValue=!1),this.isDefaultPrevented=pd)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():"unknown"!==typeof a.cancelBubble&&(a.cancelBubble=!0),this.isPropagationStopped=pd)},persist:function(){},isPersistent:pd});return b}
var sd={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},td=rd(sd),ud=A({},sd,{view:0,detail:0}),vd=rd(ud),wd,xd,yd,Ad=A({},ud,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zd,button:0,buttons:0,relatedTarget:function(a){return void 0===a.relatedTarget?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){if("movementX"in
a)return a.movementX;a!==yd&&(yd&&"mousemove"===a.type?(wd=a.screenX-yd.screenX,xd=a.screenY-yd.screenY):xd=wd=0,yd=a);return wd},movementY:function(a){return"movementY"in a?a.movementY:xd}}),Bd=rd(Ad),Cd=A({},Ad,{dataTransfer:0}),Dd=rd(Cd),Ed=A({},ud,{relatedTarget:0}),Fd=rd(Ed),Gd=A({},sd,{animationName:0,elapsedTime:0,pseudoElement:0}),Hd=rd(Gd),Id=A({},sd,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),Jd=rd(Id),Kd=A({},sd,{data:0}),Ld=rd(Kd),Md={Esc:"Escape",
Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Nd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",
119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Od={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Pd(a){var b=this.nativeEvent;return b.getModifierState?b.getModifierState(a):(a=Od[a])?!!b[a]:!1}function zd(){return Pd}
var Qd=A({},ud,{key:function(a){if(a.key){var b=Md[a.key]||a.key;if("Unidentified"!==b)return b}return"keypress"===a.type?(a=od(a),13===a?"Enter":String.fromCharCode(a)):"keydown"===a.type||"keyup"===a.type?Nd[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zd,charCode:function(a){return"keypress"===a.type?od(a):0},keyCode:function(a){return"keydown"===a.type||"keyup"===a.type?a.keyCode:0},which:function(a){return"keypress"===
a.type?od(a):"keydown"===a.type||"keyup"===a.type?a.keyCode:0}}),Rd=rd(Qd),Sd=A({},Ad,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Td=rd(Sd),Ud=A({},ud,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zd}),Vd=rd(Ud),Wd=A({},sd,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xd=rd(Wd),Yd=A({},Ad,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},
deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),Zd=rd(Yd),$d=[9,13,27,32],ae=ia&&"CompositionEvent"in window,be=null;ia&&"documentMode"in document&&(be=document.documentMode);var ce=ia&&"TextEvent"in window&&!be,de=ia&&(!ae||be&&8<be&&11>=be),ee=String.fromCharCode(32),fe=!1;
function ge(a,b){switch(a){case "keyup":return-1!==$d.indexOf(b.keyCode);case "keydown":return 229!==b.keyCode;case "keypress":case "mousedown":case "focusout":return!0;default:return!1}}function he(a){a=a.detail;return"object"===typeof a&&"data"in a?a.data:null}var ie=!1;function je(a,b){switch(a){case "compositionend":return he(b);case "keypress":if(32!==b.which)return null;fe=!0;return ee;case "textInput":return a=b.data,a===ee&&fe?null:a;default:return null}}
function ke(a,b){if(ie)return"compositionend"===a||!ae&&ge(a,b)?(a=nd(),md=ld=kd=null,ie=!1,a):null;switch(a){case "paste":return null;case "keypress":if(!(b.ctrlKey||b.altKey||b.metaKey)||b.ctrlKey&&b.altKey){if(b.char&&1<b.char.length)return b.char;if(b.which)return String.fromCharCode(b.which)}return null;case "compositionend":return de&&"ko"!==b.locale?null:b.data;default:return null}}
var le={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function me(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return"input"===b?!!le[a.type]:"textarea"===b?!0:!1}function ne(a,b,c,d){Eb(d);b=oe(b,"onChange");0<b.length&&(c=new td("onChange","change",null,c,d),a.push({event:c,listeners:b}))}var pe=null,qe=null;function re(a){se(a,0)}function te(a){var b=ue(a);if(Wa(b))return a}
function ve(a,b){if("change"===a)return b}var we=!1;if(ia){var xe;if(ia){var ye="oninput"in document;if(!ye){var ze=document.createElement("div");ze.setAttribute("oninput","return;");ye="function"===typeof ze.oninput}xe=ye}else xe=!1;we=xe&&(!document.documentMode||9<document.documentMode)}function Ae(){pe&&(pe.detachEvent("onpropertychange",Be),qe=pe=null)}function Be(a){if("value"===a.propertyName&&te(qe)){var b=[];ne(b,qe,a,xb(a));Jb(re,b)}}
function Ce(a,b,c){"focusin"===a?(Ae(),pe=b,qe=c,pe.attachEvent("onpropertychange",Be)):"focusout"===a&&Ae()}function De(a){if("selectionchange"===a||"keyup"===a||"keydown"===a)return te(qe)}function Ee(a,b){if("click"===a)return te(b)}function Fe(a,b){if("input"===a||"change"===a)return te(b)}function Ge(a,b){return a===b&&(0!==a||1/a===1/b)||a!==a&&b!==b}var He="function"===typeof Object.is?Object.is:Ge;
function Ie(a,b){if(He(a,b))return!0;if("object"!==typeof a||null===a||"object"!==typeof b||null===b)return!1;var c=Object.keys(a),d=Object.keys(b);if(c.length!==d.length)return!1;for(d=0;d<c.length;d++){var e=c[d];if(!ja.call(b,e)||!He(a[e],b[e]))return!1}return!0}function Je(a){for(;a&&a.firstChild;)a=a.firstChild;return a}
function Ke(a,b){var c=Je(a);a=0;for(var d;c;){if(3===c.nodeType){d=a+c.textContent.length;if(a<=b&&d>=b)return{node:c,offset:b-a};a=d}a:{for(;c;){if(c.nextSibling){c=c.nextSibling;break a}c=c.parentNode}c=void 0}c=Je(c)}}function Le(a,b){return a&&b?a===b?!0:a&&3===a.nodeType?!1:b&&3===b.nodeType?Le(a,b.parentNode):"contains"in a?a.contains(b):a.compareDocumentPosition?!!(a.compareDocumentPosition(b)&16):!1:!1}
function Me(){for(var a=window,b=Xa();b instanceof a.HTMLIFrameElement;){try{var c="string"===typeof b.contentWindow.location.href}catch(d){c=!1}if(c)a=b.contentWindow;else break;b=Xa(a.document)}return b}function Ne(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return b&&("input"===b&&("text"===a.type||"search"===a.type||"tel"===a.type||"url"===a.type||"password"===a.type)||"textarea"===b||"true"===a.contentEditable)}
function Oe(a){var b=Me(),c=a.focusedElem,d=a.selectionRange;if(b!==c&&c&&c.ownerDocument&&Le(c.ownerDocument.documentElement,c)){if(null!==d&&Ne(c))if(b=d.start,a=d.end,void 0===a&&(a=b),"selectionStart"in c)c.selectionStart=b,c.selectionEnd=Math.min(a,c.value.length);else if(a=(b=c.ownerDocument||document)&&b.defaultView||window,a.getSelection){a=a.getSelection();var e=c.textContent.length,f=Math.min(d.start,e);d=void 0===d.end?f:Math.min(d.end,e);!a.extend&&f>d&&(e=d,d=f,f=e);e=Ke(c,f);var g=Ke(c,
d);e&&g&&(1!==a.rangeCount||a.anchorNode!==e.node||a.anchorOffset!==e.offset||a.focusNode!==g.node||a.focusOffset!==g.offset)&&(b=b.createRange(),b.setStart(e.node,e.offset),a.removeAllRanges(),f>d?(a.addRange(b),a.extend(g.node,g.offset)):(b.setEnd(g.node,g.offset),a.addRange(b)))}b=[];for(a=c;a=a.parentNode;)1===a.nodeType&&b.push({element:a,left:a.scrollLeft,top:a.scrollTop});"function"===typeof c.focus&&c.focus();for(c=0;c<b.length;c++)a=b[c],a.element.scrollLeft=a.left,a.element.scrollTop=a.top}}
var Pe=ia&&"documentMode"in document&&11>=document.documentMode,Qe=null,Re=null,Se=null,Te=!1;
function Ue(a,b,c){var d=c.window===c?c.document:9===c.nodeType?c:c.ownerDocument;Te||null==Qe||Qe!==Xa(d)||(d=Qe,"selectionStart"in d&&Ne(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),Se&&Ie(Se,d)||(Se=d,d=oe(Re,"onSelect"),0<d.length&&(b=new td("onSelect","select",null,b,c),a.push({event:b,listeners:d}),b.target=Qe)))}
function Ve(a,b){var c={};c[a.toLowerCase()]=b.toLowerCase();c["Webkit"+a]="webkit"+b;c["Moz"+a]="moz"+b;return c}var We={animationend:Ve("Animation","AnimationEnd"),animationiteration:Ve("Animation","AnimationIteration"),animationstart:Ve("Animation","AnimationStart"),transitionend:Ve("Transition","TransitionEnd")},Xe={},Ye={};
ia&&(Ye=document.createElement("div").style,"AnimationEvent"in window||(delete We.animationend.animation,delete We.animationiteration.animation,delete We.animationstart.animation),"TransitionEvent"in window||delete We.transitionend.transition);function Ze(a){if(Xe[a])return Xe[a];if(!We[a])return a;var b=We[a],c;for(c in b)if(b.hasOwnProperty(c)&&c in Ye)return Xe[a]=b[c];return a}var $e=Ze("animationend"),af=Ze("animationiteration"),bf=Ze("animationstart"),cf=Ze("transitionend"),df=new Map,ef="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ff(a,b){df.set(a,b);fa(b,[a])}for(var gf=0;gf<ef.length;gf++){var hf=ef[gf],jf=hf.toLowerCase(),kf=hf[0].toUpperCase()+hf.slice(1);ff(jf,"on"+kf)}ff($e,"onAnimationEnd");ff(af,"onAnimationIteration");ff(bf,"onAnimationStart");ff("dblclick","onDoubleClick");ff("focusin","onFocus");ff("focusout","onBlur");ff(cf,"onTransitionEnd");ha("onMouseEnter",["mouseout","mouseover"]);ha("onMouseLeave",["mouseout","mouseover"]);ha("onPointerEnter",["pointerout","pointerover"]);
ha("onPointerLeave",["pointerout","pointerover"]);fa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fa("onBeforeInput",["compositionend","keypress","textInput","paste"]);fa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var lf="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mf=new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(a,b,c){var d=a.type||"unknown-event";a.currentTarget=c;Ub(d,b,void 0,a);a.currentTarget=null}
function se(a,b){b=0!==(b&4);for(var c=0;c<a.length;c++){var d=a[c],e=d.event;d=d.listeners;a:{var f=void 0;if(b)for(var g=d.length-1;0<=g;g--){var h=d[g],k=h.instance,l=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;nf(e,h,l);f=k}else for(g=0;g<d.length;g++){h=d[g];k=h.instance;l=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;nf(e,h,l);f=k}}}if(Qb)throw a=Rb,Qb=!1,Rb=null,a;}
function D(a,b){var c=b[of];void 0===c&&(c=b[of]=new Set);var d=a+"__bubble";c.has(d)||(pf(b,a,2,!1),c.add(d))}function qf(a,b,c){var d=0;b&&(d|=4);pf(c,a,d,b)}var rf="_reactListening"+Math.random().toString(36).slice(2);function sf(a){if(!a[rf]){a[rf]=!0;da.forEach(function(b){"selectionchange"!==b&&(mf.has(b)||qf(b,!1,a),qf(b,!0,a))});var b=9===a.nodeType?a:a.ownerDocument;null===b||b[rf]||(b[rf]=!0,qf("selectionchange",!1,b))}}
function pf(a,b,c,d){switch(jd(b)){case 1:var e=ed;break;case 4:e=gd;break;default:e=fd}c=e.bind(null,b,c,a);e=void 0;!Lb||"touchstart"!==b&&"touchmove"!==b&&"wheel"!==b||(e=!0);d?void 0!==e?a.addEventListener(b,c,{capture:!0,passive:e}):a.addEventListener(b,c,!0):void 0!==e?a.addEventListener(b,c,{passive:e}):a.addEventListener(b,c,!1)}
function hd(a,b,c,d,e){var f=d;if(0===(b&1)&&0===(b&2)&&null!==d)a:for(;;){if(null===d)return;var g=d.tag;if(3===g||4===g){var h=d.stateNode.containerInfo;if(h===e||8===h.nodeType&&h.parentNode===e)break;if(4===g)for(g=d.return;null!==g;){var k=g.tag;if(3===k||4===k)if(k=g.stateNode.containerInfo,k===e||8===k.nodeType&&k.parentNode===e)return;g=g.return}for(;null!==h;){g=Wc(h);if(null===g)return;k=g.tag;if(5===k||6===k){d=f=g;continue a}h=h.parentNode}}d=d.return}Jb(function(){var d=f,e=xb(c),g=[];
a:{var h=df.get(a);if(void 0!==h){var k=td,n=a;switch(a){case "keypress":if(0===od(c))break a;case "keydown":case "keyup":k=Rd;break;case "focusin":n="focus";k=Fd;break;case "focusout":n="blur";k=Fd;break;case "beforeblur":case "afterblur":k=Fd;break;case "click":if(2===c.button)break a;case "auxclick":case "dblclick":case "mousedown":case "mousemove":case "mouseup":case "mouseout":case "mouseover":case "contextmenu":k=Bd;break;case "drag":case "dragend":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "dragstart":case "drop":k=
Dd;break;case "touchcancel":case "touchend":case "touchmove":case "touchstart":k=Vd;break;case $e:case af:case bf:k=Hd;break;case cf:k=Xd;break;case "scroll":k=vd;break;case "wheel":k=Zd;break;case "copy":case "cut":case "paste":k=Jd;break;case "gotpointercapture":case "lostpointercapture":case "pointercancel":case "pointerdown":case "pointermove":case "pointerout":case "pointerover":case "pointerup":k=Td}var t=0!==(b&4),J=!t&&"scroll"===a,x=t?null!==h?h+"Capture":null:h;t=[];for(var w=d,u;null!==
w;){u=w;var F=u.stateNode;5===u.tag&&null!==F&&(u=F,null!==x&&(F=Kb(w,x),null!=F&&t.push(tf(w,F,u))));if(J)break;w=w.return}0<t.length&&(h=new k(h,n,null,c,e),g.push({event:h,listeners:t}))}}if(0===(b&7)){a:{h="mouseover"===a||"pointerover"===a;k="mouseout"===a||"pointerout"===a;if(h&&c!==wb&&(n=c.relatedTarget||c.fromElement)&&(Wc(n)||n[uf]))break a;if(k||h){h=e.window===e?e:(h=e.ownerDocument)?h.defaultView||h.parentWindow:window;if(k){if(n=c.relatedTarget||c.toElement,k=d,n=n?Wc(n):null,null!==
n&&(J=Vb(n),n!==J||5!==n.tag&&6!==n.tag))n=null}else k=null,n=d;if(k!==n){t=Bd;F="onMouseLeave";x="onMouseEnter";w="mouse";if("pointerout"===a||"pointerover"===a)t=Td,F="onPointerLeave",x="onPointerEnter",w="pointer";J=null==k?h:ue(k);u=null==n?h:ue(n);h=new t(F,w+"leave",k,c,e);h.target=J;h.relatedTarget=u;F=null;Wc(e)===d&&(t=new t(x,w+"enter",n,c,e),t.target=u,t.relatedTarget=J,F=t);J=F;if(k&&n)b:{t=k;x=n;w=0;for(u=t;u;u=vf(u))w++;u=0;for(F=x;F;F=vf(F))u++;for(;0<w-u;)t=vf(t),w--;for(;0<u-w;)x=
vf(x),u--;for(;w--;){if(t===x||null!==x&&t===x.alternate)break b;t=vf(t);x=vf(x)}t=null}else t=null;null!==k&&wf(g,h,k,t,!1);null!==n&&null!==J&&wf(g,J,n,t,!0)}}}a:{h=d?ue(d):window;k=h.nodeName&&h.nodeName.toLowerCase();if("select"===k||"input"===k&&"file"===h.type)var na=ve;else if(me(h))if(we)na=Fe;else{na=De;var xa=Ce}else(k=h.nodeName)&&"input"===k.toLowerCase()&&("checkbox"===h.type||"radio"===h.type)&&(na=Ee);if(na&&(na=na(a,d))){ne(g,na,c,e);break a}xa&&xa(a,h,d);"focusout"===a&&(xa=h._wrapperState)&&
xa.controlled&&"number"===h.type&&cb(h,"number",h.value)}xa=d?ue(d):window;switch(a){case "focusin":if(me(xa)||"true"===xa.contentEditable)Qe=xa,Re=d,Se=null;break;case "focusout":Se=Re=Qe=null;break;case "mousedown":Te=!0;break;case "contextmenu":case "mouseup":case "dragend":Te=!1;Ue(g,c,e);break;case "selectionchange":if(Pe)break;case "keydown":case "keyup":Ue(g,c,e)}var $a;if(ae)b:{switch(a){case "compositionstart":var ba="onCompositionStart";break b;case "compositionend":ba="onCompositionEnd";
break b;case "compositionupdate":ba="onCompositionUpdate";break b}ba=void 0}else ie?ge(a,c)&&(ba="onCompositionEnd"):"keydown"===a&&229===c.keyCode&&(ba="onCompositionStart");ba&&(de&&"ko"!==c.locale&&(ie||"onCompositionStart"!==ba?"onCompositionEnd"===ba&&ie&&($a=nd()):(kd=e,ld="value"in kd?kd.value:kd.textContent,ie=!0)),xa=oe(d,ba),0<xa.length&&(ba=new Ld(ba,a,null,c,e),g.push({event:ba,listeners:xa}),$a?ba.data=$a:($a=he(c),null!==$a&&(ba.data=$a))));if($a=ce?je(a,c):ke(a,c))d=oe(d,"onBeforeInput"),
0<d.length&&(e=new Ld("onBeforeInput","beforeinput",null,c,e),g.push({event:e,listeners:d}),e.data=$a)}se(g,b)})}function tf(a,b,c){return{instance:a,listener:b,currentTarget:c}}function oe(a,b){for(var c=b+"Capture",d=[];null!==a;){var e=a,f=e.stateNode;5===e.tag&&null!==f&&(e=f,f=Kb(a,c),null!=f&&d.unshift(tf(a,f,e)),f=Kb(a,b),null!=f&&d.push(tf(a,f,e)));a=a.return}return d}function vf(a){if(null===a)return null;do a=a.return;while(a&&5!==a.tag);return a?a:null}
function wf(a,b,c,d,e){for(var f=b._reactName,g=[];null!==c&&c!==d;){var h=c,k=h.alternate,l=h.stateNode;if(null!==k&&k===d)break;5===h.tag&&null!==l&&(h=l,e?(k=Kb(c,f),null!=k&&g.unshift(tf(c,k,h))):e||(k=Kb(c,f),null!=k&&g.push(tf(c,k,h))));c=c.return}0!==g.length&&a.push({event:b,listeners:g})}var xf=/\r\n?/g,yf=/\u0000|\uFFFD/g;function zf(a){return("string"===typeof a?a:""+a).replace(xf,"\n").replace(yf,"")}function Af(a,b,c){b=zf(b);if(zf(a)!==b&&c)throw Error(p(425));}function Bf(){}
var Cf=null,Df=null;function Ef(a,b){return"textarea"===a||"noscript"===a||"string"===typeof b.children||"number"===typeof b.children||"object"===typeof b.dangerouslySetInnerHTML&&null!==b.dangerouslySetInnerHTML&&null!=b.dangerouslySetInnerHTML.__html}
var Ff="function"===typeof setTimeout?setTimeout:void 0,Gf="function"===typeof clearTimeout?clearTimeout:void 0,Hf="function"===typeof Promise?Promise:void 0,Jf="function"===typeof queueMicrotask?queueMicrotask:"undefined"!==typeof Hf?function(a){return Hf.resolve(null).then(a).catch(If)}:Ff;function If(a){setTimeout(function(){throw a;})}
function Kf(a,b){var c=b,d=0;do{var e=c.nextSibling;a.removeChild(c);if(e&&8===e.nodeType)if(c=e.data,"/$"===c){if(0===d){a.removeChild(e);bd(b);return}d--}else"$"!==c&&"$?"!==c&&"$!"!==c||d++;c=e}while(c);bd(b)}function Lf(a){for(;null!=a;a=a.nextSibling){var b=a.nodeType;if(1===b||3===b)break;if(8===b){b=a.data;if("$"===b||"$!"===b||"$?"===b)break;if("/$"===b)return null}}return a}
function Mf(a){a=a.previousSibling;for(var b=0;a;){if(8===a.nodeType){var c=a.data;if("$"===c||"$!"===c||"$?"===c){if(0===b)return a;b--}else"/$"===c&&b++}a=a.previousSibling}return null}var Nf=Math.random().toString(36).slice(2),Of="__reactFiber$"+Nf,Pf="__reactProps$"+Nf,uf="__reactContainer$"+Nf,of="__reactEvents$"+Nf,Qf="__reactListeners$"+Nf,Rf="__reactHandles$"+Nf;
function Wc(a){var b=a[Of];if(b)return b;for(var c=a.parentNode;c;){if(b=c[uf]||c[Of]){c=b.alternate;if(null!==b.child||null!==c&&null!==c.child)for(a=Mf(a);null!==a;){if(c=a[Of])return c;a=Mf(a)}return b}a=c;c=a.parentNode}return null}function Cb(a){a=a[Of]||a[uf];return!a||5!==a.tag&&6!==a.tag&&13!==a.tag&&3!==a.tag?null:a}function ue(a){if(5===a.tag||6===a.tag)return a.stateNode;throw Error(p(33));}function Db(a){return a[Pf]||null}var Sf=[],Tf=-1;function Uf(a){return{current:a}}
function E(a){0>Tf||(a.current=Sf[Tf],Sf[Tf]=null,Tf--)}function G(a,b){Tf++;Sf[Tf]=a.current;a.current=b}var Vf={},H=Uf(Vf),Wf=Uf(!1),Xf=Vf;function Yf(a,b){var c=a.type.contextTypes;if(!c)return Vf;var d=a.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===b)return d.__reactInternalMemoizedMaskedChildContext;var e={},f;for(f in c)e[f]=b[f];d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=b,a.__reactInternalMemoizedMaskedChildContext=e);return e}
function Zf(a){a=a.childContextTypes;return null!==a&&void 0!==a}function $f(){E(Wf);E(H)}function ag(a,b,c){if(H.current!==Vf)throw Error(p(168));G(H,b);G(Wf,c)}function bg(a,b,c){var d=a.stateNode;b=b.childContextTypes;if("function"!==typeof d.getChildContext)return c;d=d.getChildContext();for(var e in d)if(!(e in b))throw Error(p(108,Ra(a)||"Unknown",e));return A({},c,d)}
function cg(a){a=(a=a.stateNode)&&a.__reactInternalMemoizedMergedChildContext||Vf;Xf=H.current;G(H,a);G(Wf,Wf.current);return!0}function dg(a,b,c){var d=a.stateNode;if(!d)throw Error(p(169));c?(a=bg(a,b,Xf),d.__reactInternalMemoizedMergedChildContext=a,E(Wf),E(H),G(H,a)):E(Wf);G(Wf,c)}var eg=null,fg=!1,gg=!1;function hg(a){null===eg?eg=[a]:eg.push(a)}function ig(a){fg=!0;hg(a)}
function jg(){if(!gg&&null!==eg){gg=!0;var a=0,b=C;try{var c=eg;for(C=1;a<c.length;a++){var d=c[a];do d=d(!0);while(null!==d)}eg=null;fg=!1}catch(e){throw null!==eg&&(eg=eg.slice(a+1)),ac(fc,jg),e;}finally{C=b,gg=!1}}return null}var kg=[],lg=0,mg=null,ng=0,og=[],pg=0,qg=null,rg=1,sg="";function tg(a,b){kg[lg++]=ng;kg[lg++]=mg;mg=a;ng=b}
function ug(a,b,c){og[pg++]=rg;og[pg++]=sg;og[pg++]=qg;qg=a;var d=rg;a=sg;var e=32-oc(d)-1;d&=~(1<<e);c+=1;var f=32-oc(b)+e;if(30<f){var g=e-e%5;f=(d&(1<<g)-1).toString(32);d>>=g;e-=g;rg=1<<32-oc(b)+e|c<<e|d;sg=f+a}else rg=1<<f|c<<e|d,sg=a}function vg(a){null!==a.return&&(tg(a,1),ug(a,1,0))}function wg(a){for(;a===mg;)mg=kg[--lg],kg[lg]=null,ng=kg[--lg],kg[lg]=null;for(;a===qg;)qg=og[--pg],og[pg]=null,sg=og[--pg],og[pg]=null,rg=og[--pg],og[pg]=null}var xg=null,yg=null,I=!1,zg=null;
function Ag(a,b){var c=Bg(5,null,null,0);c.elementType="DELETED";c.stateNode=b;c.return=a;b=a.deletions;null===b?(a.deletions=[c],a.flags|=16):b.push(c)}
function Cg(a,b){switch(a.tag){case 5:var c=a.type;b=1!==b.nodeType||c.toLowerCase()!==b.nodeName.toLowerCase()?null:b;return null!==b?(a.stateNode=b,xg=a,yg=Lf(b.firstChild),!0):!1;case 6:return b=""===a.pendingProps||3!==b.nodeType?null:b,null!==b?(a.stateNode=b,xg=a,yg=null,!0):!1;case 13:return b=8!==b.nodeType?null:b,null!==b?(c=null!==qg?{id:rg,overflow:sg}:null,a.memoizedState={dehydrated:b,treeContext:c,retryLane:1073741824},c=Bg(18,null,null,0),c.stateNode=b,c.return=a,a.child=c,xg=a,yg=
null,!0):!1;default:return!1}}function Dg(a){return 0!==(a.mode&1)&&0===(a.flags&128)}function Eg(a){if(I){var b=yg;if(b){var c=b;if(!Cg(a,b)){if(Dg(a))throw Error(p(418));b=Lf(c.nextSibling);var d=xg;b&&Cg(a,b)?Ag(d,c):(a.flags=a.flags&-4097|2,I=!1,xg=a)}}else{if(Dg(a))throw Error(p(418));a.flags=a.flags&-4097|2;I=!1;xg=a}}}function Fg(a){for(a=a.return;null!==a&&5!==a.tag&&3!==a.tag&&13!==a.tag;)a=a.return;xg=a}
function Gg(a){if(a!==xg)return!1;if(!I)return Fg(a),I=!0,!1;var b;(b=3!==a.tag)&&!(b=5!==a.tag)&&(b=a.type,b="head"!==b&&"body"!==b&&!Ef(a.type,a.memoizedProps));if(b&&(b=yg)){if(Dg(a))throw Hg(),Error(p(418));for(;b;)Ag(a,b),b=Lf(b.nextSibling)}Fg(a);if(13===a.tag){a=a.memoizedState;a=null!==a?a.dehydrated:null;if(!a)throw Error(p(317));a:{a=a.nextSibling;for(b=0;a;){if(8===a.nodeType){var c=a.data;if("/$"===c){if(0===b){yg=Lf(a.nextSibling);break a}b--}else"$"!==c&&"$!"!==c&&"$?"!==c||b++}a=a.nextSibling}yg=
null}}else yg=xg?Lf(a.stateNode.nextSibling):null;return!0}function Hg(){for(var a=yg;a;)a=Lf(a.nextSibling)}function Ig(){yg=xg=null;I=!1}function Jg(a){null===zg?zg=[a]:zg.push(a)}var Kg=ua.ReactCurrentBatchConfig;
function Lg(a,b,c){a=c.ref;if(null!==a&&"function"!==typeof a&&"object"!==typeof a){if(c._owner){c=c._owner;if(c){if(1!==c.tag)throw Error(p(309));var d=c.stateNode}if(!d)throw Error(p(147,a));var e=d,f=""+a;if(null!==b&&null!==b.ref&&"function"===typeof b.ref&&b.ref._stringRef===f)return b.ref;b=function(a){var b=e.refs;null===a?delete b[f]:b[f]=a};b._stringRef=f;return b}if("string"!==typeof a)throw Error(p(284));if(!c._owner)throw Error(p(290,a));}return a}
function Mg(a,b){a=Object.prototype.toString.call(b);throw Error(p(31,"[object Object]"===a?"object with keys {"+Object.keys(b).join(", ")+"}":a));}function Ng(a){var b=a._init;return b(a._payload)}
function Og(a){function b(b,c){if(a){var d=b.deletions;null===d?(b.deletions=[c],b.flags|=16):d.push(c)}}function c(c,d){if(!a)return null;for(;null!==d;)b(c,d),d=d.sibling;return null}function d(a,b){for(a=new Map;null!==b;)null!==b.key?a.set(b.key,b):a.set(b.index,b),b=b.sibling;return a}function e(a,b){a=Pg(a,b);a.index=0;a.sibling=null;return a}function f(b,c,d){b.index=d;if(!a)return b.flags|=1048576,c;d=b.alternate;if(null!==d)return d=d.index,d<c?(b.flags|=2,c):d;b.flags|=2;return c}function g(b){a&&
null===b.alternate&&(b.flags|=2);return b}function h(a,b,c,d){if(null===b||6!==b.tag)return b=Qg(c,a.mode,d),b.return=a,b;b=e(b,c);b.return=a;return b}function k(a,b,c,d){var f=c.type;if(f===ya)return m(a,b,c.props.children,d,c.key);if(null!==b&&(b.elementType===f||"object"===typeof f&&null!==f&&f.$$typeof===Ha&&Ng(f)===b.type))return d=e(b,c.props),d.ref=Lg(a,b,c),d.return=a,d;d=Rg(c.type,c.key,c.props,null,a.mode,d);d.ref=Lg(a,b,c);d.return=a;return d}function l(a,b,c,d){if(null===b||4!==b.tag||
b.stateNode.containerInfo!==c.containerInfo||b.stateNode.implementation!==c.implementation)return b=Sg(c,a.mode,d),b.return=a,b;b=e(b,c.children||[]);b.return=a;return b}function m(a,b,c,d,f){if(null===b||7!==b.tag)return b=Tg(c,a.mode,d,f),b.return=a,b;b=e(b,c);b.return=a;return b}function q(a,b,c){if("string"===typeof b&&""!==b||"number"===typeof b)return b=Qg(""+b,a.mode,c),b.return=a,b;if("object"===typeof b&&null!==b){switch(b.$$typeof){case va:return c=Rg(b.type,b.key,b.props,null,a.mode,c),
c.ref=Lg(a,null,b),c.return=a,c;case wa:return b=Sg(b,a.mode,c),b.return=a,b;case Ha:var d=b._init;return q(a,d(b._payload),c)}if(eb(b)||Ka(b))return b=Tg(b,a.mode,c,null),b.return=a,b;Mg(a,b)}return null}function r(a,b,c,d){var e=null!==b?b.key:null;if("string"===typeof c&&""!==c||"number"===typeof c)return null!==e?null:h(a,b,""+c,d);if("object"===typeof c&&null!==c){switch(c.$$typeof){case va:return c.key===e?k(a,b,c,d):null;case wa:return c.key===e?l(a,b,c,d):null;case Ha:return e=c._init,r(a,
b,e(c._payload),d)}if(eb(c)||Ka(c))return null!==e?null:m(a,b,c,d,null);Mg(a,c)}return null}function y(a,b,c,d,e){if("string"===typeof d&&""!==d||"number"===typeof d)return a=a.get(c)||null,h(b,a,""+d,e);if("object"===typeof d&&null!==d){switch(d.$$typeof){case va:return a=a.get(null===d.key?c:d.key)||null,k(b,a,d,e);case wa:return a=a.get(null===d.key?c:d.key)||null,l(b,a,d,e);case Ha:var f=d._init;return y(a,b,c,f(d._payload),e)}if(eb(d)||Ka(d))return a=a.get(c)||null,m(b,a,d,e,null);Mg(b,d)}return null}
function n(e,g,h,k){for(var l=null,m=null,u=g,w=g=0,x=null;null!==u&&w<h.length;w++){u.index>w?(x=u,u=null):x=u.sibling;var n=r(e,u,h[w],k);if(null===n){null===u&&(u=x);break}a&&u&&null===n.alternate&&b(e,u);g=f(n,g,w);null===m?l=n:m.sibling=n;m=n;u=x}if(w===h.length)return c(e,u),I&&tg(e,w),l;if(null===u){for(;w<h.length;w++)u=q(e,h[w],k),null!==u&&(g=f(u,g,w),null===m?l=u:m.sibling=u,m=u);I&&tg(e,w);return l}for(u=d(e,u);w<h.length;w++)x=y(u,e,w,h[w],k),null!==x&&(a&&null!==x.alternate&&u.delete(null===
x.key?w:x.key),g=f(x,g,w),null===m?l=x:m.sibling=x,m=x);a&&u.forEach(function(a){return b(e,a)});I&&tg(e,w);return l}function t(e,g,h,k){var l=Ka(h);if("function"!==typeof l)throw Error(p(150));h=l.call(h);if(null==h)throw Error(p(151));for(var u=l=null,m=g,w=g=0,x=null,n=h.next();null!==m&&!n.done;w++,n=h.next()){m.index>w?(x=m,m=null):x=m.sibling;var t=r(e,m,n.value,k);if(null===t){null===m&&(m=x);break}a&&m&&null===t.alternate&&b(e,m);g=f(t,g,w);null===u?l=t:u.sibling=t;u=t;m=x}if(n.done)return c(e,
m),I&&tg(e,w),l;if(null===m){for(;!n.done;w++,n=h.next())n=q(e,n.value,k),null!==n&&(g=f(n,g,w),null===u?l=n:u.sibling=n,u=n);I&&tg(e,w);return l}for(m=d(e,m);!n.done;w++,n=h.next())n=y(m,e,w,n.value,k),null!==n&&(a&&null!==n.alternate&&m.delete(null===n.key?w:n.key),g=f(n,g,w),null===u?l=n:u.sibling=n,u=n);a&&m.forEach(function(a){return b(e,a)});I&&tg(e,w);return l}function J(a,d,f,h){"object"===typeof f&&null!==f&&f.type===ya&&null===f.key&&(f=f.props.children);if("object"===typeof f&&null!==f){switch(f.$$typeof){case va:a:{for(var k=
f.key,l=d;null!==l;){if(l.key===k){k=f.type;if(k===ya){if(7===l.tag){c(a,l.sibling);d=e(l,f.props.children);d.return=a;a=d;break a}}else if(l.elementType===k||"object"===typeof k&&null!==k&&k.$$typeof===Ha&&Ng(k)===l.type){c(a,l.sibling);d=e(l,f.props);d.ref=Lg(a,l,f);d.return=a;a=d;break a}c(a,l);break}else b(a,l);l=l.sibling}f.type===ya?(d=Tg(f.props.children,a.mode,h,f.key),d.return=a,a=d):(h=Rg(f.type,f.key,f.props,null,a.mode,h),h.ref=Lg(a,d,f),h.return=a,a=h)}return g(a);case wa:a:{for(l=f.key;null!==
d;){if(d.key===l)if(4===d.tag&&d.stateNode.containerInfo===f.containerInfo&&d.stateNode.implementation===f.implementation){c(a,d.sibling);d=e(d,f.children||[]);d.return=a;a=d;break a}else{c(a,d);break}else b(a,d);d=d.sibling}d=Sg(f,a.mode,h);d.return=a;a=d}return g(a);case Ha:return l=f._init,J(a,d,l(f._payload),h)}if(eb(f))return n(a,d,f,h);if(Ka(f))return t(a,d,f,h);Mg(a,f)}return"string"===typeof f&&""!==f||"number"===typeof f?(f=""+f,null!==d&&6===d.tag?(c(a,d.sibling),d=e(d,f),d.return=a,a=d):
(c(a,d),d=Qg(f,a.mode,h),d.return=a,a=d),g(a)):c(a,d)}return J}var Ug=Og(!0),Vg=Og(!1),Wg=Uf(null),Xg=null,Yg=null,Zg=null;function $g(){Zg=Yg=Xg=null}function ah(a){var b=Wg.current;E(Wg);a._currentValue=b}function bh(a,b,c){for(;null!==a;){var d=a.alternate;(a.childLanes&b)!==b?(a.childLanes|=b,null!==d&&(d.childLanes|=b)):null!==d&&(d.childLanes&b)!==b&&(d.childLanes|=b);if(a===c)break;a=a.return}}
function ch(a,b){Xg=a;Zg=Yg=null;a=a.dependencies;null!==a&&null!==a.firstContext&&(0!==(a.lanes&b)&&(dh=!0),a.firstContext=null)}function eh(a){var b=a._currentValue;if(Zg!==a)if(a={context:a,memoizedValue:b,next:null},null===Yg){if(null===Xg)throw Error(p(308));Yg=a;Xg.dependencies={lanes:0,firstContext:a}}else Yg=Yg.next=a;return b}var fh=null;function gh(a){null===fh?fh=[a]:fh.push(a)}
function hh(a,b,c,d){var e=b.interleaved;null===e?(c.next=c,gh(b)):(c.next=e.next,e.next=c);b.interleaved=c;return ih(a,d)}function ih(a,b){a.lanes|=b;var c=a.alternate;null!==c&&(c.lanes|=b);c=a;for(a=a.return;null!==a;)a.childLanes|=b,c=a.alternate,null!==c&&(c.childLanes|=b),c=a,a=a.return;return 3===c.tag?c.stateNode:null}var jh=!1;function kh(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}
function lh(a,b){a=a.updateQueue;b.updateQueue===a&&(b.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,effects:a.effects})}function mh(a,b){return{eventTime:a,lane:b,tag:0,payload:null,callback:null,next:null}}
function nh(a,b,c){var d=a.updateQueue;if(null===d)return null;d=d.shared;if(0!==(K&2)){var e=d.pending;null===e?b.next=b:(b.next=e.next,e.next=b);d.pending=b;return ih(a,c)}e=d.interleaved;null===e?(b.next=b,gh(d)):(b.next=e.next,e.next=b);d.interleaved=b;return ih(a,c)}function oh(a,b,c){b=b.updateQueue;if(null!==b&&(b=b.shared,0!==(c&4194240))){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;Cc(a,c)}}
function ph(a,b){var c=a.updateQueue,d=a.alternate;if(null!==d&&(d=d.updateQueue,c===d)){var e=null,f=null;c=c.firstBaseUpdate;if(null!==c){do{var g={eventTime:c.eventTime,lane:c.lane,tag:c.tag,payload:c.payload,callback:c.callback,next:null};null===f?e=f=g:f=f.next=g;c=c.next}while(null!==c);null===f?e=f=b:f=f.next=b}else e=f=b;c={baseState:d.baseState,firstBaseUpdate:e,lastBaseUpdate:f,shared:d.shared,effects:d.effects};a.updateQueue=c;return}a=c.lastBaseUpdate;null===a?c.firstBaseUpdate=b:a.next=
b;c.lastBaseUpdate=b}
function qh(a,b,c,d){var e=a.updateQueue;jh=!1;var f=e.firstBaseUpdate,g=e.lastBaseUpdate,h=e.shared.pending;if(null!==h){e.shared.pending=null;var k=h,l=k.next;k.next=null;null===g?f=l:g.next=l;g=k;var m=a.alternate;null!==m&&(m=m.updateQueue,h=m.lastBaseUpdate,h!==g&&(null===h?m.firstBaseUpdate=l:h.next=l,m.lastBaseUpdate=k))}if(null!==f){var q=e.baseState;g=0;m=l=k=null;h=f;do{var r=h.lane,y=h.eventTime;if((d&r)===r){null!==m&&(m=m.next={eventTime:y,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,
next:null});a:{var n=a,t=h;r=b;y=c;switch(t.tag){case 1:n=t.payload;if("function"===typeof n){q=n.call(y,q,r);break a}q=n;break a;case 3:n.flags=n.flags&-65537|128;case 0:n=t.payload;r="function"===typeof n?n.call(y,q,r):n;if(null===r||void 0===r)break a;q=A({},q,r);break a;case 2:jh=!0}}null!==h.callback&&0!==h.lane&&(a.flags|=64,r=e.effects,null===r?e.effects=[h]:r.push(h))}else y={eventTime:y,lane:r,tag:h.tag,payload:h.payload,callback:h.callback,next:null},null===m?(l=m=y,k=q):m=m.next=y,g|=r;
h=h.next;if(null===h)if(h=e.shared.pending,null===h)break;else r=h,h=r.next,r.next=null,e.lastBaseUpdate=r,e.shared.pending=null}while(1);null===m&&(k=q);e.baseState=k;e.firstBaseUpdate=l;e.lastBaseUpdate=m;b=e.shared.interleaved;if(null!==b){e=b;do g|=e.lane,e=e.next;while(e!==b)}else null===f&&(e.shared.lanes=0);rh|=g;a.lanes=g;a.memoizedState=q}}
function sh(a,b,c){a=b.effects;b.effects=null;if(null!==a)for(b=0;b<a.length;b++){var d=a[b],e=d.callback;if(null!==e){d.callback=null;d=c;if("function"!==typeof e)throw Error(p(191,e));e.call(d)}}}var th={},uh=Uf(th),vh=Uf(th),wh=Uf(th);function xh(a){if(a===th)throw Error(p(174));return a}
function yh(a,b){G(wh,b);G(vh,a);G(uh,th);a=b.nodeType;switch(a){case 9:case 11:b=(b=b.documentElement)?b.namespaceURI:lb(null,"");break;default:a=8===a?b.parentNode:b,b=a.namespaceURI||null,a=a.tagName,b=lb(b,a)}E(uh);G(uh,b)}function zh(){E(uh);E(vh);E(wh)}function Ah(a){xh(wh.current);var b=xh(uh.current);var c=lb(b,a.type);b!==c&&(G(vh,a),G(uh,c))}function Bh(a){vh.current===a&&(E(uh),E(vh))}var L=Uf(0);
function Ch(a){for(var b=a;null!==b;){if(13===b.tag){var c=b.memoizedState;if(null!==c&&(c=c.dehydrated,null===c||"$?"===c.data||"$!"===c.data))return b}else if(19===b.tag&&void 0!==b.memoizedProps.revealOrder){if(0!==(b.flags&128))return b}else if(null!==b.child){b.child.return=b;b=b.child;continue}if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return null;b=b.return}b.sibling.return=b.return;b=b.sibling}return null}var Dh=[];
function Eh(){for(var a=0;a<Dh.length;a++)Dh[a]._workInProgressVersionPrimary=null;Dh.length=0}var Fh=ua.ReactCurrentDispatcher,Gh=ua.ReactCurrentBatchConfig,Hh=0,M=null,N=null,O=null,Ih=!1,Jh=!1,Kh=0,Lh=0;function P(){throw Error(p(321));}function Mh(a,b){if(null===b)return!1;for(var c=0;c<b.length&&c<a.length;c++)if(!He(a[c],b[c]))return!1;return!0}
function Nh(a,b,c,d,e,f){Hh=f;M=b;b.memoizedState=null;b.updateQueue=null;b.lanes=0;Fh.current=null===a||null===a.memoizedState?Oh:Ph;a=c(d,e);if(Jh){f=0;do{Jh=!1;Kh=0;if(25<=f)throw Error(p(301));f+=1;O=N=null;b.updateQueue=null;Fh.current=Qh;a=c(d,e)}while(Jh)}Fh.current=Rh;b=null!==N&&null!==N.next;Hh=0;O=N=M=null;Ih=!1;if(b)throw Error(p(300));return a}function Sh(){var a=0!==Kh;Kh=0;return a}
function Th(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};null===O?M.memoizedState=O=a:O=O.next=a;return O}function Uh(){if(null===N){var a=M.alternate;a=null!==a?a.memoizedState:null}else a=N.next;var b=null===O?M.memoizedState:O.next;if(null!==b)O=b,N=a;else{if(null===a)throw Error(p(310));N=a;a={memoizedState:N.memoizedState,baseState:N.baseState,baseQueue:N.baseQueue,queue:N.queue,next:null};null===O?M.memoizedState=O=a:O=O.next=a}return O}
function Vh(a,b){return"function"===typeof b?b(a):b}
function Wh(a){var b=Uh(),c=b.queue;if(null===c)throw Error(p(311));c.lastRenderedReducer=a;var d=N,e=d.baseQueue,f=c.pending;if(null!==f){if(null!==e){var g=e.next;e.next=f.next;f.next=g}d.baseQueue=e=f;c.pending=null}if(null!==e){f=e.next;d=d.baseState;var h=g=null,k=null,l=f;do{var m=l.lane;if((Hh&m)===m)null!==k&&(k=k.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),d=l.hasEagerState?l.eagerState:a(d,l.action);else{var q={lane:m,action:l.action,hasEagerState:l.hasEagerState,
eagerState:l.eagerState,next:null};null===k?(h=k=q,g=d):k=k.next=q;M.lanes|=m;rh|=m}l=l.next}while(null!==l&&l!==f);null===k?g=d:k.next=h;He(d,b.memoizedState)||(dh=!0);b.memoizedState=d;b.baseState=g;b.baseQueue=k;c.lastRenderedState=d}a=c.interleaved;if(null!==a){e=a;do f=e.lane,M.lanes|=f,rh|=f,e=e.next;while(e!==a)}else null===e&&(c.lanes=0);return[b.memoizedState,c.dispatch]}
function Xh(a){var b=Uh(),c=b.queue;if(null===c)throw Error(p(311));c.lastRenderedReducer=a;var d=c.dispatch,e=c.pending,f=b.memoizedState;if(null!==e){c.pending=null;var g=e=e.next;do f=a(f,g.action),g=g.next;while(g!==e);He(f,b.memoizedState)||(dh=!0);b.memoizedState=f;null===b.baseQueue&&(b.baseState=f);c.lastRenderedState=f}return[f,d]}function Yh(){}
function Zh(a,b){var c=M,d=Uh(),e=b(),f=!He(d.memoizedState,e);f&&(d.memoizedState=e,dh=!0);d=d.queue;$h(ai.bind(null,c,d,a),[a]);if(d.getSnapshot!==b||f||null!==O&&O.memoizedState.tag&1){c.flags|=2048;bi(9,ci.bind(null,c,d,e,b),void 0,null);if(null===Q)throw Error(p(349));0!==(Hh&30)||di(c,b,e)}return e}function di(a,b,c){a.flags|=16384;a={getSnapshot:b,value:c};b=M.updateQueue;null===b?(b={lastEffect:null,stores:null},M.updateQueue=b,b.stores=[a]):(c=b.stores,null===c?b.stores=[a]:c.push(a))}
function ci(a,b,c,d){b.value=c;b.getSnapshot=d;ei(b)&&fi(a)}function ai(a,b,c){return c(function(){ei(b)&&fi(a)})}function ei(a){var b=a.getSnapshot;a=a.value;try{var c=b();return!He(a,c)}catch(d){return!0}}function fi(a){var b=ih(a,1);null!==b&&gi(b,a,1,-1)}
function hi(a){var b=Th();"function"===typeof a&&(a=a());b.memoizedState=b.baseState=a;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Vh,lastRenderedState:a};b.queue=a;a=a.dispatch=ii.bind(null,M,a);return[b.memoizedState,a]}
function bi(a,b,c,d){a={tag:a,create:b,destroy:c,deps:d,next:null};b=M.updateQueue;null===b?(b={lastEffect:null,stores:null},M.updateQueue=b,b.lastEffect=a.next=a):(c=b.lastEffect,null===c?b.lastEffect=a.next=a:(d=c.next,c.next=a,a.next=d,b.lastEffect=a));return a}function ji(){return Uh().memoizedState}function ki(a,b,c,d){var e=Th();M.flags|=a;e.memoizedState=bi(1|b,c,void 0,void 0===d?null:d)}
function li(a,b,c,d){var e=Uh();d=void 0===d?null:d;var f=void 0;if(null!==N){var g=N.memoizedState;f=g.destroy;if(null!==d&&Mh(d,g.deps)){e.memoizedState=bi(b,c,f,d);return}}M.flags|=a;e.memoizedState=bi(1|b,c,f,d)}function mi(a,b){return ki(8390656,8,a,b)}function $h(a,b){return li(2048,8,a,b)}function ni(a,b){return li(4,2,a,b)}function oi(a,b){return li(4,4,a,b)}
function pi(a,b){if("function"===typeof b)return a=a(),b(a),function(){b(null)};if(null!==b&&void 0!==b)return a=a(),b.current=a,function(){b.current=null}}function qi(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return li(4,4,pi.bind(null,b,a),c)}function ri(){}function si(a,b){var c=Uh();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&Mh(b,d[1]))return d[0];c.memoizedState=[a,b];return a}
function ti(a,b){var c=Uh();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&Mh(b,d[1]))return d[0];a=a();c.memoizedState=[a,b];return a}function ui(a,b,c){if(0===(Hh&21))return a.baseState&&(a.baseState=!1,dh=!0),a.memoizedState=c;He(c,b)||(c=yc(),M.lanes|=c,rh|=c,a.baseState=!0);return b}function vi(a,b){var c=C;C=0!==c&&4>c?c:4;a(!0);var d=Gh.transition;Gh.transition={};try{a(!1),b()}finally{C=c,Gh.transition=d}}function wi(){return Uh().memoizedState}
function xi(a,b,c){var d=yi(a);c={lane:d,action:c,hasEagerState:!1,eagerState:null,next:null};if(zi(a))Ai(b,c);else if(c=hh(a,b,c,d),null!==c){var e=R();gi(c,a,d,e);Bi(c,b,d)}}
function ii(a,b,c){var d=yi(a),e={lane:d,action:c,hasEagerState:!1,eagerState:null,next:null};if(zi(a))Ai(b,e);else{var f=a.alternate;if(0===a.lanes&&(null===f||0===f.lanes)&&(f=b.lastRenderedReducer,null!==f))try{var g=b.lastRenderedState,h=f(g,c);e.hasEagerState=!0;e.eagerState=h;if(He(h,g)){var k=b.interleaved;null===k?(e.next=e,gh(b)):(e.next=k.next,k.next=e);b.interleaved=e;return}}catch(l){}finally{}c=hh(a,b,e,d);null!==c&&(e=R(),gi(c,a,d,e),Bi(c,b,d))}}
function zi(a){var b=a.alternate;return a===M||null!==b&&b===M}function Ai(a,b){Jh=Ih=!0;var c=a.pending;null===c?b.next=b:(b.next=c.next,c.next=b);a.pending=b}function Bi(a,b,c){if(0!==(c&4194240)){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;Cc(a,c)}}
var Rh={readContext:eh,useCallback:P,useContext:P,useEffect:P,useImperativeHandle:P,useInsertionEffect:P,useLayoutEffect:P,useMemo:P,useReducer:P,useRef:P,useState:P,useDebugValue:P,useDeferredValue:P,useTransition:P,useMutableSource:P,useSyncExternalStore:P,useId:P,unstable_isNewReconciler:!1},Oh={readContext:eh,useCallback:function(a,b){Th().memoizedState=[a,void 0===b?null:b];return a},useContext:eh,useEffect:mi,useImperativeHandle:function(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return ki(4194308,
4,pi.bind(null,b,a),c)},useLayoutEffect:function(a,b){return ki(4194308,4,a,b)},useInsertionEffect:function(a,b){return ki(4,2,a,b)},useMemo:function(a,b){var c=Th();b=void 0===b?null:b;a=a();c.memoizedState=[a,b];return a},useReducer:function(a,b,c){var d=Th();b=void 0!==c?c(b):b;d.memoizedState=d.baseState=b;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:b};d.queue=a;a=a.dispatch=xi.bind(null,M,a);return[d.memoizedState,a]},useRef:function(a){var b=
Th();a={current:a};return b.memoizedState=a},useState:hi,useDebugValue:ri,useDeferredValue:function(a){return Th().memoizedState=a},useTransition:function(){var a=hi(!1),b=a[0];a=vi.bind(null,a[1]);Th().memoizedState=a;return[b,a]},useMutableSource:function(){},useSyncExternalStore:function(a,b,c){var d=M,e=Th();if(I){if(void 0===c)throw Error(p(407));c=c()}else{c=b();if(null===Q)throw Error(p(349));0!==(Hh&30)||di(d,b,c)}e.memoizedState=c;var f={value:c,getSnapshot:b};e.queue=f;mi(ai.bind(null,d,
f,a),[a]);d.flags|=2048;bi(9,ci.bind(null,d,f,c,b),void 0,null);return c},useId:function(){var a=Th(),b=Q.identifierPrefix;if(I){var c=sg;var d=rg;c=(d&~(1<<32-oc(d)-1)).toString(32)+c;b=":"+b+"R"+c;c=Kh++;0<c&&(b+="H"+c.toString(32));b+=":"}else c=Lh++,b=":"+b+"r"+c.toString(32)+":";return a.memoizedState=b},unstable_isNewReconciler:!1},Ph={readContext:eh,useCallback:si,useContext:eh,useEffect:$h,useImperativeHandle:qi,useInsertionEffect:ni,useLayoutEffect:oi,useMemo:ti,useReducer:Wh,useRef:ji,useState:function(){return Wh(Vh)},
useDebugValue:ri,useDeferredValue:function(a){var b=Uh();return ui(b,N.memoizedState,a)},useTransition:function(){var a=Wh(Vh)[0],b=Uh().memoizedState;return[a,b]},useMutableSource:Yh,useSyncExternalStore:Zh,useId:wi,unstable_isNewReconciler:!1},Qh={readContext:eh,useCallback:si,useContext:eh,useEffect:$h,useImperativeHandle:qi,useInsertionEffect:ni,useLayoutEffect:oi,useMemo:ti,useReducer:Xh,useRef:ji,useState:function(){return Xh(Vh)},useDebugValue:ri,useDeferredValue:function(a){var b=Uh();return null===
N?b.memoizedState=a:ui(b,N.memoizedState,a)},useTransition:function(){var a=Xh(Vh)[0],b=Uh().memoizedState;return[a,b]},useMutableSource:Yh,useSyncExternalStore:Zh,useId:wi,unstable_isNewReconciler:!1};function Ci(a,b){if(a&&a.defaultProps){b=A({},b);a=a.defaultProps;for(var c in a)void 0===b[c]&&(b[c]=a[c]);return b}return b}function Di(a,b,c,d){b=a.memoizedState;c=c(d,b);c=null===c||void 0===c?b:A({},b,c);a.memoizedState=c;0===a.lanes&&(a.updateQueue.baseState=c)}
var Ei={isMounted:function(a){return(a=a._reactInternals)?Vb(a)===a:!1},enqueueSetState:function(a,b,c){a=a._reactInternals;var d=R(),e=yi(a),f=mh(d,e);f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=nh(a,f,e);null!==b&&(gi(b,a,e,d),oh(b,a,e))},enqueueReplaceState:function(a,b,c){a=a._reactInternals;var d=R(),e=yi(a),f=mh(d,e);f.tag=1;f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=nh(a,f,e);null!==b&&(gi(b,a,e,d),oh(b,a,e))},enqueueForceUpdate:function(a,b){a=a._reactInternals;var c=R(),d=
yi(a),e=mh(c,d);e.tag=2;void 0!==b&&null!==b&&(e.callback=b);b=nh(a,e,d);null!==b&&(gi(b,a,d,c),oh(b,a,d))}};function Fi(a,b,c,d,e,f,g){a=a.stateNode;return"function"===typeof a.shouldComponentUpdate?a.shouldComponentUpdate(d,f,g):b.prototype&&b.prototype.isPureReactComponent?!Ie(c,d)||!Ie(e,f):!0}
function Gi(a,b,c){var d=!1,e=Vf;var f=b.contextType;"object"===typeof f&&null!==f?f=eh(f):(e=Zf(b)?Xf:H.current,d=b.contextTypes,f=(d=null!==d&&void 0!==d)?Yf(a,e):Vf);b=new b(c,f);a.memoizedState=null!==b.state&&void 0!==b.state?b.state:null;b.updater=Ei;a.stateNode=b;b._reactInternals=a;d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=e,a.__reactInternalMemoizedMaskedChildContext=f);return b}
function Hi(a,b,c,d){a=b.state;"function"===typeof b.componentWillReceiveProps&&b.componentWillReceiveProps(c,d);"function"===typeof b.UNSAFE_componentWillReceiveProps&&b.UNSAFE_componentWillReceiveProps(c,d);b.state!==a&&Ei.enqueueReplaceState(b,b.state,null)}
function Ii(a,b,c,d){var e=a.stateNode;e.props=c;e.state=a.memoizedState;e.refs={};kh(a);var f=b.contextType;"object"===typeof f&&null!==f?e.context=eh(f):(f=Zf(b)?Xf:H.current,e.context=Yf(a,f));e.state=a.memoizedState;f=b.getDerivedStateFromProps;"function"===typeof f&&(Di(a,b,f,c),e.state=a.memoizedState);"function"===typeof b.getDerivedStateFromProps||"function"===typeof e.getSnapshotBeforeUpdate||"function"!==typeof e.UNSAFE_componentWillMount&&"function"!==typeof e.componentWillMount||(b=e.state,
"function"===typeof e.componentWillMount&&e.componentWillMount(),"function"===typeof e.UNSAFE_componentWillMount&&e.UNSAFE_componentWillMount(),b!==e.state&&Ei.enqueueReplaceState(e,e.state,null),qh(a,c,e,d),e.state=a.memoizedState);"function"===typeof e.componentDidMount&&(a.flags|=4194308)}function Ji(a,b){try{var c="",d=b;do c+=Pa(d),d=d.return;while(d);var e=c}catch(f){e="\nError generating stack: "+f.message+"\n"+f.stack}return{value:a,source:b,stack:e,digest:null}}
function Ki(a,b,c){return{value:a,source:null,stack:null!=c?c:null,digest:null!=b?b:null}}function Li(a,b){try{console.error(b.value)}catch(c){setTimeout(function(){throw c;})}}var Mi="function"===typeof WeakMap?WeakMap:Map;function Ni(a,b,c){c=mh(-1,c);c.tag=3;c.payload={element:null};var d=b.value;c.callback=function(){Oi||(Oi=!0,Pi=d);Li(a,b)};return c}
function Qi(a,b,c){c=mh(-1,c);c.tag=3;var d=a.type.getDerivedStateFromError;if("function"===typeof d){var e=b.value;c.payload=function(){return d(e)};c.callback=function(){Li(a,b)}}var f=a.stateNode;null!==f&&"function"===typeof f.componentDidCatch&&(c.callback=function(){Li(a,b);"function"!==typeof d&&(null===Ri?Ri=new Set([this]):Ri.add(this));var c=b.stack;this.componentDidCatch(b.value,{componentStack:null!==c?c:""})});return c}
function Si(a,b,c){var d=a.pingCache;if(null===d){d=a.pingCache=new Mi;var e=new Set;d.set(b,e)}else e=d.get(b),void 0===e&&(e=new Set,d.set(b,e));e.has(c)||(e.add(c),a=Ti.bind(null,a,b,c),b.then(a,a))}function Ui(a){do{var b;if(b=13===a.tag)b=a.memoizedState,b=null!==b?null!==b.dehydrated?!0:!1:!0;if(b)return a;a=a.return}while(null!==a);return null}
function Vi(a,b,c,d,e){if(0===(a.mode&1))return a===b?a.flags|=65536:(a.flags|=128,c.flags|=131072,c.flags&=-52805,1===c.tag&&(null===c.alternate?c.tag=17:(b=mh(-1,1),b.tag=2,nh(c,b,1))),c.lanes|=1),a;a.flags|=65536;a.lanes=e;return a}var Wi=ua.ReactCurrentOwner,dh=!1;function Xi(a,b,c,d){b.child=null===a?Vg(b,null,c,d):Ug(b,a.child,c,d)}
function Yi(a,b,c,d,e){c=c.render;var f=b.ref;ch(b,e);d=Nh(a,b,c,d,f,e);c=Sh();if(null!==a&&!dh)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,Zi(a,b,e);I&&c&&vg(b);b.flags|=1;Xi(a,b,d,e);return b.child}
function $i(a,b,c,d,e){if(null===a){var f=c.type;if("function"===typeof f&&!aj(f)&&void 0===f.defaultProps&&null===c.compare&&void 0===c.defaultProps)return b.tag=15,b.type=f,bj(a,b,f,d,e);a=Rg(c.type,null,d,b,b.mode,e);a.ref=b.ref;a.return=b;return b.child=a}f=a.child;if(0===(a.lanes&e)){var g=f.memoizedProps;c=c.compare;c=null!==c?c:Ie;if(c(g,d)&&a.ref===b.ref)return Zi(a,b,e)}b.flags|=1;a=Pg(f,d);a.ref=b.ref;a.return=b;return b.child=a}
function bj(a,b,c,d,e){if(null!==a){var f=a.memoizedProps;if(Ie(f,d)&&a.ref===b.ref)if(dh=!1,b.pendingProps=d=f,0!==(a.lanes&e))0!==(a.flags&131072)&&(dh=!0);else return b.lanes=a.lanes,Zi(a,b,e)}return cj(a,b,c,d,e)}
function dj(a,b,c){var d=b.pendingProps,e=d.children,f=null!==a?a.memoizedState:null;if("hidden"===d.mode)if(0===(b.mode&1))b.memoizedState={baseLanes:0,cachePool:null,transitions:null},G(ej,fj),fj|=c;else{if(0===(c&1073741824))return a=null!==f?f.baseLanes|c:c,b.lanes=b.childLanes=1073741824,b.memoizedState={baseLanes:a,cachePool:null,transitions:null},b.updateQueue=null,G(ej,fj),fj|=a,null;b.memoizedState={baseLanes:0,cachePool:null,transitions:null};d=null!==f?f.baseLanes:c;G(ej,fj);fj|=d}else null!==
f?(d=f.baseLanes|c,b.memoizedState=null):d=c,G(ej,fj),fj|=d;Xi(a,b,e,c);return b.child}function gj(a,b){var c=b.ref;if(null===a&&null!==c||null!==a&&a.ref!==c)b.flags|=512,b.flags|=2097152}function cj(a,b,c,d,e){var f=Zf(c)?Xf:H.current;f=Yf(b,f);ch(b,e);c=Nh(a,b,c,d,f,e);d=Sh();if(null!==a&&!dh)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,Zi(a,b,e);I&&d&&vg(b);b.flags|=1;Xi(a,b,c,e);return b.child}
function hj(a,b,c,d,e){if(Zf(c)){var f=!0;cg(b)}else f=!1;ch(b,e);if(null===b.stateNode)ij(a,b),Gi(b,c,d),Ii(b,c,d,e),d=!0;else if(null===a){var g=b.stateNode,h=b.memoizedProps;g.props=h;var k=g.context,l=c.contextType;"object"===typeof l&&null!==l?l=eh(l):(l=Zf(c)?Xf:H.current,l=Yf(b,l));var m=c.getDerivedStateFromProps,q="function"===typeof m||"function"===typeof g.getSnapshotBeforeUpdate;q||"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||
(h!==d||k!==l)&&Hi(b,g,d,l);jh=!1;var r=b.memoizedState;g.state=r;qh(b,d,g,e);k=b.memoizedState;h!==d||r!==k||Wf.current||jh?("function"===typeof m&&(Di(b,c,m,d),k=b.memoizedState),(h=jh||Fi(b,c,h,d,r,k,l))?(q||"function"!==typeof g.UNSAFE_componentWillMount&&"function"!==typeof g.componentWillMount||("function"===typeof g.componentWillMount&&g.componentWillMount(),"function"===typeof g.UNSAFE_componentWillMount&&g.UNSAFE_componentWillMount()),"function"===typeof g.componentDidMount&&(b.flags|=4194308)):
("function"===typeof g.componentDidMount&&(b.flags|=4194308),b.memoizedProps=d,b.memoizedState=k),g.props=d,g.state=k,g.context=l,d=h):("function"===typeof g.componentDidMount&&(b.flags|=4194308),d=!1)}else{g=b.stateNode;lh(a,b);h=b.memoizedProps;l=b.type===b.elementType?h:Ci(b.type,h);g.props=l;q=b.pendingProps;r=g.context;k=c.contextType;"object"===typeof k&&null!==k?k=eh(k):(k=Zf(c)?Xf:H.current,k=Yf(b,k));var y=c.getDerivedStateFromProps;(m="function"===typeof y||"function"===typeof g.getSnapshotBeforeUpdate)||
"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||(h!==q||r!==k)&&Hi(b,g,d,k);jh=!1;r=b.memoizedState;g.state=r;qh(b,d,g,e);var n=b.memoizedState;h!==q||r!==n||Wf.current||jh?("function"===typeof y&&(Di(b,c,y,d),n=b.memoizedState),(l=jh||Fi(b,c,l,d,r,n,k)||!1)?(m||"function"!==typeof g.UNSAFE_componentWillUpdate&&"function"!==typeof g.componentWillUpdate||("function"===typeof g.componentWillUpdate&&g.componentWillUpdate(d,n,k),"function"===typeof g.UNSAFE_componentWillUpdate&&
g.UNSAFE_componentWillUpdate(d,n,k)),"function"===typeof g.componentDidUpdate&&(b.flags|=4),"function"===typeof g.getSnapshotBeforeUpdate&&(b.flags|=1024)):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),b.memoizedProps=d,b.memoizedState=n),g.props=d,g.state=n,g.context=k,d=l):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===
a.memoizedState||(b.flags|=4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),d=!1)}return jj(a,b,c,d,f,e)}
function jj(a,b,c,d,e,f){gj(a,b);var g=0!==(b.flags&128);if(!d&&!g)return e&&dg(b,c,!1),Zi(a,b,f);d=b.stateNode;Wi.current=b;var h=g&&"function"!==typeof c.getDerivedStateFromError?null:d.render();b.flags|=1;null!==a&&g?(b.child=Ug(b,a.child,null,f),b.child=Ug(b,null,h,f)):Xi(a,b,h,f);b.memoizedState=d.state;e&&dg(b,c,!0);return b.child}function kj(a){var b=a.stateNode;b.pendingContext?ag(a,b.pendingContext,b.pendingContext!==b.context):b.context&&ag(a,b.context,!1);yh(a,b.containerInfo)}
function lj(a,b,c,d,e){Ig();Jg(e);b.flags|=256;Xi(a,b,c,d);return b.child}var mj={dehydrated:null,treeContext:null,retryLane:0};function nj(a){return{baseLanes:a,cachePool:null,transitions:null}}
function oj(a,b,c){var d=b.pendingProps,e=L.current,f=!1,g=0!==(b.flags&128),h;(h=g)||(h=null!==a&&null===a.memoizedState?!1:0!==(e&2));if(h)f=!0,b.flags&=-129;else if(null===a||null!==a.memoizedState)e|=1;G(L,e&1);if(null===a){Eg(b);a=b.memoizedState;if(null!==a&&(a=a.dehydrated,null!==a))return 0===(b.mode&1)?b.lanes=1:"$!"===a.data?b.lanes=8:b.lanes=1073741824,null;g=d.children;a=d.fallback;return f?(d=b.mode,f=b.child,g={mode:"hidden",children:g},0===(d&1)&&null!==f?(f.childLanes=0,f.pendingProps=
g):f=pj(g,d,0,null),a=Tg(a,d,c,null),f.return=b,a.return=b,f.sibling=a,b.child=f,b.child.memoizedState=nj(c),b.memoizedState=mj,a):qj(b,g)}e=a.memoizedState;if(null!==e&&(h=e.dehydrated,null!==h))return rj(a,b,g,d,h,e,c);if(f){f=d.fallback;g=b.mode;e=a.child;h=e.sibling;var k={mode:"hidden",children:d.children};0===(g&1)&&b.child!==e?(d=b.child,d.childLanes=0,d.pendingProps=k,b.deletions=null):(d=Pg(e,k),d.subtreeFlags=e.subtreeFlags&14680064);null!==h?f=Pg(h,f):(f=Tg(f,g,c,null),f.flags|=2);f.return=
b;d.return=b;d.sibling=f;b.child=d;d=f;f=b.child;g=a.child.memoizedState;g=null===g?nj(c):{baseLanes:g.baseLanes|c,cachePool:null,transitions:g.transitions};f.memoizedState=g;f.childLanes=a.childLanes&~c;b.memoizedState=mj;return d}f=a.child;a=f.sibling;d=Pg(f,{mode:"visible",children:d.children});0===(b.mode&1)&&(d.lanes=c);d.return=b;d.sibling=null;null!==a&&(c=b.deletions,null===c?(b.deletions=[a],b.flags|=16):c.push(a));b.child=d;b.memoizedState=null;return d}
function qj(a,b){b=pj({mode:"visible",children:b},a.mode,0,null);b.return=a;return a.child=b}function sj(a,b,c,d){null!==d&&Jg(d);Ug(b,a.child,null,c);a=qj(b,b.pendingProps.children);a.flags|=2;b.memoizedState=null;return a}
function rj(a,b,c,d,e,f,g){if(c){if(b.flags&256)return b.flags&=-257,d=Ki(Error(p(422))),sj(a,b,g,d);if(null!==b.memoizedState)return b.child=a.child,b.flags|=128,null;f=d.fallback;e=b.mode;d=pj({mode:"visible",children:d.children},e,0,null);f=Tg(f,e,g,null);f.flags|=2;d.return=b;f.return=b;d.sibling=f;b.child=d;0!==(b.mode&1)&&Ug(b,a.child,null,g);b.child.memoizedState=nj(g);b.memoizedState=mj;return f}if(0===(b.mode&1))return sj(a,b,g,null);if("$!"===e.data){d=e.nextSibling&&e.nextSibling.dataset;
if(d)var h=d.dgst;d=h;f=Error(p(419));d=Ki(f,d,void 0);return sj(a,b,g,d)}h=0!==(g&a.childLanes);if(dh||h){d=Q;if(null!==d){switch(g&-g){case 4:e=2;break;case 16:e=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:e=32;break;case 536870912:e=268435456;break;default:e=0}e=0!==(e&(d.suspendedLanes|g))?0:e;
0!==e&&e!==f.retryLane&&(f.retryLane=e,ih(a,e),gi(d,a,e,-1))}tj();d=Ki(Error(p(421)));return sj(a,b,g,d)}if("$?"===e.data)return b.flags|=128,b.child=a.child,b=uj.bind(null,a),e._reactRetry=b,null;a=f.treeContext;yg=Lf(e.nextSibling);xg=b;I=!0;zg=null;null!==a&&(og[pg++]=rg,og[pg++]=sg,og[pg++]=qg,rg=a.id,sg=a.overflow,qg=b);b=qj(b,d.children);b.flags|=4096;return b}function vj(a,b,c){a.lanes|=b;var d=a.alternate;null!==d&&(d.lanes|=b);bh(a.return,b,c)}
function wj(a,b,c,d,e){var f=a.memoizedState;null===f?a.memoizedState={isBackwards:b,rendering:null,renderingStartTime:0,last:d,tail:c,tailMode:e}:(f.isBackwards=b,f.rendering=null,f.renderingStartTime=0,f.last=d,f.tail=c,f.tailMode=e)}
function xj(a,b,c){var d=b.pendingProps,e=d.revealOrder,f=d.tail;Xi(a,b,d.children,c);d=L.current;if(0!==(d&2))d=d&1|2,b.flags|=128;else{if(null!==a&&0!==(a.flags&128))a:for(a=b.child;null!==a;){if(13===a.tag)null!==a.memoizedState&&vj(a,c,b);else if(19===a.tag)vj(a,c,b);else if(null!==a.child){a.child.return=a;a=a.child;continue}if(a===b)break a;for(;null===a.sibling;){if(null===a.return||a.return===b)break a;a=a.return}a.sibling.return=a.return;a=a.sibling}d&=1}G(L,d);if(0===(b.mode&1))b.memoizedState=
null;else switch(e){case "forwards":c=b.child;for(e=null;null!==c;)a=c.alternate,null!==a&&null===Ch(a)&&(e=c),c=c.sibling;c=e;null===c?(e=b.child,b.child=null):(e=c.sibling,c.sibling=null);wj(b,!1,e,c,f);break;case "backwards":c=null;e=b.child;for(b.child=null;null!==e;){a=e.alternate;if(null!==a&&null===Ch(a)){b.child=e;break}a=e.sibling;e.sibling=c;c=e;e=a}wj(b,!0,c,null,f);break;case "together":wj(b,!1,null,null,void 0);break;default:b.memoizedState=null}return b.child}
function ij(a,b){0===(b.mode&1)&&null!==a&&(a.alternate=null,b.alternate=null,b.flags|=2)}function Zi(a,b,c){null!==a&&(b.dependencies=a.dependencies);rh|=b.lanes;if(0===(c&b.childLanes))return null;if(null!==a&&b.child!==a.child)throw Error(p(153));if(null!==b.child){a=b.child;c=Pg(a,a.pendingProps);b.child=c;for(c.return=b;null!==a.sibling;)a=a.sibling,c=c.sibling=Pg(a,a.pendingProps),c.return=b;c.sibling=null}return b.child}
function yj(a,b,c){switch(b.tag){case 3:kj(b);Ig();break;case 5:Ah(b);break;case 1:Zf(b.type)&&cg(b);break;case 4:yh(b,b.stateNode.containerInfo);break;case 10:var d=b.type._context,e=b.memoizedProps.value;G(Wg,d._currentValue);d._currentValue=e;break;case 13:d=b.memoizedState;if(null!==d){if(null!==d.dehydrated)return G(L,L.current&1),b.flags|=128,null;if(0!==(c&b.child.childLanes))return oj(a,b,c);G(L,L.current&1);a=Zi(a,b,c);return null!==a?a.sibling:null}G(L,L.current&1);break;case 19:d=0!==(c&
b.childLanes);if(0!==(a.flags&128)){if(d)return xj(a,b,c);b.flags|=128}e=b.memoizedState;null!==e&&(e.rendering=null,e.tail=null,e.lastEffect=null);G(L,L.current);if(d)break;else return null;case 22:case 23:return b.lanes=0,dj(a,b,c)}return Zi(a,b,c)}var zj,Aj,Bj,Cj;
zj=function(a,b){for(var c=b.child;null!==c;){if(5===c.tag||6===c.tag)a.appendChild(c.stateNode);else if(4!==c.tag&&null!==c.child){c.child.return=c;c=c.child;continue}if(c===b)break;for(;null===c.sibling;){if(null===c.return||c.return===b)return;c=c.return}c.sibling.return=c.return;c=c.sibling}};Aj=function(){};
Bj=function(a,b,c,d){var e=a.memoizedProps;if(e!==d){a=b.stateNode;xh(uh.current);var f=null;switch(c){case "input":e=Ya(a,e);d=Ya(a,d);f=[];break;case "select":e=A({},e,{value:void 0});d=A({},d,{value:void 0});f=[];break;case "textarea":e=gb(a,e);d=gb(a,d);f=[];break;default:"function"!==typeof e.onClick&&"function"===typeof d.onClick&&(a.onclick=Bf)}ub(c,d);var g;c=null;for(l in e)if(!d.hasOwnProperty(l)&&e.hasOwnProperty(l)&&null!=e[l])if("style"===l){var h=e[l];for(g in h)h.hasOwnProperty(g)&&
(c||(c={}),c[g]="")}else"dangerouslySetInnerHTML"!==l&&"children"!==l&&"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&"autoFocus"!==l&&(ea.hasOwnProperty(l)?f||(f=[]):(f=f||[]).push(l,null));for(l in d){var k=d[l];h=null!=e?e[l]:void 0;if(d.hasOwnProperty(l)&&k!==h&&(null!=k||null!=h))if("style"===l)if(h){for(g in h)!h.hasOwnProperty(g)||k&&k.hasOwnProperty(g)||(c||(c={}),c[g]="");for(g in k)k.hasOwnProperty(g)&&h[g]!==k[g]&&(c||(c={}),c[g]=k[g])}else c||(f||(f=[]),f.push(l,
c)),c=k;else"dangerouslySetInnerHTML"===l?(k=k?k.__html:void 0,h=h?h.__html:void 0,null!=k&&h!==k&&(f=f||[]).push(l,k)):"children"===l?"string"!==typeof k&&"number"!==typeof k||(f=f||[]).push(l,""+k):"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&(ea.hasOwnProperty(l)?(null!=k&&"onScroll"===l&&D("scroll",a),f||h===k||(f=[])):(f=f||[]).push(l,k))}c&&(f=f||[]).push("style",c);var l=f;if(b.updateQueue=l)b.flags|=4}};Cj=function(a,b,c,d){c!==d&&(b.flags|=4)};
function Dj(a,b){if(!I)switch(a.tailMode){case "hidden":b=a.tail;for(var c=null;null!==b;)null!==b.alternate&&(c=b),b=b.sibling;null===c?a.tail=null:c.sibling=null;break;case "collapsed":c=a.tail;for(var d=null;null!==c;)null!==c.alternate&&(d=c),c=c.sibling;null===d?b||null===a.tail?a.tail=null:a.tail.sibling=null:d.sibling=null}}
function S(a){var b=null!==a.alternate&&a.alternate.child===a.child,c=0,d=0;if(b)for(var e=a.child;null!==e;)c|=e.lanes|e.childLanes,d|=e.subtreeFlags&14680064,d|=e.flags&14680064,e.return=a,e=e.sibling;else for(e=a.child;null!==e;)c|=e.lanes|e.childLanes,d|=e.subtreeFlags,d|=e.flags,e.return=a,e=e.sibling;a.subtreeFlags|=d;a.childLanes=c;return b}
function Ej(a,b,c){var d=b.pendingProps;wg(b);switch(b.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return S(b),null;case 1:return Zf(b.type)&&$f(),S(b),null;case 3:d=b.stateNode;zh();E(Wf);E(H);Eh();d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null);if(null===a||null===a.child)Gg(b)?b.flags|=4:null===a||a.memoizedState.isDehydrated&&0===(b.flags&256)||(b.flags|=1024,null!==zg&&(Fj(zg),zg=null));Aj(a,b);S(b);return null;case 5:Bh(b);var e=xh(wh.current);
c=b.type;if(null!==a&&null!=b.stateNode)Bj(a,b,c,d,e),a.ref!==b.ref&&(b.flags|=512,b.flags|=2097152);else{if(!d){if(null===b.stateNode)throw Error(p(166));S(b);return null}a=xh(uh.current);if(Gg(b)){d=b.stateNode;c=b.type;var f=b.memoizedProps;d[Of]=b;d[Pf]=f;a=0!==(b.mode&1);switch(c){case "dialog":D("cancel",d);D("close",d);break;case "iframe":case "object":case "embed":D("load",d);break;case "video":case "audio":for(e=0;e<lf.length;e++)D(lf[e],d);break;case "source":D("error",d);break;case "img":case "image":case "link":D("error",
d);D("load",d);break;case "details":D("toggle",d);break;case "input":Za(d,f);D("invalid",d);break;case "select":d._wrapperState={wasMultiple:!!f.multiple};D("invalid",d);break;case "textarea":hb(d,f),D("invalid",d)}ub(c,f);e=null;for(var g in f)if(f.hasOwnProperty(g)){var h=f[g];"children"===g?"string"===typeof h?d.textContent!==h&&(!0!==f.suppressHydrationWarning&&Af(d.textContent,h,a),e=["children",h]):"number"===typeof h&&d.textContent!==""+h&&(!0!==f.suppressHydrationWarning&&Af(d.textContent,
h,a),e=["children",""+h]):ea.hasOwnProperty(g)&&null!=h&&"onScroll"===g&&D("scroll",d)}switch(c){case "input":Va(d);db(d,f,!0);break;case "textarea":Va(d);jb(d);break;case "select":case "option":break;default:"function"===typeof f.onClick&&(d.onclick=Bf)}d=e;b.updateQueue=d;null!==d&&(b.flags|=4)}else{g=9===e.nodeType?e:e.ownerDocument;"http://www.w3.org/1999/xhtml"===a&&(a=kb(c));"http://www.w3.org/1999/xhtml"===a?"script"===c?(a=g.createElement("div"),a.innerHTML="<script>\x3c/script>",a=a.removeChild(a.firstChild)):
"string"===typeof d.is?a=g.createElement(c,{is:d.is}):(a=g.createElement(c),"select"===c&&(g=a,d.multiple?g.multiple=!0:d.size&&(g.size=d.size))):a=g.createElementNS(a,c);a[Of]=b;a[Pf]=d;zj(a,b,!1,!1);b.stateNode=a;a:{g=vb(c,d);switch(c){case "dialog":D("cancel",a);D("close",a);e=d;break;case "iframe":case "object":case "embed":D("load",a);e=d;break;case "video":case "audio":for(e=0;e<lf.length;e++)D(lf[e],a);e=d;break;case "source":D("error",a);e=d;break;case "img":case "image":case "link":D("error",
a);D("load",a);e=d;break;case "details":D("toggle",a);e=d;break;case "input":Za(a,d);e=Ya(a,d);D("invalid",a);break;case "option":e=d;break;case "select":a._wrapperState={wasMultiple:!!d.multiple};e=A({},d,{value:void 0});D("invalid",a);break;case "textarea":hb(a,d);e=gb(a,d);D("invalid",a);break;default:e=d}ub(c,e);h=e;for(f in h)if(h.hasOwnProperty(f)){var k=h[f];"style"===f?sb(a,k):"dangerouslySetInnerHTML"===f?(k=k?k.__html:void 0,null!=k&&nb(a,k)):"children"===f?"string"===typeof k?("textarea"!==
c||""!==k)&&ob(a,k):"number"===typeof k&&ob(a,""+k):"suppressContentEditableWarning"!==f&&"suppressHydrationWarning"!==f&&"autoFocus"!==f&&(ea.hasOwnProperty(f)?null!=k&&"onScroll"===f&&D("scroll",a):null!=k&&ta(a,f,k,g))}switch(c){case "input":Va(a);db(a,d,!1);break;case "textarea":Va(a);jb(a);break;case "option":null!=d.value&&a.setAttribute("value",""+Sa(d.value));break;case "select":a.multiple=!!d.multiple;f=d.value;null!=f?fb(a,!!d.multiple,f,!1):null!=d.defaultValue&&fb(a,!!d.multiple,d.defaultValue,
!0);break;default:"function"===typeof e.onClick&&(a.onclick=Bf)}switch(c){case "button":case "input":case "select":case "textarea":d=!!d.autoFocus;break a;case "img":d=!0;break a;default:d=!1}}d&&(b.flags|=4)}null!==b.ref&&(b.flags|=512,b.flags|=2097152)}S(b);return null;case 6:if(a&&null!=b.stateNode)Cj(a,b,a.memoizedProps,d);else{if("string"!==typeof d&&null===b.stateNode)throw Error(p(166));c=xh(wh.current);xh(uh.current);if(Gg(b)){d=b.stateNode;c=b.memoizedProps;d[Of]=b;if(f=d.nodeValue!==c)if(a=
xg,null!==a)switch(a.tag){case 3:Af(d.nodeValue,c,0!==(a.mode&1));break;case 5:!0!==a.memoizedProps.suppressHydrationWarning&&Af(d.nodeValue,c,0!==(a.mode&1))}f&&(b.flags|=4)}else d=(9===c.nodeType?c:c.ownerDocument).createTextNode(d),d[Of]=b,b.stateNode=d}S(b);return null;case 13:E(L);d=b.memoizedState;if(null===a||null!==a.memoizedState&&null!==a.memoizedState.dehydrated){if(I&&null!==yg&&0!==(b.mode&1)&&0===(b.flags&128))Hg(),Ig(),b.flags|=98560,f=!1;else if(f=Gg(b),null!==d&&null!==d.dehydrated){if(null===
a){if(!f)throw Error(p(318));f=b.memoizedState;f=null!==f?f.dehydrated:null;if(!f)throw Error(p(317));f[Of]=b}else Ig(),0===(b.flags&128)&&(b.memoizedState=null),b.flags|=4;S(b);f=!1}else null!==zg&&(Fj(zg),zg=null),f=!0;if(!f)return b.flags&65536?b:null}if(0!==(b.flags&128))return b.lanes=c,b;d=null!==d;d!==(null!==a&&null!==a.memoizedState)&&d&&(b.child.flags|=8192,0!==(b.mode&1)&&(null===a||0!==(L.current&1)?0===T&&(T=3):tj()));null!==b.updateQueue&&(b.flags|=4);S(b);return null;case 4:return zh(),
Aj(a,b),null===a&&sf(b.stateNode.containerInfo),S(b),null;case 10:return ah(b.type._context),S(b),null;case 17:return Zf(b.type)&&$f(),S(b),null;case 19:E(L);f=b.memoizedState;if(null===f)return S(b),null;d=0!==(b.flags&128);g=f.rendering;if(null===g)if(d)Dj(f,!1);else{if(0!==T||null!==a&&0!==(a.flags&128))for(a=b.child;null!==a;){g=Ch(a);if(null!==g){b.flags|=128;Dj(f,!1);d=g.updateQueue;null!==d&&(b.updateQueue=d,b.flags|=4);b.subtreeFlags=0;d=c;for(c=b.child;null!==c;)f=c,a=d,f.flags&=14680066,
g=f.alternate,null===g?(f.childLanes=0,f.lanes=a,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=g.childLanes,f.lanes=g.lanes,f.child=g.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=g.memoizedProps,f.memoizedState=g.memoizedState,f.updateQueue=g.updateQueue,f.type=g.type,a=g.dependencies,f.dependencies=null===a?null:{lanes:a.lanes,firstContext:a.firstContext}),c=c.sibling;G(L,L.current&1|2);return b.child}a=
a.sibling}null!==f.tail&&B()>Gj&&(b.flags|=128,d=!0,Dj(f,!1),b.lanes=4194304)}else{if(!d)if(a=Ch(g),null!==a){if(b.flags|=128,d=!0,c=a.updateQueue,null!==c&&(b.updateQueue=c,b.flags|=4),Dj(f,!0),null===f.tail&&"hidden"===f.tailMode&&!g.alternate&&!I)return S(b),null}else 2*B()-f.renderingStartTime>Gj&&1073741824!==c&&(b.flags|=128,d=!0,Dj(f,!1),b.lanes=4194304);f.isBackwards?(g.sibling=b.child,b.child=g):(c=f.last,null!==c?c.sibling=g:b.child=g,f.last=g)}if(null!==f.tail)return b=f.tail,f.rendering=
b,f.tail=b.sibling,f.renderingStartTime=B(),b.sibling=null,c=L.current,G(L,d?c&1|2:c&1),b;S(b);return null;case 22:case 23:return Hj(),d=null!==b.memoizedState,null!==a&&null!==a.memoizedState!==d&&(b.flags|=8192),d&&0!==(b.mode&1)?0!==(fj&1073741824)&&(S(b),b.subtreeFlags&6&&(b.flags|=8192)):S(b),null;case 24:return null;case 25:return null}throw Error(p(156,b.tag));}
function Ij(a,b){wg(b);switch(b.tag){case 1:return Zf(b.type)&&$f(),a=b.flags,a&65536?(b.flags=a&-65537|128,b):null;case 3:return zh(),E(Wf),E(H),Eh(),a=b.flags,0!==(a&65536)&&0===(a&128)?(b.flags=a&-65537|128,b):null;case 5:return Bh(b),null;case 13:E(L);a=b.memoizedState;if(null!==a&&null!==a.dehydrated){if(null===b.alternate)throw Error(p(340));Ig()}a=b.flags;return a&65536?(b.flags=a&-65537|128,b):null;case 19:return E(L),null;case 4:return zh(),null;case 10:return ah(b.type._context),null;case 22:case 23:return Hj(),
null;case 24:return null;default:return null}}var Jj=!1,U=!1,Kj="function"===typeof WeakSet?WeakSet:Set,V=null;function Lj(a,b){var c=a.ref;if(null!==c)if("function"===typeof c)try{c(null)}catch(d){W(a,b,d)}else c.current=null}function Mj(a,b,c){try{c()}catch(d){W(a,b,d)}}var Nj=!1;
function Oj(a,b){Cf=dd;a=Me();if(Ne(a)){if("selectionStart"in a)var c={start:a.selectionStart,end:a.selectionEnd};else a:{c=(c=a.ownerDocument)&&c.defaultView||window;var d=c.getSelection&&c.getSelection();if(d&&0!==d.rangeCount){c=d.anchorNode;var e=d.anchorOffset,f=d.focusNode;d=d.focusOffset;try{c.nodeType,f.nodeType}catch(F){c=null;break a}var g=0,h=-1,k=-1,l=0,m=0,q=a,r=null;b:for(;;){for(var y;;){q!==c||0!==e&&3!==q.nodeType||(h=g+e);q!==f||0!==d&&3!==q.nodeType||(k=g+d);3===q.nodeType&&(g+=
q.nodeValue.length);if(null===(y=q.firstChild))break;r=q;q=y}for(;;){if(q===a)break b;r===c&&++l===e&&(h=g);r===f&&++m===d&&(k=g);if(null!==(y=q.nextSibling))break;q=r;r=q.parentNode}q=y}c=-1===h||-1===k?null:{start:h,end:k}}else c=null}c=c||{start:0,end:0}}else c=null;Df={focusedElem:a,selectionRange:c};dd=!1;for(V=b;null!==V;)if(b=V,a=b.child,0!==(b.subtreeFlags&1028)&&null!==a)a.return=b,V=a;else for(;null!==V;){b=V;try{var n=b.alternate;if(0!==(b.flags&1024))switch(b.tag){case 0:case 11:case 15:break;
case 1:if(null!==n){var t=n.memoizedProps,J=n.memoizedState,x=b.stateNode,w=x.getSnapshotBeforeUpdate(b.elementType===b.type?t:Ci(b.type,t),J);x.__reactInternalSnapshotBeforeUpdate=w}break;case 3:var u=b.stateNode.containerInfo;1===u.nodeType?u.textContent="":9===u.nodeType&&u.documentElement&&u.removeChild(u.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(p(163));}}catch(F){W(b,b.return,F)}a=b.sibling;if(null!==a){a.return=b.return;V=a;break}V=b.return}n=Nj;Nj=!1;return n}
function Pj(a,b,c){var d=b.updateQueue;d=null!==d?d.lastEffect:null;if(null!==d){var e=d=d.next;do{if((e.tag&a)===a){var f=e.destroy;e.destroy=void 0;void 0!==f&&Mj(b,c,f)}e=e.next}while(e!==d)}}function Qj(a,b){b=b.updateQueue;b=null!==b?b.lastEffect:null;if(null!==b){var c=b=b.next;do{if((c.tag&a)===a){var d=c.create;c.destroy=d()}c=c.next}while(c!==b)}}function Rj(a){var b=a.ref;if(null!==b){var c=a.stateNode;switch(a.tag){case 5:a=c;break;default:a=c}"function"===typeof b?b(a):b.current=a}}
function Sj(a){var b=a.alternate;null!==b&&(a.alternate=null,Sj(b));a.child=null;a.deletions=null;a.sibling=null;5===a.tag&&(b=a.stateNode,null!==b&&(delete b[Of],delete b[Pf],delete b[of],delete b[Qf],delete b[Rf]));a.stateNode=null;a.return=null;a.dependencies=null;a.memoizedProps=null;a.memoizedState=null;a.pendingProps=null;a.stateNode=null;a.updateQueue=null}function Tj(a){return 5===a.tag||3===a.tag||4===a.tag}
function Uj(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Tj(a.return))return null;a=a.return}a.sibling.return=a.return;for(a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(a.flags&2)continue a;if(null===a.child||4===a.tag)continue a;else a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}
function Vj(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?8===c.nodeType?c.parentNode.insertBefore(a,b):c.insertBefore(a,b):(8===c.nodeType?(b=c.parentNode,b.insertBefore(a,c)):(b=c,b.appendChild(a)),c=c._reactRootContainer,null!==c&&void 0!==c||null!==b.onclick||(b.onclick=Bf));else if(4!==d&&(a=a.child,null!==a))for(Vj(a,b,c),a=a.sibling;null!==a;)Vj(a,b,c),a=a.sibling}
function Wj(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?c.insertBefore(a,b):c.appendChild(a);else if(4!==d&&(a=a.child,null!==a))for(Wj(a,b,c),a=a.sibling;null!==a;)Wj(a,b,c),a=a.sibling}var X=null,Xj=!1;function Yj(a,b,c){for(c=c.child;null!==c;)Zj(a,b,c),c=c.sibling}
function Zj(a,b,c){if(lc&&"function"===typeof lc.onCommitFiberUnmount)try{lc.onCommitFiberUnmount(kc,c)}catch(h){}switch(c.tag){case 5:U||Lj(c,b);case 6:var d=X,e=Xj;X=null;Yj(a,b,c);X=d;Xj=e;null!==X&&(Xj?(a=X,c=c.stateNode,8===a.nodeType?a.parentNode.removeChild(c):a.removeChild(c)):X.removeChild(c.stateNode));break;case 18:null!==X&&(Xj?(a=X,c=c.stateNode,8===a.nodeType?Kf(a.parentNode,c):1===a.nodeType&&Kf(a,c),bd(a)):Kf(X,c.stateNode));break;case 4:d=X;e=Xj;X=c.stateNode.containerInfo;Xj=!0;
Yj(a,b,c);X=d;Xj=e;break;case 0:case 11:case 14:case 15:if(!U&&(d=c.updateQueue,null!==d&&(d=d.lastEffect,null!==d))){e=d=d.next;do{var f=e,g=f.destroy;f=f.tag;void 0!==g&&(0!==(f&2)?Mj(c,b,g):0!==(f&4)&&Mj(c,b,g));e=e.next}while(e!==d)}Yj(a,b,c);break;case 1:if(!U&&(Lj(c,b),d=c.stateNode,"function"===typeof d.componentWillUnmount))try{d.props=c.memoizedProps,d.state=c.memoizedState,d.componentWillUnmount()}catch(h){W(c,b,h)}Yj(a,b,c);break;case 21:Yj(a,b,c);break;case 22:c.mode&1?(U=(d=U)||null!==
c.memoizedState,Yj(a,b,c),U=d):Yj(a,b,c);break;default:Yj(a,b,c)}}function ak(a){var b=a.updateQueue;if(null!==b){a.updateQueue=null;var c=a.stateNode;null===c&&(c=a.stateNode=new Kj);b.forEach(function(b){var d=bk.bind(null,a,b);c.has(b)||(c.add(b),b.then(d,d))})}}
function ck(a,b){var c=b.deletions;if(null!==c)for(var d=0;d<c.length;d++){var e=c[d];try{var f=a,g=b,h=g;a:for(;null!==h;){switch(h.tag){case 5:X=h.stateNode;Xj=!1;break a;case 3:X=h.stateNode.containerInfo;Xj=!0;break a;case 4:X=h.stateNode.containerInfo;Xj=!0;break a}h=h.return}if(null===X)throw Error(p(160));Zj(f,g,e);X=null;Xj=!1;var k=e.alternate;null!==k&&(k.return=null);e.return=null}catch(l){W(e,b,l)}}if(b.subtreeFlags&12854)for(b=b.child;null!==b;)dk(b,a),b=b.sibling}
function dk(a,b){var c=a.alternate,d=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:ck(b,a);ek(a);if(d&4){try{Pj(3,a,a.return),Qj(3,a)}catch(t){W(a,a.return,t)}try{Pj(5,a,a.return)}catch(t){W(a,a.return,t)}}break;case 1:ck(b,a);ek(a);d&512&&null!==c&&Lj(c,c.return);break;case 5:ck(b,a);ek(a);d&512&&null!==c&&Lj(c,c.return);if(a.flags&32){var e=a.stateNode;try{ob(e,"")}catch(t){W(a,a.return,t)}}if(d&4&&(e=a.stateNode,null!=e)){var f=a.memoizedProps,g=null!==c?c.memoizedProps:f,h=a.type,k=a.updateQueue;
a.updateQueue=null;if(null!==k)try{"input"===h&&"radio"===f.type&&null!=f.name&&ab(e,f);vb(h,g);var l=vb(h,f);for(g=0;g<k.length;g+=2){var m=k[g],q=k[g+1];"style"===m?sb(e,q):"dangerouslySetInnerHTML"===m?nb(e,q):"children"===m?ob(e,q):ta(e,m,q,l)}switch(h){case "input":bb(e,f);break;case "textarea":ib(e,f);break;case "select":var r=e._wrapperState.wasMultiple;e._wrapperState.wasMultiple=!!f.multiple;var y=f.value;null!=y?fb(e,!!f.multiple,y,!1):r!==!!f.multiple&&(null!=f.defaultValue?fb(e,!!f.multiple,
f.defaultValue,!0):fb(e,!!f.multiple,f.multiple?[]:"",!1))}e[Pf]=f}catch(t){W(a,a.return,t)}}break;case 6:ck(b,a);ek(a);if(d&4){if(null===a.stateNode)throw Error(p(162));e=a.stateNode;f=a.memoizedProps;try{e.nodeValue=f}catch(t){W(a,a.return,t)}}break;case 3:ck(b,a);ek(a);if(d&4&&null!==c&&c.memoizedState.isDehydrated)try{bd(b.containerInfo)}catch(t){W(a,a.return,t)}break;case 4:ck(b,a);ek(a);break;case 13:ck(b,a);ek(a);e=a.child;e.flags&8192&&(f=null!==e.memoizedState,e.stateNode.isHidden=f,!f||
null!==e.alternate&&null!==e.alternate.memoizedState||(fk=B()));d&4&&ak(a);break;case 22:m=null!==c&&null!==c.memoizedState;a.mode&1?(U=(l=U)||m,ck(b,a),U=l):ck(b,a);ek(a);if(d&8192){l=null!==a.memoizedState;if((a.stateNode.isHidden=l)&&!m&&0!==(a.mode&1))for(V=a,m=a.child;null!==m;){for(q=V=m;null!==V;){r=V;y=r.child;switch(r.tag){case 0:case 11:case 14:case 15:Pj(4,r,r.return);break;case 1:Lj(r,r.return);var n=r.stateNode;if("function"===typeof n.componentWillUnmount){d=r;c=r.return;try{b=d,n.props=
b.memoizedProps,n.state=b.memoizedState,n.componentWillUnmount()}catch(t){W(d,c,t)}}break;case 5:Lj(r,r.return);break;case 22:if(null!==r.memoizedState){gk(q);continue}}null!==y?(y.return=r,V=y):gk(q)}m=m.sibling}a:for(m=null,q=a;;){if(5===q.tag){if(null===m){m=q;try{e=q.stateNode,l?(f=e.style,"function"===typeof f.setProperty?f.setProperty("display","none","important"):f.display="none"):(h=q.stateNode,k=q.memoizedProps.style,g=void 0!==k&&null!==k&&k.hasOwnProperty("display")?k.display:null,h.style.display=
rb("display",g))}catch(t){W(a,a.return,t)}}}else if(6===q.tag){if(null===m)try{q.stateNode.nodeValue=l?"":q.memoizedProps}catch(t){W(a,a.return,t)}}else if((22!==q.tag&&23!==q.tag||null===q.memoizedState||q===a)&&null!==q.child){q.child.return=q;q=q.child;continue}if(q===a)break a;for(;null===q.sibling;){if(null===q.return||q.return===a)break a;m===q&&(m=null);q=q.return}m===q&&(m=null);q.sibling.return=q.return;q=q.sibling}}break;case 19:ck(b,a);ek(a);d&4&&ak(a);break;case 21:break;default:ck(b,
a),ek(a)}}function ek(a){var b=a.flags;if(b&2){try{a:{for(var c=a.return;null!==c;){if(Tj(c)){var d=c;break a}c=c.return}throw Error(p(160));}switch(d.tag){case 5:var e=d.stateNode;d.flags&32&&(ob(e,""),d.flags&=-33);var f=Uj(a);Wj(a,f,e);break;case 3:case 4:var g=d.stateNode.containerInfo,h=Uj(a);Vj(a,h,g);break;default:throw Error(p(161));}}catch(k){W(a,a.return,k)}a.flags&=-3}b&4096&&(a.flags&=-4097)}function hk(a,b,c){V=a;ik(a,b,c)}
function ik(a,b,c){for(var d=0!==(a.mode&1);null!==V;){var e=V,f=e.child;if(22===e.tag&&d){var g=null!==e.memoizedState||Jj;if(!g){var h=e.alternate,k=null!==h&&null!==h.memoizedState||U;h=Jj;var l=U;Jj=g;if((U=k)&&!l)for(V=e;null!==V;)g=V,k=g.child,22===g.tag&&null!==g.memoizedState?jk(e):null!==k?(k.return=g,V=k):jk(e);for(;null!==f;)V=f,ik(f,b,c),f=f.sibling;V=e;Jj=h;U=l}kk(a,b,c)}else 0!==(e.subtreeFlags&8772)&&null!==f?(f.return=e,V=f):kk(a,b,c)}}
function kk(a){for(;null!==V;){var b=V;if(0!==(b.flags&8772)){var c=b.alternate;try{if(0!==(b.flags&8772))switch(b.tag){case 0:case 11:case 15:U||Qj(5,b);break;case 1:var d=b.stateNode;if(b.flags&4&&!U)if(null===c)d.componentDidMount();else{var e=b.elementType===b.type?c.memoizedProps:Ci(b.type,c.memoizedProps);d.componentDidUpdate(e,c.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var f=b.updateQueue;null!==f&&sh(b,f,d);break;case 3:var g=b.updateQueue;if(null!==g){c=null;if(null!==b.child)switch(b.child.tag){case 5:c=
b.child.stateNode;break;case 1:c=b.child.stateNode}sh(b,g,c)}break;case 5:var h=b.stateNode;if(null===c&&b.flags&4){c=h;var k=b.memoizedProps;switch(b.type){case "button":case "input":case "select":case "textarea":k.autoFocus&&c.focus();break;case "img":k.src&&(c.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(null===b.memoizedState){var l=b.alternate;if(null!==l){var m=l.memoizedState;if(null!==m){var q=m.dehydrated;null!==q&&bd(q)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;
default:throw Error(p(163));}U||b.flags&512&&Rj(b)}catch(r){W(b,b.return,r)}}if(b===a){V=null;break}c=b.sibling;if(null!==c){c.return=b.return;V=c;break}V=b.return}}function gk(a){for(;null!==V;){var b=V;if(b===a){V=null;break}var c=b.sibling;if(null!==c){c.return=b.return;V=c;break}V=b.return}}
function jk(a){for(;null!==V;){var b=V;try{switch(b.tag){case 0:case 11:case 15:var c=b.return;try{Qj(4,b)}catch(k){W(b,c,k)}break;case 1:var d=b.stateNode;if("function"===typeof d.componentDidMount){var e=b.return;try{d.componentDidMount()}catch(k){W(b,e,k)}}var f=b.return;try{Rj(b)}catch(k){W(b,f,k)}break;case 5:var g=b.return;try{Rj(b)}catch(k){W(b,g,k)}}}catch(k){W(b,b.return,k)}if(b===a){V=null;break}var h=b.sibling;if(null!==h){h.return=b.return;V=h;break}V=b.return}}
var lk=Math.ceil,mk=ua.ReactCurrentDispatcher,nk=ua.ReactCurrentOwner,ok=ua.ReactCurrentBatchConfig,K=0,Q=null,Y=null,Z=0,fj=0,ej=Uf(0),T=0,pk=null,rh=0,qk=0,rk=0,sk=null,tk=null,fk=0,Gj=Infinity,uk=null,Oi=!1,Pi=null,Ri=null,vk=!1,wk=null,xk=0,yk=0,zk=null,Ak=-1,Bk=0;function R(){return 0!==(K&6)?B():-1!==Ak?Ak:Ak=B()}
function yi(a){if(0===(a.mode&1))return 1;if(0!==(K&2)&&0!==Z)return Z&-Z;if(null!==Kg.transition)return 0===Bk&&(Bk=yc()),Bk;a=C;if(0!==a)return a;a=window.event;a=void 0===a?16:jd(a.type);return a}function gi(a,b,c,d){if(50<yk)throw yk=0,zk=null,Error(p(185));Ac(a,c,d);if(0===(K&2)||a!==Q)a===Q&&(0===(K&2)&&(qk|=c),4===T&&Ck(a,Z)),Dk(a,d),1===c&&0===K&&0===(b.mode&1)&&(Gj=B()+500,fg&&jg())}
function Dk(a,b){var c=a.callbackNode;wc(a,b);var d=uc(a,a===Q?Z:0);if(0===d)null!==c&&bc(c),a.callbackNode=null,a.callbackPriority=0;else if(b=d&-d,a.callbackPriority!==b){null!=c&&bc(c);if(1===b)0===a.tag?ig(Ek.bind(null,a)):hg(Ek.bind(null,a)),Jf(function(){0===(K&6)&&jg()}),c=null;else{switch(Dc(d)){case 1:c=fc;break;case 4:c=gc;break;case 16:c=hc;break;case 536870912:c=jc;break;default:c=hc}c=Fk(c,Gk.bind(null,a))}a.callbackPriority=b;a.callbackNode=c}}
function Gk(a,b){Ak=-1;Bk=0;if(0!==(K&6))throw Error(p(327));var c=a.callbackNode;if(Hk()&&a.callbackNode!==c)return null;var d=uc(a,a===Q?Z:0);if(0===d)return null;if(0!==(d&30)||0!==(d&a.expiredLanes)||b)b=Ik(a,d);else{b=d;var e=K;K|=2;var f=Jk();if(Q!==a||Z!==b)uk=null,Gj=B()+500,Kk(a,b);do try{Lk();break}catch(h){Mk(a,h)}while(1);$g();mk.current=f;K=e;null!==Y?b=0:(Q=null,Z=0,b=T)}if(0!==b){2===b&&(e=xc(a),0!==e&&(d=e,b=Nk(a,e)));if(1===b)throw c=pk,Kk(a,0),Ck(a,d),Dk(a,B()),c;if(6===b)Ck(a,d);
else{e=a.current.alternate;if(0===(d&30)&&!Ok(e)&&(b=Ik(a,d),2===b&&(f=xc(a),0!==f&&(d=f,b=Nk(a,f))),1===b))throw c=pk,Kk(a,0),Ck(a,d),Dk(a,B()),c;a.finishedWork=e;a.finishedLanes=d;switch(b){case 0:case 1:throw Error(p(345));case 2:Pk(a,tk,uk);break;case 3:Ck(a,d);if((d&130023424)===d&&(b=fk+500-B(),10<b)){if(0!==uc(a,0))break;e=a.suspendedLanes;if((e&d)!==d){R();a.pingedLanes|=a.suspendedLanes&e;break}a.timeoutHandle=Ff(Pk.bind(null,a,tk,uk),b);break}Pk(a,tk,uk);break;case 4:Ck(a,d);if((d&4194240)===
d)break;b=a.eventTimes;for(e=-1;0<d;){var g=31-oc(d);f=1<<g;g=b[g];g>e&&(e=g);d&=~f}d=e;d=B()-d;d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3E3>d?3E3:4320>d?4320:1960*lk(d/1960))-d;if(10<d){a.timeoutHandle=Ff(Pk.bind(null,a,tk,uk),d);break}Pk(a,tk,uk);break;case 5:Pk(a,tk,uk);break;default:throw Error(p(329));}}}Dk(a,B());return a.callbackNode===c?Gk.bind(null,a):null}
function Nk(a,b){var c=sk;a.current.memoizedState.isDehydrated&&(Kk(a,b).flags|=256);a=Ik(a,b);2!==a&&(b=tk,tk=c,null!==b&&Fj(b));return a}function Fj(a){null===tk?tk=a:tk.push.apply(tk,a)}
function Ok(a){for(var b=a;;){if(b.flags&16384){var c=b.updateQueue;if(null!==c&&(c=c.stores,null!==c))for(var d=0;d<c.length;d++){var e=c[d],f=e.getSnapshot;e=e.value;try{if(!He(f(),e))return!1}catch(g){return!1}}}c=b.child;if(b.subtreeFlags&16384&&null!==c)c.return=b,b=c;else{if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return!0;b=b.return}b.sibling.return=b.return;b=b.sibling}}return!0}
function Ck(a,b){b&=~rk;b&=~qk;a.suspendedLanes|=b;a.pingedLanes&=~b;for(a=a.expirationTimes;0<b;){var c=31-oc(b),d=1<<c;a[c]=-1;b&=~d}}function Ek(a){if(0!==(K&6))throw Error(p(327));Hk();var b=uc(a,0);if(0===(b&1))return Dk(a,B()),null;var c=Ik(a,b);if(0!==a.tag&&2===c){var d=xc(a);0!==d&&(b=d,c=Nk(a,d))}if(1===c)throw c=pk,Kk(a,0),Ck(a,b),Dk(a,B()),c;if(6===c)throw Error(p(345));a.finishedWork=a.current.alternate;a.finishedLanes=b;Pk(a,tk,uk);Dk(a,B());return null}
function Qk(a,b){var c=K;K|=1;try{return a(b)}finally{K=c,0===K&&(Gj=B()+500,fg&&jg())}}function Rk(a){null!==wk&&0===wk.tag&&0===(K&6)&&Hk();var b=K;K|=1;var c=ok.transition,d=C;try{if(ok.transition=null,C=1,a)return a()}finally{C=d,ok.transition=c,K=b,0===(K&6)&&jg()}}function Hj(){fj=ej.current;E(ej)}
function Kk(a,b){a.finishedWork=null;a.finishedLanes=0;var c=a.timeoutHandle;-1!==c&&(a.timeoutHandle=-1,Gf(c));if(null!==Y)for(c=Y.return;null!==c;){var d=c;wg(d);switch(d.tag){case 1:d=d.type.childContextTypes;null!==d&&void 0!==d&&$f();break;case 3:zh();E(Wf);E(H);Eh();break;case 5:Bh(d);break;case 4:zh();break;case 13:E(L);break;case 19:E(L);break;case 10:ah(d.type._context);break;case 22:case 23:Hj()}c=c.return}Q=a;Y=a=Pg(a.current,null);Z=fj=b;T=0;pk=null;rk=qk=rh=0;tk=sk=null;if(null!==fh){for(b=
0;b<fh.length;b++)if(c=fh[b],d=c.interleaved,null!==d){c.interleaved=null;var e=d.next,f=c.pending;if(null!==f){var g=f.next;f.next=e;d.next=g}c.pending=d}fh=null}return a}
function Mk(a,b){do{var c=Y;try{$g();Fh.current=Rh;if(Ih){for(var d=M.memoizedState;null!==d;){var e=d.queue;null!==e&&(e.pending=null);d=d.next}Ih=!1}Hh=0;O=N=M=null;Jh=!1;Kh=0;nk.current=null;if(null===c||null===c.return){T=1;pk=b;Y=null;break}a:{var f=a,g=c.return,h=c,k=b;b=Z;h.flags|=32768;if(null!==k&&"object"===typeof k&&"function"===typeof k.then){var l=k,m=h,q=m.tag;if(0===(m.mode&1)&&(0===q||11===q||15===q)){var r=m.alternate;r?(m.updateQueue=r.updateQueue,m.memoizedState=r.memoizedState,
m.lanes=r.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=Ui(g);if(null!==y){y.flags&=-257;Vi(y,g,h,f,b);y.mode&1&&Si(f,l,b);b=y;k=l;var n=b.updateQueue;if(null===n){var t=new Set;t.add(k);b.updateQueue=t}else n.add(k);break a}else{if(0===(b&1)){Si(f,l,b);tj();break a}k=Error(p(426))}}else if(I&&h.mode&1){var J=Ui(g);if(null!==J){0===(J.flags&65536)&&(J.flags|=256);Vi(J,g,h,f,b);Jg(Ji(k,h));break a}}f=k=Ji(k,h);4!==T&&(T=2);null===sk?sk=[f]:sk.push(f);f=g;do{switch(f.tag){case 3:f.flags|=65536;
b&=-b;f.lanes|=b;var x=Ni(f,k,b);ph(f,x);break a;case 1:h=k;var w=f.type,u=f.stateNode;if(0===(f.flags&128)&&("function"===typeof w.getDerivedStateFromError||null!==u&&"function"===typeof u.componentDidCatch&&(null===Ri||!Ri.has(u)))){f.flags|=65536;b&=-b;f.lanes|=b;var F=Qi(f,h,b);ph(f,F);break a}}f=f.return}while(null!==f)}Sk(c)}catch(na){b=na;Y===c&&null!==c&&(Y=c=c.return);continue}break}while(1)}function Jk(){var a=mk.current;mk.current=Rh;return null===a?Rh:a}
function tj(){if(0===T||3===T||2===T)T=4;null===Q||0===(rh&268435455)&&0===(qk&268435455)||Ck(Q,Z)}function Ik(a,b){var c=K;K|=2;var d=Jk();if(Q!==a||Z!==b)uk=null,Kk(a,b);do try{Tk();break}catch(e){Mk(a,e)}while(1);$g();K=c;mk.current=d;if(null!==Y)throw Error(p(261));Q=null;Z=0;return T}function Tk(){for(;null!==Y;)Uk(Y)}function Lk(){for(;null!==Y&&!cc();)Uk(Y)}function Uk(a){var b=Vk(a.alternate,a,fj);a.memoizedProps=a.pendingProps;null===b?Sk(a):Y=b;nk.current=null}
function Sk(a){var b=a;do{var c=b.alternate;a=b.return;if(0===(b.flags&32768)){if(c=Ej(c,b,fj),null!==c){Y=c;return}}else{c=Ij(c,b);if(null!==c){c.flags&=32767;Y=c;return}if(null!==a)a.flags|=32768,a.subtreeFlags=0,a.deletions=null;else{T=6;Y=null;return}}b=b.sibling;if(null!==b){Y=b;return}Y=b=a}while(null!==b);0===T&&(T=5)}function Pk(a,b,c){var d=C,e=ok.transition;try{ok.transition=null,C=1,Wk(a,b,c,d)}finally{ok.transition=e,C=d}return null}
function Wk(a,b,c,d){do Hk();while(null!==wk);if(0!==(K&6))throw Error(p(327));c=a.finishedWork;var e=a.finishedLanes;if(null===c)return null;a.finishedWork=null;a.finishedLanes=0;if(c===a.current)throw Error(p(177));a.callbackNode=null;a.callbackPriority=0;var f=c.lanes|c.childLanes;Bc(a,f);a===Q&&(Y=Q=null,Z=0);0===(c.subtreeFlags&2064)&&0===(c.flags&2064)||vk||(vk=!0,Fk(hc,function(){Hk();return null}));f=0!==(c.flags&15990);if(0!==(c.subtreeFlags&15990)||f){f=ok.transition;ok.transition=null;
var g=C;C=1;var h=K;K|=4;nk.current=null;Oj(a,c);dk(c,a);Oe(Df);dd=!!Cf;Df=Cf=null;a.current=c;hk(c,a,e);dc();K=h;C=g;ok.transition=f}else a.current=c;vk&&(vk=!1,wk=a,xk=e);f=a.pendingLanes;0===f&&(Ri=null);mc(c.stateNode,d);Dk(a,B());if(null!==b)for(d=a.onRecoverableError,c=0;c<b.length;c++)e=b[c],d(e.value,{componentStack:e.stack,digest:e.digest});if(Oi)throw Oi=!1,a=Pi,Pi=null,a;0!==(xk&1)&&0!==a.tag&&Hk();f=a.pendingLanes;0!==(f&1)?a===zk?yk++:(yk=0,zk=a):yk=0;jg();return null}
function Hk(){if(null!==wk){var a=Dc(xk),b=ok.transition,c=C;try{ok.transition=null;C=16>a?16:a;if(null===wk)var d=!1;else{a=wk;wk=null;xk=0;if(0!==(K&6))throw Error(p(331));var e=K;K|=4;for(V=a.current;null!==V;){var f=V,g=f.child;if(0!==(V.flags&16)){var h=f.deletions;if(null!==h){for(var k=0;k<h.length;k++){var l=h[k];for(V=l;null!==V;){var m=V;switch(m.tag){case 0:case 11:case 15:Pj(8,m,f)}var q=m.child;if(null!==q)q.return=m,V=q;else for(;null!==V;){m=V;var r=m.sibling,y=m.return;Sj(m);if(m===
l){V=null;break}if(null!==r){r.return=y;V=r;break}V=y}}}var n=f.alternate;if(null!==n){var t=n.child;if(null!==t){n.child=null;do{var J=t.sibling;t.sibling=null;t=J}while(null!==t)}}V=f}}if(0!==(f.subtreeFlags&2064)&&null!==g)g.return=f,V=g;else b:for(;null!==V;){f=V;if(0!==(f.flags&2048))switch(f.tag){case 0:case 11:case 15:Pj(9,f,f.return)}var x=f.sibling;if(null!==x){x.return=f.return;V=x;break b}V=f.return}}var w=a.current;for(V=w;null!==V;){g=V;var u=g.child;if(0!==(g.subtreeFlags&2064)&&null!==
u)u.return=g,V=u;else b:for(g=w;null!==V;){h=V;if(0!==(h.flags&2048))try{switch(h.tag){case 0:case 11:case 15:Qj(9,h)}}catch(na){W(h,h.return,na)}if(h===g){V=null;break b}var F=h.sibling;if(null!==F){F.return=h.return;V=F;break b}V=h.return}}K=e;jg();if(lc&&"function"===typeof lc.onPostCommitFiberRoot)try{lc.onPostCommitFiberRoot(kc,a)}catch(na){}d=!0}return d}finally{C=c,ok.transition=b}}return!1}function Xk(a,b,c){b=Ji(c,b);b=Ni(a,b,1);a=nh(a,b,1);b=R();null!==a&&(Ac(a,1,b),Dk(a,b))}
function W(a,b,c){if(3===a.tag)Xk(a,a,c);else for(;null!==b;){if(3===b.tag){Xk(b,a,c);break}else if(1===b.tag){var d=b.stateNode;if("function"===typeof b.type.getDerivedStateFromError||"function"===typeof d.componentDidCatch&&(null===Ri||!Ri.has(d))){a=Ji(c,a);a=Qi(b,a,1);b=nh(b,a,1);a=R();null!==b&&(Ac(b,1,a),Dk(b,a));break}}b=b.return}}
function Ti(a,b,c){var d=a.pingCache;null!==d&&d.delete(b);b=R();a.pingedLanes|=a.suspendedLanes&c;Q===a&&(Z&c)===c&&(4===T||3===T&&(Z&130023424)===Z&&500>B()-fk?Kk(a,0):rk|=c);Dk(a,b)}function Yk(a,b){0===b&&(0===(a.mode&1)?b=1:(b=sc,sc<<=1,0===(sc&130023424)&&(sc=4194304)));var c=R();a=ih(a,b);null!==a&&(Ac(a,b,c),Dk(a,c))}function uj(a){var b=a.memoizedState,c=0;null!==b&&(c=b.retryLane);Yk(a,c)}
function bk(a,b){var c=0;switch(a.tag){case 13:var d=a.stateNode;var e=a.memoizedState;null!==e&&(c=e.retryLane);break;case 19:d=a.stateNode;break;default:throw Error(p(314));}null!==d&&d.delete(b);Yk(a,c)}var Vk;
Vk=function(a,b,c){if(null!==a)if(a.memoizedProps!==b.pendingProps||Wf.current)dh=!0;else{if(0===(a.lanes&c)&&0===(b.flags&128))return dh=!1,yj(a,b,c);dh=0!==(a.flags&131072)?!0:!1}else dh=!1,I&&0!==(b.flags&1048576)&&ug(b,ng,b.index);b.lanes=0;switch(b.tag){case 2:var d=b.type;ij(a,b);a=b.pendingProps;var e=Yf(b,H.current);ch(b,c);e=Nh(null,b,d,a,e,c);var f=Sh();b.flags|=1;"object"===typeof e&&null!==e&&"function"===typeof e.render&&void 0===e.$$typeof?(b.tag=1,b.memoizedState=null,b.updateQueue=
null,Zf(d)?(f=!0,cg(b)):f=!1,b.memoizedState=null!==e.state&&void 0!==e.state?e.state:null,kh(b),e.updater=Ei,b.stateNode=e,e._reactInternals=b,Ii(b,d,a,c),b=jj(null,b,d,!0,f,c)):(b.tag=0,I&&f&&vg(b),Xi(null,b,e,c),b=b.child);return b;case 16:d=b.elementType;a:{ij(a,b);a=b.pendingProps;e=d._init;d=e(d._payload);b.type=d;e=b.tag=Zk(d);a=Ci(d,a);switch(e){case 0:b=cj(null,b,d,a,c);break a;case 1:b=hj(null,b,d,a,c);break a;case 11:b=Yi(null,b,d,a,c);break a;case 14:b=$i(null,b,d,Ci(d.type,a),c);break a}throw Error(p(306,
d,""));}return b;case 0:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),cj(a,b,d,e,c);case 1:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),hj(a,b,d,e,c);case 3:a:{kj(b);if(null===a)throw Error(p(387));d=b.pendingProps;f=b.memoizedState;e=f.element;lh(a,b);qh(b,d,null,c);var g=b.memoizedState;d=g.element;if(f.isDehydrated)if(f={element:d,isDehydrated:!1,cache:g.cache,pendingSuspenseBoundaries:g.pendingSuspenseBoundaries,transitions:g.transitions},b.updateQueue.baseState=
f,b.memoizedState=f,b.flags&256){e=Ji(Error(p(423)),b);b=lj(a,b,d,c,e);break a}else if(d!==e){e=Ji(Error(p(424)),b);b=lj(a,b,d,c,e);break a}else for(yg=Lf(b.stateNode.containerInfo.firstChild),xg=b,I=!0,zg=null,c=Vg(b,null,d,c),b.child=c;c;)c.flags=c.flags&-3|4096,c=c.sibling;else{Ig();if(d===e){b=Zi(a,b,c);break a}Xi(a,b,d,c)}b=b.child}return b;case 5:return Ah(b),null===a&&Eg(b),d=b.type,e=b.pendingProps,f=null!==a?a.memoizedProps:null,g=e.children,Ef(d,e)?g=null:null!==f&&Ef(d,f)&&(b.flags|=32),
gj(a,b),Xi(a,b,g,c),b.child;case 6:return null===a&&Eg(b),null;case 13:return oj(a,b,c);case 4:return yh(b,b.stateNode.containerInfo),d=b.pendingProps,null===a?b.child=Ug(b,null,d,c):Xi(a,b,d,c),b.child;case 11:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),Yi(a,b,d,e,c);case 7:return Xi(a,b,b.pendingProps,c),b.child;case 8:return Xi(a,b,b.pendingProps.children,c),b.child;case 12:return Xi(a,b,b.pendingProps.children,c),b.child;case 10:a:{d=b.type._context;e=b.pendingProps;f=b.memoizedProps;
g=e.value;G(Wg,d._currentValue);d._currentValue=g;if(null!==f)if(He(f.value,g)){if(f.children===e.children&&!Wf.current){b=Zi(a,b,c);break a}}else for(f=b.child,null!==f&&(f.return=b);null!==f;){var h=f.dependencies;if(null!==h){g=f.child;for(var k=h.firstContext;null!==k;){if(k.context===d){if(1===f.tag){k=mh(-1,c&-c);k.tag=2;var l=f.updateQueue;if(null!==l){l=l.shared;var m=l.pending;null===m?k.next=k:(k.next=m.next,m.next=k);l.pending=k}}f.lanes|=c;k=f.alternate;null!==k&&(k.lanes|=c);bh(f.return,
c,b);h.lanes|=c;break}k=k.next}}else if(10===f.tag)g=f.type===b.type?null:f.child;else if(18===f.tag){g=f.return;if(null===g)throw Error(p(341));g.lanes|=c;h=g.alternate;null!==h&&(h.lanes|=c);bh(g,c,b);g=f.sibling}else g=f.child;if(null!==g)g.return=f;else for(g=f;null!==g;){if(g===b){g=null;break}f=g.sibling;if(null!==f){f.return=g.return;g=f;break}g=g.return}f=g}Xi(a,b,e.children,c);b=b.child}return b;case 9:return e=b.type,d=b.pendingProps.children,ch(b,c),e=eh(e),d=d(e),b.flags|=1,Xi(a,b,d,c),
b.child;case 14:return d=b.type,e=Ci(d,b.pendingProps),e=Ci(d.type,e),$i(a,b,d,e,c);case 15:return bj(a,b,b.type,b.pendingProps,c);case 17:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),ij(a,b),b.tag=1,Zf(d)?(a=!0,cg(b)):a=!1,ch(b,c),Gi(b,d,e),Ii(b,d,e,c),jj(null,b,d,!0,a,c);case 19:return xj(a,b,c);case 22:return dj(a,b,c)}throw Error(p(156,b.tag));};function Fk(a,b){return ac(a,b)}
function $k(a,b,c,d){this.tag=a;this.key=c;this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null;this.index=0;this.ref=null;this.pendingProps=b;this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null;this.mode=d;this.subtreeFlags=this.flags=0;this.deletions=null;this.childLanes=this.lanes=0;this.alternate=null}function Bg(a,b,c,d){return new $k(a,b,c,d)}function aj(a){a=a.prototype;return!(!a||!a.isReactComponent)}
function Zk(a){if("function"===typeof a)return aj(a)?1:0;if(void 0!==a&&null!==a){a=a.$$typeof;if(a===Da)return 11;if(a===Ga)return 14}return 2}
function Pg(a,b){var c=a.alternate;null===c?(c=Bg(a.tag,b,a.key,a.mode),c.elementType=a.elementType,c.type=a.type,c.stateNode=a.stateNode,c.alternate=a,a.alternate=c):(c.pendingProps=b,c.type=a.type,c.flags=0,c.subtreeFlags=0,c.deletions=null);c.flags=a.flags&14680064;c.childLanes=a.childLanes;c.lanes=a.lanes;c.child=a.child;c.memoizedProps=a.memoizedProps;c.memoizedState=a.memoizedState;c.updateQueue=a.updateQueue;b=a.dependencies;c.dependencies=null===b?null:{lanes:b.lanes,firstContext:b.firstContext};
c.sibling=a.sibling;c.index=a.index;c.ref=a.ref;return c}
function Rg(a,b,c,d,e,f){var g=2;d=a;if("function"===typeof a)aj(a)&&(g=1);else if("string"===typeof a)g=5;else a:switch(a){case ya:return Tg(c.children,e,f,b);case za:g=8;e|=8;break;case Aa:return a=Bg(12,c,b,e|2),a.elementType=Aa,a.lanes=f,a;case Ea:return a=Bg(13,c,b,e),a.elementType=Ea,a.lanes=f,a;case Fa:return a=Bg(19,c,b,e),a.elementType=Fa,a.lanes=f,a;case Ia:return pj(c,e,f,b);default:if("object"===typeof a&&null!==a)switch(a.$$typeof){case Ba:g=10;break a;case Ca:g=9;break a;case Da:g=11;
break a;case Ga:g=14;break a;case Ha:g=16;d=null;break a}throw Error(p(130,null==a?a:typeof a,""));}b=Bg(g,c,b,e);b.elementType=a;b.type=d;b.lanes=f;return b}function Tg(a,b,c,d){a=Bg(7,a,d,b);a.lanes=c;return a}function pj(a,b,c,d){a=Bg(22,a,d,b);a.elementType=Ia;a.lanes=c;a.stateNode={isHidden:!1};return a}function Qg(a,b,c){a=Bg(6,a,null,b);a.lanes=c;return a}
function Sg(a,b,c){b=Bg(4,null!==a.children?a.children:[],a.key,b);b.lanes=c;b.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation};return b}
function al(a,b,c,d,e){this.tag=b;this.containerInfo=a;this.finishedWork=this.pingCache=this.current=this.pendingChildren=null;this.timeoutHandle=-1;this.callbackNode=this.pendingContext=this.context=null;this.callbackPriority=0;this.eventTimes=zc(0);this.expirationTimes=zc(-1);this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0;this.entanglements=zc(0);this.identifierPrefix=d;this.onRecoverableError=e;this.mutableSourceEagerHydrationData=
null}function bl(a,b,c,d,e,f,g,h,k){a=new al(a,b,c,h,k);1===b?(b=1,!0===f&&(b|=8)):b=0;f=Bg(3,null,null,b);a.current=f;f.stateNode=a;f.memoizedState={element:d,isDehydrated:c,cache:null,transitions:null,pendingSuspenseBoundaries:null};kh(f);return a}function cl(a,b,c){var d=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null;return{$$typeof:wa,key:null==d?null:""+d,children:a,containerInfo:b,implementation:c}}
function dl(a){if(!a)return Vf;a=a._reactInternals;a:{if(Vb(a)!==a||1!==a.tag)throw Error(p(170));var b=a;do{switch(b.tag){case 3:b=b.stateNode.context;break a;case 1:if(Zf(b.type)){b=b.stateNode.__reactInternalMemoizedMergedChildContext;break a}}b=b.return}while(null!==b);throw Error(p(171));}if(1===a.tag){var c=a.type;if(Zf(c))return bg(a,c,b)}return b}
function el(a,b,c,d,e,f,g,h,k){a=bl(c,d,!0,a,e,f,g,h,k);a.context=dl(null);c=a.current;d=R();e=yi(c);f=mh(d,e);f.callback=void 0!==b&&null!==b?b:null;nh(c,f,e);a.current.lanes=e;Ac(a,e,d);Dk(a,d);return a}function fl(a,b,c,d){var e=b.current,f=R(),g=yi(e);c=dl(c);null===b.context?b.context=c:b.pendingContext=c;b=mh(f,g);b.payload={element:a};d=void 0===d?null:d;null!==d&&(b.callback=d);a=nh(e,b,g);null!==a&&(gi(a,e,g,f),oh(a,e,g));return g}
function gl(a){a=a.current;if(!a.child)return null;switch(a.child.tag){case 5:return a.child.stateNode;default:return a.child.stateNode}}function hl(a,b){a=a.memoizedState;if(null!==a&&null!==a.dehydrated){var c=a.retryLane;a.retryLane=0!==c&&c<b?c:b}}function il(a,b){hl(a,b);(a=a.alternate)&&hl(a,b)}function jl(){return null}var kl="function"===typeof reportError?reportError:function(a){console.error(a)};function ll(a){this._internalRoot=a}
ml.prototype.render=ll.prototype.render=function(a){var b=this._internalRoot;if(null===b)throw Error(p(409));fl(a,b,null,null)};ml.prototype.unmount=ll.prototype.unmount=function(){var a=this._internalRoot;if(null!==a){this._internalRoot=null;var b=a.containerInfo;Rk(function(){fl(null,a,null,null)});b[uf]=null}};function ml(a){this._internalRoot=a}
ml.prototype.unstable_scheduleHydration=function(a){if(a){var b=Hc();a={blockedOn:null,target:a,priority:b};for(var c=0;c<Qc.length&&0!==b&&b<Qc[c].priority;c++);Qc.splice(c,0,a);0===c&&Vc(a)}};function nl(a){return!(!a||1!==a.nodeType&&9!==a.nodeType&&11!==a.nodeType)}function ol(a){return!(!a||1!==a.nodeType&&9!==a.nodeType&&11!==a.nodeType&&(8!==a.nodeType||" react-mount-point-unstable "!==a.nodeValue))}function pl(){}
function ql(a,b,c,d,e){if(e){if("function"===typeof d){var f=d;d=function(){var a=gl(g);f.call(a)}}var g=el(b,d,a,0,null,!1,!1,"",pl);a._reactRootContainer=g;a[uf]=g.current;sf(8===a.nodeType?a.parentNode:a);Rk();return g}for(;e=a.lastChild;)a.removeChild(e);if("function"===typeof d){var h=d;d=function(){var a=gl(k);h.call(a)}}var k=bl(a,0,!1,null,null,!1,!1,"",pl);a._reactRootContainer=k;a[uf]=k.current;sf(8===a.nodeType?a.parentNode:a);Rk(function(){fl(b,k,c,d)});return k}
function rl(a,b,c,d,e){var f=c._reactRootContainer;if(f){var g=f;if("function"===typeof e){var h=e;e=function(){var a=gl(g);h.call(a)}}fl(b,g,a,e)}else g=ql(c,b,a,e,d);return gl(g)}Ec=function(a){switch(a.tag){case 3:var b=a.stateNode;if(b.current.memoizedState.isDehydrated){var c=tc(b.pendingLanes);0!==c&&(Cc(b,c|1),Dk(b,B()),0===(K&6)&&(Gj=B()+500,jg()))}break;case 13:Rk(function(){var b=ih(a,1);if(null!==b){var c=R();gi(b,a,1,c)}}),il(a,1)}};
Fc=function(a){if(13===a.tag){var b=ih(a,134217728);if(null!==b){var c=R();gi(b,a,134217728,c)}il(a,134217728)}};Gc=function(a){if(13===a.tag){var b=yi(a),c=ih(a,b);if(null!==c){var d=R();gi(c,a,b,d)}il(a,b)}};Hc=function(){return C};Ic=function(a,b){var c=C;try{return C=a,b()}finally{C=c}};
yb=function(a,b,c){switch(b){case "input":bb(a,c);b=c.name;if("radio"===c.type&&null!=b){for(c=a;c.parentNode;)c=c.parentNode;c=c.querySelectorAll("input[name="+JSON.stringify(""+b)+'][type="radio"]');for(b=0;b<c.length;b++){var d=c[b];if(d!==a&&d.form===a.form){var e=Db(d);if(!e)throw Error(p(90));Wa(d);bb(d,e)}}}break;case "textarea":ib(a,c);break;case "select":b=c.value,null!=b&&fb(a,!!c.multiple,b,!1)}};Gb=Qk;Hb=Rk;
var sl={usingClientEntryPoint:!1,Events:[Cb,ue,Db,Eb,Fb,Qk]},tl={findFiberByHostInstance:Wc,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"};
var ul={bundleType:tl.bundleType,version:tl.version,rendererPackageName:tl.rendererPackageName,rendererConfig:tl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ua.ReactCurrentDispatcher,findHostInstanceByFiber:function(a){a=Zb(a);return null===a?null:a.stateNode},findFiberByHostInstance:tl.findFiberByHostInstance||
jl,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__){var vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vl.isDisabled&&vl.supportsFiber)try{kc=vl.inject(ul),lc=vl}catch(a){}}exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sl;
exports.createPortal=function(a,b){var c=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;if(!nl(b))throw Error(p(200));return cl(a,b,null,c)};exports.createRoot=function(a,b){if(!nl(a))throw Error(p(299));var c=!1,d="",e=kl;null!==b&&void 0!==b&&(!0===b.unstable_strictMode&&(c=!0),void 0!==b.identifierPrefix&&(d=b.identifierPrefix),void 0!==b.onRecoverableError&&(e=b.onRecoverableError));b=bl(a,1,!1,null,null,c,!1,d,e);a[uf]=b.current;sf(8===a.nodeType?a.parentNode:a);return new ll(b)};
exports.findDOMNode=function(a){if(null==a)return null;if(1===a.nodeType)return a;var b=a._reactInternals;if(void 0===b){if("function"===typeof a.render)throw Error(p(188));a=Object.keys(a).join(",");throw Error(p(268,a));}a=Zb(b);a=null===a?null:a.stateNode;return a};exports.flushSync=function(a){return Rk(a)};exports.hydrate=function(a,b,c){if(!ol(b))throw Error(p(200));return rl(null,a,b,!0,c)};
exports.hydrateRoot=function(a,b,c){if(!nl(a))throw Error(p(405));var d=null!=c&&c.hydratedSources||null,e=!1,f="",g=kl;null!==c&&void 0!==c&&(!0===c.unstable_strictMode&&(e=!0),void 0!==c.identifierPrefix&&(f=c.identifierPrefix),void 0!==c.onRecoverableError&&(g=c.onRecoverableError));b=el(b,null,a,1,null!=c?c:null,e,!1,f,g);a[uf]=b.current;sf(a);if(d)for(a=0;a<d.length;a++)c=d[a],e=c._getVersion,e=e(c._source),null==b.mutableSourceEagerHydrationData?b.mutableSourceEagerHydrationData=[c,e]:b.mutableSourceEagerHydrationData.push(c,
e);return new ml(b)};exports.render=function(a,b,c){if(!ol(b))throw Error(p(200));return rl(null,a,b,!1,c)};exports.unmountComponentAtNode=function(a){if(!ol(a))throw Error(p(40));return a._reactRootContainer?(Rk(function(){rl(null,null,a,!1,function(){a._reactRootContainer=null;a[uf]=null})}),!0):!1};exports.unstable_batchedUpdates=Qk;
exports.unstable_renderSubtreeIntoContainer=function(a,b,c,d){if(!ol(c))throw Error(p(200));if(null==a||void 0===a._reactInternals)throw Error(p(38));return rl(a,b,c,!1,d)};exports.version="18.3.1-next-f1338f8080-20240426";


/***/ }),

/***/ 896:
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

var __webpack_unused_export__;


var m = __webpack_require__(558);
if (true) {
  exports.s = m.createRoot;
  __webpack_unused_export__ = m.hydrateRoot;
} else { var i; }


/***/ }),

/***/ 558:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {



function checkDCE() {
  /* global __REACT_DEVTOOLS_GLOBAL_HOOK__ */
  if (
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === 'undefined' ||
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== 'function'
  ) {
    return;
  }
  if (false) {}
  try {
    // Verify that the code above has been dead code eliminated (DCE'd).
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  } catch (err) {
    // DevTools shouldn't crash React, no matter what.
    // We should still report in case we break this code.
    console.error(err);
  }
}

if (true) {
  // DCE check should happen before ReactDOM bundle executes so that
  // DevTools can report bad minification during injection.
  checkDCE();
  module.exports = __webpack_require__(354);
} else {}


/***/ }),

/***/ 85:
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f=__webpack_require__(478),k=Symbol.for("react.element"),l=Symbol.for("react.fragment"),m=Object.prototype.hasOwnProperty,n=f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};
function q(c,a,g){var b,d={},e=null,h=null;void 0!==g&&(e=""+g);void 0!==a.key&&(e=""+a.key);void 0!==a.ref&&(h=a.ref);for(b in a)m.call(a,b)&&!p.hasOwnProperty(b)&&(d[b]=a[b]);if(c&&c.defaultProps)for(b in a=c.defaultProps,a)void 0===d[b]&&(d[b]=a[b]);return{$$typeof:k,type:c,key:e,ref:h,props:d,_owner:n.current}}exports.Fragment=l;exports.jsx=q;exports.jsxs=q;


/***/ }),

/***/ 696:
/***/ ((__unused_webpack_module, exports) => {

/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l=Symbol.for("react.element"),n=Symbol.for("react.portal"),p=Symbol.for("react.fragment"),q=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),t=Symbol.for("react.provider"),u=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),z=Symbol.iterator;function A(a){if(null===a||"object"!==typeof a)return null;a=z&&a[z]||a["@@iterator"];return"function"===typeof a?a:null}
var B={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,D={};function E(a,b,e){this.props=a;this.context=b;this.refs=D;this.updater=e||B}E.prototype.isReactComponent={};
E.prototype.setState=function(a,b){if("object"!==typeof a&&"function"!==typeof a&&null!=a)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,b,"setState")};E.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate")};function F(){}F.prototype=E.prototype;function G(a,b,e){this.props=a;this.context=b;this.refs=D;this.updater=e||B}var H=G.prototype=new F;
H.constructor=G;C(H,E.prototype);H.isPureReactComponent=!0;var I=Array.isArray,J=Object.prototype.hasOwnProperty,K={current:null},L={key:!0,ref:!0,__self:!0,__source:!0};
function M(a,b,e){var d,c={},k=null,h=null;if(null!=b)for(d in void 0!==b.ref&&(h=b.ref),void 0!==b.key&&(k=""+b.key),b)J.call(b,d)&&!L.hasOwnProperty(d)&&(c[d]=b[d]);var g=arguments.length-2;if(1===g)c.children=e;else if(1<g){for(var f=Array(g),m=0;m<g;m++)f[m]=arguments[m+2];c.children=f}if(a&&a.defaultProps)for(d in g=a.defaultProps,g)void 0===c[d]&&(c[d]=g[d]);return{$$typeof:l,type:a,key:k,ref:h,props:c,_owner:K.current}}
function N(a,b){return{$$typeof:l,type:a.type,key:b,ref:a.ref,props:a.props,_owner:a._owner}}function O(a){return"object"===typeof a&&null!==a&&a.$$typeof===l}function escape(a){var b={"=":"=0",":":"=2"};return"$"+a.replace(/[=:]/g,function(a){return b[a]})}var P=/\/+/g;function Q(a,b){return"object"===typeof a&&null!==a&&null!=a.key?escape(""+a.key):b.toString(36)}
function R(a,b,e,d,c){var k=typeof a;if("undefined"===k||"boolean"===k)a=null;var h=!1;if(null===a)h=!0;else switch(k){case "string":case "number":h=!0;break;case "object":switch(a.$$typeof){case l:case n:h=!0}}if(h)return h=a,c=c(h),a=""===d?"."+Q(h,0):d,I(c)?(e="",null!=a&&(e=a.replace(P,"$&/")+"/"),R(c,b,e,"",function(a){return a})):null!=c&&(O(c)&&(c=N(c,e+(!c.key||h&&h.key===c.key?"":(""+c.key).replace(P,"$&/")+"/")+a)),b.push(c)),1;h=0;d=""===d?".":d+":";if(I(a))for(var g=0;g<a.length;g++){k=
a[g];var f=d+Q(k,g);h+=R(k,b,e,f,c)}else if(f=A(a),"function"===typeof f)for(a=f.call(a),g=0;!(k=a.next()).done;)k=k.value,f=d+Q(k,g++),h+=R(k,b,e,f,c);else if("object"===k)throw b=String(a),Error("Objects are not valid as a React child (found: "+("[object Object]"===b?"object with keys {"+Object.keys(a).join(", ")+"}":b)+"). If you meant to render a collection of children, use an array instead.");return h}
function S(a,b,e){if(null==a)return a;var d=[],c=0;R(a,d,"","",function(a){return b.call(e,a,c++)});return d}function T(a){if(-1===a._status){var b=a._result;b=b();b.then(function(b){if(0===a._status||-1===a._status)a._status=1,a._result=b},function(b){if(0===a._status||-1===a._status)a._status=2,a._result=b});-1===a._status&&(a._status=0,a._result=b)}if(1===a._status)return a._result.default;throw a._result;}
var U={current:null},V={transition:null},W={ReactCurrentDispatcher:U,ReactCurrentBatchConfig:V,ReactCurrentOwner:K};function X(){throw Error("act(...) is not supported in production builds of React.");}
exports.Children={map:S,forEach:function(a,b,e){S(a,function(){b.apply(this,arguments)},e)},count:function(a){var b=0;S(a,function(){b++});return b},toArray:function(a){return S(a,function(a){return a})||[]},only:function(a){if(!O(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};exports.Component=E;exports.Fragment=p;exports.Profiler=r;exports.PureComponent=G;exports.StrictMode=q;exports.Suspense=w;
exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W;exports.act=X;
exports.cloneElement=function(a,b,e){if(null===a||void 0===a)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+a+".");var d=C({},a.props),c=a.key,k=a.ref,h=a._owner;if(null!=b){void 0!==b.ref&&(k=b.ref,h=K.current);void 0!==b.key&&(c=""+b.key);if(a.type&&a.type.defaultProps)var g=a.type.defaultProps;for(f in b)J.call(b,f)&&!L.hasOwnProperty(f)&&(d[f]=void 0===b[f]&&void 0!==g?g[f]:b[f])}var f=arguments.length-2;if(1===f)d.children=e;else if(1<f){g=Array(f);
for(var m=0;m<f;m++)g[m]=arguments[m+2];d.children=g}return{$$typeof:l,type:a.type,key:c,ref:k,props:d,_owner:h}};exports.createContext=function(a){a={$$typeof:u,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null};a.Provider={$$typeof:t,_context:a};return a.Consumer=a};exports.createElement=M;exports.createFactory=function(a){var b=M.bind(null,a);b.type=a;return b};exports.createRef=function(){return{current:null}};
exports.forwardRef=function(a){return{$$typeof:v,render:a}};exports.isValidElement=O;exports.lazy=function(a){return{$$typeof:y,_payload:{_status:-1,_result:a},_init:T}};exports.memo=function(a,b){return{$$typeof:x,type:a,compare:void 0===b?null:b}};exports.startTransition=function(a){var b=V.transition;V.transition={};try{a()}finally{V.transition=b}};exports.unstable_act=X;exports.useCallback=function(a,b){return U.current.useCallback(a,b)};exports.useContext=function(a){return U.current.useContext(a)};
exports.useDebugValue=function(){};exports.useDeferredValue=function(a){return U.current.useDeferredValue(a)};exports.useEffect=function(a,b){return U.current.useEffect(a,b)};exports.useId=function(){return U.current.useId()};exports.useImperativeHandle=function(a,b,e){return U.current.useImperativeHandle(a,b,e)};exports.useInsertionEffect=function(a,b){return U.current.useInsertionEffect(a,b)};exports.useLayoutEffect=function(a,b){return U.current.useLayoutEffect(a,b)};
exports.useMemo=function(a,b){return U.current.useMemo(a,b)};exports.useReducer=function(a,b,e){return U.current.useReducer(a,b,e)};exports.useRef=function(a){return U.current.useRef(a)};exports.useState=function(a){return U.current.useState(a)};exports.useSyncExternalStore=function(a,b,e){return U.current.useSyncExternalStore(a,b,e)};exports.useTransition=function(){return U.current.useTransition()};exports.version="18.3.1";


/***/ }),

/***/ 478:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {



if (true) {
  module.exports = __webpack_require__(696);
} else {}


/***/ }),

/***/ 78:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {



if (true) {
  module.exports = __webpack_require__(85);
} else {}


/***/ }),

/***/ 528:
/***/ ((__unused_webpack_module, exports) => {

/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function f(a,b){var c=a.length;a.push(b);a:for(;0<c;){var d=c-1>>>1,e=a[d];if(0<g(e,b))a[d]=b,a[c]=e,c=d;else break a}}function h(a){return 0===a.length?null:a[0]}function k(a){if(0===a.length)return null;var b=a[0],c=a.pop();if(c!==b){a[0]=c;a:for(var d=0,e=a.length,w=e>>>1;d<w;){var m=2*(d+1)-1,C=a[m],n=m+1,x=a[n];if(0>g(C,c))n<e&&0>g(x,C)?(a[d]=x,a[n]=c,d=n):(a[d]=C,a[m]=c,d=m);else if(n<e&&0>g(x,c))a[d]=x,a[n]=c,d=n;else break a}}return b}
function g(a,b){var c=a.sortIndex-b.sortIndex;return 0!==c?c:a.id-b.id}if("object"===typeof performance&&"function"===typeof performance.now){var l=performance;exports.unstable_now=function(){return l.now()}}else{var p=Date,q=p.now();exports.unstable_now=function(){return p.now()-q}}var r=[],t=[],u=1,v=null,y=3,z=!1,A=!1,B=!1,D="function"===typeof setTimeout?setTimeout:null,E="function"===typeof clearTimeout?clearTimeout:null,F="undefined"!==typeof setImmediate?setImmediate:null;
"undefined"!==typeof navigator&&void 0!==navigator.scheduling&&void 0!==navigator.scheduling.isInputPending&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function G(a){for(var b=h(t);null!==b;){if(null===b.callback)k(t);else if(b.startTime<=a)k(t),b.sortIndex=b.expirationTime,f(r,b);else break;b=h(t)}}function H(a){B=!1;G(a);if(!A)if(null!==h(r))A=!0,I(J);else{var b=h(t);null!==b&&K(H,b.startTime-a)}}
function J(a,b){A=!1;B&&(B=!1,E(L),L=-1);z=!0;var c=y;try{G(b);for(v=h(r);null!==v&&(!(v.expirationTime>b)||a&&!M());){var d=v.callback;if("function"===typeof d){v.callback=null;y=v.priorityLevel;var e=d(v.expirationTime<=b);b=exports.unstable_now();"function"===typeof e?v.callback=e:v===h(r)&&k(r);G(b)}else k(r);v=h(r)}if(null!==v)var w=!0;else{var m=h(t);null!==m&&K(H,m.startTime-b);w=!1}return w}finally{v=null,y=c,z=!1}}var N=!1,O=null,L=-1,P=5,Q=-1;
function M(){return exports.unstable_now()-Q<P?!1:!0}function R(){if(null!==O){var a=exports.unstable_now();Q=a;var b=!0;try{b=O(!0,a)}finally{b?S():(N=!1,O=null)}}else N=!1}var S;if("function"===typeof F)S=function(){F(R)};else if("undefined"!==typeof MessageChannel){var T=new MessageChannel,U=T.port2;T.port1.onmessage=R;S=function(){U.postMessage(null)}}else S=function(){D(R,0)};function I(a){O=a;N||(N=!0,S())}function K(a,b){L=D(function(){a(exports.unstable_now())},b)}
exports.unstable_IdlePriority=5;exports.unstable_ImmediatePriority=1;exports.unstable_LowPriority=4;exports.unstable_NormalPriority=3;exports.unstable_Profiling=null;exports.unstable_UserBlockingPriority=2;exports.unstable_cancelCallback=function(a){a.callback=null};exports.unstable_continueExecution=function(){A||z||(A=!0,I(J))};
exports.unstable_forceFrameRate=function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<a?Math.floor(1E3/a):5};exports.unstable_getCurrentPriorityLevel=function(){return y};exports.unstable_getFirstCallbackNode=function(){return h(r)};exports.unstable_next=function(a){switch(y){case 1:case 2:case 3:var b=3;break;default:b=y}var c=y;y=b;try{return a()}finally{y=c}};exports.unstable_pauseExecution=function(){};
exports.unstable_requestPaint=function(){};exports.unstable_runWithPriority=function(a,b){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3}var c=y;y=a;try{return b()}finally{y=c}};
exports.unstable_scheduleCallback=function(a,b,c){var d=exports.unstable_now();"object"===typeof c&&null!==c?(c=c.delay,c="number"===typeof c&&0<c?d+c:d):c=d;switch(a){case 1:var e=-1;break;case 2:e=250;break;case 5:e=1073741823;break;case 4:e=1E4;break;default:e=5E3}e=c+e;a={id:u++,callback:b,priorityLevel:a,startTime:c,expirationTime:e,sortIndex:-1};c>d?(a.sortIndex=c,f(t,a),null===h(r)&&a===h(t)&&(B?(E(L),L=-1):B=!0,K(H,c-d))):(a.sortIndex=e,f(r,a),A||z||(A=!0,I(J)));return a};
exports.unstable_shouldYield=M;exports.unstable_wrapCallback=function(a){var b=y;return function(){var c=y;y=b;try{return a.apply(this,arguments)}finally{y=c}}};


/***/ }),

/***/ 178:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {



if (true) {
  module.exports = __webpack_require__(528);
} else {}


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/create fake namespace object */
/******/ 	(() => {
/******/ 		var getProto = Object.getPrototypeOf ? (obj) => (Object.getPrototypeOf(obj)) : (obj) => (obj.__proto__);
/******/ 		var leafPrototypes;
/******/ 		// create a fake namespace object
/******/ 		// mode & 1: value is a module id, require it
/******/ 		// mode & 2: merge all properties of value into the ns
/******/ 		// mode & 4: return value when already ns object
/******/ 		// mode & 16: return value when it's Promise-like
/******/ 		// mode & 8|1: behave like require
/******/ 		__webpack_require__.t = function(value, mode) {
/******/ 			if(mode & 1) value = this(value);
/******/ 			if(mode & 8) return value;
/******/ 			if(typeof value === 'object' && value) {
/******/ 				if((mode & 4) && value.__esModule) return value;
/******/ 				if((mode & 16) && typeof value.then === 'function') return value;
/******/ 			}
/******/ 			var ns = Object.create(null);
/******/ 			__webpack_require__.r(ns);
/******/ 			var def = {};
/******/ 			leafPrototypes = leafPrototypes || [null, getProto({}), getProto([]), getProto(getProto)];
/******/ 			for(var current = mode & 2 && value; typeof current == 'object' && !~leafPrototypes.indexOf(current); current = getProto(current)) {
/******/ 				Object.getOwnPropertyNames(current).forEach((key) => (def[key] = () => (value[key])));
/******/ 			}
/******/ 			def['default'] = () => (value);
/******/ 			__webpack_require__.d(ns, def);
/******/ 			return ns;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	(() => {
/******/ 		__webpack_require__.f = {};
/******/ 		// This file contains only the entry chunk.
/******/ 		// The chunk loading function for additional chunks
/******/ 		__webpack_require__.e = (chunkId) => {
/******/ 			return Promise.all(Object.keys(__webpack_require__.f).reduce((promises, key) => {
/******/ 				__webpack_require__.f[key](chunkId, promises);
/******/ 				return promises;
/******/ 			}, []));
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.u = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return "" + chunkId + ".app.js";
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	(() => {
/******/ 		var inProgress = {};
/******/ 		// data-webpack is not used as build has no uniqueName
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			var script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					var s = scripts[i];
/******/ 					if(s.getAttribute("src") == url) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				script.timeout = 120;
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 		
/******/ 		
/******/ 				script.src = url;
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			var onScriptComplete = (prev, event) => {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				var doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode && script.parentNode.removeChild(script);
/******/ 				doneFns && doneFns.forEach((fn) => (fn(event)));
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			var timeout = setTimeout(onScriptComplete.bind(null, undefined, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(null, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(null, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "./";
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			179: 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.j = (chunkId, promises) => {
/******/ 				// JSONP chunk loading for javascript
/******/ 				var installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 				if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 		
/******/ 					// a Promise means "currently loading".
/******/ 					if(installedChunkData) {
/******/ 						promises.push(installedChunkData[2]);
/******/ 					} else {
/******/ 						if(true) { // all chunks have JS
/******/ 							// setup Promise in chunk cache
/******/ 							var promise = new Promise((resolve, reject) => (installedChunkData = installedChunks[chunkId] = [resolve, reject]));
/******/ 							promises.push(installedChunkData[2] = promise);
/******/ 		
/******/ 							// start chunk loading
/******/ 							var url = __webpack_require__.p + __webpack_require__.u(chunkId);
/******/ 							// create error before stack unwound to get useful stacktrace later
/******/ 							var error = new Error();
/******/ 							var loadingEnded = (event) => {
/******/ 								if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 									installedChunkData = installedChunks[chunkId];
/******/ 									if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 									if(installedChunkData) {
/******/ 										var errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 										var realSrc = event && event.target && event.target.src;
/******/ 										error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 										error.name = 'ChunkLoadError';
/******/ 										error.type = errorType;
/******/ 										error.request = realSrc;
/******/ 										installedChunkData[1](error);
/******/ 									}
/******/ 								}
/******/ 							};
/******/ 							__webpack_require__.l(url, loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 		};
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 		
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunk"] = self["webpackChunk"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
(() => {

// EXTERNAL MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(78);
// EXTERNAL MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/react/index.js
var react = __webpack_require__(478);
// EXTERNAL MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/react-dom/client.js
var client = __webpack_require__(896);
;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/cache.ts

const store = new Map();
const CACHE_TTL = {
    SHORT: 15000,
    DEFAULT: 30000,
    LONG: 60000,
};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function cachedFetch(url, ttlMs = CACHE_TTL.DEFAULT) {
    const hit = store.get(url);
    if (hit && hit.expires > Date.now())
        return hit.data;
    const res = await demoFetch(url);
    if (!res.ok) {
        throw new Error(`HTTP ${res.status} ao buscar ${url}`);
    }
    const data = await res.json();
    store.set(url, { data, expires: Date.now() + ttlMs });
    return data;
}
function invalidateCache(...urls) {
    urls.forEach((u) => store.delete(u));
}
function invalidateCachePrefix(prefix) {
    Array.from(store.keys()).forEach((key) => {
        if (key.startsWith(prefix))
            store.delete(key);
    });
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/dados.js

const company = { id: 'demo', name: 'Oficina Horizonte' };
const users = ['Carlos Souza', 'Rafael Lima', 'Marina Lopes', 'Helena Prado'].map((name, i) => {
    const role = ['OPERADOR', 'MECANICO', 'SUPERVISOR', 'GESTOR'][i];
    return { id: role.toLowerCase(), name, role, company, email: role.toLowerCase() + '@example.invalid',
        isActive: true, canApprove: i !== 0, canOpenRequests: true, createdAt: new Date().toISOString() };
});
let perfil = 'gestor';
function setPerfil(next) {
    if (perfil !== next)
        invalidateCachePrefix('/api');
    perfil = next;
}
const machines = [
    { id: 'torno-02', name: 'Torno CNC 02', model: 'TC-200', serialNumber: 'CNC-002', sector: 'Usinagem', location: 'Galpão A',
        description: 'Torno de bancada da célula de usinagem.', qrCode: './qr.svg',
        periodicMaintenances: [{ id: 'pm-1', task: 'Lubrificação do eixo', intervalType: 'hours', intervalValue: 250 }] },
    { id: 'prensa-04', name: 'Prensa Hidráulica 04', model: 'PH-40', serialNumber: 'PH-004', sector: 'Estamparia', location: 'Galpão B', periodicMaintenances: [] },
].map(machine => ({ ...machine, isActive: true, assetType: 'MAQUINA', createdAt: new Date().toISOString() }));
const now = () => new Date().toISOString();
let serial = 104;
const requests = [];
const notifications = [];
const readings = [{ id: 'leitura-1', machineId: 'torno-02', value: 1248, readingDate: new Date(Date.now() - 86400000).toISOString(), user: users[0] }];
const byId = (list, id) => list.find(item => item.id === id);
const mediaList = (media = []) => media.map((item, i) => ({ ...item, id: 'midia-' + i }));
function createRequest(body, user, status = 'PENDENTE') {
    const osNumber = ++serial;
    const item = { ...body, id: 'os-' + osNumber, osNumber, status, requestedBy: user.id, createdAt: now(), media: mediaList(body.media), history: [] };
    if (status !== 'PENDENTE')
        item.assignedTo = 'mecanico';
    item.history.push({ id: 1, oldStatus: status, newStatus: status, changer: user, createdAt: now(), comment: 'Solicitação criada' });
    requests.unshift(item);
    return item;
}
createRequest({ machineId: 'prensa-04', description: 'Inspecionar ruído na bomba hidráulica.', urgency: 'ALTA' }, users[0]);
createRequest({ machineId: 'prensa-04', description: 'Ajuste da vedação do cilindro.', urgency: 'BAIXA', completionNotes: 'Vedação substituída.' }, users[0], 'CONCLUIDA');
createRequest({ machineId: 'torno-02', description: 'Verificar alinhamento da proteção do eixo.', urgency: 'MEDIA' }, users[0], 'APROVADA');
const requestView = req => ({ ...req, machine: byId(machines, req.machineId), requester: byId(users, req.requestedBy),
    assignee: byId(users, req.assignedTo), approver: byId(users, req.approvedBy) });
const ok = data => Response.json(data);
const error = (text, status = 400) => Response.json({ error: text }, { status });
const action = name => window.demoAcao?.(name);
const findList = (items, q, field) => q ? items.filter(item => item[field] === q) : items;
async function demoFetch(raw, options = {}) {
    const url = new URL(raw, 'https://demo.invalid/');
    const [, api, collection, id, verb] = url.pathname.split('/');
    const method = options.method || 'GET';
    const q = key => url.searchParams.get(key);
    const body = typeof options.body === 'string' ? JSON.parse(options.body) : {};
    const user = byId(users, perfil) || users[3];
    if (api !== 'api')
        return error('Indisponível na demonstração', 404);
    if (method !== 'GET')
        invalidateCachePrefix('/api');
    if (collection === 'auth') {
        if (id === 'me')
            return ok(user);
        if (id === 'logout')
            return ok({ success: true });
        return error('Indisponível na demonstração', 403);
    }
    if (collection === 'upload' && method === 'POST') {
        const file = options.body?.get('file');
        if (!file || !/^(image\/(png|jpeg|gif|webp|avif)|video\/(mp4|webm|quicktime))$/.test(file.type))
            return error('Formato de mídia indisponível na demonstração');
        return ok({ fileUrl: URL.createObjectURL(file), type: file.type.startsWith('video/') ? 'VIDEO' : 'IMAGE' });
    }
    if (collection === 'notifications') {
        const inbox = notifications.filter(item => item.userId === user.id);
        if (method === 'GET')
            return ok({ notifications: inbox, unreadCount: inbox.filter(item => !item.isRead).length });
        inbox.filter(item => id === 'read-all' || item.id === id).forEach(item => item.isRead = true);
        return ok({ success: true });
    }
    if (collection === 'users') {
        const target = byId(users, id);
        if (method === 'GET')
            return ok(id ? target || {} : findList(users, q('role'), 'role'));
        if (target)
            Object.assign(target, body);
        else if (!id)
            users.push({ ...body, id: 'user-' + (++serial), isActive: true, createdAt: now() });
        return ok({ success: true });
    }
    if (collection === 'machines') {
        const target = byId(machines, id);
        if (method === 'GET') {
            if (id)
                return target ? ok({ ...target, requests: requests.filter(item => item.machineId === id && item.status !== 'NEGADA').map(requestView) }) : error('Máquina não encontrada', 404);
            const search = (q('search') || '').toLocaleLowerCase('pt-BR');
            return ok(machines.filter(m => [m.name, m.model, m.sector, m.serialNumber].some(value => value?.toLocaleLowerCase('pt-BR').includes(search))));
        }
        if (verb === 'qrcode')
            return target ? ok({ qrCode: target.qrCode || './qr.svg' }) : error('Máquina não encontrada', 404);
        if (target)
            Object.assign(target, body);
        else if (!id)
            machines.push({ isActive: true, periodicMaintenances: [], ...body, id: 'maquina-' + (++serial) });
        return ok(target || machines.at(-1));
    }
    if (collection === 'horimetro') {
        const machineId = body.machineId || q('machineId');
        if (!byId(machines, machineId))
            return error('Máquina não encontrada', 404);
        const history = readings.filter(r => r.machineId === machineId);
        if (method === 'GET')
            return ok(history);
        if (!Number.isFinite(body.value) || body.value < (history[0]?.value ?? 0))
            return error('Horímetro não pode ser menor que a última leitura');
        const reading = { id: 'leitura-' + (++serial), machineId, value: body.value, user, readingDate: now() };
        readings.unshift(reading);
        action('horimetro-salvo');
        return ok(reading);
    }
    if (collection === 'requests') {
        const item = byId(requests, id);
        if (method === 'GET') {
            if (id)
                return item ? ok(requestView(item)) : error('Solicitação não encontrada', 404);
            let list = findList(findList(requests, q('status'), 'status'), q('machineId'), 'machineId');
            if (user.role === 'OPERADOR')
                list = list.filter(r => r.requestedBy === user.id);
            return ok(list.map(requestView));
        }
        if (!id) {
            if (!byId(machines, body.machineId) || body.description?.trim().length < 10 || !body.description)
                return error('Dados inválidos');
            const request = createRequest(body, user);
            for (const receiver of users.filter(u => u.canApprove))
                notifications.unshift({
                    id: 'aviso-' + request.id, userId: receiver.id, title: 'Nova Solicitação', message: body.description,
                    link: receiver.role === 'MECANICO' ? '/mecanico/pending' : '/gestor/pending?tab=PENDENTE', isRead: false, createdAt: now(),
                });
            action('chamado-aberto');
            return ok(request);
        }
        if (!item)
            return error('Solicitação não encontrada', 404);
        const changes = { approve: ['PENDENTE', 'APROVADA'], reject: ['PENDENTE', 'NEGADA'], start: ['APROVADA', 'EM_ANDAMENTO'], complete: ['EM_ANDAMENTO', 'CONCLUIDA'], reopen: ['NEGADA', 'PENDENTE'] };
        if (!verb || verb === 'assign') {
            Object.assign(item, body);
            return ok(requestView(item));
        }
        const transition = changes[verb];
        if (!transition || item.status !== transition[0])
            return error('Solicitação indisponível', 409);
        const [oldStatus, newStatus] = transition;
        item.status = newStatus;
        if (verb === 'approve') {
            item.assignedTo = body.assignTo || 'mecanico';
            item.approvedBy = user.id;
        }
        if (verb === 'complete') {
            const { media, ...detail } = body;
            Object.assign(item, detail, { completedAt: now() });
            item.media.push(...mediaList(media));
        }
        item.history.unshift({ id: item.history.length + 1, oldStatus, newStatus, changer: user, createdAt: now(), comment: body.reason || body.completionNotes });
        if (verb === 'approve' && user.role === 'MECANICO')
            action('chamado-recebido');
        return ok(requestView(item));
    }
    return error('Indisponível na demonstração', 404);
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/navigation.jsx



const nomes = { operador: 'Operador', mecanico: 'Mecânico', supervisor: 'Supervisor', gestor: 'Gestor' };
const Context = (0,react.createContext)(null);
const go = rota => {
    const hash = rota.startsWith('#') ? rota : '#' + rota;
    if (location.hash !== hash) {
        history.pushState({ demoIndustrial: true }, '', hash);
        dispatchEvent(new HashChangeEvent('hashchange'));
    }
};
const router = {
    push: go,
    replace: go,
    back: () => history.state?.demoIndustrial ? history.back() : go('/' + location.hash.split(/[/?]/)[1]),
};
const useRouter = () => router;
const usePathname = () => (0,react.useContext)(Context).path;
const useSearchParams = () => (0,react.useContext)(Context).search;
const useParams = () => (0,react.useContext)(Context).params;
function Link({ href, ...props }) { return (0,jsx_runtime.jsx)("a", { href: '#' + href, ...props }); }
function DemoPerfil() {
    const { perfil } = (0,react.useContext)(Context);
    return (0,jsx_runtime.jsxs)("label", { className: "flex items-center justify-between gap-2 px-4 pt-2 text-xs text-slate-300", children: ["Perfil de demonstra\u00E7\u00E3o", (0,jsx_runtime.jsx)("select", { className: "min-h-11 bg-slate-800 rounded-lg px-2 text-white", value: perfil, onChange: e => go('/' + e.target.value), children: Object.entries(nomes).map(([id, nome]) => (0,jsx_runtime.jsx)("option", { value: id, children: nome }, id)) })] });
}
function Aplicativo({ shell: Shell, paginas }) {
    const [endereco, setEndereco] = (0,react.useState)(location.hash.slice(1) || '/gestor');
    const [path, query = ''] = endereco.split('?');
    const [perfil, setRole] = (0,react.useState)('gestor');
    (0,react.useEffect)(() => {
        const mudou = () => {
            const next = location.hash.slice(1) || '/gestor';
            const role = next.split(/[/?]/)[1];
            if (role in nomes && (/^\/[a-z]+(?:\?|$)/.test(next) || role !== 'gestor')) {
                setRole(role);
            }
            setEndereco(next);
            window.scrollTo(0, 0);
        };
        mudou();
        addEventListener('hashchange', mudou);
        window.demoAoIr?.(go);
        return () => removeEventListener('hashchange', mudou);
    }, []);
    setPerfil(perfil);
    const parts = path.split('/');
    const params = {};
    const match = paginas.find(([pattern]) => {
        const expected = pattern.split('/');
        if (expected.length !== parts.length)
            return false;
        if (!expected.every((part, i) => part.startsWith('[') || part === parts[i]))
            return false;
        expected.forEach((part, i) => { if (part.startsWith('['))
            params[part.slice(1, -1)] = parts[i]; });
        return true;
    });
    const Pagina = match?.[1];
    return (0,jsx_runtime.jsx)(Context.Provider, { value: { path, search: new URLSearchParams(query), params, perfil }, children: (0,jsx_runtime.jsx)(Shell, { children: Pagina ? (0,jsx_runtime.jsx)(Pagina, {}, endereco) :
                path.endsWith('/notifications') ? (0,jsx_runtime.jsx)("p", { children: "Notifica\u00E7\u00F5es \u2014 indispon\u00EDvel na demonstra\u00E7\u00E3o." }) :
                    (0,jsx_runtime.jsx)("a", { href: '#/' + perfil, children: "Voltar ao in\u00EDcio" }) }, perfil) });
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */

const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();


//# sourceMappingURL=mergeClasses.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */

const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();


//# sourceMappingURL=toKebabCase.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */

const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);


//# sourceMappingURL=toCamelCase.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};


//# sourceMappingURL=toPascalCase.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/defaultAttributes.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */

var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};


//# sourceMappingURL=defaultAttributes.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */

const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};


//# sourceMappingURL=hasA11yProp.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/context.mjs

"use client";
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const LucideContext = (0,react.createContext)({});
function LucideProvider({
  children,
  size,
  color,
  strokeWidth,
  absoluteStrokeWidth,
  className
}) {
  const value = useMemo(
    () => ({
      size,
      color,
      strokeWidth,
      absoluteStrokeWidth,
      className
    }),
    [size, color, strokeWidth, absoluteStrokeWidth, className]
  );
  return createElement(LucideContext.Provider, { value }, children);
}
const useLucideContext = () => (0,react.useContext)(LucideContext);


//# sourceMappingURL=context.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/Icon.mjs

"use client";
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */







const Icon = (0,react.forwardRef)(
  ({ color, size, strokeWidth, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => {
    const {
      size: contextSize = 24,
      strokeWidth: contextStrokeWidth = 2,
      absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
      color: contextColor = "currentColor",
      className: contextClass = ""
    } = useLucideContext() ?? {};
    const calculatedStrokeWidth = absoluteStrokeWidth ?? contextAbsoluteStrokeWidth ? Number(strokeWidth ?? contextStrokeWidth) * 24 / Number(size ?? contextSize) : strokeWidth ?? contextStrokeWidth;
    return (0,react.createElement)(
      "svg",
      {
        ref,
        ...defaultAttributes,
        width: size ?? contextSize ?? defaultAttributes.width,
        height: size ?? contextSize ?? defaultAttributes.height,
        stroke: color ?? contextColor,
        strokeWidth: calculatedStrokeWidth,
        className: mergeClasses("lucide", contextClass, className),
        ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
        ...rest
      },
      [
        ...iconNode.map(([tag, attrs]) => (0,react.createElement)(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    );
  }
);


//# sourceMappingURL=Icon.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */







const createLucideIcon = (iconName, iconNode) => {
  const Component = (0,react.forwardRef)(
    ({ className, ...props }, ref) => (0,react.createElement)(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};


//# sourceMappingURL=createLucideIcon.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/house.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const __iconNode = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "r6nss1"
    }
  ]
];
const House = createLucideIcon("house", __iconNode);


//# sourceMappingURL=house.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/clipboard-list.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const clipboard_list_iconNode = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
];
const ClipboardList = createLucideIcon("clipboard-list", clipboard_list_iconNode);


//# sourceMappingURL=clipboard-list.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/bell.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const bell_iconNode = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", bell_iconNode);


//# sourceMappingURL=bell.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/wrench.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const wrench_iconNode = [
  [
    "path",
    {
      d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
      key: "1ngwbx"
    }
  ]
];
const Wrench = createLucideIcon("wrench", wrench_iconNode);


//# sourceMappingURL=wrench.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/cpu.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const cpu_iconNode = [
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M17 20v2", key: "1rnc9c" }],
  ["path", { d: "M17 2v2", key: "11trls" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M2 17h2", key: "7oei6x" }],
  ["path", { d: "M2 7h2", key: "asdhe0" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "M20 17h2", key: "1fpfkl" }],
  ["path", { d: "M20 7h2", key: "1o8tra" }],
  ["path", { d: "M7 20v2", key: "4gnj0m" }],
  ["path", { d: "M7 2v2", key: "1i4yhu" }],
  ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2", key: "1vbyd7" }],
  ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]
];
const Cpu = createLucideIcon("cpu", cpu_iconNode);


//# sourceMappingURL=cpu.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/list-checks.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const list_checks_iconNode = [
  ["path", { d: "M13 5h8", key: "a7qcls" }],
  ["path", { d: "M13 12h8", key: "h98zly" }],
  ["path", { d: "M13 19h8", key: "c3s6r1" }],
  ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
  ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }]
];
const ListChecks = createLucideIcon("list-checks", list_checks_iconNode);


//# sourceMappingURL=list-checks.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/users.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const users_iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", users_iconNode);


//# sourceMappingURL=users.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/qr-code.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const qr_code_iconNode = [
  ["rect", { width: "5", height: "5", x: "3", y: "3", rx: "1", key: "1tu5fj" }],
  ["rect", { width: "5", height: "5", x: "16", y: "3", rx: "1", key: "1v8r4q" }],
  ["rect", { width: "5", height: "5", x: "3", y: "16", rx: "1", key: "1x03jg" }],
  ["path", { d: "M21 16h-3a2 2 0 0 0-2 2v3", key: "177gqh" }],
  ["path", { d: "M21 21v.01", key: "ents32" }],
  ["path", { d: "M12 7v3a2 2 0 0 1-2 2H7", key: "8crl2c" }],
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M12 3h.01", key: "n36tog" }],
  ["path", { d: "M12 16v.01", key: "133mhm" }],
  ["path", { d: "M16 12h1", key: "1slzba" }],
  ["path", { d: "M21 12v.01", key: "1lwtk9" }],
  ["path", { d: "M12 21v-1", key: "1880an" }]
];
const QrCode = createLucideIcon("qr-code", qr_code_iconNode);


//# sourceMappingURL=qr-code.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/file-text.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const file_text_iconNode = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", file_text_iconNode);


//# sourceMappingURL=file-text.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/log-out.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const log_out_iconNode = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", log_out_iconNode);


//# sourceMappingURL=log-out.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/x.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const x_iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", x_iconNode);


//# sourceMappingURL=x.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/menu.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const menu_iconNode = [
  ["path", { d: "M4 5h16", key: "1tepv9" }],
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 19h16", key: "1djgab" }]
];
const Menu = createLucideIcon("menu", menu_iconNode);


//# sourceMappingURL=menu.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/utils.ts

function cn(...inputs) {
    return clsx(inputs);
}
const statusColors = {
    PENDENTE: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    APROVADA: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    EM_ANDAMENTO: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    CONCLUIDA: 'bg-green-500/20 text-green-400 border-green-500/30',
    NEGADA: 'bg-red-500/20 text-red-400 border-red-500/30',
};
const statusLabels = {
    PENDENTE: 'Pendente',
    APROVADA: 'Aprovada',
    EM_ANDAMENTO: 'Em Andamento',
    CONCLUIDA: 'Concluída',
    NEGADA: 'Negada',
};
const urgencyColors = {
    BAIXA: 'bg-gray-500/20 text-gray-400',
    MEDIA: 'bg-blue-500/20 text-blue-400',
    ALTA: 'bg-orange-500/20 text-orange-400',
    CRITICA: 'bg-red-500/20 text-red-400',
};
const urgencyLabels = {
    BAIXA: 'Baixa',
    MEDIA: 'Média',
    ALTA: 'Alta',
    CRITICA: 'Crítica',
};
function formatDate(date) {
    return new Date(date).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}
function getRoleLabel(role) {
    const labels = {
        OPERADOR: 'Operador',
        MECANICO: 'Mecânico',
        SUPERVISOR: 'Supervisor',
        GESTOR: 'Gestor',
    };
    return labels[role] ?? role;
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/components/layout/app-shell.tsx



'use client';





const roleMenus = {
    OPERADOR: [
        { href: '/operador', label: 'Início', icon: House },
        { href: '/operador/requests', label: 'Solicitações', icon: ClipboardList },
        { href: '/operador/notifications', label: 'Notificações', icon: Bell },
    ],
    MECANICO: [
        { href: '/mecanico', label: 'Dashboard', icon: House },
        { href: '/mecanico/tasks', label: 'Minhas Tarefas', icon: Wrench },
        { href: '/mecanico/machines', label: 'Máquinas', icon: Cpu },
        { href: '/mecanico/pending', label: 'Pendentes', icon: ListChecks },
        { href: '/mecanico/notifications', label: 'Notificações', icon: Bell },
    ],
    GESTOR: [
        { href: '/gestor', label: 'Dashboard', icon: House },
        { href: '/gestor/pending', label: 'Solicitações', icon: ListChecks },
        { href: '/gestor/machines', label: 'Máquinas', icon: Cpu },
        { href: '/gestor/users', label: 'Usuários', icon: Users },
        { href: '/gestor/qrcodes', label: 'Painel QR Codes', icon: QrCode },
        { href: '/gestor/request', label: 'Abrir Chamado', icon: Wrench },
        { href: '/operador/scan?context=info', label: 'Escanear Máquina', icon: QrCode },
        { href: '/gestor/report', label: 'Relatório', icon: FileText },
        { href: '/gestor/notifications', label: 'Notificações', icon: Bell },
    ],
    SUPERVISOR: [
        { href: '/supervisor', label: 'Dashboard', icon: House },
        { href: '/gestor/pending', label: 'Solicitações', icon: ListChecks },
        { href: '/gestor/machines', label: 'Máquinas', icon: Cpu },
        { href: '/gestor/users', label: 'Usuários', icon: Users },
        { href: '/gestor/report', label: 'Relatório', icon: FileText },
        { href: '/gestor/notifications', label: 'Notificações', icon: Bell },
    ],
};
function AppShell({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const [user, setUser] = (0,react.useState)(null);
    const [unreadCount, setUnreadCount] = (0,react.useState)(0);
    const [sidebarOpen, setSidebarOpen] = (0,react.useState)(false);
    (0,react.useEffect)(() => {
        demoFetch('/api/auth/me')
            .then((res) => res.json())
            .then((data) => {
            if (data.id)
                setUser(data);
            else
                router.push('/gestor');
        })
            .catch(() => {
            // Network error (e.g. returning from background) — don't logout, retry silently
        });
    }, [router]);
    (0,react.useEffect)(() => {
        if (!user)
            return;
        const refresh = () => {
            demoFetch('/api/notifications')
                .then((res) => res.json())
                .then((data) => setUnreadCount(data.unreadCount || 0))
                .catch(() => { });
        };
        // Load once on login
        refresh();
        // Re-fetch only when a page explicitly signals that notifications changed
        window.addEventListener('notification-refresh', refresh);
        return () => window.removeEventListener('notification-refresh', refresh);
    }, [user]);
    const handleLogout = async () => {
        await demoFetch('/api/auth/logout', { method: 'POST' });
        router.push('/gestor');
    };
    if (!user) {
        return ((0,jsx_runtime.jsx)("div", { className: "min-h-screen flex items-center justify-center", children: (0,jsx_runtime.jsx)("div", { className: "w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) }));
    }
    const menuItems = roleMenus[user.role] || [];
    const filteredMenu = menuItems.filter((item) => {
        if (user.role === 'MECANICO' && item.href === '/mecanico/pending' && !user.canApprove) {
            return false;
        }
        return true;
    });
    return ((0,jsx_runtime.jsxs)("div", { className: "min-h-screen flex", children: [(0,jsx_runtime.jsxs)("aside", { className: "hidden lg:flex flex-col w-64 bg-slate-900/80 border-r border-slate-700/50 fixed h-full z-30", children: [(0,jsx_runtime.jsx)("div", { className: "p-4 border-b border-slate-700/50", children: (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [(0,jsx_runtime.jsx)("div", { className: "w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center", children: (0,jsx_runtime.jsx)(Wrench, { className: "w-5 h-5 text-blue-400" }) }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("p", { className: "text-sm font-semibold text-white truncate", children: user.company.name }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: user.name })] })] }) }), (0,jsx_runtime.jsx)("nav", { className: "flex-1 p-3 space-y-1", children: filteredMenu.map((item) => {
                            const isActive = pathname === item.href ||
                                (item.href !== `/${user.role.toLowerCase()}` && pathname.startsWith(item.href));
                            return ((0,jsx_runtime.jsxs)(Link, { href: item.href, className: `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${isActive
                                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                    : 'text-slate-400 hover:text-white hover:bg-slate-800'}`, children: [(0,jsx_runtime.jsx)(item.icon, { size: 18 }), (0,jsx_runtime.jsx)("span", { children: item.label }), item.href.includes('notification') && unreadCount > 0 && ((0,jsx_runtime.jsx)("span", { className: "ml-auto bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full", children: unreadCount }))] }, item.href));
                        }) }), (0,jsx_runtime.jsx)("div", { className: "p-3 border-t border-slate-700/50", children: (0,jsx_runtime.jsxs)("button", { onClick: handleLogout, className: "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-red-400 hover:bg-red-500/10 w-full transition-colors", children: [(0,jsx_runtime.jsx)(LogOut, { size: 18 }), (0,jsx_runtime.jsx)("span", { children: "Sair" })] }) })] }), sidebarOpen && ((0,jsx_runtime.jsx)("div", { className: "lg:hidden fixed inset-0 bg-black/60 z-40", onClick: () => setSidebarOpen(false) })), (0,jsx_runtime.jsxs)("aside", { className: `lg:hidden fixed inset-y-0 left-0 w-72 bg-slate-900 z-50 transform transition-transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`, children: [(0,jsx_runtime.jsxs)("div", { className: "p-4 border-b border-slate-700/50 flex items-center justify-between", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [(0,jsx_runtime.jsx)(Wrench, { className: "w-5 h-5 text-blue-400" }), (0,jsx_runtime.jsx)("span", { className: "text-sm font-semibold text-white truncate", children: user.company.name })] }), (0,jsx_runtime.jsx)("button", { onClick: () => setSidebarOpen(false), "aria-label": "Fechar menu", className: "text-slate-400", children: (0,jsx_runtime.jsx)(X, { size: 20 }) })] }), (0,jsx_runtime.jsx)("nav", { className: "p-3 space-y-1", children: filteredMenu.map((item) => {
                            const isActive = pathname === item.href;
                            return ((0,jsx_runtime.jsxs)(Link, { href: item.href, onClick: () => setSidebarOpen(false), className: `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${isActive
                                    ? 'bg-blue-500/10 text-blue-400'
                                    : 'text-slate-400 hover:text-white hover:bg-slate-800'}`, children: [(0,jsx_runtime.jsx)(item.icon, { size: 18 }), (0,jsx_runtime.jsx)("span", { children: item.label }), item.href.includes('notification') && unreadCount > 0 && ((0,jsx_runtime.jsx)("span", { className: "ml-auto bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full", children: unreadCount }))] }, item.href));
                        }) }), (0,jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 right-0 p-3 border-t border-slate-700/50", children: (0,jsx_runtime.jsxs)("button", { onClick: handleLogout, className: "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-red-400 w-full", children: [(0,jsx_runtime.jsx)(LogOut, { size: 18 }), (0,jsx_runtime.jsx)("span", { children: "Sair" })] }) })] }), (0,jsx_runtime.jsxs)("div", { className: "flex-1 lg:ml-64", children: [(0,jsx_runtime.jsxs)("header", { className: "sticky top-0 z-20 bg-slate-900/90 backdrop-blur-sm border-b border-slate-700/50", children: [(0,jsx_runtime.jsx)(DemoPerfil, {}), (0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between px-4 py-3", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 flex-1 min-w-0", children: [(0,jsx_runtime.jsx)("button", { onClick: () => setSidebarOpen(true), "aria-label": "Abrir menu", className: "lg:hidden text-slate-400 hover:text-white shrink-0", children: (0,jsx_runtime.jsx)(Menu, { size: 22 }) }), (0,jsx_runtime.jsxs)("h1", { className: "text-base font-medium text-white flex items-center gap-1.5 min-w-0", children: [(0,jsx_runtime.jsx)("span", { className: "truncate", children: user.name }), (0,jsx_runtime.jsx)("span", { className: "text-xs text-slate-400 bg-slate-800 px-2 py-0.5 rounded shrink-0 whitespace-nowrap", children: getRoleLabel(user.role) })] })] }), (0,jsx_runtime.jsxs)(Link, { href: user.role === 'SUPERVISOR' ? '/gestor/notifications' : `/${user.role.toLowerCase()}/notifications`, "aria-label": `Notificações${unreadCount > 0 ? ` (${unreadCount} não lidas)` : ''}`, className: "relative text-slate-400 hover:text-white lg:hidden shrink-0", children: [(0,jsx_runtime.jsx)(Bell, { size: 20 }), unreadCount > 0 && ((0,jsx_runtime.jsx)("span", { className: "absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center", children: unreadCount > 9 ? '9+' : unreadCount }))] })] })] }), (0,jsx_runtime.jsx)("main", { className: "p-4 lg:p-6 max-w-7xl mx-auto", children: children })] })] }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/lock.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const lock_iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", lock_iconNode);


//# sourceMappingURL=lock.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/eye-off.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const eye_off_iconNode = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const EyeOff = createLucideIcon("eye-off", eye_off_iconNode);


//# sourceMappingURL=eye-off.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/eye.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const eye_iconNode = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", eye_iconNode);


//# sourceMappingURL=eye.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/operador/change-password/page.tsx


'use client';



function ChangePasswordPage() {
    const router = useRouter();
    const [currentPassword, setCurrentPassword] = (0,react.useState)('');
    const [newPassword, setNewPassword] = (0,react.useState)('');
    const [confirmPassword, setConfirmPassword] = (0,react.useState)('');
    const [showCurrent, setShowCurrent] = (0,react.useState)(false);
    const [showNew, setShowNew] = (0,react.useState)(false);
    const [error, setError] = (0,react.useState)('');
    const [loading, setLoading] = (0,react.useState)(false);
    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        if (newPassword !== confirmPassword) {
            setError('As senhas não coincidem');
            return;
        }
        if (newPassword.length < 6) {
            setError('Nova senha deve ter pelo menos 6 caracteres');
            return;
        }
        setLoading(true);
        try {
            const res = await demoFetch('/api/auth/change-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currentPassword, newPassword }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || 'Erro ao alterar senha');
                return;
            }
            router.push('/operador');
        }
        catch {
            setError('Erro de conexão');
        }
        finally {
            setLoading(false);
        }
    }
    return ((0,jsx_runtime.jsx)("div", { className: "min-h-screen bg-gray-50 flex items-center justify-center p-4", children: (0,jsx_runtime.jsxs)("div", { className: "w-full max-w-sm bg-white rounded-2xl shadow-sm border border-gray-100 p-6", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [(0,jsx_runtime.jsx)("div", { className: "bg-blue-100 rounded-xl p-2", children: (0,jsx_runtime.jsx)(Lock, { size: 20, className: "text-blue-600" }) }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h1", { className: "font-bold text-gray-900", children: "Alterar Senha" }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-gray-500", children: "Senha tempor\u00E1ria: primeiras 4 letras do nome + 1234" })] })] }), error && ((0,jsx_runtime.jsx)("div", { className: "mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600", children: error })), (0,jsx_runtime.jsxs)("form", { onSubmit: handleSubmit, className: "space-y-4", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Senha atual" }), (0,jsx_runtime.jsxs)("div", { className: "relative", children: [(0,jsx_runtime.jsx)("input", { type: showCurrent ? 'text' : 'password', value: currentPassword, onChange: (e) => setCurrentPassword(e.target.value), required: true, className: "w-full border border-gray-200 rounded-lg px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "Senha tempor\u00E1ria" }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => setShowCurrent(!showCurrent), className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400", children: showCurrent ? (0,jsx_runtime.jsx)(EyeOff, { size: 16 }) : (0,jsx_runtime.jsx)(Eye, { size: 16 }) })] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Nova senha" }), (0,jsx_runtime.jsxs)("div", { className: "relative", children: [(0,jsx_runtime.jsx)("input", { type: showNew ? 'text' : 'password', value: newPassword, onChange: (e) => setNewPassword(e.target.value), required: true, minLength: 6, className: "w-full border border-gray-200 rounded-lg px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "M\u00EDnimo 6 caracteres" }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => setShowNew(!showNew), className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400", children: showNew ? (0,jsx_runtime.jsx)(EyeOff, { size: 16 }) : (0,jsx_runtime.jsx)(Eye, { size: 16 }) })] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Confirmar nova senha" }), (0,jsx_runtime.jsx)("input", { type: "password", value: confirmPassword, onChange: (e) => setConfirmPassword(e.target.value), required: true, className: "w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "Repita a nova senha" })] }), (0,jsx_runtime.jsx)("button", { type: "submit", disabled: loading, className: "w-full bg-blue-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors", children: loading ? 'Salvando...' : 'Alterar Senha' })] })] }) }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const arrow_left_iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", arrow_left_iconNode);


//# sourceMappingURL=arrow-left.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/gauge.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const gauge_iconNode = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
];
const Gauge = createLucideIcon("gauge", gauge_iconNode);


//# sourceMappingURL=gauge.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/clock.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const clock_iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
];
const Clock = createLucideIcon("clock", clock_iconNode);


//# sourceMappingURL=clock.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/operador/horimetro/[machineId]/page.tsx


'use client';



function HorimetroPage() {
    const router = useRouter();
    const params = useParams();
    const machineId = params.machineId;
    const [machine, setMachine] = (0,react.useState)(null);
    const [readings, setReadings] = (0,react.useState)([]);
    const [value, setValue] = (0,react.useState)('');
    const [loading, setLoading] = (0,react.useState)(true);
    const [saving, setSaving] = (0,react.useState)(false);
    const [error, setError] = (0,react.useState)('');
    const [success, setSuccess] = (0,react.useState)(false);
    (0,react.useEffect)(() => {
        Promise.all([
            demoFetch(`/api/machines/${machineId}`).then((r) => r.json()),
            demoFetch(`/api/horimetro?machineId=${machineId}`).then((r) => r.json()),
        ]).then(([m, r]) => {
            if (m.id)
                setMachine(m);
            if (Array.isArray(r))
                setReadings(r);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, [machineId]);
    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        const num = parseFloat(value);
        if (isNaN(num) || num < 0) {
            setError('Informe um valor válido');
            return;
        }
        const lastReading = readings[0];
        if (lastReading && num < lastReading.value) {
            setError(`Valor não pode ser menor que a última leitura (${lastReading.value})`);
            return;
        }
        setSaving(true);
        try {
            const res = await demoFetch('/api/horimetro', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ machineId, value: num }),
            });
            if (!res.ok) {
                const data = await res.json();
                setError(data.error || 'Erro ao registrar leitura');
                return;
            }
            const newReading = await res.json();
            setReadings([{ ...newReading, user: { name: 'Você' } }, ...readings]);
            setValue('');
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        }
        catch {
            setError('Erro de conexão');
        }
        finally {
            setSaving(false);
        }
    }
    if (loading) {
        return ((0,jsx_runtime.jsx)("div", { className: "flex items-center justify-center py-20", children: (0,jsx_runtime.jsx)("div", { className: "w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) }));
    }
    if (!machine) {
        return ((0,jsx_runtime.jsxs)("div", { className: "text-center py-20", children: [(0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "M\u00E1quina n\u00E3o encontrada" }), (0,jsx_runtime.jsx)("button", { onClick: () => router.back(), className: "mt-4 text-blue-400 text-sm", children: "Voltar" })] }));
    }
    const lastReading = readings[0];
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-lg mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsxs)("button", { onClick: () => router.back(), className: "flex items-center gap-2 text-slate-400 hover:text-white text-sm", children: [(0,jsx_runtime.jsx)(ArrowLeft, { size: 16 }), "Voltar"] }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [(0,jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center", children: (0,jsx_runtime.jsx)(Gauge, { className: "w-5 h-5 text-green-400" }) }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h2", { className: "text-lg font-bold text-white", children: "Registrar Hor\u00EDmetro" }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: machine.name })] })] }), lastReading && ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 mb-1", children: "\u00DAltima leitura registrada" }), (0,jsx_runtime.jsx)("p", { className: "text-2xl font-bold text-white", children: lastReading.value.toLocaleString('pt-BR') }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-500 mt-1", children: [new Date(lastReading.readingDate).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }), ' · ', lastReading.user.name] })] })), (0,jsx_runtime.jsxs)("form", { onSubmit: handleSubmit, className: "space-y-4", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-slate-300 mb-2", children: "Leitura atual do hor\u00EDmetro" }), (0,jsx_runtime.jsx)("input", { type: "number", step: "0.1", min: "0", value: value, onChange: (e) => setValue(e.target.value), required: true, placeholder: lastReading ? `Maior que ${lastReading.value}` : 'Ex: 1234.5', className: "w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white text-lg font-medium placeholder-slate-600 focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30" })] }), error && ((0,jsx_runtime.jsx)("div", { className: "p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400", children: error })), success && ((0,jsx_runtime.jsx)("div", { className: "p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-sm text-green-400", children: "Leitura registrada com sucesso!" })), (0,jsx_runtime.jsx)("button", { type: "submit", disabled: saving, className: "w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white rounded-xl py-3 text-sm font-medium transition-colors", children: saving ? 'Registrando...' : 'Registrar Leitura' })] }), readings.length > 0 && ((0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-3", children: [(0,jsx_runtime.jsx)(Clock, { size: 14, className: "text-slate-400" }), (0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-slate-300", children: "Hist\u00F3rico Recente" })] }), (0,jsx_runtime.jsx)("div", { className: "space-y-2", children: readings.slice(0, 10).map((r) => ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/30 border border-slate-700/30 rounded-lg px-4 py-2.5 flex items-center justify-between", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("p", { className: "text-sm font-medium text-white", children: r.value.toLocaleString('pt-BR') }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: r.user.name })] }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: new Date(r.readingDate).toLocaleDateString('pt-BR') })] }, r.id))) })] }))] }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/hash.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const hash_iconNode = [
  ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
  ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
  ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
  ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
];
const Hash = createLucideIcon("hash", hash_iconNode);


//# sourceMappingURL=hash.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const map_pin_iconNode = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", map_pin_iconNode);


//# sourceMappingURL=map-pin.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/tag.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const tag_iconNode = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", tag_iconNode);


//# sourceMappingURL=tag.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/operador/machine/[id]/page.tsx


'use client';




function MachineInfoPage() {
    const router = useRouter();
    const params = useParams();
    const [machine, setMachine] = (0,react.useState)(null);
    const [loading, setLoading] = (0,react.useState)(true);
    (0,react.useEffect)(() => {
        demoFetch(`/api/machines/${params.id}`)
            .then((res) => res.json())
            .then((data) => {
            setMachine(data);
            setLoading(false);
        })
            .catch(() => setLoading(false));
    }, [params.id]);
    if (loading) {
        return ((0,jsx_runtime.jsx)("div", { className: "flex items-center justify-center py-20", children: (0,jsx_runtime.jsx)("div", { className: "w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) }));
    }
    if (!machine) {
        return ((0,jsx_runtime.jsxs)("div", { className: "text-center py-20", children: [(0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "M\u00E1quina n\u00E3o encontrada" }), (0,jsx_runtime.jsx)("button", { onClick: () => router.back(), className: "text-blue-400 mt-2 text-sm", children: "Voltar" })] }));
    }
    const lastRequest = machine.requests?.[0];
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsxs)("button", { onClick: () => router.back(), className: "flex items-center gap-2 text-slate-400 hover:text-white text-sm", children: [(0,jsx_runtime.jsx)(ArrowLeft, { size: 16 }), "Voltar"] }), (0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden", children: [machine.photoUrl && ((0,jsx_runtime.jsx)("img", { src: machine.photoUrl, alt: machine.name, className: "w-full h-48 object-cover" })), (0,jsx_runtime.jsxs)("div", { className: "p-6 space-y-4", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: machine.name }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: machine.model })] }), lastRequest && ((0,jsx_runtime.jsx)("span", { className: `text-xs px-2.5 py-1 rounded-full border ${statusColors[lastRequest.status]}`, children: statusLabels[lastRequest.status] }))] }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-4 pt-2", children: [(0,jsx_runtime.jsx)(InfoItem, { icon: Hash, label: "N\u00BA S\u00E9rie", value: machine.serialNumber || '—' }), (0,jsx_runtime.jsx)(InfoItem, { icon: MapPin, label: "Localiza\u00E7\u00E3o", value: machine.location || '—' }), (0,jsx_runtime.jsx)(InfoItem, { icon: Tag, label: "Setor", value: machine.sector || '—' }), (0,jsx_runtime.jsx)(InfoItem, { icon: Clock, label: "\u00DAltima Atividade", value: lastRequest ? formatDate(lastRequest.createdAt) : 'Nenhuma' })] }), machine.description && ((0,jsx_runtime.jsxs)("div", { className: "pt-2 border-t border-slate-700/50", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mb-1", children: "Descri\u00E7\u00E3o" }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-300", children: machine.description })] }))] })] })] }));
}
function InfoItem({ icon: Icon, label, value }) {
    return ((0,jsx_runtime.jsxs)("div", { className: "flex items-start gap-2", children: [(0,jsx_runtime.jsx)(Icon, { size: 14, className: "text-slate-500 mt-0.5 shrink-0" }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: label }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-white", children: value })] })] }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/check.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const check_iconNode = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", check_iconNode);


//# sourceMappingURL=check.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/operador/notifications/page.tsx


'use client';



function NotificationsPage() {
    const [notifications, setNotifications] = (0,react.useState)([]);
    const [loading, setLoading] = (0,react.useState)(true);
    const fetchNotifications = () => {
        demoFetch('/api/notifications')
            .then((res) => res.json())
            .then((data) => {
            setNotifications(data.notifications || []);
            setLoading(false);
        });
    };
    (0,react.useEffect)(() => { fetchNotifications(); }, []);
    const markAsRead = async (id) => {
        await demoFetch(`/api/notifications/${id}/read`, { method: 'POST' });
        fetchNotifications();
    };
    const markAllAsRead = async () => {
        await demoFetch('/api/notifications/read-all', { method: 'POST' });
        fetchNotifications();
    };
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Notifica\u00E7\u00F5es" }), (0,jsx_runtime.jsx)("button", { onClick: markAllAsRead, className: "text-xs text-blue-400 hover:text-blue-300", children: "Marcar todas como lidas" })] }), loading ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-10", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : notifications.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-16", children: [(0,jsx_runtime.jsx)(Bell, { className: "w-12 h-12 text-slate-600 mx-auto mb-3" }), (0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "Nenhuma notifica\u00E7\u00E3o" })] })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-2 stagger", children: notifications.map((n) => ((0,jsx_runtime.jsx)("div", { className: `p-4 rounded-xl border transition-colors animate-fade-in ${n.isRead
                        ? 'bg-slate-800/30 border-slate-700/30'
                        : 'bg-slate-800/60 border-blue-500/20'}`, children: (0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between", children: [(0,jsx_runtime.jsxs)("div", { className: "flex-1", children: [(0,jsx_runtime.jsx)("h4", { className: "text-sm font-medium text-white", children: n.title }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 mt-1", children: n.message }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mt-2", children: formatDate(n.createdAt) })] }), !n.isRead && ((0,jsx_runtime.jsx)("button", { onClick: () => markAsRead(n.id), className: "text-slate-500 hover:text-green-400 ml-2", title: "Marcar como lida", children: (0,jsx_runtime.jsx)(Check, { size: 16 }) }))] }) }, n.id))) }))] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/operador/page.tsx
'use client';



function OperadorHome() {
    const router = useRouter();
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-md mx-auto space-y-4 animate-fade-in", children: [(0,jsx_runtime.jsxs)("div", { className: "text-center mb-6", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "O que deseja fazer?" }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400 mt-1", children: "Selecione uma op\u00E7\u00E3o abaixo" })] }), (0,jsx_runtime.jsx)("button", { onClick: () => router.push('/operador/scan?context=info'), className: "w-full group", children: (0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 text-center hover:border-blue-500/30 hover:bg-blue-500/5 transition-all", children: [(0,jsx_runtime.jsx)("div", { className: "inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 mb-3 group-hover:bg-blue-500/20 transition-colors", children: (0,jsx_runtime.jsx)(QrCode, { className: "w-7 h-7 text-blue-400" }) }), (0,jsx_runtime.jsx)("h3", { className: "text-base font-semibold text-white mb-1", children: "Informa\u00E7\u00F5es da M\u00E1quina" }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: "Escaneie o QR Code para ver os dados" })] }) }), (0,jsx_runtime.jsx)("button", { onClick: () => router.push('/operador/scan?context=request'), className: "w-full group", children: (0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 text-center hover:border-orange-500/30 hover:bg-orange-500/5 transition-all", children: [(0,jsx_runtime.jsx)("div", { className: "inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/20 mb-3 group-hover:bg-orange-500/20 transition-colors", children: (0,jsx_runtime.jsx)(ClipboardList, { className: "w-7 h-7 text-orange-400" }) }), (0,jsx_runtime.jsx)("h3", { className: "text-base font-semibold text-white mb-1", children: "Solicitar Manuten\u00E7\u00E3o" }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: "Escaneie o QR Code e reporte um problema" })] }) }), (0,jsx_runtime.jsx)("button", { onClick: () => router.push('/operador/scan?context=horimetro'), className: "w-full group", children: (0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 text-center hover:border-green-500/30 hover:bg-green-500/5 transition-all", children: [(0,jsx_runtime.jsx)("div", { className: "inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 mb-3 group-hover:bg-green-500/20 transition-colors", children: (0,jsx_runtime.jsx)(Gauge, { className: "w-7 h-7 text-green-400" }) }), (0,jsx_runtime.jsx)("h3", { className: "text-base font-semibold text-white mb-1", children: "Registrar Hor\u00EDmetro" }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: "Escaneie o QR Code e informe a leitura" })] }) })] }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/triangle-alert.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const triangle_alert_iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", triangle_alert_iconNode);


//# sourceMappingURL=triangle-alert.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/video.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const video_iconNode = [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
];
const Video = createLucideIcon("video", video_iconNode);


//# sourceMappingURL=video.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/upload.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const upload_iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", upload_iconNode);


//# sourceMappingURL=upload.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/operador/request/page.tsx


'use client';



function CreateRequestPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const machineId = searchParams.get('machineId');
    const [machine, setMachine] = (0,react.useState)(null);
    const [loading, setLoading] = (0,react.useState)(false);
    const [success, setSuccess] = (0,react.useState)(false);
    const [error, setError] = (0,react.useState)('');
    const [description, setDescription] = (0,react.useState)('');
    const [urgency, setUrgency] = (0,react.useState)('MEDIA');
    const [horimetro, setHorimetro] = (0,react.useState)('');
    const [mediaItems, setMediaItems] = (0,react.useState)([]);
    (0,react.useEffect)(() => {
        if (machineId) {
            demoFetch(`/api/machines/${machineId}`)
                .then((res) => res.json())
                .then(setMachine);
        }
    }, [machineId]);
    const handleFileChange = (e) => {
        const newFiles = Array.from(e.target.files || []);
        if (!newFiles.length)
            return;
        const remaining = 3 - mediaItems.length;
        const filesToProcess = newFiles.slice(0, remaining);
        filesToProcess.forEach((file) => {
            if (file.type.startsWith('video/')) {
                setMediaItems((prev) => [
                    ...prev,
                    {
                        preview: URL.createObjectURL(file),
                        blob: file,
                        fileName: file.name,
                        mediaType: 'VIDEO',
                    },
                ]);
            }
            else {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const img = new Image();
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        const MAX_SIZE = 600;
                        let { width, height } = img;
                        if (width > height) {
                            if (width > MAX_SIZE) {
                                height = Math.round((height * MAX_SIZE) / width);
                                width = MAX_SIZE;
                            }
                        }
                        else {
                            if (height > MAX_SIZE) {
                                width = Math.round((width * MAX_SIZE) / height);
                                height = MAX_SIZE;
                            }
                        }
                        canvas.width = width;
                        canvas.height = height;
                        canvas.getContext('2d')?.drawImage(img, 0, 0, width, height);
                        const preview = canvas.toDataURL('image/jpeg', 0.6);
                        canvas.toBlob((blob) => {
                            if (!blob)
                                return;
                            setMediaItems((prev) => [
                                ...prev,
                                { preview, blob, fileName: 'photo.jpg', mediaType: 'IMAGE' },
                            ]);
                        }, 'image/jpeg', 0.6);
                    };
                    img.src = event.target?.result;
                };
                reader.readAsDataURL(file);
            }
        });
        e.target.value = '';
    };
    const removeItem = (index) => {
        setMediaItems((items) => items.filter((_, i) => i !== index));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!machineId || !description.trim() || !horimetro)
            return;
        setLoading(true);
        setError('');
        try {
            const uploadedMedia = [];
            for (const item of mediaItems) {
                const fd = new FormData();
                fd.append('file', item.blob, item.fileName);
                const uploadRes = await demoFetch('/api/upload', { method: 'POST', body: fd });
                if (!uploadRes.ok) {
                    throw new Error('Erro ao enviar arquivo. Verifique o tamanho e tente novamente.');
                }
                const { fileUrl, type } = await uploadRes.json();
                uploadedMedia.push({ fileUrl, type });
            }
            const res = await demoFetch('/api/requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    machineId,
                    description: description.trim(),
                    urgency,
                    horimetro: Number(horimetro),
                    media: uploadedMedia,
                }),
            });
            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.error || 'Erro ao criar solicitação');
            }
            setSuccess(true);
            window.dispatchEvent(new CustomEvent('notification-refresh'));
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    };
    if (!machineId) {
        return ((0,jsx_runtime.jsxs)("div", { className: "text-center py-20", children: [(0,jsx_runtime.jsx)(TriangleAlert, { className: "w-12 h-12 text-yellow-400 mx-auto mb-3" }), (0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "Nenhuma m\u00E1quina selecionada" }), (0,jsx_runtime.jsx)("button", { onClick: () => router.push('/operador'), className: "text-blue-400 mt-2 text-sm", children: "Voltar ao in\u00EDcio" })] }));
    }
    if (success) {
        return ((0,jsx_runtime.jsxs)("div", { className: "max-w-md mx-auto text-center py-20 animate-fade-in", children: [(0,jsx_runtime.jsx)("div", { className: "w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-4", children: (0,jsx_runtime.jsx)("span", { className: "text-2xl", children: "\u2713" }) }), (0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white mb-2", children: "Solicita\u00E7\u00E3o Enviada!" }), (0,jsx_runtime.jsxs)("p", { className: "text-sm text-slate-400 mb-6", children: ["Sua solicita\u00E7\u00E3o para ", (0,jsx_runtime.jsx)("strong", { children: machine?.name }), " foi registrada. Voc\u00EA ser\u00E1 notificado quando for analisada."] }), (0,jsx_runtime.jsx)("button", { onClick: () => router.push('/operador'), className: "bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm", children: "Voltar ao In\u00EDcio" })] }));
    }
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsxs)("button", { onClick: () => router.back(), className: "flex items-center gap-2 text-slate-400 hover:text-white text-sm", children: [(0,jsx_runtime.jsx)(ArrowLeft, { size: 16 }), "Voltar"] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Solicitar Manuten\u00E7\u00E3o" }), machine && ((0,jsx_runtime.jsxs)("p", { className: "text-sm text-slate-400 mt-1", children: ["M\u00E1quina: ", (0,jsx_runtime.jsx)("span", { className: "text-white", children: machine.name }), machine.sector && (0,jsx_runtime.jsxs)("span", { className: "ml-2", children: ["(", machine.sector, ")"] })] }))] }), (0,jsx_runtime.jsxs)("form", { onSubmit: handleSubmit, className: "space-y-5", children: [error && ((0,jsx_runtime.jsx)("div", { className: "bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400", children: error })), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm text-slate-300 mb-1.5", children: "Descri\u00E7\u00E3o do Problema *" }), (0,jsx_runtime.jsx)("textarea", { required: true, rows: 4, value: description, onChange: (e) => setDescription(e.target.value), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none", placeholder: "Descreva o problema encontrado na m\u00E1quina..." })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm text-slate-300 mb-1.5", children: "Hor\u00EDmetro atual *" }), (0,jsx_runtime.jsx)("input", { required: true, type: "number", min: "0", step: "0.1", value: horimetro, onChange: (e) => setHorimetro(e.target.value), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500", placeholder: "Ex: 1250.5" })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm text-slate-300 mb-1.5", children: "Urg\u00EAncia" }), (0,jsx_runtime.jsx)("div", { className: "grid grid-cols-4 gap-2", children: ['BAIXA', 'MEDIA', 'ALTA', 'CRITICA'].map((u) => ((0,jsx_runtime.jsx)("button", { type: "button", onClick: () => setUrgency(u), className: `py-2 rounded-lg text-xs font-medium transition-colors border ${urgency === u
                                        ? u === 'CRITICA'
                                            ? 'bg-red-500/20 border-red-500/30 text-red-400'
                                            : u === 'ALTA'
                                                ? 'bg-orange-500/20 border-orange-500/30 text-orange-400'
                                                : u === 'MEDIA'
                                                    ? 'bg-blue-500/20 border-blue-500/30 text-blue-400'
                                                    : 'bg-gray-500/20 border-gray-500/30 text-gray-400'
                                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'}`, children: u === 'CRITICA' ? 'Crítica' : u.charAt(0) + u.slice(1).toLowerCase() }, u))) })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm text-slate-300 mb-1.5", children: "Fotos / V\u00EDdeos (opcional)" }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-3", children: [mediaItems.map((item, i) => ((0,jsx_runtime.jsxs)("div", { className: "relative rounded-lg overflow-hidden border border-slate-700 aspect-video bg-slate-900", children: [item.mediaType === 'VIDEO' ? ((0,jsx_runtime.jsxs)("div", { className: "w-full h-full flex flex-col items-center justify-center gap-1", children: [(0,jsx_runtime.jsx)(Video, { size: 24, className: "text-slate-400" }), (0,jsx_runtime.jsx)("span", { className: "text-xs text-slate-400 px-2 truncate max-w-full", children: item.fileName })] })) : ((0,jsx_runtime.jsx)("img", { src: item.preview, className: "w-full h-full object-cover", alt: "" })), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => removeItem(i), className: "absolute top-1 right-1 bg-black/60 rounded-full p-1", children: (0,jsx_runtime.jsx)(X, { size: 14, className: "text-white" }) })] }, i))), mediaItems.length < 3 && ((0,jsx_runtime.jsxs)("label", { className: "flex flex-col items-center justify-center aspect-video border-2 border-dashed border-slate-600 rounded-lg cursor-pointer hover:border-slate-500 transition-colors", children: [(0,jsx_runtime.jsx)(Upload, { size: 20, className: "text-slate-500 mb-1" }), (0,jsx_runtime.jsx)("span", { className: "text-xs text-slate-500", children: "Foto ou V\u00EDdeo" }), (0,jsx_runtime.jsx)("input", { type: "file", accept: "image/*,video/*", onChange: handleFileChange, className: "hidden", multiple: true })] }))] }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mt-1", children: "At\u00E9 3 arquivos (fotos ou v\u00EDdeos)" })] }), (0,jsx_runtime.jsx)("button", { type: "submit", disabled: loading || !description.trim() || !horimetro, className: "w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition-colors", children: loading ? 'Enviando...' : 'Enviar Solicitação' })] })] }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const rotate_ccw_iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", rotate_ccw_iconNode);


//# sourceMappingURL=rotate-ccw.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const chevron_left_iconNode = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", chevron_left_iconNode);


//# sourceMappingURL=chevron-left.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const chevron_right_iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", chevron_right_iconNode);


//# sourceMappingURL=chevron-right.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/components/ui/media-lightbox.tsx
'use client';



function MediaLightbox({ items, initialIndex, onClose }) {
    const [index, setIndex] = (0,react.useState)(Math.min(initialIndex, Math.max(0, items.length - 1)));
    const current = items[index];
    (0,react.useEffect)(() => {
        if (!items.length)
            return;
        const onKey = (e) => {
            if (e.key === 'Escape')
                onClose();
            if (e.key === 'ArrowLeft')
                setIndex((i) => Math.max(0, i - 1));
            if (e.key === 'ArrowRight')
                setIndex((i) => Math.min(items.length - 1, i + 1));
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [items.length, onClose]);
    if (!items.length)
        return null;
    return ((0,jsx_runtime.jsxs)("div", { role: "dialog", "aria-modal": "true", "aria-label": "Visualizador de m\u00EDdia", className: "fixed inset-0 z-[100] bg-black/95 flex items-center justify-center", onClick: onClose, children: [(0,jsx_runtime.jsx)("button", { onClick: onClose, "aria-label": "Fechar", className: "absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 rounded-full p-2 z-10", children: (0,jsx_runtime.jsx)(X, { size: 22 }) }), items.length > 1 && index > 0 && ((0,jsx_runtime.jsx)("button", { onClick: (e) => { e.stopPropagation(); setIndex(index - 1); }, "aria-label": "Anterior", className: "absolute left-4 text-white/70 hover:text-white bg-white/10 rounded-full p-2 z-10", children: (0,jsx_runtime.jsx)(ChevronLeft, { size: 28 }) })), (0,jsx_runtime.jsx)("div", { className: "max-w-[90vw] max-h-[90vh] flex items-center justify-center", onClick: (e) => e.stopPropagation(), children: current.type === 'VIDEO' ? ((0,jsx_runtime.jsx)("video", { src: current.fileUrl, controls: true, autoPlay: true, className: "max-w-[90vw] max-h-[90vh] rounded-lg" }, current.fileUrl)) : ((0,jsx_runtime.jsx)("img", { src: current.fileUrl, alt: `Mídia ${index + 1} de ${items.length}`, className: "max-w-[90vw] max-h-[90vh] object-contain rounded-lg" })) }), items.length > 1 && index < items.length - 1 && ((0,jsx_runtime.jsx)("button", { onClick: (e) => { e.stopPropagation(); setIndex(index + 1); }, "aria-label": "Pr\u00F3xima", className: "absolute right-4 text-white/70 hover:text-white bg-white/10 rounded-full p-2 z-10", children: (0,jsx_runtime.jsx)(ChevronRight, { size: 28 }) })), items.length > 1 && ((0,jsx_runtime.jsx)("div", { className: "absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5", children: items.map((_, i) => ((0,jsx_runtime.jsx)("button", { onClick: (e) => { e.stopPropagation(); setIndex(i); }, "aria-label": `Ir para mídia ${i + 1}`, "aria-current": i === index ? 'true' : undefined, className: `w-2 h-2 rounded-full transition-colors ${i === index ? 'bg-white' : 'bg-white/30'}` }, i))) }))] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/operador/requests/page.tsx


'use client';





function MyRequestsPage() {
    const [requests, setRequests] = (0,react.useState)([]);
    const [loading, setLoading] = (0,react.useState)(true);
    const [filter, setFilter] = (0,react.useState)('');
    const [lightbox, setLightbox] = (0,react.useState)(null);
    const [reopening, setReopening] = (0,react.useState)(null);
    const fetchRequests = () => {
        const url = filter ? `/api/requests?status=${filter}` : '/api/requests';
        cachedFetch(url, CACHE_TTL.SHORT)
            .then((data) => {
            setRequests(Array.isArray(data) ? data : []);
            setLoading(false);
        });
    };
    (0,react.useEffect)(() => {
        fetchRequests();
    }, [filter]);
    const handleReopen = async (requestId) => {
        setReopening(requestId);
        await demoFetch(`/api/requests/${requestId}/reopen`, { method: 'POST' });
        invalidateCache(filter ? `/api/requests?status=${filter}` : '/api/requests');
        fetchRequests();
        window.dispatchEvent(new CustomEvent('notification-refresh'));
        setReopening(null);
    };
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-6 animate-fade-in", children: [lightbox && ((0,jsx_runtime.jsx)(MediaLightbox, { items: lightbox.items, initialIndex: lightbox.index, onClose: () => setLightbox(null) })), (0,jsx_runtime.jsx)("div", { className: "flex items-center justify-between", children: (0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Minhas Solicita\u00E7\u00F5es" }) }), (0,jsx_runtime.jsx)("div", { className: "flex gap-2 overflow-x-auto pb-2", children: ['', 'PENDENTE', 'APROVADA', 'EM_ANDAMENTO', 'CONCLUIDA', 'NEGADA'].map((s) => ((0,jsx_runtime.jsx)("button", { onClick: () => setFilter(s), className: `px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${filter === s
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-600'}`, children: s ? statusLabels[s] : 'Todas' }, s))) }), loading ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-10", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : requests.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-16", children: [(0,jsx_runtime.jsx)(ClipboardList, { className: "w-12 h-12 text-slate-600 mx-auto mb-3" }), (0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "Nenhuma solicita\u00E7\u00E3o encontrada" })] })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-3 stagger", children: requests.map((req) => ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 animate-fade-in", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between mb-2", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-white", children: req.machine.name }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400", children: [req.machine.sector, " \u00B7 ", req.machine.location] })] }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded-full border ${statusColors[req.status]}`, children: statusLabels[req.status] })] }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-300 mb-3 line-clamp-2", children: req.description }), req.horimetro != null && ((0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400 mb-2", children: ["Hor\u00EDmetro: ", (0,jsx_runtime.jsxs)("span", { className: "text-white", children: [req.horimetro, " h"] })] })), (0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between text-xs text-slate-500", children: [(0,jsx_runtime.jsx)("span", { className: `px-2 py-0.5 rounded ${urgencyColors[req.urgency]}`, children: urgencyLabels[req.urgency] }), (0,jsx_runtime.jsx)("span", { children: formatDate(req.createdAt) })] }), req.media?.length > 0 && ((0,jsx_runtime.jsx)("div", { className: "flex gap-2 mt-3", children: req.media.slice(0, 3).map((m, i) => ((0,jsx_runtime.jsx)("button", { onClick: () => setLightbox({ items: req.media, index: i }), className: "w-16 h-16 rounded-lg overflow-hidden border border-slate-700 hover:border-blue-500 transition-colors", children: m.type === 'VIDEO' ? ((0,jsx_runtime.jsx)("video", { src: m.fileUrl, className: "w-full h-full object-cover", preload: "none" })) : ((0,jsx_runtime.jsx)("img", { src: m.fileUrl, alt: `Foto ${i + 1} da ocorrência`, className: "w-full h-full object-cover" })) }, i))) })), req.status === 'NEGADA' && ((0,jsx_runtime.jsxs)("div", { className: "mt-3 space-y-2", children: [req.rejectionReason && ((0,jsx_runtime.jsx)("div", { className: "bg-red-500/5 border border-red-500/10 rounded-lg p-2", children: (0,jsx_runtime.jsxs)("p", { className: "text-xs text-red-400", children: [(0,jsx_runtime.jsx)("strong", { children: "Motivo:" }), " ", req.rejectionReason] }) })), (0,jsx_runtime.jsxs)("button", { onClick: () => handleReopen(req.id), disabled: reopening === req.id, className: "flex items-center gap-1.5 text-xs bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-slate-300 px-3 py-1.5 rounded-lg transition-colors", children: [(0,jsx_runtime.jsx)(RotateCcw, { size: 12 }), reopening === req.id ? 'Reabrindo...' : 'Reabrir Solicitação'] })] }))] }, req.id))) }))] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/operador/scan/page.tsx
'use client';



function ScanPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const context = searchParams.get('context') || 'info';
    const destino = context === 'info' ? '/operador/machine/torno-02'
        : context === 'horimetro' ? '/operador/horimetro/torno-02' : '/operador/request?machineId=torno-02';
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-lg mx-auto animate-fade-in", children: [(0,jsx_runtime.jsxs)("button", { onClick: () => router.back(), className: "flex items-center gap-2 text-slate-400 hover:text-white mb-6 text-sm", children: [(0,jsx_runtime.jsx)(ArrowLeft, { size: 16 }), "Voltar"] }), (0,jsx_runtime.jsxs)("div", { className: "text-center mb-6", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: context === 'info' ? 'Informações da Máquina' : context === 'horimetro' ? 'Registrar Horímetro' : 'Solicitar Manutenção' }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400 mt-1", children: "Aponte a c\u00E2mera para o QR Code" })] }), (0,jsx_runtime.jsxs)("div", { className: "rounded-2xl border border-slate-700 p-6 flex flex-col items-center gap-4 bg-slate-900", children: [(0,jsx_runtime.jsx)("img", { src: "./qr.svg", alt: "QR do Torno CNC 02", width: "144", height: "144" }), (0,jsx_runtime.jsx)("button", { className: "rounded-lg bg-blue-600 px-4 py-3 text-white", onClick: () => {
                            router.push(destino);
                            if (context === 'info')
                                window.demoAcao?.('maquina-aberta');
                        }, children: "Escanear QR de demonstra\u00E7\u00E3o" })] })] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/mecanico/change-password/page.tsx


'use client';



function page_ChangePasswordPage() {
    const router = useRouter();
    const [currentPassword, setCurrentPassword] = (0,react.useState)('');
    const [newPassword, setNewPassword] = (0,react.useState)('');
    const [confirmPassword, setConfirmPassword] = (0,react.useState)('');
    const [showCurrent, setShowCurrent] = (0,react.useState)(false);
    const [showNew, setShowNew] = (0,react.useState)(false);
    const [error, setError] = (0,react.useState)('');
    const [loading, setLoading] = (0,react.useState)(false);
    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        if (newPassword !== confirmPassword) {
            setError('As senhas não coincidem');
            return;
        }
        if (newPassword.length < 6) {
            setError('Nova senha deve ter pelo menos 6 caracteres');
            return;
        }
        setLoading(true);
        try {
            const res = await demoFetch('/api/auth/change-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currentPassword, newPassword }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || 'Erro ao alterar senha');
                return;
            }
            router.push('/mecanico');
        }
        catch {
            setError('Erro de conexão');
        }
        finally {
            setLoading(false);
        }
    }
    return ((0,jsx_runtime.jsx)("div", { className: "min-h-screen bg-gray-50 flex items-center justify-center p-4", children: (0,jsx_runtime.jsxs)("div", { className: "w-full max-w-sm bg-white rounded-2xl shadow-sm border border-gray-100 p-6", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [(0,jsx_runtime.jsx)("div", { className: "bg-orange-100 rounded-xl p-2", children: (0,jsx_runtime.jsx)(Lock, { size: 20, className: "text-orange-600" }) }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h1", { className: "font-bold text-gray-900", children: "Alterar Senha" }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-gray-500", children: "Senha tempor\u00E1ria: primeiras 4 letras do nome + 1234" })] })] }), error && ((0,jsx_runtime.jsx)("div", { className: "mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600", children: error })), (0,jsx_runtime.jsxs)("form", { onSubmit: handleSubmit, className: "space-y-4", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Senha atual" }), (0,jsx_runtime.jsxs)("div", { className: "relative", children: [(0,jsx_runtime.jsx)("input", { type: showCurrent ? 'text' : 'password', value: currentPassword, onChange: (e) => setCurrentPassword(e.target.value), required: true, className: "w-full border border-gray-200 rounded-lg px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500", placeholder: "Senha tempor\u00E1ria" }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => setShowCurrent(!showCurrent), className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400", children: showCurrent ? (0,jsx_runtime.jsx)(EyeOff, { size: 16 }) : (0,jsx_runtime.jsx)(Eye, { size: 16 }) })] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Nova senha" }), (0,jsx_runtime.jsxs)("div", { className: "relative", children: [(0,jsx_runtime.jsx)("input", { type: showNew ? 'text' : 'password', value: newPassword, onChange: (e) => setNewPassword(e.target.value), required: true, minLength: 6, className: "w-full border border-gray-200 rounded-lg px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500", placeholder: "M\u00EDnimo 6 caracteres" }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => setShowNew(!showNew), className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400", children: showNew ? (0,jsx_runtime.jsx)(EyeOff, { size: 16 }) : (0,jsx_runtime.jsx)(Eye, { size: 16 }) })] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Confirmar nova senha" }), (0,jsx_runtime.jsx)("input", { type: "password", value: confirmPassword, onChange: (e) => setConfirmPassword(e.target.value), required: true, className: "w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500", placeholder: "Repita a nova senha" })] }), (0,jsx_runtime.jsx)("button", { type: "submit", disabled: loading, className: "w-full bg-orange-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-orange-700 disabled:opacity-50 transition-colors", children: loading ? 'Salvando...' : 'Alterar Senha' })] })] }) }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/mecanico/machine/[id]/page.tsx


'use client';




function MachineDetailPage() {
    const router = useRouter();
    const params = useParams();
    const [machine, setMachine] = (0,react.useState)(null);
    const [loading, setLoading] = (0,react.useState)(true);
    (0,react.useEffect)(() => {
        demoFetch(`/api/machines/${params.id}`)
            .then((res) => res.json())
            .then((data) => { setMachine(data); setLoading(false); });
    }, [params.id]);
    if (loading) {
        return ((0,jsx_runtime.jsx)("div", { className: "flex items-center justify-center py-20", children: (0,jsx_runtime.jsx)("div", { className: "w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) }));
    }
    if (!machine)
        return (0,jsx_runtime.jsx)("div", { className: "text-center py-20 text-slate-400", children: "M\u00E1quina n\u00E3o encontrada" });
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsxs)("button", { onClick: () => router.back(), className: "flex items-center gap-2 text-slate-400 hover:text-white text-sm", children: [(0,jsx_runtime.jsx)(ArrowLeft, { size: 16 }), " Voltar"] }), (0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden", children: [machine.photoUrl && ((0,jsx_runtime.jsx)("img", { src: machine.photoUrl, alt: machine.name, className: "w-full h-48 object-cover" })), (0,jsx_runtime.jsxs)("div", { className: "p-6", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white mb-1", children: machine.name }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400 mb-4", children: machine.model }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-4", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-sm", children: [(0,jsx_runtime.jsx)(Hash, { size: 14, className: "text-slate-500" }), (0,jsx_runtime.jsx)("span", { className: "text-slate-400", children: machine.serialNumber || '—' })] }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-sm", children: [(0,jsx_runtime.jsx)(MapPin, { size: 14, className: "text-slate-500" }), (0,jsx_runtime.jsx)("span", { className: "text-slate-400", children: machine.location || '—' })] }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-sm", children: [(0,jsx_runtime.jsx)(Tag, { size: 14, className: "text-slate-500" }), (0,jsx_runtime.jsx)("span", { className: "text-slate-400", children: machine.sector || '—' })] })] }), machine.description && ((0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-300 mt-4 pt-4 border-t border-slate-700/50", children: machine.description }))] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-white mb-4", children: "Hist\u00F3rico de Manuten\u00E7\u00F5es" }), machine.requests?.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-12 bg-slate-800/30 rounded-xl border border-slate-700/30", children: [(0,jsx_runtime.jsx)(Clock, { className: "w-10 h-10 text-slate-600 mx-auto mb-2" }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: "Nenhuma manuten\u00E7\u00E3o registrada" })] })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-3", children: machine.requests.map((req) => ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between mb-2", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("p", { className: "text-sm text-white", children: req.description }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400 mt-1", children: ["Solicitado por ", req.requester?.name, req.assignee && (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, { children: [" \u00B7 Executado por ", req.assignee.name] })] })] }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded-full border ${statusColors[req.status]}`, children: statusLabels[req.status] })] }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: formatDate(req.createdAt) }), req.history?.length > 0 && ((0,jsx_runtime.jsx)("div", { className: "mt-3 pt-3 border-t border-slate-700/30 space-y-2", children: req.history.map((h) => ((0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-xs", children: [(0,jsx_runtime.jsx)("div", { className: `w-1.5 h-1.5 rounded-full ${h.newStatus === 'CONCLUIDA' ? 'bg-green-400' :
                                                    h.newStatus === 'NEGADA' ? 'bg-red-400' :
                                                        'bg-blue-400'}` }), (0,jsx_runtime.jsxs)("span", { className: "text-slate-400", children: [statusLabels[h.newStatus], " \u00B7 ", h.changer?.name, " \u00B7 ", formatDate(h.createdAt)] })] }, h.id))) })), req.completionNotes && ((0,jsx_runtime.jsx)("div", { className: "mt-2 bg-green-500/5 rounded-lg p-2", children: (0,jsx_runtime.jsxs)("p", { className: "text-xs text-green-400", children: ["Conclus\u00E3o: ", req.completionNotes] }) }))] }, req.id))) }))] })] }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/search.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const search_iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", search_iconNode);


//# sourceMappingURL=search.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/mecanico/machines/page.tsx


'use client';



function MachinesListPage() {
    const router = useRouter();
    const [machines, setMachines] = (0,react.useState)([]);
    const [search, setSearch] = (0,react.useState)('');
    const [loading, setLoading] = (0,react.useState)(true);
    (0,react.useEffect)(() => {
        const url = search ? `/api/machines?search=${search}` : '/api/machines';
        demoFetch(url)
            .then((res) => res.json())
            .then((data) => {
            setMachines(data);
            setLoading(false);
        });
    }, [search]);
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "M\u00E1quinas" }), (0,jsx_runtime.jsxs)("div", { className: "relative", children: [(0,jsx_runtime.jsx)(Search, { size: 16, className: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" }), (0,jsx_runtime.jsx)("input", { type: "text", value: search, onChange: (e) => setSearch(e.target.value), placeholder: "Buscar por nome, modelo ou s\u00E9rie...", className: "w-full bg-slate-800 border border-slate-600 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" })] }), loading ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-10", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : machines.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-16", children: [(0,jsx_runtime.jsx)(Cpu, { className: "w-12 h-12 text-slate-600 mx-auto mb-3" }), (0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "Nenhuma m\u00E1quina encontrada" })] })) : ((0,jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3 stagger", children: machines.map((m) => ((0,jsx_runtime.jsxs)("div", { role: "button", tabIndex: 0, onClick: () => router.push(`/mecanico/machine/${m.id}`), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ')
                        router.push(`/mecanico/machine/${m.id}`); }, className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 cursor-pointer hover:border-slate-600 transition-colors animate-fade-in", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between mb-2", children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-white", children: m.name }), m._count?.requests > 0 && ((0,jsx_runtime.jsxs)("span", { className: "text-xs bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded-full", children: [m._count.requests, " ativa", m._count.requests > 1 ? 's' : ''] }))] }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: m.model }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mt-2 text-xs text-slate-500", children: [m.sector && ((0,jsx_runtime.jsxs)("span", { className: "flex items-center gap-1", children: [(0,jsx_runtime.jsx)(Tag, { size: 12 }), " ", m.sector] })), m.location && ((0,jsx_runtime.jsxs)("span", { className: "flex items-center gap-1", children: [(0,jsx_runtime.jsx)(MapPin, { size: 12 }), " ", m.location] }))] })] }, m.id))) }))] }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const circle_check_big_iconNode = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", circle_check_big_iconNode);


//# sourceMappingURL=circle-check-big.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/mecanico/page.tsx
'use client';






function MecanicoDashboard() {
    const router = useRouter();
    const [tasks, setTasks] = (0,react.useState)([]);
    const [stats, setStats] = (0,react.useState)({ assigned: 0, inProgress: 0, completed: 0, pending: 0 });
    const [loading, setLoading] = (0,react.useState)(true);
    (0,react.useEffect)(() => {
        cachedFetch('/api/requests', CACHE_TTL.SHORT)
            .then((data) => {
            setTasks(data);
            setStats({
                assigned: data.filter((r) => r.status === 'APROVADA').length,
                inProgress: data.filter((r) => r.status === 'EM_ANDAMENTO').length,
                completed: data.filter((r) => r.status === 'CONCLUIDA').length,
                pending: data.filter((r) => r.status === 'PENDENTE').length,
            });
            setLoading(false);
        });
    }, []);
    const activeTasks = tasks.filter((r) => ['APROVADA', 'EM_ANDAMENTO'].includes(r.status));
    return ((0,jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Dashboard" }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3 stagger", children: [(0,jsx_runtime.jsx)(StatCard, { icon: TriangleAlert, label: "Pendentes", value: stats.pending, color: "text-yellow-400", bg: "bg-yellow-500/10" }), (0,jsx_runtime.jsx)(StatCard, { icon: Wrench, label: "Atribu\u00EDdas", value: stats.assigned, color: "text-blue-400", bg: "bg-blue-500/10" }), (0,jsx_runtime.jsx)(StatCard, { icon: Clock, label: "Em Andamento", value: stats.inProgress, color: "text-orange-400", bg: "bg-orange-500/10" }), (0,jsx_runtime.jsx)(StatCard, { icon: CircleCheckBig, label: "Conclu\u00EDdas", value: stats.completed, color: "text-green-400", bg: "bg-green-500/10" })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-3", children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-slate-300", children: "Tarefas Ativas" }), (0,jsx_runtime.jsx)("button", { onClick: () => router.push('/mecanico/tasks'), className: "text-xs text-blue-400 hover:text-blue-300", children: "Ver todas \u2192" })] }), loading ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-8", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : activeTasks.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-12 bg-slate-800/30 rounded-xl border border-slate-700/30", children: [(0,jsx_runtime.jsx)(CircleCheckBig, { className: "w-10 h-10 text-slate-600 mx-auto mb-2" }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: "Nenhuma tarefa ativa" })] })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-3", children: activeTasks.slice(0, 5).map((task) => ((0,jsx_runtime.jsxs)("div", { role: "button", tabIndex: 0, onClick: () => router.push(`/mecanico/task/${task.id}`), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ')
                                router.push(`/mecanico/task/${task.id}`); }, className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 cursor-pointer hover:border-slate-600 transition-colors", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between mb-2", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h4", { className: "text-sm font-medium text-white", children: task.machine.name }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400", children: [task.machine.sector, " \u00B7 ", task.machine.location] })] }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded-full border ${statusColors[task.status]}`, children: statusLabels[task.status] })] }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-300 line-clamp-1", children: task.description }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-500 mt-2", children: ["Solicitado por ", task.requester.name, " \u00B7 ", formatDate(task.createdAt)] })] }, task.id))) }))] })] }));
}
function StatCard({ icon: Icon, label, value, color, bg }) {
    return ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 animate-fade-in", children: [(0,jsx_runtime.jsx)("div", { className: `w-8 h-8 rounded-lg ${bg} flex items-center justify-center mb-2`, children: (0,jsx_runtime.jsx)(Icon, { size: 16, className: color }) }), (0,jsx_runtime.jsx)("p", { className: "text-2xl font-bold text-white", children: value }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: label })] }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const circle_x_iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", circle_x_iconNode);


//# sourceMappingURL=circle-x.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/mecanico/pending/page.tsx


'use client';




function PendingRequestsPage() {
    const [requests, setRequests] = (0,react.useState)([]);
    const [mechanics, setMechanics] = (0,react.useState)([]);
    const [loading, setLoading] = (0,react.useState)(true);
    const [actionLoading, setActionLoading] = (0,react.useState)(null);
    const [rejectModal, setRejectModal] = (0,react.useState)(null);
    const [rejectReason, setRejectReason] = (0,react.useState)('');
    const [assignModal, setAssignModal] = (0,react.useState)(null);
    const [selectedMechanic, setSelectedMechanic] = (0,react.useState)('');
    const [lightbox, setLightbox] = (0,react.useState)(null);
    const fetchData = () => {
        Promise.all([
            demoFetch('/api/requests?status=PENDENTE').then((r) => r.json()),
            demoFetch('/api/users?role=MECANICO').then((r) => r.json()),
        ]).then(([reqs, mechs]) => {
            setRequests(Array.isArray(reqs) ? reqs : []);
            setMechanics(Array.isArray(mechs) ? mechs : []);
            setLoading(false);
        });
    };
    (0,react.useEffect)(() => { fetchData(); }, []);
    const handleApprove = async (requestId, assignTo, useQueue) => {
        setActionLoading(requestId);
        await demoFetch(`/api/requests/${requestId}/approve`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ assignTo, useQueue }),
        });
        window.dispatchEvent(new CustomEvent('notification-refresh'));
        fetchData();
        setActionLoading(null);
        setAssignModal(null);
    };
    const handleReject = async (requestId) => {
        setActionLoading(requestId);
        await demoFetch(`/api/requests/${requestId}/reject`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reason: rejectReason }),
        });
        window.dispatchEvent(new CustomEvent('notification-refresh'));
        fetchData();
        setActionLoading(null);
        setRejectModal(null);
        setRejectReason('');
    };
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-6 animate-fade-in", children: [lightbox && ((0,jsx_runtime.jsx)(MediaLightbox, { items: lightbox.items, initialIndex: lightbox.index, onClose: () => setLightbox(null) })), (0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Solicita\u00E7\u00F5es Pendentes" }), loading ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-10", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : requests.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-16", children: [(0,jsx_runtime.jsx)(CircleCheckBig, { className: "w-12 h-12 text-slate-600 mx-auto mb-3" }), (0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "Nenhuma solicita\u00E7\u00E3o pendente" })] })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-4 stagger", children: requests.map((req) => ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 animate-fade-in", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between mb-3", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-white", children: req.machine.name }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400", children: [req.machine.sector, " \u00B7 Solicitado por ", req.requester.name] })] }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded ${urgencyColors[req.urgency]}`, children: urgencyLabels[req.urgency] })] }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-300 mb-3", children: req.description }), req.horimetro != null && ((0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400 mb-3", children: ["Hor\u00EDmetro: ", (0,jsx_runtime.jsxs)("span", { className: "text-white", children: [req.horimetro, " h"] })] })), req.media?.length > 0 && ((0,jsx_runtime.jsx)("div", { className: "flex gap-2 mb-4", children: req.media.map((m, i) => ((0,jsx_runtime.jsx)("button", { onClick: () => setLightbox({ items: req.media, index: i }), className: "w-16 h-16 rounded-lg overflow-hidden border border-slate-700 hover:border-blue-500 transition-colors", children: m.type === 'VIDEO' ? ((0,jsx_runtime.jsx)("video", { src: m.fileUrl, className: "w-full h-full object-cover", preload: "none" })) : ((0,jsx_runtime.jsx)("img", { src: m.fileUrl, alt: `Foto ${i + 1} da ocorrência`, className: "w-full h-full object-cover" })) }, i))) })), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mb-4", children: formatDate(req.createdAt) }), assignModal === req.id ? ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-900 rounded-lg p-4 space-y-3", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-300 font-medium", children: "Designar Mec\u00E2nico" }), (0,jsx_runtime.jsxs)("select", { value: selectedMechanic, onChange: (e) => setSelectedMechanic(e.target.value), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", children: [(0,jsx_runtime.jsx)("option", { value: "", children: "Selecione um mec\u00E2nico" }), mechanics.filter(m => m.isActive).map((m) => ((0,jsx_runtime.jsxs)("option", { value: m.id, children: [m.name, " (", m._count?.assignedTasks || 0, " tarefas)", m.competencies?.length > 0 ? ` — ${m.competencies.join(', ')}` : ''] }, m.id)))] }), (0,jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [(0,jsx_runtime.jsx)("button", { onClick: () => handleApprove(req.id, selectedMechanic), disabled: !selectedMechanic || actionLoading === req.id, className: "flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs py-2 rounded-lg", children: "Designar" }), (0,jsx_runtime.jsx)("button", { onClick: () => handleApprove(req.id, undefined, true), disabled: actionLoading === req.id, className: "flex-1 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs py-2 rounded-lg", children: "Fila Autom\u00E1tica" }), (0,jsx_runtime.jsx)("button", { onClick: () => setAssignModal(null), className: "px-3 bg-slate-700 text-slate-300 text-xs py-2 rounded-lg", children: "Cancelar" })] })] })) : rejectModal === req.id ? ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-900 rounded-lg p-4 space-y-3", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-300 font-medium", children: "Motivo da Rejei\u00E7\u00E3o" }), (0,jsx_runtime.jsx)("textarea", { rows: 2, value: rejectReason, onChange: (e) => setRejectReason(e.target.value), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 resize-none", placeholder: "Descreva o motivo..." }), (0,jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [(0,jsx_runtime.jsx)("button", { onClick: () => handleReject(req.id), disabled: actionLoading === req.id, className: "flex-1 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs py-2 rounded-lg", children: "Confirmar Rejei\u00E7\u00E3o" }), (0,jsx_runtime.jsx)("button", { onClick: () => { setRejectModal(null); setRejectReason(''); }, className: "px-3 bg-slate-700 text-slate-300 text-xs py-2 rounded-lg", children: "Cancelar" })] })] })) : ((0,jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [(0,jsx_runtime.jsxs)("button", { onClick: () => setAssignModal(req.id), disabled: actionLoading === req.id, className: "flex-1 bg-green-600/80 hover:bg-green-600 disabled:opacity-50 text-white text-xs py-2.5 rounded-lg flex items-center justify-center gap-1.5", children: [(0,jsx_runtime.jsx)(CircleCheckBig, { size: 14 }), "Aprovar"] }), (0,jsx_runtime.jsxs)("button", { onClick: () => setRejectModal(req.id), disabled: actionLoading === req.id, className: "flex-1 bg-red-600/80 hover:bg-red-600 disabled:opacity-50 text-white text-xs py-2.5 rounded-lg flex items-center justify-center gap-1.5", children: [(0,jsx_runtime.jsx)(CircleX, { size: 14 }), "Negar"] })] }))] }, req.id))) }))] }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/play.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const play_iconNode = [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      key: "10ikf1"
    }
  ]
];
const Play = createLucideIcon("play", play_iconNode);


//# sourceMappingURL=play.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/mecanico/task/[id]/page.tsx


'use client';





function TaskDetailPage() {
    const router = useRouter();
    const params = useParams();
    const [task, setTask] = (0,react.useState)(null);
    const [loading, setLoading] = (0,react.useState)(true);
    const [actionLoading, setActionLoading] = (0,react.useState)(false);
    const [completionNotes, setCompletionNotes] = (0,react.useState)('');
    const [materiaisGastos, setMateriaisGastos] = (0,react.useState)('');
    const [horimetroInicial, setHorimetroInicial] = (0,react.useState)('');
    const [horimetroFinal, setHorimetroFinal] = (0,react.useState)('');
    const [cost, setCost] = (0,react.useState)('');
    const [files, setFiles] = (0,react.useState)([]);
    const [previews, setPreviews] = (0,react.useState)([]);
    const objectUrlsRef = (0,react.useRef)([]);
    const [lightbox, setLightbox] = (0,react.useState)(null);
    const fetchTask = () => {
        demoFetch(`/api/requests/${params.id}`)
            .then((res) => res.json())
            .then((data) => {
            setTask(data);
            setLoading(false);
        });
    };
    (0,react.useEffect)(() => { fetchTask(); }, [params.id]);
    (0,react.useEffect)(() => {
        return () => { objectUrlsRef.current.forEach(URL.revokeObjectURL); };
    }, []);
    const isGestorRequest = task?.requester?.role === 'GESTOR';
    const handleStart = async () => {
        setActionLoading(true);
        await demoFetch(`/api/requests/${params.id}/start`, { method: 'POST' });
        fetchTask();
        setActionLoading(false);
    };
    const handleComplete = async () => {
        if (isGestorRequest && (!horimetroInicial || !horimetroFinal))
            return;
        setActionLoading(true);
        try {
            const media = [];
            for (const file of files) {
                const formData = new FormData();
                formData.append('file', file);
                const uploadRes = await demoFetch('/api/upload', { method: 'POST', body: formData });
                const uploadData = await uploadRes.json();
                if (uploadData.fileUrl)
                    media.push({ fileUrl: uploadData.fileUrl, type: uploadData.type });
            }
            await demoFetch(`/api/requests/${params.id}/complete`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    completionNotes,
                    materiaisGastos: materiaisGastos || null,
                    media,
                    ...(cost !== '' && { cost: Number(cost) }),
                    ...(isGestorRequest && {
                        horimetroInicial: Number(horimetroInicial),
                        horimetroFinal: Number(horimetroFinal),
                    }),
                }),
            });
            window.dispatchEvent(new CustomEvent('notification-refresh'));
            fetchTask();
        }
        catch (err) {
            console.error(err);
        }
        setActionLoading(false);
    };
    const handleFileChange = (e) => {
        const newFiles = Array.from(e.target.files || []);
        const total = [...files, ...newFiles].slice(0, 4);
        const urls = total.map((f) => URL.createObjectURL(f));
        objectUrlsRef.current = urls;
        setFiles(total);
        setPreviews(urls);
    };
    const removeFile = (index) => {
        URL.revokeObjectURL(previews[index]);
        objectUrlsRef.current = objectUrlsRef.current.filter((_, i) => i !== index);
        setFiles(files.filter((_, i) => i !== index));
        setPreviews(previews.filter((_, i) => i !== index));
    };
    if (loading) {
        return ((0,jsx_runtime.jsx)("div", { className: "flex items-center justify-center py-20", children: (0,jsx_runtime.jsx)("div", { className: "w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) }));
    }
    if (!task) {
        return (0,jsx_runtime.jsx)("div", { className: "text-center py-20 text-slate-400", children: "Tarefa n\u00E3o encontrada" });
    }
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto space-y-6 animate-fade-in", children: [lightbox && ((0,jsx_runtime.jsx)(MediaLightbox, { items: task.media, initialIndex: lightbox.index, onClose: () => setLightbox(null) })), (0,jsx_runtime.jsxs)("button", { onClick: () => router.back(), className: "flex items-center gap-2 text-slate-400 hover:text-white text-sm", children: [(0,jsx_runtime.jsx)(ArrowLeft, { size: 16 }), " Voltar"] }), (0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between mb-4", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: task.machine.name }), (0,jsx_runtime.jsxs)("p", { className: "text-sm text-slate-400", children: [task.machine.sector, " \u00B7 ", task.machine.location] })] }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2.5 py-1 rounded-full border ${statusColors[task.status]}`, children: statusLabels[task.status] })] }), (0,jsx_runtime.jsxs)("div", { className: "space-y-3", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: "Solicitado por" }), (0,jsx_runtime.jsxs)("p", { className: "text-sm text-white", children: [task.requester.name, " \u00B7 ", formatDate(task.createdAt)] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: "Urg\u00EAncia" }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded ${urgencyColors[task.urgency]}`, children: urgencyLabels[task.urgency] })] }), task.horimetro != null && ((0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: "Hor\u00EDmetro no Chamado" }), (0,jsx_runtime.jsxs)("p", { className: "text-sm text-white", children: [task.horimetro, " h"] })] })), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: "Descri\u00E7\u00E3o do Problema" }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-300 mt-1", children: task.description })] })] }), task.media?.length > 0 && ((0,jsx_runtime.jsxs)("div", { className: "mt-4", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mb-2", children: "M\u00EDdia enviada" }), (0,jsx_runtime.jsx)("div", { className: "flex gap-2 flex-wrap", children: task.media.map((m, i) => ((0,jsx_runtime.jsx)("button", { onClick: () => setLightbox({ index: i }), className: "w-20 h-20 rounded-lg overflow-hidden border border-slate-700 hover:border-blue-500 transition-colors", children: m.type === 'VIDEO' ? ((0,jsx_runtime.jsx)("video", { src: m.fileUrl, className: "w-full h-full object-cover", preload: "none" })) : ((0,jsx_runtime.jsx)("img", { src: m.fileUrl, alt: `Foto ${i + 1} da ocorrência`, className: "w-full h-full object-cover" })) }, i))) })] }))] }), task.status === 'APROVADA' && ((0,jsx_runtime.jsxs)("button", { onClick: handleStart, disabled: actionLoading, className: "w-full bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2", children: [(0,jsx_runtime.jsx)(Play, { size: 18 }), actionLoading ? 'Iniciando...' : 'Iniciar Manutenção'] })), task.status === 'EM_ANDAMENTO' && ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4", children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-white", children: "Concluir Manuten\u00E7\u00E3o" }), isGestorRequest && ((0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-3", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Hor\u00EDmetro Inicial *" }), (0,jsx_runtime.jsx)("input", { required: true, type: "number", min: "0", step: "0.1", value: horimetroInicial, onChange: (e) => setHorimetroInicial(e.target.value), className: "w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500", placeholder: "Ex: 1250.0" })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Hor\u00EDmetro Final *" }), (0,jsx_runtime.jsx)("input", { required: true, type: "number", min: "0", step: "0.1", value: horimetroFinal, onChange: (e) => setHorimetroFinal(e.target.value), className: "w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500", placeholder: "Ex: 1252.5" })] })] })), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Notas do Servi\u00E7o" }), (0,jsx_runtime.jsx)("textarea", { rows: 3, value: completionNotes, onChange: (e) => setCompletionNotes(e.target.value), className: "w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none", placeholder: "Descreva o que foi feito..." })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Materiais Utilizados" }), (0,jsx_runtime.jsx)("textarea", { rows: 2, value: materiaisGastos, onChange: (e) => setMateriaisGastos(e.target.value), className: "w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none", placeholder: "Ex: 1x filtro de \u00F3leo, 2L \u00F3leo 15W40..." })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Custo Total (R$)" }), (0,jsx_runtime.jsx)("input", { type: "number", min: "0", step: "0.01", value: cost, onChange: (e) => setCost(e.target.value), className: "w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500", placeholder: "Ex: 250.00" })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Fotos do Antes/Depois" }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-4 gap-2", children: [previews.map((p, i) => ((0,jsx_runtime.jsxs)("div", { className: "relative rounded-lg overflow-hidden border border-slate-700", children: [(0,jsx_runtime.jsx)("img", { src: p, alt: `Preview ${i + 1}`, className: "w-full h-20 object-cover" }), (0,jsx_runtime.jsx)("button", { onClick: () => removeFile(i), "aria-label": "Remover foto", className: "absolute top-0.5 right-0.5 bg-black/60 rounded-full p-0.5", children: (0,jsx_runtime.jsx)(X, { size: 12, className: "text-white" }) })] }, i))), files.length < 4 && ((0,jsx_runtime.jsxs)("label", { className: "flex items-center justify-center h-20 border-2 border-dashed border-slate-600 rounded-lg cursor-pointer hover:border-slate-500", children: [(0,jsx_runtime.jsx)(Upload, { size: 16, className: "text-slate-500" }), (0,jsx_runtime.jsx)("input", { type: "file", accept: "image/*,video/*", onChange: handleFileChange, className: "hidden", multiple: true })] }))] })] }), (0,jsx_runtime.jsxs)("button", { onClick: handleComplete, disabled: actionLoading || (isGestorRequest && (!horimetroInicial || !horimetroFinal)), className: "w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2", children: [(0,jsx_runtime.jsx)(CircleCheckBig, { size: 18 }), actionLoading ? 'Finalizando...' : 'Concluir Manutenção'] })] })), task.history?.length > 0 && ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6", children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-white mb-4", children: "Hist\u00F3rico" }), (0,jsx_runtime.jsx)("div", { className: "space-y-4", children: task.history.map((h, i) => ((0,jsx_runtime.jsxs)("div", { className: "flex gap-3", children: [(0,jsx_runtime.jsxs)("div", { className: "flex flex-col items-center", children: [(0,jsx_runtime.jsx)("div", { className: `w-2.5 h-2.5 rounded-full ${h.newStatus === 'CONCLUIDA' ? 'bg-green-400' :
                                                h.newStatus === 'NEGADA' ? 'bg-red-400' :
                                                    h.newStatus === 'EM_ANDAMENTO' ? 'bg-orange-400' :
                                                        'bg-blue-400'}` }), i < task.history.length - 1 && (0,jsx_runtime.jsx)("div", { className: "w-px h-full bg-slate-700 mt-1" })] }), (0,jsx_runtime.jsxs)("div", { className: "pb-2", children: [(0,jsx_runtime.jsxs)("p", { className: "text-xs text-white", children: [statusLabels[h.oldStatus], " \u2192 ", statusLabels[h.newStatus]] }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400", children: [h.changer?.name, " \u00B7 ", formatDate(h.createdAt)] }), h.comment && (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mt-0.5", children: h.comment })] })] }, h.id))) })] })), task.status === 'CONCLUIDA' && ((0,jsx_runtime.jsxs)("div", { className: "bg-green-500/5 border border-green-500/10 rounded-2xl p-4 space-y-2", children: [task.horimetroInicial != null && ((0,jsx_runtime.jsxs)("div", { className: "flex gap-6 text-xs", children: [(0,jsx_runtime.jsxs)("span", { className: "text-slate-400", children: ["Hor\u00EDmetro Inicial: ", (0,jsx_runtime.jsxs)("span", { className: "text-white", children: [task.horimetroInicial, " h"] })] }), (0,jsx_runtime.jsxs)("span", { className: "text-slate-400", children: ["Hor\u00EDmetro Final: ", (0,jsx_runtime.jsxs)("span", { className: "text-white", children: [task.horimetroFinal, " h"] })] })] })), task.completionNotes && ((0,jsx_runtime.jsxs)(jsx_runtime.Fragment, { children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-green-400", children: "Notas de Conclus\u00E3o" }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-300", children: task.completionNotes })] }))] }))] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/mecanico/tasks/page.tsx
'use client';






function TasksPage() {
    const router = useRouter();
    const [tasks, setTasks] = (0,react.useState)([]);
    const [filter, setFilter] = (0,react.useState)('');
    const [loading, setLoading] = (0,react.useState)(true);
    (0,react.useEffect)(() => {
        const url = filter ? `/api/requests?status=${filter}` : '/api/requests';
        cachedFetch(url, CACHE_TTL.SHORT)
            .then((data) => {
            setTasks(data.filter((r) => r.assignedTo));
            setLoading(false);
        });
    }, [filter]);
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Minhas Tarefas" }), (0,jsx_runtime.jsx)("div", { className: "flex gap-2 overflow-x-auto pb-2", children: ['', 'APROVADA', 'EM_ANDAMENTO', 'CONCLUIDA'].map((s) => ((0,jsx_runtime.jsx)("button", { onClick: () => setFilter(s), className: `px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${filter === s
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'}`, children: s ? statusLabels[s] : 'Todas' }, s))) }), loading ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-10", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : tasks.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-16", children: [(0,jsx_runtime.jsx)(Wrench, { className: "w-12 h-12 text-slate-600 mx-auto mb-3" }), (0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "Nenhuma tarefa encontrada" })] })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-3 stagger", children: tasks.map((task) => ((0,jsx_runtime.jsxs)("div", { onClick: () => router.push(`/mecanico/task/${task.id}`), className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 cursor-pointer hover:border-slate-600 transition-colors animate-fade-in", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between mb-2", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-white", children: task.machine.name }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400", children: [task.machine.sector, " \u00B7 ", task.machine.location] })] }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded-full border ${statusColors[task.status]}`, children: statusLabels[task.status] })] }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-300 mb-2 line-clamp-2", children: task.description }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between text-xs text-slate-500", children: [(0,jsx_runtime.jsx)("span", { className: `px-2 py-0.5 rounded ${urgencyColors[task.urgency]}`, children: urgencyLabels[task.urgency] }), (0,jsx_runtime.jsx)("span", { children: formatDate(task.createdAt) })] })] }, task.id))) }))] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/supervisor/change-password/page.tsx


'use client';



function SupervisorChangePasswordPage() {
    const router = useRouter();
    const [currentPassword, setCurrentPassword] = (0,react.useState)('');
    const [newPassword, setNewPassword] = (0,react.useState)('');
    const [confirmPassword, setConfirmPassword] = (0,react.useState)('');
    const [showCurrent, setShowCurrent] = (0,react.useState)(false);
    const [showNew, setShowNew] = (0,react.useState)(false);
    const [error, setError] = (0,react.useState)('');
    const [loading, setLoading] = (0,react.useState)(false);
    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        if (newPassword !== confirmPassword) {
            setError('As senhas não coincidem');
            return;
        }
        if (newPassword.length < 6) {
            setError('Nova senha deve ter pelo menos 6 caracteres');
            return;
        }
        setLoading(true);
        try {
            const res = await demoFetch('/api/auth/change-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currentPassword, newPassword }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || 'Erro ao alterar senha');
                return;
            }
            router.push('/supervisor');
        }
        catch {
            setError('Erro de conexão');
        }
        finally {
            setLoading(false);
        }
    }
    return ((0,jsx_runtime.jsx)("div", { className: "min-h-screen bg-gray-50 flex items-center justify-center p-4", children: (0,jsx_runtime.jsxs)("div", { className: "w-full max-w-sm bg-white rounded-2xl shadow-sm border border-gray-100 p-6", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [(0,jsx_runtime.jsx)("div", { className: "bg-purple-100 rounded-xl p-2", children: (0,jsx_runtime.jsx)(Lock, { size: 20, className: "text-purple-600" }) }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h1", { className: "font-bold text-gray-900", children: "Alterar Senha" }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-gray-500", children: "Senha tempor\u00E1ria: primeiras 4 letras do nome + 1234" })] })] }), error && ((0,jsx_runtime.jsx)("div", { className: "mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600", children: error })), (0,jsx_runtime.jsxs)("form", { onSubmit: handleSubmit, className: "space-y-4", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Senha atual" }), (0,jsx_runtime.jsxs)("div", { className: "relative", children: [(0,jsx_runtime.jsx)("input", { type: showCurrent ? 'text' : 'password', value: currentPassword, onChange: (e) => setCurrentPassword(e.target.value), required: true, className: "w-full border border-gray-200 rounded-lg px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500", placeholder: "Senha tempor\u00E1ria" }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => setShowCurrent(!showCurrent), className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400", children: showCurrent ? (0,jsx_runtime.jsx)(EyeOff, { size: 16 }) : (0,jsx_runtime.jsx)(Eye, { size: 16 }) })] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Nova senha" }), (0,jsx_runtime.jsxs)("div", { className: "relative", children: [(0,jsx_runtime.jsx)("input", { type: showNew ? 'text' : 'password', value: newPassword, onChange: (e) => setNewPassword(e.target.value), required: true, minLength: 6, className: "w-full border border-gray-200 rounded-lg px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500", placeholder: "M\u00EDnimo 6 caracteres" }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => setShowNew(!showNew), className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400", children: showNew ? (0,jsx_runtime.jsx)(EyeOff, { size: 16 }) : (0,jsx_runtime.jsx)(Eye, { size: 16 }) })] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Confirmar nova senha" }), (0,jsx_runtime.jsx)("input", { type: "password", value: confirmPassword, onChange: (e) => setConfirmPassword(e.target.value), required: true, className: "w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500", placeholder: "Repita a nova senha" })] }), (0,jsx_runtime.jsx)("button", { type: "submit", disabled: loading, className: "w-full bg-purple-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-purple-700 disabled:opacity-50 transition-colors", children: loading ? 'Salvando...' : 'Alterar Senha' })] })] }) }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/supervisor/page.tsx
'use client';






function SupervisorDashboard() {
    const router = useRouter();
    const [stats, setStats] = (0,react.useState)({
        totalMachines: 0,
        totalUsers: 0,
        pending: 0,
        inProgress: 0,
        approved: 0,
        completed: 0,
        recentRequests: [],
        mechanics: [],
    });
    const [loading, setLoading] = (0,react.useState)(true);
    (0,react.useEffect)(() => {
        Promise.all([
            cachedFetch('/api/machines', CACHE_TTL.DEFAULT),
            cachedFetch('/api/users', CACHE_TTL.DEFAULT),
            cachedFetch('/api/requests', CACHE_TTL.SHORT),
        ]).then(([machines, users, requests]) => {
            const mechanics = Array.isArray(users)
                ? users.filter((u) => u.role === 'MECANICO' && u.isActive)
                : [];
            setStats({
                totalMachines: Array.isArray(machines) ? machines.length : 0,
                totalUsers: Array.isArray(users) ? users.length : 0,
                pending: requests.filter((r) => r.status === 'PENDENTE').length,
                inProgress: requests.filter((r) => r.status === 'EM_ANDAMENTO').length,
                approved: requests.filter((r) => r.status === 'APROVADA').length,
                completed: requests.filter((r) => r.status === 'CONCLUIDA').length,
                recentRequests: requests.slice(0, 8),
                mechanics,
            });
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);
    if (loading) {
        return ((0,jsx_runtime.jsx)("div", { className: "flex items-center justify-center py-20", children: (0,jsx_runtime.jsx)("div", { className: "w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) }));
    }
    return ((0,jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Dashboard Supervisor" }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3", children: [(0,jsx_runtime.jsx)(page_StatCard, { icon: Cpu, label: "M\u00E1quinas", value: stats.totalMachines, color: "text-blue-400", bg: "bg-blue-500/10", onClick: () => router.push('/gestor/machines') }), (0,jsx_runtime.jsx)(page_StatCard, { icon: Users, label: "Usu\u00E1rios", value: stats.totalUsers, color: "text-purple-400", bg: "bg-purple-500/10", onClick: () => router.push('/gestor/users') }), (0,jsx_runtime.jsx)(page_StatCard, { icon: TriangleAlert, label: "Pendentes", value: stats.pending, color: "text-yellow-400", bg: "bg-yellow-500/10", onClick: () => router.push('/gestor/pending') }), (0,jsx_runtime.jsx)(page_StatCard, { icon: Clock, label: "Em Andamento", value: stats.inProgress, color: "text-orange-400", bg: "bg-orange-500/10" })] }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-3", children: [(0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-center", children: [(0,jsx_runtime.jsx)("p", { className: "text-2xl font-bold text-blue-400", children: stats.approved }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: "Aprovadas" })] }), (0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-center", children: [(0,jsx_runtime.jsx)("p", { className: "text-2xl font-bold text-green-400", children: stats.completed }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: "Conclu\u00EDdas" })] })] }), stats.mechanics.length > 0 && ((0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-slate-300 mb-3", children: "Carga dos Mec\u00E2nicos" }), (0,jsx_runtime.jsx)("div", { className: "space-y-2", children: stats.mechanics.map((m) => {
                            const active = m._count?.assignedTasks ?? 0;
                            const max = m.maxActiveTasks ?? 5;
                            const pct = Math.min(Math.round((active / max) * 100), 100);
                            const barColor = pct >= 90 ? 'bg-red-500' : pct >= 70 ? 'bg-yellow-500' : 'bg-green-500';
                            return ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-3", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-1.5", children: [(0,jsx_runtime.jsx)("span", { className: "text-sm text-white", children: m.name }), (0,jsx_runtime.jsxs)("span", { className: "text-xs text-slate-400", children: [active, "/", max, " tarefas"] })] }), (0,jsx_runtime.jsx)("div", { className: "h-1.5 bg-slate-700 rounded-full overflow-hidden", children: (0,jsx_runtime.jsx)("div", { className: `h-full rounded-full transition-all ${barColor}`, style: { width: `${pct}%` } }) })] }, m.id));
                        }) })] })), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-3", children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-slate-300", children: "Solicita\u00E7\u00F5es Recentes" }), (0,jsx_runtime.jsx)("button", { onClick: () => router.push('/gestor/pending'), className: "text-xs text-blue-400 hover:text-blue-300", children: "Ver todas \u2192" })] }), stats.recentRequests.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-10 bg-slate-800/30 rounded-xl border border-slate-700/30", children: [(0,jsx_runtime.jsx)(ClipboardList, { className: "w-8 h-8 text-slate-600 mx-auto mb-2" }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: "Nenhuma solicita\u00E7\u00E3o" })] })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-2", children: stats.recentRequests.map((req) => ((0,jsx_runtime.jsxs)("div", { role: "button", tabIndex: 0, onClick: () => router.push('/gestor/pending'), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ')
                                router.push('/gestor/pending'); }, className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 flex items-center justify-between cursor-pointer hover:border-slate-500 transition-colors", children: [(0,jsx_runtime.jsxs)("div", { className: "flex-1 min-w-0 mr-3", children: [(0,jsx_runtime.jsx)("p", { className: "text-sm text-white truncate", children: req.machine.name }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400 truncate", children: [req.requester.name, " \u00B7 ", formatDate(req.createdAt)] })] }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded-full border whitespace-nowrap ${statusColors[req.status]}`, children: statusLabels[req.status] })] }, req.id))) }))] })] }));
}
function page_StatCard({ icon: Icon, label, value, color, bg, onClick }) {
    return ((0,jsx_runtime.jsxs)("button", { onClick: onClick, className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-left hover:border-slate-600 transition-colors w-full", children: [(0,jsx_runtime.jsx)("div", { className: `w-8 h-8 rounded-lg ${bg} flex items-center justify-center mb-2`, children: (0,jsx_runtime.jsx)(Icon, { size: 16, className: color }) }), (0,jsx_runtime.jsx)("p", { className: "text-2xl font-bold text-white", children: value }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: label })] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/gestor/change-password/page.tsx


'use client';



function change_password_page_ChangePasswordPage() {
    const router = useRouter();
    const [currentPassword, setCurrentPassword] = (0,react.useState)('');
    const [newPassword, setNewPassword] = (0,react.useState)('');
    const [confirmPassword, setConfirmPassword] = (0,react.useState)('');
    const [showCurrent, setShowCurrent] = (0,react.useState)(false);
    const [showNew, setShowNew] = (0,react.useState)(false);
    const [error, setError] = (0,react.useState)('');
    const [loading, setLoading] = (0,react.useState)(false);
    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        if (newPassword !== confirmPassword) {
            setError('As senhas não coincidem');
            return;
        }
        if (newPassword.length < 6) {
            setError('Nova senha deve ter pelo menos 6 caracteres');
            return;
        }
        setLoading(true);
        try {
            const res = await demoFetch('/api/auth/change-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currentPassword, newPassword }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || 'Erro ao alterar senha');
                return;
            }
            router.push('/gestor');
        }
        catch {
            setError('Erro de conexão');
        }
        finally {
            setLoading(false);
        }
    }
    return ((0,jsx_runtime.jsx)("div", { className: "min-h-screen bg-gray-50 flex items-center justify-center p-4", children: (0,jsx_runtime.jsxs)("div", { className: "w-full max-w-sm bg-white rounded-2xl shadow-sm border border-gray-100 p-6", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [(0,jsx_runtime.jsx)("div", { className: "bg-purple-100 rounded-xl p-2", children: (0,jsx_runtime.jsx)(Lock, { size: 20, className: "text-purple-600" }) }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h1", { className: "font-bold text-gray-900", children: "Alterar Senha" }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-gray-500", children: "Senha tempor\u00E1ria: primeiras 4 letras do nome + 1234" })] })] }), error && ((0,jsx_runtime.jsx)("div", { className: "mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600", children: error })), (0,jsx_runtime.jsxs)("form", { onSubmit: handleSubmit, className: "space-y-4", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Senha atual" }), (0,jsx_runtime.jsxs)("div", { className: "relative", children: [(0,jsx_runtime.jsx)("input", { type: showCurrent ? 'text' : 'password', value: currentPassword, onChange: (e) => setCurrentPassword(e.target.value), required: true, className: "w-full border border-gray-200 rounded-lg px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500", placeholder: "Senha tempor\u00E1ria" }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => setShowCurrent(!showCurrent), className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400", children: showCurrent ? (0,jsx_runtime.jsx)(EyeOff, { size: 16 }) : (0,jsx_runtime.jsx)(Eye, { size: 16 }) })] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Nova senha" }), (0,jsx_runtime.jsxs)("div", { className: "relative", children: [(0,jsx_runtime.jsx)("input", { type: showNew ? 'text' : 'password', value: newPassword, onChange: (e) => setNewPassword(e.target.value), required: true, minLength: 6, className: "w-full border border-gray-200 rounded-lg px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500", placeholder: "M\u00EDnimo 6 caracteres" }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => setShowNew(!showNew), className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400", children: showNew ? (0,jsx_runtime.jsx)(EyeOff, { size: 16 }) : (0,jsx_runtime.jsx)(Eye, { size: 16 }) })] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Confirmar nova senha" }), (0,jsx_runtime.jsx)("input", { type: "password", value: confirmPassword, onChange: (e) => setConfirmPassword(e.target.value), required: true, className: "w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500", placeholder: "Repita a nova senha" })] }), (0,jsx_runtime.jsx)("button", { type: "submit", disabled: loading, className: "w-full bg-purple-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-purple-700 disabled:opacity-50 transition-colors", children: loading ? 'Salvando...' : 'Alterar Senha' })] })] }) }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/trash-2.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const trash_2_iconNode = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
];
const Trash2 = createLucideIcon("trash-2", trash_2_iconNode);


//# sourceMappingURL=trash-2.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/plus.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const plus_iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", plus_iconNode);


//# sourceMappingURL=plus.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/pen.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const pen_iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", pen_iconNode);


//# sourceMappingURL=pen.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/download.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const download_iconNode = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", download_iconNode);


//# sourceMappingURL=download.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/camera.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const camera_iconNode = [
  [
    "path",
    {
      d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
      key: "18u6gg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", camera_iconNode);


//# sourceMappingURL=camera.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/image.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const image_iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const image_Image = createLucideIcon("image", image_iconNode);


//# sourceMappingURL=image.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/components/ui/image-uploader.tsx
'use client';



function ImageUploader({ value, onChange, label = 'Adicionar Foto' }) {
    const [preview, setPreview] = (0,react.useState)(value || null);
    const fileInputRef = (0,react.useRef)(null);
    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file)
            return;
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                // Cria um canvas para comprimir a imagem
                const canvas = document.createElement('canvas');
                const MAX_WIDTH = 800;
                const MAX_HEIGHT = 800;
                let width = img.width;
                let height = img.height;
                if (width > height) {
                    if (width > MAX_WIDTH) {
                        height *= MAX_WIDTH / width;
                        width = MAX_WIDTH;
                    }
                }
                else {
                    if (height > MAX_HEIGHT) {
                        width *= MAX_HEIGHT / height;
                        height = MAX_HEIGHT;
                    }
                }
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx?.drawImage(img, 0, 0, width, height);
                // Comprime para JPEG com 70% de qualidade
                const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
                setPreview(dataUrl);
                onChange(dataUrl);
            };
            img.src = event.target?.result;
        };
        reader.readAsDataURL(file);
    };
    const handleRemove = () => {
        setPreview(null);
        onChange('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };
    return ((0,jsx_runtime.jsxs)("div", { className: "space-y-2", children: [(0,jsx_runtime.jsx)("span", { className: "block text-xs text-slate-400 mb-1", children: label }), preview ? ((0,jsx_runtime.jsxs)("div", { className: "relative rounded-lg overflow-hidden border border-slate-700 aspect-video bg-slate-900 group", children: [(0,jsx_runtime.jsx)("img", { src: preview, alt: "Preview", className: "w-full h-full object-contain" }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: handleRemove, className: "absolute top-2 right-2 bg-black/60 hover:bg-red-500 text-white p-1.5 rounded-lg transition-colors opacity-100 md:opacity-0 group-hover:opacity-100", title: "Remover foto", children: (0,jsx_runtime.jsx)(X, { size: 16 }) })] })) : ((0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-2", children: [(0,jsx_runtime.jsxs)("button", { type: "button", onClick: () => fileInputRef.current?.click(), className: "flex flex-col items-center justify-center py-6 border border-dashed border-slate-600 rounded-lg hover:border-blue-500 hover:bg-slate-800/50 transition-colors text-slate-400 hover:text-blue-400", children: [(0,jsx_runtime.jsx)(Camera, { size: 24, className: "mb-2" }), (0,jsx_runtime.jsx)("span", { className: "text-xs font-medium", children: "Tirar Foto" })] }), (0,jsx_runtime.jsxs)("button", { type: "button", onClick: () => {
                            if (fileInputRef.current) {
                                // Remove o atributo capture temporariamente para abrir a galeria
                                fileInputRef.current.removeAttribute('capture');
                                fileInputRef.current.click();
                                // Recoloca depois
                                setTimeout(() => fileInputRef.current?.setAttribute('capture', 'environment'), 500);
                            }
                        }, className: "flex flex-col items-center justify-center py-6 border border-dashed border-slate-600 rounded-lg hover:border-blue-500 hover:bg-slate-800/50 transition-colors text-slate-400 hover:text-blue-400", children: [(0,jsx_runtime.jsx)(image_Image, { size: 24, className: "mb-2" }), (0,jsx_runtime.jsx)("span", { className: "text-xs font-medium", children: "Galeria" })] })] })), (0,jsx_runtime.jsx)("input", { type: "file", accept: "image/*", capture: "environment", ref: fileInputRef, onChange: handleFileChange, className: "hidden" })] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/gestor/machine/[id]/page.tsx


'use client';





const intervalLabels = {
    hours: 'horas',
    km: 'km',
    days: 'dias',
    months: 'meses',
};
function GestorMachineDetailPage() {
    const router = useRouter();
    const params = useParams();
    const [machine, setMachine] = (0,react.useState)(null);
    const [loading, setLoading] = (0,react.useState)(true);
    const [qrData, setQrData] = (0,react.useState)(null);
    const [generatingQR, setGeneratingQR] = (0,react.useState)(false);
    const [userRole, setUserRole] = (0,react.useState)('');
    (0,react.useEffect)(() => {
        demoFetch('/api/auth/me').then(r => r.json()).then(d => setUserRole(d.role || ''));
    }, []);
    const [showEdit, setShowEdit] = (0,react.useState)(false);
    const [editForm, setEditForm] = (0,react.useState)(null);
    const [editError, setEditError] = (0,react.useState)('');
    const [editSaving, setEditSaving] = (0,react.useState)(false);
    const [periodicItems, setPeriodicItems] = (0,react.useState)([]);
    const [newPeriodic, setNewPeriodic] = (0,react.useState)({
        task: '',
        intervalType: 'hours',
        intervalValue: '',
    });
    const [horimetroReadings, setHorimetroReadings] = (0,react.useState)([]);
    const fetchMachine = () => {
        demoFetch(`/api/machines/${params.id}`)
            .then((res) => res.json())
            .then((data) => {
            setMachine(data);
            setLoading(false);
        });
    };
    (0,react.useEffect)(() => {
        fetchMachine();
        demoFetch(`/api/horimetro?machineId=${params.id}`)
            .then((r) => r.json())
            .then((data) => { if (Array.isArray(data))
            setHorimetroReadings(data); })
            .catch(() => { });
    }, [params.id]);
    const generateQR = async () => {
        setGeneratingQR(true);
        const res = await demoFetch(`/api/machines/${params.id}/qrcode`, { method: 'POST' });
        const data = await res.json();
        if (data.machineId) {
            const url = `${location.href.split('#')[0] + '#'}/operador/machine/${data.machineId}`;
            setQrData(url);
        }
        setGeneratingQR(false);
    };
    const downloadQR = () => {
        if (!qrData)
            return;
        __webpack_require__.e(/* import() */ 802).then(__webpack_require__.t.bind(__webpack_require__, 802, 19)).then((QRCode) => {
            QRCode.toDataURL(qrData, { width: 400, margin: 2 }).then((dataUrl) => {
                const link = document.createElement('a');
                link.download = `qr-${machine?.name || 'machine'}.png`;
                link.href = dataUrl;
                link.click();
            });
        });
    };
    const openEditModal = () => {
        setEditForm({
            name: machine.name,
            model: machine.model || '',
            serialNumber: machine.serialNumber || '',
            location: machine.location || '',
            sector: machine.sector || '',
            description: machine.description || '',
            photoUrl: machine.photoUrl || '',
            isActive: machine.isActive,
            assetType: machine.assetType || 'MAQUINA',
            customType: machine.customType || '',
        });
        setPeriodicItems((machine.periodicMaintenances || []).map((pm) => ({
            task: pm.task,
            intervalType: pm.intervalType,
            intervalValue: String(pm.intervalValue),
        })));
        setNewPeriodic({ task: '', intervalType: 'hours', intervalValue: '' });
        setShowEdit(true);
    };
    const addPeriodicItem = () => {
        if (!newPeriodic.task.trim() || !newPeriodic.intervalValue)
            return;
        setPeriodicItems([...periodicItems, { ...newPeriodic }]);
        setNewPeriodic({ task: '', intervalType: 'hours', intervalValue: '' });
    };
    const removePeriodicItem = (i) => {
        setPeriodicItems(periodicItems.filter((_, idx) => idx !== i));
    };
    const handleEdit = async (e) => {
        e.preventDefault();
        setEditSaving(true);
        setEditError('');
        try {
            let photoUrl = editForm.photoUrl;
            if (photoUrl && photoUrl.startsWith('data:')) {
                const blob = await (await demoFetch(photoUrl)).blob();
                const fd = new FormData();
                fd.append('file', blob, 'machine-photo.jpg');
                const uploadRes = await demoFetch('/api/upload', { method: 'POST', body: fd });
                if (uploadRes.ok) {
                    const { fileUrl } = await uploadRes.json();
                    photoUrl = fileUrl;
                }
            }
            const res = await demoFetch(`/api/machines/${params.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...editForm,
                    photoUrl,
                    periodicMaintenances: periodicItems.map((p) => ({
                        task: p.task,
                        intervalType: p.intervalType,
                        intervalValue: Number(p.intervalValue),
                    })),
                }),
            });
            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.error || 'Erro ao salvar alterações');
            }
            setShowEdit(false);
            fetchMachine();
        }
        catch (err) {
            setEditError(err.message);
        }
        finally {
            setEditSaving(false);
        }
    };
    if (loading) {
        return ((0,jsx_runtime.jsx)("div", { className: "flex items-center justify-center py-20", children: (0,jsx_runtime.jsx)("div", { className: "w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) }));
    }
    if (!machine) {
        return (0,jsx_runtime.jsx)("div", { className: "text-center py-20 text-slate-400", children: "M\u00E1quina n\u00E3o encontrada" });
    }
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsxs)("button", { onClick: () => router.back(), className: "flex items-center gap-2 text-slate-400 hover:text-white text-sm", children: [(0,jsx_runtime.jsx)(ArrowLeft, { size: 16 }), " Voltar"] }), showEdit && ((0,jsx_runtime.jsx)("div", { role: "dialog", "aria-modal": "true", "aria-label": "Editar m\u00E1quina", className: "fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4", children: (0,jsx_runtime.jsxs)("div", { className: "bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md animate-scale-in max-h-[90vh] overflow-y-auto", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-4", children: [(0,jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-white", children: "Editar M\u00E1quina" }), (0,jsx_runtime.jsx)("button", { onClick: () => setShowEdit(false), "aria-label": "Fechar", className: "text-slate-400 hover:text-white", children: (0,jsx_runtime.jsx)(X, { size: 20 }) })] }), (0,jsx_runtime.jsxs)("form", { onSubmit: handleEdit, className: "space-y-3", children: [editError && ((0,jsx_runtime.jsx)("div", { className: "bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-xs text-red-400", children: editError })), (0,jsx_runtime.jsx)(ImageUploader, { value: editForm.photoUrl, onChange: (base64) => setEditForm({ ...editForm, photoUrl: base64 }), label: "Foto da M\u00E1quina" }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [(0,jsx_runtime.jsxs)("select", { value: editForm.assetType, onChange: (e) => setEditForm({ ...editForm, assetType: e.target.value, customType: '' }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", children: [(0,jsx_runtime.jsx)("option", { value: "MAQUINA", children: "M\u00E1quina" }), (0,jsx_runtime.jsx)("option", { value: "VEICULO", children: "Ve\u00EDculo" }), (0,jsx_runtime.jsx)("option", { value: "PERSONALIZADO", children: "Personalizado" })] }), editForm.assetType === 'PERSONALIZADO' && ((0,jsx_runtime.jsx)("input", { placeholder: "Tipo personalizado *", required: true, value: editForm.customType, onChange: (e) => setEditForm({ ...editForm, customType: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }))] }), (0,jsx_runtime.jsx)("input", { required: true, placeholder: "Nome da m\u00E1quina *", value: editForm.name, onChange: (e) => setEditForm({ ...editForm, name: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }), (0,jsx_runtime.jsx)("input", { placeholder: "Modelo", value: editForm.model, onChange: (e) => setEditForm({ ...editForm, model: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }), (0,jsx_runtime.jsx)("input", { placeholder: "N\u00FAmero de S\u00E9rie", value: editForm.serialNumber, onChange: (e) => setEditForm({ ...editForm, serialNumber: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [(0,jsx_runtime.jsx)("input", { placeholder: "Localiza\u00E7\u00E3o", value: editForm.location, onChange: (e) => setEditForm({ ...editForm, location: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }), (0,jsx_runtime.jsx)("input", { placeholder: "Setor", value: editForm.sector, onChange: (e) => setEditForm({ ...editForm, sector: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" })] }), (0,jsx_runtime.jsx)("textarea", { placeholder: "Descri\u00E7\u00E3o", rows: 2, value: editForm.description, onChange: (e) => setEditForm({ ...editForm, description: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none" }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 py-2", children: [(0,jsx_runtime.jsx)("input", { type: "checkbox", id: "isActive", checked: editForm.isActive, onChange: (e) => setEditForm({ ...editForm, isActive: e.target.checked }), className: "w-4 h-4 bg-slate-800 border-slate-600 rounded" }), (0,jsx_runtime.jsx)("label", { htmlFor: "isActive", className: "text-sm text-slate-300", children: "M\u00E1quina Ativa" })] }), (0,jsx_runtime.jsxs)("div", { className: "border-t border-slate-700 pt-3", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs font-medium text-slate-300 mb-2", children: "Manuten\u00E7\u00F5es Peri\u00F3dicas" }), periodicItems.length > 0 && ((0,jsx_runtime.jsx)("div", { className: "space-y-1.5 mb-3", children: periodicItems.map((item, i) => ((0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between bg-slate-800 rounded-lg px-3 py-2", children: [(0,jsx_runtime.jsxs)("div", { className: "min-w-0", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-white truncate", children: item.task }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-500", children: ["A cada ", item.intervalValue, " ", intervalLabels[item.intervalType]] })] }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => removePeriodicItem(i), className: "text-slate-500 hover:text-red-400 ml-2 shrink-0", children: (0,jsx_runtime.jsx)(Trash2, { size: 14 }) })] }, i))) })), (0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/60 border border-slate-700 rounded-lg p-3 space-y-2", children: [(0,jsx_runtime.jsx)("input", { type: "text", placeholder: "Ex: Troca de \u00F3leo, Limpeza de filtros...", value: newPeriodic.task, onChange: (e) => setNewPeriodic({ ...newPeriodic, task: e.target.value }), className: "w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }), (0,jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [(0,jsx_runtime.jsx)("span", { className: "text-xs text-slate-400 self-center shrink-0", children: "A cada" }), (0,jsx_runtime.jsx)("input", { type: "number", min: "1", placeholder: "500", value: newPeriodic.intervalValue, onChange: (e) => setNewPeriodic({ ...newPeriodic, intervalValue: e.target.value }), className: "w-20 bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }), (0,jsx_runtime.jsxs)("select", { value: newPeriodic.intervalType, onChange: (e) => setNewPeriodic({ ...newPeriodic, intervalType: e.target.value }), className: "flex-1 bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", children: [(0,jsx_runtime.jsx)("option", { value: "hours", children: "Horas" }), (0,jsx_runtime.jsx)("option", { value: "km", children: "KM" }), (0,jsx_runtime.jsx)("option", { value: "days", children: "Dias" }), (0,jsx_runtime.jsx)("option", { value: "months", children: "Meses" })] }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: addPeriodicItem, disabled: !newPeriodic.task.trim() || !newPeriodic.intervalValue, className: "bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white text-xs px-3 py-2 rounded-lg shrink-0", children: (0,jsx_runtime.jsx)(Plus, { size: 14 }) })] })] })] }), (0,jsx_runtime.jsxs)("div", { className: "flex gap-2 pt-1", children: [(0,jsx_runtime.jsx)("button", { type: "submit", disabled: editSaving, className: "flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm py-2.5 rounded-lg", children: editSaving ? 'Salvando...' : 'Salvar Alterações' }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => setShowEdit(false), className: "px-4 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm py-2.5 rounded-lg", children: "Cancelar" })] })] })] }) })), (0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden", children: [machine.photoUrl && ((0,jsx_runtime.jsx)("img", { src: machine.photoUrl, alt: machine.name, className: "w-full h-48 object-cover" })), (0,jsx_runtime.jsxs)("div", { className: "p-6", children: [(0,jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-start justify-between gap-3 mb-4", children: [(0,jsx_runtime.jsxs)("div", { className: "min-w-0", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 flex-wrap", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: machine.name }), !machine.isActive && ((0,jsx_runtime.jsx)("span", { className: "text-xs bg-red-500/10 text-red-400 px-2 py-0.5 rounded", children: "Inativa" }))] }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: machine.model })] }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 shrink-0", children: [userRole === 'GESTOR' && ((0,jsx_runtime.jsxs)("button", { onClick: openEditModal, className: "bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs px-3 py-2 rounded-lg flex items-center gap-1.5 transition-colors", children: [(0,jsx_runtime.jsx)(Pen, { size: 14 }), "Editar"] })), (0,jsx_runtime.jsxs)("button", { onClick: generateQR, disabled: generatingQR, className: "bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs px-3 py-2 rounded-lg flex items-center gap-1.5", children: [(0,jsx_runtime.jsx)(QrCode, { size: 14 }), generatingQR ? 'Gerando...' : 'Gerar QR Code'] })] })] }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-4", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-sm", children: [(0,jsx_runtime.jsx)(Hash, { size: 14, className: "text-slate-500" }), (0,jsx_runtime.jsx)("span", { className: "text-slate-400", children: machine.serialNumber || '—' })] }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-sm", children: [(0,jsx_runtime.jsx)(MapPin, { size: 14, className: "text-slate-500" }), (0,jsx_runtime.jsx)("span", { className: "text-slate-400", children: machine.location || '—' })] }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-sm", children: [(0,jsx_runtime.jsx)(Tag, { size: 14, className: "text-slate-500" }), (0,jsx_runtime.jsx)("span", { className: "text-slate-400", children: machine.sector || '—' })] })] }), machine.description && ((0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-300 mt-4 pt-4 border-t border-slate-700/50", children: machine.description }))] })] }), machine.periodicMaintenances?.length > 0 && ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-3", children: [(0,jsx_runtime.jsx)(Clock, { size: 16, className: "text-blue-400" }), (0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-white", children: "Manuten\u00E7\u00F5es Peri\u00F3dicas" })] }), (0,jsx_runtime.jsx)("div", { className: "space-y-3", children: machine.periodicMaintenances.map((pm) => {
                            const lastReading = horimetroReadings[0];
                            const showProgress = (pm.intervalType === 'hours' || pm.intervalType === 'km') && lastReading;
                            const currentVal = lastReading ? Number(lastReading.value) : 0;
                            const progress = showProgress ? Math.min((currentVal % pm.intervalValue) / pm.intervalValue, 1) : null;
                            const pct = progress !== null ? Math.round(progress * 100) : null;
                            const barColor = pct == null ? '' : pct >= 100 ? 'bg-red-500' : pct >= 80 ? 'bg-yellow-500' : 'bg-green-500';
                            const textColor = pct == null ? '' : pct >= 100 ? 'text-red-400' : pct >= 80 ? 'text-yellow-400' : 'text-green-400';
                            return ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-900/50 rounded-lg px-4 py-3", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-1.5", children: [(0,jsx_runtime.jsx)("p", { className: "text-sm text-white", children: pm.task }), (0,jsx_runtime.jsxs)("span", { className: "text-xs text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded whitespace-nowrap ml-3", children: ["A cada ", pm.intervalValue, " ", intervalLabels[pm.intervalType]] })] }), pct !== null && ((0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsxs)("div", { className: "flex justify-between text-xs mb-1", children: [(0,jsx_runtime.jsxs)("span", { className: "text-slate-500", children: [currentVal % pm.intervalValue, " / ", pm.intervalValue, " ", intervalLabels[pm.intervalType]] }), (0,jsx_runtime.jsxs)("span", { className: textColor, children: [pct, "%"] })] }), (0,jsx_runtime.jsx)("div", { className: "h-1.5 bg-slate-700 rounded-full overflow-hidden", children: (0,jsx_runtime.jsx)("div", { className: `h-full ${barColor} rounded-full transition-all`, style: { width: `${pct}%` } }) })] }))] }, pm.id));
                        }) })] })), qrData && ((0,jsx_runtime.jsxs)("div", { className: "bg-white rounded-2xl p-8 text-center animate-scale-in", children: [(0,jsx_runtime.jsx)(QRCodeDisplay, { data: qrData }), (0,jsx_runtime.jsx)("p", { className: "text-gray-600 text-xs mt-3 break-all", children: qrData }), (0,jsx_runtime.jsxs)("button", { onClick: downloadQR, className: "mt-4 bg-gray-800 hover:bg-gray-900 text-white text-sm px-4 py-2 rounded-lg flex items-center gap-2 mx-auto", children: [(0,jsx_runtime.jsx)(Download, { size: 14 }), "Baixar PNG"] })] })), horimetroReadings.length > 0 && ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-3", children: [(0,jsx_runtime.jsx)(Clock, { size: 16, className: "text-green-400" }), (0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-white", children: "Leituras de Hor\u00EDmetro" }), (0,jsx_runtime.jsxs)("span", { className: "text-xs text-slate-500 ml-auto", children: ["\u00DAltima: ", horimetroReadings[0].value.toLocaleString('pt-BR')] })] }), (0,jsx_runtime.jsx)("div", { className: "space-y-1.5", children: horimetroReadings.slice(0, 5).map((r) => ((0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between bg-slate-900/50 rounded-lg px-3 py-2", children: [(0,jsx_runtime.jsx)("p", { className: "text-sm font-medium text-white", children: r.value.toLocaleString('pt-BR') }), (0,jsx_runtime.jsxs)("div", { className: "text-right", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: r.user?.name }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: new Date(r.readingDate).toLocaleDateString('pt-BR') })] })] }, r.id))) })] })), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-white mb-4", children: "Hist\u00F3rico de Manuten\u00E7\u00F5es" }), machine.requests?.length === 0 ? ((0,jsx_runtime.jsx)("div", { className: "text-center py-12 bg-slate-800/30 rounded-xl border border-slate-700/30", children: (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: "Nenhuma manuten\u00E7\u00E3o registrada" }) })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-3", children: machine.requests.map((req) => ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between mb-2", children: [(0,jsx_runtime.jsxs)("div", { className: "flex-1 min-w-0 mr-3", children: [(0,jsx_runtime.jsx)("p", { className: "text-sm text-white", children: req.description }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400 mt-1", children: ["Solicitado por ", req.requester?.name, req.assignee && (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, { children: [" \u2192 Executado por ", req.assignee.name] })] })] }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded-full border shrink-0 ${statusColors[req.status]}`, children: statusLabels[req.status] })] }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: formatDate(req.createdAt) }), req.completionNotes && ((0,jsx_runtime.jsx)("div", { className: "mt-2 bg-green-500/5 rounded-lg p-2", children: (0,jsx_runtime.jsxs)("p", { className: "text-xs text-green-400", children: ["Conclus\u00E3o: ", req.completionNotes] }) }))] }, req.id))) }))] })] }));
}
function QRCodeDisplay({ data }) {
    const [svg, setSvg] = (0,react.useState)('');
    (0,react.useEffect)(() => {
        __webpack_require__.e(/* import() */ 802).then(__webpack_require__.t.bind(__webpack_require__, 802, 19)).then((QRCode) => {
            QRCode.toString(data, { type: 'svg', width: 256, margin: 2 }).then(setSvg);
        });
    }, [data]);
    return (0,jsx_runtime.jsx)("div", { dangerouslySetInnerHTML: { __html: svg }, className: "inline-block" });
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/gestor/machines/page.tsx


'use client';





const page_intervalLabels = {
    hours: 'horas',
    km: 'km',
    days: 'dias',
    months: 'meses',
};
function GestorMachinesPage() {
    const router = useRouter();
    const [machines, setMachines] = (0,react.useState)([]);
    const [search, setSearch] = (0,react.useState)('');
    const [loading, setLoading] = (0,react.useState)(true);
    const [showCreate, setShowCreate] = (0,react.useState)(false);
    const [userRole, setUserRole] = (0,react.useState)('');
    (0,react.useEffect)(() => {
        demoFetch('/api/auth/me').then(r => r.json()).then(d => setUserRole(d.role || ''));
    }, []);
    const [createError, setCreateError] = (0,react.useState)('');
    const [createSaving, setCreateSaving] = (0,react.useState)(false);
    const [form, setForm] = (0,react.useState)({
        name: '',
        model: '',
        serialNumber: '',
        location: '',
        sector: '',
        description: '',
        photoUrl: '',
        assetType: 'MAQUINA',
        customType: '',
    });
    const [periodicItems, setPeriodicItems] = (0,react.useState)([]);
    const [newPeriodic, setNewPeriodic] = (0,react.useState)({
        task: '',
        intervalType: 'hours',
        intervalValue: '',
    });
    const fetchMachines = (invalidate = false) => {
        const url = search ? `/api/machines?search=${encodeURIComponent(search)}` : '/api/machines';
        if (invalidate)
            invalidateCache(url);
        cachedFetch(url, CACHE_TTL.DEFAULT)
            .then((data) => {
            setMachines(data);
            setLoading(false);
        });
    };
    (0,react.useEffect)(() => {
        fetchMachines();
    }, [search]);
    const addPeriodicItem = () => {
        if (!newPeriodic.task.trim() || !newPeriodic.intervalValue)
            return;
        setPeriodicItems([...periodicItems, { ...newPeriodic }]);
        setNewPeriodic({ task: '', intervalType: 'hours', intervalValue: '' });
    };
    const removePeriodicItem = (i) => {
        setPeriodicItems(periodicItems.filter((_, idx) => idx !== i));
    };
    const handleCreate = async (e) => {
        e.preventDefault();
        setCreateSaving(true);
        setCreateError('');
        try {
            let photoUrl = form.photoUrl;
            if (photoUrl && photoUrl.startsWith('data:')) {
                const blob = await (await demoFetch(photoUrl)).blob();
                const fd = new FormData();
                fd.append('file', blob, 'machine-photo.jpg');
                const uploadRes = await demoFetch('/api/upload', { method: 'POST', body: fd });
                if (uploadRes.ok) {
                    const { fileUrl } = await uploadRes.json();
                    photoUrl = fileUrl;
                }
            }
            const res = await demoFetch('/api/machines', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...form,
                    photoUrl,
                    periodicMaintenances: periodicItems.map((p) => ({
                        task: p.task,
                        intervalType: p.intervalType,
                        intervalValue: Number(p.intervalValue),
                    })),
                }),
            });
            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.error || 'Erro ao criar máquina');
            }
            setShowCreate(false);
            setForm({ name: '', model: '', serialNumber: '', location: '', sector: '', description: '', photoUrl: '', assetType: 'MAQUINA', customType: '' });
            setPeriodicItems([]);
            fetchMachines(true);
        }
        catch (err) {
            setCreateError(err.message);
        }
        finally {
            setCreateSaving(false);
        }
    };
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "M\u00E1quinas" }), userRole === 'GESTOR' && ((0,jsx_runtime.jsxs)("button", { onClick: () => setShowCreate(true), className: "bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg flex items-center gap-2", children: [(0,jsx_runtime.jsx)(Plus, { size: 16 }), "Nova M\u00E1quina"] }))] }), (0,jsx_runtime.jsxs)("div", { className: "relative", children: [(0,jsx_runtime.jsx)(Search, { size: 16, className: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" }), (0,jsx_runtime.jsx)("input", { type: "text", value: search, onChange: (e) => setSearch(e.target.value), placeholder: "Buscar por nome, modelo ou s\u00E9rie...", className: "w-full bg-slate-800 border border-slate-600 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" })] }), showCreate && ((0,jsx_runtime.jsx)("div", { role: "dialog", "aria-modal": "true", "aria-label": "Nova m\u00E1quina", className: "fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4", children: (0,jsx_runtime.jsxs)("div", { className: "bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md animate-scale-in max-h-[90vh] overflow-y-auto", children: [(0,jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-white mb-4", children: "Nova M\u00E1quina" }), (0,jsx_runtime.jsxs)("form", { onSubmit: handleCreate, className: "space-y-3", children: [createError && ((0,jsx_runtime.jsx)("div", { className: "bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-xs text-red-400", children: createError })), (0,jsx_runtime.jsx)(ImageUploader, { value: form.photoUrl, onChange: (base64) => setForm({ ...form, photoUrl: base64 }), label: "Foto da M\u00E1quina" }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [(0,jsx_runtime.jsxs)("select", { value: form.assetType, onChange: (e) => setForm({ ...form, assetType: e.target.value, customType: '' }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", children: [(0,jsx_runtime.jsx)("option", { value: "MAQUINA", children: "M\u00E1quina" }), (0,jsx_runtime.jsx)("option", { value: "VEICULO", children: "Ve\u00EDculo" }), (0,jsx_runtime.jsx)("option", { value: "PERSONALIZADO", children: "Personalizado" })] }), form.assetType === 'PERSONALIZADO' && ((0,jsx_runtime.jsx)("input", { placeholder: "Tipo personalizado *", required: true, value: form.customType, onChange: (e) => setForm({ ...form, customType: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }))] }), (0,jsx_runtime.jsx)("input", { required: true, placeholder: "Nome da m\u00E1quina *", value: form.name, onChange: (e) => setForm({ ...form, name: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }), (0,jsx_runtime.jsx)("input", { placeholder: "Modelo", value: form.model, onChange: (e) => setForm({ ...form, model: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }), (0,jsx_runtime.jsx)("input", { placeholder: "N\u00FAmero de S\u00E9rie", value: form.serialNumber, onChange: (e) => setForm({ ...form, serialNumber: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [(0,jsx_runtime.jsx)("input", { placeholder: "Localiza\u00E7\u00E3o", value: form.location, onChange: (e) => setForm({ ...form, location: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }), (0,jsx_runtime.jsx)("input", { placeholder: "Setor", value: form.sector, onChange: (e) => setForm({ ...form, sector: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" })] }), (0,jsx_runtime.jsx)("textarea", { placeholder: "Descri\u00E7\u00E3o", rows: 2, value: form.description, onChange: (e) => setForm({ ...form, description: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none" }), (0,jsx_runtime.jsxs)("div", { className: "border-t border-slate-700 pt-3", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs font-medium text-slate-300 mb-2", children: "Manuten\u00E7\u00F5es Peri\u00F3dicas" }), periodicItems.length > 0 && ((0,jsx_runtime.jsx)("div", { className: "space-y-1.5 mb-3", children: periodicItems.map((item, i) => ((0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between bg-slate-800 rounded-lg px-3 py-2", children: [(0,jsx_runtime.jsxs)("div", { className: "min-w-0", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-white truncate", children: item.task }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-500", children: ["A cada ", item.intervalValue, " ", page_intervalLabels[item.intervalType]] })] }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => removePeriodicItem(i), className: "text-slate-500 hover:text-red-400 ml-2 shrink-0", children: (0,jsx_runtime.jsx)(Trash2, { size: 14 }) })] }, i))) })), (0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/60 border border-slate-700 rounded-lg p-3 space-y-2", children: [(0,jsx_runtime.jsx)("input", { type: "text", placeholder: "Ex: Troca de \u00F3leo, Limpeza de filtros...", value: newPeriodic.task, onChange: (e) => setNewPeriodic({ ...newPeriodic, task: e.target.value }), className: "w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }), (0,jsx_runtime.jsxs)("div", { className: "flex flex-wrap gap-2 items-center", children: [(0,jsx_runtime.jsx)("span", { className: "text-xs text-slate-400 self-center shrink-0", children: "A cada" }), (0,jsx_runtime.jsx)("input", { type: "number", min: "1", placeholder: "500", value: newPeriodic.intervalValue, onChange: (e) => setNewPeriodic({ ...newPeriodic, intervalValue: e.target.value }), className: "w-20 bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" }), (0,jsx_runtime.jsxs)("select", { value: newPeriodic.intervalType, onChange: (e) => setNewPeriodic({ ...newPeriodic, intervalType: e.target.value }), className: "flex-1 min-w-[90px] bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", children: [(0,jsx_runtime.jsx)("option", { value: "hours", children: "Horas" }), (0,jsx_runtime.jsx)("option", { value: "km", children: "KM" }), (0,jsx_runtime.jsx)("option", { value: "days", children: "Dias" }), (0,jsx_runtime.jsx)("option", { value: "months", children: "Meses" })] }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: addPeriodicItem, disabled: !newPeriodic.task.trim() || !newPeriodic.intervalValue, className: "bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white text-xs px-3 py-2 rounded-lg shrink-0", children: (0,jsx_runtime.jsx)(Plus, { size: 14 }) })] })] })] }), (0,jsx_runtime.jsxs)("div", { className: "flex gap-2 pt-1", children: [(0,jsx_runtime.jsx)("button", { type: "submit", disabled: createSaving, className: "flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm py-2.5 rounded-lg", children: createSaving ? 'Criando...' : 'Criar Máquina' }), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => { setShowCreate(false); setPeriodicItems([]); }, className: "px-4 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm py-2.5 rounded-lg", children: "Cancelar" })] })] })] }) })), loading ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-10", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : machines.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-16", children: [(0,jsx_runtime.jsx)(Cpu, { className: "w-12 h-12 text-slate-600 mx-auto mb-3" }), (0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "Nenhuma m\u00E1quina cadastrada" })] })) : ((0,jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 stagger", children: machines.map((m) => ((0,jsx_runtime.jsxs)("div", { role: "button", tabIndex: 0, onClick: () => router.push(`/gestor/machine/${m.id}`), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ')
                        router.push(`/gestor/machine/${m.id}`); }, className: "bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden cursor-pointer hover:border-slate-600 transition-colors animate-fade-in", children: [m.photoUrl ? ((0,jsx_runtime.jsx)("img", { src: m.photoUrl, alt: m.name, className: "w-full h-32 object-cover" })) : ((0,jsx_runtime.jsx)("div", { className: "w-full h-32 bg-slate-800 flex items-center justify-center", children: (0,jsx_runtime.jsx)(Cpu, { size: 32, className: "text-slate-600" }) })), (0,jsx_runtime.jsxs)("div", { className: "p-4", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between mb-1", children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-white truncate", children: m.name }), m._count?.requests > 0 && ((0,jsx_runtime.jsxs)("span", { className: "text-xs bg-orange-500/10 text-orange-400 px-1.5 py-0.5 rounded shrink-0 ml-2", children: [m._count.requests, " ativa", m._count.requests > 1 ? 's' : ''] }))] }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: m.model || 'Sem modelo' }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mt-2 text-xs text-slate-500", children: [m.sector && ((0,jsx_runtime.jsxs)("span", { className: "flex items-center gap-1", children: [(0,jsx_runtime.jsx)(Tag, { size: 10 }), " ", m.sector] })), m.location && ((0,jsx_runtime.jsxs)("span", { className: "flex items-center gap-1", children: [(0,jsx_runtime.jsx)(MapPin, { size: 10 }), " ", m.location] }))] }), m.periodicMaintenances?.length > 0 && ((0,jsx_runtime.jsxs)("p", { className: "text-xs text-blue-400/70 mt-2", children: [m.periodicMaintenances.length, " manuten\u00E7\u00E3o peri\u00F3dica", m.periodicMaintenances.length > 1 ? 's' : ''] }))] })] }, m.id))) }))] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/gestor/notifications/page.tsx


'use client';




function GestorNotificationsPage() {
    const router = useRouter();
    const [notifications, setNotifications] = (0,react.useState)([]);
    const [loading, setLoading] = (0,react.useState)(true);
    const fetchNotifications = () => {
        demoFetch('/api/notifications')
            .then((res) => res.json())
            .then((data) => {
            setNotifications(data.notifications || []);
            setLoading(false);
        });
    };
    (0,react.useEffect)(() => { fetchNotifications(); }, []);
    const handleClick = async (n) => {
        if (!n.isRead) {
            await demoFetch(`/api/notifications/${n.id}/read`, { method: 'POST' });
        }
        // Use the saved link; convert any mecanico/operador paths to gestor equivalent
        const link = n.link || '/gestor/pending';
        if (link.startsWith('/gestor/') || link.startsWith('/supervisor/') || link.startsWith('/mecanico/')) {
            router.push(link);
        }
        else {
            router.push('/gestor/pending');
        }
    };
    const markAllAsRead = async () => {
        await demoFetch('/api/notifications/read-all', { method: 'POST' });
        fetchNotifications();
    };
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Notifica\u00E7\u00F5es" }), (0,jsx_runtime.jsx)("button", { onClick: markAllAsRead, className: "text-xs text-blue-400 hover:text-blue-300", children: "Marcar todas como lidas" })] }), loading ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-10", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : notifications.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-16", children: [(0,jsx_runtime.jsx)(Bell, { className: "w-12 h-12 text-slate-600 mx-auto mb-3" }), (0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "Nenhuma notifica\u00E7\u00E3o" })] })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-2 stagger", children: notifications.map((n) => ((0,jsx_runtime.jsx)("div", { onClick: () => handleClick(n), className: `p-4 rounded-xl border transition-all cursor-pointer hover:border-blue-500/40 hover:bg-slate-800/80 ${n.isRead
                        ? 'bg-slate-800/30 border-slate-700/30'
                        : 'bg-slate-800/60 border-blue-500/20'}`, children: (0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between", children: [(0,jsx_runtime.jsxs)("div", { className: "flex-1", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [!n.isRead && ((0,jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" })), (0,jsx_runtime.jsx)("h4", { className: "text-sm font-medium text-white", children: n.title })] }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 mt-1", children: n.message }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mt-2", children: formatDate(n.createdAt) })] }), (0,jsx_runtime.jsx)("span", { className: "text-xs text-blue-400 ml-4 mt-0.5 whitespace-nowrap", children: "Ver solicita\u00E7\u00F5es \u2192" })] }) }, n.id))) }))] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/gestor/page.tsx
'use client';






function GestorDashboard() {
    const router = useRouter();
    const [stats, setStats] = (0,react.useState)({
        totalMachines: 0,
        totalUsers: 0,
        pending: 0,
        inProgress: 0,
        approved: 0,
        completed: 0,
        negated: 0,
        total: 0,
        recentRequests: [],
    });
    const [loading, setLoading] = (0,react.useState)(true);
    (0,react.useEffect)(() => {
        Promise.all([
            cachedFetch('/api/machines', CACHE_TTL.DEFAULT),
            cachedFetch('/api/users', CACHE_TTL.DEFAULT),
            cachedFetch('/api/requests', CACHE_TTL.SHORT),
        ]).then(([machines, users, requests]) => {
            setStats({
                totalMachines: Array.isArray(machines) ? machines.length : 0,
                totalUsers: Array.isArray(users) ? users.length : 0,
                pending: requests.filter((r) => r.status === 'PENDENTE').length,
                inProgress: requests.filter((r) => r.status === 'EM_ANDAMENTO').length,
                approved: requests.filter((r) => r.status === 'APROVADA').length,
                completed: requests.filter((r) => r.status === 'CONCLUIDA').length,
                negated: requests.filter((r) => r.status === 'NEGADA').length,
                total: requests.length,
                recentRequests: requests.slice(0, 8),
            });
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);
    if (loading) {
        return ((0,jsx_runtime.jsx)("div", { className: "flex items-center justify-center py-20", children: (0,jsx_runtime.jsx)("div", { className: "w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) }));
    }
    return ((0,jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Dashboard Geral" }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3 stagger", children: [(0,jsx_runtime.jsx)(gestor_page_StatCard, { icon: Cpu, label: "M\u00E1quinas", value: stats.totalMachines, color: "text-blue-400", bg: "bg-blue-500/10", onClick: () => router.push('/gestor/machines') }), (0,jsx_runtime.jsx)(gestor_page_StatCard, { icon: Users, label: "Usu\u00E1rios", value: stats.totalUsers, color: "text-purple-400", bg: "bg-purple-500/10", onClick: () => router.push('/gestor/users') }), (0,jsx_runtime.jsx)(gestor_page_StatCard, { icon: TriangleAlert, label: "Pendentes", value: stats.pending, color: "text-yellow-400", bg: "bg-yellow-500/10", onClick: () => router.push('/gestor/pending') }), (0,jsx_runtime.jsx)(gestor_page_StatCard, { icon: Clock, label: "Em Andamento", value: stats.inProgress, color: "text-orange-400", bg: "bg-orange-500/10" })] }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [(0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-center", children: [(0,jsx_runtime.jsx)("p", { className: "text-2xl font-bold text-blue-400", children: stats.approved }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: "Aprovadas" })] }), (0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-center", children: [(0,jsx_runtime.jsx)("p", { className: "text-2xl font-bold text-green-400", children: stats.completed }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: "Conclu\u00EDdas" })] }), (0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-center", children: [(0,jsx_runtime.jsx)("p", { className: "text-2xl font-bold text-red-400", children: stats.negated }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: "Negadas" })] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-3", children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-slate-300", children: "Solicita\u00E7\u00F5es Recentes" }), (0,jsx_runtime.jsx)("button", { onClick: () => router.push('/gestor/pending'), className: "text-xs text-blue-400 hover:text-blue-300", children: "Ver todas \u2192" })] }), stats.recentRequests.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-10 bg-slate-800/30 rounded-xl border border-slate-700/30", children: [(0,jsx_runtime.jsx)(ClipboardList, { className: "w-8 h-8 text-slate-600 mx-auto mb-2" }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: "Nenhuma solicita\u00E7\u00E3o" })] })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-2", children: stats.recentRequests.map((req) => ((0,jsx_runtime.jsxs)("div", { role: "button", tabIndex: 0, onClick: () => router.push(`/gestor/pending?tab=${req.status}`), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ')
                                router.push(`/gestor/pending?tab=${req.status}`); }, className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 flex items-center justify-between cursor-pointer hover:border-slate-500 transition-colors", children: [(0,jsx_runtime.jsxs)("div", { className: "flex-1 min-w-0 mr-3", children: [(0,jsx_runtime.jsx)("p", { className: "text-sm text-white truncate", children: req.machine.name }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400 truncate", children: [req.requester.name, " \u00B7 ", formatDate(req.createdAt)] })] }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded-full border whitespace-nowrap ${statusColors[req.status]}`, children: statusLabels[req.status] })] }, req.id))) }))] })] }));
}
function gestor_page_StatCard({ icon: Icon, label, value, color, bg, onClick }) {
    return ((0,jsx_runtime.jsxs)("button", { onClick: onClick, className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-left hover:border-slate-600 transition-colors w-full animate-fade-in", children: [(0,jsx_runtime.jsx)("div", { className: `w-8 h-8 rounded-lg ${bg} flex items-center justify-center mb-2`, children: (0,jsx_runtime.jsx)(Icon, { size: 16, className: color }) }), (0,jsx_runtime.jsx)("p", { className: "text-2xl font-bold text-white", children: value }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: label })] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/gestor/pending/page.tsx


'use client';






const EDITABLE_STATUSES = ['PENDENTE', 'APROVADA', 'EM_ANDAMENTO'];
const STATUS_TABS = ['PENDENTE', 'APROVADA', 'EM_ANDAMENTO', 'CONCLUIDA', 'NEGADA'];
function GestorPendingPage() {
    const searchParams = useSearchParams();
    const [requests, setRequests] = (0,react.useState)([]);
    const [mechanics, setMechanics] = (0,react.useState)([]);
    const [loading, setLoading] = (0,react.useState)(true);
    const tabParam = searchParams.get('tab');
    // filter='' means "all"; specific status string means filtered
    const [filter, setFilter] = (0,react.useState)(tabParam && STATUS_TABS.includes(tabParam) ? tabParam : '');
    const [actionLoading, setActionLoading] = (0,react.useState)(null);
    // Approve/reject
    const [rejectModal, setRejectModal] = (0,react.useState)(null);
    const [rejectReason, setRejectReason] = (0,react.useState)('');
    const [assignModal, setAssignModal] = (0,react.useState)(null);
    const [selectedMechanic, setSelectedMechanic] = (0,react.useState)('');
    // Edit modal
    const [editModal, setEditModal] = (0,react.useState)(null);
    const [editMechanic, setEditMechanic] = (0,react.useState)('');
    const [editNotes, setEditNotes] = (0,react.useState)('');
    const [editSaving, setEditSaving] = (0,react.useState)(false);
    const [lightbox, setLightbox] = (0,react.useState)(null);
    const fetchData = () => {
        const statusParam = filter ? `?status=${filter}` : '';
        Promise.all([
            demoFetch(`/api/requests${statusParam}`).then((r) => r.json()),
            demoFetch('/api/users?role=MECANICO').then((r) => r.json()),
        ]).then(([reqs, mechs]) => {
            setRequests(Array.isArray(reqs) ? reqs : []);
            setMechanics(Array.isArray(mechs) ? mechs : []);
            setLoading(false);
        });
    };
    (0,react.useEffect)(() => {
        setLoading(true);
        fetchData();
    }, [filter]);
    const handleApprove = async (requestId, assignTo, useQueue) => {
        setActionLoading(requestId);
        await demoFetch(`/api/requests/${requestId}/approve`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ assignTo, useQueue }),
        });
        window.dispatchEvent(new CustomEvent('notification-refresh'));
        invalidateCachePrefix('/api/requests');
        fetchData();
        setActionLoading(null);
        setAssignModal(null);
    };
    const handleReject = async (requestId) => {
        setActionLoading(requestId);
        await demoFetch(`/api/requests/${requestId}/reject`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reason: rejectReason }),
        });
        window.dispatchEvent(new CustomEvent('notification-refresh'));
        invalidateCachePrefix('/api/requests');
        fetchData();
        setActionLoading(null);
        setRejectModal(null);
        setRejectReason('');
    };
    const openEdit = (req) => {
        setEditModal(req);
        setEditMechanic(req.assignedTo || '');
        setEditNotes(req.adminNotes || '');
    };
    const handleEdit = async () => {
        if (!editModal)
            return;
        setEditSaving(true);
        await demoFetch(`/api/requests/${editModal.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                assignedTo: editMechanic || null,
                adminNotes: editNotes || null,
            }),
        });
        setEditSaving(false);
        setEditModal(null);
        invalidateCachePrefix('/api/requests');
        fetchData();
    };
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-6 animate-fade-in", children: [lightbox && ((0,jsx_runtime.jsx)(MediaLightbox, { items: lightbox.items, initialIndex: lightbox.index, onClose: () => setLightbox(null) })), editModal && ((0,jsx_runtime.jsx)("div", { role: "dialog", "aria-modal": "true", "aria-label": "Editar chamado", className: "fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4", children: (0,jsx_runtime.jsxs)("div", { className: "bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md animate-scale-in", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-4", children: [(0,jsx_runtime.jsx)("h3", { className: "text-base font-bold text-white", children: "Editar Chamado" }), (0,jsx_runtime.jsx)("button", { onClick: () => setEditModal(null), "aria-label": "Fechar", className: "text-slate-400 hover:text-white", children: (0,jsx_runtime.jsx)(X, { size: 20 }) })] }), (0,jsx_runtime.jsxs)("div", { className: "mb-4 p-3 bg-slate-800 rounded-lg", children: [(0,jsx_runtime.jsx)("p", { className: "text-sm text-white", children: editModal.machine?.name }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 mt-0.5 line-clamp-2", children: editModal.description })] }), (0,jsx_runtime.jsxs)("div", { className: "space-y-4", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1.5", children: "Mec\u00E2nico Respons\u00E1vel" }), (0,jsx_runtime.jsxs)("select", { value: editMechanic, onChange: (e) => setEditMechanic(e.target.value), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", children: [(0,jsx_runtime.jsx)("option", { value: "", children: "Nenhum (sem atribui\u00E7\u00E3o)" }), mechanics.filter((m) => m.isActive).map((m) => ((0,jsx_runtime.jsxs)("option", { value: m.id, children: [m.name, " (", m._count?.assignedTasks || 0, " tarefas)", m.competencies?.length > 0 ? ` — ${m.competencies.join(', ')}` : ''] }, m.id)))] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1.5", children: "Observa\u00E7\u00F5es do Gestor" }), (0,jsx_runtime.jsx)("textarea", { rows: 3, value: editNotes, onChange: (e) => setEditNotes(e.target.value), placeholder: "Adicione instru\u00E7\u00F5es ou coment\u00E1rios para o mec\u00E2nico...", className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none" })] }), (0,jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [(0,jsx_runtime.jsx)("button", { onClick: handleEdit, disabled: editSaving, className: "flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm py-2.5 rounded-lg", children: editSaving ? 'Salvando...' : 'Salvar Alterações' }), (0,jsx_runtime.jsx)("button", { onClick: () => setEditModal(null), className: "px-4 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm py-2.5 rounded-lg", children: "Cancelar" })] })] })] }) })), (0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Solicita\u00E7\u00F5es" }), (0,jsx_runtime.jsx)("div", { className: "flex gap-2 overflow-x-auto pb-1", children: [
                    { value: '', label: 'Todas' },
                    { value: 'PENDENTE', label: 'Pendentes' },
                    { value: 'APROVADA', label: 'Aprovadas' },
                    { value: 'EM_ANDAMENTO', label: 'Em Andamento' },
                    { value: 'CONCLUIDA', label: 'Concluídas' },
                    { value: 'NEGADA', label: 'Negadas' },
                ].map(({ value, label }) => ((0,jsx_runtime.jsx)("button", { onClick: () => setFilter(value), className: `px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${filter === value
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-600'}`, children: label }, value))) }), loading ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-10", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : requests.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-16", children: [(0,jsx_runtime.jsx)(CircleCheckBig, { className: "w-12 h-12 text-slate-600 mx-auto mb-3" }), (0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "Nenhuma solicita\u00E7\u00E3o encontrada" })] })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-4 stagger", children: requests.map((req) => ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 animate-fade-in", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between mb-3", children: [(0,jsx_runtime.jsxs)("div", { className: "min-w-0 flex-1 mr-3", children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-white", children: req.machine.name }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400", children: [req.machine.sector, " \u00B7 Solicitado por ", req.requester.name] }), req.assignee && ((0,jsx_runtime.jsxs)("p", { className: "text-xs text-blue-400 mt-0.5", children: ["Mec\u00E2nico: ", req.assignee.name] }))] }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 shrink-0", children: [(0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded ${urgencyColors[req.urgency]}`, children: urgencyLabels[req.urgency] }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded-full border ${statusColors[req.status]}`, children: statusLabels[req.status] })] })] }), (0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-300 mb-3", children: req.description }), req.adminNotes && ((0,jsx_runtime.jsx)("div", { className: "bg-blue-500/5 border border-blue-500/15 rounded-lg p-2 mb-3", children: (0,jsx_runtime.jsxs)("p", { className: "text-xs text-blue-400", children: [(0,jsx_runtime.jsx)("strong", { children: "Obs. gestor:" }), " ", req.adminNotes] }) })), req.horimetro != null && ((0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400 mb-3", children: ["Hor\u00EDmetro: ", (0,jsx_runtime.jsxs)("span", { className: "text-white", children: [req.horimetro, " h"] })] })), req.media?.length > 0 && ((0,jsx_runtime.jsx)("div", { className: "grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 mb-4", children: req.media.map((m, i) => ((0,jsx_runtime.jsx)("button", { onClick: () => setLightbox({ items: req.media, index: i }), "aria-label": m.type === 'VIDEO' ? `Vídeo ${i + 1}` : `Foto ${i + 1}`, className: "aspect-square rounded-lg overflow-hidden border border-slate-700 hover:border-blue-500 transition-colors", children: m.type === 'VIDEO' ? ((0,jsx_runtime.jsx)("video", { src: m.fileUrl, className: "w-full h-full object-cover", preload: "none" })) : ((0,jsx_runtime.jsx)("img", { src: m.fileUrl, alt: `Foto ${i + 1} da ocorrência`, className: "w-full h-full object-cover" })) }, i))) })), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mb-4", children: formatDate(req.createdAt) }), req.status === 'PENDENTE' ? (assignModal === req.id ? ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-900 rounded-lg p-4 space-y-3", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-300 font-medium", children: "Designar Mec\u00E2nico" }), (0,jsx_runtime.jsxs)("select", { value: selectedMechanic, onChange: (e) => setSelectedMechanic(e.target.value), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", children: [(0,jsx_runtime.jsx)("option", { value: "", children: "Selecione um mec\u00E2nico" }), mechanics.filter((m) => m.isActive).map((m) => ((0,jsx_runtime.jsxs)("option", { value: m.id, children: [m.name, " (", m._count?.assignedTasks || 0, " tarefas)", m.competencies?.length > 0 ? ` — ${m.competencies.join(', ')}` : ''] }, m.id)))] }), (0,jsx_runtime.jsxs)("div", { className: "flex flex-wrap gap-2", children: [(0,jsx_runtime.jsx)("button", { onClick: () => handleApprove(req.id, selectedMechanic), disabled: !selectedMechanic || actionLoading === req.id, className: "flex-1 min-w-[80px] bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs py-2 rounded-lg", children: "Designar" }), (0,jsx_runtime.jsx)("button", { onClick: () => handleApprove(req.id, undefined, true), disabled: actionLoading === req.id, className: "flex-1 min-w-[80px] bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs py-2 rounded-lg", children: "Fila Autom\u00E1tica" }), (0,jsx_runtime.jsx)("button", { onClick: () => setAssignModal(null), className: "w-full sm:w-auto px-3 bg-slate-700 text-slate-300 text-xs py-2 rounded-lg", children: "Cancelar" })] })] })) : rejectModal === req.id ? ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-900 rounded-lg p-4 space-y-3", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-300 font-medium", children: "Motivo da Rejei\u00E7\u00E3o" }), (0,jsx_runtime.jsx)("textarea", { rows: 2, value: rejectReason, onChange: (e) => setRejectReason(e.target.value), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 resize-none", placeholder: "Descreva o motivo..." }), (0,jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [(0,jsx_runtime.jsx)("button", { onClick: () => handleReject(req.id), disabled: actionLoading === req.id, className: "flex-1 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs py-2 rounded-lg", children: "Confirmar Rejei\u00E7\u00E3o" }), (0,jsx_runtime.jsx)("button", { onClick: () => { setRejectModal(null); setRejectReason(''); }, className: "px-3 bg-slate-700 text-slate-300 text-xs py-2 rounded-lg", children: "Cancelar" })] })] })) : ((0,jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [(0,jsx_runtime.jsxs)("button", { onClick: () => setAssignModal(req.id), disabled: actionLoading === req.id, className: "flex-1 bg-green-600/80 hover:bg-green-600 disabled:opacity-50 text-white text-xs py-2.5 rounded-lg flex items-center justify-center gap-1.5", children: [(0,jsx_runtime.jsx)(CircleCheckBig, { size: 14 }), "Aprovar"] }), (0,jsx_runtime.jsxs)("button", { onClick: () => setRejectModal(req.id), disabled: actionLoading === req.id, className: "flex-1 bg-red-600/80 hover:bg-red-600 disabled:opacity-50 text-white text-xs py-2.5 rounded-lg flex items-center justify-center gap-1.5", children: [(0,jsx_runtime.jsx)(CircleX, { size: 14 }), "Negar"] }), (0,jsx_runtime.jsxs)("button", { onClick: () => openEdit(req), className: "px-3 bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs py-2.5 rounded-lg flex items-center gap-1.5", children: [(0,jsx_runtime.jsx)(Pen, { size: 13 }), "Editar"] })] }))) : EDITABLE_STATUSES.includes(req.status) ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-end", children: (0,jsx_runtime.jsxs)("button", { onClick: () => openEdit(req), className: "bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs px-3 py-2 rounded-lg flex items-center gap-1.5", children: [(0,jsx_runtime.jsx)(Pen, { size: 13 }), "Editar"] }) })) : null, req.rejectionReason && ((0,jsx_runtime.jsx)("div", { className: "mt-3 bg-red-500/5 border border-red-500/10 rounded-lg p-2", children: (0,jsx_runtime.jsxs)("p", { className: "text-xs text-red-400", children: [(0,jsx_runtime.jsx)("strong", { children: "Motivo da nega\u00E7\u00E3o:" }), " ", req.rejectionReason] }) }))] }, req.id))) }))] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/gestor/qrcodes/page.tsx


'use client';


function QRCodesPage() {
    const [machines, setMachines] = (0,react.useState)([]);
    const [loading, setLoading] = (0,react.useState)(true);
    (0,react.useEffect)(() => {
        demoFetch('/api/machines')
            .then((res) => res.json())
            .then((data) => {
            setMachines(data);
            setLoading(false);
        });
    }, []);
    const generateAllQRs = async () => {
        await Promise.all(machines.map((m) => demoFetch(`/api/machines/${m.id}/qrcode`, { method: 'POST' })));
        setMachines(await demoFetch('/api/machines').then(res => res.json()));
    };
    const downloadQR = (machineName, machineId) => {
        const url = `${location.href.split('#')[0] + '#'}/operador/machine/${machineId}`;
        __webpack_require__.e(/* import() */ 802).then(__webpack_require__.t.bind(__webpack_require__, 802, 19)).then((QRCode) => {
            QRCode.toDataURL(url, { width: 400, margin: 2 }).then((dataUrl) => {
                const link = document.createElement('a');
                link.download = `qr-${machineName}.png`;
                link.href = dataUrl;
                link.click();
            });
        });
    };
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "QR Codes" }), (0,jsx_runtime.jsxs)("button", { onClick: generateAllQRs, className: "bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg flex items-center gap-2", children: [(0,jsx_runtime.jsx)(QrCode, { size: 16 }), "Gerar Todos"] })] }), loading ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-10", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : machines.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-16", children: [(0,jsx_runtime.jsx)(QrCode, { className: "w-12 h-12 text-slate-600 mx-auto mb-3" }), (0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "Cadastre m\u00E1quinas primeiro para gerar QR Codes" })] })) : ((0,jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger", children: machines.map((m) => ((0,jsx_runtime.jsxs)("div", { className: "bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-center animate-fade-in", children: [(0,jsx_runtime.jsx)("div", { className: "bg-white rounded-lg p-4 mb-3 inline-block", children: (0,jsx_runtime.jsx)(MiniQR, { machineId: m.id }) }), (0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-white", children: m.name }), (0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-400", children: [m.model, " ", m.sector ? `· ${m.sector}` : ''] }), (0,jsx_runtime.jsxs)("button", { onClick: () => downloadQR(m.name, m.id), className: "mt-3 bg-slate-700 hover:bg-slate-600 text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 mx-auto", children: [(0,jsx_runtime.jsx)(Download, { size: 12 }), "Baixar PNG"] })] }, m.id))) }))] }));
}
// ==================== MINI QR CODE COMPONENT ====================
function MiniQR({ machineId }) {
    const [svg, setSvg] = (0,react.useState)('');
    const url = `${location.href.split('#')[0] + '#'}/operador/machine/${machineId}`;
    (0,react.useEffect)(() => {
        __webpack_require__.e(/* import() */ 802).then(__webpack_require__.t.bind(__webpack_require__, 802, 19)).then((QRCode) => {
            QRCode.toString(url, { type: 'svg', width: 128, margin: 1 }).then(setSvg);
        });
    }, [url]);
    return ((0,jsx_runtime.jsx)("div", { dangerouslySetInnerHTML: { __html: svg }, className: "inline-block" }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/file-down.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const file_down_iconNode = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ["path", { d: "M12 18v-6", key: "17g6i2" }],
  ["path", { d: "m9 15 3 3 3-3", key: "1npd3o" }]
];
const FileDown = createLucideIcon("file-down", file_down_iconNode);


//# sourceMappingURL=file-down.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/printer.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const printer_iconNode = [
  [
    "path",
    {
      d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
      key: "143wyd"
    }
  ],
  ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
  ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
];
const Printer = createLucideIcon("printer", printer_iconNode);


//# sourceMappingURL=printer.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/funnel.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const funnel_iconNode = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", funnel_iconNode);


//# sourceMappingURL=funnel.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/gestor/report/page.tsx
'use client';





const statusOrder = ['PENDENTE', 'APROVADA', 'EM_ANDAMENTO', 'CONCLUIDA', 'NEGADA'];
function formatCurrency(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
function DetailModal({ request, onClose }) {
    const printModal = () => {
        document.body.classList.add('modal-print');
        setTimeout(() => {
            window.print();
            document.body.classList.remove('modal-print');
        }, 80);
    };
    const horimetroDisplay = request.horimetro != null
        ? `${request.horimetro} h`
        : request.horimetroInicial != null
            ? `${request.horimetroInicial} h → ${request.horimetroFinal} h`
            : null;
    return ((0,jsx_runtime.jsx)("div", { role: "dialog", "aria-modal": "true", "aria-label": "Detalhes da manuten\u00E7\u00E3o", className: "fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 no-print", onClick: onClose, children: (0,jsx_runtime.jsxs)("div", { className: "bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto", onClick: (e) => e.stopPropagation(), children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between p-5 border-b border-slate-700", children: [(0,jsx_runtime.jsx)("h3", { className: "font-bold text-white", children: "Detalhes da Manuten\u00E7\u00E3o" }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [(0,jsx_runtime.jsxs)("button", { onClick: printModal, className: "flex items-center gap-1.5 text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg transition-colors", children: [(0,jsx_runtime.jsx)(FileDown, { size: 14 }), "Gerar PDF"] }), (0,jsx_runtime.jsx)("button", { onClick: onClose, "aria-label": "Fechar", className: "text-slate-400 hover:text-white p-1", children: (0,jsx_runtime.jsx)(X, { size: 18 }) })] })] }), (0,jsx_runtime.jsxs)("div", { id: "modal-print-area", className: "p-5 space-y-4", children: [(0,jsx_runtime.jsxs)("div", { className: "hidden print:block mb-4 pb-4 border-b border-gray-300", children: [(0,jsx_runtime.jsx)("h1", { className: "text-xl font-bold", children: "Ordem de Servi\u00E7o" }), (0,jsx_runtime.jsxs)("p", { className: "text-sm text-gray-500", children: ["Gerado em ", new Date().toLocaleString('pt-BR')] })] }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [(0,jsx_runtime.jsx)("span", { className: `text-xs px-2.5 py-1 rounded-full border ${statusColors[request.status]}`, children: statusLabels[request.status] }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded ${urgencyColors[request.urgency]}`, children: urgencyLabels[request.urgency] })] }), (0,jsx_runtime.jsx)(Row, { label: "M\u00E1quina", value: request.machine?.name }), request.machine?.model && (0,jsx_runtime.jsx)(Row, { label: "Modelo", value: request.machine.model }), request.machine?.sector && (0,jsx_runtime.jsx)(Row, { label: "Setor", value: request.machine.sector }), request.machine?.location && (0,jsx_runtime.jsx)(Row, { label: "Localiza\u00E7\u00E3o", value: request.machine.location }), request.machine?.serialNumber && (0,jsx_runtime.jsx)(Row, { label: "N\u00B0 S\u00E9rie", value: request.machine.serialNumber }), (0,jsx_runtime.jsx)("hr", { className: "border-slate-700" }), (0,jsx_runtime.jsx)(Row, { label: "Data/Hora", value: formatDate(request.createdAt) }), (0,jsx_runtime.jsx)(Row, { label: "Solicitado por", value: request.requester?.name }), (0,jsx_runtime.jsx)(Row, { label: "Descri\u00E7\u00E3o do Defeito", value: request.description, multiline: true }), horimetroDisplay && (0,jsx_runtime.jsx)(Row, { label: "Hor\u00EDmetro", value: horimetroDisplay }), request.assignee && ((0,jsx_runtime.jsxs)(jsx_runtime.Fragment, { children: [(0,jsx_runtime.jsx)("hr", { className: "border-slate-700" }), (0,jsx_runtime.jsx)(Row, { label: "Mec\u00E2nico Respons\u00E1vel", value: request.assignee.name })] })), request.completionNotes && ((0,jsx_runtime.jsx)(Row, { label: "Servi\u00E7o Executado", value: request.completionNotes, multiline: true })), request.cost != null && ((0,jsx_runtime.jsx)(Row, { label: "Custo Total", value: formatCurrency(request.cost), highlight: true })), request.rejectionReason && ((0,jsx_runtime.jsx)(Row, { label: "Motivo da Nega\u00E7\u00E3o", value: request.rejectionReason, multiline: true }))] })] }) }));
}
function Row({ label, value, multiline, highlight }) {
    if (!value)
        return null;
    return ((0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mb-0.5", children: label }), (0,jsx_runtime.jsx)("p", { className: `text-sm ${highlight ? 'text-green-400 font-semibold' : 'text-white'} ${multiline ? 'whitespace-pre-wrap' : ''}`, children: value })] }));
}
function ReportPage() {
    const [requests, setRequests] = (0,react.useState)([]);
    const [machines, setMachines] = (0,react.useState)([]);
    const [loading, setLoading] = (0,react.useState)(true);
    const [companyName, setCompanyName] = (0,react.useState)('');
    const [selected, setSelected] = (0,react.useState)(null);
    const [dateFrom, setDateFrom] = (0,react.useState)('');
    const [dateTo, setDateTo] = (0,react.useState)('');
    const [dateError, setDateError] = (0,react.useState)(false);
    function handleDateFrom(v) {
        setDateFrom(v);
        if (dateTo && v && v > dateTo)
            setDateError(true);
        else
            setDateError(false);
    }
    function handleDateTo(v) {
        setDateTo(v);
        if (dateFrom && v && dateFrom > v)
            setDateError(true);
        else
            setDateError(false);
    }
    const [filterStatus, setFilterStatus] = (0,react.useState)('');
    const [filterMachine, setFilterMachine] = (0,react.useState)('');
    const [filterUrgency, setFilterUrgency] = (0,react.useState)('');
    (0,react.useEffect)(() => {
        Promise.all([
            cachedFetch('/api/requests', CACHE_TTL.SHORT),
            cachedFetch('/api/machines', CACHE_TTL.DEFAULT),
            cachedFetch('/api/auth/me', CACHE_TTL.LONG),
        ]).then(([reqs, machs, me]) => {
            setRequests(Array.isArray(reqs) ? reqs : []);
            setMachines(Array.isArray(machs) ? machs : []);
            setCompanyName(me?.company?.name || '');
            setLoading(false);
        });
    }, []);
    const filtered = requests.filter((r) => {
        if (filterStatus && r.status !== filterStatus)
            return false;
        if (filterMachine && r.machineId !== filterMachine)
            return false;
        if (filterUrgency && r.urgency !== filterUrgency)
            return false;
        if (dateFrom && new Date(r.createdAt) < new Date(dateFrom))
            return false;
        if (dateTo) {
            const end = new Date(dateTo);
            end.setHours(23, 59, 59, 999);
            if (new Date(r.createdAt) > end)
                return false;
        }
        return true;
    });
    const stats = {
        total: filtered.length,
        PENDENTE: filtered.filter((r) => r.status === 'PENDENTE').length,
        APROVADA: filtered.filter((r) => r.status === 'APROVADA').length,
        EM_ANDAMENTO: filtered.filter((r) => r.status === 'EM_ANDAMENTO').length,
        CONCLUIDA: filtered.filter((r) => r.status === 'CONCLUIDA').length,
        NEGADA: filtered.filter((r) => r.status === 'NEGADA').length,
    };
    const periodLabel = dateFrom || dateTo
        ? `${dateFrom ? `de ${dateFrom}` : ''} ${dateTo ? `até ${dateTo}` : ''}`.trim()
        : 'Todos os períodos';
    return ((0,jsx_runtime.jsxs)(jsx_runtime.Fragment, { children: [(0,jsx_runtime.jsx)("style", { children: `
        @media print {
          body * { visibility: hidden; }
          #print-area, #print-area * { visibility: visible; }
          #print-area { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
          @page { margin: 15mm; size: A4 landscape; }
        }
        @media print {
          body.modal-print #print-area { display: none !important; }
          body.modal-print #modal-print-area, body.modal-print #modal-print-area * { visibility: visible !important; }
          body.modal-print #modal-print-area { position: absolute; left: 0; top: 0; width: 100%; padding: 20mm; }
          body.modal-print .hidden { display: block !important; }
        }
      ` }), selected && (0,jsx_runtime.jsx)(DetailModal, { request: selected, onClose: () => setSelected(null) }), (0,jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsxs)("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Relat\u00F3rio de Manuten\u00E7\u00F5es" }), (0,jsx_runtime.jsxs)("button", { onClick: () => window.print(), className: "bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg flex items-center gap-2 self-start sm:self-auto", children: [(0,jsx_runtime.jsx)(Printer, { size: 16 }), "Imprimir / Salvar PDF"] })] }), (0,jsx_runtime.jsxs)("div", { className: "no-print bg-slate-800/50 border border-slate-700/50 rounded-xl p-4", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-3", children: [(0,jsx_runtime.jsx)(Funnel, { size: 14, className: "text-slate-400" }), (0,jsx_runtime.jsx)("span", { className: "text-sm text-slate-300 font-medium", children: "Filtros" })] }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-500 mb-1", children: "De" }), (0,jsx_runtime.jsx)("input", { type: "date", value: dateFrom, onChange: (e) => handleDateFrom(e.target.value), className: `w-full bg-slate-900 border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 ${dateError ? 'border-red-500' : 'border-slate-600'}` })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-500 mb-1", children: "At\u00E9" }), (0,jsx_runtime.jsx)("input", { type: "date", value: dateTo, onChange: (e) => handleDateTo(e.target.value), className: `w-full bg-slate-900 border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 ${dateError ? 'border-red-500' : 'border-slate-600'}` })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-500 mb-1", children: "Status" }), (0,jsx_runtime.jsxs)("select", { value: filterStatus, onChange: (e) => setFilterStatus(e.target.value), className: "w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", children: [(0,jsx_runtime.jsx)("option", { value: "", children: "Todos" }), statusOrder.map((s) => (0,jsx_runtime.jsx)("option", { value: s, children: statusLabels[s] }, s))] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-500 mb-1", children: "M\u00E1quina" }), (0,jsx_runtime.jsxs)("select", { value: filterMachine, onChange: (e) => setFilterMachine(e.target.value), className: "w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", children: [(0,jsx_runtime.jsx)("option", { value: "", children: "Todas" }), machines.map((m) => (0,jsx_runtime.jsx)("option", { value: m.id, children: m.name }, m.id))] })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-500 mb-1", children: "Urg\u00EAncia" }), (0,jsx_runtime.jsxs)("select", { value: filterUrgency, onChange: (e) => setFilterUrgency(e.target.value), className: "w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", children: [(0,jsx_runtime.jsx)("option", { value: "", children: "Todas" }), ['BAIXA', 'MEDIA', 'ALTA', 'CRITICA'].map((u) => (0,jsx_runtime.jsx)("option", { value: u, children: urgencyLabels[u] }, u))] })] })] }), dateError && ((0,jsx_runtime.jsxs)("div", { className: "mt-3 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 flex items-center justify-between", children: [(0,jsx_runtime.jsx)("p", { className: "text-sm text-red-400", children: "A data de in\u00EDcio n\u00E3o pode ser maior que a data de fim." }), (0,jsx_runtime.jsx)("button", { onClick: () => setDateError(false), "aria-label": "Fechar", className: "text-red-400 hover:text-red-300 ml-4 shrink-0", children: (0,jsx_runtime.jsx)(X, { size: 16 }) })] }))] }), (0,jsx_runtime.jsxs)("div", { id: "print-area", children: [(0,jsx_runtime.jsxs)("div", { className: "border-b border-slate-700 pb-4 mb-6", children: [(0,jsx_runtime.jsx)("h1", { className: "text-2xl font-bold text-white", children: companyName }), (0,jsx_runtime.jsxs)("p", { className: "text-slate-400 text-sm mt-1", children: ["Relat\u00F3rio de Manuten\u00E7\u00F5es \u00B7 ", periodLabel] }), (0,jsx_runtime.jsxs)("p", { className: "text-slate-500 text-xs mt-0.5", children: ["Gerado em ", new Date().toLocaleString('pt-BR')] })] }), loading ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-10", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : ((0,jsx_runtime.jsxs)(jsx_runtime.Fragment, { children: [(0,jsx_runtime.jsx)("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mb-6", children: [
                                            { label: 'Total', value: stats.total, cls: 'text-white', bg: 'bg-slate-800/60 border-slate-700/50' },
                                            { label: 'Pendentes', value: stats.PENDENTE, cls: 'text-yellow-400', bg: 'bg-yellow-500/5 border-yellow-500/20' },
                                            { label: 'Aprovadas', value: stats.APROVADA, cls: 'text-blue-400', bg: 'bg-blue-500/5 border-blue-500/20' },
                                            { label: 'Em Andamento', value: stats.EM_ANDAMENTO, cls: 'text-orange-400', bg: 'bg-orange-500/5 border-orange-500/20' },
                                            { label: 'Concluídas', value: stats.CONCLUIDA, cls: 'text-green-400', bg: 'bg-green-500/5 border-green-500/20' },
                                            { label: 'Negadas', value: stats.NEGADA, cls: 'text-red-400', bg: 'bg-red-500/5 border-red-500/20' },
                                        ].map(({ label, value, cls, bg }) => ((0,jsx_runtime.jsxs)("div", { className: `${bg} border rounded-xl p-3 text-center`, children: [(0,jsx_runtime.jsx)("p", { className: `text-2xl font-bold ${cls}`, children: value }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 mt-0.5", children: label })] }, label))) }), filtered.length === 0 ? ((0,jsx_runtime.jsx)("p", { className: "text-center text-slate-400 py-12 text-sm", children: "Nenhuma solicita\u00E7\u00E3o encontrada para os filtros selecionados" })) : ((0,jsx_runtime.jsxs)(jsx_runtime.Fragment, { children: [(0,jsx_runtime.jsxs)("div", { className: "sm:hidden space-y-2", children: [filtered.map((r, i) => ((0,jsx_runtime.jsxs)("div", { role: "button", tabIndex: 0, onClick: () => setSelected(r), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ')
                                                            setSelected(r); }, className: `border rounded-xl p-3 cursor-pointer transition-colors hover:border-blue-500/30 border-slate-700/40 ${i % 2 === 0 ? 'bg-slate-800/20' : ''}`, children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between gap-2 mb-1", children: [(0,jsx_runtime.jsxs)("div", { className: "min-w-0", children: [(0,jsx_runtime.jsx)("p", { className: "text-sm text-white truncate", children: r.machine?.name }), r.machine?.sector && (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: r.machine.sector })] }), (0,jsx_runtime.jsx)("span", { className: `text-xs shrink-0 ${r.status === 'CONCLUIDA' ? 'text-green-400' :
                                                                            r.status === 'NEGADA' ? 'text-red-400' :
                                                                                r.status === 'EM_ANDAMENTO' ? 'text-orange-400' :
                                                                                    r.status === 'APROVADA' ? 'text-blue-400' :
                                                                                        'text-yellow-400'}`, children: statusLabels[r.status] })] }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-300 line-clamp-2 mb-1", children: r.description }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between text-xs text-slate-500", children: [(0,jsx_runtime.jsx)("span", { children: formatDate(r.createdAt) }), r.cost != null && (0,jsx_runtime.jsx)("span", { className: "text-green-400", children: formatCurrency(r.cost) })] })] }, r.id))), (0,jsx_runtime.jsxs)("p", { className: "text-right text-xs text-slate-500 mt-2 pr-1", children: [filtered.length, " registro", filtered.length !== 1 ? 's' : ''] })] }), (0,jsx_runtime.jsxs)("div", { className: "hidden sm:block overflow-x-auto", children: [(0,jsx_runtime.jsxs)("table", { className: "w-full text-sm border-collapse", children: [(0,jsx_runtime.jsx)("thead", { children: (0,jsx_runtime.jsxs)("tr", { className: "border-b border-slate-700", children: [(0,jsx_runtime.jsx)("th", { className: "text-left py-2 px-3 text-xs text-slate-400 font-medium", children: "Data/Hora" }), (0,jsx_runtime.jsx)("th", { className: "text-left py-2 px-3 text-xs text-slate-400 font-medium", children: "M\u00E1quina" }), (0,jsx_runtime.jsx)("th", { className: "text-left py-2 px-3 text-xs text-slate-400 font-medium", children: "Hor\u00EDmetro" }), (0,jsx_runtime.jsx)("th", { className: "text-left py-2 px-3 text-xs text-slate-400 font-medium", children: "Defeito" }), (0,jsx_runtime.jsx)("th", { className: "text-left py-2 px-3 text-xs text-slate-400 font-medium", children: "Mec\u00E2nico" }), (0,jsx_runtime.jsx)("th", { className: "text-left py-2 px-3 text-xs text-slate-400 font-medium", children: "Custo" }), (0,jsx_runtime.jsx)("th", { className: "text-left py-2 px-3 text-xs text-slate-400 font-medium", children: "Status" })] }) }), (0,jsx_runtime.jsx)("tbody", { children: filtered.map((r, i) => ((0,jsx_runtime.jsxs)("tr", { tabIndex: 0, onClick: () => setSelected(r), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ')
                                                                        setSelected(r); }, className: `border-b border-slate-700/40 cursor-pointer transition-colors hover:bg-blue-500/5 ${i % 2 === 0 ? 'bg-slate-800/20' : ''}`, children: [(0,jsx_runtime.jsx)("td", { className: "py-2.5 px-3 text-xs text-slate-400 whitespace-nowrap", children: formatDate(r.createdAt) }), (0,jsx_runtime.jsxs)("td", { className: "py-2.5 px-3 text-xs text-white", children: [(0,jsx_runtime.jsx)("p", { children: r.machine?.name }), r.machine?.sector && (0,jsx_runtime.jsx)("p", { className: "text-slate-500", children: r.machine.sector })] }), (0,jsx_runtime.jsx)("td", { className: "py-2.5 px-3 text-xs text-slate-300 whitespace-nowrap", children: r.horimetro != null ? (`${r.horimetro} h`) : r.horimetroInicial != null ? (`${r.horimetroInicial} → ${r.horimetroFinal} h`) : ((0,jsx_runtime.jsx)("span", { className: "text-slate-600", children: "\u2014" })) }), (0,jsx_runtime.jsx)("td", { className: "py-2.5 px-3 text-xs text-slate-300 max-w-[200px]", children: (0,jsx_runtime.jsx)("p", { className: "line-clamp-2", children: r.description }) }), (0,jsx_runtime.jsx)("td", { className: "py-2.5 px-3 text-xs text-slate-300", children: r.assignee?.name || (0,jsx_runtime.jsx)("span", { className: "text-slate-600", children: "\u2014" }) }), (0,jsx_runtime.jsx)("td", { className: "py-2.5 px-3 text-xs text-slate-300 whitespace-nowrap", children: r.cost != null ? ((0,jsx_runtime.jsx)("span", { className: "text-green-400", children: formatCurrency(r.cost) })) : ((0,jsx_runtime.jsx)("span", { className: "text-slate-600", children: "\u2014" })) }), (0,jsx_runtime.jsx)("td", { className: "py-2.5 px-3 text-xs", children: (0,jsx_runtime.jsx)("span", { className: r.status === 'CONCLUIDA' ? 'text-green-400' :
                                                                                    r.status === 'NEGADA' ? 'text-red-400' :
                                                                                        r.status === 'EM_ANDAMENTO' ? 'text-orange-400' :
                                                                                            r.status === 'APROVADA' ? 'text-blue-400' :
                                                                                                'text-yellow-400', children: statusLabels[r.status] }) })] }, r.id))) })] }), (0,jsx_runtime.jsxs)("p", { className: "text-right text-xs text-slate-500 mt-3 pr-1", children: [filtered.length, " registro", filtered.length !== 1 ? 's' : ''] })] })] }))] }))] })] })] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/gestor/request/page.tsx


'use client';



function GestorRequestPage() {
    const router = useRouter();
    const [machines, setMachines] = (0,react.useState)([]);
    const [loadingMachines, setLoadingMachines] = (0,react.useState)(true);
    const [search, setSearch] = (0,react.useState)('');
    const [selectedMachine, setSelectedMachine] = (0,react.useState)(null);
    const [description, setDescription] = (0,react.useState)('');
    const [urgency, setUrgency] = (0,react.useState)('MEDIA');
    const [mediaItems, setMediaItems] = (0,react.useState)([]);
    const [loading, setLoading] = (0,react.useState)(false);
    const [success, setSuccess] = (0,react.useState)(false);
    const [error, setError] = (0,react.useState)('');
    (0,react.useEffect)(() => {
        demoFetch('/api/machines')
            .then((res) => res.json())
            .then((data) => {
            setMachines(Array.isArray(data) ? data.filter((m) => m.isActive !== false) : []);
            setLoadingMachines(false);
        })
            .catch(() => setLoadingMachines(false));
    }, []);
    const filtered = machines.filter((m) => `${m.name} ${m.sector || ''} ${m.location || ''}`.toLowerCase().includes(search.toLowerCase()));
    const handleFileChange = (e) => {
        const newFiles = Array.from(e.target.files || []);
        if (!newFiles.length)
            return;
        const remaining = 3 - mediaItems.length;
        const filesToProcess = newFiles.slice(0, remaining);
        filesToProcess.forEach((file) => {
            if (file.type.startsWith('video/')) {
                setMediaItems((prev) => [
                    ...prev,
                    { preview: URL.createObjectURL(file), blob: file, fileName: file.name, mediaType: 'VIDEO' },
                ]);
            }
            else {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const img = new Image();
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        const MAX_SIZE = 600;
                        let { width, height } = img;
                        if (width > height) {
                            if (width > MAX_SIZE) {
                                height = Math.round((height * MAX_SIZE) / width);
                                width = MAX_SIZE;
                            }
                        }
                        else {
                            if (height > MAX_SIZE) {
                                width = Math.round((width * MAX_SIZE) / height);
                                height = MAX_SIZE;
                            }
                        }
                        canvas.width = width;
                        canvas.height = height;
                        canvas.getContext('2d')?.drawImage(img, 0, 0, width, height);
                        const preview = canvas.toDataURL('image/jpeg', 0.6);
                        canvas.toBlob((blob) => {
                            if (!blob)
                                return;
                            setMediaItems((prev) => [...prev, { preview, blob, fileName: 'photo.jpg', mediaType: 'IMAGE' }]);
                        }, 'image/jpeg', 0.6);
                    };
                    img.src = event.target?.result;
                };
                reader.readAsDataURL(file);
            }
        });
        e.target.value = '';
    };
    const removeItem = (index) => setMediaItems((items) => items.filter((_, i) => i !== index));
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedMachine || !description.trim())
            return;
        setLoading(true);
        setError('');
        try {
            const uploadedMedia = [];
            for (const item of mediaItems) {
                const fd = new FormData();
                fd.append('file', item.blob, item.fileName);
                const uploadRes = await demoFetch('/api/upload', { method: 'POST', body: fd });
                if (!uploadRes.ok)
                    throw new Error('Erro ao enviar arquivo.');
                const { fileUrl, type } = await uploadRes.json();
                uploadedMedia.push({ fileUrl, type });
            }
            const res = await demoFetch('/api/requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    machineId: selectedMachine.id,
                    description: description.trim(),
                    urgency,
                    media: uploadedMedia,
                }),
            });
            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.error || 'Erro ao criar solicitação');
            }
            setSuccess(true);
            window.dispatchEvent(new CustomEvent('notification-refresh'));
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    };
    if (success) {
        return ((0,jsx_runtime.jsxs)("div", { className: "max-w-md mx-auto text-center py-20 animate-fade-in", children: [(0,jsx_runtime.jsx)("div", { className: "w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-4", children: (0,jsx_runtime.jsx)("span", { className: "text-2xl", children: "\u2713" }) }), (0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white mb-2", children: "Solicita\u00E7\u00E3o Enviada!" }), (0,jsx_runtime.jsxs)("p", { className: "text-sm text-slate-400 mb-6", children: ["Solicita\u00E7\u00E3o para ", (0,jsx_runtime.jsx)("strong", { children: selectedMachine?.name }), " registrada com sucesso."] }), (0,jsx_runtime.jsxs)("div", { className: "flex gap-3 justify-center", children: [(0,jsx_runtime.jsx)("button", { onClick: () => {
                                setSuccess(false);
                                setSelectedMachine(null);
                                setDescription('');
                                setUrgency('MEDIA');
                                setMediaItems([]);
                            }, className: "bg-slate-700 hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg text-sm", children: "Nova Solicita\u00E7\u00E3o" }), (0,jsx_runtime.jsx)("button", { onClick: () => router.push('/gestor/pending'), className: "bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm", children: "Ver Solicita\u00E7\u00F5es" })] })] }));
    }
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsxs)("button", { onClick: () => router.back(), className: "flex items-center gap-2 text-slate-400 hover:text-white text-sm", children: [(0,jsx_runtime.jsx)(ArrowLeft, { size: 16 }), " Voltar"] }), (0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Abrir Chamado de Manuten\u00E7\u00E3o" }), !selectedMachine ? ((0,jsx_runtime.jsxs)("div", { className: "space-y-3", children: [(0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: "Selecione a m\u00E1quina para abrir o chamado:" }), (0,jsx_runtime.jsxs)("div", { className: "relative", children: [(0,jsx_runtime.jsx)(Search, { size: 16, className: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" }), (0,jsx_runtime.jsx)("input", { type: "text", placeholder: "Buscar por nome, setor ou localiza\u00E7\u00E3o...", value: search, onChange: (e) => setSearch(e.target.value), className: "w-full bg-slate-800 border border-slate-600 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" })] }), loadingMachines ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-10", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : filtered.length === 0 ? ((0,jsx_runtime.jsx)("p", { className: "text-center text-slate-400 py-8 text-sm", children: "Nenhuma m\u00E1quina encontrada" })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-2 max-h-96 overflow-y-auto", children: filtered.map((m) => ((0,jsx_runtime.jsx)("button", { onClick: () => setSelectedMachine(m), className: "w-full text-left bg-slate-800/50 border border-slate-700/50 hover:border-blue-500/40 hover:bg-slate-800 rounded-xl p-4 transition-colors", children: (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [m.photoUrl && ((0,jsx_runtime.jsx)("img", { src: m.photoUrl, alt: m.name, className: "w-10 h-10 rounded-lg object-cover shrink-0" })), (0,jsx_runtime.jsxs)("div", { className: "min-w-0", children: [(0,jsx_runtime.jsx)("p", { className: "text-sm font-medium text-white truncate", children: m.name }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 truncate", children: [m.model, m.sector, m.location].filter(Boolean).join(' · ') })] })] }) }, m.id))) }))] })) : (
            /* Request Form */
            (0,jsx_runtime.jsxs)("div", { className: "space-y-5", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between bg-slate-800/50 border border-slate-700/50 rounded-xl p-4", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mb-0.5", children: "M\u00E1quina selecionada" }), (0,jsx_runtime.jsx)("p", { className: "text-sm font-medium text-white", children: selectedMachine.name }), (selectedMachine.sector || selectedMachine.location) && ((0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: [selectedMachine.sector, selectedMachine.location].filter(Boolean).join(' · ') }))] }), (0,jsx_runtime.jsx)("button", { onClick: () => setSelectedMachine(null), className: "text-slate-400 hover:text-white p-1", children: (0,jsx_runtime.jsx)(X, { size: 18 }) })] }), (0,jsx_runtime.jsxs)("form", { onSubmit: handleSubmit, className: "space-y-5", children: [error && ((0,jsx_runtime.jsx)("div", { className: "bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400", children: error })), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm text-slate-300 mb-1.5", children: "Descri\u00E7\u00E3o do Problema *" }), (0,jsx_runtime.jsx)("textarea", { required: true, rows: 4, value: description, onChange: (e) => setDescription(e.target.value), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none", placeholder: "Descreva o problema encontrado na m\u00E1quina..." })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm text-slate-300 mb-1.5", children: "Urg\u00EAncia" }), (0,jsx_runtime.jsx)("div", { className: "grid grid-cols-4 gap-2", children: ['BAIXA', 'MEDIA', 'ALTA', 'CRITICA'].map((u) => ((0,jsx_runtime.jsx)("button", { type: "button", onClick: () => setUrgency(u), className: `py-2 rounded-lg text-xs font-medium transition-colors border ${urgency === u
                                                ? u === 'CRITICA'
                                                    ? 'bg-red-500/20 border-red-500/30 text-red-400'
                                                    : u === 'ALTA'
                                                        ? 'bg-orange-500/20 border-orange-500/30 text-orange-400'
                                                        : u === 'MEDIA'
                                                            ? 'bg-blue-500/20 border-blue-500/30 text-blue-400'
                                                            : 'bg-gray-500/20 border-gray-500/30 text-gray-400'
                                                : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'}`, children: u === 'CRITICA' ? 'Crítica' : u.charAt(0) + u.slice(1).toLowerCase() }, u))) })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-sm text-slate-300 mb-1.5", children: "Fotos / V\u00EDdeos (opcional)" }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-3", children: [mediaItems.map((item, i) => ((0,jsx_runtime.jsxs)("div", { className: "relative rounded-lg overflow-hidden border border-slate-700 aspect-video bg-slate-900", children: [item.mediaType === 'VIDEO' ? ((0,jsx_runtime.jsxs)("div", { className: "w-full h-full flex flex-col items-center justify-center gap-1", children: [(0,jsx_runtime.jsx)(Video, { size: 24, className: "text-slate-400" }), (0,jsx_runtime.jsx)("span", { className: "text-xs text-slate-400 px-2 truncate max-w-full", children: item.fileName })] })) : ((0,jsx_runtime.jsx)("img", { src: item.preview, className: "w-full h-full object-cover", alt: "" })), (0,jsx_runtime.jsx)("button", { type: "button", onClick: () => removeItem(i), className: "absolute top-1 right-1 bg-black/60 rounded-full p-1", children: (0,jsx_runtime.jsx)(X, { size: 14, className: "text-white" }) })] }, i))), mediaItems.length < 3 && ((0,jsx_runtime.jsxs)("label", { className: "flex flex-col items-center justify-center aspect-video border-2 border-dashed border-slate-600 rounded-lg cursor-pointer hover:border-slate-500 transition-colors", children: [(0,jsx_runtime.jsx)(Upload, { size: 20, className: "text-slate-500 mb-1" }), (0,jsx_runtime.jsx)("span", { className: "text-xs text-slate-500", children: "Foto ou V\u00EDdeo" }), (0,jsx_runtime.jsx)("input", { type: "file", accept: "image/*,video/*", onChange: handleFileChange, className: "hidden", multiple: true })] }))] }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mt-1", children: "At\u00E9 3 arquivos (fotos ou v\u00EDdeos)" })] }), (0,jsx_runtime.jsx)("button", { type: "submit", disabled: loading || !description.trim(), className: "w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition-colors", children: loading ? 'Enviando...' : 'Enviar Solicitação' })] })] }))] }));
}

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/shield.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const shield_iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", shield_iconNode);


//# sourceMappingURL=shield.mjs.map

;// CONCATENATED MODULE: ../../.gemini/antigravity/scratch/Programa painho/manutencao-industrial/node_modules/lucide-react/dist/esm/icons/shield-off.mjs
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const shield_off_iconNode = [
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  [
    "path",
    {
      d: "M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71",
      key: "1jlk70"
    }
  ],
  [
    "path",
    {
      d: "M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264",
      key: "18rp1v"
    }
  ]
];
const ShieldOff = createLucideIcon("shield-off", shield_off_iconNode);


//# sourceMappingURL=shield-off.mjs.map

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/app/gestor/users/page.tsx


'use client';




function UsersPage() {
    const [users, setUsers] = (0,react.useState)([]);
    const [loading, setLoading] = (0,react.useState)(true);
    const [showCreate, setShowCreate] = (0,react.useState)(false);
    const [showEdit, setShowEdit] = (0,react.useState)(null);
    const [editForm, setEditForm] = (0,react.useState)(null);
    const [newUser, setNewUser] = (0,react.useState)({
        name: '',
        email: '',
        role: 'OPERADOR',
        competencies: '',
        queuePriority: 1,
        maxActiveTasks: 5,
    });
    const [createdUser, setCreatedUser] = (0,react.useState)(null);
    const [error, setError] = (0,react.useState)('');
    const fetchUsers = (invalidate = false) => {
        if (invalidate)
            invalidateCache('/api/users');
        cachedFetch('/api/users', CACHE_TTL.DEFAULT)
            .then((data) => {
            setUsers(data);
            setLoading(false);
        });
    };
    (0,react.useEffect)(() => {
        fetchUsers();
    }, []);
    const handleCreate = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await demoFetch('/api/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...newUser,
                    competencies: newUser.competencies
                        ? newUser.competencies.split(',').map((c) => c.trim())
                        : [],
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || 'Erro ao criar usuário');
                return;
            }
            setCreatedUser(data);
            fetchUsers(true);
        }
        catch {
            setError('Erro de conexão');
        }
    };
    const handleToggleApprove = async (userId, current) => {
        await demoFetch(`/api/users/${userId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ canApprove: !current }),
        });
        fetchUsers(true);
    };
    const handleToggleActive = async (userId, current) => {
        await demoFetch(`/api/users/${userId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ isActive: !current }),
        });
        fetchUsers(true);
    };
    const handleResetPassword = async (userId) => {
        if (!confirm('Resetar senha para padrão?'))
            return;
        await demoFetch(`/api/users/${userId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ resetPassword: true }),
        });
        alert('Senha resetada com sucesso.');
    };
    const openEdit = (u) => {
        setShowEdit(u);
        setEditForm({
            name: u.name,
            email: u.email,
            role: u.role,
            competencies: u.competencies?.join(', ') || '',
            queuePriority: u.queuePriority ?? 1,
            maxActiveTasks: u.maxActiveTasks ?? 5,
        });
    };
    const handleEditUser = async (e) => {
        e.preventDefault();
        if (!editForm)
            return;
        try {
            const res = await demoFetch(`/api/users/${showEdit.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: editForm.name,
                    email: editForm.email,
                    role: editForm.role,
                    competencies: editForm.competencies
                        ? editForm.competencies.split(',').map((c) => c.trim()).filter(Boolean)
                        : [],
                    queuePriority: Number(editForm.queuePriority),
                    maxActiveTasks: Number(editForm.maxActiveTasks),
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                alert(data.error || 'Erro ao atualizar usuário');
                return;
            }
            setShowEdit(null);
            setEditForm(null);
            fetchUsers();
        }
        catch {
            alert('Erro de conexão');
        }
    };
    return ((0,jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto space-y-6 animate-fade-in", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [(0,jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-white", children: "Usu\u00E1rios" }), (0,jsx_runtime.jsxs)("button", { onClick: () => {
                            setShowCreate(true);
                            setCreatedUser(null);
                            setError('');
                            setNewUser({
                                name: '',
                                email: '',
                                role: 'OPERADOR',
                                competencies: '',
                                queuePriority: 1,
                                maxActiveTasks: 5,
                            });
                        }, className: "bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg flex items-center gap-2", children: [(0,jsx_runtime.jsx)(Plus, { size: 16 }), "Novo Usu\u00E1rio"] })] }), showCreate && ((0,jsx_runtime.jsx)("div", { role: "dialog", "aria-modal": "true", "aria-label": "Novo usu\u00E1rio", className: "fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4", children: (0,jsx_runtime.jsxs)("div", { className: "bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md animate-scale-in max-h-[90vh] overflow-y-auto", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-4", children: [(0,jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-white", children: "Novo Usu\u00E1rio" }), (0,jsx_runtime.jsx)("button", { onClick: () => setShowCreate(false), className: "text-slate-400 hover:text-white", children: (0,jsx_runtime.jsx)(X, { size: 20 }) })] }), createdUser ? ((0,jsx_runtime.jsxs)("div", { className: "text-center space-y-4", children: [(0,jsx_runtime.jsx)("div", { className: "w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto", children: (0,jsx_runtime.jsx)("span", { className: "text-2xl", children: "\u2713" }) }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: "Usu\u00E1rio criado com sucesso!" }), (0,jsx_runtime.jsxs)("p", { className: "text-sm text-white mt-2", children: [(0,jsx_runtime.jsx)("strong", { children: createdUser.user.name }), " (", createdUser.user.email, ")"] }), (0,jsx_runtime.jsxs)("div", { className: "mt-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3", children: [(0,jsx_runtime.jsx)("p", { className: "text-xs text-yellow-400", children: "Senha tempor\u00E1ria:" }), (0,jsx_runtime.jsx)("p", { className: "text-lg font-mono text-white", children: createdUser.tempPassword }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 mt-1", children: "O usu\u00E1rio deve trocar a senha no primeiro login." })] })] }), (0,jsx_runtime.jsx)("button", { onClick: () => setShowCreate(false), className: "bg-blue-600 hover:bg-blue-700 text-white text-sm px-6 py-2 rounded-lg", children: "Fechar" })] })) : (
                        /* Form */
                        (0,jsx_runtime.jsxs)("form", { onSubmit: handleCreate, className: "space-y-4", children: [error && ((0,jsx_runtime.jsx)("div", { className: "bg-red-500/10 border border-red-500/20 rounded-lg p-2 text-xs text-red-400", children: error })), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Nome" }), (0,jsx_runtime.jsx)("input", { required: true, value: newUser.name, onChange: (e) => setNewUser({ ...newUser, name: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", placeholder: "Nome completo" })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Email" }), (0,jsx_runtime.jsx)("input", { required: true, type: "email", value: newUser.email, onChange: (e) => setNewUser({ ...newUser, email: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", placeholder: "email@empresa.com" })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Fun\u00E7\u00E3o" }), (0,jsx_runtime.jsxs)("select", { value: newUser.role, onChange: (e) => setNewUser({ ...newUser, role: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", children: [(0,jsx_runtime.jsx)("option", { value: "OPERADOR", children: "Operador" }), (0,jsx_runtime.jsx)("option", { value: "MECANICO", children: "Mec\u00E2nico" }), (0,jsx_runtime.jsx)("option", { value: "SUPERVISOR", children: "Supervisor" })] })] }), newUser.role === 'MECANICO' && ((0,jsx_runtime.jsxs)(jsx_runtime.Fragment, { children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Compet\u00EAncias (separadas por v\u00EDrgula)" }), (0,jsx_runtime.jsx)("input", { value: newUser.competencies, onChange: (e) => setNewUser({ ...newUser, competencies: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", placeholder: "hidr\u00E1ulica, el\u00E9trica, solda" })] }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Prioridade na Fila" }), (0,jsx_runtime.jsx)("input", { type: "number", min: 1, max: 10, value: newUser.queuePriority, onChange: (e) => setNewUser({
                                                                ...newUser,
                                                                queuePriority: parseInt(e.target.value),
                                                            }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "M\u00E1x. Tarefas Simult\u00E2neas" }), (0,jsx_runtime.jsx)("input", { type: "number", min: 1, max: 20, value: newUser.maxActiveTasks, onChange: (e) => setNewUser({
                                                                ...newUser,
                                                                maxActiveTasks: parseInt(e.target.value),
                                                            }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" })] })] })] })), (0,jsx_runtime.jsx)("button", { type: "submit", className: "w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2.5 rounded-lg", children: "Criar Usu\u00E1rio" })] }))] }) })), showEdit && ((0,jsx_runtime.jsx)("div", { role: "dialog", "aria-modal": "true", "aria-label": "Editar usu\u00E1rio", className: "fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4", children: (0,jsx_runtime.jsxs)("div", { className: "bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md animate-scale-in max-h-[90vh] overflow-y-auto", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-4", children: [(0,jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-white", children: "Editar Usu\u00E1rio" }), (0,jsx_runtime.jsx)("button", { onClick: () => setShowEdit(null), className: "text-slate-400 hover:text-white", children: (0,jsx_runtime.jsx)(X, { size: 20 }) })] }), editForm && (0,jsx_runtime.jsxs)("form", { onSubmit: handleEditUser, className: "space-y-4", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Nome" }), (0,jsx_runtime.jsx)("input", { required: true, value: editForm.name, onChange: (e) => setEditForm({ ...editForm, name: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Email" }), (0,jsx_runtime.jsx)("input", { required: true, type: "email", value: editForm.email, onChange: (e) => setEditForm({ ...editForm, email: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Fun\u00E7\u00E3o" }), (0,jsx_runtime.jsxs)("select", { value: editForm.role, onChange: (e) => setEditForm({ ...editForm, role: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", children: [(0,jsx_runtime.jsx)("option", { value: "OPERADOR", children: "Operador" }), (0,jsx_runtime.jsx)("option", { value: "MECANICO", children: "Mec\u00E2nico" }), (0,jsx_runtime.jsx)("option", { value: "SUPERVISOR", children: "Supervisor" })] })] }), editForm.role === 'MECANICO' && ((0,jsx_runtime.jsxs)(jsx_runtime.Fragment, { children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Compet\u00EAncias (separadas por v\u00EDrgula)" }), (0,jsx_runtime.jsx)("input", { value: editForm.competencies, onChange: (e) => setEditForm({ ...editForm, competencies: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500", placeholder: "hidr\u00E1ulica, el\u00E9trica, solda" })] }), (0,jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [(0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "Prioridade na Fila" }), (0,jsx_runtime.jsx)("input", { type: "number", min: 1, max: 10, value: editForm.queuePriority, onChange: (e) => setEditForm({ ...editForm, queuePriority: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" })] }), (0,jsx_runtime.jsxs)("div", { children: [(0,jsx_runtime.jsx)("label", { className: "block text-xs text-slate-400 mb-1", children: "M\u00E1x. Tarefas" }), (0,jsx_runtime.jsx)("input", { type: "number", min: 1, max: 20, value: editForm.maxActiveTasks, onChange: (e) => setEditForm({ ...editForm, maxActiveTasks: e.target.value }), className: "w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" })] })] })] })), (0,jsx_runtime.jsx)("button", { type: "submit", className: "w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2.5 rounded-lg", children: "Salvar Altera\u00E7\u00F5es" })] })] }) })), loading ? ((0,jsx_runtime.jsx)("div", { className: "flex justify-center py-10", children: (0,jsx_runtime.jsx)("div", { className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) })) : users.length === 0 ? ((0,jsx_runtime.jsxs)("div", { className: "text-center py-16", children: [(0,jsx_runtime.jsx)(Users, { className: "w-12 h-12 text-slate-600 mx-auto mb-3" }), (0,jsx_runtime.jsx)("p", { className: "text-slate-400", children: "Nenhum usu\u00E1rio cadastrado" })] })) : ((0,jsx_runtime.jsx)("div", { className: "space-y-2 stagger", children: users.map((u) => ((0,jsx_runtime.jsx)("div", { className: `bg-slate-800/50 border rounded-xl p-4 animate-fade-in ${u.isActive ? 'border-slate-700/50' : 'border-slate-700/20 opacity-60'}`, children: (0,jsx_runtime.jsxs)("div", { className: "flex items-start justify-between", children: [(0,jsx_runtime.jsxs)("div", { className: "flex-1 min-w-0", children: [(0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 flex-wrap", children: [(0,jsx_runtime.jsx)("h3", { className: "text-sm font-medium text-white", children: u.name }), (0,jsx_runtime.jsx)("span", { className: `text-xs px-2 py-0.5 rounded ${u.role === 'MECANICO'
                                                    ? 'bg-orange-500/10 text-orange-400'
                                                    : 'bg-blue-500/10 text-blue-400'}`, children: getRoleLabel(u.role) }), u.canApprove && ((0,jsx_runtime.jsx)("span", { className: "text-xs px-2 py-0.5 rounded bg-green-500/10 text-green-400", children: "Pode Aprovar" })), !u.isActive && ((0,jsx_runtime.jsx)("span", { className: "text-xs px-2 py-0.5 rounded bg-red-500/10 text-red-400", children: "Inativo" }))] }), (0,jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 mt-0.5", children: u.email }), u.role === 'MECANICO' && u.competencies?.length > 0 && ((0,jsx_runtime.jsx)("div", { className: "flex gap-1 mt-2 flex-wrap", children: u.competencies.map((c, i) => ((0,jsx_runtime.jsx)("span", { className: "text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded", children: c }, i))) })), u.role === 'MECANICO' && ((0,jsx_runtime.jsxs)("p", { className: "text-xs text-slate-500 mt-1", children: [u._count?.assignedTasks || 0, " tarefas ativas \u00B7 Fila:", ' ', u.queuePriority, " \u00B7 M\u00E1x: ", u.maxActiveTasks] }))] }), (0,jsx_runtime.jsxs)("div", { className: "flex items-center gap-1 ml-2 shrink-0", children: [u.role === 'MECANICO' && ((0,jsx_runtime.jsx)("button", { onClick: () => handleToggleApprove(u.id, u.canApprove), "aria-label": u.canApprove ? 'Remover permissão de aprovar' : 'Conceder permissão de aprovar', className: `p-1.5 rounded-lg transition-colors ${u.canApprove
                                            ? 'text-green-400 hover:bg-green-500/10'
                                            : 'text-slate-500 hover:bg-slate-700'}`, children: (0,jsx_runtime.jsx)(Shield, { size: 16 }) })), (0,jsx_runtime.jsx)("button", { onClick: () => openEdit(u), "aria-label": "Editar perfil", className: "p-1.5 rounded-lg text-slate-500 hover:text-blue-400 hover:bg-blue-500/10", children: (0,jsx_runtime.jsx)(Pen, { size: 16 }) }), (0,jsx_runtime.jsx)("button", { onClick: () => handleResetPassword(u.id), "aria-label": "Resetar senha", className: "p-1.5 rounded-lg text-slate-500 hover:text-yellow-400 hover:bg-yellow-500/10", children: (0,jsx_runtime.jsx)(RotateCcw, { size: 16 }) }), (0,jsx_runtime.jsx)("button", { onClick: () => handleToggleActive(u.id, u.isActive), "aria-label": u.isActive ? 'Desativar usuário' : 'Reativar usuário', className: `p-1.5 rounded-lg ${u.isActive
                                            ? 'text-slate-500 hover:text-red-400 hover:bg-red-500/10'
                                            : 'text-green-500 hover:bg-green-500/10'}`, children: u.isActive ? (0,jsx_runtime.jsx)(ShieldOff, { size: 16 }) : (0,jsx_runtime.jsx)(Shield, { size: 16 }) })] })] }) }, u.id))) }))] }));
}

;// CONCATENATED MODULE: ../../AppData/Local/Temp/demo-portfolio-industrial-He3Cpz/entry.jsx

































(0,client/* createRoot */.s)(document.getElementById('app')).render((0,jsx_runtime.jsx)(Aplicativo, { shell: AppShell, paginas: [["/operador/change-password", ChangePasswordPage],
        ["/operador/horimetro/[machineId]", HorimetroPage],
        ["/operador/machine/[id]", MachineInfoPage],
        ["/operador/notifications", NotificationsPage],
        ["/operador", OperadorHome],
        ["/operador/request", CreateRequestPage],
        ["/operador/requests", MyRequestsPage],
        ["/operador/scan", ScanPage],
        ["/mecanico/change-password", page_ChangePasswordPage],
        ["/mecanico/machine/[id]", MachineDetailPage],
        ["/mecanico/machines", MachinesListPage],
        ["/mecanico", MecanicoDashboard],
        ["/mecanico/pending", PendingRequestsPage],
        ["/mecanico/task/[id]", TaskDetailPage],
        ["/mecanico/tasks", TasksPage],
        ["/supervisor/change-password", SupervisorChangePasswordPage],
        ["/supervisor", SupervisorDashboard],
        ["/gestor/change-password", change_password_page_ChangePasswordPage],
        ["/gestor/machine/[id]", GestorMachineDetailPage],
        ["/gestor/machines", GestorMachinesPage],
        ["/gestor/notifications", GestorNotificationsPage],
        ["/gestor", GestorDashboard],
        ["/gestor/pending", GestorPendingPage],
        ["/gestor/qrcodes", QRCodesPage],
        ["/gestor/report", ReportPage],
        ["/gestor/request", GestorRequestPage],
        ["/gestor/users", UsersPage],
        ["/mecanico/notifications", GestorNotificationsPage]] }));

})();

/******/ })()
;