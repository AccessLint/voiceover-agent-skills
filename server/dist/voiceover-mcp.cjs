"use strict";var xw=Object.create;var qd=Object.defineProperty;var Ow=Object.getOwnPropertyDescriptor;var jw=Object.getOwnPropertyNames;var Nw=Object.getPrototypeOf,Cw=Object.prototype.hasOwnProperty;var Gt=(e,t)=>{for(var n in t)qd(e,n,{get:t[n],enumerable:!0})},Aw=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="func\
tion")for(let r of jw(t))!Cw.call(e,r)&&r!==n&&qd(e,r,{get:()=>t[r],enumerable:!(i=Ow(t,r))||i.enumerable});return e};var Dw=(e,t,n)=>(n=e!=null?xw(Nw(e)):{},Aw(t||!e||!e.__esModule?qd(n,"default",{value:e,enumerable:!0}):n,e));var Mw=Object.create,fs=Object.defineProperty,qw=Object.getOwnPropertyDescriptor,Uw=Object.getOwnPropertyNames,Lw=Object.
getPrototypeOf,Vw=Object.prototype.hasOwnProperty,G=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Py=(e,t)=>{let n={};
for(var i in e)fs(n,i,{get:e[i],enumerable:!0});return t&&fs(n,Symbol.toStringTag,{value:"Module"}),n},Zw=(e,t,n,i)=>{if(t&&
typeof t=="object"||typeof t=="function")for(var r=Uw(t),o=0,a=r.length,s;o<a;o++)s=r[o],!Vw.call(e,s)&&s!==n&&fs(e,s,{get:(c=>t[c]).
bind(null,s),enumerable:!(i=qw(t,s))||i.enumerable});return e},hs=(e,t,n)=>(n=e!=null?Mw(Lw(e)):{},Zw(t||!e||!e.__esModule?
fs(n,"default",{value:e,enumerable:!0}):n,e));var Fw=new Set(["https://json-schema.org/draft/2020-12/schema","http://json-schema.org/draft/2020-12/schema"]),Ey=new Set(
["https://json-schema.org/draft/2019-09/schema","http://json-schema.org/draft/2019-09/schema"]),Jw=new Set(["https://jso\
n-schema.org/draft-07/schema","http://json-schema.org/draft-07/schema"]),Hw=new Set(["https://json-schema.org/draft-06/s\
chema","http://json-schema.org/draft-06/schema"]);function Ty(e){return typeof e=="string"&&Ey.has(e.replace(/#$/,""))}function xy(e,t){
if(!("$schema"in e)||typeof e.$schema!="string")return"2020-12";let n=e.$schema.replace(/#$/,"");if(Fw.has(n))return"202\
0-12";if(Ey.has(n))return"2019-09";if(Jw.has(n)||Hw.has(n))return"draft-7";throw new Error(`JSON Schema declares an unsu\
pported dialect ("$schema": "${e.$schema.slice(0,200)}"). The default validator supports JSON Schema 2020-12, 2019-09, d\
raft-07, and draft-06; ${t}`)}var Ye={};Gt(Ye,{$brand:()=>Yd,$input:()=>kf,$output:()=>wf,INVALID:()=>dt,NEVER:()=>Ri,TimePrecision:()=>Df,ZodAny:()=>bg,
ZodArray:()=>wg,ZodBase64:()=>du,ZodBase64URL:()=>mu,ZodBigInt:()=>bo,ZodBigIntFormat:()=>hu,ZodBoolean:()=>_o,ZodCIDRv4:()=>uu,
ZodCIDRv6:()=>lu,ZodCUID:()=>ru,ZodCUID2:()=>nu,ZodCatch:()=>Zg,ZodCodec:()=>da,ZodCompileAsyncError:()=>Nt,ZodCompileUnsupportedError:()=>Ie,
ZodCreditCard:()=>hg,ZodCustom:()=>ma,ZodCustomStringFormat:()=>dn,ZodDate:()=>aa,ZodDefault:()=>Dg,ZodDiscriminatedUnion:()=>Ig,
ZodE164:()=>pu,ZodEmail:()=>Xc,ZodEmoji:()=>eu,ZodEnum:()=>ho,ZodError:()=>dP,ZodExactOptional:()=>_u,ZodFile:()=>jg,ZodFirstPartyTypeKind:()=>rv,
ZodFunction:()=>Yg,ZodGUID:()=>Qc,ZodIBAN:()=>gg,ZodIPv4:()=>su,ZodIPv6:()=>cu,ZodISODate:()=>zr,ZodISODateTime:()=>Sr,ZodISODuration:()=>kr,
ZodISOTime:()=>wr,ZodInstanceOf:()=>tv,ZodIntersection:()=>Rg,ZodIssueCode:()=>nv,ZodJWT:()=>fu,ZodKSUID:()=>au,ZodLazy:()=>Wg,
ZodLiteral:()=>Og,ZodMAC:()=>fg,ZodMap:()=>Tg,ZodNaN:()=>Jg,ZodNanoID:()=>tu,ZodNever:()=>Sg,ZodNonOptional:()=>bu,ZodNull:()=>_g,
ZodNullable:()=>Ag,ZodNumber:()=>yo,ZodNumberFormat:()=>mn,ZodObject:()=>sa,ZodOptional:()=>ua,ZodPipe:()=>la,ZodPrefault:()=>qg,
ZodPreprocess:()=>Hg,ZodPromise:()=>Xg,ZodReadonly:()=>Bg,ZodRealError:()=>_t,ZodRecord:()=>fo,ZodSet:()=>xg,ZodString:()=>go,
ZodStringFormat:()=>Ae,ZodSuccess:()=>Vg,ZodSymbol:()=>vg,ZodTemplateLiteral:()=>Gg,ZodTransform:()=>Ng,ZodTuple:()=>Pg,
ZodType:()=>we,ZodULID:()=>ou,ZodURL:()=>ia,ZodUUID:()=>Zt,ZodUndefined:()=>yg,ZodUnion:()=>ca,ZodUnknown:()=>$g,ZodVoid:()=>zg,
ZodXID:()=>iu,ZodXor:()=>kg,_ZodString:()=>Wc,_default:()=>Mg,_function:()=>oS,any:()=>gu,array:()=>M,base64:()=>b$,base64url:()=>$$,
bigint:()=>C$,boolean:()=>oe,catch:()=>Fg,check:()=>iS,cidrv4:()=>y$,cidrv6:()=>_$,clone:()=>je,codec:()=>eS,coerce:()=>ha,
compile:()=>Ef,config:()=>Ze,core:()=>er,creditCard:()=>z$,cuid:()=>l$,cuid2:()=>d$,currencyCode:()=>E$,custom:()=>aS,date:()=>L$,
decode:()=>sg,decodeAsync:()=>ug,deepPartial:()=>yS,describe:()=>sS,discriminatedUnion:()=>Ir,e164:()=>S$,email:()=>Yc,emoji:()=>c$,
encode:()=>ag,encodeAsync:()=>cg,endsWith:()=>ro,enum:()=>ge,exactOptional:()=>Cg,file:()=>W$,flattenError:()=>Pi,float32:()=>x$,
float64:()=>O$,formatError:()=>Ei,fromJSONSchema:()=>gS,function:()=>oS,getDiscriminatedOption:()=>Xp,getErrorMap:()=>hP,
globalRegistry:()=>rt,gt:()=>Lt,gte:()=>wt,guid:()=>r$,hash:()=>T$,hex:()=>P$,hostname:()=>R$,httpUrl:()=>s$,iban:()=>w$,
includes:()=>eo,input:()=>bS,instanceof:()=>uS,int:()=>Kc,int32:()=>j$,int64:()=>A$,intersection:()=>At,invertCodec:()=>tS,
ipv4:()=>h$,ipv6:()=>v$,iso:()=>Tt,json:()=>dS,jwt:()=>k$,keyof:()=>V$,ksuid:()=>f$,lazy:()=>Rr,length:()=>sn,literal:()=>q,
locales:()=>Gi,looseObject:()=>pe,looseRecord:()=>H$,lowercase:()=>Yn,lt:()=>Ut,lte:()=>zt,mac:()=>g$,map:()=>B$,maxLength:()=>an,
maxSize:()=>yr,memoizer:()=>Bi,meta:()=>cS,mime:()=>oo,minLength:()=>Qt,minSize:()=>Vt,multipleOf:()=>vr,nan:()=>Q$,nanoid:()=>u$,
nativeEnum:()=>G$,negative:()=>Mc,never:()=>vu,nonnegative:()=>Uc,nonoptional:()=>Lg,nonpositive:()=>qc,normalize:()=>io,
null:()=>Ft,nullable:()=>oa,nullish:()=>X$,number:()=>W,object:()=>T,optional:()=>ce,output:()=>$S,overwrite:()=>Ct,parse:()=>ng,
parseAsync:()=>og,partialRecord:()=>J$,pipe:()=>Gc,positive:()=>Dc,prefault:()=>Ug,preprocess:()=>tr,prettifyError:()=>nm,
promise:()=>nS,properties:()=>no,property:()=>Lc,readonly:()=>Kg,record:()=>ne,refine:()=>Qg,regex:()=>Xn,regexes:()=>Et,
registry:()=>mc,safeDecode:()=>dg,safeDecodeAsync:()=>pg,safeEncode:()=>lg,safeEncodeAsync:()=>mg,safeParse:()=>na,safeParseAsync:()=>ig,
set:()=>K$,setErrorMap:()=>fP,size:()=>on,slugify:()=>uo,startsWith:()=>to,strictObject:()=>Z$,string:()=>m,stringFormat:()=>I$,
stringbool:()=>lS,success:()=>Y$,superRefine:()=>ev,symbol:()=>M$,templateLiteral:()=>rS,toJSONSchema:()=>un,toLowerCase:()=>so,
toUpperCase:()=>co,toZod:()=>vi,transform:()=>yu,treeifyError:()=>rm,trim:()=>ao,tuple:()=>Eg,uint32:()=>N$,uint64:()=>D$,
ulid:()=>m$,undefined:()=>q$,union:()=>ie,unknown:()=>ue,uppercase:()=>Qn,url:()=>vo,util:()=>F,uuid:()=>n$,uuidv4:()=>o$,
uuidv6:()=>i$,uuidv7:()=>a$,validate:()=>Ti,validateAsync:()=>xi,void:()=>U$,withParser:()=>pc,xid:()=>p$,xor:()=>F$});var er={};Gt(er,{$ZodAny:()=>Vp,$ZodArray:()=>Kp,$ZodAsyncError:()=>vt,$ZodBase64:()=>Tp,$ZodBase64URL:()=>xp,$ZodBigInt:()=>Ys,
$ZodBigIntFormat:()=>Mp,$ZodBoolean:()=>Li,$ZodCIDRv4:()=>Pp,$ZodCIDRv6:()=>Ep,$ZodCUID:()=>gp,$ZodCUID2:()=>vp,$ZodCatch:()=>ff,
$ZodCheck:()=>De,$ZodCheckBigIntFormat:()=>Zm,$ZodCheckEndsWith:()=>tp,$ZodCheckGreaterThan:()=>As,$ZodCheckIncludes:()=>Qm,
$ZodCheckLengthEquals:()=>Gm,$ZodCheckLessThan:()=>Cs,$ZodCheckLowerCase:()=>Xm,$ZodCheckMaxLength:()=>Bm,$ZodCheckMaxSize:()=>Fm,
$ZodCheckMimeType:()=>op,$ZodCheckMinLength:()=>Km,$ZodCheckMinSize:()=>Jm,$ZodCheckMultipleOf:()=>Lm,$ZodCheckNumberFormat:()=>Vm,
$ZodCheckOverwrite:()=>ip,$ZodCheckProperties:()=>np,$ZodCheckProperty:()=>rp,$ZodCheckRegex:()=>Wm,$ZodCheckSizeEquals:()=>Hm,
$ZodCheckStartsWith:()=>ep,$ZodCheckStringFormat:()=>Hn,$ZodCheckUpperCase:()=>Ym,$ZodCodec:()=>Zi,$ZodCreditCard:()=>jp,
$ZodCustom:()=>$f,$ZodCustomStringFormat:()=>Ap,$ZodCyclicError:()=>ic,$ZodDate:()=>Hp,$ZodDefault:()=>lf,$ZodDiscriminatedUnion:()=>Yp,
$ZodE164:()=>Op,$ZodEmail:()=>lp,$ZodEmoji:()=>fp,$ZodEncodeError:()=>hr,$ZodEnum:()=>nf,$ZodError:()=>tm,$ZodExactOptional:()=>cf,
$ZodFile:()=>af,$ZodFunction:()=>_f,$ZodGUID:()=>cp,$ZodIBAN:()=>Np,$ZodIPv4:()=>kp,$ZodIPv6:()=>Ip,$ZodISODate:()=>Sp,$ZodISODateTime:()=>$p,
$ZodISODuration:()=>wp,$ZodISOTime:()=>zp,$ZodIntersection:()=>Qp,$ZodJWT:()=>Cp,$ZodKSUID:()=>bp,$ZodLazy:()=>Fi,$ZodLiteral:()=>of,
$ZodMAC:()=>Rp,$ZodMap:()=>tf,$ZodNaN:()=>hf,$ZodNanoID:()=>hp,$ZodNever:()=>Fp,$ZodNonOptional:()=>mf,$ZodNull:()=>Lp,$ZodNullable:()=>uf,
$ZodNumber:()=>Xs,$ZodNumberFormat:()=>Dp,$ZodObject:()=>m_,$ZodObjectJIT:()=>Gp,$ZodOptional:()=>ec,$ZodPipe:()=>tc,$ZodPrefault:()=>df,
$ZodPreprocess:()=>gf,$ZodPromise:()=>bf,$ZodReadonly:()=>vf,$ZodRealError:()=>yt,$ZodRecord:()=>ef,$ZodRegistry:()=>dc,
$ZodSet:()=>rf,$ZodString:()=>en,$ZodStringFormat:()=>Ne,$ZodSuccess:()=>pf,$ZodSymbol:()=>qp,$ZodTemplateLiteral:()=>yf,
$ZodTransform:()=>sf,$ZodTuple:()=>Qs,$ZodType:()=>_e,$ZodULID:()=>yp,$ZodURL:()=>pp,$ZodUUID:()=>up,$ZodUndefined:()=>Up,
$ZodUnion:()=>Vi,$ZodUnknown:()=>Zp,$ZodVoid:()=>Jp,$ZodXID:()=>_p,$ZodXor:()=>Wp,$brand:()=>Yd,$constructor:()=>N,$input:()=>kf,
$output:()=>wf,Doc:()=>Qr,INVALID:()=>dt,JSONSchema:()=>Qb,JSONSchemaGenerator:()=>Jc,NEVER:()=>Ri,TimePrecision:()=>Df,
URL_BAD_FORMAT:()=>dp,URL_UNPARSEABLE:()=>Ai,ZodCompileAsyncError:()=>Nt,ZodCompileUnsupportedError:()=>Ie,_any:()=>eh,_array:()=>sh,
_base64:()=>jc,_base64url:()=>Nc,_bigint:()=>Bf,_boolean:()=>Jf,_catch:()=>QR,_check:()=>Db,_cidrv4:()=>xc,_cidrv6:()=>Oc,
_coercedBigint:()=>Kf,_coercedBoolean:()=>Hf,_coercedDate:()=>ih,_coercedNumber:()=>qf,_coercedString:()=>jf,_creditCard:()=>Cf,
_cuid:()=>wc,_cuid2:()=>kc,_custom:()=>uh,_date:()=>oh,_decode:()=>ws,_decodeAsync:()=>Is,_default:()=>WR,_discriminatedUnion:()=>MR,
_e164:()=>Cc,_email:()=>gc,_emoji:()=>Sc,_encode:()=>zs,_encodeAsync:()=>ks,_endsWith:()=>ro,_enum:()=>FR,_file:()=>ch,_float32:()=>Lf,
_float64:()=>Vf,_gt:()=>Lt,_gte:()=>wt,_guid:()=>vc,_iban:()=>Af,_includes:()=>eo,_int:()=>Uf,_int32:()=>Zf,_int64:()=>Gf,
_intersection:()=>qR,_ipv4:()=>Ec,_ipv6:()=>Tc,_isoDate:()=>Yi,_isoDateTime:()=>Xi,_isoDuration:()=>ea,_isoTime:()=>Qi,_jwt:()=>Ac,
_ksuid:()=>Pc,_lazy:()=>nP,_length:()=>sn,_literal:()=>HR,_lowercase:()=>Yn,_lt:()=>Ut,_lte:()=>zt,_mac:()=>Nf,_map:()=>VR,
_max:()=>zt,_maxLength:()=>an,_maxSize:()=>yr,_mime:()=>oo,_min:()=>wt,_minLength:()=>Qt,_minSize:()=>Vt,_multipleOf:()=>vr,
_nan:()=>ah,_nanoid:()=>zc,_nativeEnum:()=>JR,_negative:()=>Mc,_never:()=>rh,_nonnegative:()=>Uc,_nonoptional:()=>XR,_nonpositive:()=>qc,
_normalize:()=>io,_null:()=>Qf,_nullable:()=>GR,_number:()=>Mf,_optional:()=>KR,_overwrite:()=>Ct,_parse:()=>Vn,_parseAsync:()=>Zn,
_pipe:()=>eP,_positive:()=>Dc,_promise:()=>oP,_properties:()=>no,_property:()=>Lc,_readonly:()=>tP,_record:()=>LR,_refine:()=>lh,
_regex:()=>Xn,_safeDecode:()=>Ps,_safeDecodeAsync:()=>Ts,_safeEncode:()=>Rs,_safeEncodeAsync:()=>Es,_safeParse:()=>Fn,_safeParseAsync:()=>Jn,
_set:()=>ZR,_size:()=>on,_slugify:()=>uo,_startsWith:()=>to,_string:()=>Of,_stringFormat:()=>cn,_stringbool:()=>fh,_success:()=>YR,
_superRefine:()=>dh,_symbol:()=>Xf,_templateLiteral:()=>rP,_toLowerCase:()=>so,_toUpperCase:()=>co,_transform:()=>BR,_trim:()=>ao,
_tuple:()=>UR,_uint32:()=>Ff,_uint64:()=>Wf,_ulid:()=>Ic,_undefined:()=>Yf,_union:()=>AR,_unknown:()=>th,_uppercase:()=>Qn,
_url:()=>Wi,_uuid:()=>yc,_uuidv4:()=>_c,_uuidv6:()=>bc,_uuidv7:()=>$c,_void:()=>nh,_xid:()=>Rc,_xor:()=>DR,base64Charset:()=>Hs,
base64urlCharset:()=>Ui,canParseURL:()=>mp,clone:()=>je,compile:()=>Ef,compileFn:()=>fc,config:()=>Ze,createStandardJSONSchemaMethod:()=>lo,
createToJSONSchemaMethod:()=>gh,decode:()=>D0,decodeAsync:()=>q0,describe:()=>mh,encode:()=>A0,encodeAsync:()=>M0,extractDefs:()=>br,
finalize:()=>$r,flattenError:()=>Pi,formatError:()=>Ei,getDiscriminatedOption:()=>Xp,globalConfig:()=>Xe,globalRegistry:()=>rt,
handleUnrepresentable:()=>Ke,initializeContext:()=>_r,isBackEdge:()=>sc,isRecursiveSchema:()=>ac,isValidBase64:()=>qi,isValidBase64URL:()=>Bs,
isValidCIDRv6:()=>Js,isValidCreditCard:()=>Ks,isValidIBAN:()=>Gs,isValidIPv6:()=>Mi,isValidJWT:()=>Ws,locales:()=>Gi,memoizer:()=>Bi,
mergeValues:()=>Bn,meta:()=>ph,parse:()=>$s,parseAsync:()=>Ss,parseURLObject:()=>u_,prettifyError:()=>nm,process:()=>Ce,
processSchema:()=>Ce,regexes:()=>Et,registry:()=>mc,safeDecode:()=>L0,safeDecodeAsync:()=>Z0,safeEncode:()=>U0,safeEncodeAsync:()=>V0,
safeParse:()=>x0,safeParseAsync:()=>O0,standardProps:()=>Ls,stripTabAndNewline:()=>Di,toDotPath:()=>Vy,toJSONSchema:()=>un,
toZod:()=>vi,treeifyError:()=>rm,urlHostnameOk:()=>Zs,urlProtocolOk:()=>Fs,util:()=>F,validate:()=>Ti,validateAsync:()=>xi,
validateURL:()=>Vs,version:()=>ap,withParser:()=>pc});var F={};Gt(F,{BIGINT_FORMAT_RANGES:()=>Si,CONSTANT_CATCH:()=>_s,Class:()=>Vd,NUMBER_FORMAT_RANGES:()=>$i,aborted:()=>lt,
allowsEval:()=>Jd,assert:()=>Xw,assertEqual:()=>Bw,assertIs:()=>Gw,assertNever:()=>Ww,assertNotEqual:()=>Kw,assignProp:()=>tt,
attachSchema:()=>zi,base64ToUint8Array:()=>Ay,base64urlToUint8Array:()=>g0,cached:()=>Mn,captureStackTrace:()=>vs,cleanEnum:()=>h0,
cleanRegex:()=>Xt,clone:()=>je,cloneDef:()=>e0,codePointLength:()=>Xr,constantCatch:()=>Wd,createTransparentProxy:()=>a0,
defineLazy:()=>Zd,defineLazyInternal:()=>ke,derived:()=>b0,esc:()=>ut,escapeRegex:()=>Pt,explicitlyAborted:()=>Kd,extend:()=>u0,
finalizeIssue:()=>gt,floatSafeRemainder:()=>yi,getElementAtPath:()=>t0,getEnumValues:()=>An,getLengthableOrigin:()=>ki,getParsedType:()=>i0,
getSizableOrigin:()=>wi,hexToUint8Array:()=>y0,hide:()=>Ii,installLazyProp:()=>w0,isObject:()=>Wr,isPlainObject:()=>Rt,issue:()=>Ln,
joinValues:()=>A,jsonStringifyReplacer:()=>Dn,members:()=>Gd,merge:()=>d0,mergeDefs:()=>jt,normalizeParams:()=>X,nullish:()=>gs,
numKeys:()=>o0,objectClone:()=>Yw,omit:()=>c0,optionalKeys:()=>Bd,own:()=>fr,parsedType:()=>H,partial:()=>m0,pick:()=>s0,
prefixIssues:()=>ht,primitiveTypes:()=>Hd,promiseAllObject:()=>r0,propertyKeyTypes:()=>bi,randomString:()=>n0,rawShape:()=>qn,
required:()=>p0,safeExtend:()=>l0,shallowClone:()=>_i,sizeCaps:()=>Un,slugify:()=>Fd,stringifyPrimitive:()=>J,toZod:()=>vi,
uint8ArrayToBase64:()=>Dy,uint8ArrayToBase64url:()=>v0,uint8ArrayToHex:()=>_0,unwrapMessage:()=>Cn});function Bw(e){return e}function Kw(e){return e}function vi(){return e=>e}function Gw(e){}function Ww(e){throw new Error(
"Unexpected value in exhaustive check")}function Xw(e){}function An(e){let t=Object.values(e).filter(i=>typeof i=="numbe\
r");return Object.entries(e).filter(([i,r])=>t.indexOf(+i)===-1).map(([i,r])=>r)}function A(e,t="|"){return e.map(n=>J(n)).
join(t)}function Dn(e,t){return typeof t=="bigint"?t.toString():t}var Ld=class{constructor(t){this._getter=t,this._value=
void 0}get value(){let t=this._getter;return t!==void 0&&(this._value=t(),this._getter=void 0),this._value}};function Mn(e){
return new Ld(e)}function gs(e){return e==null}function Xt(e){let t=e.startsWith("^")?1:0,n=e.endsWith("$")?e.length-1:e.
length;return e.slice(t,n)}function yi(e,t){let n=e/t,i=Math.round(n),r=4*Number.EPSILON*Math.max(Math.abs(n),1);return Math.
abs(n-i)<r?0:n-i}var Oy=Symbol("evaluating");function Zd(e,t,n){let i;Object.defineProperty(e,t,{get(){if(i!==Oy)return i===
void 0&&(i=Oy,i=n()),i},set(r){Object.defineProperty(e,t,{value:r})},configurable:!0})}function Yw(e){return Object.create(
Object.getPrototypeOf(e),Object.getOwnPropertyDescriptors(e))}function tt(e,t,n){Object.defineProperty(e,t,{value:n,writable:!0,
enumerable:!0,configurable:!0})}function qn(e){let t=Object.getOwnPropertyDescriptor(e,"shape");return t?.get?t.get.raw:
t?.value}function Wt(e){return qn(e._zod.def)??e._zod.def.shape}function jy(e,t,n){Object.defineProperty(e,t,{get(){let i=n();
return tt(this,t,i),i},enumerable:!0,configurable:!0})}function Ny(e,t,n){t in e?tt(e,t,n):e[t]=n}function Gr(e,t,n,i){let r=Wt(
t);for(let o of n){let a=Object.getOwnPropertyDescriptor(r,o);a.enumerable&&(a.get?jy(e,o,()=>{let s=t._zod.def.shape[o];
return i?i(s,o):s}):Ny(e,o,i?i(a.value,o):a.value))}}function Qw(e,t){for(let n of Reflect.ownKeys(t)){let i=Object.getOwnPropertyDescriptor(
t,n);i.enumerable&&(i.get?jy(e,n,()=>t[n]):Ny(e,n,i.value))}}function jt(...e){let t={};for(let n of e){let i=Object.getOwnPropertyDescriptors(
n);Object.assign(t,i)}return Object.defineProperties({},t)}function e0(e){return jt(e._zod.def)}function t0(e,t){return t?
t.reduce((n,i)=>n?.[i],e):e}function r0(e){let t=Object.keys(e),n=t.map(i=>e[i]);return Promise.all(n).then(i=>{let r={};
for(let o=0;o<t.length;o++)r[t[o]]=i[o];return r})}function n0(e=10){let t="abcdefghijklmnopqrstuvwxyz",n="";for(let i=0;i<
e;i++)n+=t[Math.floor(Math.random()*t.length)];return n}function ut(e){return JSON.stringify(e)}function Fd(e){return e.
toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}var vs="captureStackTrace"in
Error?Error.captureStackTrace:(...e)=>{};function Wr(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}var Jd=Mn(
()=>{if(Xe.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{let e=Function;return new e(
""),!0}catch{return!1}});function Rt(e){if(Wr(e)===!1)return!1;let t=e.constructor;if(t===void 0||typeof t!="function")return!0;
let n=t.prototype;return!(Wr(n)===!1||Object.prototype.hasOwnProperty.call(n,"isPrototypeOf")===!1)}function _i(e){return Rt(
e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}function o0(e){let t=0;for(let n in e)
Object.prototype.hasOwnProperty.call(e,n)&&t++;return t}var i0=e=>{let t=typeof e;switch(t){case"undefined":return"undef\
ined";case"string":return"string";case"number":return Number.isNaN(e)?"nan":"number";case"boolean":return"boolean";case"\
function":return"function";case"bigint":return"bigint";case"symbol":return"symbol";case"object":return Array.isArray(e)?
"array":e===null?"null":e.then&&typeof e.then=="function"&&e.catch&&typeof e.catch=="function"?"promise":typeof Map<"u"&&
e instanceof Map?"map":typeof Set<"u"&&e instanceof Set?"set":typeof Date<"u"&&e instanceof Date?"date":typeof File<"u"&&
e instanceof File?"file":"object";default:throw new Error(`Unknown data type: ${t}`)}},bi=new Set(["string","number","sy\
mbol"]),Hd=new Set(["string","number","bigint","boolean","symbol","undefined"]);function Pt(e){return e.replace(/[.*+?^${}()|[\]\\]/g,
"\\$&")}function je(e,t,n){let i=new e._zod.constr(t??e._zod.def);return(!t||n?.parent)&&(i._zod.parent=e),i}function X(e){
let t=e;if(!t)return{};if(typeof t=="string")return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw new Error(
"Cannot specify both `message` and `error` params");t.error=t.message}return delete t.message,typeof t.error=="string"?{
...t,error:()=>t.error}:t}function a0(e){let t;return new Proxy({},{get(n,i,r){return t??(t=e()),Reflect.get(t,i,r)},set(n,i,r,o){
return t??(t=e()),Reflect.set(t,i,r,o)},has(n,i){return t??(t=e()),Reflect.has(t,i)},deleteProperty(n,i){return t??(t=e()),
Reflect.deleteProperty(t,i)},ownKeys(n){return t??(t=e()),Reflect.ownKeys(t)},getOwnPropertyDescriptor(n,i){return t??(t=
e()),Reflect.getOwnPropertyDescriptor(t,i)},defineProperty(n,i,r){return t??(t=e()),Reflect.defineProperty(t,i,r)}})}function J(e){
return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function Bd(e){return Object.keys(e).filter(
t=>e[t]._zod.optin!==void 0&&e[t]._zod.optout==="optional")}var $i={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],
int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.
MAX_VALUE,Number.MAX_VALUE]},Si={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),
BigInt("18446744073709551615")]};function s0(e,t){let n=e._zod.def,i=n.checks;if(i&&i.length>0)throw new Error(".pick() \
cannot be used on object schemas containing refinements");let o={};return Gr(o,e,ys(e,t)),je(e,jt(n,{shape:o,checks:[]}))}
function ys(e,t){let n=Wt(e),i=[];for(let r of Reflect.ownKeys(t)){if(!Object.getOwnPropertyDescriptor(n,r)?.enumerable)
throw new Error(`Unrecognized key: "${String(r)}"`);t[r]&&i.push(r)}return i}function c0(e,t){let n=e._zod.def,i=n.checks;
if(i&&i.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");let o=new Set(ys(e,t)),
a={};return Gr(a,e,Reflect.ownKeys(Wt(e)).filter(s=>!o.has(s))),je(e,jt(n,{shape:a,checks:[]}))}function u0(e,t){if(!Rt(
t))throw new Error("Invalid input to extend: expected a plain object");let n=e._zod.def.checks;if(n&&n.length>0){let r=Wt(
e);for(let o of Reflect.ownKeys(t))if(Object.getOwnPropertyDescriptor(r,o)!==void 0)throw new Error("Cannot overwrite ke\
ys on object schemas containing refinements. Use `.safeExtend()` instead.")}return je(e,jt(e._zod.def,{shape:Cy(e,t)}))}
function Cy(e,t){let n={};return Gr(n,e,Reflect.ownKeys(Wt(e))),Qw(n,t),n}function l0(e,t){if(!Rt(t))throw new Error("In\
valid input to safeExtend: expected a plain object");return je(e,jt(e._zod.def,{shape:Cy(e,t)}))}function d0(e,t){if(!t?.
_zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .saf\
eExtend() instead.");let n={};Gr(n,e,Reflect.ownKeys(Wt(e))),Gr(n,t,Reflect.ownKeys(Wt(t)));let i=jt(e._zod.def,{shape:n,
get catchall(){return t._zod.def.catchall},checks:t._zod.def.checks??[]});return je(e,i)}function m0(e,t,n,i="partial"){
let o=t._zod.def.checks;if(o&&o.length>0)throw new Error(`.${i}() cannot be used on object schemas containing refinement\
s`);let s=n?new Set(ys(t,n)):void 0,c={};return Gr(c,t,Reflect.ownKeys(Wt(t)),e&&((u,l)=>s&&!s.has(l)?u:new e({type:"opt\
ional",innerType:u}))),je(t,jt(t._zod.def,{shape:c,checks:[]}))}function p0(e,t,n){let i=n?new Set(ys(t,n)):void 0,r={};
return Gr(r,t,Reflect.ownKeys(Wt(t)),(o,a)=>i&&!i.has(a)?o:new e({type:"nonoptional",innerType:o})),je(t,jt(t._zod.def,{
shape:r}))}function lt(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue!==!0)
return!0;return!1}function Kd(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue===
!1)return!0;return!1}function ht(e,t){return t.map(n=>{var i;return(i=n).path??(i.path=[]),n.path.unshift(e),n})}function Cn(e){
return typeof e=="string"?e:e?.message}function Un(e){let t=[];for(let n of e??[]){let i=n._zod.def;if(!/_(length|size)$|_equals$/.
test(i.check))break;let r=i.maximum??i.length??i.size;r>=0&&t.push([r,n])}return t}function zi(e,t,n){var i;for(let r=t;r<
e.length;r++)(i=e[r]).schema??(i.schema=n)}function gt(e,t,n){var i;let r=e.inst?._zod?.traits;r?.has("$ZodType")&&(r.has(
"$ZodCheck")?(i=e).schema??(i.schema=e.inst):e.schema=e.inst);let o=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,a=e.
message?e.message:Cn(e.inst?._zod.def?.error?.(e))??Cn(o?.(e))??Cn(t?.error?.(e))??Cn(n.customError?.(e))??Cn(n.localeError?.(
e))??"Invalid input",s={};for(let c of Object.keys(e))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__prot\
o__"||(s[c]=e[c]);return s.path??(s.path=[]),s.message=a,t?.reportInput&&(s.input=e.input),s}function wi(e){return e instanceof
Set?"set":e instanceof Map?"map":e instanceof File?"file":"unknown"}var f0=/[\uD800-\uDBFF]/;function Xr(e){let t=e.length;
if(!f0.test(e))return t;let n=t;for(let i=0;i<t-1;i++)(e.charCodeAt(i)&64512)===55296&&(e.charCodeAt(i+1)&64512)===56320&&
(n--,i++);return n}function ki(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function H(e){let t=typeof e;
switch(t){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))
return"array";let n=e;if(n&&Object.getPrototypeOf(n)!==Object.prototype&&"constructor"in n&&n.constructor)return n.constructor.
name}}return t}function Ln(...e){let[t,n,i]=e;return typeof t=="string"?{message:t,code:"custom",input:n,inst:i}:{...t}}
function h0(e){return Object.entries(e).filter(([t,n])=>Number.isNaN(Number.parseInt(t,10))).map(t=>t[1])}function Ay(e){
let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n}function Dy(e){let t="";
for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return btoa(t)}function g0(e){let t=e.replace(/-/g,"+").replace(
/_/g,"/"),n="=".repeat((4-t.length%4)%4);return Ay(t+n)}function v0(e){return Dy(e).replace(/\+/g,"-").replace(/\//g,"_").
replace(/=/g,"")}function y0(e){let t=e.replace(/^0x/,"");if(t.length%2!==0)throw new Error("Invalid hex string length");
let n=new Uint8Array(t.length/2);for(let i=0;i<t.length;i+=2)n[i/2]=Number.parseInt(t.slice(i,i+2),16);return n}function _0(e){
return Array.from(e).map(t=>t.toString(16).padStart(2,"0")).join("")}var Vd=class{constructor(...t){}};function Gd(e,t){
for(let n in t){let i=Object.getOwnPropertyDescriptor(t,n);i.get?Object.defineProperty(e,n,{...i,enumerable:!1}):$0(e,n,
i.value)}}function fr(e,t,n,i=!0){return Object.defineProperty(e,t,{configurable:!0,writable:!0,enumerable:i,value:n}),n}
function Ii(e,t,n){return fr(e,t,n,!1)}function b0(e,t){for(let n in e){let i=e[n];Object.defineProperty(t,n,{configurable:!0,
enumerable:!0,get(){return fr(this,n,i(this))},set(r){fr(this,n,r)}})}return t}function $0(e,t,n){Object.defineProperty(
e,t,{configurable:!0,get(){return this==null?n:fr(this,t,n.bind(this))},set(i){fr(this,t,i)}})}function S0(e,t){let n=Object.
getPrototypeOf(e);return t in n?void 0:n}var Ud,pr=!1,z0={configurable:!0,get(){pr=!0}};function ke(e,t,n){let i=Object.
getPrototypeOf(e._zod);if(t in i&&Ud!==e._zod){Ud=void 0;return}Ud=e._zod,Object.defineProperty(i,t,{configurable:!0,get(){
Object.defineProperty(this,t,z0);let r=pr;pr=!1;try{let o=n(this);return pr?delete this[t]:Object.defineProperty(this,t,
{configurable:!0,writable:!0,value:o}),pr=pr||r,o}catch(o){throw delete this[t],pr=pr||r,o}},set(r){Object.defineProperty(
this,t,{configurable:!0,writable:!0,value:r})}})}function w0(e,t,n,i){let r=S0(e,t);r&&Object.defineProperty(r,t,{configurable:!0,
get(){let o={configurable:!0,writable:!0,enumerable:i,value:void 0};return Object.defineProperty(this,t,o),o.value=n(this),
Object.defineProperty(this,t,o),o.value},set(o){Object.defineProperty(this,t,{configurable:!0,writable:!0,enumerable:i,value:o})}})}
var _s="~constantCatch";function Wd(e){let t=()=>e;return t[_s]=!0,t}var My,Ri=Object.freeze({status:"aborted"}),Xd={value:void 0,enumerable:!1},qy="captureStackTrace"in Error?Error:null;function k0(e){
let t=qy;if(t){let n=t.stackTraceLimit;if(typeof n=="number"){try{t.stackTraceLimit=0}catch{return qy=null,new e}try{return new e}finally{
t.stackTraceLimit=n}}}return new e}function N(e,t,n,i){let r={};function o(f){this.def=f,this.constr=d,this.traits=new Set}
o.prototype=r;let a=n,s=a&&new WeakSet;function c(f,g){if(f._zod){if(f._zod.traits.has(e))return}else{Xd.value=new o(g);
try{Object.defineProperty(f,"_zod",Xd)}finally{Xd.value=void 0}}if(f._zod.traits.add(e),t(f,g),s){let y=Object.getPrototypeOf(
f),b=f._zod.constr.prototype,v=y;for(;v&&v!==b;)v=Object.getPrototypeOf(v);let k=v??y;s.has(k)||(s.add(k),Gd(k,a))}let h=d.
prototype;for(let y in h)Object.prototype.hasOwnProperty.call(h,y)&&(y in f||(f[y]=h[y].bind(f)))}let u=i?.Parent??Object;
class l extends u{}Object.defineProperty(l,"name",{value:e});function d(f){let g=i?.Parent?k0(l):this;c(g,f);let h=g._zod.
deferred;if(h){for(let b of h)b();g._zod.deferred=void 0}let y=globalThis.__zod_globalConfig?.postProcessor;return y&&y(
g),g}return Object.defineProperty(d,"init",{value:c}),Object.defineProperty(d,Symbol.hasInstance,{value:f=>i?.Parent&&f instanceof
i.Parent?!0:f?._zod?.traits?.has(e)}),Object.defineProperty(d,"name",{value:e}),d}var Yd=Symbol("zod_brand"),vt=class extends Error{constructor(){
super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}},hr=class extends Error{constructor(t){
super(`Encountered unidirectional transform during encode: ${t}`),this.name="ZodEncodeError"}};(My=globalThis).__zod_globalConfig??
(My.__zod_globalConfig={});var Xe=globalThis.__zod_globalConfig;function Ze(e){return e&&Object.assign(Xe,e),Xe}function I0(){let e=this._zod;return e.message??(e.message=JSON.stringify(e.def,Dn,2)),e.message}function R0(e){this._zod.
message=e}var P0={get:I0,set:R0,enumerable:!0,configurable:!0},em={value:void 0,enumerable:!1},Uy=new WeakSet([Object.prototype,
Error.prototype]),Ly=(e,t)=>{e.name="$ZodError",em.value=t,Object.defineProperty(e,"issues",em),em.value=void 0,Object.defineProperty(
e,"message",P0);let n=Object.getPrototypeOf(e);Uy.has(n)||(Uy.add(n),Object.defineProperty(n,"toString",{configurable:!0,
enumerable:!1,get(){let i=()=>this.message;return Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0}),
i},set(i){Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0})}}))},tm=N("$ZodError",Ly),yt=N("$\
ZodError",Ly,void 0,{Parent:Error});function E0(e,t,n){return Object.prototype.hasOwnProperty.call(e,t)||(t==="__proto__"?
Object.defineProperty(e,t,{value:n(),writable:!0,enumerable:!0,configurable:!0}):e[t]=n()),e[t]}function Pi(e,t=n=>n.message){
let n={},i=[];for(let r of e.issues)r.path.length>0?E0(n,r.path[0],()=>[]).push(t(r)):i.push(t(r));return{formErrors:i,fieldErrors:n}}
function Ei(e,t=n=>n.message){let n={_errors:[]},i=(r,o=[])=>{for(let a of r.issues)if(a.code==="invalid_union"&&a.errors.
length)a.errors.map(s=>i({issues:s},[...o,...a.path]));else if(a.code==="invalid_key")i({issues:a.issues},[...o,...a.path]);else if(a.
code==="invalid_element")i({issues:a.issues},[...o,...a.path]);else{let s=[...o,...a.path];if(s.length===0)n._errors.push(
t(a));else{let c=n,u=0;for(;u<s.length;){let l=s[u],d=u===s.length-1;if(l==="_errors"){d&&c._errors.push(t(a)),u++;continue}
Object.prototype.hasOwnProperty.call(c,l)||Object.defineProperty(c,l,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});
let f=c[l];d&&f._errors.push(t(a)),c=f,u++}}}};return i(e),n}function rm(e,t=n=>n.message){let n={errors:[]},i=(r,o=[])=>{
var a;for(let s of r.issues)if(s.code==="invalid_union"&&s.errors.length)s.errors.map(c=>i({issues:c},[...o,...s.path]));else if(s.
code==="invalid_key")i({issues:s.issues},[...o,...s.path]);else if(s.code==="invalid_element")i({issues:s.issues},[...o,
...s.path]);else{let c=[...o,...s.path];if(c.length===0){n.errors.push(t(s));continue}let u=n,l=0;for(;l<c.length;){let d=c[l],
f=l===c.length-1;typeof d=="string"?(u.properties??(u.properties={}),Object.prototype.hasOwnProperty.call(u.properties,d)||
Object.defineProperty(u.properties,d,{value:{errors:[]},enumerable:!0,writable:!0,configurable:!0}),u=u.properties[d]):(u.
items??(u.items=[]),(a=u.items)[d]??(a[d]={errors:[]}),u=u.items[d]),f&&u.errors.push(t(s)),l++}}};return i(e),n}function Vy(e){
let t=[],n=e.map(i=>typeof i=="object"?i.key:i);for(let i of n)typeof i=="number"?t.push(`[${i}]`):typeof i=="symbol"?t.
push(`[${JSON.stringify(String(i))}]`):/[^\w$]/.test(i)?t.push(`[${JSON.stringify(i)}]`):(t.length&&t.push("."),t.push(i));
return t.join("")}function nm(e){let t=[],n=[...e.issues].sort((i,r)=>(i.path??[]).length-(r.path??[]).length);for(let i of n)
t.push(`\u2716 ${i.message}`),i.path?.length&&t.push(`  \u2192 at ${Vy(i.path)}`);return t.join(`
`)}function bs(e,t){return{callee:t?.callee??e,Err:t?.Err}}var Vn=e=>{let t=(n,i,r,o)=>{let a=r?{...r,async:!1}:{async:!1},
s=n._zod.run({value:i,issues:[]},a);if(s instanceof Promise)throw new vt;if(s.issues.length){let c=new(o?.Err??e)(s.issues.
map(u=>gt(u,a,Ze())));throw vs(c,o?.callee??t),c}return s.value};return t},$s=Vn(yt),Zn=e=>{let t=async(n,i,r,o)=>{let a=r?
{...r,async:!0}:{async:!0},s=n._zod.run({value:i,issues:[]},a);if(s instanceof Promise&&(s=await s),s.issues.length){let c=new(o?.
Err??e)(s.issues.map(u=>gt(u,a,Ze())));throw vs(c,o?.callee??t),c}return s.value};return t},Ss=Zn(yt),Fn=e=>(t,n,i)=>{let r=i?
{...i,async:!1}:{async:!1},o=t._zod.run({value:n,issues:[]},r);if(o instanceof Promise)throw new vt;return o.issues.length?
Zy(e,o.issues,r):{success:!0,data:o.value}},x0=Fn(yt);function Zy(e,t,n){let i;return{success:!1,get error(){return i||(i=
new e(t.map(r=>gt(r,n,Ze()))),t=void 0,n=void 0),i},set error(r){i=r,t=void 0,n=void 0}}}var Jn=e=>async(t,n,i)=>{let r=i?
{...i,async:!0}:{async:!0},o=t._zod.run({value:n,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length?
Zy(e,o.issues,r):{success:!0,data:o.value}},O0=Jn(yt),j0=Symbol.for("zod.compile.invalid"),N0=Symbol.for("zod.compile.fa\
llback"),Ti=((e,t,n)=>{let i=e._zod.bag.validator;if(i!==void 0){if(i(t)!==j0)return!0;if(i.definite===!0&&n===void 0)return!1}
return C0(e,t,n)});function C0(e,t,n){let i=n?{...n,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},r=e._zod.bag.fallbackRun,
o;if(r?(i[N0]=!0,o=r({value:t,issues:[]},i)):o=e._zod.run({value:t,issues:[]},i),o instanceof Promise)throw new vt;return o.
issues.length===0}var xi=async(e,t,n)=>{let i=n?{...n,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0},r=e._zod.run({value:t,
issues:[]},i);return r instanceof Promise&&(r=await r),r.issues.length===0},zs=e=>{let t=Vn(e),n=(i,r,o,a)=>{let s=o?{...o,
direction:"backward"}:{direction:"backward"};return t(i,r,s,bs(n,a))};return n},A0=zs(yt),ws=e=>{let t=Vn(e),n=(i,r,o,a)=>t(
i,r,o,bs(n,a));return n},D0=ws(yt),ks=e=>{let t=Zn(e),n=async(i,r,o,a)=>{let s=o?{...o,direction:"backward"}:{direction:"\
backward"};return await t(i,r,s,bs(n,a))};return n},M0=ks(yt),Is=e=>{let t=Zn(e),n=async(i,r,o,a)=>await t(i,r,o,bs(n,a));
return n},q0=Is(yt),Rs=e=>(t,n,i)=>{let r=i?{...i,direction:"backward"}:{direction:"backward"};return Fn(e)(t,n,r)},U0=Rs(
yt),Ps=e=>(t,n,i)=>Fn(e)(t,n,i),L0=Ps(yt),Es=e=>async(t,n,i)=>{let r=i?{...i,direction:"backward"}:{direction:"backward"};
return Jn(e)(t,n,r)},V0=Es(yt),Ts=e=>async(t,n,i)=>Jn(e)(t,n,i),Z0=Ts(yt);var Et={};Gt(Et,{anyString:()=>Tm,base64:()=>$m,base64url:()=>Sm,bigint:()=>Om,boolean:()=>jm,browserEmail:()=>X0,cidrv4:()=>_m,
cidrv6:()=>bm,creditCard:()=>xs,cuid:()=>im,cuid2:()=>am,currencyCode:()=>Im,date:()=>Rm,datetime:()=>Em,domain:()=>wm,duration:()=>mm,
e164:()=>km,email:()=>fm,emoji:()=>hm,extendedDuration:()=>F0,guid:()=>pm,hex:()=>Mm,hostname:()=>zm,html5Email:()=>K0,httpProtocol:()=>Oi,
iban:()=>Os,idnEmail:()=>W0,integer:()=>ji,ipv4:()=>gm,ipv6:()=>vm,ksuid:()=>um,lowercase:()=>Am,mac:()=>ym,md5_base64:()=>tk,
md5_base64url:()=>rk,md5_hex:()=>ek,nanoid:()=>lm,nanoidOfLength:()=>dm,null:()=>Nm,number:()=>Yt,rfc5322Email:()=>G0,sha1_base64:()=>ok,
sha1_base64url:()=>ik,sha1_hex:()=>nk,sha256_base64:()=>sk,sha256_base64url:()=>ck,sha256_hex:()=>ak,sha384_base64:()=>lk,
sha384_base64url:()=>dk,sha384_hex:()=>uk,sha512_base64:()=>pk,sha512_base64url:()=>fk,sha512_hex:()=>mk,string:()=>xm,time:()=>Pm,
ulid:()=>sm,undefined:()=>Cm,unicodeEmail:()=>Fy,uppercase:()=>Dm,uuid:()=>Yr,uuid4:()=>J0,uuid6:()=>H0,uuid7:()=>B0,xid:()=>cm});var im=/^[cC][0-9a-z]{6,}$/,am=/^[0-9a-z]+$/,sm=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,cm=/^[0-9a-vA-V]{20}$/,um=/^[A-Za-z0-9]{27}$/,
lm=/^[a-zA-Z0-9_-]{21}$/;function dm(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}var mm=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
F0=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
pm=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Yr=e=>e?new RegExp(`^([0-9a-fA-F]{8\
}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
J0=Yr(4),H0=Yr(6),B0=Yr(7),fm=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
K0=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
G0=/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
Fy=/^[^\s@"]{1,64}@[^\s@]{1,255}$/u,W0=Fy,X0=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
Y0="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function hm(){return new RegExp(Y0,"u")}var gm=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
vm=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
ym=e=>{let t=Pt(e??":");return new RegExp(`^(?:[0-9A-F]{2}${t}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${t}){5}[0-9a-f]{2}$`)},_m=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
bm=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
$m=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Sm=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,
zm=/^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
wm=/^(?=.{1,253}$)([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/,Oi=/^https?$/,km=/^\+[1-9]\d{6,14}$/,
xs=/^\d(?:[ -]?\d){11,18}$/,Im=/^(?:AED|AFN|ALL|AMD|AOA|ARS|AUD|AWG|AZN|BAM|BBD|BDT|BHD|BIF|BMD|BND|BOB|BOV|BRL|BSD|BTN|BWP|BYN|BZD|CAD|CDF|CHE|CHF|CHW|CLF|CLP|CNY|COP|COU|CRC|CUP|CVE|CZK|DJF|DKK|DOP|DZD|EGP|ERN|ETB|EUR|FJD|FKP|GBP|GEL|GHS|GIP|GMD|GNF|GTQ|GYD|HKD|HNL|HTG|HUF|IDR|ILS|INR|IQD|IRR|ISK|JMD|JOD|JPY|KES|KGS|KHR|KMF|KPW|KRW|KWD|KYD|KZT|LAK|LBP|LKR|LRD|LSL|LYD|MAD|MDL|MGA|MKD|MMK|MNT|MOP|MRU|MUR|MVR|MWK|MXN|MXV|MYR|MZN|NAD|NGN|NIO|NOK|NPR|NZD|OMR|PAB|PEN|PGK|PHP|PKR|PLN|PYG|QAR|RON|RSD|RUB|RWF|SAR|SBD|SCR|SDG|SEK|SGD|SHP|SLE|SOS|SRD|SSP|STN|SVC|SYP|SZL|THB|TJS|TMT|TND|TOP|TRY|TTD|TWD|TZS|UAH|UGX|USD|USN|UYI|UYU|UYW|UZS|VED|VES|VND|VUV|WST|XAD|XAF|XAG|XAU|XBA|XBB|XBC|XBD|XCD|XCG|XDR|XOF|XPD|XPF|XPT|XSU|XTS|XUA|XXX|YER|ZAR|ZMW|ZWG)$/,
Os=/^[A-Z]{2}(?!00|01|99)\d{2}[A-Z0-9]{11,30}$/,Jy="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[1357\
9][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|\
1\\d|2[0-8])))";function Q0(e){return new RegExp(`^${e}$`)}var Rm=Q0(Jy);function om(e){let t="(?:[01]\\d|2[0-3]):[0-5]\\d";
return typeof e.precision=="number"?e.precision===-1?`${t}`:e.precision===0?`${t}:[0-5]\\d`:`${t}:[0-5]\\d\\.\\d{${e.precision}\
}`:e.seconds?`${t}:[0-5]\\d(?:\\.\\d+)?`:`${t}(?::[0-5]\\d(?:\\.\\d+)?)?`}function Pm(e){return new RegExp(`^${om(e)}$`)}
function Em(e){let t=["Z"];e.offset&&t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");let n=`${om({precision:e.precision,seconds:!0})}\
(?:${t.join("|")})`,i=e.local?`${n}|${om({precision:e.precision})}`:n;return new RegExp(`^${Jy}T(?:${i})$`)}var Tm=/^[\s\S]{0,}$/,
xm=e=>{let t=e?`[\\s\\S]{${e?.minimum??0},${e?.maximum??""}}`:"[\\s\\S]*";return new RegExp(`^${t}$`)},Om=/^-?\d+n?$/,ji=/^-?\d+$/,
Yt=/^-?\d+(?:\.\d+)?$/,jm=/^(?:true|false)$/i,Nm=/^null$/i;var Cm=/^undefined$/i;var Am=/^[^A-Z]*$/,Dm=/^[^a-z]*$/,Mm=/^[0-9a-fA-F]*$/;function Ni(e,t){return new RegExp(`^[A-Za-z0-9+/]{${e}}${t}$`)}function Ci(e){
return new RegExp(`^[A-Za-z0-9_-]{${e}}$`)}var ek=/^[0-9a-fA-F]{32}$/,tk=Ni(22,"=="),rk=Ci(22),nk=/^[0-9a-fA-F]{40}$/,ok=Ni(
27,"="),ik=Ci(27),ak=/^[0-9a-fA-F]{64}$/,sk=Ni(43,"="),ck=Ci(43),uk=/^[0-9a-fA-F]{96}$/,lk=Ni(64,""),dk=Ci(64),mk=/^[0-9a-fA-F]{128}$/,
pk=Ni(86,"=="),fk=Ci(86);var De=N("$ZodCheck",(e,t)=>{var n;e._zod??(e._zod={}),e._zod.def=t,(n=e._zod).onattach??(n.onattach=[])}),qm=e=>{let t=e.
value;return!gs(t)&&t.size!==void 0},Um=e=>{let t=e.value;return!gs(t)&&t.length!==void 0},js={number:"number",bigint:"b\
igint",object:"date"},Cs=N("$ZodCheckLessThan",(e,t)=>{De.init(e,t);let n=js[typeof t.value];e._zod.check=i=>{(t.inclusive?
i.value<=t.value:i.value<t.value)||i.issues.push({origin:js[typeof i.value]??n,code:"too_big",maximum:typeof t.value=="o\
bject"?t.value.getTime():t.value,input:i.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),As=N("$ZodCheckGreate\
rThan",(e,t)=>{De.init(e,t);let n=js[typeof t.value];e._zod.check=i=>{(t.inclusive?i.value>=t.value:i.value>t.value)||i.
issues.push({origin:js[typeof i.value]??n,code:"too_small",minimum:typeof t.value=="object"?t.value.getTime():t.value,input:i.
value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),Lm=N("$ZodCheckMultipleOf",(e,t)=>{De.init(e,t),e._zod.check=n=>{
if(typeof n.value!=typeof t.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof n.value==
"bigint"?t.value!==BigInt(0)&&n.value%t.value===BigInt(0):yi(n.value,t.value)===0)||n.issues.push({origin:typeof n.value,
code:"not_multiple_of",divisor:t.value,input:n.value,inst:e,continue:!t.abort})}}),Vm=N("$ZodCheckNumberFormat",(e,t)=>{
De.init(e,t),t.format=t.format||"float64";let n=t.format?.includes("int"),i=n?"int":"number",[r,o]=$i[t.format];e._zod.check=
a=>{let s=a.value;if(n){if(!Number.isInteger(s)){a.issues.push({expected:i,format:t.format,code:"invalid_type",continue:!1,
input:s,inst:e});return}if(!Number.isSafeInteger(s)){s>0?a.issues.push({input:s,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,
note:"Integers must be within the safe integer range.",inst:e,origin:i,inclusive:!0,continue:!t.abort}):a.issues.push({input:s,
code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:i,
inclusive:!0,continue:!t.abort});return}}s<r&&a.issues.push({origin:"number",input:s,code:"too_small",minimum:r,inclusive:!0,
inst:e,continue:!t.abort}),s>o&&a.issues.push({origin:"number",input:s,code:"too_big",maximum:o,inclusive:!0,inst:e,continue:!t.
abort})}}),Zm=N("$ZodCheckBigIntFormat",(e,t)=>{De.init(e,t);let[n,i]=Si[t.format];e._zod.check=r=>{let o=r.value;o<n&&r.
issues.push({origin:"bigint",input:o,code:"too_small",minimum:n,inclusive:!0,inst:e,continue:!t.abort}),o>i&&r.issues.push(
{origin:"bigint",input:o,code:"too_big",maximum:i,inclusive:!0,inst:e,continue:!t.abort})}}),Fm=N("$ZodCheckMaxSize",(e,t)=>{
var n;De.init(e,t),(n=e._zod.def).when??(n.when=qm),e._zod.check=i=>{let r=i.value;r.size<=t.maximum||i.issues.push({origin:wi(
r),code:"too_big",maximum:t.maximum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),Jm=N("$ZodCheckMinSize",(e,t)=>{var n;
De.init(e,t),(n=e._zod.def).when??(n.when=qm),e._zod.check=i=>{let r=i.value;r.size>=t.minimum||i.issues.push({origin:wi(
r),code:"too_small",minimum:t.minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),Hm=N("$ZodCheckSizeEquals",(e,t)=>{
var n;De.init(e,t),(n=e._zod.def).when??(n.when=qm),e._zod.check=i=>{let r=i.value,o=r.size;if(o===t.size)return;let a=o>
t.size;i.issues.push({origin:wi(r),...a?{code:"too_big",maximum:t.size}:{code:"too_small",minimum:t.size},inclusive:!0,exact:!0,
input:i.value,inst:e,continue:!t.abort})}}),Bm=N("$ZodCheckMaxLength",(e,t)=>{var n;De.init(e,t),(n=e._zod.def).when??(n.
when=Um),e._zod.check=i=>{let r=i.value,o=r.length;if((typeof r=="string"&&o>t.maximum?Xr(r):o)<=t.maximum)return;let s=ki(
r);i.issues.push({origin:s,code:"too_big",maximum:t.maximum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),Km=N("$Zo\
dCheckMinLength",(e,t)=>{var n;De.init(e,t),(n=e._zod.def).when??(n.when=Um),e._zod.check=i=>{let r=i.value,o=r.length;if((typeof r==
"string"&&o>=t.minimum&&o<t.minimum*2?Xr(r):o)>=t.minimum)return;let s=ki(r);i.issues.push({origin:s,code:"too_small",minimum:t.
minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),Gm=N("$ZodCheckLengthEquals",(e,t)=>{var n;De.init(e,t),(n=e.
_zod.def).when??(n.when=Um),e._zod.check=i=>{let r=i.value,o=r.length,a=typeof r=="string"&&o>=t.length&&o<=t.length*2?Xr(
r):o;if(a===t.length)return;let s=ki(r),c=a>t.length;i.issues.push({origin:s,...c?{code:"too_big",maximum:t.length}:{code:"\
too_small",minimum:t.length},inclusive:!0,exact:!0,input:i.value,inst:e,continue:!t.abort})}}),Hn=N("$ZodCheckStringForm\
at",(e,t)=>{var n,i;De.init(e,t),t.pattern?(n=e._zod).check??(n.check=r=>{t.pattern.lastIndex=0,!t.pattern.test(r.value)&&
r.issues.push({origin:"string",code:"invalid_format",format:t.format,input:r.value,...t.pattern?{pattern:t.pattern.toString()}:
{},inst:e,continue:!t.abort})}):(i=e._zod).check??(i.check=()=>{})}),Wm=N("$ZodCheckRegex",(e,t)=>{Hn.init(e,t),e._zod.check=
n=>{t.pattern.lastIndex=0,!t.pattern.test(n.value)&&n.issues.push({origin:"string",code:"invalid_format",format:"regex",
input:n.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}}),Xm=N("$ZodCheckLowerCase",(e,t)=>{t.pattern??(t.
pattern=Am),Hn.init(e,t)}),Ym=N("$ZodCheckUpperCase",(e,t)=>{t.pattern??(t.pattern=Dm),Hn.init(e,t)}),Qm=N("$ZodCheckInc\
ludes",(e,t)=>{De.init(e,t);let n=Pt(t.includes),i=new RegExp(typeof t.position=="number"?`^.{${t.position},}${n}`:n);t.
pattern=i,e._zod.check=r=>{r.value.includes(t.includes,t.position)||r.issues.push({origin:"string",code:"invalid_format",
format:"includes",includes:t.includes,input:r.value,inst:e,continue:!t.abort})}}),ep=N("$ZodCheckStartsWith",(e,t)=>{De.
init(e,t);let n=new RegExp(`^${Pt(t.prefix)}.*`);t.pattern??(t.pattern=n),e._zod.check=i=>{i.value.startsWith(t.prefix)||
i.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:t.prefix,input:i.value,inst:e,continue:!t.
abort})}}),tp=N("$ZodCheckEndsWith",(e,t)=>{De.init(e,t);let n=new RegExp(`.*${Pt(t.suffix)}$`);t.pattern??(t.pattern=n),
e._zod.check=i=>{i.value.endsWith(t.suffix)||i.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:t.
suffix,input:i.value,inst:e,continue:!t.abort})}});function Ns(e,t,n){e.issues.length&&t.issues.push(...ht(n,e.issues))}
var rp=N("$ZodCheckProperty",(e,t)=>{De.init(e,t),e._zod.check=n=>{let i=t.schema._zod.run({value:n.value[t.property],issues:[]},
{});if(i instanceof Promise)return i.then(r=>Ns(r,n,t.property));Ns(i,n,t.property)}}),np=N("$ZodCheckProperties",(e,t)=>{
De.init(e,t),Ii(e,Symbol.iterator,function*(){yield e});let n;e._zod.check=i=>{if(i.value==null){i.issues.push({expected:"\
object",code:"invalid_type",input:i.value,inst:e});return}n??(n=Reflect.ownKeys(t.shape).map(a=>[a,t.shape[a]]));let r=i.
value,o;for(let[a,s]of n){let c=s._zod.run({value:r[a],issues:[]},{});c instanceof Promise?(o??(o=[]),o.push(c.then(u=>Ns(
u,i,a)))):Ns(c,i,a)}if(o)return Promise.all(o).then(()=>{})}}),op=N("$ZodCheckMimeType",(e,t)=>{De.init(e,t);let n=new Set(
t.mime);e._zod.check=i=>{n.has(i.value.type)||i.issues.push({code:"invalid_value",values:t.mime,input:i.value.type,inst:e,
continue:!t.abort})}}),ip=N("$ZodCheckOverwrite",(e,t)=>{De.init(e,t),e._zod.check=n=>{n.value=t.tx(n.value)}});var Qr=class{constructor(t=[],n={}){this.content=[],this.indent=0,this.args=t,this.closed=n}indented(t){this.indent+=1;try{
t(this)}finally{this.indent-=1}}write(t){if(typeof t=="function"){t(this,{execution:"sync"}),t(this,{execution:"async"});
return}let i=t.split(`
`).filter(a=>a),r=Math.min(...i.map(a=>a.length-a.trimStart().length)),o=i.map(a=>a.slice(r)).map(a=>" ".repeat(this.indent*
2)+a);for(let a of o)this.content.push(a)}compile(){let t=Function,n=this?.content??[""];return new t(...Object.keys(this.
closed),`return function (${this.args.join(", ")}) {
${n.join(`
`)}
};`)(...Object.values(this.closed))}};var ap={major:4,minor:6,patch:7};var _e=N("$ZodType",(e,t)=>{var n;e??(e={}),e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=ap;let i=e._zod.def.checks,
r=e._zod.traits.has("$ZodCheck")?[e,...i??[]]:i?.length?[...i]:[];for(let o of r)for(let a of o._zod.onattach)a(e);if(r.
length===0)(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let o=(s,c,u)=>{
if(s.memo)return s;let l=lt(s),d;for(let f of c){if(f._zod.def.when){if(Kd(s)||!f._zod.def.when(s))continue}else if(l)continue;
let g=s.issues.length,h=f._zod.check(s);if(h instanceof Promise&&u?.async===!1)throw new vt;if(d||h instanceof Promise)d=
(d??Promise.resolve()).then(async()=>{await h,s.issues.length!==g&&(zi(s.issues,g,e),l||(l=lt(s,g)))});else{if(s.issues.
length===g)continue;zi(s.issues,g,e),l||(l=lt(s,g))}}return d?d.then(()=>s):s},a=(s,c,u)=>{if(lt(s))return s.aborted=!0,
s;let l=o(c,r,u);if(l instanceof Promise){if(u.async===!1)throw new vt;return l.then(d=>e._zod.parse(d,u))}return e._zod.
parse(l,u)};e._zod.run=(s,c)=>{if(c.skipChecks)return e._zod.parse(s,c);if(c.direction==="backward"){let l=e._zod.parse(
{value:s.value,issues:[]},{...c,skipChecks:!0});return l instanceof Promise?l.then(d=>a(d,s,c)):a(l,s,c)}let u=e._zod.parse(
s,c);if(u instanceof Promise){if(c.async===!1)throw new vt;return u.then(l=>o(l,r,c))}return o(u,r,c)}}},{get"~standard"(){
return Ii(this,"~standard",Ls(this))},set"~standard"(e){fr(this,"~standard",e)}}),c_=(e,t)=>e.issues.length?{issues:e.issues.
map(n=>gt(n,t,Ze()))}:{value:e.value};async function hk(e,t){let n={async:!0};return c_(await e._zod.run({value:t,issues:[]},
n),n)}function Ls(e){return{validate:t=>{let n={async:!1};try{let i=e._zod.run({value:t,issues:[]},n);if(!(i instanceof Promise))
return c_(i,n)}catch{}return hk(e,t)},vendor:"zod",version:1}}var en=N("$ZodString",(e,t)=>{_e.init(e,t),e._zod.pattern=
t.pattern??Tm,e._zod.parse=(n,i)=>{if(t.coerce)try{n.value=String(n.value)}catch{}return typeof n.value=="string"||n.issues.
push({expected:"string",code:"invalid_type",input:n.value,inst:e}),n}}),Ne=N("$ZodStringFormat",(e,t)=>{Hn.init(e,t),en.
init(e,t)}),cp=N("$ZodGUID",(e,t)=>{t.pattern??(t.pattern=pm),Ne.init(e,t)}),up=N("$ZodUUID",(e,t)=>{if(t.version){let i={
v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[t.version];if(i===void 0)throw new Error(`Invalid UUID version: "${t.version}"`);
t.pattern??(t.pattern=Yr(i))}else t.pattern??(t.pattern=Yr());Ne.init(e,t)}),lp=N("$ZodEmail",(e,t)=>{t.pattern??(t.pattern=
fm),Ne.init(e,t)}),dp=1,Ai=2;function mp(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(
e),!0)}catch{return!1}}function Vs(e,t){return!("normalize"in t)&&!("hostname"in t)&&!("protocol"in t)?mp(e)||Ai:u_(e,t)}
function u_(e,t){if(!t.normalize&&t.protocol?.source===Oi.source&&!/^https?:\/\//i.test(e))return dp;try{if(typeof URL<"\
u"){let n=URL;if(typeof n.parse=="function")return n.parse(e)??Ai}return new URL(e)}catch{return Ai}}var gk=/[\t\n\r]/g;
function Di(e){return e.replace(gk,"")}function Zs(e,t){return t.lastIndex=0,t.test(e.hostname)}function Fs(e,t){return t.
lastIndex=0,t.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}var pp=N("$ZodURL",(e,t)=>{Ne.init(e,t),e.
_zod.check=n=>{try{let i=n.value.trim(),r=Vs(i,t);if(r===dp){n.issues.push({code:"invalid_format",format:"url",note:"Inv\
alid URL format",input:n.value,inst:e,continue:!t.abort});return}if(r===Ai){n.issues.push({code:"invalid_format",format:"\
url",input:n.value,inst:e,continue:!t.abort});return}if(r===!0){n.value=Di(i);return}t.hostname&&!Zs(r,t.hostname)&&n.issues.
push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:t.hostname.source,input:n.value,inst:e,continue:!t.
abort}),t.protocol&&!Fs(r,t.protocol)&&n.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:t.
protocol.source,input:n.value,inst:e,continue:!t.abort}),n.value=t.normalize?r.href:Di(i);return}catch{n.issues.push({code:"\
invalid_format",format:"url",input:n.value,inst:e,continue:!t.abort})}}}),fp=N("$ZodEmoji",(e,t)=>{t.pattern??(t.pattern=
hm()),Ne.init(e,t)}),hp=N("$ZodNanoID",(e,t)=>{if(t.length!==void 0&&(!Number.isInteger(t.length)||t.length<1))throw new Error(
`Invalid nanoid length: ${t.length}`);t.pattern??(t.pattern=t.length===void 0?lm:dm(t.length)),Ne.init(e,t)}),gp=N("$Zod\
CUID",(e,t)=>{t.pattern??(t.pattern=im),Ne.init(e,t)}),vp=N("$ZodCUID2",(e,t)=>{t.pattern??(t.pattern=am),Ne.init(e,t)}),
yp=N("$ZodULID",(e,t)=>{t.pattern??(t.pattern=sm),Ne.init(e,t)}),_p=N("$ZodXID",(e,t)=>{t.pattern??(t.pattern=cm),Ne.init(
e,t)}),bp=N("$ZodKSUID",(e,t)=>{t.pattern??(t.pattern=um),Ne.init(e,t)}),$p=N("$ZodISODateTime",(e,t)=>{t.pattern??(t.pattern=
Em(t)),Ne.init(e,t)}),Sp=N("$ZodISODate",(e,t)=>{t.pattern??(t.pattern=Rm),Ne.init(e,t)}),zp=N("$ZodISOTime",(e,t)=>{t.pattern??
(t.pattern=Pm(t)),Ne.init(e,t)}),wp=N("$ZodISODuration",(e,t)=>{t.pattern??(t.pattern=mm),Ne.init(e,t)}),kp=N("$ZodIPv4",
(e,t)=>{t.pattern??(t.pattern=gm),Ne.init(e,t)}),vk=/^[0-9a-fA-F:.]+$/;function Mi(e){return vk.test(e)?mp(`http://[${e}\
]`):!1}var Ip=N("$ZodIPv6",(e,t)=>{t.pattern??(t.pattern=vm),Ne.init(e,t),e._zod.check=n=>{Mi(n.value)||n.issues.push({code:"\
invalid_format",format:"ipv6",input:n.value,inst:e,continue:!t.abort})}}),Rp=N("$ZodMAC",(e,t)=>{t.pattern??(t.pattern=ym(
t.delimiter)),Ne.init(e,t)}),Pp=N("$ZodCIDRv4",(e,t)=>{t.pattern??(t.pattern=_m),Ne.init(e,t)});function Js(e){let t=e.split(
"/");if(t.length!==2)return!1;let[n,i]=t;if(!i)return!1;let r=Number(i);return`${r}`!==i||r<0||r>128?!1:Mi(n)}var Ep=N("\
$ZodCIDRv6",(e,t)=>{t.pattern??(t.pattern=bm),Ne.init(e,t),e._zod.check=n=>{Js(n.value)||n.issues.push({code:"invalid_fo\
rmat",format:"cidrv6",input:n.value,inst:e,continue:!t.abort})}});function qi(e){if(e==="")return!0;if(/\s/.test(e)||e.length%
4!==0)return!1;try{return atob(e),!0}catch{return!1}}var Hs=/^[0-9a-zA-Z+/]*={0,2}$/,Tp=N("$ZodBase64",(e,t)=>{t.pattern??
(t.pattern=Hs),Ne.init(e,t),e._zod.check=n=>{qi(n.value)||n.issues.push({code:"invalid_format",format:"base64",input:n.value,
inst:e,continue:!t.abort})}}),Ui=/^[A-Za-z0-9_-]*$/;function Bs(e){if(!Ui.test(e))return!1;let t=e.replace(/[-_]/g,i=>i===
"-"?"+":"/"),n=t.padEnd(Math.ceil(t.length/4)*4,"=");return qi(n)}var xp=N("$ZodBase64URL",(e,t)=>{t.pattern??(t.pattern=
Ui),Ne.init(e,t),e._zod.check=n=>{Bs(n.value)||n.issues.push({code:"invalid_format",format:"base64url",input:n.value,inst:e,
continue:!t.abort})}}),Op=N("$ZodE164",(e,t)=>{t.pattern??(t.pattern=km),Ne.init(e,t)}),yk=/[- ]/g;function _k(e){let t=e.
length,n=1,i=0;for(;t;){let r=e.charCodeAt(--t)-48;n^=1,i+=n?[0,2,4,6,8,1,3,5,7,9][r]:r}return i%10===0}function Ks(e){return xs.
test(e)?_k(e.replace(yk,"")):!1}var jp=N("$ZodCreditCard",(e,t)=>{t.pattern??(t.pattern=xs),Ne.init(e,t),e._zod.check=n=>{
Ks(n.value)||n.issues.push({code:"invalid_format",format:"credit_card",input:n.value,inst:e,continue:!t.abort})}});function bk(e){
let t=0,n=e.length;for(let i=4;i<n;i++){let r=e.charCodeAt(i);t=(r>=65?t*100+(r-55):t*10+(r-48))%97}for(let i=0;i<4;i++){
let r=e.charCodeAt(i);t=(r>=65?t*100+(r-55):t*10+(r-48))%97}return t===1}function Gs(e){return Os.test(e)?bk(e):!1}var Np=N(
"$ZodIBAN",(e,t)=>{t.pattern??(t.pattern=Os),Ne.init(e,t),e._zod.check=n=>{Gs(n.value)||n.issues.push({code:"invalid_for\
mat",format:"iban",input:n.value,inst:e,continue:!t.abort})}});function Ws(e,t=null){try{let n=e.split(".");if(n.length!==
3)return!1;let[i]=n;if(!i)return!1;let r=JSON.parse(atob(i));return!("typ"in r&&r?.typ!=="JWT"||!r.alg||t&&(!("alg"in r)||
r.alg!==t))}catch{return!1}}var Cp=N("$ZodJWT",(e,t)=>{Ne.init(e,t),e._zod.check=n=>{Ws(n.value,t.alg)||n.issues.push({code:"\
invalid_format",format:"jwt",input:n.value,inst:e,continue:!t.abort})}}),Ap=N("$ZodCustomStringFormat",(e,t)=>{Ne.init(e,
t),e._zod.check=n=>{t.fn(n.value)||n.issues.push({code:"invalid_format",format:t.format,input:n.value,inst:e,continue:!t.
abort})}}),Xs=N("$ZodNumber",(e,t)=>{_e.init(e,t),e._zod.pattern=Yt,e._zod.parse=(n,i)=>{if(t.coerce)try{n.value=Number(
n.value)}catch{}let r=n.value;if(typeof r=="number"&&!Number.isNaN(r)&&Number.isFinite(r))return n;let o=typeof r=="numb\
er"?Number.isNaN(r)?"NaN":Number.isFinite(r)?void 0:String(r):void 0;return n.issues.push({expected:"number",code:"inval\
id_type",input:r,inst:e,...o?{received:o}:{}}),n}}),Dp=N("$ZodNumberFormat",(e,t)=>{Vm.init(e,t),Xs.init(e,t)}),Li=N("$Z\
odBoolean",(e,t)=>{_e.init(e,t),e._zod.pattern=jm,e._zod.parse=(n,i)=>{if(t.coerce)try{n.value=!!n.value}catch{}let r=n.
value;return typeof r=="boolean"||n.issues.push({expected:"boolean",code:"invalid_type",input:r,inst:e}),n}}),Ys=N("$Zod\
BigInt",(e,t)=>{_e.init(e,t),e._zod.pattern=Om,e._zod.parse=(n,i)=>{if(t.coerce)try{n.value=BigInt(n.value)}catch{}return typeof n.
value=="bigint"||n.issues.push({expected:"bigint",code:"invalid_type",input:n.value,inst:e}),n}}),Mp=N("$ZodBigIntFormat",
(e,t)=>{Zm.init(e,t),Ys.init(e,t)}),qp=N("$ZodSymbol",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>{let r=n.value;return typeof r==
"symbol"||n.issues.push({expected:"symbol",code:"invalid_type",input:r,inst:e}),n}}),Up=N("$ZodUndefined",(e,t)=>{_e.init(
e,t),e._zod.pattern=Cm,e._zod.values=new Set([void 0]),e._zod.parse=(n,i)=>{let r=n.value;return typeof r>"u"||n.issues.
push({expected:"undefined",code:"invalid_type",input:r,inst:e}),n}}),Lp=N("$ZodNull",(e,t)=>{_e.init(e,t),e._zod.pattern=
Nm,e._zod.values=new Set([null]),e._zod.parse=(n,i)=>{let r=n.value;return r===null||n.issues.push({expected:"null",code:"\
invalid_type",input:r,inst:e}),n}}),Vp=N("$ZodAny",(e,t)=>{_e.init(e,t),e._zod.parse=n=>n}),Zp=N("$ZodUnknown",(e,t)=>{_e.
init(e,t),e._zod.parse=n=>n}),Fp=N("$ZodNever",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>(n.issues.push({expected:"never",
code:"invalid_type",input:n.value,inst:e}),n)}),Jp=N("$ZodVoid",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>{let r=n.value;
return typeof r>"u"||n.issues.push({expected:"void",code:"invalid_type",input:r,inst:e}),n}}),Hp=N("$ZodDate",(e,t)=>{_e.
init(e,t),e._zod.parse=(n,i)=>{if(t.coerce)try{n.value=new Date(n.value)}catch{}let r=n.value,o=r instanceof Date;return o&&
!Number.isNaN(r.getTime())||n.issues.push({expected:"date",code:"invalid_type",input:r,...o?{received:"Invalid Date"}:{},
inst:e}),n}});function Bp(e,t){let n=Un(e._zod.def.checks);if(!n.length)return;let i=Math.min(...n.map(o=>o[0])),r=e._zod.
parse;e._zod.parse=(o,a)=>{let s=t(o.value);if(s>i&&!a?.skipChecks&&a?.direction!=="backward"){for(let[c,u]of Un(e._zod.
def.checks))if(s>c&&u._zod.def.when(o)){let l=o.issues.length;return u._zod.check(o),o.issues[l].continue=!1,zi(o.issues,
l,e),o}}return r(o,a)}}var $k=e=>Array.isArray(e)?e.length:-1,Sk=e=>e instanceof Map?e.size:-1,zk=e=>e instanceof Set?e.
size:-1;function By(e,t,n){e.issues.length&&t.issues.push(...ht(n,e.issues)),t.value[n]=e.value}var Kp=N("$ZodArray",(e,t)=>{
_e.init(e,t);let n=Xe.memoizer;n?.attach(e),e._zod.parse=(i,r)=>{let o=i.value;if(!Array.isArray(o))return i.issues.push(
{expected:"array",code:"invalid_type",input:o,inst:e}),i;i.value=n?n.alloc(e,i,Array(o.length),r):Array(o.length);let a=[],
s=r?.abortEarly;for(let c=0;c<o.length;c++){let u=o[c],l=t.element._zod.run({value:u,issues:[]},r);if(l instanceof Promise)
a.push(l.then(d=>By(d,i,c)));else if(By(l,i,c),s&&l.issues.length!==0&&lt(l))break}return a.length?Promise.all(a).then(()=>i):
i},Bp(e,$k)});function Us(e,t,n,i,r,o){let a=n in i,s=o==="optional";if(!(!a&&s&&r==="optional")){if(e.issues.length){if(r!==
void 0&&s&&!a)return;t.issues.push(...ht(n,e.issues))}if(!a&&r===void 0){e.issues.length||t.issues.push({code:"invalid_t\
ype",expected:"nonoptional",input:void 0,path:[n]});return}e.value===void 0?(a||r==="defaulted"&&!s)&&(t.value[n]=void 0):
t.value[n]=e.value}}var wk=[];function l_(e){let t=Object.keys(e.shape),n=Object.getOwnPropertySymbols(e.shape),i=n.length?
n:wk,r=i.length?[...t,...i]:t;for(let a of r)if(!e.shape?.[a]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid el\
ement at key "${String(a)}": expected a Zod schema`);let o=Bd(e.shape);return{...e,allKeys:r,symbolKeys:i,keySet:new Set(
t),numKeys:t.length,optionalKeys:new Set(o)}}function d_(e,t,n,i,r,o,a){let s=[],c=r.keySet,u=r.catchall._zod,l=u.def.type,
d=u.optin,f=u.optout,g=0;for(let h in t){if(a&&n.issues.length!==g){if(lt(n,g))break;g=n.issues.length}if(c.has(h))continue;
if(h==="__proto__"){l==="never"&&s.push(h);continue}if(l==="never"){s.push(h);continue}let y=u.run({value:t[h],issues:[]},
i);y instanceof Promise?e.push(y.then(b=>Us(b,n,h,t,d,f))):Us(y,n,h,t,d,f)}return s.length&&n.issues.push({code:"unrecog\
nized_keys",keys:s,input:t,inst:o,continue:!0}),e.length?Promise.all(e).then(()=>n):n}var m_=N("$ZodObject",(e,t)=>{_e.init(
e,t);let n=Object.getOwnPropertyDescriptor(t,"shape"),i=n?.get?n.get.raw:t.shape??{};if(i){let u=()=>{let l={...i};return Object.
defineProperty(t,"shape",{value:l}),u.raw=l,l};u.raw=i,Object.defineProperty(t,"shape",{get:u})}let r=Mn(()=>l_(t));ke(e,
"propValues",u=>{let l=u.def.shape,d={};for(let f in l){let g=l[f]._zod;if(g.values){Object.prototype.hasOwnProperty.call(
d,f)||tt(d,f,new Set);for(let h of g.values)d[f].add(h);g.optin!==void 0&&d[f].add(void 0)}}return d});let o=Wr,a=t.catchall,
s,c=Xe.memoizer;c?.attach(e),e._zod.parse=(u,l)=>{s??(s=r.value);let d=u.value;if(!o(d))return u.issues.push({expected:"\
object",code:"invalid_type",input:d,inst:e}),u;u.value=c?c.alloc(e,u,{},l):{};let f=[],g=s.shape,h=l?.abortEarly,y=u.issues.
length;for(let b of s.allKeys){if(h&&u.issues.length!==y){if(lt(u,y))break;y=u.issues.length}if(b==="__proto__")continue;
let v=g[b],k=v._zod.optin,S=v._zod.optout,P=v._zod.run({value:d[b],issues:[]},l);P instanceof Promise?f.push(P.then(j=>Us(
j,u,b,d,k,S))):Us(P,u,b,d,k,S)}return a?d_(f,d,u,l,r.value,e,h===!0):f.length?Promise.all(f).then(()=>u):u}}),Gp=N("$Zod\
ObjectJIT",(e,t)=>{m_.init(e,t);let n=e._zod.parse,i=Mn(()=>l_(t)),r=Xe.memoizer,o=g=>{let h=i.value,y=h.symbolKeys,b=new Qr(
["payload","ctx"],{shape:g,inst:e,memo:r,syms:y}),v=j=>`shape[${j}]._zod.run({ value: input[${j}], issues: [] }, ctx)`,k=(j,I)=>`\

          let ${j}_ab = false;
          for (let i = 0; i < ${j}.issues.length; i++) {
            const iss = ${j}.issues[i];
            iss.path = iss.path ? [${I}, ...iss.path] : [${I}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${j}_ab = true;
          }
          if (${j}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;b.write("const input = payload.value;");let S=Object.create(null),P=0;for(let j of h.allKeys)S[j]=`key_${P++}`;
b.write(r?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(let j of h.allKeys){if(j===
"__proto__")continue;let I=S[j],$=typeof j=="symbol"?`syms[${y.indexOf(j)}]`:ut(j),R=`${$} in input`,C=g[j],V=C?._zod?.optin,
D=V!==void 0,Z=C?._zod?.optout==="optional";if(b.write(`const ${I} = ${v($)};`),D&&Z){let Q=V==="optional"?`${I}_present`:
`${I}.value !== undefined || ${I}_present`;b.write(`
        const ${I}_present = ${R};
        if (!${I}.issues.length || ${I}_present) {
          if (${I}.issues.length) {${k(I,$)}
          }

          if (${Q}) {
            newResult[${$}] = ${I}.value;
          }
        }

      `)}else D?(b.write(`
        if (${I}.issues.length) {${k(I,$)}
        }
      `),V==="defaulted"?b.write(`newResult[${$}] = ${I}.value;`):b.write(`
        if (${I}.value !== undefined || ${R}) {
          newResult[${$}] = ${I}.value;
        }
      `)):b.write(`
        const ${I}_present = ${R};
        if (${I}.issues.length) {${k(I,$)}
        }
        if (!${I}_present && !${I}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${$}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${I}_present) {
          newResult[${$}] = ${I}.value;
        }

      `)}return b.write("payload.value = newResult;"),b.write("return payload;"),b.compile()},a,s=Wr,c=!Xe.jitless,l=c&&
Jd.value,d=t.catchall,f;e._zod.parse=(g,h)=>{f??(f=i.value);let y=g.value;return s(y)?c&&l&&h?.async===!1&&h.jitless!==!0?
(a||(a=o(t.shape)),g=a(g,h),d?d_([],y,g,h,f,e,h?.abortEarly===!0):g):n(g,h):(g.issues.push({expected:"object",code:"inva\
lid_type",input:y,inst:e}),g)}});function Ky(e,t,n,i){for(let o of e)if(o.issues.length===0)return t.value=o.value,t;let r=e.
filter(o=>!lt(o));return r.length===1?(t.value=r[0].value,r[0]):(t.issues.push({code:"invalid_union",input:t.value,inst:n,
errors:e.map(o=>o.issues.map(a=>gt(a,i,Ze())))}),t)}var Vi=N("$ZodUnion",(e,t)=>{_e.init(e,t),ke(e,"optin",i=>i.def.options.
some(r=>r._zod.optin==="defaulted")?"defaulted":i.def.options.some(r=>r._zod.optin!==void 0)?"optional":void 0),ke(e,"op\
tout",i=>i.def.options.some(r=>r._zod.optout==="optional")?"optional":void 0),ke(e,"values",i=>{if(i.def.options.every(r=>r.
_zod.values))return new Set(i.def.options.flatMap(r=>Array.from(r._zod.values)))}),ke(e,"pattern",i=>{if(i.def.options.every(
r=>r._zod.pattern)){let r=i.def.options.map(o=>o._zod.pattern);return new RegExp(`^(${r.map(o=>Xt(o.source)).join("|")})\
$`)}});let n=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(i,r)=>{if(n)return n(i,r);let o=!1,a=[];for(let s of t.
options){let c=s._zod.run({value:i.value,issues:[]},r);if(c instanceof Promise)a.push(c),o=!0;else{if(c.issues.length===
0)return c;a.push(c)}}return o?Promise.all(a).then(s=>Ky(s,i,e,r)):Ky(a,i,e,r)}});function Gy(e,t,n,i){let r=[];for(let o=0;o<
e.length;o++)e[o].issues.length===0&&r.push(o);return r.length===1?(t.value=e[r[0]].value,t):(r.length===0?t.issues.push(
{code:"invalid_union",input:t.value,inst:n,errors:e.map(o=>o.issues.map(a=>gt(a,i,Ze())))}):t.issues.push({code:"invalid\
_union",input:t.value,inst:n,errors:[],inclusive:!1,matches:r}),t)}var Wp=N("$ZodXor",(e,t)=>{Vi.init(e,t),t.inclusive=!1;
let n=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(i,r)=>{if(n)return n(i,r);let o=!1,a=[];for(let s of t.
options){let c=s._zod.run({value:i.value,issues:[]},r);c instanceof Promise?(a.push(c),o=!0):a.push(c)}return o?Promise.
all(a).then(s=>Gy(s,i,e,r)):Gy(a,i,e,r)}});function Xp(e,t){let n=e._zod,i=n.bag.optionsMap;i||(i=p_(n.def),n.bag.optionsMap=
i);let r=i.get(t);if(r===null)throw new Error(`Ambiguous discriminator value "${String(t)}"`);return r}function p_(e){let t=new Map;
for(let n of e.options){let i=n._zod.propValues?.[e.discriminator];if(!i||i.size===0)throw new Error(`Invalid discrimina\
ted union option at index "${e.options.indexOf(n)}"`);for(let r of i)if(t.has(r)){if(r!==void 0)throw new Error(`Duplica\
te discriminator value "${String(r)}"`);t.set(r,null)}else t.set(r,n)}return t}var Yp=N("$ZodDiscriminatedUnion",(e,t)=>{
t.inclusive=!1,Vi.init(e,t);let n=e._zod.parse;ke(e,"propValues",r=>{let o={},a=0;for(let s of r.def.options){let c=s._zod.
propValues;if(!c||Object.keys(c).length===0)throw new Error(`Invalid discriminated union option at index "${r.def.options.
indexOf(s)}"`);c[r.def.discriminator]?.has(void 0)&&a++;for(let[u,l]of Object.entries(c)){Object.prototype.hasOwnProperty.
call(o,u)||tt(o,u,new Set);for(let d of l)o[u].add(d)}}return!r.def.unionFallback&&a>1&&o[r.def.discriminator]?.delete(void 0),
o}),t.options.forEach((r,o)=>{let a=qn(r._zod.def);if(a&&!Object.prototype.hasOwnProperty.call(a,t.discriminator))throw new Error(
`Invalid discriminated union option at index "${o}"`)});let i=Mn(()=>p_(t));e._zod.parse=(r,o)=>{let a=r.value;if(!Wr(a))
return r.issues.push({code:"invalid_type",expected:"object",input:a,inst:e}),r;let s=a?.[t.discriminator],c=i.value.get(
s);return c&&(s!==void 0||o.direction!=="backward")?c._zod.run(r,o):t.unionFallback||o.direction==="backward"?n(r,o):(r.
issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:t.discriminator,options:Array.
from(i.value.keys()).filter(u=>i.value.get(u)!==null),input:a,path:[t.discriminator],inst:e}),r)}}),Qp=N("$ZodIntersecti\
on",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>{let r=n.value,o=t.left._zod.run({value:r,issues:[]},i),a=t.right._zod.run(
{value:r,issues:[]},i);return o instanceof Promise||a instanceof Promise?Promise.all([o,a]).then(([c,u])=>Wy(n,c,u)):Wy(
n,o,a)}});function Bn(e,t){if(e===t)return{valid:!0,data:e};if(e instanceof Date&&t instanceof Date&&+e==+t)return{valid:!0,
data:e};if(Rt(e)&&Rt(t)){let n=Object.keys(t),i=Object.keys(e).filter(o=>n.indexOf(o)!==-1),r={...e,...t};Object.prototype.
hasOwnProperty.call(r,"__proto__")&&delete r.__proto__;for(let o of i){if(o==="__proto__")continue;let a=Bn(e[o],t[o]);if(!a.
valid)return{valid:!1,mergeErrorPath:[o,...a.mergeErrorPath]};r[o]=a.data}return{valid:!0,data:r}}if(Array.isArray(e)&&Array.
isArray(t)){if(e.length!==t.length)return{valid:!1,mergeErrorPath:[]};let n=[];for(let i=0;i<e.length;i++){let r=e[i],o=t[i],
a=Bn(r,o);if(!a.valid)return{valid:!1,mergeErrorPath:[i,...a.mergeErrorPath]};n.push(a.data)}return{valid:!0,data:n}}return{
valid:!1,mergeErrorPath:[]}}function Wy(e,t,n){let i=new Map,r,o=new Map,a=(u,l)=>{let d;if(u.code==="unrecognized_keys"&&
!u.path?.length)r??(r=u),d=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){let f=String(
u.path[0]);o.has(f)||o.set(f,u),d=[f]}else return!1;for(let f of d)i.has(f)||i.set(f,{}),i.get(f)[l]=!0;return!0};for(let u of t.
issues)a(u,"l")||e.issues.push(u);for(let u of n.issues)a(u,"r")||e.issues.push(u);let s=[...i].filter(([,u])=>u.l&&u.r).
map(([u])=>u);if(s.length){let u=r?s.filter(l=>r.keys.includes(l)):[];u.length&&e.issues.push({...r,keys:u});for(let l of s)
!u.includes(l)&&o.has(l)&&e.issues.push(o.get(l))}let c=Bn(t.value,n.value);if(!c.valid){if(lt(e))return e;throw new Error(
`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}var Qs=N("$ZodTuple",
(e,t)=>{_e.init(e,t);let n=t.items,i=Xe.memoizer;i?.attach(e),e._zod.parse=(r,o)=>{let a=r.value;if(!Array.isArray(a))return r.
issues.push({input:a,inst:e,expected:"tuple",code:"invalid_type"}),r;r.value=i?i.alloc(e,r,[],o):[];let s=[],c=Xy(n,"opt\
in"),u=Xy(n,"optout");if(!t.rest){if(a.length<c)return r.issues.push({code:"too_small",minimum:c,inclusive:!0,input:a,inst:e,
origin:"array"}),r;a.length>n.length&&r.issues.push({code:"too_big",maximum:n.length,inclusive:!0,input:a,inst:e,origin:"\
array"})}let l=new Array(n.length),d=t.rest?o?.abortEarly:void 0,f=!1;for(let g=0;g<n.length;g++){let h=n[g]._zod.run({value:a[g],
issues:[]},o);h instanceof Promise?s.push(h.then(y=>{l[g]=y})):(l[g]=h,d&&!f&&h.issues.length&&(f=lt(h)))}if(t.rest&&!f){
let g=n.length-1,h=a.slice(n.length),y=r.issues.length;for(let b of h){if(d&&r.issues.length!==y){if(lt(r,y))break;y=r.issues.
length}g++;let v=t.rest._zod.run({value:b,issues:[]},o);v instanceof Promise?s.push(v.then(k=>Yy(k,r,g))):Yy(v,r,g)}}return s.
length?Promise.all(s).then(()=>Qy(l,r,n,a,u)):Qy(l,r,n,a,u)}});function Xy(e,t){for(let n=e.length-1;n>=0;n--)if(!(t==="\
optin"?e[n]._zod.optin!==void 0:e[n]._zod.optout==="optional"))return n+1;return 0}function Yy(e,t,n){e.issues.length&&t.
issues.push(...ht(n,e.issues)),t.value[n]=e.value}function Qy(e,t,n,i,r){for(let o=0;o<n.length;o++){let a=e[o],s=o<i.length;
if(!s&&o>=r&&n[o]._zod.optin==="optional"){t.value.length=o;break}if(a.issues.length){if(!s&&o>=r){t.value.length=o;break}
t.issues.push(...ht(o,a.issues))}t.value[o]=a.value}for(let o=t.value.length-1;o>=i.length&&(n[o]._zod.optout==="optiona\
l"&&t.value[o]===void 0);o--)t.value.length=o;return t}var ef=N("$ZodRecord",(e,t)=>{_e.init(e,t);let n=Xe.memoizer;n?.attach(
e),e._zod.parse=(i,r)=>{let o=i.value;if(!Rt(o))return i.issues.push({expected:"record",code:"invalid_type",input:o,inst:e}),
i;let a=[],s=t.keyType._zod.values;if(s&&!t.partial){i.value=n?n.alloc(e,i,{},r):{};let c=new Set;for(let l of s)if(typeof l==
"string"||typeof l=="number"||typeof l=="symbol"){if(c.add(typeof l=="number"?l.toString():l),l==="__proto__")continue;let d=t.
keyType._zod.run({value:l,issues:[]},r);if(d instanceof Promise)throw new Error("Async schemas not supported in object k\
eys currently");if(d.issues.length){i.issues.push({code:"invalid_key",origin:"record",issues:d.issues.map(h=>gt(h,r,Ze())),
input:l,path:[l],inst:e});continue}let f=d.value;if(f==="__proto__")continue;let g=t.valueType._zod.run({value:o[l],issues:[]},
r);g instanceof Promise?a.push(g.then(h=>{h.issues.length&&i.issues.push(...ht(l,h.issues)),i.value[f]=h.value})):(g.issues.
length&&i.issues.push(...ht(l,g.issues)),i.value[f]=g.value)}let u;for(let l in o)if(!c.has(l))if(t.mode==="loose"){if(l===
"__proto__")continue;i.value[l]=o[l]}else u=u??[],u.push(l);u&&u.length>0&&i.issues.push({code:"unrecognized_keys",input:o,
inst:e,keys:u,continue:!0})}else{i.value=n?n.alloc(e,i,{},r):{};let c;for(let u of Reflect.ownKeys(o)){if(u==="__proto__"||
!Object.prototype.propertyIsEnumerable.call(o,u))continue;let l=t.keyType._zod.run({value:u,issues:[]},r);if(l instanceof
Promise)throw new Error("Async schemas not supported in object keys currently");if(typeof u=="string"&&Yt.test(u)&&l.issues.
length){let h=t.keyType._zod.run({value:Number(u),issues:[]},r);if(h instanceof Promise)throw new Error("Async schemas n\
ot supported in object keys currently");h.issues.length===0&&(l=h)}if(l.issues.length){t.mode==="loose"?i.value[u]=o[u]:
s?(c=c??[],c.push(u)):i.issues.push({code:"invalid_key",origin:"record",issues:l.issues.map(h=>gt(h,r,Ze())),input:u,path:[
u],inst:e});continue}let f=l.value;if(f==="__proto__")continue;let g=t.valueType._zod.run({value:o[u],issues:[]},r);g instanceof
Promise?a.push(g.then(h=>{h.issues.length&&i.issues.push(...ht(u,h.issues)),i.value[f]=h.value})):(g.issues.length&&i.issues.
push(...ht(u,g.issues)),i.value[f]=g.value)}c&&c.length>0&&i.issues.push({code:"unrecognized_keys",input:o,inst:e,keys:c,
continue:!0})}return a.length?Promise.all(a).then(()=>i):i}}),tf=N("$ZodMap",(e,t)=>{_e.init(e,t);let n=Xe.memoizer;n?.attach(
e),e._zod.parse=(i,r)=>{let o=i.value;if(!(o instanceof Map))return i.issues.push({expected:"map",code:"invalid_type",input:o,
inst:e}),i;let a=[];i.value=n?n.alloc(e,i,new Map,r):new Map;let s=r?.abortEarly,c=i.issues.length;for(let[u,l]of o){if(s&&
i.issues.length!==c){if(lt(i,c))break;c=i.issues.length}let d=t.keyType._zod.run({value:u,issues:[]},r),f=t.valueType._zod.
run({value:l,issues:[]},r);d instanceof Promise||f instanceof Promise?a.push(Promise.all([d,f]).then(([g,h])=>{e_(g,h,i,
u,o,e,r)})):e_(d,f,i,u,o,e,r)}return a.length?Promise.all(a).then(()=>i):i},Bp(e,Sk)});function e_(e,t,n,i,r,o,a){e.issues.
length&&(bi.has(typeof i)?n.issues.push(...ht(i,e.issues)):n.issues.push({code:"invalid_key",origin:"map",input:r,inst:o,
issues:e.issues.map(s=>gt(s,a,Ze()))})),t.issues.length&&(bi.has(typeof i)?n.issues.push(...ht(i,t.issues)):n.issues.push(
{origin:"map",code:"invalid_element",input:r,inst:o,key:i,issues:t.issues.map(s=>gt(s,a,Ze()))})),n.value.set(e.value,t.
value)}var rf=N("$ZodSet",(e,t)=>{_e.init(e,t);let n=Xe.memoizer;n?.attach(e),e._zod.parse=(i,r)=>{let o=i.value;if(!(o instanceof
Set))return i.issues.push({input:o,inst:e,expected:"set",code:"invalid_type"}),i;let a=[];i.value=n?n.alloc(e,i,new Set,
r):new Set;let s=r?.abortEarly,c=i.issues.length;for(let u of o){if(s&&i.issues.length!==c){if(lt(i,c))break;c=i.issues.
length}let l=t.valueType._zod.run({value:u,issues:[]},r);l instanceof Promise?a.push(l.then(d=>t_(d,i))):t_(l,i)}return a.
length?Promise.all(a).then(()=>i):i},Bp(e,zk)});function t_(e,t){e.issues.length&&t.issues.push(...e.issues),t.value.add(
e.value)}var nf=N("$ZodEnum",(e,t)=>{_e.init(e,t);let n=An(t.entries),i=new Set(n);e._zod.values=i,ke(e,"pattern",r=>{let o=An(
r.def.entries).filter(a=>bi.has(typeof a));return new RegExp(o.length?`^(${o.map(a=>Pt(a.toString())).join("|")})$`:"^[^\
\\s\\S]$")}),e._zod.parse=(r,o)=>{let a=r.value;return i.has(a)||r.issues.push({code:"invalid_value",values:n,input:a,inst:e}),
r}}),of=N("$ZodLiteral",(e,t)=>{_e.init(e,t);let n=new Set(t.values);e._zod.values=n,ke(e,"pattern",i=>{let r=i.def.values;
return new RegExp(r.length?`^(${r.map(o=>typeof o=="string"?Pt(o):o?Pt(o.toString()):String(o)).join("|")})$`:"^[^\\s\\S]$")}),
e._zod.parse=(i,r)=>{let o=i.value;return n.has(o)||i.issues.push({code:"invalid_value",values:t.values,input:o,inst:e}),
i}}),af=N("$ZodFile",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>{let r=n.value;return r instanceof File||n.issues.push({expected:"\
file",code:"invalid_type",input:r,inst:e}),n}}),sf=N("$ZodTransform",(e,t)=>{_e.init(e,t),e._zod.optin="optional",Xe.memoizer?.
guard(e),e._zod.parse=(n,i)=>{if(i.direction==="backward")throw new hr(e.constructor.name);let r=t.transform(n.value,n);
if(i.async)return(r instanceof Promise?r:Promise.resolve(r)).then(a=>(n.value=a,n));if(r instanceof Promise)throw new vt;
return n.value=r,n}});function r_(e,t){return e.value=t.issues.length?void 0:t.value,e}var ec=N("$ZodOptional",(e,t)=>{_e.
init(e,t),ke(e,"optin",n=>n.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",ke(e,
"values",n=>{let i=n.def.innerType._zod.values;return i?new Set([...i,void 0]):void 0}),ke(e,"pattern",n=>{let i=n.def.innerType.
_zod.pattern;return i?new RegExp(`^(${Xt(i.source)})?$`):void 0}),e._zod.parse=(n,i)=>{if(n.value===void 0){if(t.innerType.
_zod.optin!=="defaulted")return n;let r=t.innerType._zod.run({value:n.value,issues:[]},i);return r instanceof Promise?r.
then(o=>r_(n,o)):r_(n,r)}return t.innerType._zod.run(n,i)}}),cf=N("$ZodExactOptional",(e,t)=>{ec.init(e,t),ke(e,"values",
n=>n.def.innerType._zod.values),ke(e,"pattern",n=>n.def.innerType._zod.pattern),e._zod.parse=(n,i)=>t.innerType._zod.run(
n,i)}),uf=N("$ZodNullable",(e,t)=>{_e.init(e,t),ke(e,"optin",n=>n.def.innerType._zod.optin),ke(e,"optout",n=>n.def.innerType.
_zod.optout),ke(e,"pattern",n=>{let i=n.def.innerType._zod.pattern;return i?new RegExp(`^(${Xt(i.source)}|null)$`):void 0}),
ke(e,"values",n=>n.def.innerType._zod.values?new Set([...n.def.innerType._zod.values,null]):void 0),e._zod.parse=(n,i)=>n.
value===null?n:t.innerType._zod.run(n,i)}),lf=N("$ZodDefault",(e,t)=>{_e.init(e,t),e._zod.optin="defaulted",ke(e,"values",
n=>n.def.innerType._zod.values),e._zod.parse=(n,i)=>{if(i.direction==="backward")return t.innerType._zod.run(n,i);if(n.value===
void 0)return n.value=t.defaultValue,n;let r=t.innerType._zod.run(n,i);return r instanceof Promise?r.then(o=>n_(o,t)):n_(
r,t)}});function n_(e,t){return e.value===void 0&&(e.value=t.defaultValue),e}var df=N("$ZodPrefault",(e,t)=>{_e.init(e,t),
e._zod.optin="defaulted",ke(e,"values",n=>n.def.innerType._zod.values),e._zod.parse=(n,i)=>(i.direction==="backward"||n.
value===void 0&&(n.value=t.defaultValue),t.innerType._zod.run(n,i))}),mf=N("$ZodNonOptional",(e,t)=>{_e.init(e,t),ke(e,"\
values",n=>{let i=n.def.innerType._zod.values;return i?new Set([...i].filter(r=>r!==void 0)):void 0}),e._zod.parse=(n,i)=>{
let r=t.innerType._zod.run(n,i);return r instanceof Promise?r.then(o=>o_(o,e)):o_(r,e)}});function o_(e,t){return!e.issues.
length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:t}),e}var pf=N("$\
ZodSuccess",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>{if(i.direction==="backward")throw new hr("ZodSuccess");let r=t.innerType.
_zod.run(n,i);return r instanceof Promise?r.then(o=>(n.value=o.issues.length===0,n)):(n.value=r.issues.length===0,n)}});
function i_(e,t,n,i){return t.issues.length?(e.value=n.catchValue({...t,value:e.value,error:{issues:t.issues.map(r=>gt(r,
i,Ze()))},input:e.value}),e):(e.value=t.value,t.memo&&(e.memo=!0),e)}var ff=N("$ZodCatch",(e,t)=>{_e.init(e,t),ke(e,"opt\
in",n=>n.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),ke(e,"optout",n=>n.def.innerType._zod.optout),ke(
e,"values",n=>n.def.innerType._zod.values),e._zod.parse=(n,i)=>{if(i.direction==="backward")return t.innerType._zod.run(
n,i);let r=t.innerType._zod.run({value:n.value,issues:[]},i);return r instanceof Promise?r.then(o=>i_(n,o,t,i)):i_(n,r,t,
i)}}),hf=N("$ZodNaN",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>((typeof n.value!="number"||!Number.isNaN(n.value))&&n.issues.
push({input:n.value,inst:e,expected:"nan",code:"invalid_type"}),n)}),tc=N("$ZodPipe",(e,t)=>{_e.init(e,t),ke(e,"values",
n=>n.def.in._zod.values),ke(e,"optin",n=>n.def.in._zod.optin),ke(e,"optout",n=>n.def.out._zod.optout),ke(e,"propValues",
n=>n.def.in._zod.propValues),e._zod.parse=(n,i)=>{if(i.direction==="backward"){let o=t.out._zod.run(n,i);return o instanceof
Promise?o.then(a=>Ds(a,t.in,i)):Ds(o,t.in,i)}let r=t.in._zod.run(n,i);return r instanceof Promise?r.then(o=>Ds(o,t.out,i)):
Ds(r,t.out,i)}});function Ds(e,t,n){return e.issues.some(i=>i.code!=="unrecognized_keys")?(e.aborted=!0,e):t._zod.run({value:e.
value,issues:e.issues},n)}var Zi=N("$ZodCodec",(e,t)=>{_e.init(e,t),ke(e,"values",n=>n.def.in._zod.values),ke(e,"optin",
n=>n.def.in._zod.optin),ke(e,"optout",n=>n.def.out._zod.optout),ke(e,"propValues",n=>n.def.in._zod.propValues),e._zod.parse=
(n,i)=>{if((i.direction||"forward")==="forward"){let o=t.in._zod.run(n,i);return o instanceof Promise?o.then(a=>Ms(a,t,i)):
Ms(o,t,i)}else{let o=t.out._zod.run(n,i);return o instanceof Promise?o.then(a=>Ms(a,t,i)):Ms(o,t,i)}}});function Ms(e,t,n){
if(e.issues.length)return e.aborted=!0,e;if((n.direction||"forward")==="forward"){let r=t.transform(e.value,e);return r instanceof
Promise?r.then(o=>qs(e,o,t.out,n)):qs(e,r,t.out,n)}else{let r=t.reverseTransform(e.value,e);return r instanceof Promise?
r.then(o=>qs(e,o,t.in,n)):qs(e,r,t.in,n)}}function qs(e,t,n,i){return e.issues.length?(e.aborted=!0,e):n._zod.run({value:t,
issues:e.issues},i)}var gf=N("$ZodPreprocess",(e,t)=>{tc.init(e,t)}),vf=N("$ZodReadonly",(e,t)=>{_e.init(e,t),ke(e,"prop\
Values",n=>n.def.innerType._zod.propValues),ke(e,"values",n=>n.def.innerType._zod.values),ke(e,"optin",n=>n.def.innerType?.
_zod?.optin),ke(e,"optout",n=>n.def.innerType?._zod?.optout),e._zod.parse=(n,i)=>{if(i.direction==="backward")return t.innerType.
_zod.run(n,i);let r=t.innerType._zod.run(n,i);return r instanceof Promise?r.then(a_):a_(r)}});function a_(e){return e.memo||
(e.value=Object.freeze(e.value)),e}function kk(e){let t=e._zod.def,n=t.pattern,i=!!t.format?.includes("int"),r,o;for(let s of t.
checks??[]){let c=s._zod.def;c.pattern&&(n=c.pattern),i||(i=!!c.format?.includes("int"));let u=c.minimum??c.length,l=c.maximum??
c.length;u!==void 0&&(r===void 0||u>r)&&(r=u),l!==void 0&&(o===void 0||l<o)&&(o=l)}if(n)return n.source;if(r!==void 0&&o!==
void 0&&r>o)return"(?!)";if(r!==void 0||o!==void 0)return xm({minimum:r,maximum:o}).source;let a=e._zod.pattern;return(i&&
a===Yt?ji:a)?.source}function sp(e){let t=e._zod.def,n=e._zod.pattern?.source,i=t.innerType??e._zod.innerType;if(i){let r=i.
_zod.pattern?.source,o=sp(i);return n&&r&&o&&o!==r?n.replace(Xt(r),()=>Xt(o)):n}if(t.options){let r=t.options.map(sp);if(r.
every(Boolean))return`^(${r.map(o=>Xt(o)).join("|")})$`}return kk(e)}var yf=N("$ZodTemplateLiteral",(e,t)=>{_e.init(e,t);
let n=[];for(let i of t.parts)if(typeof i=="object"&&i!==null){let r=sp(i);if(!r)throw new Error(`Invalid template liter\
al part, no pattern found: ${[...i._zod.traits].shift()}`);n.push(Xt(r))}else if(i===null||Hd.has(typeof i))n.push(Pt(`${i}`));else
throw new Error(`Invalid template literal part: ${i}`);e._zod.pattern=new RegExp(`^${n.join("")}$`),e._zod.parse=(i,r)=>typeof i.
value!="string"?(i.issues.push({input:i.value,inst:e,expected:"string",code:"invalid_type"}),i):(e._zod.pattern.lastIndex=
0,e._zod.pattern.test(i.value)||i.issues.push({input:i.value,inst:e,code:"invalid_format",format:t.format??"template_lit\
eral",pattern:e._zod.pattern.source}),i)}),_f=N("$ZodFunction",(e,t)=>(_e.init(e,t),Object.defineProperty(e,"_def",{value:t}),
e._zod.def=t,e.implement=n=>{if(typeof n!="function")throw new Error("implement() must be called with a function");return Object.
defineProperty(function(...i){let r=e._def.input?$s(e._def.input,i):i,o=Reflect.apply(n,this,r);return e._def.output?$s(
e._def.output,o):o},"_zod",{value:e._zod,enumerable:!1})},e.implementAsync=n=>{if(typeof n!="function")throw new Error("\
implementAsync() must be called with a function");return Object.defineProperty(async function(...i){let r=e._def.input?await Ss(
e._def.input,i):i,o=await Reflect.apply(n,this,r);return e._def.output?await Ss(e._def.output,o):o},"_zod",{value:e._zod,
enumerable:!1})},e._zod.parse=(n,i)=>typeof n.value!="function"?(n.issues.push({code:"invalid_type",expected:"function",
input:n.value,inst:e}),n):(e._def.output&&e._def.output._zod.def.type==="promise"?n.value=e.implementAsync(n.value):n.value=
e.implement(n.value),n),e.input=(...n)=>{let i=e.constructor;return Array.isArray(n[0])?new i({type:"function",input:new Qs(
{type:"tuple",items:n[0],rest:n[1]}),output:e._def.output}):new i({type:"function",input:n[0],output:e._def.output})},e.
output=n=>{let i=e.constructor;return new i({type:"function",input:e._def.input,output:n})},e)),bf=N("$ZodPromise",(e,t)=>{
_e.init(e,t),e._zod.parse=(n,i)=>Promise.resolve(n.value).then(r=>t.innerType._zod.run({value:r,issues:[]},i))}),Fi=N("$\
ZodLazy",(e,t)=>{_e.init(e,t),Zd(e._zod,"innerType",()=>{let n=t;return n._cachedInner||(n._cachedInner=t.getter()),n._cachedInner}),
ke(e,"pattern",n=>n.innerType?._zod?.pattern),ke(e,"propValues",n=>n.innerType?._zod?.propValues),ke(e,"optin",n=>n.innerType?.
_zod?.optin??void 0),ke(e,"optout",n=>n.innerType?._zod?.optout??void 0),e._zod.parse=(n,i)=>e._zod.innerType._zod.run(n,
i)}),$f=N("$ZodCustom",(e,t)=>{De.init(e,t),_e.init(e,t),e._zod.parse=(n,i)=>n,e._zod.check=n=>{let i=n.value,r=t.fn(i);
if(r instanceof Promise)return r.then(o=>s_(o,n,i,e));s_(r,n,i,e)}});function s_(e,t,n,i){if(!e){let r={code:"custom",input:n,
inst:i,path:[...i._zod.def.path??[]],continue:!i._zod.def.abort};i._zod.def.params&&(r.params=i._zod.def.params),t.issues.
push(Ln(r))}}var ic=class extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name=
"ZodCyclicError"}},zf="~memo",h_=[];function g_(e){return e!==null&&typeof e=="object"}function Sf(e){return e.map(t=>t.
path?{...t,path:t.path.slice()}:{...t})}var v_=new WeakMap,Kn=0,oc=1,Ji=2;function Hi(e,t,n){let i=v_.get(e);if(i!==void 0)
return i?Ji:Kn;if(t.has(e))return Ji;t.add(e);let r=Kn,o=l=>{if(r!==Ji&&l?._zod){let d=Hi(l,t,n);d>r&&(r=d)}},a=(l,d)=>{
let f=Kn;for(let g of Reflect.ownKeys(l)){let h=Object.getOwnPropertyDescriptor(l,g);if(d&&!h.enumerable)continue;let y=h.
get?oc:h.value?._zod?Hi(h.value,t,n):Kn;y>f&&(f=y)}return f},s=l=>{l>r&&(r=l)},c=e._zod.def,u=c.type;switch(u){case"obje\
ct":{let l=qn(c);s(l?a(l,!0):oc),o(c.catchall);break}case"array":o(c.element);break;case"tuple":for(let l of c.items)o(l);
o(c.rest);break;case"record":case"map":o(c.keyType),o(c.valueType);break;case"set":o(c.valueType);break;case"union":for(let l of c.
options)o(l);break;case"intersection":o(c.left),o(c.right);break;case"optional":case"nullable":case"default":case"prefau\
lt":case"catch":case"readonly":case"nonoptional":case"promise":case"success":o(c.innerType);break;case"pipe":o(c.in),o(c.
out);break;case"function":o(c.input),o(c.output);break;case"lazy":{let l=c._cachedInner??(n?e._zod.innerType:void 0);s(l?
Hi(l,t,!1):oc);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"\
undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"\
file":case"transform":case"custom":break;default:for(let l in c){let d=Object.getOwnPropertyDescriptor(c,l);if(!d||d.get)
continue;let f=d.value;if(!(!f||typeof f!="object")){if(f._zod)o(f);else if(Array.isArray(f))for(let g of f)o(g)}}}return t.
delete(e),Ik(e,r)}function Ik(e,t){return t!==oc&&v_.set(e,t===Ji),t}function ac(e){return Hi(e,new Set,!0)!==Kn}function Rk(e,t){
let n=e.buckets.get(t);return n||(n=new WeakMap,e.buckets.set(t,n)),n}var rc,nc=[],Pk={alloc(e,t,n){let i=rc;if(!i)return n;
rc=void 0;let r={value:n,issues:null};return i.set(t.value,r),nc.push(r),n},guard(e){var t;(t=e._zod).deferred??(t.deferred=
[]),e._zod.deferred.push(()=>{let n=e._zod.parse,i=(r,o)=>{if(o.direction!=="backward"&&sc(o,r.value))throw new ic;return n(
r,o)};e._zod.parse=i,e._zod.run===n&&(e._zod.run=i)})},attach(e){var t;let n,i=!1,r,o;(t=e._zod).deferred??(t.deferred=[]),
e._zod.deferred.push(()=>{let a=e._zod.parse,s=(c,u)=>{if(n===void 0){let v=Hi(e,new Set,!1);if(v===Kn)return e._zod.parse=
a,e._zod.run===s&&(e._zod.run=a),a(c,u);v===Ji||i?n=!0:i=!0}let l=c.value;if(!g_(l))return a(c,u);let d=u[zf];d||(d={buckets:new WeakMap,
backEdges:void 0},u[zf]=d);let f;r===u?f=o:(f=Rk(d,e),r=u,o=f);let g=f.get(l);if(g)return c.value=g.value,g.issues?g.issues.
length&&c.issues.push(...Sf(g.issues)):(c.memo=!0,d.backEdges??(d.backEdges=new WeakSet),d.backEdges.add(g.value)),c;rc=
f;let h=nc.length,y=a(c,u);rc=void 0;let b=nc.length>h?nc.pop():void 0;return y instanceof Promise?y.then(v=>(b&&(b.issues=
v.issues.length?Sf(v.issues):h_),v)):(b&&(b.issues=y.issues.length?Sf(y.issues):h_),y)};e._zod.parse=s,e._zod.run===a&&(e.
_zod.run=s)})}};function Bi(){return Pk}function sc(e,t){let n=e[zf]?.backEdges;return n!==void 0&&g_(t)&&n.has(t)}var Gi={};Gt(Gi,{ar:()=>y_,az:()=>__,be:()=>$_,bg:()=>S_,bn:()=>z_,ca:()=>w_,ckb:()=>k_,cs:()=>I_,da:()=>R_,de:()=>P_,el:()=>E_,
en:()=>cc,eo:()=>T_,es:()=>x_,fa:()=>O_,fi:()=>j_,fr:()=>N_,frCA:()=>C_,gu:()=>A_,he:()=>D_,hi:()=>M_,hr:()=>q_,hu:()=>U_,
hy:()=>V_,id:()=>Z_,is:()=>F_,it:()=>J_,ja:()=>H_,ka:()=>B_,kh:()=>K_,km:()=>uc,kn:()=>G_,ko:()=>W_,lt:()=>Y_,mk:()=>Q_,
ms:()=>eb,ne:()=>tb,nl:()=>rb,nn:()=>nb,no:()=>ob,ota:()=>ib,pl:()=>sb,ps:()=>ab,pt:()=>cb,ptBR:()=>ub,ro:()=>lb,ru:()=>mb,
sk:()=>pb,sl:()=>fb,sv:()=>hb,ta:()=>gb,tg:()=>vb,th:()=>yb,tk:()=>_b,tr:()=>bb,ua:()=>$b,uk:()=>lc,ur:()=>Sb,uz:()=>zb,
vi:()=>wb,yo:()=>Rb,zhCN:()=>kb,zhTW:()=>Ib});var Ek=()=>{let e={string:{unit:"\u062D\u0631\u0641",verb:"\u0623\u0646 \u064A\u062D\u0648\u064A"},file:{unit:"\u0628\u0627\u064A\u062A",
verb:"\u0623\u0646 \u064A\u062D\u0648\u064A"},array:{unit:"\u0639\u0646\u0635\u0631",verb:"\u0623\u0646 \u064A\u062D\u0648\u064A"},
set:{unit:"\u0639\u0646\u0635\u0631",verb:"\u0623\u0646 \u064A\u062D\u0648\u064A"},map:{unit:"\u0639\u0646\u0635\u0631",
verb:"\u0623\u0646 \u064A\u062D\u0648\u064A"}};function t(r){return e[r]??null}let n={regex:"\u0645\u062F\u062E\u0644",email:"\
\u0628\u0631\u064A\u062F \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A",url:"\u0631\u0627\u0628\u0637",emoji:"\u0625\u064A\u0645\u0648\u062C\u064A",
uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",
ksuid:"KSUID",datetime:"\u062A\u0627\u0631\u064A\u062E \u0648\u0648\u0642\u062A \u0628\u0645\u0639\u064A\u0627\u0631 ISO",
date:"\u062A\u0627\u0631\u064A\u062E \u0628\u0645\u0639\u064A\u0627\u0631 ISO",time:"\u0648\u0642\u062A \u0628\u0645\u0639\u064A\u0627\u0631 ISO",
duration:"\u0645\u062F\u0629 \u0628\u0645\u0639\u064A\u0627\u0631 ISO",ipv4:"\u0639\u0646\u0648\u0627\u0646 IPv4",ipv6:"\
\u0639\u0646\u0648\u0627\u0646 IPv6",mac:"\u0639\u0646\u0648\u0627\u0646 MAC",cidrv4:"\u0645\u062F\u0649 \u0639\u0646\u0627\u0648\u064A\u0646 \u0628\u0635\u064A\u063A\u0629 IPv4",
cidrv6:"\u0645\u062F\u0649 \u0639\u0646\u0627\u0648\u064A\u0646 \u0628\u0635\u064A\u063A\u0629 IPv6",base64:"\u0646\u064E\u0635 \u0628\u062A\u0631\u0645\u064A\u0632 \
base64-encoded",base64url:"\u0646\u064E\u0635 \u0628\u062A\u0631\u0645\u064A\u0632 base64url-encoded",json_string:"\u0646\u064E\u0635 \u0639\
\u0644\u0649 \u0647\u064A\u0626\u0629 JSON",e164:"\u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0628\u0645\u0639\u064A\u0627\u0631 E.164",
credit_card:"\u0631\u0642\u0645 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0627\u0626\u062A\u0645\u0627\u0646",currency_code:"\
\u0631\u0645\u0632 \u0627\u0644\u0639\u0645\u0644\u0629",iban:"IBAN",jwt:"JWT",template_literal:"\u0645\u062F\u062E\u0644"},
i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.
test(r.expected)?`\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 instanceof ${r.
expected}\u060C \u0648\u0644\u0643\u0646 \u062A\u0645 \u0625\u062F\u062E\u0627\u0644 ${s}`:`\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\
\u0627\u0644 ${o}\u060C \u0648\u0644\u0643\u0646 \u062A\u0645 \u0625\u062F\u062E\u0627\u0644 ${s}`}case"invalid_value":return r.
values.length===1?`\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 ${J(
r.values[0])}`:`\u0627\u062E\u062A\u064A\u0627\u0631 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062A\u0648\u0642\u0639 \u0627\u0646\u062A\u0642\u0627\u0621 \u0623\u062D\u062F \u0647\u0630\u0647 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A: ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?` \u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0623\u0646 \u062A\u0643\u0648\u0646 ${r.
origin??"\u0627\u0644\u0642\u064A\u0645\u0629"} ${o} ${r.maximum.toString()} ${a.unit??"\u0639\u0646\u0635\u0631"}`:`\u0623\u0643\u0628\
\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0623\u0646 \u062A\u0643\u0648\u0646 ${r.
origin??"\u0627\u0644\u0642\u064A\u0645\u0629"} ${o} ${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",
a=t(r.origin);return a?`\u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0644\u0640 ${r.
origin} \u0623\u0646 \u064A\u0643\u0648\u0646 ${o} ${r.minimum.toString()} ${a.unit}`:`\u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0644\u0640 ${r.
origin} \u0623\u0646 \u064A\u0643\u0648\u0646 ${o} ${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format===
"starts_with"?`\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u062F\u0623 \u0628\u0640 "${r.
prefix}"`:o.format==="ends_with"?`\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0646\u062A\u0647\u064A \u0628\u0640 "${o.
suffix}"`:o.format==="includes"?`\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u062A\u0636\u0645\u0651\u064E\u0646 "${o.
includes}"`:o.format==="regex"?`\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0637\u0627\u0628\u0642 \u0627\u0644\u0646\u0645\u0637 ${o.
pattern}`:`${n[o.format]??r.format} \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644`}case"not_multiple_of":return`\u0631\u0642\u0645 \
\u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0645\u0646 \u0645\u0636\u0627\u0639\u0641\u0627\u062A ${r.
divisor}`;case"unrecognized_keys":return`\u0645\u0639\u0631\u0641${r.keys.length>1?"\u0627\u062A":""} \u063A\u0631\u064A\u0628${r.
keys.length>1?"\u0629":""}: ${A(r.keys,"\u060C ")}`;case"invalid_key":return`\u0645\u0639\u0631\u0641 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644 \u0641\u064A ${r.
origin}`;case"invalid_union":return"\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644";case"inv\
alid_element":return`\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644 \u0641\u064A ${r.origin}`;default:
return"\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644"}}};function y_(){return{localeError:Ek()}}var Tk=()=>{let e={string:{unit:"simvol",verb:"olmal\u0131d\u0131r"},file:{unit:"bayt",verb:"olmal\u0131d\u0131r"},array:{
unit:"element",verb:"olmal\u0131d\u0131r"},set:{unit:"element",verb:"olmal\u0131d\u0131r"},map:{unit:"element",verb:"olm\
al\u0131d\u0131r"}};function t(r){return e[r]??null}let n={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"\
UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"\
KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 ad\
dress",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-enc\
oded string",json_string:"JSON string",e164:"E.164 number",credit_card:"kredit kart\u0131 n\xF6mr\u0259si",currency_code:"\
valyuta kodu",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{
let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n instanc\
eof ${r.expected}, daxil olan ${s}`:`Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n ${o}, daxil olan ${s}`}case"\
invalid_value":return r.values.length===1?`Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n ${J(r.values[0])}`:
`Yanl\u0131\u015F se\xE7im: a\u015Fa\u011F\u0131dak\u0131lardan biri olmal\u0131d\u0131r: ${A(r.values,"|")}`;case"too_b\
ig":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\xC7ox b\xF6y\xFCk: g\xF6zl\u0259nil\u0259n ${r.origin??"d\u0259y\u0259r"}\
 ${o}${r.maximum.toString()} ${a.unit??"element"}`:`\xC7ox b\xF6y\xFCk: g\xF6zl\u0259nil\u0259n ${r.origin??"d\u0259y\u0259r"}\
 ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\xC7ox ki\xE7ik: g\xF6zl\u0259nil\u0259n ${r.
origin} ${o}${r.minimum.toString()} ${a.unit}`:`\xC7ox ki\xE7ik: g\xF6zl\u0259nil\u0259n ${r.origin} ${o}${r.minimum.toString()}`}case"\
invalid_format":{let o=r;return o.format==="starts_with"?`Yanl\u0131\u015F m\u0259tn: "${o.prefix}" il\u0259 ba\u015Flamal\u0131d\u0131r`:
o.format==="ends_with"?`Yanl\u0131\u015F m\u0259tn: "${o.suffix}" il\u0259 bitm\u0259lidir`:o.format==="includes"?`Yanl\u0131\
\u015F m\u0259tn: "${o.includes}" daxil olmal\u0131d\u0131r`:o.format==="regex"?`Yanl\u0131\u015F m\u0259tn: ${o.pattern}\
 \u015Fablonuna uy\u011Fun olmal\u0131d\u0131r`:`Yanl\u0131\u015F ${n[o.format]??r.format}`}case"not_multiple_of":return`\
Yanl\u0131\u015F \u0259d\u0259d: ${r.divisor} il\u0259 b\xF6l\xFCn\u0259 bil\u0259n olmal\u0131d\u0131r`;case"unrecogniz\
ed_keys":return`Tan\u0131nmayan a\xE7ar${r.keys.length>1?"lar":""}: ${A(r.keys,", ")}`;case"invalid_key":return`${r.origin}\
 daxilind\u0259 yanl\u0131\u015F a\xE7ar`;case"invalid_union":return"Yanl\u0131\u015F d\u0259y\u0259r";case"invalid_elem\
ent":return`${r.origin} daxilind\u0259 yanl\u0131\u015F d\u0259y\u0259r`;default:return"Yanl\u0131\u015F d\u0259y\u0259r"}}};
function __(){return{localeError:Tk()}}function b_(e,t,n,i){let r=Math.abs(e),o=r%10,a=r%100;return a>=11&&a<=19?i:o===1?t:o>=2&&o<=4?n:i}var xk=()=>{let e={string:{
unit:{one:"\u0441\u0456\u043C\u0432\u0430\u043B",few:"\u0441\u0456\u043C\u0432\u0430\u043B\u044B",many:"\u0441\u0456\u043C\u0432\u0430\u043B\u0430\u045E"},
verb:"\u043C\u0435\u0446\u044C"},array:{unit:{one:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442",few:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B",
many:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E"},verb:"\u043C\u0435\u0446\u044C"},set:{unit:{one:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442",
few:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B",many:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E"},verb:"\
\u043C\u0435\u0446\u044C"},map:{unit:{one:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442",few:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B",
many:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E"},verb:"\u043C\u0435\u0446\u044C"},file:{unit:{one:"\u0431\u0430\u0439\u0442",
few:"\u0431\u0430\u0439\u0442\u044B",many:"\u0431\u0430\u0439\u0442\u0430\u045E"},verb:"\u043C\u0435\u0446\u044C"}};function t(r){
return e[r]??null}let n={regex:"\u0443\u0432\u043E\u0434",email:"email \u0430\u0434\u0440\u0430\u0441",url:"URL",emoji:"\
\u044D\u043C\u043E\u0434\u0437\u0456",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",
cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO \u0434\u0430\u0442\u0430 \u0456 \u0447\u0430\u0441",date:"\
ISO \u0434\u0430\u0442\u0430",time:"ISO \u0447\u0430\u0441",duration:"ISO \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C",
ipv4:"IPv4 \u0430\u0434\u0440\u0430\u0441",ipv6:"IPv6 \u0430\u0434\u0440\u0430\u0441",mac:"MAC \u0430\u0434\u0440\u0430\u0441",
cidrv4:"IPv4 \u0434\u044B\u044F\u043F\u0430\u0437\u043E\u043D",cidrv6:"IPv6 \u0434\u044B\u044F\u043F\u0430\u0437\u043E\u043D",
base64:"\u0440\u0430\u0434\u043E\u043A \u0443 \u0444\u0430\u0440\u043C\u0430\u0446\u0435 base64",base64url:"\u0440\u0430\u0434\u043E\u043A \u0443 \u0444\u0430\u0440\u043C\
\u0430\u0446\u0435 base64url",json_string:"JSON \u0440\u0430\u0434\u043E\u043A",e164:"\u043D\u0443\u043C\u0430\u0440 E.164",
credit_card:"\u043D\u0443\u043C\u0430\u0440 \u043A\u0440\u044D\u0434\u044B\u0442\u043D\u0430\u0439 \u043A\u0430\u0440\u0442\u044B",
currency_code:"\u043A\u043E\u0434 \u0432\u0430\u043B\u044E\u0442\u044B",iban:"IBAN",jwt:"JWT",template_literal:"\u0443\u0432\u043E\u0434"},
i={nan:"NaN",number:"\u043B\u0456\u043A",array:"\u043C\u0430\u0441\u0456\u045E"};return r=>{switch(r.code){case"invalid_\
type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u045E\u0441\u044F\
 instanceof ${r.expected}, \u0430\u0442\u0440\u044B\u043C\u0430\u043D\u0430 ${s}`:`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u045E\u0441\u044F ${o}\
, \u0430\u0442\u0440\u044B\u043C\u0430\u043D\u0430 ${s}`}case"invalid_value":return r.values.length===1?`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\
\u0434: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F ${J(r.values[0])}`:`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0432\u0430\u0440\u044B\u044F\u043D\u0442: \u0447\u0430\u043A\u0430\u045E\u0441\u044F \u0430\u0434\u0437\u0456\u043D \u0437 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);if(a){let s=Number(r.maximum),c=b_(s,a.unit.one,
a.unit.few,a.unit.many);return`\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u0432\u044F\u043B\u0456\u043A\u0456: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r.
origin??"\u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435"} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 ${a.verb} ${o}${r.
maximum.toString()} ${c}`}return`\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u0432\u044F\u043B\u0456\u043A\u0456: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r.
origin??"\u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435"} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 \u0431\u044B\u0446\u044C ${o}${r.
maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);if(a){let s=Number(r.minimum),c=b_(s,a.unit.
one,a.unit.few,a.unit.many);return`\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u043C\u0430\u043B\u044B: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r.
origin} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 ${a.verb} ${o}${r.minimum.toString()} ${c}`}return`\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u043C\u0430\u043B\u044B: \u0447\u0430\u043A\u0430\
\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r.origin} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 \u0431\u044B\u0446\u044C ${o}${r.
minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u043F\u0430\u0447\u044B\u043D\u0430\u0446\u0446\u0430\
 \u0437 "${o.prefix}"`:o.format==="ends_with"?`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0437\u0430\u043A\u0430\u043D\u0447\u0432\u0430\u0446\u0446\u0430 \u043D\u0430 "${o.
suffix}"`:o.format==="includes"?`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0437\u043C\u044F\u0448\u0447\u0430\u0446\u044C "${o.
includes}"`:o.format==="regex"?`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0430\u0434\u043F\u0430\u0432\u044F\u0434\u0430\u0446\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${o.
pattern}`:`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B ${n[o.format]??r.format}`}case"not_multipl\
e_of":return`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u043B\u0456\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0431\u044B\u0446\u044C \u043A\u0440\u0430\u0442\u043D\u044B\u043C ${r.
divisor}`;case"unrecognized_keys":return`\u041D\u0435\u0440\u0430\u0441\u043F\u0430\u0437\u043D\u0430\u043D\u044B ${r.keys.
length>1?"\u043A\u043B\u044E\u0447\u044B":"\u043A\u043B\u044E\u0447"}: ${A(r.keys,", ")}`;case"invalid_key":return`\u041D\u044F\u043F\u0440\u0430\
\u0432\u0456\u043B\u044C\u043D\u044B \u043A\u043B\u044E\u0447 \u0443 ${r.origin}`;case"invalid_union":return"\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B\
 \u045E\u0432\u043E\u0434";case"invalid_element":return`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u0430\u0435 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u045E ${r.
origin}`;default:return"\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434"}}};
function $_(){return{localeError:xk()}}var Ok=()=>{let e={string:{unit:"\u0441\u0438\u043C\u0432\u043E\u043B\u0430",verb:"\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430"},
file:{unit:"\u0431\u0430\u0439\u0442\u0430",verb:"\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430"},array:{unit:"\
\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430",verb:"\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430"},set:{unit:"\
\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430",verb:"\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430"},map:{unit:"\
\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430",verb:"\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430"}};function t(r){
return e[r]??null}let n={regex:"\u0432\u0445\u043E\u0434",email:"\u0438\u043C\u0435\u0439\u043B \u0430\u0434\u0440\u0435\u0441",
url:"URL",emoji:"\u0435\u043C\u043E\u0434\u0436\u0438",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"\
GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO \u0432\u0440\u0435\u043C\u0435",date:"\
ISO \u0434\u0430\u0442\u0430",time:"ISO \u0432\u0440\u0435\u043C\u0435",duration:"ISO \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442",
ipv4:"IPv4 \u0430\u0434\u0440\u0435\u0441",ipv6:"IPv6 \u0430\u0434\u0440\u0435\u0441",mac:"MAC \u0430\u0434\u0440\u0435\u0441",
cidrv4:"IPv4 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",cidrv6:"IPv6 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",
base64:"base64-\u043A\u043E\u0434\u0438\u0440\u0430\u043D \u043D\u0438\u0437",base64url:"base64url-\u043A\u043E\u0434\u0438\u0440\u0430\u043D \u043D\u0438\u0437",
json_string:"JSON \u043D\u0438\u0437",e164:"E.164 \u043D\u043E\u043C\u0435\u0440",credit_card:"\u043D\u043E\u043C\u0435\u0440 \u043D\u0430 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u0430 \u043A\u0430\u0440\u0442\u0430",
currency_code:"\u043A\u043E\u0434 \u043D\u0430 \u0432\u0430\u043B\u0443\u0442\u0430",iban:"IBAN",jwt:"JWT",template_literal:"\
\u0432\u0445\u043E\u0434"},i={nan:"NaN",number:"\u0447\u0438\u0441\u043B\u043E",array:"\u043C\u0430\u0441\u0438\u0432"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(
r.expected)?`\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434: \u043E\u0447\u0430\u043A\u0432\u0430\u043D instanceof ${r.
expected}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D ${s}`:`\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434: \u043E\u0447\u0430\u043A\u0432\u0430\u043D ${o}\
, \u043F\u043E\u043B\u0443\u0447\u0435\u043D ${s}`}case"invalid_value":return r.values.length===1?`\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434: \u043E\u0447\u0430\u043A\u0432\
\u0430\u043D ${J(r.values[0])}`:`\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430 \u043E\u043F\u0446\u0438\u044F: \u043E\u0447\u0430\u043A\u0432\u0430\u043D\u043E \u0435\u0434\u043D\u043E \u043E\u0442 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u0422\u0432\u044A\u0440\u0434\u0435 \u0433\u043E\u043B\u044F\u043C\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${r.
origin??"\u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442"} \u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430 ${o}${r.
maximum.toString()} ${a.unit??"\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430"}`:`\u0422\u0432\u044A\u0440\u0434\u0435 \u0433\u043E\u043B\u044F\u043C\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${r.
origin??"\u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442"} \u0434\u0430 \u0431\u044A\u0434\u0435 ${o}${r.maximum.toString()}`}case"\
too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\u0422\u0432\u044A\u0440\u0434\u0435 \u043C\u0430\u043B\u043A\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${r.
origin} \u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430 ${o}${r.minimum.toString()} ${a.unit}`:`\u0422\u0432\u044A\u0440\u0434\u0435 \u043C\u0430\u043B\u043A\u043E: \u043E\u0447\
\u0430\u043A\u0432\u0430 \u0441\u0435 ${r.origin} \u0434\u0430 \u0431\u044A\u0434\u0435 ${o}${r.minimum.toString()}`}case"\
invalid_format":{let o=r;if(o.format==="starts_with")return`\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0437\u0430\u043F\u043E\u0447\u0432\u0430 \u0441 "${o.
prefix}"`;if(o.format==="ends_with")return`\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0437\u0430\u0432\u044A\u0440\u0448\u0432\u0430 \u0441 "${o.
suffix}"`;if(o.format==="includes")return`\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0432\u043A\u043B\u044E\u0447\u0432\u0430 "${o.
includes}"`;if(o.format==="regex")return`\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0441\u044A\u0432\u043F\u0430\u0434\u0430 \u0441 ${o.
pattern}`;let a="\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D";return o.format==="emoji"&&(a="\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E"),
o.format==="datetime"&&(a="\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E"),o.format==="date"&&(a="\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430"),
o.format==="time"&&(a="\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E"),o.format==="duration"&&(a="\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430"),
`${a} ${n[o.format]??r.format}`}case"not_multiple_of":return`\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E \u0447\u0438\u0441\u043B\u043E: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0431\u044A\u0434\u0435 \u043A\u0440\u0430\u0442\u043D\u043E \u043D\u0430 ${r.
divisor}`;case"unrecognized_keys":return`\u041D\u0435\u0440\u0430\u0437\u043F\u043E\u0437\u043D\u0430\u0442${r.keys.length>
1?"\u0438":""} \u043A\u043B\u044E\u0447${r.keys.length>1?"\u043E\u0432\u0435":""}: ${A(r.keys,", ")}`;case"invalid_key":
return`\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043A\u043B\u044E\u0447 \u0432 ${r.origin}`;case"invalid_\
union":return"\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434";case"invalid_element":return`\
\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u0432 ${r.origin}`;default:
return"\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434"}}};function S_(){return{localeError:Ok()}}var jk=()=>{let e={string:{unit:"\u0985\u0995\u09CD\u09B7\u09B0",verb:"\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7"},
file:{unit:"\u09AC\u09BE\u0987\u099F",verb:"\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7"},array:{unit:"\u0986\u0987\u099F\u09C7\u09AE",
verb:"\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7"},set:{unit:"\u0986\u0987\u099F\u09C7\u09AE",verb:"\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7"},
map:{unit:"\u098F\u09A8\u09CD\u099F\u09CD\u09B0\u09BF",verb:"\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7"}};function t(r){
return e[r]??null}let n={regex:"\u0987\u09A8\u09AA\u09C1\u099F",email:"\u0987\u09AE\u09C7\u0987\u09B2 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE",
url:"URL",emoji:"\u0987\u09AE\u09CB\u099C\u09BF",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",
cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO \u09A4\u09BE\u09B0\u09BF\u0996 \u0993 \u09B8\u09AE\u09AF\u09BC",
date:"ISO \u09A4\u09BE\u09B0\u09BF\u0996",time:"ISO \u09B8\u09AE\u09AF\u09BC",duration:"ISO \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2",
ipv4:"IPv4 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE",ipv6:"IPv6 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE",mac:"MAC \u09A0\u09BF\u0995\u09BE\u09A8\u09BE",
cidrv4:"IPv4 \u09B0\u09C7\u099E\u09CD\u099C",cidrv6:"IPv6 \u09B0\u09C7\u099E\u09CD\u099C",base64:"base64-\u098F\u09A8\u0995\u09CB\u09A1\u09C7\u09A1 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982",
base64url:"base64url-\u098F\u09A8\u0995\u09CB\u09A1\u09C7\u09A1 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982",json_string:"\
JSON \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982",e164:"E.164 \u09A8\u09AE\u09CD\u09AC\u09B0",credit_card:"\u0995\u09CD\u09B0\u09C7\u09A1\u09BF\u099F \u0995\u09BE\u09B0\u09CD\u09A1 \
\u09A8\u09AE\u09CD\u09AC\u09B0",currency_code:"\u09AE\u09C1\u09A6\u09CD\u09B0\u09BE \u0995\u09CB\u09A1",iban:"IBAN",jwt:"\
JWT",template_literal:"\u0987\u09A8\u09AA\u09C1\u099F"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.
expected]??r.expected,a=H(r.input),s=i[a]??a;return`\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F: \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u09B6\u09BF\u09A4 ${o}\
, \u09AA\u09CD\u09B0\u09BE\u09AA\u09CD\u09A4 ${s}`}case"invalid_value":return r.values.length===1?`\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F: \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u09B6\u09BF\
\u09A4 ${J(r.values[0])}`:`\u0985\u09AC\u09C8\u09A7 \u0985\u09AA\u09B6\u09A8: ${A(r.values," | ")} \u098F\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u098F\u0995\u099F\u09BF \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\
\u09B6\u09BF\u09A4`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u0985\u09A8\u09C7\u0995 \u09AC\u09A1\u09BC: ${r.
origin??"\u09AE\u09BE\u09A8"} ${o}${r.maximum.toString()} ${a.unit??"\u098F\u09B2\u09BF\u09AE\u09C7\u09A8\u09CD\u099F"} \
\u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`:`\u0985\u09A8\u09C7\u0995 \u09AC\u09A1\u09BC: ${r.origin??"\u09AE\u09BE\u09A8"} ${o}${r.
maximum.toString()} \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?
`\u0985\u09A8\u09C7\u0995 \u099B\u09CB\u099F: ${r.origin} ${o}${r.minimum.toString()} ${a.unit} \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`:
`\u0985\u09A8\u09C7\u0995 \u099B\u09CB\u099F: ${r.origin} ${o}${r.minimum.toString()} \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`}case"\
invalid_format":{let o=r;return o.format==="starts_with"?`\u0985\u09AC\u09C8\u09A7 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982: "${o.
prefix}" \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B6\u09C1\u09B0\u09C1 \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`:o.format==="ends\
_with"?`\u0985\u09AC\u09C8\u09A7 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982: "${o.suffix}" \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B6\u09C7\u09B7 \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`:
o.format==="includes"?`\u0985\u09AC\u09C8\u09A7 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982: "${o.includes}" \u0985\u09A8\u09CD\u09A4\u09B0\u09CD\u09AD\u09C1\u0995\u09CD\u09A4 \
\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7`:o.format==="regex"?`\u0985\u09AC\u09C8\u09A7 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982: ${o.
pattern} \u09AA\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09CD\u09A8 \u09AE\u09BF\u09B2\u09A4\u09C7 \u09B9\u09AC\u09C7`:`\u0985\u09AC\u09C8\u09A7\
 ${n[o.format]??r.format}`}case"not_multiple_of":return`\u0985\u09AC\u09C8\u09A7 \u09A8\u09AE\u09CD\u09AC\u09B0: ${r.divisor}\
 \u098F\u09B0 \u0997\u09C1\u09A3\u09BF\u09A4\u0995 \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;case"unrecognized_keys":return`\
\u0985\u099A\u09C7\u09A8\u09BE \u0995\u09C0${r.keys.length>1?"\u0997\u09C1\u09B2\u09CB":""}: ${A(r.keys,", ")}`;case"inv\
alid_key":return`${r.origin} \u098F \u0985\u09AC\u09C8\u09A7 \u0995\u09C0`;case"invalid_union":return r.options&&Array.isArray(
r.options)&&r.options.length>0?`\u0985\u09AC\u09C8\u09A7 \u09A1\u09BF\u09B8\u0995\u09CD\u09B0\u09BF\u09AE\u09BF\u09A8\u09C7\u099F\u09B0 \u09AE\u09BE\u09A8\u0964 \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u09B6\u09BF\u09A4 ${r.
options.map(a=>`'${a}'`).join(" | ")}`:"\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F";case"invalid_element":return`${r.
origin} \u098F \u0985\u09AC\u09C8\u09A7 \u09AE\u09BE\u09A8`;default:return"\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F"}}};
function z_(){return{localeError:jk()}}var Nk=()=>{let e={string:{unit:"car\xE0cters",verb:"contenir"},file:{unit:"bytes",verb:"contenir"},array:{unit:"element\
s",verb:"contenir"},set:{unit:"elements",verb:"contenir"},map:{unit:"elements",verb:"contenir"}};function t(r){return e[r]??
null}let n={regex:"entrada",email:"adre\xE7a electr\xF2nica",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"\
UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"data i hora \
ISO",date:"data ISO",time:"hora ISO",duration:"durada ISO",ipv4:"adre\xE7a IPv4",ipv6:"adre\xE7a IPv6",mac:"adre\xE7a MAC",
cidrv4:"rang IPv4",cidrv6:"rang IPv6",base64:"cadena codificada en base64",base64url:"cadena codificada en base64url",json_string:"\
cadena JSON",e164:"n\xFAmero E.164",credit_card:"n\xFAmero de targeta de cr\xE8dit",currency_code:"codi de moneda",iban:"\
IBAN",jwt:"JWT",template_literal:"entrada"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Tipus inv\xE0lid: s'esperava instanceof ${r.expected}\
, s'ha rebut ${s}`:`Tipus inv\xE0lid: s'esperava ${o}, s'ha rebut ${s}`}case"invalid_value":return r.values.length===1?`\
Valor inv\xE0lid: s'esperava ${J(r.values[0])}`:`Opci\xF3 inv\xE0lida: s'esperava una de ${A(r.values," o ")}`;case"too_\
big":{let o=r.inclusive?"com a m\xE0xim":"menys de",a=t(r.origin);return a?`Massa gran: s'esperava que ${r.origin??"el v\
alor"} contingu\xE9s ${o} ${r.maximum.toString()} ${a.unit??"elements"}`:`Massa gran: s'esperava que ${r.origin??"el val\
or"} fos ${o} ${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?"com a m\xEDnim":"m\xE9s de",a=t(r.origin);return a?
`Massa petit: s'esperava que ${r.origin} contingu\xE9s ${o} ${r.minimum.toString()} ${a.unit}`:`Massa petit: s'esperava \
que ${r.origin} fos ${o} ${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Format \
inv\xE0lid: ha de comen\xE7ar amb "${o.prefix}"`:o.format==="ends_with"?`Format inv\xE0lid: ha d'acabar amb "${o.suffix}\
"`:o.format==="includes"?`Format inv\xE0lid: ha d'incloure "${o.includes}"`:o.format==="regex"?`Format inv\xE0lid: ha de co\
incidir amb el patr\xF3 ${o.pattern}`:`Format inv\xE0lid per a ${n[o.format]??r.format}`}case"not_multiple_of":return`N\xFA\
mero inv\xE0lid: ha de ser m\xFAltiple de ${r.divisor}`;case"unrecognized_keys":return`Clau${r.keys.length>1?"s":""} no \
reconeguda${r.keys.length>1?"s":""}: ${A(r.keys,", ")}`;case"invalid_key":return`Clau inv\xE0lida a ${r.origin}`;case"in\
valid_union":return"Entrada inv\xE0lida";case"invalid_element":return`Element inv\xE0lid a ${r.origin}`;default:return"E\
ntrada inv\xE0lida"}}};function w_(){return{localeError:Nk()}}var Ck=()=>{let e={string:{unit:"\u067E\u06CC\u062A",verb:"\u0628\u06CE\u062A"},file:{unit:"\u0628\u0627\u06CC\u062A",verb:"\
\u0628\u06CE\u062A"},array:{unit:"\u062F\u0627\u0646\u06D5",verb:"\u0628\u06CE\u062A"},set:{unit:"\u062F\u0627\u0646\u06D5",
verb:"\u0628\u06CE\u062A"},map:{unit:"\u062F\u0627\u0646\u06D5",verb:"\u0628\u06CE\u062A"}};function t(r){return e[r]??null}
let n={regex:"regex",email:"\u0626\u06CC\u0645\u06D5\u06CC\u06B5",url:"\u0628\u06D5\u0633\u062A\u06D5\u0631 (URL)",emoji:"\
\u0626\u06CC\u0645\u06C6\u062C\u06CC",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",
cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\u0695\u06CE\u06A9\u06D5\u0648\u062A \u0648 \u06A9\u0627\u062A",
date:"\u0695\u06CE\u06A9\u06D5\u0648\u062A",time:"\u06A9\u0627\u062A",duration:"\u0645\u0627\u0648\u06D5",ipv4:"\u0646\u0627\u0648\u0646\u06CC\u0634\u0627\u0646\
\u06CC IPv4",ipv6:"\u0646\u0627\u0648\u0646\u06CC\u0634\u0627\u0646\u06CC IPv6",mac:"\u0646\u0627\u0648\u0646\u06CC\u0634\u0627\u0646\u06CC MAC",
cidrv4:"\u0645\u06D5\u0648\u062F\u0627\u06CC IPv4",cidrv6:"\u0645\u06D5\u0648\u062F\u0627\u06CC IPv6",base64:"\u062F\u06D5\u0642\u06CC base6\
4",base64url:"\u062F\u06D5\u0642\u06CC base64url",json_string:"\u062F\u06D5\u0642\u06CC JSON",e164:"\u0698\u0645\u0627\u0631\u06D5\u06CC E.164",
credit_card:"\u0698\u0645\u0627\u0631\u06D5\u06CC \u06A9\u0627\u0631\u062A\u06CC \u06A9\u0631\u06CE\u062F\u06CC\u062A",currency_code:"\
\u06A9\u06C6\u062F\u06CC \u062F\u0631\u0627\u0648",iban:"IBAN",jwt:"JWT",template_literal:"\u062A\u06CE\u06A9\u0631\u062F\u06D5"},
i={nan:"NaN",string:"\u0646\u0648\u0648\u0633\u06CC\u0646",number:"\u0698\u0645\u0627\u0631\u06D5",boolean:"boolean",array:"\
array",object:"object",date:"\u0695\u06CE\u06A9\u06D5\u0648\u062A",integer:"\u0698\u0645\u0627\u0631\u06D5",float:"\u0698\u0645\u0627\u0631\u06D5",
null:"null",undefined:"undefined",function:"function",symbol:"symbol",unknown:"unknown",promise:"promise",void:"void",never:"\
never",map:"map",set:"set"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??
a,c=["\u0627","\u0648","\u06C6","\u0648\u0648","\u06D5","\u06CC","\u06CE"].some(l=>s.endsWith(l))?"\u06CC\u06D5":"\u06D5",
u=/^[a-zA-Z]+$/.test(s);return a==="null"||a==="undefined"?"\u062F\u0627\u0648\u0627\u06A9\u0631\u0627\u0648\u06D5":`\u0686\u0627\u0648\
\u06D5\u0695\u0648\u0627\u0646\u06A9\u0631\u0627\u0648\u06D5 ${o} \u0628\u06CE\u062A\u060C \u0628\u06D5\u06B5\u0627\u0645 ${s}${u?
"":c}`}case"invalid_value":return r.values.length===1?`\u0628\u06D5\u0647\u0627\u06A9\u06D5 \u0646\u0627\u062F\u0631\u0648\u0648\u0633\u062A\u06D5: \u0686\u0627\u0648\u06D5\u0695\u0648\u0627\u0646\u06A9\u0631\u0627\u0648\u06D5 ${J(
r.values[0])} \u0628\u06CE\u062A`:`\u0647\u06D5\u06B5\u0628\u0698\u0627\u0631\u062F\u06D5\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u0686\u0627\u0648\u06D5\u0695\u0648\u0627\u0646\u06A9\u0631\u0627\u0648\u06D5 \u06CC\u06D5\u06A9\u06CE\u06A9 \u0628\u06CE\u062A \u0644\u06D5 ${A(
r.values,"|")}`;case"too_big":{let o=t(r.origin);return o?`\u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0628\u06D5 \u0644\u0627\u06CC\u06D5\u0646\u06CC \u0632\u06C6\u0631\u06D5\u0648\u06D5 ${r.
maximum.toString()} ${o.unit} ${o.verb}`:`\u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0628\u06D5 \u0644\u0627\u06CC\u06D5\u0646\u06CC \u0632\u06C6\u0631\u06D5\u0648\u06D5 ${r.
maximum.toString()} \u0628\u06CE\u062A`}case"too_small":{let o=t(r.origin);return o?`\u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0628\u06D5 \u0644\u0627\u06CC\u06D5\u0646\u06CC \u06A9\u06D5\u0645\u06D5\u0648\u06D5 ${r.
minimum.toString()} ${o.unit} ${o.verb}`:`\u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0628\u06D5 \u0644\u0627\u06CC\u06D5\u0646\u06CC \u06A9\u06D5\u0645\u06D5\u0648\u06D5 ${r.
minimum.toString()} \u0628\u06CE\u062A`}case"invalid_format":{let o=r;return o.format==="starts_with"?`\u062F\u06D5\u0642\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u067E\u06CE\u0648\
\u06CC\u0633\u062A\u06D5 \u062F\u06D5\u0633\u062A\u067E\u06CE\u0628\u06A9\u0627\u062A \u0628\u06D5 "${o.prefix}"`:o.format===
"ends_with"?`\u062F\u06D5\u0642\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u06A9\u06C6\u062A\u0627\u06CC\u06CC\u0628\u06CE\u062A \u0628\u06D5 "${o.
suffix}"`:o.format==="includes"?`\u062F\u06D5\u0642\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 "${o.
includes}" \u0644\u06D5\u062E\u06C6\u0628\u06AF\u0631\u06CE\u062A`:o.format==="regex"?`\u062F\u06D5\u0642\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0644\u06D5\u06AF\u06D5\u06B5 \u067E\u0627\u062A\u06CE\u0631\
\u0646\u06CC ${o.pattern} \u0628\u06AF\u0648\u0646\u062C\u06CE\u062A`:`\u0628\u06D5\u0647\u0627\u06CC ${n[o.format]??r.format}\
 \u0646\u0627\u062F\u0631\u0648\u0633\u062A\u06D5`}case"not_multiple_of":return`\u0698\u0645\u0627\u0631\u06D5\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u062F\u06D5\u0628\u06CE\u062A \u0686\u06D5\u0646\u062F \u0647\u06CE\u0646\u062F\u06D5 \u0628\u06CE\u062A \u0628\u06C6 ${r.
divisor}`;case"unrecognized_keys":return`\u06A9\u0644\u06CC\u0644\u06CC \u0646\u06D5\u0646\u0627\u0633\u0631\u0627\u0648: ${A(
r.keys,", ")}`;case"invalid_key":return`\u06A9\u0644\u06CC\u0644\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A \u0644\u06D5 ${r.
origin}`;case"invalid_union":return r.options&&Array.isArray(r.options)&&r.options.length>0?`\u0628\u06D5\u0647\u0627\u06CC \u0646\u06D5\u0646\u0627\u0633\u0631\u0627\u0648 \u0647\u06D5\u06CC\u06D5. \u0628\u06D5\u0647\u0627\u06CC \
\u0686\u0627\u0648\u06D5\u0695\u0648\u0627\u0646\u06A9\u0631\u0627\u0648: ${r.options.map(a=>`'${a}'`).join(" | ")}`:"\u06CC\u06D5\
\u06A9\u06AF\u0631\u062A\u0646\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A";case"invalid_element":return`${r.origin}\
 \u0628\u06D5\u0647\u0627\u06A9\u06D5 \u0646\u0627\u062F\u0631\u0648\u0633\u062A\u06D5`;default:return"\u062A\u06CE\u06A9\u0631\u062F\u06D5\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A"}}};
function k_(){return{localeError:Ck()}}var Ak=()=>{let e={string:{unit:"znak\u016F",verb:"m\xEDt"},file:{unit:"bajt\u016F",verb:"m\xEDt"},array:{unit:"prvk\u016F",
verb:"m\xEDt"},set:{unit:"prvk\u016F",verb:"m\xEDt"},map:{unit:"prvk\u016F",verb:"m\xEDt"}};function t(r){return e[r]??null}
let n={regex:"regul\xE1rn\xED v\xFDraz",email:"e-mailov\xE1 adresa",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",
uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"datu\
m a \u010Das ve form\xE1tu ISO",date:"datum ve form\xE1tu ISO",time:"\u010Das ve form\xE1tu ISO",duration:"doba trv\xE1n\xED I\
SO",ipv4:"IPv4 adresa",ipv6:"IPv6 adresa",mac:"MAC adresa",cidrv4:"rozsah IPv4",cidrv6:"rozsah IPv6",base64:"\u0159et\u011Bzec zak\
\xF3dovan\xFD ve form\xE1tu base64",base64url:"\u0159et\u011Bzec zak\xF3dovan\xFD ve form\xE1tu base64url",json_string:"\
\u0159et\u011Bzec ve form\xE1tu JSON",e164:"\u010D\xEDslo E.164",credit_card:"\u010D\xEDslo kreditn\xED karty",currency_code:"\
k\xF3d m\u011Bny",iban:"IBAN",jwt:"JWT",template_literal:"vstup"},i={nan:"NaN",number:"\u010D\xEDslo",string:"\u0159et\u011Bzec",
function:"funkce",array:"pole"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),
s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no instanceof ${r.expected}, obdr\u017Eeno ${s}`:
`Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no ${o}, obdr\u017Eeno ${s}`}case"invalid_value":return r.values.length===1?`Nepla\
tn\xFD vstup: o\u010Dek\xE1v\xE1no ${J(r.values[0])}`:`Neplatn\xE1 mo\u017Enost: o\u010Dek\xE1v\xE1na jedna z hodnot ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`Hodnota je p\u0159\xEDli\u0161 velk\xE1: ${r.
origin??"hodnota"} mus\xED m\xEDt ${o}${r.maximum.toString()} ${a.unit??"prvk\u016F"}`:`Hodnota je p\u0159\xEDli\u0161 velk\xE1: ${r.
origin??"hodnota"} mus\xED b\xFDt ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);
return a?`Hodnota je p\u0159\xEDli\u0161 mal\xE1: ${r.origin??"hodnota"} mus\xED m\xEDt ${o}${r.minimum.toString()} ${a.
unit??"prvk\u016F"}`:`Hodnota je p\u0159\xEDli\u0161 mal\xE1: ${r.origin??"hodnota"} mus\xED b\xFDt ${o}${r.minimum.toString()}`}case"\
invalid_format":{let o=r;return o.format==="starts_with"?`Neplatn\xFD \u0159et\u011Bzec: mus\xED za\u010D\xEDnat na "${o.
prefix}"`:o.format==="ends_with"?`Neplatn\xFD \u0159et\u011Bzec: mus\xED kon\u010Dit na "${o.suffix}"`:o.format==="inclu\
des"?`Neplatn\xFD \u0159et\u011Bzec: mus\xED obsahovat "${o.includes}"`:o.format==="regex"?`Neplatn\xFD \u0159et\u011Bzec: mus\xED odpov\
\xEDdat vzoru ${o.pattern}`:`Neplatn\xFD form\xE1t ${n[o.format]??r.format}`}case"not_multiple_of":return`Neplatn\xE9 \u010D\xEDslo\
: mus\xED b\xFDt n\xE1sobkem ${r.divisor}`;case"unrecognized_keys":return`Nezn\xE1m\xE9 kl\xED\u010De: ${A(r.keys,", ")}`;case"\
invalid_key":return`Neplatn\xFD kl\xED\u010D v ${r.origin}`;case"invalid_union":return"Neplatn\xFD vstup";case"invalid_e\
lement":return`Neplatn\xE1 hodnota v ${r.origin}`;default:return"Neplatn\xFD vstup"}}};function I_(){return{localeError:Ak()}}var Dk=()=>{let e={string:{unit:"tegn",verb:"havde"},file:{unit:"bytes",verb:"havde"},array:{unit:"elementer",verb:"inde\
holdt"},set:{unit:"elementer",verb:"indeholdt"},map:{unit:"elementer",verb:"indeholdt"}};function t(r){return e[r]??null}
let n={regex:"input",email:"e-mailadresse",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"n\
anoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO dato- og klokkesl\xE6t",date:"\
ISO-dato",time:"ISO-klokkesl\xE6t",duration:"ISO-varighed",ipv4:"IPv4-adresse",ipv6:"IPv6-adresse",mac:"MAC-adresse",cidrv4:"\
IPv4-spektrum",cidrv6:"IPv6-spektrum",base64:"base64-kodet streng",base64url:"base64url-kodet streng",json_string:"JSON-\
streng",e164:"E.164-nummer",credit_card:"kreditkortnummer",currency_code:"valutakode",iban:"IBAN",jwt:"JWT",template_literal:"\
input"},i={nan:"NaN",string:"streng",number:"tal",boolean:"boolean",array:"liste",object:"objekt",set:"s\xE6t",file:"fil"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(
r.expected)?`Ugyldigt input: forventede instanceof ${r.expected}, fik ${s}`:`Ugyldigt input: forventede ${o}, fik ${s}`}case"\
invalid_value":return r.values.length===1?`Ugyldig v\xE6rdi: forventede ${J(r.values[0])}`:`Ugyldigt valg: forventede en\
 af f\xF8lgende ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin),s=i[r.origin]??r.origin;return a?
`For stor: forventede ${s??"value"} ${a.verb} ${o} ${r.maximum.toString()} ${a.unit??"elementer"}`:`For stor: forventede\
 ${s??"value"} havde ${o} ${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin),s=i[r.origin]??
r.origin;return a?`For lille: forventede ${s} ${a.verb} ${o} ${r.minimum.toString()} ${a.unit}`:`For lille: forventede ${s}\
 havde ${o} ${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Ugyldig streng: skal\
 starte med "${o.prefix}"`:o.format==="ends_with"?`Ugyldig streng: skal ende med "${o.suffix}"`:o.format==="includes"?`U\
gyldig streng: skal indeholde "${o.includes}"`:o.format==="regex"?`Ugyldig streng: skal matche m\xF8nsteret ${o.pattern}`:
`Ugyldig ${n[o.format]??r.format}`}case"not_multiple_of":return`Ugyldigt tal: skal v\xE6re deleligt med ${r.divisor}`;case"\
unrecognized_keys":return`${r.keys.length>1?"Ukendte n\xF8gler":"Ukendt n\xF8gle"}: ${A(r.keys,", ")}`;case"invalid_key":
return`Ugyldig n\xF8gle i ${r.origin}`;case"invalid_union":return"Ugyldigt input: matcher ingen af de tilladte typer";case"\
invalid_element":return`Ugyldig v\xE6rdi i ${r.origin}`;default:return"Ugyldigt input"}}};function R_(){return{localeError:Dk()}}var Mk=()=>{let e={string:{unit:"Zeichen",verb:"zu haben"},file:{unit:"Bytes",verb:"zu haben"},array:{unit:"Elemente",verb:"\
zu haben"},set:{unit:"Elemente",verb:"zu haben"},map:{unit:"Elemente",verb:"zu haben"}};function t(r){return e[r]??null}
let n={regex:"Eingabe",email:"E-Mail-Adresse",url:"URL",emoji:"Emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"\
nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO-Datum und -Uhrzeit",date:"\
ISO-Datum",time:"ISO-Uhrzeit",duration:"ISO-Dauer",ipv4:"IPv4-Adresse",ipv6:"IPv6-Adresse",mac:"MAC-Adresse",cidrv4:"IPv\
4-Bereich",cidrv6:"IPv6-Bereich",base64:"Base64-codierter String",base64url:"Base64-URL-codierter String",json_string:"J\
SON-String",e164:"E.164-Nummer",credit_card:"Kreditkartennummer",currency_code:"W\xE4hrungscode",iban:"IBAN",jwt:"JWT",template_literal:"\
Eingabe"},i={nan:"NaN",number:"Zahl",array:"Array"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.
expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Ung\xFCltige Eingabe: erwartet instanceof ${r.expected}\
, erhalten ${s}`:`Ung\xFCltige Eingabe: erwartet ${o}, erhalten ${s}`}case"invalid_value":return r.values.length===1?`Un\
g\xFCltige Eingabe: erwartet ${J(r.values[0])}`:`Ung\xFCltige Option: erwartet eine von ${A(r.values,"|")}`;case"too_big":{
let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`Zu gro\xDF: erwartet, dass ${r.origin??"Wert"} ${o}${r.maximum.toString()}\
 ${a.unit??"Elemente"} hat`:`Zu gro\xDF: erwartet, dass ${r.origin??"Wert"} ${o}${r.maximum.toString()} ist`}case"too_sm\
all":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`Zu klein: erwartet, dass ${r.origin} ${o}${r.minimum.toString()}\
 ${a.unit} hat`:`Zu klein: erwartet, dass ${r.origin} ${o}${r.minimum.toString()} ist`}case"invalid_format":{let o=r;return o.
format==="starts_with"?`Ung\xFCltiger String: muss mit "${o.prefix}" beginnen`:o.format==="ends_with"?`Ung\xFCltiger String\
: muss mit "${o.suffix}" enden`:o.format==="includes"?`Ung\xFCltiger String: muss "${o.includes}" enthalten`:o.format===
"regex"?`Ung\xFCltiger String: muss dem Muster ${o.pattern} entsprechen`:`Ung\xFCltig: ${n[o.format]??r.format}`}case"no\
t_multiple_of":return`Ung\xFCltige Zahl: muss ein Vielfaches von ${r.divisor} sein`;case"unrecognized_keys":return`${r.keys.
length>1?"Unbekannte Schl\xFCssel":"Unbekannter Schl\xFCssel"}: ${A(r.keys,", ")}`;case"invalid_key":return`Ung\xFCltiger S\
chl\xFCssel in ${r.origin}`;case"invalid_union":return"Ung\xFCltige Eingabe";case"invalid_element":return`Ung\xFCltiger Wer\
t in ${r.origin}`;default:return"Ung\xFCltige Eingabe"}}};function P_(){return{localeError:Mk()}}var qk=()=>{let e={string:{unit:"\u03C7\u03B1\u03C1\u03B1\u03BA\u03C4\u03AE\u03C1\u03B5\u03C2",verb:"\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9"},
file:{unit:"bytes",verb:"\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9"},array:{unit:"\u03C3\u03C4\u03BF\u03B9\u03C7\u03B5\u03AF\u03B1",
verb:"\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9"},set:{unit:"\u03C3\u03C4\u03BF\u03B9\u03C7\u03B5\u03AF\u03B1",verb:"\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9"},
map:{unit:"\u03BA\u03B1\u03C4\u03B1\u03C7\u03C9\u03C1\u03AE\u03C3\u03B5\u03B9\u03C2",verb:"\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9"}};
function t(r){return e[r]??null}let n={regex:"\u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2",email:"\u03B4\u03B9\u03B5\u03CD\u03B8\u03C5\u03BD\u03C3\u03B7 email",
url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",
ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03AF\u03B1 \u03BA\u03B1\u03B9 \u03CE\u03C1\u03B1",
date:"ISO \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03AF\u03B1",time:"ISO \u03CE\u03C1\u03B1",duration:"ISO \u03B4\u03B9\u03AC\u03C1\
\u03BA\u03B5\u03B9\u03B1",ipv4:"\u03B4\u03B9\u03B5\u03CD\u03B8\u03C5\u03BD\u03C3\u03B7 IPv4",ipv6:"\u03B4\u03B9\u03B5\u03CD\u03B8\u03C5\u03BD\u03C3\u03B7 IPv6",
mac:"\u03B4\u03B9\u03B5\u03CD\u03B8\u03C5\u03BD\u03C3\u03B7 MAC",cidrv4:"\u03B5\u03CD\u03C1\u03BF\u03C2 IPv4",cidrv6:"\u03B5\u03CD\
\u03C1\u03BF\u03C2 IPv6",base64:"\u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC \u03BA\u03C9\u03B4\u03B9\u03BA\u03BF\u03C0\u03BF\u03B9\u03B7\u03BC\u03AD\u03BD\u03B7 \u03C3\u03B5 base64",
base64url:"\u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC \u03BA\u03C9\u03B4\u03B9\u03BA\u03BF\u03C0\u03BF\u03B9\u03B7\u03BC\u03AD\u03BD\u03B7 \u03C3\u03B5 base64url",
json_string:"\u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC JSON",e164:"\u03B1\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2 E.164",
credit_card:"\u03B1\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2 \u03C0\u03B9\u03C3\u03C4\u03C9\u03C4\u03B9\u03BA\u03AE\u03C2 \u03BA\u03AC\u03C1\u03C4\u03B1\u03C2",
currency_code:"\u03BA\u03C9\u03B4\u03B9\u03BA\u03CC\u03C2 \u03BD\u03BF\u03BC\u03AF\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2",
iban:"IBAN",jwt:"JWT",template_literal:"\u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2"},i={nan:"NaN"};return r=>{switch(r.code){case"\
invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return typeof r.expected=="string"&&/^[A-Z]/.test(
r.expected)?`\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD instanceof ${r.
expected}, \u03BB\u03AE\u03C6\u03B8\u03B7\u03BA\u03B5 ${s}`:`\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${o}\
, \u03BB\u03AE\u03C6\u03B8\u03B7\u03BA\u03B5 ${s}`}case"invalid_value":return r.values.length===1?`\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2: \u03B1\u03BD\
\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${J(r.values[0])}`:`\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD \u03AD\u03BD\u03B1 \u03B1\u03C0\u03CC ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u03A0\u03BF\u03BB\u03CD \u03BC\u03B5\u03B3\u03AC\u03BB\u03BF: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${r.
origin??"\u03C4\u03B9\u03BC\u03AE"} \u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9 ${o}${r.maximum.toString()} ${a.unit??"\u03C3\u03C4\u03BF\u03B9\u03C7\u03B5\u03AF\
\u03B1"}`:`\u03A0\u03BF\u03BB\u03CD \u03BC\u03B5\u03B3\u03AC\u03BB\u03BF: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${r.
origin??"\u03C4\u03B9\u03BC\u03AE"} \u03BD\u03B1 \u03B5\u03AF\u03BD\u03B1\u03B9 ${o}${r.maximum.toString()}`}case"too_sm\
all":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\u03A0\u03BF\u03BB\u03CD \u03BC\u03B9\u03BA\u03C1\u03CC: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${r.
origin} \u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9 ${o}${r.minimum.toString()} ${a.unit}`:`\u03A0\u03BF\u03BB\u03CD \u03BC\u03B9\u03BA\u03C1\u03CC: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${r.
origin} \u03BD\u03B1 \u03B5\u03AF\u03BD\u03B1\u03B9 ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.
format==="starts_with"?`\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03BE\u03B5\u03BA\u03B9\u03BD\u03AC \u03BC\u03B5 "${o.
prefix}"`:o.format==="ends_with"?`\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03C4\u03B5\u03BB\u03B5\u03B9\u03CE\u03BD\u03B5\u03B9 \u03BC\u03B5 "${o.
suffix}"`:o.format==="includes"?`\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03C0\u03B5\u03C1\u03B9\u03AD\u03C7\u03B5\u03B9 "${o.
includes}"`:o.format==="regex"?`\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03C4\u03B1\u03B9\u03C1\u03B9\u03AC\u03B6\u03B5\u03B9 \u03BC\u03B5 \u03C4\u03BF \u03BC\u03BF\u03C4\u03AF\u03B2\u03BF ${o.
pattern}`:`\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03BF: ${n[o.format]??r.format}`}case"not_multiple_of":return`\u039C\u03B7 \
\u03AD\u03B3\u03BA\u03C5\u03C1\u03BF\u03C2 \u03B1\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03B5\u03AF\u03BD\u03B1\u03B9 \u03C0\u03BF\u03BB\u03BB\u03B1\u03C0\u03BB\u03AC\u03C3\u03B9\u03BF \u03C4\u03BF\u03C5 ${r.
divisor}`;case"unrecognized_keys":return`\u0386\u03B3\u03BD\u03C9\u03C3\u03C4${r.keys.length>1?"\u03B1":"\u03BF"} \u03BA\u03BB\u03B5\u03B9\u03B4${r.
keys.length>1?"\u03B9\u03AC":"\u03AF"}: ${A(r.keys,", ")}`;case"invalid_key":return`\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03BF \u03BA\u03BB\u03B5\u03B9\u03B4\u03AF \u03C3\u03C4\u03BF ${r.
origin}`;case"invalid_union":return"\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2";case"\
invalid_element":return`\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C4\u03B9\u03BC\u03AE \u03C3\u03C4\u03BF ${r.
origin}`;default:return"\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2"}}};
function E_(){return{localeError:qk()}}var Uk=()=>{let e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"\
to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function t(o){return e[o]??null}let n={
regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",
guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"\
ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"\
IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 nu\
mber",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={
nan:"NaN"};function r(o,a){return o==="number"&&typeof a=="number"&&!Number.isFinite(a)?String(a):i[o]??o}return o=>{switch(o.
code){case"invalid_type":{let a=r(o.expected),s=H(o.input),c=r(s,o.input);return`Invalid input: expected ${a}, received ${c}`}case"\
invalid_value":return o.values.length===1?`Invalid input: expected ${J(o.values[0])}`:`Invalid option: expected one of ${A(
o.values,"|")}`;case"too_big":{let a=o.exact?"exactly ":o.inclusive?"<=":"<",s=t(o.origin);return s?`Too big: expected ${o.
origin??"value"} to have ${a}${o.maximum.toString()} ${s.unit??"elements"}`:`Too big: expected ${o.origin??"value"} to b\
e ${a}${o.maximum.toString()}`}case"too_small":{let a=o.exact?"exactly ":o.inclusive?">=":">",s=t(o.origin);return s?`To\
o small: expected ${o.origin} to have ${a}${o.minimum.toString()} ${s.unit}`:`Too small: expected ${o.origin} to be ${a}${o.
minimum.toString()}`}case"invalid_format":{let a=o;return a.format==="starts_with"?`Invalid string: must start with "${a.
prefix}"`:a.format==="ends_with"?`Invalid string: must end with "${a.suffix}"`:a.format==="includes"?`Invalid string: mu\
st include "${a.includes}"`:a.format==="regex"?`Invalid string: must match pattern ${a.pattern}`:`Invalid ${n[a.format]??
o.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${o.divisor}`;case"unrecognized_keys":return`\
Unrecognized key${o.keys.length>1?"s":""}: ${A(o.keys,", ")}`;case"invalid_key":return`Invalid key in ${o.origin}`;case"\
invalid_union":return o.options&&Array.isArray(o.options)&&o.options.length>0?`Invalid discriminator value. Expected ${o.
options.map(s=>`'${s}'`).join(" | ")}`:o.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"\
invalid_element":return`Invalid value in ${o.origin}`;default:return"Invalid input"}}};function cc(){return{localeError:Uk()}}var Lk=()=>{let e={string:{unit:"karaktrojn",verb:"havi"},file:{unit:"bajtojn",verb:"havi"},array:{unit:"elementojn",verb:"\
havi"},set:{unit:"elementojn",verb:"havi"},map:{unit:"elementojn",verb:"havi"}};function t(r){return e[r]??null}let n={regex:"\
enigo",email:"retadreso",url:"URL",emoji:"emo\u011Dio",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"\
GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO-datotempo",date:"ISO-dato",time:"ISO-t\
empo",duration:"ISO-da\u016Dro",ipv4:"IPv4-adreso",ipv6:"IPv6-adreso",mac:"MAC-adreso",cidrv4:"IPv4-rango",cidrv6:"IPv6-\
rango",base64:"64-ume kodita karaktraro",base64url:"URL-64-ume kodita karaktraro",json_string:"JSON-karaktraro",e164:"E.\
164-nombro",credit_card:"kreditkarta numero",currency_code:"valuta kodo",iban:"IBAN",jwt:"JWT",template_literal:"enigo"},
i={nan:"NaN",number:"nombro",array:"tabelo",null:"senvalora"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Nevalida enigo: atendi\u011Dis instanceof ${r.expected}\
, ricevi\u011Dis ${s}`:`Nevalida enigo: atendi\u011Dis ${o}, ricevi\u011Dis ${s}`}case"invalid_value":return r.values.length===
1?`Nevalida enigo: atendi\u011Dis ${J(r.values[0])}`:`Nevalida opcio: atendi\u011Dis unu el ${A(r.values,"|")}`;case"too\
_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`Tro granda: atendi\u011Dis ke ${r.origin??"valoro"} havu ${o}${r.
maximum.toString()} ${a.unit??"elementojn"}`:`Tro granda: atendi\u011Dis ke ${r.origin??"valoro"} havu ${o}${r.maximum.toString()}`}case"\
too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`Tro malgranda: atendi\u011Dis ke ${r.origin} havu ${o}${r.
minimum.toString()} ${a.unit}`:`Tro malgranda: atendi\u011Dis ke ${r.origin} estu ${o}${r.minimum.toString()}`}case"inva\
lid_format":{let o=r;return o.format==="starts_with"?`Nevalida karaktraro: devas komenci\u011Di per "${o.prefix}"`:o.format===
"ends_with"?`Nevalida karaktraro: devas fini\u011Di per "${o.suffix}"`:o.format==="includes"?`Nevalida karaktraro: devas\
 inkluzivi "${o.includes}"`:o.format==="regex"?`Nevalida karaktraro: devas kongrui kun la modelo ${o.pattern}`:`Nevalida\
 ${n[o.format]??r.format}`}case"not_multiple_of":return`Nevalida nombro: devas esti oblo de ${r.divisor}`;case"unrecogni\
zed_keys":return`Nekonata${r.keys.length>1?"j":""} \u015Dlosilo${r.keys.length>1?"j":""}: ${A(r.keys,", ")}`;case"invali\
d_key":return`Nevalida \u015Dlosilo en ${r.origin}`;case"invalid_union":return"Nevalida enigo";case"invalid_element":return`\
Nevalida valoro en ${r.origin}`;default:return"Nevalida enigo"}}};function T_(){return{localeError:Lk()}}var Vk=()=>{let e={string:{unit:"caracteres",verb:"tener"},file:{unit:"bytes",verb:"tener"},array:{unit:"elementos",verb:"\
tener"},set:{unit:"elementos",verb:"tener"}};function t(r){return e[r]??null}let n={regex:"entrada",email:"direcci\xF3n de \
correo electr\xF3nico",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"\
cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"fecha y hora ISO",date:"fecha ISO",time:"hora ISO",duration:"\
duraci\xF3n ISO",ipv4:"direcci\xF3n IPv4",ipv6:"direcci\xF3n IPv6",mac:"direcci\xF3n MAC",cidrv4:"rango IPv4",cidrv6:"ra\
ngo IPv6",base64:"cadena codificada en base64",base64url:"URL codificada en base64",json_string:"cadena JSON",e164:"n\xFAme\
ro E.164",credit_card:"n\xFAmero de tarjeta de cr\xE9dito",currency_code:"c\xF3digo de moneda",iban:"IBAN",jwt:"JWT",template_literal:"\
entrada"},i={nan:"NaN",string:"texto",number:"n\xFAmero",boolean:"booleano",array:"arreglo",object:"objeto",set:"conjunt\
o",file:"archivo",date:"fecha",bigint:"n\xFAmero grande",symbol:"s\xEDmbolo",undefined:"indefinido",null:"nulo",function:"\
funci\xF3n",map:"mapa",record:"registro",tuple:"tupla",enum:"enumeraci\xF3n",union:"uni\xF3n",literal:"literal",promise:"\
promesa",void:"vac\xEDo",never:"nunca",unknown:"desconocido",any:"cualquiera"};return r=>{switch(r.code){case"invalid_ty\
pe":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Entrada inv\xE1lida: se espera\
ba instanceof ${r.expected}, recibido ${s}`:`Entrada inv\xE1lida: se esperaba ${o}, recibido ${s}`}case"invalid_value":return r.
values.length===1?`Entrada inv\xE1lida: se esperaba ${J(r.values[0])}`:`Opci\xF3n inv\xE1lida: se esperaba una de ${A(r.
values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin),s=i[r.origin]??r.origin;return a?`Demasiado grande\
: se esperaba que ${s??"valor"} tuviera ${o}${r.maximum.toString()} ${a.unit??"elementos"}`:`Demasiado grande: se espera\
ba que ${s??"valor"} fuera ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin),s=i[r.
origin]??r.origin;return a?`Demasiado peque\xF1o: se esperaba que ${s} tuviera ${o}${r.minimum.toString()} ${a.unit}`:`D\
emasiado peque\xF1o: se esperaba que ${s} fuera ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format===
"starts_with"?`Cadena inv\xE1lida: debe comenzar con "${o.prefix}"`:o.format==="ends_with"?`Cadena inv\xE1lida: debe termin\
ar en "${o.suffix}"`:o.format==="includes"?`Cadena inv\xE1lida: debe incluir "${o.includes}"`:o.format==="regex"?`Cadena\
 inv\xE1lida: debe coincidir con el patr\xF3n ${o.pattern}`:`Inv\xE1lido ${n[o.format]??r.format}`}case"not_multiple_of":
return`N\xFAmero inv\xE1lido: debe ser m\xFAltiplo de ${r.divisor}`;case"unrecognized_keys":return`Llave${r.keys.length>
1?"s":""} desconocida${r.keys.length>1?"s":""}: ${A(r.keys,", ")}`;case"invalid_key":return`Llave inv\xE1lida en ${i[r.origin]??
r.origin}`;case"invalid_union":return"Entrada inv\xE1lida";case"invalid_element":return`Valor inv\xE1lido en ${i[r.origin]??
r.origin}`;default:return"Entrada inv\xE1lida"}}};function x_(){return{localeError:Vk()}}var Zk=()=>{let e={string:{unit:"\u06A9\u0627\u0631\u0627\u06A9\u062A\u0631",verb:"\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F"},
file:{unit:"\u0628\u0627\u06CC\u062A",verb:"\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F"},array:{unit:"\u0622\u06CC\u062A\u0645",
verb:"\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F"},set:{unit:"\u0622\u06CC\u062A\u0645",verb:"\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F"},
map:{unit:"\u0622\u06CC\u062A\u0645",verb:"\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F"}};function t(r){return e[r]??
null}let n={regex:"\u0648\u0631\u0648\u062F\u06CC",email:"\u0622\u062F\u0631\u0633 \u0627\u06CC\u0645\u06CC\u0644",url:"\
URL",emoji:"\u0627\u06CC\u0645\u0648\u062C\u06CC",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",
cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\u062A\u0627\u0631\u06CC\u062E \u0648 \u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648",
date:"\u062A\u0627\u0631\u06CC\u062E \u0627\u06CC\u0632\u0648",time:"\u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648",
duration:"\u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648",ipv4:"IPv4 \u0622\u062F\u0631\u0633",ipv6:"\
IPv6 \u0622\u062F\u0631\u0633",mac:"MAC \u0622\u062F\u0631\u0633",cidrv4:"IPv4 \u062F\u0627\u0645\u0646\u0647",cidrv6:"I\
Pv6 \u062F\u0627\u0645\u0646\u0647",base64:"base64-encoded \u0631\u0634\u062A\u0647",base64url:"base64url-encoded \u0631\u0634\u062A\u0647",
json_string:"JSON \u0631\u0634\u062A\u0647",e164:"E.164 \u0639\u062F\u062F",credit_card:"\u0634\u0645\u0627\u0631\u0647 \u06A9\u0627\u0631\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u06CC",
currency_code:"\u06A9\u062F \u0627\u0631\u0632",iban:"IBAN",jwt:"JWT",template_literal:"\u0648\u0631\u0648\u062F\u06CC"},
i={nan:"NaN",number:"\u0639\u062F\u062F",array:"\u0622\u0631\u0627\u06CC\u0647"};return r=>{switch(r.code){case"invalid_\
type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A i\
nstanceof ${r.expected} \u0645\u06CC\u200C\u0628\u0648\u062F\u060C ${s} \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F`:
`\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A ${o}\
 \u0645\u06CC\u200C\u0628\u0648\u062F\u060C ${s} \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F`}case"invalid_value":
return r.values.length===1?`\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A ${J(
r.values[0])} \u0645\u06CC\u200C\u0628\u0648\u062F`:`\u06AF\u0632\u06CC\u0646\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A \u06CC\u06A9\u06CC \u0627\u0632 ${A(
r.values,"|")} \u0645\u06CC\u200C\u0628\u0648\u062F`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u062E\
\u06CC\u0644\u06CC \u0628\u0632\u0631\u06AF: ${r.origin??"\u0645\u0642\u062F\u0627\u0631"} \u0628\u0627\u06CC\u062F ${o}${r.
maximum.toString()} ${a.unit??"\u0639\u0646\u0635\u0631"} \u0628\u0627\u0634\u062F`:`\u062E\u06CC\u0644\u06CC \u0628\u0632\u0631\u06AF: ${r.
origin??"\u0645\u0642\u062F\u0627\u0631"} \u0628\u0627\u06CC\u062F ${o}${r.maximum.toString()} \u0628\u0627\u0634\u062F`}case"\
too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\u062E\u06CC\u0644\u06CC \u06A9\u0648\u0686\u06A9: ${r.origin}\
 \u0628\u0627\u06CC\u062F ${o}${r.minimum.toString()} ${a.unit} \u0628\u0627\u0634\u062F`:`\u062E\u06CC\u0644\u06CC \u06A9\u0648\u0686\u06A9: ${r.
origin} \u0628\u0627\u06CC\u062F ${o}${r.minimum.toString()} \u0628\u0627\u0634\u062F`}case"invalid_format":{let o=r;return o.
format==="starts_with"?`\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 "${o.
prefix}" \u0634\u0631\u0648\u0639 \u0634\u0648\u062F`:o.format==="ends_with"?`\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 "${o.
suffix}" \u062A\u0645\u0627\u0645 \u0634\u0648\u062F`:o.format==="includes"?`\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0634\u0627\u0645\u0644 "${o.
includes}" \u0628\u0627\u0634\u062F`:o.format==="regex"?`\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 \u0627\u0644\u06AF\u0648\u06CC ${o.
pattern} \u0645\u0637\u0627\u0628\u0642\u062A \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F`:`${n[o.format]??r.
format} \u0646\u0627\u0645\u0639\u062A\u0628\u0631`}case"not_multiple_of":return`\u0639\u062F\u062F \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0645\u0636\u0631\u0628 ${r.
divisor} \u0628\u0627\u0634\u062F`;case"unrecognized_keys":return`\u06A9\u0644\u06CC\u062F${r.keys.length>1?"\u0647\u0627\u06CC":
""} \u0646\u0627\u0634\u0646\u0627\u0633: ${A(r.keys,", ")}`;case"invalid_key":return`\u06A9\u0644\u06CC\u062F \u0646\u0627\u0634\u0646\u0627\u0633 \u062F\u0631 ${r.
origin}`;case"invalid_union":return"\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631";case"inva\
lid_element":return`\u0645\u0642\u062F\u0627\u0631 \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u062F\u0631 ${r.origin}`;default:
return"\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631"}}};function O_(){return{localeError:Zk()}}var Fk=()=>{let e={string:{unit:"merkki\xE4",subject:"merkkijonon"},file:{unit:"tavua",subject:"tiedoston"},array:{unit:"\
alkiota",subject:"listan"},set:{unit:"alkiota",subject:"joukon"},map:{unit:"alkiota",subject:"kuvauksen"},number:{unit:"",
subject:"luvun"},bigint:{unit:"",subject:"suuren kokonaisluvun"},int:{unit:"",subject:"kokonaisluvun"},date:{unit:"",subject:"\
p\xE4iv\xE4m\xE4\xE4r\xE4n"}};function t(r){return e[r]??null}let n={regex:"s\xE4\xE4nn\xF6llinen lauseke",email:"s\xE4hk\xF6p\
ostiosoite",url:"URL-osoite",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"\
cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO-aikaleima",date:"ISO-p\xE4iv\xE4m\xE4\xE4r\xE4",time:"\
ISO-aika",duration:"ISO-kesto",ipv4:"IPv4-osoite",ipv6:"IPv6-osoite",mac:"MAC-osoite",cidrv4:"IPv4-alue",cidrv6:"IPv6-al\
ue",base64:"base64-koodattu merkkijono",base64url:"base64url-koodattu merkkijono",json_string:"JSON-merkkijono",e164:"E.\
164-luku",credit_card:"luottokortin numero",currency_code:"valuuttakoodi",iban:"IBAN",jwt:"JWT",template_literal:"templa\
attimerkkijono"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),
s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Virheellinen tyyppi: odotettiin instanceof ${r.expected}, oli ${s}`:`Virheell\
inen tyyppi: odotettiin ${o}, oli ${s}`}case"invalid_value":return r.values.length===1?`Virheellinen sy\xF6te: t\xE4ytyy olla ${J(
r.values[0])}`:`Virheellinen valinta: t\xE4ytyy olla yksi seuraavista: ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?
"<=":"<",a=t(r.origin);return a?`Liian suuri: ${a.subject} t\xE4ytyy olla ${o}${r.maximum.toString()} ${a.unit}`.trim():
`Liian suuri: arvon t\xE4ytyy olla ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);
return a?`Liian pieni: ${a.subject} t\xE4ytyy olla ${o}${r.minimum.toString()} ${a.unit}`.trim():`Liian pieni: arvon t\xE4y\
tyy olla ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Virheellinen sy\xF6te:\
 t\xE4ytyy alkaa "${o.prefix}"`:o.format==="ends_with"?`Virheellinen sy\xF6te: t\xE4ytyy loppua "${o.suffix}"`:o.format===
"includes"?`Virheellinen sy\xF6te: t\xE4ytyy sis\xE4lt\xE4\xE4 "${o.includes}"`:o.format==="regex"?`Virheellinen sy\xF6te: \
t\xE4ytyy vastata s\xE4\xE4nn\xF6llist\xE4 lauseketta ${o.pattern}`:`Virheellinen ${n[o.format]??r.format}`}case"not_mul\
tiple_of":return`Virheellinen luku: t\xE4ytyy olla luvun ${r.divisor} monikerta`;case"unrecognized_keys":return`${r.keys.
length>1?"Tuntemattomat avaimet":"Tuntematon avain"}: ${A(r.keys,", ")}`;case"invalid_key":return"Virheellinen avain tie\
tueessa";case"invalid_union":return"Virheellinen unioni";case"invalid_element":return"Virheellinen arvo joukossa";default:
return"Virheellinen sy\xF6te"}}};function j_(){return{localeError:Fk()}}var Jk=()=>{let e={string:{unit:"caract\xE8res",verb:"avoir"},file:{unit:"octets",verb:"avoir"},array:{unit:"\xE9l\xE9ments",
verb:"avoir"},set:{unit:"\xE9l\xE9ments",verb:"avoir"}};function t(r){return e[r]??null}let n={regex:"expression r\xE9guli\xE8\
re",email:"adresse e-mail",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUI\
D",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"date et heure ISO",date:"date ISO",time:"heur\
e ISO",duration:"dur\xE9e ISO",ipv4:"adresse IPv4",ipv6:"adresse IPv6",mac:"adresse MAC",cidrv4:"plage IPv4",cidrv6:"pla\
ge IPv6",base64:"cha\xEEne de caract\xE8res encod\xE9e en base64",base64url:"cha\xEEne de caract\xE8res encod\xE9e en base64url",
json_string:"cha\xEEne de caract\xE8res JSON",e164:"num\xE9ro au format E.164",credit_card:"num\xE9ro de carte de cr\xE9dit",
currency_code:"code de devise",iban:"IBAN",jwt:"JWT",template_literal:"entr\xE9e"},i={string:"cha\xEEne de caract\xE8res",
number:"nombre",int:"entier",boolean:"bool\xE9en",bigint:"grand entier",symbol:"symbole",undefined:"ind\xE9fini",null:"n\
ull",never:"jamais",void:"vide",date:"date",array:"tableau",object:"objet",tuple:"tuple",record:"record",map:"map",set:"\
ensemble",file:"fichier",nonoptional:"non optionnel",nan:"NaN",function:"fonction"};return r=>{switch(r.code){case"inval\
id_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Entr\xE9e invalide : inst\
ance de ${r.expected} attendu, ${s} re\xE7u`:`Entr\xE9e invalide : ${o} attendu, ${s} re\xE7u`}case"invalid_value":return r.
values.length===1?`Entr\xE9e invalide : ${J(r.values[0])} attendu`:`Option invalide : une valeur parmi ${A(r.values,"|")}\
 attendue`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`Trop grand : ${i[r.origin]??"valeur"} doit ${a.
verb} ${o}${r.maximum.toString()} ${a.unit??"\xE9l\xE9ment(s)"}`:`Trop grand : ${i[r.origin]??"valeur"} doit \xEAtre ${o}${r.
maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`Trop petit : ${i[r.origin]??"va\
leur"} doit ${a.verb} ${o}${r.minimum.toString()} ${a.unit}`:`Trop petit : ${i[r.origin]??"valeur"} doit \xEAtre ${o}${r.
minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Cha\xEEne de caract\xE8res invalide : doit\
 commencer par "${o.prefix}"`:o.format==="ends_with"?`Cha\xEEne de caract\xE8res invalide : doit se terminer par "${o.suffix}\
"`:o.format==="includes"?`Cha\xEEne de caract\xE8res invalide : doit inclure "${o.includes}"`:o.format==="regex"?`Cha\xEEne\
 de caract\xE8res invalide : doit correspondre au motif ${o.pattern}`:`${n[o.format]??r.format} invalide`}case"not_multi\
ple_of":return`Nombre invalide : doit \xEAtre un multiple de ${r.divisor}`;case"unrecognized_keys":return`Cl\xE9${r.keys.
length>1?"s":""} non reconnue${r.keys.length>1?"s":""} : ${A(r.keys,", ")}`;case"invalid_key":return`Cl\xE9 invalide dans ${r.
origin}`;case"invalid_union":return"Entr\xE9e invalide";case"invalid_element":return`Valeur invalide dans ${r.origin}`;default:
return"Entr\xE9e invalide"}}};function N_(){return{localeError:Jk()}}var Hk=()=>{let e={string:{unit:"caract\xE8res",verb:"avoir"},file:{unit:"octets",verb:"avoir"},array:{unit:"\xE9l\xE9ments",
verb:"avoir"},set:{unit:"\xE9l\xE9ments",verb:"avoir"},map:{unit:"\xE9l\xE9ments",verb:"avoir"}};function t(r){return e[r]??
null}let n={regex:"entr\xE9e",email:"adresse courriel",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv\
6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"date-heure ISO",date:"\
date ISO",time:"heure ISO",duration:"dur\xE9e ISO",ipv4:"adresse IPv4",ipv6:"adresse IPv6",mac:"adresse MAC",cidrv4:"pla\
ge IPv4",cidrv6:"plage IPv6",base64:"cha\xEEne encod\xE9e en base64",base64url:"cha\xEEne encod\xE9e en base64url",json_string:"\
cha\xEEne JSON",e164:"num\xE9ro E.164",credit_card:"num\xE9ro de carte de cr\xE9dit",currency_code:"code de devise",iban:"\
IBAN",jwt:"JWT",template_literal:"entr\xE9e"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Entr\xE9e invalide : attendu instanceof ${r.expected}\
, re\xE7u ${s}`:`Entr\xE9e invalide : attendu ${o}, re\xE7u ${s}`}case"invalid_value":return r.values.length===1?`Entr\xE9e\
 invalide : attendu ${J(r.values[0])}`:`Option invalide : attendu l'une des valeurs suivantes ${A(r.values,"|")}`;case"t\
oo_big":{let o=r.inclusive?"\u2264":"<",a=t(r.origin);return a?`Trop grand : attendu que ${r.origin??"la valeur"} ait ${o}${r.
maximum.toString()} ${a.unit}`:`Trop grand : attendu que ${r.origin??"la valeur"} soit ${o}${r.maximum.toString()}`}case"\
too_small":{let o=r.inclusive?"\u2265":">",a=t(r.origin);return a?`Trop petit : attendu que ${r.origin} ait ${o}${r.minimum.
toString()} ${a.unit}`:`Trop petit : attendu que ${r.origin} soit ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;
return o.format==="starts_with"?`Cha\xEEne invalide : doit commencer par "${o.prefix}"`:o.format==="ends_with"?`Cha\xEEne i\
nvalide : doit se terminer par "${o.suffix}"`:o.format==="includes"?`Cha\xEEne invalide : doit inclure "${o.includes}"`:
o.format==="regex"?`Cha\xEEne invalide : doit correspondre au motif ${o.pattern}`:`${n[o.format]??r.format} invalide`}case"\
not_multiple_of":return`Nombre invalide : doit \xEAtre un multiple de ${r.divisor}`;case"unrecognized_keys":return`Cl\xE9${r.
keys.length>1?"s":""} non reconnue${r.keys.length>1?"s":""} : ${A(r.keys,", ")}`;case"invalid_key":return`Cl\xE9 invalide d\
ans ${r.origin}`;case"invalid_union":return"Entr\xE9e invalide";case"invalid_element":return`Valeur invalide dans ${r.origin}`;default:
return"Entr\xE9e invalide"}}};function C_(){return{localeError:Hk()}}var Bk=()=>{let e={string:{unit:"\u0A85\u0A95\u0ACD\u0AB7\u0AB0",verb:"\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F"},
file:{unit:"\u0AAC\u0ABE\u0AAF\u0A9F",verb:"\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F"},array:{unit:"\u0A86\u0A87\u0A9F\u0AAE",
verb:"\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F"},set:{unit:"\u0A86\u0A87\u0A9F\u0AAE",verb:"\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F"},
map:{unit:"\u0A8F\u0AA8\u0ACD\u0A9F\u0ACD\u0AB0\u0AC0",verb:"\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F"}};function t(r){
return e[r]??null}let n={regex:"\u0A87\u0AA8\u0AAA\u0AC1\u0A9F",email:"\u0A88\u0AAE\u0AC7\u0A87\u0AB2 \u0A8F\u0AA1\u0ACD\u0AB0\u0AC7\u0AB8",
url:"URL",emoji:"\u0A87\u0AAE\u0ACB\u0A9C\u0AC0",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",
cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO \u0AA4\u0ABE\u0AB0\u0AC0\u0A96 \u0A85\u0AA8\u0AC7 \u0AB8\u0AAE\u0AAF",
date:"ISO \u0AA4\u0ABE\u0AB0\u0AC0\u0A96",time:"ISO \u0AB8\u0AAE\u0AAF",duration:"ISO \u0A85\u0AB5\u0AA7\u0ABF",ipv4:"IP\
v4 \u0A8F\u0AA1\u0ACD\u0AB0\u0AC7\u0AB8",ipv6:"IPv6 \u0A8F\u0AA1\u0ACD\u0AB0\u0AC7\u0AB8",mac:"MAC \u0A8F\u0AA1\u0ACD\u0AB0\u0AC7\u0AB8",
cidrv4:"IPv4 \u0AB6\u0ACD\u0AB0\u0AC7\u0AA3\u0AC0",cidrv6:"IPv6 \u0AB6\u0ACD\u0AB0\u0AC7\u0AA3\u0AC0",base64:"base64-\u0A8F\u0AA8\u0ACD\
\u0A95\u0ACB\u0AA1\u0AC7\u0AA1 \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97",base64url:"base64url-\u0A8F\u0AA8\u0ACD\u0A95\u0ACB\u0AA1\u0AC7\u0AA1 \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97",
json_string:"JSON \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97",e164:"E.164 \u0AA8\u0A82\u0AAC\u0AB0",credit_card:"\u0A95\
\u0ACD\u0AB0\u0AC7\u0AA1\u0ABF\u0A9F \u0A95\u0ABE\u0AB0\u0ACD\u0AA1 \u0AA8\u0A82\u0AAC\u0AB0",currency_code:"\u0A9A\u0AB2\u0AA3 \u0A95\u0ACB\u0AA1",
iban:"IBAN",jwt:"JWT",template_literal:"\u0A87\u0AA8\u0AAA\u0AC1\u0A9F"},i={nan:"NaN"};return r=>{switch(r.code){case"in\
valid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return`\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F: \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\u0AA4 ${o}\
, \u0AAA\u0ACD\u0AB0\u0ABE\u0AAA\u0ACD\u0AA4 ${s}`}case"invalid_value":return r.values.length===1?`\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F: \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\
\u0AA4 ${J(r.values[0])}`:`\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB5\u0ABF\u0A95\u0AB2\u0ACD\u0AAA: ${A(r.values," | ")}\
 \u0AAE\u0ABE\u0AA7\u0ACD\u0AAF\u0AAE\u0AA5\u0AC0 \u0A8F\u0A95 \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\u0AA4`;case"to\
o_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u0A96\u0AC2\u0AAC \u0AAE\u0ACB\u0A9F\u0AC1\u0A82: ${r.origin??
"\u0AAE\u0AC2\u0AB2\u0ACD\u0AAF"} ${o}${r.maximum.toString()} ${a.unit??"\u0A8F\u0AB2\u0ABF\u0AAE\u0AC7\u0AA8\u0ACD\u0A9F"}\
 \u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F`:`\u0A96\u0AC2\u0AAC \u0AAE\u0ACB\u0A9F\u0AC1\u0A82: ${r.origin??"\u0AAE\u0AC2\u0AB2\
\u0ACD\u0AAF"} ${o}${r.maximum.toString()} \u0AB9\u0ACB\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`}case"too_small":{let o=r.
inclusive?">=":">",a=t(r.origin);return a?`\u0A96\u0AC2\u0AAC \u0AA8\u0ABE\u0AA8\u0AC1\u0A82: ${r.origin} ${o}${r.minimum.
toString()} ${a.unit} \u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F`:`\u0A96\u0AC2\u0AAC \u0AA8\u0ABE\u0AA8\u0AC1\u0A82: ${r.
origin} ${o}${r.minimum.toString()} \u0AB9\u0ACB\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`}case"invalid_format":{let o=r;
return o.format==="starts_with"?`\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97: "${o.
prefix}" \u0AA5\u0AC0 \u0AB6\u0AB0\u0AC2 \u0AA5\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`:o.format==="ends_with"?`\u0A85\u0AAE\u0ABE\u0AA8\
\u0ACD\u0AAF \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97: "${o.suffix}" \u0AAA\u0AB0 \u0AB8\u0AAE\u0ABE\u0AAA\u0ACD\u0AA4 \u0AA5\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`:
o.format==="includes"?`\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97: "${o.includes}\
" \u0AB6\u0ABE\u0AAE\u0AC7\u0AB2 \u0AB9\u0ACB\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`:o.format==="regex"?`\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB8\u0ACD\u0A9F\
\u0ACD\u0AB0\u0ABF\u0A82\u0A97: \u0AAA\u0AC7\u0A9F\u0AB0\u0ACD\u0AA8 ${o.pattern} \u0AB8\u0ABE\u0AA5\u0AC7 \u0AAE\u0AC7\u0AB3 \u0A96\u0ABE\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`:
`\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF ${n[o.format]??r.format}`}case"not_multiple_of":return`\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0A82\u0AAC\u0AB0: ${r.
divisor} \u0AA8\u0ACB \u0A97\u0AC1\u0AA3\u0ABE\u0A82\u0A95 \u0AB9\u0ACB\u0AB5\u0ACB \u0A9C\u0ACB\u0A88\u0A8F`;case"unrec\
ognized_keys":return`\u0A93\u0AB3\u0A96\u0AC0 \u0AB6\u0A95\u0ABE\u0AA4\u0ABE \u0AA8\u0AB9\u0AC0\u0A82 \u0AA4\u0AC7 \u0A95\u0AC0${r.
keys.length>1?"\u0A93":""}: ${A(r.keys,", ")}`;case"invalid_key":return`${r.origin} \u0AAE\u0ABE\u0A82 \u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A95\u0AC0`;case"\
invalid_union":return r.options&&Array.isArray(r.options)&&r.options.length>0?`\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA1\u0ABF\u0AB8\u0ACD\u0A95\u0ACD\u0AB0\u0ABF\u0AAE\u0ABF\u0AA8\u0AC7\u0A9F\u0AB0 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF. \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\u0AA4 ${r.
options.map(a=>`'${a}'`).join(" | ")}`:"\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F";case"invali\
d_element":return`${r.origin} \u0AAE\u0ABE\u0A82 \u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF`;default:
return"\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F"}}};function A_(){return{localeError:Bk()}}var Kk=()=>{let e={string:{label:"\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA",gender:"f"},number:{label:"\u05DE\u05E1\u05E4\u05E8",
gender:"m"},boolean:{label:"\u05E2\u05E8\u05DA \u05D1\u05D5\u05DC\u05D9\u05D0\u05E0\u05D9",gender:"m"},bigint:{label:"Bi\
gInt",gender:"m"},date:{label:"\u05EA\u05D0\u05E8\u05D9\u05DA",gender:"m"},array:{label:"\u05DE\u05E2\u05E8\u05DA",gender:"\
m"},object:{label:"\u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8",gender:"m"},null:{label:"\u05E2\u05E8\u05DA \u05E8\u05D9\u05E7 (null)",
gender:"m"},undefined:{label:"\u05E2\u05E8\u05DA \u05DC\u05D0 \u05DE\u05D5\u05D2\u05D3\u05E8 (undefined)",gender:"m"},symbol:{
label:"\u05E1\u05D9\u05DE\u05D1\u05D5\u05DC (Symbol)",gender:"m"},function:{label:"\u05E4\u05D5\u05E0\u05E7\u05E6\u05D9\u05D4",
gender:"f"},map:{label:"\u05DE\u05E4\u05D4 (Map)",gender:"f"},set:{label:"\u05E7\u05D1\u05D5\u05E6\u05D4 (Set)",gender:"\
f"},file:{label:"\u05E7\u05D5\u05D1\u05E5",gender:"m"},promise:{label:"Promise",gender:"m"},NaN:{label:"NaN",gender:"m"},
unknown:{label:"\u05E2\u05E8\u05DA \u05DC\u05D0 \u05D9\u05D3\u05D5\u05E2",gender:"m"},value:{label:"\u05E2\u05E8\u05DA",
gender:"m"}},t={string:{unit:"\u05EA\u05D5\u05D5\u05D9\u05DD",shortLabel:"\u05E7\u05E6\u05E8",longLabel:"\u05D0\u05E8\u05D5\u05DA"},
file:{unit:"\u05D1\u05D9\u05D9\u05D8\u05D9\u05DD",shortLabel:"\u05E7\u05D8\u05DF",longLabel:"\u05D2\u05D3\u05D5\u05DC"},
array:{unit:"\u05E4\u05E8\u05D9\u05D8\u05D9\u05DD",shortLabel:"\u05E7\u05D8\u05DF",longLabel:"\u05D2\u05D3\u05D5\u05DC"},
set:{unit:"\u05E4\u05E8\u05D9\u05D8\u05D9\u05DD",shortLabel:"\u05E7\u05D8\u05DF",longLabel:"\u05D2\u05D3\u05D5\u05DC"},number:{
unit:"",shortLabel:"\u05E7\u05D8\u05DF",longLabel:"\u05D2\u05D3\u05D5\u05DC"}},n=u=>u?e[u]:void 0,i=u=>{let l=n(u);return l?
l.label:u??e.unknown.label},r=u=>`\u05D4${i(u)}`,o=u=>(n(u)?.gender??"m")==="f"?"\u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05D9\u05D5\u05EA":
"\u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA",a=u=>u?t[u]??null:null,s={regex:{label:"\u05E7\u05DC\u05D8",gender:"\
m"},email:{label:"\u05DB\u05EA\u05D5\u05D1\u05EA \u05D0\u05D9\u05DE\u05D9\u05D9\u05DC",gender:"f"},url:{label:"\u05DB\u05EA\u05D5\u05D1\u05EA \u05E8\u05E9\u05EA",
gender:"f"},emoji:{label:"\u05D0\u05D9\u05DE\u05D5\u05D2'\u05D9",gender:"m"},uuid:{label:"UUID",gender:"m"},uuidv4:{label:"\
UUIDv4",gender:"m"},uuidv6:{label:"UUIDv6",gender:"m"},nanoid:{label:"nanoid",gender:"m"},guid:{label:"GUID",gender:"m"},
cuid:{label:"cuid",gender:"m"},cuid2:{label:"cuid2",gender:"m"},ulid:{label:"ULID",gender:"m"},xid:{label:"XID",gender:"\
m"},ksuid:{label:"KSUID",gender:"m"},datetime:{label:"\u05EA\u05D0\u05E8\u05D9\u05DA \u05D5\u05D6\u05DE\u05DF ISO",gender:"\
m"},date:{label:"\u05EA\u05D0\u05E8\u05D9\u05DA ISO",gender:"m"},time:{label:"\u05D6\u05DE\u05DF ISO",gender:"m"},duration:{
label:"\u05DE\u05E9\u05DA \u05D6\u05DE\u05DF ISO",gender:"m"},ipv4:{label:"\u05DB\u05EA\u05D5\u05D1\u05EA IPv4",gender:"\
f"},ipv6:{label:"\u05DB\u05EA\u05D5\u05D1\u05EA IPv6",gender:"f"},mac:{label:"\u05DB\u05EA\u05D5\u05D1\u05EA MAC",gender:"\
f"},cidrv4:{label:"\u05D8\u05D5\u05D5\u05D7 IPv4",gender:"m"},cidrv6:{label:"\u05D8\u05D5\u05D5\u05D7 IPv6",gender:"m"},
base64:{label:"\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D1\u05D1\u05E1\u05D9\u05E1 64",gender:"f"},base64url:{label:"\u05DE\u05D7\u05E8\
\u05D5\u05D6\u05EA \u05D1\u05D1\u05E1\u05D9\u05E1 64 \u05DC\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05E8\u05E9\u05EA",gender:"\
f"},json_string:{label:"\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA JSON",gender:"f"},e164:{label:"\u05DE\u05E1\u05E4\u05E8 E.164",
gender:"m"},credit_card:{label:"\u05DE\u05E1\u05E4\u05E8 \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D0\u05E9\u05E8\u05D0\u05D9",
gender:"m"},currency_code:{label:"\u05E7\u05D5\u05D3 \u05DE\u05D8\u05D1\u05E2",gender:"m"},iban:{label:"IBAN",gender:"m"},
jwt:{label:"JWT",gender:"m"},template_literal:{label:"\u05E7\u05DC\u05D8",gender:"m"},ends_with:{label:"\u05E7\u05DC\u05D8",
gender:"m"},includes:{label:"\u05E7\u05DC\u05D8",gender:"m"},lowercase:{label:"\u05E7\u05DC\u05D8",gender:"m"},starts_with:{
label:"\u05E7\u05DC\u05D8",gender:"m"},uppercase:{label:"\u05E7\u05DC\u05D8",gender:"m"}},c={nan:"NaN"};return u=>{switch(u.
code){case"invalid_type":{let l=u.expected,d=c[l??""]??i(l),f=H(u.input),g=c[f]??e[f]?.label??f;return/^[A-Z]/.test(u.expected)?
`\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA instanceof ${u.
expected}, \u05D4\u05EA\u05E7\u05D1\u05DC ${g}`:`\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${d}\
, \u05D4\u05EA\u05E7\u05D1\u05DC ${g}`}case"invalid_value":{if(u.values.length===1)return`\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05E2\u05E8\u05DA \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05D5\u05EA ${J(
u.values[0])}`;let l=u.values.map(g=>J(g));if(u.values.length===2)return`\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D4\u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D4\u05DF ${l[0]}\
 \u05D0\u05D5 ${l[1]}`;let d=l[l.length-1];return`\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D4\u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D4\u05DF ${l.
slice(0,-1).join(", ")} \u05D0\u05D5 ${d}`}case"too_big":{let l=a(u.origin),d=r(u.origin??"value");if(u.origin==="string")
return`${l?.longLabel??"\u05D0\u05E8\u05D5\u05DA"} \u05DE\u05D3\u05D9: ${d} \u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05DB\u05D9\u05DC ${u.
maximum.toString()} ${l?.unit??""} ${u.inclusive?"\u05D0\u05D5 \u05E4\u05D7\u05D5\u05EA":"\u05DC\u05DB\u05DC \u05D4\u05D9\u05D5\u05EA\u05E8"}`.
trim();if(u.origin==="number"){let h=u.inclusive?`\u05E7\u05D8\u05DF \u05D0\u05D5 \u05E9\u05D5\u05D5\u05D4 \u05DC-${u.maximum}`:
`\u05E7\u05D8\u05DF \u05DE-${u.maximum}`;return`\u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9: ${d} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${h}`}
if(u.origin==="array"||u.origin==="set"){let h=u.origin==="set"?"\u05E6\u05E8\u05D9\u05DB\u05D4":"\u05E6\u05E8\u05D9\u05DA",
y=u.inclusive?`${u.maximum} ${l?.unit??""} \u05D0\u05D5 \u05E4\u05D7\u05D5\u05EA`:`\u05E4\u05D7\u05D5\u05EA \u05DE-${u.maximum}\
 ${l?.unit??""}`;return`\u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9: ${d} ${h} \u05DC\u05D4\u05DB\u05D9\u05DC ${y}`.trim()}
let f=u.inclusive?"<=":"<",g=o(u.origin??"value");return l?.unit?`${l.longLabel} \u05DE\u05D3\u05D9: ${d} ${g} ${f}${u.maximum.
toString()} ${l.unit}`:`${l?.longLabel??"\u05D2\u05D3\u05D5\u05DC"} \u05DE\u05D3\u05D9: ${d} ${g} ${f}${u.maximum.toString()}`}case"\
too_small":{let l=a(u.origin),d=r(u.origin??"value");if(u.origin==="string")return`${l?.shortLabel??"\u05E7\u05E6\u05E8"}\
 \u05DE\u05D3\u05D9: ${d} \u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05DB\u05D9\u05DC ${u.minimum.toString()} ${l?.unit??
""} ${u.inclusive?"\u05D0\u05D5 \u05D9\u05D5\u05EA\u05E8":"\u05DC\u05E4\u05D7\u05D5\u05EA"}`.trim();if(u.origin==="numbe\
r"){let h=u.inclusive?`\u05D2\u05D3\u05D5\u05DC \u05D0\u05D5 \u05E9\u05D5\u05D5\u05D4 \u05DC-${u.minimum}`:`\u05D2\u05D3\u05D5\u05DC \u05DE-${u.
minimum}`;return`\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${d} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${h}`}
if(u.origin==="array"||u.origin==="set"){let h=u.origin==="set"?"\u05E6\u05E8\u05D9\u05DB\u05D4":"\u05E6\u05E8\u05D9\u05DA";
if(u.minimum===1&&u.inclusive){let b=(u.origin==="set","\u05DC\u05E4\u05D7\u05D5\u05EA \u05E4\u05E8\u05D9\u05D8 \u05D0\u05D7\u05D3");
return`\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${d} ${h} \u05DC\u05D4\u05DB\u05D9\u05DC ${b}`}let y=u.inclusive?`${u.minimum}\
 ${l?.unit??""} \u05D0\u05D5 \u05D9\u05D5\u05EA\u05E8`:`\u05D9\u05D5\u05EA\u05E8 \u05DE-${u.minimum} ${l?.unit??""}`;return`\
\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${d} ${h} \u05DC\u05D4\u05DB\u05D9\u05DC ${y}`.trim()}let f=u.inclusive?">=":">",
g=o(u.origin??"value");return l?.unit?`${l.shortLabel} \u05DE\u05D3\u05D9: ${d} ${g} ${f}${u.minimum.toString()} ${l.unit}`:
`${l?.shortLabel??"\u05E7\u05D8\u05DF"} \u05DE\u05D3\u05D9: ${d} ${g} ${f}${u.minimum.toString()}`}case"invalid_format":{
let l=u;if(l.format==="starts_with")return`\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05D1 "${l.
prefix}"`;if(l.format==="ends_with")return`\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05E1\u05EA\u05D9\u05D9\u05DD \u05D1 "${l.
suffix}"`;if(l.format==="includes")return`\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05DB\u05DC\u05D5\u05DC "${l.
includes}"`;if(l.format==="regex")return`\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05DC\u05EA\u05D1\u05E0\u05D9\u05EA ${l.
pattern}`;let d=s[l.format],f=d?.label??l.format,h=(d?.gender??"m")==="f"?"\u05EA\u05E7\u05D9\u05E0\u05D4":"\u05EA\u05E7\u05D9\u05DF";
return`${f} \u05DC\u05D0 ${h}`}case"not_multiple_of":return`\u05DE\u05E1\u05E4\u05E8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05D5\u05EA \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC ${u.
divisor}`;case"unrecognized_keys":return`\u05DE\u05E4\u05EA\u05D7${u.keys.length>1?"\u05D5\u05EA":""} \u05DC\u05D0 \u05DE\u05D6\u05D5\u05D4${u.
keys.length>1?"\u05D9\u05DD":"\u05D4"}: ${A(u.keys,", ")}`;case"invalid_key":return"\u05E9\u05D3\u05D4 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D1\u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8";case"\
invalid_union":return"\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF";case"invalid_element":return`\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF\
 \u05D1${r(u.origin??"array")}`;default:return"\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF"}}};function D_(){
return{localeError:Kk()}}var Gk=()=>{let e={string:{unit:"\u0905\u0915\u094D\u0937\u0930",verb:"\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F"},
file:{unit:"\u092C\u093E\u0907\u091F\u094D\u0938",verb:"\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F"},array:{
unit:"\u0924\u0924\u094D\u0935",verb:"\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F"},set:{unit:"\u0924\u0924\u094D\u0935",
verb:"\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F"},map:{unit:"\u092A\u094D\u0930\u0935\u093F\u0937\u094D\u091F\u093F\u092F\u093E\u0901",
verb:"\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F"}};function t(r){return e[r]??null}let n={regex:"\u0907\u0928\u092A\u0941\u091F",
email:"\u0908\u092E\u0947\u0932 \u092A\u0924\u093E",url:"URL",emoji:"\u0907\u092E\u094B\u091C\u0940",uuid:"UUID",uuidv4:"\
UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\
ISO \u0924\u093F\u0925\u093F \u0914\u0930 \u0938\u092E\u092F",date:"ISO \u0924\u093F\u0925\u093F",time:"ISO \u0938\u092E\u092F",
duration:"ISO \u0905\u0935\u0927\u093F",ipv4:"IPv4 \u092A\u0924\u093E",ipv6:"IPv6 \u092A\u0924\u093E",mac:"MAC \u092A\u0924\u093E",
cidrv4:"IPv4 \u0936\u094D\u0930\u0947\u0923\u0940",cidrv6:"IPv6 \u0936\u094D\u0930\u0947\u0923\u0940",base64:"Base64-\u090F\u0928\u094D\
\u0915\u094B\u0921\u0947\u0921 \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917",base64url:"Base64URL-\u090F\u0928\u094D\u0915\u094B\u0921\u0947\u0921 \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917",
json_string:"JSON \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917",e164:"E.164 \u0938\u0902\u0916\u094D\u092F\u093E",credit_card:"\
\u0915\u094D\u0930\u0947\u0921\u093F\u091F \u0915\u093E\u0930\u094D\u0921 \u0938\u0902\u0916\u094D\u092F\u093E",currency_code:"\
\u092E\u0941\u0926\u094D\u0930\u093E \u0915\u094B\u0921",iban:"IBAN",jwt:"JWT",template_literal:"\u0907\u0928\u092A\u0941\u091F"},
i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return`\
\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${o}\
, \u092A\u094D\u0930\u093E\u092A\u094D\u0924 ${s}`}case"invalid_value":return r.values.length===1?`\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\
\u0924 ${J(r.values[0])}`:`\u0905\u092E\u093E\u0928\u094D\u092F \u0935\u093F\u0915\u0932\u094D\u092A: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u092E\u093E\u0928\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u090F\u0915 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u092C\u0939\u0941\u0924 \u092C\u0921\u093C\u093E: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u0925\u093E \u0915\u093F ${r.
origin??"\u092E\u093E\u0928"} \u092E\u0947\u0902 ${o}${r.maximum} ${a.unit} \u0939\u094B\u0902`:`\u092C\u0939\u0941\u0924 \u092C\u0921\u093C\u093E: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u0925\u093E \
\u0915\u093F ${r.origin??"\u092E\u093E\u0928"} ${o}${r.maximum} \u0939\u094B`}case"too_small":{let o=r.inclusive?">=":">",
a=t(r.origin);return a?`\u092C\u0939\u0941\u0924 \u091B\u094B\u091F\u093E: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u0925\u093E \u0915\u093F ${r.
origin} \u092E\u0947\u0902 ${o}${r.minimum} ${a.unit} \u0939\u094B\u0902`:`\u092C\u0939\u0941\u0924 \u091B\u094B\u091F\u093E: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u0925\u093E \u0915\u093F ${r.
origin} ${o}${r.minimum} \u0939\u094B`}case"invalid_format":{let o=r;return o.format==="starts_with"?`\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917: "${o.
prefix}" \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F`:o.format==="ends\
_with"?`\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917: "${o.suffix}" \u092A\u0930 \u0938\u092E\u093E\u092A\u094D\u0924 \u0939\
\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F`:o.format==="includes"?`\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917: \u0907\u0938\u092E\u0947\u0902 "${o.
includes}" \u0936\u093E\u092E\u093F\u0932 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F`:o.format==="regex"?`\u0905\
\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917: \u092A\u0948\u091F\u0930\u094D\u0928 ${o.
pattern} \u0938\u0947 \u092E\u0947\u0932 \u0916\u093E\u0928\u093E \u091A\u093E\u0939\u093F\u090F`:`\u0905\u092E\u093E\u0928\u094D\u092F ${n[o.
format]??r.format}`}case"not_multiple_of":return`\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u0902\u0916\u094D\u092F\u093E: \u092F\u0939 ${r.
divisor} \u0915\u093E \u0917\u0941\u0923\u091C \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F`;case"unrecognize\
d_keys":return`\u0905\u092A\u0930\u093F\u091A\u093F\u0924 \u0915\u0941\u0902\u091C\u0940${r.keys.length>1?"\u092F\u093E\u0901":
""}: ${A(r.keys,", ")}`;case"invalid_key":return`\u0905\u092E\u093E\u0928\u094D\u092F \u0915\u0941\u0902\u091C\u0940: ${r.
origin} \u092E\u0947\u0902`;case"invalid_union":return r.options&&Array.isArray(r.options)&&r.options.length>0?`\u0905\u092E\u093E\u0928\u094D\u092F \u0921\
\u093F\u0938\u094D\u0915\u094D\u0930\u093F\u092E\u093F\u0928\u0947\u091F\u0930 \u092E\u093E\u0928: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${r.
options.map(a=>`'${a}'`).join(" | ")}`:"\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F";case"invali\
d_element":return`\u0905\u092E\u093E\u0928\u094D\u092F \u092E\u093E\u0928: ${r.origin} \u092E\u0947\u0902`;default:return"\
\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F"}}};function M_(){return{localeError:Gk()}}var Wk=()=>{let e={string:{unit:"znakova",verb:"imati"},file:{unit:"bajtova",verb:"imati"},array:{unit:"stavki",verb:"im\
ati"},set:{unit:"stavki",verb:"imati"}};function t(r){return e[r]??null}let n={regex:"unos",email:"email adresa",url:"UR\
L",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"\
ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datum i vrijeme",date:"ISO datum",time:"ISO vrijeme",duration:"ISO trajanje",
ipv4:"IPv4 adresa",ipv6:"IPv6 adresa",mac:"MAC adresa",cidrv4:"IPv4 raspon",cidrv6:"IPv6 raspon",base64:"base64 kodirani\
 tekst",base64url:"base64url kodirani tekst",json_string:"JSON tekst",e164:"E.164 broj",credit_card:"broj kreditne karti\
ce",currency_code:"kod valute",iban:"IBAN",jwt:"JWT",template_literal:"unos"},i={nan:"NaN",string:"tekst",number:"broj",
boolean:"boolean",array:"niz",object:"objekt",set:"skup",file:"datoteka",date:"datum",bigint:"bigint",symbol:"simbol",undefined:"\
undefined",null:"null",function:"funkcija",map:"mapa"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Neispravan unos: o\u010Dekuje se instanceof ${r.expected}\
, a primljeno je ${s}`:`Neispravan unos: o\u010Dekuje se ${o}, a primljeno je ${s}`}case"invalid_value":return r.values.
length===1?`Neispravna vrijednost: o\u010Dekivano ${J(r.values[0])}`:`Neispravna opcija: o\u010Dekivano jedno od ${A(r.values,
"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin),s=i[r.origin]??r.origin;return a?`Preveliko: o\u010Dekivano da\
 ${s??"vrijednost"} ima ${o}${r.maximum.toString()} ${a.unit??"elemenata"}`:`Preveliko: o\u010Dekivano da ${s??"vrijedno\
st"} bude ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin),s=i[r.origin]??r.origin;
return a?`Premalo: o\u010Dekivano da ${s} ima ${o}${r.minimum.toString()} ${a.unit}`:`Premalo: o\u010Dekivano da ${s} bu\
de ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Neispravan tekst: mora za\
po\u010Dinjati s "${o.prefix}"`:o.format==="ends_with"?`Neispravan tekst: mora zavr\u0161avati s "${o.suffix}"`:o.format===
"includes"?`Neispravan tekst: mora sadr\u017Eavati "${o.includes}"`:o.format==="regex"?`Neispravan tekst: mora odgovarat\
i uzorku ${o.pattern}`:`Neispravna ${n[o.format]??r.format}`}case"not_multiple_of":return`Neispravan broj: mora biti vi\u0161\
ekratnik od ${r.divisor}`;case"unrecognized_keys":return`Neprepoznat${r.keys.length>1?"i klju\u010Devi":" klju\u010D"}: ${A(
r.keys,", ")}`;case"invalid_key":return`Neispravan klju\u010D u ${i[r.origin]??r.origin}`;case"invalid_union":return"Nei\
spravan unos";case"invalid_element":return`Neispravna vrijednost u ${i[r.origin]??r.origin}`;default:return"Neispravan u\
nos"}}};function q_(){return{localeError:Wk()}}var Xk=()=>{let e={string:{unit:"karakter",verb:"legyen"},file:{unit:"byte",verb:"legyen"},array:{unit:"elem",verb:"legy\
en"},set:{unit:"elem",verb:"legyen"},map:{unit:"elem",verb:"legyen"}};function t(r){return e[r]??null}let n={regex:"beme\
net",email:"email c\xEDm",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",
cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO id\u0151b\xE9lyeg",date:"ISO d\xE1tum",time:"\
ISO id\u0151",duration:"ISO id\u0151intervallum",ipv4:"IPv4 c\xEDm",ipv6:"IPv6 c\xEDm",mac:"MAC c\xEDm",cidrv4:"IPv4 tar\
tom\xE1ny",cidrv6:"IPv6 tartom\xE1ny",base64:"base64-k\xF3dolt string",base64url:"base64url-k\xF3dolt string",json_string:"\
JSON string",e164:"E.164 sz\xE1m",credit_card:"hitelk\xE1rtyasz\xE1m",currency_code:"p\xE9nznemk\xF3d",iban:"IBAN",jwt:"\
JWT",template_literal:"bemenet"},i={nan:"NaN",number:"sz\xE1m",array:"t\xF6mb"};return r=>{switch(r.code){case"invalid_t\
ype":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\xC9rv\xE9nytelen bemenet: a v\xE1r\
t \xE9rt\xE9k instanceof ${r.expected}, a kapott \xE9rt\xE9k ${s}`:`\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k ${o}\
, a kapott \xE9rt\xE9k ${s}`}case"invalid_value":return r.values.length===1?`\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k ${J(
r.values[0])}`:`\xC9rv\xE9nytelen opci\xF3: valamelyik \xE9rt\xE9k v\xE1rt ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?
"<=":"<",a=t(r.origin);return a?`T\xFAl nagy: ${r.origin??"\xE9rt\xE9k"} m\xE9rete t\xFAl nagy ${o}${r.maximum.toString()}\
 ${a.unit??"elem"}`:`T\xFAl nagy: a bemeneti \xE9rt\xE9k ${r.origin??"\xE9rt\xE9k"} t\xFAl nagy: ${o}${r.maximum.toString()}`}case"\
too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`T\xFAl kicsi: a bemeneti \xE9rt\xE9k ${r.origin} m\xE9rete t\
\xFAl kicsi ${o}${r.minimum.toString()} ${a.unit}`:`T\xFAl kicsi: a bemeneti \xE9rt\xE9k ${r.origin} t\xFAl kicsi ${o}${r.
minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`\xC9rv\xE9nytelen string: "${o.prefix}\
" \xE9rt\xE9kkel kell kezd\u0151dnie`:o.format==="ends_with"?`\xC9rv\xE9nytelen string: "${o.suffix}" \xE9rt\xE9kkel kell v\xE9gz\
\u0151dnie`:o.format==="includes"?`\xC9rv\xE9nytelen string: "${o.includes}" \xE9rt\xE9ket kell tartalmaznia`:o.format===
"regex"?`\xC9rv\xE9nytelen string: ${o.pattern} mint\xE1nak kell megfelelnie`:`\xC9rv\xE9nytelen ${n[o.format]??r.format}`}case"\
not_multiple_of":return`\xC9rv\xE9nytelen sz\xE1m: ${r.divisor} t\xF6bbsz\xF6r\xF6s\xE9nek kell lennie`;case"unrecognize\
d_keys":return`Ismeretlen kulcs${r.keys.length>1?"s":""}: ${A(r.keys,", ")}`;case"invalid_key":return`\xC9rv\xE9nytelen kulcs ${r.
origin}`;case"invalid_union":return"\xC9rv\xE9nytelen bemenet";case"invalid_element":return`\xC9rv\xE9nytelen \xE9rt\xE9k: ${r.
origin}`;default:return"\xC9rv\xE9nytelen bemenet"}}};function U_(){return{localeError:Xk()}}function L_(e,t,n){return Math.abs(e)===1?t:n}function Gn(e){if(!e)return"";let t=["\u0561","\u0565","\u0568","\u056B","\
\u0578","\u0578\u0582","\u0585"],n=e[e.length-1];return e+(t.includes(n)?"\u0576":"\u0568")}var Yk=()=>{let e={string:{unit:{
one:"\u0576\u0577\u0561\u0576",many:"\u0576\u0577\u0561\u0576\u0576\u0565\u0580"},verb:"\u0578\u0582\u0576\u0565\u0576\u0561\u056C"},
file:{unit:{one:"\u0562\u0561\u0575\u0569",many:"\u0562\u0561\u0575\u0569\u0565\u0580"},verb:"\u0578\u0582\u0576\u0565\u0576\u0561\u056C"},
array:{unit:{one:"\u057F\u0561\u0580\u0580",many:"\u057F\u0561\u0580\u0580\u0565\u0580"},verb:"\u0578\u0582\u0576\u0565\u0576\u0561\u056C"},
set:{unit:{one:"\u057F\u0561\u0580\u0580",many:"\u057F\u0561\u0580\u0580\u0565\u0580"},verb:"\u0578\u0582\u0576\u0565\u0576\u0561\u056C"},
map:{unit:{one:"\u057F\u0561\u0580\u0580",many:"\u057F\u0561\u0580\u0580\u0565\u0580"},verb:"\u0578\u0582\u0576\u0565\u0576\u0561\u056C"}};
function t(r){return e[r]??null}let n={regex:"\u0574\u0578\u0582\u057F\u0584",email:"\u0567\u056C. \u0570\u0561\u057D\u0581\u0565",
url:"URL",emoji:"\u0567\u0574\u0578\u057B\u056B",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",
cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO \u0561\u0574\u057D\u0561\u0569\u056B\u057E \u0587 \u056A\u0561\u0574",
date:"ISO \u0561\u0574\u057D\u0561\u0569\u056B\u057E",time:"ISO \u056A\u0561\u0574",duration:"ISO \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576",
ipv4:"IPv4 \u0570\u0561\u057D\u0581\u0565",ipv6:"IPv6 \u0570\u0561\u057D\u0581\u0565",mac:"MAC \u0570\u0561\u057D\u0581\u0565",
cidrv4:"IPv4 \u0574\u056B\u057B\u0561\u056F\u0561\u0575\u0584",cidrv6:"IPv6 \u0574\u056B\u057B\u0561\u056F\u0561\u0575\u0584",
base64:"base64 \u0571\u0587\u0561\u0579\u0561\u0583\u0578\u057E \u057F\u0578\u0572",base64url:"base64url \u0571\u0587\u0561\u0579\u0561\u0583\u0578\u057E \u057F\u0578\u0572",
json_string:"JSON \u057F\u0578\u0572",e164:"E.164 \u0570\u0561\u0574\u0561\u0580",credit_card:"\u056F\u0580\u0565\u0564\u056B\u057F \u0584\u0561\u0580\u057F\u056B \u0570\u0561\u0574\u0561\u0580",
currency_code:"\u0561\u0580\u056A\u0578\u0582\u0575\u0569\u056B \u056F\u0578\u0564",iban:"IBAN",jwt:"JWT",template_literal:"\
\u0574\u0578\u0582\u057F\u0584"},i={nan:"NaN",number:"\u0569\u056B\u057E",array:"\u0566\u0561\u0576\u0563\u057E\u0561\u056E"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(
r.expected)?`\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 instanceof ${r.
expected}, \u057D\u057F\u0561\u0581\u057E\u0565\u056C \u0567 ${s}`:`\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 ${o}\
, \u057D\u057F\u0561\u0581\u057E\u0565\u056C \u0567 ${s}`}case"invalid_value":return r.values.length===1?`\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\
\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 ${J(r.values[1])}`:`\u054D\u056D\u0561\u056C \u057F\u0561\u0580\u0562\u0565\u0580\u0561\u056F\u2024 \u057D\u057A\u0561\u057D\
\u057E\u0578\u0582\u0574 \u0567\u0580 \u0570\u0565\u057F\u0587\u0575\u0561\u056C\u0576\u0565\u0580\u056B\u0581 \u0574\u0565\u056F\u0568\u055D ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);if(a){let s=Number(r.maximum),c=L_(s,a.unit.one,
a.unit.many);return`\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0574\u0565\u056E \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${Gn(
r.origin??"\u0561\u0580\u056A\u0565\u0584")} \u056F\u0578\u0582\u0576\u0565\u0576\u0561 ${o}${r.maximum.toString()} ${c}`}
return`\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0574\u0565\u056E \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${Gn(
r.origin??"\u0561\u0580\u056A\u0565\u0584")} \u056C\u056B\u0576\u056B ${o}${r.maximum.toString()}`}case"too_small":{let o=r.
inclusive?">=":">",a=t(r.origin);if(a){let s=Number(r.minimum),c=L_(s,a.unit.one,a.unit.many);return`\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0583\u0578\u0584\u0580 \u0561\u0580\u056A\u0565\u0584\
\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${Gn(r.origin)} \u056F\u0578\u0582\u0576\u0565\u0576\u0561 ${o}${r.
minimum.toString()} ${c}`}return`\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0583\u0578\u0584\u0580 \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${Gn(
r.origin)} \u056C\u056B\u0576\u056B ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts\
_with"?`\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u057D\u056F\u057D\u057E\u056B "${o.
prefix}"-\u0578\u057E`:o.format==="ends_with"?`\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u0561\u057E\u0561\u0580\u057F\u057E\u056B "${o.
suffix}"-\u0578\u057E`:o.format==="includes"?`\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u057A\u0561\u0580\u0578\u0582\u0576\u0561\u056F\u056B "${o.
includes}"`:o.format==="regex"?`\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u0570\u0561\u0574\u0561\u057A\u0561\u057F\u0561\u057D\u056D\u0561\u0576\u056B ${o.
pattern} \u0571\u0587\u0561\u0579\u0561\u0583\u056B\u0576`:`\u054D\u056D\u0561\u056C ${n[o.format]??r.format}`}case"not_\
multiple_of":return`\u054D\u056D\u0561\u056C \u0569\u056B\u057E\u2024 \u057A\u0565\u057F\u0584 \u0567 \u0562\u0561\u0566\u0574\u0561\u057A\u0561\u057F\u056B\u056F \u056C\u056B\u0576\u056B ${r.
divisor}-\u056B`;case"unrecognized_keys":return`\u0549\u0573\u0561\u0576\u0561\u0579\u057E\u0561\u056E \u0562\u0561\u0576\u0561\u056C\u056B${r.
keys.length>1?"\u0576\u0565\u0580":""}. ${A(r.keys,", ")}`;case"invalid_key":return`\u054D\u056D\u0561\u056C \u0562\u0561\u0576\u0561\u056C\u056B ${Gn(
r.origin)}-\u0578\u0582\u0574`;case"invalid_union":return"\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574";case"\
invalid_element":return`\u054D\u056D\u0561\u056C \u0561\u0580\u056A\u0565\u0584 ${Gn(r.origin)}-\u0578\u0582\u0574`;default:
return"\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574"}}};function V_(){return{
localeError:Yk()}}var Qk=()=>{let e={string:{unit:"karakter",verb:"memiliki"},file:{unit:"byte",verb:"memiliki"},array:{unit:"item",verb:"\
memiliki"},set:{unit:"item",verb:"memiliki"},map:{unit:"item",verb:"memiliki"}};function t(r){return e[r]??null}let n={regex:"\
input",email:"alamat email",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GU\
ID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"tanggal dan waktu format ISO",date:"tanggal \
format ISO",time:"jam format ISO",duration:"durasi format ISO",ipv4:"alamat IPv4",ipv6:"alamat IPv6",mac:"alamat MAC",cidrv4:"\
rentang alamat IPv4",cidrv6:"rentang alamat IPv6",base64:"string dengan enkode base64",base64url:"string dengan enkode b\
ase64url",json_string:"string JSON",e164:"angka E.164",credit_card:"nomor kartu kredit",currency_code:"kode mata uang",iban:"\
IBAN",jwt:"JWT",template_literal:"input"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Input tidak valid: diharapkan instanceof ${r.expected}\
, diterima ${s}`:`Input tidak valid: diharapkan ${o}, diterima ${s}`}case"invalid_value":return r.values.length===1?`Inp\
ut tidak valid: diharapkan ${J(r.values[0])}`:`Pilihan tidak valid: diharapkan salah satu dari ${A(r.values,"|")}`;case"\
too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`Terlalu besar: diharapkan ${r.origin??"value"} memiliki ${o}${r.
maximum.toString()} ${a.unit??"elemen"}`:`Terlalu besar: diharapkan ${r.origin??"value"} menjadi ${o}${r.maximum.toString()}`}case"\
too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`Terlalu kecil: diharapkan ${r.origin} memiliki ${o}${r.minimum.
toString()} ${a.unit}`:`Terlalu kecil: diharapkan ${r.origin} menjadi ${o}${r.minimum.toString()}`}case"invalid_format":{
let o=r;return o.format==="starts_with"?`String tidak valid: harus dimulai dengan "${o.prefix}"`:o.format==="ends_with"?
`String tidak valid: harus berakhir dengan "${o.suffix}"`:o.format==="includes"?`String tidak valid: harus menyertakan "${o.
includes}"`:o.format==="regex"?`String tidak valid: harus sesuai pola ${o.pattern}`:`${n[o.format]??r.format} tidak vali\
d`}case"not_multiple_of":return`Angka tidak valid: harus kelipatan dari ${r.divisor}`;case"unrecognized_keys":return`Kun\
ci tidak dikenali ${r.keys.length>1?"s":""}: ${A(r.keys,", ")}`;case"invalid_key":return`Kunci tidak valid di ${r.origin}`;case"\
invalid_union":return"Input tidak valid";case"invalid_element":return`Nilai tidak valid di ${r.origin}`;default:return"I\
nput tidak valid"}}};function Z_(){return{localeError:Qk()}}var eI=()=>{let e={string:{unit:"stafi",verb:"a\xF0 hafa"},file:{unit:"b\xE6ti",verb:"a\xF0 hafa"},array:{unit:"hluti",verb:"\
a\xF0 hafa"},set:{unit:"hluti",verb:"a\xF0 hafa"},map:{unit:"hluti",verb:"a\xF0 hafa"}};function t(r){return e[r]??null}
let n={regex:"gildi",email:"netfang",url:"vefsl\xF3\xF0",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"\
nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO dagsetning og t\xEDmi",date:"\
ISO dagsetning",time:"ISO t\xEDmi",duration:"ISO t\xEDmalengd",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",
cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded strengur",base64url:"base64url-encoded strengur",json_string:"\
JSON strengur",e164:"E.164 t\xF6lugildi",credit_card:"kreditkortan\xFAmer",currency_code:"gjaldmi\xF0ilsk\xF3\xF0i",iban:"\
IBAN",jwt:"JWT",template_literal:"gildi"},i={nan:"NaN",number:"n\xFAmer",array:"fylki"};return r=>{switch(r.code){case"i\
nvalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Rangt gildi: \xDE\xFA sl\
\xF3st inn ${s} \xFEar sem \xE1 a\xF0 vera instanceof ${r.expected}`:`Rangt gildi: \xDE\xFA sl\xF3st inn ${s} \xFEar sem \xE1 \
a\xF0 vera ${o}`}case"invalid_value":return r.values.length===1?`Rangt gildi: gert r\xE1\xF0 fyrir ${J(r.values[0])}`:`\xD3\
gilt val: m\xE1 vera eitt af eftirfarandi ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?
`Of st\xF3rt: gert er r\xE1\xF0 fyrir a\xF0 ${r.origin??"gildi"} hafi ${o}${r.maximum.toString()} ${a.unit??"hluti"}`:`O\
f st\xF3rt: gert er r\xE1\xF0 fyrir a\xF0 ${r.origin??"gildi"} s\xE9 ${o}${r.maximum.toString()}`}case"too_small":{let o=r.
inclusive?">=":">",a=t(r.origin);return a?`Of l\xEDti\xF0: gert er r\xE1\xF0 fyrir a\xF0 ${r.origin} hafi ${o}${r.minimum.
toString()} ${a.unit}`:`Of l\xEDti\xF0: gert er r\xE1\xF0 fyrir a\xF0 ${r.origin} s\xE9 ${o}${r.minimum.toString()}`}case"\
invalid_format":{let o=r;return o.format==="starts_with"?`\xD3gildur strengur: ver\xF0ur a\xF0 byrja \xE1 "${o.prefix}"`:
o.format==="ends_with"?`\xD3gildur strengur: ver\xF0ur a\xF0 enda \xE1 "${o.suffix}"`:o.format==="includes"?`\xD3gildur str\
engur: ver\xF0ur a\xF0 innihalda "${o.includes}"`:o.format==="regex"?`\xD3gildur strengur: ver\xF0ur a\xF0 fylgja mynstri ${o.
pattern}`:`Rangt ${n[o.format]??r.format}`}case"not_multiple_of":return`R\xF6ng tala: ver\xF0ur a\xF0 vera margfeldi af ${r.
divisor}`;case"unrecognized_keys":return`\xD3\xFEekkt ${r.keys.length>1?"ir lyklar":"ur lykill"}: ${A(r.keys,", ")}`;case"\
invalid_key":return`Rangur lykill \xED ${r.origin}`;case"invalid_union":return"Rangt gildi";case"invalid_element":return`\
Rangt gildi \xED ${r.origin}`;default:return"Rangt gildi"}}};function F_(){return{localeError:eI()}}var tI=()=>{let e={string:{unit:"caratteri",verb:"avere"},file:{unit:"byte",verb:"avere"},array:{unit:"elementi",verb:"a\
vere"},set:{unit:"elementi",verb:"avere"},map:{unit:"elementi",verb:"avere"}};function t(r){return e[r]??null}let n={regex:"\
input",email:"indirizzo email",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"\
GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"data e ora ISO",date:"data ISO",time:"ora \
ISO",duration:"durata ISO",ipv4:"indirizzo IPv4",ipv6:"indirizzo IPv6",mac:"indirizzo MAC",cidrv4:"intervallo IPv4",cidrv6:"\
intervallo IPv6",base64:"stringa codificata in base64",base64url:"URL codificata in base64",json_string:"stringa JSON",e164:"\
numero E.164",credit_card:"numero di carta di credito",currency_code:"codice valuta",iban:"IBAN",jwt:"JWT",template_literal:"\
input"},i={nan:"NaN",number:"numero",array:"vettore"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Input non valido: atteso instanceof ${r.expected}, ri\
cevuto ${s}`:`Input non valido: atteso ${o}, ricevuto ${s}`}case"invalid_value":return r.values.length===1?`Input non va\
lido: atteso ${J(r.values[0])}`:`Opzione non valida: atteso uno tra ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?
"<=":"<",a=t(r.origin);return a?`Troppo grande: ${r.origin??"valore"} deve avere ${o}${r.maximum.toString()} ${a.unit??"\
elementi"}`:`Troppo grande: ${r.origin??"valore"} deve essere ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?
">=":">",a=t(r.origin);return a?`Troppo piccolo: ${r.origin} deve avere ${o}${r.minimum.toString()} ${a.unit}`:`Troppo p\
iccolo: ${r.origin} deve essere ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_wit\
h"?`Stringa non valida: deve iniziare con "${o.prefix}"`:o.format==="ends_with"?`Stringa non valida: deve terminare con \
"${o.suffix}"`:o.format==="includes"?`Stringa non valida: deve includere "${o.includes}"`:o.format==="regex"?`Stringa no\
n valida: deve corrispondere al pattern ${o.pattern}`:`Input non valido: ${n[o.format]??r.format}`}case"not_multiple_of":
return`Numero non valido: deve essere un multiplo di ${r.divisor}`;case"unrecognized_keys":return`Chiav${r.keys.length>1?
"i":"e"} non riconosciut${r.keys.length>1?"e":"a"}: ${A(r.keys,", ")}`;case"invalid_key":return`Chiave non valida in ${r.
origin}`;case"invalid_union":return"Input non valido";case"invalid_element":return`Valore non valido in ${r.origin}`;default:
return"Input non valido"}}};function J_(){return{localeError:tI()}}var rI=()=>{let e={string:{unit:"\u6587\u5B57",verb:"\u3067\u3042\u308B"},file:{unit:"\u30D0\u30A4\u30C8",verb:"\u3067\u3042\u308B"},
array:{unit:"\u8981\u7D20",verb:"\u3067\u3042\u308B"},set:{unit:"\u8981\u7D20",verb:"\u3067\u3042\u308B"},map:{unit:"\u8981\u7D20",
verb:"\u3067\u3042\u308B"}};function t(r){return e[r]??null}let n={regex:"\u5165\u529B\u5024",email:"\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9",
url:"URL",emoji:"\u7D75\u6587\u5B57",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",
cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO\u65E5\u6642",date:"ISO\u65E5\u4ED8",time:"ISO\u6642\u523B",
duration:"ISO\u671F\u9593",ipv4:"IPv4\u30A2\u30C9\u30EC\u30B9",ipv6:"IPv6\u30A2\u30C9\u30EC\u30B9",mac:"MAC\u30A2\u30C9\u30EC\u30B9",
cidrv4:"IPv4\u7BC4\u56F2",cidrv6:"IPv6\u7BC4\u56F2",base64:"base64\u30A8\u30F3\u30B3\u30FC\u30C9\u6587\u5B57\u5217",base64url:"\
base64url\u30A8\u30F3\u30B3\u30FC\u30C9\u6587\u5B57\u5217",json_string:"JSON\u6587\u5B57\u5217",e164:"E.164\u756A\u53F7",
credit_card:"\u30AF\u30EC\u30B8\u30C3\u30C8\u30AB\u30FC\u30C9\u756A\u53F7",currency_code:"\u901A\u8CA8\u30B3\u30FC\u30C9",
iban:"IBAN",jwt:"JWT",template_literal:"\u5165\u529B\u5024"},i={nan:"NaN",number:"\u6570\u5024",array:"\u914D\u5217"};return r=>{
switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?
`\u7121\u52B9\u306A\u5165\u529B: instanceof ${r.expected}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F\u304C\u3001${s}\
\u304C\u5165\u529B\u3055\u308C\u307E\u3057\u305F`:`\u7121\u52B9\u306A\u5165\u529B: ${o}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F\u304C\u3001${s}\
\u304C\u5165\u529B\u3055\u308C\u307E\u3057\u305F`}case"invalid_value":return r.values.length===1?`\u7121\u52B9\u306A\u5165\u529B: ${J(
r.values[0])}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F`:`\u7121\u52B9\u306A\u9078\u629E: ${A(r.values,"\u3001")}\u306E\
\u3044\u305A\u308C\u304B\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;case"too_big":{let o=r.inclusive?"\
\u4EE5\u4E0B\u3067\u3042\u308B":"\u3088\u308A\u5C0F\u3055\u3044",a=t(r.origin);return a?`\u5927\u304D\u3059\u304E\u308B\u5024: ${r.
origin??"\u5024"}\u306F${r.maximum.toString()}${a.unit??"\u8981\u7D20"}${o}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`:`\
\u5927\u304D\u3059\u304E\u308B\u5024: ${r.origin??"\u5024"}\u306F${r.maximum.toString()}${o}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`}case"\
too_small":{let o=r.inclusive?"\u4EE5\u4E0A\u3067\u3042\u308B":"\u3088\u308A\u5927\u304D\u3044",a=t(r.origin);return a?`\
\u5C0F\u3055\u3059\u304E\u308B\u5024: ${r.origin}\u306F${r.minimum.toString()}${a.unit}${o}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`:
`\u5C0F\u3055\u3059\u304E\u308B\u5024: ${r.origin}\u306F${r.minimum.toString()}${o}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`}case"\
invalid_format":{let o=r;return o.format==="starts_with"?`\u7121\u52B9\u306A\u6587\u5B57\u5217: "${o.prefix}"\u3067\u59CB\u307E\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`:
o.format==="ends_with"?`\u7121\u52B9\u306A\u6587\u5B57\u5217: "${o.suffix}"\u3067\u7D42\u308F\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`:
o.format==="includes"?`\u7121\u52B9\u306A\u6587\u5B57\u5217: "${o.includes}"\u3092\u542B\u3080\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`:
o.format==="regex"?`\u7121\u52B9\u306A\u6587\u5B57\u5217: \u30D1\u30BF\u30FC\u30F3${o.pattern}\u306B\u4E00\u81F4\u3059\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`:
`\u7121\u52B9\u306A${n[o.format]??r.format}`}case"not_multiple_of":return`\u7121\u52B9\u306A\u6570\u5024: ${r.divisor}\u306E\u500D\
\u6570\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;case"unrecognized_keys":return`\u8A8D\u8B58\u3055\u308C\u3066\u3044\u306A\u3044\u30AD\u30FC${r.
keys.length>1?"\u7FA4":""}: ${A(r.keys,"\u3001")}`;case"invalid_key":return`${r.origin}\u5185\u306E\u7121\u52B9\u306A\u30AD\u30FC`;case"\
invalid_union":return"\u7121\u52B9\u306A\u5165\u529B";case"invalid_element":return`${r.origin}\u5185\u306E\u7121\u52B9\u306A\u5024`;default:
return"\u7121\u52B9\u306A\u5165\u529B"}}};function H_(){return{localeError:rI()}}var nI=()=>{let e={string:{unit:"\u10E1\u10D8\u10DB\u10D1\u10DD\u10DA\u10DD",verb:"\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1"},
file:{unit:"\u10D1\u10D0\u10D8\u10E2\u10D8",verb:"\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1"},
array:{unit:"\u10D4\u10DA\u10D4\u10DB\u10D4\u10DC\u10E2\u10D8",verb:"\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1"},
set:{unit:"\u10D4\u10DA\u10D4\u10DB\u10D4\u10DC\u10E2\u10D8",verb:"\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1"},
map:{unit:"\u10D4\u10DA\u10D4\u10DB\u10D4\u10DC\u10E2\u10D8",verb:"\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1"}};
function t(r){return e[r]??null}let n={regex:"\u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0",email:"\u10D4\u10DA-\u10E4\u10DD\u10E1\u10E2\u10D8\u10E1 \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8",
url:"URL",emoji:"\u10D4\u10DB\u10DD\u10EF\u10D8",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",
cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\u10D7\u10D0\u10E0\u10D8\u10E6\u10D8-\u10D3\u10E0\u10DD",
date:"\u10D7\u10D0\u10E0\u10D8\u10E6\u10D8",time:"\u10D3\u10E0\u10DD",duration:"\u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0",
ipv4:"IPv4 \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8",ipv6:"IPv6 \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8",
mac:"MAC \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8",cidrv4:"IPv4 \u10D3\u10D8\u10D0\u10DE\u10D0\u10D6\u10DD\u10DC\u10D8",
cidrv6:"IPv6 \u10D3\u10D8\u10D0\u10DE\u10D0\u10D6\u10DD\u10DC\u10D8",base64:"base64-\u10D9\u10DD\u10D3\u10D8\u10E0\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D5\u10D4\u10DA\u10D8",
base64url:"base64url-\u10D9\u10DD\u10D3\u10D8\u10E0\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D5\u10D4\u10DA\u10D8",json_string:"\
JSON \u10D5\u10D4\u10DA\u10D8",e164:"E.164 \u10DC\u10DD\u10DB\u10D4\u10E0\u10D8",credit_card:"\u10E1\u10D0\u10D9\u10E0\u10D4\u10D3\u10D8\u10E2\u10DD \u10D1\u10D0\u10E0\u10D0\u10D7\u10D8\u10E1 \u10DC\u10DD\u10DB\u10D4\u10E0\u10D8",
currency_code:"\u10D5\u10D0\u10DA\u10E3\u10E2\u10D8\u10E1 \u10D9\u10DD\u10D3\u10D8",iban:"IBAN",jwt:"JWT",template_literal:"\
\u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0"},i={nan:"NaN",number:"\u10E0\u10D8\u10EA\u10EE\u10D5\u10D8",string:"\u10D5\u10D4\u10DA\u10D8",
boolean:"\u10D1\u10E3\u10DA\u10D4\u10D0\u10DC\u10D8",function:"\u10E4\u10E3\u10DC\u10E5\u10EA\u10D8\u10D0",array:"\u10DB\u10D0\u10E1\u10D8\u10D5\u10D8"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(
r.expected)?`\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 instanceof ${r.
expected}, \u10DB\u10D8\u10E6\u10D4\u10D1\u10E3\u10DA\u10D8 ${s}`:`\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${o}\
, \u10DB\u10D8\u10E6\u10D4\u10D1\u10E3\u10DA\u10D8 ${s}`}case"invalid_value":return r.values.length===1?`\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\
\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${J(r.values[0])}`:`\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D0\u10E0\u10D8\u10D0\u10DC\u10E2\u10D8: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\
\u10D3\u10DC\u10D4\u10DA\u10D8\u10D0 \u10D4\u10E0\u10D7-\u10D4\u10E0\u10D7\u10D8 ${A(r.values,"|")}-\u10D3\u10D0\u10DC`;case"\
too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10D3\u10D8\u10D3\u10D8: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${r.
origin??"\u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0"} ${a.verb} ${o}${r.maximum.toString()} ${a.
unit}`:`\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10D3\u10D8\u10D3\u10D8: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${r.
origin??"\u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0"} \u10D8\u10E7\u10DD\u10E1 ${o}${r.maximum.toString()}`}case"\
too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10DE\u10D0\u10E2\u10D0\u10E0\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${r.
origin} ${a.verb} ${o}${r.minimum.toString()} ${a.unit}`:`\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10DE\u10D0\u10E2\u10D0\u10E0\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${r.
origin} \u10D8\u10E7\u10DD\u10E1 ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_wi\
th"?`\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D4\u10DA\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10D8\u10EC\u10E7\u10D4\u10D1\u10DD\u10D3\u10D4\u10E1 "${o.
prefix}"-\u10D8\u10D7`:o.format==="ends_with"?`\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D4\u10DA\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10DB\u10D7\u10D0\u10D5\u10E0\u10D3\u10D4\u10D1\u10DD\u10D3\u10D4\u10E1 "${o.
suffix}"-\u10D8\u10D7`:o.format==="includes"?`\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D4\u10DA\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1 "${o.
includes}"-\u10E1`:o.format==="regex"?`\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D4\u10DA\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D4\u10E1\u10D0\u10D1\u10D0\u10DB\u10D4\u10D1\u10DD\u10D3\u10D4\u10E1 \u10E8\u10D0\u10D1\u10DA\u10DD\u10DC\u10E1 ${o.
pattern}`:`\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 ${n[o.format]??r.format}`}case"not_multiple_of":return`\u10D0\u10E0\u10D0\u10E1\u10EC\
\u10DD\u10E0\u10D8 \u10E0\u10D8\u10EA\u10EE\u10D5\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10D8\u10E7\u10DD\u10E1 ${r.divisor}-\
\u10D8\u10E1 \u10EF\u10D4\u10E0\u10D0\u10D3\u10D8`;case"unrecognized_keys":return`\u10E3\u10EA\u10DC\u10DD\u10D1\u10D8 \u10D2\u10D0\u10E1\u10D0\u10E6\u10D4\u10D1${r.
keys.length>1?"\u10D4\u10D1\u10D8":"\u10D8"}: ${A(r.keys,", ")}`;case"invalid_key":return`\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D2\u10D0\u10E1\u10D0\u10E6\u10D4\u10D1\u10D8 ${r.
origin}-\u10E8\u10D8`;case"invalid_union":return"\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0";case"\
invalid_element":return`\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 ${r.
origin}-\u10E8\u10D8`;default:return"\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0"}}};
function B_(){return{localeError:nI()}}var oI=()=>{let e={string:{unit:"\u178F\u17BD\u17A2\u1780\u17D2\u179F\u179A",verb:"\u1782\u17BD\u179A\u1798\u17B6\u1793"},
file:{unit:"\u1794\u17C3",verb:"\u1782\u17BD\u179A\u1798\u17B6\u1793"},array:{unit:"\u1792\u17B6\u178F\u17BB",verb:"\u1782\u17BD\u179A\u1798\
\u17B6\u1793"},set:{unit:"\u1792\u17B6\u178F\u17BB",verb:"\u1782\u17BD\u179A\u1798\u17B6\u1793"},map:{unit:"\u1792\u17B6\u178F\u17BB",
verb:"\u1782\u17BD\u179A\u1798\u17B6\u1793"}};function t(r){return e[r]??null}let n={regex:"\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B",
email:"\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793\u17A2\u17CA\u17B8\u1798\u17C2\u179B",url:"URL",emoji:"\u179F\u1789\u17D2\u1789\
\u17B6\u17A2\u17B6\u179A\u1798\u17D2\u1798\u178E\u17CD",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"\
GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\u1780\u17B6\u179B\u1794\u179A\u17B7\u1785\u17D2\u1786\u17C1\u1791 \u1793\u17B7\u1784\u1798\u17C9\u17C4\u1784 ISO",
date:"\u1780\u17B6\u179B\u1794\u179A\u17B7\u1785\u17D2\u1786\u17C1\u1791 ISO",time:"\u1798\u17C9\u17C4\u1784 ISO",duration:"\
\u179A\u1799\u17C8\u1796\u17C1\u179B ISO",ipv4:"\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv4",ipv6:"\u17A2\u17B6\u179F\u1799\u178A\
\u17D2\u178B\u17B6\u1793 IPv6",mac:"\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 MAC",cidrv4:"\u178A\u17C2\u1793\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv\
4",cidrv6:"\u178A\u17C2\u1793\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv6",base64:"\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u17A2\u17CA\u17B7\u1780\u17BC\u178A base64",
base64url:"\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u17A2\u17CA\u17B7\u1780\u17BC\u178A base64url",json_string:"\
\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A JSON",e164:"\u179B\u17C1\u1781 E.164",credit_card:"\u179B\u17C1\u1781\u1794\u17D0\u178E\u17D2\u178E\u17A5\u178E\u1791\u17B6\u1793",
currency_code:"\u1780\u17BC\u178A\u179A\u17BC\u1794\u17B7\u1799\u1794\u17D0\u178E\u17D2\u178E",iban:"IBAN",jwt:"JWT",template_literal:"\
\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B"},i={nan:"NaN",number:"\u179B\u17C1\u1781",
array:"\u17A2\u17B6\u179A\u17C1 (Array)",null:"\u1782\u17D2\u1798\u17B6\u1793\u178F\u1798\u17D2\u179B\u17C3 (null)"};return r=>{
switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?
`\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A instanceof ${r.
expected} \u1794\u17C9\u17BB\u1793\u17D2\u178F\u17C2\u1791\u1791\u17BD\u179B\u1794\u17B6\u1793 ${s}`:`\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\
\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${o} \u1794\u17C9\u17BB\u1793\u17D2\
\u178F\u17C2\u1791\u1791\u17BD\u179B\u1794\u17B6\u1793 ${s}`}case"invalid_value":return r.values.length===1?`\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\
\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${J(
r.values[0])}`:`\u1787\u1798\u17D2\u179A\u17BE\u179F\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1787\u17B6\u1798\u17BD\u1799\u1780\u17D2\u1793\u17BB\u1784\u1785\u17C6\u178E\u17C4\u1798 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u1792\u17C6\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${r.
origin??"\u178F\u1798\u17D2\u179B\u17C3"} ${o} ${r.maximum.toString()} ${a.unit??"\u1792\u17B6\u178F\u17BB"}`:`\u1792\u17C6\u1796\u17C1\u1780\u17D6 \u178F\u17D2\
\u179A\u17BC\u179C\u1780\u17B6\u179A ${r.origin??"\u178F\u1798\u17D2\u179B\u17C3"} ${o} ${r.maximum.toString()}`}case"to\
o_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\u178F\u17BC\u1785\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${r.
origin} ${o} ${r.minimum.toString()} ${a.unit}`:`\u178F\u17BC\u1785\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${r.
origin} ${o} ${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\
\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1785\u17B6\u1794\u17CB\u1795\u17D2\u178F\u17BE\u1798\u178A\u17C4\u1799 "${o.
prefix}"`:o.format==="ends_with"?`\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1794\u1789\u17D2\u1785\u1794\u17CB\u178A\u17C4\u1799 "${o.
suffix}"`:o.format==="includes"?`\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1798\u17B6\u1793 "${o.
includes}"`:o.format==="regex"?`\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u178F\u17C2\u1795\u17D2\u1782\u17BC\u1795\u17D2\u1782\u1784\u1793\u17B9\u1784\u1791\u1798\u17D2\u179A\u1784\u17CB\u178A\u17C2\u179B\u1794\u17B6\u1793\u1780\u17C6\u178E\u178F\u17CB ${o.
pattern}`:`\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 ${n[o.format]??r.format}`}case"\
not_multiple_of":return`\u179B\u17C1\u1781\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u178F\u17C2\u1787\u17B6\u1796\u17A0\u17BB\u1782\u17BB\u178E\u1793\u17C3 ${r.
divisor}`;case"unrecognized_keys":return`\u179A\u1780\u1783\u17BE\u1789\u179F\u17C4\u1798\u17B7\u1793\u179F\u17D2\u1782\u17B6\u179B\u17CB\u17D6 ${A(
r.keys,", ")}`;case"invalid_key":return`\u179F\u17C4\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u1793\u17C5\u1780\u17D2\u1793\u17BB\u1784 ${r.
origin}`;case"invalid_union":return"\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C";case"\
invalid_element":return`\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u1793\u17C5\u1780\u17D2\u1793\u17BB\u1784 ${r.
origin}`;default:return"\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C"}}};
function uc(){return{localeError:oI()}}function K_(){return uc()}var iI=()=>{let e={string:{unit:"\u0C85\u0C95\u0CCD\u0CB7\u0CB0\u0C97\u0CB3\u0CC1",verb:"\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1"},
file:{unit:"\u0CAC\u0CC8\u0C9F\u0CCD\u200C\u0C97\u0CB3\u0CC1",verb:"\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1"},array:{unit:"\
\u0CB5\u0CB8\u0CCD\u0CA4\u0CC1\u0C97\u0CB3\u0CC1",verb:"\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1"},set:{unit:"\u0CB5\u0CB8\u0CCD\u0CA4\u0CC1\u0C97\u0CB3\u0CC1",
verb:"\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1"},map:{unit:"entries",verb:"\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1"}};function t(r){
return e[r]??null}let n={regex:"\u0C87\u0CA8\u0CCD\u0CAA\u0CC1\u0C9F\u0CCD",email:"email \u0CB5\u0CBF\u0CB3\u0CBE\u0CB8",
url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",
ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO \u0CA6\u0CBF\u0CA8\u0CBE\u0C82\u0C95\u0CA6 \u0CB8\u0CAE\u0CAF",date:"I\
SO \u0CA6\u0CBF\u0CA8\u0CBE\u0C82\u0C95",time:"ISO \u0CB8\u0CAE\u0CAF",duration:"ISO \u0C85\u0CB5\u0CA7\u0CBF",ipv4:"IPv\
4 \u0CB5\u0CBF\u0CB3\u0CBE\u0CB8",ipv6:"IPv6 \u0CB5\u0CBF\u0CB3\u0CBE\u0CB8",mac:"MAC \u0CB5\u0CBF\u0CB3\u0CBE\u0CB8",cidrv4:"\
IPv4 \u0CB5\u0CCD\u0CAF\u0CBE\u0CAA\u0CCD\u0CA4\u0CBF\u0CAF",cidrv6:"IPv6 \u0CB5\u0CCD\u0CAF\u0CBE\u0CAA\u0CCD\u0CA4\u0CBF\u0CAF",
base64:"base64-encoded\u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD",base64url:"base64url-encoded\u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD",
json_string:"JSON\u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD",e164:"E.164 \u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6",
credit_card:"\u0C95\u0CCD\u0CB0\u0CC6\u0CA1\u0CBF\u0C9F\u0CCD \u0C95\u0CBE\u0CB0\u0CCD\u0CA1\u0CCD \u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6",
currency_code:"\u0C95\u0CB0\u0CC6\u0CA8\u0CCD\u0CB8\u0CBF \u0C95\u0CCB\u0CA1\u0CCD",iban:"IBAN",jwt:"JWT",template_literal:"\
\u0C87\u0CA8\u0CCD\u0CAA\u0CC1\u0C9F\u0CCD"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=H(r.input),s=i[a]??a;return`\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${o}\
, \u0CB8\u0CCD\u0CB5\u0CC0\u0C95\u0CB0\u0CBF\u0CB8\u0CBF\u0CA6\u0CA8\u0CC1 ${s}`}case"invalid_value":return r.values.length===
1?`\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${J(
r.values[0])}`:`\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C86\u0CAF\u0CCD\u0C95\u0CC6: \u0C87\u0CB5\u0CC1\u0C97\u0CB3\u0CB2\u0CCD\u0CB2\u0CBF \u0C92\u0C82\u0CA6\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0CA6\u0CCA\u0CA1\u0CCD\u0CA1\u0CA6\u0CC1: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${r.
origin??"value"} \u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1 ${o}${r.maximum.toString()} ${a.unit??"\u0C85\u0C82\u0CB6\u0C97\u0CB3\u0CC1"}`:
`\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0CA6\u0CCA\u0CA1\u0CCD\u0CA1\u0CA6\u0CC1: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${r.
origin??"value"} \u0C8E\u0C82\u0CA6\u0CC1 ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.
origin);return a?`\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0C9A\u0CBF\u0C95\u0CCD\u0C95\u0CA6\u0CC1: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${r.
origin} \u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1 ${o}${r.minimum.toString()} ${a.unit}`:`\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0C9A\u0CBF\u0C95\u0CCD\u0C95\u0CA6\u0CC1: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${r.
origin} \u0C8E\u0C82\u0CA6\u0CC1 ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_wi\
th"?`\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6 \u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD: \u0C87\u0CA6\u0CB0\u0CCA\u0C82\u0CA6\u0CBF\u0C97\u0CC6 \u0CAA\u0CCD\u0CB0\u0CBE\u0CB0\u0C82\u0CAD\u0CBF\u0CB8\u0CAC\u0CC7\u0C95\u0CC1 "${o.
prefix}"`:o.format==="ends_with"?`\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6 \u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD: \u0C87\u0CA6\u0CB0\u0CCA\u0C82\u0CA6\u0CBF\u0C97\u0CC6 \u0C95\u0CCA\u0CA8\u0CC6\u0C97\u0CCA\u0CB3\u0CCD\u0CB3\u0CAC\u0CC7\u0C95\u0CC1 "${o.
suffix}"`:o.format==="includes"?`\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD: \u0C92\u0CB3\u0C97\u0CCA\u0C82\u0CA1\u0CBF\u0CB0\u0CAC\u0CC7\u0C95\u0CC1 "${o.
includes}"`:o.format==="regex"?`\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6 \u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD: \u0CAE\u0CBE\u0CA6\u0CB0\u0CBF\u0C97\u0CC6 \u0CB9\u0CCA\u0C82\u0CA6\u0CBF\u0C95\u0CC6\u0CAF\u0CBE\u0C97\u0CAC\u0CC7\u0C95\u0CC1 ${o.
pattern}`:`\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF ${n[o.format]??r.format}`}case"not_multiple_of":return`\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6: \u0CAC\u0CB9\
\u0CC1\u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6\u0CAF\u0CBE\u0C97\u0CBF\u0CB0\u0CAC\u0CC7\u0C95\u0CC1 ${r.divisor}`;case"unre\
cognized_keys":return`\u0C97\u0CC1\u0CB0\u0CC1\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CA6 \u0C95\u0CC0 ${r.keys.length>1?
"s":""}: ${A(r.keys,", ")}`;case"invalid_key":return`\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6 \u0C95\u0CC0 \u0C87\u0CA8\u0CCD ${r.
origin}`;case"invalid_union":return r.options&&Array.isArray(r.options)&&r.options.length>0?`\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CA4\u0CBE\u0CB0\u0CA4\u0CAE\u0CCD\u0CAF \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF. \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\
\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${r.options.map(a=>`'${a}'`).join(" | ")}`:"\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD";case"\
invalid_element":return`\u0CB0\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF ${r.
origin}`;default:return"\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD"}}};function G_(){
return{localeError:iI()}}var aI=()=>{let e={string:{unit:"\uBB38\uC790",verb:"to have"},file:{unit:"\uBC14\uC774\uD2B8",verb:"to have"},array:{unit:"\
\uAC1C",verb:"to have"},set:{unit:"\uAC1C",verb:"to have"},map:{unit:"\uAC1C",verb:"to have"}};function t(r){return e[r]??
null}let n={regex:"\uC785\uB825",email:"\uC774\uBA54\uC77C \uC8FC\uC18C",url:"URL",emoji:"\uC774\uBAA8\uC9C0",uuid:"UUID",
uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",
datetime:"ISO \uB0A0\uC9DC\uC2DC\uAC04",date:"ISO \uB0A0\uC9DC",time:"ISO \uC2DC\uAC04",duration:"ISO \uAE30\uAC04",ipv4:"\
IPv4 \uC8FC\uC18C",ipv6:"IPv6 \uC8FC\uC18C",mac:"MAC \uC8FC\uC18C",cidrv4:"IPv4 \uBC94\uC704",cidrv6:"IPv6 \uBC94\uC704",
base64:"base64 \uC778\uCF54\uB529 \uBB38\uC790\uC5F4",base64url:"base64url \uC778\uCF54\uB529 \uBB38\uC790\uC5F4",json_string:"\
JSON \uBB38\uC790\uC5F4",e164:"E.164 \uBC88\uD638",credit_card:"\uC2E0\uC6A9\uCE74\uB4DC \uBC88\uD638",currency_code:"\uD1B5\uD654\
 \uCF54\uB4DC",iban:"IBAN",jwt:"JWT",template_literal:"\uC785\uB825"},i={nan:"NaN"};return r=>{switch(r.code){case"inval\
id_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\uC798\uBABB\uB41C \uC785\uB825: \uC608\uC0C1 \uD0C0\uC785\uC740 instanc\
eof ${r.expected}, \uBC1B\uC740 \uD0C0\uC785\uC740 ${s}\uC785\uB2C8\uB2E4`:`\uC798\uBABB\uB41C \uC785\uB825: \uC608\uC0C1 \uD0C0\uC785\uC740 ${o}\
, \uBC1B\uC740 \uD0C0\uC785\uC740 ${s}\uC785\uB2C8\uB2E4`}case"invalid_value":return r.values.length===1?`\uC798\uBABB\uB41C \uC785\uB825: \uAC12\uC740 ${J(
r.values[0])} \uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4`:`\uC798\uBABB\uB41C \uC635\uC158: ${A(r.values,"\uB610\uB294 ")} \uC911 \
\uD558\uB098\uC5EC\uC57C \uD569\uB2C8\uB2E4`;case"too_big":{let o=r.inclusive?"\uC774\uD558":"\uBBF8\uB9CC",a=o==="\uBBF8\uB9CC"?
"\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4":"\uC5EC\uC57C \uD569\uB2C8\uB2E4",s=t(r.origin),c=s?.unit??"\uC694\uC18C";return s?
`${r.origin??"\uAC12"}\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4: ${r.maximum.toString()}${c} ${o}${a}`:`${r.origin??"\uAC12"}\
\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4: ${r.maximum.toString()} ${o}${a}`}case"too_small":{let o=r.inclusive?"\uC774\uC0C1":
"\uCD08\uACFC",a=o==="\uC774\uC0C1"?"\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4":"\uC5EC\uC57C \uD569\uB2C8\uB2E4",s=t(r.origin),
c=s?.unit??"\uC694\uC18C";return s?`${r.origin??"\uAC12"}\uC774 \uB108\uBB34 \uC791\uC2B5\uB2C8\uB2E4: ${r.minimum.toString()}${c}\
 ${o}${a}`:`${r.origin??"\uAC12"}\uC774 \uB108\uBB34 \uC791\uC2B5\uB2C8\uB2E4: ${r.minimum.toString()} ${o}${a}`}case"in\
valid_format":{let o=r;return o.format==="starts_with"?`\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${o.prefix}"(\uC73C)\uB85C \uC2DC\uC791\uD574\uC57C \uD569\uB2C8\
\uB2E4`:o.format==="ends_with"?`\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${o.suffix}"(\uC73C)\uB85C \uB05D\uB098\uC57C \uD569\uB2C8\uB2E4`:
o.format==="includes"?`\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${o.includes}"\uC744(\uB97C) \uD3EC\uD568\uD574\uC57C \uD569\uB2C8\uB2E4`:
o.format==="regex"?`\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: \uC815\uADDC\uC2DD ${o.pattern} \uD328\uD134\uACFC \uC77C\uCE58\uD574\uC57C \uD569\uB2C8\uB2E4`:
`\uC798\uBABB\uB41C ${n[o.format]??r.format}`}case"not_multiple_of":return`\uC798\uBABB\uB41C \uC22B\uC790: ${r.divisor}\
\uC758 \uBC30\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4`;case"unrecognized_keys":return`\uC778\uC2DD\uD560 \uC218 \uC5C6\uB294 \uD0A4: ${A(
r.keys,", ")}`;case"invalid_key":return`\uC798\uBABB\uB41C \uD0A4: ${r.origin}`;case"invalid_union":return"\uC798\uBABB\uB41C \uC785\uB825";case"\
invalid_element":return`\uC798\uBABB\uB41C \uAC12: ${r.origin}`;default:return"\uC798\uBABB\uB41C \uC785\uB825"}}};function W_(){
return{localeError:aI()}}var Ki=e=>e.charAt(0).toUpperCase()+e.slice(1);function X_(e){let t=Math.abs(e),n=t%10,i=t%100;return i>=11&&i<=19||n===
0?"many":n===1?"one":"few"}var sI=()=>{let e={string:{unit:{one:"simbolis",few:"simboliai",many:"simboli\u0173"},verb:{smaller:{
inclusive:"turi b\u016Bti ne ilgesn\u0117 kaip",notInclusive:"turi b\u016Bti trumpesn\u0117 kaip"},bigger:{inclusive:"tu\
ri b\u016Bti ne trumpesn\u0117 kaip",notInclusive:"turi b\u016Bti ilgesn\u0117 kaip"}}},file:{unit:{one:"baitas",few:"ba\
itai",many:"bait\u0173"},verb:{smaller:{inclusive:"turi b\u016Bti ne didesnis kaip",notInclusive:"turi b\u016Bti ma\u017Eesnis kai\
p"},bigger:{inclusive:"turi b\u016Bti ne ma\u017Eesnis kaip",notInclusive:"turi b\u016Bti didesnis kaip"}}},array:{unit:{
one:"element\u0105",few:"elementus",many:"element\u0173"},verb:{smaller:{inclusive:"turi tur\u0117ti ne daugiau kaip",notInclusive:"\
turi tur\u0117ti ma\u017Eiau kaip"},bigger:{inclusive:"turi tur\u0117ti ne ma\u017Eiau kaip",notInclusive:"turi tur\u0117ti d\
augiau kaip"}}},set:{unit:{one:"element\u0105",few:"elementus",many:"element\u0173"},verb:{smaller:{inclusive:"turi tur\u0117\
ti ne daugiau kaip",notInclusive:"turi tur\u0117ti ma\u017Eiau kaip"},bigger:{inclusive:"turi tur\u0117ti ne ma\u017Eiau kaip",
notInclusive:"turi tur\u0117ti daugiau kaip"}}}};function t(r,o,a,s){let c=e[r]??null;return c===null?c:{unit:c.unit[o],
verb:c.verb[s][a?"inclusive":"notInclusive"]}}let n={regex:"\u012Fvestis",email:"el. pa\u0161to adresas",url:"URL",emoji:"\
jaustukas",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",
xid:"XID",ksuid:"KSUID",datetime:"ISO data ir laikas",date:"ISO data",time:"ISO laikas",duration:"ISO trukm\u0117",ipv4:"\
IPv4 adresas",ipv6:"IPv6 adresas",mac:"MAC adresas",cidrv4:"IPv4 tinklo prefiksas (CIDR)",cidrv6:"IPv6 tinklo prefiksas \
(CIDR)",base64:"base64 u\u017Ekoduota eilut\u0117",base64url:"base64url u\u017Ekoduota eilut\u0117",json_string:"JSON ei\
lut\u0117",e164:"E.164 numeris",credit_card:"kredito kortel\u0117s numeris",currency_code:"valiutos kodas",iban:"IBAN",jwt:"\
JWT",template_literal:"\u012Fvestis"},i={nan:"NaN",number:"skai\u010Dius",bigint:"sveikasis skai\u010Dius",string:"eilut\
\u0117",boolean:"login\u0117 reik\u0161m\u0117",undefined:"neapibr\u0117\u017Eta reik\u0161m\u0117",function:"funkcija",
symbol:"simbolis",array:"masyvas",object:"objektas",null:"nulin\u0117 reik\u0161m\u0117"};return r=>{switch(r.code){case"\
invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Gautas tipas ${s}\
, o tik\u0117tasi - instanceof ${r.expected}`:`Gautas tipas ${s}, o tik\u0117tasi - ${o}`}case"invalid_value":return r.values.
length===1?`Privalo b\u016Bti ${J(r.values[0])}`:`Privalo b\u016Bti vienas i\u0161 ${A(r.values,"|")} pasirinkim\u0173`;case"\
too_big":{let o=i[r.origin]??r.origin,a=t(r.origin,X_(Number(r.maximum)),r.inclusive??!1,"smaller");if(a?.verb)return`${Ki(
o??r.origin??"reik\u0161m\u0117")} ${a.verb} ${r.maximum.toString()} ${a.unit??"element\u0173"}`;let s=r.inclusive?"ne d\
idesnis kaip":"ma\u017Eesnis kaip";return`${Ki(o??r.origin??"reik\u0161m\u0117")} turi b\u016Bti ${s} ${r.maximum.toString()}\
 ${a?.unit}`}case"too_small":{let o=i[r.origin]??r.origin,a=t(r.origin,X_(Number(r.minimum)),r.inclusive??!1,"bigger");if(a?.
verb)return`${Ki(o??r.origin??"reik\u0161m\u0117")} ${a.verb} ${r.minimum.toString()} ${a.unit??"element\u0173"}`;let s=r.
inclusive?"ne ma\u017Eesnis kaip":"didesnis kaip";return`${Ki(o??r.origin??"reik\u0161m\u0117")} turi b\u016Bti ${s} ${r.
minimum.toString()} ${a?.unit}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Eilut\u0117 privalo prasid\u0117ti \
"${o.prefix}"`:o.format==="ends_with"?`Eilut\u0117 privalo pasibaigti "${o.suffix}"`:o.format==="includes"?`Eilut\u0117 priva\
lo \u012Ftraukti "${o.includes}"`:o.format==="regex"?`Eilut\u0117 privalo atitikti ${o.pattern}`:`Neteisingas ${n[o.format]??
r.format}`}case"not_multiple_of":return`Skai\u010Dius privalo b\u016Bti ${r.divisor} kartotinis.`;case"unrecognized_keys":
return`Neatpa\u017Eint${r.keys.length>1?"i":"as"} rakt${r.keys.length>1?"ai":"as"}: ${A(r.keys,", ")}`;case"invalid_key":
return"Rastas klaidingas raktas";case"invalid_union":return"Klaidinga \u012Fvestis";case"invalid_element":{let o=i[r.origin]??
r.origin;return`${Ki(o??r.origin??"reik\u0161m\u0117")} turi klaiding\u0105 \u012Fvest\u012F`}default:return"Klaidinga \u012F\
vestis"}}};function Y_(){return{localeError:sI()}}var cI=()=>{let e={string:{unit:"\u0437\u043D\u0430\u0446\u0438",verb:"\u0434\u0430 \u0438\u043C\u0430\u0430\u0442"},file:{
unit:"\u0431\u0430\u0458\u0442\u0438",verb:"\u0434\u0430 \u0438\u043C\u0430\u0430\u0442"},array:{unit:"\u0441\u0442\u0430\u0432\u043A\u0438",
verb:"\u0434\u0430 \u0438\u043C\u0430\u0430\u0442"},set:{unit:"\u0441\u0442\u0430\u0432\u043A\u0438",verb:"\u0434\u0430 \u0438\u043C\u0430\u0430\u0442"},
map:{unit:"\u0441\u0442\u0430\u0432\u043A\u0438",verb:"\u0434\u0430 \u0438\u043C\u0430\u0430\u0442"}};function t(r){return e[r]??
null}let n={regex:"\u0432\u043D\u0435\u0441",email:"\u0430\u0434\u0440\u0435\u0441\u0430 \u043D\u0430 \u0435-\u043F\u043E\u0448\u0442\u0430",
url:"URL",emoji:"\u0435\u043C\u043E\u045F\u0438",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",
cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO \u0434\u0430\u0442\u0443\u043C \u0438 \u0432\u0440\u0435\u043C\u0435",
date:"ISO \u0434\u0430\u0442\u0443\u043C",time:"ISO \u0432\u0440\u0435\u043C\u0435",duration:"ISO \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435",
ipv4:"IPv4 \u0430\u0434\u0440\u0435\u0441\u0430",ipv6:"IPv6 \u0430\u0434\u0440\u0435\u0441\u0430",mac:"MAC \u0430\u0434\u0440\u0435\u0441\u0430",
cidrv4:"IPv4 \u043E\u043F\u0441\u0435\u0433",cidrv6:"IPv6 \u043E\u043F\u0441\u0435\u0433",base64:"base64-\u0435\u043D\u043A\u043E\u0434\u0438\u0440\u0430\u043D\u0430 \u043D\u0438\u0437\u0430",
base64url:"base64url-\u0435\u043D\u043A\u043E\u0434\u0438\u0440\u0430\u043D\u0430 \u043D\u0438\u0437\u0430",json_string:"\
JSON \u043D\u0438\u0437\u0430",e164:"E.164 \u0431\u0440\u043E\u0458",credit_card:"\u0431\u0440\u043E\u0458 \u043D\u0430 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u0430 \u043A\u0430\u0440\u0442\u0438\u0447\u043A\u0430",
currency_code:"\u043A\u043E\u0434 \u043D\u0430 \u0432\u0430\u043B\u0443\u0442\u0430",iban:"IBAN",jwt:"JWT",template_literal:"\
\u0432\u043D\u0435\u0441"},i={nan:"NaN",number:"\u0431\u0440\u043E\u0458",array:"\u043D\u0438\u0437\u0430"};return r=>{switch(r.
code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\u0413\u0440\u0435\u0448\u0435\u043D\
 \u0432\u043D\u0435\u0441: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 instanceof ${r.expected}, \u043F\u0440\u0438\u043C\u0435\u043D\u043E ${s}`:
`\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${o}\
, \u043F\u0440\u0438\u043C\u0435\u043D\u043E ${s}`}case"invalid_value":return r.values.length===1?`Invalid input: expect\
ed ${J(r.values[0])}`:`\u0413\u0440\u0435\u0448\u0430\u043D\u0430 \u043E\u043F\u0446\u0438\u0458\u0430: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 \u0435\u0434\u043D\u0430 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u0433\u043E\u043B\u0435\u043C: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${r.
origin??"\u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442\u0430"} \u0434\u0430 \u0438\u043C\u0430 ${o}${r.maximum.toString()}\
 ${a.unit??"\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0438"}`:`\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u0433\u043E\u043B\u0435\u043C: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${r.
origin??"\u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442\u0430"} \u0434\u0430 \u0431\u0438\u0434\u0435 ${o}${r.maximum.
toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u043C\u0430\u043B: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${r.
origin} \u0434\u0430 \u0438\u043C\u0430 ${o}${r.minimum.toString()} ${a.unit}`:`\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u043C\u0430\u043B: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${r.
origin} \u0434\u0430 \u0431\u0438\u0434\u0435 ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format===
"starts_with"?`\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0437\u0430\u043F\u043E\u0447\u043D\u0443\u0432\u0430 \u0441\u043E "${o.
prefix}"`:o.format==="ends_with"?`\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0437\u0430\u0432\u0440\u0448\u0443\u0432\u0430 \u0441\u043E "${o.
suffix}"`:o.format==="includes"?`\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0432\u043A\u043B\u0443\u0447\u0443\u0432\u0430 "${o.
includes}"`:o.format==="regex"?`\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u043E\u0434\u0433\u043E\u0430\u0440\u0430 \u043D\u0430 \u043F\u0430\u0442\u0435\u0440\u043D\u043E\u0442 ${o.
pattern}`:`Invalid ${n[o.format]??r.format}`}case"not_multiple_of":return`\u0413\u0440\u0435\u0448\u0435\u043D \u0431\u0440\u043E\u0458: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0431\u0438\u0434\u0435 \u0434\u0435\u043B\u0438\u0432 \u0441\u043E ${r.
divisor}`;case"unrecognized_keys":return`${r.keys.length>1?"\u041D\u0435\u043F\u0440\u0435\u043F\u043E\u0437\u043D\u0430\u0435\u043D\u0438 \u043A\u043B\u0443\u0447\u0435\u0432\u0438":
"\u041D\u0435\u043F\u0440\u0435\u043F\u043E\u0437\u043D\u0430\u0435\u043D \u043A\u043B\u0443\u0447"}: ${A(r.keys,", ")}`;case"\
invalid_key":return`\u0413\u0440\u0435\u0448\u0435\u043D \u043A\u043B\u0443\u0447 \u0432\u043E ${r.origin}`;case"invalid\
_union":return"\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441";case"invalid_element":return`\u0413\u0440\u0435\u0448\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\
\u0441\u0442 \u0432\u043E ${r.origin}`;default:return"\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441"}}};
function Q_(){return{localeError:cI()}}var uI=()=>{let e={string:{unit:"aksara",verb:"mempunyai"},file:{unit:"bait",verb:"mempunyai"},array:{unit:"elemen",verb:"\
mempunyai"},set:{unit:"elemen",verb:"mempunyai"},map:{unit:"elemen",verb:"mempunyai"}};function t(r){return e[r]??null}let n={
regex:"input",email:"alamat e-mel",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"\
GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"tarikh masa ISO",date:"tarikh ISO",time:"m\
asa ISO",duration:"tempoh ISO",ipv4:"alamat IPv4",ipv6:"alamat IPv6",mac:"alamat MAC",cidrv4:"julat IPv4",cidrv6:"julat \
IPv6",base64:"string dikodkan base64",base64url:"string dikodkan base64url",json_string:"string JSON",e164:"nombor E.164",
credit_card:"nombor kad kredit",currency_code:"kod mata wang",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={nan:"Na\
N",number:"nombor"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;
return/^[A-Z]/.test(r.expected)?`Input tidak sah: dijangka instanceof ${r.expected}, diterima ${s}`:`Input tidak sah: di\
jangka ${o}, diterima ${s}`}case"invalid_value":return r.values.length===1?`Input tidak sah: dijangka ${J(r.values[0])}`:
`Pilihan tidak sah: dijangka salah satu daripada ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);
return a?`Terlalu besar: dijangka ${r.origin??"nilai"} ${a.verb} ${o}${r.maximum.toString()} ${a.unit??"elemen"}`:`Terla\
lu besar: dijangka ${r.origin??"nilai"} adalah ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",
a=t(r.origin);return a?`Terlalu kecil: dijangka ${r.origin} ${a.verb} ${o}${r.minimum.toString()} ${a.unit}`:`Terlalu ke\
cil: dijangka ${r.origin} adalah ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_wi\
th"?`String tidak sah: mesti bermula dengan "${o.prefix}"`:o.format==="ends_with"?`String tidak sah: mesti berakhir deng\
an "${o.suffix}"`:o.format==="includes"?`String tidak sah: mesti mengandungi "${o.includes}"`:o.format==="regex"?`String\
 tidak sah: mesti sepadan dengan corak ${o.pattern}`:`${n[o.format]??r.format} tidak sah`}case"not_multiple_of":return`N\
ombor tidak sah: perlu gandaan ${r.divisor}`;case"unrecognized_keys":return`Kunci tidak dikenali: ${A(r.keys,", ")}`;case"\
invalid_key":return`Kunci tidak sah dalam ${r.origin}`;case"invalid_union":return"Input tidak sah";case"invalid_element":
return`Nilai tidak sah dalam ${r.origin}`;default:return"Input tidak sah"}}};function eb(){return{localeError:uI()}}var lI=()=>{let e={string:{unit:"\u0905\u0915\u094D\u0937\u0930",verb:"\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B"},
file:{unit:"\u092C\u093E\u0907\u091F",verb:"\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B"},array:{unit:"\u0924\u0924\u094D\u0935",
verb:"\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B"},set:{unit:"\u0924\u0924\u094D\u0935",verb:"\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B"},
map:{unit:"\u092A\u094D\u0930\u0935\u093F\u0937\u094D\u091F\u093F",verb:"\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B"}};
function t(r){return e[r]??null}let n={regex:"\u0907\u0928\u092A\u0941\u091F",email:"\u0907\u092E\u0947\u0932 \u0920\u0947\u0917\u093E\u0928\u093E",
url:"URL",emoji:"\u0907\u092E\u094B\u091C\u0940",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",
cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO \u092E\u093F\u0924\u093F \u0930 \u0938\u092E\u092F",
date:"ISO \u092E\u093F\u0924\u093F",time:"ISO \u0938\u092E\u092F",duration:"ISO \u0905\u0935\u0927\u093F",ipv4:"IPv4 \u0920\u0947\u0917\
\u093E\u0928\u093E",ipv6:"IPv6 \u0920\u0947\u0917\u093E\u0928\u093E",mac:"MAC \u0920\u0947\u0917\u093E\u0928\u093E",cidrv4:"\
IPv4 \u0926\u093E\u092F\u0930\u093E",cidrv6:"IPv6 \u0926\u093E\u092F\u0930\u093E",base64:"base64-\u0907\u0928\u094D\u0915\u094B\u0921 \u0917\u0930\u093F\u090F\u0915\u094B \u0938\u094D\u091F\u094D\u0930\u093F\u0919",
base64url:"base64url-\u0907\u0928\u094D\u0915\u094B\u0921 \u0917\u0930\u093F\u090F\u0915\u094B \u0938\u094D\u091F\u094D\u0930\u093F\u0919",
json_string:"JSON \u0938\u094D\u091F\u094D\u0930\u093F\u0919",e164:"E.164 \u0928\u092E\u094D\u092C\u0930",credit_card:"\u0915\
\u094D\u0930\u0947\u0921\u093F\u091F \u0915\u093E\u0930\u094D\u0921 \u0928\u092E\u094D\u092C\u0930",currency_code:"\u092E\u0941\u0926\u094D\u0930\
\u093E \u0915\u094B\u0921",iban:"IBAN",jwt:"JWT",template_literal:"\u0907\u0928\u092A\u0941\u091F"},i={nan:"NaN"};return r=>{
switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return`\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${o}\
, \u092A\u094D\u0930\u093E\u092A\u094D\u0924 ${s}`}case"invalid_value":return r.values.length===1?`\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\
\u0924 ${J(r.values[0])}`:`\u0905\u092E\u093E\u0928\u094D\u092F \u0935\u093F\u0915\u0932\u094D\u092A: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u092E\u093E\u0928\u0939\u0930\u0942 \u092E\u0927\u094D\u092F\u0947 \u090F\u0915 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u0927\u0947\u0930\u0948 \u0920\u0942\u0932\u094B: ${r.
origin??"\u092E\u093E\u0928"} \u092E\u093E ${o}${r.maximum.toString()} ${a.unit} ${a.verb}`:`\u0927\u0947\u0930\u0948 \u0920\u0942\u0932\u094B: ${r.
origin??"\u092E\u093E\u0928"} ${o}${r.maximum.toString()} \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`}case"too_sma\
ll":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\u0927\u0947\u0930\u0948 \u0938\u093E\u0928\u094B: ${r.origin} \u092E\
\u093E ${o}${r.minimum.toString()} ${a.unit} ${a.verb}`:`\u0927\u0947\u0930\u0948 \u0938\u093E\u0928\u094B: ${r.origin} ${o}${r.
minimum.toString()} \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`}case"invalid_format":{let o=r;return o.format==="s\
tarts_with"?`\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0919: "${o.prefix}" \u092C\u093E\u091F \u0938\u0941\u0930\u0941 \u0939\u0941\u0928\
\u0941\u092A\u0930\u094D\u091B`:o.format==="ends_with"?`\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0919: "${o.
suffix}" \u092E\u093E \u0938\u092E\u093E\u092A\u094D\u0924 \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`:o.format===
"includes"?`\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0919: "${o.includes}" \u0938\u092E\u093E\u0935\u0947\u0936 \u0939\u0941\u0928\u0941\
\u092A\u0930\u094D\u091B`:o.format==="regex"?`\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0919: \u0922\u093E\u0901\u091A\u093E ${o.
pattern} \u0938\u0901\u0917 \u092E\u0947\u0932 \u0916\u093E\u0928\u0941\u092A\u0930\u094D\u091B`:`\u0905\u092E\u093E\u0928\u094D\u092F ${n[o.
format]??r.format}`}case"not_multiple_of":return`\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u0902\u0916\u094D\u092F\u093E: ${r.
divisor} \u0915\u094B \u0917\u0941\u0923\u091C \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;case"unrecognized_keys":
return`\u0905\u092A\u0930\u093F\u091A\u093F\u0924 \u0915\u0941\u091E\u094D\u091C\u0940${r.keys.length>1?"\u0939\u0930\u0942":
""}: ${A(r.keys,", ")}`;case"invalid_key":return`\u0905\u092E\u093E\u0928\u094D\u092F \u0915\u0941\u091E\u094D\u091C\u0940: ${r.
origin} \u092E\u093E`;case"invalid_union":return r.options&&Array.isArray(r.options)&&r.options.length>0?`\u0905\u092E\u093E\u0928\u094D\u092F \u0921\u093F\u0938\u094D\u0915\u094D\u0930\
\u093F\u092E\u093F\u0928\u0947\u091F\u0930 \u092E\u093E\u0928: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${r.options.
map(a=>`'${a}'`).join(" | ")}`:"\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F";case"invalid_elemen\
t":return`\u0905\u092E\u093E\u0928\u094D\u092F \u092E\u093E\u0928: ${r.origin} \u092E\u093E`;default:return"\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F"}}};
function tb(){return{localeError:lI()}}var dI=()=>{let e={string:{unit:"tekens",verb:"heeft"},file:{unit:"bytes",verb:"heeft"},array:{unit:"elementen",verb:"he\
eft"},set:{unit:"elementen",verb:"heeft"},map:{unit:"elementen",verb:"heeft"}};function t(r){return e[r]??null}let n={regex:"\
invoer",email:"emailadres",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUI\
D",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datum en tijd",date:"ISO datum",time:"ISO\
 tijd",duration:"ISO duur",ipv4:"IPv4-adres",ipv6:"IPv6-adres",mac:"MAC-adres",cidrv4:"IPv4-bereik",cidrv6:"IPv6-bereik",
base64:"base64-gecodeerde tekst",base64url:"base64 URL-gecodeerde tekst",json_string:"JSON string",e164:"E.164-nummer",credit_card:"\
creditcardnummer",currency_code:"valutacode",iban:"IBAN",jwt:"JWT",template_literal:"invoer"},i={nan:"NaN",number:"getal"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(
r.expected)?`Ongeldige invoer: verwacht instanceof ${r.expected}, ontving ${s}`:`Ongeldige invoer: verwacht ${o}, ontvin\
g ${s}`}case"invalid_value":return r.values.length===1?`Ongeldige invoer: verwacht ${J(r.values[0])}`:`Ongeldige optie: \
verwacht \xE9\xE9n van ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin),s=r.origin==="date"?"\
laat":r.origin==="string"?"lang":"groot";return a?`Te ${s}: verwacht dat ${r.origin??"waarde"} ${o}${r.maximum.toString()}\
 ${a.unit??"elementen"} ${a.verb}`:`Te ${s}: verwacht dat ${r.origin??"waarde"} ${o}${r.maximum.toString()} is`}case"too\
_small":{let o=r.inclusive?">=":">",a=t(r.origin),s=r.origin==="date"?"vroeg":r.origin==="string"?"kort":"klein";return a?
`Te ${s}: verwacht dat ${r.origin} ${o}${r.minimum.toString()} ${a.unit} ${a.verb}`:`Te ${s}: verwacht dat ${r.origin} ${o}${r.
minimum.toString()} is`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Ongeldige tekst: moet met "${o.prefix}\
" beginnen`:o.format==="ends_with"?`Ongeldige tekst: moet op "${o.suffix}" eindigen`:o.format==="includes"?`Ongeldige te\
kst: moet "${o.includes}" bevatten`:o.format==="regex"?`Ongeldige tekst: moet overeenkomen met patroon ${o.pattern}`:`On\
geldig: ${n[o.format]??r.format}`}case"not_multiple_of":return`Ongeldig getal: moet een veelvoud van ${r.divisor} zijn`;case"\
unrecognized_keys":return`Onbekende key${r.keys.length>1?"s":""}: ${A(r.keys,", ")}`;case"invalid_key":return`Ongeldige \
key in ${r.origin}`;case"invalid_union":return"Ongeldige invoer";case"invalid_element":return`Ongeldige waarde in ${r.origin}`;default:
return"Ongeldige invoer"}}};function rb(){return{localeError:dI()}}var mI=()=>{let e={string:{unit:"teikn",verb:"\xE5 ha"},file:{unit:"bytes",verb:"\xE5 ha"},array:{unit:"element",verb:"\xE5\
 innehalde"},set:{unit:"element",verb:"\xE5 innehalde"},map:{unit:"element",verb:"\xE5 innehalde"}};function t(r){return e[r]??
null}let n={regex:"input",email:"e-postadresse",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"\
nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO dato- og klokkeslett",date:"\
ISO-dato",time:"ISO-klokkeslett",duration:"ISO-varigheit",ipv4:"IPv4-adresse",ipv6:"IPv6-adresse",mac:"MAC-adresse",cidrv4:"\
IPv4-spekter",cidrv6:"IPv6-spekter",base64:"base64-enkoda streng",base64url:"base64url-enkoda streng",json_string:"JSON-\
streng",e164:"E.164-nummer",credit_card:"kredittkortnummer",currency_code:"valutakode",iban:"IBAN",jwt:"JWT",template_literal:"\
input"},i={nan:"NaN",number:"tal",array:"liste"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,
a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Ugyldig input: forventa instanceof ${r.expected}, fekk ${s}`:`Ug\
yldig input: forventa ${o}, fekk ${s}`}case"invalid_value":return r.values.length===1?`Ugyldig verdi: forventa ${J(r.values[0])}`:
`Ugyldig val: forventa eitt av ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`For\
 stor(t): forventa ${r.origin??"value"} til \xE5 ha ${o}${r.maximum.toString()} ${a.unit??"element"}`:`For stor(t): forv\
enta ${r.origin??"value"} til \xE5 ha ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);
return a?`For lite(n): forventa ${r.origin} til \xE5 ha ${o}${r.minimum.toString()} ${a.unit}`:`For lite(n): forventa ${r.
origin} til \xE5 ha ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Ugyldig \
streng: m\xE5 starte med "${o.prefix}"`:o.format==="ends_with"?`Ugyldig streng: m\xE5 slutte med "${o.suffix}"`:o.format===
"includes"?`Ugyldig streng: m\xE5 innehalde "${o.includes}"`:o.format==="regex"?`Ugyldig streng: m\xE5 matche m\xF8nsteret ${o.
pattern}`:`Ugyldig ${n[o.format]??r.format}`}case"not_multiple_of":return`Ugyldig tal: m\xE5 vere eit multiplum av ${r.divisor}`;case"\
unrecognized_keys":return`${r.keys.length>1?"Ukjende n\xF8klar":"Ukjend n\xF8kkel"}: ${A(r.keys,", ")}`;case"invalid_key":
return`Ugyldig n\xF8kkel i ${r.origin}`;case"invalid_union":return"Ugyldig input";case"invalid_element":return`Ugyldig v\
erdi i ${r.origin}`;default:return"Ugyldig input"}}};function nb(){return{localeError:mI()}}var pI=()=>{let e={string:{unit:"tegn",verb:"\xE5 ha"},file:{unit:"bytes",verb:"\xE5 ha"},array:{unit:"elementer",verb:"\
\xE5 inneholde"},set:{unit:"elementer",verb:"\xE5 inneholde"},map:{unit:"elementer",verb:"\xE5 inneholde"}};function t(r){
return e[r]??null}let n={regex:"input",email:"e-postadresse",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"\
UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO dato- og\
 klokkeslett",date:"ISO-dato",time:"ISO-klokkeslett",duration:"ISO-varighet",ipv4:"IPv4-adresse",ipv6:"IPv6-adresse",mac:"\
MAC-adresse",cidrv4:"IPv4-spekter",cidrv6:"IPv6-spekter",base64:"base64-enkodet streng",base64url:"base64url-enkodet str\
eng",json_string:"JSON-streng",e164:"E.164-nummer",credit_card:"kredittkortnummer",currency_code:"valutakode",iban:"IBAN",
jwt:"JWT",template_literal:"input"},i={nan:"NaN",number:"tall",array:"liste"};return r=>{switch(r.code){case"invalid_typ\
e":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Ugyldig input: forventet ins\
tanceof ${r.expected}, fikk ${s}`:`Ugyldig input: forventet ${o}, fikk ${s}`}case"invalid_value":return r.values.length===
1?`Ugyldig verdi: forventet ${J(r.values[0])}`:`Ugyldig valg: forventet en av ${A(r.values,"|")}`;case"too_big":{let o=r.
inclusive?"<=":"<",a=t(r.origin);return a?`For stor(t): forventet ${r.origin??"value"} til \xE5 ha ${o}${r.maximum.toString()}\
 ${a.unit??"elementer"}`:`For stor(t): forventet ${r.origin??"value"} til \xE5 ha ${o}${r.maximum.toString()}`}case"too_\
small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`For lite(n): forventet ${r.origin} til \xE5 ha ${o}${r.minimum.
toString()} ${a.unit}`:`For lite(n): forventet ${r.origin} til \xE5 ha ${o}${r.minimum.toString()}`}case"invalid_format":{
let o=r;return o.format==="starts_with"?`Ugyldig streng: m\xE5 starte med "${o.prefix}"`:o.format==="ends_with"?`Ugyldig\
 streng: m\xE5 ende med "${o.suffix}"`:o.format==="includes"?`Ugyldig streng: m\xE5 inneholde "${o.includes}"`:o.format===
"regex"?`Ugyldig streng: m\xE5 matche m\xF8nsteret ${o.pattern}`:`Ugyldig ${n[o.format]??r.format}`}case"not_multiple_of":
return`Ugyldig tall: m\xE5 v\xE6re et multiplum av ${r.divisor}`;case"unrecognized_keys":return`${r.keys.length>1?"Ukjen\
te n\xF8kler":"Ukjent n\xF8kkel"}: ${A(r.keys,", ")}`;case"invalid_key":return`Ugyldig n\xF8kkel i ${r.origin}`;case"inv\
alid_union":return"Ugyldig input";case"invalid_element":return`Ugyldig verdi i ${r.origin}`;default:return"Ugyldig input"}}};
function ob(){return{localeError:pI()}}var fI=()=>{let e={string:{unit:"harf",verb:"olmal\u0131d\u0131r"},file:{unit:"bayt",verb:"olmal\u0131d\u0131r"},array:{
unit:"unsur",verb:"olmal\u0131d\u0131r"},set:{unit:"unsur",verb:"olmal\u0131d\u0131r"},map:{unit:"unsur",verb:"olmal\u0131d\u0131r"}};
function t(r){return e[r]??null}let n={regex:"giren",email:"epostag\xE2h",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UU\
IDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\
ISO heng\xE2m\u0131",date:"ISO tarihi",time:"ISO zaman\u0131",duration:"ISO m\xFCddeti",ipv4:"IPv4 ni\u015F\xE2n\u0131",
ipv6:"IPv6 ni\u015F\xE2n\u0131",mac:"MAC ni\u015F\xE2n\u0131",cidrv4:"IPv4 menzili",cidrv6:"IPv6 menzili",base64:"base64\
-\u015Fifreli metin",base64url:"base64url-\u015Fifreli metin",json_string:"JSON metin",e164:"E.164 say\u0131s\u0131",credit_card:"\
i'tib\xE2r kart\u0131 numaras\u0131",currency_code:"para birimi kodu",iban:"IBAN",jwt:"JWT",template_literal:"giren"},i={
nan:"NaN",number:"numara",array:"saf",null:"gayb"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.
expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`F\xE2sit giren: umulan instanceof ${r.expected}, al\u0131nan\
 ${s}`:`F\xE2sit giren: umulan ${o}, al\u0131nan ${s}`}case"invalid_value":return r.values.length===1?`F\xE2sit giren: umul\
an ${J(r.values[0])}`:`F\xE2sit tercih: m\xFBteberler ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(
r.origin);return a?`Fazla b\xFCy\xFCk: ${r.origin??"value"}, ${o}${r.maximum.toString()} ${a.unit??"elements"} sahip olm\
al\u0131yd\u0131.`:`Fazla b\xFCy\xFCk: ${r.origin??"value"}, ${o}${r.maximum.toString()} olmal\u0131yd\u0131.`}case"too_\
small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`Fazla k\xFC\xE7\xFCk: ${r.origin}, ${o}${r.minimum.toString()}\
 ${a.unit} sahip olmal\u0131yd\u0131.`:`Fazla k\xFC\xE7\xFCk: ${r.origin}, ${o}${r.minimum.toString()} olmal\u0131yd\u0131.`}case"\
invalid_format":{let o=r;return o.format==="starts_with"?`F\xE2sit metin: "${o.prefix}" ile ba\u015Flamal\u0131.`:o.format===
"ends_with"?`F\xE2sit metin: "${o.suffix}" ile bitmeli.`:o.format==="includes"?`F\xE2sit metin: "${o.includes}" ihtiv\xE2 e\
tmeli.`:o.format==="regex"?`F\xE2sit metin: ${o.pattern} nak\u015F\u0131na uymal\u0131.`:`F\xE2sit ${n[o.format]??r.format}`}case"\
not_multiple_of":return`F\xE2sit say\u0131: ${r.divisor} kat\u0131 olmal\u0131yd\u0131.`;case"unrecognized_keys":return`\
Tan\u0131nmayan anahtar ${r.keys.length>1?"s":""}: ${A(r.keys,", ")}`;case"invalid_key":return`${r.origin} i\xE7in tan\u0131nmay\
an anahtar var.`;case"invalid_union":return"Giren tan\u0131namad\u0131.";case"invalid_element":return`${r.origin} i\xE7in t\
an\u0131nmayan k\u0131ymet var.`;default:return"K\u0131ymet tan\u0131namad\u0131."}}};function ib(){return{localeError:fI()}}var hI=()=>{let e={string:{unit:"\u062A\u0648\u06A9\u064A",verb:"\u0648\u0644\u0631\u064A"},file:{unit:"\u0628\u0627\u06CC\u067C\u0633",
verb:"\u0648\u0644\u0631\u064A"},array:{unit:"\u062A\u0648\u06A9\u064A",verb:"\u0648\u0644\u0631\u064A"},set:{unit:"\u062A\u0648\u06A9\u064A",
verb:"\u0648\u0644\u0631\u064A"},map:{unit:"\u062A\u0648\u06A9\u064A",verb:"\u0648\u0644\u0631\u064A"}};function t(r){return e[r]??
null}let n={regex:"\u0648\u0631\u0648\u062F\u064A",email:"\u0628\u0631\u06CC\u069A\u0646\u0627\u0644\u06CC\u06A9",url:"\u06CC\
\u0648 \u0622\u0631 \u0627\u0644",emoji:"\u0627\u06CC\u0645\u0648\u062C\u064A",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv\
6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\u0646\u06CC\u067C\u0647 \u0627\u0648 \u0648\u062E\u062A",
date:"\u0646\u06D0\u067C\u0647",time:"\u0648\u062E\u062A",duration:"\u0645\u0648\u062F\u0647",ipv4:"\u062F IPv4 \u067E\u062A\u0647",
ipv6:"\u062F IPv6 \u067E\u062A\u0647",mac:"\u062F MAC \u067E\u062A\u0647",cidrv4:"\u062F IPv4 \u0633\u0627\u062D\u0647",
cidrv6:"\u062F IPv6 \u0633\u0627\u062D\u0647",base64:"base64-encoded \u0645\u062A\u0646",base64url:"base64url-encoded \u0645\u062A\
\u0646",json_string:"JSON \u0645\u062A\u0646",e164:"\u062F E.164 \u0634\u0645\u06D0\u0631\u0647",credit_card:"\u062F \u06A9\u0631\u06CC\u0689\u06CC\u067C \u06A9\
\u0627\u0631\u062A \u0634\u0645\u06CC\u0631\u0647",currency_code:"\u062F \u0627\u0633\u0639\u0627\u0631\u0648 \u06A9\u0648\u0689",
iban:"IBAN",jwt:"JWT",template_literal:"\u0648\u0631\u0648\u062F\u064A"},i={nan:"NaN",number:"\u0639\u062F\u062F",array:"\
\u0627\u0631\u06D0"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??
a;return/^[A-Z]/.test(r.expected)?`\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F instanceof ${r.
expected} \u0648\u0627\u06CC, \u0645\u06AB\u0631 ${s} \u062A\u0631\u0644\u0627\u0633\u0647 \u0634\u0648`:`\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\
\u06CC\u062F ${o} \u0648\u0627\u06CC, \u0645\u06AB\u0631 ${s} \u062A\u0631\u0644\u0627\u0633\u0647 \u0634\u0648`}case"in\
valid_value":return r.values.length===1?`\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F ${J(
r.values[0])} \u0648\u0627\u06CC`:`\u0646\u0627\u0633\u0645 \u0627\u0646\u062A\u062E\u0627\u0628: \u0628\u0627\u06CC\u062F \u06CC\u0648 \u0644\u0647 ${A(
r.values,"|")} \u0685\u062E\u0647 \u0648\u0627\u06CC`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\
\u0689\u06CC\u0631 \u0644\u0648\u06CC: ${r.origin??"\u0627\u0631\u0632\u069A\u062A"} \u0628\u0627\u06CC\u062F ${o}${r.maximum.
toString()} ${a.unit??"\u0639\u0646\u0635\u0631\u0648\u0646\u0647"} \u0648\u0644\u0631\u064A`:`\u0689\u06CC\u0631 \u0644\u0648\u06CC: ${r.
origin??"\u0627\u0631\u0632\u069A\u062A"} \u0628\u0627\u06CC\u062F ${o}${r.maximum.toString()} \u0648\u064A`}case"too_sm\
all":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\u0689\u06CC\u0631 \u06A9\u0648\u0686\u0646\u06CC: ${r.origin} \
\u0628\u0627\u06CC\u062F ${o}${r.minimum.toString()} ${a.unit} \u0648\u0644\u0631\u064A`:`\u0689\u06CC\u0631 \u06A9\u0648\u0686\u0646\u06CC: ${r.
origin} \u0628\u0627\u06CC\u062F ${o}${r.minimum.toString()} \u0648\u064A`}case"invalid_format":{let o=r;return o.format===
"starts_with"?`\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F "${o.prefix}" \u0633\u0631\u0647 \u067E\u06CC\u0644 \u0634\u064A`:
o.format==="ends_with"?`\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F "${o.suffix}" \u0633\u0631\u0647 \u067E\
\u0627\u06CC \u062A\u0647 \u0648\u0631\u0633\u064A\u0696\u064A`:o.format==="includes"?`\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F "${o.
includes}" \u0648\u0644\u0631\u064A`:o.format==="regex"?`\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F ${o.
pattern} \u0633\u0631\u0647 \u0645\u0637\u0627\u0628\u0642\u062A \u0648\u0644\u0631\u064A`:`${n[o.format]??r.format} \u0646\u0627\u0633\
\u0645 \u062F\u06CC`}case"not_multiple_of":return`\u0646\u0627\u0633\u0645 \u0639\u062F\u062F: \u0628\u0627\u06CC\u062F \u062F ${r.
divisor} \u0645\u0636\u0631\u0628 \u0648\u064A`;case"unrecognized_keys":return`\u0646\u0627\u0633\u0645 ${r.keys.length>
1?"\u06A9\u0644\u06CC\u0689\u0648\u0646\u0647":"\u06A9\u0644\u06CC\u0689"}: ${A(r.keys,", ")}`;case"invalid_key":return`\
\u0646\u0627\u0633\u0645 \u06A9\u0644\u06CC\u0689 \u067E\u0647 ${r.origin} \u06A9\u06D0`;case"invalid_union":return"\u0646\u0627\u0633\u0645\
\u0647 \u0648\u0631\u0648\u062F\u064A";case"invalid_element":return`\u0646\u0627\u0633\u0645 \u0639\u0646\u0635\u0631 \u067E\u0647 ${r.
origin} \u06A9\u06D0`;default:return"\u0646\u0627\u0633\u0645\u0647 \u0648\u0631\u0648\u062F\u064A"}}};function ab(){return{
localeError:hI()}}var gI=()=>{let e={string:{unit:"znak\xF3w",verb:"mie\u0107"},file:{unit:"bajt\xF3w",verb:"mie\u0107"},array:{unit:"elem\
ent\xF3w",verb:"mie\u0107"},set:{unit:"element\xF3w",verb:"mie\u0107"},map:{unit:"element\xF3w",verb:"mie\u0107"}};function t(r){
return e[r]??null}let n={regex:"wyra\u017Cenie",email:"adres email",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",
uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"data\
 i godzina w formacie ISO",date:"data w formacie ISO",time:"godzina w formacie ISO",duration:"czas trwania ISO",ipv4:"ad\
res IPv4",ipv6:"adres IPv6",mac:"adres MAC",cidrv4:"zakres IPv4",cidrv6:"zakres IPv6",base64:"ci\u0105g znak\xF3w zakodowany w f\
ormacie base64",base64url:"ci\u0105g znak\xF3w zakodowany w formacie base64url",json_string:"ci\u0105g znak\xF3w w formacie JSON",
e164:"liczba E.164",credit_card:"numer karty kredytowej",currency_code:"kod waluty",iban:"IBAN",jwt:"JWT",template_literal:"\
wej\u015Bcie"},i={nan:"NaN",number:"liczba",array:"tablica"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano instanceof ${r.
expected}, otrzymano ${s}`:`Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano ${o}, otrzymano ${s}`}case"invalid_value":
return r.values.length===1?`Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano ${J(r.values[0])}`:`Nieprawid\u0142owa opcja: \
oczekiwano jednej z warto\u015Bci ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\
Za du\u017Ca warto\u015B\u0107: oczekiwano, \u017Ce ${r.origin??"warto\u015B\u0107"} b\u0119dzie mie\u0107 ${o}${r.maximum.
toString()} ${a.unit??"element\xF3w"}`:`Zbyt du\u017C(y/a/e): oczekiwano, \u017Ce ${r.origin??"warto\u015B\u0107"} b\u0119dzi\
e wynosi\u0107 ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`Za ma\u0142a \
warto\u015B\u0107: oczekiwano, \u017Ce ${r.origin??"warto\u015B\u0107"} b\u0119dzie mie\u0107 ${o}${r.minimum.toString()}\
 ${a.unit??"element\xF3w"}`:`Zbyt ma\u0142(y/a/e): oczekiwano, \u017Ce ${r.origin??"warto\u015B\u0107"} b\u0119dzie wynosi\u0107 ${o}${r.
minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Nieprawid\u0142owy ci\u0105g znak\xF3w: musi zacz\
yna\u0107 si\u0119 od "${o.prefix}"`:o.format==="ends_with"?`Nieprawid\u0142owy ci\u0105g znak\xF3w: musi ko\u0144czy\u0107 si\u0119 na "${o.
suffix}"`:o.format==="includes"?`Nieprawid\u0142owy ci\u0105g znak\xF3w: musi zawiera\u0107 "${o.includes}"`:o.format===
"regex"?`Nieprawid\u0142owy ci\u0105g znak\xF3w: musi odpowiada\u0107 wzorcowi ${o.pattern}`:`Nieprawid\u0142ow(y/a/e) ${n[o.
format]??r.format}`}case"not_multiple_of":return`Nieprawid\u0142owa liczba: musi by\u0107 wielokrotno\u015Bci\u0105 ${r.
divisor}`;case"unrecognized_keys":return`Nierozpoznane klucze${r.keys.length>1?"s":""}: ${A(r.keys,", ")}`;case"invalid_\
key":return`Nieprawid\u0142owy klucz w ${r.origin}`;case"invalid_union":return"Nieprawid\u0142owe dane wej\u015Bciowe";case"\
invalid_element":return`Nieprawid\u0142owa warto\u015B\u0107 w ${r.origin}`;default:return"Nieprawid\u0142owe dane wej\u015Bciowe"}}};
function sb(){return{localeError:gI()}}var vI=()=>{let e={string:{unit:"caracteres"},file:{unit:"bytes"},array:{unit:"elementos"},set:{unit:"elementos"},map:{unit:"\
entradas"}};function t(a){return e[a]??null}let n={regex:"a entrada",email:"o endere\xE7o de e-mail",url:"o URL",emoji:"\
o emoji",uuid:"o UUID",uuidv4:"o UUIDv4",uuidv6:"o UUIDv6",nanoid:"o nanoid",guid:"o GUID",cuid:"o cuid",cuid2:"o cuid2",
ulid:"o ULID",xid:"o XID",ksuid:"o KSUID",datetime:"a data e hora ISO",date:"a data ISO",time:"a hora ISO",duration:"a d\
ura\xE7\xE3o ISO",ipv4:"o endere\xE7o IPv4",ipv6:"o endere\xE7o IPv6",mac:"o endere\xE7o MAC",cidrv4:"o intervalo de end\
ere\xE7os IPv4",cidrv6:"o intervalo de endere\xE7os IPv6",base64:"o texto codificado em base64",base64url:"o texto codif\
icado em base64url",json_string:"o texto JSON",e164:"o n\xFAmero E.164",credit_card:"o n\xFAmero de cart\xE3o de cr\xE9dito",
currency_code:"o c\xF3digo de moeda",iban:"o IBAN",jwt:"o JWT",template_literal:"a entrada"},i={masculine:{definite:"o",
indefinite:"um"},feminine:{definite:"a",indefinite:"uma"}},r={string:{name:"texto",articles:i.masculine},number:{name:"n\
\xFAmero",articles:i.masculine},int:{name:"n\xFAmero inteiro",articles:i.masculine},boolean:{name:"valor booleano",articles:i.
masculine},bigint:{name:"n\xFAmero bigint",articles:i.masculine},symbol:{name:"s\xEDmbolo",articles:i.masculine},undefined:{
name:'valor "undefined"',articles:i.masculine},null:{name:'valor "nulo"',articles:i.masculine},never:{name:'valor "never\
"',articles:i.masculine},void:{name:'valor "void"',articles:i.masculine},date:{name:"data",articles:i.feminine},array:{name:"\
vetor",articles:i.masculine},object:{name:"objeto",articles:i.masculine},tuple:{name:"tuplo",articles:i.masculine},record:{
name:"registo",articles:i.masculine},map:{name:"mapa",articles:i.masculine},set:{name:"conjunto",articles:i.masculine},file:{
name:"ficheiro",articles:i.masculine},nonoptional:{name:"valor n\xE3o opcional",articles:i.masculine},nan:{name:'valor "\
NaN"',articles:i.masculine},function:{name:"fun\xE7\xE3o",articles:i.feminine}};function o(a,s){let c=r[a]??{name:`valor\
 "${a}"`,articles:i.masculine};return`${c.articles[s]} ${c.name}`}return a=>{switch(a.code){case"invalid_type":{let s=o(
a.expected,"indefinite"),c=H(a.input),u=o(c,"indefinite");return`Entrada inv\xE1lida: esperava ${s}, recebeu ${u}`}case"\
invalid_value":return a.values.length===1?`Entrada inv\xE1lida: esperava ${J(a.values[0])}`:`Op\xE7\xE3o inv\xE1lida: esperava um\
a das seguintes op\xE7\xF5es: ${A(a.values,"|")}`;case"too_big":{let s=a.inclusive?"<=":"<",c=t(a.origin);return c?`Dema\
siado grande: esperava que ${o(a.origin,"definite")} tivesse ${s} ${a.maximum.toString()} ${c.unit??"elementos"}`:`Demas\
iado grande: esperava que ${o(a.origin,"definite")} fosse ${s} ${a.maximum.toString()}`}case"too_small":{let s=a.inclusive?
">=":">",c=t(a.origin);return c?`Demasiado pequeno: esperava que ${o(a.origin,"definite")} tivesse ${s} ${a.minimum.toString()}\
 ${c.unit??"elementos"}`:`Demasiado pequeno: esperava que ${o(a.origin,"definite")} fosse ${s} ${a.minimum.toString()}`}case"\
invalid_format":{let s=a;return s.format==="starts_with"?`Texto inv\xE1lido: deve come\xE7ar por "${s.prefix}"`:s.format===
"ends_with"?`Texto inv\xE1lido: deve terminar em "${s.suffix}"`:s.format==="includes"?`Texto inv\xE1lido: deve incluir "${s.
includes}"`:s.format==="regex"?`Texto inv\xE1lido: deve corresponder ao padr\xE3o ${s.pattern}`:`Formato d${n[s.format]??
a.format} inv\xE1lido`}case"not_multiple_of":return`N\xFAmero inv\xE1lido: deve ser m\xFAltiplo de ${a.divisor}`;case"un\
recognized_keys":{let s=a.keys.length>1?"s":"";return`Chave${s} inv\xE1lida${s}: ${A(a.keys,", ")}`}case"invalid_key":return`\
Entrada inv\xE1lida n${o(a.origin,"definite")}`;case"invalid_union":return a.options&&Array.isArray(a.options)&&a.options.
length>0?`Valor de discrimina\xE7\xE3o inv\xE1lido. Esperava ${a.options.map(c=>`'${c}'`).join(" | ")}`:"Entrada inv\xE1lid\
a";case"invalid_element":return`Entrada inv\xE1lida n${o(a.origin,"definite")}`;default:return"Entrada inv\xE1lida"}}};function cb(){
return{localeError:vI()}}var yI=()=>{let e={string:{unit:"caracteres"},file:{unit:"bytes"},array:{unit:"elementos"},set:{unit:"elementos"},map:{unit:"\
entradas"}};function t(a){return e[a]??null}let n={regex:"a entrada",email:"o endere\xE7o de e-mail",url:"o URL",emoji:"\
o emoji",uuid:"o UUID",uuidv4:"o UUIDv4",uuidv6:"o UUIDv6",nanoid:"o nanoid",guid:"o GUID",cuid:"o cuid",cuid2:"o cuid2",
ulid:"o ULID",xid:"o XID",ksuid:"o KSUID",datetime:"a data e hora ISO",date:"a data ISO",time:"a hora ISO",duration:"a d\
ura\xE7\xE3o ISO",ipv4:"o endere\xE7o IPv4",ipv6:"o endere\xE7o IPv6",mac:"o endere\xE7o MAC",cidrv4:"a faixa de endere\xE7\
os IPv4",cidrv6:"a faixa de endere\xE7os IPv6",base64:"o texto codificado em base64",base64url:"o texto codificado em ba\
se64url",json_string:"o texto JSON",e164:"o n\xFAmero E.164",credit_card:"o n\xFAmero de cart\xE3o de cr\xE9dito",currency_code:"\
o c\xF3digo de moeda",iban:"o IBAN",jwt:"o JWT",template_literal:"a entrada"},i={masculine:{definite:"o",indefinite:"um"},
feminine:{definite:"a",indefinite:"uma"}},r={string:{name:"texto",articles:i.masculine},number:{name:"n\xFAmero",articles:i.
masculine},int:{name:"n\xFAmero inteiro",articles:i.masculine},boolean:{name:"valor booleano",articles:i.masculine},bigint:{
name:"n\xFAmero bigint",articles:i.masculine},symbol:{name:"s\xEDmbolo",articles:i.masculine},undefined:{name:'valor "un\
defined"',articles:i.masculine},null:{name:'valor "nulo"',articles:i.masculine},never:{name:'valor "never"',articles:i.masculine},
void:{name:'valor "void"',articles:i.masculine},date:{name:"data",articles:i.feminine},array:{name:"vetor",articles:i.masculine},
object:{name:"objeto",articles:i.masculine},tuple:{name:"tupla",articles:i.feminine},record:{name:"registro",articles:i.
masculine},map:{name:"mapa",articles:i.masculine},set:{name:"conjunto",articles:i.masculine},file:{name:"arquivo",articles:i.
masculine},nonoptional:{name:"valor n\xE3o opcional",articles:i.masculine},nan:{name:'valor "NaN"',articles:i.masculine},
function:{name:"fun\xE7\xE3o",articles:i.feminine}};function o(a,s){let c=r[a]??{name:`valor "${a}"`,articles:i.masculine};
return`${c.articles[s]} ${c.name}`}return a=>{switch(a.code){case"invalid_type":{let s=o(a.expected,"indefinite"),c=H(a.
input),u=o(c,"indefinite");return`Entrada inv\xE1lida: esperava ${s}, recebeu ${u}`}case"invalid_value":return a.values.
length===1?`Entrada inv\xE1lida: esperava ${J(a.values[0])}`:`Op\xE7\xE3o inv\xE1lida: esperava uma das seguintes op\xE7\xF5es: ${A(
a.values,"|")}`;case"too_big":{let s=a.inclusive?"<=":"<",c=t(a.origin);return c?`Grande demais: esperava que ${o(a.origin,
"definite")} tivesse ${s} ${a.maximum.toString()} ${c.unit??"elementos"}`:`Grande demais: esperava que ${o(a.origin,"def\
inite")} fosse ${s} ${a.maximum.toString()}`}case"too_small":{let s=a.inclusive?">=":">",c=t(a.origin);return c?`Pequeno\
 demais: esperava que ${o(a.origin,"definite")} tivesse ${s} ${a.minimum.toString()} ${c.unit??"elementos"}`:`Pequeno de\
mais: esperava que ${o(a.origin,"definite")} fosse ${s} ${a.minimum.toString()}`}case"invalid_format":{let s=a;return s.
format==="starts_with"?`Texto inv\xE1lido: deve come\xE7ar com "${s.prefix}"`:s.format==="ends_with"?`Texto inv\xE1lido: de\
ve terminar com "${s.suffix}"`:s.format==="includes"?`Texto inv\xE1lido: deve incluir "${s.includes}"`:s.format==="regex"?
`Texto inv\xE1lido: deve corresponder ao padr\xE3o ${s.pattern}`:`Formato d${n[s.format]??a.format} inv\xE1lido`}case"no\
t_multiple_of":return`N\xFAmero inv\xE1lido: deve ser m\xFAltiplo de ${a.divisor}`;case"unrecognized_keys":{let s=a.keys.
length>1?"s":"";return`Chave${s} inv\xE1lida${s}: ${A(a.keys,", ")}`}case"invalid_key":return`Entrada inv\xE1lida n${o(a.
origin,"definite")}`;case"invalid_union":return a.options&&Array.isArray(a.options)&&a.options.length>0?`Valor de discri\
mina\xE7\xE3o inv\xE1lido. Esperava ${a.options.map(c=>`'${c}'`).join(" | ")}`:"Entrada inv\xE1lida";case"invalid_elemen\
t":return`Entrada inv\xE1lida n${o(a.origin,"definite")}`;default:return"Entrada inv\xE1lida"}}};function ub(){return{localeError:yI()}}var _I=()=>{let e={string:{unit:"caractere",verb:"s\u0103 aib\u0103"},file:{unit:"octe\u021Bi",verb:"s\u0103 aib\u0103"},
array:{unit:"elemente",verb:"s\u0103 aib\u0103"},set:{unit:"elemente",verb:"s\u0103 aib\u0103"},map:{unit:"intr\u0103ri",
verb:"s\u0103 aib\u0103"}};function t(r){return e[r]??null}let n={regex:"intrare",email:"adres\u0103 de email",url:"URL",
emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"UL\
ID",xid:"XID",ksuid:"KSUID",datetime:"dat\u0103 \u0219i or\u0103 ISO",date:"dat\u0103 ISO",time:"or\u0103 ISO",duration:"\
durat\u0103 ISO",ipv4:"adres\u0103 IPv4",ipv6:"adres\u0103 IPv6",mac:"adres\u0103 MAC",cidrv4:"interval IPv4",cidrv6:"in\
terval IPv6",base64:"\u0219ir codat base64",base64url:"\u0219ir codat base64url",json_string:"\u0219ir JSON",e164:"num\u0103r\
 E.164",credit_card:"num\u0103r de card de credit",currency_code:"cod valutar",iban:"IBAN",jwt:"JWT",template_literal:"i\
ntrare"},i={nan:"NaN",string:"\u0219ir",number:"num\u0103r",boolean:"boolean",function:"func\u021Bie",array:"matrice",object:"\
obiect",undefined:"nedefinit",symbol:"simbol",bigint:"num\u0103r mare",void:"void",never:"never",map:"hart\u0103",set:"s\
et"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return`Intrare\
 invalid\u0103: a\u0219teptat ${o}, primit ${s}`}case"invalid_value":return r.values.length===1?`Intrare invalid\u0103: a\u0219tep\
tat ${J(r.values[0])}`:`Op\u021Biune invalid\u0103: a\u0219teptat una dintre ${A(r.values,"|")}`;case"too_big":{let o=r.
inclusive?"<=":"<",a=t(r.origin);return a?`Prea mare: a\u0219teptat ca ${r.origin??"valoarea"} ${a.verb} ${o}${r.maximum.
toString()} ${a.unit??"elemente"}`:`Prea mare: a\u0219teptat ca ${r.origin??"valoarea"} s\u0103 fie ${o}${r.maximum.toString()}`}case"\
too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`Prea mic: a\u0219teptat ca ${r.origin} ${a.verb} ${o}${r.
minimum.toString()} ${a.unit}`:`Prea mic: a\u0219teptat ca ${r.origin} s\u0103 fie ${o}${r.minimum.toString()}`}case"inv\
alid_format":{let o=r;return o.format==="starts_with"?`\u0218ir invalid: trebuie s\u0103 \xEEnceap\u0103 cu "${o.prefix}\
"`:o.format==="ends_with"?`\u0218ir invalid: trebuie s\u0103 se termine cu "${o.suffix}"`:o.format==="includes"?`\u0218ir inv\
alid: trebuie s\u0103 includ\u0103 "${o.includes}"`:o.format==="regex"?`\u0218ir invalid: trebuie s\u0103 se potriveasc\u0103 cu modelu\
l ${o.pattern}`:`Format invalid: ${n[o.format]??r.format}`}case"not_multiple_of":return`Num\u0103r invalid: trebuie s\u0103 fie mu\
ltiplu de ${r.divisor}`;case"unrecognized_keys":return`Chei nerecunoscute: ${A(r.keys,", ")}`;case"invalid_key":return`C\
heie invalid\u0103 \xEEn ${r.origin}`;case"invalid_union":return"Intrare invalid\u0103";case"invalid_element":return`Val\
oare invalid\u0103 \xEEn ${r.origin}`;default:return"Intrare invalid\u0103"}}};function lb(){return{localeError:_I()}}function db(e,t,n,i){let r=Math.abs(e),o=r%10,a=r%100;return a>=11&&a<=19?i:o===1?t:o>=2&&o<=4?n:i}var bI=()=>{let e={string:{
unit:{one:"\u0441\u0438\u043C\u0432\u043E\u043B",few:"\u0441\u0438\u043C\u0432\u043E\u043B\u0430",many:"\u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432"},
verb:"\u0438\u043C\u0435\u0442\u044C"},file:{unit:{one:"\u0431\u0430\u0439\u0442",few:"\u0431\u0430\u0439\u0442\u0430",many:"\
\u0431\u0430\u0439\u0442"},verb:"\u0438\u043C\u0435\u0442\u044C"},array:{unit:{one:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442",
few:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430",many:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432"},verb:"\
\u0438\u043C\u0435\u0442\u044C"},set:{unit:{one:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442",few:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430",
many:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432"},verb:"\u0438\u043C\u0435\u0442\u044C"},map:{unit:{one:"\u044D\u043B\
\u0435\u043C\u0435\u043D\u0442",few:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430",many:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432"},
verb:"\u0438\u043C\u0435\u0442\u044C"}};function t(r){return e[r]??null}let n={regex:"\u0432\u0432\u043E\u0434",email:"e\
mail \u0430\u0434\u0440\u0435\u0441",url:"URL",emoji:"\u044D\u043C\u043E\u0434\u0437\u0438",uuid:"UUID",uuidv4:"UUIDv4",
uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO \
\u0434\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F",date:"ISO \u0434\u0430\u0442\u0430",time:"ISO \u0432\u0440\u0435\u043C\u044F",
duration:"ISO \u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",ipv4:"IPv4 \u0430\u0434\u0440\u0435\u0441",
ipv6:"IPv6 \u0430\u0434\u0440\u0435\u0441",mac:"MAC \u0430\u0434\u0440\u0435\u0441",cidrv4:"IPv4 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",
cidrv6:"IPv6 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",base64:"\u0441\u0442\u0440\u043E\u043A\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 base64",
base64url:"\u0441\u0442\u0440\u043E\u043A\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 base64url",json_string:"\
JSON \u0441\u0442\u0440\u043E\u043A\u0430",e164:"\u043D\u043E\u043C\u0435\u0440 E.164",credit_card:"\u043D\u043E\u043C\u0435\u0440 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0439 \u043A\u0430\u0440\u0442\
\u044B",currency_code:"\u043A\u043E\u0434 \u0432\u0430\u043B\u044E\u0442\u044B",iban:"IBAN",jwt:"JWT",template_literal:"\
\u0432\u0432\u043E\u0434"},i={nan:"NaN",number:"\u0447\u0438\u0441\u043B\u043E",array:"\u043C\u0430\u0441\u0441\u0438\u0432"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(
r.expected)?`\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C instanceof ${r.
expected}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${s}`:`\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${o}\
, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${s}`}case"invalid_value":return r.values.length===1?`\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \
\u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${J(r.values[0])}`:`\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0434\u043D\u043E \u0438\u0437 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);if(a){let s=Number(r.maximum),c=db(s,a.unit.one,
a.unit.few,a.unit.many);return`\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r.
origin??"\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"} \u0431\u0443\u0434\u0435\u0442 \u0438\u043C\u0435\u0442\u044C ${o}${r.
maximum.toString()} ${c}`}return`\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r.
origin??"\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"} \u0431\u0443\u0434\u0435\u0442 ${o}${r.maximum.toString()}`}case"\
too_small":{let o=r.inclusive?">=":">",a=t(r.origin);if(a){let s=Number(r.minimum),c=db(s,a.unit.one,a.unit.few,a.unit.many);
return`\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r.
origin} \u0431\u0443\u0434\u0435\u0442 \u0438\u043C\u0435\u0442\u044C ${o}${r.minimum.toString()} ${c}`}return`\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\
\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r.
origin} \u0431\u0443\u0434\u0435\u0442 ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="sta\
rts_with"?`\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0442\u044C\u0441\u044F \u0441 "${o.
prefix}"`:o.format==="ends_with"?`\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0437\u0430\u043A\u0430\u043D\u0447\u0438\u0432\u0430\u0442\u044C\u0441\u044F \u043D\u0430 "${o.
suffix}"`:o.format==="includes"?`\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C "${o.
includes}"`:o.format==="regex"?`\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${o.
pattern}`:`\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 ${n[o.format]??r.format}`}case"not_multiple_of":return`\u041D\u0435\u0432\u0435\u0440\
\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E: \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043A\u0440\u0430\u0442\u043D\u044B\u043C ${r.
divisor}`;case"unrecognized_keys":return`\u041D\u0435\u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u043D\u043D${r.keys.
length>1?"\u044B\u0435":"\u044B\u0439"} \u043A\u043B\u044E\u0447${r.keys.length>1?"\u0438":""}: ${A(r.keys,", ")}`;case"\
invalid_key":return`\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0432 ${r.origin}`;case"i\
nvalid_union":return"\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435";case"\
invalid_element":return`\u041D\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0432 ${r.
origin}`;default:return"\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435"}}};
function mb(){return{localeError:bI()}}var $I=()=>{let e={string:{unit:"znakov",verb:"ma\u0165"},file:{unit:"bajtov",verb:"ma\u0165"},array:{unit:"prvkov",verb:"\
ma\u0165"},set:{unit:"prvkov",verb:"ma\u0165"},map:{unit:"polo\u017Eiek",verb:"ma\u0165"}};function t(r){return e[r]??null}
let n={regex:"regul\xE1rny v\xFDraz",email:"e-mailov\xE1 adresa",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"\
UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"d\xE1tum a \u010Das \
vo form\xE1te ISO",date:"d\xE1tum vo form\xE1te ISO",time:"\u010Das vo form\xE1te ISO",duration:"doba trvania ISO",ipv4:"\
IPv4 adresa",ipv6:"IPv6 adresa",mac:"MAC adresa",cidrv4:"rozsah IPv4",cidrv6:"rozsah IPv6",base64:"re\u0165azec zak\xF3dovan\xFD vo\
 form\xE1te base64",base64url:"re\u0165azec zak\xF3dovan\xFD vo form\xE1te base64url",json_string:"re\u0165azec vo form\xE1te JS\
ON",e164:"\u010D\xEDslo E.164",credit_card:"\u010D\xEDslo kreditnej karty",currency_code:"k\xF3d meny",iban:"IBAN",jwt:"\
JWT",template_literal:"vstup"},i={nan:"NaN",number:"\u010D\xEDslo",string:"re\u0165azec",function:"funkcia",array:"pole"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(
r.expected)?`Neplatn\xFD vstup: o\u010Dak\xE1van\xE9 instanceof ${r.expected}, obdr\u017Ean\xE9 ${s}`:`Neplatn\xFD vstup: o\
\u010Dak\xE1van\xE9 ${o}, obdr\u017Ean\xE9 ${s}`}case"invalid_value":return r.values.length===1?`Neplatn\xFD vstup: o\u010Dak\xE1va\
n\xE9 ${J(r.values[0])}`:`Neplatn\xFD vstup: o\u010Dak\xE1van\xE1 jedna z hodn\xF4t ${A(r.values,"|")}`;case"too_big":{let o=r.
inclusive?"<=":"<",a=t(r.origin);return a?`Hodnota je pr\xEDli\u0161 ve\u013Ek\xE1: ${r.origin??"hodnota"} mus\xED ma\u0165 ${o}${r.
maximum.toString()} ${a.unit??"prvkov"}`:`Hodnota je pr\xEDli\u0161 ve\u013Ek\xE1: ${r.origin??"hodnota"} mus\xED by\u0165 ${o}${r.
maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`Hodnota je pr\xEDli\u0161 mal\xE1: ${r.
origin??"hodnota"} mus\xED ma\u0165 ${o}${r.minimum.toString()} ${a.unit??"prvkov"}`:`Hodnota je pr\xEDli\u0161 mal\xE1: ${r.
origin??"hodnota"} mus\xED by\u0165 ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts\
_with"?`Neplatn\xFD re\u0165azec: mus\xED za\u010D\xEDna\u0165 na "${o.prefix}"`:o.format==="ends_with"?`Neplatn\xFD re\u0165aze\
c: mus\xED kon\u010Di\u0165 na "${o.suffix}"`:o.format==="includes"?`Neplatn\xFD re\u0165azec: mus\xED obsahova\u0165 "${o.
includes}"`:o.format==="regex"?`Neplatn\xFD re\u0165azec: mus\xED zodpoveda\u0165 vzoru ${o.pattern}`:`Neplatn\xFD form\xE1t ${n[o.
format]??r.format}`}case"not_multiple_of":return`Neplatn\xE9 \u010D\xEDslo: mus\xED by\u0165 n\xE1sobkom ${r.divisor}`;case"\
unrecognized_keys":return`Nezn\xE1me kl\xFA\u010De: ${A(r.keys,", ")}`;case"invalid_key":return`Neplatn\xFD kl\xFA\u010D v ${r.
origin}`;case"invalid_union":return"Neplatn\xFD vstup";case"invalid_element":return`Neplatn\xE1 hodnota v ${r.origin}`;default:
return"Neplatn\xFD vstup"}}};function pb(){return{localeError:$I()}}var SI=()=>{let e={string:{unit:"znakov",verb:"imeti"},file:{unit:"bajtov",verb:"imeti"},array:{unit:"elementov",verb:"i\
meti"},set:{unit:"elementov",verb:"imeti"},map:{unit:"elementov",verb:"imeti"}};function t(r){return e[r]??null}let n={regex:"\
vnos",email:"e-po\u0161tni naslov",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"\
GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datum in \u010Das",date:"ISO datum",time:"\
ISO \u010Das",duration:"ISO trajanje",ipv4:"IPv4 naslov",ipv6:"IPv6 naslov",mac:"MAC naslov",cidrv4:"obseg IPv4",cidrv6:"\
obseg IPv6",base64:"base64 kodiran niz",base64url:"base64url kodiran niz",json_string:"JSON niz",e164:"E.164 \u0161tevilka",
credit_card:"\u0161tevilka kreditne kartice",currency_code:"koda valute",iban:"IBAN",jwt:"JWT",template_literal:"vnos"},
i={nan:"NaN",number:"\u0161tevilo",array:"tabela"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.
expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Neveljaven vnos: pri\u010Dakovano instanceof ${r.expected}\
, prejeto ${s}`:`Neveljaven vnos: pri\u010Dakovano ${o}, prejeto ${s}`}case"invalid_value":return r.values.length===1?`N\
eveljaven vnos: pri\u010Dakovano ${J(r.values[0])}`:`Neveljavna mo\u017Enost: pri\u010Dakovano eno izmed ${A(r.values,"|")}`;case"\
too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`Preveliko: pri\u010Dakovano, da bo ${r.origin??"vrednost"} \
imelo ${o}${r.maximum.toString()} ${a.unit??"elementov"}`:`Preveliko: pri\u010Dakovano, da bo ${r.origin??"vrednost"} ${o}${r.
maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`Premajhno: pri\u010Dakovano, da bo ${r.
origin} imelo ${o}${r.minimum.toString()} ${a.unit}`:`Premajhno: pri\u010Dakovano, da bo ${r.origin} ${o}${r.minimum.toString()}`}case"\
invalid_format":{let o=r;return o.format==="starts_with"?`Neveljaven niz: mora se za\u010Deti z "${o.prefix}"`:o.format===
"ends_with"?`Neveljaven niz: mora se kon\u010Dati z "${o.suffix}"`:o.format==="includes"?`Neveljaven niz: mora vsebovati\
 "${o.includes}"`:o.format==="regex"?`Neveljaven niz: mora ustrezati vzorcu ${o.pattern}`:`Neveljaven ${n[o.format]??r.format}`}case"\
not_multiple_of":return`Neveljavno \u0161tevilo: mora biti ve\u010Dkratnik ${r.divisor}`;case"unrecognized_keys":return`\
Neprepoznan${r.keys.length>1?"i klju\u010Di":" klju\u010D"}: ${A(r.keys,", ")}`;case"invalid_key":return`Neveljaven klju\
\u010D v ${r.origin}`;case"invalid_union":return"Neveljaven vnos";case"invalid_element":return`Neveljavna vrednost v ${r.
origin}`;default:return"Neveljaven vnos"}}};function fb(){return{localeError:SI()}}var zI=()=>{let e={string:{unit:"tecken",verb:"att ha"},file:{unit:"bytes",verb:"att ha"},array:{unit:"objekt",verb:"att\
 inneh\xE5lla"},set:{unit:"objekt",verb:"att inneh\xE5lla"},map:{unit:"objekt",verb:"att inneh\xE5lla"}};function t(r){return e[r]??
null}let n={regex:"regulj\xE4rt uttryck",email:"e-postadress",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"\
UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO-datum oc\
h tid",date:"ISO-datum",time:"ISO-tid",duration:"ISO-varaktighet",ipv4:"IPv4-adress",ipv6:"IPv6-adress",mac:"MAC-adress",
cidrv4:"IPv4-spektrum",cidrv6:"IPv6-spektrum",base64:"base64-kodad str\xE4ng",base64url:"base64url-kodad str\xE4ng",json_string:"\
JSON-str\xE4ng",e164:"E.164-nummer",credit_card:"kreditkortsnummer",currency_code:"valutakod",iban:"IBAN",jwt:"JWT",template_literal:"\
mall-literal"},i={nan:"NaN",number:"antal",array:"lista"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Ogiltig inmatning: f\xF6rv\xE4ntat instanceof ${r.expected}\
, fick ${s}`:`Ogiltig inmatning: f\xF6rv\xE4ntat ${o}, fick ${s}`}case"invalid_value":return r.values.length===1?`Ogilti\
g inmatning: f\xF6rv\xE4ntat ${J(r.values[0])}`:`Ogiltigt val: f\xF6rv\xE4ntade en av ${A(r.values,"|")}`;case"too_big":{
let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`F\xF6r stor(t): f\xF6rv\xE4ntade ${r.origin??"v\xE4rdet"} att ha ${o}${r.
maximum.toString()} ${a.unit??"element"}`:`F\xF6r stor(t): f\xF6rv\xE4ntat ${r.origin??"v\xE4rdet"} att ha ${o}${r.maximum.
toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`F\xF6r lite(t): f\xF6rv\xE4ntade ${r.origin??
"v\xE4rdet"} att ha ${o}${r.minimum.toString()} ${a.unit}`:`F\xF6r lite(t): f\xF6rv\xE4ntade ${r.origin??"v\xE4rdet"} at\
t ha ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Ogiltig str\xE4ng: m\xE5ste b\
\xF6rja med "${o.prefix}"`:o.format==="ends_with"?`Ogiltig str\xE4ng: m\xE5ste sluta med "${o.suffix}"`:o.format==="incl\
udes"?`Ogiltig str\xE4ng: m\xE5ste inneh\xE5lla "${o.includes}"`:o.format==="regex"?`Ogiltig str\xE4ng: m\xE5ste matcha m\xF6nstr\
et "${o.pattern}"`:`Ogiltig(t) ${n[o.format]??r.format}`}case"not_multiple_of":return`Ogiltigt tal: m\xE5ste vara en multip\
el av ${r.divisor}`;case"unrecognized_keys":return`${r.keys.length>1?"Ok\xE4nda nycklar":"Ok\xE4nd nyckel"}: ${A(r.keys,
", ")}`;case"invalid_key":return`Ogiltig nyckel i ${r.origin??"v\xE4rdet"}`;case"invalid_union":return"Ogiltig input";case"\
invalid_element":return`Ogiltigt v\xE4rde i ${r.origin??"v\xE4rdet"}`;default:return"Ogiltig input"}}};function hb(){return{
localeError:zI()}}var wI=()=>{let e={string:{unit:"\u0B8E\u0BB4\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BB3\u0BCD",verb:"\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\
\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD"},file:{unit:"\u0BAA\u0BC8\u0B9F\u0BCD\u0B9F\u0BC1\u0B95\u0BB3\u0BCD",
verb:"\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD"},
array:{unit:"\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD",verb:"\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD"},
set:{unit:"\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD",verb:"\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD"},
map:{unit:"\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD",verb:"\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD"}};
function t(r){return e[r]??null}let n={regex:"\u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1",email:"\u0BAE\u0BBF\u0BA9\u0BCD\u0BA9\u0B9E\u0BCD\u0B9A\u0BB2\u0BCD \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF",
url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",
ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO \u0BA4\u0BC7\u0BA4\u0BBF \u0BA8\u0BC7\u0BB0\u0BAE\u0BCD",date:"ISO \u0BA4\u0BC7\u0BA4\
\u0BBF",time:"ISO \u0BA8\u0BC7\u0BB0\u0BAE\u0BCD",duration:"ISO \u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC1",ipv4:"IPv4 \
\u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF",ipv6:"IPv6 \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF",mac:"MAC \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF",
cidrv4:"IPv4 \u0BB5\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1",cidrv6:"IPv6 \u0BB5\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1",base64:"base64-enc\
oded \u0B9A\u0BB0\u0BAE\u0BCD",base64url:"base64url-encoded \u0B9A\u0BB0\u0BAE\u0BCD",json_string:"JSON \u0B9A\u0BB0\u0BAE\u0BCD",
e164:"E.164 \u0B8E\u0BA3\u0BCD",credit_card:"\u0B95\u0B9F\u0BA9\u0BCD \u0B85\u0B9F\u0BCD\u0B9F\u0BC8 \u0B8E\u0BA3\u0BCD",
currency_code:"\u0BA8\u0BBE\u0BA3\u0BAF\u0B95\u0BCD \u0B95\u0BC1\u0BB1\u0BBF\u0BAF\u0BC0\u0B9F\u0BC1",iban:"IBAN",jwt:"J\
WT",template_literal:"input"},i={nan:"NaN",number:"\u0B8E\u0BA3\u0BCD",array:"\u0B85\u0BA3\u0BBF",null:"\u0BB5\u0BC6\u0BB1\u0BC1\u0BAE\u0BC8"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(
r.expected)?`\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 instanceof ${r.
expected}, \u0BAA\u0BC6\u0BB1\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${s}`:`\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1\
 ${o}, \u0BAA\u0BC6\u0BB1\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${s}`}case"invalid_value":return r.values.length===
1?`\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${J(
r.values[0])}`:`\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0BB5\u0BBF\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0BAE\u0BCD: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${A(
r.values,"|")} \u0B87\u0BB2\u0BCD \u0B92\u0BA9\u0BCD\u0BB1\u0BC1`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);
return a?`\u0BAE\u0BBF\u0B95 \u0BAA\u0BC6\u0BB0\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${r.
origin??"\u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1"} ${o}${r.maximum.toString()} ${a.unit??"\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD"}\
 \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`:`\u0BAE\u0BBF\u0B95 \u0BAA\u0BC6\u0BB0\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\
\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${r.origin??"\u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1"}\
 ${o}${r.maximum.toString()} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`}case"\
too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\u0BAE\u0BBF\u0B95\u0B9A\u0BCD \u0B9A\u0BBF\u0BB1\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${r.
origin} ${o}${r.minimum.toString()} ${a.unit} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`:
`\u0BAE\u0BBF\u0B95\u0B9A\u0BCD \u0B9A\u0BBF\u0BB1\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${r.
origin} ${o}${r.minimum.toString()} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`}case"\
invalid_format":{let o=r;return o.format==="starts_with"?`\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: "${o.
prefix}" \u0B87\u0BB2\u0BCD \u0BA4\u0BCA\u0B9F\u0B99\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`:o.format===
"ends_with"?`\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: "${o.suffix}" \u0B87\u0BB2\u0BCD \u0BAE\u0BC1\u0B9F\u0BBF\u0BB5\u0B9F\u0BC8\u0BAF \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`:
o.format==="includes"?`\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: "${o.includes}" \u0B90 \u0B89\u0BB3\u0BCD\u0BB3\u0B9F\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`:
o.format==="regex"?`\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: ${o.pattern} \u0BAE\u0BC1\u0BB1\u0BC8\u0BAA\u0BBE\u0B9F\u0BCD\u0B9F\u0BC1\u0B9F\u0BA9\u0BCD \u0BAA\u0BCA\u0BB0\u0BC1\u0BA8\u0BCD\u0BA4 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`:
`\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 ${n[o.format]??r.format}`}case"not_multiple_of":return`\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B8E\u0BA3\u0BCD: ${r.
divisor} \u0B87\u0BA9\u0BCD \u0BAA\u0BB2\u0BAE\u0BBE\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;case"\
unrecognized_keys":return`\u0B85\u0B9F\u0BC8\u0BAF\u0BBE\u0BB3\u0BAE\u0BCD \u0BA4\u0BC6\u0BB0\u0BBF\u0BAF\u0BBE\u0BA4 \u0BB5\u0BBF\u0B9A\u0BC8${r.
keys.length>1?"\u0B95\u0BB3\u0BCD":""}: ${A(r.keys,", ")}`;case"invalid_key":return`${r.origin} \u0B87\u0BB2\u0BCD \u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0BB5\u0BBF\u0B9A\u0BC8`;case"\
invalid_union":return"\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1";case"invalid_element":return`${r.
origin} \u0B87\u0BB2\u0BCD \u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1`;default:return"\u0BA4\u0BB5\u0BB1\
\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1"}}};function gb(){return{localeError:wI()}}var kI=()=>{let e={string:{unit:"\u0430\u043B\u043E\u043C\u0430\u0442",verb:"\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434"},
file:{unit:"\u0431\u0430\u0439\u0442",verb:"\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434"},array:{unit:"\
\u0443\u043D\u0441\u0443\u0440",verb:"\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434"},set:{unit:"\u0443\u043D\u0441\u0443\u0440",
verb:"\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434"},map:{unit:"\u0441\u0430\u0431\u0442",verb:"\u0434\u043E\u0448\u0442\u0430 \u0431\
\u043E\u0448\u0430\u0434"}};function t(r){return e[r]??null}let n={regex:"\u0432\u0443\u0440\u0443\u0434",email:"\u0441\u0443\u0440\u043E\u0493\u0430\u0438\
 email",url:"URL",emoji:"\u044D\u043C\u043E\u04B7\u0438",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"\
GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\u0441\u0430\u043D\u0430\u0432\u0443 \u0432\u0430\u049B\u0442\u0438 ISO",
date:"\u0441\u0430\u043D\u0430\u0438 ISO",time:"\u0432\u0430\u049B\u0442\u0438 ISO",duration:"\u0434\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0438 ISO",
ipv4:"\u0441\u0443\u0440\u043E\u0493\u0430\u0438 IPv4",ipv6:"\u0441\u0443\u0440\u043E\u0493\u0430\u0438 IPv6",mac:"\u0441\u0443\u0440\u043E\u0493\
\u0430\u0438 MAC",cidrv4:"\u043C\u0430\u04B3\u0434\u0443\u0434\u0430\u0438 IPv4",cidrv6:"\u043C\u0430\u04B3\u0434\u0443\u0434\u0430\u0438 IPv6",
base64:"\u0441\u0430\u0442\u0440\u0438 \u0434\u0430\u0440 \u0444\u043E\u0440\u043C\u0430\u0442\u0438 base64",base64url:"\
\u0441\u0430\u0442\u0440\u0438 \u0434\u0430\u0440 \u0444\u043E\u0440\u043C\u0430\u0442\u0438 base64url",json_string:"\u0441\u0430\u0442\
\u0440\u0438 JSON",e164:"\u0440\u0430\u049B\u0430\u043C\u0438 E.164",credit_card:"\u0440\u0430\u049B\u0430\u043C\u0438 \u043A\u043E\u0440\u0442\u0438 \u043A\u0440\u0435\u0434\u0438\u0442\u04E3",
currency_code:"\u0440\u0430\u043C\u0437\u0438 \u0430\u0441\u044A\u043E\u0440",iban:"IBAN",jwt:"JWT",template_literal:"\u0432\u0443\
\u0440\u0443\u0434"},i={nan:"NaN",number:"\u0440\u0430\u049B\u0430\u043C",string:"\u0441\u0430\u0442\u0440",array:"\u043C\u0430\u0441\u0441\u0438\
\u0432",object:"\u043E\u0431\u044A\u0435\u043A\u0442",date:"\u0441\u0430\u043D\u0430"};return r=>{switch(r.code){case"in\
valid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return`\u0412\u0443\u0440\u0443\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: ${o}\
 \u0438\u043D\u0442\u0438\u0437\u043E\u0440 \u043C\u0435\u0440\u0430\u0444\u0442, ${s} \u0433\u0438\u0440\u0438\u0444\u0442\u0430 \u0448\u0443\u0434`}case"\
invalid_value":return r.values.length===1?`\u0412\u0443\u0440\u0443\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: ${J(
r.values[0])} \u0438\u043D\u0442\u0438\u0437\u043E\u0440 \u043C\u0435\u0440\u0430\u0444\u0442`:`\u0418\u043D\u0442\u0438\u0445\u043E\u0431\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u044F\u043A\u0435 \u0430\
\u0437 ${A(r.values,"|")} \u0438\u043D\u0442\u0438\u0437\u043E\u0440 \u043C\u0435\u0440\u0430\u0444\u0442`;case"too_big":{
let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u0425\u0435\u043B\u0435 \u043A\u0430\u043B\u043E\u043D: ${r.origin??
"\u049B\u0438\u043C\u0430\u0442"} \u0431\u043E\u044F\u0434 ${o}${r.maximum.toString()} ${a.unit} ${a.verb}`:`\u0425\u0435\u043B\u0435 \u043A\u0430\u043B\u043E\u043D:\
 ${r.origin??"\u049B\u0438\u043C\u0430\u0442"} \u0431\u043E\u044F\u0434 ${o}${r.maximum.toString()} \u0431\u043E\u0448\u0430\u0434`}case"\
too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\u0425\u0435\u043B\u0435 \u0445\u0443\u0440\u0434: ${r.origin}\
 \u0431\u043E\u044F\u0434 ${o}${r.minimum.toString()} ${a.unit} ${a.verb}`:`\u0425\u0435\u043B\u0435 \u0445\u0443\u0440\u0434: ${r.
origin} \u0431\u043E\u044F\u0434 ${o}${r.minimum.toString()} \u0431\u043E\u0448\u0430\u0434`}case"invalid_format":{let o=r;
return o.format==="starts_with"?`\u0421\u0430\u0442\u0440\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 \u0431\u043E "${o.
prefix}" \u043E\u0493\u043E\u0437 \u0448\u0430\u0432\u0430\u0434`:o.format==="ends_with"?`\u0421\u0430\u0442\u0440\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 \u0431\u043E "${o.
suffix}" \u0430\u043D\u04B7\u043E\u043C \u0451\u0431\u0430\u0434`:o.format==="includes"?`\u0421\u0430\u0442\u0440\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 "${o.
includes}"-\u0440\u043E \u0434\u0430\u0440 \u0431\u0430\u0440 \u0433\u0438\u0440\u0430\u0434`:o.format==="regex"?`\u0421\u0430\u0442\u0440\u0438 \
\u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 \u0431\u0430 \u043D\u0430\u043C\u0443\u043D\u0430\u0438 ${o.
pattern} \u043C\u0443\u0432\u043E\u0444\u0438\u049B\u0430\u0442 \u043A\u0443\u043D\u0430\u0434`:`${n[o.format]??r.format}\
-\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442`}case"not_multiple_of":return`\u0420\u0430\u049B\u0430\u043C\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 \u0431\u0430 ${r.
divisor} \u0431\u0435 \u0431\u0430\u049B\u0438\u044F \u0442\u0430\u049B\u0441\u0438\u043C \u0448\u0430\u0432\u0430\u0434`;case"\
unrecognized_keys":return`\u041A\u0430\u043B\u0438\u0434${r.keys.length>1?"\u04B3\u043E\u0438":"\u0438"} \u043D\u043E\u043C\u0430\u044A\u043B\u0443\u043C: ${A(
r.keys,", ")}`;case"invalid_key":return`\u041A\u0430\u043B\u0438\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442 \u0434\u0430\u0440 ${r.
origin}`;case"invalid_union":return r.options&&Array.isArray(r.options)&&r.options.length>0?`\u049A\u0438\u043C\u0430\u0442\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442\u0438 \u0434\u0438\u0441\u043A\u0440\u0438\u043C\u0438\u043D\u0430\
\u0442\u043E\u0440: ${r.options.map(a=>`'${a}'`).join(" | ")} \u0438\u043D\u0442\u0438\u0437\u043E\u0440 \u043C\u0435\u0440\u0430\u0444\u0442`:
"\u0412\u0443\u0440\u0443\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442";case"invalid_element":return`\u049A\u0438\u043C\
\u0430\u0442\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442 \u0434\u0430\u0440 ${r.origin}`;default:return"\u0412\u0443\u0440\u0443\u0434\
\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442"}}};function vb(){return{localeError:kI()}}var II=()=>{let e={string:{unit:"\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23",verb:"\u0E04\u0E27\u0E23\u0E21\u0E35"},
file:{unit:"\u0E44\u0E1A\u0E15\u0E4C",verb:"\u0E04\u0E27\u0E23\u0E21\u0E35"},array:{unit:"\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23",
verb:"\u0E04\u0E27\u0E23\u0E21\u0E35"},set:{unit:"\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23",verb:"\u0E04\u0E27\u0E23\u0E21\u0E35"},
map:{unit:"\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23",verb:"\u0E04\u0E27\u0E23\u0E21\u0E35"}};function t(r){return e[r]??null}
let n={regex:"\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E49\u0E2D\u0E19",email:"\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E2D\u0E35\u0E40\u0E21\u0E25",
url:"URL",emoji:"\u0E2D\u0E34\u0E42\u0E21\u0E08\u0E34",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"\
GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E40\u0E27\u0E25\u0E32\u0E41\u0E1A\u0E1A ISO",
date:"\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E41\u0E1A\u0E1A ISO",time:"\u0E40\u0E27\u0E25\u0E32\u0E41\u0E1A\u0E1A ISO",
duration:"\u0E0A\u0E48\u0E27\u0E07\u0E40\u0E27\u0E25\u0E32\u0E41\u0E1A\u0E1A ISO",ipv4:"\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48 IPv4",
ipv6:"\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48 IPv6",mac:"\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48 MAC",cidrv4:"\u0E0A\u0E48\u0E27\u0E07\
 IP \u0E41\u0E1A\u0E1A IPv4",cidrv6:"\u0E0A\u0E48\u0E27\u0E07 IP \u0E41\u0E1A\u0E1A IPv6",base64:"\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E1A\u0E1A Base64",
base64url:"\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E1A\u0E1A Base64 \u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A URL",
json_string:"\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E1A\u0E1A JSON",e164:"\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28 (E.164)",
credit_card:"\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E25\u0E02\u0E1A\u0E31\u0E15\u0E23\u0E40\u0E04\u0E23\u0E14\u0E34\u0E15",currency_code:"\
\u0E23\u0E2B\u0E31\u0E2A\u0E2A\u0E01\u0E38\u0E25\u0E40\u0E07\u0E34\u0E19",iban:"IBAN",jwt:"\u0E42\u0E17\u0E40\u0E04\u0E19 JWT",
template_literal:"\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E49\u0E2D\u0E19"},i={nan:"NaN",number:"\
\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02",array:"\u0E2D\u0E32\u0E23\u0E4C\u0E40\u0E23\u0E22\u0E4C (Array)",null:"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E04\u0E48\u0E32 (n\
ull)"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.
test(r.expected)?`\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19 instanceof ${r.
expected} \u0E41\u0E15\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A ${s}`:`\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19 ${o}\
 \u0E41\u0E15\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A ${s}`}case"invalid_value":return r.values.length===1?`\u0E04\u0E48\u0E32\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\
\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19 ${J(r.values[0])}`:`\u0E15\u0E31\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E43\u0E19 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19":"\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32",
a=t(r.origin);return a?`\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14: ${r.origin??"\u0E04\u0E48\u0E32"} \u0E04\u0E27\u0E23\u0E21\u0E35${o}\
 ${r.maximum.toString()} ${a.unit??"\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23"}`:`\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14: ${r.
origin??"\u0E04\u0E48\u0E32"} \u0E04\u0E27\u0E23\u0E21\u0E35${o} ${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?
"\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22":"\u0E21\u0E32\u0E01\u0E01\u0E27\u0E48\u0E32",a=t(r.origin);return a?
`\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32\u0E01\u0E33\u0E2B\u0E19\u0E14: ${r.origin} \u0E04\u0E27\u0E23\u0E21\u0E35${o}\
 ${r.minimum.toString()} ${a.unit}`:`\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32\u0E01\u0E33\u0E2B\u0E19\u0E14: ${r.
origin} \u0E04\u0E27\u0E23\u0E21\u0E35${o} ${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="sta\
rts_with"?`\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E02\u0E36\u0E49\u0E19\u0E15\u0E49\u0E19\u0E14\u0E49\u0E27\u0E22 "${o.
prefix}"`:o.format==="ends_with"?`\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E25\u0E07\u0E17\u0E49\u0E32\u0E22\u0E14\u0E49\u0E27\u0E22 "${o.
suffix}"`:o.format==="includes"?`\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35 "${o.
includes}" \u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21`:o.format==="regex"?`\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\
\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E15\u0E49\u0E2D\u0E07\u0E15\u0E23\u0E07\u0E01\u0E31\u0E1A\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E17\u0E35\u0E48\u0E01\u0E33\u0E2B\u0E19\u0E14 ${o.
pattern}`:`\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: ${n[o.format]??
r.format}`}case"not_multiple_of":return`\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E15\u0E49\u0E2D\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E08\u0E33\u0E19\u0E27\u0E19\u0E17\u0E35\u0E48\u0E2B\u0E32\u0E23\u0E14\u0E49\u0E27\u0E22 ${r.
divisor} \u0E44\u0E14\u0E49\u0E25\u0E07\u0E15\u0E31\u0E27`;case"unrecognized_keys":return`\u0E1E\u0E1A\u0E04\u0E35\u0E22\u0E4C\u0E17\u0E35\u0E48\u0E44\u0E21\u0E48\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01: ${A(
r.keys,", ")}`;case"invalid_key":return`\u0E04\u0E35\u0E22\u0E4C\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E43\u0E19 ${r.
origin}`;case"invalid_union":return"\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E44\u0E21\u0E48\u0E15\u0E23\u0E07\u0E01\u0E31\u0E1A\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E22\u0E39\u0E40\u0E19\u0E35\u0E22\u0E19\u0E17\u0E35\u0E48\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E44\u0E27\u0E49";case"\
invalid_element":return`\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E43\u0E19 ${r.
origin}`;default:return"\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07"}}};
function yb(){return{localeError:II()}}var RI=()=>{let e={string:{unit:"simwol",verb:"bolmaly"},file:{unit:"ba\xFDt",verb:"bolmaly"},array:{unit:"elementler",verb:"\
bolmaly"},set:{unit:"elementler",verb:"bolmaly"},map:{unit:"elementler",verb:"bolmaly"}};function t(r){return e[r]??null}
let n={regex:"giri\u015F",email:"e-po\xE7ta salgysy",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",
nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO sene we wagt",date:"\
ISO sene",time:"ISO wagt",duration:"ISO wagt aralygy",ipv4:"IPv4 salgysy",ipv6:"IPv6 salgysy",mac:"MAC salgysy",cidrv4:"\
IPv4 aralygy",cidrv6:"IPv6 aralygy",base64:"base64 bilen \u015Fifrlenen setir",base64url:"base64url bilen \u015Fifrlenen seti\
r",json_string:"JSON setiri",e164:"E.164 nomeri",credit_card:"kredit kartyny\u0148 nomeri",currency_code:"wal\xFDuta kody",
iban:"IBAN",jwt:"JWT",template_literal:"\u015Fablon"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.
expected]??r.expected,a=H(r.input),s=i[a]??a;return`N\xE4dogry baha: gara\u015Fylan ${o} \xFDerine ${s} alyndy`}case"inv\
alid_value":return r.values.length===1?`N\xE4dogry baha: ${J(r.values[0])} bolmaly`:`N\xE4dogry sa\xFDlaw: a\u015Fakdakylardan biri\
 bolmaly: ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`Has uly: gara\u015Fyl\xFDan ${r.
origin??"baha"} ${o} ${r.maximum.toString()} ${a.unit??"element"}`:`Has uly: gara\u015Fyl\xFDan ${r.origin??"baha"} ${o}\
 ${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`Has ki\xE7i: gara\u015Fyl\xFDan ${r.
origin} ${o} ${r.minimum.toString()} ${a.unit}`:`Has ki\xE7i: gara\u015Fyl\xFDan ${r.origin} ${o} ${r.minimum.toString()}`}case"\
invalid_format":{let o=r;return o.format==="starts_with"?`N\xE4dogry setir: "${o.prefix}" bilen ba\u015Flamaly`:o.format===
"ends_with"?`N\xE4dogry setir: "${o.suffix}" bilen gutarmaly`:o.format==="includes"?`N\xE4dogry setir: "${o.includes}" s\
aklamaly`:o.format==="regex"?`N\xE4dogry setir: ${o.pattern} nusga la\xFDyk bolmaly`:`N\xE4dogry ${n[o.format]??r.format}`}case"\
not_multiple_of":return`N\xE4dogry san: ${r.divisor} bilen galyndysyz b\xF6l\xFCnmeli`;case"unrecognized_keys":return`Ta\
nalma\xFDan a\xE7ar${r.keys.length>1?"lar":""}: ${A(r.keys,", ")}`;case"invalid_key":return`${r.origin} i\xE7inde n\xE4dogry a\
\xE7ar`;case"invalid_union":return"N\xE4dogry baha";case"invalid_element":return`${r.origin} i\xE7inde n\xE4dogry baha`;default:
return"N\xE4dogry baha"}}};function _b(){return{localeError:RI()}}var PI=()=>{let e={string:{unit:"karakter",verb:"olmal\u0131"},file:{unit:"bayt",verb:"olmal\u0131"},array:{unit:"\xF6\u011Fe",
verb:"olmal\u0131"},set:{unit:"\xF6\u011Fe",verb:"olmal\u0131"},map:{unit:"\xF6\u011Fe",verb:"olmal\u0131"}};function t(r){
return e[r]??null}let n={regex:"girdi",email:"e-posta adresi",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"\
UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO tarih ve\
 saat",date:"ISO tarih",time:"ISO saat",duration:"ISO s\xFCre",ipv4:"IPv4 adresi",ipv6:"IPv6 adresi",mac:"MAC adresi",cidrv4:"\
IPv4 aral\u0131\u011F\u0131",cidrv6:"IPv6 aral\u0131\u011F\u0131",base64:"base64 ile \u015Fifrelenmi\u015F metin",base64url:"\
base64url ile \u015Fifrelenmi\u015F metin",json_string:"JSON dizesi",e164:"E.164 say\u0131s\u0131",credit_card:"kredi ka\
rt\u0131 numaras\u0131",currency_code:"para birimi kodu",iban:"IBAN",jwt:"JWT",template_literal:"\u015Eablon dizesi"},i={
nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.
test(r.expected)?`Ge\xE7ersiz de\u011Fer: beklenen instanceof ${r.expected}, al\u0131nan ${s}`:`Ge\xE7ersiz de\u011Fer: beklenen\
 ${o}, al\u0131nan ${s}`}case"invalid_value":return r.values.length===1?`Ge\xE7ersiz de\u011Fer: beklenen ${J(r.values[0])}`:
`Ge\xE7ersiz se\xE7enek: a\u015Fa\u011F\u0131dakilerden biri olmal\u0131: ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?
"<=":"<",a=t(r.origin);return a?`\xC7ok b\xFCy\xFCk: beklenen ${r.origin??"de\u011Fer"} ${o}${r.maximum.toString()} ${a.
unit??"\xF6\u011Fe"}`:`\xC7ok b\xFCy\xFCk: beklenen ${r.origin??"de\u011Fer"} ${o}${r.maximum.toString()}`}case"too_smal\
l":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\xC7ok k\xFC\xE7\xFCk: beklenen ${r.origin} ${o}${r.minimum.toString()}\
 ${a.unit}`:`\xC7ok k\xFC\xE7\xFCk: beklenen ${r.origin} ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.
format==="starts_with"?`Ge\xE7ersiz metin: "${o.prefix}" ile ba\u015Flamal\u0131`:o.format==="ends_with"?`Ge\xE7ersiz metin\
: "${o.suffix}" ile bitmeli`:o.format==="includes"?`Ge\xE7ersiz metin: "${o.includes}" i\xE7ermeli`:o.format==="regex"?`\
Ge\xE7ersiz metin: ${o.pattern} desenine uymal\u0131`:`Ge\xE7ersiz ${n[o.format]??r.format}`}case"not_multiple_of":return`\
Ge\xE7ersiz say\u0131: ${r.divisor} ile tam b\xF6l\xFCnebilmeli`;case"unrecognized_keys":return`Tan\u0131nmayan anahtar${r.
keys.length>1?"lar":""}: ${A(r.keys,", ")}`;case"invalid_key":return`${r.origin} i\xE7inde ge\xE7ersiz anahtar`;case"inv\
alid_union":return"Ge\xE7ersiz de\u011Fer";case"invalid_element":return`${r.origin} i\xE7inde ge\xE7ersiz de\u011Fer`;default:
return"Ge\xE7ersiz de\u011Fer"}}};function bb(){return{localeError:PI()}}var EI=()=>{let e={string:{unit:"\u0441\u0438\u043C\u0432\u043E\u043B\u0456\u0432",verb:"\u043C\u0430\u0442\u0438\u043C\u0435"},
file:{unit:"\u0431\u0430\u0439\u0442\u0456\u0432",verb:"\u043C\u0430\u0442\u0438\u043C\u0435"},array:{unit:"\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432",
verb:"\u043C\u0430\u0442\u0438\u043C\u0435"},set:{unit:"\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432",verb:"\u043C\u0430\
\u0442\u0438\u043C\u0435"},map:{unit:"\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432",verb:"\u043C\u0430\u0442\u0438\u043C\u0435"}};
function t(r){return e[r]??null}let n={regex:"\u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456",email:"\u0430\u0434\u0440\u0435\
\u0441\u0430 \u0435\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u043E\u0457 \u043F\u043E\u0448\u0442\u0438",url:"URL",
emoji:"\u0435\u043C\u043E\u0434\u0437\u0456",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"\
cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\u0434\u0430\u0442\u0430 \u0442\u0430 \u0447\u0430\u0441 ISO",
date:"\u0434\u0430\u0442\u0430 ISO",time:"\u0447\u0430\u0441 ISO",duration:"\u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C ISO",
ipv4:"\u0430\u0434\u0440\u0435\u0441\u0430 IPv4",ipv6:"\u0430\u0434\u0440\u0435\u0441\u0430 IPv6",mac:"\u0430\u0434\u0440\u0435\u0441\u0430 MAC",
cidrv4:"\u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D IPv4",cidrv6:"\u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D IPv6",
base64:"\u0440\u044F\u0434\u043E\u043A \u0443 \u043A\u043E\u0434\u0443\u0432\u0430\u043D\u043D\u0456 base64",base64url:"\
\u0440\u044F\u0434\u043E\u043A \u0443 \u043A\u043E\u0434\u0443\u0432\u0430\u043D\u043D\u0456 base64url",json_string:"\u0440\u044F\u0434\
\u043E\u043A JSON",e164:"\u043D\u043E\u043C\u0435\u0440 E.164",credit_card:"\u043D\u043E\u043C\u0435\u0440 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0457 \u043A\u0430\u0440\u0442\u043A\u0438",
currency_code:"\u043A\u043E\u0434 \u0432\u0430\u043B\u044E\u0442\u0438",iban:"IBAN",jwt:"JWT",template_literal:"\u0432\u0445\u0456\u0434\u043D\u0456 \u0434\
\u0430\u043D\u0456"},i={nan:"NaN",number:"\u0447\u0438\u0441\u043B\u043E",array:"\u043C\u0430\u0441\u0438\u0432"};return r=>{
switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?
`\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F instanceof ${r.
expected}, \u043E\u0442\u0440\u0438\u043C\u0430\u043D\u043E ${s}`:`\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F ${o}\
, \u043E\u0442\u0440\u0438\u043C\u0430\u043D\u043E ${s}`}case"invalid_value":return r.values.length===1?`\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\
\u0434\u043D\u0456 \u0434\u0430\u043D\u0456: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F ${J(r.values[0])}`:
`\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430 \u043E\u043F\u0446\u0456\u044F: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F \u043E\u0434\u043D\u0435 \u0437 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u0432\u0435\u043B\u0438\u043A\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${r.
origin??"\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F"} ${a.verb} ${o}${r.maximum.toString()} ${a.unit??"\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432"}`:
`\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u0432\u0435\u043B\u0438\u043A\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${r.
origin??"\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F"} \u0431\u0443\u0434\u0435 ${o}${r.maximum.toString()}`}case"t\
oo_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u043C\u0430\u043B\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${r.
origin} ${a.verb} ${o}${r.minimum.toString()} ${a.unit}`:`\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u043C\u0430\u043B\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${r.
origin} \u0431\u0443\u0434\u0435 ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_wi\
th"?`\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u043F\u043E\u0447\u0438\u043D\u0430\u0442\u0438\u0441\u044F \u0437 "${o.
prefix}"`:o.format==="ends_with"?`\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u0437\u0430\u043A\u0456\u043D\u0447\u0443\u0432\u0430\u0442\u0438\u0441\u044F \u043D\u0430 "${o.
suffix}"`:o.format==="includes"?`\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u043C\u0456\u0441\u0442\u0438\u0442\u0438 "${o.
includes}"`:o.format==="regex"?`\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u0430\u0442\u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${o.
pattern}`:`\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 ${n[o.format]??r.format}`}case"not_m\
ultiple_of":return`\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0435 \u0447\u0438\u0441\u043B\u043E: \u043F\u043E\u0432\u0438\u043D\u043D\u043E \u0431\u0443\u0442\u0438 \u043A\u0440\u0430\u0442\u043D\u0438\u043C ${r.
divisor}`;case"unrecognized_keys":return`\u041D\u0435\u0440\u043E\u0437\u043F\u0456\u0437\u043D\u0430\u043D\u0438\u0439 \u043A\u043B\u044E\u0447${r.
keys.length>1?"\u0456":""}: ${A(r.keys,", ")}`;case"invalid_key":return`\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u043A\u043B\u044E\u0447 \u0443 ${r.
origin}`;case"invalid_union":return"\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456";case"\
invalid_element":return`\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0443 ${r.
origin}`;default:return"\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456"}}};
function lc(){return{localeError:EI()}}function $b(){return lc()}var TI=()=>{let e={string:{unit:"\u062D\u0631\u0648\u0641",verb:"\u06C1\u0648\u0646\u0627"},file:{unit:"\u0628\u0627\u0626\u0679\u0633",
verb:"\u06C1\u0648\u0646\u0627"},array:{unit:"\u0622\u0626\u0679\u0645\u0632",verb:"\u06C1\u0648\u0646\u0627"},set:{unit:"\
\u0622\u0626\u0679\u0645\u0632",verb:"\u06C1\u0648\u0646\u0627"},map:{unit:"\u0622\u0626\u0679\u0645\u0632",verb:"\u06C1\u0648\u0646\u0627"}};
function t(r){return e[r]??null}let n={regex:"\u0627\u0646 \u067E\u0679",email:"\u0627\u06CC \u0645\u06CC\u0644 \u0627\u06CC\u0688\u0631\u06CC\u0633",
url:"\u06CC\u0648 \u0622\u0631 \u0627\u06CC\u0644",emoji:"\u0627\u06CC\u0645\u0648\u062C\u06CC",uuid:"\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC",
uuidv4:"\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC \u0648\u06CC 4",uuidv6:"\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC \u0648\u06CC 6",
nanoid:"\u0646\u06CC\u0646\u0648 \u0622\u0626\u06CC \u0688\u06CC",guid:"\u062C\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC",
cuid:"\u0633\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC",cuid2:"\u0633\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC 2",
ulid:"\u06CC\u0648 \u0627\u06CC\u0644 \u0622\u0626\u06CC \u0688\u06CC",xid:"\u0627\u06CC\u06A9\u0633 \u0622\u0626\u06CC \u0688\u06CC",
ksuid:"\u06A9\u06D2 \u0627\u06CC\u0633 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC",datetime:"\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0688\u06CC\u0679 \u0679\u0627\u0626\u0645",
date:"\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u062A\u0627\u0631\u06CC\u062E",time:"\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0648\u0642\u062A",
duration:"\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0645\u062F\u062A",ipv4:"\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 4 \u0627\u06CC\u0688\u0631\u06CC\u0633",
ipv6:"\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 6 \u0627\u06CC\u0688\u0631\u06CC\u0633",mac:"\u0627\u06CC\u0645 \u0627\u06D2 \u0633\u06CC \u0627\u06CC\u0688\u0631\u06CC\u0633",
cidrv4:"\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 4 \u0631\u06CC\u0646\u062C",cidrv6:"\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 6 \u0631\u06CC\u0646\u062C",
base64:"\u0628\u06CC\u0633 64 \u0627\u0646 \u06A9\u0648\u0688\u0688 \u0633\u0679\u0631\u0646\u06AF",base64url:"\u0628\u06CC\u0633 64 \u06CC\u0648\
 \u0622\u0631 \u0627\u06CC\u0644 \u0627\u0646 \u06A9\u0648\u0688\u0688 \u0633\u0679\u0631\u0646\u06AF",json_string:"\u062C\u06D2 \u0627\
\u06CC\u0633 \u0627\u0648 \u0627\u06CC\u0646 \u0633\u0679\u0631\u0646\u06AF",e164:"\u0627\u06CC 164 \u0646\u0645\u0628\u0631",
credit_card:"\u06A9\u0631\u06CC\u0688\u0679 \u06A9\u0627\u0631\u0688 \u0646\u0645\u0628\u0631",currency_code:"\u06A9\u0631\u0646\u0633\u06CC \u06A9\u0648\u0688",
iban:"IBAN",jwt:"\u062C\u06D2 \u0688\u0628\u0644\u06CC\u0648 \u0679\u06CC",template_literal:"\u0627\u0646 \u067E\u0679"},
i={nan:"NaN",number:"\u0646\u0645\u0628\u0631",array:"\u0622\u0631\u06D2",null:"\u0646\u0644"};return r=>{switch(r.code){case"\
invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: instan\
ceof ${r.expected} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627\u060C ${s} \u0645\u0648\u0635\u0648\u0644 \u06C1\u0648\u0627`:
`\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: ${o} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627\u060C ${s} \u0645\u0648\u0635\u0648\u0644 \u06C1\
\u0648\u0627`}case"invalid_value":return r.values.length===1?`\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: ${J(r.values[0])}\
 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`:`\u063A\u0644\u0637 \u0622\u067E\u0634\u0646: ${A(r.values,"|")} \u0645\u06CC\u06BA\
 \u0633\u06D2 \u0627\u06CC\u06A9 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;case"too_big":{let o=r.inclusive?"<=":
"<",a=t(r.origin);return a?`\u0628\u06C1\u062A \u0628\u0691\u0627: ${r.origin??"\u0648\u06CC\u0644\u06CC\u0648"} \u06A9\u06D2 ${o}${r.
maximum.toString()} ${a.unit??"\u0639\u0646\u0627\u0635\u0631"} \u06C1\u0648\u0646\u06D2 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u06D2`:
`\u0628\u06C1\u062A \u0628\u0691\u0627: ${r.origin??"\u0648\u06CC\u0644\u06CC\u0648"} \u06A9\u0627 ${o}${r.maximum.toString()}\
 \u06C1\u0648\u0646\u0627 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`}case"too_small":{let o=r.inclusive?">=":">",
a=t(r.origin);return a?`\u0628\u06C1\u062A \u0686\u06BE\u0648\u0679\u0627: ${r.origin} \u06A9\u06D2 ${o}${r.minimum.toString()}\
 ${a.unit} \u06C1\u0648\u0646\u06D2 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u06D2`:`\u0628\u06C1\u062A \u0686\u06BE\u0648\u0679\u0627: ${r.
origin} \u06A9\u0627 ${o}${r.minimum.toString()} \u06C1\u0648\u0646\u0627 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`}case"\
invalid_format":{let o=r;return o.format==="starts_with"?`\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${o.prefix}\
" \u0633\u06D2 \u0634\u0631\u0648\u0639 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`:o.format==="ends_with"?
`\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${o.suffix}" \u067E\u0631 \u062E\u062A\u0645 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`:
o.format==="includes"?`\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${o.includes}" \u0634\u0627\u0645\u0644 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`:
o.format==="regex"?`\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: \u067E\u06CC\u0679\u0631\u0646 ${o.pattern} \u0633\u06D2 \u0645\u06CC\
\u0686 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`:`\u063A\u0644\u0637 ${n[o.format]??r.format}`}case"not_m\
ultiple_of":return`\u063A\u0644\u0637 \u0646\u0645\u0628\u0631: ${r.divisor} \u06A9\u0627 \u0645\u0636\u0627\u0639\u0641 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;case"\
unrecognized_keys":return`\u063A\u06CC\u0631 \u062A\u0633\u0644\u06CC\u0645 \u0634\u062F\u06C1 \u06A9\u06CC${r.keys.length>
1?"\u0632":""}: ${A(r.keys,"\u060C ")}`;case"invalid_key":return`${r.origin} \u0645\u06CC\u06BA \u063A\u0644\u0637 \u06A9\u06CC`;case"\
invalid_union":return"\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679";case"invalid_element":return`${r.origin} \u0645\u06CC\u06BA \u063A\u0644\u0637 \u0648\u06CC\u0644\
\u06CC\u0648`;default:return"\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679"}}};function Sb(){return{localeError:TI()}}var xI=()=>{let e={string:{unit:"belgi",verb:"bo\u2018lishi kerak"},file:{unit:"bayt",verb:"bo\u2018lishi kerak"},array:{
unit:"element",verb:"bo\u2018lishi kerak"},set:{unit:"element",verb:"bo\u2018lishi kerak"},map:{unit:"yozuv",verb:"bo\u2018li\
shi kerak"}};function t(r){return e[r]??null}let n={regex:"kirish",email:"elektron pochta manzili",url:"URL",emoji:"emoj\
i",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XI\
D",ksuid:"KSUID",datetime:"ISO sana va vaqti",date:"ISO sana",time:"ISO vaqt",duration:"ISO davomiylik",ipv4:"IPv4 manzi\
l",ipv6:"IPv6 manzil",mac:"MAC manzil",cidrv4:"IPv4 diapazon",cidrv6:"IPv6 diapazon",base64:"base64 kodlangan satr",base64url:"\
base64url kodlangan satr",json_string:"JSON satr",e164:"E.164 raqam",credit_card:"kredit karta raqami",currency_code:"va\
lyuta kodi",iban:"IBAN",jwt:"JWT",template_literal:"kirish"},i={nan:"NaN",number:"raqam",array:"massiv"};return r=>{switch(r.
code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Noto\u2018g\
\u2018ri kirish: kutilgan instanceof ${r.expected}, qabul qilingan ${s}`:`Noto\u2018g\u2018ri kirish: kutilgan ${o}, qab\
ul qilingan ${s}`}case"invalid_value":return r.values.length===1?`Noto\u2018g\u2018ri kirish: kutilgan ${J(r.values[0])}`:
`Noto\u2018g\u2018ri variant: quyidagilardan biri kutilgan ${A(r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",
a=t(r.origin);return a?`Juda katta: kutilgan ${r.origin??"qiymat"} ${o}${r.maximum.toString()} ${a.unit} ${a.verb}`:`Jud\
a katta: kutilgan ${r.origin??"qiymat"} ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);
return a?`Juda kichik: kutilgan ${r.origin} ${o}${r.minimum.toString()} ${a.unit} ${a.verb}`:`Juda kichik: kutilgan ${r.
origin} ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Noto\u2018g\u2018ri satr: "${o.
prefix}" bilan boshlanishi kerak`:o.format==="ends_with"?`Noto\u2018g\u2018ri satr: "${o.suffix}" bilan tugashi kerak`:o.
format==="includes"?`Noto\u2018g\u2018ri satr: "${o.includes}" ni o\u2018z ichiga olishi kerak`:o.format==="regex"?`Noto\
\u2018g\u2018ri satr: ${o.pattern} shabloniga mos kelishi kerak`:`Noto\u2018g\u2018ri ${n[o.format]??r.format}`}case"not\
_multiple_of":return`Noto\u2018g\u2018ri raqam: ${r.divisor} ning karralisi bo\u2018lishi kerak`;case"unrecognized_keys":
return`Noma\u2019lum kalit${r.keys.length>1?"lar":""}: ${A(r.keys,", ")}`;case"invalid_key":return`${r.origin} dagi kali\
t noto\u2018g\u2018ri`;case"invalid_union":return"Noto\u2018g\u2018ri kirish";case"invalid_element":return`${r.origin} d\
a noto\u2018g\u2018ri qiymat`;default:return"Noto\u2018g\u2018ri kirish"}}};function zb(){return{localeError:xI()}}var OI=()=>{let e={string:{unit:"k\xFD t\u1EF1",verb:"c\xF3"},file:{unit:"byte",verb:"c\xF3"},array:{unit:"ph\u1EA7n t\u1EED",
verb:"c\xF3"},set:{unit:"ph\u1EA7n t\u1EED",verb:"c\xF3"},map:{unit:"ph\u1EA7n t\u1EED",verb:"c\xF3"}};function t(r){return e[r]??
null}let n={regex:"\u0111\u1EA7u v\xE0o",email:"\u0111\u1ECBa ch\u1EC9 email",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"\
UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\
ng\xE0y gi\u1EDD ISO",date:"ng\xE0y ISO",time:"gi\u1EDD ISO",duration:"kho\u1EA3ng th\u1EDDi gian ISO",ipv4:"\u0111\u1ECBa ch\u1EC9 IPv\
4",ipv6:"\u0111\u1ECBa ch\u1EC9 IPv6",mac:"\u0111\u1ECBa ch\u1EC9 MAC",cidrv4:"d\u1EA3i IPv4",cidrv6:"d\u1EA3i IPv6",base64:"\
chu\u1ED7i m\xE3 h\xF3a base64",base64url:"chu\u1ED7i m\xE3 h\xF3a base64url",json_string:"chu\u1ED7i JSON",e164:"s\u1ED1 E.1\
64",credit_card:"s\u1ED1 th\u1EBB t\xEDn d\u1EE5ng",currency_code:"m\xE3 ti\u1EC1n t\u1EC7",iban:"IBAN",jwt:"JWT",template_literal:"\
\u0111\u1EA7u v\xE0o"},i={nan:"NaN",number:"s\u1ED1",array:"m\u1EA3ng"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.
expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i instanceof ${r.
expected}, nh\u1EADn \u0111\u01B0\u1EE3c ${s}`:`\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i ${o},\
 nh\u1EADn \u0111\u01B0\u1EE3c ${s}`}case"invalid_value":return r.values.length===1?`\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i ${J(
r.values[0])}`:`T\xF9y ch\u1ECDn kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i m\u1ED9t trong c\xE1c gi\xE1 tr\u1ECB ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`Qu\xE1 l\u1EDBn: mong \u0111\u1EE3i ${r.
origin??"gi\xE1 tr\u1ECB"} ${a.verb} ${o}${r.maximum.toString()} ${a.unit??"ph\u1EA7n t\u1EED"}`:`Qu\xE1 l\u1EDBn: mong \u0111\u1EE3i ${r.
origin??"gi\xE1 tr\u1ECB"} ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?
`Qu\xE1 nh\u1ECF: mong \u0111\u1EE3i ${r.origin} ${a.verb} ${o}${r.minimum.toString()} ${a.unit}`:`Qu\xE1 nh\u1ECF: mong \u0111\u1EE3i ${r.
origin} ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: \
ph\u1EA3i b\u1EAFt \u0111\u1EA7u b\u1EB1ng "${o.prefix}"`:o.format==="ends_with"?`Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i k\u1EBFt th\xFAc b\u1EB1ng\
 "${o.suffix}"`:o.format==="includes"?`Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i bao g\u1ED3m "${o.includes}"`:o.format===
"regex"?`Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i kh\u1EDBp v\u1EDBi m\u1EABu ${o.pattern}`:`${n[o.format]??r.format}\
 kh\xF4ng h\u1EE3p l\u1EC7`}case"not_multiple_of":return`S\u1ED1 kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i l\xE0 b\u1ED9i s\u1ED1 c\u1EE7a ${r.
divisor}`;case"unrecognized_keys":return`Kh\xF3a kh\xF4ng \u0111\u01B0\u1EE3c nh\u1EADn d\u1EA1ng: ${A(r.keys,", ")}`;case"\
invalid_key":return`Kh\xF3a kh\xF4ng h\u1EE3p l\u1EC7 trong ${r.origin}`;case"invalid_union":return"\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7";case"\
invalid_element":return`Gi\xE1 tr\u1ECB kh\xF4ng h\u1EE3p l\u1EC7 trong ${r.origin}`;default:return"\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7"}}};
function wb(){return{localeError:OI()}}var jI=()=>{let e={string:{unit:"\u5B57\u7B26",verb:"\u5305\u542B"},file:{unit:"\u5B57\u8282",verb:"\u5305\u542B"},array:{
unit:"\u9879",verb:"\u5305\u542B"},set:{unit:"\u9879",verb:"\u5305\u542B"},map:{unit:"\u9879",verb:"\u5305\u542B"}};function t(r){
return e[r]??null}let n={regex:"\u8F93\u5165",email:"\u7535\u5B50\u90AE\u4EF6",url:"URL",emoji:"\u8868\u60C5\u7B26\u53F7",
uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",
ksuid:"KSUID",datetime:"ISO\u65E5\u671F\u65F6\u95F4",date:"ISO\u65E5\u671F",time:"ISO\u65F6\u95F4",duration:"ISO\u65F6\u957F",
ipv4:"IPv4\u5730\u5740",ipv6:"IPv6\u5730\u5740",mac:"MAC\u5730\u5740",cidrv4:"IPv4\u7F51\u6BB5",cidrv6:"IPv6\u7F51\u6BB5",
base64:"base64\u7F16\u7801\u5B57\u7B26\u4E32",base64url:"base64url\u7F16\u7801\u5B57\u7B26\u4E32",json_string:"JSON\u5B57\u7B26\u4E32",
e164:"E.164\u53F7\u7801",credit_card:"\u4FE1\u7528\u5361\u53F7",currency_code:"\u8D27\u5E01\u4EE3\u7801",iban:"IBAN",jwt:"\
JWT",template_literal:"\u8F93\u5165"},i={nan:"NaN",number:"\u6570\u5B57",array:"\u6570\u7EC4",null:"\u7A7A\u503C(null)"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(
r.expected)?`\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B instanceof ${r.expected}\uFF0C\u5B9E\u9645\u63A5\u6536 ${s}`:`\u65E0\u6548\
\u8F93\u5165\uFF1A\u671F\u671B ${o}\uFF0C\u5B9E\u9645\u63A5\u6536 ${s}`}case"invalid_value":return r.values.length===1?`\
\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B ${J(r.values[0])}`:`\u65E0\u6548\u9009\u9879\uFF1A\u671F\u671B\u4EE5\u4E0B\u4E4B\u4E00 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u6570\u503C\u8FC7\u5927\uFF1A\u671F\u671B ${r.
origin??"\u503C"} ${o}${r.maximum.toString()} ${a.unit??"\u4E2A\u5143\u7D20"}`:`\u6570\u503C\u8FC7\u5927\uFF1A\u671F\u671B ${r.
origin??"\u503C"} ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`\u6570\u503C\u8FC7\u5C0F\uFF1A\
\u671F\u671B ${r.origin} ${o}${r.minimum.toString()} ${a.unit}`:`\u6570\u503C\u8FC7\u5C0F\uFF1A\u671F\u671B ${r.origin} ${o}${r.
minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u4EE5 "${o.
prefix}" \u5F00\u5934`:o.format==="ends_with"?`\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u4EE5 "${o.suffix}" \u7ED3\u5C3E`:
o.format==="includes"?`\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u5305\u542B "${o.includes}"`:o.format==="regex"?
`\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u6EE1\u8DB3\u6B63\u5219\u8868\u8FBE\u5F0F ${o.pattern}`:`\u65E0\u6548${n[o.
format]??r.format}`}case"not_multiple_of":return`\u65E0\u6548\u6570\u5B57\uFF1A\u5FC5\u987B\u662F ${r.divisor} \u7684\u500D\u6570`;case"\
unrecognized_keys":return`\u51FA\u73B0\u672A\u77E5\u7684\u952E(key): ${A(r.keys,", ")}`;case"invalid_key":return`${r.origin}\
 \u4E2D\u7684\u952E(key)\u65E0\u6548`;case"invalid_union":return"\u65E0\u6548\u8F93\u5165";case"invalid_element":return`${r.
origin} \u4E2D\u5305\u542B\u65E0\u6548\u503C(value)`;default:return"\u65E0\u6548\u8F93\u5165"}}};function kb(){return{localeError:jI()}}var NI=()=>{let e={string:{unit:"\u5B57\u5143",verb:"\u64C1\u6709"},file:{unit:"\u4F4D\u5143\u7D44",verb:"\u64C1\u6709"},
array:{unit:"\u9805\u76EE",verb:"\u64C1\u6709"},set:{unit:"\u9805\u76EE",verb:"\u64C1\u6709"},map:{unit:"\u9805\u76EE",verb:"\
\u64C1\u6709"}};function t(r){return e[r]??null}let n={regex:"\u8F38\u5165",email:"\u90F5\u4EF6\u5730\u5740",url:"URL",emoji:"\
emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"\
XID",ksuid:"KSUID",datetime:"ISO \u65E5\u671F\u6642\u9593",date:"ISO \u65E5\u671F",time:"ISO \u6642\u9593",duration:"ISO\
 \u671F\u9593",ipv4:"IPv4 \u4F4D\u5740",ipv6:"IPv6 \u4F4D\u5740",mac:"MAC \u4F4D\u5740",cidrv4:"IPv4 \u7BC4\u570D",cidrv6:"\
IPv6 \u7BC4\u570D",base64:"base64 \u7DE8\u78BC\u5B57\u4E32",base64url:"base64url \u7DE8\u78BC\u5B57\u4E32",json_string:"\
JSON \u5B57\u4E32",e164:"E.164 \u6578\u503C",credit_card:"\u4FE1\u7528\u5361\u865F",currency_code:"\u8CA8\u5E63\u4EE3\u78BC",
iban:"IBAN",jwt:"JWT",template_literal:"\u8F38\u5165"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.
expected]??r.expected,a=H(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA instanceof ${r.
expected}\uFF0C\u4F46\u6536\u5230 ${s}`:`\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA ${o}\uFF0C\u4F46\u6536\u5230 ${s}`}case"\
invalid_value":return r.values.length===1?`\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA ${J(r.values[0])}`:
`\u7121\u6548\u7684\u9078\u9805\uFF1A\u9810\u671F\u70BA\u4EE5\u4E0B\u5176\u4E2D\u4E4B\u4E00 ${A(r.values,"|")}`;case"too\
_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`\u6578\u503C\u904E\u5927\uFF1A\u9810\u671F ${r.origin??"\u503C"}\
 \u61C9\u70BA ${o}${r.maximum.toString()} ${a.unit??"\u500B\u5143\u7D20"}`:`\u6578\u503C\u904E\u5927\uFF1A\u9810\u671F ${r.
origin??"\u503C"} \u61C9\u70BA ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?
`\u6578\u503C\u904E\u5C0F\uFF1A\u9810\u671F ${r.origin} \u61C9\u70BA ${o}${r.minimum.toString()} ${a.unit}`:`\u6578\u503C\u904E\u5C0F\uFF1A\u9810\u671F ${r.
origin} \u61C9\u70BA ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\
\u9808\u4EE5 "${o.prefix}" \u958B\u982D`:o.format==="ends_with"?`\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u4EE5 "${o.
suffix}" \u7D50\u5C3E`:o.format==="includes"?`\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u5305\u542B "${o.includes}\
"`:o.format==="regex"?`\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u7B26\u5408\u683C\u5F0F ${o.pattern}`:`\u7121\u6548\u7684 ${n[o.
format]??r.format}`}case"not_multiple_of":return`\u7121\u6548\u7684\u6578\u5B57\uFF1A\u5FC5\u9808\u70BA ${r.divisor} \u7684\u500D\u6578`;case"\
unrecognized_keys":return`\u7121\u6CD5\u8B58\u5225\u7684\u9375\u503C${r.keys.length>1?"\u5011":""}\uFF1A${A(r.keys,"\u3001")}`;case"\
invalid_key":return`${r.origin} \u4E2D\u6709\u7121\u6548\u7684\u9375\u503C`;case"invalid_union":return"\u7121\u6548\u7684\u8F38\u5165\u503C";case"\
invalid_element":return`${r.origin} \u4E2D\u6709\u7121\u6548\u7684\u503C`;default:return"\u7121\u6548\u7684\u8F38\u5165\u503C"}}};
function Ib(){return{localeError:NI()}}var CI=()=>{let e={string:{unit:"\xE0mi",verb:"n\xED"},file:{unit:"bytes",verb:"n\xED"},array:{unit:"nkan",verb:"n\xED"},
set:{unit:"nkan",verb:"n\xED"},map:{unit:"nkan",verb:"n\xED"}};function t(r){return e[r]??null}let n={regex:"\u1EB9\u0300r\u1ECD \xECb\xE1w\u1ECDl\
\xE9",email:"\xE0d\xEDr\u1EB9\u0301s\xEC \xECm\u1EB9\u0301l\xEC",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"\
UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\xE0k\xF3k\xF2 ISO",
date:"\u1ECDj\u1ECD\u0301 ISO",time:"\xE0k\xF3k\xF2 ISO",duration:"\xE0k\xF3k\xF2 t\xF3 p\xE9 ISO",ipv4:"\xE0d\xEDr\u1EB9\u0301s\xEC IPv4",
ipv6:"\xE0d\xEDr\u1EB9\u0301s\xEC IPv6",mac:"\xE0d\xEDr\u1EB9\u0301s\xEC MAC",cidrv4:"\xE0gb\xE8gb\xE8 IPv4",cidrv6:"\xE0gb\
\xE8gb\xE8 IPv6",base64:"\u1ECD\u0300r\u1ECD\u0300 t\xED a k\u1ECD\u0301 n\xED base64",base64url:"\u1ECD\u0300r\u1ECD\u0300 base64url",
json_string:"\u1ECD\u0300r\u1ECD\u0300 JSON",e164:"n\u1ECD\u0301mb\xE0 E.164",credit_card:"n\u1ECDmba kaadi gbese",currency_code:"\
koodu ow\xF3",iban:"IBAN",jwt:"JWT",template_literal:"\u1EB9\u0300r\u1ECD \xECb\xE1w\u1ECDl\xE9"},i={nan:"NaN",number:"n\
\u1ECD\u0301mb\xE0",array:"akop\u1ECD"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=H(
r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e: a n\xED l\xE1ti fi instanceof ${r.
expected}, \xE0m\u1ECD\u0300 a r\xED ${s}`:`\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e: a n\xED l\xE1ti fi ${o}, \xE0m\u1ECD\u0300 a r\xED\
 ${s}`}case"invalid_value":return r.values.length===1?`\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e: a n\xED l\xE1ti fi ${J(
r.values[0])}`:`\xC0\u1E63\xE0y\xE0n a\u1E63\xEC\u1E63e: yan \u1ECD\u0300kan l\xE1ra ${A(r.values,"|")}`;case"too_big":{
let o=r.inclusive?"<=":"<",a=t(r.origin);return a?`T\xF3 p\u1ECD\u0300 j\xF9: a n\xED l\xE1ti j\u1EB9\u0301 p\xE9 ${r.origin??
"iye"} ${a.verb} ${o}${r.maximum} ${a.unit}`:`T\xF3 p\u1ECD\u0300 j\xF9: a n\xED l\xE1ti j\u1EB9\u0301 ${o}${r.maximum}`}case"\
too_small":{let o=r.inclusive?">=":">",a=t(r.origin);return a?`K\xE9r\xE9 ju: a n\xED l\xE1ti j\u1EB9\u0301 p\xE9 ${r.origin}\
 ${a.verb} ${o}${r.minimum} ${a.unit}`:`K\xE9r\xE9 ju: a n\xED l\xE1ti j\u1EB9\u0301 ${o}${r.minimum}`}case"invalid_form\
at":{let o=r;return o.format==="starts_with"?`\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 b\u1EB9\u0300r\u1EB9\u0300 p\u1EB9\u0300l\xFA "${o.
prefix}"`:o.format==="ends_with"?`\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 par\xED p\u1EB9\u0300l\xFA "${o.
suffix}"`:o.format==="includes"?`\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 n\xED "${o.includes}\
"`:o.format==="regex"?`\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 b\xE1 \xE0p\u1EB9\u1EB9r\u1EB9 mu ${o.
pattern}`:`A\u1E63\xEC\u1E63e: ${n[o.format]??r.format}`}case"not_multiple_of":return`N\u1ECD\u0301mb\xE0 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 j\u1EB9\u0301 \xE8y\xE0 p\xEDp\xED\
n ti ${r.divisor}`;case"unrecognized_keys":return`B\u1ECDt\xECn\xEC \xE0\xECm\u1ECD\u0300: ${A(r.keys,", ")}`;case"inval\
id_key":return`B\u1ECDt\xECn\xEC a\u1E63\xEC\u1E63e n\xEDn\xFA ${r.origin}`;case"invalid_union":return"\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e";case"\
invalid_element":return`Iye a\u1E63\xEC\u1E63e n\xEDn\xFA ${r.origin}`;default:return"\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e"}}};
function Rb(){return{localeError:CI()}}var Pb,wf=Symbol("ZodOutput"),kf=Symbol("ZodInput"),dc=class{constructor(){this._map=new WeakMap,this._idmap=new Map}add(t,...n){
let i=n[0];return this._map.set(t,i),i&&typeof i=="object"&&"id"in i&&this._idmap.set(i.id,t),this}clear(){return this._map=
new WeakMap,this._idmap=new Map,this}remove(t){let n=this._map.get(t);return n&&typeof n=="object"&&"id"in n&&this._idmap.
delete(n.id),this._map.delete(t),this}get(t){let n=t._zod.parent;if(n){let i={...this.get(n)??{}};delete i.id;let r={...i,
...this._map.get(t)};return Object.keys(r).length?r:void 0}return this._map.get(t)}has(t){return this._map.has(t)}};function mc(){
return new dc}(Pb=globalThis).__zod_globalRegistry??(Pb.__zod_globalRegistry=mc());var rt=globalThis.__zod_globalRegistry;var dt=Symbol.for("zod.compile.invalid"),Eb=Symbol.for("zod.compile.fallback"),Nt=class extends Error{constructor(t="z.c\
ompile does not support async refinements, transforms, or checks"){super(t),this.name="ZodCompileAsyncError"}},Ie=class extends Error{constructor(t,n=!0){
super(`z.compile does not support ${t}; this schema must use the runtime parser`),this.name="ZodCompileUnsupportedError",
this.islandable=n}};function DI(e,t){try{return fc(e,{assertOnly:!0})}catch{return t}}function Ef(e,t){try{let n=fc(e),i=pc(
e,n);return i._zod.bag.validator=DI(e,n),i}catch(n){if(t?.strict)throw n;return e}}function pc(e,t){if(ac(e))throw new Ie(
"a schema whose subtree contains a reference cycle");let n=je(e),i=e._zod.run,r=i.__originalRun??i,o=(a,s)=>{if(s?.async||
s?.direction==="backward"||s?.skipChecks||s?.[Eb]||s&&sc(s,a.value))return r(a,s);let c=t(a.value);return c!==dt?(a.value=
c,a):(s&&(s[Eb]=!0),r(a,s))};return o.__originalRun=r,n._zod.bag.fallbackRun=r,n._zod.bag.validator=t,n._zod.run=o,i.__originalRun||
MI(n,e,t),n}function MI(e,t,n){let i=e,r=t;if(typeof r.safeParse=="function"){let o=r.safeParse;i.safeParse=(a,s)=>{let c=n(
a);return c!==dt?{success:!0,data:c}:o(a,s)}}if(typeof r.parse=="function"){let o=r.parse;i.parse=(a,s)=>{let c=n(a);return c!==
dt?c:o(a,s)}}}function fc(e,t){let n=!0;try{n=ac(e)}catch{}if(n)throw new Ie("a schema whose subtree contains a referenc\
e cycle");let i={constants:new Map,constantCounter:0,varCounter:0,definite:!0},r=new Qr(["input"]),o=Ue(r,i,e,"input",!t?.
assertOnly);r.write(o===null?"return true;":`return ${o};`);let a=["INVALID",...i.constants.keys()],s=[dt,...i.constants.
values()],c=r.content.join(`
`),u=t?.debug?a.length>0?`// Constants: ${a.join(", ")}
${c}`:c:"",l=Function,d=`return (input) => {
${c}
}`,f;try{f=new l(...a,d)(...s)}catch(g){throw new Ie(`this schema (generated code failed to evaluate: ${g.message})`)}return t?.
debug&&(f.code=u),f.definite=i.definite,f}function ve(e,t){for(let[i,r]of e.constants)if(r===t)return i;let n=`c${e.constantCounter++}`;
return e.constants.set(n,t),n}function rn(e,t){return e.definite=!1,ve(e,t)}function fe(e){return`v${e.varCounter++}`}function qI(e,t){
let n=e._zod.run({value:t,issues:[]},{});if(n&&typeof n.then=="function")return dt;let i=n;return i.issues.length===0?i.
value:dt}function it(e,t,n,i,r=!0){let o=e.content.length,a=t.constants.size,s=t.constantCounter,c=t.varCounter;try{return Ue(
e,t,n,i,r)}catch(u){if(!(u instanceof Ie)||!u.islandable)throw u;if(e.content.length=o,t.constants.size>a){let l=Array.from(
t.constants.keys()).slice(a);for(let d of l)t.constants.delete(d)}return t.constantCounter=s,t.varCounter=c,UI(e,t,n,i)}}
function UI(e,t,n,i){t.definite=!1;let r=ve(t,n),o=ve(t,qI),a=fe(t);return e.write(`const ${a} = ${o}(${r}, ${i});`),e.write(
`if (${a} === INVALID) return INVALID;`),a}var LI=new Set(["max_size","min_size","size_equals","max_length","min_length",
"length_equals"]);function VI(e,t,n,i){let r=n._zod.def.checks;if(!r||r.length===0)return i;let o=i;for(let a of r){let s=a.
_zod.def;if(s.when&&!LI.has(s.check))throw new Ie('check with a custom "when" condition');switch(s.check){case"greater_t\
han":ZI(e,t,s,o);break;case"less_than":FI(e,t,s,o);break;case"multiple_of":JI(e,t,s,o);break;case"number_format":Cb(e,s,
o);break;case"min_length":{let c=gr(s.minimum,"min_length"),u=If(e,t,o,`${o}.length >= ${c} && ${o}.length < ${s.minimum*
2}`);e.write(`if (${u} < ${c}) return INVALID;`);break}case"max_length":{let c=gr(s.maximum,"max_length"),u=If(e,t,o,`${o}\
.length > ${c}`);e.write(`if (${u} > ${c}) return INVALID;`);break}case"length_equals":{let c=gr(s.length,"length_equals"),
u=If(e,t,o,`${o}.length >= ${c} && ${o}.length <= ${s.length*2}`);e.write(`if (${u} !== ${c}) return INVALID;`);break}case"\
min_size":e.write(`if (${o}.size < ${gr(s.minimum,"min_size")}) return INVALID;`);break;case"max_size":e.write(`if (${o}\
.size > ${gr(s.maximum,"max_size")}) return INVALID;`);break;case"size_equals":e.write(`if (${o}.size !== ${gr(s.size,"s\
ize_equals")}) return INVALID;`);break;case"string_format":o=Ab(e,t,s,o);break;case"custom":o=XI(e,t,a,o);break;case"big\
int_format":HI(e,s,o);break;case"mime_type":BI(e,t,s,o);break;case"property":GI(e,t,s,o);break;case"properties":KI(e,t,s,
o);break;case"overwrite":{let c=fe(t);WI(e,t,a,o,c),o=c;break}default:throw new Ie(`check type ${s.check}`)}}return o}function If(e,t,n,i){
let r=ve(t,Xr),o=fe(t);return e.write(`const ${o} = typeof ${n} === "string" && ${i} ? ${r}(${n}) : ${n}.length;`),o}function gr(e,t){
if(typeof e!="number"||!Number.isFinite(e))throw new Ie(`${t} bound of type ${typeof e}`);return`${e}`}function Nb(e,t){
if(typeof t=="bigint")return`${t}n`;if(typeof t=="number"){if(Number.isNaN(t))throw new Ie("comparison check with NaN bo\
und");return`${t}`}if(t instanceof Date){if(Number.isNaN(t.getTime()))throw new Ie("comparison check with Invalid Date b\
ound");return ve(e,t)}throw new Ie(`comparison check bound of type ${typeof t}`)}function ZI(e,t,n,i){let r=n.inclusive?
"<":"<=";e.write(`if (${i} ${r} ${Nb(t,n.value)}) return INVALID;`)}function FI(e,t,n,i){let r=n.inclusive?">":">=";e.write(
`if (${i} ${r} ${Nb(t,n.value)}) return INVALID;`)}function JI(e,t,n,i){if(typeof n.value=="bigint"){if(n.value===BigInt(
0))throw new Ie("multiple_of check with a zero divisor");e.write(`if (${i} % ${n.value}n !== 0n) return INVALID;`)}else{
let r=ve(t,yi);e.write(`if (${r}(${i}, ${gr(n.value,"multiple_of")}) !== 0) return INVALID;`)}}function Cb(e,t,n){let i=t.
format;switch(i){case"safeint":e.write(`if (!Number.isSafeInteger(${n})) return INVALID;`);break;case"int32":e.write(`if\
 (!Number.isInteger(${n}) || ${n} < -2147483648 || ${n} > 2147483647) return INVALID;`);break;case"uint32":e.write(`if (\
!Number.isInteger(${n}) || ${n} < 0 || ${n} > 4294967295) return INVALID;`);break;case"float32":e.write(`if (!Number.isF\
inite(${n}) || ${n} < -3.4028234663852886e38 || ${n} > 3.4028234663852886e38) return INVALID;`);break;case"float64":e.write(
`if (!Number.isFinite(${n})) return INVALID;`);break;default:throw new Ie(`number format ${i}`)}}function HI(e,t,n){let i=t.
format;if(i)switch(i){case"int64":e.write(`if (${n} < -9223372036854775808n || ${n} > 9223372036854775807n) return INVAL\
ID;`);break;case"uint64":e.write(`if (${n} < 0n || ${n} > 18446744073709551615n) return INVALID;`);break;default:throw new Ie(
`bigint format ${i}`)}}function BI(e,t,n,i){let r=n.mime;if(r&&r.length>0){let o=ve(t,new Set(r));e.write(`if (!${o}.has\
(${i}.type)) return INVALID;`)}}function KI(e,t,n,i){if(n.when)throw new Ie('check with a custom "when" condition');e.write(
`if (${i} == null) return INVALID;`);let r=n.shape;for(let o of Reflect.ownKeys(r)){let a=typeof o=="symbol"?ve(t,o):ut(
o),s=fe(t);e.write(`const ${s} = ${i}[${a}];`),it(e,t,r[o],s,!1)}}function GI(e,t,n,i){let r=`${i}[${JSON.stringify(n.property)}\
]`;Ue(e,t,n.schema,r)}function WI(e,t,n,i,r){let o=n._zod.def.tx;if(!o)throw new Ie("overwrite check without a transform\
 function");if(nn(o))throw new Nt("z.compile: async overwrite transforms are not supported");let a=ve(t,o);e.write(`cons\
t ${r} = ${a}(${i});`)}function Rf(){throw new vt}function Tf(e){this.issues.push(e)}function XI(e,t,n,i){let r=n._zod.def;
if(r.fn){if(nn(r.fn))throw new Nt("z.compile: async .refine() predicates are not supported");let o=rn(t,r.fn),a=ve(t,Rf),
s=fe(t);return e.write(`const ${s} = ${o}(${i});`),e.write(`if (${s} instanceof Promise) ${a}();`),e.write(`if (!${s}) r\
eturn INVALID;`),i}if(n._zod.check){if(nn(n._zod.check))throw new Nt("z.compile: async .superRefine() / check functions \
are not supported");let o=n._zod.check,s=rn(t,u=>{let l={value:u,issues:[],addIssue:Tf};return o(l)instanceof Promise&&Rf(),
l.issues.length===0?l.value:dt}),c=fe(t);return e.write(`const ${c} = ${s}(${i});`),e.write(`if (${c} === INVALID) retur\
n INVALID;`),c}throw new Ie("custom check without a predicate or check function")}var YI=new Set(["cidrv4","cuid","cuid2",
"date","datetime","duration","e164","email","emoji","ends_with","guid","includes","ipv4","ksuid","lowercase","mac","nano\
id","regex","starts_with","time","ulid","uppercase","uuid","xid"]);function Ab(e,t,n,i,r=!0){let o=n.format;if(o==="base\
64"){let u=ve(t,qi);return e.write(`if (!${u}(${i})) return INVALID;`),i}if(o==="base64url"){let u=ve(t,Bs);return e.write(
`if (!${u}(${i})) return INVALID;`),i}if(o==="jwt"){let u=ve(t,Ws),l=ve(t,n.alg??null);return e.write(`if (!${u}(${i}, ${l}\
)) return INVALID;`),i}if(o==="ipv6"){let u=ve(t,Mi);return e.write(`if (!${u}(${i})) return INVALID;`),i}if(o==="cidrv6"){
let u=ve(t,Js);return e.write(`if (!${u}(${i})) return INVALID;`),i}if(o==="credit_card"){let u=ve(t,Ks);return e.write(
`if (!${u}(${i})) return INVALID;`),i}if(o==="iban"){let u=ve(t,Gs);return e.write(`if (!${u}(${i})) return INVALID;`),i}
let a=n;if(o==="url"||o==="httpurl"||a.normalize||a.hostname!==void 0||a.protocol!==void 0){let u=ve(t,Vs),l=ve(t,n),d=fe(
t),f=fe(t);if(e.write(`const ${d} = ${i}.trim();`),e.write(`const ${f} = ${u}(${d}, ${l});`),e.write(`if (typeof ${f} ==\
= "number") return INVALID;`),a.hostname!==void 0){let y=ve(t,Zs);e.write(`if (!${y}(${f}, ${l}.hostname)) return INVALI\
D;`)}if(a.protocol!==void 0){let y=ve(t,Fs);e.write(`if (!${y}(${f}, ${l}.protocol)) return INVALID;`)}if(!r)return null;
let g=fe(t),h=a.normalize?`${f}.href`:`${ve(t,Di)}(${d})`;return e.write(`const ${g} = ${h};`),g}let s=n.fn;if(s){if(nn(
s))throw new Ie(`async string format ${o}`);let u=ve(t,s);return e.write(`if (!${u}(${i})) return INVALID;`),i}if(YI.has(
o)&&n.pattern){let u=ve(t,n.pattern);return e.write(`${u}.lastIndex = 0;`),e.write(`if (!${u}.test(${i})) return INVALID\
;`),i}let c=n.format;switch(c){case"regex":throw new Ie("regex format without a pattern");case"lowercase":e.write(`if (${i}\
 !== ${i}.toLowerCase()) return INVALID;`);break;case"uppercase":e.write(`if (${i} !== ${i}.toUpperCase()) return INVALI\
D;`);break;case"includes":e.write(`if (!${i}.includes(${ut(n.includes)})) return INVALID;`);break;case"starts_with":{let u=n.
prefix;e.write(`if (${i}.slice(0, ${u.length}) !== ${ut(u)}) return INVALID;`);break}case"ends_with":{let u=n.suffix;e.write(
`if (${i}.slice(-${u.length}) !== ${ut(u)}) return INVALID;`);break}default:throw new Ie(`string format ${c}`)}return i}
function Ue(e,t,n,i,r=!0){let o=n._zod.def,a=o.type;if(o.coerce)throw new Ie(`coercion (z.coerce.${a}())`);let s=r||!!o.
checks?.length,c;switch(a){case"string":c=QI(e,t,n,i,s);break;case"number":c=eR(e,n,i);break;case"boolean":c=tR(e,i);break;case"\
bigint":c=rR(e,n,i);break;case"symbol":c=nR(e,i);break;case"undefined":c=oR(e,i);break;case"null":c=iR(e,i);break;case"a\
ny":case"unknown":c=i;break;case"never":e.write("return INVALID;"),c=i;break;case"void":c=aR(e,i);break;case"nan":c=sR(e,
i);break;case"date":c=cR(e,i);break;case"object":c=uR(e,t,n,i,s);break;case"optional":c=lR(e,t,n,i,s);break;case"nullabl\
e":c=pR(e,t,n,i,s);break;case"array":c=fR(e,t,n,i,s);break;case"literal":c=hR(e,t,n,i);break;case"enum":c=gR(e,t,n,i);break;case"\
readonly":{let u=xb(e,t,n,i),l=fe(t);e.write(`const ${l} = Object.freeze(${u});`),c=l;break}case"success":xb(e,t,n,i),c=
"true";break;case"default":case"prefault":c=vR(e,t,n,i);break;case"nonoptional":c=yR(e,t,n,i);break;case"tuple":c=_R(e,t,
n,i);break;case"union":c=bR(e,t,n,i);break;case"intersection":c=zR(e,t,n,i);break;case"record":c=wR(e,t,n,i);break;case"\
map":c=IR(e,t,n,i);break;case"set":c=RR(e,t,n,i);break;case"file":c=PR(e,i);break;case"template_literal":c=ER(e,t,n,i);break;case"\
lazy":c=TR(e,t,n,i);break;case"pipe":c=xR(e,t,n,i);break;case"custom":c=OR(e,t,n,i);break;case"transform":c=CR(e,t,n,i);
break;case"catch":c=NR(e,t,n,i);break;default:throw new Ie(`schema type ${a}`)}return c===null?null:VI(e,t,n,c)}function QI(e,t,n,i,r=!0){
e.write(`if (typeof ${i} !== "string") return INVALID;`);let o=n._zod.def;return o.format===void 0?i:Ab(e,t,o,i,r)}function eR(e,t,n){
e.write(`if (typeof ${n} !== "number" || !Number.isFinite(${n})) return INVALID;`);let i=t._zod.def;return i.check==="nu\
mber_format"&&i.format&&Cb(e,{format:i.format},n),n}function tR(e,t){return e.write(`if (typeof ${t} !== "boolean") retu\
rn INVALID;`),t}function rR(e,t,n){e.write(`if (typeof ${n} !== "bigint") return INVALID;`);let i=t._zod.def;if(i.format)
switch(i.format){case"int64":e.write(`if (${n} < -9223372036854775808n || ${n} > 9223372036854775807n) return INVALID;`);
break;case"uint64":e.write(`if (${n} < 0n || ${n} > 18446744073709551615n) return INVALID;`);break}return n}function nR(e,t){
return e.write(`if (typeof ${t} !== "symbol") return INVALID;`),t}function oR(e,t){return e.write(`if (${t} !== undefine\
d) return INVALID;`),t}function iR(e,t){return e.write(`if (${t} !== null) return INVALID;`),t}function aR(e,t){return e.
write(`if (${t} !== undefined) return INVALID;`),t}function sR(e,t){return e.write(`if (typeof ${t} !== "number" || !Num\
ber.isNaN(${t})) return INVALID;`),t}function cR(e,t){return e.write(`if (!(${t} instanceof Date) || Number.isNaN(${t}.g\
etTime())) return INVALID;`),t}function uR(e,t,n,i,r=!0){let o=n._zod.def;e.write(`if (typeof ${i} !== "object" || ${i} \
=== null || Array.isArray(${i})) return INVALID;`);let a=o.shape,s=Object.keys(a),c=Object.getOwnPropertySymbols(a),u=c.
length?[...s,...c]:s,l=k=>typeof k=="symbol"?ve(t,k):ut(k),d=k=>typeof k=="symbol"?`[${l(k)}]`:ut(k),f=a;if(s.includes("\
__proto__"))throw new Ie('object shape key "__proto__"');let g=new Map;for(let k of u){let S=f[k],P=l(k),j=fe(t);if(e.write(
`const ${j} = ${i}[${P}];`),S._zod.optin!==void 0){let I=fe(t);e.write(`let ${I} = (() => {`),e.indented($=>{let R=it($,
t,S,j);$.write(`return ${R};`)}),e.write("})();"),S._zod.optout==="optional"?(e.write(`if (${I} === INVALID) {`),e.indented(
$=>{$.write(`if (${P} in ${i}) return INVALID;`),$.write(`${I} = undefined;`)}),e.write("}")):e.write(`if (${I} === INVA\
LID) return INVALID;`),g.set(k,I)}else{mR(S)&&e.write(`if (!(${P} in ${i})) return INVALID;`);let I=it(e,t,S,j,r);I!==null&&
g.set(k,I)}}let h=o.catchall,y="none";if(h){let k=h._zod.def.type;if(k==="never"){let S=s.map(P=>`k !== ${ut(P)}`).join(
" && ")||"true";e.write(`for (const k in ${i}) {`),e.indented(P=>{P.write(`if (${S}) return INVALID;`)}),e.write("}")}else
(k==="unknown"||k==="any")&&!h._zod.def.checks?.length?y="passthrough":y="schema"}let b=fe(t),v=u.some(k=>Tb(f[k])||Pf(f[k]));
if(!r){if(y==="schema"){let k=s.length>0?ve(t,new Set(s)):null;e.write(`for (const k in ${i}) {`),e.indented(S=>{S.write(
'if (k === "__proto__") continue;'),k&&S.write(`if (${k}.has(k)) continue;`);let P=fe(t);S.write(`const ${P} = ${i}[k];`),
it(S,t,h,P,!1)}),e.write("}")}return null}if(v){e.write(`const ${b} = {};`);for(let k of u){let S=l(k),P=g.get(k);Pf(f[k])?
e.write(`if (${S} in ${i}) ${b}[${S}] = ${P};`):Tb(f[k])?e.write(`if (${P} !== undefined || ${S} in ${i}) ${b}[${S}] = ${P}\
;`):e.write(`${b}[${S}] = ${P};`)}}else{let k=u.map(S=>`${d(S)}: ${g.get(S)}`).join(", ");e.write(`const ${b} = { ${k} }\
;`)}if(y!=="none"){let k=s.length>0?ve(t,new Set(s)):null;e.write(`for (const k in ${i}) {`),e.indented(S=>{if(S.write('\
if (k === "__proto__") continue;'),k&&S.write(`if (${k}.has(k)) continue;`),y==="passthrough")S.write(`${b}[k] = ${i}[k]\
;`);else{let P=fe(t);S.write(`const ${P} = ${i}[k];`);let j=it(S,t,h,P);S.write(`${b}[k] = ${j};`)}}),e.write("}")}return b}
function lR(e,t,n,i,r=!0){let o=n._zod.def;if(dR(n))return Ue(e,t,o.innerType,i,r);if(o.innerType._zod.optin==="defaulte\
d"){let s=fe(t),c=fe(t);return e.write(`let ${s};`),e.write(`if (${i} === undefined) {`),e.indented(u=>{u.write(`const ${c}\
 = (() => {`),u.indented(l=>{let d=Ue(l,t,o.innerType,i);l.write(`return ${d};`)}),u.write("})();"),u.write(`if (${c} !=\
= INVALID) ${s} = ${c};`)}),e.write("} else {"),e.indented(u=>{let l=Ue(u,t,o.innerType,i);u.write(`${s} = ${l};`)}),e.write(
"}"),s}let a=r?fe(t):null;return a&&e.write(`let ${a};`),e.write(`if (${i} !== undefined) {`),e.indented(s=>{let c=Ue(s,
t,o.innerType,i,r);a&&c!==null&&s.write(`${a} = ${c};`)}),e.write("}"),a}function dR(e){return e._zod.traits?.has("$ZodE\
xactOptional")===!0}function mR(e){return e._zod.optin===void 0&&tn(e)}function tn(e){if(e._zod.def.coerce)return!0;let t=e.
_zod.def;switch(t.type){case"any":case"unknown":case"undefined":case"void":case"default":case"prefault":case"transform":case"\
custom":case"lazy":return!0;case"string":case"number":case"boolean":case"bigint":case"symbol":case"null":case"never":case"\
nan":case"date":case"object":case"array":case"tuple":case"record":case"map":case"set":case"file":case"template_literal":
return!1;case"nonoptional":return t.innerType?tn(t.innerType):!1;case"literal":return!!t.values?.includes(void 0);case"e\
num":return!!e._zod.values?.has(void 0);case"optional":case"nullable":case"readonly":case"success":return t.innerType?tn(
t.innerType):!0;case"catch":return!0;case"union":return t.options?t.options.some(tn):!0;case"intersection":return!t.left||
!t.right?!0:tn(t.left)&&tn(t.right);case"pipe":return t.in?tn(t.in):!0;default:return!0}}function Pf(e){return e._zod.optin===
"optional"&&e._zod.optout==="optional"}function Tb(e){return(e._zod.optin!=="defaulted"||e._zod.optout==="optional")&&Wn(
e)}function Wn(e){let t=e._zod.def;switch(t.type){case"string":case"number":case"boolean":case"bigint":case"symbol":case"\
null":case"nan":case"date":case"object":case"array":case"tuple":case"record":case"map":case"set":case"file":case"templat\
e_literal":case"never":case"success":return!1;case"literal":return!!t.values?.includes(void 0);case"enum":return!!e._zod.
values?.has(void 0);case"optional":return!0;case"nullable":case"readonly":case"nonoptional":return t.innerType?Wn(t.innerType):
!0;case"union":return t.options?t.options.some(Wn):!0;case"intersection":return!t.left||!t.right||Wn(t.left)||Wn(t.right);case"\
pipe":return t.out?Wn(t.out):!0;default:return!0}}function pR(e,t,n,i,r=!0){let o=n._zod.def,a=r?fe(t):null;return a&&e.
write(`let ${a} = null;`),e.write(`if (${i} !== null) {`),e.indented(s=>{let c=Ue(s,t,o.innerType,i,r);a&&c!==null&&s.write(
`${a} = ${c};`)}),e.write("}"),a}function xf(e,t,n){for(let[i,r]of Un(t._zod.def.checks))e.write(`if (${n} > ${gr(i,r._zod.
def.check)}) return INVALID;`)}function fR(e,t,n,i,r=!0){let o=n._zod.def;e.write(`if (!Array.isArray(${i})) return INVA\
LID;`),xf(e,n,`${i}.length`);let a=r?fe(t):null,s=fe(t),c=fe(t);return a&&e.write(`const ${a} = new Array(${i}.length);`),
e.write(`for (let ${s} = 0; ${s} < ${i}.length; ${s}++) {`),e.indented(u=>{u.write(`const ${c} = ${i}[${s}];`);let l=it(
u,t,o.element,c,r);a&&l!==null&&u.write(`${a}[${s}] = ${l};`)}),e.write("}"),a}function hR(e,t,n,i){let o=n._zod.def.values;
if(o.length!==1){let s=ve(t,new Set(o));return e.write(`if (!${s}.has(${i})) return INVALID;`),i}let a=o[0];if(typeof a==
"number"&&Number.isNaN(a)){let s=ve(t,new Set(o));return e.write(`if (!${s}.has(${i})) return INVALID;`),i}if(typeof a==
"string")e.write(`if (${i} !== ${ut(a)}) return INVALID;`);else if(typeof a=="number"||typeof a=="boolean")e.write(`if (${i}\
 !== ${a}) return INVALID;`);else if(a===null)e.write(`if (${i} !== null) return INVALID;`);else if(a===void 0)e.write(`\
if (${i} !== undefined) return INVALID;`);else if(typeof a=="bigint")e.write(`if (${i} !== ${a}n) return INVALID;`);else
throw new Ie(`literal type ${typeof a}`);return i}function gR(e,t,n,i){let r=n._zod.values;if(!r)throw new Ie("enum sche\
ma without enumerated values");let o=ve(t,r);return e.write(`if (!${o}.has(${i})) return INVALID;`),i}function xb(e,t,n,i){
let r=n._zod.def;return Ue(e,t,r.innerType,i)}function vR(e,t,n,i){let r=n._zod.def,a=Object.getOwnPropertyDescriptor(n.
_zod.def,"defaultValue")?()=>n._zod.def.defaultValue:void 0;if(n._zod.def.type==="prefault"){if(!a)return Ue(e,t,r.innerType,
i);let c=ve(t,a),u=fe(t);return e.write(`let ${u} = ${i};`),e.write(`if (${i} === undefined) ${u} = ${c}();`),Ue(e,t,r.innerType,
u)}let s=fe(t);if(a){let c=ve(t,a),u=ve(t,_i);e.write(`let ${s};`),e.write(`if (${i} === undefined) {`),e.indented(l=>{l.
write(`${s} = ${u}(${c}());`)}),e.write("} else {"),e.indented(l=>{let d=Ue(l,t,r.innerType,i);l.write(`${s} = ${d} === \
undefined ? ${u}(${c}()) : ${d};`)}),e.write("}")}else e.write(`let ${s};`),e.write(`if (${i} !== undefined) {`),e.indented(
c=>{let u=Ue(c,t,r.innerType,i);c.write(`${s} = ${u};`)}),e.write("}");return s}function yR(e,t,n,i){let r=n._zod.def,o=Ue(
e,t,r.innerType,i),a=fe(t);return e.write(`const ${a} = ${o};`),e.write(`if (${a} === undefined) return INVALID;`),a}function _R(e,t,n,i){
let r=n._zod.def,o=r.items,a=r.rest;e.write(`if (!Array.isArray(${i})) return INVALID;`);let s=Ob(o,"optin"),c=Ob(o,"opt\
out");a?e.write(`if (${i}.length < ${s}) return INVALID;`):e.write(`if (${i}.length < ${s} || ${i}.length > ${o.length})\
 return INVALID;`);let u=fe(t);e.write(`const ${u} = [];`);for(let l=0;l<o.length;l++){let d=o[l];if(l>=c)e.write(`if (${u}\
.length === ${l}) {`),e.indented(f=>{f.write(`if (${l} < ${i}.length) {`),f.indented(g=>{let h=fe(t);g.write(`const ${h}\
 = ${i}[${l}];`);let y=it(g,t,d,h);g.write(`${u}[${l}] = ${y};`)}),f.write("} else {"),f.indented(g=>{if(Pf(d)){g.write(
`${u}.length = ${l};`);return}let h=fe(t),y=fe(t);g.write(`const ${h} = undefined;`),g.write(`const ${y} = (() => {`),g.
indented(b=>{let v=it(b,t,d,h);b.write(`return ${v};`)}),g.write("})();"),g.write(`if (${y} === INVALID || ${y} === unde\
fined) ${u}.length = ${l};`),g.write(`else ${u}[${l}] = ${y};`)}),f.write("}")}),e.write("}");else{let f=fe(t);e.write(`\
const ${f} = ${i}[${l}];`);let g=it(e,t,d,f);e.write(`${u}[${l}] = ${g};`)}}if(a){let l=fe(t),d=fe(t);e.write(`for (let ${l}\
 = ${o.length}; ${l} < ${i}.length; ${l}++) {`),e.indented(f=>{f.write(`const ${d} = ${i}[${l}];`);let g=it(f,t,a,d);f.write(
`${u}[${l}] = ${g};`)}),e.write("}")}return u}function Ob(e,t){for(let n=e.length-1;n>=0;n--)if(!(t==="optin"?e[n]._zod.
optin!==void 0:e[n]._zod.optout==="optional"))return n+1;return 0}function bR(e,t,n,i){let r=n._zod.def,o=r.options;if(r.
discriminator)return $R(e,t,r,i);if(r.inclusive===!1)throw new Ie("exclusive unions (z.xor)");if(o.length===0)return e.write(
"return INVALID;"),i;if(o.length===1)return Ue(e,t,o[0],i);if(o.every(c=>c._zod.def.type==="literal"&&!c._zod.def.checks?.
length)){let c=new Set(o.flatMap(l=>l._zod.def.values)),u=ve(t,c);return e.write(`if (!${u}.has(${i})) return INVALID;`),
i}let s=fe(t);e.write(`let ${s};`);for(let c=0;c<o.length;c++){let u=o[c];c===0?e.write(`${s} = (() => {`):e.write(`if (${s}\
 === INVALID) ${s} = (() => {`),e.indented(l=>{let d=Ue(l,t,u,i);l.write(`return ${d};`)}),e.write("})();")}return e.write(
`if (${s} === INVALID) return INVALID;`),s}function $R(e,t,n,i){if(n.unionFallback)throw new Ie("discriminated union wit\
h unionFallback");if(n.options.length===0)return e.write("return INVALID;"),i;let r=fe(t),o=fe(t);e.write(`const ${r} = ${i}\
?.[${ut(n.discriminator)}];`),e.write(`let ${o};`);let a=!0,s=new Set;for(let c of n.options){let u=c._zod.propValues?.[n.
discriminator];if(!u||u.size===0)throw new Ie("discriminated union option without static discriminator values");for(let f of u){
if(s.has(f))throw new Ie(`duplicate discriminator value ${String(f)}`);s.add(f)}let l=Array.from(u,f=>SR(t,r,f)),d=a?"if":
"else if";e.write(`${d} (${l.join(" || ")}) {`),e.indented(f=>{let g=Ue(f,t,c,i);f.write(`${o} = ${g};`)}),e.write("}"),
a=!1}return e.write("else { return INVALID; }"),o}function SR(e,t,n){if(typeof n=="string")return`${t} === ${ut(n)}`;if(typeof n==
"number")return Number.isNaN(n)?`Number.isNaN(${t})`:`${t} === ${n}`;if(typeof n=="boolean")return`${t} === ${n}`;if(n===
null)return`${t} === null`;if(n===void 0)return`${t} === undefined`;if(typeof n=="bigint")return`${t} === ${n}n`;if(typeof n==
"symbol"){let i=ve(e,n);return`${t} === ${i}`}throw new Ie(`literal discriminator value ${String(n)}`)}function zR(e,t,n,i){
let r=n._zod.def;t.definite=!1;let o=it(e,t,r.left,i),a=it(e,t,r.right,i),s=ve(t,Bn),c=fe(t);return e.write(`const ${c} \
= ${s}(${o}, ${a});`),e.write(`if (!${c}.valid) return INVALID;`),`${c}.data`}function wR(e,t,n,i){let r=n._zod.def,o=ve(
t,Rt);e.write(`if (!${o}(${i})) return INVALID;`);let a=fe(t),s=fe(t),c=fe(t);e.write(`const ${a} = {};`);let u=r,l=u.partial?
void 0:r.keyType._zod.values;if(l){let g=[];for(let y of l){if(!(typeof y=="string"||typeof y=="number"||typeof y=="symb\
ol"))throw new Ie(`record key value ${String(y)}`);let b=typeof y=="number"?y.toString():y;if(b==="__proto__")throw new Ie(
'record key "__proto__"');g.push(b);let v=ve(t,y),k=Ue(e,t,r.keyType,v),S=fe(t);e.write(`const ${S} = ${i}[${kR(t,b)}];`);
let P=it(e,t,r.valueType,S);e.write(`${a}[${k}] = ${P};`)}let h=ve(t,new Set(g));return e.write(`for (const ${s} in ${i}\
) {`),e.indented(y=>{y.write(`if (${h}.has(${s})) continue;`),u.mode==="loose"?y.write(`if (${s} !== "__proto__") ${a}[${s}\
] = ${i}[${s}];`):y.write("return INVALID;")}),e.write("}"),a}let d=r.keyType._zod.def;if(!(d.type==="string"&&d.format===
void 0&&!d.coerce&&(d.checks?.length??0)===0)){let g=r.mode==="loose",h=fc(r.keyType);h.definite===!1&&(t.definite=!1);let y=ve(
t,h),b=ve(t,Yt),v=fe(t);return jb(e,t,i,s,k=>{k.write(`let ${v} = ${y}(${s});`),k.write(`if (${v} === INVALID && typeof ${s}\
 === "string" && ${b}.test(${s})) ${v} = ${y}(Number(${s}));`),g?k.write(`if (${v} === INVALID) { ${a}[${s}] = ${i}[${s}\
]; continue; }`):k.write(`if (${v} === INVALID) return INVALID;`),k.write(`if (${v} === "__proto__") continue;`);let S=fe(
t);k.write(`const ${S} = ${i}[${s}];`);let P=it(k,t,r.valueType,S);k.write(`${a}[${v}] = ${P};`)}),a}return jb(e,t,i,s,g=>{
g.write(`const ${c} = ${i}[${s}];`);let h=it(g,t,r.valueType,c);g.write(`${a}[${s}] = ${h};`)},"return INVALID;"),a}function jb(e,t,n,i,r,o){
let a=ve(t,Object.prototype.propertyIsEnumerable),s=fe(t),c=fe(t),u=fe(t);e.write(`const ${s} = Object.getOwnPropertySym\
bols(${n});`),e.write(`const ${c} = Object.getOwnPropertyNames(${n});`),e.write(`for (let ${u} = 0; ${u} < ${c}.length; ${u}\
++) {`),e.indented(l=>{l.write(`const ${i} = ${c}[${u}];`),l.write(`if (${i} === "__proto__" || !${a}.call(${n}, ${i})) \
continue;`),r(l)}),e.write("}"),e.write(`for (let ${u} = 0; ${u} < ${s}.length; ${u}++) {`),e.indented(l=>{l.write(`cons\
t ${i} = ${s}[${u}];`),l.write(`if (!${a}.call(${n}, ${i})) continue;`),o?l.write(o):r(l)}),e.write("}")}function kR(e,t){
return typeof t=="string"?ut(t):ve(e,t)}function IR(e,t,n,i){let r=n._zod.def;e.write(`if (!(${i} instanceof Map)) retur\
n INVALID;`),xf(e,n,`${i}.size`);let o=fe(t),a=fe(t),s=fe(t);return e.write(`const ${o} = new Map();`),e.write(`for (con\
st [${a}, ${s}] of ${i}) {`),e.indented(c=>{let u=Ue(c,t,r.keyType,a),l=Ue(c,t,r.valueType,s);c.write(`${o}.set(${u}, ${l}\
);`)}),e.write("}"),o}function RR(e,t,n,i){let r=n._zod.def;e.write(`if (!(${i} instanceof Set)) return INVALID;`),xf(e,
n,`${i}.size`);let o=fe(t),a=fe(t);return e.write(`const ${o} = new Set();`),e.write(`for (const ${a} of ${i}) {`),e.indented(
s=>{let c=Ue(s,t,r.valueType,a);s.write(`${o}.add(${c});`)}),e.write("}"),o}function PR(e,t){return e.write(`if (!(${t} \
instanceof File)) return INVALID;`),t}function ER(e,t,n,i){e.write(`if (typeof ${i} !== "string") return INVALID;`);let r=n.
_zod.pattern;if(r){let o=ve(t,r);e.write(`${o}.lastIndex = 0;`),e.write(`if (!${o}.test(${i})) return INVALID;`)}return i}
function TR(e,t,n,i){let r=n._zod.def,o=rn(t,r.getter),a=ve(t,{parser:null});e.write(`if (!${a}.parser) {`),e.indented(c=>{
c.write(`const inner = ${o}();`),c.write(`${a}.parser = function(input) {`),c.indented(u=>{u.write("const result = inner\
._zod.run({ value: input, issues: [] }, {});"),u.write("return result.issues.length === 0 ? result.value : INVALID;")}),
c.write("};")}),e.write("}");let s=fe(t);return e.write(`const ${s} = ${a}.parser(${i});`),e.write(`if (${s} === INVALID\
) return INVALID;`),s}function xR(e,t,n,i){let r=n._zod.def,o=Ue(e,t,r.in,i);if(r.transform){if(nn(r.transform))throw new Nt(
"z.compile: async transforms in pipes are not supported");let a=r.transform,c=rn(t,l=>{let d={value:l,issues:[],addIssue:Tf},
f=a(l,d);return f instanceof Promise?dt:d.issues.length===0?f:dt}),u=fe(t);return e.write(`const ${u} = ${c}(${o});`),e.
write(`if (${u} === INVALID) return INVALID;`),Ue(e,t,r.out,u)}else return Ue(e,t,r.out,o)}function nn(e){return typeof e==
"function"&&(e.constructor.name==="AsyncFunction"||e[Symbol.toStringTag]==="AsyncFunction")}function OR(e,t,n,i){let r=n.
_zod.def;if(r.fn){if(nn(r.fn))throw new Nt("z.compile: async custom predicates are not supported");let o=rn(t,r.fn),a=ve(
t,Rf),s=fe(t);e.write(`const ${s} = ${o}(${i});`),e.write(`if (${s} instanceof Promise) ${a}();`),e.write(`if (!${s}) re\
turn INVALID;`)}else throw new Ie("custom schema without a predicate function");return i}function jR(e,t,n){let i=e._zod.
run({value:n,issues:[]},{});if(i&&typeof i.then=="function")return dt;let r=i;return r.issues.length===0?r.value:t()}function NR(e,t,n,i){
let r=n._zod.def;if(!r.catchValue[_s])throw new Ie("catch with a callback (only a constant catch value compiles)",!1);let o=fe(
t);e.write(`let ${o} = (() => {`),e.indented(u=>{let l=it(u,t,r.innerType,i);u.write(`return ${l};`)}),e.write("})();");
let a=ve(t,r.innerType),s=rn(t,r.catchValue),c=ve(t,jR);return e.write(`if (${o} === INVALID) {`),e.indented(u=>{u.write(
`${o} = ${c}(${a}, ${s}, ${i});`),u.write(`if (${o} === INVALID) return INVALID;`)}),e.write("}"),o}function CR(e,t,n,i){
let r=n._zod.def;if(r.transform){if(nn(r.transform))throw new Nt("z.compile: async transforms are not supported");let o=r.
transform,s=rn(t,u=>{let l={value:u,issues:[],addIssue:Tf},d=o(u,l);return d instanceof Promise?dt:l.issues.length===0?d:
dt}),c=fe(t);return e.write(`const ${c} = ${s}(${i});`),e.write(`if (${c} === INVALID) return INVALID;`),c}return i}function hc(e){return e.checks&&(e.checks=[...e.checks]),e}function Of(e,t){return new e(hc({type:"string",...X(t)}))}function jf(e,t){
return new e(hc({type:"string",coerce:!0,...X(t)}))}function gc(e,t){return new e({type:"string",format:"email",check:"s\
tring_format",abort:!1,...X(t)})}function vc(e,t){return new e({type:"string",format:"guid",check:"string_format",abort:!1,
...X(t)})}function yc(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...X(t)})}function _c(e,t){
return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...X(t)})}function bc(e,t){return new e(
{type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...X(t)})}function $c(e,t){return new e({type:"\
string",format:"uuid",check:"string_format",abort:!1,version:"v7",...X(t)})}function Wi(e,t){return new e({type:"string",
format:"url",check:"string_format",abort:!1,...X(t)})}function Sc(e,t){return new e({type:"string",format:"emoji",check:"\
string_format",abort:!1,...X(t)})}function zc(e,t){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,
...X(t)})}function wc(e,t){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...X(t)})}function kc(e,t){
return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...X(t)})}function Ic(e,t){return new e({type:"\
string",format:"ulid",check:"string_format",abort:!1,...X(t)})}function Rc(e,t){return new e({type:"string",format:"xid",
check:"string_format",abort:!1,...X(t)})}function Pc(e,t){return new e({type:"string",format:"ksuid",check:"string_forma\
t",abort:!1,...X(t)})}function Ec(e,t){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...X(t)})}
function Tc(e,t){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...X(t)})}function Nf(e,t){return new e(
{type:"string",format:"mac",check:"string_format",abort:!1,...X(t)})}function xc(e,t){return new e({type:"string",format:"\
cidrv4",check:"string_format",abort:!1,...X(t)})}function Oc(e,t){return new e({type:"string",format:"cidrv6",check:"str\
ing_format",abort:!1,...X(t)})}function jc(e,t){return new e({type:"string",format:"base64",check:"string_format",abort:!1,
...X(t)})}function Nc(e,t){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...X(t)})}function Cc(e,t){
return new e({type:"string",format:"e164",check:"string_format",abort:!1,...X(t)})}function Cf(e,t){return new e({type:"\
string",format:"credit_card",check:"string_format",abort:!1,...X(t)})}function Af(e,t){return new e({type:"string",format:"\
iban",check:"string_format",abort:!1,...X(t)})}function Ac(e,t){return new e({type:"string",format:"jwt",check:"string_f\
ormat",abort:!1,...X(t)})}var Df={Any:null,Minute:-1,Second:0,Millisecond:3,Microsecond:6};function Xi(e,t){return new e(
{type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...X(t)})}function Yi(e,t){return new e(
{type:"string",format:"date",check:"string_format",...X(t)})}function Qi(e,t){return new e({type:"string",format:"time",
check:"string_format",precision:null,...X(t)})}function ea(e,t){return new e({type:"string",format:"duration",check:"str\
ing_format",...X(t)})}function Mf(e,t){return new e(hc({type:"number",checks:[],...X(t)}))}function qf(e,t){return new e(
hc({type:"number",coerce:!0,checks:[],...X(t)}))}function Uf(e,t){return new e({type:"number",check:"number_format",abort:!1,
format:"safeint",...X(t)})}function Lf(e,t){return new e({type:"number",check:"number_format",abort:!1,format:"float32",
...X(t)})}function Vf(e,t){return new e({type:"number",check:"number_format",abort:!1,format:"float64",...X(t)})}function Zf(e,t){
return new e({type:"number",check:"number_format",abort:!1,format:"int32",...X(t)})}function Ff(e,t){return new e({type:"\
number",check:"number_format",abort:!1,format:"uint32",...X(t)})}function Jf(e,t){return new e({type:"boolean",...X(t)})}
function Hf(e,t){return new e({type:"boolean",coerce:!0,...X(t)})}function Bf(e,t){return new e({type:"bigint",...X(t)})}
function Kf(e,t){return new e({type:"bigint",coerce:!0,...X(t)})}function Gf(e,t){return new e({type:"bigint",check:"big\
int_format",abort:!1,format:"int64",...X(t)})}function Wf(e,t){return new e({type:"bigint",check:"bigint_format",abort:!1,
format:"uint64",...X(t)})}function Xf(e,t){return new e({type:"symbol",...X(t)})}function Yf(e,t){return new e({type:"un\
defined",...X(t)})}function Qf(e,t){return new e({type:"null",...X(t)})}function eh(e){return new e({type:"any"})}function th(e){
return new e({type:"unknown"})}function rh(e,t){return new e({type:"never",...X(t)})}function nh(e,t){return new e({type:"\
void",...X(t)})}function oh(e,t){return new e({type:"date",...X(t)})}function ih(e,t){return new e({type:"date",coerce:!0,
...X(t)})}function ah(e,t){return new e({type:"nan",...X(t)})}function Ut(e,t){return new Cs({check:"less_than",...X(t),
value:e,inclusive:!1})}function zt(e,t){return new Cs({check:"less_than",...X(t),value:e,inclusive:!0})}function Lt(e,t){return new As({check:"greater_than",...X(t),value:e,inclusive:!1})}function wt(e,t){return new As({check:"\
greater_than",...X(t),value:e,inclusive:!0})}function Dc(e){return Lt(0,e)}function Mc(e){return Ut(0,e)}function qc(e){return zt(0,e)}function Uc(e){return wt(0,e)}
function vr(e,t){return new Lm({check:"multiple_of",...X(t),value:e})}function yr(e,t){return new Fm({check:"max_size",...X(
t),maximum:e})}function Vt(e,t){return new Jm({check:"min_size",...X(t),minimum:e})}function on(e,t){return new Hm({check:"\
size_equals",...X(t),size:e})}function an(e,t){return new Bm({check:"max_length",...X(t),maximum:e})}function Qt(e,t){return new Km(
{check:"min_length",...X(t),minimum:e})}function sn(e,t){return new Gm({check:"length_equals",...X(t),length:e})}function Xn(e,t){
return new Wm({check:"string_format",format:"regex",...X(t),pattern:e})}function Yn(e){return new Xm({check:"string_form\
at",format:"lowercase",...X(e)})}function Qn(e){return new Ym({check:"string_format",format:"uppercase",...X(e)})}function eo(e,t){
return new Qm({check:"string_format",format:"includes",...X(t),includes:e})}function to(e,t){return new ep({check:"strin\
g_format",format:"starts_with",...X(t),prefix:e})}function ro(e,t){return new tp({check:"string_format",format:"ends_wit\
h",...X(t),suffix:e})}function Lc(e,t,n){return new rp({check:"property",property:e,schema:t,...X(n)})}function no(e,t){
return new np({check:"properties",shape:e,...X(t)})}function oo(e,t){return new op({check:"mime_type",mime:e,...X(t)})}function Ct(e){
return new ip({check:"overwrite",tx:e})}function io(e){return Ct(t=>t.normalize(e))}function ao(){return Ct(e=>e.trim())}
function so(){return Ct(e=>e.toLowerCase())}function co(){return Ct(e=>e.toUpperCase())}function uo(){return Ct(e=>Fd(e))}
function sh(e,t,n){return new e({type:"array",element:t,...X(n)})}function AR(e,t,n){return new e({type:"union",options:t,
...X(n)})}function DR(e,t,n){return new e({type:"union",options:t,inclusive:!1,...X(n)})}function MR(e,t,n,i){return new e(
{type:"union",options:n,discriminator:t,...X(i)})}function qR(e,t,n){return new e({type:"intersection",left:t,right:n})}
function UR(e,t,n,i){let r=n instanceof _e,o=r?i:n,a=r?n:null;return new e({type:"tuple",items:t,rest:a,...X(o)})}function LR(e,t,n,i){
return new e({type:"record",keyType:t,valueType:n,...X(i)})}function VR(e,t,n,i){return new e({type:"map",keyType:t,valueType:n,
...X(i)})}function ZR(e,t,n){return new e({type:"set",valueType:t,...X(n)})}function FR(e,t,n){let i=Array.isArray(t)?Object.
fromEntries(t.map(r=>[r,r])):t;return new e({type:"enum",entries:i,...X(n)})}function JR(e,t,n){return new e({type:"enum",
entries:t,...X(n)})}function HR(e,t,n){return new e({type:"literal",values:Array.isArray(t)?t:[t],...X(n)})}function ch(e,t){
return new e({type:"file",...X(t)})}function BR(e,t){return new e({type:"transform",transform:t})}function KR(e,t){return new e(
{type:"optional",innerType:t})}function GR(e,t){return new e({type:"nullable",innerType:t})}function WR(e,t,n){return new e(
{type:"default",innerType:t,get defaultValue(){return typeof n=="function"?n():_i(n)}})}function XR(e,t,n){return new e(
{type:"nonoptional",innerType:t,...X(n)})}function YR(e,t){return new e({type:"success",innerType:t})}function QR(e,t,n){
return new e({type:"catch",innerType:t,catchValue:typeof n=="function"?n:Wd(n)})}function eP(e,t,n){return new e({type:"\
pipe",in:t,out:n})}function tP(e,t){return new e({type:"readonly",innerType:t})}function rP(e,t,n){return new e({type:"t\
emplate_literal",parts:t,...X(n)})}function nP(e,t){return new e({type:"lazy",getter:t})}function oP(e,t){return new e({
type:"promise",innerType:t})}function uh(e,t,n){let i=X(n);return i.abort??(i.abort=!0),new e({type:"custom",check:"cust\
om",fn:t,...i})}function lh(e,t,n){return new e({type:"custom",check:"custom",fn:t,...X(n)})}function dh(e,t){let n=Db(i=>(i.
addIssue=r=>{if(typeof r=="string")i.issues.push(Ln(r,i.value,n._zod.def));else{let o=r;o.fatal&&(o.continue=!1),o.code??
(o.code="custom"),"input"in o||(o.input=i.value),o.inst??(o.inst=n),o.continue??(o.continue=!n._zod.def.abort),i.issues.
push(Ln(o))}},e(i.value,i)),t);return n}function Db(e,t){let n=new De({check:"custom",...X(t)});return n._zod.check=e,n}
function mh(e){let t=new De({check:"describe"});return t._zod.onattach=[n=>{let i=rt.get(n)??{};rt.add(n,{...i,description:e})}],
t._zod.check=()=>{},t}function ph(e){let t=new De({check:"meta"});return t._zod.onattach=[n=>{let i=rt.get(n)??{};rt.add(
n,{...i,...e})}],t._zod.check=()=>{},t}function fh(e,t){let n=X(t),i=n.truthy??["true","1","yes","on","y","enabled"],r=n.
falsy??["false","0","no","off","n","disabled"];n.case!=="sensitive"&&(i=i.map(g=>typeof g=="string"?g.toLowerCase():g),r=
r.map(g=>typeof g=="string"?g.toLowerCase():g));let o=new Set(i),a=new Set(r),s=e.Codec??Zi,c=e.Boolean??Li,u=e.String??
en,l=new u({type:"string",error:n.error}),d=new c({type:"boolean",error:n.error}),f=new s({type:"pipe",in:l,out:d,transform:((g,h)=>{
let y=g;return n.case!=="sensitive"&&(y=y.toLowerCase()),o.has(y)?!0:a.has(y)?!1:(h.issues.push({code:"invalid_value",expected:"\
stringbool",values:[...o,...a],input:h.value,inst:f,continue:!1}),{})}),reverseTransform:((g,h)=>g===!0?i[0]||"true":r[0]||
"false"),error:n.error});return f._zod.bag.truthy=i,f._zod.bag.falsy=r,f._zod.bag.case=n.case??"insensitive",f}function cn(e,t,n,i={}){
let r=X(i),o={check:"string_format",type:"string",format:t,fn:typeof n=="function"?n:s=>n.test(s),...r};return n instanceof
RegExp&&(o.pattern=n),new e(o)}function ta(e,...t){for(let n of t)for(let i of Reflect.ownKeys(n))Object.prototype.propertyIsEnumerable.call(n,i)&&tt(e,
i,n[i]);return e}function _r(e){let t=e?.target??"draft-2020-12";return t==="draft-4"&&(t="draft-04"),t==="draft-7"&&(t=
"draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??rt,target:t,unrepresentable:e?.unrepresentable??"\
throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,
cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function Ke(e,t,n,i,r){
let o=typeof t.unrepresentable=="function"?t.unrepresentable({zodSchema:e,path:i.path,message:r}):t.unrepresentable;if(o===
"any")return!1;if(o===void 0||o==="throw")throw new Error(r);return Object.assign(n,o),!0}function Ce(e,t,n={path:[],schemaPath:[]}){
var i;let r=e._zod.def,o=t.seen.get(e);if(o)return o.count++,n.schemaPath.includes(e)&&(o.cycle=n.path),o.schema;let a={
schema:{},count:1,cycle:void 0,path:n.path};t.seen.set(e,a),t.sharedDefsExtractedFor=void 0,t.sharedEmitDoneFor=void 0;let s=e.
_zod.toJSONSchema?.();if(s)a.schema=s;else{let l={...n,schemaPath:[...n.schemaPath,e],path:n.path};if(e._zod.processJSONSchema)
e._zod.processJSONSchema(t,a.schema,l);else{let f=a.schema,g=t.processors[r.type];if(!g)throw new Error(`[toJSONSchema]:\
 Non-representable type encountered: ${r.type}`);g(e,t,f,l)}let d=e._zod.parent;d&&(a.ref||(a.ref=d),Ce(d,t,l),t.seen.get(
d).isParent=!0)}let c=t.metadataRegistry.get(e);return c&&ta(a.schema,c),t.io==="input"&&mt(e)&&(delete a.schema.examples,
delete a.schema.default),t.io==="input"&&"_prefault"in a.schema&&((i=a.schema).default??(i.default=a.schema._prefault)),
delete a.schema._prefault,t.seen.get(e).schema}function Mb(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function br(e,t){let n=e.seen.get(t);if(!n)throw new Error(
"Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;let i=new Map;for(let a of e.
seen.entries()){let s=e.metadataRegistry.get(a[0])?.id;if(s){let c=i.get(s);if(c&&c!==a[0])throw new Error(`Duplicate sc\
hema id "${s}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted tog\
ether.`);i.set(s,a[0])}}let r=a=>{let s=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){let d=e.external.
registry.get(a[0])?.id,f=e.external.uri??(h=>h);if(d)return{ref:f(d)};let g=a[1].defId??a[1].schema.id??`schema${e.counter++}`;
return a[1].defId=g,{defId:g,ref:`${f("__shared")}#/${s}/${Mb(g)}`}}let c="#",u=`${c}/${s}/`;if(a[1]===n&&!a[1].schema.id)
return{ref:c};let l=a[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:u+Mb(l)}},o=a=>{if(a[1].schema.$ref)return;
let s=a[1],{ref:c,defId:u}=r(a);s.def={...s.schema},u&&(s.defId=u);let l=s.schema;for(let d in l)delete l[d];l.$ref=c};if(e.
cycles==="throw")for(let a of e.seen.entries()){let s=a[1];if(s.cycle)throw new Error(`Cycle detected: #/${s.cycle?.join(
"/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(let a of e.seen.entries()){let s=a[1];
if(t===a[0]){o(a);continue}if(e.external){let u=e.external.registry.get(a[0])?.id;if(t!==a[0]&&u){o(a);continue}}if(e.metadataRegistry.
get(a[0])?.id){o(a);continue}if(s.cycle){o(a);continue}s.count>1&&e.reused==="ref"&&o(a)}e.external&&(e.sharedDefsExtractedFor=
e.external)}function Lb(e){let t=e.anyOf;if(!Array.isArray(t)||t.length===0||e.type!==void 0)return;let n=[];for(let i of t){
if(!i||typeof i!="object")return;Lb(i);let r=Object.keys(i);if(r.length!==1||r[0]!=="type")return;let o=i.type;for(let a of Array.
isArray(o)?o:[o]){if(typeof a!="string")return;n.includes(a)||n.push(a)}}delete e.anyOf,e.type=n.length===1?n[0]:n}var Vb=new Set(
["type","properties","required","additionalProperties"]),qb=["oneOf","anyOf"];function Ub(e){let t=e.additionalProperties;
return t===void 0||t===!1||typeof t!="object"||t===null?null:Object.keys(t).length?t:null}function hh(e){let t=[];for(let o of e){
if(typeof o!="object"||o.type!=="object")return null;for(let a in o)if(!Vb.has(a))return null;t.push(o)}let n={},i=new Set;
for(let o of t){for(let a in o.properties){if(Object.prototype.hasOwnProperty.call(n,a))continue;let s=[];for(let u of t){
let l=u.properties?.[a]??Ub(u);l!=null&&(s.some(d=>JSON.stringify(d)===JSON.stringify(l))||s.push(l))}let c=s.length===1?
s[0]:hh(s)??{allOf:s};tt(n,a,c)}for(let a of o.required??[])i.add(a)}let r={type:"object",properties:n};if(i.size&&(r.required=
[...i]),t.every(o=>o.additionalProperties===!1))r.additionalProperties=!1;else{let o=[];for(let a of t){let s=Ub(a);s&&!o.
some(c=>JSON.stringify(c)===JSON.stringify(s))&&o.push(s)}o.length===1?r.additionalProperties=o[0]:o.length>1&&(r.additionalProperties=
{allOf:o})}return r}function iP(e){let t=e.allOf;if(!Array.isArray(t)||t.length<2)return;for(let r of Vb)if(r in e)return;
let n=t.filter(r=>qb.some(o=>Array.isArray(r[o]))),i=null;if(!n.length)i=hh(t);else{let r=n[0],o=qb.find(c=>Array.isArray(
r[c]));if(Object.keys(r).length!==1)return;let a=t.filter(c=>c!==r),s=r[o].map(c=>hh([...a,c]));if(s.some(c=>!c))return;
i={[o]:s}}i&&(delete e.allOf,ta(e,i))}function $r(e,t){let n=e.seen.get(t);if(!n)throw new Error("Unprocessed schema. Th\
is is a bug in Zod.");let i=s=>{let c=e.seen.get(s);if(c.ref===null)return;let u=c.def??c.schema,l={...u},d=c.ref;if(c.ref=
null,d){i(d);let g=e.seen.get(d),h=g.schema;if(h.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openap\
i-3.0")?(u.allOf=u.allOf??[],u.allOf.push(h)):ta(u,h),ta(u,l),s._zod.parent===d)for(let b in u)b==="$ref"||b==="allOf"||
b in l||delete u[b];if(h.$ref&&g.def)for(let b in u)b==="$ref"||b==="allOf"||b in g.def&&JSON.stringify(u[b])===JSON.stringify(
g.def[b])&&delete u[b]}let f=s._zod.parent;if(f&&f!==d){i(f);let g=e.seen.get(f);if(g?.schema.$ref&&(u.$ref=g.schema.$ref,
g.def))for(let h in u)h==="$ref"||h==="allOf"||h in g.def&&JSON.stringify(u[h])===JSON.stringify(g.def[h])&&delete u[h]}
e.override({zodSchema:s,jsonSchema:u,path:c.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(let s of[...e.
seen.entries()].reverse())i(s[0]);if(e.target!=="openapi-3.0")for(let s of e.seen.entries())Lb(s[1].def??s[1].schema);for(let s of e.
deferred)s();if(e.intersections.length){let s=new Map;for(let c of e.seen.values())for(let u of[c.schema,c.def]){let l=u?.
allOf;if(!Array.isArray(l))continue;let d=s.get(l);d?d.push(u):s.set(l,[u])}for(let c of e.intersections)for(let u of s.
get(c)??[])iP(u)}}let r={};if(e.target==="draft-2020-12"?r.$schema="https://json-schema.org/draft/2020-12/schema":e.target===
"draft-07"?r.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?r.$schema="http://json-schema.org/d\
raft-04/schema#":e.target,e.external?.uri){let s=e.external.registry.get(t)?.id;if(!s)throw new Error("Schema is missing\
 an `id` property");r.$id=e.external.uri(s)}ta(r,n.defId?n.schema:n.def??n.schema);let o=e.metadataRegistry.get(t)?.id;o!==
void 0&&r.id===o&&delete r.id;let a=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(let s of e.
seen.entries()){let c=s[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,tt(a,c.defId,c.def))}e.external&&(e.sharedEmitDoneFor=
e.external),e.external||Object.keys(a).length>0&&(e.target==="draft-2020-12"?r.$defs=a:r.definitions=a);try{let s=JSON.parse(
JSON.stringify(r));return Object.defineProperty(s,"~standard",{value:{...t["~standard"],jsonSchema:{input:lo(t,"input",e.
processors),output:lo(t,"output",e.processors)}},enumerable:!1,writable:!1}),s}catch{throw new Error("Error converting s\
chema to JSON.")}}function mt(e,t){let n=t??{seen:new Set};if(n.seen.has(e))return!1;n.seen.add(e);let i=e._zod.def;if(i.
type==="transform")return!0;if(i.type==="array")return mt(i.element,n);if(i.type==="set")return mt(i.valueType,n);if(i.type===
"lazy")return mt(i.getter(),n);if(i.type==="promise"||i.type==="optional"||i.type==="nonoptional"||i.type==="nullable"||
i.type==="readonly"||i.type==="default"||i.type==="prefault"||i.type==="catch")return mt(i.innerType,n);if(i.type==="int\
ersection")return mt(i.left,n)||mt(i.right,n);if(i.type==="record"||i.type==="map")return mt(i.keyType,n)||mt(i.valueType,
n);if(i.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:mt(i.in,n)||mt(i.out,n);if(i.type==="object"){for(let r in i.
shape)if(mt(i.shape[r],n))return!0;return!1}if(i.type==="union"){for(let r of i.options)if(mt(r,n))return!0;return!1}if(i.
type==="tuple"){for(let r of i.items)if(mt(r,n))return!0;return!!(i.rest&&mt(i.rest,n))}return!1}var gh=(e,t={})=>n=>{let i=_r(
{...n,processors:t});return Ce(e,i),br(i,e),$r(i,e)},lo=(e,t,n={})=>i=>{let{libraryOptions:r,target:o}=i??{},a=_r({...r??
{},target:o,io:t,processors:n});return Ce(e,a),br(a,e),$r(a,e)};var mo=(e,t,n)=>{(e[t]===void 0||n>e[t])&&(e[t]=n)},po=(e,t,n)=>{(e[t]===void 0||n<e[t])&&(e[t]=n)},Zb=(e,t)=>{mo(e,"min\
imum",t),po(e,"maximum",t)},Bb=(e,t)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(t)||e.multipleOf.push(t)},Kb=(e,t)=>{
e.patterns??(e.patterns=new Set),e.patterns.add(t)},Gb=(e,t)=>{e.mime=e.mime?e.mime.filter(n=>t.includes(n)):[...t]},Wb=(e,t)=>{
e.format=t,t.includes("int")&&(e.isInt=!0)},Fb=(e,t)=>mo(e,"minimum",t.minimum),Jb=(e,t)=>po(e,"maximum",t.maximum),Hb=e=>(t,n)=>{
Wb(t,n.format);let[i,r]=e[n.format];mo(t,"minimum",i),po(t,"maximum",r)},aP={greater_than:(e,t)=>mo(e,t.inclusive?"minim\
um":"exclusiveMinimum",t.value),less_than:(e,t)=>po(e,t.inclusive?"maximum":"exclusiveMaximum",t.value),multiple_of:(e,t)=>Bb(
e,t.value),number_format:Hb($i),bigint_format:Hb(Si),min_length:Fb,max_length:Jb,length_equals:(e,t)=>Zb(e,t.length),min_size:Fb,
max_size:Jb,size_equals:(e,t)=>Zb(e,t.size),string_format:(e,t)=>{Wb(e,t.format),t.pattern&&Kb(e,t.pattern),(t.format===
"base64"||t.format==="base64url")&&(e.contentEncoding=t.format),(t.local||t.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,t)=>Gb(
e,t.mime)};function Ge(e){let t={},n=e._zod.def,i=e._zod.traits.has("$ZodCheck")?[e,...n.checks??[]]:n.checks??[];for(let o of i)
aP[o._zod.def.check]?.(t,o._zod.def);let r=e._zod.bag;r.minimum!==void 0&&mo(t,"minimum",r.minimum),r.exclusiveMinimum!==
void 0&&mo(t,"exclusiveMinimum",r.exclusiveMinimum),r.maximum!==void 0&&po(t,"maximum",r.maximum),r.exclusiveMaximum!==void 0&&
po(t,"exclusiveMaximum",r.exclusiveMaximum),r.multipleOf!==void 0&&Bb(t,r.multipleOf),r.format!==void 0&&(t.format??(t.format=
r.format),r.format.includes("int")&&(t.isInt=!0)),r.mime&&Gb(t,r.mime);for(let o of r.patterns??[])Kb(t,o);return t}var sP={
guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},cP=new Map([[Hs,$m],[Ui,Sm]]),Xb=e=>cP.get(
e)??e,_h=(e,t,n,i)=>{let r=n;r.type="string";let{minimum:o,maximum:a,format:s,patterns:c,contentEncoding:u,laxFormat:l}=Ge(
e);if(typeof o=="number"&&(r.minLength=o),typeof a=="number"&&(r.maxLength=a),s&&(r.format=sP[s]??s,r.format===""&&delete r.
format,(s==="time"||l)&&delete r.format),u&&(r.contentEncoding=u),c&&c.size>0){let d=[...c].map(Xb);d.length===1?r.pattern=
d[0].source:d.length>1&&(r.allOf=[...d.map(f=>({...t.target==="draft-07"||t.target==="draft-04"||t.target==="openapi-3.0"?
{type:"string"}:{},pattern:f.source}))])}},bh=(e,t,n,i)=>{let r=n,{minimum:o,maximum:a,multipleOf:s,exclusiveMaximum:c,exclusiveMinimum:u,
isInt:l}=Ge(e);r.type=l?"integer":"number";let d=typeof u=="number"&&u>=(o??Number.NEGATIVE_INFINITY),f=typeof c=="numbe\
r"&&c<=(a??Number.POSITIVE_INFINITY),g=t.target==="draft-04"||t.target==="openapi-3.0";if(d?g?(r.minimum=u,r.exclusiveMinimum=
!0):r.exclusiveMinimum=u:typeof o=="number"&&(r.minimum=o),f?g?(r.maximum=c,r.exclusiveMaximum=!0):r.exclusiveMaximum=c:
typeof a=="number"&&(r.maximum=a),s){let h=new Set;for(let v of s)Number.isFinite(v)&&v!==0?h.add(Math.abs(v)):Ke(e,t,r,
i,`A multipleOf divisor of ${v} cannot be represented in JSON Schema`);let[y,...b]=h;y!==void 0&&(r.multipleOf=y),b.length&&
(r.allOf=[...r.allOf??[],...b.map(v=>({multipleOf:v}))])}},$h=(e,t,n,i)=>{n.type="boolean"},Sh=(e,t,n,i)=>{Ke(e,t,n,i,"B\
igInt cannot be represented in JSON Schema")},zh=(e,t,n,i)=>{Ke(e,t,n,i,"Symbols cannot be represented in JSON Schema")},
wh=(e,t,n,i)=>{t.target==="openapi-3.0"?(n.type="string",n.nullable=!0,n.enum=[null]):n.type="null"},kh=(e,t,n,i)=>{Ke(e,
t,n,i,"Undefined cannot be represented in JSON Schema")},Ih=(e,t,n,i)=>{Ke(e,t,n,i,"Void cannot be represented in JSON S\
chema")},Rh=(e,t,n,i)=>{n.not={}},Ph=(e,t,n,i)=>{},Eh=(e,t,n,i)=>{},Th=(e,t,n,i)=>{Ke(e,t,n,i,"Date cannot be represente\
d in JSON Schema")},xh=(e,t,n,i)=>{let r=e._zod.def,o=An(r.entries);if(o.length===0){n.not={};return}o.every(a=>typeof a==
"number")&&(n.type="number"),o.every(a=>typeof a=="string")&&(n.type="string"),n.enum=o},Oh=(e,t,n,i)=>{let r=e._zod.def;
if(r.values.length===0){n.not={};return}let o=[];for(let a of r.values)if(a===void 0){if(Ke(e,t,n,i,"Literal `undefined`\
 cannot be represented in JSON Schema"))return}else if(typeof a=="bigint"){if(Ke(e,t,n,i,"BigInt literals cannot be repr\
esented in JSON Schema"))return;o.push(Number(a))}else o.push(a);if(o.length!==0)if(o.length===1){let a=o[0];n.type=a===
null?"null":typeof a,t.target==="draft-04"||t.target==="openapi-3.0"?n.enum=[a]:n.const=a}else o.every(a=>typeof a=="num\
ber")&&(n.type="number"),o.every(a=>typeof a=="string")&&(n.type="string"),o.every(a=>typeof a=="boolean")&&(n.type="boo\
lean"),o.every(a=>a===null)&&(n.type="null"),n.enum=o},jh=(e,t,n,i)=>{Ke(e,t,n,i,"NaN cannot be represented in JSON Sche\
ma")},Nh=(e,t,n,i)=>{let r=n,o=e._zod.pattern;if(!o)throw new Error("Pattern not found in template literal");r.type="str\
ing",r.pattern=o.source},Ch=(e,t,n,i)=>{let r=n;r.type="string",r.format="binary",r.contentEncoding="binary";let{minimum:o,
maximum:a,mime:s}=Ge(e);o!==void 0&&(r.minLength=o),a!==void 0&&(r.maxLength=a),s&&(s.length===0?r.not={}:s.length===1?r.
contentMediaType=s[0]:r.anyOf=s.map(c=>({contentMediaType:c})))},Ah=(e,t,n,i)=>{n.type="boolean"},Dh=(e,t,n,i)=>{Ke(e,t,
n,i,"Custom types cannot be represented in JSON Schema")},Mh=(e,t,n,i)=>{Ke(e,t,n,i,"Function types cannot be represente\
d in JSON Schema")},qh=(e,t,n,i)=>{Ke(e,t,n,i,"Transforms cannot be represented in JSON Schema")},Uh=(e,t,n,i)=>{Ke(e,t,
n,i,"Map cannot be represented in JSON Schema")},Lh=(e,t,n,i)=>{Ke(e,t,n,i,"Set cannot be represented in JSON Schema")},
Vh=(e,t,n,i)=>{let r=n,o=e._zod.def,{minimum:a,maximum:s}=Ge(e);typeof a=="number"&&(r.minItems=a),typeof s=="number"&&(r.
maxItems=s),r.type="array",r.items=Ce(o.element,t,{...i,path:[...i.path,"items"]})};function ra(e){let t=e._zod.def;return t.
type==="pipe"&&t.in._zod.traits.has("$ZodTransform")?ra(t.out):t.type==="catch"?ra(t.innerType):e._zod.optin}var Zh=(e,t,n,i)=>{
let r=n,o=e._zod.def,a=o.shape;if(Object.getOwnPropertySymbols(a).length&&Ke(e,t,r,i,"Symbol keys cannot be represented \
in JSON Schema"))return;r.type="object",r.properties={};for(let u in a)tt(r.properties,u,Ce(a[u],t,{...i,path:[...i.path,
"properties",u]}));let c=[];for(let u of Object.keys(a)){let l=o.shape[u];(t.io==="input"?ra(l)===void 0:l._zod.optout===
void 0)&&c.push(u)}c.length>0&&(r.required=c),o.catchall?._zod.def.type==="never"?r.additionalProperties=!1:o.catchall?o.
catchall&&(r.additionalProperties=Ce(o.catchall,t,{...i,path:[...i.path,"additionalProperties"]})):t.io==="output"&&(r.additionalProperties=
!1)},Zc=(e,t,n,i)=>{let r=e._zod.def,o=r.inclusive===!1,a=r.options.map((s,c)=>Ce(s,t,{...i,path:[...i.path,o?"oneOf":"a\
nyOf",c]}));o?n.oneOf=a:n.anyOf=a},Fh=(e,t,n,i)=>{let r=e._zod.def,o=Ce(r.left,t,{...i,path:[...i.path,"allOf",0]}),a=Ce(
r.right,t,{...i,path:[...i.path,"allOf",1]}),s=u=>"allOf"in u&&Object.keys(u).length===1,c=[...s(o)?o.allOf:[o],...s(a)?
a.allOf:[a]];n.allOf=c,t.intersections.push(c)},Jh=(e,t,n,i)=>{let r=n,o=e._zod.def;r.type="array";let a=t.target==="dra\
ft-2020-12"?"prefixItems":"items",s=t.target==="draft-2020-12"||t.target==="openapi-3.0"?"items":"additionalItems",c=o.items.
map((y,b)=>Ce(y,t,{...i,path:[...i.path,a,b]})),u=o.rest?Ce(o.rest,t,{...i,path:[...i.path,s,...t.target==="openapi-3.0"?
[o.items.length]:[]]}):null,l=o.items.length;for(;l>0;){let y=o.items[l-1];if(!(t.io==="input"?ra(y)!==void 0:y._zod.optout===
"optional"))break;l--}let d=o.items.length,f=!o.rest;t.target==="draft-2020-12"?(r.prefixItems=c,f?r.items=!1:u&&(r.items=
u),l>0&&(r.minItems=l),f&&(r.maxItems=d)):t.target==="openapi-3.0"?(r.items={anyOf:c},u&&r.items.anyOf.push(u),l>0&&(r.minItems=
l),f&&(r.maxItems=d)):(r.items=c,f?r.additionalItems=!1:u&&(r.additionalItems=u),l>0&&(r.minItems=l),f&&(r.maxItems=d));
let{minimum:g,maximum:h}=Ge(e);typeof g=="number"&&(r.minItems=g),typeof h=="number"&&(r.maxItems=h)};function vh(e,t,n){
if(t.$ref){if(n.has(t))return t;n.add(t);let h=e.get(t)?.def;if(!h)return t;let y=vh(e,h,n);return y===h?t:y}for(let h of[
"anyOf","oneOf"]){let y=t[h];if(!Array.isArray(y))continue;let b=y.map(v=>vh(e,v,n));b.some((v,k)=>v!==y[k])&&(t={...t,[h]:b})}
let i=Array.isArray(t.type)?t.type:[t.type],r=!i.includes("string")&&i.some(h=>h==="number"||h==="integer"),o=t.enum??(t.
const!==void 0?[t.const]:void 0);if(!r&&!o?.some(h=>typeof h=="number"))return t;let{minimum:a,maximum:s,exclusiveMinimum:c,
exclusiveMaximum:u,multipleOf:l,format:d,id:f,...g}=t;return g.enum?g.enum=g.enum.map(h=>typeof h=="number"?String(h):h):
typeof g.const=="number"&&(g.const=String(g.const)),r&&(g.type="string",o||(g.pattern=(i.includes("number")?Yt:ji).source)),
g}var yh=new WeakMap;function uP(e){let t=new Map;for(let i of e.seen.values())i.def&&!t.has(i.schema)&&t.set(i.schema,i);
let n=new Map;for(let i of yh.get(e)??[]){let r=e.seen.get(i),o=(r?.def??r?.schema)?.propertyNames;if(!o||o===!0||n.has(
o))continue;let a=vh(t,o,new Set);a!==o&&n.set(o,a)}if(n.size)for(let i of e.seen.values())for(let r of[i.schema,i.def]){
let o=r&&n.get(r.propertyNames);o&&(r.propertyNames=o)}}var Hh=(e,t,n,i)=>{let r=n,o=e._zod.def;r.type="object";let a=o.
keyType,s=Ge(a).patterns;if(o.mode==="loose"&&s&&s.size>0){let l=Ce(o.valueType,t,{...i,path:[...i.path,"patternProperti\
es","*"]});r.patternProperties={};for(let d of s)tt(r.patternProperties,Xb(d).source,l)}else{if(t.target==="draft-07"||t.
target==="draft-2020-12"){r.propertyNames=Ce(o.keyType,t,{...i,path:[...i.path,"propertyNames"]});let l=yh.get(t);l||(l=
[],yh.set(t,l),t.deferred.push(()=>uP(t))),l.push(e)}r.additionalProperties=Ce(o.valueType,t,{...i,path:[...i.path,"addi\
tionalProperties"]})}let c=a._zod.values,u=t.io==="input"&&ra(o.valueType)!==void 0;if(c&&!o.partial&&!u){let l=[...c].filter(
d=>typeof d=="string"||typeof d=="number");l.length>0&&(r.required=l.map(String))}},Bh=(e,t,n,i)=>{let r=e._zod.def,o=Ce(
r.innerType,t,i),a=t.seen.get(e);t.target==="openapi-3.0"?(a.ref=r.innerType,n.nullable=!0):n.anyOf=[o,{type:"null"}]},Kh=(e,t,n,i)=>{
let r=e._zod.def;Ce(r.innerType,t,i);let o=t.seen.get(e);o.ref=r.innerType},Gh=Symbol();function Yb(e,t,n,i,r){let o=!1,
a=JSON.stringify(e,(s,c)=>typeof c!="bigint"?c:(o=!0,null));return o?(Ke(t,n,i,r,"BigInt defaults cannot be represented \
in JSON Schema"),Gh):JSON.parse(a)}var Wh=(e,t,n,i)=>{let r=e._zod.def;Ce(r.innerType,t,i);let o=t.seen.get(e);o.ref=r.innerType;
let a=Yb(r.defaultValue,e,t,n,i);a!==Gh&&(n.default=a)},Xh=(e,t,n,i)=>{let r=e._zod.def;Ce(r.innerType,t,i);let o=t.seen.
get(e);if(o.ref=r.innerType,t.io!=="input")return;let a=Yb(r.defaultValue,e,t,n,i);a!==Gh&&(n._prefault=a)},Yh=(e,t,n,i)=>{
let r=e._zod.def;Ce(r.innerType,t,i);let o=t.seen.get(e);o.ref=r.innerType;let a;try{a=r.catchValue(void 0)}catch{Ke(e,t,
n,i,"Dynamic catch values are not supported in JSON Schema");return}n.default=a},Qh=(e,t,n,i)=>{let r=e._zod.def,o=r.in.
_zod.traits.has("$ZodTransform"),a=t.io==="input"?o?r.out:r.in:r.out;Ce(a,t,i);let s=t.seen.get(e);s.ref=a},eg=(e,t,n,i)=>{
let r=e._zod.def;Ce(r.innerType,t,i);let o=t.seen.get(e);o.ref=r.innerType,n.readOnly=!0},tg=(e,t,n,i)=>{let r=e._zod.def;
Ce(r.innerType,t,i);let o=t.seen.get(e);o.ref=r.innerType},Fc=(e,t,n,i)=>{let r=e._zod.def;Ce(r.innerType,t,i);let o=t.seen.
get(e);o.ref=r.innerType},rg=(e,t,n,i)=>{let r=e._zod.innerType;Ce(r,t,i);let o=t.seen.get(e);o.ref=r},Vc={string:_h,number:bh,
boolean:$h,bigint:Sh,symbol:zh,null:wh,undefined:kh,void:Ih,never:Rh,any:Ph,unknown:Eh,date:Th,enum:xh,literal:Oh,nan:jh,
template_literal:Nh,file:Ch,success:Ah,custom:Dh,function:Mh,transform:qh,map:Uh,set:Lh,array:Vh,object:Zh,union:Zc,intersection:Fh,
tuple:Jh,record:Hh,nullable:Bh,nonoptional:Kh,default:Wh,prefault:Xh,catch:Yh,pipe:Qh,readonly:eg,promise:tg,optional:Fc,
lazy:rg};function un(e,t){if("_idmap"in e){let i=e,r=_r({...t,processors:Vc}),o={};for(let c of i._idmap.entries()){let[
u,l]=c;Ce(l,r)}let a={},s={registry:i,uri:t?.uri,defs:o};r.external=s;for(let c of i._idmap.entries()){let[u,l]=c;br(r,l),
tt(a,u,$r(r,l))}if(Object.keys(o).length>0){let c=r.target==="draft-2020-12"?"$defs":"definitions";a.__shared={[c]:o}}return{
schemas:a}}let n=_r({...t,processors:Vc});return Ce(e,n),br(n,e),$r(n,e)}var Jc=class{get metadataRegistry(){return this.ctx.metadataRegistry}get target(){return this.ctx.target}get unrepresentable(){
return this.ctx.unrepresentable}get override(){return this.ctx.override}get io(){return this.ctx.io}get counter(){return this.
ctx.counter}set counter(t){this.ctx.counter=t}get seen(){return this.ctx.seen}constructor(t){let n=t?.target??"draft-202\
0-12";n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),this.ctx=_r({processors:Vc,target:n,...t?.metadata&&{metadata:t.
metadata},...t?.unrepresentable&&{unrepresentable:t.unrepresentable},...t?.override&&{override:t.override},...t?.io&&{io:t.
io}})}process(t,n={path:[],schemaPath:[]}){return Ce(t,this.ctx,n)}emit(t,n){n&&(n.cycles&&(this.ctx.cycles=n.cycles),n.
reused&&(this.ctx.reused=n.reused),n.external&&(this.ctx.external=n.external)),this.ctx.sharedDefsExtractedFor=void 0,this.
ctx.sharedEmitDoneFor=void 0,br(this.ctx,t);let i=$r(this.ctx,t),{"~standard":r,...o}=i;return o}};var Qb={};var $o={};Gt($o,{ZodAny:()=>bg,ZodArray:()=>wg,ZodBase64:()=>du,ZodBase64URL:()=>mu,ZodBigInt:()=>bo,ZodBigIntFormat:()=>hu,
ZodBoolean:()=>_o,ZodCIDRv4:()=>uu,ZodCIDRv6:()=>lu,ZodCUID:()=>ru,ZodCUID2:()=>nu,ZodCatch:()=>Zg,ZodCodec:()=>da,ZodCreditCard:()=>hg,
ZodCustom:()=>ma,ZodCustomStringFormat:()=>dn,ZodDate:()=>aa,ZodDefault:()=>Dg,ZodDiscriminatedUnion:()=>Ig,ZodE164:()=>pu,
ZodEmail:()=>Xc,ZodEmoji:()=>eu,ZodEnum:()=>ho,ZodExactOptional:()=>_u,ZodFile:()=>jg,ZodFunction:()=>Yg,ZodGUID:()=>Qc,
ZodIBAN:()=>gg,ZodIPv4:()=>su,ZodIPv6:()=>cu,ZodISODate:()=>zr,ZodISODateTime:()=>Sr,ZodISODuration:()=>kr,ZodISOTime:()=>wr,
ZodInstanceOf:()=>tv,ZodIntersection:()=>Rg,ZodJWT:()=>fu,ZodKSUID:()=>au,ZodLazy:()=>Wg,ZodLiteral:()=>Og,ZodMAC:()=>fg,
ZodMap:()=>Tg,ZodNaN:()=>Jg,ZodNanoID:()=>tu,ZodNever:()=>Sg,ZodNonOptional:()=>bu,ZodNull:()=>_g,ZodNullable:()=>Ag,ZodNumber:()=>yo,
ZodNumberFormat:()=>mn,ZodObject:()=>sa,ZodOptional:()=>ua,ZodPipe:()=>la,ZodPrefault:()=>qg,ZodPreprocess:()=>Hg,ZodPromise:()=>Xg,
ZodReadonly:()=>Bg,ZodRecord:()=>fo,ZodSet:()=>xg,ZodString:()=>go,ZodStringFormat:()=>Ae,ZodSuccess:()=>Vg,ZodSymbol:()=>vg,
ZodTemplateLiteral:()=>Gg,ZodTransform:()=>Ng,ZodTuple:()=>Pg,ZodType:()=>we,ZodULID:()=>ou,ZodURL:()=>ia,ZodUUID:()=>Zt,
ZodUndefined:()=>yg,ZodUnion:()=>ca,ZodUnknown:()=>$g,ZodVoid:()=>zg,ZodXID:()=>iu,ZodXor:()=>kg,_ZodString:()=>Wc,_default:()=>Mg,
_function:()=>oS,any:()=>gu,array:()=>M,base64:()=>b$,base64url:()=>$$,bigint:()=>C$,boolean:()=>oe,catch:()=>Fg,check:()=>iS,
cidrv4:()=>y$,cidrv6:()=>_$,codec:()=>eS,creditCard:()=>z$,cuid:()=>l$,cuid2:()=>d$,currencyCode:()=>E$,custom:()=>aS,date:()=>L$,
describe:()=>sS,discriminatedUnion:()=>Ir,e164:()=>S$,email:()=>Yc,emoji:()=>c$,enum:()=>ge,exactOptional:()=>Cg,file:()=>W$,
float32:()=>x$,float64:()=>O$,function:()=>oS,guid:()=>r$,hash:()=>T$,hex:()=>P$,hostname:()=>R$,httpUrl:()=>s$,iban:()=>w$,
instanceof:()=>uS,int:()=>Kc,int32:()=>j$,int64:()=>A$,intersection:()=>At,invertCodec:()=>tS,ipv4:()=>h$,ipv6:()=>v$,json:()=>dS,
jwt:()=>k$,keyof:()=>V$,ksuid:()=>f$,lazy:()=>Rr,literal:()=>q,looseObject:()=>pe,looseRecord:()=>H$,mac:()=>g$,map:()=>B$,
meta:()=>cS,nan:()=>Q$,nanoid:()=>u$,nativeEnum:()=>G$,never:()=>vu,nonoptional:()=>Lg,null:()=>Ft,nullable:()=>oa,nullish:()=>X$,
number:()=>W,object:()=>T,optional:()=>ce,partialRecord:()=>J$,pipe:()=>Gc,prefault:()=>Ug,preprocess:()=>tr,promise:()=>nS,
readonly:()=>Kg,record:()=>ne,refine:()=>Qg,set:()=>K$,strictObject:()=>Z$,string:()=>m,stringFormat:()=>I$,stringbool:()=>lS,
success:()=>Y$,superRefine:()=>ev,symbol:()=>M$,templateLiteral:()=>rS,transform:()=>yu,tuple:()=>Eg,uint32:()=>N$,uint64:()=>D$,
ulid:()=>m$,undefined:()=>q$,union:()=>ie,unknown:()=>ue,url:()=>vo,uuid:()=>n$,uuidv4:()=>o$,uuidv6:()=>i$,uuidv7:()=>a$,
void:()=>U$,xid:()=>p$,xor:()=>F$});var Hc={};Gt(Hc,{endsWith:()=>ro,gt:()=>Lt,gte:()=>wt,includes:()=>eo,length:()=>sn,lowercase:()=>Yn,lt:()=>Ut,lte:()=>zt,
maxLength:()=>an,maxSize:()=>yr,mime:()=>oo,minLength:()=>Qt,minSize:()=>Vt,multipleOf:()=>vr,negative:()=>Mc,nonnegative:()=>Uc,
nonpositive:()=>qc,normalize:()=>io,overwrite:()=>Ct,positive:()=>Dc,properties:()=>no,property:()=>Lc,regex:()=>Xn,size:()=>on,
slugify:()=>uo,startsWith:()=>to,toLowerCase:()=>so,toUpperCase:()=>co,trim:()=>ao,uppercase:()=>Qn});var e$=new WeakSet([Object.prototype,Error.prototype]);function Bc(e,t,n){Object.defineProperty(e,t,{configurable:!0,enumerable:!1,
get(){let i=n(this);return Object.defineProperty(this,t,{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(
this,t,{value:i,configurable:!0,writable:!0})}})}var t$=(e,t)=>{tm.init(e,t),e.name="ZodError";let n=Object.getPrototypeOf(
e);e$.has(n)||(e$.add(n),Bc(n,"format",i=>r=>Ei(i,r)),Bc(n,"flatten",i=>r=>Pi(i,r)),Bc(n,"addIssue",i=>r=>{i.issues.push(
r),i.message=JSON.stringify(i.issues,Dn,2)}),Bc(n,"addIssues",i=>r=>{i.issues.push(...r),i.message=JSON.stringify(i.issues,
Dn,2)}),Object.defineProperty(n,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},dP=N("\
ZodError",t$),_t=N("ZodError",t$,void 0,{Parent:Error});var ng=Vn(_t),og=Zn(_t),na=Fn(_t),ig=Jn(_t),ag=zs(_t),sg=ws(_t),cg=ks(_t),ug=Is(_t),lg=Rs(_t),dg=Ps(_t),mg=Es(_t),pg=Ts(
_t);function pP(){Xe.localeError||Ze(cc())}function ln(){Xe.memoizer||Ze({memoizer:Bi()})}var we=N("ZodType",(e,t)=>(pP(),_e.
init(e,t),e.def=t,e.type=t.type,e),{check(...e){let t=this.def;return this.clone(F.mergeDefs(t,{checks:[...t.checks??[],
...e.map(n=>typeof n=="function"?{_zod:{check:n,def:{check:"custom"},onattach:[]}}:n)]}),{parent:!0})},with(...e){return this.
check(...e)},clone(e,t){return je(this,e,t)},brand(){return this},register(e,t){return e.add(this,t),this},refine(e,t){return this.
check(Qg(e,t))},superRefine(e,t){return this.check(ev(e,t))},overwrite(e){return this.check(Ct(e))},optional(){return ce(
this)},exactOptional(){return Cg(this)},nullable(){return oa(this)},nullish(){return ce(oa(this))},nonoptional(e){return Lg(
this,e)},array(){return M(this)},or(e){return ie([this,e])},and(e){return At(this,e)},transform(e){return Gc(this,yu(e))},
default(e){return Mg(this,e)},prefault(e){return Ug(this,e)},catch(e){return Fg(this,e)},pipe(e){return Gc(this,e)},readonly(){
return Kg(this)},describe(e){let t=this.clone();return rt.add(t,{description:e}),t},meta(...e){if(e.length===0)return rt.
get(this);let t=this.clone();return rt.add(t,e[0]),t},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.
safeParse(null).success},apply(e,...t){return t.length===0?e(this):e(this,...t)},get"~standard"(){return F.hide(this,"~s\
tandard",{...Ls(this),jsonSchema:{input:lo(this,"input"),output:lo(this,"output")}})},set"~standard"(e){F.own(this,"~sta\
ndard",e)},parse:function e(t,n){return ng(this,t,n,{callee:e})},parseAsync:async function e(t,n){return await og(this,t,
n,{callee:e})},safeParse(e,t){return na(this,e,t)},async safeParseAsync(e,t){return ig(this,e,t)},get spa(){return this?.
safeParseAsync},set spa(e){F.own(this,"spa",e)},validate(e,t){return Ti(this,e,t)},validateAsync(e,t){return xi(this,e,t)},
encode:function e(t,n){return ag(this,t,n,{callee:e})},decode:function e(t,n){return sg(this,t,n,{callee:e})},encodeAsync:async function e(t,n){
return await cg(this,t,n,{callee:e})},decodeAsync:async function e(t,n){return await ug(this,t,n,{callee:e})},safeEncode(e,t){
return lg(this,e,t)},safeDecode(e,t){return dg(this,e,t)},async safeEncodeAsync(e,t){return mg(this,e,t)},async safeDecodeAsync(e,t){
return pg(this,e,t)},toJSONSchema(e){return gh(this,{})(e)},get description(){return rt.get(this)?.description},get _def(){
return this._zod.def}}),Wc=N("_ZodString",(e,t)=>{en.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>_h(e,n,i,r)},
F.derived({format:e=>Ge(e).format??null,minLength:e=>Ge(e).minimum??null,maxLength:e=>Ge(e).maximum??null},{regex(...e){
return this.check(Xn(...e))},includes(...e){return this.check(eo(...e))},startsWith(...e){return this.check(to(...e))},endsWith(...e){
return this.check(ro(...e))},min(...e){return this.check(Qt(...e))},max(...e){return this.check(an(...e))},length(...e){
return this.check(sn(...e))},nonempty(...e){return this.check(Qt(1,...e))},lowercase(e){return this.check(Yn(e))},uppercase(e){
return this.check(Qn(e))},trim(){return this.check(ao())},normalize(...e){return this.check(io(...e))},toLowerCase(){return this.
check(so())},toUpperCase(){return this.check(co())},slugify(){return this.check(uo())}})),go=N("ZodString",(e,t)=>{en.init(
e,t),Wc.init(e,t)},{email(e){return this.check(gc(Xc,e))},url(e){return this.check(Wi(ia,e))},jwt(e){return this.check(Ac(
fu,e))},emoji(e){return this.check(Sc(eu,e))},guid(e){return this.check(vc(Qc,e))},uuid(e){return this.check(yc(Zt,e))},
uuidv4(e){return this.check(_c(Zt,e))},uuidv6(e){return this.check(bc(Zt,e))},uuidv7(e){return this.check($c(Zt,e))},nanoid(e){
return this.check(zc(tu,e))},cuid(e){return this.check(wc(ru,e))},cuid2(e){return this.check(kc(nu,e))},ulid(e){return this.
check(Ic(ou,e))},base64(e){return this.check(jc(du,e))},base64url(e){return this.check(Nc(mu,e))},xid(e){return this.check(
Rc(iu,e))},ksuid(e){return this.check(Pc(au,e))},ipv4(e){return this.check(Ec(su,e))},ipv6(e){return this.check(Tc(cu,e))},
cidrv4(e){return this.check(xc(uu,e))},cidrv6(e){return this.check(Oc(lu,e))},e164(e){return this.check(Cc(pu,e))},datetime(e){
return this.check(Xi(Sr,e))},date(e){return this.check(Yi(zr,e))},time(e){return this.check(Qi(wr,e))},duration(e){return this.
check(ea(kr,e))}});function m(e){return Of(go,e)}var Ae=N("ZodStringFormat",(e,t)=>{Ne.init(e,t),Wc.init(e,t)}),Sr=N("Zo\
dISODateTime",(e,t)=>{$p.init(e,t),Ae.init(e,t)}),zr=N("ZodISODate",(e,t)=>{Sp.init(e,t),Ae.init(e,t)}),wr=N("ZodISOTime",
(e,t)=>{zp.init(e,t),Ae.init(e,t)}),kr=N("ZodISODuration",(e,t)=>{wp.init(e,t),Ae.init(e,t)}),Xc=N("ZodEmail",(e,t)=>{lp.
init(e,t),Ae.init(e,t)});function Yc(e){return gc(Xc,e)}var Qc=N("ZodGUID",(e,t)=>{cp.init(e,t),Ae.init(e,t)});function r$(e){
return vc(Qc,e)}var Zt=N("ZodUUID",(e,t)=>{up.init(e,t),Ae.init(e,t)});function n$(e){return yc(Zt,e)}function o$(e){return _c(
Zt,e)}function i$(e){return bc(Zt,e)}function a$(e){return $c(Zt,e)}var ia=N("ZodURL",(e,t)=>{pp.init(e,t),Ae.init(e,t)});
function vo(e){return Wi(ia,e)}function s$(e){return Wi(ia,{protocol:Oi,hostname:wm,...F.normalizeParams(e)})}var eu=N("\
ZodEmoji",(e,t)=>{fp.init(e,t),Ae.init(e,t)});function c$(e){return Sc(eu,e)}var tu=N("ZodNanoID",(e,t)=>{hp.init(e,t),Ae.
init(e,t)});function u$(e){return zc(tu,e)}var ru=N("ZodCUID",(e,t)=>{gp.init(e,t),Ae.init(e,t)});function l$(e){return wc(
ru,e)}var nu=N("ZodCUID2",(e,t)=>{vp.init(e,t),Ae.init(e,t)});function d$(e){return kc(nu,e)}var ou=N("ZodULID",(e,t)=>{
yp.init(e,t),Ae.init(e,t)});function m$(e){return Ic(ou,e)}var iu=N("ZodXID",(e,t)=>{_p.init(e,t),Ae.init(e,t)});function p$(e){
return Rc(iu,e)}var au=N("ZodKSUID",(e,t)=>{bp.init(e,t),Ae.init(e,t)});function f$(e){return Pc(au,e)}var su=N("ZodIPv4",
(e,t)=>{kp.init(e,t),Ae.init(e,t)});function h$(e){return Ec(su,e)}var fg=N("ZodMAC",(e,t)=>{Rp.init(e,t),Ae.init(e,t)});
function g$(e){return Nf(fg,e)}var cu=N("ZodIPv6",(e,t)=>{Ip.init(e,t),Ae.init(e,t)});function v$(e){return Tc(cu,e)}var uu=N(
"ZodCIDRv4",(e,t)=>{Pp.init(e,t),Ae.init(e,t)});function y$(e){return xc(uu,e)}var lu=N("ZodCIDRv6",(e,t)=>{Ep.init(e,t),
Ae.init(e,t)});function _$(e){return Oc(lu,e)}var du=N("ZodBase64",(e,t)=>{Tp.init(e,t),Ae.init(e,t)});function b$(e){return jc(
du,e)}var mu=N("ZodBase64URL",(e,t)=>{xp.init(e,t),Ae.init(e,t)});function $$(e){return Nc(mu,e)}var pu=N("ZodE164",(e,t)=>{
Op.init(e,t),Ae.init(e,t)});function S$(e){return Cc(pu,e)}var hg=N("ZodCreditCard",(e,t)=>{jp.init(e,t),Ae.init(e,t)});
function z$(e){return Cf(hg,e)}var gg=N("ZodIBAN",(e,t)=>{Np.init(e,t),Ae.init(e,t)});function w$(e){return Af(gg,e)}var fu=N(
"ZodJWT",(e,t)=>{Cp.init(e,t),Ae.init(e,t)});function k$(e){return Ac(fu,e)}var dn=N("ZodCustomStringFormat",(e,t)=>{Ap.
init(e,t),Ae.init(e,t)});function I$(e,t,n={}){return cn(dn,e,t,n)}function R$(e){return cn(dn,"hostname",zm,e)}function P$(e){
return cn(dn,"hex",Mm,e)}function E$(e){return cn(dn,"currency_code",Im,e)}function T$(e,t){let n=t?.enc??"hex",i=`${e}_${n}`,
r=Et[i];if(!r)throw new Error(`Unrecognized hash format: ${i}`);return cn(dn,i,r,t)}var yo=N("ZodNumber",(e,t)=>{Xs.init(
e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>bh(e,n,i,r),e.isFinite=!0},F.derived({minValue:e=>{let{minimum:t,exclusiveMinimum:n}=Ge(
e);return Math.max(t??Number.NEGATIVE_INFINITY,n??Number.NEGATIVE_INFINITY)},maxValue:e=>{let{maximum:t,exclusiveMaximum:n}=Ge(
e);return Math.min(t??Number.POSITIVE_INFINITY,n??Number.POSITIVE_INFINITY)},isInt:e=>{let{isInt:t,multipleOf:n}=Ge(e);return!!t||
!!n?.some(Number.isSafeInteger)},format:e=>Ge(e).format??null},{gt(e,t){return this.check(Lt(e,t))},gte(e,t){return this.
check(wt(e,t))},min(e,t){return this.check(wt(e,t))},lt(e,t){return this.check(Ut(e,t))},lte(e,t){return this.check(zt(e,
t))},max(e,t){return this.check(zt(e,t))},int(e){return this.check(Kc(e))},safe(e){return this.check(Kc(e))},positive(e){
return this.check(Lt(0,e))},nonnegative(e){return this.check(wt(0,e))},negative(e){return this.check(Ut(0,e))},nonpositive(e){
return this.check(zt(0,e))},multipleOf(e,t){return this.check(vr(e,t))},step(e,t){return this.check(vr(e,t))},finite(){return this}}));
function W(e){return Mf(yo,e)}var mn=N("ZodNumberFormat",(e,t)=>{Dp.init(e,t),yo.init(e,t)});function Kc(e){return Uf(mn,
e)}function x$(e){return Lf(mn,e)}function O$(e){return Vf(mn,e)}function j$(e){return Zf(mn,e)}function N$(e){return Ff(
mn,e)}var _o=N("ZodBoolean",(e,t)=>{Li.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>$h(e,n,i,r)});function oe(e){
return Jf(_o,e)}var bo=N("ZodBigInt",(e,t)=>{Ys.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Sh(e,n,i,r)},F.
derived({minValue:e=>Ge(e).minimum??null,maxValue:e=>Ge(e).maximum??null,format:e=>Ge(e).format??null},{gte(e,t){return this.
check(wt(e,t))},min(e,t){return this.check(wt(e,t))},gt(e,t){return this.check(Lt(e,t))},lt(e,t){return this.check(Ut(e,
t))},lte(e,t){return this.check(zt(e,t))},max(e,t){return this.check(zt(e,t))},positive(e){return this.check(Lt(BigInt(0),
e))},negative(e){return this.check(Ut(BigInt(0),e))},nonpositive(e){return this.check(zt(BigInt(0),e))},nonnegative(e){return this.
check(wt(BigInt(0),e))},multipleOf(e,t){return this.check(vr(e,t))}}));function C$(e){return Bf(bo,e)}var hu=N("ZodBigIn\
tFormat",(e,t)=>{Mp.init(e,t),bo.init(e,t)});function A$(e){return Gf(hu,e)}function D$(e){return Wf(hu,e)}var vg=N("Zod\
Symbol",(e,t)=>{qp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>zh(e,n,i,r)});function M$(e){return Xf(vg,e)}
var yg=N("ZodUndefined",(e,t)=>{Up.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>kh(e,n,i,r)});function q$(e){
return Yf(yg,e)}var _g=N("ZodNull",(e,t)=>{Lp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>wh(e,n,i,r)});function Ft(e){return Qf(
_g,e)}var bg=N("ZodAny",(e,t)=>{Vp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Ph(e,n,i,r)});function gu(){return eh(
bg)}var $g=N("ZodUnknown",(e,t)=>{Zp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Eh(e,n,i,r)});function ue(){
return th($g)}var Sg=N("ZodNever",(e,t)=>{Fp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Rh(e,n,i,r)});function vu(e){
return rh(Sg,e)}var zg=N("ZodVoid",(e,t)=>{Jp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Ih(e,n,i,r)});function U$(e){
return nh(zg,e)}var aa=N("ZodDate",(e,t)=>{Hp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Th(e,n,i,r),e.min=(n,i)=>e.check(
wt(n,i)),e.max=(n,i)=>e.check(zt(n,i))},F.derived({minDate:e=>{let{minimum:t}=Ge(e);return t?new Date(t):null},maxDate:e=>{
let{maximum:t}=Ge(e);return t?new Date(t):null}},{}));function L$(e){return oh(aa,e)}var wg=N("ZodArray",(e,t)=>{ln(),Kp.
init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Vh(e,n,i,r),e.element=t.element},{min(e,t){return this.check(Qt(
e,t))},nonempty(e){return this.check(Qt(1,e))},max(e,t){return this.check(an(e,t))},length(e,t){return this.check(sn(e,t))},
unwrap(){return this.element}});function M(e,t){return sh(wg,e,t)}function V$(e){let t=e._zod.def.shape;return ge(Object.
keys(t))}var sa=N("ZodObject",(e,t)=>{ln(),Gp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Zh(e,n,i,r),F.installLazyProp(
e,"shape",n=>n._zod.def.shape,!1)},{keyof(){return ge(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(F.
mergeDefs(this._zod.def,{catchall:e}))},passthrough(){return this.clone(F.mergeDefs(this._zod.def,{catchall:ue()}))},loose(){
return this.clone(F.mergeDefs(this._zod.def,{catchall:ue()}))},strict(){return this.clone(F.mergeDefs(this._zod.def,{catchall:vu()}))},
strip(){return this.clone(F.mergeDefs(this._zod.def,{catchall:void 0}))},extend(e){return F.extend(this,e)},safeExtend(e){
return F.safeExtend(this,e)},merge(e){return F.merge(this,e)},pick(e){return F.pick(this,e)},omit(e){return F.omit(this,
e)},partial(...e){return F.partial(ua,this,e[0])},exactPartial(...e){return F.partial(_u,this,e[0],"exactPartial")},required(...e){
return F.required(bu,this,e[0])}});function T(e,t){let n={type:"object",shape:e??{},...F.normalizeParams(t)};return new sa(
n)}function Z$(e,t){return new sa({type:"object",shape:e,catchall:vu(),...F.normalizeParams(t)})}function pe(e,t){return new sa(
{type:"object",shape:e,catchall:ue(),...F.normalizeParams(t)})}var ca=N("ZodUnion",(e,t)=>{Vi.init(e,t),we.init(e,t),e._zod.
processJSONSchema=(n,i,r)=>Zc(e,n,i,r),e.options=t.options});function ie(e,t){return new ca({type:"union",options:e,...F.
normalizeParams(t)})}var kg=N("ZodXor",(e,t)=>{ca.init(e,t),Wp.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Zc(e,n,i,r),e.
options=t.options});function F$(e,t){return new kg({type:"union",options:e,inclusive:!1,...F.normalizeParams(t)})}var Ig=N(
"ZodDiscriminatedUnion",(e,t)=>{ca.init(e,t),Yp.init(e,t)});function Ir(e,t,n){return new Ig({type:"union",options:t,discriminator:e,
...F.normalizeParams(n)})}var Rg=N("ZodIntersection",(e,t)=>{Qp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Fh(
e,n,i,r)});function At(e,t){return new Rg({type:"intersection",left:e,right:t})}var Pg=N("ZodTuple",(e,t)=>{ln(),Qs.init(
e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Jh(e,n,i,r)},{rest(e){return this.clone({...this._zod.def,rest:e})},
partial(){let e=this._zod.def;if(e.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing\
 refinements");return this.clone({...e,items:e.items.map(t=>new ua({type:"optional",innerType:t}))})}});function Eg(e,t,n){
let i=t instanceof _e,r=i?n:t,o=i?t:null;return new Pg({type:"tuple",items:e,rest:o,...F.normalizeParams(r)})}var fo=N("\
ZodRecord",(e,t)=>{ln(),ef.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Hh(e,n,i,r),e.keyType=t.keyType,e.valueType=
t.valueType});function ne(e,t,n){return!t||!t._zod?new fo({type:"record",keyType:m(),valueType:e,...F.normalizeParams(t)}):
new fo({type:"record",keyType:e,valueType:t,...F.normalizeParams(n)})}function J$(e,t,n){return new fo({type:"record",keyType:e,
valueType:t,...F.normalizeParams(n),partial:!0})}function H$(e,t,n){return new fo({type:"record",keyType:e,valueType:t,mode:"\
loose",...F.normalizeParams(n)})}var Tg=N("ZodMap",(e,t)=>{ln(),tf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Uh(
e,n,i,r),e.keyType=t.keyType,e.valueType=t.valueType,e.min=(...n)=>e.check(Vt(...n)),e.nonempty=n=>e.check(Vt(1,n)),e.max=
(...n)=>e.check(yr(...n)),e.size=(...n)=>e.check(on(...n))});function B$(e,t,n){return new Tg({type:"map",keyType:e,valueType:t,
...F.normalizeParams(n)})}var xg=N("ZodSet",(e,t)=>{ln(),rf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Lh(
e,n,i,r),e.min=(...n)=>e.check(Vt(...n)),e.nonempty=n=>e.check(Vt(1,n)),e.max=(...n)=>e.check(yr(...n)),e.size=(...n)=>e.
check(on(...n))});function K$(e,t){return new xg({type:"set",valueType:e,...F.normalizeParams(t)})}var ho=N("ZodEnum",(e,t)=>{
nf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(i,r,o)=>xh(e,i,r,o),e.enum=t.entries,e.options=[...e._zod.values];let n=new Set(
Object.keys(t.entries));e.extract=(i,r)=>{let o={};for(let a of i)if(n.has(a))o[a]=t.entries[a];else throw new Error(`Ke\
y ${a} not found in enum`);return new ho({...t,checks:[],...F.normalizeParams(r),entries:o})},e.exclude=(i,r)=>{let o={...t.
entries};for(let a of i)if(n.has(a))delete o[a];else throw new Error(`Key ${a} not found in enum`);return new ho({...t,checks:[],
...F.normalizeParams(r),entries:o})}});function ge(e,t){let n=Array.isArray(e)?Object.fromEntries(e.map(i=>[i,i])):e;return new ho(
{type:"enum",entries:n,...F.normalizeParams(t)})}function G$(e,t){return new ho({type:"enum",entries:e,...F.normalizeParams(t)})}var Og=N("ZodLiteral",(e,t)=>{of.init(e,
t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Oh(e,n,i,r),e.values=new Set(t.values),Object.defineProperty(e,"value",
{get(){if(t.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
return t.values[0]}})});function q(e,t){return new Og({type:"literal",values:Array.isArray(e)?e:[e],...F.normalizeParams(
t)})}var jg=N("ZodFile",(e,t)=>{af.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Ch(e,n,i,r),e.min=(n,i)=>e.check(
Vt(n,i)),e.max=(n,i)=>e.check(yr(n,i)),e.mime=(n,i)=>e.check(oo(Array.isArray(n)?n:[n],i))});function W$(e){return ch(jg,
e)}var Ng=N("ZodTransform",(e,t)=>{ln(),sf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>qh(e,n,i,r),e._zod.parse=
(n,i)=>{if(i.direction==="backward")throw new hr(e.constructor.name);n.addIssue=o=>{if(typeof o=="string")n.issues.push(
F.issue(o,n.value,t));else{let a=o;a.fatal&&(a.continue=!1),a.code??(a.code="custom"),"input"in a||(a.input=n.value),a.inst??
(a.inst=e),n.issues.push(F.issue(a))}};let r=t.transform(n.value,n);return r instanceof Promise?r.then(o=>(n.value=o,n)):
(n.value=r,n)}});function yu(e){return new Ng({type:"transform",transform:e})}var ua=N("ZodOptional",(e,t)=>{ec.init(e,t),
we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Fc(e,n,i,r),e.unwrap=()=>e._zod.def.innerType});function ce(e){return new ua(
{type:"optional",innerType:e})}var _u=N("ZodExactOptional",(e,t)=>{cf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Fc(
e,n,i,r),e.unwrap=()=>e._zod.def.innerType});function Cg(e){return new _u({type:"optional",innerType:e})}var Ag=N("ZodNu\
llable",(e,t)=>{uf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Bh(e,n,i,r),e.unwrap=()=>e._zod.def.innerType});
function oa(e){return new Ag({type:"nullable",innerType:e})}function X$(e){return ce(oa(e))}var Dg=N("ZodDefault",(e,t)=>{
lf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Wh(e,n,i,r),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=
e.unwrap});function Mg(e,t){return new Dg({type:"default",innerType:e,get defaultValue(){return typeof t=="function"?t():
F.shallowClone(t)}})}var qg=N("ZodPrefault",(e,t)=>{df.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Xh(e,n,i,
r),e.unwrap=()=>e._zod.def.innerType});function Ug(e,t){return new qg({type:"prefault",innerType:e,get defaultValue(){return typeof t==
"function"?t():F.shallowClone(t)}})}var bu=N("ZodNonOptional",(e,t)=>{mf.init(e,t),we.init(e,t),e._zod.processJSONSchema=
(n,i,r)=>Kh(e,n,i,r),e.unwrap=()=>e._zod.def.innerType});function Lg(e,t){return new bu({type:"nonoptional",innerType:e,
...F.normalizeParams(t)})}var Vg=N("ZodSuccess",(e,t)=>{pf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Ah(e,
n,i,r),e.unwrap=()=>e._zod.def.innerType});function Y$(e){return new Vg({type:"success",innerType:e})}var Zg=N("ZodCatch",
(e,t)=>{ff.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Yh(e,n,i,r),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=
e.unwrap});function Fg(e,t){return new Zg({type:"catch",innerType:e,catchValue:typeof t=="function"?t:F.constantCatch(t)})}var Jg=N("ZodNaN",(e,t)=>{hf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>jh(e,n,i,r)});function Q$(e){return ah(
Jg,e)}var la=N("ZodPipe",(e,t)=>{tc.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Qh(e,n,i,r),e.in=t.in,e.out=
t.out});function Gc(e,t){return new la({type:"pipe",in:e,out:t})}var da=N("ZodCodec",(e,t)=>{la.init(e,t),Zi.init(e,t)});
function eS(e,t,n){return new da({type:"pipe",in:e,out:t,transform:n.decode,reverseTransform:n.encode})}function tS(e){let t=e.
_zod.def;return new da({type:"pipe",in:t.out,out:t.in,transform:t.reverseTransform,reverseTransform:t.transform})}var Hg=N(
"ZodPreprocess",(e,t)=>{la.init(e,t),gf.init(e,t)}),Bg=N("ZodReadonly",(e,t)=>{vf.init(e,t),we.init(e,t),e._zod.processJSONSchema=
(n,i,r)=>eg(e,n,i,r),e.unwrap=()=>e._zod.def.innerType});function Kg(e){return new Bg({type:"readonly",innerType:e})}var Gg=N(
"ZodTemplateLiteral",(e,t)=>{yf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Nh(e,n,i,r)});function rS(e,t){
return new Gg({type:"template_literal",parts:e,...F.normalizeParams(t)})}var Wg=N("ZodLazy",(e,t)=>{Fi.init(e,t),we.init(
e,t),e._zod.processJSONSchema=(n,i,r)=>rg(e,n,i,r),e.unwrap=()=>e._zod.def.getter()});function Rr(e){return new Wg({type:"\
lazy",getter:e})}var Xg=N("ZodPromise",(e,t)=>{bf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>tg(e,n,i,r),e.
unwrap=()=>e._zod.def.innerType});function nS(e){return new Xg({type:"promise",innerType:e})}var Yg=N("ZodFunction",(e,t)=>{
_f.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Mh(e,n,i,r)});function oS(e){return new Yg({type:"function",
input:Array.isArray(e?.input)?Eg(e?.input):e?.input??M(ue()),output:e?.output??ue()})}var ma=N("ZodCustom",(e,t)=>{$f.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Dh(e,n,i,r)});function iS(e){let t=new De(
{check:"custom"});return t._zod.check=e,t}function aS(e,t){return uh(ma,e??(()=>!0),t)}function Qg(e,t={}){return lh(ma,
e,t)}function ev(e,t){return dh(e,t)}var sS=mh,cS=ph,tv=N("ZodInstanceOf",(e,t)=>{ma.init(e,t)},{properties(e,t){return this.
check(no(e,t))}});function uS(e,t={}){let n=new tv({type:"custom",check:"custom",fn:i=>i instanceof e,abort:!0,...F.normalizeParams(
t)});return n._zod.bag.Class=e,n._zod.check=i=>{i.value instanceof e||i.issues.push({code:"invalid_type",expected:e.name,
input:i.value,inst:n,path:[...n._zod.def.path??[]]})},n}var lS=(...e)=>fh({Codec:da,Boolean:_o,String:go},...e);function dS(e){let t=Rr(()=>ie([m(e),W(),oe(),Ft(),M(t),ne(m(),t)]));
return t}function tr(e,t){return new Hg({type:"pipe",in:yu(e),out:t})}var nv={invalid_type:"invalid_type",too_big:"too_big",too_small:"too_small",invalid_format:"invalid_format",not_multiple_of:"\
not_multiple_of",unrecognized_keys:"unrecognized_keys",invalid_union:"invalid_union",invalid_key:"invalid_key",invalid_element:"\
invalid_element",invalid_value:"invalid_value",custom:"custom"};function fP(e){Ze({customError:e})}function hP(){return Ze().
customError}var rv;rv||(rv={});var Tt={};Gt(Tt,{ZodISODate:()=>zr,ZodISODateTime:()=>Sr,ZodISODuration:()=>kr,ZodISOTime:()=>wr,date:()=>vP,datetime:()=>gP,
duration:()=>_P,time:()=>yP});function gP(e){return Xi(Sr,e)}function vP(e){return Yi(zr,e)}function yP(e){return Qi(wr,e)}function _P(e){return ea(kr,
e)}var ae={...$o,...Hc,iso:Tt},bP=new Set(["$schema","$ref","$defs","definitions","$id","id","$comment","$anchor","$vocabul\
ary","$dynamicRef","$dynamicAnchor","type","enum","const","anyOf","oneOf","allOf","not","properties","required","additio\
nalProperties","patternProperties","propertyNames","minProperties","maxProperties","items","prefixItems","additionalItem\
s","minItems","maxItems","uniqueItems","contains","minContains","maxContains","minLength","maxLength","pattern","format",
"minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf","description","default","contentEncoding","conten\
tMediaType","contentSchema","unevaluatedItems","unevaluatedProperties","if","then","else","dependentSchemas","dependentR\
equired","nullable","readOnly"]);function $P(e,t){let n=e.$schema;return n==="https://json-schema.org/draft/2020-12/sche\
ma"?"draft-2020-12":n==="http://json-schema.org/draft-07/schema#"?"draft-7":n==="http://json-schema.org/draft-04/schema#"?
"draft-4":t??"draft-2020-12"}function mS(e,t){return e.map((n,i)=>i<t?n:n.optional())}function SP(e){return e.replace(/~1/g,
"/").replace(/~0/g,"~")}function zP(e,t){if(!e.startsWith("#"))throw new Error("External $ref is not supported, only loc\
al refs (#/...) are allowed");let n=e.slice(1).split("/").filter(Boolean);if(n.length===0)return t.rootSchema;let i=t.version===
"draft-2020-12"?"$defs":"definitions";if(n[0]===i){let r=n[1]===void 0?void 0:SP(n[1]);if(!r||!t.defs[r])throw new Error(
`Reference not found: ${e}`);return t.defs[r]}throw new Error(`Reference not found: ${e}`)}function wP(e,t){return ae.transform(
i=>i).check(i=>{let r=i.value;if(typeof r!="object"||r===null||Array.isArray(r))return;let o=Object.getOwnPropertyNames(
r);if(t.minProperties!==void 0&&o.length<t.minProperties&&i.issues.push({origin:"object",code:"too_small",minimum:t.minProperties,
inclusive:!0,message:`Too small: expected object to have >=${t.minProperties} properties`,input:r,inst:e,continue:!0}),t.
maxProperties!==void 0&&o.length>t.maxProperties&&i.issues.push({origin:"object",code:"too_big",maximum:t.maxProperties,
inclusive:!0,message:`Too big: expected object to have <=${t.maxProperties} properties`,input:r,inst:e,continue:!0}),t.keySchema)
for(let a of o){let s=t.keySchema.safeParse(a);s.success||i.issues.push({code:"invalid_key",origin:"record",issues:s.error.
issues,input:a,path:[a],continue:!0})}}).pipe(e)}function ov(e,t){if(e===null)return"z";let n=typeof e;if(n!=="object"){
if(n==="number"&&Number.isNaN(e))return null;let i=String(e);return`${n[0]}${i.length}:${i}`}if(t.has(e))return null;t.add(
e);try{if(Array.isArray(e)){let o=[];for(let a of e){let s=ov(a,t);if(s===null)return null;o.push(s)}return`a${o.length}\
:[${o.join(",")}]`}let i=Object.keys(e).sort(),r=[];for(let o of i){let a=ov(e[o],t);if(a===null)return null;r.push(`${o.
length}:${o}=${a}`)}return`o${r.length}:{${r.join(",")}}`}finally{t.delete(e)}}var kP=new Set(["items","prefixItems","ad\
ditionalItems","additionalProperties","contains","propertyNames","not","if","then","else","allOf","anyOf","oneOf","uneva\
luatedItems","unevaluatedProperties","contentSchema"]),IP=new Set(["properties","patternProperties","dependentSchemas","\
dependencies","$defs","definitions"]);function pa(e){return typeof e!="object"||e===null?!1:Array.isArray(e)?e.some(pa):
typeof e.$ref=="string"?!0:Object.entries(e).some(([t,n])=>kP.has(t)?pa(n):!IP.has(t)||typeof n!="object"||n===null?!1:Object.
values(n).some(pa))}function pS(e){return e===1?"element":"elements"}function RP(e,t){return ae.transform(i=>i).check(i=>{
let r=i.value;if(Array.isArray(r)){if(t.uniqueItems===!0){let o=new Map;for(let a=0;a<r.length;a++){let s=ov(r[a],new Set);
if(s===null)continue;let c=o.get(s);if(c===void 0){o.set(s,a);continue}i.issues.push({code:"custom",message:`Array items\
 must be unique: element at index ${a} duplicates the one at index ${c}`,input:r,path:[a],continue:!0})}}if(t.containsSchema){
let o=t.minContains??1,a=t.maxContains!==void 0?t.maxContains+1:Number.POSITIVE_INFINITY,s=0;for(let c of r)if(t.containsSchema.
safeParse(c).success&&++s>=a)break;s<o&&i.issues.push({code:"custom",message:`Array must contain at least ${o} matching ${pS(
o)}; found ${s}`,input:r,continue:!0}),t.maxContains!==void 0&&s>t.maxContains&&i.issues.push({code:"custom",message:`Ar\
ray must contain at most ${t.maxContains} matching ${pS(t.maxContains)}`,input:r,continue:!0})}}}).pipe(e)}function fS(e,t){
if(e!==!1)return e===void 0||e===!0?ae.any():pt(e,t)}var PP=/^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
function hS(e,t){if(e.not!==void 0){if(typeof e.not=="object"&&Object.keys(e.not).length===0)return ae.never();throw new Error(
"not is not supported in Zod (except { not: {} } for never)")}if(e.unevaluatedItems!==void 0)throw new Error("unevaluate\
dItems is not supported");if(e.unevaluatedProperties!==void 0)throw new Error("unevaluatedProperties is not supported");
if(e.if!==void 0||e.then!==void 0||e.else!==void 0)throw new Error("Conditional schemas (if/then/else) are not supported");
if(e.dependentSchemas!==void 0||e.dependentRequired!==void 0)throw new Error("dependentSchemas and dependentRequired are\
 not supported");if(e.$ref){let r=e.$ref;if(t.refs.has(r))return t.refs.get(r);if(t.processing.has(r))return ae.lazy(()=>{
if(!t.refs.has(r))throw new Error(`Circular reference not resolved: ${r}`);return t.refs.get(r)});t.processing.add(r);let o=zP(
r,t),a=pt(o,t);return t.refs.set(r,a),t.processing.delete(r),a}if(e.enum!==void 0){let r=e.enum;if(t.version==="openapi-\
3.0"&&e.nullable===!0&&r.length===1&&r[0]===null)return ae.null();if(r.length===0)return ae.never();if(r.length===1)return ae.
literal(r[0]);if(r.every(a=>typeof a=="string"))return ae.enum(r);let o=r.map(a=>ae.literal(a));return o.length<2?o[0]:ae.
union([o[0],o[1],...o.slice(2)])}if(e.const!==void 0)return ae.literal(e.const);let n=e.type;if(Array.isArray(n)){let r=n.
map(o=>{let a={...e,type:o};return hS(a,t)});return r.length===0?ae.never():r.length===1?r[0]:ae.union(r)}if(!n)return ae.
any();let i;switch(n){case"string":{let r=ae.string();if(e.format){let o=e.format;o==="email"?r=r.check(ae.email()):o===
"uri"||o==="uri-reference"?r=r.check(ae.url()):o==="uuid"||o==="guid"?r=r.check(ae.uuid()):o==="date-time"?r=r.check(ae.
iso.datetime({offset:!0})):o==="date"?r=r.check(ae.iso.date()):o==="time"?r=r.check(ae.regex(PP)):o==="duration"?r=r.check(
ae.iso.duration()):o==="hostname"?r=r.check(ae.hostname()):o==="ipv4"?r=r.check(ae.ipv4()):o==="ipv6"?r=r.check(ae.ipv6()):
o==="mac"?r=r.check(ae.mac()):o==="cidr"?r=r.check(ae.cidrv4()):o==="cidr-v6"?r=r.check(ae.cidrv6()):o==="base64"?r=r.check(
ae.base64()):o==="base64url"?r=r.check(ae.base64url()):o==="e164"?r=r.check(ae.e164()):o==="credit_card"?r=r.check(ae.creditCard()):
o==="iban"?r=r.check(ae.iban()):o==="jwt"?r=r.check(ae.jwt()):o==="emoji"?r=r.check(ae.emoji()):o==="nanoid"?r=r.check(ae.
nanoid()):o==="cuid"?r=r.check(ae.cuid()):o==="cuid2"?r=r.check(ae.cuid2()):o==="ulid"?r=r.check(ae.ulid()):o==="xid"?r=
r.check(ae.xid()):o==="ksuid"&&(r=r.check(ae.ksuid()))}typeof e.minLength=="number"&&(r=r.min(e.minLength)),typeof e.maxLength==
"number"&&(r=r.max(e.maxLength)),e.pattern&&(r=r.regex(new RegExp(e.pattern))),i=r;break}case"number":case"integer":{let r=n===
"integer"?ae.number().int():ae.number();typeof e.minimum=="number"&&e.exclusiveMinimum!==!0&&(r=r.min(e.minimum)),typeof e.
maximum=="number"&&e.exclusiveMaximum!==!0&&(r=r.max(e.maximum)),typeof e.exclusiveMinimum=="number"?r=r.gt(e.exclusiveMinimum):
e.exclusiveMinimum===!0&&typeof e.minimum=="number"&&(r=r.gt(e.minimum)),typeof e.exclusiveMaximum=="number"?r=r.lt(e.exclusiveMaximum):
e.exclusiveMaximum===!0&&typeof e.maximum=="number"&&(r=r.lt(e.maximum)),typeof e.multipleOf=="number"&&(r=r.multipleOf(
e.multipleOf)),i=r;break}case"boolean":{i=ae.boolean();break}case"null":{i=ae.null();break}case"object":{let r={},o=e.properties||
{},a=new Set(e.required||[]),s=typeof e.additionalProperties=="object"?pt(e.additionalProperties,t):void 0;for(let[d,f]of Object.
entries(o)){let g=pt(f,t);tt(r,d,a.has(d)?g:g.optional())}if(e.patternProperties){let d=e.patternProperties,f=Object.keys(
d),g=[];for(let y of f){let b=pt(d[y],t),v=ae.string().regex(new RegExp(y));g.push(ae.looseRecord(v,b))}let h=[];if(Object.
keys(r).length>0&&h.push(ae.object(r).passthrough()),h.push(...g),h.length===0)i=ae.object({}).passthrough();else if(h.length===
1)i=h[0];else{let y=ae.intersection(h[0],h[1]);for(let b=2;b<h.length;b++)y=ae.intersection(y,h[b]);i=y}if(e.additionalProperties===
!1){let y=Object.keys(r),b=f.map(k=>new RegExp(k)),v=i;i=i.check(k=>{if(!Rt(k.value))return;let S=[];for(let P of Object.
keys(k.value))y.includes(P)||b.some(j=>j.test(P))||S.push(P);S.length&&k.issues.push({code:"unrecognized_keys",keys:S,input:k.
value,inst:v})})}}else{let d=ae.object(r);e.additionalProperties===!1?i=d.strict():s?i=d.catchall(s):i=d.passthrough()}let c=e.
propertyNames!==void 0&&e.propertyNames!==!0,u=typeof e.minProperties=="number"?e.minProperties:void 0,l=typeof e.maxProperties==
"number"?e.maxProperties:void 0;if(c||u!==void 0||l!==void 0){let d;if(c){let f=typeof e.propertyNames=="object"&&e.propertyNames.
type===void 0?{type:"string",...e.propertyNames}:e.propertyNames;d=pt(f,t)}i=wP(i,{keySchema:d,minProperties:u,maxProperties:l})}
break}case"array":{let r=e.prefixItems,o=e.items;if(r&&Array.isArray(r)){let a=typeof e.minItems=="number"?e.minItems:0,
s=r.map(d=>pt(d,t)),c=mS(s,a),u=Array.isArray(o)?void 0:fS(o,t),l=ae.tuple(c);i=u?l.rest(u):l,typeof e.minItems=="number"&&
(i=i.check(ae.minLength(e.minItems))),typeof e.maxItems=="number"&&(i=i.check(ae.maxLength(e.maxItems)))}else if(Array.isArray(
o)){let a=typeof e.minItems=="number"?e.minItems:0,s=o.map(d=>pt(d,t)),c=mS(s,a),u=fS(e.additionalItems,t),l=ae.tuple(c);
i=u?l.rest(u):l,typeof e.minItems=="number"&&(i=i.check(ae.minLength(e.minItems))),typeof e.maxItems=="number"&&(i=i.check(
ae.maxLength(e.maxItems)))}else if(o!==void 0){let a=pt(o,t),s=ae.array(a);typeof e.minItems=="number"&&(s=s.min(e.minItems)),
typeof e.maxItems=="number"&&(s=s.max(e.maxItems)),i=s}else i=ae.array(ae.any());(e.uniqueItems===!0||e.contains!==void 0)&&
(i=RP(i,{uniqueItems:e.uniqueItems===!0,containsSchema:e.contains!==void 0?pt(e.contains,t):void 0,minContains:typeof e.
minContains=="number"?e.minContains:void 0,maxContains:typeof e.maxContains=="number"?e.maxContains:void 0}));break}default:
throw new Error(`Unsupported type: ${n}`)}return i}function pt(e,t){if(typeof e=="boolean")return e?ae.any():ae.never();
let n=hS(e,t),i=e.type||e.enum!==void 0||e.const!==void 0;if(e.anyOf&&Array.isArray(e.anyOf)){let s=e.anyOf.map(u=>pt(u,
t)),c=ae.union(s);n=i?ae.intersection(n,c):c}if(e.oneOf&&Array.isArray(e.oneOf)){let s=e.oneOf.map(u=>pt(u,t)),c=ae.xor(
s);n=i?ae.intersection(n,c):c}if(e.allOf&&Array.isArray(e.allOf))if(e.allOf.length===0)n=i?n:ae.any();else{let s=i?n:pt(
e.allOf[0],t),c=i?0:1;for(let u=c;u<e.allOf.length;u++)s=ae.intersection(s,pt(e.allOf[u],t));n=s}e.nullable===!0&&t.version===
"openapi-3.0"&&(n=ae.nullable(n)),e.readOnly===!0&&(n=ae.readonly(n)),e.default!==void 0&&(n=n.default(e.default));let r={},
o=["$id","id","$comment","$anchor","$vocabulary","$dynamicRef","$dynamicAnchor"];for(let s of o)s in e&&(r[s]=e[s]);let a=[
"contentEncoding","contentMediaType","contentSchema"];for(let s of a)s in e&&(r[s]=e[s]);if(e.type==="object"&&e.$ref===
void 0){e.propertyNames!==void 0&&!pa(e.propertyNames)&&(r.propertyNames=e.propertyNames);for(let s of["minProperties","\
maxProperties"])e[s]!==void 0&&(r[s]=e[s])}if(e.type==="array"&&e.$ref===void 0){e.contains!==void 0&&!pa(e.contains)&&(r.
contains=e.contains);for(let s of["uniqueItems","minContains","maxContains"])e[s]!==void 0&&(r[s]=e[s])}for(let s of Object.
keys(e))bP.has(s)||tt(r,s,e[s]);return Object.keys(r).length>0&&t.registry.add(n,r),e.description&&(n=n.describe(e.description)),
n}function gS(e,t){if(typeof e=="boolean")return e?ae.any():ae.never();let n;try{n=JSON.parse(JSON.stringify(e))}catch{throw new Error(
"fromJSONSchema input is not valid JSON (possibly cyclic); use $defs/$ref for recursive schemas")}let i=$P(n,t?.defaultTarget),
r=n.$defs||n.definitions||{},o={version:i,defs:r,refs:new Map,processing:new Set,rootSchema:n,registry:t?.registry??rt};
return pt(n,o)}var vS=Symbol("z.visit/resolving");function fa(e,t){let n=typeof t=="function"?t:(a,s)=>{let c=t[a._zod.def.type];return c?
c(a,s):a},i=new Map;function r(a){let s=i.get(a);if(s===vS)return new Fi({type:"lazy",getter:()=>i.get(a)});if(s!==void 0)
return s;i.set(a,vS);let c=o(a),u=n(c,c!==a);return i.set(a,u),u}function o(a){let s=a._zod.def,c=s.type;switch(c){case"\
object":{let u=s.shape,l=Object.keys(u),d=!1,f={};for(let h of l){let y=r(u[h]);y!==u[h]&&(d=!0),f[h]=y}let g=s.catchall;
return s.catchall&&(g=r(s.catchall),g!==s.catchall&&(d=!0)),d?je(a,{...s,shape:f,catchall:g}):a}case"array":{let u=r(s.element);
return u===s.element?a:je(a,{...s,element:u})}case"tuple":{let u=s.items,l=!1,d=[];for(let g of u){let h=r(g);h!==g&&(l=
!0),d.push(h)}let f=s.rest;return s.rest&&(f=r(s.rest),f!==s.rest&&(l=!0)),l?je(a,{...s,items:d,rest:f}):a}case"record":case"\
map":{let u=r(s.keyType),l=r(s.valueType);return u===s.keyType&&l===s.valueType?a:je(a,{...s,keyType:u,valueType:l})}case"\
set":{let u=r(s.valueType);return u===s.valueType?a:je(a,{...s,valueType:u})}case"union":{let u=s.options,l=!1,d=[];for(let f of u){
let g=r(f);g!==f&&(l=!0),d.push(g)}return l?je(a,{...s,options:d}):a}case"intersection":{let u=r(s.left),l=r(s.right);return u===
s.left&&l===s.right?a:je(a,{...s,left:u,right:l})}case"optional":case"nullable":case"default":case"prefault":case"catch":case"\
readonly":case"nonoptional":case"promise":case"success":{let u=r(s.innerType);return u===s.innerType?a:je(a,{...s,innerType:u})}case"\
pipe":{let u=r(s.in),l=r(s.out);return u===s.in&&l===s.out?a:je(a,{...s,in:u,out:l})}case"function":{let u=r(s.input),l=r(
s.output);return u===s.input&&l===s.output?a:je(a,{...s,input:u,output:l})}case"lazy":{let u=s.getter,{_cachedInner:l,...d}=s;
return je(a,{...d,getter:()=>r(u())})}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigi\
nt":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enu\
m":case"literal":case"file":case"transform":case"custom":return a;default:return a}}return r(e)}function yS(e){return fa(e,{object:t=>t.partial(),union:t=>{let n=t._zod.def;return n.discriminator===void 0?t:ie(n.options)}})}function EP(e,t){if(!t?.length)return e;let n=e._zod.def;return je(e,jt(n,{checks:[...n.checks??[],...t]}),{parent:!0})}
function _S(e){return EP(e.out,e.checks)}function TP(e){return e.in._zod.traits.has("$ZodTransform")?_S(e):e.in}function bS(e){
return fa(e,{pipe:t=>TP(t._zod.def),default:(t,n)=>n?ce(t._zod.def.innerType):t,catch:(t,n)=>n?t._zod.def.innerType:t})}
function $S(e){return fa(e,{pipe:t=>_S(t._zod.def),prefault:(t,n)=>n?t._zod.def.innerType:t})}var ha={};Gt(ha,{bigint:()=>NP,boolean:()=>jP,date:()=>CP,number:()=>OP,string:()=>xP});function xP(e){return jf(go,e)}function OP(e){return qf(yo,e)}function jP(e){return Hf(_o,e)}function NP(e){return Kf(bo,
e)}function CP(e){return ih(aa,e)}var fn="2025-11-25";var $u=[fn,"2025-06-18","2025-03-26","2024-11-05","2024-10-07"],Su="io.modelcontextprotocol/related-task",nr="io.modelco\
ntextprotocol/protocolVersion",So="io.modelcontextprotocol/clientInfo",Jt="io.modelcontextprotocol/serverInfo",or="io.mo\
delcontextprotocol/clientCapabilities",hn="io.modelcontextprotocol/subscriptionId",Er="io.modelcontextprotocol/logLevel";var gn="2.0";var Pr=Rr(()=>ie([m(),W(),oe(),Ft(),ne(m(),Pr),M(Pr)])),Fe=ne(m(),Pr),iv=M(Pr),ga=ie([m(),W().int()]),va=m(),zu=T({ttl:W().
optional()}),wu=T({taskId:m()}),ya=pe({progressToken:ga.optional(),[Su]:wu.optional()}),Qe=T({_meta:ya.optional()}),vn=Qe.
extend({task:zu.optional()}),Je=T({method:m(),params:Qe.loose().optional()}),at=T({_meta:ya.optional()}),st=T({method:m(),
params:at.loose().optional()}),_a=pe({get[Jt](){return ko.optional().catch(void 0)}}),He=pe({_meta:_a.optional()}),Tr=ie(
[m(),W().int()]),ba=T({jsonrpc:q(gn),id:Tr,...Je.shape}).strict(),$a=T({jsonrpc:q(gn),...st.shape}).strict(),zo=T({jsonrpc:q(
gn),id:Tr,result:He}).strict(),wo=T({jsonrpc:q(gn),id:Tr.optional(),error:T({code:W().int(),message:m(),data:ue().optional()})}).
strict(),Sa=ie([ba,$a,zo,wo]),av=ie([zo,wo]),za=He.strict(),ku=at.extend({requestId:Tr.optional(),reason:m().optional()}),
wa=st.extend({method:q("notifications/cancelled"),params:ku}),Iu=T({src:m(),mimeType:m().optional(),sizes:M(m()).optional(),
theme:ge(["light","dark"]).optional()}),xr=T({icons:M(Iu).optional()}),rr=T({name:m(),title:m().optional()}),ko=rr.extend(
{...rr.shape,...xr.shape,version:m(),websiteUrl:m().optional(),description:m().optional()}),AP=At(T({applyDefaults:oe().
optional()}),Fe),DP=tr(e=>e&&typeof e=="object"&&!Array.isArray(e)&&Object.keys(e).length===0?{form:{}}:e,At(T({form:AP.
optional(),url:Fe.optional()}),Fe.optional())),Ru=pe({list:Fe.optional(),cancel:Fe.optional(),requests:pe({sampling:pe({
createMessage:Fe.optional()}).optional(),elicitation:pe({create:Fe.optional()}).optional()}).optional()}),Pu=pe({list:Fe.
optional(),cancel:Fe.optional(),requests:pe({tools:pe({call:Fe.optional()}).optional()}).optional()}),Eu=T({experimental:ne(
m(),Fe).optional(),sampling:T({context:Fe.optional(),tools:Fe.optional()}).optional(),elicitation:DP.optional(),roots:T(
{listChanged:oe().optional()}).optional(),tasks:Ru.optional(),extensions:ne(m(),Fe).optional()}),Tu=Qe.extend({protocolVersion:m(),
capabilities:Eu,clientInfo:ko}),xu=Je.extend({method:q("initialize"),params:Tu}),ka=T({experimental:ne(m(),Fe).optional(),
logging:Fe.optional(),completions:Fe.optional(),prompts:T({listChanged:oe().optional()}).optional(),resources:T({subscribe:oe().
optional(),listChanged:oe().optional()}).optional(),tools:T({listChanged:oe().optional()}).optional(),tasks:Pu.optional(),
extensions:ne(m(),Fe).optional()}),Ou=He.extend({protocolVersion:m(),capabilities:ka,serverInfo:ko,instructions:m().optional()}),
ju=st.extend({method:q("notifications/initialized"),params:at.optional()}),Nu=Je.extend({method:q("server/discover"),params:Qe.
optional()}),Cu=He.extend({supportedVersions:M(m()),capabilities:ka,instructions:m().optional()}),Ia=Je.extend({method:q(
"ping"),params:Qe.optional()}),Au=T({progress:W(),total:ce(W()),message:ce(m())}),Du=T({...at.shape,...Au.shape,progressToken:ga}),
Ra=st.extend({method:q("notifications/progress"),params:Du}),Mu=Qe.extend({cursor:va.optional()}),Or=Je.extend({params:Mu.
optional()}),jr=He.extend({nextCursor:va.optional()}),Pa=T({uri:m(),mimeType:ce(m()),_meta:ne(m(),ue()).optional()}),Ea=Pa.
extend({text:m()}),sv=m().refine(e=>{try{return atob(e),!0}catch{return!1}},{message:"Invalid Base64 string"}),Ta=Pa.extend(
{blob:sv}),Nr=ge(["user","assistant"]),ir=T({audience:M(Nr).optional(),priority:W().min(0).max(1).optional(),lastModified:Tt.
datetime({offset:!0}).optional()}),xa=T({...rr.shape,...xr.shape,uri:m(),description:ce(m()),mimeType:ce(m()),size:ce(W()),
annotations:ir.optional(),_meta:ce(pe({}))}),qu=T({...rr.shape,...xr.shape,uriTemplate:m(),description:ce(m()),mimeType:ce(
m()),annotations:ir.optional(),_meta:ce(pe({}))}),Uu=Or.extend({method:q("resources/list")}),Lu=jr.extend({resources:M(xa)}),
Vu=Or.extend({method:q("resources/templates/list")}),Zu=jr.extend({resourceTemplates:M(qu)}),Io=Qe.extend({uri:m()}),Fu=Io,
Ju=Je.extend({method:q("resources/read"),params:Fu}),Hu=He.extend({contents:M(ie([Ea,Ta]))}),Bu=st.extend({method:q("not\
ifications/resources/list_changed"),params:at.optional()}),Ku=Io,Gu=Je.extend({method:q("resources/subscribe"),params:Ku}),
Wu=Io,Xu=Je.extend({method:q("resources/unsubscribe"),params:Wu}),Oa=T({toolsListChanged:oe().optional(),promptsListChanged:oe().
optional(),resourcesListChanged:oe().optional(),resourceSubscriptions:M(m()).optional()}),Yu=Qe.extend({notifications:Oa}),
Qu=Je.extend({method:q("subscriptions/listen"),params:Yu}),el=at.extend({notifications:Oa}),tl=st.extend({method:q("noti\
fications/subscriptions/acknowledged"),params:el}),rl=_a.extend({[hn]:Tr}),nl=He.extend({_meta:rl}),ol=at.extend({uri:m()}),
il=st.extend({method:q("notifications/resources/updated"),params:ol}),al=T({name:m(),description:ce(m()),required:ce(oe())}),
sl=T({...rr.shape,...xr.shape,description:ce(m()),arguments:ce(M(al)),_meta:ce(pe({}))}),cl=Or.extend({method:q("prompts\
/list")}),ul=jr.extend({prompts:M(sl)}),ll=Qe.extend({name:m(),arguments:ne(m(),m()).optional()}),dl=Je.extend({method:q(
"prompts/get"),params:ll}),Ro=T({type:q("text"),text:m(),annotations:ir.optional(),_meta:ne(m(),ue()).optional()}),Po=T(
{type:q("image"),data:sv,mimeType:m(),annotations:ir.optional(),_meta:ne(m(),ue()).optional()}),Eo=T({type:q("audio"),data:sv,
mimeType:m(),annotations:ir.optional(),_meta:ne(m(),ue()).optional()}),ml=T({type:q("tool_use"),name:m(),id:m(),input:ne(
m(),ue()),_meta:ne(m(),ue()).optional()}),pl=T({type:q("resource"),resource:ie([Ea,Ta]),annotations:ir.optional(),_meta:ne(
m(),ue()).optional()}),fl=xa.extend({type:q("resource_link")}),To=ie([Ro,Po,Eo,fl,pl]),hl=T({role:Nr,content:To}),gl=He.
extend({description:m().optional(),messages:M(hl)}),vl=st.extend({method:q("notifications/prompts/list_changed"),params:at.
optional()}),yl=T({title:m().optional(),readOnlyHint:oe().optional(),destructiveHint:oe().optional(),idempotentHint:oe().
optional(),openWorldHint:oe().optional()}),_l=T({taskSupport:ge(["required","optional","forbidden"]).optional()}),ja=T({
...rr.shape,...xr.shape,description:m().optional(),inputSchema:T({type:q("object"),properties:ne(m(),Pr).optional(),required:M(
m()).optional()}).catchall(ue()),outputSchema:pe({$schema:m().optional()}).optional(),annotations:yl.optional(),execution:_l.
optional(),_meta:ne(m(),ue()).optional()}),bl=Or.extend({method:q("tools/list")}),$l=jr.extend({tools:M(ja)}),Na=He.extend(
{content:M(To).default([]),structuredContent:ue().optional(),isError:oe().optional()}),cv=Na.or(He.extend({toolResult:ue()})),
Sl=vn.extend({name:m(),arguments:ne(m(),ue()).optional()}),zl=Je.extend({method:q("tools/call"),params:Sl}),wl=st.extend(
{method:q("notifications/tools/list_changed"),params:at.optional()}),uv=T({autoRefresh:oe().default(!0),debounceMs:W().int().
nonnegative().default(300)}),Cr=ge(["debug","info","notice","warning","error","critical","alert","emergency"]),kl=Qe.extend(
{level:Cr}),Il=Je.extend({method:q("logging/setLevel"),params:kl}),Rl=at.extend({level:Cr,logger:m().optional(),data:ue()}),
Pl=st.extend({method:q("notifications/message"),params:Rl}),El=T({name:m().optional()}),Tl=T({hints:M(El).optional(),costPriority:W().
min(0).max(1).optional(),speedPriority:W().min(0).max(1).optional(),intelligencePriority:W().min(0).max(1).optional()}),
xl=T({mode:ge(["auto","required","none"]).optional()}),Ol=T({type:q("tool_result"),toolUseId:m().describe("The unique id\
entifier for the corresponding tool call."),content:M(To),structuredContent:ue().optional(),isError:oe().optional(),_meta:ne(
m(),ue()).optional()}),jl=Ir("type",[Ro,Po,Eo]),pn=Ir("type",[Ro,Po,Eo,ml,Ol]),Nl=T({role:Nr,content:ie([pn,M(pn)]),_meta:ne(
m(),ue()).optional()}),Cl=vn.extend({messages:M(Nl),modelPreferences:Tl.optional(),systemPrompt:m().optional(),includeContext:ge(
["none","thisServer","allServers"]).optional(),temperature:W().optional(),maxTokens:W().int(),stopSequences:M(m()).optional(),
metadata:Fe.optional(),tools:M(ja).optional(),toolChoice:xl.optional()}),Al=Je.extend({method:q("sampling/createMessage"),
params:Cl}),Dl=He.extend({model:m(),stopReason:ce(ge(["endTurn","stopSequence","maxTokens"]).or(m())),role:Nr,content:jl}),
Ml=He.extend({model:m(),stopReason:ce(ge(["endTurn","stopSequence","maxTokens","toolUse"]).or(m())),role:Nr,content:ie([
pn,M(pn)])}),Ca=T({type:q("boolean"),title:m().optional(),description:m().optional(),default:oe().optional()}),xo=T({type:q(
"string"),title:m().optional(),description:m().optional(),minLength:W().optional(),maxLength:W().optional(),format:ge(["\
email","uri","date","date-time"]).optional(),default:m().optional()}),Oo=T({type:ge(["number","integer"]),title:m().optional(),
description:m().optional(),minimum:W().optional(),maximum:W().optional(),default:W().optional()}),Aa=T({type:q("string"),
title:m().optional(),description:m().optional(),enum:M(m()),default:m().optional()}),Da=T({type:q("string"),title:m().optional(),
description:m().optional(),oneOf:M(T({const:m(),title:m()})),default:m().optional()}),Ma=T({type:q("string"),title:m().optional(),
description:m().optional(),enum:M(m()),enumNames:M(m()).optional(),default:m().optional()}),ql=ie([Aa,Da]),qa=T({type:q(
"array"),title:m().optional(),description:m().optional(),minItems:W().optional(),maxItems:W().optional(),items:T({type:q(
"string"),enum:M(m())}),default:M(m()).optional()}),Ua=T({type:q("array"),title:m().optional(),description:m().optional(),
minItems:W().optional(),maxItems:W().optional(),items:T({anyOf:M(T({const:m(),title:m()}))}),default:M(m()).optional()}),
Ul=ie([qa,Ua]),Ll=ie([Ma,ql,Ul]),La=ie([Ll,Ca,xo,Oo]),jo=vn.extend({mode:q("form").optional(),message:m(),requestedSchema:T(
{type:q("object"),properties:ne(m(),La),required:M(m()).optional()}).catchall(ue())}),Vl=vn.extend({mode:q("url"),message:m(),
elicitationId:m(),url:m().url()}),Zl=ie([jo,Vl]),Fl=Je.extend({method:q("elicitation/create"),params:Zl}),Jl=at.extend({
elicitationId:m()}),Hl=st.extend({method:q("notifications/elicitation/complete"),params:Jl}),Bl=He.extend({action:ge(["a\
ccept","decline","cancel"]),content:tr(e=>e===null?void 0:e,ne(m(),ie([m(),W(),oe(),M(m())])).optional())}),Kl=T({type:q(
"ref/resource"),uri:m()}),Gl=T({type:q("ref/prompt"),name:m()}),Wl=Qe.extend({ref:ie([Gl,Kl]),argument:T({name:m(),value:m()}),
context:T({arguments:ne(m(),m()).optional()}).optional()}),Xl=Je.extend({method:q("completion/complete"),params:Wl}),Yl=He.
extend({completion:pe({values:M(m()).max(100),total:ce(W().int()),hasMore:ce(oe())})}),Ql=T({uri:m().startsWith("file://"),
name:m().optional(),_meta:ne(m(),ue()).optional()}),ed=Je.extend({method:q("roots/list"),params:Qe.optional()}),td=He.extend(
{roots:M(Ql)}),rd=st.extend({method:q("notifications/roots/list_changed"),params:at.optional()}),lv=pe({ttl:W().optional(),
pollInterval:W().optional()}),nd=ge(["working","input_required","completed","failed","cancelled"]),Ar=T({taskId:m(),status:nd,
ttl:ie([W(),Ft()]),createdAt:m(),lastUpdatedAt:m(),pollInterval:ce(W()),statusMessage:ce(m())}),dv=He.extend({task:Ar}),
od=at.merge(Ar),mv=st.extend({method:q("notifications/tasks/status"),params:od}),pv=Je.extend({method:q("tasks/get"),params:Qe.
extend({taskId:m()})}),fv=He.merge(Ar),hv=Je.extend({method:q("tasks/result"),params:Qe.extend({taskId:m()})}),gv=He.loose(),
vv=Or.extend({method:q("tasks/list")}),yv=jr.extend({tasks:M(Ar)}),_v=Je.extend({method:q("tasks/cancel"),params:Qe.extend(
{taskId:m()})}),bv=He.merge(Ar),$v=ie([Ia,xu,Nu,Xl,Il,dl,cl,Uu,Vu,Ju,Gu,Xu,Qu,zl,bl]),Sv=ie([wa,Ra,ju,rd]),zv=ie([za,Dl,
Ml,Bl,td]),wv=ie([Ia,Al,Fl,ed]),kv=ie([wa,Ra,Pl,il,Bu,wl,vl,tl,Hl]),Iv=ie([za,Ou,Cu,Yl,gl,ul,Lu,Zu,Hu,Na,$l,nl]);var et=vo().superRefine((e,t)=>{if(!URL.canParse(e))return t.addIssue({code:nv.custom,message:"URL must be parseable",fatal:!0}),
Ri}).refine(e=>{let t=new URL(e);return t.protocol!=="javascript:"&&t.protocol!=="data:"&&t.protocol!=="vbscript:"},{message:"\
URL cannot use javascript:, data:, or vbscript: scheme"}),Pv=pe({resource:m().url(),authorization_servers:M(et).optional(),
jwks_uri:m().url().optional(),scopes_supported:M(m()).optional(),bearer_methods_supported:M(m()).optional(),resource_signing_alg_values_supported:M(
m()).optional(),resource_name:m().optional(),resource_documentation:m().optional(),resource_policy_uri:m().url().optional(),
resource_tos_uri:m().url().optional(),tls_client_certificate_bound_access_tokens:oe().optional(),authorization_details_types_supported:M(
m()).optional(),dpop_signing_alg_values_supported:M(m()).optional(),dpop_bound_access_tokens_required:oe().optional()}),
id=pe({issuer:m(),authorization_endpoint:et,token_endpoint:et,registration_endpoint:et.optional(),scopes_supported:M(m()).
optional(),response_types_supported:M(m()),response_modes_supported:M(m()).optional(),grant_types_supported:M(m()).optional(),
token_endpoint_auth_methods_supported:M(m()).optional(),token_endpoint_auth_signing_alg_values_supported:M(m()).optional(),
service_documentation:et.optional(),revocation_endpoint:et.optional(),revocation_endpoint_auth_methods_supported:M(m()).
optional(),revocation_endpoint_auth_signing_alg_values_supported:M(m()).optional(),introspection_endpoint:m().optional(),
introspection_endpoint_auth_methods_supported:M(m()).optional(),introspection_endpoint_auth_signing_alg_values_supported:M(
m()).optional(),code_challenge_methods_supported:M(m()).optional(),client_id_metadata_document_supported:oe().optional(),
authorization_response_iss_parameter_supported:oe().optional().catch(void 0),dpop_signing_alg_values_supported:M(m()).optional()}),
ad=pe({issuer:m(),authorization_endpoint:et,token_endpoint:et,userinfo_endpoint:et.optional(),jwks_uri:et,registration_endpoint:et.
optional(),scopes_supported:M(m()).optional(),response_types_supported:M(m()),response_modes_supported:M(m()).optional(),
grant_types_supported:M(m()).optional(),acr_values_supported:M(m()).optional(),subject_types_supported:M(m()),id_token_signing_alg_values_supported:M(
m()),id_token_encryption_alg_values_supported:M(m()).optional(),id_token_encryption_enc_values_supported:M(m()).optional(),
userinfo_signing_alg_values_supported:M(m()).optional(),userinfo_encryption_alg_values_supported:M(m()).optional(),userinfo_encryption_enc_values_supported:M(
m()).optional(),request_object_signing_alg_values_supported:M(m()).optional(),request_object_encryption_alg_values_supported:M(
m()).optional(),request_object_encryption_enc_values_supported:M(m()).optional(),token_endpoint_auth_methods_supported:M(
m()).optional(),token_endpoint_auth_signing_alg_values_supported:M(m()).optional(),display_values_supported:M(m()).optional(),
claim_types_supported:M(m()).optional(),claims_supported:M(m()).optional(),service_documentation:m().optional(),claims_locales_supported:M(
m()).optional(),ui_locales_supported:M(m()).optional(),claims_parameter_supported:oe().optional(),request_parameter_supported:oe().
optional(),request_uri_parameter_supported:oe().optional(),require_request_uri_registration:oe().optional(),op_policy_uri:et.
optional(),op_tos_uri:et.optional(),client_id_metadata_document_supported:oe().optional(),authorization_response_iss_parameter_supported:oe().
optional().catch(void 0)}),Ev=T({...ad.shape,...id.pick({code_challenge_methods_supported:!0}).shape}),Tv=T({access_token:m(),
id_token:m().optional(),token_type:m(),expires_in:ha.number().optional(),scope:m().optional(),refresh_token:m().optional(),
issuer:m().optional().catch(void 0)}).strip(),xv=T({issued_token_type:q("urn:ietf:params:oauth:token-type:id-jag"),access_token:m(),
token_type:m().optional(),expires_in:W().optional(),scope:m().optional()}).strip(),Ov=T({error:m(),error_description:m().
optional(),error_uri:m().optional()}),Rv=et.optional().or(q("").transform(()=>{})),sd=T({redirect_uris:M(et),token_endpoint_auth_method:m().
optional(),grant_types:M(m()).optional(),response_types:M(m()).optional(),application_type:m().optional(),client_name:m().
optional(),client_uri:et.optional(),logo_uri:Rv,scope:m().optional(),contacts:M(m()).optional(),tos_uri:Rv,policy_uri:m().
optional(),jwks_uri:et.optional(),jwks:gu().optional(),software_id:m().optional(),software_version:m().optional(),software_statement:m().
optional()}).strip(),cd=T({client_id:m(),client_secret:m().optional(),client_id_issued_at:W().optional(),client_secret_expires_at:W().
optional(),issuer:m().optional().catch(void 0)}).strip(),jv=sd.merge(cd),Nv=T({error:m(),error_description:m().optional()}).
strip(),Cv=T({token:m(),token_type_hint:m().optional()}).strip();var qv=Symbol.for("mcp.sdk.errorBrands");function Zv(e,t){let n=new Set,i=t;for(;typeof i=="function";){let r=i.mcpBrand;
Object.prototype.hasOwnProperty.call(i,"mcpBrand")&&typeof r=="string"&&n.add(r),i=Object.getPrototypeOf(i)}n.size!==0&&
Object.defineProperty(e,qv,{value:n,enumerable:!1,configurable:!0})}function Co(e,t){try{if(typeof t=="object"&&t!==null&&
Object.prototype.hasOwnProperty.call(e,"mcpBrand")&&typeof e.mcpBrand=="string"&&Object.prototype.hasOwnProperty.call(t,
qv)){let n=t[qv];if(n&&typeof n.has=="function"&&n.has(e.mcpBrand))return!0}}catch{}return Function.prototype[Symbol.hasInstance].
call(e,t)}var JS=class HS extends Error{static{Object.defineProperty(this,"mcpBrand",{value:"mcp.OAuthError"})}static[Symbol.hasInstance](t){
return Co(this,t)}static isInstance(t){if(typeof this!="function")throw new TypeError("isInstance must be called on the \
class (e.g. `SdkError.isInstance(value)`); for callbacks use `v => SdkError.isInstance(v)`");return Co(this,t)}constructor(t,n,i){
super(n),this.code=t,this.errorUri=i,this.name="OAuthError",Zv(this,new.target)}toResponseObject(){let t={error:this.code,
error_description:this.message};return this.errorUri&&(t.error_uri=this.errorUri),t}static fromResponse(t){return new HS(
t.error,t.error_description??t.error,t.error_uri)}},ze=(function(e){return e.NotConnected="NOT_CONNECTED",e.AlreadyConnected=
"ALREADY_CONNECTED",e.NotInitialized="NOT_INITIALIZED",e.CapabilityNotSupported="CAPABILITY_NOT_SUPPORTED",e.RequestTimeout=
"REQUEST_TIMEOUT",e.ConnectionClosed="CONNECTION_CLOSED",e.SendFailed="SEND_FAILED",e.InvalidResult="INVALID_RESULT",e.UnsupportedResultType=
"UNSUPPORTED_RESULT_TYPE",e.InputRequiredRoundsExceeded="INPUT_REQUIRED_ROUNDS_EXCEEDED",e.ListPaginationExceeded="LIST_\
PAGINATION_EXCEEDED",e.MethodNotSupportedByProtocolVersion="METHOD_NOT_SUPPORTED_BY_PROTOCOL_VERSION",e.EraNegotiationFailed=
"ERA_NEGOTIATION_FAILED",e.ClientHttpNotImplemented="CLIENT_HTTP_NOT_IMPLEMENTED",e.ClientHttpAuthentication="CLIENT_HTT\
P_AUTHENTICATION",e.ClientHttpForbidden="CLIENT_HTTP_FORBIDDEN",e.ClientHttpUnexpectedContent="CLIENT_HTTP_UNEXPECTED_CO\
NTENT",e.ClientHttpFailedToOpenStream="CLIENT_HTTP_FAILED_TO_OPEN_STREAM",e.ClientHttpFailedToTerminateSession="CLIENT_H\
TTP_FAILED_TO_TERMINATE_SESSION",e})({}),ye=class extends Error{static{Object.defineProperty(this,"mcpBrand",{value:"mcp\
.SdkError"})}static[Symbol.hasInstance](e){return Co(this,e)}static isInstance(e){if(typeof this!="function")throw new TypeError(
"isInstance must be called on the class (e.g. `SdkError.isInstance(value)`); for callbacks use `v => SdkError.isInstance\
(v)`");return Co(this,e)}constructor(e,t,n,i){super(t,i),this.code=e,this.data=n,this.name="SdkError",Zv(this,new.target)}},
MP=class extends ye{static{Object.defineProperty(this,"mcpBrand",{value:"mcp.SdkHttpError"})}constructor(e,t,n,i){super(
e,t,n,i),this.name="SdkHttpError"}get status(){return this.data.status}get statusText(){return this.data.statusText}};function OS(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function qP(e,t,n){return e==="elicitation"&&t==="\
form"&&n.form===void 0&&n.url===void 0}function BS(e){switch(e.method){case"elicitation/create":return e.params?.mode===
"url"?{elicitation:{url:{}}}:{elicitation:{form:{}}};case"sampling/createMessage":{let t=e.params;return t!==void 0&&(t.
tools!==void 0||t.toolChoice!==void 0)?{sampling:{tools:{}}}:{sampling:{}}}case"roots/list":return{roots:{}};default:return}}
function gd(e,t){let n={};for(let[i,r]of Object.entries(e)){if(r===void 0)continue;let o=t===void 0?void 0:t[i];if(o===void 0){
n[i]=r;continue}if(OS(r)&&OS(o)){let a={};for(let[s,c]of Object.entries(r))c!==void 0&&o[s]===void 0&&!qP(i,s,o)&&(a[s]=
c);Object.keys(a).length>0&&(n[i]=a)}}return Object.keys(n).length>0?n:void 0}var KS="2026-07-28",Ht=[KS];function Do(e){
return e>=KS}function GS(e){return e.filter(t=>!Do(t))}function vd(e){return e.filter(t=>Do(t))}function WS(e){let t=e.structuredContent;
return t===void 0||!(typeof t!="object"||t===null||Array.isArray(t))||(e.content?.some(n=>n.type==="text")??!1)?e:{...e,
content:[...e.content??[],{type:"text",text:JSON.stringify(t)}]}}var XS=["task","inputRequests","requestState"];function Fv(e){
return e===null||typeof e!="object"||Array.isArray(e)||e.content!==void 0||XS.some(t=>t in e)?e:{...e,content:[]}}function UP(){
let e=Rr(()=>ie([m(),W(),oe(),Ft(),ne(m(),e),M(e)])),t=ne(m(),e),n=ie([m(),W().int()]),i=m(),r=T({ttl:W().optional()}),o=T(
{taskId:m()}),a=pe({progressToken:n.optional(),"io.modelcontextprotocol/related-task":o.optional()}),s=T({_meta:a.optional()}),
c=s.extend({task:r.optional()}),u=T({method:m(),params:s.loose().optional()}),l=T({_meta:a.optional()}),d=T({method:m(),
params:l.loose().optional()}),f=pe({_meta:a.optional()}),g=ie([m(),W().int()]),h=f.strict(),y=l.extend({requestId:g.optional(),
reason:m().optional()}),b=d.extend({method:q("notifications/cancelled"),params:y}),v=T({src:m(),mimeType:m().optional(),
sizes:M(m()).optional(),theme:ge(["light","dark"]).optional()}),k=T({icons:M(v).optional()}),S=T({name:m(),title:m().optional()}),
P=S.extend({...S.shape,...k.shape,version:m(),websiteUrl:m().optional(),description:m().optional()}),j=At(T({applyDefaults:oe().
optional()}),t),I=tr(ot=>ot&&typeof ot=="object"&&!Array.isArray(ot)&&Object.keys(ot).length===0?{form:{}}:ot,At(T({form:j.
optional(),url:t.optional()}),t.optional())),$=pe({list:t.optional(),cancel:t.optional(),requests:pe({sampling:pe({createMessage:t.
optional()}).optional(),elicitation:pe({create:t.optional()}).optional()}).optional()}),R=pe({list:t.optional(),cancel:t.
optional(),requests:pe({tools:pe({call:t.optional()}).optional()}).optional()}),C=T({experimental:ne(m(),t).optional(),sampling:T(
{context:t.optional(),tools:t.optional()}).optional(),elicitation:I.optional(),roots:T({listChanged:oe().optional()}).optional(),
tasks:$.optional(),extensions:ne(m(),t).optional()}),V=s.extend({protocolVersion:m(),capabilities:C,clientInfo:P}),D=u.extend(
{method:q("initialize"),params:V}),Z=T({experimental:ne(m(),t).optional(),logging:t.optional(),completions:t.optional(),
prompts:T({listChanged:oe().optional()}).optional(),resources:T({subscribe:oe().optional(),listChanged:oe().optional()}).
optional(),tools:T({listChanged:oe().optional()}).optional(),tasks:R.optional(),extensions:ne(m(),t).optional()}),Q=f.extend(
{protocolVersion:m(),capabilities:Z,serverInfo:P,instructions:m().optional()}),re=d.extend({method:q("notifications/init\
ialized"),params:l.optional()}),he=u.extend({method:q("ping"),params:s.optional()}),Re=T({progress:W(),total:ce(W()),message:ce(
m())}),Te=T({...l.shape,...Re.shape,progressToken:n}),Me=d.extend({method:q("notifications/progress"),params:Te}),be=s.extend(
{cursor:i.optional()}),O=u.extend({params:be.optional()}),U=f.extend({nextCursor:i.optional()}),z=T({uri:m(),mimeType:ce(
m()),_meta:ne(m(),ue()).optional()}),p=z.extend({text:m()}),_=m().refine(ot=>{try{return atob(ot),!0}catch{return!1}},{message:"\
Invalid Base64 string"}),w=z.extend({blob:_}),x=ge(["user","assistant"]),B=T({audience:M(x).optional(),priority:W().min(
0).max(1).optional(),lastModified:Tt.datetime({offset:!0}).optional()}),ee=T({...S.shape,...k.shape,uri:m(),description:ce(
m()),mimeType:ce(m()),size:ce(W()),annotations:B.optional(),_meta:ce(pe({}))}),Y=T({...S.shape,...k.shape,uriTemplate:m(),
description:ce(m()),mimeType:ce(m()),annotations:B.optional(),_meta:ce(pe({}))}),$e=O.extend({method:q("resources/list")}),
xe=U.extend({resources:M(ee)}),E=O.extend({method:q("resources/templates/list")}),L=U.extend({resourceTemplates:M(Y)}),K=s.
extend({uri:m()}),se=K,le=u.extend({method:q("resources/read"),params:se}),me=f.extend({contents:M(ie([p,w]))}),Pe=d.extend(
{method:q("notifications/resources/list_changed"),params:l.optional()}),Le=K,Oe=u.extend({method:q("resources/subscribe"),
params:Le}),Ve=K,qe=u.extend({method:q("resources/unsubscribe"),params:Ve}),kt=l.extend({uri:m()}),We=d.extend({method:q(
"notifications/resources/updated"),params:kt}),Bt=T({name:m(),description:ce(m()),required:ce(oe())}),xt=T({...S.shape,...k.
shape,description:ce(m()),arguments:ce(M(Bt)),_meta:ce(pe({}))}),Kt=O.extend({method:q("prompts/list")}),cr=U.extend({prompts:M(
xt)}),ur=s.extend({name:m(),arguments:ne(m(),m()).optional()}),qr=u.extend({method:q("prompts/get"),params:ur}),Ur=T({type:q(
"text"),text:m(),annotations:B.optional(),_meta:ne(m(),ue()).optional()}),Lr=T({type:q("image"),data:_,mimeType:m(),annotations:B.
optional(),_meta:ne(m(),ue()).optional()}),Vr=T({type:q("audio"),data:_,mimeType:m(),annotations:B.optional(),_meta:ne(m(),
ue()).optional()}),Zo=T({type:q("tool_use"),name:m(),id:m(),input:ne(m(),ue()),_meta:ne(m(),ue()).optional()}),lr=T({type:q(
"resource"),resource:ie([p,w]),annotations:B.optional(),_meta:ne(m(),ue()).optional()}),Fo=ee.extend({type:q("resource_l\
ink")}),It=ie([Ur,Lr,Vr,Fo,lr]),wn=T({role:x,content:It}),kn=f.extend({description:m().optional(),messages:M(wn)}),Zr=d.
extend({method:q("notifications/prompts/list_changed"),params:l.optional()}),Jo=T({title:m().optional(),readOnlyHint:oe().
optional(),destructiveHint:oe().optional(),idempotentHint:oe().optional(),openWorldHint:oe().optional()}),In=T({taskSupport:ge(
["required","optional","forbidden"]).optional()}),Fr=T({...S.shape,...k.shape,description:m().optional(),inputSchema:T({
type:q("object"),properties:ne(m(),e).optional(),required:M(m()).optional()}).catchall(ue()),outputSchema:T({type:q("obj\
ect"),properties:ne(m(),e).optional(),required:M(m()).optional()}).catchall(ue()).optional(),annotations:Jo.optional(),execution:In.
optional(),_meta:ne(m(),ue()).optional()}),Rn=O.extend({method:q("tools/list")}),Pn=U.extend({tools:M(Fr)}),En=f.extend(
{content:M(It),structuredContent:ne(m(),ue()).optional(),isError:oe().optional()}),nt=c.extend({name:m(),arguments:ne(m(),
ue()).optional()}),Ho=u.extend({method:q("tools/call"),params:nt}),Ya=d.extend({method:q("notifications/tools/list_chang\
ed"),params:l.optional()}),Tn=ge(["debug","info","notice","warning","error","critical","alert","emergency"]),Bo=s.extend(
{level:Tn}),Ko=u.extend({method:q("logging/setLevel"),params:Bo}),Go=l.extend({level:Tn,logger:m().optional(),data:ue()}),
Wo=d.extend({method:q("notifications/message"),params:Go}),Xo=T({name:m().optional()}),Yo=T({hints:M(Xo).optional(),costPriority:W().
min(0).max(1).optional(),speedPriority:W().min(0).max(1).optional(),intelligencePriority:W().min(0).max(1).optional()}),
Qo=T({mode:ge(["auto","required","none"]).optional()}),Qa=T({type:q("tool_result"),toolUseId:m().describe("The unique id\
entifier for the corresponding tool call."),content:M(It),structuredContent:T({}).loose().optional(),isError:oe().optional(),
_meta:ne(m(),ue()).optional()}),ei=Ir("type",[Ur,Lr,Vr]),dr=Ir("type",[Ur,Lr,Vr,Zo,Qa]),ti=T({role:x,content:ie([dr,M(dr)]),
_meta:ne(m(),ue()).optional()}),ri=c.extend({messages:M(ti),modelPreferences:Yo.optional(),systemPrompt:m().optional(),includeContext:ge(
["none","thisServer","allServers"]).optional(),temperature:W().optional(),maxTokens:W().int(),stopSequences:M(m()).optional(),
metadata:t.optional(),tools:M(Fr).optional(),toolChoice:Qo.optional()}),ni=u.extend({method:q("sampling/createMessage"),
params:ri}),oi=f.extend({model:m(),stopReason:ce(ge(["endTurn","stopSequence","maxTokens"]).or(m())),role:x,content:ei}),
ii=f.extend({model:m(),stopReason:ce(ge(["endTurn","stopSequence","maxTokens","toolUse"]).or(m())),role:x,content:ie([dr,
M(dr)])}),ai=T({type:q("boolean"),title:m().optional(),description:m().optional(),default:oe().optional()}),si=T({type:q(
"string"),title:m().optional(),description:m().optional(),minLength:W().optional(),maxLength:W().optional(),format:ge(["\
email","uri","date","date-time"]).optional(),default:m().optional()}),ci=T({type:ge(["number","integer"]),title:m().optional(),
description:m().optional(),minimum:W().optional(),maximum:W().optional(),default:W().optional()}),ui=T({type:q("string"),
title:m().optional(),description:m().optional(),enum:M(m()),default:m().optional()}),li=T({type:q("string"),title:m().optional(),
description:m().optional(),oneOf:M(T({const:m(),title:m()})),default:m().optional()}),di=T({type:q("string"),title:m().optional(),
description:m().optional(),enum:M(m()),enumNames:M(m()).optional(),default:m().optional()}),mi=ie([ui,li]),Jr=T({type:q(
"array"),title:m().optional(),description:m().optional(),minItems:W().optional(),maxItems:W().optional(),items:T({type:q(
"string"),enum:M(m())}),default:M(m()).optional()}),Hr=T({type:q("array"),title:m().optional(),description:m().optional(),
minItems:W().optional(),maxItems:W().optional(),items:T({anyOf:M(T({const:m(),title:m()}))}),default:M(m()).optional()}),
es=ie([Jr,Hr]),ts=ie([di,mi,es]),$t=ie([ts,ai,si,ci]),St=c.extend({mode:q("form").optional(),message:m(),requestedSchema:T(
{type:q("object"),properties:ne(m(),$t),required:M(m()).optional()}).catchall(ue())}),pi=c.extend({mode:q("url"),message:m(),
elicitationId:m(),url:m().url()}),Ot=ie([St,pi]),rs=u.extend({method:q("elicitation/create"),params:Ot}),ns=l.extend({elicitationId:m()}),
os=d.extend({method:q("notifications/elicitation/complete"),params:ns}),is=f.extend({action:ge(["accept","decline","canc\
el"]),content:tr(ot=>ot===null?void 0:ot,ne(m(),ie([m(),W(),oe(),M(m())])).optional())}),as=T({type:q("ref/resource"),uri:m()}),
ss=T({type:q("ref/prompt"),name:m()}),cs=s.extend({ref:ie([ss,as]),argument:T({name:m(),value:m()}),context:T({arguments:ne(
m(),m()).optional()}).optional()}),fi=u.extend({method:q("completion/complete"),params:cs}),us=f.extend({completion:pe({
values:M(m()).max(100),total:ce(W().int()),hasMore:ce(oe())})}),ls=T({uri:m().startsWith("file://"),name:m().optional(),
_meta:ne(m(),ue()).optional()}),xn=u.extend({method:q("roots/list"),params:s.optional()}),hi=f.extend({roots:M(ls)}),ds=d.
extend({method:q("notifications/roots/list_changed"),params:l.optional()}),ms=pe({ttl:W().optional(),pollInterval:W().optional()}),
gi=ge(["working","input_required","completed","failed","cancelled"]),mr=T({taskId:m(),status:gi,ttl:ie([W(),Ft()]),createdAt:m(),
lastUpdatedAt:m(),pollInterval:ce(W()),statusMessage:ce(m())}),ft=f.extend({task:mr}),ps=l.merge(mr),Br=d.extend({method:q(
"notifications/tasks/status"),params:ps}),On=u.extend({method:q("tasks/get"),params:s.extend({taskId:m()})}),jn=f.merge(
mr),Nn=u.extend({method:q("tasks/result"),params:s.extend({taskId:m()})}),Md=f.loose(),ct=O.extend({method:q("tasks/list")}),
Be=U.extend({tasks:M(mr)}),Kr=u.extend({method:q("tasks/cancel"),params:s.extend({taskId:m()})});return{JSONValueSchema:e,
JSONObjectSchema:t,ProgressTokenSchema:n,CursorSchema:i,TaskMetadataSchema:r,RelatedTaskMetadataSchema:o,RequestMetaSchema:a,
BaseRequestParamsSchema:s,TaskAugmentedRequestParamsSchema:c,RequestSchema:u,NotificationsParamsSchema:l,NotificationSchema:d,
ResultSchema:f,RequestIdSchema:g,EmptyResultSchema:h,CancelledNotificationParamsSchema:y,CancelledNotificationSchema:b,IconSchema:v,
IconsSchema:k,BaseMetadataSchema:S,ImplementationSchema:P,ClientTasksCapabilitySchema:$,ServerTasksCapabilitySchema:R,ClientCapabilitiesSchema:C,
InitializeRequestParamsSchema:V,InitializeRequestSchema:D,ServerCapabilitiesSchema:Z,InitializeResultSchema:Q,InitializedNotificationSchema:re,
PingRequestSchema:he,ProgressSchema:Re,ProgressNotificationParamsSchema:Te,ProgressNotificationSchema:Me,PaginatedRequestParamsSchema:be,
PaginatedRequestSchema:O,PaginatedResultSchema:U,ResourceContentsSchema:z,TextResourceContentsSchema:p,BlobResourceContentsSchema:w,
RoleSchema:x,AnnotationsSchema:B,ResourceSchema:ee,ResourceTemplateSchema:Y,ListResourcesRequestSchema:$e,ListResourcesResultSchema:xe,
ListResourceTemplatesRequestSchema:E,ListResourceTemplatesResultSchema:L,ResourceRequestParamsSchema:K,ReadResourceRequestParamsSchema:se,
ReadResourceRequestSchema:le,ReadResourceResultSchema:me,ResourceListChangedNotificationSchema:Pe,SubscribeRequestParamsSchema:Le,
SubscribeRequestSchema:Oe,UnsubscribeRequestParamsSchema:Ve,UnsubscribeRequestSchema:qe,ResourceUpdatedNotificationParamsSchema:kt,
ResourceUpdatedNotificationSchema:We,PromptArgumentSchema:Bt,PromptSchema:xt,ListPromptsRequestSchema:Kt,ListPromptsResultSchema:cr,
GetPromptRequestParamsSchema:ur,GetPromptRequestSchema:qr,TextContentSchema:Ur,ImageContentSchema:Lr,AudioContentSchema:Vr,
ToolUseContentSchema:Zo,EmbeddedResourceSchema:lr,ResourceLinkSchema:Fo,ContentBlockSchema:It,PromptMessageSchema:wn,GetPromptResultSchema:kn,
PromptListChangedNotificationSchema:Zr,ToolAnnotationsSchema:Jo,ToolExecutionSchema:In,ToolSchema:Fr,ListToolsRequestSchema:Rn,
ListToolsResultSchema:Pn,CallToolResultSchema:En,CallToolRequestParamsSchema:nt,CallToolRequestSchema:Ho,ToolListChangedNotificationSchema:Ya,
LoggingLevelSchema:Tn,SetLevelRequestParamsSchema:Bo,SetLevelRequestSchema:Ko,LoggingMessageNotificationParamsSchema:Go,
LoggingMessageNotificationSchema:Wo,ModelHintSchema:Xo,ModelPreferencesSchema:Yo,ToolChoiceSchema:Qo,ToolResultContentSchema:Qa,
SamplingContentSchema:ei,SamplingMessageContentBlockSchema:dr,SamplingMessageSchema:ti,CreateMessageRequestParamsSchema:ri,
CreateMessageRequestSchema:ni,CreateMessageResultSchema:oi,CreateMessageResultWithToolsSchema:ii,BooleanSchemaSchema:ai,
StringSchemaSchema:si,NumberSchemaSchema:ci,UntitledSingleSelectEnumSchemaSchema:ui,TitledSingleSelectEnumSchemaSchema:li,
LegacyTitledEnumSchemaSchema:di,SingleSelectEnumSchemaSchema:mi,UntitledMultiSelectEnumSchemaSchema:Jr,TitledMultiSelectEnumSchemaSchema:Hr,
MultiSelectEnumSchemaSchema:es,EnumSchemaSchema:ts,PrimitiveSchemaDefinitionSchema:$t,ElicitRequestFormParamsSchema:St,ElicitRequestURLParamsSchema:pi,
ElicitRequestParamsSchema:Ot,ElicitRequestSchema:rs,ElicitationCompleteNotificationParamsSchema:ns,ElicitationCompleteNotificationSchema:os,
ElicitResultSchema:is,ResourceTemplateReferenceSchema:as,PromptReferenceSchema:ss,CompleteRequestParamsSchema:cs,CompleteRequestSchema:fi,
CompleteResultSchema:us,RootSchema:ls,ListRootsRequestSchema:xn,ListRootsResultSchema:hi,RootsListChangedNotificationSchema:ds,
TaskCreationParamsSchema:ms,TaskStatusSchema:gi,TaskSchema:mr,CreateTaskResultSchema:ft,TaskStatusNotificationParamsSchema:ps,
TaskStatusNotificationSchema:Br,GetTaskRequestSchema:On,GetTaskResultSchema:jn,GetTaskPayloadRequestSchema:Nn,GetTaskPayloadResultSchema:Md,
ListTasksRequestSchema:ct,ListTasksResultSchema:Be,CancelTaskRequestSchema:Kr,CancelTaskResultSchema:f.merge(mr),ClientRequestSchema:ie(
[he,D,fi,Ko,qr,Kt,$e,E,le,Oe,qe,Ho,Rn,On,Nn,ct,Kr]),ClientNotificationSchema:ie([b,Me,re,ds,Br]),ClientResultSchema:ie([
h,oi,ii,is,hi,jn,Be,ft]),ServerRequestSchema:ie([he,ni,rs,xn,On,Nn,ct,Kr]),ServerNotificationSchema:ie([b,Me,Wo,We,Pe,Ya,
Zr,Br,os]),ServerResultSchema:ie([h,Q,us,kn,cr,xe,L,me,En,Pn,jn,Be,ft]),CallToolResultWireSchema:ue().superRefine((ot,Tw)=>{
if(!(typeof ot!="object"||ot===null||Array.isArray(ot)||ot.content!==void 0)){for(let Ry of XS)if(Ry in ot){Tw.addIssue(
{code:"custom",message:`content is required when the body carries '${Ry}' \u2014 another result family cannot default into an\
 empty tools/call success`});return}}}).transform(Fv).pipe(En)}}var LP;function YS(){return LP??=UP()}function QS(e){return e.
type!=="object"}var VP=new Set(["const","enum","default","examples"]),ZP=new Set(["properties","patternProperties","$def\
s","definitions","dependentSchemas","dependencies"]);function jS(e){return e!==void 0&&!(typeof e=="string"&&e.startsWith(
"#"))}function FP(e){let t=typeof e.$schema=="string"?e.$schema:void 0;if(jS(e.$id))return{...t!==void 0&&{$schema:t},type:"\
object",properties:{result:e},required:["result"]};let n=Ty(e.$schema)&&e.$recursiveAnchor!==!0,i=(r,o)=>{if(Array.isArray(
r))return r.map(c=>i(c,!1));if(r===null||typeof r!="object"||!o&&jS(r.$id))return r;let a={},s=!1;for(let[c,u]of Object.
entries(r))o?a[c]=i(u,!1):(c==="$ref"||c==="$dynamicRef")&&typeof u=="string"?a[c]=u==="#"?"#/properties/result":u.startsWith(
"#/")?`#/properties/result${u.slice(1)}`:u:c==="$recursiveRef"&&u==="#"&&n?s=!0:VP.has(c)?a[c]=u:ZP.has(c)?a[c]=i(u,!0):
a[c]=i(u,!1);return s&&("$ref"in a?a.allOf=[...Array.isArray(a.allOf)?a.allOf:[],{$ref:"#/properties/result"}]:a.$ref="#\
/properties/result"),a};return{...t!==void 0&&{$schema:t},type:"object",properties:{result:i(e,!1)},required:["result"]}}
var ez={ping:null,initialize:null,"completion/complete":null,"logging/setLevel":null,"prompts/get":null,"prompts/list":null,
"resources/list":null,"resources/templates/list":null,"resources/read":null,"resources/subscribe":null,"resources/unsubs\
cribe":null,"tools/call":null,"tools/list":null,"tasks/get":null,"tasks/result":null,"tasks/list":null,"tasks/cancel":null,
"sampling/createMessage":null,"elicitation/create":null,"roots/list":null},tz={"notifications/cancelled":null,"notificat\
ions/progress":null,"notifications/initialized":null,"notifications/roots/list_changed":null,"notifications/tasks/status":null,
"notifications/message":null,"notifications/resources/updated":null,"notifications/resources/list_changed":null,"notific\
ations/tools/list_changed":null,"notifications/prompts/list_changed":null,"notifications/elicitation/complete":null},JP={
ping:null,initialize:null,"completion/complete":null,"logging/setLevel":null,"prompts/get":null,"prompts/list":null,"res\
ources/list":null,"resources/templates/list":null,"resources/read":null,"resources/subscribe":null,"resources/unsubscrib\
e":null,"tools/call":null,"tools/list":null,"sampling/createMessage":null,"elicitation/create":null,"roots/list":null},ud;
function Jv(){if(ud)return ud;let e=YS();return ud={requestSchemas:{ping:e.PingRequestSchema,initialize:e.InitializeRequestSchema,
"completion/complete":e.CompleteRequestSchema,"logging/setLevel":e.SetLevelRequestSchema,"prompts/get":e.GetPromptRequestSchema,
"prompts/list":e.ListPromptsRequestSchema,"resources/list":e.ListResourcesRequestSchema,"resources/templates/list":e.ListResourceTemplatesRequestSchema,
"resources/read":e.ReadResourceRequestSchema,"resources/subscribe":e.SubscribeRequestSchema,"resources/unsubscribe":e.UnsubscribeRequestSchema,
"tools/call":e.CallToolRequestSchema,"tools/list":e.ListToolsRequestSchema,"tasks/get":e.GetTaskRequestSchema,"tasks/res\
ult":e.GetTaskPayloadRequestSchema,"tasks/list":e.ListTasksRequestSchema,"tasks/cancel":e.CancelTaskRequestSchema,"sampl\
ing/createMessage":e.CreateMessageRequestSchema,"elicitation/create":e.ElicitRequestSchema,"roots/list":e.ListRootsRequestSchema},
notificationSchemas:{"notifications/cancelled":e.CancelledNotificationSchema,"notifications/progress":e.ProgressNotificationSchema,
"notifications/initialized":e.InitializedNotificationSchema,"notifications/roots/list_changed":e.RootsListChangedNotificationSchema,
"notifications/tasks/status":e.TaskStatusNotificationSchema,"notifications/message":e.LoggingMessageNotificationSchema,"\
notifications/resources/updated":e.ResourceUpdatedNotificationSchema,"notifications/resources/list_changed":e.ResourceListChangedNotificationSchema,
"notifications/tools/list_changed":e.ToolListChangedNotificationSchema,"notifications/prompts/list_changed":e.PromptListChangedNotificationSchema,
"notifications/elicitation/complete":e.ElicitationCompleteNotificationSchema},resultSchemas:{ping:e.EmptyResultSchema,initialize:e.
InitializeResultSchema,"completion/complete":e.CompleteResultSchema,"logging/setLevel":e.EmptyResultSchema,"prompts/get":e.
GetPromptResultSchema,"prompts/list":e.ListPromptsResultSchema,"resources/list":e.ListResourcesResultSchema,"resources/t\
emplates/list":e.ListResourceTemplatesResultSchema,"resources/read":e.ReadResourceResultSchema,"resources/subscribe":e.EmptyResultSchema,
"resources/unsubscribe":e.EmptyResultSchema,"tools/call":e.CallToolResultWireSchema,"tools/list":e.ListToolsResultSchema,
"sampling/createMessage":e.CreateMessageResultWithToolsSchema,"elicitation/create":e.ElicitResultSchema,"roots/list":e.ListRootsResultSchema}},
ud}function rz(e){return Object.prototype.hasOwnProperty.call(ez,e)}function nz(e){return Object.prototype.hasOwnProperty.call(
tz,e)}function HP(e){return Object.prototype.hasOwnProperty.call(JP,e)}function BP(e){return HP(e)?Jv().resultSchemas[e]:
void 0}function KP(e){return rz(e)?Jv().requestSchemas[e]:void 0}function GP(e){return nz(e)?Jv().notificationSchemas[e]:
void 0}var oA=Object.keys(ez),iA=Object.keys(tz);function Uv(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function ld(e,t){
if(e===void 0)return{ok:!1,reason:"not-in-era"};let n=e.safeParse(t);return n.success?{ok:!0,value:n.data}:{ok:!1,reason:"\
invalid",message:String(n.error)}}var NS={ok:!1,reason:"not-in-era"};function CS(e){return Uv(e)&&Uv(e.outputSchema)&&QS(
e.outputSchema)}var Hv={era:"2025-11-25",hasRequestMethod:rz,hasNotificationMethod:nz,validateRequest:(e,t)=>ld(KP(e),t),validateResult:(e,t)=>ld(
BP(e),t),validateNotification:(e,t)=>ld(GP(e),t),hasInputRequestMethod:()=>!1,validateInputRequest:()=>NS,validateInputResponse:()=>NS,
samplingResultVariant:((e,t)=>{let n=YS();return ld(e?n.CreateMessageResultWithToolsSchema:n.CreateMessageResultSchema,t)}),
outboundEnvelope:e=>{},validateEnvelopeMeta:e=>[],projectCallToolResult(e,t){let n=WS(e),i=n.structuredContent;if(i===void 0)
return n;let r=typeof i!="object"||i===null||Array.isArray(i),o=t!==void 0&&QS(t);return!r&&!o?n:{...n,structuredContent:{
result:i}}},decodeResult(e,t){if(Uv(t)&&"resultType"in t){let n={...t};return delete n.resultType,{kind:"complete",result:n}}
return{kind:"complete",result:t}},encodeResult(e,t){if(e!=="tools/list")return t;let n=t.tools;return!Array.isArray(n)||
!n.some(i=>CS(i))?t:{...t,tools:n.map(i=>CS(i)?{...i,outputSchema:FP(i.outputSchema)}:i)}},encodeErrorCode:e=>e===-32002?
-32602:e,checkInboundEnvelope:e=>{}};function WP(){let e=Rr(()=>ie([m(),W(),oe(),Ft(),ne(m(),e),M(e)])),t=ne(m(),e),n=ie(
[m(),W().int()]),i=m(),r=ie([m(),W().int()]),o=ge(["user","assistant"]),a=ge(["debug","info","notice","warning","error",
"critical","alert","emergency"]),s=m().refine(Be=>{try{return atob(Be),!0}catch{return!1}},{message:"Invalid Base64 stri\
ng"}),c=T({ttl:W().optional()}),u=T({taskId:m()}),l=pe({progressToken:n.optional(),"io.modelcontextprotocol/related-task":u.
optional()}),d=T({_meta:l.optional()}),f=d.extend({task:c.optional()}),g=T({_meta:l.optional()}),h=T({method:m(),params:g.
loose().optional()}),y=T({src:m(),mimeType:m().optional(),sizes:M(m()).optional(),theme:ge(["light","dark"]).optional()}),
b=T({icons:M(y).optional()}),v=T({name:m(),title:m().optional()}),k=v.extend({...v.shape,...b.shape,version:m(),websiteUrl:m().
optional(),description:m().optional()}),S=At(T({applyDefaults:oe().optional()}),t),P=tr(Be=>Be&&typeof Be=="object"&&!Array.
isArray(Be)&&Object.keys(Be).length===0?{form:{}}:Be,At(T({form:S.optional(),url:t.optional()}),t.optional())),j=pe({list:t.
optional(),cancel:t.optional(),requests:pe({sampling:pe({createMessage:t.optional()}).optional(),elicitation:pe({create:t.
optional()}).optional()}).optional()}),I=pe({list:t.optional(),cancel:t.optional(),requests:pe({tools:pe({call:t.optional()}).
optional()}).optional()}),$=T({experimental:ne(m(),t).optional(),sampling:T({context:t.optional(),tools:t.optional()}).optional(),
elicitation:P.optional(),roots:T({listChanged:oe().optional()}).optional(),tasks:j.optional(),extensions:ne(m(),t).optional()}),
R=T({experimental:ne(m(),t).optional(),logging:t.optional(),completions:t.optional(),prompts:T({listChanged:oe().optional()}).
optional(),resources:T({subscribe:oe().optional(),listChanged:oe().optional()}).optional(),tools:T({listChanged:oe().optional()}).
optional(),tasks:I.optional(),extensions:ne(m(),t).optional()}),C=T({progress:W(),total:ce(W()),message:ce(m())}),V=T({...g.
shape,...C.shape,progressToken:n}),D=h.extend({method:q("notifications/progress"),params:V}),Z=g.extend({level:a,logger:m().
optional(),data:ue()}),Q=h.extend({method:q("notifications/message"),params:Z}),re=T({uri:m(),mimeType:ce(m()),_meta:ne(
m(),ue()).optional()}),he=re.extend({text:m()}),Re=re.extend({blob:s}),Te=T({audience:M(o).optional(),priority:W().min(0).
max(1).optional(),lastModified:Tt.datetime({offset:!0}).optional()}),Me=T({...v.shape,...b.shape,uri:m(),description:ce(
m()),mimeType:ce(m()),size:ce(W()),annotations:Te.optional(),_meta:ce(pe({}))}),be=T({...v.shape,...b.shape,uriTemplate:m(),
description:ce(m()),mimeType:ce(m()),annotations:Te.optional(),_meta:ce(pe({}))}),O=h.extend({method:q("notifications/re\
sources/list_changed"),params:g.optional()}),U=g.extend({uri:m()}),z=h.extend({method:q("notifications/resources/updated"),
params:U}),p=T({name:m(),description:ce(m()),required:ce(oe())}),_=T({...v.shape,...b.shape,description:ce(m()),arguments:ce(
M(p)),_meta:ce(pe({}))}),w=h.extend({method:q("notifications/prompts/list_changed"),params:g.optional()}),x=T({type:q("t\
ext"),text:m(),annotations:Te.optional(),_meta:ne(m(),ue()).optional()}),B=T({type:q("image"),data:s,mimeType:m(),annotations:Te.
optional(),_meta:ne(m(),ue()).optional()}),ee=T({type:q("audio"),data:s,mimeType:m(),annotations:Te.optional(),_meta:ne(
m(),ue()).optional()}),Y=T({type:q("tool_use"),name:m(),id:m(),input:ne(m(),ue()),_meta:ne(m(),ue()).optional()}),$e=T({
type:q("resource"),resource:ie([he,Re]),annotations:Te.optional(),_meta:ne(m(),ue()).optional()}),xe=Me.extend({type:q("\
resource_link")}),E=ie([x,B,ee,xe,$e]),L=T({role:o,content:E}),K=T({title:m().optional(),readOnlyHint:oe().optional(),destructiveHint:oe().
optional(),idempotentHint:oe().optional(),openWorldHint:oe().optional()}),se=h.extend({method:q("notifications/tools/lis\
t_changed"),params:g.optional()}),le=T({name:m().optional()}),me=T({hints:M(le).optional(),costPriority:W().min(0).max(1).
optional(),speedPriority:W().min(0).max(1).optional(),intelligencePriority:W().min(0).max(1).optional()}),Pe=T({mode:ge(
["auto","required","none"]).optional()}),Le=T({type:q("boolean"),title:m().optional(),description:m().optional(),default:oe().
optional()}),Oe=T({type:q("string"),title:m().optional(),description:m().optional(),minLength:W().optional(),maxLength:W().
optional(),format:ge(["email","uri","date","date-time"]).optional(),default:m().optional()}),Ve=T({type:ge(["number","in\
teger"]),title:m().optional(),description:m().optional(),minimum:W().optional(),maximum:W().optional(),default:W().optional()}),
qe=T({type:q("string"),title:m().optional(),description:m().optional(),enum:M(m()),default:m().optional()}),kt=T({type:q(
"string"),title:m().optional(),description:m().optional(),oneOf:M(T({const:m(),title:m()})),default:m().optional()}),We=T(
{type:q("string"),title:m().optional(),description:m().optional(),enum:M(m()),enumNames:M(m()).optional(),default:m().optional()}),
Bt=ie([qe,kt]),xt=T({type:q("array"),title:m().optional(),description:m().optional(),minItems:W().optional(),maxItems:W().
optional(),items:T({type:q("string"),enum:M(m())}),default:M(m()).optional()}),Kt=T({type:q("array"),title:m().optional(),
description:m().optional(),minItems:W().optional(),maxItems:W().optional(),items:T({anyOf:M(T({const:m(),title:m()}))}),
default:M(m()).optional()}),cr=ie([xt,Kt]),ur=ie([We,Bt,cr]),qr=ie([ur,Le,Oe,Ve]),Ur=f.extend({mode:q("form").optional(),
message:m(),requestedSchema:T({type:q("object"),properties:ne(m(),qr),required:M(m()).optional()}).catchall(ue())}),Lr=T(
{type:q("ref/resource"),uri:m()}),Vr=T({type:q("ref/prompt"),name:m()}),Zo=T({uri:m().startsWith("file://"),name:m().optional(),
_meta:ne(m(),ue()).optional()}),lr=$.shape,Fo=T({experimental:lr.experimental,sampling:lr.sampling,elicitation:lr.elicitation,
roots:lr.roots,extensions:lr.extensions}),It=R.shape,wn=T({experimental:It.experimental,logging:It.logging,completions:It.
completions,prompts:It.prompts,resources:It.resources,tools:It.tools,extensions:It.extensions}),kn=pe({progressToken:n.optional(),
[nr]:m(),[So]:k.optional(),[or]:Fo,[Er]:a.optional()}),Zr=T({...v.shape,...b.shape,description:m().optional(),inputSchema:pe(
{$schema:m().optional(),type:q("object")}),outputSchema:pe({$schema:m().optional()}).optional(),annotations:K.optional(),
_meta:ne(m(),ue()).optional()}),Jo=T({type:q("tool_result"),toolUseId:m(),content:M(E),structuredContent:ue().optional(),
isError:oe().optional(),_meta:ne(m(),ue()).optional()}),In=ie([x,B,ee,Y,Jo]),Fr=T({role:o,content:ie([In,M(In)]),_meta:ne(
m(),ue()).optional()}),Rn=m(),Pn=pe({[Jt]:k.optional().catch(void 0)}),En=Pn.optional();function nt(Be){return pe({_meta:En,
resultType:Rn.default("complete"),...Be})}let Ho=nt({}),Ya=nt({nextCursor:i.optional()}),Tn=nt({content:M(E),structuredContent:ue().
optional(),isError:oe().optional()}),Bo=nt({ttlMs:W().int().min(0),cacheScope:ge(["public","private"]),tools:M(Zr),nextCursor:i.
optional()}),Ko=nt({ttlMs:W().int().min(0),cacheScope:ge(["public","private"]),prompts:M(_),nextCursor:i.optional()}),Go=nt(
{description:m().optional(),messages:M(L)}),Wo=nt({ttlMs:W().int().min(0),cacheScope:ge(["public","private"]),resources:M(
Me),nextCursor:i.optional()}),Xo=nt({ttlMs:W().int().min(0),cacheScope:ge(["public","private"]),resourceTemplates:M(be),
nextCursor:i.optional()}),Yo=nt({ttlMs:W().int().min(0),cacheScope:ge(["public","private"]),contents:M(ie([he,Re]))}),Qo=nt(
{completion:T({values:M(m()).max(100),total:W().int().optional(),hasMore:oe().optional()}).loose()}),Qa=nt({ttlMs:W().int().
min(0),cacheScope:ge(["public","private"])}),ei=nt({ttlMs:W().int().min(0).catch(0),cacheScope:ge(["public","private"]).
catch("private"),supportedVersions:M(m()),capabilities:wn,instructions:m().optional()}),dr=T({messages:M(Fr),modelPreferences:me.
optional(),systemPrompt:m().optional(),includeContext:ge(["none","thisServer","allServers"]).optional(),temperature:W().
optional(),maxTokens:W().int(),stopSequences:M(m()).optional(),metadata:t.optional(),tools:M(Zr).optional(),toolChoice:Pe.
optional()}),ti=T({method:q("sampling/createMessage"),params:dr}),ri=T({method:q("roots/list"),params:T({_meta:ne(m(),ue()).
optional()}).optional()}),ni=T({...Fr.shape,model:m(),stopReason:m().optional()}),oi=T({roots:M(Zo)}),ii=T({action:ge(["\
accept","decline","cancel"]),content:ne(m(),ie([m(),W(),oe(),M(m())])).optional()}),ai=T({mode:q("url"),message:m(),url:m().
url()}),si=ie([Ur,ai]),ci=T({method:q("elicitation/create"),params:si}),ui=ie([ti,ri,ci]),li=ie([ni,oi,ii]),di=ne(m(),ui),
mi=ne(m(),li),Jr=nt({inputRequests:di.optional(),requestState:m().optional()}),Hr={inputResponses:mi.optional(),requestState:m().
optional()},es=T({_meta:kn,...Hr}),ts=pe({progressToken:n.optional()});function $t(Be,Kr){return T({method:q(Be),params:T(
{_meta:kn,...Kr})})}function St(Be,Kr){return T({method:q(Be),params:T({_meta:ts.optional(),...Kr}).optional()})}let pi={
name:m(),arguments:ne(m(),ue()).optional(),...Hr},Ot={cursor:i.optional()},rs=$t("tools/call",pi),ns=$t("tools/list",Ot),
os=$t("prompts/list",Ot),is=$t("prompts/get",{name:m(),arguments:ne(m(),m()).optional(),...Hr}),as=$t("resources/list",Ot),
ss=$t("resources/templates/list",Ot),cs=$t("resources/read",{uri:m(),...Hr}),fi={ref:ie([Vr,Lr]),argument:T({name:m(),value:m()}),
context:T({arguments:ne(m(),m()).optional()}).optional()},us=$t("completion/complete",fi),ls=$t("server/discover",{}),xn=T(
{toolsListChanged:oe().optional(),promptsListChanged:oe().optional(),resourcesListChanged:oe().optional(),resourceSubscriptions:M(
m()).optional()}),hi={notifications:xn},ds=$t("subscriptions/listen",hi),ms=Pn.extend({"io.modelcontextprotocol/subscrip\
tionId":r}),gi=pe({_meta:ms,resultType:Rn.default("complete")}),mr={"tools/call":St("tools/call",pi),"tools/list":St("to\
ols/list",Ot),"prompts/get":St("prompts/get",{name:m(),arguments:ne(m(),m()).optional()}),"prompts/list":St("prompts/lis\
t",Ot),"resources/list":St("resources/list",Ot),"resources/templates/list":St("resources/templates/list",Ot),"resources/\
read":St("resources/read",{uri:m()}),"completion/complete":St("completion/complete",fi),"server/discover":St("server/dis\
cover",{}),"subscriptions/listen":St("subscriptions/listen",hi)};function ft(Be){return pe({_meta:En,...Be})}let ps={"to\
ols/call":ft({content:M(E),structuredContent:ue().optional(),isError:oe().optional()}),"tools/list":ft({ttlMs:W().int().
min(0),cacheScope:ge(["public","private"]),tools:M(Zr),nextCursor:i.optional()}),"prompts/get":ft({description:m().optional(),
messages:M(L)}),"prompts/list":ft({ttlMs:W().int().min(0),cacheScope:ge(["public","private"]),prompts:M(_),nextCursor:i.
optional()}),"resources/list":ft({ttlMs:W().int().min(0),cacheScope:ge(["public","private"]),resources:M(Me),nextCursor:i.
optional()}),"resources/templates/list":ft({ttlMs:W().int().min(0),cacheScope:ge(["public","private"]),resourceTemplates:M(
be),nextCursor:i.optional()}),"resources/read":ft({ttlMs:W().int().min(0),cacheScope:ge(["public","private"]),contents:M(
ie([he,Re]))}),"completion/complete":ft({completion:T({values:M(m()).max(100),total:W().int().optional(),hasMore:oe().optional()}).
loose()}),"server/discover":ft({ttlMs:W().int().min(0).catch(0),cacheScope:ge(["public","private"]).catch("private"),supportedVersions:M(
m()),capabilities:wn,instructions:m().optional()}),"subscriptions/listen":ft({})},Br=pe({"io.modelcontextprotocol/subscr\
iptionId":r.optional()}),On=T({method:q("notifications/subscriptions/acknowledged"),params:T({_meta:Br.optional(),notifications:xn})}),
jn=T({_meta:Br.optional(),requestId:r,reason:m().optional()}),Nn=T({method:q("notifications/cancelled"),params:jn}),Md={
"notifications/cancelled":Nn,"notifications/progress":D,"notifications/message":Q,"notifications/resources/updated":z,"n\
otifications/resources/list_changed":O,"notifications/tools/list_changed":se,"notifications/prompts/list_changed":w,"not\
ifications/subscriptions/acknowledged":On},ct=Be=>T({jsonrpc:q("2.0"),id:ie([m(),W().int()]),result:Be}).strict();return{
JSONValueSchema:e,JSONObjectSchema:t,ProgressTokenSchema:n,CursorSchema:i,RequestIdSchema:r,RoleSchema:o,LoggingLevelSchema:a,
TaskMetadataSchema:c,RelatedTaskMetadataSchema:u,RequestMetaSchema:l,BaseRequestParamsSchema:d,TaskAugmentedRequestParamsSchema:f,
NotificationsParamsSchema:g,NotificationSchema:h,IconSchema:y,IconsSchema:b,BaseMetadataSchema:v,ImplementationSchema:k,
ClientTasksCapabilitySchema:j,ServerTasksCapabilitySchema:I,ClientCapabilitiesSchema:$,ServerCapabilitiesSchema:R,ProgressSchema:C,
ProgressNotificationParamsSchema:V,ProgressNotificationSchema:D,LoggingMessageNotificationParamsSchema:Z,LoggingMessageNotificationSchema:Q,
ResourceContentsSchema:re,TextResourceContentsSchema:he,BlobResourceContentsSchema:Re,AnnotationsSchema:Te,ResourceSchema:Me,
ResourceTemplateSchema:be,ResourceListChangedNotificationSchema:O,ResourceUpdatedNotificationParamsSchema:U,ResourceUpdatedNotificationSchema:z,
PromptArgumentSchema:p,PromptSchema:_,PromptListChangedNotificationSchema:w,TextContentSchema:x,ImageContentSchema:B,AudioContentSchema:ee,
ToolUseContentSchema:Y,EmbeddedResourceSchema:$e,ResourceLinkSchema:xe,ContentBlockSchema:E,PromptMessageSchema:L,ToolAnnotationsSchema:K,
ToolListChangedNotificationSchema:se,ModelHintSchema:le,ModelPreferencesSchema:me,ToolChoiceSchema:Pe,BooleanSchemaSchema:Le,
StringSchemaSchema:Oe,NumberSchemaSchema:Ve,UntitledSingleSelectEnumSchemaSchema:qe,TitledSingleSelectEnumSchemaSchema:kt,
LegacyTitledEnumSchemaSchema:We,SingleSelectEnumSchemaSchema:Bt,UntitledMultiSelectEnumSchemaSchema:xt,TitledMultiSelectEnumSchemaSchema:Kt,
MultiSelectEnumSchemaSchema:cr,EnumSchemaSchema:ur,PrimitiveSchemaDefinitionSchema:qr,ElicitRequestFormParamsSchema:Ur,ResourceTemplateReferenceSchema:Lr,
PromptReferenceSchema:Vr,RootSchema:Zo,ClientCapabilities2026Schema:Fo,ServerCapabilities2026Schema:wn,RequestMetaEnvelopeSchema:kn,
ToolSchema:Zr,ToolResultContentSchema:Jo,SamplingMessageContentBlockSchema:In,SamplingMessageSchema:Fr,ResultTypeSchema:Rn,
ResultMetaSchema:Pn,ResultSchema:Ho,PaginatedResultSchema:Ya,CallToolResultSchema:Tn,ListToolsResultSchema:Bo,ListPromptsResultSchema:Ko,
GetPromptResultSchema:Go,ListResourcesResultSchema:Wo,ListResourceTemplatesResultSchema:Xo,ReadResourceResultSchema:Yo,CompleteResultSchema:Qo,
CacheableResultSchema:Qa,DiscoverResultSchema:ei,CreateMessageRequestParamsSchema:dr,CreateMessageRequestSchema:ti,ListRootsRequestSchema:ri,
CreateMessageResultSchema:ni,ListRootsResultSchema:oi,ElicitResultSchema:ii,ElicitRequestURLParamsSchema:ai,ElicitRequestParamsSchema:si,
ElicitRequestSchema:ci,InputRequestSchema:ui,InputResponseSchema:li,InputRequestsSchema:di,InputResponsesSchema:mi,InputRequiredResultSchema:Jr,
InputResponseRequestParamsSchema:es,CallToolRequestSchema:rs,ListToolsRequestSchema:ns,ListPromptsRequestSchema:os,GetPromptRequestSchema:is,
ListResourcesRequestSchema:as,ListResourceTemplatesRequestSchema:ss,ReadResourceRequestSchema:cs,CompleteRequestSchema:us,
DiscoverRequestSchema:ls,SubscriptionFilterSchema:xn,SubscriptionsListenRequestSchema:ds,SubscriptionsListenResultMetaSchema:ms,
SubscriptionsListenResultSchema:gi,dispatchRequestSchemas:mr,dispatchResultSchemas:ps,NotificationMetaSchema:Br,SubscriptionsAcknowledgedNotificationSchema:On,
CancelledNotificationParamsSchema:jn,CancelledNotificationSchema:Nn,notificationSchemas2026:Md,JSONRPCResultResponseSchema:ct(
Ho),CallToolResultResponseSchema:ct(ie([Tn,Jr])),ListToolsResultResponseSchema:ct(Bo),ListPromptsResultResponseSchema:ct(
Ko),GetPromptResultResponseSchema:ct(ie([Go,Jr])),ListResourcesResultResponseSchema:ct(Wo),ListResourceTemplatesResultResponseSchema:ct(
Xo),ReadResourceResultResponseSchema:ct(ie([Yo,Jr])),CompleteResultResponseSchema:ct(Qo),DiscoverResultResponseSchema:ct(
ei),SubscriptionsListenResultResponseSchema:ct(gi)}}var XP;function Dr(){return XP??=WP()}var YP=["tools/list","prompts/\
list","resources/list","resources/templates/list","resources/read","server/discover"];function QP(e){return YP.includes(
e)}var No=Symbol("modelcontextprotocol.resultCacheHintFallback");function yd(e,t){if(t===void 0)return e;let n=e[No];if(n===
void 0)return{...e,[No]:t};let i={},r=n.ttlMs??t.ttlMs;r!==void 0&&(i.ttlMs=r);let o=n.cacheScope??t.cacheScope;return o!==
void 0&&(i.cacheScope=o),{...e,[No]:i}}function eE(e){return e[No]}function Bv(e){return typeof e=="number"&&Number.isSafeInteger(
e)&&e>=0}function Kv(e){return e==="public"||e==="private"}function Gv(e,t){if(e.ttlMs!==void 0&&!Bv(e.ttlMs))throw new RangeError(
`Invalid cache hint for ${t}: ttlMs must be a non-negative safe integer (got ${String(e.ttlMs)})`);if(e.cacheScope!==void 0&&
!Kv(e.cacheScope))throw new RangeError(`Invalid cache hint for ${t}: cacheScope must be 'public' or 'private' (got ${String(
e.cacheScope)})`)}var te=(function(e){return e[e.ParseError=-32700]="ParseError",e[e.InvalidRequest=-32600]="InvalidRequ\
est",e[e.MethodNotFound=-32601]="MethodNotFound",e[e.InvalidParams=-32602]="InvalidParams",e[e.InternalError=-32603]="In\
ternalError",e[e.ResourceNotFound=-32002]="ResourceNotFound",e[e.MissingRequiredClientCapability=-32021]="MissingRequire\
dClientCapability",e[e.UnsupportedProtocolVersion=-32022]="UnsupportedProtocolVersion",e[e.UrlElicitationRequired=-32042]=
"UrlElicitationRequired",e})({}),de=class oz extends Error{static{Object.defineProperty(this,"mcpBrand",{value:"mcp.Prot\
ocolError"})}static[Symbol.hasInstance](t){return Co(this,t)}static isInstance(t){if(typeof this!="function")throw new TypeError(
"isInstance must be called on the class (e.g. `SdkError.isInstance(value)`); for callbacks use `v => SdkError.isInstance\
(v)`");return Co(this,t)}constructor(t,n,i){super(n),this.code=t,this.data=i,this.name="ProtocolError",Zv(this,new.target)}static fromError(t,n,i){
if(t===te.UrlElicitationRequired&&i){let r=i;if(r.elicitations)return new iz(r.elicitations,n)}if(t===te.UnsupportedProtocolVersion&&
i){let r=i;if(Array.isArray(r.supported)&&typeof r.requested=="string")return new Mo({supported:r.supported,requested:r.
requested},n)}if(t===te.InvalidParams||t===te.ResourceNotFound){let r=i;if(typeof r?.uri=="string"&&(t===te.ResourceNotFound||
Object.keys(r).length===1))return new _d(r.uri,n)}if(t===te.MissingRequiredClientCapability&&i){let r=i;if(r.requiredCapabilities!==
null&&typeof r.requiredCapabilities=="object"&&!Array.isArray(r.requiredCapabilities))return new bd({requiredCapabilities:r.
requiredCapabilities},n)}return new oz(t,n,i)}},_d=class extends de{static{Object.defineProperty(this,"mcpBrand",{value:"\
mcp.ResourceNotFoundError"})}constructor(e,t=`Resource not found: ${e}`){super(te.InvalidParams,t,{uri:e})}get uri(){return this.
data.uri}},iz=class extends de{static{Object.defineProperty(this,"mcpBrand",{value:"mcp.UrlElicitationRequiredError"})}constructor(e,t=`\
URL elicitation${e.length>1?"s":""} required`){super(te.UrlElicitationRequired,t,{elicitations:e})}get elicitations(){return this.
data?.elicitations??[]}},Mo=class extends de{static{Object.defineProperty(this,"mcpBrand",{value:"mcp.UnsupportedProtoco\
lVersionError"})}constructor(e,t=`Unsupported protocol version: ${e.requested}`){super(te.UnsupportedProtocolVersion,t,e)}get supported(){
return this.data.supported}get requested(){return this.data.requested}},bd=class extends de{static{Object.defineProperty(
this,"mcpBrand",{value:"mcp.MissingRequiredClientCapabilityError"})}constructor(e,t=`Missing required client capabilitie\
s: ${Object.keys(e.requiredCapabilities).join(", ")}`){super(te.MissingRequiredClientCapability,t,e)}get requiredCapabilities(){
return this.data.requiredCapabilities}},tE=0,rE="private",nE=["tools/call","prompts/get","resources/read"];function oE(e,t){
let n=t.resultType;if(n===void 0)return{...t,resultType:"complete"};if(n==="complete"||nE.includes(e))return t;throw new de(
te.InternalError,`Handler for ${e} returned resultType '${String(n)}', but results of ${e} only support 'complete' on pr\
otocol revision 2026-07-28`)}function iE(e,t){let n=eE(t);if(t.resultType!=="complete"||!QP(e))return n===void 0?t:lE(t);
let i=t,r=Bv(i.ttlMs)?i.ttlMs:cE(n),o=Kv(i.cacheScope)?i.cacheScope:uE(n),a={...i,ttlMs:r,cacheScope:o};return delete a[No],
a}function aE(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function sE(e,t){if(t===void 0)return e;let n=e.
_meta;return n===void 0?{...e,_meta:{[Jt]:t}}:!aE(n)||n[Jt]!==void 0?e:{...e,_meta:{...n,[Jt]:t}}}function cE(e){return e!==
void 0&&Bv(e.ttlMs)?e.ttlMs:tE}function uE(e){return e!==void 0&&Kv(e.cacheScope)?e.cacheScope:rE}function lE(e){let t={
...e};return delete t[No],t}var dE=["elicitation/create","sampling/createMessage","roots/list"],dd;function az(){if(dd)return dd;
let e=Dr();return dd={request:{"elicitation/create":T({method:q("elicitation/create"),params:e.ElicitRequestParamsSchema}),
"sampling/createMessage":T({method:q("sampling/createMessage"),params:e.CreateMessageRequestParamsSchema}),"roots/list":T(
{method:q("roots/list"),params:pe({}).optional()})},response:{"elicitation/create":e.ElicitResultSchema,"sampling/create\
Message":e.CreateMessageResultSchema,"roots/list":e.ListRootsResultSchema}},dd}function sz(e){return dE.includes(e)}function Av(e){return sz(e)?az().request[e]:void 0}function mE(e){return sz(e)?az().
response[e]:void 0}var Wv={"tools/call":null,"tools/list":null,"prompts/get":null,"prompts/list":null,"resources/list":null,
"resources/templates/list":null,"resources/read":null,"completion/complete":null,"server/discover":null,"subscriptions/l\
isten":null},cz={"notifications/cancelled":null,"notifications/progress":null,"notifications/message":null,"notification\
s/resources/updated":null,"notifications/resources/list_changed":null,"notifications/tools/list_changed":null,"notificat\
ions/prompts/list_changed":null,"notifications/subscriptions/acknowledged":null};function uz(e){return Object.prototype.
hasOwnProperty.call(Wv,e)}function lz(e){return Object.prototype.hasOwnProperty.call(cz,e)}function pE(e){return Object.
prototype.hasOwnProperty.call(Wv,e)}function fE(e){return uz(e)?Dr().dispatchRequestSchemas[e]:void 0}function hE(e){return pE(
e)?Dr().dispatchResultSchemas[e]:void 0}function gE(e){return lz(e)?Dr().notificationSchemas2026[e]:void 0}var aA=Object.
keys(Wv),sA=Object.keys(cz);function Fa(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Va(e,t){if(e===
void 0)return{ok:!1,reason:"not-in-era"};let n=e.safeParse(t);return n.success?{ok:!0,value:n.data}:{ok:!1,reason:"inval\
id",message:String(n.error)}}var vE={ok:!1,reason:"not-in-era"},yE=[nr,or];function _E(e,t){let n=t,i=!1,r=()=>(i||(n={...n},
i=!0),n),o=t.tools;e==="tools/list"&&Array.isArray(o)&&o.some(s=>Fa(s)&&"execution"in s)&&(r().tools=o.map(s=>{if(!Fa(s)||
!("execution"in s))return s;let c={...s};return delete c.execution,c}));let a=t.capabilities;if(Fa(a)&&"tasks"in a){let s={
...a};delete s.tasks,r().capabilities=s}return n}var Xv={era:"2026-07-28",hasRequestMethod:uz,hasNotificationMethod:lz,hasInputRequestMethod:e=>Av(
e)!==void 0,validateRequest:(e,t)=>Va(fE(e),t),validateResult:(e,t)=>Va(hE(e),t),validateNotification:(e,t)=>Va(gE(e),t),
validateInputRequest:(e,t)=>Va(Av(e),t),validateInputResponse:(e,t)=>Va(mE(e),t),samplingResultVariant:()=>vE,outboundEnvelope(e){
return{[nr]:e.protocolVersion,[So]:e.clientInfo,[or]:e.clientCapabilities,...e.logLevel!==void 0&&{[Er]:e.logLevel}}},validateEnvelopeMeta(e){
let t=[];for(let i of yE)i in e||t.push({key:i,problem:"missing"});let n=Dr().RequestMetaEnvelopeSchema.safeParse(e);if(!n.
success)for(let i of n.error.issues){let r=i.path.map(String),o=r.length>0?r.join("."):"_meta";r.length===1&&t.some(a=>a.
key===o&&a.problem==="missing")||t.push({key:o,problem:i.message})}return t},projectCallToolResult:e=>WS(e),inputRequestSchema:Av,
decodeResult(e,t){if(!Fa(t))return{kind:"invalid",error:new ye(ze.InvalidResult,`Invalid result for ${e}: not an object`,
{method:e})};let n=t.resultType;if(n===void 0)return{kind:"invalid",error:new ye(ze.InvalidResult,`Invalid result for ${e}\
: missing required resultType \u2014 servers implementing protocol revision 2026-07-28 MUST include it (the absent-means-comp\
lete bridge applies only to earlier-revision servers)`,{method:e,violation:"missing-resultType"})};if(typeof n!="string")
return{kind:"invalid",error:new ye(ze.InvalidResult,`Invalid result for ${e}: non-string resultType`,{method:e,resultType:n})};
if(n==="input_required"){let a=t.inputRequests,s=Fa(a)?a:{},c=t.requestState,u=t._meta===void 0?void 0:Dr().ResultMetaSchema.
safeParse(t._meta),l=u?.success?u.data:void 0;return Object.keys(s).length===0&&typeof c!="string"?{kind:"invalid",error:new ye(
ze.InvalidResult,`Invalid result for ${e}: input_required carries neither inputRequests nor requestState (every input_re\
quired result must include at least one of the two)`,{method:e,violation:"input-required-missing-both"})}:{kind:"input_r\
equired",inputRequests:s,...typeof c=="string"&&{requestState:c},...l!==void 0&&{_meta:l}}}if(n!=="complete")return{kind:"\
invalid",error:new ye(ze.UnsupportedResultType,`Unsupported result type '${n}' for ${e}`,{resultType:n,method:e})};let i=bE(),
r=Object.hasOwn(i,e)?i[e]:void 0;if(r!==void 0){let a=r.safeParse(t);if(!a.success)return{kind:"invalid",error:new ye(ze.
InvalidResult,`Invalid result for ${e}: ${a.error}`,{method:e})}}let o={...t};return delete o.resultType,{kind:"complete",
result:o}},encodeResult(e,t,n){return sE(iE(e,oE(e,_E(e,t))),n)},encodeErrorCode:e=>e===-32002?-32602:e,checkInboundEnvelope(e){
if(e.envelope===void 0)return"Request is missing the required _meta envelope for protocol revision 2026-07-28 (io.modelc\
ontextprotocol/protocolVersion, io.modelcontextprotocol/clientCapabilities)";let t=Dr().RequestMetaEnvelopeSchema.safeParse(
e.envelope);if(!t.success)return`Invalid _meta envelope for protocol revision 2026-07-28: ${t.error.issues.map(n=>n.message).
join("; ")}`}},md;function bE(){if(md)return md;let e=Dr();return md={"tools/call":e.CallToolResultSchema,"tools/list":e.
ListToolsResultSchema,"prompts/get":e.GetPromptResultSchema,"prompts/list":e.ListPromptsResultSchema,"resources/list":e.
ListResourcesResultSchema,"resources/templates/list":e.ListResourceTemplatesResultSchema,"resources/read":e.ReadResourceResultSchema,
"completion/complete":e.CompleteResultSchema,"server/discover":e.DiscoverResultSchema},md}var Ba="2026-07-28";function ar(e){return e!==void 0&&Do(e)?Xv:Hv}function AS(e){return e.revision!==void 0?ar(e.revision).
era:e.era==="modern"?Xv.era:Hv.era}function Dv(e){return dz.some(t=>t.hasRequestMethod(e))}function Mv(e){return dz.some(
t=>t.hasNotificationMethod(e))}function DS(e){return e==="tasks/get"||e==="tasks/cancel"}var dz=[Hv,Xv];function MS(e){return e!==
null&&typeof e=="object"&&!Array.isArray(e)}function bn(e){if(!MS(e))return;let t=e._meta;return MS(t)?t:void 0}function $d(e){
let t=bn(e);return t!==void 0&&nr in t}function Sd(e){let t=bn(e)?.[nr];return typeof t=="string"?t:void 0}function zd(e){
return ar(Ba).validateEnvelopeMeta(e)}var $E=Py({AnnotationsSchema:()=>ir,AudioContentSchema:()=>Eo,BaseMetadataSchema:()=>rr,
BaseRequestParamsSchema:()=>Qe,BlobResourceContentsSchema:()=>Ta,BooleanSchemaSchema:()=>Ca,CallToolRequestParamsSchema:()=>Sl,
CallToolRequestSchema:()=>zl,CallToolResultSchema:()=>Na,CancelTaskRequestSchema:()=>_v,CancelTaskResultSchema:()=>bv,CancelledNotificationParamsSchema:()=>ku,
CancelledNotificationSchema:()=>wa,ClientCapabilitiesSchema:()=>Eu,ClientNotificationSchema:()=>Sv,ClientRequestSchema:()=>$v,
ClientResultSchema:()=>zv,ClientTasksCapabilitySchema:()=>Ru,CompatibilityCallToolResultSchema:()=>cv,CompleteRequestParamsSchema:()=>Wl,
CompleteRequestSchema:()=>Xl,CompleteResultSchema:()=>Yl,ContentBlockSchema:()=>To,CreateMessageRequestParamsSchema:()=>Cl,
CreateMessageRequestSchema:()=>Al,CreateMessageResultSchema:()=>Dl,CreateMessageResultWithToolsSchema:()=>Ml,CreateTaskResultSchema:()=>dv,
CursorSchema:()=>va,DiscoverRequestSchema:()=>Nu,DiscoverResultSchema:()=>Cu,ElicitRequestFormParamsSchema:()=>jo,ElicitRequestParamsSchema:()=>Zl,
ElicitRequestSchema:()=>Fl,ElicitRequestURLParamsSchema:()=>Vl,ElicitResultSchema:()=>Bl,ElicitationCompleteNotificationParamsSchema:()=>Jl,
ElicitationCompleteNotificationSchema:()=>Hl,EmbeddedResourceSchema:()=>pl,EmptyResultSchema:()=>za,EnumSchemaSchema:()=>Ll,
GetPromptRequestParamsSchema:()=>ll,GetPromptRequestSchema:()=>dl,GetPromptResultSchema:()=>gl,GetTaskPayloadRequestSchema:()=>hv,
GetTaskPayloadResultSchema:()=>gv,GetTaskRequestSchema:()=>pv,GetTaskResultSchema:()=>fv,IconSchema:()=>Iu,IconsSchema:()=>xr,
ImageContentSchema:()=>Po,ImplementationSchema:()=>ko,InitializeRequestParamsSchema:()=>Tu,InitializeRequestSchema:()=>xu,
InitializeResultSchema:()=>Ou,InitializedNotificationSchema:()=>ju,JSONArraySchema:()=>iv,JSONObjectSchema:()=>Fe,JSONRPCErrorResponseSchema:()=>wo,
JSONRPCMessageSchema:()=>Sa,JSONRPCNotificationSchema:()=>$a,JSONRPCRequestSchema:()=>ba,JSONRPCResponseSchema:()=>av,JSONRPCResultResponseSchema:()=>zo,
JSONValueSchema:()=>Pr,LegacyTitledEnumSchemaSchema:()=>Ma,ListChangedOptionsBaseSchema:()=>uv,ListPromptsRequestSchema:()=>cl,
ListPromptsResultSchema:()=>ul,ListResourceTemplatesRequestSchema:()=>Vu,ListResourceTemplatesResultSchema:()=>Zu,ListResourcesRequestSchema:()=>Uu,
ListResourcesResultSchema:()=>Lu,ListRootsRequestSchema:()=>ed,ListRootsResultSchema:()=>td,ListTasksRequestSchema:()=>vv,
ListTasksResultSchema:()=>yv,ListToolsRequestSchema:()=>bl,ListToolsResultSchema:()=>$l,LoggingLevelSchema:()=>Cr,LoggingMessageNotificationParamsSchema:()=>Rl,
LoggingMessageNotificationSchema:()=>Pl,ModelHintSchema:()=>El,ModelPreferencesSchema:()=>Tl,MultiSelectEnumSchemaSchema:()=>Ul,
NotificationSchema:()=>st,NotificationsParamsSchema:()=>at,NumberSchemaSchema:()=>Oo,PaginatedRequestParamsSchema:()=>Mu,
PaginatedRequestSchema:()=>Or,PaginatedResultSchema:()=>jr,PingRequestSchema:()=>Ia,PrimitiveSchemaDefinitionSchema:()=>La,
ProgressNotificationParamsSchema:()=>Du,ProgressNotificationSchema:()=>Ra,ProgressSchema:()=>Au,ProgressTokenSchema:()=>ga,
PromptArgumentSchema:()=>al,PromptListChangedNotificationSchema:()=>vl,PromptMessageSchema:()=>hl,PromptReferenceSchema:()=>Gl,
PromptSchema:()=>sl,ReadResourceRequestParamsSchema:()=>Fu,ReadResourceRequestSchema:()=>Ju,ReadResourceResultSchema:()=>Hu,
RelatedTaskMetadataSchema:()=>wu,RequestIdSchema:()=>Tr,RequestMetaSchema:()=>ya,RequestSchema:()=>Je,ResourceContentsSchema:()=>Pa,
ResourceLinkSchema:()=>fl,ResourceListChangedNotificationSchema:()=>Bu,ResourceRequestParamsSchema:()=>Io,ResourceSchema:()=>xa,
ResourceTemplateReferenceSchema:()=>Kl,ResourceTemplateSchema:()=>qu,ResourceUpdatedNotificationParamsSchema:()=>ol,ResourceUpdatedNotificationSchema:()=>il,
ResultMetaObjectSchema:()=>_a,ResultSchema:()=>He,RoleSchema:()=>Nr,RootSchema:()=>Ql,RootsListChangedNotificationSchema:()=>rd,
SamplingContentSchema:()=>jl,SamplingMessageContentBlockSchema:()=>pn,SamplingMessageSchema:()=>Nl,ServerCapabilitiesSchema:()=>ka,
ServerNotificationSchema:()=>kv,ServerRequestSchema:()=>wv,ServerResultSchema:()=>Iv,ServerTasksCapabilitySchema:()=>Pu,
SetLevelRequestParamsSchema:()=>kl,SetLevelRequestSchema:()=>Il,SingleSelectEnumSchemaSchema:()=>ql,StringSchemaSchema:()=>xo,
SubscribeRequestParamsSchema:()=>Ku,SubscribeRequestSchema:()=>Gu,SubscriptionFilterSchema:()=>Oa,SubscriptionsAcknowledgedNotificationParamsSchema:()=>el,
SubscriptionsAcknowledgedNotificationSchema:()=>tl,SubscriptionsListenRequestParamsSchema:()=>Yu,SubscriptionsListenRequestSchema:()=>Qu,
SubscriptionsListenResultMetaSchema:()=>rl,SubscriptionsListenResultSchema:()=>nl,TaskAugmentedRequestParamsSchema:()=>vn,
TaskCreationParamsSchema:()=>lv,TaskMetadataSchema:()=>zu,TaskSchema:()=>Ar,TaskStatusNotificationParamsSchema:()=>od,TaskStatusNotificationSchema:()=>mv,
TaskStatusSchema:()=>nd,TextContentSchema:()=>Ro,TextResourceContentsSchema:()=>Ea,TitledMultiSelectEnumSchemaSchema:()=>Ua,
TitledSingleSelectEnumSchemaSchema:()=>Da,ToolAnnotationsSchema:()=>yl,ToolChoiceSchema:()=>xl,ToolExecutionSchema:()=>_l,
ToolListChangedNotificationSchema:()=>wl,ToolResultContentSchema:()=>Ol,ToolSchema:()=>ja,ToolUseContentSchema:()=>ml,UnsubscribeRequestParamsSchema:()=>Wu,
UnsubscribeRequestSchema:()=>Xu,UntitledMultiSelectEnumSchemaSchema:()=>qa,UntitledSingleSelectEnumSchemaSchema:()=>Aa});var bt=e=>ba.safeParse(e).success,Mr=e=>$a.safeParse(e).success,_n=e=>zo.safeParse(e).success,$n=e=>wo.safeParse(e).success;var sr=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)&&e.resultType==="input_required";function Yv(e){if(e.params.ref.type!=="ref/prompt")throw new TypeError(`Expected CompleteRequestPrompt, but got ${e.params.
ref.type}`)}function Qv(e){if(e.params.ref.type!=="ref/resource")throw new TypeError(`Expected CompleteRequestResourceTe\
mplate, but got ${e.params.ref.type}`)}var qS="x-mcp-header",SE=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/,zE=new Set(["string","integer","boolean"]);function ey(e){let t=[],
n=new Map,i,r=(a,s,c)=>{if(a===null||typeof a!="object")return;let u=a;if(qS in u){if(!c||s.length===0)return`${pd(s)}: \
x-mcp-header is only permitted on properties statically reachable via a chain of 'properties' keys (not under items, add\
itionalProperties, oneOf/anyOf/allOf/not, if/then/else, or $ref)`;let d=u[qS];if(typeof d!="string"||d.length===0)return`${pd(
s)}: x-mcp-header MUST be a non-empty string`;if(!SE.test(d))return`${pd(s)}: x-mcp-header '${d}' is not a valid RFC 911\
0 token (no spaces, control characters or HTTP delimiters)`;let f=typeof u.type=="string"?u.type:void 0;if(f===void 0||!zE.
has(f)){let y=`${pd(s)}: x-mcp-header is only permitted on primitive-typed properties (string, integer, boolean); got ${f??
"<none>"}`;if(f!=="number")return y;i??=y}let g=d.toLowerCase(),h=n.get(g);if(h!==void 0)return`x-mcp-header '${d}' is n\
ot case-insensitively unique (also declared as '${h}')`;n.set(g,d),t.push({path:s,headerName:d,type:f})}let l=u.properties;
if(l!==null&&typeof l=="object")for(let[d,f]of Object.entries(l)){let g=r(f,[...s,d],c);if(g!==void 0)return g}for(let d of wE){
let f=u[d];if(f===void 0)continue;let g=Array.isArray(f)?f:f!==null&&typeof f=="object"&&kE.has(d)?Object.values(f):[f];
for(let h of g){let y=r(h,[...s,`<${d}>`],!1);if(y!==void 0)return y}}},o=r(e,[],!0);return o!==void 0?{valid:!1,reason:i??
o}:i===void 0?{valid:!0,declarations:t}:{valid:!1,reason:i,declarations:t}}var wE=["items","prefixItems","contains","add\
itionalProperties","unevaluatedProperties","unevaluatedItems","propertyNames","patternProperties","dependentSchemas","on\
eOf","anyOf","allOf","not","if","then","else","$defs","definitions"],kE=new Set(["patternProperties","dependentSchemas",
"$defs","definitions"]);function pd(e){return e.length===0?"<root>":e.join(".")}var hd=-32020,cA=[{rung:"http-method",order:1,evaluatedAt:"edge",codes:[-32e3],conformance:[],rationale:"The modern era \
is POST-only; GET/DELETE are body-less 2025-era session operations and are method-routed to legacy serving (405 when leg\
acy serving is not configured), before any body is read."},{rung:"jsonrpc-shape",order:2,evaluatedAt:"edge",codes:[te.InvalidRequest],
conformance:["server-stateless"],rationale:"The body must be a JSON-RPC request or notification: posted responses and ba\
tch arrays containing a modern or invalid element are rejected before classification (element-wise batch rule); all-lega\
cy arrays stay legacy traffic."},{rung:"era-classification",order:3,evaluatedAt:"edge",codes:[hd,te.UnsupportedProtocolVersion],
conformance:["server-stateless","http-header-validation","http-custom-header-server-validation"],rationale:"Body-primary\
 era classification with the protocol-version header as a cross-check; a header/body disagreement is rejected with -3202\
0 (HeaderMismatch), and an envelope-less request on a modern-only endpoint is answered with the unsupported-protocol-ver\
sion error naming the supported revisions."},{rung:"envelope",order:4,evaluatedAt:"edge",codes:[te.InvalidParams],conformance:[
"server-stateless"],rationale:"A present envelope claim with a malformed envelope \u2014 and a missing envelope on a request \
whose protocol-version header names a modern revision \u2014 is an invalid-params rejection naming the offending or missing k\
ey(s); never a silent fall back to legacy handling. This is the only place an invalid-params rejection maps to HTTP 400."},
{rung:"method-registry",order:5,evaluatedAt:"dispatch",codes:[te.MethodNotFound],conformance:["server-stateless"],rationale:"\
Method existence outranks parameter validity: a method absent from the negotiated revision\u2019s registry (or with no handle\
r installed) answers method-not-found before params or capabilities are looked at."},{rung:"request-params",order:6,evaluatedAt:"\
dispatch",codes:[te.InvalidParams],conformance:[],rationale:"Per-method params validation; emitted in-band by the dispat\
ch layer (HTTP 200), never via the ladder status table."},{rung:"standard-header-validation",order:7,evaluatedAt:"pre-di\
spatch",codes:[hd],conformance:["http-header-validation"],rationale:"SEP-2243 standard `MCP-Protocol-Version` / `Mcp-Met\
hod` / `Mcp-Name` headers \u2014 presence, sentinel decoding, and `Mcp-Name` \u2194 body cross-check \u2014 are validated by the HTTP e\
ntry on a modern-classified request after the supported-revision gate and before dispatch. The spec requires `MCP-Protoc\
ol-Version` and `Mcp-Method` on every modern *request* POST (`Mcp-Name` only for the methods that mirror `params.name` /\
 `params.uri` / `params.taskId`, see `MCP_NAME_HEADER_SOURCE`) and names them in that order, so a request missing severa\
l is answered by the earliest. Notification POSTs are exempt: the presence half runs on requests only, so a modern-envel\
oped notification is dispatched even with no standard headers at all. The classifier\u2019s own header-mismatch cells (protoc\
ol-version, `Mcp-Method` mismatch) stay on the edge `era-classification` rung; this rung carries the entry-layer presenc\
e/`Mcp-Name` half \u2014 including the missing `MCP-Protocol-Version` cell, which cannot live on the edge rung without breaki\
ng body-primary classification. Evaluated before the capability gate, the factory call, and the `Mcp-Param-*` rung so a \
request that fails several rungs is answered by the standard-header rung first. The documented order (after method-regis\
try 5 and request-params 6) is NOT the observed precedence: serveModern evaluates this rung immediately after the suppor\
ted-revision gate, so a request that also fails a dispatch rung is answered here before the dispatch rungs (5\u20136) are con\
sulted."},{rung:"client-capabilities",order:8,evaluatedAt:"pre-dispatch",codes:[te.MissingRequiredClientCapability],conformance:[
"server-stateless"],rationale:"The capability requirement is checked by the HTTP entry, pre-dispatch, against the valida\
ted envelope the classifier produced \u2014 pinning the spec-mandated HTTP 400 independently of how dispatch- and handler-pro\
duced errors are mapped. The documented order (after method resolution and params validation) is preserved observably on\
ly while the requirement table is empty: once a served method gains a requirement entry, a request that is missing the c\
apability and would also fail a dispatch rung is answered by this gate first, so the entry must consult the method regis\
try before the gate if the documented precedence is to stay observable."},{rung:"param-header-validation",order:9,evaluatedAt:"\
pre-dispatch",codes:[hd],conformance:["http-custom-header-server-validation"],rationale:"SEP-2243 `Mcp-Param-*` headers \
are validated against the named tool\u2019s `x-mcp-header` declarations and the body `arguments` after the tool registry is k\
nown and before dispatch reaches the handler; a missing/disagreeing/malformed header is rejected 400 / -32020 with the s\
ame shape as the standard-header cross-checks. The documented order (after method resolution and params validation) is p\
reserved observably only when the body `arguments` would otherwise validate: the check runs pre-dispatch, so a `tools/ca\
ll` that fails BOTH this rung and a dispatch-time rung (e.g. order-6 `request-params`, -32602) is answered by this gate \
first with 400 / -32020, not by the earlier-ordered rung."}],mz={[te.ParseError]:400,[te.InvalidRequest]:400,[te.MethodNotFound]:404,
[te.UnsupportedProtocolVersion]:400,[te.MissingRequiredClientCapability]:400,[hd]:400};function fd(e,t,n,i,r){return{kind:"reject",rung:e,cell:t,httpStatus:n,code:i.code,message:i.message,...i.data!==void 0&&
{data:i.data},settled:r}}function ty(e){if(!$d(e))return!1;let t=Sd(e);if(t===void 0||!Do(t))return!1;let n=bn(e);return n!==void 0&&zd(n).length===
0}function ry(e,t){switch(e.reason){case"http-method":return fd("http-method","modern-only-method-not-allowed",405,new de(
-32e3,"Method not allowed."),!0);case"batch":return fd("jsonrpc-shape","modern-only-batch-not-supported",400,new de(te.InvalidRequest,
"Bad Request: JSON-RPC batches are not supported by this endpoint"),!0);case"response":return fd("jsonrpc-shape","modern\
-only-response-post",400,new de(te.InvalidRequest,"Bad Request: JSON-RPC responses cannot be posted to this endpoint"),!0);case"\
notification":return;case"initialize":case"no-claim":{let n=e.requestedVersion;return fd("era-classification","modern-on\
ly-missing-envelope",400,n===void 0?new de(te.UnsupportedProtocolVersion,"Unsupported protocol version: the request did \
not name a protocol version",{supported:[...t]}):new Mo({supported:[...t],requested:n}),!0)}}}function wd(e,t){return na(
e,t)}function Za(e){return new Set(e.flatMap(t=>Object.keys(t.shape)))}function Ao(e){if(e==null)return!1;let t=typeof e;
return t!=="object"&&t!=="function"||!("~standard"in e)?!1:typeof e["~standard"]?.validate=="function"}var US=!1,Lv="dra\
ft-2020-12";function Sn(e,t="input"){let n=e["~standard"],i;if(n.jsonSchema)i=n.jsonSchema[t]({target:Lv});else if(n.vendor===
"zod"){if(!("_zod"in e))throw new Error("Schema appears to be from zod 3, which the SDK cannot convert to JSON Schema. U\
pgrade to zod >=4.2.0, or wrap your JSON Schema with fromJsonSchema().");US||(US=!0,console.warn("[mcp-sdk] Your zod ver\
sion does not implement `~standard.jsonSchema` (added in zod 4.2.0). Falling back to z.toJSONSchema(). Upgrade to zod >=\
4.2.0 to silence this warning.")),i=un(e,{target:Lv,io:t})}else throw new Error(`Schema library "${n.vendor}" does not i\
mplement StandardJSONSchemaV1 (\`~standard.jsonSchema\`). Upgrade to a version that does, or wrap your JSON Schema with fr\
omJsonSchema().`);if(t==="output")return i.type!==void 0?i:pz(i)?{type:"object",...i}:i;if(i.type!==void 0&&i.type!=="ob\
ject")throw new Error(`MCP tool and prompt schemas must describe objects (got type: ${JSON.stringify(i.type)}). Wrap you\
r schema in z.object({...}) or equivalent.`);return{type:"object",...i}}var IE=/^#\/(\$defs|definitions)\/([^/~%]+)$/;function pz(e,t=e){
if("properties"in e||"patternProperties"in e||"additionalProperties"in e||"required"in e)return!0;let n=typeof e.$ref=="\
string"&&IE.exec(e.$ref);if(n&&t[n[1]]?.[n[2]]?.type==="object")return!0;for(let i of["oneOf","anyOf","allOf"]){let r=e[i];
if(Array.isArray(r)&&r.length>0)return r.every(o=>o!==null&&typeof o=="object"&&(o.type==="object"||pz(o,"$id"in o?{}:t)))}
return!1}function RE(e){return e.path?.length?`${e.path.map(t=>String(typeof t=="object"?t.key:t)).join(".")}: ${e.message}`:
e.message}async function yn(e,t){let n=await e["~standard"].validate(t);return n.issues&&n.issues.length>0?{success:!1,error:n.
issues.map(i=>RE(i)).join(", ")}:{success:!0,data:n.value}}function PE(e){let t=un(e,{target:Lv,io:"input"});return typeof t.
pattern=="string"?t.pattern:void 0}var EE=/\\\.\\d\{(\d+)\}/;function TE(e){let t=EE.exec(e),n=[void 0,-1,0];return t&&n.
push(Number(t[1])),[!1,!0].flatMap(i=>[!1,!0].flatMap(r=>n.map(o=>Tt.datetime({local:i,offset:r,precision:o}))))}function xE(e,t){
let n;switch(e){case"email":n=[Yc()];break;case"uri":n=[vo()];break;case"date":n=[Tt.date()];break;case"date-time":n=TE(
t);break}return new Set(n.map(i=>PE(i)).filter(i=>i!==void 0))}function OE(e,t,n){return n!=="zod"?!0:xE(e,t).has(t)}function fz(e){
let t=Sn(e,"input"),n=t.properties||{},i=t.required||[];return Object.entries(n).map(([r,o])=>({name:r,description:o?.description,
required:i.includes(r)}))}function Ha(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function jE(e){try{return Sn(
e,"input")}catch(t){let n=t instanceof Error?t.message:String(t);throw new de(te.InvalidParams,`Elicitation requestedSch\
ema must describe an object with flat primitive properties: ${n}`)}}var NE=new Set(["$comment","deprecated","description",
"examples","readOnly","title","writeOnly"]);function ny(e){return NE.has(e)||e.startsWith("x-")}var CE=new Set(["$schema",
...Object.keys(jo.shape.requestedSchema.shape)]),LS={string:Za([xo,Aa,Da,Ma]),number:Za([Oo]),integer:Za([Oo]),boolean:Za(
[Ca]),array:Za([qa,Ua])},AE=new Set(xo.shape.format.unwrap().options);function DE(e,t,n,i){if(!Ha(e))return e;let r=typeof e.
type=="string"&&Object.hasOwn(LS,e.type)?LS[e.type]:void 0;if(r===void 0)return e;let o={};for(let[a,s]of Object.entries(
e))r.has(a)||ny(a)?o[a]=s:a==="pattern"&&e.type==="string"&&typeof e.format=="string"?AE.has(e.format)?(typeof s!="strin\
g"||!OE(e.format,s,n))&&i.push(`${t}.${a}`):o[a]=s:i.push(`${t}.${a}`);return o}function ME(e,t){let n={},i=[];for(let[r,
o]of Object.entries(e))r==="properties"&&Ha(o)?n[r]=Object.fromEntries(Object.entries(o).map(([a,s])=>[a,DE(s,`propertie\
s.${a}`,t,i)])):CE.has(r)?n[r]=o:ny(r)||i.push(r);if(i.length>0)throw new de(te.InvalidParams,`Elicitation requestedSche\
ma contains unsupported JSON Schema constraint(s) after Standard Schema conversion: ${i.join(", ")}`);return n}function qE(e,t){
if(!Ha(e.properties))return t;let n=Object.entries(e.properties).filter(([,i])=>!wd(La,i).success).map(([i])=>`propertie\
s.${i}`);return n.length>0?n.join(", "):t}function Vv(e,t,n=""){return Array.isArray(e)&&Array.isArray(t)?e.flatMap((i,r)=>Vv(
i,t[r],`${n}[${r}]`)):!Ha(e)||!Ha(t)?[]:Object.entries(e).flatMap(([i,r])=>{let o=n?`${n}.${i}`:i;return Object.prototype.
hasOwnProperty.call(t,i)?Vv(r,t[i],o):ny(i)?[]:[o]})}function UE(e){if(!Ao(e.requestedSchema))return{...e,mode:"form",requestedSchema:e.
requestedSchema};let t=e.requestedSchema["~standard"].vendor,n=ME(jE(e.requestedSchema),t),i=wd(jo.shape.requestedSchema,
n);if(!i.success)throw new de(te.InvalidParams,`Elicitation requestedSchema only supports flat primitive properties (str\
ing, number, integer, boolean, and string enums): ${qE(n,i.error.message)}`);let r=Vv(n,i.data);if(r.length>0)throw new de(
te.InvalidParams,`Elicitation requestedSchema contains unsupported JSON Schema constraint(s) after Standard Schema conve\
rsion: ${r.join(", ")}`);let o=(i.data.required??[]).filter(a=>!Object.prototype.hasOwnProperty.call(i.data.properties,a));
if(o.length>0)throw new de(te.InvalidParams,`Elicitation requestedSchema lists required properties that are not defined \
in properties: ${o.join(", ")}`);return{...e,mode:"form",requestedSchema:i.data}}function LE(e){let t=e.inputRequests!==
void 0&&Object.keys(e.inputRequests).length>0,n=typeof e.requestState=="string";if(!t&&!n)throw new TypeError("inputRequ\
ired() requires at least one of inputRequests (with at least one entry) or requestState (spec: every InputRequiredResult\
 MUST include at least one of the two)");return{resultType:"input_required",...e.inputRequests!==void 0&&{inputRequests:e.
inputRequests},...e.requestState!==void 0&&{requestState:e.requestState}}}var VE=Object.assign(LE,{elicit(e){try{return{
method:"elicitation/create",params:UE(e)}}catch(t){throw t instanceof de?new TypeError(t.message,{cause:t}):t}},elicitUrl(e){
return{method:"elicitation/create",params:{...e,mode:"url"}}},createMessage(e){return{method:"sampling/createMessage",params:e}},
listRoots(){return{method:"roots/list"}}});var hz=250;function gz(e,t){return`Multi-round-trip request '${e}' still required input after ${t} rounds (inputRequired\
.maxRounds)`}function vz(e,t){return new Promise((n,i)=>{if(t?.aborted){i(t.reason instanceof ye?t.reason:new ye(ze.RequestTimeout,
String(t.reason)));return}let r=setTimeout(()=>{t?.removeEventListener("abort",o),n()},e),o=()=>{clearTimeout(r),i(t?.reason instanceof
ye?t.reason:new ye(ze.RequestTimeout,String(t?.reason)))};t?.addEventListener("abort",o,{once:!0})})}function yz(e){let t=new AbortController,
n=()=>t.abort(e?.reason);return e?.addEventListener("abort",n,{once:!0}),e?.aborted&&t.abort(e.reason),{signal:t.signal,
abort:i=>t.abort(i),dispose:()=>e?.removeEventListener("abort",n)}}var ZE=["AnnotationsSchema","AudioContentSchema","Bas\
eMetadataSchema","BlobResourceContentsSchema","BooleanSchemaSchema","CallToolRequestSchema","CallToolRequestParamsSchema",
"CallToolResultSchema","CancelledNotificationSchema","CancelledNotificationParamsSchema","CancelTaskRequestSchema","Canc\
elTaskResultSchema","ClientCapabilitiesSchema","ClientNotificationSchema","ClientRequestSchema","ClientResultSchema","Co\
mpatibilityCallToolResultSchema","CompleteRequestSchema","CompleteRequestParamsSchema","CompleteResultSchema","ContentBl\
ockSchema","CreateMessageRequestSchema","CreateMessageRequestParamsSchema","CreateMessageResultSchema","CreateMessageRes\
ultWithToolsSchema","CreateTaskResultSchema","CursorSchema","DiscoverRequestSchema","DiscoverResultSchema","ElicitationC\
ompleteNotificationSchema","ElicitationCompleteNotificationParamsSchema","ElicitRequestSchema","ElicitRequestFormParamsS\
chema","ElicitRequestParamsSchema","ElicitRequestURLParamsSchema","ElicitResultSchema","EmbeddedResourceSchema","EmptyRe\
sultSchema","EnumSchemaSchema","GetPromptRequestSchema","GetPromptRequestParamsSchema","GetPromptResultSchema","GetTaskP\
ayloadRequestSchema","GetTaskPayloadResultSchema","GetTaskRequestSchema","GetTaskResultSchema","IconSchema","IconsSchema",
"ImageContentSchema","ImplementationSchema","InitializedNotificationSchema","InitializeRequestSchema","InitializeRequest\
ParamsSchema","InitializeResultSchema","JSONArraySchema","JSONObjectSchema","JSONRPCErrorResponseSchema","JSONRPCMessage\
Schema","JSONRPCNotificationSchema","JSONRPCRequestSchema","JSONRPCResponseSchema","JSONRPCResultResponseSchema","JSONVa\
lueSchema","LegacyTitledEnumSchemaSchema","ListPromptsRequestSchema","ListPromptsResultSchema","ListResourcesRequestSche\
ma","ListResourcesResultSchema","ListResourceTemplatesRequestSchema","ListResourceTemplatesResultSchema","ListRootsReque\
stSchema","ListRootsResultSchema","ListTasksRequestSchema","ListTasksResultSchema","ListToolsRequestSchema","ListToolsRe\
sultSchema","LoggingLevelSchema","LoggingMessageNotificationSchema","LoggingMessageNotificationParamsSchema","ModelHintS\
chema","ModelPreferencesSchema","MultiSelectEnumSchemaSchema","NotificationSchema","NumberSchemaSchema","PaginatedReques\
tSchema","PaginatedRequestParamsSchema","PaginatedResultSchema","PingRequestSchema","PrimitiveSchemaDefinitionSchema","P\
rogressSchema","ProgressNotificationSchema","ProgressNotificationParamsSchema","ProgressTokenSchema","PromptSchema","Pro\
mptArgumentSchema","PromptListChangedNotificationSchema","PromptMessageSchema","PromptReferenceSchema","ReadResourceRequ\
estSchema","ReadResourceRequestParamsSchema","ReadResourceResultSchema","RelatedTaskMetadataSchema","RequestSchema","Req\
uestIdSchema","RequestMetaSchema","ResourceSchema","ResourceContentsSchema","ResourceLinkSchema","ResourceListChangedNot\
ificationSchema","ResourceRequestParamsSchema","ResourceTemplateSchema","ResourceTemplateReferenceSchema","ResourceUpdat\
edNotificationSchema","ResourceUpdatedNotificationParamsSchema","ResultMetaObjectSchema","ResultSchema","RoleSchema","Ro\
otSchema","RootsListChangedNotificationSchema","SamplingContentSchema","SamplingMessageSchema","SamplingMessageContentBl\
ockSchema","ServerCapabilitiesSchema","ServerNotificationSchema","ServerRequestSchema","ServerResultSchema","SetLevelReq\
uestSchema","SetLevelRequestParamsSchema","SingleSelectEnumSchemaSchema","StringSchemaSchema","SubscribeRequestSchema","\
SubscribeRequestParamsSchema","SubscriptionFilterSchema","SubscriptionsAcknowledgedNotificationSchema","SubscriptionsAck\
nowledgedNotificationParamsSchema","SubscriptionsListenRequestSchema","SubscriptionsListenRequestParamsSchema","Subscrip\
tionsListenResultSchema","SubscriptionsListenResultMetaSchema","TaskAugmentedRequestParamsSchema","TaskCreationParamsSch\
ema","TaskMetadataSchema","TaskSchema","TaskStatusSchema","TaskStatusNotificationSchema","TaskStatusNotificationParamsSc\
hema","TextContentSchema","TextResourceContentsSchema","TitledMultiSelectEnumSchemaSchema","TitledSingleSelectEnumSchema\
Schema","ToolSchema","ToolAnnotationsSchema","ToolChoiceSchema","ToolExecutionSchema","ToolListChangedNotificationSchema",
"ToolResultContentSchema","ToolUseContentSchema","UnsubscribeRequestSchema","UnsubscribeRequestParamsSchema","UntitledMu\
ltiSelectEnumSchemaSchema","UntitledSingleSelectEnumSchemaSchema"],FE={IdJagTokenExchangeResponseSchema:xv,OAuthClientInformationFullSchema:jv,
OAuthClientInformationSchema:cd,OAuthClientMetadataSchema:sd,OAuthClientRegistrationErrorSchema:Nv,OAuthErrorResponseSchema:Ov,
OAuthMetadataSchema:id,OAuthProtectedResourceMetadataSchema:Pv,OAuthTokenRevocationRequestSchema:Cv,OAuthTokensSchema:Tv,
OpenIdProviderDiscoveryMetadataSchema:Ev,OpenIdProviderMetadataSchema:ad},_z={},bz={};function $z(e,t){let n=e.slice(0,-6);
_z[n]=t,bz[n]=i=>t.safeParse(i).success}for(let e of ZE)$z(e,$E[e]);for(let[e,t]of Object.entries(FE))$z(e,t);var JE=Object.
freeze(_z),HE=Object.freeze(bz);function BE(e){switch(e){case"initialize":case"notifications/initialized":return ar(void 0);case"\
server/discover":return ar(Ba);default:return}}var Sz=6e4,KE=[nr,So,or,Er],GE=["inputResponses","requestState"];function VS(e,t){
let n=e.params;if(!Ja(n))return{message:e,lifted:{}};let i=n._meta,r=Ja(i)?KE.filter(c=>c in i):[],o=t==="request"?GE.filter(
c=>c in n):[];if(r.length===0&&o.length===0)return{message:e,lifted:{}};let a={},s={...n};if(r.length>0&&Ja(i)){let c={},
u={...i};for(let l of r)c[l]=i[l],delete u[l];a.envelope=c,Object.keys(u).length>0?s._meta=u:delete s._meta}for(let c of o)
c==="inputResponses"&&(a.inputResponses=s[c]),c==="requestState"&&(a.requestState=s[c]),delete s[c];return{message:{...e,
params:s},lifted:a}}function ZS(e,t){let n=e.validateResult(t,void 0);if(!(!n.ok&&n.reason==="not-in-era"))return{"~stan\
dard":{version:1,vendor:"mcp-wire-codec",validate(i){let r=e.validateResult(t,i);return r.ok?{value:r.value}:{issues:[{message:r.
reason==="invalid"?r.message:`not-in-era: ${t}`}]}}}}}function Ka(e){return()=>e}var WE=Ka(void 0);function oy(e,t){return{
...e,mcpReq:{...e.mcpReq,requestState:Ka(t)}}}var zz;function iy(e,t){zz(e,t)}var ay=class{_transport;_requestMessageId=0;_requestHandlers=new Map;_customSchemaRequestMethods=new Set;_requestHandlerAbortControllers=new Map;_notificationHandlers=new Map;_responseHandlers=new Map;_progressHandlers=new Map;_timeoutInfo=new Map;_pendingDebouncedNotifications=new Set;_negotiatedProtocolVersion;static{
zz=(e,t)=>{e._negotiatedProtocolVersion=t}}_supportedProtocolVersions;onclose;onerror;fallbackRequestHandler;fallbackNotificationHandler;constructor(e){
this._options=e,this._supportedProtocolVersions=e?.supportedProtocolVersions??$u,this.setNotificationHandler("notificati\
ons/cancelled",t=>{this._oncancel(t)}),this.setNotificationHandler("notifications/progress",t=>{this._onprogress(t)}),this.
setRequestHandler("ping",t=>({}))}_shouldDropInbound(e){}_outboundMetaEnvelope(){}_envelopeOutbound(e){let t=this._outboundMetaEnvelope();
if(t===void 0)return e;let n=e.params??{};return{...e,params:{...n,_meta:{...t,...n._meta}}}}_resolveNonCompleteResult(e,t){
return Promise.reject(new ye(ze.UnsupportedResultType,`Unsupported result type '${e.kind}' for ${t.request.method}`,{resultType:e.
kind,method:t.request.method}))}_getRequestHandler(e){return this._requestHandlers.get(e)}async _oncancel(e){e.params.requestId!==
void 0&&this._requestHandlerAbortControllers.get(e.params.requestId)?.abort(e.params.reason)}_setupTimeout(e,t,n,i,r=!1){
this._timeoutInfo.set(e,{timeoutId:setTimeout(i,t),startTime:Date.now(),timeout:t,maxTotalTimeout:n,resetTimeoutOnProgress:r,
onTimeout:i})}_resetTimeout(e){let t=this._timeoutInfo.get(e);if(!t)return!1;let n=Date.now()-t.startTime;if(t.maxTotalTimeout&&
n>=t.maxTotalTimeout)throw this._timeoutInfo.delete(e),new ye(ze.RequestTimeout,"Maximum total timeout exceeded",{maxTotalTimeout:t.
maxTotalTimeout,totalElapsed:n});return clearTimeout(t.timeoutId),t.timeoutId=setTimeout(t.onTimeout,t.timeout),!0}_cleanupTimeout(e){
let t=this._timeoutInfo.get(e);t&&(clearTimeout(t.timeoutId),this._timeoutInfo.delete(e))}async connect(e){this._transport=
e;let t=this.transport?.onclose;this._transport.onclose=()=>{try{t?.()}finally{this._onclose()}};let n=this.transport?.onerror;
this._transport.onerror=r=>{n?.(r),this._onerror(r)};let i=this._transport?.onmessage;this._transport.onmessage=(r,o)=>{
i?.(r,o),_n(r)||$n(r)?this._onresponse(r):bt(r)?this._onrequest(r,o):Mr(r)?this._onnotification(r,o):this._onerror(new Error(
`Unknown message type: ${JSON.stringify(r)}`))},e.setSupportedProtocolVersions?.(this._supportedProtocolVersions),await this.
_transport.start()}_onclose(){let e=this._responseHandlers;this._responseHandlers=new Map,this._progressHandlers.clear(),
this._pendingDebouncedNotifications.clear();for(let i of this._timeoutInfo.values())clearTimeout(i.timeoutId);this._timeoutInfo.
clear();let t=this._requestHandlerAbortControllers;this._requestHandlerAbortControllers=new Map;let n=new ye(ze.ConnectionClosed,
"Connection closed");this._transport=void 0;try{this.onclose?.()}finally{for(let i of e.values())i(n);for(let i of t.values())
i.abort(n)}}_onerror(e){this.onerror?.(e)}_onnotification(e,t){let{message:n}=VS(e,"notification"),i=this._negotiatedWireCodec();
if(t?.classification===void 0&&this._shouldDropInbound(e)==="drop")return;if(t?.classification!==void 0){let a=AS(t.classification);
if(a!==i.era){this._onerror(new Error(`Era mismatch on inbound notification '${n.method}': classified as ${a} but this i\
nstance serves ${i.era}`));return}}if(Mv(n.method)&&!i.hasNotificationMethod(n.method))return;let r=this._notificationHandlers.
get(n.method),o=this.fallbackNotificationHandler;r===void 0&&o===void 0||Promise.resolve().then(()=>r===void 0?o(n):r(n,
i)).catch(a=>this._onerror(new Error(`Uncaught error in notification handler: ${a}`)))}_onrequest(e,t){let{message:n,lifted:i}=VS(
e,"request"),r=this._negotiatedWireCodec();if(t?.classification===void 0&&this._shouldDropInbound(e)==="drop"){this._onerror(
new Error(`Dropped inbound request '${e.method}': not servable on this connection's protocol era`));return}let o=this._transport,
a=(y,b,v)=>{let k={jsonrpc:"2.0",id:n.id,error:{code:y,message:b,...v!==void 0&&{data:v}}};o?.send(k).catch(S=>this._onerror(
new Error(`Failed to send an error response: ${S}`)))};if(t?.classification!==void 0){let y=AS(t.classification);if(y!==
r.era){this._onerror(new Error(`Era mismatch on inbound request '${n.method}': classified as ${y} but this instance serv\
es ${r.era}`));let b=t.classification.revision??y;a(te.UnsupportedProtocolVersion,`Unsupported protocol version: ${b}`,{
supported:this._supportedProtocolVersions,requested:b});return}}if(Dv(n.method)&&!r.hasRequestMethod(n.method)&&!(DS(n.method)&&
this._customSchemaRequestMethods.has(n.method))){a(te.MethodNotFound,"Method not found");return}let s=this._requestHandlers.
get(n.method)??this.fallbackRequestHandler;if(s===void 0){a(te.MethodNotFound,"Method not found");return}let c=r.checkInboundEnvelope(
i);if(c!==void 0){a(te.InvalidParams,c);return}let u=(y,b)=>this._notificationViaCodec(this._resolveOutboundCodec(y.method),
y,{...b,relatedRequestId:n.id}),l=(y,b,v)=>this._requestWithSchemaViaCodec(this._resolveOutboundCodec(y.method),y,b,{...v,
relatedRequestId:n.id}),d=new AbortController;this._requestHandlerAbortControllers.set(n.id,d);let f=i.inputResponses===
void 0?void 0:XE(i.inputResponses),g={sessionId:o?.sessionId,mcpReq:{id:n.id,method:n.method,_meta:n.params?._meta,...i.
envelope!==void 0&&{envelope:i.envelope},...f!==void 0&&{inputResponses:f.accepted},...f!==void 0&&f.droppedKeys.length>
0&&{droppedInputResponseKeys:f.droppedKeys},requestState:i.requestState===void 0?WE:Ka(i.requestState),signal:d.signal,send:((y,b,v)=>{
let k=this._resolveOutboundCodec(y.method);if(this._assertOutboundRequestInEra(k,y.method),Ao(b))return l(y,b,v);let S=ZS(
k,y.method);if(S===void 0)throw new TypeError(`'${y.method}' is not a spec method; pass a result schema as the second ar\
gument to ctx.mcpReq.send().`);return l(y,S,b)}),notify:u},http:t?.authInfo?{authInfo:t.authInfo}:void 0},h=this.buildContext(
g,t);Promise.resolve().then(()=>s(n,h)).then(async y=>{if(d.signal.aborted)return;let b;try{b=r.encodeResult(n.method,y,
this._outboundServerInfo())}catch(k){this._onerror(new Error(`Failed to encode result for ${n.method}: ${k}`)),a(te.InternalError,
"Internal error");return}let v={result:b,jsonrpc:"2.0",id:n.id};await o?.send(v)},async y=>{if(d.signal.aborted)return;let b=Number.
isSafeInteger(y.code)?y.code:te.InternalError,v={jsonrpc:"2.0",id:n.id,error:{code:r.encodeErrorCode(b),message:y.message??
"Internal error",...y.data!==void 0&&{data:y.data}}};await o?.send(v)}).catch(y=>this._onerror(new Error(`Failed to send\
 response: ${y}`))).finally(()=>{this._requestHandlerAbortControllers.get(n.id)===d&&this._requestHandlerAbortControllers.
delete(n.id)})}_onprogress(e){let{progressToken:t,...n}=e.params,i=Number(t),r=this._progressHandlers.get(i);if(!r){this.
_onerror(new Error(`Received a progress notification for an unknown token: ${JSON.stringify(e)}`));return}let o=this._responseHandlers.
get(i),a=this._timeoutInfo.get(i);if(a&&o&&a.resetTimeoutOnProgress)try{this._resetTimeout(i)}catch(s){this._responseHandlers.
delete(i),this._progressHandlers.delete(i),this._cleanupTimeout(i),o(s);return}r(n)}_onresponse(e){let t=Number(e.id),n=this.
_responseHandlers.get(t);if(n===void 0){this._onerror(new Error(`Received a response for an unknown message ID: ${JSON.stringify(
e)}`));return}this._responseHandlers.delete(t),this._cleanupTimeout(t),this._progressHandlers.delete(t),_n(e)?n(e):n(de.
fromError(e.error.code,e.error.message,e.error.data))}get transport(){return this._transport}async close(){await this._transport?.
close()}request(e,t,n){let i=this._resolveOutboundCodec(e.method);if(Ao(t))return DS(e.method)||this._assertOutboundRequestInEra(
i,e.method),this._requestWithSchemaViaCodec(i,e,t,n);this._assertOutboundRequestInEra(i,e.method);let r=ZS(i,e.method);if(r===
void 0)throw new TypeError(`'${e.method}' is not a spec method; pass a result schema as the second argument to request()\
.`);return this._requestWithSchemaViaCodec(i,e,r,t)}_negotiatedWireCodec(){return ar(this._negotiatedProtocolVersion)}_wireCodec(){
return this._negotiatedWireCodec()}_resolveOutboundCodec(e){if(this._negotiatedProtocolVersion===void 0){let t=BE(e);if(t)
return t}return this._negotiatedWireCodec()}_assertOutboundRequestInEra(e,t){if(Dv(t)&&!e.hasRequestMethod(t))throw new ye(
ze.MethodNotSupportedByProtocolVersion,`Method '${t}' is not supported by the negotiated protocol version (wire era ${e.
era})`,{method:t,era:e.era})}_requestWithSchema(e,t,n){let i=this._resolveOutboundCodec(e.method);return this._assertOutboundRequestInEra(
i,e.method),this._requestWithSchemaViaCodec(i,e,t,n)}_requestWithSchemaViaCodec(e,t,n,i){let{relatedRequestId:r,resumptionToken:o,
onresumptiontoken:a,headers:s}=i??{},c=Date.now(),u,l;return new Promise((d,f)=>{let g=I=>{f(I)};if(!this._transport){g(
new Error("Not connected"));return}if(this._options?.enforceStrictCapabilities===!0)try{this.assertCapabilityForMethod(t.
method)}catch(I){g(I);return}if(i?.signal?.aborted){let I=i.signal.reason;throw I instanceof ye?I:new ye(ze.RequestTimeout,
String(I))}let h=e.era===Ba&&this._transport.hasPerRequestStream===!0?new AbortController:void 0,y=this._requestMessageId++;
l=y;let b={...t,jsonrpc:"2.0",id:y};i?.onprogress&&(this._progressHandlers.set(y,i.onprogress),b.params={...t.params,_meta:{
...t.params?._meta,progressToken:y}});let v=this._envelopeOutbound(b),k=!1,S=I=>{k||(this._progressHandlers.delete(y),h===
void 0?t.method!=="initialize"&&this._transport?.send(this._envelopeOutbound({jsonrpc:"2.0",method:"notifications/cancel\
led",params:{requestId:y,reason:String(I)}}),{relatedRequestId:r,resumptionToken:o,onresumptiontoken:a}).catch($=>this._onerror(
new Error(`Failed to send cancellation: ${$}`))):h.abort(),f(I instanceof ye?I:new ye(ze.RequestTimeout,String(I))))};this.
_responseHandlers.set(y,I=>{if(i?.signal?.aborted)return;if(k=!0,I instanceof Error)return f(I);let $;try{$=e.decodeResult(
t.method,I.result)}catch(C){return f(C instanceof Error?C:new Error(String(C)))}if($.kind==="invalid")return f($.error);
if($.kind==="input_required"){if(i?.allowInputRequired===!0)return d(YE($));let C={codec:e,request:t,resultSchema:n,options:i,
flowStartedAt:c,retry:(V,D)=>this._requestWithSchemaViaCodec(e,V===void 0?{method:t.method}:{method:t.method,params:V},n,
D)};return d(this._resolveNonCompleteResult($,C))}let R=$.result;yn(n,R).then(C=>{C.success?d(C.data):f(new ye(ze.InvalidResult,
`Invalid result for ${t.method}: ${C.error}`))},f)}),u=()=>S(i?.signal?.reason),i?.signal?.addEventListener("abort",u,{once:!0});
let P=i?.timeout??Sz,j=()=>S(new ye(ze.RequestTimeout,"Request timed out",{timeout:P}));this._setupTimeout(y,P,i?.maxTotalTimeout,
j,i?.resetTimeoutOnProgress??!1),this._transport.send(v,{relatedRequestId:r,resumptionToken:o,onresumptiontoken:a,headers:s,
requestSignal:h?.signal}).catch(I=>{this._progressHandlers.delete(y),f(I)})}).finally(()=>{u&&i?.signal?.removeEventListener(
"abort",u),l!==void 0&&(this._responseHandlers.delete(l),this._cleanupTimeout(l))})}async notification(e,t){return await this.
_notificationViaCodec(this._resolveOutboundCodec(e.method),e,t)}async _notificationViaCodec(e,t,n){if(!this._transport)throw new ye(
ze.NotConnected,"Not connected");if(Mv(t.method)&&!e.hasNotificationMethod(t.method))throw new ye(ze.MethodNotSupportedByProtocolVersion,
`Notification '${t.method}' is not supported by the negotiated protocol version (wire era ${e.era})`,{method:t.method,era:e.
era});this.assertNotificationCapability(t.method);let i=this._envelopeOutbound({jsonrpc:"2.0",...t});if((this._options?.
debouncedNotificationMethods??[]).includes(t.method)&&!t.params&&n?.relatedRequestId===void 0){if(this._pendingDebouncedNotifications.
has(t.method))return;this._pendingDebouncedNotifications.add(t.method),Promise.resolve().then(()=>{this._pendingDebouncedNotifications.
delete(t.method),this._transport&&this._transport?.send(i,n).catch(r=>this._onerror(r))});return}await this._transport.send(
i,n)}setRequestHandler(e,t,n){this.assertRequestHandlerCapability(e);let i;if(typeof t=="function"){if(!Dv(e))throw new TypeError(
`'${e}' is not a spec request method; pass schemas as the second argument to setRequestHandler().`);i=(r,o)=>{let a=this.
_negotiatedWireCodec(),s=a.validateRequest(e,r);if(!s.ok&&s.reason==="not-in-era"&&(s=a.validateInputRequest(e,r)),!s.ok)
throw s.reason==="not-in-era"?new de(te.InternalError,`No wire schema for ${e} in the resolved era`):new Error(s.message);
return Promise.resolve(t(s.value,o))}}else if(n)i=async(r,o)=>{let a=await yn(t.params,{...r.params});if(!a.success)throw new de(
te.InvalidParams,`Invalid params for ${e}: ${a.error}`);return n(a.data,o)};else throw new TypeError("setRequestHandler:\
 handler is required");typeof t=="function"?this._customSchemaRequestMethods.delete(e):this._customSchemaRequestMethods.
add(e),this._requestHandlers.set(e,this._wrapHandler(e,i))}_wrapHandler(e,t){return t}_outboundServerInfo(){}removeRequestHandler(e){
this._requestHandlers.delete(e),this._customSchemaRequestMethods.delete(e)}assertCanSetRequestHandler(e){if(this._requestHandlers.
has(e))throw new Error(`A request handler for ${e} already exists, which would be overridden`)}setNotificationHandler(e,t,n){
if(typeof t=="function"){if(!Mv(e))throw new TypeError(`'${e}' is not a spec notification method; pass schemas as the se\
cond argument to setNotificationHandler().`);this._notificationHandlers.set(e,(i,r)=>{let o=r.validateNotification(e,i);
if(!o.ok)throw o.reason==="not-in-era"?new de(te.InternalError,`No wire schema for ${e} in the resolved era`):new Error(
o.message);return Promise.resolve(t(o.value))});return}if(!n)throw new TypeError("setNotificationHandler: handler is req\
uired");this._notificationHandlers.set(e,async i=>{let r=await yn(t.params,{...i.params});if(!r.success)throw new de(te.
InvalidParams,`Invalid params for notification ${e}: ${r.error}`);await n(r.data,i)})}removeNotificationHandler(e){this.
_notificationHandlers.delete(e)}};function Ja(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function sy(e,t){
let n={...e};for(let i in t){let r=i,o=t[r];if(o===void 0)continue;let a=n[r];n[r]=Ja(a)&&Ja(o)?{...a,...o}:o}return n}function FS(e){
return typeof e=="object"&&e!==null&&!Array.isArray(e)}function XE(e){let t={},n=[];if(!FS(e))return{accepted:t,droppedKeys:n};
for(let[i,r]of Object.entries(e)){if(!FS(r)||"method"in r||"result"in r){n.push(i);continue}t[i]=r}return{accepted:t,droppedKeys:n}}
function YE(e){return{resultType:"input_required",inputRequests:e.inputRequests,...e.requestState!==void 0&&{requestState:e.
requestState},...e._meta!==void 0&&{_meta:e._meta}}}var QE=G((e=>{var t=/; *([!#$%&'*+.^_`|~0-9A-Za-z-]+) *= *("(?:[\u000b\u0020\u0021\u0023-\u005b\u005d-\u007e\u0080-\u00ff]|\\[\u000b\u0020-\u00ff])*"|[!#$%&'*+.^_`|~0-9A-Za-z-]+) */g,
n=/\\([\u000b\u0020-\u00ff])/g,i=/^[!#$%&'*+.^_`|~0-9A-Za-z-]+\/[!#$%&'*+.^_`|~0-9A-Za-z-]+$/;e.parse=r;function r(s){if(!s)
throw new TypeError("argument string is required");var c=typeof s=="object"?o(s):s;if(typeof c!="string")throw new TypeError(
"argument string is required to be a string");var u=c.indexOf(";"),l=u!==-1?c.slice(0,u).trim():c.trim();if(!i.test(l))throw new TypeError(
"invalid media type");var d=new a(l.toLowerCase());if(u!==-1){var f,g,h;for(t.lastIndex=u;g=t.exec(c);){if(g.index!==u)throw new TypeError(
"invalid parameter format");u+=g[0].length,f=g[1].toLowerCase(),h=g[2],h.charCodeAt(0)===34&&(h=h.slice(1,-1),h.indexOf(
"\\")!==-1&&(h=h.replace(n,"$1"))),d.parameters[f]=h}if(u!==c.length)throw new TypeError("invalid parameter format")}return d}
function o(s){var c;if(typeof s.getHeader=="function"?c=s.getHeader("content-type"):typeof s.headers=="object"&&(c=s.headers&&
s.headers["content-type"]),typeof c!="string")throw new TypeError("content-type header is missing from object");return c}
function a(s){this.parameters=Object.create(null),this.type=s}})),uA=hs(QE(),1);var wz=10*1024*1024,cy=class{_buffer;_maxBufferSize;constructor(e){this._maxBufferSize=e?.maxBufferSize??wz}append(e){if((this.
_buffer?.length??0)+e.length>this._maxBufferSize)throw this.clear(),new Error(`ReadBuffer exceeded maximum size of ${this.
_maxBufferSize} bytes`);this._buffer=this._buffer?Buffer.concat([this._buffer,e]):e}readMessage(){for(;this._buffer;){let e=this.
_buffer.indexOf(`
`);if(e===-1)return null;let t=this._buffer.toString("utf8",0,e).replace(/\r$/,"");this._buffer=this._buffer.subarray(e+
1);try{return kz(t)}catch(n){if(n instanceof SyntaxError)continue;throw n}}return null}clear(){this._buffer=void 0}};function kz(e){
return Sa.parse(JSON.parse(e))}function uy(e){return JSON.stringify(e)+`
`}var eT=/^[A-Za-z0-9._-]{1,128}$/;function tT(e){let t=[];if(e.length===0)return{isValid:!1,warnings:["Tool name cannot\
 be empty"]};if(e.length>128)return{isValid:!1,warnings:[`Tool name exceeds maximum length of 128 characters (current: ${e.
length})`]};if(e.includes(" ")&&t.push("Tool name contains spaces, which may cause parsing issues"),e.includes(",")&&t.push(
"Tool name contains commas, which may cause parsing issues"),(e.startsWith("-")||e.endsWith("-"))&&t.push("Tool name sta\
rts or ends with a dash, which may cause parsing issues in some contexts"),(e.startsWith(".")||e.endsWith("."))&&t.push(
"Tool name starts or ends with a dot, which may cause parsing issues in some contexts"),!eT.test(e)){let n=[...e].filter(
i=>!/[A-Za-z0-9._-]/.test(i)).filter((i,r,o)=>o.indexOf(i)===r);return t.push(`Tool name contains invalid characters: ${n.
map(i=>`"${i}"`).join(", ")}`,"Allowed characters are: A-Z, a-z, 0-9, underscore (_), dash (-), and dot (.)"),{isValid:!1,
warnings:t}}return{isValid:!0,warnings:t}}function rT(e,t){if(t.length>0){console.warn(`Tool name validation warning for\
 "${e}":`);for(let n of t)console.warn(`  - ${n}`);console.warn("Tool registration will proceed, but this may cause comp\
atibility issues."),console.warn("Consider updating the tool name to conform to the MCP tool naming standard."),console.
warn("See SEP: Specify Format for Tool Names (https://github.com/modelcontextprotocol/modelcontextprotocol/issues/986) f\
or more details.")}}function ly(e){let t=tT(e);return rT(e,t.warnings),t.isValid}function nT(e){return typeof e=="object"&&e!==null&&"_zod"in e}function oT(e){return typeof e=="object"&&e!==null&&!("_z\
od"in e)&&"_def"in e&&typeof e._def?.typeName=="string"}function iT(e){if(typeof e!="object"||e===null||Ao(e))return!1;let t=Object.
getPrototypeOf(e);return t!==Object.prototype&&t!==null?!1:Object.values(e).every(n=>nT(n))}function kd(e){if(e!==void 0){
if(iT(e))return T(e);if(typeof e=="object"&&e!==null&&!Ao(e)&&Object.values(e).some(t=>oT(t)))throw new TypeError("Raw-s\
hape inputSchema/outputSchema/argsSchema fields must be Zod v4 schemas. Got a Zod v3 field schema. Import from `zod/v4` \
(or upgrade your zod import), or wrap with `z.object({...})` yourself.");if(!Ao(e))throw new TypeError("inputSchema/outp\
utSchema/argsSchema must be a Standard Schema (e.g. z.object({...})) or a raw Zod shape ({ field: z.string() }).");return e}}var Rd=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.regexpCode=e.getEsmExportName=e.getProperty=e.safeStringify=
e.stringify=e.strConcat=e.addCodeArg=e.str=e._=e.nil=e._Code=e.Name=e.IDENTIFIER=e._CodeOrName=void 0;var t=class{};e._CodeOrName=
t,e.IDENTIFIER=/^[a-z$_][a-z$_0-9]*$/i;var n=class extends t{constructor(v){if(super(),!e.IDENTIFIER.test(v))throw new Error(
"CodeGen: name must be a valid identifier");this.str=v}toString(){return this.str}emptyStr(){return!1}get names(){return{
[this.str]:1}}};e.Name=n;var i=class extends t{constructor(v){super(),this._items=typeof v=="string"?[v]:v}toString(){return this.
str}emptyStr(){if(this._items.length>1)return!1;let v=this._items[0];return v===""||v==='""'}get str(){var v;return(v=this.
_str)!==null&&v!==void 0?v:this._str=this._items.reduce((k,S)=>`${k}${S}`,"")}get names(){var v;return(v=this._names)!==
null&&v!==void 0?v:this._names=this._items.reduce((k,S)=>(S instanceof n&&(k[S.str]=(k[S.str]||0)+1),k),{})}};e._Code=i,
e.nil=new i("");function r(v,...k){let S=[v[0]],P=0;for(;P<k.length;)s(S,k[P]),S.push(v[++P]);return new i(S)}e._=r;let o=new i(
"+");function a(v,...k){let S=[g(v[0])],P=0;for(;P<k.length;)S.push(o),s(S,k[P]),S.push(o,g(v[++P]));return c(S),new i(S)}
e.str=a;function s(v,k){k instanceof i?v.push(...k._items):k instanceof n?v.push(k):v.push(d(k))}e.addCodeArg=s;function c(v){
let k=1;for(;k<v.length-1;){if(v[k]===o){let S=u(v[k-1],v[k+1]);if(S!==void 0){v.splice(k-1,3,S);continue}v[k++]="+"}k++}}
function u(v,k){if(k==='""')return v;if(v==='""')return k;if(typeof v=="string")return k instanceof n||v[v.length-1]!=='\
"'?void 0:typeof k!="string"?`${v.slice(0,-1)}${k}"`:k[0]==='"'?v.slice(0,-1)+k.slice(1):void 0;if(typeof k=="string"&&k[0]===
'"'&&!(v instanceof n))return`"${v}${k.slice(1)}`}function l(v,k){return k.emptyStr()?v:v.emptyStr()?k:a`${v}${k}`}e.strConcat=
l;function d(v){return typeof v=="number"||typeof v=="boolean"||v===null?v:g(Array.isArray(v)?v.join(","):v)}function f(v){
return new i(g(v))}e.stringify=f;function g(v){return JSON.stringify(v).replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\
\\u2029")}e.safeStringify=g;function h(v){return typeof v=="string"&&e.IDENTIFIER.test(v)?new i(`.${v}`):r`[${v}]`}e.getProperty=
h;function y(v){if(typeof v=="string"&&e.IDENTIFIER.test(v))return new i(`${v}`);throw new Error(`CodeGen: invalid expor\
t name: ${v}, use explicit $id name mapping`)}e.getEsmExportName=y;function b(v){return new i(v.toString())}e.regexpCode=
b})),Iz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.ValueScope=e.ValueScopeName=e.Scope=e.varKinds=e.UsedValueState=
void 0;let t=Rd();var n=class extends Error{constructor(c){super(`CodeGen: "code" for ${c} not defined`),this.value=c.value}},
i;(function(c){c[c.Started=0]="Started",c[c.Completed=1]="Completed"})(i||(e.UsedValueState=i={})),e.varKinds={const:new t.
Name("const"),let:new t.Name("let"),var:new t.Name("var")};var r=class{constructor({prefixes:c,parent:u}={}){this._names=
{},this._prefixes=c,this._parent=u}toName(c){return c instanceof t.Name?c:this.name(c)}name(c){return new t.Name(this._newName(
c))}_newName(c){let u=this._names[c]||this._nameGroup(c);return`${c}${u.index++}`}_nameGroup(c){var u,l;if(!((l=(u=this.
_parent)===null||u===void 0?void 0:u._prefixes)===null||l===void 0)&&l.has(c)||this._prefixes&&!this._prefixes.has(c))throw new Error(
`CodeGen: prefix "${c}" is not allowed in this scope`);return this._names[c]={prefix:c,index:0}}};e.Scope=r;var o=class extends t.
Name{constructor(c,u){super(u),this.prefix=c}setValue(c,{property:u,itemIndex:l}){this.value=c,this.scopePath=(0,t._)`.${new t.
Name(u)}[${l}]`}};e.ValueScopeName=o;let a=(0,t._)`\n`;var s=class extends r{constructor(c){super(c),this._values={},this.
_scope=c.scope,this.opts={...c,_n:c.lines?a:t.nil}}get(){return this._scope}name(c){return new o(c,this._newName(c))}value(c,u){
var l;if(u.ref===void 0)throw new Error("CodeGen: ref must be passed in value");let d=this.toName(c),{prefix:f}=d,g=(l=u.
key)!==null&&l!==void 0?l:u.ref,h=this._values[f];if(h){let v=h.get(g);if(v)return v}else h=this._values[f]=new Map;h.set(
g,d);let y=this._scope[f]||(this._scope[f]=[]),b=y.length;return y[b]=u.ref,d.setValue(u,{property:f,itemIndex:b}),d}getValue(c,u){
let l=this._values[c];if(l)return l.get(u)}scopeRefs(c,u=this._values){return this._reduceValues(u,l=>{if(l.scopePath===
void 0)throw new Error(`CodeGen: name "${l}" has no value`);return(0,t._)`${c}${l.scopePath}`})}scopeCode(c=this._values,u,l){
return this._reduceValues(c,d=>{if(d.value===void 0)throw new Error(`CodeGen: name "${d}" has no value`);return d.value.
code},u,l)}_reduceValues(c,u,l={},d){let f=t.nil;for(let g in c){let h=c[g];if(!h)continue;let y=l[g]=l[g]||new Map;h.forEach(
b=>{if(y.has(b))return;y.set(b,i.Started);let v=u(b);if(v){let k=this.opts.es5?e.varKinds.var:e.varKinds.const;f=(0,t._)`${f}${k} ${b} = ${v};${this.
opts._n}`}else if(v=d?.(b))f=(0,t._)`${f}${v}${this.opts._n}`;else throw new n(b);y.set(b,i.Completed)})}return f}};e.ValueScope=
s})),Se=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.or=e.and=e.not=e.CodeGen=e.operators=e.varKinds=e.ValueScopeName=
e.ValueScope=e.Scope=e.Name=e.regexpCode=e.stringify=e.getProperty=e.nil=e.strConcat=e.str=e._=void 0;let t=Rd(),n=Iz();
var i=Rd();Object.defineProperty(e,"_",{enumerable:!0,get:function(){return i._}}),Object.defineProperty(e,"str",{enumerable:!0,
get:function(){return i.str}}),Object.defineProperty(e,"strConcat",{enumerable:!0,get:function(){return i.strConcat}}),Object.
defineProperty(e,"nil",{enumerable:!0,get:function(){return i.nil}}),Object.defineProperty(e,"getProperty",{enumerable:!0,
get:function(){return i.getProperty}}),Object.defineProperty(e,"stringify",{enumerable:!0,get:function(){return i.stringify}}),
Object.defineProperty(e,"regexpCode",{enumerable:!0,get:function(){return i.regexpCode}}),Object.defineProperty(e,"Name",
{enumerable:!0,get:function(){return i.Name}});var r=Iz();Object.defineProperty(e,"Scope",{enumerable:!0,get:function(){
return r.Scope}}),Object.defineProperty(e,"ValueScope",{enumerable:!0,get:function(){return r.ValueScope}}),Object.defineProperty(
e,"ValueScopeName",{enumerable:!0,get:function(){return r.ValueScopeName}}),Object.defineProperty(e,"varKinds",{enumerable:!0,
get:function(){return r.varKinds}}),e.operators={GT:new t._Code(">"),GTE:new t._Code(">="),LT:new t._Code("<"),LTE:new t.
_Code("<="),EQ:new t._Code("==="),NEQ:new t._Code("!=="),NOT:new t._Code("!"),OR:new t._Code("||"),AND:new t._Code("&&"),
ADD:new t._Code("+")};var o=class{optimizeNodes(){return this}optimizeNames(p,_){return this}},a=class extends o{constructor(p,_,w){
super(),this.varKind=p,this.name=_,this.rhs=w}render({es5:p,_n:_}){let w=p?n.varKinds.var:this.varKind,x=this.rhs===void 0?
"":` = ${this.rhs}`;return`${w} ${this.name}${x};`+_}optimizeNames(p,_){if(p[this.name.str])return this.rhs&&(this.rhs=re(
this.rhs,p,_)),this}get names(){return this.rhs instanceof t._CodeOrName?this.rhs.names:{}}},s=class extends o{constructor(p,_,w){
super(),this.lhs=p,this.rhs=_,this.sideEffects=w}render({_n:p}){return`${this.lhs} = ${this.rhs};`+p}optimizeNames(p,_){
if(!(this.lhs instanceof t.Name&&!p[this.lhs.str]&&!this.sideEffects))return this.rhs=re(this.rhs,p,_),this}get names(){
return Q(this.lhs instanceof t.Name?{}:{...this.lhs.names},this.rhs)}},c=class extends s{constructor(p,_,w,x){super(p,w,
x),this.op=_}render({_n:p}){return`${this.lhs} ${this.op}= ${this.rhs};`+p}},u=class extends o{constructor(p){super(),this.
label=p,this.names={}}render({_n:p}){return`${this.label}:`+p}},l=class extends o{constructor(p){super(),this.label=p,this.
names={}}render({_n:p}){return`break${this.label?` ${this.label}`:""};`+p}},d=class extends o{constructor(p){super(),this.
error=p}render({_n:p}){return`throw ${this.error};`+p}get names(){return this.error.names}},f=class extends o{constructor(p){
super(),this.code=p}render({_n:p}){return`${this.code};`+p}optimizeNodes(){return`${this.code}`?this:void 0}optimizeNames(p,_){
return this.code=re(this.code,p,_),this}get names(){return this.code instanceof t._CodeOrName?this.code.names:{}}},g=class extends o{constructor(p=[]){
super(),this.nodes=p}render(p){return this.nodes.reduce((_,w)=>_+w.render(p),"")}optimizeNodes(){let{nodes:p}=this,_=p.length;
for(;_--;){let w=p[_].optimizeNodes();Array.isArray(w)?p.splice(_,1,...w):w?p[_]=w:p.splice(_,1)}return p.length>0?this:
void 0}optimizeNames(p,_){let{nodes:w}=this,x=w.length;for(;x--;){let B=w[x];B.optimizeNames(p,_)||(he(p,B.names),w.splice(
x,1))}return w.length>0?this:void 0}get names(){return this.nodes.reduce((p,_)=>Z(p,_.names),{})}},h=class extends g{render(p){
return"{"+p._n+super.render(p)+"}"+p._n}},y=class extends g{},b=class extends h{};b.kind="else";var v=class Id extends h{constructor(_,w){
super(w),this.condition=_}render(_){let w=`if(${this.condition})`+super.render(_);return this.else&&(w+="else "+this.else.
render(_)),w}optimizeNodes(){super.optimizeNodes();let _=this.condition;if(_===!0)return this.nodes;let w=this.else;if(w){
let x=w.optimizeNodes();w=this.else=Array.isArray(x)?new b(x):x}if(w)return _===!1?w instanceof Id?w:w.nodes:this.nodes.
length?this:new Id(Re(_),w instanceof Id?[w]:w.nodes);if(!(_===!1||!this.nodes.length))return this}optimizeNames(_,w){var x;
if(this.else=(x=this.else)===null||x===void 0?void 0:x.optimizeNames(_,w),!!(super.optimizeNames(_,w)||this.else))return this.
condition=re(this.condition,_,w),this}get names(){let _=super.names;return Q(_,this.condition),this.else&&Z(_,this.else.
names),_}};v.kind="if";var k=class extends h{};k.kind="for";var S=class extends k{constructor(p){super(),this.iteration=
p}render(p){return`for(${this.iteration})`+super.render(p)}optimizeNames(p,_){if(super.optimizeNames(p,_))return this.iteration=
re(this.iteration,p,_),this}get names(){return Z(super.names,this.iteration.names)}},P=class extends k{constructor(p,_,w,x){
super(),this.varKind=p,this.name=_,this.from=w,this.to=x}render(p){let _=p.es5?n.varKinds.var:this.varKind,{name:w,from:x,
to:B}=this;return`for(${_} ${w}=${x}; ${w}<${B}; ${w}++)`+super.render(p)}get names(){return Q(Q(super.names,this.from),
this.to)}},j=class extends k{constructor(p,_,w,x){super(),this.loop=p,this.varKind=_,this.name=w,this.iterable=x}render(p){
return`for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})`+super.render(p)}optimizeNames(p,_){if(super.optimizeNames(
p,_))return this.iterable=re(this.iterable,p,_),this}get names(){return Z(super.names,this.iterable.names)}},I=class extends h{constructor(p,_,w){
super(),this.name=p,this.args=_,this.async=w}render(p){return`${this.async?"async ":""}function ${this.name}(${this.args}\
)`+super.render(p)}};I.kind="func";var $=class extends g{render(p){return"return "+super.render(p)}};$.kind="return";var R=class extends h{render(p){
let _="try"+super.render(p);return this.catch&&(_+=this.catch.render(p)),this.finally&&(_+=this.finally.render(p)),_}optimizeNodes(){
var p,_;return super.optimizeNodes(),(p=this.catch)===null||p===void 0||p.optimizeNodes(),(_=this.finally)===null||_===void 0||
_.optimizeNodes(),this}optimizeNames(p,_){var w,x;return super.optimizeNames(p,_),(w=this.catch)===null||w===void 0||w.optimizeNames(
p,_),(x=this.finally)===null||x===void 0||x.optimizeNames(p,_),this}get names(){let p=super.names;return this.catch&&Z(p,
this.catch.names),this.finally&&Z(p,this.finally.names),p}},C=class extends h{constructor(p){super(),this.error=p}render(p){
return`catch(${this.error})`+super.render(p)}};C.kind="catch";var V=class extends h{render(p){return"finally"+super.render(
p)}};V.kind="finally";var D=class{constructor(p,_={}){this._values={},this._blockStarts=[],this._constants={},this.opts=
{..._,_n:_.lines?`
`:""},this._extScope=p,this._scope=new n.Scope({parent:p}),this._nodes=[new y]}toString(){return this._root.render(this.
opts)}name(p){return this._scope.name(p)}scopeName(p){return this._extScope.name(p)}scopeValue(p,_){let w=this._extScope.
value(p,_);return(this._values[w.prefix]||(this._values[w.prefix]=new Set)).add(w),w}getScopeValue(p,_){return this._extScope.
getValue(p,_)}scopeRefs(p){return this._extScope.scopeRefs(p,this._values)}scopeCode(){return this._extScope.scopeCode(this.
_values)}_def(p,_,w,x){let B=this._scope.toName(_);return w!==void 0&&x&&(this._constants[B.str]=w),this._leafNode(new a(
p,B,w)),B}const(p,_,w){return this._def(n.varKinds.const,p,_,w)}let(p,_,w){return this._def(n.varKinds.let,p,_,w)}var(p,_,w){
return this._def(n.varKinds.var,p,_,w)}assign(p,_,w){return this._leafNode(new s(p,_,w))}add(p,_){return this._leafNode(
new c(p,e.operators.ADD,_))}code(p){return typeof p=="function"?p():p!==t.nil&&this._leafNode(new f(p)),this}object(...p){
let _=["{"];for(let[w,x]of p)_.length>1&&_.push(","),_.push(w),(w!==x||this.opts.es5)&&(_.push(":"),(0,t.addCodeArg)(_,x));
return _.push("}"),new t._Code(_)}if(p,_,w){if(this._blockNode(new v(p)),_&&w)this.code(_).else().code(w).endIf();else if(_)
this.code(_).endIf();else if(w)throw new Error('CodeGen: "else" body without "then" body');return this}elseIf(p){return this.
_elseNode(new v(p))}else(){return this._elseNode(new b)}endIf(){return this._endBlockNode(v,b)}_for(p,_){return this._blockNode(
p),_&&this.code(_).endFor(),this}for(p,_){return this._for(new S(p),_)}forRange(p,_,w,x,B=this.opts.es5?n.varKinds.var:n.
varKinds.let){let ee=this._scope.toName(p);return this._for(new P(B,ee,_,w),()=>x(ee))}forOf(p,_,w,x=n.varKinds.const){let B=this.
_scope.toName(p);if(this.opts.es5){let ee=_ instanceof t.Name?_:this.var("_arr",_);return this.forRange("_i",0,(0,t._)`${ee}.length`,
Y=>{this.var(B,(0,t._)`${ee}[${Y}]`),w(B)})}return this._for(new j("of",x,B,_),()=>w(B))}forIn(p,_,w,x=this.opts.es5?n.varKinds.
var:n.varKinds.const){if(this.opts.ownProperties)return this.forOf(p,(0,t._)`Object.keys(${_})`,w);let B=this._scope.toName(
p);return this._for(new j("in",x,B,_),()=>w(B))}endFor(){return this._endBlockNode(k)}label(p){return this._leafNode(new u(
p))}break(p){return this._leafNode(new l(p))}return(p){let _=new $;if(this._blockNode(_),this.code(p),_.nodes.length!==1)
throw new Error('CodeGen: "return" should have one node');return this._endBlockNode($)}try(p,_,w){if(!_&&!w)throw new Error(
'CodeGen: "try" without "catch" and "finally"');let x=new R;if(this._blockNode(x),this.code(p),_){let B=this.name("e");this.
_currNode=x.catch=new C(B),_(B)}return w&&(this._currNode=x.finally=new V,this.code(w)),this._endBlockNode(C,V)}throw(p){
return this._leafNode(new d(p))}block(p,_){return this._blockStarts.push(this._nodes.length),p&&this.code(p).endBlock(_),
this}endBlock(p){let _=this._blockStarts.pop();if(_===void 0)throw new Error("CodeGen: not in self-balancing block");let w=this.
_nodes.length-_;if(w<0||p!==void 0&&w!==p)throw new Error(`CodeGen: wrong number of nodes: ${w} vs ${p} expected`);return this.
_nodes.length=_,this}func(p,_=t.nil,w,x){return this._blockNode(new I(p,_,w)),x&&this.code(x).endFunc(),this}endFunc(){return this.
_endBlockNode(I)}optimize(p=1){for(;p-- >0;)this._root.optimizeNodes(),this._root.optimizeNames(this._root.names,this._constants)}_leafNode(p){
return this._currNode.nodes.push(p),this}_blockNode(p){this._currNode.nodes.push(p),this._nodes.push(p)}_endBlockNode(p,_){
let w=this._currNode;if(w instanceof p||_&&w instanceof _)return this._nodes.pop(),this;throw new Error(`CodeGen: not in\
 block "${_?`${p.kind}/${_.kind}`:p.kind}"`)}_elseNode(p){let _=this._currNode;if(!(_ instanceof v))throw new Error('Cod\
eGen: "else" without "if"');return this._currNode=_.else=p,this}get _root(){return this._nodes[0]}get _currNode(){let p=this.
_nodes;return p[p.length-1]}set _currNode(p){let _=this._nodes;_[_.length-1]=p}};e.CodeGen=D;function Z(p,_){for(let w in _)
p[w]=(p[w]||0)+(_[w]||0);return p}function Q(p,_){return _ instanceof t._CodeOrName?Z(p,_.names):p}function re(p,_,w){if(p instanceof
t.Name)return x(p);if(!B(p))return p;return new t._Code(p._items.reduce((ee,Y)=>(Y instanceof t.Name&&(Y=x(Y)),Y instanceof
t._Code?ee.push(...Y._items):ee.push(Y),ee),[]));function x(ee){let Y=w[ee.str];return Y===void 0||_[ee.str]!==1?ee:(delete _[ee.
str],Y)}function B(ee){return ee instanceof t._Code&&ee._items.some(Y=>Y instanceof t.Name&&_[Y.str]===1&&w[Y.str]!==void 0)}}
function he(p,_){for(let w in _)p[w]=(p[w]||0)-(_[w]||0)}function Re(p){return typeof p=="boolean"||typeof p=="number"||
p===null?!p:(0,t._)`!${z(p)}`}e.not=Re;let Te=U(e.operators.AND);function Me(...p){return p.reduce(Te)}e.and=Me;let be=U(
e.operators.OR);function O(...p){return p.reduce(be)}e.or=O;function U(p){return(_,w)=>_===t.nil?w:w===t.nil?_:(0,t._)`${z(
_)} ${p} ${z(w)}`}function z(p){return p instanceof t.Name?p:(0,t._)`(${p})`}})),Ee=G((e=>{Object.defineProperty(e,"__es\
Module",{value:!0}),e.checkStrictMode=e.getErrorPath=e.Type=e.useFunc=e.setEvaluated=e.evaluatedPropsToName=e.mergeEvaluated=
e.eachItem=e.unescapeJsonPointer=e.escapeJsonPointer=e.escapeFragment=e.unescapeFragment=e.schemaRefOrVal=e.schemaHasRulesButRef=
e.schemaHasRules=e.checkUnknownRules=e.alwaysValidSchema=e.toHash=void 0;let t=Se(),n=Rd();function i(I){let $={};for(let R of I)
$[R]=!0;return $}e.toHash=i;function r(I,$){return typeof $=="boolean"?$:Object.keys($).length===0?!0:(o(I,$),!a($,I.self.
RULES.all))}e.alwaysValidSchema=r;function o(I,$=I.schema){let{opts:R,self:C}=I;if(!R.strictSchema||typeof $=="boolean")
return;let V=C.RULES.keywords;for(let D in $)V[D]||j(I,`unknown keyword: "${D}"`)}e.checkUnknownRules=o;function a(I,$){
if(typeof I=="boolean")return!I;for(let R in I)if($[R])return!0;return!1}e.schemaHasRules=a;function s(I,$){if(typeof I==
"boolean")return!I;for(let R in I)if(R!=="$ref"&&$.all[R])return!0;return!1}e.schemaHasRulesButRef=s;function c({topSchemaRef:I,
schemaPath:$},R,C,V){if(!V){if(typeof R=="number"||typeof R=="boolean")return R;if(typeof R=="string")return(0,t._)`${R}`}
return(0,t._)`${I}${$}${(0,t.getProperty)(C)}`}e.schemaRefOrVal=c;function u(I){return f(decodeURIComponent(I))}e.unescapeFragment=
u;function l(I){return encodeURIComponent(d(I))}e.escapeFragment=l;function d(I){return typeof I=="number"?`${I}`:I.replace(
/~/g,"~0").replace(/\//g,"~1")}e.escapeJsonPointer=d;function f(I){return I.replace(/~1/g,"/").replace(/~0/g,"~")}e.unescapeJsonPointer=
f;function g(I,$){if(Array.isArray(I))for(let R of I)$(R);else $(I)}e.eachItem=g;function h({mergeNames:I,mergeToName:$,
mergeValues:R,resultToName:C}){return(V,D,Z,Q)=>{let re=Z===void 0?D:Z instanceof t.Name?(D instanceof t.Name?I(V,D,Z):$(
V,D,Z),Z):D instanceof t.Name?($(V,Z,D),D):R(D,Z);return Q===t.Name&&!(re instanceof t.Name)?C(V,re):re}}e.mergeEvaluated=
{props:h({mergeNames:(I,$,R)=>I.if((0,t._)`${R} !== true && ${$} !== undefined`,()=>{I.if((0,t._)`${$} === true`,()=>I.assign(
R,!0),()=>I.assign(R,(0,t._)`${R} || {}`).code((0,t._)`Object.assign(${R}, ${$})`))}),mergeToName:(I,$,R)=>I.if((0,t._)`${R} !== true`,
()=>{$===!0?I.assign(R,!0):(I.assign(R,(0,t._)`${R} || {}`),b(I,R,$))}),mergeValues:(I,$)=>I===!0?!0:{...I,...$},resultToName:y}),
items:h({mergeNames:(I,$,R)=>I.if((0,t._)`${R} !== true && ${$} !== undefined`,()=>I.assign(R,(0,t._)`${$} === true ? true : ${R} > ${$} ? ${R} : ${$}`)),
mergeToName:(I,$,R)=>I.if((0,t._)`${R} !== true`,()=>I.assign(R,$===!0?!0:(0,t._)`${R} > ${$} ? ${R} : ${$}`)),mergeValues:(I,$)=>I===
!0?!0:Math.max(I,$),resultToName:(I,$)=>I.var("items",$)})};function y(I,$){if($===!0)return I.var("props",!0);let R=I.var(
"props",(0,t._)`{}`);return $!==void 0&&b(I,R,$),R}e.evaluatedPropsToName=y;function b(I,$,R){Object.keys(R).forEach(C=>I.
assign((0,t._)`${$}${(0,t.getProperty)(C)}`,!0))}e.setEvaluated=b;let v={};function k(I,$){return I.scopeValue("func",{ref:$,
code:v[$.code]||(v[$.code]=new n._Code($.code))})}e.useFunc=k;var S;(function(I){I[I.Num=0]="Num",I[I.Str=1]="Str"})(S||
(e.Type=S={}));function P(I,$,R){if(I instanceof t.Name){let C=$===S.Num;return R?C?(0,t._)`"[" + ${I} + "]"`:(0,t._)`"['" + ${I} + "']"`:
C?(0,t._)`"/" + ${I}`:(0,t._)`"/" + ${I}.replace(/~/g, "~0").replace(/\\//g, "~1")`}return R?(0,t.getProperty)(I).toString():
"/"+d(I)}e.getErrorPath=P;function j(I,$,R=I.opts.strictSchema){if(R){if($=`strict mode: ${$}`,R===!0)throw new Error($);
I.self.logger.warn($)}}e.checkStrictMode=j})),Dt=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Se(),n={data:new t.
Name("data"),valCxt:new t.Name("valCxt"),instancePath:new t.Name("instancePath"),parentData:new t.Name("parentData"),parentDataProperty:new t.
Name("parentDataProperty"),rootData:new t.Name("rootData"),dynamicAnchors:new t.Name("dynamicAnchors"),vErrors:new t.Name(
"vErrors"),errors:new t.Name("errors"),this:new t.Name("this"),self:new t.Name("self"),scope:new t.Name("scope"),json:new t.
Name("json"),jsonPos:new t.Name("jsonPos"),jsonLen:new t.Name("jsonLen"),jsonPart:new t.Name("jsonPart")};e.default=n})),
Ed=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.extendErrors=e.resetErrorsCount=e.reportExtraError=e.reportError=
e.keyword$DataError=e.keywordError=void 0;let t=Se(),n=Ee(),i=Dt();e.keywordError={message:({keyword:b})=>(0,t.str)`must pass "${b}" keyword validation`},
e.keyword$DataError={message:({keyword:b,schemaType:v})=>v?(0,t.str)`"${b}" keyword must be ${v} ($data)`:(0,t.str)`"${b}" keyword is invalid ($data)`};
function r(b,v=e.keywordError,k,S){let{it:P}=b,{gen:j,compositeRule:I,allErrors:$}=P,R=d(b,v,k);S??(I||$)?c(j,R):u(P,(0,t.
_)`[${R}]`)}e.reportError=r;function o(b,v=e.keywordError,k){let{it:S}=b,{gen:P,compositeRule:j,allErrors:I}=S;c(P,d(b,v,
k)),j||I||u(S,i.default.vErrors)}e.reportExtraError=o;function a(b,v){b.assign(i.default.errors,v),b.if((0,t._)`${i.default.
vErrors} !== null`,()=>b.if(v,()=>b.assign((0,t._)`${i.default.vErrors}.length`,v),()=>b.assign(i.default.vErrors,null)))}
e.resetErrorsCount=a;function s({gen:b,keyword:v,schemaValue:k,data:S,errsCount:P,it:j}){if(P===void 0)throw new Error("\
ajv implementation error");let I=b.name("err");b.forRange("i",P,i.default.errors,$=>{b.const(I,(0,t._)`${i.default.vErrors}[${$}]`),
b.if((0,t._)`${I}.instancePath === undefined`,()=>b.assign((0,t._)`${I}.instancePath`,(0,t.strConcat)(i.default.instancePath,
j.errorPath))),b.assign((0,t._)`${I}.schemaPath`,(0,t.str)`${j.errSchemaPath}/${v}`),j.opts.verbose&&(b.assign((0,t._)`${I}.schema`,
k),b.assign((0,t._)`${I}.data`,S))})}e.extendErrors=s;function c(b,v){let k=b.const("err",v);b.if((0,t._)`${i.default.vErrors} === null`,
()=>b.assign(i.default.vErrors,(0,t._)`[${k}]`),(0,t._)`${i.default.vErrors}.push(${k})`),b.code((0,t._)`${i.default.errors}++`)}
function u(b,v){let{gen:k,validateName:S,schemaEnv:P}=b;P.$async?k.throw((0,t._)`new ${b.ValidationError}(${v})`):(k.assign(
(0,t._)`${S}.errors`,v),k.return(!1))}let l={keyword:new t.Name("keyword"),schemaPath:new t.Name("schemaPath"),params:new t.
Name("params"),propertyName:new t.Name("propertyName"),message:new t.Name("message"),schema:new t.Name("schema"),parentSchema:new t.
Name("parentSchema")};function d(b,v,k){let{createErrors:S}=b.it;return S===!1?(0,t._)`{}`:f(b,v,k)}function f(b,v,k={}){
let{gen:S,it:P}=b,j=[g(P,k),h(b,k)];return y(b,v,j),S.object(...j)}function g({errorPath:b},{instancePath:v}){let k=v?(0,t.
str)`${b}${(0,n.getErrorPath)(v,n.Type.Str)}`:b;return[i.default.instancePath,(0,t.strConcat)(i.default.instancePath,k)]}
function h({keyword:b,it:{errSchemaPath:v}},{schemaPath:k,parentSchema:S}){let P=S?v:(0,t.str)`${v}/${b}`;return k&&(P=(0,t.
str)`${P}${(0,n.getErrorPath)(k,n.Type.Str)}`),[l.schemaPath,P]}function y(b,{params:v,message:k},S){let{keyword:P,data:j,
schemaValue:I,it:$}=b,{opts:R,propertyName:C,topSchemaRef:V,schemaPath:D}=$;S.push([l.keyword,P],[l.params,typeof v=="fu\
nction"?v(b):v||(0,t._)`{}`]),R.messages&&S.push([l.message,typeof k=="function"?k(b):k]),R.verbose&&S.push([l.schema,I],
[l.parentSchema,(0,t._)`${V}${D}`],[i.default.data,j]),C&&S.push([l.propertyName,C])}})),aT=G((e=>{Object.defineProperty(
e,"__esModule",{value:!0}),e.boolOrEmptySchema=e.topBoolOrEmptySchema=void 0;let t=Ed(),n=Se(),i=Dt(),r={message:"boolea\
n schema is false"};function o(c){let{gen:u,schema:l,validateName:d}=c;l===!1?s(c,!1):typeof l=="object"&&l.$async===!0?
u.return(i.default.data):(u.assign((0,n._)`${d}.errors`,null),u.return(!0))}e.topBoolOrEmptySchema=o;function a(c,u){let{
gen:l,schema:d}=c;d===!1?(l.var(u,!1),s(c)):l.var(u,!0)}e.boolOrEmptySchema=a;function s(c,u){let{gen:l,data:d}=c,f={gen:l,
keyword:"false schema",data:d,schema:!1,schemaCode:!1,schemaValue:!1,params:{},it:c};(0,t.reportError)(f,r,void 0,u)}})),
Rz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.getRules=e.isJSONType=void 0;let t=new Set(["string","numbe\
r","integer","boolean","null","object","array"]);function n(r){return typeof r=="string"&&t.has(r)}e.isJSONType=n;function i(){
let r={number:{type:"number",rules:[]},string:{type:"string",rules:[]},array:{type:"array",rules:[]},object:{type:"objec\
t",rules:[]}};return{types:{...r,integer:!0,boolean:!0,null:!0},rules:[{rules:[]},r.number,r.string,r.array,r.object],post:{
rules:[]},all:{},keywords:{}}}e.getRules=i})),Pz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.shouldUseRule=
e.shouldUseGroup=e.schemaHasRulesForType=void 0;function t({schema:r,self:o},a){let s=o.RULES.types[a];return s&&s!==!0&&
n(r,s)}e.schemaHasRulesForType=t;function n(r,o){return o.rules.some(a=>i(r,a))}e.shouldUseGroup=n;function i(r,o){var a;
return r[o.keyword]!==void 0||((a=o.definition.implements)===null||a===void 0?void 0:a.some(s=>r[s]!==void 0))}e.shouldUseRule=
i})),Pd=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.reportTypeError=e.checkDataTypes=e.checkDataType=e.coerceAndCheckDataType=
e.getJSONTypes=e.getSchemaTypes=e.DataType=void 0;let t=Rz(),n=Pz(),i=Ed(),r=Se(),o=Ee();var a;(function(S){S[S.Correct=
0]="Correct",S[S.Wrong=1]="Wrong"})(a||(e.DataType=a={}));function s(S){let P=c(S.type);if(P.includes("null")){if(S.nullable===
!1)throw new Error("type: null contradicts nullable: false")}else{if(!P.length&&S.nullable!==void 0)throw new Error('"nu\
llable" cannot be used without "type"');S.nullable===!0&&P.push("null")}return P}e.getSchemaTypes=s;function c(S){let P=Array.
isArray(S)?S:S?[S]:[];if(P.every(t.isJSONType))return P;throw new Error("type must be JSONType or JSONType[]: "+P.join("\
,"))}e.getJSONTypes=c;function u(S,P){let{gen:j,data:I,opts:$}=S,R=d(P,$.coerceTypes),C=P.length>0&&!(R.length===0&&P.length===
1&&(0,n.schemaHasRulesForType)(S,P[0]));if(C){let V=y(P,I,$.strictNumbers,a.Wrong);j.if(V,()=>{R.length?f(S,P,R):v(S)})}
return C}e.coerceAndCheckDataType=u;let l=new Set(["string","number","integer","boolean","null"]);function d(S,P){return P?
S.filter(j=>l.has(j)||P==="array"&&j==="array"):[]}function f(S,P,j){let{gen:I,data:$,opts:R}=S,C=I.let("dataType",(0,r.
_)`typeof ${$}`),V=I.let("coerced",(0,r._)`undefined`);R.coerceTypes==="array"&&I.if((0,r._)`${C} == 'object' && Array.isArray(${$}) && ${$}.length == 1`,
()=>I.assign($,(0,r._)`${$}[0]`).assign(C,(0,r._)`typeof ${$}`).if(y(P,$,R.strictNumbers),()=>I.assign(V,$))),I.if((0,r.
_)`${V} !== undefined`);for(let Z of j)(l.has(Z)||Z==="array"&&R.coerceTypes==="array")&&D(Z);I.else(),v(S),I.endIf(),I.
if((0,r._)`${V} !== undefined`,()=>{I.assign($,V),g(S,V)});function D(Z){switch(Z){case"string":I.elseIf((0,r._)`${C} == "number" || ${C} == "boolean"`).
assign(V,(0,r._)`"" + ${$}`).elseIf((0,r._)`${$} === null`).assign(V,(0,r._)`""`);return;case"number":I.elseIf((0,r._)`${C} == "boolean" || ${$} === null
              || (${C} == "string" && ${$} && ${$} == +${$})`).assign(V,(0,r._)`+${$}`);return;case"integer":I.elseIf((0,r.
_)`${C} === "boolean" || ${$} === null
              || (${C} === "string" && ${$} && ${$} == +${$} && !(${$} % 1))`).assign(V,(0,r._)`+${$}`);return;case"bool\
ean":I.elseIf((0,r._)`${$} === "false" || ${$} === 0 || ${$} === null`).assign(V,!1).elseIf((0,r._)`${$} === "true" || ${$} === 1`).
assign(V,!0);return;case"null":I.elseIf((0,r._)`${$} === "" || ${$} === 0 || ${$} === false`),I.assign(V,null);return;case"\
array":I.elseIf((0,r._)`${C} === "string" || ${C} === "number"
              || ${C} === "boolean" || ${$} === null`).assign(V,(0,r._)`[${$}]`)}}}function g({gen:S,parentData:P,parentDataProperty:j},I){
S.if((0,r._)`${P} !== undefined`,()=>S.assign((0,r._)`${P}[${j}]`,I))}function h(S,P,j,I=a.Correct){let $=I===a.Correct?
r.operators.EQ:r.operators.NEQ,R;switch(S){case"null":return(0,r._)`${P} ${$} null`;case"array":R=(0,r._)`Array.isArray(${P})`;
break;case"object":R=(0,r._)`${P} && typeof ${P} == "object" && !Array.isArray(${P})`;break;case"integer":R=C((0,r._)`!(${P} % 1) && !isNaN(${P})`);
break;case"number":R=C();break;default:return(0,r._)`typeof ${P} ${$} ${S}`}return I===a.Correct?R:(0,r.not)(R);function C(V=r.
nil){return(0,r.and)((0,r._)`typeof ${P} == "number"`,V,j?(0,r._)`isFinite(${P})`:r.nil)}}e.checkDataType=h;function y(S,P,j,I){
if(S.length===1)return h(S[0],P,j,I);let $,R=(0,o.toHash)(S);if(R.array&&R.object){let C=(0,r._)`typeof ${P} != "object"`;
$=R.null?C:(0,r._)`!${P} || ${C}`,delete R.null,delete R.array,delete R.object}else $=r.nil;R.number&&delete R.integer;for(let C in R)
$=(0,r.and)($,h(C,P,j,I));return $}e.checkDataTypes=y;let b={message:({schema:S})=>`must be ${S}`,params:({schema:S,schemaValue:P})=>typeof S==
"string"?(0,r._)`{type: ${S}}`:(0,r._)`{type: ${P}}`};function v(S){let P=k(S);(0,i.reportError)(P,b)}e.reportTypeError=
v;function k(S){let{gen:P,data:j,schema:I}=S,$=(0,o.schemaRefOrVal)(S,I,"type");return{gen:P,keyword:"type",data:j,schema:I.
type,schemaCode:$,schemaValue:$,parentSchema:I,params:{},it:S}}})),sT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),
e.assignDefaults=void 0;let t=Se(),n=Ee();function i(o,a){let{properties:s,items:c}=o.schema;if(a==="object"&&s)for(let u in s)
r(o,u,s[u].default);else a==="array"&&Array.isArray(c)&&c.forEach((u,l)=>r(o,l,u.default))}e.assignDefaults=i;function r(o,a,s){
let{gen:c,compositeRule:u,data:l,opts:d}=o;if(s===void 0)return;let f=(0,t._)`${l}${(0,t.getProperty)(a)}`;if(u){(0,n.checkStrictMode)(
o,`default is ignored for: ${f}`);return}let g=(0,t._)`${f} === undefined`;d.useDefaults==="empty"&&(g=(0,t._)`${g} || ${f} === null || ${f} === ""`),
c.if(g,(0,t._)`${f} = ${(0,t.stringify)(s)}`)}})),Mt=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.validateUnion=
e.validateArray=e.usePattern=e.callValidateCode=e.schemaProperties=e.allSchemaProperties=e.noPropertyInData=e.propertyInData=
e.isOwnProperty=e.hasPropFunc=e.reportMissingProp=e.checkMissingProp=e.checkReportMissingProp=void 0;let t=Se(),n=Ee(),i=Dt(),
r=Ee();function o(S,P){let{gen:j,data:I,it:$}=S;j.if(d(j,I,P,$.opts.ownProperties),()=>{S.setParams({missingProperty:(0,t.
_)`${P}`},!0),S.error()})}e.checkReportMissingProp=o;function a({gen:S,data:P,it:{opts:j}},I,$){return(0,t.or)(...I.map(
R=>(0,t.and)(d(S,P,R,j.ownProperties),(0,t._)`${$} = ${R}`)))}e.checkMissingProp=a;function s(S,P){S.setParams({missingProperty:P},
!0),S.error()}e.reportMissingProp=s;function c(S){return S.scopeValue("func",{ref:Object.prototype.hasOwnProperty,code:(0,t.
_)`Object.prototype.hasOwnProperty`})}e.hasPropFunc=c;function u(S,P,j){return(0,t._)`${c(S)}.call(${P}, ${j})`}e.isOwnProperty=
u;function l(S,P,j,I){let $=(0,t._)`${P}${(0,t.getProperty)(j)} !== undefined`;return I?(0,t._)`${$} && ${u(S,P,j)}`:$}e.
propertyInData=l;function d(S,P,j,I){let $=(0,t._)`${P}${(0,t.getProperty)(j)} === undefined`;return I?(0,t.or)($,(0,t.not)(
u(S,P,j))):$}e.noPropertyInData=d;function f(S){return S?Object.keys(S).filter(P=>P!=="__proto__"):[]}e.allSchemaProperties=
f;function g(S,P){return f(P).filter(j=>!(0,n.alwaysValidSchema)(S,P[j]))}e.schemaProperties=g;function h({schemaCode:S,
data:P,it:{gen:j,topSchemaRef:I,schemaPath:$,errorPath:R},it:C},V,D,Z){let Q=Z?(0,t._)`${S}, ${P}, ${I}${$}`:P,re=[[i.default.
instancePath,(0,t.strConcat)(i.default.instancePath,R)],[i.default.parentData,C.parentData],[i.default.parentDataProperty,
C.parentDataProperty],[i.default.rootData,i.default.rootData]];C.opts.dynamicRef&&re.push([i.default.dynamicAnchors,i.default.
dynamicAnchors]);let he=(0,t._)`${Q}, ${j.object(...re)}`;return D!==t.nil?(0,t._)`${V}.call(${D}, ${he})`:(0,t._)`${V}(${he})`}
e.callValidateCode=h;let y=(0,t._)`new RegExp`;function b({gen:S,it:{opts:P}},j){let I=P.unicodeRegExp?"u":"",{regExp:$}=P.
code,R=$(j,I);return S.scopeValue("pattern",{key:R.toString(),ref:R,code:(0,t._)`${$.code==="new RegExp"?y:(0,r.useFunc)(
S,$)}(${j}, ${I})`})}e.usePattern=b;function v(S){let{gen:P,data:j,keyword:I,it:$}=S,R=P.name("valid");if($.allErrors){let V=P.
let("valid",!0);return C(()=>P.assign(V,!1)),V}return P.var(R,!0),C(()=>P.break()),R;function C(V){let D=P.const("len",(0,t.
_)`${j}.length`);P.forRange("i",0,D,Z=>{S.subschema({keyword:I,dataProp:Z,dataPropType:n.Type.Num},R),P.if((0,t.not)(R),
V)})}}e.validateArray=v;function k(S){let{gen:P,schema:j,keyword:I,it:$}=S;if(!Array.isArray(j))throw new Error("ajv imp\
lementation error");if(j.some(V=>(0,n.alwaysValidSchema)($,V))&&!$.opts.unevaluated)return;let R=P.let("valid",!1),C=P.name(
"_valid");P.block(()=>j.forEach((V,D)=>{let Z=S.subschema({keyword:I,schemaProp:D,compositeRule:!0},C);P.assign(R,(0,t._)`${R} || ${C}`),
S.mergeValidEvaluated(Z,C)||P.if((0,t.not)(R))})),S.result(R,()=>S.reset(),()=>S.error(!0))}e.validateUnion=k})),cT=G((e=>{
Object.defineProperty(e,"__esModule",{value:!0}),e.validateKeywordUsage=e.validSchemaType=e.funcKeywordCode=e.macroKeywordCode=
void 0;let t=Se(),n=Dt(),i=Mt(),r=Ed();function o(g,h){let{gen:y,keyword:b,schema:v,parentSchema:k,it:S}=g,P=h.macro.call(
S.self,v,k,S),j=l(y,b,P);S.opts.validateSchema!==!1&&S.self.validateSchema(P,!0);let I=y.name("valid");g.subschema({schema:P,
schemaPath:t.nil,errSchemaPath:`${S.errSchemaPath}/${b}`,topSchemaRef:j,compositeRule:!0},I),g.pass(I,()=>g.error(!0))}e.
macroKeywordCode=o;function a(g,h){var y;let{gen:b,keyword:v,schema:k,parentSchema:S,$data:P,it:j}=g;u(j,h);let I=l(b,v,
!P&&h.compile?h.compile.call(j.self,k,S,j):h.validate),$=b.let("valid");g.block$data($,R),g.ok((y=h.valid)!==null&&y!==void 0?
y:$);function R(){if(h.errors===!1)D(),h.modifying&&s(g),Z(()=>g.error());else{let Q=h.async?C():V();h.modifying&&s(g),Z(
()=>c(g,Q))}}function C(){let Q=b.let("ruleErrs",null);return b.try(()=>D((0,t._)`await `),re=>b.assign($,!1).if((0,t._)`${re} instanceof ${j.
ValidationError}`,()=>b.assign(Q,(0,t._)`${re}.errors`),()=>b.throw(re))),Q}function V(){let Q=(0,t._)`${I}.errors`;return b.
assign(Q,null),D(t.nil),Q}function D(Q=h.async?(0,t._)`await `:t.nil){let re=j.opts.passContext?n.default.this:n.default.
self,he=!("compile"in h&&!P||h.schema===!1);b.assign($,(0,t._)`${Q}${(0,i.callValidateCode)(g,I,re,he)}`,h.modifying)}function Z(Q){
var re;b.if((0,t.not)((re=h.valid)!==null&&re!==void 0?re:$),Q)}}e.funcKeywordCode=a;function s(g){let{gen:h,data:y,it:b}=g;
h.if(b.parentData,()=>h.assign(y,(0,t._)`${b.parentData}[${b.parentDataProperty}]`))}function c(g,h){let{gen:y}=g;y.if((0,t.
_)`Array.isArray(${h})`,()=>{y.assign(n.default.vErrors,(0,t._)`${n.default.vErrors} === null ? ${h} : ${n.default.vErrors}.concat(${h})`).
assign(n.default.errors,(0,t._)`${n.default.vErrors}.length`),(0,r.extendErrors)(g)},()=>g.error())}function u({schemaEnv:g},h){
if(h.async&&!g.$async)throw new Error("async keyword in sync schema")}function l(g,h,y){if(y===void 0)throw new Error(`k\
eyword "${h}" failed to compile`);return g.scopeValue("keyword",typeof y=="function"?{ref:y}:{ref:y,code:(0,t.stringify)(
y)})}function d(g,h,y=!1){return!h.length||h.some(b=>b==="array"?Array.isArray(g):b==="object"?g&&typeof g=="object"&&!Array.
isArray(g):typeof g==b||y&&typeof g>"u")}e.validSchemaType=d;function f({schema:g,opts:h,self:y,errSchemaPath:b},v,k){if(Array.
isArray(v.keyword)?!v.keyword.includes(k):v.keyword!==k)throw new Error("ajv implementation error");let S=v.dependencies;
if(S?.some(P=>!Object.prototype.hasOwnProperty.call(g,P)))throw new Error(`parent schema must have dependencies of ${k}:\
 ${S.join(",")}`);if(v.validateSchema&&!v.validateSchema(g[k])){let P=`keyword "${k}" value is invalid at path "${b}": `+
y.errorsText(v.validateSchema.errors);if(h.validateSchema==="log")y.logger.error(P);else throw new Error(P)}}e.validateKeywordUsage=
f})),uT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.extendSubschemaMode=e.extendSubschemaData=e.getSubschema=
void 0;let t=Se(),n=Ee();function i(a,{keyword:s,schemaProp:c,schema:u,schemaPath:l,errSchemaPath:d,topSchemaRef:f}){if(s!==
void 0&&u!==void 0)throw new Error('both "keyword" and "schema" passed, only one allowed');if(s!==void 0){let g=a.schema[s];
return c===void 0?{schema:g,schemaPath:(0,t._)`${a.schemaPath}${(0,t.getProperty)(s)}`,errSchemaPath:`${a.errSchemaPath}\
/${s}`}:{schema:g[c],schemaPath:(0,t._)`${a.schemaPath}${(0,t.getProperty)(s)}${(0,t.getProperty)(c)}`,errSchemaPath:`${a.
errSchemaPath}/${s}/${(0,n.escapeFragment)(c)}`}}if(u!==void 0){if(l===void 0||d===void 0||f===void 0)throw new Error('"\
schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');return{schema:u,schemaPath:l,topSchemaRef:f,
errSchemaPath:d}}throw new Error('either "keyword" or "schema" must be passed')}e.getSubschema=i;function r(a,s,{dataProp:c,
dataPropType:u,data:l,dataTypes:d,propertyName:f}){if(l!==void 0&&c!==void 0)throw new Error('both "data" and "dataProp"\
 passed, only one allowed');let{gen:g}=s;if(c!==void 0){let{errorPath:y,dataPathArr:b,opts:v}=s;h(g.let("data",(0,t._)`${s.
data}${(0,t.getProperty)(c)}`,!0)),a.errorPath=(0,t.str)`${y}${(0,n.getErrorPath)(c,u,v.jsPropertySyntax)}`,a.parentDataProperty=
(0,t._)`${c}`,a.dataPathArr=[...b,a.parentDataProperty]}l!==void 0&&(h(l instanceof t.Name?l:g.let("data",l,!0)),f!==void 0&&
(a.propertyName=f)),d&&(a.dataTypes=d);function h(y){a.data=y,a.dataLevel=s.dataLevel+1,a.dataTypes=[],s.definedProperties=
new Set,a.parentData=s.data,a.dataNames=[...s.dataNames,y]}}e.extendSubschemaData=r;function o(a,{jtdDiscriminator:s,jtdMetadata:c,
compositeRule:u,createErrors:l,allErrors:d}){u!==void 0&&(a.compositeRule=u),l!==void 0&&(a.createErrors=l),d!==void 0&&
(a.allErrors=d),a.jtdDiscriminator=s,a.jtdMetadata=c}e.extendSubschemaMode=o})),Ez=G(((e,t)=>{t.exports=function n(i,r){
if(i===r)return!0;if(i&&r&&typeof i=="object"&&typeof r=="object"){if(i.constructor!==r.constructor)return!1;var o,a,s;if(Array.
isArray(i)){if(o=i.length,o!=r.length)return!1;for(a=o;a--!==0;)if(!n(i[a],r[a]))return!1;return!0}if(i.constructor===RegExp)
return i.source===r.source&&i.flags===r.flags;if(i.valueOf!==Object.prototype.valueOf)return i.valueOf()===r.valueOf();if(i.
toString!==Object.prototype.toString)return i.toString()===r.toString();if(s=Object.keys(i),o=s.length,o!==Object.keys(r).
length)return!1;for(a=o;a--!==0;)if(!Object.prototype.hasOwnProperty.call(r,s[a]))return!1;for(a=o;a--!==0;){var c=s[a];
if(!n(i[c],r[c]))return!1}return!0}return i!==i&&r!==r}})),lT=G(((e,t)=>{var n=t.exports=function(o,a,s){typeof a=="func\
tion"&&(s=a,a={}),s=a.cb||s;var c=typeof s=="function"?s:s.pre||function(){},u=s.post||function(){};i(a,c,u,o,"",o)};n.keywords=
{additionalItems:!0,items:!0,contains:!0,additionalProperties:!0,propertyNames:!0,not:!0,if:!0,then:!0,else:!0},n.arrayKeywords=
{items:!0,allOf:!0,anyOf:!0,oneOf:!0},n.propsKeywords={$defs:!0,definitions:!0,properties:!0,patternProperties:!0,dependencies:!0},
n.skipKeywords={default:!0,enum:!0,const:!0,required:!0,maximum:!0,minimum:!0,exclusiveMaximum:!0,exclusiveMinimum:!0,multipleOf:!0,
maxLength:!0,minLength:!0,pattern:!0,format:!0,maxItems:!0,minItems:!0,uniqueItems:!0,maxProperties:!0,minProperties:!0};
function i(o,a,s,c,u,l,d,f,g,h){if(c&&typeof c=="object"&&!Array.isArray(c)){a(c,u,l,d,f,g,h);for(var y in c){var b=c[y];
if(Array.isArray(b)){if(y in n.arrayKeywords)for(var v=0;v<b.length;v++)i(o,a,s,b[v],u+"/"+y+"/"+v,l,u,y,c,v)}else if(y in
n.propsKeywords){if(b&&typeof b=="object")for(var k in b)i(o,a,s,b[k],u+"/"+y+"/"+r(k),l,u,y,c,k)}else(y in n.keywords||
o.allKeys&&!(y in n.skipKeywords))&&i(o,a,s,b,u+"/"+y,l,u,y,c)}s(c,u,l,d,f,g,h)}}function r(o){return o.replace(/~/g,"~0").
replace(/\//g,"~1")}})),Td=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.getSchemaRefs=e.resolveUrl=e.normalizeId=
e._getFullPath=e.getFullPath=e.inlineRef=void 0;let t=Ee(),n=Ez(),i=lT(),r=new Set(["type","format","pattern","maxLength",
"minLength","maxProperties","minProperties","maxItems","minItems","maximum","minimum","uniqueItems","multipleOf","requir\
ed","enum","const"]);function o(b,v=!0){return typeof b=="boolean"?!0:v===!0?!s(b):v?c(b)<=v:!1}e.inlineRef=o;let a=new Set(
["$ref","$recursiveRef","$recursiveAnchor","$dynamicRef","$dynamicAnchor"]);function s(b){for(let v in b){if(a.has(v))return!0;
let k=b[v];if(Array.isArray(k)&&k.some(s)||typeof k=="object"&&s(k))return!0}return!1}function c(b){let v=0;for(let k in b){
if(k==="$ref")return 1/0;if(v++,!r.has(k)&&(typeof b[k]=="object"&&(0,t.eachItem)(b[k],S=>v+=c(S)),v===1/0))return 1/0}return v}
function u(b,v="",k){return k!==!1&&(v=f(v)),l(b,b.parse(v))}e.getFullPath=u;function l(b,v){return b.serialize(v).split(
"#")[0]+"#"}e._getFullPath=l;let d=/#\/?$/;function f(b){return b?b.replace(d,""):""}e.normalizeId=f;function g(b,v,k){return k=
f(k),b.resolve(v,k)}e.resolveUrl=g;let h=/^[a-z_][-a-z0-9._]*$/i;function y(b,v){if(typeof b=="boolean")return{};let{schemaId:k,
uriResolver:S}=this.opts,P=f(b[k]||v),j={"":P},I=u(S,P,!1),$={},R=new Set;return i(b,{allKeys:!0},(D,Z,Q,re)=>{if(re===void 0)
return;let he=I+Z,Re=j[re];typeof D[k]=="string"&&(Re=Te.call(this,D[k])),Me.call(this,D.$anchor),Me.call(this,D.$dynamicAnchor),
j[Z]=Re;function Te(be){let O=this.opts.uriResolver.resolve;if(be=f(Re?O(Re,be):be),R.has(be))throw V(be);R.add(be);let U=this.
refs[be];return typeof U=="string"&&(U=this.refs[U]),typeof U=="object"?C(D,U.schema,be):be!==f(he)&&(be[0]==="#"?(C(D,$[be],
be),$[be]=D):this.refs[be]=he),be}function Me(be){if(typeof be=="string"){if(!h.test(be))throw new Error(`invalid anchor\
 "${be}"`);Te.call(this,`#${be}`)}}}),$;function C(D,Z,Q){if(Z!==void 0&&!n(D,Z))throw V(Q)}function V(D){return new Error(
`reference "${D}" resolves to more than one schema`)}}e.getSchemaRefs=y})),qo=G((e=>{Object.defineProperty(e,"__esModule",
{value:!0}),e.getData=e.KeywordCxt=e.validateFunctionCode=void 0;let t=aT(),n=Pd(),i=Pz(),r=Pd(),o=sT(),a=cT(),s=uT(),c=Se(),
u=Dt(),l=Td(),d=Ee(),f=Ed();function g(E){if(I(E)&&(R(E),j(E))){v(E);return}h(E,()=>(0,t.topBoolOrEmptySchema)(E))}e.validateFunctionCode=
g;function h({gen:E,validateName:L,schema:K,schemaEnv:se,opts:le},me){le.code.es5?E.func(L,(0,c._)`${u.default.data}, ${u.
default.valCxt}`,se.$async,()=>{E.code((0,c._)`"use strict"; ${S(K,le)}`),b(E,le),E.code(me)}):E.func(L,(0,c._)`${u.default.
data}, ${y(le)}`,se.$async,()=>E.code(S(K,le)).code(me))}function y(E){return(0,c._)`{${u.default.instancePath}="", ${u.
default.parentData}, ${u.default.parentDataProperty}, ${u.default.rootData}=${u.default.data}${E.dynamicRef?(0,c._)`, ${u.
default.dynamicAnchors}={}`:c.nil}}={}`}function b(E,L){E.if(u.default.valCxt,()=>{E.var(u.default.instancePath,(0,c._)`${u.
default.valCxt}.${u.default.instancePath}`),E.var(u.default.parentData,(0,c._)`${u.default.valCxt}.${u.default.parentData}`),
E.var(u.default.parentDataProperty,(0,c._)`${u.default.valCxt}.${u.default.parentDataProperty}`),E.var(u.default.rootData,
(0,c._)`${u.default.valCxt}.${u.default.rootData}`),L.dynamicRef&&E.var(u.default.dynamicAnchors,(0,c._)`${u.default.valCxt}.${u.
default.dynamicAnchors}`)},()=>{E.var(u.default.instancePath,(0,c._)`""`),E.var(u.default.parentData,(0,c._)`undefined`),
E.var(u.default.parentDataProperty,(0,c._)`undefined`),E.var(u.default.rootData,u.default.data),L.dynamicRef&&E.var(u.default.
dynamicAnchors,(0,c._)`{}`)})}function v(E){let{schema:L,opts:K,gen:se}=E;h(E,()=>{K.$comment&&L.$comment&&re(E),D(E),se.
let(u.default.vErrors,null),se.let(u.default.errors,0),K.unevaluated&&k(E),C(E),he(E)})}function k(E){let{gen:L,validateName:K}=E;
E.evaluated=L.const("evaluated",(0,c._)`${K}.evaluated`),L.if((0,c._)`${E.evaluated}.dynamicProps`,()=>L.assign((0,c._)`${E.
evaluated}.props`,(0,c._)`undefined`)),L.if((0,c._)`${E.evaluated}.dynamicItems`,()=>L.assign((0,c._)`${E.evaluated}.items`,
(0,c._)`undefined`))}function S(E,L){let K=typeof E=="object"&&E[L.schemaId];return K&&(L.code.source||L.code.process)?(0,c.
_)`/*# sourceURL=${K} */`:c.nil}function P(E,L){if(I(E)&&(R(E),j(E))){$(E,L);return}(0,t.boolOrEmptySchema)(E,L)}function j({
schema:E,self:L}){if(typeof E=="boolean")return!E;for(let K in E)if(L.RULES.all[K])return!0;return!1}function I(E){return typeof E.
schema!="boolean"}function $(E,L){let{schema:K,gen:se,opts:le}=E;le.$comment&&K.$comment&&re(E),Z(E),Q(E);let me=se.const(
"_errs",u.default.errors);C(E,me),se.var(L,(0,c._)`${me} === ${u.default.errors}`)}function R(E){(0,d.checkUnknownRules)(
E),V(E)}function C(E,L){if(E.opts.jtd)return Te(E,[],!1,L);let K=(0,n.getSchemaTypes)(E.schema);Te(E,K,!(0,n.coerceAndCheckDataType)(
E,K),L)}function V(E){let{schema:L,errSchemaPath:K,opts:se,self:le}=E;L.$ref&&se.ignoreKeywordsWithRef&&(0,d.schemaHasRulesButRef)(
L,le.RULES)&&le.logger.warn(`$ref: keywords ignored in schema at path "${K}"`)}function D(E){let{schema:L,opts:K}=E;L.default!==
void 0&&K.useDefaults&&K.strictSchema&&(0,d.checkStrictMode)(E,"default is ignored in the schema root")}function Z(E){let L=E.
schema[E.opts.schemaId];L&&(E.baseId=(0,l.resolveUrl)(E.opts.uriResolver,E.baseId,L))}function Q(E){if(E.schema.$async&&
!E.schemaEnv.$async)throw new Error("async schema in sync schema")}function re({gen:E,schemaEnv:L,schema:K,errSchemaPath:se,
opts:le}){let me=K.$comment;if(le.$comment===!0)E.code((0,c._)`${u.default.self}.logger.log(${me})`);else if(typeof le.$comment==
"function"){let Pe=(0,c.str)`${se}/$comment`,Le=E.scopeValue("root",{ref:L.root});E.code((0,c._)`${u.default.self}.opts.$comment(${me}, ${Pe}, ${Le}.schema)`)}}
function he(E){let{gen:L,schemaEnv:K,validateName:se,ValidationError:le,opts:me}=E;K.$async?L.if((0,c._)`${u.default.errors} === 0`,
()=>L.return(u.default.data),()=>L.throw((0,c._)`new ${le}(${u.default.vErrors})`)):(L.assign((0,c._)`${se}.errors`,u.default.
vErrors),me.unevaluated&&Re(E),L.return((0,c._)`${u.default.errors} === 0`))}function Re({gen:E,evaluated:L,props:K,items:se}){
K instanceof c.Name&&E.assign((0,c._)`${L}.props`,K),se instanceof c.Name&&E.assign((0,c._)`${L}.items`,se)}function Te(E,L,K,se){
let{gen:le,schema:me,data:Pe,allErrors:Le,opts:Oe,self:Ve}=E,{RULES:qe}=Ve;if(me.$ref&&(Oe.ignoreKeywordsWithRef||!(0,d.
schemaHasRulesButRef)(me,qe))){le.block(()=>ee(E,"$ref",qe.all.$ref.definition));return}Oe.jtd||be(E,L),le.block(()=>{for(let We of qe.
rules)kt(We);kt(qe.post)});function kt(We){(0,i.shouldUseGroup)(me,We)&&(We.type?(le.if((0,r.checkDataType)(We.type,Pe,Oe.
strictNumbers)),Me(E,We),L.length===1&&L[0]===We.type&&K&&(le.else(),(0,r.reportTypeError)(E)),le.endIf()):Me(E,We),Le||
le.if((0,c._)`${u.default.errors} === ${se||0}`))}}function Me(E,L){let{gen:K,schema:se,opts:{useDefaults:le}}=E;le&&(0,o.
assignDefaults)(E,L.type),K.block(()=>{for(let me of L.rules)(0,i.shouldUseRule)(se,me)&&ee(E,me.keyword,me.definition,L.
type)})}function be(E,L){E.schemaEnv.meta||!E.opts.strictTypes||(O(E,L),E.opts.allowUnionTypes||U(E,L),z(E,E.dataTypes))}
function O(E,L){if(L.length){if(!E.dataTypes.length){E.dataTypes=L;return}L.forEach(K=>{_(E.dataTypes,K)||x(E,`type "${K}\
" not allowed by context "${E.dataTypes.join(",")}"`)}),w(E,L)}}function U(E,L){L.length>1&&!(L.length===2&&L.includes("\
null"))&&x(E,"use allowUnionTypes to allow union type keyword")}function z(E,L){let K=E.self.RULES.all;for(let se in K){
let le=K[se];if(typeof le=="object"&&(0,i.shouldUseRule)(E.schema,le)){let{type:me}=le.definition;me.length&&!me.some(Pe=>p(
L,Pe))&&x(E,`missing type "${me.join(",")}" for keyword "${se}"`)}}}function p(E,L){return E.includes(L)||L==="number"&&
E.includes("integer")}function _(E,L){return E.includes(L)||L==="integer"&&E.includes("number")}function w(E,L){let K=[];
for(let se of E.dataTypes)_(L,se)?K.push(se):L.includes("integer")&&se==="number"&&K.push("integer");E.dataTypes=K}function x(E,L){
let K=E.schemaEnv.baseId+E.errSchemaPath;L+=` at "${K}" (strictTypes)`,(0,d.checkStrictMode)(E,L,E.opts.strictTypes)}var B=class{constructor(E,L,K){
if((0,a.validateKeywordUsage)(E,L,K),this.gen=E.gen,this.allErrors=E.allErrors,this.keyword=K,this.data=E.data,this.schema=
E.schema[K],this.$data=L.$data&&E.opts.$data&&this.schema&&this.schema.$data,this.schemaValue=(0,d.schemaRefOrVal)(E,this.
schema,K,this.$data),this.schemaType=L.schemaType,this.parentSchema=E.schema,this.params={},this.it=E,this.def=L,this.$data)
this.schemaCode=E.gen.const("vSchema",xe(this.$data,E));else if(this.schemaCode=this.schemaValue,!(0,a.validSchemaType)(
this.schema,L.schemaType,L.allowUndefined))throw new Error(`${K} value must be ${JSON.stringify(L.schemaType)}`);("code"in
L?L.trackErrors:L.errors!==!1)&&(this.errsCount=E.gen.const("_errs",u.default.errors))}result(E,L,K){this.failResult((0,c.
not)(E),L,K)}failResult(E,L,K){this.gen.if(E),K?K():this.error(),L?(this.gen.else(),L(),this.allErrors&&this.gen.endIf()):
this.allErrors?this.gen.endIf():this.gen.else()}pass(E,L){this.failResult((0,c.not)(E),void 0,L)}fail(E){if(E===void 0){
this.error(),this.allErrors||this.gen.if(!1);return}this.gen.if(E),this.error(),this.allErrors?this.gen.endIf():this.gen.
else()}fail$data(E){if(!this.$data)return this.fail(E);let{schemaCode:L}=this;this.fail((0,c._)`${L} !== undefined && (${(0,c.
or)(this.invalid$data(),E)})`)}error(E,L,K){if(L){this.setParams(L),this._error(E,K),this.setParams({});return}this._error(
E,K)}_error(E,L){(E?f.reportExtraError:f.reportError)(this,this.def.error,L)}$dataError(){(0,f.reportError)(this,this.def.
$dataError||f.keyword$DataError)}reset(){if(this.errsCount===void 0)throw new Error('add "trackErrors" to keyword defini\
tion');(0,f.resetErrorsCount)(this.gen,this.errsCount)}ok(E){this.allErrors||this.gen.if(E)}setParams(E,L){L?Object.assign(
this.params,E):this.params=E}block$data(E,L,K=c.nil){this.gen.block(()=>{this.check$data(E,K),L()})}check$data(E=c.nil,L=c.
nil){if(!this.$data)return;let{gen:K,schemaCode:se,schemaType:le,def:me}=this;K.if((0,c.or)((0,c._)`${se} === undefined`,
L)),E!==c.nil&&K.assign(E,!0),(le.length||me.validateSchema)&&(K.elseIf(this.invalid$data()),this.$dataError(),E!==c.nil&&
K.assign(E,!1)),K.else()}invalid$data(){let{gen:E,schemaCode:L,schemaType:K,def:se,it:le}=this;return(0,c.or)(me(),Pe());
function me(){if(K.length){if(!(L instanceof c.Name))throw new Error("ajv implementation error");let Le=Array.isArray(K)?
K:[K];return(0,c._)`${(0,r.checkDataTypes)(Le,L,le.opts.strictNumbers,r.DataType.Wrong)}`}return c.nil}function Pe(){if(se.
validateSchema){let Le=E.scopeValue("validate$data",{ref:se.validateSchema});return(0,c._)`!${Le}(${L})`}return c.nil}}subschema(E,L){
let K=(0,s.getSubschema)(this.it,E);(0,s.extendSubschemaData)(K,this.it,E),(0,s.extendSubschemaMode)(K,E);let se={...this.
it,...K,items:void 0,props:void 0};return P(se,L),se}mergeEvaluated(E,L){let{it:K,gen:se}=this;K.opts.unevaluated&&(K.props!==
!0&&E.props!==void 0&&(K.props=d.mergeEvaluated.props(se,E.props,K.props,L)),K.items!==!0&&E.items!==void 0&&(K.items=d.
mergeEvaluated.items(se,E.items,K.items,L)))}mergeValidEvaluated(E,L){let{it:K,gen:se}=this;if(K.opts.unevaluated&&(K.props!==
!0||K.items!==!0))return se.if(L,()=>this.mergeEvaluated(E,c.Name)),!0}};e.KeywordCxt=B;function ee(E,L,K,se){let le=new B(
E,K,L);"code"in K?K.code(le,se):le.$data&&K.validate?(0,a.funcKeywordCode)(le,K):"macro"in K?(0,a.macroKeywordCode)(le,K):
(K.compile||K.validate)&&(0,a.funcKeywordCode)(le,K)}let Y=/^\/(?:[^~]|~0|~1)*$/,$e=/^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;function xe(E,{
dataLevel:L,dataNames:K,dataPathArr:se}){let le,me;if(E==="")return u.default.rootData;if(E[0]==="/"){if(!Y.test(E))throw new Error(
`Invalid JSON-pointer: ${E}`);le=E,me=u.default.rootData}else{let Ve=$e.exec(E);if(!Ve)throw new Error(`Invalid JSON-poi\
nter: ${E}`);let qe=+Ve[1];if(le=Ve[2],le==="#"){if(qe>=L)throw new Error(Oe("property/index",qe));return se[L-qe]}if(qe>
L)throw new Error(Oe("data",qe));if(me=K[L-qe],!le)return me}let Pe=me,Le=le.split("/");for(let Ve of Le)Ve&&(me=(0,c._)`${me}${(0,c.
getProperty)((0,d.unescapeJsonPointer)(Ve))}`,Pe=(0,c._)`${Pe} && ${me}`);return Pe;function Oe(Ve,qe){return`Cannot acc\
ess ${Ve} ${qe} levels up, current level is ${L}`}}e.getData=xe})),Ga=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});
var t=class extends Error{constructor(n){super("validation failed"),this.errors=n,this.ajv=this.validation=!0}};e.default=
t})),Uo=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Td();var n=class extends Error{constructor(i,r,o,a){
super(a||`can't resolve reference ${o} from id ${r}`),this.missingRef=(0,t.resolveUrl)(i,r,o),this.missingSchema=(0,t.normalizeId)(
(0,t.getFullPath)(i,this.missingRef))}};e.default=n})),xd=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.resolveSchema=
e.getCompilingSchema=e.resolveRef=e.compileSchema=e.SchemaEnv=void 0;let t=Se(),n=Ga(),i=Dt(),r=Td(),o=Ee(),a=qo();var s=class{constructor(v){
var k;this.refs={},this.dynamicAnchors={};let S;typeof v.schema=="object"&&(S=v.schema),this.schema=v.schema,this.schemaId=
v.schemaId,this.root=v.root||this,this.baseId=(k=v.baseId)!==null&&k!==void 0?k:(0,r.normalizeId)(S?.[v.schemaId||"$id"]),
this.schemaPath=v.schemaPath,this.localRefs=v.localRefs,this.meta=v.meta,this.$async=S?.$async,this.refs={}}};e.SchemaEnv=
s;function c(v){let k=d.call(this,v);if(k)return k;let S=(0,r.getFullPath)(this.opts.uriResolver,v.root.baseId),{es5:P,lines:j}=this.
opts.code,{ownProperties:I}=this.opts,$=new t.CodeGen(this.scope,{es5:P,lines:j,ownProperties:I}),R;v.$async&&(R=$.scopeValue(
"Error",{ref:n.default,code:(0,t._)`require("ajv/dist/runtime/validation_error").default`}));let C=$.scopeName("validate");
v.validateName=C;let V={gen:$,allErrors:this.opts.allErrors,data:i.default.data,parentData:i.default.parentData,parentDataProperty:i.
default.parentDataProperty,dataNames:[i.default.data],dataPathArr:[t.nil],dataLevel:0,dataTypes:[],definedProperties:new Set,
topSchemaRef:$.scopeValue("schema",this.opts.code.source===!0?{ref:v.schema,code:(0,t.stringify)(v.schema)}:{ref:v.schema}),
validateName:C,ValidationError:R,schema:v.schema,schemaEnv:v,rootId:S,baseId:v.baseId||S,schemaPath:t.nil,errSchemaPath:v.
schemaPath||(this.opts.jtd?"":"#"),errorPath:(0,t._)`""`,opts:this.opts,self:this},D;try{this._compilations.add(v),(0,a.
validateFunctionCode)(V),$.optimize(this.opts.code.optimize);let Z=$.toString();D=`${$.scopeRefs(i.default.scope)}return\
 ${Z}`,this.opts.code.process&&(D=this.opts.code.process(D,v));let Q=new Function(`${i.default.self}`,`${i.default.scope}`,
D)(this,this.scope.get());if(this.scope.value(C,{ref:Q}),Q.errors=null,Q.schema=v.schema,Q.schemaEnv=v,v.$async&&(Q.$async=
!0),this.opts.code.source===!0&&(Q.source={validateName:C,validateCode:Z,scopeValues:$._values}),this.opts.unevaluated){
let{props:re,items:he}=V;Q.evaluated={props:re instanceof t.Name?void 0:re,items:he instanceof t.Name?void 0:he,dynamicProps:re instanceof
t.Name,dynamicItems:he instanceof t.Name},Q.source&&(Q.source.evaluated=(0,t.stringify)(Q.evaluated))}return v.validate=
Q,v}catch(Z){throw delete v.validate,delete v.validateName,D&&this.logger.error("Error compiling schema, function code:",
D),Z}finally{this._compilations.delete(v)}}e.compileSchema=c;function u(v,k,S){var P;S=(0,r.resolveUrl)(this.opts.uriResolver,
k,S);let j=v.refs[S];if(j)return j;let I=g.call(this,v,S);if(I===void 0){let $=(P=v.localRefs)===null||P===void 0?void 0:
P[S],{schemaId:R}=this.opts;$&&(I=new s({schema:$,schemaId:R,root:v,baseId:k}))}if(I!==void 0)return v.refs[S]=l.call(this,
I)}e.resolveRef=u;function l(v){return(0,r.inlineRef)(v.schema,this.opts.inlineRefs)?v.schema:v.validate?v:c.call(this,v)}
function d(v){for(let k of this._compilations)if(f(k,v))return k}e.getCompilingSchema=d;function f(v,k){return v.schema===
k.schema&&v.root===k.root&&v.baseId===k.baseId}function g(v,k){let S;for(;typeof(S=this.refs[k])=="string";)k=S;return S||
this.schemas[k]||h.call(this,v,k)}function h(v,k){let S=this.opts.uriResolver.parse(k),P=(0,r._getFullPath)(this.opts.uriResolver,
S),j=(0,r.getFullPath)(this.opts.uriResolver,v.baseId,void 0);if(Object.keys(v.schema).length>0&&P===j)return b.call(this,
S,v);let I=(0,r.normalizeId)(P),$=this.refs[I]||this.schemas[I];if(typeof $=="string"){let R=h.call(this,v,$);return typeof R?.
schema!="object"?void 0:b.call(this,S,R)}if(typeof $?.schema=="object"){if($.validate||c.call(this,$),I===(0,r.normalizeId)(
k)){let{schema:R}=$,{schemaId:C}=this.opts,V=R[C];return V&&(j=(0,r.resolveUrl)(this.opts.uriResolver,j,V)),new s({schema:R,
schemaId:C,root:v,baseId:j})}return b.call(this,S,$)}}e.resolveSchema=h;let y=new Set(["properties","patternProperties",
"enum","dependencies","definitions"]);function b(v,{baseId:k,schema:S,root:P}){var j;if(((j=v.fragment)===null||j===void 0?
void 0:j[0])!=="/")return;for(let R of v.fragment.slice(1).split("/")){if(typeof S=="boolean")return;let C=S[(0,o.unescapeFragment)(
R)];if(C===void 0)return;S=C;let V=typeof S=="object"&&S[this.opts.schemaId];!y.has(R)&&V&&(k=(0,r.resolveUrl)(this.opts.
uriResolver,k,V))}let I;if(typeof S!="boolean"&&S.$ref&&!(0,o.schemaHasRulesButRef)(S,this.RULES)){let R=(0,r.resolveUrl)(
this.opts.uriResolver,k,S.$ref);I=h.call(this,P,R)}let{schemaId:$}=this.opts;if(I=I||new s({schema:S,schemaId:$,root:P,baseId:k}),
I.schema!==I.root.schema)return I}})),dT=G(((e,t)=>{t.exports={$id:"https://raw.githubusercontent.com/ajv-validator/ajv/\
master/lib/refs/data.json#",description:"Meta-schema for $data reference (JSON AnySchema extension proposal)",type:"obje\
ct",required:["$data"],properties:{$data:{type:"string",anyOf:[{format:"relative-json-pointer"},{format:"json-pointer"}]}},
additionalProperties:!1}})),Tz=G(((e,t)=>{let n=RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu),
i=RegExp.prototype.test.bind(/^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u),
r=RegExp.prototype.test.bind(/^\d*$/u),o=RegExp.prototype.test.bind(/^[\da-f]{2}$/iu),a=RegExp.prototype.test.bind(/^[\da-z\-._~]$/iu),
s=RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/]$/u),c=RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/?]$/u),
u=RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:]$/u),l=new Array(256);{let z="0123456789ABCDEF";for(let p=0;p<
256;p++)l[p]="%"+z[p>>4]+z[p&15]}function d(z){return z<2048?l[192|z>>6]+l[128|z&63]:z<65536?l[224|z>>12]+l[128|z>>6&63]+
l[128|z&63]:l[240|z>>18]+l[128|z>>12&63]+l[128|z>>6&63]+l[128|z&63]}function f(z){let p="",_=0,w=0;for(w=0;w<z.length;w++)
if(_=z[w].charCodeAt(0),_!==48){if(!(_>=48&&_<=57||_>=65&&_<=70||_>=97&&_<=102))return"";p+=z[w];break}for(w+=1;w<z.length;w++){
if(_=z[w].charCodeAt(0),!(_>=48&&_<=57||_>=65&&_<=70||_>=97&&_<=102))return"";p+=z[w]}return p}let g=RegExp.prototype.test.
bind(/^[\dA-Fa-f]{1,4}$/),h=RegExp.prototype.test.bind(/^[vV][\dA-Fa-f]+\.[A-Za-z\d\-._~!$&'()*+,;=:]+$/),y=RegExp.prototype.
test.bind(/^[A-Za-z\d\-._~]$/),b=RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u);function v(z){if(z.length===0)
return!1;for(let p=0;p<z.length;p++)if(!y(z[p])){if(z[p]==="%"&&p+2<z.length&&o(z.slice(p+1,p+3))){p+=2;continue}return!1}
return!0}function k(z){let p=-1,_=0,w=-1,x=0;for(let Y=0;Y<z.length;Y++)z[Y]==="0"?(w===-1&&(w=Y),x++,x>_&&(_=x,p=w)):(w=
-1,x=0);if(_<2)return z.join(":");let B=z.slice(0,p).join(":"),ee=z.slice(p+_).join(":");return B+"::"+ee}function S(z){
let p=z.indexOf("::");if(p!==-1&&z.indexOf("::",p+1)!==-1)return;let _=p===-1?z.split(":"):z.slice(0,p).split(":"),w=p===
-1?[]:z.slice(p+2).split(":");p!==-1&&(_.length===1&&_[0]===""&&(_.length=0),w.length===1&&w[0]===""&&(w.length=0));let x=_.
concat(w),B=0;for(let Y=0;Y<x.length;Y++){let $e=x[Y];if($e==="")return;if($e.indexOf(".")!==-1){if(Y!==x.length-1||p!==
-1&&w.length===0||!i($e))return;B+=2;continue}if(!g($e))return;x[Y]=parseInt($e,16).toString(16),B++}if(p===-1)return B!==
8?void 0:k(x);if(B>=8)return;let ee=x.slice(0,_.length);for(let Y=B;Y<8;Y++)ee.push("0");for(let Y=_.length;Y<x.length;Y++)
ee.push(x[Y]);return k(ee)}function P(z){let p=z[0]==="["&&z[z.length-1]==="]";if((z[0]==="["||z[z.length-1]==="]")&&!p)
return{host:z,isIPV6:!1,error:!0};let _=p?z.slice(1,-1):z;if(p&&h(_))return _=_.toLowerCase(),{host:`[${_}]`,escapedHost:_,
isIPV6:!1,isIPVFuture:!0};if(j(_,":")<2)return{host:z,isIPV6:!1,error:p};let w="",x=_.indexOf("%");if(x!==-1){let ee=_.slice(
x,x+3).toLowerCase()==="%25"?3:1;if(w=_.slice(x+ee),!v(w))return{host:z,isIPV6:!1,error:!0};_=_.slice(0,x)}let B=S(_);return B===
void 0?{host:z,isIPV6:!1,error:!0}:{host:B+(w?"%"+w:""),escapedHost:B+(w?"%25"+w:""),isIPV6:!0}}function j(z,p){let _=0;
for(let w=0;w<z.length;w++)z[w]===p&&_++;return _}function I(z){let p=z,_=[],w=-1,x=0;for(;x=p.length;){if(x===1){if(p===
".")break;if(p==="/"){_.push("/");break}else{_.push(p);break}}else if(x===2){if(p[0]==="."){if(p[1]===".")break;if(p[1]===
"/"){p=p.slice(2);continue}}else if(p[0]==="/"&&(p[1]==="."||p[1]==="/")){_.push("/");break}}else if(x===3&&p==="/.."){_.
length!==0&&_.pop(),_.push("/");break}if(p[0]==="."){if(p[1]==="."){if(p[2]==="/"){p=p.slice(3);continue}}else if(p[1]===
"/"){p=p.slice(2);continue}}else if(p[0]==="/"&&p[1]==="."){if(p[2]==="/"){p=p.slice(2);continue}else if(p[2]==="."&&p[3]===
"/"){p=p.slice(3),_.length!==0&&_.pop();continue}}if((w=p.indexOf("/",1))===-1){_.push(p);break}else _.push(p.slice(0,w)),
p=p.slice(w)}return _.join("")}let $={"@":"%40","/":"%2F","?":"%3F","#":"%23",":":"%3A"},R=/[@/?#:]/g,C=/[@/?#]/g;function V(z,p){
let _=p?C:R;return _.lastIndex=0,z.replace(_,w=>$[w])}function D(z,p=!1){if(z.indexOf("%")===-1)return z;let _="";for(let w=0;w<
z.length;w++){if(z[w]==="%"&&w+2<z.length){let x=z.slice(w+1,w+3);if(o(x)){let B=x.toUpperCase(),ee=String.fromCharCode(
parseInt(B,16));p&&a(ee)?_+=ee:_+="%"+B,w+=2;continue}}_+=z[w]}return _}function Z(z){let p="";for(let _=0;_<z.length;_++){
let w=z[_];if(w==="%"&&_+2<z.length){let x=z.slice(_+1,_+3);if(o(x)){let B=x.toUpperCase(),ee=String.fromCharCode(parseInt(
B,16));ee!=="."&&a(ee)?p+=ee:p+="%"+B,_+=2;continue}}if(s(w))p+=w;else{let x=z.charCodeAt(_);if(x<128)p+=Me(x)?w:l[x];else if(x<
55296||x>57343)p+=d(x);else if(x<=56319&&_+1<z.length){let B=z.charCodeAt(_+1);B>=56320&&B<=57343?(p+=d(65536+(x-55296<<
10)+(B-56320)),_++):p+=d(65533)}else p+=d(65533)}}return p}function Q(z,p=!1){let _="",w=p&&z[0]!=="/";for(let x=0;x<z.length;x++){
let B=z[x];if(B==="%"&&x+2<z.length){let ee=z.slice(x+1,x+3);if(o(ee)){_+="%"+ee.toUpperCase(),x+=2;continue}}if(B==="/"&&
(w=!1),s(B)&&(B!==":"||!w))_+=B;else{let ee=z.charCodeAt(x);if(ee<128)_+=l[ee];else if(ee<55296||ee>57343)_+=d(ee);else if(ee<=
56319&&x+1<z.length){let Y=z.charCodeAt(x+1);Y>=56320&&Y<=57343?(_+=d(65536+(ee-55296<<10)+(Y-56320)),x++):_+=d(65533)}else
_+=d(65533)}}return _}function re(z,p){let _="";for(let w=0;w<z.length;w++){let x=z[w];if(x==="%"&&w+2<z.length){let B=z.
slice(w+1,w+3);if(o(B)){_+="%"+B.toUpperCase(),w+=2;continue}}if(p(x))_+=x;else{let B=z.charCodeAt(w);if(B<128)_+=l[B];else if(B<
55296||B>57343)_+=d(B);else if(B<=56319&&w+1<z.length){let ee=z.charCodeAt(w+1);ee>=56320&&ee<=57343?(_+=d(65536+(B-55296<<
10)+(ee-56320)),w++):_+=d(65533)}else _+=d(65533)}}return _}function he(z){return re(z,u)}function Re(z){return re(z,c)}
function Te(z){return re(z,c)}function Me(z){return z>=48&&z<=57||z>=65&&z<=90||z>=97&&z<=122||z===42||z===43||z===45||z===
46||z===47||z===64||z===95}function be(z){let p="";for(let _=0;_<z.length;_++){let w=z[_];if(w==="%"&&_+2<z.length){let x=z.
slice(_+1,_+3);if(o(x)){let B=x.toUpperCase(),ee=String.fromCharCode(parseInt(B,16));a(ee)?p+=ee:p+="%"+B,_+=2;continue}}
if(c(w))p+=w;else{let x=z.charCodeAt(_);if(x<128)p+=Me(x)?w:l[x];else if(x<55296||x>57343)p+=d(x);else if(x<=56319&&_+1<
z.length){let B=z.charCodeAt(_+1);B>=56320&&B<=57343?(p+=d(65536+(x-55296<<10)+(B-56320)),_++):p+=d(65533)}else p+=d(65533)}}
return p}function O(z){let p="";for(let _=0;_<z.length;_++){if(z[_]==="%"&&_+2<z.length){let w=z.slice(_+1,_+3);if(o(w)){
p+="%"+w.toUpperCase(),_+=2;continue}}p+=escape(z[_])}return p}function U(z){let p=[];if(z.userinfo!==void 0&&(p.push(he(
z.userinfo)),p.push("@")),z.host!==void 0){let _=z.host;if(!i(_)){let w=P(_);w.isIPV6!==!0&&w.isIPVFuture!==!0&&(_=D(_,!0),
w=P(_)),w.isIPV6===!0||w.isIPVFuture===!0?_=`[${w.escapedHost}]`:_=V(_,!1)}p.push(_)}if(typeof z.port=="number"||typeof z.
port=="string"){let _=String(z.port);if(!r(_))throw new TypeError("URI port is malformed.");p.push(":"),p.push(_)}return p.
length?p.join(""):void 0}t.exports={nonSimpleDomain:b,recomposeAuthority:U,reescapeHostDelimiters:V,normalizePercentEncoding:D,
normalizePathEncoding:Z,serializePathEncoding:Q,normalizeQueryFragmentEncoding:be,encodeUserinfo:he,encodeQuery:Re,encodeFragment:Te,
escapePreservingEscapes:O,removeDotSegments:I,isIPv4:i,isUUID:n,normalizeIPv6:P,stringArrayToHexStripped:f}})),mT=G(((e,t)=>{
let{isUUID:n}=Tz(),i=/^([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-./:;=@]|%[\da-f]{2})+)$/iu,r=["http","https","ws","wss",
"urn","urn:uuid"];function o($){return r.indexOf($)!==-1}function a($){return $.secure===!0?!0:$.secure===!1?!1:$.scheme?
$.scheme.length===3&&($.scheme[0]==="w"||$.scheme[0]==="W")&&($.scheme[1]==="s"||$.scheme[1]==="S")&&($.scheme[2]==="s"||
$.scheme[2]==="S"):!1}function s($){return $.host||($.error=$.error||"HTTP URIs must have a host."),$}function c($){let R=String(
$.scheme).toLowerCase()==="https";return($.port===(R?443:80)||$.port==="")&&($.port=void 0),$.path||($.path="/"),$}function u($){
return $.secure=a($),$.resourceName=($.path||"/")+($.query?"?"+$.query:""),$.path=void 0,$.query=void 0,$}function l($){
if(($.port===(a($)?443:80)||$.port==="")&&($.port=void 0),typeof $.secure=="boolean"&&($.scheme=$.secure?"wss":"ws",$.secure=
void 0),$.resourceName){let R=$.resourceName.indexOf("?"),C=R===-1?$.resourceName:$.resourceName.slice(0,R);$.path=C&&C!==
"/"?C:void 0,$.query=R===-1?void 0:$.resourceName.slice(R+1),$.resourceName=void 0}return $.fragment=void 0,$}function d($,R){
if(!$.path)return $.error="URN can not be parsed",$;let C=$.path.match(i);if(C&&C[0]===$.path){let V=R.scheme||$.scheme||
"urn";$.nid=C[1].toLowerCase(),$.nss=C[2];let D=I(`${V}:${R.nid||$.nid}`);$.path=void 0,D&&($=D.parse($,R))}else $.error=
$.error||"URN can not be parsed.";return $}function f($,R){if($.nid===void 0)throw new Error("URN without nid cannot be \
serialized");let C=R.scheme||$.scheme||"urn",V=$.nid.toLowerCase(),D=I(`${C}:${R.nid||V}`);D&&($=D.serialize($,R));let Z=$,
Q=$.nss;return Z.path=`${V||R.nid}:${Q}`,R.skipEscape=!0,Z}function g($,R){let C=$;return C.uuid=C.nss,C.nss=void 0,!R.tolerant&&
(!C.uuid||!n(C.uuid))&&(C.error=C.error||"UUID is not valid."),C}function h($){let R=$;return R.nss=($.uuid||"").toLowerCase(),
R}let y={scheme:"http",domainHost:!0,parse:s,serialize:c},b={scheme:"https",domainHost:y.domainHost,parse:s,serialize:c},
v={scheme:"ws",domainHost:!0,parse:u,serialize:l},k={scheme:"wss",domainHost:v.domainHost,parse:v.parse,serialize:v.serialize},
j={http:y,https:b,ws:v,wss:k,urn:{scheme:"urn",parse:d,serialize:f,skipNormalize:!0},"urn:uuid":{scheme:"urn:uuid",parse:g,
serialize:h,skipNormalize:!0}};Object.setPrototypeOf(j,null);function I($){return $&&(j[$]||j[$.toLowerCase()])||void 0}
t.exports={wsIsSecure:a,SCHEMES:j,isValidSchemeName:o,getSchemeHandler:I}})),pT=G(((e,t)=>{let{normalizeIPv6:n,removeDotSegments:i,
recomposeAuthority:r,normalizePercentEncoding:o,normalizePathEncoding:a,serializePathEncoding:s,normalizeQueryFragmentEncoding:c,
encodeQuery:u,encodeFragment:l,reescapeHostDelimiters:d,isIPv4:f,nonSimpleDomain:g}=Tz(),{SCHEMES:h,getSchemeHandler:y}=mT(),
b=/^[A-Za-z][A-Za-z0-9+.-]*$/u,v="URI scheme is malformed.";function k(z){let p=unescape(String(z));if(!b.test(p))throw new TypeError(
v);return p}function S(z,p){return typeof z=="string"?z=Me(z,p):typeof z=="object"&&(z=Te($(z,p),p)),z}function P(z,p,_){
let w=_?Object.assign({scheme:"null"},_):{scheme:"null"},{parsed:x,malformedAuthorityOrPort:B,malformedPercentEncoding:ee,
malformedSchemeSpecific:Y,malformedHost:$e,malformedScheme:xe}=Re(z,w),{parsed:E,malformedAuthorityOrPort:L,malformedPercentEncoding:K,
malformedSchemeSpecific:se,malformedHost:le,malformedScheme:me}=Re(p,w);if(B||L||ee||K||Y||se||$e||le||xe||me)throw new Error(
x.error||E.error||"URI is malformed.");let Pe=j(x,E,w,!0),Le=y(_&&_.scheme||Pe.scheme),Oe=Pe.host,Ve=Oe!==void 0&&Oe!==""&&
(f(Oe)||n(Oe).isIPV6);he(Pe,_||{},Le,Ve);let qe=Oe&&Oe.indexOf("%")!==-1&&!new RegExp("\\P{ASCII}","u").test(Oe);if(Pe.error&&
!qe)throw new Error(Pe.error);return w.skipEscape=!0,$(Pe,w)}function j(z,p,_,w){let x={};return w||(z=Te($(z,_),_),p=Te(
$(p,_),_)),_=_||{},!_.tolerant&&p.scheme?(x.scheme=p.scheme,x.userinfo=p.userinfo,x.host=p.host,x.port=p.port,x.path=i(p.
path||""),x.query=p.query):(p.userinfo!==void 0||p.host!==void 0||p.port!==void 0?(x.userinfo=p.userinfo,x.host=p.host,x.
port=p.port,x.path=i(p.path||""),x.query=p.query):(p.path?(p.path[0]==="/"?x.path=i(p.path):((z.userinfo!==void 0||z.host!==
void 0||z.port!==void 0)&&!z.path?x.path="/"+p.path:z.path?x.path=z.path.slice(0,z.path.lastIndexOf("/")+1)+p.path:x.path=
p.path,x.path=i(x.path)),x.query=p.query):(x.path=z.path,p.query!==void 0?x.query=p.query:x.query=z.query),x.userinfo=z.
userinfo,x.host=z.host,x.port=z.port),x.scheme=z.scheme),x.fragment=p.fragment,x}function I(z,p,_){let w=O(z,_),x=O(p,_);
return w!==void 0&&x!==void 0&&w===x}function $(z,p){let _={host:z.host,scheme:z.scheme,userinfo:z.userinfo,port:z.port,
path:z.path,query:z.query,nid:z.nid,nss:z.nss,uuid:z.uuid,fragment:z.fragment,reference:z.reference,resourceName:z.resourceName,
secure:z.secure,error:""},w=Object.assign({},p),x=[];_.scheme&&(_.scheme=k(_.scheme));let B=y(w.scheme||_.scheme);B&&B.serialize&&
B.serialize(_,w);let ee=_.userinfo!==void 0||_.host!==void 0||_.port!==void 0,Y=!w.skipEscape&&_.scheme===void 0&&!ee;_.
path!==void 0&&(w.skipEscape?_.path=o(_.path):_.path=s(_.path,Y)),w.reference!=="suffix"&&_.scheme&&(_.scheme=k(_.scheme),
x.push(_.scheme,":"));let $e=r(_);if($e!==void 0&&(w.reference!=="suffix"&&x.push("//"),x.push($e),_.path&&_.path[0]!=="\
/"&&x.push("/")),_.path!==void 0){let xe=_.path;!w.absolutePath&&(!B||!B.absolutePath)&&(xe=i(xe)),Y&&(xe=s(xe,!0)),$e===
void 0&&xe[0]==="/"&&xe[1]==="/"&&(xe="/%2F"+xe.slice(2)),x.push(xe)}return _.query!==void 0&&x.push("?",u(_.query)),_.fragment!==
void 0&&x.push("#",l(_.fragment)),x.join("")}let R=/^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u,
C=/^(?:[^#/:?]+:)?\/\/([^/?#]*)/,V=/^(?:[^#/:?]+:)?([/\\\t\n\r]*)/;function D(z,p){if(p[2]!==void 0&&z.path&&z.path[0]!==
"/")return'URI path must start with "/" when authority is present.';if(typeof z.port=="number"&&(z.port<0||z.port>65535))
return"URI port is malformed."}function Z(z){if(z===void 0)return!1;let p=z.indexOf("%");for(;p!==-1;){if(p+2>=z.length||
!/^[\da-f]{2}$/iu.test(z.slice(p+1,p+3)))return!0;p=z.indexOf("%",p+3)}return!1}function Q(z){return z[0]==="["&&z[z.length-
1]==="]"}function re(z){let p=z[4];return Z(z[3])||p!==void 0&&!Q(p)&&Z(p)||Z(z[6])||Z(z[7])||Z(z[8])}function he(z,p,_,w){
if(!p.unicodeSupport&&(!_||!_.unicodeSupport)&&z.host&&!Q(z.host)&&(p.domainHost||_&&_.domainHost)&&w===!1&&g(z.host))try{
z.host=new URL("http://"+z.host).hostname}catch(x){return z.error=z.error||"Host's domain name can not be converted to A\
SCII: "+x,!0}return!1}function Re(z,p){let _=Object.assign({},p),w={scheme:void 0,userinfo:void 0,host:"",port:void 0,path:"",
query:void 0,fragment:void 0},x=!1,B=!1,ee=!1,Y=!1,$e=!1,xe=!1,E=!1;_.reference==="suffix"&&(_.scheme?z=_.scheme+":"+z:z=
"//"+z);let L=z.match(C);L!==null&&L[1].indexOf("\\")!==-1&&(w.error="URI authority must not contain a literal backslash\
.",x=!0);let K=z.match(V);if(K!==null){let le=K[1],me=le.replace(/[\t\n\r]/g,"");me.length>=2&&(me.slice(0,2)!=="//"?(w.
error=w.error||"URI authority must not contain a literal backslash.",x=!0):le.length!==me.length&&(w.error=w.error||"URI\
 authority introducer must not contain whitespace.",x=!0))}let se=z.match(R);if(se){if(w.scheme=se[1],w.userinfo=se[3],w.
host=se[4],w.port=parseInt(se[5],10),w.path=se[6]||"",w.query=se[7],w.fragment=se[8],w.scheme!==void 0){let Pe=unescape(
w.scheme);b.test(Pe)?w.scheme=Pe.toLowerCase():(w.error=w.error||v,xe=!0)}B=re(se),B&&(w.error=w.error||"URI contains ma\
lformed percent-encoding."),isNaN(w.port)&&(w.port=se[5]);let le=D(w,se);if(le!==void 0&&(w.error=w.error||le,x=!0),w.host)
if(f(w.host)===!1){let Pe=Q(w.host),Le=w.host.indexOf("[")!==-1||w.host.indexOf("]")!==-1,Oe=n(w.host);E=Oe.isIPV6||Oe.isIPVFuture===
!0,$e=Le&&(!Pe||Oe.error===!0),w.host=E?Oe.host:Oe.host.toLowerCase(),$e&&(w.error=w.error||"URI host is malformed.",x=!0)}else
E=!0;w.scheme===void 0&&w.userinfo===void 0&&w.host===void 0&&w.port===void 0&&w.query===void 0&&!w.path?w.reference="sa\
me-document":w.scheme===void 0?w.reference="relative":w.fragment===void 0?w.reference="absolute":w.reference="uri",_.reference&&
_.reference!=="suffix"&&_.reference!==w.reference&&(w.error=w.error||"URI is not a "+_.reference+" reference.");let me=y(
_.scheme||w.scheme);if($e||(Y=he(w,_,me,E)),z.indexOf("%")!==-1&&w.host!==void 0&&!$e){let Pe=E?w.host:o(w.host,!0);E||(Pe=
o(Pe.toLowerCase())),w.host=d(Pe,E)}(!me||me&&!me.skipNormalize)&&(w.path&&(w.path=a(w.path)),w.query&&(w.query=c(w.query)),
w.fragment&&(w.fragment=c(w.fragment))),me&&me.parse&&(me.parse(w,_),me===h.urn&&w.nid===void 0&&(ee=!0))}else w.error=w.
error||"URI can not be parsed.";return{parsed:w,malformedAuthorityOrPort:x,malformedPercentEncoding:B,malformedSchemeSpecific:ee,
malformedHost:Y,malformedScheme:xe}}function Te(z,p){return Re(z,p).parsed}function Me(z,p){return be(z,p).normalized}function be(z,p){
let{parsed:_,malformedAuthorityOrPort:w,malformedPercentEncoding:x,malformedSchemeSpecific:B,malformedHost:ee,malformedScheme:Y}=Re(
z,p);return{normalized:w||x||B||ee||Y?z:$(_,p),malformedAuthorityOrPort:w,malformedPercentEncoding:x,malformedSchemeSpecific:B,
malformedHost:ee,malformedScheme:Y}}function O(z,p){if(typeof z!="string"&&typeof z!="object")return;let _;try{_=typeof z==
"string"?z:$(z,p)}catch{return}let{normalized:w,malformedAuthorityOrPort:x,malformedPercentEncoding:B,malformedSchemeSpecific:ee,
malformedHost:Y,malformedScheme:$e}=be(_,p);return x||B||ee||Y||$e?void 0:w}let U={SCHEMES:h,normalize:S,resolve:P,resolveComponent:j,
equal:I,serialize:$,parse:Te};t.exports=U,t.exports.default=U,t.exports.fastUri=U})),fT=G((e=>{Object.defineProperty(e,"\
__esModule",{value:!0});let t=pT();t.code='require("ajv/dist/runtime/uri").default',e.default=t})),my=G((e=>{Object.defineProperty(
e,"__esModule",{value:!0}),e.CodeGen=e.Name=e.nil=e.stringify=e.str=e._=e.KeywordCxt=void 0;var t=qo();Object.defineProperty(
e,"KeywordCxt",{enumerable:!0,get:function(){return t.KeywordCxt}});var n=Se();Object.defineProperty(e,"_",{enumerable:!0,
get:function(){return n._}}),Object.defineProperty(e,"str",{enumerable:!0,get:function(){return n.str}}),Object.defineProperty(
e,"stringify",{enumerable:!0,get:function(){return n.stringify}}),Object.defineProperty(e,"nil",{enumerable:!0,get:function(){
return n.nil}}),Object.defineProperty(e,"Name",{enumerable:!0,get:function(){return n.Name}}),Object.defineProperty(e,"C\
odeGen",{enumerable:!0,get:function(){return n.CodeGen}});let i=Ga(),r=Uo(),o=Rz(),a=xd(),s=Se(),c=Td(),u=Pd(),l=Ee(),d=dT(),
f=fT(),g=(O,U)=>new RegExp(O,U);g.code="new RegExp";let h=["removeAdditional","useDefaults","coerceTypes"],y=new Set(["v\
alidate","serialize","parse","wrapper","root","schema","keyword","pattern","formats","validate$data","func","obj","Error"]),
b={errorDataPath:"",format:"`validateFormats: false` can be used instead.",nullable:'"nullable" keyword is supported by \
default.',jsonPointers:"Deprecated jsPropertySyntax can be used instead.",extendRefs:"Deprecated ignoreKeywordsWithRef c\
an be used instead.",missingRefs:"Pass empty schema with $id that should be ignored to ajv.addSchema.",processCode:"Use \
option `code: {process: (code, schemaEnv: object) => string}`",sourceCode:"Use option `code: {source: true}`",strictDefaults:"\
It is default now, see option `strict`.",strictKeywords:"It is default now, see option `strict`.",uniqueItems:'"uniqueIt\
ems" keyword is always validated.',unknownFormats:"Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` o\
ption).",cache:"Map is used as cache, schema object as key.",serialize:"Map is used as cache, schema object as key.",ajvErrors:"\
It is default now."},v={ignoreKeywordsWithRef:"",jsPropertySyntax:"",unicode:'"minLength"/"maxLength" account for unicod\
e characters by default.'},k=200;function S(O){var U,z,p,_,w,x,B,ee,Y,$e,xe,E,L,K,se,le,me,Pe,Le,Oe,Ve,qe,kt,We,Bt;let xt=O.
strict,Kt=(U=O.code)===null||U===void 0?void 0:U.optimize,cr=Kt===!0||Kt===void 0?1:Kt||0,ur=(p=(z=O.code)===null||z===void 0?
void 0:z.regExp)!==null&&p!==void 0?p:g,qr=(_=O.uriResolver)!==null&&_!==void 0?_:f.default;return{strictSchema:(x=(w=O.
strictSchema)!==null&&w!==void 0?w:xt)!==null&&x!==void 0?x:!0,strictNumbers:(ee=(B=O.strictNumbers)!==null&&B!==void 0?
B:xt)!==null&&ee!==void 0?ee:!0,strictTypes:($e=(Y=O.strictTypes)!==null&&Y!==void 0?Y:xt)!==null&&$e!==void 0?$e:"log",
strictTuples:(E=(xe=O.strictTuples)!==null&&xe!==void 0?xe:xt)!==null&&E!==void 0?E:"log",strictRequired:(K=(L=O.strictRequired)!==
null&&L!==void 0?L:xt)!==null&&K!==void 0?K:!1,code:O.code?{...O.code,optimize:cr,regExp:ur}:{optimize:cr,regExp:ur},loopRequired:(se=
O.loopRequired)!==null&&se!==void 0?se:k,loopEnum:(le=O.loopEnum)!==null&&le!==void 0?le:k,meta:(me=O.meta)!==null&&me!==
void 0?me:!0,messages:(Pe=O.messages)!==null&&Pe!==void 0?Pe:!0,inlineRefs:(Le=O.inlineRefs)!==null&&Le!==void 0?Le:!0,schemaId:(Oe=
O.schemaId)!==null&&Oe!==void 0?Oe:"$id",addUsedSchema:(Ve=O.addUsedSchema)!==null&&Ve!==void 0?Ve:!0,validateSchema:(qe=
O.validateSchema)!==null&&qe!==void 0?qe:!0,validateFormats:(kt=O.validateFormats)!==null&&kt!==void 0?kt:!0,unicodeRegExp:(We=
O.unicodeRegExp)!==null&&We!==void 0?We:!0,int32range:(Bt=O.int32range)!==null&&Bt!==void 0?Bt:!0,uriResolver:qr}}var P=class{constructor(O={}){
this.schemas={},this.refs={},this.formats={},this._compilations=new Set,this._loading={},this._cache=new Map,O=this.opts=
{...O,...S(O)};let{es5:U,lines:z}=this.opts.code;this.scope=new s.ValueScope({scope:{},prefixes:y,es5:U,lines:z}),this.logger=
Z(O.logger);let p=O.validateFormats;O.validateFormats=!1,this.RULES=(0,o.getRules)(),j.call(this,b,O,"NOT SUPPORTED"),j.
call(this,v,O,"DEPRECATED","warn"),this._metaOpts=V.call(this),O.formats&&R.call(this),this._addVocabularies(),this._addDefaultMetaSchema(),
O.keywords&&C.call(this,O.keywords),typeof O.meta=="object"&&this.addMetaSchema(O.meta),$.call(this),O.validateFormats=p}_addVocabularies(){
this.addKeyword("$async")}_addDefaultMetaSchema(){let{$data:O,meta:U,schemaId:z}=this.opts,p=d;z==="id"&&(p={...d},p.id=
p.$id,delete p.$id),U&&O&&this.addMetaSchema(p,p[z],!1)}defaultMeta(){let{meta:O,schemaId:U}=this.opts;return this.opts.
defaultMeta=typeof O=="object"?O[U]||O:void 0}validate(O,U){let z;if(typeof O=="string"){if(z=this.getSchema(O),!z)throw new Error(
`no schema with key or ref "${O}"`)}else z=this.compile(O);let p=z(U);return"$async"in z||(this.errors=z.errors),p}compile(O,U){
let z=this._addSchema(O,U);return z.validate||this._compileSchemaEnv(z)}compileAsync(O,U){if(typeof this.opts.loadSchema!=
"function")throw new Error("options.loadSchema should be a function");let{loadSchema:z}=this.opts;return p.call(this,O,U);
async function p(Y,$e){await _.call(this,Y.$schema);let xe=this._addSchema(Y,$e);return xe.validate||w.call(this,xe)}async function _(Y){
Y&&!this.getSchema(Y)&&await p.call(this,{$ref:Y},!0)}async function w(Y){try{return this._compileSchemaEnv(Y)}catch($e){
if(!($e instanceof r.default))throw $e;return x.call(this,$e),await B.call(this,$e.missingSchema),w.call(this,Y)}}function x({
missingSchema:Y,missingRef:$e}){if(this.refs[Y])throw new Error(`AnySchema ${Y} is loaded but ${$e} cannot be resolved`)}
async function B(Y){let $e=await ee.call(this,Y);this.refs[Y]||await _.call(this,$e.$schema),this.refs[Y]||this.addSchema(
$e,Y,U)}async function ee(Y){let $e=this._loading[Y];if($e)return $e;try{return await(this._loading[Y]=z(Y))}finally{delete this.
_loading[Y]}}}addSchema(O,U,z,p=this.opts.validateSchema){if(Array.isArray(O)){for(let w of O)this.addSchema(w,void 0,z,
p);return this}let _;if(typeof O=="object"){let{schemaId:w}=this.opts;if(_=O[w],_!==void 0&&typeof _!="string")throw new Error(
`schema ${w} must be string`)}return U=(0,c.normalizeId)(U||_),this._checkUnique(U),this.schemas[U]=this._addSchema(O,z,
U,p,!0),this}addMetaSchema(O,U,z=this.opts.validateSchema){return this.addSchema(O,U,!0,z),this}validateSchema(O,U){if(typeof O==
"boolean")return!0;let z;if(z=O.$schema,z!==void 0&&typeof z!="string")throw new Error("$schema must be a string");if(z=
z||this.opts.defaultMeta||this.defaultMeta(),!z)return this.logger.warn("meta-schema not available"),this.errors=null,!0;
let p=this.validate(z,O);if(!p&&U){let _="schema is invalid: "+this.errorsText();if(this.opts.validateSchema==="log")this.
logger.error(_);else throw new Error(_)}return p}getSchema(O){let U;for(;typeof(U=I.call(this,O))=="string";)O=U;if(U===
void 0){let{schemaId:z}=this.opts,p=new a.SchemaEnv({schema:{},schemaId:z});if(U=a.resolveSchema.call(this,p,O),!U)return;
this.refs[O]=U}return U.validate||this._compileSchemaEnv(U)}removeSchema(O){if(O instanceof RegExp)return this._removeAllSchemas(
this.schemas,O),this._removeAllSchemas(this.refs,O),this;switch(typeof O){case"undefined":return this._removeAllSchemas(
this.schemas),this._removeAllSchemas(this.refs),this._cache.clear(),this;case"string":{let U=I.call(this,O);return typeof U==
"object"&&this._cache.delete(U.schema),delete this.schemas[O],delete this.refs[O],this}case"object":{let U=O;this._cache.
delete(U);let z=O[this.opts.schemaId];return z&&(z=(0,c.normalizeId)(z),delete this.schemas[z],delete this.refs[z]),this}default:
throw new Error("ajv.removeSchema: invalid parameter")}}addVocabulary(O){for(let U of O)this.addKeyword(U);return this}addKeyword(O,U){
let z;if(typeof O=="string")z=O,typeof U=="object"&&(this.logger.warn("these parameters are deprecated, see docs for add\
Keyword"),U.keyword=z);else if(typeof O=="object"&&U===void 0){if(U=O,z=U.keyword,Array.isArray(z)&&!z.length)throw new Error(
"addKeywords: keyword must be string or non-empty array")}else throw new Error("invalid addKeywords parameters");if(re.call(
this,z,U),!U)return(0,l.eachItem)(z,_=>he.call(this,_)),this;Te.call(this,U);let p={...U,type:(0,u.getJSONTypes)(U.type),
schemaType:(0,u.getJSONTypes)(U.schemaType)};return(0,l.eachItem)(z,p.type.length===0?_=>he.call(this,_,p):_=>p.type.forEach(
w=>he.call(this,_,p,w))),this}getKeyword(O){let U=this.RULES.all[O];return typeof U=="object"?U.definition:!!U}removeKeyword(O){
let{RULES:U}=this;delete U.keywords[O],delete U.all[O];for(let z of U.rules){let p=z.rules.findIndex(_=>_.keyword===O);p>=
0&&z.rules.splice(p,1)}return this}addFormat(O,U){return typeof U=="string"&&(U=new RegExp(U)),this.formats[O]=U,this}errorsText(O=this.
errors,{separator:U=", ",dataVar:z="data"}={}){return!O||O.length===0?"No errors":O.map(p=>`${z}${p.instancePath} ${p.message}`).
reduce((p,_)=>p+U+_)}$dataMetaSchema(O,U){let z=this.RULES.all;O=JSON.parse(JSON.stringify(O));for(let p of U){let _=p.split(
"/").slice(1),w=O;for(let x of _)w=w[x];for(let x in z){let B=z[x];if(typeof B!="object")continue;let{$data:ee}=B.definition,
Y=w[x];ee&&Y&&(w[x]=be(Y))}}return O}_removeAllSchemas(O,U){for(let z in O){let p=O[z];(!U||U.test(z))&&(typeof p=="stri\
ng"?delete O[z]:p&&!p.meta&&(this._cache.delete(p.schema),delete O[z]))}}_addSchema(O,U,z,p=this.opts.validateSchema,_=this.
opts.addUsedSchema){let w,{schemaId:x}=this.opts;if(typeof O=="object")w=O[x];else{if(this.opts.jtd)throw new Error("sch\
ema must be object");if(typeof O!="boolean")throw new Error("schema must be object or boolean")}let B=this._cache.get(O);
if(B!==void 0)return B;z=(0,c.normalizeId)(w||z);let ee=c.getSchemaRefs.call(this,O,z);return B=new a.SchemaEnv({schema:O,
schemaId:x,meta:U,baseId:z,localRefs:ee}),this._cache.set(B.schema,B),_&&!z.startsWith("#")&&(z&&this._checkUnique(z),this.
refs[z]=B),p&&this.validateSchema(O,!0),B}_checkUnique(O){if(this.schemas[O]||this.refs[O])throw new Error(`schema with \
key or id "${O}" already exists`)}_compileSchemaEnv(O){if(O.meta?this._compileMetaSchema(O):a.compileSchema.call(this,O),
!O.validate)throw new Error("ajv implementation error");return O.validate}_compileMetaSchema(O){let U=this.opts;this.opts=
this._metaOpts;try{a.compileSchema.call(this,O)}finally{this.opts=U}}};P.ValidationError=i.default,P.MissingRefError=r.default,
e.default=P;function j(O,U,z,p="error"){for(let _ in O){let w=_;w in U&&this.logger[p](`${z}: option ${_}. ${O[w]}`)}}function I(O){
return O=(0,c.normalizeId)(O),this.schemas[O]||this.refs[O]}function $(){let O=this.opts.schemas;if(O)if(Array.isArray(O))
this.addSchema(O);else for(let U in O)this.addSchema(O[U],U)}function R(){for(let O in this.opts.formats){let U=this.opts.
formats[O];U&&this.addFormat(O,U)}}function C(O){if(Array.isArray(O)){this.addVocabulary(O);return}this.logger.warn("key\
words option as map is deprecated, pass array");for(let U in O){let z=O[U];z.keyword||(z.keyword=U),this.addKeyword(z)}}
function V(){let O={...this.opts};for(let U of h)delete O[U];return O}let D={log(){},warn(){},error(){}};function Z(O){if(O===
!1)return D;if(O===void 0)return console;if(O.log&&O.warn&&O.error)return O;throw new Error("logger must implement log, \
warn and error methods")}let Q=/^[a-z_$][a-z0-9_$:-]*$/i;function re(O,U){let{RULES:z}=this;if((0,l.eachItem)(O,p=>{if(z.
keywords[p])throw new Error(`Keyword ${p} is already defined`);if(!Q.test(p))throw new Error(`Keyword ${p} has invalid n\
ame`)}),!!U&&U.$data&&!("code"in U||"validate"in U))throw new Error('$data keyword must have "code" or "validate" functi\
on')}function he(O,U,z){var p;let _=U?.post;if(z&&_)throw new Error('keyword with "post" flag cannot have "type"');let{RULES:w}=this,
x=_?w.post:w.rules.find(({type:ee})=>ee===z);if(x||(x={type:z,rules:[]},w.rules.push(x)),w.keywords[O]=!0,!U)return;let B={
keyword:O,definition:{...U,type:(0,u.getJSONTypes)(U.type),schemaType:(0,u.getJSONTypes)(U.schemaType)}};U.before?Re.call(
this,x,B,U.before):x.rules.push(B),w.all[O]=B,(p=U.implements)===null||p===void 0||p.forEach(ee=>this.addKeyword(ee))}function Re(O,U,z){
let p=O.rules.findIndex(_=>_.keyword===z);p>=0?O.rules.splice(p,0,U):(O.rules.push(U),this.logger.warn(`rule ${z} is not\
 defined`))}function Te(O){let{metaSchema:U}=O;U!==void 0&&(O.$data&&this.opts.$data&&(U=be(U)),O.validateSchema=this.compile(
U,!0))}let Me={$ref:"https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"};function be(O){return{
anyOf:[O,Me]}}})),hT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t={keyword:"id",code(){throw new Error(
'NOT SUPPORTED: keyword "id", use "$id" for schema ID')}};e.default=t})),py=G((e=>{Object.defineProperty(e,"__esModule",
{value:!0}),e.callRef=e.getValidate=void 0;let t=Uo(),n=Mt(),i=Se(),r=Dt(),o=xd(),a=Ee(),s={keyword:"$ref",schemaType:"s\
tring",code(l){let{gen:d,schema:f,it:g}=l,{baseId:h,schemaEnv:y,validateName:b,opts:v,self:k}=g,{root:S}=y;if((f==="#"||
f==="#/")&&h===S.baseId)return j();let P=o.resolveRef.call(k,S,h,f);if(P===void 0)throw new t.default(g.opts.uriResolver,
h,f);if(P instanceof o.SchemaEnv)return I(P);return $(P);function j(){if(y===S)return u(l,b,y,y.$async);let R=d.scopeValue(
"root",{ref:S});return u(l,(0,i._)`${R}.validate`,S,S.$async)}function I(R){u(l,c(l,R),R,R.$async)}function $(R){let C=d.
scopeValue("schema",v.code.source===!0?{ref:R,code:(0,i.stringify)(R)}:{ref:R}),V=d.name("valid"),D=l.subschema({schema:R,
dataTypes:[],schemaPath:i.nil,topSchemaRef:C,errSchemaPath:f},V);l.mergeEvaluated(D),l.ok(V)}}};function c(l,d){let{gen:f}=l;
return d.validate?f.scopeValue("validate",{ref:d.validate}):(0,i._)`${f.scopeValue("wrapper",{ref:d})}.validate`}e.getValidate=
c;function u(l,d,f,g){let{gen:h,it:y}=l,{allErrors:b,schemaEnv:v,opts:k}=y,S=k.passContext?r.default.this:i.nil;g?P():j();
function P(){if(!v.$async)throw new Error("async schema referenced by sync schema");let R=h.let("valid");h.try(()=>{h.code(
(0,i._)`await ${(0,n.callValidateCode)(l,d,S)}`),$(d),b||h.assign(R,!0)},C=>{h.if((0,i._)`!(${C} instanceof ${y.ValidationError})`,
()=>h.throw(C)),I(C),b||h.assign(R,!1)}),l.ok(R)}function j(){l.result((0,n.callValidateCode)(l,d,S),()=>$(d),()=>I(d))}
function I(R){let C=(0,i._)`${R}.errors`;h.assign(r.default.vErrors,(0,i._)`${r.default.vErrors} === null ? ${C} : ${r.default.
vErrors}.concat(${C})`),h.assign(r.default.errors,(0,i._)`${r.default.vErrors}.length`)}function $(R){var C;if(!y.opts.unevaluated)
return;let V=(C=f?.validate)===null||C===void 0?void 0:C.evaluated;if(y.props!==!0)if(V&&!V.dynamicProps)V.props!==void 0&&
(y.props=a.mergeEvaluated.props(h,V.props,y.props));else{let D=h.var("props",(0,i._)`${R}.evaluated.props`);y.props=a.mergeEvaluated.
props(h,D,y.props,i.Name)}if(y.items!==!0)if(V&&!V.dynamicItems)V.items!==void 0&&(y.items=a.mergeEvaluated.items(h,V.items,
y.items));else{let D=h.var("items",(0,i._)`${R}.evaluated.items`);y.items=a.mergeEvaluated.items(h,D,y.items,i.Name)}}}e.
callRef=u,e.default=s})),xz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=hT(),n=py(),i=["$schema","$id",
"$defs","$vocabulary",{keyword:"$comment"},"definitions",t.default,n.default];e.default=i})),gT=G((e=>{Object.defineProperty(
e,"__esModule",{value:!0});let t=Se(),n=t.operators,i={maximum:{okStr:"<=",ok:n.LTE,fail:n.GT},minimum:{okStr:">=",ok:n.
GTE,fail:n.LT},exclusiveMaximum:{okStr:"<",ok:n.LT,fail:n.GTE},exclusiveMinimum:{okStr:">",ok:n.GT,fail:n.LTE}},r={keyword:Object.
keys(i),type:"number",schemaType:"number",$data:!0,error:{message:({keyword:o,schemaCode:a})=>(0,t.str)`must be ${i[o].okStr} ${a}`,
params:({keyword:o,schemaCode:a})=>(0,t._)`{comparison: ${i[o].okStr}, limit: ${a}}`},code(o){let{keyword:a,data:s,schemaCode:c}=o;
o.fail$data((0,t._)`${s} ${i[a].fail} ${c} || isNaN(${s})`)}};e.default=r})),vT=G((e=>{Object.defineProperty(e,"__esModu\
le",{value:!0});let t=Se(),n={keyword:"multipleOf",type:"number",schemaType:"number",$data:!0,error:{message:({schemaCode:i})=>(0,t.
str)`must be multiple of ${i}`,params:({schemaCode:i})=>(0,t._)`{multipleOf: ${i}}`},code(i){let{gen:r,data:o,schemaCode:a,
it:s}=i,c=s.opts.multipleOfPrecision,u=r.let("res"),l=c?(0,t._)`Math.abs(Math.round(${u}) - ${u}) > 1e-${c}`:(0,t._)`${u} !== parseInt(${u})`;
i.fail$data((0,t._)`(${a} === 0 || (${u} = ${o}/${a}, ${l}))`)}};e.default=n})),yT=G((e=>{Object.defineProperty(e,"__esM\
odule",{value:!0});function t(n){let i=n.length,r=0,o=0,a;for(;o<i;)r++,a=n.charCodeAt(o++),a>=55296&&a<=56319&&o<i&&(a=
n.charCodeAt(o),(a&64512)===56320&&o++);return r}e.default=t,t.code='require("ajv/dist/runtime/ucs2length").default'})),
_T=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Se(),n=Ee(),i=yT(),r={keyword:["maxLength","minLength"],
type:"string",schemaType:"number",$data:!0,error:{message({keyword:o,schemaCode:a}){let s=o==="maxLength"?"more":"fewer";
return(0,t.str)`must NOT have ${s} than ${a} characters`},params:({schemaCode:o})=>(0,t._)`{limit: ${o}}`},code(o){let{keyword:a,
data:s,schemaCode:c,it:u}=o,l=a==="maxLength"?t.operators.GT:t.operators.LT,d=u.opts.unicode===!1?(0,t._)`${s}.length`:(0,t.
_)`${(0,n.useFunc)(o.gen,i.default)}(${s})`;o.fail$data((0,t._)`${d} ${l} ${c}`)}};e.default=r})),bT=G((e=>{Object.defineProperty(
e,"__esModule",{value:!0});let t=Mt(),n=Ee(),i=Se(),r={keyword:"pattern",type:"string",schemaType:"string",$data:!0,error:{
message:({schemaCode:o})=>(0,i.str)`must match pattern "${o}"`,params:({schemaCode:o})=>(0,i._)`{pattern: ${o}}`},code(o){
let{gen:a,data:s,$data:c,schema:u,schemaCode:l,it:d}=o,f=d.opts.unicodeRegExp?"u":"";if(c){let{regExp:g}=d.opts.code,h=g.
code==="new RegExp"?(0,i._)`new RegExp`:(0,n.useFunc)(a,g),y=a.let("valid");a.try(()=>a.assign(y,(0,i._)`${h}(${l}, ${f}).test(${s})`),
()=>a.assign(y,!1)),o.fail$data((0,i._)`!${y}`)}else{let g=(0,t.usePattern)(o,u);o.fail$data((0,i._)`!${g}.test(${s})`)}}};
e.default=r})),$T=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Se(),n={keyword:["maxProperties","minPro\
perties"],type:"object",schemaType:"number",$data:!0,error:{message({keyword:i,schemaCode:r}){let o=i==="maxProperties"?
"more":"fewer";return(0,t.str)`must NOT have ${o} than ${r} properties`},params:({schemaCode:i})=>(0,t._)`{limit: ${i}}`},
code(i){let{keyword:r,data:o,schemaCode:a}=i,s=r==="maxProperties"?t.operators.GT:t.operators.LT;i.fail$data((0,t._)`Object.keys(${o}).length ${s} ${a}`)}};
e.default=n})),ST=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Mt(),n=Se(),i=Ee(),r={keyword:"required",
type:"object",schemaType:"array",$data:!0,error:{message:({params:{missingProperty:o}})=>(0,n.str)`must have required property '${o}'`,
params:({params:{missingProperty:o}})=>(0,n._)`{missingProperty: ${o}}`},code(o){let{gen:a,schema:s,schemaCode:c,data:u,
$data:l,it:d}=o,{opts:f}=d;if(!l&&s.length===0)return;let g=s.length>=f.loopRequired;if(d.allErrors?h():y(),f.strictRequired){
let k=o.parentSchema.properties,{definedProperties:S}=o.it;for(let P of s)if(k?.[P]===void 0&&!S.has(P)){let j=`required\
 property "${P}" is not defined at "${d.schemaEnv.baseId+d.errSchemaPath}" (strictRequired)`;(0,i.checkStrictMode)(d,j,d.
opts.strictRequired)}}function h(){if(g||l)o.block$data(n.nil,b);else for(let k of s)(0,t.checkReportMissingProp)(o,k)}function y(){
let k=a.let("missing");if(g||l){let S=a.let("valid",!0);o.block$data(S,()=>v(k,S)),o.ok(S)}else a.if((0,t.checkMissingProp)(
o,s,k)),(0,t.reportMissingProp)(o,k),a.else()}function b(){a.forOf("prop",c,k=>{o.setParams({missingProperty:k}),a.if((0,t.
noPropertyInData)(a,u,k,f.ownProperties),()=>o.error())})}function v(k,S){o.setParams({missingProperty:k}),a.forOf(k,c,()=>{
a.assign(S,(0,t.propertyInData)(a,u,k,f.ownProperties)),a.if((0,n.not)(S),()=>{o.error(),a.break()})},n.nil)}}};e.default=
r})),zT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Se(),n={keyword:["maxItems","minItems"],type:"arra\
y",schemaType:"number",$data:!0,error:{message({keyword:i,schemaCode:r}){let o=i==="maxItems"?"more":"fewer";return(0,t.
str)`must NOT have ${o} than ${r} items`},params:({schemaCode:i})=>(0,t._)`{limit: ${i}}`},code(i){let{keyword:r,data:o,
schemaCode:a}=i,s=r==="maxItems"?t.operators.GT:t.operators.LT;i.fail$data((0,t._)`${o}.length ${s} ${a}`)}};e.default=n})),
fy=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Ez();t.code='require("ajv/dist/runtime/equal").default',
e.default=t})),wT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Pd(),n=Se(),i=Ee(),r=fy(),o={keyword:"un\
iqueItems",type:"array",schemaType:"boolean",$data:!0,error:{message:({params:{i:a,j:s}})=>(0,n.str)`must NOT have duplicate items (items ## ${s} and ${a} are identical)`,
params:({params:{i:a,j:s}})=>(0,n._)`{i: ${a}, j: ${s}}`},code(a){let{gen:s,data:c,$data:u,schema:l,parentSchema:d,schemaCode:f,
it:g}=a;if(!u&&!l)return;let h=s.let("valid"),y=d.items?(0,t.getSchemaTypes)(d.items):[];a.block$data(h,b,(0,n._)`${f} === false`),
a.ok(h);function b(){let P=s.let("i",(0,n._)`${c}.length`),j=s.let("j");a.setParams({i:P,j}),s.assign(h,!0),s.if((0,n._)`${P} > 1`,
()=>(v()?k:S)(P,j))}function v(){return y.length>0&&!y.some(P=>P==="object"||P==="array")}function k(P,j){let I=s.name("\
item"),$=(0,t.checkDataTypes)(y,I,g.opts.strictNumbers,t.DataType.Wrong),R=s.const("indices",(0,n._)`{}`);s.for((0,n._)`;${P}--;`,
()=>{s.let(I,(0,n._)`${c}[${P}]`),s.if($,(0,n._)`continue`),y.length>1&&s.if((0,n._)`typeof ${I} == "string"`,(0,n._)`${I} += "_"`),
s.if((0,n._)`typeof ${R}[${I}] == "number"`,()=>{s.assign(j,(0,n._)`${R}[${I}]`),a.error(),s.assign(h,!1).break()}).code(
(0,n._)`${R}[${I}] = ${P}`)})}function S(P,j){let I=(0,i.useFunc)(s,r.default),$=s.name("outer");s.label($).for((0,n._)`;${P}--;`,
()=>s.for((0,n._)`${j} = ${P}; ${j}--;`,()=>s.if((0,n._)`${I}(${c}[${P}], ${c}[${j}])`,()=>{a.error(),s.assign(h,!1).break(
$)})))}}};e.default=o})),kT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Se(),n=Ee(),i=fy(),r={keyword:"\
const",$data:!0,error:{message:"must be equal to constant",params:({schemaCode:o})=>(0,t._)`{allowedValue: ${o}}`},code(o){
let{gen:a,data:s,$data:c,schemaCode:u,schema:l}=o;c||l&&typeof l=="object"?o.fail$data((0,t._)`!${(0,n.useFunc)(a,i.default)}(${s}, ${u})`):
o.fail((0,t._)`${l} !== ${s}`)}};e.default=r})),IT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Se(),n=Ee(),
i=fy(),r={keyword:"enum",schemaType:"array",$data:!0,error:{message:"must be equal to one of the allowed values",params:({
schemaCode:o})=>(0,t._)`{allowedValues: ${o}}`},code(o){let{gen:a,data:s,$data:c,schema:u,schemaCode:l,it:d}=o;if(!c&&u.
length===0)throw new Error("enum must have non-empty array");let f=u.length>=d.opts.loopEnum,g,h=()=>g??(g=(0,n.useFunc)(
a,i.default)),y;if(f||c)y=a.let("valid"),o.block$data(y,b);else{if(!Array.isArray(u))throw new Error("ajv implementation\
 error");let k=a.const("vSchema",l);y=(0,t.or)(...u.map((S,P)=>v(k,P)))}o.pass(y);function b(){a.assign(y,!1),a.forOf("v",
l,k=>a.if((0,t._)`${h()}(${s}, ${k})`,()=>a.assign(y,!0).break()))}function v(k,S){let P=u[S];return typeof P=="object"&&
P!==null?(0,t._)`${h()}(${s}, ${k}[${S}])`:(0,t._)`${s} === ${P}`}}};e.default=r})),Oz=G((e=>{Object.defineProperty(e,"_\
_esModule",{value:!0});let t=gT(),n=vT(),i=_T(),r=bT(),o=$T(),a=ST(),s=zT(),c=wT(),u=kT(),l=IT(),d=[t.default,n.default,
i.default,r.default,o.default,a.default,s.default,c.default,{keyword:"type",schemaType:["string","array"]},{keyword:"nul\
lable",schemaType:"boolean"},u.default,l.default];e.default=d})),jz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),
e.validateAdditionalItems=void 0;let t=Se(),n=Ee(),i={keyword:"additionalItems",type:"array",schemaType:["boolean","obje\
ct"],before:"uniqueItems",error:{message:({params:{len:o}})=>(0,t.str)`must NOT have more than ${o} items`,params:({params:{
len:o}})=>(0,t._)`{limit: ${o}}`},code(o){let{parentSchema:a,it:s}=o,{items:c}=a;if(!Array.isArray(c)){(0,n.checkStrictMode)(
s,'"additionalItems" is ignored when "items" is not an array of schemas');return}r(o,c)}};function r(o,a){let{gen:s,schema:c,
data:u,keyword:l,it:d}=o;d.items=!0;let f=s.const("len",(0,t._)`${u}.length`);if(c===!1)o.setParams({len:a.length}),o.pass(
(0,t._)`${f} <= ${a.length}`);else if(typeof c=="object"&&!(0,n.alwaysValidSchema)(d,c)){let h=s.var("valid",(0,t._)`${f} <= ${a.
length}`);s.if((0,t.not)(h),()=>g(h)),o.ok(h)}function g(h){s.forRange("i",a.length,f,y=>{o.subschema({keyword:l,dataProp:y,
dataPropType:n.Type.Num},h),d.allErrors||s.if((0,t.not)(h),()=>s.break())})}}e.validateAdditionalItems=r,e.default=i})),
Nz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.validateTuple=void 0;let t=Se(),n=Ee(),i=Mt(),r={keyword:"i\
tems",type:"array",schemaType:["object","array","boolean"],before:"uniqueItems",code(a){let{schema:s,it:c}=a;if(Array.isArray(
s))return o(a,"additionalItems",s);c.items=!0,!(0,n.alwaysValidSchema)(c,s)&&a.ok((0,i.validateArray)(a))}};function o(a,s,c=a.
schema){let{gen:u,parentSchema:l,data:d,keyword:f,it:g}=a;b(l),g.opts.unevaluated&&c.length&&g.items!==!0&&(g.items=n.mergeEvaluated.
items(u,c.length,g.items));let h=u.name("valid"),y=u.const("len",(0,t._)`${d}.length`);c.forEach((v,k)=>{(0,n.alwaysValidSchema)(
g,v)||(u.if((0,t._)`${y} > ${k}`,()=>a.subschema({keyword:f,schemaProp:k,dataProp:k},h)),a.ok(h))});function b(v){let{opts:k,
errSchemaPath:S}=g,P=c.length,j=P===v.minItems&&(P===v.maxItems||v[s]===!1);if(k.strictTuples&&!j){let I=`"${f}" is ${P}\
-tuple, but minItems or maxItems/${s} are not specified or different at path "${S}"`;(0,n.checkStrictMode)(g,I,k.strictTuples)}}}
e.validateTuple=o,e.default=r})),RT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Nz(),n={keyword:"prefi\
xItems",type:"array",schemaType:["array"],before:"uniqueItems",code:i=>(0,t.validateTuple)(i,"items")};e.default=n})),PT=G(
(e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Se(),n=Ee(),i=Mt(),r=jz(),o={keyword:"items",type:"array",schemaType:[
"object","boolean"],before:"uniqueItems",error:{message:({params:{len:a}})=>(0,t.str)`must NOT have more than ${a} items`,
params:({params:{len:a}})=>(0,t._)`{limit: ${a}}`},code(a){let{schema:s,parentSchema:c,it:u}=a,{prefixItems:l}=c;u.items=
!0,!(0,n.alwaysValidSchema)(u,s)&&(l?(0,r.validateAdditionalItems)(a,l):a.ok((0,i.validateArray)(a)))}};e.default=o})),ET=G(
(e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Se(),n=Ee(),i={keyword:"contains",type:"array",schemaType:["\
object","boolean"],before:"uniqueItems",trackErrors:!0,error:{message:({params:{min:r,max:o}})=>o===void 0?(0,t.str)`must contain at least ${r} valid item(s)`:
(0,t.str)`must contain at least ${r} and no more than ${o} valid item(s)`,params:({params:{min:r,max:o}})=>o===void 0?(0,t.
_)`{minContains: ${r}}`:(0,t._)`{minContains: ${r}, maxContains: ${o}}`},code(r){let{gen:o,schema:a,parentSchema:s,data:c,
it:u}=r,l,d,{minContains:f,maxContains:g}=s;u.opts.next?(l=f===void 0?1:f,d=g):l=1;let h=o.const("len",(0,t._)`${c}.length`);
if(r.setParams({min:l,max:d}),d===void 0&&l===0){(0,n.checkStrictMode)(u,'"minContains" == 0 without "maxContains": "con\
tains" keyword ignored');return}if(d!==void 0&&l>d){(0,n.checkStrictMode)(u,'"minContains" > "maxContains" is always inv\
alid'),r.fail();return}if((0,n.alwaysValidSchema)(u,a)){let S=(0,t._)`${h} >= ${l}`;d!==void 0&&(S=(0,t._)`${S} && ${h} <= ${d}`),
r.pass(S);return}u.items=!0;let y=o.name("valid");d===void 0&&l===1?v(y,()=>o.if(y,()=>o.break())):l===0?(o.let(y,!0),d!==
void 0&&o.if((0,t._)`${c}.length > 0`,b)):(o.let(y,!1),b()),r.result(y,()=>r.reset());function b(){let S=o.name("_valid"),
P=o.let("count",0);v(S,()=>o.if(S,()=>k(P)))}function v(S,P){o.forRange("i",0,h,j=>{r.subschema({keyword:"contains",dataProp:j,
dataPropType:n.Type.Num,compositeRule:!0},S),P()})}function k(S){o.code((0,t._)`${S}++`),d===void 0?o.if((0,t._)`${S} >= ${l}`,
()=>o.assign(y,!0).break()):(o.if((0,t._)`${S} > ${d}`,()=>o.assign(y,!1).break()),l===1?o.assign(y,!0):o.if((0,t._)`${S} >= ${l}`,
()=>o.assign(y,!0)))}}};e.default=i})),hy=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.validateSchemaDeps=e.
validatePropertyDeps=e.error=void 0;let t=Se(),n=Ee(),i=Mt();e.error={message:({params:{property:c,depsCount:u,deps:l}})=>{
let d=u===1?"property":"properties";return(0,t.str)`must have ${d} ${l} when property ${c} is present`},params:({params:{
property:c,depsCount:u,deps:l,missingProperty:d}})=>(0,t._)`{property: ${c},
    missingProperty: ${d},
    depsCount: ${u},
    deps: ${l}}`};let r={keyword:"dependencies",type:"object",schemaType:"object",error:e.error,code(c){let[u,l]=o(c);a(
c,u),s(c,l)}};function o({schema:c}){let u={},l={};for(let d in c){if(d==="__proto__")continue;let f=Array.isArray(c[d])?
u:l;f[d]=c[d]}return[u,l]}function a(c,u=c.schema){let{gen:l,data:d,it:f}=c;if(Object.keys(u).length===0)return;let g=l.
let("missing");for(let h in u){let y=u[h];if(y.length===0)continue;let b=(0,i.propertyInData)(l,d,h,f.opts.ownProperties);
c.setParams({property:h,depsCount:y.length,deps:y.join(", ")}),f.allErrors?l.if(b,()=>{for(let v of y)(0,i.checkReportMissingProp)(
c,v)}):(l.if((0,t._)`${b} && (${(0,i.checkMissingProp)(c,y,g)})`),(0,i.reportMissingProp)(c,g),l.else())}}e.validatePropertyDeps=
a;function s(c,u=c.schema){let{gen:l,data:d,keyword:f,it:g}=c,h=l.name("valid");for(let y in u)(0,n.alwaysValidSchema)(g,
u[y])||(l.if((0,i.propertyInData)(l,d,y,g.opts.ownProperties),()=>{let b=c.subschema({keyword:f,schemaProp:y},h);c.mergeValidEvaluated(
b,h)},()=>l.var(h,!0)),c.ok(h))}e.validateSchemaDeps=s,e.default=r})),TT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});
let t=Se(),n=Ee(),i={keyword:"propertyNames",type:"object",schemaType:["object","boolean"],error:{message:"property name\
 must be valid",params:({params:r})=>(0,t._)`{propertyName: ${r.propertyName}}`},code(r){let{gen:o,schema:a,data:s,it:c}=r;
if((0,n.alwaysValidSchema)(c,a))return;let u=o.name("valid");o.forIn("key",s,l=>{r.setParams({propertyName:l}),r.subschema(
{keyword:"propertyNames",data:l,dataTypes:["string"],propertyName:l,compositeRule:!0},u),o.if((0,t.not)(u),()=>{r.error(
!0),c.allErrors||o.break()})}),r.ok(u)}};e.default=i})),Cz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Mt(),
n=Se(),i=Dt(),r=Ee(),o={keyword:"additionalProperties",type:["object"],schemaType:["boolean","object"],allowUndefined:!0,
trackErrors:!0,error:{message:"must NOT have additional properties",params:({params:a})=>(0,n._)`{additionalProperty: ${a.
additionalProperty}}`},code(a){let{gen:s,schema:c,parentSchema:u,data:l,errsCount:d,it:f}=a;if(!d)throw new Error("ajv i\
mplementation error");let{allErrors:g,opts:h}=f;if(f.props=!0,h.removeAdditional!=="all"&&(0,r.alwaysValidSchema)(f,c))return;
let y=(0,t.allSchemaProperties)(u.properties),b=(0,t.allSchemaProperties)(u.patternProperties);v(),a.ok((0,n._)`${d} === ${i.
default.errors}`);function v(){s.forIn("key",l,I=>{!y.length&&!b.length?P(I):s.if(k(I),()=>P(I))})}function k(I){let $;if(y.
length>8){let R=(0,r.schemaRefOrVal)(f,u.properties,"properties");$=(0,t.isOwnProperty)(s,R,I)}else y.length?$=(0,n.or)(
...y.map(R=>(0,n._)`${I} === ${R}`)):$=n.nil;return b.length&&($=(0,n.or)($,...b.map(R=>(0,n._)`${(0,t.usePattern)(a,R)}.test(${I})`))),
(0,n.not)($)}function S(I){s.code((0,n._)`delete ${l}[${I}]`)}function P(I){if(h.removeAdditional==="all"||h.removeAdditional&&
c===!1){S(I);return}if(c===!1){a.setParams({additionalProperty:I}),a.error(),g||s.break();return}if(typeof c=="object"&&
!(0,r.alwaysValidSchema)(f,c)){let $=s.name("valid");h.removeAdditional==="failing"?(j(I,$,!1),s.if((0,n.not)($),()=>{a.
reset(),S(I)})):(j(I,$),g||s.if((0,n.not)($),()=>s.break()))}}function j(I,$,R){let C={keyword:"additionalProperties",dataProp:I,
dataPropType:r.Type.Str};R===!1&&Object.assign(C,{compositeRule:!0,createErrors:!1,allErrors:!1}),a.subschema(C,$)}}};e.
default=o})),xT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=qo(),n=Mt(),i=Ee(),r=Cz(),o={keyword:"prop\
erties",type:"object",schemaType:"object",code(a){let{gen:s,schema:c,parentSchema:u,data:l,it:d}=a;d.opts.removeAdditional===
"all"&&u.additionalProperties===void 0&&r.default.code(new t.KeywordCxt(d,r.default,"additionalProperties"));let f=(0,n.
allSchemaProperties)(c);for(let v of f)d.definedProperties.add(v);d.opts.unevaluated&&f.length&&d.props!==!0&&(d.props=i.
mergeEvaluated.props(s,(0,i.toHash)(f),d.props));let g=f.filter(v=>!(0,i.alwaysValidSchema)(d,c[v]));if(g.length===0)return;
let h=s.name("valid");for(let v of g)y(v)?b(v):(s.if((0,n.propertyInData)(s,l,v,d.opts.ownProperties)),b(v),d.allErrors||
s.else().var(h,!0),s.endIf()),a.it.definedProperties.add(v),a.ok(h);function y(v){return d.opts.useDefaults&&!d.compositeRule&&
c[v].default!==void 0}function b(v){a.subschema({keyword:"properties",schemaProp:v,dataProp:v},h)}}};e.default=o})),OT=G(
(e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Mt(),n=Se(),i=Ee(),r=Ee(),o={keyword:"patternProperties",type:"\
object",schemaType:"object",code(a){let{gen:s,schema:c,data:u,parentSchema:l,it:d}=a,{opts:f}=d,g=(0,t.allSchemaProperties)(
c),h=g.filter(j=>(0,i.alwaysValidSchema)(d,c[j]));if(g.length===0||h.length===g.length&&(!d.opts.unevaluated||d.props===
!0))return;let y=f.strictSchema&&!f.allowMatchingProperties&&l.properties,b=s.name("valid");d.props!==!0&&!(d.props instanceof
n.Name)&&(d.props=(0,r.evaluatedPropsToName)(s,d.props));let{props:v}=d;k();function k(){for(let j of g)y&&S(j),d.allErrors?
P(j):(s.var(b,!0),P(j),s.if(b))}function S(j){for(let I in y)new RegExp(j).test(I)&&(0,i.checkStrictMode)(d,`property ${I}\
 matches pattern ${j} (use allowMatchingProperties)`)}function P(j){s.forIn("key",u,I=>{s.if((0,n._)`${(0,t.usePattern)(
a,j)}.test(${I})`,()=>{let $=h.includes(j);$||a.subschema({keyword:"patternProperties",schemaProp:j,dataProp:I,dataPropType:r.
Type.Str},b),d.opts.unevaluated&&v!==!0?s.assign((0,n._)`${v}[${I}]`,!0):!$&&!d.allErrors&&s.if((0,n.not)(b),()=>s.break())})})}}};
e.default=o})),jT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Ee(),n={keyword:"not",schemaType:["objec\
t","boolean"],trackErrors:!0,code(i){let{gen:r,schema:o,it:a}=i;if((0,t.alwaysValidSchema)(a,o)){i.fail();return}let s=r.
name("valid");i.subschema({keyword:"not",compositeRule:!0,createErrors:!1,allErrors:!1},s),i.failResult(s,()=>i.reset(),
()=>i.error())},error:{message:"must NOT be valid"}};e.default=n})),NT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});
let t={keyword:"anyOf",schemaType:"array",trackErrors:!0,code:Mt().validateUnion,error:{message:"must match a schema in \
anyOf"}};e.default=t})),CT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Se(),n=Ee(),i={keyword:"oneOf",
schemaType:"array",trackErrors:!0,error:{message:"must match exactly one schema in oneOf",params:({params:r})=>(0,t._)`{passingSchemas: ${r.
passing}}`},code(r){let{gen:o,schema:a,parentSchema:s,it:c}=r;if(!Array.isArray(a))throw new Error("ajv implementation e\
rror");if(c.opts.discriminator&&s.discriminator)return;let u=a,l=o.let("valid",!1),d=o.let("passing",null),f=o.name("_va\
lid");r.setParams({passing:d}),o.block(g),r.result(l,()=>r.reset(),()=>r.error(!0));function g(){u.forEach((h,y)=>{let b;
(0,n.alwaysValidSchema)(c,h)?o.var(f,!0):b=r.subschema({keyword:"oneOf",schemaProp:y,compositeRule:!0},f),y>0&&o.if((0,t.
_)`${f} && ${l}`).assign(l,!1).assign(d,(0,t._)`[${d}, ${y}]`).else(),o.if(f,()=>{o.assign(l,!0),o.assign(d,y),b&&r.mergeEvaluated(
b,t.Name)})})}}};e.default=i})),AT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Ee(),n={keyword:"allOf",
schemaType:"array",code(i){let{gen:r,schema:o,it:a}=i;if(!Array.isArray(o))throw new Error("ajv implementation error");let s=r.
name("valid");o.forEach((c,u)=>{if((0,t.alwaysValidSchema)(a,c))return;let l=i.subschema({keyword:"allOf",schemaProp:u},
s);i.ok(s),i.mergeEvaluated(l)})}};e.default=n})),DT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Se(),
n=Ee(),i={keyword:"if",schemaType:["object","boolean"],trackErrors:!0,error:{message:({params:o})=>(0,t.str)`must match "${o.
ifClause}" schema`,params:({params:o})=>(0,t._)`{failingKeyword: ${o.ifClause}}`},code(o){let{gen:a,parentSchema:s,it:c}=o;
s.then===void 0&&s.else===void 0&&(0,n.checkStrictMode)(c,'"if" without "then" and "else" is ignored');let u=r(c,"then"),
l=r(c,"else");if(!u&&!l)return;let d=a.let("valid",!0),f=a.name("_valid");if(g(),o.reset(),u&&l){let y=a.let("ifClause");
o.setParams({ifClause:y}),a.if(f,h("then",y),h("else",y))}else u?a.if(f,h("then")):a.if((0,t.not)(f),h("else"));o.pass(d,
()=>o.error(!0));function g(){let y=o.subschema({keyword:"if",compositeRule:!0,createErrors:!1,allErrors:!1},f);o.mergeEvaluated(
y)}function h(y,b){return()=>{let v=o.subschema({keyword:y},f);a.assign(d,f),o.mergeValidEvaluated(v,d),b?a.assign(b,(0,t.
_)`${y}`):o.setParams({ifClause:y})}}}};function r(o,a){let s=o.schema[a];return s!==void 0&&!(0,n.alwaysValidSchema)(o,
s)}e.default=i})),MT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Ee(),n={keyword:["then","else"],schemaType:[
"object","boolean"],code({keyword:i,parentSchema:r,it:o}){r.if===void 0&&(0,t.checkStrictMode)(o,`"${i}" without "if" is\
 ignored`)}};e.default=n})),Az=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=jz(),n=RT(),i=Nz(),r=PT(),o=ET(),
a=hy(),s=TT(),c=Cz(),u=xT(),l=OT(),d=jT(),f=NT(),g=CT(),h=AT(),y=DT(),b=MT();function v(k=!1){let S=[d.default,f.default,
g.default,h.default,y.default,b.default,s.default,c.default,a.default,u.default,l.default];return k?S.push(n.default,r.default):
S.push(t.default,i.default),S.push(o.default),S}e.default=v})),qT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});
let t=Se(),n={keyword:"format",type:["number","string"],schemaType:"string",$data:!0,error:{message:({schemaCode:i})=>(0,t.
str)`must match format "${i}"`,params:({schemaCode:i})=>(0,t._)`{format: ${i}}`},code(i,r){let{gen:o,data:a,$data:s,schema:c,
schemaCode:u,it:l}=i,{opts:d,errSchemaPath:f,schemaEnv:g,self:h}=l;if(!d.validateFormats)return;s?y():b();function y(){let v=o.
scopeValue("formats",{ref:h.formats,code:d.code.formats}),k=o.const("fDef",(0,t._)`${v}[${u}]`),S=o.let("fType"),P=o.let(
"format");o.if((0,t._)`typeof ${k} == "object" && !(${k} instanceof RegExp)`,()=>o.assign(S,(0,t._)`${k}.type || "string"`).
assign(P,(0,t._)`${k}.validate`),()=>o.assign(S,(0,t._)`"string"`).assign(P,k)),i.fail$data((0,t.or)(j(),I()));function j(){
return d.strictSchema===!1?t.nil:(0,t._)`${u} && !${P}`}function I(){let $=g.$async?(0,t._)`(${k}.async ? await ${P}(${a}) : ${P}(${a}))`:
(0,t._)`${P}(${a})`,R=(0,t._)`(typeof ${P} == "function" ? ${$} : ${P}.test(${a}))`;return(0,t._)`${P} && ${P} !== true && ${S} === ${r} && !${R}`}}
function b(){let v=h.formats[c];if(!v){j();return}if(v===!0)return;let[k,S,P]=I(v);k===r&&i.pass($());function j(){if(d.
strictSchema===!1){h.logger.warn(R());return}throw new Error(R());function R(){return`unknown format "${c}" ignored in s\
chema at path "${f}"`}}function I(R){let C=R instanceof RegExp?(0,t.regexpCode)(R):d.code.formats?(0,t._)`${d.code.formats}${(0,t.
getProperty)(c)}`:void 0,V=o.scopeValue("formats",{key:c,ref:R,code:C});return typeof R=="object"&&!(R instanceof RegExp)?
[R.type||"string",R.validate,(0,t._)`${V}.validate`]:["string",R,V]}function $(){if(typeof v=="object"&&!(v instanceof RegExp)&&
v.async){if(!g.$async)throw new Error("async format in sync schema");return(0,t._)`await ${P}(${a})`}return typeof S=="f\
unction"?(0,t._)`${P}(${a})`:(0,t._)`${P}.test(${a})`}}}};e.default=n})),Dz=G((e=>{Object.defineProperty(e,"__esModule",
{value:!0});let t=[qT().default];e.default=t})),Mz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.contentVocabulary=
e.metadataVocabulary=void 0,e.metadataVocabulary=["title","description","default","deprecated","readOnly","writeOnly","e\
xamples"],e.contentVocabulary=["contentMediaType","contentEncoding","contentSchema"]})),qz=G((e=>{Object.defineProperty(
e,"__esModule",{value:!0});let t=xz(),n=Oz(),i=Az(),r=Dz(),o=Mz(),a=[t.default,n.default,(0,i.default)(),r.default,o.metadataVocabulary,
o.contentVocabulary];e.default=a})),UT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.DiscrError=void 0;var t;
(function(n){n.Tag="tag",n.Mapping="mapping"})(t||(e.DiscrError=t={}))})),gy=G((e=>{Object.defineProperty(e,"__esModule",
{value:!0});let t=Se(),n=UT(),i=xd(),r=Uo(),o=Ee(),a={keyword:"discriminator",type:"object",schemaType:"object",error:{message:({
params:{discrError:s,tagName:c}})=>s===n.DiscrError.Tag?`tag "${c}" must be string`:`value of tag "${c}" must be in oneO\
f`,params:({params:{discrError:s,tag:c,tagName:u}})=>(0,t._)`{error: ${s}, tag: ${u}, tagValue: ${c}}`},code(s){let{gen:c,
data:u,schema:l,parentSchema:d,it:f}=s,{oneOf:g}=d;if(!f.opts.discriminator)throw new Error("discriminator: requires dis\
criminator option");let h=l.propertyName;if(typeof h!="string")throw new Error("discriminator: requires propertyName");if(l.
mapping)throw new Error("discriminator: mapping is not supported");if(!g)throw new Error("discriminator: requires oneOf \
keyword");let y=c.let("valid",!1),b=c.const("tag",(0,t._)`${u}${(0,t.getProperty)(h)}`);c.if((0,t._)`typeof ${b} == "string"`,
()=>v(),()=>s.error(!1,{discrError:n.DiscrError.Tag,tag:b,tagName:h})),s.ok(y);function v(){let P=S();c.if(!1);for(let j in P)
c.elseIf((0,t._)`${b} === ${j}`),c.assign(y,k(P[j]));c.else(),s.error(!1,{discrError:n.DiscrError.Mapping,tag:b,tagName:h}),
c.endIf()}function k(P){let j=c.name("valid"),I=s.subschema({keyword:"oneOf",schemaProp:P},j);return s.mergeEvaluated(I,
t.Name),j}function S(){var P;let j={},I=R(d),$=!0;for(let D=0;D<g.length;D++){let Z=g[D];if(Z?.$ref&&!(0,o.schemaHasRulesButRef)(
Z,f.self.RULES)){let re=Z.$ref;if(Z=i.resolveRef.call(f.self,f.schemaEnv.root,f.baseId,re),Z instanceof i.SchemaEnv&&(Z=
Z.schema),Z===void 0)throw new r.default(f.opts.uriResolver,f.baseId,re)}let Q=(P=Z?.properties)===null||P===void 0?void 0:
P[h];if(typeof Q!="object")throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "propertie\
s/${h}"`);$=$&&(I||R(Z)),C(Q,D)}if(!$)throw new Error(`discriminator: "${h}" must be required`);return j;function R({required:D}){
return Array.isArray(D)&&D.includes(h)}function C(D,Z){if(D.const)V(D.const,Z);else if(D.enum)for(let Q of D.enum)V(Q,Z);else
throw new Error(`discriminator: "properties/${h}" must have "const" or "enum"`)}function V(D,Z){if(typeof D!="string"||D in
j)throw new Error(`discriminator: "${h}" values must be unique strings`);j[D]=Z}}}};e.default=a})),LT=G(((e,t)=>{t.exports=
{$schema:"http://json-schema.org/draft-07/schema#",$id:"http://json-schema.org/draft-07/schema#",title:"Core schema meta\
-schema",definitions:{schemaArray:{type:"array",minItems:1,items:{$ref:"#"}},nonNegativeInteger:{type:"integer",minimum:0},
nonNegativeIntegerDefault0:{allOf:[{$ref:"#/definitions/nonNegativeInteger"},{default:0}]},simpleTypes:{enum:["array","b\
oolean","integer","null","number","object","string"]},stringArray:{type:"array",items:{type:"string"},uniqueItems:!0,default:[]}},
type:["object","boolean"],properties:{$id:{type:"string",format:"uri-reference"},$schema:{type:"string",format:"uri"},$ref:{
type:"string",format:"uri-reference"},$comment:{type:"string"},title:{type:"string"},description:{type:"string"},default:!0,
readOnly:{type:"boolean",default:!1},examples:{type:"array",items:!0},multipleOf:{type:"number",exclusiveMinimum:0},maximum:{
type:"number"},exclusiveMaximum:{type:"number"},minimum:{type:"number"},exclusiveMinimum:{type:"number"},maxLength:{$ref:"\
#/definitions/nonNegativeInteger"},minLength:{$ref:"#/definitions/nonNegativeIntegerDefault0"},pattern:{type:"string",format:"\
regex"},additionalItems:{$ref:"#"},items:{anyOf:[{$ref:"#"},{$ref:"#/definitions/schemaArray"}],default:!0},maxItems:{$ref:"\
#/definitions/nonNegativeInteger"},minItems:{$ref:"#/definitions/nonNegativeIntegerDefault0"},uniqueItems:{type:"boolean",
default:!1},contains:{$ref:"#"},maxProperties:{$ref:"#/definitions/nonNegativeInteger"},minProperties:{$ref:"#/definitio\
ns/nonNegativeIntegerDefault0"},required:{$ref:"#/definitions/stringArray"},additionalProperties:{$ref:"#"},definitions:{
type:"object",additionalProperties:{$ref:"#"},default:{}},properties:{type:"object",additionalProperties:{$ref:"#"},default:{}},
patternProperties:{type:"object",additionalProperties:{$ref:"#"},propertyNames:{format:"regex"},default:{}},dependencies:{
type:"object",additionalProperties:{anyOf:[{$ref:"#"},{$ref:"#/definitions/stringArray"}]}},propertyNames:{$ref:"#"},const:!0,
enum:{type:"array",items:!0,minItems:1,uniqueItems:!0},type:{anyOf:[{$ref:"#/definitions/simpleTypes"},{type:"array",items:{
$ref:"#/definitions/simpleTypes"},minItems:1,uniqueItems:!0}]},format:{type:"string"},contentMediaType:{type:"string"},contentEncoding:{
type:"string"},if:{$ref:"#"},then:{$ref:"#"},else:{$ref:"#"},allOf:{$ref:"#/definitions/schemaArray"},anyOf:{$ref:"#/def\
initions/schemaArray"},oneOf:{$ref:"#/definitions/schemaArray"},not:{$ref:"#"}},default:!0}})),Uz=G(((e,t)=>{Object.defineProperty(
e,"__esModule",{value:!0}),e.MissingRefError=e.ValidationError=e.CodeGen=e.Name=e.nil=e.stringify=e.str=e._=e.KeywordCxt=
e.Ajv=void 0;let n=my(),i=qz(),r=gy(),o=LT(),a=["/properties"],s="http://json-schema.org/draft-07/schema";var c=class extends n.
default{_addVocabularies(){super._addVocabularies(),i.default.forEach(g=>this.addVocabulary(g)),this.opts.discriminator&&
this.addKeyword(r.default)}_addDefaultMetaSchema(){if(super._addDefaultMetaSchema(),!this.opts.meta)return;let g=this.opts.
$data?this.$dataMetaSchema(o,a):o;this.addMetaSchema(g,s,!1),this.refs["http://json-schema.org/schema"]=s}defaultMeta(){
return this.opts.defaultMeta=super.defaultMeta()||(this.getSchema(s)?s:void 0)}};e.Ajv=c,t.exports=e=c,t.exports.Ajv=c,Object.
defineProperty(e,"__esModule",{value:!0}),e.default=c;var u=qo();Object.defineProperty(e,"KeywordCxt",{enumerable:!0,get:function(){
return u.KeywordCxt}});var l=Se();Object.defineProperty(e,"_",{enumerable:!0,get:function(){return l._}}),Object.defineProperty(
e,"str",{enumerable:!0,get:function(){return l.str}}),Object.defineProperty(e,"stringify",{enumerable:!0,get:function(){
return l.stringify}}),Object.defineProperty(e,"nil",{enumerable:!0,get:function(){return l.nil}}),Object.defineProperty(
e,"Name",{enumerable:!0,get:function(){return l.Name}}),Object.defineProperty(e,"CodeGen",{enumerable:!0,get:function(){
return l.CodeGen}});var d=Ga();Object.defineProperty(e,"ValidationError",{enumerable:!0,get:function(){return d.default}});
var f=Uo();Object.defineProperty(e,"MissingRefError",{enumerable:!0,get:function(){return f.default}})})),Lz=G((e=>{Object.
defineProperty(e,"__esModule",{value:!0}),e.dynamicAnchor=void 0;let t=Se(),n=Dt(),i=xd(),r=py(),o={keyword:"$dynamicAnc\
hor",schemaType:"string",code:c=>a(c,c.schema)};function a(c,u){let{gen:l,it:d}=c;d.schemaEnv.root.dynamicAnchors[u]=!0;
let f=(0,t._)`${n.default.dynamicAnchors}${(0,t.getProperty)(u)}`,g=d.errSchemaPath==="#"?d.validateName:s(c);l.if((0,t.
_)`!${f}`,()=>l.assign(f,g))}e.dynamicAnchor=a;function s(c){let{schemaEnv:u,schema:l,self:d}=c.it,{root:f,baseId:g,localRefs:h,
meta:y}=u.root,{schemaId:b}=d.opts,v=new i.SchemaEnv({schema:l,schemaId:b,root:f,baseId:g,localRefs:h,meta:y});return i.
compileSchema.call(d,v),(0,r.getValidate)(c,v)}e.default=o})),Vz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),
e.dynamicRef=void 0;let t=Se(),n=Dt(),i=py(),r={keyword:"$dynamicRef",schemaType:"string",code:a=>o(a,a.schema)};function o(a,s){
let{gen:c,keyword:u,it:l}=a;if(s[0]!=="#")throw new Error(`"${u}" only supports hash fragment reference`);let d=s.slice(
1);if(l.allErrors)f();else{let h=c.let("valid",!1);f(h),a.ok(h)}function f(h){if(l.schemaEnv.root.dynamicAnchors[d]){let y=c.
let("_v",(0,t._)`${n.default.dynamicAnchors}${(0,t.getProperty)(d)}`);c.if(y,g(y,h),g(l.validateName,h))}else g(l.validateName,
h)()}function g(h,y){return y?()=>c.block(()=>{(0,i.callRef)(a,h),c.let(y,!0)}):()=>(0,i.callRef)(a,h)}}e.dynamicRef=o,e.
default=r})),VT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Lz(),n=Ee(),i={keyword:"$recursiveAnchor",
schemaType:"boolean",code(r){r.schema?(0,t.dynamicAnchor)(r,""):(0,n.checkStrictMode)(r.it,"$recursiveAnchor: false is i\
gnored")}};e.default=i})),ZT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Vz(),n={keyword:"$recursiveRe\
f",schemaType:"string",code:i=>(0,t.dynamicRef)(i,i.schema)};e.default=n})),Zz=G((e=>{Object.defineProperty(e,"__esModul\
e",{value:!0});let t=Lz(),n=Vz(),i=VT(),r=ZT(),o=[t.default,n.default,i.default,r.default];e.default=o})),FT=G((e=>{Object.
defineProperty(e,"__esModule",{value:!0});let t=hy(),n={keyword:"dependentRequired",type:"object",schemaType:"object",error:t.
error,code:i=>(0,t.validatePropertyDeps)(i)};e.default=n})),JT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=hy(),
n={keyword:"dependentSchemas",type:"object",schemaType:"object",code:i=>(0,t.validateSchemaDeps)(i)};e.default=n})),HT=G(
(e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Ee(),n={keyword:["maxContains","minContains"],type:"array",schemaType:"\
number",code({keyword:i,parentSchema:r,it:o}){r.contains===void 0&&(0,t.checkStrictMode)(o,`"${i}" without "contains" is\
 ignored`)}};e.default=n})),Fz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=FT(),n=JT(),i=HT(),r=[t.default,
n.default,i.default];e.default=r})),BT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Se(),n=Ee(),i=Dt(),
r={keyword:"unevaluatedProperties",type:"object",schemaType:["boolean","object"],trackErrors:!0,error:{message:"must NOT\
 have unevaluated properties",params:({params:o})=>(0,t._)`{unevaluatedProperty: ${o.unevaluatedProperty}}`},code(o){let{
gen:a,schema:s,data:c,errsCount:u,it:l}=o;if(!u)throw new Error("ajv implementation error");let{allErrors:d,props:f}=l;f instanceof
t.Name?a.if((0,t._)`${f} !== true`,()=>a.forIn("key",c,b=>a.if(h(f,b),()=>g(b)))):f!==!0&&a.forIn("key",c,b=>f===void 0?
g(b):a.if(y(f,b),()=>g(b))),l.props=!0,o.ok((0,t._)`${u} === ${i.default.errors}`);function g(b){if(s===!1){o.setParams(
{unevaluatedProperty:b}),o.error(),d||a.break();return}if(!(0,n.alwaysValidSchema)(l,s)){let v=a.name("valid");o.subschema(
{keyword:"unevaluatedProperties",dataProp:b,dataPropType:n.Type.Str},v),d||a.if((0,t.not)(v),()=>a.break())}}function h(b,v){
return(0,t._)`!${b} || !${b}[${v}]`}function y(b,v){let k=[];for(let S in b)b[S]===!0&&k.push((0,t._)`${v} !== ${S}`);return(0,t.
and)(...k)}}};e.default=r})),KT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Se(),n=Ee(),i={keyword:"un\
evaluatedItems",type:"array",schemaType:["boolean","object"],error:{message:({params:{len:r}})=>(0,t.str)`must NOT have more than ${r} items`,
params:({params:{len:r}})=>(0,t._)`{limit: ${r}}`},code(r){let{gen:o,schema:a,data:s,it:c}=r,u=c.items||0;if(u===!0)return;
let l=o.const("len",(0,t._)`${s}.length`);if(a===!1)r.setParams({len:u}),r.fail((0,t._)`${l} > ${u}`);else if(typeof a==
"object"&&!(0,n.alwaysValidSchema)(c,a)){let f=o.var("valid",(0,t._)`${l} <= ${u}`);o.if((0,t.not)(f),()=>d(f,u)),r.ok(f)}
c.items=!0;function d(f,g){o.forRange("i",g,l,h=>{r.subschema({keyword:"unevaluatedItems",dataProp:h,dataPropType:n.Type.
Num},f),c.allErrors||o.if((0,t.not)(f),()=>o.break())})}}};e.default=i})),Jz=G((e=>{Object.defineProperty(e,"__esModule",
{value:!0});let t=BT(),n=KT(),i=[t.default,n.default];e.default=i})),GT=G(((e,t)=>{t.exports={$schema:"https://json-sche\
ma.org/draft/2019-09/schema",$id:"https://json-schema.org/draft/2019-09/schema",$vocabulary:{"https://json-schema.org/dr\
aft/2019-09/vocab/core":!0,"https://json-schema.org/draft/2019-09/vocab/applicator":!0,"https://json-schema.org/draft/20\
19-09/vocab/validation":!0,"https://json-schema.org/draft/2019-09/vocab/meta-data":!0,"https://json-schema.org/draft/201\
9-09/vocab/format":!1,"https://json-schema.org/draft/2019-09/vocab/content":!0},$recursiveAnchor:!0,title:"Core and Vali\
dation specifications meta-schema",allOf:[{$ref:"meta/core"},{$ref:"meta/applicator"},{$ref:"meta/validation"},{$ref:"me\
ta/meta-data"},{$ref:"meta/format"},{$ref:"meta/content"}],type:["object","boolean"],properties:{definitions:{$comment:"\
While no longer an official keyword as it is replaced by $defs, this keyword is retained in the meta-schema to prevent i\
ncompatible extensions as it remains in common use.",type:"object",additionalProperties:{$recursiveRef:"#"},default:{}},
dependencies:{$comment:'"dependencies" is no longer a keyword, but schema authors should avoid redefining it to facilita\
te a smooth transition to "dependentSchemas" and "dependentRequired"',type:"object",additionalProperties:{anyOf:[{$recursiveRef:"\
#"},{$ref:"meta/validation#/$defs/stringArray"}]}}}}})),WT=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/\
2019-09/schema",$id:"https://json-schema.org/draft/2019-09/meta/applicator",$vocabulary:{"https://json-schema.org/draft/\
2019-09/vocab/applicator":!0},$recursiveAnchor:!0,title:"Applicator vocabulary meta-schema",type:["object","boolean"],properties:{
additionalItems:{$recursiveRef:"#"},unevaluatedItems:{$recursiveRef:"#"},items:{anyOf:[{$recursiveRef:"#"},{$ref:"#/$def\
s/schemaArray"}]},contains:{$recursiveRef:"#"},additionalProperties:{$recursiveRef:"#"},unevaluatedProperties:{$recursiveRef:"\
#"},properties:{type:"object",additionalProperties:{$recursiveRef:"#"},default:{}},patternProperties:{type:"object",additionalProperties:{
$recursiveRef:"#"},propertyNames:{format:"regex"},default:{}},dependentSchemas:{type:"object",additionalProperties:{$recursiveRef:"\
#"}},propertyNames:{$recursiveRef:"#"},if:{$recursiveRef:"#"},then:{$recursiveRef:"#"},else:{$recursiveRef:"#"},allOf:{$ref:"\
#/$defs/schemaArray"},anyOf:{$ref:"#/$defs/schemaArray"},oneOf:{$ref:"#/$defs/schemaArray"},not:{$recursiveRef:"#"}},$defs:{
schemaArray:{type:"array",minItems:1,items:{$recursiveRef:"#"}}}}})),XT=G(((e,t)=>{t.exports={$schema:"https://json-sche\
ma.org/draft/2019-09/schema",$id:"https://json-schema.org/draft/2019-09/meta/content",$vocabulary:{"https://json-schema.\
org/draft/2019-09/vocab/content":!0},$recursiveAnchor:!0,title:"Content vocabulary meta-schema",type:["object","boolean"],
properties:{contentMediaType:{type:"string"},contentEncoding:{type:"string"},contentSchema:{$recursiveRef:"#"}}}})),YT=G(
((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2019-09/schema",$id:"https://json-schema.org/draft/2019-09/me\
ta/core",$vocabulary:{"https://json-schema.org/draft/2019-09/vocab/core":!0},$recursiveAnchor:!0,title:"Core vocabulary \
meta-schema",type:["object","boolean"],properties:{$id:{type:"string",format:"uri-reference",$comment:"Non-empty fragmen\
ts not allowed.",pattern:"^[^#]*#?$"},$schema:{type:"string",format:"uri"},$anchor:{type:"string",pattern:"^[A-Za-z][-A-\
Za-z0-9.:_]*$"},$ref:{type:"string",format:"uri-reference"},$recursiveRef:{type:"string",format:"uri-reference"},$recursiveAnchor:{
type:"boolean",default:!1},$vocabulary:{type:"object",propertyNames:{type:"string",format:"uri"},additionalProperties:{type:"\
boolean"}},$comment:{type:"string"},$defs:{type:"object",additionalProperties:{$recursiveRef:"#"},default:{}}}}})),QT=G(
((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2019-09/schema",$id:"https://json-schema.org/draft/2019-09/me\
ta/format",$vocabulary:{"https://json-schema.org/draft/2019-09/vocab/format":!0},$recursiveAnchor:!0,title:"Format vocab\
ulary meta-schema",type:["object","boolean"],properties:{format:{type:"string"}}}})),ex=G(((e,t)=>{t.exports={$schema:"h\
ttps://json-schema.org/draft/2019-09/schema",$id:"https://json-schema.org/draft/2019-09/meta/meta-data",$vocabulary:{"ht\
tps://json-schema.org/draft/2019-09/vocab/meta-data":!0},$recursiveAnchor:!0,title:"Meta-data vocabulary meta-schema",type:[
"object","boolean"],properties:{title:{type:"string"},description:{type:"string"},default:!0,deprecated:{type:"boolean",
default:!1},readOnly:{type:"boolean",default:!1},writeOnly:{type:"boolean",default:!1},examples:{type:"array",items:!0}}}})),
tx=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2019-09/schema",$id:"https://json-schema.org/draft/2019-\
09/meta/validation",$vocabulary:{"https://json-schema.org/draft/2019-09/vocab/validation":!0},$recursiveAnchor:!0,title:"\
Validation vocabulary meta-schema",type:["object","boolean"],properties:{multipleOf:{type:"number",exclusiveMinimum:0},maximum:{
type:"number"},exclusiveMaximum:{type:"number"},minimum:{type:"number"},exclusiveMinimum:{type:"number"},maxLength:{$ref:"\
#/$defs/nonNegativeInteger"},minLength:{$ref:"#/$defs/nonNegativeIntegerDefault0"},pattern:{type:"string",format:"regex"},
maxItems:{$ref:"#/$defs/nonNegativeInteger"},minItems:{$ref:"#/$defs/nonNegativeIntegerDefault0"},uniqueItems:{type:"boo\
lean",default:!1},maxContains:{$ref:"#/$defs/nonNegativeInteger"},minContains:{$ref:"#/$defs/nonNegativeInteger",default:1},
maxProperties:{$ref:"#/$defs/nonNegativeInteger"},minProperties:{$ref:"#/$defs/nonNegativeIntegerDefault0"},required:{$ref:"\
#/$defs/stringArray"},dependentRequired:{type:"object",additionalProperties:{$ref:"#/$defs/stringArray"}},const:!0,enum:{
type:"array",items:!0},type:{anyOf:[{$ref:"#/$defs/simpleTypes"},{type:"array",items:{$ref:"#/$defs/simpleTypes"},minItems:1,
uniqueItems:!0}]}},$defs:{nonNegativeInteger:{type:"integer",minimum:0},nonNegativeIntegerDefault0:{$ref:"#/$defs/nonNeg\
ativeInteger",default:0},simpleTypes:{enum:["array","boolean","integer","null","number","object","string"]},stringArray:{
type:"array",items:{type:"string"},uniqueItems:!0,default:[]}}}})),rx=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});
let t=GT(),n=WT(),i=XT(),r=YT(),o=QT(),a=ex(),s=tx(),c=["/properties"];function u(l){return[t,n,i,r,d(this,o),a,d(this,s)].
forEach(f=>this.addMetaSchema(f,void 0,!1)),this;function d(f,g){return l?f.$dataMetaSchema(g,c):g}}e.default=u})),nx=G(
((e,t)=>{Object.defineProperty(e,"__esModule",{value:!0}),e.MissingRefError=e.ValidationError=e.CodeGen=e.Name=e.nil=e.stringify=
e.str=e._=e.KeywordCxt=e.Ajv2019=void 0;let n=my(),i=qz(),r=Zz(),o=Fz(),a=Jz(),s=gy(),c=rx(),u="https://json-schema.org/\
draft/2019-09/schema";var l=class extends n.default{constructor(y={}){super({...y,dynamicRef:!0,next:!0,unevaluated:!0})}_addVocabularies(){
super._addVocabularies(),this.addVocabulary(r.default),i.default.forEach(y=>this.addVocabulary(y)),this.addVocabulary(o.
default),this.addVocabulary(a.default),this.opts.discriminator&&this.addKeyword(s.default)}_addDefaultMetaSchema(){super.
_addDefaultMetaSchema();let{$data:y,meta:b}=this.opts;b&&(c.default.call(this,y),this.refs["http://json-schema.org/schem\
a"]=u)}defaultMeta(){return this.opts.defaultMeta=super.defaultMeta()||(this.getSchema(u)?u:void 0)}};e.Ajv2019=l,t.exports=
e=l,t.exports.Ajv2019=l,Object.defineProperty(e,"__esModule",{value:!0}),e.default=l;var d=qo();Object.defineProperty(e,
"KeywordCxt",{enumerable:!0,get:function(){return d.KeywordCxt}});var f=Se();Object.defineProperty(e,"_",{enumerable:!0,
get:function(){return f._}}),Object.defineProperty(e,"str",{enumerable:!0,get:function(){return f.str}}),Object.defineProperty(
e,"stringify",{enumerable:!0,get:function(){return f.stringify}}),Object.defineProperty(e,"nil",{enumerable:!0,get:function(){
return f.nil}}),Object.defineProperty(e,"Name",{enumerable:!0,get:function(){return f.Name}}),Object.defineProperty(e,"C\
odeGen",{enumerable:!0,get:function(){return f.CodeGen}});var g=Ga();Object.defineProperty(e,"ValidationError",{enumerable:!0,
get:function(){return g.default}});var h=Uo();Object.defineProperty(e,"MissingRefError",{enumerable:!0,get:function(){return h.
default}})})),ox=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=xz(),n=Oz(),i=Az(),r=Zz(),o=Fz(),a=Jz(),s=Dz(),
c=Mz(),u=[r.default,t.default,n.default,(0,i.default)(!0),s.default,c.metadataVocabulary,c.contentVocabulary,o.default,a.
default];e.default=u})),ix=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"https://jso\
n-schema.org/draft/2020-12/schema",$vocabulary:{"https://json-schema.org/draft/2020-12/vocab/core":!0,"https://json-sche\
ma.org/draft/2020-12/vocab/applicator":!0,"https://json-schema.org/draft/2020-12/vocab/unevaluated":!0,"https://json-sch\
ema.org/draft/2020-12/vocab/validation":!0,"https://json-schema.org/draft/2020-12/vocab/meta-data":!0,"https://json-sche\
ma.org/draft/2020-12/vocab/format-annotation":!0,"https://json-schema.org/draft/2020-12/vocab/content":!0},$dynamicAnchor:"\
meta",title:"Core and Validation specifications meta-schema",allOf:[{$ref:"meta/core"},{$ref:"meta/applicator"},{$ref:"m\
eta/unevaluated"},{$ref:"meta/validation"},{$ref:"meta/meta-data"},{$ref:"meta/format-annotation"},{$ref:"meta/content"}],
type:["object","boolean"],$comment:"This meta-schema also defines keywords that have appeared in previous drafts in orde\
r to prevent incompatible extensions as they remain in common use.",properties:{definitions:{$comment:'"definitions" has\
 been replaced by "$defs".',type:"object",additionalProperties:{$dynamicRef:"#meta"},deprecated:!0,default:{}},dependencies:{
$comment:'"dependencies" has been split and replaced by "dependentSchemas" and "dependentRequired" in order to serve the\
ir differing semantics.',type:"object",additionalProperties:{anyOf:[{$dynamicRef:"#meta"},{$ref:"meta/validation#/$defs/\
stringArray"}]},deprecated:!0,default:{}},$recursiveAnchor:{$comment:'"$recursiveAnchor" has been replaced by "$dynamicA\
nchor".',$ref:"meta/core#/$defs/anchorString",deprecated:!0},$recursiveRef:{$comment:'"$recursiveRef" has been replaced \
by "$dynamicRef".',$ref:"meta/core#/$defs/uriReferenceString",deprecated:!0}}}})),ax=G(((e,t)=>{t.exports={$schema:"http\
s://json-schema.org/draft/2020-12/schema",$id:"https://json-schema.org/draft/2020-12/meta/applicator",$vocabulary:{"http\
s://json-schema.org/draft/2020-12/vocab/applicator":!0},$dynamicAnchor:"meta",title:"Applicator vocabulary meta-schema",
type:["object","boolean"],properties:{prefixItems:{$ref:"#/$defs/schemaArray"},items:{$dynamicRef:"#meta"},contains:{$dynamicRef:"\
#meta"},additionalProperties:{$dynamicRef:"#meta"},properties:{type:"object",additionalProperties:{$dynamicRef:"#meta"},
default:{}},patternProperties:{type:"object",additionalProperties:{$dynamicRef:"#meta"},propertyNames:{format:"regex"},default:{}},
dependentSchemas:{type:"object",additionalProperties:{$dynamicRef:"#meta"},default:{}},propertyNames:{$dynamicRef:"#meta"},
if:{$dynamicRef:"#meta"},then:{$dynamicRef:"#meta"},else:{$dynamicRef:"#meta"},allOf:{$ref:"#/$defs/schemaArray"},anyOf:{
$ref:"#/$defs/schemaArray"},oneOf:{$ref:"#/$defs/schemaArray"},not:{$dynamicRef:"#meta"}},$defs:{schemaArray:{type:"arra\
y",minItems:1,items:{$dynamicRef:"#meta"}}}}})),sx=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2020-12/\
schema",$id:"https://json-schema.org/draft/2020-12/meta/unevaluated",$vocabulary:{"https://json-schema.org/draft/2020-12\
/vocab/unevaluated":!0},$dynamicAnchor:"meta",title:"Unevaluated applicator vocabulary meta-schema",type:["object","bool\
ean"],properties:{unevaluatedItems:{$dynamicRef:"#meta"},unevaluatedProperties:{$dynamicRef:"#meta"}}}})),cx=G(((e,t)=>{
t.exports={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"https://json-schema.org/draft/2020-12/meta/conten\
t",$vocabulary:{"https://json-schema.org/draft/2020-12/vocab/content":!0},$dynamicAnchor:"meta",title:"Content vocabular\
y meta-schema",type:["object","boolean"],properties:{contentEncoding:{type:"string"},contentMediaType:{type:"string"},contentSchema:{
$dynamicRef:"#meta"}}}})),ux=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"https://j\
son-schema.org/draft/2020-12/meta/core",$vocabulary:{"https://json-schema.org/draft/2020-12/vocab/core":!0},$dynamicAnchor:"\
meta",title:"Core vocabulary meta-schema",type:["object","boolean"],properties:{$id:{$ref:"#/$defs/uriReferenceString",$comment:"\
Non-empty fragments not allowed.",pattern:"^[^#]*#?$"},$schema:{$ref:"#/$defs/uriString"},$ref:{$ref:"#/$defs/uriReferen\
ceString"},$anchor:{$ref:"#/$defs/anchorString"},$dynamicRef:{$ref:"#/$defs/uriReferenceString"},$dynamicAnchor:{$ref:"#\
/$defs/anchorString"},$vocabulary:{type:"object",propertyNames:{$ref:"#/$defs/uriString"},additionalProperties:{type:"bo\
olean"}},$comment:{type:"string"},$defs:{type:"object",additionalProperties:{$dynamicRef:"#meta"}}},$defs:{anchorString:{
type:"string",pattern:"^[A-Za-z_][-A-Za-z0-9._]*$"},uriString:{type:"string",format:"uri"},uriReferenceString:{type:"str\
ing",format:"uri-reference"}}}})),lx=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"h\
ttps://json-schema.org/draft/2020-12/meta/format-annotation",$vocabulary:{"https://json-schema.org/draft/2020-12/vocab/f\
ormat-annotation":!0},$dynamicAnchor:"meta",title:"Format vocabulary meta-schema for annotation results",type:["object",
"boolean"],properties:{format:{type:"string"}}}})),dx=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2020-\
12/schema",$id:"https://json-schema.org/draft/2020-12/meta/meta-data",$vocabulary:{"https://json-schema.org/draft/2020-1\
2/vocab/meta-data":!0},$dynamicAnchor:"meta",title:"Meta-data vocabulary meta-schema",type:["object","boolean"],properties:{
title:{type:"string"},description:{type:"string"},default:!0,deprecated:{type:"boolean",default:!1},readOnly:{type:"bool\
ean",default:!1},writeOnly:{type:"boolean",default:!1},examples:{type:"array",items:!0}}}})),mx=G(((e,t)=>{t.exports={$schema:"\
https://json-schema.org/draft/2020-12/schema",$id:"https://json-schema.org/draft/2020-12/meta/validation",$vocabulary:{"\
https://json-schema.org/draft/2020-12/vocab/validation":!0},$dynamicAnchor:"meta",title:"Validation vocabulary meta-sche\
ma",type:["object","boolean"],properties:{type:{anyOf:[{$ref:"#/$defs/simpleTypes"},{type:"array",items:{$ref:"#/$defs/s\
impleTypes"},minItems:1,uniqueItems:!0}]},const:!0,enum:{type:"array",items:!0},multipleOf:{type:"number",exclusiveMinimum:0},
maximum:{type:"number"},exclusiveMaximum:{type:"number"},minimum:{type:"number"},exclusiveMinimum:{type:"number"},maxLength:{
$ref:"#/$defs/nonNegativeInteger"},minLength:{$ref:"#/$defs/nonNegativeIntegerDefault0"},pattern:{type:"string",format:"\
regex"},maxItems:{$ref:"#/$defs/nonNegativeInteger"},minItems:{$ref:"#/$defs/nonNegativeIntegerDefault0"},uniqueItems:{type:"\
boolean",default:!1},maxContains:{$ref:"#/$defs/nonNegativeInteger"},minContains:{$ref:"#/$defs/nonNegativeInteger",default:1},
maxProperties:{$ref:"#/$defs/nonNegativeInteger"},minProperties:{$ref:"#/$defs/nonNegativeIntegerDefault0"},required:{$ref:"\
#/$defs/stringArray"},dependentRequired:{type:"object",additionalProperties:{$ref:"#/$defs/stringArray"}}},$defs:{nonNegativeInteger:{
type:"integer",minimum:0},nonNegativeIntegerDefault0:{$ref:"#/$defs/nonNegativeInteger",default:0},simpleTypes:{enum:["a\
rray","boolean","integer","null","number","object","string"]},stringArray:{type:"array",items:{type:"string"},uniqueItems:!0,
default:[]}}}})),px=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=ix(),n=ax(),i=sx(),r=cx(),o=ux(),a=lx(),
s=dx(),c=mx(),u=["/properties"];function l(d){return[t,n,i,r,o,f(this,a),s,f(this,c)].forEach(g=>this.addMetaSchema(g,void 0,
!1)),this;function f(g,h){return d?g.$dataMetaSchema(h,u):h}}e.default=l})),fx=G(((e,t)=>{Object.defineProperty(e,"__esM\
odule",{value:!0}),e.MissingRefError=e.ValidationError=e.CodeGen=e.Name=e.nil=e.stringify=e.str=e._=e.KeywordCxt=e.Ajv2020=
void 0;let n=my(),i=ox(),r=gy(),o=px(),a="https://json-schema.org/draft/2020-12/schema";var s=class extends n.default{constructor(f={}){
super({...f,dynamicRef:!0,next:!0,unevaluated:!0})}_addVocabularies(){super._addVocabularies(),i.default.forEach(f=>this.
addVocabulary(f)),this.opts.discriminator&&this.addKeyword(r.default)}_addDefaultMetaSchema(){super._addDefaultMetaSchema();
let{$data:f,meta:g}=this.opts;g&&(o.default.call(this,f),this.refs["http://json-schema.org/schema"]=a)}defaultMeta(){return this.
opts.defaultMeta=super.defaultMeta()||(this.getSchema(a)?a:void 0)}};e.Ajv2020=s,t.exports=e=s,t.exports.Ajv2020=s,Object.
defineProperty(e,"__esModule",{value:!0}),e.default=s;var c=qo();Object.defineProperty(e,"KeywordCxt",{enumerable:!0,get:function(){
return c.KeywordCxt}});var u=Se();Object.defineProperty(e,"_",{enumerable:!0,get:function(){return u._}}),Object.defineProperty(
e,"str",{enumerable:!0,get:function(){return u.str}}),Object.defineProperty(e,"stringify",{enumerable:!0,get:function(){
return u.stringify}}),Object.defineProperty(e,"nil",{enumerable:!0,get:function(){return u.nil}}),Object.defineProperty(
e,"Name",{enumerable:!0,get:function(){return u.Name}}),Object.defineProperty(e,"CodeGen",{enumerable:!0,get:function(){
return u.CodeGen}});var l=Ga();Object.defineProperty(e,"ValidationError",{enumerable:!0,get:function(){return l.default}});
var d=Uo();Object.defineProperty(e,"MissingRefError",{enumerable:!0,get:function(){return d.default}})})),hx=G((e=>{Object.
defineProperty(e,"__esModule",{value:!0}),e.formatNames=e.fastFormats=e.fullFormats=void 0;function t(D,Z){return{validate:D,
compare:Z}}e.fullFormats={date:t(o,a),time:t(c(!0),u),"date-time":t(f(!0),g),"iso-time":t(c(),l),"iso-date-time":t(f(),h),
duration:/^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,uri:v,"uri-reference":/^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
"uri-template":/^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
url:/^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
email:/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
hostname:/^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,ipv4:/^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
ipv6:/^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
regex:V,uuid:/^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,"json-pointer":/^(?:\/(?:[^~/]|~0|~1)*)*$/,"\
json-pointer-uri-fragment":/^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,"relative-json-pointer":/^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
byte:S,int32:{type:"number",validate:I},int64:{type:"number",validate:$},float:{type:"number",validate:R},double:{type:"\
number",validate:R},password:!0,binary:!0},e.fastFormats={...e.fullFormats,date:t(/^\d\d\d\d-[0-1]\d-[0-3]\d$/,a),time:t(
/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i,u),"date-time":t(/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i,
g),"iso-time":t(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i,l),"iso-date-time":t(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i,
h),uri:/^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,"uri-reference":/^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
email:/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i},
e.formatNames=Object.keys(e.fullFormats);function n(D){return D%4===0&&(D%100!==0||D%400===0)}let i=/^(\d\d\d\d)-(\d\d)-(\d\d)$/,
r=[0,31,28,31,30,31,30,31,31,30,31,30,31];function o(D){let Z=i.exec(D);if(!Z)return!1;let Q=+Z[1],re=+Z[2],he=+Z[3];return re>=
1&&re<=12&&he>=1&&he<=(re===2&&n(Q)?29:r[re])}function a(D,Z){if(D&&Z)return D>Z?1:D<Z?-1:0}let s=/^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
function c(D){return function(Q){let re=s.exec(Q);if(!re)return!1;let he=+re[1],Re=+re[2],Te=+re[3],Me=re[4],be=re[5]===
"-"?-1:1,O=+(re[6]||0),U=+(re[7]||0);if(O>23||U>59||D&&!Me)return!1;if(he<=23&&Re<=59&&Te<60)return!0;let z=Re-U*be,p=he-
O*be-(z<0?1:0);return(p===23||p===-1)&&(z===59||z===-1)&&Te<61}}function u(D,Z){if(!(D&&Z))return;let Q=new Date("2020-0\
1-01T"+D).valueOf(),re=new Date("2020-01-01T"+Z).valueOf();if(Q&&re)return Q-re}function l(D,Z){if(!(D&&Z))return;let Q=s.
exec(D),re=s.exec(Z);if(Q&&re)return D=Q[1]+Q[2]+Q[3],Z=re[1]+re[2]+re[3],D>Z?1:D<Z?-1:0}let d=/t|\s/i;function f(D){let Z=c(
D);return function(re){let he=re.split(d);return he.length===2&&o(he[0])&&Z(he[1])}}function g(D,Z){if(!(D&&Z))return;let Q=new Date(
D).valueOf(),re=new Date(Z).valueOf();if(Q&&re)return Q-re}function h(D,Z){if(!(D&&Z))return;let[Q,re]=D.split(d),[he,Re]=Z.
split(d),Te=a(Q,he);if(Te!==void 0)return Te||u(re,Re)}let y=/\/|:/,b=/^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
function v(D){return y.test(D)&&b.test(D)}let k=/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;function S(D){
return k.lastIndex=0,k.test(D)}let P=-(2**31),j=2**31-1;function I(D){return Number.isInteger(D)&&D<=j&&D>=P}function $(D){
return Number.isInteger(D)}function R(){return!0}let C=/[^\\]\\Z/;function V(D){if(C.test(D))return!1;try{return new RegExp(
D),!0}catch{return!1}}})),gx=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.formatLimitDefinition=void 0;let t=Uz(),
n=Se(),i=n.operators,r={formatMaximum:{okStr:"<=",ok:i.LTE,fail:i.GT},formatMinimum:{okStr:">=",ok:i.GTE,fail:i.LT},formatExclusiveMaximum:{
okStr:"<",ok:i.LT,fail:i.GTE},formatExclusiveMinimum:{okStr:">",ok:i.GT,fail:i.LTE}},o={message:({keyword:s,schemaCode:c})=>(0,n.
str)`should be ${r[s].okStr} ${c}`,params:({keyword:s,schemaCode:c})=>(0,n._)`{comparison: ${r[s].okStr}, limit: ${c}}`};
e.formatLimitDefinition={keyword:Object.keys(r),type:"string",schemaType:"string",$data:!0,error:o,code(s){let{gen:c,data:u,
schemaCode:l,keyword:d,it:f}=s,{opts:g,self:h}=f;if(!g.validateFormats)return;let y=new t.KeywordCxt(f,h.RULES.all.format.
definition,"format");y.$data?b():v();function b(){let S=c.scopeValue("formats",{ref:h.formats,code:g.code.formats}),P=c.
const("fmt",(0,n._)`${S}[${y.schemaCode}]`);s.fail$data((0,n.or)((0,n._)`typeof ${P} != "object"`,(0,n._)`${P} instanceof RegExp`,
(0,n._)`typeof ${P}.compare != "function"`,k(P)))}function v(){let S=y.schema,P=h.formats[S];if(!P||P===!0)return;if(typeof P!=
"object"||P instanceof RegExp||typeof P.compare!="function")throw new Error(`"${d}": format "${S}" does not define "comp\
are" function`);let j=c.scopeValue("formats",{key:S,ref:P,code:g.code.formats?(0,n._)`${g.code.formats}${(0,n.getProperty)(
S)}`:void 0});s.fail$data(k(j))}function k(S){return(0,n._)`${S}.compare(${u}, ${l}) ${r[d].fail} 0`}},dependencies:["fo\
rmat"]};let a=s=>(s.addKeyword(e.formatLimitDefinition),s);e.default=a})),vx=G(((e,t)=>{Object.defineProperty(e,"__esMod\
ule",{value:!0});let n=hx(),i=gx(),r=Se(),o=new r.Name("fullFormats"),a=new r.Name("fastFormats"),s=(u,l={keywords:!0})=>{
if(Array.isArray(l))return c(u,l,n.fullFormats,o),u;let[d,f]=l.mode==="fast"?[n.fastFormats,a]:[n.fullFormats,o];return c(
u,l.formats||n.formatNames,d,f),l.keywords&&(0,i.default)(u),u};s.get=(u,l="full")=>{let d=(l==="fast"?n.fastFormats:n.fullFormats)[u];
if(!d)throw new Error(`Unknown format "${u}"`);return d};function c(u,l,d,f){var g,h;(g=(h=u.opts.code).formats)!==null&&
g!==void 0||(h.formats=(0,r._)`require("ajv-formats/dist/formats").${f}`);for(let y of l)u.addFormat(y,d[y])}t.exports=e=
s,Object.defineProperty(e,"__esModule",{value:!0}),e.default=s})),Hz=Uz(),yx=nx(),_x=fx(),bx=hs(vx(),1),$x=bx.default;function dy(e){
let t=new e({strict:!1,validateFormats:!0,validateSchema:!1,allErrors:!0});return $x(t),t}var Od=class{_ajv;_ajvDraft7;_ajv2019;_userAjv;constructor(e){
this._userAjv=e!==void 0,this._ajv=e}get ajv(){return this._ajv??=dy(_x.Ajv2020)}_engineFor(e){if(this._userAjv)return this.
ajv;let t=xy(e,"pass a pre-configured Ajv instance to AjvJsonSchemaValidator(ajv) to validate other dialects.");return t===
"2020-12"?this.ajv:t==="2019-09"?this._ajv2019??=dy(yx.Ajv2019):this._ajvDraft7??=dy(Hz.Ajv)}getValidator(e){let t=this.
_engineFor(e),n="$id"in e&&typeof e.$id=="string"?t.getSchema(e.$id)??t.compile(e):t.compile(e);return i=>n(i)?{valid:!0,
data:i,errorMessage:void 0}:{valid:!1,data:void 0,errorMessage:t.errorsText(n.errors)}}},$A=Hz.Ajv;var jd=Dw(require("node:process"),1);var ew=Symbol.for("mcp.completable");function yy(e){return!!e&&typeof e=="object"&&ew in e}function wx(e){return e[ew]?.complete}var _y=15e3,kx=2**31-1;function by(e,t){
if(!Number.isFinite(e)||e<1)return;let n=setInterval(t,Math.min(e,kx));return n.unref?.(),n}var tw,rw=class{static{tw=e=>e.
_classification}onclose;onerror;onmessage;_classification;_responseMode;_started=!1;_used=!1;_closed=!1;_terminalDelivered=!1;_dispatchWindowOpen=!1;_requestId;_deferredResponse;_sse;_abortCleanup;_keepAliveMs;constructor(e){
this._classification=e.classification,this._responseMode=e.responseMode??"auto",this._keepAliveMs=e.keepAliveMs??_y}async start(){
if(this._started)throw new Error("PerRequestHTTPServerTransport is already started");this._started=!0}async handleMessage(e,t){
if(this._used)throw new Error("PerRequestHTTPServerTransport serves exactly one exchange; construct a new transport per \
request");if(!this._started||this.onmessage===void 0)throw new Error("PerRequestHTTPServerTransport is not connected: co\
nnect a server to this transport before handling a message");if(this._closed)throw new Error("PerRequestHTTPServerTransp\
ort is closed");this._used=!0;let n=t?.request?.signal;if(n?.aborted)throw await this.close(),new ye(ze.ConnectionClosed,
"The request was aborted before it could be handled");let i={classification:this._classification,...t?.request!==void 0&&
{request:t.request},...t?.authInfo!==void 0&&{authInfo:t.authInfo}};if(bt(e)){this._requestId=e.id;let r,o,a=new Promise(
(s,c)=>{r=s,o=c});if(this._deferredResponse={promise:a,resolve:r,reject:o,settled:!1},n!==void 0){let s=()=>{this.close()};
n.addEventListener("abort",s,{once:!0}),this._abortCleanup=()=>n.removeEventListener("abort",s)}this._dispatchWindowOpen=
!0;try{this.onmessage(e,i)}finally{this._dispatchWindowOpen=!1}return this._responseMode==="sse"&&!this._closed&&!this._deferredResponse.
settled&&this.upgradeToSse(),a}return this.onmessage(e,i),new Response(null,{status:202})}async send(e,t){if(this._closed)
return;let n=_n(e)||$n(e),i=n?e.id:t?.relatedRequestId;if(this._requestId===void 0||i===void 0||i!==this._requestId){n&&
this.onerror?.(new Error(`Received a response for an unknown request id: ${String(e.id)}`));return}if(n){if(this._terminalDelivered)
return;this._terminalDelivered=!0;let r=$n(e)?e.error.code:void 0,o=r!==void 0&&(this._dispatchWindowOpen||r===te.MissingRequiredClientCapability)?
mz[r]:void 0;if(o!==void 0&&this._sse===void 0){this.settleResponse(Response.json(e,{status:o,headers:{"Content-Type":"a\
pplication/json"}})),queueMicrotask(()=>{this.close()});return}if(this._sse!==void 0||this._responseMode==="sse"){this._sse===
void 0&&this.upgradeToSse(),this.writeMessageFrame(e),this.finalizeStream();return}this.settleResponse(Response.json(e,{
status:200,headers:{"Content-Type":"application/json"}})),queueMicrotask(()=>{this.close()});return}this._responseMode!==
"json"&&(this._sse===void 0&&this.upgradeToSse(),this.writeMessageFrame(e))}writeCommentFrame(e){if(this._closed||this._sse===
void 0||this._sse.closed)return;let t=e.split(`
`).map(n=>`: ${n}`).join(`
`);this.writeFrame(`${t}

`)}async close(){if(!this._closed){if(this._closed=!0,this._abortCleanup?.(),this._abortCleanup=void 0,this._sse?.keepAliveTimer!==
void 0&&clearInterval(this._sse.keepAliveTimer),this._sse!==void 0&&!this._sse.closed){this._sse.closed=!0;try{this._sse.
controller.close()}catch{}}this._deferredResponse!==void 0&&!this._deferredResponse.settled&&(this._deferredResponse.settled=
!0,this._deferredResponse.reject(new ye(ze.ConnectionClosed,"Connection closed before a response was produced"))),this.onclose?.()}}settleResponse(e){
this._deferredResponse===void 0||this._deferredResponse.settled||(this._deferredResponse.settled=!0,this._deferredResponse.
resolve(e))}upgradeToSse(){let e,t=new ReadableStream({start:n=>{e=n},cancel:()=>{this.close()}});this._sse={controller:e,
encoder:new TextEncoder,closed:!1},this._sse.keepAliveTimer=by(this._keepAliveMs,()=>this.writeCommentFrame("keepalive")),
this.settleResponse(new Response(t,{status:200,headers:{"Content-Type":"text/event-stream","Cache-Control":"no-cache, no\
-transform",Connection:"keep-alive","X-Accel-Buffering":"no"}}))}finalizeStream(){if(this._sse?.keepAliveTimer!==void 0&&
clearInterval(this._sse.keepAliveTimer),this._sse!==void 0&&!this._sse.closed){this._sse.closed=!0;try{this._sse.controller.
close()}catch{}}queueMicrotask(()=>{this.close()})}writeMessageFrame(e){this.writeFrame(`event: message
data: ${JSON.stringify(e)}

`)}writeFrame(e){if(!(this._sse===void 0||this._sse.closed))try{this._sse.controller.enqueue(this._sse.encoder.encode(e))}catch(t){
this.onerror?.(new Error(`Failed to write to the response stream: ${t}`))}}};function Ix(e){return e instanceof rw?tw(e):
void 0}function Rx(e){return typeof e=="object"&&e!==null&&"setScopeChallengeResolver"in e&&typeof e.setScopeChallengeResolver==
"function"}var Px=8,Ex=6e5;function Tx(e){if(e?.maxRounds!==void 0&&(!Number.isInteger(e.maxRounds)||e.maxRounds<1))throw new RangeError(
`inputRequired.maxRounds must be a positive integer (got ${e.maxRounds})`);if(e?.roundTimeoutMs!==void 0&&(!Number.isFinite(
e.roundTimeoutMs)||e.roundTimeoutMs<=0))throw new RangeError(`inputRequired.roundTimeoutMs must be a positive number (go\
t ${e.roundTimeoutMs})`);return{maxRounds:e?.maxRounds??Px,roundTimeoutMs:e?.roundTimeoutMs??Ex,legacyShim:e?.legacyShim??
!0}}function nw(e,t,n){if(n===null||typeof n!="object"||typeof n.method!="string")throw new de(te.InternalError,`Handler\
 for ${e} returned an invalid input request '${t}': each inputRequests entry must be an embedded elicitation/create, sam\
pling/createMessage, or roots/list request`);let i=n,r=BS(i);if(r===void 0)throw new de(te.InternalError,`Handler for ${e}\
 returned an input request '${t}' of kind '${i.method}', which is not an embedded request the 2026-07-28 revision define\
s`);return{embedded:i,required:r}}function xx(){let e=globalThis.crypto;if(e?.randomUUID!==void 0)return e.randomUUID();
let t=new Uint8Array(16);e.getRandomValues(t),t[6]=t[6]&15|64,t[8]=t[8]&63|128;let n=[...t].map(i=>i.toString(16).padStart(
2,"0")).join("");return`${n.slice(0,8)}-${n.slice(8,12)}-${n.slice(12,16)}-${n.slice(16,20)}-${n.slice(20)}`}function vy(e,t){
if(e==="tools/call")return{content:[{type:"text",text:t}],isError:!0};throw new de(te.InternalError,t)}var Ox=class{constructor(e){
this._host=e}async fulfill(e,t,n,i,r){let{maxRounds:o,roundTimeoutMs:a}=this._host,s=i.mcpReq.signal,c=r,u=0;for(;;){if(u+=
1,u>o)return vy(e,gz(e,o));let l=c.inputRequests,d=l!=null&&Object.keys(l).length>0,f=typeof c.requestState=="string"?c.
requestState:void 0;if(!d&&f===void 0)throw new de(te.InternalError,`Handler for ${e} returned an input-required result \
with neither inputRequests nor requestState (every InputRequiredResult must include at least one of the two)`);let g;if(d){
let b=this._host.resolvedClientCapabilities(i),v=[];for(let[S,P]of Object.entries(l)){let{embedded:j,required:I}=nw(e,S,
P);if(j.method!=="roots/list"&&j.params===void 0)throw new de(te.InternalError,`Handler for ${e} returned an input reque\
st '${S}' of kind '${j.method}' without params`);if(gd(I,b)!==void 0)return vy(e,`Cannot request input '${S}' (${j.method}\
): the client on this 2025-era connection did not declare the required capability${b===void 0?" (no client capabilities \
are available on this connection \u2014 per-request legacy serving cannot receive server-to-client requests)":""}`);v.push(
[S,j])}let k=yz(s);try{let S={relatedRequestId:i.mcpReq.id,timeout:a,resetTimeoutOnProgress:!0,onprogress:()=>{},signal:k.
signal},P=await Promise.all(v.map(async([j,I])=>{try{return[j,await this._dispatchLeg(I,S)]}catch($){throw k.abort($),$}}));
g=Object.fromEntries(P)}catch(S){if(s.aborted)throw S;return vy(e,`Fulfilling input required by '${e}' failed: ${S instanceof
Error?S.message:String(S)}`)}finally{k.dispose()}}else await vz(hz,s);let h={...i,mcpReq:{...i.mcpReq,inputResponses:g,droppedInputResponseKeys:void 0,
requestState:Ka(f)}};if(f!==void 0){let b=await this._host.verifyRequestState(f,h,e);b!==void 0&&(h=oy(h,b))}let y=await t(
n,h);if(!sr(y))return y;c=y}}async _dispatchLeg(e,t){switch(e.method){case"elicitation/create":{let n=e.params;return n.
mode==="url"&&n.elicitationId===void 0&&(n={...n,elicitationId:xx()}),await this._host.sendElicitation(n,t)}case"samplin\
g/createMessage":return await this._host.sendSampling(e.params,t);case"roots/list":return await this._host.listRoots(e.params,
t)}}},jx=new Set(["tools/call","prompts/get","resources/read"]),Nx,ow,iw;function $y(e,t){ow(e,t)}function Sy(e){return iw(e)}var aw=class extends ay{_clientCapabilities;_clientVersion;static{Nx=
(e,t)=>{t.clientCapabilities!==void 0&&(e._clientCapabilities=t.clientCapabilities),t.clientInfo!==void 0&&(e._clientVersion=
t.clientInfo)},ow=(e,t)=>{let n=t.filter(i=>!e._supportedProtocolVersions.includes(i));n.length>0&&(e._supportedProtocolVersions=
[...e._supportedProtocolVersions,...n]),e.setRequestHandler("server/discover",()=>e._ondiscover())},iw=e=>e._serverInfo}_capabilities;_instructions;_jsonSchemaValidator;_cacheHints;_requestStateVerify;_inputRequiredServing;_legacyShim;_boundFromTransport=!1;_legacyInputRequiredShim(){
return this._legacyShim??=new Ox({maxRounds:this._inputRequiredServing.maxRounds,roundTimeoutMs:this._inputRequiredServing.
roundTimeoutMs,resolvedClientCapabilities:e=>this._inputRequestCapabilityView(e),verifyRequestState:(e,t,n)=>this._verifyRequestState(
e,t,n),sendElicitation:(e,t)=>this._sendElicitationLeg(e,t,{validateAcceptedContent:!1}),sendSampling:(e,t)=>this.createMessage(
e,t),listRoots:(e,t)=>this.listRoots(e,t)})}oninitialized;constructor(e,t){if(super(t),this._serverInfo=e,this._capabilities=
t?.capabilities?{...t.capabilities}:{},this._instructions=t?.instructions,this._jsonSchemaValidator=t?.jsonSchemaValidator??
new Od,this._requestStateVerify=t?.requestState?.verify,this._inputRequiredServing=Tx(t?.inputRequired),t?.cacheHints!==
void 0){for(let[n,i]of Object.entries(t.cacheHints))i!==void 0&&Gv(i,`cacheHints['${n}']`);this._cacheHints=t.cacheHints}
this.setRequestHandler("initialize",n=>this._oninitialize(n)),this.setNotificationHandler("notifications/initialized",()=>this.
oninitialized?.()),vd(this._supportedProtocolVersions).length>0&&this.setRequestHandler("server/discover",()=>this._ondiscover()),
this._capabilities.logging&&this._registerLoggingHandler()}async connect(e){if(this.transport!==void 0)throw new ye(ze.AlreadyConnected,
"Use a separate Server instance per connection: this instance is already connected to a transport. To connect it to a ne\
w transport, call close() first.");this._boundFromTransport&&(this._boundFromTransport=!1,this._negotiatedProtocolVersion=
void 0);let t=Ix(e)?.revision;t!==void 0&&!this._servedModernEra()&&Ht.includes(t)&&vd(this._supportedProtocolVersions).
includes(t)&&(this._negotiatedProtocolVersion=t,this._boundFromTransport=!0),await super.connect(e)}_registerLoggingHandler(){
this.setRequestHandler("logging/setLevel",async(e,t)=>{let n=t.sessionId||t.http?.req?.headers.get("mcp-session-id")||void 0,
{level:i}=e.params,r=wd(Cr,i);return r.success&&this._loggingLevels.set(n,r.data),{}})}buildContext(e,t){let n=e.http||t?.
request||t?.closeSSEStream||t?.closeStandaloneSSEStream;return{...e,mcpReq:{...e.mcpReq,log:(i,r,o)=>{if(!this._capabilities.
logging)return Promise.resolve();let a;if(this._servedModernEra()){if(a=e.mcpReq.envelope?.[Er],a===void 0)return Promise.
resolve()}else a=this._loggingLevels.get(e.sessionId)??this._loggingLevels.get(void 0);return a!==void 0&&this.LOG_LEVEL_SEVERITY.
get(i)<this.LOG_LEVEL_SEVERITY.get(a)?Promise.resolve():e.mcpReq.notify({method:"notifications/message",params:{level:i,
data:r,logger:o}})},elicitInput:(i,r)=>this.elicitInput(i,r),requestSampling:(i,r)=>this.createMessage(i,r)},http:n?{...e.
http,req:t?.request,closeSSE:t?.closeSSEStream,closeStandaloneSSE:t?.closeStandaloneSSEStream}:void 0}}_loggingLevels=new Map;LOG_LEVEL_SEVERITY=new Map(
Cr.options.map((e,t)=>[e,t]));isMessageIgnored=(e,t)=>{let n=this._loggingLevels.get(t);return n?this.LOG_LEVEL_SEVERITY.
get(e)<this.LOG_LEVEL_SEVERITY.get(n):!1};registerCapabilities(e){if(this.transport)throw new ye(ze.AlreadyConnected,"Ca\
nnot register capabilities after connecting to transport");let t=!!this._capabilities.logging;this._capabilities=sy(this.
_capabilities,e),!t&&this._capabilities.logging&&this._registerLoggingHandler()}_wrapHandler(e,t){if(e!=="tools/call"){let n=this.
_cacheHints?.[e],i=jx.has(e);return n===void 0&&!i?async(r,o)=>{let a=await t(r,o);if(sr(a))throw new de(te.InternalError,
`Handler for ${e} returned an input-required result, but only tools/call, prompts/get and resources/read support input_r\
equired (protocol revision 2026-07-28)`);return a}:async(r,o)=>{let a=i?await this._invokeInputRequiredCapableHandler(e,
t,r,o):await t(r,o);if(sr(a)){if(!i)throw new de(te.InternalError,`Handler for ${e} returned an input-required result, b\
ut only tools/call, prompts/get and resources/read support input_required (protocol revision 2026-07-28)`);return a}return n===
void 0?a:yd(a,n)}}return async(n,i)=>{let r=ar(this._negotiatedProtocolVersion),o=r.validateRequest("tools/call",n);if(!o.
ok)throw new de(o.reason==="not-in-era"?te.InternalError:te.InvalidParams,o.reason==="not-in-era"?"No wire schema for to\
ols/call in the resolved era":`Invalid tools/call request: ${o.message}`);let a=await this._invokeInputRequiredCapableHandler(
"tools/call",t,n,i);if(sr(a))return a;let s=Fv(a),c=r.validateResult("tools/call",s);if(!c.ok)throw new de(c.reason==="n\
ot-in-era"?te.InternalError:te.InvalidParams,c.reason==="not-in-era"?"No wire schema for tools/call in the resolved era":
`Invalid tools/call result: ${c.message}`);return c.value}}_servedModernEra(){return this._negotiatedProtocolVersion!==void 0&&
Do(this._negotiatedProtocolVersion)}async _invokeInputRequiredCapableHandler(e,t,n,i){let r=this._servedModernEra(),o=i.
mcpReq.requestState();if(o!==void 0&&typeof o!="string")throw new de(te.InvalidParams,"Invalid or expired requestState",
{reason:"invalid_request_state"});let a=i;if(typeof o=="string"){let d=await this._verifyRequestState(o,i,e);d!==void 0&&
(a=oy(i,d))}let s;try{s=await t(n,a)}catch(d){throw d instanceof de&&d.code===te.UrlElicitationRequired&&r?new de(te.InternalError,
`URL elicitation cannot be signalled by throwing UrlElicitationRequiredError on protocol revision ${this._negotiatedProtocolVersion}\
: return inputRequired({ inputRequests: { \u2026: inputRequired.elicitUrl(...) } }) from the handler instead. The urlElicitat\
ionRequired error (-32042) of earlier revisions is not available on this revision.`):d}if(!sr(s))return s;if(!r){if(!this.
_inputRequiredServing.legacyShim)throw new de(te.InternalError,`Handler for ${e} returned an input-required result, but \
this request is served on protocol revision ${this._negotiatedProtocolVersion??fn}, which has no input_required vocabula\
ry`);return await this._legacyInputRequiredShim().fulfill(e,t,n,a,s)}let c=s.inputRequests,u=c!=null&&Object.keys(c).length>
0,l=typeof s.requestState=="string";if(!u&&!l)throw new de(te.InternalError,`Handler for ${e} returned an input-required\
 result with neither inputRequests nor requestState (every InputRequiredResult must include at least one of the two)`);if(u){
let d=this._inputRequestCapabilityView(i);for(let[f,g]of Object.entries(c)){let{embedded:h,required:y}=nw(e,f,g),b=gd(y,
d);if(b!==void 0)throw new bd({requiredCapabilities:b},`Cannot request input '${f}' (${h.method}): the request's client \
capabilities do not declare the required capability`)}}return s}async _verifyRequestState(e,t,n){if(this._requestStateVerify!==
void 0)try{return await this._requestStateVerify(e,t)}catch(i){throw this.onerror?.(new Error(`requestState verification\
 rejected ${n}: ${i instanceof Error?i.message:String(i)}`)),new de(te.InvalidParams,"Invalid or expired requestState",{
reason:"invalid_request_state"})}}_inputRequestCapabilityView(e){return this._servedModernEra()?e.mcpReq.envelope?.[or]:
this._clientCapabilities}_assertPushApiInServedEra(e){if(this._servedModernEra())throw new ye(ze.MethodNotSupportedByProtocolVersion,
`Server-to-client requests are not available on protocol revision ${this._negotiatedProtocolVersion}: '${e}' cannot be s\
ent while serving a request on that revision. Return inputRequired({ ... }) from the handler instead \u2014 the client fulfil\
s the embedded requests and retries the original request (multi round-trip requests).`,{method:e,era:"2026-07-28"})}assertCapabilityForMethod(e){
switch(e){case"sampling/createMessage":if(!this._clientCapabilities?.sampling)throw new ye(ze.CapabilityNotSupported,`Cl\
ient does not support sampling (required for ${e})`);break;case"elicitation/create":if(!this._clientCapabilities?.elicitation)
throw new ye(ze.CapabilityNotSupported,`Client does not support elicitation (required for ${e})`);break;case"roots/list":
if(!this._clientCapabilities?.roots)throw new ye(ze.CapabilityNotSupported,`Client does not support listing roots (requi\
red for ${e})`);break;case"ping":break}}assertNotificationCapability(e){switch(e){case"notifications/message":if(!this._capabilities.
logging)throw new ye(ze.CapabilityNotSupported,`Server does not support logging (required for ${e})`);break;case"notific\
ations/resources/updated":case"notifications/resources/list_changed":if(!this._capabilities.resources)throw new ye(ze.CapabilityNotSupported,
`Server does not support notifying about resources (required for ${e})`);break;case"notifications/tools/list_changed":if(!this.
_capabilities.tools)throw new ye(ze.CapabilityNotSupported,`Server does not support notifying of tool list changes (requ\
ired for ${e})`);break;case"notifications/prompts/list_changed":if(!this._capabilities.prompts)throw new ye(ze.CapabilityNotSupported,
`Server does not support notifying of prompt list changes (required for ${e})`);break;case"notifications/elicitation/com\
plete":if(!this._clientCapabilities?.elicitation?.url)throw new ye(ze.CapabilityNotSupported,`Client does not support UR\
L elicitation (required for ${e})`);break;case"notifications/cancelled":break;case"notifications/progress":break}}assertRequestHandlerCapability(e){
switch(e){case"completion/complete":if(!this._capabilities.completions)throw new ye(ze.CapabilityNotSupported,`Server do\
es not support completions (required for ${e})`);break;case"logging/setLevel":if(!this._capabilities.logging)throw new ye(
ze.CapabilityNotSupported,`Server does not support logging (required for ${e})`);break;case"prompts/get":case"prompts/li\
st":if(!this._capabilities.prompts)throw new ye(ze.CapabilityNotSupported,`Server does not support prompts (required for\
 ${e})`);break;case"resources/list":case"resources/templates/list":case"resources/read":if(!this._capabilities.resources)
throw new ye(ze.CapabilityNotSupported,`Server does not support resources (required for ${e})`);break;case"tools/call":case"\
tools/list":if(!this._capabilities.tools)throw new ye(ze.CapabilityNotSupported,`Server does not support tools (required\
 for ${e})`);break;case"ping":case"initialize":break}}async _oninitialize(e){let t=e.params.protocolVersion;this._clientCapabilities=
e.params.capabilities,this._clientVersion=e.params.clientInfo;let n=GS(this._supportedProtocolVersions),i=n.includes(t)?
t:n[0]??fn;return this._negotiatedProtocolVersion=i,this.transport?.setProtocolVersion?.(i),{protocolVersion:i,capabilities:this.
getCapabilities(),serverInfo:this._serverInfo,...this._instructions&&{instructions:this._instructions}}}_ondiscover(){return{
supportedVersions:vd(this._supportedProtocolVersions),capabilities:Cx(this.getCapabilities()),...this._instructions&&{instructions:this.
_instructions}}}_outboundServerInfo(){return this._serverInfo}getClientCapabilities(){return this._clientCapabilities}getClientVersion(){
return this._clientVersion}getNegotiatedProtocolVersion(){return this._negotiatedProtocolVersion}projectCallToolResult(e,t){
return this._wireCodec().projectCallToolResult(e,t)}getCapabilities(){return this._capabilities}async ping(){return this.
_assertPushApiInServedEra("ping"),this.request({method:"ping"})}async createMessage(e,t){if(this._assertPushApiInServedEra(
"sampling/createMessage"),(e.tools||e.toolChoice)&&!this._clientCapabilities?.sampling?.tools)throw new ye(ze.CapabilityNotSupported,
"Client does not support sampling tools capability.");if(e.messages.length>0){let o=e.messages.at(-1),a=Array.isArray(o.
content)?o.content:[o.content],s=a.some(d=>d.type==="tool_result"),c=e.messages.length>1?e.messages.at(-2):void 0,u=c?Array.
isArray(c.content)?c.content:[c.content]:[],l=u.some(d=>d.type==="tool_use");if(s){if(a.some(d=>d.type!=="tool_result"))
throw new de(te.InvalidParams,"The last message must contain only tool_result content if any is present");if(!l)throw new de(
te.InvalidParams,"tool_result blocks are not matching any tool_use from the previous message")}if(l){let d=new Set(u.filter(
g=>g.type==="tool_use").map(g=>g.id)),f=new Set(a.filter(g=>g.type==="tool_result").map(g=>g.toolUseId));if(d.size!==f.size||
![...d].every(g=>f.has(g)))throw new de(te.InvalidParams,"ids of tool_result blocks and tool_use blocks from previous me\
ssage do not match")}}let n=!!(e.tools||e.toolChoice),i=await this.request({method:"sampling/createMessage",params:e},t),
r=this._wireCodec().samplingResultVariant(n,i);if(!r.ok)throw new ye(ze.InvalidResult,`Invalid sampling/createMessage re\
sult: ${r.reason==="invalid"?r.message:r.reason}`);return r.value}async elicitInput(e,t){switch(this._assertPushApiInServedEra(
"elicitation/create"),e.mode??"form"){case"url":if(!this._clientCapabilities?.elicitation?.url)throw new ye(ze.CapabilityNotSupported,
"Client does not support url elicitation.");break;case"form":if(!this._clientCapabilities?.elicitation?.form)throw new ye(
ze.CapabilityNotSupported,"Client does not support form elicitation.");break}return this._sendElicitationLeg(e,t)}async _sendElicitationLeg(e,t,n){
let i=e.mode??"form",r=n?.validateAcceptedContent??!0;switch(i){case"url":{let o=e;return this.request({method:"elicitat\
ion/create",params:o},t)}case"form":{let o=e.mode==="form"?e:{...e,mode:"form"},a=await this.request({method:"elicitatio\
n/create",params:o},t);if(r&&a.action==="accept"&&a.content&&o.requestedSchema)try{let s=this._jsonSchemaValidator.getValidator(
o.requestedSchema)(a.content);if(!s.valid)throw new de(te.InvalidParams,`Elicitation response content does not match req\
uested schema: ${s.errorMessage}`)}catch(s){throw s instanceof de?s:new de(te.InternalError,`Error validating elicitatio\
n response: ${s instanceof Error?s.message:String(s)}`)}return a}}}createElicitationCompletionNotifier(e,t){if(!this._clientCapabilities?.
elicitation?.url)throw new ye(ze.CapabilityNotSupported,"Client does not support URL elicitation (required for notificat\
ions/elicitation/complete)");return()=>this.notification({method:"notifications/elicitation/complete",params:{elicitationId:e}},
t)}async listRoots(e,t){return this._assertPushApiInServedEra("roots/list"),this.request({method:"roots/list",params:e},
t)}async sendLoggingMessage(e,t){if(this._capabilities.logging&&!this.isMessageIgnored(e.level,t))return this.notification(
{method:"notifications/message",params:e})}async sendResourceUpdated(e){return this.notification({method:"notifications/\
resources/updated",params:e})}async sendResourceListChanged(){return this.notification({method:"notifications/resources/\
list_changed"})}async sendToolListChanged(){return this.notification({method:"notifications/tools/list_changed"})}async sendPromptListChanged(){
return this.notification({method:"notifications/prompts/list_changed"})}};function Cx(e){return{...e}}function Ax(e,t){let n=0,
i=[e];for(;i.length>0;){let r=i.pop();if(!(r===null||typeof r!="object"))if(Array.isArray(r))for(let o of r){if(++n>t)return n;
o!==null&&typeof o=="object"&&i.push(o)}else for(let o in r){if(!Object.prototype.hasOwnProperty.call(r,o))continue;if(++n>
t)return n;let a=r[o];a!==null&&typeof a=="object"&&i.push(a)}}return n}function Dx(e){if(!(e===void 0||e===1/0)){if(typeof e!=
"number"||Number.isNaN(e)||e<1)throw new RangeError(`maxToolInputElements must be a number of at least 1, or Infinity, g\
ot ${String(e)}`);return e}}var Xa=class{server;_maxToolInputElements;_registeredResources={};_registeredResourceTemplates={};_registeredTools={};_registeredPrompts={};_toolInputSchemaJson={};toolInputSchemaJson(e){
let t=this._registeredTools[e];if(!(t===void 0||!t.enabled)){if(Object.hasOwn(this._toolInputSchemaJson,e))return this._toolInputSchemaJson[e];
if(t.inputSchema===void 0)return Kz;try{let n=Sn(t.inputSchema,"input");return this._toolInputSchemaJson[e]=n,n}catch{return}}}constructor(e,t){
this.server=new aw(e,t),this._maxToolInputElements=Dx(t?.maxToolInputElements),t?.capabilities?.tools&&this.setToolRequestHandlers(),
t?.capabilities?.resources&&this.setResourceRequestHandlers(),t?.capabilities?.prompts&&this.setPromptRequestHandlers()}async connect(e){
return Rx(e)&&e.setScopeChallengeResolver(t=>this.resolveScopeChallenge(t)),await this.server.connect(e)}async close(){await this.
server.close()}resolveScopeChallenge=e=>{switch(e.request.method){case"tools/call":{let t=e.request.params?.name;if(typeof t!=
"string")return;let n=this._registeredTools[t];return n===void 0||!n.enabled?void 0:n.scopeChallenge?.(e)}case"resources\
/read":{let t=e.request.params?.uri;if(typeof t!="string")return;let n;try{n=new URL(t)}catch{return}let i=this._registeredResources[n.
toString()];if(i!==void 0)return i.enabled?i.scopeChallenge?.(e):void 0;for(let r of Object.values(this._registeredResourceTemplates))
if(r.resourceTemplate.uriTemplate.match(n.toString()))return r.enabled?r.scopeChallenge?.(e):void 0;return}case"prompts/\
get":{let t=e.request.params?.name;if(typeof t!="string")return;let n=this._registeredPrompts[t];return n===void 0||!n.enabled?
void 0:n.scopeChallenge?.(e)}default:return}};_toolHandlersInitialized=!1;setToolRequestHandlers(){this._toolHandlersInitialized||
(this.server.assertCanSetRequestHandler("tools/list"),this.server.assertCanSetRequestHandler("tools/call"),this.server.registerCapabilities(
{tools:{listChanged:this.server.getCapabilities().tools?.listChanged??!0}}),this.server.setRequestHandler("tools/list",()=>({
tools:Object.entries(this._registeredTools).filter(([,e])=>e.enabled).map(([e,t])=>{let n={name:e,title:t.title,description:t.
description,inputSchema:t.inputSchema?Mx(e,t.inputSchema):Kz,annotations:t.annotations,icons:t.icons,execution:t.execution,
_meta:t._meta};return t.outputSchema&&(n.outputSchema=Sn(t.outputSchema,"output")),n})})),this.server.setRequestHandler(
"tools/call",async(e,t)=>{let n=this._registeredTools[e.params.name];if(!n)throw new de(te.InvalidParams,`Tool ${e.params.
name} not found`);if(!n.enabled)throw new de(te.InvalidParams,`Tool ${e.params.name} disabled`);try{let i=await this.validateToolInput(
n,e.params.arguments,e.params.name),r=await this.executeToolHandler(n,i,t);return await this.validateToolOutput(n,r,e.params.
name),sr(r)?r:this.server.projectCallToolResult(r,n.outputSchemaJson)}catch(i){if(i instanceof de&&i.code===te.UrlElicitationRequired)
throw i;return this.createToolError(i instanceof Error?i.message:String(i))}}),this._toolHandlersInitialized=!0)}createToolError(e){
return{content:[{type:"text",text:e}],isError:!0}}async validateToolInput(e,t,n){if(this._maxToolInputElements!==void 0&&
Ax(t,this._maxToolInputElements)>this._maxToolInputElements)throw new de(te.InvalidParams,`Invalid arguments for tool ${n}\
: arguments contain more than the maximum of ${this._maxToolInputElements} elements`);if(!e.inputSchema)return;let i=await yn(
e.inputSchema,t??{});if(!i.success)throw new de(te.InvalidParams,`Input validation error: Invalid arguments for tool ${n}\
: ${i.error}`);return i.data}async validateToolOutput(e,t,n){if(!e.outputSchema||sr(t)||t.isError)return;if(t.structuredContent===
void 0)throw new de(te.InvalidParams,`Output validation error: Tool ${n} has an output schema but no structured content \
was provided`);let i=await yn(e.outputSchema,t.structuredContent);if(!i.success)throw new de(te.InvalidParams,`Output va\
lidation error: Invalid structured content for tool ${n}: ${i.error}`)}async executeToolHandler(e,t,n){return e.executor(
t,n)}_completionHandlerInitialized=!1;setCompletionRequestHandler(){this._completionHandlerInitialized||(this.server.assertCanSetRequestHandler(
"completion/complete"),this.server.registerCapabilities({completions:{}}),this.server.setRequestHandler("completion/comp\
lete",async e=>{switch(e.params.ref.type){case"ref/prompt":return Yv(e),this.handlePromptCompletion(e,e.params.ref);case"\
ref/resource":return Qv(e),this.handleResourceCompletion(e,e.params.ref);default:throw new de(te.InvalidParams,`Invalid \
completion reference: ${e.params.ref}`)}}),this._completionHandlerInitialized=!0)}async handlePromptCompletion(e,t){let n=this.
_registeredPrompts[t.name];if(!n)throw new de(te.InvalidParams,`Prompt ${t.name} not found`);if(!n.enabled)throw new de(
te.InvalidParams,`Prompt ${t.name} disabled`);if(!n.argsSchema)return Wa;let i=Qz(Yz(n.argsSchema)?.[e.params.argument.name]);
if(!yy(i))return Wa;let r=wx(i);return r?Xz(await r(e.params.argument.value,e.params.context)):Wa}async handleResourceCompletion(e,t){
let n=Object.values(this._registeredResourceTemplates).find(r=>r.resourceTemplate.uriTemplate.toString()===t.uri);if(!n){
if(this._registeredResources[t.uri])return Wa;throw new de(te.InvalidParams,`Resource template ${e.params.ref.uri} not f\
ound`)}let i=n.resourceTemplate.completeCallback(e.params.argument.name);return i?Xz(await i(e.params.argument.value,e.params.
context)):Wa}_resourceHandlersInitialized=!1;setResourceRequestHandlers(){this._resourceHandlersInitialized||(this.server.
assertCanSetRequestHandler("resources/list"),this.server.assertCanSetRequestHandler("resources/templates/list"),this.server.
assertCanSetRequestHandler("resources/read"),this.server.registerCapabilities({resources:{listChanged:this.server.getCapabilities().
resources?.listChanged??!0}}),this.server.setRequestHandler("resources/list",async(e,t)=>{let n=Object.entries(this._registeredResources).
filter(([r,o])=>o.enabled).map(([r,o])=>({uri:r,name:o.name,...o.metadata})),i=[];for(let r of Object.values(this._registeredResourceTemplates)){
if(!r.resourceTemplate.listCallback)continue;let o=await r.resourceTemplate.listCallback(t);for(let a of o.resources)i.push(
{...r.metadata,...a})}return{resources:[...n,...i]}}),this.server.setRequestHandler("resources/templates/list",async()=>({
resourceTemplates:Object.entries(this._registeredResourceTemplates).map(([e,t])=>({name:e,uriTemplate:t.resourceTemplate.
uriTemplate.toString(),...t.metadata}))})),this.server.setRequestHandler("resources/read",async(e,t)=>{let n;try{n=new URL(
e.params.uri)}catch{throw new de(te.InvalidParams,`Resource URI ${e.params.uri} is invalid`,{uri:e.params.uri,reason:"in\
valid_uri"})}let i=this._registeredResources[n.toString()];if(i){if(!i.enabled)throw new de(te.InvalidParams,`Resource ${n}\
 disabled`);return yd(await i.readCallback(n,t),i.cacheHint)}for(let r of Object.values(this._registeredResourceTemplates)){
let o=r.resourceTemplate.uriTemplate.match(n.toString());if(o){if(!r.enabled)throw new de(te.InvalidParams,`Resource tem\
plate ${r.resourceTemplate.uriTemplate} disabled`);return yd(await r.readCallback(n,o,t),r.cacheHint)}}throw new _d(e.params.
uri)}),this._resourceHandlersInitialized=!0)}_promptHandlersInitialized=!1;setPromptRequestHandlers(){this._promptHandlersInitialized||
(this.server.assertCanSetRequestHandler("prompts/list"),this.server.assertCanSetRequestHandler("prompts/get"),this.server.
registerCapabilities({prompts:{listChanged:this.server.getCapabilities().prompts?.listChanged??!0}}),this.server.setRequestHandler(
"prompts/list",()=>({prompts:Object.entries(this._registeredPrompts).filter(([,e])=>e.enabled).map(([e,t])=>({name:e,title:t.
title,description:t.description,arguments:t.argsSchema?fz(t.argsSchema):void 0,icons:t.icons,_meta:t._meta}))})),this.server.
setRequestHandler("prompts/get",async(e,t)=>{let n=this._registeredPrompts[e.params.name];if(!n)throw new de(te.InvalidParams,
`Prompt ${e.params.name} not found`);if(!n.enabled)throw new de(te.InvalidParams,`Prompt ${e.params.name} disabled`);return n.
handler(e.params.arguments,t)}),this._promptHandlersInitialized=!0)}registerResource(e,t,n,i){let{cacheHint:r,scopeChallenge:o,
...a}=n,s=a;if(r!==void 0&&Gv(r,`resource ${e}`),typeof t=="string"){if(this._registeredResources[t])throw new Error(`Re\
source ${t} is already registered`);let c=this._createRegisteredResource(e,n.title,t,s,o,i);return r!==void 0&&(c.cacheHint=
r),this.setResourceRequestHandlers(),this.sendResourceListChanged(),c}else{if(this._registeredResourceTemplates[e])throw new Error(
`Resource template ${e} is already registered`);let c=this._createRegisteredResourceTemplate(e,n.title,t,s,o,i);return r!==
void 0&&(c.cacheHint=r),this.setResourceRequestHandlers(),this.sendResourceListChanged(),c}}_createRegisteredResource(e,t,n,i,r,o){
let a={name:e,title:t,metadata:i,readCallback:o,scopeChallenge:r,enabled:!0,disable:()=>a.update({enabled:!1}),enable:()=>a.
update({enabled:!0}),remove:()=>a.update({uri:null}),update:s=>{s.uri!==void 0&&s.uri!==n&&(delete this._registeredResources[n],
s.uri&&(this._registeredResources[s.uri]=a)),s.name!==void 0&&(a.name=s.name),s.metadata!==void 0&&(a.metadata=s.metadata),
s.title!==void 0&&(a.title=s.title,a.metadata={...a.metadata,title:s.title}),s.callback!==void 0&&(a.readCallback=s.callback),
s.scopeChallenge!==void 0&&(a.scopeChallenge=s.scopeChallenge===null?void 0:s.scopeChallenge),s.enabled!==void 0&&(a.enabled=
s.enabled),this.sendResourceListChanged()}};return this._registeredResources[n]=a,a}_createRegisteredResourceTemplate(e,t,n,i,r,o){
let a={resourceTemplate:n,title:t,metadata:i,readCallback:o,scopeChallenge:r,enabled:!0,disable:()=>a.update({enabled:!1}),
enable:()=>a.update({enabled:!0}),remove:()=>a.update({name:null}),update:c=>{c.name!==void 0&&c.name!==e&&(delete this.
_registeredResourceTemplates[e],c.name&&(this._registeredResourceTemplates[c.name]=a)),c.template!==void 0&&(a.resourceTemplate=
c.template),c.metadata!==void 0&&(a.metadata=c.metadata),c.title!==void 0&&(a.title=c.title,a.metadata={...a.metadata,title:c.
title}),c.callback!==void 0&&(a.readCallback=c.callback),c.scopeChallenge!==void 0&&(a.scopeChallenge=c.scopeChallenge===
null?void 0:c.scopeChallenge),c.enabled!==void 0&&(a.enabled=c.enabled),this.sendResourceListChanged()}};this._registeredResourceTemplates[e]=
a;let s=n.uriTemplate.variableNames;return Array.isArray(s)&&s.some(c=>!!n.completeCallback(c))&&this.setCompletionRequestHandler(),
a}_createRegisteredPrompt(e,t,n,i,r,o,a,s){let c=i,u=r,l={title:t,description:n,argsSchema:i,icons:o,scopeChallenge:a,_meta:s,
handler:Wz(e,i,r),enabled:!0,disable:()=>l.update({enabled:!1}),enable:()=>l.update({enabled:!0}),remove:()=>l.update({name:null}),
update:d=>{d.name!==void 0&&d.name!==e&&(delete this._registeredPrompts[e],d.name&&(this._registeredPrompts[d.name]=l)),
d.title!==void 0&&(l.title=d.title),d.description!==void 0&&(l.description=d.description),d.icons!==void 0&&(l.icons=d.icons),
d.scopeChallenge!==void 0&&(l.scopeChallenge=d.scopeChallenge===null?void 0:d.scopeChallenge),d._meta!==void 0&&(l._meta=
d._meta);let f=!1;d.argsSchema!==void 0&&(l.argsSchema=d.argsSchema,c=d.argsSchema,f=!0),d.callback!==void 0&&(u=d.callback,
f=!0),f&&(l.handler=Wz(e,c,u)),d.enabled!==void 0&&(l.enabled=d.enabled),this.sendPromptListChanged()}};if(this._registeredPrompts[e]=
l,i){let d=Yz(i);d&&Object.values(d).some(f=>yy(Qz(f)))&&this.setCompletionRequestHandler()}return l}_createRegisteredTool(e,t,n,i,r,o,a,s,c,u,l){
ly(e);let d=l,f,g={title:t,description:n,inputSchema:i,outputSchema:r,get outputSchemaJson(){return f??=Gz(g.outputSchema)},
set outputSchemaJson(h){f=h},annotations:o,icons:a,execution:s,scopeChallenge:c,_meta:u,handler:l,executor:Bz(i,l),enabled:!0,
disable:()=>g.update({enabled:!1}),enable:()=>g.update({enabled:!0}),remove:()=>g.update({name:null}),update:h=>{h.name!==
void 0&&h.name!==e&&(typeof h.name=="string"&&ly(h.name),delete this._registeredTools[e],delete this._toolInputSchemaJson[e],
h.name&&(delete this._toolInputSchemaJson[h.name],this._registeredTools[h.name]=g,e=h.name)),h.title!==void 0&&(g.title=
h.title),h.description!==void 0&&(g.description=h.description);let y=!1;h.paramsSchema!==void 0&&(g.inputSchema=h.paramsSchema,
delete this._toolInputSchemaJson[e],y=!0),h.callback!==void 0&&(g.handler=h.callback,d=h.callback,y=!0),y&&(g.executor=Bz(
g.inputSchema,d)),h.outputSchema!==void 0&&(g.outputSchema=h.outputSchema,g.outputSchemaJson=Gz(h.outputSchema)),h.annotations!==
void 0&&(g.annotations=h.annotations),h.icons!==void 0&&(g.icons=h.icons),h.scopeChallenge!==void 0&&(g.scopeChallenge=h.
scopeChallenge===null?void 0:h.scopeChallenge),h._meta!==void 0&&(g._meta=h._meta),h.enabled!==void 0&&(g.enabled=h.enabled),
this.sendToolListChanged()}};return this._registeredTools[e]=g,this.setToolRequestHandlers(),this.sendToolListChanged(),
g}registerTool(e,t,n){if(this._registeredTools[e])throw new Error(`Tool ${e} is already registered`);let{title:i,description:r,
inputSchema:o,outputSchema:a,annotations:s,icons:c,scopeChallenge:u,_meta:l}=t;return this._createRegisteredTool(e,i,r,kd(
o),kd(a),s,c,void 0,u,l,n)}registerPrompt(e,t,n){if(this._registeredPrompts[e])throw new Error(`Prompt ${e} is already r\
egistered`);let{title:i,description:r,argsSchema:o,icons:a,scopeChallenge:s,_meta:c}=t,u=this._createRegisteredPrompt(e,
i,r,kd(o),n,a,s,c);return this.setPromptRequestHandlers(),this.sendPromptListChanged(),u}isConnected(){return this.server.
transport!==void 0}async sendLoggingMessage(e,t){return this.server.sendLoggingMessage(e,t)}sendResourceListChanged(){this.
isConnected()&&this.server.sendResourceListChanged()}sendToolListChanged(){this.isConnected()&&this.server.sendToolListChanged()}sendPromptListChanged(){
this.isConnected()&&this.server.sendPromptListChanged()}};function Bz(e,t){if(e){let i=t;return async(r,o)=>i(r,o)}let n=t;return async(i,r)=>n(r)}var Kz={type:"object",properties:{}};
function Mx(e,t){let n=Sn(t,"input"),i=ey(n);return i.valid||console.warn(`[mcp-sdk] tool '${e}' carries an invalid x-mc\
p-header declaration and will be excluded by conforming Streamable HTTP clients: ${i.reason}`),n}function Gz(e){if(e!==void 0)
try{return Sn(e,"output")}catch{return}}function Wz(e,t,n){if(t){let i=n;return async(r,o)=>{let a=await yn(t,r??{});if(!a.
success)throw new de(te.InvalidParams,`Invalid arguments for prompt ${e}: ${a.error}`);return i(a.data,o)}}else{let i=n;
return async(r,o)=>i(o)}}function Xz(e){return{completion:{values:e.map(String).slice(0,100),total:e.length,hasMore:e.length>
100}}}var Wa={completion:{values:[],hasMore:!1}};function Yz(e){let t=e;if(t.shape&&typeof t.shape=="object")return t.shape}
function qx(e){return e?.type==="optional"}function Qz(e){return qx(e)?e.def?.innerType??e:e}function Ux(e,t){switch(t.kind){case"tools_list_changed":return e.toolsListChanged===!0;case"prompts_list_changed":return e.
promptsListChanged===!0;case"resources_list_changed":return e.resourcesListChanged===!0;case"resource_updated":return e.
resourceSubscriptions!==void 0&&e.resourceSubscriptions.includes(t.uri)}}function Lx(e,t){let n={},i=r=>t===void 0||r===
!0;return e.toolsListChanged===!0&&i(t?.tools?.listChanged)&&(n.toolsListChanged=!0),e.promptsListChanged===!0&&i(t?.prompts?.
listChanged)&&(n.promptsListChanged=!0),e.resourcesListChanged===!0&&i(t?.resources?.listChanged)&&(n.resourcesListChanged=
!0),e.resourceSubscriptions!==void 0&&e.resourceSubscriptions.length>0&&i(t?.resources?.subscribe)&&(n.resourceSubscriptions=
[...e.resourceSubscriptions]),n}var Nd=1024;function sw(e,t){return{method:e.method,params:{...e.params,_meta:{...e.params?._meta,[hn]:t}}}}function Vx(e){let t=ar(
Ba).validateRequest("subscriptions/listen",e);return t.ok?t.value.params?.notifications:void 0}var Zx=new Set(["notifications/tools/list_changed","notifications/prompts/list_changed","notifications/resources/list_ch\
anged","notifications/resources/updated"]),cw=class{_subs=new Map;_serverCapabilities;_serverInfo;constructor(e=Nd,t,n){
this._maxSubscriptions=e,this._serverCapabilities=t,this._serverInfo=n}setServerCapabilities(e,t){this._serverCapabilities=
e,t!==void 0&&(this._serverInfo=t)}has(e){return this._subs.has(e)}serve(e){if(this._serverCapabilities===void 0)throw new Error(
"StdioListenRouter.serve() called before setServerCapabilities(); refusing to honor a filter without capabilities");if(this.
_subs.size>=this._maxSubscriptions)return{jsonrpc:"2.0",id:e.id,error:{code:-32603,message:"Subscription limit reached"}};
let t=Vx(e);if(t===void 0)return{jsonrpc:"2.0",id:e.id,error:{code:-32602,message:"Invalid params: 'notifications' is re\
quired and must be a valid SubscriptionFilter"}};let n=Lx(t,this._serverCapabilities);return this._subs.set(e.id,n),sw({
method:"notifications/subscriptions/acknowledged",params:{notifications:n}},e.id)}cancel(e){return this._subs.delete(e)}routeOutbound(e){
if(!Zx.has(e.method))return"passthrough";let t=e.params?.uri,n=typeof t=="string"?t:void 0,i=Fx(e.method,n),r=[];for(let[
o,a]of this._subs)Ux(a,i)&&r.push(sw({method:e.method,params:e.params??{}},o));return r}teardownAll(){let e=[];for(let t of this.
_subs.keys())e.push({jsonrpc:"2.0",id:t,result:{resultType:"complete",_meta:{[hn]:t,...this._serverInfo!==void 0&&{[Jt]:this.
_serverInfo}}}});return this._subs.clear(),e}};function Fx(e,t){switch(e){case"notifications/tools/list_changed":return{
kind:"tools_list_changed"};case"notifications/prompts/list_changed":return{kind:"prompts_list_changed"};case"notificatio\
ns/resources/list_changed":return{kind:"resources_list_changed"};default:return{kind:"resource_updated",uri:t??""}}}var cD=4*1024*1024;var uw=Symbol("swallowsErrorsAfterClose"),Jx=class{_readBuffer;_started=!1;_closed=!1;constructor(e=jd.default.stdin,t=jd.default.
stdout,n){this._stdin=e,this._stdout=t,this._readBuffer=new cy({maxBufferSize:n?.maxBufferSize})}onclose;onerror;onmessage;_ondata=e=>{
try{this._readBuffer.append(e),this.processReadBuffer()}catch(t){this.onerror?.(t),this.close().catch(()=>{})}};_onerror=e=>{
this.onerror?.(e)};_onstdouterror=e=>{this._closed||(this.onerror?.(e),this.close().catch(()=>{}))};_onstdinclose=()=>{this.
close().catch(()=>{})};async start(){if(this._started)throw new Error("StdioServerTransport already started! If using Se\
rver class, note that connect() calls start() automatically.");this._started=!0;for(let e of this._stdout.listeners("err\
or"))e[uw]&&this._stdout.off("error",e);(this._stdin.readableEnded||this._stdin.destroyed)&&setImmediate(this._onstdinclose),
this._stdin.on("data",this._ondata),this._stdin.on("error",this._onerror),this._stdin.on("end",this._onstdinclose),this.
_stdin.on("close",this._onstdinclose),this._stdout.on("error",this._onstdouterror)}processReadBuffer(){for(;;)try{let e=this.
_readBuffer.readMessage();if(e===null)break;this.onmessage?.(e)}catch(e){this.onerror?.(e)}}async close(){this._closed||
(this._closed=!0,this._stdin.off("data",this._ondata),this._stdin.off("error",this._onerror),this._stdin.off("end",this.
_onstdinclose),this._stdin.off("close",this._onstdinclose),this._onstdouterror[uw]=!0,this._stdin.listenerCount("data")===
0&&this._stdin.pause(),this._readBuffer.clear(),this.onclose?.())}send(e){return this._closed?Promise.reject(new Error("\
StdioServerTransport is closed")):new Promise((t,n)=>{let i=uy(e),r=!1,o=s=>{r||(r=!0,this._stdout.off("error",o),this._stdout.
off("drain",a),n(s))},a=()=>{r||(r=!0,this._stdout.off("error",o),this._stdout.off("drain",a),t())};if(this._stdout.once(
"error",o),this._stdout.write(i)){if(r)return;r=!0,this._stdout.off("error",o),t()}else r||this._stdout.once("drain",a)})}},
lw=3e3,Hx=class{onclose;onerror;onmessage;_closed=!1;_pendingRequests=new Set;_drainWaiters=[];constructor(e,t,n){this._wire=
e,this._onInstanceClose=t,this._outboundIntercept=n}async start(){}async send(e,t){if(_n(e)||$n(e)){let{id:n}=e;n!==void 0&&
this._settle(n)}if(!this._closed&&this._outboundIntercept?.(e)!=="handled")return this._wire.send(e,t)}setProtocolVersion=e=>{
this._wire.setProtocolVersion?.(e)};deliver(e,t){if(!this._closed){if(bt(e))this._pendingRequests.add(e.id);else if(Mr(e)&&
e.method==="notifications/cancelled"){let n=e.params?.requestId;n!==void 0&&this._settle(n)}this.onmessage?.(e,t)}}async whenRequestsAnswered(e){
return this._closed||this._pendingRequests.size===0?!0:await new Promise(t=>{let n=()=>{clearTimeout(i),t(!0)},i=setTimeout(
()=>{this._drainWaiters=this._drainWaiters.filter(r=>r!==n),t(!1)},e);this._drainWaiters.push(n)})}async close(){if(!this.
_closed){this._closed=!0,this._pendingRequests.clear(),this._releaseDrainWaiters();try{this._onInstanceClose()}finally{this.
onclose?.()}}}_settle(e){this._pendingRequests.delete(e),this._pendingRequests.size===0&&this._releaseDrainWaiters()}_releaseDrainWaiters(){
let e=this._drainWaiters;this._drainWaiters=[];for(let t of e)t()}};function Bx(e){let t=e.params;if(e.method==="initial\
ize"&&!ty(t)){let o=t!==null&&typeof t=="object"&&typeof t.protocolVersion=="string"?t.protocolVersion:void 0;return{kind:"\
legacy",reason:"initialize",...o!==void 0&&{requestedVersion:o}}}if(!$d(t))return{kind:"legacy",reason:"no-claim"};let n=bn(
t),i=(n===void 0?[]:zd(n))[0];if(i!==void 0)return{kind:"invalid-envelope",issue:i};let r=Sd(t);return r===void 0||!Ht.includes(
r)?{kind:"unsupported-revision",requested:r??"unknown"}:{kind:"modern",revision:r,classification:{era:"modern",revision:r}}}
function dw(e,t={}){let n=t.legacy??"serve",i=t.transport??new Jx,r={phase:"opening"},o,a=!1,s=()=>a||r.phase==="closed",
c=R=>{try{t.onerror?.(R)}catch{}},u=(R,C,V,D)=>i.send({jsonrpc:"2.0",id:R,error:{code:C,message:V,...D!==void 0&&{data:D}}}).
catch(Z=>c(qt(Z))),l=new cw(t.maxSubscriptions??Nd),d=R=>{if(!Mr(R))return;let C=l.routeOutbound(R);if(C!=="passthrough"){
for(let V of C)i.send({jsonrpc:"2.0",...V}).catch(D=>c(qt(D)));return"handled"}},f=async R=>{if(bt(R)&&R.method==="subsc\
riptions/listen"){let C=bn(R.params),V=$d(R.params)?(C===void 0?[]:zd(C))[0]:{key:"_meta",problem:"the per-request envel\
ope is required on protocol revision 2026-07-28"},D=Sd(R.params),Z;if(V!==void 0)Z={jsonrpc:"2.0",id:R.id,error:{code:-32602,
message:`Invalid _meta envelope: ${V.key}: ${V.problem}`}};else if(D===void 0||!Ht.includes(D)){let Q=new Mo({supported:[
...Ht],requested:D??"unknown"});Z={jsonrpc:"2.0",id:R.id,error:{code:Q.code,message:Q.message,data:Q.data}}}else Z=l.serve(
R);return await i.send("error"in Z?Z:{jsonrpc:"2.0",method:Z.method,params:Z.params}).catch(Q=>c(qt(Q))),!0}if(Mr(R)&&R.
method==="notifications/cancelled"){let C=R.params?.requestId;if(C!==void 0&&l.cancel(C))return!0}return!1},g=(R,C,V)=>{
let D=ry({kind:"legacy",reason:C,...V!==void 0&&{requestedVersion:V}},Ht);return D===void 0?Promise.resolve():(c(new Error(
`Rejected 2025-era request on a modern-only stdio connection (${D.cell}): ${D.message}`)),u(R.id,D.code,D.message,D.data))},
h=R=>{a||R===o||I()},y=async(R,C)=>{let V=await e({era:R}),D=V instanceof Xa?V.server:V;R==="modern"&&(iy(D,C),$y(D,Ht),
l.setServerCapabilities(D.getCapabilities(),Sy(D)));let Z=new Hx(i,()=>h(Z),R==="modern"?d:void 0);return await V.connect(
Z),{product:V,channel:Z}},b=R=>R.product.close().catch(C=>c(qt(C))),v=async R=>{o=R.channel;try{await R.channel.whenRequestsAnswered(
lw)||c(new Error(`Discarded the probe instance with requests still unanswered after ${lw}ms; continuing with the fallbac\
k`)),await R.product.close()}catch(C){c(qt(C))}finally{o=void 0}},k=async R=>{if(r.phase==="closed")return;if(r.phase===
"pinned"){if(r.era==="modern"&&bt(R)&&R.method==="initialize"&&!ty(R.params)){await g(R,"initialize",R.params!==null&&typeof R.
params=="object"&&typeof R.params.protocolVersion=="string"?R.params.protocolVersion:void 0);return}if(r.era==="modern"&&
await f(R)||s())return;r.instance.channel.deliver(R);return}if(!bt(R)&&!Mr(R)){c(new Error("Discarded a JSON-RPC respons\
e received before the connection negotiated an era"));return}let C=Bx(R);switch(C.kind){case"invalid-envelope":{let V=`I\
nvalid _meta envelope for protocol revision 2026-07-28: ${C.issue.key}: ${C.issue.problem}`;bt(R)?await u(R.id,te.InvalidParams,
V,{envelope:C.issue}):c(new Error(`Discarded a notification with a malformed envelope: ${V}`));return}case"unsupported-r\
evision":if(bt(R)){let V=new Mo({supported:[...Ht],requested:C.requested});c(V),await u(R.id,V.code,V.message,V.data)}else
c(new Error(`Discarded a notification claiming unsupported protocol revision ${C.requested}`));return;case"modern":if(bt(
R)&&R.method==="server/discover"){if(r.phase==="probe"){r.instance.channel.deliver(R,{classification:C.classification});
return}let V=await y("modern",C.revision);if(s()){await b(V);return}r={phase:"probe",instance:V},V.channel.deliver(R,{classification:C.
classification});return}if(r.phase==="probe"){if(Mr(R)){r.instance.channel.deliver(R,{classification:C.classification});
return}r={phase:"pinned",era:"modern",instance:r.instance}}else{let V=await y("modern",C.revision);if(s()){await b(V);return}
r={phase:"pinned",era:"modern",instance:V}}if(await f(R)||s())return;r.instance.channel.deliver(R,{classification:C.classification});
return;case"legacy":{if(n==="reject"){bt(R)&&await g(R,C.reason,C.requestedVersion);return}if(r.phase==="probe"){if(await v(
r.instance),s())return;r={phase:"opening"}}let V=await y("legacy");if(s()){await b(V);return}r={phase:"pinned",era:"lega\
cy",instance:V},r.instance.channel.deliver(R);return}}},S=[],P=!1,j=async()=>{if(!P){P=!0;try{for(;S.length>0;){let R=S.
shift();try{await k(R)}catch(C){bt(R)&&await u(R.id,te.InternalError,"Internal server error"),c(qt(C))}}}finally{P=!1}}},
I=async()=>{if(a||r.phase==="closed")return;a=!0;let R=r;r={phase:"closed"};for(let C of l.teardownAll())await i.send(C).
catch(V=>c(qt(V)));(R.phase==="probe"||R.phase==="pinned")&&await R.instance.product.close().catch(C=>c(qt(C))),await i.
close().catch(C=>c(qt(C)))};i.onmessage=R=>{S.push(R),j()},i.onerror=R=>{c(R),(r.phase==="probe"||r.phase==="pinned")&&r.
instance.channel.onerror?.(R)},i.onclose=()=>{if(a||r.phase==="closed")return;a=!0;let R=r;r={phase:"closed"},(R.phase===
"probe"||R.phase==="pinned")&&R.instance.product.close().catch(C=>c(qt(C)))};let $=i.start().catch(R=>{throw c(qt(R)),R});
return $.catch(()=>{}),{close:async()=>{await $.catch(()=>{}),await I()}}}function qt(e){return e instanceof Error?e:new Error(
String(e))}var Lo=require("node:perf_hooks"),wy=require("node:timers/promises");var mw="send-key.applescript",Cd="observe.applescript",fw="(?![\\s\\S])",Kx=5e3,Gx=15e3,Wx=500,Xx=1e3,Yx=Ye.enum(["vo-ne\
xt","vo-previous","vo-interact","vo-stop-interacting","vo-to-keyboard","vo-activate","vo-rotor","left","right","up","dow\
n","return","escape","tab","shift-tab","type-test-text"]),hw=Ye.strictObject({bundleId:Ye.string().max(255).regex(new RegExp(
`^[A-Za-z0-9.-]+${fw}`)).describe("Bundle identifier of the foreground app, such as com.apple.Safari."),windowTitle:Ye.string().
min(1).max(1024).regex(/^[^\x00]+$/u).describe("Exact, unique title of the intended focused window."),processId:Ye.number().
int().min(1).max(2147483647).optional().describe("Use the process ID from an earlier result to keep the same app instanc\
e.")}),zy=Ye.strictObject({}),Qx=Ye.strictObject({target:hw}),eO=Ye.strictObject({target:hw,action:Yx,text:Ye.string().min(
1).max(1024).regex(new RegExp(`^[ -~]+${fw}`)).optional().describe("Printable ASCII test data. Required only for type-te\
st-text."),observationMs:Ye.number().int().min(100).max(5e3).optional().describe("Maximum time after input to accept sam\
ples. Defaults to 500 for sequential navigation and 1000 otherwise."),expectedPhrase:Ye.string().min(1).max(1024).optional().
describe("Case-sensitive text to wait for in a fresh VoiceOver phrase. Return early once observed.")}),tO=Ye.object({phrase:Ye.
string(),voiceOverCursor:Ye.string(),keyboardCursor:Ye.string()});function zn(e){let t=typeof e=="object"&&e!==null&&"st\
derr"in e?e.stderr:void 0;return(typeof t=="string"&&t.trim()?t:e instanceof Error?e.message:String(e)).trim().replace(/^.*?execution error: /is,
"")||"The macOS helper failed."}function pw({bundleId:e,windowTitle:t,processId:n}){return n===void 0?[e,t]:[e,t,String(
n)]}function gw({runScript:e,startVoiceOver:t,platform:n=process.platform}){let i,r,o="";async function a(h,y){if(n!=="d\
arwin")return y("Use an interactive macOS desktop.");if(r)return y("The VoiceOver MCP is shutting down.");if(i)return y(
"Another VoiceOver tool is using this desktop.");let b=Promise.resolve().then(h);i=b;try{return await b}finally{i=void 0}}
function s(h){return{outcome:"blocked",message:h}}async function c(h){let y=await e(Cd,["instance"],h);return y!==o&&(o=
""),y}async function u(h){let y=await e(Cd,["status"],h);if(y!=="on"&&y!=="off")throw new Error("VoiceOver status is una\
vailable.");return y==="on"}async function l(h,y){let b=Lo.performance.now()+y;for(;;){let v=await h();if(v!==void 0)return v;
let k=b-Lo.performance.now();if(k<=0)throw new Error("VoiceOver did not change state before the timeout.");await(0,wy.setTimeout)(
Math.min(150,k))}}async function d(h){try{let y=await c(h);if(!o)return{outcome:"not-owned",voiceOverRunning:!!y&&await u(
h)};h?.signal?.throwIfAborted();let b=await e(Cd,["quit",o]);if(b==="changed")return o="",{outcome:"not-owned",voiceOverRunning:await u()};
if(b!=="stopped")throw new Error("The VoiceOver quit result could not be verified.");let v=await l(async()=>{if(!await u())
return!1;if(await c()!==y)return!0},Gx);return o="",{outcome:"stopped",voiceOverRunning:v}}catch(y){return s(zn(y))}}async function f(h,y){
let b=await e(mw,["target",...pw(h)],y),v=Number(b);if(!Number.isSafeInteger(v)||v<1)throw new Error("The target check d\
id not return a valid process ID.");if(h.processId!==void 0&&v!==h.processId)throw new Error("The foreground app process\
 changed.");return{...h,processId:v}}async function g(h,y){let b=await f(h,y),v=await e(Cd,["sample"],y),k=Date.now();return await f(
b,y),{target:b,observation:{timeMs:k,...tO.parse(JSON.parse(v))}}}return{cleanup(){return r??=Promise.resolve(i).catch(()=>{}).
then(()=>o?d():{outcome:"not-owned"}),r},voiceover_status:{description:"Check whether VoiceOver is running without start\
ing VoiceOver or inspecting the foreground app.",inputSchema:zy,annotations:{readOnlyHint:!0,openWorldHint:!1},async run(h,y){
if(n!=="darwin")return{outcome:"blocked",platform:n,message:"Use an interactive macOS desktop."};try{return{platform:n,voiceOverRunning:await u(
y)}}catch(b){return{outcome:"blocked",platform:n,message:zn(b)}}}},voiceover_start:{description:"Start VoiceOver through\
 the macOS VoiceOverStarter without opening System Settings. Use only for a developer-authorized QA run. Leave a running\
 VoiceOver session in place.",inputSchema:zy,annotations:{idempotentHint:!0,destructiveHint:!1,openWorldHint:!1},run(h,y){
return a(async()=>{try{return await c(y)?await u(y)?{outcome:"already-running",voiceOverRunning:!0}:s("VoiceOver is stil\
l starting or shutting down."):(y?.signal?.throwIfAborted(),await t(),o=await l(async()=>{let v=await c();if(v&&await u())
return v},Kx),{outcome:"started",voiceOverRunning:!0})}catch(b){return s(zn(b))}},s)}},voiceover_stop:{description:"Duri\
ng QA cleanup, turn off VoiceOver only if this MCP connection started the current instance. Restore temporary Activity s\
ettings before calling this tool.",inputSchema:zy,annotations:{idempotentHint:!0,openWorldHint:!1},run(h,y){return a(()=>d(
y),s)}},voiceover_observe:{description:"Sample the desktop-wide VoiceOver phrase and both cursor texts while the specifi\
ed test window is foreground. The phrase can predate the observation or come from a system notification.",inputSchema:Qx,
annotations:{readOnlyHint:!0,openWorldHint:!1},run({target:h},y){let b=v=>({outcome:"blocked",message:v});return a(async()=>{
try{return{outcome:"observed",...await g(h,y)}}catch(v){return b(zn(v))}},b)}},voiceover_act:{description:"Send one guar\
ded VoiceOver or keyboard action to the specified foreground test window while sampling phrases and cursors. Verify the \
current item before activating or typing.",inputSchema:eO,annotations:{idempotentHint:!1,openWorldHint:!0},async run({target:h,
action:y,text:b,observationMs:v,expectedPhrase:k},S){let P=j=>({outcome:"blocked",actionStatus:"not-sent",message:j});return y===
"type-test-text"!=(b!==void 0)?P("Supply text only for type-test-text."):a(async()=>{let j;try{j=await g(h,S),S?.signal?.
throwIfAborted()}catch(z){return P(zn(z))}let{target:I,observation:$}=j,R={target:I,action:y,baseline:$},C=y==="type-tes\
t-text"&&b!==void 0?[y,I.bundleId,I.windowTitle,b,String(I.processId)]:[y,...pw(I)],V=y==="vo-next"||y==="vo-previous",D=v??
(V?Wx:Xx),Z=k===void 0&&v===void 0&&V,Q=k!==void 0&&!$.phrase.includes(k),re=!1,he=[],Re=1/0,Te=e(mw,C,S).then(()=>{Re=Lo.performance.
now()+D},z=>{throw Re=-1/0,z}),Me=(async()=>{for(;Lo.performance.now()<=Re;){let{observation:z}=await g(I,S),p=Re-Lo.performance.
now();if(p<0)break;let _=he.at(-1);if((!_||z.phrase!==_.phrase||z.voiceOverCursor!==_.voiceOverCursor||z.keyboardCursor!==
_.keyboardCursor)&&he.push(z),k!==void 0){let x=z.phrase.includes(k);x&&Q&&(re=!0),x||(Q=!0)}let w=Z&&z.voiceOverCursor!==
""&&z.voiceOverCursor!==$.voiceOverCursor;if(Number.isFinite(Re)&&(re||w)||p===0)break;await(0,wy.setTimeout)(Math.min(150,
p),void 0,{signal:S?.signal})}})(),[be,O]=await Promise.allSettled([Te,Me]);if(be.status==="rejected"){let z=zn(be.reason);
return/\(-(27001|1719)\)$/.test(z)?{...P(z),...R}:{outcome:"interrupted",...R,actionStatus:"unknown",message:z}}let U={...R,
actionStatus:"sent",samples:he,after:he.at(-1)};return O.status==="rejected"?{outcome:"interrupted",...U,message:zn(O.reason)}:
he.length===0?{outcome:"interrupted",...U,message:"No guarded sample completed within the capture window."}:{outcome:"ob\
served",...U}},P)}}}}var yw=require("node:child_process"),Ad=require("node:fs"),_w=require("node:fs/promises"),bw=require("node:os"),Dd=require("node:path"),
rO=(0,Dd.join)(__dirname,"../../skills/voiceover-test/scripts"),nO="/System/Library/CoreServices/VoiceOver.app/Contents/\
MacOS/VoiceOverStarter",vw=256*1024;function ky(e,t,n,i){return n?.throwIfAborted(),new Promise((r,o)=>{let a=(0,yw.spawn)(
e,t,{stdio:["ignore","pipe","pipe",i??"ignore"],signal:n}),s="",c="",u;function l(f){u??=new Error(f),a.kill("SIGKILL")}
let d=setTimeout(()=>l("The macOS helper timed out."),5e3);a.stdout?.setEncoding("utf8").on("data",f=>{s.length+f.length<=
vw?s+=f:l("The macOS helper returned too much output.")}),a.stderr?.setEncoding("utf8").on("data",f=>{c.length+f.length<=
vw?c+=f:l("The macOS helper returned too much error output.")}),a.on("error",f=>{u??=f}),a.once("close",f=>{clearTimeout(
d),u?o(u):f!==0?o(Object.assign(new Error("The macOS helper failed."),{code:f,stderr:c})):r(s.trim())})})}var $w=(e,t,{signal:n}={})=>ky(
"/usr/bin/osascript",[(0,Dd.join)(rO,e),...t],n);async function Sw(){await ky(nO,[])}async function zw(e,t){if(process.platform!==
"darwin")return e();let n=Ad.constants.O_CREAT|Ad.constants.O_RDWR|Ad.constants.O_NOFOLLOW,i=await(0,_w.open)((0,Dd.join)(
(0,bw.tmpdir)(),"voiceover-testing-start.lock"),n,384);try{return await ky("/usr/bin/lockf",["-s","-t","0","3"],t,i.fd),
await e()}finally{await i.close()}}function Vo(e){return{content:[{type:"text",text:JSON.stringify(e)}],structuredContent:e}}var Ew=gw({runScript:$w,startVoiceOver:Sw}),
{voiceover_status:ww,voiceover_start:kw,voiceover_stop:Iw,voiceover_observe:Rw,voiceover_act:Pw}=Ew,oO=dw(()=>{let e=new Xa(
{name:"voiceover-testing",version:"0.1.4"},{instructions:"Use a developer-selected foreground macOS test window. Use voi\
ceover_start for authorized QA and select the VoiceOver QA Activity by default. Restore the prior Activity and temporary\
 settings before calling voiceover_stop on the same connection. Confirm the current VoiceOver item before activating or \
typing.",supportedProtocolVersions:["2026-07-28","2025-11-25","2025-06-18","2024-11-05"]});return e.registerTool("voiceo\
ver_status",ww,async(t,n)=>Vo(await ww.run(t,{signal:n.mcpReq.signal}))),e.registerTool("voiceover_start",kw,async(t,n)=>{
let{signal:i}=n.mcpReq;try{return Vo(await zw(()=>kw.run(t,{signal:i}),i))}catch(r){let a=r instanceof Error&&"code"in r&&
r.code===75?"Another VoiceOver MCP connection is starting VoiceOver.":r instanceof Error?r.message:"Could not acquire th\
e VoiceOver startup lock.";return Vo({outcome:"blocked",message:a})}}),e.registerTool("voiceover_stop",Iw,async(t,n)=>Vo(
await Iw.run(t,{signal:n.mcpReq.signal}))),e.registerTool("voiceover_observe",Rw,async(t,n)=>Vo(await Rw.run(t,{signal:n.
mcpReq.signal}))),e.registerTool("voiceover_act",Pw,async(t,n)=>Vo(await Pw.run(t,{signal:n.mcpReq.signal}))),e}),iO;function Iy(){
iO??=(async()=>{try{await oO.close()}finally{let e=await Ew.cleanup();e.outcome==="blocked"&&console.error(`VoiceOver cl\
eanup was blocked. ${e.message}`)}})().catch(e=>{console.error("The VoiceOver MCP could not shut down cleanly.",e),process.
exitCode=1})}process.stdin.once("end",Iy);process.once("SIGINT",Iy);process.once("SIGTERM",Iy);
/*! Bundled license information:

@modelcontextprotocol/server/dist/src-DdvbAHrR.mjs:
  (*!
  * content-type
  * Copyright(c) 2015 Douglas Christopher Wilson
  * MIT Licensed
  *)
*/
