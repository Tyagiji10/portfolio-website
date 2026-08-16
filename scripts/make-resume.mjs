import { writeFileSync, mkdirSync } from 'node:fs'

// Build a minimal, valid single-page PDF with computed xref offsets.
const lines = [
  { t: 'Shaurya Tyagi', size: 22 },
  { t: 'Cloud Engineer  |  DevOps Engineer  |  Full Stack Developer', size: 12 },
  { t: 'shaurya.tyagi@example.com   github.com/shauryatyagi   linkedin.com/in/shauryatyagi', size: 10 },
  { t: '', size: 10 },
  { t: 'SUMMARY', size: 13 },
  { t: 'Cloud and DevOps engineer building scalable infrastructure, automation', size: 11 },
  { t: 'pipelines, and high-performance applications. Focused on reliability,', size: 11 },
  { t: 'observability, and developer experience.', size: 11 },
  { t: '', size: 10 },
  { t: 'CORE SKILLS', size: 13 },
  { t: 'AWS, Azure, GCP, Kubernetes, Docker, Terraform, Jenkins, GitHub Actions', size: 11 },
  { t: 'Node.js, Express, REST APIs, PostgreSQL, MongoDB, Redis', size: 11 },
  { t: 'JavaScript, TypeScript, Python, Java, C++, Linux, Git', size: 11 },
  { t: '', size: 10 },
  { t: 'SELECTED PROJECTS', size: 13 },
  { t: 'Career Improvement Platform - AI resume builder, interview simulator.', size: 11 },
  { t: 'Farmer-to-Consumer Marketplace - auth, payments, real-time chat.', size: 11 },
  { t: 'Cloud & DevOps Infra - CI/CD, IaC, containers, monitoring.', size: 11 },
  { t: '', size: 10 },
  { t: 'CERTIFICATIONS', size: 13 },
  { t: 'Google Cybersecurity, Google Cloud, Generative AI, ISRO Cybersecurity.', size: 11 },
]

function esc(s) {
  return s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

let content = 'BT\n/F1 12 Tf\n1 0 0 1 56 760 Tf\n'
content = 'BT\n'
let y = 780
let stream = ''
for (const l of lines) {
  stream += `/F1 ${l.size} Tf\n1 0 0 1 56 ${y} Tm\n(${esc(l.t)}) Tj\n`
  y -= l.size + 8
}
const streamContent = `BT\n${stream}ET`

const objects = []
objects.push('<< /Type /Catalog /Pages 2 0 R >>')
objects.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
objects.push(
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>',
)
objects.push(
  `<< /Length ${Buffer.byteLength(streamContent)} >>\nstream\n${streamContent}\nendstream`,
)
objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>')

let pdf = '%PDF-1.4\n'
const offsets = []
objects.forEach((obj, i) => {
  offsets.push(Buffer.byteLength(pdf))
  pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`
})
const xrefStart = Buffer.byteLength(pdf)
pdf += `xref\n0 ${objects.length + 1}\n`
pdf += '0000000000 65535 f \n'
offsets.forEach((off) => {
  pdf += `${String(off).padStart(10, '0')} 00000 n \n`
})
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`

mkdirSync('public', { recursive: true })
writeFileSync('public/shaurya-tyagi-resume.pdf', pdf, 'latin1')
console.log('[v0] resume.pdf written', Buffer.byteLength(pdf), 'bytes')
