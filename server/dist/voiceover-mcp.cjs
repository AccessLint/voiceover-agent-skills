"use strict";var Ow=Object.create;var Ud=Object.defineProperty;var jw=Object.getOwnPropertyDescriptor;var Nw=Object.getOwnPropertyNames;var Cw=Object.getPrototypeOf,Aw=Object.prototype.hasOwnProperty;var Gt=(e,t)=>{for(var n in t)Ud(e,n,{get:t[n],enumerable:!0})},Dw=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="func\
tion")for(let r of Nw(t))!Aw.call(e,r)&&r!==n&&Ud(e,r,{get:()=>t[r],enumerable:!(i=jw(t,r))||i.enumerable});return e};var Mw=(e,t,n)=>(n=e!=null?Ow(Cw(e)):{},Dw(t||!e||!e.__esModule?Ud(n,"default",{value:e,enumerable:!0}):n,e));var qw=Object.create,fs=Object.defineProperty,Uw=Object.getOwnPropertyDescriptor,Lw=Object.getOwnPropertyNames,Vw=Object.
getPrototypeOf,Zw=Object.prototype.hasOwnProperty,G=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Ty=(e,t)=>{let n={};
for(var i in e)fs(n,i,{get:e[i],enumerable:!0});return t&&fs(n,Symbol.toStringTag,{value:"Module"}),n},Fw=(e,t,n,i)=>{if(t&&
typeof t=="object"||typeof t=="function")for(var r=Lw(t),o=0,a=r.length,s;o<a;o++)s=r[o],!Zw.call(e,s)&&s!==n&&fs(e,s,{get:(c=>t[c]).
bind(null,s),enumerable:!(i=Uw(t,s))||i.enumerable});return e},hs=(e,t,n)=>(n=e!=null?qw(Vw(e)):{},Fw(t||!e||!e.__esModule?
fs(n,"default",{value:e,enumerable:!0}):n,e));var Jw=new Set(["https://json-schema.org/draft/2020-12/schema","http://json-schema.org/draft/2020-12/schema"]),xy=new Set(
["https://json-schema.org/draft/2019-09/schema","http://json-schema.org/draft/2019-09/schema"]),Hw=new Set(["https://jso\
n-schema.org/draft-07/schema","http://json-schema.org/draft-07/schema"]),Bw=new Set(["https://json-schema.org/draft-06/s\
chema","http://json-schema.org/draft-06/schema"]);function Oy(e){return typeof e=="string"&&xy.has(e.replace(/#$/,""))}function jy(e,t){
if(!("$schema"in e)||typeof e.$schema!="string")return"2020-12";let n=e.$schema.replace(/#$/,"");if(Jw.has(n))return"202\
0-12";if(xy.has(n))return"2019-09";if(Hw.has(n)||Bw.has(n))return"draft-7";throw new Error(`JSON Schema declares an unsu\
pported dialect ("$schema": "${e.$schema.slice(0,200)}"). The default validator supports JSON Schema 2020-12, 2019-09, d\
raft-07, and draft-06; ${t}`)}var Ve={};Gt(Ve,{$brand:()=>Qd,$input:()=>If,$output:()=>kf,INVALID:()=>dt,NEVER:()=>Ri,TimePrecision:()=>Mf,ZodAny:()=>$g,
ZodArray:()=>kg,ZodBase64:()=>du,ZodBase64URL:()=>mu,ZodBigInt:()=>bo,ZodBigIntFormat:()=>hu,ZodBoolean:()=>_o,ZodCIDRv4:()=>uu,
ZodCIDRv6:()=>lu,ZodCUID:()=>ru,ZodCUID2:()=>nu,ZodCatch:()=>Fg,ZodCodec:()=>da,ZodCompileAsyncError:()=>Nt,ZodCompileUnsupportedError:()=>Re,
ZodCreditCard:()=>gg,ZodCustom:()=>ma,ZodCustomStringFormat:()=>dn,ZodDate:()=>aa,ZodDefault:()=>Mg,ZodDiscriminatedUnion:()=>Rg,
ZodE164:()=>pu,ZodEmail:()=>Xc,ZodEmoji:()=>eu,ZodEnum:()=>ho,ZodError:()=>mP,ZodExactOptional:()=>_u,ZodFile:()=>Ng,ZodFirstPartyTypeKind:()=>nv,
ZodFunction:()=>Qg,ZodGUID:()=>Qc,ZodIBAN:()=>vg,ZodIPv4:()=>su,ZodIPv6:()=>cu,ZodISODate:()=>zr,ZodISODateTime:()=>Sr,ZodISODuration:()=>kr,
ZodISOTime:()=>wr,ZodInstanceOf:()=>rv,ZodIntersection:()=>Pg,ZodIssueCode:()=>ov,ZodJWT:()=>fu,ZodKSUID:()=>au,ZodLazy:()=>Xg,
ZodLiteral:()=>jg,ZodMAC:()=>hg,ZodMap:()=>xg,ZodNaN:()=>Hg,ZodNanoID:()=>tu,ZodNever:()=>zg,ZodNonOptional:()=>bu,ZodNull:()=>bg,
ZodNullable:()=>Dg,ZodNumber:()=>yo,ZodNumberFormat:()=>mn,ZodObject:()=>sa,ZodOptional:()=>ua,ZodPipe:()=>la,ZodPrefault:()=>Ug,
ZodPreprocess:()=>Bg,ZodPromise:()=>Yg,ZodReadonly:()=>Kg,ZodRealError:()=>_t,ZodRecord:()=>fo,ZodSet:()=>Og,ZodString:()=>go,
ZodStringFormat:()=>De,ZodSuccess:()=>Zg,ZodSymbol:()=>yg,ZodTemplateLiteral:()=>Wg,ZodTransform:()=>Cg,ZodTuple:()=>Eg,
ZodType:()=>we,ZodULID:()=>ou,ZodURL:()=>ia,ZodUUID:()=>Zt,ZodUndefined:()=>_g,ZodUnion:()=>ca,ZodUnknown:()=>Sg,ZodVoid:()=>wg,
ZodXID:()=>iu,ZodXor:()=>Ig,_ZodString:()=>Wc,_default:()=>qg,_function:()=>aS,any:()=>gu,array:()=>M,base64:()=>S$,base64url:()=>z$,
bigint:()=>D$,boolean:()=>oe,catch:()=>Jg,check:()=>sS,cidrv4:()=>b$,cidrv6:()=>$$,clone:()=>Ne,codec:()=>rS,coerce:()=>ha,
compile:()=>Tf,config:()=>Fe,core:()=>er,creditCard:()=>k$,cuid:()=>m$,cuid2:()=>p$,currencyCode:()=>x$,custom:()=>cS,date:()=>Z$,
decode:()=>cg,decodeAsync:()=>lg,deepPartial:()=>bS,describe:()=>uS,discriminatedUnion:()=>Ir,e164:()=>w$,email:()=>Yc,emoji:()=>l$,
encode:()=>sg,encodeAsync:()=>ug,endsWith:()=>ro,enum:()=>he,exactOptional:()=>Ag,file:()=>Y$,flattenError:()=>Pi,float32:()=>j$,
float64:()=>N$,formatError:()=>Ei,fromJSONSchema:()=>yS,function:()=>aS,getDiscriminatedOption:()=>Yp,getErrorMap:()=>gP,
globalRegistry:()=>rt,gt:()=>Lt,gte:()=>wt,guid:()=>o$,hash:()=>O$,hex:()=>T$,hostname:()=>E$,httpUrl:()=>u$,iban:()=>I$,
includes:()=>eo,input:()=>SS,instanceof:()=>dS,int:()=>Kc,int32:()=>C$,int64:()=>M$,intersection:()=>At,invertCodec:()=>nS,
ipv4:()=>v$,ipv6:()=>_$,iso:()=>Tt,json:()=>pS,jwt:()=>R$,keyof:()=>F$,ksuid:()=>g$,lazy:()=>Rr,length:()=>sn,literal:()=>q,
locales:()=>Gi,looseObject:()=>pe,looseRecord:()=>K$,lowercase:()=>Yn,lt:()=>Ut,lte:()=>zt,mac:()=>y$,map:()=>G$,maxLength:()=>an,
maxSize:()=>yr,memoizer:()=>Bi,meta:()=>lS,mime:()=>oo,minLength:()=>Qt,minSize:()=>Vt,multipleOf:()=>vr,nan:()=>tS,nanoid:()=>d$,
nativeEnum:()=>X$,negative:()=>Mc,never:()=>vu,nonnegative:()=>Uc,nonoptional:()=>Vg,nonpositive:()=>qc,normalize:()=>io,
null:()=>Ft,nullable:()=>oa,nullish:()=>Q$,number:()=>W,object:()=>T,optional:()=>ce,output:()=>zS,overwrite:()=>Ct,parse:()=>og,
parseAsync:()=>ig,partialRecord:()=>B$,pipe:()=>Gc,positive:()=>Dc,prefault:()=>Lg,preprocess:()=>tr,prettifyError:()=>om,
promise:()=>iS,properties:()=>no,property:()=>Lc,readonly:()=>Gg,record:()=>ne,refine:()=>ev,regex:()=>Xn,regexes:()=>Et,
registry:()=>mc,safeDecode:()=>mg,safeDecodeAsync:()=>fg,safeEncode:()=>dg,safeEncodeAsync:()=>pg,safeParse:()=>na,safeParseAsync:()=>ag,
set:()=>W$,setErrorMap:()=>hP,size:()=>on,slugify:()=>uo,startsWith:()=>to,strictObject:()=>J$,string:()=>m,stringFormat:()=>P$,
stringbool:()=>mS,success:()=>eS,superRefine:()=>tv,symbol:()=>U$,templateLiteral:()=>oS,toJSONSchema:()=>un,toLowerCase:()=>so,
toUpperCase:()=>co,toZod:()=>vi,transform:()=>yu,treeifyError:()=>nm,trim:()=>ao,tuple:()=>Tg,uint32:()=>A$,uint64:()=>q$,
ulid:()=>f$,undefined:()=>L$,union:()=>ie,unknown:()=>ue,uppercase:()=>Qn,url:()=>vo,util:()=>F,uuid:()=>i$,uuidv4:()=>a$,
uuidv6:()=>s$,uuidv7:()=>c$,validate:()=>Ti,validateAsync:()=>xi,void:()=>V$,withParser:()=>pc,xid:()=>h$,xor:()=>H$});var er={};Gt(er,{$ZodAny:()=>Zp,$ZodArray:()=>Gp,$ZodAsyncError:()=>vt,$ZodBase64:()=>xp,$ZodBase64URL:()=>Op,$ZodBigInt:()=>Ys,
$ZodBigIntFormat:()=>qp,$ZodBoolean:()=>Li,$ZodCIDRv4:()=>Ep,$ZodCIDRv6:()=>Tp,$ZodCUID:()=>vp,$ZodCUID2:()=>yp,$ZodCatch:()=>hf,
$ZodCheck:()=>Me,$ZodCheckBigIntFormat:()=>Fm,$ZodCheckEndsWith:()=>rp,$ZodCheckGreaterThan:()=>As,$ZodCheckIncludes:()=>ep,
$ZodCheckLengthEquals:()=>Wm,$ZodCheckLessThan:()=>Cs,$ZodCheckLowerCase:()=>Ym,$ZodCheckMaxLength:()=>Km,$ZodCheckMaxSize:()=>Jm,
$ZodCheckMimeType:()=>ip,$ZodCheckMinLength:()=>Gm,$ZodCheckMinSize:()=>Hm,$ZodCheckMultipleOf:()=>Vm,$ZodCheckNumberFormat:()=>Zm,
$ZodCheckOverwrite:()=>ap,$ZodCheckProperties:()=>op,$ZodCheckProperty:()=>np,$ZodCheckRegex:()=>Xm,$ZodCheckSizeEquals:()=>Bm,
$ZodCheckStartsWith:()=>tp,$ZodCheckStringFormat:()=>Hn,$ZodCheckUpperCase:()=>Qm,$ZodCodec:()=>Zi,$ZodCreditCard:()=>Np,
$ZodCustom:()=>Sf,$ZodCustomStringFormat:()=>Dp,$ZodCyclicError:()=>ic,$ZodDate:()=>Bp,$ZodDefault:()=>df,$ZodDiscriminatedUnion:()=>Qp,
$ZodE164:()=>jp,$ZodEmail:()=>dp,$ZodEmoji:()=>hp,$ZodEncodeError:()=>hr,$ZodEnum:()=>of,$ZodError:()=>rm,$ZodExactOptional:()=>uf,
$ZodFile:()=>sf,$ZodFunction:()=>bf,$ZodGUID:()=>up,$ZodIBAN:()=>Cp,$ZodIPv4:()=>Ip,$ZodIPv6:()=>Rp,$ZodISODate:()=>zp,$ZodISODateTime:()=>Sp,
$ZodISODuration:()=>kp,$ZodISOTime:()=>wp,$ZodIntersection:()=>ef,$ZodJWT:()=>Ap,$ZodKSUID:()=>$p,$ZodLazy:()=>Fi,$ZodLiteral:()=>af,
$ZodMAC:()=>Pp,$ZodMap:()=>rf,$ZodNaN:()=>gf,$ZodNanoID:()=>gp,$ZodNever:()=>Jp,$ZodNonOptional:()=>pf,$ZodNull:()=>Vp,$ZodNullable:()=>lf,
$ZodNumber:()=>Xs,$ZodNumberFormat:()=>Mp,$ZodObject:()=>f_,$ZodObjectJIT:()=>Wp,$ZodOptional:()=>ec,$ZodPipe:()=>tc,$ZodPrefault:()=>mf,
$ZodPreprocess:()=>vf,$ZodPromise:()=>$f,$ZodReadonly:()=>yf,$ZodRealError:()=>yt,$ZodRecord:()=>tf,$ZodRegistry:()=>dc,
$ZodSet:()=>nf,$ZodString:()=>en,$ZodStringFormat:()=>Ce,$ZodSuccess:()=>ff,$ZodSymbol:()=>Up,$ZodTemplateLiteral:()=>_f,
$ZodTransform:()=>cf,$ZodTuple:()=>Qs,$ZodType:()=>_e,$ZodULID:()=>_p,$ZodURL:()=>fp,$ZodUUID:()=>lp,$ZodUndefined:()=>Lp,
$ZodUnion:()=>Vi,$ZodUnknown:()=>Fp,$ZodVoid:()=>Hp,$ZodXID:()=>bp,$ZodXor:()=>Xp,$brand:()=>Qd,$constructor:()=>N,$input:()=>If,
$output:()=>kf,Doc:()=>Qr,INVALID:()=>dt,JSONSchema:()=>t$,JSONSchemaGenerator:()=>Jc,NEVER:()=>Ri,TimePrecision:()=>Mf,
URL_BAD_FORMAT:()=>mp,URL_UNPARSEABLE:()=>Ai,ZodCompileAsyncError:()=>Nt,ZodCompileUnsupportedError:()=>Re,_any:()=>th,_array:()=>ch,
_base64:()=>jc,_base64url:()=>Nc,_bigint:()=>Kf,_boolean:()=>Hf,_catch:()=>eP,_check:()=>qb,_cidrv4:()=>xc,_cidrv6:()=>Oc,
_coercedBigint:()=>Gf,_coercedBoolean:()=>Bf,_coercedDate:()=>ah,_coercedNumber:()=>Uf,_coercedString:()=>Nf,_creditCard:()=>Af,
_cuid:()=>wc,_cuid2:()=>kc,_custom:()=>lh,_date:()=>ih,_decode:()=>ws,_decodeAsync:()=>Is,_default:()=>XR,_discriminatedUnion:()=>qR,
_e164:()=>Cc,_email:()=>gc,_emoji:()=>Sc,_encode:()=>zs,_encodeAsync:()=>ks,_endsWith:()=>ro,_enum:()=>JR,_file:()=>uh,_float32:()=>Vf,
_float64:()=>Zf,_gt:()=>Lt,_gte:()=>wt,_guid:()=>vc,_iban:()=>Df,_includes:()=>eo,_int:()=>Lf,_int32:()=>Ff,_int64:()=>Wf,
_intersection:()=>UR,_ipv4:()=>Ec,_ipv6:()=>Tc,_isoDate:()=>Yi,_isoDateTime:()=>Xi,_isoDuration:()=>ea,_isoTime:()=>Qi,_jwt:()=>Ac,
_ksuid:()=>Pc,_lazy:()=>oP,_length:()=>sn,_literal:()=>BR,_lowercase:()=>Yn,_lt:()=>Ut,_lte:()=>zt,_mac:()=>Cf,_map:()=>ZR,
_max:()=>zt,_maxLength:()=>an,_maxSize:()=>yr,_mime:()=>oo,_min:()=>wt,_minLength:()=>Qt,_minSize:()=>Vt,_multipleOf:()=>vr,
_nan:()=>sh,_nanoid:()=>zc,_nativeEnum:()=>HR,_negative:()=>Mc,_never:()=>nh,_nonnegative:()=>Uc,_nonoptional:()=>YR,_nonpositive:()=>qc,
_normalize:()=>io,_null:()=>eh,_nullable:()=>WR,_number:()=>qf,_optional:()=>GR,_overwrite:()=>Ct,_parse:()=>Vn,_parseAsync:()=>Zn,
_pipe:()=>tP,_positive:()=>Dc,_promise:()=>iP,_properties:()=>no,_property:()=>Lc,_readonly:()=>rP,_record:()=>VR,_refine:()=>dh,
_regex:()=>Xn,_safeDecode:()=>Ps,_safeDecodeAsync:()=>Ts,_safeEncode:()=>Rs,_safeEncodeAsync:()=>Es,_safeParse:()=>Fn,_safeParseAsync:()=>Jn,
_set:()=>FR,_size:()=>on,_slugify:()=>uo,_startsWith:()=>to,_string:()=>jf,_stringFormat:()=>cn,_stringbool:()=>hh,_success:()=>QR,
_superRefine:()=>mh,_symbol:()=>Yf,_templateLiteral:()=>nP,_toLowerCase:()=>so,_toUpperCase:()=>co,_transform:()=>KR,_trim:()=>ao,
_tuple:()=>LR,_uint32:()=>Jf,_uint64:()=>Xf,_ulid:()=>Ic,_undefined:()=>Qf,_union:()=>DR,_unknown:()=>rh,_uppercase:()=>Qn,
_url:()=>Wi,_uuid:()=>yc,_uuidv4:()=>_c,_uuidv6:()=>bc,_uuidv7:()=>$c,_void:()=>oh,_xid:()=>Rc,_xor:()=>MR,base64Charset:()=>Hs,
base64urlCharset:()=>Ui,canParseURL:()=>pp,clone:()=>Ne,compile:()=>Tf,compileFn:()=>fc,config:()=>Fe,createStandardJSONSchemaMethod:()=>lo,
createToJSONSchemaMethod:()=>vh,decode:()=>M0,decodeAsync:()=>U0,describe:()=>ph,encode:()=>D0,encodeAsync:()=>q0,extractDefs:()=>br,
finalize:()=>$r,flattenError:()=>Pi,formatError:()=>Ei,getDiscriminatedOption:()=>Yp,globalConfig:()=>Ye,globalRegistry:()=>rt,
handleUnrepresentable:()=>Ge,initializeContext:()=>_r,isBackEdge:()=>sc,isRecursiveSchema:()=>ac,isValidBase64:()=>qi,isValidBase64URL:()=>Bs,
isValidCIDRv6:()=>Js,isValidCreditCard:()=>Ks,isValidIBAN:()=>Gs,isValidIPv6:()=>Mi,isValidJWT:()=>Ws,locales:()=>Gi,memoizer:()=>Bi,
mergeValues:()=>Bn,meta:()=>fh,parse:()=>$s,parseAsync:()=>Ss,parseURLObject:()=>d_,prettifyError:()=>om,process:()=>Ae,
processSchema:()=>Ae,regexes:()=>Et,registry:()=>mc,safeDecode:()=>V0,safeDecodeAsync:()=>F0,safeEncode:()=>L0,safeEncodeAsync:()=>Z0,
safeParse:()=>O0,safeParseAsync:()=>j0,standardProps:()=>Ls,stripTabAndNewline:()=>Di,toDotPath:()=>Fy,toJSONSchema:()=>un,
toZod:()=>vi,treeifyError:()=>nm,urlHostnameOk:()=>Zs,urlProtocolOk:()=>Fs,util:()=>F,validate:()=>Ti,validateAsync:()=>xi,
validateURL:()=>Vs,version:()=>sp,withParser:()=>pc});var F={};Gt(F,{BIGINT_FORMAT_RANGES:()=>Si,CONSTANT_CATCH:()=>_s,Class:()=>Zd,NUMBER_FORMAT_RANGES:()=>$i,aborted:()=>lt,
allowsEval:()=>Hd,assert:()=>Yw,assertEqual:()=>Kw,assertIs:()=>Ww,assertNever:()=>Xw,assertNotEqual:()=>Gw,assignProp:()=>tt,
attachSchema:()=>zi,base64ToUint8Array:()=>My,base64urlToUint8Array:()=>v0,cached:()=>Mn,captureStackTrace:()=>vs,cleanEnum:()=>g0,
cleanRegex:()=>Xt,clone:()=>Ne,cloneDef:()=>t0,codePointLength:()=>Xr,constantCatch:()=>Xd,createTransparentProxy:()=>s0,
defineLazy:()=>Fd,defineLazyInternal:()=>ke,derived:()=>$0,esc:()=>ut,escapeRegex:()=>Pt,explicitlyAborted:()=>Gd,extend:()=>l0,
finalizeIssue:()=>gt,floatSafeRemainder:()=>yi,getElementAtPath:()=>r0,getEnumValues:()=>An,getLengthableOrigin:()=>ki,getParsedType:()=>a0,
getSizableOrigin:()=>wi,hexToUint8Array:()=>_0,hide:()=>Ii,installLazyProp:()=>k0,isObject:()=>Wr,isPlainObject:()=>Rt,issue:()=>Ln,
joinValues:()=>A,jsonStringifyReplacer:()=>Dn,members:()=>Wd,merge:()=>m0,mergeDefs:()=>jt,normalizeParams:()=>X,nullish:()=>gs,
numKeys:()=>i0,objectClone:()=>Qw,omit:()=>u0,optionalKeys:()=>Kd,own:()=>fr,parsedType:()=>B,partial:()=>p0,pick:()=>c0,
prefixIssues:()=>ht,primitiveTypes:()=>Bd,promiseAllObject:()=>n0,propertyKeyTypes:()=>bi,randomString:()=>o0,rawShape:()=>qn,
required:()=>f0,safeExtend:()=>d0,shallowClone:()=>_i,sizeCaps:()=>Un,slugify:()=>Jd,stringifyPrimitive:()=>J,toZod:()=>vi,
uint8ArrayToBase64:()=>qy,uint8ArrayToBase64url:()=>y0,uint8ArrayToHex:()=>b0,unwrapMessage:()=>Cn});function Kw(e){return e}function Gw(e){return e}function vi(){return e=>e}function Ww(e){}function Xw(e){throw new Error(
"Unexpected value in exhaustive check")}function Yw(e){}function An(e){let t=Object.values(e).filter(i=>typeof i=="numbe\
r");return Object.entries(e).filter(([i,r])=>t.indexOf(+i)===-1).map(([i,r])=>r)}function A(e,t="|"){return e.map(n=>J(n)).
join(t)}function Dn(e,t){return typeof t=="bigint"?t.toString():t}var Vd=class{constructor(t){this._getter=t,this._value=
void 0}get value(){let t=this._getter;return t!==void 0&&(this._value=t(),this._getter=void 0),this._value}};function Mn(e){
return new Vd(e)}function gs(e){return e==null}function Xt(e){let t=e.startsWith("^")?1:0,n=e.endsWith("$")?e.length-1:e.
length;return e.slice(t,n)}function yi(e,t){let n=e/t,i=Math.round(n),r=4*Number.EPSILON*Math.max(Math.abs(n),1);return Math.
abs(n-i)<r?0:n-i}var Ny=Symbol("evaluating");function Fd(e,t,n){let i;Object.defineProperty(e,t,{get(){if(i!==Ny)return i===
void 0&&(i=Ny,i=n()),i},set(r){Object.defineProperty(e,t,{value:r})},configurable:!0})}function Qw(e){return Object.create(
Object.getPrototypeOf(e),Object.getOwnPropertyDescriptors(e))}function tt(e,t,n){Object.defineProperty(e,t,{value:n,writable:!0,
enumerable:!0,configurable:!0})}function qn(e){let t=Object.getOwnPropertyDescriptor(e,"shape");return t?.get?t.get.raw:
t?.value}function Wt(e){return qn(e._zod.def)??e._zod.def.shape}function Cy(e,t,n){Object.defineProperty(e,t,{get(){let i=n();
return tt(this,t,i),i},enumerable:!0,configurable:!0})}function Ay(e,t,n){t in e?tt(e,t,n):e[t]=n}function Gr(e,t,n,i){let r=Wt(
t);for(let o of n){let a=Object.getOwnPropertyDescriptor(r,o);a.enumerable&&(a.get?Cy(e,o,()=>{let s=t._zod.def.shape[o];
return i?i(s,o):s}):Ay(e,o,i?i(a.value,o):a.value))}}function e0(e,t){for(let n of Reflect.ownKeys(t)){let i=Object.getOwnPropertyDescriptor(
t,n);i.enumerable&&(i.get?Cy(e,n,()=>t[n]):Ay(e,n,i.value))}}function jt(...e){let t={};for(let n of e){let i=Object.getOwnPropertyDescriptors(
n);Object.assign(t,i)}return Object.defineProperties({},t)}function t0(e){return jt(e._zod.def)}function r0(e,t){return t?
t.reduce((n,i)=>n?.[i],e):e}function n0(e){let t=Object.keys(e),n=t.map(i=>e[i]);return Promise.all(n).then(i=>{let r={};
for(let o=0;o<t.length;o++)r[t[o]]=i[o];return r})}function o0(e=10){let t="abcdefghijklmnopqrstuvwxyz",n="";for(let i=0;i<
e;i++)n+=t[Math.floor(Math.random()*t.length)];return n}function ut(e){return JSON.stringify(e)}function Jd(e){return e.
toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}var vs="captureStackTrace"in
Error?Error.captureStackTrace:(...e)=>{};function Wr(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}var Hd=Mn(
()=>{if(Ye.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{let e=Function;return new e(
""),!0}catch{return!1}});function Rt(e){if(Wr(e)===!1)return!1;let t=e.constructor;if(t===void 0||typeof t!="function")return!0;
let n=t.prototype;return!(Wr(n)===!1||Object.prototype.hasOwnProperty.call(n,"isPrototypeOf")===!1)}function _i(e){return Rt(
e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}function i0(e){let t=0;for(let n in e)
Object.prototype.hasOwnProperty.call(e,n)&&t++;return t}var a0=e=>{let t=typeof e;switch(t){case"undefined":return"undef\
ined";case"string":return"string";case"number":return Number.isNaN(e)?"nan":"number";case"boolean":return"boolean";case"\
function":return"function";case"bigint":return"bigint";case"symbol":return"symbol";case"object":return Array.isArray(e)?
"array":e===null?"null":e.then&&typeof e.then=="function"&&e.catch&&typeof e.catch=="function"?"promise":typeof Map<"u"&&
e instanceof Map?"map":typeof Set<"u"&&e instanceof Set?"set":typeof Date<"u"&&e instanceof Date?"date":typeof File<"u"&&
e instanceof File?"file":"object";default:throw new Error(`Unknown data type: ${t}`)}},bi=new Set(["string","number","sy\
mbol"]),Bd=new Set(["string","number","bigint","boolean","symbol","undefined"]);function Pt(e){return e.replace(/[.*+?^${}()|[\]\\]/g,
"\\$&")}function Ne(e,t,n){let i=new e._zod.constr(t??e._zod.def);return(!t||n?.parent)&&(i._zod.parent=e),i}function X(e){
let t=e;if(!t)return{};if(typeof t=="string")return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw new Error(
"Cannot specify both `message` and `error` params");t.error=t.message}return delete t.message,typeof t.error=="string"?{
...t,error:()=>t.error}:t}function s0(e){let t;return new Proxy({},{get(n,i,r){return t??(t=e()),Reflect.get(t,i,r)},set(n,i,r,o){
return t??(t=e()),Reflect.set(t,i,r,o)},has(n,i){return t??(t=e()),Reflect.has(t,i)},deleteProperty(n,i){return t??(t=e()),
Reflect.deleteProperty(t,i)},ownKeys(n){return t??(t=e()),Reflect.ownKeys(t)},getOwnPropertyDescriptor(n,i){return t??(t=
e()),Reflect.getOwnPropertyDescriptor(t,i)},defineProperty(n,i,r){return t??(t=e()),Reflect.defineProperty(t,i,r)}})}function J(e){
return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function Kd(e){return Object.keys(e).filter(
t=>e[t]._zod.optin!==void 0&&e[t]._zod.optout==="optional")}var $i={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],
int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.
MAX_VALUE,Number.MAX_VALUE]},Si={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),
BigInt("18446744073709551615")]};function c0(e,t){let n=e._zod.def,i=n.checks;if(i&&i.length>0)throw new Error(".pick() \
cannot be used on object schemas containing refinements");let o={};return Gr(o,e,ys(e,t)),Ne(e,jt(n,{shape:o,checks:[]}))}
function ys(e,t){let n=Wt(e),i=[];for(let r of Reflect.ownKeys(t)){if(!Object.getOwnPropertyDescriptor(n,r)?.enumerable)
throw new Error(`Unrecognized key: "${String(r)}"`);t[r]&&i.push(r)}return i}function u0(e,t){let n=e._zod.def,i=n.checks;
if(i&&i.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");let o=new Set(ys(e,t)),
a={};return Gr(a,e,Reflect.ownKeys(Wt(e)).filter(s=>!o.has(s))),Ne(e,jt(n,{shape:a,checks:[]}))}function l0(e,t){if(!Rt(
t))throw new Error("Invalid input to extend: expected a plain object");let n=e._zod.def.checks;if(n&&n.length>0){let r=Wt(
e);for(let o of Reflect.ownKeys(t))if(Object.getOwnPropertyDescriptor(r,o)!==void 0)throw new Error("Cannot overwrite ke\
ys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Ne(e,jt(e._zod.def,{shape:Dy(e,t)}))}
function Dy(e,t){let n={};return Gr(n,e,Reflect.ownKeys(Wt(e))),e0(n,t),n}function d0(e,t){if(!Rt(t))throw new Error("In\
valid input to safeExtend: expected a plain object");return Ne(e,jt(e._zod.def,{shape:Dy(e,t)}))}function m0(e,t){if(!t?.
_zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .saf\
eExtend() instead.");let n={};Gr(n,e,Reflect.ownKeys(Wt(e))),Gr(n,t,Reflect.ownKeys(Wt(t)));let i=jt(e._zod.def,{shape:n,
get catchall(){return t._zod.def.catchall},checks:t._zod.def.checks??[]});return Ne(e,i)}function p0(e,t,n,i="partial"){
let o=t._zod.def.checks;if(o&&o.length>0)throw new Error(`.${i}() cannot be used on object schemas containing refinement\
s`);let s=n?new Set(ys(t,n)):void 0,c={};return Gr(c,t,Reflect.ownKeys(Wt(t)),e&&((u,l)=>s&&!s.has(l)?u:new e({type:"opt\
ional",innerType:u}))),Ne(t,jt(t._zod.def,{shape:c,checks:[]}))}function f0(e,t,n){let i=n?new Set(ys(t,n)):void 0,r={};
return Gr(r,t,Reflect.ownKeys(Wt(t)),(o,a)=>i&&!i.has(a)?o:new e({type:"nonoptional",innerType:o})),Ne(t,jt(t._zod.def,{
shape:r}))}function lt(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue!==!0)
return!0;return!1}function Gd(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue===
!1)return!0;return!1}function ht(e,t){return t.map(n=>{var i;return(i=n).path??(i.path=[]),n.path.unshift(e),n})}function Cn(e){
return typeof e=="string"?e:e?.message}function Un(e){let t=[];for(let n of e??[]){let i=n._zod.def;if(!/_(length|size)$|_equals$/.
test(i.check))break;let r=i.maximum??i.length??i.size;r>=0&&t.push([r,n])}return t}function zi(e,t,n){var i;for(let r=t;r<
e.length;r++)(i=e[r]).schema??(i.schema=n)}function gt(e,t,n){var i;let r=e.inst?._zod?.traits;r?.has("$ZodType")&&(r.has(
"$ZodCheck")?(i=e).schema??(i.schema=e.inst):e.schema=e.inst);let o=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,a=e.
message?e.message:Cn(e.inst?._zod.def?.error?.(e))??Cn(o?.(e))??Cn(t?.error?.(e))??Cn(n.customError?.(e))??Cn(n.localeError?.(
e))??"Invalid input",s={};for(let c of Object.keys(e))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__prot\
o__"||(s[c]=e[c]);return s.path??(s.path=[]),s.message=a,t?.reportInput&&(s.input=e.input),s}function wi(e){return e instanceof
Set?"set":e instanceof Map?"map":e instanceof File?"file":"unknown"}var h0=/[\uD800-\uDBFF]/;function Xr(e){let t=e.length;
if(!h0.test(e))return t;let n=t;for(let i=0;i<t-1;i++)(e.charCodeAt(i)&64512)===55296&&(e.charCodeAt(i+1)&64512)===56320&&
(n--,i++);return n}function ki(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function B(e){let t=typeof e;
switch(t){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))
return"array";let n=e;if(n&&Object.getPrototypeOf(n)!==Object.prototype&&"constructor"in n&&n.constructor)return n.constructor.
name}}return t}function Ln(...e){let[t,n,i]=e;return typeof t=="string"?{message:t,code:"custom",input:n,inst:i}:{...t}}
function g0(e){return Object.entries(e).filter(([t,n])=>Number.isNaN(Number.parseInt(t,10))).map(t=>t[1])}function My(e){
let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n}function qy(e){let t="";
for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return btoa(t)}function v0(e){let t=e.replace(/-/g,"+").replace(
/_/g,"/"),n="=".repeat((4-t.length%4)%4);return My(t+n)}function y0(e){return qy(e).replace(/\+/g,"-").replace(/\//g,"_").
replace(/=/g,"")}function _0(e){let t=e.replace(/^0x/,"");if(t.length%2!==0)throw new Error("Invalid hex string length");
let n=new Uint8Array(t.length/2);for(let i=0;i<t.length;i+=2)n[i/2]=Number.parseInt(t.slice(i,i+2),16);return n}function b0(e){
return Array.from(e).map(t=>t.toString(16).padStart(2,"0")).join("")}var Zd=class{constructor(...t){}};function Wd(e,t){
for(let n in t){let i=Object.getOwnPropertyDescriptor(t,n);i.get?Object.defineProperty(e,n,{...i,enumerable:!1}):S0(e,n,
i.value)}}function fr(e,t,n,i=!0){return Object.defineProperty(e,t,{configurable:!0,writable:!0,enumerable:i,value:n}),n}
function Ii(e,t,n){return fr(e,t,n,!1)}function $0(e,t){for(let n in e){let i=e[n];Object.defineProperty(t,n,{configurable:!0,
enumerable:!0,get(){return fr(this,n,i(this))},set(r){fr(this,n,r)}})}return t}function S0(e,t,n){Object.defineProperty(
e,t,{configurable:!0,get(){return this==null?n:fr(this,t,n.bind(this))},set(i){fr(this,t,i)}})}function z0(e,t){let n=Object.
getPrototypeOf(e);return t in n?void 0:n}var Ld,pr=!1,w0={configurable:!0,get(){pr=!0}};function ke(e,t,n){let i=Object.
getPrototypeOf(e._zod);if(t in i&&Ld!==e._zod){Ld=void 0;return}Ld=e._zod,Object.defineProperty(i,t,{configurable:!0,get(){
Object.defineProperty(this,t,w0);let r=pr;pr=!1;try{let o=n(this);return pr?delete this[t]:Object.defineProperty(this,t,
{configurable:!0,writable:!0,value:o}),pr=pr||r,o}catch(o){throw delete this[t],pr=pr||r,o}},set(r){Object.defineProperty(
this,t,{configurable:!0,writable:!0,value:r})}})}function k0(e,t,n,i){let r=z0(e,t);r&&Object.defineProperty(r,t,{configurable:!0,
get(){let o={configurable:!0,writable:!0,enumerable:i,value:void 0};return Object.defineProperty(this,t,o),o.value=n(this),
Object.defineProperty(this,t,o),o.value},set(o){Object.defineProperty(this,t,{configurable:!0,writable:!0,enumerable:i,value:o})}})}
var _s="~constantCatch";function Xd(e){let t=()=>e;return t[_s]=!0,t}var Uy,Ri=Object.freeze({status:"aborted"}),Yd={value:void 0,enumerable:!1},Ly="captureStackTrace"in Error?Error:null;function I0(e){
let t=Ly;if(t){let n=t.stackTraceLimit;if(typeof n=="number"){try{t.stackTraceLimit=0}catch{return Ly=null,new e}try{return new e}finally{
t.stackTraceLimit=n}}}return new e}function N(e,t,n,i){let r={};function o(f){this.def=f,this.constr=d,this.traits=new Set}
o.prototype=r;let a=n,s=a&&new WeakSet;function c(f,h){if(f._zod){if(f._zod.traits.has(e))return}else{Yd.value=new o(h);
try{Object.defineProperty(f,"_zod",Yd)}finally{Yd.value=void 0}}if(f._zod.traits.add(e),t(f,h),s){let _=Object.getPrototypeOf(
f),b=f._zod.constr.prototype,g=_;for(;g&&g!==b;)g=Object.getPrototypeOf(g);let z=g??_;s.has(z)||(s.add(z),Wd(z,a))}let v=d.
prototype;for(let _ in v)Object.prototype.hasOwnProperty.call(v,_)&&(_ in f||(f[_]=v[_].bind(f)))}let u=i?.Parent??Object;
class l extends u{}Object.defineProperty(l,"name",{value:e});function d(f){let h=i?.Parent?I0(l):this;c(h,f);let v=h._zod.
deferred;if(v){for(let b of v)b();h._zod.deferred=void 0}let _=globalThis.__zod_globalConfig?.postProcessor;return _&&_(
h),h}return Object.defineProperty(d,"init",{value:c}),Object.defineProperty(d,Symbol.hasInstance,{value:f=>i?.Parent&&f instanceof
i.Parent?!0:f?._zod?.traits?.has(e)}),Object.defineProperty(d,"name",{value:e}),d}var Qd=Symbol("zod_brand"),vt=class extends Error{constructor(){
super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}},hr=class extends Error{constructor(t){
super(`Encountered unidirectional transform during encode: ${t}`),this.name="ZodEncodeError"}};(Uy=globalThis).__zod_globalConfig??
(Uy.__zod_globalConfig={});var Ye=globalThis.__zod_globalConfig;function Fe(e){return e&&Object.assign(Ye,e),Ye}function R0(){let e=this._zod;return e.message??(e.message=JSON.stringify(e.def,Dn,2)),e.message}function P0(e){this._zod.
message=e}var E0={get:R0,set:P0,enumerable:!0,configurable:!0},tm={value:void 0,enumerable:!1},Vy=new WeakSet([Object.prototype,
Error.prototype]),Zy=(e,t)=>{e.name="$ZodError",tm.value=t,Object.defineProperty(e,"issues",tm),tm.value=void 0,Object.defineProperty(
e,"message",E0);let n=Object.getPrototypeOf(e);Vy.has(n)||(Vy.add(n),Object.defineProperty(n,"toString",{configurable:!0,
enumerable:!1,get(){let i=()=>this.message;return Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0}),
i},set(i){Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0})}}))},rm=N("$ZodError",Zy),yt=N("$\
ZodError",Zy,void 0,{Parent:Error});function T0(e,t,n){return Object.prototype.hasOwnProperty.call(e,t)||(t==="__proto__"?
Object.defineProperty(e,t,{value:n(),writable:!0,enumerable:!0,configurable:!0}):e[t]=n()),e[t]}function Pi(e,t=n=>n.message){
let n={},i=[];for(let r of e.issues)r.path.length>0?T0(n,r.path[0],()=>[]).push(t(r)):i.push(t(r));return{formErrors:i,fieldErrors:n}}
function Ei(e,t=n=>n.message){let n={_errors:[]},i=(r,o=[])=>{for(let a of r.issues)if(a.code==="invalid_union"&&a.errors.
length)a.errors.map(s=>i({issues:s},[...o,...a.path]));else if(a.code==="invalid_key")i({issues:a.issues},[...o,...a.path]);else if(a.
code==="invalid_element")i({issues:a.issues},[...o,...a.path]);else{let s=[...o,...a.path];if(s.length===0)n._errors.push(
t(a));else{let c=n,u=0;for(;u<s.length;){let l=s[u],d=u===s.length-1;if(l==="_errors"){d&&c._errors.push(t(a)),u++;continue}
Object.prototype.hasOwnProperty.call(c,l)||Object.defineProperty(c,l,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});
let f=c[l];d&&f._errors.push(t(a)),c=f,u++}}}};return i(e),n}function nm(e,t=n=>n.message){let n={errors:[]},i=(r,o=[])=>{
var a;for(let s of r.issues)if(s.code==="invalid_union"&&s.errors.length)s.errors.map(c=>i({issues:c},[...o,...s.path]));else if(s.
code==="invalid_key")i({issues:s.issues},[...o,...s.path]);else if(s.code==="invalid_element")i({issues:s.issues},[...o,
...s.path]);else{let c=[...o,...s.path];if(c.length===0){n.errors.push(t(s));continue}let u=n,l=0;for(;l<c.length;){let d=c[l],
f=l===c.length-1;typeof d=="string"?(u.properties??(u.properties={}),Object.prototype.hasOwnProperty.call(u.properties,d)||
Object.defineProperty(u.properties,d,{value:{errors:[]},enumerable:!0,writable:!0,configurable:!0}),u=u.properties[d]):(u.
items??(u.items=[]),(a=u.items)[d]??(a[d]={errors:[]}),u=u.items[d]),f&&u.errors.push(t(s)),l++}}};return i(e),n}function Fy(e){
let t=[],n=e.map(i=>typeof i=="object"?i.key:i);for(let i of n)typeof i=="number"?t.push(`[${i}]`):typeof i=="symbol"?t.
push(`[${JSON.stringify(String(i))}]`):/[^\w$]/.test(i)?t.push(`[${JSON.stringify(i)}]`):(t.length&&t.push("."),t.push(i));
return t.join("")}function om(e){let t=[],n=[...e.issues].sort((i,r)=>(i.path??[]).length-(r.path??[]).length);for(let i of n)
t.push(`\u2716 ${i.message}`),i.path?.length&&t.push(`  \u2192 at ${Fy(i.path)}`);return t.join(`
`)}function bs(e,t){return{callee:t?.callee??e,Err:t?.Err}}var Vn=e=>{let t=(n,i,r,o)=>{let a=r?{...r,async:!1}:{async:!1},
s=n._zod.run({value:i,issues:[]},a);if(s instanceof Promise)throw new vt;if(s.issues.length){let c=new(o?.Err??e)(s.issues.
map(u=>gt(u,a,Fe())));throw vs(c,o?.callee??t),c}return s.value};return t},$s=Vn(yt),Zn=e=>{let t=async(n,i,r,o)=>{let a=r?
{...r,async:!0}:{async:!0},s=n._zod.run({value:i,issues:[]},a);if(s instanceof Promise&&(s=await s),s.issues.length){let c=new(o?.
Err??e)(s.issues.map(u=>gt(u,a,Fe())));throw vs(c,o?.callee??t),c}return s.value};return t},Ss=Zn(yt),Fn=e=>(t,n,i)=>{let r=i?
{...i,async:!1}:{async:!1},o=t._zod.run({value:n,issues:[]},r);if(o instanceof Promise)throw new vt;return o.issues.length?
Jy(e,o.issues,r):{success:!0,data:o.value}},O0=Fn(yt);function Jy(e,t,n){let i;return{success:!1,get error(){return i||(i=
new e(t.map(r=>gt(r,n,Fe()))),t=void 0,n=void 0),i},set error(r){i=r,t=void 0,n=void 0}}}var Jn=e=>async(t,n,i)=>{let r=i?
{...i,async:!0}:{async:!0},o=t._zod.run({value:n,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length?
Jy(e,o.issues,r):{success:!0,data:o.value}},j0=Jn(yt),N0=Symbol.for("zod.compile.invalid"),C0=Symbol.for("zod.compile.fa\
llback"),Ti=((e,t,n)=>{let i=e._zod.bag.validator;if(i!==void 0){if(i(t)!==N0)return!0;if(i.definite===!0&&n===void 0)return!1}
return A0(e,t,n)});function A0(e,t,n){let i=n?{...n,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},r=e._zod.bag.fallbackRun,
o;if(r?(i[C0]=!0,o=r({value:t,issues:[]},i)):o=e._zod.run({value:t,issues:[]},i),o instanceof Promise)throw new vt;return o.
issues.length===0}var xi=async(e,t,n)=>{let i=n?{...n,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0},r=e._zod.run({value:t,
issues:[]},i);return r instanceof Promise&&(r=await r),r.issues.length===0},zs=e=>{let t=Vn(e),n=(i,r,o,a)=>{let s=o?{...o,
direction:"backward"}:{direction:"backward"};return t(i,r,s,bs(n,a))};return n},D0=zs(yt),ws=e=>{let t=Vn(e),n=(i,r,o,a)=>t(
i,r,o,bs(n,a));return n},M0=ws(yt),ks=e=>{let t=Zn(e),n=async(i,r,o,a)=>{let s=o?{...o,direction:"backward"}:{direction:"\
backward"};return await t(i,r,s,bs(n,a))};return n},q0=ks(yt),Is=e=>{let t=Zn(e),n=async(i,r,o,a)=>await t(i,r,o,bs(n,a));
return n},U0=Is(yt),Rs=e=>(t,n,i)=>{let r=i?{...i,direction:"backward"}:{direction:"backward"};return Fn(e)(t,n,r)},L0=Rs(
yt),Ps=e=>(t,n,i)=>Fn(e)(t,n,i),V0=Ps(yt),Es=e=>async(t,n,i)=>{let r=i?{...i,direction:"backward"}:{direction:"backward"};
return Jn(e)(t,n,r)},Z0=Es(yt),Ts=e=>async(t,n,i)=>Jn(e)(t,n,i),F0=Ts(yt);var Et={};Gt(Et,{anyString:()=>xm,base64:()=>Sm,base64url:()=>zm,bigint:()=>jm,boolean:()=>Nm,browserEmail:()=>Y0,cidrv4:()=>bm,
cidrv6:()=>$m,creditCard:()=>xs,cuid:()=>am,cuid2:()=>sm,currencyCode:()=>Rm,date:()=>Pm,datetime:()=>Tm,domain:()=>km,duration:()=>pm,
e164:()=>Im,email:()=>hm,emoji:()=>gm,extendedDuration:()=>J0,guid:()=>fm,hex:()=>qm,hostname:()=>wm,html5Email:()=>G0,httpProtocol:()=>Oi,
iban:()=>Os,idnEmail:()=>X0,integer:()=>ji,ipv4:()=>vm,ipv6:()=>ym,ksuid:()=>lm,lowercase:()=>Dm,mac:()=>_m,md5_base64:()=>rk,
md5_base64url:()=>nk,md5_hex:()=>tk,nanoid:()=>dm,nanoidOfLength:()=>mm,null:()=>Cm,number:()=>Yt,rfc5322Email:()=>W0,sha1_base64:()=>ik,
sha1_base64url:()=>ak,sha1_hex:()=>ok,sha256_base64:()=>ck,sha256_base64url:()=>uk,sha256_hex:()=>sk,sha384_base64:()=>dk,
sha384_base64url:()=>mk,sha384_hex:()=>lk,sha512_base64:()=>fk,sha512_base64url:()=>hk,sha512_hex:()=>pk,string:()=>Om,time:()=>Em,
ulid:()=>cm,undefined:()=>Am,unicodeEmail:()=>Hy,uppercase:()=>Mm,uuid:()=>Yr,uuid4:()=>H0,uuid6:()=>B0,uuid7:()=>K0,xid:()=>um});var am=/^[cC][0-9a-z]{6,}$/,sm=/^[0-9a-z]+$/,cm=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,um=/^[0-9a-vA-V]{20}$/,lm=/^[A-Za-z0-9]{27}$/,
dm=/^[a-zA-Z0-9_-]{21}$/;function mm(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}var pm=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
J0=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
fm=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Yr=e=>e?new RegExp(`^([0-9a-fA-F]{8\
}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
H0=Yr(4),B0=Yr(6),K0=Yr(7),hm=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
G0=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
W0=/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
Hy=/^[^\s@"]{1,64}@[^\s@]{1,255}$/u,X0=Hy,Y0=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
Q0="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function gm(){return new RegExp(Q0,"u")}var vm=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
ym=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
_m=e=>{let t=Pt(e??":");return new RegExp(`^(?:[0-9A-F]{2}${t}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${t}){5}[0-9a-f]{2}$`)},bm=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
$m=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
Sm=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,zm=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,
wm=/^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
km=/^(?=.{1,253}$)([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/,Oi=/^https?$/,Im=/^\+[1-9]\d{6,14}$/,
xs=/^\d(?:[ -]?\d){11,18}$/,Rm=/^(?:AED|AFN|ALL|AMD|AOA|ARS|AUD|AWG|AZN|BAM|BBD|BDT|BHD|BIF|BMD|BND|BOB|BOV|BRL|BSD|BTN|BWP|BYN|BZD|CAD|CDF|CHE|CHF|CHW|CLF|CLP|CNY|COP|COU|CRC|CUP|CVE|CZK|DJF|DKK|DOP|DZD|EGP|ERN|ETB|EUR|FJD|FKP|GBP|GEL|GHS|GIP|GMD|GNF|GTQ|GYD|HKD|HNL|HTG|HUF|IDR|ILS|INR|IQD|IRR|ISK|JMD|JOD|JPY|KES|KGS|KHR|KMF|KPW|KRW|KWD|KYD|KZT|LAK|LBP|LKR|LRD|LSL|LYD|MAD|MDL|MGA|MKD|MMK|MNT|MOP|MRU|MUR|MVR|MWK|MXN|MXV|MYR|MZN|NAD|NGN|NIO|NOK|NPR|NZD|OMR|PAB|PEN|PGK|PHP|PKR|PLN|PYG|QAR|RON|RSD|RUB|RWF|SAR|SBD|SCR|SDG|SEK|SGD|SHP|SLE|SOS|SRD|SSP|STN|SVC|SYP|SZL|THB|TJS|TMT|TND|TOP|TRY|TTD|TWD|TZS|UAH|UGX|USD|USN|UYI|UYU|UYW|UZS|VED|VES|VND|VUV|WST|XAD|XAF|XAG|XAU|XBA|XBB|XBC|XBD|XCD|XCG|XDR|XOF|XPD|XPF|XPT|XSU|XTS|XUA|XXX|YER|ZAR|ZMW|ZWG)$/,
Os=/^[A-Z]{2}(?!00|01|99)\d{2}[A-Z0-9]{11,30}$/,By="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[1357\
9][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|\
1\\d|2[0-8])))";function ek(e){return new RegExp(`^${e}$`)}var Pm=ek(By);function im(e){let t="(?:[01]\\d|2[0-3]):[0-5]\\d";
return typeof e.precision=="number"?e.precision===-1?`${t}`:e.precision===0?`${t}:[0-5]\\d`:`${t}:[0-5]\\d\\.\\d{${e.precision}\
}`:e.seconds?`${t}:[0-5]\\d(?:\\.\\d+)?`:`${t}(?::[0-5]\\d(?:\\.\\d+)?)?`}function Em(e){return new RegExp(`^${im(e)}$`)}
function Tm(e){let t=["Z"];e.offset&&t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");let n=`${im({precision:e.precision,seconds:!0})}\
(?:${t.join("|")})`,i=e.local?`${n}|${im({precision:e.precision})}`:n;return new RegExp(`^${By}T(?:${i})$`)}var xm=/^[\s\S]{0,}$/,
Om=e=>{let t=e?`[\\s\\S]{${e?.minimum??0},${e?.maximum??""}}`:"[\\s\\S]*";return new RegExp(`^${t}$`)},jm=/^-?\d+n?$/,ji=/^-?\d+$/,
Yt=/^-?\d+(?:\.\d+)?$/,Nm=/^(?:true|false)$/i,Cm=/^null$/i;var Am=/^undefined$/i;var Dm=/^[^A-Z]*$/,Mm=/^[^a-z]*$/,qm=/^[0-9a-fA-F]*$/;function Ni(e,t){return new RegExp(`^[A-Za-z0-9+/]{${e}}${t}$`)}function Ci(e){
return new RegExp(`^[A-Za-z0-9_-]{${e}}$`)}var tk=/^[0-9a-fA-F]{32}$/,rk=Ni(22,"=="),nk=Ci(22),ok=/^[0-9a-fA-F]{40}$/,ik=Ni(
27,"="),ak=Ci(27),sk=/^[0-9a-fA-F]{64}$/,ck=Ni(43,"="),uk=Ci(43),lk=/^[0-9a-fA-F]{96}$/,dk=Ni(64,""),mk=Ci(64),pk=/^[0-9a-fA-F]{128}$/,
fk=Ni(86,"=="),hk=Ci(86);var Me=N("$ZodCheck",(e,t)=>{var n;e._zod??(e._zod={}),e._zod.def=t,(n=e._zod).onattach??(n.onattach=[])}),Um=e=>{let t=e.
value;return!gs(t)&&t.size!==void 0},Lm=e=>{let t=e.value;return!gs(t)&&t.length!==void 0},js={number:"number",bigint:"b\
igint",object:"date"},Cs=N("$ZodCheckLessThan",(e,t)=>{Me.init(e,t);let n=js[typeof t.value];e._zod.check=i=>{(t.inclusive?
i.value<=t.value:i.value<t.value)||i.issues.push({origin:js[typeof i.value]??n,code:"too_big",maximum:typeof t.value=="o\
bject"?t.value.getTime():t.value,input:i.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),As=N("$ZodCheckGreate\
rThan",(e,t)=>{Me.init(e,t);let n=js[typeof t.value];e._zod.check=i=>{(t.inclusive?i.value>=t.value:i.value>t.value)||i.
issues.push({origin:js[typeof i.value]??n,code:"too_small",minimum:typeof t.value=="object"?t.value.getTime():t.value,input:i.
value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),Vm=N("$ZodCheckMultipleOf",(e,t)=>{Me.init(e,t),e._zod.check=n=>{
if(typeof n.value!=typeof t.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof n.value==
"bigint"?t.value!==BigInt(0)&&n.value%t.value===BigInt(0):yi(n.value,t.value)===0)||n.issues.push({origin:typeof n.value,
code:"not_multiple_of",divisor:t.value,input:n.value,inst:e,continue:!t.abort})}}),Zm=N("$ZodCheckNumberFormat",(e,t)=>{
Me.init(e,t),t.format=t.format||"float64";let n=t.format?.includes("int"),i=n?"int":"number",[r,o]=$i[t.format];e._zod.check=
a=>{let s=a.value;if(n){if(!Number.isInteger(s)){a.issues.push({expected:i,format:t.format,code:"invalid_type",continue:!1,
input:s,inst:e});return}if(!Number.isSafeInteger(s)){s>0?a.issues.push({input:s,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,
note:"Integers must be within the safe integer range.",inst:e,origin:i,inclusive:!0,continue:!t.abort}):a.issues.push({input:s,
code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:i,
inclusive:!0,continue:!t.abort});return}}s<r&&a.issues.push({origin:"number",input:s,code:"too_small",minimum:r,inclusive:!0,
inst:e,continue:!t.abort}),s>o&&a.issues.push({origin:"number",input:s,code:"too_big",maximum:o,inclusive:!0,inst:e,continue:!t.
abort})}}),Fm=N("$ZodCheckBigIntFormat",(e,t)=>{Me.init(e,t);let[n,i]=Si[t.format];e._zod.check=r=>{let o=r.value;o<n&&r.
issues.push({origin:"bigint",input:o,code:"too_small",minimum:n,inclusive:!0,inst:e,continue:!t.abort}),o>i&&r.issues.push(
{origin:"bigint",input:o,code:"too_big",maximum:i,inclusive:!0,inst:e,continue:!t.abort})}}),Jm=N("$ZodCheckMaxSize",(e,t)=>{
var n;Me.init(e,t),(n=e._zod.def).when??(n.when=Um),e._zod.check=i=>{let r=i.value;r.size<=t.maximum||i.issues.push({origin:wi(
r),code:"too_big",maximum:t.maximum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),Hm=N("$ZodCheckMinSize",(e,t)=>{var n;
Me.init(e,t),(n=e._zod.def).when??(n.when=Um),e._zod.check=i=>{let r=i.value;r.size>=t.minimum||i.issues.push({origin:wi(
r),code:"too_small",minimum:t.minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),Bm=N("$ZodCheckSizeEquals",(e,t)=>{
var n;Me.init(e,t),(n=e._zod.def).when??(n.when=Um),e._zod.check=i=>{let r=i.value,o=r.size;if(o===t.size)return;let a=o>
t.size;i.issues.push({origin:wi(r),...a?{code:"too_big",maximum:t.size}:{code:"too_small",minimum:t.size},inclusive:!0,exact:!0,
input:i.value,inst:e,continue:!t.abort})}}),Km=N("$ZodCheckMaxLength",(e,t)=>{var n;Me.init(e,t),(n=e._zod.def).when??(n.
when=Lm),e._zod.check=i=>{let r=i.value,o=r.length;if((typeof r=="string"&&o>t.maximum?Xr(r):o)<=t.maximum)return;let s=ki(
r);i.issues.push({origin:s,code:"too_big",maximum:t.maximum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),Gm=N("$Zo\
dCheckMinLength",(e,t)=>{var n;Me.init(e,t),(n=e._zod.def).when??(n.when=Lm),e._zod.check=i=>{let r=i.value,o=r.length;if((typeof r==
"string"&&o>=t.minimum&&o<t.minimum*2?Xr(r):o)>=t.minimum)return;let s=ki(r);i.issues.push({origin:s,code:"too_small",minimum:t.
minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),Wm=N("$ZodCheckLengthEquals",(e,t)=>{var n;Me.init(e,t),(n=e.
_zod.def).when??(n.when=Lm),e._zod.check=i=>{let r=i.value,o=r.length,a=typeof r=="string"&&o>=t.length&&o<=t.length*2?Xr(
r):o;if(a===t.length)return;let s=ki(r),c=a>t.length;i.issues.push({origin:s,...c?{code:"too_big",maximum:t.length}:{code:"\
too_small",minimum:t.length},inclusive:!0,exact:!0,input:i.value,inst:e,continue:!t.abort})}}),Hn=N("$ZodCheckStringForm\
at",(e,t)=>{var n,i;Me.init(e,t),t.pattern?(n=e._zod).check??(n.check=r=>{t.pattern.lastIndex=0,!t.pattern.test(r.value)&&
r.issues.push({origin:"string",code:"invalid_format",format:t.format,input:r.value,...t.pattern?{pattern:t.pattern.toString()}:
{},inst:e,continue:!t.abort})}):(i=e._zod).check??(i.check=()=>{})}),Xm=N("$ZodCheckRegex",(e,t)=>{Hn.init(e,t),e._zod.check=
n=>{t.pattern.lastIndex=0,!t.pattern.test(n.value)&&n.issues.push({origin:"string",code:"invalid_format",format:"regex",
input:n.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}}),Ym=N("$ZodCheckLowerCase",(e,t)=>{t.pattern??(t.
pattern=Dm),Hn.init(e,t)}),Qm=N("$ZodCheckUpperCase",(e,t)=>{t.pattern??(t.pattern=Mm),Hn.init(e,t)}),ep=N("$ZodCheckInc\
ludes",(e,t)=>{Me.init(e,t);let n=Pt(t.includes),i=new RegExp(typeof t.position=="number"?`^.{${t.position},}${n}`:n);t.
pattern=i,e._zod.check=r=>{r.value.includes(t.includes,t.position)||r.issues.push({origin:"string",code:"invalid_format",
format:"includes",includes:t.includes,input:r.value,inst:e,continue:!t.abort})}}),tp=N("$ZodCheckStartsWith",(e,t)=>{Me.
init(e,t);let n=new RegExp(`^${Pt(t.prefix)}.*`);t.pattern??(t.pattern=n),e._zod.check=i=>{i.value.startsWith(t.prefix)||
i.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:t.prefix,input:i.value,inst:e,continue:!t.
abort})}}),rp=N("$ZodCheckEndsWith",(e,t)=>{Me.init(e,t);let n=new RegExp(`.*${Pt(t.suffix)}$`);t.pattern??(t.pattern=n),
e._zod.check=i=>{i.value.endsWith(t.suffix)||i.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:t.
suffix,input:i.value,inst:e,continue:!t.abort})}});function Ns(e,t,n){e.issues.length&&t.issues.push(...ht(n,e.issues))}
var np=N("$ZodCheckProperty",(e,t)=>{Me.init(e,t),e._zod.check=n=>{let i=t.schema._zod.run({value:n.value[t.property],issues:[]},
{});if(i instanceof Promise)return i.then(r=>Ns(r,n,t.property));Ns(i,n,t.property)}}),op=N("$ZodCheckProperties",(e,t)=>{
Me.init(e,t),Ii(e,Symbol.iterator,function*(){yield e});let n;e._zod.check=i=>{if(i.value==null){i.issues.push({expected:"\
object",code:"invalid_type",input:i.value,inst:e});return}n??(n=Reflect.ownKeys(t.shape).map(a=>[a,t.shape[a]]));let r=i.
value,o;for(let[a,s]of n){let c=s._zod.run({value:r[a],issues:[]},{});c instanceof Promise?(o??(o=[]),o.push(c.then(u=>Ns(
u,i,a)))):Ns(c,i,a)}if(o)return Promise.all(o).then(()=>{})}}),ip=N("$ZodCheckMimeType",(e,t)=>{Me.init(e,t);let n=new Set(
t.mime);e._zod.check=i=>{n.has(i.value.type)||i.issues.push({code:"invalid_value",values:t.mime,input:i.value.type,inst:e,
continue:!t.abort})}}),ap=N("$ZodCheckOverwrite",(e,t)=>{Me.init(e,t),e._zod.check=n=>{n.value=t.tx(n.value)}});var Qr=class{constructor(t=[],n={}){this.content=[],this.indent=0,this.args=t,this.closed=n}indented(t){this.indent+=1;try{
t(this)}finally{this.indent-=1}}write(t){if(typeof t=="function"){t(this,{execution:"sync"}),t(this,{execution:"async"});
return}let i=t.split(`
`).filter(a=>a),r=Math.min(...i.map(a=>a.length-a.trimStart().length)),o=i.map(a=>a.slice(r)).map(a=>" ".repeat(this.indent*
2)+a);for(let a of o)this.content.push(a)}compile(){let t=Function,n=this?.content??[""];return new t(...Object.keys(this.
closed),`return function (${this.args.join(", ")}) {
${n.join(`
`)}
};`)(...Object.values(this.closed))}};var sp={major:4,minor:6,patch:7};var _e=N("$ZodType",(e,t)=>{var n;e??(e={}),e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=sp;let i=e._zod.def.checks,
r=e._zod.traits.has("$ZodCheck")?[e,...i??[]]:i?.length?[...i]:[];for(let o of r)for(let a of o._zod.onattach)a(e);if(r.
length===0)(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let o=(s,c,u)=>{
if(s.memo)return s;let l=lt(s),d;for(let f of c){if(f._zod.def.when){if(Gd(s)||!f._zod.def.when(s))continue}else if(l)continue;
let h=s.issues.length,v=f._zod.check(s);if(v instanceof Promise&&u?.async===!1)throw new vt;if(d||v instanceof Promise)d=
(d??Promise.resolve()).then(async()=>{await v,s.issues.length!==h&&(zi(s.issues,h,e),l||(l=lt(s,h)))});else{if(s.issues.
length===h)continue;zi(s.issues,h,e),l||(l=lt(s,h))}}return d?d.then(()=>s):s},a=(s,c,u)=>{if(lt(s))return s.aborted=!0,
s;let l=o(c,r,u);if(l instanceof Promise){if(u.async===!1)throw new vt;return l.then(d=>e._zod.parse(d,u))}return e._zod.
parse(l,u)};e._zod.run=(s,c)=>{if(c.skipChecks)return e._zod.parse(s,c);if(c.direction==="backward"){let l=e._zod.parse(
{value:s.value,issues:[]},{...c,skipChecks:!0});return l instanceof Promise?l.then(d=>a(d,s,c)):a(l,s,c)}let u=e._zod.parse(
s,c);if(u instanceof Promise){if(c.async===!1)throw new vt;return u.then(l=>o(l,r,c))}return o(u,r,c)}}},{get"~standard"(){
return Ii(this,"~standard",Ls(this))},set"~standard"(e){fr(this,"~standard",e)}}),l_=(e,t)=>e.issues.length?{issues:e.issues.
map(n=>gt(n,t,Fe()))}:{value:e.value};async function gk(e,t){let n={async:!0};return l_(await e._zod.run({value:t,issues:[]},
n),n)}function Ls(e){return{validate:t=>{let n={async:!1};try{let i=e._zod.run({value:t,issues:[]},n);if(!(i instanceof Promise))
return l_(i,n)}catch{}return gk(e,t)},vendor:"zod",version:1}}var en=N("$ZodString",(e,t)=>{_e.init(e,t),e._zod.pattern=
t.pattern??xm,e._zod.parse=(n,i)=>{if(t.coerce)try{n.value=String(n.value)}catch{}return typeof n.value=="string"||n.issues.
push({expected:"string",code:"invalid_type",input:n.value,inst:e}),n}}),Ce=N("$ZodStringFormat",(e,t)=>{Hn.init(e,t),en.
init(e,t)}),up=N("$ZodGUID",(e,t)=>{t.pattern??(t.pattern=fm),Ce.init(e,t)}),lp=N("$ZodUUID",(e,t)=>{if(t.version){let i={
v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[t.version];if(i===void 0)throw new Error(`Invalid UUID version: "${t.version}"`);
t.pattern??(t.pattern=Yr(i))}else t.pattern??(t.pattern=Yr());Ce.init(e,t)}),dp=N("$ZodEmail",(e,t)=>{t.pattern??(t.pattern=
hm),Ce.init(e,t)}),mp=1,Ai=2;function pp(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(
e),!0)}catch{return!1}}function Vs(e,t){return!("normalize"in t)&&!("hostname"in t)&&!("protocol"in t)?pp(e)||Ai:d_(e,t)}
function d_(e,t){if(!t.normalize&&t.protocol?.source===Oi.source&&!/^https?:\/\//i.test(e))return mp;try{if(typeof URL<"\
u"){let n=URL;if(typeof n.parse=="function")return n.parse(e)??Ai}return new URL(e)}catch{return Ai}}var vk=/[\t\n\r]/g;
function Di(e){return e.replace(vk,"")}function Zs(e,t){return t.lastIndex=0,t.test(e.hostname)}function Fs(e,t){return t.
lastIndex=0,t.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}var fp=N("$ZodURL",(e,t)=>{Ce.init(e,t),e.
_zod.check=n=>{try{let i=n.value.trim(),r=Vs(i,t);if(r===mp){n.issues.push({code:"invalid_format",format:"url",note:"Inv\
alid URL format",input:n.value,inst:e,continue:!t.abort});return}if(r===Ai){n.issues.push({code:"invalid_format",format:"\
url",input:n.value,inst:e,continue:!t.abort});return}if(r===!0){n.value=Di(i);return}t.hostname&&!Zs(r,t.hostname)&&n.issues.
push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:t.hostname.source,input:n.value,inst:e,continue:!t.
abort}),t.protocol&&!Fs(r,t.protocol)&&n.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:t.
protocol.source,input:n.value,inst:e,continue:!t.abort}),n.value=t.normalize?r.href:Di(i);return}catch{n.issues.push({code:"\
invalid_format",format:"url",input:n.value,inst:e,continue:!t.abort})}}}),hp=N("$ZodEmoji",(e,t)=>{t.pattern??(t.pattern=
gm()),Ce.init(e,t)}),gp=N("$ZodNanoID",(e,t)=>{if(t.length!==void 0&&(!Number.isInteger(t.length)||t.length<1))throw new Error(
`Invalid nanoid length: ${t.length}`);t.pattern??(t.pattern=t.length===void 0?dm:mm(t.length)),Ce.init(e,t)}),vp=N("$Zod\
CUID",(e,t)=>{t.pattern??(t.pattern=am),Ce.init(e,t)}),yp=N("$ZodCUID2",(e,t)=>{t.pattern??(t.pattern=sm),Ce.init(e,t)}),
_p=N("$ZodULID",(e,t)=>{t.pattern??(t.pattern=cm),Ce.init(e,t)}),bp=N("$ZodXID",(e,t)=>{t.pattern??(t.pattern=um),Ce.init(
e,t)}),$p=N("$ZodKSUID",(e,t)=>{t.pattern??(t.pattern=lm),Ce.init(e,t)}),Sp=N("$ZodISODateTime",(e,t)=>{t.pattern??(t.pattern=
Tm(t)),Ce.init(e,t)}),zp=N("$ZodISODate",(e,t)=>{t.pattern??(t.pattern=Pm),Ce.init(e,t)}),wp=N("$ZodISOTime",(e,t)=>{t.pattern??
(t.pattern=Em(t)),Ce.init(e,t)}),kp=N("$ZodISODuration",(e,t)=>{t.pattern??(t.pattern=pm),Ce.init(e,t)}),Ip=N("$ZodIPv4",
(e,t)=>{t.pattern??(t.pattern=vm),Ce.init(e,t)}),yk=/^[0-9a-fA-F:.]+$/;function Mi(e){return yk.test(e)?pp(`http://[${e}\
]`):!1}var Rp=N("$ZodIPv6",(e,t)=>{t.pattern??(t.pattern=ym),Ce.init(e,t),e._zod.check=n=>{Mi(n.value)||n.issues.push({code:"\
invalid_format",format:"ipv6",input:n.value,inst:e,continue:!t.abort})}}),Pp=N("$ZodMAC",(e,t)=>{t.pattern??(t.pattern=_m(
t.delimiter)),Ce.init(e,t)}),Ep=N("$ZodCIDRv4",(e,t)=>{t.pattern??(t.pattern=bm),Ce.init(e,t)});function Js(e){let t=e.split(
"/");if(t.length!==2)return!1;let[n,i]=t;if(!i)return!1;let r=Number(i);return`${r}`!==i||r<0||r>128?!1:Mi(n)}var Tp=N("\
$ZodCIDRv6",(e,t)=>{t.pattern??(t.pattern=$m),Ce.init(e,t),e._zod.check=n=>{Js(n.value)||n.issues.push({code:"invalid_fo\
rmat",format:"cidrv6",input:n.value,inst:e,continue:!t.abort})}});function qi(e){if(e==="")return!0;if(/\s/.test(e)||e.length%
4!==0)return!1;try{return atob(e),!0}catch{return!1}}var Hs=/^[0-9a-zA-Z+/]*={0,2}$/,xp=N("$ZodBase64",(e,t)=>{t.pattern??
(t.pattern=Hs),Ce.init(e,t),e._zod.check=n=>{qi(n.value)||n.issues.push({code:"invalid_format",format:"base64",input:n.value,
inst:e,continue:!t.abort})}}),Ui=/^[A-Za-z0-9_-]*$/;function Bs(e){if(!Ui.test(e))return!1;let t=e.replace(/[-_]/g,i=>i===
"-"?"+":"/"),n=t.padEnd(Math.ceil(t.length/4)*4,"=");return qi(n)}var Op=N("$ZodBase64URL",(e,t)=>{t.pattern??(t.pattern=
Ui),Ce.init(e,t),e._zod.check=n=>{Bs(n.value)||n.issues.push({code:"invalid_format",format:"base64url",input:n.value,inst:e,
continue:!t.abort})}}),jp=N("$ZodE164",(e,t)=>{t.pattern??(t.pattern=Im),Ce.init(e,t)}),_k=/[- ]/g;function bk(e){let t=e.
length,n=1,i=0;for(;t;){let r=e.charCodeAt(--t)-48;n^=1,i+=n?[0,2,4,6,8,1,3,5,7,9][r]:r}return i%10===0}function Ks(e){return xs.
test(e)?bk(e.replace(_k,"")):!1}var Np=N("$ZodCreditCard",(e,t)=>{t.pattern??(t.pattern=xs),Ce.init(e,t),e._zod.check=n=>{
Ks(n.value)||n.issues.push({code:"invalid_format",format:"credit_card",input:n.value,inst:e,continue:!t.abort})}});function $k(e){
let t=0,n=e.length;for(let i=4;i<n;i++){let r=e.charCodeAt(i);t=(r>=65?t*100+(r-55):t*10+(r-48))%97}for(let i=0;i<4;i++){
let r=e.charCodeAt(i);t=(r>=65?t*100+(r-55):t*10+(r-48))%97}return t===1}function Gs(e){return Os.test(e)?$k(e):!1}var Cp=N(
"$ZodIBAN",(e,t)=>{t.pattern??(t.pattern=Os),Ce.init(e,t),e._zod.check=n=>{Gs(n.value)||n.issues.push({code:"invalid_for\
mat",format:"iban",input:n.value,inst:e,continue:!t.abort})}});function Ws(e,t=null){try{let n=e.split(".");if(n.length!==
3)return!1;let[i]=n;if(!i)return!1;let r=JSON.parse(atob(i));return!("typ"in r&&r?.typ!=="JWT"||!r.alg||t&&(!("alg"in r)||
r.alg!==t))}catch{return!1}}var Ap=N("$ZodJWT",(e,t)=>{Ce.init(e,t),e._zod.check=n=>{Ws(n.value,t.alg)||n.issues.push({code:"\
invalid_format",format:"jwt",input:n.value,inst:e,continue:!t.abort})}}),Dp=N("$ZodCustomStringFormat",(e,t)=>{Ce.init(e,
t),e._zod.check=n=>{t.fn(n.value)||n.issues.push({code:"invalid_format",format:t.format,input:n.value,inst:e,continue:!t.
abort})}}),Xs=N("$ZodNumber",(e,t)=>{_e.init(e,t),e._zod.pattern=Yt,e._zod.parse=(n,i)=>{if(t.coerce)try{n.value=Number(
n.value)}catch{}let r=n.value;if(typeof r=="number"&&!Number.isNaN(r)&&Number.isFinite(r))return n;let o=typeof r=="numb\
er"?Number.isNaN(r)?"NaN":Number.isFinite(r)?void 0:String(r):void 0;return n.issues.push({expected:"number",code:"inval\
id_type",input:r,inst:e,...o?{received:o}:{}}),n}}),Mp=N("$ZodNumberFormat",(e,t)=>{Zm.init(e,t),Xs.init(e,t)}),Li=N("$Z\
odBoolean",(e,t)=>{_e.init(e,t),e._zod.pattern=Nm,e._zod.parse=(n,i)=>{if(t.coerce)try{n.value=!!n.value}catch{}let r=n.
value;return typeof r=="boolean"||n.issues.push({expected:"boolean",code:"invalid_type",input:r,inst:e}),n}}),Ys=N("$Zod\
BigInt",(e,t)=>{_e.init(e,t),e._zod.pattern=jm,e._zod.parse=(n,i)=>{if(t.coerce)try{n.value=BigInt(n.value)}catch{}return typeof n.
value=="bigint"||n.issues.push({expected:"bigint",code:"invalid_type",input:n.value,inst:e}),n}}),qp=N("$ZodBigIntFormat",
(e,t)=>{Fm.init(e,t),Ys.init(e,t)}),Up=N("$ZodSymbol",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>{let r=n.value;return typeof r==
"symbol"||n.issues.push({expected:"symbol",code:"invalid_type",input:r,inst:e}),n}}),Lp=N("$ZodUndefined",(e,t)=>{_e.init(
e,t),e._zod.pattern=Am,e._zod.values=new Set([void 0]),e._zod.parse=(n,i)=>{let r=n.value;return typeof r>"u"||n.issues.
push({expected:"undefined",code:"invalid_type",input:r,inst:e}),n}}),Vp=N("$ZodNull",(e,t)=>{_e.init(e,t),e._zod.pattern=
Cm,e._zod.values=new Set([null]),e._zod.parse=(n,i)=>{let r=n.value;return r===null||n.issues.push({expected:"null",code:"\
invalid_type",input:r,inst:e}),n}}),Zp=N("$ZodAny",(e,t)=>{_e.init(e,t),e._zod.parse=n=>n}),Fp=N("$ZodUnknown",(e,t)=>{_e.
init(e,t),e._zod.parse=n=>n}),Jp=N("$ZodNever",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>(n.issues.push({expected:"never",
code:"invalid_type",input:n.value,inst:e}),n)}),Hp=N("$ZodVoid",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>{let r=n.value;
return typeof r>"u"||n.issues.push({expected:"void",code:"invalid_type",input:r,inst:e}),n}}),Bp=N("$ZodDate",(e,t)=>{_e.
init(e,t),e._zod.parse=(n,i)=>{if(t.coerce)try{n.value=new Date(n.value)}catch{}let r=n.value,o=r instanceof Date;return o&&
!Number.isNaN(r.getTime())||n.issues.push({expected:"date",code:"invalid_type",input:r,...o?{received:"Invalid Date"}:{},
inst:e}),n}});function Kp(e,t){let n=Un(e._zod.def.checks);if(!n.length)return;let i=Math.min(...n.map(o=>o[0])),r=e._zod.
parse;e._zod.parse=(o,a)=>{let s=t(o.value);if(s>i&&!a?.skipChecks&&a?.direction!=="backward"){for(let[c,u]of Un(e._zod.
def.checks))if(s>c&&u._zod.def.when(o)){let l=o.issues.length;return u._zod.check(o),o.issues[l].continue=!1,zi(o.issues,
l,e),o}}return r(o,a)}}var Sk=e=>Array.isArray(e)?e.length:-1,zk=e=>e instanceof Map?e.size:-1,wk=e=>e instanceof Set?e.
size:-1;function Gy(e,t,n){e.issues.length&&t.issues.push(...ht(n,e.issues)),t.value[n]=e.value}var Gp=N("$ZodArray",(e,t)=>{
_e.init(e,t);let n=Ye.memoizer;n?.attach(e),e._zod.parse=(i,r)=>{let o=i.value;if(!Array.isArray(o))return i.issues.push(
{expected:"array",code:"invalid_type",input:o,inst:e}),i;i.value=n?n.alloc(e,i,Array(o.length),r):Array(o.length);let a=[],
s=r?.abortEarly;for(let c=0;c<o.length;c++){let u=o[c],l=t.element._zod.run({value:u,issues:[]},r);if(l instanceof Promise)
a.push(l.then(d=>Gy(d,i,c)));else if(Gy(l,i,c),s&&l.issues.length!==0&&lt(l))break}return a.length?Promise.all(a).then(()=>i):
i},Kp(e,Sk)});function Us(e,t,n,i,r,o){let a=n in i,s=o==="optional";if(!(!a&&s&&r==="optional")){if(e.issues.length){if(r!==
void 0&&s&&!a)return;t.issues.push(...ht(n,e.issues))}if(!a&&r===void 0){e.issues.length||t.issues.push({code:"invalid_t\
ype",expected:"nonoptional",input:void 0,path:[n]});return}e.value===void 0?(a||r==="defaulted"&&!s)&&(t.value[n]=void 0):
t.value[n]=e.value}}var kk=[];function m_(e){let t=Object.keys(e.shape),n=Object.getOwnPropertySymbols(e.shape),i=n.length?
n:kk,r=i.length?[...t,...i]:t;for(let a of r)if(!e.shape?.[a]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid el\
ement at key "${String(a)}": expected a Zod schema`);let o=Kd(e.shape);return{...e,allKeys:r,symbolKeys:i,keySet:new Set(
t),numKeys:t.length,optionalKeys:new Set(o)}}function p_(e,t,n,i,r,o,a){let s=[],c=r.keySet,u=r.catchall._zod,l=u.def.type,
d=u.optin,f=u.optout,h=0;for(let v in t){if(a&&n.issues.length!==h){if(lt(n,h))break;h=n.issues.length}if(c.has(v))continue;
if(v==="__proto__"){l==="never"&&s.push(v);continue}if(l==="never"){s.push(v);continue}let _=u.run({value:t[v],issues:[]},
i);_ instanceof Promise?e.push(_.then(b=>Us(b,n,v,t,d,f))):Us(_,n,v,t,d,f)}return s.length&&n.issues.push({code:"unrecog\
nized_keys",keys:s,input:t,inst:o,continue:!0}),e.length?Promise.all(e).then(()=>n):n}var f_=N("$ZodObject",(e,t)=>{_e.init(
e,t);let n=Object.getOwnPropertyDescriptor(t,"shape"),i=n?.get?n.get.raw:t.shape??{};if(i){let u=()=>{let l={...i};return Object.
defineProperty(t,"shape",{value:l}),u.raw=l,l};u.raw=i,Object.defineProperty(t,"shape",{get:u})}let r=Mn(()=>m_(t));ke(e,
"propValues",u=>{let l=u.def.shape,d={};for(let f in l){let h=l[f]._zod;if(h.values){Object.prototype.hasOwnProperty.call(
d,f)||tt(d,f,new Set);for(let v of h.values)d[f].add(v);h.optin!==void 0&&d[f].add(void 0)}}return d});let o=Wr,a=t.catchall,
s,c=Ye.memoizer;c?.attach(e),e._zod.parse=(u,l)=>{s??(s=r.value);let d=u.value;if(!o(d))return u.issues.push({expected:"\
object",code:"invalid_type",input:d,inst:e}),u;u.value=c?c.alloc(e,u,{},l):{};let f=[],h=s.shape,v=l?.abortEarly,_=u.issues.
length;for(let b of s.allKeys){if(v&&u.issues.length!==_){if(lt(u,_))break;_=u.issues.length}if(b==="__proto__")continue;
let g=h[b],z=g._zod.optin,$=g._zod.optout,P=g._zod.run({value:d[b],issues:[]},l);P instanceof Promise?f.push(P.then(O=>Us(
O,u,b,d,z,$))):Us(P,u,b,d,z,$)}return a?p_(f,d,u,l,r.value,e,v===!0):f.length?Promise.all(f).then(()=>u):u}}),Wp=N("$Zod\
ObjectJIT",(e,t)=>{f_.init(e,t);let n=e._zod.parse,i=Mn(()=>m_(t)),r=Ye.memoizer,o=h=>{let v=i.value,_=v.symbolKeys,b=new Qr(
["payload","ctx"],{shape:h,inst:e,memo:r,syms:_}),g=O=>`shape[${O}]._zod.run({ value: input[${O}], issues: [] }, ctx)`,z=(O,I)=>`\

          let ${O}_ab = false;
          for (let i = 0; i < ${O}.issues.length; i++) {
            const iss = ${O}.issues[i];
            iss.path = iss.path ? [${I}, ...iss.path] : [${I}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${O}_ab = true;
          }
          if (${O}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;b.write("const input = payload.value;");let $=Object.create(null),P=0;for(let O of v.allKeys)$[O]=`key_${P++}`;
b.write(r?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(let O of v.allKeys){if(O===
"__proto__")continue;let I=$[O],S=typeof O=="symbol"?`syms[${_.indexOf(O)}]`:ut(O),R=`${S} in input`,C=h[O],V=C?._zod?.optin,
D=V!==void 0,Z=C?._zod?.optout==="optional";if(b.write(`const ${I} = ${g(S)};`),D&&Z){let ee=V==="optional"?`${I}_presen\
t`:`${I}.value !== undefined || ${I}_present`;b.write(`
        const ${I}_present = ${R};
        if (!${I}.issues.length || ${I}_present) {
          if (${I}.issues.length) {${z(I,S)}
          }

          if (${ee}) {
            newResult[${S}] = ${I}.value;
          }
        }

      `)}else D?(b.write(`
        if (${I}.issues.length) {${z(I,S)}
        }
      `),V==="defaulted"?b.write(`newResult[${S}] = ${I}.value;`):b.write(`
        if (${I}.value !== undefined || ${R}) {
          newResult[${S}] = ${I}.value;
        }
      `)):b.write(`
        const ${I}_present = ${R};
        if (${I}.issues.length) {${z(I,S)}
        }
        if (!${I}_present && !${I}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${S}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${I}_present) {
          newResult[${S}] = ${I}.value;
        }

      `)}return b.write("payload.value = newResult;"),b.write("return payload;"),b.compile()},a,s=Wr,c=!Ye.jitless,l=c&&
Hd.value,d=t.catchall,f;e._zod.parse=(h,v)=>{f??(f=i.value);let _=h.value;return s(_)?c&&l&&v?.async===!1&&v.jitless!==!0?
(a||(a=o(t.shape)),h=a(h,v),d?p_([],_,h,v,f,e,v?.abortEarly===!0):h):n(h,v):(h.issues.push({expected:"object",code:"inva\
lid_type",input:_,inst:e}),h)}});function Wy(e,t,n,i){for(let o of e)if(o.issues.length===0)return t.value=o.value,t;let r=e.
filter(o=>!lt(o));return r.length===1?(t.value=r[0].value,r[0]):(t.issues.push({code:"invalid_union",input:t.value,inst:n,
errors:e.map(o=>o.issues.map(a=>gt(a,i,Fe())))}),t)}var Vi=N("$ZodUnion",(e,t)=>{_e.init(e,t),ke(e,"optin",i=>i.def.options.
some(r=>r._zod.optin==="defaulted")?"defaulted":i.def.options.some(r=>r._zod.optin!==void 0)?"optional":void 0),ke(e,"op\
tout",i=>i.def.options.some(r=>r._zod.optout==="optional")?"optional":void 0),ke(e,"values",i=>{if(i.def.options.every(r=>r.
_zod.values))return new Set(i.def.options.flatMap(r=>Array.from(r._zod.values)))}),ke(e,"pattern",i=>{if(i.def.options.every(
r=>r._zod.pattern)){let r=i.def.options.map(o=>o._zod.pattern);return new RegExp(`^(${r.map(o=>Xt(o.source)).join("|")})\
$`)}});let n=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(i,r)=>{if(n)return n(i,r);let o=!1,a=[];for(let s of t.
options){let c=s._zod.run({value:i.value,issues:[]},r);if(c instanceof Promise)a.push(c),o=!0;else{if(c.issues.length===
0)return c;a.push(c)}}return o?Promise.all(a).then(s=>Wy(s,i,e,r)):Wy(a,i,e,r)}});function Xy(e,t,n,i){let r=[];for(let o=0;o<
e.length;o++)e[o].issues.length===0&&r.push(o);return r.length===1?(t.value=e[r[0]].value,t):(r.length===0?t.issues.push(
{code:"invalid_union",input:t.value,inst:n,errors:e.map(o=>o.issues.map(a=>gt(a,i,Fe())))}):t.issues.push({code:"invalid\
_union",input:t.value,inst:n,errors:[],inclusive:!1,matches:r}),t)}var Xp=N("$ZodXor",(e,t)=>{Vi.init(e,t),t.inclusive=!1;
let n=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(i,r)=>{if(n)return n(i,r);let o=!1,a=[];for(let s of t.
options){let c=s._zod.run({value:i.value,issues:[]},r);c instanceof Promise?(a.push(c),o=!0):a.push(c)}return o?Promise.
all(a).then(s=>Xy(s,i,e,r)):Xy(a,i,e,r)}});function Yp(e,t){let n=e._zod,i=n.bag.optionsMap;i||(i=h_(n.def),n.bag.optionsMap=
i);let r=i.get(t);if(r===null)throw new Error(`Ambiguous discriminator value "${String(t)}"`);return r}function h_(e){let t=new Map;
for(let n of e.options){let i=n._zod.propValues?.[e.discriminator];if(!i||i.size===0)throw new Error(`Invalid discrimina\
ted union option at index "${e.options.indexOf(n)}"`);for(let r of i)if(t.has(r)){if(r!==void 0)throw new Error(`Duplica\
te discriminator value "${String(r)}"`);t.set(r,null)}else t.set(r,n)}return t}var Qp=N("$ZodDiscriminatedUnion",(e,t)=>{
t.inclusive=!1,Vi.init(e,t);let n=e._zod.parse;ke(e,"propValues",r=>{let o={},a=0;for(let s of r.def.options){let c=s._zod.
propValues;if(!c||Object.keys(c).length===0)throw new Error(`Invalid discriminated union option at index "${r.def.options.
indexOf(s)}"`);c[r.def.discriminator]?.has(void 0)&&a++;for(let[u,l]of Object.entries(c)){Object.prototype.hasOwnProperty.
call(o,u)||tt(o,u,new Set);for(let d of l)o[u].add(d)}}return!r.def.unionFallback&&a>1&&o[r.def.discriminator]?.delete(void 0),
o}),t.options.forEach((r,o)=>{let a=qn(r._zod.def);if(a&&!Object.prototype.hasOwnProperty.call(a,t.discriminator))throw new Error(
`Invalid discriminated union option at index "${o}"`)});let i=Mn(()=>h_(t));e._zod.parse=(r,o)=>{let a=r.value;if(!Wr(a))
return r.issues.push({code:"invalid_type",expected:"object",input:a,inst:e}),r;let s=a?.[t.discriminator],c=i.value.get(
s);return c&&(s!==void 0||o.direction!=="backward")?c._zod.run(r,o):t.unionFallback||o.direction==="backward"?n(r,o):(r.
issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:t.discriminator,options:Array.
from(i.value.keys()).filter(u=>i.value.get(u)!==null),input:a,path:[t.discriminator],inst:e}),r)}}),ef=N("$ZodIntersecti\
on",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>{let r=n.value,o=t.left._zod.run({value:r,issues:[]},i),a=t.right._zod.run(
{value:r,issues:[]},i);return o instanceof Promise||a instanceof Promise?Promise.all([o,a]).then(([c,u])=>Yy(n,c,u)):Yy(
n,o,a)}});function Bn(e,t){if(e===t)return{valid:!0,data:e};if(e instanceof Date&&t instanceof Date&&+e==+t)return{valid:!0,
data:e};if(Rt(e)&&Rt(t)){let n=Object.keys(t),i=Object.keys(e).filter(o=>n.indexOf(o)!==-1),r={...e,...t};Object.prototype.
hasOwnProperty.call(r,"__proto__")&&delete r.__proto__;for(let o of i){if(o==="__proto__")continue;let a=Bn(e[o],t[o]);if(!a.
valid)return{valid:!1,mergeErrorPath:[o,...a.mergeErrorPath]};r[o]=a.data}return{valid:!0,data:r}}if(Array.isArray(e)&&Array.
isArray(t)){if(e.length!==t.length)return{valid:!1,mergeErrorPath:[]};let n=[];for(let i=0;i<e.length;i++){let r=e[i],o=t[i],
a=Bn(r,o);if(!a.valid)return{valid:!1,mergeErrorPath:[i,...a.mergeErrorPath]};n.push(a.data)}return{valid:!0,data:n}}return{
valid:!1,mergeErrorPath:[]}}function Yy(e,t,n){let i=new Map,r,o=new Map,a=(u,l)=>{let d;if(u.code==="unrecognized_keys"&&
!u.path?.length)r??(r=u),d=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){let f=String(
u.path[0]);o.has(f)||o.set(f,u),d=[f]}else return!1;for(let f of d)i.has(f)||i.set(f,{}),i.get(f)[l]=!0;return!0};for(let u of t.
issues)a(u,"l")||e.issues.push(u);for(let u of n.issues)a(u,"r")||e.issues.push(u);let s=[...i].filter(([,u])=>u.l&&u.r).
map(([u])=>u);if(s.length){let u=r?s.filter(l=>r.keys.includes(l)):[];u.length&&e.issues.push({...r,keys:u});for(let l of s)
!u.includes(l)&&o.has(l)&&e.issues.push(o.get(l))}let c=Bn(t.value,n.value);if(!c.valid){if(lt(e))return e;throw new Error(
`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}var Qs=N("$ZodTuple",
(e,t)=>{_e.init(e,t);let n=t.items,i=Ye.memoizer;i?.attach(e),e._zod.parse=(r,o)=>{let a=r.value;if(!Array.isArray(a))return r.
issues.push({input:a,inst:e,expected:"tuple",code:"invalid_type"}),r;r.value=i?i.alloc(e,r,[],o):[];let s=[],c=Qy(n,"opt\
in"),u=Qy(n,"optout");if(!t.rest){if(a.length<c)return r.issues.push({code:"too_small",minimum:c,inclusive:!0,input:a,inst:e,
origin:"array"}),r;a.length>n.length&&r.issues.push({code:"too_big",maximum:n.length,inclusive:!0,input:a,inst:e,origin:"\
array"})}let l=new Array(n.length),d=t.rest?o?.abortEarly:void 0,f=!1;for(let h=0;h<n.length;h++){let v=n[h]._zod.run({value:a[h],
issues:[]},o);v instanceof Promise?s.push(v.then(_=>{l[h]=_})):(l[h]=v,d&&!f&&v.issues.length&&(f=lt(v)))}if(t.rest&&!f){
let h=n.length-1,v=a.slice(n.length),_=r.issues.length;for(let b of v){if(d&&r.issues.length!==_){if(lt(r,_))break;_=r.issues.
length}h++;let g=t.rest._zod.run({value:b,issues:[]},o);g instanceof Promise?s.push(g.then(z=>e_(z,r,h))):e_(g,r,h)}}return s.
length?Promise.all(s).then(()=>t_(l,r,n,a,u)):t_(l,r,n,a,u)}});function Qy(e,t){for(let n=e.length-1;n>=0;n--)if(!(t==="\
optin"?e[n]._zod.optin!==void 0:e[n]._zod.optout==="optional"))return n+1;return 0}function e_(e,t,n){e.issues.length&&t.
issues.push(...ht(n,e.issues)),t.value[n]=e.value}function t_(e,t,n,i,r){for(let o=0;o<n.length;o++){let a=e[o],s=o<i.length;
if(!s&&o>=r&&n[o]._zod.optin==="optional"){t.value.length=o;break}if(a.issues.length){if(!s&&o>=r){t.value.length=o;break}
t.issues.push(...ht(o,a.issues))}t.value[o]=a.value}for(let o=t.value.length-1;o>=i.length&&(n[o]._zod.optout==="optiona\
l"&&t.value[o]===void 0);o--)t.value.length=o;return t}var tf=N("$ZodRecord",(e,t)=>{_e.init(e,t);let n=Ye.memoizer;n?.attach(
e),e._zod.parse=(i,r)=>{let o=i.value;if(!Rt(o))return i.issues.push({expected:"record",code:"invalid_type",input:o,inst:e}),
i;let a=[],s=t.keyType._zod.values;if(s&&!t.partial){i.value=n?n.alloc(e,i,{},r):{};let c=new Set;for(let l of s)if(typeof l==
"string"||typeof l=="number"||typeof l=="symbol"){if(c.add(typeof l=="number"?l.toString():l),l==="__proto__")continue;let d=t.
keyType._zod.run({value:l,issues:[]},r);if(d instanceof Promise)throw new Error("Async schemas not supported in object k\
eys currently");if(d.issues.length){i.issues.push({code:"invalid_key",origin:"record",issues:d.issues.map(v=>gt(v,r,Fe())),
input:l,path:[l],inst:e});continue}let f=d.value;if(f==="__proto__")continue;let h=t.valueType._zod.run({value:o[l],issues:[]},
r);h instanceof Promise?a.push(h.then(v=>{v.issues.length&&i.issues.push(...ht(l,v.issues)),i.value[f]=v.value})):(h.issues.
length&&i.issues.push(...ht(l,h.issues)),i.value[f]=h.value)}let u;for(let l in o)if(!c.has(l))if(t.mode==="loose"){if(l===
"__proto__")continue;i.value[l]=o[l]}else u=u??[],u.push(l);u&&u.length>0&&i.issues.push({code:"unrecognized_keys",input:o,
inst:e,keys:u,continue:!0})}else{i.value=n?n.alloc(e,i,{},r):{};let c;for(let u of Reflect.ownKeys(o)){if(u==="__proto__"||
!Object.prototype.propertyIsEnumerable.call(o,u))continue;let l=t.keyType._zod.run({value:u,issues:[]},r);if(l instanceof
Promise)throw new Error("Async schemas not supported in object keys currently");if(typeof u=="string"&&Yt.test(u)&&l.issues.
length){let v=t.keyType._zod.run({value:Number(u),issues:[]},r);if(v instanceof Promise)throw new Error("Async schemas n\
ot supported in object keys currently");v.issues.length===0&&(l=v)}if(l.issues.length){t.mode==="loose"?i.value[u]=o[u]:
s?(c=c??[],c.push(u)):i.issues.push({code:"invalid_key",origin:"record",issues:l.issues.map(v=>gt(v,r,Fe())),input:u,path:[
u],inst:e});continue}let f=l.value;if(f==="__proto__")continue;let h=t.valueType._zod.run({value:o[u],issues:[]},r);h instanceof
Promise?a.push(h.then(v=>{v.issues.length&&i.issues.push(...ht(u,v.issues)),i.value[f]=v.value})):(h.issues.length&&i.issues.
push(...ht(u,h.issues)),i.value[f]=h.value)}c&&c.length>0&&i.issues.push({code:"unrecognized_keys",input:o,inst:e,keys:c,
continue:!0})}return a.length?Promise.all(a).then(()=>i):i}}),rf=N("$ZodMap",(e,t)=>{_e.init(e,t);let n=Ye.memoizer;n?.attach(
e),e._zod.parse=(i,r)=>{let o=i.value;if(!(o instanceof Map))return i.issues.push({expected:"map",code:"invalid_type",input:o,
inst:e}),i;let a=[];i.value=n?n.alloc(e,i,new Map,r):new Map;let s=r?.abortEarly,c=i.issues.length;for(let[u,l]of o){if(s&&
i.issues.length!==c){if(lt(i,c))break;c=i.issues.length}let d=t.keyType._zod.run({value:u,issues:[]},r),f=t.valueType._zod.
run({value:l,issues:[]},r);d instanceof Promise||f instanceof Promise?a.push(Promise.all([d,f]).then(([h,v])=>{r_(h,v,i,
u,o,e,r)})):r_(d,f,i,u,o,e,r)}return a.length?Promise.all(a).then(()=>i):i},Kp(e,zk)});function r_(e,t,n,i,r,o,a){e.issues.
length&&(bi.has(typeof i)?n.issues.push(...ht(i,e.issues)):n.issues.push({code:"invalid_key",origin:"map",input:r,inst:o,
issues:e.issues.map(s=>gt(s,a,Fe()))})),t.issues.length&&(bi.has(typeof i)?n.issues.push(...ht(i,t.issues)):n.issues.push(
{origin:"map",code:"invalid_element",input:r,inst:o,key:i,issues:t.issues.map(s=>gt(s,a,Fe()))})),n.value.set(e.value,t.
value)}var nf=N("$ZodSet",(e,t)=>{_e.init(e,t);let n=Ye.memoizer;n?.attach(e),e._zod.parse=(i,r)=>{let o=i.value;if(!(o instanceof
Set))return i.issues.push({input:o,inst:e,expected:"set",code:"invalid_type"}),i;let a=[];i.value=n?n.alloc(e,i,new Set,
r):new Set;let s=r?.abortEarly,c=i.issues.length;for(let u of o){if(s&&i.issues.length!==c){if(lt(i,c))break;c=i.issues.
length}let l=t.valueType._zod.run({value:u,issues:[]},r);l instanceof Promise?a.push(l.then(d=>n_(d,i))):n_(l,i)}return a.
length?Promise.all(a).then(()=>i):i},Kp(e,wk)});function n_(e,t){e.issues.length&&t.issues.push(...e.issues),t.value.add(
e.value)}var of=N("$ZodEnum",(e,t)=>{_e.init(e,t);let n=An(t.entries),i=new Set(n);e._zod.values=i,ke(e,"pattern",r=>{let o=An(
r.def.entries).filter(a=>bi.has(typeof a));return new RegExp(o.length?`^(${o.map(a=>Pt(a.toString())).join("|")})$`:"^[^\
\\s\\S]$")}),e._zod.parse=(r,o)=>{let a=r.value;return i.has(a)||r.issues.push({code:"invalid_value",values:n,input:a,inst:e}),
r}}),af=N("$ZodLiteral",(e,t)=>{_e.init(e,t);let n=new Set(t.values);e._zod.values=n,ke(e,"pattern",i=>{let r=i.def.values;
return new RegExp(r.length?`^(${r.map(o=>typeof o=="string"?Pt(o):o?Pt(o.toString()):String(o)).join("|")})$`:"^[^\\s\\S]$")}),
e._zod.parse=(i,r)=>{let o=i.value;return n.has(o)||i.issues.push({code:"invalid_value",values:t.values,input:o,inst:e}),
i}}),sf=N("$ZodFile",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>{let r=n.value;return r instanceof File||n.issues.push({expected:"\
file",code:"invalid_type",input:r,inst:e}),n}}),cf=N("$ZodTransform",(e,t)=>{_e.init(e,t),e._zod.optin="optional",Ye.memoizer?.
guard(e),e._zod.parse=(n,i)=>{if(i.direction==="backward")throw new hr(e.constructor.name);let r=t.transform(n.value,n);
if(i.async)return(r instanceof Promise?r:Promise.resolve(r)).then(a=>(n.value=a,n));if(r instanceof Promise)throw new vt;
return n.value=r,n}});function o_(e,t){return e.value=t.issues.length?void 0:t.value,e}var ec=N("$ZodOptional",(e,t)=>{_e.
init(e,t),ke(e,"optin",n=>n.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",ke(e,
"values",n=>{let i=n.def.innerType._zod.values;return i?new Set([...i,void 0]):void 0}),ke(e,"pattern",n=>{let i=n.def.innerType.
_zod.pattern;return i?new RegExp(`^(${Xt(i.source)})?$`):void 0}),e._zod.parse=(n,i)=>{if(n.value===void 0){if(t.innerType.
_zod.optin!=="defaulted")return n;let r=t.innerType._zod.run({value:n.value,issues:[]},i);return r instanceof Promise?r.
then(o=>o_(n,o)):o_(n,r)}return t.innerType._zod.run(n,i)}}),uf=N("$ZodExactOptional",(e,t)=>{ec.init(e,t),ke(e,"values",
n=>n.def.innerType._zod.values),ke(e,"pattern",n=>n.def.innerType._zod.pattern),e._zod.parse=(n,i)=>t.innerType._zod.run(
n,i)}),lf=N("$ZodNullable",(e,t)=>{_e.init(e,t),ke(e,"optin",n=>n.def.innerType._zod.optin),ke(e,"optout",n=>n.def.innerType.
_zod.optout),ke(e,"pattern",n=>{let i=n.def.innerType._zod.pattern;return i?new RegExp(`^(${Xt(i.source)}|null)$`):void 0}),
ke(e,"values",n=>n.def.innerType._zod.values?new Set([...n.def.innerType._zod.values,null]):void 0),e._zod.parse=(n,i)=>n.
value===null?n:t.innerType._zod.run(n,i)}),df=N("$ZodDefault",(e,t)=>{_e.init(e,t),e._zod.optin="defaulted",ke(e,"values",
n=>n.def.innerType._zod.values),e._zod.parse=(n,i)=>{if(i.direction==="backward")return t.innerType._zod.run(n,i);if(n.value===
void 0)return n.value=t.defaultValue,n;let r=t.innerType._zod.run(n,i);return r instanceof Promise?r.then(o=>i_(o,t)):i_(
r,t)}});function i_(e,t){return e.value===void 0&&(e.value=t.defaultValue),e}var mf=N("$ZodPrefault",(e,t)=>{_e.init(e,t),
e._zod.optin="defaulted",ke(e,"values",n=>n.def.innerType._zod.values),e._zod.parse=(n,i)=>(i.direction==="backward"||n.
value===void 0&&(n.value=t.defaultValue),t.innerType._zod.run(n,i))}),pf=N("$ZodNonOptional",(e,t)=>{_e.init(e,t),ke(e,"\
values",n=>{let i=n.def.innerType._zod.values;return i?new Set([...i].filter(r=>r!==void 0)):void 0}),e._zod.parse=(n,i)=>{
let r=t.innerType._zod.run(n,i);return r instanceof Promise?r.then(o=>a_(o,e)):a_(r,e)}});function a_(e,t){return!e.issues.
length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:t}),e}var ff=N("$\
ZodSuccess",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>{if(i.direction==="backward")throw new hr("ZodSuccess");let r=t.innerType.
_zod.run(n,i);return r instanceof Promise?r.then(o=>(n.value=o.issues.length===0,n)):(n.value=r.issues.length===0,n)}});
function s_(e,t,n,i){return t.issues.length?(e.value=n.catchValue({...t,value:e.value,error:{issues:t.issues.map(r=>gt(r,
i,Fe()))},input:e.value}),e):(e.value=t.value,t.memo&&(e.memo=!0),e)}var hf=N("$ZodCatch",(e,t)=>{_e.init(e,t),ke(e,"opt\
in",n=>n.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),ke(e,"optout",n=>n.def.innerType._zod.optout),ke(
e,"values",n=>n.def.innerType._zod.values),e._zod.parse=(n,i)=>{if(i.direction==="backward")return t.innerType._zod.run(
n,i);let r=t.innerType._zod.run({value:n.value,issues:[]},i);return r instanceof Promise?r.then(o=>s_(n,o,t,i)):s_(n,r,t,
i)}}),gf=N("$ZodNaN",(e,t)=>{_e.init(e,t),e._zod.parse=(n,i)=>((typeof n.value!="number"||!Number.isNaN(n.value))&&n.issues.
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
issues:e.issues},i)}var vf=N("$ZodPreprocess",(e,t)=>{tc.init(e,t)}),yf=N("$ZodReadonly",(e,t)=>{_e.init(e,t),ke(e,"prop\
Values",n=>n.def.innerType._zod.propValues),ke(e,"values",n=>n.def.innerType._zod.values),ke(e,"optin",n=>n.def.innerType?.
_zod?.optin),ke(e,"optout",n=>n.def.innerType?._zod?.optout),e._zod.parse=(n,i)=>{if(i.direction==="backward")return t.innerType.
_zod.run(n,i);let r=t.innerType._zod.run(n,i);return r instanceof Promise?r.then(c_):c_(r)}});function c_(e){return e.memo||
(e.value=Object.freeze(e.value)),e}function Ik(e){let t=e._zod.def,n=t.pattern,i=!!t.format?.includes("int"),r,o;for(let s of t.
checks??[]){let c=s._zod.def;c.pattern&&(n=c.pattern),i||(i=!!c.format?.includes("int"));let u=c.minimum??c.length,l=c.maximum??
c.length;u!==void 0&&(r===void 0||u>r)&&(r=u),l!==void 0&&(o===void 0||l<o)&&(o=l)}if(n)return n.source;if(r!==void 0&&o!==
void 0&&r>o)return"(?!)";if(r!==void 0||o!==void 0)return Om({minimum:r,maximum:o}).source;let a=e._zod.pattern;return(i&&
a===Yt?ji:a)?.source}function cp(e){let t=e._zod.def,n=e._zod.pattern?.source,i=t.innerType??e._zod.innerType;if(i){let r=i.
_zod.pattern?.source,o=cp(i);return n&&r&&o&&o!==r?n.replace(Xt(r),()=>Xt(o)):n}if(t.options){let r=t.options.map(cp);if(r.
every(Boolean))return`^(${r.map(o=>Xt(o)).join("|")})$`}return Ik(e)}var _f=N("$ZodTemplateLiteral",(e,t)=>{_e.init(e,t);
let n=[];for(let i of t.parts)if(typeof i=="object"&&i!==null){let r=cp(i);if(!r)throw new Error(`Invalid template liter\
al part, no pattern found: ${[...i._zod.traits].shift()}`);n.push(Xt(r))}else if(i===null||Bd.has(typeof i))n.push(Pt(`${i}`));else
throw new Error(`Invalid template literal part: ${i}`);e._zod.pattern=new RegExp(`^${n.join("")}$`),e._zod.parse=(i,r)=>typeof i.
value!="string"?(i.issues.push({input:i.value,inst:e,expected:"string",code:"invalid_type"}),i):(e._zod.pattern.lastIndex=
0,e._zod.pattern.test(i.value)||i.issues.push({input:i.value,inst:e,code:"invalid_format",format:t.format??"template_lit\
eral",pattern:e._zod.pattern.source}),i)}),bf=N("$ZodFunction",(e,t)=>(_e.init(e,t),Object.defineProperty(e,"_def",{value:t}),
e._zod.def=t,e.implement=n=>{if(typeof n!="function")throw new Error("implement() must be called with a function");return Object.
defineProperty(function(...i){let r=e._def.input?$s(e._def.input,i):i,o=Reflect.apply(n,this,r);return e._def.output?$s(
e._def.output,o):o},"_zod",{value:e._zod,enumerable:!1})},e.implementAsync=n=>{if(typeof n!="function")throw new Error("\
implementAsync() must be called with a function");return Object.defineProperty(async function(...i){let r=e._def.input?await Ss(
e._def.input,i):i,o=await Reflect.apply(n,this,r);return e._def.output?await Ss(e._def.output,o):o},"_zod",{value:e._zod,
enumerable:!1})},e._zod.parse=(n,i)=>typeof n.value!="function"?(n.issues.push({code:"invalid_type",expected:"function",
input:n.value,inst:e}),n):(e._def.output&&e._def.output._zod.def.type==="promise"?n.value=e.implementAsync(n.value):n.value=
e.implement(n.value),n),e.input=(...n)=>{let i=e.constructor;return Array.isArray(n[0])?new i({type:"function",input:new Qs(
{type:"tuple",items:n[0],rest:n[1]}),output:e._def.output}):new i({type:"function",input:n[0],output:e._def.output})},e.
output=n=>{let i=e.constructor;return new i({type:"function",input:e._def.input,output:n})},e)),$f=N("$ZodPromise",(e,t)=>{
_e.init(e,t),e._zod.parse=(n,i)=>Promise.resolve(n.value).then(r=>t.innerType._zod.run({value:r,issues:[]},i))}),Fi=N("$\
ZodLazy",(e,t)=>{_e.init(e,t),Fd(e._zod,"innerType",()=>{let n=t;return n._cachedInner||(n._cachedInner=t.getter()),n._cachedInner}),
ke(e,"pattern",n=>n.innerType?._zod?.pattern),ke(e,"propValues",n=>n.innerType?._zod?.propValues),ke(e,"optin",n=>n.innerType?.
_zod?.optin??void 0),ke(e,"optout",n=>n.innerType?._zod?.optout??void 0),e._zod.parse=(n,i)=>e._zod.innerType._zod.run(n,
i)}),Sf=N("$ZodCustom",(e,t)=>{Me.init(e,t),_e.init(e,t),e._zod.parse=(n,i)=>n,e._zod.check=n=>{let i=n.value,r=t.fn(i);
if(r instanceof Promise)return r.then(o=>u_(o,n,i,e));u_(r,n,i,e)}});function u_(e,t,n,i){if(!e){let r={code:"custom",input:n,
inst:i,path:[...i._zod.def.path??[]],continue:!i._zod.def.abort};i._zod.def.params&&(r.params=i._zod.def.params),t.issues.
push(Ln(r))}}var ic=class extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name=
"ZodCyclicError"}},wf="~memo",v_=[];function y_(e){return e!==null&&typeof e=="object"}function zf(e){return e.map(t=>t.
path?{...t,path:t.path.slice()}:{...t})}var __=new WeakMap,Kn=0,oc=1,Ji=2;function Hi(e,t,n){let i=__.get(e);if(i!==void 0)
return i?Ji:Kn;if(t.has(e))return Ji;t.add(e);let r=Kn,o=l=>{if(r!==Ji&&l?._zod){let d=Hi(l,t,n);d>r&&(r=d)}},a=(l,d)=>{
let f=Kn;for(let h of Reflect.ownKeys(l)){let v=Object.getOwnPropertyDescriptor(l,h);if(d&&!v.enumerable)continue;let _=v.
get?oc:v.value?._zod?Hi(v.value,t,n):Kn;_>f&&(f=_)}return f},s=l=>{l>r&&(r=l)},c=e._zod.def,u=c.type;switch(u){case"obje\
ct":{let l=qn(c);s(l?a(l,!0):oc),o(c.catchall);break}case"array":o(c.element);break;case"tuple":for(let l of c.items)o(l);
o(c.rest);break;case"record":case"map":o(c.keyType),o(c.valueType);break;case"set":o(c.valueType);break;case"union":for(let l of c.
options)o(l);break;case"intersection":o(c.left),o(c.right);break;case"optional":case"nullable":case"default":case"prefau\
lt":case"catch":case"readonly":case"nonoptional":case"promise":case"success":o(c.innerType);break;case"pipe":o(c.in),o(c.
out);break;case"function":o(c.input),o(c.output);break;case"lazy":{let l=c._cachedInner??(n?e._zod.innerType:void 0);s(l?
Hi(l,t,!1):oc);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"\
undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"\
file":case"transform":case"custom":break;default:for(let l in c){let d=Object.getOwnPropertyDescriptor(c,l);if(!d||d.get)
continue;let f=d.value;if(!(!f||typeof f!="object")){if(f._zod)o(f);else if(Array.isArray(f))for(let h of f)o(h)}}}return t.
delete(e),Rk(e,r)}function Rk(e,t){return t!==oc&&__.set(e,t===Ji),t}function ac(e){return Hi(e,new Set,!0)!==Kn}function Pk(e,t){
let n=e.buckets.get(t);return n||(n=new WeakMap,e.buckets.set(t,n)),n}var rc,nc=[],Ek={alloc(e,t,n){let i=rc;if(!i)return n;
rc=void 0;let r={value:n,issues:null};return i.set(t.value,r),nc.push(r),n},guard(e){var t;(t=e._zod).deferred??(t.deferred=
[]),e._zod.deferred.push(()=>{let n=e._zod.parse,i=(r,o)=>{if(o.direction!=="backward"&&sc(o,r.value))throw new ic;return n(
r,o)};e._zod.parse=i,e._zod.run===n&&(e._zod.run=i)})},attach(e){var t;let n,i=!1,r,o;(t=e._zod).deferred??(t.deferred=[]),
e._zod.deferred.push(()=>{let a=e._zod.parse,s=(c,u)=>{if(n===void 0){let g=Hi(e,new Set,!1);if(g===Kn)return e._zod.parse=
a,e._zod.run===s&&(e._zod.run=a),a(c,u);g===Ji||i?n=!0:i=!0}let l=c.value;if(!y_(l))return a(c,u);let d=u[wf];d||(d={buckets:new WeakMap,
backEdges:void 0},u[wf]=d);let f;r===u?f=o:(f=Pk(d,e),r=u,o=f);let h=f.get(l);if(h)return c.value=h.value,h.issues?h.issues.
length&&c.issues.push(...zf(h.issues)):(c.memo=!0,d.backEdges??(d.backEdges=new WeakSet),d.backEdges.add(h.value)),c;rc=
f;let v=nc.length,_=a(c,u);rc=void 0;let b=nc.length>v?nc.pop():void 0;return _ instanceof Promise?_.then(g=>(b&&(b.issues=
g.issues.length?zf(g.issues):v_),g)):(b&&(b.issues=_.issues.length?zf(_.issues):v_),_)};e._zod.parse=s,e._zod.run===a&&(e.
_zod.run=s)})}};function Bi(){return Ek}function sc(e,t){let n=e[wf]?.backEdges;return n!==void 0&&y_(t)&&n.has(t)}var Gi={};Gt(Gi,{ar:()=>b_,az:()=>$_,be:()=>z_,bg:()=>w_,bn:()=>k_,ca:()=>I_,ckb:()=>R_,cs:()=>P_,da:()=>E_,de:()=>T_,el:()=>x_,
en:()=>cc,eo:()=>O_,es:()=>j_,fa:()=>N_,fi:()=>C_,fr:()=>A_,frCA:()=>D_,gu:()=>M_,he:()=>q_,hi:()=>U_,hr:()=>L_,hu:()=>V_,
hy:()=>F_,id:()=>J_,is:()=>H_,it:()=>B_,ja:()=>K_,ka:()=>G_,kh:()=>W_,km:()=>uc,kn:()=>X_,ko:()=>Y_,lt:()=>eb,mk:()=>tb,
ms:()=>rb,ne:()=>nb,nl:()=>ob,nn:()=>ib,no:()=>ab,ota:()=>sb,pl:()=>ub,ps:()=>cb,pt:()=>lb,ptBR:()=>db,ro:()=>mb,ru:()=>fb,
sk:()=>hb,sl:()=>gb,sv:()=>vb,ta:()=>yb,tg:()=>_b,th:()=>bb,tk:()=>$b,tr:()=>Sb,ua:()=>zb,uk:()=>lc,ur:()=>wb,uz:()=>kb,
vi:()=>Ib,yo:()=>Eb,zhCN:()=>Rb,zhTW:()=>Pb});var Tk=()=>{let e={string:{unit:"\u062D\u0631\u0641",verb:"\u0623\u0646 \u064A\u062D\u0648\u064A"},file:{unit:"\u0628\u0627\u064A\u062A",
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
i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.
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
return"\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644"}}};function b_(){return{localeError:Tk()}}var xk=()=>{let e={string:{unit:"simvol",verb:"olmal\u0131d\u0131r"},file:{unit:"bayt",verb:"olmal\u0131d\u0131r"},array:{
unit:"element",verb:"olmal\u0131d\u0131r"},set:{unit:"element",verb:"olmal\u0131d\u0131r"},map:{unit:"element",verb:"olm\
al\u0131d\u0131r"}};function t(r){return e[r]??null}let n={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"\
UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"\
KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 ad\
dress",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-enc\
oded string",json_string:"JSON string",e164:"E.164 number",credit_card:"kredit kart\u0131 n\xF6mr\u0259si",currency_code:"\
valyuta kodu",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{
let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n instanc\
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
function $_(){return{localeError:xk()}}function S_(e,t,n,i){let r=Math.abs(e),o=r%10,a=r%100;return a>=11&&a<=19?i:o===1?t:o>=2&&o<=4?n:i}var Ok=()=>{let e={string:{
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
type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u045E\u0441\u044F\
 instanceof ${r.expected}, \u0430\u0442\u0440\u044B\u043C\u0430\u043D\u0430 ${s}`:`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u045E\u0441\u044F ${o}\
, \u0430\u0442\u0440\u044B\u043C\u0430\u043D\u0430 ${s}`}case"invalid_value":return r.values.length===1?`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\
\u0434: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F ${J(r.values[0])}`:`\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0432\u0430\u0440\u044B\u044F\u043D\u0442: \u0447\u0430\u043A\u0430\u045E\u0441\u044F \u0430\u0434\u0437\u0456\u043D \u0437 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);if(a){let s=Number(r.maximum),c=S_(s,a.unit.one,
a.unit.few,a.unit.many);return`\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u0432\u044F\u043B\u0456\u043A\u0456: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r.
origin??"\u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435"} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 ${a.verb} ${o}${r.
maximum.toString()} ${c}`}return`\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u0432\u044F\u043B\u0456\u043A\u0456: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r.
origin??"\u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435"} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 \u0431\u044B\u0446\u044C ${o}${r.
maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",a=t(r.origin);if(a){let s=Number(r.minimum),c=S_(s,a.unit.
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
function z_(){return{localeError:Ok()}}var jk=()=>{let e={string:{unit:"\u0441\u0438\u043C\u0432\u043E\u043B\u0430",verb:"\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430"},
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
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(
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
return"\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434"}}};function w_(){return{localeError:jk()}}var Nk=()=>{let e={string:{unit:"\u0985\u0995\u09CD\u09B7\u09B0",verb:"\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7"},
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
expected]??r.expected,a=B(r.input),s=i[a]??a;return`\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F: \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u09B6\u09BF\u09A4 ${o}\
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
function k_(){return{localeError:Nk()}}var Ck=()=>{let e={string:{unit:"car\xE0cters",verb:"contenir"},file:{unit:"bytes",verb:"contenir"},array:{unit:"element\
s",verb:"contenir"},set:{unit:"elements",verb:"contenir"},map:{unit:"elements",verb:"contenir"}};function t(r){return e[r]??
null}let n={regex:"entrada",email:"adre\xE7a electr\xF2nica",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"\
UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"data i hora \
ISO",date:"data ISO",time:"hora ISO",duration:"durada ISO",ipv4:"adre\xE7a IPv4",ipv6:"adre\xE7a IPv6",mac:"adre\xE7a MAC",
cidrv4:"rang IPv4",cidrv6:"rang IPv6",base64:"cadena codificada en base64",base64url:"cadena codificada en base64url",json_string:"\
cadena JSON",e164:"n\xFAmero E.164",credit_card:"n\xFAmero de targeta de cr\xE8dit",currency_code:"codi de moneda",iban:"\
IBAN",jwt:"JWT",template_literal:"entrada"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Tipus inv\xE0lid: s'esperava instanceof ${r.expected}\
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
ntrada inv\xE0lida"}}};function I_(){return{localeError:Ck()}}var Ak=()=>{let e={string:{unit:"\u067E\u06CC\u062A",verb:"\u0628\u06CE\u062A"},file:{unit:"\u0628\u0627\u06CC\u062A",verb:"\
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
never",map:"map",set:"set"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??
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
function R_(){return{localeError:Ak()}}var Dk=()=>{let e={string:{unit:"znak\u016F",verb:"m\xEDt"},file:{unit:"bajt\u016F",verb:"m\xEDt"},array:{unit:"prvk\u016F",
verb:"m\xEDt"},set:{unit:"prvk\u016F",verb:"m\xEDt"},map:{unit:"prvk\u016F",verb:"m\xEDt"}};function t(r){return e[r]??null}
let n={regex:"regul\xE1rn\xED v\xFDraz",email:"e-mailov\xE1 adresa",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",
uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"datu\
m a \u010Das ve form\xE1tu ISO",date:"datum ve form\xE1tu ISO",time:"\u010Das ve form\xE1tu ISO",duration:"doba trv\xE1n\xED I\
SO",ipv4:"IPv4 adresa",ipv6:"IPv6 adresa",mac:"MAC adresa",cidrv4:"rozsah IPv4",cidrv6:"rozsah IPv6",base64:"\u0159et\u011Bzec zak\
\xF3dovan\xFD ve form\xE1tu base64",base64url:"\u0159et\u011Bzec zak\xF3dovan\xFD ve form\xE1tu base64url",json_string:"\
\u0159et\u011Bzec ve form\xE1tu JSON",e164:"\u010D\xEDslo E.164",credit_card:"\u010D\xEDslo kreditn\xED karty",currency_code:"\
k\xF3d m\u011Bny",iban:"IBAN",jwt:"JWT",template_literal:"vstup"},i={nan:"NaN",number:"\u010D\xEDslo",string:"\u0159et\u011Bzec",
function:"funkce",array:"pole"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),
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
lement":return`Neplatn\xE1 hodnota v ${r.origin}`;default:return"Neplatn\xFD vstup"}}};function P_(){return{localeError:Dk()}}var Mk=()=>{let e={string:{unit:"tegn",verb:"havde"},file:{unit:"bytes",verb:"havde"},array:{unit:"elementer",verb:"inde\
holdt"},set:{unit:"elementer",verb:"indeholdt"},map:{unit:"elementer",verb:"indeholdt"}};function t(r){return e[r]??null}
let n={regex:"input",email:"e-mailadresse",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"n\
anoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO dato- og klokkesl\xE6t",date:"\
ISO-dato",time:"ISO-klokkesl\xE6t",duration:"ISO-varighed",ipv4:"IPv4-adresse",ipv6:"IPv6-adresse",mac:"MAC-adresse",cidrv4:"\
IPv4-spektrum",cidrv6:"IPv6-spektrum",base64:"base64-kodet streng",base64url:"base64url-kodet streng",json_string:"JSON-\
streng",e164:"E.164-nummer",credit_card:"kreditkortnummer",currency_code:"valutakode",iban:"IBAN",jwt:"JWT",template_literal:"\
input"},i={nan:"NaN",string:"streng",number:"tal",boolean:"boolean",array:"liste",object:"objekt",set:"s\xE6t",file:"fil"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(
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
invalid_element":return`Ugyldig v\xE6rdi i ${r.origin}`;default:return"Ugyldigt input"}}};function E_(){return{localeError:Mk()}}var qk=()=>{let e={string:{unit:"Zeichen",verb:"zu haben"},file:{unit:"Bytes",verb:"zu haben"},array:{unit:"Elemente",verb:"\
zu haben"},set:{unit:"Elemente",verb:"zu haben"},map:{unit:"Elemente",verb:"zu haben"}};function t(r){return e[r]??null}
let n={regex:"Eingabe",email:"E-Mail-Adresse",url:"URL",emoji:"Emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"\
nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO-Datum und -Uhrzeit",date:"\
ISO-Datum",time:"ISO-Uhrzeit",duration:"ISO-Dauer",ipv4:"IPv4-Adresse",ipv6:"IPv6-Adresse",mac:"MAC-Adresse",cidrv4:"IPv\
4-Bereich",cidrv6:"IPv6-Bereich",base64:"Base64-codierter String",base64url:"Base64-URL-codierter String",json_string:"J\
SON-String",e164:"E.164-Nummer",credit_card:"Kreditkartennummer",currency_code:"W\xE4hrungscode",iban:"IBAN",jwt:"JWT",template_literal:"\
Eingabe"},i={nan:"NaN",number:"Zahl",array:"Array"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.
expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Ung\xFCltige Eingabe: erwartet instanceof ${r.expected}\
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
t in ${r.origin}`;default:return"Ung\xFCltige Eingabe"}}};function T_(){return{localeError:qk()}}var Uk=()=>{let e={string:{unit:"\u03C7\u03B1\u03C1\u03B1\u03BA\u03C4\u03AE\u03C1\u03B5\u03C2",verb:"\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9"},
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
invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return typeof r.expected=="string"&&/^[A-Z]/.test(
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
function x_(){return{localeError:Uk()}}var Lk=()=>{let e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"\
to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function t(o){return e[o]??null}let n={
regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",
guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"\
ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"\
IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 nu\
mber",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={
nan:"NaN"};function r(o,a){return o==="number"&&typeof a=="number"&&!Number.isFinite(a)?String(a):i[o]??o}return o=>{switch(o.
code){case"invalid_type":{let a=r(o.expected),s=B(o.input),c=r(s,o.input);return`Invalid input: expected ${a}, received ${c}`}case"\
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
invalid_element":return`Invalid value in ${o.origin}`;default:return"Invalid input"}}};function cc(){return{localeError:Lk()}}var Vk=()=>{let e={string:{unit:"karaktrojn",verb:"havi"},file:{unit:"bajtojn",verb:"havi"},array:{unit:"elementojn",verb:"\
havi"},set:{unit:"elementojn",verb:"havi"},map:{unit:"elementojn",verb:"havi"}};function t(r){return e[r]??null}let n={regex:"\
enigo",email:"retadreso",url:"URL",emoji:"emo\u011Dio",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"\
GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO-datotempo",date:"ISO-dato",time:"ISO-t\
empo",duration:"ISO-da\u016Dro",ipv4:"IPv4-adreso",ipv6:"IPv6-adreso",mac:"MAC-adreso",cidrv4:"IPv4-rango",cidrv6:"IPv6-\
rango",base64:"64-ume kodita karaktraro",base64url:"URL-64-ume kodita karaktraro",json_string:"JSON-karaktraro",e164:"E.\
164-nombro",credit_card:"kreditkarta numero",currency_code:"valuta kodo",iban:"IBAN",jwt:"JWT",template_literal:"enigo"},
i={nan:"NaN",number:"nombro",array:"tabelo",null:"senvalora"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Nevalida enigo: atendi\u011Dis instanceof ${r.expected}\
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
Nevalida valoro en ${r.origin}`;default:return"Nevalida enigo"}}};function O_(){return{localeError:Vk()}}var Zk=()=>{let e={string:{unit:"caracteres",verb:"tener"},file:{unit:"bytes",verb:"tener"},array:{unit:"elementos",verb:"\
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
pe":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Entrada inv\xE1lida: se espera\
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
r.origin}`;default:return"Entrada inv\xE1lida"}}};function j_(){return{localeError:Zk()}}var Fk=()=>{let e={string:{unit:"\u06A9\u0627\u0631\u0627\u06A9\u062A\u0631",verb:"\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F"},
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
type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A i\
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
return"\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631"}}};function N_(){return{localeError:Fk()}}var Jk=()=>{let e={string:{unit:"merkki\xE4",subject:"merkkijonon"},file:{unit:"tavua",subject:"tiedoston"},array:{unit:"\
alkiota",subject:"listan"},set:{unit:"alkiota",subject:"joukon"},map:{unit:"alkiota",subject:"kuvauksen"},number:{unit:"",
subject:"luvun"},bigint:{unit:"",subject:"suuren kokonaisluvun"},int:{unit:"",subject:"kokonaisluvun"},date:{unit:"",subject:"\
p\xE4iv\xE4m\xE4\xE4r\xE4n"}};function t(r){return e[r]??null}let n={regex:"s\xE4\xE4nn\xF6llinen lauseke",email:"s\xE4hk\xF6p\
ostiosoite",url:"URL-osoite",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"\
cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO-aikaleima",date:"ISO-p\xE4iv\xE4m\xE4\xE4r\xE4",time:"\
ISO-aika",duration:"ISO-kesto",ipv4:"IPv4-osoite",ipv6:"IPv6-osoite",mac:"MAC-osoite",cidrv4:"IPv4-alue",cidrv6:"IPv6-al\
ue",base64:"base64-koodattu merkkijono",base64url:"base64url-koodattu merkkijono",json_string:"JSON-merkkijono",e164:"E.\
164-luku",credit_card:"luottokortin numero",currency_code:"valuuttakoodi",iban:"IBAN",jwt:"JWT",template_literal:"templa\
attimerkkijono"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),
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
return"Virheellinen sy\xF6te"}}};function C_(){return{localeError:Jk()}}var Hk=()=>{let e={string:{unit:"caract\xE8res",verb:"avoir"},file:{unit:"octets",verb:"avoir"},array:{unit:"\xE9l\xE9ments",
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
id_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Entr\xE9e invalide : inst\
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
return"Entr\xE9e invalide"}}};function A_(){return{localeError:Hk()}}var Bk=()=>{let e={string:{unit:"caract\xE8res",verb:"avoir"},file:{unit:"octets",verb:"avoir"},array:{unit:"\xE9l\xE9ments",
verb:"avoir"},set:{unit:"\xE9l\xE9ments",verb:"avoir"},map:{unit:"\xE9l\xE9ments",verb:"avoir"}};function t(r){return e[r]??
null}let n={regex:"entr\xE9e",email:"adresse courriel",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv\
6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"date-heure ISO",date:"\
date ISO",time:"heure ISO",duration:"dur\xE9e ISO",ipv4:"adresse IPv4",ipv6:"adresse IPv6",mac:"adresse MAC",cidrv4:"pla\
ge IPv4",cidrv6:"plage IPv6",base64:"cha\xEEne encod\xE9e en base64",base64url:"cha\xEEne encod\xE9e en base64url",json_string:"\
cha\xEEne JSON",e164:"num\xE9ro E.164",credit_card:"num\xE9ro de carte de cr\xE9dit",currency_code:"code de devise",iban:"\
IBAN",jwt:"JWT",template_literal:"entr\xE9e"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Entr\xE9e invalide : attendu instanceof ${r.expected}\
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
return"Entr\xE9e invalide"}}};function D_(){return{localeError:Bk()}}var Kk=()=>{let e={string:{unit:"\u0A85\u0A95\u0ACD\u0AB7\u0AB0",verb:"\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F"},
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
valid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return`\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F: \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\u0AA4 ${o}\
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
return"\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F"}}};function M_(){return{localeError:Kk()}}var Gk=()=>{let e={string:{label:"\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA",gender:"f"},number:{label:"\u05DE\u05E1\u05E4\u05E8",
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
code){case"invalid_type":{let l=u.expected,d=c[l??""]??i(l),f=B(u.input),h=c[f]??e[f]?.label??f;return/^[A-Z]/.test(u.expected)?
`\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA instanceof ${u.
expected}, \u05D4\u05EA\u05E7\u05D1\u05DC ${h}`:`\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${d}\
, \u05D4\u05EA\u05E7\u05D1\u05DC ${h}`}case"invalid_value":{if(u.values.length===1)return`\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05E2\u05E8\u05DA \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05D5\u05EA ${J(
u.values[0])}`;let l=u.values.map(h=>J(h));if(u.values.length===2)return`\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D4\u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D4\u05DF ${l[0]}\
 \u05D0\u05D5 ${l[1]}`;let d=l[l.length-1];return`\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D4\u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D4\u05DF ${l.
slice(0,-1).join(", ")} \u05D0\u05D5 ${d}`}case"too_big":{let l=a(u.origin),d=r(u.origin??"value");if(u.origin==="string")
return`${l?.longLabel??"\u05D0\u05E8\u05D5\u05DA"} \u05DE\u05D3\u05D9: ${d} \u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05DB\u05D9\u05DC ${u.
maximum.toString()} ${l?.unit??""} ${u.inclusive?"\u05D0\u05D5 \u05E4\u05D7\u05D5\u05EA":"\u05DC\u05DB\u05DC \u05D4\u05D9\u05D5\u05EA\u05E8"}`.
trim();if(u.origin==="number"){let v=u.inclusive?`\u05E7\u05D8\u05DF \u05D0\u05D5 \u05E9\u05D5\u05D5\u05D4 \u05DC-${u.maximum}`:
`\u05E7\u05D8\u05DF \u05DE-${u.maximum}`;return`\u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9: ${d} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${v}`}
if(u.origin==="array"||u.origin==="set"){let v=u.origin==="set"?"\u05E6\u05E8\u05D9\u05DB\u05D4":"\u05E6\u05E8\u05D9\u05DA",
_=u.inclusive?`${u.maximum} ${l?.unit??""} \u05D0\u05D5 \u05E4\u05D7\u05D5\u05EA`:`\u05E4\u05D7\u05D5\u05EA \u05DE-${u.maximum}\
 ${l?.unit??""}`;return`\u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9: ${d} ${v} \u05DC\u05D4\u05DB\u05D9\u05DC ${_}`.trim()}
let f=u.inclusive?"<=":"<",h=o(u.origin??"value");return l?.unit?`${l.longLabel} \u05DE\u05D3\u05D9: ${d} ${h} ${f}${u.maximum.
toString()} ${l.unit}`:`${l?.longLabel??"\u05D2\u05D3\u05D5\u05DC"} \u05DE\u05D3\u05D9: ${d} ${h} ${f}${u.maximum.toString()}`}case"\
too_small":{let l=a(u.origin),d=r(u.origin??"value");if(u.origin==="string")return`${l?.shortLabel??"\u05E7\u05E6\u05E8"}\
 \u05DE\u05D3\u05D9: ${d} \u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05DB\u05D9\u05DC ${u.minimum.toString()} ${l?.unit??
""} ${u.inclusive?"\u05D0\u05D5 \u05D9\u05D5\u05EA\u05E8":"\u05DC\u05E4\u05D7\u05D5\u05EA"}`.trim();if(u.origin==="numbe\
r"){let v=u.inclusive?`\u05D2\u05D3\u05D5\u05DC \u05D0\u05D5 \u05E9\u05D5\u05D5\u05D4 \u05DC-${u.minimum}`:`\u05D2\u05D3\u05D5\u05DC \u05DE-${u.
minimum}`;return`\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${d} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${v}`}
if(u.origin==="array"||u.origin==="set"){let v=u.origin==="set"?"\u05E6\u05E8\u05D9\u05DB\u05D4":"\u05E6\u05E8\u05D9\u05DA";
if(u.minimum===1&&u.inclusive){let b=(u.origin==="set","\u05DC\u05E4\u05D7\u05D5\u05EA \u05E4\u05E8\u05D9\u05D8 \u05D0\u05D7\u05D3");
return`\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${d} ${v} \u05DC\u05D4\u05DB\u05D9\u05DC ${b}`}let _=u.inclusive?`${u.minimum}\
 ${l?.unit??""} \u05D0\u05D5 \u05D9\u05D5\u05EA\u05E8`:`\u05D9\u05D5\u05EA\u05E8 \u05DE-${u.minimum} ${l?.unit??""}`;return`\
\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${d} ${v} \u05DC\u05D4\u05DB\u05D9\u05DC ${_}`.trim()}let f=u.inclusive?">=":">",
h=o(u.origin??"value");return l?.unit?`${l.shortLabel} \u05DE\u05D3\u05D9: ${d} ${h} ${f}${u.minimum.toString()} ${l.unit}`:
`${l?.shortLabel??"\u05E7\u05D8\u05DF"} \u05DE\u05D3\u05D9: ${d} ${h} ${f}${u.minimum.toString()}`}case"invalid_format":{
let l=u;if(l.format==="starts_with")return`\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05D1 "${l.
prefix}"`;if(l.format==="ends_with")return`\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05E1\u05EA\u05D9\u05D9\u05DD \u05D1 "${l.
suffix}"`;if(l.format==="includes")return`\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05DB\u05DC\u05D5\u05DC "${l.
includes}"`;if(l.format==="regex")return`\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05DC\u05EA\u05D1\u05E0\u05D9\u05EA ${l.
pattern}`;let d=s[l.format],f=d?.label??l.format,v=(d?.gender??"m")==="f"?"\u05EA\u05E7\u05D9\u05E0\u05D4":"\u05EA\u05E7\u05D9\u05DF";
return`${f} \u05DC\u05D0 ${v}`}case"not_multiple_of":return`\u05DE\u05E1\u05E4\u05E8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05D5\u05EA \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC ${u.
divisor}`;case"unrecognized_keys":return`\u05DE\u05E4\u05EA\u05D7${u.keys.length>1?"\u05D5\u05EA":""} \u05DC\u05D0 \u05DE\u05D6\u05D5\u05D4${u.
keys.length>1?"\u05D9\u05DD":"\u05D4"}: ${A(u.keys,", ")}`;case"invalid_key":return"\u05E9\u05D3\u05D4 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D1\u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8";case"\
invalid_union":return"\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF";case"invalid_element":return`\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF\
 \u05D1${r(u.origin??"array")}`;default:return"\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF"}}};function q_(){
return{localeError:Gk()}}var Wk=()=>{let e={string:{unit:"\u0905\u0915\u094D\u0937\u0930",verb:"\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F"},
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
i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return`\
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
\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F"}}};function U_(){return{localeError:Wk()}}var Xk=()=>{let e={string:{unit:"znakova",verb:"imati"},file:{unit:"bajtova",verb:"imati"},array:{unit:"stavki",verb:"im\
ati"},set:{unit:"stavki",verb:"imati"}};function t(r){return e[r]??null}let n={regex:"unos",email:"email adresa",url:"UR\
L",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"\
ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datum i vrijeme",date:"ISO datum",time:"ISO vrijeme",duration:"ISO trajanje",
ipv4:"IPv4 adresa",ipv6:"IPv6 adresa",mac:"MAC adresa",cidrv4:"IPv4 raspon",cidrv6:"IPv6 raspon",base64:"base64 kodirani\
 tekst",base64url:"base64url kodirani tekst",json_string:"JSON tekst",e164:"E.164 broj",credit_card:"broj kreditne karti\
ce",currency_code:"kod valute",iban:"IBAN",jwt:"JWT",template_literal:"unos"},i={nan:"NaN",string:"tekst",number:"broj",
boolean:"boolean",array:"niz",object:"objekt",set:"skup",file:"datoteka",date:"datum",bigint:"bigint",symbol:"simbol",undefined:"\
undefined",null:"null",function:"funkcija",map:"mapa"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Neispravan unos: o\u010Dekuje se instanceof ${r.expected}\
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
nos"}}};function L_(){return{localeError:Xk()}}var Yk=()=>{let e={string:{unit:"karakter",verb:"legyen"},file:{unit:"byte",verb:"legyen"},array:{unit:"elem",verb:"legy\
en"},set:{unit:"elem",verb:"legyen"},map:{unit:"elem",verb:"legyen"}};function t(r){return e[r]??null}let n={regex:"beme\
net",email:"email c\xEDm",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",
cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO id\u0151b\xE9lyeg",date:"ISO d\xE1tum",time:"\
ISO id\u0151",duration:"ISO id\u0151intervallum",ipv4:"IPv4 c\xEDm",ipv6:"IPv6 c\xEDm",mac:"MAC c\xEDm",cidrv4:"IPv4 tar\
tom\xE1ny",cidrv6:"IPv6 tartom\xE1ny",base64:"base64-k\xF3dolt string",base64url:"base64url-k\xF3dolt string",json_string:"\
JSON string",e164:"E.164 sz\xE1m",credit_card:"hitelk\xE1rtyasz\xE1m",currency_code:"p\xE9nznemk\xF3d",iban:"IBAN",jwt:"\
JWT",template_literal:"bemenet"},i={nan:"NaN",number:"sz\xE1m",array:"t\xF6mb"};return r=>{switch(r.code){case"invalid_t\
ype":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\xC9rv\xE9nytelen bemenet: a v\xE1r\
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
origin}`;default:return"\xC9rv\xE9nytelen bemenet"}}};function V_(){return{localeError:Yk()}}function Z_(e,t,n){return Math.abs(e)===1?t:n}function Gn(e){if(!e)return"";let t=["\u0561","\u0565","\u0568","\u056B","\
\u0578","\u0578\u0582","\u0585"],n=e[e.length-1];return e+(t.includes(n)?"\u0576":"\u0568")}var Qk=()=>{let e={string:{unit:{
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
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(
r.expected)?`\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 instanceof ${r.
expected}, \u057D\u057F\u0561\u0581\u057E\u0565\u056C \u0567 ${s}`:`\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 ${o}\
, \u057D\u057F\u0561\u0581\u057E\u0565\u056C \u0567 ${s}`}case"invalid_value":return r.values.length===1?`\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\
\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 ${J(r.values[1])}`:`\u054D\u056D\u0561\u056C \u057F\u0561\u0580\u0562\u0565\u0580\u0561\u056F\u2024 \u057D\u057A\u0561\u057D\
\u057E\u0578\u0582\u0574 \u0567\u0580 \u0570\u0565\u057F\u0587\u0575\u0561\u056C\u0576\u0565\u0580\u056B\u0581 \u0574\u0565\u056F\u0568\u055D ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);if(a){let s=Number(r.maximum),c=Z_(s,a.unit.one,
a.unit.many);return`\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0574\u0565\u056E \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${Gn(
r.origin??"\u0561\u0580\u056A\u0565\u0584")} \u056F\u0578\u0582\u0576\u0565\u0576\u0561 ${o}${r.maximum.toString()} ${c}`}
return`\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0574\u0565\u056E \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${Gn(
r.origin??"\u0561\u0580\u056A\u0565\u0584")} \u056C\u056B\u0576\u056B ${o}${r.maximum.toString()}`}case"too_small":{let o=r.
inclusive?">=":">",a=t(r.origin);if(a){let s=Number(r.minimum),c=Z_(s,a.unit.one,a.unit.many);return`\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0583\u0578\u0584\u0580 \u0561\u0580\u056A\u0565\u0584\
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
return"\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574"}}};function F_(){return{
localeError:Qk()}}var eI=()=>{let e={string:{unit:"karakter",verb:"memiliki"},file:{unit:"byte",verb:"memiliki"},array:{unit:"item",verb:"\
memiliki"},set:{unit:"item",verb:"memiliki"},map:{unit:"item",verb:"memiliki"}};function t(r){return e[r]??null}let n={regex:"\
input",email:"alamat email",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GU\
ID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"tanggal dan waktu format ISO",date:"tanggal \
format ISO",time:"jam format ISO",duration:"durasi format ISO",ipv4:"alamat IPv4",ipv6:"alamat IPv6",mac:"alamat MAC",cidrv4:"\
rentang alamat IPv4",cidrv6:"rentang alamat IPv6",base64:"string dengan enkode base64",base64url:"string dengan enkode b\
ase64url",json_string:"string JSON",e164:"angka E.164",credit_card:"nomor kartu kredit",currency_code:"kode mata uang",iban:"\
IBAN",jwt:"JWT",template_literal:"input"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Input tidak valid: diharapkan instanceof ${r.expected}\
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
nput tidak valid"}}};function J_(){return{localeError:eI()}}var tI=()=>{let e={string:{unit:"stafi",verb:"a\xF0 hafa"},file:{unit:"b\xE6ti",verb:"a\xF0 hafa"},array:{unit:"hluti",verb:"\
a\xF0 hafa"},set:{unit:"hluti",verb:"a\xF0 hafa"},map:{unit:"hluti",verb:"a\xF0 hafa"}};function t(r){return e[r]??null}
let n={regex:"gildi",email:"netfang",url:"vefsl\xF3\xF0",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"\
nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO dagsetning og t\xEDmi",date:"\
ISO dagsetning",time:"ISO t\xEDmi",duration:"ISO t\xEDmalengd",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",
cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded strengur",base64url:"base64url-encoded strengur",json_string:"\
JSON strengur",e164:"E.164 t\xF6lugildi",credit_card:"kreditkortan\xFAmer",currency_code:"gjaldmi\xF0ilsk\xF3\xF0i",iban:"\
IBAN",jwt:"JWT",template_literal:"gildi"},i={nan:"NaN",number:"n\xFAmer",array:"fylki"};return r=>{switch(r.code){case"i\
nvalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Rangt gildi: \xDE\xFA sl\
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
Rangt gildi \xED ${r.origin}`;default:return"Rangt gildi"}}};function H_(){return{localeError:tI()}}var rI=()=>{let e={string:{unit:"caratteri",verb:"avere"},file:{unit:"byte",verb:"avere"},array:{unit:"elementi",verb:"a\
vere"},set:{unit:"elementi",verb:"avere"},map:{unit:"elementi",verb:"avere"}};function t(r){return e[r]??null}let n={regex:"\
input",email:"indirizzo email",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"\
GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"data e ora ISO",date:"data ISO",time:"ora \
ISO",duration:"durata ISO",ipv4:"indirizzo IPv4",ipv6:"indirizzo IPv6",mac:"indirizzo MAC",cidrv4:"intervallo IPv4",cidrv6:"\
intervallo IPv6",base64:"stringa codificata in base64",base64url:"URL codificata in base64",json_string:"stringa JSON",e164:"\
numero E.164",credit_card:"numero di carta di credito",currency_code:"codice valuta",iban:"IBAN",jwt:"JWT",template_literal:"\
input"},i={nan:"NaN",number:"numero",array:"vettore"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Input non valido: atteso instanceof ${r.expected}, ri\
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
return"Input non valido"}}};function B_(){return{localeError:rI()}}var nI=()=>{let e={string:{unit:"\u6587\u5B57",verb:"\u3067\u3042\u308B"},file:{unit:"\u30D0\u30A4\u30C8",verb:"\u3067\u3042\u308B"},
array:{unit:"\u8981\u7D20",verb:"\u3067\u3042\u308B"},set:{unit:"\u8981\u7D20",verb:"\u3067\u3042\u308B"},map:{unit:"\u8981\u7D20",
verb:"\u3067\u3042\u308B"}};function t(r){return e[r]??null}let n={regex:"\u5165\u529B\u5024",email:"\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9",
url:"URL",emoji:"\u7D75\u6587\u5B57",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",
cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO\u65E5\u6642",date:"ISO\u65E5\u4ED8",time:"ISO\u6642\u523B",
duration:"ISO\u671F\u9593",ipv4:"IPv4\u30A2\u30C9\u30EC\u30B9",ipv6:"IPv6\u30A2\u30C9\u30EC\u30B9",mac:"MAC\u30A2\u30C9\u30EC\u30B9",
cidrv4:"IPv4\u7BC4\u56F2",cidrv6:"IPv6\u7BC4\u56F2",base64:"base64\u30A8\u30F3\u30B3\u30FC\u30C9\u6587\u5B57\u5217",base64url:"\
base64url\u30A8\u30F3\u30B3\u30FC\u30C9\u6587\u5B57\u5217",json_string:"JSON\u6587\u5B57\u5217",e164:"E.164\u756A\u53F7",
credit_card:"\u30AF\u30EC\u30B8\u30C3\u30C8\u30AB\u30FC\u30C9\u756A\u53F7",currency_code:"\u901A\u8CA8\u30B3\u30FC\u30C9",
iban:"IBAN",jwt:"JWT",template_literal:"\u5165\u529B\u5024"},i={nan:"NaN",number:"\u6570\u5024",array:"\u914D\u5217"};return r=>{
switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?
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
return"\u7121\u52B9\u306A\u5165\u529B"}}};function K_(){return{localeError:nI()}}var oI=()=>{let e={string:{unit:"\u10E1\u10D8\u10DB\u10D1\u10DD\u10DA\u10DD",verb:"\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1"},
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
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(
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
function G_(){return{localeError:oI()}}var iI=()=>{let e={string:{unit:"\u178F\u17BD\u17A2\u1780\u17D2\u179F\u179A",verb:"\u1782\u17BD\u179A\u1798\u17B6\u1793"},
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
switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?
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
function uc(){return{localeError:iI()}}function W_(){return uc()}var aI=()=>{let e={string:{unit:"\u0C85\u0C95\u0CCD\u0CB7\u0CB0\u0C97\u0CB3\u0CC1",verb:"\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1"},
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
r.expected,a=B(r.input),s=i[a]??a;return`\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${o}\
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
origin}`;default:return"\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD"}}};function X_(){
return{localeError:aI()}}var sI=()=>{let e={string:{unit:"\uBB38\uC790",verb:"to have"},file:{unit:"\uBC14\uC774\uD2B8",verb:"to have"},array:{unit:"\
\uAC1C",verb:"to have"},set:{unit:"\uAC1C",verb:"to have"},map:{unit:"\uAC1C",verb:"to have"}};function t(r){return e[r]??
null}let n={regex:"\uC785\uB825",email:"\uC774\uBA54\uC77C \uC8FC\uC18C",url:"URL",emoji:"\uC774\uBAA8\uC9C0",uuid:"UUID",
uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",
datetime:"ISO \uB0A0\uC9DC\uC2DC\uAC04",date:"ISO \uB0A0\uC9DC",time:"ISO \uC2DC\uAC04",duration:"ISO \uAE30\uAC04",ipv4:"\
IPv4 \uC8FC\uC18C",ipv6:"IPv6 \uC8FC\uC18C",mac:"MAC \uC8FC\uC18C",cidrv4:"IPv4 \uBC94\uC704",cidrv6:"IPv6 \uBC94\uC704",
base64:"base64 \uC778\uCF54\uB529 \uBB38\uC790\uC5F4",base64url:"base64url \uC778\uCF54\uB529 \uBB38\uC790\uC5F4",json_string:"\
JSON \uBB38\uC790\uC5F4",e164:"E.164 \uBC88\uD638",credit_card:"\uC2E0\uC6A9\uCE74\uB4DC \uBC88\uD638",currency_code:"\uD1B5\uD654\
 \uCF54\uB4DC",iban:"IBAN",jwt:"JWT",template_literal:"\uC785\uB825"},i={nan:"NaN"};return r=>{switch(r.code){case"inval\
id_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\uC798\uBABB\uB41C \uC785\uB825: \uC608\uC0C1 \uD0C0\uC785\uC740 instanc\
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
invalid_element":return`\uC798\uBABB\uB41C \uAC12: ${r.origin}`;default:return"\uC798\uBABB\uB41C \uC785\uB825"}}};function Y_(){
return{localeError:sI()}}var Ki=e=>e.charAt(0).toUpperCase()+e.slice(1);function Q_(e){let t=Math.abs(e),n=t%10,i=t%100;return i>=11&&i<=19||n===
0?"many":n===1?"one":"few"}var cI=()=>{let e={string:{unit:{one:"simbolis",few:"simboliai",many:"simboli\u0173"},verb:{smaller:{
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
invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Gautas tipas ${s}\
, o tik\u0117tasi - instanceof ${r.expected}`:`Gautas tipas ${s}, o tik\u0117tasi - ${o}`}case"invalid_value":return r.values.
length===1?`Privalo b\u016Bti ${J(r.values[0])}`:`Privalo b\u016Bti vienas i\u0161 ${A(r.values,"|")} pasirinkim\u0173`;case"\
too_big":{let o=i[r.origin]??r.origin,a=t(r.origin,Q_(Number(r.maximum)),r.inclusive??!1,"smaller");if(a?.verb)return`${Ki(
o??r.origin??"reik\u0161m\u0117")} ${a.verb} ${r.maximum.toString()} ${a.unit??"element\u0173"}`;let s=r.inclusive?"ne d\
idesnis kaip":"ma\u017Eesnis kaip";return`${Ki(o??r.origin??"reik\u0161m\u0117")} turi b\u016Bti ${s} ${r.maximum.toString()}\
 ${a?.unit}`}case"too_small":{let o=i[r.origin]??r.origin,a=t(r.origin,Q_(Number(r.minimum)),r.inclusive??!1,"bigger");if(a?.
verb)return`${Ki(o??r.origin??"reik\u0161m\u0117")} ${a.verb} ${r.minimum.toString()} ${a.unit??"element\u0173"}`;let s=r.
inclusive?"ne ma\u017Eesnis kaip":"didesnis kaip";return`${Ki(o??r.origin??"reik\u0161m\u0117")} turi b\u016Bti ${s} ${r.
minimum.toString()} ${a?.unit}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Eilut\u0117 privalo prasid\u0117ti \
"${o.prefix}"`:o.format==="ends_with"?`Eilut\u0117 privalo pasibaigti "${o.suffix}"`:o.format==="includes"?`Eilut\u0117 priva\
lo \u012Ftraukti "${o.includes}"`:o.format==="regex"?`Eilut\u0117 privalo atitikti ${o.pattern}`:`Neteisingas ${n[o.format]??
r.format}`}case"not_multiple_of":return`Skai\u010Dius privalo b\u016Bti ${r.divisor} kartotinis.`;case"unrecognized_keys":
return`Neatpa\u017Eint${r.keys.length>1?"i":"as"} rakt${r.keys.length>1?"ai":"as"}: ${A(r.keys,", ")}`;case"invalid_key":
return"Rastas klaidingas raktas";case"invalid_union":return"Klaidinga \u012Fvestis";case"invalid_element":{let o=i[r.origin]??
r.origin;return`${Ki(o??r.origin??"reik\u0161m\u0117")} turi klaiding\u0105 \u012Fvest\u012F`}default:return"Klaidinga \u012F\
vestis"}}};function eb(){return{localeError:cI()}}var uI=()=>{let e={string:{unit:"\u0437\u043D\u0430\u0446\u0438",verb:"\u0434\u0430 \u0438\u043C\u0430\u0430\u0442"},file:{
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
code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\u0413\u0440\u0435\u0448\u0435\u043D\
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
function tb(){return{localeError:uI()}}var lI=()=>{let e={string:{unit:"aksara",verb:"mempunyai"},file:{unit:"bait",verb:"mempunyai"},array:{unit:"elemen",verb:"\
mempunyai"},set:{unit:"elemen",verb:"mempunyai"},map:{unit:"elemen",verb:"mempunyai"}};function t(r){return e[r]??null}let n={
regex:"input",email:"alamat e-mel",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"\
GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"tarikh masa ISO",date:"tarikh ISO",time:"m\
asa ISO",duration:"tempoh ISO",ipv4:"alamat IPv4",ipv6:"alamat IPv6",mac:"alamat MAC",cidrv4:"julat IPv4",cidrv6:"julat \
IPv6",base64:"string dikodkan base64",base64url:"string dikodkan base64url",json_string:"string JSON",e164:"nombor E.164",
credit_card:"nombor kad kredit",currency_code:"kod mata wang",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={nan:"Na\
N",number:"nombor"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;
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
return`Nilai tidak sah dalam ${r.origin}`;default:return"Input tidak sah"}}};function rb(){return{localeError:lI()}}var dI=()=>{let e={string:{unit:"\u0905\u0915\u094D\u0937\u0930",verb:"\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B"},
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
switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return`\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${o}\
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
function nb(){return{localeError:dI()}}var mI=()=>{let e={string:{unit:"tekens",verb:"heeft"},file:{unit:"bytes",verb:"heeft"},array:{unit:"elementen",verb:"he\
eft"},set:{unit:"elementen",verb:"heeft"},map:{unit:"elementen",verb:"heeft"}};function t(r){return e[r]??null}let n={regex:"\
invoer",email:"emailadres",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUI\
D",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datum en tijd",date:"ISO datum",time:"ISO\
 tijd",duration:"ISO duur",ipv4:"IPv4-adres",ipv6:"IPv6-adres",mac:"MAC-adres",cidrv4:"IPv4-bereik",cidrv6:"IPv6-bereik",
base64:"base64-gecodeerde tekst",base64url:"base64 URL-gecodeerde tekst",json_string:"JSON string",e164:"E.164-nummer",credit_card:"\
creditcardnummer",currency_code:"valutacode",iban:"IBAN",jwt:"JWT",template_literal:"invoer"},i={nan:"NaN",number:"getal"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(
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
return"Ongeldige invoer"}}};function ob(){return{localeError:mI()}}var pI=()=>{let e={string:{unit:"teikn",verb:"\xE5 ha"},file:{unit:"bytes",verb:"\xE5 ha"},array:{unit:"element",verb:"\xE5\
 innehalde"},set:{unit:"element",verb:"\xE5 innehalde"},map:{unit:"element",verb:"\xE5 innehalde"}};function t(r){return e[r]??
null}let n={regex:"input",email:"e-postadresse",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"\
nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO dato- og klokkeslett",date:"\
ISO-dato",time:"ISO-klokkeslett",duration:"ISO-varigheit",ipv4:"IPv4-adresse",ipv6:"IPv6-adresse",mac:"MAC-adresse",cidrv4:"\
IPv4-spekter",cidrv6:"IPv6-spekter",base64:"base64-enkoda streng",base64url:"base64url-enkoda streng",json_string:"JSON-\
streng",e164:"E.164-nummer",credit_card:"kredittkortnummer",currency_code:"valutakode",iban:"IBAN",jwt:"JWT",template_literal:"\
input"},i={nan:"NaN",number:"tal",array:"liste"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,
a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Ugyldig input: forventa instanceof ${r.expected}, fekk ${s}`:`Ug\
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
erdi i ${r.origin}`;default:return"Ugyldig input"}}};function ib(){return{localeError:pI()}}var fI=()=>{let e={string:{unit:"tegn",verb:"\xE5 ha"},file:{unit:"bytes",verb:"\xE5 ha"},array:{unit:"elementer",verb:"\
\xE5 inneholde"},set:{unit:"elementer",verb:"\xE5 inneholde"},map:{unit:"elementer",verb:"\xE5 inneholde"}};function t(r){
return e[r]??null}let n={regex:"input",email:"e-postadresse",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"\
UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO dato- og\
 klokkeslett",date:"ISO-dato",time:"ISO-klokkeslett",duration:"ISO-varighet",ipv4:"IPv4-adresse",ipv6:"IPv6-adresse",mac:"\
MAC-adresse",cidrv4:"IPv4-spekter",cidrv6:"IPv6-spekter",base64:"base64-enkodet streng",base64url:"base64url-enkodet str\
eng",json_string:"JSON-streng",e164:"E.164-nummer",credit_card:"kredittkortnummer",currency_code:"valutakode",iban:"IBAN",
jwt:"JWT",template_literal:"input"},i={nan:"NaN",number:"tall",array:"liste"};return r=>{switch(r.code){case"invalid_typ\
e":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Ugyldig input: forventet ins\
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
function ab(){return{localeError:fI()}}var hI=()=>{let e={string:{unit:"harf",verb:"olmal\u0131d\u0131r"},file:{unit:"bayt",verb:"olmal\u0131d\u0131r"},array:{
unit:"unsur",verb:"olmal\u0131d\u0131r"},set:{unit:"unsur",verb:"olmal\u0131d\u0131r"},map:{unit:"unsur",verb:"olmal\u0131d\u0131r"}};
function t(r){return e[r]??null}let n={regex:"giren",email:"epostag\xE2h",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UU\
IDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\
ISO heng\xE2m\u0131",date:"ISO tarihi",time:"ISO zaman\u0131",duration:"ISO m\xFCddeti",ipv4:"IPv4 ni\u015F\xE2n\u0131",
ipv6:"IPv6 ni\u015F\xE2n\u0131",mac:"MAC ni\u015F\xE2n\u0131",cidrv4:"IPv4 menzili",cidrv6:"IPv6 menzili",base64:"base64\
-\u015Fifreli metin",base64url:"base64url-\u015Fifreli metin",json_string:"JSON metin",e164:"E.164 say\u0131s\u0131",credit_card:"\
i'tib\xE2r kart\u0131 numaras\u0131",currency_code:"para birimi kodu",iban:"IBAN",jwt:"JWT",template_literal:"giren"},i={
nan:"NaN",number:"numara",array:"saf",null:"gayb"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.
expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`F\xE2sit giren: umulan instanceof ${r.expected}, al\u0131nan\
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
an\u0131nmayan k\u0131ymet var.`;default:return"K\u0131ymet tan\u0131namad\u0131."}}};function sb(){return{localeError:hI()}}var gI=()=>{let e={string:{unit:"\u062A\u0648\u06A9\u064A",verb:"\u0648\u0644\u0631\u064A"},file:{unit:"\u0628\u0627\u06CC\u067C\u0633",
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
\u0627\u0631\u06D0"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??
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
origin} \u06A9\u06D0`;default:return"\u0646\u0627\u0633\u0645\u0647 \u0648\u0631\u0648\u062F\u064A"}}};function cb(){return{
localeError:gI()}}var vI=()=>{let e={string:{unit:"znak\xF3w",verb:"mie\u0107"},file:{unit:"bajt\xF3w",verb:"mie\u0107"},array:{unit:"elem\
ent\xF3w",verb:"mie\u0107"},set:{unit:"element\xF3w",verb:"mie\u0107"},map:{unit:"element\xF3w",verb:"mie\u0107"}};function t(r){
return e[r]??null}let n={regex:"wyra\u017Cenie",email:"adres email",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",
uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"data\
 i godzina w formacie ISO",date:"data w formacie ISO",time:"godzina w formacie ISO",duration:"czas trwania ISO",ipv4:"ad\
res IPv4",ipv6:"adres IPv6",mac:"adres MAC",cidrv4:"zakres IPv4",cidrv6:"zakres IPv6",base64:"ci\u0105g znak\xF3w zakodowany w f\
ormacie base64",base64url:"ci\u0105g znak\xF3w zakodowany w formacie base64url",json_string:"ci\u0105g znak\xF3w w formacie JSON",
e164:"liczba E.164",credit_card:"numer karty kredytowej",currency_code:"kod waluty",iban:"IBAN",jwt:"JWT",template_literal:"\
wej\u015Bcie"},i={nan:"NaN",number:"liczba",array:"tablica"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano instanceof ${r.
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
function ub(){return{localeError:vI()}}var yI=()=>{let e={string:{unit:"caracteres"},file:{unit:"bytes"},array:{unit:"elementos"},set:{unit:"elementos"},map:{unit:"\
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
a.expected,"indefinite"),c=B(a.input),u=o(c,"indefinite");return`Entrada inv\xE1lida: esperava ${s}, recebeu ${u}`}case"\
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
a";case"invalid_element":return`Entrada inv\xE1lida n${o(a.origin,"definite")}`;default:return"Entrada inv\xE1lida"}}};function lb(){
return{localeError:yI()}}var _I=()=>{let e={string:{unit:"caracteres"},file:{unit:"bytes"},array:{unit:"elementos"},set:{unit:"elementos"},map:{unit:"\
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
return`${c.articles[s]} ${c.name}`}return a=>{switch(a.code){case"invalid_type":{let s=o(a.expected,"indefinite"),c=B(a.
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
t":return`Entrada inv\xE1lida n${o(a.origin,"definite")}`;default:return"Entrada inv\xE1lida"}}};function db(){return{localeError:_I()}}var bI=()=>{let e={string:{unit:"caractere",verb:"s\u0103 aib\u0103"},file:{unit:"octe\u021Bi",verb:"s\u0103 aib\u0103"},
array:{unit:"elemente",verb:"s\u0103 aib\u0103"},set:{unit:"elemente",verb:"s\u0103 aib\u0103"},map:{unit:"intr\u0103ri",
verb:"s\u0103 aib\u0103"}};function t(r){return e[r]??null}let n={regex:"intrare",email:"adres\u0103 de email",url:"URL",
emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"UL\
ID",xid:"XID",ksuid:"KSUID",datetime:"dat\u0103 \u0219i or\u0103 ISO",date:"dat\u0103 ISO",time:"or\u0103 ISO",duration:"\
durat\u0103 ISO",ipv4:"adres\u0103 IPv4",ipv6:"adres\u0103 IPv6",mac:"adres\u0103 MAC",cidrv4:"interval IPv4",cidrv6:"in\
terval IPv6",base64:"\u0219ir codat base64",base64url:"\u0219ir codat base64url",json_string:"\u0219ir JSON",e164:"num\u0103r\
 E.164",credit_card:"num\u0103r de card de credit",currency_code:"cod valutar",iban:"IBAN",jwt:"JWT",template_literal:"i\
ntrare"},i={nan:"NaN",string:"\u0219ir",number:"num\u0103r",boolean:"boolean",function:"func\u021Bie",array:"matrice",object:"\
obiect",undefined:"nedefinit",symbol:"simbol",bigint:"num\u0103r mare",void:"void",never:"never",map:"hart\u0103",set:"s\
et"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return`Intrare\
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
oare invalid\u0103 \xEEn ${r.origin}`;default:return"Intrare invalid\u0103"}}};function mb(){return{localeError:bI()}}function pb(e,t,n,i){let r=Math.abs(e),o=r%10,a=r%100;return a>=11&&a<=19?i:o===1?t:o>=2&&o<=4?n:i}var $I=()=>{let e={string:{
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
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(
r.expected)?`\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C instanceof ${r.
expected}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${s}`:`\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${o}\
, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${s}`}case"invalid_value":return r.values.length===1?`\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \
\u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${J(r.values[0])}`:`\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0434\u043D\u043E \u0438\u0437 ${A(
r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",a=t(r.origin);if(a){let s=Number(r.maximum),c=pb(s,a.unit.one,
a.unit.few,a.unit.many);return`\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r.
origin??"\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"} \u0431\u0443\u0434\u0435\u0442 \u0438\u043C\u0435\u0442\u044C ${o}${r.
maximum.toString()} ${c}`}return`\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r.
origin??"\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"} \u0431\u0443\u0434\u0435\u0442 ${o}${r.maximum.toString()}`}case"\
too_small":{let o=r.inclusive?">=":">",a=t(r.origin);if(a){let s=Number(r.minimum),c=pb(s,a.unit.one,a.unit.few,a.unit.many);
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
function fb(){return{localeError:$I()}}var SI=()=>{let e={string:{unit:"znakov",verb:"ma\u0165"},file:{unit:"bajtov",verb:"ma\u0165"},array:{unit:"prvkov",verb:"\
ma\u0165"},set:{unit:"prvkov",verb:"ma\u0165"},map:{unit:"polo\u017Eiek",verb:"ma\u0165"}};function t(r){return e[r]??null}
let n={regex:"regul\xE1rny v\xFDraz",email:"e-mailov\xE1 adresa",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"\
UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"d\xE1tum a \u010Das \
vo form\xE1te ISO",date:"d\xE1tum vo form\xE1te ISO",time:"\u010Das vo form\xE1te ISO",duration:"doba trvania ISO",ipv4:"\
IPv4 adresa",ipv6:"IPv6 adresa",mac:"MAC adresa",cidrv4:"rozsah IPv4",cidrv6:"rozsah IPv6",base64:"re\u0165azec zak\xF3dovan\xFD vo\
 form\xE1te base64",base64url:"re\u0165azec zak\xF3dovan\xFD vo form\xE1te base64url",json_string:"re\u0165azec vo form\xE1te JS\
ON",e164:"\u010D\xEDslo E.164",credit_card:"\u010D\xEDslo kreditnej karty",currency_code:"k\xF3d meny",iban:"IBAN",jwt:"\
JWT",template_literal:"vstup"},i={nan:"NaN",number:"\u010D\xEDslo",string:"re\u0165azec",function:"funkcia",array:"pole"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(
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
return"Neplatn\xFD vstup"}}};function hb(){return{localeError:SI()}}var zI=()=>{let e={string:{unit:"znakov",verb:"imeti"},file:{unit:"bajtov",verb:"imeti"},array:{unit:"elementov",verb:"i\
meti"},set:{unit:"elementov",verb:"imeti"},map:{unit:"elementov",verb:"imeti"}};function t(r){return e[r]??null}let n={regex:"\
vnos",email:"e-po\u0161tni naslov",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"\
GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datum in \u010Das",date:"ISO datum",time:"\
ISO \u010Das",duration:"ISO trajanje",ipv4:"IPv4 naslov",ipv6:"IPv6 naslov",mac:"MAC naslov",cidrv4:"obseg IPv4",cidrv6:"\
obseg IPv6",base64:"base64 kodiran niz",base64url:"base64url kodiran niz",json_string:"JSON niz",e164:"E.164 \u0161tevilka",
credit_card:"\u0161tevilka kreditne kartice",currency_code:"koda valute",iban:"IBAN",jwt:"JWT",template_literal:"vnos"},
i={nan:"NaN",number:"\u0161tevilo",array:"tabela"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.
expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Neveljaven vnos: pri\u010Dakovano instanceof ${r.expected}\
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
origin}`;default:return"Neveljaven vnos"}}};function gb(){return{localeError:zI()}}var wI=()=>{let e={string:{unit:"tecken",verb:"att ha"},file:{unit:"bytes",verb:"att ha"},array:{unit:"objekt",verb:"att\
 inneh\xE5lla"},set:{unit:"objekt",verb:"att inneh\xE5lla"},map:{unit:"objekt",verb:"att inneh\xE5lla"}};function t(r){return e[r]??
null}let n={regex:"regulj\xE4rt uttryck",email:"e-postadress",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"\
UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO-datum oc\
h tid",date:"ISO-datum",time:"ISO-tid",duration:"ISO-varaktighet",ipv4:"IPv4-adress",ipv6:"IPv6-adress",mac:"MAC-adress",
cidrv4:"IPv4-spektrum",cidrv6:"IPv6-spektrum",base64:"base64-kodad str\xE4ng",base64url:"base64url-kodad str\xE4ng",json_string:"\
JSON-str\xE4ng",e164:"E.164-nummer",credit_card:"kreditkortsnummer",currency_code:"valutakod",iban:"IBAN",jwt:"JWT",template_literal:"\
mall-literal"},i={nan:"NaN",number:"antal",array:"lista"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??
r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Ogiltig inmatning: f\xF6rv\xE4ntat instanceof ${r.expected}\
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
invalid_element":return`Ogiltigt v\xE4rde i ${r.origin??"v\xE4rdet"}`;default:return"Ogiltig input"}}};function vb(){return{
localeError:wI()}}var kI=()=>{let e={string:{unit:"\u0B8E\u0BB4\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BB3\u0BCD",verb:"\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\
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
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(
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
\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1"}}};function yb(){return{localeError:kI()}}var II=()=>{let e={string:{unit:"\u0430\u043B\u043E\u043C\u0430\u0442",verb:"\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434"},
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
valid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return`\u0412\u0443\u0440\u0443\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: ${o}\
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
\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442"}}};function _b(){return{localeError:II()}}var RI=()=>{let e={string:{unit:"\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23",verb:"\u0E04\u0E27\u0E23\u0E21\u0E35"},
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
ull)"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.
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
function bb(){return{localeError:RI()}}var PI=()=>{let e={string:{unit:"simwol",verb:"bolmaly"},file:{unit:"ba\xFDt",verb:"bolmaly"},array:{unit:"elementler",verb:"\
bolmaly"},set:{unit:"elementler",verb:"bolmaly"},map:{unit:"elementler",verb:"bolmaly"}};function t(r){return e[r]??null}
let n={regex:"giri\u015F",email:"e-po\xE7ta salgysy",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",
nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO sene we wagt",date:"\
ISO sene",time:"ISO wagt",duration:"ISO wagt aralygy",ipv4:"IPv4 salgysy",ipv6:"IPv6 salgysy",mac:"MAC salgysy",cidrv4:"\
IPv4 aralygy",cidrv6:"IPv6 aralygy",base64:"base64 bilen \u015Fifrlenen setir",base64url:"base64url bilen \u015Fifrlenen seti\
r",json_string:"JSON setiri",e164:"E.164 nomeri",credit_card:"kredit kartyny\u0148 nomeri",currency_code:"wal\xFDuta kody",
iban:"IBAN",jwt:"JWT",template_literal:"\u015Fablon"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.
expected]??r.expected,a=B(r.input),s=i[a]??a;return`N\xE4dogry baha: gara\u015Fylan ${o} \xFDerine ${s} alyndy`}case"inv\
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
return"N\xE4dogry baha"}}};function $b(){return{localeError:PI()}}var EI=()=>{let e={string:{unit:"karakter",verb:"olmal\u0131"},file:{unit:"bayt",verb:"olmal\u0131"},array:{unit:"\xF6\u011Fe",
verb:"olmal\u0131"},set:{unit:"\xF6\u011Fe",verb:"olmal\u0131"},map:{unit:"\xF6\u011Fe",verb:"olmal\u0131"}};function t(r){
return e[r]??null}let n={regex:"girdi",email:"e-posta adresi",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"\
UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO tarih ve\
 saat",date:"ISO tarih",time:"ISO saat",duration:"ISO s\xFCre",ipv4:"IPv4 adresi",ipv6:"IPv6 adresi",mac:"MAC adresi",cidrv4:"\
IPv4 aral\u0131\u011F\u0131",cidrv6:"IPv6 aral\u0131\u011F\u0131",base64:"base64 ile \u015Fifrelenmi\u015F metin",base64url:"\
base64url ile \u015Fifrelenmi\u015F metin",json_string:"JSON dizesi",e164:"E.164 say\u0131s\u0131",credit_card:"kredi ka\
rt\u0131 numaras\u0131",currency_code:"para birimi kodu",iban:"IBAN",jwt:"JWT",template_literal:"\u015Eablon dizesi"},i={
nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.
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
return"Ge\xE7ersiz de\u011Fer"}}};function Sb(){return{localeError:EI()}}var TI=()=>{let e={string:{unit:"\u0441\u0438\u043C\u0432\u043E\u043B\u0456\u0432",verb:"\u043C\u0430\u0442\u0438\u043C\u0435"},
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
switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?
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
function lc(){return{localeError:TI()}}function zb(){return lc()}var xI=()=>{let e={string:{unit:"\u062D\u0631\u0648\u0641",verb:"\u06C1\u0648\u0646\u0627"},file:{unit:"\u0628\u0627\u0626\u0679\u0633",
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
invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: instan\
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
\u06CC\u0648`;default:return"\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679"}}};function wb(){return{localeError:xI()}}var OI=()=>{let e={string:{unit:"belgi",verb:"bo\u2018lishi kerak"},file:{unit:"bayt",verb:"bo\u2018lishi kerak"},array:{
unit:"element",verb:"bo\u2018lishi kerak"},set:{unit:"element",verb:"bo\u2018lishi kerak"},map:{unit:"yozuv",verb:"bo\u2018li\
shi kerak"}};function t(r){return e[r]??null}let n={regex:"kirish",email:"elektron pochta manzili",url:"URL",emoji:"emoj\
i",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XI\
D",ksuid:"KSUID",datetime:"ISO sana va vaqti",date:"ISO sana",time:"ISO vaqt",duration:"ISO davomiylik",ipv4:"IPv4 manzi\
l",ipv6:"IPv6 manzil",mac:"MAC manzil",cidrv4:"IPv4 diapazon",cidrv6:"IPv6 diapazon",base64:"base64 kodlangan satr",base64url:"\
base64url kodlangan satr",json_string:"JSON satr",e164:"E.164 raqam",credit_card:"kredit karta raqami",currency_code:"va\
lyuta kodi",iban:"IBAN",jwt:"JWT",template_literal:"kirish"},i={nan:"NaN",number:"raqam",array:"massiv"};return r=>{switch(r.
code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`Noto\u2018g\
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
a noto\u2018g\u2018ri qiymat`;default:return"Noto\u2018g\u2018ri kirish"}}};function kb(){return{localeError:OI()}}var jI=()=>{let e={string:{unit:"k\xFD t\u1EF1",verb:"c\xF3"},file:{unit:"byte",verb:"c\xF3"},array:{unit:"ph\u1EA7n t\u1EED",
verb:"c\xF3"},set:{unit:"ph\u1EA7n t\u1EED",verb:"c\xF3"},map:{unit:"ph\u1EA7n t\u1EED",verb:"c\xF3"}};function t(r){return e[r]??
null}let n={regex:"\u0111\u1EA7u v\xE0o",email:"\u0111\u1ECBa ch\u1EC9 email",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"\
UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\
ng\xE0y gi\u1EDD ISO",date:"ng\xE0y ISO",time:"gi\u1EDD ISO",duration:"kho\u1EA3ng th\u1EDDi gian ISO",ipv4:"\u0111\u1ECBa ch\u1EC9 IPv\
4",ipv6:"\u0111\u1ECBa ch\u1EC9 IPv6",mac:"\u0111\u1ECBa ch\u1EC9 MAC",cidrv4:"d\u1EA3i IPv4",cidrv6:"d\u1EA3i IPv6",base64:"\
chu\u1ED7i m\xE3 h\xF3a base64",base64url:"chu\u1ED7i m\xE3 h\xF3a base64url",json_string:"chu\u1ED7i JSON",e164:"s\u1ED1 E.1\
64",credit_card:"s\u1ED1 th\u1EBB t\xEDn d\u1EE5ng",currency_code:"m\xE3 ti\u1EC1n t\u1EC7",iban:"IBAN",jwt:"JWT",template_literal:"\
\u0111\u1EA7u v\xE0o"},i={nan:"NaN",number:"s\u1ED1",array:"m\u1EA3ng"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.
expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i instanceof ${r.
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
function Ib(){return{localeError:jI()}}var NI=()=>{let e={string:{unit:"\u5B57\u7B26",verb:"\u5305\u542B"},file:{unit:"\u5B57\u8282",verb:"\u5305\u542B"},array:{
unit:"\u9879",verb:"\u5305\u542B"},set:{unit:"\u9879",verb:"\u5305\u542B"},map:{unit:"\u9879",verb:"\u5305\u542B"}};function t(r){
return e[r]??null}let n={regex:"\u8F93\u5165",email:"\u7535\u5B50\u90AE\u4EF6",url:"URL",emoji:"\u8868\u60C5\u7B26\u53F7",
uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",
ksuid:"KSUID",datetime:"ISO\u65E5\u671F\u65F6\u95F4",date:"ISO\u65E5\u671F",time:"ISO\u65F6\u95F4",duration:"ISO\u65F6\u957F",
ipv4:"IPv4\u5730\u5740",ipv6:"IPv6\u5730\u5740",mac:"MAC\u5730\u5740",cidrv4:"IPv4\u7F51\u6BB5",cidrv6:"IPv6\u7F51\u6BB5",
base64:"base64\u7F16\u7801\u5B57\u7B26\u4E32",base64url:"base64url\u7F16\u7801\u5B57\u7B26\u4E32",json_string:"JSON\u5B57\u7B26\u4E32",
e164:"E.164\u53F7\u7801",credit_card:"\u4FE1\u7528\u5361\u53F7",currency_code:"\u8D27\u5E01\u4EE3\u7801",iban:"IBAN",jwt:"\
JWT",template_literal:"\u8F93\u5165"},i={nan:"NaN",number:"\u6570\u5B57",array:"\u6570\u7EC4",null:"\u7A7A\u503C(null)"};
return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(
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
origin} \u4E2D\u5305\u542B\u65E0\u6548\u503C(value)`;default:return"\u65E0\u6548\u8F93\u5165"}}};function Rb(){return{localeError:NI()}}var CI=()=>{let e={string:{unit:"\u5B57\u5143",verb:"\u64C1\u6709"},file:{unit:"\u4F4D\u5143\u7D44",verb:"\u64C1\u6709"},
array:{unit:"\u9805\u76EE",verb:"\u64C1\u6709"},set:{unit:"\u9805\u76EE",verb:"\u64C1\u6709"},map:{unit:"\u9805\u76EE",verb:"\
\u64C1\u6709"}};function t(r){return e[r]??null}let n={regex:"\u8F38\u5165",email:"\u90F5\u4EF6\u5730\u5740",url:"URL",emoji:"\
emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"\
XID",ksuid:"KSUID",datetime:"ISO \u65E5\u671F\u6642\u9593",date:"ISO \u65E5\u671F",time:"ISO \u6642\u9593",duration:"ISO\
 \u671F\u9593",ipv4:"IPv4 \u4F4D\u5740",ipv6:"IPv6 \u4F4D\u5740",mac:"MAC \u4F4D\u5740",cidrv4:"IPv4 \u7BC4\u570D",cidrv6:"\
IPv6 \u7BC4\u570D",base64:"base64 \u7DE8\u78BC\u5B57\u4E32",base64url:"base64url \u7DE8\u78BC\u5B57\u4E32",json_string:"\
JSON \u5B57\u4E32",e164:"E.164 \u6578\u503C",credit_card:"\u4FE1\u7528\u5361\u865F",currency_code:"\u8CA8\u5E63\u4EE3\u78BC",
iban:"IBAN",jwt:"JWT",template_literal:"\u8F38\u5165"},i={nan:"NaN"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.
expected]??r.expected,a=B(r.input),s=i[a]??a;return/^[A-Z]/.test(r.expected)?`\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA instanceof ${r.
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
function Pb(){return{localeError:CI()}}var AI=()=>{let e={string:{unit:"\xE0mi",verb:"n\xED"},file:{unit:"bytes",verb:"n\xED"},array:{unit:"nkan",verb:"n\xED"},
set:{unit:"nkan",verb:"n\xED"},map:{unit:"nkan",verb:"n\xED"}};function t(r){return e[r]??null}let n={regex:"\u1EB9\u0300r\u1ECD \xECb\xE1w\u1ECDl\
\xE9",email:"\xE0d\xEDr\u1EB9\u0301s\xEC \xECm\u1EB9\u0301l\xEC",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"\
UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"\xE0k\xF3k\xF2 ISO",
date:"\u1ECDj\u1ECD\u0301 ISO",time:"\xE0k\xF3k\xF2 ISO",duration:"\xE0k\xF3k\xF2 t\xF3 p\xE9 ISO",ipv4:"\xE0d\xEDr\u1EB9\u0301s\xEC IPv4",
ipv6:"\xE0d\xEDr\u1EB9\u0301s\xEC IPv6",mac:"\xE0d\xEDr\u1EB9\u0301s\xEC MAC",cidrv4:"\xE0gb\xE8gb\xE8 IPv4",cidrv6:"\xE0gb\
\xE8gb\xE8 IPv6",base64:"\u1ECD\u0300r\u1ECD\u0300 t\xED a k\u1ECD\u0301 n\xED base64",base64url:"\u1ECD\u0300r\u1ECD\u0300 base64url",
json_string:"\u1ECD\u0300r\u1ECD\u0300 JSON",e164:"n\u1ECD\u0301mb\xE0 E.164",credit_card:"n\u1ECDmba kaadi gbese",currency_code:"\
koodu ow\xF3",iban:"IBAN",jwt:"JWT",template_literal:"\u1EB9\u0300r\u1ECD \xECb\xE1w\u1ECDl\xE9"},i={nan:"NaN",number:"n\
\u1ECD\u0301mb\xE0",array:"akop\u1ECD"};return r=>{switch(r.code){case"invalid_type":{let o=i[r.expected]??r.expected,a=B(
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
function Eb(){return{localeError:AI()}}var Tb,kf=Symbol("ZodOutput"),If=Symbol("ZodInput"),dc=class{constructor(){this._map=new WeakMap,this._idmap=new Map}add(t,...n){
let i=n[0];return this._map.set(t,i),i&&typeof i=="object"&&"id"in i&&this._idmap.set(i.id,t),this}clear(){return this._map=
new WeakMap,this._idmap=new Map,this}remove(t){let n=this._map.get(t);return n&&typeof n=="object"&&"id"in n&&this._idmap.
delete(n.id),this._map.delete(t),this}get(t){let n=t._zod.parent;if(n){let i={...this.get(n)??{}};delete i.id;let r={...i,
...this._map.get(t)};return Object.keys(r).length?r:void 0}return this._map.get(t)}has(t){return this._map.has(t)}};function mc(){
return new dc}(Tb=globalThis).__zod_globalRegistry??(Tb.__zod_globalRegistry=mc());var rt=globalThis.__zod_globalRegistry;var dt=Symbol.for("zod.compile.invalid"),xb=Symbol.for("zod.compile.fallback"),Nt=class extends Error{constructor(t="z.c\
ompile does not support async refinements, transforms, or checks"){super(t),this.name="ZodCompileAsyncError"}},Re=class extends Error{constructor(t,n=!0){
super(`z.compile does not support ${t}; this schema must use the runtime parser`),this.name="ZodCompileUnsupportedError",
this.islandable=n}};function MI(e,t){try{return fc(e,{assertOnly:!0})}catch{return t}}function Tf(e,t){try{let n=fc(e),i=pc(
e,n);return i._zod.bag.validator=MI(e,n),i}catch(n){if(t?.strict)throw n;return e}}function pc(e,t){if(ac(e))throw new Re(
"a schema whose subtree contains a reference cycle");let n=Ne(e),i=e._zod.run,r=i.__originalRun??i,o=(a,s)=>{if(s?.async||
s?.direction==="backward"||s?.skipChecks||s?.[xb]||s&&sc(s,a.value))return r(a,s);let c=t(a.value);return c!==dt?(a.value=
c,a):(s&&(s[xb]=!0),r(a,s))};return o.__originalRun=r,n._zod.bag.fallbackRun=r,n._zod.bag.validator=t,n._zod.run=o,i.__originalRun||
qI(n,e,t),n}function qI(e,t,n){let i=e,r=t;if(typeof r.safeParse=="function"){let o=r.safeParse;i.safeParse=(a,s)=>{let c=n(
a);return c!==dt?{success:!0,data:c}:o(a,s)}}if(typeof r.parse=="function"){let o=r.parse;i.parse=(a,s)=>{let c=n(a);return c!==
dt?c:o(a,s)}}}function fc(e,t){let n=!0;try{n=ac(e)}catch{}if(n)throw new Re("a schema whose subtree contains a referenc\
e cycle");let i={constants:new Map,constantCounter:0,varCounter:0,definite:!0},r=new Qr(["input"]),o=Ue(r,i,e,"input",!t?.
assertOnly);r.write(o===null?"return true;":`return ${o};`);let a=["INVALID",...i.constants.keys()],s=[dt,...i.constants.
values()],c=r.content.join(`
`),u=t?.debug?a.length>0?`// Constants: ${a.join(", ")}
${c}`:c:"",l=Function,d=`return (input) => {
${c}
}`,f;try{f=new l(...a,d)(...s)}catch(h){throw new Re(`this schema (generated code failed to evaluate: ${h.message})`)}return t?.
debug&&(f.code=u),f.definite=i.definite,f}function ve(e,t){for(let[i,r]of e.constants)if(r===t)return i;let n=`c${e.constantCounter++}`;
return e.constants.set(n,t),n}function rn(e,t){return e.definite=!1,ve(e,t)}function fe(e){return`v${e.varCounter++}`}function UI(e,t){
let n=e._zod.run({value:t,issues:[]},{});if(n&&typeof n.then=="function")return dt;let i=n;return i.issues.length===0?i.
value:dt}function it(e,t,n,i,r=!0){let o=e.content.length,a=t.constants.size,s=t.constantCounter,c=t.varCounter;try{return Ue(
e,t,n,i,r)}catch(u){if(!(u instanceof Re)||!u.islandable)throw u;if(e.content.length=o,t.constants.size>a){let l=Array.from(
t.constants.keys()).slice(a);for(let d of l)t.constants.delete(d)}return t.constantCounter=s,t.varCounter=c,LI(e,t,n,i)}}
function LI(e,t,n,i){t.definite=!1;let r=ve(t,n),o=ve(t,UI),a=fe(t);return e.write(`const ${a} = ${o}(${r}, ${i});`),e.write(
`if (${a} === INVALID) return INVALID;`),a}var VI=new Set(["max_size","min_size","size_equals","max_length","min_length",
"length_equals"]);function ZI(e,t,n,i){let r=n._zod.def.checks;if(!r||r.length===0)return i;let o=i;for(let a of r){let s=a.
_zod.def;if(s.when&&!VI.has(s.check))throw new Re('check with a custom "when" condition');switch(s.check){case"greater_t\
han":FI(e,t,s,o);break;case"less_than":JI(e,t,s,o);break;case"multiple_of":HI(e,t,s,o);break;case"number_format":Db(e,s,
o);break;case"min_length":{let c=gr(s.minimum,"min_length"),u=Rf(e,t,o,`${o}.length >= ${c} && ${o}.length < ${s.minimum*
2}`);e.write(`if (${u} < ${c}) return INVALID;`);break}case"max_length":{let c=gr(s.maximum,"max_length"),u=Rf(e,t,o,`${o}\
.length > ${c}`);e.write(`if (${u} > ${c}) return INVALID;`);break}case"length_equals":{let c=gr(s.length,"length_equals"),
u=Rf(e,t,o,`${o}.length >= ${c} && ${o}.length <= ${s.length*2}`);e.write(`if (${u} !== ${c}) return INVALID;`);break}case"\
min_size":e.write(`if (${o}.size < ${gr(s.minimum,"min_size")}) return INVALID;`);break;case"max_size":e.write(`if (${o}\
.size > ${gr(s.maximum,"max_size")}) return INVALID;`);break;case"size_equals":e.write(`if (${o}.size !== ${gr(s.size,"s\
ize_equals")}) return INVALID;`);break;case"string_format":o=Mb(e,t,s,o);break;case"custom":o=YI(e,t,a,o);break;case"big\
int_format":BI(e,s,o);break;case"mime_type":KI(e,t,s,o);break;case"property":WI(e,t,s,o);break;case"properties":GI(e,t,s,
o);break;case"overwrite":{let c=fe(t);XI(e,t,a,o,c),o=c;break}default:throw new Re(`check type ${s.check}`)}}return o}function Rf(e,t,n,i){
let r=ve(t,Xr),o=fe(t);return e.write(`const ${o} = typeof ${n} === "string" && ${i} ? ${r}(${n}) : ${n}.length;`),o}function gr(e,t){
if(typeof e!="number"||!Number.isFinite(e))throw new Re(`${t} bound of type ${typeof e}`);return`${e}`}function Ab(e,t){
if(typeof t=="bigint")return`${t}n`;if(typeof t=="number"){if(Number.isNaN(t))throw new Re("comparison check with NaN bo\
und");return`${t}`}if(t instanceof Date){if(Number.isNaN(t.getTime()))throw new Re("comparison check with Invalid Date b\
ound");return ve(e,t)}throw new Re(`comparison check bound of type ${typeof t}`)}function FI(e,t,n,i){let r=n.inclusive?
"<":"<=";e.write(`if (${i} ${r} ${Ab(t,n.value)}) return INVALID;`)}function JI(e,t,n,i){let r=n.inclusive?">":">=";e.write(
`if (${i} ${r} ${Ab(t,n.value)}) return INVALID;`)}function HI(e,t,n,i){if(typeof n.value=="bigint"){if(n.value===BigInt(
0))throw new Re("multiple_of check with a zero divisor");e.write(`if (${i} % ${n.value}n !== 0n) return INVALID;`)}else{
let r=ve(t,yi);e.write(`if (${r}(${i}, ${gr(n.value,"multiple_of")}) !== 0) return INVALID;`)}}function Db(e,t,n){let i=t.
format;switch(i){case"safeint":e.write(`if (!Number.isSafeInteger(${n})) return INVALID;`);break;case"int32":e.write(`if\
 (!Number.isInteger(${n}) || ${n} < -2147483648 || ${n} > 2147483647) return INVALID;`);break;case"uint32":e.write(`if (\
!Number.isInteger(${n}) || ${n} < 0 || ${n} > 4294967295) return INVALID;`);break;case"float32":e.write(`if (!Number.isF\
inite(${n}) || ${n} < -3.4028234663852886e38 || ${n} > 3.4028234663852886e38) return INVALID;`);break;case"float64":e.write(
`if (!Number.isFinite(${n})) return INVALID;`);break;default:throw new Re(`number format ${i}`)}}function BI(e,t,n){let i=t.
format;if(i)switch(i){case"int64":e.write(`if (${n} < -9223372036854775808n || ${n} > 9223372036854775807n) return INVAL\
ID;`);break;case"uint64":e.write(`if (${n} < 0n || ${n} > 18446744073709551615n) return INVALID;`);break;default:throw new Re(
`bigint format ${i}`)}}function KI(e,t,n,i){let r=n.mime;if(r&&r.length>0){let o=ve(t,new Set(r));e.write(`if (!${o}.has\
(${i}.type)) return INVALID;`)}}function GI(e,t,n,i){if(n.when)throw new Re('check with a custom "when" condition');e.write(
`if (${i} == null) return INVALID;`);let r=n.shape;for(let o of Reflect.ownKeys(r)){let a=typeof o=="symbol"?ve(t,o):ut(
o),s=fe(t);e.write(`const ${s} = ${i}[${a}];`),it(e,t,r[o],s,!1)}}function WI(e,t,n,i){let r=`${i}[${JSON.stringify(n.property)}\
]`;Ue(e,t,n.schema,r)}function XI(e,t,n,i,r){let o=n._zod.def.tx;if(!o)throw new Re("overwrite check without a transform\
 function");if(nn(o))throw new Nt("z.compile: async overwrite transforms are not supported");let a=ve(t,o);e.write(`cons\
t ${r} = ${a}(${i});`)}function Pf(){throw new vt}function xf(e){this.issues.push(e)}function YI(e,t,n,i){let r=n._zod.def;
if(r.fn){if(nn(r.fn))throw new Nt("z.compile: async .refine() predicates are not supported");let o=rn(t,r.fn),a=ve(t,Pf),
s=fe(t);return e.write(`const ${s} = ${o}(${i});`),e.write(`if (${s} instanceof Promise) ${a}();`),e.write(`if (!${s}) r\
eturn INVALID;`),i}if(n._zod.check){if(nn(n._zod.check))throw new Nt("z.compile: async .superRefine() / check functions \
are not supported");let o=n._zod.check,s=rn(t,u=>{let l={value:u,issues:[],addIssue:xf};return o(l)instanceof Promise&&Pf(),
l.issues.length===0?l.value:dt}),c=fe(t);return e.write(`const ${c} = ${s}(${i});`),e.write(`if (${c} === INVALID) retur\
n INVALID;`),c}throw new Re("custom check without a predicate or check function")}var QI=new Set(["cidrv4","cuid","cuid2",
"date","datetime","duration","e164","email","emoji","ends_with","guid","includes","ipv4","ksuid","lowercase","mac","nano\
id","regex","starts_with","time","ulid","uppercase","uuid","xid"]);function Mb(e,t,n,i,r=!0){let o=n.format;if(o==="base\
64"){let u=ve(t,qi);return e.write(`if (!${u}(${i})) return INVALID;`),i}if(o==="base64url"){let u=ve(t,Bs);return e.write(
`if (!${u}(${i})) return INVALID;`),i}if(o==="jwt"){let u=ve(t,Ws),l=ve(t,n.alg??null);return e.write(`if (!${u}(${i}, ${l}\
)) return INVALID;`),i}if(o==="ipv6"){let u=ve(t,Mi);return e.write(`if (!${u}(${i})) return INVALID;`),i}if(o==="cidrv6"){
let u=ve(t,Js);return e.write(`if (!${u}(${i})) return INVALID;`),i}if(o==="credit_card"){let u=ve(t,Ks);return e.write(
`if (!${u}(${i})) return INVALID;`),i}if(o==="iban"){let u=ve(t,Gs);return e.write(`if (!${u}(${i})) return INVALID;`),i}
let a=n;if(o==="url"||o==="httpurl"||a.normalize||a.hostname!==void 0||a.protocol!==void 0){let u=ve(t,Vs),l=ve(t,n),d=fe(
t),f=fe(t);if(e.write(`const ${d} = ${i}.trim();`),e.write(`const ${f} = ${u}(${d}, ${l});`),e.write(`if (typeof ${f} ==\
= "number") return INVALID;`),a.hostname!==void 0){let _=ve(t,Zs);e.write(`if (!${_}(${f}, ${l}.hostname)) return INVALI\
D;`)}if(a.protocol!==void 0){let _=ve(t,Fs);e.write(`if (!${_}(${f}, ${l}.protocol)) return INVALID;`)}if(!r)return null;
let h=fe(t),v=a.normalize?`${f}.href`:`${ve(t,Di)}(${d})`;return e.write(`const ${h} = ${v};`),h}let s=n.fn;if(s){if(nn(
s))throw new Re(`async string format ${o}`);let u=ve(t,s);return e.write(`if (!${u}(${i})) return INVALID;`),i}if(QI.has(
o)&&n.pattern){let u=ve(t,n.pattern);return e.write(`${u}.lastIndex = 0;`),e.write(`if (!${u}.test(${i})) return INVALID\
;`),i}let c=n.format;switch(c){case"regex":throw new Re("regex format without a pattern");case"lowercase":e.write(`if (${i}\
 !== ${i}.toLowerCase()) return INVALID;`);break;case"uppercase":e.write(`if (${i} !== ${i}.toUpperCase()) return INVALI\
D;`);break;case"includes":e.write(`if (!${i}.includes(${ut(n.includes)})) return INVALID;`);break;case"starts_with":{let u=n.
prefix;e.write(`if (${i}.slice(0, ${u.length}) !== ${ut(u)}) return INVALID;`);break}case"ends_with":{let u=n.suffix;e.write(
`if (${i}.slice(-${u.length}) !== ${ut(u)}) return INVALID;`);break}default:throw new Re(`string format ${c}`)}return i}
function Ue(e,t,n,i,r=!0){let o=n._zod.def,a=o.type;if(o.coerce)throw new Re(`coercion (z.coerce.${a}())`);let s=r||!!o.
checks?.length,c;switch(a){case"string":c=eR(e,t,n,i,s);break;case"number":c=tR(e,n,i);break;case"boolean":c=rR(e,i);break;case"\
bigint":c=nR(e,n,i);break;case"symbol":c=oR(e,i);break;case"undefined":c=iR(e,i);break;case"null":c=aR(e,i);break;case"a\
ny":case"unknown":c=i;break;case"never":e.write("return INVALID;"),c=i;break;case"void":c=sR(e,i);break;case"nan":c=cR(e,
i);break;case"date":c=uR(e,i);break;case"object":c=lR(e,t,n,i,s);break;case"optional":c=dR(e,t,n,i,s);break;case"nullabl\
e":c=fR(e,t,n,i,s);break;case"array":c=hR(e,t,n,i,s);break;case"literal":c=gR(e,t,n,i);break;case"enum":c=vR(e,t,n,i);break;case"\
readonly":{let u=jb(e,t,n,i),l=fe(t);e.write(`const ${l} = Object.freeze(${u});`),c=l;break}case"success":jb(e,t,n,i),c=
"true";break;case"default":case"prefault":c=yR(e,t,n,i);break;case"nonoptional":c=_R(e,t,n,i);break;case"tuple":c=bR(e,t,
n,i);break;case"union":c=$R(e,t,n,i);break;case"intersection":c=wR(e,t,n,i);break;case"record":c=kR(e,t,n,i);break;case"\
map":c=RR(e,t,n,i);break;case"set":c=PR(e,t,n,i);break;case"file":c=ER(e,i);break;case"template_literal":c=TR(e,t,n,i);break;case"\
lazy":c=xR(e,t,n,i);break;case"pipe":c=OR(e,t,n,i);break;case"custom":c=jR(e,t,n,i);break;case"transform":c=AR(e,t,n,i);
break;case"catch":c=CR(e,t,n,i);break;default:throw new Re(`schema type ${a}`)}return c===null?null:ZI(e,t,n,c)}function eR(e,t,n,i,r=!0){
e.write(`if (typeof ${i} !== "string") return INVALID;`);let o=n._zod.def;return o.format===void 0?i:Mb(e,t,o,i,r)}function tR(e,t,n){
e.write(`if (typeof ${n} !== "number" || !Number.isFinite(${n})) return INVALID;`);let i=t._zod.def;return i.check==="nu\
mber_format"&&i.format&&Db(e,{format:i.format},n),n}function rR(e,t){return e.write(`if (typeof ${t} !== "boolean") retu\
rn INVALID;`),t}function nR(e,t,n){e.write(`if (typeof ${n} !== "bigint") return INVALID;`);let i=t._zod.def;if(i.format)
switch(i.format){case"int64":e.write(`if (${n} < -9223372036854775808n || ${n} > 9223372036854775807n) return INVALID;`);
break;case"uint64":e.write(`if (${n} < 0n || ${n} > 18446744073709551615n) return INVALID;`);break}return n}function oR(e,t){
return e.write(`if (typeof ${t} !== "symbol") return INVALID;`),t}function iR(e,t){return e.write(`if (${t} !== undefine\
d) return INVALID;`),t}function aR(e,t){return e.write(`if (${t} !== null) return INVALID;`),t}function sR(e,t){return e.
write(`if (${t} !== undefined) return INVALID;`),t}function cR(e,t){return e.write(`if (typeof ${t} !== "number" || !Num\
ber.isNaN(${t})) return INVALID;`),t}function uR(e,t){return e.write(`if (!(${t} instanceof Date) || Number.isNaN(${t}.g\
etTime())) return INVALID;`),t}function lR(e,t,n,i,r=!0){let o=n._zod.def;e.write(`if (typeof ${i} !== "object" || ${i} \
=== null || Array.isArray(${i})) return INVALID;`);let a=o.shape,s=Object.keys(a),c=Object.getOwnPropertySymbols(a),u=c.
length?[...s,...c]:s,l=z=>typeof z=="symbol"?ve(t,z):ut(z),d=z=>typeof z=="symbol"?`[${l(z)}]`:ut(z),f=a;if(s.includes("\
__proto__"))throw new Re('object shape key "__proto__"');let h=new Map;for(let z of u){let $=f[z],P=l(z),O=fe(t);if(e.write(
`const ${O} = ${i}[${P}];`),$._zod.optin!==void 0){let I=fe(t);e.write(`let ${I} = (() => {`),e.indented(S=>{let R=it(S,
t,$,O);S.write(`return ${R};`)}),e.write("})();"),$._zod.optout==="optional"?(e.write(`if (${I} === INVALID) {`),e.indented(
S=>{S.write(`if (${P} in ${i}) return INVALID;`),S.write(`${I} = undefined;`)}),e.write("}")):e.write(`if (${I} === INVA\
LID) return INVALID;`),h.set(z,I)}else{pR($)&&e.write(`if (!(${P} in ${i})) return INVALID;`);let I=it(e,t,$,O,r);I!==null&&
h.set(z,I)}}let v=o.catchall,_="none";if(v){let z=v._zod.def.type;if(z==="never"){let $=s.map(P=>`k !== ${ut(P)}`).join(
" && ")||"true";e.write(`for (const k in ${i}) {`),e.indented(P=>{P.write(`if (${$}) return INVALID;`)}),e.write("}")}else
(z==="unknown"||z==="any")&&!v._zod.def.checks?.length?_="passthrough":_="schema"}let b=fe(t),g=u.some(z=>Ob(f[z])||Ef(f[z]));
if(!r){if(_==="schema"){let z=s.length>0?ve(t,new Set(s)):null;e.write(`for (const k in ${i}) {`),e.indented($=>{$.write(
'if (k === "__proto__") continue;'),z&&$.write(`if (${z}.has(k)) continue;`);let P=fe(t);$.write(`const ${P} = ${i}[k];`),
it($,t,v,P,!1)}),e.write("}")}return null}if(g){e.write(`const ${b} = {};`);for(let z of u){let $=l(z),P=h.get(z);Ef(f[z])?
e.write(`if (${$} in ${i}) ${b}[${$}] = ${P};`):Ob(f[z])?e.write(`if (${P} !== undefined || ${$} in ${i}) ${b}[${$}] = ${P}\
;`):e.write(`${b}[${$}] = ${P};`)}}else{let z=u.map($=>`${d($)}: ${h.get($)}`).join(", ");e.write(`const ${b} = { ${z} }\
;`)}if(_!=="none"){let z=s.length>0?ve(t,new Set(s)):null;e.write(`for (const k in ${i}) {`),e.indented($=>{if($.write('\
if (k === "__proto__") continue;'),z&&$.write(`if (${z}.has(k)) continue;`),_==="passthrough")$.write(`${b}[k] = ${i}[k]\
;`);else{let P=fe(t);$.write(`const ${P} = ${i}[k];`);let O=it($,t,v,P);$.write(`${b}[k] = ${O};`)}}),e.write("}")}return b}
function dR(e,t,n,i,r=!0){let o=n._zod.def;if(mR(n))return Ue(e,t,o.innerType,i,r);if(o.innerType._zod.optin==="defaulte\
d"){let s=fe(t),c=fe(t);return e.write(`let ${s};`),e.write(`if (${i} === undefined) {`),e.indented(u=>{u.write(`const ${c}\
 = (() => {`),u.indented(l=>{let d=Ue(l,t,o.innerType,i);l.write(`return ${d};`)}),u.write("})();"),u.write(`if (${c} !=\
= INVALID) ${s} = ${c};`)}),e.write("} else {"),e.indented(u=>{let l=Ue(u,t,o.innerType,i);u.write(`${s} = ${l};`)}),e.write(
"}"),s}let a=r?fe(t):null;return a&&e.write(`let ${a};`),e.write(`if (${i} !== undefined) {`),e.indented(s=>{let c=Ue(s,
t,o.innerType,i,r);a&&c!==null&&s.write(`${a} = ${c};`)}),e.write("}"),a}function mR(e){return e._zod.traits?.has("$ZodE\
xactOptional")===!0}function pR(e){return e._zod.optin===void 0&&tn(e)}function tn(e){if(e._zod.def.coerce)return!0;let t=e.
_zod.def;switch(t.type){case"any":case"unknown":case"undefined":case"void":case"default":case"prefault":case"transform":case"\
custom":case"lazy":return!0;case"string":case"number":case"boolean":case"bigint":case"symbol":case"null":case"never":case"\
nan":case"date":case"object":case"array":case"tuple":case"record":case"map":case"set":case"file":case"template_literal":
return!1;case"nonoptional":return t.innerType?tn(t.innerType):!1;case"literal":return!!t.values?.includes(void 0);case"e\
num":return!!e._zod.values?.has(void 0);case"optional":case"nullable":case"readonly":case"success":return t.innerType?tn(
t.innerType):!0;case"catch":return!0;case"union":return t.options?t.options.some(tn):!0;case"intersection":return!t.left||
!t.right?!0:tn(t.left)&&tn(t.right);case"pipe":return t.in?tn(t.in):!0;default:return!0}}function Ef(e){return e._zod.optin===
"optional"&&e._zod.optout==="optional"}function Ob(e){return(e._zod.optin!=="defaulted"||e._zod.optout==="optional")&&Wn(
e)}function Wn(e){let t=e._zod.def;switch(t.type){case"string":case"number":case"boolean":case"bigint":case"symbol":case"\
null":case"nan":case"date":case"object":case"array":case"tuple":case"record":case"map":case"set":case"file":case"templat\
e_literal":case"never":case"success":return!1;case"literal":return!!t.values?.includes(void 0);case"enum":return!!e._zod.
values?.has(void 0);case"optional":return!0;case"nullable":case"readonly":case"nonoptional":return t.innerType?Wn(t.innerType):
!0;case"union":return t.options?t.options.some(Wn):!0;case"intersection":return!t.left||!t.right||Wn(t.left)||Wn(t.right);case"\
pipe":return t.out?Wn(t.out):!0;default:return!0}}function fR(e,t,n,i,r=!0){let o=n._zod.def,a=r?fe(t):null;return a&&e.
write(`let ${a} = null;`),e.write(`if (${i} !== null) {`),e.indented(s=>{let c=Ue(s,t,o.innerType,i,r);a&&c!==null&&s.write(
`${a} = ${c};`)}),e.write("}"),a}function Of(e,t,n){for(let[i,r]of Un(t._zod.def.checks))e.write(`if (${n} > ${gr(i,r._zod.
def.check)}) return INVALID;`)}function hR(e,t,n,i,r=!0){let o=n._zod.def;e.write(`if (!Array.isArray(${i})) return INVA\
LID;`),Of(e,n,`${i}.length`);let a=r?fe(t):null,s=fe(t),c=fe(t);return a&&e.write(`const ${a} = new Array(${i}.length);`),
e.write(`for (let ${s} = 0; ${s} < ${i}.length; ${s}++) {`),e.indented(u=>{u.write(`const ${c} = ${i}[${s}];`);let l=it(
u,t,o.element,c,r);a&&l!==null&&u.write(`${a}[${s}] = ${l};`)}),e.write("}"),a}function gR(e,t,n,i){let o=n._zod.def.values;
if(o.length!==1){let s=ve(t,new Set(o));return e.write(`if (!${s}.has(${i})) return INVALID;`),i}let a=o[0];if(typeof a==
"number"&&Number.isNaN(a)){let s=ve(t,new Set(o));return e.write(`if (!${s}.has(${i})) return INVALID;`),i}if(typeof a==
"string")e.write(`if (${i} !== ${ut(a)}) return INVALID;`);else if(typeof a=="number"||typeof a=="boolean")e.write(`if (${i}\
 !== ${a}) return INVALID;`);else if(a===null)e.write(`if (${i} !== null) return INVALID;`);else if(a===void 0)e.write(`\
if (${i} !== undefined) return INVALID;`);else if(typeof a=="bigint")e.write(`if (${i} !== ${a}n) return INVALID;`);else
throw new Re(`literal type ${typeof a}`);return i}function vR(e,t,n,i){let r=n._zod.values;if(!r)throw new Re("enum sche\
ma without enumerated values");let o=ve(t,r);return e.write(`if (!${o}.has(${i})) return INVALID;`),i}function jb(e,t,n,i){
let r=n._zod.def;return Ue(e,t,r.innerType,i)}function yR(e,t,n,i){let r=n._zod.def,a=Object.getOwnPropertyDescriptor(n.
_zod.def,"defaultValue")?()=>n._zod.def.defaultValue:void 0;if(n._zod.def.type==="prefault"){if(!a)return Ue(e,t,r.innerType,
i);let c=ve(t,a),u=fe(t);return e.write(`let ${u} = ${i};`),e.write(`if (${i} === undefined) ${u} = ${c}();`),Ue(e,t,r.innerType,
u)}let s=fe(t);if(a){let c=ve(t,a),u=ve(t,_i);e.write(`let ${s};`),e.write(`if (${i} === undefined) {`),e.indented(l=>{l.
write(`${s} = ${u}(${c}());`)}),e.write("} else {"),e.indented(l=>{let d=Ue(l,t,r.innerType,i);l.write(`${s} = ${d} === \
undefined ? ${u}(${c}()) : ${d};`)}),e.write("}")}else e.write(`let ${s};`),e.write(`if (${i} !== undefined) {`),e.indented(
c=>{let u=Ue(c,t,r.innerType,i);c.write(`${s} = ${u};`)}),e.write("}");return s}function _R(e,t,n,i){let r=n._zod.def,o=Ue(
e,t,r.innerType,i),a=fe(t);return e.write(`const ${a} = ${o};`),e.write(`if (${a} === undefined) return INVALID;`),a}function bR(e,t,n,i){
let r=n._zod.def,o=r.items,a=r.rest;e.write(`if (!Array.isArray(${i})) return INVALID;`);let s=Nb(o,"optin"),c=Nb(o,"opt\
out");a?e.write(`if (${i}.length < ${s}) return INVALID;`):e.write(`if (${i}.length < ${s} || ${i}.length > ${o.length})\
 return INVALID;`);let u=fe(t);e.write(`const ${u} = [];`);for(let l=0;l<o.length;l++){let d=o[l];if(l>=c)e.write(`if (${u}\
.length === ${l}) {`),e.indented(f=>{f.write(`if (${l} < ${i}.length) {`),f.indented(h=>{let v=fe(t);h.write(`const ${v}\
 = ${i}[${l}];`);let _=it(h,t,d,v);h.write(`${u}[${l}] = ${_};`)}),f.write("} else {"),f.indented(h=>{if(Ef(d)){h.write(
`${u}.length = ${l};`);return}let v=fe(t),_=fe(t);h.write(`const ${v} = undefined;`),h.write(`const ${_} = (() => {`),h.
indented(b=>{let g=it(b,t,d,v);b.write(`return ${g};`)}),h.write("})();"),h.write(`if (${_} === INVALID || ${_} === unde\
fined) ${u}.length = ${l};`),h.write(`else ${u}[${l}] = ${_};`)}),f.write("}")}),e.write("}");else{let f=fe(t);e.write(`\
const ${f} = ${i}[${l}];`);let h=it(e,t,d,f);e.write(`${u}[${l}] = ${h};`)}}if(a){let l=fe(t),d=fe(t);e.write(`for (let ${l}\
 = ${o.length}; ${l} < ${i}.length; ${l}++) {`),e.indented(f=>{f.write(`const ${d} = ${i}[${l}];`);let h=it(f,t,a,d);f.write(
`${u}[${l}] = ${h};`)}),e.write("}")}return u}function Nb(e,t){for(let n=e.length-1;n>=0;n--)if(!(t==="optin"?e[n]._zod.
optin!==void 0:e[n]._zod.optout==="optional"))return n+1;return 0}function $R(e,t,n,i){let r=n._zod.def,o=r.options;if(r.
discriminator)return SR(e,t,r,i);if(r.inclusive===!1)throw new Re("exclusive unions (z.xor)");if(o.length===0)return e.write(
"return INVALID;"),i;if(o.length===1)return Ue(e,t,o[0],i);if(o.every(c=>c._zod.def.type==="literal"&&!c._zod.def.checks?.
length)){let c=new Set(o.flatMap(l=>l._zod.def.values)),u=ve(t,c);return e.write(`if (!${u}.has(${i})) return INVALID;`),
i}let s=fe(t);e.write(`let ${s};`);for(let c=0;c<o.length;c++){let u=o[c];c===0?e.write(`${s} = (() => {`):e.write(`if (${s}\
 === INVALID) ${s} = (() => {`),e.indented(l=>{let d=Ue(l,t,u,i);l.write(`return ${d};`)}),e.write("})();")}return e.write(
`if (${s} === INVALID) return INVALID;`),s}function SR(e,t,n,i){if(n.unionFallback)throw new Re("discriminated union wit\
h unionFallback");if(n.options.length===0)return e.write("return INVALID;"),i;let r=fe(t),o=fe(t);e.write(`const ${r} = ${i}\
?.[${ut(n.discriminator)}];`),e.write(`let ${o};`);let a=!0,s=new Set;for(let c of n.options){let u=c._zod.propValues?.[n.
discriminator];if(!u||u.size===0)throw new Re("discriminated union option without static discriminator values");for(let f of u){
if(s.has(f))throw new Re(`duplicate discriminator value ${String(f)}`);s.add(f)}let l=Array.from(u,f=>zR(t,r,f)),d=a?"if":
"else if";e.write(`${d} (${l.join(" || ")}) {`),e.indented(f=>{let h=Ue(f,t,c,i);f.write(`${o} = ${h};`)}),e.write("}"),
a=!1}return e.write("else { return INVALID; }"),o}function zR(e,t,n){if(typeof n=="string")return`${t} === ${ut(n)}`;if(typeof n==
"number")return Number.isNaN(n)?`Number.isNaN(${t})`:`${t} === ${n}`;if(typeof n=="boolean")return`${t} === ${n}`;if(n===
null)return`${t} === null`;if(n===void 0)return`${t} === undefined`;if(typeof n=="bigint")return`${t} === ${n}n`;if(typeof n==
"symbol"){let i=ve(e,n);return`${t} === ${i}`}throw new Re(`literal discriminator value ${String(n)}`)}function wR(e,t,n,i){
let r=n._zod.def;t.definite=!1;let o=it(e,t,r.left,i),a=it(e,t,r.right,i),s=ve(t,Bn),c=fe(t);return e.write(`const ${c} \
= ${s}(${o}, ${a});`),e.write(`if (!${c}.valid) return INVALID;`),`${c}.data`}function kR(e,t,n,i){let r=n._zod.def,o=ve(
t,Rt);e.write(`if (!${o}(${i})) return INVALID;`);let a=fe(t),s=fe(t),c=fe(t);e.write(`const ${a} = {};`);let u=r,l=u.partial?
void 0:r.keyType._zod.values;if(l){let h=[];for(let _ of l){if(!(typeof _=="string"||typeof _=="number"||typeof _=="symb\
ol"))throw new Re(`record key value ${String(_)}`);let b=typeof _=="number"?_.toString():_;if(b==="__proto__")throw new Re(
'record key "__proto__"');h.push(b);let g=ve(t,_),z=Ue(e,t,r.keyType,g),$=fe(t);e.write(`const ${$} = ${i}[${IR(t,b)}];`);
let P=it(e,t,r.valueType,$);e.write(`${a}[${z}] = ${P};`)}let v=ve(t,new Set(h));return e.write(`for (const ${s} in ${i}\
) {`),e.indented(_=>{_.write(`if (${v}.has(${s})) continue;`),u.mode==="loose"?_.write(`if (${s} !== "__proto__") ${a}[${s}\
] = ${i}[${s}];`):_.write("return INVALID;")}),e.write("}"),a}let d=r.keyType._zod.def;if(!(d.type==="string"&&d.format===
void 0&&!d.coerce&&(d.checks?.length??0)===0)){let h=r.mode==="loose",v=fc(r.keyType);v.definite===!1&&(t.definite=!1);let _=ve(
t,v),b=ve(t,Yt),g=fe(t);return Cb(e,t,i,s,z=>{z.write(`let ${g} = ${_}(${s});`),z.write(`if (${g} === INVALID && typeof ${s}\
 === "string" && ${b}.test(${s})) ${g} = ${_}(Number(${s}));`),h?z.write(`if (${g} === INVALID) { ${a}[${s}] = ${i}[${s}\
]; continue; }`):z.write(`if (${g} === INVALID) return INVALID;`),z.write(`if (${g} === "__proto__") continue;`);let $=fe(
t);z.write(`const ${$} = ${i}[${s}];`);let P=it(z,t,r.valueType,$);z.write(`${a}[${g}] = ${P};`)}),a}return Cb(e,t,i,s,h=>{
h.write(`const ${c} = ${i}[${s}];`);let v=it(h,t,r.valueType,c);h.write(`${a}[${s}] = ${v};`)},"return INVALID;"),a}function Cb(e,t,n,i,r,o){
let a=ve(t,Object.prototype.propertyIsEnumerable),s=fe(t),c=fe(t),u=fe(t);e.write(`const ${s} = Object.getOwnPropertySym\
bols(${n});`),e.write(`const ${c} = Object.getOwnPropertyNames(${n});`),e.write(`for (let ${u} = 0; ${u} < ${c}.length; ${u}\
++) {`),e.indented(l=>{l.write(`const ${i} = ${c}[${u}];`),l.write(`if (${i} === "__proto__" || !${a}.call(${n}, ${i})) \
continue;`),r(l)}),e.write("}"),e.write(`for (let ${u} = 0; ${u} < ${s}.length; ${u}++) {`),e.indented(l=>{l.write(`cons\
t ${i} = ${s}[${u}];`),l.write(`if (!${a}.call(${n}, ${i})) continue;`),o?l.write(o):r(l)}),e.write("}")}function IR(e,t){
return typeof t=="string"?ut(t):ve(e,t)}function RR(e,t,n,i){let r=n._zod.def;e.write(`if (!(${i} instanceof Map)) retur\
n INVALID;`),Of(e,n,`${i}.size`);let o=fe(t),a=fe(t),s=fe(t);return e.write(`const ${o} = new Map();`),e.write(`for (con\
st [${a}, ${s}] of ${i}) {`),e.indented(c=>{let u=Ue(c,t,r.keyType,a),l=Ue(c,t,r.valueType,s);c.write(`${o}.set(${u}, ${l}\
);`)}),e.write("}"),o}function PR(e,t,n,i){let r=n._zod.def;e.write(`if (!(${i} instanceof Set)) return INVALID;`),Of(e,
n,`${i}.size`);let o=fe(t),a=fe(t);return e.write(`const ${o} = new Set();`),e.write(`for (const ${a} of ${i}) {`),e.indented(
s=>{let c=Ue(s,t,r.valueType,a);s.write(`${o}.add(${c});`)}),e.write("}"),o}function ER(e,t){return e.write(`if (!(${t} \
instanceof File)) return INVALID;`),t}function TR(e,t,n,i){e.write(`if (typeof ${i} !== "string") return INVALID;`);let r=n.
_zod.pattern;if(r){let o=ve(t,r);e.write(`${o}.lastIndex = 0;`),e.write(`if (!${o}.test(${i})) return INVALID;`)}return i}
function xR(e,t,n,i){let r=n._zod.def,o=rn(t,r.getter),a=ve(t,{parser:null});e.write(`if (!${a}.parser) {`),e.indented(c=>{
c.write(`const inner = ${o}();`),c.write(`${a}.parser = function(input) {`),c.indented(u=>{u.write("const result = inner\
._zod.run({ value: input, issues: [] }, {});"),u.write("return result.issues.length === 0 ? result.value : INVALID;")}),
c.write("};")}),e.write("}");let s=fe(t);return e.write(`const ${s} = ${a}.parser(${i});`),e.write(`if (${s} === INVALID\
) return INVALID;`),s}function OR(e,t,n,i){let r=n._zod.def,o=Ue(e,t,r.in,i);if(r.transform){if(nn(r.transform))throw new Nt(
"z.compile: async transforms in pipes are not supported");let a=r.transform,c=rn(t,l=>{let d={value:l,issues:[],addIssue:xf},
f=a(l,d);return f instanceof Promise?dt:d.issues.length===0?f:dt}),u=fe(t);return e.write(`const ${u} = ${c}(${o});`),e.
write(`if (${u} === INVALID) return INVALID;`),Ue(e,t,r.out,u)}else return Ue(e,t,r.out,o)}function nn(e){return typeof e==
"function"&&(e.constructor.name==="AsyncFunction"||e[Symbol.toStringTag]==="AsyncFunction")}function jR(e,t,n,i){let r=n.
_zod.def;if(r.fn){if(nn(r.fn))throw new Nt("z.compile: async custom predicates are not supported");let o=rn(t,r.fn),a=ve(
t,Pf),s=fe(t);e.write(`const ${s} = ${o}(${i});`),e.write(`if (${s} instanceof Promise) ${a}();`),e.write(`if (!${s}) re\
turn INVALID;`)}else throw new Re("custom schema without a predicate function");return i}function NR(e,t,n){let i=e._zod.
run({value:n,issues:[]},{});if(i&&typeof i.then=="function")return dt;let r=i;return r.issues.length===0?r.value:t()}function CR(e,t,n,i){
let r=n._zod.def;if(!r.catchValue[_s])throw new Re("catch with a callback (only a constant catch value compiles)",!1);let o=fe(
t);e.write(`let ${o} = (() => {`),e.indented(u=>{let l=it(u,t,r.innerType,i);u.write(`return ${l};`)}),e.write("})();");
let a=ve(t,r.innerType),s=rn(t,r.catchValue),c=ve(t,NR);return e.write(`if (${o} === INVALID) {`),e.indented(u=>{u.write(
`${o} = ${c}(${a}, ${s}, ${i});`),u.write(`if (${o} === INVALID) return INVALID;`)}),e.write("}"),o}function AR(e,t,n,i){
let r=n._zod.def;if(r.transform){if(nn(r.transform))throw new Nt("z.compile: async transforms are not supported");let o=r.
transform,s=rn(t,u=>{let l={value:u,issues:[],addIssue:xf},d=o(u,l);return d instanceof Promise?dt:l.issues.length===0?d:
dt}),c=fe(t);return e.write(`const ${c} = ${s}(${i});`),e.write(`if (${c} === INVALID) return INVALID;`),c}return i}function hc(e){return e.checks&&(e.checks=[...e.checks]),e}function jf(e,t){return new e(hc({type:"string",...X(t)}))}function Nf(e,t){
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
function Tc(e,t){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...X(t)})}function Cf(e,t){return new e(
{type:"string",format:"mac",check:"string_format",abort:!1,...X(t)})}function xc(e,t){return new e({type:"string",format:"\
cidrv4",check:"string_format",abort:!1,...X(t)})}function Oc(e,t){return new e({type:"string",format:"cidrv6",check:"str\
ing_format",abort:!1,...X(t)})}function jc(e,t){return new e({type:"string",format:"base64",check:"string_format",abort:!1,
...X(t)})}function Nc(e,t){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...X(t)})}function Cc(e,t){
return new e({type:"string",format:"e164",check:"string_format",abort:!1,...X(t)})}function Af(e,t){return new e({type:"\
string",format:"credit_card",check:"string_format",abort:!1,...X(t)})}function Df(e,t){return new e({type:"string",format:"\
iban",check:"string_format",abort:!1,...X(t)})}function Ac(e,t){return new e({type:"string",format:"jwt",check:"string_f\
ormat",abort:!1,...X(t)})}var Mf={Any:null,Minute:-1,Second:0,Millisecond:3,Microsecond:6};function Xi(e,t){return new e(
{type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...X(t)})}function Yi(e,t){return new e(
{type:"string",format:"date",check:"string_format",...X(t)})}function Qi(e,t){return new e({type:"string",format:"time",
check:"string_format",precision:null,...X(t)})}function ea(e,t){return new e({type:"string",format:"duration",check:"str\
ing_format",...X(t)})}function qf(e,t){return new e(hc({type:"number",checks:[],...X(t)}))}function Uf(e,t){return new e(
hc({type:"number",coerce:!0,checks:[],...X(t)}))}function Lf(e,t){return new e({type:"number",check:"number_format",abort:!1,
format:"safeint",...X(t)})}function Vf(e,t){return new e({type:"number",check:"number_format",abort:!1,format:"float32",
...X(t)})}function Zf(e,t){return new e({type:"number",check:"number_format",abort:!1,format:"float64",...X(t)})}function Ff(e,t){
return new e({type:"number",check:"number_format",abort:!1,format:"int32",...X(t)})}function Jf(e,t){return new e({type:"\
number",check:"number_format",abort:!1,format:"uint32",...X(t)})}function Hf(e,t){return new e({type:"boolean",...X(t)})}
function Bf(e,t){return new e({type:"boolean",coerce:!0,...X(t)})}function Kf(e,t){return new e({type:"bigint",...X(t)})}
function Gf(e,t){return new e({type:"bigint",coerce:!0,...X(t)})}function Wf(e,t){return new e({type:"bigint",check:"big\
int_format",abort:!1,format:"int64",...X(t)})}function Xf(e,t){return new e({type:"bigint",check:"bigint_format",abort:!1,
format:"uint64",...X(t)})}function Yf(e,t){return new e({type:"symbol",...X(t)})}function Qf(e,t){return new e({type:"un\
defined",...X(t)})}function eh(e,t){return new e({type:"null",...X(t)})}function th(e){return new e({type:"any"})}function rh(e){
return new e({type:"unknown"})}function nh(e,t){return new e({type:"never",...X(t)})}function oh(e,t){return new e({type:"\
void",...X(t)})}function ih(e,t){return new e({type:"date",...X(t)})}function ah(e,t){return new e({type:"date",coerce:!0,
...X(t)})}function sh(e,t){return new e({type:"nan",...X(t)})}function Ut(e,t){return new Cs({check:"less_than",...X(t),
value:e,inclusive:!1})}function zt(e,t){return new Cs({check:"less_than",...X(t),value:e,inclusive:!0})}function Lt(e,t){return new As({check:"greater_than",...X(t),value:e,inclusive:!1})}function wt(e,t){return new As({check:"\
greater_than",...X(t),value:e,inclusive:!0})}function Dc(e){return Lt(0,e)}function Mc(e){return Ut(0,e)}function qc(e){return zt(0,e)}function Uc(e){return wt(0,e)}
function vr(e,t){return new Vm({check:"multiple_of",...X(t),value:e})}function yr(e,t){return new Jm({check:"max_size",...X(
t),maximum:e})}function Vt(e,t){return new Hm({check:"min_size",...X(t),minimum:e})}function on(e,t){return new Bm({check:"\
size_equals",...X(t),size:e})}function an(e,t){return new Km({check:"max_length",...X(t),maximum:e})}function Qt(e,t){return new Gm(
{check:"min_length",...X(t),minimum:e})}function sn(e,t){return new Wm({check:"length_equals",...X(t),length:e})}function Xn(e,t){
return new Xm({check:"string_format",format:"regex",...X(t),pattern:e})}function Yn(e){return new Ym({check:"string_form\
at",format:"lowercase",...X(e)})}function Qn(e){return new Qm({check:"string_format",format:"uppercase",...X(e)})}function eo(e,t){
return new ep({check:"string_format",format:"includes",...X(t),includes:e})}function to(e,t){return new tp({check:"strin\
g_format",format:"starts_with",...X(t),prefix:e})}function ro(e,t){return new rp({check:"string_format",format:"ends_wit\
h",...X(t),suffix:e})}function Lc(e,t,n){return new np({check:"property",property:e,schema:t,...X(n)})}function no(e,t){
return new op({check:"properties",shape:e,...X(t)})}function oo(e,t){return new ip({check:"mime_type",mime:e,...X(t)})}function Ct(e){
return new ap({check:"overwrite",tx:e})}function io(e){return Ct(t=>t.normalize(e))}function ao(){return Ct(e=>e.trim())}
function so(){return Ct(e=>e.toLowerCase())}function co(){return Ct(e=>e.toUpperCase())}function uo(){return Ct(e=>Jd(e))}
function ch(e,t,n){return new e({type:"array",element:t,...X(n)})}function DR(e,t,n){return new e({type:"union",options:t,
...X(n)})}function MR(e,t,n){return new e({type:"union",options:t,inclusive:!1,...X(n)})}function qR(e,t,n,i){return new e(
{type:"union",options:n,discriminator:t,...X(i)})}function UR(e,t,n){return new e({type:"intersection",left:t,right:n})}
function LR(e,t,n,i){let r=n instanceof _e,o=r?i:n,a=r?n:null;return new e({type:"tuple",items:t,rest:a,...X(o)})}function VR(e,t,n,i){
return new e({type:"record",keyType:t,valueType:n,...X(i)})}function ZR(e,t,n,i){return new e({type:"map",keyType:t,valueType:n,
...X(i)})}function FR(e,t,n){return new e({type:"set",valueType:t,...X(n)})}function JR(e,t,n){let i=Array.isArray(t)?Object.
fromEntries(t.map(r=>[r,r])):t;return new e({type:"enum",entries:i,...X(n)})}function HR(e,t,n){return new e({type:"enum",
entries:t,...X(n)})}function BR(e,t,n){return new e({type:"literal",values:Array.isArray(t)?t:[t],...X(n)})}function uh(e,t){
return new e({type:"file",...X(t)})}function KR(e,t){return new e({type:"transform",transform:t})}function GR(e,t){return new e(
{type:"optional",innerType:t})}function WR(e,t){return new e({type:"nullable",innerType:t})}function XR(e,t,n){return new e(
{type:"default",innerType:t,get defaultValue(){return typeof n=="function"?n():_i(n)}})}function YR(e,t,n){return new e(
{type:"nonoptional",innerType:t,...X(n)})}function QR(e,t){return new e({type:"success",innerType:t})}function eP(e,t,n){
return new e({type:"catch",innerType:t,catchValue:typeof n=="function"?n:Xd(n)})}function tP(e,t,n){return new e({type:"\
pipe",in:t,out:n})}function rP(e,t){return new e({type:"readonly",innerType:t})}function nP(e,t,n){return new e({type:"t\
emplate_literal",parts:t,...X(n)})}function oP(e,t){return new e({type:"lazy",getter:t})}function iP(e,t){return new e({
type:"promise",innerType:t})}function lh(e,t,n){let i=X(n);return i.abort??(i.abort=!0),new e({type:"custom",check:"cust\
om",fn:t,...i})}function dh(e,t,n){return new e({type:"custom",check:"custom",fn:t,...X(n)})}function mh(e,t){let n=qb(i=>(i.
addIssue=r=>{if(typeof r=="string")i.issues.push(Ln(r,i.value,n._zod.def));else{let o=r;o.fatal&&(o.continue=!1),o.code??
(o.code="custom"),"input"in o||(o.input=i.value),o.inst??(o.inst=n),o.continue??(o.continue=!n._zod.def.abort),i.issues.
push(Ln(o))}},e(i.value,i)),t);return n}function qb(e,t){let n=new Me({check:"custom",...X(t)});return n._zod.check=e,n}
function ph(e){let t=new Me({check:"describe"});return t._zod.onattach=[n=>{let i=rt.get(n)??{};rt.add(n,{...i,description:e})}],
t._zod.check=()=>{},t}function fh(e){let t=new Me({check:"meta"});return t._zod.onattach=[n=>{let i=rt.get(n)??{};rt.add(
n,{...i,...e})}],t._zod.check=()=>{},t}function hh(e,t){let n=X(t),i=n.truthy??["true","1","yes","on","y","enabled"],r=n.
falsy??["false","0","no","off","n","disabled"];n.case!=="sensitive"&&(i=i.map(h=>typeof h=="string"?h.toLowerCase():h),r=
r.map(h=>typeof h=="string"?h.toLowerCase():h));let o=new Set(i),a=new Set(r),s=e.Codec??Zi,c=e.Boolean??Li,u=e.String??
en,l=new u({type:"string",error:n.error}),d=new c({type:"boolean",error:n.error}),f=new s({type:"pipe",in:l,out:d,transform:((h,v)=>{
let _=h;return n.case!=="sensitive"&&(_=_.toLowerCase()),o.has(_)?!0:a.has(_)?!1:(v.issues.push({code:"invalid_value",expected:"\
stringbool",values:[...o,...a],input:v.value,inst:f,continue:!1}),{})}),reverseTransform:((h,v)=>h===!0?i[0]||"true":r[0]||
"false"),error:n.error});return f._zod.bag.truthy=i,f._zod.bag.falsy=r,f._zod.bag.case=n.case??"insensitive",f}function cn(e,t,n,i={}){
let r=X(i),o={check:"string_format",type:"string",format:t,fn:typeof n=="function"?n:s=>n.test(s),...r};return n instanceof
RegExp&&(o.pattern=n),new e(o)}function ta(e,...t){for(let n of t)for(let i of Reflect.ownKeys(n))Object.prototype.propertyIsEnumerable.call(n,i)&&tt(e,
i,n[i]);return e}function _r(e){let t=e?.target??"draft-2020-12";return t==="draft-4"&&(t="draft-04"),t==="draft-7"&&(t=
"draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??rt,target:t,unrepresentable:e?.unrepresentable??"\
throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,
cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function Ge(e,t,n,i,r){
let o=typeof t.unrepresentable=="function"?t.unrepresentable({zodSchema:e,path:i.path,message:r}):t.unrepresentable;if(o===
"any")return!1;if(o===void 0||o==="throw")throw new Error(r);return Object.assign(n,o),!0}function Ae(e,t,n={path:[],schemaPath:[]}){
var i;let r=e._zod.def,o=t.seen.get(e);if(o)return o.count++,n.schemaPath.includes(e)&&(o.cycle=n.path),o.schema;let a={
schema:{},count:1,cycle:void 0,path:n.path};t.seen.set(e,a),t.sharedDefsExtractedFor=void 0,t.sharedEmitDoneFor=void 0;let s=e.
_zod.toJSONSchema?.();if(s)a.schema=s;else{let l={...n,schemaPath:[...n.schemaPath,e],path:n.path};if(e._zod.processJSONSchema)
e._zod.processJSONSchema(t,a.schema,l);else{let f=a.schema,h=t.processors[r.type];if(!h)throw new Error(`[toJSONSchema]:\
 Non-representable type encountered: ${r.type}`);h(e,t,f,l)}let d=e._zod.parent;d&&(a.ref||(a.ref=d),Ae(d,t,l),t.seen.get(
d).isParent=!0)}let c=t.metadataRegistry.get(e);return c&&ta(a.schema,c),t.io==="input"&&mt(e)&&(delete a.schema.examples,
delete a.schema.default),t.io==="input"&&"_prefault"in a.schema&&((i=a.schema).default??(i.default=a.schema._prefault)),
delete a.schema._prefault,t.seen.get(e).schema}function Ub(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function br(e,t){let n=e.seen.get(t);if(!n)throw new Error(
"Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;let i=new Map;for(let a of e.
seen.entries()){let s=e.metadataRegistry.get(a[0])?.id;if(s){let c=i.get(s);if(c&&c!==a[0])throw new Error(`Duplicate sc\
hema id "${s}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted tog\
ether.`);i.set(s,a[0])}}let r=a=>{let s=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){let d=e.external.
registry.get(a[0])?.id,f=e.external.uri??(v=>v);if(d)return{ref:f(d)};let h=a[1].defId??a[1].schema.id??`schema${e.counter++}`;
return a[1].defId=h,{defId:h,ref:`${f("__shared")}#/${s}/${Ub(h)}`}}let c="#",u=`${c}/${s}/`;if(a[1]===n&&!a[1].schema.id)
return{ref:c};let l=a[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:u+Ub(l)}},o=a=>{if(a[1].schema.$ref)return;
let s=a[1],{ref:c,defId:u}=r(a);s.def={...s.schema},u&&(s.defId=u);let l=s.schema;for(let d in l)delete l[d];l.$ref=c};if(e.
cycles==="throw")for(let a of e.seen.entries()){let s=a[1];if(s.cycle)throw new Error(`Cycle detected: #/${s.cycle?.join(
"/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(let a of e.seen.entries()){let s=a[1];
if(t===a[0]){o(a);continue}if(e.external){let u=e.external.registry.get(a[0])?.id;if(t!==a[0]&&u){o(a);continue}}if(e.metadataRegistry.
get(a[0])?.id){o(a);continue}if(s.cycle){o(a);continue}s.count>1&&e.reused==="ref"&&o(a)}e.external&&(e.sharedDefsExtractedFor=
e.external)}function Zb(e){let t=e.anyOf;if(!Array.isArray(t)||t.length===0||e.type!==void 0)return;let n=[];for(let i of t){
if(!i||typeof i!="object")return;Zb(i);let r=Object.keys(i);if(r.length!==1||r[0]!=="type")return;let o=i.type;for(let a of Array.
isArray(o)?o:[o]){if(typeof a!="string")return;n.includes(a)||n.push(a)}}delete e.anyOf,e.type=n.length===1?n[0]:n}var Fb=new Set(
["type","properties","required","additionalProperties"]),Lb=["oneOf","anyOf"];function Vb(e){let t=e.additionalProperties;
return t===void 0||t===!1||typeof t!="object"||t===null?null:Object.keys(t).length?t:null}function gh(e){let t=[];for(let o of e){
if(typeof o!="object"||o.type!=="object")return null;for(let a in o)if(!Fb.has(a))return null;t.push(o)}let n={},i=new Set;
for(let o of t){for(let a in o.properties){if(Object.prototype.hasOwnProperty.call(n,a))continue;let s=[];for(let u of t){
let l=u.properties?.[a]??Vb(u);l!=null&&(s.some(d=>JSON.stringify(d)===JSON.stringify(l))||s.push(l))}let c=s.length===1?
s[0]:gh(s)??{allOf:s};tt(n,a,c)}for(let a of o.required??[])i.add(a)}let r={type:"object",properties:n};if(i.size&&(r.required=
[...i]),t.every(o=>o.additionalProperties===!1))r.additionalProperties=!1;else{let o=[];for(let a of t){let s=Vb(a);s&&!o.
some(c=>JSON.stringify(c)===JSON.stringify(s))&&o.push(s)}o.length===1?r.additionalProperties=o[0]:o.length>1&&(r.additionalProperties=
{allOf:o})}return r}function aP(e){let t=e.allOf;if(!Array.isArray(t)||t.length<2)return;for(let r of Fb)if(r in e)return;
let n=t.filter(r=>Lb.some(o=>Array.isArray(r[o]))),i=null;if(!n.length)i=gh(t);else{let r=n[0],o=Lb.find(c=>Array.isArray(
r[c]));if(Object.keys(r).length!==1)return;let a=t.filter(c=>c!==r),s=r[o].map(c=>gh([...a,c]));if(s.some(c=>!c))return;
i={[o]:s}}i&&(delete e.allOf,ta(e,i))}function $r(e,t){let n=e.seen.get(t);if(!n)throw new Error("Unprocessed schema. Th\
is is a bug in Zod.");let i=s=>{let c=e.seen.get(s);if(c.ref===null)return;let u=c.def??c.schema,l={...u},d=c.ref;if(c.ref=
null,d){i(d);let h=e.seen.get(d),v=h.schema;if(v.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openap\
i-3.0")?(u.allOf=u.allOf??[],u.allOf.push(v)):ta(u,v),ta(u,l),s._zod.parent===d)for(let b in u)b==="$ref"||b==="allOf"||
b in l||delete u[b];if(v.$ref&&h.def)for(let b in u)b==="$ref"||b==="allOf"||b in h.def&&JSON.stringify(u[b])===JSON.stringify(
h.def[b])&&delete u[b]}let f=s._zod.parent;if(f&&f!==d){i(f);let h=e.seen.get(f);if(h?.schema.$ref&&(u.$ref=h.schema.$ref,
h.def))for(let v in u)v==="$ref"||v==="allOf"||v in h.def&&JSON.stringify(u[v])===JSON.stringify(h.def[v])&&delete u[v]}
e.override({zodSchema:s,jsonSchema:u,path:c.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(let s of[...e.
seen.entries()].reverse())i(s[0]);if(e.target!=="openapi-3.0")for(let s of e.seen.entries())Zb(s[1].def??s[1].schema);for(let s of e.
deferred)s();if(e.intersections.length){let s=new Map;for(let c of e.seen.values())for(let u of[c.schema,c.def]){let l=u?.
allOf;if(!Array.isArray(l))continue;let d=s.get(l);d?d.push(u):s.set(l,[u])}for(let c of e.intersections)for(let u of s.
get(c)??[])aP(u)}}let r={};if(e.target==="draft-2020-12"?r.$schema="https://json-schema.org/draft/2020-12/schema":e.target===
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
type==="tuple"){for(let r of i.items)if(mt(r,n))return!0;return!!(i.rest&&mt(i.rest,n))}return!1}var vh=(e,t={})=>n=>{let i=_r(
{...n,processors:t});return Ae(e,i),br(i,e),$r(i,e)},lo=(e,t,n={})=>i=>{let{libraryOptions:r,target:o}=i??{},a=_r({...r??
{},target:o,io:t,processors:n});return Ae(e,a),br(a,e),$r(a,e)};var mo=(e,t,n)=>{(e[t]===void 0||n>e[t])&&(e[t]=n)},po=(e,t,n)=>{(e[t]===void 0||n<e[t])&&(e[t]=n)},Jb=(e,t)=>{mo(e,"min\
imum",t),po(e,"maximum",t)},Gb=(e,t)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(t)||e.multipleOf.push(t)},Wb=(e,t)=>{
e.patterns??(e.patterns=new Set),e.patterns.add(t)},Xb=(e,t)=>{e.mime=e.mime?e.mime.filter(n=>t.includes(n)):[...t]},Yb=(e,t)=>{
e.format=t,t.includes("int")&&(e.isInt=!0)},Hb=(e,t)=>mo(e,"minimum",t.minimum),Bb=(e,t)=>po(e,"maximum",t.maximum),Kb=e=>(t,n)=>{
Yb(t,n.format);let[i,r]=e[n.format];mo(t,"minimum",i),po(t,"maximum",r)},sP={greater_than:(e,t)=>mo(e,t.inclusive?"minim\
um":"exclusiveMinimum",t.value),less_than:(e,t)=>po(e,t.inclusive?"maximum":"exclusiveMaximum",t.value),multiple_of:(e,t)=>Gb(
e,t.value),number_format:Kb($i),bigint_format:Kb(Si),min_length:Hb,max_length:Bb,length_equals:(e,t)=>Jb(e,t.length),min_size:Hb,
max_size:Bb,size_equals:(e,t)=>Jb(e,t.size),string_format:(e,t)=>{Yb(e,t.format),t.pattern&&Wb(e,t.pattern),(t.format===
"base64"||t.format==="base64url")&&(e.contentEncoding=t.format),(t.local||t.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,t)=>Xb(
e,t.mime)};function We(e){let t={},n=e._zod.def,i=e._zod.traits.has("$ZodCheck")?[e,...n.checks??[]]:n.checks??[];for(let o of i)
sP[o._zod.def.check]?.(t,o._zod.def);let r=e._zod.bag;r.minimum!==void 0&&mo(t,"minimum",r.minimum),r.exclusiveMinimum!==
void 0&&mo(t,"exclusiveMinimum",r.exclusiveMinimum),r.maximum!==void 0&&po(t,"maximum",r.maximum),r.exclusiveMaximum!==void 0&&
po(t,"exclusiveMaximum",r.exclusiveMaximum),r.multipleOf!==void 0&&Gb(t,r.multipleOf),r.format!==void 0&&(t.format??(t.format=
r.format),r.format.includes("int")&&(t.isInt=!0)),r.mime&&Xb(t,r.mime);for(let o of r.patterns??[])Wb(t,o);return t}var cP={
guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},uP=new Map([[Hs,Sm],[Ui,zm]]),Qb=e=>uP.get(
e)??e,bh=(e,t,n,i)=>{let r=n;r.type="string";let{minimum:o,maximum:a,format:s,patterns:c,contentEncoding:u,laxFormat:l}=We(
e);if(typeof o=="number"&&(r.minLength=o),typeof a=="number"&&(r.maxLength=a),s&&(r.format=cP[s]??s,r.format===""&&delete r.
format,(s==="time"||l)&&delete r.format),u&&(r.contentEncoding=u),c&&c.size>0){let d=[...c].map(Qb);d.length===1?r.pattern=
d[0].source:d.length>1&&(r.allOf=[...d.map(f=>({...t.target==="draft-07"||t.target==="draft-04"||t.target==="openapi-3.0"?
{type:"string"}:{},pattern:f.source}))])}},$h=(e,t,n,i)=>{let r=n,{minimum:o,maximum:a,multipleOf:s,exclusiveMaximum:c,exclusiveMinimum:u,
isInt:l}=We(e);r.type=l?"integer":"number";let d=typeof u=="number"&&u>=(o??Number.NEGATIVE_INFINITY),f=typeof c=="numbe\
r"&&c<=(a??Number.POSITIVE_INFINITY),h=t.target==="draft-04"||t.target==="openapi-3.0";if(d?h?(r.minimum=u,r.exclusiveMinimum=
!0):r.exclusiveMinimum=u:typeof o=="number"&&(r.minimum=o),f?h?(r.maximum=c,r.exclusiveMaximum=!0):r.exclusiveMaximum=c:
typeof a=="number"&&(r.maximum=a),s){let v=new Set;for(let g of s)Number.isFinite(g)&&g!==0?v.add(Math.abs(g)):Ge(e,t,r,
i,`A multipleOf divisor of ${g} cannot be represented in JSON Schema`);let[_,...b]=v;_!==void 0&&(r.multipleOf=_),b.length&&
(r.allOf=[...r.allOf??[],...b.map(g=>({multipleOf:g}))])}},Sh=(e,t,n,i)=>{n.type="boolean"},zh=(e,t,n,i)=>{Ge(e,t,n,i,"B\
igInt cannot be represented in JSON Schema")},wh=(e,t,n,i)=>{Ge(e,t,n,i,"Symbols cannot be represented in JSON Schema")},
kh=(e,t,n,i)=>{t.target==="openapi-3.0"?(n.type="string",n.nullable=!0,n.enum=[null]):n.type="null"},Ih=(e,t,n,i)=>{Ge(e,
t,n,i,"Undefined cannot be represented in JSON Schema")},Rh=(e,t,n,i)=>{Ge(e,t,n,i,"Void cannot be represented in JSON S\
chema")},Ph=(e,t,n,i)=>{n.not={}},Eh=(e,t,n,i)=>{},Th=(e,t,n,i)=>{},xh=(e,t,n,i)=>{Ge(e,t,n,i,"Date cannot be represente\
d in JSON Schema")},Oh=(e,t,n,i)=>{let r=e._zod.def,o=An(r.entries);if(o.length===0){n.not={};return}o.every(a=>typeof a==
"number")&&(n.type="number"),o.every(a=>typeof a=="string")&&(n.type="string"),n.enum=o},jh=(e,t,n,i)=>{let r=e._zod.def;
if(r.values.length===0){n.not={};return}let o=[];for(let a of r.values)if(a===void 0){if(Ge(e,t,n,i,"Literal `undefined`\
 cannot be represented in JSON Schema"))return}else if(typeof a=="bigint"){if(Ge(e,t,n,i,"BigInt literals cannot be repr\
esented in JSON Schema"))return;o.push(Number(a))}else o.push(a);if(o.length!==0)if(o.length===1){let a=o[0];n.type=a===
null?"null":typeof a,t.target==="draft-04"||t.target==="openapi-3.0"?n.enum=[a]:n.const=a}else o.every(a=>typeof a=="num\
ber")&&(n.type="number"),o.every(a=>typeof a=="string")&&(n.type="string"),o.every(a=>typeof a=="boolean")&&(n.type="boo\
lean"),o.every(a=>a===null)&&(n.type="null"),n.enum=o},Nh=(e,t,n,i)=>{Ge(e,t,n,i,"NaN cannot be represented in JSON Sche\
ma")},Ch=(e,t,n,i)=>{let r=n,o=e._zod.pattern;if(!o)throw new Error("Pattern not found in template literal");r.type="str\
ing",r.pattern=o.source},Ah=(e,t,n,i)=>{let r=n;r.type="string",r.format="binary",r.contentEncoding="binary";let{minimum:o,
maximum:a,mime:s}=We(e);o!==void 0&&(r.minLength=o),a!==void 0&&(r.maxLength=a),s&&(s.length===0?r.not={}:s.length===1?r.
contentMediaType=s[0]:r.anyOf=s.map(c=>({contentMediaType:c})))},Dh=(e,t,n,i)=>{n.type="boolean"},Mh=(e,t,n,i)=>{Ge(e,t,
n,i,"Custom types cannot be represented in JSON Schema")},qh=(e,t,n,i)=>{Ge(e,t,n,i,"Function types cannot be represente\
d in JSON Schema")},Uh=(e,t,n,i)=>{Ge(e,t,n,i,"Transforms cannot be represented in JSON Schema")},Lh=(e,t,n,i)=>{Ge(e,t,
n,i,"Map cannot be represented in JSON Schema")},Vh=(e,t,n,i)=>{Ge(e,t,n,i,"Set cannot be represented in JSON Schema")},
Zh=(e,t,n,i)=>{let r=n,o=e._zod.def,{minimum:a,maximum:s}=We(e);typeof a=="number"&&(r.minItems=a),typeof s=="number"&&(r.
maxItems=s),r.type="array",r.items=Ae(o.element,t,{...i,path:[...i.path,"items"]})};function ra(e){let t=e._zod.def;return t.
type==="pipe"&&t.in._zod.traits.has("$ZodTransform")?ra(t.out):t.type==="catch"?ra(t.innerType):e._zod.optin}var Fh=(e,t,n,i)=>{
let r=n,o=e._zod.def,a=o.shape;if(Object.getOwnPropertySymbols(a).length&&Ge(e,t,r,i,"Symbol keys cannot be represented \
in JSON Schema"))return;r.type="object",r.properties={};for(let u in a)tt(r.properties,u,Ae(a[u],t,{...i,path:[...i.path,
"properties",u]}));let c=[];for(let u of Object.keys(a)){let l=o.shape[u];(t.io==="input"?ra(l)===void 0:l._zod.optout===
void 0)&&c.push(u)}c.length>0&&(r.required=c),o.catchall?._zod.def.type==="never"?r.additionalProperties=!1:o.catchall?o.
catchall&&(r.additionalProperties=Ae(o.catchall,t,{...i,path:[...i.path,"additionalProperties"]})):t.io==="output"&&(r.additionalProperties=
!1)},Zc=(e,t,n,i)=>{let r=e._zod.def,o=r.inclusive===!1,a=r.options.map((s,c)=>Ae(s,t,{...i,path:[...i.path,o?"oneOf":"a\
nyOf",c]}));o?n.oneOf=a:n.anyOf=a},Jh=(e,t,n,i)=>{let r=e._zod.def,o=Ae(r.left,t,{...i,path:[...i.path,"allOf",0]}),a=Ae(
r.right,t,{...i,path:[...i.path,"allOf",1]}),s=u=>"allOf"in u&&Object.keys(u).length===1,c=[...s(o)?o.allOf:[o],...s(a)?
a.allOf:[a]];n.allOf=c,t.intersections.push(c)},Hh=(e,t,n,i)=>{let r=n,o=e._zod.def;r.type="array";let a=t.target==="dra\
ft-2020-12"?"prefixItems":"items",s=t.target==="draft-2020-12"||t.target==="openapi-3.0"?"items":"additionalItems",c=o.items.
map((_,b)=>Ae(_,t,{...i,path:[...i.path,a,b]})),u=o.rest?Ae(o.rest,t,{...i,path:[...i.path,s,...t.target==="openapi-3.0"?
[o.items.length]:[]]}):null,l=o.items.length;for(;l>0;){let _=o.items[l-1];if(!(t.io==="input"?ra(_)!==void 0:_._zod.optout===
"optional"))break;l--}let d=o.items.length,f=!o.rest;t.target==="draft-2020-12"?(r.prefixItems=c,f?r.items=!1:u&&(r.items=
u),l>0&&(r.minItems=l),f&&(r.maxItems=d)):t.target==="openapi-3.0"?(r.items={anyOf:c},u&&r.items.anyOf.push(u),l>0&&(r.minItems=
l),f&&(r.maxItems=d)):(r.items=c,f?r.additionalItems=!1:u&&(r.additionalItems=u),l>0&&(r.minItems=l),f&&(r.maxItems=d));
let{minimum:h,maximum:v}=We(e);typeof h=="number"&&(r.minItems=h),typeof v=="number"&&(r.maxItems=v)};function yh(e,t,n){
if(t.$ref){if(n.has(t))return t;n.add(t);let v=e.get(t)?.def;if(!v)return t;let _=yh(e,v,n);return _===v?t:_}for(let v of[
"anyOf","oneOf"]){let _=t[v];if(!Array.isArray(_))continue;let b=_.map(g=>yh(e,g,n));b.some((g,z)=>g!==_[z])&&(t={...t,[v]:b})}
let i=Array.isArray(t.type)?t.type:[t.type],r=!i.includes("string")&&i.some(v=>v==="number"||v==="integer"),o=t.enum??(t.
const!==void 0?[t.const]:void 0);if(!r&&!o?.some(v=>typeof v=="number"))return t;let{minimum:a,maximum:s,exclusiveMinimum:c,
exclusiveMaximum:u,multipleOf:l,format:d,id:f,...h}=t;return h.enum?h.enum=h.enum.map(v=>typeof v=="number"?String(v):v):
typeof h.const=="number"&&(h.const=String(h.const)),r&&(h.type="string",o||(h.pattern=(i.includes("number")?Yt:ji).source)),
h}var _h=new WeakMap;function lP(e){let t=new Map;for(let i of e.seen.values())i.def&&!t.has(i.schema)&&t.set(i.schema,i);
let n=new Map;for(let i of _h.get(e)??[]){let r=e.seen.get(i),o=(r?.def??r?.schema)?.propertyNames;if(!o||o===!0||n.has(
o))continue;let a=yh(t,o,new Set);a!==o&&n.set(o,a)}if(n.size)for(let i of e.seen.values())for(let r of[i.schema,i.def]){
let o=r&&n.get(r.propertyNames);o&&(r.propertyNames=o)}}var Bh=(e,t,n,i)=>{let r=n,o=e._zod.def;r.type="object";let a=o.
keyType,s=We(a).patterns;if(o.mode==="loose"&&s&&s.size>0){let l=Ae(o.valueType,t,{...i,path:[...i.path,"patternProperti\
es","*"]});r.patternProperties={};for(let d of s)tt(r.patternProperties,Qb(d).source,l)}else{if(t.target==="draft-07"||t.
target==="draft-2020-12"){r.propertyNames=Ae(o.keyType,t,{...i,path:[...i.path,"propertyNames"]});let l=_h.get(t);l||(l=
[],_h.set(t,l),t.deferred.push(()=>lP(t))),l.push(e)}r.additionalProperties=Ae(o.valueType,t,{...i,path:[...i.path,"addi\
tionalProperties"]})}let c=a._zod.values,u=t.io==="input"&&ra(o.valueType)!==void 0;if(c&&!o.partial&&!u){let l=[...c].filter(
d=>typeof d=="string"||typeof d=="number");l.length>0&&(r.required=l.map(String))}},Kh=(e,t,n,i)=>{let r=e._zod.def,o=Ae(
r.innerType,t,i),a=t.seen.get(e);t.target==="openapi-3.0"?(a.ref=r.innerType,n.nullable=!0):n.anyOf=[o,{type:"null"}]},Gh=(e,t,n,i)=>{
let r=e._zod.def;Ae(r.innerType,t,i);let o=t.seen.get(e);o.ref=r.innerType},Wh=Symbol();function e$(e,t,n,i,r){let o=!1,
a=JSON.stringify(e,(s,c)=>typeof c!="bigint"?c:(o=!0,null));return o?(Ge(t,n,i,r,"BigInt defaults cannot be represented \
in JSON Schema"),Wh):JSON.parse(a)}var Xh=(e,t,n,i)=>{let r=e._zod.def;Ae(r.innerType,t,i);let o=t.seen.get(e);o.ref=r.innerType;
let a=e$(r.defaultValue,e,t,n,i);a!==Wh&&(n.default=a)},Yh=(e,t,n,i)=>{let r=e._zod.def;Ae(r.innerType,t,i);let o=t.seen.
get(e);if(o.ref=r.innerType,t.io!=="input")return;let a=e$(r.defaultValue,e,t,n,i);a!==Wh&&(n._prefault=a)},Qh=(e,t,n,i)=>{
let r=e._zod.def;Ae(r.innerType,t,i);let o=t.seen.get(e);o.ref=r.innerType;let a;try{a=r.catchValue(void 0)}catch{Ge(e,t,
n,i,"Dynamic catch values are not supported in JSON Schema");return}n.default=a},eg=(e,t,n,i)=>{let r=e._zod.def,o=r.in.
_zod.traits.has("$ZodTransform"),a=t.io==="input"?o?r.out:r.in:r.out;Ae(a,t,i);let s=t.seen.get(e);s.ref=a},tg=(e,t,n,i)=>{
let r=e._zod.def;Ae(r.innerType,t,i);let o=t.seen.get(e);o.ref=r.innerType,n.readOnly=!0},rg=(e,t,n,i)=>{let r=e._zod.def;
Ae(r.innerType,t,i);let o=t.seen.get(e);o.ref=r.innerType},Fc=(e,t,n,i)=>{let r=e._zod.def;Ae(r.innerType,t,i);let o=t.seen.
get(e);o.ref=r.innerType},ng=(e,t,n,i)=>{let r=e._zod.innerType;Ae(r,t,i);let o=t.seen.get(e);o.ref=r},Vc={string:bh,number:$h,
boolean:Sh,bigint:zh,symbol:wh,null:kh,undefined:Ih,void:Rh,never:Ph,any:Eh,unknown:Th,date:xh,enum:Oh,literal:jh,nan:Nh,
template_literal:Ch,file:Ah,success:Dh,custom:Mh,function:qh,transform:Uh,map:Lh,set:Vh,array:Zh,object:Fh,union:Zc,intersection:Jh,
tuple:Hh,record:Bh,nullable:Kh,nonoptional:Gh,default:Xh,prefault:Yh,catch:Qh,pipe:eg,readonly:tg,promise:rg,optional:Fc,
lazy:ng};function un(e,t){if("_idmap"in e){let i=e,r=_r({...t,processors:Vc}),o={};for(let c of i._idmap.entries()){let[
u,l]=c;Ae(l,r)}let a={},s={registry:i,uri:t?.uri,defs:o};r.external=s;for(let c of i._idmap.entries()){let[u,l]=c;br(r,l),
tt(a,u,$r(r,l))}if(Object.keys(o).length>0){let c=r.target==="draft-2020-12"?"$defs":"definitions";a.__shared={[c]:o}}return{
schemas:a}}let n=_r({...t,processors:Vc});return Ae(e,n),br(n,e),$r(n,e)}var Jc=class{get metadataRegistry(){return this.ctx.metadataRegistry}get target(){return this.ctx.target}get unrepresentable(){
return this.ctx.unrepresentable}get override(){return this.ctx.override}get io(){return this.ctx.io}get counter(){return this.
ctx.counter}set counter(t){this.ctx.counter=t}get seen(){return this.ctx.seen}constructor(t){let n=t?.target??"draft-202\
0-12";n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),this.ctx=_r({processors:Vc,target:n,...t?.metadata&&{metadata:t.
metadata},...t?.unrepresentable&&{unrepresentable:t.unrepresentable},...t?.override&&{override:t.override},...t?.io&&{io:t.
io}})}process(t,n={path:[],schemaPath:[]}){return Ae(t,this.ctx,n)}emit(t,n){n&&(n.cycles&&(this.ctx.cycles=n.cycles),n.
reused&&(this.ctx.reused=n.reused),n.external&&(this.ctx.external=n.external)),this.ctx.sharedDefsExtractedFor=void 0,this.
ctx.sharedEmitDoneFor=void 0,br(this.ctx,t);let i=$r(this.ctx,t),{"~standard":r,...o}=i;return o}};var t$={};var $o={};Gt($o,{ZodAny:()=>$g,ZodArray:()=>kg,ZodBase64:()=>du,ZodBase64URL:()=>mu,ZodBigInt:()=>bo,ZodBigIntFormat:()=>hu,
ZodBoolean:()=>_o,ZodCIDRv4:()=>uu,ZodCIDRv6:()=>lu,ZodCUID:()=>ru,ZodCUID2:()=>nu,ZodCatch:()=>Fg,ZodCodec:()=>da,ZodCreditCard:()=>gg,
ZodCustom:()=>ma,ZodCustomStringFormat:()=>dn,ZodDate:()=>aa,ZodDefault:()=>Mg,ZodDiscriminatedUnion:()=>Rg,ZodE164:()=>pu,
ZodEmail:()=>Xc,ZodEmoji:()=>eu,ZodEnum:()=>ho,ZodExactOptional:()=>_u,ZodFile:()=>Ng,ZodFunction:()=>Qg,ZodGUID:()=>Qc,
ZodIBAN:()=>vg,ZodIPv4:()=>su,ZodIPv6:()=>cu,ZodISODate:()=>zr,ZodISODateTime:()=>Sr,ZodISODuration:()=>kr,ZodISOTime:()=>wr,
ZodInstanceOf:()=>rv,ZodIntersection:()=>Pg,ZodJWT:()=>fu,ZodKSUID:()=>au,ZodLazy:()=>Xg,ZodLiteral:()=>jg,ZodMAC:()=>hg,
ZodMap:()=>xg,ZodNaN:()=>Hg,ZodNanoID:()=>tu,ZodNever:()=>zg,ZodNonOptional:()=>bu,ZodNull:()=>bg,ZodNullable:()=>Dg,ZodNumber:()=>yo,
ZodNumberFormat:()=>mn,ZodObject:()=>sa,ZodOptional:()=>ua,ZodPipe:()=>la,ZodPrefault:()=>Ug,ZodPreprocess:()=>Bg,ZodPromise:()=>Yg,
ZodReadonly:()=>Kg,ZodRecord:()=>fo,ZodSet:()=>Og,ZodString:()=>go,ZodStringFormat:()=>De,ZodSuccess:()=>Zg,ZodSymbol:()=>yg,
ZodTemplateLiteral:()=>Wg,ZodTransform:()=>Cg,ZodTuple:()=>Eg,ZodType:()=>we,ZodULID:()=>ou,ZodURL:()=>ia,ZodUUID:()=>Zt,
ZodUndefined:()=>_g,ZodUnion:()=>ca,ZodUnknown:()=>Sg,ZodVoid:()=>wg,ZodXID:()=>iu,ZodXor:()=>Ig,_ZodString:()=>Wc,_default:()=>qg,
_function:()=>aS,any:()=>gu,array:()=>M,base64:()=>S$,base64url:()=>z$,bigint:()=>D$,boolean:()=>oe,catch:()=>Jg,check:()=>sS,
cidrv4:()=>b$,cidrv6:()=>$$,codec:()=>rS,creditCard:()=>k$,cuid:()=>m$,cuid2:()=>p$,currencyCode:()=>x$,custom:()=>cS,date:()=>Z$,
describe:()=>uS,discriminatedUnion:()=>Ir,e164:()=>w$,email:()=>Yc,emoji:()=>l$,enum:()=>he,exactOptional:()=>Ag,file:()=>Y$,
float32:()=>j$,float64:()=>N$,function:()=>aS,guid:()=>o$,hash:()=>O$,hex:()=>T$,hostname:()=>E$,httpUrl:()=>u$,iban:()=>I$,
instanceof:()=>dS,int:()=>Kc,int32:()=>C$,int64:()=>M$,intersection:()=>At,invertCodec:()=>nS,ipv4:()=>v$,ipv6:()=>_$,json:()=>pS,
jwt:()=>R$,keyof:()=>F$,ksuid:()=>g$,lazy:()=>Rr,literal:()=>q,looseObject:()=>pe,looseRecord:()=>K$,mac:()=>y$,map:()=>G$,
meta:()=>lS,nan:()=>tS,nanoid:()=>d$,nativeEnum:()=>X$,never:()=>vu,nonoptional:()=>Vg,null:()=>Ft,nullable:()=>oa,nullish:()=>Q$,
number:()=>W,object:()=>T,optional:()=>ce,partialRecord:()=>B$,pipe:()=>Gc,prefault:()=>Lg,preprocess:()=>tr,promise:()=>iS,
readonly:()=>Gg,record:()=>ne,refine:()=>ev,set:()=>W$,strictObject:()=>J$,string:()=>m,stringFormat:()=>P$,stringbool:()=>mS,
success:()=>eS,superRefine:()=>tv,symbol:()=>U$,templateLiteral:()=>oS,transform:()=>yu,tuple:()=>Tg,uint32:()=>A$,uint64:()=>q$,
ulid:()=>f$,undefined:()=>L$,union:()=>ie,unknown:()=>ue,url:()=>vo,uuid:()=>i$,uuidv4:()=>a$,uuidv6:()=>s$,uuidv7:()=>c$,
void:()=>V$,xid:()=>h$,xor:()=>H$});var Hc={};Gt(Hc,{endsWith:()=>ro,gt:()=>Lt,gte:()=>wt,includes:()=>eo,length:()=>sn,lowercase:()=>Yn,lt:()=>Ut,lte:()=>zt,
maxLength:()=>an,maxSize:()=>yr,mime:()=>oo,minLength:()=>Qt,minSize:()=>Vt,multipleOf:()=>vr,negative:()=>Mc,nonnegative:()=>Uc,
nonpositive:()=>qc,normalize:()=>io,overwrite:()=>Ct,positive:()=>Dc,properties:()=>no,property:()=>Lc,regex:()=>Xn,size:()=>on,
slugify:()=>uo,startsWith:()=>to,toLowerCase:()=>so,toUpperCase:()=>co,trim:()=>ao,uppercase:()=>Qn});var r$=new WeakSet([Object.prototype,Error.prototype]);function Bc(e,t,n){Object.defineProperty(e,t,{configurable:!0,enumerable:!1,
get(){let i=n(this);return Object.defineProperty(this,t,{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(
this,t,{value:i,configurable:!0,writable:!0})}})}var n$=(e,t)=>{rm.init(e,t),e.name="ZodError";let n=Object.getPrototypeOf(
e);r$.has(n)||(r$.add(n),Bc(n,"format",i=>r=>Ei(i,r)),Bc(n,"flatten",i=>r=>Pi(i,r)),Bc(n,"addIssue",i=>r=>{i.issues.push(
r),i.message=JSON.stringify(i.issues,Dn,2)}),Bc(n,"addIssues",i=>r=>{i.issues.push(...r),i.message=JSON.stringify(i.issues,
Dn,2)}),Object.defineProperty(n,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},mP=N("\
ZodError",n$),_t=N("ZodError",n$,void 0,{Parent:Error});var og=Vn(_t),ig=Zn(_t),na=Fn(_t),ag=Jn(_t),sg=zs(_t),cg=ws(_t),ug=ks(_t),lg=Is(_t),dg=Rs(_t),mg=Ps(_t),pg=Es(_t),fg=Ts(
_t);function fP(){Ye.localeError||Fe(cc())}function ln(){Ye.memoizer||Fe({memoizer:Bi()})}var we=N("ZodType",(e,t)=>(fP(),_e.
init(e,t),e.def=t,e.type=t.type,e),{check(...e){let t=this.def;return this.clone(F.mergeDefs(t,{checks:[...t.checks??[],
...e.map(n=>typeof n=="function"?{_zod:{check:n,def:{check:"custom"},onattach:[]}}:n)]}),{parent:!0})},with(...e){return this.
check(...e)},clone(e,t){return Ne(this,e,t)},brand(){return this},register(e,t){return e.add(this,t),this},refine(e,t){return this.
check(ev(e,t))},superRefine(e,t){return this.check(tv(e,t))},overwrite(e){return this.check(Ct(e))},optional(){return ce(
this)},exactOptional(){return Ag(this)},nullable(){return oa(this)},nullish(){return ce(oa(this))},nonoptional(e){return Vg(
this,e)},array(){return M(this)},or(e){return ie([this,e])},and(e){return At(this,e)},transform(e){return Gc(this,yu(e))},
default(e){return qg(this,e)},prefault(e){return Lg(this,e)},catch(e){return Jg(this,e)},pipe(e){return Gc(this,e)},readonly(){
return Gg(this)},describe(e){let t=this.clone();return rt.add(t,{description:e}),t},meta(...e){if(e.length===0)return rt.
get(this);let t=this.clone();return rt.add(t,e[0]),t},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.
safeParse(null).success},apply(e,...t){return t.length===0?e(this):e(this,...t)},get"~standard"(){return F.hide(this,"~s\
tandard",{...Ls(this),jsonSchema:{input:lo(this,"input"),output:lo(this,"output")}})},set"~standard"(e){F.own(this,"~sta\
ndard",e)},parse:function e(t,n){return og(this,t,n,{callee:e})},parseAsync:async function e(t,n){return await ig(this,t,
n,{callee:e})},safeParse(e,t){return na(this,e,t)},async safeParseAsync(e,t){return ag(this,e,t)},get spa(){return this?.
safeParseAsync},set spa(e){F.own(this,"spa",e)},validate(e,t){return Ti(this,e,t)},validateAsync(e,t){return xi(this,e,t)},
encode:function e(t,n){return sg(this,t,n,{callee:e})},decode:function e(t,n){return cg(this,t,n,{callee:e})},encodeAsync:async function e(t,n){
return await ug(this,t,n,{callee:e})},decodeAsync:async function e(t,n){return await lg(this,t,n,{callee:e})},safeEncode(e,t){
return dg(this,e,t)},safeDecode(e,t){return mg(this,e,t)},async safeEncodeAsync(e,t){return pg(this,e,t)},async safeDecodeAsync(e,t){
return fg(this,e,t)},toJSONSchema(e){return vh(this,{})(e)},get description(){return rt.get(this)?.description},get _def(){
return this._zod.def}}),Wc=N("_ZodString",(e,t)=>{en.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>bh(e,n,i,r)},
F.derived({format:e=>We(e).format??null,minLength:e=>We(e).minimum??null,maxLength:e=>We(e).maximum??null},{regex(...e){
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
check(ea(kr,e))}});function m(e){return jf(go,e)}var De=N("ZodStringFormat",(e,t)=>{Ce.init(e,t),Wc.init(e,t)}),Sr=N("Zo\
dISODateTime",(e,t)=>{Sp.init(e,t),De.init(e,t)}),zr=N("ZodISODate",(e,t)=>{zp.init(e,t),De.init(e,t)}),wr=N("ZodISOTime",
(e,t)=>{wp.init(e,t),De.init(e,t)}),kr=N("ZodISODuration",(e,t)=>{kp.init(e,t),De.init(e,t)}),Xc=N("ZodEmail",(e,t)=>{dp.
init(e,t),De.init(e,t)});function Yc(e){return gc(Xc,e)}var Qc=N("ZodGUID",(e,t)=>{up.init(e,t),De.init(e,t)});function o$(e){
return vc(Qc,e)}var Zt=N("ZodUUID",(e,t)=>{lp.init(e,t),De.init(e,t)});function i$(e){return yc(Zt,e)}function a$(e){return _c(
Zt,e)}function s$(e){return bc(Zt,e)}function c$(e){return $c(Zt,e)}var ia=N("ZodURL",(e,t)=>{fp.init(e,t),De.init(e,t)});
function vo(e){return Wi(ia,e)}function u$(e){return Wi(ia,{protocol:Oi,hostname:km,...F.normalizeParams(e)})}var eu=N("\
ZodEmoji",(e,t)=>{hp.init(e,t),De.init(e,t)});function l$(e){return Sc(eu,e)}var tu=N("ZodNanoID",(e,t)=>{gp.init(e,t),De.
init(e,t)});function d$(e){return zc(tu,e)}var ru=N("ZodCUID",(e,t)=>{vp.init(e,t),De.init(e,t)});function m$(e){return wc(
ru,e)}var nu=N("ZodCUID2",(e,t)=>{yp.init(e,t),De.init(e,t)});function p$(e){return kc(nu,e)}var ou=N("ZodULID",(e,t)=>{
_p.init(e,t),De.init(e,t)});function f$(e){return Ic(ou,e)}var iu=N("ZodXID",(e,t)=>{bp.init(e,t),De.init(e,t)});function h$(e){
return Rc(iu,e)}var au=N("ZodKSUID",(e,t)=>{$p.init(e,t),De.init(e,t)});function g$(e){return Pc(au,e)}var su=N("ZodIPv4",
(e,t)=>{Ip.init(e,t),De.init(e,t)});function v$(e){return Ec(su,e)}var hg=N("ZodMAC",(e,t)=>{Pp.init(e,t),De.init(e,t)});
function y$(e){return Cf(hg,e)}var cu=N("ZodIPv6",(e,t)=>{Rp.init(e,t),De.init(e,t)});function _$(e){return Tc(cu,e)}var uu=N(
"ZodCIDRv4",(e,t)=>{Ep.init(e,t),De.init(e,t)});function b$(e){return xc(uu,e)}var lu=N("ZodCIDRv6",(e,t)=>{Tp.init(e,t),
De.init(e,t)});function $$(e){return Oc(lu,e)}var du=N("ZodBase64",(e,t)=>{xp.init(e,t),De.init(e,t)});function S$(e){return jc(
du,e)}var mu=N("ZodBase64URL",(e,t)=>{Op.init(e,t),De.init(e,t)});function z$(e){return Nc(mu,e)}var pu=N("ZodE164",(e,t)=>{
jp.init(e,t),De.init(e,t)});function w$(e){return Cc(pu,e)}var gg=N("ZodCreditCard",(e,t)=>{Np.init(e,t),De.init(e,t)});
function k$(e){return Af(gg,e)}var vg=N("ZodIBAN",(e,t)=>{Cp.init(e,t),De.init(e,t)});function I$(e){return Df(vg,e)}var fu=N(
"ZodJWT",(e,t)=>{Ap.init(e,t),De.init(e,t)});function R$(e){return Ac(fu,e)}var dn=N("ZodCustomStringFormat",(e,t)=>{Dp.
init(e,t),De.init(e,t)});function P$(e,t,n={}){return cn(dn,e,t,n)}function E$(e){return cn(dn,"hostname",wm,e)}function T$(e){
return cn(dn,"hex",qm,e)}function x$(e){return cn(dn,"currency_code",Rm,e)}function O$(e,t){let n=t?.enc??"hex",i=`${e}_${n}`,
r=Et[i];if(!r)throw new Error(`Unrecognized hash format: ${i}`);return cn(dn,i,r,t)}var yo=N("ZodNumber",(e,t)=>{Xs.init(
e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>$h(e,n,i,r),e.isFinite=!0},F.derived({minValue:e=>{let{minimum:t,exclusiveMinimum:n}=We(
e);return Math.max(t??Number.NEGATIVE_INFINITY,n??Number.NEGATIVE_INFINITY)},maxValue:e=>{let{maximum:t,exclusiveMaximum:n}=We(
e);return Math.min(t??Number.POSITIVE_INFINITY,n??Number.POSITIVE_INFINITY)},isInt:e=>{let{isInt:t,multipleOf:n}=We(e);return!!t||
!!n?.some(Number.isSafeInteger)},format:e=>We(e).format??null},{gt(e,t){return this.check(Lt(e,t))},gte(e,t){return this.
check(wt(e,t))},min(e,t){return this.check(wt(e,t))},lt(e,t){return this.check(Ut(e,t))},lte(e,t){return this.check(zt(e,
t))},max(e,t){return this.check(zt(e,t))},int(e){return this.check(Kc(e))},safe(e){return this.check(Kc(e))},positive(e){
return this.check(Lt(0,e))},nonnegative(e){return this.check(wt(0,e))},negative(e){return this.check(Ut(0,e))},nonpositive(e){
return this.check(zt(0,e))},multipleOf(e,t){return this.check(vr(e,t))},step(e,t){return this.check(vr(e,t))},finite(){return this}}));
function W(e){return qf(yo,e)}var mn=N("ZodNumberFormat",(e,t)=>{Mp.init(e,t),yo.init(e,t)});function Kc(e){return Lf(mn,
e)}function j$(e){return Vf(mn,e)}function N$(e){return Zf(mn,e)}function C$(e){return Ff(mn,e)}function A$(e){return Jf(
mn,e)}var _o=N("ZodBoolean",(e,t)=>{Li.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Sh(e,n,i,r)});function oe(e){
return Hf(_o,e)}var bo=N("ZodBigInt",(e,t)=>{Ys.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>zh(e,n,i,r)},F.
derived({minValue:e=>We(e).minimum??null,maxValue:e=>We(e).maximum??null,format:e=>We(e).format??null},{gte(e,t){return this.
check(wt(e,t))},min(e,t){return this.check(wt(e,t))},gt(e,t){return this.check(Lt(e,t))},lt(e,t){return this.check(Ut(e,
t))},lte(e,t){return this.check(zt(e,t))},max(e,t){return this.check(zt(e,t))},positive(e){return this.check(Lt(BigInt(0),
e))},negative(e){return this.check(Ut(BigInt(0),e))},nonpositive(e){return this.check(zt(BigInt(0),e))},nonnegative(e){return this.
check(wt(BigInt(0),e))},multipleOf(e,t){return this.check(vr(e,t))}}));function D$(e){return Kf(bo,e)}var hu=N("ZodBigIn\
tFormat",(e,t)=>{qp.init(e,t),bo.init(e,t)});function M$(e){return Wf(hu,e)}function q$(e){return Xf(hu,e)}var yg=N("Zod\
Symbol",(e,t)=>{Up.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>wh(e,n,i,r)});function U$(e){return Yf(yg,e)}
var _g=N("ZodUndefined",(e,t)=>{Lp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Ih(e,n,i,r)});function L$(e){
return Qf(_g,e)}var bg=N("ZodNull",(e,t)=>{Vp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>kh(e,n,i,r)});function Ft(e){return eh(
bg,e)}var $g=N("ZodAny",(e,t)=>{Zp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Eh(e,n,i,r)});function gu(){return th(
$g)}var Sg=N("ZodUnknown",(e,t)=>{Fp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Th(e,n,i,r)});function ue(){
return rh(Sg)}var zg=N("ZodNever",(e,t)=>{Jp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Ph(e,n,i,r)});function vu(e){
return nh(zg,e)}var wg=N("ZodVoid",(e,t)=>{Hp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Rh(e,n,i,r)});function V$(e){
return oh(wg,e)}var aa=N("ZodDate",(e,t)=>{Bp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>xh(e,n,i,r),e.min=(n,i)=>e.check(
wt(n,i)),e.max=(n,i)=>e.check(zt(n,i))},F.derived({minDate:e=>{let{minimum:t}=We(e);return t?new Date(t):null},maxDate:e=>{
let{maximum:t}=We(e);return t?new Date(t):null}},{}));function Z$(e){return ih(aa,e)}var kg=N("ZodArray",(e,t)=>{ln(),Gp.
init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Zh(e,n,i,r),e.element=t.element},{min(e,t){return this.check(Qt(
e,t))},nonempty(e){return this.check(Qt(1,e))},max(e,t){return this.check(an(e,t))},length(e,t){return this.check(sn(e,t))},
unwrap(){return this.element}});function M(e,t){return ch(kg,e,t)}function F$(e){let t=e._zod.def.shape;return he(Object.
keys(t))}var sa=N("ZodObject",(e,t)=>{ln(),Wp.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Fh(e,n,i,r),F.installLazyProp(
e,"shape",n=>n._zod.def.shape,!1)},{keyof(){return he(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(F.
mergeDefs(this._zod.def,{catchall:e}))},passthrough(){return this.clone(F.mergeDefs(this._zod.def,{catchall:ue()}))},loose(){
return this.clone(F.mergeDefs(this._zod.def,{catchall:ue()}))},strict(){return this.clone(F.mergeDefs(this._zod.def,{catchall:vu()}))},
strip(){return this.clone(F.mergeDefs(this._zod.def,{catchall:void 0}))},extend(e){return F.extend(this,e)},safeExtend(e){
return F.safeExtend(this,e)},merge(e){return F.merge(this,e)},pick(e){return F.pick(this,e)},omit(e){return F.omit(this,
e)},partial(...e){return F.partial(ua,this,e[0])},exactPartial(...e){return F.partial(_u,this,e[0],"exactPartial")},required(...e){
return F.required(bu,this,e[0])}});function T(e,t){let n={type:"object",shape:e??{},...F.normalizeParams(t)};return new sa(
n)}function J$(e,t){return new sa({type:"object",shape:e,catchall:vu(),...F.normalizeParams(t)})}function pe(e,t){return new sa(
{type:"object",shape:e,catchall:ue(),...F.normalizeParams(t)})}var ca=N("ZodUnion",(e,t)=>{Vi.init(e,t),we.init(e,t),e._zod.
processJSONSchema=(n,i,r)=>Zc(e,n,i,r),e.options=t.options});function ie(e,t){return new ca({type:"union",options:e,...F.
normalizeParams(t)})}var Ig=N("ZodXor",(e,t)=>{ca.init(e,t),Xp.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Zc(e,n,i,r),e.
options=t.options});function H$(e,t){return new Ig({type:"union",options:e,inclusive:!1,...F.normalizeParams(t)})}var Rg=N(
"ZodDiscriminatedUnion",(e,t)=>{ca.init(e,t),Qp.init(e,t)});function Ir(e,t,n){return new Rg({type:"union",options:t,discriminator:e,
...F.normalizeParams(n)})}var Pg=N("ZodIntersection",(e,t)=>{ef.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Jh(
e,n,i,r)});function At(e,t){return new Pg({type:"intersection",left:e,right:t})}var Eg=N("ZodTuple",(e,t)=>{ln(),Qs.init(
e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Hh(e,n,i,r)},{rest(e){return this.clone({...this._zod.def,rest:e})},
partial(){let e=this._zod.def;if(e.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing\
 refinements");return this.clone({...e,items:e.items.map(t=>new ua({type:"optional",innerType:t}))})}});function Tg(e,t,n){
let i=t instanceof _e,r=i?n:t,o=i?t:null;return new Eg({type:"tuple",items:e,rest:o,...F.normalizeParams(r)})}var fo=N("\
ZodRecord",(e,t)=>{ln(),tf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Bh(e,n,i,r),e.keyType=t.keyType,e.valueType=
t.valueType});function ne(e,t,n){return!t||!t._zod?new fo({type:"record",keyType:m(),valueType:e,...F.normalizeParams(t)}):
new fo({type:"record",keyType:e,valueType:t,...F.normalizeParams(n)})}function B$(e,t,n){return new fo({type:"record",keyType:e,
valueType:t,...F.normalizeParams(n),partial:!0})}function K$(e,t,n){return new fo({type:"record",keyType:e,valueType:t,mode:"\
loose",...F.normalizeParams(n)})}var xg=N("ZodMap",(e,t)=>{ln(),rf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Lh(
e,n,i,r),e.keyType=t.keyType,e.valueType=t.valueType,e.min=(...n)=>e.check(Vt(...n)),e.nonempty=n=>e.check(Vt(1,n)),e.max=
(...n)=>e.check(yr(...n)),e.size=(...n)=>e.check(on(...n))});function G$(e,t,n){return new xg({type:"map",keyType:e,valueType:t,
...F.normalizeParams(n)})}var Og=N("ZodSet",(e,t)=>{ln(),nf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Vh(
e,n,i,r),e.min=(...n)=>e.check(Vt(...n)),e.nonempty=n=>e.check(Vt(1,n)),e.max=(...n)=>e.check(yr(...n)),e.size=(...n)=>e.
check(on(...n))});function W$(e,t){return new Og({type:"set",valueType:e,...F.normalizeParams(t)})}var ho=N("ZodEnum",(e,t)=>{
of.init(e,t),we.init(e,t),e._zod.processJSONSchema=(i,r,o)=>Oh(e,i,r,o),e.enum=t.entries,e.options=[...e._zod.values];let n=new Set(
Object.keys(t.entries));e.extract=(i,r)=>{let o={};for(let a of i)if(n.has(a))o[a]=t.entries[a];else throw new Error(`Ke\
y ${a} not found in enum`);return new ho({...t,checks:[],...F.normalizeParams(r),entries:o})},e.exclude=(i,r)=>{let o={...t.
entries};for(let a of i)if(n.has(a))delete o[a];else throw new Error(`Key ${a} not found in enum`);return new ho({...t,checks:[],
...F.normalizeParams(r),entries:o})}});function he(e,t){let n=Array.isArray(e)?Object.fromEntries(e.map(i=>[i,i])):e;return new ho(
{type:"enum",entries:n,...F.normalizeParams(t)})}function X$(e,t){return new ho({type:"enum",entries:e,...F.normalizeParams(t)})}var jg=N("ZodLiteral",(e,t)=>{af.init(e,
t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>jh(e,n,i,r),e.values=new Set(t.values),Object.defineProperty(e,"value",
{get(){if(t.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
return t.values[0]}})});function q(e,t){return new jg({type:"literal",values:Array.isArray(e)?e:[e],...F.normalizeParams(
t)})}var Ng=N("ZodFile",(e,t)=>{sf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Ah(e,n,i,r),e.min=(n,i)=>e.check(
Vt(n,i)),e.max=(n,i)=>e.check(yr(n,i)),e.mime=(n,i)=>e.check(oo(Array.isArray(n)?n:[n],i))});function Y$(e){return uh(Ng,
e)}var Cg=N("ZodTransform",(e,t)=>{ln(),cf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Uh(e,n,i,r),e._zod.parse=
(n,i)=>{if(i.direction==="backward")throw new hr(e.constructor.name);n.addIssue=o=>{if(typeof o=="string")n.issues.push(
F.issue(o,n.value,t));else{let a=o;a.fatal&&(a.continue=!1),a.code??(a.code="custom"),"input"in a||(a.input=n.value),a.inst??
(a.inst=e),n.issues.push(F.issue(a))}};let r=t.transform(n.value,n);return r instanceof Promise?r.then(o=>(n.value=o,n)):
(n.value=r,n)}});function yu(e){return new Cg({type:"transform",transform:e})}var ua=N("ZodOptional",(e,t)=>{ec.init(e,t),
we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Fc(e,n,i,r),e.unwrap=()=>e._zod.def.innerType});function ce(e){return new ua(
{type:"optional",innerType:e})}var _u=N("ZodExactOptional",(e,t)=>{uf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Fc(
e,n,i,r),e.unwrap=()=>e._zod.def.innerType});function Ag(e){return new _u({type:"optional",innerType:e})}var Dg=N("ZodNu\
llable",(e,t)=>{lf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Kh(e,n,i,r),e.unwrap=()=>e._zod.def.innerType});
function oa(e){return new Dg({type:"nullable",innerType:e})}function Q$(e){return ce(oa(e))}var Mg=N("ZodDefault",(e,t)=>{
df.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Xh(e,n,i,r),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=
e.unwrap});function qg(e,t){return new Mg({type:"default",innerType:e,get defaultValue(){return typeof t=="function"?t():
F.shallowClone(t)}})}var Ug=N("ZodPrefault",(e,t)=>{mf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Yh(e,n,i,
r),e.unwrap=()=>e._zod.def.innerType});function Lg(e,t){return new Ug({type:"prefault",innerType:e,get defaultValue(){return typeof t==
"function"?t():F.shallowClone(t)}})}var bu=N("ZodNonOptional",(e,t)=>{pf.init(e,t),we.init(e,t),e._zod.processJSONSchema=
(n,i,r)=>Gh(e,n,i,r),e.unwrap=()=>e._zod.def.innerType});function Vg(e,t){return new bu({type:"nonoptional",innerType:e,
...F.normalizeParams(t)})}var Zg=N("ZodSuccess",(e,t)=>{ff.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Dh(e,
n,i,r),e.unwrap=()=>e._zod.def.innerType});function eS(e){return new Zg({type:"success",innerType:e})}var Fg=N("ZodCatch",
(e,t)=>{hf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Qh(e,n,i,r),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=
e.unwrap});function Jg(e,t){return new Fg({type:"catch",innerType:e,catchValue:typeof t=="function"?t:F.constantCatch(t)})}var Hg=N("ZodNaN",(e,t)=>{gf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Nh(e,n,i,r)});function tS(e){return sh(
Hg,e)}var la=N("ZodPipe",(e,t)=>{tc.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>eg(e,n,i,r),e.in=t.in,e.out=
t.out});function Gc(e,t){return new la({type:"pipe",in:e,out:t})}var da=N("ZodCodec",(e,t)=>{la.init(e,t),Zi.init(e,t)});
function rS(e,t,n){return new da({type:"pipe",in:e,out:t,transform:n.decode,reverseTransform:n.encode})}function nS(e){let t=e.
_zod.def;return new da({type:"pipe",in:t.out,out:t.in,transform:t.reverseTransform,reverseTransform:t.transform})}var Bg=N(
"ZodPreprocess",(e,t)=>{la.init(e,t),vf.init(e,t)}),Kg=N("ZodReadonly",(e,t)=>{yf.init(e,t),we.init(e,t),e._zod.processJSONSchema=
(n,i,r)=>tg(e,n,i,r),e.unwrap=()=>e._zod.def.innerType});function Gg(e){return new Kg({type:"readonly",innerType:e})}var Wg=N(
"ZodTemplateLiteral",(e,t)=>{_f.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Ch(e,n,i,r)});function oS(e,t){
return new Wg({type:"template_literal",parts:e,...F.normalizeParams(t)})}var Xg=N("ZodLazy",(e,t)=>{Fi.init(e,t),we.init(
e,t),e._zod.processJSONSchema=(n,i,r)=>ng(e,n,i,r),e.unwrap=()=>e._zod.def.getter()});function Rr(e){return new Xg({type:"\
lazy",getter:e})}var Yg=N("ZodPromise",(e,t)=>{$f.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>rg(e,n,i,r),e.
unwrap=()=>e._zod.def.innerType});function iS(e){return new Yg({type:"promise",innerType:e})}var Qg=N("ZodFunction",(e,t)=>{
bf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>qh(e,n,i,r)});function aS(e){return new Qg({type:"function",
input:Array.isArray(e?.input)?Tg(e?.input):e?.input??M(ue()),output:e?.output??ue()})}var ma=N("ZodCustom",(e,t)=>{Sf.init(e,t),we.init(e,t),e._zod.processJSONSchema=(n,i,r)=>Mh(e,n,i,r)});function sS(e){let t=new Me(
{check:"custom"});return t._zod.check=e,t}function cS(e,t){return lh(ma,e??(()=>!0),t)}function ev(e,t={}){return dh(ma,
e,t)}function tv(e,t){return mh(e,t)}var uS=ph,lS=fh,rv=N("ZodInstanceOf",(e,t)=>{ma.init(e,t)},{properties(e,t){return this.
check(no(e,t))}});function dS(e,t={}){let n=new rv({type:"custom",check:"custom",fn:i=>i instanceof e,abort:!0,...F.normalizeParams(
t)});return n._zod.bag.Class=e,n._zod.check=i=>{i.value instanceof e||i.issues.push({code:"invalid_type",expected:e.name,
input:i.value,inst:n,path:[...n._zod.def.path??[]]})},n}var mS=(...e)=>hh({Codec:da,Boolean:_o,String:go},...e);function pS(e){let t=Rr(()=>ie([m(e),W(),oe(),Ft(),M(t),ne(m(),t)]));
return t}function tr(e,t){return new Bg({type:"pipe",in:yu(e),out:t})}var ov={invalid_type:"invalid_type",too_big:"too_big",too_small:"too_small",invalid_format:"invalid_format",not_multiple_of:"\
not_multiple_of",unrecognized_keys:"unrecognized_keys",invalid_union:"invalid_union",invalid_key:"invalid_key",invalid_element:"\
invalid_element",invalid_value:"invalid_value",custom:"custom"};function hP(e){Fe({customError:e})}function gP(){return Fe().
customError}var nv;nv||(nv={});var Tt={};Gt(Tt,{ZodISODate:()=>zr,ZodISODateTime:()=>Sr,ZodISODuration:()=>kr,ZodISOTime:()=>wr,date:()=>yP,datetime:()=>vP,
duration:()=>bP,time:()=>_P});function vP(e){return Xi(Sr,e)}function yP(e){return Yi(zr,e)}function _P(e){return Qi(wr,e)}function bP(e){return ea(kr,
e)}var ae={...$o,...Hc,iso:Tt},$P=new Set(["$schema","$ref","$defs","definitions","$id","id","$comment","$anchor","$vocabul\
ary","$dynamicRef","$dynamicAnchor","type","enum","const","anyOf","oneOf","allOf","not","properties","required","additio\
nalProperties","patternProperties","propertyNames","minProperties","maxProperties","items","prefixItems","additionalItem\
s","minItems","maxItems","uniqueItems","contains","minContains","maxContains","minLength","maxLength","pattern","format",
"minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf","description","default","contentEncoding","conten\
tMediaType","contentSchema","unevaluatedItems","unevaluatedProperties","if","then","else","dependentSchemas","dependentR\
equired","nullable","readOnly"]);function SP(e,t){let n=e.$schema;return n==="https://json-schema.org/draft/2020-12/sche\
ma"?"draft-2020-12":n==="http://json-schema.org/draft-07/schema#"?"draft-7":n==="http://json-schema.org/draft-04/schema#"?
"draft-4":t??"draft-2020-12"}function fS(e,t){return e.map((n,i)=>i<t?n:n.optional())}function zP(e){return e.replace(/~1/g,
"/").replace(/~0/g,"~")}function wP(e,t){if(!e.startsWith("#"))throw new Error("External $ref is not supported, only loc\
al refs (#/...) are allowed");let n=e.slice(1).split("/").filter(Boolean);if(n.length===0)return t.rootSchema;let i=t.version===
"draft-2020-12"?"$defs":"definitions";if(n[0]===i){let r=n[1]===void 0?void 0:zP(n[1]);if(!r||!t.defs[r])throw new Error(
`Reference not found: ${e}`);return t.defs[r]}throw new Error(`Reference not found: ${e}`)}function kP(e,t){return ae.transform(
i=>i).check(i=>{let r=i.value;if(typeof r!="object"||r===null||Array.isArray(r))return;let o=Object.getOwnPropertyNames(
r);if(t.minProperties!==void 0&&o.length<t.minProperties&&i.issues.push({origin:"object",code:"too_small",minimum:t.minProperties,
inclusive:!0,message:`Too small: expected object to have >=${t.minProperties} properties`,input:r,inst:e,continue:!0}),t.
maxProperties!==void 0&&o.length>t.maxProperties&&i.issues.push({origin:"object",code:"too_big",maximum:t.maxProperties,
inclusive:!0,message:`Too big: expected object to have <=${t.maxProperties} properties`,input:r,inst:e,continue:!0}),t.keySchema)
for(let a of o){let s=t.keySchema.safeParse(a);s.success||i.issues.push({code:"invalid_key",origin:"record",issues:s.error.
issues,input:a,path:[a],continue:!0})}}).pipe(e)}function iv(e,t){if(e===null)return"z";let n=typeof e;if(n!=="object"){
if(n==="number"&&Number.isNaN(e))return null;let i=String(e);return`${n[0]}${i.length}:${i}`}if(t.has(e))return null;t.add(
e);try{if(Array.isArray(e)){let o=[];for(let a of e){let s=iv(a,t);if(s===null)return null;o.push(s)}return`a${o.length}\
:[${o.join(",")}]`}let i=Object.keys(e).sort(),r=[];for(let o of i){let a=iv(e[o],t);if(a===null)return null;r.push(`${o.
length}:${o}=${a}`)}return`o${r.length}:{${r.join(",")}}`}finally{t.delete(e)}}var IP=new Set(["items","prefixItems","ad\
ditionalItems","additionalProperties","contains","propertyNames","not","if","then","else","allOf","anyOf","oneOf","uneva\
luatedItems","unevaluatedProperties","contentSchema"]),RP=new Set(["properties","patternProperties","dependentSchemas","\
dependencies","$defs","definitions"]);function pa(e){return typeof e!="object"||e===null?!1:Array.isArray(e)?e.some(pa):
typeof e.$ref=="string"?!0:Object.entries(e).some(([t,n])=>IP.has(t)?pa(n):!RP.has(t)||typeof n!="object"||n===null?!1:Object.
values(n).some(pa))}function hS(e){return e===1?"element":"elements"}function PP(e,t){return ae.transform(i=>i).check(i=>{
let r=i.value;if(Array.isArray(r)){if(t.uniqueItems===!0){let o=new Map;for(let a=0;a<r.length;a++){let s=iv(r[a],new Set);
if(s===null)continue;let c=o.get(s);if(c===void 0){o.set(s,a);continue}i.issues.push({code:"custom",message:`Array items\
 must be unique: element at index ${a} duplicates the one at index ${c}`,input:r,path:[a],continue:!0})}}if(t.containsSchema){
let o=t.minContains??1,a=t.maxContains!==void 0?t.maxContains+1:Number.POSITIVE_INFINITY,s=0;for(let c of r)if(t.containsSchema.
safeParse(c).success&&++s>=a)break;s<o&&i.issues.push({code:"custom",message:`Array must contain at least ${o} matching ${hS(
o)}; found ${s}`,input:r,continue:!0}),t.maxContains!==void 0&&s>t.maxContains&&i.issues.push({code:"custom",message:`Ar\
ray must contain at most ${t.maxContains} matching ${hS(t.maxContains)}`,input:r,continue:!0})}}}).pipe(e)}function gS(e,t){
if(e!==!1)return e===void 0||e===!0?ae.any():pt(e,t)}var EP=/^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
function vS(e,t){if(e.not!==void 0){if(typeof e.not=="object"&&Object.keys(e.not).length===0)return ae.never();throw new Error(
"not is not supported in Zod (except { not: {} } for never)")}if(e.unevaluatedItems!==void 0)throw new Error("unevaluate\
dItems is not supported");if(e.unevaluatedProperties!==void 0)throw new Error("unevaluatedProperties is not supported");
if(e.if!==void 0||e.then!==void 0||e.else!==void 0)throw new Error("Conditional schemas (if/then/else) are not supported");
if(e.dependentSchemas!==void 0||e.dependentRequired!==void 0)throw new Error("dependentSchemas and dependentRequired are\
 not supported");if(e.$ref){let r=e.$ref;if(t.refs.has(r))return t.refs.get(r);if(t.processing.has(r))return ae.lazy(()=>{
if(!t.refs.has(r))throw new Error(`Circular reference not resolved: ${r}`);return t.refs.get(r)});t.processing.add(r);let o=wP(
r,t),a=pt(o,t);return t.refs.set(r,a),t.processing.delete(r),a}if(e.enum!==void 0){let r=e.enum;if(t.version==="openapi-\
3.0"&&e.nullable===!0&&r.length===1&&r[0]===null)return ae.null();if(r.length===0)return ae.never();if(r.length===1)return ae.
literal(r[0]);if(r.every(a=>typeof a=="string"))return ae.enum(r);let o=r.map(a=>ae.literal(a));return o.length<2?o[0]:ae.
union([o[0],o[1],...o.slice(2)])}if(e.const!==void 0)return ae.literal(e.const);let n=e.type;if(Array.isArray(n)){let r=n.
map(o=>{let a={...e,type:o};return vS(a,t)});return r.length===0?ae.never():r.length===1?r[0]:ae.union(r)}if(!n)return ae.
any();let i;switch(n){case"string":{let r=ae.string();if(e.format){let o=e.format;o==="email"?r=r.check(ae.email()):o===
"uri"||o==="uri-reference"?r=r.check(ae.url()):o==="uuid"||o==="guid"?r=r.check(ae.uuid()):o==="date-time"?r=r.check(ae.
iso.datetime({offset:!0})):o==="date"?r=r.check(ae.iso.date()):o==="time"?r=r.check(ae.regex(EP)):o==="duration"?r=r.check(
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
entries(o)){let h=pt(f,t);tt(r,d,a.has(d)?h:h.optional())}if(e.patternProperties){let d=e.patternProperties,f=Object.keys(
d),h=[];for(let _ of f){let b=pt(d[_],t),g=ae.string().regex(new RegExp(_));h.push(ae.looseRecord(g,b))}let v=[];if(Object.
keys(r).length>0&&v.push(ae.object(r).passthrough()),v.push(...h),v.length===0)i=ae.object({}).passthrough();else if(v.length===
1)i=v[0];else{let _=ae.intersection(v[0],v[1]);for(let b=2;b<v.length;b++)_=ae.intersection(_,v[b]);i=_}if(e.additionalProperties===
!1){let _=Object.keys(r),b=f.map(z=>new RegExp(z)),g=i;i=i.check(z=>{if(!Rt(z.value))return;let $=[];for(let P of Object.
keys(z.value))_.includes(P)||b.some(O=>O.test(P))||$.push(P);$.length&&z.issues.push({code:"unrecognized_keys",keys:$,input:z.
value,inst:g})})}}else{let d=ae.object(r);e.additionalProperties===!1?i=d.strict():s?i=d.catchall(s):i=d.passthrough()}let c=e.
propertyNames!==void 0&&e.propertyNames!==!0,u=typeof e.minProperties=="number"?e.minProperties:void 0,l=typeof e.maxProperties==
"number"?e.maxProperties:void 0;if(c||u!==void 0||l!==void 0){let d;if(c){let f=typeof e.propertyNames=="object"&&e.propertyNames.
type===void 0?{type:"string",...e.propertyNames}:e.propertyNames;d=pt(f,t)}i=kP(i,{keySchema:d,minProperties:u,maxProperties:l})}
break}case"array":{let r=e.prefixItems,o=e.items;if(r&&Array.isArray(r)){let a=typeof e.minItems=="number"?e.minItems:0,
s=r.map(d=>pt(d,t)),c=fS(s,a),u=Array.isArray(o)?void 0:gS(o,t),l=ae.tuple(c);i=u?l.rest(u):l,typeof e.minItems=="number"&&
(i=i.check(ae.minLength(e.minItems))),typeof e.maxItems=="number"&&(i=i.check(ae.maxLength(e.maxItems)))}else if(Array.isArray(
o)){let a=typeof e.minItems=="number"?e.minItems:0,s=o.map(d=>pt(d,t)),c=fS(s,a),u=gS(e.additionalItems,t),l=ae.tuple(c);
i=u?l.rest(u):l,typeof e.minItems=="number"&&(i=i.check(ae.minLength(e.minItems))),typeof e.maxItems=="number"&&(i=i.check(
ae.maxLength(e.maxItems)))}else if(o!==void 0){let a=pt(o,t),s=ae.array(a);typeof e.minItems=="number"&&(s=s.min(e.minItems)),
typeof e.maxItems=="number"&&(s=s.max(e.maxItems)),i=s}else i=ae.array(ae.any());(e.uniqueItems===!0||e.contains!==void 0)&&
(i=PP(i,{uniqueItems:e.uniqueItems===!0,containsSchema:e.contains!==void 0?pt(e.contains,t):void 0,minContains:typeof e.
minContains=="number"?e.minContains:void 0,maxContains:typeof e.maxContains=="number"?e.maxContains:void 0}));break}default:
throw new Error(`Unsupported type: ${n}`)}return i}function pt(e,t){if(typeof e=="boolean")return e?ae.any():ae.never();
let n=vS(e,t),i=e.type||e.enum!==void 0||e.const!==void 0;if(e.anyOf&&Array.isArray(e.anyOf)){let s=e.anyOf.map(u=>pt(u,
t)),c=ae.union(s);n=i?ae.intersection(n,c):c}if(e.oneOf&&Array.isArray(e.oneOf)){let s=e.oneOf.map(u=>pt(u,t)),c=ae.xor(
s);n=i?ae.intersection(n,c):c}if(e.allOf&&Array.isArray(e.allOf))if(e.allOf.length===0)n=i?n:ae.any();else{let s=i?n:pt(
e.allOf[0],t),c=i?0:1;for(let u=c;u<e.allOf.length;u++)s=ae.intersection(s,pt(e.allOf[u],t));n=s}e.nullable===!0&&t.version===
"openapi-3.0"&&(n=ae.nullable(n)),e.readOnly===!0&&(n=ae.readonly(n)),e.default!==void 0&&(n=n.default(e.default));let r={},
o=["$id","id","$comment","$anchor","$vocabulary","$dynamicRef","$dynamicAnchor"];for(let s of o)s in e&&(r[s]=e[s]);let a=[
"contentEncoding","contentMediaType","contentSchema"];for(let s of a)s in e&&(r[s]=e[s]);if(e.type==="object"&&e.$ref===
void 0){e.propertyNames!==void 0&&!pa(e.propertyNames)&&(r.propertyNames=e.propertyNames);for(let s of["minProperties","\
maxProperties"])e[s]!==void 0&&(r[s]=e[s])}if(e.type==="array"&&e.$ref===void 0){e.contains!==void 0&&!pa(e.contains)&&(r.
contains=e.contains);for(let s of["uniqueItems","minContains","maxContains"])e[s]!==void 0&&(r[s]=e[s])}for(let s of Object.
keys(e))$P.has(s)||tt(r,s,e[s]);return Object.keys(r).length>0&&t.registry.add(n,r),e.description&&(n=n.describe(e.description)),
n}function yS(e,t){if(typeof e=="boolean")return e?ae.any():ae.never();let n;try{n=JSON.parse(JSON.stringify(e))}catch{throw new Error(
"fromJSONSchema input is not valid JSON (possibly cyclic); use $defs/$ref for recursive schemas")}let i=SP(n,t?.defaultTarget),
r=n.$defs||n.definitions||{},o={version:i,defs:r,refs:new Map,processing:new Set,rootSchema:n,registry:t?.registry??rt};
return pt(n,o)}var _S=Symbol("z.visit/resolving");function fa(e,t){let n=typeof t=="function"?t:(a,s)=>{let c=t[a._zod.def.type];return c?
c(a,s):a},i=new Map;function r(a){let s=i.get(a);if(s===_S)return new Fi({type:"lazy",getter:()=>i.get(a)});if(s!==void 0)
return s;i.set(a,_S);let c=o(a),u=n(c,c!==a);return i.set(a,u),u}function o(a){let s=a._zod.def,c=s.type;switch(c){case"\
object":{let u=s.shape,l=Object.keys(u),d=!1,f={};for(let v of l){let _=r(u[v]);_!==u[v]&&(d=!0),f[v]=_}let h=s.catchall;
return s.catchall&&(h=r(s.catchall),h!==s.catchall&&(d=!0)),d?Ne(a,{...s,shape:f,catchall:h}):a}case"array":{let u=r(s.element);
return u===s.element?a:Ne(a,{...s,element:u})}case"tuple":{let u=s.items,l=!1,d=[];for(let h of u){let v=r(h);v!==h&&(l=
!0),d.push(v)}let f=s.rest;return s.rest&&(f=r(s.rest),f!==s.rest&&(l=!0)),l?Ne(a,{...s,items:d,rest:f}):a}case"record":case"\
map":{let u=r(s.keyType),l=r(s.valueType);return u===s.keyType&&l===s.valueType?a:Ne(a,{...s,keyType:u,valueType:l})}case"\
set":{let u=r(s.valueType);return u===s.valueType?a:Ne(a,{...s,valueType:u})}case"union":{let u=s.options,l=!1,d=[];for(let f of u){
let h=r(f);h!==f&&(l=!0),d.push(h)}return l?Ne(a,{...s,options:d}):a}case"intersection":{let u=r(s.left),l=r(s.right);return u===
s.left&&l===s.right?a:Ne(a,{...s,left:u,right:l})}case"optional":case"nullable":case"default":case"prefault":case"catch":case"\
readonly":case"nonoptional":case"promise":case"success":{let u=r(s.innerType);return u===s.innerType?a:Ne(a,{...s,innerType:u})}case"\
pipe":{let u=r(s.in),l=r(s.out);return u===s.in&&l===s.out?a:Ne(a,{...s,in:u,out:l})}case"function":{let u=r(s.input),l=r(
s.output);return u===s.input&&l===s.output?a:Ne(a,{...s,input:u,output:l})}case"lazy":{let u=s.getter,{_cachedInner:l,...d}=s;
return Ne(a,{...d,getter:()=>r(u())})}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigi\
nt":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enu\
m":case"literal":case"file":case"transform":case"custom":return a;default:return a}}return r(e)}function bS(e){return fa(e,{object:t=>t.partial(),union:t=>{let n=t._zod.def;return n.discriminator===void 0?t:ie(n.options)}})}function TP(e,t){if(!t?.length)return e;let n=e._zod.def;return Ne(e,jt(n,{checks:[...n.checks??[],...t]}),{parent:!0})}
function $S(e){return TP(e.out,e.checks)}function xP(e){return e.in._zod.traits.has("$ZodTransform")?$S(e):e.in}function SS(e){
return fa(e,{pipe:t=>xP(t._zod.def),default:(t,n)=>n?ce(t._zod.def.innerType):t,catch:(t,n)=>n?t._zod.def.innerType:t})}
function zS(e){return fa(e,{pipe:t=>$S(t._zod.def),prefault:(t,n)=>n?t._zod.def.innerType:t})}var ha={};Gt(ha,{bigint:()=>CP,boolean:()=>NP,date:()=>AP,number:()=>jP,string:()=>OP});function OP(e){return Nf(go,e)}function jP(e){return Uf(yo,e)}function NP(e){return Bf(_o,e)}function CP(e){return Gf(bo,
e)}function AP(e){return ah(aa,e)}var fn="2025-11-25";var $u=[fn,"2025-06-18","2025-03-26","2024-11-05","2024-10-07"],Su="io.modelcontextprotocol/related-task",nr="io.modelco\
ntextprotocol/protocolVersion",So="io.modelcontextprotocol/clientInfo",Jt="io.modelcontextprotocol/serverInfo",or="io.mo\
delcontextprotocol/clientCapabilities",hn="io.modelcontextprotocol/subscriptionId",Er="io.modelcontextprotocol/logLevel";var gn="2.0";var Pr=Rr(()=>ie([m(),W(),oe(),Ft(),ne(m(),Pr),M(Pr)])),Je=ne(m(),Pr),av=M(Pr),ga=ie([m(),W().int()]),va=m(),zu=T({ttl:W().
optional()}),wu=T({taskId:m()}),ya=pe({progressToken:ga.optional(),[Su]:wu.optional()}),Qe=T({_meta:ya.optional()}),vn=Qe.
extend({task:zu.optional()}),He=T({method:m(),params:Qe.loose().optional()}),at=T({_meta:ya.optional()}),st=T({method:m(),
params:at.loose().optional()}),_a=pe({get[Jt](){return ko.optional().catch(void 0)}}),Be=pe({_meta:_a.optional()}),Tr=ie(
[m(),W().int()]),ba=T({jsonrpc:q(gn),id:Tr,...He.shape}).strict(),$a=T({jsonrpc:q(gn),...st.shape}).strict(),zo=T({jsonrpc:q(
gn),id:Tr,result:Be}).strict(),wo=T({jsonrpc:q(gn),id:Tr.optional(),error:T({code:W().int(),message:m(),data:ue().optional()})}).
strict(),Sa=ie([ba,$a,zo,wo]),sv=ie([zo,wo]),za=Be.strict(),ku=at.extend({requestId:Tr.optional(),reason:m().optional()}),
wa=st.extend({method:q("notifications/cancelled"),params:ku}),Iu=T({src:m(),mimeType:m().optional(),sizes:M(m()).optional(),
theme:he(["light","dark"]).optional()}),xr=T({icons:M(Iu).optional()}),rr=T({name:m(),title:m().optional()}),ko=rr.extend(
{...rr.shape,...xr.shape,version:m(),websiteUrl:m().optional(),description:m().optional()}),DP=At(T({applyDefaults:oe().
optional()}),Je),MP=tr(e=>e&&typeof e=="object"&&!Array.isArray(e)&&Object.keys(e).length===0?{form:{}}:e,At(T({form:DP.
optional(),url:Je.optional()}),Je.optional())),Ru=pe({list:Je.optional(),cancel:Je.optional(),requests:pe({sampling:pe({
createMessage:Je.optional()}).optional(),elicitation:pe({create:Je.optional()}).optional()}).optional()}),Pu=pe({list:Je.
optional(),cancel:Je.optional(),requests:pe({tools:pe({call:Je.optional()}).optional()}).optional()}),Eu=T({experimental:ne(
m(),Je).optional(),sampling:T({context:Je.optional(),tools:Je.optional()}).optional(),elicitation:MP.optional(),roots:T(
{listChanged:oe().optional()}).optional(),tasks:Ru.optional(),extensions:ne(m(),Je).optional()}),Tu=Qe.extend({protocolVersion:m(),
capabilities:Eu,clientInfo:ko}),xu=He.extend({method:q("initialize"),params:Tu}),ka=T({experimental:ne(m(),Je).optional(),
logging:Je.optional(),completions:Je.optional(),prompts:T({listChanged:oe().optional()}).optional(),resources:T({subscribe:oe().
optional(),listChanged:oe().optional()}).optional(),tools:T({listChanged:oe().optional()}).optional(),tasks:Pu.optional(),
extensions:ne(m(),Je).optional()}),Ou=Be.extend({protocolVersion:m(),capabilities:ka,serverInfo:ko,instructions:m().optional()}),
ju=st.extend({method:q("notifications/initialized"),params:at.optional()}),Nu=He.extend({method:q("server/discover"),params:Qe.
optional()}),Cu=Be.extend({supportedVersions:M(m()),capabilities:ka,instructions:m().optional()}),Ia=He.extend({method:q(
"ping"),params:Qe.optional()}),Au=T({progress:W(),total:ce(W()),message:ce(m())}),Du=T({...at.shape,...Au.shape,progressToken:ga}),
Ra=st.extend({method:q("notifications/progress"),params:Du}),Mu=Qe.extend({cursor:va.optional()}),Or=He.extend({params:Mu.
optional()}),jr=Be.extend({nextCursor:va.optional()}),Pa=T({uri:m(),mimeType:ce(m()),_meta:ne(m(),ue()).optional()}),Ea=Pa.
extend({text:m()}),cv=m().refine(e=>{try{return atob(e),!0}catch{return!1}},{message:"Invalid Base64 string"}),Ta=Pa.extend(
{blob:cv}),Nr=he(["user","assistant"]),ir=T({audience:M(Nr).optional(),priority:W().min(0).max(1).optional(),lastModified:Tt.
datetime({offset:!0}).optional()}),xa=T({...rr.shape,...xr.shape,uri:m(),description:ce(m()),mimeType:ce(m()),size:ce(W()),
annotations:ir.optional(),_meta:ce(pe({}))}),qu=T({...rr.shape,...xr.shape,uriTemplate:m(),description:ce(m()),mimeType:ce(
m()),annotations:ir.optional(),_meta:ce(pe({}))}),Uu=Or.extend({method:q("resources/list")}),Lu=jr.extend({resources:M(xa)}),
Vu=Or.extend({method:q("resources/templates/list")}),Zu=jr.extend({resourceTemplates:M(qu)}),Io=Qe.extend({uri:m()}),Fu=Io,
Ju=He.extend({method:q("resources/read"),params:Fu}),Hu=Be.extend({contents:M(ie([Ea,Ta]))}),Bu=st.extend({method:q("not\
ifications/resources/list_changed"),params:at.optional()}),Ku=Io,Gu=He.extend({method:q("resources/subscribe"),params:Ku}),
Wu=Io,Xu=He.extend({method:q("resources/unsubscribe"),params:Wu}),Oa=T({toolsListChanged:oe().optional(),promptsListChanged:oe().
optional(),resourcesListChanged:oe().optional(),resourceSubscriptions:M(m()).optional()}),Yu=Qe.extend({notifications:Oa}),
Qu=He.extend({method:q("subscriptions/listen"),params:Yu}),el=at.extend({notifications:Oa}),tl=st.extend({method:q("noti\
fications/subscriptions/acknowledged"),params:el}),rl=_a.extend({[hn]:Tr}),nl=Be.extend({_meta:rl}),ol=at.extend({uri:m()}),
il=st.extend({method:q("notifications/resources/updated"),params:ol}),al=T({name:m(),description:ce(m()),required:ce(oe())}),
sl=T({...rr.shape,...xr.shape,description:ce(m()),arguments:ce(M(al)),_meta:ce(pe({}))}),cl=Or.extend({method:q("prompts\
/list")}),ul=jr.extend({prompts:M(sl)}),ll=Qe.extend({name:m(),arguments:ne(m(),m()).optional()}),dl=He.extend({method:q(
"prompts/get"),params:ll}),Ro=T({type:q("text"),text:m(),annotations:ir.optional(),_meta:ne(m(),ue()).optional()}),Po=T(
{type:q("image"),data:cv,mimeType:m(),annotations:ir.optional(),_meta:ne(m(),ue()).optional()}),Eo=T({type:q("audio"),data:cv,
mimeType:m(),annotations:ir.optional(),_meta:ne(m(),ue()).optional()}),ml=T({type:q("tool_use"),name:m(),id:m(),input:ne(
m(),ue()),_meta:ne(m(),ue()).optional()}),pl=T({type:q("resource"),resource:ie([Ea,Ta]),annotations:ir.optional(),_meta:ne(
m(),ue()).optional()}),fl=xa.extend({type:q("resource_link")}),To=ie([Ro,Po,Eo,fl,pl]),hl=T({role:Nr,content:To}),gl=Be.
extend({description:m().optional(),messages:M(hl)}),vl=st.extend({method:q("notifications/prompts/list_changed"),params:at.
optional()}),yl=T({title:m().optional(),readOnlyHint:oe().optional(),destructiveHint:oe().optional(),idempotentHint:oe().
optional(),openWorldHint:oe().optional()}),_l=T({taskSupport:he(["required","optional","forbidden"]).optional()}),ja=T({
...rr.shape,...xr.shape,description:m().optional(),inputSchema:T({type:q("object"),properties:ne(m(),Pr).optional(),required:M(
m()).optional()}).catchall(ue()),outputSchema:pe({$schema:m().optional()}).optional(),annotations:yl.optional(),execution:_l.
optional(),_meta:ne(m(),ue()).optional()}),bl=Or.extend({method:q("tools/list")}),$l=jr.extend({tools:M(ja)}),Na=Be.extend(
{content:M(To).default([]),structuredContent:ue().optional(),isError:oe().optional()}),uv=Na.or(Be.extend({toolResult:ue()})),
Sl=vn.extend({name:m(),arguments:ne(m(),ue()).optional()}),zl=He.extend({method:q("tools/call"),params:Sl}),wl=st.extend(
{method:q("notifications/tools/list_changed"),params:at.optional()}),lv=T({autoRefresh:oe().default(!0),debounceMs:W().int().
nonnegative().default(300)}),Cr=he(["debug","info","notice","warning","error","critical","alert","emergency"]),kl=Qe.extend(
{level:Cr}),Il=He.extend({method:q("logging/setLevel"),params:kl}),Rl=at.extend({level:Cr,logger:m().optional(),data:ue()}),
Pl=st.extend({method:q("notifications/message"),params:Rl}),El=T({name:m().optional()}),Tl=T({hints:M(El).optional(),costPriority:W().
min(0).max(1).optional(),speedPriority:W().min(0).max(1).optional(),intelligencePriority:W().min(0).max(1).optional()}),
xl=T({mode:he(["auto","required","none"]).optional()}),Ol=T({type:q("tool_result"),toolUseId:m().describe("The unique id\
entifier for the corresponding tool call."),content:M(To),structuredContent:ue().optional(),isError:oe().optional(),_meta:ne(
m(),ue()).optional()}),jl=Ir("type",[Ro,Po,Eo]),pn=Ir("type",[Ro,Po,Eo,ml,Ol]),Nl=T({role:Nr,content:ie([pn,M(pn)]),_meta:ne(
m(),ue()).optional()}),Cl=vn.extend({messages:M(Nl),modelPreferences:Tl.optional(),systemPrompt:m().optional(),includeContext:he(
["none","thisServer","allServers"]).optional(),temperature:W().optional(),maxTokens:W().int(),stopSequences:M(m()).optional(),
metadata:Je.optional(),tools:M(ja).optional(),toolChoice:xl.optional()}),Al=He.extend({method:q("sampling/createMessage"),
params:Cl}),Dl=Be.extend({model:m(),stopReason:ce(he(["endTurn","stopSequence","maxTokens"]).or(m())),role:Nr,content:jl}),
Ml=Be.extend({model:m(),stopReason:ce(he(["endTurn","stopSequence","maxTokens","toolUse"]).or(m())),role:Nr,content:ie([
pn,M(pn)])}),Ca=T({type:q("boolean"),title:m().optional(),description:m().optional(),default:oe().optional()}),xo=T({type:q(
"string"),title:m().optional(),description:m().optional(),minLength:W().optional(),maxLength:W().optional(),format:he(["\
email","uri","date","date-time"]).optional(),default:m().optional()}),Oo=T({type:he(["number","integer"]),title:m().optional(),
description:m().optional(),minimum:W().optional(),maximum:W().optional(),default:W().optional()}),Aa=T({type:q("string"),
title:m().optional(),description:m().optional(),enum:M(m()),default:m().optional()}),Da=T({type:q("string"),title:m().optional(),
description:m().optional(),oneOf:M(T({const:m(),title:m()})),default:m().optional()}),Ma=T({type:q("string"),title:m().optional(),
description:m().optional(),enum:M(m()),enumNames:M(m()).optional(),default:m().optional()}),ql=ie([Aa,Da]),qa=T({type:q(
"array"),title:m().optional(),description:m().optional(),minItems:W().optional(),maxItems:W().optional(),items:T({type:q(
"string"),enum:M(m())}),default:M(m()).optional()}),Ua=T({type:q("array"),title:m().optional(),description:m().optional(),
minItems:W().optional(),maxItems:W().optional(),items:T({anyOf:M(T({const:m(),title:m()}))}),default:M(m()).optional()}),
Ul=ie([qa,Ua]),Ll=ie([Ma,ql,Ul]),La=ie([Ll,Ca,xo,Oo]),jo=vn.extend({mode:q("form").optional(),message:m(),requestedSchema:T(
{type:q("object"),properties:ne(m(),La),required:M(m()).optional()}).catchall(ue())}),Vl=vn.extend({mode:q("url"),message:m(),
elicitationId:m(),url:m().url()}),Zl=ie([jo,Vl]),Fl=He.extend({method:q("elicitation/create"),params:Zl}),Jl=at.extend({
elicitationId:m()}),Hl=st.extend({method:q("notifications/elicitation/complete"),params:Jl}),Bl=Be.extend({action:he(["a\
ccept","decline","cancel"]),content:tr(e=>e===null?void 0:e,ne(m(),ie([m(),W(),oe(),M(m())])).optional())}),Kl=T({type:q(
"ref/resource"),uri:m()}),Gl=T({type:q("ref/prompt"),name:m()}),Wl=Qe.extend({ref:ie([Gl,Kl]),argument:T({name:m(),value:m()}),
context:T({arguments:ne(m(),m()).optional()}).optional()}),Xl=He.extend({method:q("completion/complete"),params:Wl}),Yl=Be.
extend({completion:pe({values:M(m()).max(100),total:ce(W().int()),hasMore:ce(oe())})}),Ql=T({uri:m().startsWith("file://"),
name:m().optional(),_meta:ne(m(),ue()).optional()}),ed=He.extend({method:q("roots/list"),params:Qe.optional()}),td=Be.extend(
{roots:M(Ql)}),rd=st.extend({method:q("notifications/roots/list_changed"),params:at.optional()}),dv=pe({ttl:W().optional(),
pollInterval:W().optional()}),nd=he(["working","input_required","completed","failed","cancelled"]),Ar=T({taskId:m(),status:nd,
ttl:ie([W(),Ft()]),createdAt:m(),lastUpdatedAt:m(),pollInterval:ce(W()),statusMessage:ce(m())}),mv=Be.extend({task:Ar}),
od=at.merge(Ar),pv=st.extend({method:q("notifications/tasks/status"),params:od}),fv=He.extend({method:q("tasks/get"),params:Qe.
extend({taskId:m()})}),hv=Be.merge(Ar),gv=He.extend({method:q("tasks/result"),params:Qe.extend({taskId:m()})}),vv=Be.loose(),
yv=Or.extend({method:q("tasks/list")}),_v=jr.extend({tasks:M(Ar)}),bv=He.extend({method:q("tasks/cancel"),params:Qe.extend(
{taskId:m()})}),$v=Be.merge(Ar),Sv=ie([Ia,xu,Nu,Xl,Il,dl,cl,Uu,Vu,Ju,Gu,Xu,Qu,zl,bl]),zv=ie([wa,Ra,ju,rd]),wv=ie([za,Dl,
Ml,Bl,td]),kv=ie([Ia,Al,Fl,ed]),Iv=ie([wa,Ra,Pl,il,Bu,wl,vl,tl,Hl]),Rv=ie([za,Ou,Cu,Yl,gl,ul,Lu,Zu,Hu,Na,$l,nl]);var et=vo().superRefine((e,t)=>{if(!URL.canParse(e))return t.addIssue({code:ov.custom,message:"URL must be parseable",fatal:!0}),
Ri}).refine(e=>{let t=new URL(e);return t.protocol!=="javascript:"&&t.protocol!=="data:"&&t.protocol!=="vbscript:"},{message:"\
URL cannot use javascript:, data:, or vbscript: scheme"}),Ev=pe({resource:m().url(),authorization_servers:M(et).optional(),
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
optional().catch(void 0)}),Tv=T({...ad.shape,...id.pick({code_challenge_methods_supported:!0}).shape}),xv=T({access_token:m(),
id_token:m().optional(),token_type:m(),expires_in:ha.number().optional(),scope:m().optional(),refresh_token:m().optional(),
issuer:m().optional().catch(void 0)}).strip(),Ov=T({issued_token_type:q("urn:ietf:params:oauth:token-type:id-jag"),access_token:m(),
token_type:m().optional(),expires_in:W().optional(),scope:m().optional()}).strip(),jv=T({error:m(),error_description:m().
optional(),error_uri:m().optional()}),Pv=et.optional().or(q("").transform(()=>{})),sd=T({redirect_uris:M(et),token_endpoint_auth_method:m().
optional(),grant_types:M(m()).optional(),response_types:M(m()).optional(),application_type:m().optional(),client_name:m().
optional(),client_uri:et.optional(),logo_uri:Pv,scope:m().optional(),contacts:M(m()).optional(),tos_uri:Pv,policy_uri:m().
optional(),jwks_uri:et.optional(),jwks:gu().optional(),software_id:m().optional(),software_version:m().optional(),software_statement:m().
optional()}).strip(),cd=T({client_id:m(),client_secret:m().optional(),client_id_issued_at:W().optional(),client_secret_expires_at:W().
optional(),issuer:m().optional().catch(void 0)}).strip(),Nv=sd.merge(cd),Cv=T({error:m(),error_description:m().optional()}).
strip(),Av=T({token:m(),token_type_hint:m().optional()}).strip();var Uv=Symbol.for("mcp.sdk.errorBrands");function Fv(e,t){let n=new Set,i=t;for(;typeof i=="function";){let r=i.mcpBrand;
Object.prototype.hasOwnProperty.call(i,"mcpBrand")&&typeof r=="string"&&n.add(r),i=Object.getPrototypeOf(i)}n.size!==0&&
Object.defineProperty(e,Uv,{value:n,enumerable:!1,configurable:!0})}function Co(e,t){try{if(typeof t=="object"&&t!==null&&
Object.prototype.hasOwnProperty.call(e,"mcpBrand")&&typeof e.mcpBrand=="string"&&Object.prototype.hasOwnProperty.call(t,
Uv)){let n=t[Uv];if(n&&typeof n.has=="function"&&n.has(e.mcpBrand))return!0}}catch{}return Function.prototype[Symbol.hasInstance].
call(e,t)}var BS=class KS extends Error{static{Object.defineProperty(this,"mcpBrand",{value:"mcp.OAuthError"})}static[Symbol.hasInstance](t){
return Co(this,t)}static isInstance(t){if(typeof this!="function")throw new TypeError("isInstance must be called on the \
class (e.g. `SdkError.isInstance(value)`); for callbacks use `v => SdkError.isInstance(v)`");return Co(this,t)}constructor(t,n,i){
super(n),this.code=t,this.errorUri=i,this.name="OAuthError",Fv(this,new.target)}toResponseObject(){let t={error:this.code,
error_description:this.message};return this.errorUri&&(t.error_uri=this.errorUri),t}static fromResponse(t){return new KS(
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
(v)`");return Co(this,e)}constructor(e,t,n,i){super(t,i),this.code=e,this.data=n,this.name="SdkError",Fv(this,new.target)}},
qP=class extends ye{static{Object.defineProperty(this,"mcpBrand",{value:"mcp.SdkHttpError"})}constructor(e,t,n,i){super(
e,t,n,i),this.name="SdkHttpError"}get status(){return this.data.status}get statusText(){return this.data.statusText}};function NS(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function UP(e,t,n){return e==="elicitation"&&t==="\
form"&&n.form===void 0&&n.url===void 0}function GS(e){switch(e.method){case"elicitation/create":return e.params?.mode===
"url"?{elicitation:{url:{}}}:{elicitation:{form:{}}};case"sampling/createMessage":{let t=e.params;return t!==void 0&&(t.
tools!==void 0||t.toolChoice!==void 0)?{sampling:{tools:{}}}:{sampling:{}}}case"roots/list":return{roots:{}};default:return}}
function gd(e,t){let n={};for(let[i,r]of Object.entries(e)){if(r===void 0)continue;let o=t===void 0?void 0:t[i];if(o===void 0){
n[i]=r;continue}if(NS(r)&&NS(o)){let a={};for(let[s,c]of Object.entries(r))c!==void 0&&o[s]===void 0&&!UP(i,s,o)&&(a[s]=
c);Object.keys(a).length>0&&(n[i]=a)}}return Object.keys(n).length>0?n:void 0}var WS="2026-07-28",Ht=[WS];function Do(e){
return e>=WS}function XS(e){return e.filter(t=>!Do(t))}function vd(e){return e.filter(t=>Do(t))}function YS(e){let t=e.structuredContent;
return t===void 0||!(typeof t!="object"||t===null||Array.isArray(t))||(e.content?.some(n=>n.type==="text")??!1)?e:{...e,
content:[...e.content??[],{type:"text",text:JSON.stringify(t)}]}}var QS=["task","inputRequests","requestState"];function Jv(e){
return e===null||typeof e!="object"||Array.isArray(e)||e.content!==void 0||QS.some(t=>t in e)?e:{...e,content:[]}}function LP(){
let e=Rr(()=>ie([m(),W(),oe(),Ft(),ne(m(),e),M(e)])),t=ne(m(),e),n=ie([m(),W().int()]),i=m(),r=T({ttl:W().optional()}),o=T(
{taskId:m()}),a=pe({progressToken:n.optional(),"io.modelcontextprotocol/related-task":o.optional()}),s=T({_meta:a.optional()}),
c=s.extend({task:r.optional()}),u=T({method:m(),params:s.loose().optional()}),l=T({_meta:a.optional()}),d=T({method:m(),
params:l.loose().optional()}),f=pe({_meta:a.optional()}),h=ie([m(),W().int()]),v=f.strict(),_=l.extend({requestId:h.optional(),
reason:m().optional()}),b=d.extend({method:q("notifications/cancelled"),params:_}),g=T({src:m(),mimeType:m().optional(),
sizes:M(m()).optional(),theme:he(["light","dark"]).optional()}),z=T({icons:M(g).optional()}),$=T({name:m(),title:m().optional()}),
P=$.extend({...$.shape,...z.shape,version:m(),websiteUrl:m().optional(),description:m().optional()}),O=At(T({applyDefaults:oe().
optional()}),t),I=tr(ot=>ot&&typeof ot=="object"&&!Array.isArray(ot)&&Object.keys(ot).length===0?{form:{}}:ot,At(T({form:O.
optional(),url:t.optional()}),t.optional())),S=pe({list:t.optional(),cancel:t.optional(),requests:pe({sampling:pe({createMessage:t.
optional()}).optional(),elicitation:pe({create:t.optional()}).optional()}).optional()}),R=pe({list:t.optional(),cancel:t.
optional(),requests:pe({tools:pe({call:t.optional()}).optional()}).optional()}),C=T({experimental:ne(m(),t).optional(),sampling:T(
{context:t.optional(),tools:t.optional()}).optional(),elicitation:I.optional(),roots:T({listChanged:oe().optional()}).optional(),
tasks:S.optional(),extensions:ne(m(),t).optional()}),V=s.extend({protocolVersion:m(),capabilities:C,clientInfo:P}),D=u.extend(
{method:q("initialize"),params:V}),Z=T({experimental:ne(m(),t).optional(),logging:t.optional(),completions:t.optional(),
prompts:T({listChanged:oe().optional()}).optional(),resources:T({subscribe:oe().optional(),listChanged:oe().optional()}).
optional(),tools:T({listChanged:oe().optional()}).optional(),tasks:R.optional(),extensions:ne(m(),t).optional()}),ee=f.extend(
{protocolVersion:m(),capabilities:Z,serverInfo:P,instructions:m().optional()}),re=d.extend({method:q("notifications/init\
ialized"),params:l.optional()}),ge=u.extend({method:q("ping"),params:s.optional()}),Te=T({progress:W(),total:ce(W()),message:ce(
m())}),Ie=T({...l.shape,...Te.shape,progressToken:n}),xe=d.extend({method:q("notifications/progress"),params:Ie}),Se=s.extend(
{cursor:i.optional()}),j=u.extend({params:Se.optional()}),U=f.extend({nextCursor:i.optional()}),w=T({uri:m(),mimeType:ce(
m()),_meta:ne(m(),ue()).optional()}),p=w.extend({text:m()}),y=m().refine(ot=>{try{return atob(ot),!0}catch{return!1}},{message:"\
Invalid Base64 string"}),k=w.extend({blob:y}),x=he(["user","assistant"]),H=T({audience:M(x).optional(),priority:W().min(
0).max(1).optional(),lastModified:Tt.datetime({offset:!0}).optional()}),Y=T({...$.shape,...z.shape,uri:m(),description:ce(
m()),mimeType:ce(m()),size:ce(W()),annotations:H.optional(),_meta:ce(pe({}))}),Q=T({...$.shape,...z.shape,uriTemplate:m(),
description:ce(m()),mimeType:ce(m()),annotations:H.optional(),_meta:ce(pe({}))}),be=j.extend({method:q("resources/list")}),
Oe=U.extend({resources:M(Y)}),E=j.extend({method:q("resources/templates/list")}),L=U.extend({resourceTemplates:M(Q)}),K=s.
extend({uri:m()}),se=K,le=u.extend({method:q("resources/read"),params:se}),me=f.extend({contents:M(ie([p,k]))}),Pe=d.extend(
{method:q("notifications/resources/list_changed"),params:l.optional()}),Le=K,je=u.extend({method:q("resources/subscribe"),
params:Le}),Ze=K,qe=u.extend({method:q("resources/unsubscribe"),params:Ze}),kt=l.extend({uri:m()}),Xe=d.extend({method:q(
"notifications/resources/updated"),params:kt}),Bt=T({name:m(),description:ce(m()),required:ce(oe())}),xt=T({...$.shape,...z.
shape,description:ce(m()),arguments:ce(M(Bt)),_meta:ce(pe({}))}),Kt=j.extend({method:q("prompts/list")}),cr=U.extend({prompts:M(
xt)}),ur=s.extend({name:m(),arguments:ne(m(),m()).optional()}),qr=u.extend({method:q("prompts/get"),params:ur}),Ur=T({type:q(
"text"),text:m(),annotations:H.optional(),_meta:ne(m(),ue()).optional()}),Lr=T({type:q("image"),data:y,mimeType:m(),annotations:H.
optional(),_meta:ne(m(),ue()).optional()}),Vr=T({type:q("audio"),data:y,mimeType:m(),annotations:H.optional(),_meta:ne(m(),
ue()).optional()}),Zo=T({type:q("tool_use"),name:m(),id:m(),input:ne(m(),ue()),_meta:ne(m(),ue()).optional()}),lr=T({type:q(
"resource"),resource:ie([p,k]),annotations:H.optional(),_meta:ne(m(),ue()).optional()}),Fo=Y.extend({type:q("resource_li\
nk")}),It=ie([Ur,Lr,Vr,Fo,lr]),wn=T({role:x,content:It}),kn=f.extend({description:m().optional(),messages:M(wn)}),Zr=d.extend(
{method:q("notifications/prompts/list_changed"),params:l.optional()}),Jo=T({title:m().optional(),readOnlyHint:oe().optional(),
destructiveHint:oe().optional(),idempotentHint:oe().optional(),openWorldHint:oe().optional()}),In=T({taskSupport:he(["re\
quired","optional","forbidden"]).optional()}),Fr=T({...$.shape,...z.shape,description:m().optional(),inputSchema:T({type:q(
"object"),properties:ne(m(),e).optional(),required:M(m()).optional()}).catchall(ue()),outputSchema:T({type:q("object"),properties:ne(
m(),e).optional(),required:M(m()).optional()}).catchall(ue()).optional(),annotations:Jo.optional(),execution:In.optional(),
_meta:ne(m(),ue()).optional()}),Rn=j.extend({method:q("tools/list")}),Pn=U.extend({tools:M(Fr)}),En=f.extend({content:M(
It),structuredContent:ne(m(),ue()).optional(),isError:oe().optional()}),nt=c.extend({name:m(),arguments:ne(m(),ue()).optional()}),
Ho=u.extend({method:q("tools/call"),params:nt}),Ya=d.extend({method:q("notifications/tools/list_changed"),params:l.optional()}),
Tn=he(["debug","info","notice","warning","error","critical","alert","emergency"]),Bo=s.extend({level:Tn}),Ko=u.extend({method:q(
"logging/setLevel"),params:Bo}),Go=l.extend({level:Tn,logger:m().optional(),data:ue()}),Wo=d.extend({method:q("notificat\
ions/message"),params:Go}),Xo=T({name:m().optional()}),Yo=T({hints:M(Xo).optional(),costPriority:W().min(0).max(1).optional(),
speedPriority:W().min(0).max(1).optional(),intelligencePriority:W().min(0).max(1).optional()}),Qo=T({mode:he(["auto","re\
quired","none"]).optional()}),Qa=T({type:q("tool_result"),toolUseId:m().describe("The unique identifier for the correspo\
nding tool call."),content:M(It),structuredContent:T({}).loose().optional(),isError:oe().optional(),_meta:ne(m(),ue()).optional()}),
ei=Ir("type",[Ur,Lr,Vr]),dr=Ir("type",[Ur,Lr,Vr,Zo,Qa]),ti=T({role:x,content:ie([dr,M(dr)]),_meta:ne(m(),ue()).optional()}),
ri=c.extend({messages:M(ti),modelPreferences:Yo.optional(),systemPrompt:m().optional(),includeContext:he(["none","thisSe\
rver","allServers"]).optional(),temperature:W().optional(),maxTokens:W().int(),stopSequences:M(m()).optional(),metadata:t.
optional(),tools:M(Fr).optional(),toolChoice:Qo.optional()}),ni=u.extend({method:q("sampling/createMessage"),params:ri}),
oi=f.extend({model:m(),stopReason:ce(he(["endTurn","stopSequence","maxTokens"]).or(m())),role:x,content:ei}),ii=f.extend(
{model:m(),stopReason:ce(he(["endTurn","stopSequence","maxTokens","toolUse"]).or(m())),role:x,content:ie([dr,M(dr)])}),ai=T(
{type:q("boolean"),title:m().optional(),description:m().optional(),default:oe().optional()}),si=T({type:q("string"),title:m().
optional(),description:m().optional(),minLength:W().optional(),maxLength:W().optional(),format:he(["email","uri","date",
"date-time"]).optional(),default:m().optional()}),ci=T({type:he(["number","integer"]),title:m().optional(),description:m().
optional(),minimum:W().optional(),maximum:W().optional(),default:W().optional()}),ui=T({type:q("string"),title:m().optional(),
description:m().optional(),enum:M(m()),default:m().optional()}),li=T({type:q("string"),title:m().optional(),description:m().
optional(),oneOf:M(T({const:m(),title:m()})),default:m().optional()}),di=T({type:q("string"),title:m().optional(),description:m().
optional(),enum:M(m()),enumNames:M(m()).optional(),default:m().optional()}),mi=ie([ui,li]),Jr=T({type:q("array"),title:m().
optional(),description:m().optional(),minItems:W().optional(),maxItems:W().optional(),items:T({type:q("string"),enum:M(m())}),
default:M(m()).optional()}),Hr=T({type:q("array"),title:m().optional(),description:m().optional(),minItems:W().optional(),
maxItems:W().optional(),items:T({anyOf:M(T({const:m(),title:m()}))}),default:M(m()).optional()}),es=ie([Jr,Hr]),ts=ie([di,
mi,es]),$t=ie([ts,ai,si,ci]),St=c.extend({mode:q("form").optional(),message:m(),requestedSchema:T({type:q("object"),properties:ne(
m(),$t),required:M(m()).optional()}).catchall(ue())}),pi=c.extend({mode:q("url"),message:m(),elicitationId:m(),url:m().url()}),
Ot=ie([St,pi]),rs=u.extend({method:q("elicitation/create"),params:Ot}),ns=l.extend({elicitationId:m()}),os=d.extend({method:q(
"notifications/elicitation/complete"),params:ns}),is=f.extend({action:he(["accept","decline","cancel"]),content:tr(ot=>ot===
null?void 0:ot,ne(m(),ie([m(),W(),oe(),M(m())])).optional())}),as=T({type:q("ref/resource"),uri:m()}),ss=T({type:q("ref/\
prompt"),name:m()}),cs=s.extend({ref:ie([ss,as]),argument:T({name:m(),value:m()}),context:T({arguments:ne(m(),m()).optional()}).
optional()}),fi=u.extend({method:q("completion/complete"),params:cs}),us=f.extend({completion:pe({values:M(m()).max(100),
total:ce(W().int()),hasMore:ce(oe())})}),ls=T({uri:m().startsWith("file://"),name:m().optional(),_meta:ne(m(),ue()).optional()}),
xn=u.extend({method:q("roots/list"),params:s.optional()}),hi=f.extend({roots:M(ls)}),ds=d.extend({method:q("notification\
s/roots/list_changed"),params:l.optional()}),ms=pe({ttl:W().optional(),pollInterval:W().optional()}),gi=he(["working","i\
nput_required","completed","failed","cancelled"]),mr=T({taskId:m(),status:gi,ttl:ie([W(),Ft()]),createdAt:m(),lastUpdatedAt:m(),
pollInterval:ce(W()),statusMessage:ce(m())}),ft=f.extend({task:mr}),ps=l.merge(mr),Br=d.extend({method:q("notifications/\
tasks/status"),params:ps}),On=u.extend({method:q("tasks/get"),params:s.extend({taskId:m()})}),jn=f.merge(mr),Nn=u.extend(
{method:q("tasks/result"),params:s.extend({taskId:m()})}),qd=f.loose(),ct=j.extend({method:q("tasks/list")}),Ke=U.extend(
{tasks:M(mr)}),Kr=u.extend({method:q("tasks/cancel"),params:s.extend({taskId:m()})});return{JSONValueSchema:e,JSONObjectSchema:t,
ProgressTokenSchema:n,CursorSchema:i,TaskMetadataSchema:r,RelatedTaskMetadataSchema:o,RequestMetaSchema:a,BaseRequestParamsSchema:s,
TaskAugmentedRequestParamsSchema:c,RequestSchema:u,NotificationsParamsSchema:l,NotificationSchema:d,ResultSchema:f,RequestIdSchema:h,
EmptyResultSchema:v,CancelledNotificationParamsSchema:_,CancelledNotificationSchema:b,IconSchema:g,IconsSchema:z,BaseMetadataSchema:$,
ImplementationSchema:P,ClientTasksCapabilitySchema:S,ServerTasksCapabilitySchema:R,ClientCapabilitiesSchema:C,InitializeRequestParamsSchema:V,
InitializeRequestSchema:D,ServerCapabilitiesSchema:Z,InitializeResultSchema:ee,InitializedNotificationSchema:re,PingRequestSchema:ge,
ProgressSchema:Te,ProgressNotificationParamsSchema:Ie,ProgressNotificationSchema:xe,PaginatedRequestParamsSchema:Se,PaginatedRequestSchema:j,
PaginatedResultSchema:U,ResourceContentsSchema:w,TextResourceContentsSchema:p,BlobResourceContentsSchema:k,RoleSchema:x,
AnnotationsSchema:H,ResourceSchema:Y,ResourceTemplateSchema:Q,ListResourcesRequestSchema:be,ListResourcesResultSchema:Oe,
ListResourceTemplatesRequestSchema:E,ListResourceTemplatesResultSchema:L,ResourceRequestParamsSchema:K,ReadResourceRequestParamsSchema:se,
ReadResourceRequestSchema:le,ReadResourceResultSchema:me,ResourceListChangedNotificationSchema:Pe,SubscribeRequestParamsSchema:Le,
SubscribeRequestSchema:je,UnsubscribeRequestParamsSchema:Ze,UnsubscribeRequestSchema:qe,ResourceUpdatedNotificationParamsSchema:kt,
ResourceUpdatedNotificationSchema:Xe,PromptArgumentSchema:Bt,PromptSchema:xt,ListPromptsRequestSchema:Kt,ListPromptsResultSchema:cr,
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
TaskStatusNotificationSchema:Br,GetTaskRequestSchema:On,GetTaskResultSchema:jn,GetTaskPayloadRequestSchema:Nn,GetTaskPayloadResultSchema:qd,
ListTasksRequestSchema:ct,ListTasksResultSchema:Ke,CancelTaskRequestSchema:Kr,CancelTaskResultSchema:f.merge(mr),ClientRequestSchema:ie(
[ge,D,fi,Ko,qr,Kt,be,E,le,je,qe,Ho,Rn,On,Nn,ct,Kr]),ClientNotificationSchema:ie([b,xe,re,ds,Br]),ClientResultSchema:ie([
v,oi,ii,is,hi,jn,Ke,ft]),ServerRequestSchema:ie([ge,ni,rs,xn,On,Nn,ct,Kr]),ServerNotificationSchema:ie([b,xe,Wo,Xe,Pe,Ya,
Zr,Br,os]),ServerResultSchema:ie([v,ee,us,kn,cr,Oe,L,me,En,Pn,jn,Ke,ft]),CallToolResultWireSchema:ue().superRefine((ot,xw)=>{
if(!(typeof ot!="object"||ot===null||Array.isArray(ot)||ot.content!==void 0)){for(let Ey of QS)if(Ey in ot){xw.addIssue(
{code:"custom",message:`content is required when the body carries '${Ey}' \u2014 another result family cannot default into an\
 empty tools/call success`});return}}}).transform(Jv).pipe(En)}}var VP;function ez(){return VP??=LP()}function tz(e){return e.
type!=="object"}var ZP=new Set(["const","enum","default","examples"]),FP=new Set(["properties","patternProperties","$def\
s","definitions","dependentSchemas","dependencies"]);function CS(e){return e!==void 0&&!(typeof e=="string"&&e.startsWith(
"#"))}function JP(e){let t=typeof e.$schema=="string"?e.$schema:void 0;if(CS(e.$id))return{...t!==void 0&&{$schema:t},type:"\
object",properties:{result:e},required:["result"]};let n=Oy(e.$schema)&&e.$recursiveAnchor!==!0,i=(r,o)=>{if(Array.isArray(
r))return r.map(c=>i(c,!1));if(r===null||typeof r!="object"||!o&&CS(r.$id))return r;let a={},s=!1;for(let[c,u]of Object.
entries(r))o?a[c]=i(u,!1):(c==="$ref"||c==="$dynamicRef")&&typeof u=="string"?a[c]=u==="#"?"#/properties/result":u.startsWith(
"#/")?`#/properties/result${u.slice(1)}`:u:c==="$recursiveRef"&&u==="#"&&n?s=!0:ZP.has(c)?a[c]=u:FP.has(c)?a[c]=i(u,!0):
a[c]=i(u,!1);return s&&("$ref"in a?a.allOf=[...Array.isArray(a.allOf)?a.allOf:[],{$ref:"#/properties/result"}]:a.$ref="#\
/properties/result"),a};return{...t!==void 0&&{$schema:t},type:"object",properties:{result:i(e,!1)},required:["result"]}}
var rz={ping:null,initialize:null,"completion/complete":null,"logging/setLevel":null,"prompts/get":null,"prompts/list":null,
"resources/list":null,"resources/templates/list":null,"resources/read":null,"resources/subscribe":null,"resources/unsubs\
cribe":null,"tools/call":null,"tools/list":null,"tasks/get":null,"tasks/result":null,"tasks/list":null,"tasks/cancel":null,
"sampling/createMessage":null,"elicitation/create":null,"roots/list":null},nz={"notifications/cancelled":null,"notificat\
ions/progress":null,"notifications/initialized":null,"notifications/roots/list_changed":null,"notifications/tasks/status":null,
"notifications/message":null,"notifications/resources/updated":null,"notifications/resources/list_changed":null,"notific\
ations/tools/list_changed":null,"notifications/prompts/list_changed":null,"notifications/elicitation/complete":null},HP={
ping:null,initialize:null,"completion/complete":null,"logging/setLevel":null,"prompts/get":null,"prompts/list":null,"res\
ources/list":null,"resources/templates/list":null,"resources/read":null,"resources/subscribe":null,"resources/unsubscrib\
e":null,"tools/call":null,"tools/list":null,"sampling/createMessage":null,"elicitation/create":null,"roots/list":null},ud;
function Hv(){if(ud)return ud;let e=ez();return ud={requestSchemas:{ping:e.PingRequestSchema,initialize:e.InitializeRequestSchema,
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
ud}function oz(e){return Object.prototype.hasOwnProperty.call(rz,e)}function iz(e){return Object.prototype.hasOwnProperty.call(
nz,e)}function BP(e){return Object.prototype.hasOwnProperty.call(HP,e)}function KP(e){return BP(e)?Hv().resultSchemas[e]:
void 0}function GP(e){return oz(e)?Hv().requestSchemas[e]:void 0}function WP(e){return iz(e)?Hv().notificationSchemas[e]:
void 0}var aA=Object.keys(rz),sA=Object.keys(nz);function Lv(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function ld(e,t){
if(e===void 0)return{ok:!1,reason:"not-in-era"};let n=e.safeParse(t);return n.success?{ok:!0,value:n.data}:{ok:!1,reason:"\
invalid",message:String(n.error)}}var AS={ok:!1,reason:"not-in-era"};function DS(e){return Lv(e)&&Lv(e.outputSchema)&&tz(
e.outputSchema)}var Bv={era:"2025-11-25",hasRequestMethod:oz,hasNotificationMethod:iz,validateRequest:(e,t)=>ld(GP(e),t),validateResult:(e,t)=>ld(
KP(e),t),validateNotification:(e,t)=>ld(WP(e),t),hasInputRequestMethod:()=>!1,validateInputRequest:()=>AS,validateInputResponse:()=>AS,
samplingResultVariant:((e,t)=>{let n=ez();return ld(e?n.CreateMessageResultWithToolsSchema:n.CreateMessageResultSchema,t)}),
outboundEnvelope:e=>{},validateEnvelopeMeta:e=>[],projectCallToolResult(e,t){let n=YS(e),i=n.structuredContent;if(i===void 0)
return n;let r=typeof i!="object"||i===null||Array.isArray(i),o=t!==void 0&&tz(t);return!r&&!o?n:{...n,structuredContent:{
result:i}}},decodeResult(e,t){if(Lv(t)&&"resultType"in t){let n={...t};return delete n.resultType,{kind:"complete",result:n}}
return{kind:"complete",result:t}},encodeResult(e,t){if(e!=="tools/list")return t;let n=t.tools;return!Array.isArray(n)||
!n.some(i=>DS(i))?t:{...t,tools:n.map(i=>DS(i)?{...i,outputSchema:JP(i.outputSchema)}:i)}},encodeErrorCode:e=>e===-32002?
-32602:e,checkInboundEnvelope:e=>{}};function XP(){let e=Rr(()=>ie([m(),W(),oe(),Ft(),ne(m(),e),M(e)])),t=ne(m(),e),n=ie(
[m(),W().int()]),i=m(),r=ie([m(),W().int()]),o=he(["user","assistant"]),a=he(["debug","info","notice","warning","error",
"critical","alert","emergency"]),s=m().refine(Ke=>{try{return atob(Ke),!0}catch{return!1}},{message:"Invalid Base64 stri\
ng"}),c=T({ttl:W().optional()}),u=T({taskId:m()}),l=pe({progressToken:n.optional(),"io.modelcontextprotocol/related-task":u.
optional()}),d=T({_meta:l.optional()}),f=d.extend({task:c.optional()}),h=T({_meta:l.optional()}),v=T({method:m(),params:h.
loose().optional()}),_=T({src:m(),mimeType:m().optional(),sizes:M(m()).optional(),theme:he(["light","dark"]).optional()}),
b=T({icons:M(_).optional()}),g=T({name:m(),title:m().optional()}),z=g.extend({...g.shape,...b.shape,version:m(),websiteUrl:m().
optional(),description:m().optional()}),$=At(T({applyDefaults:oe().optional()}),t),P=tr(Ke=>Ke&&typeof Ke=="object"&&!Array.
isArray(Ke)&&Object.keys(Ke).length===0?{form:{}}:Ke,At(T({form:$.optional(),url:t.optional()}),t.optional())),O=pe({list:t.
optional(),cancel:t.optional(),requests:pe({sampling:pe({createMessage:t.optional()}).optional(),elicitation:pe({create:t.
optional()}).optional()}).optional()}),I=pe({list:t.optional(),cancel:t.optional(),requests:pe({tools:pe({call:t.optional()}).
optional()}).optional()}),S=T({experimental:ne(m(),t).optional(),sampling:T({context:t.optional(),tools:t.optional()}).optional(),
elicitation:P.optional(),roots:T({listChanged:oe().optional()}).optional(),tasks:O.optional(),extensions:ne(m(),t).optional()}),
R=T({experimental:ne(m(),t).optional(),logging:t.optional(),completions:t.optional(),prompts:T({listChanged:oe().optional()}).
optional(),resources:T({subscribe:oe().optional(),listChanged:oe().optional()}).optional(),tools:T({listChanged:oe().optional()}).
optional(),tasks:I.optional(),extensions:ne(m(),t).optional()}),C=T({progress:W(),total:ce(W()),message:ce(m())}),V=T({...h.
shape,...C.shape,progressToken:n}),D=v.extend({method:q("notifications/progress"),params:V}),Z=h.extend({level:a,logger:m().
optional(),data:ue()}),ee=v.extend({method:q("notifications/message"),params:Z}),re=T({uri:m(),mimeType:ce(m()),_meta:ne(
m(),ue()).optional()}),ge=re.extend({text:m()}),Te=re.extend({blob:s}),Ie=T({audience:M(o).optional(),priority:W().min(0).
max(1).optional(),lastModified:Tt.datetime({offset:!0}).optional()}),xe=T({...g.shape,...b.shape,uri:m(),description:ce(
m()),mimeType:ce(m()),size:ce(W()),annotations:Ie.optional(),_meta:ce(pe({}))}),Se=T({...g.shape,...b.shape,uriTemplate:m(),
description:ce(m()),mimeType:ce(m()),annotations:Ie.optional(),_meta:ce(pe({}))}),j=v.extend({method:q("notifications/re\
sources/list_changed"),params:h.optional()}),U=h.extend({uri:m()}),w=v.extend({method:q("notifications/resources/updated"),
params:U}),p=T({name:m(),description:ce(m()),required:ce(oe())}),y=T({...g.shape,...b.shape,description:ce(m()),arguments:ce(
M(p)),_meta:ce(pe({}))}),k=v.extend({method:q("notifications/prompts/list_changed"),params:h.optional()}),x=T({type:q("t\
ext"),text:m(),annotations:Ie.optional(),_meta:ne(m(),ue()).optional()}),H=T({type:q("image"),data:s,mimeType:m(),annotations:Ie.
optional(),_meta:ne(m(),ue()).optional()}),Y=T({type:q("audio"),data:s,mimeType:m(),annotations:Ie.optional(),_meta:ne(m(),
ue()).optional()}),Q=T({type:q("tool_use"),name:m(),id:m(),input:ne(m(),ue()),_meta:ne(m(),ue()).optional()}),be=T({type:q(
"resource"),resource:ie([ge,Te]),annotations:Ie.optional(),_meta:ne(m(),ue()).optional()}),Oe=xe.extend({type:q("resourc\
e_link")}),E=ie([x,H,Y,Oe,be]),L=T({role:o,content:E}),K=T({title:m().optional(),readOnlyHint:oe().optional(),destructiveHint:oe().
optional(),idempotentHint:oe().optional(),openWorldHint:oe().optional()}),se=v.extend({method:q("notifications/tools/lis\
t_changed"),params:h.optional()}),le=T({name:m().optional()}),me=T({hints:M(le).optional(),costPriority:W().min(0).max(1).
optional(),speedPriority:W().min(0).max(1).optional(),intelligencePriority:W().min(0).max(1).optional()}),Pe=T({mode:he(
["auto","required","none"]).optional()}),Le=T({type:q("boolean"),title:m().optional(),description:m().optional(),default:oe().
optional()}),je=T({type:q("string"),title:m().optional(),description:m().optional(),minLength:W().optional(),maxLength:W().
optional(),format:he(["email","uri","date","date-time"]).optional(),default:m().optional()}),Ze=T({type:he(["number","in\
teger"]),title:m().optional(),description:m().optional(),minimum:W().optional(),maximum:W().optional(),default:W().optional()}),
qe=T({type:q("string"),title:m().optional(),description:m().optional(),enum:M(m()),default:m().optional()}),kt=T({type:q(
"string"),title:m().optional(),description:m().optional(),oneOf:M(T({const:m(),title:m()})),default:m().optional()}),Xe=T(
{type:q("string"),title:m().optional(),description:m().optional(),enum:M(m()),enumNames:M(m()).optional(),default:m().optional()}),
Bt=ie([qe,kt]),xt=T({type:q("array"),title:m().optional(),description:m().optional(),minItems:W().optional(),maxItems:W().
optional(),items:T({type:q("string"),enum:M(m())}),default:M(m()).optional()}),Kt=T({type:q("array"),title:m().optional(),
description:m().optional(),minItems:W().optional(),maxItems:W().optional(),items:T({anyOf:M(T({const:m(),title:m()}))}),
default:M(m()).optional()}),cr=ie([xt,Kt]),ur=ie([Xe,Bt,cr]),qr=ie([ur,Le,je,Ze]),Ur=f.extend({mode:q("form").optional(),
message:m(),requestedSchema:T({type:q("object"),properties:ne(m(),qr),required:M(m()).optional()}).catchall(ue())}),Lr=T(
{type:q("ref/resource"),uri:m()}),Vr=T({type:q("ref/prompt"),name:m()}),Zo=T({uri:m().startsWith("file://"),name:m().optional(),
_meta:ne(m(),ue()).optional()}),lr=S.shape,Fo=T({experimental:lr.experimental,sampling:lr.sampling,elicitation:lr.elicitation,
roots:lr.roots,extensions:lr.extensions}),It=R.shape,wn=T({experimental:It.experimental,logging:It.logging,completions:It.
completions,prompts:It.prompts,resources:It.resources,tools:It.tools,extensions:It.extensions}),kn=pe({progressToken:n.optional(),
[nr]:m(),[So]:z.optional(),[or]:Fo,[Er]:a.optional()}),Zr=T({...g.shape,...b.shape,description:m().optional(),inputSchema:pe(
{$schema:m().optional(),type:q("object")}),outputSchema:pe({$schema:m().optional()}).optional(),annotations:K.optional(),
_meta:ne(m(),ue()).optional()}),Jo=T({type:q("tool_result"),toolUseId:m(),content:M(E),structuredContent:ue().optional(),
isError:oe().optional(),_meta:ne(m(),ue()).optional()}),In=ie([x,H,Y,Q,Jo]),Fr=T({role:o,content:ie([In,M(In)]),_meta:ne(
m(),ue()).optional()}),Rn=m(),Pn=pe({[Jt]:z.optional().catch(void 0)}),En=Pn.optional();function nt(Ke){return pe({_meta:En,
resultType:Rn.default("complete"),...Ke})}let Ho=nt({}),Ya=nt({nextCursor:i.optional()}),Tn=nt({content:M(E),structuredContent:ue().
optional(),isError:oe().optional()}),Bo=nt({ttlMs:W().int().min(0),cacheScope:he(["public","private"]),tools:M(Zr),nextCursor:i.
optional()}),Ko=nt({ttlMs:W().int().min(0),cacheScope:he(["public","private"]),prompts:M(y),nextCursor:i.optional()}),Go=nt(
{description:m().optional(),messages:M(L)}),Wo=nt({ttlMs:W().int().min(0),cacheScope:he(["public","private"]),resources:M(
xe),nextCursor:i.optional()}),Xo=nt({ttlMs:W().int().min(0),cacheScope:he(["public","private"]),resourceTemplates:M(Se),
nextCursor:i.optional()}),Yo=nt({ttlMs:W().int().min(0),cacheScope:he(["public","private"]),contents:M(ie([ge,Te]))}),Qo=nt(
{completion:T({values:M(m()).max(100),total:W().int().optional(),hasMore:oe().optional()}).loose()}),Qa=nt({ttlMs:W().int().
min(0),cacheScope:he(["public","private"])}),ei=nt({ttlMs:W().int().min(0).catch(0),cacheScope:he(["public","private"]).
catch("private"),supportedVersions:M(m()),capabilities:wn,instructions:m().optional()}),dr=T({messages:M(Fr),modelPreferences:me.
optional(),systemPrompt:m().optional(),includeContext:he(["none","thisServer","allServers"]).optional(),temperature:W().
optional(),maxTokens:W().int(),stopSequences:M(m()).optional(),metadata:t.optional(),tools:M(Zr).optional(),toolChoice:Pe.
optional()}),ti=T({method:q("sampling/createMessage"),params:dr}),ri=T({method:q("roots/list"),params:T({_meta:ne(m(),ue()).
optional()}).optional()}),ni=T({...Fr.shape,model:m(),stopReason:m().optional()}),oi=T({roots:M(Zo)}),ii=T({action:he(["\
accept","decline","cancel"]),content:ne(m(),ie([m(),W(),oe(),M(m())])).optional()}),ai=T({mode:q("url"),message:m(),url:m().
url()}),si=ie([Ur,ai]),ci=T({method:q("elicitation/create"),params:si}),ui=ie([ti,ri,ci]),li=ie([ni,oi,ii]),di=ne(m(),ui),
mi=ne(m(),li),Jr=nt({inputRequests:di.optional(),requestState:m().optional()}),Hr={inputResponses:mi.optional(),requestState:m().
optional()},es=T({_meta:kn,...Hr}),ts=pe({progressToken:n.optional()});function $t(Ke,Kr){return T({method:q(Ke),params:T(
{_meta:kn,...Kr})})}function St(Ke,Kr){return T({method:q(Ke),params:T({_meta:ts.optional(),...Kr}).optional()})}let pi={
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
cover",{}),"subscriptions/listen":St("subscriptions/listen",hi)};function ft(Ke){return pe({_meta:En,...Ke})}let ps={"to\
ols/call":ft({content:M(E),structuredContent:ue().optional(),isError:oe().optional()}),"tools/list":ft({ttlMs:W().int().
min(0),cacheScope:he(["public","private"]),tools:M(Zr),nextCursor:i.optional()}),"prompts/get":ft({description:m().optional(),
messages:M(L)}),"prompts/list":ft({ttlMs:W().int().min(0),cacheScope:he(["public","private"]),prompts:M(y),nextCursor:i.
optional()}),"resources/list":ft({ttlMs:W().int().min(0),cacheScope:he(["public","private"]),resources:M(xe),nextCursor:i.
optional()}),"resources/templates/list":ft({ttlMs:W().int().min(0),cacheScope:he(["public","private"]),resourceTemplates:M(
Se),nextCursor:i.optional()}),"resources/read":ft({ttlMs:W().int().min(0),cacheScope:he(["public","private"]),contents:M(
ie([ge,Te]))}),"completion/complete":ft({completion:T({values:M(m()).max(100),total:W().int().optional(),hasMore:oe().optional()}).
loose()}),"server/discover":ft({ttlMs:W().int().min(0).catch(0),cacheScope:he(["public","private"]).catch("private"),supportedVersions:M(
m()),capabilities:wn,instructions:m().optional()}),"subscriptions/listen":ft({})},Br=pe({"io.modelcontextprotocol/subscr\
iptionId":r.optional()}),On=T({method:q("notifications/subscriptions/acknowledged"),params:T({_meta:Br.optional(),notifications:xn})}),
jn=T({_meta:Br.optional(),requestId:r,reason:m().optional()}),Nn=T({method:q("notifications/cancelled"),params:jn}),qd={
"notifications/cancelled":Nn,"notifications/progress":D,"notifications/message":ee,"notifications/resources/updated":w,"\
notifications/resources/list_changed":j,"notifications/tools/list_changed":se,"notifications/prompts/list_changed":k,"no\
tifications/subscriptions/acknowledged":On},ct=Ke=>T({jsonrpc:q("2.0"),id:ie([m(),W().int()]),result:Ke}).strict();return{
JSONValueSchema:e,JSONObjectSchema:t,ProgressTokenSchema:n,CursorSchema:i,RequestIdSchema:r,RoleSchema:o,LoggingLevelSchema:a,
TaskMetadataSchema:c,RelatedTaskMetadataSchema:u,RequestMetaSchema:l,BaseRequestParamsSchema:d,TaskAugmentedRequestParamsSchema:f,
NotificationsParamsSchema:h,NotificationSchema:v,IconSchema:_,IconsSchema:b,BaseMetadataSchema:g,ImplementationSchema:z,
ClientTasksCapabilitySchema:O,ServerTasksCapabilitySchema:I,ClientCapabilitiesSchema:S,ServerCapabilitiesSchema:R,ProgressSchema:C,
ProgressNotificationParamsSchema:V,ProgressNotificationSchema:D,LoggingMessageNotificationParamsSchema:Z,LoggingMessageNotificationSchema:ee,
ResourceContentsSchema:re,TextResourceContentsSchema:ge,BlobResourceContentsSchema:Te,AnnotationsSchema:Ie,ResourceSchema:xe,
ResourceTemplateSchema:Se,ResourceListChangedNotificationSchema:j,ResourceUpdatedNotificationParamsSchema:U,ResourceUpdatedNotificationSchema:w,
PromptArgumentSchema:p,PromptSchema:y,PromptListChangedNotificationSchema:k,TextContentSchema:x,ImageContentSchema:H,AudioContentSchema:Y,
ToolUseContentSchema:Q,EmbeddedResourceSchema:be,ResourceLinkSchema:Oe,ContentBlockSchema:E,PromptMessageSchema:L,ToolAnnotationsSchema:K,
ToolListChangedNotificationSchema:se,ModelHintSchema:le,ModelPreferencesSchema:me,ToolChoiceSchema:Pe,BooleanSchemaSchema:Le,
StringSchemaSchema:je,NumberSchemaSchema:Ze,UntitledSingleSelectEnumSchemaSchema:qe,TitledSingleSelectEnumSchemaSchema:kt,
LegacyTitledEnumSchemaSchema:Xe,SingleSelectEnumSchemaSchema:Bt,UntitledMultiSelectEnumSchemaSchema:xt,TitledMultiSelectEnumSchemaSchema:Kt,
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
CancelledNotificationParamsSchema:jn,CancelledNotificationSchema:Nn,notificationSchemas2026:qd,JSONRPCResultResponseSchema:ct(
Ho),CallToolResultResponseSchema:ct(ie([Tn,Jr])),ListToolsResultResponseSchema:ct(Bo),ListPromptsResultResponseSchema:ct(
Ko),GetPromptResultResponseSchema:ct(ie([Go,Jr])),ListResourcesResultResponseSchema:ct(Wo),ListResourceTemplatesResultResponseSchema:ct(
Xo),ReadResourceResultResponseSchema:ct(ie([Yo,Jr])),CompleteResultResponseSchema:ct(Qo),DiscoverResultResponseSchema:ct(
ei),SubscriptionsListenResultResponseSchema:ct(gi)}}var YP;function Dr(){return YP??=XP()}var QP=["tools/list","prompts/\
list","resources/list","resources/templates/list","resources/read","server/discover"];function eE(e){return QP.includes(
e)}var No=Symbol("modelcontextprotocol.resultCacheHintFallback");function yd(e,t){if(t===void 0)return e;let n=e[No];if(n===
void 0)return{...e,[No]:t};let i={},r=n.ttlMs??t.ttlMs;r!==void 0&&(i.ttlMs=r);let o=n.cacheScope??t.cacheScope;return o!==
void 0&&(i.cacheScope=o),{...e,[No]:i}}function tE(e){return e[No]}function Kv(e){return typeof e=="number"&&Number.isSafeInteger(
e)&&e>=0}function Gv(e){return e==="public"||e==="private"}function Wv(e,t){if(e.ttlMs!==void 0&&!Kv(e.ttlMs))throw new RangeError(
`Invalid cache hint for ${t}: ttlMs must be a non-negative safe integer (got ${String(e.ttlMs)})`);if(e.cacheScope!==void 0&&
!Gv(e.cacheScope))throw new RangeError(`Invalid cache hint for ${t}: cacheScope must be 'public' or 'private' (got ${String(
e.cacheScope)})`)}var te=(function(e){return e[e.ParseError=-32700]="ParseError",e[e.InvalidRequest=-32600]="InvalidRequ\
est",e[e.MethodNotFound=-32601]="MethodNotFound",e[e.InvalidParams=-32602]="InvalidParams",e[e.InternalError=-32603]="In\
ternalError",e[e.ResourceNotFound=-32002]="ResourceNotFound",e[e.MissingRequiredClientCapability=-32021]="MissingRequire\
dClientCapability",e[e.UnsupportedProtocolVersion=-32022]="UnsupportedProtocolVersion",e[e.UrlElicitationRequired=-32042]=
"UrlElicitationRequired",e})({}),de=class az extends Error{static{Object.defineProperty(this,"mcpBrand",{value:"mcp.Prot\
ocolError"})}static[Symbol.hasInstance](t){return Co(this,t)}static isInstance(t){if(typeof this!="function")throw new TypeError(
"isInstance must be called on the class (e.g. `SdkError.isInstance(value)`); for callbacks use `v => SdkError.isInstance\
(v)`");return Co(this,t)}constructor(t,n,i){super(n),this.code=t,this.data=i,this.name="ProtocolError",Fv(this,new.target)}static fromError(t,n,i){
if(t===te.UrlElicitationRequired&&i){let r=i;if(r.elicitations)return new sz(r.elicitations,n)}if(t===te.UnsupportedProtocolVersion&&
i){let r=i;if(Array.isArray(r.supported)&&typeof r.requested=="string")return new Mo({supported:r.supported,requested:r.
requested},n)}if(t===te.InvalidParams||t===te.ResourceNotFound){let r=i;if(typeof r?.uri=="string"&&(t===te.ResourceNotFound||
Object.keys(r).length===1))return new _d(r.uri,n)}if(t===te.MissingRequiredClientCapability&&i){let r=i;if(r.requiredCapabilities!==
null&&typeof r.requiredCapabilities=="object"&&!Array.isArray(r.requiredCapabilities))return new bd({requiredCapabilities:r.
requiredCapabilities},n)}return new az(t,n,i)}},_d=class extends de{static{Object.defineProperty(this,"mcpBrand",{value:"\
mcp.ResourceNotFoundError"})}constructor(e,t=`Resource not found: ${e}`){super(te.InvalidParams,t,{uri:e})}get uri(){return this.
data.uri}},sz=class extends de{static{Object.defineProperty(this,"mcpBrand",{value:"mcp.UrlElicitationRequiredError"})}constructor(e,t=`\
URL elicitation${e.length>1?"s":""} required`){super(te.UrlElicitationRequired,t,{elicitations:e})}get elicitations(){return this.
data?.elicitations??[]}},Mo=class extends de{static{Object.defineProperty(this,"mcpBrand",{value:"mcp.UnsupportedProtoco\
lVersionError"})}constructor(e,t=`Unsupported protocol version: ${e.requested}`){super(te.UnsupportedProtocolVersion,t,e)}get supported(){
return this.data.supported}get requested(){return this.data.requested}},bd=class extends de{static{Object.defineProperty(
this,"mcpBrand",{value:"mcp.MissingRequiredClientCapabilityError"})}constructor(e,t=`Missing required client capabilitie\
s: ${Object.keys(e.requiredCapabilities).join(", ")}`){super(te.MissingRequiredClientCapability,t,e)}get requiredCapabilities(){
return this.data.requiredCapabilities}},rE=0,nE="private",oE=["tools/call","prompts/get","resources/read"];function iE(e,t){
let n=t.resultType;if(n===void 0)return{...t,resultType:"complete"};if(n==="complete"||oE.includes(e))return t;throw new de(
te.InternalError,`Handler for ${e} returned resultType '${String(n)}', but results of ${e} only support 'complete' on pr\
otocol revision 2026-07-28`)}function aE(e,t){let n=tE(t);if(t.resultType!=="complete"||!eE(e))return n===void 0?t:dE(t);
let i=t,r=Kv(i.ttlMs)?i.ttlMs:uE(n),o=Gv(i.cacheScope)?i.cacheScope:lE(n),a={...i,ttlMs:r,cacheScope:o};return delete a[No],
a}function sE(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function cE(e,t){if(t===void 0)return e;let n=e.
_meta;return n===void 0?{...e,_meta:{[Jt]:t}}:!sE(n)||n[Jt]!==void 0?e:{...e,_meta:{...n,[Jt]:t}}}function uE(e){return e!==
void 0&&Kv(e.ttlMs)?e.ttlMs:rE}function lE(e){return e!==void 0&&Gv(e.cacheScope)?e.cacheScope:nE}function dE(e){let t={
...e};return delete t[No],t}var mE=["elicitation/create","sampling/createMessage","roots/list"],dd;function cz(){if(dd)return dd;
let e=Dr();return dd={request:{"elicitation/create":T({method:q("elicitation/create"),params:e.ElicitRequestParamsSchema}),
"sampling/createMessage":T({method:q("sampling/createMessage"),params:e.CreateMessageRequestParamsSchema}),"roots/list":T(
{method:q("roots/list"),params:pe({}).optional()})},response:{"elicitation/create":e.ElicitResultSchema,"sampling/create\
Message":e.CreateMessageResultSchema,"roots/list":e.ListRootsResultSchema}},dd}function uz(e){return mE.includes(e)}function Dv(e){return uz(e)?cz().request[e]:void 0}function pE(e){return uz(e)?cz().
response[e]:void 0}var Xv={"tools/call":null,"tools/list":null,"prompts/get":null,"prompts/list":null,"resources/list":null,
"resources/templates/list":null,"resources/read":null,"completion/complete":null,"server/discover":null,"subscriptions/l\
isten":null},lz={"notifications/cancelled":null,"notifications/progress":null,"notifications/message":null,"notification\
s/resources/updated":null,"notifications/resources/list_changed":null,"notifications/tools/list_changed":null,"notificat\
ions/prompts/list_changed":null,"notifications/subscriptions/acknowledged":null};function dz(e){return Object.prototype.
hasOwnProperty.call(Xv,e)}function mz(e){return Object.prototype.hasOwnProperty.call(lz,e)}function fE(e){return Object.
prototype.hasOwnProperty.call(Xv,e)}function hE(e){return dz(e)?Dr().dispatchRequestSchemas[e]:void 0}function gE(e){return fE(
e)?Dr().dispatchResultSchemas[e]:void 0}function vE(e){return mz(e)?Dr().notificationSchemas2026[e]:void 0}var cA=Object.
keys(Xv),uA=Object.keys(lz);function Fa(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Va(e,t){if(e===
void 0)return{ok:!1,reason:"not-in-era"};let n=e.safeParse(t);return n.success?{ok:!0,value:n.data}:{ok:!1,reason:"inval\
id",message:String(n.error)}}var yE={ok:!1,reason:"not-in-era"},_E=[nr,or];function bE(e,t){let n=t,i=!1,r=()=>(i||(n={...n},
i=!0),n),o=t.tools;e==="tools/list"&&Array.isArray(o)&&o.some(s=>Fa(s)&&"execution"in s)&&(r().tools=o.map(s=>{if(!Fa(s)||
!("execution"in s))return s;let c={...s};return delete c.execution,c}));let a=t.capabilities;if(Fa(a)&&"tasks"in a){let s={
...a};delete s.tasks,r().capabilities=s}return n}var Yv={era:"2026-07-28",hasRequestMethod:dz,hasNotificationMethod:mz,hasInputRequestMethod:e=>Dv(
e)!==void 0,validateRequest:(e,t)=>Va(hE(e),t),validateResult:(e,t)=>Va(gE(e),t),validateNotification:(e,t)=>Va(vE(e),t),
validateInputRequest:(e,t)=>Va(Dv(e),t),validateInputResponse:(e,t)=>Va(pE(e),t),samplingResultVariant:()=>yE,outboundEnvelope(e){
return{[nr]:e.protocolVersion,[So]:e.clientInfo,[or]:e.clientCapabilities,...e.logLevel!==void 0&&{[Er]:e.logLevel}}},validateEnvelopeMeta(e){
let t=[];for(let i of _E)i in e||t.push({key:i,problem:"missing"});let n=Dr().RequestMetaEnvelopeSchema.safeParse(e);if(!n.
success)for(let i of n.error.issues){let r=i.path.map(String),o=r.length>0?r.join("."):"_meta";r.length===1&&t.some(a=>a.
key===o&&a.problem==="missing")||t.push({key:o,problem:i.message})}return t},projectCallToolResult:e=>YS(e),inputRequestSchema:Dv,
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
invalid",error:new ye(ze.UnsupportedResultType,`Unsupported result type '${n}' for ${e}`,{resultType:n,method:e})};let i=$E(),
r=Object.hasOwn(i,e)?i[e]:void 0;if(r!==void 0){let a=r.safeParse(t);if(!a.success)return{kind:"invalid",error:new ye(ze.
InvalidResult,`Invalid result for ${e}: ${a.error}`,{method:e})}}let o={...t};return delete o.resultType,{kind:"complete",
result:o}},encodeResult(e,t,n){return cE(aE(e,iE(e,bE(e,t))),n)},encodeErrorCode:e=>e===-32002?-32602:e,checkInboundEnvelope(e){
if(e.envelope===void 0)return"Request is missing the required _meta envelope for protocol revision 2026-07-28 (io.modelc\
ontextprotocol/protocolVersion, io.modelcontextprotocol/clientCapabilities)";let t=Dr().RequestMetaEnvelopeSchema.safeParse(
e.envelope);if(!t.success)return`Invalid _meta envelope for protocol revision 2026-07-28: ${t.error.issues.map(n=>n.message).
join("; ")}`}},md;function $E(){if(md)return md;let e=Dr();return md={"tools/call":e.CallToolResultSchema,"tools/list":e.
ListToolsResultSchema,"prompts/get":e.GetPromptResultSchema,"prompts/list":e.ListPromptsResultSchema,"resources/list":e.
ListResourcesResultSchema,"resources/templates/list":e.ListResourceTemplatesResultSchema,"resources/read":e.ReadResourceResultSchema,
"completion/complete":e.CompleteResultSchema,"server/discover":e.DiscoverResultSchema},md}var Ba="2026-07-28";function ar(e){return e!==void 0&&Do(e)?Yv:Bv}function MS(e){return e.revision!==void 0?ar(e.revision).
era:e.era==="modern"?Yv.era:Bv.era}function Mv(e){return pz.some(t=>t.hasRequestMethod(e))}function qv(e){return pz.some(
t=>t.hasNotificationMethod(e))}function qS(e){return e==="tasks/get"||e==="tasks/cancel"}var pz=[Bv,Yv];function US(e){return e!==
null&&typeof e=="object"&&!Array.isArray(e)}function bn(e){if(!US(e))return;let t=e._meta;return US(t)?t:void 0}function $d(e){
let t=bn(e);return t!==void 0&&nr in t}function Sd(e){let t=bn(e)?.[nr];return typeof t=="string"?t:void 0}function zd(e){
return ar(Ba).validateEnvelopeMeta(e)}var SE=Ty({AnnotationsSchema:()=>ir,AudioContentSchema:()=>Eo,BaseMetadataSchema:()=>rr,
BaseRequestParamsSchema:()=>Qe,BlobResourceContentsSchema:()=>Ta,BooleanSchemaSchema:()=>Ca,CallToolRequestParamsSchema:()=>Sl,
CallToolRequestSchema:()=>zl,CallToolResultSchema:()=>Na,CancelTaskRequestSchema:()=>bv,CancelTaskResultSchema:()=>$v,CancelledNotificationParamsSchema:()=>ku,
CancelledNotificationSchema:()=>wa,ClientCapabilitiesSchema:()=>Eu,ClientNotificationSchema:()=>zv,ClientRequestSchema:()=>Sv,
ClientResultSchema:()=>wv,ClientTasksCapabilitySchema:()=>Ru,CompatibilityCallToolResultSchema:()=>uv,CompleteRequestParamsSchema:()=>Wl,
CompleteRequestSchema:()=>Xl,CompleteResultSchema:()=>Yl,ContentBlockSchema:()=>To,CreateMessageRequestParamsSchema:()=>Cl,
CreateMessageRequestSchema:()=>Al,CreateMessageResultSchema:()=>Dl,CreateMessageResultWithToolsSchema:()=>Ml,CreateTaskResultSchema:()=>mv,
CursorSchema:()=>va,DiscoverRequestSchema:()=>Nu,DiscoverResultSchema:()=>Cu,ElicitRequestFormParamsSchema:()=>jo,ElicitRequestParamsSchema:()=>Zl,
ElicitRequestSchema:()=>Fl,ElicitRequestURLParamsSchema:()=>Vl,ElicitResultSchema:()=>Bl,ElicitationCompleteNotificationParamsSchema:()=>Jl,
ElicitationCompleteNotificationSchema:()=>Hl,EmbeddedResourceSchema:()=>pl,EmptyResultSchema:()=>za,EnumSchemaSchema:()=>Ll,
GetPromptRequestParamsSchema:()=>ll,GetPromptRequestSchema:()=>dl,GetPromptResultSchema:()=>gl,GetTaskPayloadRequestSchema:()=>gv,
GetTaskPayloadResultSchema:()=>vv,GetTaskRequestSchema:()=>fv,GetTaskResultSchema:()=>hv,IconSchema:()=>Iu,IconsSchema:()=>xr,
ImageContentSchema:()=>Po,ImplementationSchema:()=>ko,InitializeRequestParamsSchema:()=>Tu,InitializeRequestSchema:()=>xu,
InitializeResultSchema:()=>Ou,InitializedNotificationSchema:()=>ju,JSONArraySchema:()=>av,JSONObjectSchema:()=>Je,JSONRPCErrorResponseSchema:()=>wo,
JSONRPCMessageSchema:()=>Sa,JSONRPCNotificationSchema:()=>$a,JSONRPCRequestSchema:()=>ba,JSONRPCResponseSchema:()=>sv,JSONRPCResultResponseSchema:()=>zo,
JSONValueSchema:()=>Pr,LegacyTitledEnumSchemaSchema:()=>Ma,ListChangedOptionsBaseSchema:()=>lv,ListPromptsRequestSchema:()=>cl,
ListPromptsResultSchema:()=>ul,ListResourceTemplatesRequestSchema:()=>Vu,ListResourceTemplatesResultSchema:()=>Zu,ListResourcesRequestSchema:()=>Uu,
ListResourcesResultSchema:()=>Lu,ListRootsRequestSchema:()=>ed,ListRootsResultSchema:()=>td,ListTasksRequestSchema:()=>yv,
ListTasksResultSchema:()=>_v,ListToolsRequestSchema:()=>bl,ListToolsResultSchema:()=>$l,LoggingLevelSchema:()=>Cr,LoggingMessageNotificationParamsSchema:()=>Rl,
LoggingMessageNotificationSchema:()=>Pl,ModelHintSchema:()=>El,ModelPreferencesSchema:()=>Tl,MultiSelectEnumSchemaSchema:()=>Ul,
NotificationSchema:()=>st,NotificationsParamsSchema:()=>at,NumberSchemaSchema:()=>Oo,PaginatedRequestParamsSchema:()=>Mu,
PaginatedRequestSchema:()=>Or,PaginatedResultSchema:()=>jr,PingRequestSchema:()=>Ia,PrimitiveSchemaDefinitionSchema:()=>La,
ProgressNotificationParamsSchema:()=>Du,ProgressNotificationSchema:()=>Ra,ProgressSchema:()=>Au,ProgressTokenSchema:()=>ga,
PromptArgumentSchema:()=>al,PromptListChangedNotificationSchema:()=>vl,PromptMessageSchema:()=>hl,PromptReferenceSchema:()=>Gl,
PromptSchema:()=>sl,ReadResourceRequestParamsSchema:()=>Fu,ReadResourceRequestSchema:()=>Ju,ReadResourceResultSchema:()=>Hu,
RelatedTaskMetadataSchema:()=>wu,RequestIdSchema:()=>Tr,RequestMetaSchema:()=>ya,RequestSchema:()=>He,ResourceContentsSchema:()=>Pa,
ResourceLinkSchema:()=>fl,ResourceListChangedNotificationSchema:()=>Bu,ResourceRequestParamsSchema:()=>Io,ResourceSchema:()=>xa,
ResourceTemplateReferenceSchema:()=>Kl,ResourceTemplateSchema:()=>qu,ResourceUpdatedNotificationParamsSchema:()=>ol,ResourceUpdatedNotificationSchema:()=>il,
ResultMetaObjectSchema:()=>_a,ResultSchema:()=>Be,RoleSchema:()=>Nr,RootSchema:()=>Ql,RootsListChangedNotificationSchema:()=>rd,
SamplingContentSchema:()=>jl,SamplingMessageContentBlockSchema:()=>pn,SamplingMessageSchema:()=>Nl,ServerCapabilitiesSchema:()=>ka,
ServerNotificationSchema:()=>Iv,ServerRequestSchema:()=>kv,ServerResultSchema:()=>Rv,ServerTasksCapabilitySchema:()=>Pu,
SetLevelRequestParamsSchema:()=>kl,SetLevelRequestSchema:()=>Il,SingleSelectEnumSchemaSchema:()=>ql,StringSchemaSchema:()=>xo,
SubscribeRequestParamsSchema:()=>Ku,SubscribeRequestSchema:()=>Gu,SubscriptionFilterSchema:()=>Oa,SubscriptionsAcknowledgedNotificationParamsSchema:()=>el,
SubscriptionsAcknowledgedNotificationSchema:()=>tl,SubscriptionsListenRequestParamsSchema:()=>Yu,SubscriptionsListenRequestSchema:()=>Qu,
SubscriptionsListenResultMetaSchema:()=>rl,SubscriptionsListenResultSchema:()=>nl,TaskAugmentedRequestParamsSchema:()=>vn,
TaskCreationParamsSchema:()=>dv,TaskMetadataSchema:()=>zu,TaskSchema:()=>Ar,TaskStatusNotificationParamsSchema:()=>od,TaskStatusNotificationSchema:()=>pv,
TaskStatusSchema:()=>nd,TextContentSchema:()=>Ro,TextResourceContentsSchema:()=>Ea,TitledMultiSelectEnumSchemaSchema:()=>Ua,
TitledSingleSelectEnumSchemaSchema:()=>Da,ToolAnnotationsSchema:()=>yl,ToolChoiceSchema:()=>xl,ToolExecutionSchema:()=>_l,
ToolListChangedNotificationSchema:()=>wl,ToolResultContentSchema:()=>Ol,ToolSchema:()=>ja,ToolUseContentSchema:()=>ml,UnsubscribeRequestParamsSchema:()=>Wu,
UnsubscribeRequestSchema:()=>Xu,UntitledMultiSelectEnumSchemaSchema:()=>qa,UntitledSingleSelectEnumSchemaSchema:()=>Aa});var bt=e=>ba.safeParse(e).success,Mr=e=>$a.safeParse(e).success,_n=e=>zo.safeParse(e).success,$n=e=>wo.safeParse(e).success;var sr=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)&&e.resultType==="input_required";function Qv(e){if(e.params.ref.type!=="ref/prompt")throw new TypeError(`Expected CompleteRequestPrompt, but got ${e.params.
ref.type}`)}function ey(e){if(e.params.ref.type!=="ref/resource")throw new TypeError(`Expected CompleteRequestResourceTe\
mplate, but got ${e.params.ref.type}`)}var LS="x-mcp-header",zE=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/,wE=new Set(["string","integer","boolean"]);function ty(e){let t=[],
n=new Map,i,r=(a,s,c)=>{if(a===null||typeof a!="object")return;let u=a;if(LS in u){if(!c||s.length===0)return`${pd(s)}: \
x-mcp-header is only permitted on properties statically reachable via a chain of 'properties' keys (not under items, add\
itionalProperties, oneOf/anyOf/allOf/not, if/then/else, or $ref)`;let d=u[LS];if(typeof d!="string"||d.length===0)return`${pd(
s)}: x-mcp-header MUST be a non-empty string`;if(!zE.test(d))return`${pd(s)}: x-mcp-header '${d}' is not a valid RFC 911\
0 token (no spaces, control characters or HTTP delimiters)`;let f=typeof u.type=="string"?u.type:void 0;if(f===void 0||!wE.
has(f)){let _=`${pd(s)}: x-mcp-header is only permitted on primitive-typed properties (string, integer, boolean); got ${f??
"<none>"}`;if(f!=="number")return _;i??=_}let h=d.toLowerCase(),v=n.get(h);if(v!==void 0)return`x-mcp-header '${d}' is n\
ot case-insensitively unique (also declared as '${v}')`;n.set(h,d),t.push({path:s,headerName:d,type:f})}let l=u.properties;
if(l!==null&&typeof l=="object")for(let[d,f]of Object.entries(l)){let h=r(f,[...s,d],c);if(h!==void 0)return h}for(let d of kE){
let f=u[d];if(f===void 0)continue;let h=Array.isArray(f)?f:f!==null&&typeof f=="object"&&IE.has(d)?Object.values(f):[f];
for(let v of h){let _=r(v,[...s,`<${d}>`],!1);if(_!==void 0)return _}}},o=r(e,[],!0);return o!==void 0?{valid:!1,reason:i??
o}:i===void 0?{valid:!0,declarations:t}:{valid:!1,reason:i,declarations:t}}var kE=["items","prefixItems","contains","add\
itionalProperties","unevaluatedProperties","unevaluatedItems","propertyNames","patternProperties","dependentSchemas","on\
eOf","anyOf","allOf","not","if","then","else","$defs","definitions"],IE=new Set(["patternProperties","dependentSchemas",
"$defs","definitions"]);function pd(e){return e.length===0?"<root>":e.join(".")}var hd=-32020,lA=[{rung:"http-method",order:1,evaluatedAt:"edge",codes:[-32e3],conformance:[],rationale:"The modern era \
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
first with 400 / -32020, not by the earlier-ordered rung."}],fz={[te.ParseError]:400,[te.InvalidRequest]:400,[te.MethodNotFound]:404,
[te.UnsupportedProtocolVersion]:400,[te.MissingRequiredClientCapability]:400,[hd]:400};function fd(e,t,n,i,r){return{kind:"reject",rung:e,cell:t,httpStatus:n,code:i.code,message:i.message,...i.data!==void 0&&
{data:i.data},settled:r}}function ry(e){if(!$d(e))return!1;let t=Sd(e);if(t===void 0||!Do(t))return!1;let n=bn(e);return n!==void 0&&zd(n).length===
0}function ny(e,t){switch(e.reason){case"http-method":return fd("http-method","modern-only-method-not-allowed",405,new de(
-32e3,"Method not allowed."),!0);case"batch":return fd("jsonrpc-shape","modern-only-batch-not-supported",400,new de(te.InvalidRequest,
"Bad Request: JSON-RPC batches are not supported by this endpoint"),!0);case"response":return fd("jsonrpc-shape","modern\
-only-response-post",400,new de(te.InvalidRequest,"Bad Request: JSON-RPC responses cannot be posted to this endpoint"),!0);case"\
notification":return;case"initialize":case"no-claim":{let n=e.requestedVersion;return fd("era-classification","modern-on\
ly-missing-envelope",400,n===void 0?new de(te.UnsupportedProtocolVersion,"Unsupported protocol version: the request did \
not name a protocol version",{supported:[...t]}):new Mo({supported:[...t],requested:n}),!0)}}}function wd(e,t){return na(
e,t)}function Za(e){return new Set(e.flatMap(t=>Object.keys(t.shape)))}function Ao(e){if(e==null)return!1;let t=typeof e;
return t!=="object"&&t!=="function"||!("~standard"in e)?!1:typeof e["~standard"]?.validate=="function"}var VS=!1,Vv="dra\
ft-2020-12";function Sn(e,t="input"){let n=e["~standard"],i;if(n.jsonSchema)i=n.jsonSchema[t]({target:Vv});else if(n.vendor===
"zod"){if(!("_zod"in e))throw new Error("Schema appears to be from zod 3, which the SDK cannot convert to JSON Schema. U\
pgrade to zod >=4.2.0, or wrap your JSON Schema with fromJsonSchema().");VS||(VS=!0,console.warn("[mcp-sdk] Your zod ver\
sion does not implement `~standard.jsonSchema` (added in zod 4.2.0). Falling back to z.toJSONSchema(). Upgrade to zod >=\
4.2.0 to silence this warning.")),i=un(e,{target:Vv,io:t})}else throw new Error(`Schema library "${n.vendor}" does not i\
mplement StandardJSONSchemaV1 (\`~standard.jsonSchema\`). Upgrade to a version that does, or wrap your JSON Schema with fr\
omJsonSchema().`);if(t==="output")return i.type!==void 0?i:hz(i)?{type:"object",...i}:i;if(i.type!==void 0&&i.type!=="ob\
ject")throw new Error(`MCP tool and prompt schemas must describe objects (got type: ${JSON.stringify(i.type)}). Wrap you\
r schema in z.object({...}) or equivalent.`);return{type:"object",...i}}var RE=/^#\/(\$defs|definitions)\/([^/~%]+)$/;function hz(e,t=e){
if("properties"in e||"patternProperties"in e||"additionalProperties"in e||"required"in e)return!0;let n=typeof e.$ref=="\
string"&&RE.exec(e.$ref);if(n&&t[n[1]]?.[n[2]]?.type==="object")return!0;for(let i of["oneOf","anyOf","allOf"]){let r=e[i];
if(Array.isArray(r)&&r.length>0)return r.every(o=>o!==null&&typeof o=="object"&&(o.type==="object"||hz(o,"$id"in o?{}:t)))}
return!1}function PE(e){return e.path?.length?`${e.path.map(t=>String(typeof t=="object"?t.key:t)).join(".")}: ${e.message}`:
e.message}async function yn(e,t){let n=await e["~standard"].validate(t);return n.issues&&n.issues.length>0?{success:!1,error:n.
issues.map(i=>PE(i)).join(", ")}:{success:!0,data:n.value}}function EE(e){let t=un(e,{target:Vv,io:"input"});return typeof t.
pattern=="string"?t.pattern:void 0}var TE=/\\\.\\d\{(\d+)\}/;function xE(e){let t=TE.exec(e),n=[void 0,-1,0];return t&&n.
push(Number(t[1])),[!1,!0].flatMap(i=>[!1,!0].flatMap(r=>n.map(o=>Tt.datetime({local:i,offset:r,precision:o}))))}function OE(e,t){
let n;switch(e){case"email":n=[Yc()];break;case"uri":n=[vo()];break;case"date":n=[Tt.date()];break;case"date-time":n=xE(
t);break}return new Set(n.map(i=>EE(i)).filter(i=>i!==void 0))}function jE(e,t,n){return n!=="zod"?!0:OE(e,t).has(t)}function gz(e){
let t=Sn(e,"input"),n=t.properties||{},i=t.required||[];return Object.entries(n).map(([r,o])=>({name:r,description:o?.description,
required:i.includes(r)}))}function Ha(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function NE(e){try{return Sn(
e,"input")}catch(t){let n=t instanceof Error?t.message:String(t);throw new de(te.InvalidParams,`Elicitation requestedSch\
ema must describe an object with flat primitive properties: ${n}`)}}var CE=new Set(["$comment","deprecated","description",
"examples","readOnly","title","writeOnly"]);function oy(e){return CE.has(e)||e.startsWith("x-")}var AE=new Set(["$schema",
...Object.keys(jo.shape.requestedSchema.shape)]),ZS={string:Za([xo,Aa,Da,Ma]),number:Za([Oo]),integer:Za([Oo]),boolean:Za(
[Ca]),array:Za([qa,Ua])},DE=new Set(xo.shape.format.unwrap().options);function ME(e,t,n,i){if(!Ha(e))return e;let r=typeof e.
type=="string"&&Object.hasOwn(ZS,e.type)?ZS[e.type]:void 0;if(r===void 0)return e;let o={};for(let[a,s]of Object.entries(
e))r.has(a)||oy(a)?o[a]=s:a==="pattern"&&e.type==="string"&&typeof e.format=="string"?DE.has(e.format)?(typeof s!="strin\
g"||!jE(e.format,s,n))&&i.push(`${t}.${a}`):o[a]=s:i.push(`${t}.${a}`);return o}function qE(e,t){let n={},i=[];for(let[r,
o]of Object.entries(e))r==="properties"&&Ha(o)?n[r]=Object.fromEntries(Object.entries(o).map(([a,s])=>[a,ME(s,`propertie\
s.${a}`,t,i)])):AE.has(r)?n[r]=o:oy(r)||i.push(r);if(i.length>0)throw new de(te.InvalidParams,`Elicitation requestedSche\
ma contains unsupported JSON Schema constraint(s) after Standard Schema conversion: ${i.join(", ")}`);return n}function UE(e,t){
if(!Ha(e.properties))return t;let n=Object.entries(e.properties).filter(([,i])=>!wd(La,i).success).map(([i])=>`propertie\
s.${i}`);return n.length>0?n.join(", "):t}function Zv(e,t,n=""){return Array.isArray(e)&&Array.isArray(t)?e.flatMap((i,r)=>Zv(
i,t[r],`${n}[${r}]`)):!Ha(e)||!Ha(t)?[]:Object.entries(e).flatMap(([i,r])=>{let o=n?`${n}.${i}`:i;return Object.prototype.
hasOwnProperty.call(t,i)?Zv(r,t[i],o):oy(i)?[]:[o]})}function LE(e){if(!Ao(e.requestedSchema))return{...e,mode:"form",requestedSchema:e.
requestedSchema};let t=e.requestedSchema["~standard"].vendor,n=qE(NE(e.requestedSchema),t),i=wd(jo.shape.requestedSchema,
n);if(!i.success)throw new de(te.InvalidParams,`Elicitation requestedSchema only supports flat primitive properties (str\
ing, number, integer, boolean, and string enums): ${UE(n,i.error.message)}`);let r=Zv(n,i.data);if(r.length>0)throw new de(
te.InvalidParams,`Elicitation requestedSchema contains unsupported JSON Schema constraint(s) after Standard Schema conve\
rsion: ${r.join(", ")}`);let o=(i.data.required??[]).filter(a=>!Object.prototype.hasOwnProperty.call(i.data.properties,a));
if(o.length>0)throw new de(te.InvalidParams,`Elicitation requestedSchema lists required properties that are not defined \
in properties: ${o.join(", ")}`);return{...e,mode:"form",requestedSchema:i.data}}function VE(e){let t=e.inputRequests!==
void 0&&Object.keys(e.inputRequests).length>0,n=typeof e.requestState=="string";if(!t&&!n)throw new TypeError("inputRequ\
ired() requires at least one of inputRequests (with at least one entry) or requestState (spec: every InputRequiredResult\
 MUST include at least one of the two)");return{resultType:"input_required",...e.inputRequests!==void 0&&{inputRequests:e.
inputRequests},...e.requestState!==void 0&&{requestState:e.requestState}}}var ZE=Object.assign(VE,{elicit(e){try{return{
method:"elicitation/create",params:LE(e)}}catch(t){throw t instanceof de?new TypeError(t.message,{cause:t}):t}},elicitUrl(e){
return{method:"elicitation/create",params:{...e,mode:"url"}}},createMessage(e){return{method:"sampling/createMessage",params:e}},
listRoots(){return{method:"roots/list"}}});var vz=250;function yz(e,t){return`Multi-round-trip request '${e}' still required input after ${t} rounds (inputRequired\
.maxRounds)`}function _z(e,t){return new Promise((n,i)=>{if(t?.aborted){i(t.reason instanceof ye?t.reason:new ye(ze.RequestTimeout,
String(t.reason)));return}let r=setTimeout(()=>{t?.removeEventListener("abort",o),n()},e),o=()=>{clearTimeout(r),i(t?.reason instanceof
ye?t.reason:new ye(ze.RequestTimeout,String(t?.reason)))};t?.addEventListener("abort",o,{once:!0})})}function bz(e){let t=new AbortController,
n=()=>t.abort(e?.reason);return e?.addEventListener("abort",n,{once:!0}),e?.aborted&&t.abort(e.reason),{signal:t.signal,
abort:i=>t.abort(i),dispose:()=>e?.removeEventListener("abort",n)}}var FE=["AnnotationsSchema","AudioContentSchema","Bas\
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
ltiSelectEnumSchemaSchema","UntitledSingleSelectEnumSchemaSchema"],JE={IdJagTokenExchangeResponseSchema:Ov,OAuthClientInformationFullSchema:Nv,
OAuthClientInformationSchema:cd,OAuthClientMetadataSchema:sd,OAuthClientRegistrationErrorSchema:Cv,OAuthErrorResponseSchema:jv,
OAuthMetadataSchema:id,OAuthProtectedResourceMetadataSchema:Ev,OAuthTokenRevocationRequestSchema:Av,OAuthTokensSchema:xv,
OpenIdProviderDiscoveryMetadataSchema:Tv,OpenIdProviderMetadataSchema:ad},$z={},Sz={};function zz(e,t){let n=e.slice(0,-6);
$z[n]=t,Sz[n]=i=>t.safeParse(i).success}for(let e of FE)zz(e,SE[e]);for(let[e,t]of Object.entries(JE))zz(e,t);var HE=Object.
freeze($z),BE=Object.freeze(Sz);function KE(e){switch(e){case"initialize":case"notifications/initialized":return ar(void 0);case"\
server/discover":return ar(Ba);default:return}}var wz=6e4,GE=[nr,So,or,Er],WE=["inputResponses","requestState"];function FS(e,t){
let n=e.params;if(!Ja(n))return{message:e,lifted:{}};let i=n._meta,r=Ja(i)?GE.filter(c=>c in i):[],o=t==="request"?WE.filter(
c=>c in n):[];if(r.length===0&&o.length===0)return{message:e,lifted:{}};let a={},s={...n};if(r.length>0&&Ja(i)){let c={},
u={...i};for(let l of r)c[l]=i[l],delete u[l];a.envelope=c,Object.keys(u).length>0?s._meta=u:delete s._meta}for(let c of o)
c==="inputResponses"&&(a.inputResponses=s[c]),c==="requestState"&&(a.requestState=s[c]),delete s[c];return{message:{...e,
params:s},lifted:a}}function JS(e,t){let n=e.validateResult(t,void 0);if(!(!n.ok&&n.reason==="not-in-era"))return{"~stan\
dard":{version:1,vendor:"mcp-wire-codec",validate(i){let r=e.validateResult(t,i);return r.ok?{value:r.value}:{issues:[{message:r.
reason==="invalid"?r.message:`not-in-era: ${t}`}]}}}}}function Ka(e){return()=>e}var XE=Ka(void 0);function iy(e,t){return{
...e,mcpReq:{...e.mcpReq,requestState:Ka(t)}}}var kz;function ay(e,t){kz(e,t)}var sy=class{_transport;_requestMessageId=0;_requestHandlers=new Map;_customSchemaRequestMethods=new Set;_requestHandlerAbortControllers=new Map;_notificationHandlers=new Map;_responseHandlers=new Map;_progressHandlers=new Map;_timeoutInfo=new Map;_pendingDebouncedNotifications=new Set;_negotiatedProtocolVersion;static{
kz=(e,t)=>{e._negotiatedProtocolVersion=t}}_supportedProtocolVersions;onclose;onerror;fallbackRequestHandler;fallbackNotificationHandler;constructor(e){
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
i.abort(n)}}_onerror(e){this.onerror?.(e)}_onnotification(e,t){let{message:n}=FS(e,"notification"),i=this._negotiatedWireCodec();
if(t?.classification===void 0&&this._shouldDropInbound(e)==="drop")return;if(t?.classification!==void 0){let a=MS(t.classification);
if(a!==i.era){this._onerror(new Error(`Era mismatch on inbound notification '${n.method}': classified as ${a} but this i\
nstance serves ${i.era}`));return}}if(qv(n.method)&&!i.hasNotificationMethod(n.method))return;let r=this._notificationHandlers.
get(n.method),o=this.fallbackNotificationHandler;r===void 0&&o===void 0||Promise.resolve().then(()=>r===void 0?o(n):r(n,
i)).catch(a=>this._onerror(new Error(`Uncaught error in notification handler: ${a}`)))}_onrequest(e,t){let{message:n,lifted:i}=FS(
e,"request"),r=this._negotiatedWireCodec();if(t?.classification===void 0&&this._shouldDropInbound(e)==="drop"){this._onerror(
new Error(`Dropped inbound request '${e.method}': not servable on this connection's protocol era`));return}let o=this._transport,
a=(_,b,g)=>{let z={jsonrpc:"2.0",id:n.id,error:{code:_,message:b,...g!==void 0&&{data:g}}};o?.send(z).catch($=>this._onerror(
new Error(`Failed to send an error response: ${$}`)))};if(t?.classification!==void 0){let _=MS(t.classification);if(_!==
r.era){this._onerror(new Error(`Era mismatch on inbound request '${n.method}': classified as ${_} but this instance serv\
es ${r.era}`));let b=t.classification.revision??_;a(te.UnsupportedProtocolVersion,`Unsupported protocol version: ${b}`,{
supported:this._supportedProtocolVersions,requested:b});return}}if(Mv(n.method)&&!r.hasRequestMethod(n.method)&&!(qS(n.method)&&
this._customSchemaRequestMethods.has(n.method))){a(te.MethodNotFound,"Method not found");return}let s=this._requestHandlers.
get(n.method)??this.fallbackRequestHandler;if(s===void 0){a(te.MethodNotFound,"Method not found");return}let c=r.checkInboundEnvelope(
i);if(c!==void 0){a(te.InvalidParams,c);return}let u=(_,b)=>this._notificationViaCodec(this._resolveOutboundCodec(_.method),
_,{...b,relatedRequestId:n.id}),l=(_,b,g)=>this._requestWithSchemaViaCodec(this._resolveOutboundCodec(_.method),_,b,{...g,
relatedRequestId:n.id}),d=new AbortController;this._requestHandlerAbortControllers.set(n.id,d);let f=i.inputResponses===
void 0?void 0:YE(i.inputResponses),h={sessionId:o?.sessionId,mcpReq:{id:n.id,method:n.method,_meta:n.params?._meta,...i.
envelope!==void 0&&{envelope:i.envelope},...f!==void 0&&{inputResponses:f.accepted},...f!==void 0&&f.droppedKeys.length>
0&&{droppedInputResponseKeys:f.droppedKeys},requestState:i.requestState===void 0?XE:Ka(i.requestState),signal:d.signal,send:((_,b,g)=>{
let z=this._resolveOutboundCodec(_.method);if(this._assertOutboundRequestInEra(z,_.method),Ao(b))return l(_,b,g);let $=JS(
z,_.method);if($===void 0)throw new TypeError(`'${_.method}' is not a spec method; pass a result schema as the second ar\
gument to ctx.mcpReq.send().`);return l(_,$,b)}),notify:u},http:t?.authInfo?{authInfo:t.authInfo}:void 0},v=this.buildContext(
h,t);Promise.resolve().then(()=>s(n,v)).then(async _=>{if(d.signal.aborted)return;let b;try{b=r.encodeResult(n.method,_,
this._outboundServerInfo())}catch(z){this._onerror(new Error(`Failed to encode result for ${n.method}: ${z}`)),a(te.InternalError,
"Internal error");return}let g={result:b,jsonrpc:"2.0",id:n.id};await o?.send(g)},async _=>{if(d.signal.aborted)return;let b=Number.
isSafeInteger(_.code)?_.code:te.InternalError,g={jsonrpc:"2.0",id:n.id,error:{code:r.encodeErrorCode(b),message:_.message??
"Internal error",..._.data!==void 0&&{data:_.data}}};await o?.send(g)}).catch(_=>this._onerror(new Error(`Failed to send\
 response: ${_}`))).finally(()=>{this._requestHandlerAbortControllers.get(n.id)===d&&this._requestHandlerAbortControllers.
delete(n.id)})}_onprogress(e){let{progressToken:t,...n}=e.params,i=Number(t),r=this._progressHandlers.get(i);if(!r){this.
_onerror(new Error(`Received a progress notification for an unknown token: ${JSON.stringify(e)}`));return}let o=this._responseHandlers.
get(i),a=this._timeoutInfo.get(i);if(a&&o&&a.resetTimeoutOnProgress)try{this._resetTimeout(i)}catch(s){this._responseHandlers.
delete(i),this._progressHandlers.delete(i),this._cleanupTimeout(i),o(s);return}r(n)}_onresponse(e){let t=Number(e.id),n=this.
_responseHandlers.get(t);if(n===void 0){this._onerror(new Error(`Received a response for an unknown message ID: ${JSON.stringify(
e)}`));return}this._responseHandlers.delete(t),this._cleanupTimeout(t),this._progressHandlers.delete(t),_n(e)?n(e):n(de.
fromError(e.error.code,e.error.message,e.error.data))}get transport(){return this._transport}async close(){await this._transport?.
close()}request(e,t,n){let i=this._resolveOutboundCodec(e.method);if(Ao(t))return qS(e.method)||this._assertOutboundRequestInEra(
i,e.method),this._requestWithSchemaViaCodec(i,e,t,n);this._assertOutboundRequestInEra(i,e.method);let r=JS(i,e.method);if(r===
void 0)throw new TypeError(`'${e.method}' is not a spec method; pass a result schema as the second argument to request()\
.`);return this._requestWithSchemaViaCodec(i,e,r,t)}_negotiatedWireCodec(){return ar(this._negotiatedProtocolVersion)}_wireCodec(){
return this._negotiatedWireCodec()}_resolveOutboundCodec(e){if(this._negotiatedProtocolVersion===void 0){let t=KE(e);if(t)
return t}return this._negotiatedWireCodec()}_assertOutboundRequestInEra(e,t){if(Mv(t)&&!e.hasRequestMethod(t))throw new ye(
ze.MethodNotSupportedByProtocolVersion,`Method '${t}' is not supported by the negotiated protocol version (wire era ${e.
era})`,{method:t,era:e.era})}_requestWithSchema(e,t,n){let i=this._resolveOutboundCodec(e.method);return this._assertOutboundRequestInEra(
i,e.method),this._requestWithSchemaViaCodec(i,e,t,n)}_requestWithSchemaViaCodec(e,t,n,i){let{relatedRequestId:r,resumptionToken:o,
onresumptiontoken:a,headers:s}=i??{},c=Date.now(),u,l;return new Promise((d,f)=>{let h=I=>{f(I)};if(!this._transport){h(
new Error("Not connected"));return}if(this._options?.enforceStrictCapabilities===!0)try{this.assertCapabilityForMethod(t.
method)}catch(I){h(I);return}if(i?.signal?.aborted){let I=i.signal.reason;throw I instanceof ye?I:new ye(ze.RequestTimeout,
String(I))}let v=e.era===Ba&&this._transport.hasPerRequestStream===!0?new AbortController:void 0,_=this._requestMessageId++;
l=_;let b={...t,jsonrpc:"2.0",id:_};i?.onprogress&&(this._progressHandlers.set(_,i.onprogress),b.params={...t.params,_meta:{
...t.params?._meta,progressToken:_}});let g=this._envelopeOutbound(b),z=!1,$=I=>{z||(this._progressHandlers.delete(_),v===
void 0?t.method!=="initialize"&&this._transport?.send(this._envelopeOutbound({jsonrpc:"2.0",method:"notifications/cancel\
led",params:{requestId:_,reason:String(I)}}),{relatedRequestId:r,resumptionToken:o,onresumptiontoken:a}).catch(S=>this._onerror(
new Error(`Failed to send cancellation: ${S}`))):v.abort(),f(I instanceof ye?I:new ye(ze.RequestTimeout,String(I))))};this.
_responseHandlers.set(_,I=>{if(i?.signal?.aborted)return;if(z=!0,I instanceof Error)return f(I);let S;try{S=e.decodeResult(
t.method,I.result)}catch(C){return f(C instanceof Error?C:new Error(String(C)))}if(S.kind==="invalid")return f(S.error);
if(S.kind==="input_required"){if(i?.allowInputRequired===!0)return d(QE(S));let C={codec:e,request:t,resultSchema:n,options:i,
flowStartedAt:c,retry:(V,D)=>this._requestWithSchemaViaCodec(e,V===void 0?{method:t.method}:{method:t.method,params:V},n,
D)};return d(this._resolveNonCompleteResult(S,C))}let R=S.result;yn(n,R).then(C=>{C.success?d(C.data):f(new ye(ze.InvalidResult,
`Invalid result for ${t.method}: ${C.error}`))},f)}),u=()=>$(i?.signal?.reason),i?.signal?.addEventListener("abort",u,{once:!0});
let P=i?.timeout??wz,O=()=>$(new ye(ze.RequestTimeout,"Request timed out",{timeout:P}));this._setupTimeout(_,P,i?.maxTotalTimeout,
O,i?.resetTimeoutOnProgress??!1),this._transport.send(g,{relatedRequestId:r,resumptionToken:o,onresumptiontoken:a,headers:s,
requestSignal:v?.signal}).catch(I=>{this._progressHandlers.delete(_),f(I)})}).finally(()=>{u&&i?.signal?.removeEventListener(
"abort",u),l!==void 0&&(this._responseHandlers.delete(l),this._cleanupTimeout(l))})}async notification(e,t){return await this.
_notificationViaCodec(this._resolveOutboundCodec(e.method),e,t)}async _notificationViaCodec(e,t,n){if(!this._transport)throw new ye(
ze.NotConnected,"Not connected");if(qv(t.method)&&!e.hasNotificationMethod(t.method))throw new ye(ze.MethodNotSupportedByProtocolVersion,
`Notification '${t.method}' is not supported by the negotiated protocol version (wire era ${e.era})`,{method:t.method,era:e.
era});this.assertNotificationCapability(t.method);let i=this._envelopeOutbound({jsonrpc:"2.0",...t});if((this._options?.
debouncedNotificationMethods??[]).includes(t.method)&&!t.params&&n?.relatedRequestId===void 0){if(this._pendingDebouncedNotifications.
has(t.method))return;this._pendingDebouncedNotifications.add(t.method),Promise.resolve().then(()=>{this._pendingDebouncedNotifications.
delete(t.method),this._transport&&this._transport?.send(i,n).catch(r=>this._onerror(r))});return}await this._transport.send(
i,n)}setRequestHandler(e,t,n){this.assertRequestHandlerCapability(e);let i;if(typeof t=="function"){if(!Mv(e))throw new TypeError(
`'${e}' is not a spec request method; pass schemas as the second argument to setRequestHandler().`);i=(r,o)=>{let a=this.
_negotiatedWireCodec(),s=a.validateRequest(e,r);if(!s.ok&&s.reason==="not-in-era"&&(s=a.validateInputRequest(e,r)),!s.ok)
throw s.reason==="not-in-era"?new de(te.InternalError,`No wire schema for ${e} in the resolved era`):new Error(s.message);
return Promise.resolve(t(s.value,o))}}else if(n)i=async(r,o)=>{let a=await yn(t.params,{...r.params});if(!a.success)throw new de(
te.InvalidParams,`Invalid params for ${e}: ${a.error}`);return n(a.data,o)};else throw new TypeError("setRequestHandler:\
 handler is required");typeof t=="function"?this._customSchemaRequestMethods.delete(e):this._customSchemaRequestMethods.
add(e),this._requestHandlers.set(e,this._wrapHandler(e,i))}_wrapHandler(e,t){return t}_outboundServerInfo(){}removeRequestHandler(e){
this._requestHandlers.delete(e),this._customSchemaRequestMethods.delete(e)}assertCanSetRequestHandler(e){if(this._requestHandlers.
has(e))throw new Error(`A request handler for ${e} already exists, which would be overridden`)}setNotificationHandler(e,t,n){
if(typeof t=="function"){if(!qv(e))throw new TypeError(`'${e}' is not a spec notification method; pass schemas as the se\
cond argument to setNotificationHandler().`);this._notificationHandlers.set(e,(i,r)=>{let o=r.validateNotification(e,i);
if(!o.ok)throw o.reason==="not-in-era"?new de(te.InternalError,`No wire schema for ${e} in the resolved era`):new Error(
o.message);return Promise.resolve(t(o.value))});return}if(!n)throw new TypeError("setNotificationHandler: handler is req\
uired");this._notificationHandlers.set(e,async i=>{let r=await yn(t.params,{...i.params});if(!r.success)throw new de(te.
InvalidParams,`Invalid params for notification ${e}: ${r.error}`);await n(r.data,i)})}removeNotificationHandler(e){this.
_notificationHandlers.delete(e)}};function Ja(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function cy(e,t){
let n={...e};for(let i in t){let r=i,o=t[r];if(o===void 0)continue;let a=n[r];n[r]=Ja(a)&&Ja(o)?{...a,...o}:o}return n}function HS(e){
return typeof e=="object"&&e!==null&&!Array.isArray(e)}function YE(e){let t={},n=[];if(!HS(e))return{accepted:t,droppedKeys:n};
for(let[i,r]of Object.entries(e)){if(!HS(r)||"method"in r||"result"in r){n.push(i);continue}t[i]=r}return{accepted:t,droppedKeys:n}}
function QE(e){return{resultType:"input_required",inputRequests:e.inputRequests,...e.requestState!==void 0&&{requestState:e.
requestState},...e._meta!==void 0&&{_meta:e._meta}}}var eT=G((e=>{var t=/; *([!#$%&'*+.^_`|~0-9A-Za-z-]+) *= *("(?:[\u000b\u0020\u0021\u0023-\u005b\u005d-\u007e\u0080-\u00ff]|\\[\u000b\u0020-\u00ff])*"|[!#$%&'*+.^_`|~0-9A-Za-z-]+) */g,
n=/\\([\u000b\u0020-\u00ff])/g,i=/^[!#$%&'*+.^_`|~0-9A-Za-z-]+\/[!#$%&'*+.^_`|~0-9A-Za-z-]+$/;e.parse=r;function r(s){if(!s)
throw new TypeError("argument string is required");var c=typeof s=="object"?o(s):s;if(typeof c!="string")throw new TypeError(
"argument string is required to be a string");var u=c.indexOf(";"),l=u!==-1?c.slice(0,u).trim():c.trim();if(!i.test(l))throw new TypeError(
"invalid media type");var d=new a(l.toLowerCase());if(u!==-1){var f,h,v;for(t.lastIndex=u;h=t.exec(c);){if(h.index!==u)throw new TypeError(
"invalid parameter format");u+=h[0].length,f=h[1].toLowerCase(),v=h[2],v.charCodeAt(0)===34&&(v=v.slice(1,-1),v.indexOf(
"\\")!==-1&&(v=v.replace(n,"$1"))),d.parameters[f]=v}if(u!==c.length)throw new TypeError("invalid parameter format")}return d}
function o(s){var c;if(typeof s.getHeader=="function"?c=s.getHeader("content-type"):typeof s.headers=="object"&&(c=s.headers&&
s.headers["content-type"]),typeof c!="string")throw new TypeError("content-type header is missing from object");return c}
function a(s){this.parameters=Object.create(null),this.type=s}})),dA=hs(eT(),1);var Iz=10*1024*1024,uy=class{_buffer;_maxBufferSize;constructor(e){this._maxBufferSize=e?.maxBufferSize??Iz}append(e){if((this.
_buffer?.length??0)+e.length>this._maxBufferSize)throw this.clear(),new Error(`ReadBuffer exceeded maximum size of ${this.
_maxBufferSize} bytes`);this._buffer=this._buffer?Buffer.concat([this._buffer,e]):e}readMessage(){for(;this._buffer;){let e=this.
_buffer.indexOf(`
`);if(e===-1)return null;let t=this._buffer.toString("utf8",0,e).replace(/\r$/,"");this._buffer=this._buffer.subarray(e+
1);try{return Rz(t)}catch(n){if(n instanceof SyntaxError)continue;throw n}}return null}clear(){this._buffer=void 0}};function Rz(e){
return Sa.parse(JSON.parse(e))}function ly(e){return JSON.stringify(e)+`
`}var tT=/^[A-Za-z0-9._-]{1,128}$/;function rT(e){let t=[];if(e.length===0)return{isValid:!1,warnings:["Tool name cannot\
 be empty"]};if(e.length>128)return{isValid:!1,warnings:[`Tool name exceeds maximum length of 128 characters (current: ${e.
length})`]};if(e.includes(" ")&&t.push("Tool name contains spaces, which may cause parsing issues"),e.includes(",")&&t.push(
"Tool name contains commas, which may cause parsing issues"),(e.startsWith("-")||e.endsWith("-"))&&t.push("Tool name sta\
rts or ends with a dash, which may cause parsing issues in some contexts"),(e.startsWith(".")||e.endsWith("."))&&t.push(
"Tool name starts or ends with a dot, which may cause parsing issues in some contexts"),!tT.test(e)){let n=[...e].filter(
i=>!/[A-Za-z0-9._-]/.test(i)).filter((i,r,o)=>o.indexOf(i)===r);return t.push(`Tool name contains invalid characters: ${n.
map(i=>`"${i}"`).join(", ")}`,"Allowed characters are: A-Z, a-z, 0-9, underscore (_), dash (-), and dot (.)"),{isValid:!1,
warnings:t}}return{isValid:!0,warnings:t}}function nT(e,t){if(t.length>0){console.warn(`Tool name validation warning for\
 "${e}":`);for(let n of t)console.warn(`  - ${n}`);console.warn("Tool registration will proceed, but this may cause comp\
atibility issues."),console.warn("Consider updating the tool name to conform to the MCP tool naming standard."),console.
warn("See SEP: Specify Format for Tool Names (https://github.com/modelcontextprotocol/modelcontextprotocol/issues/986) f\
or more details.")}}function dy(e){let t=rT(e);return nT(e,t.warnings),t.isValid}function oT(e){return typeof e=="object"&&e!==null&&"_zod"in e}function iT(e){return typeof e=="object"&&e!==null&&!("_z\
od"in e)&&"_def"in e&&typeof e._def?.typeName=="string"}function aT(e){if(typeof e!="object"||e===null||Ao(e))return!1;let t=Object.
getPrototypeOf(e);return t!==Object.prototype&&t!==null?!1:Object.values(e).every(n=>oT(n))}function kd(e){if(e!==void 0){
if(aT(e))return T(e);if(typeof e=="object"&&e!==null&&!Ao(e)&&Object.values(e).some(t=>iT(t)))throw new TypeError("Raw-s\
hape inputSchema/outputSchema/argsSchema fields must be Zod v4 schemas. Got a Zod v3 field schema. Import from `zod/v4` \
(or upgrade your zod import), or wrap with `z.object({...})` yourself.");if(!Ao(e))throw new TypeError("inputSchema/outp\
utSchema/argsSchema must be a Standard Schema (e.g. z.object({...})) or a raw Zod shape ({ field: z.string() }).");return e}}var Rd=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.regexpCode=e.getEsmExportName=e.getProperty=e.safeStringify=
e.stringify=e.strConcat=e.addCodeArg=e.str=e._=e.nil=e._Code=e.Name=e.IDENTIFIER=e._CodeOrName=void 0;var t=class{};e._CodeOrName=
t,e.IDENTIFIER=/^[a-z$_][a-z$_0-9]*$/i;var n=class extends t{constructor(g){if(super(),!e.IDENTIFIER.test(g))throw new Error(
"CodeGen: name must be a valid identifier");this.str=g}toString(){return this.str}emptyStr(){return!1}get names(){return{
[this.str]:1}}};e.Name=n;var i=class extends t{constructor(g){super(),this._items=typeof g=="string"?[g]:g}toString(){return this.
str}emptyStr(){if(this._items.length>1)return!1;let g=this._items[0];return g===""||g==='""'}get str(){var g;return(g=this.
_str)!==null&&g!==void 0?g:this._str=this._items.reduce((z,$)=>`${z}${$}`,"")}get names(){var g;return(g=this._names)!==
null&&g!==void 0?g:this._names=this._items.reduce((z,$)=>($ instanceof n&&(z[$.str]=(z[$.str]||0)+1),z),{})}};e._Code=i,
e.nil=new i("");function r(g,...z){let $=[g[0]],P=0;for(;P<z.length;)s($,z[P]),$.push(g[++P]);return new i($)}e._=r;let o=new i(
"+");function a(g,...z){let $=[h(g[0])],P=0;for(;P<z.length;)$.push(o),s($,z[P]),$.push(o,h(g[++P]));return c($),new i($)}
e.str=a;function s(g,z){z instanceof i?g.push(...z._items):z instanceof n?g.push(z):g.push(d(z))}e.addCodeArg=s;function c(g){
let z=1;for(;z<g.length-1;){if(g[z]===o){let $=u(g[z-1],g[z+1]);if($!==void 0){g.splice(z-1,3,$);continue}g[z++]="+"}z++}}
function u(g,z){if(z==='""')return g;if(g==='""')return z;if(typeof g=="string")return z instanceof n||g[g.length-1]!=='\
"'?void 0:typeof z!="string"?`${g.slice(0,-1)}${z}"`:z[0]==='"'?g.slice(0,-1)+z.slice(1):void 0;if(typeof z=="string"&&z[0]===
'"'&&!(g instanceof n))return`"${g}${z.slice(1)}`}function l(g,z){return z.emptyStr()?g:g.emptyStr()?z:a`${g}${z}`}e.strConcat=
l;function d(g){return typeof g=="number"||typeof g=="boolean"||g===null?g:h(Array.isArray(g)?g.join(","):g)}function f(g){
return new i(h(g))}e.stringify=f;function h(g){return JSON.stringify(g).replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\
\\u2029")}e.safeStringify=h;function v(g){return typeof g=="string"&&e.IDENTIFIER.test(g)?new i(`.${g}`):r`[${g}]`}e.getProperty=
v;function _(g){if(typeof g=="string"&&e.IDENTIFIER.test(g))return new i(`${g}`);throw new Error(`CodeGen: invalid expor\
t name: ${g}, use explicit $id name mapping`)}e.getEsmExportName=_;function b(g){return new i(g.toString())}e.regexpCode=
b})),Pz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.ValueScope=e.ValueScopeName=e.Scope=e.varKinds=e.UsedValueState=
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
var l;if(u.ref===void 0)throw new Error("CodeGen: ref must be passed in value");let d=this.toName(c),{prefix:f}=d,h=(l=u.
key)!==null&&l!==void 0?l:u.ref,v=this._values[f];if(v){let g=v.get(h);if(g)return g}else v=this._values[f]=new Map;v.set(
h,d);let _=this._scope[f]||(this._scope[f]=[]),b=_.length;return _[b]=u.ref,d.setValue(u,{property:f,itemIndex:b}),d}getValue(c,u){
let l=this._values[c];if(l)return l.get(u)}scopeRefs(c,u=this._values){return this._reduceValues(u,l=>{if(l.scopePath===
void 0)throw new Error(`CodeGen: name "${l}" has no value`);return(0,t._)`${c}${l.scopePath}`})}scopeCode(c=this._values,u,l){
return this._reduceValues(c,d=>{if(d.value===void 0)throw new Error(`CodeGen: name "${d}" has no value`);return d.value.
code},u,l)}_reduceValues(c,u,l={},d){let f=t.nil;for(let h in c){let v=c[h];if(!v)continue;let _=l[h]=l[h]||new Map;v.forEach(
b=>{if(_.has(b))return;_.set(b,i.Started);let g=u(b);if(g){let z=this.opts.es5?e.varKinds.var:e.varKinds.const;f=(0,t._)`${f}${z} ${b} = ${g};${this.
opts._n}`}else if(g=d?.(b))f=(0,t._)`${f}${g}${this.opts._n}`;else throw new n(b);_.set(b,i.Completed)})}return f}};e.ValueScope=
s})),$e=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.or=e.and=e.not=e.CodeGen=e.operators=e.varKinds=e.ValueScopeName=
e.ValueScope=e.Scope=e.Name=e.regexpCode=e.stringify=e.getProperty=e.nil=e.strConcat=e.str=e._=void 0;let t=Rd(),n=Pz();
var i=Rd();Object.defineProperty(e,"_",{enumerable:!0,get:function(){return i._}}),Object.defineProperty(e,"str",{enumerable:!0,
get:function(){return i.str}}),Object.defineProperty(e,"strConcat",{enumerable:!0,get:function(){return i.strConcat}}),Object.
defineProperty(e,"nil",{enumerable:!0,get:function(){return i.nil}}),Object.defineProperty(e,"getProperty",{enumerable:!0,
get:function(){return i.getProperty}}),Object.defineProperty(e,"stringify",{enumerable:!0,get:function(){return i.stringify}}),
Object.defineProperty(e,"regexpCode",{enumerable:!0,get:function(){return i.regexpCode}}),Object.defineProperty(e,"Name",
{enumerable:!0,get:function(){return i.Name}});var r=Pz();Object.defineProperty(e,"Scope",{enumerable:!0,get:function(){
return r.Scope}}),Object.defineProperty(e,"ValueScope",{enumerable:!0,get:function(){return r.ValueScope}}),Object.defineProperty(
e,"ValueScopeName",{enumerable:!0,get:function(){return r.ValueScopeName}}),Object.defineProperty(e,"varKinds",{enumerable:!0,
get:function(){return r.varKinds}}),e.operators={GT:new t._Code(">"),GTE:new t._Code(">="),LT:new t._Code("<"),LTE:new t.
_Code("<="),EQ:new t._Code("==="),NEQ:new t._Code("!=="),NOT:new t._Code("!"),OR:new t._Code("||"),AND:new t._Code("&&"),
ADD:new t._Code("+")};var o=class{optimizeNodes(){return this}optimizeNames(p,y){return this}},a=class extends o{constructor(p,y,k){
super(),this.varKind=p,this.name=y,this.rhs=k}render({es5:p,_n:y}){let k=p?n.varKinds.var:this.varKind,x=this.rhs===void 0?
"":` = ${this.rhs}`;return`${k} ${this.name}${x};`+y}optimizeNames(p,y){if(p[this.name.str])return this.rhs&&(this.rhs=re(
this.rhs,p,y)),this}get names(){return this.rhs instanceof t._CodeOrName?this.rhs.names:{}}},s=class extends o{constructor(p,y,k){
super(),this.lhs=p,this.rhs=y,this.sideEffects=k}render({_n:p}){return`${this.lhs} = ${this.rhs};`+p}optimizeNames(p,y){
if(!(this.lhs instanceof t.Name&&!p[this.lhs.str]&&!this.sideEffects))return this.rhs=re(this.rhs,p,y),this}get names(){
return ee(this.lhs instanceof t.Name?{}:{...this.lhs.names},this.rhs)}},c=class extends s{constructor(p,y,k,x){super(p,k,
x),this.op=y}render({_n:p}){return`${this.lhs} ${this.op}= ${this.rhs};`+p}},u=class extends o{constructor(p){super(),this.
label=p,this.names={}}render({_n:p}){return`${this.label}:`+p}},l=class extends o{constructor(p){super(),this.label=p,this.
names={}}render({_n:p}){return`break${this.label?` ${this.label}`:""};`+p}},d=class extends o{constructor(p){super(),this.
error=p}render({_n:p}){return`throw ${this.error};`+p}get names(){return this.error.names}},f=class extends o{constructor(p){
super(),this.code=p}render({_n:p}){return`${this.code};`+p}optimizeNodes(){return`${this.code}`?this:void 0}optimizeNames(p,y){
return this.code=re(this.code,p,y),this}get names(){return this.code instanceof t._CodeOrName?this.code.names:{}}},h=class extends o{constructor(p=[]){
super(),this.nodes=p}render(p){return this.nodes.reduce((y,k)=>y+k.render(p),"")}optimizeNodes(){let{nodes:p}=this,y=p.length;
for(;y--;){let k=p[y].optimizeNodes();Array.isArray(k)?p.splice(y,1,...k):k?p[y]=k:p.splice(y,1)}return p.length>0?this:
void 0}optimizeNames(p,y){let{nodes:k}=this,x=k.length;for(;x--;){let H=k[x];H.optimizeNames(p,y)||(ge(p,H.names),k.splice(
x,1))}return k.length>0?this:void 0}get names(){return this.nodes.reduce((p,y)=>Z(p,y.names),{})}},v=class extends h{render(p){
return"{"+p._n+super.render(p)+"}"+p._n}},_=class extends h{},b=class extends v{};b.kind="else";var g=class Id extends v{constructor(y,k){
super(k),this.condition=y}render(y){let k=`if(${this.condition})`+super.render(y);return this.else&&(k+="else "+this.else.
render(y)),k}optimizeNodes(){super.optimizeNodes();let y=this.condition;if(y===!0)return this.nodes;let k=this.else;if(k){
let x=k.optimizeNodes();k=this.else=Array.isArray(x)?new b(x):x}if(k)return y===!1?k instanceof Id?k:k.nodes:this.nodes.
length?this:new Id(Te(y),k instanceof Id?[k]:k.nodes);if(!(y===!1||!this.nodes.length))return this}optimizeNames(y,k){var x;
if(this.else=(x=this.else)===null||x===void 0?void 0:x.optimizeNames(y,k),!!(super.optimizeNames(y,k)||this.else))return this.
condition=re(this.condition,y,k),this}get names(){let y=super.names;return ee(y,this.condition),this.else&&Z(y,this.else.
names),y}};g.kind="if";var z=class extends v{};z.kind="for";var $=class extends z{constructor(p){super(),this.iteration=
p}render(p){return`for(${this.iteration})`+super.render(p)}optimizeNames(p,y){if(super.optimizeNames(p,y))return this.iteration=
re(this.iteration,p,y),this}get names(){return Z(super.names,this.iteration.names)}},P=class extends z{constructor(p,y,k,x){
super(),this.varKind=p,this.name=y,this.from=k,this.to=x}render(p){let y=p.es5?n.varKinds.var:this.varKind,{name:k,from:x,
to:H}=this;return`for(${y} ${k}=${x}; ${k}<${H}; ${k}++)`+super.render(p)}get names(){return ee(ee(super.names,this.from),
this.to)}},O=class extends z{constructor(p,y,k,x){super(),this.loop=p,this.varKind=y,this.name=k,this.iterable=x}render(p){
return`for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})`+super.render(p)}optimizeNames(p,y){if(super.optimizeNames(
p,y))return this.iterable=re(this.iterable,p,y),this}get names(){return Z(super.names,this.iterable.names)}},I=class extends v{constructor(p,y,k){
super(),this.name=p,this.args=y,this.async=k}render(p){return`${this.async?"async ":""}function ${this.name}(${this.args}\
)`+super.render(p)}};I.kind="func";var S=class extends h{render(p){return"return "+super.render(p)}};S.kind="return";var R=class extends v{render(p){
let y="try"+super.render(p);return this.catch&&(y+=this.catch.render(p)),this.finally&&(y+=this.finally.render(p)),y}optimizeNodes(){
var p,y;return super.optimizeNodes(),(p=this.catch)===null||p===void 0||p.optimizeNodes(),(y=this.finally)===null||y===void 0||
y.optimizeNodes(),this}optimizeNames(p,y){var k,x;return super.optimizeNames(p,y),(k=this.catch)===null||k===void 0||k.optimizeNames(
p,y),(x=this.finally)===null||x===void 0||x.optimizeNames(p,y),this}get names(){let p=super.names;return this.catch&&Z(p,
this.catch.names),this.finally&&Z(p,this.finally.names),p}},C=class extends v{constructor(p){super(),this.error=p}render(p){
return`catch(${this.error})`+super.render(p)}};C.kind="catch";var V=class extends v{render(p){return"finally"+super.render(
p)}};V.kind="finally";var D=class{constructor(p,y={}){this._values={},this._blockStarts=[],this._constants={},this.opts=
{...y,_n:y.lines?`
`:""},this._extScope=p,this._scope=new n.Scope({parent:p}),this._nodes=[new _]}toString(){return this._root.render(this.
opts)}name(p){return this._scope.name(p)}scopeName(p){return this._extScope.name(p)}scopeValue(p,y){let k=this._extScope.
value(p,y);return(this._values[k.prefix]||(this._values[k.prefix]=new Set)).add(k),k}getScopeValue(p,y){return this._extScope.
getValue(p,y)}scopeRefs(p){return this._extScope.scopeRefs(p,this._values)}scopeCode(){return this._extScope.scopeCode(this.
_values)}_def(p,y,k,x){let H=this._scope.toName(y);return k!==void 0&&x&&(this._constants[H.str]=k),this._leafNode(new a(
p,H,k)),H}const(p,y,k){return this._def(n.varKinds.const,p,y,k)}let(p,y,k){return this._def(n.varKinds.let,p,y,k)}var(p,y,k){
return this._def(n.varKinds.var,p,y,k)}assign(p,y,k){return this._leafNode(new s(p,y,k))}add(p,y){return this._leafNode(
new c(p,e.operators.ADD,y))}code(p){return typeof p=="function"?p():p!==t.nil&&this._leafNode(new f(p)),this}object(...p){
let y=["{"];for(let[k,x]of p)y.length>1&&y.push(","),y.push(k),(k!==x||this.opts.es5)&&(y.push(":"),(0,t.addCodeArg)(y,x));
return y.push("}"),new t._Code(y)}if(p,y,k){if(this._blockNode(new g(p)),y&&k)this.code(y).else().code(k).endIf();else if(y)
this.code(y).endIf();else if(k)throw new Error('CodeGen: "else" body without "then" body');return this}elseIf(p){return this.
_elseNode(new g(p))}else(){return this._elseNode(new b)}endIf(){return this._endBlockNode(g,b)}_for(p,y){return this._blockNode(
p),y&&this.code(y).endFor(),this}for(p,y){return this._for(new $(p),y)}forRange(p,y,k,x,H=this.opts.es5?n.varKinds.var:n.
varKinds.let){let Y=this._scope.toName(p);return this._for(new P(H,Y,y,k),()=>x(Y))}forOf(p,y,k,x=n.varKinds.const){let H=this.
_scope.toName(p);if(this.opts.es5){let Y=y instanceof t.Name?y:this.var("_arr",y);return this.forRange("_i",0,(0,t._)`${Y}.length`,
Q=>{this.var(H,(0,t._)`${Y}[${Q}]`),k(H)})}return this._for(new O("of",x,H,y),()=>k(H))}forIn(p,y,k,x=this.opts.es5?n.varKinds.
var:n.varKinds.const){if(this.opts.ownProperties)return this.forOf(p,(0,t._)`Object.keys(${y})`,k);let H=this._scope.toName(
p);return this._for(new O("in",x,H,y),()=>k(H))}endFor(){return this._endBlockNode(z)}label(p){return this._leafNode(new u(
p))}break(p){return this._leafNode(new l(p))}return(p){let y=new S;if(this._blockNode(y),this.code(p),y.nodes.length!==1)
throw new Error('CodeGen: "return" should have one node');return this._endBlockNode(S)}try(p,y,k){if(!y&&!k)throw new Error(
'CodeGen: "try" without "catch" and "finally"');let x=new R;if(this._blockNode(x),this.code(p),y){let H=this.name("e");this.
_currNode=x.catch=new C(H),y(H)}return k&&(this._currNode=x.finally=new V,this.code(k)),this._endBlockNode(C,V)}throw(p){
return this._leafNode(new d(p))}block(p,y){return this._blockStarts.push(this._nodes.length),p&&this.code(p).endBlock(y),
this}endBlock(p){let y=this._blockStarts.pop();if(y===void 0)throw new Error("CodeGen: not in self-balancing block");let k=this.
_nodes.length-y;if(k<0||p!==void 0&&k!==p)throw new Error(`CodeGen: wrong number of nodes: ${k} vs ${p} expected`);return this.
_nodes.length=y,this}func(p,y=t.nil,k,x){return this._blockNode(new I(p,y,k)),x&&this.code(x).endFunc(),this}endFunc(){return this.
_endBlockNode(I)}optimize(p=1){for(;p-- >0;)this._root.optimizeNodes(),this._root.optimizeNames(this._root.names,this._constants)}_leafNode(p){
return this._currNode.nodes.push(p),this}_blockNode(p){this._currNode.nodes.push(p),this._nodes.push(p)}_endBlockNode(p,y){
let k=this._currNode;if(k instanceof p||y&&k instanceof y)return this._nodes.pop(),this;throw new Error(`CodeGen: not in\
 block "${y?`${p.kind}/${y.kind}`:p.kind}"`)}_elseNode(p){let y=this._currNode;if(!(y instanceof g))throw new Error('Cod\
eGen: "else" without "if"');return this._currNode=y.else=p,this}get _root(){return this._nodes[0]}get _currNode(){let p=this.
_nodes;return p[p.length-1]}set _currNode(p){let y=this._nodes;y[y.length-1]=p}};e.CodeGen=D;function Z(p,y){for(let k in y)
p[k]=(p[k]||0)+(y[k]||0);return p}function ee(p,y){return y instanceof t._CodeOrName?Z(p,y.names):p}function re(p,y,k){if(p instanceof
t.Name)return x(p);if(!H(p))return p;return new t._Code(p._items.reduce((Y,Q)=>(Q instanceof t.Name&&(Q=x(Q)),Q instanceof
t._Code?Y.push(...Q._items):Y.push(Q),Y),[]));function x(Y){let Q=k[Y.str];return Q===void 0||y[Y.str]!==1?Y:(delete y[Y.
str],Q)}function H(Y){return Y instanceof t._Code&&Y._items.some(Q=>Q instanceof t.Name&&y[Q.str]===1&&k[Q.str]!==void 0)}}
function ge(p,y){for(let k in y)p[k]=(p[k]||0)-(y[k]||0)}function Te(p){return typeof p=="boolean"||typeof p=="number"||
p===null?!p:(0,t._)`!${w(p)}`}e.not=Te;let Ie=U(e.operators.AND);function xe(...p){return p.reduce(Ie)}e.and=xe;let Se=U(
e.operators.OR);function j(...p){return p.reduce(Se)}e.or=j;function U(p){return(y,k)=>y===t.nil?k:k===t.nil?y:(0,t._)`${w(
y)} ${p} ${w(k)}`}function w(p){return p instanceof t.Name?p:(0,t._)`(${p})`}})),Ee=G((e=>{Object.defineProperty(e,"__es\
Module",{value:!0}),e.checkStrictMode=e.getErrorPath=e.Type=e.useFunc=e.setEvaluated=e.evaluatedPropsToName=e.mergeEvaluated=
e.eachItem=e.unescapeJsonPointer=e.escapeJsonPointer=e.escapeFragment=e.unescapeFragment=e.schemaRefOrVal=e.schemaHasRulesButRef=
e.schemaHasRules=e.checkUnknownRules=e.alwaysValidSchema=e.toHash=void 0;let t=$e(),n=Rd();function i(I){let S={};for(let R of I)
S[R]=!0;return S}e.toHash=i;function r(I,S){return typeof S=="boolean"?S:Object.keys(S).length===0?!0:(o(I,S),!a(S,I.self.
RULES.all))}e.alwaysValidSchema=r;function o(I,S=I.schema){let{opts:R,self:C}=I;if(!R.strictSchema||typeof S=="boolean")
return;let V=C.RULES.keywords;for(let D in S)V[D]||O(I,`unknown keyword: "${D}"`)}e.checkUnknownRules=o;function a(I,S){
if(typeof I=="boolean")return!I;for(let R in I)if(S[R])return!0;return!1}e.schemaHasRules=a;function s(I,S){if(typeof I==
"boolean")return!I;for(let R in I)if(R!=="$ref"&&S.all[R])return!0;return!1}e.schemaHasRulesButRef=s;function c({topSchemaRef:I,
schemaPath:S},R,C,V){if(!V){if(typeof R=="number"||typeof R=="boolean")return R;if(typeof R=="string")return(0,t._)`${R}`}
return(0,t._)`${I}${S}${(0,t.getProperty)(C)}`}e.schemaRefOrVal=c;function u(I){return f(decodeURIComponent(I))}e.unescapeFragment=
u;function l(I){return encodeURIComponent(d(I))}e.escapeFragment=l;function d(I){return typeof I=="number"?`${I}`:I.replace(
/~/g,"~0").replace(/\//g,"~1")}e.escapeJsonPointer=d;function f(I){return I.replace(/~1/g,"/").replace(/~0/g,"~")}e.unescapeJsonPointer=
f;function h(I,S){if(Array.isArray(I))for(let R of I)S(R);else S(I)}e.eachItem=h;function v({mergeNames:I,mergeToName:S,
mergeValues:R,resultToName:C}){return(V,D,Z,ee)=>{let re=Z===void 0?D:Z instanceof t.Name?(D instanceof t.Name?I(V,D,Z):
S(V,D,Z),Z):D instanceof t.Name?(S(V,Z,D),D):R(D,Z);return ee===t.Name&&!(re instanceof t.Name)?C(V,re):re}}e.mergeEvaluated=
{props:v({mergeNames:(I,S,R)=>I.if((0,t._)`${R} !== true && ${S} !== undefined`,()=>{I.if((0,t._)`${S} === true`,()=>I.assign(
R,!0),()=>I.assign(R,(0,t._)`${R} || {}`).code((0,t._)`Object.assign(${R}, ${S})`))}),mergeToName:(I,S,R)=>I.if((0,t._)`${R} !== true`,
()=>{S===!0?I.assign(R,!0):(I.assign(R,(0,t._)`${R} || {}`),b(I,R,S))}),mergeValues:(I,S)=>I===!0?!0:{...I,...S},resultToName:_}),
items:v({mergeNames:(I,S,R)=>I.if((0,t._)`${R} !== true && ${S} !== undefined`,()=>I.assign(R,(0,t._)`${S} === true ? true : ${R} > ${S} ? ${R} : ${S}`)),
mergeToName:(I,S,R)=>I.if((0,t._)`${R} !== true`,()=>I.assign(R,S===!0?!0:(0,t._)`${R} > ${S} ? ${R} : ${S}`)),mergeValues:(I,S)=>I===
!0?!0:Math.max(I,S),resultToName:(I,S)=>I.var("items",S)})};function _(I,S){if(S===!0)return I.var("props",!0);let R=I.var(
"props",(0,t._)`{}`);return S!==void 0&&b(I,R,S),R}e.evaluatedPropsToName=_;function b(I,S,R){Object.keys(R).forEach(C=>I.
assign((0,t._)`${S}${(0,t.getProperty)(C)}`,!0))}e.setEvaluated=b;let g={};function z(I,S){return I.scopeValue("func",{ref:S,
code:g[S.code]||(g[S.code]=new n._Code(S.code))})}e.useFunc=z;var $;(function(I){I[I.Num=0]="Num",I[I.Str=1]="Str"})($||
(e.Type=$={}));function P(I,S,R){if(I instanceof t.Name){let C=S===$.Num;return R?C?(0,t._)`"[" + ${I} + "]"`:(0,t._)`"['" + ${I} + "']"`:
C?(0,t._)`"/" + ${I}`:(0,t._)`"/" + ${I}.replace(/~/g, "~0").replace(/\\//g, "~1")`}return R?(0,t.getProperty)(I).toString():
"/"+d(I)}e.getErrorPath=P;function O(I,S,R=I.opts.strictSchema){if(R){if(S=`strict mode: ${S}`,R===!0)throw new Error(S);
I.self.logger.warn(S)}}e.checkStrictMode=O})),Dt=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=$e(),n={data:new t.
Name("data"),valCxt:new t.Name("valCxt"),instancePath:new t.Name("instancePath"),parentData:new t.Name("parentData"),parentDataProperty:new t.
Name("parentDataProperty"),rootData:new t.Name("rootData"),dynamicAnchors:new t.Name("dynamicAnchors"),vErrors:new t.Name(
"vErrors"),errors:new t.Name("errors"),this:new t.Name("this"),self:new t.Name("self"),scope:new t.Name("scope"),json:new t.
Name("json"),jsonPos:new t.Name("jsonPos"),jsonLen:new t.Name("jsonLen"),jsonPart:new t.Name("jsonPart")};e.default=n})),
Ed=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.extendErrors=e.resetErrorsCount=e.reportExtraError=e.reportError=
e.keyword$DataError=e.keywordError=void 0;let t=$e(),n=Ee(),i=Dt();e.keywordError={message:({keyword:b})=>(0,t.str)`must pass "${b}" keyword validation`},
e.keyword$DataError={message:({keyword:b,schemaType:g})=>g?(0,t.str)`"${b}" keyword must be ${g} ($data)`:(0,t.str)`"${b}" keyword is invalid ($data)`};
function r(b,g=e.keywordError,z,$){let{it:P}=b,{gen:O,compositeRule:I,allErrors:S}=P,R=d(b,g,z);$??(I||S)?c(O,R):u(P,(0,t.
_)`[${R}]`)}e.reportError=r;function o(b,g=e.keywordError,z){let{it:$}=b,{gen:P,compositeRule:O,allErrors:I}=$;c(P,d(b,g,
z)),O||I||u($,i.default.vErrors)}e.reportExtraError=o;function a(b,g){b.assign(i.default.errors,g),b.if((0,t._)`${i.default.
vErrors} !== null`,()=>b.if(g,()=>b.assign((0,t._)`${i.default.vErrors}.length`,g),()=>b.assign(i.default.vErrors,null)))}
e.resetErrorsCount=a;function s({gen:b,keyword:g,schemaValue:z,data:$,errsCount:P,it:O}){if(P===void 0)throw new Error("\
ajv implementation error");let I=b.name("err");b.forRange("i",P,i.default.errors,S=>{b.const(I,(0,t._)`${i.default.vErrors}[${S}]`),
b.if((0,t._)`${I}.instancePath === undefined`,()=>b.assign((0,t._)`${I}.instancePath`,(0,t.strConcat)(i.default.instancePath,
O.errorPath))),b.assign((0,t._)`${I}.schemaPath`,(0,t.str)`${O.errSchemaPath}/${g}`),O.opts.verbose&&(b.assign((0,t._)`${I}.schema`,
z),b.assign((0,t._)`${I}.data`,$))})}e.extendErrors=s;function c(b,g){let z=b.const("err",g);b.if((0,t._)`${i.default.vErrors} === null`,
()=>b.assign(i.default.vErrors,(0,t._)`[${z}]`),(0,t._)`${i.default.vErrors}.push(${z})`),b.code((0,t._)`${i.default.errors}++`)}
function u(b,g){let{gen:z,validateName:$,schemaEnv:P}=b;P.$async?z.throw((0,t._)`new ${b.ValidationError}(${g})`):(z.assign(
(0,t._)`${$}.errors`,g),z.return(!1))}let l={keyword:new t.Name("keyword"),schemaPath:new t.Name("schemaPath"),params:new t.
Name("params"),propertyName:new t.Name("propertyName"),message:new t.Name("message"),schema:new t.Name("schema"),parentSchema:new t.
Name("parentSchema")};function d(b,g,z){let{createErrors:$}=b.it;return $===!1?(0,t._)`{}`:f(b,g,z)}function f(b,g,z={}){
let{gen:$,it:P}=b,O=[h(P,z),v(b,z)];return _(b,g,O),$.object(...O)}function h({errorPath:b},{instancePath:g}){let z=g?(0,t.
str)`${b}${(0,n.getErrorPath)(g,n.Type.Str)}`:b;return[i.default.instancePath,(0,t.strConcat)(i.default.instancePath,z)]}
function v({keyword:b,it:{errSchemaPath:g}},{schemaPath:z,parentSchema:$}){let P=$?g:(0,t.str)`${g}/${b}`;return z&&(P=(0,t.
str)`${P}${(0,n.getErrorPath)(z,n.Type.Str)}`),[l.schemaPath,P]}function _(b,{params:g,message:z},$){let{keyword:P,data:O,
schemaValue:I,it:S}=b,{opts:R,propertyName:C,topSchemaRef:V,schemaPath:D}=S;$.push([l.keyword,P],[l.params,typeof g=="fu\
nction"?g(b):g||(0,t._)`{}`]),R.messages&&$.push([l.message,typeof z=="function"?z(b):z]),R.verbose&&$.push([l.schema,I],
[l.parentSchema,(0,t._)`${V}${D}`],[i.default.data,O]),C&&$.push([l.propertyName,C])}})),sT=G((e=>{Object.defineProperty(
e,"__esModule",{value:!0}),e.boolOrEmptySchema=e.topBoolOrEmptySchema=void 0;let t=Ed(),n=$e(),i=Dt(),r={message:"boolea\
n schema is false"};function o(c){let{gen:u,schema:l,validateName:d}=c;l===!1?s(c,!1):typeof l=="object"&&l.$async===!0?
u.return(i.default.data):(u.assign((0,n._)`${d}.errors`,null),u.return(!0))}e.topBoolOrEmptySchema=o;function a(c,u){let{
gen:l,schema:d}=c;d===!1?(l.var(u,!1),s(c)):l.var(u,!0)}e.boolOrEmptySchema=a;function s(c,u){let{gen:l,data:d}=c,f={gen:l,
keyword:"false schema",data:d,schema:!1,schemaCode:!1,schemaValue:!1,params:{},it:c};(0,t.reportError)(f,r,void 0,u)}})),
Ez=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.getRules=e.isJSONType=void 0;let t=new Set(["string","numbe\
r","integer","boolean","null","object","array"]);function n(r){return typeof r=="string"&&t.has(r)}e.isJSONType=n;function i(){
let r={number:{type:"number",rules:[]},string:{type:"string",rules:[]},array:{type:"array",rules:[]},object:{type:"objec\
t",rules:[]}};return{types:{...r,integer:!0,boolean:!0,null:!0},rules:[{rules:[]},r.number,r.string,r.array,r.object],post:{
rules:[]},all:{},keywords:{}}}e.getRules=i})),Tz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.shouldUseRule=
e.shouldUseGroup=e.schemaHasRulesForType=void 0;function t({schema:r,self:o},a){let s=o.RULES.types[a];return s&&s!==!0&&
n(r,s)}e.schemaHasRulesForType=t;function n(r,o){return o.rules.some(a=>i(r,a))}e.shouldUseGroup=n;function i(r,o){var a;
return r[o.keyword]!==void 0||((a=o.definition.implements)===null||a===void 0?void 0:a.some(s=>r[s]!==void 0))}e.shouldUseRule=
i})),Pd=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.reportTypeError=e.checkDataTypes=e.checkDataType=e.coerceAndCheckDataType=
e.getJSONTypes=e.getSchemaTypes=e.DataType=void 0;let t=Ez(),n=Tz(),i=Ed(),r=$e(),o=Ee();var a;(function($){$[$.Correct=
0]="Correct",$[$.Wrong=1]="Wrong"})(a||(e.DataType=a={}));function s($){let P=c($.type);if(P.includes("null")){if($.nullable===
!1)throw new Error("type: null contradicts nullable: false")}else{if(!P.length&&$.nullable!==void 0)throw new Error('"nu\
llable" cannot be used without "type"');$.nullable===!0&&P.push("null")}return P}e.getSchemaTypes=s;function c($){let P=Array.
isArray($)?$:$?[$]:[];if(P.every(t.isJSONType))return P;throw new Error("type must be JSONType or JSONType[]: "+P.join("\
,"))}e.getJSONTypes=c;function u($,P){let{gen:O,data:I,opts:S}=$,R=d(P,S.coerceTypes),C=P.length>0&&!(R.length===0&&P.length===
1&&(0,n.schemaHasRulesForType)($,P[0]));if(C){let V=_(P,I,S.strictNumbers,a.Wrong);O.if(V,()=>{R.length?f($,P,R):g($)})}
return C}e.coerceAndCheckDataType=u;let l=new Set(["string","number","integer","boolean","null"]);function d($,P){return P?
$.filter(O=>l.has(O)||P==="array"&&O==="array"):[]}function f($,P,O){let{gen:I,data:S,opts:R}=$,C=I.let("dataType",(0,r.
_)`typeof ${S}`),V=I.let("coerced",(0,r._)`undefined`);R.coerceTypes==="array"&&I.if((0,r._)`${C} == 'object' && Array.isArray(${S}) && ${S}.length == 1`,
()=>I.assign(S,(0,r._)`${S}[0]`).assign(C,(0,r._)`typeof ${S}`).if(_(P,S,R.strictNumbers),()=>I.assign(V,S))),I.if((0,r.
_)`${V} !== undefined`);for(let Z of O)(l.has(Z)||Z==="array"&&R.coerceTypes==="array")&&D(Z);I.else(),g($),I.endIf(),I.
if((0,r._)`${V} !== undefined`,()=>{I.assign(S,V),h($,V)});function D(Z){switch(Z){case"string":I.elseIf((0,r._)`${C} == "number" || ${C} == "boolean"`).
assign(V,(0,r._)`"" + ${S}`).elseIf((0,r._)`${S} === null`).assign(V,(0,r._)`""`);return;case"number":I.elseIf((0,r._)`${C} == "boolean" || ${S} === null
              || (${C} == "string" && ${S} && ${S} == +${S})`).assign(V,(0,r._)`+${S}`);return;case"integer":I.elseIf((0,r.
_)`${C} === "boolean" || ${S} === null
              || (${C} === "string" && ${S} && ${S} == +${S} && !(${S} % 1))`).assign(V,(0,r._)`+${S}`);return;case"bool\
ean":I.elseIf((0,r._)`${S} === "false" || ${S} === 0 || ${S} === null`).assign(V,!1).elseIf((0,r._)`${S} === "true" || ${S} === 1`).
assign(V,!0);return;case"null":I.elseIf((0,r._)`${S} === "" || ${S} === 0 || ${S} === false`),I.assign(V,null);return;case"\
array":I.elseIf((0,r._)`${C} === "string" || ${C} === "number"
              || ${C} === "boolean" || ${S} === null`).assign(V,(0,r._)`[${S}]`)}}}function h({gen:$,parentData:P,parentDataProperty:O},I){
$.if((0,r._)`${P} !== undefined`,()=>$.assign((0,r._)`${P}[${O}]`,I))}function v($,P,O,I=a.Correct){let S=I===a.Correct?
r.operators.EQ:r.operators.NEQ,R;switch($){case"null":return(0,r._)`${P} ${S} null`;case"array":R=(0,r._)`Array.isArray(${P})`;
break;case"object":R=(0,r._)`${P} && typeof ${P} == "object" && !Array.isArray(${P})`;break;case"integer":R=C((0,r._)`!(${P} % 1) && !isNaN(${P})`);
break;case"number":R=C();break;default:return(0,r._)`typeof ${P} ${S} ${$}`}return I===a.Correct?R:(0,r.not)(R);function C(V=r.
nil){return(0,r.and)((0,r._)`typeof ${P} == "number"`,V,O?(0,r._)`isFinite(${P})`:r.nil)}}e.checkDataType=v;function _($,P,O,I){
if($.length===1)return v($[0],P,O,I);let S,R=(0,o.toHash)($);if(R.array&&R.object){let C=(0,r._)`typeof ${P} != "object"`;
S=R.null?C:(0,r._)`!${P} || ${C}`,delete R.null,delete R.array,delete R.object}else S=r.nil;R.number&&delete R.integer;for(let C in R)
S=(0,r.and)(S,v(C,P,O,I));return S}e.checkDataTypes=_;let b={message:({schema:$})=>`must be ${$}`,params:({schema:$,schemaValue:P})=>typeof $==
"string"?(0,r._)`{type: ${$}}`:(0,r._)`{type: ${P}}`};function g($){let P=z($);(0,i.reportError)(P,b)}e.reportTypeError=
g;function z($){let{gen:P,data:O,schema:I}=$,S=(0,o.schemaRefOrVal)($,I,"type");return{gen:P,keyword:"type",data:O,schema:I.
type,schemaCode:S,schemaValue:S,parentSchema:I,params:{},it:$}}})),cT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),
e.assignDefaults=void 0;let t=$e(),n=Ee();function i(o,a){let{properties:s,items:c}=o.schema;if(a==="object"&&s)for(let u in s)
r(o,u,s[u].default);else a==="array"&&Array.isArray(c)&&c.forEach((u,l)=>r(o,l,u.default))}e.assignDefaults=i;function r(o,a,s){
let{gen:c,compositeRule:u,data:l,opts:d}=o;if(s===void 0)return;let f=(0,t._)`${l}${(0,t.getProperty)(a)}`;if(u){(0,n.checkStrictMode)(
o,`default is ignored for: ${f}`);return}let h=(0,t._)`${f} === undefined`;d.useDefaults==="empty"&&(h=(0,t._)`${h} || ${f} === null || ${f} === ""`),
c.if(h,(0,t._)`${f} = ${(0,t.stringify)(s)}`)}})),Mt=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.validateUnion=
e.validateArray=e.usePattern=e.callValidateCode=e.schemaProperties=e.allSchemaProperties=e.noPropertyInData=e.propertyInData=
e.isOwnProperty=e.hasPropFunc=e.reportMissingProp=e.checkMissingProp=e.checkReportMissingProp=void 0;let t=$e(),n=Ee(),i=Dt(),
r=Ee();function o($,P){let{gen:O,data:I,it:S}=$;O.if(d(O,I,P,S.opts.ownProperties),()=>{$.setParams({missingProperty:(0,t.
_)`${P}`},!0),$.error()})}e.checkReportMissingProp=o;function a({gen:$,data:P,it:{opts:O}},I,S){return(0,t.or)(...I.map(
R=>(0,t.and)(d($,P,R,O.ownProperties),(0,t._)`${S} = ${R}`)))}e.checkMissingProp=a;function s($,P){$.setParams({missingProperty:P},
!0),$.error()}e.reportMissingProp=s;function c($){return $.scopeValue("func",{ref:Object.prototype.hasOwnProperty,code:(0,t.
_)`Object.prototype.hasOwnProperty`})}e.hasPropFunc=c;function u($,P,O){return(0,t._)`${c($)}.call(${P}, ${O})`}e.isOwnProperty=
u;function l($,P,O,I){let S=(0,t._)`${P}${(0,t.getProperty)(O)} !== undefined`;return I?(0,t._)`${S} && ${u($,P,O)}`:S}e.
propertyInData=l;function d($,P,O,I){let S=(0,t._)`${P}${(0,t.getProperty)(O)} === undefined`;return I?(0,t.or)(S,(0,t.not)(
u($,P,O))):S}e.noPropertyInData=d;function f($){return $?Object.keys($).filter(P=>P!=="__proto__"):[]}e.allSchemaProperties=
f;function h($,P){return f(P).filter(O=>!(0,n.alwaysValidSchema)($,P[O]))}e.schemaProperties=h;function v({schemaCode:$,
data:P,it:{gen:O,topSchemaRef:I,schemaPath:S,errorPath:R},it:C},V,D,Z){let ee=Z?(0,t._)`${$}, ${P}, ${I}${S}`:P,re=[[i.default.
instancePath,(0,t.strConcat)(i.default.instancePath,R)],[i.default.parentData,C.parentData],[i.default.parentDataProperty,
C.parentDataProperty],[i.default.rootData,i.default.rootData]];C.opts.dynamicRef&&re.push([i.default.dynamicAnchors,i.default.
dynamicAnchors]);let ge=(0,t._)`${ee}, ${O.object(...re)}`;return D!==t.nil?(0,t._)`${V}.call(${D}, ${ge})`:(0,t._)`${V}(${ge})`}
e.callValidateCode=v;let _=(0,t._)`new RegExp`;function b({gen:$,it:{opts:P}},O){let I=P.unicodeRegExp?"u":"",{regExp:S}=P.
code,R=S(O,I);return $.scopeValue("pattern",{key:R.toString(),ref:R,code:(0,t._)`${S.code==="new RegExp"?_:(0,r.useFunc)(
$,S)}(${O}, ${I})`})}e.usePattern=b;function g($){let{gen:P,data:O,keyword:I,it:S}=$,R=P.name("valid");if(S.allErrors){let V=P.
let("valid",!0);return C(()=>P.assign(V,!1)),V}return P.var(R,!0),C(()=>P.break()),R;function C(V){let D=P.const("len",(0,t.
_)`${O}.length`);P.forRange("i",0,D,Z=>{$.subschema({keyword:I,dataProp:Z,dataPropType:n.Type.Num},R),P.if((0,t.not)(R),
V)})}}e.validateArray=g;function z($){let{gen:P,schema:O,keyword:I,it:S}=$;if(!Array.isArray(O))throw new Error("ajv imp\
lementation error");if(O.some(V=>(0,n.alwaysValidSchema)(S,V))&&!S.opts.unevaluated)return;let R=P.let("valid",!1),C=P.name(
"_valid");P.block(()=>O.forEach((V,D)=>{let Z=$.subschema({keyword:I,schemaProp:D,compositeRule:!0},C);P.assign(R,(0,t._)`${R} || ${C}`),
$.mergeValidEvaluated(Z,C)||P.if((0,t.not)(R))})),$.result(R,()=>$.reset(),()=>$.error(!0))}e.validateUnion=z})),uT=G((e=>{
Object.defineProperty(e,"__esModule",{value:!0}),e.validateKeywordUsage=e.validSchemaType=e.funcKeywordCode=e.macroKeywordCode=
void 0;let t=$e(),n=Dt(),i=Mt(),r=Ed();function o(h,v){let{gen:_,keyword:b,schema:g,parentSchema:z,it:$}=h,P=v.macro.call(
$.self,g,z,$),O=l(_,b,P);$.opts.validateSchema!==!1&&$.self.validateSchema(P,!0);let I=_.name("valid");h.subschema({schema:P,
schemaPath:t.nil,errSchemaPath:`${$.errSchemaPath}/${b}`,topSchemaRef:O,compositeRule:!0},I),h.pass(I,()=>h.error(!0))}e.
macroKeywordCode=o;function a(h,v){var _;let{gen:b,keyword:g,schema:z,parentSchema:$,$data:P,it:O}=h;u(O,v);let I=l(b,g,
!P&&v.compile?v.compile.call(O.self,z,$,O):v.validate),S=b.let("valid");h.block$data(S,R),h.ok((_=v.valid)!==null&&_!==void 0?
_:S);function R(){if(v.errors===!1)D(),v.modifying&&s(h),Z(()=>h.error());else{let ee=v.async?C():V();v.modifying&&s(h),
Z(()=>c(h,ee))}}function C(){let ee=b.let("ruleErrs",null);return b.try(()=>D((0,t._)`await `),re=>b.assign(S,!1).if((0,t.
_)`${re} instanceof ${O.ValidationError}`,()=>b.assign(ee,(0,t._)`${re}.errors`),()=>b.throw(re))),ee}function V(){let ee=(0,t.
_)`${I}.errors`;return b.assign(ee,null),D(t.nil),ee}function D(ee=v.async?(0,t._)`await `:t.nil){let re=O.opts.passContext?
n.default.this:n.default.self,ge=!("compile"in v&&!P||v.schema===!1);b.assign(S,(0,t._)`${ee}${(0,i.callValidateCode)(h,
I,re,ge)}`,v.modifying)}function Z(ee){var re;b.if((0,t.not)((re=v.valid)!==null&&re!==void 0?re:S),ee)}}e.funcKeywordCode=
a;function s(h){let{gen:v,data:_,it:b}=h;v.if(b.parentData,()=>v.assign(_,(0,t._)`${b.parentData}[${b.parentDataProperty}]`))}
function c(h,v){let{gen:_}=h;_.if((0,t._)`Array.isArray(${v})`,()=>{_.assign(n.default.vErrors,(0,t._)`${n.default.vErrors} === null ? ${v} : ${n.
default.vErrors}.concat(${v})`).assign(n.default.errors,(0,t._)`${n.default.vErrors}.length`),(0,r.extendErrors)(h)},()=>h.
error())}function u({schemaEnv:h},v){if(v.async&&!h.$async)throw new Error("async keyword in sync schema")}function l(h,v,_){
if(_===void 0)throw new Error(`keyword "${v}" failed to compile`);return h.scopeValue("keyword",typeof _=="function"?{ref:_}:
{ref:_,code:(0,t.stringify)(_)})}function d(h,v,_=!1){return!v.length||v.some(b=>b==="array"?Array.isArray(h):b==="objec\
t"?h&&typeof h=="object"&&!Array.isArray(h):typeof h==b||_&&typeof h>"u")}e.validSchemaType=d;function f({schema:h,opts:v,
self:_,errSchemaPath:b},g,z){if(Array.isArray(g.keyword)?!g.keyword.includes(z):g.keyword!==z)throw new Error("ajv imple\
mentation error");let $=g.dependencies;if($?.some(P=>!Object.prototype.hasOwnProperty.call(h,P)))throw new Error(`parent\
 schema must have dependencies of ${z}: ${$.join(",")}`);if(g.validateSchema&&!g.validateSchema(h[z])){let P=`keyword "${z}\
" value is invalid at path "${b}": `+_.errorsText(g.validateSchema.errors);if(v.validateSchema==="log")_.logger.error(P);else
throw new Error(P)}}e.validateKeywordUsage=f})),lT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.extendSubschemaMode=
e.extendSubschemaData=e.getSubschema=void 0;let t=$e(),n=Ee();function i(a,{keyword:s,schemaProp:c,schema:u,schemaPath:l,
errSchemaPath:d,topSchemaRef:f}){if(s!==void 0&&u!==void 0)throw new Error('both "keyword" and "schema" passed, only one\
 allowed');if(s!==void 0){let h=a.schema[s];return c===void 0?{schema:h,schemaPath:(0,t._)`${a.schemaPath}${(0,t.getProperty)(
s)}`,errSchemaPath:`${a.errSchemaPath}/${s}`}:{schema:h[c],schemaPath:(0,t._)`${a.schemaPath}${(0,t.getProperty)(s)}${(0,t.
getProperty)(c)}`,errSchemaPath:`${a.errSchemaPath}/${s}/${(0,n.escapeFragment)(c)}`}}if(u!==void 0){if(l===void 0||d===
void 0||f===void 0)throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');return{
schema:u,schemaPath:l,topSchemaRef:f,errSchemaPath:d}}throw new Error('either "keyword" or "schema" must be passed')}e.getSubschema=
i;function r(a,s,{dataProp:c,dataPropType:u,data:l,dataTypes:d,propertyName:f}){if(l!==void 0&&c!==void 0)throw new Error(
'both "data" and "dataProp" passed, only one allowed');let{gen:h}=s;if(c!==void 0){let{errorPath:_,dataPathArr:b,opts:g}=s;
v(h.let("data",(0,t._)`${s.data}${(0,t.getProperty)(c)}`,!0)),a.errorPath=(0,t.str)`${_}${(0,n.getErrorPath)(c,u,g.jsPropertySyntax)}`,
a.parentDataProperty=(0,t._)`${c}`,a.dataPathArr=[...b,a.parentDataProperty]}l!==void 0&&(v(l instanceof t.Name?l:h.let(
"data",l,!0)),f!==void 0&&(a.propertyName=f)),d&&(a.dataTypes=d);function v(_){a.data=_,a.dataLevel=s.dataLevel+1,a.dataTypes=
[],s.definedProperties=new Set,a.parentData=s.data,a.dataNames=[...s.dataNames,_]}}e.extendSubschemaData=r;function o(a,{
jtdDiscriminator:s,jtdMetadata:c,compositeRule:u,createErrors:l,allErrors:d}){u!==void 0&&(a.compositeRule=u),l!==void 0&&
(a.createErrors=l),d!==void 0&&(a.allErrors=d),a.jtdDiscriminator=s,a.jtdMetadata=c}e.extendSubschemaMode=o})),xz=G(((e,t)=>{
t.exports=function n(i,r){if(i===r)return!0;if(i&&r&&typeof i=="object"&&typeof r=="object"){if(i.constructor!==r.constructor)
return!1;var o,a,s;if(Array.isArray(i)){if(o=i.length,o!=r.length)return!1;for(a=o;a--!==0;)if(!n(i[a],r[a]))return!1;return!0}
if(i.constructor===RegExp)return i.source===r.source&&i.flags===r.flags;if(i.valueOf!==Object.prototype.valueOf)return i.
valueOf()===r.valueOf();if(i.toString!==Object.prototype.toString)return i.toString()===r.toString();if(s=Object.keys(i),
o=s.length,o!==Object.keys(r).length)return!1;for(a=o;a--!==0;)if(!Object.prototype.hasOwnProperty.call(r,s[a]))return!1;
for(a=o;a--!==0;){var c=s[a];if(!n(i[c],r[c]))return!1}return!0}return i!==i&&r!==r}})),dT=G(((e,t)=>{var n=t.exports=function(o,a,s){
typeof a=="function"&&(s=a,a={}),s=a.cb||s;var c=typeof s=="function"?s:s.pre||function(){},u=s.post||function(){};i(a,c,
u,o,"",o)};n.keywords={additionalItems:!0,items:!0,contains:!0,additionalProperties:!0,propertyNames:!0,not:!0,if:!0,then:!0,
else:!0},n.arrayKeywords={items:!0,allOf:!0,anyOf:!0,oneOf:!0},n.propsKeywords={$defs:!0,definitions:!0,properties:!0,patternProperties:!0,
dependencies:!0},n.skipKeywords={default:!0,enum:!0,const:!0,required:!0,maximum:!0,minimum:!0,exclusiveMaximum:!0,exclusiveMinimum:!0,
multipleOf:!0,maxLength:!0,minLength:!0,pattern:!0,format:!0,maxItems:!0,minItems:!0,uniqueItems:!0,maxProperties:!0,minProperties:!0};
function i(o,a,s,c,u,l,d,f,h,v){if(c&&typeof c=="object"&&!Array.isArray(c)){a(c,u,l,d,f,h,v);for(var _ in c){var b=c[_];
if(Array.isArray(b)){if(_ in n.arrayKeywords)for(var g=0;g<b.length;g++)i(o,a,s,b[g],u+"/"+_+"/"+g,l,u,_,c,g)}else if(_ in
n.propsKeywords){if(b&&typeof b=="object")for(var z in b)i(o,a,s,b[z],u+"/"+_+"/"+r(z),l,u,_,c,z)}else(_ in n.keywords||
o.allKeys&&!(_ in n.skipKeywords))&&i(o,a,s,b,u+"/"+_,l,u,_,c)}s(c,u,l,d,f,h,v)}}function r(o){return o.replace(/~/g,"~0").
replace(/\//g,"~1")}})),Td=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.getSchemaRefs=e.resolveUrl=e.normalizeId=
e._getFullPath=e.getFullPath=e.inlineRef=void 0;let t=Ee(),n=xz(),i=dT(),r=new Set(["type","format","pattern","maxLength",
"minLength","maxProperties","minProperties","maxItems","minItems","maximum","minimum","uniqueItems","multipleOf","requir\
ed","enum","const"]);function o(b,g=!0){return typeof b=="boolean"?!0:g===!0?!s(b):g?c(b)<=g:!1}e.inlineRef=o;let a=new Set(
["$ref","$recursiveRef","$recursiveAnchor","$dynamicRef","$dynamicAnchor"]);function s(b){for(let g in b){if(a.has(g))return!0;
let z=b[g];if(Array.isArray(z)&&z.some(s)||typeof z=="object"&&s(z))return!0}return!1}function c(b){let g=0;for(let z in b){
if(z==="$ref")return 1/0;if(g++,!r.has(z)&&(typeof b[z]=="object"&&(0,t.eachItem)(b[z],$=>g+=c($)),g===1/0))return 1/0}return g}
function u(b,g="",z){return z!==!1&&(g=f(g)),l(b,b.parse(g))}e.getFullPath=u;function l(b,g){return b.serialize(g).split(
"#")[0]+"#"}e._getFullPath=l;let d=/#\/?$/;function f(b){return b?b.replace(d,""):""}e.normalizeId=f;function h(b,g,z){return z=
f(z),b.resolve(g,z)}e.resolveUrl=h;let v=/^[a-z_][-a-z0-9._]*$/i;function _(b,g){if(typeof b=="boolean")return{};let{schemaId:z,
uriResolver:$}=this.opts,P=f(b[z]||g),O={"":P},I=u($,P,!1),S={},R=new Set;return i(b,{allKeys:!0},(D,Z,ee,re)=>{if(re===
void 0)return;let ge=I+Z,Te=O[re];typeof D[z]=="string"&&(Te=Ie.call(this,D[z])),xe.call(this,D.$anchor),xe.call(this,D.
$dynamicAnchor),O[Z]=Te;function Ie(Se){let j=this.opts.uriResolver.resolve;if(Se=f(Te?j(Te,Se):Se),R.has(Se))throw V(Se);
R.add(Se);let U=this.refs[Se];return typeof U=="string"&&(U=this.refs[U]),typeof U=="object"?C(D,U.schema,Se):Se!==f(ge)&&
(Se[0]==="#"?(C(D,S[Se],Se),S[Se]=D):this.refs[Se]=ge),Se}function xe(Se){if(typeof Se=="string"){if(!v.test(Se))throw new Error(
`invalid anchor "${Se}"`);Ie.call(this,`#${Se}`)}}}),S;function C(D,Z,ee){if(Z!==void 0&&!n(D,Z))throw V(ee)}function V(D){
return new Error(`reference "${D}" resolves to more than one schema`)}}e.getSchemaRefs=_})),qo=G((e=>{Object.defineProperty(
e,"__esModule",{value:!0}),e.getData=e.KeywordCxt=e.validateFunctionCode=void 0;let t=sT(),n=Pd(),i=Tz(),r=Pd(),o=cT(),a=uT(),
s=lT(),c=$e(),u=Dt(),l=Td(),d=Ee(),f=Ed();function h(E){if(I(E)&&(R(E),O(E))){g(E);return}v(E,()=>(0,t.topBoolOrEmptySchema)(
E))}e.validateFunctionCode=h;function v({gen:E,validateName:L,schema:K,schemaEnv:se,opts:le},me){le.code.es5?E.func(L,(0,c.
_)`${u.default.data}, ${u.default.valCxt}`,se.$async,()=>{E.code((0,c._)`"use strict"; ${$(K,le)}`),b(E,le),E.code(me)}):
E.func(L,(0,c._)`${u.default.data}, ${_(le)}`,se.$async,()=>E.code($(K,le)).code(me))}function _(E){return(0,c._)`{${u.default.
instancePath}="", ${u.default.parentData}, ${u.default.parentDataProperty}, ${u.default.rootData}=${u.default.data}${E.dynamicRef?
(0,c._)`, ${u.default.dynamicAnchors}={}`:c.nil}}={}`}function b(E,L){E.if(u.default.valCxt,()=>{E.var(u.default.instancePath,
(0,c._)`${u.default.valCxt}.${u.default.instancePath}`),E.var(u.default.parentData,(0,c._)`${u.default.valCxt}.${u.default.
parentData}`),E.var(u.default.parentDataProperty,(0,c._)`${u.default.valCxt}.${u.default.parentDataProperty}`),E.var(u.default.
rootData,(0,c._)`${u.default.valCxt}.${u.default.rootData}`),L.dynamicRef&&E.var(u.default.dynamicAnchors,(0,c._)`${u.default.
valCxt}.${u.default.dynamicAnchors}`)},()=>{E.var(u.default.instancePath,(0,c._)`""`),E.var(u.default.parentData,(0,c._)`undefined`),
E.var(u.default.parentDataProperty,(0,c._)`undefined`),E.var(u.default.rootData,u.default.data),L.dynamicRef&&E.var(u.default.
dynamicAnchors,(0,c._)`{}`)})}function g(E){let{schema:L,opts:K,gen:se}=E;v(E,()=>{K.$comment&&L.$comment&&re(E),D(E),se.
let(u.default.vErrors,null),se.let(u.default.errors,0),K.unevaluated&&z(E),C(E),ge(E)})}function z(E){let{gen:L,validateName:K}=E;
E.evaluated=L.const("evaluated",(0,c._)`${K}.evaluated`),L.if((0,c._)`${E.evaluated}.dynamicProps`,()=>L.assign((0,c._)`${E.
evaluated}.props`,(0,c._)`undefined`)),L.if((0,c._)`${E.evaluated}.dynamicItems`,()=>L.assign((0,c._)`${E.evaluated}.items`,
(0,c._)`undefined`))}function $(E,L){let K=typeof E=="object"&&E[L.schemaId];return K&&(L.code.source||L.code.process)?(0,c.
_)`/*# sourceURL=${K} */`:c.nil}function P(E,L){if(I(E)&&(R(E),O(E))){S(E,L);return}(0,t.boolOrEmptySchema)(E,L)}function O({
schema:E,self:L}){if(typeof E=="boolean")return!E;for(let K in E)if(L.RULES.all[K])return!0;return!1}function I(E){return typeof E.
schema!="boolean"}function S(E,L){let{schema:K,gen:se,opts:le}=E;le.$comment&&K.$comment&&re(E),Z(E),ee(E);let me=se.const(
"_errs",u.default.errors);C(E,me),se.var(L,(0,c._)`${me} === ${u.default.errors}`)}function R(E){(0,d.checkUnknownRules)(
E),V(E)}function C(E,L){if(E.opts.jtd)return Ie(E,[],!1,L);let K=(0,n.getSchemaTypes)(E.schema);Ie(E,K,!(0,n.coerceAndCheckDataType)(
E,K),L)}function V(E){let{schema:L,errSchemaPath:K,opts:se,self:le}=E;L.$ref&&se.ignoreKeywordsWithRef&&(0,d.schemaHasRulesButRef)(
L,le.RULES)&&le.logger.warn(`$ref: keywords ignored in schema at path "${K}"`)}function D(E){let{schema:L,opts:K}=E;L.default!==
void 0&&K.useDefaults&&K.strictSchema&&(0,d.checkStrictMode)(E,"default is ignored in the schema root")}function Z(E){let L=E.
schema[E.opts.schemaId];L&&(E.baseId=(0,l.resolveUrl)(E.opts.uriResolver,E.baseId,L))}function ee(E){if(E.schema.$async&&
!E.schemaEnv.$async)throw new Error("async schema in sync schema")}function re({gen:E,schemaEnv:L,schema:K,errSchemaPath:se,
opts:le}){let me=K.$comment;if(le.$comment===!0)E.code((0,c._)`${u.default.self}.logger.log(${me})`);else if(typeof le.$comment==
"function"){let Pe=(0,c.str)`${se}/$comment`,Le=E.scopeValue("root",{ref:L.root});E.code((0,c._)`${u.default.self}.opts.$comment(${me}, ${Pe}, ${Le}.schema)`)}}
function ge(E){let{gen:L,schemaEnv:K,validateName:se,ValidationError:le,opts:me}=E;K.$async?L.if((0,c._)`${u.default.errors} === 0`,
()=>L.return(u.default.data),()=>L.throw((0,c._)`new ${le}(${u.default.vErrors})`)):(L.assign((0,c._)`${se}.errors`,u.default.
vErrors),me.unevaluated&&Te(E),L.return((0,c._)`${u.default.errors} === 0`))}function Te({gen:E,evaluated:L,props:K,items:se}){
K instanceof c.Name&&E.assign((0,c._)`${L}.props`,K),se instanceof c.Name&&E.assign((0,c._)`${L}.items`,se)}function Ie(E,L,K,se){
let{gen:le,schema:me,data:Pe,allErrors:Le,opts:je,self:Ze}=E,{RULES:qe}=Ze;if(me.$ref&&(je.ignoreKeywordsWithRef||!(0,d.
schemaHasRulesButRef)(me,qe))){le.block(()=>Y(E,"$ref",qe.all.$ref.definition));return}je.jtd||Se(E,L),le.block(()=>{for(let Xe of qe.
rules)kt(Xe);kt(qe.post)});function kt(Xe){(0,i.shouldUseGroup)(me,Xe)&&(Xe.type?(le.if((0,r.checkDataType)(Xe.type,Pe,je.
strictNumbers)),xe(E,Xe),L.length===1&&L[0]===Xe.type&&K&&(le.else(),(0,r.reportTypeError)(E)),le.endIf()):xe(E,Xe),Le||
le.if((0,c._)`${u.default.errors} === ${se||0}`))}}function xe(E,L){let{gen:K,schema:se,opts:{useDefaults:le}}=E;le&&(0,o.
assignDefaults)(E,L.type),K.block(()=>{for(let me of L.rules)(0,i.shouldUseRule)(se,me)&&Y(E,me.keyword,me.definition,L.
type)})}function Se(E,L){E.schemaEnv.meta||!E.opts.strictTypes||(j(E,L),E.opts.allowUnionTypes||U(E,L),w(E,E.dataTypes))}
function j(E,L){if(L.length){if(!E.dataTypes.length){E.dataTypes=L;return}L.forEach(K=>{y(E.dataTypes,K)||x(E,`type "${K}\
" not allowed by context "${E.dataTypes.join(",")}"`)}),k(E,L)}}function U(E,L){L.length>1&&!(L.length===2&&L.includes("\
null"))&&x(E,"use allowUnionTypes to allow union type keyword")}function w(E,L){let K=E.self.RULES.all;for(let se in K){
let le=K[se];if(typeof le=="object"&&(0,i.shouldUseRule)(E.schema,le)){let{type:me}=le.definition;me.length&&!me.some(Pe=>p(
L,Pe))&&x(E,`missing type "${me.join(",")}" for keyword "${se}"`)}}}function p(E,L){return E.includes(L)||L==="number"&&
E.includes("integer")}function y(E,L){return E.includes(L)||L==="integer"&&E.includes("number")}function k(E,L){let K=[];
for(let se of E.dataTypes)y(L,se)?K.push(se):L.includes("integer")&&se==="number"&&K.push("integer");E.dataTypes=K}function x(E,L){
let K=E.schemaEnv.baseId+E.errSchemaPath;L+=` at "${K}" (strictTypes)`,(0,d.checkStrictMode)(E,L,E.opts.strictTypes)}var H=class{constructor(E,L,K){
if((0,a.validateKeywordUsage)(E,L,K),this.gen=E.gen,this.allErrors=E.allErrors,this.keyword=K,this.data=E.data,this.schema=
E.schema[K],this.$data=L.$data&&E.opts.$data&&this.schema&&this.schema.$data,this.schemaValue=(0,d.schemaRefOrVal)(E,this.
schema,K,this.$data),this.schemaType=L.schemaType,this.parentSchema=E.schema,this.params={},this.it=E,this.def=L,this.$data)
this.schemaCode=E.gen.const("vSchema",Oe(this.$data,E));else if(this.schemaCode=this.schemaValue,!(0,a.validSchemaType)(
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
!0||K.items!==!0))return se.if(L,()=>this.mergeEvaluated(E,c.Name)),!0}};e.KeywordCxt=H;function Y(E,L,K,se){let le=new H(
E,K,L);"code"in K?K.code(le,se):le.$data&&K.validate?(0,a.funcKeywordCode)(le,K):"macro"in K?(0,a.macroKeywordCode)(le,K):
(K.compile||K.validate)&&(0,a.funcKeywordCode)(le,K)}let Q=/^\/(?:[^~]|~0|~1)*$/,be=/^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;function Oe(E,{
dataLevel:L,dataNames:K,dataPathArr:se}){let le,me;if(E==="")return u.default.rootData;if(E[0]==="/"){if(!Q.test(E))throw new Error(
`Invalid JSON-pointer: ${E}`);le=E,me=u.default.rootData}else{let Ze=be.exec(E);if(!Ze)throw new Error(`Invalid JSON-poi\
nter: ${E}`);let qe=+Ze[1];if(le=Ze[2],le==="#"){if(qe>=L)throw new Error(je("property/index",qe));return se[L-qe]}if(qe>
L)throw new Error(je("data",qe));if(me=K[L-qe],!le)return me}let Pe=me,Le=le.split("/");for(let Ze of Le)Ze&&(me=(0,c._)`${me}${(0,c.
getProperty)((0,d.unescapeJsonPointer)(Ze))}`,Pe=(0,c._)`${Pe} && ${me}`);return Pe;function je(Ze,qe){return`Cannot acc\
ess ${Ze} ${qe} levels up, current level is ${L}`}}e.getData=Oe})),Ga=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});
var t=class extends Error{constructor(n){super("validation failed"),this.errors=n,this.ajv=this.validation=!0}};e.default=
t})),Uo=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Td();var n=class extends Error{constructor(i,r,o,a){
super(a||`can't resolve reference ${o} from id ${r}`),this.missingRef=(0,t.resolveUrl)(i,r,o),this.missingSchema=(0,t.normalizeId)(
(0,t.getFullPath)(i,this.missingRef))}};e.default=n})),xd=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.resolveSchema=
e.getCompilingSchema=e.resolveRef=e.compileSchema=e.SchemaEnv=void 0;let t=$e(),n=Ga(),i=Dt(),r=Td(),o=Ee(),a=qo();var s=class{constructor(g){
var z;this.refs={},this.dynamicAnchors={};let $;typeof g.schema=="object"&&($=g.schema),this.schema=g.schema,this.schemaId=
g.schemaId,this.root=g.root||this,this.baseId=(z=g.baseId)!==null&&z!==void 0?z:(0,r.normalizeId)($?.[g.schemaId||"$id"]),
this.schemaPath=g.schemaPath,this.localRefs=g.localRefs,this.meta=g.meta,this.$async=$?.$async,this.refs={}}};e.SchemaEnv=
s;function c(g){let z=d.call(this,g);if(z)return z;let $=(0,r.getFullPath)(this.opts.uriResolver,g.root.baseId),{es5:P,lines:O}=this.
opts.code,{ownProperties:I}=this.opts,S=new t.CodeGen(this.scope,{es5:P,lines:O,ownProperties:I}),R;g.$async&&(R=S.scopeValue(
"Error",{ref:n.default,code:(0,t._)`require("ajv/dist/runtime/validation_error").default`}));let C=S.scopeName("validate");
g.validateName=C;let V={gen:S,allErrors:this.opts.allErrors,data:i.default.data,parentData:i.default.parentData,parentDataProperty:i.
default.parentDataProperty,dataNames:[i.default.data],dataPathArr:[t.nil],dataLevel:0,dataTypes:[],definedProperties:new Set,
topSchemaRef:S.scopeValue("schema",this.opts.code.source===!0?{ref:g.schema,code:(0,t.stringify)(g.schema)}:{ref:g.schema}),
validateName:C,ValidationError:R,schema:g.schema,schemaEnv:g,rootId:$,baseId:g.baseId||$,schemaPath:t.nil,errSchemaPath:g.
schemaPath||(this.opts.jtd?"":"#"),errorPath:(0,t._)`""`,opts:this.opts,self:this},D;try{this._compilations.add(g),(0,a.
validateFunctionCode)(V),S.optimize(this.opts.code.optimize);let Z=S.toString();D=`${S.scopeRefs(i.default.scope)}return\
 ${Z}`,this.opts.code.process&&(D=this.opts.code.process(D,g));let ee=new Function(`${i.default.self}`,`${i.default.scope}`,
D)(this,this.scope.get());if(this.scope.value(C,{ref:ee}),ee.errors=null,ee.schema=g.schema,ee.schemaEnv=g,g.$async&&(ee.
$async=!0),this.opts.code.source===!0&&(ee.source={validateName:C,validateCode:Z,scopeValues:S._values}),this.opts.unevaluated){
let{props:re,items:ge}=V;ee.evaluated={props:re instanceof t.Name?void 0:re,items:ge instanceof t.Name?void 0:ge,dynamicProps:re instanceof
t.Name,dynamicItems:ge instanceof t.Name},ee.source&&(ee.source.evaluated=(0,t.stringify)(ee.evaluated))}return g.validate=
ee,g}catch(Z){throw delete g.validate,delete g.validateName,D&&this.logger.error("Error compiling schema, function code:",
D),Z}finally{this._compilations.delete(g)}}e.compileSchema=c;function u(g,z,$){var P;$=(0,r.resolveUrl)(this.opts.uriResolver,
z,$);let O=g.refs[$];if(O)return O;let I=h.call(this,g,$);if(I===void 0){let S=(P=g.localRefs)===null||P===void 0?void 0:
P[$],{schemaId:R}=this.opts;S&&(I=new s({schema:S,schemaId:R,root:g,baseId:z}))}if(I!==void 0)return g.refs[$]=l.call(this,
I)}e.resolveRef=u;function l(g){return(0,r.inlineRef)(g.schema,this.opts.inlineRefs)?g.schema:g.validate?g:c.call(this,g)}
function d(g){for(let z of this._compilations)if(f(z,g))return z}e.getCompilingSchema=d;function f(g,z){return g.schema===
z.schema&&g.root===z.root&&g.baseId===z.baseId}function h(g,z){let $;for(;typeof($=this.refs[z])=="string";)z=$;return $||
this.schemas[z]||v.call(this,g,z)}function v(g,z){let $=this.opts.uriResolver.parse(z),P=(0,r._getFullPath)(this.opts.uriResolver,
$),O=(0,r.getFullPath)(this.opts.uriResolver,g.baseId,void 0);if(Object.keys(g.schema).length>0&&P===O)return b.call(this,
$,g);let I=(0,r.normalizeId)(P),S=this.refs[I]||this.schemas[I];if(typeof S=="string"){let R=v.call(this,g,S);return typeof R?.
schema!="object"?void 0:b.call(this,$,R)}if(typeof S?.schema=="object"){if(S.validate||c.call(this,S),I===(0,r.normalizeId)(
z)){let{schema:R}=S,{schemaId:C}=this.opts,V=R[C];return V&&(O=(0,r.resolveUrl)(this.opts.uriResolver,O,V)),new s({schema:R,
schemaId:C,root:g,baseId:O})}return b.call(this,$,S)}}e.resolveSchema=v;let _=new Set(["properties","patternProperties",
"enum","dependencies","definitions"]);function b(g,{baseId:z,schema:$,root:P}){var O;if(((O=g.fragment)===null||O===void 0?
void 0:O[0])!=="/")return;for(let R of g.fragment.slice(1).split("/")){if(typeof $=="boolean")return;let C=$[(0,o.unescapeFragment)(
R)];if(C===void 0)return;$=C;let V=typeof $=="object"&&$[this.opts.schemaId];!_.has(R)&&V&&(z=(0,r.resolveUrl)(this.opts.
uriResolver,z,V))}let I;if(typeof $!="boolean"&&$.$ref&&!(0,o.schemaHasRulesButRef)($,this.RULES)){let R=(0,r.resolveUrl)(
this.opts.uriResolver,z,$.$ref);I=v.call(this,P,R)}let{schemaId:S}=this.opts;if(I=I||new s({schema:$,schemaId:S,root:P,baseId:z}),
I.schema!==I.root.schema)return I}})),mT=G(((e,t)=>{t.exports={$id:"https://raw.githubusercontent.com/ajv-validator/ajv/\
master/lib/refs/data.json#",description:"Meta-schema for $data reference (JSON AnySchema extension proposal)",type:"obje\
ct",required:["$data"],properties:{$data:{type:"string",anyOf:[{format:"relative-json-pointer"},{format:"json-pointer"}]}},
additionalProperties:!1}})),Oz=G(((e,t)=>{let n=RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu),
i=RegExp.prototype.test.bind(/^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u),
r=RegExp.prototype.test.bind(/^\d*$/u),o=RegExp.prototype.test.bind(/^[\da-f]{2}$/iu),a=RegExp.prototype.test.bind(/^[\da-z\-._~]$/iu),
s=RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/]$/u),c=RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/?]$/u),
u=RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:]$/u),l=new Array(256);{let w="0123456789ABCDEF";for(let p=0;p<
256;p++)l[p]="%"+w[p>>4]+w[p&15]}function d(w){return w<2048?l[192|w>>6]+l[128|w&63]:w<65536?l[224|w>>12]+l[128|w>>6&63]+
l[128|w&63]:l[240|w>>18]+l[128|w>>12&63]+l[128|w>>6&63]+l[128|w&63]}function f(w){let p="",y=0,k=0;for(k=0;k<w.length;k++)
if(y=w[k].charCodeAt(0),y!==48){if(!(y>=48&&y<=57||y>=65&&y<=70||y>=97&&y<=102))return"";p+=w[k];break}for(k+=1;k<w.length;k++){
if(y=w[k].charCodeAt(0),!(y>=48&&y<=57||y>=65&&y<=70||y>=97&&y<=102))return"";p+=w[k]}return p}let h=RegExp.prototype.test.
bind(/^[\dA-Fa-f]{1,4}$/),v=RegExp.prototype.test.bind(/^[vV][\dA-Fa-f]+\.[A-Za-z\d\-._~!$&'()*+,;=:]+$/),_=RegExp.prototype.
test.bind(/^[A-Za-z\d\-._~]$/),b=RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u);function g(w){if(w.length===0)
return!1;for(let p=0;p<w.length;p++)if(!_(w[p])){if(w[p]==="%"&&p+2<w.length&&o(w.slice(p+1,p+3))){p+=2;continue}return!1}
return!0}function z(w){let p=-1,y=0,k=-1,x=0;for(let Q=0;Q<w.length;Q++)w[Q]==="0"?(k===-1&&(k=Q),x++,x>y&&(y=x,p=k)):(k=
-1,x=0);if(y<2)return w.join(":");let H=w.slice(0,p).join(":"),Y=w.slice(p+y).join(":");return H+"::"+Y}function $(w){let p=w.
indexOf("::");if(p!==-1&&w.indexOf("::",p+1)!==-1)return;let y=p===-1?w.split(":"):w.slice(0,p).split(":"),k=p===-1?[]:w.
slice(p+2).split(":");p!==-1&&(y.length===1&&y[0]===""&&(y.length=0),k.length===1&&k[0]===""&&(k.length=0));let x=y.concat(
k),H=0;for(let Q=0;Q<x.length;Q++){let be=x[Q];if(be==="")return;if(be.indexOf(".")!==-1){if(Q!==x.length-1||p!==-1&&k.length===
0||!i(be))return;H+=2;continue}if(!h(be))return;x[Q]=parseInt(be,16).toString(16),H++}if(p===-1)return H!==8?void 0:z(x);
if(H>=8)return;let Y=x.slice(0,y.length);for(let Q=H;Q<8;Q++)Y.push("0");for(let Q=y.length;Q<x.length;Q++)Y.push(x[Q]);
return z(Y)}function P(w){let p=w[0]==="["&&w[w.length-1]==="]";if((w[0]==="["||w[w.length-1]==="]")&&!p)return{host:w,isIPV6:!1,
error:!0};let y=p?w.slice(1,-1):w;if(p&&v(y))return y=y.toLowerCase(),{host:`[${y}]`,escapedHost:y,isIPV6:!1,isIPVFuture:!0};
if(O(y,":")<2)return{host:w,isIPV6:!1,error:p};let k="",x=y.indexOf("%");if(x!==-1){let Y=y.slice(x,x+3).toLowerCase()===
"%25"?3:1;if(k=y.slice(x+Y),!g(k))return{host:w,isIPV6:!1,error:!0};y=y.slice(0,x)}let H=$(y);return H===void 0?{host:w,
isIPV6:!1,error:!0}:{host:H+(k?"%"+k:""),escapedHost:H+(k?"%25"+k:""),isIPV6:!0}}function O(w,p){let y=0;for(let k=0;k<w.
length;k++)w[k]===p&&y++;return y}function I(w){let p=w,y=[],k=-1,x=0;for(;x=p.length;){if(x===1){if(p===".")break;if(p===
"/"){y.push("/");break}else{y.push(p);break}}else if(x===2){if(p[0]==="."){if(p[1]===".")break;if(p[1]==="/"){p=p.slice(
2);continue}}else if(p[0]==="/"&&(p[1]==="."||p[1]==="/")){y.push("/");break}}else if(x===3&&p==="/.."){y.length!==0&&y.
pop(),y.push("/");break}if(p[0]==="."){if(p[1]==="."){if(p[2]==="/"){p=p.slice(3);continue}}else if(p[1]==="/"){p=p.slice(
2);continue}}else if(p[0]==="/"&&p[1]==="."){if(p[2]==="/"){p=p.slice(2);continue}else if(p[2]==="."&&p[3]==="/"){p=p.slice(
3),y.length!==0&&y.pop();continue}}if((k=p.indexOf("/",1))===-1){y.push(p);break}else y.push(p.slice(0,k)),p=p.slice(k)}
return y.join("")}let S={"@":"%40","/":"%2F","?":"%3F","#":"%23",":":"%3A"},R=/[@/?#:]/g,C=/[@/?#]/g;function V(w,p){let y=p?
C:R;return y.lastIndex=0,w.replace(y,k=>S[k])}function D(w,p=!1){if(w.indexOf("%")===-1)return w;let y="";for(let k=0;k<
w.length;k++){if(w[k]==="%"&&k+2<w.length){let x=w.slice(k+1,k+3);if(o(x)){let H=x.toUpperCase(),Y=String.fromCharCode(parseInt(
H,16));p&&a(Y)?y+=Y:y+="%"+H,k+=2;continue}}y+=w[k]}return y}function Z(w){let p="";for(let y=0;y<w.length;y++){let k=w[y];
if(k==="%"&&y+2<w.length){let x=w.slice(y+1,y+3);if(o(x)){let H=x.toUpperCase(),Y=String.fromCharCode(parseInt(H,16));Y!==
"."&&a(Y)?p+=Y:p+="%"+H,y+=2;continue}}if(s(k))p+=k;else{let x=w.charCodeAt(y);if(x<128)p+=xe(x)?k:l[x];else if(x<55296||
x>57343)p+=d(x);else if(x<=56319&&y+1<w.length){let H=w.charCodeAt(y+1);H>=56320&&H<=57343?(p+=d(65536+(x-55296<<10)+(H-
56320)),y++):p+=d(65533)}else p+=d(65533)}}return p}function ee(w,p=!1){let y="",k=p&&w[0]!=="/";for(let x=0;x<w.length;x++){
let H=w[x];if(H==="%"&&x+2<w.length){let Y=w.slice(x+1,x+3);if(o(Y)){y+="%"+Y.toUpperCase(),x+=2;continue}}if(H==="/"&&(k=
!1),s(H)&&(H!==":"||!k))y+=H;else{let Y=w.charCodeAt(x);if(Y<128)y+=l[Y];else if(Y<55296||Y>57343)y+=d(Y);else if(Y<=56319&&
x+1<w.length){let Q=w.charCodeAt(x+1);Q>=56320&&Q<=57343?(y+=d(65536+(Y-55296<<10)+(Q-56320)),x++):y+=d(65533)}else y+=d(
65533)}}return y}function re(w,p){let y="";for(let k=0;k<w.length;k++){let x=w[k];if(x==="%"&&k+2<w.length){let H=w.slice(
k+1,k+3);if(o(H)){y+="%"+H.toUpperCase(),k+=2;continue}}if(p(x))y+=x;else{let H=w.charCodeAt(k);if(H<128)y+=l[H];else if(H<
55296||H>57343)y+=d(H);else if(H<=56319&&k+1<w.length){let Y=w.charCodeAt(k+1);Y>=56320&&Y<=57343?(y+=d(65536+(H-55296<<
10)+(Y-56320)),k++):y+=d(65533)}else y+=d(65533)}}return y}function ge(w){return re(w,u)}function Te(w){return re(w,c)}function Ie(w){
return re(w,c)}function xe(w){return w>=48&&w<=57||w>=65&&w<=90||w>=97&&w<=122||w===42||w===43||w===45||w===46||w===47||
w===64||w===95}function Se(w){let p="";for(let y=0;y<w.length;y++){let k=w[y];if(k==="%"&&y+2<w.length){let x=w.slice(y+
1,y+3);if(o(x)){let H=x.toUpperCase(),Y=String.fromCharCode(parseInt(H,16));a(Y)?p+=Y:p+="%"+H,y+=2;continue}}if(c(k))p+=
k;else{let x=w.charCodeAt(y);if(x<128)p+=xe(x)?k:l[x];else if(x<55296||x>57343)p+=d(x);else if(x<=56319&&y+1<w.length){let H=w.
charCodeAt(y+1);H>=56320&&H<=57343?(p+=d(65536+(x-55296<<10)+(H-56320)),y++):p+=d(65533)}else p+=d(65533)}}return p}function j(w){
let p="";for(let y=0;y<w.length;y++){if(w[y]==="%"&&y+2<w.length){let k=w.slice(y+1,y+3);if(o(k)){p+="%"+k.toUpperCase(),
y+=2;continue}}p+=escape(w[y])}return p}function U(w){let p=[];if(w.userinfo!==void 0&&(p.push(ge(w.userinfo)),p.push("@")),
w.host!==void 0){let y=w.host;if(!i(y)){let k=P(y);k.isIPV6!==!0&&k.isIPVFuture!==!0&&(y=D(y,!0),k=P(y)),k.isIPV6===!0||
k.isIPVFuture===!0?y=`[${k.escapedHost}]`:y=V(y,!1)}p.push(y)}if(typeof w.port=="number"||typeof w.port=="string"){let y=String(
w.port);if(!r(y))throw new TypeError("URI port is malformed.");p.push(":"),p.push(y)}return p.length?p.join(""):void 0}t.
exports={nonSimpleDomain:b,recomposeAuthority:U,reescapeHostDelimiters:V,normalizePercentEncoding:D,normalizePathEncoding:Z,
serializePathEncoding:ee,normalizeQueryFragmentEncoding:Se,encodeUserinfo:ge,encodeQuery:Te,encodeFragment:Ie,escapePreservingEscapes:j,
removeDotSegments:I,isIPv4:i,isUUID:n,normalizeIPv6:P,stringArrayToHexStripped:f}})),pT=G(((e,t)=>{let{isUUID:n}=Oz(),i=/^([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-./:;=@]|%[\da-f]{2})+)$/iu,
r=["http","https","ws","wss","urn","urn:uuid"];function o(S){return r.indexOf(S)!==-1}function a(S){return S.secure===!0?
!0:S.secure===!1?!1:S.scheme?S.scheme.length===3&&(S.scheme[0]==="w"||S.scheme[0]==="W")&&(S.scheme[1]==="s"||S.scheme[1]===
"S")&&(S.scheme[2]==="s"||S.scheme[2]==="S"):!1}function s(S){return S.host||(S.error=S.error||"HTTP URIs must have a ho\
st."),S}function c(S){let R=String(S.scheme).toLowerCase()==="https";return(S.port===(R?443:80)||S.port==="")&&(S.port=void 0),
S.path||(S.path="/"),S}function u(S){return S.secure=a(S),S.resourceName=(S.path||"/")+(S.query?"?"+S.query:""),S.path=void 0,
S.query=void 0,S}function l(S){if((S.port===(a(S)?443:80)||S.port==="")&&(S.port=void 0),typeof S.secure=="boolean"&&(S.
scheme=S.secure?"wss":"ws",S.secure=void 0),S.resourceName){let R=S.resourceName.indexOf("?"),C=R===-1?S.resourceName:S.
resourceName.slice(0,R);S.path=C&&C!=="/"?C:void 0,S.query=R===-1?void 0:S.resourceName.slice(R+1),S.resourceName=void 0}
return S.fragment=void 0,S}function d(S,R){if(!S.path)return S.error="URN can not be parsed",S;let C=S.path.match(i);if(C&&
C[0]===S.path){let V=R.scheme||S.scheme||"urn";S.nid=C[1].toLowerCase(),S.nss=C[2];let D=I(`${V}:${R.nid||S.nid}`);S.path=
void 0,D&&(S=D.parse(S,R))}else S.error=S.error||"URN can not be parsed.";return S}function f(S,R){if(S.nid===void 0)throw new Error(
"URN without nid cannot be serialized");let C=R.scheme||S.scheme||"urn",V=S.nid.toLowerCase(),D=I(`${C}:${R.nid||V}`);D&&
(S=D.serialize(S,R));let Z=S,ee=S.nss;return Z.path=`${V||R.nid}:${ee}`,R.skipEscape=!0,Z}function h(S,R){let C=S;return C.
uuid=C.nss,C.nss=void 0,!R.tolerant&&(!C.uuid||!n(C.uuid))&&(C.error=C.error||"UUID is not valid."),C}function v(S){let R=S;
return R.nss=(S.uuid||"").toLowerCase(),R}let _={scheme:"http",domainHost:!0,parse:s,serialize:c},b={scheme:"https",domainHost:_.
domainHost,parse:s,serialize:c},g={scheme:"ws",domainHost:!0,parse:u,serialize:l},z={scheme:"wss",domainHost:g.domainHost,
parse:g.parse,serialize:g.serialize},O={http:_,https:b,ws:g,wss:z,urn:{scheme:"urn",parse:d,serialize:f,skipNormalize:!0},
"urn:uuid":{scheme:"urn:uuid",parse:h,serialize:v,skipNormalize:!0}};Object.setPrototypeOf(O,null);function I(S){return S&&
(O[S]||O[S.toLowerCase()])||void 0}t.exports={wsIsSecure:a,SCHEMES:O,isValidSchemeName:o,getSchemeHandler:I}})),fT=G(((e,t)=>{
let{normalizeIPv6:n,removeDotSegments:i,recomposeAuthority:r,normalizePercentEncoding:o,normalizePathEncoding:a,serializePathEncoding:s,
normalizeQueryFragmentEncoding:c,encodeQuery:u,encodeFragment:l,reescapeHostDelimiters:d,isIPv4:f,nonSimpleDomain:h}=Oz(),
{SCHEMES:v,getSchemeHandler:_}=pT(),b=/^[A-Za-z][A-Za-z0-9+.-]*$/u,g="URI scheme is malformed.";function z(w){let p=unescape(
String(w));if(!b.test(p))throw new TypeError(g);return p}function $(w,p){return typeof w=="string"?w=xe(w,p):typeof w=="\
object"&&(w=Ie(S(w,p),p)),w}function P(w,p,y){let k=y?Object.assign({scheme:"null"},y):{scheme:"null"},{parsed:x,malformedAuthorityOrPort:H,
malformedPercentEncoding:Y,malformedSchemeSpecific:Q,malformedHost:be,malformedScheme:Oe}=Te(w,k),{parsed:E,malformedAuthorityOrPort:L,
malformedPercentEncoding:K,malformedSchemeSpecific:se,malformedHost:le,malformedScheme:me}=Te(p,k);if(H||L||Y||K||Q||se||
be||le||Oe||me)throw new Error(x.error||E.error||"URI is malformed.");let Pe=O(x,E,k,!0),Le=_(y&&y.scheme||Pe.scheme),je=Pe.
host,Ze=je!==void 0&&je!==""&&(f(je)||n(je).isIPV6);ge(Pe,y||{},Le,Ze);let qe=je&&je.indexOf("%")!==-1&&!new RegExp("\\P{\
ASCII}","u").test(je);if(Pe.error&&!qe)throw new Error(Pe.error);return k.skipEscape=!0,S(Pe,k)}function O(w,p,y,k){let x={};
return k||(w=Ie(S(w,y),y),p=Ie(S(p,y),y)),y=y||{},!y.tolerant&&p.scheme?(x.scheme=p.scheme,x.userinfo=p.userinfo,x.host=
p.host,x.port=p.port,x.path=i(p.path||""),x.query=p.query):(p.userinfo!==void 0||p.host!==void 0||p.port!==void 0?(x.userinfo=
p.userinfo,x.host=p.host,x.port=p.port,x.path=i(p.path||""),x.query=p.query):(p.path?(p.path[0]==="/"?x.path=i(p.path):((w.
userinfo!==void 0||w.host!==void 0||w.port!==void 0)&&!w.path?x.path="/"+p.path:w.path?x.path=w.path.slice(0,w.path.lastIndexOf(
"/")+1)+p.path:x.path=p.path,x.path=i(x.path)),x.query=p.query):(x.path=w.path,p.query!==void 0?x.query=p.query:x.query=
w.query),x.userinfo=w.userinfo,x.host=w.host,x.port=w.port),x.scheme=w.scheme),x.fragment=p.fragment,x}function I(w,p,y){
let k=j(w,y),x=j(p,y);return k!==void 0&&x!==void 0&&k===x}function S(w,p){let y={host:w.host,scheme:w.scheme,userinfo:w.
userinfo,port:w.port,path:w.path,query:w.query,nid:w.nid,nss:w.nss,uuid:w.uuid,fragment:w.fragment,reference:w.reference,
resourceName:w.resourceName,secure:w.secure,error:""},k=Object.assign({},p),x=[];y.scheme&&(y.scheme=z(y.scheme));let H=_(
k.scheme||y.scheme);H&&H.serialize&&H.serialize(y,k);let Y=y.userinfo!==void 0||y.host!==void 0||y.port!==void 0,Q=!k.skipEscape&&
y.scheme===void 0&&!Y;y.path!==void 0&&(k.skipEscape?y.path=o(y.path):y.path=s(y.path,Q)),k.reference!=="suffix"&&y.scheme&&
(y.scheme=z(y.scheme),x.push(y.scheme,":"));let be=r(y);if(be!==void 0&&(k.reference!=="suffix"&&x.push("//"),x.push(be),
y.path&&y.path[0]!=="/"&&x.push("/")),y.path!==void 0){let Oe=y.path;!k.absolutePath&&(!H||!H.absolutePath)&&(Oe=i(Oe)),
Q&&(Oe=s(Oe,!0)),be===void 0&&Oe[0]==="/"&&Oe[1]==="/"&&(Oe="/%2F"+Oe.slice(2)),x.push(Oe)}return y.query!==void 0&&x.push(
"?",u(y.query)),y.fragment!==void 0&&x.push("#",l(y.fragment)),x.join("")}let R=/^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u,
C=/^(?:[^#/:?]+:)?\/\/([^/?#]*)/,V=/^(?:[^#/:?]+:)?([/\\\t\n\r]*)/;function D(w,p){if(p[2]!==void 0&&w.path&&w.path[0]!==
"/")return'URI path must start with "/" when authority is present.';if(typeof w.port=="number"&&(w.port<0||w.port>65535))
return"URI port is malformed."}function Z(w){if(w===void 0)return!1;let p=w.indexOf("%");for(;p!==-1;){if(p+2>=w.length||
!/^[\da-f]{2}$/iu.test(w.slice(p+1,p+3)))return!0;p=w.indexOf("%",p+3)}return!1}function ee(w){return w[0]==="["&&w[w.length-
1]==="]"}function re(w){let p=w[4];return Z(w[3])||p!==void 0&&!ee(p)&&Z(p)||Z(w[6])||Z(w[7])||Z(w[8])}function ge(w,p,y,k){
if(!p.unicodeSupport&&(!y||!y.unicodeSupport)&&w.host&&!ee(w.host)&&(p.domainHost||y&&y.domainHost)&&k===!1&&h(w.host))try{
w.host=new URL("http://"+w.host).hostname}catch(x){return w.error=w.error||"Host's domain name can not be converted to A\
SCII: "+x,!0}return!1}function Te(w,p){let y=Object.assign({},p),k={scheme:void 0,userinfo:void 0,host:"",port:void 0,path:"",
query:void 0,fragment:void 0},x=!1,H=!1,Y=!1,Q=!1,be=!1,Oe=!1,E=!1;y.reference==="suffix"&&(y.scheme?w=y.scheme+":"+w:w=
"//"+w);let L=w.match(C);L!==null&&L[1].indexOf("\\")!==-1&&(k.error="URI authority must not contain a literal backslash\
.",x=!0);let K=w.match(V);if(K!==null){let le=K[1],me=le.replace(/[\t\n\r]/g,"");me.length>=2&&(me.slice(0,2)!=="//"?(k.
error=k.error||"URI authority must not contain a literal backslash.",x=!0):le.length!==me.length&&(k.error=k.error||"URI\
 authority introducer must not contain whitespace.",x=!0))}let se=w.match(R);if(se){if(k.scheme=se[1],k.userinfo=se[3],k.
host=se[4],k.port=parseInt(se[5],10),k.path=se[6]||"",k.query=se[7],k.fragment=se[8],k.scheme!==void 0){let Pe=unescape(
k.scheme);b.test(Pe)?k.scheme=Pe.toLowerCase():(k.error=k.error||g,Oe=!0)}H=re(se),H&&(k.error=k.error||"URI contains ma\
lformed percent-encoding."),isNaN(k.port)&&(k.port=se[5]);let le=D(k,se);if(le!==void 0&&(k.error=k.error||le,x=!0),k.host)
if(f(k.host)===!1){let Pe=ee(k.host),Le=k.host.indexOf("[")!==-1||k.host.indexOf("]")!==-1,je=n(k.host);E=je.isIPV6||je.
isIPVFuture===!0,be=Le&&(!Pe||je.error===!0),k.host=E?je.host:je.host.toLowerCase(),be&&(k.error=k.error||"URI host is m\
alformed.",x=!0)}else E=!0;k.scheme===void 0&&k.userinfo===void 0&&k.host===void 0&&k.port===void 0&&k.query===void 0&&!k.
path?k.reference="same-document":k.scheme===void 0?k.reference="relative":k.fragment===void 0?k.reference="absolute":k.reference=
"uri",y.reference&&y.reference!=="suffix"&&y.reference!==k.reference&&(k.error=k.error||"URI is not a "+y.reference+" re\
ference.");let me=_(y.scheme||k.scheme);if(be||(Q=ge(k,y,me,E)),w.indexOf("%")!==-1&&k.host!==void 0&&!be){let Pe=E?k.host:
o(k.host,!0);E||(Pe=o(Pe.toLowerCase())),k.host=d(Pe,E)}(!me||me&&!me.skipNormalize)&&(k.path&&(k.path=a(k.path)),k.query&&
(k.query=c(k.query)),k.fragment&&(k.fragment=c(k.fragment))),me&&me.parse&&(me.parse(k,y),me===v.urn&&k.nid===void 0&&(Y=
!0))}else k.error=k.error||"URI can not be parsed.";return{parsed:k,malformedAuthorityOrPort:x,malformedPercentEncoding:H,
malformedSchemeSpecific:Y,malformedHost:Q,malformedScheme:Oe}}function Ie(w,p){return Te(w,p).parsed}function xe(w,p){return Se(
w,p).normalized}function Se(w,p){let{parsed:y,malformedAuthorityOrPort:k,malformedPercentEncoding:x,malformedSchemeSpecific:H,
malformedHost:Y,malformedScheme:Q}=Te(w,p);return{normalized:k||x||H||Y||Q?w:S(y,p),malformedAuthorityOrPort:k,malformedPercentEncoding:x,
malformedSchemeSpecific:H,malformedHost:Y,malformedScheme:Q}}function j(w,p){if(typeof w!="string"&&typeof w!="object")return;
let y;try{y=typeof w=="string"?w:S(w,p)}catch{return}let{normalized:k,malformedAuthorityOrPort:x,malformedPercentEncoding:H,
malformedSchemeSpecific:Y,malformedHost:Q,malformedScheme:be}=Se(y,p);return x||H||Y||Q||be?void 0:k}let U={SCHEMES:v,normalize:$,
resolve:P,resolveComponent:O,equal:I,serialize:S,parse:Ie};t.exports=U,t.exports.default=U,t.exports.fastUri=U})),hT=G((e=>{
Object.defineProperty(e,"__esModule",{value:!0});let t=fT();t.code='require("ajv/dist/runtime/uri").default',e.default=t})),
py=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CodeGen=e.Name=e.nil=e.stringify=e.str=e._=e.KeywordCxt=void 0;
var t=qo();Object.defineProperty(e,"KeywordCxt",{enumerable:!0,get:function(){return t.KeywordCxt}});var n=$e();Object.defineProperty(
e,"_",{enumerable:!0,get:function(){return n._}}),Object.defineProperty(e,"str",{enumerable:!0,get:function(){return n.str}}),
Object.defineProperty(e,"stringify",{enumerable:!0,get:function(){return n.stringify}}),Object.defineProperty(e,"nil",{enumerable:!0,
get:function(){return n.nil}}),Object.defineProperty(e,"Name",{enumerable:!0,get:function(){return n.Name}}),Object.defineProperty(
e,"CodeGen",{enumerable:!0,get:function(){return n.CodeGen}});let i=Ga(),r=Uo(),o=Ez(),a=xd(),s=$e(),c=Td(),u=Pd(),l=Ee(),
d=mT(),f=hT(),h=(j,U)=>new RegExp(j,U);h.code="new RegExp";let v=["removeAdditional","useDefaults","coerceTypes"],_=new Set(
["validate","serialize","parse","wrapper","root","schema","keyword","pattern","formats","validate$data","func","obj","Er\
ror"]),b={errorDataPath:"",format:"`validateFormats: false` can be used instead.",nullable:'"nullable" keyword is suppor\
ted by default.',jsonPointers:"Deprecated jsPropertySyntax can be used instead.",extendRefs:"Deprecated ignoreKeywordsWi\
thRef can be used instead.",missingRefs:"Pass empty schema with $id that should be ignored to ajv.addSchema.",processCode:"\
Use option `code: {process: (code, schemaEnv: object) => string}`",sourceCode:"Use option `code: {source: true}`",strictDefaults:"\
It is default now, see option `strict`.",strictKeywords:"It is default now, see option `strict`.",uniqueItems:'"uniqueIt\
ems" keyword is always validated.',unknownFormats:"Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` o\
ption).",cache:"Map is used as cache, schema object as key.",serialize:"Map is used as cache, schema object as key.",ajvErrors:"\
It is default now."},g={ignoreKeywordsWithRef:"",jsPropertySyntax:"",unicode:'"minLength"/"maxLength" account for unicod\
e characters by default.'},z=200;function $(j){var U,w,p,y,k,x,H,Y,Q,be,Oe,E,L,K,se,le,me,Pe,Le,je,Ze,qe,kt,Xe,Bt;let xt=j.
strict,Kt=(U=j.code)===null||U===void 0?void 0:U.optimize,cr=Kt===!0||Kt===void 0?1:Kt||0,ur=(p=(w=j.code)===null||w===void 0?
void 0:w.regExp)!==null&&p!==void 0?p:h,qr=(y=j.uriResolver)!==null&&y!==void 0?y:f.default;return{strictSchema:(x=(k=j.
strictSchema)!==null&&k!==void 0?k:xt)!==null&&x!==void 0?x:!0,strictNumbers:(Y=(H=j.strictNumbers)!==null&&H!==void 0?H:
xt)!==null&&Y!==void 0?Y:!0,strictTypes:(be=(Q=j.strictTypes)!==null&&Q!==void 0?Q:xt)!==null&&be!==void 0?be:"log",strictTuples:(E=
(Oe=j.strictTuples)!==null&&Oe!==void 0?Oe:xt)!==null&&E!==void 0?E:"log",strictRequired:(K=(L=j.strictRequired)!==null&&
L!==void 0?L:xt)!==null&&K!==void 0?K:!1,code:j.code?{...j.code,optimize:cr,regExp:ur}:{optimize:cr,regExp:ur},loopRequired:(se=
j.loopRequired)!==null&&se!==void 0?se:z,loopEnum:(le=j.loopEnum)!==null&&le!==void 0?le:z,meta:(me=j.meta)!==null&&me!==
void 0?me:!0,messages:(Pe=j.messages)!==null&&Pe!==void 0?Pe:!0,inlineRefs:(Le=j.inlineRefs)!==null&&Le!==void 0?Le:!0,schemaId:(je=
j.schemaId)!==null&&je!==void 0?je:"$id",addUsedSchema:(Ze=j.addUsedSchema)!==null&&Ze!==void 0?Ze:!0,validateSchema:(qe=
j.validateSchema)!==null&&qe!==void 0?qe:!0,validateFormats:(kt=j.validateFormats)!==null&&kt!==void 0?kt:!0,unicodeRegExp:(Xe=
j.unicodeRegExp)!==null&&Xe!==void 0?Xe:!0,int32range:(Bt=j.int32range)!==null&&Bt!==void 0?Bt:!0,uriResolver:qr}}var P=class{constructor(j={}){
this.schemas={},this.refs={},this.formats={},this._compilations=new Set,this._loading={},this._cache=new Map,j=this.opts=
{...j,...$(j)};let{es5:U,lines:w}=this.opts.code;this.scope=new s.ValueScope({scope:{},prefixes:_,es5:U,lines:w}),this.logger=
Z(j.logger);let p=j.validateFormats;j.validateFormats=!1,this.RULES=(0,o.getRules)(),O.call(this,b,j,"NOT SUPPORTED"),O.
call(this,g,j,"DEPRECATED","warn"),this._metaOpts=V.call(this),j.formats&&R.call(this),this._addVocabularies(),this._addDefaultMetaSchema(),
j.keywords&&C.call(this,j.keywords),typeof j.meta=="object"&&this.addMetaSchema(j.meta),S.call(this),j.validateFormats=p}_addVocabularies(){
this.addKeyword("$async")}_addDefaultMetaSchema(){let{$data:j,meta:U,schemaId:w}=this.opts,p=d;w==="id"&&(p={...d},p.id=
p.$id,delete p.$id),U&&j&&this.addMetaSchema(p,p[w],!1)}defaultMeta(){let{meta:j,schemaId:U}=this.opts;return this.opts.
defaultMeta=typeof j=="object"?j[U]||j:void 0}validate(j,U){let w;if(typeof j=="string"){if(w=this.getSchema(j),!w)throw new Error(
`no schema with key or ref "${j}"`)}else w=this.compile(j);let p=w(U);return"$async"in w||(this.errors=w.errors),p}compile(j,U){
let w=this._addSchema(j,U);return w.validate||this._compileSchemaEnv(w)}compileAsync(j,U){if(typeof this.opts.loadSchema!=
"function")throw new Error("options.loadSchema should be a function");let{loadSchema:w}=this.opts;return p.call(this,j,U);
async function p(Q,be){await y.call(this,Q.$schema);let Oe=this._addSchema(Q,be);return Oe.validate||k.call(this,Oe)}async function y(Q){
Q&&!this.getSchema(Q)&&await p.call(this,{$ref:Q},!0)}async function k(Q){try{return this._compileSchemaEnv(Q)}catch(be){
if(!(be instanceof r.default))throw be;return x.call(this,be),await H.call(this,be.missingSchema),k.call(this,Q)}}function x({
missingSchema:Q,missingRef:be}){if(this.refs[Q])throw new Error(`AnySchema ${Q} is loaded but ${be} cannot be resolved`)}
async function H(Q){let be=await Y.call(this,Q);this.refs[Q]||await y.call(this,be.$schema),this.refs[Q]||this.addSchema(
be,Q,U)}async function Y(Q){let be=this._loading[Q];if(be)return be;try{return await(this._loading[Q]=w(Q))}finally{delete this.
_loading[Q]}}}addSchema(j,U,w,p=this.opts.validateSchema){if(Array.isArray(j)){for(let k of j)this.addSchema(k,void 0,w,
p);return this}let y;if(typeof j=="object"){let{schemaId:k}=this.opts;if(y=j[k],y!==void 0&&typeof y!="string")throw new Error(
`schema ${k} must be string`)}return U=(0,c.normalizeId)(U||y),this._checkUnique(U),this.schemas[U]=this._addSchema(j,w,
U,p,!0),this}addMetaSchema(j,U,w=this.opts.validateSchema){return this.addSchema(j,U,!0,w),this}validateSchema(j,U){if(typeof j==
"boolean")return!0;let w;if(w=j.$schema,w!==void 0&&typeof w!="string")throw new Error("$schema must be a string");if(w=
w||this.opts.defaultMeta||this.defaultMeta(),!w)return this.logger.warn("meta-schema not available"),this.errors=null,!0;
let p=this.validate(w,j);if(!p&&U){let y="schema is invalid: "+this.errorsText();if(this.opts.validateSchema==="log")this.
logger.error(y);else throw new Error(y)}return p}getSchema(j){let U;for(;typeof(U=I.call(this,j))=="string";)j=U;if(U===
void 0){let{schemaId:w}=this.opts,p=new a.SchemaEnv({schema:{},schemaId:w});if(U=a.resolveSchema.call(this,p,j),!U)return;
this.refs[j]=U}return U.validate||this._compileSchemaEnv(U)}removeSchema(j){if(j instanceof RegExp)return this._removeAllSchemas(
this.schemas,j),this._removeAllSchemas(this.refs,j),this;switch(typeof j){case"undefined":return this._removeAllSchemas(
this.schemas),this._removeAllSchemas(this.refs),this._cache.clear(),this;case"string":{let U=I.call(this,j);return typeof U==
"object"&&this._cache.delete(U.schema),delete this.schemas[j],delete this.refs[j],this}case"object":{let U=j;this._cache.
delete(U);let w=j[this.opts.schemaId];return w&&(w=(0,c.normalizeId)(w),delete this.schemas[w],delete this.refs[w]),this}default:
throw new Error("ajv.removeSchema: invalid parameter")}}addVocabulary(j){for(let U of j)this.addKeyword(U);return this}addKeyword(j,U){
let w;if(typeof j=="string")w=j,typeof U=="object"&&(this.logger.warn("these parameters are deprecated, see docs for add\
Keyword"),U.keyword=w);else if(typeof j=="object"&&U===void 0){if(U=j,w=U.keyword,Array.isArray(w)&&!w.length)throw new Error(
"addKeywords: keyword must be string or non-empty array")}else throw new Error("invalid addKeywords parameters");if(re.call(
this,w,U),!U)return(0,l.eachItem)(w,y=>ge.call(this,y)),this;Ie.call(this,U);let p={...U,type:(0,u.getJSONTypes)(U.type),
schemaType:(0,u.getJSONTypes)(U.schemaType)};return(0,l.eachItem)(w,p.type.length===0?y=>ge.call(this,y,p):y=>p.type.forEach(
k=>ge.call(this,y,p,k))),this}getKeyword(j){let U=this.RULES.all[j];return typeof U=="object"?U.definition:!!U}removeKeyword(j){
let{RULES:U}=this;delete U.keywords[j],delete U.all[j];for(let w of U.rules){let p=w.rules.findIndex(y=>y.keyword===j);p>=
0&&w.rules.splice(p,1)}return this}addFormat(j,U){return typeof U=="string"&&(U=new RegExp(U)),this.formats[j]=U,this}errorsText(j=this.
errors,{separator:U=", ",dataVar:w="data"}={}){return!j||j.length===0?"No errors":j.map(p=>`${w}${p.instancePath} ${p.message}`).
reduce((p,y)=>p+U+y)}$dataMetaSchema(j,U){let w=this.RULES.all;j=JSON.parse(JSON.stringify(j));for(let p of U){let y=p.split(
"/").slice(1),k=j;for(let x of y)k=k[x];for(let x in w){let H=w[x];if(typeof H!="object")continue;let{$data:Y}=H.definition,
Q=k[x];Y&&Q&&(k[x]=Se(Q))}}return j}_removeAllSchemas(j,U){for(let w in j){let p=j[w];(!U||U.test(w))&&(typeof p=="strin\
g"?delete j[w]:p&&!p.meta&&(this._cache.delete(p.schema),delete j[w]))}}_addSchema(j,U,w,p=this.opts.validateSchema,y=this.
opts.addUsedSchema){let k,{schemaId:x}=this.opts;if(typeof j=="object")k=j[x];else{if(this.opts.jtd)throw new Error("sch\
ema must be object");if(typeof j!="boolean")throw new Error("schema must be object or boolean")}let H=this._cache.get(j);
if(H!==void 0)return H;w=(0,c.normalizeId)(k||w);let Y=c.getSchemaRefs.call(this,j,w);return H=new a.SchemaEnv({schema:j,
schemaId:x,meta:U,baseId:w,localRefs:Y}),this._cache.set(H.schema,H),y&&!w.startsWith("#")&&(w&&this._checkUnique(w),this.
refs[w]=H),p&&this.validateSchema(j,!0),H}_checkUnique(j){if(this.schemas[j]||this.refs[j])throw new Error(`schema with \
key or id "${j}" already exists`)}_compileSchemaEnv(j){if(j.meta?this._compileMetaSchema(j):a.compileSchema.call(this,j),
!j.validate)throw new Error("ajv implementation error");return j.validate}_compileMetaSchema(j){let U=this.opts;this.opts=
this._metaOpts;try{a.compileSchema.call(this,j)}finally{this.opts=U}}};P.ValidationError=i.default,P.MissingRefError=r.default,
e.default=P;function O(j,U,w,p="error"){for(let y in j){let k=y;k in U&&this.logger[p](`${w}: option ${y}. ${j[k]}`)}}function I(j){
return j=(0,c.normalizeId)(j),this.schemas[j]||this.refs[j]}function S(){let j=this.opts.schemas;if(j)if(Array.isArray(j))
this.addSchema(j);else for(let U in j)this.addSchema(j[U],U)}function R(){for(let j in this.opts.formats){let U=this.opts.
formats[j];U&&this.addFormat(j,U)}}function C(j){if(Array.isArray(j)){this.addVocabulary(j);return}this.logger.warn("key\
words option as map is deprecated, pass array");for(let U in j){let w=j[U];w.keyword||(w.keyword=U),this.addKeyword(w)}}
function V(){let j={...this.opts};for(let U of v)delete j[U];return j}let D={log(){},warn(){},error(){}};function Z(j){if(j===
!1)return D;if(j===void 0)return console;if(j.log&&j.warn&&j.error)return j;throw new Error("logger must implement log, \
warn and error methods")}let ee=/^[a-z_$][a-z0-9_$:-]*$/i;function re(j,U){let{RULES:w}=this;if((0,l.eachItem)(j,p=>{if(w.
keywords[p])throw new Error(`Keyword ${p} is already defined`);if(!ee.test(p))throw new Error(`Keyword ${p} has invalid \
name`)}),!!U&&U.$data&&!("code"in U||"validate"in U))throw new Error('$data keyword must have "code" or "validate" funct\
ion')}function ge(j,U,w){var p;let y=U?.post;if(w&&y)throw new Error('keyword with "post" flag cannot have "type"');let{
RULES:k}=this,x=y?k.post:k.rules.find(({type:Y})=>Y===w);if(x||(x={type:w,rules:[]},k.rules.push(x)),k.keywords[j]=!0,!U)
return;let H={keyword:j,definition:{...U,type:(0,u.getJSONTypes)(U.type),schemaType:(0,u.getJSONTypes)(U.schemaType)}};U.
before?Te.call(this,x,H,U.before):x.rules.push(H),k.all[j]=H,(p=U.implements)===null||p===void 0||p.forEach(Y=>this.addKeyword(
Y))}function Te(j,U,w){let p=j.rules.findIndex(y=>y.keyword===w);p>=0?j.rules.splice(p,0,U):(j.rules.push(U),this.logger.
warn(`rule ${w} is not defined`))}function Ie(j){let{metaSchema:U}=j;U!==void 0&&(j.$data&&this.opts.$data&&(U=Se(U)),j.
validateSchema=this.compile(U,!0))}let xe={$ref:"https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/dat\
a.json#"};function Se(j){return{anyOf:[j,xe]}}})),gT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t={keyword:"\
id",code(){throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID')}};e.default=t})),fy=G((e=>{Object.defineProperty(
e,"__esModule",{value:!0}),e.callRef=e.getValidate=void 0;let t=Uo(),n=Mt(),i=$e(),r=Dt(),o=xd(),a=Ee(),s={keyword:"$ref",
schemaType:"string",code(l){let{gen:d,schema:f,it:h}=l,{baseId:v,schemaEnv:_,validateName:b,opts:g,self:z}=h,{root:$}=_;
if((f==="#"||f==="#/")&&v===$.baseId)return O();let P=o.resolveRef.call(z,$,v,f);if(P===void 0)throw new t.default(h.opts.
uriResolver,v,f);if(P instanceof o.SchemaEnv)return I(P);return S(P);function O(){if(_===$)return u(l,b,_,_.$async);let R=d.
scopeValue("root",{ref:$});return u(l,(0,i._)`${R}.validate`,$,$.$async)}function I(R){u(l,c(l,R),R,R.$async)}function S(R){
let C=d.scopeValue("schema",g.code.source===!0?{ref:R,code:(0,i.stringify)(R)}:{ref:R}),V=d.name("valid"),D=l.subschema(
{schema:R,dataTypes:[],schemaPath:i.nil,topSchemaRef:C,errSchemaPath:f},V);l.mergeEvaluated(D),l.ok(V)}}};function c(l,d){
let{gen:f}=l;return d.validate?f.scopeValue("validate",{ref:d.validate}):(0,i._)`${f.scopeValue("wrapper",{ref:d})}.validate`}
e.getValidate=c;function u(l,d,f,h){let{gen:v,it:_}=l,{allErrors:b,schemaEnv:g,opts:z}=_,$=z.passContext?r.default.this:
i.nil;h?P():O();function P(){if(!g.$async)throw new Error("async schema referenced by sync schema");let R=v.let("valid");
v.try(()=>{v.code((0,i._)`await ${(0,n.callValidateCode)(l,d,$)}`),S(d),b||v.assign(R,!0)},C=>{v.if((0,i._)`!(${C} instanceof ${_.
ValidationError})`,()=>v.throw(C)),I(C),b||v.assign(R,!1)}),l.ok(R)}function O(){l.result((0,n.callValidateCode)(l,d,$),
()=>S(d),()=>I(d))}function I(R){let C=(0,i._)`${R}.errors`;v.assign(r.default.vErrors,(0,i._)`${r.default.vErrors} === null ? ${C} : ${r.
default.vErrors}.concat(${C})`),v.assign(r.default.errors,(0,i._)`${r.default.vErrors}.length`)}function S(R){var C;if(!_.
opts.unevaluated)return;let V=(C=f?.validate)===null||C===void 0?void 0:C.evaluated;if(_.props!==!0)if(V&&!V.dynamicProps)
V.props!==void 0&&(_.props=a.mergeEvaluated.props(v,V.props,_.props));else{let D=v.var("props",(0,i._)`${R}.evaluated.props`);
_.props=a.mergeEvaluated.props(v,D,_.props,i.Name)}if(_.items!==!0)if(V&&!V.dynamicItems)V.items!==void 0&&(_.items=a.mergeEvaluated.
items(v,V.items,_.items));else{let D=v.var("items",(0,i._)`${R}.evaluated.items`);_.items=a.mergeEvaluated.items(v,D,_.items,
i.Name)}}}e.callRef=u,e.default=s})),jz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=gT(),n=fy(),i=["$s\
chema","$id","$defs","$vocabulary",{keyword:"$comment"},"definitions",t.default,n.default];e.default=i})),vT=G((e=>{Object.
defineProperty(e,"__esModule",{value:!0});let t=$e(),n=t.operators,i={maximum:{okStr:"<=",ok:n.LTE,fail:n.GT},minimum:{okStr:"\
>=",ok:n.GTE,fail:n.LT},exclusiveMaximum:{okStr:"<",ok:n.LT,fail:n.GTE},exclusiveMinimum:{okStr:">",ok:n.GT,fail:n.LTE}},
r={keyword:Object.keys(i),type:"number",schemaType:"number",$data:!0,error:{message:({keyword:o,schemaCode:a})=>(0,t.str)`must be ${i[o].
okStr} ${a}`,params:({keyword:o,schemaCode:a})=>(0,t._)`{comparison: ${i[o].okStr}, limit: ${a}}`},code(o){let{keyword:a,
data:s,schemaCode:c}=o;o.fail$data((0,t._)`${s} ${i[a].fail} ${c} || isNaN(${s})`)}};e.default=r})),yT=G((e=>{Object.defineProperty(
e,"__esModule",{value:!0});let t=$e(),n={keyword:"multipleOf",type:"number",schemaType:"number",$data:!0,error:{message:({
schemaCode:i})=>(0,t.str)`must be multiple of ${i}`,params:({schemaCode:i})=>(0,t._)`{multipleOf: ${i}}`},code(i){let{gen:r,
data:o,schemaCode:a,it:s}=i,c=s.opts.multipleOfPrecision,u=r.let("res"),l=c?(0,t._)`Math.abs(Math.round(${u}) - ${u}) > 1e-${c}`:
(0,t._)`${u} !== parseInt(${u})`;i.fail$data((0,t._)`(${a} === 0 || (${u} = ${o}/${a}, ${l}))`)}};e.default=n})),_T=G((e=>{
Object.defineProperty(e,"__esModule",{value:!0});function t(n){let i=n.length,r=0,o=0,a;for(;o<i;)r++,a=n.charCodeAt(o++),
a>=55296&&a<=56319&&o<i&&(a=n.charCodeAt(o),(a&64512)===56320&&o++);return r}e.default=t,t.code='require("ajv/dist/runti\
me/ucs2length").default'})),bT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=$e(),n=Ee(),i=_T(),r={keyword:[
"maxLength","minLength"],type:"string",schemaType:"number",$data:!0,error:{message({keyword:o,schemaCode:a}){let s=o==="\
maxLength"?"more":"fewer";return(0,t.str)`must NOT have ${s} than ${a} characters`},params:({schemaCode:o})=>(0,t._)`{limit: ${o}}`},
code(o){let{keyword:a,data:s,schemaCode:c,it:u}=o,l=a==="maxLength"?t.operators.GT:t.operators.LT,d=u.opts.unicode===!1?
(0,t._)`${s}.length`:(0,t._)`${(0,n.useFunc)(o.gen,i.default)}(${s})`;o.fail$data((0,t._)`${d} ${l} ${c}`)}};e.default=r})),
$T=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Mt(),n=Ee(),i=$e(),r={keyword:"pattern",type:"string",schemaType:"\
string",$data:!0,error:{message:({schemaCode:o})=>(0,i.str)`must match pattern "${o}"`,params:({schemaCode:o})=>(0,i._)`{pattern: ${o}}`},
code(o){let{gen:a,data:s,$data:c,schema:u,schemaCode:l,it:d}=o,f=d.opts.unicodeRegExp?"u":"";if(c){let{regExp:h}=d.opts.
code,v=h.code==="new RegExp"?(0,i._)`new RegExp`:(0,n.useFunc)(a,h),_=a.let("valid");a.try(()=>a.assign(_,(0,i._)`${v}(${l}, ${f}).test(${s})`),
()=>a.assign(_,!1)),o.fail$data((0,i._)`!${_}`)}else{let h=(0,t.usePattern)(o,u);o.fail$data((0,i._)`!${h}.test(${s})`)}}};
e.default=r})),ST=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=$e(),n={keyword:["maxProperties","minPro\
perties"],type:"object",schemaType:"number",$data:!0,error:{message({keyword:i,schemaCode:r}){let o=i==="maxProperties"?
"more":"fewer";return(0,t.str)`must NOT have ${o} than ${r} properties`},params:({schemaCode:i})=>(0,t._)`{limit: ${i}}`},
code(i){let{keyword:r,data:o,schemaCode:a}=i,s=r==="maxProperties"?t.operators.GT:t.operators.LT;i.fail$data((0,t._)`Object.keys(${o}).length ${s} ${a}`)}};
e.default=n})),zT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Mt(),n=$e(),i=Ee(),r={keyword:"required",
type:"object",schemaType:"array",$data:!0,error:{message:({params:{missingProperty:o}})=>(0,n.str)`must have required property '${o}'`,
params:({params:{missingProperty:o}})=>(0,n._)`{missingProperty: ${o}}`},code(o){let{gen:a,schema:s,schemaCode:c,data:u,
$data:l,it:d}=o,{opts:f}=d;if(!l&&s.length===0)return;let h=s.length>=f.loopRequired;if(d.allErrors?v():_(),f.strictRequired){
let z=o.parentSchema.properties,{definedProperties:$}=o.it;for(let P of s)if(z?.[P]===void 0&&!$.has(P)){let O=`required\
 property "${P}" is not defined at "${d.schemaEnv.baseId+d.errSchemaPath}" (strictRequired)`;(0,i.checkStrictMode)(d,O,d.
opts.strictRequired)}}function v(){if(h||l)o.block$data(n.nil,b);else for(let z of s)(0,t.checkReportMissingProp)(o,z)}function _(){
let z=a.let("missing");if(h||l){let $=a.let("valid",!0);o.block$data($,()=>g(z,$)),o.ok($)}else a.if((0,t.checkMissingProp)(
o,s,z)),(0,t.reportMissingProp)(o,z),a.else()}function b(){a.forOf("prop",c,z=>{o.setParams({missingProperty:z}),a.if((0,t.
noPropertyInData)(a,u,z,f.ownProperties),()=>o.error())})}function g(z,$){o.setParams({missingProperty:z}),a.forOf(z,c,()=>{
a.assign($,(0,t.propertyInData)(a,u,z,f.ownProperties)),a.if((0,n.not)($),()=>{o.error(),a.break()})},n.nil)}}};e.default=
r})),wT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=$e(),n={keyword:["maxItems","minItems"],type:"arra\
y",schemaType:"number",$data:!0,error:{message({keyword:i,schemaCode:r}){let o=i==="maxItems"?"more":"fewer";return(0,t.
str)`must NOT have ${o} than ${r} items`},params:({schemaCode:i})=>(0,t._)`{limit: ${i}}`},code(i){let{keyword:r,data:o,
schemaCode:a}=i,s=r==="maxItems"?t.operators.GT:t.operators.LT;i.fail$data((0,t._)`${o}.length ${s} ${a}`)}};e.default=n})),
hy=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=xz();t.code='require("ajv/dist/runtime/equal").default',
e.default=t})),kT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Pd(),n=$e(),i=Ee(),r=hy(),o={keyword:"un\
iqueItems",type:"array",schemaType:"boolean",$data:!0,error:{message:({params:{i:a,j:s}})=>(0,n.str)`must NOT have duplicate items (items ## ${s} and ${a} are identical)`,
params:({params:{i:a,j:s}})=>(0,n._)`{i: ${a}, j: ${s}}`},code(a){let{gen:s,data:c,$data:u,schema:l,parentSchema:d,schemaCode:f,
it:h}=a;if(!u&&!l)return;let v=s.let("valid"),_=d.items?(0,t.getSchemaTypes)(d.items):[];a.block$data(v,b,(0,n._)`${f} === false`),
a.ok(v);function b(){let P=s.let("i",(0,n._)`${c}.length`),O=s.let("j");a.setParams({i:P,j:O}),s.assign(v,!0),s.if((0,n.
_)`${P} > 1`,()=>(g()?z:$)(P,O))}function g(){return _.length>0&&!_.some(P=>P==="object"||P==="array")}function z(P,O){let I=s.
name("item"),S=(0,t.checkDataTypes)(_,I,h.opts.strictNumbers,t.DataType.Wrong),R=s.const("indices",(0,n._)`{}`);s.for((0,n.
_)`;${P}--;`,()=>{s.let(I,(0,n._)`${c}[${P}]`),s.if(S,(0,n._)`continue`),_.length>1&&s.if((0,n._)`typeof ${I} == "string"`,
(0,n._)`${I} += "_"`),s.if((0,n._)`typeof ${R}[${I}] == "number"`,()=>{s.assign(O,(0,n._)`${R}[${I}]`),a.error(),s.assign(
v,!1).break()}).code((0,n._)`${R}[${I}] = ${P}`)})}function $(P,O){let I=(0,i.useFunc)(s,r.default),S=s.name("outer");s.
label(S).for((0,n._)`;${P}--;`,()=>s.for((0,n._)`${O} = ${P}; ${O}--;`,()=>s.if((0,n._)`${I}(${c}[${P}], ${c}[${O}])`,()=>{
a.error(),s.assign(v,!1).break(S)})))}}};e.default=o})),IT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=$e(),
n=Ee(),i=hy(),r={keyword:"const",$data:!0,error:{message:"must be equal to constant",params:({schemaCode:o})=>(0,t._)`{allowedValue: ${o}}`},
code(o){let{gen:a,data:s,$data:c,schemaCode:u,schema:l}=o;c||l&&typeof l=="object"?o.fail$data((0,t._)`!${(0,n.useFunc)(
a,i.default)}(${s}, ${u})`):o.fail((0,t._)`${l} !== ${s}`)}};e.default=r})),RT=G((e=>{Object.defineProperty(e,"__esModul\
e",{value:!0});let t=$e(),n=Ee(),i=hy(),r={keyword:"enum",schemaType:"array",$data:!0,error:{message:"must be equal to o\
ne of the allowed values",params:({schemaCode:o})=>(0,t._)`{allowedValues: ${o}}`},code(o){let{gen:a,data:s,$data:c,schema:u,
schemaCode:l,it:d}=o;if(!c&&u.length===0)throw new Error("enum must have non-empty array");let f=u.length>=d.opts.loopEnum,
h,v=()=>h??(h=(0,n.useFunc)(a,i.default)),_;if(f||c)_=a.let("valid"),o.block$data(_,b);else{if(!Array.isArray(u))throw new Error(
"ajv implementation error");let z=a.const("vSchema",l);_=(0,t.or)(...u.map(($,P)=>g(z,P)))}o.pass(_);function b(){a.assign(
_,!1),a.forOf("v",l,z=>a.if((0,t._)`${v()}(${s}, ${z})`,()=>a.assign(_,!0).break()))}function g(z,$){let P=u[$];return typeof P==
"object"&&P!==null?(0,t._)`${v()}(${s}, ${z}[${$}])`:(0,t._)`${s} === ${P}`}}};e.default=r})),Nz=G((e=>{Object.defineProperty(
e,"__esModule",{value:!0});let t=vT(),n=yT(),i=bT(),r=$T(),o=ST(),a=zT(),s=wT(),c=kT(),u=IT(),l=RT(),d=[t.default,n.default,
i.default,r.default,o.default,a.default,s.default,c.default,{keyword:"type",schemaType:["string","array"]},{keyword:"nul\
lable",schemaType:"boolean"},u.default,l.default];e.default=d})),Cz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),
e.validateAdditionalItems=void 0;let t=$e(),n=Ee(),i={keyword:"additionalItems",type:"array",schemaType:["boolean","obje\
ct"],before:"uniqueItems",error:{message:({params:{len:o}})=>(0,t.str)`must NOT have more than ${o} items`,params:({params:{
len:o}})=>(0,t._)`{limit: ${o}}`},code(o){let{parentSchema:a,it:s}=o,{items:c}=a;if(!Array.isArray(c)){(0,n.checkStrictMode)(
s,'"additionalItems" is ignored when "items" is not an array of schemas');return}r(o,c)}};function r(o,a){let{gen:s,schema:c,
data:u,keyword:l,it:d}=o;d.items=!0;let f=s.const("len",(0,t._)`${u}.length`);if(c===!1)o.setParams({len:a.length}),o.pass(
(0,t._)`${f} <= ${a.length}`);else if(typeof c=="object"&&!(0,n.alwaysValidSchema)(d,c)){let v=s.var("valid",(0,t._)`${f} <= ${a.
length}`);s.if((0,t.not)(v),()=>h(v)),o.ok(v)}function h(v){s.forRange("i",a.length,f,_=>{o.subschema({keyword:l,dataProp:_,
dataPropType:n.Type.Num},v),d.allErrors||s.if((0,t.not)(v),()=>s.break())})}}e.validateAdditionalItems=r,e.default=i})),
Az=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.validateTuple=void 0;let t=$e(),n=Ee(),i=Mt(),r={keyword:"i\
tems",type:"array",schemaType:["object","array","boolean"],before:"uniqueItems",code(a){let{schema:s,it:c}=a;if(Array.isArray(
s))return o(a,"additionalItems",s);c.items=!0,!(0,n.alwaysValidSchema)(c,s)&&a.ok((0,i.validateArray)(a))}};function o(a,s,c=a.
schema){let{gen:u,parentSchema:l,data:d,keyword:f,it:h}=a;b(l),h.opts.unevaluated&&c.length&&h.items!==!0&&(h.items=n.mergeEvaluated.
items(u,c.length,h.items));let v=u.name("valid"),_=u.const("len",(0,t._)`${d}.length`);c.forEach((g,z)=>{(0,n.alwaysValidSchema)(
h,g)||(u.if((0,t._)`${_} > ${z}`,()=>a.subschema({keyword:f,schemaProp:z,dataProp:z},v)),a.ok(v))});function b(g){let{opts:z,
errSchemaPath:$}=h,P=c.length,O=P===g.minItems&&(P===g.maxItems||g[s]===!1);if(z.strictTuples&&!O){let I=`"${f}" is ${P}\
-tuple, but minItems or maxItems/${s} are not specified or different at path "${$}"`;(0,n.checkStrictMode)(h,I,z.strictTuples)}}}
e.validateTuple=o,e.default=r})),PT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Az(),n={keyword:"prefi\
xItems",type:"array",schemaType:["array"],before:"uniqueItems",code:i=>(0,t.validateTuple)(i,"items")};e.default=n})),ET=G(
(e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=$e(),n=Ee(),i=Mt(),r=Cz(),o={keyword:"items",type:"array",schemaType:[
"object","boolean"],before:"uniqueItems",error:{message:({params:{len:a}})=>(0,t.str)`must NOT have more than ${a} items`,
params:({params:{len:a}})=>(0,t._)`{limit: ${a}}`},code(a){let{schema:s,parentSchema:c,it:u}=a,{prefixItems:l}=c;u.items=
!0,!(0,n.alwaysValidSchema)(u,s)&&(l?(0,r.validateAdditionalItems)(a,l):a.ok((0,i.validateArray)(a)))}};e.default=o})),TT=G(
(e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=$e(),n=Ee(),i={keyword:"contains",type:"array",schemaType:["\
object","boolean"],before:"uniqueItems",trackErrors:!0,error:{message:({params:{min:r,max:o}})=>o===void 0?(0,t.str)`must contain at least ${r} valid item(s)`:
(0,t.str)`must contain at least ${r} and no more than ${o} valid item(s)`,params:({params:{min:r,max:o}})=>o===void 0?(0,t.
_)`{minContains: ${r}}`:(0,t._)`{minContains: ${r}, maxContains: ${o}}`},code(r){let{gen:o,schema:a,parentSchema:s,data:c,
it:u}=r,l,d,{minContains:f,maxContains:h}=s;u.opts.next?(l=f===void 0?1:f,d=h):l=1;let v=o.const("len",(0,t._)`${c}.length`);
if(r.setParams({min:l,max:d}),d===void 0&&l===0){(0,n.checkStrictMode)(u,'"minContains" == 0 without "maxContains": "con\
tains" keyword ignored');return}if(d!==void 0&&l>d){(0,n.checkStrictMode)(u,'"minContains" > "maxContains" is always inv\
alid'),r.fail();return}if((0,n.alwaysValidSchema)(u,a)){let $=(0,t._)`${v} >= ${l}`;d!==void 0&&($=(0,t._)`${$} && ${v} <= ${d}`),
r.pass($);return}u.items=!0;let _=o.name("valid");d===void 0&&l===1?g(_,()=>o.if(_,()=>o.break())):l===0?(o.let(_,!0),d!==
void 0&&o.if((0,t._)`${c}.length > 0`,b)):(o.let(_,!1),b()),r.result(_,()=>r.reset());function b(){let $=o.name("_valid"),
P=o.let("count",0);g($,()=>o.if($,()=>z(P)))}function g($,P){o.forRange("i",0,v,O=>{r.subschema({keyword:"contains",dataProp:O,
dataPropType:n.Type.Num,compositeRule:!0},$),P()})}function z($){o.code((0,t._)`${$}++`),d===void 0?o.if((0,t._)`${$} >= ${l}`,
()=>o.assign(_,!0).break()):(o.if((0,t._)`${$} > ${d}`,()=>o.assign(_,!1).break()),l===1?o.assign(_,!0):o.if((0,t._)`${$} >= ${l}`,
()=>o.assign(_,!0)))}}};e.default=i})),gy=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.validateSchemaDeps=e.
validatePropertyDeps=e.error=void 0;let t=$e(),n=Ee(),i=Mt();e.error={message:({params:{property:c,depsCount:u,deps:l}})=>{
let d=u===1?"property":"properties";return(0,t.str)`must have ${d} ${l} when property ${c} is present`},params:({params:{
property:c,depsCount:u,deps:l,missingProperty:d}})=>(0,t._)`{property: ${c},
    missingProperty: ${d},
    depsCount: ${u},
    deps: ${l}}`};let r={keyword:"dependencies",type:"object",schemaType:"object",error:e.error,code(c){let[u,l]=o(c);a(
c,u),s(c,l)}};function o({schema:c}){let u={},l={};for(let d in c){if(d==="__proto__")continue;let f=Array.isArray(c[d])?
u:l;f[d]=c[d]}return[u,l]}function a(c,u=c.schema){let{gen:l,data:d,it:f}=c;if(Object.keys(u).length===0)return;let h=l.
let("missing");for(let v in u){let _=u[v];if(_.length===0)continue;let b=(0,i.propertyInData)(l,d,v,f.opts.ownProperties);
c.setParams({property:v,depsCount:_.length,deps:_.join(", ")}),f.allErrors?l.if(b,()=>{for(let g of _)(0,i.checkReportMissingProp)(
c,g)}):(l.if((0,t._)`${b} && (${(0,i.checkMissingProp)(c,_,h)})`),(0,i.reportMissingProp)(c,h),l.else())}}e.validatePropertyDeps=
a;function s(c,u=c.schema){let{gen:l,data:d,keyword:f,it:h}=c,v=l.name("valid");for(let _ in u)(0,n.alwaysValidSchema)(h,
u[_])||(l.if((0,i.propertyInData)(l,d,_,h.opts.ownProperties),()=>{let b=c.subschema({keyword:f,schemaProp:_},v);c.mergeValidEvaluated(
b,v)},()=>l.var(v,!0)),c.ok(v))}e.validateSchemaDeps=s,e.default=r})),xT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});
let t=$e(),n=Ee(),i={keyword:"propertyNames",type:"object",schemaType:["object","boolean"],error:{message:"property name\
 must be valid",params:({params:r})=>(0,t._)`{propertyName: ${r.propertyName}}`},code(r){let{gen:o,schema:a,data:s,it:c}=r;
if((0,n.alwaysValidSchema)(c,a))return;let u=o.name("valid");o.forIn("key",s,l=>{r.setParams({propertyName:l}),r.subschema(
{keyword:"propertyNames",data:l,dataTypes:["string"],propertyName:l,compositeRule:!0},u),o.if((0,t.not)(u),()=>{r.error(
!0),c.allErrors||o.break()})}),r.ok(u)}};e.default=i})),Dz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Mt(),
n=$e(),i=Dt(),r=Ee(),o={keyword:"additionalProperties",type:["object"],schemaType:["boolean","object"],allowUndefined:!0,
trackErrors:!0,error:{message:"must NOT have additional properties",params:({params:a})=>(0,n._)`{additionalProperty: ${a.
additionalProperty}}`},code(a){let{gen:s,schema:c,parentSchema:u,data:l,errsCount:d,it:f}=a;if(!d)throw new Error("ajv i\
mplementation error");let{allErrors:h,opts:v}=f;if(f.props=!0,v.removeAdditional!=="all"&&(0,r.alwaysValidSchema)(f,c))return;
let _=(0,t.allSchemaProperties)(u.properties),b=(0,t.allSchemaProperties)(u.patternProperties);g(),a.ok((0,n._)`${d} === ${i.
default.errors}`);function g(){s.forIn("key",l,I=>{!_.length&&!b.length?P(I):s.if(z(I),()=>P(I))})}function z(I){let S;if(_.
length>8){let R=(0,r.schemaRefOrVal)(f,u.properties,"properties");S=(0,t.isOwnProperty)(s,R,I)}else _.length?S=(0,n.or)(
..._.map(R=>(0,n._)`${I} === ${R}`)):S=n.nil;return b.length&&(S=(0,n.or)(S,...b.map(R=>(0,n._)`${(0,t.usePattern)(a,R)}.test(${I})`))),
(0,n.not)(S)}function $(I){s.code((0,n._)`delete ${l}[${I}]`)}function P(I){if(v.removeAdditional==="all"||v.removeAdditional&&
c===!1){$(I);return}if(c===!1){a.setParams({additionalProperty:I}),a.error(),h||s.break();return}if(typeof c=="object"&&
!(0,r.alwaysValidSchema)(f,c)){let S=s.name("valid");v.removeAdditional==="failing"?(O(I,S,!1),s.if((0,n.not)(S),()=>{a.
reset(),$(I)})):(O(I,S),h||s.if((0,n.not)(S),()=>s.break()))}}function O(I,S,R){let C={keyword:"additionalProperties",dataProp:I,
dataPropType:r.Type.Str};R===!1&&Object.assign(C,{compositeRule:!0,createErrors:!1,allErrors:!1}),a.subschema(C,S)}}};e.
default=o})),OT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=qo(),n=Mt(),i=Ee(),r=Dz(),o={keyword:"prop\
erties",type:"object",schemaType:"object",code(a){let{gen:s,schema:c,parentSchema:u,data:l,it:d}=a;d.opts.removeAdditional===
"all"&&u.additionalProperties===void 0&&r.default.code(new t.KeywordCxt(d,r.default,"additionalProperties"));let f=(0,n.
allSchemaProperties)(c);for(let g of f)d.definedProperties.add(g);d.opts.unevaluated&&f.length&&d.props!==!0&&(d.props=i.
mergeEvaluated.props(s,(0,i.toHash)(f),d.props));let h=f.filter(g=>!(0,i.alwaysValidSchema)(d,c[g]));if(h.length===0)return;
let v=s.name("valid");for(let g of h)_(g)?b(g):(s.if((0,n.propertyInData)(s,l,g,d.opts.ownProperties)),b(g),d.allErrors||
s.else().var(v,!0),s.endIf()),a.it.definedProperties.add(g),a.ok(v);function _(g){return d.opts.useDefaults&&!d.compositeRule&&
c[g].default!==void 0}function b(g){a.subschema({keyword:"properties",schemaProp:g,dataProp:g},v)}}};e.default=o})),jT=G(
(e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Mt(),n=$e(),i=Ee(),r=Ee(),o={keyword:"patternProperties",type:"\
object",schemaType:"object",code(a){let{gen:s,schema:c,data:u,parentSchema:l,it:d}=a,{opts:f}=d,h=(0,t.allSchemaProperties)(
c),v=h.filter(O=>(0,i.alwaysValidSchema)(d,c[O]));if(h.length===0||v.length===h.length&&(!d.opts.unevaluated||d.props===
!0))return;let _=f.strictSchema&&!f.allowMatchingProperties&&l.properties,b=s.name("valid");d.props!==!0&&!(d.props instanceof
n.Name)&&(d.props=(0,r.evaluatedPropsToName)(s,d.props));let{props:g}=d;z();function z(){for(let O of h)_&&$(O),d.allErrors?
P(O):(s.var(b,!0),P(O),s.if(b))}function $(O){for(let I in _)new RegExp(O).test(I)&&(0,i.checkStrictMode)(d,`property ${I}\
 matches pattern ${O} (use allowMatchingProperties)`)}function P(O){s.forIn("key",u,I=>{s.if((0,n._)`${(0,t.usePattern)(
a,O)}.test(${I})`,()=>{let S=v.includes(O);S||a.subschema({keyword:"patternProperties",schemaProp:O,dataProp:I,dataPropType:r.
Type.Str},b),d.opts.unevaluated&&g!==!0?s.assign((0,n._)`${g}[${I}]`,!0):!S&&!d.allErrors&&s.if((0,n.not)(b),()=>s.break())})})}}};
e.default=o})),NT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Ee(),n={keyword:"not",schemaType:["objec\
t","boolean"],trackErrors:!0,code(i){let{gen:r,schema:o,it:a}=i;if((0,t.alwaysValidSchema)(a,o)){i.fail();return}let s=r.
name("valid");i.subschema({keyword:"not",compositeRule:!0,createErrors:!1,allErrors:!1},s),i.failResult(s,()=>i.reset(),
()=>i.error())},error:{message:"must NOT be valid"}};e.default=n})),CT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});
let t={keyword:"anyOf",schemaType:"array",trackErrors:!0,code:Mt().validateUnion,error:{message:"must match a schema in \
anyOf"}};e.default=t})),AT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=$e(),n=Ee(),i={keyword:"oneOf",
schemaType:"array",trackErrors:!0,error:{message:"must match exactly one schema in oneOf",params:({params:r})=>(0,t._)`{passingSchemas: ${r.
passing}}`},code(r){let{gen:o,schema:a,parentSchema:s,it:c}=r;if(!Array.isArray(a))throw new Error("ajv implementation e\
rror");if(c.opts.discriminator&&s.discriminator)return;let u=a,l=o.let("valid",!1),d=o.let("passing",null),f=o.name("_va\
lid");r.setParams({passing:d}),o.block(h),r.result(l,()=>r.reset(),()=>r.error(!0));function h(){u.forEach((v,_)=>{let b;
(0,n.alwaysValidSchema)(c,v)?o.var(f,!0):b=r.subschema({keyword:"oneOf",schemaProp:_,compositeRule:!0},f),_>0&&o.if((0,t.
_)`${f} && ${l}`).assign(l,!1).assign(d,(0,t._)`[${d}, ${_}]`).else(),o.if(f,()=>{o.assign(l,!0),o.assign(d,_),b&&r.mergeEvaluated(
b,t.Name)})})}}};e.default=i})),DT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Ee(),n={keyword:"allOf",
schemaType:"array",code(i){let{gen:r,schema:o,it:a}=i;if(!Array.isArray(o))throw new Error("ajv implementation error");let s=r.
name("valid");o.forEach((c,u)=>{if((0,t.alwaysValidSchema)(a,c))return;let l=i.subschema({keyword:"allOf",schemaProp:u},
s);i.ok(s),i.mergeEvaluated(l)})}};e.default=n})),MT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=$e(),
n=Ee(),i={keyword:"if",schemaType:["object","boolean"],trackErrors:!0,error:{message:({params:o})=>(0,t.str)`must match "${o.
ifClause}" schema`,params:({params:o})=>(0,t._)`{failingKeyword: ${o.ifClause}}`},code(o){let{gen:a,parentSchema:s,it:c}=o;
s.then===void 0&&s.else===void 0&&(0,n.checkStrictMode)(c,'"if" without "then" and "else" is ignored');let u=r(c,"then"),
l=r(c,"else");if(!u&&!l)return;let d=a.let("valid",!0),f=a.name("_valid");if(h(),o.reset(),u&&l){let _=a.let("ifClause");
o.setParams({ifClause:_}),a.if(f,v("then",_),v("else",_))}else u?a.if(f,v("then")):a.if((0,t.not)(f),v("else"));o.pass(d,
()=>o.error(!0));function h(){let _=o.subschema({keyword:"if",compositeRule:!0,createErrors:!1,allErrors:!1},f);o.mergeEvaluated(
_)}function v(_,b){return()=>{let g=o.subschema({keyword:_},f);a.assign(d,f),o.mergeValidEvaluated(g,d),b?a.assign(b,(0,t.
_)`${_}`):o.setParams({ifClause:_})}}}};function r(o,a){let s=o.schema[a];return s!==void 0&&!(0,n.alwaysValidSchema)(o,
s)}e.default=i})),qT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Ee(),n={keyword:["then","else"],schemaType:[
"object","boolean"],code({keyword:i,parentSchema:r,it:o}){r.if===void 0&&(0,t.checkStrictMode)(o,`"${i}" without "if" is\
 ignored`)}};e.default=n})),Mz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Cz(),n=PT(),i=Az(),r=ET(),o=TT(),
a=gy(),s=xT(),c=Dz(),u=OT(),l=jT(),d=NT(),f=CT(),h=AT(),v=DT(),_=MT(),b=qT();function g(z=!1){let $=[d.default,f.default,
h.default,v.default,_.default,b.default,s.default,c.default,a.default,u.default,l.default];return z?$.push(n.default,r.default):
$.push(t.default,i.default),$.push(o.default),$}e.default=g})),UT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});
let t=$e(),n={keyword:"format",type:["number","string"],schemaType:"string",$data:!0,error:{message:({schemaCode:i})=>(0,t.
str)`must match format "${i}"`,params:({schemaCode:i})=>(0,t._)`{format: ${i}}`},code(i,r){let{gen:o,data:a,$data:s,schema:c,
schemaCode:u,it:l}=i,{opts:d,errSchemaPath:f,schemaEnv:h,self:v}=l;if(!d.validateFormats)return;s?_():b();function _(){let g=o.
scopeValue("formats",{ref:v.formats,code:d.code.formats}),z=o.const("fDef",(0,t._)`${g}[${u}]`),$=o.let("fType"),P=o.let(
"format");o.if((0,t._)`typeof ${z} == "object" && !(${z} instanceof RegExp)`,()=>o.assign($,(0,t._)`${z}.type || "string"`).
assign(P,(0,t._)`${z}.validate`),()=>o.assign($,(0,t._)`"string"`).assign(P,z)),i.fail$data((0,t.or)(O(),I()));function O(){
return d.strictSchema===!1?t.nil:(0,t._)`${u} && !${P}`}function I(){let S=h.$async?(0,t._)`(${z}.async ? await ${P}(${a}) : ${P}(${a}))`:
(0,t._)`${P}(${a})`,R=(0,t._)`(typeof ${P} == "function" ? ${S} : ${P}.test(${a}))`;return(0,t._)`${P} && ${P} !== true && ${$} === ${r} && !${R}`}}
function b(){let g=v.formats[c];if(!g){O();return}if(g===!0)return;let[z,$,P]=I(g);z===r&&i.pass(S());function O(){if(d.
strictSchema===!1){v.logger.warn(R());return}throw new Error(R());function R(){return`unknown format "${c}" ignored in s\
chema at path "${f}"`}}function I(R){let C=R instanceof RegExp?(0,t.regexpCode)(R):d.code.formats?(0,t._)`${d.code.formats}${(0,t.
getProperty)(c)}`:void 0,V=o.scopeValue("formats",{key:c,ref:R,code:C});return typeof R=="object"&&!(R instanceof RegExp)?
[R.type||"string",R.validate,(0,t._)`${V}.validate`]:["string",R,V]}function S(){if(typeof g=="object"&&!(g instanceof RegExp)&&
g.async){if(!h.$async)throw new Error("async format in sync schema");return(0,t._)`await ${P}(${a})`}return typeof $=="f\
unction"?(0,t._)`${P}(${a})`:(0,t._)`${P}.test(${a})`}}}};e.default=n})),qz=G((e=>{Object.defineProperty(e,"__esModule",
{value:!0});let t=[UT().default];e.default=t})),Uz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.contentVocabulary=
e.metadataVocabulary=void 0,e.metadataVocabulary=["title","description","default","deprecated","readOnly","writeOnly","e\
xamples"],e.contentVocabulary=["contentMediaType","contentEncoding","contentSchema"]})),Lz=G((e=>{Object.defineProperty(
e,"__esModule",{value:!0});let t=jz(),n=Nz(),i=Mz(),r=qz(),o=Uz(),a=[t.default,n.default,(0,i.default)(),r.default,o.metadataVocabulary,
o.contentVocabulary];e.default=a})),LT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.DiscrError=void 0;var t;
(function(n){n.Tag="tag",n.Mapping="mapping"})(t||(e.DiscrError=t={}))})),vy=G((e=>{Object.defineProperty(e,"__esModule",
{value:!0});let t=$e(),n=LT(),i=xd(),r=Uo(),o=Ee(),a={keyword:"discriminator",type:"object",schemaType:"object",error:{message:({
params:{discrError:s,tagName:c}})=>s===n.DiscrError.Tag?`tag "${c}" must be string`:`value of tag "${c}" must be in oneO\
f`,params:({params:{discrError:s,tag:c,tagName:u}})=>(0,t._)`{error: ${s}, tag: ${u}, tagValue: ${c}}`},code(s){let{gen:c,
data:u,schema:l,parentSchema:d,it:f}=s,{oneOf:h}=d;if(!f.opts.discriminator)throw new Error("discriminator: requires dis\
criminator option");let v=l.propertyName;if(typeof v!="string")throw new Error("discriminator: requires propertyName");if(l.
mapping)throw new Error("discriminator: mapping is not supported");if(!h)throw new Error("discriminator: requires oneOf \
keyword");let _=c.let("valid",!1),b=c.const("tag",(0,t._)`${u}${(0,t.getProperty)(v)}`);c.if((0,t._)`typeof ${b} == "string"`,
()=>g(),()=>s.error(!1,{discrError:n.DiscrError.Tag,tag:b,tagName:v})),s.ok(_);function g(){let P=$();c.if(!1);for(let O in P)
c.elseIf((0,t._)`${b} === ${O}`),c.assign(_,z(P[O]));c.else(),s.error(!1,{discrError:n.DiscrError.Mapping,tag:b,tagName:v}),
c.endIf()}function z(P){let O=c.name("valid"),I=s.subschema({keyword:"oneOf",schemaProp:P},O);return s.mergeEvaluated(I,
t.Name),O}function $(){var P;let O={},I=R(d),S=!0;for(let D=0;D<h.length;D++){let Z=h[D];if(Z?.$ref&&!(0,o.schemaHasRulesButRef)(
Z,f.self.RULES)){let re=Z.$ref;if(Z=i.resolveRef.call(f.self,f.schemaEnv.root,f.baseId,re),Z instanceof i.SchemaEnv&&(Z=
Z.schema),Z===void 0)throw new r.default(f.opts.uriResolver,f.baseId,re)}let ee=(P=Z?.properties)===null||P===void 0?void 0:
P[v];if(typeof ee!="object")throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properti\
es/${v}"`);S=S&&(I||R(Z)),C(ee,D)}if(!S)throw new Error(`discriminator: "${v}" must be required`);return O;function R({required:D}){
return Array.isArray(D)&&D.includes(v)}function C(D,Z){if(D.const)V(D.const,Z);else if(D.enum)for(let ee of D.enum)V(ee,
Z);else throw new Error(`discriminator: "properties/${v}" must have "const" or "enum"`)}function V(D,Z){if(typeof D!="st\
ring"||D in O)throw new Error(`discriminator: "${v}" values must be unique strings`);O[D]=Z}}}};e.default=a})),VT=G(((e,t)=>{
t.exports={$schema:"http://json-schema.org/draft-07/schema#",$id:"http://json-schema.org/draft-07/schema#",title:"Core s\
chema meta-schema",definitions:{schemaArray:{type:"array",minItems:1,items:{$ref:"#"}},nonNegativeInteger:{type:"integer",
minimum:0},nonNegativeIntegerDefault0:{allOf:[{$ref:"#/definitions/nonNegativeInteger"},{default:0}]},simpleTypes:{enum:[
"array","boolean","integer","null","number","object","string"]},stringArray:{type:"array",items:{type:"string"},uniqueItems:!0,
default:[]}},type:["object","boolean"],properties:{$id:{type:"string",format:"uri-reference"},$schema:{type:"string",format:"\
uri"},$ref:{type:"string",format:"uri-reference"},$comment:{type:"string"},title:{type:"string"},description:{type:"stri\
ng"},default:!0,readOnly:{type:"boolean",default:!1},examples:{type:"array",items:!0},multipleOf:{type:"number",exclusiveMinimum:0},
maximum:{type:"number"},exclusiveMaximum:{type:"number"},minimum:{type:"number"},exclusiveMinimum:{type:"number"},maxLength:{
$ref:"#/definitions/nonNegativeInteger"},minLength:{$ref:"#/definitions/nonNegativeIntegerDefault0"},pattern:{type:"stri\
ng",format:"regex"},additionalItems:{$ref:"#"},items:{anyOf:[{$ref:"#"},{$ref:"#/definitions/schemaArray"}],default:!0},
maxItems:{$ref:"#/definitions/nonNegativeInteger"},minItems:{$ref:"#/definitions/nonNegativeIntegerDefault0"},uniqueItems:{
type:"boolean",default:!1},contains:{$ref:"#"},maxProperties:{$ref:"#/definitions/nonNegativeInteger"},minProperties:{$ref:"\
#/definitions/nonNegativeIntegerDefault0"},required:{$ref:"#/definitions/stringArray"},additionalProperties:{$ref:"#"},definitions:{
type:"object",additionalProperties:{$ref:"#"},default:{}},properties:{type:"object",additionalProperties:{$ref:"#"},default:{}},
patternProperties:{type:"object",additionalProperties:{$ref:"#"},propertyNames:{format:"regex"},default:{}},dependencies:{
type:"object",additionalProperties:{anyOf:[{$ref:"#"},{$ref:"#/definitions/stringArray"}]}},propertyNames:{$ref:"#"},const:!0,
enum:{type:"array",items:!0,minItems:1,uniqueItems:!0},type:{anyOf:[{$ref:"#/definitions/simpleTypes"},{type:"array",items:{
$ref:"#/definitions/simpleTypes"},minItems:1,uniqueItems:!0}]},format:{type:"string"},contentMediaType:{type:"string"},contentEncoding:{
type:"string"},if:{$ref:"#"},then:{$ref:"#"},else:{$ref:"#"},allOf:{$ref:"#/definitions/schemaArray"},anyOf:{$ref:"#/def\
initions/schemaArray"},oneOf:{$ref:"#/definitions/schemaArray"},not:{$ref:"#"}},default:!0}})),Vz=G(((e,t)=>{Object.defineProperty(
e,"__esModule",{value:!0}),e.MissingRefError=e.ValidationError=e.CodeGen=e.Name=e.nil=e.stringify=e.str=e._=e.KeywordCxt=
e.Ajv=void 0;let n=py(),i=Lz(),r=vy(),o=VT(),a=["/properties"],s="http://json-schema.org/draft-07/schema";var c=class extends n.
default{_addVocabularies(){super._addVocabularies(),i.default.forEach(h=>this.addVocabulary(h)),this.opts.discriminator&&
this.addKeyword(r.default)}_addDefaultMetaSchema(){if(super._addDefaultMetaSchema(),!this.opts.meta)return;let h=this.opts.
$data?this.$dataMetaSchema(o,a):o;this.addMetaSchema(h,s,!1),this.refs["http://json-schema.org/schema"]=s}defaultMeta(){
return this.opts.defaultMeta=super.defaultMeta()||(this.getSchema(s)?s:void 0)}};e.Ajv=c,t.exports=e=c,t.exports.Ajv=c,Object.
defineProperty(e,"__esModule",{value:!0}),e.default=c;var u=qo();Object.defineProperty(e,"KeywordCxt",{enumerable:!0,get:function(){
return u.KeywordCxt}});var l=$e();Object.defineProperty(e,"_",{enumerable:!0,get:function(){return l._}}),Object.defineProperty(
e,"str",{enumerable:!0,get:function(){return l.str}}),Object.defineProperty(e,"stringify",{enumerable:!0,get:function(){
return l.stringify}}),Object.defineProperty(e,"nil",{enumerable:!0,get:function(){return l.nil}}),Object.defineProperty(
e,"Name",{enumerable:!0,get:function(){return l.Name}}),Object.defineProperty(e,"CodeGen",{enumerable:!0,get:function(){
return l.CodeGen}});var d=Ga();Object.defineProperty(e,"ValidationError",{enumerable:!0,get:function(){return d.default}});
var f=Uo();Object.defineProperty(e,"MissingRefError",{enumerable:!0,get:function(){return f.default}})})),Zz=G((e=>{Object.
defineProperty(e,"__esModule",{value:!0}),e.dynamicAnchor=void 0;let t=$e(),n=Dt(),i=xd(),r=fy(),o={keyword:"$dynamicAnc\
hor",schemaType:"string",code:c=>a(c,c.schema)};function a(c,u){let{gen:l,it:d}=c;d.schemaEnv.root.dynamicAnchors[u]=!0;
let f=(0,t._)`${n.default.dynamicAnchors}${(0,t.getProperty)(u)}`,h=d.errSchemaPath==="#"?d.validateName:s(c);l.if((0,t.
_)`!${f}`,()=>l.assign(f,h))}e.dynamicAnchor=a;function s(c){let{schemaEnv:u,schema:l,self:d}=c.it,{root:f,baseId:h,localRefs:v,
meta:_}=u.root,{schemaId:b}=d.opts,g=new i.SchemaEnv({schema:l,schemaId:b,root:f,baseId:h,localRefs:v,meta:_});return i.
compileSchema.call(d,g),(0,r.getValidate)(c,g)}e.default=o})),Fz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),
e.dynamicRef=void 0;let t=$e(),n=Dt(),i=fy(),r={keyword:"$dynamicRef",schemaType:"string",code:a=>o(a,a.schema)};function o(a,s){
let{gen:c,keyword:u,it:l}=a;if(s[0]!=="#")throw new Error(`"${u}" only supports hash fragment reference`);let d=s.slice(
1);if(l.allErrors)f();else{let v=c.let("valid",!1);f(v),a.ok(v)}function f(v){if(l.schemaEnv.root.dynamicAnchors[d]){let _=c.
let("_v",(0,t._)`${n.default.dynamicAnchors}${(0,t.getProperty)(d)}`);c.if(_,h(_,v),h(l.validateName,v))}else h(l.validateName,
v)()}function h(v,_){return _?()=>c.block(()=>{(0,i.callRef)(a,v),c.let(_,!0)}):()=>(0,i.callRef)(a,v)}}e.dynamicRef=o,e.
default=r})),ZT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Zz(),n=Ee(),i={keyword:"$recursiveAnchor",
schemaType:"boolean",code(r){r.schema?(0,t.dynamicAnchor)(r,""):(0,n.checkStrictMode)(r.it,"$recursiveAnchor: false is i\
gnored")}};e.default=i})),FT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Fz(),n={keyword:"$recursiveRe\
f",schemaType:"string",code:i=>(0,t.dynamicRef)(i,i.schema)};e.default=n})),Jz=G((e=>{Object.defineProperty(e,"__esModul\
e",{value:!0});let t=Zz(),n=Fz(),i=ZT(),r=FT(),o=[t.default,n.default,i.default,r.default];e.default=o})),JT=G((e=>{Object.
defineProperty(e,"__esModule",{value:!0});let t=gy(),n={keyword:"dependentRequired",type:"object",schemaType:"object",error:t.
error,code:i=>(0,t.validatePropertyDeps)(i)};e.default=n})),HT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=gy(),
n={keyword:"dependentSchemas",type:"object",schemaType:"object",code:i=>(0,t.validateSchemaDeps)(i)};e.default=n})),BT=G(
(e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=Ee(),n={keyword:["maxContains","minContains"],type:"array",schemaType:"\
number",code({keyword:i,parentSchema:r,it:o}){r.contains===void 0&&(0,t.checkStrictMode)(o,`"${i}" without "contains" is\
 ignored`)}};e.default=n})),Hz=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=JT(),n=HT(),i=BT(),r=[t.default,
n.default,i.default];e.default=r})),KT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=$e(),n=Ee(),i=Dt(),
r={keyword:"unevaluatedProperties",type:"object",schemaType:["boolean","object"],trackErrors:!0,error:{message:"must NOT\
 have unevaluated properties",params:({params:o})=>(0,t._)`{unevaluatedProperty: ${o.unevaluatedProperty}}`},code(o){let{
gen:a,schema:s,data:c,errsCount:u,it:l}=o;if(!u)throw new Error("ajv implementation error");let{allErrors:d,props:f}=l;f instanceof
t.Name?a.if((0,t._)`${f} !== true`,()=>a.forIn("key",c,b=>a.if(v(f,b),()=>h(b)))):f!==!0&&a.forIn("key",c,b=>f===void 0?
h(b):a.if(_(f,b),()=>h(b))),l.props=!0,o.ok((0,t._)`${u} === ${i.default.errors}`);function h(b){if(s===!1){o.setParams(
{unevaluatedProperty:b}),o.error(),d||a.break();return}if(!(0,n.alwaysValidSchema)(l,s)){let g=a.name("valid");o.subschema(
{keyword:"unevaluatedProperties",dataProp:b,dataPropType:n.Type.Str},g),d||a.if((0,t.not)(g),()=>a.break())}}function v(b,g){
return(0,t._)`!${b} || !${b}[${g}]`}function _(b,g){let z=[];for(let $ in b)b[$]===!0&&z.push((0,t._)`${g} !== ${$}`);return(0,t.
and)(...z)}}};e.default=r})),GT=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=$e(),n=Ee(),i={keyword:"un\
evaluatedItems",type:"array",schemaType:["boolean","object"],error:{message:({params:{len:r}})=>(0,t.str)`must NOT have more than ${r} items`,
params:({params:{len:r}})=>(0,t._)`{limit: ${r}}`},code(r){let{gen:o,schema:a,data:s,it:c}=r,u=c.items||0;if(u===!0)return;
let l=o.const("len",(0,t._)`${s}.length`);if(a===!1)r.setParams({len:u}),r.fail((0,t._)`${l} > ${u}`);else if(typeof a==
"object"&&!(0,n.alwaysValidSchema)(c,a)){let f=o.var("valid",(0,t._)`${l} <= ${u}`);o.if((0,t.not)(f),()=>d(f,u)),r.ok(f)}
c.items=!0;function d(f,h){o.forRange("i",h,l,v=>{r.subschema({keyword:"unevaluatedItems",dataProp:v,dataPropType:n.Type.
Num},f),c.allErrors||o.if((0,t.not)(f),()=>o.break())})}}};e.default=i})),Bz=G((e=>{Object.defineProperty(e,"__esModule",
{value:!0});let t=KT(),n=GT(),i=[t.default,n.default];e.default=i})),WT=G(((e,t)=>{t.exports={$schema:"https://json-sche\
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
#"},{$ref:"meta/validation#/$defs/stringArray"}]}}}}})),XT=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/\
2019-09/schema",$id:"https://json-schema.org/draft/2019-09/meta/applicator",$vocabulary:{"https://json-schema.org/draft/\
2019-09/vocab/applicator":!0},$recursiveAnchor:!0,title:"Applicator vocabulary meta-schema",type:["object","boolean"],properties:{
additionalItems:{$recursiveRef:"#"},unevaluatedItems:{$recursiveRef:"#"},items:{anyOf:[{$recursiveRef:"#"},{$ref:"#/$def\
s/schemaArray"}]},contains:{$recursiveRef:"#"},additionalProperties:{$recursiveRef:"#"},unevaluatedProperties:{$recursiveRef:"\
#"},properties:{type:"object",additionalProperties:{$recursiveRef:"#"},default:{}},patternProperties:{type:"object",additionalProperties:{
$recursiveRef:"#"},propertyNames:{format:"regex"},default:{}},dependentSchemas:{type:"object",additionalProperties:{$recursiveRef:"\
#"}},propertyNames:{$recursiveRef:"#"},if:{$recursiveRef:"#"},then:{$recursiveRef:"#"},else:{$recursiveRef:"#"},allOf:{$ref:"\
#/$defs/schemaArray"},anyOf:{$ref:"#/$defs/schemaArray"},oneOf:{$ref:"#/$defs/schemaArray"},not:{$recursiveRef:"#"}},$defs:{
schemaArray:{type:"array",minItems:1,items:{$recursiveRef:"#"}}}}})),YT=G(((e,t)=>{t.exports={$schema:"https://json-sche\
ma.org/draft/2019-09/schema",$id:"https://json-schema.org/draft/2019-09/meta/content",$vocabulary:{"https://json-schema.\
org/draft/2019-09/vocab/content":!0},$recursiveAnchor:!0,title:"Content vocabulary meta-schema",type:["object","boolean"],
properties:{contentMediaType:{type:"string"},contentEncoding:{type:"string"},contentSchema:{$recursiveRef:"#"}}}})),QT=G(
((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2019-09/schema",$id:"https://json-schema.org/draft/2019-09/me\
ta/core",$vocabulary:{"https://json-schema.org/draft/2019-09/vocab/core":!0},$recursiveAnchor:!0,title:"Core vocabulary \
meta-schema",type:["object","boolean"],properties:{$id:{type:"string",format:"uri-reference",$comment:"Non-empty fragmen\
ts not allowed.",pattern:"^[^#]*#?$"},$schema:{type:"string",format:"uri"},$anchor:{type:"string",pattern:"^[A-Za-z][-A-\
Za-z0-9.:_]*$"},$ref:{type:"string",format:"uri-reference"},$recursiveRef:{type:"string",format:"uri-reference"},$recursiveAnchor:{
type:"boolean",default:!1},$vocabulary:{type:"object",propertyNames:{type:"string",format:"uri"},additionalProperties:{type:"\
boolean"}},$comment:{type:"string"},$defs:{type:"object",additionalProperties:{$recursiveRef:"#"},default:{}}}}})),ex=G(
((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2019-09/schema",$id:"https://json-schema.org/draft/2019-09/me\
ta/format",$vocabulary:{"https://json-schema.org/draft/2019-09/vocab/format":!0},$recursiveAnchor:!0,title:"Format vocab\
ulary meta-schema",type:["object","boolean"],properties:{format:{type:"string"}}}})),tx=G(((e,t)=>{t.exports={$schema:"h\
ttps://json-schema.org/draft/2019-09/schema",$id:"https://json-schema.org/draft/2019-09/meta/meta-data",$vocabulary:{"ht\
tps://json-schema.org/draft/2019-09/vocab/meta-data":!0},$recursiveAnchor:!0,title:"Meta-data vocabulary meta-schema",type:[
"object","boolean"],properties:{title:{type:"string"},description:{type:"string"},default:!0,deprecated:{type:"boolean",
default:!1},readOnly:{type:"boolean",default:!1},writeOnly:{type:"boolean",default:!1},examples:{type:"array",items:!0}}}})),
rx=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2019-09/schema",$id:"https://json-schema.org/draft/2019-\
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
type:"array",items:{type:"string"},uniqueItems:!0,default:[]}}}})),nx=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});
let t=WT(),n=XT(),i=YT(),r=QT(),o=ex(),a=tx(),s=rx(),c=["/properties"];function u(l){return[t,n,i,r,d(this,o),a,d(this,s)].
forEach(f=>this.addMetaSchema(f,void 0,!1)),this;function d(f,h){return l?f.$dataMetaSchema(h,c):h}}e.default=u})),ox=G(
((e,t)=>{Object.defineProperty(e,"__esModule",{value:!0}),e.MissingRefError=e.ValidationError=e.CodeGen=e.Name=e.nil=e.stringify=
e.str=e._=e.KeywordCxt=e.Ajv2019=void 0;let n=py(),i=Lz(),r=Jz(),o=Hz(),a=Bz(),s=vy(),c=nx(),u="https://json-schema.org/\
draft/2019-09/schema";var l=class extends n.default{constructor(_={}){super({..._,dynamicRef:!0,next:!0,unevaluated:!0})}_addVocabularies(){
super._addVocabularies(),this.addVocabulary(r.default),i.default.forEach(_=>this.addVocabulary(_)),this.addVocabulary(o.
default),this.addVocabulary(a.default),this.opts.discriminator&&this.addKeyword(s.default)}_addDefaultMetaSchema(){super.
_addDefaultMetaSchema();let{$data:_,meta:b}=this.opts;b&&(c.default.call(this,_),this.refs["http://json-schema.org/schem\
a"]=u)}defaultMeta(){return this.opts.defaultMeta=super.defaultMeta()||(this.getSchema(u)?u:void 0)}};e.Ajv2019=l,t.exports=
e=l,t.exports.Ajv2019=l,Object.defineProperty(e,"__esModule",{value:!0}),e.default=l;var d=qo();Object.defineProperty(e,
"KeywordCxt",{enumerable:!0,get:function(){return d.KeywordCxt}});var f=$e();Object.defineProperty(e,"_",{enumerable:!0,
get:function(){return f._}}),Object.defineProperty(e,"str",{enumerable:!0,get:function(){return f.str}}),Object.defineProperty(
e,"stringify",{enumerable:!0,get:function(){return f.stringify}}),Object.defineProperty(e,"nil",{enumerable:!0,get:function(){
return f.nil}}),Object.defineProperty(e,"Name",{enumerable:!0,get:function(){return f.Name}}),Object.defineProperty(e,"C\
odeGen",{enumerable:!0,get:function(){return f.CodeGen}});var h=Ga();Object.defineProperty(e,"ValidationError",{enumerable:!0,
get:function(){return h.default}});var v=Uo();Object.defineProperty(e,"MissingRefError",{enumerable:!0,get:function(){return v.
default}})})),ix=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=jz(),n=Nz(),i=Mz(),r=Jz(),o=Hz(),a=Bz(),s=qz(),
c=Uz(),u=[r.default,t.default,n.default,(0,i.default)(!0),s.default,c.metadataVocabulary,c.contentVocabulary,o.default,a.
default];e.default=u})),ax=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"https://jso\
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
by "$dynamicRef".',$ref:"meta/core#/$defs/uriReferenceString",deprecated:!0}}}})),sx=G(((e,t)=>{t.exports={$schema:"http\
s://json-schema.org/draft/2020-12/schema",$id:"https://json-schema.org/draft/2020-12/meta/applicator",$vocabulary:{"http\
s://json-schema.org/draft/2020-12/vocab/applicator":!0},$dynamicAnchor:"meta",title:"Applicator vocabulary meta-schema",
type:["object","boolean"],properties:{prefixItems:{$ref:"#/$defs/schemaArray"},items:{$dynamicRef:"#meta"},contains:{$dynamicRef:"\
#meta"},additionalProperties:{$dynamicRef:"#meta"},properties:{type:"object",additionalProperties:{$dynamicRef:"#meta"},
default:{}},patternProperties:{type:"object",additionalProperties:{$dynamicRef:"#meta"},propertyNames:{format:"regex"},default:{}},
dependentSchemas:{type:"object",additionalProperties:{$dynamicRef:"#meta"},default:{}},propertyNames:{$dynamicRef:"#meta"},
if:{$dynamicRef:"#meta"},then:{$dynamicRef:"#meta"},else:{$dynamicRef:"#meta"},allOf:{$ref:"#/$defs/schemaArray"},anyOf:{
$ref:"#/$defs/schemaArray"},oneOf:{$ref:"#/$defs/schemaArray"},not:{$dynamicRef:"#meta"}},$defs:{schemaArray:{type:"arra\
y",minItems:1,items:{$dynamicRef:"#meta"}}}}})),cx=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2020-12/\
schema",$id:"https://json-schema.org/draft/2020-12/meta/unevaluated",$vocabulary:{"https://json-schema.org/draft/2020-12\
/vocab/unevaluated":!0},$dynamicAnchor:"meta",title:"Unevaluated applicator vocabulary meta-schema",type:["object","bool\
ean"],properties:{unevaluatedItems:{$dynamicRef:"#meta"},unevaluatedProperties:{$dynamicRef:"#meta"}}}})),ux=G(((e,t)=>{
t.exports={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"https://json-schema.org/draft/2020-12/meta/conten\
t",$vocabulary:{"https://json-schema.org/draft/2020-12/vocab/content":!0},$dynamicAnchor:"meta",title:"Content vocabular\
y meta-schema",type:["object","boolean"],properties:{contentEncoding:{type:"string"},contentMediaType:{type:"string"},contentSchema:{
$dynamicRef:"#meta"}}}})),lx=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"https://j\
son-schema.org/draft/2020-12/meta/core",$vocabulary:{"https://json-schema.org/draft/2020-12/vocab/core":!0},$dynamicAnchor:"\
meta",title:"Core vocabulary meta-schema",type:["object","boolean"],properties:{$id:{$ref:"#/$defs/uriReferenceString",$comment:"\
Non-empty fragments not allowed.",pattern:"^[^#]*#?$"},$schema:{$ref:"#/$defs/uriString"},$ref:{$ref:"#/$defs/uriReferen\
ceString"},$anchor:{$ref:"#/$defs/anchorString"},$dynamicRef:{$ref:"#/$defs/uriReferenceString"},$dynamicAnchor:{$ref:"#\
/$defs/anchorString"},$vocabulary:{type:"object",propertyNames:{$ref:"#/$defs/uriString"},additionalProperties:{type:"bo\
olean"}},$comment:{type:"string"},$defs:{type:"object",additionalProperties:{$dynamicRef:"#meta"}}},$defs:{anchorString:{
type:"string",pattern:"^[A-Za-z_][-A-Za-z0-9._]*$"},uriString:{type:"string",format:"uri"},uriReferenceString:{type:"str\
ing",format:"uri-reference"}}}})),dx=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"h\
ttps://json-schema.org/draft/2020-12/meta/format-annotation",$vocabulary:{"https://json-schema.org/draft/2020-12/vocab/f\
ormat-annotation":!0},$dynamicAnchor:"meta",title:"Format vocabulary meta-schema for annotation results",type:["object",
"boolean"],properties:{format:{type:"string"}}}})),mx=G(((e,t)=>{t.exports={$schema:"https://json-schema.org/draft/2020-\
12/schema",$id:"https://json-schema.org/draft/2020-12/meta/meta-data",$vocabulary:{"https://json-schema.org/draft/2020-1\
2/vocab/meta-data":!0},$dynamicAnchor:"meta",title:"Meta-data vocabulary meta-schema",type:["object","boolean"],properties:{
title:{type:"string"},description:{type:"string"},default:!0,deprecated:{type:"boolean",default:!1},readOnly:{type:"bool\
ean",default:!1},writeOnly:{type:"boolean",default:!1},examples:{type:"array",items:!0}}}})),px=G(((e,t)=>{t.exports={$schema:"\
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
default:[]}}}})),fx=G((e=>{Object.defineProperty(e,"__esModule",{value:!0});let t=ax(),n=sx(),i=cx(),r=ux(),o=lx(),a=dx(),
s=mx(),c=px(),u=["/properties"];function l(d){return[t,n,i,r,o,f(this,a),s,f(this,c)].forEach(h=>this.addMetaSchema(h,void 0,
!1)),this;function f(h,v){return d?h.$dataMetaSchema(v,u):v}}e.default=l})),hx=G(((e,t)=>{Object.defineProperty(e,"__esM\
odule",{value:!0}),e.MissingRefError=e.ValidationError=e.CodeGen=e.Name=e.nil=e.stringify=e.str=e._=e.KeywordCxt=e.Ajv2020=
void 0;let n=py(),i=ix(),r=vy(),o=fx(),a="https://json-schema.org/draft/2020-12/schema";var s=class extends n.default{constructor(f={}){
super({...f,dynamicRef:!0,next:!0,unevaluated:!0})}_addVocabularies(){super._addVocabularies(),i.default.forEach(f=>this.
addVocabulary(f)),this.opts.discriminator&&this.addKeyword(r.default)}_addDefaultMetaSchema(){super._addDefaultMetaSchema();
let{$data:f,meta:h}=this.opts;h&&(o.default.call(this,f),this.refs["http://json-schema.org/schema"]=a)}defaultMeta(){return this.
opts.defaultMeta=super.defaultMeta()||(this.getSchema(a)?a:void 0)}};e.Ajv2020=s,t.exports=e=s,t.exports.Ajv2020=s,Object.
defineProperty(e,"__esModule",{value:!0}),e.default=s;var c=qo();Object.defineProperty(e,"KeywordCxt",{enumerable:!0,get:function(){
return c.KeywordCxt}});var u=$e();Object.defineProperty(e,"_",{enumerable:!0,get:function(){return u._}}),Object.defineProperty(
e,"str",{enumerable:!0,get:function(){return u.str}}),Object.defineProperty(e,"stringify",{enumerable:!0,get:function(){
return u.stringify}}),Object.defineProperty(e,"nil",{enumerable:!0,get:function(){return u.nil}}),Object.defineProperty(
e,"Name",{enumerable:!0,get:function(){return u.Name}}),Object.defineProperty(e,"CodeGen",{enumerable:!0,get:function(){
return u.CodeGen}});var l=Ga();Object.defineProperty(e,"ValidationError",{enumerable:!0,get:function(){return l.default}});
var d=Uo();Object.defineProperty(e,"MissingRefError",{enumerable:!0,get:function(){return d.default}})})),gx=G((e=>{Object.
defineProperty(e,"__esModule",{value:!0}),e.formatNames=e.fastFormats=e.fullFormats=void 0;function t(D,Z){return{validate:D,
compare:Z}}e.fullFormats={date:t(o,a),time:t(c(!0),u),"date-time":t(f(!0),h),"iso-time":t(c(),l),"iso-date-time":t(f(),v),
duration:/^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,uri:g,"uri-reference":/^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
"uri-template":/^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
url:/^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
email:/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
hostname:/^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,ipv4:/^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
ipv6:/^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
regex:V,uuid:/^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,"json-pointer":/^(?:\/(?:[^~/]|~0|~1)*)*$/,"\
json-pointer-uri-fragment":/^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,"relative-json-pointer":/^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
byte:$,int32:{type:"number",validate:I},int64:{type:"number",validate:S},float:{type:"number",validate:R},double:{type:"\
number",validate:R},password:!0,binary:!0},e.fastFormats={...e.fullFormats,date:t(/^\d\d\d\d-[0-1]\d-[0-3]\d$/,a),time:t(
/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i,u),"date-time":t(/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i,
h),"iso-time":t(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i,l),"iso-date-time":t(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i,
v),uri:/^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,"uri-reference":/^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
email:/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i},
e.formatNames=Object.keys(e.fullFormats);function n(D){return D%4===0&&(D%100!==0||D%400===0)}let i=/^(\d\d\d\d)-(\d\d)-(\d\d)$/,
r=[0,31,28,31,30,31,30,31,31,30,31,30,31];function o(D){let Z=i.exec(D);if(!Z)return!1;let ee=+Z[1],re=+Z[2],ge=+Z[3];return re>=
1&&re<=12&&ge>=1&&ge<=(re===2&&n(ee)?29:r[re])}function a(D,Z){if(D&&Z)return D>Z?1:D<Z?-1:0}let s=/^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
function c(D){return function(ee){let re=s.exec(ee);if(!re)return!1;let ge=+re[1],Te=+re[2],Ie=+re[3],xe=re[4],Se=re[5]===
"-"?-1:1,j=+(re[6]||0),U=+(re[7]||0);if(j>23||U>59||D&&!xe)return!1;if(ge<=23&&Te<=59&&Ie<60)return!0;let w=Te-U*Se,p=ge-
j*Se-(w<0?1:0);return(p===23||p===-1)&&(w===59||w===-1)&&Ie<61}}function u(D,Z){if(!(D&&Z))return;let ee=new Date("2020-\
01-01T"+D).valueOf(),re=new Date("2020-01-01T"+Z).valueOf();if(ee&&re)return ee-re}function l(D,Z){if(!(D&&Z))return;let ee=s.
exec(D),re=s.exec(Z);if(ee&&re)return D=ee[1]+ee[2]+ee[3],Z=re[1]+re[2]+re[3],D>Z?1:D<Z?-1:0}let d=/t|\s/i;function f(D){
let Z=c(D);return function(re){let ge=re.split(d);return ge.length===2&&o(ge[0])&&Z(ge[1])}}function h(D,Z){if(!(D&&Z))return;
let ee=new Date(D).valueOf(),re=new Date(Z).valueOf();if(ee&&re)return ee-re}function v(D,Z){if(!(D&&Z))return;let[ee,re]=D.
split(d),[ge,Te]=Z.split(d),Ie=a(ee,ge);if(Ie!==void 0)return Ie||u(re,Te)}let _=/\/|:/,b=/^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
function g(D){return _.test(D)&&b.test(D)}let z=/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;function $(D){
return z.lastIndex=0,z.test(D)}let P=-(2**31),O=2**31-1;function I(D){return Number.isInteger(D)&&D<=O&&D>=P}function S(D){
return Number.isInteger(D)}function R(){return!0}let C=/[^\\]\\Z/;function V(D){if(C.test(D))return!1;try{return new RegExp(
D),!0}catch{return!1}}})),vx=G((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.formatLimitDefinition=void 0;let t=Vz(),
n=$e(),i=n.operators,r={formatMaximum:{okStr:"<=",ok:i.LTE,fail:i.GT},formatMinimum:{okStr:">=",ok:i.GTE,fail:i.LT},formatExclusiveMaximum:{
okStr:"<",ok:i.LT,fail:i.GTE},formatExclusiveMinimum:{okStr:">",ok:i.GT,fail:i.LTE}},o={message:({keyword:s,schemaCode:c})=>(0,n.
str)`should be ${r[s].okStr} ${c}`,params:({keyword:s,schemaCode:c})=>(0,n._)`{comparison: ${r[s].okStr}, limit: ${c}}`};
e.formatLimitDefinition={keyword:Object.keys(r),type:"string",schemaType:"string",$data:!0,error:o,code(s){let{gen:c,data:u,
schemaCode:l,keyword:d,it:f}=s,{opts:h,self:v}=f;if(!h.validateFormats)return;let _=new t.KeywordCxt(f,v.RULES.all.format.
definition,"format");_.$data?b():g();function b(){let $=c.scopeValue("formats",{ref:v.formats,code:h.code.formats}),P=c.
const("fmt",(0,n._)`${$}[${_.schemaCode}]`);s.fail$data((0,n.or)((0,n._)`typeof ${P} != "object"`,(0,n._)`${P} instanceof RegExp`,
(0,n._)`typeof ${P}.compare != "function"`,z(P)))}function g(){let $=_.schema,P=v.formats[$];if(!P||P===!0)return;if(typeof P!=
"object"||P instanceof RegExp||typeof P.compare!="function")throw new Error(`"${d}": format "${$}" does not define "comp\
are" function`);let O=c.scopeValue("formats",{key:$,ref:P,code:h.code.formats?(0,n._)`${h.code.formats}${(0,n.getProperty)(
$)}`:void 0});s.fail$data(z(O))}function z($){return(0,n._)`${$}.compare(${u}, ${l}) ${r[d].fail} 0`}},dependencies:["fo\
rmat"]};let a=s=>(s.addKeyword(e.formatLimitDefinition),s);e.default=a})),yx=G(((e,t)=>{Object.defineProperty(e,"__esMod\
ule",{value:!0});let n=gx(),i=vx(),r=$e(),o=new r.Name("fullFormats"),a=new r.Name("fastFormats"),s=(u,l={keywords:!0})=>{
if(Array.isArray(l))return c(u,l,n.fullFormats,o),u;let[d,f]=l.mode==="fast"?[n.fastFormats,a]:[n.fullFormats,o];return c(
u,l.formats||n.formatNames,d,f),l.keywords&&(0,i.default)(u),u};s.get=(u,l="full")=>{let d=(l==="fast"?n.fastFormats:n.fullFormats)[u];
if(!d)throw new Error(`Unknown format "${u}"`);return d};function c(u,l,d,f){var h,v;(h=(v=u.opts.code).formats)!==null&&
h!==void 0||(v.formats=(0,r._)`require("ajv-formats/dist/formats").${f}`);for(let _ of l)u.addFormat(_,d[_])}t.exports=e=
s,Object.defineProperty(e,"__esModule",{value:!0}),e.default=s})),Kz=Vz(),_x=ox(),bx=hx(),$x=hs(yx(),1),Sx=$x.default;function my(e){
let t=new e({strict:!1,validateFormats:!0,validateSchema:!1,allErrors:!0});return Sx(t),t}var Od=class{_ajv;_ajvDraft7;_ajv2019;_userAjv;constructor(e){
this._userAjv=e!==void 0,this._ajv=e}get ajv(){return this._ajv??=my(bx.Ajv2020)}_engineFor(e){if(this._userAjv)return this.
ajv;let t=jy(e,"pass a pre-configured Ajv instance to AjvJsonSchemaValidator(ajv) to validate other dialects.");return t===
"2020-12"?this.ajv:t==="2019-09"?this._ajv2019??=my(_x.Ajv2019):this._ajvDraft7??=my(Kz.Ajv)}getValidator(e){let t=this.
_engineFor(e),n="$id"in e&&typeof e.$id=="string"?t.getSchema(e.$id)??t.compile(e):t.compile(e);return i=>n(i)?{valid:!0,
data:i,errorMessage:void 0}:{valid:!1,data:void 0,errorMessage:t.errorsText(n.errors)}}},zA=Kz.Ajv;var jd=Mw(require("node:process"),1);var rw=Symbol.for("mcp.completable");function _y(e){return!!e&&typeof e=="object"&&rw in e}function kx(e){return e[rw]?.complete}var by=15e3,Ix=2**31-1;function $y(e,t){
if(!Number.isFinite(e)||e<1)return;let n=setInterval(t,Math.min(e,Ix));return n.unref?.(),n}var nw,ow=class{static{nw=e=>e.
_classification}onclose;onerror;onmessage;_classification;_responseMode;_started=!1;_used=!1;_closed=!1;_terminalDelivered=!1;_dispatchWindowOpen=!1;_requestId;_deferredResponse;_sse;_abortCleanup;_keepAliveMs;constructor(e){
this._classification=e.classification,this._responseMode=e.responseMode??"auto",this._keepAliveMs=e.keepAliveMs??by}async start(){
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
fz[r]:void 0;if(o!==void 0&&this._sse===void 0){this.settleResponse(Response.json(e,{status:o,headers:{"Content-Type":"a\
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
encoder:new TextEncoder,closed:!1},this._sse.keepAliveTimer=$y(this._keepAliveMs,()=>this.writeCommentFrame("keepalive")),
this.settleResponse(new Response(t,{status:200,headers:{"Content-Type":"text/event-stream","Cache-Control":"no-cache, no\
-transform",Connection:"keep-alive","X-Accel-Buffering":"no"}}))}finalizeStream(){if(this._sse?.keepAliveTimer!==void 0&&
clearInterval(this._sse.keepAliveTimer),this._sse!==void 0&&!this._sse.closed){this._sse.closed=!0;try{this._sse.controller.
close()}catch{}}queueMicrotask(()=>{this.close()})}writeMessageFrame(e){this.writeFrame(`event: message
data: ${JSON.stringify(e)}

`)}writeFrame(e){if(!(this._sse===void 0||this._sse.closed))try{this._sse.controller.enqueue(this._sse.encoder.encode(e))}catch(t){
this.onerror?.(new Error(`Failed to write to the response stream: ${t}`))}}};function Rx(e){return e instanceof ow?nw(e):
void 0}function Px(e){return typeof e=="object"&&e!==null&&"setScopeChallengeResolver"in e&&typeof e.setScopeChallengeResolver==
"function"}var Ex=8,Tx=6e5;function xx(e){if(e?.maxRounds!==void 0&&(!Number.isInteger(e.maxRounds)||e.maxRounds<1))throw new RangeError(
`inputRequired.maxRounds must be a positive integer (got ${e.maxRounds})`);if(e?.roundTimeoutMs!==void 0&&(!Number.isFinite(
e.roundTimeoutMs)||e.roundTimeoutMs<=0))throw new RangeError(`inputRequired.roundTimeoutMs must be a positive number (go\
t ${e.roundTimeoutMs})`);return{maxRounds:e?.maxRounds??Ex,roundTimeoutMs:e?.roundTimeoutMs??Tx,legacyShim:e?.legacyShim??
!0}}function iw(e,t,n){if(n===null||typeof n!="object"||typeof n.method!="string")throw new de(te.InternalError,`Handler\
 for ${e} returned an invalid input request '${t}': each inputRequests entry must be an embedded elicitation/create, sam\
pling/createMessage, or roots/list request`);let i=n,r=GS(i);if(r===void 0)throw new de(te.InternalError,`Handler for ${e}\
 returned an input request '${t}' of kind '${i.method}', which is not an embedded request the 2026-07-28 revision define\
s`);return{embedded:i,required:r}}function Ox(){let e=globalThis.crypto;if(e?.randomUUID!==void 0)return e.randomUUID();
let t=new Uint8Array(16);e.getRandomValues(t),t[6]=t[6]&15|64,t[8]=t[8]&63|128;let n=[...t].map(i=>i.toString(16).padStart(
2,"0")).join("");return`${n.slice(0,8)}-${n.slice(8,12)}-${n.slice(12,16)}-${n.slice(16,20)}-${n.slice(20)}`}function yy(e,t){
if(e==="tools/call")return{content:[{type:"text",text:t}],isError:!0};throw new de(te.InternalError,t)}var jx=class{constructor(e){
this._host=e}async fulfill(e,t,n,i,r){let{maxRounds:o,roundTimeoutMs:a}=this._host,s=i.mcpReq.signal,c=r,u=0;for(;;){if(u+=
1,u>o)return yy(e,yz(e,o));let l=c.inputRequests,d=l!=null&&Object.keys(l).length>0,f=typeof c.requestState=="string"?c.
requestState:void 0;if(!d&&f===void 0)throw new de(te.InternalError,`Handler for ${e} returned an input-required result \
with neither inputRequests nor requestState (every InputRequiredResult must include at least one of the two)`);let h;if(d){
let b=this._host.resolvedClientCapabilities(i),g=[];for(let[$,P]of Object.entries(l)){let{embedded:O,required:I}=iw(e,$,
P);if(O.method!=="roots/list"&&O.params===void 0)throw new de(te.InternalError,`Handler for ${e} returned an input reque\
st '${$}' of kind '${O.method}' without params`);if(gd(I,b)!==void 0)return yy(e,`Cannot request input '${$}' (${O.method}\
): the client on this 2025-era connection did not declare the required capability${b===void 0?" (no client capabilities \
are available on this connection \u2014 per-request legacy serving cannot receive server-to-client requests)":""}`);g.push(
[$,O])}let z=bz(s);try{let $={relatedRequestId:i.mcpReq.id,timeout:a,resetTimeoutOnProgress:!0,onprogress:()=>{},signal:z.
signal},P=await Promise.all(g.map(async([O,I])=>{try{return[O,await this._dispatchLeg(I,$)]}catch(S){throw z.abort(S),S}}));
h=Object.fromEntries(P)}catch($){if(s.aborted)throw $;return yy(e,`Fulfilling input required by '${e}' failed: ${$ instanceof
Error?$.message:String($)}`)}finally{z.dispose()}}else await _z(vz,s);let v={...i,mcpReq:{...i.mcpReq,inputResponses:h,droppedInputResponseKeys:void 0,
requestState:Ka(f)}};if(f!==void 0){let b=await this._host.verifyRequestState(f,v,e);b!==void 0&&(v=iy(v,b))}let _=await t(
n,v);if(!sr(_))return _;c=_}}async _dispatchLeg(e,t){switch(e.method){case"elicitation/create":{let n=e.params;return n.
mode==="url"&&n.elicitationId===void 0&&(n={...n,elicitationId:Ox()}),await this._host.sendElicitation(n,t)}case"samplin\
g/createMessage":return await this._host.sendSampling(e.params,t);case"roots/list":return await this._host.listRoots(e.params,
t)}}},Nx=new Set(["tools/call","prompts/get","resources/read"]),Cx,aw,sw;function Sy(e,t){aw(e,t)}function zy(e){return sw(e)}var cw=class extends sy{_clientCapabilities;_clientVersion;static{Cx=
(e,t)=>{t.clientCapabilities!==void 0&&(e._clientCapabilities=t.clientCapabilities),t.clientInfo!==void 0&&(e._clientVersion=
t.clientInfo)},aw=(e,t)=>{let n=t.filter(i=>!e._supportedProtocolVersions.includes(i));n.length>0&&(e._supportedProtocolVersions=
[...e._supportedProtocolVersions,...n]),e.setRequestHandler("server/discover",()=>e._ondiscover())},sw=e=>e._serverInfo}_capabilities;_instructions;_jsonSchemaValidator;_cacheHints;_requestStateVerify;_inputRequiredServing;_legacyShim;_boundFromTransport=!1;_legacyInputRequiredShim(){
return this._legacyShim??=new jx({maxRounds:this._inputRequiredServing.maxRounds,roundTimeoutMs:this._inputRequiredServing.
roundTimeoutMs,resolvedClientCapabilities:e=>this._inputRequestCapabilityView(e),verifyRequestState:(e,t,n)=>this._verifyRequestState(
e,t,n),sendElicitation:(e,t)=>this._sendElicitationLeg(e,t,{validateAcceptedContent:!1}),sendSampling:(e,t)=>this.createMessage(
e,t),listRoots:(e,t)=>this.listRoots(e,t)})}oninitialized;constructor(e,t){if(super(t),this._serverInfo=e,this._capabilities=
t?.capabilities?{...t.capabilities}:{},this._instructions=t?.instructions,this._jsonSchemaValidator=t?.jsonSchemaValidator??
new Od,this._requestStateVerify=t?.requestState?.verify,this._inputRequiredServing=xx(t?.inputRequired),t?.cacheHints!==
void 0){for(let[n,i]of Object.entries(t.cacheHints))i!==void 0&&Wv(i,`cacheHints['${n}']`);this._cacheHints=t.cacheHints}
this.setRequestHandler("initialize",n=>this._oninitialize(n)),this.setNotificationHandler("notifications/initialized",()=>this.
oninitialized?.()),vd(this._supportedProtocolVersions).length>0&&this.setRequestHandler("server/discover",()=>this._ondiscover()),
this._capabilities.logging&&this._registerLoggingHandler()}async connect(e){if(this.transport!==void 0)throw new ye(ze.AlreadyConnected,
"Use a separate Server instance per connection: this instance is already connected to a transport. To connect it to a ne\
w transport, call close() first.");this._boundFromTransport&&(this._boundFromTransport=!1,this._negotiatedProtocolVersion=
void 0);let t=Rx(e)?.revision;t!==void 0&&!this._servedModernEra()&&Ht.includes(t)&&vd(this._supportedProtocolVersions).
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
nnot register capabilities after connecting to transport");let t=!!this._capabilities.logging;this._capabilities=cy(this.
_capabilities,e),!t&&this._capabilities.logging&&this._registerLoggingHandler()}_wrapHandler(e,t){if(e!=="tools/call"){let n=this.
_cacheHints?.[e],i=Nx.has(e);return n===void 0&&!i?async(r,o)=>{let a=await t(r,o);if(sr(a))throw new de(te.InternalError,
`Handler for ${e} returned an input-required result, but only tools/call, prompts/get and resources/read support input_r\
equired (protocol revision 2026-07-28)`);return a}:async(r,o)=>{let a=i?await this._invokeInputRequiredCapableHandler(e,
t,r,o):await t(r,o);if(sr(a)){if(!i)throw new de(te.InternalError,`Handler for ${e} returned an input-required result, b\
ut only tools/call, prompts/get and resources/read support input_required (protocol revision 2026-07-28)`);return a}return n===
void 0?a:yd(a,n)}}return async(n,i)=>{let r=ar(this._negotiatedProtocolVersion),o=r.validateRequest("tools/call",n);if(!o.
ok)throw new de(o.reason==="not-in-era"?te.InternalError:te.InvalidParams,o.reason==="not-in-era"?"No wire schema for to\
ols/call in the resolved era":`Invalid tools/call request: ${o.message}`);let a=await this._invokeInputRequiredCapableHandler(
"tools/call",t,n,i);if(sr(a))return a;let s=Jv(a),c=r.validateResult("tools/call",s);if(!c.ok)throw new de(c.reason==="n\
ot-in-era"?te.InternalError:te.InvalidParams,c.reason==="not-in-era"?"No wire schema for tools/call in the resolved era":
`Invalid tools/call result: ${c.message}`);return c.value}}_servedModernEra(){return this._negotiatedProtocolVersion!==void 0&&
Do(this._negotiatedProtocolVersion)}async _invokeInputRequiredCapableHandler(e,t,n,i){let r=this._servedModernEra(),o=i.
mcpReq.requestState();if(o!==void 0&&typeof o!="string")throw new de(te.InvalidParams,"Invalid or expired requestState",
{reason:"invalid_request_state"});let a=i;if(typeof o=="string"){let d=await this._verifyRequestState(o,i,e);d!==void 0&&
(a=iy(i,d))}let s;try{s=await t(n,a)}catch(d){throw d instanceof de&&d.code===te.UrlElicitationRequired&&r?new de(te.InternalError,
`URL elicitation cannot be signalled by throwing UrlElicitationRequiredError on protocol revision ${this._negotiatedProtocolVersion}\
: return inputRequired({ inputRequests: { \u2026: inputRequired.elicitUrl(...) } }) from the handler instead. The urlElicitat\
ionRequired error (-32042) of earlier revisions is not available on this revision.`):d}if(!sr(s))return s;if(!r){if(!this.
_inputRequiredServing.legacyShim)throw new de(te.InternalError,`Handler for ${e} returned an input-required result, but \
this request is served on protocol revision ${this._negotiatedProtocolVersion??fn}, which has no input_required vocabula\
ry`);return await this._legacyInputRequiredShim().fulfill(e,t,n,a,s)}let c=s.inputRequests,u=c!=null&&Object.keys(c).length>
0,l=typeof s.requestState=="string";if(!u&&!l)throw new de(te.InternalError,`Handler for ${e} returned an input-required\
 result with neither inputRequests nor requestState (every InputRequiredResult must include at least one of the two)`);if(u){
let d=this._inputRequestCapabilityView(i);for(let[f,h]of Object.entries(c)){let{embedded:v,required:_}=iw(e,f,h),b=gd(_,
d);if(b!==void 0)throw new bd({requiredCapabilities:b},`Cannot request input '${f}' (${v.method}): the request's client \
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
e.params.capabilities,this._clientVersion=e.params.clientInfo;let n=XS(this._supportedProtocolVersions),i=n.includes(t)?
t:n[0]??fn;return this._negotiatedProtocolVersion=i,this.transport?.setProtocolVersion?.(i),{protocolVersion:i,capabilities:this.
getCapabilities(),serverInfo:this._serverInfo,...this._instructions&&{instructions:this._instructions}}}_ondiscover(){return{
supportedVersions:vd(this._supportedProtocolVersions),capabilities:Ax(this.getCapabilities()),...this._instructions&&{instructions:this.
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
h=>h.type==="tool_use").map(h=>h.id)),f=new Set(a.filter(h=>h.type==="tool_result").map(h=>h.toolUseId));if(d.size!==f.size||
![...d].every(h=>f.has(h)))throw new de(te.InvalidParams,"ids of tool_result blocks and tool_use blocks from previous me\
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
return this.notification({method:"notifications/prompts/list_changed"})}};function Ax(e){return{...e}}function Dx(e,t){let n=0,
i=[e];for(;i.length>0;){let r=i.pop();if(!(r===null||typeof r!="object"))if(Array.isArray(r))for(let o of r){if(++n>t)return n;
o!==null&&typeof o=="object"&&i.push(o)}else for(let o in r){if(!Object.prototype.hasOwnProperty.call(r,o))continue;if(++n>
t)return n;let a=r[o];a!==null&&typeof a=="object"&&i.push(a)}}return n}function Mx(e){if(!(e===void 0||e===1/0)){if(typeof e!=
"number"||Number.isNaN(e)||e<1)throw new RangeError(`maxToolInputElements must be a number of at least 1, or Infinity, g\
ot ${String(e)}`);return e}}var Xa=class{server;_maxToolInputElements;_registeredResources={};_registeredResourceTemplates={};_registeredTools={};_registeredPrompts={};_toolInputSchemaJson={};toolInputSchemaJson(e){
let t=this._registeredTools[e];if(!(t===void 0||!t.enabled)){if(Object.hasOwn(this._toolInputSchemaJson,e))return this._toolInputSchemaJson[e];
if(t.inputSchema===void 0)return Wz;try{let n=Sn(t.inputSchema,"input");return this._toolInputSchemaJson[e]=n,n}catch{return}}}constructor(e,t){
this.server=new cw(e,t),this._maxToolInputElements=Mx(t?.maxToolInputElements),t?.capabilities?.tools&&this.setToolRequestHandlers(),
t?.capabilities?.resources&&this.setResourceRequestHandlers(),t?.capabilities?.prompts&&this.setPromptRequestHandlers()}async connect(e){
return Px(e)&&e.setScopeChallengeResolver(t=>this.resolveScopeChallenge(t)),await this.server.connect(e)}async close(){await this.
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
description,inputSchema:t.inputSchema?qx(e,t.inputSchema):Wz,annotations:t.annotations,icons:t.icons,execution:t.execution,
_meta:t._meta};return t.outputSchema&&(n.outputSchema=Sn(t.outputSchema,"output")),n})})),this.server.setRequestHandler(
"tools/call",async(e,t)=>{let n=this._registeredTools[e.params.name];if(!n)throw new de(te.InvalidParams,`Tool ${e.params.
name} not found`);if(!n.enabled)throw new de(te.InvalidParams,`Tool ${e.params.name} disabled`);try{let i=await this.validateToolInput(
n,e.params.arguments,e.params.name),r=await this.executeToolHandler(n,i,t);return await this.validateToolOutput(n,r,e.params.
name),sr(r)?r:this.server.projectCallToolResult(r,n.outputSchemaJson)}catch(i){if(i instanceof de&&i.code===te.UrlElicitationRequired)
throw i;return this.createToolError(i instanceof Error?i.message:String(i))}}),this._toolHandlersInitialized=!0)}createToolError(e){
return{content:[{type:"text",text:e}],isError:!0}}async validateToolInput(e,t,n){if(this._maxToolInputElements!==void 0&&
Dx(t,this._maxToolInputElements)>this._maxToolInputElements)throw new de(te.InvalidParams,`Invalid arguments for tool ${n}\
: arguments contain more than the maximum of ${this._maxToolInputElements} elements`);if(!e.inputSchema)return;let i=await yn(
e.inputSchema,t??{});if(!i.success)throw new de(te.InvalidParams,`Input validation error: Invalid arguments for tool ${n}\
: ${i.error}`);return i.data}async validateToolOutput(e,t,n){if(!e.outputSchema||sr(t)||t.isError)return;if(t.structuredContent===
void 0)throw new de(te.InvalidParams,`Output validation error: Tool ${n} has an output schema but no structured content \
was provided`);let i=await yn(e.outputSchema,t.structuredContent);if(!i.success)throw new de(te.InvalidParams,`Output va\
lidation error: Invalid structured content for tool ${n}: ${i.error}`)}async executeToolHandler(e,t,n){return e.executor(
t,n)}_completionHandlerInitialized=!1;setCompletionRequestHandler(){this._completionHandlerInitialized||(this.server.assertCanSetRequestHandler(
"completion/complete"),this.server.registerCapabilities({completions:{}}),this.server.setRequestHandler("completion/comp\
lete",async e=>{switch(e.params.ref.type){case"ref/prompt":return Qv(e),this.handlePromptCompletion(e,e.params.ref);case"\
ref/resource":return ey(e),this.handleResourceCompletion(e,e.params.ref);default:throw new de(te.InvalidParams,`Invalid \
completion reference: ${e.params.ref}`)}}),this._completionHandlerInitialized=!0)}async handlePromptCompletion(e,t){let n=this.
_registeredPrompts[t.name];if(!n)throw new de(te.InvalidParams,`Prompt ${t.name} not found`);if(!n.enabled)throw new de(
te.InvalidParams,`Prompt ${t.name} disabled`);if(!n.argsSchema)return Wa;let i=tw(ew(n.argsSchema)?.[e.params.argument.name]);
if(!_y(i))return Wa;let r=kx(i);return r?Qz(await r(e.params.argument.value,e.params.context)):Wa}async handleResourceCompletion(e,t){
let n=Object.values(this._registeredResourceTemplates).find(r=>r.resourceTemplate.uriTemplate.toString()===t.uri);if(!n){
if(this._registeredResources[t.uri])return Wa;throw new de(te.InvalidParams,`Resource template ${e.params.ref.uri} not f\
ound`)}let i=n.resourceTemplate.completeCallback(e.params.argument.name);return i?Qz(await i(e.params.argument.value,e.params.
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
title,description:t.description,arguments:t.argsSchema?gz(t.argsSchema):void 0,icons:t.icons,_meta:t._meta}))})),this.server.
setRequestHandler("prompts/get",async(e,t)=>{let n=this._registeredPrompts[e.params.name];if(!n)throw new de(te.InvalidParams,
`Prompt ${e.params.name} not found`);if(!n.enabled)throw new de(te.InvalidParams,`Prompt ${e.params.name} disabled`);return n.
handler(e.params.arguments,t)}),this._promptHandlersInitialized=!0)}registerResource(e,t,n,i){let{cacheHint:r,scopeChallenge:o,
...a}=n,s=a;if(r!==void 0&&Wv(r,`resource ${e}`),typeof t=="string"){if(this._registeredResources[t])throw new Error(`Re\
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
handler:Yz(e,i,r),enabled:!0,disable:()=>l.update({enabled:!1}),enable:()=>l.update({enabled:!0}),remove:()=>l.update({name:null}),
update:d=>{d.name!==void 0&&d.name!==e&&(delete this._registeredPrompts[e],d.name&&(this._registeredPrompts[d.name]=l)),
d.title!==void 0&&(l.title=d.title),d.description!==void 0&&(l.description=d.description),d.icons!==void 0&&(l.icons=d.icons),
d.scopeChallenge!==void 0&&(l.scopeChallenge=d.scopeChallenge===null?void 0:d.scopeChallenge),d._meta!==void 0&&(l._meta=
d._meta);let f=!1;d.argsSchema!==void 0&&(l.argsSchema=d.argsSchema,c=d.argsSchema,f=!0),d.callback!==void 0&&(u=d.callback,
f=!0),f&&(l.handler=Yz(e,c,u)),d.enabled!==void 0&&(l.enabled=d.enabled),this.sendPromptListChanged()}};if(this._registeredPrompts[e]=
l,i){let d=ew(i);d&&Object.values(d).some(f=>_y(tw(f)))&&this.setCompletionRequestHandler()}return l}_createRegisteredTool(e,t,n,i,r,o,a,s,c,u,l){
dy(e);let d=l,f,h={title:t,description:n,inputSchema:i,outputSchema:r,get outputSchemaJson(){return f??=Xz(h.outputSchema)},
set outputSchemaJson(v){f=v},annotations:o,icons:a,execution:s,scopeChallenge:c,_meta:u,handler:l,executor:Gz(i,l),enabled:!0,
disable:()=>h.update({enabled:!1}),enable:()=>h.update({enabled:!0}),remove:()=>h.update({name:null}),update:v=>{v.name!==
void 0&&v.name!==e&&(typeof v.name=="string"&&dy(v.name),delete this._registeredTools[e],delete this._toolInputSchemaJson[e],
v.name&&(delete this._toolInputSchemaJson[v.name],this._registeredTools[v.name]=h,e=v.name)),v.title!==void 0&&(h.title=
v.title),v.description!==void 0&&(h.description=v.description);let _=!1;v.paramsSchema!==void 0&&(h.inputSchema=v.paramsSchema,
delete this._toolInputSchemaJson[e],_=!0),v.callback!==void 0&&(h.handler=v.callback,d=v.callback,_=!0),_&&(h.executor=Gz(
h.inputSchema,d)),v.outputSchema!==void 0&&(h.outputSchema=v.outputSchema,h.outputSchemaJson=Xz(v.outputSchema)),v.annotations!==
void 0&&(h.annotations=v.annotations),v.icons!==void 0&&(h.icons=v.icons),v.scopeChallenge!==void 0&&(h.scopeChallenge=v.
scopeChallenge===null?void 0:v.scopeChallenge),v._meta!==void 0&&(h._meta=v._meta),v.enabled!==void 0&&(h.enabled=v.enabled),
this.sendToolListChanged()}};return this._registeredTools[e]=h,this.setToolRequestHandlers(),this.sendToolListChanged(),
h}registerTool(e,t,n){if(this._registeredTools[e])throw new Error(`Tool ${e} is already registered`);let{title:i,description:r,
inputSchema:o,outputSchema:a,annotations:s,icons:c,scopeChallenge:u,_meta:l}=t;return this._createRegisteredTool(e,i,r,kd(
o),kd(a),s,c,void 0,u,l,n)}registerPrompt(e,t,n){if(this._registeredPrompts[e])throw new Error(`Prompt ${e} is already r\
egistered`);let{title:i,description:r,argsSchema:o,icons:a,scopeChallenge:s,_meta:c}=t,u=this._createRegisteredPrompt(e,
i,r,kd(o),n,a,s,c);return this.setPromptRequestHandlers(),this.sendPromptListChanged(),u}isConnected(){return this.server.
transport!==void 0}async sendLoggingMessage(e,t){return this.server.sendLoggingMessage(e,t)}sendResourceListChanged(){this.
isConnected()&&this.server.sendResourceListChanged()}sendToolListChanged(){this.isConnected()&&this.server.sendToolListChanged()}sendPromptListChanged(){
this.isConnected()&&this.server.sendPromptListChanged()}};function Gz(e,t){if(e){let i=t;return async(r,o)=>i(r,o)}let n=t;return async(i,r)=>n(r)}var Wz={type:"object",properties:{}};
function qx(e,t){let n=Sn(t,"input"),i=ty(n);return i.valid||console.warn(`[mcp-sdk] tool '${e}' carries an invalid x-mc\
p-header declaration and will be excluded by conforming Streamable HTTP clients: ${i.reason}`),n}function Xz(e){if(e!==void 0)
try{return Sn(e,"output")}catch{return}}function Yz(e,t,n){if(t){let i=n;return async(r,o)=>{let a=await yn(t,r??{});if(!a.
success)throw new de(te.InvalidParams,`Invalid arguments for prompt ${e}: ${a.error}`);return i(a.data,o)}}else{let i=n;
return async(r,o)=>i(o)}}function Qz(e){return{completion:{values:e.map(String).slice(0,100),total:e.length,hasMore:e.length>
100}}}var Wa={completion:{values:[],hasMore:!1}};function ew(e){let t=e;if(t.shape&&typeof t.shape=="object")return t.shape}
function Ux(e){return e?.type==="optional"}function tw(e){return Ux(e)?e.def?.innerType??e:e}function Lx(e,t){switch(t.kind){case"tools_list_changed":return e.toolsListChanged===!0;case"prompts_list_changed":return e.
promptsListChanged===!0;case"resources_list_changed":return e.resourcesListChanged===!0;case"resource_updated":return e.
resourceSubscriptions!==void 0&&e.resourceSubscriptions.includes(t.uri)}}function Vx(e,t){let n={},i=r=>t===void 0||r===
!0;return e.toolsListChanged===!0&&i(t?.tools?.listChanged)&&(n.toolsListChanged=!0),e.promptsListChanged===!0&&i(t?.prompts?.
listChanged)&&(n.promptsListChanged=!0),e.resourcesListChanged===!0&&i(t?.resources?.listChanged)&&(n.resourcesListChanged=
!0),e.resourceSubscriptions!==void 0&&e.resourceSubscriptions.length>0&&i(t?.resources?.subscribe)&&(n.resourceSubscriptions=
[...e.resourceSubscriptions]),n}var Nd=1024;function uw(e,t){return{method:e.method,params:{...e.params,_meta:{...e.params?._meta,[hn]:t}}}}function Zx(e){let t=ar(
Ba).validateRequest("subscriptions/listen",e);return t.ok?t.value.params?.notifications:void 0}var Fx=new Set(["notifications/tools/list_changed","notifications/prompts/list_changed","notifications/resources/list_ch\
anged","notifications/resources/updated"]),lw=class{_subs=new Map;_serverCapabilities;_serverInfo;constructor(e=Nd,t,n){
this._maxSubscriptions=e,this._serverCapabilities=t,this._serverInfo=n}setServerCapabilities(e,t){this._serverCapabilities=
e,t!==void 0&&(this._serverInfo=t)}has(e){return this._subs.has(e)}serve(e){if(this._serverCapabilities===void 0)throw new Error(
"StdioListenRouter.serve() called before setServerCapabilities(); refusing to honor a filter without capabilities");if(this.
_subs.size>=this._maxSubscriptions)return{jsonrpc:"2.0",id:e.id,error:{code:-32603,message:"Subscription limit reached"}};
let t=Zx(e);if(t===void 0)return{jsonrpc:"2.0",id:e.id,error:{code:-32602,message:"Invalid params: 'notifications' is re\
quired and must be a valid SubscriptionFilter"}};let n=Vx(t,this._serverCapabilities);return this._subs.set(e.id,n),uw({
method:"notifications/subscriptions/acknowledged",params:{notifications:n}},e.id)}cancel(e){return this._subs.delete(e)}routeOutbound(e){
if(!Fx.has(e.method))return"passthrough";let t=e.params?.uri,n=typeof t=="string"?t:void 0,i=Jx(e.method,n),r=[];for(let[
o,a]of this._subs)Lx(a,i)&&r.push(uw({method:e.method,params:e.params??{}},o));return r}teardownAll(){let e=[];for(let t of this.
_subs.keys())e.push({jsonrpc:"2.0",id:t,result:{resultType:"complete",_meta:{[hn]:t,...this._serverInfo!==void 0&&{[Jt]:this.
_serverInfo}}}});return this._subs.clear(),e}};function Jx(e,t){switch(e){case"notifications/tools/list_changed":return{
kind:"tools_list_changed"};case"notifications/prompts/list_changed":return{kind:"prompts_list_changed"};case"notificatio\
ns/resources/list_changed":return{kind:"resources_list_changed"};default:return{kind:"resource_updated",uri:t??""}}}var lD=4*1024*1024;var dw=Symbol("swallowsErrorsAfterClose"),Hx=class{_readBuffer;_started=!1;_closed=!1;constructor(e=jd.default.stdin,t=jd.default.
stdout,n){this._stdin=e,this._stdout=t,this._readBuffer=new uy({maxBufferSize:n?.maxBufferSize})}onclose;onerror;onmessage;_ondata=e=>{
try{this._readBuffer.append(e),this.processReadBuffer()}catch(t){this.onerror?.(t),this.close().catch(()=>{})}};_onerror=e=>{
this.onerror?.(e)};_onstdouterror=e=>{this._closed||(this.onerror?.(e),this.close().catch(()=>{}))};_onstdinclose=()=>{this.
close().catch(()=>{})};async start(){if(this._started)throw new Error("StdioServerTransport already started! If using Se\
rver class, note that connect() calls start() automatically.");this._started=!0;for(let e of this._stdout.listeners("err\
or"))e[dw]&&this._stdout.off("error",e);(this._stdin.readableEnded||this._stdin.destroyed)&&setImmediate(this._onstdinclose),
this._stdin.on("data",this._ondata),this._stdin.on("error",this._onerror),this._stdin.on("end",this._onstdinclose),this.
_stdin.on("close",this._onstdinclose),this._stdout.on("error",this._onstdouterror)}processReadBuffer(){for(;;)try{let e=this.
_readBuffer.readMessage();if(e===null)break;this.onmessage?.(e)}catch(e){this.onerror?.(e)}}async close(){this._closed||
(this._closed=!0,this._stdin.off("data",this._ondata),this._stdin.off("error",this._onerror),this._stdin.off("end",this.
_onstdinclose),this._stdin.off("close",this._onstdinclose),this._onstdouterror[dw]=!0,this._stdin.listenerCount("data")===
0&&this._stdin.pause(),this._readBuffer.clear(),this.onclose?.())}send(e){return this._closed?Promise.reject(new Error("\
StdioServerTransport is closed")):new Promise((t,n)=>{let i=ly(e),r=!1,o=s=>{r||(r=!0,this._stdout.off("error",o),this._stdout.
off("drain",a),n(s))},a=()=>{r||(r=!0,this._stdout.off("error",o),this._stdout.off("drain",a),t())};if(this._stdout.once(
"error",o),this._stdout.write(i)){if(r)return;r=!0,this._stdout.off("error",o),t()}else r||this._stdout.once("drain",a)})}},
mw=3e3,Bx=class{onclose;onerror;onmessage;_closed=!1;_pendingRequests=new Set;_drainWaiters=[];constructor(e,t,n){this._wire=
e,this._onInstanceClose=t,this._outboundIntercept=n}async start(){}async send(e,t){if(_n(e)||$n(e)){let{id:n}=e;n!==void 0&&
this._settle(n)}if(!this._closed&&this._outboundIntercept?.(e)!=="handled")return this._wire.send(e,t)}setProtocolVersion=e=>{
this._wire.setProtocolVersion?.(e)};deliver(e,t){if(!this._closed){if(bt(e))this._pendingRequests.add(e.id);else if(Mr(e)&&
e.method==="notifications/cancelled"){let n=e.params?.requestId;n!==void 0&&this._settle(n)}this.onmessage?.(e,t)}}async whenRequestsAnswered(e){
return this._closed||this._pendingRequests.size===0?!0:await new Promise(t=>{let n=()=>{clearTimeout(i),t(!0)},i=setTimeout(
()=>{this._drainWaiters=this._drainWaiters.filter(r=>r!==n),t(!1)},e);this._drainWaiters.push(n)})}async close(){if(!this.
_closed){this._closed=!0,this._pendingRequests.clear(),this._releaseDrainWaiters();try{this._onInstanceClose()}finally{this.
onclose?.()}}}_settle(e){this._pendingRequests.delete(e),this._pendingRequests.size===0&&this._releaseDrainWaiters()}_releaseDrainWaiters(){
let e=this._drainWaiters;this._drainWaiters=[];for(let t of e)t()}};function Kx(e){let t=e.params;if(e.method==="initial\
ize"&&!ry(t)){let o=t!==null&&typeof t=="object"&&typeof t.protocolVersion=="string"?t.protocolVersion:void 0;return{kind:"\
legacy",reason:"initialize",...o!==void 0&&{requestedVersion:o}}}if(!$d(t))return{kind:"legacy",reason:"no-claim"};let n=bn(
t),i=(n===void 0?[]:zd(n))[0];if(i!==void 0)return{kind:"invalid-envelope",issue:i};let r=Sd(t);return r===void 0||!Ht.includes(
r)?{kind:"unsupported-revision",requested:r??"unknown"}:{kind:"modern",revision:r,classification:{era:"modern",revision:r}}}
function pw(e,t={}){let n=t.legacy??"serve",i=t.transport??new Hx,r={phase:"opening"},o,a=!1,s=()=>a||r.phase==="closed",
c=R=>{try{t.onerror?.(R)}catch{}},u=(R,C,V,D)=>i.send({jsonrpc:"2.0",id:R,error:{code:C,message:V,...D!==void 0&&{data:D}}}).
catch(Z=>c(qt(Z))),l=new lw(t.maxSubscriptions??Nd),d=R=>{if(!Mr(R))return;let C=l.routeOutbound(R);if(C!=="passthrough"){
for(let V of C)i.send({jsonrpc:"2.0",...V}).catch(D=>c(qt(D)));return"handled"}},f=async R=>{if(bt(R)&&R.method==="subsc\
riptions/listen"){let C=bn(R.params),V=$d(R.params)?(C===void 0?[]:zd(C))[0]:{key:"_meta",problem:"the per-request envel\
ope is required on protocol revision 2026-07-28"},D=Sd(R.params),Z;if(V!==void 0)Z={jsonrpc:"2.0",id:R.id,error:{code:-32602,
message:`Invalid _meta envelope: ${V.key}: ${V.problem}`}};else if(D===void 0||!Ht.includes(D)){let ee=new Mo({supported:[
...Ht],requested:D??"unknown"});Z={jsonrpc:"2.0",id:R.id,error:{code:ee.code,message:ee.message,data:ee.data}}}else Z=l.
serve(R);return await i.send("error"in Z?Z:{jsonrpc:"2.0",method:Z.method,params:Z.params}).catch(ee=>c(qt(ee))),!0}if(Mr(
R)&&R.method==="notifications/cancelled"){let C=R.params?.requestId;if(C!==void 0&&l.cancel(C))return!0}return!1},h=(R,C,V)=>{
let D=ny({kind:"legacy",reason:C,...V!==void 0&&{requestedVersion:V}},Ht);return D===void 0?Promise.resolve():(c(new Error(
`Rejected 2025-era request on a modern-only stdio connection (${D.cell}): ${D.message}`)),u(R.id,D.code,D.message,D.data))},
v=R=>{a||R===o||I()},_=async(R,C)=>{let V=await e({era:R}),D=V instanceof Xa?V.server:V;R==="modern"&&(ay(D,C),Sy(D,Ht),
l.setServerCapabilities(D.getCapabilities(),zy(D)));let Z=new Bx(i,()=>v(Z),R==="modern"?d:void 0);return await V.connect(
Z),{product:V,channel:Z}},b=R=>R.product.close().catch(C=>c(qt(C))),g=async R=>{o=R.channel;try{await R.channel.whenRequestsAnswered(
mw)||c(new Error(`Discarded the probe instance with requests still unanswered after ${mw}ms; continuing with the fallbac\
k`)),await R.product.close()}catch(C){c(qt(C))}finally{o=void 0}},z=async R=>{if(r.phase==="closed")return;if(r.phase===
"pinned"){if(r.era==="modern"&&bt(R)&&R.method==="initialize"&&!ry(R.params)){await h(R,"initialize",R.params!==null&&typeof R.
params=="object"&&typeof R.params.protocolVersion=="string"?R.params.protocolVersion:void 0);return}if(r.era==="modern"&&
await f(R)||s())return;r.instance.channel.deliver(R);return}if(!bt(R)&&!Mr(R)){c(new Error("Discarded a JSON-RPC respons\
e received before the connection negotiated an era"));return}let C=Kx(R);switch(C.kind){case"invalid-envelope":{let V=`I\
nvalid _meta envelope for protocol revision 2026-07-28: ${C.issue.key}: ${C.issue.problem}`;bt(R)?await u(R.id,te.InvalidParams,
V,{envelope:C.issue}):c(new Error(`Discarded a notification with a malformed envelope: ${V}`));return}case"unsupported-r\
evision":if(bt(R)){let V=new Mo({supported:[...Ht],requested:C.requested});c(V),await u(R.id,V.code,V.message,V.data)}else
c(new Error(`Discarded a notification claiming unsupported protocol revision ${C.requested}`));return;case"modern":if(bt(
R)&&R.method==="server/discover"){if(r.phase==="probe"){r.instance.channel.deliver(R,{classification:C.classification});
return}let V=await _("modern",C.revision);if(s()){await b(V);return}r={phase:"probe",instance:V},V.channel.deliver(R,{classification:C.
classification});return}if(r.phase==="probe"){if(Mr(R)){r.instance.channel.deliver(R,{classification:C.classification});
return}r={phase:"pinned",era:"modern",instance:r.instance}}else{let V=await _("modern",C.revision);if(s()){await b(V);return}
r={phase:"pinned",era:"modern",instance:V}}if(await f(R)||s())return;r.instance.channel.deliver(R,{classification:C.classification});
return;case"legacy":{if(n==="reject"){bt(R)&&await h(R,C.reason,C.requestedVersion);return}if(r.phase==="probe"){if(await g(
r.instance),s())return;r={phase:"opening"}}let V=await _("legacy");if(s()){await b(V);return}r={phase:"pinned",era:"lega\
cy",instance:V},r.instance.channel.deliver(R);return}}},$=[],P=!1,O=async()=>{if(!P){P=!0;try{for(;$.length>0;){let R=$.
shift();try{await z(R)}catch(C){bt(R)&&await u(R.id,te.InternalError,"Internal server error"),c(qt(C))}}}finally{P=!1}}},
I=async()=>{if(a||r.phase==="closed")return;a=!0;let R=r;r={phase:"closed"};for(let C of l.teardownAll())await i.send(C).
catch(V=>c(qt(V)));(R.phase==="probe"||R.phase==="pinned")&&await R.instance.product.close().catch(C=>c(qt(C))),await i.
close().catch(C=>c(qt(C)))};i.onmessage=R=>{$.push(R),O()},i.onerror=R=>{c(R),(r.phase==="probe"||r.phase==="pinned")&&r.
instance.channel.onerror?.(R)},i.onclose=()=>{if(a||r.phase==="closed")return;a=!0;let R=r;r={phase:"closed"},(R.phase===
"probe"||R.phase==="pinned")&&R.instance.product.close().catch(C=>c(qt(C)))};let S=i.start().catch(R=>{throw c(qt(R)),R});
return S.catch(()=>{}),{close:async()=>{await S.catch(()=>{}),await I()}}}function qt(e){return e instanceof Error?e:new Error(
String(e))}var Lo=require("node:perf_hooks"),ky=require("node:timers/promises");var fw="send-key.applescript",Cd="observe.applescript",gw="(?![\\s\\S])",Gx=5e3,Wx=15e3,Xx=500,Yx=1e3,Qx=Ve.enum(["vo-ne\
xt","vo-previous","vo-interact","vo-stop-interacting","vo-to-keyboard","vo-activate","vo-rotor","left","right","up","dow\
n","return","escape","tab","shift-tab","type-test-text"]),vw=Ve.strictObject({bundleId:Ve.string().max(255).regex(new RegExp(
`^[A-Za-z0-9.-]+${gw}`)).describe("Bundle identifier of the foreground app, such as com.apple.Safari."),windowTitle:Ve.string().
min(1).max(1024).regex(/^[^\x00]+$/u).describe("Exact, unique title of the intended focused window."),processId:Ve.number().
int().min(1).max(2147483647).optional().describe("Use the process ID from an earlier result to keep the same app instanc\
e.")}),wy=Ve.strictObject({}),eO=Ve.strictObject({target:vw}),tO=Ve.strictObject({target:vw,action:Qx,text:Ve.string().min(
1).max(1024).regex(new RegExp(`^[ -~]+${gw}`)).optional().describe("Printable ASCII test data. Required only for type-te\
st-text."),observationMs:Ve.number().int().min(100).max(5e3).optional().describe("Maximum time after input to accept sam\
ples. Defaults to 500 for sequential navigation and 1000 otherwise."),expectedPhrase:Ve.string().min(1).max(1024).optional().
describe("Case-sensitive text to wait for in a fresh VoiceOver phrase. Return early once observed.")}),rO=Ve.object({phrase:Ve.
string(),voiceOverCursor:Ve.string(),keyboardCursor:Ve.string()});function zn(e){let t=typeof e=="object"&&e!==null&&"st\
derr"in e?e.stderr:void 0;return(typeof t=="string"&&t.trim()?t:e instanceof Error?e.message:String(e)).trim().replace(/^.*?execution error: /is,
"")||"The macOS helper failed."}function hw({bundleId:e,windowTitle:t,processId:n}){return n===void 0?[e,t]:[e,t,String(
n)]}function yw({runScript:e,startVoiceOver:t,platform:n=process.platform}){let i,r,o,a,s;async function c(b,g){if(n!=="\
darwin")return g("Use an interactive macOS desktop.");if(r)return g("The VoiceOver MCP is shutting down.");if(o)return g(
"The interrupted VoiceOver run is cleaning up.");if(i)return g("Another VoiceOver tool is using this desktop.");let z=Promise.
resolve().then(b);i=z;try{return await z}finally{i=void 0}}function u(b){return{outcome:"blocked",message:b}}async function l(b){
let g=await e(Cd,["instance"],b);return g!==s?.instance&&(s=void 0),g}async function d(b){let g=await e(Cd,["status"],b);
if(g!=="on"&&g!=="off")throw new Error("VoiceOver status is unavailable.");return g==="on"}async function f(b,g){let z=Lo.performance.
now()+g;for(;;){let $=await b();if($!==void 0)return $;let P=z-Lo.performance.now();if(P<=0)throw new Error("VoiceOver d\
id not change state before the timeout.");await(0,ky.setTimeout)(Math.min(150,P))}}async function h(b){try{let g=await l(
b);if(!s)return{outcome:"not-owned",voiceOverRunning:!!g&&await d(b)};b?.signal?.throwIfAborted();let z=await e(Cd,["qui\
t",s.instance]);if(z==="changed")return s=void 0,{outcome:"not-owned",voiceOverRunning:await d()};if(z!=="stopped")throw new Error(
"The VoiceOver quit result could not be verified.");let $=await f(async()=>{if(!await d())return!1;if(await l()!==g)return!0},
Wx);return s=void 0,{outcome:"stopped",voiceOverRunning:$}}catch(g){return u(zn(g))}}async function v(b,g){let z=await e(
fw,["target",...hw(b)],g),$=Number(z);if(!Number.isSafeInteger($)||$<1)throw new Error("The target check did not return \
a valid process ID.");if(b.processId!==void 0&&$!==b.processId)throw new Error("The foreground app process changed.");return{
...b,processId:$}}async function _(b,g){let z=await v(b,g),$=await e(Cd,["sample"],g),P=Date.now();return await v(z,g),{
target:z,observation:{timeMs:P,...rO.parse(JSON.parse($))}}}return{cleanup(){return r??=Promise.resolve(o??i).catch(()=>{}).
then(()=>s?h():{outcome:"not-owned"}),r},interrupt(b){let g=z=>z?.sessionId===b.sessionId&&z.turnId===b.turnId;if(!(r||o||
!(g(a)||g(s?.turn))))return o=Promise.resolve(i).catch(()=>{}).then(()=>g(s?.turn)?h():{outcome:"not-owned"}).finally(()=>{
o=void 0}),o},voiceover_status:{description:"Check whether VoiceOver is running without starting VoiceOver or inspecting\
 the foreground app.",inputSchema:wy,annotations:{readOnlyHint:!0,openWorldHint:!1},async run(b,g){if(n!=="darwin")return{
outcome:"blocked",platform:n,message:"Use an interactive macOS desktop."};try{return{platform:n,voiceOverRunning:await d(
g)}}catch(z){return{outcome:"blocked",platform:n,message:zn(z)}}}},voiceover_start:{description:"Start VoiceOver through\
 the macOS VoiceOverStarter without opening System Settings. Use only for a developer-authorized QA run. Leave a running\
 VoiceOver session in place.",inputSchema:wy,annotations:{idempotentHint:!0,destructiveHint:!1,openWorldHint:!1},run(b,g){
return c(async()=>{a=g?.turn;try{return await l(g)?await d(g)?{outcome:"already-running",voiceOverRunning:!0}:u("VoiceOv\
er is still starting or shutting down."):(g?.signal?.throwIfAborted(),await t(),s={instance:await f(async()=>{let P=await l();
if(P&&await d())return P},Gx),turn:g?.turn},{outcome:"started",voiceOverRunning:!0})}catch(z){return u(zn(z))}finally{a=
void 0}},u)}},voiceover_stop:{description:"During QA cleanup, turn off VoiceOver only if this MCP connection started the\
 current instance. Restore temporary Activity settings before calling this tool.",inputSchema:wy,annotations:{idempotentHint:!0,
openWorldHint:!1},run(b,g){return c(()=>h(g),u)}},voiceover_observe:{description:"Sample the desktop-wide VoiceOver phra\
se and both cursor texts while the specified test window is foreground. The phrase can predate the observation or come f\
rom a system notification.",inputSchema:eO,annotations:{readOnlyHint:!0,openWorldHint:!1},run({target:b},g){let z=$=>({outcome:"\
blocked",message:$});return c(async()=>{try{return{outcome:"observed",...await _(b,g)}}catch($){return z(zn($))}},z)}},voiceover_act:{
description:"Send one guarded VoiceOver or keyboard action to the specified foreground test window while sampling phrase\
s and cursors. Verify the current item before activating or typing.",inputSchema:tO,annotations:{idempotentHint:!1,openWorldHint:!0},
async run({target:b,action:g,text:z,observationMs:$,expectedPhrase:P},O){let I=S=>({outcome:"blocked",actionStatus:"not-\
sent",message:S});return g==="type-test-text"!=(z!==void 0)?I("Supply text only for type-test-text."):c(async()=>{let S;
try{S=await _(b,O),O?.signal?.throwIfAborted()}catch(y){return I(zn(y))}let{target:R,observation:C}=S,V={target:R,action:g,
baseline:C},D=g==="type-test-text"&&z!==void 0?[g,R.bundleId,R.windowTitle,z,String(R.processId)]:[g,...hw(R)],Z=g==="vo\
-next"||g==="vo-previous",ee=$??(Z?Xx:Yx),re=P===void 0&&$===void 0&&Z,ge=P!==void 0&&!C.phrase.includes(P),Te=!1,Ie=[],
xe=1/0,Se=e(fw,D,O).then(()=>{xe=Lo.performance.now()+ee},y=>{throw xe=-1/0,y}),j=(async()=>{for(;Lo.performance.now()<=
xe;){let{observation:y}=await _(R,O),k=xe-Lo.performance.now();if(k<0)break;let x=Ie.at(-1);if((!x||y.phrase!==x.phrase||
y.voiceOverCursor!==x.voiceOverCursor||y.keyboardCursor!==x.keyboardCursor)&&Ie.push(y),P!==void 0){let Y=y.phrase.includes(
P);Y&&ge&&(Te=!0),Y||(ge=!0)}let H=re&&y.voiceOverCursor!==""&&y.voiceOverCursor!==C.voiceOverCursor;if(Number.isFinite(
xe)&&(Te||H)||k===0)break;await(0,ky.setTimeout)(Math.min(150,k),void 0,{signal:O?.signal})}})(),[U,w]=await Promise.allSettled(
[Se,j]);if(U.status==="rejected"){let y=zn(U.reason);return/\(-(27001|1719)\)$/.test(y)?{...I(y),...V}:{outcome:"interru\
pted",...V,actionStatus:"unknown",message:y}}let p={...V,actionStatus:"sent",samples:Ie,after:Ie.at(-1)};return w.status===
"rejected"?{outcome:"interrupted",...p,message:zn(w.reason)}:Ie.length===0?{outcome:"interrupted",...p,message:"No guard\
ed sample completed within the capture window."}:{outcome:"observed",...p}},I)}}}}var bw=require("node:child_process"),Ad=require("node:fs"),$w=require("node:fs/promises"),Sw=require("node:os"),Dd=require("node:path"),
nO=(0,Dd.join)(__dirname,"../../skills/voiceover-test/scripts"),oO="/System/Library/CoreServices/VoiceOver.app/Contents/\
MacOS/VoiceOverStarter",_w=256*1024;function Iy(e,t,n,i){return n?.throwIfAborted(),new Promise((r,o)=>{let a=(0,bw.spawn)(
e,t,{stdio:["ignore","pipe","pipe",i??"ignore"],signal:n}),s="",c="",u;function l(f){u??=new Error(f),a.kill("SIGKILL")}
let d=setTimeout(()=>l("The macOS helper timed out."),5e3);a.stdout?.setEncoding("utf8").on("data",f=>{s.length+f.length<=
_w?s+=f:l("The macOS helper returned too much output.")}),a.stderr?.setEncoding("utf8").on("data",f=>{c.length+f.length<=
_w?c+=f:l("The macOS helper returned too much error output.")}),a.on("error",f=>{u??=f}),a.once("close",f=>{clearTimeout(
d),u?o(u):f!==0?o(Object.assign(new Error("The macOS helper failed."),{code:f,stderr:c})):r(s.trim())})})}var zw=(e,t,{signal:n}={})=>Iy(
"/usr/bin/osascript",[(0,Dd.join)(nO,e),...t],n);async function ww(){await Iy(oO,[])}async function kw(e,t){if(process.platform!==
"darwin")return e();let n=Ad.constants.O_CREAT|Ad.constants.O_RDWR|Ad.constants.O_NOFOLLOW,i=await(0,$w.open)((0,Dd.join)(
(0,Sw.tmpdir)(),"voiceover-testing-start.lock"),n,384);try{return await Iy("/usr/bin/lockf",["-s","-t","0","3"],t,i.fd),
await e()}finally{await i.close()}}function Vo(e){return{content:[{type:"text",text:JSON.stringify(e)}],structuredContent:e}}var Ry=yw({runScript:zw,startVoiceOver:ww}),
{voiceover_status:Iw,voiceover_start:Rw,voiceover_stop:Pw,voiceover_observe:Ew,voiceover_act:Tw}=Ry,Md=Ve.string().min(1).
max(256),iO=Ve.object({sessionId:Md,"x-codex-turn-metadata":Ve.object({turn_id:Md})}),aO=pw(()=>{let e=new Xa({name:"voi\
ceover-testing",version:"0.1.5"},{instructions:"Use a developer-selected foreground macOS test window. Use voiceover_sta\
rt for authorized QA and select the VoiceOver QA Activity by default. Restore the prior Activity and temporary settings \
before calling voiceover_stop on the same connection. Confirm the current VoiceOver item before activating or typing.",supportedProtocolVersions:[
"2026-07-28","2025-11-25","2025-06-18","2024-11-05"]});return e.registerTool("voiceover_status",Iw,async(t,n)=>Vo(await Iw.
run(t,{signal:n.mcpReq.signal}))),e.registerTool("voiceover_start",Rw,async(t,n)=>{let{signal:i,_meta:r}=n.mcpReq,o=iO.safeParse(
r),a=o.success?{sessionId:o.data.sessionId,turnId:o.data["x-codex-turn-metadata"].turn_id}:void 0;try{return Vo(await kw(
()=>Rw.run(t,{signal:i,turn:a}),i))}catch(s){let u=s instanceof Error&&"code"in s&&s.code===75?"Another VoiceOver MCP co\
nnection is starting VoiceOver.":s instanceof Error?s.message:"Could not acquire the VoiceOver startup lock.";return Vo(
{outcome:"blocked",message:u})}}),e.registerTool("voiceover_stop",Pw,async(t,n)=>Vo(await Pw.run(t,{signal:n.mcpReq.signal}))),
e.registerTool("voiceover_interrupt_cleanup",{description:"Codex Interrupt hook. Queue cleanup for VoiceOver started by \
the interrupted turn.",inputSchema:Ve.strictObject({session_id:Md,turn_id:Md}),annotations:{idempotentHint:!0,openWorldHint:!1}},
async({session_id:t,turn_id:n})=>(Ry.interrupt({sessionId:t,turnId:n})?.then(i=>{i.outcome==="blocked"&&console.error(`V\
oiceOver interrupt cleanup was blocked. ${i.message}`)}),{content:[]})),e.registerTool("voiceover_observe",Ew,async(t,n)=>Vo(
await Ew.run(t,{signal:n.mcpReq.signal}))),e.registerTool("voiceover_act",Tw,async(t,n)=>Vo(await Tw.run(t,{signal:n.mcpReq.
signal}))),e}),sO;function Py(){sO??=(async()=>{try{await aO.close()}finally{let e=await Ry.cleanup();e.outcome==="block\
ed"&&console.error(`VoiceOver cleanup was blocked. ${e.message}`)}})().catch(e=>{console.error("The VoiceOver MCP could \
not shut down cleanly.",e),process.exitCode=1})}process.stdin.once("end",Py);process.once("SIGINT",Py);process.once("SIG\
TERM",Py);
/*! Bundled license information:

@modelcontextprotocol/server/dist/src-DdvbAHrR.mjs:
  (*!
  * content-type
  * Copyright(c) 2015 Douglas Christopher Wilson
  * MIT Licensed
  *)
*/
