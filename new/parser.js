
(function(){
'use strict';
/* Inline W2D inflater: pako 2.1.0 (license below); WHIP dictionary generator adapted from ezdwf (license below).

(The MIT License)

Copyright (C) 2014-2017 by Vitaly Puzrin and Andrei Tuputcyn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

MIT License

Copyright (c) 2026 neka-nat

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
var WhipZlib=(()=>{var C=(t,f)=>()=>(f||t((f={exports:{}}).exports,f),f.exports);var ne=C((It,ie)=>{"use strict";var Je=(t,f,e,o)=>{let c=t&65535|0,i=t>>>16&65535|0,h=0;for(;e!==0;){h=e>2e3?2e3:e,e-=h;do c=c+f[o++]|0,i=i+c|0;while(--h);c%=65521,i%=65521}return c|i<<16|0};ie.exports=Je});var fe=C((Nt,ae)=>{"use strict";var Qe=()=>{let t,f=[];for(var e=0;e<256;e++){t=e;for(var o=0;o<8;o++)t=t&1?3988292384^t>>>1:t>>>1;f[e]=t}return f},$e=new Uint32Array(Qe()),et=(t,f,e,o)=>{let c=$e,i=o+e;t^=-1;for(let h=o;h<i;h++)t=t>>>8^c[(t^f[h])&255];return t^-1};ae.exports=et});var le=C((Rt,oe)=>{"use strict";oe.exports=function(f,e){let o,c,i,h,l,k,n,a,T,w,s,u,D,E,x,v,_,r,S,I,d,m,p,b,g=f.state;o=f.next_in,p=f.input,c=o+(f.avail_in-5),i=f.next_out,b=f.output,h=i-(e-f.avail_out),l=i+(f.avail_out-257),k=g.dmax,n=g.wsize,a=g.whave,T=g.wnext,w=g.window,s=g.hold,u=g.bits,D=g.lencode,E=g.distcode,x=(1<<g.lenbits)-1,v=(1<<g.distbits)-1;e:do{u<15&&(s+=p[o++]<<u,u+=8,s+=p[o++]<<u,u+=8),_=D[s&x];t:for(;;){if(r=_>>>24,s>>>=r,u-=r,r=_>>>16&255,r===0)b[i++]=_&65535;else if(r&16){S=_&65535,r&=15,r&&(u<r&&(s+=p[o++]<<u,u+=8),S+=s&(1<<r)-1,s>>>=r,u-=r),u<15&&(s+=p[o++]<<u,u+=8,s+=p[o++]<<u,u+=8),_=E[s&v];i:for(;;){if(r=_>>>24,s>>>=r,u-=r,r=_>>>16&255,r&16){if(I=_&65535,r&=15,u<r&&(s+=p[o++]<<u,u+=8,u<r&&(s+=p[o++]<<u,u+=8)),I+=s&(1<<r)-1,I>k){f.msg="invalid distance too far back",g.mode=16209;break e}if(s>>>=r,u-=r,r=i-h,I>r){if(r=I-r,r>a&&g.sane){f.msg="invalid distance too far back",g.mode=16209;break e}if(d=0,m=w,T===0){if(d+=n-r,r<S){S-=r;do b[i++]=w[d++];while(--r);d=i-I,m=b}}else if(T<r){if(d+=n+T-r,r-=T,r<S){S-=r;do b[i++]=w[d++];while(--r);if(d=0,T<S){r=T,S-=r;do b[i++]=w[d++];while(--r);d=i-I,m=b}}}else if(d+=T-r,r<S){S-=r;do b[i++]=w[d++];while(--r);d=i-I,m=b}for(;S>2;)b[i++]=m[d++],b[i++]=m[d++],b[i++]=m[d++],S-=3;S&&(b[i++]=m[d++],S>1&&(b[i++]=m[d++]))}else{d=i-I;do b[i++]=b[d++],b[i++]=b[d++],b[i++]=b[d++],S-=3;while(S>2);S&&(b[i++]=b[d++],S>1&&(b[i++]=b[d++]))}}else if((r&64)===0){_=E[(_&65535)+(s&(1<<r)-1)];continue i}else{f.msg="invalid distance code",g.mode=16209;break e}break}}else if((r&64)===0){_=D[(_&65535)+(s&(1<<r)-1)];continue t}else if(r&32){g.mode=16191;break e}else{f.msg="invalid literal/length code",g.mode=16209;break e}break}}while(o<c&&i<l);S=u>>3,o-=S,u-=S<<3,s&=(1<<u)-1,f.next_in=o,f.next_out=i,f.avail_in=o<c?5+(c-o):5-(o-c),f.avail_out=i<l?257+(l-i):257-(i-l),g.hold=s,g.bits=u}});var re=C((Lt,se)=>{"use strict";var tt=new Uint16Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0]),it=new Uint8Array([16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78]),nt=new Uint16Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0]),at=new Uint8Array([16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64]),ft=(t,f,e,o,c,i,h,l)=>{let k=l.bits,n=0,a=0,T=0,w=0,s=0,u=0,D=0,E=0,x=0,v=0,_,r,S,I,d,m=null,p,b=new Uint16Array(16),g=new Uint16Array(16),y=null,te,F,H;for(n=0;n<=15;n++)b[n]=0;for(a=0;a<o;a++)b[f[e+a]]++;for(s=k,w=15;w>=1&&b[w]===0;w--);if(s>w&&(s=w),w===0)return c[i++]=1<<24|64<<16|0,c[i++]=1<<24|64<<16|0,l.bits=1,0;for(T=1;T<w&&b[T]===0;T++);for(s<T&&(s=T),E=1,n=1;n<=15;n++)if(E<<=1,E-=b[n],E<0)return-1;if(E>0&&(t===0||w!==1))return-1;for(g[1]=0,n=1;n<15;n++)g[n+1]=g[n]+b[n];for(a=0;a<o;a++)f[e+a]!==0&&(h[g[f[e+a]]++]=a);if(t===0?(m=y=h,p=20):t===1?(m=tt,y=it,p=257):(m=nt,y=at,p=0),v=0,a=0,n=T,d=i,u=s,D=0,S=-1,x=1<<s,I=x-1,t===1&&x>852||t===2&&x>592)return 1;for(;;){te=n-D,h[a]+1<p?(F=0,H=h[a]):h[a]>=p?(F=y[h[a]-p],H=m[h[a]-p]):(F=96,H=0),_=1<<n-D,r=1<<u,T=r;do r-=_,c[d+(v>>D)+r]=te<<24|F<<16|H|0;while(r!==0);for(_=1<<n-1;v&_;)_>>=1;if(_!==0?(v&=_-1,v+=_):v=0,a++,--b[n]===0){if(n===w)break;n=f[e+h[a]]}if(n>s&&(v&I)!==S){for(D===0&&(D=s),d+=T,u=n-D,E=1<<u;u+D<w&&(E-=b[u+D],!(E<=0));)u++,E<<=1;if(x+=1<<u,t===1&&x>852||t===2&&x>592)return 1;S=v&I,c[S]=s<<24|u<<16|d-i|0}}return v!==0&&(c[d+v]=n-D<<24|64<<16|0),l.bits=s,0};se.exports=ft});var de=C((Ot,ce)=>{"use strict";ce.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_MEM_ERROR:-4,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}});var Ke=C((Ct,R)=>{"use strict";var Q=ne(),L=fe(),ot=le(),M=re(),lt=0,Me=1,Fe=2,{Z_FINISH:he,Z_BLOCK:st,Z_TREES:z,Z_OK:Z,Z_STREAM_END:rt,Z_NEED_DICT:ct,Z_STREAM_ERROR:N,Z_DATA_ERROR:He,Z_MEM_ERROR:$,Z_BUF_ERROR:dt,Z_DEFLATED:ue}=de(),X=16180,be=16181,we=16182,xe=16183,ke=16184,_e=16185,ge=16186,Ee=16187,pe=16188,Se=16189,G=16190,O=16191,W=16192,ve=16193,q=16194,me=16195,Ae=16196,Te=16197,De=16198,B=16199,P=16200,Ie=16201,Ne=16202,Re=16203,Le=16204,Oe=16205,j=16206,Ce=16207,ye=16208,A=16209,ee=16210,ze=16211,ht=852,ut=592,bt=15,wt=bt,Ze=t=>(t>>>24&255)+(t>>>8&65280)+((t&65280)<<8)+((t&255)<<24);function xt(){this.strm=null,this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Uint16Array(320),this.work=new Uint16Array(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}var U=t=>{if(!t)return 1;let f=t.state;return!f||f.strm!==t||f.mode<X||f.mode>ze?1:0},Be=t=>{if(U(t))return N;let f=t.state;return t.total_in=t.total_out=f.total=0,t.msg="",f.wrap&&(t.adler=f.wrap&1),f.mode=X,f.last=0,f.havedict=0,f.flags=-1,f.dmax=32768,f.head=null,f.hold=0,f.bits=0,f.lencode=f.lendyn=new Int32Array(ht),f.distcode=f.distdyn=new Int32Array(ut),f.sane=1,f.back=-1,Z},Pe=t=>{if(U(t))return N;let f=t.state;return f.wsize=0,f.whave=0,f.wnext=0,Be(t)},Ge=(t,f)=>{let e;if(U(t))return N;let o=t.state;return f<0?(e=0,f=-f):(e=(f>>4)+5,f<48&&(f&=15)),f&&(f<8||f>15)?N:(o.window!==null&&o.wbits!==f&&(o.window=null),o.wrap=e,o.wbits=f,Pe(t))},Xe=(t,f)=>{if(!t)return N;let e=new xt;t.state=e,e.strm=t,e.window=null,e.mode=X;let o=Ge(t,f);return o!==Z&&(t.state=null),o},kt=t=>Xe(t,wt),Ue=!0,V,J,_t=t=>{if(Ue){V=new Int32Array(512),J=new Int32Array(32);let f=0;for(;f<144;)t.lens[f++]=8;for(;f<256;)t.lens[f++]=9;for(;f<280;)t.lens[f++]=7;for(;f<288;)t.lens[f++]=8;for(M(Me,t.lens,0,288,V,0,t.work,{bits:9}),f=0;f<32;)t.lens[f++]=5;M(Fe,t.lens,0,32,J,0,t.work,{bits:5}),Ue=!1}t.lencode=V,t.lenbits=9,t.distcode=J,t.distbits=5},Ye=(t,f,e,o)=>{let c,i=t.state;return i.window===null&&(i.wsize=1<<i.wbits,i.wnext=0,i.whave=0,i.window=new Uint8Array(i.wsize)),o>=i.wsize?(i.window.set(f.subarray(e-i.wsize,e),0),i.wnext=0,i.whave=i.wsize):(c=i.wsize-i.wnext,c>o&&(c=o),i.window.set(f.subarray(e-o,e-o+c),i.wnext),o-=c,o?(i.window.set(f.subarray(e-o,e),0),i.wnext=o,i.whave=i.wsize):(i.wnext+=c,i.wnext===i.wsize&&(i.wnext=0),i.whave<i.wsize&&(i.whave+=c))),0},gt=(t,f)=>{let e,o,c,i,h,l,k,n,a,T,w,s,u,D,E=0,x,v,_,r,S,I,d,m,p=new Uint8Array(4),b,g,y=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]);if(U(t)||!t.output||!t.input&&t.avail_in!==0)return N;e=t.state,e.mode===O&&(e.mode=W),h=t.next_out,c=t.output,k=t.avail_out,i=t.next_in,o=t.input,l=t.avail_in,n=e.hold,a=e.bits,T=l,w=k,m=Z;e:for(;;)switch(e.mode){case X:if(e.wrap===0){e.mode=W;break}for(;a<16;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}if(e.wrap&2&&n===35615){e.wbits===0&&(e.wbits=15),e.check=0,p[0]=n&255,p[1]=n>>>8&255,e.check=L(e.check,p,2,0),n=0,a=0,e.mode=be;break}if(e.head&&(e.head.done=!1),!(e.wrap&1)||(((n&255)<<8)+(n>>8))%31){t.msg="incorrect header check",e.mode=A;break}if((n&15)!==ue){t.msg="unknown compression method",e.mode=A;break}if(n>>>=4,a-=4,d=(n&15)+8,e.wbits===0&&(e.wbits=d),d>15||d>e.wbits){t.msg="invalid window size",e.mode=A;break}e.dmax=1<<e.wbits,e.flags=0,t.adler=e.check=1,e.mode=n&512?Se:O,n=0,a=0;break;case be:for(;a<16;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}if(e.flags=n,(e.flags&255)!==ue){t.msg="unknown compression method",e.mode=A;break}if(e.flags&57344){t.msg="unknown header flags set",e.mode=A;break}e.head&&(e.head.text=n>>8&1),e.flags&512&&e.wrap&4&&(p[0]=n&255,p[1]=n>>>8&255,e.check=L(e.check,p,2,0)),n=0,a=0,e.mode=we;case we:for(;a<32;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}e.head&&(e.head.time=n),e.flags&512&&e.wrap&4&&(p[0]=n&255,p[1]=n>>>8&255,p[2]=n>>>16&255,p[3]=n>>>24&255,e.check=L(e.check,p,4,0)),n=0,a=0,e.mode=xe;case xe:for(;a<16;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}e.head&&(e.head.xflags=n&255,e.head.os=n>>8),e.flags&512&&e.wrap&4&&(p[0]=n&255,p[1]=n>>>8&255,e.check=L(e.check,p,2,0)),n=0,a=0,e.mode=ke;case ke:if(e.flags&1024){for(;a<16;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}e.length=n,e.head&&(e.head.extra_len=n),e.flags&512&&e.wrap&4&&(p[0]=n&255,p[1]=n>>>8&255,e.check=L(e.check,p,2,0)),n=0,a=0}else e.head&&(e.head.extra=null);e.mode=_e;case _e:if(e.flags&1024&&(s=e.length,s>l&&(s=l),s&&(e.head&&(d=e.head.extra_len-e.length,e.head.extra||(e.head.extra=new Uint8Array(e.head.extra_len)),e.head.extra.set(o.subarray(i,i+s),d)),e.flags&512&&e.wrap&4&&(e.check=L(e.check,o,s,i)),l-=s,i+=s,e.length-=s),e.length))break e;e.length=0,e.mode=ge;case ge:if(e.flags&2048){if(l===0)break e;s=0;do d=o[i+s++],e.head&&d&&e.length<65536&&(e.head.name+=String.fromCharCode(d));while(d&&s<l);if(e.flags&512&&e.wrap&4&&(e.check=L(e.check,o,s,i)),l-=s,i+=s,d)break e}else e.head&&(e.head.name=null);e.length=0,e.mode=Ee;case Ee:if(e.flags&4096){if(l===0)break e;s=0;do d=o[i+s++],e.head&&d&&e.length<65536&&(e.head.comment+=String.fromCharCode(d));while(d&&s<l);if(e.flags&512&&e.wrap&4&&(e.check=L(e.check,o,s,i)),l-=s,i+=s,d)break e}else e.head&&(e.head.comment=null);e.mode=pe;case pe:if(e.flags&512){for(;a<16;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}if(e.wrap&4&&n!==(e.check&65535)){t.msg="header crc mismatch",e.mode=A;break}n=0,a=0}e.head&&(e.head.hcrc=e.flags>>9&1,e.head.done=!0),t.adler=e.check=0,e.mode=O;break;case Se:for(;a<32;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}t.adler=e.check=Ze(n),n=0,a=0,e.mode=G;case G:if(e.havedict===0)return t.next_out=h,t.avail_out=k,t.next_in=i,t.avail_in=l,e.hold=n,e.bits=a,ct;t.adler=e.check=1,e.mode=O;case O:if(f===st||f===z)break e;case W:if(e.last){n>>>=a&7,a-=a&7,e.mode=j;break}for(;a<3;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}switch(e.last=n&1,n>>>=1,a-=1,n&3){case 0:e.mode=ve;break;case 1:if(_t(e),e.mode=B,f===z){n>>>=2,a-=2;break e}break;case 2:e.mode=Ae;break;case 3:t.msg="invalid block type",e.mode=A}n>>>=2,a-=2;break;case ve:for(n>>>=a&7,a-=a&7;a<32;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}if((n&65535)!==(n>>>16^65535)){t.msg="invalid stored block lengths",e.mode=A;break}if(e.length=n&65535,n=0,a=0,e.mode=q,f===z)break e;case q:e.mode=me;case me:if(s=e.length,s){if(s>l&&(s=l),s>k&&(s=k),s===0)break e;c.set(o.subarray(i,i+s),h),l-=s,i+=s,k-=s,h+=s,e.length-=s;break}e.mode=O;break;case Ae:for(;a<14;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}if(e.nlen=(n&31)+257,n>>>=5,a-=5,e.ndist=(n&31)+1,n>>>=5,a-=5,e.ncode=(n&15)+4,n>>>=4,a-=4,e.nlen>286||e.ndist>30){t.msg="too many length or distance symbols",e.mode=A;break}e.have=0,e.mode=Te;case Te:for(;e.have<e.ncode;){for(;a<3;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}e.lens[y[e.have++]]=n&7,n>>>=3,a-=3}for(;e.have<19;)e.lens[y[e.have++]]=0;if(e.lencode=e.lendyn,e.lenbits=7,b={bits:e.lenbits},m=M(lt,e.lens,0,19,e.lencode,0,e.work,b),e.lenbits=b.bits,m){t.msg="invalid code lengths set",e.mode=A;break}e.have=0,e.mode=De;case De:for(;e.have<e.nlen+e.ndist;){for(;E=e.lencode[n&(1<<e.lenbits)-1],x=E>>>24,v=E>>>16&255,_=E&65535,!(x<=a);){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}if(_<16)n>>>=x,a-=x,e.lens[e.have++]=_;else{if(_===16){for(g=x+2;a<g;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}if(n>>>=x,a-=x,e.have===0){t.msg="invalid bit length repeat",e.mode=A;break}d=e.lens[e.have-1],s=3+(n&3),n>>>=2,a-=2}else if(_===17){for(g=x+3;a<g;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}n>>>=x,a-=x,d=0,s=3+(n&7),n>>>=3,a-=3}else{for(g=x+7;a<g;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}n>>>=x,a-=x,d=0,s=11+(n&127),n>>>=7,a-=7}if(e.have+s>e.nlen+e.ndist){t.msg="invalid bit length repeat",e.mode=A;break}for(;s--;)e.lens[e.have++]=d}}if(e.mode===A)break;if(e.lens[256]===0){t.msg="invalid code -- missing end-of-block",e.mode=A;break}if(e.lenbits=9,b={bits:e.lenbits},m=M(Me,e.lens,0,e.nlen,e.lencode,0,e.work,b),e.lenbits=b.bits,m){t.msg="invalid literal/lengths set",e.mode=A;break}if(e.distbits=6,e.distcode=e.distdyn,b={bits:e.distbits},m=M(Fe,e.lens,e.nlen,e.ndist,e.distcode,0,e.work,b),e.distbits=b.bits,m){t.msg="invalid distances set",e.mode=A;break}if(e.mode=B,f===z)break e;case B:e.mode=P;case P:if(l>=6&&k>=258){t.next_out=h,t.avail_out=k,t.next_in=i,t.avail_in=l,e.hold=n,e.bits=a,ot(t,w),h=t.next_out,c=t.output,k=t.avail_out,i=t.next_in,o=t.input,l=t.avail_in,n=e.hold,a=e.bits,e.mode===O&&(e.back=-1);break}for(e.back=0;E=e.lencode[n&(1<<e.lenbits)-1],x=E>>>24,v=E>>>16&255,_=E&65535,!(x<=a);){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}if(v&&(v&240)===0){for(r=x,S=v,I=_;E=e.lencode[I+((n&(1<<r+S)-1)>>r)],x=E>>>24,v=E>>>16&255,_=E&65535,!(r+x<=a);){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}n>>>=r,a-=r,e.back+=r}if(n>>>=x,a-=x,e.back+=x,e.length=_,v===0){e.mode=Oe;break}if(v&32){e.back=-1,e.mode=O;break}if(v&64){t.msg="invalid literal/length code",e.mode=A;break}e.extra=v&15,e.mode=Ie;case Ie:if(e.extra){for(g=e.extra;a<g;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}e.length+=n&(1<<e.extra)-1,n>>>=e.extra,a-=e.extra,e.back+=e.extra}e.was=e.length,e.mode=Ne;case Ne:for(;E=e.distcode[n&(1<<e.distbits)-1],x=E>>>24,v=E>>>16&255,_=E&65535,!(x<=a);){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}if((v&240)===0){for(r=x,S=v,I=_;E=e.distcode[I+((n&(1<<r+S)-1)>>r)],x=E>>>24,v=E>>>16&255,_=E&65535,!(r+x<=a);){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}n>>>=r,a-=r,e.back+=r}if(n>>>=x,a-=x,e.back+=x,v&64){t.msg="invalid distance code",e.mode=A;break}e.offset=_,e.extra=v&15,e.mode=Re;case Re:if(e.extra){for(g=e.extra;a<g;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}e.offset+=n&(1<<e.extra)-1,n>>>=e.extra,a-=e.extra,e.back+=e.extra}if(e.offset>e.dmax){t.msg="invalid distance too far back",e.mode=A;break}e.mode=Le;case Le:if(k===0)break e;if(s=w-k,e.offset>s){if(s=e.offset-s,s>e.whave&&e.sane){t.msg="invalid distance too far back",e.mode=A;break}s>e.wnext?(s-=e.wnext,u=e.wsize-s):u=e.wnext-s,s>e.length&&(s=e.length),D=e.window}else D=c,u=h-e.offset,s=e.length;s>k&&(s=k),k-=s,e.length-=s;do c[h++]=D[u++];while(--s);e.length===0&&(e.mode=P);break;case Oe:if(k===0)break e;c[h++]=e.length,k--,e.mode=P;break;case j:if(e.wrap){for(;a<32;){if(l===0)break e;l--,n|=o[i++]<<a,a+=8}if(w-=k,t.total_out+=w,e.total+=w,e.wrap&4&&w&&(t.adler=e.check=e.flags?L(e.check,c,w,h-w):Q(e.check,c,w,h-w)),w=k,e.wrap&4&&(e.flags?n:Ze(n))!==e.check){t.msg="incorrect data check",e.mode=A;break}n=0,a=0}e.mode=Ce;case Ce:if(e.wrap&&e.flags){for(;a<32;){if(l===0)break e;l--,n+=o[i++]<<a,a+=8}if(e.wrap&4&&n!==(e.total&4294967295)){t.msg="incorrect length check",e.mode=A;break}n=0,a=0}e.mode=ye;case ye:m=rt;break e;case A:m=He;break e;case ee:return $;case ze:default:return N}return t.next_out=h,t.avail_out=k,t.next_in=i,t.avail_in=l,e.hold=n,e.bits=a,(e.wsize||w!==t.avail_out&&e.mode<A&&(e.mode<j||f!==he))&&Ye(t,t.output,t.next_out,w-t.avail_out)?(e.mode=ee,$):(T-=t.avail_in,w-=t.avail_out,t.total_in+=T,t.total_out+=w,e.total+=w,e.wrap&4&&w&&(t.adler=e.check=e.flags?L(e.check,c,w,t.next_out-w):Q(e.check,c,w,t.next_out-w)),t.data_type=e.bits+(e.last?64:0)+(e.mode===O?128:0)+(e.mode===B||e.mode===q?256:0),(T===0&&w===0||f===he)&&m===Z&&(m=dt),m)},Et=t=>{if(U(t))return N;let f=t.state;return f.window&&(f.window=null),t.state=null,Z},pt=(t,f)=>{if(U(t))return N;let e=t.state;return(e.wrap&2)===0?N:(e.head=f,f.done=!1,Z)},St=(t,f)=>{let e=f.length,o,c,i;return U(t)||(o=t.state,o.wrap!==0&&o.mode!==G)?N:o.mode===G&&(c=1,c=Q(c,f,e,0),c!==o.check)?He:(i=Ye(t,f,e,e),i?(o.mode=ee,$):(o.havedict=1,Z))};R.exports.inflateReset=Pe;R.exports.inflateReset2=Ge;R.exports.inflateResetKeep=Be;R.exports.inflateInit=kt;R.exports.inflateInit2=Xe;R.exports.inflate=gt;R.exports.inflateEnd=Et;R.exports.inflateGetHeader=pt;R.exports.inflateSetDictionary=St;R.exports.inflateInfo="pako inflate (from Nodeca project)"});var qe=C((yt,We)=>{"use strict";function vt(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}We.exports=vt});var Tt=C((Zt,Ve)=>{var Y=Ke(),mt=qe(),K;function je(){if(K)return K;let t=[];function f(i){for(let h of i)t.push(h.charCodeAt(0))}function e(i,h,l){t.push(i,h,l,255)}f("(DashPattern (LineStyle (Copyright (Keywords (Viewport (CodePage "),t.push(123,4,4,0,0,1,0,0);for(let i of[[0,0,0],[0,0,128],[0,128,0],[0,128,128],[128,0,0],[128,0,128],[128,128,0],[192,192,192],[192,220,192],[240,202,166]])e(...i);for(let i=0;i<=255;i+=51)for(let h=0;h<=255;h+=51)for(let l=0;l<=255;l+=51)e(l,h,i);for(let i of[0,13,26,40,53,67,80,93,107,120,134,147,161,174,187,201,214,228,241,255])e(i,i,i);for(let i of[[240,251,255],[164,160,160],[128,128,128],[0,0,255],[0,255,0],[0,255,255],[255,0,0],[255,0,255],[255,255,0],[255,255,255]])e(...i);for(let i of["NamedView","Author","Background","Bezier","Bounds","Clip","Color","ColorMap","Comment","Created","Creator","Description","DrawingInfo"])f("("+i+" ");f(")(Embed 'image/vnd.dwg;' 'AutoCAD-r13' 'unknown.dwg' '')");for(let i of["View","Gouraud","Image","Layer","LineCap","LineJoin","LinePattern","LineWeight","Modified","Projection","Scale","SourceCreated","SourceFilename","SourceModified","Text"])f("("+i+" ");f("(URL 'http://www.com')'ftp://ftp.");let o=Array(5).fill(0);function c(i,h){if(i>4){if(4%h===0)for(let k=1;k<=h;k++)t.push(48+o[k]);return}let l=o[i-h];for(let k=l;k<10;k++)o[i]=k,c(i+1,k===l?h:i)}return c(1,1),t.push(48,48,48,123,4,4,0,0,1,0,0,255),K=Uint8Array.from(t),K}function At(t,f){let e=new mt,o=[];Y.inflateInit2(e,15),e.input=t,e.avail_in=t.length;let c=0;try{for(;;){if(c>=f)throw new Error("Compressed drawing exceeds the read limit.");let l=e.next_in;e.output=new Uint8Array(Math.min(65536,f-c)),e.next_out=0,e.avail_out=e.output.length;let k=Y.inflate(e,0);if(k===2){if(e.adler>>>0!==1555830201||Y.inflateSetDictionary(e,je())!==0)throw new Error("Unsupported W2D compression dictionary.");continue}if(k!==0&&k!==1)throw new Error("Invalid compressed W2D stream.");if(e.next_out&&(o.push(e.output.subarray(0,e.next_out)),c+=e.next_out),k===1)break;if(l===e.next_in&&!e.next_out)throw new Error("Incomplete compressed W2D stream.")}let i=new Uint8Array(c),h=0;for(let l of o)i.set(l,h),h+=l.length;return{bytes:i,consumed:e.next_in}}finally{Y.inflateEnd(e)}}Ve.exports={expand:At,getDictionary:je}});return Tt();})();

/* ============================ core (pure) ============================ */
function $(id){return typeof document!=='undefined'?document.getElementById(id):null;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
function polyArea(pts){return Math.abs(signedArea(pts));}
function bbox(pts){var x0=1e18,y0=1e18,x1=-1e18,y1=-1e18;pts.forEach(function(p){x0=Math.min(x0,p.x);y0=Math.min(y0,p.y);x1=Math.max(x1,p.x);y1=Math.max(y1,p.y);});return{x0:x0,y0:y0,x1:x1,y1:y1,w:x1-x0,h:y1-y0,cx:(x0+x1)/2,cy:(y0+y1)/2};}
function pointInPoly(p,pts){var inside=false;for(var i=0,j=pts.length-1;i<pts.length;j=i++){var a=pts[i],b=pts[j];
if(((a.y>p.y)!==(b.y>p.y))&&(p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x))inside=!inside;}return inside;}
function cleanPoly(pts){
var out=[];
pts.forEach(function(p){if(!out.length||dist(p,out[out.length-1])>0.05)out.push({x:p.x,y:p.y});});
if(out.length>1&&dist(out[0],out[out.length-1])<=0.05)out.pop();
var changed=true;
while(changed&&out.length>3){changed=false;
for(var i=0;i<out.length;i++){var a=out[(i+out.length-1)%out.length],b=out[i],c=out[(i+1)%out.length];
var cr=Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x));
var dot=(b.x-a.x)*(c.x-b.x)+(b.y-a.y)*(c.y-b.y);
if((cr<0.6&&dot>=0)||cr<1e-8){out.splice(i,1);changed=true;break;}}}
return out;
}
/* Snap shallow outward steps back to the outer wall face: a long boundary
run offset outward by <=25 cm from the neighbouring wall line (e.g. a
16 cm step protruding past the wall face) is flattened onto that
line, so no point sits outside the external wall. Deeper steps and
inward notches are real plan geometry and are kept. */
function flattenShallowSteps(pts,scaleDenom){
var t=250/Math.max(1,scaleDenom||100); /* 25 cm in paper mm */
var runMin=1200/Math.max(1,scaleDenom||100); /* 1.2 m run, paper mm */
var out=pts.map(function(p){return{x:p.x,y:p.y};});
function centre(){var b=bbox(out);return{x:b.cx,y:b.cy};}
function outward(axis,value,ref){
var c=centre();
return Math.abs(value-c[axis])>Math.abs(ref-c[axis])+0.01&&
(value-c[axis])*(ref-c[axis])>0;
}
for(var iter=0;iter<40&&out.length>=4;iter++){
var changed=false,n=out.length;
for(var i=0;i<n&&!changed;i++){
var a=out[(i+n-1)%n],b=out[i],c=out[(i+1)%n],d=out[(i+2)%n];
var horiz=Math.abs(b.y-c.y)<0.6&&Math.abs(b.x-c.x)>runMin;
var vert=Math.abs(b.x-c.x)<0.6&&Math.abs(b.y-c.y)>runMin;
if(horiz||vert){
var axis=horiz?'y':'x',other=horiz?'x':'y';
var offA=Math.abs(a[axis]-b[axis]),offD=Math.abs(d[axis]-c[axis]);
var riserA=Math.abs(a[other]-b[other])<0.6&&offA>0.01&&offA<=t;
var riserD=Math.abs(d[other]-c[other])<0.6&&offD>0.01&&offD<=t;
if(riserA&&riserD&&Math.abs(a[axis]-d[axis])<0.6&&
outward(axis,b[axis],a[axis])){
/* plateau between two aligned wall runs: drop both step points */
var keep=[];
for(var k=0;k<n;k++)if(k!==i&&k!==(i+1)%n)keep.push(out[k]);
out=keep;changed=true;break;
}
/* corner plateau: snap only when the protruding run is longer than
the wall run it steps up from (else it is the edge of a notch) */
var prev=out[(i+n-2)%n],next=out[(i+3)%n];
var runLen=Math.abs(b[other]-c[other]);
var runA=Math.abs(prev[axis]-a[axis])<0.6?Math.abs(a[other]-prev[other]):0;
var runD=Math.abs(next[axis]-d[axis])<0.6?Math.abs(d[other]-next[other]):0;
if(riserA&&Math.abs(d[other]-c[other])<0.6&&offD>runMin&&runLen>runA&&
outward(axis,b[axis],a[axis])){
b[axis]=a[axis];c[axis]=a[axis];changed=true;break;
}
if(riserD&&Math.abs(a[other]-b[other])<0.6&&offA>runMin&&runLen>runD&&
outward(axis,b[axis],d[axis])){
b[axis]=d[axis];c[axis]=d[axis];changed=true;break;
}
}
/* single point spiking out of a straight wall run */
var p=out[(i+n-1)%n],q=out[i],r=out[(i+1)%n];
if(Math.abs(p.y-r.y)<0.6&&Math.abs(p.x-r.x)>runMin){
var dy=q.y-p.y;
if(Math.abs(dy)>0.01&&Math.abs(dy)<=t&&outward('y',q.y,p.y)){
out.splice(i,1);changed=true;break;
}
}
if(Math.abs(p.x-r.x)<0.6&&Math.abs(p.y-r.y)>runMin){
var dx=q.x-p.x;
if(Math.abs(dx)>0.01&&Math.abs(dx)<=t&&outward('x',q.x,p.x)){
out.splice(i,1);changed=true;break;
}
}
}
if(!changed)break;
out=cleanPoly(out);
}
return out;
}
function clipHalf(pts,axis,value,keepBelow,raw){
var out=[];
function inside(p){return keepBelow?p[axis]<=value:p[axis]>=value;}
for(var i=0;i<pts.length;i++){var a=pts[i],b=pts[(i+1)%pts.length];
if(inside(a))out.push(a);
if(inside(a)!==inside(b)){var t=(value-a[axis])/(b[axis]-a[axis]);
out.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});}}
return raw?out:cleanPoly(out);
}
function xmlEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function guid(){function h(n){var s='';for(var i=0;i<n;i++)s+='0123456789ABCDEF'[Math.floor(Math.random()*16)];return s;}
return '{'+h(8)+'-'+h(4)+'-4'+h(3)+'-'+h(4)+'-'+h(12)+'}';}
/* Affine map raw -> paper: x' = a*x + c*y + e, y' = b*x + d*y + f.
DWF resource transforms can carry an origin offset, a Y flip or a
rotation, not just a uniform scale — ignoring those parts is what
throws a Dimension far away from its plan on some files. */
function affineOf(t){
if(!t)return{a:1,b:0,c:0,d:1,e:0,f:0};
return{a:t.a!==undefined?t.a:(t.scaleX||1),b:t.b||0,c:t.c||0,
d:t.d!==undefined?t.d:(t.scaleY||t.scaleX||1),
e:t.e!==undefined?t.e:(t.offX||0),f:t.f!==undefined?t.f:(t.offY||0)};
}
function affineScale(m,k){return{a:m.a*k,b:m.b*k,c:m.c*k,d:m.d*k,e:m.e*k,f:m.f*k};}
function affineApply(m,x,y){return{x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f};}
function affineInvert(m){
var det=m.a*m.d-m.b*m.c;
if(!det||!isFinite(det))return null;
return{a:m.d/det,b:-m.b/det,c:-m.c/det,d:m.a/det,
e:(m.c*m.f-m.d*m.e)/det,f:(m.b*m.e-m.a*m.f)/det};
}
/* Parse a descriptor transform in any of the forms DWF writers use.
The proven Design Review form is a 16-value row-vector matrix:
scale at [0]/[5], translation at [12]/[13]. Other writers emit the
same matrix transposed (translation at [3]/[7]), a 3x3 matrix, or
a 6-value affine. Reading only [12]/[13] silently drops the origin
offset of a transposed file — the drawing then sits on its sheet
in Design Review while every detected boundary is shifted by that
offset, which is exactly a yellow rectangle floating above its
plan. The translation's location tells the two 16-value forms
apart (and swaps b/c with it); with no translation either form
reads the same for the scale/flip files seen in practice. */
function affineFromNums(nums){
if(!nums||!nums.length||nums.some(function(v){return !isFinite(v);}))
return null;
function n(i){return i<nums.length?nums[i]:0;}
if(nums.length>=16){
var lastRow=(n(12)!==0||n(13)!==0),
lastCol=(n(3)!==0||n(7)!==0);
if(lastCol&&!lastRow)
return{a:n(0),b:n(4),c:n(1),d:n(5),e:n(3),f:n(7)};
return{a:n(0),b:n(1),c:n(4),d:n(5),
e:lastRow?n(12):n(3),f:lastRow?n(13):n(7)};
}
if(nums.length>=9) /* 3x3 row-vector: ((a b 0)(c d 0)(e f 1)) */
return{a:n(0),b:n(1),c:n(3),d:n(4),e:n(6),f:n(7)};
if(nums.length>=6) /* 6-value affine: a b c d e f */
return{a:n(0),b:n(1),c:n(2),d:n(3),e:n(4),f:n(5)};
if(nums.length>=2)return{a:n(0),b:0,c:0,d:n(1),e:0,f:0};
return{a:n(0),b:0,c:0,d:n(0),e:0,f:0};
}
function unitFactorMm(unit){
unit=String(unit||'mm').toLowerCase().trim();
if(/^in/.test(unit)||unit==='"'||unit==='inch'||unit==='inches')return 25.4;
if(/^ft|^foot|^feet/.test(unit))return 304.8;
if(/^cm/.test(unit))return 10;
if(/^mm/.test(unit))return 1;
if(/^m/.test(unit))return 1000;
return 1; /* mm */
}
/* ---- bilingual (English + Arabic) drawing text ----
Arabic titles reach a DWF in several forms: proper logical-order
Unicode, visual order (the whole string reversed, as SHX fonts and
older plotters store it), Arabic presentation forms, Windows-1256
bytes, \U+XXXX escapes, and Arabic-Indic digits. Every keyword
check therefore runs against normalised variants of the text:
logical, character-reversed (visual order) and word-reversed
(separate word records joined right-to-left). Normalisation folds
presentation forms (NFKC), hamza/taa-marbuta/alef-maqsura variants,
tatweel and vowel marks, so one keyword list covers all spellings:
مسقط الدور الأرضي / الأول / الثاني / السرداب, مخطط حساب المساحات,
جلسة, حديقة, مسبح, مصعد, مجلس, صالة, غرفة نوم, مطبخ, حمام ... */
function normalizeDrawText(s){
s=String(s==null?'':s);
s=s.replace(/\\U\+([0-9A-Fa-f]{4,6})/g,function(m,h){
return String.fromCodePoint(parseInt(h,16));});
s=s.replace(/\\[A-Za-z][^;]*;/g,' ').replace(/%%[A-Za-z]/g,' ');
try{s=s.normalize('NFKC');}catch(e){}
s=s.replace(/[ً-ٰٟـ]/g,'');
s=s.replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')
.replace(/ؤ/g,'و').replace(/ئ/g,'ي');
s=s.replace(/[٠-٩]/g,function(d){return String(d.charCodeAt(0)-0x660);});
s=s.replace(/[۰-۹]/g,function(d){return String(d.charCodeAt(0)-0x6F0);});
return s.replace(/\s+/g,' ').trim().toUpperCase();
}
function textVariants(s){
var raw=String(s==null?'':s);
var logical=normalizeDrawText(raw);
var reversed=normalizeDrawText(
Array.from(raw).reverse().join(''));
var words=logical.split(' ').filter(Boolean);
var wordRev=words.slice().reverse().join(' ');
var out=[logical];
if(reversed&&reversed!==logical)out.push(reversed);
if(wordRev&&out.indexOf(wordRev)<0)out.push(wordRev);
return out;
}
function textMatches(s,re){
var vs=textVariants(s);
for(var i=0;i<vs.length;i++)if(re.test(vs[i]))return true;
return false;
}
var RE_EXTERNAL_SITTING=/\b(?:EXTERNAL|OUTDOOR|OUTSIDE|OPEN[- ]AIR)\s+SITTING\b|\bSITTING\b.{0,16}\b(?:EXTERNAL|OUTDOOR|OUTSIDE)\b|(?:الجلسه|جلسه|جلوس)\s+(?:الخارجيه|خارجيه|الخارجي|خارجي)|(?:الخارجيه|خارجيه)\s+(?:الجلسه|جلسه)/;
var RE_POOL=/SWIMMING POOL|\bPOOL\b|مسبح|سباحه/;
var RE_GARDEN=/\bGARDEN\b|حديقه/;
var RE_LEWAN=/^\s*(?:LEW[AA]N|LIW[AA]N|LIWAAN|LEWAAN|ليوان|الليوان)\s*$/;
var RE_TERRACE=/\b(TERRACE|BALCONY|COURTYARD|OPEN TO SKY)\b|تراس|شرفه|بلكونه|حوش|فناء|مكشوف/;
var RE_OPEN_ROOF=/^\s*(?:ROOF|ROOF TERRACE|UNENCLOSED ROOF|OPEN ROOF|سطح|السطح|سطح مكشوف)\s*$/;
var RE_VOID=/\b(OPEN TO (BELOW|LOWER)|DOUBLE[- ]HEIGHT VOID|STAIR VOID|FLOOR VOID)\b|مفتوح (علي|على) (الدور|الطابق) (الاسفل|السفلي)|فراغ (فوق|السلم|الدرج)|فراغ ارتفاع مزدوج/;
var RE_LIFT=/\b(LIFT|ELEVATOR)\b|مصعد/;
var RE_STAIR=/\b(STAIR|STAIRS|UP)\b|درج|سلم/;
var RE_WC=/\b(W\.?C\.?|BATH|TOILET)\b|حمام|مرحاض|دوره مياه/;
var RE_ROOM=/(LIVING|BED|KITCHEN|BATH|LIFT|HALL|ROOM|MAJLIS|SITTING|DINING|OFFICE|STORE|UTILITY|مجلس|صاله|غرفه|نوم|مطبخ|حمام|مصعد|مدخل|معيشه|طعام|موزع|درج|سلم|جلسه|مخزن|غسيل|مكتب|استقبال|ضيوف|ملابس|خادمه|سائق|مرحاض)/;
var RE_LIVING=/(LIVING|BED|HALL|KITCHEN|مجلس|صاله|معيشه|نوم|مطبخ)/;
function isExternalSittingText(s){return textMatches(s,RE_EXTERNAL_SITTING); }
function isPoolText(s){return textMatches(s,RE_POOL);}
function isGardenPoolText(s){
return textMatches(s,RE_POOL)||textMatches(s,RE_GARDEN);}
function isOutdoorText(s){
return isCanopyText(s)||isExternalSittingText(s)||isGardenPoolText(s)||textMatches(s,RE_TERRACE)||textMatches(s,RE_OPEN_ROOF);
}
function isLiftText(s){return textMatches(s,RE_LIFT);}
function isRoomText(s){return !isOutdoorText(s)&&textMatches(s,RE_ROOM);}
/* Older AutoCAD Arabic SHX fonts store Arabic glyphs using keyboard
assignments in a Latin-looking record. Treat only known CAD heading
stems as this encoding, never try to translate arbitrary Latin text. */
function legacyAreaTitle(raw){
var s=String(raw==null?'':raw).trim();
if(!/^lshp[mi]\s+gg\],v\s+/i.test(s))return null;
var k=s.replace(/^lshp[mi]\s+gg\],v\s+/i,'').trim().toUpperCase();
var byWord={'HBVQD':'GROUND','HB,G':'FIRST','HGEHKD':'SECOND','HGEHGE':'THIRD',
'HGVHFU':'FOURTH','HGOHLS':'FIFTH','HGS],HF':'BASEMENT','HGSV]HF':'BASEMENT'};
return byWord[k]||null;
}
/* Floor key from one title text (English or Arabic), or null.
Returns {key,isArea,plan}. Elevations/sections/site plans and
room labels that merely mention a floor are rejected. */
function floorKeyFromText(rawText){
// Legacy SHX Arabic plan captions use keyboard glyph codes. Match a
// whole heading only; a room label is never treated as a floor title.
var archLegacy=/^lsr'\s+HtrD\s+gg\],V\s+([A-Za-z,]+)\s*$/i.exec(String(rawText||'').trim());
if(archLegacy){
var ak={HBVQD:'GROUND','HB,G':'FIRST',HGEHKD:'SECOND',HGEHGE:'THIRD'}[archLegacy[1].toUpperCase()];
if(ak)return {key:ak,isArea:false,plan:true,legacyArch:true};
}
var legacy=legacyAreaTitle(rawText);
if(legacy)return{key:legacy,isArea:true,plan:true,calcSchedule:true};
var ORDINAL={'1ST':'FIRST','2ND':'SECOND','3RD':'THIRD','4TH':'FOURTH',
'5TH':'FIFTH','6TH':'SIXTH','7TH':'SEVENTH','8TH':'EIGHTH',
'9TH':'NINTH','10TH':'TENTH'};
var LEVELS=['BASEMENT','GROUND','FIRST','SECOND','THIRD','FOURTH',
'FIFTH','SIXTH','SEVENTH','EIGHTH','NINTH','TENTH'];
var AR_ORDINAL=[
['BASEMENT',/(السرداب|سرداب|البدروم|بدروم|القبو|قبو|تحت الارضي|الدور السفلي|طابق سفلي)/],
['GROUND',/(الارضي|ارضي)/],
['FIRST',/(الاول|اول)/],
['SECOND',/(الثاني|ثاني)/],
['THIRD',/(الثالث|ثالث)/],
['FOURTH',/(الرابع|رابع)/],
['FIFTH',/(الخامس|خامس)/],
['SIXTH',/(السادس|سادس)/],
['SEVENTH',/(السابع|سابع)/],
['EIGHTH',/(الثامن|ثامن)/],
['NINTH',/(التاسع|تاسع)/],
['TENTH',/(العاشر|عاشر)/]];
var vs=textVariants(rawText);
for(var vi=0;vi<vs.length;vi++){
var s=vs[vi].replace(/\bSEC0ND(?=\s+(?:FLOOR|FLR?\.?))/g,'SECOND'),m,key=null;
if(/ELEVATION|SECTION|واجهه|قطاع|مقطع|منظور|تفصيله|جدول/.test(s))continue;
// A standalone “floor area” heading often names the calculation drawing
// in Arabic, without the word “plan”. Do not confuse it with a room label.
var arAreaTitle=/(?:^|\s)(?:مساحه|مساحه التكييف)\s+(?:(?:ل?لدور|الدور|دور|ل?لطابق|الطابق|طابق)\s*|(?:ال)?(?:سرداب|بدروم|قبو|ارضي|اول|ثاني|ثالث|رابع|خامس)(?:\s|$))/.test(s)||
/(?:الدور|دور|الطابق|طابق)\s+[^\s]+\s+مساحه(?:\s|$)/.test(s);
var isArea=arAreaTitle||/\bAREA\b|CALCULATION|مساحات|حساب(?:ات)?\s+المساح|مساحه التكييف|تكييف/.test(s);
var plan=arAreaTitle||/\b(PLAN|CALCULATION)\b|مسقط|مخطط|حساب/.test(s);
/* English */
m=s.match(/\b(BASEMENT|GROUND|FIRST|SECOND|THIRD|FOURTH|FIFTH|SIXTH|SEVENTH|EIGHTH|NINTH|TENTH)\b[^A-Z0-9]*(?:FL\.?|FLR\.?|FLOOR)?\s*(?:AREA\s*(?:PLAN|CALCULATION)?|PLAN)\b/);
if(m)key=m[1];
if(!key&&(m=s.match(/\bLOWER GROUND\b[^A-Z0-9]*(?:FL\.?|FLOOR)?\s*(?:AREA\s*)?PLAN\b/)))
key='BASEMENT';
if(!key&&(m=s.match(/\bUPPER GROUND\b[^A-Z0-9]*(?:FL\.?|FLOOR)?\s*(?:AREA\s*)?PLAN\b/)))
key='GROUND';
var titleLike=s.length<=40&&s.indexOf(',')<0;
if(!key&&titleLike&&(m=s.match(/^[^A-Z0-9]{0,3}(BASEMENT|GROUND|FIRST|SECOND|THIRD|FOURTH|FIFTH|SIXTH|SEVENTH|EIGHTH|NINTH|TENTH)\s+(?:FL\.?|FLR\.?|FLOOR)\b/)))
key=m[1];
if(!key&&titleLike&&(m=s.match(/^[^A-Z0-9]{0,3}(1ST|2ND|3RD|4TH|5TH|6TH|7TH|8TH|9TH|10TH)\s+(?:FL\.?|FLR\.?|FLOOR)\b/)))
key=ORDINAL[m[1]];
if(!key&&titleLike&&(m=s.match(/^[^A-Z0-9]{0,3}(GF|FF|SF|TF)\s*(?:AREA\s*)?PLAN\b/)))
key={GF:'GROUND',FF:'FIRST',SF:'SECOND',TF:'THIRD'}[m[1]];
if(!key&&titleLike&&(m=s.match(/^[^A-Z0-9]{0,3}(?:LEVEL|LVL|L)\s*-?\s*(BASEMENT|GROUND|0?[0-9])\b[^A-Z0-9]*(?:AREA\s*)?(?:PLAN|FLOOR|FL\.?)\b/))){
var lv=m[1];
key=lv==='BASEMENT'?'BASEMENT':lv==='GROUND'?'GROUND':
LEVELS[parseInt(lv,10)]||null;
}
if(!key&&/^ROOF\s+(?:FLOOR\s+)?(?:AREA\s+)?PLAN(?:\s+1\s*[/:]\s*\d+(?:\.\d+)?)?$/.test(s))key='ROOF';
if(!key&&titleLike&&/^(BASEMENT|B1|B2)\b/.test(s)&&plan)key='BASEMENT';
/* Arabic: مسقط/مخطط + ordinal, or a title starting with
الدور/الطابق/السرداب/الأرضي ... (room labels mentioning a
floor mid-sentence do not count) */
if(!key){
var hasPlanWord=/(مسقط|مخطط)/.test(s);
var startsTitle=/^[^؀-ۿA-Z0-9]{0,3}(مسقط|مخطط|الدور|دور|الطابق|طابق|السرداب|سرداب|البدروم|القبو|الارضي|الاول|الثاني|الثالث|الرابع|الخامس)/.test(s);
var sitePlan=/(موقع عام|المسقط العام|مسقط الموقع|مخطط الموقع)/.test(s)&&
!/(الدور|طابق|ارضي|سرداب)/.test(s);
if(!sitePlan&&(arAreaTitle||hasPlanWord||startsTitle||
(s.length<=22&&!RE_ROOM.test(s)))){
for(var ai=0;ai<AR_ORDINAL.length;ai++){
if(AR_ORDINAL[ai][1].test(s)){key=AR_ORDINAL[ai][0];break;}
}
if(!key&&(m=s.match(/(?:الدور|دور|الطابق|طابق)\s*[-]?\s*([0-9]{1,2})\b/))){
var n=parseInt(m[1],10);
key=n===0?'GROUND':LEVELS[n+1]||null;
}
}
}
if(key)return{key:key,isArea:isArea,plan:plan};
}
return null;
}
/* Sanity guard for a detected/traced boundary. Returns a list of
reasons the polygon must not be exported as-is (empty = plausible):
outside its plan region, implausible real size/area at the drawing
scale, self-crossing, or a diagonal spike instead of a floor shape. */
/* ---- what a floor ring is allowed to be ----
Three shapes have to be refused even when the contour walk returns them
cleanly: the sheet's plot frame, a ring that fills the label region edge
to edge, and a ring stitched out of hatch linework. */
function segAngleBucket(s){
var dx=s[2]-s[0],dy=s[3]-s[1],a=Math.atan2(dy,dx)*180/Math.PI;
if(a<0)a+=180;
return Math.round(a/3)*3%180;
}
/* Segments inside the floor region, without the plot frame and without
the dominant diagonal hatch family. Orthogonal wall linework is kept
whatever the hatch does; a diagonal family that owns a big share of the
region is drawing fill, not walls. */
function wallSegsIn(doc,r,u,minLen){
var segs=[],i,s,minL=(minLen||1.2)*u;
for(i=0;i<doc.segs.length;i++){
s=doc.segs[i];
if(Math.max(s[0],s[2])<r.x0||Math.min(s[0],s[2])>r.x1||
Math.max(s[1],s[3])<r.y0||Math.min(s[1],s[3])>r.y1)continue;
if(Math.hypot(s[2]-s[0],s[3]-s[1])<minL)continue;
segs.push(s);
}
var frames=[];
(doc.polys||[]).forEach(function(poly){
if(!poly||poly.closed===false||!poly.pts||poly.pts.length!==4)return;
var b=bbox(poly.pts),A=polyArea(poly.pts);
if(!(b.w>0&&b.h>0))return;
if(A/(b.w*b.h)<0.9)return;
if(b.x0>r.x0+3*u||b.y0>r.y0+3*u||b.x1<r.x1-3*u||b.y1<r.y1-3*u)return;
frames.push(b);
});
if(frames.length){
segs=segs.filter(function(sg){
return !frames.some(function(b){
var onX=(Math.abs(sg[0]-b.x0)<0.8*u&&Math.abs(sg[2]-b.x0)<0.8*u)||
(Math.abs(sg[0]-b.x1)<0.8*u&&Math.abs(sg[2]-b.x1)<0.8*u);
var onY=(Math.abs(sg[1]-b.y0)<0.8*u&&Math.abs(sg[3]-b.y0)<0.8*u)||
(Math.abs(sg[1]-b.y1)<0.8*u&&Math.abs(sg[3]-b.y1)<0.8*u);
return onX||onY;});
});
}
var buckets={},total=segs.length;
segs.forEach(function(sg){var k=segAngleBucket(sg);buckets[k]=(buckets[k]||0)+1;});
var hatch={};
Object.keys(buckets).forEach(function(k){
var a=parseInt(k,10);
var orthogonal=Math.min(a,Math.abs(90-a),Math.abs(180-a))<=3;
if(orthogonal)return;
if(total>=40&&buckets[k]/total>0.10)hatch[k]=1;
});
if(Object.keys(hatch).length)
segs=segs.filter(function(sg){return !hatch[segAngleBucket(sg)];});
return segs;
}
function distToRing(p,pts){
var m=1e9,i,a,b,dx,dy,L2,t,q,d;
for(i=0;i<pts.length;i++){
a=pts[i];b=pts[(i+1)%pts.length];
dx=b.x-a.x;dy=b.y-a.y;L2=dx*dx+dy*dy;
t=L2<1e-12?0:((p.x-a.x)*dx+(p.y-a.y)*dy)/L2;
t=t<0?0:(t>1?1:t);
q={x:a.x+t*dx,y:a.y+t*dy};
d=Math.hypot(p.x-q.x,p.y-q.y);
if(d<m)m=d;
}
return m;
}
/* How many wall segments run off this outline into the floor. The sheet's
plot frame and a site boundary are clean rectangles with nothing attached,
so they can never pass this; a real outer wall carries partitions. */
function wallAttachments(segs,pts,u){
var n=0,tol=1.5*u,i,s,d0,d1;
for(i=0;i<segs.length;i++){
s=segs[i];
d0=distToRing({x:s[0],y:s[1]},pts);
d1=distToRing({x:s[2],y:s[3]},pts);
if(d0<tol&&d1<tol)continue;
if(d0<tol&&d1>5*u&&pointInPoly({x:s[2],y:s[3]},pts)){n++;continue;}
if(d1<tol&&d0>5*u&&pointInPoly({x:s[0],y:s[1]},pts)){n++;}
}
return n;
}
/* A floor whose outer wall is interrupted by a door has no closed loop.
Bridge only matching wall ends, never the sheet, and keep the loop that
holds the most rooms. */
function bridgedFloorRing(doc,label,r,u,denom){
var wall=wallSegsIn(doc,r,u);
var all=[],i,s;
for(i=0;i<doc.segs.length;i++){
s=doc.segs[i];
if(Math.max(s[0],s[2])<r.x0||Math.min(s[0],s[2])>r.x1||
Math.max(s[1],s[3])<r.y0||Math.min(s[1],s[3])>r.y1)continue;
all.push(s);
}
var fine=wallSegsIn(doc,r,u,0.6);
var tries=[{segs:wall,gap:12*u,why:'walls, 1.2 m'},
{segs:wall,gap:20*u,why:'walls, 2.0 m'},
{segs:fine,gap:20*u,why:'walls incl. short segments, 2.0 m'},
{segs:wall,gap:35*u,why:'walls, 3.5 m'}];
var notes=[];
for(var t=0;t<tries.length;t++){
var segs=tries[t].segs;
if(!segs||segs.length<8){notes.push(tries[t].why+': '+((segs&&segs.length)||0)+' segments');continue;}
var loops=bridgedContours(segs,u,tries[t].gap);
if(!loops.length){notes.push(tries[t].why+': no closed loop');continue;}
var k=denom*denom/1e6,best=null,rejected=null;
loops.forEach(function(lp){
var m2=polyArea(lp.pts)*k;
if(m2<20||m2>6000){rejected=rejected||'area '+m2.toFixed(0)+' m2 out of range';return;}
var bad=boundaryProblems(lp.pts,r,denom);
if(bad.length){rejected=rejected||bad[0];return;}
var rooms=doc.texts.filter(function(tx){
return tx.x>=r.x0&&tx.x<=r.x1&&tx.y>=r.y0&&tx.y<=r.y1&&
pointInPoly(tx,lp.pts)&&isRoomText(tx.text);}).length;
if(!rooms&&!label.isArea){rejected=rejected||'no room labels inside';return;}
if(wallAttachments(segs,lp.pts,u)<2){rejected=rejected||'no walls meet the outline';return;}
var score=rooms*100+Math.min(m2,500)*0.16;
if(!best||score>best.score)best={score:score,pts:lp.pts};
});
if(best)return {pts:best.pts,source:'outer walls traced across openings'};
notes.push(tries[t].why+': '+loops.length+' loops, '+rejected);
}
return {reason:notes.join(' | ')};
}

function boundaryProblems(pts,region,scaleDenom){
var problems=[],denom=scaleDenom||100,u=100/denom;
if(!pts||pts.length<4)return['boundary has fewer than 4 points'];
for(var i=0;i<pts.length;i++)
if(!isFinite(pts[i].x)||!isFinite(pts[i].y))
return['boundary has a non-finite point'];
var bb=bbox(pts),area=polyArea(pts),m2=area*denom*denom/1e6;
if(region){
var tol=25*u;
if(bb.x0<region.x0-tol||bb.x1>region.x1+tol||
bb.y0<region.y0-tol||bb.y1>region.y1+tol)
problems.push('boundary lies outside its floor plan');
}
if(m2<15||m2>2000)
problems.push('area '+m2.toFixed(1)+' m² is implausible at scale 1:'+denom);
var wM=bb.w*denom/1000,hM=bb.h*denom/1000;
if(wM<4||hM<4||wM>90||hM>90)
problems.push('plan size '+wM.toFixed(1)+'×'+hM.toFixed(1)+
' m is implausible at scale 1:'+denom);
if(bb.w>0&&bb.h>0&&area/(bb.w*bb.h)<0.22)
problems.push('boundary is a thin/spiked shape, not a floor outline');
/* the sheet's plot frame is a perfect rectangle sitting on the edge of
the label region; a building is not. Never export it as the floor. */
if(region&&area/(Math.max(1,bb.w*bb.h))>0.965&&
bb.x0<=region.x0+2*u&&bb.y0<=region.y0+2*u&&
bb.x1>=region.x1-2*u&&bb.y1>=region.y1-2*u)
problems.push('the outline is the sheet frame, not the building');
var diag=Math.hypot(bb.w,bb.h),perim=0;
for(i=0;i<pts.length;i++){
var p=pts[i],q=pts[(i+1)%pts.length],L=dist(p,q);perim+=L;
if(L>0.94*diag&&area/(bb.w*bb.h)<0.45)
problems.push('boundary has a diagonal spike across the plan');
var prev=pts[(i+pts.length-1)%pts.length];
var v1={x:p.x-prev.x,y:p.y-prev.y},v2={x:q.x-p.x,y:q.y-p.y};
var l1=Math.hypot(v1.x,v1.y),l2=Math.hypot(v2.x,v2.y);
if(l1>18*u&&l2>18*u){
var cos=(v1.x*v2.x+v1.y*v2.y)/(l1*l2);
if(cos<-0.985)problems.push('boundary spikes out to a single point');
}
}
function cross(o,a,b){return(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x);}
/* a floor outline never visits the same point twice; a repeated vertex
pinches the ring into two lobes that fill as a bow-tie */
var pinched=false;
for(i=0;i<pts.length&&!pinched;i++)
for(var k=i+1;k<pts.length;k++)
if(Math.hypot(pts[i].x-pts[k].x,pts[i].y-pts[k].y)<0.05*u){pinched=true;break;}
if(pinched)problems.push('boundary crosses itself');
var crossed=false;
for(i=0;i<pts.length&&!crossed;i++){
var a1=pts[i],a2=pts[(i+1)%pts.length];
for(var j=i+2;j<pts.length;j++){
if(i===0&&j===pts.length-1)continue;
var b1=pts[j],b2=pts[(j+1)%pts.length];
var d1=cross(b1,b2,a1),d2=cross(b1,b2,a2),
d3=cross(a1,a2,b1),d4=cross(a1,a2,b2);
if(((d1>0)!==(d2>0))&&((d3>0)!==(d4>0))&&
Math.abs(d1)>1e-9&&Math.abs(d2)>1e-9&&
Math.abs(d3)>1e-9&&Math.abs(d4)>1e-9){crossed=true;break;}
}
}
if(crossed)problems.push('boundary crosses itself');
if(!crossed&&pts.length<=400){
function segDist(a,b,c,d){
function ptSeg(p,q,r){
var dx=r.x-q.x,dy=r.y-q.y,L2=dx*dx+dy*dy;
if(L2<1e-12)return Math.hypot(p.x-q.x,p.y-q.y);
var t=((p.x-q.x)*dx+(p.y-q.y)*dy)/L2;
t=t<0?0:(t>1?1:t);
return Math.hypot(p.x-(q.x+t*dx),p.y-(q.y+t*dy));
}
return Math.min(ptSeg(a,c,d),ptSeg(b,c,d),ptSeg(c,a,b),ptSeg(d,a,b));
}
for(i=0;i<pts.length&&!crossed;i++){
var a1=pts[i],a2=pts[(i+1)%pts.length];
for(var j=i+2;j<pts.length;j++){
if(i===0&&j===pts.length-1)continue;
if(segDist(a1,a2,pts[j],pts[(j+1)%pts.length])<0.02*u){crossed=true;break;}
}
}
if(crossed)problems.push('boundary crosses itself');
}
return problems.filter(function(v,idx){return problems.indexOf(v)===idx;});
}

/* ---- ZIP ---- */
var CRC_TABLE=null;
function crc32(bytes){
if(!CRC_TABLE){CRC_TABLE=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);CRC_TABLE[n]=c>>>0;}}
var crc=0xFFFFFFFF;
for(var i=0;i<bytes.length;i++)crc=CRC_TABLE[(crc^bytes[i])&0xFF]^(crc>>>8);
return (crc^0xFFFFFFFF)>>>0;
}
async function inflateRaw(bytes){
if(typeof DecompressionStream==='undefined')throw new Error('This browser cannot unzip DWF files. Please use a recent Chrome or Edge.');
var ds=new DecompressionStream('deflate-raw');
var stream=new Blob([bytes]).stream().pipeThrough(ds);
return new Uint8Array(await new Response(stream).arrayBuffer());
}
async function unzip(bytes){
var dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
var eocd=-1;
for(var i=bytes.length-22;i>=Math.max(0,bytes.length-66000);i--){
if(dv.getUint32(i,true)===0x06054b50){eocd=i;break;}}
if(eocd<0)throw new Error('Not a DWF package (no ZIP directory found).');
var count=dv.getUint16(eocd+10,true), cdOff=dv.getUint32(eocd+16,true);
var cdSize=dv.getUint32(eocd+12,true), cdEnd=eocd;
function u64(p){
return dv.getUint32(p,true)+dv.getUint32(p+4,true)*4294967296;
}
/* ZIP64 end-of-directory, when the plain fields overflow */
if((count===0xFFFF||cdOff===0xFFFFFFFF||cdSize===0xFFFFFFFF)&&
eocd>=20&&dv.getUint32(eocd-20,true)===0x07064b50){
var eocd64=u64(eocd-20+8);
if(eocd64+56<=bytes.length&&
dv.getUint32(eocd64,true)===0x06064b50){
count=u64(eocd64+32);cdSize=u64(eocd64+40);cdOff=u64(eocd64+48);
cdEnd=eocd64;
}
}
/* DWF writers may count the 12-byte signature in ZIP offsets */
var shift=cdEnd-(cdOff+cdSize);
var entries=[], pos=cdOff+shift;
for(var n=0;n<count;n++){
if(pos+46>bytes.length||dv.getUint32(pos,true)!==0x02014b50)break;
var method=dv.getUint16(pos+10,true);
var compSize=dv.getUint32(pos+20,true);
var size=dv.getUint32(pos+24,true);
var nameLen=dv.getUint16(pos+28,true), extraLen=dv.getUint16(pos+30,true), commentLen=dv.getUint16(pos+32,true);
var localOff=dv.getUint32(pos+42,true);
/* ZIP64 extra field carries the values that overflowed 32 bits */
var xp=pos+46+nameLen,xEnd=xp+extraLen;
while(xp+4<=xEnd){
var xId=dv.getUint16(xp,true),xLen=dv.getUint16(xp+2,true),xv=xp+4;
if(xId===0x0001){
if(size===0xFFFFFFFF){size=u64(xv);xv+=8;}
if(compSize===0xFFFFFFFF){compSize=u64(xv);xv+=8;}
if(localOff===0xFFFFFFFF){localOff=u64(xv);xv+=8;}
}
xp+=4+xLen;
}
var name=new TextDecoder('utf-8').decode(bytes.subarray(pos+46,pos+46+nameLen));
entries.push({name:name,method:method,compSize:compSize,size:size,
crc:dv.getUint32(pos+16,true),
localOff:localOff+shift,data:null,rawComp:null});
pos+=46+nameLen+extraLen+commentLen;
}
for(var e=0;e<entries.length;e++){var en=entries[e];
try{
var lo=en.localOff;
if(lo+30>bytes.length||dv.getUint32(lo,true)!==0x04034b50)
throw new Error('corrupt entry');
var ln=dv.getUint16(lo+26,true), le=dv.getUint16(lo+28,true);
var start=lo+30+ln+le;
var comp=bytes.subarray(start,start+en.compSize);
en.rawComp=new Uint8Array(comp);
if(en.method===0)en.data=new Uint8Array(comp);
else if(en.method===8)en.data=await inflateRaw(comp);
else en.data=null; /* unsupported compression: skip this entry */
}catch(err){en.data=null;}
}
return entries;
}
function zipStore(entries,baseOffset){
baseOffset=baseOffset||0;
var enc=new TextEncoder(), chunks=[], central=[], offset=0;
var now=new Date();
var dosTime=((now.getHours()&31)<<11)|((now.getMinutes()&63)<<5)|((Math.floor(now.getSeconds()/2))&31);
var dosDate=(((now.getFullYear()-1980)&127)<<9)|(((now.getMonth()+1)&15)<<5)|(now.getDate()&31);
entries.forEach(function(en){
var nameBytes=enc.encode(en.name),
crc=en.crc!==undefined?en.crc:crc32(en.data),
size=en.size!==undefined?en.size:en.data.length;
var stored=en.compData||en.data,
method=en.method!==undefined?en.method:(en.compData?8:0);
var lh=new DataView(new ArrayBuffer(30));
lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x800,true);
lh.setUint16(8,method,true);lh.setUint16(10,dosTime,true);lh.setUint16(12,dosDate,true);
lh.setUint32(14,crc,true);lh.setUint32(18,stored.length,true);lh.setUint32(22,size,true);
lh.setUint16(26,nameBytes.length,true);lh.setUint16(28,0,true);
chunks.push(new Uint8Array(lh.buffer),nameBytes,stored);
var ch=new DataView(new ArrayBuffer(46));
ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);
ch.setUint16(8,0x800,true);ch.setUint16(10,method,true);
ch.setUint16(12,dosTime,true);ch.setUint16(14,dosDate,true);
ch.setUint32(16,crc,true);ch.setUint32(20,stored.length,true);ch.setUint32(24,size,true);
ch.setUint16(28,nameBytes.length,true);ch.setUint32(42,offset+baseOffset,true);
central.push(new Uint8Array(ch.buffer),nameBytes);
offset+=30+nameBytes.length+stored.length;
});
var cdSize=central.reduce(function(s,c){return s+c.length;},0);
var eo=new DataView(new ArrayBuffer(22));
eo.setUint32(0,0x06054b50,true);eo.setUint16(8,entries.length,true);eo.setUint16(10,entries.length,true);
eo.setUint32(12,cdSize,true);eo.setUint32(16,offset+baseOffset,true);
var all=chunks.concat(central,[new Uint8Array(eo.buffer)]);
var total=all.reduce(function(s,c){return s+c.length;},0), out=new Uint8Array(total), p=0;
all.forEach(function(c){out.set(c,p);p+=c.length;});
return out;
}
/* Deflate entries like the original DWF package (stored entries would
inflate the file by half again). Falls back to stored if unavailable. */
async function zipPackage(entries,baseOffset){
if(typeof CompressionStream!=='undefined'){
for(var i=0;i<entries.length;i++){
var en=entries[i];
if(en.compData||en.method!==undefined||en.data.length<1024)continue;
try{
var cs=new CompressionStream('deflate-raw');
var stream=new Blob([en.data]).stream().pipeThrough(cs);
var comp=new Uint8Array(await new Response(stream).arrayBuffer());
if(comp.length<en.data.length)en.compData=comp;
}catch(e){/* keep stored */}
}
}
return zipStore(entries,baseOffset);
}

/* Decode a drawing text string's bytes. Arabic titles are plotted as
UTF-8, UTF-16, or Windows-1256 (Arabic ANSI) depending on the font
and plotter; a non-fatal UTF-8 decode would silently turn the
Windows-1256 form into replacement characters and lose the label. */
function decodeDrawBytes(raw){
if(!raw.length)return'';
var zeros=0;
for(var i=1;i<raw.length;i+=2)if(raw[i]===0)zeros++;
if(raw.length>=4&&zeros>raw.length/4){
try{return new TextDecoder('utf-16le').decode(raw);}catch(e){}
}
try{return new TextDecoder('utf-8',{fatal:true}).decode(raw);}
catch(e){}
try{return new TextDecoder('windows-1256').decode(raw);}
catch(e){return new TextDecoder('iso-8859-1').decode(raw);}
}

/* ---- W2D (WHIP) parser ----
Geometry subset used by AutoCAD DWF, plus recovery: a record this
parser does not know (e.g. opcode 0x17 in files plotted with other
entities/settings) must never abort the whole drawing. Candidate
record formats are tried and validated by trial-parsing the records
that follow; the format that leads to a long clean run is learned
for that opcode and reused. If no format fits, parsing resyncs at
the next plausible record. Only the unsupported record is skipped. */
function parseW2D(bytes,transform){
var segs=[],polys=[],texts=[],warnings=[];
var aff=affineOf(transform),affInv=affineInvert(aff);
var scaleX=Math.hypot(aff.a,aff.b),scaleY=Math.hypot(aff.c,aff.d),
offX=aff.e,offY=aff.f;
var plotInfo=null,modelUnits=null,learned={},unknownOps={},recovered=0,skippedBytes=0,
learnedCount=0,scanCount=0,learnedFont={};
var debugLog=transform.debug?[]:null, compressed=0, badCompression=false,
revision=600, prefixMatch=/^\(W2D V(\d+)\.(\d+)\)/.exec(new TextDecoder().decode(bytes.subarray(0,16)));
if(prefixMatch)revision=Number(prefixMatch[1])*100+Number(prefixMatch[2]);
var len=bytes.length;
var dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
function P(x,y){return affineApply(aff,x,y);}
function plausible(p){
return isFinite(p.x)&&isFinite(p.y)&&
p.x>=-10000&&p.x<=60000&&p.y>=-10000&&p.y<=60000;
}
function plausibleTrial(p){
return isFinite(p.x)&&isFinite(p.y)&&
p.x>=-2000&&p.x<=25000&&p.y>=-2000&&p.y<=25000;
}
function addSeg(a,b){
if(plausible(a)&&plausible(b)&&dist(a,b)>0.01)segs.push([a.x,a.y,b.x,b.y]);
}
function addPts(pts,closed,asPoly,visible,fill,color){
if(!visible||pts.length<2)return;
for(var i=0;i<pts.length-1;i++)addSeg(pts[i],pts[i+1]);
if(closed&&pts.length>2)addSeg(pts[pts.length-1],pts[0]);
if(asPoly&&pts.length>=3&&pts.every(plausible))
polys.push({pts:pts,fill:fill,color:color,
closed:!!closed||dist(pts[0],pts[pts.length-1])<=0.05});
}
/* low-level readers: return null instead of reading past the end */
function rdI16(p){return p+2<=len?dv.getInt16(p,true):null;}
function rdU16(p){return p+2<=len?dv.getUint16(p,true):null;}
function rdI32(p){return p+4<=len?dv.getInt32(p,true):null;}
function rdU32(p){return p+4<=len?dv.getUint32(p,true):null;}
function quotedAt(p){
if(bytes[p]!==0x27)return null;
var out=[],i=p+1;
while(i<len&&i-p<=20000){
var c=bytes[i];
if(c===0x5C&&bytes[i+1]===0x27){out.push(0x27);i+=2;continue;}
if(c===0x27){
if(bytes[i+1]===0x27){out.push(0x27);i+=2;continue;}
var raw=new Uint8Array(out);
return{text:decodeDrawBytes(raw),next:i+1};
}
out.push(c);i++;
}
return null;
}
function whipStringAt(p){
while(p<len&&(bytes[p]===32||bytes[p]===9||bytes[p]===13||bytes[p]===10))p++;
if(bytes[p]===0x7B){ /* { count, UTF-16LE chars, } */
var n=rdU32(p+1);
if(n===null||n>20000||p+5+n*2>len)return null;
var raw=bytes.subarray(p+5,p+5+n*2),next=p+5+n*2,text='';
if(bytes[next]!==0x7D)return null;
next++;
try{text=new TextDecoder('utf-16le').decode(raw);}
catch(e){text='';}
return{text:text,next:next};
}
if(bytes[p]===0x22){
var q=p+1,chars=[];
while(q<len&&bytes[q]!==0x22&&chars.length<20000){
if(q+4>len)return null;
var word=String.fromCharCode.apply(null,bytes.subarray(q,q+4));
if(!/^[\da-fA-F]{4}$/.test(word))return null;
chars.push(String.fromCharCode(parseInt(word,16)));q+=4;
}
return bytes[q]===0x22?{text:chars.join(''),next:q+1}:null;
}
if(bytes[p]===0x27)return quotedAt(p);
var q=p;
while(q<len&&bytes[q]>32&&bytes[q]!==40&&bytes[q]!==41&&q-p<20000)q++;
return q>p?{text:decodeDrawBytes(bytes.subarray(p,q)),next:q}:null;
}
function asciiBlockAt(p){
var depth=0,i=p;
while(i<len&&i-p<=262144){
var c=bytes[i];
/* high bytes are Arabic text (UTF-8 / Windows-1256) inside the
quoted strings of the block, not corruption */
if(c!==0x09&&c!==0x0A&&c!==0x0D&&c<0x20)return null;
if(c===0x27){var q=quotedAt(i);if(!q)return null;i=q.next;continue;}
if(c===0x7B){ /* UTF-16 string inside an ASCII block */
var n=rdU32(i+1);
if(n!==null&&n<=20000&&i+5+n*2<=len&&bytes[i+5+n*2]===0x7D){
i=i+5+n*2+1;continue;
}
}
if(c===0x28)depth++;
else if(c===0x29){depth--;i++;if(depth===0)break;continue;}
i++;
}
if(depth!==0||i-p<3)return null;
var text=decodeDrawBytes(bytes.subarray(p,i));
if(!/^\([A-Za-z][A-Za-z0-9_]*[\s)]/.test(text))return null;
return{text:text,next:i};
}
function lineAt(p){
var i=p;
while(i<len&&bytes[i]!==0x0A&&i-p<=20000){
var c=bytes[i];
if(c!==0x09&&c!==0x0D&&c<0x20)return null;
i++;
}
if(i>=len||bytes[i]!==0x0A)return null;
return{text:decodeDrawBytes(bytes.subarray(p,i)),next:i+1};
}
function asciiNumber(p){
while(p<len&&(bytes[p]===32||bytes[p]===9||bytes[p]===13||bytes[p]===10||bytes[p]===44))p++;
var start=p;
if(bytes[p]===45||bytes[p]===43)p++;
var digits=p;
while(p<len&&bytes[p]>=48&&bytes[p]<=57&&p-start<18)p++;
return p>digits?{v:Number(String.fromCharCode.apply(null,bytes.subarray(start,p))),next:p}:null;
}
function asciiPoints(p,n){
var pts=[];
for(var i=0;i<n;i++){
var x=asciiNumber(p),y=x&&asciiNumber(x.next);
if(!y)return null;
pts.push(P(x.v,y.v));p=y.next;
}
return{pts:pts,next:p};
}
function count8At(p){
if(p>=len)return null;
var c=bytes[p];
if(c===0){
var v=rdU16(p+1);
return v===null?null:{count:v+256,next:p+3};
}
return{count:c,next:p+1};
}
function relPts(p,cur0,count,bits,extraPerPt){
if(count<0||count>200000)return null;
var step=(bits===16?4:8)+(extraPerPt||0);
if(p+count*step>len)return null;
var pts=[],cur={x:cur0.x,y:cur0.y};
for(var i=0;i<count;i++){
var dx,dy;
if(bits===16){dx=dv.getInt16(p,true);dy=dv.getInt16(p+2,true);}
else{dx=dv.getInt32(p,true);dy=dv.getInt32(p+4,true);}
p+=step;cur={x:cur.x+dx,y:cur.y+dy};pts.push(P(cur.x,cur.y));
}
return{pts:pts,cur:cur,next:p};
}
function arcPts(cur0,dx,dy,r,a0,a1){
var cur={x:cur0.x+dx,y:cur0.y+dy},cen=P(cur.x,cur.y),
rr=Math.abs(r),pts=[];
var s=a0/65536*Math.PI*2,e=a1/65536*Math.PI*2;
if(e<=s)e+=Math.PI*2;
var steps=Math.max(4,Math.min(36,Math.round((e-s)/(Math.PI/12))));
for(var i=0;i<=steps;i++){
var a=s+(e-s)*i/steps;
pts.push(P(cur.x+rr*Math.cos(a),cur.y+rr*Math.sin(a)));
}
return{pts:pts,cur:cur};
}
function rectPts(a,b){
var x=affineApply(affInv,a.x,a.y),y=affineApply(affInv,b.x,b.y);
return[a,P(y.x,x.y),b,P(x.x,y.y)];
}
/* Candidate formats for an unknown opcode. Each returns the record
end + new current point, or null. Geometry from a guessed format
is drawn as segments only, never as a boundary candidate polygon,
so a hatch/triangle record cannot become a floor boundary. */
function applyFormat(fmt,p,cur0){
var c,r,i,groups;
switch(fmt){
case 'contour16':case 'contour32':
c=count8At(p);if(!c||c.count<1||c.count>512)return null;
p=c.next;groups=[];var sizes=[],total=0;
for(i=0;i<c.count;i++){
var cc=count8At(p);if(!cc||cc.count<1)return null;
sizes.push(cc.count);total+=cc.count;p=cc.next;
}
r=relPts(p,cur0,total,fmt==='contour16'?16:32,0);
if(!r)return null;
p=0;sizes.forEach(function(n){groups.push(r.pts.slice(p,p+n));p+=n;});
return{next:r.next,cur:r.cur,groups:groups,closed:true,segOnly:true};
case 'gouraud16':case 'gouraud32':
c=count8At(p);if(!c||c.count<1)return null;
r=relPts(c.next,cur0,c.count,fmt==='gouraud16'?16:32,4);
return r?{next:r.next,cur:r.cur,discard:true}:null;
case 'countRel16':case 'countRel32':
c=count8At(p);if(!c||c.count<1)return null;
r=relPts(c.next,cur0,c.count,fmt==='countRel16'?16:32,0);
return r?{next:r.next,cur:r.cur,pts:r.pts,closed:true,segOnly:true}:null;
case 'u16Rel16':case 'u16Rel32':
c=rdU16(p);if(c===null||c<1||c>60000)return null;
r=relPts(p+2,cur0,c,fmt==='u16Rel16'?16:32,0);
return r?{next:r.next,cur:r.cur,pts:r.pts,closed:true,segOnly:true}:null;
case 'i32Rel16':case 'i32Rel32':
c=rdI32(p);if(c===null||c<1||c>200000)return null;
r=relPts(p+4,cur0,c,fmt==='i32Rel16'?16:32,0);
return r?{next:r.next,cur:r.cur,pts:r.pts,closed:true,segOnly:true}:null;
case 'text32':case 'text16':
var tdx=fmt==='text32'?rdI32(p):rdI16(p),
tdy=fmt==='text32'?rdI32(p+4):rdI16(p+2);
if(tdx===null||tdy===null)return null;
var ts=whipStringAt(p+(fmt==='text32'?8:4));
if(!ts)return null;
var tcur={x:cur0.x+tdx,y:cur0.y+tdy},tp=P(tcur.x,tcur.y);
return{next:ts.next,cur:tcur,
texts:ts.text?[{text:ts.text,x:tp.x,y:tp.y}]:[]};
case 'arcLike':
var adx=rdI32(p),ady=rdI32(p+4),ar=rdI32(p+8),
aa0=rdU16(p+12),aa1=rdU16(p+14);
if(adx===null||ady===null||ar===null||aa0===null||aa1===null)return null;
var ap=arcPts(cur0,adx,ady,ar,aa0,aa1);
return{next:p+16,cur:ap.cur,pts:ap.pts,segOnly:true};
case 'rect32':case 'rect16':
r=relPts(p,cur0,2,fmt==='rect32'?32:16,0);
return r?{next:r.next,cur:r.cur,pts:rectPts(r.pts[0],r.pts[1]),
closed:true,segOnly:true}:null;
case 'stringOnly':
var ss=whipStringAt(p);
return ss?{next:ss.next,cur:cur0,discard:true}:null;
case 'len32Skip':case 'len32SkipId':
var lp=fmt==='len32Skip'?p:p+2,lv=rdU32(lp);
if(lv===null||lv<1||lp+4+lv>len)return null;
return{next:lp+4+lv,cur:cur0,discard:true};
case 'len16Skip':
var lv2=rdU16(p);
if(lv2===null||lv2<1||p+2+lv2>len)return null;
return{next:p+2+lv2,cur:cur0,discard:true};
case 'countSkip2':case 'countSkip4':case 'countSkip8':
c=count8At(p);if(!c||c.count<1)return null;
var per=fmt==='countSkip2'?2:fmt==='countSkip4'?4:8;
if(c.next+c.count*per>len)return null;
return{next:c.next+c.count*per,cur:cur0,discard:true};
case 'asciiLine':
var ln=lineAt(p);
return ln?{next:ln.next,cur:cur0,discard:true}:null;
default:
if(fmt.indexOf('skip')===0){
var n=parseInt(fmt.slice(4),10);
return p+n<=len?{next:p+n,cur:cur0,discard:true}:null;
}
return null;
}
}
var FORMATS=['contour16','contour32','gouraud16','gouraud32',
'countRel16','countRel32','u16Rel16','u16Rel32','i32Rel16','i32Rel32',
'text32','text16','rect32','rect16','arcLike','stringOnly',
'len32Skip','len32SkipId','len16Skip',
'countSkip4','countSkip8','countSkip2','asciiLine',
'skip1','skip2','skip3','skip4','skip5','skip6','skip7','skip8',
'skip9','skip10','skip11','skip12','skip13','skip14','skip15',
'skip16','skip18','skip20','skip24','skip28','skip32','skip40',
'skip48','skip64','skip96','skip128'];
function recPtsPlausible(rec){
var ok=true;
function check(pts){
if(!pts)return;
for(var i=0;i<pts.length;i++)
if(!plausibleTrial(pts[i])){ok=false;return;}
}
check(rec.pts);
if(rec.groups)rec.groups.forEach(check);
if(rec.texts)rec.texts.forEach(function(t){
if(!plausibleTrial(t)||t.text.length>500)ok=false;
});
if(rec.origin&&!plausibleTrial(rec.origin))ok=false;
return ok;
}
function fontKnownEnd(q,mask){
var fp=q+2;
if(mask&0x0001){var fs=whipStringAt(fp);if(!fs)return null;fp=fs.next;}
[2,4,8,16].forEach(function(bit){if(mask&bit)fp+=1;});
if(mask&0x0020)fp+=4;
[64,128,256,512].forEach(function(bit){if(mask&bit)fp+=2;});
if(mask&0x0400)fp+=4;
return fp<=len?fp:null;
}
/* One record. Returns null for an unknown/invalid record; the state
is only committed by the caller on success. extra maps opcode ->
candidate format being trial-validated (or already learned). */
function step(st,extra){
var p=st.pos;
if(p>=len)return null;
var op=bytes[p],q=p+1,cur=st.cur;
function rec(o){
o.op=op;o.pos=p;
if(o.cur===undefined)o.cur=cur;
if(o.visible===undefined)o.visible=st.visible;
if(o.fill===undefined)o.fill=st.fill;
if(o.color===undefined)o.color=st.color;
return o;
}
var fmt=(extra&&extra[op])||learned[op];
if(fmt){
var fr=applyFormat(fmt,q,cur);
if(!fr)return null;
fr.fromFormat=fmt;
return rec(fr);
}
if(op===0x28){ /* ( ... ) extended ASCII */
var block=asciiBlockAt(p);
if(!block)return null;
var out={next:block.next,kind:'ascii',texts:[]},m;
var pm=block.text.match(/\(PlotInfo[^()]*\(\(([-0-9.eE+]+)\s+([-0-9.eE+]+)\s+([-0-9.eE+]+)\)\s*\(([-0-9.eE+]+)\s+([-0-9.eE+]+)\s+([-0-9.eE+]+)\)\s*\(([-0-9.eE+]+)\s+([-0-9.eE+]+)\s+([-0-9.eE+]+)\)\)/);
if(pm){
out.plotInfo={a:parseFloat(pm[1]),b:parseFloat(pm[2]),
c:parseFloat(pm[4]),d:parseFloat(pm[5]),
e:parseFloat(pm[7]),f:parseFloat(pm[8]),
scaleX:parseFloat(pm[1]),scaleY:parseFloat(pm[5]),
offX:parseFloat(pm[7]),offY:parseFloat(pm[8])};
var pw=block.text.match(/\(PlotInfo\s+\S+\s+[-0-9.eE+]+\s+(\w+)\s+([-0-9.eE+]+)\s+([-0-9.eE+]+)/);
if(pw){
var unit=unitFactorMm(pw[1]);
out.plotInfo.unitFactor=unit;
out.plotInfo.paperW=parseFloat(pw[2])*unit;
out.plotInfo.paperH=parseFloat(pw[3])*unit;
}
}
var model=/^\(Units\s+(?:'([^']+)'|([^\s()]+))\s*\(\(([^)]+)\)\s*\(([^)]+)\)\s*\(([^)]+)\)\s*\(([^)]+)\)/i.exec(block.text);
if(model){
var units=(model[1]||model[2]).trim().toLowerCase();
var mm={mm:1,millimeter:1,millimeters:1,millimetre:1,millimetres:1,
cm:10,centimeters:10,centimetres:10,m:1000,meters:1000,metres:1000,
in:25.4,inch:25.4,inches:25.4,ft:304.8,feet:304.8,foot:304.8,
'feet and inches':25.4}[units];
var ta=affineFromNums(model.slice(3).join(' ').trim().split(/\s+/).map(Number));
if(mm&&ta&&affineInvert(ta))out.modelUnits={mm:mm,application:ta};
}
if(/^\(Text\s/.test(block.text)){
var ax=asciiNumber(q+4),ay=ax&&asciiNumber(ax.next),wt=ay&&whipStringAt(ay.next);
if(wt&&wt.next<block.next){var tp=P(ax.v,ay.v);
out.texts.push({text:wt.text,x:tp.x,y:tp.y});}
}
if(block.text.indexOf('(EndOfDWF)')===0)out.end=true;
return rec(out);
}
if(op===0x7B){ /* { size, extended-binary data } (images etc.) */
var size=rdU32(q);
if(size===null||size<1||q+4+size>len)return null;
var next=q+4+size;
if(bytes[next]===0x7D)next++;
var id=rdU16(q+4);
// Image bounds are relative to the previous point. WHIP updates its
// position twice even when the raster itself does not enter tracing.
if((id>=0x0002&&id<=0x0009)||id===0x000C||id===0x000D){
if(size<30)return null;
var imageBounds=relPts(q+10,cur,2,32,0);
if(!imageBounds)return null;
return rec({next:next,cur:imageBounds.cur,kind:'extended',discard:true});
}
return rec({next:next,kind:'extended',discard:true});
}
if(op===0x7D||op===0x0D||op===0x0A||op===0x20||op===0x09)
return rec({next:q,discard:true});
if(op===0x56)return rec({next:q,visible:true,discard:true});
if(op===0x76)return rec({next:q,visible:false,discard:true});
if(op===0x46)return rec({next:q,fill:true,discard:true});
if(op===0x66)return rec({next:q,fill:false,discard:true});
if(op===0x4F){
var ox=rdI32(q),oy=rdI32(q+4);
if(ox===null||oy===null)return null;
return rec({next:q+8,cur:{x:ox,y:oy},origin:P(ox,oy),discard:true});
}
if(op===0x63)return q<len?rec({next:q+1,discard:true}):null;
if(op===0x03){
if(q+4>len)return null;
return rec({next:q+4,
color:[bytes[q],bytes[q+1],bytes[q+2],bytes[q+3]],discard:true});
}
if(op===0x06){ /* font */
var mask=rdU16(q);
if(mask===null)return null;
var fp=fontKnownEnd(q,mask);
if(fp===null)return null;
if(mask&~0x07FF){
if(learnedFont[mask]===undefined)return null;
fp+=learnedFont[mask];
if(fp>len)return null;
}
return rec({next:fp,discard:true});
}
if(op===0x43||op===0x47||op===0x53){
var id=asciiNumber(q);return id?rec({next:id.next,discard:true}):null;
}
if(op===0x4C||op===0x50||op===0x54||op===0x4D){
var ct=op===0x4C?{v:2,next:q}:asciiNumber(q);
if(!ct||ct.v<1||ct.v>200000)return null;
var ap=asciiPoints(ct.next,ct.v);if(!ap)return null;
var polygon=op===0x50;
return rec({next:ap.next,pts:ap.pts,closed:polygon&&st.fill,
asPoly:polygon,discard:op===0x54||op===0x4D});
}
if(op===0x52||op===0x45){
var ax=asciiNumber(q),ay=ax&&asciiNumber(ax.next),rx=ay&&asciiNumber(ay.next),
ry=op===0x45&&rx?asciiNumber(rx.next):rx;
if(!ry)return null;
var oval=[];
for(var ai=0;ai<=24;ai++){
var a=ai/24*Math.PI*2;oval.push(P(ax.v+rx.v*Math.cos(a),ay.v+ry.v*Math.sin(a)));
}
return rec({next:ry.next,pts:oval});
}
if(op===0x8C){
var lines=count8At(q),lr=lines&&relPts(lines.next,cur,lines.count*2,16,0);
if(!lr)return null;
var pairs=[];for(var li=0;li<lr.pts.length;li+=2)pairs.push(lr.pts.slice(li,li+2));
return rec({next:lr.next,cur:lr.cur,groups:pairs});
}
if(op===0x02){
var curves=count8At(q),ar=curves&&relPts(curves.next,cur,curves.count*4,16,0);
return ar?rec({next:ar.next,cur:ar.cur,discard:true}):null;
}
if(op===0x17||op===0x4E)return q+4<=len?rec({next:q+4,discard:true}):null;
if(op===0x6E||op===0x87)return q+2<=len?rec({next:q+2,discard:true}):null;
if(op===0x0E)return rec({next:q,discard:true});
if(op===0x73)return q+4<=len?rec({next:q+4,discard:true}):null;
if(op===0xAC||op===0xCC){
var iv=count8At(q);return iv?rec({next:iv.next,discard:true}):null;
}
if(op===0x0B||op===0x6B){
var contours=applyFormat(op===0x0B?'contour16':'contour32',q,cur);
if(!contours)return null;
contours.segOnly=false;contours.asPoly=true;return rec(contours);
}
if(op===0x0C||op===0x6C){ /* line, 16/32-bit relative */
var lr=relPts(q,cur,2,op===0x0C?16:32,0);
return lr?rec({next:lr.next,cur:lr.cur,pts:lr.pts}):null;
}
if(op===0x10||op===0x14){ /* polyline / polygon, 16-bit relative */
var pc=count8At(q);if(!pc)return null;
var pr=relPts(pc.next,cur,pc.count,16,0);
return pr?rec({next:pr.next,cur:pr.cur,pts:pr.pts,
closed:op===0x10&&st.fill,asPoly:op===0x10,
discard:op===0x14,segOnly:op===0x14}):null;
}
if(op===0x8D||op===0x6D||op===0x74){ /* polymarker / polytriangle */
var mc=count8At(q);if(!mc)return null;
var mr=relPts(mc.next,cur,mc.count,op===0x8D?16:32,0);
return mr?rec({next:mr.next,cur:mr.cur,discard:true}):null;
}
if(op===0x07||op===0x11||op===0x67||op===0x71){
var gc=count8At(q);if(!gc)return null;
var gr=relPts(gc.next,cur,gc.count,op<0x20?16:32,4);
return gr?rec({next:gr.next,cur:gr.cur,discard:true}):null;
}
if(op===0x12||op===0x72){
var dx=op===0x12?rdI16(q):rdI32(q),dy=op===0x12?rdI16(q+2):rdI32(q+4),
radius=op===0x12?rdU16(q+4):rdI32(q+8);
if(dx===null||dy===null||radius===null)return null;
var c=arcPts(cur,dx,dy,radius,0,65536);
return rec({next:q+(op===0x12?6:12),cur:c.cur,pts:c.pts});
}
if(op===0x92){ /* arc / circle */
var dx=rdI32(q),dy=rdI32(q+4),r=rdI32(q+8),
a0=rdU16(q+12),a1=rdU16(q+14);
if(dx===null||dy===null||r===null||a0===null||a1===null)return null;
var ap=arcPts(cur,dx,dy,r,a0,a1);
return rec({next:q+16,cur:ap.cur,pts:ap.pts});
}
if(op===0x65){ /* ellipse */
var edx=rdI32(q),edy=rdI32(q+4),maj=rdI32(q+8),min2=rdI32(q+12),
ea0=rdU16(q+16),ea1=rdU16(q+18),tilt=rdU16(q+20);
if(edx===null||edy===null||maj===null||min2===null||
ea0===null||ea1===null||tilt===null)return null;
var ecur={x:cur.x+edx,y:cur.y+edy},cen=P(ecur.x,ecur.y),
rx=Math.abs(maj),ry=Math.abs(min2),epts=[];
var angle=tilt/65536*Math.PI*2,cos=Math.cos(angle),sin=Math.sin(angle);
var es=ea0/65536*Math.PI*2,ee=ea1/65536*Math.PI*2;
if(ee<=es)ee+=Math.PI*2;
var esteps=Math.max(4,Math.min(36,Math.round((ee-es)/(Math.PI/12))));
for(var ei=0;ei<=esteps;ei++){
var ea=es+(ee-es)*ei/esteps;
var ex=rx*Math.cos(ea),ey=ry*Math.sin(ea);
epts.push(P(ecur.x+ex*cos-ey*sin,ecur.y+ex*sin+ey*cos));
}
return rec({next:q+22,cur:ecur,pts:epts});
}
if(op===0x78){ /* text */
var tdx=rdI32(q),tdy=rdI32(q+4);
if(tdx===null||tdy===null)return null;
var ts=whipStringAt(q+8);if(!ts)return null;
var tcur={x:cur.x+tdx,y:cur.y+tdy},tp2=P(tcur.x,tcur.y);
return rec({next:ts.next,cur:tcur,
texts:ts.text?[{text:ts.text,x:tp2.x,y:tp2.y}]:[]});
}
if(op===0x18){ /* text with bounds */
var bdx=rdI32(q),bdy=rdI32(q+4);
if(bdx===null||bdy===null)return null;
var bs=whipStringAt(q+8);if(!bs)return null;
var bcur={x:cur.x+bdx,y:cur.y+bdy},bp=P(bcur.x,bcur.y);
function skipValues(p){
var n=count8At(p);if(!n||n.count>65536)return -1;
p=n.next;
for(var j=1;j<n.count;j++){var v=count8At(p);if(!v)return -1;p=v.next;}
return p;
}
var start=skipValues(bs.next);if(start<0)return null;
start=skipValues(start);if(start<0)return null;
var br=relPts(start,bcur,4,32,0);
if(!br)return null;
var end=revision>=55?skipValues(br.next):br.next;
if(end<0)return null;
return rec({next:end,cur:br.cur,
texts:bs.text?[{text:bs.text,x:bp.x,y:bp.y}]:[]});
}
/* ASCII-letter records: 'P count x,y ...', 'L x,y x,y', 'T x,y
'text'', etc. A printable line is always safe to consume. */
if((op>=0x41&&op<=0x5A)||(op>=0x61&&op<=0x7A)){
var ln=lineAt(p);
if(ln&&/^.\s+[-0-9'"]/.test(ln.text)){
var body=ln.text.slice(1),nums=body.match(/-?\d+(?:\.\d+)?/g)||[];
nums=nums.map(Number);
var letter=String.fromCharCode(op);
if(letter==='P'&&Number.isInteger(nums[0])&&nums[0]>=2&&nums.length===1+2*nums[0]){
var cnt=nums[0],pp=[];
for(var k=0;k<cnt&&1+k*2+1<nums.length;k++)
pp.push(P(nums[1+k*2],nums[2+k*2]));
if(pp.length){
var last=pp[pp.length-1];
return rec({next:ln.next,pts:pp,closed:st.fill,asPoly:true,
cur:affInv?affineApply(affInv,last.x,last.y):{x:last.x,y:last.y}});
}
}
if((letter==='L'||letter==='R')&&nums.length>=4){
var la=P(nums[0],nums[1]),lb=P(nums[2],nums[3]);
return rec({next:ln.next,
pts:letter==='R'?rectPts(la,lb):[la,lb],
closed:letter==='R',asPoly:letter==='R',
cur:{x:nums[2],y:nums[3]}});
}
if(letter==='C'&&nums.length>=3){
var cc=P(nums[0],nums[1]),cr2=Math.abs(nums[2]*scaleX),cpts=[];
for(var ci=0;ci<=24;ci++){
var ca=ci/24*Math.PI*2;
cpts.push({x:cc.x+cr2*Math.cos(ca),y:cc.y+cr2*Math.sin(ca)});
}
return rec({next:ln.next,pts:cpts,cur:{x:nums[0],y:nums[1]}});
}
if(letter==='T'&&nums.length>=2){
var tq=body.match(/'((?:[^']|'')*)'/),tp3=P(nums[0],nums[1]);
return rec({next:ln.next,cur:{x:nums[0],y:nums[1]},
texts:tq?[{text:tq[1].replace(/''/g,"'"),x:tp3.x,y:tp3.y}]:[]});
}
}
/* binary-letter records used by other plotters */
if(op===0x70){ /* 'p' polygon, 32-bit relative */
var ppc=count8At(q);if(!ppc)return null;
var ppr=relPts(ppc.next,cur,ppc.count,32,0);
return ppr?rec({next:ppr.next,cur:ppr.cur,pts:ppr.pts,
closed:st.fill,asPoly:true}):null;
}
if(op===0x62){ /* 'b' Bezier, 32-bit relative control points */
var bc=count8At(q);if(!bc)return null;
var brr=relPts(bc.next,cur,bc.count*4,32,0);
return brr?rec({next:brr.next,cur:brr.cur,discard:true}):null;
}
if(op===0x77||op===0x57){ /* line weight, binary */
return rdI32(q)===null?null:rec({next:q+4,discard:true});
}
return null;
}
return null;
}
/* Trial-parse from a state without collecting geometry. Clean means
every record was known and plausible until the record/byte limit,
EndOfDWF, or the end of the stream. */
function trial(st0,extra,maxRec,maxBytes){
var st={pos:st0.pos,cur:st0.cur,visible:st0.visible,
fill:st0.fill,color:st0.color};
var score=0,records=0,start=st.pos;
while(records<maxRec&&st.pos<len&&st.pos-start<maxBytes){
var r=step(st,extra);
if(!r||!recPtsPlausible(r))
return{score:score,records:records,clean:false,end:false};
records++;
score+=10+(r.pts?Math.min(r.pts.length,20):0)+
(r.groups?10:0)+(r.texts?r.texts.length*15:0)+
(r.kind==='ascii'?5:0)+(r.origin?3:0);
st={pos:r.next,cur:r.cur,visible:r.visible,fill:r.fill,color:r.color};
if(r.end)return{score:score,records:records,clean:true,end:true};
}
return{score:score,records:records,clean:true,end:st.pos>=len};
}
function commit(st,r){
if(debugLog)debugLog.push({pos:r.pos,op:r.op,
x:P(st.cur.x,st.cur.y).x,y:P(st.cur.x,st.cur.y).y});
if(r.plotInfo)plotInfo=r.plotInfo;
if(r.modelUnits)modelUnits=r.modelUnits;
/* A record format learned by recovery (e.g. opcode 0x17 on files
plotted with other settings) can carry the floor outline itself.
A large closed shape from such a record is a boundary candidate
like any known polygon; small hatch/triangle shapes stay
segment-only, and candidate filtering still applies. */
if(r.groups&&!r.discard)r.groups.forEach(function(g){
addPts(g,r.closed&&!r.fromFormat,!!r.asPoly&&!r.fromFormat,r.visible,r.fill,r.color);});
else if(r.pts&&!r.discard)
addPts(r.pts,r.closed&&!r.fromFormat,!!r.asPoly&&!r.segOnly&&!r.fromFormat,
r.visible,r.fill,r.color);
if(r.texts)r.texts.forEach(function(t){
if(plausible(t))texts.push(t);});
return{pos:r.next,cur:r.cur,visible:r.visible,fill:r.fill,color:r.color};
}
/* Recover from an unknown record at st.pos: first learn its format,
else resync at the next record that trial-parses cleanly. A format
or resync point is only trusted after a long clean trial run, so a
wrong guess that merely lands on some later record boundary does
not win over the exact record length. */
var CORE_OPS={0x03:1,0x06:1,0x0C:1,0x10:1,0x14:1,0x18:1,0x28:1,0x46:1,
0x4F:1,0x56:1,0x63:1,0x65:1,0x67:1,0x6C:1,0x6D:1,0x74:1,0x76:1,
0x78:1,0x7B:1,0x8D:1,0x92:1};
function recover(st){
var op=bytes[st.pos];
function trialFrom(pos,cur,extra){
return trial({pos:pos,cur:cur,visible:st.visible,fill:st.fill,
color:st.color},extra,600,262144);
}
function longClean(t){return t.clean&&(t.records>=600||t.end);}
if(op===0x06){
/* font with fields this parser does not know: known fields plus
a fixed number of extra bytes for this mask */
var mask=rdU16(st.pos+1),fp0=mask===null?null:fontKnownEnd(st.pos+1,mask);
if(fp0!==null){
var bestFont=null;
for(var k=0;k<=64;k++){
if(fp0+k>len)break;
var tf=trialFrom(fp0+k,st.cur,null);
if(longClean(tf)){
learnedFont[mask]=k;
return{st:{pos:fp0+k,cur:st.cur,visible:st.visible,
fill:st.fill,color:st.color},learned:true};
}
if(tf.clean&&tf.records>=40&&
(!bestFont||tf.score>bestFont.score))
bestFont={k:k,score:tf.score};
}
if(bestFont){
learnedFont[mask]=bestFont.k;
return{st:{pos:fp0+bestFont.k,cur:st.cur,visible:st.visible,
fill:st.fill,color:st.color},learned:true};
}
}
}else if(!CORE_OPS[op]){
/* Score every candidate format instead of taking the first that
trial-parses: a discard format (e.g. gouraud) can swallow a
floor outline record and still land on a clean boundary,
losing the boundary. The exact format leaves the longest
clean run and carries the geometry. */
var best=null,bestLong=null;
for(var fi=0;fi<FORMATS.length;fi++){
var fmt=FORMATS[fi],fr=applyFormat(fmt,st.pos+1,st.cur);
if(!fr)continue;
var cand={op:op,pos:st.pos,next:fr.next,cur:fr.cur,
visible:st.visible,fill:st.fill,color:st.color,
pts:fr.pts,groups:fr.groups,closed:fr.closed,segOnly:true,
texts:fr.texts,discard:fr.discard,fromFormat:fmt};
if(!recPtsPlausible(cand))continue;
var extra={};extra[op]=fmt;
var t=trialFrom(fr.next,fr.cur,extra);
var geomBonus=(fr.pts?25:0)+(fr.groups?25:0)+
(fr.texts&&fr.texts.length?20:0);
if(longClean(t)){
var sc=t.score+geomBonus;
if(!bestLong||sc>bestLong.score)
bestLong={fmt:fmt,rec:cand,score:sc};
continue;
}
if(t.clean&&t.records>=40&&(!best||t.score+geomBonus>best.score))
best={fmt:fmt,rec:cand,score:t.score+geomBonus};
}
var chosen=bestLong||best;
if(chosen){
learned[op]=chosen.fmt;
return{st:commit(st,chosen.rec),learned:true};
}
}
/* Resync scan. State-setting records first (origin/ascii/...), so
the current point is reset instead of shifted; earliest long
clean run wins, which keeps the skipped span as small as possible. */
var limit=Math.min(len,st.pos+262144),bestScan=null;
var passes=[
{0x28:1,0x7B:1,0x4F:1,0x56:1,0x76:1,0x46:1,0x66:1,0x63:1,0x03:1,0x06:1},
{0x0C:1,0x10:1,0x14:1,0x18:1,0x6C:1,0x78:1,0x65:1,0x92:1,0x8D:1,
0x6D:1,0x70:1,0x74:1,0x67:1}];
for(var pi=0;pi<passes.length;pi++){
for(var s=st.pos+1;s<limit;s++){
if(!passes[pi][bytes[s]])continue;
var t2=trial({pos:s,cur:st.cur,visible:st.visible,fill:st.fill,
color:st.color},null,300,131072);
if(t2.clean&&(t2.records>=300||t2.end)){
skippedBytes+=s-st.pos;
return{st:{pos:s,cur:st.cur,visible:st.visible,fill:st.fill,
color:st.color},learned:false};
}
if(t2.clean&&t2.records>=40&&
(!bestScan||t2.score-(s-st.pos)>bestScan.score))
bestScan={pos:s,score:t2.score-(s-st.pos)};
}
if(bestScan)break;
}
if(bestScan){
skippedBytes+=bestScan.pos-st.pos;
return{st:{pos:bestScan.pos,cur:st.cur,visible:st.visible,
fill:st.fill,color:st.color},learned:false};
}
return null;
}
var st={pos:0,cur:{x:0,y:0},visible:true,fill:false,color:null};
var guard=0;
while(st.pos<len){
if(++guard>4000000){
warnings.push('Drawing stream too large; stopped early.');break;
}
if(bytes[st.pos]===0x7B&&rdU32(st.pos+1)===0){
var format=rdU16(st.pos+5);
if(format===0x11){
if(transform.probe)break;
try{
var start=st.pos+7,unpacked=WhipZlib.expand(bytes.subarray(start),96*1024*1024-len);
var closing=start+unpacked.consumed;
if(bytes[closing]!==0x7D||++compressed>24)throw new Error('Unsupported W2D compression wrapper.');
var expanded=new Uint8Array(st.pos+unpacked.bytes.length+len-closing-1);
expanded.set(bytes.subarray(0,st.pos));expanded.set(unpacked.bytes,st.pos);
expanded.set(bytes.subarray(closing+1),st.pos+unpacked.bytes.length);
bytes=expanded;len=bytes.length;dv=new DataView(bytes.buffer,bytes.byteOffset,len);
continue;
}catch(err){warnings.push(err.message);badCompression=true;break;}
}
if(format===0x10||format===0x123){badCompression=true;warnings.push('Legacy W2D compression is not supported.');break;}
}
var r=step(st,null);
if(r&&r.fromFormat&&!recPtsPlausible(r)){
delete learned[r.op];
r=null;
}
if(r){
var end=r.end;
st=commit(st,r);
if(end)break;
continue;
}
if(len-st.pos<8)break; /* truncated tail record: keep the rest */
var op=bytes[st.pos];
var rec2=recovered<500?recover(st):null;
if(!rec2){
warnings.push('Unsupported drawing opcode 0x'+op.toString(16)+
' at '+(st.pos+1)+'; geometry may be partial.');
break;
}
unknownOps[op]=(unknownOps[op]||0)+1;
recovered++;
if(rec2.learned)learnedCount++;else scanCount++;
st=rec2.st;
}
if(recovered){
var ops=Object.keys(unknownOps).slice(0,3).map(function(k){
return '0x'+Number(k).toString(16);}).join(', ');
if(scanCount)
warnings.push('Skipped '+scanCount+' unsupported drawing record'+
(scanCount===1?'':'s')+' ('+ops+'); the rest of the drawing was read.');
else
warnings.push('Unsupported drawing record ('+ops+
') read compatibly; drawing complete.');
}
return{segs:segs,polys:polys,texts:texts,warnings:warnings,
plotInfo:plotInfo,modelUnits:modelUnits,debugLog:debugLog,compressed:compressed,badCompression:badCompression};
}

/* ---- DWF package ---- */
function findEntry(entries,href,descriptorName){
if(!href)return null;
/* Match the full section path first, with either slash. A bare
basename fallback must never return another section's resource
when several sections carry files with the same basename — that
writes one sheet's Dimension into a different sheet. */
var norm=href.replace(/\\/g,'/').replace(/^\.\//,'').toLowerCase();
var folder=String(descriptorName||'').replace(/\\/g,'/').toLowerCase().split('/').slice(0,-1).join('/');
var i,matches=[];
if(folder&&norm.indexOf('/')<0){
var local=entries.find(function(en){
return en.name.replace(/\\/g,'/').toLowerCase()===folder+'/'+norm;});
if(local)return local;
}
for(i=0;i<entries.length;i++)
if(entries[i].name.replace(/\\/g,'/').toLowerCase()===norm)
return entries[i];
var base=norm.split('/').pop();
for(i=0;i<entries.length;i++)
if(entries[i].name.split(/[\\/]/).pop().toLowerCase()===base)
matches.push(entries[i]);
return matches.length===1?matches[0]:null;
}
function setAttr(tag,name,value){
var pattern=new RegExp('\\s'+name+'\\s*=\\s*(?:"[^"]*"|\'[^\']*\')','i');
var prop=' '+name+'="'+xmlEsc(value)+'"';
return pattern.test(tag)?tag.replace(pattern,function(){return prop;}):
tag.replace(/(\/?>)$/,function(end){return prop+end;});
}
function attr(tag,name){
var m=tag.match(new RegExp('\\s'+name+'\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')','i'));
return m?(m[1]===undefined?m[2]:m[1]):null;
}
async function parseDWF(arrayBuffer){
var bytes=new Uint8Array(arrayBuffer);
var head=new TextDecoder('iso-8859-1').decode(bytes.subarray(0,8));
if(head.indexOf('%PDF')===0)
throw new Error('This is a PDF file. Plot the drawing to DWF and upload the DWF.');
if(/^AC1[0-9]{3}/.test(head))
throw new Error('This is a DWG file. Plot it to DWF in AutoCAD and upload the DWF.');
var zipAt=-1;
for(var zi=0;zi+4<=Math.min(bytes.length,1024);zi++){
if(bytes[zi]===0x50&&bytes[zi+1]===0x4B&&
bytes[zi+2]===0x03&&bytes[zi+3]===0x04){zipAt=zi;break;}
}
function sheetDoc(mainEntry,transformHint,paperHint,extra){
/* Internal coordinates are always paper millimetres. A resource
transform is in paper units (mm, cm or inches depending on how
the file was plotted/saved), so it is normalised by the paper
unit factor — treating an inch-based transform as millimetres
scales every Dimension by 2.54 in Design Review. */
var unitFactor=(paperHint&&paperHint.unitFactor)||1;
var probe=parseW2D(
mainEntry.data.subarray(0,Math.min(mainEntry.data.length,200000)),
{a:1,b:0,c:0,d:1,e:0,f:0,probe:true});
var pi=probe.plotInfo;
if(!(paperHint&&paperHint.w)&&pi&&pi.unitFactor)unitFactor=pi.unitFactor;
var base=null;
if(transformHint&&affineInvert(affineOf(transformHint)))
base=affineOf(transformHint);
else if(pi&&affineInvert(affineOf(pi))){
base=affineOf(pi);
/* PlotInfo matrix is in its own stated paper unit */
if(pi.unitFactor&&pi.unitFactor!==unitFactor)
base=affineScale(base,pi.unitFactor/unitFactor);
}else base={a:1,b:0,c:0,d:1,e:0,f:0};
var transform=affineScale(base,unitFactor);
transform.scaleX=transform.a;transform.scaleY=transform.d;
transform.offX=transform.e;transform.offY=transform.f;
var geom=parseW2D(mainEntry.data,transform);
var paper=(paperHint&&paperHint.w)?paperHint:
(pi&&pi.paperW?{w:pi.paperW,h:pi.paperH,x0:0,y0:0,
unitFactor:unitFactor}:{w:0,h:0,x0:0,y0:0,unitFactor:unitFactor});
/* Unit calibration. Two different misdeclarations look alike:
(a) geometry in inches/cm/m but read as mm — scale the geometry;
(b) paper size in inches/cm but read as mm (e.g. 33x23 instead
of 838x584) — scale the PAPER, never shrink correct plans to
a few mm, which is what left files with 0 floors. A stray far
segment must not trigger either: scoring uses the fraction of
segment length and texts actually on the paper plus a robust
(percentile) extent, not the raw bounding box, and nothing is
corrected when most of the drawing already sits on its paper. */
function geomStats(g){
var mids=[],totalLen=0;
var step=Math.max(1,Math.floor(g.segs.length/30000));
for(var i=0;i<g.segs.length;i+=step){
var sg=g.segs[i];
var L=Math.hypot(sg[2]-sg[0],sg[3]-sg[1]);
if(!isFinite(L)||L<=0)continue;
/* cap each segment's weight: one stray 20 m line must not
outweigh the whole drawing in the fit score */
var w=Math.min(L,60);
mids.push({x:(sg[0]+sg[2])/2,y:(sg[1]+sg[3])/2,w:w});
totalLen+=w;
}
return{mids:mids,totalLen:totalLen,texts:g.texts};
}
function robustExtent(mids,k){
if(!mids.length)return null;
var xs=mids.map(function(m){return m.x*k;}).sort(function(a,b){return a-b;});
var ys=mids.map(function(m){return m.y*k;}).sort(function(a,b){return a-b;});
function pct(arr,q){
return arr[Math.min(arr.length-1,Math.max(0,
Math.floor(q*arr.length)))];}
return{x0:pct(xs,0.02),x1:pct(xs,0.98),
y0:pct(ys,0.02),y1:pct(ys,0.98)};
}
function fitHypothesis(stats,geomK,paperK){
var pw=paper.w*paperK,ph=paper.h*paperK;
if(!pw||!ph||!stats.mids.length)return-1e18;
var px0=(paper.x0||0)*paperK,py0=(paper.y0||0)*paperK;
var px1=px0+pw,py1=py0+ph,margin=0.04*Math.max(pw,ph);
var insideW=0;
stats.mids.forEach(function(m){
var x=m.x*geomK,y=m.y*geomK;
if(x>=px0-margin&&x<=px1+margin&&y>=py0-margin&&y<=py1+margin)
insideW+=m.w;
});
var fracSeg=stats.totalLen?insideW/stats.totalLen:0;
var fracTxt=1;
if(stats.texts.length){
var tin=0;
stats.texts.forEach(function(t){
var x=t.x*geomK,y=t.y*geomK;
if(x>=px0-margin&&x<=px1+margin&&y>=py0-margin&&y<=py1+margin)tin++;
});
fracTxt=tin/stats.texts.length;
}
var ext=robustExtent(stats.mids,geomK);
var fill=0;
if(ext){
var ix=Math.max(0,Math.min(ext.x1,px1)-Math.max(ext.x0,px0)),
iy=Math.max(0,Math.min(ext.y1,py1)-Math.max(ext.y0,py0));
fill=(ix*iy)/(pw*ph);
}
/* a real sheet is roughly 200-2000 mm on its long side */
var longSide=Math.max(pw,ph),paperScore=0;
if(longSide>=200&&longSide<=2100)paperScore=1;
else if(longSide>=120&&longSide<=3000)paperScore=0.4;
/* the drawing must occupy a sensible part of its sheet: a
hypothesis that shrinks the plans to a speck in the corner
(or blows them far past the sheet) is not a unit fix */
var extentScore=0;
if(ext){
var ew=(ext.x1-ext.x0)/pw,eh=(ext.y1-ext.y0)/ph;
var er=Math.max(ew,eh);
if(er>=0.35&&ew<=1.25&&eh<=1.25)extentScore=1;
else if(er>=0.2&&ew<=1.6&&eh<=1.6)extentScore=0.4;
else if(er<0.1||ew>2.5||eh>2.5)extentScore=-1.5;
}
return fracSeg*3+fracTxt*1.5+Math.min(fill,1)*1.2+paperScore+
extentScore+planSizeBonus(geomK);
}
var stats0=geomStats(geom),geomKApplied=1;
/* Which side is misdeclared — paper size or geometry units —
cannot be told from fit alone (both hypotheses fit equally).
The drawing scale breaks the tie: under the right hypothesis
a floor outline is tens-to-hundreds of m², under the wrong
one it is a fraction of a metre or a city block. */
var calibDenom=100,calibCounts={};
geom.texts.forEach(function(t){
var m=normalizeDrawText(t.text).match(
/(?:SCALE|مقياس)\s*[:=\-]?\s*1\s*[\/:]\s*(\d+(?:\.\d+)?)/);
if(m)calibCounts[m[1]]=(calibCounts[m[1]]||0)+1;
});
Object.keys(calibCounts).forEach(function(k){
if(calibCounts[k]>=(calibCounts[calibDenom]||0))
calibDenom=parseFloat(k);
});
var calibPolyAreas=[];
geom.polys.forEach(function(poly){
var b=bbox(poly.pts);
if(b.w>2&&b.h>2)calibPolyAreas.push(polyArea(poly.pts));
});
function planSizeBonus(geomK){
var k=geomK*geomK*calibDenom*calibDenom/1e6;
for(var i=0;i<calibPolyAreas.length;i++){
var m2=calibPolyAreas[i]*k;
if(m2>=40&&m2<=2500)return 1.5;
}
return 0;
}
if(!transformHint&&!pi&&paper.w&&paper.h&&stats0.mids.length){
var score0=fitHypothesis(stats0,1,1);
var best={geomK:1,paperK:1,score:score0};
[25.4,1/25.4,10,0.1,2.54,1/2.54,100,0.01,1000,0.001].forEach(
function(k){
var scG=fitHypothesis(stats0,k,1);
if(scG>best.score)best={geomK:k,paperK:1,score:scG};
var scP=fitHypothesis(stats0,1,k);
if(scP>best.score)best={geomK:1,paperK:k,score:scP};
});
/* only a clearly better fit wins; a drawing already on its
paper (score near the 6.7 maximum) is never rescaled */
if((best.geomK!==1||best.paperK!==1)&&best.score>score0+0.6&&
best.score>4.2){
if(best.paperK!==1){
/* Only the paper size was misdeclared; the resource
transforms were already in the declared unit, so their
unit factor must NOT change — scaling it here shrank
the exported Dimension by the same factor. */
paper={w:paper.w*best.paperK,h:paper.h*best.paperK,
x0:(paper.x0||0)*best.paperK,y0:(paper.y0||0)*best.paperK,
unitFactor:unitFactor};
geom.warnings.push('Paper units corrected (×'+
(Math.round(best.paperK*1000)/1000)+
') so the plans fit the sheet at full size.');
}else{
geomKApplied=best.geomK;
transform=affineScale(transform,best.geomK);
transform.scaleX=transform.a;transform.scaleY=transform.d;
transform.offX=transform.e;transform.offY=transform.f;
geom=parseW2D(mainEntry.data,transform);
geom.warnings.push('Drawing units corrected (×'+
(Math.round(best.geomK*1000)/1000)+
') so the plans fit the paper.');
}
}
}
/* A drawing the right size for its sheet but shifted wholly off
it (origin offset misdeclared) is centred back onto the paper
for display/detection; coordShift is subtracted again at
export so Dimension points stay in true paper coordinates. */
var coordShift={x:0,y:0};
if(!transformHint&&!pi&&paper.w&&paper.h&&stats0.mids.length){
var stats1=geomStats(geom);
var ext1=robustExtent(stats1.mids,1);
var px0b=paper.x0||0,py0b=paper.y0||0;
if(ext1&&(ext1.x1-ext1.x0)<=paper.w*1.05&&
(ext1.y1-ext1.y0)<=paper.h*1.05&&
(ext1.x1-ext1.x0)>paper.w*0.25){
var cx1=(ext1.x0+ext1.x1)/2,cy1=(ext1.y0+ext1.y1)/2;
var pcx=px0b+paper.w/2,pcy=py0b+paper.h/2;
var overlapX=Math.max(0,Math.min(ext1.x1,px0b+paper.w)-
Math.max(ext1.x0,px0b));
var overlapY=Math.max(0,Math.min(ext1.y1,py0b+paper.h)-
Math.max(ext1.y0,py0b));
var overlap=(overlapX*overlapY)/Math.max(1,
(ext1.x1-ext1.x0)*(ext1.y1-ext1.y0));
if(overlap<0.25&&(Math.abs(pcx-cx1)>paper.w*0.2||
Math.abs(pcy-cy1)>paper.h*0.2)){
coordShift={x:pcx-cx1,y:pcy-cy1};
transform.e+=coordShift.x;transform.f+=coordShift.y;
transform.offX=transform.e;transform.offY=transform.f;
geom=parseW2D(mainEntry.data,transform);
geom.warnings.push(
'Drawing was shifted off its sheet; centred back on the paper.');
}
}
}
var nativeScale=null;
if(geom.modelUnits){
var model=geom.modelUnits.application;
var logicalPerModel=Math.abs(model.a*model.d-model.b*model.c);
var paperPerLogical=Math.abs(transform.a*transform.d-transform.b*transform.c);
var ratio=geom.modelUnits.mm/Math.sqrt(logicalPerModel*paperPerLogical);
if(Number.isFinite(ratio)&&ratio>=5&&ratio<=2000)nativeScale=ratio;
}
var doc={mainEntry:mainEntry,transform:transform,paper:paper,nativeScale:nativeScale,
paperUnitFactor:unitFactor,coordShift:coordShift,
geomK:geomKApplied,
segs:geom.segs,polys:geom.polys,texts:geom.texts,
warnings:geom.warnings.slice(),unreadable:geom.badCompression};
Object.keys(extra||{}).forEach(function(k){doc[k]=extra[k];});
return doc;
}
if(zipAt<0){
/* plain W2D stream (old WHIP/DWF without the ZIP package) */
if(bytes[0]!==0x28)
throw new Error('Not a DWF file. Plot the drawing to DWF and upload the DWF.');
var plain=sheetDoc({name:'drawing.w2d',data:bytes},null,null,{
prefix:new Uint8Array(0),entries:[],descriptor:'',
descriptorEntry:null,manifestEntry:null,mainRes:null,
markupRes:null,markupEntry:null,objectDefEntry:null,
markupPrivateEntry:null,sheetCount:1});
plain.warnings.push('No markup section in this file — it will be created on download.');
plain.sheetIndex=0;plain.sheetName='';plain.sheets=[plain];
return plain;
}
var prefix=zipAt>0?bytes.subarray(0,zipAt):null;
var entries=await unzip(bytes.subarray(zipAt));
var dec=new TextDecoder('utf-8');
var manifestEntry=null,descriptors=[];
entries.forEach(function(en){
if(/manifest\.xml$/i.test(en.name))manifestEntry=en;
if(/descriptor\.xml$/i.test(en.name)&&en.data){
var txt=dec.decode(en.data);
if(/2d streaming graphics/i.test(txt)||/:Page\b|<Page\b/.test(txt))
descriptors.push({entry:en,text:txt});
}
});
if(!descriptors.length){
var isDwfx=entries.some(function(en){
return /\[Content_Types\]\.xml$/i.test(en.name)||
/\.xps$/i.test(en.name)||/FixedPage/i.test(en.name);});
if(isDwfx)
throw new Error('This is a DWFx file. Plot/export it as DWF (not DWFx) and upload again.');
/* no sheet descriptor: fall back to the largest W2D stream */
var w2ds=entries.filter(function(en){
return /\.w2d$/i.test(en.name)&&en.data;})
.sort(function(a,b){return b.data.length-a.data.length;});
if(!w2ds.length)
throw new Error('No drawing sheet found in this DWF (descriptor.xml missing).');
var bare=sheetDoc(w2ds[0],null,null,{
prefix:prefix?new Uint8Array(prefix):
new TextEncoder().encode('(DWF V06.20)'),
entries:entries,descriptor:'',descriptorEntry:null,
manifestEntry:manifestEntry,mainRes:null,markupRes:null,
markupEntry:null,objectDefEntry:null,markupPrivateEntry:null,
sheetCount:1});
bare.warnings.push('No markup section in this file — it will be created on download.');
bare.sheetIndex=0;bare.sheetName='';bare.sheets=[bare];
return bare;
}
function resourcesOf(descriptor){
var resources=[],tagRe=/<[\w.-]+(?::[\w.-]+)?\b[^>]*>/g,m;
while((m=tagRe.exec(descriptor))){
var t=m[0],role=attr(t,'role');
if(!role)continue;
var tr=attr(t,'transform'),
nums=tr?tr.trim().split(/[\s,]+/).map(Number):null,
aff=affineFromNums(nums);
resources.push({role:role,href:attr(t,'href'),
objectId:attr(t,'objectId'),mime:attr(t,'mime'),
a:aff?aff.a:0,b:aff?aff.b:0,c:aff?aff.c:0,d:aff?aff.d:0,
e:aff?aff.e:0,f:aff?aff.f:0,
scaleX:aff?aff.a:0,scaleY:aff?aff.d:0,
offX:aff?aff.e:0,offY:aff?aff.f:0});
}
return resources;
}
function pickRes(resources,rolePart){
for(var i=0;i<resources.length;i++)
if(resources[i].role.toLowerCase().indexOf(rolePart)>=0)
return resources[i];
return null;
}
var sheets=[];
descriptors.forEach(function(d){
var resources=resourcesOf(d.text);
var mainRes=pickRes(resources,'2d streaming graphics')||
resources.filter(function(r){
return /w2d/i.test(r.mime||'')&&
!/markup|symbol|thumbnail/i.test(r.role);})[0]||null;
var mainEntry=mainRes?findEntry(entries,mainRes.href,d.entry.name):null;
if(!mainEntry||!mainEntry.data)return;
var paperTag=d.text.match(/<[\w.:-]*Paper\b[^>]*>/i);
var paper=null;
if(paperTag){
var unit=unitFactorMm(attr(paperTag[0],'units')||'mm');
var clip=(attr(paperTag[0],'clip')||'').trim().split(/\s+/).map(Number);
paper={w:parseFloat(attr(paperTag[0],'width'))*unit||0,
h:parseFloat(attr(paperTag[0],'height'))*unit||0,
x0:0,y0:0,
clip:clip.length===4&&clip.every(Number.isFinite)?clip.map(function(v){return v*unit;}):null,
unitFactor:unit};
}
var markupRes=pickRes(resources,'2d vector markup');
var doc=sheetDoc(mainEntry,mainRes,paper,{
prefix:prefix?new Uint8Array(prefix):
new TextEncoder().encode('(DWF V06.20)'),
entries:entries,descriptor:d.text,descriptorEntry:d.entry,
manifestEntry:manifestEntry,mainRes:mainRes,markupRes:markupRes,
markupEntry:markupRes?findEntry(entries,markupRes.href,d.entry.name):null,
objectDefRes:pickRes(resources,'markup object definition'),
objectDefEntry:(function(){
var r=pickRes(resources,'markup object definition');
return r?findEntry(entries,r.href,d.entry.name):null;})(),
markupPrivateRes:pickRes(resources,'markup private'),
markupPrivateEntry:(function(){
var r=pickRes(resources,'markup private');
return r?findEntry(entries,r.href,d.entry.name):null;})(),
sheetCount:descriptors.length});
var floorLabels=doc.texts.filter(function(t){
return !!floorKeyFromText(t.text);}).length;
var roomLabels=doc.texts.filter(function(t){
return isRoomText(t.text);}).length;
doc._score=floorLabels*10000+roomLabels*100+doc.texts.length*10+
Math.min(doc.segs.length,100000)/100+doc.polys.length/10;
sheets.push(doc);
});
if(!sheets.length)
throw new Error('No 2D graphics stream found in this DWF.');
/* Keep every section in file order. A DWF with one layout per floor
carries each plan in its own section, with its own paper, main
transform and markup transform: the Dimension for a plan must be
detected in that section's coordinates and written into that
section's markup resources. Choosing a single "best" sheet left
every other sheet untouched and threw small yellow squares far
from the plan on the chosen one. */
sheets.forEach(function(sh,i){
sh.sheetIndex=i;sh.sheetCount=sheets.length;
var pageTag=(sh.descriptor||'').match(/<[\w.:-]*Page\b[^>]*>/i);
sh.sheetName=pageTag?(attr(pageTag[0],'name')||''):'';});
var doc=sheets.slice().sort(function(a,b){return b._score-a._score;})[0];
sheets.forEach(function(sh){delete sh._score;});
doc.sheets=sheets;
if(sheets.length>1)
doc.warnings.push(sheets.length+
' sheets in file — each floor plan gets its Dimension on its own sheet.');
if(!(doc.markupEntry&&doc.objectDefEntry&&doc.markupPrivateEntry))
doc.warnings.push('No markup section in this file — it will be created on download.');
return doc;
}


/* ---- boundary refinement on the architectural plan ---- */
function wallLineMaps(segs,region){
var vMap={},hMap={};
segs.forEach(function(sg){
if(sg[0]<region.x0-5||sg[0]>region.x1+5||sg[1]<region.y0-5||sg[1]>region.y1+5)return;
if(Math.abs(sg[0]-sg[2])<0.6&&Math.abs(sg[1]-sg[3])>=4){
var kx=Math.round(sg[0]*1000)/1000;
(vMap[kx]=vMap[kx]||[]).push([Math.min(sg[1],sg[3]),Math.max(sg[1],sg[3])]);
}
if(Math.abs(sg[1]-sg[3])<0.6&&Math.abs(sg[0]-sg[2])>=4){
var ky=Math.round(sg[1]*1000)/1000;
(hMap[ky]=hMap[ky]||[]).push([Math.min(sg[0],sg[2]),Math.max(sg[0],sg[2])]);
}
});
return{v:vMap,h:hMap};
}
function unionCoverage(intervals,lo,hi){
var iv=[];
(intervals||[]).forEach(function(a){
var x=Math.max(lo,a[0]),y=Math.min(hi,a[1]);
if(y>x)iv.push([x,y]);
});
iv.sort(function(a,b){return a[0]-b[0];});
var u=0,cs=null,ce=null;
iv.forEach(function(a){
if(cs===null){cs=a[0];ce=a[1];}
else if(a[0]<=ce){ce=Math.max(ce,a[1]);}
else{u+=ce-cs;cs=a[0];ce=a[1];}
});
if(cs!==null)u+=ce-cs;
return u;
}
/* Snap a boundary edge that is clearly off the wall line (copied from the
area plan) onto the strong wall line beside it. Small offsets are left
alone so approved areas do not drift. Only a line covering at least 80%
of the edge counts, so a nearby inner face never pulls the boundary. */
function snapEdgesToWalls(pts,maps,u){u=u||1;
var out=pts.map(function(p){return{x:p.x,y:p.y};});
pts.forEach(function(p,i){
var q=pts[(i+1)%pts.length],axis=null,c,lo,hi;
if(Math.abs(p.x-q.x)<0.6&&Math.abs(p.y-q.y)>=22*u){axis='x';c=p.x;lo=Math.min(p.y,q.y);hi=Math.max(p.y,q.y);}
else if(Math.abs(p.y-q.y)<0.6&&Math.abs(p.x-q.x)>=22*u){axis='y';c=p.y;lo=Math.min(p.x,q.x);hi=Math.max(p.x,q.x);}
if(!axis)return;
var map=axis==='x'?maps.v:maps.h,best=null;
Object.keys(map).forEach(function(k){
var coord=parseFloat(k),off=Math.abs(coord-c);
if(off<0.15||off>0.6)return;
var cov=unionCoverage(map[k],lo,hi);
if(cov<(hi-lo)*0.8)return;
if(!best||cov>best.cov+2||(Math.abs(cov-best.cov)<=2&&off<Math.abs(best.coord-c)))
best={coord:coord,cov:cov};
});
if(best){out[i][axis]=best.coord;out[(i+1)%out.length][axis]=best.coord;}
});
return out;
}
/* A short step edge that protrudes past the outer wall face (e.g. the step
above the living area past the wall face) is moved onto the wall
line that continues along the building: full coverage of the step plus a
long collinear wall run on the building side. */
function snapStepEdgeToWall(pts,maps,u){u=u||1;
var out=pts.map(function(p){return{x:p.x,y:p.y};}),changed=false;
for(var i=0;i<pts.length;i++){
var p=pts[i],q=pts[(i+1)%pts.length];
var prev=pts[(i+pts.length-1)%pts.length],next=pts[(i+2)%pts.length];
var axis=null,c,lo,hi,dir,base;
if(Math.abs(p.x-q.x)<0.6&&Math.abs(p.y-q.y)>=8*u&&Math.abs(p.y-q.y)<=22*u&&
Math.abs(prev.y-p.y)<0.6&&Math.abs(next.y-q.y)<0.6){
axis='x';c=p.x;lo=Math.min(p.y,q.y);hi=Math.max(p.y,q.y);
var prevRun=p.x-prev.x,nextRun=next.x-q.x;
if(prevRun*nextRun<=0)continue;
dir=Math.sign(prevRun);
base=p.y; /* building side is beyond the longer adjacent run */
if(Math.abs(prevRun)<Math.abs(nextRun))base=q.y;
}else if(Math.abs(p.y-q.y)<0.6&&Math.abs(p.x-q.x)>=8*u&&Math.abs(p.x-q.x)<=22*u&&
Math.abs(prev.x-p.x)<0.6&&Math.abs(next.x-q.x)<0.6){
axis='y';c=p.y;lo=Math.min(p.x,q.x);hi=Math.max(p.x,q.x);
var prevRunY=p.y-prev.y,nextRunY=next.y-q.y;
if(prevRunY*nextRunY<=0)continue;
dir=Math.sign(prevRunY);
base=p.x;
if(Math.abs(prevRunY)<Math.abs(nextRunY))base=q.x;
}else continue;
var map=axis==='x'?maps.v:maps.h;
var extLo=base===lo?lo-100*u:hi,extHi=base===lo?lo:hi+100*u;
/* extension range is on the building side of the step base */
if(axis==='x'){extLo=(base===lo)?lo-100*u:hi;extHi=(base===lo)?lo:hi+100*u;}
var curExt=unionCoverage(map[Math.round(c*1000)/1000]||
map[Object.keys(map).filter(function(k){return Math.abs(parseFloat(k)-c)<0.6;})
.sort(function(a,b){return Math.abs(parseFloat(a)-c)-Math.abs(parseFloat(b)-c);})[0]],extLo,extHi);
var best=null;
Object.keys(map).forEach(function(k){
var coord=parseFloat(k),off=(coord-c)*dir;
if(off<8*u||off>22*u)return;
var cov=unionCoverage(map[k],lo,hi);
if(cov<(hi-lo)*0.9)return;
var ext=unionCoverage(map[k],extLo,extHi);
if(ext<50*u||ext<curExt*1.6)return;
if(!best||off<best.off)best={coord:coord,off:off};
});
if(best){
out[i][axis]=best.coord;out[(i+1)%out.length][axis]=best.coord;changed=true;
}
}
return{pts:out,changed:changed};
}
/* Exclude the empty area under the W.C. at the stairs (ground floor): the
boundary step beside the stairs is moved west onto the W.C. wall line, so
the empty rectangle below the W.C. is outside the boundary and the area. */
function excludeVoidUnderWC(pts,maps,texts,region,u){u=u||1;
var lift=texts.filter(function(t){
return t.x>=region.x0&&t.x<=region.x1&&t.y>=region.y0&&t.y<=region.y1&&
(isLiftText(t.text)||textMatches(t.text,RE_STAIR));})[0];
if(!lift)return{pts:pts,changed:false};
var wcs=texts.filter(function(t){
return t.x>=region.x0&&t.x<=region.x1&&t.y>=region.y0&&t.y<=region.y1&&
textMatches(t.text,RE_WC)&&pointInPoly(t,pts)&&
Math.hypot(t.x-lift.x,t.y-lift.y)<75*u;});
if(!wcs.length)return{pts:pts,changed:false};
var out=pts.map(function(p){return{x:p.x,y:p.y};});
for(var i=0;i<pts.length;i++){
var p=pts[i],q=pts[(i+1)%pts.length];
var prev=pts[(i+pts.length-1)%pts.length],next=pts[(i+2)%pts.length];
/* vertical step: top point p, bottom point q, long run east from prev
into p and long run west from q to next (south strip) */
if(Math.abs(p.x-q.x)>=0.6||p.y-q.y<10*u||p.y-q.y>20*u)continue;
if(Math.abs(prev.y-p.y)>=0.6||prev.x-p.x<40*u)continue;
if(Math.abs(next.y-q.y)>=0.6||q.x-next.x<40*u)continue;
var wc=null;
wcs.forEach(function(t){
if(t.x<p.x&&t.x>p.x-35*u&&t.y>p.y&&t.y<p.y+35*u)wc=t;
});
if(!wc)continue;
var best=null;
Object.keys(maps.v).forEach(function(k){
var coord=parseFloat(k);
if(coord<p.x-32*u||coord>p.x-8*u||coord>=wc.x)return;
var cov=unionCoverage(maps.v[k],q.y,p.y);
if(cov<(p.y-q.y)*0.6)return;
if(!best||coord>best.coord)best={coord:coord,cov:cov};
});
if(best){
out[i].x=best.coord;out[(i+1)%out.length].x=best.coord;
return{pts:out,changed:true};
}
}
return{pts:pts,changed:false};
}


function unionPolygons(polys,subtract){
var segs=[];
polys.forEach(function(poly){
for(var i=0;i<poly.length;i++){
var a=poly[i],b=poly[(i+1)%poly.length];
if(dist(a,b)>0.001)segs.push({a:a,b:b});
}
});
/* split every segment at crossings and at vertices lying on it */
var splitSegs=[];
segs.forEach(function(e){
var pts=[e.a,e.b],abx=e.b.x-e.a.x,aby=e.b.y-e.a.y,L2=abx*abx+aby*aby;
segs.forEach(function(o){
if(o===e)return;
[o.a,o.b].forEach(function(v){
var tt=((v.x-e.a.x)*abx+(v.y-e.a.y)*aby)/L2;
if(tt>0.001&&tt<0.999&&
Math.hypot(v.x-(e.a.x+abx*tt),v.y-(e.a.y+aby*tt))<0.05)pts.push(v);
});
var obx=o.b.x-o.a.x,oby=o.b.y-o.a.y;
var den=abx*oby-aby*obx;
if(Math.abs(den)<1e-9)return;
var t=((o.a.x-e.a.x)*oby-(o.a.y-e.a.y)*obx)/den;
var u=((o.a.x-e.a.x)*aby-(o.a.y-e.a.y)*abx)/den;
if(t>0.001&&t<0.999&&u>0.001&&u<0.999)
pts.push({x:e.a.x+abx*t,y:e.a.y+aby*t});
});
pts.sort(function(p,q){
return Math.hypot(p.x-e.a.x,p.y-e.a.y)-Math.hypot(q.x-e.a.x,q.y-e.a.y);});
for(var i=0;i<pts.length-1;i++)
if(dist(pts[i],pts[i+1])>0.001)splitSegs.push({a:pts[i],b:pts[i+1]});
});
/* keep only segments with union interior on exactly one side */
var seen={},kept=[];
splitSegs.forEach(function(e){
var ka=Math.round(e.a.x*20)+','+Math.round(e.a.y*20),
kb=Math.round(e.b.x*20)+','+Math.round(e.b.y*20);
var key=ka<kb?ka+'|'+kb:kb+'|'+ka;
if(seen[key])return;
seen[key]=1;
var mx=(e.a.x+e.b.x)/2,my=(e.a.y+e.b.y)/2;
var dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,L=Math.hypot(dx,dy);
var nx=-dy/L*0.02,ny=dx/L*0.02;
function insideAny(px,py){
var p={x:px,y:py};
if(subtract)return pointInPoly(p,polys[0])&&
!polys.slice(1).some(function(poly){return pointInPoly(p,poly);});
return polys.some(function(poly){return pointInPoly(p,poly);});
}
var left=insideAny(mx+nx,my+ny),right=insideAny(mx-nx,my-ny);
if(left===right)return;
kept.push(left?{a:e.a,b:e.b}:{a:e.b,b:e.a});
});
if(kept.length<4)return null;
var byStart={};
kept.forEach(function(e){
var k=Math.round(e.a.x*20)+','+Math.round(e.a.y*20);
(byStart[k]=byStart[k]||[]).push(e);});
var bestLoop=null;
kept.forEach(function(startE){
if(startE._used)return;
var loop=[],curE=startE,guard=0,closed=false;
while(curE&&!curE._used&&guard++<kept.length+5){
curE._used=true;loop.push(curE.a);
if(dist(curE.b,startE.a)<0.05){closed=true;break;}
var nk=Math.round(curE.b.x*20)+','+Math.round(curE.b.y*20);
var nexts=(byStart[nk]||[]).filter(function(e){return !e._used;});
if(nexts.length>1){
var inAng=Math.atan2(curE.b.y-curE.a.y,curE.b.x-curE.a.x);
nexts.sort(function(e1,e2){
function turn(e){
var a=Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x)-inAng;
while(a<=-Math.PI)a+=Math.PI*2;
while(a>Math.PI)a-=Math.PI*2;
return a;
}
return turn(e2)-turn(e1);
});
curE=nexts[0];
}else curE=nexts.length?nexts[0]:null;
}
if(closed&&loop.length>=4&&
(!bestLoop||polyArea(loop)>polyArea(bestLoop)))bestLoop=loop;
});
return bestLoop;
}
/* Remove a labelled exterior recess where a drawn wall separates the
recess from the enclosed rooms and its two sides return to the outline.
A local three-sided cut preserves adjacent closed rooms, unlike a cut
across the entire floor. Test all rotations of the wall geometry. */
function clipOutdoorRecess(pts,doc,region,u,openLewan){
var near=function(t){return t.x>=region.x0&&t.x<=region.x1&&t.y>=region.y0&&t.y<=region.y1;};
var inside=doc.texts.filter(function(t){return near(t)&&pointInPoly(t,pts);});
var outdoor=inside.filter(function(t){return openLewan?t===openLewan.label:isOutdoorText(t.text);});
var rooms=inside.filter(function(t){return isRoomText(t.text);});
if(!outdoor.length||!rooms.length)return null;
var B=bbox(pts),base=polyArea(pts),best=null,tol=Math.max(0.075,0.11*u);
var local=doc.segs.filter(function(s){return Math.min(s[0],s[2])>=B.x0-3*u&&
Math.max(s[0],s[2])<=B.x1+3*u&&Math.min(s[1],s[3])>=B.y0-3*u&&Math.max(s[1],s[3])<=B.y1+3*u;});
[{v:true,s:1},{v:true,s:-1},{v:false,s:1},{v:false,s:-1}].forEach(function(tr){
function T(p){return tr.v?{x:p.x,y:tr.s*p.y}:{x:p.y,y:tr.s*p.x};}
function F(p){return tr.v?{x:p.x,y:tr.s*p.y}:{x:tr.s*p.y,y:p.x};}
var ring=pts.map(T),bb=bbox(ring),ext=outdoor.map(T),inner=rooms.map(T),rows=new Map(),cols=new Map();
function collect(map,c,lo,hi){
var k=Math.round(c/tol),m=map.get(k);
if(!m){m={coord:c,len:0,intervals:[]};map.set(k,m);}
if(hi-lo>m.len){m.coord=c;m.len=hi-lo;}
m.intervals.push([lo,hi]);
}
local.forEach(function(s){
var a=T({x:s[0],y:s[1]}),b=T({x:s[2],y:s[3]});
var dx=Math.abs(b.x-a.x),dy=Math.abs(b.y-a.y);
if(dy<tol&&dx>0.8*u)collect(rows,(a.y+b.y)/2,Math.min(a.x,b.x),Math.max(a.x,b.x));
if(dx<tol&&dy>0.8*u)collect(cols,(a.x+b.x)/2,Math.min(a.y,b.y),Math.max(a.y,b.y));
});
var allCols=[...cols.values()].filter(function(c){return c.len>3*u;});
function ribEnd(x,y){
var end=-Infinity;
for(var i=0;i<ring.length;i++){
var a=ring[i],b=ring[(i+1)%ring.length];
if(x<Math.min(a.x,b.x)-1e-6||x>Math.max(a.x,b.x)+1e-6)continue;
if(Math.abs(a.x-b.x)<1e-6)end=Math.max(end,a.y,b.y);
else end=Math.max(end,a.y+(b.y-a.y)*(x-a.x)/(b.x-a.x));
}
return end>y+4*u?end:null;
}
ext.forEach(function(t){
var gardens=openLewan?openLewan.gardens.map(T).filter(function(g){
return g.y>t.y+4*u&&Math.abs(g.x-t.x)<75*u;
}):[];
if(openLewan&&!gardens.length)return;
var bases=[...rows.values()].filter(function(row){
return row.coord<t.y-4*u&&row.coord>t.y-65*u&&
unionCoverage(row.intervals,t.x-28*u,t.x+28*u)>19*u;
}).sort(function(a,b){return b.coord-a.coord;}).slice(0,24);
bases.forEach(function(row){
var y=row.coord, lhs=[],rhs=[];
allCols.forEach(function(c){
var x=c.coord;
if(Math.abs(x-t.x)<2*u||Math.abs(x-t.x)>150*u) return;
var top=ribEnd(x,y);
if(top===null||!pointInOrOn({x:x,y:y},ring,0.4*u))return;
var v=unionCoverage(c.intervals,y,top)/(top-y);
if(v<0.55||unionCoverage(c.intervals,y-0.6*u,y+2.8*u)<0.65*u||
unionCoverage(c.intervals,top-3*u,top+0.6*u)<0.65*u)return;
(x<t.x?lhs:rhs).push({x:x,v:v,len:top-y});
});
function sortRibs(a,b){return b.v-a.v||b.len-a.len;}
lhs.sort(sortRibs).slice(0,12).forEach(function(l){rhs.sort(sortRibs).slice(0,12).forEach(function(r){
var width=r.x-l.x;
if(width<9*u||inner.some(function(q){return q.x>l.x-0.3*u&&q.x<r.x+0.3*u&&q.y>y-0.3*u;}))return;
var h=unionCoverage(row.intervals,l.x,r.x)/width;
if(openLewan){
// For a garden-facing strip, distinguish the pair of wall
// faces from a single dimension line or a paving edge.
if(h<0.82||!gardens.some(function(g){return g.x>l.x-8*u&&g.x<r.x+8*u;}))return;
if(![...rows.values()].some(function(face){
var d=y-face.coord;
return d>=1.05*u&&d<=4.5*u&&unionCoverage(face.intervals,l.x,r.x)/width>=0.72;
}))return;
var lEnd=ribEnd(l.x,y),rEnd=ribEnd(r.x,y),front=(lEnd+rEnd)/2;
if(!Number.isFinite(front)||Math.abs(lEnd-rEnd)>1.8*u)return;
// Do not remove an enclosed room beside a garden. A second
// pair of wall faces along most of the front is enclosure.
var frontFaces=[...rows.values()].filter(function(face){
return Math.abs(front-face.coord)<=5*u&&unionCoverage(face.intervals,l.x,r.x)/width>=0.75;
});
if(frontFaces.some(function(a){return frontFaces.some(function(b){
var d=a.coord-b.coord;return d>=1.05*u&&d<=4.5*u;
});}))return;
}
if(h<0.71||unionCoverage(row.intervals,l.x,l.x+3*u)<1.25*u||
unionCoverage(row.intervals,r.x-3*u,r.x)<1.25*u)return;
var removed=ext.filter(function(q){return q.x>l.x&&q.x<r.x&&q.y>y;}).length;
var score=removed*7+h*5+2*(l.v+r.v)+Math.min((l.len+r.len)/u,100)*0.008;
if(best&&best.score>=score)return;
var left=clipHalf(ring,'x',l.x,true,true),right=clipHalf(ring,'x',r.x,false,true);
var mid=clipHalf(clipHalf(clipHalf(ring,'x',l.x,false,true),'x',r.x,true,true),'y',y,true,true);
var out=unionPolygons([left,mid,right].filter(function(p){return p.length>=3;}));
if(!out||polyArea(out)>base-10*u*u||polyArea(out)<base*0.57||inner.some(function(q){return !pointInOrOn(q,out,tol);}))return;
if(openLewan){
// If the same strip turns a corner, follow its paired wall
// faces to the drawn return, rather than stopping at a
// dimension line or at the label's nearest paving panel.
var trial=[];
[{end:l.x,sign:-1},{end:r.x,sign:1}].forEach(function(side){
var sx=side.end,sign=side.sign;
allCols.forEach(function(w){
var x=w.coord,d=(x-sx)*sign,span=r.x-l.x;
if(d<7*u||d>Math.min(60*u,span*.6))return;
var nearSegs=w.intervals.filter(function(iv){return iv[0]<y+.6*u&&iv[0]>y-1.4*u&&iv[1]>y+26*u&&iv[1]<y+90*u;});
nearSegs.forEach(function(iv){
var edge=iv[1],len=edge-y;
if(edge>bb.y1-5*u)return;
if(unionCoverage(row.intervals,Math.min(sx,x),Math.max(sx,x))<.84*d)return;
if(!allCols.some(function(face){
var delta=(face.coord-x)*sign;
return delta>=1.05*u&&delta<=4.5*u&&unionCoverage(face.intervals,y-1.6*u,edge-1.5*u)>=.72*len;
}))return;
var terminal=[...rows.values()].find(function(end){
return Math.abs(end.coord-edge)<.55*u&&unionCoverage(end.intervals,Math.min(sx,x),Math.max(sx,x))>=8*u;
});
if(!terminal||!terminal.intervals.some(function(seg){
var join=sign<0?seg[1]:seg[0];
return (join-x)*sign< -7*u&&(join-x)*sign> -35*u&&pointOnBoundary({x:join,y:edge},ring,.6*u);
}))return;
var lo=Math.min(x,sx),hi=Math.max(x,sx);
if(inner.some(function(q){return q.x>lo-.4*u&&q.x<hi+.4*u&&q.y>y-.4*u&&q.y<edge+.4*u;}))return;
var left=clipHalf(out,'x',lo,true,true),right=clipHalf(out,'x',hi,false,true);
var band=clipHalf(clipHalf(out,'x',lo,false,true),'x',hi,true,true);
var under=clipHalf(band,'y',y,true,true),over=clipHalf(band,'y',edge,false,true);
var next=unionPolygons([left,right,under,over].filter(function(p){return p.length>=3;}));
if(!next||polyArea(out)-polyArea(next)<8*u*u||polyArea(next)<base*.57)return;
if(!inner.every(function(q){return pointInOrOn(q,next,tol);}))return;
if(!trial.some(function(other){return Math.abs(polyArea(other)-polyArea(next))<.02*u*u;}))trial.push(next);
});
});
});
if(trial.length===1)out=trial[0];
}
var result=cleanPoly(out.map(F));
if(openLewan&&pointInPoly(openLewan.label,result))return;
if(signedArea(result)*signedArea(pts)<0)result.reverse();
best={pts:result,score:score};
});});
});
});
});
return best?best.pts:null;
}

/* Reconnect only actual, matching wall endpoints. Faces have to close in
the source geometry; never build a rectangle with four unrelated walls. */
function lineworkContours(segs, u){
if(segs.length>350000)return [];
var nodes=new Map(),edges=[],seen=new Set(),tol=0.05;
function node(x,y){
var key=Math.round(x/tol)+','+Math.round(y/tol), v=nodes.get(key);
if(!v){v={key:key,p:{x:x,y:y},out:[]};nodes.set(key,v);}
return v;
}
segs.forEach(function(s){
if(Math.hypot(s[2]-s[0],s[3]-s[1])<2*u)return;
var a=node(s[0],s[1]),b=node(s[2],s[3]);
if(a===b)return;
var key=a.key<b.key?a.key+'/'+b.key:b.key+'/'+a.key;
if(seen.has(key))return;seen.add(key);
var f={a:a,b:b},g={a:b,b:a};f.rev=g;g.rev=f;
a.out.push(f);b.out.push(g);edges.push(f,g);
});
nodes.forEach(function(v){
v.out.sort(function(a,b){return Math.atan2(a.b.p.y-v.p.y,a.b.p.x-v.p.x)-
Math.atan2(b.b.p.y-v.p.y,b.b.p.x-v.p.x);});
v.out.forEach(function(e,i){e.rev.next=v.out[(i+v.out.length-1)%v.out.length];});
});
var loops=[];
edges.forEach(function(e){
if(e.used)return;
var walk=[],f=e;
while(!f.used){f.used=true;walk.push(f.a.p);f=f.next;}
if(f!==e||walk.length<3||walk.length>300)return;
// Remove out-and-back spurs (e.g. partition lines ending at a door).
var stack=[];walk.concat([walk[0]]).forEach(function(pt){
if(stack.length>1&&pt===stack[stack.length-2])stack.pop();else stack.push(pt);});
if(stack[0]===stack[stack.length-1])stack.pop();
while(stack.length>3&&stack[1]===stack[stack.length-1]){stack.shift();stack.pop();}
if(new Set(stack).size!==stack.length)return;
var pts=cleanPoly(stack),b=bbox(pts);
if(pts.length>=4&&b.w>=7*u&&b.h>=7*u&&polyArea(pts)>=49*u*u)
loops.push({pts:pts,closed:true,linework:true});
});
return loops.sort(function(a,b){return polyArea(b.pts)-polyArea(a.pts);}).slice(0,240);
}

/* ---- contours with openings bridged ----
An outer wall stops at every door, garage opening and gate, so a floor
whose entrance sits in the outer wall has no closed loop at all and the
plan reads as "no confirmed floor boundary". Join dangling wall ends that
continue the same line across a gap of at most ~1.2 m, then walk loops
exactly as lineworkContours does. Only used on one floor's region, never
on a whole sheet. */
function bridgedContours(segs,u,gap){
if(segs.length>60000)return [];
var nodes=new Map(),edges=[],seen=new Set(),tol=0.05;
function node(x,y){
var key=Math.round(x/tol)+','+Math.round(y/tol), v=nodes.get(key);
if(!v){v={key:key,p:{x:x,y:y},out:[]};nodes.set(key,v);}
return v;
}
function link(a,b){
if(a===b)return;
var key=a.key<b.key?a.key+'/'+b.key:b.key+'/'+a.key;
if(seen.has(key))return;seen.add(key);
var f={a:a,b:b},g={a:b,b:a};f.rev=g;g.rev=f;
a.out.push(f);b.out.push(g);edges.push(f,g);
}
segs.forEach(function(s){
if(Math.hypot(s[2]-s[0],s[3]-s[1])<2*u)return;
link(node(s[0],s[1]),node(s[2],s[3]));
});
if(gap>0){
var dang=[];
nodes.forEach(function(v){if(v.out.length===1)dang.push(v);});
for(var i=0;i<dang.length;i++){
var d=dang[i];if(d.out.length!==1)continue;
var other=d.out[0].b.p,dx=d.p.x-other.x,dy=d.p.y-other.y,L=Math.hypot(dx,dy);
if(L<0.01)continue;dx/=L;dy/=L;
var best=null;
for(var j=0;j<dang.length;j++){
if(j===i)continue;
var e=dang[j];if(e.out.length!==1)continue;
var vx=e.p.x-d.p.x,vy=e.p.y-d.p.y,dist=Math.hypot(vx,vy);
if(dist<0.02||dist>gap)continue;
if((vx*dx+vy*dy)/dist<0.94)continue;
var o2=e.out[0].b.p,ex=e.p.x-o2.x,ey=e.p.y-o2.y,L2=Math.hypot(ex,ey);
if(L2<0.01)continue;
if((ex*-dx+ey*-dy)/L2<0.90)continue;
if(!best||dist<best.dist)best={e:e,dist:dist};
}
if(best)link(d,best.e);
}
}
nodes.forEach(function(v){
v.out.sort(function(a,b){return Math.atan2(a.b.p.y-v.p.y,a.b.p.x-v.p.x)-
Math.atan2(b.b.p.y-v.p.y,b.b.p.x-v.p.x);});
v.out.forEach(function(e,i){e.rev.next=v.out[(i+v.out.length-1)%v.out.length];});
});
var loops=[];
edges.forEach(function(e){
if(e.used)return;
var walk=[],f=e,guard=0;
while(!f.used&&guard++<400000){f.used=true;walk.push(f.a.p);f=f.next;}
if(f!==e||walk.length<3||walk.length>400)return;
var stack=[];walk.concat([walk[0]]).forEach(function(pt){
if(stack.length>1&&pt===stack[stack.length-2])stack.pop();else stack.push(pt);});
if(stack[0]===stack[stack.length-1])stack.pop();
while(stack.length>3&&stack[1]===stack[stack.length-1]){stack.shift();stack.pop();}
if(new Set(stack).size!==stack.length)return;
var pts=cleanPoly(stack),b=bbox(pts);
if(pts.length>=4&&b.w>=7*u&&b.h>=7*u&&polyArea(pts)>=49*u*u)
loops.push({pts:pts,closed:true,linework:true});
});
return loops.sort(function(a,b){return polyArea(b.pts)-polyArea(a.pts);}).slice(0,240);
}
function polygonSupported(pts,segs,u){
if(!pts||pts.length<3)return 0;
var b=bbox(pts),tol=Math.max(0.18,0.5*u);
var local=segs.filter(function(s){return Math.max(s[0],s[2])>=b.x0-tol&&
Math.min(s[0],s[2])<=b.x1+tol&&Math.max(s[1],s[3])>=b.y0-tol&&Math.min(s[1],s[3])<=b.y1+tol;});
var length=0,match=0;
for(var i=0;i<pts.length;i++){
var a=pts[i],q=pts[(i+1)%pts.length],L=dist(a,q),hits=[];
if(L<0.01)continue;
var x=(q.x-a.x)/L,y=(q.y-a.y)/L;
local.forEach(function(s){
if(Math.abs((s[0]-a.x)*y-(s[1]-a.y)*x)>tol||
Math.abs((s[2]-a.x)*y-(s[3]-a.y)*x)>tol)return;
var c=(s[0]-a.x)*x+(s[1]-a.y)*y,d=(s[2]-a.x)*x+(s[3]-a.y)*y;
hits.push([Math.min(c,d),Math.max(c,d)]);
});
length+=L;match+=unionCoverage(hits,0,L);
}
return length?match/length:0;
}
function pointInOrOn(p,pts,tol){
if(pointInPoly(p,pts))return true;
for(var i=0;i<pts.length;i++){
var a=pts[i],b=pts[(i+1)%pts.length],x=b.x-a.x,y=b.y-a.y,L=x*x+y*y;
var t=L?clamp(((p.x-a.x)*x+(p.y-a.y)*y)/L,0,1):0;
if(Math.hypot(p.x-a.x-t*x,p.y-a.y-t*y)<=tol)return true;
}
return false;
}
function geometryRegistration(src,dst,k,segs,u){
if(!src||!dst||src.length<3||dst.length<3||!Number.isFinite(k)||k<0.05||k>20)return null;
var a=bbox(src),b=bbox(dst),dx=b.cx-a.cx*k,dy=b.cy-a.cy*k;
if(Math.abs(a.w*k-b.w)>Math.max(3*u,b.w*0.18)||Math.abs(a.h*k-b.h)>Math.max(3*u,b.h*0.18))return null;
var trials=[{dx:dx,dy:dy}], keys=new Set();
src.slice(0,50).forEach(function(p){dst.slice(0,50).forEach(function(q){
var xx=q.x-p.x*k,yy=q.y-p.y*k;
if(Math.hypot(xx-dx,yy-dy)>Math.max(4*u,Math.min(b.w,b.h)*0.1))return;
var key=Math.round(xx*20)+','+Math.round(yy*20);
if(!keys.has(key)&&trials.length<80){keys.add(key);trials.push({dx:xx,dy:yy});}
});});
var local=segs.filter(function(s){return Math.max(s[0],s[2])>=b.x0-15*u&&
Math.min(s[0],s[2])<=b.x1+15*u&&Math.max(s[1],s[3])>=b.y0-15*u&&Math.min(s[1],s[3])<=b.y1+15*u;});
var best=null;
trials.forEach(function(t){
var pts=src.map(function(p){return{x:p.x*k+t.dx,y:p.y*k+t.dy};});
var support=polygonSupported(pts,local,u);
var score=support-Math.hypot(t.dx-dx,t.dy-dy)*0.001;
if(!best||score>best.score)best={k:k,dx:t.dx,dy:t.dy,support:support,score:score};
});
return best&&best.support>=0.55?best:null;
}
function placementAt(f,tr,region,sheetIndex,denom){
function map(p){return{x:p.x*tr.k+tr.dx,y:p.y*tr.k+tr.dy};}
var lift=f.lift?{x0:f.lift.x0*tr.k+tr.dx,y0:f.lift.y0*tr.k+tr.dy,
x1:f.lift.x1*tr.k+tr.dx,y1:f.lift.y1*tr.k+tr.dy,on:f.lift.on}:null;
return{pts:f.pts.map(map),holes:(f.holes||[]).map(function(h){return h.map(map);}),
lift:lift,region:region,sheetIndex:sheetIndex,scaleDenom:denom};
}
function inBox(p,b,t){
t=t||0;return p.x>=b.x0-t&&p.x<=b.x1+t&&p.y>=b.y0-t&&p.y<=b.y1+t;
}
/* ---- floor detection ---- */
var FLOOR_ORDER={'BASEMENT':0,'GROUND':1,'FIRST':2,'SECOND':3,'THIRD':4,'FOURTH':5,'FIFTH':6,'SIXTH':7,'SEVENTH':8,'EIGHTH':9,'NINTH':10,'TENTH':11,'ROOF':12};
function floorTitle(key){return key.charAt(0)+key.slice(1).toLowerCase()+' Floor';}
/* Some calculation drawings give a plain gross outline and separate
lettered deductions, with the corresponding written totals off the
plan. Use those source contours only after both the schedule and the
architectural linework independently confirm the same placement. */
function isCanopyText(s){
return /^\s*l\/gm\s*$/i.test(s)||textMatches(s,/\bCANOP(?:Y|IES)\b|(?:^|\s)(?:ال)?مظله(?:\s|$)/);
}
/* A table deduction can be a usable stair landing rather than a void.
Require a measured landing beside the verified shaft, consecutive
stair treads, and a doorway into the enclosed floor before keeping it. */
function isStairCorridor(q,shaft,floor,local,texts,u){
var tol=0.16*u;
if(texts.some(function(t){return (isOutdoorText(t.text)||textMatches(t.text,RE_VOID))&&pointInPoly(t,q);}))return false;
return [{v:true,x:1,y:1},{v:true,x:1,y:-1},{v:true,x:-1,y:1},{v:true,x:-1,y:-1},
{v:false,x:1,y:1},{v:false,x:1,y:-1},{v:false,x:-1,y:1},{v:false,x:-1,y:-1}].some(function(t){
function T(p){return t.v?{x:t.x*p.x,y:t.y*p.y}:{x:t.x*p.y,y:t.y*p.x};}
function F(p){return t.v?{x:t.x*p.x,y:t.y*p.y}:{x:t.y*p.y,y:t.x*p.x};}
var p=q.map(T),b=bbox(p),s=bbox(shaft.map(T));
if(b.w<8*u||b.w>30*u||b.h<19*u||b.h>76*u||b.h<b.w*1.3||
s.cx<=b.cx||Math.abs(s.y0-b.y0)>8*u||s.x0>b.x1+5*u||s.x0<b.x0+3*u||
b.y1-s.y1<7*u)return false;
var roofEdges=[],steps=[];
var top=p.filter(function(a){return Math.abs(a.y-b.y1)<tol;});
if(top.length!==2)return false;
var x0=Math.min(top[0].x,top[1].x),x1=Math.max(top[0].x,top[1].x);
local.forEach(function(l){
var a=T({x:l[0],y:l[1]}),c=T({x:l[2],y:l[3]});
if(Math.abs(a.y-b.y1)<tol&&Math.abs(c.y-b.y1)<tol)
roofEdges.push([Math.min(a.x,c.x),Math.max(a.x,c.x)]);
var span=Math.abs(a.y-c.y),x=(a.x+c.x)/2;
if(Math.abs(a.x-c.x)<tol&&span>=6*u&&span<=27*u&&
x>=b.x1-2*u&&x<=b.x1+68*u&&Math.max(a.y,c.y)>=b.y1-13*u&&
Math.min(a.y,c.y)<=b.y1+2*u)steps.push({x:x,lo:Math.min(a.y,c.y),hi:Math.max(a.y,c.y)});
});
var width=x1-x0,iv=roofEdges.map(function(a){return[Math.max(a[0],x0),Math.min(a[1],x1)];})
.filter(function(a){return a[1]-a[0]>0.25*u;}).sort(function(a,b){return a[0]-b[0];});
if(width<8*u||iv.length<2||iv[0][0]>x0+2*u||unionCoverage(iv,x0,x1)<0.23*width)return false;
var end=iv[0][1],door=null;
for(var i=1;i<iv.length;i++){
var gap=iv[i][0]-end;
if(gap>=5*u&&gap<=15*u)door={x:(iv[i][0]+end)/2,y:b.y1+3.5*u};
end=Math.max(end,iv[i][1]);
}
if(!door||end<x1-2*u||!pointInPoly(F(door),floor))return false;
return steps.some(function(line){
var xx=steps.filter(function(c){return Math.abs(c.lo-line.lo)<tol&&Math.abs(c.hi-line.hi)<tol;})
.map(function(c){return c.x;}).sort(function(a,b){return a-b;})
.filter(function(x,i,a){return !i||x-a[i-1]>tol;});
for(var i=0;i<xx.length-4;i++){
var pitch=xx[i+1]-xx[i];
if(pitch>=1.2*u&&pitch<=4.5*u&&[2,3,4].every(function(z){return Math.abs(xx[i+z]-xx[i+z-1]-pitch)<tol;}))return true;
}
return false;
});
});
}
/* Carve a labelled canopy open to the building edge. Follow the two
horizontal faces of a stepped wall and the two connecting returns,
with drawn endpoints at the corners, never across a room or landing. */
function trimSteppedCanopy(pts,label,segs,rooms,u,keep){
var best=null,tol=Math.max(0.07,0.12*u),base=polyArea(pts);
[{vertical:true,s:1},{vertical:true,s:-1},{vertical:false,s:1},{vertical:false,s:-1}].forEach(function(tr){
[1,-1].forEach(function(mirror){
function T(p){return tr.vertical?{x:mirror*p.x,y:tr.s*p.y}:{x:mirror*p.y,y:tr.s*p.x};}
function F(p){return tr.vertical?{x:mirror*p.x,y:tr.s*p.y}:{x:tr.s*p.y,y:mirror*p.x};}
var pp=pts.map(T),B=bbox(pp),t=T(label),protectedPts=rooms.concat(keep||[]).map(T),h=[],v=[];
segs.forEach(function(s){
var a=T({x:s[0],y:s[1]}),b=T({x:s[2],y:s[3]});
if(Math.abs(a.y-b.y)<tol&&Math.abs(a.x-b.x)>=3*u&&Math.abs(a.y-t.y)<68*u&&
Math.min(a.x,b.x)<t.x+65*u&&Math.max(a.x,b.x)>t.x-100*u)h.push({n:(a.y+b.y)/2,l:Math.min(a.x,b.x),r:Math.max(a.x,b.x)});
if(Math.abs(a.x-b.x)<tol&&Math.abs(a.y-b.y)>=2*u&&Math.abs(a.x-t.x)<105*u&&
Math.min(a.y,b.y)<t.y+55*u&&Math.max(a.y,b.y)>t.y-68*u)v.push({n:(a.x+b.x)/2,l:Math.min(a.y,b.y),r:Math.max(a.y,b.y)});
});
function covered(lines,c,lo,hi){return unionCoverage(lines.filter(function(x){return Math.abs(c-x.n)<tol;})
.map(function(x){return[x.l,x.r];}),lo,hi)/Math.max(0.01,hi-lo);}
for(var i=0;i<pp.length;i++){
var a=pp[i],b=pp[(i+1)%pp.length];
if(Math.abs(a.x-b.x)>tol||a.x>=t.x-6*u||a.x<t.x-90*u)continue;
var x0=a.x,ey1=Math.max(a.y,b.y),ey0=Math.min(a.y,b.y);
if(ey1<t.y-2*u||ey0>t.y-7*u)continue;
h.forEach(function(p){
if(Math.abs(p.l-x0)>tol||p.n<ey0+u||p.n>t.y-5*u||p.r>t.x+18*u||p.r<x0+8*u)return;
var x1=p.r;
h.forEach(function(q){
if(Math.abs(q.l-x1)>tol||q.r<t.x+7*u||q.r>t.x+80*u||q.n>p.n-5*u||q.n<p.n-50*u)return;
var x2=q.r,Y=B.y1+0.1*u,outer=null;
for(var j=0;j<pp.length;j++){
var c=pp[j],d=pp[(j+1)%pp.length];
if(Math.abs(c.x-d.x)<tol||x2<Math.min(c.x,d.x)-tol||x2>Math.max(c.x,d.x)+tol)continue;
var yy=c.y+(d.y-c.y)*(x2-c.x)/(d.x-c.x);
if(yy>t.y+5*u&&(outer===null||yy>outer))outer=yy;
}
if(outer===null||outer-q.n>120*u)return;
var mid=covered(v,x1,q.n,p.n),rib=covered(v,x2,q.n,outer);
if(mid<0.82||rib<0.67||!v.some(function(r){return Math.abs(r.n-x2)<tol&&Math.abs(r.l-q.n)<tol;}))return;
function box(xa,xb,y){return[{x:xa,y:y},{x:xb,y:y},{x:xb,y:Y},{x:xa,y:Y}];}
var aa=box(x0-0.1*u,x1,p.n),bb=box(x1,x2,q.n);
if(protectedPts.some(function(p){return pointInPoly(p,aa)||pointInPoly(p,bb);})){
return;
}
var trimmed=unionPolygons([pp,aa,bb],true);
if(!trimmed||pointInPoly(t,trimmed)||polyArea(trimmed)<base*0.62||
protectedPts.some(function(p){return pointInPoly(p,pp)&&!pointInOrOn(p,trimmed,tol);}))return;
var score=mid+rib+Math.min((q.r-p.l)/(55*u),1)*0.16;
if(!best||score>best.score)best={pts:cleanPoly(trimmed.map(F)),score:score};
});
});
}
});
});
return best?best.pts:null;
}

function schedulePair(f,label,doc,outlines){
var u=label.u,unit=label.scaleDenom*label.scaleDenom/1e6,r=label._region;
var tx=doc.texts.filter(function(t){return t.x>=label.x-132*u&&t.x<=label.x+20*u&&
t.y<label.y-15*u&&t.y>=label.y-137*u;});
function number(s){var m=String(s).match(/^\s*(\d{1,5}\.\d\d)\s*$/);return m?+m[1]:NaN;}
var totals=[], aValues=[];
tx.forEach(function(t){
var s=t.text.trim().toUpperCase();
var dst=/^TOTAL[. ]*$/.test(s)?totals:/^A\)$/.test(s)?aValues:null;
if(dst)tx.forEach(function(p){
var a=number(p.text);
if(a>0&&p.x>t.x+10*u&&p.x<t.x+110*u&&Math.abs(p.y-t.y)<=4.2*u)dst.push(a);
});
});
if(totals.length<2||!aValues.length||!tx.some(function(t){return /\d\.\d\d\s*[xX×]\s*\d/.test(t.text);}))return null;
function agrees(a,b){return Math.abs(a-b)<=Math.max(0.055,b*0.0006);}
var geometries=[], seen=new Set();
outlines.forEach(function(p){
if(p._rawBbox&&!inBox({x:p._rawBbox.cx,y:p._rawBbox.cy},r)||p.pts.length>48)return;
var pts=cleanPoly(p.pts), b=bbox(pts),m2=polyArea(pts)*unit;
if(pts.length<4||m2<0.6||!pts.every(function(q){return inBox(q,r);}))return;
var tag=[b.x0,b.x1,b.y0,b.y1,m2].map(function(n){return Math.round(n*35);}).join(',');
if(seen.has(tag))return;seen.add(tag);
geometries.push({pts:pts,b:b,m2:m2,linework:!!p.linework});
});
var gross=geometries.filter(function(g){return g.m2>=32&&g.b.w>40*u&&g.b.h>40*u&&
totals.some(function(a){return agrees(g.m2,a);});});
var archRegion=f.region, k=label.scaleDenom/f.scaleDenom, au=100/f.scaleDenom, ranked=[];
if(!(k>0.05&&k<20)||!archRegion)return null;
var local=doc.segs.filter(function(s){return Math.max(s[0],s[2])>=archRegion.x0&&Math.min(s[0],s[2])<=archRegion.x1&&
Math.max(s[1],s[3])>=archRegion.y0&&Math.min(s[1],s[3])<=archRegion.y1&&Math.hypot(s[2]-s[0],s[3]-s[1])>=2*au;});
var archRooms=doc.texts.filter(function(t){return inBox(t,archRegion)&&isRoomText(t.text);});
if(archRooms.length<2)return null;
var v=new Map(),h=new Map();
function lineTo(map,coord,start,end){
var n=Math.round(coord/(0.085*au)), old=map.get(n),len=end-start;
if(!old){old={n:coord,len:len,iv:[]};map.set(n,old);}
if(len>old.len){old.n=coord;old.len=len;}old.iv.push([start,end]);
}
local.forEach(function(s){
if(Math.abs(s[0]-s[2])<0.12*au&&Math.abs(s[1]-s[3])>8*au)lineTo(v,s[0],Math.min(s[1],s[3]),Math.max(s[1],s[3]));
if(Math.abs(s[1]-s[3])<0.12*au&&Math.abs(s[0]-s[2])>8*au)lineTo(h,s[1],Math.min(s[0],s[2]),Math.max(s[0],s[2]));
});
var old=bbox(f.pts), pad=75*au;
function offsets(g,axis,lines){
var votes=new Map();
for(var i=0;i<g.pts.length;i++){
var a=g.pts[i],b=g.pts[(i+1)%g.pts.length],z=axis==='x'?'y':'x',len=Math.abs(b[z]-a[z])*k;
if(len<8*au||Math.abs(b[axis]-a[axis])*k>0.15*au)continue;
lines.forEach(function(o){
if(o.n<old[axis+'0']-pad||o.n>old[axis+'1']+pad)return;
var s=o.n-a[axis]*k, q=Math.round(s/(0.16*au));
var ivLo=axis==='x'?old.y0:old.x0,ivHi=axis==='x'?old.y1:old.x1;
var weight=Math.min(len,unionCoverage(o.iv,ivLo-pad,ivHi+pad));
if(weight<4*au)return;
var p=votes.get(q);
if(!p){p={d:s,score:0,strongest:0};votes.set(q,p);}
p.score+=weight;
if(p.strongest<weight){p.d=s;p.strongest=weight;}
});
}
return Array.from(votes.values()).sort(function(a,b){return b.score-a.score;}).slice(0,18);
}
gross.slice(0,12).forEach(function(g){
var ls=doc.texts.filter(function(t){return /^[A-Z]$/.test(t.text.trim())&&inBox(t,g.b)&&pointInPoly(t,g.pts);});
var deductions=[],dedup=new Set(), markedA=null, ambiguous=false;
ls.forEach(function(t){
var name=t.text.trim();
var opt=geometries.filter(function(q){return q.m2<g.m2*0.38&&inBox(t,q.b)&&pointInPoly(t,q.pts)&&
q.pts.every(function(p){return pointInOrOn(p,g.pts,0.06*u);})&&
(name!=='A'||aValues.some(function(a){return agrees(q.m2,a);}));})
.sort(function(a,b){return a.linework-b.linework||a.m2-b.m2;});
if(!opt.length){if(name==='A')ambiguous=true;return;}
var q=opt[0];
if(name==='A'){
if(markedA&&markedA!==q)ambiguous=true;
markedA=q;
}
if(!dedup.has(q)){dedup.add(q);deductions.push(q);}
});
if(ambiguous||!markedA||!totals.some(function(a){return agrees(deductions.reduce(function(sum,q){return sum+q.m2;},0),a);}))return;
function map(dx,dy,p){return{x:p.x*k+dx,y:p.y*k+dy};}
var xs=offsets(g,'x',v),ys=offsets(g,'y',h),match=[];
xs.forEach(function(x){ys.forEach(function(y){
var mapped=g.pts.map(function(p){return map(x.d,y.d,p);});
if(!mapped.every(function(p){return inBox(p,archRegion,4*au);}))return;
var cov=polygonSupported(mapped,local,au);
if(cov<0.72)return;
var rooms=archRooms.filter(function(t){return pointInPoly(t,mapped);}).length;
if(rooms<2)return;
match.push({dx:x.d,dy:y.d,score:cov+Math.min(rooms,20)*0.001,cov:cov});
});});
match.sort(function(a,b){return b.score-a.score;});
var m=match[0];if(!m)return;
if(match.some(function(o){return Math.hypot(o.dx-m.dx,o.dy-m.dy)>2.3*au&&o.score>m.score-0.028;}))return;
var b=markedA.b, ra=polyArea(markedA.pts)/(b.w*b.h);
if(ra<0.98||b.w<7*u||b.h<7*u||b.w>35*u||b.h>35*u||b.w/b.h>1.45||b.h/b.w>1.45)return;
var cut=g.pts,holes=[],keep=[];
function toArch(p){return map(m.dx,m.dy,p);}
var original=g.pts.map(toArch),bboxNow=bbox(original);
var detail=doc.segs.filter(function(s){return Math.max(s[0],s[2])>=bboxNow.x0-4*au&&Math.min(s[0],s[2])<=bboxNow.x1+4*au&&
Math.max(s[1],s[3])>=bboxNow.y0-4*au&&Math.min(s[1],s[3])<=bboxNow.y1+4*au;});
var shaft=markedA.pts.map(toArch);
for(var i=0;i<deductions.length;i++){
var q=deductions[i];if(q===markedA)continue;
var proj=q.pts.map(toArch);
var YES=isStairCorridor(proj,shaft,original,detail,doc.texts,au);
if(YES){
keep=keep.concat(proj);continue;
}
if(q.pts.every(function(t){return pointInPoly(t,cut)&&!pointOnBoundary(t,cut,0.05*u);}))holes.push(q.pts);
else{
var next=unionPolygons([cut,q.pts],true);
if(!next||!agrees((polyArea(cut)-polyArea(next))*unit,q.m2))return;
cut=cleanPoly(next);
}
}
var arch=cut.map(toArch);
var covers=doc.texts.filter(function(t){return isCanopyText(t.text)&&pointInPoly(t,arch);});
for(var j=0;j<covers.length;j++){
var trimmed=trimSteppedCanopy(arch,covers[j],detail,archRooms,au,keep);
if(trimmed)arch=trimmed;
}
var archHoles=holes.map(function(hole){return hole.map(function(p){return map(m.dx,m.dy,p);});});
if(archRooms.some(function(t){return pointInPoly(t,original)&&
(!pointInPoly(t,arch)||archHoles.some(function(hole){return pointInPoly(t,hole);}));}))return;
var outdoors=doc.texts.filter(function(t){return inBox(t,archRegion)&&isOutdoorText(t.text)&&
pointInPoly(t,arch)&&!archHoles.some(function(hole){return pointInPoly(t,hole);});});
if(outdoors.length)return;
var lo=map(m.dx,m.dy,{x:b.x0,y:b.y0}),hi=map(m.dx,m.dy,{x:b.x1,y:b.y1});
var lift={x0:lo.x,y0:lo.y,x1:hi.x,y1:hi.y,on:f.key!=='GROUND'&&f.key!=='BASEMENT'};
if(polygonSupported(markedA.pts.map(function(p){return map(m.dx,m.dy,p);}),local,au)<0.65)return;
var floor={pts:arch,holes:archHoles,lift:lift};
if(!dimensionPolygon(floor).length||boundaryProblems(arch,archRegion,f.scaleDenom).length)return;
ranked.push({floor:floor,placement:placementAt(floor,{k:1/k,dx:-m.dx/k,dy:-m.dy/k},r,doc.sheetIndex||0,label.scaleDenom),
score:m.score,shaft:lift,offset:{x:(lo.x-bboxNow.x0)/au,y:(lo.y-bboxNow.y0)/au},priorOffsetX:(lo.x-old.x0)/au});
});
ranked.sort(function(a,b){return b.score-a.score;});
return ranked[0]||null;
}
function pointOnBoundary(p,pts,tol){
for(var i=0;i<pts.length;i++){
var a=pts[i],b=pts[(i+1)%pts.length],dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy;
if(!l)continue;
var d=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/l,0,1);
if(Math.hypot(p.x-a.x-d*dx,p.y-a.y-d*dy)<=tol)return true;
}
return false;
}

/* Validate a dimensioned area schedule against the two drawings. The
schedule checks dimensions; it does not supply invented wall positions. */
function pairedDimensionedPlan(pts,area,placement,doc,archRegion,u,denom){
if(!area||!placement||Math.abs(area.scaleDenom-denom)>0.001)return null;
var rb=placement.region, layer=doc.texts.filter(function(t){return t.x>=area.x-240*u&&t.x<=area.x+126*u&&t.y<=area.y+10*u&&t.y>=area.y-103*u;});
var schedule=layer.some(function(t){return /^DEDUCTION AREA$/i.test(t.text.trim());});
if(!schedule)return null;
var num=function(t){return /^\s*\d{1,4}\.\d{2}\s*$/.test(t.text)?parseFloat(t.text):NaN;};
function row(a){
var ns=layer.filter(function(t){return t.x>a.x+3*u&&t.x<a.x+112*u&&Math.abs(t.y-a.y)<1.1*u&&Number.isFinite(num(t));})
.sort(function(t,v){return t.x-v.x;});
if(ns.length!==3)return null;
var vals=ns.map(num);
return Math.abs(vals[0]*vals[1]-vals[2])<=0.012?vals:null;
}
var widthRows=layer.filter(function(t){return /^X$/i.test(t.text.trim());}).map(function(t){
return row({x:t.x-25*u,y:t.y});}).filter(function(v){return v&&v[0]>4&&v[1]>4;});
var shafts=layer.filter(function(t){return isLiftText(t.text)||t.text.trim()==='lwu]';}).map(function(t){return row(t)||row({x:t.x,y:t.y-2.45*u});})
.filter(function(v){return v&&v[0]>=0.9&&v[0]<=3&&v[1]>=0.9&&v[1]<=3;});
var frame=bbox(pts),d={x:placement.dx,y:placement.dy};
// For a separated roof/terrace, a large parcel outline may still win
// the generic contour search. Use a matching dimensioned, hatched strip
// only if the continuous calc edges agree and the arch has its walls.
var factor=1000/denom, gross=polyArea(pts)/(factor*factor);
var relevant=doc.segs.filter(function(s){return Math.min(s[0],s[2])>=rb.x0-7*u&&Math.max(s[0],s[2])<=rb.x1+7*u&&
Math.min(s[1],s[3])>=rb.y0&&Math.max(s[1],s[3])<=rb.y1;});
function asRect(a,b,c,e){return[{x:a,y:c},{x:b,y:c},{x:b,y:e},{x:a,y:e}];}
function regs(poly,dx,dy){return poly.map(function(p){return{x:p.x+dx,y:p.y+dy};});}
var exact=null;
widthRows.forEach(function(v){
if(v[2]<30||v[2]>gross*0.92||v[2]<gross*0.45)return;
var edges=relevant.filter(function(s){return Math.abs(s[1]-s[3])<0.07*u&&Math.abs(Math.abs(s[0]-s[2])-v[0]*factor)<0.16*u;});
edges.forEach(function(a){edges.forEach(function(b){
var left=Math.min(a[0],a[2]),right=Math.max(a[0],a[2]),low=a[1],high=b[1];
if(Math.abs(high-low-v[1]*factor)>0.14*u||Math.abs(left-Math.min(b[0],b[2]))>0.15*u)return;
var cp=asRect(left,right,low,high);
if(polygonSupported(cp,relevant,u)<0.90)return;
var hatch=relevant.filter(function(s){var dx=s[2]-s[0],dy=s[3]-s[1];
return Math.abs(dx)>7*u&&Math.abs(Math.abs(dx)-Math.abs(dy))<0.14*u&&
Math.min(s[0],s[2])>=left-0.15*u&&Math.max(s[0],s[2])<=right+0.15*u&&
Math.min(s[1],s[3])>=low-0.15*u&&Math.max(s[1],s[3])<=high+0.15*u;});
if(hatch.length<8)return;
var ap=regs(cp,-d.x,-d.y),arc=doc.texts.filter(function(t){return isRoomText(t.text)&&pointInPoly(t,ap);});
if(arc.length<3||doc.texts.some(function(t){return textMatches(t.text,RE_OPEN_ROOF)&&pointInPoly(t,ap);})||
polygonSupported(ap,doc.segs,u)<0.72)return;
if(Math.abs(left-d.x-frame.x0)>12*u||Math.abs(high-d.y-frame.y1)>12*u)return;
exact={arch:ap,calc:cp};
});});
});
if(exact)pts=exact.arch;
// A calculation deduction at the outside face is not an indoor stair
// corridor. Require the labelled recess on the calculation plan and
// the actual three walls and repeated stair treads in the architecture.
var entry=false;
var stepRows=layer.filter(function(t){return t.text.trim()==='lugR';})
.map(function(t){return row(t)||row({x:t.x,y:t.y-2.45*u});}).filter(Boolean);
var archBox=bbox(pts), yEdge=archBox.y0;
if(archBox.w>40*u&&stepRows.length){
var calcOuter=yEdge+d.y;
var marks=doc.texts.filter(function(t){return /^[B-Z]$/.test(t.text.trim())&&t.y>=calcOuter-0.5*u&&t.y<=calcOuter+32*u&&
t.x>=archBox.x0+d.x&&t.x<=archBox.x1+d.x;});
var reasons=[];
stepRows.forEach(function(v){
if(v[0]<1.4||v[0]>4||v[1]<0.9||v[1]>3)return;
var w=v[0]*factor,h=v[1]*factor;
relevant.forEach(function(s){
if(Math.abs(s[1]-s[3])>0.09*u||Math.abs(Math.abs(s[0]-s[2])-w)>0.17*u||Math.abs(s[1]-calcOuter-h)>0.27*u)return;
var left=Math.min(s[0],s[2]),right=Math.max(s[0],s[2]);
if(!marks.some(function(t){return t.x>=left-8*u&&t.x<=right+14*u&&Math.abs(t.y-(calcOuter+h/2))<8*u;}))return;
var calcRect=asRect(left,right,s[1]-h,s[1]);
if(polygonSupported(calcRect,relevant,u)<0.84)return;
var lo=left-d.x,hi=right-d.x, top=yEdge+h, recess=asRect(lo,hi,yEdge,top);
if(doc.texts.some(function(t){return isRoomText(t.text)&&pointInPoly(t,recess);}))return;
if(polygonSupported(recess,doc.segs,u)<0.87)return;
var stairs=new Set();
doc.segs.forEach(function(e){
if(Math.abs(e[1]-e[3])>0.07*u||e[1]<=yEdge+1*u||e[1]>=top-1*u||
Math.abs(Math.min(e[0],e[2])-lo)>0.36*u||Math.abs(Math.max(e[0],e[2])-hi)>0.36*u)return;
stairs.add(Math.round(e[1]/(0.25*u)));
});
if(stairs.size<2)return;
var walk=[],cut=false;
for(var i=0;i<pts.length;i++){
var a=pts[i],b=pts[(i+1)%pts.length];walk.push(a);
if(Math.abs(a.y-yEdge)>0.07*u||Math.abs(b.y-yEdge)>0.07*u||
lo<=Math.min(a.x,b.x)||hi>=Math.max(a.x,b.x))continue;
var one=a.x<b.x?lo:hi,two=a.x<b.x?hi:lo;
walk.push({x:one,y:yEdge},{x:one,y:top},{x:two,y:top},{x:two,y:yEdge});cut=true;
}
if(cut&&Math.abs(polyArea(pts)-polyArea(walk)-(hi-lo)*h)<0.1*u*u)reasons.push(walk);
});
});
if(reasons.length===1){pts=reasons[0];entry=true;}
}
var shaft=null,calcShaft=null;
if(shafts.length){
var cb=bbox(regs(pts,d.x,d.y));
var markers=doc.texts.filter(function(t){return (t.text.trim()==='A'||t.text.trim()==='lwu]'||isLiftText(t.text))&&
t.x>cb.x0&&t.x<cb.x1&&t.y>cb.y0&&t.y<cb.y1;});
function boxes(segs,w,h,bounds,arch){
var hs=[], seen=new Set(), out=[];
segs.forEach(function(s){
if(Math.abs(s[1]-s[3])>0.07*u)return;
var x0=Math.min(s[0],s[2]),x1=Math.max(s[0],s[2]),y=s[1];
if(Math.abs(x1-x0-w)>0.19*u||x0<bounds.x0-0.16*u||x1>bounds.x1+0.16*u||y<bounds.y0-0.16*u||y>bounds.y1+0.16*u)return;
var key=[x0,x1,y].map(function(v){return Math.round(v*16/u);}).join(',');
if(!seen.has(key)){seen.add(key);hs.push([x0,x1,y]);}
});
function accept(x0,x1,y0,y1,tol){
if(y0<bounds.y0-0.16*u||y1>bounds.y1+0.16*u)return;
var p=asRect(x0,x1,y0,y1);
if(polygonSupported(p,segs,u)>=tol)out.push(bbox(p));
}
hs.forEach(function(a){hs.forEach(function(b){
if(Math.abs(a[0]-b[0])>0.14*u||Math.abs(a[1]-b[1])>0.14*u||Math.abs(b[2]-a[2]-h)>0.19*u)return;
accept(a[0],a[1],a[2],b[2],0.92);
});});
if(arch)hs.forEach(function(a){
// Architect drawings break one shaft wall at the lift door.
// Take the opposite wall and the full perpendicular wall (not
// a paint hatch), then verify that the remaining edges agree.
segs.forEach(function(s){
if(Math.abs(s[0]-s[2])>0.07*u||Math.min(Math.abs(s[0]-a[0]),Math.abs(s[0]-a[1]))>0.08*u)return;
var y0=Math.min(s[1],s[3]),y1=Math.max(s[1],s[3]);
if(Math.abs(y1-y0-h)>0.19*u||Math.min(Math.abs(a[2]-y0),Math.abs(a[2]-y1))>0.08*u)return;
accept(a[0],a[1],y0,y1,0.73);
});
});
return out;
}
var paired=[];
shafts.forEach(function(v){
var w=v[0]*factor,h=v[1]*factor;
boxes(relevant,w,h,cb).forEach(function(c){
var marker=markers.map(function(t){return Math.hypot(c.cx-t.x,c.cy-t.y);}).sort(function(a,b){return a-b;})[0];
if(!(marker<27*u))return;
var q={x0:c.x0-d.x-3.5*u,x1:c.x1-d.x+3.5*u,y0:c.y0-d.y-3.5*u,y1:c.y1-d.y+3.5*u};
var local=doc.segs.filter(function(s){return Math.max(s[0],s[2])>=q.x0&&Math.min(s[0],s[2])<=q.x1&&
Math.max(s[1],s[3])>=q.y0&&Math.min(s[1],s[3])<=q.y1;});
boxes(local,w,h,q,true).forEach(function(a){
if(!pointInPoly({x:a.cx,y:a.cy},pts))return;
paired.push({a:a,c:c,rank:marker+2*Math.hypot(a.cx-c.cx+d.x,a.cy-c.cy+d.y)});
});
});
});
paired.sort(function(a,b){return a.rank-b.rank;});
if(paired.length&&!paired.some(function(p){return p.rank<paired[0].rank+1.3*u&&Math.hypot(p.a.cx-paired[0].a.cx,p.a.cy-paired[0].a.cy)>0.4*u;})){
shaft=paired[0].a;calcShaft=paired[0].c;
// Both copies carry the exact architectural area. Centre that same
// size on the surveyed calculation square (plot quantisation may differ).
calcShaft.x0=calcShaft.cx-shaft.w/2;calcShaft.x1=calcShaft.cx+shaft.w/2;
calcShaft.y0=calcShaft.cy-shaft.h/2;calcShaft.y1=calcShaft.cy+shaft.h/2;
}
}
return {pts:pts,exact:exact,entry:entry,lift:shaft,calcLift:calcShaft,shaftExpected:!!shafts.length};
}
/* One DWF Model sheet can be a horizontal plot of many separate frames.
The panel count comes from closed border runs, not from title count. */
function planInventory(doc,labels){
var p=doc.paper||{},h=p.h||0,w=p.w||0,y0=p.y0||0;
var groups=new Map(),frames=[];
if(h&&w>h*1.7)doc.segs.forEach(function(s){
if(Math.abs(s[1]-s[3])>0.065||Math.abs(s[0]-s[2])<h*0.43)return;
var x0=Math.min(s[0],s[2]),x1=Math.max(s[0],s[2]),y=s[1];
if(y>y0+h*0.21&&y<y0+h*0.79)return;
var key=Math.round(x0*8)+','+Math.round(x1*8),g=groups.get(key);
if(!g){g={x0:x0,x1:x1,y0:y,y1:y};groups.set(key,g);}
g.y0=Math.min(g.y0,y);g.y1=Math.max(g.y1,y);
});
var candidates=Array.from(groups.values()).filter(function(r){return r.y1-r.y0>h*0.63;});
if(candidates.length<260){
var uprights=doc.segs.filter(function(s){return Math.abs(s[0]-s[2])<0.065&&Math.abs(s[1]-s[3])>h*0.62;});
candidates=candidates.filter(function(r){
return [r.x0,r.x1].every(function(x){return uprights.some(function(s){return Math.abs(s[0]-x)<0.18&&
Math.abs(Math.min(s[1],s[3])-r.y0)<0.9&&Math.abs(Math.max(s[1],s[3])-r.y1)<0.9;});});
}).sort(function(a,b){return (b.x1-b.x0)-(a.x1-a.x0);});
candidates.forEach(function(r){
if(!frames.some(function(f){return Math.min(f.x1,r.x1)-Math.max(f.x0,r.x0)>0.22*Math.min(f.x1-f.x0,r.x1-r.x0);}))frames.push(r);
});
}
frames.sort(function(a,b){return a.x0-b.x0;});
if(frames.length<2)frames=[{x0:-Infinity,x1:Infinity,y0:-Infinity,y1:Infinity}];
return frames.map(function(r,i){
var ls=labels.filter(function(l){return inBox(l,r);});
var tx=doc.texts.filter(function(t){return inBox(t,r)&&!/^%%/.test(t.text.trim());});
var areaRole=ls.some(function(l){return l.isArea;})||tx.some(function(t){return /^ROOF FLOOR AREA PLAN$/i.test(t.text.trim());});
var archRole=ls.some(function(l){return !l.isArea;});
var roof=tx.some(function(t){return /^ROOF FLOOR(?: AREA)? PLAN$/i.test(t.text.trim());});
var role=areaRole?(archRole?'arch-and-area':'area'):archRole?'arch':roof?'roof':
tx.some(function(t){return /^(?:[A-Z]+ )?ELEVATION(?: [A-Z0-9]+)?$/i.test(t.text.trim());})?'elevation':
tx.some(function(t){return /^SECTION [A-Z0-9-]+$/i.test(t.text.trim());})?'section':'other';
var keys=Array.from(new Set(ls.map(function(l){return l.key;})));
if(roof&&!keys.length)keys.push('ROOF');
var categories=[];
if(areaRole)tx.forEach(function(t){
var z=t.text.trim(),k=/^(?:ADDED|NEW)\s+AREA\b/i.test(z)?'added':
/^(?:MODIFIED|ALTERED)\s+AREA\b/i.test(z)?'modified':
/\b(?:NOT COUNTED|NOT ADDED|NOT INCLUDED|NON-ADDED)\b/i.test(z)?'not counted':
/^EXISTING\s+AREA\b/i.test(z)?'existing':/^DEDUCTION AREA\b/i.test(z)?'deductions':'';
if(k&&categories.indexOf(k)<0)categories.push(k);
});
return {sheetIndex:doc.sheetIndex||0,panel:i+1,role:role,floors:keys,categories:categories};
});
}
function detectFloors(doc){
/* geometry plans already assigned to a floor on this sheet */
var takenPlans=[];
var warnings=doc.warnings.slice();
if(doc.unreadable)return{floors:[],scaleDenom:100,scaleFound:false,warnings:warnings,labels:[]};

/* Open-space labels are often split across several text records on one
line: "R" + "OOF" for ROOF, with the Arabic سطح drawn as its own record
beside them. Join neighbouring short records on the same line and keep a
synthetic label when the joined text names an open space, so the roof
exclusion works on drawings whose labels are not single records. */
(function joinOpenSpaceLabels(){
var cand=[];
doc.texts.forEach(function(t){
var s=String(t.text==null?'':t.text).trim();
if(s.length>=1&&s.length<=14&&s.indexOf('\\')<0)cand.push(t);
});
if(!cand.length)return;
var extra=[];
for(var i=0;i<cand.length;i++){
var a=cand[i],group=[a];
for(var j=0;j<cand.length;j++){
if(j===i)continue;
var b=cand[j];
if(Math.abs(b.y-a.y)>2.2)continue;
var dx=b.x-a.x;
if(dx<-0.6||dx>26)continue;
group.push(b);
}
if(group.length<2)continue;
group.sort(function(p,q){return p.x-q.x;});
var tight=group.map(function(t){return String(t.text).trim();}).join('');
var spaced=group.map(function(t){return String(t.text).trim();}).join(' ');
var hit=null;
if(textMatches(tight,RE_OPEN_ROOF)||isOutdoorText(tight))hit=tight;
else if(textMatches(spaced,RE_OPEN_ROOF)||isOutdoorText(spaced))hit=spaced;
if(!hit)continue;
var cx=0,cy=0;
group.forEach(function(t){cx+=t.x;cy+=t.y;});
extra.push({x:cx/group.length,y:cy/group.length,text:hit});
}
extra.forEach(function(t){doc.texts.push(t);});
})();
var labels=[];
function addLabel(found,x,y,raw){
if(!found)return;
var dup=labels.some(function(l){
return l.key===found.key&&l.isArea===found.isArea&&
Math.hypot(l.x-x,l.y-y)<3;});
if(!dup)labels.push({key:found.key,isArea:found.isArea,x:x,y:y,
raw:raw,plan:found.plan,calcSchedule:!!found.calcSchedule,legacyArch:!!found.legacyArch});
}
doc.texts.forEach(function(t){
addLabel(floorKeyFromText(t.text),t.x,t.y,t.text);
});
labels.forEach(function(l){
if(!l.legacyArch)return;
var near=doc.texts.filter(function(t){return /^ROOF FLOOR PLAN$/i.test(t.text.trim())&&
t.x<l.x&&l.x-t.x<105&&Math.abs(t.y-l.y)<15;});
if(near.length===1){l.x=near[0].x;l.y=near[0].y;}
});
labels=labels.filter(function(l){return !l.legacyArch||!labels.some(function(o){
return !o.legacyArch&&o.key===l.key&&!o.isArea&&Math.hypot(o.x-l.x,o.y-l.y)<105;});});
/* Split titles: the plan name is often several text records on one
line — "مسقط" + "الدور الأرضي", "GROUND FLOOR" + "PLAN", or the
ordinal on the line under مسقط أفقي. Join neighbouring short
texts on the same line (and the line just below) and test the
joined title; word order is handled by textVariants. */
(function splitTitles(){
var shorts=doc.texts.filter(function(t){
var n=normalizeDrawText(t.text);
return n.length>=2&&n.length<=34&&
/(مسقط|مخطط|الدور|دور|طابق|ارضي|الاول|الثاني|الثالث|الرابع|الخامس|السادس|سرداب|بدروم|قبو|مساح[ههات]|حساب|PLAN|FLOOR|GROUND|BASEMENT|FIRST|SECOND|THIRD|FOURTH|FIFTH|AREA|ROOF)/.test(n);
}).slice().sort(function(a,b){return a.y-b.y||a.x-b.x;});
for(var i=0;i<shorts.length;i++){
var group=[shorts[i]];
for(var j=0;j<shorts.length;j++){
if(j===i)continue;
var dy=Math.abs(shorts[j].y-shorts[i].y);
var dx=shorts[j].x-shorts[i].x;
if((dy<=7&&Math.abs(dx)<=110)||
(dy>7&&dy<=16&&Math.abs(dx)<=55))
group.push(shorts[j]);
}
if(group.length<2||group.length>6)continue;
group.sort(function(a,b){return a.x-b.x;});
var joined=group.map(function(t){return t.text;}).join(' ');
var found=floorKeyFromText(joined);
if(!found||!found.plan)continue;
var cx=group.reduce(function(a,t){return a+t.x;},0)/group.length;
var cy=group.reduce(function(a,t){return a+t.y;},0)/group.length;
/* only when no single record already gave this label here */
var near=labels.some(function(l){
return l.key===found.key&&l.isArea===found.isArea&&
Math.hypot(l.x-cx,l.y-cy)<60;});
if(!near)addLabel(found,cx,cy,joined);
}
})();
/* a real PLAN title beats a bare "X FLOOR AREA" table entry */
labels=labels.filter(function(l){
if(l.plan)return true;
return !labels.some(function(o){
return o.key===l.key&&o.isArea===l.isArea&&o.plan;});
});
/* Drawing scale, per plan. Title blocks write it many ways:
"SCALE = 1/100", "SCALE 1:50", or two separate texts "SCALE :"
and "1/50" on the next line — the last form used to be missed,
silently leaving the scale at 1:100 and every area wrong.
Each floor label takes the nearest scale mark; the file scale
is the most common mark. */
var STANDARD_SCALES=[10,20,25,30,40,50,60,75,80,100,125,150,200,250,300,400,500,1000];
function validScale(v){return v>=5&&v<=2000;}
var scaleMarks=[];
doc.texts.forEach(function(t){
/* مقياس الرسم ١:١٠٠ and visual-order ratios (100:1) included */
var vs=textVariants(t.text),done=false;
for(var vi=0;vi<vs.length&&!done;vi++){
var txt=vs[vi],m;
m=txt.match(/(?:SCALE|SC\.?|مقياس الرسم|المقياس|مقياس)\s*[:=\-]?\s*1\s*[\/:]\s*(\d+(?:\.\d+)?)/);
if(!m)m=txt.match(/(?:SCALE|SC\.?|مقياس الرسم|المقياس|مقياس)\s*[:=\-]?\s*(\d+(?:\.\d+)?)\s*[\/:]\s*1\b/);
if(!m&&floorKeyFromText(t.text)?.plan)m=txt.match(/\bPLAN\s+1\s*[/:]\s*(\d+(?:\.\d+)?)$/);
if(m&&validScale(parseFloat(m[1]))){
scaleMarks.push({denom:parseFloat(m[1]),x:t.x,y:t.y,explicit:true});
done=true;break;
}
m=txt.match(/^1\s*[\/:]\s*(\d+(?:\.\d+)?)$/)||
txt.match(/^(\d+(?:\.\d+)?)\s*[\/:]\s*1$/);
if(m&&STANDARD_SCALES.indexOf(parseFloat(m[1]))>=0){
scaleMarks.push({denom:parseFloat(m[1]),x:t.x,y:t.y,explicit:false});
done=true;
}
}
});
/* pair a bare ratio with a nearby SCALE / مقياس caption: explicit */
doc.texts.forEach(function(t){
if(!textMatches(t.text,/^\s*(SCALE|مقياس الرسم|المقياس|مقياس)\s*:?\s*$/))return;
var best=null;
scaleMarks.forEach(function(mk){
var d=Math.hypot(mk.x-t.x,mk.y-t.y);
if(d<60&&(!best||d<best.d))best={mk:mk,d:d};
});
if(best)best.mk.explicit=true;
});
var sheetScale=doc.nativeScale||null;
var scaleDenom=sheetScale||100,scaleFound=!!sheetScale||scaleMarks.some(function(m){return m.explicit;});
var scaleFromDimensions=false;
var explicitMarks=scaleMarks.filter(function(m){return m.explicit;});
if(explicitMarks.length){
var counts={};
explicitMarks.forEach(function(mk){
counts[mk.denom]=(counts[mk.denom]||0)+(mk.explicit?3:1);});
scaleDenom=parseFloat(Object.keys(counts).sort(function(a,b){
return counts[b]-counts[a];})[0]);
}
/* The printed scale on a sheet can be wrong for what was plotted: his
municipality DWF says 1:100 seven times, yet every plan frame measures
190 x 121 units and is labelled 25.00 M across and 16.00 m down, which is
1:132. Everything measured at 1:100 then comes out 1.73 times too small.
The drawing's own metre dimensions settle it, so use them when they
disagree with the printed scale. */
function drawingScaleFromMetres(){
var marks=[];
doc.texts.forEach(function(t){
var m=String(t.text).match(/(\d{1,3}(?:\.\d{1,2})?)\s*M\b/i);
if(!m)return;
var v=parseFloat(m[1]);
if(v>=3&&v<=120)marks.push({v:v,x:t.x,y:t.y});
});
if(marks.length<2)return null;
var dens=[];
(doc.polys||[]).forEach(function(p){
if(!p.pts||p.pts.length<4||p.pts.length>6||p.closed===false)return;
var b=bbox(p.pts),A=polyArea(p.pts);
if(!(b.w>60&&b.h>60))return;
if(A/(b.w*b.h)<0.9)return;
var near=marks.filter(function(k){
return k.x>=b.x0-40&&k.x<=b.x1+40&&k.y>=b.y0-40&&k.y<=b.y1+40;});
if(near.length<2)return;
var vals=near.map(function(k){return k.v;}).sort(function(a,b){return a-b;});
var lo=vals[0],hi=vals[vals.length-1];
if(hi<=lo*1.05)return;
var dW=1000*hi/b.w,dH=1000*lo/b.h;
if(Math.abs(dW-dH)/Math.min(dW,dH)<0.05)dens.push((dW+dH)/2);
});
if(dens.length<2)return null;
dens.sort(function(a,b){return a-b;});
return dens[Math.floor(dens.length/2)];
}
(function crossCheckScale(){
var d=drawingScaleFromMetres();
if(!d)return;
if(scaleDenom&&Math.abs(d-scaleDenom)/scaleDenom<=0.08)return;
scaleDenom=d;scaleFound=true;scaleFromDimensions=true;
labels.forEach(function(l){l.scaleDenom=d;l.u=100/d;});
warnings.push('scale read from the drawing\u2019s own dimensions (1:'+
Math.round(scaleDenom)+') rather than the printed scale.');
})();
function scaleForLabel(label){
var nearestLabel=1e18;
labels.forEach(function(l){
if(l!==label)nearestLabel=Math.min(nearestLabel,
Math.hypot(l.x-label.x,l.y-label.y));});
var limit=Math.max(300,nearestLabel*0.8),best=null;
explicitMarks.forEach(function(mk){
var d=Math.hypot(mk.x-label.x,mk.y-label.y);
if(d<=limit&&(!best||d-(mk.explicit?40:0)<best.score))
best={denom:mk.denom,score:d-(mk.explicit?40:0)};
});
return best?best.denom:scaleDenom;
}
if(!labels.length&&doc.sheetName){
var f=floorKeyFromText(doc.sheetName);
if(f&&f.plan&&doc.paper&&doc.paper.w)
addLabel(f,(doc.paper.x0||0)+doc.paper.w*0.5,(doc.paper.y0||0)+doc.paper.h*0.12,doc.sheetName);
}
labels.forEach(function(l){
l.scaleDenom=scaleForLabel(l);
l.u=100/l.scaleDenom; /* paper mm per 1:100-equivalent mm */
});
var layouts=planInventory(doc,labels);
var outlinePolys=doc.polys.filter(function(poly){return poly.closed!==false;})
.concat(lineworkContours(doc.segs,100/scaleDenom));
/* extent of everything drawn on the sheet, used when the declared paper
cannot hold the drawing */
function docExtent(){
if(doc._extent)return doc._extent;
var x0=1e18,y0=1e18,x1=-1e18,y1=-1e18,i,s,t;
for(i=0;i<doc.segs.length;i++){
s=doc.segs[i];
if(s[0]<x0)x0=s[0];if(s[0]>x1)x1=s[0];
if(s[2]<x0)x0=s[2];if(s[2]>x1)x1=s[2];
if(s[1]<y0)y0=s[1];if(s[1]>y1)y1=s[1];
if(s[3]<y0)y0=s[3];if(s[3]>y1)y1=s[3];
}
for(i=0;i<doc.texts.length;i++){
t=doc.texts[i];
if(t.x<x0)x0=t.x;if(t.x>x1)x1=t.x;
if(t.y<y0)y0=t.y;if(t.y>y1)y1=t.y;
}
doc._extent={x0:x0,y0:y0,x1:x1,y1:y1};
return doc._extent;
}
function regionFor(label){
var u=label.u||1,halfW=182*u,regionH=300*u,nearest=1e18;
labels.forEach(function(l){
if(l===label)return;
nearest=Math.min(nearest,Math.hypot(l.x-label.x,l.y-label.y));
});
if(nearest>520*u){
halfW=Math.min(650*u,nearest/2);
if(doc.paper&&doc.paper.h>450*u)
regionH=Math.min(950*u,Math.max(300*u,doc.paper.h*0.92));
}
if(label.calcSchedule){
// The heading belongs to the table at the upper left of its plot;
// the drawing is to one side and below, sometimes outside the frame.
var dec=null;
scaleMarks.forEach(function(m){
var dx=m.x-label.x,dy=m.y-label.y,d=Math.hypot(dx,dy);
if(Math.abs(dx)<120*u&&dy<=12*u&&dy>=-34*u&&(!dec||d<dec.d))dec={d:d,denom:m.denom};
});
if(dec){label.scaleDenom=dec.denom;label.u=u=100/dec.denom;}
var rr={x0:label.x+35*u,x1:label.x+370*u,y0:label.y-410*u,y1:label.y+18*u};
return rr;
}
/* never let the region run far off the paper */
var r={x0:label.x-halfW,x1:label.x+halfW,
y0:label.y-20*u,y1:label.y+regionH};
if(doc.paper&&doc.paper.w){
var px0=(doc.paper.x0||0)-30,px1=(doc.paper.x0||0)+doc.paper.w+30,
py0=(doc.paper.y0||0)-30,py1=(doc.paper.y0||0)+doc.paper.h+30;
/* a declared paper smaller than the drawing (a strip, or a plot box that
does not cover the plans) must not clip a floor's own plan away: several
floors then share one band and all come out with the same outline. */
if(label.x<px0||label.x>px1||label.y<py0||label.y>py1){
var ex=docExtent(),m=40*u;
px0=ex.x0-m;px1=ex.x1+m;py0=ex.y0-m;py1=ex.y1+m;
}
r.x0=Math.max(r.x0,px0);r.x1=Math.min(r.x1,px1);
r.y0=Math.max(r.y0,py0);r.y1=Math.min(r.y1,py1);
}
return r;
}
function inRegion(p,r){return p.x>=r.x0&&p.x<=r.x1&&p.y>=r.y0&&p.y<=r.y1;}
/* cleaned polygon + bbox + area, computed once per drawing polygon
(a sheet can carry tens of thousands; labels must not redo this) */
function polyInfo(poly){
if(!poly._info){
if(!poly._rawBbox)poly._rawBbox=bbox(poly.pts);
var pts=cleanPoly(poly.pts);
poly._info={pts:pts,bbox:bbox(pts),area:polyArea(pts)};
}
return poly._info;
}
function candidates(r,denom,u){
var out=[];
outlinePolys.forEach(function(poly){
if(!poly._rawBbox)poly._rawBbox=bbox(poly.pts);
var rb=poly._rawBbox;
if(rb.cx<r.x0||rb.cx>r.x1||rb.x0<r.x0-15||rb.x1>r.x1+15||
rb.y0<r.y0-15||rb.y1>r.y1+15)return;
var info=polyInfo(poly),pts=info.pts,b=info.bbox;
if(pts.length<4)return;
var A=info.area,m2=A*denom*denom/1e6;
if(m2<20||m2>6000)return;
if(Math.min(b.w,b.h)<30*u)return; /* title-block cell, not a floor */
if(b.w>200*u&&b.h>140*u&&b.w*b.h/A<1.06)return; /* plot / frame rectangle */
if(Math.min(b.w,b.h)<60*u&&Math.max(b.w,b.h)/Math.max(1,Math.min(b.w,b.h))>2)return; /* title strip */
if(poly.fill&&poly.color&&poly.color[0]>245&&poly.color[1]>245&&poly.color[2]>245)return;
out.push({pts:pts,area:A,bbox:b,linework:!!poly.linework});
});
out.sort(function(a,b){return b.area-a.area;});
return out;
}
function plotRect(r,u){
var best=null;
outlinePolys.forEach(function(poly){
var pts=cleanPoly(poly.pts);if(pts.length<4||pts.length>8)return;
var b=bbox(pts);
if(b.cx<r.x0||b.cx>r.x1||b.x0<r.x0-15||b.x1>r.x1+15||b.y0<r.y0-15||b.y1>r.y1+15)return;
if(b.w>180*u&&b.h>120*u&&b.w*b.h/Math.max(1,polyArea(pts))<1.06)
if(!best||b.w*b.h>best.w*best.h)best=b;
});
return best;
}
function envelope(r,u){
var vx={},hy={};
doc.segs.forEach(function(s){
var ax=s[0],ay=s[1],bx=s[2],by=s[3];
if(ax<r.x0||ax>r.x1||bx<r.x0||bx>r.x1||ay<r.y0||ay>r.y1||by<r.y0||by>r.y1)return;
if(Math.abs(ax-bx)<0.6&&Math.abs(ay-by)>=25*u)vx[Math.round(ax*2)/2]=(vx[Math.round(ax*2)/2]||0)+Math.abs(ay-by);
if(Math.abs(ay-by)<0.6&&Math.abs(ax-bx)>=25*u)hy[Math.round(ay*2)/2]=(hy[Math.round(ay*2)/2]||0)+Math.abs(ax-bx);
});
function extremes(obj,minTotal){
var ks=Object.keys(obj).map(Number).filter(function(k){return obj[k]>=minTotal;}).sort(function(a,b){return a-b;});
return ks.length>=2?[ks[0],ks[ks.length-1]]:null;
}
var ex=extremes(vx,55*u),ey=extremes(hy,55*u);
if(!ex||!ey)return null;
/* pull top/bottom in from plot edge if a strong inner line exists */
return[{x:ex[0],y:ey[0]},{x:ex[1],y:ey[0]},{x:ex[1],y:ey[1]},{x:ex[0],y:ey[1]}];
}
/* ---- geometry-based plan detection ----
When titles are missing, unreadable, or their region missed the
plan, the plans themselves are still on the sheet: large closed
outlines with room labels and dense wall geometry inside. Find
those outlines directly, pair an architectural plan with its
same-size area-calculation twin, and draw the polyline on both.
The polyline is the deliverable; a guessed floor name is only a
warning, never a reason to return zero floors. */
function findLiftRect(pts){
var liftText=doc.texts.filter(function(t){
return isLiftText(t.text)&&pointInPoly(t,pts);})[0];
if(!liftText)return null;
var lu=100/Math.max(1,scaleDenom),bestLift=null;
outlinePolys.forEach(function(poly){
if(!poly._rawBbox)poly._rawBbox=bbox(poly.pts);
var rb=poly._rawBbox;
if(rb.w<7*lu||rb.h<7*lu||rb.w>34*lu||rb.h>34*lu)return;
var d=Math.hypot(rb.cx-liftText.x,rb.cy-liftText.y);
if(d>55*lu||!pointInPoly({x:rb.cx,y:rb.cy},pts))return;
if(!bestLift||d<bestLift.d)bestLift={d:d,rb:rb};
});
return bestLift?{x0:bestLift.rb.x0,y0:bestLift.rb.y0,
x1:bestLift.rb.x1,y1:bestLift.rb.y1,on:true}:null;
}
var _geomPlans=null;
function geometryPlans(){
if(_geomPlans)return _geomPlans;
var plans=[],outlineCands=[];
var gu=100/Math.max(1,scaleDenom);
outlinePolys.forEach(function(poly){
if(!poly._rawBbox)poly._rawBbox=bbox(poly.pts);
var rb=poly._rawBbox;
if(rb.w<45*gu||rb.h<45*gu||rb.w>700*gu||rb.h>700*gu)return;
if(doc.paper&&doc.paper.w&&
rb.w>doc.paper.w*0.92&&rb.h>doc.paper.h*0.65)return;
var info=polyInfo(poly),pts=info.pts,b=info.bbox,A=info.area;
if(pts.length<4||A<2200*gu*gu||A>600000*gu*gu)return;
var rectness=A/Math.max(1,b.w*b.h);
if(rectness<0.32)return; /* rectangular plans are real plans;
room labels below separate them from frames */
if(scaleFound){
var m2=A*scaleDenom*scaleDenom/1e6;
if(m2<20||m2>6000)return;
}
outlineCands.push({pts:pts,bbox:b,area:A,rectness:rectness});
});
/* score only the largest outlines: counting segments inside
every polygon on a dense sheet would hang the page */
outlineCands.sort(function(a,b){return b.area-a.area;});
outlineCands.slice(0,80).forEach(function(cand){
var b=cand.bbox,pts=cand.pts,A=cand.area;
var segCount=0;
for(var i=0;i<doc.segs.length;i++){
var sg=doc.segs[i],mx=(sg[0]+sg[2])/2,my=(sg[1]+sg[3])/2;
if(mx>=b.x0&&mx<=b.x1&&my>=b.y0&&my<=b.y1)segCount++;
}
var roomPts=doc.texts.filter(function(t){
return t.x>=b.x0&&t.x<=b.x1&&t.y>=b.y0&&t.y<=b.y1&&
isRoomText(t.text)&&pointInPoly(t,pts);});
var rooms=roomPts.length;
/* A sheet frame is a near-perfect rectangle around the plan
AND the title block: its box is far larger than the extent
of the room labels inside it. Taking it as the floor
boundary is what drew a sheet-sized yellow rectangle.
A real rectangular plan hugs its room labels. */
if(cand.rectness>0.97&&rooms>=2){
var rx0=1e18,ry0=1e18,rx1=-1e18,ry1=-1e18;
roomPts.forEach(function(t){
rx0=Math.min(rx0,t.x);ry0=Math.min(ry0,t.y);
rx1=Math.max(rx1,t.x);ry1=Math.max(ry1,t.y);});
var roomArea=Math.max(1,(rx1-rx0)*(ry1-ry0));
if(b.w*b.h>6*roomArea)return;
}
/* a plot/garden outline also takes in the garden and pool;
the building outline contains the rooms and the external
sitting, without garden/pool */
var gardenPool=doc.texts.filter(function(t){
return t.x>=b.x0&&t.x<=b.x1&&t.y>=b.y0&&t.y<=b.y1&&
isOutdoorText(t.text)&&pointInPoly(t,pts);}).length;
if(segCount<8&&rooms<2)return;
var score=Math.min(A,40000)/200+rooms*35+Math.min(segCount,600)/6-
gardenPool*90;
if(cand.rectness>0.985)score-=300; /* frame-like; a real
rectangular plan still wins on its room labels */
if(cand.rectness>0.97&&rooms===0)score-=220;
if(frameLike(pts,gu))score-=650; /* sheet frame, not the building */
plans.push({pts:pts,bbox:b,area:A,rooms:rooms,segCount:segCount,
score:score,source:'outline'});
});
plans.sort(function(a,b){return b.score-a.score;});
var kept=[];
plans.forEach(function(pl){
var dup=kept.some(function(k){
var ix=Math.max(0,Math.min(pl.bbox.x1,k.bbox.x1)-
Math.max(pl.bbox.x0,k.bbox.x0));
var iy=Math.max(0,Math.min(pl.bbox.y1,k.bbox.y1)-
Math.max(pl.bbox.y0,k.bbox.y0));
var inter=ix*iy;
var union=pl.bbox.w*pl.bbox.h+k.bbox.w*k.bbox.h-inter;
return union>0&&inter/union>0.42;
});
if(!dup)kept.push(pl);
});
/* elevations/sections have no room labels: if real plans with
rooms exist, room-less outlines only survive as the
area-calculation twin of a room plan (paired below) */
var withRooms=kept.filter(function(pl){return pl.rooms>=2;});
if(withRooms.length){
kept=kept.filter(function(pl){
if(pl.rooms>=1)return true;
return withRooms.some(function(w){
return Math.abs(w.bbox.w-pl.bbox.w)<8&&
Math.abs(w.bbox.h-pl.bbox.h)<8&&
Math.abs(w.area-pl.area)<pl.area*0.12;
});
});
}
_geomPlans=kept.slice(0,14);
return _geomPlans;
}
/* A sheet/layout frame is a near-perfect rectangle far larger than
the room labels inside it (plan + title block). Taking it as the
floor boundary draws a sheet-sized yellow rectangle instead of
the polyline on the building. A real rectangular plan hugs its
rooms: its area is not several times the room-label extent. */
function frameLike(pts,u){
if(!pts||pts.length<4)return false;
var b=bbox(pts),A=polyArea(pts);
if(b.w<110*u||b.h<80*u)return false;
if(A/Math.max(1,b.w*b.h)<0.97)return false;
var rooms=doc.texts.filter(function(t){
return t.x>=b.x0&&t.x<=b.x1&&t.y>=b.y0&&t.y<=b.y1&&
isRoomText(t.text);});
if(rooms.length<2)return true;
var rx0=1e18,ry0=1e18,rx1=-1e18,ry1=-1e18;
rooms.forEach(function(t){
rx0=Math.min(rx0,t.x);ry0=Math.min(ry0,t.y);
rx1=Math.max(rx1,t.x);ry1=Math.max(ry1,t.y);});
var roomArea=Math.max(1,(rx1-rx0)*(ry1-ry0));
return b.w*b.h>2.6*roomArea||
b.w>1.9*Math.max(1,rx1-rx0)||b.h>1.9*Math.max(1,ry1-ry0);
}
/* Building boundary inside a frame: first a real non-frame outline
inside it, else the envelope of the strong interior wall lines
around the room labels (frame edges and title-block cells are
not wall lines around the rooms). Null when neither is clear. */
function interiorBoundary(framePts,u){
var fb=bbox(framePts);
var inner=null;
geometryPlans().forEach(function(pl){
var b=pl.bbox;
if(b.cx<=fb.x0||b.cx>=fb.x1||b.cy<=fb.y0||b.cy>=fb.y1)return;
if(b.w>=fb.w*0.94&&b.h>=fb.h*0.94)return;
if(frameLike(pl.pts,u))return;
if(pl.rooms<2)return;
if(!inner||pl.score>inner.score)inner=pl;
});
if(inner)return cleanPoly(inner.pts);
var rooms=doc.texts.filter(function(t){
return t.x>fb.x0&&t.x<fb.x1&&t.y>fb.y0&&t.y<fb.y1&&
isRoomText(t.text);});
if(rooms.length<2)return null;
var rx0=1e18,ry0=1e18,rx1=-1e18,ry1=-1e18;
rooms.forEach(function(t){
rx0=Math.min(rx0,t.x);ry0=Math.min(ry0,t.y);
rx1=Math.max(rx1,t.x);ry1=Math.max(ry1,t.y);});
var vTot={},hTot={};
doc.segs.forEach(function(sg){
var ax=sg[0],ay=sg[1],bx=sg[2],by=sg[3];
/* outside the frame, or the frame edge itself (a long line
lying on the frame border). Building walls that merely
touch the envelope border are kept. */
if(Math.max(ax,bx)<fb.x0-0.6||Math.min(ax,bx)>fb.x1+0.6||
Math.max(ay,by)<fb.y0-0.6||Math.min(ay,by)>fb.y1+0.6)return;
if(Math.abs(ax-bx)<0.6&&Math.abs(ay-by)>=20*u){
if((Math.abs(ax-fb.x0)<1.5*u||Math.abs(ax-fb.x1)<1.5*u)&&
Math.abs(ay-by)>0.8*fb.h)return;
var kx=Math.round(ax*2)/2;
vTot[kx]=(vTot[kx]||0)+Math.abs(ay-by);
}
if(Math.abs(ay-by)<0.6&&Math.abs(ax-bx)>=20*u){
if((Math.abs(ay-fb.y0)<1.5*u||Math.abs(ay-fb.y1)<1.5*u)&&
Math.abs(ax-bx)>0.8*fb.w)return;
var ky=Math.round(ay*2)/2;
hTot[ky]=(hTot[ky]||0)+Math.abs(ax-bx);
}
});
function pickSide(tot,roomEdge,frameLo,frameHi,below){
/* outermost strong wall line within reach of the room labels:
interior partitions are just as strong as the outer wall,
and the title-block divider is farther than reach */
var best=null,span=frameHi-frameLo;
Object.keys(tot).map(Number).forEach(function(v){
if(below?(v>roomEdge+6*u||v<roomEdge-40*u||v<frameLo-1*u):
(v<roomEdge-6*u||v>roomEdge+40*u||v>frameHi+1*u))return;
if(tot[v]<0.3*span)return;
if(best===null||(below?v<best:v>best))best=v;
});
return best;
}
var x0=pickSide(vTot,rx0,fb.x0,fb.x1,true),
x1=pickSide(vTot,rx1,fb.x0,fb.x1,false),
y0=pickSide(hTot,ry0,fb.y0,fb.y1,true),
y1=pickSide(hTot,ry1,fb.y0,fb.y1,false);
if(x0===null||x1===null||y0===null||y1===null)return null;
if(x1-x0<40*u||y1-y0<40*u)return null;
var area=(x1-x0)*(y1-y0);
if(area<0.12*fb.w*fb.h||area>0.88*fb.w*fb.h)return null;
var inside=rooms.filter(function(t){
return t.x>=x0&&t.x<=x1&&t.y>=y0&&t.y<=y1;}).length;
if(inside<Math.ceil(rooms.length*0.8))return null;
return[{x:x0,y:y0},{x:x1,y:y0},{x:x1,y:y1},{x:x0,y:y1}];
}
function nearestGeometryPlan(label,r,u,denom){
var best=null;
geometryPlans().forEach(function(pl){
var b=pl.bbox;
var dx=Math.max(r.x0-90*u-b.cx,0,b.cx-(r.x1+90*u));
var dyToBox=Math.max(b.y0-label.y,0,label.y-b.y1);
var dxToBox=Math.max(b.x0-label.x,0,label.x-b.x1);
var distToBox=Math.hypot(dxToBox,dyToBox);
if(dx>0||distToBox>130*u)return;
var m2=pl.area*denom*denom/1e6;
if(scaleFound&&(m2<25||m2>6000))return;
var score=pl.rooms*30-distToBox*1.2+Math.min(m2,350)/3+
Math.min(pl.segCount,400)/10;
if(!best||score>best.score)best={plan:pl,score:score};
});
return best?best.plan:null;
}
/* Layout sheets put the floor title in the title block, far from
the plan itself. When the title's own region holds no room
labels (only title-block cells — the 27 m² "ground floor"), the
floor is the large room-labelled outline elsewhere on the
sheet, provided no other floor title claims it. */
function farGeometryPlan(label,denom){
var best=null;
geometryPlans().forEach(function(pl){
if(pl.rooms<3)return;
if(takenPlans.some(function(q){
return Math.abs(q.bbox.cx-pl.bbox.cx)<12&&
Math.abs(q.bbox.cy-pl.bbox.cy)<12;}))return;
var m2=pl.area*denom*denom/1e6;
if(scaleFound&&(m2<40||m2>6000))return;
var claimed=labels.some(function(o){
return o!==label&&!o.isArea&&o._region&&
pl.bbox.cx>=o._region.x0&&pl.bbox.cx<=o._region.x1&&
pl.bbox.cy>=o._region.y0&&pl.bbox.cy<=o._region.y1&&
doc.texts.some(function(t){
return inRegion(t,o._region)&&isRoomText(t.text);});
});
if(claimed)return;
var d=Math.hypot(pl.bbox.cx-label.x,pl.bbox.cy-label.y);
var score=pl.score-d*0.15;
if(!best||score>best.score)best={plan:pl,score:score,m2:m2};
});
return best;
}
/* group labels by floor, prefer architectural PLAN */
var byKey={};
labels.forEach(function(l){(byKey[l.key]=byKey[l.key]||[]).push(l);});
var floors=[];
labels.forEach(function(l){
l._region=regionFor(l);l._cand=candidates(l._region,l.scaleDenom,l.u);
var segCount=0;
for(var i=0;i<doc.segs.length;i++){var s=doc.segs[i];
if(s[0]>=l._region.x0&&s[0]<=l._region.x1&&s[1]>=l._region.y0&&s[1]<=l._region.y1)segCount++;}
var biggest=l._cand.length?l._cand[0].area*l.scaleDenom*l.scaleDenom/1e6:0;
var roomTexts=doc.texts.filter(function(t){return inRegion(t,l._region)&&
isRoomText(t.text);}).length;
l._score=Math.min(biggest,350)+Math.min(segCount/60,80)+Math.min(roomTexts*12,60);
});
function bestLabel(list){
return list.slice().sort(function(a,b){return b._score-a._score;})[0]||null;
}
function textsInside(pts,region,pred){
return doc.texts.filter(function(t){
return inRegion(t,region)&&pointInPoly(t,pts)&&pred(t.text);}).length;
}
/* Prefer actual enclosed rooms over the plot boundary, which
can include gardens, pools and outdoor sitting. */
function bestCandidate(label){
if(!label||!label._cand.length)return null;
var best=null,bestScore=-1e18;
label._cand.slice(0,24).forEach(function(c){
var rooms=textsInside(c.pts,label._region,isRoomText);
if(!rooms&&!label.isArea)return;
if(!label.isArea&&rooms<2&&c.area*label.scaleDenom*label.scaleDenom/1e6<55)return;
var gp=textsInside(c.pts,label._region,isOutdoorText);
var denom=label.scaleDenom||100;
var m2=c.area*denom*denom/1e6;
var score=rooms*100-gp*105+Math.min(m2,500)*0.16;
if(!label.isArea&&frameLike(c.pts,label.u||1))score-=650;
if(c.linework)score-=4;
if(score>bestScore){bestScore=score;best=c;}
});
return best||(label.isArea?label._cand[0]:null);
}

/* An open roof terrace drawn at the level of a floor plan has a closed
parapet outline but only a small enclosed structure inside it. When the
plan carries no readable room labels (Arabic labels exploded into shapes)
the outline itself cannot say which part is enclosed, and counting the
whole parapet inflates the floor area. Find the enclosed structure: the
plan's outline is sparse of dimension text, and a smaller wall loop inside
it is dense. Only ever used when no other boundary was found. */
function enclosedStructure(label,r,u,denom){
var pad=12*u,segs=[];
for(var i=0;i<doc.segs.length;i++){var s=doc.segs[i];
if(Math.max(s[0],s[2])<r.x0-pad||Math.min(s[0],s[2])>r.x1+pad||
Math.max(s[1],s[3])<r.y0-pad||Math.min(s[1],s[3])>r.y1+pad)continue;
segs.push(s);}
if(segs.length<40)return null;
var loops=bridgedContours(segs,u,12*u);
if(!loops.length)return null;
var k=denom*denom/1e6,cands=[];
loops.forEach(function(lp){
var m2=polyArea(lp.pts)*k;
if(m2<20||m2>6000)return;
var b=bbox(lp.pts);
if(b.cx<r.x0||b.cx>r.x1||b.y0<r.y0-5*u||b.y1>r.y1+5*u)return;
if(frameLike(lp.pts,u))return;
var texts=0;
for(var i=0;i<doc.texts.length;i++){var t=doc.texts[i];
if(t.x>=b.x0&&t.x<=b.x1&&t.y>=b.y0&&t.y<=b.y1&&pointInPoly(t,lp.pts))texts++;}
cands.push({pts:lp.pts,m2:m2,texts:texts,density:texts/m2});
});
if(cands.length<2)return null;
cands.sort(function(a,b){return b.m2-a.m2;});
var outer=cands[0];
if(outer.m2<60)return null;          /* no floor-sized outline here */
if(outer.density>0.35)return null;   /* a normal, dimension-dense plan */
var pick=null;
for(var i=1;i<cands.length;i++){
var c=cands[i];
if(c.m2>outer.m2*0.6||c.m2<outer.m2*0.05)continue;
if(c.texts<4)continue;
if(c.density<Math.max(0.35,outer.density*2))continue;
if(polygonSupported(c.pts,segs,u)<0.8)continue;
if(!pick||c.density>pick.density)pick=c;
}
if(pick)pick.outer=outer.pts;
return pick;
}
/* Raster of the wall linework in one region, used to score a placement
of an outline: the share of the outline that lands on drawn lines. */
function wallRaster(region,u){
var step=0.5,x0=region.x0-8*u,y0=region.y0-8*u;
var w=Math.ceil((region.x1-region.x0+16*u)/step),h=Math.ceil((region.y1-region.y0+16*u)/step);
if(w<4||h<4||w*h>4.5e6)return null;
var grid=new Uint8Array(w*h);
for(var i=0;i<doc.segs.length;i++){
var s=doc.segs[i];
if(Math.max(s[0],s[2])<region.x0-10*u||Math.min(s[0],s[2])>region.x1+10*u||
Math.max(s[1],s[3])<region.y0-10*u||Math.min(s[1],s[3])>region.y1+10*u)continue;
var dx=s[2]-s[0],dy=s[3]-s[1],L=Math.hypot(dx,dy);
var n=Math.max(1,Math.ceil(L/(step*0.5)));
for(var j=0;j<=n;j++){
var gx=Math.floor((s[0]+dx*j/n-x0)/step),gy=Math.floor((s[1]+dy*j/n-y0)/step);
if(gx>=0&&gx<w&&gy>=0&&gy<h)grid[gy*w+gx]=1;
}
}
return {grid:grid,w:w,h:h,x0:x0,y0:y0,step:step};
}
function rasterSupport(ras,pts,dx,dy,sample){
if(!ras)return 0;
var hit=0,total=0,step=sample||ras.step;
for(var i=0;i<pts.length;i++){
var a=pts[i],b=pts[(i+1)%pts.length];
var ex=b.x-a.x,ey=b.y-a.y,L=Math.hypot(ex,ey);
if(L<0.2)continue;
var n=Math.max(2,Math.ceil(L/(step*0.5)));
for(var j=0;j<n;j++){
var x=a.x+ex*j/n+dx,y=a.y+ey*j/n+dy;
var gx=Math.floor((x-ras.x0)/step),gy=Math.floor((y-ras.y0)/step);
total++;
if(gx>=0&&gx<ras.w&&gy>=0&&gy<ras.h&&ras.grid[gy*ras.w+gx])hit++;
}
}
return total?hit/total:0;
}
/* The area-calculation plan is the drawing's own statement of the
counted area, but its position on the sheet has no fixed relation to the
architectural plan: the plan titles sit at the panel edges, not over the
plans. Search the placements that keep the outline inside the plan's
region and score them against the wall linework, then refine the best
one. Used only when the architectural plan has no boundary of its own
(outer wall broken by openings). */
function alignAreaPlanToWalls(pts,region,u){
if(!pts||pts.length<3)return null;
var bb=bbox(pts);
var loX=region.x0-6*u-bb.x0,hiX=region.x1+6*u-bb.x1;
var loY=region.y0-6*u-bb.y0,hiY=region.y1+6*u-bb.y1;
if(hiX<loX||hiY<loY)return null;
var ras=wallRaster(region,u);
if(!ras)return null;
var spanX=hiX-loX,spanY=hiY-loY;
var coarse=Math.max(0.6,Math.min(spanX,spanY)/160);
var best=null,x,y;
for(x=loX;x<=hiX+1e-6;x+=coarse)for(y=loY;y<=hiY+1e-6;y+=coarse){
var s=rasterSupport(ras,pts,x,y);
if(!best||s>best.support)best={dx:x,dy:y,support:s};
}
if(!best)return null;
var fine=coarse/6;
for(x=best.dx-coarse;x<=best.dx+coarse;x+=fine)for(y=best.dy-coarse;y<=best.dy+coarse;y+=fine){
var s2=rasterSupport(ras,pts,x,y);
if(s2>best.support)best={dx:x,dy:y,support:s2};
}
if(best.support<0.60)return null;
best.pts=pts.map(function(p){return{x:p.x+best.dx,y:p.y+best.dy};});
best.support=polygonSupported(best.pts,doc.segs,u);
return best.support>=0.55?best:null;
}
var missingKeys=[];
/* Several plans on one sheet: pair each floor title with its own plan.
Nearest box wins, one plan per floor, so a row, a column or a grid of
plans all resolve the same way. Left empty for single-plan sheets. */
var planByKey={};
(function assignPlans(){
var plans=geometryPlans().filter(function(p){return p.rooms>=3;});
if(plans.length<2)return;
var seen={},titles=[];
labels.forEach(function(l){
if(l.isArea||seen[l.key])return;seen[l.key]=1;titles.push(l);});
if(titles.length<2)return;
var pairs=[];
titles.forEach(function(t){
plans.forEach(function(p){
var b=p.bbox;
var dx=Math.max(b.x0-t.x,0,t.x-b.x1),dy=Math.max(b.y0-t.y,0,t.y-b.y1);
/* plans in a row: how far the title sits from the plan's own column,
with the distance to the plan's box as the tie-break */
var d=Math.abs(t.x-b.cx)+0.15*Math.hypot(dx,dy);
pairs.push({key:t.key,plan:p,d:d});});});
/* one plan per floor, nearest free plan to the title, never a plan that
sits far away (that floor's own column is traced instead) */
var widths=plans.map(function(p){return p.bbox.w;}).sort(function(a,b){return a-b;});
var cap=1.25*(widths[Math.floor(widths.length/2)]||200);
var usedPlan=[],order=titles.slice().sort(function(a,b){return a.x-b.x;});
order.forEach(function(t){
var best=null;
plans.forEach(function(p){
if(usedPlan.indexOf(p)>=0)return;
var b=p.bbox;
var dx=Math.max(b.x0-t.x,0,t.x-b.x1),dy=Math.max(b.y0-t.y,0,t.y-b.y1);
var d=Math.abs(t.x-b.cx);
if(!best||d<best.d)best={plan:p,d:d};});
if(best&&best.d<=cap&&!planByKey[t.key]){usedPlan.push(best.plan);planByKey[t.key]=best.plan;}});
})();
/* the row of plans on this sheet, and the empty columns between them */
var planRow=[];
try{planRow=geometryPlans().filter(function(p){return p.rooms>=3;})
.sort(function(a,b){return a.bbox.cx-b.bbox.cx;});}catch(e){planRow=[];}
function nearestPlanGap(label){
if(planRow.length<2)return null;
var y0=1e18,y1=-1e18;
planRow.forEach(function(p){y0=Math.min(y0,p.bbox.y0);y1=Math.max(y1,p.bbox.y1);});
var gaps=[],i;
for(i=0;i<planRow.length-1;i++)
gaps.push({x0:planRow[i].bbox.x1+3,y0:y0-30,y1:y1+30,x1:planRow[i+1].bbox.x0-3});
gaps.push({x0:planRow[planRow.length-1].bbox.x1+3,y0:y0-30,y1:y1+30,
x1:planRow[planRow.length-1].bbox.x1+320});
gaps.push({x0:planRow[0].bbox.x0-320,y0:y0-30,y1:y1+30,x1:planRow[0].bbox.x0-3});
var best=null;
gaps.forEach(function(g){
if(g.x1-g.x0<40)return;
var d=Math.abs((g.x0+g.x1)/2-label.x);
if(!best||d<best.d)best={r:g,d:d};});
return best?best.r:null;
}
/* one plan on the sheet belongs to one floor: never let the far-plan
correction hand the same outline to several floors */
var usedGeometryPlans=[];
Object.keys(byKey).sort(function(a,b){return FLOOR_ORDER[a]-FLOOR_ORDER[b];}).forEach(function(key){
var group=byKey[key];
var archGroup=group.filter(function(l){return !l.isArea;});
var areaGroup=group.filter(function(l){return l.isArea;});
var arch=bestLabel(archGroup);
var area=bestLabel(areaGroup);
/* The same floor title can appear twice on a sheet: the plan
title, and a second copy offset from the plan (title block /
table). Pairing the offset architectural title with the real
area-plan title shifts the translated boundary off the plan
(ground floor landed right of the building, 345.68 m² with no
room labels inside, instead of 295.33 m² on the building).
Score every architectural × area-plan title pair by the room
labels inside the area outline translated by that pair's
offset: the pair whose outline lands on the building wins.
With no room labels as evidence, use the ordinary title ranking. */
if(archGroup.length&&areaGroup.length){
var bestPair=null;
function planTitleGeometry(a,ar,ac){
var r=a._region,u=a.u||1;
var dx0=a.x-ar.x,dy0=a.y-ar.y;
var local=[],endpoints=new Map(), shape=ac.pts.slice(0,36);
doc.segs.forEach(function(seg){
if(Math.hypot(seg[2]-seg[0],seg[3]-seg[1])<1.5*u)return;
if(seg[0]>=r.x0&&seg[0]<=r.x1&&seg[1]>=r.y0&&seg[1]<=r.y1||
seg[2]>=r.x0&&seg[2]<=r.x1&&seg[3]>=r.y0&&seg[3]<=r.y1){
local.push(seg);
for(var i=0;i<=2;i+=2){
var x=seg[i],y=seg[i+1],key=Math.round(x*2)+','+Math.round(y*2);
if(!endpoints.has(key))endpoints.set(key,[x,y]);
}
}
});
var bb=ac.bbox,votes=new Map();
shape.forEach(function(p,idx){
endpoints.forEach(function(e){
var dx=e[0]-p.x,dy=e[1]-p.y;
if(Math.abs(dx-dx0)>95*u||Math.abs(dy-dy0)>95*u||
bb.x0+dx<r.x0-8*u||bb.x1+dx>r.x1+8*u||bb.y0+dy<r.y0-8*u||bb.y1+dy>r.y1+8*u)return;
var k=Math.round(dx*2)+','+Math.round(dy*2),v=votes.get(k);
if(!v){v={dx:dx,dy:dy,last:-1,count:0};votes.set(k,v);}
if(v.last!==idx){v.last=idx;v.count++;}
});
});
var trials=Array.from(votes.values()).sort(function(a,b){return b.count-a.count||
Math.hypot(a.dx-dx0,a.dy-dy0)-Math.hypot(b.dx-dx0,b.dy-dy0);}).slice(0,6);
trials.push({dx:dx0,dy:dy0});
var best=null;
trials.forEach(function(t){
var points=ac.pts.map(function(p){return{x:p.x+t.dx,y:p.y+t.dy};});
var support=polygonSupported(points,local,u),rooms=textsInside(points,r,isRoomText);
var score=(support>=0.44?600:0)+support*230+rooms*17+
Math.min(ac.area*a.scaleDenom*a.scaleDenom/1e6,350)*0.23;
if(support<0.44&&ac.bbox.w<60*u)score-=210;
if(!best||score>best.score)best={score:score,support:support,rooms:rooms,arch:a,area:ar};
});
return best;
}
archGroup.forEach(function(a){
areaGroup.forEach(function(ar){
var ac=bestCandidate(ar);
if(!ac)return;
if(archGroup.length===1&&areaGroup.length===1)return;
var pair=planTitleGeometry(a,ar,ac);
if(pair&&(!bestPair||pair.score>bestPair.score))bestPair=pair;
});
});
if(bestPair&&bestPair.rooms>0){
arch=bestPair.arch;area=bestPair.area;
}
}else if(archGroup.length>1){
/* no area plan: the architectural title whose own outline
contains the room labels is the plan title */
var bestArch=null;
archGroup.forEach(function(a){
var ac=bestCandidate(a);
var rooms=ac?textsInside(ac.pts,a._region,isRoomText):0;
var score=rooms*100+a._score*0.05;
if(rooms>0&&(!bestArch||score>bestArch.score))
bestArch={label:a,score:score};
});
if(bestArch)arch=bestArch.label;
}
/* Both plans get the Dimension. If only the area-calculation plan is
present, place it there rather than nowhere. */
var label=arch||area, r=label._region;
var denom=label.scaleDenom||scaleDenom, u=label.u||(100/denom);
var cand=label._cand, pts=null,source='',areaPlan=null,areaRegistration=null,wallTraceWhy=null,pairedPlan=false;
/* A sheet can carry its plans in a row with the titles stacked away from
them (his municipality sheet: five plans along the bottom, titles in a
diagonal column). There the title's own region holds no room labels, and
the plan paired to the title by position is the floor. */
if(planByKey[key]&&(!doc.texts.some(function(t){
return inRegion(t,r)&&isRoomText(t.text);})||
planByKey[key].bbox.cx<r.x0||planByKey[key].bbox.cx>r.x1||
planByKey[key].bbox.cy<r.y0||planByKey[key].bbox.cy>r.y1)){
var mp=planByKey[key];
pts=mp.pts.slice();
source='plan paired to the floor title on a sheet of several plans';
var pairedPlan=true;
r={x0:mp.bbox.x0-40*u,y0:mp.bbox.y0-40*u,x1:mp.bbox.x1+40*u,y1:mp.bbox.y1+40*u};
}
var archCand=bestCandidate(label);
var archArea=archCand?archCand.area:0;
var areaCand=bestCandidate(area);
var terraceOnly=false;
if(!archCand){
/* An area-calculation plan that can be translated onto this floor is a
better answer than a bridged ring, so only bridge when there is none. */
var areaPlanAvailable=!!(arch&&areaCand&&area&&!area.calcSchedule&&
Math.abs(area.scaleDenom-denom)<0.001&&areaCand.area>=archArea*0.75);
if(!areaPlanAvailable&&key==='ROOF'){
var roofRing=bridgedFloorRing(doc,label,r,u,denom);
if(roofRing&&roofRing.pts&&!doc.texts.some(function(t){
return inRegion(t,r)&&pointInPoly(t,roofRing.pts)&&textMatches(t.text,RE_OPEN_ROOF);})){
pts=roofRing.pts;source=roofRing.source;
}
}
if(!areaPlanAvailable&&key!=='ROOF'){
var bridgedRing=bridgedFloorRing(doc,label,r,u,denom);
if(bridgedRing&&bridgedRing.pts){pts=bridgedRing.pts;source=bridgedRing.source;}
else wallTraceWhy=bridgedRing&&bridgedRing.reason;
}
}
if(!pts&&!archCand){
var encl=enclosedStructure(label,r,u,denom);
if(encl){pts=encl.pts;terraceOnly=true;
source='enclosed structure inside an open roof or terrace';}
}
if(!pts&&arch&&areaCand&&area&&!area.calcSchedule&&Math.abs(area.scaleDenom-denom)<0.001&&areaCand.area>=archArea*0.75){
/* translate the area-plan boundary onto the architectural plan by
voting for the offset that lands its corners on wall endpoints */
var dx0=label.x-area.x,dy0=label.y-area.y,votes={},bestVote=null;
var endpoints=[];
doc.segs.forEach(function(sg){
if(sg[0]>=r.x0&&sg[0]<=r.x1&&sg[1]>=r.y0&&sg[1]<=r.y1)endpoints.push([sg[0],sg[1]]);
if(sg[2]>=r.x0&&sg[2]<=r.x1&&sg[3]>=r.y0&&sg[3]<=r.y1)endpoints.push([sg[2],sg[3]]);
});
var seenEp={};
endpoints=endpoints.filter(function(e){
var k=Math.round(e[0]*2)+','+Math.round(e[1]*2);
if(seenEp[k])return false;seenEp[k]=1;return true;});
areaCand.pts.forEach(function(p,pi){
endpoints.forEach(function(e){
var dx=e[0]-p.x,dy=e[1]-p.y;
if(Math.abs(dx-dx0)>95*u||Math.abs(dy-dy0)>95*u)return;
var k=Math.round(dx*2)/2+','+Math.round(dy*2)/2;
if(!votes[k])votes[k]={};
votes[k][pi]=1;
});
});
var candBb=bbox(areaCand.pts);
Object.keys(votes).forEach(function(k){
var n=Object.keys(votes[k]).length,parts=k.split(','),
dx=parseFloat(parts[0]),dy=parseFloat(parts[1]);
if(candBb.x0+dx<r.x0-8*u||candBb.x1+dx>r.x1+8*u||
candBb.y0+dy<r.y0-8*u||candBb.y1+dy>r.y1+8*u)return;
if(!bestVote||n>bestVote.n||
(n===bestVote.n&&Math.hypot(dx-dx0,dy-dy0)<Math.hypot(bestVote.dx-dx0,bestVote.dy-dy0)))
bestVote={n:n,dx:dx,dy:dy};
});
var tdx=bestVote?bestVote.dx:dx0,tdy=bestVote?bestVote.dy:dy0;
/* Exact refinement: the rounded vote can land the boundary a couple
of paper mm off the architectural walls (same shape, wrong place —
points outside the outer wall face). Score exact point-to-endpoint
offsets by corners landing on wall endpoints plus boundary edges
lying on wall lines, and take the best-aligned offset. */
var exactEndpoints=[],seenExact={},endpointHash={},regionSegs=[];
function addExactEndpoint(x,y){
if(x<r.x0||x>r.x1||y<r.y0||y>r.y1)return;
var k=Math.round(x*50)+','+Math.round(y*50);
if(seenExact[k])return;seenExact[k]=1;
var e=[x,y];exactEndpoints.push(e);
var hk=Math.round(x*10)+','+Math.round(y*10);
(endpointHash[hk]=endpointHash[hk]||[]).push(e);
}
doc.segs.forEach(function(sg){
if(Math.max(sg[0],sg[2])<r.x0||Math.min(sg[0],sg[2])>r.x1||
Math.max(sg[1],sg[3])<r.y0||Math.min(sg[1],sg[3])>r.y1)return;
addExactEndpoint(sg[0],sg[1]);addExactEndpoint(sg[2],sg[3]);
var segCx=(sg[0]+sg[2])/2,segCy=(sg[1]+sg[3])/2;
if(segCx<candBb.x0+tdx-12*u||segCx>candBb.x1+tdx+12*u||
segCy<candBb.y0+tdy-12*u||segCy>candBb.y1+tdy+12*u)return;
var segLen=Math.hypot(sg[2]-sg[0],sg[3]-sg[1]);
if(segLen>=6*u)
regionSegs.push({x0:sg[0],y0:sg[1],x1:sg[2],y1:sg[3],
ux:(sg[2]-sg[0])/segLen,uy:(sg[3]-sg[1])/segLen});
});
function cornerMatches(dx,dy){
var n=0;
areaCand.pts.forEach(function(p){
var x=p.x+dx,y=p.y+dy,found=false;
for(var i=-1;i<=1&&!found;i++)for(var j=-1;j<=1&&!found;j++){
var bucket=endpointHash[(Math.round(x*10)+i)+','+(Math.round(y*10)+j)]||[];
for(var q=0;q<bucket.length;q++)
if(Math.hypot(bucket[q][0]-x,bucket[q][1]-y)<=0.12){found=true;break;}
}
if(found)n++;
});
return n;
}
function edgeCover(dx,dy){
var total=0,ptsT=areaCand.pts;
for(var i=0;i<ptsT.length;i++){
var a={x:ptsT[i].x+dx,y:ptsT[i].y+dy},
b={x:ptsT[(i+1)%ptsT.length].x+dx,y:ptsT[(i+1)%ptsT.length].y+dy};
var L=Math.hypot(b.x-a.x,b.y-a.y);if(L<4)continue;
var ux=(b.x-a.x)/L,uy=(b.y-a.y)/L,intervals=[];
regionSegs.forEach(function(sg){
if(Math.abs(ux*sg.uy-uy*sg.ux)>0.02)return;
if(Math.abs((sg.x0-a.x)*(-uy)+(sg.y0-a.y)*ux)>0.09)return;
var t0=(sg.x0-a.x)*ux+(sg.y0-a.y)*uy,t1=(sg.x1-a.x)*ux+(sg.y1-a.y)*uy;
intervals.push([Math.min(t0,t1),Math.max(t0,t1)]);
});
total+=unionCoverage(intervals,0,L);
}
return total;
}
var offsetCands={},candList=[];
areaCand.pts.forEach(function(p){
exactEndpoints.forEach(function(e){
var dx=e[0]-p.x,dy=e[1]-p.y;
if(Math.abs(dx-tdx)>4||Math.abs(dy-tdy)>4)return;
if(candBb.x0+dx<r.x0-8*u||candBb.x1+dx>r.x1+8*u||
candBb.y0+dy<r.y0-8*u||candBb.y1+dy>r.y1+8*u)return;
var k=Math.round(dx*50)+','+Math.round(dy*50);
if(offsetCands[k])return;offsetCands[k]=1;
candList.push({dx:dx,dy:dy,matches:cornerMatches(dx,dy)});
});
});
candList.sort(function(a,b){
return b.matches-a.matches||
Math.hypot(a.dx-tdx,a.dy-tdy)-Math.hypot(b.dx-tdx,b.dy-tdy);});
candList=candList.slice(0,12);
candList.push({dx:tdx,dy:tdy,matches:cornerMatches(tdx,tdy)});
var bestAligned=null;
candList.forEach(function(c){
var score=c.matches*40+edgeCover(c.dx,c.dy)-Math.hypot(c.dx-tdx,c.dy-tdy)*2;
if(!bestAligned||score>bestAligned.score)bestAligned={dx:c.dx,dy:c.dy,score:score};
});
/* only a clearly misaligned vote is moved; sub-0.3 mm refinements
are left to the vertex snap on the architectural walls below */
if(bestAligned&&Math.hypot(bestAligned.dx-tdx,bestAligned.dy-tdy)>0.3){
tdx=bestAligned.dx;tdy=bestAligned.dy;
}
var proposed=areaCand.pts.map(function(p){return{x:p.x+tdx,y:p.y+tdy};});
var validated=textsInside(proposed,r,isRoomText)>0&&
polygonSupported(proposed,doc.segs,u)>=0.48;
if(!validated&&!archCand){
var aligned=alignAreaPlanToWalls(areaCand.pts,r,u);
if(aligned){
pts=aligned.pts;
areaPlan={dx:-aligned.dx,dy:-aligned.dy,region:area._region};
source='boundary taken from the area-calculation plan, aligned to the architectural wall lines';
}
}
if(validated){
pts=proposed;
/* exact offset back to the area-calculation plan, so the same final
boundary (after clipping, snapping and any manual point edits) is
placed there too — never a label-to-label guess */
areaPlan={dx:-tdx,dy:-tdy,region:area._region};
source='boundary traced on the architectural floor plan; same Dimension '+
'on the area-calculation plan';
}
}
if(!pts&&archCand){pts=archCand.pts;source='boundary polyline found in the drawing';}
if(!pts){
var gp=nearestGeometryPlan(label,r,u,denom);
if(gp&&gp.rooms>=2){pts=gp.pts;
source='plan outline detected from the drawing geometry';}
}
if(!pts&&arch&&planRow.length>1){
var gap=nearestPlanGap(label);
if(gap){
var gr=bridgedFloorRing(doc,label,gap,u,denom);
if(gr&&gr.pts&&boundaryProblems(gr.pts,gap,denom).length===0&&
doc.texts.filter(function(t){return inRegion(t,gap)&&pointInPoly(t,gr.pts)&&isRoomText(t.text);}).length>=2){
pts=gr.pts;source='walls traced in this floor\u2019s own column of the plan row';r=gap;}
}
}
if(!pts&&arch){
var far=planByKey[key]?{plan:planByKey[key]}:farGeometryPlan(label,denom);
if(far){pts=far.plan.pts;var bbFar=far.plan.bbox;
takenPlans.push(far.plan);
r={x0:bbFar.x0-40*u,y0:bbFar.y0-40*u,x1:bbFar.x1+40*u,y1:bbFar.y1+40*u};
source='wall outline verified near room labels';}
}
if(!pts){missingKeys.push(key);return;}
pts=cleanPoly(pts);
var basePts=pts.slice();
/* Never export the sheet/layout frame as the floor: replace a
frame-sized rectangle with the building boundary inside it. */
if(!pairedPlan&&frameLike(pts,u)){
var innerPts=interiorBoundary(pts,u);
if(innerPts&&innerPts.length>=4&&polygonSupported(innerPts,doc.segs,u)>=0.75){
pts=cleanPoly(innerPts);
source+='; building boundary inside the sheet frame';
}
}
/* On a municipality sheet each plan sits inside its plot frame, and the
floor is the building inside it, not the frame. Walls are drawn as a pair
of parallel lines; a plot frame is a single line. When the outline is a
bare rectangle with no such pair on its sides, take the outer face of the
paired wall lines inside it instead. */
function wallPairEnvelope(box,u){
var tol=3.2*u,i,s,hs=[],vs=[];
for(i=0;i<doc.segs.length;i++){
s=doc.segs[i];
var L=Math.hypot(s[2]-s[0],s[3]-s[1]);
if(L<18*u||L>140*u)continue;
var mx=(s[0]+s[2])/2,my=(s[1]+s[3])/2;
if(mx<box.x0+1||mx>box.x1-1||my<box.y0+1||my>box.y1-1)continue;
if(Math.abs(s[1]-s[3])<0.8*u&&Math.abs(s[0]-s[2])>18*u)hs.push(s);
else if(Math.abs(s[0]-s[2])<0.8*u&&Math.abs(s[1]-s[3])>18*u)vs.push(s);
}
function paired(list,vertical){
var keep=[];
list.forEach(function(a){
var a0=vertical?Math.min(a[1],a[3]):Math.min(a[0],a[2]);
var a1=vertical?Math.max(a[1],a[3]):Math.max(a[0],a[2]);
var ac=vertical?a[0]:a[1];
for(var j=0;j<list.length;j++){
var b=list[j];if(b===a)continue;
var b0=vertical?Math.min(b[1],b[3]):Math.min(b[0],b[2]);
var b1=vertical?Math.max(b[1],b[3]):Math.max(b[0],b[2]);
var bc=vertical?b[0]:b[1];
if(Math.abs(bc-ac)>tol||Math.abs(bc-ac)<0.4*u)continue;
var ov=Math.min(a1,b1)-Math.max(a0,b0);
if(ov<0.6*(a1-a0))continue;
keep.push(a);return;
}
});
return keep;
}
var hk=paired(hs,false),vk=paired(vs,true);
if(hk.length<4||vk.length<4)return null;
var x0=1e18,x1=-1e18,y0=1e18,y1=-1e18;
hk.concat(vk).forEach(function(s){
x0=Math.min(x0,s[0],s[2]);x1=Math.max(x1,s[0],s[2]);
y0=Math.min(y0,s[1],s[3]);y1=Math.max(y1,s[1],s[3]);});
if(x1-x0<30*u||y1-y0<30*u)return null;
return {x0:x0,y0:y0,x1:x1,y1:y1};
}
if(pts&&pts.length===4){
var pb=bbox(pts);
if(polyArea(pts)/(pb.w*pb.h)>0.95){
var inner=wallPairEnvelope(pb,u);
if(inner&&inner.x1-inner.x0<pb.w*0.97&&inner.y1-inner.y0<pb.h*0.97){
pts=[{x:inner.x0,y:inner.y0},{x:inner.x1,y:inner.y0},
{x:inner.x1,y:inner.y1},{x:inner.x0,y:inner.y1}];
source+='; building walls inside the plot frame';
}
}
}
/* Keep enclosed rooms and clip labelled outdoor pockets. */
var pocket=arch?clipOutdoorRecess(pts,doc,r,u):null;
if(pocket){pts=pocket;source+='; exterior recess excluded at the enclosing walls';}
var excludedTexts=doc.texts.filter(function(t){
return inRegion(t,r)&&pointInPoly(t,pts)&&isOutdoorText(t.text);});
function interiorRing(t){
var opts=outlinePolys.filter(function(o){
if(o.pts.length>100||!pointInPoly(t,o.pts))return false;
var b=bbox(o.pts),A=polyArea(o.pts);
if(A<12*u*u||A>polyArea(pts)*0.5||b.w<3*u||b.h<3*u)return false;
if(!o.pts.every(function(p){return pointInPoly(p,pts);}))return false;
return !doc.texts.some(function(x){
return inRegion(x,r)&&isRoomText(x.text)&&x!==t&&pointInPoly(x,o.pts);});
});
opts.sort(function(a,b){return polyArea(a.pts)-polyArea(b.pts);});
return opts.length?cleanPoly(opts[0].pts):null;
}
excludedTexts.forEach(function(t){
if(!pointInPoly(t,pts)||interiorRing(t))return;
var bb=bbox(pts),ref={x:bb.cx,y:bb.cy};
var living=doc.texts.filter(function(o){return inRegion(o,r)&&textMatches(o.text,RE_LIVING)&&pointInPoly(o,pts);})[0];
if(living)ref=living;
var vertical=Math.abs(t.y-ref.y)>=Math.abs(t.x-ref.x),best=null;
doc.segs.forEach(function(s){
var ax=s[0],ay=s[1],bx=s[2],by=s[3];
if(vertical&&Math.abs(ay-by)<0.6&&Math.abs(ax-bx)>=18*u){
var lo=Math.min(ref.y,t.y),hi=Math.max(ref.y,t.y);
if(ay>lo+2*u&&ay<hi-2*u&&Math.abs((ax+bx)/2-t.x)<90*u)
if(!best||Math.abs(ay-t.y)<Math.abs(best.value-t.y))best={axis:'y',value:ay};
}
if(!vertical&&Math.abs(ax-bx)<0.6&&Math.abs(ay-by)>=18*u){
var lo2=Math.min(ref.x,t.x),hi2=Math.max(ref.x,t.x);
if(ax>lo2+2*u&&ax<hi2-2*u&&Math.abs((ay+by)/2-t.y)<90*u)
if(!best||Math.abs(ax-t.x)<Math.abs(best.value-t.x))best={axis:'x',value:ax};
}
});
if(best){
var keepBelow=ref[best.axis]<best.value;
var clipped=null;
if(best.axis==='y'){
/* stepped cut: top limit per x-slab from long wall lines between
the interior and the excluded garden area */
var bb2=bbox(pts),segsCut=[];
doc.segs.forEach(function(sg){
if(Math.abs(sg[1]-sg[3])<0.6&&Math.abs(sg[0]-sg[2])>=18*u){
var lo3=Math.min(ref.y,t.y),hi3=Math.max(ref.y,t.y);
if(sg[1]>lo3+2*u&&sg[1]<hi3-2*u)
segsCut.push({y:sg[1],x0:Math.min(sg[0],sg[2]),x1:Math.max(sg[0],sg[2])});
}
});
function touchesBoundary(sg){
var ends=[{x:sg.x0,y:sg.y},{x:sg.x1,y:sg.y}];
for(var ei2=0;ei2<pts.length;ei2++){
var a=pts[ei2],b=pts[(ei2+1)%pts.length];
for(var ej=0;ej<2;ej++){
var pnt=ends[ej],abx=b.x-a.x,aby=b.y-a.y,L2=abx*abx+aby*aby;
var tt=L2?clamp(((pnt.x-a.x)*abx+(pnt.y-a.y)*aby)/L2,0,1):0;
if(Math.hypot(pnt.x-(a.x+abx*tt),pnt.y-(a.y+aby*tt))<4*u)return true;
}
}
return false;
}
var touchSegs=segsCut.filter(touchesBoundary);
var leftSeg=null,rightSeg=null;
touchSegs.forEach(function(sg){
if((sg.x0+sg.x1)/2<t.x){
if(!leftSeg||Math.abs(sg.y-t.y)<Math.abs(leftSeg.y-t.y))leftSeg=sg;
}else{
if(!rightSeg||Math.abs(sg.y-t.y)<Math.abs(rightSeg.y-t.y))rightSeg=sg;
}
});
var stepInfo=null;
if(leftSeg&&rightSeg&&Math.abs(leftSeg.y-rightSeg.y)>2*u){
var stepX=(leftSeg.x1+rightSeg.x0)/2,bestDx=1e18;
pts.forEach(function(p){
if(p.x>leftSeg.x1&&p.x<rightSeg.x0+20*u&&Math.abs(p.x-rightSeg.x0)<bestDx){
bestDx=Math.abs(p.x-rightSeg.x0);stepX=p.x;}
});
stepInfo={stepX:stepX,leftY:leftSeg.y,rightY:rightSeg.y};
}else if(leftSeg||rightSeg){
var only=leftSeg||rightSeg;
stepInfo={stepX:bb2.cx,leftY:only.y,rightY:only.y};
}
if(stepInfo&&Math.abs(stepInfo.leftY-stepInfo.rightY)>2*u){
var leftPoly=clipHalf(clipHalf(pts,'x',stepInfo.stepX,true),'y',stepInfo.leftY,keepBelow);
var rightPoly=clipHalf(clipHalf(pts,'x',stepInfo.stepX,false),'y',stepInfo.rightY,keepBelow);
function walkSide(poly,dir){
var idxs=[];
poly.forEach(function(p,i){if(Math.abs(p.x-stepInfo.stepX)<0.6)idxs.push(i);});
if(idxs.length<2)return null;
idxs.sort(function(a,b){return poly[a].y-poly[b].y;});
var start=keepBelow?idxs[0]:idxs[idxs.length-1];
var end=keepBelow?idxs[idxs.length-1]:idxs[0];
for(var d=-1;d<=1;d+=2){
var out=[],i=start,guard3=0;
while(guard3++<poly.length+2){
out.push(poly[i]);
if(i===end&&out.length>1)break;
i=(i+d+poly.length)%poly.length;
}
var midPt=out[Math.floor(out.length/2)];
if(midPt&&(dir<0?midPt.x<stepInfo.stepX-0.5:midPt.x>stepInfo.stepX+0.5))
return out;
}
return null;
}
var leftWalk=walkSide(leftPoly,-1),rightWalk=walkSide(rightPoly,1);
if(leftWalk&&rightWalk){
var merged=leftWalk.concat(rightWalk.slice().reverse());
if(merged.length>=4)clipped=cleanPoly(merged);
}
}
var xsSet={};xsSet[bb2.x0]=1;xsSet[bb2.x1]=1;
if(stepInfo)xsSet[stepInfo.stepX]=1;
pts.forEach(function(p){xsSet[p.x]=1;});
segsCut.forEach(function(sg){if(sg.x0>bb2.x0&&sg.x0<bb2.x1)xsSet[sg.x0]=1;
if(sg.x1>bb2.x0&&sg.x1<bb2.x1)xsSet[sg.x1]=1;});
var xs=clipped?[]:Object.keys(xsSet).map(Number).sort(function(a,b){return a-b;});
var rawEdges=[],slabVerts=[];
function addEdge(a,b){rawEdges.push({a:a,b:b});slabVerts.push(a,b);}
for(var si=0;si<xs.length-1;si++){
if(xs[si+1]-xs[si]<0.4)continue;
var mid=(xs[si]+xs[si+1])/2,limit=best.value;
if(stepInfo)limit=mid<stepInfo.stepX?stepInfo.leftY:stepInfo.rightY;
var slab=clipHalf(clipHalf(clipHalf(pts,'x',xs[si],false,true),'x',xs[si+1],true,true),
'y',limit,keepBelow,true);
for(var ei=0;ei<slab.length;ei++)addEdge(slab[ei],slab[(ei+1)%slab.length]);
}
var edgeMap={};
rawEdges.forEach(function(e){
var splits=[e.a,e.b];
slabVerts.forEach(function(v){
var abx=e.b.x-e.a.x,aby=e.b.y-e.a.y,L2=abx*abx+aby*aby;
if(!L2)return;
var tt=((v.x-e.a.x)*abx+(v.y-e.a.y)*aby)/L2;
if(tt>0.001&&tt<0.999&&
Math.hypot(v.x-(e.a.x+abx*tt),v.y-(e.a.y+aby*tt))<0.3)splits.push(v);
});
splits.sort(function(p,q){
return Math.hypot(p.x-e.a.x,p.y-e.a.y)-Math.hypot(q.x-e.a.x,q.y-e.a.y);});
for(var spi=0;spi<splits.length-1;spi++){
var a=splits[spi],b=splits[spi+1];
var ka=Math.round(a.x*2)+','+Math.round(a.y*2),
kb=Math.round(b.x*2)+','+Math.round(b.y*2);
if(ka===kb)continue;
if(edgeMap[kb+'|'+ka])delete edgeMap[kb+'|'+ka];
else edgeMap[ka+'|'+kb]={a:a,b:b};
}
});
var edges=Object.keys(edgeMap).map(function(k){return edgeMap[k];});
if(edges.length>=4){
var byStart={};
edges.forEach(function(e){
var k=Math.round(e.a.x*2)+','+Math.round(e.a.y*2);
(byStart[k]=byStart[k]||[]).push(e);});
var bestLoop=null;
edges.forEach(function(startE){
if(startE._used)return;
var loop=[],curE=startE,guard2=0;
while(curE&&!curE._used&&guard2++<edges.length+5){
curE._used=true;loop.push(curE.a);
var nk=Math.round(curE.b.x*2)+','+Math.round(curE.b.y*2);
var nexts=(byStart[nk]||[]).filter(function(e){return !e._used;});
if(nexts.length>1){
var inAng=Math.atan2(curE.b.y-curE.a.y,curE.b.x-curE.a.x);
nexts.sort(function(e1,e2){
function turn(e){
var a=Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x)-inAng;
while(a<=-Math.PI)a+=Math.PI*2;
while(a>Math.PI)a-=Math.PI*2;
return a;
}
return turn(e1)-turn(e2);
});
curE=nexts[0];
}else curE=nexts.length?nexts[0]:null;
}
if(loop.length>=4&&(!bestLoop||polyArea(loop)>polyArea(bestLoop)))bestLoop=loop;
});
if(bestLoop)clipped=cleanPoly(bestLoop);
}
}
if(!clipped||polyArea(clipped)<polyArea(pts)*0.4||polyArea(clipped)>polyArea(pts)*0.99)
clipped=clipHalf(pts,best.axis,best.value,keepBelow);
if(clipped.length>=4&&polyArea(clipped)>polyArea(pts)*0.4&&
!doc.texts.some(function(o){return inRegion(o,r)&&isRoomText(o.text)&&pointInPoly(o,pts)&&!pointInPoly(o,clipped);})){
pts=clipped;source+='; excluded “'+t.text.trim()+'”';
}
}else warnings.push(floorTitle(key)+': check “'+t.text.trim()+'” is excluded.');
});
/* no point outside the outer wall face: flatten shallow outward steps
(e.g. a 16 cm step above Dining/Living past the wall face) */
var flatPts=flattenShallowSteps(pts,denom);
if(Math.abs(polyArea(flatPts)-polyArea(pts))>0.01){
pts=flatPts;source+='; shallow step snapped to the outer wall face';
}
var wallMaps=wallLineMaps(doc.segs,r);
pts=snapEdgesToWalls(pts,wallMaps,u);
var stepSnap=snapStepEdgeToWall(pts,wallMaps,u);
if(stepSnap.changed){pts=stepSnap.pts;source+='; protruding step snapped to the outer wall face';}
if(key==='GROUND'){
var voidCut=excludeVoidUnderWC(pts,wallMaps,doc.texts,r,u);
if(voidCut.changed){pts=voidCut.pts;source+='; empty area under the W.C. at the stairs excluded';}
}
pts=cleanPoly(pts);
/* Lift inner void — counted once only, on the basement if present,
otherwise the ground floor. On every other architectural floor the void (inner faces of columns and walls)
is excluded directly from that floor's Dimension polygon at export,
so its exact wall lines matter: candidate sides are the drawing's own
segment coordinates, never rounded to a grid. */
var lift=null;
{ /* lift shaft on every floor; which floor counts it (basement
if present, else ground) is decided in detectAllFloors,
every other floor deducts it */
var liftText=doc.texts.filter(function(t){return inRegion(t,r)&&isLiftText(t.text)&&pointInPoly(t,pts);})[0];
if(liftText){
var mmPerM=1000/Math.max(1,denom);      /* paper mm per metre */
var sideMin=0.8*mmPerM,sideMax=3.0*mmPerM;  /* lift shaft side range */
var targetArea=3.6*mmPerM*mmPerM;           /* typical shaft ≈3.6 m² */
var bestRect=null;
outlinePolys.forEach(function(poly){
if(poly.closed===false)return;
if(!poly._rawBbox)poly._rawBbox=bbox(poly.pts);
var rb=poly._rawBbox;
if(rb.w<sideMin*0.85||rb.w>sideMax||rb.h<sideMin*0.85||rb.h>sideMax)return;
if(Math.abs(rb.cx-liftText.x)>55*u||Math.abs(rb.cy-liftText.y)>55*u)return;
var info=polyInfo(poly),p2=info.pts,b=info.bbox;
if(p2.length<4||p2.length>6)return;
if(!inRegion({x:b.cx,y:b.cy},r)||!pointInPoly({x:b.cx,y:b.cy},pts))return;
var d=Math.hypot(b.cx-liftText.x,b.cy-liftText.y);
if(d>55*u)return;
var rectness=b.w*b.h/Math.max(1,info.area);
if(rectness>1.25)return;
var score=d+Math.abs(b.w*b.h-targetArea)/(targetArea/30);
if(!bestRect||score<bestRect.score)bestRect={score:score,b:b};
});
/* Shaft inner void may be drawn as separate wall lines, not one
polyline, and one side may be broken by hatching/doors. Candidate
sides therefore come from long wall lines AND from the endpoints
of the perpendicular lines (the corners of the void). */
var localSegs=doc.segs.filter(function(sg){
return Math.abs(sg[0]-liftText.x)<70*u&&Math.abs(sg[1]-liftText.y)<70*u;});
var vByCoord={},hByCoord={},vEnds={},hEnds={};
function endKey(x,y){return Math.round(x*20)+','+Math.round(y*20);}
localSegs.forEach(function(sg){
if(Math.abs(sg[0]-sg[2])<0.8&&Math.abs(sg[1]-sg[3])>=2){
var kv=Math.round(sg[0]*10)/10;
(vByCoord[kv]=vByCoord[kv]||[]).push([Math.min(sg[1],sg[3]),Math.max(sg[1],sg[3])]);
vEnds[endKey(sg[0],sg[1])]=1;vEnds[endKey(sg[2],sg[3])]=1;
}
if(Math.abs(sg[1]-sg[3])<0.8&&Math.abs(sg[0]-sg[2])>=2){
var kh=Math.round(sg[1]*10)/10;
(hByCoord[kh]=hByCoord[kh]||[]).push([Math.min(sg[0],sg[2]),Math.max(sg[0],sg[2])]);
hEnds[endKey(sg[0],sg[1])]=1;hEnds[endKey(sg[2],sg[3])]=1;
}
});
[vByCoord,hByCoord].forEach(function(byCoord){
Object.keys(byCoord).forEach(function(k){
var iv=byCoord[k].sort(function(a,b){return a[0]-b[0];}),merged=[];
iv.forEach(function(a){
if(merged.length&&a[0]<=merged[merged.length-1][1]+0.01)
merged[merged.length-1][1]=Math.max(merged[merged.length-1][1],a[1]);
else merged.push([a[0],a[1]]);
});
byCoord[k]=merged;
});
});
function candidateCoords(vertical){
var vals=[],near=vertical?liftText.x:liftText.y;
localSegs.forEach(function(sg){
if(vertical){
if(Math.abs(sg[0]-sg[2])<0.6&&Math.abs(sg[1]-sg[3])>=sideMin)vals.push(sg[0]);
if(Math.abs(sg[1]-sg[3])<0.6&&Math.abs(sg[0]-sg[2])>=sideMin)vals.push(sg[0],sg[2]);
}else{
if(Math.abs(sg[1]-sg[3])<0.6&&Math.abs(sg[0]-sg[2])>=sideMin)vals.push(sg[1]);
if(Math.abs(sg[0]-sg[2])<0.6&&Math.abs(sg[1]-sg[3])>=sideMin)vals.push(sg[1],sg[3]);
}
});
vals=vals.filter(function(v){return Math.abs(v-near)<=30*u;});
vals.sort(function(a,b){return a-b;});
return vals.filter(function(v,i){return i===0||v-vals[i-1]>0.01;});
}
/* merged wall-line intervals beside each candidate side, so side
coverage is a short scan instead of a sort per rectangle */
function mergedIntervals(vertical,coord){
var byCoord=vertical?vByCoord:hByCoord,intervals=[];
for(var off=-0.3;off<=0.301;off+=0.1){
var bucket=byCoord[Math.round((coord+off)*10)/10];
if(bucket)intervals=intervals.concat(bucket);
}
intervals.sort(function(a,b){return a[0]-b[0];});
var merged=[];
intervals.forEach(function(a){
if(merged.length&&a[0]<=merged[merged.length-1][1]+0.01)
merged[merged.length-1][1]=Math.max(merged[merged.length-1][1],a[1]);
else merged.push([a[0],a[1]]);
});
return merged;
}
function coverFrom(intervals,lo,hi){
var cov=0;
for(var i=0;i<intervals.length;i++){
var a=Math.max(lo,intervals[i][0]),b=Math.min(hi,intervals[i][1]);
if(b>a)cov+=b-a;
}
return cov/(hi-lo);
}
function cornerHits(x0,y0,x1,y1){
var hits=0;
[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].forEach(function(c){
var v=false,h=false;
for(var dx=-1;dx<=1;dx++)for(var dy=-1;dy<=1;dy++){
var k=Math.round(c[0]*20+dx)+','+Math.round(c[1]*20+dy);
if(vEnds[k])v=true;
if(hEnds[k])h=true;
}
if(v&&h)hits++;
});
return hits;
}
var xsArr=candidateCoords(true),ysArr=candidateCoords(false);
function pairsOf(vals,near){
var pairs=[];
for(var i=0;i<vals.length;i++)for(var j=i+1;j<vals.length;j++){
var w=vals[j]-vals[i];
if(w<sideMin||w>sideMax)continue;
if(Math.abs((vals[i]+vals[j])/2-near)>36*u)continue;
pairs.push([vals[i],vals[j],i,j]);
}
return pairs;
}
var xPairs=pairsOf(xsArr,liftText.x),yPairs=pairsOf(ysArr,liftText.y);
var vIntervals=xsArr.map(function(x){return mergedIntervals(true,x);});
var hIntervals=ysArr.map(function(y){return mergedIntervals(false,y);});
var vCover=xsArr.map(function(x,xi){
return yPairs.map(function(yp){return coverFrom(vIntervals[xi],yp[0],yp[1]);});});
var hCover=ysArr.map(function(y,yi){
return xPairs.map(function(xp){return coverFrom(hIntervals[yi],xp[0],xp[1]);});});
function searchLift(requireContain){
var found=false;
for(var xi=0;xi<xPairs.length;xi++){
var xp=xPairs[xi],x0=xp[0],x1=xp[1];
if(requireContain&&!(x0<liftText.x&&liftText.x<x1))continue;
for(var yi=0;yi<yPairs.length;yi++){
var yp=yPairs[yi],y0=yp[0],y1=yp[1];
if(requireContain&&!(y0<liftText.y&&liftText.y<y1))continue;
var area=(x1-x0)*(y1-y0);
if(area<targetArea*0.45||area>targetArea*2.2)continue;
var cx=(x0+x1)/2,cy=(y0+y1)/2;
var d=Math.hypot(cx-liftText.x,cy-liftText.y);
if(d>55*u||!pointInPoly({x:cx,y:cy},pts))continue;
var covers=[vCover[xp[2]][yi],vCover[xp[3]][yi],
hCover[yp[2]][xi],hCover[yp[3]][xi]];
var coverAvg=(covers[0]+covers[1]+covers[2]+covers[3])/4;
if(Math.min.apply(null,covers)<0.5||coverAvg<0.75)continue;
found=true;
var score=d*0.4+Math.abs(area-targetArea)/(targetArea/90)+
Math.abs(Math.log((x1-x0)/(y1-y0)))*22-coverAvg*8-cornerHits(x0,y0,x1,y1)*6;
if(!bestRect||score<bestRect.score)
bestRect={score:score,b:{x0:x0,y0:y0,x1:x1,y1:y1}};
}
}
return found;
}
/* the LIFT label normally sits inside the shaft; only if no void
contains it do we search the wider neighbourhood */
if(!searchLift(true))searchLift(false);
if(bestRect)lift={x0:bestRect.b.x0,y0:bestRect.b.y0,
x1:bestRect.b.x1,y1:bestRect.b.y1,
on:key!=='GROUND'&&key!=='BASEMENT'};
else if(key!=='GROUND'&&key!=='BASEMENT')
warnings.push(floorTitle(key)+': lift not found — check.');
}
}

if(!arch)source+='; area-calculation plan only';
/* --- sanity guard: never export a boundary that is not clearly
this floor, on this plan, at this scale. Uncertain floors are
flagged for manual tracing instead of downloading wrong. --- */
var check=boundaryProblems(pts,r,denom);
if(/envelope \(draft/.test(source))
check.push('only a draft envelope was found — trace the corners');
if(!scaleFound){
check=check.filter(function(c){
return c.indexOf('implausible at scale')<0;});
warnings.push(floorTitle(key)+
': enter the drawing scale to show square metres.');
}
var roomsInside=doc.texts.filter(function(t){
return inRegion(t,r)&&pointInPoly(t,pts)&&isRoomText(t.text);
}).length;
if(arch&&roomsInside===0&&!terraceOnly)
check.push('no room labels inside the boundary — wrong outline?');
var curM2=polyArea(pts)*denom*denom/1e6;
var farPlan=(!arch||roomsInside===0||curM2<40)?
farGeometryPlan(label,denom):null;
if(check.length||(farPlan&&farPlan.m2>curM2*2.5)){
var gp2=nearestGeometryPlan(label,r,u,denom);
if(farPlan&&farPlan.m2>curM2*2.5&&
(!gp2||farPlan.plan.area>gp2.area*1.5))
gp2=farPlan.plan;
var planTaken=gp2&&usedGeometryPlans.some(function(q){
return Math.abs(q.bbox.cx-gp2.bbox.cx)<12&&
Math.abs(q.bbox.cy-gp2.bbox.cy)<12;});
if(gp2&&gp2.rooms>=1&&!planTaken){
var newPts=cleanPoly(gp2.pts);
var newRegion={x0:gp2.bbox.x0-25,x1:gp2.bbox.x1+25,
y0:gp2.bbox.y0-25,y1:gp2.bbox.y1+25};
var newCheck=boundaryProblems(newPts,newRegion,denom);
if(!scaleFound)
newCheck=newCheck.filter(function(c){
return c.indexOf('implausible at scale')<0;});
if(newCheck.length<check.length){
pts=newPts;r=newRegion;check=newCheck;
usedGeometryPlans.push(gp2);
source+='; outline corrected from the drawing geometry';
if(area&&area!==label){
var twin=null,twinScore=-1e18;
geometryPlans().forEach(function(pl){
if(Math.hypot(pl.bbox.cx-gp2.bbox.cx,
pl.bbox.cy-gp2.bbox.cy)<=60)return;
if(Math.abs(pl.bbox.w-gp2.bbox.w)>8||
Math.abs(pl.bbox.h-gp2.bbox.h)>8)return;
var d=Math.hypot(pl.bbox.cx-area.x,pl.bbox.cy-area.y);
var sc=-d-pl.rooms*20;
if(sc>twinScore){twinScore=sc;twin=pl;}
});
if(twin)
areaPlan={dx:twin.bbox.x0-gp2.bbox.x0,
dy:twin.bbox.y0-gp2.bbox.y0,
region:{x0:twin.bbox.x0-25,x1:twin.bbox.x1+25,
y0:twin.bbox.y0-25,y1:twin.bbox.y1+25}};
}
if(!lift||!pointInPoly({x:(lift.x0+lift.x1)/2,
y:(lift.y0+lift.y1)/2},pts)){
var foundLift=findLiftRect(pts);
if(foundLift)lift=foundLift;
}
}
}
}
if(lift&&lift.on){
var lc={x:(lift.x0+lift.x1)/2,y:(lift.y0+lift.y1)/2};
if(!pointInPoly(lc,pts)){lift=null;
warnings.push(floorTitle(key)+': lift void outside boundary — ignored.');}
}
// Verify a drawn area-calculation target at its own paper scale.
if(arch&&areaCand&&area&&!area.calcSchedule&&!areaPlan){
areaRegistration=geometryRegistration(basePts,areaCand.pts,denom/area.scaleDenom,doc.segs,area.u||1);
}
if(areaPlan){
var shifted=pts.map(function(p){
return{x:p.x+areaPlan.dx,y:p.y+areaPlan.dy};});
var areaProblems=boundaryProblems(shifted,areaPlan.region,denom);
if(areaProblems.length||polygonSupported(shifted,doc.segs,u)<0.36){
warnings.push(floorTitle(key)+
': area-plan location is not supported by the drawn geometry.');
areaPlan=null;
}
}
var dimensioned=arch&&area&&areaPlan?pairedDimensionedPlan(pts,area,areaPlan,doc,r,u,denom):null;
if(dimensioned&&dimensioned.exact){
pts=dimensioned.pts;
source='enclosed walls checked against the hatched area plan and its written dimensions';
check=boundaryProblems(pts,r,denom);
}
if(dimensioned&&dimensioned.entry){
pts=dimensioned.pts;source+='; outside entrance stair recess deducted';
check=boundaryProblems(pts,r,denom);
}
if(dimensioned&&dimensioned.lift){
lift=dimensioned.lift;lift.on=key!=='GROUND'&&key!=='BASEMENT';
source+='; lift shaft checked on both plans';
}
var lewans=doc.texts.filter(function(t){return inRegion(t,r)&&pointInPoly(t,pts)&&textMatches(t.text,RE_LEWAN);});
lewans.forEach(function(t){
if(!pointInPoly(t,pts))return;
var gardens=doc.texts.filter(function(g){
return textMatches(g.text,RE_GARDEN)&&!pointInPoly(g,pts)&&Math.hypot(g.x-t.x,g.y-t.y)<110*u;
});
if(!gardens.length)return;
var traced=clipOutdoorRecess(pts,doc,r,u,{label:t,gardens:gardens});
if(traced&&!boundaryProblems(traced,r,denom).length&&polygonSupported(traced,doc.segs,u)>=0.46){
pts=traced;source+='; garden-facing lewan excluded at the enclosing wall';
if(areaRegistration)areaRegistration=geometryRegistration(pts,areaCand.pts,denom/area.scaleDenom,doc.segs,area.u||1);
}else check.push('garden-facing lewan: the enclosing wall could not be confirmed; check this floor');
});
if(polygonSupported(pts,doc.segs,u)<0.46)check.push('floor boundary has no matching wall evidence');
/* the architectural plan is the measurement source: an area sheet that
is missing, unreadable or not aligned never refuses the floor */
if(false&&arch&&area&&!areaPlan&&!areaRegistration&&!terraceOnly)check.push('area-calculation plan was not aligned');
var holes=[], undecided=[];
doc.texts.forEach(function(t){
if(!inRegion(t,r)||!pointInPoly(t,pts))return;
if(!isOutdoorText(t.text)&&!textMatches(t.text,RE_VOID))return;
if(holes.some(function(h){return pointInPoly(t,h);}))return;
var hole=interiorRing(t);
if(hole)holes.push(hole);else undecided.push(t);
});
if(undecided.length)check.push('a labelled outdoor space or upper-floor void could not be traced');
roomsInside=doc.texts.filter(function(t){return inRegion(t,r)&&pointInPoly(t,pts)&&
isRoomText(t.text)&&!isLiftText(t.text);}).length;
var unplaced=doc.texts.filter(function(t){return inRegion(t,r)&&isRoomText(t.text)&&
!pointInPoly(t,pts);});
if(arch&&!terraceOnly&&roomsInside<2&&polyArea(pts)*denom*denom/1e6<55)
check.push('a small rectangle does not establish an architectural floor');
if(arch&&roomsInside<2&&unplaced.some(function(t){
var b=bbox(pts), dx=Math.max(b.x0-t.x,0,t.x-b.x1),dy=Math.max(b.y0-t.y,0,t.y-b.y1);
return Math.hypot(dx,dy)<75*u;}))check.push('candidate does not enclose the plan rooms');
if(key==='ROOF'&&arch&&!areaPlan&&!areaRegistration&&doc.texts.some(function(t){return inRegion(t,r)&&pointInPoly(t,pts)&&textMatches(t.text,RE_OPEN_ROOF);}))check.push('open roof could not be separated from the enclosed footprint');
if(terraceOnly)
warnings.push(floorTitle(key)+': only the enclosed structure was counted ('+
(polyArea(pts)*denom*denom/1e6).toFixed(2)+' m²); the rest of the plan reads as open roof or terrace.');
/* A closed outline that is really one room block, or that misses the
plan's rooms, is not this floor. Before refusing the floor, try the
building outline joined across its wall openings, and accept it only if
it passes every check the refused candidate failed. */
var rescuable=check.some(function(c){
return c.indexOf('a small rectangle does not establish')===0||
c.indexOf('candidate does not enclose the plan rooms')===0||
c.indexOf('no room labels inside the boundary')===0||
c.indexOf('the outline is the sheet frame')===0;});
if(rescuable&&!terraceOnly&&!areaPlan){
var rescue=bridgedFloorRing(doc,label,r,u,denom);
if(rescue&&!rescue.pts&&rescue.reason)wallTraceWhy=rescue.reason;
if(rescue&&rescue.pts){
var rescueCheck=boundaryProblems(rescue.pts,r,denom);
var rescueRooms=doc.texts.filter(function(t){
return inRegion(t,r)&&pointInPoly(t,rescue.pts)&&isRoomText(t.text);}).length;
if(!rescueCheck.length&&(rescueRooms>=2||!arch)){
pts=rescue.pts;source=rescue.source;check=rescueCheck;roomsInside=rescueRooms;
}
}
}
if(!pts&&wallTraceWhy)check.push('wall trace: '+wallTraceWhy);
if(check.length)
warnings.push(floorTitle(key)+': CHECK — '+check.join('; '));
var out={key:key,name:floorTitle(key),pts:pts,lift:lift,holes:holes,region:r,source:source,
include:true,areaPlan:areaPlan,areaOnly:!arch,
liftLabel:!!(dimensioned&&dimensioned.shaftExpected)||doc.texts.some(function(t){return inRegion(t,r)&&isLiftText(t.text)&&pointInPoly(t,pts);}),
scaleDenom:scaleFromDimensions?scaleDenom:denom,scaleFound:scaleFound,check:check,terraceOnly:terraceOnly};
if(dimensioned&&dimensioned.calcLift&&out.areaPlan)out.areaPlan.lift=dimensioned.calcLift;
if(areaRegistration)out.areaSheetPlan=placementAt(out,areaRegistration,area._region,doc.sheetIndex||0,area.scaleDenom);
/* an area sheet that could not be aligned is a note, not a refusal */
if(false&&arch&&area&&!areaPlan&&!out.areaSheetPlan&&!terraceOnly)
warnings.push(floorTitle(key)+': area plan not aligned — check.');
floors.push(out);
});
// Commit a table-based match only when the “A” deduction is the same
// physical shaft on another floor (position and size in plan units).
var scheduleMatches=[];
// Find calculation panels from repeated totals, a written scale and a
// deduction row beside the shape. This works without their sheet titles.
var schedulePanels=[];
scaleMarks.forEach(function(mark){
var u=100/mark.denom;
var nearby=doc.texts.filter(function(t){return Math.abs(t.x-mark.x)<55*u&&t.y<=mark.y-7*u&&t.y>=mark.y-140*u;});
if(nearby.filter(function(t){return /^TOTAL[. ]*$/i.test(t.text.trim());}).length<2||
!nearby.some(function(t){return /^A\)$/i.test(t.text.trim());}))return;
if(schedulePanels.some(function(t){return Math.hypot(t.x-(mark.x+72*u),t.y-(mark.y+12*u))<45*u;}))return;
var x=mark.x+72*u,y=mark.y+12*u;
schedulePanels.push({x:x,y:y,scaleDenom:mark.denom,u:u,_region:{x0:x+35*u,x1:x+370*u,y0:y-410*u,y1:y+18*u}});
});
floors.forEach(function(f){
if(f.areaOnly||!f.pts.length)return;
schedulePanels.forEach(function(t){
// A schedule detected inside its own architectural room geometry
// is not a second plan; every accepted pair must be disjoint.
var b=bbox(f.pts);if(inBox({x:b.cx,y:b.cy},t._region))return;
var m=schedulePair(f,t,doc,outlinePolys);if(!m)return;
scheduleMatches.push({f:f,m:m,panel:t});
});
});
var unambiguous=scheduleMatches.filter(function(p){
return !scheduleMatches.some(function(q){return q!==p&&(p.f===q.f||p.panel===q.panel)&&
q.m.score>p.m.score-0.035;});
});
unambiguous.forEach(function(p){
var f=p.f,m=p.m;
var a=m.shaft,u=100/f.scaleDenom;
var sameShaft=unambiguous.some(function(q){
if(p.f.key===q.f.key||p.panel===q.panel)return false;
var b=q.m.shaft,v=100/q.f.scaleDenom;
return Math.abs((a.x1-a.x0)/u-(b.x1-b.x0)/v)<1.4&&Math.abs((a.y1-a.y0)/u-(b.y1-b.y0)/v)<1.4&&
(Math.abs(m.offset.x-q.m.offset.x)<5||Math.abs(m.priorOffsetX-q.m.priorOffsetX)<5);
});
if(!sameShaft)return;
Object.assign(f,m.floor,{areaPlan:null,areaSheetPlan:m.placement,liftLabel:true,_schedulePaired:true,
source:'calculation outline and deductions checked against architecture',check:[]});
warnings=warnings.filter(function(w){return !w.startsWith(f.name+': area plan not aligned')&&!w.startsWith(f.name+': CHECK');});
});
// Some CAD sets label the shaft only with its deduction callout. A
// deduction ID alone does not mean lift. Require a crossed rectangle
// in the calculation plan, a matching double rectangle and cab in the
// architectural plan, and repetition on separate floors.
var matchedUnlabelled=[];
floors.forEach(function(f){
if(f.lift||f.areaOnly||!f.areaPlan||!f.pts.length)return;
var a=f.areaPlan,u=100/f.scaleDenom, candidates=[];
function rectangles(c,lo,hi){
var found=[];
outlinePolys.forEach(function(o){
var b=o._rawBbox||(o._rawBbox=bbox(o.pts));
if(b.w<lo||b.h<lo||b.w>hi||b.h>hi||!inBox(c,b,.15*u))return;
if(o.closed===false)return;
var info=polyInfo(o);
if(info.pts.length!==4||Math.abs(info.area-b.w*b.h)>.02*b.w*b.h)return;
if(!found.some(function(v){return Math.abs(v.x0-b.x0)+Math.abs(v.x1-b.x1)+Math.abs(v.y0-b.y0)+Math.abs(v.y1-b.y1)<.14*u;}))found.push(b);
});
return found;
}
function diagonalEvidence(b,sign){
var intervals=[];
doc.segs.forEach(function(s){
var x=(s[0]-b.x0)/b.w,X=(s[2]-b.x0)/b.w,y=sign>0?(s[1]-b.y0)/b.h:(b.y1-s[1])/b.h,Y=sign>0?(s[3]-b.y0)/b.h:(b.y1-s[3])/b.h;
if(Math.min(x,X)<-.015||Math.max(x,X)>1.015||Math.abs(x-X)<.004||Math.abs(y-Y)<.004||Math.abs(x-y)>.025||Math.abs(X-Y)>.025)return;
intervals.push([Math.min(x,X),Math.max(x,X)]);
});
return unionCoverage(intervals,0,1);
}
doc.texts.filter(function(t){return /^D[1-9]\d?$/i.test(t.text.trim())&&inBox(t,a.region);}).forEach(function(t){
var c={x:t.x-a.dx,y:t.y-a.dy};
if(!pointInPoly(c,f.pts))return;
rectangles(t,10*u,29*u).forEach(function(b){
if(Math.hypot(b.cx-t.x,b.cy-t.y)>.23*Math.min(b.w,b.h)||diagonalEvidence(b,1)<.46||diagonalEvidence(b,-1)<.46)return;
rectangles(c,10*u,29*u).forEach(function(v){
if(Math.abs(v.w-b.w)>.32*u||Math.abs(v.h-b.h)>.32*u||Math.hypot(v.cx+a.dx-b.cx,v.cy+a.dy-b.cy)>2.2*u)return;
var cab=rectangles({x:v.cx,y:v.cy},7*u,28*u).some(function(h){
return h.w<=v.w-1.1*u&&h.w>=v.w-4.0*u&&h.h<=v.h-1.1*u&&h.h>=v.h-4.0*u&&
Math.hypot(v.cx-h.cx,v.cy-h.cy)<.7*u&&Math.max(diagonalEvidence(h,1),diagonalEvidence(h,-1))>.46;
});
if(cab&&!candidates.some(function(q){return Math.hypot(q.arch.cx-v.cx,q.arch.cy-v.cy)<.2*u;}))
candidates.push({id:t.text.trim().toUpperCase(),f:f,arch:v,area:b,u:u});
});
});
});
if(candidates.length===1)matchedUnlabelled.push(candidates[0]);
});
matchedUnlabelled.forEach(function(c){
if(!matchedUnlabelled.some(function(o){return o.f.key!==c.f.key&&o.id===c.id&&
Math.abs(c.arch.w/c.u-o.arch.w/o.u)<.6&&Math.abs(c.arch.h/c.u-o.arch.h/o.u)<.6;}))return;
c.f.lift=Object.assign({},c.arch);c.f.areaPlan.lift=Object.assign({},c.area);
c.f.source+='; repeated unlabelled lift verified against the calculation deduction';
});
// A title without a confirmed outline is still a floor on the drawing.
// Do not silently substitute the nearest small square or drop that floor.
missingKeys.forEach(function(key){
/* no outline was accepted for this floor; try its walls joined across
openings once, and keep the honest placeholder if that fails too */
var lastTry=null,wallTraceWhy=null;
if(key!=='ROOF')labels.forEach(function(l){
if(lastTry||l.key!==key)return;
var lr=regionFor(l),ld=l.scaleDenom||scaleDenom,lu=100/ld;
var br=bridgedFloorRing(doc,l,lr,lu,ld);
if(br&&!br.pts&&br.reason)wallTraceWhy=br.reason;
if(br&&br.pts&&!boundaryProblems(br.pts,lr,ld).length)lastTry={pts:br.pts,region:lr,source:br.source,denom:ld};
});
if(lastTry){
floors.push({key:key,name:floorTitle(key),pts:lastTry.pts,lift:null,holes:[],
region:lastTry.region,source:lastTry.source,include:key!=='ROOF',
scaleDenom:lastTry.denom,scaleFound:scaleFound,check:[]});
return;
}
floors.push({key:key,name:floorTitle(key),pts:[],lift:null,holes:[],include:key!=='ROOF',
scaleDenom:scaleDenom,scaleFound:scaleFound,
check:['no confirmed floor boundary'].concat(wallTraceWhy?['wall trace: '+wallTraceWhy]:[])});
});

/* Shaft with no readable label. Arabic labels on some drawings are
exploded into shapes, so the LIFT text never appears and the shaft is
then counted on every floor. Recognise it where it is drawn as a small
hatched square, then place the same void on the other floors by the
offset between their plot frames (the panel outline is identical from
floor to floor; the floor outline is not), keeping only a placement the
wall linework supports. The ground floor keeps the shaft; the floors
above deduct it, the same policy the labelled shaft gets. */
(function geometricLift(){
var withPlans=floors.filter(function(f){return !f.areaOnly&&!f.terraceOnly&&f.pts&&f.pts.length>=4;});
if(withPlans.length<2)return;
if(withPlans.every(function(f){return !!f.lift;}))return;
var diag=[];
for(var i=0;i<doc.segs.length;i++){
var s=doc.segs[i],dx=s[2]-s[0],dy=s[3]-s[1];
var ax=Math.abs(dx),ay=Math.abs(dy);
if(ax<1||ay<1)continue;
if(Math.abs(ax-ay)>0.3*Math.max(ax,ay))continue;
if(Math.hypot(dx,dy)<2)continue;
diag.push(s);
}
if(!diag.length)return;
function hatchInside(b){
var n=0;
for(var j=0;j<diag.length;j++){
var d=diag[j];
if(d[0]<b.x0-0.2||d[0]>b.x1+0.2||d[1]<b.y0-0.2||d[1]>b.y1+0.2)continue;
if(d[2]<b.x0-0.2||d[2]>b.x1+0.2||d[3]<b.y0-0.2||d[3]>b.y1+0.2)continue;
if(++n>=2)return true;
}
return false;
}
/* plot frame of a floor: the panel outline every floor shares */
function frameOf(f){
var u=100/f.scaleDenom,best=null;
outlinePolys.forEach(function(poly){
if(poly.closed===false)return;
if(!poly._rawBbox)poly._rawBbox=bbox(poly.pts);
var rb=poly._rawBbox;
if(rb.w<180*u||rb.h<130*u)return;
var info=polyInfo(poly);
if(info.area/(rb.w*rb.h)<0.97)return;
if(!inRegion({x:rb.cx,y:rb.cy},f.region))return;
if(!best||rb.w*rb.h>best.w*best.h)best={x0:rb.x0,y0:rb.y0,w:rb.w,h:rb.h};
});
return best;
}
var seeds=[];
withPlans.forEach(function(f){
if(f.lift)return;
var u=100/f.scaleDenom;
var mmPerM=1000/Math.max(1,f.scaleDenom);
outlinePolys.forEach(function(poly){
if(poly.closed===false)return;
if(!poly._rawBbox)poly._rawBbox=bbox(poly.pts);
var rb=poly._rawBbox;
if(rb.w<1.4*mmPerM||rb.w>2.4*mmPerM||rb.h<1.4*mmPerM||rb.h>2.4*mmPerM)return;
if(Math.abs(rb.w-rb.h)>0.4*mmPerM)return;
var info=polyInfo(poly);
if(info.pts.length!==4)return;
var b=info.bbox;
if(!inRegion({x:b.cx,y:b.cy},f.region))return;
if(!pointInPoly({x:b.cx,y:b.cy},f.pts))return;
if(!hatchInside(b))return;
seeds.push({f:f,b:{x0:b.x0,y0:b.y0,x1:b.x1,y1:b.y1}});
});
});
/* A shaft drawn as a cell with an X but with no closed polyline around
it: the diagonal gives it away. His municipality sheets draw the lift
that way, with no text at all, so the X is the only signal there is. */
withPlans.forEach(function(f){
if(f.lift)return;
var u=100/f.scaleDenom,mmPerM=1000/Math.max(1,f.scaleDenom);
var side=1.8*mmPerM,seen=[];
for(var i=0;i<doc.segs.length;i++){
var ds=doc.segs[i];
var ddx=Math.abs(ds[2]-ds[0]),ddy=Math.abs(ds[3]-ds[1]);
if(ddx<side*0.4||ddy<side*0.4)continue;
if(Math.abs(ddx-ddy)>0.35*Math.max(ddx,ddy))continue;
var L=Math.hypot(ddx,ddy);
if(L<side*0.6||L>side*1.6)continue;
var cx=(ds[0]+ds[2])/2,cy=(ds[1]+ds[3])/2;
if(!inRegion({x:cx,y:cy},f.region))continue;
if(!pointInPoly({x:cx,y:cy},f.pts))continue;
if(seen.some(function(q){return Math.abs(q.x-cx)<side*0.6&&Math.abs(q.y-cy)<side*0.6;}))continue;
seen.push({x:cx,y:cy});
var b={x0:cx-side/2,y0:cy-side/2,x1:cx+side/2,y1:cy+side/2};
if(![{x:b.x0,y:b.y0},{x:b.x1,y:b.y0},{x:b.x1,y:b.y1},{x:b.x0,y:b.y1}]
.every(function(p){return pointInPoly(p,f.pts);}))continue;
if(seeds.some(function(q){return q.f===f&&Math.abs(q.b.x0-b.x0)<side*0.5;}))continue;
seeds.push({f:f,b:b,fromX:true});
}
});
if(!seeds.length)return;
var claimed=[];
seeds.forEach(function(sd){
var a=frameOf(sd.f),placed=[];
withPlans.forEach(function(f){
if(f.lift)return;
var u=100/f.scaleDenom,fb=frameOf(f);
var ax=a?a.x0:bbox(sd.f.pts).x0,ay=a?a.y0:bbox(sd.f.pts).y0;
var bx=fb?fb.x0:bbox(f.pts).x0,by=fb?fb.y0:bbox(f.pts).y0;
var dx=ax-bx,dy=ay-by;
var ring=[{x:sd.b.x0-dx,y:sd.b.y0-dy},{x:sd.b.x1-dx,y:sd.b.y0-dy},
{x:sd.b.x1-dx,y:sd.b.y1-dy},{x:sd.b.x0-dx,y:sd.b.y1-dy}];
if(!ring.every(function(p){return pointInPoly(p,f.pts);}))return;
if(f!==sd.f&&polygonSupported(ring,doc.segs,u)<0.5)return;
placed.push({f:f,ring:ring});
});
if(placed.length<2)return;
if(claimed.some(function(c){return placed.some(function(p){return p.f===c;});}))return;
placed.forEach(function(p){
p.f.lift={x0:p.ring[0].x,y0:p.ring[0].y,x1:p.ring[2].x,y1:p.ring[2].y,
on:p.f.key!=='GROUND'&&p.f.key!=='BASEMENT'};
p.f.source+='; shaft traced across floors';
if(p.f.areaSheetPlan&&p.f.areaSheetPlan.pts&&p.f.areaSheetPlan.pts.length===p.f.pts.length){
var sp=p.f.areaSheetPlan,ddx=sp.pts[0].x-p.f.pts[0].x,ddy=sp.pts[0].y-p.f.pts[0].y;
var LL=p.f.lift;
sp.lift={x0:LL.x0+ddx,y0:LL.y0+ddy,x1:LL.x1+ddx,y1:LL.y1+ddy,on:LL.on};
}
claimed.push(p.f);
});
});
})();
floors.sort(function(a,b){return (FLOOR_ORDER[a.key]??99)-(FLOOR_ORDER[b.key]??99);});
if(!floors.length){
if(labels.length)
warnings.push('Floor labels found ('+
labels.map(function(l){return floorTitle(l.key);})
.filter(function(v,i,a){return a.indexOf(v)===i;}).join(', ')+
') but no plan boundary was detected — draw the boundary manually.');
else
warnings.push(
'No floor labels or plan outlines recognised — draw the boundary manually.');
}
return{floors:floors,scaleDenom:scaleDenom,scaleFound:scaleFound,warnings:warnings,labels:labels,layouts:layouts};
}
function floorAreas(floor,scaleDenom){
var denom=floor.scaleDenom||scaleDenom||100;
var k=denom*denom/1e6;
var gross=polyArea(floor.pts)*k, lift=0;
if(floor.lift&&floor.lift.on)
lift=Math.abs(floor.lift.x1-floor.lift.x0)*Math.abs(floor.lift.y1-floor.lift.y0)*k;
var ring=dimensionPolygon(floor);
return{gross:gross,lift:lift,net:ring.length?polyArea(ring)*k:null};
}

/* One Dimension per placement, with a separate lift decision for
architecture and area calculation. */
function pairedLift(floor){
var a=floor.areaPlan;
if(!a)return null;
if(a.lift)return a.lift;
if(!floor.lift)return null;
var L=floor.lift;
return {x0:L.x0+a.dx,y0:L.y0+a.dy,x1:L.x1+a.dx,y1:L.y1+a.dy,on:L.on};
}
function applyLiftPolicy(floors){
var byKind={arch:[],area:[]};
floors.forEach(function(f){
byKind[f.areaOnly?'area':'arch'].push({f:f,lift:f.lift,expected:f.liftLabel});
if(f.areaPlan&&!f.areaOnly){
f.areaPlan.lift=pairedLift(f);
byKind.area.push({f:f,lift:f.areaPlan.lift,expected:f.areaPlan.liftLabel});
}
if(f.areaSheetPlan&&!f.areaOnly)byKind.area.push({f:f,lift:f.areaSheetPlan.lift,expected:f.areaSheetPlan.liftLabel});
});
Object.keys(byKind).forEach(function(kind){
var group=byKind[kind];
var bottom=['BASEMENT','GROUND'].find(function(k){
return group.some(function(r){return r.f.key===k&&r.lift;});
});
group.forEach(function(r){
if(r.lift)r.lift.on=r.f.key!==bottom;
else if(r.expected){
var warning='the labelled lift shaft was not traced on the '+(kind==='area'?'area-calculation plan':'architectural plan');
if(!(r.f.check||(r.f.check=[])).includes(warning))r.f.check.push(warning);
}
});
});
}
function floorPlacements(floor){
var KEY=floor.key||floor.name||'FLOOR';
var out=[{floor:floor,kind:floor.areaOnly?'area':'arch',suffix:KEY,
sheetIndex:floor.sheetIndex||0,
name:floor.name+(floor.areaOnly?' — Area Plan':''),pts:floor.pts,lift:floor.lift,
holes:floor.holes,region:floor.region}];
if(floor.areaPlan&&!floor.areaOnly){
var dx=floor.areaPlan.dx,dy=floor.areaPlan.dy;
out.push({floor:floor,kind:'area',suffix:KEY+'_AREA',
sheetIndex:floor.sheetIndex||0,
name:floor.name+' — Area Plan',
pts:floor.pts.map(function(p){return{x:p.x+dx,y:p.y+dy};}),
holes:(floor.holes||[]).map(function(h){return h.map(function(p){return{x:p.x+dx,y:p.y+dy};});}),
lift:pairedLift(floor),
region:floor.areaPlan.region});
}
/* area-calculation plan on its own sheet: same boundary, mapped into
that sheet's paper coordinates (its own origin and scale) */
if(floor.areaSheetPlan&&!floor.areaOnly){
out.push({floor:floor,kind:'area',suffix:KEY+'_AREA',
sheetIndex:floor.areaSheetPlan.sheetIndex,
scaleDenom:floor.areaSheetPlan.scaleDenom,
name:floor.name+' — Area Plan',
pts:floor.areaSheetPlan.pts,holes:floor.areaSheetPlan.holes,
lift:floor.areaSheetPlan.lift,
region:floor.areaSheetPlan.region});
}
return out;
}

/* Detect floors on EVERY sheet of a multi-section DWF, in each
section's own coordinates. Sheets whose titles name a floor keep
their floors; geometry-only outlines on unlabelled sheets
(elevations, sections, title sheets) are dropped when labelled
floor sheets exist, so no Dimension lands on an elevation. An
area-calculation sheet is merged into its architectural floor as
a second placement on that sheet, same boundary and same area. */
/* An upper shaft may omit the LIFT text. Transfer only the expected
   location, never an unverified cut. Trace real wall edges on the
   target and independently check the paired calculation plan. */
/* The area-calculation footprint gives a useful outline, but its
   edges need not coincide with the actual outer wall faces. Use the
   architectural linework to place each confirmed exterior edge. */
function refineExteriorWalls(floors,sheets){
floors.forEach(function(f){
if(f.areaOnly||!f.pts||f.pts.length<4||!f.region||(f.check&&f.check.length))return;
var doc=sheets[f.sheetIndex||0];if(!doc)return;
var pts=f.pts,u=100/(f.scaleDenom||100),bb=bbox(pts),tol=.035*u,groups=[new Map(),new Map()];
var orientation=Math.sign(pts.reduce(function(a,p,i){var q=pts[(i+1)%pts.length];return a+p.x*q.y-p.y*q.x;},0));
if(!orientation)return;
doc.segs.forEach(function(s){
if(Math.max(s[0],s[2])<bb.x0-6*u||Math.min(s[0],s[2])>bb.x1+6*u||
Math.max(s[1],s[3])<bb.y0-6*u||Math.min(s[1],s[3])>bb.y1+6*u)return;
for(var ax=0;ax<2;ax++){
var v=1-ax,len=Math.abs(s[v]-s[v+2]);
if(Math.abs(s[ax]-s[ax+2])>tol||len<1*u)continue;
var c=(s[ax]+s[ax+2])/2,k=Math.round(c/(.012*u)),row=groups[ax].get(k);
if(!row){row={c:c,iv:[],max:0};groups[ax].set(k,row);}
if(len>row.max){row.max=len;row.c=c;}
row.iv.push([Math.min(s[v],s[v+2]),Math.max(s[v],s[v+2])]);
}
});
var out=pts.map(function(p){return{x:p.x,y:p.y};}),changes=0;
pts.forEach(function(p,i){
var n=(i+1)%pts.length,q=pts[n],v=Math.abs(p.x-q.x)<=tol,h=Math.abs(p.y-q.y)<=tol;
if(v===h)return;
var axis=v?'x':'y',other=v?'y':'x',dir=(v?-1:1)*Math.sign(q[other]-p[other])*orientation;
var c=(p[axis]+q[axis])/2,lo=Math.min(p[other],q[other]),hi=Math.max(p[other],q[other]),L=hi-lo;
if(L<8*u)return;
// A diagonal corner needs its own intersection. Do not distort it to
// fit an axis that only describes the next or previous edge.
var prev=pts[(i+pts.length-1)%pts.length],next=pts[(n+1)%pts.length];
if(Math.abs(prev[other]-p[other])>tol||Math.abs(next[other]-q[other])>tol)return;
var candidates=[];
groups[v?0:1].forEach(function(row){
var off=(row.c-c)*dir;if(off<-.24*u||off>6*u)return;
var cov=unionCoverage(row.iv,lo,hi)/L;if(cov<.16)return;
var low=unionCoverage(row.iv,lo,lo+.25*L)/(.25*L),high=unionCoverage(row.iv,hi-.25*L,hi)/(.25*L);
candidates.push({off:off,c:row.c,cov:cov,ends:Math.min(low,high),iv:row.iv});
});
var near=candidates.filter(function(a){return Math.abs(a.off)<=.24*u&&a.cov>=.78;});
near.sort(function(a,b){return Math.abs(a.off)-Math.abs(b.off)||b.cov-a.cov;});
var wall=near[0];
if(!wall&&!candidates.some(function(a){return Math.abs(a.off)<=.24*u&&a.cov>=.32;})){
// A larger inward trim is allowed only where both outer and inner
// wall faces exist, separated by real wall thickness. Long aligned
// runs on both ends allow a door or window opening in the wall.
var outer=candidates.filter(function(a){
return a.off>.24*u&&a.off<=2.4*u&&a.cov>=.70&&a.ends>=.22&&
candidates.some(function(b){return b.off-a.off>=1.1*u&&b.off-a.off<=3*u&&b.cov>=.60&&b.ends>=.20;});
}).sort(function(a,b){return a.off-b.off;});
wall=outer[0];
}
if(!wall||Math.abs(wall.c-c)<.0005*u)return;
out[i][axis]=wall.c;out[n][axis]=wall.c;changes++;
});
if(!changes)return;
var next=cleanPoly(out),prevArea=polyArea(pts),a=polyArea(next);
if(next.length<4||Math.abs(a-prevArea)>prevArea*.045||boundaryProblems(next,f.region,f.scaleDenom||100).length)return;
var local=doc.texts.filter(function(t){return isRoomText(t.text)&&inBox(t,bb)&&pointInPoly(t,pts);});
if(local.some(function(t){return !pointInPoly(t,next);}))return;
if((f.holes||[]).some(function(h){return h.some(function(p){return !pointInOrOn(p,next,.08*u);});}))return;
if(f.lift&&!pointInPoly({x:(f.lift.x0+f.lift.x1)/2,y:(f.lift.y0+f.lift.y1)/2},next))return;
if(f.areaSheetPlan){
var copy=f.areaSheetPlan,k=(f.scaleDenom||100)/copy.scaleDenom;
var dx=copy.pts[0].x-pts[0].x*k,dy=copy.pts[0].y-pts[0].y*k;
copy.pts=next.map(function(p){return{x:p.x*k+dx,y:p.y*k+dy};});
}
f.pts=next;f.source+='; outer edges aligned to architectural walls';
});
}

function verticalOpenings(floors,sheets){
function scale(f){return f.scaleDenom||100;}
function mapBox(r,from,to,right){
var a=bbox(from.pts),b=bbox(to.pts),k=scale(from)/scale(to),dx=(right?b.x1:b.x0)-(right?a.x1:a.x0)*k,dy=b.y0-a.y0*k;
return{x0:r.x0*k+dx,x1:r.x1*k+dx,y0:r.y0*k+dy,y1:r.y1*k+dy};
}
function localBox(segs,r,t){return segs.filter(function(s){
return Math.max(s[0],s[2])>=r.x0-t&&Math.min(s[0],s[2])<=r.x1+t&&Math.max(s[1],s[3])>=r.y0-t&&Math.min(s[1],s[3])<=r.y1+t;
});}
function boxRing(b){return[{x:b.x0,y:b.y0},{x:b.x1,y:b.y0},{x:b.x1,y:b.y1},{x:b.x0,y:b.y1}];}
function boxCenter(b){return{x:(b.x0+b.x1)/2,y:(b.y0+b.y1)/2};}
function move(b,x,y){return{x0:b.x0+x,x1:b.x1+x,y0:b.y0+y,y1:b.y1+y};}
function traceBox(segs,hint,u,limit){
var local=localBox(segs,hint,4*u),vals={x0:[],x1:[],y0:[],y1:[]};
for(var key of Object.keys(vals)){
var ix=key[0]==='x'?0:1,other=1-ix,center=hint[key];
var bounds=ix?[hint.x0,hint.x1]:[hint.y0,hint.y1];
var axes=new Map();
local.forEach(function(s){
if(Math.abs(s[ix]-s[ix+2])>.035*u||Math.abs(s[other]-s[other+2])<1*u)return;
if(Math.abs(s[ix]-center)>limit*u)return;
var coord=s[ix],id=Math.round(coord/(.035*u));
var c=axes.get(id);if(!c){c={v:coord,iv:[]};axes.set(id,c);}
c.iv.push([Math.min(s[other],s[other+2]),Math.max(s[other],s[other+2])]);
});
axes.forEach(function(c){
var cov=unionCoverage(c.iv,bounds[0]+1*u,bounds[1]-1*u)/(bounds[1]-bounds[0]-2*u);
if(cov>=.62)vals[key].push({v:c.v,s:cov-Math.abs(c.v-center)*.48/u});
});
vals[key].sort(function(a,b){return b.s-a.s;});
if(!vals[key].length)return null;
}
var out={x0:vals.x0[0].v,x1:vals.x1[0].v,y0:vals.y0[0].v,y1:vals.y1[0].v};
if(Math.abs((out.x1-out.x0)-(hint.x1-hint.x0))>1.05*u||Math.abs((out.y1-out.y0)-(hint.y1-hint.y0))>1.05*u)return null;
return out;
}
function calcPlan(f){
if(f.areaPlan)return{map:function(b){return move(b,f.areaPlan.dx,f.areaPlan.dy);},sheet:sheets[f.sheetIndex||0],lift:f.areaPlan.lift||pairedLift(f),a:f.areaPlan};
return null;
}
floors.forEach(function(f){
if(f.lift||f.areaOnly||!f.pts.length||FLOOR_ORDER[f.key]<2)return;
var sec=sheets[f.sheetIndex||0],ac=calcPlan(f),u=100/scale(f);
if(!sec||!ac)return;
var src=floors.filter(function(p){return !p.areaOnly&&p.lift&&p.pts.length&&FLOOR_ORDER[p.key]<FLOOR_ORDER[f.key]&&calcPlan(p);}).sort(function(a,b){return FLOOR_ORDER[b.key]-FLOOR_ORDER[a.key];});
if(!src.length)return;
var p=src[0],prev=calcPlan(p),proposals=[];
[true,false].forEach(function(right){
var hint=mapBox(p.lift,p,f,right),r=traceBox(sec.segs,hint,u,1.6);
if(!r||!boxRing(r).every(function(q){return pointInPoly(q,f.pts);}))return;
var local=localBox(sec.segs,r,2*u), pos=boxCenter(r);
if(sec.texts.some(function(t){return isRoomText(t.text)&&inBox(t,r);}))return;
var cr=ac.map(r), calc=traceBox(ac.sheet.segs,cr,u,.75);
var b=prev.lift, token=b&&prev.sheet.texts.find(function(t){return /^[A-Z]$/i.test(t.text.trim())&&inBox(t,b);});
var repeated=!!(calc&&token&&ac.sheet.texts.some(function(t){return t.text.trim().toUpperCase()===token.text.trim().toUpperCase()&&inBox(t,calc);}));
var cap=false;
if(f.key==='ROOF'){
var corners=boxRing(r);
cap=local.some(function(s){return [0,1].some(function(j){var v=corners[j],w=corners[j+2];
return Math.min(Math.hypot(s[0]-v.x,s[1]-v.y)+Math.hypot(s[2]-w.x,s[3]-w.y),Math.hypot(s[0]-w.x,s[1]-w.y)+Math.hypot(s[2]-v.x,s[3]-v.y))<2*u;});});
// A roof schedule can show the outside of the lift core instead of
// its clear shaft. Register the measured architectural hole only
// where the mapped shaft falls inside that confirmed footprint.
var outer={x0:cr.x0-2*u,x1:cr.x1+2*u,y0:cr.y0-2*u,y1:cr.y1+2*u};
var enclosure=traceBox(ac.sheet.segs,outer,u,.65);
cap=cap&&!!enclosure&&boxRing(cr).every(function(q){return inBox(q,enclosure);})&&boxRing(cr).every(function(q){return inBox(q,ac.a.region)&&pointInPoly({x:q.x-ac.a.dx,y:q.y-ac.a.dy},f.pts);});
}
if(!repeated&&!cap)return;
if(!proposals.some(function(q){var qc=boxCenter(q);return Math.hypot(qc.x-pos.x,qc.y-pos.y)<.55*u;}))proposals.push(r);
});
if(proposals.length===1){
f.lift=Object.assign(proposals[0],{on:true});
f.areaPlan.lift=Object.assign(ac.map(f.lift),{on:true});
f.source+='; shaft traced against the preceding floor and both plans';
}
});
/* A crossed space is a local upper-floor void. A continuous opening
   can run through any number of levels: each upper slab with the same
   X or an open-to-below label is cut; a later slab with actual rooms
   is not cut merely because the lower floor had a void there. */
floors.forEach(function(f){
if(f.areaOnly||!f.pts.length||!f.region)return;
var below=floors.filter(function(o){return !o.areaOnly&&o.pts.length&&FLOOR_ORDER[o.key]<FLOOR_ORDER[f.key];})
.sort(function(a,b){return FLOOR_ORDER[b.key]-FLOOR_ORDER[a.key];})[0];
if(!below)return;
var sec=sheets[f.sheetIndex||0],u=100/scale(f), bb=bbox(f.pts),scope=localBox(sec.segs,bb,0);
var pos=new Map(),neg=[];
function key(x,y){return x+','+y;}
scope.forEach(function(s){
var x0=Math.min(s[0],s[2]),x1=Math.max(s[0],s[2]),y0=Math.min(s[1],s[3]),y1=Math.max(s[1],s[3]);
var w=x1-x0,h=y1-y0;
if(w<22*u||h<22*u||w>145*u||h>145*u)return;
var b={x0:x0,x1:x1,y0:y0,y1:y1};
if(!boxRing(b).every(function(p){return pointInPoly(p,f.pts)&&!pointOnBoundary(p,f.pts,.08*u);}))return;
if((s[2]-s[0])*(s[3]-s[1])>0){var id=key(Math.round(x0/u),Math.round(y0/u));if(!pos.has(id))pos.set(id,[]);pos.get(id).push(b);}
else neg.push(b);
});
neg.forEach(function(r){
var a=r.x0,u0=r.y0, hits=[];
for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++)hits=hits.concat(pos.get(key(Math.round(a/u)+i,Math.round(u0/u)+j))||[]);
if(!hits.some(function(v){return ['x0','y0','x1','y1'].every(function(k){return Math.abs(v[k]-r[k])<.2*u;});}))return;
var ring=boxRing(r),c=boxCenter(r),local=localBox(scope,r,3*u);
if((f.holes||[]).some(function(h){return pointInPoly(c,h);})||(f.lift&&inBox(c,f.lift)))return;
if(sec.texts.some(function(t){return isRoomText(t.text)&&inBox(t,r);}))return;
if(polygonSupported(ring,local,u)<.74)return;
if(![true,false].some(function(right){return boxRing(mapBox(r,f,below,right)).every(function(q){return pointInPoly(q,below.pts);});}))return;
(f.holes||(f.holes=[])).push(ring);
if(f.areaSheetPlan){
var a=f.areaSheetPlan,k=f.scaleDenom/a.scaleDenom;
var dx=a.pts[0].x-f.pts[0].x*k,dy=a.pts[0].y-f.pts[0].y*k;
(a.holes||(a.holes=[])).push(ring.map(function(q){return{x:q.x*k+dx,y:q.y*k+dy};}));
}
f.source+='; X-marked upper opening excluded';
});
});
}

function detectAllFloors(doc){
var sheets=(doc.sheets&&doc.sheets.length)?doc.sheets:[doc];
if(sheets.length===1){
var single=detectFloors(sheets[0]);
single.floors.forEach(function(f){
f.sheetIndex=sheets[0].sheetIndex||0;
f.sheetName=sheets[0].sheetName||'';});
refineExteriorWalls(single.floors,sheets);
verticalOpenings(single.floors,sheets);
applyLiftPolicy(single.floors);
return single;
}
var perSheet=sheets.map(function(sh){
return{sheet:sh,det:detectFloors(sh)};});
var floors=[],warnings=[],labels=[],layouts=[];
perSheet.forEach(function(r){
warnings=warnings.concat(r.det.warnings);
labels=labels.concat(r.det.labels);
layouts=layouts.concat(r.det.layouts||[]);
r.det.floors.forEach(function(f){
f.sheetIndex=r.sheet.sheetIndex||0;
f.sheetName=r.sheet.sheetName||'';
floors.push(f);
});
});
/* merge an area-calculation sheet into its architectural floor */
floors=floors.filter(function(f){
if(!f.areaOnly||!f.pts.length)return true;
var arch=null;
floors.forEach(function(o){
if(!arch&&o!==f&&!o.areaOnly&&o.key===f.key&&
o.sheetIndex!==f.sheetIndex&&!o.areaPlan&&!o.areaSheetPlan&&
o.pts.length)arch=o;});
if(!arch)return true;
var target=sheets[f.sheetIndex], k=arch.scaleDenom/f.scaleDenom;
var loc=geometryRegistration(arch.pts,f.pts,k,target.segs,100/f.scaleDenom);
if(!loc){
(arch.check||(arch.check=[])).push('area-calculation sheet was not aligned');
return false;
}
arch.areaSheetPlan=placementAt(arch,loc,f.region,f.sheetIndex,f.scaleDenom);
if(f.lift)arch.areaSheetPlan.lift=f.lift;
else if(f.liftLabel)arch.areaSheetPlan.lift=null;
arch.areaSheetPlan.liftLabel=f.liftLabel;
return false;
});
/* He measures from the architectural plans. A sheet that carries only an
area-calculation plan is not a source, so its floors are dropped when the
drawing has architectural floors at all. Every sheet is examined wherever
it sits in the file; none is assumed to be among the first. */
if(floors.some(function(f){return !f.areaOnly;}))floors=floors.filter(function(f){return !f.areaOnly;});
floors.sort(function(a,b){
var d=(FLOOR_ORDER[a.key]??99)-(FLOOR_ORDER[b.key]??99);
return d||((a.sheetIndex||0)-(b.sheetIndex||0));});
refineExteriorWalls(floors,sheets);
verticalOpenings(floors,sheets);
applyLiftPolicy(floors);
var scaleDenom=100,scaleFound=false;
perSheet.forEach(function(r){
if(r.det.scaleFound&&!scaleFound){
scaleDenom=r.det.scaleDenom;scaleFound=true;}});
return{floors:floors,scaleDenom:scaleDenom,scaleFound:scaleFound,
warnings:warnings,labels:labels,layouts:layouts};
}

/* ---- export: ONLY editable Dimension markups, nothing fixed ----
Proven structure (v10, opened and edited in Autodesk Design Review;
cloned from a Dimension the engineer drew and saved himself):
- The main graphics stream is NOT touched: no fixed yellow fill, no
outline, no "Area = X m2" label drawn into the drawing. Moving or
deleting the Dimension removes the area completely. (An overlay from
an older export of this tool is stripped if the file is re-uploaded.)
- Each floor gets ONE Dimension markup per plan — architectural and
area-calculation — identical boundary and sq units:
markup private XML: <Area2D> (never <Dimension>), type Guid
{4CC35502-D569-4670-BA14-933CD45FDDF1}, Points in paper inches =
polygon vertices, first vertex repeated, label anchor last;
Cloud="0" Rotation="0." IsMarkup="true" MarkupVersion="4.1.0.0"
plus the exact 16 FormatProperty entries ADR writes (yellow
50% fill, no border, red text). No lock/editable fields at all —
unlocked/editable/deletable is the ABSENCE of any lock property.
object definition: <Instance> newest first, IDs descending from
2147483641, _MarkupType="Dimension",
_DisplayType="Area Measurement" (never "Dimension"),
Name/Label "Dimension:~ N sq units" (no space after the colon).
markup W2D stream: (Node <id> 'AC_AREA_<FLOOR>') yellow 50% fill
polygon (exact point count, no border) + red "~ N sq units"
text, appended after the original compressed block — balanced
braces, never an extra '}'.
- Lift: counted once only on the basement if present, else ground.
On other floors the lift void is excluded DIRECTLY from that
floor's Dimension polygon (a zero-width slit from the boundary to the
lift corner, around the void, and back), so the Dimension's own
sq units are already net. No separate lift Dimension.
- sq units = paper area in in² × 2540² = paper mm² × 10000.
At scale 1/100, sq units / 1,000,000 = m².
- MarkupPrivate root is upgraded exactly as ADR 14 writes it
(Version 14.0.0.177 / CompatibleVersion 4.1.0.0), existing stamps gain
MarkupVersion="2.0.0.0", descriptor size attributes are refreshed,
and the (DWF V06.20) prefix + ZIP offsets including it are kept. */
function signedArea(pts){
if(pts.length<3)return 0;
var o=pts[0],s=0;
for(var i=1;i+1<pts.length;i++){
var p=pts[i],q=pts[i+1];
s+=(p.x-o.x)*(q.y-o.y)-(q.x-o.x)*(p.y-o.y);
}
return s/2;
}
function liftRectOf(floor){
if(!floor.lift||!floor.lift.on)return null;
var L=floor.lift;
var rect={x0:Math.min(L.x0,L.x1),y0:Math.min(L.y0,L.y1),
x1:Math.max(L.x0,L.x1),y1:Math.max(L.y0,L.y1)};
return (rect.x1-rect.x0>0.5&&rect.y1-rect.y0>0.5)?rect:null;
}
function segCross(a,b,c,d){
function cr(o,p,q){return (p.x-o.x)*(q.y-o.y)-(p.y-o.y)*(q.x-o.x);}
var d1=cr(c,d,a),d2=cr(c,d,b),d3=cr(a,b,c),d4=cr(a,b,d);
return ((d1>0)!==(d2>0))&&((d3>0)!==(d4>0))&&
Math.abs(d1)>1e-9&&Math.abs(d2)>1e-9&&Math.abs(d3)>1e-9&&Math.abs(d4)>1e-9;
}
/* The Dimension polygon for a floor: the boundary itself, with the lift
void cut out of the same ring on non-ground floors. */
function cutInterior(pts,hole){
if(hole.length<3||!hole.every(function(p){return pointInPoly(p,pts);}))return null;
for(var a=0;a<hole.length;a++)for(var b=0;b<pts.length;b++)
if(segCross(hole[a],hole[(a+1)%hole.length],pts[b],pts[(b+1)%pts.length]))return null;
var orient=signedArea(pts), h=hole.slice();
if(orient*signedArea(h)>0)h.reverse();
var best=null;
h.forEach(function(corner,ci){
for(var i=0;i<pts.length;i++){
var a=pts[i],b=pts[(i+1)%pts.length],abx=b.x-a.x,aby=b.y-a.y,L2=abx*abx+aby*aby;
if(!L2)continue;
var t=clamp(((corner.x-a.x)*abx+(corner.y-a.y)*aby)/L2,0,1);
var x={x:a.x+abx*t,y:a.y+aby*t}, d=dist(x,corner);
if(d<0.02)continue;
var safe=[0.05,0.25,0.5,0.75,0.95].every(function(t){
var p={x:x.x+(corner.x-x.x)*t,y:x.y+(corner.y-x.y)*t};
return pointInPoly(p,pts)&&!pointInPoly(p,h);});
if(!safe)continue;
for(var j=0;j<pts.length&&safe;j++)if(j!==i&&segCross(x,corner,pts[j],pts[(j+1)%pts.length]))safe=false;
for(var j=0;j<h.length&&safe;j++)if(segCross(x,corner,h[j],h[(j+1)%h.length]))safe=false;
if(!safe)continue;
var score=d*(Math.abs(x.x-corner.x)<0.01||Math.abs(x.y-corner.y)<0.01?0.6:1);
if(!best||score<best.score)best={edge:i,x:x,j:ci,score:score};
}
});
if(!best)return null;
var out=[];
for(var i=0;i<pts.length;i++){
out.push(pts[i]);
if(i!==best.edge)continue;
if(dist(best.x,pts[i])>0.001)out.push(best.x);
for(var j=0;j<h.length;j++)out.push(h[(best.j+j)%h.length]);
out.push(h[best.j]);
if(dist(best.x,pts[(i+1)%pts.length])>0.001)out.push(best.x);
}
var target=polyArea(pts)-polyArea(h);
return target>0&&Math.abs(polyArea(out)-target)<0.0001?out:null;
}
function dimensionPolygon(floor){
var pts=cleanPoly(floor.pts), lift=liftRectOf(floor), holes=(floor.holes||[]).slice();
if(lift){
// An exact existing deduction must not be cut twice. Where the shaft
// is fully outside the boundary, nothing more needs subtracting.
var ring=[{x:lift.x0,y:lift.y0},{x:lift.x1,y:lift.y0},
{x:lift.x1,y:lift.y1},{x:lift.x0,y:lift.y1}];
function crossesShaft(poly){
var inset=0.001, inner={x0:lift.x0+inset,y0:lift.y0+inset,x1:lift.x1-inset,y1:lift.y1-inset};
var edge=[{x:inner.x0,y:inner.y0},{x:inner.x1,y:inner.y0},{x:inner.x1,y:inner.y1},{x:inner.x0,y:inner.y1}];
return poly.some(function(a,i){return inBox(a,inner)||edge.some(function(b,j){
return segCross(a,poly[(i+1)%poly.length],b,edge[(j+1)%4]);});});
}
var center={x:(lift.x0+lift.x1)/2,y:(lift.y0+lift.y1)/2};
var covered=holes.some(function(h){return pointInPoly(center,h)&&!crossesShaft(h);});
var outside=!pointInPoly(center,pts)&&!crossesShaft(pts);
if(!covered&&!outside)holes.unshift(ring);
}
for(var i=0;i<holes.length;i++){
var next=cutInterior(pts,holes[i]);
if(!next)return [];
pts=next;
}
return pts;
}
/* Label anchor inside the floor, clear of the lift void: the roomiest
interior point, shifted left so the Dimension text sits inside. */
function labelAnchor(pts,lift){
var bb=bbox(pts),best=null;
var step=Math.max(1.5,Math.min(bb.w,bb.h)/55);
function clearance(p){
var d=1e18;
for(var i=0;i<pts.length;i++){
var a=pts[i],b=pts[(i+1)%pts.length];
var abx=b.x-a.x,aby=b.y-a.y,L2=abx*abx+aby*aby;
var t=L2?clamp(((p.x-a.x)*abx+(p.y-a.y)*aby)/L2,0,1):0;
d=Math.min(d,Math.hypot(p.x-(a.x+abx*t),p.y-(a.y+aby*t)));
}
if(lift){
var dx=Math.max(lift.x0-p.x,0,p.x-lift.x1),dy=Math.max(lift.y0-p.y,0,p.y-lift.y1);
d=Math.min(d,Math.hypot(dx,dy));
}
return d;
}
for(var x=bb.x0+step;x<bb.x1;x+=step)
for(var y=bb.y0+step;y<bb.y1;y+=step){
var p={x:x,y:y};
if(!pointInPoly(p,pts))continue;
if(lift&&x>lift.x0-2&&x<lift.x1+2&&y>lift.y0-2&&y<lift.y1+2)continue;
var c=clearance(p);
if(!best||c>best.c)best={x:x,y:y,c:c};
}
if(!best)return{x:bb.cx,y:bb.cy};
var offsets=[[-45,-2],[-32,-2],[-18,-2],[0,-2],[-45,4],[-18,4],[0,4]];
for(var i=0;i<offsets.length;i++){
var a={x:best.x+offsets[i][0],y:best.y+offsets[i][1]};
if(pointInPoly(a,pts)&&
!(lift&&a.x>lift.x0-1&&a.x<lift.x1+1&&a.y>lift.y0-1&&a.y<lift.y1+1)&&
clearance(a)>2.5)return a;
}
return{x:best.x,y:best.y};
}
function insertBeforeEnd(bytes,text){
var enc=new TextEncoder(),ins=enc.encode(text);
var marker=enc.encode('(EndOfDWF)'),idx=-1;
for(var i=bytes.length-marker.length;i>=0;i--){
var ok=true;for(var j=0;j<marker.length;j++)if(bytes[i+j]!==marker[j]){ok=false;break;}
if(ok){idx=i;break;}
}
if(idx<0)idx=bytes.length;
var out=new Uint8Array(bytes.length+ins.length);
out.set(bytes.subarray(0,idx),0);out.set(ins,idx);out.set(bytes.subarray(idx),idx+ins.length);
return out;
}
/* Remove this tool's earlier fixed overlay / Dimension nodes from a W2D
stream (ASCII appendages only; ADR-compressed content is untouched). */
function bytesToLatin1(bytes){
var s='';
for(var i=0;i<bytes.length;i+=32768)
s+=String.fromCharCode.apply(null,bytes.subarray(i,i+32768));
return s;
}
function stripStreamAppendage(bytes,pattern,replace){
/* true latin1 byte<->char mapping: TextDecoder('iso-8859-1') is really
windows-1252 and would corrupt bytes 0x80-0x9F in the drawing stream */
var text=bytesToLatin1(bytes);
var stripped=text.replace(pattern,replace||'');
if(stripped===text)return{data:bytes,changed:false};
var out=new Uint8Array(stripped.length);
for(var i=0;i<stripped.length;i++)out[i]=stripped.charCodeAt(i)&0xFF;
return{data:out,changed:true};
}
// Keep the editable Area2D properties and the W2D fill at the same opacity.
var AREA_FILL_RGBA=[255,255,0,51]; // Yellow at Design Review Fill Transparency 80% (20% alpha).
var AREA_FILL_PACKED=(AREA_FILL_RGBA[0]<<24)|(AREA_FILL_RGBA[1]<<16)|(AREA_FILL_RGBA[2]<<8)|AREA_FILL_RGBA[3];
var AREA2D_FORMAT=
'<FormatProperties Guid="{A10D0A88-7D86-45B3-B4D8-B92AB957C933}">'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50001" Name="FONT" Enabled="true" StrValue="Arial" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50002" Name="FONTSIZE" Enabled="true" IntValue="10" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50003" Name="BOLD" Enabled="true" BoolValue="false" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50004" Name="ITALICS" Enabled="true" BoolValue="false" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50005" Name="UNDERLINE" Enabled="true" BoolValue="false" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50006" Name="TEXTALIGNMENT" Enabled="true" IntValue="0" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50007" Name="TEXTCOLOR" Enabled="true" UIntValue="-16776961" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50008" Name="LINECOLOR" Enabled="false" UIntValue="-16776961" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50009" Name="FILLCOLOR" Enabled="true" UIntValue="'+AREA_FILL_PACKED+'" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50010" Name="LINEWEIGHT" Enabled="false" DblValue="0.25" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50011" Name="LINEPATTERN" Enabled="false" IntValue="0" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50012" Name="ARROW_START" Enabled="false" IntValue="0" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50013" Name="NOFILL" Enabled="false" BoolValue="false" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50014" Name="NOBORDER" Enabled="false" BoolValue="true" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50015" Name="NOTRANSPARENCY" Enabled="true" BoolValue="true" ModifierType="0" ModifierUIntVal="0"/>'+
'<FormatProperty Guid="{617C964C-2237-48D7-BE44-6E6BFE882316}" Type="50016" Name="ARROW_END" Enabled="false" IntValue="0" ModifierType="0" ModifierUIntVal="0"/>'+
'</FormatProperties>';
/* Export guard: refuse to write a Dimension that is flagged uncertain,
outside its plan/paper, spiked, self-crossing or implausible at the
drawing scale. Better no download than a wrong yellow polygon. */
function placementMeasure(p,scaleDenom){
var d=p.scaleDenom||p.floor.scaleDenom||scaleDenom||100,k=d*d/1e6;
var net=dimensionPolygon(p), base=dimensionPolygon(Object.assign({},p,{lift:null}));
return net.length&&base.length?{net:polyArea(net)*k,base:polyArea(base)*k,liftOut:!!liftRectOf(p)}:null;
}
function assertExportable(doc,floors,scaleDenom){
/* Keep dubious outlines out of the exported DWF. The owner can
explicitly exclude a floor if only a partial result is wanted. */
var included=floors.filter(function(f){return f.include;});
if(!included.length)throw new Error('No floor boundary to save.');
var placements=[];
included.forEach(function(f){
if(f.check&&f.check.length)throw new Error('No confirmed boundary for '+f.name+'.');
/* the shape that actually gets exported is the Dimension polygon, an
outset of the boundary. An outset can pinch at a sharp corner and fill as
a bow-tie even when the boundary itself is sound, so the exported shape
is checked for a repeated vertex too. */
(function(dp){
var u=100/(f.scaleDenom||scaleDenom||100),pairs=[];
for(var i=0;i<dp.length;i++)
for(var j=i+1;j<dp.length;j++)
if(Math.hypot(dp[i].x-dp[j].x,dp[i].y-dp[j].y)<0.05*u)pairs.push([i,j]);
/* A lift cut is exported as a keyhole: the outline runs down one side of
the shaft and back up the same seam, so it visits two points twice. That
is the correct shape, not a bow-tie. Only a ring that revisits more than
the two seam points is refused. */
if(pairs.length>2)
throw new Error('The exported outline for '+f.name+' crosses itself. Trace the floor again.');
})(dimensionPolygon(f));
var copies=floorPlacements(f), first=null;
copies.forEach(function(copy){
var m=placementMeasure(copy,scaleDenom);
if(!m)throw new Error('No confirmed boundary or lift deduction for '+copy.name+'.');
if(first&&Math.abs(m.base-first.base)>0.0049)
throw new Error('Floor areas do not match between plan copies before the lift deduction.');
if(first&&m.liftOut===first.liftOut&&Math.abs(m.net-first.net)>0.0049)
throw new Error('Floor areas do not match between plan copies after the lift deduction.');
first=first||m;
placements.push(copy);
});
});
return placements;
}
function newGuid(){
function h(n){var s='';for(var i=0;i<n;i++)
s+='0123456789ABCDEF'[Math.floor(Math.random()*16)];return s;}
return h(8)+'-'+h(4)+'-4'+h(3)+'-'+'89AB'[Math.floor(Math.random()*4)]+
h(3)+'-'+h(12);
}
/* A DWF plotted fresh from AutoCAD may carry no markup resources at
all. That must not kill the download: create the three markup
resources (vector markup W2D, object definition, markup private)
cloned from the Design Review structure, register them in the page
descriptor and the manifest, and export into them. The original
drawing stream is never touched. */
function ensureMarkup(doc){
if(doc.markupEntry&&doc.objectDefEntry&&doc.markupPrivateEntry)return doc;
if(!doc.descriptorEntry||!doc.entries||!doc.entries.length)
throw new Error('This file has no DWF sheet section to save the '+
'Dimension into. Plot it to DWF (not DWFx) and upload that DWF.');
var enc=new TextEncoder(),dec=new TextDecoder('utf-8');
var out={};Object.keys(doc).forEach(function(k){out[k]=doc[k];});
out.entries=doc.entries.slice();
var sepAt=Math.max(doc.descriptorEntry.name.lastIndexOf('\\'),
doc.descriptorEntry.name.lastIndexOf('/'));
var folder=sepAt>=0?doc.descriptorEntry.name.slice(0,sepAt+1):'';
var taken={};out.entries.forEach(function(en){taken[en.name]=1;});
function freshName(ext){
var name;do{name=folder+newGuid()+ext;}while(taken[name]);
taken[name]=1;return name;
}
var unitFactor=doc.paperUnitFactor||
(doc.paper&&doc.paper.unitFactor)||1;
var markupScale=1e-5/unitFactor; /* 1e-5 mm per markup unit */
var descriptor=doc.descriptor||dec.decode(doc.descriptorEntry.data);
var prefixM=descriptor.match(/<([\w.-]+):(?:GraphicResource|Resource)\b/);
var px=prefixM?prefixM[1]+':':'';
var additions=[];
if(!out.markupEntry){
var mGuid=newGuid(),mName=freshName('.w2d');
out.markupEntry={name:mName,
data:enc.encode('(W2D V06.00)\n(EndOfDWF)\n')};
out.markupRes={role:'2d vector markup',href:mName,objectId:mGuid,
mime:'application/x-w2d',a:markupScale,b:0,c:0,d:markupScale,
e:0,f:0,scaleX:markupScale,scaleY:markupScale,offX:0,offY:0};
additions.push({entry:out.markupEntry,role:'2d vector markup',
mime:'application/x-w2d',
tag:'<'+px+'GraphicResource role="2d vector markup" '+
'mime="application/x-w2d" href="'+mName+'" title="Markup.w2d" '+
'size="'+out.markupEntry.data.length+'" objectId="'+mGuid+'" '+
'transform="'+markupScale+' 0 0 0 0 '+markupScale+
' 0 0 0 0 1 0 0 0 0 1"/>'});
}
if(!out.objectDefEntry){
var oGuid=newGuid(),oName=freshName('.xml');
out.objectDefEntry={name:oName,data:enc.encode(
'<PageObjectDefinition><Objects>'+
'<Object id="__MarkupObject__"/></Objects>'+
'<Instances></Instances></PageObjectDefinition>')};
out.objectDefRes={role:'markup object definition',href:oName,
objectId:oGuid,mime:'text/xml'};
additions.push({entry:out.objectDefEntry,
role:'markup object definition',mime:'text/xml',
tag:'<'+px+'Resource role="markup object definition" '+
'mime="text/xml" href="'+oName+'" '+
'size="'+out.objectDefEntry.data.length+'" objectId="'+oGuid+'"'+
(out.markupRes&&out.markupRes.objectId?
' parentObjectId="'+out.markupRes.objectId+'"':'')+'/>'});
}
if(!out.markupPrivateEntry){
var pGuid=newGuid(),pName=freshName('.xml');
out.markupPrivateEntry={name:pName,data:enc.encode('')};
out.markupPrivateRes={role:'markup private',href:pName,
objectId:pGuid,mime:'text/xml'};
additions.push({entry:out.markupPrivateEntry,
role:'markup private',mime:'text/xml',
tag:'<'+px+'Resource role="markup private" mime="text/xml" '+
'href="'+pName+'" title="Markup_private" size="0" '+
'objectId="'+pGuid+'"/>'});
}
additions.forEach(function(a){out.entries.push(a.entry);});
var tags=additions.map(function(a){return a.tag;}).join('');
if(/<\/[\w.-]+:Resources>|<\/Resources>/.test(descriptor))
descriptor=descriptor.replace(/<\/[\w.-]+:Resources>|<\/Resources>/,
function(m){return tags+m;});
else if(/<\/[\w.-]+:Page>|<\/Page>/.test(descriptor))
descriptor=descriptor.replace(/<\/[\w.-]+:Page>|<\/Page>/,
function(m){return '<'+px+'Resources>'+tags+'</'+px+'Resources>'+m;});
else descriptor=descriptor.replace(/<\/[\w.:-]+>\s*$/,
function(m){return '<'+px+'Resources>'+tags+'</'+px+'Resources>'+m;});
out.descriptor=descriptor;
/* register the new resources in the manifest section that already
lists this sheet, so Design Review sees the same package */
if(doc.manifestEntry&&doc.manifestEntry.data){
var manifest=dec.decode(doc.manifestEntry.data);
/* register in THIS section's Toc, whatever prefix the manifest
uses — resources missing from the manifest are ignored by
Design Review, which reads as "the file did nothing" */
var mpxM=manifest.match(/<([\w.-]+):(?:Manifest|Toc)\b/);
var mpx=mpxM?mpxM[1]+':':'';
function manifestAt(name){
if(!name)return -1;
var at=manifest.indexOf('href="'+name+'"');
if(at<0)at=manifest.indexOf('href="'+
name.replace(/\\/g,'/')+'"');
if(at<0)at=manifest.indexOf('href="'+
name.replace(/\//g,'\\')+'"');
return at;
}
var secAt=manifestAt(doc.mainEntry?doc.mainEntry.name:'');
if(secAt<0&&doc.descriptorEntry)
secAt=manifestAt(doc.descriptorEntry.name);
var tocEnd=secAt>=0?manifest.indexOf('</'+mpx+'Toc>',secAt):-1;
if(tocEnd<0)throw new Error('This drawing sheet could not be located in the DWF package.');
if(tocEnd>=0){
var resTags=additions.map(function(a){
return '<'+mpx+'Resource role="'+a.role+'" mime="'+a.mime+
'" href="'+a.entry.name+'"/>';}).join('');
manifest=manifest.slice(0,tocEnd)+resTags+manifest.slice(tocEnd);
out.manifestEntry={name:doc.manifestEntry.name,
data:enc.encode(manifest)};
out.entries=out.entries.map(function(en){
return en.name===out.manifestEntry.name?out.manifestEntry:en;});
out._manifestChanged=true;
}
}
out._markupCreated=true;
return out;
}
/* Write one section's Dimensions into that section's own markup
resources, using that section's paper units, markup transform and
coordinate shift. shared carries the package entries/manifest so
several sections accumulate into one output file. */
async function buildSheetDWF(sheet,placements,floors,scaleDenom,shared){
var enc=new TextEncoder(),dec=new TextDecoder('utf-8');
/* Per-section placement guard: a Dimension is only written when
its boundary actually lies on this section's paper. A boundary
outside the sheet, larger than the sheet, or covering the whole
sheet frame is a detection/transform failure — writing it is
what produced huge yellow rectangles far above the plans.
Better no Dimension on that sheet than a wrong one. */
var expectedPlacements=placements.length;
if(sheet.paper&&sheet.paper.w&&sheet.paper.h){
var gk=sheet.geomK||1,sh=sheet.coordShift||{x:0,y:0};
var px0=(sheet.paper.x0||0)*gk+sh.x,py0=(sheet.paper.y0||0)*gk+sh.y,
pw=sheet.paper.w*gk,ph=sheet.paper.h*gk;
placements=placements.filter(function(pl){
var bb=bbox(pl.pts);
var ix=Math.max(0,Math.min(bb.x1,px0+pw)-Math.max(bb.x0,px0)),
iy=Math.max(0,Math.min(bb.y1,py0+ph)-Math.max(bb.y0,py0));
var overlap=(ix*iy)/Math.max(1,bb.w*bb.h);
if(overlap<0.985)return false;
if(bb.w>1.15*pw||bb.h>1.15*ph)return false;
var rectness=polyArea(pl.pts)/Math.max(1,bb.w*bb.h);
if(rectness>0.97&&bb.w>0.92*pw&&bb.h>0.92*ph)return false;
return true;
});
if(placements.length!==expectedPlacements)
throw new Error('No confirmed boundary on the drawing sheet.');
}
var doc={};Object.keys(sheet).forEach(function(k){doc[k]=sheet[k];});
doc.entries=shared.entries;doc.manifestEntry=shared.manifestEntry;
doc=ensureMarkup(doc);
shared.entries=doc.entries;shared.manifestEntry=doc.manifestEntry;
/* Markup stream coordinates: invert the markup resource's full
affine transform (scale, Y-flip/rotation and origin offset), in
paper units normalised to mm. Using only scaleX — or treating an
inch-based markup transform as millimetres — is what threw the
yellow Dimension huge and above the plans on other files. */
var paperUnitFactor=doc.paperUnitFactor||
(doc.paper&&doc.paper.unitFactor)||1;
var markupAff=doc.markupRes&&affineInvert(affineOf(doc.markupRes))?
affineOf(doc.markupRes):{a:1e-5/paperUnitFactor,b:0,c:0,d:1e-5/paperUnitFactor,e:0,f:0};
var markupAffMm=affineScale(markupAff,paperUnitFactor);
var markupInv=affineInvert(markupAffMm);
if(!markupInv)throw new Error('Unsupported markup coordinates.');
var coordShift=doc.coordShift||{x:0,y:0};
var geomK=doc.geomK||1;
/* Internal points may have been centred (coordShift) and unit-
calibrated (geomK) for detection; export maps them back to the
paper coordinates Design Review renders the drawing at, so the
Dimension lands exactly on its plan. */
function exportPt(p){return{x:(p.x-coordShift.x)/geomK,
y:(p.y-coordShift.y)/geomK};}
function markRaw(p){var q=exportPt(p);
return affineApply(markupInv,q.x,q.y);}
function markPt(p){var r=markRaw(p);
var x=Math.round(r.x),y=Math.round(r.y);
if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||
x<-2147483648||x>2147483647||y<-2147483648||y>2147483647)
throw new Error('A Dimension is outside the DWF coordinate range.');
return x+','+y;}
var markupUnitMm=Math.sqrt(Math.abs(markupAffMm.a*markupAffMm.d-
markupAffMm.b*markupAffMm.c))||1e-5;
var fontHeight=Math.max(1,Math.round(3.52777/markupUnitMm));
function fmtInch(mm){return String(parseFloat((mm/25.4).toPrecision(12)));}

/* Existing drawing and manual dimensions are not ours to change.
Replace only markup nodes identified as this tool's earlier output. */
var knownNodes=new Set(),removedIds=[];
var markupStrip=stripStreamAppendage(doc.markupEntry.data,
/\(Node (\d+) 'AC_AREA_[^']*'\)\n\(Color 255,255,0,(?:127|51)\)\nF\nP \d+ [-\d ,]+\nf\n(?:\(Color 255,0,0,255\)\(Font \(Name 'MS Shell Dlg'\) \(Height \d+\)\)\n\(Text [-\d,]+ '~ [-\d.,\u066c ]+ sq units'\)\n)?/g,
function(block,id){knownNodes.add(id);return '';});
/* Older builds also put the fill on a layer named AC_BOUNDARY_*; that layer and
   everything inside it is this tool's own earlier output, so remove it too. */
try{
  var layerStrip=stripStreamAppendage(doc.markupEntry.data,
    /\(Layer \d+ 'AC_BOUNDARY_[^']*'\)\n(?:[^\n]*\n)*?(?=\(Layer \d+ '|\/\* EndOfDWF \*\/|\n)/g,
    function(block){ return ''; });
  if(layerStrip.changed) doc.markupEntry.data=layerStrip.data;
}catch(e){}
var priv=dec.decode(doc.markupPrivateEntry.data);
var obj=dec.decode(doc.objectDefEntry.data);
priv=priv.replace(/<Area2D\b[^>]*\/>|<Area2D\b[^>]*>[\s\S]*?<\/Area2D>/g,function(m){
var id=(attr(m.slice(0,m.indexOf('>')+1),'EPlotInstanceID')||'').match(/^__Markup_Instance_Id__(\d+)$/);
if(id&&knownNodes.has(id[1])){removedIds.push(id[1]);return '';}
return m;
});
removedIds.forEach(function(id){
obj=obj.replace(new RegExp(
'<Instance id="__Markup_Instance_Id__'+id+'"[^>]*>[\\s\\S]*?</Instance>'),'');
});

/* --- ADR 14 serialization of the private markup root + stamps --- */
var markupW2dId=(doc.markupRes&&doc.markupRes.objectId)||'';
if(/<MarkupPrivate\b/.test(priv)){
priv=priv.replace(/<MarkupPrivate\b[^>]*>/,function(tag){
tag=setAttr(tag,'Version','14.0.0.177');
tag=setAttr(tag,'CompatibleVersion','4.1.0.0');
if(!attr(tag,'MarkupW2dId')&&markupW2dId)tag=setAttr(tag,'MarkupW2dId',markupW2dId);
return tag;
});
if(/<MarkupPrivate\b[^>]*\/>/.test(priv))
priv=priv.replace(/(<MarkupPrivate\b[^>]*?)\/>/,'$1></MarkupPrivate>');
}else{
priv='<MarkupPrivate Version="14.0.0.177" CompatibleVersion="4.1.0.0"'+
(markupW2dId?' MarkupW2dId="'+markupW2dId+'"':'')+'></MarkupPrivate>';
}
priv=priv.replace(/<CustomStamp\b[^>]*>/g,function(tag){
if(/MarkupVersion=/.test(tag))return tag;
return /\/>$/.test(tag)?tag.replace(/\/>$/,' MarkupVersion="2.0.0.0"/>')
:tag.replace(/>$/,' MarkupVersion="2.0.0.0">');
});

/* --- node IDs descending from 2147483641, skipping existing --- */
var usedNodeIds={},idMatch,idRe=/__Markup_Instance_Id__(\d+)|nodes="(\d+)"/g;
while((idMatch=idRe.exec(obj)))usedNodeIds[idMatch[1]||idMatch[2]]=1;
var nextNodeId=2147483641;
function allocNodeId(){
while(usedNodeIds[nextNodeId])nextNodeId--;
usedNodeIds[nextNodeId]=1;
return nextNodeId--;
}
var usedPropIds={},propMatch,propRe=/<Properties id="([^"]+)"/g;
while((propMatch=propRe.exec(obj)))usedPropIds[propMatch[1]]=1;
function propsId(){
var alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-',s='';
do{s='';for(var i=0;i<22;i++)s+=alphabet[Math.floor(Math.random()*alphabet.length)];}
while(usedPropIds[s]);
usedPropIds[s]=1;
return s;
}
var nowD=new Date();
function pad2(n){return (n<10?'0':'')+n;}
var created=nowD.getFullYear()+'-'+pad2(nowD.getMonth()+1)+'-'+pad2(nowD.getDate())+
'T'+pad2(nowD.getHours())+':'+pad2(nowD.getMinutes())+':'+pad2(nowD.getSeconds())+'.000';
var months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var h12=nowD.getHours()%12||12;
var history='[mnmousa  '+pad2(nowD.getDate())+'-'+months[nowD.getMonth()]+'-'+
String(nowD.getFullYear()).slice(2)+'  '+h12+':'+pad2(nowD.getMinutes())+':'+
pad2(nowD.getSeconds())+' '+(nowD.getHours()<12?'AM':'PM')+'  ('+
pad2(nowD.getUTCHours())+':'+pad2(nowD.getUTCMinutes())+':'+
pad2(nowD.getUTCSeconds())+' GMT)]&#x000D;&#x000A;Created.';

var markupText='',privateDims='',instances='',results=[];
placements.forEach(function(f){
var dimPts=dimensionPolygon(f);
var denom=f.scaleDenom||f.floor.scaleDenom||scaleDenom||100;
var netPaperMm2=polyArea(dimPts);
var netM2=netPaperMm2*denom*denom/1e6;
var label='Area = '+netM2.toFixed(2)+' m2';
/* sq units are read by Design Review from the exported
polygon itself (paper in² × 2540²), so they must be computed
in exported paper coordinates, not calibrated internal ones */
var sqUnits=Math.round(netPaperMm2/(geomK*geomK)*10000);
var dimName='Dimension:~ '+sqUnits+' sq units';
var anchor=labelAnchor(dimPts,null);
var nodeId=allocNodeId();
markupText+="\n(Node "+nodeId+" 'AC_AREA_"+f.suffix+"')\n"+
'(Color '+AREA_FILL_RGBA.join(',')+')\nF\nP '+dimPts.length+' '+dimPts.map(markPt).join(' ')+'\n'+
'f\n';
var pointsAttr=dimPts.concat([dimPts[0],anchor]).map(function(p){
var q=exportPt(p);
return fmtInch(q.x)+' '+fmtInch(q.y);}).join(' ');
privateDims+='<Area2D Guid="{4CC35502-D569-4670-BA14-933CD45FDDF1}" Points="'+
pointsAttr+'" EPlotInstanceID="__Markup_Instance_Id__'+nodeId+
'" Cloud="0" Rotation="0." IsMarkup="true" MarkupVersion="4.1.0.0">'+
AREA2D_FORMAT+'</Area2D>';
var anchorE=exportPt(anchor);
/* _view is the label box in paper millimetres, as Design Review
itself writes it, whatever unit the paper is declared in */
var view=(anchorE.x-58).toFixed(6)+' '+(anchorE.y-14).toFixed(6)+' '+
(anchorE.x+73).toFixed(6)+' '+(anchorE.y+59).toFixed(6);
instances+='<Instance id="__Markup_Instance_Id__'+nodeId+
'" object="__MarkupObject__" nodes="'+nodeId+'">'+
'<Properties id="'+propsId()+'">'+
'<Property name="Created" value="'+created+'" type="timeInstant"/>'+
'<Property name="Author" value="mnmousa" type="string"/>'+
'<Property name="Status" value="&lt;None&gt;" type="string"/>'+
'<Property name="History" value="'+history+'" type="string"/>'+
'<Property name="_view" value="'+view+'" category="hidden" type="string"/>'+
'<Property name="_Version" value="2.1" category="hidden" type="string"/>'+
'<Property name="_MarkupType" value="Dimension" category="hidden" type="string"/>'+
'<Property name="_DisplayType" value="Area Measurement" category="hidden" type="string"/>'+
'<Property name="InstanceId" value="__Markup_Instance_Id__'+nodeId+'" type="string"/>'+
'<Property name="Name" value="'+dimName+'" type="string"/>'+
'<Property name="Label" value="'+dimName+'" type="string"/>'+
'<Property name="Modified" value="'+created+'" type="timeInstant"/>'+
'</Properties></Instance>';
results.push({key:f.floor.key,kind:f.kind,name:f.name,label:label,netM2:netM2,
sqUnits:sqUnits,nodeId:nodeId,points:dimPts.length,scaleDenom:denom,
anchorInside:pointInPoly(anchor,dimPts),
liftExcluded:!!liftRectOf(f),baseM2:placementMeasure(f,scaleDenom).base});
});

if(priv.indexOf('</MarkupPrivate>')>=0)
priv=priv.replace('</MarkupPrivate>',privateDims+'</MarkupPrivate>');
else priv+=privateDims;
if(obj.indexOf('<Instances>')>=0)
obj=obj.replace('<Instances>','<Instances>'+instances);
else if(obj.indexOf('</PageObjectDefinition>')>=0)
obj=obj.replace('</PageObjectDefinition>',
'<Instances>'+instances+'</Instances></PageObjectDefinition>');
else
obj='<PageObjectDefinition><Objects><Object id="__MarkupObject__"/></Objects>'+
'<Instances>'+instances+'</Instances></PageObjectDefinition>';

var newData={};
newData[doc.markupEntry.name]=insertBeforeEnd(markupStrip.data,markupText);
newData[doc.markupPrivateEntry.name]=enc.encode(priv);
newData[doc.objectDefEntry.name]=enc.encode(obj);
var descriptor=doc.descriptor;
/* Rewrite attributes inside the resource tag for an entry. The
descriptor href does not always spell the package entry name the
same way (section folder dropped, slashes flipped, GUID name
only), and a silent no-match here is fatal: the markup stream
below is written in canonical markup units, so if the declared
transform is not actually rewritten to match, Design Review
renders the yellow fill scaled/shifted by the old transform —
a huge rectangle above the plan. Match in order: full href,
the resource's own href/objectId, a unique basename, then a
unique role. Never a bare basename another tag could share. */
function editResourceTag(desc,entryName,fn,resHint){
function norm(s){return String(s||'').replace(/\\/g,'/').toLowerCase();}
var want=norm(entryName),base=want.split('/').pop();
var tags=desc.match(/<[\w.-]+(?::[\w.-]+)?\b[^>]*>/g)||[];
function hrefOf(tag){return norm(attr(tag,'href'));}
var target=null;
function pick(pred){
var hits=tags.filter(pred);
return hits.length===1?hits[0]:null;
}
target=pick(function(tag){return hrefOf(tag)===want;});
if(!target&&resHint&&resHint.href)
target=pick(function(tag){return hrefOf(tag)===norm(resHint.href);});
if(!target&&resHint&&resHint.objectId)
target=pick(function(tag){
return attr(tag,'objectId')===resHint.objectId;});
if(!target)
target=pick(function(tag){
return hrefOf(tag).split('/').pop()===base;});
if(!target&&resHint&&resHint.role)
target=pick(function(tag){
return (attr(tag,'role')||'').toLowerCase()===
resHint.role.toLowerCase();});
if(!target)return desc;
var done=false;
return desc.replace(/<[\w.-]+(?::[\w.-]+)?\b[^>]*>/g,function(tag){
if(!done&&tag===target){done=true;return fn(tag);}
return tag;
});
}
var resHintByName={};
[[doc.mainEntry,doc.mainRes],[doc.markupEntry,doc.markupRes],
[doc.objectDefEntry,doc.objectDefRes],
[doc.markupPrivateEntry,doc.markupPrivateRes]].forEach(function(pair){
if(pair[0])resHintByName[pair[0].name]=pair[1]||null;
});
/* refresh size attributes in descriptor for every changed resource */
Object.keys(newData).forEach(function(name){
if(name===(doc.manifestEntry&&doc.manifestEntry.name))return;
var updated=false;
descriptor=editResourceTag(descriptor,name,function(tag){
updated=true;return setAttr(tag,'size',newData[name].length);
},resHintByName[name]);
if(!updated)throw new Error('A DWF markup resource could not be registered on its sheet.');
});
newData[doc.descriptorEntry.name]=enc.encode(descriptor);

/* Verify that the redundant native markup representations agree. */
var checks=[];
function check(ok,msg){checks.push((ok?'OK: ':'FAIL: ')+msg);}
check(!/Locked|Editable|CanDelete|IsLocked/.test(privateDims+instances),
'no lock/editable fields anywhere (unlocked is their absence)');
check(privateDims.indexOf('<Dimension')<0&&
(privateDims.match(/<Area2D\b/g)||[]).length===placements.length,
placements.length+' Area2D Dimension(s) on the architectural + '+
'area-calculation plans, no invented <Dimension> element');
check(instances.indexOf('_DisplayType" value="Area Measurement"')>=0&&
instances.indexOf('_DisplayType" value="Dimension"')<0,
'_DisplayType is "Area Measurement"');
check(results.every(function(r,i){
return i===0||r.nodeId<results[i-1].nodeId;}),
'node IDs descending from 2147483641: '+
results.map(function(r){return r.nodeId;}).join(', '));
var pCountsOk=true,pMatch,pRe=/\nP (\d+) ([^\n]*)/g;
while((pMatch=pRe.exec('\n'+markupText)))
if(pMatch[2].trim().split(/\s+/).length!==parseInt(pMatch[1],10))pCountsOk=false;
check(pCountsOk,'every polygon point count matches its points exactly');
check(markupText.indexOf('{')<0&&markupText.indexOf('}')<0,
'balanced braces in the markup stream appendage (no extra })');
check(!newData[doc.mainEntry.name],
'main graphics are byte-identical to the input');
results.forEach(function(r){
var m=privateDims.match(new RegExp(
'Points="([^"]*)" EPlotInstanceID="__Markup_Instance_Id__'+r.nodeId+'"'));
var nums=m?m[1].trim().split(/\s+/).map(Number):[];
var ring=[];
for(var i=0;i+3<nums.length;i+=2)ring.push({x:nums[i],y:nums[i+1]});
var sqFromPoints=Math.round(polyArea(ring)*2540*2540);
check(Math.abs(sqFromPoints-r.sqUnits)<=Math.max(2,r.sqUnits*0.0001),
r.name+' Dimension sq units '+r.sqUnits+' matches its polygon'+
(r.liftExcluded?' (lift already excluded, net)':''));
check(nums.length>=6&&
Math.abs(nums[nums.length-4]-nums[0])<1e-9&&
Math.abs(nums[nums.length-3]-nums[1])<1e-9,
r.name+' Points close the ring, label anchor last');
});

results.forEach(function(r){
check(r.anchorInside,r.name+' Dimension label sits inside the boundary');
var twin=results.filter(function(o){
return o.key===r.key&&o.kind!==r.kind;})[0];
if(twin)check(Math.abs(twin.baseM2-r.baseM2)<0.005&&
(twin.liftExcluded!==r.liftExcluded||Math.abs(twin.netM2-r.netM2)<0.005),
r.name+' area agrees with the other plan after accounting for lift placement');
});
placements.forEach(function(pl){
var maxErr=0;
pl.pts.forEach(function(p){
var raw=markRaw(p),back=affineApply(markupAffMm,raw.x,raw.y);
maxErr=Math.max(maxErr,Math.hypot(
back.x*geomK+coordShift.x-p.x,back.y*geomK+coordShift.y-p.y));
});
check(maxErr<0.01,pl.name+' markup points land exactly on the plan '+
'(transform round-trip '+(maxErr*1000).toFixed(2)+' µm)');
});

if(doc._manifestChanged&&doc.manifestEntry)
newData[doc.manifestEntry.name]=doc.manifestEntry.data;
return{newData:newData,results:results,checks:checks,
mainUntouched:true,removed:removedIds.length};
}
async function buildDWF(doc,floors,scaleDenom){
/* A floor that cannot be read must never block the export. The engineer
gets every outline the page could read, and finishes the rest by hand. */
var placements=[],skipped=[];
try{placements=assertExportable(doc,floors,scaleDenom);}
catch(e){
placements=[];
for(var fi=0;fi<floors.length;fi++){
var saved=floors.map(function(x){return x.include;});
floors.forEach(function(x,ix){x.include=(ix===fi)&&saved[ix];});
try{placements=placements.concat(assertExportable(doc,[floors[fi]],scaleDenom));}
catch(e2){if(saved[fi])skipped.push(floors[fi].name||('floor '+(fi+1)));}
floors.forEach(function(x,ix){x.include=saved[ix];});
}
if(!placements.length)throw new Error('No floor boundary could be read in this file.');
}
var sheets=(doc.sheets&&doc.sheets.length)?doc.sheets:[doc];
var shared={entries:doc.entries,manifestEntry:doc.manifestEntry};
var allNewData={},allResults=[],allChecks=[],removed=0;
var mainUntouched=true;
for(var si=0;si<sheets.length;si++){
var sheetPlacements=placements.filter(function(pl){
return (pl.sheetIndex||0)===(sheets[si].sheetIndex||0);});
if(!sheetPlacements.length)continue;
var sheetFloors=floors.filter(function(f){
return (f.sheetIndex||0)===(sheets[si].sheetIndex||0);});
var r=await buildSheetDWF(sheets[si],sheetPlacements,sheetFloors,
scaleDenom,shared);
Object.keys(r.newData).forEach(function(k){allNewData[k]=r.newData[k];});
if(r.checks.some(function(c){return c.startsWith('FAIL: ');}))
throw new Error('The editable Dimension could not be checked.');
allResults=allResults.concat(r.results);
allChecks=allChecks.concat(r.checks);
removed+=r.removed;
mainUntouched=mainUntouched&&r.mainUntouched;
}
if(!allResults.length)throw new Error('No floor boundary to save.');
var entries=shared.entries.map(function(en){
if(allNewData[en.name])return{name:en.name,data:allNewData[en.name]};
if(en.data)return{name:en.name,data:en.data};
/* entry this parser could not decompress: pass it through as-is */
return{name:en.name,data:en.rawComp||new Uint8Array(0),
compData:en.rawComp,method:en.method,crc:en.crc,size:en.size};
});
var prefix=new TextEncoder().encode('(DWF V06.20)');
var zip=await zipPackage(entries,prefix.length);
var out=new Uint8Array(prefix.length+zip.length);
out.set(prefix,0);out.set(zip,prefix.length);
return{bytes:out,hasMarkup:true,results:allResults,checks:allChecks,
mainUntouched:mainUntouched,removed:removed};
}
function buildDXF(floors,scaleDenom,doc){
assertExportable(doc||null,floors,scaleDenom);
var lines=[];
function pair(c,v){lines.push(String(c),String(v));}
pair(0,'SECTION');pair(2,'HEADER');pair(9,'$ACADVER');pair(1,'AC1015');
pair(9,'$INSUNITS');pair(70,6);pair(0,'ENDSEC');
pair(0,'SECTION');pair(2,'ENTITIES');
var handle=0x100;
function lwpoly(layer,color,pts,k){
pair(0,'LWPOLYLINE');pair(5,(handle++).toString(16).toUpperCase());pair(330,0);
pair(100,'AcDbEntity');pair(8,layer);pair(62,color);
pair(100,'AcDbPolyline');pair(90,pts.length);pair(70,1);pair(43,0);
pts.forEach(function(p){pair(10,(p.x*k).toFixed(4));pair(20,(p.y*k).toFixed(4));});
}
var dxfPlacements=[];
floors.filter(function(f){return f.include&&f.pts.length>=3;})
.forEach(function(f){dxfPlacements=dxfPlacements.concat(floorPlacements(f));});
dxfPlacements.forEach(function(f){
var denom=f.floor.scaleDenom||scaleDenom||100,k=denom/1000;
var dimPts=dimensionPolygon(f);
var netM2=polyArea(dimPts)*denom*denom/1e6;
var anchor=labelAnchor(f.pts,liftRectOf(f));
var layer=f.kind==='area'?'AC_BOUNDARY_YELLOW_AREA_PLAN':'AC_BOUNDARY_YELLOW';
lwpoly(layer,2,dimPts,k);
pair(0,'TEXT');pair(5,(handle++).toString(16).toUpperCase());pair(330,0);
pair(100,'AcDbEntity');pair(8,layer);
pair(100,'AcDbText');pair(10,(anchor.x*k).toFixed(4));pair(20,(anchor.y*k).toFixed(4));pair(30,0);
pair(40,0.35);pair(1,'Area = '+netM2.toFixed(2)+' m2');
});
pair(0,'ENDSEC');pair(0,'EOF');
return lines.join('\n')+'\n';
}
var Core={parseDWF:parseDWF,detectFloors:detectFloors,detectAllFloors:detectAllFloors,floorAreas:floorAreas,
floorPlacements:floorPlacements,applyLiftPolicy:applyLiftPolicy,clipOutdoorRecess:clipOutdoorRecess,
buildDWF:buildDWF,buildDXF:buildDXF,parseW2D:parseW2D,polyArea:polyArea,unzip:unzip,
flattenShallowSteps:flattenShallowSteps,dimensionPolygon:dimensionPolygon,
boundaryProblems:boundaryProblems,assertExportable:assertExportable,
floorKeyFromText:floorKeyFromText,normalizeDrawText:normalizeDrawText,verticalOpenings:verticalOpenings,refineExteriorWalls:refineExteriorWalls,bridgedContours:bridgedContours,
labelAnchor:labelAnchor,ensureMarkup:ensureMarkup,whipDictionary:WhipZlib.getDictionary};
if(typeof window!=='undefined')window.Polyline4MEWCore=Core;
if(typeof module!=='undefined'&&module.exports)module.exports=Core;

/* ============================ UI ============================ */
/* Upload, floors/areas, download. No drawing preview. */
window.__dbg={parseDWF:parseDWF,parseW2D:parseW2D,detectFloors:detectFloors,detectAllFloors:detectAllFloors,floorAreas:floorAreas,polyArea:polyArea,dimensionPolygon:dimensionPolygon,floorPlacements:floorPlacements,buildDWF:buildDWF,buildSheetDWF:buildSheetDWF,state:function(){return state;}};
if(typeof document==='undefined'||!$('fileInput'))return;
var state={doc:null,floors:[],layouts:[],scale:100,upload:0,saving:false,number:''};
function enteredNumber(){
var text=$('dwfNumber').value.trim().replace(/[\u0660-\u0669\u06F0-\u06F9]/g,function(c){return String(c.charCodeAt(0)&15);});
return /^22[0-9]{1,62}$/.test(text)?text:'';
}
function syncNumberGate(){
var number=enteredNumber(),typed=$('dwfNumber').value.trim()!=='';
var field=$('dwfNumber');
field.setAttribute('aria-invalid',String(typed&&!number));
$('dwfNumberError').hidden=!typed||!!number;
$('fileInput').disabled=!number;
$('dropZone').setAttribute('aria-disabled',String(!number));
if(!number)$('dropZone').classList.remove('drag');
if(state.doc)setStatus(number===state.number?
(state.floors.length?'DWF loaded':'No floor outlines found'):
(number?'Upload a DWF for this number.':''));
renderFloors();
}
function setStatus(msg){
var el=$('status');el.textContent=msg||'';
el.className='status'+(msg?' show':'');
}
function fmt(n){return Number.isFinite(n)?n.toFixed(2):'—';}
function renderLayouts(){
var card=$('layoutCard'),list=$('layoutList'),items=state.layouts||[];
card.hidden=!items.length;card.open=false;list.replaceChildren();
if(!items.length)return;
var n=(state.doc.sheets||[state.doc]).length;
$('layoutSummary').textContent='Detected '+n+' DWF '+(n===1?'sheet':'sheets')+
(items.length>n?' · '+items.length+' framed layouts':'');
var names={arch:'Architectural plan',area:'Area calculation',
'arch-and-area':'Architecture and area calculation',roof:'Roof plan',elevation:'Elevation',section:'Section',other:'Other or unclassified'};
items.forEach(function(p){
var li=document.createElement('li'),keys=p.floors.map(function(k){return k==='ROOF'?'Roof':floorTitle(k);});
li.textContent=(n>1?'Sheet '+String(p.sheetIndex+1)+', ':'')+names[p.role]+(keys.length?' · '+keys.join(', '):'')+
(p.categories.length?' ('+p.categories.join(', ')+')':'');
list.appendChild(li);
});
}
function renderFloors(){
var box=$('floorList');
if(!state.floors.length){
box.innerHTML='<p class="hint">No file yet.</p>';
}else{
box.innerHTML='';
state.floors.forEach(function(f){
var a=floorAreas(f,state.scale);
var div=document.createElement('div');
div.className='floor'+(f.include?'':' off');
div.innerHTML='<div class="name"><span>'+xmlEsc(f.name+
(f.areaOnly?' — Area Plan':''))+'</span><span>'+
((f.check&&f.check.length)||a.net===null?'No confirmed outline':
!f.scaleFound?'Set scale for m²':'Area = '+fmt(a.net)+' m²')+'</span></div>'+
((f.sheetName||(f.scaleDenom&&f.scaleDenom!==100))?
'<div class="nums">'+xmlEsc('DWF sheet '+String((f.sheetIndex||0)+1))+
((f.sheetName&&f.scaleDenom&&f.scaleDenom!==100)?' · ':'')+
((f.scaleDenom&&f.scaleDenom!==100)?'Scale 1:'+f.scaleDenom:'')+
'</div>':'');
var btns=document.createElement('div');btns.className='btns';
if(f.pts&&f.pts.length>=3&&f.scaleFound){
var bAdj=document.createElement('button');
bAdj.textContent='Adjust outline';
bAdj.onclick=function(){openOutlineEditor(f);};
btns.appendChild(bAdj);
}
var bInc=document.createElement('button');
bInc.textContent=f.include?'Included ✓':'Excluded';
bInc.onclick=function(){f.include=!f.include;renderFloors();};
btns.appendChild(bInc);
var copies=floorPlacements(f);
copies.filter(function(p){return p.lift;}).forEach(function(p){
var bLift=document.createElement('button');
var scope=copies.length>1?(p.kind==='area'?'Area plan: ':'Architecture: '):'';
bLift.textContent=scope+(p.lift.on?'Lift out ✓':'Lift in');
bLift.onclick=function(){p.lift.on=!p.lift.on;renderFloors();};
btns.appendChild(bLift);
});
var twin=copies[1]&&placementMeasure(copies[1],state.scale);
if(copies[1]&&f.scaleFound&&!(f.check&&f.check.length)&&(!twin||Math.abs(twin.net-a.net)>=0.005)){
var an=document.createElement('div');an.className='nums';
an.textContent=twin?'Area plan = '+fmt(twin.net)+' m²':'Area plan: no confirmed lift or outline';
div.appendChild(an);
}
if(f.check&&f.check.length){
var warning=document.createElement('div');warning.className='nums';
warning.textContent=f.check.join('; ');
div.appendChild(warning);
}
div.appendChild(btns);
box.appendChild(div);
});
}
var total=0,complete=true,n=0;
state.floors.forEach(function(f){
if(!f.include)return;n++;
var a=floorAreas(f,state.scale);
if(!f.scaleFound||(f.check&&f.check.length)||a.net===null)complete=false;
else total+=a.net;
});
$('totalLine').textContent=n&&complete?'Total Area = '+fmt(total)+' m²':'';
/* A floor that cannot be read must not lock the download. The export keeps
every floor it can read and leaves the rest without a polyline. */
$('dlDwf').disabled=!state.doc||!state.number||enteredNumber()!==state.number||!n||state.saving;
}
async function loadFile(file){
var number=enteredNumber();
if(!file||!number)return;
var upload=++state.upload;
state.number=number;state.doc=null;state.floors=[];state.layouts=[];renderLayouts();renderFloors();
setStatus('Reading…');
try{
var buf=await file.arrayBuffer();
var doc=await parseDWF(buf);
if(upload!==state.upload)return;
var det=detectAllFloors(doc);
(function(){
function hasFloor(d){return (d.floors||[]).some(function(f){return f.pts&&f.pts.length>=3;});}
if(hasFloor(det))return;
var base=doc.segs?doc.segs.slice():[],extra=[];
(doc.polys||[]).forEach(function(p){
if(!p.pts||p.pts.length<3)return;
var mnx=1e18,mxx=-1e18,mny=1e18,mxy=-1e18;
p.pts.forEach(function(q){if(q.x<mnx)mnx=q.x;if(q.x>mxx)mxx=q.x;if(q.y<mny)mny=q.y;if(q.y>mxy)mxy=q.y;});
var w=mxx-mnx,h=mxy-mny,mn=Math.min(w,h),mx=Math.max(w,h);
if(!(mn<4&&mx>3&&mx<400))return;
for(var i=0;i<p.pts.length;i++){var a1=p.pts[i],b1=p.pts[(i+1)%p.pts.length];
if(Math.abs(a1.x-b1.x)+Math.abs(a1.y-b1.y)>0.01)extra.push([a1.x,a1.y,b1.x,b1.y]);}
});
if(!extra.length)return;
doc.segs=base.concat(extra);
var det2=detectAllFloors(doc);
if(hasFloor(det2)){det=det2;doc.warnings=(doc.warnings||[]).concat(['Read with filled wall bands as walls (drawing variant).']);}
else doc.segs=base;
})();
state.doc=doc;state.floors=det.floors;state.layouts=det.layouts||[];renderLayouts();
state.scale=det.scaleDenom;$('scaleInput').value=det.scaleFound?Number(det.scaleDenom.toFixed(3)):'';
renderFloors();
setStatus(enteredNumber()===state.number?(state.floors.length?'DWF loaded':'No floor outlines found'):(enteredNumber()?'Upload a DWF for this number.':''));
}catch(err){
if(upload!==state.upload)return;
setStatus('No DWF loaded');
}
}
var drop=$('dropZone'),input=$('fileInput');
$('dwfNumber').addEventListener('input',syncNumberGate);
$('dwfNumber').addEventListener('change',syncNumberGate);
input.addEventListener('change',function(){loadFile(input.files[0]);input.value='';});
['dragenter','dragover'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();if(enteredNumber())drop.classList.add('drag');});});
['dragleave','drop'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove('drag');});});
drop.addEventListener('drop',function(e){loadFile(e.dataTransfer.files[0]);});
$('scaleInput').addEventListener('change',function(){
var v=parseFloat($('scaleInput').value);
if(Number.isFinite(v)&&v>=1&&v<=2000){
state.scale=v;
state.floors.forEach(function(f){
if(f.areaSheetPlan)f.areaSheetPlan.scaleDenom*=v/f.scaleDenom;
f.scaleDenom=v;f.scaleFound=true;
});
renderFloors();
}
});
function download(bytes,name,type){
var blob=new Blob([bytes],{type:type});
var url=URL.createObjectURL(blob);
var a=document.createElement('a');
a.href=url;a.download=name;a.style.display='none';
document.body.appendChild(a);a.click();
setTimeout(function(){a.remove();URL.revokeObjectURL(url);},10000);
}
$('dlDwf').onclick=async function(){
var number=enteredNumber();
if(!number||number!==state.number)return;
if(!state.doc){setStatus('Upload a DWF first, then download.');return;}
if(!state.floors.some(function(f){return f.include&&f.pts.length>=3;})){
setStatus('No floor boundary found in this file.');
return;
}
try{
if(state.saving)return;
state.saving=true; renderFloors(); setStatus('Saving…');
var upload=state.upload;
var res=await buildDWF(state.doc,state.floors,state.scale);
if(upload!==state.upload||enteredNumber()!==number)return;
download(res.bytes,number+' بلدية.dwf','application/octet-stream');
setStatus('DWF downloaded ✓ — check your Downloads folder.');
}catch(err){
if(upload===state.upload)setStatus(err&&err.message?err.message:'No DWF exported');
}finally{state.saving=false;renderFloors();}
};
syncNumberGate();
/* ---- manual outline adjustment -------------------------------------
His municipality DWF carries no readable room text: the labels are
exploded into strokes, so the page cannot find a ramp or an open annex
by name. When the proposed outline is not what the plan says, the
engineer drags it onto the outer wall face and around whatever must be
excluded, and the area updates as he drags. The edited outline is what
gets exported. */
var outlineEditor=null;
function openOutlineEditor(f){
if(outlineEditor)closeOutlineEditor();
if(!f||!f.pts||f.pts.length<3)return;
var denom=f.scaleDenom||state.scale||100,u=100/denom;
var pts=f.pts.map(function(p){return{x:p.x,y:p.y};});
var pb=bbox(pts);
var pad=90*u;
var bx={x0:pb.x0-pad,y0:pb.y0-pad,x1:pb.x1+pad,y1:pb.y1+pad};
if(f.region){
bx.x0=Math.min(bx.x0,f.region.x0);bx.y0=Math.min(bx.y0,f.region.y0);
bx.x1=Math.max(bx.x1,f.region.x1);bx.y1=Math.max(bx.y1,f.region.y1);}
var ovl=document.createElement('div');ovl.className='ovl';
var card=document.createElement('div');card.className='ovlCard';
var head=document.createElement('div');head.className='ovlHead';
head.textContent=(f.name||'Floor')+' — drag the outline onto the outer wall face';
var areaLine=document.createElement('div');areaLine.className='ovlArea';
var wrap=document.createElement('div');wrap.className='ovlWrap';
var bg=document.createElement('canvas'),fg=document.createElement('canvas');
var CW=Math.min(1180,Math.max(560,Math.round((window.innerWidth||1200)*0.92)));
var sc=CW/(bx.x1-bx.x0),CH=Math.max(240,Math.round((bx.y1-bx.y0)*sc));
bg.width=CW;bg.height=CH;fg.width=CW;fg.height=CH;
bg.className='ovlCv';fg.className='ovlCv';
wrap.appendChild(bg);wrap.appendChild(fg);
var bar=document.createElement('div');bar.className='ovlBar';
var bApply=document.createElement('button');bApply.textContent='Use this outline';
var bReset=document.createElement('button');bReset.textContent='Reset';
var bCancel=document.createElement('button');bCancel.textContent='Close';
var hint=document.createElement('span');hint.className='ovlHint';
hint.textContent='drag a corner, or drag a midpoint to add a point';
bar.appendChild(bApply);bar.appendChild(bReset);bar.appendChild(bCancel);bar.appendChild(hint);
card.appendChild(head);card.appendChild(areaLine);card.appendChild(wrap);card.appendChild(bar);
ovl.appendChild(card);document.body.appendChild(ovl);
function P(x,y){return{x:(x-bx.x0)*sc,y:(y-bx.y0)*sc};}
/* plan linework, drawn once */
var g=bg.getContext('2d');
g.fillStyle='#fff';g.fillRect(0,0,CW,CH);
g.strokeStyle='#9aa7b4';g.lineWidth=1;
(state.doc&&state.doc.segs||[]).forEach(function(sg){
var x0=Math.min(sg[0],sg[2]),x1=Math.max(sg[0],sg[2]);
var y0=Math.min(sg[1],sg[3]),y1=Math.max(sg[1],sg[3]);
if(x1<bx.x0||x0>bx.x1||y1<bx.y0||y0>bx.y1)return;
var a=P(sg[0],sg[1]),b=P(sg[2],sg[3]);
g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();
});
var ctx=fg.getContext('2d');
function areaM2(){return polyArea(pts)*denom*denom/1e6;}
function draw(){
ctx.clearRect(0,0,CW,CH);
ctx.beginPath();
pts.forEach(function(p,i){var q=P(p.x,p.y);i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y);});
ctx.closePath();
ctx.fillStyle='rgba(255,255,0,0.35)';ctx.fill();
ctx.strokeStyle='#d40000';ctx.lineWidth=2;ctx.stroke();
for(var i=0;i<pts.length;i++){
var a=P(pts[i].x,pts[i].y);
ctx.beginPath();ctx.arc(a.x,a.y,7,0,Math.PI*2);
ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#d40000';ctx.lineWidth=2;ctx.stroke();
var b=P(pts[(i+1)%pts.length].x,pts[(i+1)%pts.length].y);
var mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
ctx.beginPath();ctx.arc(mx,my,4,0,Math.PI*2);
ctx.fillStyle='#d40000';ctx.fill();
}
areaLine.textContent='Area = '+areaM2().toFixed(2)+' m²  ·  scale 1:'+Math.round(denom);
}
draw();
var drag=null;
function localXY(ev){
var r=fg.getBoundingClientRect();
var cx=(ev.touches?ev.touches[0].clientX:ev.clientX)-r.left;
var cy=(ev.touches?ev.touches[0].clientY:ev.clientY)-r.top;
return{x:cx*(CW/r.width),y:cy*(CH/r.height)};
}
function pick(p){
var best=null;
for(var i=0;i<pts.length;i++){
var a=P(pts[i].x,pts[i].y);
var d=Math.hypot(a.x-p.x,a.y-p.y);
if(d<12&&(!best||d<best.d))best={type:'v',i:i,d:d};
var b=P(pts[(i+1)%pts.length].x,pts[(i+1)%pts.length].y);
var m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
var dm=Math.hypot(m.x-p.x,m.y-p.y);
if(dm<10&&(!best||dm<best.d))best={type:'m',i:i,d:dm};
}
return best;
}
function down(ev){
ev.preventDefault();
var p=localXY(ev),hit=pick(p);
if(!hit)return;
if(hit.type==='m'){
var a=pts[hit.i],b=pts[(hit.i+1)%pts.length];
pts.splice(hit.i+1,0,{x:(a.x+b.x)/2,y:(a.y+b.y)/2});
hit={type:'v',i:hit.i+1,d:0};
}
drag={i:hit.i};
fg.setPointerCapture&&ev.pointerId!=null&&fg.setPointerCapture(ev.pointerId);
}
function move(ev){
if(!drag)return;
ev.preventDefault();
var p=localXY(ev);
pts[drag.i]={x:bx.x0+p.x/sc,y:bx.y0+p.y/sc};
draw();
}
function up(){drag=null;}
fg.addEventListener('pointerdown',down);
fg.addEventListener('pointermove',move);
fg.addEventListener('pointerup',up);
fg.addEventListener('pointercancel',up);
bApply.onclick=function(){
var cleaned=pts.map(function(p){return{x:p.x,y:p.y};});
f.pts=cleaned;
f.check=[];
f.include=true;
f.editedByHand=true;
if(!/adjusted by hand/.test(f.source||''))f.source=(f.source?f.source+'; ':'')+'outline adjusted by hand';
closeOutlineEditor();
renderFloors();
};
bReset.onclick=function(){
pts=f.pts.map(function(p){return{x:p.x,y:p.y};});
draw();
};
bCancel.onclick=closeOutlineEditor;
outlineEditor={close:function(){document.body.removeChild(ovl);outlineEditor=null;}};
}
function closeOutlineEditor(){if(outlineEditor)outlineEditor.close();}

window.__dbg={parseDWF:parseDWF,parseW2D:parseW2D,detectFloors:detectFloors,detectAllFloors:detectAllFloors,floorAreas:floorAreas,polyArea:polyArea,dimensionPolygon:dimensionPolygon,floorPlacements:floorPlacements,buildDWF:buildDWF,buildSheetDWF:buildSheetDWF,state:function(){return state;}};
})();
