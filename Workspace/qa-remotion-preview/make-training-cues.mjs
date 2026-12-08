import {mkdirSync, writeFileSync} from 'node:fs';
import {trainingChapters} from './src/qa-training-story.js';

const sampleRate=24000;
const duration=300;
const samples=new Float32Array(sampleRate*duration);

function cue(start,length,fromHz,toHz,gain){
  const offset=Math.round(start*sampleRate);
  const count=Math.round(length*sampleRate);
  let phase=0;
  for(let i=0;i<count&&offset+i<samples.length;i++){
    const position=i/count;
    const envelope=Math.min(1,position*16)*(1-position)**3;
    const frequency=fromHz+(toHz-fromHz)*position;
    phase+=frequency*2*Math.PI/sampleRate;
    samples[offset+i]+=gain*envelope*(Math.sin(phase)+.17*Math.sin(2*phase));
  }
}

for(const [index,chapter] of trainingChapters.entries()){
  const end=trainingChapters[index+1]?.start??duration;
  if(index>0)cue(chapter.start+.04,.34,320,610,.033);
  for(let beat=0;beat<chapter.beats.length;beat++){
    const start=chapter.start+(end-chapter.start)*beat/chapter.beats.length;
    if(beat>0)cue(start+.1,.13,580,435,.022);
    if(['chat','grid','daily'].includes(chapter.mode))cue(start+.62,.1,710,540,.017);
  }
}

const wave=Buffer.alloc(44+samples.length*2);
wave.write('RIFF');
wave.writeUInt32LE(wave.length-8,4);
wave.write('WAVEfmt ',8);
wave.writeUInt32LE(16,16);
wave.writeUInt16LE(1,20);
wave.writeUInt16LE(1,22);
wave.writeUInt32LE(sampleRate,24);
wave.writeUInt32LE(sampleRate*2,28);
wave.writeUInt16LE(2,32);
wave.writeUInt16LE(16,34);
wave.write('data',36);
wave.writeUInt32LE(samples.length*2,40);
for(const [i,sample] of samples.entries())wave.writeInt16LE(Math.round(sample*32767),44+i*2);
mkdirSync(new URL('./out/',import.meta.url),{recursive:true});
writeFileSync(new URL('./out/qa-training-cues.wav',import.meta.url),wave);
