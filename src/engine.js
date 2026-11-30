// Modelo DEMONSTRATIVO de compatibilidade (regras ponderadas, não é IA treinada).
export const CRITERIA={niche:{label:'Afinidade com o nicho',weight:45},audience:{label:'Interesses da audiência',weight:30},performance:{label:'Desempenho do produto',weight:15},commission:{label:'Comissão',weight:10}}
const overlap=(a,b)=>a.filter(x=>b.includes(x)).length
export const classify=s=>s>=80?'Alta compatibilidade':s>=60?'Boa oportunidade':'Baixa compatibilidade'
export function scoreProduct(c,p){
 const t=Math.min(1,overlap(c.topics,p.tags)/2)
 const parts={
  niche:c.nicheKey===p.niche?0.6+0.4*t:0.15*t,           // mesmo nicho garante base, temas refinam
  audience:Math.min(1,overlap(c.interests,p.audience)/2), // 2+ interesses em comum = máximo
  performance:p.performance/100,                          // desempenho do PRODUTO na plataforma, nunca do creator
  commission:Math.min(1,p.commission/40)}                 // comissão tem teto: não domina o ranking
 const total=Math.round(Object.keys(CRITERIA).reduce((s,k)=>s+CRITERIA[k].weight*parts[k],0))
 return {total,parts,label:classify(total)}
}
export const rankProducts=(c,list)=>list.map(p=>({p,s:scoreProduct(c,p)})).sort((a,b)=>b.s.total-a.s.total)
export function explain(c,p,s){
 const r=[]
 if(s.parts.niche>=0.6)r.push('tem forte afinidade com seu nicho'); else if(s.parts.niche>0)r.push('tem afinidade parcial com seu nicho'); else r.push('tem pouca afinidade com seu nicho')
 if(s.parts.audience>=0.5)r.push('se relaciona aos interesses da sua audiência'); else r.push('tem pouca relação com os interesses informados da sua audiência')
 if(s.parts.performance>=0.75)r.push('apresenta bom desempenho na plataforma')
 let t=`Este produto ${r.join(', ')}.`
 if(p.commission>=35&&s.total<60)t+=` A comissão alta (${p.commission}%) não compensa a baixa relevância, então ele não sobe no ranking.`
 return t
}
