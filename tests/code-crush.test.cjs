const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');
const fixtures = require('./portraits.json');

// Exécuter le script livré par Pages. Le DOM minimal sert uniquement au rendu du bilan.
const html = readFileSync(resolve(__dirname, '../index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.ok(scripts.length, 'Script du questionnaire introuvable');
const nodes = new Map();
function element(id) {
  if (!nodes.has(id)) nodes.set(id, {
    elements: {}, classList: { toggle() {}, add() {}, remove() {} },
    querySelectorAll: () => [], querySelector: () => ({}), addEventListener() {}, focus() {}
  });
  return nodes.get(id);
}
const context = vm.createContext({
  document: { getElementById: element, body: element('body'), addEventListener() {} },
  window: { scrollTo() {} }
});
for (const [, source] of scripts) vm.runInContext(source, context);
const evaluate = expression => vm.runInContext(expression, context);
const questions = evaluate('Q');
const profiles = new Map(fixtures.profiles.map(p => [p.key, p]));
function report(scenes, overrides = {}) {
  const values = structuredClone(fixtures.example);
  values.splice(7, 7, ...scenes);
  Object.assign(values, overrides);
  assert.equal(values.length, questions.length);
  questions.forEach((q, i) => {
    const picked = Array.isArray(values[i]) ? values[i] : [values[i]];
    assert.ok(picked.length > 0 && picked.length <= q.take);
    for (const key of picked) assert.ok(q.choices.some(c => c.key === key), 'Réponse invalide à la question ' + (i + 1));
  });
  context.picks = values;
  evaluate('answers=picks;result()');
  const output = element('work').innerHTML;
  assert.doesNotMatch(output, /\bundefined\b|\bNaN\b/);
  return { name: output.match(/id="persona-name">([^<]+)</)[1], output };
}
test('Chaque axe a exactement une occasion par question et chaque persona a sa fixture', () => {
  const expected = [...profiles.keys()].sort().join('');
  assert.equal(evaluate('Object.keys(crushProfiles).sort().join("")'), expected);
  for (const q of questions.slice(0,14)) {
    assert.equal(q.choices.filter(c=>c.key.length===2).map(c=>c.key).join('').split('').sort().join(''),expected);
  }
});
for (const p of profiles.values()) test('Portrait et découverte : '+p.name, () => {
  const {name, output} = report(p.scenes);
  assert.equal(name, p.name);
  assert.ok(output.includes(p.discovery));
});
for (const d of fixtures.duos) test('Duo '+d.keys.map(k=>profiles.get(k).name).join(' × '), () => {
  const {name,output}=report(d.scenes);
  assert.equal(name,d.keys.map(k=>profiles.get(k).name).join(' × '));
  for (const k of d.keys) assert.ok(output.includes(profiles.get(k).discovery));
});
test('Toutes les paires de profils ont un parcours distinct documenté', () => {
  assert.equal(new Set(fixtures.duos.map(d=>[...d.keys].sort().join(''))).size,profiles.size*(profiles.size-1)/2);
});
test('Joker, Caméléon et seuil minimal de quatre scènes', () => {
  const p=profiles.get('T');
  assert.equal(report(Array(7).fill('?')).name,'Le Joker');
  assert.equal(report([...p.scenes.slice(0,3),'?','?','?','?']).name,'Le Caméléon');
  assert.equal(report([...p.scenes.slice(0,4),'?','?','?']).name,'Le Prof');
});
test('Le parcours Exemple du site reste conforme au jeu de référence', () => {
  element('example').onclick();
  assert.deepEqual(JSON.parse(evaluate('JSON.stringify(answers)')),fixtures.example);
  assert.match(element('work').innerHTML,/id="persona-name">Le Chef d’orchestre</);
  evaluate('leaveDemo()');
});

const scenarios = [
  [25,['DDD · Organiser le code autour du métier','MVVM · Isoler l’état d’un écran','EventStorming · Faire émerger les désaccords','Event Modeling · Décrire une tranche réalisable','Développement événementiel · Fiabiliser les réactions']],
  [26,['Green IT','FinOps','SSI / sécurité applicative','Data et usages','Qualité et fiabilité']],
  [27,['Expertise technique / Staff Engineer','Animation d’une communauté de pratique','Engineering Manager','Produit / Product Owner','Chefferie de projet','Scrum Master / facilitation','Spécialisation SSI','Architecture d’entreprise','Data analyst','Évaluation de systèmes IA','Green IT / écoconception','FinOps / ingénierie des coûts','Mobilité hors développement',"Tech Lead","Direction de département d’ingénierie","SRE / ingénierie de fiabilité","Ingénierie de plateforme","Conception UX / design engineering","Architecture logicielle","Business analyst / analyste métier","Ingénierie qualité / stratégie de test"]]
];
for (const [question,titles] of scenarios) {
  test('Toutes les options positives de Q'+(question+1)+' ont un scénario', () => {
    assert.equal(questions[question].choices.filter(c=>c.key>=0).length,titles.length);
  });
  titles.forEach((title,i)=>test('Expérience proposée : '+title, () => {
    const {output}=report(profiles.get('R').scenes,{[question]:question===25?i:[i]});
    assert.ok(output.includes('<h4>'+title+'</h4><p>'));
  }));
}
test('Détective : la reconnaissance et le choix FinOps ne déterminent pas le persona', () => {
  const {name,output}=report(profiles.get('R').scenes,{14:[10],15:[10],26:[1,2],27:[11]});
  assert.equal(name,'Le Détective');
  for(const title of ['FinOps','SSI / sécurité applicative','FinOps / ingénierie des coûts'])assert.ok(output.includes('<h4>'+title+'</h4>'));
});
test('La Machine qui aime enquêter garde une expérience de diagnostic et sa découverte sur mesure', () => {
  const {name,output}=report(profiles.get('P').scenes,{18:0});
  assert.equal(name,'La Machine');
  assert.match(output,/Sur le prochain bug, demande-lui de reproduire le défaut/);
  assert.ok(output.includes(profiles.get('P').discovery));
});
test('Carrière : choix explicite, envie de rester, hésitation et portrait ouvert', () => {
  const p=profiles.get('L').scenes;
  assert.match(report(p,{27:[-1]}).output,/Tu veux rester dans ton rôle/);
  assert.match(report(p,{27:[-2]}).output,/Deux hypothèses à essayer/);
  assert.match(report(Array(7).fill('?'),{27:[-2]}).output,/Choisis un collègue dont le quotidien/);
  assert.doesNotMatch(report(p,{27:[4]}).output,/Deux hypothèses à essayer/);
});
test('Les périodes restent indépendantes et deux projets concordants déterminent une direction', () => {
  const overrides=Object.fromEntries(Array.from({length:7},(_,i)=>[i,'?']));
  assert.equal(report(profiles.get('S').scenes,overrides).name,'L’Architecte');
  for(const [votes,win] of [[[4,4,6],4],[[4,6,6],6],[[4,6,2],null],[[-1,-1,-1],null]]){
    report(profiles.get('T').scenes,{20:votes[0],21:votes[1],22:votes[2]});
    assert.equal(evaluate('direction(answers).win'),win);
  }
});

const expectedCareerExamples = {
  "T": [
    "Tech Lead",
    "Animation d’une communauté de pratique",
    "Engineering Manager"
  ],
  "P": [
    "Ingénierie de plateforme",
    "FinOps / ingénierie des coûts",
    "Expertise technique / Staff Engineer"
  ],
  "L": [
    "Tech Lead",
    "Engineering Manager",
    "Direction de département d’ingénierie"
  ],
  "R": [
    "SRE / ingénierie de fiabilité",
    "Data analyst",
    "Évaluation de systèmes IA"
  ],
  "C": [
    "Tech Lead",
    "Conception UX / design engineering",
    "Expertise technique / Staff Engineer"
  ],
  "Q": [
    "Ingénierie qualité / stratégie de test",
    "Spécialisation SSI",
    "Évaluation de systèmes IA"
  ],
  "F": [
    "Produit / Product Owner",
    "Chefferie de projet",
    "Tech Lead"
  ],
  "U": [
    "Conception UX / design engineering",
    "Produit / Product Owner",
    "Data analyst"
  ],
  "M": [
    "Business analyst / analyste métier",
    "Produit / Product Owner",
    "Architecture logicielle"
  ],
  "S": [
    "Architecture logicielle",
    "Expertise technique / Staff Engineer",
    "Architecture d’entreprise"
  ],
  "V": [
    "Évaluation de systèmes IA",
    "Green IT / écoconception",
    "Expertise technique / Staff Engineer"
  ],
  "E": [
    "Tech Lead",
    "SRE / ingénierie de fiabilité",
    "Ingénierie de plateforme"
  ]
};
for(const [key, titles] of Object.entries(expectedCareerExamples)){
  test('Trajectoires visibles même avec un choix explicite : '+profiles.get(key).name,()=>{
    const {output}=report(profiles.get(key).scenes,{27:[12]});
    for(const title of titles)assert.ok(output.includes('<summary>'+title+'</summary>'));
    assert.ok(output.includes('<h4>Mobilité hors développement</h4>'));
  });
}

const {summarize}=require('../scripts/bilan-etude.cjs');
const dictionary=require('../etude/codage.json');
test('V8 : 13 choix, six variables de recherche, dictionnaire et options cohérents',()=>{
  assert.equal(evaluate('new Set(pulseOrder).size'),13);
  for(const [key,def] of Object.entries(dictionary)){
    const q=evaluate(key==='pleasure'?'Q[18]':"pulseQuestion('"+key+"')");
    assert.equal(q.title,def.question);
    assert.deepEqual(Object.fromEntries(q.choices.map(c=>[c.key,c.label])),def.codes);
  }
  assert.equal(evaluate('nextDetailPage(13)'),14);
});
test('Exemple court, inquiétude forte, carte personnelle et export volontaire',()=>{
  const before=JSON.parse(evaluate('JSON.stringify(answers)'));
  element('quickExample').onclick();
  assert.match(element('work').innerHTML,/Ton prochain essai/);
  assert.doesNotMatch(element('work').innerHTML,/export volontaire/);
  evaluate('demo=false;pulse.worry=4;shortResult()');
  assert.match(element('work').innerHTML,/inquiétude importante/);
  assert.match(element('work').innerHTML,/export volontaire/);
  const rec=JSON.parse(evaluate('JSON.stringify(pulseRecord())'));
  assert.deepEqual(Object.keys(rec).sort(),['version',...Object.keys(dictionary)].sort());
  assert.equal(evaluate('nextDetailPage(6)'),14);
  assert.equal(evaluate('nextDetailPage(17)'),19);
  evaluate('leaveDemo()');
  assert.deepEqual(JSON.parse(evaluate('JSON.stringify(answers)')),before);
});
test('Étude : cas sans recul, sans IA et sans plaisir choisi exclus de la base principale',()=>{
  const r={version:'CC8.1',usage:2,pleasure:1,worry:2,agency:3,continuation:3,change:3};
  const b=summarize([r,{...r,change:2},{...r,usage:0},{...r,change:6},{...r,pleasure:-1}]);
  assert.equal(b.participations,5);
  assert.equal(b.changementPrincipal.base,2);
  assert.deepEqual(b.changementPrincipal.pourcentages,[0,0,50,50,0]);
  assert.throws(()=>summarize([{...r,nom:'exemple'}]));
  assert.throws(()=>summarize([{...r,worry:14}]));
  assert.throws(()=>summarize([{...r,version:'inconnue'}]));
  assert.deepEqual(summarize([]).changementPrincipal.pourcentages,Array(5).fill(null));
});
test('Parcours court complet, retour, approfondissement et bilan final',()=>{
  evaluate('demo=false;review=false;answers=Array(Q.length).fill(null);pulse={};pulsePage=0;shortMode=true;trialNote=""');
  const work=element('work');
  const previous=work.querySelectorAll;
  let buttons=[];
  work.querySelectorAll=selector=>{
    if(selector==='[data-choice]'){
      buttons=Array.from(work.innerHTML.matchAll(/data-choice="(\d+)"/g),m=>({dataset:{choice:m[1]}}));
      return buttons;
    }
    return [];
  };
  try{
    element('start').onclick();
    for(let i=0;i<13;i++){
      assert.equal(evaluate('pulsePage'),i);
      if(i===2){element('pulseBack').onclick();assert.equal(evaluate('pulsePage'),1);buttons[0].onclick();}
      buttons[0].onclick();
    }
    assert.match(work.innerHTML,/Copier ma carte/);
    element('deepen').onclick();
    assert.equal(evaluate('page'),0);
    const visited=[];
    while(evaluate('page<Q.length')){
      const n=evaluate('page');visited.push(n);
      const q=questions[n];const pick=q.choices[0].key;
      context.value=q.take>1?[pick]:pick;
      evaluate('answers[page]=value;go(nextDetailPage(page))');
    }
    assert.equal(visited.length,20);
    assert.match(work.innerHTML,/Et pour la suite de ton parcours/);
    assert.doesNotMatch(work.innerHTML,/undefined|NaN/);
  }finally{work.querySelectorAll=previous}
});

test('Bilan court : les pistes et leur premier pas précèdent la carte personnelle',()=>{
  element('quickExample').onclick();
  const out=element('work').innerHTML;
  assert.ok(out.indexOf('id="career-flight"')>out.indexOf('id="persona-name"'));
  assert.ok(out.indexOf('id="career-flight"')<out.indexOf('id="myTrial"'));
  assert.match(out,/Direction de département d’ingénierie<\/h4>/);
  const choice=element('flightChoice');choice.value='8';choice.onchange();
  element('keepRole').onclick();
  assert.match(element('myTrial').value,/Métier à explorer : Data analyst/);
  assert.ok(!Object.hasOwn(evaluate('pulseRecord()'),'career'));
  evaluate('leaveDemo()');
});

test('Les deux bilans montrent les radars historiques à 12 axes à côté des pistes de carrière',()=>{
  element('quickExample').onclick();
  const work=element('work');
  function checkPair(){
    const charts=[...work.innerHTML.matchAll(/<article class="chart".*?<\/article>/gs)];
    assert.equal(charts.length,2);
    for(const [chart] of charts)assert.equal((chart.match(/<text /g)||[]).length,12);
    assert.match(charts[0][0],/Avant l’IA/);
    assert.match(charts[1][0],/Avec l’IA/);
  }
  checkPair();
  assert.match(work.innerHTML,/id="career-flight"/);
  const recent=evaluate('JSON.stringify(answers.slice(7,14))');
  evaluate('answers.fill(null,0,7);shortResult()');
  assert.match(work.innerHTML,/Aucun moment choisi pour cette période/);
  const previous=work.querySelectorAll;
  const first={dataset:{before:'0'}};
  work.querySelectorAll=selector=>selector==='[data-before]'?[first]:[];
  try{
    element('beforeRadar').onclick();
    first.onclick();element('beforeCancel').onclick();
    assert.equal(evaluate('stats(answers,0).n'),0);
    element('beforeRadar').onclick();
    for(let i=0;i<7;i++)first.onclick();
    checkPair();
    assert.equal(evaluate('JSON.stringify(answers.slice(7,14))'),recent);
    element('deepen').onclick();
    checkPair();
  }finally{work.querySelectorAll=previous;evaluate('leaveDemo()')}
});
