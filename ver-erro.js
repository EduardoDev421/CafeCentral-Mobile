// Mostra o erro do último build Android. Uso, na pasta do projeto:  node ver-erro.js
const { execSync } = require('child_process');
const fs = require('fs');

(async () => {
  const saida = execSync('eas build:list --platform android --limit 1 --json --non-interactive', {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'],
  });
  const build = JSON.parse(saida.slice(saida.indexOf('[')))[0];
  const links = build.logFileUrls || build.logFiles || [];
  if (!links.length) return console.log('Este build não trouxe nenhum log.');

  let linhas = [];
  for (const link of links) {
    const resposta = await fetch(link);
    linhas = linhas.concat((await resposta.text()).split('\n').filter(Boolean));
  }

  const registros = linhas.map((l) => {
    try { const j = JSON.parse(l); return { fase: j.phase, texto: String(j.msg ?? '') }; }
    catch { return { fase: '', texto: l }; }
  });

  let trecho = registros.filter((r) => r.fase === 'BUNDLE_JAVASCRIPT');
  if (!trecho.length) trecho = registros;
  const texto = trecho.slice(-60).map((r) => r.texto).join('\n');

  fs.writeFileSync('erro.txt', texto);
  console.log(`\n===== ERRO DO BUILD ${build.id} =====\n`);
  console.log(texto);
})().catch((e) => console.log('Não consegui buscar o log:', e.message));