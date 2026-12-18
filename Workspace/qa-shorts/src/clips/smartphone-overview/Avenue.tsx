import React from 'react';

// A single simulated trace drives the marker, coordinate readout and speed.
// The street grid is schematic. Coordinates are illustrative, never a real device trace.
export const trace=(elapsed:number,duration:number)=>{
 const t=Math.max(0,Math.min(1,elapsed/duration));
 const wave=2*Math.PI*3;
 const velocity=(v:number)=>(1+.2*Math.sin(wave*v))*(1-Math.max(0,(v-.88)/.12));
 const integral=(v:number)=>{
   const u=Math.max(0,v-.88);
   const ramp=u*u/2+.2*(-u*Math.cos(wave*v)/wave+(Math.sin(wave*v)-Math.sin(wave*.88))/(wave*wave));
   return v+.2*(1-Math.cos(wave*v))/wave-ramp/.12;
 };
 const p=integral(t)/integral(1);
 const speed=t===1?0:Math.max(1,Math.round(velocity(t)*241*30*2.23694/(duration*integral(1))));
 return {p,speed,street:Math.round(63-3*p),lat:(40.76708-.0019*p).toFixed(6),lon:(-73.97119-.00139*p).toFixed(6),stop:t===1};
};
const ink='#172e4c',blue='#1854cf',green='#08785d',gray='#586d88';
export function Avenue({elapsed,duration,q}:{elapsed:number,duration:number,q:number}){
 const {p,speed,street,lat,lon,stop}=trace(elapsed,duration);
 const cycle=Math.max(0,elapsed)%48;
 const y=59+p*158, x=384;
 const tone=stop?'#ce3945':green;
 return <>
 <text x="0" y="20" fontWeight="bold" fontSize="21" fill={ink}>Location</text>
 <text x="277" y="20" fontWeight="bold" fontSize="21" fill={ink}>Device Map</text>
 <text x="251" y="19" fontSize="13" textAnchor="end" fontWeight="bold" fill={green}>Live Tracking · On</text>
 <text x="540" y="19" textAnchor="end" fill={gray} fontSize="12">Demo route</text>
 <rect y="32" width="252" height="76" fill="#edf3ff" rx="10"/>
 <g fontSize="14" fontWeight="bold" fill={gray}>
 <text x="12" y="54">Speed</text><text x="137" y="54">Heading</text>
 <text x="12" y="88" fill={blue} fontSize="24">{speed} mph</text>
 <text x="137" y="88" fill={blue} fontSize="20">209° SSW</text>
 </g>
 <g fontWeight="bold" fill={ink}>
 <text x="1" y="136" fontSize="18">5th Ave near E {street}{street===63?'rd':street===62?'nd':street===61?'st':'th'} St</text>
 <text x="1" y="158" fontSize="16" fill={gray}>New York, NY, USA</text>
 <text x="1" y="187" fill={blue} fontSize="17" style={{fontVariantNumeric:'tabular-nums'}}>{lat}, {lon}</text>
 <rect y="204" width="116" height="37" rx="19" fill={green}/>
 <circle cx="19" cy="222" r="8" fill="none" stroke="white" strokeWidth="2"/>
 <path d="M19 216v6l4 3" stroke="white" strokeWidth="2" fill="none"/>
 <text x="35" y="229" fill="white" fontSize="18">0m {Math.floor(cycle/30)}s</text>
 <rect x="123" y="204" width="129" height="37" rx="19" fill={tone}/>
 <text x="187" y="229" fill="white" textAnchor="middle" fontSize="18">{stop?'Stopped':'Moving'}</text>
 </g>
 <rect x="273" y="32" width="267" height="216" rx="10" fill="#ebe4d8"/>
 <rect x="273" y="32" width="98" height="216" rx="10" fill="#b1dca5"/>
 <path d="M296 34C361 90 265 118 340 165S304 203 306 245" fill="none" stroke="#f6f2cd" strokeWidth="5"/>
 {[0,1,2,3].map(j=><g key={j}>
 <path d={`M394 ${59+j*158/3}h146`} stroke="#fff" strokeWidth="26"/>
 <text x="439" y={64+j*158/3} fontSize="15" fontWeight="bold" fill={street===63-j?blue:gray}>{['E 63rd St','E 62nd St','E 61st St','E 60th St'][j]}</text>
 </g>)}
 <path d="M384 32V248" stroke="white" strokeWidth="29"/>
 <text x="286" y="120" fontSize="16" fill="#245936" fontWeight="bold">Central</text>
 <text x="286" y="140" fontSize="16" fill="#245936" fontWeight="bold">Park</text>
 <text transform="translate(422 173) rotate(-90)" fontSize="15" fontWeight="bold" fill={ink}>5th Ave</text>
 <path d={`M384 59V${y}`} stroke={blue} strokeWidth="5" strokeLinecap="round"/>
 <circle cx={x} cy={y} r={18+12*cycle/48} fill="none" stroke={blue} strokeWidth="2" opacity={1-cycle/48}/>
 <circle cx={x} cy={y} r="17" fill={blue} stroke="white" strokeWidth="2"/>
 <rect x={x-6} y={y-11} width="12" height="22" rx="2" fill="white"/>
 <rect x={x-4} y={y-9} width="8" height="15" rx="1" fill={blue}/>
 <circle cx={x-13} cy={y-12} r="6" fill={tone} stroke="white" strokeWidth="1.7"/>
 {q>=9&&<rect x="-2" y={q===9?165:q===10?113:q===11?31:201} width={256} height={q===11?78:q===10?50:q===9?30:43} rx="9" stroke="#3378e5" strokeWidth="2" fill="none" opacity={.55+.4*Math.cos(cycle/11)}/>}
 </>;
}
