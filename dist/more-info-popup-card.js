var B8=Object.create;var a5=Object.defineProperty;var R8=Object.getOwnPropertyDescriptor;var T0=(L,V)=>(V=Symbol[L])?V:Symbol.for("Symbol."+L),P1=L=>{throw TypeError(L)};var P0=(L,V,C)=>V in L?a5(L,V,{enumerable:!0,configurable:!0,writable:!0,value:C}):L[V]=C;var y0=(L,V)=>a5(L,"name",{value:V,configurable:!0});var W=L=>[,,,B8(L?.[T0("metadata")]??null)],E0=["class","method","getter","setter","accessor","field","value","get","set"],W1=L=>L!==void 0&&typeof L!="function"?P1("Function expected"):L,F8=(L,V,C,H,e)=>({kind:E0[L],name:V,metadata:H,addInitializer:t=>C._?P1("Already initialized"):e.push(W1(t||null))}),I=(L,V)=>P0(V,T0("metadata"),L[3]),a=(L,V,C,H)=>{for(var e=0,t=L[V>>1],r=t&&t.length;e<r;e++)V&1?t[e].call(C):H=t[e].call(C,H);return H},p=(L,V,C,H,e,t)=>{var r,M,o,A,d,l=V&7,u=!!(V&8),x=!!(V&16),f=l>3?L.length+1:l?u?1:2:0,_=E0[l+5],b=l>3&&(L[f-1]=[]),F=L[f]||(L[f]=[]),N=l&&(!x&&!u&&(e=e.prototype),l<5&&(l>3||!x)&&R8(l<4?e:{get[C](){return w0(this,t)},set[C](R){return k0(this,t,R)}},C));l?x&&l<4&&y0(t,(l>2?"set ":l>1?"get ":"")+C):y0(e,C);for(var t1=H.length-1;t1>=0;t1--)A=F8(l,C,o={},L[3],F),l&&(A.static=u,A.private=x,d=A.access={has:x?R=>$8(e,R):R=>C in R},l^3&&(d.get=x?R=>(l^1?w0:D8)(R,e,l^4?t:N.get):R=>R[C]),l>2&&(d.set=x?(R,z1)=>k0(R,e,z1,l^4?t:N.set):(R,z1)=>R[C]=z1)),M=(0,H[t1])(l?l<4?x?t:N[_]:l>4?void 0:{get:N.get,set:N.set}:e,A),o._=1,l^4||M===void 0?W1(M)&&(l>4?b.unshift(M):l?x?t=M:N[_]=M:e=M):typeof M!="object"||M===null?P1("Object expected"):(W1(r=M.get)&&(N.get=r),W1(r=M.set)&&(N.set=r),W1(r=M.init)&&b.unshift(r));return l||I(L,e),N&&a5(e,C,N),x?l^4?t:N:e},m=(L,V,C)=>P0(L,typeof V!="symbol"?V+"":V,C),n5=(L,V,C)=>V.has(L)||P1("Cannot "+C),$8=(L,V)=>Object(V)!==V?P1('Cannot use the "in" operator on this value'):L.has(V),w0=(L,V,C)=>(n5(L,V,"read from private field"),C?C.call(L):V.get(L)),s=(L,V,C)=>V.has(L)?P1("Cannot add the same private member more than once"):V instanceof WeakSet?V.add(L):V.set(L,C),k0=(L,V,C,H)=>(n5(L,V,"write to private field"),H?H.call(L,C):V.set(L,C),C),D8=(L,V,C)=>(n5(L,V,"access private method"),C);var B0="M17 18H21V16H17V14L14 17L17 20V18M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14";var A5="M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14";var R0="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var l2="M6 14H9L5 18L1 14H4C4 11.3 5.7 6.6 11 6.1V8.1C7.6 8.6 6 11.9 6 14M20 14C20 11.3 18.3 6.6 13 6.1V8.1C16.4 8.7 18 11.9 18 14H15L19 18L23 14H20Z",F0="M13 8.1V6.1C18.3 6.6 20 11.4 20 14H23L20.1 16.9L17.2 14H18C18 11.9 16.4 8.6 13 8.1M7.8 7.1L2.4 1.7L1.1 3L6.3 8.2C4.7 10 4 12.4 4 14H1L5 18L9 14H6C6 12.7 6.6 11 7.9 9.7L20.9 22.7L22.2 21.4L9.3 8.7L7.8 7.1M11 6.1L9.5 6.4L11 7.8V6.1Z";var $0="M12,18V6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,15.31L23.31,12L20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31Z";var D0="M9 17H7V10H9V17M13 17H11V7H13V17M17 17H15V13H17V17M19 19H5V5H19V19.1M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z";var p2="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var d5="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var s2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var m2="M8,3A2,2 0 0,0 6,5V9A2,2 0 0,1 4,11H3V13H4A2,2 0 0,1 6,15V19A2,2 0 0,0 8,21H10V19H8V14A2,2 0 0,0 6,12A2,2 0 0,0 8,10V5H10V3M16,3A2,2 0 0,1 18,5V9A2,2 0 0,0 20,11H21V13H20A2,2 0 0,0 18,15V19A2,2 0 0,1 16,21H14V19H16V14A2,2 0 0,1 18,12A2,2 0 0,1 16,10V5H14V3H16Z";var c2="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var N0="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",I0="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",z0="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z";var W0="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74";var v2="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var U0="M3 6H21V4H3C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H7V18H3V6M13 12H9V13.78C8.39 14.33 8 15.11 8 16C8 16.89 8.39 17.67 9 18.22V20H13V18.22C13.61 17.67 14 16.88 14 16S13.61 14.33 13 13.78V12M11 17.5C10.17 17.5 9.5 16.83 9.5 16S10.17 14.5 11 14.5 12.5 15.17 12.5 16 11.83 17.5 11 17.5M22 8H16C15.5 8 15 8.5 15 9V19C15 19.5 15.5 20 16 20H22C22.5 20 23 19.5 23 19V9C23 8.5 22.5 8 22 8M21 18H17V10H21V18Z";var u2="M18 18V20H4A2 2 0 0 1 2 18V8H4V18M22 6V14A2 2 0 0 1 20 16H8A2 2 0 0 1 6 14V6A2 2 0 0 1 8 4H20A2 2 0 0 1 22 6M20 6H8V14H20Z";var G0="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";var Q0="M21 11H3V9H21V11M21 13H3V15H21V13Z";var q0="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z";var U1="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var K0="M12.5,2C9.64,2 8.57,4.55 9.29,7.47L15,13.16C15.87,13.37 16.81,13.81 17.28,14.73C18.46,17.1 22.03,17 22.03,12.5C22.03,8.92 18.05,8.13 14.35,10.13C14.03,9.73 13.61,9.42 13.13,9.22C13.32,8.29 13.76,7.24 14.75,6.75C17.11,5.57 17,2 12.5,2M3.28,4L2,5.27L4.47,7.73C3.22,7.74 2,8.87 2,11.5C2,15.07 5.96,15.85 9.65,13.87C9.97,14.27 10.4,14.59 10.89,14.79C10.69,15.71 10.25,16.75 9.27,17.24C6.91,18.42 7,22 11.5,22C13.8,22 14.94,20.36 14.94,18.21L18.73,22L20,20.72L3.28,4Z";var Y0="M15.5,17H14L12,9.5L10,17H8.5L6.1,7H7.8L9.34,14.5L11.3,7H12.7L14.67,14.5L16.2,7H17.9M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z";var j0="M6,13H18V11H6M3,6V8H21V6M10,18H14V16H10V18Z";var X0="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z";var l5="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var J0="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var C7="M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z";var H7="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var V7="M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z";var L7="M11 15H17V17H11V15M9 7H7V9H9V7M11 13H17V11H11V13M11 9H17V7H11V9M9 11H7V13H9V11M21 5V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5M19 5H5V19H19V5M9 15H7V17H9V15Z";var e7="M19,3H5C3.89,3 3,3.89 3,5V9H5V5H19V19H5V15H3V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M10.08,15.58L11.5,17L16.5,12L11.5,7L10.08,8.41L12.67,11H3V13H12.67L10.08,15.58Z";var t7="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var r7="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var M7="M19,13H5V11H19V13Z";var o7="M12 3V13.55C11.41 13.21 10.73 13 10 13C7.79 13 6 14.79 6 17S7.79 21 10 21 14 19.21 14 17V7H18V3H12Z";var i7="M2.5 19.6L3.8 20.2V11.2L1.4 17C1 18.1 1.5 19.2 2.5 19.6M15.2 4.8L20.2 16.8L12.9 19.8L7.9 7.9V7.8L15.2 4.8M15.3 2.8C15 2.8 14.8 2.8 14.5 2.9L7.1 6C6.4 6.3 5.9 7 5.9 7.8C5.9 8 5.9 8.3 6 8.6L11 20.5C11.3 21.3 12 21.7 12.8 21.7C13.1 21.7 13.3 21.7 13.6 21.6L21 18.5C22 18.1 22.5 16.9 22.1 15.9L17.1 4C16.8 3.2 16 2.8 15.3 2.8M10.5 9.9C9.9 9.9 9.5 9.5 9.5 8.9S9.9 7.9 10.5 7.9C11.1 7.9 11.5 8.4 11.5 8.9S11.1 9.9 10.5 9.9M5.9 19.8C5.9 20.9 6.8 21.8 7.9 21.8H9.3L5.9 13.5V19.8Z";var p5="M14,19H18V5H14M6,19H10V5H6V19Z";var a7="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var n7="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z";var x2="M8,5.14V19.14L19,12.14L8,5.14Z";var A7="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z";var d7="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var l7="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var s5="M18 11H15V14H13V11H10V9H13V6H15V9H18M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.11 6.9 18 8 18H20C21.11 18 22 17.11 22 16V4C22 2.9 21.11 2 20 2M4 6H2V20C2 21.11 2.9 22 4 22H18V20H4V6Z";var u1="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var p7="M9,2C7.89,2 7,2.89 7,4V20C7,21.11 7.89,22 9,22H15C16.11,22 17,21.11 17,20V4C17,2.89 16.11,2 15,2H13V4H11V2H9M11,6H13V8H15V10H13V12H11V10H9V8H11V6M9,14H11V16H9V14M13,14H15V16H13V14M9,18H11V20H9V18M13,18H15V20H13V18Z";var s7="M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z";var E1="M18,18H6V6H18V18Z";var m7="M9,3L5,7H8V14H10V7H13M16,17V10H14V17H11L15,21L19,17H16Z";var c7="M22.08,11.04H20.08V4H13.05V2H11.04V4H4V11.04H2V13.05H4V20.08H11.04V22.08H13.05V20.08H20.08V13.05H22.08V11.04M18.07,18.07H13.05V16.06H11.04V18.07H6V13.05H8.03V11.04H6V6H11.04V8.03H13.05V6H18.07V11.04H16.06V13.05H18.07V18.07M13.05,12.05A1,1 0 0,1 12.05,13.05C11.5,13.05 11.04,12.6 11.04,12.05C11.04,11.5 11.5,11.04 12.05,11.04C12.6,11.04 13.05,11.5 13.05,12.05Z";var Z2="M20 2H4C2.9 2 2 2.9 2 4V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V4C22 2.9 21.11 2 20 2M4 6L6 4H10.9L4 10.9V6M4 13.7L13.7 4H18.6L4 18.6V13.7M20 18L18 20H13.1L20 13.1V18M20 10.3L10.3 20H5.4L20 5.4V10.3Z";var v7="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";var u7="M18,11H14.82C14.4,9.84 13.3,9 12,9C10.7,9 9.6,9.84 9.18,11H6C5.67,11 4,10.9 4,9V8C4,6.17 5.54,6 6,6H16.18C16.6,7.16 17.7,8 19,8A3,3 0 0,0 22,5A3,3 0 0,0 19,2C17.7,2 16.6,2.84 16.18,4H6C4.39,4 2,5.06 2,8V9C2,11.94 4.39,13 6,13H9.18C9.6,14.16 10.7,15 12,15C13.3,15 14.4,14.16 14.82,13H18C18.33,13 20,13.1 20,15V16C20,17.83 18.46,18 18,18H7.82C7.4,16.84 6.3,16 5,16A3,3 0 0,0 2,19A3,3 0 0,0 5,22C6.3,22 7.4,21.16 7.82,20H18C19.61,20 22,18.93 22,16V15C22,12.07 19.61,11 18,11M19,4A1,1 0 0,1 20,5A1,1 0 0,1 19,6A1,1 0 0,1 18,5A1,1 0 0,1 19,4M5,20A1,1 0 0,1 4,19A1,1 0 0,1 5,18A1,1 0 0,1 6,19A1,1 0 0,1 5,20Z";var B1="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z";var x7="M3,5H21V7H3V5M3,11V9H21V11H3M3,19V13H21V19H3Z";var Z7="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var h7="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z";var S7="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z";var h2=globalThis,S2=h2.ShadowRoot&&(h2.ShadyCSS===void 0||h2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,m5=Symbol(),f7=new WeakMap,G1=class{constructor(V,C,H){if(this._$cssResult$=!0,H!==m5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=V,this.t=C}get styleSheet(){let V=this.o,C=this.t;if(S2&&V===void 0){let H=C!==void 0&&C.length===1;H&&(V=f7.get(C)),V===void 0&&((this.o=V=new CSSStyleSheet).replaceSync(this.cssText),H&&f7.set(C,V))}return V}toString(){return this.cssText}},g7=L=>new G1(typeof L=="string"?L:L+"",void 0,m5),w=(L,...V)=>{let C=L.length===1?L[0]:V.reduce((H,e,t)=>H+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(e)+L[t+1],L[0]);return new G1(C,L,m5)},_7=(L,V)=>{if(S2)L.adoptedStyleSheets=V.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of V){let H=document.createElement("style"),e=h2.litNonce;e!==void 0&&H.setAttribute("nonce",e),H.textContent=C.cssText,L.appendChild(H)}},c5=S2?L=>L:L=>L instanceof CSSStyleSheet?(V=>{let C="";for(let H of V.cssRules)C+=H.cssText;return g7(C)})(L):L;var{is:N8,defineProperty:I8,getOwnPropertyDescriptor:z8,getOwnPropertyNames:W8,getOwnPropertySymbols:U8,getPrototypeOf:G8}=Object,f2=globalThis,O7=f2.trustedTypes,Q8=O7?O7.emptyScript:"",q8=f2.reactiveElementPolyfillSupport,Q1=(L,V)=>L,q1={toAttribute(L,V){switch(V){case Boolean:L=L?Q8:null;break;case Object:case Array:L=L==null?L:JSON.stringify(L)}return L},fromAttribute(L,V){let C=L;switch(V){case Boolean:C=L!==null;break;case Number:C=L===null?null:Number(L);break;case Object:case Array:try{C=JSON.parse(L)}catch{C=null}}return C}},g2=(L,V)=>!N8(L,V),b7={attribute:!0,type:String,converter:q1,reflect:!1,useDefault:!1,hasChanged:g2};Symbol.metadata??=Symbol("metadata"),f2.litPropertyMetadata??=new WeakMap;var o1=class extends HTMLElement{static addInitializer(V){this._$Ei(),(this.l??=[]).push(V)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(V,C=b7){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(V)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(V,C),!C.noAccessor){let H=Symbol(),e=this.getPropertyDescriptor(V,H,C);e!==void 0&&I8(this.prototype,V,e)}}static getPropertyDescriptor(V,C,H){let{get:e,set:t}=z8(this.prototype,V)??{get(){return this[C]},set(r){this[C]=r}};return{get:e,set(r){let M=e?.call(this);t?.call(this,r),this.requestUpdate(V,M,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(V){return this.elementProperties.get(V)??b7}static _$Ei(){if(this.hasOwnProperty(Q1("elementProperties")))return;let V=G8(this);V.finalize(),V.l!==void 0&&(this.l=[...V.l]),this.elementProperties=new Map(V.elementProperties)}static finalize(){if(this.hasOwnProperty(Q1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Q1("properties"))){let C=this.properties,H=[...W8(C),...U8(C)];for(let e of H)this.createProperty(e,C[e])}let V=this[Symbol.metadata];if(V!==null){let C=litPropertyMetadata.get(V);if(C!==void 0)for(let[H,e]of C)this.elementProperties.set(H,e)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let e=this._$Eu(C,H);e!==void 0&&this._$Eh.set(e,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(V){let C=[];if(Array.isArray(V)){let H=new Set(V.flat(1/0).reverse());for(let e of H)C.unshift(c5(e))}else V!==void 0&&C.push(c5(V));return C}static _$Eu(V,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof V=="string"?V.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(V=>this.enableUpdating=V),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(V=>V(this))}addController(V){(this._$EO??=new Set).add(V),this.renderRoot!==void 0&&this.isConnected&&V.hostConnected?.()}removeController(V){this._$EO?.delete(V)}_$E_(){let V=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(V.set(H,this[H]),delete this[H]);V.size>0&&(this._$Ep=V)}createRenderRoot(){let V=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _7(V,this.constructor.elementStyles),V}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(V=>V.hostConnected?.())}enableUpdating(V){}disconnectedCallback(){this._$EO?.forEach(V=>V.hostDisconnected?.())}attributeChangedCallback(V,C,H){this._$AK(V,H)}_$ET(V,C){let H=this.constructor.elementProperties.get(V),e=this.constructor._$Eu(V,H);if(e!==void 0&&H.reflect===!0){let t=(H.converter?.toAttribute!==void 0?H.converter:q1).toAttribute(C,H.type);this._$Em=V,t==null?this.removeAttribute(e):this.setAttribute(e,t),this._$Em=null}}_$AK(V,C){let H=this.constructor,e=H._$Eh.get(V);if(e!==void 0&&this._$Em!==e){let t=H.getPropertyOptions(e),r=typeof t.converter=="function"?{fromAttribute:t.converter}:t.converter?.fromAttribute!==void 0?t.converter:q1;this._$Em=e;let M=r.fromAttribute(C,t.type);this[e]=M??this._$Ej?.get(e)??M,this._$Em=null}}requestUpdate(V,C,H,e=!1,t){if(V!==void 0){let r=this.constructor;if(e===!1&&(t=this[V]),H??=r.getPropertyOptions(V),!((H.hasChanged??g2)(t,C)||H.useDefault&&H.reflect&&t===this._$Ej?.get(V)&&!this.hasAttribute(r._$Eu(V,H))))return;this.C(V,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(V,C,{useDefault:H,reflect:e,wrapped:t},r){H&&!(this._$Ej??=new Map).has(V)&&(this._$Ej.set(V,r??C??this[V]),t!==!0||r!==void 0)||(this._$AL.has(V)||(this.hasUpdated||H||(C=void 0),this._$AL.set(V,C)),e===!0&&this._$Em!==V&&(this._$Eq??=new Set).add(V))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let V=this.scheduleUpdate();return V!=null&&await V,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[e,t]of H){let{wrapped:r}=t,M=this[e];r!==!0||this._$AL.has(e)||M===void 0||this.C(e,void 0,t,M)}}let V=!1,C=this._$AL;try{V=this.shouldUpdate(C),V?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw V=!1,this._$EM(),H}V&&this._$AE(C)}willUpdate(V){}_$AE(V){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(V)),this.updated(V)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(V){return!0}update(V){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(V){}firstUpdated(V){}};o1.elementStyles=[],o1.shadowRootOptions={mode:"open"},o1[Q1("elementProperties")]=new Map,o1[Q1("finalized")]=new Map,q8?.({ReactiveElement:o1}),(f2.reactiveElementVersions??=[]).push("2.1.2");var u5=globalThis,y7=L=>L,_2=u5.trustedTypes,w7=_2?_2.createPolicy("lit-html",{createHTML:L=>L}):void 0,x5="$lit$",i1=`lit$${Math.random().toFixed(9).slice(2)}$`,Z5="?"+i1,K8=`<${Z5}>`,h1=document,Y1=()=>h1.createComment(""),j1=L=>L===null||typeof L!="object"&&typeof L!="function",h5=Array.isArray,R7=L=>h5(L)||typeof L?.[Symbol.iterator]=="function",v5=`[ 	
\f\r]`,K1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,k7=/-->/g,T7=/>/g,x1=RegExp(`>|${v5}(?:([^\\s"'>=/]+)(${v5}*=${v5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),P7=/'/g,E7=/"/g,F7=/^(?:script|style|textarea|title)$/i,S5=L=>(V,...C)=>({_$litType$:L,strings:V,values:C}),i=S5(1),p1=S5(2),KH=S5(3),L1=Symbol.for("lit-noChange"),n=Symbol.for("lit-nothing"),B7=new WeakMap,Z1=h1.createTreeWalker(h1,129);function $7(L,V){if(!h5(L)||!L.hasOwnProperty("raw"))throw Error("invalid template strings array");return w7!==void 0?w7.createHTML(V):V}var D7=(L,V)=>{let C=L.length-1,H=[],e,t=V===2?"<svg>":V===3?"<math>":"",r=K1;for(let M=0;M<C;M++){let o=L[M],A,d,l=-1,u=0;for(;u<o.length&&(r.lastIndex=u,d=r.exec(o),d!==null);)u=r.lastIndex,r===K1?d[1]==="!--"?r=k7:d[1]!==void 0?r=T7:d[2]!==void 0?(F7.test(d[2])&&(e=RegExp("</"+d[2],"g")),r=x1):d[3]!==void 0&&(r=x1):r===x1?d[0]===">"?(r=e??K1,l=-1):d[1]===void 0?l=-2:(l=r.lastIndex-d[2].length,A=d[1],r=d[3]===void 0?x1:d[3]==='"'?E7:P7):r===E7||r===P7?r=x1:r===k7||r===T7?r=K1:(r=x1,e=void 0);let x=r===x1&&L[M+1].startsWith("/>")?" ":"";t+=r===K1?o+K8:l>=0?(H.push(A),o.slice(0,l)+x5+o.slice(l)+i1+x):o+i1+(l===-2?M:x)}return[$7(L,t+(L[C]||"<?>")+(V===2?"</svg>":V===3?"</math>":"")),H]},X1=class L{constructor({strings:V,_$litType$:C},H){let e;this.parts=[];let t=0,r=0,M=V.length-1,o=this.parts,[A,d]=D7(V,C);if(this.el=L.createElement(A,H),Z1.currentNode=this.el.content,C===2||C===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(e=Z1.nextNode())!==null&&o.length<M;){if(e.nodeType===1){if(e.hasAttributes())for(let l of e.getAttributeNames())if(l.endsWith(x5)){let u=d[r++],x=e.getAttribute(l).split(i1),f=/([.?@])?(.*)/.exec(u);o.push({type:1,index:t,name:f[2],strings:x,ctor:f[1]==="."?b2:f[1]==="?"?y2:f[1]==="@"?w2:f1}),e.removeAttribute(l)}else l.startsWith(i1)&&(o.push({type:6,index:t}),e.removeAttribute(l));if(F7.test(e.tagName)){let l=e.textContent.split(i1),u=l.length-1;if(u>0){e.textContent=_2?_2.emptyScript:"";for(let x=0;x<u;x++)e.append(l[x],Y1()),Z1.nextNode(),o.push({type:2,index:++t});e.append(l[u],Y1())}}}else if(e.nodeType===8)if(e.data===Z5)o.push({type:2,index:t});else{let l=-1;for(;(l=e.data.indexOf(i1,l+1))!==-1;)o.push({type:7,index:t}),l+=i1.length-1}t++}}static createElement(V,C){let H=h1.createElement("template");return H.innerHTML=V,H}};function S1(L,V,C=L,H){if(V===L1)return V;let e=H!==void 0?C._$Co?.[H]:C._$Cl,t=j1(V)?void 0:V._$litDirective$;return e?.constructor!==t&&(e?._$AO?.(!1),t===void 0?e=void 0:(e=new t(L),e._$AT(L,C,H)),H!==void 0?(C._$Co??=[])[H]=e:C._$Cl=e),e!==void 0&&(V=S1(L,e._$AS(L,V.values),e,H)),V}var O2=class{constructor(V,C){this._$AV=[],this._$AN=void 0,this._$AD=V,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(V){let{el:{content:C},parts:H}=this._$AD,e=(V?.creationScope??h1).importNode(C,!0);Z1.currentNode=e;let t=Z1.nextNode(),r=0,M=0,o=H[0];for(;o!==void 0;){if(r===o.index){let A;o.type===2?A=new R1(t,t.nextSibling,this,V):o.type===1?A=new o.ctor(t,o.name,o.strings,this,V):o.type===6&&(A=new k2(t,this,V)),this._$AV.push(A),o=H[++M]}r!==o?.index&&(t=Z1.nextNode(),r++)}return Z1.currentNode=h1,e}p(V){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(V,H,C),C+=H.strings.length-2):H._$AI(V[C])),C++}},R1=class L{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(V,C,H,e){this.type=2,this._$AH=n,this._$AN=void 0,this._$AA=V,this._$AB=C,this._$AM=H,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let V=this._$AA.parentNode,C=this._$AM;return C!==void 0&&V?.nodeType===11&&(V=C.parentNode),V}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(V,C=this){V=S1(this,V,C),j1(V)?V===n||V==null||V===""?(this._$AH!==n&&this._$AR(),this._$AH=n):V!==this._$AH&&V!==L1&&this._(V):V._$litType$!==void 0?this.$(V):V.nodeType!==void 0?this.T(V):R7(V)?this.k(V):this._(V)}O(V){return this._$AA.parentNode.insertBefore(V,this._$AB)}T(V){this._$AH!==V&&(this._$AR(),this._$AH=this.O(V))}_(V){this._$AH!==n&&j1(this._$AH)?this._$AA.nextSibling.data=V:this.T(h1.createTextNode(V)),this._$AH=V}$(V){let{values:C,_$litType$:H}=V,e=typeof H=="number"?this._$AC(V):(H.el===void 0&&(H.el=X1.createElement($7(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===e)this._$AH.p(C);else{let t=new O2(e,this),r=t.u(this.options);t.p(C),this.T(r),this._$AH=t}}_$AC(V){let C=B7.get(V.strings);return C===void 0&&B7.set(V.strings,C=new X1(V)),C}k(V){h5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,e=0;for(let t of V)e===C.length?C.push(H=new L(this.O(Y1()),this.O(Y1()),this,this.options)):H=C[e],H._$AI(t),e++;e<C.length&&(this._$AR(H&&H._$AB.nextSibling,e),C.length=e)}_$AR(V=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);V!==this._$AB;){let H=y7(V).nextSibling;y7(V).remove(),V=H}}setConnected(V){this._$AM===void 0&&(this._$Cv=V,this._$AP?.(V))}},f1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(V,C,H,e,t){this.type=1,this._$AH=n,this._$AN=void 0,this.element=V,this.name=C,this._$AM=e,this.options=t,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=n}_$AI(V,C=this,H,e){let t=this.strings,r=!1;if(t===void 0)V=S1(this,V,C,0),r=!j1(V)||V!==this._$AH&&V!==L1,r&&(this._$AH=V);else{let M=V,o,A;for(V=t[0],o=0;o<t.length-1;o++)A=S1(this,M[H+o],C,o),A===L1&&(A=this._$AH[o]),r||=!j1(A)||A!==this._$AH[o],A===n?V=n:V!==n&&(V+=(A??"")+t[o+1]),this._$AH[o]=A}r&&!e&&this.j(V)}j(V){V===n?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,V??"")}},b2=class extends f1{constructor(){super(...arguments),this.type=3}j(V){this.element[this.name]=V===n?void 0:V}},y2=class extends f1{constructor(){super(...arguments),this.type=4}j(V){this.element.toggleAttribute(this.name,!!V&&V!==n)}},w2=class extends f1{constructor(V,C,H,e,t){super(V,C,H,e,t),this.type=5}_$AI(V,C=this){if((V=S1(this,V,C,0)??n)===L1)return;let H=this._$AH,e=V===n&&H!==n||V.capture!==H.capture||V.once!==H.once||V.passive!==H.passive,t=V!==n&&(H===n||e);e&&this.element.removeEventListener(this.name,this,H),t&&this.element.addEventListener(this.name,this,V),this._$AH=V}handleEvent(V){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,V):this._$AH.handleEvent(V)}},k2=class{constructor(V,C,H){this.element=V,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(V){S1(this,V)}},N7={M:x5,P:i1,A:Z5,C:1,L:D7,R:O2,D:R7,V:S1,I:R1,H:f1,N:y2,U:w2,B:b2,F:k2},Y8=u5.litHtmlPolyfillSupport;Y8?.(X1,R1),(u5.litHtmlVersions??=[]).push("3.3.3");var I7=(L,V,C)=>{let H=C?.renderBefore??V,e=H._$litPart$;if(e===void 0){let t=C?.renderBefore??null;H._$litPart$=e=new R1(V.insertBefore(Y1(),t),t,void 0,C??{})}return e._$AI(L),e};var f5=globalThis,B=class extends o1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let V=super.createRenderRoot();return this.renderOptions.renderBefore??=V.firstChild,V}update(V){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(V),this._$Do=I7(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return L1}};B._$litElement$=!0,B.finalized=!0,f5.litElementHydrateSupport?.({LitElement:B});var j8=f5.litElementPolyfillSupport;j8?.({LitElement:B});(f5.litElementVersions??=[]).push("4.2.2");var X8={attribute:!0,type:String,converter:q1,reflect:!1,hasChanged:g2},J8=(L=X8,V,C)=>{let{kind:H,metadata:e}=C,t=globalThis.litPropertyMetadata.get(e);if(t===void 0&&globalThis.litPropertyMetadata.set(e,t=new Map),H==="setter"&&((L=Object.create(L)).wrapped=!0),t.set(C.name,L),H==="accessor"){let{name:r}=C;return{set(M){let o=V.get.call(this);V.set.call(this,M),this.requestUpdate(r,o,L,!0,M)},init(M){return M!==void 0&&this.C(r,void 0,L,M),M}}}if(H==="setter"){let{name:r}=C;return function(M){let o=this[r];V.call(this,M),this.requestUpdate(r,o,L,!0,M)}}throw Error("Unsupported decorator location: "+H)};function g(L){return(V,C)=>typeof C=="object"?J8(L,V,C):((H,e,t)=>{let r=e.hasOwnProperty(t);return e.constructor.createProperty(t,H),r?Object.getOwnPropertyDescriptor(e,t):void 0})(L,V,C)}function Z(L){return g({...L,state:!0,attribute:!1})}var _5="more-info-popup-card",O5="more-info-popup-card",n1="more-info-popup-dialog",C2="more-info-popup-card-editor",A1={breadcrumb:"auto",mode:"auto",width:"medium",height:"native",column_span:1,layout:"single",vertical_align:"top",horizontal_align:"left",card_borders:!0,show_header_actions:!0,replace_more_info:!1,nested_more_info:"inline",dismissable:!0,auto_close:0,keep_alive:!1},CC=["auto","dialog","bottom_sheet","top_sheet"],HC=["small","medium","large","full","custom"],VC=["native","auto","custom"],LC=["inline","dialog"],U7=["top","center","bottom"],G7=["left","center","right"],eC=["single","zones"],tC=/^[a-z0-9][a-z0-9_-]*$/,rC=/^\d+(\.\d+)?(px|%|vw|vh|dvh|svh|lvh|em|rem)$/,Q7=L=>L.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^[_-]+|[_-]+$/g,"").slice(0,48),a1=(L,V,C)=>{if(V!==void 0&&!C.includes(V))throw new Error(`"${L}" must be one of: ${C.join(", ")}`)},P2=(L,V)=>{if(V!==void 0&&V!==""&&!rC.test(String(V)))throw new Error(`"${L}" must be a CSS length such as 720px or 80vh`)},g5=["cards","vertical_align","horizontal_align","min_height"],z7=(L,V)=>{if(V===void 0)return;if(!V||typeof V!="object"||Array.isArray(V))throw new Error(`"${L}" must be an object with: ${g5.join(", ")}`);let C=V,H=Object.keys(C).find(e=>!g5.includes(e));if(H)throw new Error(`Unknown "${L}.${H}"; use: ${g5.join(", ")}`);if(C.cards!==void 0&&!Array.isArray(C.cards))throw new Error(`"${L}.cards" must be a list`);a1(`${L}.vertical_align`,C.vertical_align,U7),a1(`${L}.horizontal_align`,C.horizontal_align,G7),P2(`${L}.min_height`,C.min_height)},J1=["integration","domain","entities","entity_glob"],MC=L=>{if(L===void 0)return;if(!L||typeof L!="object"||Array.isArray(L))throw new Error(`"match" must be an object with: ${J1.join(", ")}`);let V=L,C=Object.keys(V).find(H=>!J1.includes(H));if(C)throw new Error(`Unknown "match.${C}"; use: ${J1.join(", ")}`);if(!J1.some(H=>V[H]!==void 0))throw new Error(`"match" needs one of: ${J1.join(", ")}`);for(let H of["integration","domain","entity_glob"])if(V[H]!==void 0&&(typeof V[H]!="string"||!V[H]))throw new Error(`"match.${H}" must be a text`);if(V.domain!==void 0&&!/^[a-z0-9_]+$/.test(V.domain))throw new Error('"match.domain" must be a domain such as light');if(V.entities!==void 0&&(!Array.isArray(V.entities)||V.entities.some(H=>typeof H!="string"||!H.includes("."))))throw new Error('"match.entities" must be a list of entity IDs')},H2=L=>{if(!L||typeof L!="object")throw new Error("Invalid configuration");let V=L;if(!V.popup_id||typeof V.popup_id!="string")throw new Error('"popup_id" is required');if(!tC.test(V.popup_id))throw new Error('"popup_id" may only contain lowercase letters, digits, "_" and "-"');if(V.entity!==void 0&&(typeof V.entity!="string"||!V.entity.includes(".")))throw new Error('"entity" must be an entity ID');if(MC(V.match),V.cards!==void 0&&!Array.isArray(V.cards))throw new Error('"cards" must be a list');if(a1("mode",V.mode,CC),a1("width",V.width,HC),a1("height",V.height,VC),a1("nested_more_info",V.nested_more_info,LC),a1("layout",V.layout,eC),z7("header",V.header),z7("footer",V.footer),a1("vertical_align",V.vertical_align,U7),a1("horizontal_align",V.horizontal_align,G7),V.card_borders!==void 0&&typeof V.card_borders!="boolean")throw new Error('"card_borders" must be true or false');if(P2("custom_width",V.custom_width),P2("min_height",V.min_height),P2("max_height",V.max_height),V.column_span!==void 0&&(!Number.isInteger(V.column_span)||V.column_span<1||V.column_span>4))throw new Error('"column_span" must be an integer between 1 and 4');if(V.auto_close!==void 0&&(typeof V.auto_close!="number"||V.auto_close<0))throw new Error('"auto_close" must be a positive number of seconds');return V},E2=L=>({...A1,...L,cards:L.cards??[]}),b5=L=>L.width==="custom"?"medium":L.width==="medium"&&L.column_span>1?"large":L.width,oC={small:"var(--ha-dialog-width-sm, 320px)",medium:"var(--ha-dialog-width-md, 580px)",large:"var(--ha-dialog-width-lg, 1024px)"},W7="calc(100dvh - max(var(--safe-area-inset-top), 48px))",q7=L=>{let V={};if(L.width==="custom"&&L.custom_width)V["--ha-dialog-width-md"]=L.custom_width,V["--ha-bottom-sheet-max-width"]=L.custom_width;else{let C=oC[b5(L)];C&&(V["--ha-bottom-sheet-max-width"]=C)}return L.height==="native"&&(V["--ha-bottom-sheet-height"]=W7,V["--ha-bottom-sheet-max-height"]=W7),L.height==="custom"&&(L.min_height&&(V["--ha-dialog-min-height"]=L.min_height,V["--ha-bottom-sheet-height"]=L.min_height),L.max_height&&(V["--ha-dialog-max-height"]=L.max_height,V["--ha-bottom-sheet-max-height"]=L.max_height)),V};var c=L=>L.substring(0,L.indexOf(".")),B2=L=>L.substring(L.indexOf(".")+1),Y7=["scene","automation"],j7=["script"],X7=["camera","configurator"],iC=["counter","input_number","number","proximity","sensor"],aC=["alarm_control_panel","automation","camera","climate","configurator","conversation","counter","cover","date","datetime","fan","group","humidifier","image","input_boolean","input_datetime","lawn_mower","light","lock","media_player","person","remote","script","scene","siren","sun","switch","time","timer","update","vacuum","valve","water_heater","weather"],V2=L=>!!L.user?.is_admin,J7=(L,V)=>L.config.components.includes(V),nC=(L,V)=>J7(L,"history")&&!X7.includes(c(V)),AC=(L,V)=>{if(!J7(L,"logbook")||!L.states[V])return!1;let H=c(V);return!(X7.includes(H)||iC.includes(H))},C4=(L,V,C)=>(!C||aC.includes(c(V)))&&(nC(L,V)||AC(L,V)),y5=L=>V2(L)||!!L.auth.external?.config.hasEntityAddTo,w5=(L,V)=>L.entities[V]?.device_id??null,H4=(L,V)=>(V&&L.devices[V]?.entry_type)==="service"?"service":"device",V4=L=>{if(!L)return!1;let V=c(L.entity_id);return Y7.includes(V)&&L.attributes.id||j7.includes(V)?!0:V==="person"&&L.attributes.editable!=="false"},L4=(L,V)=>{let C=c(L.entity_id),H=L.entity_id;return(Y7.includes(C)||C==="person")&&(H=L.attributes.id),j7.includes(C)&&(H=V),H?`/config/${C}/edit/${H}`:void 0},Q=L=>L.attributes.friendly_name??L.entity_id.substring(L.entity_id.indexOf(".")+1),K7=(L,V)=>{let C=V?L.devices[V]:void 0;return C&&(C.name_by_user||C.name)?.trim()||void 0},k5=(L,V)=>{let C=L.states[V],H=L.entities[V];if(!H)return[C?Q(C):V];let e=H.device_id?L.devices[H.device_id]:void 0,t=H.area_id||e?.area_id,r=t?L.areas[t]?.name:void 0,M=u=>C&&L.formatEntityName&&L.formatEntityName(C,{type:u})||void 0,o=K7(L,H.device_id),A=M("entity")??(C?Q(C):void 0);A&&o&&A===o&&(A=void 0);let d=H.next_name_part==="device"||!A,l=d&&e?.next_name_part==="parent_device"?K7(L,e.parent_device_id):void 0;return[r,l,d?o:void 0,A].filter(u=>!!u)},e4=L=>!!L.translationMetadata?.translations?.[L.language]?.isRTL;var y=(L,V,C,H={})=>{let e=new CustomEvent(V,{bubbles:H.bubbles??!0,cancelable:H.cancelable??!1,composed:H.composed??!0,detail:C??{}});return L.dispatchEvent(e),e};var dC=["ha-adaptive-dialog","ha-dialog","ha-bottom-sheet","ha-dialog-header","ha-icon-button","ha-icon-button-prev","ha-dropdown","ha-dropdown-item","hui-section"],o4={info:"ha-more-info-info",history:"ha-more-info-history-and-logbook",settings:"ha-more-info-settings",related:"ha-more-info-related",details:"ha-more-info-details",add_to:"ha-more-info-add-to"},e1=L=>customElements.get(L)!==void 0,K=async(L,V=5e3)=>{if(e1(L))return!0;let C,H=await Promise.race([customElements.whenDefined(L).then(()=>!0),new Promise(e=>{C=setTimeout(()=>e(!1),V)})]);return clearTimeout(C),H},t4,i4=()=>(t4??=(async()=>{await K("ha-more-info-dialog");let L=[];for(let V of dC)await K(V,2e3)||L.push(V);return L.length&&console.warn("[more-info-popup-card] Missing Home Assistant elements:",L.join(", ")),L})(),t4),r4=async L=>{let V=customElements.get(L);try{await V?.getConfigElement?.()}catch{}},M4,a4=()=>(M4??=(async()=>{await Promise.all([K("hui-tile-card"),K("hui-grid-card")]),await Promise.all([r4("hui-tile-card"),r4("hui-grid-card")]),await Promise.all([K("ha-form"),K("hui-card-picker"),K("hui-card-element-editor")])})(),M4),lC=L=>{let V=L?.match(/^(\d{4})\.(\d{1,2})/);return V?[Number(V[1]),Number(V[2])]:void 0},L2=[2026,10],n4=L=>{let V=lC(L);if(!V)return!0;let[C,H]=V;return C>L2[0]||C===L2[0]&&H>=L2[1]},R2=(L,V,C,H)=>{let e=customElements.get(V)?.prototype?.[C];if(typeof e!="function")return console.warn("[more-info-popup-card] Missing",`${V}.${C}`),!1;let t=Object.assign(document.createElement("span"),H);t.hidden=!0,L.appendChild(t);try{e.call(t)}finally{t.remove()}return!0};var F2={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},F1=L=>(...V)=>({_$litDirective$:L,values:V}),s1=class{constructor(V){}get _$AU(){return this._$AM._$AU}_$AT(V,C,H){this._$Ct=V,this._$AM=C,this._$Ci=H}_$AS(V,C){return this.update(V,C)}update(V,C){return this.render(...C)}};var P=F1(class extends s1{constructor(L){if(super(L),L.type!==F2.ATTRIBUTE||L.name!=="class"||L.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(L){return" "+Object.keys(L).filter(V=>L[V]).join(" ")+" "}update(L,[V]){if(this.st===void 0){this.st=new Set,L.strings!==void 0&&(this.nt=new Set(L.strings.join(" ").split(/\s/).filter(H=>H!=="")));for(let H in V)V[H]&&!this.nt?.has(H)&&this.st.add(H);return this.render(V)}let C=L.element.classList;for(let H of this.st)H in V||(C.remove(H),this.st.delete(H));for(let H in V){let e=!!V[H];e===this.st.has(H)||this.nt?.has(H)||(e?(C.add(H),this.st.add(H)):(C.remove(H),this.st.delete(H)))}return L1}});var A4="important",pC=" !"+A4,D=F1(class extends s1{constructor(L){if(super(L),L.type!==F2.ATTRIBUTE||L.name!=="style"||L.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(L){return Object.keys(L).reduce((V,C)=>{let H=L[C];return H==null?V:V+`${C=C.includes("-")?C:C.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${H};`},"")}update(L,[V]){let{style:C}=L.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(V)),this.render(V);for(let H of this.ft)V[H]==null&&(this.ft.delete(H),H.includes("-")?C.removeProperty(H):C[H]=null);for(let H in V){let e=V[H];if(e!=null){this.ft.add(H);let t=typeof e=="string"&&e.endsWith(pC);H.includes("-")||t?C.setProperty(H,t?e.slice(0,-11):e,t?A4:""):C[H]=e}}return L1}});var m1="popup-align",sC=`
  :host([${m1}]) .container {
    display: flex;
    flex-wrap: wrap;
  }
  :host([${m1}="center"]) .container {
    justify-content: center;
  }
  :host([${m1}="right"]) .container {
    justify-content: flex-end;
  }
  :host([${m1}]) .card {
    flex: 0 0 auto;
    box-sizing: border-box;
    width: calc(
      (100% + var(--column-gap)) *
        min(var(--column-size, 1), var(--grid-column-count)) /
        var(--grid-column-count) - var(--column-gap)
    );
  }
  :host([${m1}]) .card.full-width {
    width: 100%;
  }
  /* "Add card" button of the editor preview (3 columns wide) */
  :host([${m1}]) .add {
    flex: 0 0 auto;
    width: calc(
      (100% + var(--column-gap)) * 3 / var(--grid-column-count) -
        var(--column-gap)
    );
  }
`,e2,d4=(L,V)=>{let C=L.shadowRoot;return C?(e2??=new CSSStyleSheet,e2.cssRules.length||e2.replaceSync(sC),C.adoptedStyleSheets.includes(e2)||(C.adoptedStyleSheets=[...C.adoptedStyleSheets,e2]),V==="left"?L.removeAttribute(m1):L.setAttribute(m1,V),!0):!1},l4=new WeakMap,T5=new WeakMap,$2=(L,V)=>{T5.set(L,V);let C=()=>{let H=L.querySelector("hui-grid-section");H&&(d4(H,T5.get(L))||H.updateComplete?.then(()=>d4(H,T5.get(L))))};if(!l4.has(L)){let H=new MutationObserver(C);H.observe(L,{childList:!0}),l4.set(L,H)}C()};var t2=L=>{let V={id:"main",cards:L.cards??[],vertical_align:L.vertical_align??A1.vertical_align,horizontal_align:L.horizontal_align??A1.horizontal_align};if(L.layout!=="zones")return[V];let C=H=>({id:H,cards:L[H]?.cards??[],vertical_align:L[H]?.vertical_align??"top",horizontal_align:L[H]?.horizontal_align??"left",min_height:L[H]?.min_height});return[C("header"),V,C("footer")]},s4=(L,V)=>(V==="main"?L.cards:L[V]?.cards)??[],m4=(L,V,C)=>{if(V==="main")return{...L,cards:C};let H={...L[V],cards:C};C.length||delete H.cards;let e={...L,[V]:H};return Object.keys(H).length||delete e[V],e},D2=L=>t2(L).flatMap(V=>V.cards),P5=(L,V)=>({type:"grid",column_span:L.column_span??A1.column_span,cards:V}),$1=class{_sections=new Map;_keys=new Map;update(V,C){let H=new Map;for(let e of t2(V)){let t=this._sections.get(e.id);t||(t=document.createElement("hui-section"),this._sections.set(e.id,t)),t.hass=C;let r=P5(V,e.cards),M=JSON.stringify(r);this._keys.get(e.id)!==M&&(this._keys.set(e.id,M),t.config=r),$2(t,e.horizontal_align),H.set(e.id,t)}return H}set hass(V){for(let C of this._sections.values())C.hass=V}},mC=L=>L.id==="main"||L.cards.length>0,p4=(L,V,C)=>i`
  <div
    class="zone zone-${L.id} align-${L.vertical_align} ${C?"ha-scrollbar":""}"
    style=${D({"min-height":L.min_height||void 0})}
    @scroll=${C}
  >
    ${V}
  </div>
`,N2=(L,V,C={})=>{let H=t2(L),e=D({"--column-span":String(L.column_span??A1.column_span)}),t=L.card_borders===!1;if(L.layout!=="zones"){let[r]=H;return i`
      <div
        class=${P({body:!0,[`align-${r.vertical_align}`]:!0,borderless:t})}
        ?hidden=${C.hidden??!1}
        style=${e}
      >
        ${V.get("main")}
      </div>
    `}return i`
    <div
      class=${P({body:!0,zones:!0,borderless:t})}
      ?hidden=${C.hidden??!1}
      style=${e}
    >
      ${H.filter(mC).map(r=>r.id!=="main"?p4(r,V.get(r.id)):i`
              <div class="zone-main-frame">
                ${p4(r,V.get(r.id),C.onScroll)}
                ${C.onScroll?i`
                        <div
                          class=${P({"fade-top":!0,visible:!!C.fadeTop})}
                        ></div>
                        <div
                          class=${P({"fade-bottom":!0,visible:!!C.fadeBottom})}
                        ></div>
                      `:""}
              </div>
            `)}
    </div>
  `},I2=w`
  .body.zones {
    padding: 0;
  }
  .zone {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    padding: var(--ha-space-3) var(--ha-space-6);
  }
  .zone-header {
    flex: none;
    padding-top: var(--ha-space-6);
  }
  .zone-footer {
    flex: none;
    padding-bottom: max(var(--safe-area-inset-bottom), var(--ha-space-6));
  }
  .zone-main-frame {
    position: relative;
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  .zone-main {
    flex: 1 1 auto;
    min-height: 0;
    overflow: auto;
  }
  .zone-main-frame:first-child .zone-main {
    padding-top: var(--ha-space-6);
  }
  .zone-main-frame:last-child .zone-main {
    padding-bottom: max(var(--safe-area-inset-bottom), var(--ha-space-6));
  }
  /* Auto margins (not justify-content) keep the top of a main zone taller
     than the popup reachable by scrolling. */
  .zone.align-center > hui-section {
    margin-block: auto;
  }
  .zone.align-bottom > hui-section {
    margin-top: auto;
  }
  .zone hui-section {
    display: block;
    width: 100%;
  }
`;var c4=w`
  ha-dialog,
  ha-adaptive-dialog {
    --mdc-dialog-min-width: 400px;
    --mdc-dialog-max-width: 600px;
    --mdc-dialog-max-width: min(600px, 95vw);
    --justify-action-buttons: space-between;
    --dialog-container-padding: var(--safe-area-inset-top, 0)
      var(--safe-area-inset-right, 0) var(--safe-area-inset-bottom, 0)
      var(--safe-area-inset-left, 0);
    --dialog-surface-padding: 0px;
    --dialog-content-padding: 0;
  }

  @media all and (max-width: 450px), all and (max-height: 500px) {
    ha-dialog,
    ha-adaptive-dialog {
      --mdc-dialog-min-width: 100vw;
      --mdc-dialog-max-width: 100vw;
      --mdc-dialog-min-height: 100vh;
      --mdc-dialog-min-height: 100svh;
      --mdc-dialog-max-height: 100vh;
      --mdc-dialog-max-height: 100svh;
      --dialog-container-padding: 0px;
      --dialog-surface-padding: var(--safe-area-inset-top, 0)
        var(--safe-area-inset-right, 0) var(--safe-area-inset-bottom, 0)
        var(--safe-area-inset-left, 0);
      --vertical-align-dialog: flex-end;
    }
    ha-dialog {
      --ha-dialog-border-radius: var(--ha-border-radius-square);
    }
  }

  /* haStyleDialogFixedTop: pin to top so it doesn't jump when content changes */
  :host([fixed-top]) ha-dialog,
  :host([fixed-top]) ha-adaptive-dialog {
    --vertical-align-dialog: flex-start;
    --dialog-surface-margin-top: var(--ha-space-10);
    --mdc-dialog-max-height: calc(
      100vh - var(--dialog-surface-margin-top) - var(--ha-space-2) - var(
          --safe-area-inset-y,
          0px
        )
    );
    --mdc-dialog-max-height: calc(
      100svh - var(--dialog-surface-margin-top) - var(--ha-space-2) - var(
          --safe-area-inset-y,
          0px
        )
    );
  }
`,v4=w`
  ha-bottom-sheet {
    --ha-bottom-sheet-border-radius: var(--ha-border-radius-2xl);
    --ha-bottom-sheet-surface-background: var(
      --ha-dialog-surface-background,
      var(--card-background-color, var(--ha-color-surface-default))
    );
    --ha-bottom-sheet-padding: 0 var(--safe-area-inset-right)
      var(--safe-area-inset-bottom) var(--safe-area-inset-left);
    --ha-bottom-sheet-content-padding: 0;
  }
`,u4=w`
  .ha-scrollbar::-webkit-scrollbar {
    width: 0.4rem;
    height: 0.4rem;
  }
  .ha-scrollbar::-webkit-scrollbar-thumb {
    border-radius: var(--ha-border-radius-sm);
    background: var(--scrollbar-thumb-color);
  }
  .ha-scrollbar {
    overflow-y: auto;
    scrollbar-color: var(--scrollbar-thumb-color) transparent;
    scrollbar-width: thin;
  }
`,x4=w`
  .fade-top,
  .fade-bottom {
    position: absolute;
    left: 0;
    right: 0;
    height: var(--ha-space-2);
    pointer-events: none;
    transition: opacity 180ms ease-in-out;
    border-radius: var(--ha-border-radius-square);
    opacity: 0;
    background: linear-gradient(
      to bottom,
      var(--ha-color-shadow-scrollable-fade),
      transparent
    );
  }
  .fade-top {
    top: 0;
  }
  .fade-bottom {
    bottom: 0;
    transform: rotate(180deg);
  }
  .fade-top.visible,
  .fade-bottom.visible {
    opacity: 1;
  }
`,z2=w`
  .title {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin: 0 0 calc(var(--ha-space-2) * -1) 0;
  }
  .title p {
    margin: 0;
    min-width: 0;
    width: 100%;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  .title .main {
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-xl);
    line-height: var(--ha-line-height-condensed);
  }
  .title .breadcrumb {
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-m);
    font-family: var(--ha-font-family-heading, inherit);
    line-height: 16px;
    --mdc-icon-size: 16px;
    padding: var(--ha-space-1);
    margin: calc(var(--ha-space-1) * -1);
    margin-top: calc(var(--ha-space-2) * -1);
    background: none;
    border: none;
    outline: none;
    display: inline;
    border-radius: var(--ha-border-radius-md);
    transition: background-color 180ms ease-in-out;
    min-width: 0;
    max-width: 100%;
    text-overflow: ellipsis;
    overflow: hidden;
    text-align: left;
  }
  .title button.breadcrumb {
    cursor: pointer;
  }
  .title button.breadcrumb:focus-visible,
  .title button.breadcrumb:hover {
    background-color: rgba(var(--rgb-secondary-text-color), 0.08);
  }
`,W2=w`
  .content-wrapper {
    flex: 1 1 auto;
    min-height: 0;
    position: relative;
    display: flex;
    flex-direction: column;
  }
  .content {
    outline: none;
    flex: 1;
    overflow: auto;
    scrollbar-gutter: stable;
  }
  .content-wrapper.settings-view .fade-bottom {
    bottom: calc(
      var(--ha-space-14) + max(var(--safe-area-inset-bottom), var(--ha-space-4))
    );
  }
  /* ha-more-info-info .content */
  .body {
    display: flex;
    flex-direction: column;
    padding: var(--ha-space-6);
    padding-bottom: max(var(--safe-area-inset-bottom), var(--ha-space-6));
  }
  .body hui-section {
    display: block;
    width: 100%;
  }
  /* card_borders: false */
  .body.borderless {
    --ha-card-border-width: 0;
    --ha-card-box-shadow: none;
  }
  ha-more-info-history-and-logbook {
    padding: var(--ha-space-2) 0 var(--ha-space-6) 0;
    display: block;
  }
`;var E5={"card.name":"More-info popup","card.description":"A container shown as a native more-info popup, with a sections-style grid of cards inside.","card.cards_count":"{count} cards","card.cards_count_one":"1 card","card.hidden_hint":"Hidden on the dashboard \xB7 opens with #{id}","card.missing_elements":"This Home Assistant version is missing elements the popup needs. Check the browser console.","card.unsupported_version":"More-info popup card requires Home Assistant {version} or newer.","dialog.entity_controls":"Entity controls","editor.tab.cards":"Cards","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Appearance","editor.section.zones":"Zones","editor.section.behavior":"Behavior","editor.popup_id":"Popup ID","editor.popup_id_helper":"Open it with a Navigate action to #{id}","editor.entity":"Entity","editor.entity_helper":"Optional. Enables the history, settings and menu buttons of the native header.","editor.name":"Title","editor.icon":"Icon","editor.breadcrumb":"Breadcrumb","editor.breadcrumb_helper":"Text above the title. Type your own text or pick an option.","editor.breadcrumb.auto":"Area and device (automatic)","editor.breadcrumb.none":"None","editor.mode":"Presentation","editor.mode.auto":"Automatic (like Home Assistant)","editor.mode.dialog":"Centered dialog","editor.mode.bottom_sheet":"Bottom sheet","editor.mode.top_sheet":"Top sheet (drops from the top)","editor.width":"Width","editor.width.small":"Small","editor.width.medium":"Medium (default)","editor.width.large":"Large","editor.width.full":"Full width","editor.width.custom":"Custom","editor.custom_width":"Custom width","editor.height":"Height","editor.height.native":"Like the native more-info","editor.height.auto":"Fit content","editor.height.custom":"Custom","editor.min_height":"Minimum height","editor.max_height":"Maximum height","editor.length_helper":"CSS length, for example 720px, 80vh or 90%","editor.column_span":"Grid width (sections)","editor.column_span_helper":"1 = 12 columns like a dashboard section; 2 = 24 columns.","editor.layout":"Layout","editor.layout.single":"One zone","editor.layout.zones":"Header, main and footer","editor.layout_helper":"With three zones the header and footer stay pinned and the main zone takes the free height (and scrolls).","editor.zone.header":"Header","editor.zone.header_hint":"Pinned at the top","editor.zone.main":"Main","editor.zone.main_hint":"Takes the free height and scrolls","editor.zone.footer":"Footer","editor.zone.footer_hint":"Pinned at the bottom","editor.vertical_align":"Vertical alignment","editor.vertical_align.top":"Top","editor.vertical_align.center":"Center","editor.vertical_align.bottom":"Bottom","editor.horizontal_align":"Horizontal alignment","editor.horizontal_align.left":"Left","editor.horizontal_align.center":"Center","editor.horizontal_align.right":"Right","editor.horizontal_align_helper":"For rows narrower than the grid (cards with fewer columns in Layout).","editor.card_borders":"Show card borders","editor.show_header_actions":"Show history, settings and menu","editor.replace_more_info":"Replace the entity's more-info","editor.replace_more_info_helper":"Opening the entity, or any entity matched below, from any card on this view shows this popup instead.","editor.match":"Also for these entities (template popup)","editor.match_integration":"Integration","editor.match_domain":"Domain","editor.entity_glob":"Entity ID pattern","editor.entity_glob_helper":"For example light.wled_*. * matches any text. Integration, domain and pattern must all match.","editor.match_entities":"Entities","editor.match_entities_helper":"Always included. Use entity: this in the cards for the entity that was opened.","editor.nested_more_info":"Entities opened from inside the popup","editor.nested_more_info.inline":"Navigate inside the popup (like Home Assistant)","editor.nested_more_info.dialog":"Open a separate dialog","editor.dismissable":"Close with Esc, outside click or swipe","editor.auto_close":"Close automatically after inactivity","editor.keep_alive":"Keep cards loaded while closed (faster reopen)","editor.test_popup":"Test popup","editor.add_card":"Add card","editor.edit_card":"Edit card","editor.back":"Back","editor.empty":"This popup has no cards yet.","editor.undo":"Undo","editor.card_deleted":"Card deleted","editor.popup_id_invalid":'Use lowercase letters, digits, "_" and "-" only.',"state_card.name":"More-info state","state_card.description":"State header and the big control of a native more-info dialog.","controls_card.name":"More-info controls","controls_card.description":"Row of more-info chips: selects, toggles, numbers and actions.","controls.empty":"Add controls in the editor.","controls.entity":"Entity","controls.control":"Main control","controls.control.auto":"Automatic (like Home Assistant)","controls.control.none":"None","controls.control.toggle":"Toggle","controls.control.brightness":"Brightness slider","controls.control.fan_speed":"Fan speed","controls.control.position":"Cover position","controls.control.tilt":"Cover tilt","controls.control.cover_toggle":"Cover toggle","controls.control.cover_buttons":"Cover buttons","controls.control.valve_position":"Valve position","controls.control.valve_toggle":"Valve toggle","controls.control.valve_buttons":"Valve buttons","controls.control.lock":"Lock","controls.control.alarm_modes":"Alarm modes","controls.control.temperature":"Thermostat","controls.control.climate_humidity":"Climate humidity","controls.control.humidity":"Humidifier","controls.control.water_heater":"Water heater","controls.control.vacuum_status":"Vacuum status","controls.control.lawn_mower_status":"Lawn mower status","controls.control.media_player":"Media player","controls.control.remote":"Remote (clickpad and buttons)","controls.control.more_info":"Native more-info content","controls.control.script":"Script (run / cancel)","controls.control.press":"Press button","controls.control.trigger":"Trigger (momentary switch)","controls.control.push":"Push button (stateless)","controls.show_state":"Show state","controls.show_cancel":"Show Cancel","controls.show_cancel_helper":"Cancel button under a running script (trigger and push controls).","controls.show_last_changed":"Show last changed","controls.show_clean_areas":"Show Cleaning by area","controls.show_clean_areas_helper":"Vacuum: the native Cleaning by area button. Hide it to put it in a controls card (type Cleaning by area) next to other chips.","controls.state_override":"State text","controls.state_override_helper":"Replaces the state text, and the button text of the trigger, push, press and script controls.","controls.appearance":"Appearance","controls.appearance.plain":"Plain (like more-info)","controls.appearance.card":"Card","controls.controls":"Controls","controls.type":"Type","controls.type_helper":"Automatic if empty: select for select entities or attributes, toggle, number or action.","controls.type.select":"Select","controls.type.toggle":"Toggle","controls.type.number":"Number","controls.type.button":"Button (icon)","controls.type.action":"Action","controls.type.clean_areas":"Cleaning by area (vacuum)","controls.attribute":"Attribute","controls.attribute_helper":"Options shown in the select (effect, preset mode, fan speed\u2026).","controls.attribute.state":"State (on / off)","controls.attribute.effect":"Effect","controls.attribute.preset_mode":"Preset mode","controls.attribute.fan_mode":"Fan mode","controls.attribute.swing_mode":"Swing mode","controls.attribute.swing_horizontal_mode":"Horizontal swing mode","controls.attribute.hvac_mode":"HVAC mode","controls.attribute.fan_speed":"Fan speed (vacuum)","controls.attribute.mode":"Mode","controls.attribute.direction":"Direction","controls.attribute.oscillating":"Oscillating","controls.attribute.operation_mode":"Operation mode","controls.attribute.away_mode":"Away mode","controls.attribute.source":"Source","controls.attribute.sound_mode":"Sound mode","controls.name":"Name","controls.icon":"Icon","controls.icon_off":"Icon when off","controls.icon_helper":"Replaces the entity icon of the toggle, trigger and push button (for the toggle, the on icon).","controls.color":"Color","controls.color_helper":"Color of the control while active (any CSS color or a theme color).","controls.color_off":"Color when off","controls.button_layout":"Push button shape","controls.button_layout_helper":"Only for the push button control.","controls.button_layout.vertical":"Vertical (like the toggle)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Square","controls.button_layout.circle":"Circle","controls.remote":"Remote","controls.remote_helper":"Media players: automatic finds the remote of the device (Apple TV), none hides it. Pick a remote, or the Apple TV media player whose remote to use (for universal or group media players).","controls.remote.auto":"Automatic","controls.remote.none":"None","controls.audio_entity":"Audio entity","controls.audio_entity_helper":"Remote view: media player that takes the volume and mute (an AVR or sound system). Empty: the remote sends them.","controls.remote_view":"Media player opens on","controls.remote_view.now_playing":"Now playing","controls.remote_view.remote":"Remote","controls.haptics":"Haptic feedback","controls.haptics_helper":"Vibration of the remote keys and gestures.","controls.seek_color":"Seek slider color","controls.seek_color_helper":"Remote view: the theme color, the dominant color of the cover, or type a color.","controls.seek_color.theme":"Theme","controls.seek_color.art":"Cover art","controls.options":"Options","controls.options_helper":"Optional: which options to show and in which order.","controls.value":"Secondary text","controls.value_helper":"Defaults to the entity state.","controls.tap_action":"Tap action","controls.show_arrow":"Show arrow","controls.show_arrow_helper":"The \u203A chevron of chips that open another view.","controls.perform_action":"Custom action","controls.perform_action_helper":"domain.action that receives the value instead of the entity's own action, e.g. script.turn_on.","controls.data_key":"Value field","controls.data_key_helper":"Field of the custom action that receives the value, e.g. effect.","controls.min":"Minimum","controls.min_helper":"Replaces the minimum of the entity.","controls.max":"Maximum","controls.max_helper":"Replaces the maximum of the entity.","controls.step":"Step","controls.visibility":"Visibility","controls.visibility_helper":"Shown only when these conditions are met: the same list as a card's Visibility tab, in YAML.","controls.item_visibility_helper":"The control shows only when these conditions are met, like a card with its Visibility tab.","controls.step_helper":"Replaces the step of the entity.","controls.item_color_helper":"Icon color (any CSS color or a theme color); for a toggle, only while it is on.","controls.item_icon_helper":"Replaces the icon of the entity or attribute.","controls.wrap":"Wrap on phones","controls.wrap_helper":"Chips go to new rows instead of scrolling sideways (Home Assistant scrolls).","remote.view.now_playing":"Now playing","remote.view.remote":"Remote","remote.clickpad":"Clickpad","remote.home":"TV","remote.not_found":"No remote found for this entity."};var Z4={"card.name":"Popup more-info","card.description":"Un contenedor que se muestra como el popup more-info nativo, con una rejilla de tarjetas como una secci\xF3n.","card.cards_count":"{count} tarjetas","card.cards_count_one":"1 tarjeta","card.hidden_hint":"Oculta en el dashboard \xB7 se abre con #{id}","card.missing_elements":"A esta versi\xF3n de Home Assistant le faltan elementos que el popup necesita. Revisa la consola del navegador.","card.unsupported_version":"More-info popup card requiere Home Assistant {version} o superior.","dialog.entity_controls":"Controles de la entidad","editor.tab.cards":"Tarjetas","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Apariencia","editor.section.zones":"Zonas","editor.section.behavior":"Comportamiento","editor.popup_id":"ID del popup","editor.popup_id_helper":"\xC1brelo con una acci\xF3n Navegar a #{id}","editor.entity":"Entidad","editor.entity_helper":"Opcional. Habilita los botones de historial, ajustes y men\xFA de la cabecera nativa.","editor.name":"T\xEDtulo","editor.icon":"Icono","editor.breadcrumb":"Ruta","editor.breadcrumb_helper":"Texto sobre el t\xEDtulo. Escribe el tuyo o elige una opci\xF3n.","editor.breadcrumb.auto":"\xC1rea y dispositivo (autom\xE1tico)","editor.breadcrumb.none":"Ninguna","editor.mode":"Presentaci\xF3n","editor.mode.auto":"Autom\xE1tica (como Home Assistant)","editor.mode.dialog":"Di\xE1logo centrado","editor.mode.bottom_sheet":"Hoja inferior deslizante","editor.mode.top_sheet":"Hoja superior (cae desde arriba)","editor.width":"Ancho","editor.width.small":"Peque\xF1o","editor.width.medium":"Mediano (por defecto)","editor.width.large":"Grande","editor.width.full":"Ancho completo","editor.width.custom":"Personalizado","editor.custom_width":"Ancho personalizado","editor.height":"Alto","editor.height.native":"Como el more-info nativo","editor.height.auto":"Ajustar al contenido","editor.height.custom":"Personalizado","editor.min_height":"Alto m\xEDnimo","editor.max_height":"Alto m\xE1ximo","editor.length_helper":"Longitud CSS, por ejemplo 720px, 80vh o 90%","editor.column_span":"Ancho de la rejilla (secciones)","editor.column_span_helper":"1 = 12 columnas como una secci\xF3n del dashboard; 2 = 24 columnas.","editor.layout":"Distribuci\xF3n","editor.layout.single":"Una zona","editor.layout.zones":"Cabecera, centro y pie","editor.layout_helper":"Con tres zonas la cabecera y el pie quedan fijos y el centro ocupa el alto libre (y hace scroll).","editor.zone.header":"Cabecera","editor.zone.header_hint":"Fija arriba","editor.zone.main":"Centro","editor.zone.main_hint":"Ocupa el alto libre y hace scroll","editor.zone.footer":"Pie","editor.zone.footer_hint":"Fijo abajo","editor.vertical_align":"Alineaci\xF3n vertical","editor.vertical_align.top":"Arriba","editor.vertical_align.center":"Centro","editor.vertical_align.bottom":"Abajo","editor.horizontal_align":"Alineaci\xF3n horizontal","editor.horizontal_align.left":"Izquierda","editor.horizontal_align.center":"Centro","editor.horizontal_align.right":"Derecha","editor.horizontal_align_helper":"Para filas m\xE1s estrechas que la rejilla (tarjetas con menos columnas en Dise\xF1o).","editor.card_borders":"Mostrar bordes de las tarjetas","editor.show_header_actions":"Mostrar historial, ajustes y men\xFA","editor.replace_more_info":"Reemplazar el more-info de la entidad","editor.replace_more_info_helper":"Al abrir la entidad, o cualquier entidad que coincida abajo, desde cualquier tarjeta de esta vista se muestra este popup.","editor.match":"Tambi\xE9n para estas entidades (popup plantilla)","editor.match_integration":"Integraci\xF3n","editor.match_domain":"Dominio","editor.entity_glob":"Patr\xF3n de ID de entidad","editor.entity_glob_helper":"Por ejemplo light.wled_*. * coincide con cualquier texto. Integraci\xF3n, dominio y patr\xF3n deben coincidir todos.","editor.match_entities":"Entidades","editor.match_entities_helper":"Siempre incluidas. Usa entity: this en las tarjetas para la entidad que se abri\xF3.","editor.nested_more_info":"Entidades abiertas desde dentro del popup","editor.nested_more_info.inline":"Navegar dentro del popup (como Home Assistant)","editor.nested_more_info.dialog":"Abrir un di\xE1logo aparte","editor.dismissable":"Cerrar con Esc, clic fuera o deslizando","editor.auto_close":"Cerrar autom\xE1ticamente tras inactividad","editor.keep_alive":"Mantener las tarjetas cargadas al cerrar (reapertura m\xE1s r\xE1pida)","editor.test_popup":"Probar popup","editor.add_card":"A\xF1adir tarjeta","editor.edit_card":"Editar tarjeta","editor.back":"Volver","editor.empty":"Este popup a\xFAn no tiene tarjetas.","editor.undo":"Deshacer","editor.card_deleted":"Tarjeta eliminada","editor.popup_id_invalid":'Usa solo min\xFAsculas, n\xFAmeros, "_" y "-".',"state_card.name":"Estado more-info","state_card.description":"Cabecera de estado y control grande de un more-info nativo.","controls_card.name":"Controles more-info","controls_card.description":"Fila de chips del more-info: selectores, interruptores, n\xFAmeros y acciones.","controls.empty":"A\xF1ade controles en el editor.","controls.entity":"Entidad","controls.control":"Control principal","controls.control.auto":"Autom\xE1tico (como Home Assistant)","controls.control.none":"Ninguno","controls.control.toggle":"Interruptor","controls.control.brightness":"Control de brillo","controls.control.fan_speed":"Velocidad del ventilador","controls.control.position":"Posici\xF3n de la persiana","controls.control.tilt":"Inclinaci\xF3n de la persiana","controls.control.cover_toggle":"Interruptor de persiana","controls.control.cover_buttons":"Botones de persiana","controls.control.valve_position":"Posici\xF3n de la v\xE1lvula","controls.control.valve_toggle":"Interruptor de v\xE1lvula","controls.control.valve_buttons":"Botones de v\xE1lvula","controls.control.lock":"Cerradura","controls.control.alarm_modes":"Modos de alarma","controls.control.temperature":"Termostato","controls.control.climate_humidity":"Humedad del clima","controls.control.humidity":"Humidificador","controls.control.water_heater":"Calentador de agua","controls.control.vacuum_status":"Estado de la aspiradora","controls.control.lawn_mower_status":"Estado del cortac\xE9sped","controls.control.media_player":"Reproductor multimedia","controls.control.remote":"Control remoto (clickpad y botones)","controls.control.more_info":"Contenido nativo de more-info","controls.control.script":"Script (ejecutar / cancelar)","controls.control.press":"Bot\xF3n de pulsar","controls.control.trigger":"Disparador (interruptor moment\xE1neo)","controls.control.push":"Pulsador (sin estado)","controls.show_state":"Mostrar estado","controls.show_cancel":"Mostrar Cancelar","controls.show_cancel_helper":"Bot\xF3n Cancelar bajo un script en ejecuci\xF3n (controles disparador y pulsador).","controls.show_last_changed":"Mostrar \xFAltimo cambio","controls.show_clean_areas":"Mostrar Limpieza por zona","controls.show_clean_areas_helper":"Aspiradora: el bot\xF3n nativo Limpieza por zona. Oc\xFAltalo para ponerlo en una tarjeta de controles (tipo Limpieza por zona) junto a otros chips.","controls.state_override":"Texto del estado","controls.state_override_helper":"Reemplaza el texto del estado y el texto del bot\xF3n de los controles trigger, push, press y script.","controls.appearance":"Apariencia","controls.appearance.plain":"Sin marco (como more-info)","controls.appearance.card":"Tarjeta","controls.controls":"Controles","controls.type":"Tipo","controls.type_helper":"Autom\xE1tico si se deja vac\xEDo: selector para entidades select o atributos, interruptor, n\xFAmero o acci\xF3n.","controls.type.select":"Selector","controls.type.toggle":"Interruptor","controls.type.number":"N\xFAmero","controls.type.button":"Bot\xF3n (icono)","controls.type.action":"Acci\xF3n","controls.type.clean_areas":"Limpieza por zona (aspiradora)","controls.attribute":"Atributo","controls.attribute_helper":"Opciones del selector (efecto, modo predefinido, velocidad\u2026).","controls.attribute.state":"Estado (encendido / apagado)","controls.attribute.effect":"Efecto","controls.attribute.preset_mode":"Modo predefinido","controls.attribute.fan_mode":"Modo del ventilador","controls.attribute.swing_mode":"Oscilaci\xF3n","controls.attribute.swing_horizontal_mode":"Oscilaci\xF3n horizontal","controls.attribute.hvac_mode":"Modo HVAC","controls.attribute.fan_speed":"Potencia de succi\xF3n (aspiradora)","controls.attribute.mode":"Modo","controls.attribute.direction":"Direcci\xF3n","controls.attribute.oscillating":"Oscilaci\xF3n (s\xED / no)","controls.attribute.operation_mode":"Modo de funcionamiento","controls.attribute.away_mode":"Modo ausente","controls.attribute.source":"Fuente","controls.attribute.sound_mode":"Modo de sonido","controls.name":"Nombre","controls.icon":"Icono","controls.icon_off":"Icono apagado","controls.icon_helper":"Reemplaza el icono de la entidad en el interruptor, el disparador y el pulsador (en el interruptor, el icono de encendido).","controls.color":"Color","controls.color_helper":"Color del control mientras est\xE1 activo (cualquier color CSS o del tema).","controls.color_off":"Color apagado","controls.button_layout":"Forma del pulsador","controls.button_layout_helper":"Solo para el control de pulsador.","controls.button_layout.vertical":"Vertical (como el interruptor)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Cuadrado","controls.button_layout.circle":"Circular","controls.remote":"Control remoto","controls.remote_helper":"Reproductores: autom\xE1tico busca el control remoto del dispositivo (Apple TV), ninguno lo oculta. Elige un remote, o el reproductor Apple TV cuyo control remoto usar (para reproductores universal o de grupo).","controls.remote.auto":"Autom\xE1tico","controls.remote.none":"Ninguno","controls.audio_entity":"Entidad de audio","controls.audio_entity_helper":"Vista Remoto: reproductor que recibe el volumen y el silencio (un AVR o sistema de sonido). Vac\xEDo: los env\xEDa el control remoto.","controls.remote_view":"El reproductor abre en","controls.remote_view.now_playing":"Reproduciendo","controls.remote_view.remote":"Remoto","controls.haptics":"Respuesta h\xE1ptica","controls.haptics_helper":"Vibraci\xF3n de las teclas y gestos del remoto.","controls.seek_color":"Color del slider de avance","controls.seek_color_helper":"Vista Remoto: el color del tema, el color dominante de la car\xE1tula, o escribe un color.","controls.seek_color.theme":"Tema","controls.seek_color.art":"Car\xE1tula","controls.options":"Opciones","controls.options_helper":"Opcional: qu\xE9 opciones mostrar y en qu\xE9 orden.","controls.value":"Texto secundario","controls.value_helper":"Por defecto, el estado de la entidad.","controls.tap_action":"Acci\xF3n al pulsar","controls.show_arrow":"Mostrar flecha","controls.show_arrow_helper":"La flecha \u203A de los chips que abren otra vista.","controls.perform_action":"Acci\xF3n personalizada","controls.perform_action_helper":"domain.action que recibe el valor en lugar de la acci\xF3n propia de la entidad, p. ej. script.turn_on.","controls.data_key":"Campo del valor","controls.data_key_helper":"Campo de la acci\xF3n personalizada que recibe el valor, p. ej. effect.","controls.min":"M\xEDnimo","controls.min_helper":"Reemplaza el m\xEDnimo de la entidad.","controls.max":"M\xE1ximo","controls.max_helper":"Reemplaza el m\xE1ximo de la entidad.","controls.step":"Paso","controls.visibility":"Visibilidad","controls.visibility_helper":"Se muestra solo cuando se cumplen estas condiciones: la misma lista que la pesta\xF1a Visibilidad de una tarjeta, en YAML.","controls.item_visibility_helper":"El control se muestra solo cuando se cumplen estas condiciones, igual que una tarjeta con su pesta\xF1a Visibilidad.","controls.step_helper":"Reemplaza el paso de la entidad.","controls.item_color_helper":"Color del \xEDcono (cualquier color CSS o del tema); en un toggle, solo mientras est\xE1 encendido.","controls.item_icon_helper":"Reemplaza el \xEDcono de la entidad o del atributo.","controls.wrap":"Saltar de l\xEDnea en m\xF3vil","controls.wrap_helper":"Los chips bajan de l\xEDnea en lugar de desplazarse de lado (Home Assistant los desplaza).","remote.view.now_playing":"Reproduciendo","remote.view.remote":"Remoto","remote.clickpad":"Clickpad","remote.home":"TV","remote.not_found":"No se encontr\xF3 un control remoto para esta entidad."};var h4={en:E5,es:Z4},v=(L,V,C)=>{let H=L?.language??(typeof document<"u"&&document.documentElement.lang||"en"),e=H.split("-")[0],t=h4[H]?.[V]??h4[e]?.[V]??E5[V];if(C)for(let[r,M]of Object.entries(C))t=t.replace(`{${r}}`,String(M));return t};var{I:dL}=N7;var cC={},S4=(L,V=cC)=>L._$AH=V;var B5=F1(class extends s1{constructor(){super(...arguments),this.key=n}render(L,V){return this.key=L,V}update(L,[V,C]){return V!==this.key&&(S4(L),this.key=V),C}});var R5=(L,V)=>{y(L,"hass-action",{config:{tap_action:{action:"navigate",navigation_path:V}},action:"tap"})};var vC=(L,V)=>{let C=V.entity?k5(L,V.entity):[],H=V.name??C[C.length-1]??"",e=[];return V.breadcrumb==="auto"?e=C.slice(0,-1):V.breadcrumb!=="none"&&V.breadcrumb&&(e=[V.breadcrumb]),[...e,H]},uC=(L,V)=>{let C=V.children[V.children.length-1];switch(V.view){case"details":return L.localize("ui.dialogs.more_info_control.details");case"related":return L.localize("ui.dialogs.more_info_control.related");case"add_to":return L.localize("ui.dialogs.more_info_control.add_to.item");case"settings":return C?.viewTitle||L.localize("ui.dialogs.more_info_control.settings");default:return C?.viewTitle}},U2=(L,V,C)=>{let H=C.entityId&&C.entityId!==V.entity?k5(L,C.entityId):vC(L,V),e=C.view==="root"&&!C.children.length?void 0:uC(L,C),t=e?H:H.slice(0,-1);return{title:e??H[H.length-1]??"",breadcrumb:t.filter(Boolean),breadcrumbClickable:!!C.entityId&&V2(L)&&(C.view!=="root"||V.breadcrumb==="auto")}},G2=(L,V,C,H,e)=>{let t=e4(L)?" \u25C2 ":" \u25B8 ",r=V.breadcrumb.join(t);return i`
    <span slot=${C} class="title" @click=${H}>
      ${V.breadcrumb.length?V.breadcrumbClickable&&e?i`<button class="breadcrumb" @click=${e}>
                ${r}
              </button>`:i`<p class="breadcrumb">${r}</p>`:n}
      <p class="main">${V.title}</p>
    </span>
  `};var f4,F5=()=>f4,$5=L=>{f4=L};var O4=["ha-icon-button-group","ha-icon-button-toggle","light-color-rgb-picker","light-color-temp-picker","ha-more-info-light-favorite-colors"],xC={cover:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-cover-position","ha-state-control-cover-tilt-position","ha-state-control-cover-toggle","ha-state-control-cover-buttons","ha-more-info-cover-favorite-positions"],valve:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-valve-position","ha-state-control-valve-toggle","ha-state-control-valve-buttons","ha-more-info-valve-favorite-positions"],lock:["ha-control-button","ha-control-button-group","ha-state-icon"],alarm_control_panel:["ha-control-button","ha-state-icon"],siren:["ha-button","more-info-siren"],vacuum:["ha-control-button","ha-control-button-group","ha-battery-icon","ha-icon-next","ha-more-info-control-select-container","more-info-vacuum"],lawn_mower:["ha-control-button","ha-control-button-group","ha-battery-icon"]},D1={toggle:{tag:"ha-state-control-toggle",load:"switch"},brightness:{tag:"ha-state-control-light-brightness",load:"light",extraTags:O4},fan_speed:{tag:"ha-state-control-fan-speed",load:"fan",extraTags:["ha-outlined-icon-button"]},position:{tag:"ha-state-control-cover-position",load:"cover"},tilt:{tag:"ha-state-control-cover-tilt-position",load:"cover"},cover_toggle:{tag:"ha-state-control-cover-toggle",load:"cover"},cover_buttons:{tag:"ha-state-control-cover-buttons",load:"cover"},valve_position:{tag:"ha-state-control-valve-position",load:"valve"},valve_toggle:{tag:"ha-state-control-valve-toggle",load:"valve"},valve_buttons:{tag:"ha-state-control-valve-buttons",load:"valve"},lock:{tag:"ha-state-control-lock-toggle",load:"lock"},alarm_modes:{tag:"ha-state-control-alarm_control_panel-modes",load:"alarm_control_panel"},temperature:{tag:"ha-state-control-climate-temperature",load:"climate"},climate_humidity:{tag:"ha-state-control-climate-humidity",load:"climate"},humidity:{tag:"ha-state-control-humidifier-humidity",load:"humidifier"},water_heater:{tag:"ha-state-control-water_heater-temperature",load:"water_heater"},vacuum_status:{tag:"ha-state-control-vacuum-status",load:"vacuum"},lawn_mower_status:{tag:"ha-state-control-lawn_mower-status",load:"lawn_mower"},media_player:{tag:"more-info-media_player",load:"media_player"},remote:{tag:"more-info-popup-remote-control",load:"media_player",extraTags:["ha-state-icon"],inline:!0},script:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},more_info:{tag:"more-info-content",load:"",extraTags:["state-card-content"]},press:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button"],inline:!0},trigger:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},push:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0}},g4=["alarm_control_panel","cover","climate","conversation","fan","humidifier","input_boolean","lawn_mower","light","lock","siren","script","switch","timer","vacuum","valve","water_heater","weather","media_player"],ZC=["camera","configurator"],hC=["camera","conversation","counter","date","datetime","group","image","input_datetime","input_number","input_select","input_text","number","person","remote","scene","select","sun","text","time","timer","update","weather"],SC=L=>{let V=c(L.entity_id);if(V==="group"){let C=new Set((L.attributes.entity_id??[]).map(c)),[H]=C;return C.size===1&&H!=="group"&&g4.includes(H)}return g4.includes(V)},b4=L=>!SC(L)&&!ZC.includes(c(L.entity_id)),y4=["hs","xy","rgb","rgbw","rgbww"],fC=[...y4,"color_temp","brightness","white"],Q2=(L,V)=>L.attributes.supported_color_modes?.some(C=>V.includes(C))??!1,D5=L=>Q2(L,fC),w4=L=>Q2(L,y4),k4=L=>Q2(L,["color_temp"]),T4=L=>Q2(L,["white"]),k=(L,V)=>((L.attributes.supported_features??0)&V)!==0,_4=(L,V)=>((L.attributes.supported_features??0)&3)===3&&!k(L,V),N5=L=>{let V=c(L.entity_id);switch(V){case"light":return D5(L)?"brightness":"toggle";case"switch":case"input_boolean":case"siren":return"toggle";case"fan":return k(L,1)?"fan_speed":"toggle";case"cover":return k(L,4)?"position":k(L,128)?"tilt":_4(L,120)?"cover_toggle":"cover_buttons";case"valve":return k(L,4)?"valve_position":_4(L,8)?"valve_toggle":"valve_buttons";case"lock":return"lock";case"alarm_control_panel":return"alarm_modes";case"climate":return"temperature";case"humidifier":return"humidity";case"water_heater":return"water_heater";case"vacuum":return"vacuum_status";case"lawn_mower":return"lawn_mower_status";case"media_player":return"media_player";case"script":case"button":case"input_button":case"automation":return"trigger";default:return hC.includes(V)?"more_info":void 0}},gC=["climate","humidifier","water_heater","media_player"],g1=(L,V)=>{let C=L??"auto";if(C!=="none")return C!=="auto"?C:V?N5(V):void 0},_1=(L,V)=>!gC.includes(c(L))&&V!=="more_info"&&V!=="remote",q2=(L,V)=>{let C=g1(L.control,V),H=C?D1[C]:void 0,e=L.show_state??_1(L.entity,C),t=c(L.entity),r=[];if(H){r.push([H.load||t,[H.tag,...H.extraTags??[]]]);let M=t==="light"?O4:xC[t];M&&r.push([t,M])}return e&&L.show_last_changed!==!1&&r.push(["switch",["ha-more-info-state-header"]]),r},_C=["entity","control","remote","remote_view","show_state","show_last_changed"],P4=(L,V)=>!L||_C.some(C=>L[C]!==V[C]);var X={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8,OPEN_TILT:16,CLOSE_TILT:32,STOP_TILT:64,SET_TILT_POSITION:128},c1={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8},E4=1,K2={TONES:4,VOLUME_SET:8,DURATION:16},Y={PAUSE:4,STOP:8,RETURN_HOME:16,STATUS:128,LOCATE:512,CLEAN_SPOT:1024,STATE:4096,START:8192,CLEAN_AREA:16384},O1={START_MOWING:1,PAUSE:2,DOCK:4,STOP:8},B4=(L,...V)=>V.every(C=>k(L,C)),R4=L=>{let V=k(L,X.SET_POSITION),C=k(L,X.SET_TILT_POSITION),H=k(L,X.OPEN|X.CLOSE|X.STOP),e=k(L,X.OPEN_TILT|X.CLOSE_TILT|X.STOP_TILT),t=B4(L,X.OPEN,X.CLOSE)&&!k(L,X.STOP)&&!e&&!V&&!C;return{position:V,tilt:C,buttons:t?"toggle":H||e?"buttons":void 0,switchMode:(V||C)&&(H||e)}},F4=L=>{let V=k(L,c1.SET_POSITION),C=k(L,c1.OPEN|c1.CLOSE|c1.STOP),H=B4(L,c1.OPEN,c1.CLOSE)&&!k(L,c1.STOP)&&!V;return{position:V,tilt:!1,buttons:H?"toggle":C?"buttons":void 0,switchMode:V&&C}},I5=L=>L==null||Array.isArray(L)&&L.length>0,$4=(L,V)=>{if(!V)return!1;let C=c(L.entity_id),H=V.options?.[C];return C==="valve"?k(L,c1.SET_POSITION)&&I5(H?.favorite_positions):k(L,X.SET_POSITION)&&I5(H?.favorite_positions)||k(L,X.SET_TILT_POSITION)&&I5(H?.favorite_tilt_positions)},D4=L=>{let V=L.state;if(V==="unavailable"||V==="unknown"||V==="off")return!1;switch(c(L.entity_id)){case"alarm_control_panel":return V!=="disarmed";case"cover":case"valve":return V!=="closed";case"lawn_mower":return!["docked","paused","idle"].includes(V);case"lock":return V!=="locked";case"vacuum":return!["idle","docked","paused"].includes(V);default:return!0}},z5=L=>{if(L.state==="unavailable")return"var(--state-unavailable-color)";let V=c(L.entity_id),C=L.attributes.device_class,H=L.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),e=D4(L)?"active":"inactive";return[...C?[`--state-${V}-${C}-${H}-color`]:[],`--state-${V}-${H}-color`,`--state-${V}-${e}-color`,`--state-${e}-color`].reduceRight((r,M)=>`var(${M}${r?`, ${r}`:""})`,"")},N4=(L,V)=>{let C=V.attributes,H=D4(V)?C.current_position??(c(V.entity_id)==="cover"?C.current_tilt_position:void 0):void 0;return H&&H!==100?L.formatEntityAttributeValue(V,"current_position",Math.round(H)):""},OC=L=>["opening","unlocking","locking"].includes(L.state),I4=L=>L.state!=="unavailable"&&(L.attributes.assumed_state===!0||L.state!=="open"&&!OC(L)),W5=["triggered","arming","pending"],z4=L=>["cleaning","on"].includes(L.state),W4=L=>!["docked","off","idle"].includes(L.state),U4=L=>L.state!=="unavailable"&&L.state!=="returning",G4=L=>L.state!=="unavailable"&&!["docked","idle"].includes(L.state),Q4=L=>L.state!=="unavailable"&&L.state!=="docked",q4=(L,V)=>{let C=L.entities[V]?.device_id;if(!C)return;let H=Object.values(L.entities).filter(M=>M.device_id===C),e=["sensor","binary_sensor"],t=H.map(M=>L.states[M.entity_id]).filter(M=>M?.attributes.device_class==="battery"&&e.includes(c(M.entity_id))).sort((M,o)=>e.indexOf(c(M.entity_id))-e.indexOf(c(o.entity_id)))[0];if(!t||c(t.entity_id)!=="binary_sensor"&&isNaN(Number(t.state)))return;let r=H.map(M=>L.states[M.entity_id]).find(M=>M?.attributes.device_class==="battery_charging");return{battery:t,charging:r}},K4=L=>["cs","de","fi","fr","sk","sv"].includes(L.locale?.language??L.language)?" ":"",Y4=async(L,V)=>{let C=await window.loadCardHelpers?.();if(!C?.showEnterCodeDialog)throw new Error("The code dialog is not available");return C.showEnterCodeDialog(L,V)},U5=async(L,V,C,H,e)=>{let t;if(C.attributes.code_format&&!H?.options?.lock?.default_code){let r=await Y4(L,{codeFormat:"text",codePattern:C.attributes.code_format,title:V.localize(`ui.card.lock.${e}`),submitText:V.localize(`ui.card.lock.${e}`)});if(r==null)throw new Error("Code dialog closed");t=r}await V.callService("lock",e,{entity_id:C.entity_id,code:t})},j4=async(L,V,C,H)=>{let e;if(C.attributes.code_format&&!H?.options?.alarm_control_panel?.default_code){let t=await Y4(L,{codeFormat:C.attributes.code_format,title:V.localize("ui.card.alarm_control_panel.disarm"),submitText:V.localize("ui.card.alarm_control_panel.disarm")});if(t==null)throw new Error("Code dialog closed");e=t}await V.callService("alarm_control_panel","alarm_disarm",{entity_id:C.entity_id,code:e})};var X4=["vacuum",["more-info-vacuum"]],Y2=L=>!!(L&&c(L.entity_id)==="vacuum"&&k(L,Y.CLEAN_AREA)),j2=(L,V,C)=>{let H=!1,e=()=>{H=!0};window.addEventListener("show-child-view",e);let t=R2(L.shadowRoot,"more-info-vacuum","_handleCleanAreas",{stateObj:C,_i18n:{localize:V.localize}});window.removeEventListener("show-child-view",e),(H||!t)&&y(L,"hass-more-info",{entityId:C.entity_id})};var b1=async(L,V)=>{if(V.every(e1))return!0;try{(await window.loadCardHelpers?.())?.importMoreInfoControl?.(L)}catch(H){console.warn("[more-info-popup-card] Could not load",L,H)}return(await Promise.all(V.map(H=>K(H,8e3)))).every(Boolean)},bC=["light",["ha-more-info-control-select-container","ha-control-select-menu"]],X2=L=>[bC,...Array.isArray(L)&&L.some(V=>V?.type==="clean_areas")?[X4]:[]];var yC=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),r2=L=>yC.has(L)?`var(--${L}-color)`:L,wC=["off","unavailable","unknown","idle","standby","closed","locked","disarmed","docked","not_home"],kC=L=>!wC.includes(L.state),J4=(L,V,C)=>{let H={},e=c(L.entity_id),t=L.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),r=L.attributes.device_class,M=(o,A)=>{if(!o)return;let d=r2(o),[l,u]=A?["on","active"]:["off","inactive"];H[`--state-${u}-color`]=d,H[`--state-${e}-${u}-color`]=d,H[`--state-${e}-${l}-color`]=d,kC(L)===A&&(H[`--state-${e}-${t}-color`]=d,r&&(H[`--state-${e}-${r}-${t}-color`]=d))};return M(V,!0),M(C,!1),H};var C9=new Map,TC=L=>new Promise(V=>setTimeout(V,L)),PC=async L=>{if(!await K("ha-icon"))return;let V=document.createElement("ha-icon");V.style.cssText="position:fixed;visibility:hidden;pointer-events:none",V.icon=L,document.body.append(V);try{for(let C=0;C<50;C++){await V.updateComplete;let H=V.shadowRoot?.querySelector("ha-svg-icon");if(H?.path)return H.path;await TC(100)}return}finally{V.remove()}},G5=L=>{let V=C9.get(L);return V||(V=PC(L),C9.set(L,V)),V};var H9="more-info-popup-trigger-control",EC=["automation","script"],Q5=(L,V)=>{let[C,H]=V?["on","active"]:["off","inactive"],e=EC.includes(L)?`var(--state-${H}-color)`:V?"var(--primary-color)":"var(--disabled-color)";return`var(--state-${L}-${C}-color, var(--state-${L}-${H}-color, ${e}))`},d9=["queued","parallel"],BC=L=>L.state==="off"||L.attributes.mode==="restart"||L.state==="on"&&d9.includes(L.attributes.mode)&&L.attributes.current<L.attributes.max,RC=1100,FC=350,$C=1500,V9=L=>new Promise(V=>setTimeout(V,L)),L9,e9,t9,r9,M9,o9,i9,a9,n9,A9,T,q5,K5,Y5,j5,X5,J5,C3,H3,V3,j=class extends(A9=B,n9=[g({attribute:!1})],a9=[g({attribute:!1})],i9=[g({attribute:!1})],o9=[g({attribute:!1})],M9=[g({attribute:!1})],r9=[g({attribute:!1})],t9=[g({attribute:!1})],e9=[Z()],L9=[Z()],A9){constructor(){super(...arguments);s(this,q5,a(T,8,this)),a(T,11,this);s(this,K5,a(T,12,this)),a(T,15,this);s(this,Y5,a(T,16,this)),a(T,19,this);s(this,j5,a(T,20,this)),a(T,23,this);s(this,X5,a(T,24,this,"switch")),a(T,27,this);s(this,J5,a(T,28,this,"vertical")),a(T,31,this);s(this,C3,a(T,32,this,!0)),a(T,35,this);s(this,H3,a(T,36,this,"idle")),a(T,39,this);s(this,V3,a(T,40,this,{})),a(T,43,this);m(this,"_timer")}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._phase="idle"}get _domain(){return c(this.stateObj.entity_id)}get _scriptFields(){let C=B2(this.stateObj.entity_id);return this.hass.services?.script?.[C]}_requiredFilled(){let C=this._scriptFields?.fields??{},H=this._scriptData.data;return Object.entries(C).every(([e,t])=>!t.required||H?.[e]!==void 0)}_call(){let C=this.hass,H=this.stateObj.entity_id;switch(this._domain){case"script":return C.callService("script","turn_on",{entity_id:H,...this._scriptData.data?{variables:this._scriptData.data}:{}});case"automation":return C.callService("automation","trigger",{entity_id:H,skip_condition:!0});default:return C.callService(this._domain==="input_button"?"input_button":"button","press",{entity_id:H})}}async _fire(C){if(C.stopPropagation(),!this._canFire)return;clearTimeout(this._timer),y(window,"haptic","light"),this._phase="firing";let H=Promise.race([this._call(),V9($C)]),e=!0;try{await Promise.all([H,V9(FC)])}catch{e=!1,y(window,"haptic","failure")}this._phase=e?"done":"error",this._timer=setTimeout(()=>{this._phase="idle"},RC)}_keyDown(C){(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._fire(C))}get _unavailable(){return this.stateObj.state==="unavailable"}get _running(){return this._domain==="script"&&this.stateObj.state==="on"}get _canFire(){return this._unavailable||this._phase==="firing"?!1:this._domain!=="script"?!0:BC(this.stateObj)&&this._requiredFilled()}get _label(){if(this.label)return this.label;let C=this.hass;switch(this._domain){case"script":return C.localize("ui.card.script.run");case"automation":return C.localize("ui.card.automation.trigger");default:return C.localize("ui.card.button.press")}}_handleIcon(){let C=this._phase==="done"?p2:this._phase==="error"?R0:void 0;return i`
      <ha-state-icon
        class=${P({hidden:!!C})}
        .hass=${this.hass}
        .stateObj=${this.stateObj}
        .icon=${this.icon}
      ></ha-state-icon>
      ${C?i`<ha-svg-icon class="feedback" .path=${C}></ha-svg-icon>`:n}
    `}get _caption(){return this._running&&this._phase==="idle"?this.hass.localize("ui.card.script.running_single"):this._label}render(){if(!this.hass||!this.stateObj)return n;let C=this._domain,H=this._phase!=="idle"||this._running,e=this.variant==="button";return i`
      <div
        class=${P({pad:!0,push:e,[this.layout]:e,up:H,running:this._running&&this._phase==="idle",error:this._phase==="error",disabled:this._unavailable||!H&&!this._canFire})}
        role="button"
        tabindex=${this._unavailable?-1:0}
        aria-label=${this._label}
        aria-disabled=${!this._canFire}
        style=${D({"--on-color":Q5(C,!0),"--off-color":Q5(C,!1)})}
        @click=${this._fire}
        @keydown=${this._keyDown}
      >
        <div class="track"></div>
        ${e?i`<div class="fill"></div>
                <div class="face">
                  <div class="icon">${this._handleIcon()}</div>
                  <span class="caption">${this._caption}</span>
                </div>`:i`<div class="handle">${this._handleIcon()}</div>`}
      </div>
      ${C==="script"?this._scriptExtras():n}
      ${C==="automation"?this._automationBar():n}
    `}_automationBar(){let C=this.stateObj,H=C.state==="on",e=t=>{t.stopPropagation(),this.hass.callService("automation",H?"turn_off":"turn_on",{entity_id:C.entity_id})};return i`
      <ha-control-button-group class="bar">
        <ha-control-button
          class=${P({active:H})}
          style=${D({"--color":Q5("automation",!0)})}
          .label=${this.hass.localize(H?"ui.card.common.turn_off":"ui.card.common.turn_on")}
          .disabled=${this._unavailable}
          @click=${e}
        >
          <ha-svg-icon .path=${u1}></ha-svg-icon>
          <span class="label">${this.hass.formatEntityState(C)}</span>
        </ha-control-button>
      </ha-control-button-group>
    `}_scriptExtras(){let C=this.hass,H=this.stateObj,e=this._scriptFields,t=e?.fields??{},r=H.attributes.current||0,M=d9.includes(H.attributes.mode)&&r>1,o=d=>{d.stopPropagation(),C.callService("script","turn_off",{entity_id:H.entity_id})},A=d=>{this._scriptData={...this._scriptData,...d.detail.value}};return i`
      ${this.showCancel?i`<ha-control-button-group class="bar">
              <ha-control-button .disabled=${!r} @click=${o}>
                <ha-svg-icon .path=${E1}></ha-svg-icon>
                ${C.localize(M?"ui.card.script.cancel_all":"ui.card.script.cancel")}
              </ha-control-button>
            </ha-control-button-group>`:n}
      ${e?.description?i`<ha-markdown
              breaks
              .content=${e.description}
            ></ha-markdown>`:n}
      ${Object.keys(t).length?i`
              <div class="fields">
                <ha-service-control
                  hide-picker
                  hide-description
                  .hass=${C}
                  .value=${{action:H.entity_id,...this._scriptData}}
                  .narrow=${window.matchMedia("(max-width: 870px)").matches}
                  @value-changed=${A}
                ></ha-service-control>
              </div>
            `:n}
    `}};T=W(A9),q5=new WeakMap,K5=new WeakMap,Y5=new WeakMap,j5=new WeakMap,X5=new WeakMap,J5=new WeakMap,C3=new WeakMap,H3=new WeakMap,V3=new WeakMap,p(T,4,"hass",n9,j,q5),p(T,4,"stateObj",a9,j,K5),p(T,4,"icon",i9,j,Y5),p(T,4,"label",o9,j,j5),p(T,4,"variant",M9,j,X5),p(T,4,"layout",r9,j,J5),p(T,4,"showCancel",t9,j,C3),p(T,4,"_phase",e9,j,H3),p(T,4,"_scriptData",L9,j,V3),I(T,j),m(j,"styles",w`
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      align-self: stretch;
      gap: var(--ha-space-6);
    }
    /* Same box as ha-control-switch in state-control-styles.ts. */
    .pad {
      --pad-padding: 6px;
      --pad-radius: var(--ha-border-radius-6xl, 36px);
      position: relative;
      box-sizing: border-box;
      width: 130px;
      height: 45vh;
      max-height: 320px;
      min-height: 200px;
      padding: var(--pad-padding);
      border-radius: var(--pad-radius);
      display: flex;
      flex-direction: column-reverse;
      cursor: pointer;
      outline: none;
      user-select: none;
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
      --mdc-icon-size: 24px;
    }
    .pad:focus-visible {
      box-shadow: 0 0 0 2px var(--off-color);
    }
    .pad.up:focus-visible {
      box-shadow: 0 0 0 2px var(--on-color);
    }
    .pad.disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .track {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background-color: var(--off-color);
      opacity: 0.2;
      transition:
        background-color 180ms ease-in-out,
        opacity 180ms ease-in-out;
    }
    .pad:not(.disabled):hover .track {
      opacity: 0.4;
    }
    .handle {
      position: relative;
      height: 50%;
      width: 100%;
      border-radius: calc(var(--pad-radius) - var(--pad-padding));
      background-color: var(--off-color);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      transition:
        transform 320ms cubic-bezier(0.2, 0.9, 0.3, 1.15),
        scale 120ms ease-out,
        background-color 180ms ease-in-out;
    }
    /* scale, not transform: pressing must not cancel the trip up. */
    .pad:not(.disabled):active .handle {
      scale: 0.97;
    }
    .handle ha-state-icon {
      transition: opacity 120ms ease-in-out;
    }
    .handle ha-state-icon.hidden {
      opacity: 0;
    }
    .handle .feedback {
      position: absolute;
    }
    .pad.up .track {
      background-color: var(--on-color);
    }
    .pad.up .handle {
      transform: translateY(-100%);
      background-color: var(--on-color);
    }
    /* Push button: one surface, filled from the middle while it acts. */
    .pad.push {
      flex-direction: column;
      overflow: hidden;
      transition: scale 120ms ease-out;
    }
    .pad.push:not(.disabled):active {
      scale: 0.98;
    }
    .pad.push.horizontal {
      width: 100%;
      max-width: 320px;
      height: 130px;
      min-height: 0;
      max-height: none;
    }
    .pad.push.horizontal .face {
      flex-direction: row;
      gap: var(--ha-space-3);
    }
    .pad.push.square,
    .pad.push.circle {
      width: 200px;
      height: 200px;
      min-height: 0;
      max-height: none;
    }
    .pad.push.circle {
      border-radius: 50%;
    }
    .fill {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background-color: var(--on-color);
      opacity: 0;
      transform: scale(0.4);
      transition:
        transform 320ms cubic-bezier(0.2, 0.9, 0.3, 1),
        opacity 200ms ease-in-out,
        background-color 180ms ease-in-out;
    }
    .pad.push.up .fill {
      opacity: 1;
      transform: none;
    }
    .face {
      position: relative;
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--ha-space-2);
      color: var(--primary-text-color);
      transition: color 180ms ease-in-out;
      --mdc-icon-size: 32px;
    }
    .face .icon {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .pad.push.up .face {
      color: white;
    }
    .caption {
      font-size: var(--ha-font-size-m);
      font-weight: var(--ha-font-weight-medium);
      line-height: 1.4;
      text-align: center;
      padding: 0 var(--ha-space-2);
    }
    .pad.push.error .fill {
      background-color: var(--error-color);
    }
    .pad.push.error .face {
      animation: shake-x 400ms ease-in-out;
    }
    .pad.push.running .fill {
      animation: breathe-fill 1.6s ease-in-out infinite;
    }
    .pad.push.running .face ha-state-icon {
      animation: pulse 1.6s ease-in-out infinite;
    }
    @keyframes breathe-fill {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.7;
      }
    }
    @keyframes shake-x {
      0%,
      100% {
        transform: translateX(0);
      }
      25% {
        transform: translateX(-6px);
      }
      75% {
        transform: translateX(6px);
      }
    }
    .pad.error .track,
    .pad.error .handle {
      background-color: var(--error-color);
    }
    .pad.error .handle {
      animation: shake 400ms ease-in-out;
    }
    .pad.running .track {
      animation: breathe 1.6s ease-in-out infinite;
    }
    .pad.running .handle ha-state-icon {
      animation: pulse 1.6s ease-in-out infinite;
    }
    .feedback {
      animation: pop 260ms cubic-bezier(0.2, 0.9, 0.3, 1.4);
    }
    @keyframes breathe {
      0%,
      100% {
        opacity: 0.2;
      }
      50% {
        opacity: 0.45;
      }
    }
    @keyframes pulse {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.4;
      }
    }
    @keyframes pop {
      from {
        transform: scale(0.4);
        opacity: 0;
      }
    }
    @keyframes shake {
      0%,
      100% {
        transform: translateY(-100%) translateX(0);
      }
      25% {
        transform: translateY(-100%) translateX(-6px);
      }
      75% {
        transform: translateY(-100%) translateX(6px);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .handle,
      .track,
      .fill,
      .face {
        transition: none;
      }
      .pad.running .track,
      .pad.running .handle ha-state-icon,
      .pad.push.running .fill,
      .pad.push.running .face ha-state-icon,
      .pad.push.error .face,
      .pad.error .handle,
      .feedback {
        animation: none;
      }
    }
    /* Button bar under the control, as in more-info-vacuum / -lock. */
    .bar {
      width: 100%;
      max-width: 264px;
      --control-button-group-thickness: 48px;
    }
    .bar ha-control-button {
      --control-button-border-radius: var(--ha-border-radius-xl, 18px);
    }
    .bar ha-control-button.active {
      --control-button-icon-color: white;
      --control-button-background-color: var(--color);
      --control-button-focus-color: var(--color);
      --control-button-background-opacity: 1;
    }
    .bar ha-svg-icon {
      margin-inline-end: var(--ha-space-1);
    }
    /* Above the button background, which is opaque when active. */
    .bar .label {
      position: relative;
    }
    ha-markdown {
      align-self: stretch;
      text-align: center;
      padding: 0 var(--ha-space-4);
    }
    .fields {
      align-self: stretch;
      padding: var(--ha-space-4);
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-border-radius-md);
    }
    ha-service-control {
      --service-control-padding: 0;
      --service-control-items-border-top: none;
    }
  `);customElements.get(H9)||customElements.define(H9,j);var DC=([L,V,C])=>(Math.max(L,V,C)+Math.min(L,V,C))/510,NC=([L,V,C])=>(Math.max(L,V,C)-Math.min(L,V,C))/255,IC=L=>{let V=new Map;for(let e=0;e+3<L.length;e+=4){if(L[e+3]<128)continue;let t=[L[e],L[e+1],L[e+2]],r=DC(t);if(r<.12||r>.9)continue;let M=t[0]>>5<<6|t[1]>>5<<3|t[2]>>5,o=V.get(M)??{count:0,r:0,g:0,b:0,s:0};o.count+=1,o.r+=t[0],o.g+=t[1],o.b+=t[2],o.s+=NC(t),V.set(M,o)}let C,H=0;for(let e of V.values()){let t=e.count*(.15+e.s/e.count);t>H&&(H=t,C=[Math.round(e.r/e.count),Math.round(e.g/e.count),Math.round(e.b/e.count)])}return C},l9=(L,V)=>{let[C,H,e]=zC(L),[t,r]=V?[.5,.75]:[.3,.55];return e>=t&&e<=r?L:WC([C,H,Math.min(r,Math.max(t,e))])},zC=([L,V,C])=>{let[H,e,t]=[L/255,V/255,C/255],r=Math.max(H,e,t),M=Math.min(H,e,t),o=(r+M)/2;if(r===M)return[0,0,o];let A=r-M,d=A/(1-Math.abs(2*o-1));return[r===H?((e-t)/A+(e<t?6:0))/6:r===e?((t-H)/A+2)/6:((H-e)/A+4)/6,d,o]},WC=([L,V,C])=>{let H=(1-Math.abs(2*C-1))*V,e=t=>{let r=(t+L*12)%12;return Math.round((C-H/2*Math.max(-1,Math.min(r-3,9-r,1)))*255)};return[e(0),e(8),e(4)]},p9=([L,V,C])=>`rgb(${L}, ${V}, ${C})`,M2=new Map,s9=L=>{let V=M2.get(L);return V||(V=new Promise(C=>{let H=new Image;H.decoding="async",H.onload=()=>{try{let e=document.createElement("canvas");e.width=24,e.height=24;let t=e.getContext("2d",{willReadFrequently:!0});if(!t)return C(void 0);t.drawImage(H,0,0,24,24),C(IC(t.getImageData(0,0,24,24).data))}catch{C(void 0)}},H.onerror=()=>C(void 0),H.src=L}),M2.size>20&&M2.delete(M2.keys().next().value),M2.set(L,V)),V};var H5={step:36,slop:10,holdMs:500,repeatMs:160,ringRatio:.62,flickSpeed:.7,flickSpeedStep:.5,flickMax:5},m9=100,c9=(L,V)=>Math.abs(L)>Math.abs(V)?L>0?"right":"left":V>0?"down":"up",J2=class{constructor(V,C={}){this._emit=V;this._opts={...H5,...C}}_emit;_opts;_start;_anchor;_still;_samples=[];_ring=!1;_moved=!1;_held=!1;_repeating=!1;_last;_holdTimer;_repeatTimer;get active(){return this._start!==void 0}get repeating(){return this._repeating}down(V,C,H,e){if(this.cancel(),this._start={x:V,y:C,t:e},this._anchor={x:V,y:C},this._samples=[{x:V,y:C,t:e}],Math.hypot(V,C)>H*this._opts.ringRatio){this._ring=!0,this._last=c9(V,C),this._emit({type:"step",direction:this._last,source:"ring"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs);return}this._holdTimer=setTimeout(()=>{this._held=!0,this._emit({type:"hold"})},this._opts.holdMs)}move(V,C,H){if(!this._start||this._ring||this._held)return;for(this._samples.push({x:V,y:C,t:H});this._samples.length>2&&H-this._samples[0].t>m9;)this._samples.shift();let{step:e,slop:t}=this._opts;if(!this._moved){if(Math.hypot(V-this._start.x,C-this._start.y)<t)return;this._moved=!0,clearTimeout(this._holdTimer)}let r=this._anchor;for(;;){let M=V-r.x,o=C-r.y;if(Math.max(Math.abs(M),Math.abs(o))<e)break;let A=c9(M,o);A==="left"||A==="right"?r.x+=Math.sign(M)*e:r.y+=Math.sign(o)*e,this._last=A,this._emit({type:"step",direction:A,source:"drag"})}this._last&&(!this._still||Math.hypot(V-this._still.x,C-this._still.y)>t)&&(this._still={x:V,y:C},this._stopRepeat(),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs))}up(V){if(!this._start)return;let{_moved:C,_held:H,_ring:e}=this,t=this._repeating,r=this._last,M=this._samples;if(this.cancel(),e||H)return;if(!C){this._emit({type:"tap"});return}if(t||!r)return;let o=M.find(t1=>V-t1.t<=m9),A=M[M.length-1];if(!o||o===A)return;let d=Math.max(A.t-o.t,1),l=r==="left"||r==="right",u=l?A.x-o.x:A.y-o.y,x=Math.abs(u)/d,{flickSpeed:f,flickSpeedStep:_,flickMax:b}=this._opts;if(x<f)return;let F=Math.min(b,1+Math.floor((x-f)/_)),N=l?u>0?"right":"left":u>0?"down":"up";this._emit({type:"flick",direction:N,count:F})}cancel(){clearTimeout(this._holdTimer),this._stopRepeat(),this._start=void 0,this._anchor=void 0,this._still=void 0,this._samples=[],this._ring=!1,this._moved=!1,this._held=!1,this._last=void 0}_repeat(){this._last&&(this._repeating=!0,this._emit({type:"step",direction:this._last,source:"repeat"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.repeatMs))}_stopRepeat(){clearTimeout(this._repeatTimer),this._repeating=!1}},o2=class{constructor(V,C=()=>{},H=8){this._send=V;this._onError=C;this._max=H}_send;_onError;_max;_queue=[];_busy=!1;get pending(){return this._queue.reduce((V,C)=>V+C.repeats,0)}push(V,{repeats:C=1,hold:H=!1,transient:e=!1}={}){let t=this._max-this.pending;if(t<=0)return;let r=Math.min(C,t),M=this._queue[this._queue.length-1];M&&M.command===V&&!M.hold&&!H&&M.transient===e?M.repeats+=r:this._queue.push({command:V,repeats:r,hold:H,transient:e}),this._next()}dropTransient(){this._queue=this._queue.filter(V=>!V.transient)}clear(){this._queue=[]}async _next(){if(this._busy)return;let V=this._queue.shift();if(V){this._busy=!0;try{await this._send(V)}catch(C){this._queue=[],this._onError(C)}finally{this._busy=!1}this._next()}}},UC={step:18,slop:10,holdMs:500,repeatMs:180},C5=class{constructor(V,C={}){this._emit=V;this._opts={...UC,...C}}_emit;_opts;_half;_startY=0;_anchorY=0;_stillY=0;_swiping=!1;_repeated=!1;_moving=null;_last;_timer;get active(){return this._half!==void 0}down(V,C){this.cancel(),this._half=V,this._startY=C,this._anchorY=C,this._timer=setTimeout(()=>this._repeat(V),this._opts.holdMs)}move(V){if(!this._half)return;let{step:C,slop:H,holdMs:e}=this._opts;if(!this._swiping){if(Math.abs(V-this._startY)<H)return;this._swiping=!0,this._anchorY=V,this._stillY=V,this._stop()}for(;Math.abs(V-this._anchorY)>=C;){let t=V<this._anchorY?"up":"down";this._anchorY+=t==="up"?-C:C,this._last=t,this._setMoving(t),this._emit({type:"step",direction:t,source:"swipe"})}if(this._last&&Math.abs(V-this._stillY)>H/2){this._stillY=V,this._stop();let t=this._last;this._setMoving(t),this._timer=setTimeout(()=>this._repeat(t),e)}}up(){if(!this._half)return;let V=!this._swiping&&!this._repeated?this._half:void 0;this.cancel(),V&&this._emit({type:"step",direction:V,source:"tap"})}cancel(){this._stop(),this._half=void 0,this._swiping=!1,this._repeated=!1,this._last=void 0,this._setMoving(null)}_repeat(V){this._repeated=!0,this._setMoving(V),this._emit({type:"step",direction:V,source:"repeat"}),this._timer=setTimeout(()=>this._repeat(V),this._opts.repeatMs)}_stop(){clearTimeout(this._timer),this._timer=void 0}_setMoving(V){V!==this._moving&&(this._moving=V,this._emit({type:"moving",direction:V}))}};var v9=(L,V,C)=>{let H=Number(L.media_position??0),e=L.media_position_updated_at;return!V||!e?H:H+(C-new Date(e).getTime())/1e3},i2=(L,V)=>{let C=Math.max(0,Math.floor(L)),H=M=>String(M).padStart(2,"0"),e=Math.floor(C/3600),t=Math.floor(C%3600/60),r=C%60;return V?`${H(e)}:${H(t)}:${H(r)}`:`${t}:${H(r)}`};var u9={commands:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"menu",home:"home",play_pause:"play_pause",volume_up:"volume_up",volume_down:"volume_down",power_on:"turn_on",power_off:"turn_off"},holdable:["up","down","left","right","select","back","home"]},x9={apple_tv:u9},L3=(L,V)=>x9[L.entities?.[V]?.platform??""]??u9,e3=(L,V,C)=>{let H=L.entities?.[V];if(H?.device_id)return Object.values(L.entities).find(e=>e.device_id===H.device_id&&e.platform===H.platform&&c(e.entity_id)===C&&L.states[e.entity_id]!==void 0)?.entity_id},Z9=(L,V)=>{let C=L.entities?.[V]?.platform;if(!(!C||!x9[C]))return e3(L,V,"remote")},h9=L=>Object.keys(L.states).filter(V=>{let C=c(V);return C==="remote"?!0:C==="media_player"&&!!Z9(L,V)}).sort(),S9=(L,V)=>e3(L,V,"media_player"),a2=(L,V,C)=>{if(!(!L||C==="none"))return C&&C!=="auto"?c(C)==="media_player"?e3(L,C,"remote"):C:Z9(L,V)};var f9="more-info-popup-remote-control",GC=2,QC=8,g9=10,t3=["off","standby","unavailable","unknown"],qC=.05,KC={selection:6,light:10,medium:20,failure:[20,40,20]},YC={back:p1`<path d="M17 6 9 14l8 8" />`,tv:p1`<rect x="5" y="6" width="18" height="12.5" rx="1.5" /><path d="M11 22h6" />`,play_pause:p1`<path d="M6 9.5v9l7-4.5z" /><path d="M17 9.5v9M21 9.5v9" />`,plus:p1`<path d="M14 8v12M8 14h12" />`,minus:p1`<path d="M8 14h12" />`,mute:p1`<path d="M8 11h3.5L16 7v14l-4.5-4H8z" /><path d="M6 7l16 15" />`,power:p1`<path d="M14 5v8" /><path d="M9 8.2a8 8 0 1 0 10 0" />`},V5=L=>i`<svg class="icon" viewBox="0 0 28 28" aria-hidden="true">
    ${YC[L]}
  </svg>`,jC={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"},L5=L=>{try{L.currentTarget.setPointerCapture(L.pointerId)}catch{}},_9=1.06,XC=1.1,O9,b9,y9,w9,k9,T9,P9,E9,B9,R9,F9,$9,D9,N9,I9,h,r3,M3,o3,i3,a3,n3,A3,d3,l3,p3,s3,m3,c3,v3,z=class extends(I9=B,N9=[g({attribute:!1})],D9=[g({attribute:!1})],$9=[g({attribute:!1})],F9=[g({attribute:!1})],R9=[g({attribute:!1})],B9=[g({attribute:!1})],E9=[g({attribute:!1})],P9=[Z()],T9=[Z()],k9=[Z()],w9=[Z()],y9=[Z()],b9=[Z()],O9=[Z()],I9){constructor(){super(...arguments);s(this,r3,a(h,8,this)),a(h,11,this);s(this,M3,a(h,12,this)),a(h,15,this);s(this,o3,a(h,16,this)),a(h,19,this);s(this,i3,a(h,20,this)),a(h,23,this);s(this,a3,a(h,24,this,!0)),a(h,27,this);s(this,n3,a(h,28,this,!0)),a(h,31,this);s(this,A3,a(h,32,this,"theme")),a(h,35,this);s(this,d3,a(h,36,this)),a(h,39,this);s(this,l3,a(h,40,this)),a(h,43,this);m(this,"_artUrl");m(this,"_ticker");s(this,p3,a(h,44,this)),a(h,47,this);s(this,s3,a(h,48,this)),a(h,51,this);s(this,m3,a(h,52,this,!1)),a(h,55,this);m(this,"_flashTimer");m(this,"_tapTimer");m(this,"_queue",new o2(C=>this._call(C),()=>this._haptic("failure")));m(this,"_audioQueue",new o2(C=>this._callAudio(C),()=>this._haptic("failure")));m(this,"_tracker",new J2(C=>this._padEvent(C)));m(this,"_volume",new C5(C=>this._volumeEvent(C)));s(this,c3,a(h,56,this,null)),a(h,59,this);m(this,"_button");s(this,v3,a(h,60,this)),a(h,63,this)}disconnectedCallback(){super.disconnectedCallback(),this._stopTicker(),this._tracker.cancel(),this._volume.cancel(),this._queue.clear(),this._audioQueue.clear(),this._releaseButton(),clearTimeout(this._flashTimer),clearTimeout(this._tapTimer)}willUpdate(){let C=this._mediaObj,H=this.seekColor==="art"&&C&&!this._off(C)?C.attributes.entity_picture:void 0;H!==this._artUrl&&(this._artUrl=H,this._artRgb=void 0,H&&s9(H).then(e=>{this._artUrl===H&&(this._artRgb=e)}))}updated(){let C=this._mediaObj,H=this.isConnected&&C?.state==="playing"&&this._seekable(C)&&this._seekDrag===void 0;H&&!this._ticker?this._ticker=setInterval(()=>this.requestUpdate(),1e3):H||this._stopTicker()}_stopTicker(){clearInterval(this._ticker),this._ticker=void 0}_off(C){return t3.includes(C.state)}_seekable(C){return((C.attributes.supported_features??0)&GC)!==0&&Number(C.attributes.media_duration)>0&&!this._off(C)}get _remoteObj(){return this.remote?this.hass?.states[this.remote]:void 0}get _audioObj(){return this.audioEntity?this.hass?.states[this.audioEntity]:void 0}get _soundObj(){return this._audioObj??this._mediaObj}get _volumeDisabled(){let C=this._audioObj;return this.audioEntity?!C||C.state==="unavailable":this._disabled}_dropTransient(){this._queue.dropTransient(),this._audioQueue.dropTransient()}async _callAudio({command:C,repeats:H}){for(let e=0;e<H;e+=1)await this.hass.callService("media_player",C,{entity_id:this.audioEntity})}get _mediaObj(){return this.mediaPlayer?this.hass?.states[this.mediaPlayer]:void 0}get _disabled(){let C=this._remoteObj?.state;return!C||C==="unavailable"}_haptic(C){if(!this.haptics)return;y(window,"haptic",C);let H=navigator.userActivation?.hasBeenActive??!0;if(!this.hass?.auth?.external&&H)try{navigator.vibrate?.(KC[C])}catch{}}_call({command:C,repeats:H,hold:e}){return this.hass.callService("remote","send_command",{entity_id:this.remote,command:C,num_repeats:H,delay_secs:H>1?qC:0,...e?{hold_secs:1}:{}})}_press(C,H={}){if(this.audioEntity&&(C==="volume_up"||C==="volume_down")){if(this._volumeDisabled)return;this._audioQueue.push(C,{...H,hold:!1});return}if(this._disabled)return;let e=L3(this.hass,this.remote),t=H.hold&&e.holdable.includes(C);this._queue.push(e.commands[C],{...H,hold:t})}_padEvent(C){switch(C.type){case"step":this._press(C.direction,{transient:C.source==="repeat"}),this._haptic(C.source==="ring"?"light":"selection"),C.source!=="drag"&&this._flashRing(C.direction);return;case"flick":this._press(C.direction,{repeats:C.count}),this._haptic("selection");return;case"tap":this._press("select"),this._haptic("light"),this._tap();return;case"hold":this._press("select",{hold:!0}),this._haptic("medium"),this._tap();return}}_flashRing(C){clearTimeout(this._flashTimer),this._flash=C,this._flashTimer=setTimeout(()=>{this._flash=void 0},180)}_tap(){clearTimeout(this._tapTimer),this._tapped=!0,this._tapTimer=setTimeout(()=>{this._tapped=!1},160)}_padPoint(C){let H=C.currentTarget.getBoundingClientRect();return{x:C.clientX-H.left-H.width/2,y:C.clientY-H.top-H.height/2,radius:H.width/2}}_padDown(C){if(this._disabled||C.pointerType==="mouse"&&C.button!==0)return;C.preventDefault(),L5(C);let{x:H,y:e,radius:t}=this._padPoint(C);this._tracker.down(H,e,t,C.timeStamp),Math.hypot(H,e)<=t*H5.ringRatio&&(this._touch={x:H,y:e})}_padMove(C){if(!this._tracker.active)return;let{x:H,y:e}=this._padPoint(C);this._tracker.move(H,e,C.timeStamp),this._touch&&(this._touch={x:H,y:e})}_padUp(C){this._tracker.active&&(this._tracker.up(C.timeStamp),this._dropTransient(),this._touch=void 0)}_padCancel(){this._tracker.cancel(),this._dropTransient(),this._touch=void 0}_padKey(C){let H=jC[C.key];if(H){C.preventDefault(),this._press(H),this._flashRing(H);return}(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._press("select"),this._tap())}_buttonDown(C,H){if(this._disabled||C.pointerType==="mouse"&&C.button!==0)return;L5(C),this._releaseButton();let e={spec:H,fired:!1};this._button=e,L3(this.hass,this.remote).holdable.includes(H.key)&&(e.timer=setTimeout(()=>{e.fired=!0,this._press(H.key,{hold:!0}),this._haptic("medium")},H5.holdMs))}_buttonUp(){let C=this._button;C&&(this._releaseButton(),C.fired||(this._press(C.spec.key),this._haptic("light")))}_releaseButton(){this._button&&clearTimeout(this._button.timer),this._button=void 0,this._dropTransient()}_buttonClick(C,H){C.detail===0&&this._press(H)}_remoteButton(C,H,e,t=""){return i`
      <button
        class="key ${t}"
        aria-label=${e}
        title=${e}
        .disabled=${this._disabled}
        @pointerdown=${r=>this._buttonDown(r,C)}
        @pointerup=${this._buttonUp}
        @pointercancel=${this._releaseButton}
        @lostpointercapture=${this._releaseButton}
        @click=${r=>this._buttonClick(r,C.key)}
        @contextmenu=${r=>r.preventDefault()}
      >
        ${V5(H)}
      </button>
    `}_volumeEvent(C){if(C.type==="moving"){this._volumeMoving=C.direction;return}this._press(`volume_${C.direction}`,{transient:C.source==="repeat"}),this._haptic(C.source==="tap"?"light":"selection"),this._pulseVolume(C.direction)}_pulseVolume(C){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let H=this.renderRoot.querySelector(".volume");H?.querySelector(`.key.${C} .icon`)?.animate?.([{scale:"1"},{scale:"1.28"},{scale:"1"}],{duration:170,easing:"ease-out"}),this._volumeMoving&&H?.animate?.([{scale:`1 ${_9}`},{scale:`1 ${XC}`},{scale:`1 ${_9}`}],{duration:160,easing:"ease-out"})}_volumeDown(C){if(this._volumeDisabled||C.pointerType==="mouse"&&C.button!==0)return;L5(C);let H=C.currentTarget.getBoundingClientRect(),e=C.clientY-H.top<H.height/2?"up":"down";this._volume.down(e,C.clientY),this._volumePressed=e}_volumeMove(C){this._volume.active&&(this._volume.move(C.clientY),this._volumeMoving&&(this._volumePressed=void 0))}_volumeUp(){this._volume.active&&(this._volume.up(),this._dropTransient(),this._volumePressed=void 0)}_volumeCancel(){this._volume.cancel(),this._dropTransient(),this._volumePressed=void 0}_volumePill(){let C=this.hass,H=this._volumeMoving,e=t=>{let r=C.localize(`ui.card.media_player.volume_${t}`);return i`
        <button
          class=${P({key:!0,[t]:!0,pressed:this._volumePressed===t,dim:H!==null&&H!==t})}
          aria-label=${r}
          title=${r}
          .disabled=${this._volumeDisabled}
          @click=${M=>this._buttonClick(M,`volume_${t}`)}
        >
          ${V5(t==="up"?"plus":"minus")}
        </button>
      `};return i`
      <div
        class=${P({volume:!0,[`moving-${H}`]:H!==null})}
        @pointerdown=${this._volumeDown}
        @pointermove=${this._volumeMove}
        @pointerup=${this._volumeUp}
        @pointercancel=${this._volumeCancel}
        @lostpointercapture=${this._volumeUp}
        @contextmenu=${t=>t.preventDefault()}
      >
        ${e("up")} ${e("down")}
      </div>
    `}_toggleMute(){let C=this._soundObj;C&&(this._haptic("light"),this.hass.callService("media_player","volume_mute",{entity_id:C.entity_id,is_volume_muted:!C.attributes.is_volume_muted}).catch(()=>this._haptic("failure")))}_power(){let C=this._mediaObj;C&&(this._press(t3.includes(C.state)?"power_on":"power_off"),this._haptic("light"))}_nowPlaying(){let C=this._mediaObj;if(!this.showNowPlaying||!C)return n;let H=this.hass,e=C.attributes,t=t3.includes(C.state),r=t?Q(C):e.media_title??H.localize("ui.card.media_player.nothing_playing"),M=t?H.formatEntityState(C):e.media_artist??e.media_series_name??e.app_name??H.formatEntityState(C),o=!t&&e.entity_picture,A=H.localize("ui.card.media_player.power");return i`
      <div class="now-playing">
        <div class="row">
          <div class="art">
            ${o?i`<img src=${o} alt="" />`:i`<ha-state-icon
                    .hass=${H}
                    .stateObj=${C}
                  ></ha-state-icon>`}
          </div>
          <div class="info">
            <div class="title">${r}</div>
            <div class="secondary">${M}</div>
          </div>
          <button
            class="key small"
            aria-label=${A}
            title=${A}
            .disabled=${this._disabled}
            @click=${this._power}
          >
            ${V5("power")}
          </button>
        </div>
        ${this._seek(C)}
      </div>
    `}get _seekColorCss(){let C=this.seekColor||"theme";return C==="theme"?"var(--primary-color)":C==="art"?this._artRgb?p9(l9(this._artRgb,!!this.hass?.themes?.darkMode)):"var(--primary-color)":r2(C)}_seekAt(C,H){let e=C.currentTarget.getBoundingClientRect(),t=(C.clientX-e.left)/e.width;return Math.min(1,Math.max(0,t))*H}_seekTo(C,H){this._haptic("light"),this.hass.callService("media_player","media_seek",{entity_id:C.entity_id,seek_position:Math.round(H)}).catch(()=>this._haptic("failure"))}_seek(C){if(!this._seekable(C))return n;let H=Number(C.attributes.media_duration),e=this._seekDrag??Math.min(H,v9(C.attributes,C.state==="playing",Date.now())),t=H>=3600,r=e/H*100,M=this.hass.localize("ui.card.media_player.track_position"),o=x=>{x.pointerType==="mouse"&&x.button!==0||(L5(x),this._seekDrag=this._seekAt(x,H))},A=x=>{this._seekDrag!==void 0&&(this._seekDrag=this._seekAt(x,H))},d=()=>{if(this._seekDrag===void 0)return;let x=this._seekDrag;this._seekDrag=void 0,this._seekTo(C,x)},l=()=>{this._seekDrag=void 0},u=x=>{let f=x.key==="ArrowRight"||x.key==="ArrowUp"?g9:x.key==="ArrowLeft"||x.key==="ArrowDown"?-g9:void 0;f!==void 0&&(x.preventDefault(),x.stopPropagation(),this._seekTo(C,Math.min(H,Math.max(0,e+f))))};return i`
      <div
        class=${P({seek:!0,dragging:this._seekDrag!==void 0})}
        style=${D({"--seek-color":this._seekColorCss})}
      >
        <div
          class="seek-track"
          role="slider"
          tabindex="0"
          aria-label=${M}
          aria-valuemin="0"
          aria-valuemax=${Math.round(H)}
          aria-valuenow=${Math.round(e)}
          aria-valuetext=${i2(e,t)}
          @pointerdown=${o}
          @pointermove=${A}
          @pointerup=${d}
          @pointercancel=${l}
          @lostpointercapture=${d}
          @keydown=${u}
        >
          <div class="seek-bar"></div>
          <div
            class="seek-fill"
            style=${D({width:`${r}%`})}
          ></div>
          <div class="seek-thumb" style=${D({left:`${r}%`})}>
            <span class="seek-bubble">${i2(e,t)}</span>
          </div>
        </div>
        <div class="seek-times">
          <span>${i2(e,t)}</span>
          <span>${i2(H,t)}</span>
        </div>
      </div>
    `}render(){if(!this.hass||!this.remote)return n;let C=this.hass,H=o=>v(C,o),e=this._soundObj,t=e?((e.attributes.supported_features??0)&QC)!==0:!1,r=!!e?.attributes.is_volume_muted,M=C.localize("ui.card.media_player.volume_mute");return i`
      ${this._nowPlaying()}
      <div
        class=${P({pad:!0,disabled:this._disabled,[`flash-${this._flash}`]:!!this._flash,tapped:this._tapped})}
        role="button"
        tabindex=${this._disabled?-1:0}
        aria-label=${H("remote.clickpad")}
        aria-disabled=${this._disabled}
        @pointerdown=${this._padDown}
        @pointermove=${this._padMove}
        @pointerup=${this._padUp}
        @pointercancel=${this._padCancel}
        @lostpointercapture=${this._padCancel}
        @keydown=${this._padKey}
        @contextmenu=${o=>o.preventDefault()}
      >
        <div class="glow"></div>
        <span class="tick up"></span>
        <span class="tick down"></span>
        <span class="tick left"></span>
        <span class="tick right"></span>
        <div class="center"></div>
        ${this._touch?i`<div
                class="touch"
                style=${D({transform:`translate(${this._touch.x}px, ${this._touch.y}px)`})}
              ></div>`:n}
      </div>
      <div class="keys">
        ${this._remoteButton({key:"back"},"back",C.localize("ui.common.back"),"back")}
        ${this._remoteButton({key:"home"},"tv",H("remote.home"),"home")}
        ${this._remoteButton({key:"play_pause"},"play_pause",C.localize("ui.card.media_player.media_play_pause"),"play")}
        ${this._volumePill()}
        <button
          class=${P({key:!0,mute:!0,hidden:!t,on:r})}
          aria-label=${M}
          aria-pressed=${r}
          title=${M}
          .disabled=${!t||(this.audioEntity?this._volumeDisabled:this._disabled)}
          @click=${this._toggleMute}
        >
          ${V5("mute")}
        </button>
      </div>
    `}};h=W(I9),r3=new WeakMap,M3=new WeakMap,o3=new WeakMap,i3=new WeakMap,a3=new WeakMap,n3=new WeakMap,A3=new WeakMap,d3=new WeakMap,l3=new WeakMap,p3=new WeakMap,s3=new WeakMap,m3=new WeakMap,c3=new WeakMap,v3=new WeakMap,p(h,4,"hass",N9,z,r3),p(h,4,"remote",D9,z,M3),p(h,4,"mediaPlayer",$9,z,o3),p(h,4,"audioEntity",F9,z,i3),p(h,4,"showNowPlaying",R9,z,a3),p(h,4,"haptics",B9,z,n3),p(h,4,"seekColor",E9,z,A3),p(h,4,"_seekDrag",P9,z,d3),p(h,4,"_artRgb",T9,z,l3),p(h,4,"_flash",k9,z,p3),p(h,4,"_touch",w9,z,s3),p(h,4,"_tapped",y9,z,m3),p(h,4,"_volumeMoving",b9,z,c3),p(h,4,"_volumePressed",O9,z,v3),I(h,z),m(z,"styles",w`
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      align-self: stretch;
      gap: var(--remote-gap);
      --remote-gap: var(--ha-space-6, 24px);
      --remote-key-size: 64px;
      --remote-pad-size: 260px;
      --remote-surface: var(--disabled-color);
      --remote-surface-opacity: 0.2;
      -webkit-tap-highlight-color: transparent;
    }
    /*
     * Phones: the whole remote fits in the bottom sheet without scrolling
     * (the clickpad and keys follow the screen height).
     */
    @media (max-height: 900px) {
      :host {
        --remote-gap: var(--ha-space-4, 16px);
        --remote-key-size: clamp(48px, 6.8vh, 64px);
        --remote-pad-size: clamp(180px, 27vh, 260px);
      }
    }
    .icon {
      width: 28px;
      height: 28px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    /* Now playing */
    .now-playing {
      align-self: stretch;
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-1, 4px);
      padding: var(--ha-space-2, 8px);
      border-radius: var(--ha-border-radius-xl, 18px);
      position: relative;
      isolation: isolate;
    }
    .now-playing::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--remote-surface);
      opacity: calc(var(--remote-surface-opacity) * 0.6);
    }
    .now-playing .row {
      display: flex;
      align-items: center;
      gap: var(--ha-space-3, 12px);
    }
    .art {
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: var(--ha-border-radius-md, 8px);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
    }
    .art img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .info {
      flex: 1;
      min-width: 0;
    }
    .title,
    .secondary {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .title {
      font-weight: var(--ha-font-weight-medium, 500);
    }
    .secondary {
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s, 12px);
    }

    /* Seek slider: thin track and round thumb like the native media player. */
    .seek {
      padding: 0 var(--ha-space-1, 4px);
    }
    .seek-track {
      position: relative;
      height: 24px;
      cursor: pointer;
      outline: none;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
    }
    .seek-bar,
    .seek-fill {
      position: absolute;
      left: 0;
      top: 10px;
      height: 4px;
      border-radius: 2px;
    }
    .seek-bar {
      right: 0;
      background: var(--seek-color);
      opacity: 0.24;
    }
    .seek-fill {
      background: var(--seek-color);
    }
    .seek-thumb {
      position: absolute;
      top: 4px;
      width: 16px;
      height: 16px;
      margin-left: -8px;
      border-radius: 50%;
      background: var(--seek-color);
      transition: scale 120ms ease-out;
    }
    .seek-track:focus-visible .seek-thumb {
      box-shadow:
        0 0 0 3px var(--card-background-color, #fff),
        0 0 0 5px var(--seek-color);
    }
    .seek.dragging .seek-thumb {
      scale: 1.25;
    }
    .seek-bubble {
      position: absolute;
      bottom: 22px;
      left: 50%;
      translate: -50% 0;
      padding: 2px 8px;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--seek-color);
      color: var(--text-primary-color, #fff);
      font-size: var(--ha-font-size-s, 12px);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transition: opacity 120ms ease-out;
    }
    .seek.dragging .seek-bubble {
      opacity: 1;
    }
    .seek-times {
      display: flex;
      justify-content: space-between;
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-xs, 11px);
      font-variant-numeric: tabular-nums;
    }

    /* Clickpad */
    .pad {
      position: relative;
      box-sizing: border-box;
      width: min(100%, var(--remote-pad-size));
      aspect-ratio: 1;
      border-radius: 50%;
      cursor: pointer;
      outline: none;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      isolation: isolate;
      overflow: hidden;
    }
    .pad::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -2;
      border-radius: inherit;
      background: var(--remote-surface);
      opacity: var(--remote-surface-opacity);
      transition: opacity 180ms ease-in-out;
    }
    .pad:not(.disabled):hover::before {
      opacity: calc(var(--remote-surface-opacity) * 1.5);
    }
    .pad:focus-visible {
      box-shadow: 0 0 0 2px var(--primary-color);
    }
    .pad.disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .center {
      position: absolute;
      inset: 23%;
      border-radius: 50%;
      background: var(--card-background-color, var(--ha-color-surface-default));
      box-shadow: inset 0 0 0 1px var(--divider-color);
      transition:
        scale 120ms ease-out,
        background-color 120ms ease-out;
    }
    .pad.tapped .center {
      scale: 0.97;
    }
    .tick {
      position: absolute;
      width: 6px;
      height: 6px;
      margin: -3px;
      border-radius: 50%;
      background: var(--secondary-text-color);
      opacity: 0.6;
      transition:
        opacity 120ms ease-out,
        scale 120ms ease-out;
    }
    .tick.up {
      left: 50%;
      top: 11.5%;
    }
    .tick.down {
      left: 50%;
      top: 88.5%;
    }
    .tick.left {
      top: 50%;
      left: 11.5%;
    }
    .tick.right {
      top: 50%;
      left: 88.5%;
    }
    .pad.flash-up .tick.up,
    .pad.flash-down .tick.down,
    .pad.flash-left .tick.left,
    .pad.flash-right .tick.right {
      opacity: 1;
      scale: 1.6;
    }
    /* Ring pressed: light toward the pressed side. */
    .glow {
      position: absolute;
      z-index: -1;
      width: 46%;
      height: 46%;
      left: 27%;
      top: 27%;
      border-radius: 50%;
      background: var(--primary-color);
      opacity: 0;
      filter: blur(18px);
      transition: opacity 180ms ease-out;
      pointer-events: none;
    }
    .pad.flash-up .glow {
      opacity: 0.35;
      transform: translateY(-62%);
    }
    .pad.flash-down .glow {
      opacity: 0.35;
      transform: translateY(62%);
    }
    .pad.flash-left .glow {
      opacity: 0.35;
      transform: translateX(-62%);
    }
    .pad.flash-right .glow {
      opacity: 0.35;
      transform: translateX(62%);
    }
    /* Finger on the center. */
    .touch {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 44px;
      height: 44px;
      margin: -22px;
      border-radius: 50%;
      background: var(--primary-color);
      opacity: 0.25;
      pointer-events: none;
    }

    /* Buttons, laid out like the Siri Remote. */
    .keys {
      display: grid;
      grid-template-columns: var(--remote-key-size) var(--remote-key-size);
      grid-template-rows: repeat(3, var(--remote-key-size));
      gap: var(--ha-space-4, 16px) var(--ha-space-10, 40px);
      justify-content: center;
      color: var(--primary-text-color);
    }
    .key {
      position: relative;
      isolation: isolate;
      width: var(--remote-key-size);
      height: var(--remote-key-size);
      padding: 0;
      border: none;
      border-radius: 50%;
      background: none;
      color: inherit;
      font: inherit;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      outline: none;
      touch-action: manipulation;
      user-select: none;
      -webkit-user-select: none;
      transition: scale 120ms ease-out;
    }
    .key::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--remote-surface);
      opacity: var(--remote-surface-opacity);
      transition: opacity 120ms ease-out;
    }
    .key:not(:disabled):hover::before {
      opacity: calc(var(--remote-surface-opacity) * 1.5);
    }
    .key:not(:disabled):active::before {
      opacity: calc(var(--remote-surface-opacity) * 2.5);
    }
    .key:not(:disabled):active {
      scale: 0.94;
    }
    .key:focus-visible {
      box-shadow: 0 0 0 2px var(--primary-color);
    }
    .key:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .key.hidden {
      visibility: hidden;
    }
    .key.on {
      color: var(--primary-color);
    }
    .key.small {
      flex: none;
      width: 40px;
      height: 40px;
    }
    .key.small .icon {
      width: 22px;
      height: 22px;
    }
    .back {
      grid-area: 1 / 1;
    }
    .home {
      grid-area: 1 / 2;
    }
    .play {
      grid-area: 2 / 1;
    }
    .mute {
      grid-area: 3 / 1;
    }
    /*
     * One pill for both volume keys, each half rounded on its own side. A
     * swipe stretches it toward where the volume goes (elastic).
     */
    .volume {
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      transition: scale 220ms cubic-bezier(0.2, 0.9, 0.3, 1.3);
      grid-area: 2 / 2 / 4 / 3;
      display: flex;
      flex-direction: column;
    }
    .volume .key {
      flex: 1;
      height: auto;
    }
    /* Halves of one pill: shrinking one would open a gap. */
    .volume .key:not(:disabled):active {
      scale: none;
    }
    /* Pressed look follows the gesture: gone as soon as a swipe starts. */
    .volume .key:not(:disabled):active::before {
      opacity: var(--remote-surface-opacity);
    }
    .volume .key.pressed::before {
      opacity: calc(var(--remote-surface-opacity) * 2.5);
    }
    .volume .icon {
      transition: opacity 150ms ease-out;
    }
    .volume .key.dim .icon {
      opacity: 0.35;
    }
    .volume.moving-up {
      transform-origin: bottom;
      scale: 1 1.06;
    }
    .volume.moving-down {
      transform-origin: top;
      scale: 1 1.06;
    }
    @media (prefers-reduced-motion: reduce) {
      .volume,
      .volume.moving-up,
      .volume.moving-down {
        scale: none;
        transition: none;
      }
    }
    .volume .key:first-child {
      border-radius: calc(var(--remote-key-size) / 2)
        calc(var(--remote-key-size) / 2) 0 0;
    }
    .volume .key:last-child {
      border-radius: 0 0 calc(var(--remote-key-size) / 2)
        calc(var(--remote-key-size) / 2);
    }
  `);customElements.get(f9)||customElements.define(f9,z);var u3="more-info-popup-visibility-probe",x3=class extends HTMLElement{setConfig(){}getCardSize(){return 0}};customElements.get(u3)||customElements.define(u3,x3);var JC=8e3,e5=class{constructor(V,C,H){this._onChange=H;this._create(V,C)}_onChange;_card;_visible=!0;_hass;_stopped=!1;get visible(){return this._visible}set hass(V){this._hass=V,this._card&&V&&(this._card.hass=V)}stop(){this._stopped=!0,this._card?.remove(),this._card=void 0}async _create(V,C){try{let H=await window.loadCardHelpers?.();if(!H?.createCardElement||this._stopped)return;let e=H.createCardElement({type:"conditional",conditions:V,card:{type:`custom:${u3}`}});if(!await Promise.race([customElements.whenDefined(e.localName).then(()=>!0),new Promise(r=>setTimeout(()=>r(!1),JC))])||this._stopped||e.localName!=="hui-conditional-card")return;e.addEventListener("card-visibility-changed",r=>{r.stopPropagation(),this._update()}),this._card=e,this._hass&&(e.hass=this._hass),C.appendChild(e),await e.updateComplete,this._update()}catch(H){console.warn("[more-info-popup-card] Visibility not available",H)}}_update(){let V=!this._card?.hidden;V!==this._visible&&(this._visible=V,this._onChange(V))}},z9=(L,V)=>{if(!L||!V)return L;let C=V.map(t=>({key:JSON.stringify(t),condition:t,used:!1})),H=L.map(t=>{let r=JSON.stringify(t),M=C.find(o=>!o.used&&o.key===r);return M?(M.used=!0,M.condition):t});return H.length===V.length&&H.every((t,r)=>t===V[r])?V:H};var h3=L=>V=>(V.attributes[L]??[]).map(String),Z3=L=>V=>{let C=V.attributes[L];return C==null?void 0:String(C)},r1=(L,V,C,H)=>({options:h3(L),value:Z3(V),service:e=>[c(e.entity_id),C],data:e=>({[V]:e}),icon:H}),CH=(L,V,C,H)=>({optionIcons:{true:C,false:H},options:()=>["true","false"],value:e=>e.attributes[L]==null?void 0:String(!!e.attributes[L]),service:e=>[c(e.entity_id),V],data:e=>({[L]:e==="true"}),icon:C}),n2={effect:{...r1("effect_list","effect","turn_on",W0)},preset_mode:r1("preset_modes","preset_mode","set_preset_mode",B1),fan_mode:r1("fan_modes","fan_mode","set_fan_mode",U1),swing_mode:r1("swing_modes","swing_mode","set_swing_mode",l2),swing_horizontal_mode:r1("swing_horizontal_modes","swing_horizontal_mode","set_swing_horizontal_mode",l2),hvac_mode:{options:h3("hvac_modes"),value:L=>L.state,service:()=>["climate","set_hvac_mode"],data:L=>({hvac_mode:L}),icon:v7,formatAsState:!0},fan_speed:{...r1("fan_speed_list","fan_speed","set_fan_speed",U1),attributeIcons:!1},mode:r1("available_modes","mode","set_mode",B1),direction:{options:()=>["forward","reverse"],value:Z3("direction"),service:()=>["fan","set_direction"],data:L=>({direction:L}),icon:s7},oscillating:CH("oscillating","oscillate",l2,F0),operation_mode:r1("operation_list","operation_mode","set_operation_mode",S7),away_mode:{options:()=>["on","off"],value:Z3("away_mode"),service:()=>["water_heater","set_away_mode"],data:L=>({away_mode:L==="on"}),icon:A5,optionIcons:{on:A5,off:B0}},source:{...r1("source_list","source","select_source",e7),attributeIcons:!1},sound_mode:{...r1("sound_mode_list","sound_mode","select_sound_mode",o7),attributeIcons:!1}},t5={options:h3("options"),value:L=>L.state,service:L=>[c(L.entity_id),"select_option"],data:L=>({option:L}),icon:B1,formatAsState:!0},W9={options:()=>["off","on"],value:L=>L.state,service:L=>[c(L.entity_id),"toggle"],data:()=>({}),icon:u1,formatAsState:!0},N1=["select","input_select"],U9=["number","input_number"],G9=["switch","input_boolean","light","fan","siren","automation","script","group","media_player","humidifier","climate","water_heater","remote","valve","cover","lock"];var r5=(L,V)=>["navigate","more-info"].includes((L.tap_action??{action:V?"more-info":"none"}).action),Q9={button:"button.press",input_button:"input_button.press",scene:"scene.turn_on",script:"script.turn_on"},q9=["off","closed","locked","unavailable","unknown","idle","standby","paused","docked"],K9=600,Y9=5e3,j9=(L,V)=>Object.fromEntries(Object.entries(L).filter(([C,H])=>V(Number(C))!==H)),d1=L=>{if(L.type)return L.type;if(L.attribute)return"select";let V=L.entity?c(L.entity):"";return N1.includes(V)?"select":U9.includes(V)?"number":G9.includes(V)?"toggle":"action"},X9=L=>L?.map(V=>typeof V=="string"?{value:V}:{...V,value:String(V.value)}),S3=L=>{let[V,C]=L.split(".",2);return[V,C]};var H6=(L,V)=>{let C={...L};for(let[H,e]of Object.entries(V))C[H]===e&&delete C[H];return C},J9=(L,V)=>({...L.entity?{show_state:_1(L.entity,g1(L.control,V?.states[L.entity]))}:{},show_last_changed:!0,show_cancel:!0,remote:"auto",remote_view:"now_playing",haptics:!0,seek_color:"theme"}),V6={fill:(L,V)=>({...J9(L,V),...L}),strip:(L,V)=>H6(L,J9(L,V))},C6=(L,V,C)=>({...L,controls:(L.controls??[]).map(H=>C(H,{show_arrow:r5(H,!!(H.entity&&V?.states[H.entity]))}))}),f3={fill:(L,V)=>C6(L,V,(C,H)=>({...H,...C})),strip:(L,V)=>C6(L,V,H6)};var w1=()=>{},g3=L=>v(w1(),`controls.${L}`),y1=(L,V,C=!1)=>({select:{mode:"dropdown",custom_value:C,options:L.map(H=>({value:H,label:v(w1(),`${V}.${H}`)||H}))}}),e6={name:"appearance",selector:y1(["plain","card"],"controls.appearance")},HH=L=>g3(L.name)||L.name,VH=L=>({select:{mode:"dropdown",custom_value:!0,options:[...["auto","none"].map(V=>({value:V,label:v(w1(),`controls.remote.${V}`)})),...(L?h9(L):[]).map(V=>({value:V,label:`${Q(L.states[V])} (${V})`}))]}}),LH=["toggle","trigger","push"],L6=[void 0,"media_player","remote","more_info"],eH=["trigger","push","press","script"],tH=(L,V)=>{let C=L.entity,H=C?V?.states[C]:void 0;if(!C||!H)return;let e=g1(L.control,H),t=c(C),r=L.show_state??_1(C,e),M=t==="media_player",o=e==="remote"||e==="media_player"&&!!a2(V,C,L.remote),A=[["show_last_changed",r],["show_cancel",t==="script"&&(e==="trigger"||e==="push")],["state_override",r||eH.includes(e)],["icon",LH.includes(e)],["icon_off",e==="toggle"],["color",!L6.includes(e)],["color_off",!L6.includes(e)],["button_layout",e==="push"],["remote",M&&(e==="media_player"||e==="remote")],["remote_view",e==="media_player"&&o],["audio_entity",o],["haptics",o],["seek_color",o],["show_clean_areas",e==="vacuum_status"]];return new Set(["entity","control","show_state","appearance",...A.filter(([,d])=>d).map(([d])=>d)])},t6=(L,V)=>V?L.flatMap(C=>{if(C.type==="grid"&&C.schema){let H=t6(C.schema,V);return H.length?[{...C,schema:H}]:[]}return V.has(C.name)?[C]:[]}):L,r6=()=>({schema:(L,V={})=>t6(rH(L),tH(V,L)),computeLabel:HH,computeHelper:L=>v(w1(),`controls.${L.name}_helper`)||void 0}),rH=L=>[{name:"entity",required:!0,selector:{entity:{}}},{name:"control",selector:y1(["auto","none",...Object.keys(D1)],"controls.control")},{name:"",type:"grid",schema:[{name:"show_state",selector:{boolean:{}}},{name:"show_last_changed",selector:{boolean:{}}},{name:"show_cancel",selector:{boolean:{}}},{name:"show_clean_areas",selector:{boolean:{}}}]},{name:"state_override",selector:{text:{}}},{name:"",type:"grid",schema:[{name:"icon",selector:{icon:{}}},{name:"icon_off",selector:{icon:{}}},{name:"color",selector:{ui_color:{}}},{name:"color_off",selector:{ui_color:{}}}]},{name:"button_layout",selector:y1(["vertical","horizontal","square","circle"],"controls.button_layout")},{name:"remote",selector:VH(L)},{name:"audio_entity",selector:{entity:{domain:"media_player"}}},{name:"",type:"grid",schema:[{name:"remote_view",selector:y1(["now_playing","remote"],"controls.remote_view")},{name:"haptics",selector:{boolean:{}}}]},{name:"seek_color",selector:y1(["theme","art"],"controls.seek_color",!0)},e6],G=(L,V,C=!1)=>({label:g3(L),description:v(w1(),`controls.${L}_helper`)||void 0,required:C,selector:V}),M6=()=>({type:G("type",y1(["select","toggle","number","action","button","clean_areas"],"controls.type")),entity:G("entity",{entity:{}}),attribute:G("attribute",y1(["state",...Object.keys(n2)],"controls.attribute",!0)),name:G("name",{text:{}}),icon:G("icon",{icon:{}}),color:G("color",{ui_color:{}}),options:G("options",{select:{multiple:!0,custom_value:!0,options:[]}}),value:G("value",{text:{}}),tap_action:G("tap_action",{ui_action:{}}),show_arrow:G("show_arrow",{boolean:{}}),perform_action:G("perform_action",{text:{}}),data_key:G("data_key",{text:{}}),min:G("min",{number:{mode:"box",step:"any"}}),max:G("max",{number:{mode:"box",step:"any"}}),step:G("step",{number:{mode:"box",step:"any"}}),visibility:G("visibility",{object:{}})}),MH={select:["attribute","options","perform_action","data_key"],toggle:["perform_action"],number:["attribute","min","max","step","perform_action","data_key"],action:["value","tap_action","show_arrow"],button:["tap_action","perform_action"],clean_areas:["value"]},oH=L=>{let V=MH[d1(L)].filter(C=>C!=="data_key"||!!L.perform_action);return[...Object.keys(M6()).filter(C=>["type","entity","name","icon","color","visibility"].includes(C)||V.includes(C))]},o6=(L,{visibility:V=!0}={})=>{let C=M6();return oH(L).filter(e=>V||e!=="visibility").map(e=>{let t=C[e];return{name:e,required:t.required,selector:t.selector}})},_3=L=>g3(L)||L,O3=L=>v(w1(),`controls.item_${L}_helper`)||v(w1(),`controls.${L}_helper`)||void 0,i6=()=>[{name:"",type:"grid",schema:[e6,{name:"wrap",selector:{boolean:{}}}]}],a6=L=>{if(L.controls?.some(V=>V.options?.some(C=>typeof C!="string")))throw new Error("Options with names or icons can only be edited in YAML")};var n6="hui-card-visibility-editor",A6,d6,l6,p6,s6,J,b3,y3,w3,k3,M1=class extends(s6=B,p6=[g({attribute:!1})],l6=[Z()],d6=[Z()],A6=[Z()],s6){constructor(){super(...arguments);s(this,b3,a(J,8,this)),a(J,11,this);s(this,y3,a(J,12,this)),a(J,15,this);s(this,w3,a(J,16,this)),a(J,19,this);s(this,k3,a(J,20,this,!!customElements.get(n6))),a(J,23,this);m(this,"_conditions",new Map)}connectedCallback(){super.connectedCallback(),this._nativeVisibility||customElements.whenDefined(n6).then(()=>{this._nativeVisibility=!0})}setConfig(C){a6(C),this._config=C,this._editing!==void 0&&this._editing>=(C.controls?.length??0)&&(this._editing=void 0)}get _filled(){return f3.fill({...this._config,controls:this._config.controls??[]},this.hass)}_save(C){this._config=C,y(this,"config-changed",{config:f3.strip(C,this.hass)})}_setItems(C){this._save({...this._config,controls:C})}_title(C){let H=C.entity?this.hass?.states[C.entity]:void 0;return C.name||(H?Q(H):C.entity)||this._typeLabel(C)}_typeLabel(C){let H=d1(C);return v(this.hass,`controls.type.${H}`)||H}_description(C){let H=[this._typeLabel(C)];return C.attribute&&C.attribute!=="state"&&H.push(v(this.hass,`controls.attribute.${C.attribute}`)||C.attribute),C.visibility?.length&&H.push(v(this.hass,"controls.visibility")),H.join(" \xB7 ")}_moved(C){C.stopPropagation();let{oldIndex:H,newIndex:e}=C.detail,t=[...this._config.controls],[r]=t.splice(H,1);t.splice(e,0,r),this._setItems(t)}_add(){let C=[...this._config.controls??[],{}];this._setItems(C),this._editing=C.length-1}_delete(C){let H=[...this._config.controls];H.splice(C,1),this._setItems(H)}_optionsChanged(C){C.stopPropagation(),this._save({...this._filled,...C.detail.value})}_renderList(){let C=this.hass,H=this._filled;return i`
      <label>${v(C,"controls.controls")}</label>
      <div class="items-container">
        <ha-sortable
          handle-selector=".handle"
          draggable-selector=".item"
          @item-moved=${this._moved}
        >
          <ha-list-base>
            ${H.controls.map((e,t)=>i`
                <ha-list-item-base class="item">
                  <ha-svg-icon
                    class="handle"
                    .path=${Q0}
                    slot="start"
                  ></ha-svg-icon>
                  <div slot="headline" class="label">${this._title(e)}</div>
                  <div slot="supporting-text" class="description">
                    ${this._description(e)}
                  </div>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.edit")}
                    .path=${a7}
                    @click=${()=>{this._editing=t}}
                  ></ha-icon-button>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.delete")}
                    .path=${v2}
                    @click=${()=>this._delete(t)}
                  ></ha-icon-button>
                </ha-list-item-base>
              `)}
          </ha-list-base>
        </ha-sortable>
        <ha-button appearance="filled" @click=${this._add}>
          ${C.localize("ui.common.add")}
        </ha-button>
      </div>
      <ha-form
        .hass=${C}
        .data=${H}
        .schema=${i6()}
        .computeLabel=${e=>_3(e.name)}
        .computeHelper=${e=>O3(e.name)}
        @value-changed=${this._optionsChanged}
      ></ha-form>
    `}_itemChanged(C){C.stopPropagation();let H=this._editing,e=[...this._filled.controls];e[H]=C.detail.value,this._setItems(e)}_visibilityChanged(C){C.stopPropagation();let H=[...this._filled.controls];H[this._editing]=C.detail.value,this._conditions.set(this._editing,C.detail.value.visibility),this._setItems(H)}_visibilityConfig(C,H){let e=z9(H.visibility,this._conditions.get(C));return this._conditions.set(C,e),e===H.visibility?H:{...H,visibility:e}}_renderItem(C){let H=this.hass,e=this._filled.controls[C]??{},t=H.localize("ui.common.back");return i`
      <div class="header">
        <ha-icon-button-prev
          .label=${t}
          @click=${()=>{this._editing=void 0}}
        ></ha-icon-button-prev>
        <span class="title">${this._title(e)}</span>
      </div>
      <ha-form
        .hass=${H}
        .data=${e}
        .schema=${o6(e,{visibility:!this._nativeVisibility})}
        .computeLabel=${r=>_3(r.name)}
        .computeHelper=${r=>O3(r.name)}
        @value-changed=${this._itemChanged}
      ></ha-form>
      ${this._nativeVisibility?i`
              <div class="section">
                <div class="section-title">
                  ${v(H,"controls.visibility")}
                </div>
                <p class="section-helper">
                  ${v(H,"controls.item_visibility_helper")}
                </p>
                <hui-card-visibility-editor
                  .hass=${H}
                  .config=${this._visibilityConfig(C,e)}
                  .entityId=${e.entity}
                  @value-changed=${this._visibilityChanged}
                ></hui-card-visibility-editor>
              </div>
            `:n}
    `}render(){return!this._config||!this.hass?n:this._editing!==void 0?this._renderItem(this._editing):this._renderList()}};J=W(s6),b3=new WeakMap,y3=new WeakMap,w3=new WeakMap,k3=new WeakMap,p(J,4,"hass",p6,M1,b3),p(J,4,"_config",l6,M1,y3),p(J,4,"_editing",d6,M1,w3),p(J,4,"_nativeVisibility",A6,M1,k3),I(J,M1),m(M1,"styles",w`
    label {
      margin-bottom: 8px;
      display: block;
    }
    .items-container {
      margin-bottom: var(--ha-space-6, 24px);
    }
    ha-list-base {
      --ha-list-gap: var(--ha-space-2);
      --ha-list-padding: var(--ha-space-2) 0;
    }
    ha-list-item-base {
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-border-radius-md);
      --ha-row-item-gap: 0;
      --ha-row-item-padding-block: 0;
      --ha-row-item-padding-inline: var(--ha-space-3) var(--ha-space-1);
    }
    ha-list-item-base::part(start),
    ha-list-item-base::part(end) {
      color: var(--ha-color-text-secondary);
    }
    .handle {
      cursor: move;
      padding: 8px;
      margin-inline-start: -8px;
    }
    ha-list-item-base .label,
    ha-list-item-base .description {
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }
    .header {
      display: flex;
      align-items: center;
      gap: var(--ha-space-1, 4px);
      margin-bottom: var(--ha-space-2, 8px);
    }
    .section {
      margin-top: var(--ha-space-6, 24px);
    }
    .section-title {
      font-size: var(--ha-font-size-l, 16px);
      font-weight: var(--ha-font-weight-medium, 500);
    }
    .section-helper {
      margin: var(--ha-space-1, 4px) 0 var(--ha-space-3, 12px);
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s, 12px);
    }
    .header .title {
      font-size: var(--ha-font-size-l, 18px);
      font-weight: var(--ha-font-weight-medium, 500);
    }
  `);var m6=(L,V,C)=>{var e,t,r,M,o,A;class H extends(r=B,t=[g({attribute:!1})],e=[Z()],r){constructor(){super(...arguments);s(this,o,a(M,8,this)),a(M,11,this);s(this,A,a(M,12,this)),a(M,15,this);m(this,"_form",V());m(this,"_schema")}get _currentSchema(){let{schema:u}=this._form;if(typeof u!="function")return u;let x=u(this.hass,this._config),f=JSON.stringify(x);return this._schema?.key!==f&&(this._schema={key:f,value:x}),this._schema.value}setConfig(u){this._form.assertConfig?.(u),this._config=u}render(){return this._config?i`
        <ha-form
          .hass=${this.hass}
          .data=${C.fill(this._config,this.hass)}
          .schema=${this._currentSchema}
          .computeLabel=${this._form.computeLabel}
          .computeHelper=${this._form.computeHelper}
          @value-changed=${this._valueChanged}
        ></ha-form>
      `:n}_valueChanged(u){u.stopPropagation(),y(this,"config-changed",{config:C.strip(u.detail.value,this.hass)})}}M=W(r),o=new WeakMap,A=new WeakMap,p(M,4,"hass",t,H,o),p(M,4,"_config",e,H,A),I(M,H),customElements.get(L)||customElements.define(L,H)};var T3="more-info-state-card-editor",M5="more-info-controls-card-editor";m6(T3,r6,V6);customElements.get(M5)||customElements.define(M5,M1);var o5=w`
  ha-card.plain {
    background: none;
    border: none;
    box-shadow: none;
    border-radius: 0;
    --ha-card-background: transparent;
  }
`,c6=w`
  .chip {
    --mdc-icon-size: 20px;
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
    /* No width rules: the native container sizes its slotted chips. */
    height: var(--control-select-menu-height, 48px);
    padding: var(--control-select-menu-padding, 6px 10px);
    border: none;
    border-radius: var(
      --control-select-menu-border-radius,
      var(--ha-border-radius-lg)
    );
    background: none;
    color: var(--control-select-menu-text-color, var(--primary-text-color));
    font-family: inherit;
    font-size: var(--ha-font-size-m);
    font-weight: var(--ha-font-weight-normal);
    line-height: 1.4;
    letter-spacing: 0.25px;
    text-align: start;
    cursor: pointer;
    overflow: hidden;
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
    z-index: 0;
    transition: box-shadow 180ms ease-in-out;
  }
  .chip::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background-color: var(
      --control-select-menu-background-color,
      var(--disabled-color)
    );
    opacity: var(--control-select-menu-background-opacity, 0.2);
    transition:
      background-color 180ms ease-in-out,
      opacity 180ms ease-in-out;
  }
  button.chip:hover::before {
    background-color: var(--ha-color-on-neutral-quiet);
  }
  .chip:focus-visible,
  .chip:focus-within:has(:focus-visible) {
    outline: none;
    box-shadow: 0 0 0 2px
      var(--control-select-menu-focus-color, var(--secondary-text-color));
  }
  .chip[disabled] {
    cursor: not-allowed;
    color: var(--disabled-color);
  }
  .chip .icon {
    display: flex;
    flex: none;
    --mdc-icon-size: 20px;
  }
  .chip .content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    flex: 1;
    min-width: 0;
    overflow: hidden;
  }
  .chip .content p {
    margin: 0;
    width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .chip .label {
    font-size: var(--ha-font-size-s);
    letter-spacing: 0.4px;
  }
  .chip .value {
    font-size: var(--ha-font-size-m);
  }
`;var k1="more-info-state-card",i5="more-info-popup-fill",iH={temperature:["show-secondary","prevent-interaction-on-scroll"],climate_humidity:["show-current","prevent-interaction-on-scroll"],humidity:["show-secondary","prevent-interaction-on-scroll"],water_heater:["show-current","prevent-interaction-on-scroll"]},aH=16,nH=32,AH=6,dH=L=>Math.round(100/(L.attributes.percentage_step??1))+1,lH=["position","tilt","cover_toggle","cover_buttons","valve_position","valve_toggle","valve_buttons"],pH=5,sH=2,P3=()=>{},mH=["queued","parallel"],cH=L=>L.state==="off"||L.state==="on"&&mH.includes(L.attributes.mode)&&L.attributes.current<L.attributes.max,vH=(L,V)=>{let C=c(V.entity_id),H=V.attributes;if(C==="light"&&V.state==="on"&&H.brightness!=null)return L.formatEntityAttributeValue(V,"brightness");if(C==="fan"&&V.state==="on"&&H.percentage)return L.formatEntityAttributeValue(V,"percentage");if(C==="script"){let e=H.current||0;return e?H.mode==="parallel"&&e>1?L.localize("ui.card.script.running_parallel",{active:e}):L.localize("ui.card.script.running_single"):L.localize("ui.card.script.idle")}if((C==="button"||C==="input_button")&&V.state!=="unavailable")return L.localize("ui.card.button.press");if(C==="cover"||C==="valve"){let e=N4(L,V);return e?`${L.formatEntityState(V)} \xB7 ${e}`:void 0}if(C==="vacuum"&&k(V,Y.STATUS)&&H.status)return L.formatEntityAttributeValue(V,"status")},v6,u6,x6,Z6,h6,S6,f6,g6,_6,O6,b6,O,E3,B3,R3,F3,$3,D3,N3,I3,z3,W3,q=class extends(b6=B,O6=[g({attribute:!1})],_6=[Z()],g6=[Z()],f6=[Z()],S6=[Z()],h6=[Z()],Z6=[Z()],x6=[Z()],u6=[Z()],v6=[Z()],b6){constructor(){super(...arguments);s(this,E3,a(O,8,this)),a(O,11,this);s(this,B3,a(O,12,this)),a(O,15,this);s(this,R3,a(O,16,this,!1)),a(O,19,this);s(this,F3,a(O,20,this,{})),a(O,23,this);s(this,$3,a(O,24,this,"brightness")),a(O,27,this);s(this,D3,a(O,28,this)),a(O,31,this);s(this,N3,a(O,32,this)),a(O,35,this);s(this,I3,a(O,36,this,"normal")),a(O,39,this);s(this,z3,a(O,40,this,"now_playing")),a(O,43,this);m(this,"_openTimeout");m(this,"_controlElement");m(this,"_controlTag");s(this,W3,a(O,44,this,{})),a(O,47,this);m(this,"_loadingKey");m(this,"_entryLoaded")}static getConfigElement(){return document.createElement(T3)}static getStubConfig(C,H){let e=H.find(t=>t.startsWith("light."))??H.find(t=>N5(C.states[t]))??H[0];return{type:`custom:${k1}`,entity:e}}setConfig(C){if(!C?.entity)throw new Error('"entity" is required');if(C.control&&C.control!=="auto"&&C.control!=="none"&&!(C.control in D1))throw new Error(`Unknown control "${C.control}"`);let H=this._config;this._config=C,(H?.icon!==C.icon||H?.icon_off!==C.icon_off)&&this._loadIconPaths(C),P4(H,C)&&(this._ready=!1,this._loadingKey=void 0,this._scriptData={action:C.entity},this._lightControl="brightness",this._positionMode=void 0,this._setOpenState("normal"),this._entry=void 0,this._entryLoaded=void 0,this._remoteView=C.remote_view??"now_playing")}_loadIconPaths(C){let{icon:H,icon_off:e}=C;this._iconPaths={},!(!H&&!e)&&Promise.all([H?G5(H):void 0,e?G5(e):void 0]).then(([t,r])=>{this._config?.icon!==H||this._config?.icon_off!==e||(this._iconPaths={on:t,off:r})})}connectedCallback(){super.connectedCallback(),y(this,i5)}disconnectedCallback(){super.disconnectedCallback(),this._setOpenState("normal")}set popupFill(C){if(this.style.removeProperty("--popup-min-height"),C<=0)return;let H=this.getBoundingClientRect().height;this.style.setProperty("--popup-min-height",`${H+C}px`)}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get _stateObj(){return this._config&&this.hass?.states[this._config.entity]}get _controlName(){return g1(this._config?.control,this._stateObj)}willUpdate(){if(this._ready||!this._config||!this._stateObj)return;let C=q2(this._config,this._stateObj),H=`${this._config.entity}:${JSON.stringify(C)}`;if(H!==this._loadingKey){if(this._loadingKey=H,C.every(([,e])=>e.every(e1))){this._ready=!0;return}Promise.all(C.map(([e,t])=>b1(e,[...t]))).then(()=>{this._loadingKey===H&&(this._ready=!0)})}}get _showState(){return this._config.show_state??_1(this._config.entity,this._controlName)}_control(C){let H=this._controlName;if(!H)return n;if(H==="script")return this._script(C);if(H==="press")return this._press(C);if(H==="trigger"||H==="push")return i`<more-info-popup-trigger-control
        .hass=${this.hass}
        .stateObj=${C}
        .variant=${H==="push"?"button":"switch"}
        .icon=${this._config.icon}
        .label=${this._config.state_override}
        .layout=${this._config.button_layout??"vertical"}
        .showCancel=${this._config.show_cancel!==!1}
      ></more-info-popup-trigger-control>`;if(H==="more_info")return this._moreInfo(C);if(H==="remote")return this._remote(C);let e=c(C.entity_id);if(this._positionComposite(C))return this._positionControls(C);let{tag:t}=D1[H];if(this._controlTag!==t){this._controlTag=t,this._controlElement=document.createElement(t);for(let o of iH[H]??[])this._controlElement.setAttribute(o,"");H==="lock"&&this._controlElement.addEventListener("lock-service-called",()=>this._setOpenState("normal"))}let r=this._controlElement;if(r.stateObj=C,r.hass=this.hass,H==="media_player")return this._mediaPlayer(C,r);let M=e==="fan";return H==="toggle"&&(this._iconPaths.on||this._iconPaths.off)?(r.iconPathOn=this._iconPaths.on??this._iconPaths.off,r.iconPathOff=this._iconPaths.off??this._iconPaths.on):H==="toggle"&&(r.iconPathOn=M?U1:e==="light"?H7:e==="siren"?Z7:void 0,r.iconPathOff=M?K0:e==="light"?C7:e==="siren"?h7:void 0),e==="light"&&(H==="toggle"||H==="brightness")?this._light(C,r):e==="siren"&&H==="toggle"?this._siren(C,r):e==="lock"&&H==="lock"?this._lock(C,r):e==="alarm_control_panel"&&H==="alarm_modes"?W5.includes(C.state)?this._statusIcon(C,"alarm"):r:e==="vacuum"&&H==="vacuum_status"?i`${r}${this._vacuumCommands(C)}`:e==="lawn_mower"&&H==="lawn_mower_status"?i`${r}${this._mowerCommands(C)}`:H==="fan_speed"&&M&&dH(C)>AH&&k(C,nH|aH)?i`${r}${this._fanPowerButton(C)}`:r}_light(C,H){let e=this.hass,t=D5(C),r=w4(C),M=k4(C),o=T4(C);if(!t&&!r&&!M)return H;let A=C.state==="unavailable",d=this._lightControl,l=b=>F=>{F.stopPropagation(),this._lightControl=b},u=(b,F={})=>e.callService("light",b,{entity_id:C.entity_id,...F});(r||M)&&this._loadEntry();let x=this._entry,f=x?.options?.light?.favorite_colors,_=!!(x&&(f==null||f.length>0));return i`
      ${t?n:H}
      ${t&&d==="brightness"?H:r&&d==="color"?i`<light-color-rgb-picker
                .hass=${e}
                .stateObj=${C}
              ></light-color-rgb-picker>`:M&&d==="color_temp"?i`<light-color-temp-picker
                  .hass=${e}
                  .stateObj=${C}
                ></light-color-temp-picker>`:n}
      <ha-icon-button-group>
        ${t?i`<ha-icon-button
                .disabled=${A}
                .label=${e.localize("ui.dialogs.more_info_control.light.toggle")}
                @click=${b=>{b.stopPropagation(),u(C.state==="on"?"turn_off":"turn_on")}}
              >
                <ha-svg-icon .path=${u1}></ha-svg-icon>
              </ha-icon-button>`:n}
        ${r||M?i`<div class="separator"></div>
                <ha-icon-button-toggle
                  .selected=${d==="brightness"}
                  .disabled=${A}
                  .label=${e.formatEntityAttributeName(C,"brightness")}
                  @click=${l("brightness")}
                >
                  <ha-svg-icon .path=${$0}></ha-svg-icon>
                </ha-icon-button-toggle>`:n}
        ${r?i`<ha-icon-button-toggle
                border-only
                .selected=${d==="color"}
                .disabled=${A}
                .label=${e.localize("ui.dialogs.more_info_control.light.color")}
                @click=${l("color")}
              >
                <span class="wheel color"></span>
              </ha-icon-button-toggle>`:n}
        ${M?i`<ha-icon-button-toggle
                border-only
                .selected=${d==="color_temp"}
                .disabled=${A}
                .label=${e.localize("ui.dialogs.more_info_control.light.color_temp")}
                @click=${l("color_temp")}
              >
                <span class="wheel color-temp"></span>
              </ha-icon-button-toggle>`:n}
        ${o?i`<div class="separator"></div>
                <ha-icon-button
                  .disabled=${A}
                  .label=${e.localize("ui.dialogs.more_info_control.light.set_white")}
                  @click=${b=>{b.stopPropagation(),u("turn_on",{white:!0})}}
                >
                  <ha-svg-icon .path=${Y0}></ha-svg-icon>
                </ha-icon-button>`:n}
      </ha-icon-button-group>
      ${_?i`<ha-more-info-light-favorite-colors
              .hass=${e}
              .stateObj=${C}
              .entry=${x}
            ></ha-more-info-light-favorite-colors>`:n}
    `}_positionComposite(C){let H=c(C.entity_id);return(H==="cover"||H==="valve")&&(this._config.control??"auto")==="auto"&&lH.includes(this._controlName)}_positionControls(C){let H=this.hass,e=c(C.entity_id),t=e==="cover"?R4(C):F4(C),r=this._positionMode??(t.position||t.tilt?"position":"button"),M=d=>l=>{l.stopPropagation(),this._positionMode=d},o=e==="cover",A=n;return r==="position"?A=i`
        ${t.position?o?i`<ha-state-control-cover-position
                  .hass=${H}
                  .stateObj=${C}
                ></ha-state-control-cover-position>`:i`<ha-state-control-valve-position
                  .hass=${H}
                  .stateObj=${C}
                ></ha-state-control-valve-position>`:n}
        ${t.tilt?i`<ha-state-control-cover-tilt-position
                .hass=${H}
                .stateObj=${C}
              ></ha-state-control-cover-tilt-position>`:n}
      `:t.buttons==="toggle"?A=o?i`<ha-state-control-cover-toggle
            .hass=${H}
            .stateObj=${C}
          ></ha-state-control-cover-toggle>`:i`<ha-state-control-valve-toggle
            .hass=${H}
            .stateObj=${C}
          ></ha-state-control-valve-toggle>`:t.buttons==="buttons"&&(A=o?i`<ha-state-control-cover-buttons
            .hass=${H}
            .stateObj=${C}
          ></ha-state-control-cover-buttons>`:i`<ha-state-control-valve-buttons
            .hass=${H}
            .stateObj=${C}
          ></ha-state-control-valve-buttons>`),i`
      <div class="main-control">${A}</div>
      ${t.switchMode?i`<ha-icon-button-group>
              <ha-icon-button-toggle
                .label=${H.localize(`ui.dialogs.more_info_control.${e}.switch_mode.position`)}
                .selected=${r==="position"}
                .path=${r7}
                @click=${M("position")}
              ></ha-icon-button-toggle>
              <ha-icon-button-toggle
                .label=${H.localize(`ui.dialogs.more_info_control.${e}.switch_mode.button`)}
                .selected=${r==="button"}
                .path=${m7}
                @click=${M("button")}
              ></ha-icon-button-toggle>
            </ha-icon-button-group>`:n}
    `}_favoritePositions(C){return this._loadEntry(),$4(C,this._entry)?c(C.entity_id)==="cover"?i`<ha-more-info-cover-favorite-positions
          .hass=${this.hass}
          .stateObj=${C}
          .entry=${this._entry}
          .editMode=${!1}
        ></ha-more-info-cover-favorite-positions>`:i`<ha-more-info-valve-favorite-positions
          .hass=${this.hass}
          .stateObj=${C}
          .entry=${this._entry}
          .editMode=${!1}
        ></ha-more-info-valve-favorite-positions>`:n}_statusIcon(C,H){return i`
      <div
        class="status ${H}"
        style=${D({"--state-color":z5(C)})}
      >
        <div class="icon">
          <ha-state-icon
            .hass=${this.hass}
            .stateObj=${C}
          ></ha-state-icon>
        </div>
      </div>
    `}_setOpenState(C,H){clearTimeout(this._openTimeout),this._openState=C,H&&(this._openTimeout=setTimeout(()=>{this._openState="normal"},H*1e3))}_lock(C,H){let e=this.hass;this._loadEntry();let t=r=>{if(r.stopPropagation(),this._openState!=="confirm"){this._setOpenState("confirm",pH);return}U5(this,e,C,this._entry,"open").catch(P3),this._setOpenState("done",sH)};return i`
      ${C.state==="jammed"?this._statusIcon(C,"lock"):H}
      ${k(C,E4)?i`<div class="buttons">
              ${this._openState==="done"?i`<p class="open-done">
                      <ha-svg-icon .path=${p2}></ha-svg-icon>
                      ${e.localize("ui.card.lock.open_door_done")}
                    </p>`:i`<ha-control-button
                      .disabled=${!I4(C)}
                      class="open-button ${this._openState}"
                      style=${D({"--state-color":z5(C)})}
                      @click=${t}
                    >
                      ${this._openState==="confirm"?e.localize("ui.card.lock.open_door_confirm"):e.localize("ui.card.lock.open_door")}
                    </ha-control-button>`}
            </div>`:n}
    `}_siren(C,H){let e=k(C,K2.TONES)&&C.attributes.available_tones||k(C,K2.VOLUME_SET|K2.DURATION);return i`
      ${H}
      ${e?i`<ha-button appearance="plain" size="s" @click=${r=>{r.stopPropagation(),R2(this.shadowRoot,"more-info-siren","_showAdvancedControlsDialog",{stateObj:C})}}>
              ${this.hass.localize("ui.components.siren.more_controls")}
            </ha-button>`:n}
    `}_commandButton(C,H,e,t){return i`<ha-control-button
      .label=${C}
      .disabled=${e}
      @click=${r=>{r.stopPropagation(),t()}}
    >
      <ha-svg-icon .path=${H}></ha-svg-icon>
    </ha-control-button>`}_commands(C){return C.length?i`<div class="buttons">
          <ha-control-button-group class="commands">
            ${C}
          </ha-control-button-group>
        </div>`:n}_vacuumCommands(C){let H=this.hass,e=C.state==="unavailable",t=u=>k(C,u),r=u=>()=>H.callService("vacuum",u,{entity_id:C.entity_id}),M=u=>H.localize(`ui.dialogs.more_info_control.vacuum.${u}`),o=z4(C),A=!t(Y.STATE)&&!t(Y.START),d=o&&t(Y.PAUSE),l=[];return(t(Y.START)||t(Y.PAUSE))&&l.push(this._commandButton(M(A?"start_pause":d?"pause":"start"),A?d7:d?p5:x2,e,A&&t(Y.PAUSE)?r("start_pause"):r(o?"pause":"start"))),t(Y.STOP)&&l.push(this._commandButton(M("stop"),E1,e||!W4(C),r("stop"))),t(Y.RETURN_HOME)&&l.push(this._commandButton(M("return_home"),l5,e||!U4(C),r("return_to_base"))),t(Y.LOCATE)&&l.push(this._commandButton(M("locate"),t7,e,r("locate"))),t(Y.CLEAN_SPOT)&&l.push(this._commandButton(M("clean_spot"),c7,e,r("clean_spot"))),this._commands(l)}_mowerCommands(C){let H=this.hass,e=C.state==="unavailable",t=d=>k(C,d),r=d=>()=>H.callService("lawn_mower",d,{entity_id:C.entity_id}),M=d=>H.localize(`ui.dialogs.more_info_control.lawn_mower.${d}`),o=C.state==="mowing"&&t(O1.PAUSE),A=[];return(t(O1.START_MOWING)||t(O1.PAUSE))&&A.push(this._commandButton(M(o?"pause":"start_mowing"),o?p5:x2,e||!o&&(!t(O1.START_MOWING)||C.state==="mowing"),r(o?"pause":"start_mowing"))),t(O1.STOP)&&A.push(this._commandButton(M("stop"),E1,e||!G4(C),r("stop"))),t(O1.DOCK)&&A.push(this._commandButton(M("dock"),l5,e||!Q4(C),r("dock"))),this._commands(A)}_cleanAreas(C){let H=this.hass,e=t=>{t.stopPropagation(),j2(this,H,C)};return i`
      <ha-more-info-control-select-container>
        <button
          class="clean-areas-button"
          ?disabled=${C.state==="unavailable"}
          @click=${e}
        >
          <div class="icon">
            <ha-svg-icon .path=${Z2}></ha-svg-icon>
          </div>
          <div class="content">
            <p class="label">
              ${H.localize("ui.dialogs.more_info_control.vacuum.cleaning")}
            </p>
            <p class="value">
              ${H.localize("ui.dialogs.more_info_control.vacuum.by_area")}
            </p>
          </div>
          <div class="icon"><ha-icon-next></ha-icon-next></div>
        </button>
      </ha-more-info-control-select-container>
    `}_afterControls(C){let H=this._controlName;if(!H)return n;let e=this.hass,t=c(C.entity_id);if(this._positionComposite(C))return this._favoritePositions(C);if(t==="lock"&&H==="lock"&&C.state==="jammed"){let r=M=>o=>{o.stopPropagation(),U5(this,e,C,this._entry,M).catch(P3)};return i`
        <ha-control-button-group class="jammed">
          <ha-control-button @click=${r("unlock")}>
            ${e.localize("ui.card.lock.unlock")}
          </ha-control-button>
          <ha-control-button @click=${r("lock")}>
            ${e.localize("ui.card.lock.lock")}
          </ha-control-button>
        </ha-control-button-group>
      `}return t==="alarm_control_panel"&&H==="alarm_modes"&&W5.includes(C.state)?(this._loadEntry(),i`
        <ha-control-button class="disarm" @click=${M=>{M.stopPropagation(),j4(this,e,C,this._entry).catch(P3)}}>
          ${e.localize("ui.card.alarm_control_panel.disarm")}
        </ha-control-button>
      `):t==="vacuum"&&H==="vacuum_status"&&this._config?.show_clean_areas!==!1&&Y2(C)?this._cleanAreas(C):n}_battery(C){let H=c(C.entity_id);if(H!=="vacuum"&&H!=="lawn_mower")return n;let e=this.hass,t=q4(e,C.entity_id);if(!t)return n;let{battery:r,charging:M}=t;return i`
      <span class="battery" slot="after-time">
        ${c(r.entity_id)==="binary_sensor"?n:i`<span
                >${Number(r.state).toFixed()}${K4(e)}%</span
              >`}
        <ha-battery-icon
          .hass=${e}
          .batteryStateObj=${r}
          .batteryChargingStateObj=${M}
        ></ha-battery-icon>
      </span>
    `}_moreInfo(C){this._loadEntry();let H=b4(C);return i`
      ${H?i`<state-card-content
              in-dialog
              .hass=${this.hass}
              .stateObj=${C}
            ></state-card-content>`:n}
      <more-info-content
        ?full-height=${!H}
        .hass=${this.hass}
        .stateObj=${C}
        .entry=${this._entry}
        .editMode=${!1}
      ></more-info-content>
    `}_loadEntry(){let C=this._config.entity;this._entryLoaded!==C&&(this._entryLoaded=C,this.hass.callWS({type:"config/entity_registry/get",entity_id:C}).then(H=>{this._entryLoaded===C&&(this._entry=H)},()=>{this._entryLoaded===C&&(this._entry=null)}))}_remoteEntities(C){let H=this.hass,e=C.entity_id;if(c(e)==="remote")return{remote:e,mediaPlayer:S9(H,e)};let t=this._config.remote;return{remote:a2(H,e,t==="none"?"auto":t),mediaPlayer:e}}_remoteControl(C,H){return i`<more-info-popup-remote-control
      .hass=${this.hass}
      .remote=${C}
      .mediaPlayer=${H}
      .haptics=${this._config.haptics!==!1}
      .audioEntity=${this._config.audio_entity}
      .seekColor=${this._config.seek_color??"theme"}
    ></more-info-popup-remote-control>`}_remote(C){let{remote:H,mediaPlayer:e}=this._remoteEntities(C);return!H||!this.hass.states[H]?i`<ha-alert alert-type="info">
        ${v(this.hass,"remote.not_found")}
      </ha-alert>`:this._remoteControl(H,e)}_mediaPlayer(C,H){let e=this.hass,t=a2(e,C.entity_id,this._config.remote);if(!t||!e.states[t])return H;let r=this._remoteView,M=o=>{o!==r&&(this._config.haptics!==!1&&y(window,"haptic","selection"),this._remoteView=o)};return i`
      <div class="remote-views" role="tablist">
        ${["now_playing","remote"].map(o=>i`
            <button
              role="tab"
              class=${P({selected:o===r})}
              aria-selected=${o===r}
              @click=${()=>M(o)}
            >
              <ha-svg-icon
                .path=${o==="remote"?p7:A7}
              ></ha-svg-icon>
              ${v(e,`remote.view.${o}`)}
            </button>
          `)}
      </div>
      ${r==="remote"?this._remoteControl(t,C.entity_id):H}
    `}_fanPowerButton(C){let H=()=>this.hass.callService("fan",C.state==="on"?"turn_off":"turn_on",{entity_id:C.entity_id});return i`
      <div class="buttons">
        <ha-outlined-icon-button
          .disabled=${C.state==="unavailable"}
          @click=${H}
        >
          <ha-svg-icon .path=${u1}></ha-svg-icon>
        </ha-outlined-icon-button>
      </div>
    `}_script(C){let H=this.hass,e=B2(C.entity_id),t=H.services?.script?.[e],r=t?.fields??{},M=Object.keys(r).length>0,o=C.attributes.current||0,A=C.attributes.mode,d=A==="queued",l=A==="parallel",u=d&&o>1,x=this._scriptData.data,f=Object.entries(r).every(([R,z1])=>!z1.required||x?.[R]!==void 0),b=!Object.values(r).some(R=>R.required)||f&&cH(C)||A==="restart",F=R=>{R.stopPropagation(),H.callService("script",e,this._scriptData.data)},N=R=>{R.stopPropagation(),H.callService("script","turn_off",{entity_id:C.entity_id})},t1=R=>{this._scriptData={...this._scriptData,...R.detail.value}};return i`
      <div class="script">
        ${t?.description?i`<ha-markdown
                breaks
                .content=${t.description}
              ></ha-markdown>`:n}
        <div class="queue ${u?"has-queue":""}">
          ${u?H.localize("ui.card.script.running_queued",{queued:o-1}):""}
        </div>
        ${M?i`
                <div class="fields">
                  <div class="title">
                    ${H.localize("ui.card.script.run_script")}
                  </div>
                  <ha-service-control
                    hide-picker
                    hide-description
                    .hass=${H}
                    .value=${this._scriptData}
                    .narrow=${window.matchMedia("(max-width: 870px)").matches}
                    @value-changed=${t1}
                  ></ha-service-control>
                </div>
              `:n}
        <ha-control-button-group>
          <ha-control-button
            class="cancel-button"
            .disabled=${!o}
            @click=${N}
          >
            <ha-svg-icon .path=${E1}></ha-svg-icon>
            ${(d||l)&&o>1?H.localize("ui.card.script.cancel_all"):H.localize("ui.card.script.cancel")}
          </ha-control-button>
          <ha-control-button
            class="run-button"
            .disabled=${C.state==="unavailable"||!b}
            @click=${F}
          >
            <ha-svg-icon .path=${x2}></ha-svg-icon>
            ${this._config.state_override||H.localize("ui.card.script.run")}
          </ha-control-button>
        </ha-control-button-group>
      </div>
    `}_press(C){let H=c(C.entity_id),e=t=>{t.stopPropagation(),this.hass.callService(H==="input_button"?H:"button","press",{entity_id:C.entity_id})};return i`
      <ha-control-button-group class="press">
        <ha-control-button
          .disabled=${C.state==="unavailable"}
          @click=${e}
        >
          <ha-svg-icon .path=${X0}></ha-svg-icon>
          ${this._config.state_override||this.hass.localize("ui.card.button.press")}
        </ha-control-button>
      </ha-control-button-group>
    `}_header(C){let H=this._config;if(!this._showState)return n;let e=H.state_override||vH(this.hass,C);return H.show_last_changed===!1?i`<p class="state">
        ${e??this.hass.formatEntityState(C)}
      </p>`:i`
      <ha-more-info-state-header
        .hass=${this.hass}
        .stateObj=${C}
        .stateOverride=${e}
        .changedOverride=${["script","automation"].includes(c(C.entity_id))?C.attributes.last_triggered||0:void 0}
      >
        ${this._battery(C)}
      </ha-more-info-state-header>
    `}render(){if(!this._config||!this.hass)return n;let C=this._stateObj,H=this._config.appearance??"plain";return C?i`
      <ha-card
        class=${H}
        .label=${Q(C)}
        style=${D(J4(C,this._config.color,this._config.color_off))}
      >
        ${this._ready?i`
                ${this._header(C)}
                <div
                  class="controls ${this._controlName==="more_info"?"more-info":""}"
                >
                  ${this._control(C)}
                </div>
                ${this._afterControls(C)}
              `:n}
      </ha-card>
    `:i`<ha-card class=${H}>
        <ha-alert alert-type="warning">
          ${this.hass.localize("ui.panel.lovelace.warning.entity_not_found",{entity:this._config.entity})}
        </ha-alert>
      </ha-card>`}};O=W(b6),E3=new WeakMap,B3=new WeakMap,R3=new WeakMap,F3=new WeakMap,$3=new WeakMap,D3=new WeakMap,N3=new WeakMap,I3=new WeakMap,z3=new WeakMap,W3=new WeakMap,p(O,4,"hass",O6,q,E3),p(O,4,"_config",_6,q,B3),p(O,4,"_ready",g6,q,R3),p(O,4,"_scriptData",f6,q,F3),p(O,4,"_lightControl",S6,q,$3),p(O,4,"_entry",h6,q,D3),p(O,4,"_positionMode",Z6,q,N3),p(O,4,"_openState",x6,q,I3),p(O,4,"_remoteView",u6,q,z3),p(O,4,"_iconPaths",v6,q,W3),I(O,q),m(q,"styles",[o5,w`
      :host {
        display: flex;
        flex-direction: column;
        min-height: var(--popup-min-height, auto);
      }
      ha-card {
        display: flex;
        flex-direction: column;
        flex: 1;
      }
      /* Spacing between the main control and the next block in more-info. */
      ha-card.plain {
        padding-bottom: var(--ha-space-4);
      }
      ha-card.card {
        padding: var(--ha-space-6) var(--ha-space-4);
      }
      /* more-info-control-style.ts */
      .controls {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        flex: 1;
      }
      /* The native content lays itself out (more-info-content). */
      .controls.more-info {
        align-items: stretch;
        justify-content: flex-start;
      }
      more-info-content {
        position: relative;
        display: flex;
        flex-direction: column;
      }
      more-info-content[full-height] {
        flex: 1;
      }
      /* ha-more-info-info.ts */
      .controls.more-info > state-card-content {
        display: block;
        margin-bottom: var(--ha-space-4);
      }
      .controls > *:not(:last-child) {
        margin-bottom: var(--ha-space-6);
      }
      .controls:not(:last-child) {
        margin-bottom: var(--ha-space-6);
      }
      /* more-info-cover.ts / more-info-valve.ts */
      .main-control {
        display: flex;
        flex-direction: row;
        align-items: center;
      }
      .main-control > * {
        margin: 0 var(--ha-space-2);
      }
      /* more-info-lock.ts */
      .open-button,
      ha-control-button-group.jammed ha-control-button {
        font-size: var(--ha-font-size-m);
        height: 60px;
        --control-button-border-radius: var(--ha-border-radius-3xl);
      }
      .open-button {
        width: 130px;
        --control-button-background-color: var(--state-color);
      }
      .open-button.confirm {
        --control-button-background-color: var(--warning-color);
      }
      .open-done {
        line-height: 60px;
        display: flex;
        align-items: center;
        flex-direction: row;
        gap: var(--ha-space-2);
        font-weight: var(--ha-font-weight-medium);
        color: var(--success-color);
        margin: 0;
      }
      ha-control-button-group.jammed {
        --control-button-group-thickness: 60px;
        width: 100%;
        max-width: 400px;
        margin: 0 auto;
      }
      /* Jammed lock / triggered alarm (more-info-lock, -alarm_control_panel) */
      @keyframes pulse {
        0% {
          opacity: 1;
        }
        50% {
          opacity: 0;
        }
        100% {
          opacity: 1;
        }
      }
      .status {
        display: flex;
        align-items: center;
        flex-direction: column;
      }
      .status.lock {
        justify-content: center;
        height: 45vh;
        max-height: 320px;
        min-height: 200px;
      }
      .status .icon {
        position: relative;
        --mdc-icon-size: 80px;
        animation: pulse 1s infinite;
        color: var(--state-color);
        border-radius: var(--ha-border-radius-circle);
        width: 144px;
        height: 144px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .status .icon::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        border-radius: var(--ha-border-radius-circle);
        background-color: var(--state-color);
        transition: background-color 180ms ease-in-out;
        opacity: 0.2;
      }
      ha-control-button.disarm {
        height: 60px;
        min-width: 130px;
        max-width: 200px;
        margin: 0 auto;
        --control-button-border-radius: var(--ha-border-radius-3xl);
      }
      /* more-info-vacuum.ts / more-info-lawn_mower.ts */
      .battery {
        display: inline-flex;
        align-items: center;
        gap: var(--ha-space-1);
        font-size: var(--ha-font-size-m);
        color: var(--secondary-text-color);
        --mdc-icon-size: 18px;
      }
      .battery span {
        height: var(--mdc-icon-size);
        line-height: var(--mdc-icon-size);
      }
      ha-control-button-group.commands {
        --control-button-group-thickness: 48px;
        justify-content: center;
      }
      ha-control-button-group.commands ha-control-button {
        flex: 0 0 auto;
        width: var(--control-button-group-thickness);
        --control-button-border-radius: var(--ha-border-radius-lg);
      }
      .commands ha-control-button ha-svg-icon {
        z-index: auto;
        margin-right: 0;
      }
      .clean-areas-button {
        --mdc-icon-size: 20px;
        position: relative;
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        width: auto;
        max-width: 100%;
        height: 48px;
        padding: 6px 10px;
        border: none;
        border-radius: var(--ha-border-radius-lg);
        background: none;
        color: var(--primary-text-color);
        font-family: inherit;
        font-size: var(--ha-font-size-m);
        font-weight: var(--ha-font-weight-normal);
        line-height: 1.4;
        letter-spacing: 0.25px;
        text-align: left;
        cursor: pointer;
        overflow: hidden;
        box-sizing: border-box;
        -webkit-tap-highlight-color: transparent;
        z-index: 0;
        transition: box-shadow 180ms ease-in-out;
      }
      .clean-areas-button::before {
        content: "";
        position: absolute;
        inset: 0;
        background-color: var(--disabled-color);
        opacity: 0.2;
        transition:
          background-color 180ms ease-in-out,
          opacity 180ms ease-in-out;
      }
      .clean-areas-button:hover::before {
        background-color: var(--ha-color-on-neutral-quiet);
      }
      .clean-areas-button:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px var(--secondary-text-color);
      }
      .clean-areas-button[disabled] {
        cursor: not-allowed;
        color: var(--disabled-color);
      }
      .clean-areas-button .icon {
        display: flex;
        --mdc-icon-size: 20px;
      }
      .clean-areas-button .content {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        flex: 1;
        min-width: 0;
        overflow: hidden;
      }
      .clean-areas-button .content p {
        margin: 0;
        width: 100%;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .clean-areas-button .label {
        font-size: var(--ha-font-size-s);
        letter-spacing: 0.4px;
      }
      .clean-areas-button .value {
        font-size: var(--ha-font-size-m);
      }
      /* ha-more-info-state-header .state */
      /* more-info-control-style.ts .buttons (fan power button) */
      .buttons {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: var(--ha-space-3);
      }
      .buttons > * {
        margin: var(--ha-space-2);
      }
      /* more-info-light.ts */
      .wheel {
        width: 28px;
        height: 28px;
        flex: none;
        border-radius: var(--ha-border-radius-circle);
      }
      .wheel.color {
        background-image: url("/static/images/color_wheel.png");
        background-size: cover;
      }
      .wheel.color-temp {
        background: linear-gradient(
          0,
          rgb(166, 209, 255) 0%,
          white 50%,
          rgb(255, 160, 0) 100%
        );
      }
      *[disabled] .wheel {
        filter: grayscale(1) opacity(0.5);
      }
      /* The media player draws its own full-width layout. */
      more-info-media_player {
        align-self: stretch;
      }
      /* Now playing / Remote switch of a media player with a remote. */
      .controls > .remote-views {
        align-self: stretch;
        display: flex;
        gap: 2px;
        padding: 3px;
        margin-bottom: var(--ha-space-4);
        border-radius: var(--ha-border-radius-pill, 9999px);
        position: relative;
        isolation: isolate;
      }
      .remote-views::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        background: var(--disabled-color);
        opacity: 0.2;
      }
      .remote-views button {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--ha-space-2);
        height: 36px;
        padding: 0 var(--ha-space-3);
        border: none;
        border-radius: inherit;
        background: none;
        color: var(--secondary-text-color);
        font: inherit;
        font-size: var(--ha-font-size-m, 14px);
        font-weight: var(--ha-font-weight-medium, 500);
        cursor: pointer;
        outline: none;
        --mdc-icon-size: 18px;
        transition:
          background-color 180ms ease-in-out,
          color 180ms ease-in-out;
      }
      .remote-views button.selected {
        background: var(
          --card-background-color,
          var(--ha-color-surface-default)
        );
        color: var(--primary-text-color);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
      }
      .remote-views button:focus-visible {
        box-shadow: 0 0 0 2px var(--primary-color);
      }
      /* more-info-script.ts */
      .script {
        align-self: stretch;
        display: flex;
        flex-direction: column;
      }
      .script .queue {
        visibility: hidden;
        color: var(--secondary-text-color);
        text-align: center;
        margin-bottom: var(--ha-space-4);
        height: 21px;
      }
      .script .queue.has-queue {
        visibility: visible;
      }
      .script .fields {
        padding: var(--ha-space-4);
        border: 1px solid var(--divider-color);
        border-radius: var(--ha-border-radius-md);
        margin-bottom: var(--ha-space-4);
      }
      .script .fields .title {
        font-weight: var(--ha-font-weight-bold);
      }
      ha-control-button ha-svg-icon {
        z-index: -1;
        margin-right: var(--ha-space-1);
      }
      ha-control-button-group.press {
        align-self: stretch;
      }
      ha-service-control {
        --service-control-padding: 0;
        --service-control-items-border-top: none;
      }
      .script ha-markdown {
        text-align: center;
        padding: 0 var(--ha-space-4);
      }
      p.state {
        text-align: center;
        margin: 0 0 var(--ha-space-5);
        font-weight: var(--ha-font-weight-normal);
        font-size: 36px;
        line-height: var(--ha-line-height-condensed);
      }
    `]);customElements.get(k1)||customElements.define(k1,q);var y6=L=>L.uix??L.card_mod,U3=async(L,V,C,H,e)=>{let t=customElements.get("uix-node");if(t?.applyToElement)try{await t.applyToElement(L,V,C,H,!1,e)}catch(r){console.warn("[more-info-popup-card] UIX styling failed",r)}};var w6="var(--ha-bottom-sheet-border-radius, var(--ha-dialog-border-radius, var(--ha-border-radius-2xl)))",uH=`
  wa-drawer::part(body) {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-bottom-left-radius: ${w6};
    border-bottom-right-radius: ${w6};
  }
  .handle-wrapper {
    display: none;
  }
`,k6=new WeakSet,T6=async L=>{if(k6.has(L))return!0;await L.updateComplete;let V=L.shadowRoot?.querySelector("wa-drawer");if(!V)return!1;V.placement="top";let C=new CSSStyleSheet;C.replaceSync(uH);let H=L.shadowRoot;return H.adoptedStyleSheets=[...H.adoptedStyleSheets,C],k6.add(L),!0},P6=L=>L.stopPropagation(),E6=(L,V,C)=>{if(L.stopPropagation(),V.hasAttribute("prevent-scrim-close"))return;let H=L.touches[0].clientY,e=L.timeStamp,t=0,r=o=>{t=Math.min(0,o.touches[0].clientY-H),t<0&&o.preventDefault(),V.style.setProperty("--dialog-transform",`translateY(${t}px)`)},M=o=>{document.removeEventListener("touchmove",r),document.removeEventListener("touchend",M),document.removeEventListener("touchcancel",M);let A=V.shadowRoot?.querySelector("wa-drawer")?.shadowRoot?.querySelector('[part="body"]')?.offsetHeight??0,d=t/Math.max(1,o.timeStamp-e);if(t<0&&(d<-.5||-t>A*.25)){C(),setTimeout(()=>V.style.removeProperty("--dialog-transform"),300);return}V.style.setProperty("--dialog-transition","transform 300ms ease-out"),V.style.removeProperty("--dialog-transform"),setTimeout(()=>V.style.removeProperty("--dialog-transition"),300)};document.addEventListener("touchmove",r,{passive:!1}),document.addEventListener("touchend",M),document.addEventListener("touchcancel",M)};var xH=24,ZH=4,B6=["pointerdown","keydown","wheel","touchstart"],hH=L=>{let V=document;V.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches?V.startViewTransition(L):L()},R6,F6,$6,D6,N6,I6,z6,W6,U6,G6,Q6,q6,K6,S,G3,Q3,q3,K3,Y3,j3,X3,J3,C0,H0,V0,L0,U=class extends(K6=B,q6=[g({attribute:!1})],Q6=[g({type:Boolean,reflect:!0,attribute:"fixed-top"})],G6=[Z()],U6=[Z()],W6=[Z()],z6=[Z()],I6=[Z()],N6=[Z()],D6=[Z()],$6=[Z()],F6=[Z()],R6=[Z()],K6){constructor(){super(...arguments);s(this,G3,a(S,8,this)),a(S,11,this);s(this,Q3,a(S,12,this,!0)),a(S,15,this);s(this,q3,a(S,16,this)),a(S,19,this);s(this,K3,a(S,20,this,!1)),a(S,23,this);s(this,Y3,a(S,24,this,[])),a(S,27,this);s(this,j3,a(S,28,this,{})),a(S,31,this);s(this,X3,a(S,32,this,!1)),a(S,35,this);s(this,J3,a(S,36,this,!0)),a(S,39,this);s(this,C0,a(S,40,this,!1)),a(S,43,this);s(this,H0,a(S,44,this,!1)),a(S,47,this);s(this,V0,a(S,48,this,!1)),a(S,51,this);m(this,"_zones");m(this,"_sections",new Map);m(this,"_keepAlive",new Map);m(this,"_childViews",new WeakMap);m(this,"_childHeaders",new WeakMap);m(this,"_autoCloseTimer");m(this,"_resizeObserver");m(this,"_fillCards",new Set);m(this,"_enableEscape",()=>{this._escapeEnabled=!0});m(this,"_disableEscape",()=>{this._escapeEnabled=!1});m(this,"_closeFromEvent",C=>{C.stopPropagation(),this.closeDialog()});m(this,"_goBackFromEvent",()=>this._goBack());m(this,"_observedContent");s(this,L0,a(S,52,this,!1)),a(S,55,this);m(this,"_topSheet");m(this,"_topSwipe",C=>{let H=this.renderRoot.querySelector("ha-bottom-sheet");H&&E6(C,H,()=>this.closeDialog())});m(this,"_uixKey");m(this,"_uixSurface");m(this,"_goBack",()=>{let C=this._frame;if(C){if(C.children.length){this._replaceTop({...C,children:C.children.slice(0,-1)}),this._detailsYaml=!1;return}this._stack.length>1&&(this._detailsYaml=!1,this._stack=this._stack.slice(0,-1))}});m(this,"_enlarge",()=>{hH(()=>{this._fill=!this._fill})});m(this,"_breadcrumbClick",C=>{C.stopPropagation(),this._setView("related")});m(this,"_armAutoClose",()=>{this._clearAutoClose(!1);let C=this._config?.auto_close??0;if(!(C<=0)){for(let H of B6)this.addEventListener(H,this._armAutoClose,{passive:!0});this._autoCloseTimer=setTimeout(()=>this.closeDialog(),C*1e3)}});m(this,"_registerFillCard",C=>{C.stopPropagation(),this._fillCards.add(C.composedPath()[0]),this._updateFill()});m(this,"_updateScrollState",()=>{let C=this._observedContent;C&&(this._contentScrolled=C.scrollTop>xH,this._contentScrollable=C.scrollHeight-C.scrollTop-C.clientHeight>ZH)})}get _config(){return this._params?.config}get _frame(){return this._stack[this._stack.length-1]}showDialog(C){let{config:H,view:e}=C;this._params=C,this._stack=[{entityId:H.entity,view:"root",children:[]}],e&&H.entity&&this._canShowView(e)&&(this._stack=[...this._stack,{entityId:H.entity,view:e,children:[]}]),this._fill=!1,this._detailsYaml=!1,this._escapeEnabled=!0,this._syncZones(H),this._open=!0,H.entity&&this._loadEntry(H.entity),$5({popupId:H.popup_id,close:()=>this.closeDialog()}),this._armAutoClose()}closeDialog(){return this._open=!1,!0}_dialogClosed(C){if(C.target!==C.currentTarget)return;let H=this._config;H&&!H.keep_alive&&(this._zones=void 0,this._sections=new Map),this._params=void 0,this._stack=[],this._entries={},this._fill=!1,this._detailsYaml=!1,this._contentScrolled=!1,this._contentScrollable=!1,this._clearAutoClose(),this._uixKey=void 0,this._uixSurface=void 0,window.removeEventListener("dialog-closed",this._enableEscape),window.removeEventListener("show-dialog",this._disableEscape),$5(void 0),y(this,"dialog-closed",{dialog:this.localName})}_dialogOpened(C){C.target===C.currentTarget&&(window.addEventListener("dialog-closed",this._enableEscape),window.addEventListener("show-dialog",this._disableEscape))}connectedCallback(){super.connectedCallback(),this.addEventListener("close-dialog",this._closeFromEvent),this.addEventListener("close-child-view",this._goBackFromEvent),this.addEventListener(i5,this._registerFillCard)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("close-dialog",this._closeFromEvent),this.removeEventListener("close-child-view",this._goBackFromEvent),this.removeEventListener(i5,this._registerFillCard),this._resizeObserver?.disconnect(),this._clearAutoClose()}willUpdate(C){C.has("hass")&&this._zones&&(this._zones.hass=this.hass)}updated(C){super.updated(C);let H=this.renderRoot.querySelector(".body.zones .zone-main")??this.renderRoot.querySelector(".content");H&&H!==this._observedContent&&(this._observedContent=H,this._resizeObserver??=new ResizeObserver(()=>{this._updateFill(),this._updateScrollState()}),this._resizeObserver.disconnect(),this._resizeObserver.observe(H),H.firstElementChild&&this._resizeObserver.observe(H.firstElementChild),this._updateFill(),this._updateScrollState()),this._applyUix(),this._prepareTopSheet()}async _prepareTopSheet(){if(this._config?.mode!=="top_sheet")return;let C=this.renderRoot.querySelector("ha-bottom-sheet");!C||C===this._topSheet||(this._topSheet=C,this._topSheetReady=!1,C.querySelectorAll(":scope > *").forEach(H=>{H.addEventListener("touchstart",P6)}),this._topSheetReady=await T6(C))}_applyUix(){let C=this._config,H=this.renderRoot.querySelector("ha-adaptive-dialog, ha-dialog, ha-bottom-sheet");if(!C||!H)return;let e=y6(C),t=`${H.localName}:${C.popup_id}:${JSON.stringify(e??null)}`;if(t===this._uixKey&&H===this._uixSurface)return;this._uixKey=t,this._uixSurface=H;let r={config:C,params:{popup_id:C.popup_id}};U3(H,"more-info",void 0,r,"type-more-info-popup"),U3(H,"more-info-popup",e,r,"type-more-info-popup")}_syncZones(C){let H=`${C.popup_id}:${C.entity??""}`,e=C.keep_alive?this._keepAlive.get(H):void 0;e||(e=new $1,C.keep_alive&&this._keepAlive.set(H,e)),this._zones=e,this._sections=e.update(C,this.hass)}async _loadEntry(C){if(C in this._entries)return;let H;try{H=await this.hass.callWS({type:"config/entity_registry/get",entity_id:C})}catch{H=null}this._entries={...this._entries,[C]:H}}_canShowView(C){return e1(o4[C])}_pushFrame(C){if(C.view!=="root"&&!this._canShowView(C.view)){y(this,"hass-more-info",{entityId:C.entityId??null,view:C.view});return}C.entityId&&this._loadEntry(C.entityId),this._detailsYaml=!1,this._stack=[...this._stack,C]}_setView(C){let H=this._frame;H&&this._pushFrame({entityId:H.entityId,view:C,children:[]})}_replaceTop(C){this._stack=[...this._stack.slice(0,-1),C]}_showChildView(C){C.stopPropagation();let H=this._frame;if(!H)return;let e=C.detail;e.viewImport?.(),e.viewHeaderImport?.(),this._replaceTop({...H,children:[...H.children,e]})}_handleMoreInfo(C){if(this._config?.nested_more_info==="dialog")return;C.stopPropagation();let{entityId:H}=C.detail;if(!H)return;let e=C.detail.view??C.detail.tab??"info",t=this._frame;if(t&&t.entityId===H&&t.view!=="root"){t.view!==e&&this._setView(e);return}this._pushFrame({entityId:H,view:e==="details"?e:"info",children:[]})}_entryUpdated(C){let H=C.detail;H?.entity_id&&(this._entries={...this._entries,[H.entity_id]:H})}_handleMenu(C){let e=this._frame?.entityId;if(!e)return;let t=C.detail?.item?.value;switch(t){case"info":case"related":case"details":case"add_to":this._setView(t);break;case"device":{let r=w5(this.hass,e);r&&R5(this,`/config/devices/device/${r}`);break}case"edit":{let r=this.hass.states[e],M=r&&L4(r,this._entries[e]?.unique_id);M&&R5(this,M);break}default:break}}_clearAutoClose(C=!0){if(clearTimeout(this._autoCloseTimer),this._autoCloseTimer=void 0,C)for(let H of B6)this.removeEventListener(H,this._armAutoClose)}_updateFill(){for(let r of this._fillCards)r.isConnected||this._fillCards.delete(r);let[C,...H]=this._fillCards;for(let r of H)r.popupFill=0;if(!C)return;if(this._config?.layout==="zones"){C.popupFill=0;return}C.popupFill=0;let e=this._observedContent,t=e?.firstElementChild;!e||!t||this._frame?.view!=="root"||(C.popupFill=Math.floor(e.clientHeight-t.offsetHeight))}render(){let C=this._config,H=this._frame;if(!C||!H||!this.hass)return n;let e=!C.dismissable||H.view==="settings"||!this._escapeEnabled,t=D(q7(C)),r=this._renderContent(H);if(C.mode==="bottom_sheet"||C.mode==="top_sheet"){let d=C.mode==="top_sheet";return B5(C.mode,i`
          <ha-bottom-sheet
            class=${P({top:d})}
            style=${t}
            .open=${this._open&&(!d||this._topSheetReady)}
            .preventScrimClose=${e}
            flexcontent
            @opened=${this._dialogOpened}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            <ha-dialog-header
              slot="header"
              @touchstart=${d?this._topSwipe:n}
            >
              ${this._renderNavigation(H,"navigationIcon")}
              ${this._renderTitle(C,H,"title")}
              ${this._renderActions(C,H,"actionItems")}
            </ha-dialog-header>
            ${r}
            ${d?i`<div
                    slot="footer"
                    class="top-sheet-handle"
                    aria-hidden="true"
                    @touchstart=${this._topSwipe}
                  ></div>`:n}
          </ha-bottom-sheet>
        `)}let M=C.mode==="dialog"?"ha-dialog":"ha-adaptive-dialog",o=this._fill?"full":b5(C),A=i`
      ${this._renderNavigation(H,"headerNavigationIcon")}
      ${this._renderTitle(C,H,"headerTitle")}
      ${this._renderActions(C,H,"headerActionItems")} ${r}
    `;return M==="ha-dialog"?i`
          <ha-dialog
            style=${t}
            .open=${this._open}
            .width=${o}
            .preventScrimClose=${e}
            flexcontent
            @opened=${this._dialogOpened}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            ${A}
          </ha-dialog>
        `:i`
          <ha-adaptive-dialog
            style=${t}
            .open=${this._open}
            .width=${o}
            .preventScrimClose=${e}
            flexcontent
            @opened=${this._dialogOpened}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            ${A}
          </ha-adaptive-dialog>
        `}_isDefaultView(C){return(C.view==="root"||C.view==="info")&&!C.children.length}_renderNavigation(C,H){return this._stack.length===1&&!C.children.length?i`
          <ha-icon-button
            slot=${H}
            .label=${this.hass.localize("ui.common.close")}
            .path=${s2}
            @click=${this.closeDialog}
          ></ha-icon-button>
        `:i`
          <ha-icon-button-prev
            slot=${H}
            .label=${this.hass.localize("ui.dialogs.more_info_control.back_to_info")}
            @click=${this._goBack}
          ></ha-icon-button-prev>
        `}_renderTitle(C,H,e){let t=U2(this.hass,C,H);return G2(this.hass,t,e,C.mode==="bottom_sheet"||C.mode==="top_sheet"?void 0:this._enlarge,this._breadcrumbClick)}_renderActions(C,H,e){let t=H.entityId,r=H.view==="root";if(!t)return n;if(!this._isDefaultView(H)){if(H.view==="details"&&!H.children.length)return i`
          <ha-icon-button
            slot=${e}
            .label=${this.hass.localize("ui.dialogs.more_info_control.toggle_yaml_mode")}
            .path=${m2}
            @click=${()=>{this._detailsYaml=!this._detailsYaml}}
          ></ha-icon-button>
        `;let f=H.children[H.children.length-1];if(f?.viewHeaderTag){let _=this._childElement(f,f.viewHeaderTag,"header");return _.slot=e,Object.assign(_,{hass:this.hass,params:f.viewParams}),_}return n}if(r&&!C.show_header_actions)return n;let M=this.hass,o=V2(M),A=C4(M,t,!r)?i`
          <ha-icon-button
            slot=${e}
            .label=${M.localize("ui.dialogs.more_info_control.history")}
            .path=${D0}
            @click=${()=>this._setView("history")}
          ></ha-icon-button>
        `:n;if(!o)return i`
        ${A}
        ${y5(M)?i`
                <ha-icon-button
                  slot=${e}
                  .label=${M.localize("ui.dialogs.more_info_control.add_to.item")}
                  .path=${s5}
                  @click=${()=>this._setView("add_to")}
                ></ha-icon-button>
              `:n}
      `;let d=M.states[t],l=w5(M,t),u=H4(M,l),x=c(t);return i`
      ${A}
      <ha-icon-button
        slot=${e}
        .label=${M.localize("ui.dialogs.more_info_control.settings")}
        .path=${c2}
        @click=${()=>this._setView("settings")}
      ></ha-icon-button>
      <ha-dropdown
        slot=${e}
        placement="bottom-end"
        @closed=${f=>f.stopPropagation()}
        @opened=${f=>f.stopPropagation()}
        @wa-select=${this._handleMenu}
      >
        <ha-icon-button
          slot="trigger"
          .label=${M.localize("ui.common.menu")}
          .path=${G0}
        ></ha-icon-button>
        ${r?i`
                <ha-dropdown-item value="info">
                  <ha-svg-icon
                    slot="icon"
                    .path=${B1}
                  ></ha-svg-icon>
                  ${v(M,"dialog.entity_controls")}
                </ha-dropdown-item>
                <wa-divider></wa-divider>
              `:n}
        ${y5(M)?i`
                <ha-dropdown-item value="add_to">
                  <ha-svg-icon
                    slot="icon"
                    .path=${s5}
                  ></ha-svg-icon>
                  ${M.localize("ui.dialogs.more_info_control.add_to.item")}
                </ha-dropdown-item>
                <wa-divider></wa-divider>
              `:n}
        ${l?i`
                <ha-dropdown-item value="device">
                  <ha-svg-icon
                    slot="icon"
                    .path=${u==="service"?u7:U0}
                  ></ha-svg-icon>
                  ${M.localize(`ui.dialogs.more_info_control.${u}_info`)||M.localize("ui.dialogs.more_info_control.device_or_service_info",{type:M.localize(`ui.dialogs.more_info_control.device_type.${u}`)})}
                </ha-dropdown-item>
              `:n}
        ${V4(d)?i`
                <ha-dropdown-item value="edit">
                  <ha-svg-icon
                    slot="icon"
                    .path=${n7}
                  ></ha-svg-icon>
                  ${M.localize(`ui.dialogs.more_info_control.edit_domain.${x}`)||M.localize("ui.dialogs.more_info_control.edit")}
                </ha-dropdown-item>
              `:n}
        <ha-dropdown-item value="related">
          <ha-svg-icon slot="icon" .path=${V7}></ha-svg-icon>
          ${M.localize("ui.dialogs.more_info_control.related")}
        </ha-dropdown-item>
        <ha-dropdown-item value="details">
          <ha-svg-icon slot="icon" .path=${J0}></ha-svg-icon>
          ${M.localize("ui.dialogs.more_info_control.details")}
        </ha-dropdown-item>
      </ha-dropdown>
    `}_childElement(C,H,e){let t=e==="view"?this._childViews:this._childHeaders,r=t.get(C);return r||(r=document.createElement(H),t.set(C,r)),r}_renderContent(C){let H=`${this._stack.length}:${C.entityId??""}:${C.view}`,e=C.view==="root"&&!C.children.length&&this._config?.layout==="zones";return i`
      <div
        class=${P({"content-wrapper":!0,"settings-view":C.view==="settings"})}
      >
        ${B5(H,i`
            <div
              class="content ha-scrollbar"
              tabindex="-1"
              @scroll=${this._updateScrollState}
              @hass-more-info=${this._handleMoreInfo}
              @entity-entry-updated=${this._entryUpdated}
            >
              ${this._renderFrame(C)}
            </div>
          `)}
        <div
          class=${P({"fade-top":!0,visible:this._contentScrolled&&!e})}
        ></div>
        <div
          class=${P({"fade-bottom":!0,visible:this._contentScrollable&&!e})}
        ></div>
      </div>
    `}_renderChild(C){let H=C.children[C.children.length-1];if(!H)return n;let e=this._childElement(H,H.viewTag,"view");return Object.assign(e,{hass:this.hass,entry:C.entityId?this._entries[C.entityId]:void 0,params:H.viewParams}),i`<div class="child-view">${e}</div>`}_renderFrame(C){let H=this.hass,e=C.entityId,t=e?this._entries[e]:void 0;if(C.view==="root")return i`
        ${N2(this._config,this._sections,{hidden:C.children.length>0,onScroll:this._updateScrollState,fadeTop:this._contentScrolled,fadeBottom:this._contentScrollable})}
        ${this._renderChild(C)}
      `;if(!e)return n;if(C.view==="settings")return i`
        <div ?hidden=${C.children.length>0}>
          <ha-more-info-settings
            .hass=${H}
            .entityId=${e}
            .entry=${t}
          ></ha-more-info-settings>
        </div>
        ${this._renderChild(C)}
      `;if(C.children.length)return this._renderChild(C);switch(C.view){case"info":return i`
          <ha-more-info-info
            .hass=${H}
            .entityId=${e}
            .entry=${t}
            .editMode=${!1}
          ></ha-more-info-info>
        `;case"history":return i`
          <ha-more-info-history-and-logbook
            .hass=${H}
            .entityId=${e}
          ></ha-more-info-history-and-logbook>
        `;case"related":return i`
          <ha-more-info-related
            .hass=${H}
            .entry=${t}
            .params=${{entityId:e}}
          ></ha-more-info-related>
        `;case"add_to":return i`
          <ha-more-info-add-to
            .entityId=${e}
            @add-to-action-selected=${this._goBack}
          ></ha-more-info-add-to>
        `;case"details":return i`
          <ha-more-info-details
            .hass=${H}
            .entry=${t}
            .params=${{entityId:e}}
            .yamlMode=${this._detailsYaml}
          ></ha-more-info-details>
        `;default:return n}}};S=W(K6),G3=new WeakMap,Q3=new WeakMap,q3=new WeakMap,K3=new WeakMap,Y3=new WeakMap,j3=new WeakMap,X3=new WeakMap,J3=new WeakMap,C0=new WeakMap,H0=new WeakMap,V0=new WeakMap,L0=new WeakMap,p(S,4,"hass",q6,U,G3),p(S,4,"fixedTop",Q6,U,Q3),p(S,4,"_params",G6,U,q3),p(S,4,"_open",U6,U,K3),p(S,4,"_stack",W6,U,Y3),p(S,4,"_entries",z6,U,j3),p(S,4,"_fill",I6,U,X3),p(S,4,"_escapeEnabled",N6,U,J3),p(S,4,"_detailsYaml",D6,U,C0),p(S,4,"_contentScrolled",$6,U,H0),p(S,4,"_contentScrollable",F6,U,V0),p(S,4,"_topSheetReady",R6,U,L0),I(S,U),m(U,"styles",[c4,v4,u4,x4,z2,W2,I2,w`
      [hidden] {
        display: none !important;
      }
      /* vertical_align: the body fills the free space of a taller popup. */
      .content:has(> .body:is(.align-center, .align-bottom):not([hidden])) {
        display: flex;
        flex-direction: column;
      }
      .body.align-center,
      .body.align-bottom {
        flex: 1 0 auto;
      }
      .body.align-center {
        justify-content: center;
      }
      .body.align-bottom {
        justify-content: flex-end;
      }
      /* layout: zones. The main zone takes the free height; the header and
         footer stay pinned while it scrolls between them. */
      .content:has(> .body.zones:not([hidden])) {
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .body.zones {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
      }
      /* top-sheet.ts: the safe area moves to the top edge. */
      ha-bottom-sheet.top {
        --ha-bottom-sheet-padding: var(--safe-area-inset-top)
          var(--safe-area-inset-right) 0 var(--safe-area-inset-left);
        --ha-bottom-sheet-content-padding: 0;
      }
      /* The drag handle of ha-bottom-sheet, at the bottom edge. */
      .top-sheet-handle {
        display: flex;
        justify-content: center;
        padding: var(--ha-space-2) 0 var(--ha-space-3);
        cursor: grab;
        touch-action: none;
      }
      .top-sheet-handle::after {
        content: "";
        width: 40px;
        height: 4px;
        border-radius: var(--ha-border-radius-md);
        background: var(--ha-bottom-sheet-handle-color, var(--divider-color));
      }
    `]);customElements.get(n1)||customElements.define(n1,U);var Y6=L=>{if(!(!L||L.length<2))try{return decodeURIComponent(L.slice(1))}catch{return}},SH=L=>`${L.pathname}${L.search}`,A2=L=>{L.history.replaceState(L.history.state,"",SH(L.location))},j6=(L,V=500)=>new Promise(C=>{let H=!1,e=()=>{H||(H=!0,L.removeEventListener("popstate",t),clearTimeout(r),L.location.hash&&A2(L),C())},t=()=>e(),r=setTimeout(e,V);L.addEventListener("popstate",t),L.history.back()});var X6="this",fH=new Set(["entity","entity_id"]),gH=new Set(["entities","entity_id"]),_H=100,OH=10,J6=new Map,bH=L=>{let V=J6.get(L);if(!V){let C=L.split("").map(H=>H==="*"?".*":H==="?"?".":H.replace(/[.+^${}()|[\]\\]/g,"\\$&")).join("");V=new RegExp(`^${C}$`),J6.set(L,V)}return V},t0=(L,V,C)=>{if(!L.replace_more_info)return-1;if(L.entity===V)return _H;let H=L.match;if(!H)return-1;if(H.entities?.includes(V))return OH;let e=[H.integration===void 0||C?.entities?.[V]?.platform===H.integration,H.domain===void 0||V.split(".")[0]===H.domain,H.entity_glob===void 0||bH(H.entity_glob).test(V)],t=[H.integration,H.domain,H.entity_glob].filter(r=>r!==void 0).length;return t&&e.every(Boolean)?t:-1},d2=(L,V)=>Object.keys(V.states).filter(C=>t0(L,C,V)>0),e0=(L,V,C)=>L===X6&&fH.has(V)?C:Array.isArray(L)?L.map(H=>H===X6&&gH.has(V)?C:e0(H,"",C)):L&&typeof L=="object"?Object.fromEntries(Object.entries(L).map(([H,e])=>[H,e0(e,H,C)])):L,C8=(L,V)=>V?e0(L,"",V):L,I1=(L,V)=>{let C=V??L.entity,H=e=>e?.cards?{...e,cards:C8(e.cards,C)}:e;return{...L,entity:C,cards:C8(L.cards,C),header:H(L.header),footer:H(L.footer)}},H8=L=>{if(!L||typeof L!="object")return;let V=Object.entries(L).filter(([,C])=>C!=null&&C!==""&&!(Array.isArray(C)&&!C.length));return V.length?Object.fromEntries(V):void 0};var V8=Symbol.for("more-info-popup-card.registry"),r0=class{constructor(V=window){this._win=V}_win;_hosts=new Set;_installed=!1;_consuming=!1;_checkScheduled=!1;register(V){this._install(),this._hosts.add(V),this._scheduleLocationCheck()}unregister(V){this._hosts.delete(V)}get(V){if(!V)return;let C;for(let H of this._hosts)H.isConnected&&H.popupConfig?.popup_id===V&&(C=H);return C}findByEntity(V){let C,H=0;for(let e of this._hosts){let t=e.popupConfig;if(!e.isConnected||!t)continue;let r=t0(t,V,e.hass??this._hass());r>0&&r>=H&&(C=e,H=r)}return C}_hass(){return this._win.document?.querySelector("home-assistant")?.hass}open(V,C){let H=this.get(V);return H?.openPopup(C),!!H}close(V){let C=F5();C&&(!V||C.popupId===V)&&C.close()}toggle(V,C){F5()?.popupId===V?this.close(V):this.open(V,{entity:C})}_install(){this._installed||(this._installed=!0,this._win.addEventListener("location-changed",this._onLocationChanged),this._win.addEventListener("popstate",this._onPopState),this._win.addEventListener("ll-custom",this._onCustomAction),this._win.addEventListener("hass-more-info",this._onMoreInfo,{capture:!0}))}_scheduleLocationCheck(){this._checkScheduled||(this._checkScheduled=!0,queueMicrotask(()=>{this._checkScheduled=!1;let V=this._hostForHash();V&&!this._consuming&&(A2(this._win),V.openPopup())}))}_hostForHash(){return this.get(Y6(this._win.location.hash))}_onLocationChanged=V=>{if(this._consuming)return;let C=this._hostForHash();if(!C)return;let e=!!!V.detail?.replace&&this._win.history.state?.from===this._win.location.pathname;this._consuming=!0,(e?j6(this._win):Promise.resolve(A2(this._win))).then(()=>{this._consuming=!1,C.openPopup()})};_onPopState=()=>{if(this._consuming)return;let V=this._hostForHash();V&&(A2(this._win),V.openPopup())};_onCustomAction=V=>{let H=V.detail?.more_info_popup;H&&(typeof H=="string"?this.open(H):H.open?this.open(H.open,{entity:H.entity}):H.toggle?this.toggle(H.toggle,H.entity):H.close!==void 0&&this.close(H.close||void 0))};_onMoreInfo=V=>{let C=V.detail;if(!C?.entityId)return;let H=this.findByEntity(C.entityId);if(!H||V.composedPath().some(r=>r.localName===n1))return;V.stopImmediatePropagation();let t=C.view??C.tab;H.openPopup({view:t&&t!=="info"?t:void 0,entity:C.entityId})}},M0=()=>{let L=window;return L[V8]??=new r0(window),L[V8]};var T1="more-info-controls-card",L8,e8,t8,r8,M8,o8,i8,a8,$,o0,i0,a0,n0,A0,d0,l0,V1=class extends(a8=B,i8=[g({attribute:!1})],o8=[Z()],M8=[Z()],r8=[g({attribute:!1})],t8=[Z()],e8=[Z()],L8=[Z()],a8){constructor(){super(...arguments);s(this,o0,a($,8,this)),a($,11,this);s(this,i0,a($,12,this)),a($,15,this);s(this,a0,a($,16,this,!1)),a($,19,this);s(this,n0,a($,20,this,!1)),a($,23,this);s(this,A0,a($,24,this,new Set)),a($,27,this);m(this,"_watchers",new Map);m(this,"_probes");s(this,d0,a($,28,this,{})),a($,31,this);m(this,"_timers",{});s(this,l0,a($,32,this,{})),a($,35,this);m(this,"_selectTimers",{})}static getConfigElement(){return document.createElement(M5)}static getStubConfig(C,H){let e=H.find(o=>o.startsWith("light.")&&C.states[o]?.attributes.effect_list),t=H.find(o=>N1.includes(c(o))),r=H.find(o=>o.startsWith("switch.")),M=[];return e&&M.push({entity:e,attribute:"effect"}),t&&M.push({entity:t}),r&&M.push({entity:r}),!M.length&&H[0]&&M.push({entity:H[0]}),{type:`custom:${T1}`,controls:M}}setConfig(C){if(!Array.isArray(C?.controls))throw new Error('"controls" must be a list');C.controls.forEach((H,e)=>{if(!H||typeof H!="object")throw new Error(`Control ${e+1} is invalid`);let t=d1(H);if(t!=="action"&&t!=="button"&&!H.entity)throw new Error(`Control ${e+1} needs an "entity"`);if(H.attribute&&H.attribute!=="state"&&!n2[H.attribute]&&!H.options)throw new Error(`Control ${e+1}: unknown attribute "${H.attribute}"; add "options" and "perform_action"`)}),this._config=C,this._syncWatchers()}_syncWatchers(){let C=new Map;this._config?.controls.forEach((H,e)=>{Array.isArray(H.visibility)&&H.visibility.length&&C.set(e,H.visibility)});for(let[H,{key:e,watcher:t}]of this._watchers){let r=C.get(H);(!r||JSON.stringify(r)!==e)&&(t.stop(),this._watchers.delete(H))}this._probes||(this._probes=document.createElement("div"),this._probes.hidden=!0);for(let[H,e]of C){if(this._watchers.has(H))continue;let t=new e5(e,this._probes,()=>this._updateHidden());t.hass=this.hass,this._watchers.set(H,{key:JSON.stringify(e),watcher:t})}this._updateHidden()}_updateHidden(){let C=new Set;for(let[e,{watcher:t}]of this._watchers)t.visible||C.add(e);C.size===this._hiddenItems.size&&[...C].every(e=>this._hiddenItems.has(e))||(this._hiddenItems=C)}willUpdate(C){if(C.has("hass")){for(let{watcher:H}of this._watchers.values())H.hass=this.hass;this._settlePendingSelects()}}_settlePendingSelects(){if(!Object.keys(this._pendingSelect).length||!this._config)return;let C=j9(this._pendingSelect,H=>{let e=this._config.controls[H],t=e?this._stateObj(e):void 0;return t?this._selectSpec(e,t)?.value(t):void 0});for(let H of Object.keys(this._pendingSelect).map(Number))H in C||(clearTimeout(this._selectTimers[H]),delete this._selectTimers[H]);Object.keys(C).length!==Object.keys(this._pendingSelect).length&&(this._pendingSelect=C)}_setPendingSelect(C,H){this._pendingSelect={...this._pendingSelect,[C]:H},clearTimeout(this._selectTimers[C]),this._selectTimers[C]=setTimeout(()=>{delete this._selectTimers[C];let e={...this._pendingSelect};delete e[C],this._pendingSelect=e},Y9)}firstUpdated(){this._probes&&this.renderRoot.appendChild(this._probes)}connectedCallback(){super.connectedCallback();let C=X2(this._config?.controls);if(C.every(([,H])=>H.every(e1))){this._ready=!0;return}Promise.all(C.map(([H,e])=>b1(H,[...e]))).then(()=>{this._ready=!0})}disconnectedCallback(){super.disconnectedCallback(),Object.values(this._timers).forEach(clearTimeout),this._timers={},Object.values(this._selectTimers).forEach(clearTimeout),this._selectTimers={},this._pendingSelect={}}getCardSize(){return 1}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}_stateObj(C){return C.entity?this.hass?.states[C.entity]:void 0}_selectSpec(C,H){if(C.attribute)return C.attribute==="state"?W9:n2[C.attribute]??{options:()=>[],value:e=>e.attributes[C.attribute]==null?void 0:String(e.attributes[C.attribute]),service:()=>["",""],data:e=>({[C.data_key??C.attribute]:e}),icon:t5.icon};if(N1.includes(c(H.entity_id)))return t5;if(C.options&&C.perform_action)return{options:()=>[],value:()=>{},service:()=>["",""],data:e=>({[C.data_key??"value"]:e}),icon:t5.icon,attributeIcons:!1}}_call(C,H,e,t){let[r,M]=C.perform_action?S3(C.perform_action):H;if(!r||!M)return;let o={...C.entity?{entity_id:C.entity}:{},...C.perform_action&&C.data_key?{[C.data_key]:t}:e,...C.data};this.hass.callService(r,M,o)}_label(C,H){return C.name?C.name:H?C.attribute&&C.attribute!=="state"?this.hass.formatEntityAttributeName(H,C.attribute):Q(H):""}_icon(C,H,e,t,r=!0){let M=D({color:C.color&&r?r2(C.color):void 0});return C.icon?i`<ha-icon
        slot=${t??n}
        style=${M}
        .icon=${C.icon}
      ></ha-icon>`:e?i`<ha-svg-icon
        slot=${t??n}
        style=${M}
        .path=${e}
      ></ha-svg-icon>`:i`<ha-state-icon
      slot=${t??n}
      style=${M}
      .hass=${this.hass}
      .stateObj=${H}
    ></ha-state-icon>`}_renderSelect(C,H,e){let t=this.hass,r=this._selectSpec(C,H);if(!r)return n;let M=this._pendingSelect[e]??r.value(H),o=X9(C.options),A=o?o.map(_=>_.value):r.options(H),d=C.attribute&&C.attribute!=="state"?C.attribute:void 0,l=_=>{let b=o?.find(F=>F.value===_);return b?.name?b.name:r.formatAsState||!d?t.formatEntityState(H,_):t.formatEntityAttributeValue(H,d,_==="true"?!0:_==="false"?!1:_)},u=A.map(_=>{let b=o?.find(N=>N.value===_)?.icon,F=b?void 0:r.optionIcons?.[_];return{value:_,label:l(_),...b?{icon:b}:{},...F?{iconPath:F}:{}}}),x=_=>d&&!r.formatAsState?i`<ha-attribute-icon
            slot="icon"
            .hass=${t}
            .stateObj=${H}
            .attribute=${d}
            .attributeValue=${_}
          ></ha-attribute-icon>`:i`<ha-state-icon
            slot="icon"
            .hass=${t}
            .stateObj=${H}
            .stateValue=${_}
          ></ha-state-icon>`,f=!d&&N1.includes(c(H.entity_id));return i`
      <ha-control-select-menu
        .label=${this._label(C,H)}
        .value=${M}
        .options=${u}
        .renderIcon=${C.icon||r.attributeIcons===!1?void 0:x}
        .disabled=${H.state==="unavailable"}
        @wa-select=${_=>{let b=_.detail?.item?.value;if(!(b===void 0||b===M)){if(b!==r.value(H))this._setPendingSelect(e,b);else{let F={...this._pendingSelect};delete F[e],this._pendingSelect=F}this._call(C,r.service(H),r.data(b),b)}}}
      >
        ${this._icon(C,f?H:void 0,f?void 0:r.icon,"icon")}
      </ha-control-select-menu>
    `}_renderToggle(C,H){let e=c(H.entity_id),t=!q9.includes(H.state),r=H.state==="unavailable",M=()=>{C.perform_action?this._call(C,["",""],{},void 0):e==="lock"?this.hass.callService("lock",t?"lock":"unlock",{entity_id:H.entity_id}):e==="cover"||e==="valve"?this.hass.callService(e,"toggle",{entity_id:H.entity_id}):this.hass.callService("homeassistant","toggle",{entity_id:H.entity_id})};return i`
      <button
        class=${P({chip:!0,toggle:!0,active:t})}
        role="switch"
        aria-checked=${String(t)}
        ?disabled=${r}
        @click=${M}
      >
        <div class="icon">
          ${this._icon(C,H,void 0,void 0,t)}
        </div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">${this.hass.formatEntityState(H)}</p>
        </div>
      </button>
    `}_renderNumber(C,H,e){let t=this.hass,r=H.attributes,M=C.min??Number(r.min??0),o=C.max??Number(r.max??100),A=C.step??Number(r.step??1),d=this._pending[e]??Number(C.attribute?r[C.attribute]:H.state),l=Number.isFinite(d),u=H.state==="unavailable"||!l,x=(String(A).split(".")[1]??"").length,f=l&&(this._pending[e]!==void 0||C.attribute)?`${d.toFixed(x)}${r.unit_of_measurement?` ${r.unit_of_measurement}`:""}`:t.formatEntityState(H),_=b=>{let F=Math.min(o,Math.max(M,Number((d+b*A).toFixed(x))));F!==d&&(this._pending={...this._pending,[e]:F},clearTimeout(this._timers[e]),this._timers[e]=setTimeout(()=>{let N=c(H.entity_id);this._call(C,[N,"set_value"],{value:F},F);let t1={...this._pending};delete t1[e],this._pending=t1},K9))};return i`
      <div
        class="chip number"
        ?disabled=${u}
        role="group"
        aria-label=${this._label(C,H)}
      >
        <ha-icon-button
          .label=${t.localize("ui.card.counter.actions.decrement")||"\u2212"}
          .path=${M7}
          .disabled=${u||d<=M}
          @click=${()=>_(-1)}
        ></ha-icon-button>
        <div class="content center">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">${f}</p>
        </div>
        <ha-icon-button
          .label=${t.localize("ui.card.counter.actions.increment")||"+"}
          .path=${l7}
          .disabled=${u||d>=o}
          @click=${()=>_(1)}
        ></ha-icon-button>
      </div>
    `}_runAction(C,H){if(H.action!=="none"){if(H.action==="more-info"){let e=H.entity??C.entity;e&&y(this,"hass-more-info",{entityId:e});return}y(this,"hass-action",{config:{entity:C.entity,tap_action:H},action:"tap"})}}_renderButton(C,H){let e=C.entity?c(C.entity):"",t=()=>{if(C.tap_action){this._runAction(C,C.tap_action);return}let r=C.perform_action??Q9[e]??(C.entity?"homeassistant.toggle":void 0);if(!r)return;let[M,o]=S3(r);this.hass.callService(M,o,{...C.entity?{entity_id:C.entity}:{},...C.data})};return i`
      <ha-control-button
        .label=${this._label(C,H)}
        .disabled=${H?.state==="unavailable"}
        @click=${t}
      >
        ${this._icon(C,H,void 0)}
      </ha-control-button>
    `}_renderAction(C,H){let e=C.tap_action??{action:H?"more-info":"none"},t=C.show_arrow??r5(C,!!H),r=C.value??(H?this.hass.formatEntityState(H):"");return i`
      <button class="chip action" @click=${()=>this._runAction(C,e)}>
        <div class="icon">${this._icon(C,H,void 0)}</div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          ${r?i`<p class="value">${r}</p>`:n}
        </div>
        ${t?i`<div class="icon">
                <ha-svg-icon .path=${d5}></ha-svg-icon>
              </div>`:n}
      </button>
    `}_renderCleanAreas(C,H){if(!H||!Y2(H))return n;let e=this.hass,t=r=>{r.stopPropagation(),j2(this,e,H)};return i`
      <button
        class="chip action"
        ?disabled=${H.state==="unavailable"}
        @click=${t}
      >
        <div class="icon">${this._icon(C,void 0,Z2)}</div>
        <div class="content">
          <p class="label">
            ${C.name??e.localize("ui.dialogs.more_info_control.vacuum.cleaning")}
          </p>
          <p class="value">
            ${C.value??e.localize("ui.dialogs.more_info_control.vacuum.by_area")}
          </p>
        </div>
        <div class="icon">
          <ha-svg-icon .path=${d5}></ha-svg-icon>
        </div>
      </button>
    `}_renderItem(C,H){let e=this._stateObj(C),t=d1(C);if(t==="clean_areas")return this._renderCleanAreas(C,e);if(t==="action")return this._renderAction(C,e);if(t==="button")return this._renderButton(C,e);if(!e)return i`<div class="chip" disabled>
        <div class="content">
          <p class="label">${C.name??C.entity}</p>
          <p class="value">
            ${this.hass.localize("state.default.unavailable")}
          </p>
        </div>
      </div>`;switch(t){case"select":return this._renderSelect(C,e,H);case"toggle":return this._renderToggle(C,e);case"number":return this._renderNumber(C,e,H);default:return n}}_renderWrapped(C){let H=C.length;return i`
      <div class="wrap-controls">
        <div
          class=${P({"wrap-scroll":!0,[`items-${H}`]:!0,multiline:H>=4})}
        >
          ${C}
        </div>
      </div>
    `}render(){if(!this._config||!this.hass)return n;let C=this._config.appearance??"plain",H=this._config.controls.map((r,M)=>({item:r,index:M})).filter(({index:r})=>this.preview||!this._hiddenItems.has(r)),e=H.filter(({item:r})=>d1(r)==="button"),t=H.filter(({item:r})=>d1(r)!=="button");return!H.length&&this._config.controls.length?n:i`
      <ha-card class=${C}>
        ${this._ready?H.length?i`
                  ${e.length?i`<div class="buttons">
                          <ha-control-button-group>
                            ${e.map(({item:r,index:M})=>this._renderItem(r,M))}
                          </ha-control-button-group>
                        </div>`:n}
                  ${t.length?this._config.wrap?this._renderWrapped(t.map(({item:r,index:M})=>this._renderItem(r,M))):i`<ha-more-info-control-select-container>
                            ${t.map(({item:r,index:M})=>this._renderItem(r,M))}
                          </ha-more-info-control-select-container>`:n}
                `:i`<p class="empty">
                  ${v(this.hass,"controls.empty")}
                </p>`:n}
      </ha-card>
    `}};$=W(a8),o0=new WeakMap,i0=new WeakMap,a0=new WeakMap,n0=new WeakMap,A0=new WeakMap,d0=new WeakMap,l0=new WeakMap,p($,4,"hass",i8,V1,o0),p($,4,"_config",o8,V1,i0),p($,4,"_ready",M8,V1,a0),p($,4,"preview",r8,V1,n0),p($,4,"_hiddenItems",t8,V1,A0),p($,4,"_pending",e8,V1,d0),p($,4,"_pendingSelect",L8,V1,l0),I($,V1),m(V1,"styles",[o5,c6,w`
      ha-card.card {
        padding: var(--ha-space-4);
      }
      .chip.toggle.active .icon {
        color: var(--state-active-color, var(--primary-color));
      }
      .chip.number {
        gap: 0;
        padding: 0 2px;
        cursor: default;
      }
      .chip.number ha-icon-button {
        --ha-icon-button-size: 40px;
        --mdc-icon-size: 20px;
        flex: none;
      }
      .chip .content.center {
        align-items: center;
        text-align: center;
      }
      .chip.number[disabled] {
        color: var(--disabled-color);
      }
      /* ha-more-info-control-select-container, large-screen rules */
      .wrap-controls {
        display: flex;
        flex-direction: row;
        justify-content: center;
      }
      .wrap-scroll {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        gap: var(--ha-space-3);
        width: 100%;
        max-width: 450px;
        margin: auto;
      }
      .wrap-scroll > * {
        min-width: 120px;
        max-width: 160px;
        flex: none;
      }
      .wrap-scroll.items-4 {
        max-width: 300px;
      }
      .wrap-scroll.items-3 > * {
        max-width: 140px;
      }
      .wrap-scroll.multiline > * {
        width: 140px;
      }
      /* more-info-vacuum.ts command buttons */
      .buttons {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: var(--ha-space-3);
      }
      .buttons:not(:last-child) {
        margin-bottom: var(--ha-space-6);
      }
      ha-control-button-group {
        --control-button-group-thickness: 48px;
        justify-content: center;
      }
      ha-control-button-group ha-control-button {
        flex: 0 0 auto;
        width: var(--control-button-group-thickness);
        --control-button-border-radius: var(--ha-border-radius-lg);
      }
      .empty {
        margin: 0;
        text-align: center;
        color: var(--secondary-text-color);
      }
    `]);customElements.get(T1)||customElements.define(T1,V1);var n8="custom:",p0=(L,V=[])=>{for(let C of L)!C||typeof C!="object"||(V.push(C),Array.isArray(C.cards)&&p0(C.cards,V),C.card&&typeof C.card=="object"&&p0([C.card],V));return V},A8=new Map,yH=L=>{let V=`hui-${L.type}-card`;if(e1(V))return Promise.resolve(!0);let C=A8.get(V);return C||(C=(async()=>{let H=await window.loadCardHelpers?.();try{H?.createCardElement?.(L)}catch{}return K(V)})(),A8.set(V,C)),C},wH=(L,V)=>{let C=L.type;if(typeof C!="string"||!C)return[];if(!C.startsWith(n8))return[yH(L)];let H=C.slice(n8.length);if(H===k1){let e=L;return typeof e.entity!="string"?[]:q2(e,V.states[e.entity]).map(([t,r])=>b1(t,[...r]))}if(H===T1){let e=L.controls;return X2(e).map(([t,r])=>b1(t,[...r]))}return[K(H).then(e=>e&&kH(H,L,V))]},kH=async(L,V,C)=>{let H=customElements.get(L);if(typeof H?.preload!="function")return!0;try{await H.preload(V,C)}catch{}return!0},s0=async(L,V)=>{if(!V)return;let C=p0(D2(L)).flatMap(H=>{try{return wH(H,V)}catch{return[]}});await Promise.allSettled(C)},d8=(L,V,C)=>{let H;return Promise.race([s0(L,V),new Promise(e=>{H=setTimeout(e,C)})]).finally(()=>clearTimeout(H))};var v1=(L,V,C)=>C.map(H=>({value:H,label:v(L,`editor.${V}.${H}`)})),l8=L=>L.sort((V,C)=>V.label.localeCompare(C.label)),TH=L=>l8([...new Set(Object.values(L.entities??{}).map(V=>V.platform).filter(V=>!!V))].map(V=>({value:V,label:L.localize(`component.${V}.title`)||V}))),PH=L=>l8([...new Set(Object.keys(L.states).map(V=>V.split(".")[0]))].map(V=>({value:V,label:L.localize(`component.${V}.title`)||V}))),EH=L=>({name:"match",type:"expandable",expanded:!0,iconPath:j0,title:v(L,"editor.match"),schema:[{name:"",type:"grid",schema:[{name:"integration",selector:{select:{mode:"dropdown",custom_value:!0,options:TH(L)}}},{name:"domain",selector:{select:{mode:"dropdown",custom_value:!0,options:PH(L)}}}]},{name:"entity_glob",selector:{text:{}}},{name:"entities",selector:{entity:{multiple:!0}}}]}),p8=(L,V)=>[{name:"general",type:"expandable",flatten:!0,expanded:!0,iconPath:u2,title:v(L,"editor.section.general"),schema:[{name:"popup_id",required:!0,selector:{text:{prefix:"#"}}},{name:"entity",selector:{entity:{}}},{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:i7,title:v(L,"editor.section.appearance"),schema:[{name:"mode",selector:{select:{mode:"dropdown",options:v1(L,"mode",["auto","dialog","bottom_sheet","top_sheet"])}}},{name:"breadcrumb",selector:{select:{mode:"dropdown",custom_value:!0,options:v1(L,"breadcrumb",["auto","none"])}}},{name:"",type:"grid",schema:[{name:"width",selector:{select:{mode:"dropdown",options:v1(L,"width",["small","medium","large","full","custom"])}}},...V.width==="custom"?[{name:"custom_width",selector:{text:{}}}]:[]]},{name:"",type:"grid",schema:[{name:"height",selector:{select:{mode:"dropdown",options:v1(L,"height",["native","auto","custom"])}}}]},...V.height==="custom"?[{name:"",type:"grid",schema:[{name:"min_height",selector:{text:{}}},{name:"max_height",selector:{text:{}}}]}]:[],{name:"column_span",selector:{number:{min:1,max:4,step:1,mode:"slider",slider_ticks:!0}}},{name:"layout",selector:{select:{mode:"list",options:v1(L,"layout",["single","zones"])}}},...V.layout==="zones"?[]:[s8(L)],{name:"card_borders",selector:{boolean:{}}},...V.entity||V.match?[{name:"show_header_actions",selector:{boolean:{}}}]:[]]},...V.layout==="zones"?[BH(L)]:[],{name:"behavior",type:"expandable",flatten:!0,iconPath:c2,title:v(L,"editor.section.behavior"),schema:[{name:"replace_more_info",selector:{boolean:{}}},...V.replace_more_info?[EH(L)]:[],{name:"nested_more_info",selector:{select:{mode:"list",options:v1(L,"nested_more_info",["inline","dialog"])}}},{name:"dismissable",selector:{boolean:{}}},{name:"auto_close",selector:{number:{min:0,max:3600,step:5,mode:"box",unit_of_measurement:"s"}}},{name:"keep_alive",selector:{boolean:{}}}]}],s8=(L,V=!1)=>({name:"",type:"grid",schema:[{name:"vertical_align",selector:{select:{mode:"dropdown",options:v1(L,"vertical_align",["top","center","bottom"])}}},{name:"horizontal_align",selector:{select:{mode:"dropdown",options:v1(L,"horizontal_align",["left","center","right"])}}},...V?[{name:"min_height",selector:{text:{}}}]:[]]}),BH=L=>{let V=C=>({name:C==="main"?"main_zone":C,type:"expandable",flatten:C==="main",title:`${v(L,`editor.zone.${C}`)} \xB7 ${v(L,`editor.zone.${C}_hint`)}`,schema:[s8(L,C!=="main")]});return{name:"zones",type:"expandable",flatten:!0,expanded:!0,iconPath:x7,title:v(L,"editor.section.zones"),schema:[V("header"),V("main"),V("footer")]}},RH={entity:"editor.entity_helper",breadcrumb:"editor.breadcrumb_helper",custom_width:"editor.length_helper",min_height:"editor.length_helper",max_height:"editor.length_helper",column_span:"editor.column_span_helper",layout:"editor.layout_helper",horizontal_align:"editor.horizontal_align_helper",replace_more_info:"editor.replace_more_info_helper",entity_glob:"editor.entity_glob_helper",entities:"editor.match_entities_helper"},FH={popup_id:"editor.popup_id",entity:"editor.entity",name:"editor.name",icon:"editor.icon",breadcrumb:"editor.breadcrumb",mode:"editor.mode",width:"editor.width",custom_width:"editor.custom_width",height:"editor.height",min_height:"editor.min_height",max_height:"editor.max_height",column_span:"editor.column_span",layout:"editor.layout",vertical_align:"editor.vertical_align",horizontal_align:"editor.horizontal_align",card_borders:"editor.card_borders",show_header_actions:"editor.show_header_actions",replace_more_info:"editor.replace_more_info",integration:"editor.match_integration",domain:"editor.match_domain",entity_glob:"editor.entity_glob",entities:"editor.match_entities",nested_more_info:"editor.nested_more_info",dismissable:"editor.dismissable",auto_close:"editor.auto_close",keep_alive:"editor.keep_alive"},m8=L=>V=>{if(V.title)return V.title;let C=FH[V.name];return C?v(L,C):V.name},c8=(L,V)=>C=>{if(C.name==="popup_id")return v(L,"editor.popup_id_helper",{id:V.popup_id||"\u2026"});let H=RH[C.name];return H?v(L,H):void 0};var v8=L=>{let V={views:[{type:"sections",sections:L.sections}]};return{config:V,rawConfig:V,editMode:!0,urlPath:null,mode:"storage",locale:L.locale,enableFullEditMode:()=>{},setEditMode:()=>{},saveConfig:async C=>{let H=C.views?.[0]?.sections??[];L.onSave(L.sections.map((e,t)=>structuredClone(H[t]?.cards??[])))},deleteConfig:async()=>{},showToast:C=>L.onToast(C)}},u8=L=>{if(!Array.isArray(L)||L.length<3)return;let[,V,C]=L.slice(-3);return typeof V=="number"&&typeof C=="number"?{section:V,card:C}:void 0};var $H=30,f0={vertical_align:"top",horizontal_align:"left"},DH=L=>{if(!L)return;let V={...L};for(let[C,H]of Object.entries(V))(H===""||H===void 0||H===f0[C]||Array.isArray(H)&&!H.length)&&delete V[C];return Object.keys(V).length?V:void 0},NH=L=>L.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]/g,"_").replace(/^[_-]+/,""),Z8,h8,S8,f8,g8,_8,O8,b8,y8,E,m0,c0,v0,u0,x0,Z0,h0,S0,C1=class extends(y8=B,b8=[g({attribute:!1})],O8=[g({attribute:!1})],_8=[Z()],g8=[Z()],f8=[Z()],S8=[Z()],h8=[Z()],Z8=[Z()],y8){constructor(){super(...arguments);s(this,m0,a(E,8,this)),a(E,11,this);s(this,c0,a(E,12,this)),a(E,15,this);s(this,v0,a(E,16,this)),a(E,19,this);s(this,u0,a(E,20,this)),a(E,23,this);s(this,x0,a(E,24,this,!1)),a(E,27,this);s(this,Z0,a(E,28,this,!0)),a(E,31,this);s(this,h0,a(E,32,this,!0)),a(E,35,this);m(this,"_sections",new Map);m(this,"_sectionsKey");m(this,"_undo",[]);s(this,S0,a(E,36,this)),a(E,39,this);m(this,"_noticeTimer");m(this,"_titlesRequested",!1);m(this,"_undoLast",()=>{let C=this._undo[this._undo.length-1];this._notice=void 0,C&&(this._undo=this._undo.slice(0,-1),this._setCards(C,!1))});m(this,"_toast",C=>{clearTimeout(this._noticeTimer),this._notice={message:C.message,undo:!!C.action&&this._undo.length>0},this._noticeTimer=setTimeout(()=>{this._notice=void 0},C.duration&&C.duration>0?C.duration:6e3)});m(this,"_interceptEdit",{capture:!0,handleEvent:C=>{let H=u8(C.detail?.path),e=H&&this._zoneAt(H.section);!H||!e||(C.stopPropagation(),C.type==="ll-duplicate-card"?this._duplicate(e,H.card):this._openEditor(e,H.card))}});m(this,"_interceptCreate",{capture:!0,handleEvent:C=>{C.stopPropagation();let H=C.currentTarget.dataset.zone;this._sub={kind:"add",zone:H??"main"}}});m(this,"_back",()=>{this._returnToCards()})}setConfig(C){H2(C),this._config=structuredClone(C)}connectedCallback(){super.connectedCallback(),a4().then(()=>{this._ready=!0})}willUpdate(C){this.hass&&!this._titlesRequested&&(this._titlesRequested=!0,this.hass.loadBackendTranslation?.("title")),(C.has("_config")||C.has("hass"))&&this._config&&this.hass&&this._syncSections()}get _zones(){return this._config?t2(this._config):[]}_cards(C){return this._config?s4(this._config,C):[]}_zoneSectionConfig(C){return P5(this._config??{},this._cards(C))}_emit(C){this._config=C,y(this,"config-changed",{config:C})}_snapshot(){return Object.fromEntries(this._zones.map(C=>[C.id,structuredClone(C.cards)]))}_setCards(C,H=!0){if(!this._config)return;let e=this._config;for(let[t,r]of Object.entries(C))e=m4(e,t,r);JSON.stringify(e)!==JSON.stringify(this._config)&&(H&&(this._undo=[...this._undo,this._snapshot()].slice(-$H)),this._emit(e))}_syncSections(){let C=this._zones,H=C.map(r=>this._zoneSectionConfig(r.id));for(let r of C){this._sections.has(r.id)||this._sections.set(r.id,document.createElement("hui-section"));let M=this._sections.get(r.id);M.hass=this.hass,$2(M,r.horizontal_align)}let e=JSON.stringify(H);if(e===this._sectionsKey)return;this._sectionsKey=e;let t=v8({sections:H,locale:this.hass.locale,onSave:r=>this._setCards(Object.fromEntries(C.map((M,o)=>[M.id,r[o]??[]]))),onToast:this._toast});C.forEach((r,M)=>{let o=this._sections.get(r.id);o.viewIndex=0,o.index=M,o.preview=!0,o.lovelace=t,o.config=H[M]})}_zoneAt(C){return this._zones[C]?.id}_copyNative(C,H){let e=this._sections.get(C),t=e?.firstElementChild??e;t&&y(t,"ll-copy-card",{path:[0,e.index??0,H]})}_openEditor(C,H){this._guiMode=!0,this._guiModeAvailable=!0,this._sub={kind:"edit",zone:C,index:H}}_returnToCards(){this._sub=void 0,this.updateComplete.then(()=>this.renderRoot.querySelector(".cards-header")?.scrollIntoView({block:"start"}))}_duplicate(C,H){let e=[...this._cards(C)];e.splice(H+1,0,structuredClone(e[H])),this._setCards({[C]:e}),this._openEditor(C,H+1)}_delete(C,H){let e=[...this._cards(C)];e.splice(H,1),this._setCards({[C]:e}),this._returnToCards(),this._toast({message:v(this.hass,"editor.card_deleted"),action:{text:v(this.hass,"editor.undo"),action:this._undoLast}})}_cut(C,H){this._copyNative(C,H);let e=[...this._cards(C)];e.splice(H,1),this._setCards({[C]:e}),this._returnToCards()}_cardPicked(C){C.stopPropagation();let H=C.detail.config;if(!H?.type||this._sub?.kind!=="add")return;let e=this._sub.zone,t=[...this._cards(e),H];this._setCards({[e]:t}),this._openEditor(e,t.length-1)}_cardChanged(C){if(C.stopPropagation(),this._sub?.kind!=="edit")return;let{zone:H,index:e}=this._sub,t=[...this._cards(H)];t[e]=C.detail.config,this._guiModeAvailable=C.detail.guiModeAvailable??!0,this._setCards({[H]:t})}_guiModeChanged(C){C.stopPropagation(),this._guiMode=C.detail.guiMode,this._guiModeAvailable=C.detail.guiModeAvailable}_toggleMode(){this.renderRoot.querySelector("hui-card-element-editor")?.toggleMode()}_valueChanged(C){if(C.stopPropagation(),!this._config)return;let H={...C.detail.value};typeof H.popup_id=="string"&&(H.popup_id=NH(H.popup_id));let e={...this._config,...H};for(let[r,M]of Object.entries(A1))e[r]===M&&delete e[r];for(let r of Object.keys(e))(e[r]===""||e[r]===void 0)&&delete e[r];e.width!=="custom"&&delete e.custom_width,e.height!=="custom"&&(delete e.min_height,delete e.max_height);let t=H8(e.match);t?e.match=t:delete e.match,e.replace_more_info||delete e.match,!e.entity&&!e.match&&delete e.show_header_actions;for(let r of["header","footer"]){let M=DH(e[r]);M?e[r]=M:delete e[r]}this._emit(e)}_testPopup(){if(!this._config)return;let C;try{C=E2(H2(this._config))}catch{return}C=I1(C,C.entity??d2(C,this.hass)[0]),y(this,"show-dialog",{dialogTag:n1,dialogImport:()=>Promise.resolve(),dialogParams:{config:C},addHistory:!0})}render(){return!this.hass||!this._config?n:this._ready?this._sub?.kind==="add"?this._renderAdd():this._sub?.kind==="edit"&&this._cards(this._sub.zone)[this._sub.index]?this._renderEdit(this._sub.zone,this._sub.index):this._renderMain():i`<ha-spinner size="small"></ha-spinner>`}_renderMain(){let C=this.hass,H=this._config,e={...A1,...H,header:{...f0,...H.header},footer:{...f0,...H.footer}};return i`
      <ha-form
        .hass=${C}
        .data=${e}
        .schema=${p8(C,e)}
        .computeLabel=${m8(C)}
        .computeHelper=${c8(C,H)}
        @value-changed=${this._valueChanged}
      ></ha-form>
      <div class="cards-header">
        <h3>${v(C,"editor.tab.cards")}</h3>
        <ha-button appearance="plain" size="small" @click=${this._testPopup}>
          ${v(C,"editor.test_popup")}
        </ha-button>
      </div>
      ${this._notice?i`
              <ha-alert alert-type="info" class="notice">
                ${this._notice.message}
                ${this._notice.undo?i`<ha-button
                        slot="action"
                        appearance="plain"
                        size="small"
                        @click=${this._undoLast}
                      >
                        ${v(C,"editor.undo")}
                      </ha-button>`:n}
              </ha-alert>
            `:n}
      ${H.layout==="zones"?i`<div class="zones">
              ${this._zones.map(t=>this._renderZone(t))}
            </div>`:i`
              ${this._cards("main").length?n:i`<p class="empty">${v(C,"editor.empty")}</p>`}
              ${this._renderGrid("main")}
            `}
    `}_renderGrid(C){let H=this._config;return i`
      <div
        class=${P({grid:!0,borderless:H.card_borders===!1})}
        data-zone=${C}
        style=${D({"--column-span":String(H.column_span??1)})}
        @ll-edit-card=${this._interceptEdit}
        @ll-duplicate-card=${this._interceptEdit}
        @ll-create-card=${this._interceptCreate}
      >
        ${this._sections.get(C)}
      </div>
    `}_renderZone(C){let H=this.hass;return i`
      <section class="zone zone-${C.id}">
        <div class="zone-label">
          <span class="zone-title">
            ${v(H,`editor.zone.${C.id}`)}
          </span>
          <span class="zone-hint">
            ${v(H,`editor.zone.${C.id}_hint`)}
          </span>
        </div>
        ${this._renderGrid(C.id)}
      </section>
    `}_renderSubHeader(C,H=n){return i`
      <div class="sub-header">
        <ha-icon-button-prev
          .label=${v(this.hass,"editor.back")}
          @click=${this._back}
        ></ha-icon-button-prev>
        <span class="sub-title">${C}</span>
        <div class="sub-actions">${H}</div>
      </div>
    `}_renderAdd(){return i`
      ${this._renderSubHeader(v(this.hass,"editor.add_card"))}
      <hui-card-picker
        .hass=${this.hass}
        .lovelace=${this.lovelace??{views:[]}}
        @config-changed=${this._cardPicked}
      ></hui-card-picker>
    `}_renderEdit(C,H){let e=this.hass,t=this._cards(C)[H],r=o=>e.localize(`ui.panel.lovelace.editor.edit_card.${o}`),M=i`
      <ha-icon-button
        .label=${r(this._guiMode?"show_code_editor":"show_visual_editor")}
        .path=${this._guiMode?m2:L7}
        .disabled=${!this._guiModeAvailable}
        @click=${this._toggleMode}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("duplicate")}
        .path=${z0}
        @click=${()=>this._duplicate(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("copy")}
        .path=${N0}
        @click=${()=>this._copyNative(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("cut")}
        .path=${I0}
        @click=${()=>this._cut(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("delete")}
        .path=${v2}
        @click=${()=>this._delete(C,H)}
      ></ha-icon-button>
    `;return i`
      ${this._renderSubHeader(v(e,"editor.edit_card"),M)}
      <hui-card-element-editor
        .hass=${e}
        .lovelace=${this.lovelace}
        .value=${t}
        .sectionConfig=${this._zoneSectionConfig(C)}
        show-visibility-tab
        @config-changed=${this._cardChanged}
        @GUImode-changed=${this._guiModeChanged}
      ></hui-card-element-editor>
    `}};E=W(y8),m0=new WeakMap,c0=new WeakMap,v0=new WeakMap,u0=new WeakMap,x0=new WeakMap,Z0=new WeakMap,h0=new WeakMap,S0=new WeakMap,p(E,4,"hass",b8,C1,m0),p(E,4,"lovelace",O8,C1,c0),p(E,4,"_config",_8,C1,v0),p(E,4,"_sub",g8,C1,u0),p(E,4,"_ready",f8,C1,x0),p(E,4,"_guiMode",S8,C1,Z0),p(E,4,"_guiModeAvailable",h8,C1,h0),p(E,4,"_notice",Z8,C1,S0),I(E,C1),m(C1,"styles",w`
    :host {
      display: block;
    }
    .cards-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin: var(--ha-space-6) 0 var(--ha-space-2);
    }
    .cards-header h3 {
      margin: 0;
      font-size: var(--ha-font-size-l);
      font-weight: var(--ha-font-weight-medium);
    }
    .notice {
      display: block;
      margin-bottom: var(--ha-space-2);
    }
    .empty {
      color: var(--secondary-text-color);
      margin: 0 0 var(--ha-space-2);
    }
    .grid {
      display: block;
      padding: var(--ha-space-2) 0;
    }
    /* card_borders: false, as in the popup */
    .grid.borderless {
      --ha-card-border-width: 0;
      --ha-card-box-shadow: none;
    }
    /* layout: zones, drawn as the popup frame */
    .zones {
      display: flex;
      flex-direction: column;
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-border-radius-lg);
      overflow: hidden;
    }
    .zone {
      padding: var(--ha-space-2) var(--ha-space-3) 0;
    }
    .zone + .zone {
      border-top: 1px dashed var(--divider-color);
    }
    .zone-main {
      background: var(--secondary-background-color);
      padding-bottom: var(--ha-space-4);
    }
    .zone-label {
      display: flex;
      align-items: baseline;
      gap: var(--ha-space-2);
      margin-bottom: var(--ha-space-2);
    }
    .zone-title {
      font-weight: var(--ha-font-weight-medium);
    }
    .zone-hint {
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s);
    }
    .sub-header {
      display: flex;
      align-items: center;
      gap: var(--ha-space-1);
      margin: 0 0 var(--ha-space-4);
      border-bottom: 1px solid var(--divider-color);
      padding-bottom: var(--ha-space-2);
    }
    .sub-title {
      flex: 1;
      font-size: var(--ha-font-size-l);
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .sub-actions {
      display: flex;
    }
  `);customElements.get(C2)||customElements.define(C2,C1);var IH=1e3,w8,k8,T8,P8,E8,H1,g0,_0,O0,b0,l1=class extends(E8=B,P8=[g({attribute:!1})],T8=[g({attribute:!1})],k8=[Z()],w8=[Z()],E8){constructor(){super(...arguments);s(this,g0,a(H1,8,this)),a(H1,11,this);s(this,_0,a(H1,12,this)),a(H1,15,this);s(this,O0,a(H1,16,this)),a(H1,19,this);s(this,b0,a(H1,20,this,"hidden")),a(H1,23,this);m(this,"connectedWhileHidden",!0);m(this,"_preview",!1);m(this,"_previewZones");m(this,"_preloaded")}static async getConfigElement(){return document.createElement(C2)}static getStubConfig(C,H){let e=H.find(o=>o.startsWith("light."))??H[0],t=e?C.states[e]:void 0,r=t?Q7(Q(t)):"",M=Math.random().toString(36).slice(2,6);return{type:`custom:${_5}`,popup_id:r?`${r}_${M}`:`popup_${M}`,cards:[]}}get preview(){return this._preview}set preview(C){this._preview=!!C,this._syncSurface()}get popupConfig(){return this._config}setConfig(C){this._config=E2(H2(C)),this._syncSurface()}getCardSize(){return this._surface==="hidden"?0:this._surface==="preview"?6:1}getGridOptions(){return this._computeSurface()==="preview"?{columns:"full",rows:"auto"}:{columns:6,rows:1,min_columns:3,max_rows:1}}openPopup(C){if(!this._config)return;let H=I1(this._config,C?.entity);i4().then(async e=>{if(e.includes("ha-adaptive-dialog")||e.includes("hui-section")){y(this,"hass-notification",{message:v(this.hass,"card.missing_elements")});return}await d8(H,this.hass,IH),y(this,"show-dialog",{dialogTag:n1,dialogImport:()=>Promise.resolve(),dialogParams:{config:H,view:C?.view},addHistory:!0})})}connectedCallback(){super.connectedCallback(),M0().register(this),this._syncSurface()}disconnectedCallback(){super.disconnectedCallback(),M0().unregister(this)}_computeSurface(){return this._preview?this.closest("hui-card-edit-mode, hui-card-options")?"placeholder":"preview":"hidden"}_syncSurface(){let C=this._computeSurface();C!==this._surface&&(this._surface=C);let H=C==="hidden";this.hasAttribute("hidden")!==H&&(this.toggleAttribute("hidden",H),this.isConnected&&y(this,"card-visibility-changed",{value:!H}))}willUpdate(C){C.has("hass")&&this._previewZones&&(this._previewZones.hass=this.hass),(C.has("hass")||C.has("_config"))&&this._schedulePreload()}_schedulePreload(){let C=this._config;if(!C||!this.hass||this._preloaded===C)return;this._preloaded=C;let H=()=>{let e=this.hass;if(!e||this._config!==C)return;let t=I1(C,C.entity??d2(C,e)[0]);s0(t,e)};"requestIdleCallback"in window?window.requestIdleCallback(H,{timeout:5e3}):setTimeout(H,1e3)}render(){return!this._config||!this.hass||this._surface==="hidden"?n:n4(this.hass.config.version)?this._surface==="placeholder"?this._renderPlaceholder(this._config):this._renderPreview(this._config):i`<ha-alert alert-type="warning">
        ${v(this.hass,"card.unsupported_version",{version:L2.join(".")})}
      </ha-alert>`}_renderPlaceholder(C){let H=this.hass,e=C.entity?H.states[C.entity]:void 0,t=C.name??(e?Q(e):C.popup_id),r=D2(C).length,M=r===1?v(H,"card.cards_count_one"):v(H,"card.cards_count",{count:r});return i`
      <ha-card class="placeholder">
        <ha-tile-container>
          <ha-tile-icon
            slot="icon"
            .icon=${C.icon}
            .iconPath=${C.icon?void 0:u2}
          >
            ${C.icon||!e?n:i`<ha-state-icon
                    slot="icon"
                    .stateObj=${e}
                    .hass=${H}
                  ></ha-state-icon>`}
          </ha-tile-icon>
          <ha-tile-info slot="info">
            <span slot="primary">${t}</span>
            <span
              slot="secondary"
              class="secondary"
              title=${v(H,"card.hidden_hint",{id:C.popup_id})}
            >
              <ha-svg-icon .path=${q0}></ha-svg-icon>
              #${C.popup_id} · ${M}
            </span>
          </ha-tile-info>
        </ha-tile-container>
      </ha-card>
    `}_renderPreview(C){let H=this.hass,e=I1(C,C.entity??d2(C,H)[0]);this._previewZones??=new $1;let t=this._previewZones.update(e,H),r=U2(H,e,{entityId:e.entity,view:"root",children:[]});return i`
      <div class="surface" inert>
        <ha-dialog-header>
          <ha-icon-button
            slot="navigationIcon"
            .label=${H.localize("ui.common.close")}
            .path=${s2}
          ></ha-icon-button>
          ${G2(H,r,"title")}
        </ha-dialog-header>
        ${N2(e,t)}
      </div>
    `}};H1=W(E8),g0=new WeakMap,_0=new WeakMap,O0=new WeakMap,b0=new WeakMap,p(H1,4,"hass",P8,l1,g0),p(H1,4,"layout",T8,l1,_0),p(H1,4,"_config",k8,l1,O0),p(H1,4,"_surface",w8,l1,b0),I(H1,l1),m(l1,"styles",[z2,W2,I2,w`
      :host {
        display: block;
      }
      :host([hidden]) {
        display: none;
      }
      ha-card.placeholder {
        height: 100%;
        border-style: dashed;
        --tile-color: var(--primary-color);
        position: relative;
      }
      ha-tile-icon {
        --tile-icon-color: var(--tile-color);
      }
      .secondary {
        display: inline-flex;
        align-items: center;
        gap: var(--ha-space-1);
      }
      .secondary ha-svg-icon {
        --mdc-icon-size: 14px;
        flex: none;
      }
      .surface {
        display: flex;
        flex-direction: column;
        background: var(
          --ha-dialog-surface-background,
          var(--card-background-color, var(--ha-color-surface-default))
        );
        border-radius: var(
          --ha-dialog-border-radius,
          var(--ha-border-radius-3xl)
        );
        box-shadow: var(--dialog-box-shadow, var(--wa-shadow-l));
        overflow: hidden;
      }
    `]);customElements.get(O5)||(customElements.define(O5,l1),window.customCards=window.customCards??[],window.customCards.push({type:_5,name:v(void 0,"card.name"),description:v(void 0,"card.description"),preview:!1,documentationURL:"https://github.com/cheerpipe/more-info-popup-card"}),window.customCards.push({type:k1,name:v(void 0,"state_card.name"),description:v(void 0,"state_card.description"),preview:!0,documentationURL:"https://github.com/cheerpipe/more-info-popup-card"},{type:T1,name:v(void 0,"controls_card.name"),description:v(void 0,"controls_card.description"),preview:!0,documentationURL:"https://github.com/cheerpipe/more-info-popup-card"}),console.info("%c MORE-INFO-POPUP-CARD %c 0.17.6 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;"));export{l1 as MoreInfoPopupCard};
//# sourceMappingURL=more-info-popup-card.js.map
