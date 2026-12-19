// Confere a pasta que vai ser publicada (dist). Se achar problema, a publicação para.
// Roda no fim do `npm run build`, inclusive no build da Vercel.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const PASTA = 'dist'
const SEGREDOS = [
  /sk_(live|test)_[0-9a-zA-Z]{16,}/,
  /sk-(proj-|ant-)?[0-9a-zA-Z_-]{32,}/,
  /AKIA[0-9A-Z]{16}/,
  /AIza[0-9A-Za-z_-]{35}/,
  /ghp_[0-9A-Za-z]{36}/,
  /github_pat_[0-9A-Za-z_]{40,}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /service_role/,
  /sb_secret_/,
]
const CABECALHOS = ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Frame-Options', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy', 'Cross-Origin-Opener-Policy', 'Cross-Origin-Resource-Policy']
const problemas = []

const olhar = (pasta) => {
  for (const nome of readdirSync(pasta)) {
    const caminho = join(pasta, nome)
    if (statSync(caminho).isDirectory()) { olhar(caminho); continue }
    if (/^\.env|\.(map|pem|key)$/.test(nome)) problemas.push('arquivo que não pode ser publicado: ' + caminho)
    if (!/\.(js|html|css|json|webmanifest|svg|txt|xml)$/.test(nome)) continue
    const texto = readFileSync(caminho, 'utf8')
    if (SEGREDOS.some((r) => r.test(texto))) problemas.push('parece ter um segredo: ' + caminho)
    if (nome.endsWith('.html') && /<script(?![^>]*\bsrc=)[^>]*>/.test(texto)) problemas.push('script solto no HTML: ' + caminho)
    if (nome.endsWith('.js') && /console\.(log|debug)\(/.test(texto)) problemas.push('console.log em produção: ' + caminho)
  }
}

if (!existsSync(PASTA)) { console.error('Segurança: a pasta ' + PASTA + ' não existe (rode o build antes)'); process.exit(1) }
olhar(PASTA)

if (!existsSync('vercel.json')) problemas.push('falta o vercel.json (cabeçalhos de segurança)')
else {
  const feitos = new Set(JSON.parse(readFileSync('vercel.json', 'utf8')).headers.flatMap((h) => h.headers.map((x) => x.key)))
  for (const c of CABECALHOS) if (!feitos.has(c)) problemas.push('falta o cabeçalho ' + c + ' no vercel.json')
}

if (problemas.length) {
  console.error('Segurança: corrija antes de publicar\n- ' + problemas.join('\n- '))
  process.exit(1)
}
console.log('Segurança: nenhuma falha encontrada na pasta ' + PASTA)
