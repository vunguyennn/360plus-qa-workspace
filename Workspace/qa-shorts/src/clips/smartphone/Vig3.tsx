import React from 'react';
import { C, Ic, Label, Badge } from './art';
import { HP, Au, Chip, Laptop, GptApp, App, Win, winW, winH, lerp, prog } from './web';

/* ChatGPT: the Academy project lives there, not on the 360 Plus site. */
export const GptProject: React.FC<HP> = ({ t, u }) => {
  const inP = u > 0.5;
  const c = u < 0.5 ? { x: lerp(520, 190, prog(u, 0.1, 0.4)), y: lerp(280, 190, prog(u, 0.1, 0.4)), tap: prog(u, 0.4, 0.5) } : null;
  return (
    <g>
      <g transform="translate(86 96)"><g style={{ transform: `translateY(${Math.sin(t / 26) * 4}px)` }}><Laptop x={0} y={0}><GptApp hi={1} inProject={inP} cur={c} /></Laptop></g></g>
      <Au u={u} at={0.02} dy={-14}><Chip x={400} y={24} mid text="Trong ChatGPT" icon="chat" size={32} fill={C.primary} color="#fff" /></Au>
      <Au u={u} at={0.5} dy={14}><Chip x={400} y={528} mid text="Project 360 Plus QA Academy" icon="folder" size={27} fill="#fff" stroke={C.line} /></Au>
    </g>
  );
};
export const GptCompare: React.FC<HP> = ({ t, u }) => {
  const s = 0.56;
  const y = 110;
  return (
    <g>
      <Au u={u} at={0.02} dy={-14}><Chip x={400} y={24} mid text="Hai nơi khác nhau" icon="swap" size={30} fill={C.hookKey} color={C.ink} /></Au>
      <Au u={u} at={0.1} dx={-30}><Win x={20} y={y} s={s} r={-1.5} label="ChatGPT"><GptApp hi={1} inProject /></Win></Au>
      <Au u={u} at={0.35} dx={30}><Win x={800 - winW(s) - 20} y={y} s={s} r={1.5} label="Trang 360 Plus"><App view="list" hi={-1} dim /></Win></Au>
      <Au u={u} at={0.45} sc={0.4}><Badge x={20 + winW(s) - 18} y={y + 8} n="check" r={28} /></Au>
      <Au u={u} at={0.7} sc={0.4}><Badge x={800 - 20 - 14} y={y + 8} n="x" r={28} fill={C.coral} /></Au>
      <Au u={u} at={0.45} dy={14}><Chip x={20 + winW(s) / 2} y={y + winH(s) + 70} mid text="Project của ChatGPT" icon="folder" size={26} fill={C.okBg} color={C.ok} /></Au>
      <Au u={u} at={0.7} dy={14}><Chip x={800 - 20 - winW(s) / 2} y={y + winH(s) + 70} mid text="Không phải ở đây" icon="x" size={26} fill={C.coralBg} color={C.coral} /></Au>
    </g>
  );
};
export { Label };
