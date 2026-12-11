'use strict';

// ---------- Biblioteca de ejercicios ----------
// [id, nombre, patrón, equipo, músculo principal, secundarios, tipo]
const LIB=[
 ['sentadilla','Sentadilla con barra','cuad_c','barra','Cuádriceps',['Glúteos','Core']],
 ['prensa','Prensa de piernas','cuad_c','maquina','Cuádriceps',['Glúteos']],
 ['sent_goblet','Sentadilla goblet','cuad_c','mancuerna','Cuádriceps',['Glúteos']],
 ['sent_aire','Sentadilla libre','cuad_c','corporal','Cuádriceps',['Glúteos']],
 ['extension','Extensión de cuádriceps','cuad_a','maquina','Cuádriceps',[]],
 ['sent_bulg','Sentadilla búlgara','cuad_a','mancuerna','Cuádriceps',['Glúteos']],
 ['estocada','Estocadas caminando','cuad_a','mancuerna','Cuádriceps',['Glúteos']],
 ['estocada_c','Estocadas','cuad_a','corporal','Cuádriceps',['Glúteos']],
 ['pesomuerto','Peso muerto','femoral_c','barra','Femorales',['Glúteos','Espalda']],
 ['rumano','Peso muerto rumano','femoral_c','barra','Femorales',['Glúteos']],
 ['rumano_m','Peso muerto rumano con mancuernas','femoral_c','mancuerna','Femorales',['Glúteos']],
 ['pm_1p','Peso muerto a una pierna','femoral_c','corporal','Femorales',['Glúteos']],
 ['curl_fem','Curl femoral acostado','femoral_a','maquina','Femorales',[]],
 ['curl_fem_s','Curl femoral sentado','femoral_a','maquina','Femorales',[]],
 ['puente_1p','Puente de glúteo a una pierna','femoral_a','corporal','Glúteos',['Femorales']],
 ['hip_thrust','Hip thrust','gluteo','barra','Glúteos',['Femorales']],
 ['hip_thrust_m','Hip thrust con mancuerna','gluteo','mancuerna','Glúteos',['Femorales']],
 ['puente','Puente de glúteo','gluteo','corporal','Glúteos',[]],
 ['banca','Press de banca','pecho_c','barra','Pecho',['Tríceps','Hombros']],
 ['banca_m','Press de banca con mancuernas','pecho_c','mancuerna','Pecho',['Tríceps','Hombros']],
 ['flexiones','Flexiones de brazos','pecho_c','corporal','Pecho',['Tríceps','Hombros']],
 ['inclinado','Press inclinado con mancuernas','pecho_a','mancuerna','Pecho',['Hombros']],
 ['cruce','Cruce de poleas','pecho_a','polea','Pecho',[]],
 ['aperturas','Aperturas con mancuernas','pecho_a','mancuerna','Pecho',[]],
 ['flex_pies','Flexiones con pies elevados','pecho_a','corporal','Pecho',['Hombros']],
 ['jalon','Jalón al pecho','espalda_v','polea','Espalda',['Bíceps']],
 ['dominadas','Dominadas','espalda_v','corporal','Espalda',['Bíceps']],
 ['pullover_m','Pullover con mancuerna','espalda_v','mancuerna','Espalda',['Pecho']],
 ['remo_barra','Remo con barra','espalda_h','barra','Espalda',['Bíceps']],
 ['remo_polea','Remo sentado en polea','espalda_h','polea','Espalda',['Bíceps']],
 ['remo_m','Remo con mancuerna','espalda_h','mancuerna','Espalda',['Bíceps']],
 ['remo_inv','Remo invertido','espalda_h','corporal','Espalda',['Bíceps']],
 ['militar','Press militar','hombro_c','barra','Hombros',['Tríceps']],
 ['press_hm','Press de hombros con mancuernas','hombro_c','mancuerna','Hombros',['Tríceps']],
 ['pike','Flexiones pike','hombro_c','corporal','Hombros',['Tríceps']],
 ['vuelos','Elevaciones laterales','hombro_a','mancuerna','Hombros',[]],
 ['face_pull','Face pull','hombro_a','polea','Hombros',['Espalda']],
 ['pajaros','Pájaros (deltoides posterior)','hombro_a','mancuerna','Hombros',['Espalda']],
 ['curl_barra','Curl con barra','biceps','barra','Bíceps',[]],
 ['curl_m','Curl con mancuernas','biceps','mancuerna','Bíceps',[]],
 ['martillo','Curl martillo','biceps','mancuerna','Bíceps',[]],
 ['chin','Dominadas supinas','biceps','corporal','Bíceps',['Espalda']],
 ['triceps_polea','Extensión de tríceps en polea','triceps','polea','Tríceps',[]],
 ['frances','Press francés','triceps','barra','Tríceps',[]],
 ['triceps_m','Extensión de tríceps con mancuerna','triceps','mancuerna','Tríceps',[]],
 ['fondos','Fondos en banco','triceps','corporal','Tríceps',['Pecho']],
 ['gemelo_maq','Gemelos en máquina','gemelo','maquina','Gemelos',[]],
 ['gemelo_m','Elevación de talones con mancuernas','gemelo','mancuerna','Gemelos',[]],
 ['gemelo_c','Elevación de talones','gemelo','corporal','Gemelos',[]],
 ['plancha','Plancha','core','corporal','Core',[],'seg'],
 ['crunch_polea','Crunch en polea','core','polea','Core',[]],
 ['elev_piernas','Elevación de piernas colgado','core','corporal','Core',[]],
];
// Más ejercicios (van después para no cambiar lo que elige el generador)
const LIB2=[
 // Pecho
 ['banca_incl','Press inclinado con barra','pecho_a','barra','Pecho',['Hombros','Tríceps']],
 ['banca_decl','Press declinado con barra','pecho_a','barra','Pecho',['Tríceps']],
 ['press_maq','Press de pecho en máquina','pecho_c','maquina','Pecho',['Tríceps']],
 ['press_smith','Press de banca en Smith','pecho_c','maquina','Pecho',['Tríceps','Hombros']],
 ['press_incl_maq','Press inclinado en máquina','pecho_a','maquina','Pecho',['Hombros']],
 ['pec_deck','Aperturas en máquina (pec deck)','pecho_a','maquina','Pecho',[]],
 ['cruce_bajo','Cruce de poleas de abajo hacia arriba','pecho_a','polea','Pecho',['Hombros']],
 ['aperturas_incl','Aperturas inclinadas con mancuernas','pecho_a','mancuerna','Pecho',['Hombros']],
 ['fondos_par','Fondos en paralelas','pecho_a','corporal','Pecho',['Tríceps','Hombros']],
 ['flex_abiertas','Flexiones abiertas','pecho_a','corporal','Pecho',['Hombros']],
 // Espalda
 ['jalon_cerrado','Jalón al pecho agarre cerrado','espalda_v','polea','Espalda',['Bíceps']],
 ['jalon_neutro','Jalón agarre neutro','espalda_v','polea','Espalda',['Bíceps']],
 ['dom_asist','Dominadas asistidas en máquina','espalda_v','maquina','Espalda',['Bíceps']],
 ['pullover_polea','Pullover en polea alta','espalda_v','polea','Espalda',[]],
 ['remo_t','Remo en T','espalda_h','barra','Espalda',['Bíceps']],
 ['remo_pendlay','Remo Pendlay','espalda_h','barra','Espalda',['Bíceps']],
 ['remo_maq','Remo en máquina','espalda_h','maquina','Espalda',['Bíceps']],
 ['remo_incl_m','Remo con mancuernas en banco inclinado','espalda_h','mancuerna','Espalda',['Bíceps','Hombros']],
 ['remo_unilat_polea','Remo a una mano en polea','espalda_h','polea','Espalda',['Bíceps']],
 ['dom_lastre','Dominadas con lastre','espalda_v','mancuerna','Espalda',['Bíceps']],
 // Trapecio y lumbares
 ['encog_barra','Encogimientos con barra','x','barra','Trapecio',[]],
 ['encog_m','Encogimientos con mancuernas','x','mancuerna','Trapecio',[]],
 ['hiperext','Hiperextensiones','x','corporal','Lumbares',['Glúteos','Femorales']],
 ['superman','Superman','x','corporal','Lumbares',['Glúteos']],
 ['buenos_dias','Buenos días con barra','femoral_c','barra','Femorales',['Lumbares','Glúteos']],
 ['rack_pull','Rack pull','x','barra','Espalda',['Trapecio','Glúteos']],
 // Hombros
 ['arnold','Press Arnold','hombro_c','mancuerna','Hombros',['Tríceps']],
 ['press_h_maq','Press de hombros en máquina','hombro_c','maquina','Hombros',['Tríceps']],
 ['push_press','Push press','hombro_c','barra','Hombros',['Tríceps','Cuádriceps']],
 ['lat_polea','Elevación lateral en polea','hombro_a','polea','Hombros',[]],
 ['lat_maq','Elevaciones laterales en máquina','hombro_a','maquina','Hombros',[]],
 ['frontales','Elevaciones frontales','hombro_a','mancuerna','Hombros',[]],
 ['menton','Remo al mentón','hombro_a','barra','Hombros',['Trapecio']],
 ['rev_pec_deck','Pájaros en máquina (pec deck invertido)','hombro_a','maquina','Hombros',['Espalda']],
 ['pajaros_polea','Pájaros en polea','hombro_a','polea','Hombros',['Espalda']],
 // Bíceps
 ['scott','Curl en banco Scott','biceps','barra','Bíceps',[]],
 ['curl_z','Curl con barra Z','biceps','barra','Bíceps',[]],
 ['curl_polea','Curl en polea baja','biceps','polea','Bíceps',[]],
 ['curl_soga','Curl martillo en polea con soga','biceps','polea','Bíceps',['Antebrazos']],
 ['curl_conc','Curl concentrado','biceps','mancuerna','Bíceps',[]],
 ['curl_incl','Curl inclinado con mancuernas','biceps','mancuerna','Bíceps',[]],
 ['curl_maq','Curl de bíceps en máquina','biceps','maquina','Bíceps',[]],
 // Tríceps
 ['triceps_soga','Extensión de tríceps con soga','triceps','polea','Tríceps',[]],
 ['triceps_cabeza','Extensión de tríceps sobre la cabeza en polea','triceps','polea','Tríceps',[]],
 ['press_cerrado','Press de banca agarre cerrado','triceps','barra','Tríceps',['Pecho']],
 ['patada','Patada de tríceps','triceps','mancuerna','Tríceps',[]],
 ['triceps_maq','Tríceps en máquina','triceps','maquina','Tríceps',[]],
 ['flex_diamante','Flexiones diamante','triceps','corporal','Tríceps',['Pecho']],
 // Cuádriceps
 ['sent_frontal','Sentadilla frontal','cuad_c','barra','Cuádriceps',['Glúteos','Core']],
 ['hack','Sentadilla hack','cuad_c','maquina','Cuádriceps',['Glúteos']],
 ['sent_smith','Sentadilla en Smith','cuad_c','maquina','Cuádriceps',['Glúteos']],
 ['pendulo','Sentadilla péndulo','cuad_c','maquina','Cuádriceps',['Glúteos']],
 ['step_up','Subidas al cajón con mancuernas','cuad_a','mancuerna','Cuádriceps',['Glúteos']],
 ['estocada_barra','Estocadas con barra','cuad_a','barra','Cuádriceps',['Glúteos']],
 ['sent_sumo_m','Sentadilla sumo con mancuerna','cuad_a','mancuerna','Cuádriceps',['Aductores','Glúteos']],
 ['pistol','Sentadilla a una pierna (pistol)','cuad_a','corporal','Cuádriceps',['Glúteos']],
 ['sent_salto','Sentadilla con salto','cuad_a','corporal','Cuádriceps',['Glúteos','Gemelos']],
 ['silla','Sentadilla isométrica en la pared','cuad_a','corporal','Cuádriceps',[],'seg'],
 // Femorales y glúteos
 ['pm_sumo','Peso muerto sumo','femoral_c','barra','Glúteos',['Femorales','Aductores']],
 ['pm_hex','Peso muerto con barra hexagonal','femoral_c','barra','Cuádriceps',['Glúteos','Femorales']],
 ['curl_fem_pie','Curl femoral de pie','femoral_a','maquina','Femorales',[]],
 ['nordico','Curl nórdico','femoral_a','corporal','Femorales',[]],
 ['rumano_1p_m','Peso muerto rumano a una pierna con mancuerna','femoral_a','mancuerna','Femorales',['Glúteos']],
 ['hip_maq','Hip thrust en máquina','gluteo','maquina','Glúteos',['Femorales']],
 ['patada_polea','Patada de glúteo en polea','gluteo','polea','Glúteos',[]],
 ['abductora','Abductores en máquina','x','maquina','Glúteos',[]],
 ['aductora','Aductores en máquina','x','maquina','Aductores',[]],
 ['swing','Swing con pesa rusa','gluteo','mancuerna','Glúteos',['Femorales','Core']],
 ['puente_barra','Puente de glúteo con barra','gluteo','barra','Glúteos',['Femorales']],
 // Gemelos
 ['gemelo_sent','Gemelos sentado en máquina','gemelo','maquina','Gemelos',[]],
 ['gemelo_prensa','Gemelos en prensa','gemelo','maquina','Gemelos',[]],
 ['gemelo_1p','Elevación de talones a una pierna','gemelo','corporal','Gemelos',[]],
 // Core
 ['crunch','Abdominales crunch','core','corporal','Core',[]],
 ['rueda','Rueda abdominal','core','corporal','Core',[]],
 ['plancha_lat','Plancha lateral','core','corporal','Core',[],'seg'],
 ['russian','Giros rusos','core','corporal','Core',[]],
 ['dead_bug','Dead bug','core','corporal','Core',[]],
 ['elev_piernas_suelo','Elevación de piernas acostado','core','corporal','Core',[]],
 ['hollow','Hollow hold','core','corporal','Core',[],'seg'],
 ['escaladores','Escaladores (mountain climbers)','core','corporal','Core',['Hombros']],
 ['crunch_maq','Abdominales en máquina','core','maquina','Core',[]],
 ['lenador','Leñador en polea','core','polea','Core',[]],
 ['pallof','Press Pallof','core','polea','Core',[]],
 // Antebrazos y cuerpo completo
 ['curl_muneca','Curl de muñeca','x','mancuerna','Antebrazos',[]],
 ['curl_inverso','Curl inverso con barra','x','barra','Antebrazos',['Bíceps']],
 ['granjero','Paseo del granjero','x','mancuerna','Antebrazos',['Trapecio','Core'],'seg'],
 ['cargada','Cargada de potencia','x','barra','Cuádriceps',['Glúteos','Trapecio','Espalda']],
 ['thruster','Thruster con mancuernas','x','mancuerna','Cuádriceps',['Hombros','Glúteos']],
 ['burpees','Burpees','x','corporal','Cuádriceps',['Pecho','Core']],
];
const EX={};[...LIB,...LIB2].forEach(([id,n,slot,eq,m,sec,t])=>EX[id]={id,n,slot,eq,m,sec:sec||[],seg:t==='seg'});
const MUSC=['Pecho','Espalda','Hombros','Bíceps','Tríceps','Cuádriceps','Femorales','Glúteos','Gemelos','Core','Trapecio','Lumbares','Aductores','Antebrazos'];
function registrarPropio(c){EX[c.id]={id:c.id,n:c.n,slot:'x',eq:c.eq,m:c.m,sec:[],seg:!!c.seg,propio:true}}
const EQUIPOS={gimnasio:['barra','mancuerna','maquina','polea','corporal'],mancuernas:['mancuerna','corporal'],casa:['corporal']};
const INC={barra:2.5,maquina:5,polea:2.5,mancuerna:2,corporal:0};
const EQN={barra:'Barra',mancuerna:'Mancuernas',maquina:'Máquina',polea:'Polea',corporal:'Peso corporal'};
const OBJ={fuerza:'Fuerza',musculo:'Ganar músculo',general:'Estar en forma'};
const EQT={gimnasio:'Gimnasio',mancuernas:'Solo mancuernas',casa:'Sin equipo'};
const NIV={principiante:'Principiante',intermedio:'Intermedio',avanzado:'Avanzado'};

// ---------- Generador de plan ----------
const T={
 fullA:[['cuad_c',0],['pecho_c',0],['espalda_h',0],['hombro_a',0],['biceps',0],['core',0]],
 fullB:[['femoral_c',1],['hombro_c',0],['espalda_v',0],['pecho_a',0],['triceps',0],['gemelo',0]],
 fullC:[['gluteo',0],['pecho_c',1],['espalda_h',1],['cuad_a',0],['hombro_a',1],['core',1]],
 torso:[['pecho_c',0],['espalda_h',0],['hombro_c',0],['espalda_v',0],['biceps',0],['triceps',0]],
 piernas:[['cuad_c',0],['femoral_c',1],['cuad_a',0],['femoral_a',0],['gemelo',0],['core',0]],
 empuje:[['pecho_c',0],['hombro_c',0],['pecho_a',0],['hombro_a',0],['triceps',0],['triceps',1]],
 tiron:[['espalda_v',0],['espalda_h',0],['espalda_h',1],['hombro_a',1],['biceps',0],['biceps',1]],
};
const SPLITS={
 2:[['fullA',0,'Cuerpo completo A'],['fullB',0,'Cuerpo completo B']],
 3:[['fullA',0,'Cuerpo completo A'],['fullB',0,'Cuerpo completo B'],['fullC',0,'Cuerpo completo C']],
 4:[['torso',0,'Torso A'],['piernas',0,'Piernas A'],['torso',1,'Torso B'],['piernas',1,'Piernas B']],
 5:[['empuje',0,'Empuje'],['tiron',0,'Tirón'],['piernas',0,'Piernas A'],['torso',1,'Torso'],['piernas',1,'Piernas B']],
 6:[['empuje',0,'Empuje A'],['tiron',0,'Tirón A'],['piernas',0,'Piernas A'],['empuje',1,'Empuje B'],['tiron',1,'Tirón B'],['piernas',1,'Piernas B']],
};
const PAR={
 fuerza:{c:{s:4,min:4,max:6,rest:180},a:{s:3,min:8,max:10,rest:90}},
 musculo:{c:{s:3,min:6,max:10,rest:120},a:{s:3,min:10,max:12,rest:75}},
 general:{c:{s:3,min:8,max:12,rest:90},a:{s:2,min:12,max:15,rest:60}},
};
function params(id){
  const p=S.perfil||{objetivo:'musculo',nivel:'intermedio'};const ex=EX[id];
  if(ex.seg)return{s:3,min:30,max:60,rest:60};
  const comp=/_c$/.test(ex.slot);const x={...PAR[p.objetivo][comp?'c':'a']};
  if(p.nivel==='principiante')x.s=Math.max(2,x.s-1);
  if(p.nivel==='avanzado'&&comp)x.s+=1;
  return x;
}
function elegirEj(slot,v,eqs,usados){
  const c=Object.values(EX).filter(e=>e.slot===slot&&eqs.includes(e.eq));
  for(let k=0;k<c.length;k++){const e=c[(v+k)%c.length];if(!usados.has(e.id))return e.id}
  return null;
}
function generar(p){
  const eqs=EQUIPOS[p.equipo];
  return SPLITS[p.dias].map(([key,off,nombre])=>{
    const usados=new Set(),ej=[];
    for(const [slot,v] of T[key]){const id=elegirEj(slot,v+off,eqs,usados);if(!id)continue;usados.add(id);ej.push({id,...params(id)})}
    return {id:uid(),nombre,ej};
  });
}

// ---------- Utilidades ----------
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>(Math.round(n*100)/100).toLocaleString('es-AR');
const num=v=>{const x=parseFloat(String(v??'').replace(',','.'));return isFinite(x)?x:null};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const hms=s=>s>=3600?Math.floor(s/3600)+':'+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'):mmss(s);
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const fecha=iso=>new Date(iso).toLocaleDateString('es-AR',{day:'2-digit',month:'2-digit',year:'numeric'});
const e1=(kg,r)=>r<=1?kg:kg*(1+r/30);
const fmtSet=(s,ex)=>(!s.kg&&ex?.eq==='corporal')?`${s.reps}${ex.seg?' s':' reps'}`:`${fmt(s.kg)}×${s.reps}`;
const duracion=r=>Math.max(5,Math.round(r.ej.reduce((t,e)=>t+e.s*(45+e.rest),0)/60));
function inicioSemana(d=new Date()){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
let toastT;function toast(t){const el=$('#toast');el.textContent=t;el.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>el.hidden=true,3200)}

// ---------- Guardado ----------
const LS_KEY='hierro:v1',LS_ACT='hierro:activa',LS_TAB='hierro:tab',LS_COM='hierro:comidas',LS_METAS='hierro:metas',LS_ALIM='hierro:alimentos',LS_NUT='hierro:nutricion';
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem(k)}catch{}}};
// Alimentos propios y comidas frecuentes (acepta el formato viejo, que era solo una lista)
const alimDe=a=>Array.isArray(a)?{alimProp:a,favs:[]}:{alimProp:a?.lista||[],favs:a?.favs||[]};
const store={
  modo:'local',db:null,base:null,cola:{},
  async init(){
    if(!window.claude?.use)return;
    try{
      const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
      if(!db||!user)return;
      const id=await user.id();if(!id)return;
      this.db=db;this.base='data/users/'+id;this.modo='db';
    }catch(e){}
  },
  perfilRef(){return this.db.doc(this.base+'/perfil')},
  rutinasRef(){return this.db.doc(this.base+'/rutinas')},
  sesCol(){return this.perfilRef().collection('sesiones')},
  async cargar(){
    if(this.modo!=='db'){const d=ls.get(LS_KEY)||{};return{perfil:d.perfil||null,rutinas:d.rutinas||[],custom:d.custom||[],sesiones:d.sesiones||[],...alimDe(ls.get(LS_ALIM)),nut:ls.get(LS_NUT)?.nut||null,pesos:ls.get(LS_NUT)?.pesos||[],medidas:ls.get(LS_NUT)?.medidas||[],carreras:ls.get(LS_NUT)?.carreras||[],runPlan:ls.get(LS_NUT)?.runPlan||null}}
    const lim=p=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r({code:'timeout'}),10000))]);
    const [p,r,s,a,nu]=await lim(Promise.all([this.perfilRef().get(),this.rutinasRef().get(),this.sesCol().orderBy('fecha','desc').limit(1000).get(),this.alimRef().get(),this.nutRef().get()]));
    return{perfil:p.exists?p.data():null,rutinas:r.exists?(r.data().lista||[]):[],custom:r.exists?(r.data().custom||[]):[],sesiones:s.docs.map(d=>d.data()),...alimDe(a.exists?a.data():null),
      nut:nu.exists?(nu.data().nut||null):null,pesos:nu.exists?(nu.data().pesos||[]):[],medidas:nu.exists?(nu.data().medidas||[]):[],carreras:nu.exists?(nu.data().carreras||[]):[],runPlan:nu.exists?(nu.data().runPlan||null):null};
  },
  encolar(k,fn){
    const n=(this.cola[k]||Promise.resolve()).then(fn).catch(e=>{console.error(e);toast(e?.code==='quota_exceeded'?'Se llenó el espacio: borrá entrenamientos viejos desde Progreso.':'No se pudo guardar. Revisá la conexión y volvé a intentar.')});
    return this.cola[k]=n;
  },
  local(){ls.set(LS_KEY,{perfil:S.perfil,rutinas:S.rutinas,custom:S.custom,sesiones:S.sesiones})},
  clon:v=>JSON.parse(JSON.stringify(v)),
  perfil(){if(this.modo!=='db')return this.local();const v=this.clon(S.perfil);return this.encolar('perfil',()=>this.perfilRef().set(v))},
  rutinas(){if(this.modo!=='db')return this.local();const v=this.clon(S.rutinas),c=this.clon(S.custom);return this.encolar('rutinas',()=>this.rutinasRef().set({lista:v,custom:c}))},
  addSesion(x){if(this.modo!=='db')return this.local();const v=this.clon(x);return this.encolar('s'+x.id,()=>this.sesCol().doc(x.id).set(v))},
  delSesion(id){if(this.modo!=='db')return this.local();return this.encolar('s'+id,()=>this.sesCol().doc(id).delete())},
  comCol(){return this.perfilRef().collection('comidas')},
  alimRef(){return this.db.doc(this.base+'/alimentos')},
  nutRef(){return this.db.doc(this.base+'/nutricion')},
  nutri(){const v=this.clon({nut:S.nut,pesos:S.pesos,medidas:S.medidas,carreras:S.carreras,runPlan:S.runPlan});if(this.modo!=='db')return ls.set(LS_NUT,v);return this.encolar('nut',()=>this.nutRef().set(v))},
  async comidasDesde(dia){
    if(this.modo!=='db')return(ls.get(LS_COM)||[]).filter(c=>c.dia>=dia);
    const s=await this.comCol().where('dia','>=',dia).get();return s.docs.map(d=>d.data());
  },
  alimentos(){const v=this.clon({lista:S.alimProp,favs:S.favs});if(this.modo!=='db')return ls.set(LS_ALIM,v);return this.encolar('alim',()=>this.alimRef().set(v))},
  async comidasDia(dia){
    if(this.modo!=='db')return(ls.get(LS_COM)||[]).filter(c=>c.dia===dia);
    const s=await this.comCol().where('dia','==',dia).get();return s.docs.map(d=>d.data());
  },
  addComida(c){if(this.modo!=='db'){const a=ls.get(LS_COM)||[];a.push(c);ls.set(LS_COM,a);return}const v=this.clon(c);return this.encolar('c'+c.id,()=>this.comCol().doc(c.id).set(v))},
  delComida(id){if(this.modo!=='db'){ls.set(LS_COM,(ls.get(LS_COM)||[]).filter(c=>c.id!==id));return}return this.encolar('c'+id,()=>this.comCol().doc(id).delete())},
};
let rutT;function guardarRutinas(){clearTimeout(rutT);rutT=setTimeout(()=>store.rutinas(),700)}

// ---------- Estado ----------
const S={cargando:true,error:false,tab:ls.get(LS_TAB)||'hoy',activa:ls.get(LS_ACT),perfil:null,rutinas:[],custom:[],sesiones:[],
  rest:null,confirm:null,pick:null,resumen:null,regen:false,elegida:null,progEx:null,abierta:null,borrador:null,
  com:{dia:'',lista:[],cargado:null,cargando:false},alQ:'',sel:null,plato:{tipo:'Almuerzo',items:[],nombre:''},nuevoAlim:false,alimProp:[],metaEdit:false,nut:null,pesos:[],nutEdit:false,hist:null,medidas:[],carreras:[],runForm:false,runPlan:null,verRun:false,runObjEdit:false,favs:[],recientes:ls.get('hierro:recientes')||[],comRec:[]};

// ---------- Lógica de entrenamiento ----------
// Tipos de serie: C calentamiento, A aproximación, E efectiva (solo las efectivas cuentan para el progreso)
const TIPO={C:'Calentamiento',A:'Aproximación',E:'Efectiva'};
const tipo=s=>s.t||'E';
const fmtSetT=(s,ex)=>(tipo(s)==='E'?'':tipo(s)+' ')+fmtSet(s,ex);
const nE=(e,j)=>e.sets.slice(0,j+1).filter(s=>tipo(s)==='E').length;
function inicioDia(d){const x=new Date(d);x.setHours(0,0,0,0);return x}
function haceDias(iso){const d=Math.round((inicioDia(new Date())-inicioDia(new Date(iso)))/864e5);return d<=0?'hoy':d===1?'ayer':`hace ${d} días`}
function ultimaVez(id){for(const s of S.sesiones){const e=s.ej.find(x=>x.id===id&&x.sets.length);if(e)return{fecha:s.fecha,sets:e.sets}}return null}
// Doble progresión: si llegaste al tope de reps, sube el peso y vuelve al mínimo; si no, mismo peso y +1 rep.
function nuevoEj(e){
  const ex=EX[e.id],inc=INC[ex.eq],u=ultimaVez(e.id),base={id:e.id,min:e.min,max:e.max,rest:e.rest},est=!!u&&estancado(e.id);
  if(!u)return{...base,ultima:null,obj:null,sube:false,
    txt:ex.eq==='corporal'?'Primera vez: hacé las repeticiones con buena técnica. La próxima te digo cuánto mejorar.':`Primera vez: elegí un peso con el que llegues a ${e.min}–${e.max} reps. La próxima te digo cuánto subir.`,
    sets:Array.from({length:e.s},()=>({t:'E',kg:'',reps:'',ok:false,prev:'',objR:null}))};
  const prevW=u.sets.filter(s=>tipo(s)!=='E'),prevE=u.sets.filter(s=>tipo(s)==='E');
  const n=Math.max(e.s,prevE.length),obj=[];let sube=false;
  for(let j=0;j<n;j++){
    const p=prevE[j]||prevE[prevE.length-1];
    if(!p){obj.push(null);continue}
    if(inc>0&&p.reps>=e.max){obj.push({kg:p.kg+inc,reps:e.min,sube:true});sube=true}
    else obj.push({kg:p.kg,reps:inc===0?p.reps+1:Math.max(e.min,Math.min(e.max,p.reps+1))});
  }
  const txt=!prevE.length?'La vez pasada no marcaste series efectivas: hoy cargá tus series de trabajo.'
    :sube?`Subí el peso en las series marcadas con ▲: la vez pasada llegaste a ${e.max} reps. En las demás, sumá 1 repetición.`
    :inc===0?'Sumá 1 repetición por serie respecto a la vez pasada.'
    :`Mismo peso que la vez pasada y 1 repetición más por serie. Cuando llegues a ${e.max} reps, subís el peso.`;
  return{...base,sube,estancado:est,txt:est?'Llevás 3 entrenamientos sin superar tu mejor marca en este ejercicio. Si querés, hacé hoy una descarga con el botón de abajo. '+txt:txt,
    ultima:{fecha:u.fecha,txt:u.sets.map(s=>fmtSetT(s,ex)).join(' · ')},
    obj:obj.filter(Boolean).map(o=>`${o.sube?'▲ ':''}${fmtSet(o,ex)}`).join(' · '),
    sets:[...prevW.map(p=>({t:tipo(p),kg:p.kg?String(p.kg):'',reps:'',ok:false,prev:fmtSet(p,ex),objR:p.reps})),
      ...obj.map((o,j)=>({t:'E',kg:o&&o.kg?String(o.kg):'',reps:'',ok:false,prev:prevE[j]?fmtSet(prevE[j],ex):'',objR:o?o.reps:null,sube:!!o?.sube}))]};
}
function empezar(id){
  if(S.activa){volverEntreno();return} // ya hay uno en curso: se retoma, no se pisa
  const r=S.rutinas.find(x=>x.id===id);if(!r)return;
  S.activa={rutinaId:r.id,nombre:r.nombre,inicio:Date.now(),ej:r.ej.filter(e=>EX[e.id]).map(nuevoEj)};
  S.minimizado=false;marcarHistoria();
  guardarActiva();pedirWake();render();window.scrollTo(0,0);
}
// Salir del entrenamiento sin terminarlo y volver a él
function marcarHistoria(){if(S.hpush)return;try{history.pushState({entreno:1},'');S.hpush=true}catch{}}
function minimizarEntreno(){S.minimizado=true;S.verSes=null;S.verDia=false;S.verRun=false;S.verDiaRes=null;S.verProg=false;S.verApr=false;render();window.scrollTo(0,0)}
function volverEntreno(){S.minimizado=false;S.verSes=null;S.verDia=false;S.verRun=false;S.verDiaRes=null;S.verProg=false;S.verApr=false;marcarHistoria();render();window.scrollTo(0,0)}
// Botón "atrás" del celular: si estás en el entrenamiento, sale de la pantalla sin terminarlo
window.addEventListener('popstate',()=>{S.hpush=false;if(S.activa&&!S.minimizado)minimizarEntreno()});
function guardarActiva(){ls.set(LS_ACT,S.activa)}
function mejorE1(id){let b=0;for(const s of S.sesiones)for(const e of s.ej)if(e.id===id)for(const x of e.sets)if(tipo(x)==='E')b=Math.max(b,e1(x.kg||0,x.reps));return b}
function terminar(){
  const a=S.activa;
  const ej=a.ej.map(e=>({id:e.id,sets:e.sets.filter(s=>s.ok&&num(s.reps)>0).map(s=>({t:tipo(s),kg:num(s.kg)||0,reps:num(s.reps)}))})).filter(e=>e.sets.length);
  if(!ej.length){toast('Marcá con ✓ al menos una serie para guardar el entrenamiento.');return}
  const prs=[];
  for(const e of ej){const ex=EX[e.id];const ef=e.sets.filter(s=>s.t==='E');if(!ex||ex.seg||ex.eq==='corporal'||!ef.length)continue;const best=mejorE1(e.id),now=Math.max(...ef.map(s=>e1(s.kg,s.reps)));if(best>0&&now>best+.01)prs.push({id:e.id,v:now,antes:best})}
  const ses={id:uid(),fecha:new Date().toISOString(),rutinaId:a.rutinaId||null,nombre:a.nombre,dur:Math.max(1,Math.round((Date.now()-a.inicio)/6e4)),ej,
    vol:Math.round(ej.reduce((t,e)=>t+e.sets.reduce((u,s)=>u+s.kg*s.reps,0),0))};
  S.sesiones.unshift(ses);store.addSesion(ses);
  S.resumen={ses,prs};S.activa=null;S.rest=null;callarCampana();S.elegida=null;S.confirm=null;ls.del(LS_ACT);liberarWake();render();window.scrollTo(0,0);
}
function recuperacion(){
  const now=Date.now(),carga={};
  for(const s of S.sesiones){
    const t=new Date(s.fecha).getTime();if(now-t>4*864e5)break;
    for(const e of s.ej){const ex=EX[e.id];if(!ex)continue;const n=e.sets.filter(s=>tipo(s)==='E').length;
      const add=(m,f)=>{const c=carga[m]||(carga[m]={t:0,sets:0});c.t=Math.max(c.t,t);c.sets+=n*f};
      add(ex.m,1);ex.sec.forEach(m=>add(m,.5));}
  }
  return MUSC.map(m=>{const c=carga[m];if(!c)return{m,p:1,h:0};const need=c.sets>=8?72:c.sets>=4?48:24,h=(now-c.t)/36e5;return{m,p:Math.min(1,h/need),h:Math.max(0,Math.ceil(need-h))}});
}
function proxima(){
  if(!S.rutinas.length)return null;
  if(S.elegida){const r=S.rutinas.find(r=>r.id===S.elegida);if(r)return r}
  const ult=S.sesiones.find(s=>s.rutinaId&&S.rutinas.some(r=>r.id===s.rutinaId));
  if(!ult)return S.rutinas[0];
  const i=S.rutinas.findIndex(r=>r.id===ult.rutinaId);return S.rutinas[(i+1)%S.rutinas.length];
}
function enSemana(a){const b=new Date(a);b.setDate(b.getDate()+7);return S.sesiones.filter(s=>{const t=new Date(s.fecha);return t>=a&&t<b})}
function racha(){
  const meta=S.perfil?.dias||3;let n=0;const w=inicioSemana();
  if(enSemana(w).length>=meta)n++;
  w.setDate(w.getDate()-7);
  while(n<520&&enSemana(w).length>=meta){n++;w.setDate(w.getDate()-7)}
  return n;
}
function discos(total){
  const c=cfgDiscos();let lado=(total-c.barra)/2;if(!(lado>0))return null;const r=[];
  for(const p of [...c.discos].sort((a,b)=>b-a))while(lado>=p-1e-9){r.push(p);lado-=p}
  return{r,resto:lado};
}
function platesHtml(kg){
  const d=kg?discos(kg):null;
  if(!d)return`<span>Barra de ${cfgDiscos().barra} kg</span>`;
  const col={25:'--p25',20:'--p20',15:'--p15',10:'--p10',5:'--p5',2.5:'--p2',1.25:'--p1'};
  const h={25:30,20:30,15:26,10:22,5:17,2.5:13,1.25:10};
  return`<span class="pl" aria-hidden="true"><i class="bar-end"></i>${d.r.map(p=>`<i style="height:${h[p]}px;background:var(${col[p]})"></i>`).join('')}</span><span>Por lado: ${d.r.map(fmt).join(' + ')} kg${d.resto>0.01?` (faltan ${fmt(d.resto*2)} kg)`:''}</span>`;
}

// ---------- Vistas ----------
function formPerfil(p,label){
  const opt=(name,list)=>`<div class="seg" role="radiogroup">${list.map(([v,t])=>`<label><input type="radio" id="${name}-${v}" name="${name}" value="${v}"${String(p[name])===String(v)?' checked':''}><span>${t}</span></label>`).join('')}</div>`;
  return`<form id="f-perfil" class="fp">
    <fieldset><legend>Objetivo</legend>${opt('objetivo',[['fuerza','Fuerza'],['musculo','Ganar músculo'],['general','Estar en forma']])}</fieldset>
    <fieldset><legend>Días por semana</legend>${opt('dias',[[2,'2'],[3,'3'],[4,'4'],[5,'5'],[6,'6']])}</fieldset>
    <fieldset><legend>Dónde entrenás</legend>${opt('equipo',[['gimnasio','Gimnasio'],['mancuernas','Solo mancuernas'],['casa','Sin equipo']])}</fieldset>
    <fieldset><legend>Experiencia</legend>${opt('nivel',[['principiante','Menos de 6 meses'],['intermedio','6 meses a 2 años'],['avanzado','Más de 2 años']])}</fieldset>
    ${S.confirm==='regen'?`<p class="warn">Esto reemplaza tus ${S.rutinas.length} rutinas actuales. El historial de entrenamientos no se toca.</p><div class="row"><button class="btn danger" type="submit">Sí, reemplazar</button><button class="btn ghost" type="button" data-act="cancel">Cancelar</button></div>`:`<button class="btn primary" type="submit">${label}</button>`}
  </form>`;
}
const DEF={objetivo:'musculo',dias:3,equipo:'gimnasio',nivel:'intermedio'};

function vHoy(){
  const hoy=new Date();
  let h=`<div class="wrap"><header class="top">${LOGO}<h1>Hoy</h1><p class="muted">${esc(hoy.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'}))}</p></header>`;
  h+=avisoClaude()+avisoCopia();
  if(S.perfil)h+=diarioHoyHtml();
  if(!S.perfil){
    return h+(conCopia()?`<p class="muted sm">¿Ya usabas la app en otro celular? Restaurá tu copia de seguridad desde la pestaña Plan.</p>`:'')+`<section class="card onb"><h2>Armemos tu plan</h2><p class="muted">Contestá cuatro preguntas y te armo las rutinas con series, repeticiones y descansos. Después las cambiás como quieras.</p>${formPerfil(S.borrador||DEF,'Armar mi plan')}</section></div>`;
  }
  const r=proxima();
  if(r){
    h+=`<section class="next k${kIdx(r.id)}"><div class="deco" aria-hidden="true"></div><p class="eyebrow">Te toca</p><h2>${esc(r.nombre)}</h2><p class="meta">${r.ej.length} ejercicios · ≈ ${duracion(r)} min</p>
      <ol class="next-list">${r.ej.map(e=>`<li><span>${esc(EX[e.id]?.n||e.id)}</span><span class="num">${e.s} × ${e.min}–${e.max}${EX[e.id]?.seg?' s':''}</span></li>`).join('')}</ol>
      <button class="btn big light" data-act="empezar" data-id="${r.id}">${S.activa?'Volver al entrenamiento en curso':'Empezar entrenamiento'}</button>
      ${S.rutinas.length>1?`<div class="chips" aria-label="Elegir otra rutina">${S.rutinas.map(x=>`<button class="chip${x.id===r.id?' on':''}" data-act="elegir" data-id="${x.id}">${esc(x.nombre)}</button>`).join('')}</div>`:''}</section>`;
  }else{
    h+=`<section class="card"><p>No tenés rutinas cargadas.</p><button class="btn primary" data-tab="plan">Ir a Plan</button></section>`;
  }
  h+=runHoyHtml();
  const ini=inicioSemana(),sem=enSemana(ini),hechos=new Map(sem.map(s=>[(new Date(s.fecha).getDay()+6)%7,kIdx(s.rutinaId)])),hi=(hoy.getDay()+6)%7,rc=racha();
  h+=`<section class="sec"><div class="sec-h"><h3>Esta semana</h3><span class="muted num">${sem.length} de ${S.perfil.dias} entrenamientos</span></div>
    <div class="week">${['L','M','M','J','V','S','D'].map((d,i)=>`<div class="day${hechos.has(i)?' done k'+hechos.get(i):''}${i===hi?' today':''}"><span>${d}</span><i></i></div>`).join('')}</div>
    ${rc?`<p class="streak"><b class="num">${rc}</b> ${rc===1?'semana':'semanas seguidas'} cumpliendo tus ${S.perfil.dias} días</p>`:''}</section>`;
  const rec=recuperacion();
  h+=`<section class="sec"><div class="sec-h"><h3>Recuperación muscular</h3><span class="muted sm">según lo que entrenaste</span></div>
    <div class="rec">${rec.map(x=>`<div class="rec-i ${x.p>=.9?'ok':x.p>=.5?'mid':'low'}"><div class="rec-t"><span>${x.m}</span><span class="num">${x.p>=1?'Listo':'en '+x.h+' h'}</span></div><div class="bar"><i style="width:${Math.round(x.p*100)}%"></i></div></div>`).join('')}</div></section>`;
  return h+pie()+'</div>';
}
function pie(){return`<p class="foot">${store.modo==='db'?'Tus datos se guardan en tu cuenta y los ves desde cualquier dispositivo.':'Tus datos se guardan en este dispositivo. Hacé una copia de seguridad cada tanto desde Plan.'}</p>`}
// Copia de seguridad: solo en la versión instalada por fuera de Claude (ahí los datos viven en el dispositivo)
const conCopia=()=>!window.claude&&store.modo!=='db';
function copiaHtml(){
  if(!conCopia())return'';
  return`<section class="sec"><h3>Copia de seguridad</h3>
    <p class="muted sm">Tus entrenamientos y comidas viven en este dispositivo. Descargá una copia cada tanto y guardala en Drive o en tu mail, así no perdés nada si cambiás de celular.</p>
    <div class="row"><button class="btn primary sm" data-act="exportar">Descargar copia</button><label class="btn ghost sm" for="imp">Restaurar una copia</label><input type="file" id="imp" accept="application/json,.json" hidden></div>
    <p class="muted sm">${ls.get(LS_COPIA)?`Última copia: ${fecha(ls.get(LS_COPIA))}. `:''}Restaurar reemplaza los datos de este dispositivo por los de la copia.</p>
    <details class="pegar"><summary>Restaurar pegando el texto de una copia</summary><textarea id="imp-txt" rows="3" placeholder="Pegá acá el texto que copiaste (por ejemplo, desde la versión de Claude)"></textarea><button class="btn ghost sm" data-act="imp-texto">Restaurar</button></details></section>`;
}
function exportar(){
  const d={app:'iron-notebook',version:1,fecha:new Date().toISOString(),datos:{}};
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('hierro:'))d.datos[k]=localStorage.getItem(k)}}catch{}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));
  a.download=`iron-notebook-copia-${diaKey()}.json`;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast('Copia descargada');
  ls.set(LS_COPIA,new Date().toISOString());render();
}
const LS_COPIA='hierro:ultimaCopia';
function avisoCopia(){
  if(!conCopia()||!(S.sesiones.length||S.pesos.length||S.perfil))return'';
  const u=ls.get(LS_COPIA),dias=u?Math.floor((Date.now()-Date.parse(u))/864e5):null;
  if(dias!==null&&dias<7)return'';
  return`<section class="aviso-copia"><p><b>${dias===null?'Todavía no hiciste ninguna copia de seguridad.':`Hace ${dias} días que no hacés copia de seguridad.`}</b> Tus datos viven solo en este celular: descargá una copia y guardala en Drive o en tu mail.</p><button class="btn primary sm" data-act="exportar">Descargar copia</button></section>`;
}
// La versión dentro de Claude ya no se actualiza: ayuda a pasar los datos a la app propia
function avisoClaude(){
  if(store.modo!=='db')return'';
  if(S.todasCom===undefined){S.todasCom=null;store.comidasDesde('0000-00-00').then(l=>{S.todasCom=l}).catch(()=>{S.todasCom=[]})}
  return`<section class="aviso-copia"><p><b>Esta versión ya no se actualiza.</b> Usá la app nueva en <b class="sel-txt">malta12.github.io/iron-notebook</b>. Para pasar tus datos: tocá "Copiar mis datos", abrí la app nueva, andá a Plan → Copia de seguridad → "Restaurar pegando el texto" y pegalo ahí.</p><button class="btn primary sm" data-act="copiar-datos">Copiar mis datos</button></section>`;
}
function copiarDatos(){
  const d={app:'iron-notebook',version:1,fecha:new Date().toISOString(),datos:{
    'hierro:v1':JSON.stringify({perfil:S.perfil,rutinas:S.rutinas,custom:S.custom,sesiones:S.sesiones}),
    'hierro:alimentos':JSON.stringify({lista:S.alimProp,favs:S.favs}),
    'hierro:nutricion':JSON.stringify({nut:S.nut,pesos:S.pesos,medidas:S.medidas}),
    'hierro:comidas':JSON.stringify(S.todasCom||[]),
    'hierro:paleta':JSON.stringify(paleta())}};
  copiar(JSON.stringify(d),`Datos copiados (${S.sesiones.length} entrenamientos, ${(S.todasCom||[]).length} comidas). Pegalos en la app nueva.`);
}
async function importar(file){return importarTexto(await file.text())}
async function importarTexto(txt){
  try{
    const d=JSON.parse(String(txt).trim());
    if(d?.app!=='iron-notebook'||!d.datos||typeof d.datos!=='object')throw 0;
    const CLAVES=['hierro:v1','hierro:comidas','hierro:alimentos','hierro:nutricion','hierro:metas','hierro:paleta','hierro:discos','hierro:recientes','hierro:tab','hierro:ultimaCopia'];
    const sospechoso=/<\s*\/?\s*(script|iframe|object|embed|svg|img|link|meta|style)\b|javascript:|\bon[a-z]+\s*=/i;
    const ok={};let total=0;
    for(const [k,v] of Object.entries(d.datos)){
      if(!CLAVES.includes(k))continue;
      if(typeof v!=='string'||v.length>8e6)throw 0;
      total+=v.length;if(total>2e7)throw 0;
      JSON.parse(v);
      if(sospechoso.test(v))throw new Error('sospechoso');
      ok[k]=v;
    }
    if(!Object.keys(ok).length)throw 0;
    if(ok['hierro:v1']){const v1=JSON.parse(ok['hierro:v1']);if(typeof v1!=='object'||!v1||(v1.sesiones&&!Array.isArray(v1.sesiones))||(v1.rutinas&&!Array.isArray(v1.rutinas)))throw 0}
    Object.entries(ok).forEach(([k,v])=>localStorage.setItem(k,v));
    toast('Copia restaurada');setTimeout(()=>location.reload(),700);
  }catch{toast('Ese archivo no es una copia de IRON NOTEBOOK.')}
}

function vPlan(){
  const p=S.perfil;
  let h=`<div class="wrap"><header class="top">${LOGO}<h1>Plan</h1></header>`;
  if(!p)return h+`<section class="card"><h2>Armemos tu plan</h2>${formPerfil(S.borrador||DEF,'Armar mi plan')}</section>${copiaHtml()}</div>`;
  h+=`<section class="sec"><div class="sec-h"><h3>Tu objetivo</h3><button class="link" data-act="toggle-regen">${S.regen?'Cerrar':'Cambiar y regenerar'}</button></div>
    <p class="perfil-line">${OBJ[p.objetivo]} · ${p.dias} días · ${EQT[p.equipo]} · ${NIV[p.nivel]}</p>
    ${S.regen?`<div class="card">${formPerfil(S.borrador||p,'Regenerar plan')}</div>`:''}</section>`;
  h+=`<section class="card prog-cta"><div><b>Rutinas armadas</b><small class="muted">${PROGRAMAS.length} programas completos: músculo, fuerza, definición, en casa, con mancuernas, para corredores y para la salud.${S.perfil?.programa&&PROGRAMAS.find(x=>x.id===S.perfil.programa)?` Ahora usás: ${esc(PROGRAMAS.find(x=>x.id===S.perfil.programa).n)}.`:''}</small></div><button class="btn primary sm" data-act="prog-ver">Ver programas</button></section>`;
  h+=`<section class="card prog-cta"><div><b>Aprender</b><small class="muted">Estudios nuevos de hipertrofia, fuerza, biomecánica, nutrición y running, más guías de musculación, consejos de entrenador y técnica.</small></div><button class="btn ghost sm" data-act="apr-ver">Leer</button></section>`;
  h+=discosHtml();
  h+=`<section class="sec"><h3>Colores de la app</h3><div class="pals">${PALETAS.map(([id,nom,cols])=>`<button class="pal${paleta()===id?' on':''}" data-act="paleta" data-id="${id}" aria-pressed="${paleta()===id}"><span class="pal-sw" aria-hidden="true">${cols.map(c=>`<i style="background:${c}"></i>`).join('')}</span><span>${nom}</span></button>`).join('')}</div></section>`;
  h+=S.rutinas.map((r,ri)=>`<section class="card rut k${ri%6}">
    <div class="rut-h"><input class="rut-name" id="rn-${r.id}" data-rid="${r.id}" data-f="nombre" value="${esc(r.nombre)}" aria-label="Nombre de la rutina"><span class="muted num sm">≈ ${duracion(r)} min</span></div>
    ${r.ej.length?'':'<p class="muted">Sin ejercicios todavía.</p>'}
    ${r.ej.map((e,ei)=>{const ex=EX[e.id]||{n:e.id,m:'',eq:'corporal'};return`<div class="rut-row">
      <div class="rut-ex"><div><b>${esc(ex.n)}</b><small>${esc(ex.m)} · ${esc(EQN[ex.eq]||'')}</small></div><span class="sxr num">${e.s} × ${e.min}–${e.max}<small>${ex.seg?'seg':'reps'}</small></span></div>
      <div class="rut-ctl">
        <label class="fld" for="s-${r.id}-${ei}">Series<input type="text" inputmode="numeric" id="s-${r.id}-${ei}" data-rid="${r.id}" data-ei="${ei}" data-f="s" value="${e.s}"></label>
        <div class="fld">${ex.seg?'Segundos':'Repeticiones'}<span class="rng"><input type="text" inputmode="numeric" id="mn-${r.id}-${ei}" data-rid="${r.id}" data-ei="${ei}" data-f="min" value="${e.min}" aria-label="Mínimo">–<input type="text" inputmode="numeric" id="mx-${r.id}-${ei}" data-rid="${r.id}" data-ei="${ei}" data-f="max" value="${e.max}" aria-label="Máximo"></span></div>
        <label class="fld" for="rs-${r.id}-${ei}">Descanso<select id="rs-${r.id}-${ei}" data-rid="${r.id}" data-ei="${ei}" data-f="rest">${[45,60,75,90,120,150,180,240].map(v=>`<option value="${v}"${v===e.rest?' selected':''}>${mmss(v)}</option>`).join('')}</select></label>
        <span class="sp"></span>
        <button class="ico" data-act="cambiar-rut" data-rid="${r.id}" data-ei="${ei}" aria-label="Cambiar por otro ejercicio" title="Cambiar ejercicio">⇄</button>
        <button class="ico" data-act="up" data-rid="${r.id}" data-ei="${ei}" aria-label="Subir"${ei===0?' disabled':''}>↑</button>
        <button class="ico" data-act="quitar" data-rid="${r.id}" data-ei="${ei}" aria-label="Quitar ejercicio">×</button>
      </div></div>`}).join('')}
    ${S.confirm==='rut-'+r.id?`<p class="warn">¿Borrar la rutina "${esc(r.nombre)}"? Tu historial no se toca.</p><div class="row"><button class="btn danger sm" data-act="si" data-k="rut-${r.id}">Sí, borrar</button><button class="btn ghost sm" data-act="cancel">Cancelar</button></div>`
      :`<div class="row"><button class="btn ghost sm" data-act="pick-rut" data-rid="${r.id}">+ Ejercicio</button><button class="btn ghost sm danger-t" data-act="pedir" data-k="rut-${r.id}">Borrar rutina</button></div>`}
  </section>`).join('');
  return h+`<button class="btn ghost full" data-act="nueva-rut">+ Nueva rutina</button>${copiaHtml()}${pie()}</div>`;
}

function vActiva(){
  const a=S.activa;
  return`<header class="wo-h"><button class="wo-min" data-act="wo-min" aria-label="Salir sin terminar el entrenamiento">‹</button><div class="wo-tit"><p class="eyebrow">Entrenando</p><h2>${esc(a.nombre)}</h2></div><div class="wo-r"><div class="crono"><span id="elapsed" class="num">0:00</span><span class="crono-l num">${a.ej.reduce((x,e)=>x+e.sets.filter(s=>s.ok).length,0)}/${a.ej.reduce((x,e)=>x+e.sets.length,0)} series</span></div><button class="btn primary sm" data-act="terminar">Terminar</button></div></header>
  <div class="wo-campana"><span>Al marcar ✓ arranca el descanso y al terminar suena una campana, sin cortar tu música. Dejá la app abierta: la pantalla no se apaga mientras entrenás.</span><button class="btn ghost sm" data-act="probar-campana">Probar sonido</button></div>
  <div class="wrap">${a.ej.map(vEjAct).join('')}
    <button class="btn ghost full" data-act="pick-act">+ Agregar ejercicio</button>
    ${S.confirm==='descartar'?`<div class="card warn-box"><p>¿Descartar este entrenamiento? No se guarda nada de lo que anotaste.</p><div class="row"><button class="btn danger" data-act="si" data-k="descartar">Sí, descartar</button><button class="btn ghost" data-act="cancel">Seguir entrenando</button></div></div>`
      :`<button class="btn ghost full danger-t" data-act="pedir" data-k="descartar">Descartar entrenamiento</button>`}
  </div>`;
}
function vEjAct(e,i){
  const ex=EX[e.id],done=e.sets.filter(s=>s.ok).length;
  return`<section class="ex">
    <div class="ex-h"><div><h3><span class="badge num">${i+1}</span>${esc(ex.n)}</h3><p class="muted sm">${EQN[ex.eq]} · ${e.min}–${e.max} ${ex.seg?'seg':'reps'} · descanso ${mmss(e.rest)}</p></div><span class="ex-c num">${done}/${e.sets.length}</span></div>
    ${e.ultima?`<div class="memo"><div class="memo-r"><span class="memo-l">La vez pasada · ${fecha(e.ultima.fecha).slice(0,5)} (${haceDias(e.ultima.fecha)})</span><span class="num">${esc(e.ultima.txt)}</span></div>${e.obj?`<div class="memo-r obj"><span class="memo-l">Objetivo de hoy</span><span class="num">${esc(e.obj)}</span></div>`:''}</div>`:''}
    <p class="hint${e.sube?' up':''}">${esc(e.txt)}</p>
    ${i===0?`<p class="leyenda">Tocá el número de una serie para cambiar el tipo: <b class="tC">C</b> calentamiento · <b class="tA">A</b> aproximación · <b>1</b> efectiva. Solo las efectivas cuentan para tu progreso.</p>`:''}
    <div class="sets">
      <div class="set head"><span>Serie</span><span>Anterior</span><span>${ex.eq==='corporal'?'+ kg':'kg'}</span><span>${ex.seg?'Seg':'Reps'}</span><span></span></div>
      ${e.sets.map((s,j)=>`<div class="set${s.ok?' ok':''}">
        <button class="tipo t${tipo(s)}" data-act="tipo" data-i="${i}" data-j="${j}" aria-label="Serie de tipo ${TIPO[tipo(s)]}. Tocá para cambiar">${tipo(s)==='E'?nE(e,j):tipo(s)}</button><span class="prev num">${esc(s.prev||'—')}</span>
        <input id="kg-${i}-${j}"${s.sube?' class="up"':''} type="text" inputmode="decimal" data-i="${i}" data-j="${j}" data-f="kg" value="${esc(s.kg)}" placeholder="${ex.eq==='corporal'?'0':'kg'}" aria-label="Kilos, serie ${j+1}">
        <input id="rp-${i}-${j}" type="text" inputmode="numeric" data-i="${i}" data-j="${j}" data-f="reps" value="${esc(s.reps)}" placeholder="${s.objR||e.min}" aria-label="${ex.seg?'Segundos':'Repeticiones'}, serie ${j+1}">
        <button class="tick" data-act="check" data-i="${i}" data-j="${j}" aria-label="Marcar serie ${j+1} como hecha" aria-pressed="${s.ok}">✓</button>
      </div>`).join('')}
    </div>
    ${ex.eq==='barra'?`<div class="plates" id="plates-${i}">${platesHtml(num((e.sets.find(s=>tipo(s)==='E')||e.sets[0])?.kg))}</div>`:''}
    ${e.estancado&&!e.descarga?`<button class="btn ghost full desc-b" data-act="descarga" data-i="${i}">Hacer descarga hoy (−10 % de peso)</button>`:''}
    <div class="row"><button class="btn ghost sm" data-act="addwarm" data-i="${i}">+ Calentamiento</button><button class="btn ghost sm" data-act="addset" data-i="${i}">+ Serie</button>${e.sets.length>1?`<button class="btn ghost sm" data-act="quitarset" data-i="${i}">− Serie</button>`:''}<button class="btn ghost sm" data-act="cambiar-act" data-i="${i}">⇄ Cambiar</button><button class="btn ghost sm danger-t" data-act="quitar-ex" data-i="${i}">Quitar</button></div>
  </section>`;
}

function vResumen(){
  const {ses,prs}=S.resumen,series=ses.ej.reduce((t,e)=>t+e.sets.filter(s=>tipo(s)==='E').length,0);
  return`<div class="wrap"><header class="next k${kIdx(ses.rutinaId)}"><div class="deco" aria-hidden="true"></div><p class="eyebrow">Entrenamiento guardado</p><p class="summary-big">${esc(ses.nombre)}</p><p class="meta">${fecha(ses.fecha)}</p></header>
    <div class="tiles"><div class="tile"><b class="num">${ses.dur} min</b><span>Duración</span></div><div class="tile"><b class="num">${series}</b><span>Series efectivas</span></div><div class="tile"><b class="num">${fmt(ses.vol)}</b><span>Kilos movidos (peso × reps)</span></div><div class="tile"><b class="num">${prs.length}</b><span>Récords nuevos</span></div></div>
    ${prs.length?`<section class="sec"><h3>Récords nuevos</h3><div>${prs.map(p=>`<div class="pr"><span>${esc(EX[p.id].n)}</span><span class="num">${fmt(Math.round(p.v*10)/10)} kg 1RM est. <span class="muted">(antes ${fmt(Math.round(p.antes*10)/10)})</span></span></div>`).join('')}</div></section>`:''}
    <section class="sec"><h3>Lo que hiciste</h3><div>${ses.ej.map(e=>`<div class="pr"><span>${esc(EX[e.id]?.n||e.id)}</span><span class="num muted">${e.sets.map(s=>fmtSetT(s,EX[e.id])).join(' · ')}</span></div>`).join('')}</div></section>
    <button class="btn primary big" data-act="listo">Listo</button></div>`;
}

function grafico(pts){
  if(pts.length<2)return`<p class="muted sm">Cuando hagas este ejercicio dos veces o más, acá aparece la curva de tu fuerza.</p>`;
  const W=320,H=170,L=40,R=40,Tp=14,B=24,vs=pts.map(p=>p.v);
  let lo=Math.min(...vs),hi=Math.max(...vs);if(hi-lo<2){hi+=2;lo-=2}const pad=(hi-lo)*.12;lo=Math.max(0,lo-pad);hi+=pad;
  const x=i=>L+(W-L-R)*i/(pts.length-1),y=v=>Tp+(H-Tp-B)*(1-(v-lo)/(hi-lo));
  const ticks=[lo,(lo+hi)/2,hi],d=pts.map((p,i)=>`${i?'L':'M'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join('');
  const last=pts[pts.length-1],lx=x(pts.length-1),ly=y(last.v);
  return`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución del 1RM estimado">
    ${ticks.map(t=>`<line class="grid" x1="${L}" x2="${W-R}" y1="${y(t)}" y2="${y(t)}"/><text class="lbl" x="${L-6}" y="${y(t)+3}" text-anchor="end">${Math.round(t)}</text>`).join('')}
    <path class="ar" d="${d}L${lx},${H-B}L${L},${H-B}Z"/><path class="ln" d="${d}"/>
    ${pts.slice(0,-1).map((p,i)=>`<circle class="dt" cx="${x(i)}" cy="${y(p.v)}" r="3"/>`).join('')}
    <circle class="end" cx="${lx}" cy="${ly}" r="5"/><text class="endl" x="${lx+8}" y="${ly+4}">${Math.round(last.v)}</text>
    <text class="lbl" x="${L}" y="${H-6}">${fecha(pts[0].f).slice(0,5)}</text><text class="lbl" x="${W-R}" y="${H-6}" text-anchor="end">${fecha(last.f).slice(0,5)}</text>
  </svg>`;
}

function vProgreso(){
  let h=`<div class="wrap"><header class="top">${LOGO}<h1>Progreso</h1></header>`;
  if(!S.sesiones.length)return h+`<section class="card"><h3>Todavía no hay entrenamientos</h3><p class="muted">Cuando termines el primero vas a ver acá tus récords, la curva de fuerza de cada ejercicio y el historial completo.</p><button class="btn primary" data-tab="hoy">Ir a entrenar</button></section>${diarioProgHtml()}${vPeso()}${runProgHtml()}${medidasHtml()}</div>`;
  const ini=inicioSemana(),sem=enSemana(ini),volSem=sem.reduce((t,s)=>t+(s.vol||0),0);
  h+=`<div class="tiles"><div class="tile"><b class="num">${S.sesiones.length}</b><span>Entrenamientos en total</span></div><div class="tile"><b class="num">${sem.length}/${S.perfil?.dias||'–'}</b><span>Esta semana</span></div><div class="tile"><b class="num">${fmt(volSem)}</b><span>Kilos movidos esta semana</span></div><div class="tile"><b class="num">${racha()}</b><span>Semanas seguidas cumpliendo</span></div></div>`;
  h+=volHtml()+estancadosHtml()+runProgHtml();
  const cuenta={};for(const s of S.sesiones)for(const e of s.ej)if(EX[e.id])cuenta[e.id]=(cuenta[e.id]||0)+1;
  const ids=Object.keys(cuenta).sort((a,b)=>cuenta[b]-cuenta[a]);
  const sel=ids.includes(S.progEx)?S.progEx:ids[0];
  if(sel){
    const ex=EX[sel],pts=[];let mk=0,mr=0,me=0;
    for(const s of [...S.sesiones].reverse()){const e=s.ej.find(x=>x.id===sel);if(!e)continue;
      const ef=e.sets.filter(x=>tipo(x)==='E');if(!ef.length)continue;
      const v=ex.eq==='corporal'||ex.seg?Math.max(...ef.map(x=>x.reps)):Math.max(...ef.map(x=>e1(x.kg,x.reps)));pts.push({f:s.fecha,v});
      for(const x of ef){mk=Math.max(mk,x.kg);mr=Math.max(mr,x.reps);me=Math.max(me,e1(x.kg,x.reps))}}
    const reps=ex.eq==='corporal'||ex.seg;
    h+=`<section class="sec"><div class="sec-h"><h3>Fuerza por ejercicio</h3><span class="muted sm">${reps?(ex.seg?'segundos máximos':'repeticiones máximas'):'1RM estimado, en kg'}</span></div>
      <select class="sel" id="prog-ex" aria-label="Ejercicio">${ids.map(id=>`<option value="${id}"${id===sel?' selected':''}>${esc(EX[id].n)} (${cuenta[id]})</option>`).join('')}</select>
      ${grafico(pts.slice(-24))}
      <div class="recs">${reps?`<div><b>${mr}${ex.seg?' s':''}</b>Mejor serie</div><div><b>${mk?fmt(mk)+' kg':'—'}</b>Peso extra máx.</div><div><b>${cuenta[sel]}</b>Veces</div>`
        :`<div><b>${fmt(Math.round(me*10)/10)} kg</b>1RM estimado</div><div><b>${fmt(mk)} kg</b>Peso máximo</div><div><b>${mr}</b>Más reps</div>`}</div></section>`;
  }
  h+=diarioProgHtml()+vPeso()+medidasHtml();
  h+=`<section class="sec"><h3>Historial</h3><div>${S.sesiones.slice(0,60).map(s=>{const open=S.abierta===s.id,n=s.ej.reduce((t,e)=>t+e.sets.filter(x=>tipo(x)==='E').length,0);return`<div class="hist">
      <button class="hist-h" data-act="abrir" data-id="${s.id}" aria-expanded="${open}"><span class="hist-l"><span class="dot k${kIdx(s.rutinaId)}"></span><span><b>${esc(s.nombre)}</b><small>${fecha(s.fecha)} · ${s.dur} min · ${n} series efectivas</small></span></span><span class="num">${fmt(s.vol||0)} kg</span></button><button class="ico hist-x" data-act="pedir" data-k="ses-${s.id}" aria-label="Borrar este entrenamiento">×</button>${S.confirm==='ses-'+s.id&&!S.verSes?`<div class="row hist-conf"><span class="warn">¿Borrar "${esc(s.nombre)}" del ${fecha(s.fecha)}? No se puede deshacer.</span><button class="btn danger sm" data-act="si" data-k="ses-${s.id}">Sí, borrar</button><button class="btn ghost sm" data-act="cancel">Cancelar</button></div>`:''}
      ${open?`<div class="hist-b">${s.ej.map(e=>`<p><b>${esc(EX[e.id]?.n||e.id)}</b><br><span class="num muted">${e.sets.map(x=>fmtSetT(x,EX[e.id])).join(' · ')}</span></p>`).join('')}
        ${S.confirm==='ses-'+s.id?`<p class="warn">¿Borrar este entrenamiento del historial? No se puede deshacer.</p><div class="row"><button class="btn danger sm" data-act="si" data-k="ses-${s.id}">Sí, borrar</button><button class="btn ghost sm" data-act="cancel">Cancelar</button></div>`
          :`<div class="row"><button class="btn ghost sm danger-t" data-act="pedir" data-k="ses-${s.id}">Borrar entrenamiento</button></div>`}</div>`:''}</div>`}).join('')}</div></section>`;
  return h+pie()+'</div>';
}

const LOGO=`<svg class="logo" viewBox="0 0 120 120" role="img" aria-label="Iron Notebook">
  <defs>
    <linearGradient id="lg-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--lg1)"/><stop offset="1" style="stop-color:var(--lg2)"/></linearGradient>
    <linearGradient id="lg-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--lgr1)"/><stop offset="1" style="stop-color:var(--lgr2)"/></linearGradient>
    <path id="lg-top" d="M17,60 A43,43 0 0 1 103,60"/>
    <path id="lg-bot" d="M9,60 A51,51 0 0 0 111,60"/>
  </defs>
  <circle cx="60" cy="60" r="58" fill="url(#lg-r)"/>
  <circle cx="60" cy="60" r="58" fill="none" stroke="url(#lg-a)" stroke-width="3"/>
  <circle cx="60" cy="60" r="53" fill="none" stroke="#ffffff" stroke-opacity=".14" stroke-width="1"/>
  <text font-family="'Barlow Condensed','Arial Narrow',sans-serif" font-weight="800" font-size="15" letter-spacing="2.2" fill="#ffffff"><textPath href="#lg-top" startOffset="50%" text-anchor="middle">IRON NOTEBOOK</textPath></text>
  <text font-family="'Barlow Condensed','Arial Narrow',sans-serif" font-weight="700" font-size="9.5" letter-spacing="3" style="fill:var(--lgt)"><textPath href="#lg-bot" startOffset="50%" text-anchor="middle">TRAIN · LOG · LIFT</textPath></text>
  <circle cx="11.5" cy="60" r="2.4" style="fill:var(--c1)"/><circle cx="108.5" cy="60" r="2.4" style="fill:var(--lgt)"/>
  <circle cx="60" cy="60" r="33" fill="url(#lg-a)"/>
  <circle cx="60" cy="60" r="28.5" fill="none" stroke="#ffffff" stroke-opacity=".4" stroke-width="1.3"/>
  <g fill="#ffffff"><rect x="36" y="50" width="7" height="20" rx="2"/><rect x="44" y="54" width="4.5" height="12" rx="1.5"/><rect x="48" y="57.8" width="24" height="4.4" rx="1"/><rect x="71.5" y="54" width="4.5" height="12" rx="1.5"/><rect x="77" y="50" width="7" height="20" rx="2"/></g>
</svg>`;
const KS=['k0','k1','k2','k3','k4','k5'];
const LS_PAL='hierro:paleta';
const PALETAS=[['disco','Discos de colores',['#e5383b','#2f5bff','#ffc21a','#14c776']],['oro','Negro y oro',['#0c0c0d','#d4a537','#a8723a','#eceef2']],['rojo','Rojo y negro',['#111214','#e10600','#61656f','#f2f2f4']],['azul','Azul y naranja',['#0b1f3a','#ff6b1a','#1f6feb','#f1f4f9']]];
const paleta=()=>document.documentElement.dataset.paleta||'disco';
function aplicarPaleta(p){if(p&&p!=='disco'&&PALETAS.some(x=>x[0]===p))document.documentElement.dataset.paleta=p;else delete document.documentElement.dataset.paleta}
aplicarPaleta(ls.get(LS_PAL));
function kIdx(id){const i=S.rutinas.findIndex(r=>r.id===id);return i>=0?i%6:1}
// ---------- Comida: alimento + gramos = calorías y macros (tabla propia, sin IA) ----------
const TIPOS_COM=['Desayuno','Almuerzo','Merienda','Cena','Snack'];
const diaKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const diaTxt=k=>{const [y,m,d]=k.split('-');return `${d}/${m}/${y}`};
const moverDia=(k,n)=>{const [y,m,d]=k.split('-').map(Number);return diaKey(new Date(y,m-1,d+n))};
const tipoPorHora=(h=new Date().getHours())=>h<11?'Desayuno':h<15?'Almuerzo':h<19?'Merienda':h<23?'Cena':'Snack';
const sumar=items=>items.reduce((t,i)=>({kcal:t.kcal+(+i.kcal||0),p:t.p+(+i.p||0),c:t.c+(+i.c||0),g:t.g+(+i.g||0)}),{kcal:0,p:0,c:0,g:0});
// ---- Plan de comidas: definir / mantener / volumen ----
// Ritmos por semana en % del peso corporal (ideal y rango aceptable)
const FASES={
  definicion:{t:'Definir',d:'Bajar grasa cuidando el músculo',k:0.8,p:2.2,ideal:-0.5,min:-1.0,max:-0.25},
  mantener:{t:'Mantener',d:'Mismo peso, mejorar la composición',k:1,p:2.0,ideal:0,min:-0.2,max:0.2},
  volumen:{t:'Volumen',d:'Ganar músculo con poca grasa',k:1.1,p:1.8,ideal:0.25,min:0.1,max:0.5}};
const FACT={2:1.375,3:1.45,4:1.55,5:1.65,6:1.725};
const prom=a=>a.reduce((x,y)=>x+y,0)/a.length;
function pesoActual(){const p=S.pesos[S.pesos.length-1];return p?p.kg:(S.nut?.peso||null)}
// Mifflin-St Jeor + actividad según días de entrenamiento
function calcNut(n=S.nut){
  if(!n)return null;
  const kg=pesoActual()||n.peso,bmr=10*kg+6.25*n.altura-5*n.edad+(n.sexo==='h'?5:-161);
  const tdee=bmr*(FACT[n.dias]||1.45),f=FASES[n.fase]||FASES.mantener;
  const kcal=Math.max(1200,Math.round((tdee*f.k+(n.ajuste||0))/10)*10),p=Math.round(f.p*kg),g=Math.round(kcal*0.25/9);
  return{kg,tdee:Math.round(tdee/10)*10,kcal,p,g,c:Math.max(50,Math.round((kcal-p*4-g*9)/4))};
}
function metas(){const r=calcNut();if(r)return r;const m=ls.get(LS_METAS)||{};return{kcal:S.perfil?.kcal||m.kcal||2200,p:S.perfil?.prot||m.p||140,c:0,g:0}}
// Tendencia del peso: recta de las últimas 3 semanas
function tendencia(){
  const pts=S.pesos.filter(p=>p.dia>=moverDia(diaKey(),-21));if(pts.length<4)return null;
  const t0=Date.parse(pts[0].dia),xs=pts.map(p=>(Date.parse(p.dia)-t0)/864e5),ys=pts.map(p=>p.kg);
  if(xs[xs.length-1]<10)return null;
  const mx=prom(xs),my=prom(ys),b=xs.reduce((s,x,i)=>s+(x-mx)*(ys[i]-my),0)/xs.reduce((s,x)=>s+(x-mx)**2,0);
  return{kgSem:b*7,pct:b*7/my*100};
}
const conSigno=(v,d=1)=>(v>0?'+':v<0?'−':'')+fmt(Math.abs(Math.round(v*10**d)/10**d));
function sugerencia(){
  const n=S.nut;if(!n)return null;
  const f=FASES[n.fase],m=metas(),tr=tendencia(),hoy=diaKey();
  if(!tr)return{tipo:'datos',txt:'Pesate 3 o 4 veces por semana. Con unas 2 semanas de datos te digo si hay que ajustar las calorías.'};
  const rango=f.ideal===0?'mantener el peso (±0,2 % por semana)':`${conSigno(f.max,2)} % a ${conSigno(f.min,2)} % por semana (${conSigno(f.max/100*m.kg,1)} a ${conSigno(f.min/100*m.kg,1)} kg)`;
  const lo=Math.min(f.min,f.max),hi=Math.max(f.min,f.max);
  const ritmo=`Vas ${conSigno(tr.kgSem,2)} kg por semana (${conSigno(tr.pct,2)} %). Para ${f.t.toLowerCase()} lo ideal es ${rango}.`;
  if(tr.pct>=lo&&tr.pct<=hi)return{tipo:'ok',txt:ritmo+' Vas bien: seguí así.'};
  const dias=Object.entries(S.hist||{}).filter(([d,k])=>d>=moverDia(hoy,-7)&&d<hoy&&k>0);
  if(dias.length<4)return{tipo:'datos',txt:ritmo+' Antes de cambiar la meta, registrá tus comidas al menos 4 días por semana: así sé si hay que ajustar la meta o lo que comés.'};
  const media=prom(dias.map(([,k])=>k));
  if(Math.abs(media-m.kcal)/m.kcal>0.1)return{tipo:'adherencia',txt:ritmo+` Esta semana comiste en promedio ${fmt(Math.round(media))} kcal y tu meta es ${fmt(m.kcal)}. Primero tratá de acercarte a la meta.`};
  if(n.ultimoAjuste&&n.ultimoAjuste>moverDia(hoy,-10))return{tipo:'espera',txt:ritmo+' Ya ajustamos hace poco: esperá unos días para ver el efecto.'};
  let delta=Math.round((f.ideal-tr.pct)/100*m.kg*7700/7/50)*50;
  delta=Math.max(-300,Math.min(300,delta))||(tr.pct<lo?100:-100);
  return{tipo:'ajuste',delta,txt:ritmo+` Te sugiero ${delta>0?'subir':'bajar'} ${fmt(Math.abs(delta))} kcal por día.`};
}
function consejos(t,m){
  const out=[],hoyEs=S.com.dia===diaKey(),h=new Date().getHours(),fase=S.nut?.fase,resta=m.kcal-t.kcal,faltaP=m.p-t.p;
  if(!t.kcal)out.push(hoyEs?'Cargá lo que vas comiendo y te voy diciendo qué ajustar.':'No hay comidas cargadas ese día.');
  if(t.kcal&&faltaP>25)out.push(`Te faltan ${fmt(Math.round(faltaP))} g de proteína. Por ejemplo: 150 g de pechuga de pollo (≈47 g), 1 lata de atún (≈31 g) o 1 scoop de whey (≈23 g).`);
  else if(t.kcal&&t.p>=m.p)out.push('Proteína del día cumplida.');
  if(resta<-100){
    if(fase==='volumen')out.push(-resta>m.kcal*0.1?`Te pasaste ${fmt(-resta)} kcal. En volumen un poco arriba está bien, pero tanto suma grasa.`:'Pasaste un poco la meta: en volumen está bien.');
    else out.push(`Te pasaste ${fmt(-resta)} kcal. No lo compenses de golpe: mañana volvé a tu meta normal.`);
  }else if(hoyEs&&t.kcal&&h>=18&&resta>400){
    out.push(fase==='volumen'?`Te faltan ${fmt(resta)} kcal para tu volumen. Sumá algo denso: avena con leche y banana, pan con pasta de maní o un puñado de frutos secos.`
      :`Te quedan ${fmt(resta)} kcal: aprovechá la cena para completar la proteína.`);
  }
  if(m.g&&t.g>m.g*1.2)out.push('Las grasas vienen altas: ojo con el aceite, las frituras y los frutos secos.');
  if(fase==='definicion'&&m.c&&t.c>m.c*1.15)out.push('Los carbohidratos vienen altos para definir: achicá un poco las porciones de pan, pastas o arroz.');
  const corr=S.carreras.filter(c=>c.dia===S.com.dia);
  if(corr.length){const km=corr.reduce((x,c)=>x+c.km,0);out.push(`${hoyEs?'Hoy':'Ese día'} corriste ${fmt(r1(km))} km (≈ ${fmt(corr.reduce((x,c)=>x+kcalRun(c),0))} kcal gastadas). ${fase==='definicion'?'En definición no hace falta comerlas de vuelta; si te sentís sin energía, sumá algo de carbohidratos.':'Sumá carbohidratos para recuperarte (arroz, papa, fruta).'}`)}
  if(hoyEs&&S.sesiones.some(s=>diaKey(new Date(s.fecha))===diaKey()))out.push('Hoy entrenaste: después del entreno priorizá proteína y carbohidratos (arroz, papa, fideos o fruta).');
  return out;
}
async function cargarHist(){
  try{const l=await store.comidasDesde(moverDia(diaKey(),-14));const h={};l.forEach(c=>{h[c.dia]=(h[c.dia]||0)+(+c.kcal||0)});S.hist=h;S.comRec=l}
  catch(e){console.error(e);S.hist={}}
  render();
}
function vNutSetup(){
  const n=S.nut||{fase:'definicion',sexo:'h',edad:'',peso:pesoActual()||'',altura:'',dias:S.perfil?.dias||3};
  const opt=(name,list,cur)=>`<div class="seg">${list.map(([v,t])=>`<label><input type="radio" id="${name}-${v}" name="${name}" value="${v}"${String(cur)===String(v)?' checked':''}><span>${t}</span></label>`).join('')}</div>`;
  return`<section class="card onb"><h2>${S.nut?'Cambiar plan de comidas':'Tu plan de comidas'}</h2>
    <p class="muted">Con tu objetivo, tu peso, tu estatura y cuánto entrenás calculo cuántas calorías y macros te tocan por día. Después, con tu peso semana a semana, te digo qué ajustar.</p>
    <form id="f-nut" class="fp">
      <fieldset><legend>¿Qué buscás?</legend><div class="fases">${Object.entries(FASES).map(([k,f])=>`<label class="fase"><input type="radio" id="fase-${k}" name="fase" value="${k}"${n.fase===k?' checked':''}><span><b>${f.t}</b><small>${f.d}</small></span></label>`).join('')}</div></fieldset>
      <fieldset><legend>Sexo</legend>${opt('sexo',[['h','Hombre'],['m','Mujer']],n.sexo)}</fieldset>
      <div class="nut-grid"><label class="fld">Edad<input id="nut-edad" name="edad" inputmode="numeric" value="${esc(n.edad)}"></label><label class="fld">Peso (kg)<input id="nut-peso" name="peso" inputmode="decimal" value="${esc(pesoActual()||n.peso)}"></label><label class="fld">Estatura (cm)<input id="nut-altura" name="altura" inputmode="numeric" value="${esc(n.altura)}"></label></div>
      <fieldset><legend>Días de entrenamiento por semana</legend>${opt('ndias',[[2,'2'],[3,'3'],[4,'4'],[5,'5'],[6,'6']],n.dias)}</fieldset>
      <div class="row"><button class="btn primary" type="submit">Calcular mi plan</button>${S.nut?'<button class="btn ghost" type="button" data-act="nut-cerrar">Cancelar</button>':''}</div>
    </form></section>`;
}
function vPeso(){
  if(!S.nut)return'';
  const hoy=diaKey(),ph=S.pesos.find(x=>x.dia===hoy),sg=sugerencia(),pa=pesoActual();
  const pts=S.pesos.slice(-30).map(x=>({f:x.dia+'T12:00:00',v:x.kg}));
  return`<section class="card peso"><div class="sec-h"><h3>Tu peso y ajuste de calorías</h3><span class="muted num">${pa?fmt(pa)+' kg':''}</span></div>
    <div class="row peso-in"><label class="fld">Peso de hoy (kg)<input id="peso-hoy" inputmode="decimal" value="${ph?ph.kg:''}" placeholder="${pa||''}"></label><button class="btn primary sm" data-act="peso-guardar">${ph?'Actualizar':'Guardar'}</button></div>
    ${pts.length>=2?grafico(pts):''}
    ${sg?`<div class="sug ${sg.tipo}"><p>${esc(sg.txt)}</p>${sg.tipo==='ajuste'?`<button class="btn primary sm" data-act="nut-aplicar" data-delta="${sg.delta}">${sg.delta>0?'Subir':'Bajar'} ${fmt(Math.abs(sg.delta))} kcal mi meta</button>`:''}</div>`:''}
    <p class="muted sm">Pesate en ayunas, después del baño, 3 o 4 veces por semana. Lo que importa es la tendencia, no un día suelto.</p></section>`;
}
const fotoOk=u=>typeof u==='string'&&u.startsWith('data:image/');
const PLATO=`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/></svg>`;
const r1=x=>Math.round(x*10)/10;

// Valores aproximados cada 100 g: [id, nombre, kcal, proteínas, carbohidratos, grasas, gramos por unidad, unidad]
const ALIM_BASE=[
 ['pollo_pechuga','Pechuga de pollo cocida',165,31,0,3.6],
 ['pollo_muslo','Pollo con piel (muslo) cocido',230,23,0,15],
 ['carne_magra','Carne vacuna magra cocida (lomo, nalga, cuadril)',200,30,0,9],
 ['carne_picada','Carne picada común cocida',270,25,0,19],
 ['asado','Asado de tira',330,24,0,26],
 ['vacio','Vacío',290,25,0,21],
 ['bife_chorizo','Bife de chorizo',280,26,0,19],
 ['mila_carne','Milanesa de carne frita',260,18,14,15,130,'milanesa'],
 ['mila_pollo','Milanesa de pollo al horno',210,22,12,8,130,'milanesa'],
 ['bondiola','Bondiola de cerdo',280,25,0,20],
 ['chorizo','Chorizo',300,15,2,26,100,'chorizo'],
 ['morcilla','Morcilla',380,14,13,31,80,'morcilla'],
 ['hamburguesa','Medallón de hamburguesa',250,20,1,18,80,'medallón'],
 ['salchicha','Salchicha',290,11,3,26,40,'salchicha'],
 ['jamon_cocido','Jamón cocido',120,18,2,4,20,'feta'],
 ['jamon_crudo','Jamón crudo',250,26,0,16,15,'feta'],
 ['atun','Atún al natural',116,26,0,1,120,'lata'],
 ['merluza','Merluza cocida',90,19,0,1.5],
 ['salmon','Salmón cocido',206,22,0,13],
 ['huevo','Huevo',143,13,1,10,50,'huevo'],
 ['clara','Clara de huevo',52,11,1,0,33,'clara'],
 ['leche_entera','Leche entera',61,3.2,4.8,3.3,200,'vaso'],
 ['leche_desc','Leche descremada',35,3.4,5,0.1,200,'vaso'],
 ['yogur_bebible','Yogur bebible',90,3,14,2.5,190,'pote'],
 ['yogur_griego','Yogur griego natural',97,9,4,5,170,'pote'],
 ['queso_cremoso','Queso cremoso',300,20,2,24,30,'porción'],
 ['muzzarella','Muzzarella',280,22,3,20,30,'porción'],
 ['queso_rallado','Queso rallado',390,32,3,28,10,'cucharada'],
 ['queso_untable','Queso untable',250,8,4,22,15,'cucharada'],
 ['ricota','Ricota',170,11,3,13],
 ['manteca','Manteca',717,1,0,81,5,'cucharadita'],
 ['dulce_leche','Dulce de leche',315,7,55,7.5,20,'cucharada'],
 ['arroz','Arroz blanco cocido',130,2.7,28,0.3],
 ['arroz_integral','Arroz integral cocido',112,2.6,23,0.9],
 ['fideos','Fideos cocidos',158,5.8,31,0.9],
 ['ravioles','Ravioles de ricota',180,8,26,5],
 ['noquis','Ñoquis de papa',130,3.5,27,0.5],
 ['polenta','Polenta cocida',70,1.6,15,0.3],
 ['avena','Avena',389,17,66,7,10,'cucharada'],
 ['granola','Granola',470,10,64,20,12,'cucharada'],
 ['copos','Copos de maíz',380,7,84,1],
 ['pan_frances','Pan francés',270,9,55,1.5,50,'mignon'],
 ['pan_lactal','Pan lactal',265,8,49,3.5,25,'rebanada'],
 ['pan_integral','Pan integral',250,10,43,4,30,'rebanada'],
 ['galletitas_agua','Galletitas de agua',420,10,70,11,8,'galletita'],
 ['galletitas_dulces','Galletitas dulces',470,6,70,18,10,'galletita'],
 ['tostada_arroz','Tostadas de arroz',390,8,82,3,9,'tostada'],
 ['medialuna','Medialuna',410,7,45,22,45,'medialuna'],
 ['factura','Factura',400,6,50,20,60,'factura'],
 ['empanada_carne','Empanada de carne al horno',250,10,25,12,120,'empanada'],
 ['empanada_jyq','Empanada de jamón y queso',270,11,25,14,110,'empanada'],
 ['pizza','Pizza de muzzarella',270,11,30,11,120,'porción'],
 ['tarta','Tarta de verdura',210,7,18,12,150,'porción'],
 ['sandwich_miga','Sándwich de miga de jamón y queso',260,10,28,12,50,'sándwich'],
 ['choripan','Choripán',290,12,25,16,250,'choripán'],
 ['hamburguesa_completa','Hamburguesa con pan',250,13,22,12,250,'hamburguesa'],
 ['sushi','Sushi (rolls)',150,5,28,2,30,'pieza'],
 ['papa','Papa hervida',87,1.9,20,0.1,150,'papa'],
 ['papas_fritas','Papas fritas',312,3.4,41,15],
 ['pure','Puré de papa',105,2,16,4],
 ['batata','Batata hervida',86,1.6,20,0.1,150,'batata'],
 ['choclo','Choclo',96,3.4,21,1.5],
 ['lentejas','Lentejas cocidas',116,9,20,0.4],
 ['garbanzos','Garbanzos cocidos',164,9,27,2.6],
 ['porotos','Porotos cocidos',127,9,23,0.5],
 ['ensalada','Ensalada de lechuga y tomate',18,1,3.5,0.2],
 ['tomate','Tomate',18,0.9,3.9,0.2,120,'tomate'],
 ['lechuga','Lechuga',15,1.4,2.9,0.2],
 ['zanahoria','Zanahoria',41,0.9,10,0.2,70,'zanahoria'],
 ['zapallo','Zapallo',26,1,6.5,0.1],
 ['zapallito','Zapallito',17,1.2,3.1,0.3],
 ['brocoli','Brócoli',35,2.4,7,0.4],
 ['espinaca','Espinaca cocida',23,3,3.8,0.3],
 ['cebolla','Cebolla',40,1.1,9,0.1],
 ['morron','Morrón',26,1,6,0.3],
 ['berenjena','Berenjena',25,1,6,0.2],
 ['verduras_salteadas','Verduras salteadas',60,2,8,2.5],
 ['banana','Banana',89,1.1,23,0.3,120,'banana'],
 ['manzana','Manzana',52,0.3,14,0.2,180,'manzana'],
 ['naranja','Naranja',47,0.9,12,0.1,180,'naranja'],
 ['mandarina','Mandarina',53,0.8,13,0.3,90,'mandarina'],
 ['pera','Pera',57,0.4,15,0.1,180,'pera'],
 ['frutillas','Frutillas',32,0.7,7.7,0.3],
 ['uvas','Uvas',69,0.7,18,0.2],
 ['durazno','Durazno',39,0.9,10,0.3,150,'durazno'],
 ['kiwi','Kiwi',61,1.1,15,0.5,75,'kiwi'],
 ['anana','Ananá',50,0.5,13,0.1],
 ['palta','Palta',160,2,9,15,100,'media palta'],
 ['aceite','Aceite (oliva o girasol)',884,0,0,100,14,'cucharada'],
 ['mayonesa','Mayonesa',680,1,1,75,15,'cucharada'],
 ['mani','Maní',567,26,16,49,30,'puñado'],
 ['pasta_mani','Pasta de maní',588,25,20,50,16,'cucharada'],
 ['almendras','Almendras',579,21,22,50,30,'puñado'],
 ['nueces','Nueces',654,15,14,65,30,'puñado'],
 ['whey','Proteína en polvo (whey)',400,78,8,6,30,'scoop'],
 ['barrita','Barrita de cereal',380,6,70,9,22,'barrita'],
 ['azucar','Azúcar',387,0,100,0,5,'cucharadita'],
 ['mermelada','Mermelada',250,0.4,62,0.1,20,'cucharada'],
 ['miel','Miel',304,0.3,82,0,21,'cucharada'],
 ['chocolate','Chocolate con leche',535,7.7,59,30,25,'barrita'],
 ['alfajor','Alfajor',440,5,63,19,50,'alfajor'],
 ['helado','Helado de crema',200,3.5,24,10,70,'bocha'],
 ['cafe_leche','Café con leche',40,2,3.5,2,250,'taza'],
 ['gaseosa','Gaseosa común',42,0,10.6,0,250,'vaso'],
 ['jugo_naranja','Jugo de naranja',45,0.7,10,0.2,250,'vaso'],
 ['cerveza','Cerveza',43,0.5,3.6,0,473,'lata'],
 ['vino','Vino',85,0.1,2.6,0,150,'copa'],
 ['fernet','Fernet con coca',75,0,9,0,300,'vaso'],
];
// Más alimentos (valores cada 100 g, de tablas de composición; en platos caseros, receta típica)
const ALIM_MAS=[
 // Carnes
 ['matambre','Matambre de carne',290,26,0,20],
 ['entrana','Entraña',300,24,0,22],
 ['colita_cuadril','Colita de cuadril',180,30,0,6.5],
 ['peceto','Peceto',160,30,0,4],
 ['lomo','Lomo',190,29,0,8],
 ['nalga','Nalga',170,30,0,5.5],
 ['osobuco','Osobuco',230,30,0,12],
 ['higado','Hígado vacuno',175,27,5,5],
 ['pollo_muslo_sin','Pollo sin piel (pata y muslo) cocido',180,25,0,8.5],
 ['pollo_alitas','Alitas de pollo',290,27,0,19.5],
 ['pollo_spiedo','Pollo al spiedo (con piel)',215,27,0,12],
 ['pollo_frito','Pollo frito rebozado',260,20,9,16],
 ['nuggets','Nuggets de pollo',280,15,16,17,18,'nugget'],
 ['hamburguesa_pollo','Medallón de pollo',200,15,8,12,80,'medallón'],
 ['pavo','Pechuga de pavo',135,30,0,1],
 ['cerdo_solomillo','Solomillo de cerdo',145,26,0,4],
 ['cerdo_costilla','Costillitas de cerdo',290,24,0,21],
 ['mila_soja','Milanesa de soja',230,15,20,10,100,'milanesa'],
 ['mila_napo','Milanesa napolitana',260,18,12,16,180,'milanesa'],
 ['mortadela','Mortadela',310,12,3,28,15,'feta'],
 ['salame','Salame',420,24,2,35,10,'feta'],
 ['panceta','Panceta',540,37,1.4,42,10,'feta'],
 // Pescados y mariscos
 ['atun_aceite','Atún en aceite (escurrido)',198,29,0,8,120,'lata'],
 ['caballa','Caballa',205,19,0,14],
 ['sardinas','Sardinas en aceite',208,25,0,11,90,'lata'],
 ['langostinos','Langostinos',99,24,0.2,0.3],
 ['tilapia','Tilapia',128,26,0,2.7],
 ['merluza_rebozada','Merluza rebozada',200,13,14,10],
 ['surimi','Kanikama (surimi)',99,15,7,0.9,17,'barrita'],
 // Lácteos y huevos
 ['leche_semi','Leche parcialmente descremada',47,3.3,4.8,1.6,200,'vaso'],
 ['yogur_natural','Yogur natural entero',61,3.5,4.7,3.3,190,'pote'],
 ['yogur_desc','Yogur descremado',40,4,5.5,0.2,190,'pote'],
 ['queso_port_salut','Queso port salut',290,22,1,22,30,'porción'],
 ['queso_maquina','Queso de máquina (tybo)',330,26,1,25,20,'feta'],
 ['queso_parmesano','Queso parmesano',420,38,3.2,28,10,'cucharada'],
 ['queso_cheddar','Queso cheddar',400,25,1.3,33,20,'feta'],
 ['queso_untable_light','Queso untable descremado',100,13,4,3.5,15,'cucharada'],
 ['ricota_desc','Ricota descremada',110,11,4,5],
 ['crema','Crema de leche',340,2,3,35,15,'cucharada'],
 ['leche_polvo','Leche en polvo entera',496,26,38,27,25,'cucharada'],
 ['chocolatada','Leche chocolatada',85,3,12,3,200,'vaso'],
 // Panificados, cereales y pastas
 ['pan_hamburguesa','Pan de hamburguesa',270,9,48,4.5,60,'pan'],
 ['pan_arabe','Pan árabe',275,9,56,1.2,60,'pan'],
 ['rapiditas','Tortillas de trigo (rapiditas)',300,8,50,7.5,40,'tortilla'],
 ['bizcochitos','Bizcochitos de grasa',480,8,58,24,8,'bizcochito'],
 ['pan_tostado','Pan tostado',390,12,72,5.5,10,'tostada'],
 ['vainillas','Vainillas',390,8,78,5,8,'vainilla'],
 ['quinoa','Quinoa cocida',120,4.4,21,1.9],
 ['cuscus','Cuscús cocido',112,3.8,23,0.2],
 ['fideos_integrales','Fideos integrales cocidos',150,6,30,1.5],
 ['tapa_empanada','Tapa de empanada',290,7,50,6.5,30,'tapa'],
 ['prepizza','Prepizza (masa)',250,7.5,48,3],
 ['ravioles_verdura','Ravioles de verdura',170,7,26,4.5],
 ['sorrentinos','Sorrentinos de jamón y queso',200,9,26,7],
 ['lasagna','Lasaña de carne',135,8,12,6],
 ['canelones','Canelones de verdura con salsa',150,7,13,8],
 ['tarta_jyq','Tarta de jamón y queso',280,11,22,17,150,'porción'],
 ['tortilla_papa','Tortilla de papa',150,5,13,9,150,'porción'],
 ['pastel_papa','Pastel de papa',130,7,11,6.5],
 ['guiso_lentejas','Guiso de lentejas',110,7,14,3],
 ['locro','Locro',120,6,13,5],
 ['arroz_pollo','Arroz con pollo',150,10,17,4.5],
 ['fideos_tuco','Fideos con tuco',130,4.5,23,2.5],
 ['fideos_manteca','Fideos con manteca y queso',190,7,30,5],
 ['sandwich_mila','Sándwich de milanesa',270,14,26,12,250,'sándwich'],
 ['lomito','Lomito completo',240,14,18,12.5,350,'lomito'],
 ['pancho','Pancho con pan',260,9,27,13,100,'pancho'],
 ['tostado','Tostado de jamón y queso',290,13,28,14,120,'tostado'],
 // Snacks, dulces y postres
 ['papas_chips','Papas fritas de paquete',536,7,53,34,30,'puñado'],
 ['pochoclo','Pochoclo dulce',430,5,78,12,30,'puñado'],
 ['barra_proteica','Barra proteica',350,30,35,10,50,'barra'],
 ['galletitas_avena','Galletitas de avena',450,7,65,18,12,'galletita'],
 ['budin','Budín',380,5,55,15,50,'porción'],
 ['torta_chocolate','Torta de chocolate',370,5,50,17,100,'porción'],
 ['flan','Flan',130,4,22,3,120,'porción'],
 ['gelatina','Gelatina',60,1.5,13,0,120,'porción'],
 ['chocolate_amargo','Chocolate amargo 70 %',600,7.8,46,43,10,'cuadradito'],
 ['mantecol','Mantecol',560,12,45,37,25,'porción'],
 ['turron','Turrón de maní',420,8,62,16,25,'turrón'],
 // Frutas
 ['mango','Mango',60,0.8,15,0.4],
 ['sandia','Sandía',30,0.6,7.6,0.2],
 ['melon','Melón',34,0.8,8.2,0.2],
 ['arandanos','Arándanos',57,0.7,14.5,0.3],
 ['ciruela','Ciruela',46,0.7,11.4,0.3,70,'ciruela'],
 ['cerezas','Cerezas',63,1.1,16,0.2],
 ['pomelo','Pomelo',42,0.8,10.7,0.1],
 ['pasas','Pasas de uva',299,3.1,79,0.5,15,'cucharada'],
 ['datiles','Dátiles',282,2.5,75,0.4,8,'dátil'],
 // Verduras
 ['pepino','Pepino',15,0.7,3.6,0.1],
 ['remolacha','Remolacha',43,1.6,10,0.2],
 ['arvejas','Arvejas',81,5.4,14.5,0.4],
 ['chauchas','Chauchas',31,1.8,7,0.2],
 ['coliflor','Coliflor',25,1.9,5,0.3],
 ['repollo','Repollo',25,1.3,5.8,0.1],
 ['champinones','Champiñones',22,3.1,3.3,0.3],
 ['rucula','Rúcula',25,2.6,3.7,0.7],
 ['acelga','Acelga cocida',20,1.9,4.1,0.1],
 ['calabaza','Calabaza',40,1,9,0.5],
 // Legumbres y vegetales proteicos
 ['tofu','Tofu',76,8,1.9,4.8],
 ['hummus','Hummus',166,8,14,9.6,30,'cucharada'],
 // Salsas y aderezos
 ['ketchup','Ketchup',112,1.3,26,0.2,15,'cucharada'],
 ['mostaza','Mostaza',66,4,5.8,3.3,10,'cucharadita'],
 ['salsa_golf','Salsa golf',450,1,10,45,15,'cucharada'],
 ['chimichurri','Chimichurri',450,1,4,48,10,'cucharada'],
 ['tuco','Salsa de tomate (tuco)',50,1.5,8,1.5,100,'porción'],
 ['aceitunas','Aceitunas',145,1,3.8,15,4,'aceituna'],
 // Bebidas
 ['gaseosa_light','Gaseosa light o zero',1,0,0,0,250,'vaso'],
 ['agua_saborizada','Agua saborizada',20,0,5,0,250,'vaso'],
 ['isotonica','Bebida isotónica',24,0,6,0,500,'botella'],
 ['energizante','Bebida energizante',45,0,11,0,250,'lata'],
 ['licuado','Licuado de banana con leche',75,2.5,13,1.6,300,'vaso'],
 ['leche_almendras','Bebida de almendras sin azúcar',15,0.5,0.5,1.2,200,'vaso'],
 ['cafe','Café negro',2,0.3,0,0,150,'taza'],
 // Suplementos
 ['caseina','Proteína caseína',370,80,5,1.5,30,'scoop'],
 ['ganador','Ganador de peso',380,15,72,4,100,'porción'],
];
const ALIM={};[...ALIM_BASE,...ALIM_MAS].forEach(([id,n,kcal,p,c,g,ug,un])=>ALIM[id]={id,n,kcal,p,c,g,ug:ug||0,un:un||''});
function registrarAlim(a){ALIM[a.id]={id:a.id,n:a.n,kcal:+a.kcal||0,p:+a.p||0,c:+a.c||0,g:+a.g||0,ug:+a.ug||0,un:a.ug?'unidad':'',propio:true}}
const calc=(a,gr)=>{const f=gr/100;return{kcal:Math.round(a.kcal*f),p:r1(a.p*f),c:r1(a.c*f),g:r1(a.g*f)}};
function buscarAlim(q){
  const pal=norm(q.trim()).split(/\s+/).filter(Boolean);
  if(!pal.length)return[];
  return Object.values(ALIM).filter(a=>pal.every(w=>norm(a.n).includes(w)))
    .sort((a,b)=>norm(a.n).indexOf(pal[0])-norm(b.n).indexOf(pal[0])).slice(0,12);
}
function alList(){
  const el=$('#al-res');if(!el)return;
  const q=S.alQ||'',r=buscarAlim(q);
  el.innerHTML=(r.length&&!q.trim()&&r.some(a=>a.rg)?'<p class="memo-l">Recientes</p>':'')+(r.length?r.map(a=>`<button class="al-i" data-act="al-sel" data-id="${a.id}"${a.rg?` data-g="${a.rg}"`:''}><span>${esc(a.n)}${a.propio?' <small class="tag">propio</small>':''}${a.rg?` <small class="tag">la última vez ${fmt(a.rg)} g</small>`:''}</span><small class="num">${a.kcal} kcal · ${fmt(a.p)} g prot. cada 100 g</small></button>`).join('')
    :(q.trim()?`<p class="muted sm">No encontré "${esc(q)}". Podés crearlo con los datos de la etiqueta, acá abajo.</p>`:''));
}
function prevTxt(){
  const s=S.sel,a=s&&ALIM[s.id];if(!a)return'';
  const m=calc(a,num(s.gr)||0);
  return `${fmt(m.kcal)} kcal · Proteínas ${fmt(m.p)} g · Carbohidratos ${fmt(m.c)} g · Grasas ${fmt(m.g)} g`;
}
async function cargarDia(){
  const dia=S.com.dia;S.com.cargando=true;render();
  try{const l=await store.comidasDia(dia);if(S.com.dia===dia){S.com.lista=l.sort((a,b)=>String(a.hora).localeCompare(String(b.hora)));S.com.cargado=dia}}
  catch(e){console.error(e);toast('No pude traer las comidas de ese día.')}
  S.com.cargando=false;render();
}
// Atajos: repetir la misma comida de otro día y comidas frecuentes guardadas
const cuandoFue=d=>d===diaKey()?'hoy':d===moverDia(diaKey(),-1)?'ayer':diaTxt(d).slice(0,5);
// Nombre corto de un alimento para las listas: "Pechuga de pollo cocida" -> "Pechuga de pollo"
const corto=n=>String(n||'').replace(/\s*\(.*?\)/g,'').replace(/\b(cocid[oa]s?|hervid[oa]s?|al horno)\b/gi,'').replace(/\s+/g,' ').trim();
// Nombre que puso la persona (los viejos nombres armados solos no se muestran)
function nombreUsuario(c){
  if(c.nu)return c.nombre;
  const its=c.items||[],n=c.nombre||'';
  if(!n||!its.length)return n;
  const auto1=its.length>2?its.slice(0,2).map(i=>i.n).join(', ')+' y más':its.map(i=>i.n).join(' con ');
  return n===auto1||n===its[0].n||n===its.map(i=>i.n).join(' con ')||n===its.slice(0,2).map(i=>i.n).join(', ')+' y más'?'':n;
}
const etiquetaComida=c=>nombreUsuario(c)||(c.items||[]).slice(0,3).map(i=>corto(i.n)).join(' · ')+((c.items||[]).length>3?' …':'');
const filaComida=(act,id,nombre,detalle,kcal)=>`<button class="fav-b" data-act="${act}" data-id="${id}"><span class="fav-t"><b>${esc(nombre)}</b><small>${esc(detalle)}</small></span><span class="fav-k num">${fmt(kcal)}<small>kcal</small></span></button>`;
const TABS_SUM=[['buscar','Buscar'],['rec','Recientes'],['mis','Mis comidas'],['ant','Anteriores']];
function tabSumar(){
  const t=S.sumTab||'buscar';
  if(t==='buscar')return`<input id="al-q" type="search" autocomplete="off" placeholder="Buscá un alimento: pollo, arroz, banana…" value="${esc(S.alQ)}" aria-label="Buscar alimento"><div id="al-res" class="al-res"></div>
    <button class="link" data-act="nuevo-alim-t">${S.nuevoAlim?'Cerrar':'¿No está? Creá un alimento con los datos de la etiqueta'}</button>
    ${S.nuevoAlim?`<div class="man-form">
      <input id="na-n" maxlength="50" placeholder="Nombre. Ej: Yogur proteico de vainilla" aria-label="Nombre del alimento">
      <p class="muted sm">Valores cada 100 g, como figuran en la tabla nutricional del envase:</p>
      <div class="na-grid"><label class="fld">Calorías<input id="na-k" inputmode="decimal"></label><label class="fld">Proteínas (g)<input id="na-p" inputmode="decimal"></label><label class="fld">Carbohidratos (g)<input id="na-c" inputmode="decimal"></label><label class="fld">Grasas (g)<input id="na-g" inputmode="decimal"></label></div>
      <label class="fld">Gramos por unidad (opcional)<input id="na-u" inputmode="decimal" placeholder="Ej: 170 para un pote"></label>
      <button class="btn primary sm" data-act="nuevo-alim">Crear alimento</button></div>`:''}`;
  if(t==='rec'){
    const rec=S.recientes.filter(r=>ALIM[r.id]);
    return rec.length?`<div class="lista-al">${rec.map(r=>`<button class="al-i" data-act="al-sel" data-id="${r.id}" data-g="${r.gr}"><span>${esc(ALIM[r.id].n)}</span><small class="num">Última vez ${fmt(r.gr)} g · ${fmt(calc(ALIM[r.id],r.gr).kcal)} kcal</small></button>`).join('')}</div>`
      :`<p class="muted sm vacio">Acá van a aparecer los últimos alimentos que agregues, con los gramos que usaste.</p>`;
  }
  if(t==='mis')return S.favs.length?S.favs.map(f=>`<div class="fav">${filaComida('fav-usar',f.id,f.nombre,f.items.map(i=>`${corto(i.n)} ${i.porcion||''}`.trim()).join(' · '),sumar(f.items).kcal)}<button class="ico" data-act="fav-x" data-id="${f.id}" aria-label="Borrar ${esc(f.nombre)}">×</button></div>`).join('')
    :`<p class="muted sm vacio">Todavía no armaste ninguna. Cuando tengas un plato cargado, tocá "Guardar como comida armada" y después lo sumás con un toque, en cualquier comida del día.</p>`;
  // Anteriores: de otros días, sin repetir, cualquier momento del día
  const vistos=new Set();
  const ant=(S.comRec||[]).filter(c=>c.dia!==S.com.dia).sort((a,b)=>(b.dia+b.hora).localeCompare(a.dia+a.hora))
    .filter(c=>{const k=norm(etiquetaComida(c));if(vistos.has(k))return false;vistos.add(k);return true});
  if(!ant.length)return`<p class="muted sm vacio">Acá vas a ver lo que comiste en los últimos días, para repetirlo con un toque.</p>`;
  return ant.slice(0,S.verAnt?20:6).map(c=>filaComida('repetir',c.id,etiquetaComida(c),`${c.tipo} · ${cuandoFue(c.dia)}`,c.kcal||0)).join('')
    +(ant.length>6?`<button class="link" data-act="ver-ant">${S.verAnt?'Ver menos':`Ver más (${Math.min(ant.length,20)})`}</button>`:'');
}
function vSumar(){
  const s=S.sel,a=s&&ALIM[s.id],pl=S.plato.items,tp=sumar(pl);
  if(!S.sumOpen&&!pl.length&&!a)return`<button class="btn primary big" data-act="sum-abrir">+ Sumar comida</button>`;
  const chips=a?[[100,'100 g'],...(a.ug?[[a.ug,`1 ${a.un} (${fmt(a.ug)} g)`],[a.ug*2,`2 (${fmt(a.ug*2)} g)`]]:[])]:[];
  const tab=S.sumTab||'buscar';
  return`<section class="card add-com">
    <div class="sec-h"><h3>Sumar comida</h3><button class="link" data-act="sum-cerrar">Cerrar</button></div>
    <label class="fld">¿Qué comida es?<select id="plato-tipo" class="sel">${TIPOS_COM.map(x=>`<option${x===S.plato.tipo?' selected':''}>${x}</option>`).join('')}</select></label>
    ${a?`<div class="al-sel">
        <div class="al-sel-h"><b>${esc(a.n)}</b><button class="ico" data-act="al-x" aria-label="Elegir otro alimento">×</button></div>
        <label class="fld">Cantidad en gramos<input id="al-g" inputmode="decimal" value="${esc(s.gr)}"></label>
        <div class="chips-g">${chips.map(([g,t])=>`<button class="chip-g${String(g)===String(s.gr)?' on':''}" data-act="al-gr" data-g="${g}">${esc(t)}</button>`).join('')}</div>
        <p class="al-prev num" id="al-prev">${prevTxt()}</p>
        <button class="btn primary" data-act="al-add">Agregar al plato</button>
      </div>`
    :`<div class="tabs-s" role="tablist">${TABS_SUM.map(([k,t])=>`<button role="tab" aria-selected="${k===tab}" class="${k===tab?'on':''}" data-act="sum-tab" data-t="${k}">${t}</button>`).join('')}</div>
      <div class="tab-c">${tabSumar()}</div>`}
    ${pl.length?`<div class="plato"><p class="memo-l">Tu ${S.plato.tipo.toLowerCase()}</p>
      ${pl.map((it,k)=>`<div class="pl-it"><div><b>${esc(corto(it.n))}</b><small class="num">${esc(it.porcion)} · P ${fmt(it.p)} · C ${fmt(it.c)} · G ${fmt(it.g)}</small></div><b class="num">${fmt(it.kcal)} kcal</b><button class="ico" data-act="pl-x" data-k="${k}" aria-label="Quitar ${esc(it.n)}">×</button></div>`).join('')}
      <div class="pl-tot num"><span>Total</span><b>${fmt(tp.kcal)} kcal · P ${fmt(r1(tp.p))} g</b></div>
      <input id="plato-n" maxlength="60" placeholder="Nombre (opcional). Ej: post entreno" value="${esc(S.plato.nombre)}" aria-label="Nombre de la comida">
      <button class="btn primary big" data-act="plato-guardar">Guardar ${S.plato.tipo.toLowerCase()}</button>
      <button class="link" data-act="fav-guardar">Guardar como comida armada</button></div>`:''}
  </section>`;
}
// Lo que comiste en el día, agrupado por comida
function vComidasDia(l,dia){
  const hoy=diaKey();
  if(S.com.cargando&&S.com.cargado!==dia)return`<p class="muted">Cargando las comidas…</p>`;
  if(!l.length)return`<p class="muted vacio-dia">Todavía no cargaste comidas ${dia===hoy?'hoy':'ese día'}.</p>`;
  return`<section class="sec"><h3>${dia===hoy?'Lo que comiste hoy':'Lo que comiste ese día'}</h3>${TIPOS_COM.map(tp=>{
    const g=l.filter(c=>c.tipo===tp);if(!g.length)return'';const st=sumar(g);
    return`<div class="dia-com"><div class="dc-h"><b>${tp}</b><span class="muted sm num">${g.map(c=>horaDe(c.hora)).join(' · ')} h</span><span class="dc-k num">${fmt(st.kcal)} kcal</span></div>
      ${g.map(c=>{const nom=nombreUsuario(c);return`${nom?`<p class="dc-n">${esc(nom)}</p>`:''}
        ${(c.items||[]).map(i=>`<div class="dc-it"><span>${esc(corto(i.n))} <small class="num">${esc(i.porcion||'')}</small></span><span class="num">${fmt(i.kcal||0)}</span></div>`).join('')}
        <div class="dc-f"><span class="muted sm num">P ${fmt(r1(c.p||0))} g · C ${fmt(r1(c.c||0))} g · G ${fmt(r1(c.g||0))} g</span><button class="link danger-t sm" data-act="pedir" data-k="com-${c.id}">Borrar</button></div>
        ${S.confirm==='com-'+c.id?`<div class="row"><span class="warn">¿Borrar esta comida?</span><button class="btn danger sm" data-act="si" data-k="com-${c.id}">Sí, borrar</button><button class="btn ghost sm" data-act="cancel">Cancelar</button></div>`:''}`}).join('<hr class="dc-sep">')}
    </div>`}).join('')}</section>`;
}
function vComida(){
  const m=metas(),{kcal,p}=m,n=S.nut,dia=S.com.dia,hoy=diaKey(),l=S.com.cargado===dia?S.com.lista:[],t=sumar(l),resta=kcal-t.kcal;
  const barra=(v,meta)=>meta?`<div class="mbar"><i style="width:${Math.min(100,v/meta*100)}%"></i></div>`:'';
  let h=`<div class="wrap"><header class="top">${LOGO}<h1>Comida</h1></header>`;
  if(!n||S.nutEdit)h+=vNutSetup();
  if(S.nutEdit)return h+'</div>';
  h+=`<div class="dia-nav"><button class="ico" data-act="com-prev" aria-label="Día anterior">‹</button><b>${dia===hoy?'Hoy':dia===moverDia(hoy,-1)?'Ayer':esc(diaTxt(dia))}</b><button class="ico" data-act="com-next" aria-label="Día siguiente"${dia>=hoy?' disabled':''}>›</button></div>
  <section class="kcal-card">
    ${n?`<span class="fase-chip">${FASES[n.fase].t} · mantenimiento ≈ ${fmt(m.tdee)} kcal</span>`:''}
    <div class="kcal-top"><div><span class="kcal-big num">${fmt(t.kcal)}</span><span class="kcal-meta num"> / ${fmt(kcal)} kcal</span></div><span class="kcal-rest${resta<0?' over':''}">${resta>=0?`Te quedan ${fmt(resta)}`:`Te pasaste ${fmt(-resta)}`}</span></div>
    <div class="kbar"><i style="width:${Math.min(100,t.kcal/kcal*100)}%"></i></div>
    <div class="macros">
      <div><b class="num">${fmt(r1(t.p))} g</b><span>Proteínas · meta ${p} g</span>${barra(t.p,p)}</div>
      <div><b class="num">${fmt(r1(t.c))} g</b><span>Carbohidratos${m.c?` · meta ${m.c} g`:''}</span>${barra(t.c,m.c)}</div>
      <div><b class="num">${fmt(r1(t.g))} g</b><span>Grasas${m.g?` · meta ${m.g} g`:''}</span>${barra(t.g,m.g)}</div>
    </div>
    ${n?`<button class="link" data-act="nut-editar">Cambiar plan</button>`:''}
  </section>`;
  h+=vComidasDia(l,dia);
  h+=vSumar();
  if(l.length)h+=`<button class="btn ghost full" data-act="dia-ver">Ver resumen detallado del día</button>`;
  if(n)h+=`<section class="card tips"><h3>Qué ajustar ${dia===hoy?'hoy':'ese día'}</h3><ul>${consejos(t,m).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`;
  if(n)h+=`<p class="muted sm">Los cálculos son estimaciones generales (fórmula de Mifflin-St Jeor y tu nivel de entrenamiento). Si tenés alguna condición de salud, consultá con un nutricionista.</p>`;
  return h+pie()+'</div>';
}
// ---------- Running ----------
const TIPOS_RUN=['Rodaje','Fondo','Intervalos','Carrera'];
const TIPO_RUN_INFO={
  Rodaje:'Salida normal a ritmo cómodo, en la que podrías ir hablando. Es la base de todo: suma kilómetros sin cansarte de más.',
  Fondo:'La salida más larga de la semana, también tranquila. Sirve para ganar resistencia y poder correr más distancia.',
  Intervalos:'Tramos rápidos con pausas suaves o caminando entre medio. Sirve para mejorar la velocidad y el corazón.',
  Carrera:'Una competencia o una prueba en la que vas a fondo para medir tu mejor tiempo.'};
const OBJ_RUN={
  '5k':{t:'Correr 5 km sin parar',d:'Si recién empezás o hoy tenés que caminar en algún tramo.'},
  'ritmo':{t:'Correr más rápido',d:'Ya corrés 5 km y querés bajar tu ritmo por kilómetro.'},
  '10k':{t:'Llegar a 10 km',d:'Querés aumentar la distancia hasta correr 10 km.'},
  'salud':{t:'Correr por salud',d:'Sumar cardio sin un objetivo de tiempo ni distancia.'}};
const seg2txt=s=>`${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,'0')}`;
const ritmoSeg=c=>c.min*60/c.km;
const ritmoTxt=c=>seg2txt(ritmoSeg(c))+' min/km';
const kcalRun=c=>Math.round((pesoActual()||75)*c.km);
function kmSemana(off=0){const ini=inicioSemana();ini.setDate(ini.getDate()-7*off);const k0=diaKey(ini),f=new Date(ini);f.setDate(f.getDate()+7);const k1=diaKey(f);return S.carreras.filter(c=>c.dia>=k0&&c.dia<k1).reduce((t,c)=>t+c.km,0)}
function carrerasSemana(){const k0=diaKey(inicioSemana());return S.carreras.filter(c=>c.dia>=k0)}
// Nivel actual a partir de las últimas 4 semanas (si no hay datos, valores de principiante)
function nivelRun(){
  const rec=S.carreras.filter(c=>c.dia>=moverDia(diaKey(),-28)),base=rec.length?rec:S.carreras.slice(-5);
  const suaves=base.filter(c=>c.tipo!=='Intervalos');
  const ritmos=(suaves.length?suaves:base).map(ritmoSeg).sort((a,b)=>a-b);
  const med=ritmos.length?ritmos[Math.floor(ritmos.length/2)]:450;
  return{ritmo:med,largo:base.length?Math.max(...base.map(c=>c.km)):3,hay:base.length>0};
}
// Plan de la semana según objetivo, días y nivel
function planRun(){
  const p=S.runPlan;if(!p)return[];
  const n=nivelRun(),suave=n.ritmo+20,rapido=Math.max(240,n.ritmo-40),r=x=>Math.max(1,Math.round(x*2)/2);
  const S_=(tipo,que,detalle)=>({tipo,que,detalle});
  const rod=(km,txt)=>S_('Rodaje',`${fmt(km)} km tranquilo`,`A unos ${seg2txt(suave)} min/km o más lento. ${txt||'Tenés que poder hablar mientras corrés.'}`);
  let l=[];
  if(p.obj==='5k'){
    const meta=Math.min(5,r(n.largo+0.5));
    l=[rod(r(Math.min(meta,n.largo))),S_('Intervalos','6 × (2 min trotando + 1 min caminando)','Alternás trote suave y caminata. Cada semana sumá 30 segundos al trote hasta que no necesites caminar.'),
       S_('Fondo',`${fmt(meta)} km sin parar`,`Lo más lento que puedas sin caminar. ${meta>=5?'¡Ya estás en la distancia objetivo!':'Cada semana sumá medio kilómetro.'}`)];
  }else if(p.obj==='ritmo'){
    l=[rod(r(Math.min(5,n.largo*0.8))),S_('Intervalos','6 × 400 m rápido + 90 s suave',`Los tramos rápidos a unos ${seg2txt(rapido)} min/km. Entre tramo y tramo trotá o caminá 90 segundos. Sumá 10 min de trote suave antes y después.`),
       S_('Fondo',`${fmt(r(n.largo+1))} km tranquilo`,`A unos ${seg2txt(suave)} min/km. Correr más lento en el fondo te deja descansado para ir rápido en los intervalos.`)];
  }else if(p.obj==='10k'){
    l=[rod(r(Math.max(3,n.largo*0.6))),S_('Intervalos','5 × 1 km a ritmo vivo + 2 min suave',`El kilómetro rápido a unos ${seg2txt(Math.max(240,n.ritmo-20))} min/km.`),
       S_('Fondo',`${fmt(Math.min(12,r(n.largo+1)))} km tranquilo`,'Cada semana sumá 1 km hasta llegar a 10. Cada 3 o 4 semanas hacé una semana más corta para recuperar.')];
  }else{
    l=[S_('Rodaje','30 min tranquilo','Ritmo de charla. Si te cansás, caminá un minuto y seguí.'),S_('Rodaje','30 a 40 min tranquilo','Mismo ritmo cómodo.'),S_('Fondo','45 min tranquilo','La más larga de la semana, sin apurarte.')];
  }
  if(p.dias===2)l=l.filter(x=>x.tipo!=='Intervalos'||p.obj==='ritmo').slice(0,2);
  if(p.dias>=4)l.splice(1,0,rod(r(Math.max(2,n.largo*0.5)),'Una salida corta para sumar kilómetros sin cansarte.'));
  // marcar como hechas según lo registrado esta semana (por tipo)
  const hechas=carrerasSemana().map(c=>c.tipo);
  l.forEach(x=>{const i=hechas.indexOf(x.tipo);if(i>=0){x.hecha=true;hechas.splice(i,1)}});
  return l;
}
function tiposRadio(sel){
  return`<div class="fases tipos-run">${TIPOS_RUN.map((t,i)=>`<label class="fase"><input type="radio" name="run-tipo" id="run-tipo-${i}" value="${t}"${t===sel?' checked':''}><span><b>${t}</b><small>${TIPO_RUN_INFO[t]}</small></span></label>`).join('')}</div>`;
}
function runForm(){
  const prox=planRun().find(x=>!x.hecha);
  return`<div class="man-form run-form"><h3>Registrar carrera</h3>
    <div class="nut-grid"><label class="fld">Fecha<input id="run-dia" type="date" value="${diaKey()}" max="${diaKey()}"></label><label class="fld">Distancia (km)<input id="run-km" inputmode="decimal" placeholder="4"></label><label class="fld">Tiempo (min)<input id="run-min" inputmode="decimal" placeholder="35"></label></div>
    <p class="memo-l">¿Qué tipo de salida fue?</p>${tiposRadio(prox?.tipo||'Rodaje')}
    <input id="run-nota" maxlength="200" placeholder="Nota (opcional). Ej: me costó el último km">
    <div class="row"><button class="btn primary sm" data-act="run-guardar">Guardar carrera</button><button class="btn ghost sm" data-act="run-form">Cancelar</button></div></div>`;
}
function runHoyHtml(){
  const sem=kmSemana(),ult=S.carreras[S.carreras.length-1],prox=planRun().find(x=>!x.hecha);
  return`<section class="sec"><div class="sec-h"><h3>Running</h3>${sem?`<span class="muted num">${fmt(r1(sem))} km esta semana</span>`:''}</div>
    ${S.runForm?runForm():`<div class="card run-card">
      ${prox?`<p class="sm"><b>Te toca:</b> ${esc(prox.tipo)} · ${esc(prox.que)}</p>`:S.runPlan?'<p class="sm"><b>¡Cumpliste todas las salidas de la semana!</b></p>':''}
      ${ult?`<p class="sm muted">Última: ${fmt(ult.km)} km en ${fmt(ult.min)} min · ${ritmoTxt(ult)} · ${cuandoFue(ult.dia)}</p>`:'<p class="muted sm">Registrá tus salidas, elegí un objetivo y te armo un plan semanal para mejorar.</p>'}
      <div class="row"><button class="btn primary sm" data-act="run-form">+ Registrar carrera</button><button class="btn ghost sm" data-act="run-ver">Ver mi running</button></div></div>`}</section>`;
}
// Gráfico de ritmo: más arriba es más rápido
function graficoRitmo(l){
  if(l.length<2)return`<p class="muted sm">Con dos salidas o más vas a ver acá cómo cambia tu ritmo.</p>`;
  const W=320,H=170,L=44,R=46,T=14,B=24,vs=l.map(ritmoSeg);
  let lo=Math.min(...vs),hi=Math.max(...vs);if(hi-lo<30){hi+=15;lo-=15}
  const x=i=>L+(W-L-R)*i/(l.length-1),y=v=>T+(H-T-B)*(v-lo)/(hi-lo);
  const d=vs.map((v,i)=>`${i?'L':'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(''),lx=x(l.length-1),ly=y(vs[vs.length-1]);
  return`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución del ritmo por kilómetro">
    ${[lo,(lo+hi)/2,hi].map(t=>`<line class="grid" x1="${L}" x2="${W-R}" y1="${y(t)}" y2="${y(t)}"/><text class="lbl" x="${L-6}" y="${y(t)+3}" text-anchor="end">${seg2txt(t)}</text>`).join('')}
    <path class="ln" d="${d}"/>${vs.slice(0,-1).map((v,i)=>`<circle class="dt" cx="${x(i)}" cy="${y(v)}" r="3"/>`).join('')}
    <circle class="end" cx="${lx}" cy="${ly}" r="5"/><text class="endl" x="${lx+8}" y="${ly+4}">${seg2txt(vs[vs.length-1])}</text>
    <text class="lbl" x="${L}" y="${H-6}">${diaTxt(l[0].dia).slice(0,5)}</text><text class="lbl" x="${W-R}" y="${H-6}" text-anchor="end">${diaTxt(l[l.length-1].dia).slice(0,5)}</text></svg>`;
}
function objRunForm(){
  const p=S.runPlan||{obj:'5k',dias:3};
  return`<section class="card onb"><h2>Tu objetivo de running</h2><p class="muted">Elegí qué querés lograr y cuántos días por semana podés correr. Con eso y tus salidas te armo el plan de la semana.</p>
    <form id="f-run" class="fp"><fieldset><legend>¿Qué querés lograr?</legend><div class="fases objs-run">${Object.entries(OBJ_RUN).map(([k,o])=>`<label class="fase"><input type="radio" name="robj" id="robj-${k}" value="${k}"${p.obj===k?' checked':''}><span><b>${o.t}</b><small>${o.d}</small></span></label>`).join('')}</div></fieldset>
    <fieldset><legend>Días de running por semana</legend><div class="seg">${[2,3,4].map(d=>`<label><input type="radio" name="rdias" id="rdias-${d}" value="${d}"${p.dias===d?' checked':''}><span>${d} días</span></label>`).join('')}</div></fieldset>
    <div class="row"><button class="btn primary" type="submit">Armar mi plan</button>${S.runPlan?'<button class="btn ghost" type="button" data-act="run-obj">Cancelar</button>':''}</div></form></section>`;
}
function vRunning(){
  const l=S.carreras,p=S.runPlan,plan=planRun(),n=nivelRun();
  let h=`<div class="wrap"><button class="link volver" data-act="run-volver">‹ Volver</button><header class="top"><p class="eyebrow">Tu progreso corriendo</p><h1>Running</h1></header>`;
  if(!p||S.runObjEdit)h+=objRunForm();
  if(p&&!S.runObjEdit){
    h+=`<section class="sec"><div class="sec-h"><h3>Esta semana te toca</h3><button class="link" data-act="run-obj">Cambiar objetivo</button></div>
      <p class="muted sm">Objetivo: ${OBJ_RUN[p.obj].t} · ${p.dias} días por semana${n.hay?` · tu ritmo cómodo hoy ronda los ${seg2txt(n.ritmo)} min/km`:''}</p>
      ${plan.map(x=>`<div class="run-ses${x.hecha?' hecha':''}"><span class="run-chk">${x.hecha?'✓':''}</span><div><b>${esc(x.tipo)} · ${esc(x.que)}</b><small>${esc(x.detalle)}</small></div></div>`).join('')}
      <p class="muted sm">Entre una salida y otra dejá al menos un día. No subas más de 10 % los km de una semana a la otra.</p></section>`;
  }
  h+=S.runForm?runForm():`<button class="btn primary full" data-act="run-form">+ Registrar carrera</button>`;
  if(l.length){
    const mejor=l.filter(c=>c.km>=3).sort((a,b)=>ritmoSeg(a)-ritmoSeg(b))[0];
    const sems=[5,4,3,2,1,0].map(o=>({o,km:kmSemana(o)})),max=Math.max(1,...sems.map(s=>s.km));
    const suaves=l.filter(c=>c.tipo!=='Intervalos').slice(-20);
    h+=`<div class="tiles"><div class="tile"><b class="num">${fmt(r1(kmSemana()))} km</b><span>Esta semana</span></div><div class="tile"><b class="num">${fmt(r1(l.reduce((t,c)=>t+c.km,0)))} km</b><span>En total (${l.length} ${l.length===1?'salida':'salidas'})</span></div>
      <div class="tile"><b class="num">${mejor?seg2txt(ritmoSeg(mejor)):'—'}</b><span>Mejor ritmo (3 km o más)</span></div><div class="tile"><b class="num">${fmt(r1(Math.max(...l.map(c=>c.km))))} km</b><span>Salida más larga</span></div></div>
      <section class="sec"><h3>Tu ritmo por kilómetro</h3><div class="card">${graficoRitmo(suaves)}<p class="muted sm">Más arriba es más rápido. No incluye los intervalos.</p></div></section>
      <section class="sec"><h3>Kilómetros por semana</h3><div class="card"><div class="run-sem">${sems.map(s=>`<div><i style="height:${Math.round(s.km/max*100)}%"></i><b class="num">${s.km?fmt(r1(s.km)):''}</b><span>${s.o?(()=>{const d=inicioSemana();d.setDate(d.getDate()-7*s.o);return diaTxt(diaKey(d)).slice(0,5)})():'Esta'}</span></div>`).join('')}</div><p class="muted sm">Cada barra es una semana, de lunes a domingo.</p></div></section>
      <section class="sec"><h3>Tus salidas</h3>${[...l].reverse().slice(0,30).map(c=>`<div class="meal"><div class="meal-t"><b>${esc(c.tipo)} · ${fmt(c.km)} km en ${fmt(c.min)} min</b><small>${diaTxt(c.dia)} · ${ritmoTxt(c)} · ≈ ${fmt(kcalRun(c))} kcal${c.nota?' · '+esc(c.nota):''}</small></div><button class="ico" data-act="pedir" data-k="run-${c.id}" aria-label="Borrar carrera">×</button></div>
        ${S.confirm==='run-'+c.id?`<div class="row"><span class="warn">¿Borrar esta carrera?</span><button class="btn danger sm" data-act="si" data-k="run-${c.id}">Sí, borrar</button><button class="btn ghost sm" data-act="cancel">Cancelar</button></div>`:''}`).join('')}</section>`;
  }
  h+=`<section class="sec"><h3>Qué es cada tipo de salida</h3><div class="card">${TIPOS_RUN.map(t=>`<p><b>${t}:</b> ${TIPO_RUN_INFO[t]}</p>`).join('')}</div></section>`;
  return h+pie()+'</div>';
}
function runProgHtml(){
  if(!S.carreras.length&&!S.runPlan)return'';
  return`<section class="sec"><h3>Running</h3><div class="card run-card"><p class="sm"><b>${fmt(r1(kmSemana()))} km</b> esta semana · ${S.carreras.length} ${S.carreras.length===1?'salida':'salidas'} en total</p><button class="btn ghost sm" data-act="run-ver">Ver mi running</button></div></section>`;
}
// ---------- Series por músculo, estancamiento y medidas ----------
function volumenSemanal(){
  const desde=Date.now()-7*864e5,v={};
  for(const s of S.sesiones){
    if(Date.parse(s.fecha)<desde)break;
    for(const e of s.ej){const ex=EX[e.id];if(!ex)continue;const n=e.sets.filter(x=>tipo(x)==='E').length;if(!n)continue;
      v[ex.m]=(v[ex.m]||0)+n;ex.sec.forEach(m=>v[m]=(v[m]||0)+n*0.5)}
  }
  return v;
}
const MUSC_PPAL=['Pecho','Espalda','Hombros','Bíceps','Tríceps','Cuádriceps','Femorales','Glúteos','Gemelos','Core'];
function volHtml(){
  const v=volumenSemanal();
  const filas=MUSC.filter(m=>MUSC_PPAL.includes(m)||v[m]).map(m=>{const x=r1(v[m]||0),est=x<10?'bajo':x<=20?'ok':'alto';
    return`<div class="vs-f ${est}"><span>${m}</span><div class="vs-bar"><b class="vs-z"></b><i style="width:${Math.min(100,x/25*100)}%"></i></div><span class="num">${fmt(x)}</span></div>`}).join('');
  const bajos=MUSC_PPAL.filter(m=>(v[m]||0)<10&&m!=='Core'&&m!=='Gemelos');
  return`<section class="sec"><h3>Series por músculo (últimos 7 días)</h3><div class="card vs">${filas}
    <p class="muted sm">La franja marcada va de 10 a 20 series efectivas por semana, lo que suele recomendarse para ganar músculo. Si un ejercicio trabaja un músculo de forma secundaria, suma media serie.</p>
    ${S.sesiones.length&&bajos.length?`<p class="sm"><b>Poco trabajados esta semana:</b> ${bajos.join(', ')}.</p>`:''}</div></section>`;
}
// Mejor marca por entrenamiento (más reciente primero)
function historialEj(id){
  const ex=EX[id],out=[];
  for(const s of S.sesiones){const e=s.ej.find(x=>x.id===id);if(!e)continue;const ef=e.sets.filter(x=>tipo(x)==='E');if(!ef.length)continue;
    out.push(Math.max(...ef.map(x=>ex&&(ex.eq==='corporal'||ex.seg)?x.reps:e1(x.kg||0,x.reps))))}
  return out;
}
// Estancado: en los últimos 3 entrenamientos no superó la marca del anterior a esos 3
function estancado(id){const h=historialEj(id);return h.length>=4&&Math.max(h[0],h[1],h[2])<=h[3]*1.005}
function estancadosHtml(){
  const ids=[...new Set(S.sesiones.flatMap(s=>s.ej.map(e=>e.id)))].filter(id=>EX[id]&&estancado(id));
  if(!ids.length)return'';
  return`<section class="sec"><h3>Ejercicios estancados</h3><div class="card est">${ids.map(id=>`<p><b>${esc(EX[id].n)}</b><br><span class="muted sm">3 entrenamientos seguidos sin superar tu mejor marca.</span></p>`).join('')}
    <p class="sm">Qué probar: una semana de descarga (10 % menos de peso, mismas repeticiones), cambiar el rango de repeticiones (por ejemplo de 6–10 a 10–15) o cambiar a una variante con el botón ⇄ en Plan. Revisá también si estás durmiendo y comiendo lo suficiente.</p></div></section>`;
}
const MEDIDAS=[['cintura','Cintura'],['cadera','Cadera'],['pecho','Pecho'],['brazo','Brazo'],['muslo','Muslo']];
function medidasHtml(){
  const ult=S.medidas[S.medidas.length-1],pri=S.medidas[0],hoy=diaKey(),mh=S.medidas.find(x=>x.dia===hoy)||{};
  const cambio=S.medidas.length>1?MEDIDAS.filter(([k])=>pri[k]!=null&&ult[k]!=null).map(([k,t])=>`${t} ${conSigno(ult[k]-pri[k],1)} cm`).join(' · '):'';
  return`<section class="sec"><h3>Medidas corporales</h3><div class="card">
    <p class="muted sm">Medite una vez por semana, a la mañana y siempre en el mismo lugar. En definición lo ideal es que baje la cintura sin que baje el brazo.</p>
    <div class="med-grid">${MEDIDAS.map(([k,t])=>`<label class="fld">${t} (cm)<input id="med-${k}" inputmode="decimal" value="${mh[k]??''}" placeholder="${ult?.[k]??''}"></label>`).join('')}</div>
    <button class="btn primary sm" data-act="med-guardar">${S.medidas.some(x=>x.dia===hoy)?'Actualizar las medidas de hoy':'Guardar las medidas de hoy'}</button>
    ${S.medidas.length?`<div class="rd-tw"><table class="rd-t"><thead><tr><th>Fecha</th>${MEDIDAS.map(([,t])=>`<th>${t}</th>`).join('')}</tr></thead><tbody>${S.medidas.slice(-6).reverse().map(x=>`<tr><td>${diaTxt(x.dia).slice(0,5)}</td>${MEDIDAS.map(([k])=>`<td class="num">${x[k]!=null?fmt(x[k]):'—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
    ${cambio?`<p class="sm"><b>Cambio desde el ${diaTxt(pri.dia).slice(0,5)}:</b> ${cambio}</p>`:''}
  </div></section>`;
}
// Barra y discos del gimnasio (para el cálculo de discos por lado)
const DISCOS=[25,20,15,10,5,2.5,1.25];
function cfgDiscos(){const c=S.perfil?.discos||ls.get('hierro:discos');return c&&c.barra?c:{barra:20,discos:DISCOS}}
function discosHtml(){
  const c=cfgDiscos();
  return`<section class="sec"><h3>Barra y discos de tu gimnasio</h3><p class="muted sm">Se usan para decirte qué discos poner de cada lado.</p>
    <div class="seg">${[20,15,10].map(b=>`<label><input type="radio" name="barra" id="barra-${b}" value="${b}"${c.barra===b?' checked':''}><span>Barra de ${b} kg</span></label>`).join('')}</div>
    <div class="seg">${DISCOS.map(p=>`<label><input type="checkbox" class="disco-chk" id="disco-${String(p).replace('.','-')}" value="${p}"${c.discos.includes(p)?' checked':''}><span>${fmt(p)} kg</span></label>`).join('')}</div></section>`;
}
// ---------- Aprender: musculación, consejos de entrenador y biomecánica ----------
const CAT_APR=[['nuevo','Estudios nuevos'],['fuentes','Para leer y mirar'],['musc','Musculación'],['pt','Consejos de entrenador'],['bio','Biomecánica']];
const APRENDER=[
 {c:'musc',t:'Cómo se gana músculo',p:[
  'El músculo crece cuando le pedís un poco más de lo que está acostumbrado y después le das tiempo y comida para recuperarse. Esto se llama sobrecarga progresiva.',
  '• Volumen: entre 10 y 20 series efectivas por músculo por semana es lo que mejor funciona para la mayoría. Lo ves en Progreso → Series por músculo.',
  '• Frecuencia: entrenar cada músculo 2 veces por semana suele rendir más que 1 sola vez con el mismo volumen.',
  '• Esfuerzo: las series cuentan si terminan cerca del fallo, a 1–3 repeticiones de no poder más. Las series cómodas suman poco.',
  '• Paciencia: los primeros meses se gana rápido. Después, entre un cuarto y medio kilo de músculo por mes ya es un muy buen ritmo.']},
 {c:'musc',t:'Series, repeticiones y descansos',p:[
  '• Fuerza: de 1 a 6 repeticiones con cargas pesadas.',
  '• Músculo: casi cualquier rango entre 6 y 20 repeticiones funciona si llegás cerca del fallo. Lo práctico es usar 6–10 en los ejercicios grandes y 10–15 en los de aislamiento.',
  '• Descansos: 2 a 3 minutos en sentadilla, peso muerto, press y remos pesados; 1 a 2 minutos en máquinas y ejercicios chicos. Descansar poco en los grandes te hace levantar menos y progresar menos.',
  '• Calentamiento y aproximación no cuentan como series efectivas: por eso la app las separa.']},
 {c:'musc',t:'Cómo progresar semana a semana',p:[
  'La app usa doble progresión: tenés un rango (por ejemplo 8–12). Cuando hacés 12 en todas las series, subís el peso y volvés a 8.',
  '• Subí de a poco: 2,5 kg en barra, 1–2 kg en mancuernas. En ejercicios chicos (laterales, curl) a veces conviene sumar repeticiones antes que peso.',
  '• Si un ejercicio no mejora en 3 entrenamientos, hacé una semana de descarga (10 % menos de peso) o cambiá el rango o la variante.',
  '• Cada 6 a 8 semanas de entrenamiento duro viene bien una semana más liviana para recuperar articulaciones y ganas.']},
 {c:'musc',t:'Recuperación: sueño, proteína y agujetas',p:[
  '• Dormí 7 a 9 horas: con poco sueño bajan la fuerza, la recuperación y el hambre se descontrola.',
  '• Proteína: entre 1,6 y 2,2 g por kilo de peso por día, repartida en 3 a 5 comidas. En definición conviene ir a la parte alta.',
  '• Las agujetas (dolor muscular de los días siguientes) no indican que el entrenamiento fue bueno. Aparecen más con ejercicios nuevos o al volver después de un tiempo.',
  '• Un músculo suele estar listo para entrenar fuerte de nuevo en 48 a 72 horas: lo ves en Hoy → Recuperación muscular.']},
 {c:'musc',t:'Cómo calentar bien',p:[
  '1. 5 minutos de algo suave (bici, cinta, remo) para subir la temperatura.',
  '2. En el primer ejercicio pesado, series de aproximación: por ejemplo, si vas a hacer 80 kg, hacé 40 kg × 8, 60 kg × 4 y 70 kg × 2.',
  '3. En los ejercicios siguientes alcanza con 1 serie liviana.',
  'Los estiramientos largos antes de entrenar no hacen falta y pueden bajar un poco la fuerza. Si te sirven para moverte mejor, que sean cortos y dinámicos.']},
 {c:'pt',t:'Técnica antes que peso',p:[
  'Mover más peso con mala técnica no te hace más fuerte: carga las articulaciones y le quita trabajo al músculo que querés entrenar.',
  '• Usá todo el recorrido que tu cuerpo permita sin dolor.',
  '• Controlá la bajada (unos 2 segundos) y subí con intención.',
  '• Si para hacer la última repetición tenés que balancearte o cambiar la técnica, esa repetición no cuenta.',
  '• Grabarte de costado con el celular es la forma más simple de corregir la técnica.']},
 {c:'pt',t:'Cuánto apretar: repeticiones en reserva',p:[
  'Repeticiones en reserva (RIR) es cuántas repeticiones más podrías haber hecho al terminar la serie.',
  '• RIR 0: no podés hacer ni una más (fallo).',
  '• RIR 1–2: la zona ideal para la mayoría de las series efectivas.',
  '• RIR 3–4: series de técnica o semanas de descarga.',
  'En ejercicios pesados y con riesgo (sentadilla, peso muerto, banca sin ayudante) quedate en RIR 1–3. En máquinas y aislamiento podés llegar al fallo en la última serie.']},
 {c:'pt',t:'Errores comunes',p:[
  '• Cambiar de rutina todas las semanas: el cuerpo necesita repetir los mismos ejercicios para progresar. Mantené un programa al menos 8 a 12 semanas.',
  '• No registrar: sin saber qué hiciste la vez anterior, no sabés si estás progresando. Para eso está la app.',
  '• Entrenar siempre al fallo y con descansos cortos en todo: cansa mucho y rinde menos.',
  '• Comer poca proteína o dormir poco y esperar resultados.',
  '• Saltearse las piernas o la espalda: además de verse desparejo, desequilibra la postura.']},
 {c:'pt',t:'Definición y volumen bien hechos',p:[
  '• Definición: bajá entre 0,5 y 1 % de tu peso por semana. Mantené los pesos altos: si en definición mantenés la fuerza, estás manteniendo el músculo. Proteína alta.',
  '• Volumen: subí entre 0,25 y 0,5 % por semana. Si subís más rápido, casi todo lo extra es grasa.',
  '• Mantenimiento o recomposición: si sos principiante o volvés después de un tiempo, podés ganar músculo y perder grasa a la vez comiendo cerca de tu mantenimiento.',
  'La app calcula tu ritmo con el peso semanal y te sugiere ajustar las calorías (Progreso → Tu peso y ajuste de calorías).']},
 {c:'pt',t:'Cuándo cambiar de programa',p:[
  '• Cuando varios ejercicios están estancados aunque comas y duermas bien.',
  '• Cuando cambiás de objetivo (de volumen a definición, o empezás a correr).',
  '• Cuando ya no podés cumplir los días del programa: es mejor un programa de 3 días que hacés siempre que uno de 5 que cumplís a medias.',
  '• Cuando te aburriste y eso te hace faltar: la constancia vale más que el programa perfecto.']},
 {c:'bio',t:'Palancas: por qué un ejercicio es más difícil en un punto',p:[
  'Un ejercicio se hace más difícil donde la distancia entre la carga y la articulación que se mueve (el brazo de palanca) es mayor.',
  '• En el curl de bíceps con mancuerna, lo más difícil es cuando el antebrazo queda paralelo al piso; arriba y abajo cuesta menos.',
  '• En una elevación lateral, lo más difícil es arriba, con el brazo horizontal.',
  '• Las poleas y las máquinas cambian dónde está la parte difícil: por eso combinar peso libre y polea trabaja el músculo en todo el recorrido.']},
 {c:'bio',t:'Entrenar con el músculo estirado',p:[
  'Los ejercicios que cargan el músculo en su posición más estirada suelen dar muy buenos resultados para crecer.',
  '• Bíceps: curl inclinado con mancuernas, con el brazo por detrás del cuerpo.',
  '• Tríceps: extensión sobre la cabeza.',
  '• Femorales y glúteos: peso muerto rumano y sentadilla búlgara profunda.',
  '• Pecho: aperturas y press con mancuernas bajando bien.',
  'Bajá controlado y sin rebotar en la parte de abajo.']},
 {c:'bio',t:'Sentadilla',p:[
  '• Pies al ancho de hombros o un poco más, puntas levemente hacia afuera.',
  '• Las rodillas acompañan la dirección de los pies y pueden pasar la punta del pie: es normal y seguro.',
  '• Bajá hasta donde puedas mantener la espalda neutra (sin que la pelvis se meta hacia adentro al final).',
  '• Antes de bajar, tomá aire y apretá el abdomen como si te fueran a pegar en la panza; soltalo al subir.',
  '• El peso va repartido en todo el pie, no solo en los dedos.']},
 {c:'bio',t:'Peso muerto y bisagra de cadera',p:[
  'El movimiento sale de la cadera, no de la espalda: la cadera va hacia atrás como si cerraras una puerta con la cola.',
  '• Barra pegada al cuerpo todo el recorrido, por encima de la mitad del pie.',
  '• Espalda neutra: ni redondeada ni muy arqueada.',
  '• Pensá en empujar el piso con las piernas en vez de tirar con la espalda.',
  '• En el rumano, bajá hasta sentir el estiramiento en los femorales con las rodillas apenas flexionadas.']},
 {c:'bio',t:'Press de banca y press en general',p:[
  '• Juntá los omóplatos y llevalos hacia abajo antes de bajar la barra: el hombro queda estable y empuja más el pecho.',
  '• Codos a unos 45–70° del cuerpo, no abiertos a 90°.',
  '• La barra baja a la parte baja del pecho y sube en una línea levemente diagonal hacia los hombros.',
  '• Pies firmes en el piso y glúteos apoyados en el banco.']},
 {c:'bio',t:'Remos y dominadas',p:[
  '• Arrancá el movimiento bajando y juntando los omóplatos, después tirá con los brazos.',
  '• Para el dorsal (la espalda ancha), llevá los codos hacia la cadera.',
  '• Para la espalda alta y los deltoides posteriores, codos más abiertos y hacia afuera.',
  '• Imaginá que las manos son ganchos: si sentís sobre todo los bíceps, aflojá el agarre y pensá en los codos.']},
 {c:'bio',t:'Respiración y abdomen apretado',p:[
  'En los ejercicios pesados, tomá aire antes de bajar, apretá el abdomen en todas direcciones y mantené el aire durante la parte difícil. Soltalo al terminar la subida.',
  'Eso estabiliza la columna y te deja levantar más con menos riesgo. En series livianas o de muchas repeticiones podés respirar normalmente.',
  'Si tenés presión alta o algún problema cardíaco, consultá con tu médico antes de entrenar con cargas pesadas.']},
];
function vAprender(){
  const fl=S.aprFiltro||'nuevo',ab=S.aprAbierto;
  return`<div class="wrap"><button class="link volver" data-act="apr-volver">‹ Volver a Plan</button><header class="top"><p class="eyebrow">Plan</p><h1>Aprender</h1><p class="muted">Estudios nuevos que se actualizan solos, sitios para seguir aprendiendo y guías de musculación, entrenamiento y técnica.</p></header>
    <div class="chips filtros-prog">${CAT_APR.map(([k,t])=>`<button class="chip-f${k===fl?' on':''}" data-act="apr-cat" data-c="${k}">${t}</button>`).join('')}</div>
    ${fl==='nuevo'?vNovedades():fl==='fuentes'?vFuentes():''}
    ${APRENDER.map((a,i)=>({a,i})).filter(x=>x.a.c===fl).map(({a,i})=>`<section class="card apr${ab===i?' abierto':''}"><button class="apr-h" data-act="apr-abrir" data-i="${i}" aria-expanded="${ab===i}"><b>${esc(a.t)}</b><span class="flecha">${ab===i?'−':'+'}</span></button>
      ${ab===i?`<div class="apr-b">${a.p.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`:''}</section>`).join('')}
    <p class="muted sm">Información general de entrenamiento. Si tenés una lesión, dolor o una condición de salud, consultá con un profesional.</p></div>`;
}
// ---------- Estudios nuevos (Europe PMC, base pública de estudios científicos) ----------
const REV_DEP='(JOURNAL:"Journal of strength and conditioning research" OR JOURNAL:"Sports medicine" OR JOURNAL:"Medicine and science in sports and exercise" OR JOURNAL:"Journal of sports sciences" OR JOURNAL:"European journal of applied physiology" OR JOURNAL:"Journal of sports science & medicine" OR JOURNAL:"International journal of sports physiology and performance" OR JOURNAL:"Journal of the International Society of Sports Nutrition" OR JOURNAL:"Sports biomechanics" OR JOURNAL:"Journal of human kinetics" OR JOURNAL:"Frontiers in sports and active living" OR JOURNAL:"Journal of functional morphology and kinesiology" OR JOURNAL:"Scandinavian journal of medicine & science in sports")';
const NOV_TEMAS=[
 ['hiper','Hipertrofia','("resistance training" OR "strength training" OR "resistance exercise") AND (hypertrophy OR "muscle growth" OR "muscle size")'],
 ['fuerza','Fuerza','("resistance training" OR "strength training") AND ("maximal strength" OR "1RM" OR "one-repetition maximum" OR "repetitions in reserve")'],
 ['bio','Biomecánica','(biomechanics OR kinematics OR electromyography) AND (squat OR deadlift OR "bench press" OR "resistance exercise" OR "hip thrust" OR "pull-up")'],
 ['nutri','Nutrición','("protein intake" OR "protein supplementation" OR creatine OR "energy deficit" OR "body recomposition") AND ("resistance training" OR "resistance exercise")'],
 ['run','Running','(runners OR "distance running" OR "endurance running" OR marathon) AND ("running economy" OR "running performance" OR "running training" OR "strength training") NOT (soccer OR football OR "team sport")']];
const EPMC='https://www.ebi.ac.uk/europepmc/webservices/rest/search';
const sinTags=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
function tipoEstudio(l){const t=l.join(' ').toLowerCase();return t.includes('meta-analysis')?'Metaanálisis':t.includes('systematic')?'Revisión sistemática':t.includes('review')?'Revisión':t.includes('randomized')?'Ensayo aleatorizado':'Estudio'}
async function cargarNovedades(tema,forzar){
  S.nov=S.nov||{};const key='hierro:nov:'+tema,c=ls.get(key);
  if(c&&!forzar&&Date.now()-c.t<12*36e5){S.nov[tema]=c;return}
  if(c)S.nov[tema]=c;
  S.novCargando=tema;S.novError=null;render();
  try{
    const q=NOV_TEMAS.find(x=>x[0]===tema)[2];
    const u=EPMC+'?'+new URLSearchParams({query:`${q} AND ${REV_DEP} AND HAS_ABSTRACT:y AND SRC:MED`,format:'json',pageSize:'12',sort:'FIRST_PDATE_D desc',resultType:'core'});
    const r=await fetch(u);if(!r.ok)throw new Error(r.status);
    const j=await r.json();
    const items=(j.resultList?.result||[]).map(x=>({id:x.pmid||x.id,t:sinTags(x.title),j:x.journalInfo?.journal?.isoabbreviation||x.journalInfo?.journal?.title||'',f:x.firstPublicationDate||'',tipo:tipoEstudio(x.pubTypeList?.pubType||[]),abs:sinTags(x.abstractText).slice(0,2500)}));
    S.nov[tema]={t:Date.now(),items};ls.set(key,S.nov[tema]);
  }catch(e){S.novError=tema}
  S.novCargando=null;render();
}
function textoEstudioIA(x){
  return['Explicame en castellano, simple y corto, este estudio de entrenamiento: qué hicieron, qué encontraron y qué me sirve en la práctica para mi entrenamiento.','',...contextoIA(),
    `Título: ${x.t}`,`Revista: ${x.j} (${x.f})`,`Tipo: ${x.tipo}`,'',`Resumen: ${x.abs}`].join('\n');
}
function vNovedades(){
  const tema=S.novTema||'hiper',d=S.nov?.[tema];
  if(!d&&S.novCargando!==tema&&S.novError!==tema)setTimeout(()=>cargarNovedades(tema),0);
  let h=`<div class="chips filtros-prog">${NOV_TEMAS.map(([k,t])=>`<button class="chip-f sm-chip${k===tema?' on':''}" data-act="nov-tema" data-t="${k}">${t}</button>`).join('')}</div>
    <p class="muted sm">Los últimos estudios publicados en revistas de ciencias del deporte. Están en inglés: tocá uno y usá "Copiar para la IA" para que te lo explique en castellano.</p>`;
  if(S.novCargando===tema&&!d)return h+`<p class="muted">Buscando estudios nuevos…</p>`;
  if(S.novError===tema&&!d)return h+`<section class="card"><p>No pude traer los estudios. Revisá la conexión a internet.</p><button class="btn ghost sm" data-act="nov-recargar">Reintentar</button></section>`;
  if(!d)return h;
  h+=`<div class="row nov-meta"><span class="muted sm">${S.novCargando===tema?'Actualizando…':`Actualizado ${cuandoFue(diaKey(new Date(d.t)))} a las ${horaDe(new Date(d.t).toISOString())}`}${S.novError===tema?' · sin conexión, mostrando lo último guardado':''}</span><button class="link sm" data-act="nov-recargar">Actualizar</button></div>`;
  if(!d.items.length)return h+`<p class="muted">No encontré estudios nuevos sobre este tema.</p>`;
  return h+d.items.map((x,i)=>{const ab=S.novAbierto===tema+i;return`<section class="card nov${ab?' abierto':''}">
    <button class="nov-h" data-act="nov-abrir" data-k="${tema+i}"><span class="nov-tags"><span class="nov-tipo">${esc(x.tipo)}</span><span class="muted sm num">${x.f?diaTxt(x.f):''} · ${esc(x.j)}</span></span><b>${esc(x.t)}</b></button>
    ${ab?`<p class="nov-abs">${esc(x.abs.length>600?x.abs.slice(0,600).replace(/sS*$/,'')+'…':x.abs)}</p><div class="row"><button class="btn primary sm" data-act="nov-ia" data-t="${tema}" data-i="${i}">Copiar para la IA</button><a class="btn ghost sm" href="https://europepmc.org/article/MED/${encodeURIComponent(x.id)}" target="_blank" rel="noopener noreferrer">Ver el estudio</a></div>`:''}</section>`}).join('');
}
const FUENTES=[
 ['Fitness Revolucionario','https://www.fitnessrevolucionario.com/','Blog y podcast en castellano sobre entrenamiento, nutrición y salud, basados en estudios.'],
 ['Sci-Fit','https://www.sci-fit.net/','Artículos en castellano que resumen la evidencia científica sobre fuerza e hipertrofia.'],
 ['Powerexplosive (YouTube)','https://www.youtube.com/@Powerexplosive','Canal en castellano sobre musculación, técnica y nutrición.'],
 ['Stronger By Science','https://www.strongerbyscience.com/','En inglés: análisis profundos de investigación sobre fuerza e hipertrofia.'],
 ['Jeff Nippard (YouTube)','https://www.youtube.com/@JeffNippard','En inglés: técnica de ejercicios y rutinas explicadas con estudios.'],
 ['PubMed: hipertrofia','https://pubmed.ncbi.nlm.nih.gov/?term=resistance+training+hypertrophy&sort=date','Buscador oficial de estudios médicos, ordenado por los más nuevos.']];
function vFuentes(){
  return`<p class="muted sm">Sitios y canales que publican contenido nuevo seguido. Se abren en el navegador.</p>${FUENTES.map(([n,u,d])=>`<a class="card fuente" href="${u}" target="_blank" rel="noopener noreferrer"><b>${esc(n)} ↗</b><small class="muted">${esc(d)}</small></a>`).join('')}`;
}
// ---------- Programas armados ----------
// Cada ejercicio: [id, series, reps mín, reps máx, descanso en segundos]
const PROGRAMAS=[
 {id:'principiante',n:'Principiante en máquinas',dias:3,nivel:'Principiante',equipo:'gimnasio',obj:['general','musculo'],
  para:'Si recién arrancás o volvés después de mucho tiempo. Máquinas fáciles de aprender y seguras.',
  como:'Cuerpo completo 3 días no seguidos (ej. lunes, miércoles y viernes). Cuando llegues al máximo de repeticiones en todas las series, subí el peso.',
  r:[{n:'Día A',e:[['prensa',3,10,12,90],['press_maq',3,10,12,90],['jalon',3,10,12,90],['press_h_maq',2,10,12,75],['curl_fem',2,10,12,75],['plancha',3,30,45,45]]},
     {n:'Día B',e:[['prensa',3,10,12,90],['pec_deck',3,10,12,75],['remo_maq',3,10,12,90],['lat_maq',2,12,15,60],['extension',2,12,15,60],['crunch_maq',3,12,15,45]]}]},
 {id:'fuerza5',n:'Fuerza 5×5',dias:3,nivel:'Principiante e intermedio',equipo:'gimnasio',obj:['fuerza'],
  para:'Para ganar fuerza en los ejercicios básicos con barra. Pocos ejercicios, cargas pesadas.',
  como:'Alternás A y B, 3 días no seguidos. Si completás las 5 series de 5, la próxima subís 2,5 kg. Si fallás 3 veces seguidas, bajá 10 % y volvé a subir.',
  r:[{n:'Fuerza A',e:[['sentadilla',5,5,5,180],['banca',5,5,5,180],['remo_barra',5,5,5,150],['plancha',3,30,60,60]]},
     {n:'Fuerza B',e:[['sentadilla',5,5,5,180],['militar',5,5,5,180],['pesomuerto',1,5,5,240],['dominadas',3,5,8,120]]}]},
 {id:'torso_pierna',n:'Torso / Pierna',dias:4,nivel:'Intermedio',equipo:'gimnasio',obj:['musculo','fuerza'],
  para:'El clásico para ganar músculo entrenando cada grupo 2 veces por semana. Mezcla fuerza y volumen.',
  como:'Torso A, Pierna A, descanso, Torso B, Pierna B. Los básicos en rangos bajos (6–8) y los accesorios en rangos altos.',
  r:[{n:'Torso A',e:[['banca',4,6,8,150],['remo_barra',4,6,8,150],['press_hm',3,8,12,90],['jalon',3,10,12,90],['curl_m',3,10,12,60],['triceps_soga',3,10,12,60]]},
     {n:'Pierna A',e:[['sentadilla',4,6,8,180],['rumano',3,8,10,120],['prensa',3,10,12,90],['curl_fem',3,10,12,75],['gemelo_maq',4,12,15,60],['crunch_polea',3,12,15,45]]},
     {n:'Torso B',e:[['inclinado',4,8,10,120],['remo_polea',4,8,12,90],['arnold',3,10,12,90],['dominadas',3,6,10,120],['martillo',3,10,12,60],['frances',3,10,12,60]]},
     {n:'Pierna B',e:[['pesomuerto',3,5,5,180],['sent_bulg',3,8,10,90],['hip_thrust',3,8,12,90],['extension',3,12,15,60],['gemelo_sent',4,12,15,60],['plancha',3,30,60,45]]}]},
 {id:'ppl',n:'Empuje / Tirón / Piernas',dias:6,nivel:'Intermedio y avanzado',equipo:'gimnasio',obj:['musculo'],
  para:'Para ganar músculo con mucho volumen. Ideal si podés ir 6 días (o 3 días, haciendo el ciclo una vez).',
  como:'Empuje, Tirón, Piernas y repetís. Con 3 días por semana hacés cada uno una vez.',
  r:[{n:'Empuje',e:[['banca',4,6,10,150],['militar',3,6,10,120],['inclinado',3,8,12,90],['vuelos',4,12,15,60],['triceps_soga',3,10,12,60],['triceps_cabeza',3,10,12,60]]},
     {n:'Tirón',e:[['dominadas',4,6,10,120],['remo_barra',3,8,10,120],['remo_polea',3,10,12,90],['face_pull',3,12,15,60],['curl_barra',3,8,12,60],['martillo',3,10,12,60]]},
     {n:'Piernas',e:[['sentadilla',4,6,10,180],['rumano',3,8,10,120],['prensa',3,10,12,90],['curl_fem',3,10,12,75],['gemelo_maq',4,12,15,60],['elev_piernas',3,10,15,60]]}]},
 {id:'definicion',n:'Definición en circuito',dias:3,nivel:'Todos',equipo:'gimnasio',obj:['general','musculo'],fase:'definicion',
  para:'Para la etapa de definición: mantener el músculo y gastar más calorías con descansos cortos.',
  como:'Cuerpo completo 3 días. Descansos cortos (45–60 s). Mantené los pesos lo más altos que puedas: en definición el objetivo es no perder fuerza. Sumá 2 salidas de running o caminatas largas.',
  r:[{n:'Circuito A',e:[['sent_goblet',3,12,15,60],['banca_m',3,10,12,60],['remo_m',3,10,12,60],['press_hm',3,10,12,60],['rumano_m',3,10,12,60],['plancha',3,30,60,45]]},
     {n:'Circuito B',e:[['estocada',3,10,12,60],['flexiones',3,10,15,45],['jalon',3,10,12,60],['vuelos',3,12,15,45],['hip_thrust_m',3,10,15,60],['burpees',3,10,12,60]]},
     {n:'Circuito C',e:[['prensa',3,12,15,60],['inclinado',3,10,12,60],['remo_polea',3,10,12,60],['face_pull',3,12,15,45],['curl_fem',3,12,15,45],['russian',3,15,20,45]]}]},
 {id:'gluteos',n:'Glúteos y piernas',dias:4,nivel:'Intermedio',equipo:'gimnasio',obj:['musculo','general'],
  para:'Prioriza glúteos y piernas (2 días) sin descuidar el torso (2 días).',
  como:'Pierna A, Torso A, descanso, Pierna B, Torso B. En hip thrust apretá 1 segundo arriba en cada repetición.',
  r:[{n:'Glúteos A',e:[['hip_thrust',4,8,12,120],['sent_bulg',3,10,12,90],['rumano',3,8,10,120],['abductora',3,15,20,60],['patada_polea',3,12,15,60]]},
     {n:'Torso A',e:[['banca_m',3,10,12,90],['jalon',3,10,12,90],['press_hm',3,10,12,75],['remo_polea',3,10,12,75],['plancha',3,30,60,45]]},
     {n:'Glúteos B',e:[['sentadilla',4,8,10,150],['hip_maq',3,10,12,90],['curl_fem',3,10,12,75],['step_up',3,10,12,75],['abductora',3,15,20,60],['gemelo_maq',3,12,15,60]]},
     {n:'Torso B',e:[['inclinado',3,10,12,90],['remo_m',3,10,12,75],['vuelos',3,12,15,60],['face_pull',3,12,15,60],['curl_m',3,10,12,60],['triceps_soga',3,10,12,60]]}]},
 {id:'fuerza_run',n:'Fuerza para corredores',dias:2,nivel:'Todos',equipo:'gimnasio',obj:['general','fuerza'],run:true,
  para:'Si corrés: 2 días de gimnasio que te hacen más fuerte y te protegen de lesiones, sin cansarte las piernas para correr.',
  como:'2 días de gimnasio no pegados a tu salida más larga o a los intervalos. Sumá tus salidas de running (pantalla Running).',
  r:[{n:'Fuerza A',e:[['sentadilla',3,5,8,150],['rumano',3,8,10,120],['banca',3,6,10,120],['remo_barra',3,8,10,90],['gemelo_1p',3,12,15,45],['plancha',3,30,60,45]]},
     {n:'Fuerza B',e:[['pesomuerto',3,5,5,180],['sent_bulg',3,8,10,90],['press_hm',3,8,12,90],['dominadas',3,6,10,120],['nordico',3,5,8,90],['plancha_lat',3,30,45,45]]}]},
 {id:'casa',n:'En casa sin equipo',dias:3,nivel:'Todos',equipo:'casa',obj:['general','musculo'],
  para:'Para entrenar en casa o de viaje, solo con tu peso (y una barra de dominadas si tenés).',
  como:'3 días no seguidos. Cuando una serie te salga fácil en el máximo de repeticiones, hacela más lenta (3 segundos para bajar) o pasá a una variante más difícil.',
  r:[{n:'Casa A',e:[['sent_aire',4,15,20,60],['flexiones',4,10,15,60],['remo_inv',4,8,12,60],['estocada_c',3,10,12,60],['pike',3,8,12,60],['plancha',3,30,60,45]]},
     {n:'Casa B',e:[['puente',4,15,20,45],['flex_diamante',3,8,12,60],['dominadas',3,4,8,120],['sent_salto',3,10,12,60],['fondos',3,10,15,60],['hollow',3,20,40,45]]}]},
 {id:'full3',n:'Cuerpo completo hipertrofia',dias:3,nivel:'Intermedio',equipo:'gimnasio',obj:['musculo'],cat:['musculo'],
  para:'Para ganar músculo con solo 3 días: cada día trabajás todo el cuerpo con variantes distintas.',
  como:'A, B y C en días no seguidos. Los primeros ejercicios de cada día son los más pesados: hacelos con buena técnica y descansá bien.',
  r:[{n:'Completo A',e:[['sentadilla',3,6,10,150],['banca',3,6,10,150],['remo_polea',3,10,12,90],['vuelos',3,12,15,60],['curl_m',2,10,12,60],['triceps_soga',2,10,12,60]]},
     {n:'Completo B',e:[['rumano',3,8,10,120],['press_hm',3,8,12,90],['jalon',3,8,12,90],['cruce',3,12,15,60],['extension',3,12,15,60],['gemelo_maq',3,12,15,60]]},
     {n:'Completo C',e:[['prensa',3,10,12,120],['banca_incl',3,8,10,120],['remo_m',3,10,12,90],['face_pull',3,12,15,60],['martillo',2,10,12,60],['crunch_polea',3,12,15,45]]}]},
 {id:'pecho_espalda',n:'Pecho-espalda / Hombros-brazos / Piernas',dias:3,nivel:'Intermedio',equipo:'gimnasio',obj:['musculo'],cat:['musculo'],
  para:'Una división clásica de 3 días con mucho trabajo de torso y brazos. También sirve para 6 días repitiendo el ciclo.',
  como:'Pecho y espalda, Hombros y brazos, Piernas. En el día de pecho y espalda alterná un ejercicio de cada uno.',
  r:[{n:'Pecho y espalda',e:[['banca',4,6,10,150],['dominadas',4,6,10,120],['inclinado',3,8,12,90],['remo_barra',3,8,10,120],['cruce',3,12,15,60],['pullover_polea',3,12,15,60]]},
     {n:'Hombros y brazos',e:[['militar',4,6,10,150],['vuelos',4,12,15,60],['pajaros',3,12,15,60],['curl_barra',3,8,12,75],['press_cerrado',3,8,10,90],['curl_incl',3,10,12,60],['triceps_cabeza',3,10,12,60]]},
     {n:'Piernas',e:[['sentadilla',4,6,10,180],['rumano',3,8,10,120],['sent_bulg',3,8,10,90],['curl_fem',3,10,12,75],['gemelo_sent',4,12,15,60],['elev_piernas',3,10,15,60]]}]},
 {id:'por_grupo',n:'Un grupo muscular por día',dias:5,nivel:'Intermedio y avanzado',equipo:'gimnasio',obj:['musculo'],cat:['musculo'],
  para:'La rutina de gimnasio de toda la vida: un día para cada grupo, con mucho volumen y bombeo.',
  como:'Pecho, Espalda, Piernas, Hombros y Brazos, de lunes a viernes. Como cada músculo se entrena una vez por semana, apurá cada serie hasta quedar a 1 o 2 repeticiones del fallo.',
  r:[{n:'Pecho',e:[['banca',4,6,10,150],['inclinado',3,8,12,90],['press_maq',3,10,12,90],['cruce',3,12,15,60],['fondos_par',3,8,12,90]]},
     {n:'Espalda',e:[['dominadas',4,6,10,120],['remo_barra',4,8,10,120],['remo_polea',3,10,12,90],['jalon_cerrado',3,10,12,75],['hiperext',3,12,15,60]]},
     {n:'Piernas',e:[['sentadilla',4,6,10,180],['prensa',4,10,12,120],['rumano',3,8,10,120],['extension',3,12,15,60],['curl_fem',3,10,12,60],['gemelo_maq',4,12,15,60]]},
     {n:'Hombros',e:[['militar',4,6,10,150],['arnold',3,8,12,90],['vuelos',4,12,15,60],['face_pull',3,12,15,60],['encog_m',3,10,15,60]]},
     {n:'Brazos',e:[['curl_barra',4,8,12,75],['press_cerrado',4,8,10,90],['curl_incl',3,10,12,60],['triceps_soga',3,10,12,60],['martillo',3,10,12,60],['triceps_cabeza',3,10,12,60]]}]},
 {id:'fuerza_tp',n:'Fuerza Torso / Pierna',dias:4,nivel:'Intermedio y avanzado',equipo:'gimnasio',obj:['fuerza'],cat:['fuerza'],
  para:'Para levantar más en sentadilla, banca, peso muerto y militar, con un día pesado y uno de volumen por zona.',
  como:'Torso pesado, Pierna pesada, descanso, Torso volumen, Pierna volumen. En los básicos (3–5 reps) dejá 1 o 2 repeticiones en reserva y descansá 3 minutos.',
  r:[{n:'Torso pesado',e:[['banca',5,3,5,180],['remo_pendlay',4,5,6,150],['press_cerrado',3,6,8,120],['dominadas',3,5,8,120],['face_pull',3,12,15,60]]},
     {n:'Pierna pesada',e:[['sentadilla',5,3,5,210],['rumano',3,6,8,150],['prensa',3,8,10,120],['plancha',3,45,60,60]]},
     {n:'Torso volumen',e:[['militar',4,5,6,150],['banca_incl',3,6,8,120],['remo_barra',3,6,8,120],['curl_barra',3,8,10,75],['frances',3,8,10,75]]},
     {n:'Pierna volumen',e:[['pesomuerto',5,3,5,240],['sent_frontal',3,5,6,150],['hip_thrust',3,6,8,120],['curl_fem',3,8,10,75],['rueda',3,8,12,60]]}]},
 {id:'mancuernas3',n:'Solo mancuernas',dias:3,nivel:'Todos',equipo:'mancuernas',obj:['musculo','general'],cat:['casa','musculo'],
  para:'Si entrenás en casa o en un gimnasio chico con un par de mancuernas y un banco.',
  como:'A, B y C en días no seguidos. Cuando el peso te quede liviano, sumá repeticiones, hacé la bajada en 3 segundos o pasá a la mancuerna siguiente.',
  r:[{n:'Mancuernas A',e:[['sent_goblet',4,10,12,90],['banca_m',4,8,12,90],['remo_m',4,8,12,75],['press_hm',3,8,12,75],['curl_m',3,10,12,60],['plancha',3,30,60,45]]},
     {n:'Mancuernas B',e:[['rumano_m',4,8,12,90],['inclinado',3,8,12,90],['pullover_m',3,10,12,75],['vuelos',3,12,15,45],['triceps_m',3,10,12,60],['gemelo_m',3,15,20,45]]},
     {n:'Mancuernas C',e:[['sent_bulg',3,8,12,90],['aperturas',3,10,12,60],['remo_incl_m',3,10,12,75],['arnold',3,8,12,75],['martillo',3,10,12,60],['hip_thrust_m',3,10,15,60]]}]},
 {id:'mancuernas_tp',n:'Torso / Pierna con mancuernas',dias:4,nivel:'Intermedio',equipo:'mancuernas',obj:['musculo'],cat:['casa','musculo'],
  para:'Torso y pierna 2 veces por semana con mancuernas: para seguir progresando sin máquinas.',
  como:'Torso A, Piernas A, descanso, Torso B, Piernas B. Si no tenés mucho peso, usá ejercicios a una pierna y bajadas lentas.',
  r:[{n:'Torso A',e:[['banca_m',4,6,10,120],['remo_m',4,6,10,90],['press_hm',3,8,10,90],['aperturas_incl',3,10,12,60],['curl_m',3,8,12,60],['patada',3,10,12,60]]},
     {n:'Piernas A',e:[['sent_goblet',4,8,12,120],['rumano_m',4,8,10,120],['estocada',3,10,12,90],['gemelo_m',4,12,20,45],['plancha',3,30,60,45]]},
     {n:'Torso B',e:[['inclinado',4,8,10,120],['remo_incl_m',4,8,12,90],['arnold',3,8,12,90],['pajaros',3,12,15,45],['martillo',3,10,12,60],['triceps_m',3,10,12,60]]},
     {n:'Piernas B',e:[['sent_bulg',4,8,10,90],['rumano_1p_m',3,8,10,90],['hip_thrust_m',4,10,12,75],['step_up',3,10,12,75],['russian',3,15,20,45]]}]},
 {id:'express',n:'Express 30 minutos',dias:3,nivel:'Todos',equipo:'gimnasio',obj:['general'],cat:['definicion','salud'],
  para:'Cuando tenés poco tiempo: 4 ejercicios en máquinas y descansos cortos, en media hora.',
  como:'A, B y C. Descansos de 45 a 60 segundos. Si tenés más tiempo, sumá 15 minutos de cinta o bici al final.',
  r:[{n:'Express A',e:[['prensa',3,10,12,60],['press_maq',3,10,12,60],['jalon',3,10,12,60],['plancha',3,30,45,30]]},
     {n:'Express B',e:[['sent_goblet',3,10,12,60],['remo_polea',3,10,12,60],['press_h_maq',3,10,12,60],['crunch_maq',3,12,15,30]]},
     {n:'Express C',e:[['hip_maq',3,10,12,60],['pec_deck',3,12,15,45],['remo_maq',3,10,12,60],['lat_maq',3,12,15,45]]}]},
 {id:'atletico',n:'Atlético y funcional',dias:3,nivel:'Intermedio',equipo:'gimnasio',obj:['general','fuerza'],cat:['definicion','fuerza'],
  para:'Para ser más rápido, explosivo y resistente: levantamientos olímpicos, pesa rusa y trabajo de cuerpo completo.',
  como:'A, B y C. Los ejercicios explosivos (cargada, swing, push press) van primero y con técnica impecable: si se rompe la técnica, cortá la serie.',
  r:[{n:'Atlético A',e:[['cargada',5,3,5,150],['sentadilla',4,5,6,150],['push_press',3,5,6,120],['dominadas',3,6,8,90],['granjero',3,30,40,60]]},
     {n:'Atlético B',e:[['pesomuerto',4,4,6,180],['swing',4,12,15,60],['step_up',3,8,10,75],['remo_barra',3,8,10,90],['escaladores',3,20,30,45]]},
     {n:'Atlético C',e:[['thruster',4,8,10,90],['sent_bulg',3,8,10,90],['banca',3,6,8,120],['remo_inv',3,8,12,60],['burpees',3,10,12,60]]}]},
 {id:'calistenia',n:'Calistenia',dias:4,nivel:'Intermedio',equipo:'casa',obj:['fuerza','musculo','general'],cat:['casa','fuerza'],
  para:'Fuerza con tu propio peso: dominadas, fondos, flexiones y pierna a una pierna. Necesitás una barra y unas paralelas (o dos sillas firmes).',
  como:'Tirón, Empuje, Piernas y Core. Cuando llegues al máximo de repeticiones, pasá a una variante más difícil o hacé la bajada en 3 segundos.',
  r:[{n:'Tirón',e:[['dominadas',5,5,8,120],['chin',3,6,10,90],['remo_inv',4,8,12,75],['elev_piernas',3,8,12,60]]},
     {n:'Empuje',e:[['fondos_par',4,6,10,120],['flexiones',4,12,20,75],['pike',4,6,10,90],['flex_diamante',3,8,12,60]]},
     {n:'Piernas',e:[['pistol',4,5,8,120],['estocada_c',3,12,15,60],['nordico',3,4,8,120],['gemelo_1p',3,12,15,45],['sent_salto',3,10,12,60]]},
     {n:'Core y completo',e:[['burpees',4,10,12,60],['escaladores',3,20,30,45],['hollow',4,20,40,45],['plancha_lat',3,30,45,30],['superman',3,12,15,45]]}]},
 {id:'postura',n:'Espalda sana y postura',dias:3,nivel:'Todos',equipo:'gimnasio',obj:['general'],cat:['salud'],
  para:'Si pasás muchas horas sentado: fortalece espalda alta, glúteos y abdomen para mejorar la postura y prevenir dolores.',
  como:'A, B y C con cargas moderadas y movimientos controlados. Si algún ejercicio te da dolor (no cansancio), cambialo con ⇄.',
  r:[{n:'Postura A',e:[['remo_polea',3,10,12,75],['face_pull',3,12,15,60],['hip_thrust',3,10,12,75],['jalon',3,10,12,75],['plancha',3,30,45,45],['hiperext',3,12,15,60]]},
     {n:'Postura B',e:[['remo_m',3,10,12,75],['pajaros',3,12,15,45],['sent_goblet',3,10,12,75],['press_hm',3,10,12,75],['dead_bug',3,10,12,45],['puente',3,15,20,45]]},
     {n:'Postura C',e:[['remo_maq',3,10,12,75],['pajaros_polea',3,12,15,45],['rumano_m',3,10,12,75],['flexiones',3,8,12,60],['plancha_lat',3,30,45,30],['superman',3,12,15,45]]}]},

];
// Categorías para los filtros
const CAT_PROG={principiante:['musculo','salud'],fuerza5:['fuerza'],torso_pierna:['musculo','fuerza'],ppl:['musculo'],definicion:['definicion'],gluteos:['musculo'],fuerza_run:['running','fuerza'],casa:['casa']};
PROGRAMAS.forEach(p=>p.cat=p.cat||CAT_PROG[p.id]||[]);
const FILTROS_PROG=[['todos','Todos'],['musculo','Músculo'],['fuerza','Fuerza'],['definicion','Definición'],['casa','Casa o mancuernas'],['running','Para corredores'],['salud','Salud']];
const EQ_PROG={gimnasio:'Gimnasio',mancuernas:'Mancuernas',casa:'En casa'};
// Puntaje de cuánto encaja cada programa con el perfil; se recomiendan los 2 mejores
function progPuntaje(pr){
  const p=S.perfil;if(!p)return 0;
  const okEq={gimnasio:['gimnasio','mancuernas','casa'],mancuernas:['mancuernas','casa'],casa:['casa']}[p.equipo]||[];
  if(!okEq.includes(pr.equipo))return 0;
  let x0=pr.equipo===p.equipo?1:0;
  let x=x0;
  if(pr.obj.includes(p.objetivo))x+=2;
  const dd=Math.abs(pr.dias-p.dias);x+=dd===0?2:dd===1?1:0;
  if(pr.fase&&S.nut?.fase===pr.fase)x+=3;
  if(pr.run&&S.runPlan)x+=2;
  if(p.nivel==='principiante')x+=/rincipiante|Todos/.test(pr.nivel)?1:-2;
  return x;
}
function progRecomendado(pr){
  const top=[...PROGRAMAS].map(q=>[q.id,progPuntaje(q)]).filter(q=>q[1]>=3).sort((a,b)=>b[1]-a[1]).slice(0,2).map(q=>q[0]);
  return top.includes(pr.id);
}
function vProgramas(){
  const ab=S.progAbierto;
  let h=`<div class="wrap"><button class="link volver" data-act="prog-volver">‹ Volver a Plan</button><header class="top"><p class="eyebrow">Plan</p><h1>Rutinas armadas</h1><p class="muted">Programas completos, listos para usar. Al elegir uno reemplaza tus rutinas; tu historial no se toca.</p></header>`;
  const fl=S.progFiltro||'todos';
  h+=`<div class="chips filtros-prog">${FILTROS_PROG.map(([k,t])=>`<button class="chip-f${k===fl?' on':''}" data-act="prog-filtro" data-f="${k}">${t}</button>`).join('')}</div>`;
  const lista=[...PROGRAMAS].filter(p=>fl==='todos'||p.cat.includes(fl)).sort((a,b)=>progPuntaje(b)-progPuntaje(a));
  h+=`<p class="muted sm">${lista.length} ${lista.length===1?'programa':'programas'}</p>`;
  h+=lista.map(pr=>{const rec=progRecomendado(pr),act=S.perfil?.programa===pr.id;
    return`<section class="card prog${ab===pr.id?' abierto':''}">
      <button class="prog-h" data-act="prog-abrir" data-id="${pr.id}" aria-expanded="${ab===pr.id}">
        <span class="prog-t"><b>${esc(pr.n)}</b><small>${pr.dias} días por semana · ${esc(pr.nivel)} · ${EQ_PROG[pr.equipo]}</small></span>
        ${act?'<span class="pr-tag">En uso</span>':rec?'<span class="rec-tag">Para vos</span>':''}</button>
      <p class="sm">${esc(pr.para)}</p>
      ${ab===pr.id?`<p class="sm muted"><b>Cómo se hace:</b> ${esc(pr.como)}</p>
        ${pr.r.map(r=>`<div class="prog-r"><p class="memo-l">${esc(r.n)}</p>${r.e.map(([id,s,mn,mx,rs])=>`<div class="prog-e"><span>${esc(EX[id]?.n||id)}</span><span class="num">${s} × ${mn===mx?mn:mn+'–'+mx}${EX[id]?.seg?' s':''} · ${mmss(rs)}</span></div>`).join('')}</div>`).join('')}
        ${S.confirm==='prog-'+pr.id?`<p class="warn">Esto reemplaza tus ${S.rutinas.length} rutinas actuales por las ${pr.r.length} de este programa. Tu historial de entrenamientos no se toca.</p><div class="row"><button class="btn primary" data-act="si" data-k="prog-${pr.id}">Sí, usar este programa</button><button class="btn ghost" data-act="cancel">Cancelar</button></div>`
          :`<button class="btn primary" data-act="${S.rutinas.length?'pedir':'si'}" data-k="prog-${pr.id}">Usar este programa</button>`}`
      :`<button class="link" data-act="prog-abrir" data-id="${pr.id}">Ver rutinas y ejercicios</button>`}
    </section>`}).join('');
  return h+'</div>';
}
function usarPrograma(id){
  const pr=PROGRAMAS.find(x=>x.id===id);if(!pr)return;
  S.rutinas=pr.r.map(r=>({id:uid(),nombre:r.n,ej:r.e.filter(([eid])=>EX[eid]).map(([eid,s,min,max,rest])=>({id:eid,s,min,max,rest}))}));
  if(S.perfil){S.perfil.programa=pr.id;store.perfil()}
  store.rutinas();S.elegida=null;S.verProg=false;S.progAbierto=null;render();window.scrollTo(0,0);toast(`Programa "${pr.n}" cargado: ${pr.r.length} rutinas`);
}
// ---------- Resumen de cada día: entrenamiento, running, comida y peso ----------
function comidasDe(dia){
  if(S.com.cargado===dia)return S.com.lista;
  if(S.comCache&&S.comCache[dia])return S.comCache[dia];
  if(dia>=moverDia(diaKey(),-14)&&S.hist)return(S.comRec||[]).filter(c=>c.dia===dia);
  S.comCache=S.comCache||{};S.comCache[dia]=[];
  store.comidasDia(dia).then(l=>{S.comCache[dia]=l;render()}).catch(()=>{});
  return[];
}
function datosDiario(dia){
  const ses=S.sesiones.filter(s=>diaKey(new Date(s.fecha))===dia),run=S.carreras.filter(c=>c.dia===dia),com=comidasDe(dia),t=sumar(com),m=metas();
  const peso=S.pesos.find(p=>p.dia===dia),f=S.nut?FASES[S.nut.fase]:null;
  const ok=[],mejoras=[],checks=[];
  // Movimiento
  if(ses.length||run.length){
    checks.push(true);
    ses.forEach(s=>{const r=resumenSes(s);ok.push(`Entrenaste ${s.nombre}: ${r.series} series efectivas en ${s.dur} min${r.prs.length?` y ${r.prs.length===1?'un récord':r.prs.length+' récords'}`:''}.`);
      r.ej.filter(x=>x.comp.startsWith('▼')).forEach(x=>mejoras.push(`${x.ex.n} bajó respecto a la vez anterior (${x.comp.replace('▼ ','')}). Revisá descanso, sueño y comida antes de ese entrenamiento.`));
      r.ej.filter(x=>estancado(x.e.id)).forEach(x=>mejoras.push(`${x.ex.n} está estancado: probá una descarga o cambiar el rango de repeticiones.`))});
    run.forEach(c=>ok.push(`Corriste ${fmt(c.km)} km en ${fmt(c.min)} min (${ritmoTxt(c)}).`));
  }else{
    checks.push(null);
    const sem=enSemana(inicioSemana(new Date(dia+'T12:00:00'))).length,meta=S.perfil?.dias;
    mejoras.push(meta?`No entrenaste. Esa semana llevás ${sem} de ${meta} entrenamientos${sem<meta?': si era día de descanso está bien, pero no te quedes atrás':''}.`:'No registraste entrenamiento ni running.');
  }
  // Comida
  if(!com.length){
    checks.push(false);
    mejoras.push('No registraste lo que comiste. Sin eso no puedo saber si estás comiendo lo que necesitás para tu objetivo.');
  }else{
    const pk=m.kcal?t.kcal/m.kcal:1,pp=m.p?t.p/m.p:1;
    const kcalOk=f?.ideal<0?pk>=0.85&&pk<=1.05:f?.ideal>0?pk>=0.95&&pk<=1.12:pk>=0.9&&pk<=1.1;
    const enCurso=dia===diaKey();
    if(enCurso&&pk<1&&!kcalOk){checks.push(null);mejoras.push(`Por ahora llevás ${fmt(t.kcal)} kcal: te faltan ${fmt(m.kcal-t.kcal)} para tu meta de hoy.`)}
    else{checks.push(kcalOk);
    if(kcalOk)ok.push(`Calorías en tu meta: ${fmt(t.kcal)} de ${fmt(m.kcal)} kcal.`);
    else if(pk<1)mejoras.push(`Comiste ${fmt(t.kcal)} kcal, ${fmt(m.kcal-t.kcal)} menos que tu meta.${f?.ideal<0&&pk<0.8?' Comer tan poco en definición hace perder músculo y energía para entrenar.':f?.ideal>0?' En volumen, si no llegás a la meta no ganás músculo: sumá una colación densa.':''}${com.length<3?' Puede que te haya faltado registrar alguna comida.':''}`);
    else mejoras.push(`Te pasaste ${fmt(t.kcal-m.kcal)} kcal de tu meta (${fmt(t.kcal)} de ${fmt(m.kcal)}).${f?.ideal<0?' En definición eso frena el progreso: mirá qué comida sumó de más en el resumen de comidas.':''}`);}
    if(enCurso&&pp<0.9){checks.push(null);mejoras.push(`Te faltan ${fmt(Math.round(m.p-t.p))} g de proteína para hoy: repartila en las comidas que quedan (pollo, carne, huevo, atún, yogur griego o whey).`)}
    else{checks.push(pp>=0.9);
    if(pp>=0.9)ok.push(`Proteína cumplida: ${fmt(r1(t.p))} de ${m.p} g.`);
    else mejoras.push(`Te faltaron ${fmt(Math.round(m.p-t.p))} g de proteína (${fmt(r1(t.p))} de ${m.p} g). Sumá una porción en cada comida: pollo, carne, huevo, atún, yogur griego o whey.`);}
    if(m.g&&t.g>m.g*1.25)mejoras.push(`Las grasas quedaron altas (${fmt(r1(t.g))} de ${m.g} g): ojo con aceite, frituras y frutos secos.`);
    if(ses.length&&com.length&&t.c<(m.c||200)*0.6)mejoras.push('Entrenaste con pocos carbohidratos: comé arroz, papa, avena o fruta antes o después de entrenar para rendir mejor.');
  }
  // Peso
  if(S.nut){
    if(peso){checks.push(true);ok.push(`Te pesaste: ${fmt(peso.kg)} kg.`)}
    else{const rec=S.pesos.filter(p=>p.dia<=dia&&p.dia>=moverDia(dia,-3)).length;checks.push(rec?null:false);if(!rec)mejoras.push('Hace varios días que no te pesás: hacelo en ayunas 3 o 4 veces por semana para que pueda ajustar tus calorías.')}
  }
  const evaluados=checks.filter(x=>x!==null);
  return{dia,ses,run,com,t,m,peso,ok,mejoras,puntos:evaluados.filter(Boolean).length,total:evaluados.length};
}
function chipPuntos(d){const r=d.total?d.puntos/d.total:0;return`<span class="pts ${r>=0.75?'ok':r>=0.5?'mid':'low'} num">${d.puntos}/${d.total}</span>`}
function vDiario(){
  const dia=S.verDiaRes,d=datosDiario(dia),hoy=diaKey();
  return`<div class="wrap"><button class="link volver" data-act="diario-volver">‹ Volver</button>
    <div class="dia-nav"><button class="ico" data-act="diario-mover" data-n="-1" aria-label="Día anterior">‹</button><b>${dia===hoy?'Hoy':dia===moverDia(hoy,-1)?'Ayer':esc(diaTxt(dia))}</b><button class="ico" data-act="diario-mover" data-n="1" aria-label="Día siguiente"${dia>=hoy?' disabled':''}>›</button></div>
    <header class="top"><p class="eyebrow">Resumen del día</p><h1 class="diario-h">${esc(fechaLarga(dia+'T12:00:00'))}</h1></header>
    <section class="card diario-score">${chipPuntos(d)}<div><b>${d.total?`Cumpliste ${d.puntos} de ${d.total} objetivos del día`:'Sin datos para evaluar'}</b><small class="muted">Movimiento, calorías, proteína y peso</small></div></section>
    <div class="tiles">
      <div class="tile"><b class="num">${d.ses.length?d.ses.reduce((x,s)=>x+s.dur,0)+' min':'—'}</b><span>${d.ses.length?esc(d.ses.map(s=>s.nombre).join(', ')):'Sin entrenamiento'}</span></div>
      <div class="tile"><b class="num">${d.run.length?fmt(r1(d.run.reduce((x,c)=>x+c.km,0)))+' km':'—'}</b><span>${d.run.length?'Running':'Sin running'}</span></div>
      <div class="tile"><b class="num">${d.com.length?fmt(d.t.kcal):'—'}</b><span>${d.com.length?`kcal de ${fmt(d.m.kcal)} · P ${fmt(Math.round(d.t.p))} g`:'Sin comidas cargadas'}</span></div>
      <div class="tile"><b class="num">${d.peso?fmt(d.peso.kg)+' kg':'—'}</b><span>${d.peso?'Peso':'Sin peso'}</span></div></div>
    ${d.ok.length?`<section class="sec"><h3>Lo que hiciste bien</h3><div class="card"><ul class="rd-ctx ok-l">${d.ok.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></section>`:''}
    <section class="sec"><h3>Qué podés mejorar</h3><div class="card">${d.mejoras.length?`<ul class="rd-ctx mej-l">${d.mejoras.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p>¡Día completo! No hay nada para corregir.</p>'}</div></section>
    <div class="row">${d.ses.map(s=>`<button class="btn ghost sm" data-act="diario-ses" data-id="${s.id}">Ver entrenamiento</button>`).join('')}${d.com.length?`<button class="btn ghost sm" data-act="diario-com">Ver comidas</button>`:''}${d.run.length?`<button class="btn ghost sm" data-act="run-ver">Ver running</button>`:''}</div>
    <div class="copia-ia"><button class="btn primary" data-act="diario-copiar">Copiar para consultar a la IA</button><p class="muted sm">Copia todo el día con tus datos y objetivos, listo para pegar en la IA que uses.</p></div>
  </div>`;
}
function textoDiario(dia){
  const d=datosDiario(dia),L=['Te paso el resumen de un día registrado en mi app de entrenamiento y comida. Analizalo y decime qué mejorar.',''];
  L.push(...contextoIA());
  L.push(`Día: ${fechaLarga(dia+'T12:00:00')}`);
  d.ses.forEach(s=>{const r=resumenSes(s);L.push(`Entrenamiento ${s.nombre} (${s.dur} min, ${r.series} series efectivas): ${r.ej.map(x=>`${x.ex.n} ${x.e.sets.map(z=>fmtSetT(z,x.ex)).join(' · ')}`).join('; ')}`)});
  d.run.forEach(c=>L.push(`Running: ${c.tipo}, ${fmt(c.km)} km en ${fmt(c.min)} min (${ritmoTxt(c)})`));
  if(!d.ses.length&&!d.run.length)L.push('Sin entrenamiento ni running.');
  L.push(d.com.length?`Comida: ${fmt(d.t.kcal)} kcal (meta ${fmt(d.m.kcal)}), proteínas ${fmt(r1(d.t.p))} g (meta ${d.m.p}), carbohidratos ${fmt(r1(d.t.c))} g, grasas ${fmt(r1(d.t.g))} g.`:'Comida: no registrada.');
  d.com.forEach(c=>L.push(`- ${c.tipo}: ${(c.items||[]).map(i=>`${i.n}${i.porcion?' '+i.porcion:''}`).join(', ')}`));
  if(d.peso)L.push(`Peso: ${fmt(d.peso.kg)} kg.`);
  if(d.mejoras.length)L.push('','Lo que la app detectó para mejorar:',...d.mejoras.map(x=>'- '+x));
  L.push('','¿Qué me recomendás cambiar para el día de mañana?');
  return L.join('\n');
}
function diarioHoyHtml(){
  const d=datosDiario(diaKey());
  return`<section class="card diario-mini" data-act="diario-ver" data-dia="${diaKey()}" role="button" tabindex="0">${chipPuntos(d)}<div><b>Resumen de hoy</b><small class="muted">${d.mejoras.length?esc(d.mejoras[0]):'¡Todo en orden por ahora!'}</small></div><span class="flecha">›</span></section>`;
}
function diarioProgHtml(){
  const dias=[...Array(14)].map((_,i)=>moverDia(diaKey(),-i));
  return`<section class="sec"><h3>Resumen de cada día</h3><div class="card dias-l">${dias.map(dd=>{const d=datosDiario(dd);
    return`<button class="dia-f" data-act="diario-ver" data-dia="${dd}">${chipPuntos(d)}<span><b>${dd===diaKey()?'Hoy':dd===moverDia(diaKey(),-1)?'Ayer':esc(fechaLarga(dd+'T12:00:00'))}</b><small class="muted">${[d.ses.length?'Entrenó':'',d.run.length?'Corrió':'',d.com.length?fmt(d.t.kcal)+' kcal':'',d.peso?fmt(d.peso.kg)+' kg':''].filter(Boolean).join(' · ')||'Sin registros'}</small></span><span class="flecha">›</span></button>`}).join('')}</div></section>`;
}
// ---------- Resúmenes: entrenamiento y día de comidas ----------
const fechaLarga=iso=>new Date(iso).toLocaleDateString('es-AR',{weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'});
const horaDe=iso=>{const d=new Date(iso);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const volDe=ses=>ses.vol||Math.round(ses.ej.reduce((t,e)=>t+e.sets.reduce((u,s)=>u+(s.kg||0)*s.reps,0),0));
const efectivas=e=>e.sets.filter(s=>tipo(s)==='E');
function anteriorDe(id,f){for(const s of S.sesiones){if(s.fecha>=f)continue;const e=s.ej.find(x=>x.id===id&&efectivas(x).length);if(e)return{fecha:s.fecha,e}}return null}
function mejorAntes(id,f){let b=0;for(const s of S.sesiones)if(s.fecha<f)for(const e of s.ej)if(e.id===id)for(const x of efectivas(e))b=Math.max(b,e1(x.kg||0,x.reps));return b}
function resumenSes(ses){
  const ej=ses.ej.map(e=>{
    const ex=EX[e.id]||{n:e.id,eq:'corporal',m:'Otros',seg:false},ef=efectivas(e),peso=!(ex.seg||ex.eq==='corporal');
    const ant=anteriorDe(e.id,ses.fecha);let comp='Primera vez que lo registrás';
    if(ant&&ef.length){
      const ef0=efectivas(ant.e),kg1=Math.max(...ef.map(s=>s.kg||0)),kg0=Math.max(...ef0.map(s=>s.kg||0));
      const r1_=ef.reduce((t,s)=>t+s.reps,0),r0=ef0.reduce((t,s)=>t+s.reps,0),cuando=fecha(ant.fecha).slice(0,5);
      if(peso&&kg1!==kg0)comp=`${kg1>kg0?'▲':'▼'} ${conSigno(kg1-kg0,2)} kg respecto al ${cuando}`;
      else if(r1_!==r0)comp=`${r1_>r0?'▲':'▼'} ${conSigno(r1_-r0,0)} ${Math.abs(r1_-r0)===1?'repetición':'repeticiones'} en total respecto al ${cuando}`;
      else comp=`Igual que el ${cuando}`;
    }
    const best=peso&&ef.length?Math.max(...ef.map(s=>e1(s.kg||0,s.reps))):0,prev=peso?mejorAntes(e.id,ses.fecha):0;
    return{e,ex,ef,comp,best,pr:peso&&prev>0&&best>prev+.01};
  });
  const musc={};ej.forEach(r=>{if(r.ef.length)musc[r.ex.m]=(musc[r.ex.m]||0)+r.ef.length});
  return{ej,series:ej.reduce((t,r)=>t+r.ef.length,0),musc:Object.entries(musc).sort((a,b)=>b[1]-a[1]),prs:ej.filter(r=>r.pr)};
}
// Contexto personal para que una IA pueda asesorar
function contextoIA(){
  const p=S.perfil,n=S.nut,L=[];
  if(n)L.push(`- ${n.sexo==='h'?'Hombre':'Mujer'}, ${n.edad} años, ${fmt(pesoActual()||n.peso)} kg, ${n.altura} cm.`);
  if(p)L.push(`- Entreno ${p.dias} días por semana. Objetivo de entrenamiento: ${OBJ[p.objetivo]}. Nivel: ${NIV[p.nivel]}. Entreno en: ${EQT[p.equipo]}.`);
  if(n){const m=metas();L.push(`- Fase de alimentación: ${FASES[n.fase].t}. Mantenimiento estimado ${fmt(m.tdee)} kcal. Meta diaria: ${fmt(m.kcal)} kcal, ${m.p} g proteínas, ${m.c} g carbohidratos, ${m.g} g grasas.`)}
  const tr=tendencia();if(tr)L.push(`- Tendencia de peso de las últimas semanas: ${conSigno(tr.kgSem,2)} kg por semana (${conSigno(tr.pct,2)} %).`);
  if(S.carreras.length){const u=S.carreras[S.carreras.length-1];L.push(`- Running: ${fmt(r1(kmSemana()))} km esta semana y ${fmt(r1(kmSemana(1)))} km la anterior. Última salida: ${fmt(u.km)} km en ${fmt(u.min)} min (${ritmoTxt(u)}) el ${diaTxt(u.dia)}.`)}
  if(S.medidas.length){const u=S.medidas[S.medidas.length-1];L.push(`- Últimas medidas (${diaTxt(u.dia)}): ${MEDIDAS.filter(([k])=>u[k]!=null).map(([k,t])=>`${t.toLowerCase()} ${fmt(u[k])} cm`).join(', ')}.`)}
  return L.length?['Sobre mí:',...L,'']:[];
}
function textoSes(ses){
  const r=resumenSes(ses),L=['Te paso el resumen de un entrenamiento que registré en mi app. Analizalo y decime qué mejorar (cargas, series, repeticiones, descansos o selección de ejercicios).',''];
  L.push(...contextoIA());
  L.push(`Entrenamiento: ${ses.nombre}`,`${fechaLarga(ses.fecha)} · ${ses.dur} min · ${r.series} series efectivas · ${fmt(volDe(ses))} kg movidos (peso × reps)`);
  if(r.musc.length)L.push(`Series efectivas por músculo: ${r.musc.map(([m,k])=>`${m} ${k}`).join(', ')}`);
  L.push('','Ejercicios (C = calentamiento, A = aproximación; el resto son series efectivas, en kg × repeticiones):');
  r.ej.forEach(x=>{
    const rut=S.rutinas.find(q=>q.id===ses.rutinaId)?.ej.find(q=>q.id===x.e.id);
    L.push(`- ${x.ex.n}${rut?` (plan: ${rut.s} × ${rut.min}–${rut.max}, descanso ${mmss(rut.rest)})`:''}: ${x.e.sets.map(s=>fmtSetT(s,x.ex)).join(' · ')}. ${x.comp}${x.best?`. 1RM estimado ${fmt(Math.round(x.best*10)/10)} kg`:''}${x.pr?'. Récord personal':''}.`);
  });
  if(ses.nota)L.push('',`Cómo me sentí: ${ses.nota}`);
  L.push('','¿Qué me recomendás ajustar para el próximo entrenamiento?');
  return L.join('\n');
}
function copiarViejo(txt){try{const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();const r=document.execCommand('copy');ta.remove();return r}catch{return false}}
function copiar(txt,msg){
  const ok=()=>toast(msg||'Resumen copiado: pegalo en la IA, WhatsApp o donde quieras'),no=()=>copiarViejo(txt)?ok():toast('No pude copiar el resumen en este dispositivo.');
  try{navigator.clipboard.writeText(txt).then(ok,no)}catch{no()}
}
function vSesion(ses,recien){
  const r=resumenSes(ses);
  return`<div class="wrap">
    ${recien?'':`<button class="link volver" data-act="ses-volver">‹ Volver al historial</button>`}
    <header class="next k${kIdx(ses.rutinaId)}"><div class="deco" aria-hidden="true"></div><p class="eyebrow">${recien?'Entrenamiento guardado':'Resumen del entrenamiento'}</p><p class="summary-big">${esc(ses.nombre)}</p><p class="meta">${esc(fechaLarga(ses.fecha))} · ${horaDe(ses.fecha)} h</p></header>
    <div class="tiles"><div class="tile"><b class="num">${ses.dur} min</b><span>Duración</span></div><div class="tile"><b class="num">${r.series}</b><span>Series efectivas</span></div><div class="tile"><b class="num">${fmt(volDe(ses))}</b><span>Kilos movidos (peso × reps)</span></div><div class="tile"><b class="num">${r.prs.length}</b><span>Récords</span></div></div>
    ${r.musc.length?`<section class="sec"><h3>Músculos trabajados <span class="muted sm">(series efectivas)</span></h3><div class="chips-m">${r.musc.map(([m,n])=>`<span class="chip-m">${esc(m)} <b class="num">${n}</b></span>`).join('')}</div></section>`:''}
    <section class="sec"><h3>Ejercicio por ejercicio</h3>${r.ej.map(x=>`<div class="rs-ej">
      <div class="rs-h"><b>${esc(x.ex.n)}</b>${x.pr?'<span class="pr-tag">Récord</span>':''}</div>
      <div class="rs-sets">${x.e.sets.map(s=>`<span class="rs-s t${tipo(s)}">${esc(fmtSetT(s,x.ex))}</span>`).join('')}</div>
      <p class="rs-c${x.comp.startsWith('▲')?' up':x.comp.startsWith('▼')?' down':''}">${esc(x.comp)}${x.best?` · 1RM estimado ${fmt(Math.round(x.best*10)/10)} kg`:''}</p></div>`).join('')}</section>
    <section class="sec"><h3>Nota</h3><textarea id="ses-nota" rows="2" maxlength="500" placeholder="¿Cómo te sentiste? Ej: dormí poco, la sentadilla salió pesada">${esc(ses.nota||'')}</textarea><button class="btn ghost sm" data-act="ses-nota" data-id="${ses.id}">Guardar nota</button></section>
    <div class="copia-ia"><button class="btn primary" data-act="ses-copiar" data-id="${ses.id}">Copiar para consultar a la IA</button><p class="muted sm">Copia el resumen con tu objetivo y tus datos, listo para pegar en ChatGPT, Claude o la IA que uses.</p></div>
    ${recien?`<button class="btn ghost" data-act="listo">Listo</button>${S.confirm==='nog-'+ses.id?`<p class="warn">¿No guardar este entrenamiento? Se borra del historial y no se puede deshacer.</p><div class="row"><button class="btn danger sm" data-act="si" data-k="nog-${ses.id}">Sí, no guardarlo</button><button class="btn ghost sm" data-act="cancel">Cancelar</button></div>`:`<button class="link danger-t" data-act="pedir" data-k="nog-${ses.id}">No guardar este entrenamiento</button>`}`:''}
    ${recien?'':S.confirm==='ses-'+ses.id?`<p class="warn">¿Borrar este entrenamiento del historial? No se puede deshacer.</p><div class="row"><button class="btn danger sm" data-act="si" data-k="ses-${ses.id}">Sí, borrar</button><button class="btn ghost sm" data-act="cancel">Cancelar</button></div>`:`<button class="btn ghost sm danger-t" data-act="pedir" data-k="ses-${ses.id}">Borrar entrenamiento</button>`}
  </div>`;
}
function datosDia(){
  const dia=S.com.dia,l=S.com.cargado===dia?S.com.lista:[],t=sumar(l),m=metas();
  return{dia,l,t,m,n:S.nut,peso:S.pesos.find(p=>p.dia===dia),entreno:S.sesiones.filter(s=>diaKey(new Date(s.fecha))===dia)};
}
function textoDia(){
  const {dia,l,t,m,n,peso,entreno}=datosDia(),L=['Te paso lo que comí en un día, registrado en mi app con los gramos de cada alimento. Analizalo según mi objetivo y decime qué cambiar.',''];
  L.push(...contextoIA());
  L.push(`Día: ${fechaLarga(dia+'T12:00:00')}${entreno.length?` (entrené: ${entreno.map(s=>s.nombre).join(', ')})`:' (sin entrenamiento)'}${peso?`. Peso de ese día: ${fmt(peso.kg)} kg`:''}`);
  L.push(`Total del día: ${fmt(t.kcal)} kcal${m.kcal?` de ${fmt(m.kcal)}`:''} · proteínas ${fmt(r1(t.p))} g${m.p?` de ${m.p}`:''} · carbohidratos ${fmt(r1(t.c))} g${m.c?` de ${m.c}`:''} · grasas ${fmt(r1(t.g))} g${m.g?` de ${m.g}`:''}`,'');
  TIPOS_COM.forEach(tp=>{const g=l.filter(c=>c.tipo===tp);if(!g.length)return;const st=sumar(g);
    L.push(`${tp} (${horaDe(g[0].hora)} h) · ${fmt(st.kcal)} kcal · P ${fmt(r1(st.p))} g · C ${fmt(r1(st.c))} g · G ${fmt(r1(st.g))} g`);
    g.forEach(c=>(c.items||[]).forEach(i=>L.push(`- ${i.n}${i.porcion?' '+i.porcion:''}: ${fmt(i.kcal||0)} kcal, P ${fmt(r1(i.p||0))} g, C ${fmt(r1(i.c||0))} g, G ${fmt(r1(i.g||0))} g`)));
    L.push('');
  });
  if(!l.length)L.push('No registré comidas ese día.','');
  L.push('¿Qué me recomendás ajustar (cantidades, alimentos o en qué momento del día comerlos)?');
  return L.join('\n');
}
function vResumenDia(){
  const {dia,l,t,m,n,peso,entreno}=datosDia(),kP=t.p*4,kC=t.c*4,kG=t.g*9,kT=kP+kC+kG||1,pc=v=>Math.round(v/kT*100);
  const fila=(nom,v,meta,u)=>`<div class="rd-f"><span>${nom}</span><b class="num">${fmt(r1(v))}${u}</b>${meta?`<span class="muted num">de ${fmt(meta)}${u} · ${Math.round(v/meta*100)} %${v>meta?` · ${fmt(r1(v-meta))}${u} de más`:` · faltan ${fmt(r1(meta-v))}${u}`}</span><div class="rd-bar${v>meta*1.05?' over':''}"><i style="width:${Math.min(100,v/meta*100)}%"></i></div>`:''}</div>`;
  return`<div class="wrap"><button class="link volver" data-act="dia-volver">‹ Volver a Comida</button>
    <header class="top"><p class="eyebrow">Resumen del día</p><h1>${dia===diaKey()?'Hoy':esc(diaTxt(dia))}</h1><p class="muted">${esc(fechaLarga(dia+'T12:00:00'))}${n?` · ${FASES[n.fase].t}`:''}</p></header>
    <section class="card"><h3>Totales contra tu meta</h3>${fila('Calorías',t.kcal,m.kcal,' kcal')}${fila('Proteínas',t.p,m.p,' g')}${fila('Carbohidratos',t.c,m.c,' g')}${fila('Grasas',t.g,m.g,' g')}</section>
    ${t.kcal?`<section class="card"><h3>De dónde salen las calorías</h3><div class="rd-mix"><i class="p" style="width:${kP/kT*100}%"></i><i class="c" style="width:${kC/kT*100}%"></i><i class="g" style="width:${kG/kT*100}%"></i></div>
      <div class="rd-ley"><span><i class="p"></i>Proteínas ${pc(kP)} %</span><span><i class="c"></i>Carbohidratos ${pc(kC)} %</span><span><i class="g"></i>Grasas ${pc(kG)} %</span></div></section>`:''}
    ${TIPOS_COM.map(tp=>{const g=l.filter(c=>c.tipo===tp);if(!g.length)return'';const st=sumar(g);
      return`<section class="card"><div class="sec-h"><h3>${tp}</h3><span class="num sm">${fmt(st.kcal)} kcal · ${Math.round(st.kcal/(t.kcal||1)*100)} % del día</span></div>
      ${g.map(c=>`<p class="rd-com">${esc(c.nombre)} <span class="muted sm">${horaDe(c.hora)} h</span></p><div class="rd-tw"><table class="rd-t"><thead><tr><th>Alimento</th><th>Cant.</th><th>kcal</th><th>P</th><th>C</th><th>G</th></tr></thead><tbody>
        ${(c.items||[]).map(i=>`<tr><td>${esc(i.n)}</td><td class="num">${esc(i.porcion||'')}</td><td class="num">${fmt(i.kcal||0)}</td><td class="num">${fmt(r1(i.p||0))}</td><td class="num">${fmt(r1(i.c||0))}</td><td class="num">${fmt(r1(i.g||0))}</td></tr>`).join('')}
      </tbody></table></div>`).join('')}</section>`}).join('')||'<p class="muted">No hay comidas cargadas ese día.</p>'}
    <section class="card"><h3>Contexto del día</h3><ul class="rd-ctx"><li>${entreno.length?`Entrenaste: ${entreno.map(s=>esc(s.nombre)).join(', ')}`:'Sin entrenamiento registrado'}</li><li>${peso?`Peso: ${fmt(peso.kg)} kg`:'Sin peso registrado ese día'}</li></ul>
      ${n?`<h3>Qué ajustar</h3><ul class="rd-ctx">${consejos(t,m).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</section>
    <div class="copia-ia"><button class="btn primary" data-act="dia-copiar">Copiar para consultar a la IA</button><p class="muted sm">Copia todo lo que comiste con gramos y macros, más tu objetivo y tus metas, listo para pegar en la IA que uses.</p></div></div>`;
}
function render(){
  const app=$('#app');
  document.body.classList.toggle('entrenando',!!S.activa&&!S.minimizado);
  document.body.classList.toggle('con-mini',!!S.activa&&!!S.minimizado);
  document.body.classList.remove(...KS);
  if(S.activa)document.body.classList.add('k'+kIdx(S.activa.rutinaId));
  if(S.cargando)app.innerHTML=`<div class="wrap"><header class="top">${LOGO}<h1>Hoy</h1></header><p class="muted">Cargando tus entrenamientos…</p></div>`;
  else if(S.error)app.innerHTML=`<div class="wrap"><header class="top">${LOGO}<h1>Hoy</h1></header><section class="card"><p>No pude traer tus datos. Revisá la conexión.</p><button class="btn primary" data-act="reintentar">Reintentar</button></section></div>`;
  else if(S.resumen)app.innerHTML=vSesion(S.resumen.ses,true);
  else if(S.activa&&!S.minimizado)app.innerHTML=vActiva();
  else if(S.tab==='progreso'&&S.verSes&&S.sesiones.some(s=>s.id===S.verSes))app.innerHTML=vSesion(S.sesiones.find(s=>s.id===S.verSes),false);
  else if(S.tab==='comida'&&S.verDia)app.innerHTML=vResumenDia();
  else if(S.verRun)app.innerHTML=vRunning();
  else if(S.verDiaRes)app.innerHTML=vDiario();
  else if(S.tab==='plan'&&S.verProg)app.innerHTML=vProgramas();
  else if(S.tab==='plan'&&S.verApr)app.innerHTML=vAprender();
  else app.innerHTML=({hoy:vHoy,plan:vPlan,comida:vComida,progreso:vProgreso}[S.tab]||vHoy)();
  $('#tabs').hidden=!!((S.activa&&!S.minimizado)||S.resumen);
  document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===S.tab?'page':'false'));
  if(S.pick)abrirPick();else cerrarPick();
  alList();
  tick();
}

// ---------- Selector de ejercicios ----------
function abrirPick(){
  const el=$('#pick');
  if(el.hidden){el.hidden=false;el.innerHTML=`<div class="sheet" role="dialog" aria-label="Elegir ejercicio"><div class="sheet-h"><h3>${idActual()?`Cambiar ${esc(EX[idActual()]?.n||'ejercicio')}`:'Agregar ejercicio'}</h3><button class="btn ghost sm" data-act="pick-close">Cerrar</button></div>
    <input id="pick-q" type="search" placeholder="Buscar entre ${Object.keys(EX).length} ejercicios…" autocomplete="off">
    <div id="pick-list"></div>
    <details class="pick-new"><summary>¿No está? Creá tu propio ejercicio</summary>
      <div class="pick-form">
        <input id="pick-n" type="text" maxlength="50" placeholder="Nombre, ej: Remo landmine" autocomplete="off" aria-label="Nombre del ejercicio">
        <div class="row">
          <select id="pick-m" class="sel" aria-label="Músculo principal">${MUSC.map(m=>`<option>${m}</option>`).join('')}</select>
          <select id="pick-e" class="sel" aria-label="Equipo">${Object.entries(EQN).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>
        </div>
        <label class="pick-chk"><input id="pick-s" type="checkbox"> Se mide en segundos (como la plancha)</label>
        <button class="btn primary" data-act="crear-ej">Crear y agregar</button>
      </div></details></div>`;pickList()}
}
// El ejercicio que se está reemplazando (si el selector se abrió con "Cambiar")
function idActual(){
  const p=S.pick;if(!p)return null;
  if(p.modo==='cambiar-rut')return S.rutinas.find(r=>r.id===p.rid)?.ej[p.ei]?.id||null;
  if(p.modo==='cambiar-act')return S.activa?.ej[p.i]?.id||null;
  return null;
}
function agregarEj(id){
  const a=S.activa,par=params(id),p=S.pick,viejo=idActual();
  // Al cambiar, se mantienen series, reps y descanso (salvo que uno se mida en segundos y el otro no)
  const mismo=o=>viejo&&!!EX[viejo]?.seg===!!EX[id].seg?o:par;
  if(p?.modo==='activa'&&a){a.ej.push(nuevoEj({id,...par}));guardarActiva()}
  else if(p?.modo==='rut'){const r=S.rutinas.find(x=>x.id===p.rid);if(r){r.ej.push({id,...par});store.rutinas()}}
  else if(p?.modo==='cambiar-rut'){const r=S.rutinas.find(x=>x.id===p.rid),o=r?.ej[p.ei];if(o){r.ej[p.ei]={id,...mismo({s:o.s,min:o.min,max:o.max,rest:o.rest})};store.rutinas()}}
  else if(p?.modo==='cambiar-act'&&a){const o=a.ej[p.i];if(o){a.ej[p.i]=nuevoEj({id,...mismo({s:o.sets.filter(s=>tipo(s)==='E').length||par.s,min:o.min,max:o.max,rest:o.rest})});guardarActiva()}}
  S.pick=null;render();
  toast(viejo?`${EX[viejo]?.n||'Ejercicio'} → ${EX[id].n}`:EX[id].n+' agregado');
}
function crearEj(){
  const n=($('#pick-n').value.trim()||$('#pick-q').value.trim()).slice(0,50);
  if(!n){toast('Escribí el nombre del ejercicio.');$('#pick-n').focus();return}
  if(Object.values(EX).some(e=>norm(e.n)===norm(n))){toast('Ya existe un ejercicio con ese nombre: buscalo en la lista.');return}
  const c={id:'c_'+uid(),n,m:$('#pick-m').value,eq:$('#pick-e').value,seg:$('#pick-s').checked};
  S.custom.push(c);registrarPropio(c);store.rutinas();agregarEj(c.id);
}
function cerrarPick(){const el=$('#pick');el.hidden=true;el.innerHTML=''}
function pickList(){
  const q=norm($('#pick-q')?.value||''),eqs=EQUIPOS[S.perfil?.equipo||'gimnasio'];
  const act=idActual(),mAct=act&&EX[act]?.m;
  const list=Object.values(EX).filter(e=>e.id!==act&&(!q||norm(e.n+' '+e.m+' '+EQN[e.eq]).includes(q)));
  $('#pick-list').innerHTML=(mAct?[mAct,...MUSC.filter(x=>x!==mAct)]:MUSC).map(m=>{const g=list.filter(e=>e.m===m);return g.length?`<p class="pick-g">${m}</p>`+g.map(e=>`<button class="pick-i" data-act="pick-add" data-id="${e.id}"><span>${esc(e.n)}</span><small>${e.propio?'Propio · ':''}${EQN[e.eq]}${eqs.includes(e.eq)?'':' · no está en tu equipo'}</small></button>`).join(''):''}).join('')||'<p class="muted" style="padding:12px 0">No encontré ese ejercicio. Crealo abajo y queda guardado para la próxima.</p>';
  const pn=$('#pick-n');if(pn&&!pn.dataset.tocado)pn.value=$('#pick-q')?.value||'';
}

// ---------- Descanso, cronómetro, pantalla ----------
let wake=null;
async function pedirWake(){try{wake=await navigator.wakeLock?.request('screen')}catch{}}
function liberarWake(){try{wake?.release()}catch{}wake=null}
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='hidden'){if(S.rest)S.rest.oculto=true;return}
  if(S.activa)pedirWake();
  if(S.rest&&S.rest.oculto&&!S.rest.sono&&Date.now()>=S.rest.fin){S.rest.audio=false;toast('Terminó el descanso: ¡a la próxima serie!')}
  if(S.rest)S.rest.oculto=false;
});
let actx;
function beep(){
  try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;g.gain.setValueAtTime(.18,actx.currentTime);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+.5);o.connect(g).connect(actx.destination);o.start();o.stop(actx.currentTime+.5)}catch{}
  try{navigator.vibrate?.([200,100,200])}catch{}
}
// ---- Campana de box al terminar el descanso ----
const SR=11025;
let campanaPCM=null;
function pcmCampana(){
  if(campanaPCM)return campanaPCM;
  const n=Math.round(2.8*SR),out=new Float32Array(n),f0=830,golpes=[0,0.4,0.8];
  const parc=[[1,1,1.2],[2.01,.55,.8],[2.76,.45,.55],[3.42,.3,.4],[5.4,.18,.25]];
  let max=0;
  for(let i=0;i<n;i++){
    const t=i/SR;let s=0;
    for(const g of golpes){const tt=t-g;if(tt<0)continue;const at=1-Math.exp(-tt*300);for(const [r,a,tau] of parc)s+=a*at*Math.exp(-tt/tau)*Math.sin(2*Math.PI*f0*r*tt)}
    out[i]=s;max=Math.max(max,Math.abs(s));
  }
  for(let i=0;i<n;i++)out[i]=out[i]/max*0.9;
  return campanaPCM=out;
}
function wavCampana(seg){
  const b=pcmCampana(),nS=Math.max(0,Math.round(seg*SR)),n=nS+b.length,buf=new ArrayBuffer(44+n*2),v=new DataView(buf);
  const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
  w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,SR,true);v.setUint32(28,SR*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
  for(let i=0;i<b.length;i++)v.setInt16(44+(nS+i)*2,Math.round(b[i]*32767),true);
  return new Blob([buf],{type:'audio/wav'});
}
// La campana suena por encima de la música (no la pausa). Se programa en el reloj de audio
// del celular para que suene justo al terminar el descanso mientras la app está abierta.
let campSrc=null;
function prepAudio(){
  try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}
  try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume()}catch{}
}
function bufCampana(){const b=pcmCampana(),buf=actx.createBuffer(1,b.length,SR);buf.copyToChannel(b,0);return buf}
function sonarEn(seg){
  callarCampana();prepAudio();const r=S.rest;
  try{const src=actx.createBufferSource();src.buffer=bufCampana();src.connect(actx.destination);src.start(actx.currentTime+Math.max(0,seg));campSrc=src;if(r)r.audio=true}
  catch{if(r)r.audio=false}
}
function callarCampana(){try{campSrc&&campSrc.stop()}catch{}campSrc=null}
function campanaYa(){
  prepAudio();
  try{const src=actx.createBufferSource();src.buffer=bufCampana();src.connect(actx.destination);src.start()}catch{}
}
function empezarDescanso(seg){S.rest={fin:Date.now()+seg*1000,total:seg};sonarEn(seg)}
function tick(){
  const el=$('#elapsed');if(el&&S.activa)el.textContent=hms(Math.floor((Date.now()-S.activa.inicio)/1000));
  const rb=$('#rest');
  if(S.rest&&S.activa){
    const left=Math.ceil((S.rest.fin-Date.now())/1000);
    if(left<=0&&!S.rest.sono){S.rest.sono=true;if(!S.rest.audio)campanaYa();try{navigator.vibrate?.([300,120,300,120,300])}catch{}const r=S.rest;setTimeout(()=>{if(S.rest===r){S.rest=null;tick()}},4000)}
    rb.hidden=false;$('#rest-t').textContent=left>0?mmss(left):'¡Vamos!';
    $('#rest-bar').style.width=Math.max(0,Math.min(100,left/S.rest.total*100))+'%';
  }else rb.hidden=true;
  // Barra de "entrenamiento en curso" cuando saliste de la pantalla sin terminar
  const mb=$('#wo-mini');
  if(S.activa&&S.minimizado&&!S.resumen){
    mb.hidden=false;rb.hidden=true;
    $('#wo-mini-t').textContent=hms(Math.floor((Date.now()-S.activa.inicio)/1000));
    const left=S.rest?Math.ceil((S.rest.fin-Date.now())/1000):null;
    $('#wo-mini-r').textContent=left===null?S.activa.nombre:left>0?'Descanso '+mmss(left):'¡Terminó el descanso!';
  }else mb.hidden=true;
}
setInterval(tick,500);

// ---------- Eventos ----------
document.addEventListener('click',ev=>{
  const tb=ev.target.closest('[data-tab]');
  if(tb){S.tab=tb.dataset.tab;S.confirm=null;S.regen=false;S.verSes=null;S.verDia=false;S.verRun=false;S.runForm=false;S.verDiaRes=null;S.verProg=false;S.progAbierto=null;S.verApr=false;ls.set(LS_TAB,S.tab);
    if(S.tab==='comida'){if(!S.com.dia||S.com.cargado!==S.com.dia){S.com.dia=S.com.dia||diaKey();cargarDia()}if(!S.hist)cargarHist()}
    if(S.tab==='progreso'&&!S.hist)cargarHist();
    render();window.scrollTo(0,0);return}
  const b=ev.target.closest('[data-act]');if(!b)return;
  const act=b.dataset.act,d=b.dataset,a=S.activa;
  const rut=()=>S.rutinas.find(r=>r.id===d.rid);
  switch(act){
    case 'empezar':empezar(d.id);break;
    case 'elegir':S.elegida=d.id;render();break;
    case 'check':{const e=a.ej[+d.i],s=e.sets[+d.j];s.ok=!s.ok;
      if(s.ok){if(!num(s.reps))s.reps=String(s.objR||e.min);const rs=tipo(s)==='E'?e.rest:Math.min(e.rest,60);empezarDescanso(rs);
        try{actx=actx||new(window.AudioContext||window.webkitAudioContext)()}catch{}}
      guardarActiva();render();break}
    case 'addset':{const e=a.ej[+d.i],l=[...e.sets].reverse().find(s=>tipo(s)==='E');e.sets.push({t:'E',kg:l?l.kg:'',reps:'',ok:false,prev:'',objR:l?.objR||null});guardarActiva();render();break}
    case 'addwarm':{const e=a.ej[+d.i];let k=e.sets.findIndex(s=>tipo(s)==='E');if(k<0)k=e.sets.length;e.sets.splice(k,0,{t:k===0?'C':'A',kg:'',reps:'',ok:false,prev:'',objR:null});guardarActiva();render();break}
    case 'tipo':{const s=a.ej[+d.i].sets[+d.j];s.t={E:'C',C:'A',A:'E'}[tipo(s)];guardarActiva();render();break}
    case 'quitarset':a.ej[+d.i].sets.pop();guardarActiva();render();break;
    case 'quitar-ex':a.ej.splice(+d.i,1);guardarActiva();render();break;
    case 'wo-min':minimizarEntreno();if(S.hpush){S.hpush=false;try{history.back()}catch{}}break;
    case 'wo-volver':volverEntreno();break;
    case 'terminar':terminar();break;
    case 'rest-menos':if(S.rest){S.rest.fin-=15000;sonarEn((S.rest.fin-Date.now())/1000);tick()}break;
    case 'rest-mas':if(S.rest){S.rest.fin=Math.max(S.rest.fin,Date.now())+15000;S.rest.total+=15;S.rest.sono=false;sonarEn((S.rest.fin-Date.now())/1000);tick()}break;
    case 'rest-saltar':S.rest=null;callarCampana();tick();break;
    case 'probar-campana':campanaYa();break;
    case 'listo':S.resumen=null;S.tab='hoy';render();window.scrollTo(0,0);break;
    case 'pick-act':S.pick={modo:'activa'};render();break;
    case 'pick-rut':S.pick={modo:'rut',rid:d.rid};render();break;
    case 'cambiar-rut':S.pick={modo:'cambiar-rut',rid:d.rid,ei:+d.ei};render();break;
    case 'cambiar-act':S.pick={modo:'cambiar-act',i:+d.i};render();break;
    case 'pick-close':S.pick=null;render();break;
    case 'com-prev':S.com.dia=moverDia(S.com.dia,-1);S.confirm=null;cargarDia();break;
    case 'com-next':if(S.com.dia<diaKey()){S.com.dia=moverDia(S.com.dia,1);S.confirm=null;cargarDia()}break;
    case 'exportar':exportar();break;
    case 'copiar-datos':copiarDatos();break;
    case 'imp-texto':{const t=$('#imp-txt').value.trim();if(!t){toast('Pegá primero el texto de la copia.');break}importarTexto(t);break}
    case 'repetir':{const c=(S.comRec||[]).find(x=>x.id===d.id);if(c){S.plato.items.push(...JSON.parse(JSON.stringify(c.items||[])));if(!S.plato.nombre)S.plato.nombre=c.nombre;render();toast(`Sumé "${c.nombre}" a ${S.plato.tipo.toLowerCase()}: revisá y guardá`)}break}
    case 'ver-ant':S.verAnt=!S.verAnt;render();break;
    case 'sum-abrir':S.sumOpen=true;S.sumTab=S.sumTab||'buscar';render();document.querySelector('.add-com')?.scrollIntoView({block:'start'});break;
    case 'sum-cerrar':S.sumOpen=false;S.sel=null;S.alQ='';S.nuevoAlim=false;render();break;
    case 'sum-tab':S.sumTab=d.t;S.sel=null;render();if(d.t==='buscar')$('#al-q')?.focus();break;
    case 'run-form':S.runForm=!S.runForm;render();if(S.runForm)document.querySelector('.run-form')?.scrollIntoView({block:'start'});break;
    case 'diario-ver':S.verDiaRes=d.dia||diaKey();S.verRun=false;if(!S.hist)cargarHist();render();window.scrollTo(0,0);break;
    case 'prog-ver':S.verProg=true;S.confirm=null;render();window.scrollTo(0,0);break;
    case 'prog-volver':S.verProg=false;S.progAbierto=null;S.confirm=null;render();window.scrollTo(0,0);break;
    case 'apr-ver':S.verApr=true;render();window.scrollTo(0,0);break;
    case 'apr-volver':S.verApr=false;render();window.scrollTo(0,0);break;
    case 'nov-tema':S.novTema=d.t;S.novAbierto=null;render();break;
    case 'nov-recargar':cargarNovedades(S.novTema||'hiper',true);break;
    case 'nov-abrir':S.novAbierto=S.novAbierto===d.k?null:d.k;render();break;
    case 'nov-ia':{const x=S.nov?.[d.t]?.items[+d.i];if(x)copiar(textoEstudioIA(x),'Estudio copiado: pegalo en la IA para que te lo explique');break}
    case 'apr-cat':S.aprFiltro=d.c;S.aprAbierto=null;render();break;
    case 'apr-abrir':S.aprAbierto=S.aprAbierto===+d.i?null:+d.i;render();break;
    case 'prog-filtro':S.progFiltro=d.f;S.progAbierto=null;S.confirm=null;render();break;
    case 'prog-abrir':S.progAbierto=S.progAbierto===d.id?null:d.id;S.confirm=null;render();break;
    case 'diario-volver':S.verDiaRes=null;render();window.scrollTo(0,0);break;
    case 'diario-mover':{const nd=moverDia(S.verDiaRes,+d.n);if(nd<=diaKey()){S.verDiaRes=nd;render()}break}
    case 'diario-copiar':copiar(textoDiario(S.verDiaRes));break;
    case 'diario-ses':S.verDiaRes=null;S.tab='progreso';S.verSes=d.id;render();window.scrollTo(0,0);break;
    case 'diario-com':{const dd=S.verDiaRes;S.verDiaRes=null;S.tab='comida';S.com.dia=dd;S.verDia=true;cargarDia();window.scrollTo(0,0);break}
    case 'run-ver':S.verDiaRes=null;S.verRun=true;S.runForm=false;render();window.scrollTo(0,0);break;
    case 'run-volver':S.verRun=false;S.runForm=false;S.runObjEdit=false;render();window.scrollTo(0,0);break;
    case 'run-obj':S.runObjEdit=!S.runObjEdit;render();break;
    case 'run-guardar':{const km=num($('#run-km').value),mi=num($('#run-min').value),dia=$('#run-dia').value||diaKey();
      if(!(km>0&&km<=100)){toast('Poné la distancia en km, por ejemplo 4 o 5,5.');break}
      if(!(mi>0&&mi<=600)){toast('Poné el tiempo en minutos, por ejemplo 35.');break}
      const c={id:uid(),dia,km:r1(km),min:r1(mi),tipo:document.querySelector('input[name=run-tipo]:checked')?.value||'Rodaje',nota:$('#run-nota').value.trim().slice(0,200)};
      S.carreras.push(c);S.carreras.sort((a,b)=>a.dia.localeCompare(b.dia));store.nutri();S.runForm=false;render();toast(`Carrera guardada: ${ritmoTxt(c)}`);break}
    case 'fav-guardar':{const pl=S.plato;if(!pl.items.length)break;const nom=(pl.nombre.trim()||pl.items.map(i=>i.n).slice(0,2).join(' con ')).slice(0,60);
      S.favs.push({id:'f_'+uid(),nombre:nom,items:JSON.parse(JSON.stringify(pl.items))});store.alimentos();render();toast(`"${nom}" guardada en tus comidas frecuentes`);break}
    case 'fav-usar':{const f=S.favs.find(x=>x.id===d.id);if(f){S.plato.items.push(...JSON.parse(JSON.stringify(f.items)));if(!S.plato.nombre)S.plato.nombre=f.nombre;render()}break}
    case 'fav-x':{const f=S.favs.find(x=>x.id===d.id);S.favs=S.favs.filter(x=>x.id!==d.id);store.alimentos();render();if(f)toast(`"${f.nombre}" borrada de frecuentes`);break}
    case 'descarga':{const e=a?.ej[+d.i],inc=e&&INC[EX[e.id]?.eq];if(!e)break;
      if(inc)e.sets.forEach(s=>{if(tipo(s)==='E'&&num(s.kg))s.kg=String(Math.round(num(s.kg)*0.9/inc)*inc)});
      e.descarga=true;e.sube=false;e.txt='Descarga: 10 % menos de peso y las mismas repeticiones. Enfocate en la técnica; la próxima volvés a tu peso.';guardarActiva();render();break}
    case 'med-guardar':{const x={dia:diaKey()};let alguno=false;MEDIDAS.forEach(([k])=>{const v=num($('#med-'+k).value);if(v>=10&&v<=250){x[k]=r1(v);alguno=true}});
      if(!alguno){toast('Cargá al menos una medida en centímetros.');break}
      S.medidas=S.medidas.filter(m=>m.dia!==x.dia).concat(x).sort((p,q)=>p.dia.localeCompare(q.dia));store.nutri();render();toast('Medidas guardadas');break}
    case 'nut-editar':S.nutEdit=true;render();window.scrollTo(0,0);break;
    case 'nut-cerrar':S.nutEdit=false;render();break;
    case 'nut-aplicar':{const dl=+d.delta;if(!S.nut||!dl)break;S.nut.ajuste=(S.nut.ajuste||0)+dl;S.nut.ultimoAjuste=diaKey();store.nutri();render();toast(`Meta ajustada: ${fmt(metas().kcal)} kcal por día`);break}
    case 'peso-guardar':{const v=num($('#peso-hoy').value);if(!(v>=35&&v<=250)){toast('Poné tu peso en kilos, por ejemplo 78,5.');break}
      const hoy=diaKey(),x=S.pesos.find(p=>p.dia===hoy);if(x)x.kg=r1(v);else S.pesos.push({dia:hoy,kg:r1(v)});
      S.pesos.sort((a,b)=>a.dia.localeCompare(b.dia));store.nutri();render();toast('Peso guardado');break}
    case 'al-sel':{const x=ALIM[d.id];if(x){S.sel={id:x.id,gr:String(+d.g||x.ug||100)};S.alQ='';render();$('#al-g')?.focus()}break}
    case 'al-x':S.sel=null;render();$('#al-q')?.focus();break;
    case 'al-gr':if(S.sel){S.sel.gr=String(d.g);render()}break;
    case 'al-add':{const x=S.sel&&ALIM[S.sel.id],gr=num(S.sel?.gr);
      if(!x)break;if(!(gr>0)){toast('Poné cuántos gramos comiste.');break}
      S.plato.items.push({n:x.n,porcion:fmt(gr)+' g',gr,...calc(x,gr)});
      S.recientes=[{id:x.id,gr},...S.recientes.filter(r=>r.id!==x.id)].slice(0,10);ls.set('hierro:recientes',S.recientes);S.sel=null;render();$('#al-q')?.focus();break}
    case 'pl-x':S.plato.items.splice(+d.k,1);render();break;
    case 'plato-guardar':{const pl=S.plato;if(!pl.items.length)break;const t=sumar(pl.items);
      const auto=pl.items.length>2?pl.items.slice(0,2).map(i=>i.n).join(', ')+' y más':pl.items.map(i=>i.n).join(' con ');
      const c={id:uid(),dia:S.com.dia,hora:new Date().toISOString(),tipo:pl.tipo,nombre:(pl.nombre.trim()||auto).slice(0,60),nu:!!pl.nombre.trim(),items:pl.items,kcal:t.kcal,p:r1(t.p),c:r1(t.c),g:r1(t.g),thumb:''};
      S.com.lista.push(c);store.addComida(c);(S.comRec=S.comRec||[]).push(c);if(S.hist)S.hist[S.com.dia]=sumar(S.com.lista).kcal;S.plato={tipo:tipoPorHora(),items:[],nombre:''};S.sumOpen=false;S.sel=null;render();toast(`Guardado: ${fmt(c.kcal)} kcal`);break}
    case 'nuevo-alim-t':S.nuevoAlim=!S.nuevoAlim;render();break;
    case 'nuevo-alim':{const n=$('#na-n').value.trim(),k=num($('#na-k').value);
      if(!n||k==null){toast('Completá el nombre y las calorías cada 100 g.');break}
      if(Object.values(ALIM).some(a=>norm(a.n)===norm(n))){toast('Ya existe un alimento con ese nombre: buscalo arriba.');break}
      const x={id:'a_'+uid(),n:n.slice(0,50),kcal:k,p:num($('#na-p').value)||0,c:num($('#na-c').value)||0,g:num($('#na-g').value)||0,ug:num($('#na-u').value)||0};
      S.alimProp.push(x);registrarAlim(x);store.alimentos();S.nuevoAlim=false;S.sel={id:x.id,gr:String(x.ug||100)};render();toast(`${x.n} creado`);break}
    case 'meta-toggle':S.metaEdit=!S.metaEdit;render();break;
    case 'meta-guardar':{const k=Math.round(num($('#meta-k').value)||0),pr=Math.round(num($('#meta-p').value)||0);
      if(k<800||k>8000){toast('Poné una meta de calorías entre 800 y 8000.');break}
      ls.set(LS_METAS,{kcal:k,p:pr||140});if(S.perfil){S.perfil.kcal=k;S.perfil.prot=pr||140;store.perfil()}
      S.metaEdit=false;render();toast('Metas guardadas');break}
    case 'paleta':aplicarPaleta(d.id);ls.set(LS_PAL,d.id);if(S.perfil){S.perfil.paleta=d.id;store.perfil()}render();toast('Colores cambiados');break;
    case 'pick-add':agregarEj(d.id);break;
    case 'crear-ej':crearEj();break;
    case 'up':{const r=rut(),i=+d.ei;if(r&&i>0){[r.ej[i-1],r.ej[i]]=[r.ej[i],r.ej[i-1]];store.rutinas();render()}break}
    case 'quitar':{const r=rut();if(r){r.ej.splice(+d.ei,1);store.rutinas();render()}break}
    case 'nueva-rut':S.rutinas.push({id:uid(),nombre:'Rutina '+(S.rutinas.length+1),ej:[]});store.rutinas();render();break;
    case 'toggle-regen':S.regen=!S.regen;S.confirm=null;S.borrador=null;render();break;
    case 'abrir':S.verSes=d.id;S.confirm=null;render();window.scrollTo(0,0);break;
    case 'ses-volver':S.verSes=null;S.confirm=null;render();break;
    case 'ses-nota':{const s=S.sesiones.find(x=>x.id===d.id);if(!s)break;s.nota=$('#ses-nota').value.trim().slice(0,500);store.addSesion(s);toast('Nota guardada');break}
    case 'ses-copiar':{const s=S.sesiones.find(x=>x.id===d.id);if(s)copiar(textoSes(s));break}
    case 'dia-ver':S.verDia=true;render();window.scrollTo(0,0);break;
    case 'dia-volver':S.verDia=false;render();break;
    case 'dia-copiar':copiar(textoDia());break;
    case 'pedir':S.confirm=d.k;render();break;
    case 'cancel':S.confirm=null;S.borrador=null;render();break;
    case 'reintentar':S.error=false;S.cargando=true;render();cargar();break;
    case 'si':{
      const k=d.k;S.confirm=null;
      if(k==='descartar'){S.activa=null;S.rest=null;callarCampana();ls.del(LS_ACT);liberarWake();toast('Entrenamiento descartado')}
      else if(k.startsWith('rut-')){S.rutinas=S.rutinas.filter(r=>r.id!==k.slice(4));if(S.elegida===k.slice(4))S.elegida=null;store.rutinas()}
      else if(k.startsWith('nog-')){const id=k.slice(4);S.sesiones=S.sesiones.filter(s=>s.id!==id);store.delSesion(id);S.resumen=null;toast('Entrenamiento borrado: no quedó guardado')}
      else if(k.startsWith('prog-')){usarPrograma(k.slice(5));break}
      else if(k.startsWith('run-')){S.carreras=S.carreras.filter(c=>c.id!==k.slice(4));store.nutri();toast('Carrera borrada')}
      else if(k.startsWith('com-')){const id=k.slice(4);S.com.lista=S.com.lista.filter(c=>c.id!==id);store.delComida(id);if(S.hist)S.hist[S.com.dia]=sumar(S.com.lista).kcal;toast('Comida borrada')}
      else if(k.startsWith('ses-')){const id=k.slice(4);S.sesiones=S.sesiones.filter(s=>s.id!==id);store.delSesion(id);S.abierta=null;S.verSes=null;toast('Entrenamiento borrado')}
      render();break}
  }
});
document.addEventListener('input',ev=>{
  const t=ev.target,d=t.dataset;
  if(t.id==='pick-q'){pickList();return}
  if(t.id==='pick-n'){t.dataset.tocado=1;return}
  if(t.id==='al-q'){const antes=!!(S.alQ||'').trim();S.alQ=t.value;const ahora=!!t.value.trim();
    alList();return}
  if(t.id==='al-g'&&S.sel){S.sel.gr=t.value;const p=$('#al-prev');if(p)p.textContent=prevTxt();document.querySelectorAll('.chip-g').forEach(c=>c.classList.toggle('on',c.dataset.g===t.value));return}
  if(t.id==='plato-n'){S.plato.nombre=t.value;return}
  if(t.id==='plato-tipo'){S.plato.tipo=t.value;render();return}
  if(t.id&&/^(na-|meta-)/.test(t.id))return;
  if(t.id==='prog-ex'){S.progEx=t.value;render();return}
  if(d.i!=null&&d.j!=null&&S.activa){
    const e=S.activa.ej[+d.i];e.sets[+d.j][d.f]=t.value;guardarActiva();
    if(d.f==='kg'){const p=$('#plates-'+d.i);if(p)p.innerHTML=platesHtml(num(t.value))}
    return;
  }
  if(d.rid){
    const r=S.rutinas.find(x=>x.id===d.rid);if(!r)return;
    if(d.f==='nombre')r.nombre=t.value.slice(0,40)||'Rutina';
    else{const v=num(t.value);if(v!=null&&v>0)r.ej[+d.ei][d.f]=Math.round(v)}
    guardarRutinas();
  }
});
document.addEventListener('change',ev=>{
  if(ev.target.name==='barra'||ev.target.classList.contains('disco-chk')){
    const b=+(document.querySelector('input[name=barra]:checked')?.value||20),ds=[...document.querySelectorAll('.disco-chk:checked')].map(x=>+x.value);
    if(!ds.length){toast('Elegí al menos un disco.');ev.target.checked=true;return}
    const c={barra:b,discos:ds};ls.set('hierro:discos',c);if(S.perfil){S.perfil.discos=c;store.perfil()}toast('Barra y discos guardados');return;
  }
  if(ev.target.id==='imp'){const f=ev.target.files?.[0];ev.target.value='';if(f)importar(f);return}
  if(ev.target.dataset.rid&&ev.target.dataset.f!=='nombre')render()});
document.addEventListener('submit',ev=>{
  if(ev.target.id==='f-run'){
    ev.preventDefault();const fd=new FormData(ev.target),obj=fd.get('robj'),dias=+fd.get('rdias');
    if(!OBJ_RUN[obj]||!dias){toast('Elegí un objetivo y los días.');return}
    S.runPlan={obj,dias,desde:diaKey()};S.runObjEdit=false;store.nutri();render();window.scrollTo(0,0);toast('Plan de running listo');return;
  }
  if(ev.target.id==='f-nut'){
    ev.preventDefault();
    const fd=new FormData(ev.target);
    const x={fase:fd.get('fase'),sexo:fd.get('sexo'),edad:Math.round(num(fd.get('edad'))||0),peso:r1(num(fd.get('peso'))||0),altura:Math.round(num(fd.get('altura'))||0),dias:+fd.get('ndias')||3};
    if(!FASES[x.fase]||!x.sexo){toast('Elegí qué buscás y tu sexo.');return}
    if(x.edad<14||x.edad>90){toast('Revisá la edad.');return}
    if(x.peso<35||x.peso>250){toast('Revisá el peso, en kilos.');return}
    if(x.altura<130||x.altura>220){toast('Revisá la estatura, en centímetros.');return}
    const prev=S.nut,misma=prev?.fase===x.fase;
    S.nut={...x,ajuste:misma?(prev.ajuste||0):0,ultimoAjuste:misma?(prev.ultimoAjuste||null):null,desde:misma?prev.desde:diaKey()};
    const hoy=diaKey(),ph=S.pesos.find(p=>p.dia===hoy);if(ph)ph.kg=x.peso;else S.pesos.push({dia:hoy,kg:x.peso});
    S.pesos.sort((a,b)=>a.dia.localeCompare(b.dia));
    store.nutri();S.nutEdit=false;render();window.scrollTo(0,0);
    const r=metas();toast(`Plan listo: ${fmt(r.kcal)} kcal y ${r.p} g de proteína por día`);return;
  }
  if(ev.target.id!=='f-perfil')return;ev.preventDefault();
  const fd=new FormData(ev.target),p={objetivo:fd.get('objetivo'),dias:+fd.get('dias'),equipo:fd.get('equipo'),nivel:fd.get('nivel')};
  if(S.rutinas.length&&S.confirm!=='regen'){S.borrador=p;S.confirm='regen';render();return}
  S.perfil={...p,paleta:paleta()};S.rutinas=generar(p);S.confirm=null;S.borrador=null;S.regen=false;S.elegida=null;
  store.perfil();store.rutinas();render();window.scrollTo(0,0);toast(`Plan listo: ${S.rutinas.length} rutinas`);
});

async function cargar(){
  try{const d=await store.cargar();Object.assign(S,d);S.custom.forEach(registrarPropio);S.alimProp.forEach(registrarAlim);if(S.perfil?.paleta){aplicarPaleta(S.perfil.paleta);ls.set(LS_PAL,S.perfil.paleta)}S.sesiones.sort((a,b)=>b.fecha.localeCompare(a.fecha))}
  catch(e){console.error(e);S.error=true}
  S.cargando=false;render();
}
render();
S.com.dia=diaKey();S.plato.tipo=tipoPorHora();
(async()=>{await store.init();await cargar();if(S.tab==='comida'){cargarDia();cargarHist()}else cargarHist();if(S.activa){pedirWake();marcarHistoria()}})();

// App instalable y sin internet
if('serviceWorker' in navigator && location.protocol==='https:') navigator.serviceWorker.register('sw.js').catch(()=>{});
try{ navigator.storage && navigator.storage.persist && navigator.storage.persist(); }catch(e){}
