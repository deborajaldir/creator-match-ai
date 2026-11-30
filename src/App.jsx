import {useState,useEffect,useMemo} from 'react'
import {creators,products,trends,vocab,formats,niches} from './data'
import {rankProducts,explain,CRITERIA} from './engine'
import './styles.css'

const KEY='creatormatch-v1'
const init={current:'ana',overrides:{},favs:[],ideaIdx:{}}
function useStore(){
 const [s,setS]=useState(()=>{try{return {...init,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return init}})
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}},[s])
 return [s,p=>setS(x=>({...x,...p}))]
}
const cls=l=>l.startsWith('Alta')?'a':l.startsWith('Boa')?'b':'c'
const Badge=({label})=><span className={`badge ${cls(label)}`}>{label}</span>
const val=(v,suf='')=>v==null?'Sem dados':v+suf

function Stat({label,v}){return <div className="card"><div className="mu">{label}</div><div className="big">{v}</div></div>}

function ProductCard({r,onOpen,fav}){
 const {p,s}=r
 return <div className="card item" onClick={()=>onOpen(r)}>
  <div className="row"><h3>{fav?'★ ':''}{p.name}</h3><Badge label={s.label}/></div>
  <div className="mu">{p.category} · Comissão {p.commission}% · Score <b>{s.total}</b>/100</div>
  <p className="mu" style={{marginBottom:0}}>{explain(r.c,p,s)}</p></div>
}

function Detail({r,c,fav,toggle,onClose}){
 const {p,s}=r
 const idea=`Mostre "${p.name}" em ${c.format.toLowerCase()} conectando com ${c.topics[0]||'seu tema principal'}: "Testei ${p.name.toLowerCase()} por 7 dias, o que mudou?"`
 return <div className="modal" onClick={onClose}><div className="card" onClick={e=>e.stopPropagation()}>
  <div className="row"><h2 style={{margin:0}}>{p.name}</h2><Badge label={s.label}/></div>
  <p className="mu">{p.desc} · {p.category} · <b>Produto demonstrativo</b></p>
  <div className="big">{s.total}<span className="mu">/100</span></div>
  {Object.entries(CRITERIA).map(([k,v])=><div key={k}><div className="row mu"><span>{v.label} (peso {v.weight}%)</span><span>{Math.round(s.parts[k]*v.weight)}/{v.weight} pts</span></div><div className="bar"><i style={{width:s.parts[k]*100+'%'}}/></div></div>)}
  <p><b>Por que?</b> {explain(c,p,s)}</p>
  <p className="mu">Comissão oferecida: {p.commission}%. A comissão tem peso de apenas 10% e não garante vendas.</p>
  <div className="idea">{idea}</div>
  <div className="row"><button className="btn" onClick={toggle}>{fav?'Remover dos favoritos':'Tenho interesse (favoritar)'}</button><button className="btn o" onClick={onClose}>Fechar</button></div>
  <p className="mu" style={{fontSize:12}}>Você decide se segue a recomendação. Pontuação de um modelo demonstrativo, não de uma IA treinada.</p>
 </div></div>
}

function Onboarding({c,base,save,reset,done}){
 const [f,setF]=useState({nicheKey:c.nicheKey,topics:c.topics,interests:c.interests,format:c.format})
 useEffect(()=>setF({nicheKey:c.nicheKey,topics:c.topics,interests:c.interests,format:c.format}),[c.id,done])
 const tog=(k,v)=>setF(x=>({...x,[k]:x[k].includes(v)?x[k].filter(i=>i!==v):[...x[k],v]}))
 const Chips=({k,list})=><div className="chips">{list.map(v=><button key={v} className={`chip ${f[k].includes(v)?'on':''}`} onClick={()=>tog(k,v)}>{v}</button>)}</div>
 return <div className="card"><h3>Questionário de onboarding</h3><p className="mu">Informe o que você já sabe sobre seu conteúdo. As recomendações são recalculadas ao salvar.</p>
  <label>Principal nicho de atuação</label><select value={f.nicheKey} onChange={e=>setF({...f,nicheKey:e.target.value})}>{Object.entries(niches).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
  <label>Assuntos abordados nos conteúdos</label><Chips k="topics" list={vocab.topics}/>
  <label>Interesses da audiência</label><Chips k="interests" list={vocab.interests}/>
  <label>Formato de conteúdo preferido</label><select value={f.format} onChange={e=>setF({...f,format:e.target.value})}>{formats.map(v=><option key={v}>{v}</option>)}</select>
  <div className="row" style={{marginTop:16,justifyContent:'flex-start'}}><button className="btn" onClick={()=>save(f)}>Salvar e recalcular</button>{done&&<button className="btn o" onClick={reset}>Restaurar perfil original</button>}</div>
  {done&&<p className="mu">Salvo! Com mais publicações e dados de desempenho, as recomendações tendem a melhorar.</p>}</div>
}

export default function App(){
 const [st,set]=useStore()
 const [view,setView]=useState('home')
 const [open,setOpen]=useState(null)
 const [filter,setFilter]=useState('all')
 const base=creators.find(c=>c.id===st.current)||creators[0]
 const ov=st.overrides[base.id]
 const c={...base,...(ov||{})}
 const cold=!base.stats
 const ranked=useMemo(()=>rankProducts(c,products).map(r=>({...r,c})),[JSON.stringify(c)])
 const favKey=id=>`${c.id}:${id}`
 const isFav=id=>st.favs.includes(favKey(id))
 const toggleFav=id=>set({favs:isFav(id)?st.favs.filter(k=>k!==favKey(id)):[...st.favs,favKey(id)]})
 const tr=trends[c.nicheKey]||[]
 const nextIdea=i=>{const k=`${c.id}:${i}`;set({ideaIdx:{...st.ideaIdx,[k]:((st.ideaIdx[k]||0)+1)%tr[i].ideas.length}})}
 const ideaOf=i=>tr[i].ideas[st.ideaIdx[`${c.id}:${i}`]||0]
 const ColdBanner=()=>cold?<div className="warn"><b>Perfil iniciante:</b> ainda não existem dados históricos de vendas ou engajamento, e o sistema não inventa esses números. As recomendações usam apenas o que foi declarado no perfil. {ov?'Onboarding concluído.':<>Preencha o <a href="#" onClick={e=>{e.preventDefault();setView('profile')}}>questionário</a> para refinar.</>} As recomendações podem melhorar conforme você publicar e acumular dados.</div>:null
 const TrendCard=({t,i})=><div className="card"><div className="row"><h3>{t.name}</h3><span className="badge">{t.category}</span></div><p className="mu">{t.desc}</p><p className="mu"><b>Por que importa:</b> {t.why}</p><div className="idea">{ideaOf(i)}</div><button className="btn o" onClick={()=>nextIdea(i)}>Gerar outra sugestão de pauta</button></div>
 const nav=[['home','Visão geral'],['profile','Meu perfil'],['products','Encontrar produtos'],['trends','Tendências e conteúdos']]
 const list=ranked.filter(r=>filter==='all'||cls(r.s.label)===filter)
 return <div className="app">
  <aside><h1>Creator<span>Match</span> AI</h1>
   {nav.map(([k,l])=><button key={k} className={`nav ${view===k?'on':''}`} onClick={()=>setView(k)}>{l}</button>)}
   <select value={st.current} onChange={e=>set({current:e.target.value})} aria-label="Creator">{creators.map(x=><option key={x.id} value={x.id}>Creator: {x.name}</option>)}</select></aside>
  <main>
   <div className="demo">Protótipo demonstrativo: perfis, produtos e tendências são fictícios, não são dados em tempo real de redes sociais. O score vem de regras ponderadas, não de IA treinada.</div>
   {view==='home'&&<>
    <h2>Olá, {c.name}!</h2><ColdBanner/>
    <div className="grid g3" style={{marginBottom:16}}>
     <Stat label="Nicho" v={niches[c.nicheKey]}/><Stat label="Publicações" v={val(base.stats?.posts)}/>
     <Stat label="Engajamento" v={val(base.stats?.engagement,'%')}/><Stat label="Vendas" v={base.stats?.partial?'Dados parciais':val(base.stats?.sales)}/></div>
    <div className="grid g2">
     <div><h3>Tendência em destaque</h3>{tr[0]?<TrendCard t={tr[0]} i={0}/>:<div className="card mu">Sem tendências para este nicho.</div>}</div>
     <div><h3>Produtos recomendados</h3>{ranked.slice(0,3).map(r=><ProductCard key={r.p.id} r={r} fav={isFav(r.p.id)} onOpen={setOpen}/>)}</div></div></>}
   {view==='profile'&&<><h2>Meu perfil</h2><ColdBanner/>
    <div className="card" style={{marginBottom:16}}><h3>{c.name} · {base.level}</h3><p className="mu">{niches[c.nicheKey]} · {base.sub}<br/>Formato: {c.format}<br/>Assuntos: {c.topics.join(', ')||'não informado'}<br/>Audiência: {c.interests.join(', ')||'não informado'}</p></div>
    <Onboarding c={c} base={base} done={!!ov} save={f=>set({overrides:{...st.overrides,[base.id]:f}})} reset={()=>{const o={...st.overrides};delete o[base.id];set({overrides:o})}}/></>}
   {view==='products'&&<><h2>Encontrar produtos</h2><ColdBanner/>
    <div className="row" style={{justifyContent:'flex-start',marginBottom:12}}>
     <select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">Todos</option><option value="a">Alta compatibilidade</option><option value="b">Boa oportunidade</option><option value="c">Baixa compatibilidade</option></select>
     <span className="mu">★ {st.favs.filter(k=>k.startsWith(c.id+':')).length} favoritos</span></div>
    {list.length?list.map(r=><ProductCard key={r.p.id} r={r} fav={isFav(r.p.id)} onOpen={setOpen}/>):<div className="card mu">Nenhum produto nesta faixa.</div>}</>}
   {view==='trends'&&<><h2>Tendências e conteúdos</h2>
    {tr.length?<div className="grid g2">{tr.map((t,i)=><TrendCard key={t.name} t={t} i={i}/>)}</div>:<div className="card mu">Sem tendências para este nicho.</div>}</>}
  </main>
  {open&&<Detail r={open} c={c} fav={isFav(open.p.id)} toggle={()=>toggleFav(open.p.id)} onClose={()=>setOpen(null)}/>}
 </div>
}
