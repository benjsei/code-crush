// Usage : node scripts/bilan-etude.cjs reponses.json
// Le fichier privé contient un tableau des exports volontaires CC8.1.
const { readFileSync } = require('node:fs');
const spec = require('../etude/codage.json');
function summarize(rows) {
  if (!Array.isArray(rows)) throw Error('Un tableau JSON est attendu.');
  const fields = Object.keys(spec);
  const counts = Object.fromEntries(fields.map(k=>[k,{}]));
  rows.forEach((row,i)=>{
    if (!row || row.version!=='CC8.1' || Object.keys(row).length!==fields.length+1)
      throw Error('Format ou version inattendue à la ligne '+(i+1));
    for (const k of fields) {
      const v=row[k];
      if (!Number.isInteger(v) || !Object.hasOwn(spec[k].codes,v))
        throw Error('Valeur invalide pour '+k+' à la ligne '+(i+1));
      counts[k][v]=(counts[k][v]||0)+1;
    }
  });
  const eligible=rows.filter(r=>r.usage>=1 && r.usage<=3 && r.pleasure>=0 && r.change<=4);
  const levels=Array.from({length:5},(_,i)=>eligible.filter(r=>r.change===i).length);
  return {version:'CC8.1',participations:rows.length,distributions:counts,
    changementPrincipal:{base:eligible.length,horsBase:rows.length-eligible.length,effectifsParCode:levels,
      pourcentages:levels.map(n=>eligible.length?Math.round(1000*n/eligible.length)/10:null)}};

}
if(require.main===module){
  try{console.log(JSON.stringify(summarize(JSON.parse(readFileSync(process.argv[2],'utf8'))),null,2))}
  catch(e){console.error(e.message);process.exitCode=1}
}
module.exports={summarize};
