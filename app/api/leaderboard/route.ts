import {NextRequest,NextResponse} from 'next/server';
import {POINTS_PER_MISSION,sanitizeCompleted,validateNickname,type LeaderboardResponse} from '@/lib/leaderboard';

export const dynamic='force-dynamic';
export const maxDuration=15;

const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NO_STORE={'Cache-Control':'no-store'};

function supabase(){
 const url=process.env.SUPABASE_URL?.trim().replace(/\/+$/,'');
 const key=process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
 if(!url||!key)return null;
 try{if(new URL(url).protocol!=='https:'&&!/^http:\/\/(127\.0\.0\.1|localhost)/.test(url))return null}catch{return null}
 return {url:url+'/rest/v1',headers:{apikey:key,...(key.startsWith('eyJ')?{Authorization:'Bearer '+key}:{}),'Content-Type':'application/json'}};
}
const timeout=()=>AbortSignal.timeout(8000);

export async function GET(req:NextRequest){
 const db=supabase();
 if(!db)return NextResponse.json({configured:false,players:[],me:null} satisfies LeaderboardResponse,{headers:NO_STORE});
 try{
  const list=await fetch(db.url+'/choco_players?select=nickname,score,completed&order=score.desc,updated_at.asc&limit=20',{headers:db.headers,signal:timeout(),cache:'no-store'});
  if(!list.ok)throw new Error('list');
  const rows=await list.json() as {nickname:string;score:number;completed:string[]}[];
  const players=rows.map(r=>({nickname:r.nickname,score:r.score,missions:r.completed.length}));
  let me:LeaderboardResponse['me']=null;
  const id=req.nextUrl.searchParams.get('id');
  if(id&&UUID.test(id)){
   const mine=await fetch(db.url+'/choco_players?select=nickname,score&id=eq.'+id,{headers:db.headers,signal:timeout(),cache:'no-store'});
   const [row]=mine.ok?await mine.json() as {nickname:string;score:number}[]:[];
   if(row){
    const ahead=await fetch(db.url+'/choco_players?select=id&score=gt.'+row.score+'&limit=1',{headers:{...db.headers,Prefer:'count=exact'},signal:timeout(),cache:'no-store'});
    const total=Number(ahead.headers.get('content-range')?.split('/')[1]);
    me={rank:(Number.isFinite(total)?total:0)+1,score:row.score,nickname:row.nickname};
   }
  }
  return NextResponse.json({configured:true,players,me} satisfies LeaderboardResponse,{headers:NO_STORE});
 }catch{
  return NextResponse.json({configured:true,players:[],me:null,error:'No se pudo cargar la tabla de posiciones.'},{status:502,headers:NO_STORE});
 }
}

export async function POST(req:NextRequest){
 const db=supabase();
 if(!db)return NextResponse.json({error:'La tabla de posiciones no está configurada.'},{status:503,headers:NO_STORE});
 try{
  const body=await req.json() as {id?:unknown;nickname?:unknown;completed?:unknown};
  if(typeof body.id!=='string'||!UUID.test(body.id))return NextResponse.json({error:'Jugador no válido.'},{status:400});
  const problem=validateNickname(body.nickname);
  if(problem)return NextResponse.json({error:problem},{status:400});
  const requested=(body.nickname as string).trim();
  // Never lower a score: merge with what is already stored (progress only grows).
  const existing=await fetch(db.url+'/choco_players?select=nickname,completed&id=eq.'+body.id,{headers:db.headers,signal:timeout(),cache:'no-store'});
  if(!existing.ok)throw new Error('lookup');
  const [prev]=await existing.json() as {nickname:string;completed:string[]}[];
  // One nickname per device: the first one saved for this player id is final.
  const nickname=prev?.nickname??requested;
  const completed=sanitizeCompleted([...(prev?.completed??[]),...sanitizeCompleted(body.completed)]);
  const res=await fetch(db.url+'/choco_players?on_conflict=id',{
   method:'POST',
   headers:{...db.headers,Prefer:'resolution=merge-duplicates,return=minimal'},
   body:JSON.stringify({id:body.id,nickname,completed,score:completed.length*POINTS_PER_MISSION,updated_at:new Date().toISOString()}),
   signal:timeout()
  });
  if(res.status===409)return NextResponse.json({error:'Ese apodo ya está en uso. Prueba con otro.'},{status:409});
  if(!res.ok)throw new Error('upsert');
  return NextResponse.json({ok:true,nickname,score:completed.length*POINTS_PER_MISSION,completed},{headers:NO_STORE});
 }catch{
  return NextResponse.json({error:'No se pudo guardar tu puntaje. Inténtalo de nuevo.'},{status:502,headers:NO_STORE});
 }
}
