import {quizzes,blocked} from './education';

export const POINTS_PER_MISSION=10;
export const MISSION_IDS=quizzes.map(q=>q.id);
export const MAX_SCORE=MISSION_IDS.length*POINTS_PER_MISSION;

export type LeaderboardEntry={nickname:string;score:number;missions:number};
export type LeaderboardResponse={configured:boolean;players:LeaderboardEntry[];me:{rank:number;score:number;nickname:string}|null;error?:string};

const BAD_WORDS=/put[oa]|mierda|mrd|verga|pendej|malparid|gonorrea|hijueputa|hp\b|cabron|culo|pene|vagina|nazi|idiota|estupid/i;

/** Returns an error message in Spanish, or null when the nickname is acceptable. */
export function validateNickname(raw:unknown):string|null{
 if(typeof raw!=='string')return 'Escribe un apodo.';
 const nick=raw.trim();
 if(nick.length<3||nick.length>16)return 'Tu apodo debe tener entre 3 y 16 caracteres.';
 if(!/^[\p{L}\p{N}_-]+$/u.test(nick))return 'Usa solo letras, números, guion o guion bajo (sin espacios).';
 if(/^\d+$/.test(nick))return 'Agrega letras a tu apodo.';
 const plain=nick.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(blocked(nick)||BAD_WORDS.test(plain))return 'Elige otro apodo, uno amable y que no sea tu nombre real.';
 return null;
}

export function sanitizeCompleted(raw:unknown):string[]{
 if(!Array.isArray(raw))return [];
 return [...new Set(raw.filter((x):x is string=>typeof x==='string'&&MISSION_IDS.includes(x)))];
}

const ANIMALS=['Jaguar','Tucan','Colibri','Rana','Manati','Guacamaya','Tortuga','Mariposa','Perezoso','Nutria'];
const TRAITS=['Veloz','Curioso','Valiente','Alegre','Sabio','Explorador','Brillante','Atento'];
export function suggestNickname(){
 const pick=<T,>(a:T[])=>a[Math.floor(Math.random()*a.length)];
 return pick(ANIMALS)+pick(TRAITS)+Math.floor(10+Math.random()*90);
}
