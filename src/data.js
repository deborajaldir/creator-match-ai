// DADOS DEMONSTRATIVOS (fictícios). Nenhum dado real de redes sociais ou vendas.
export const niches={beleza:'Beleza e autocuidado',fitness:'Fitness e bem-estar',lifestyle:'Lifestyle'}
export const vocab={
 topics:['skincare','resenhas','treino','nutrição','organização','rotina','casa'],
 interests:['cuidados pessoais','rotina de beleza','cosméticos','exercícios','alimentação','suplementação','produtividade','decoração','organização','investimentos']}
export const formats=['Vídeo curto','Carrossel','Resenha em vídeo longo','Stories']
export const creators=[
 {id:'ana',name:'Ana',nicheKey:'beleza',sub:'Skincare',level:'Experiente',format:'Vídeo curto',
  topics:['skincare','resenhas','rotina'],interests:['cuidados pessoais','rotina de beleza','cosméticos'],
  stats:{posts:128,engagement:6.4,sales:312}},
 {id:'julia',name:'Júlia',nicheKey:'fitness',sub:'Vida saudável',level:'Intermediária',format:'Carrossel',
  topics:['treino','nutrição'],interests:['exercícios','alimentação','suplementação'],
  stats:{posts:42,engagement:3.9,sales:null,partial:true}},
 {id:'marina',name:'Marina',nicheKey:'lifestyle',sub:'Organização e rotina',level:'Iniciante',format:'Stories',
  topics:['rotina'],interests:['produtividade'],stats:null}]
export const products=[
 {id:1,name:'Sérum Facial Hidratante',category:'Cosméticos',niche:'beleza',tags:['skincare','resenhas'],audience:['cuidados pessoais','cosméticos'],commission:30,performance:88,desc:'Sérum com ácido hialurônico para uso diário.'},
 {id:2,name:'Protetor Solar Fluido FPS 60',category:'Cosméticos',niche:'beleza',tags:['skincare','rotina'],audience:['cuidados pessoais','rotina de beleza'],commission:25,performance:82,desc:'Textura leve, toque seco, uso facial.'},
 {id:3,name:'Kit Cuidados com a Pele',category:'Cosméticos',niche:'beleza',tags:['skincare','rotina','resenhas'],audience:['rotina de beleza','cosméticos'],commission:35,performance:74,desc:'Limpeza, hidratante e protetor em um kit.'},
 {id:4,name:'Whey Protein 900g',category:'Suplementos',niche:'fitness',tags:['treino','nutrição'],audience:['suplementação','exercícios'],commission:20,performance:85,desc:'Proteína isolada sabor baunilha.'},
 {id:5,name:'Garrafa Térmica Fitness',category:'Acessórios',niche:'fitness',tags:['treino','rotina'],audience:['exercícios','alimentação'],commission:28,performance:70,desc:'Mantém a temperatura por 24h.'},
 {id:6,name:'Tapete de Yoga Antiderrapante',category:'Acessórios',niche:'fitness',tags:['treino'],audience:['exercícios'],commission:22,performance:66,desc:'Espessura de 6 mm, material ecológico.'},
 {id:7,name:'Planner de Produtividade',category:'Papelaria',niche:'lifestyle',tags:['rotina','organização'],audience:['produtividade','organização'],commission:32,performance:78,desc:'Planner semanal com metas e hábitos.'},
 {id:8,name:'Organizador Doméstico Modular',category:'Casa',niche:'lifestyle',tags:['organização','casa'],audience:['organização','decoração'],commission:24,performance:72,desc:'Caixas modulares para armários e gavetas.'},
 {id:9,name:'Luminária Decorativa de Mesa',category:'Casa',niche:'lifestyle',tags:['casa'],audience:['decoração'],commission:27,performance:61,desc:'Luz quente, design minimalista.'},
 {id:10,name:'Curso de Organização Pessoal',category:'Curso digital',niche:'lifestyle',tags:['organização','rotina'],audience:['produtividade','organização'],commission:40,performance:69,desc:'Método em 4 semanas para organizar rotina e casa.'},
 {id:11,name:'Mentoria de Investimentos',category:'Curso digital',niche:'financas',tags:['investimentos'],audience:['investimentos'],commission:50,performance:70,desc:'Maior comissão do catálogo. Serve para testar que comissão sozinha não ranqueia.'}]
export const trends={
 beleza:[{name:'Rotinas de skincare simplificadas',category:'Skincare',desc:'Menos passos, foco em resultado.',why:'Alinhado ao interesse da audiência em cuidados pessoais e rotina de beleza.',ideas:['Testei uma rotina de skincare com apenas 3 produtos: vale a pena?','O que cortei da minha rotina de skincare e não senti falta','Rotina de 2 minutos para quem não tem tempo']},
  {name:'Proteção solar todo dia',category:'Cuidados',desc:'Protetor como passo básico, até em dia nublado.',why:'Conecta com cosméticos e hábitos diários da audiência.',ideas:['Mitos sobre protetor solar que você ainda acredita','Teste de texturas: qual protetor não pesa no rosto?']}],
 fitness:[{name:'Treino curto em casa',category:'Exercícios',desc:'Sessões de 20 minutos sem equipamento.',why:'Combina com a audiência interessada em exercícios e rotina saudável.',ideas:['Treino de 20 minutos que cabe na sua agenda','3 erros comuns em treinos em casa']},
  {name:'Proteína no dia a dia',category:'Nutrição',desc:'Receitas simples e uso consciente de suplementos.',why:'Ligada aos interesses em alimentação e suplementação.',ideas:['Quanto de proteína eu realmente preciso?','Meu café da manhã com proteína em 5 minutos']}],
 lifestyle:[{name:'Organização minimalista',category:'Casa',desc:'Manter só o que se usa, com sistemas simples.',why:'Alinhada a organização, produtividade e decoração.',ideas:['Organizei minha gaveta de bagunça em 15 minutos','Antes e depois: um canto de casa com 1 organizador']},
  {name:'Planejamento semanal',category:'Produtividade',desc:'Rituais curtos para começar a semana no controle.',why:'Conversa com o interesse em produtividade e rotina.',ideas:['Meu domingo de planejamento em 10 minutos','Planner de papel ou app? Testei os dois']}]}
