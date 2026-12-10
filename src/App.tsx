import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Check, Download, FileText, Lightbulb, Plus, Sparkles, Trash2, WandSparkles } from 'lucide-react'
import { emptyResume, type Resume } from './types'
import { exportResume } from './lib/pdf'
import { makeSuggestion, reviewText } from './lib/review'
import { loadResume, saveResume } from './lib/storage'
import { validateResume } from './lib/validation'

type Section = 'personal' | 'summary' | 'experience' | 'education' | 'skills'
const sections: { id: Section; label: string; number: string }[] = [
  { id: 'personal', label: 'Dados pessoais', number: '01' }, { id: 'summary', label: 'Resumo', number: '02' },
  { id: 'experience', label: 'Experiência', number: '03' }, { id: 'education', label: 'Formação', number: '04' }, { id: 'skills', label: 'Competências', number: '05' }
]
export default function App() {
  const [data, setData] = useState<Resume>(() => loadResume(localStorage))
  const [active, setActive] = useState<Section>('personal')
  const [notice, setNotice] = useState('')
  useEffect(() => { saveResume(localStorage, data) }, [data])
  const completion = useMemo(() => {
    const fields = [data.name, data.title, data.email, data.summary, data.experiences[0]?.role, data.education[0]?.course, data.skills]
    return Math.round(fields.filter(Boolean).length / fields.length * 100)
  }, [data])
  const update = <K extends keyof Resume,>(key: K, value: Resume[K]) => setData(prev => ({ ...prev, [key]: value }))
  const field = (label: string, value: string, onChange: (v: string) => void, placeholder = '', multiline = false) => (
    <label className="field"><span>{label}</span>{multiline ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={4} /> : <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />}</label>
  )
  const addExperience = () => update('experiences', [...data.experiences, { role: '', company: '', period: '', description: '' }])
  const addEducation = () => update('education', [...data.education, { course: '', institution: '', period: '' }])
  const activeLabel = sections.find(s => s.id === active)?.label
  const downloadPdf = () => {
    const issues = validateResume(data)
    if (issues.length) {
      setActive('personal')
      setNotice(issues[0].message)
      return
    }
    exportResume(data)
    setNotice('PDF gerado no seu dispositivo.')
  }
  const clearResume = () => {
    if (!window.confirm('Apagar todos os dados deste currículo salvos neste navegador?')) return
    setData(structuredClone(emptyResume))
    setNotice('Dados do currículo apagados.')
  }
  const suggest = () => { update('summary', makeSuggestion(data.title, data.summary)); setNotice('Sugestão aplicada. Revise o texto antes de usar.'); }
  const correct = () => { update('summary', reviewText(data.summary)); setNotice('Revisão básica concluída. Confira o resultado.'); }
  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#"><span className="brand-mark"><FileText size={19}/></span><span>LEONARDO <b>CV BUILDER</b></span></a><div className="top-actions"><button className="button button-quiet" onClick={clearResume} title="Apagar dados salvos neste navegador">Limpar</button><span className="free-pill"><Check size={13}/> 100% gratuito</span><button className="button button-primary" onClick={downloadPdf}><Download size={16}/> Baixar PDF</button></div></header>
    <main>
      <section className="hero"><div className="eyebrow"><Sparkles size={14}/> SEU PRÓXIMO PASSO COMEÇA AQUI</div><h1>Um currículo forte.<br/><span>Novas possibilidades.</span></h1><p>Crie, organize e aprimore seu currículo com ferramentas inteligentes. Sem pagar, sem marca d’água e sem complicação.</p><div className="hero-meta"><span><Check size={15}/> PDF gratuito</span><span><Check size={15}/> Seus dados ficam no dispositivo</span><span><Check size={15}/> Sem cadastro obrigatório</span></div></section>
      <section className="workspace">
        <aside className="sidebar"><div className="progress-card"><div className="progress-heading"><span>Seu currículo</span><strong>{completion}%</strong></div><div className="progress-track"><i style={{ width: completion + '%' }}/></div><small>Preencha as etapas para completar seu perfil.</small></div><nav className="steps">{sections.map(s => <button key={s.id} className={active === s.id ? 'step active' : 'step'} onClick={() => setActive(s.id)}><span className="step-number">{s.number}</span><span>{s.label}</span><ArrowRight size={15}/></button>)}</nav><div className="privacy-note"><span className="privacy-icon">⌑</span><div><b>Privacidade em primeiro lugar</b><p>Seu currículo é salvo localmente neste navegador. Você controla seus dados.</p></div></div></aside>
        <section className="editor-panel"><div className="panel-heading"><div><span className="eyebrow">CONSTRUTOR DE CURRÍCULO</span><h2>{activeLabel}</h2></div><span className="step-count">ETAPA {sections.findIndex(s => s.id === active) + 1} DE 5</span></div>
          {active === 'personal' && <div className="form-grid">{field('Nome completo', data.name, v => update('name', v), 'Ex.: Maria da Silva')}{field('Cargo ou área desejada', data.title, v => update('title', v), 'Ex.: Analista de Sistemas')}{field('E-mail', data.email, v => update('email', v), 'voce@email.com')}{field('Telefone', data.phone, v => update('phone', v), '(00) 00000-0000')}{field('Cidade / Estado', data.city, v => update('city', v), 'Ex.: Umuarama - PR')}{field('LinkedIn ou portfólio', data.linkedin, v => update('linkedin', v), 'linkedin.com/in/seuperfil')}</div>}
          {active === 'summary' && <>{field('Resumo profissional', data.summary, v => update('summary', v), 'Conte brevemente quem você é, suas principais habilidades e o que busca...', true)}<div className="ai-tools"><div className="ai-copy"><span className="ai-icon"><WandSparkles size={17}/></span><div><b>Assistente de escrita</b><p>Receba uma sugestão inicial e refine com sua experiência real.</p></div></div><div className="tool-buttons"><button className="button button-soft" onClick={suggest}><Sparkles size={15}/> Sugerir texto</button><button className="button button-outline" onClick={correct}>Revisar escrita</button></div></div><p className="disclaimer">As sugestões desta versão são geradas localmente por regras de escrita. Não substituem uma revisão humana nem uma IA generativa conectada.</p></>}
          {active === 'experience' && <div className="repeat-list">{data.experiences.map((x, i) => <div className="repeat-card" key={i}><div className="repeat-title"><b>Experiência {i + 1}</b>{data.experiences.length > 1 && <button className="icon-button" onClick={() => update('experiences', data.experiences.filter((_, n) => n !== i))}><Trash2 size={15}/></button>}</div><div className="form-grid">{field('Cargo', x.role, v => update('experiences', data.experiences.map((a,n) => n === i ? {...a, role:v} : a)), 'Ex.: Assistente administrativo')}{field('Empresa', x.company, v => update('experiences', data.experiences.map((a,n) => n === i ? {...a, company:v} : a)), 'Nome da empresa')}{field('Período', x.period, v => update('experiences', data.experiences.map((a,n) => n === i ? {...a, period:v} : a)), '2023 — 2025')}{field('Atividades e resultados', x.description, v => update('experiences', data.experiences.map((a,n) => n === i ? {...a, description:v} : a)), 'Descreva suas responsabilidades e resultados...', true)}</div></div>)}<button className="button button-outline add-button" onClick={addExperience}><Plus size={16}/> Adicionar experiência</button></div>}
          {active === 'education' && <div className="repeat-list">{data.education.map((x, i) => <div className="repeat-card" key={i}><div className="repeat-title"><b>Formação {i + 1}</b>{data.education.length > 1 && <button className="icon-button" onClick={() => update('education', data.education.filter((_, n) => n !== i))}><Trash2 size={15}/></button>}</div><div className="form-grid">{field('Curso', x.course, v => update('education', data.education.map((a,n) => n === i ? {...a, course:v} : a)), 'Ex.: Sistemas de Informação')}{field('Instituição', x.institution, v => update('education', data.education.map((a,n) => n === i ? {...a, institution:v} : a)), 'Nome da instituição')}{field('Período', x.period, v => update('education', data.education.map((a,n) => n === i ? {...a, period:v} : a)), '2022 — 2026')}</div></div>)}<button className="button button-outline add-button" onClick={addEducation}><Plus size={16}/> Adicionar formação</button></div>}
          {active === 'skills' && <div className="form-grid single">{field('Competências', data.skills, v => update('skills', v), 'Ex.: Excel, atendimento ao cliente, análise de dados, comunicação...', true)}{field('Idiomas', data.languages, v => update('languages', v), 'Ex.: Português (nativo), Inglês (básico)')}</div>}
          {notice && <div className="notice"><Check size={15}/>{notice}</div>}
          <div className="editor-footer"><button className="button button-quiet" onClick={() => setActive(sections[Math.max(0, sections.findIndex(s => s.id === active) - 1)].id)} disabled={active === 'personal'}>Voltar</button><button className="button button-primary" onClick={() => { const next = sections[Math.min(4, sections.findIndex(s => s.id === active) + 1)]; setActive(next.id); setNotice('') }}>{active === 'skills' ? 'Concluir edição' : 'Próxima etapa'} <ArrowRight size={16}/></button></div>
        </section>
        <aside className="preview-panel"><div className="preview-top"><div><span className="eyebrow">VISUALIZAÇÃO</span><h3>Prévia do currículo</h3></div><span className="live-dot">AO VIVO</span></div><div className="paper"><div className="paper-header"><h2>{data.name || 'Seu nome completo'}</h2><p>{data.title || 'Sua área profissional'}</p><small>{[data.email, data.phone, data.city, data.linkedin].filter(Boolean).join(' • ') || 'E-mail • Telefone • Cidade • LinkedIn'}</small></div>{data.summary && <div className="paper-section"><b>RESUMO</b><p>{data.summary}</p></div>}{data.experiences.some(x => x.role || x.company) && <div className="paper-section"><b>EXPERIÊNCIA</b>{data.experiences.filter(x => x.role || x.company).map((x,i) => <p key={i}><strong>{x.role}</strong>{x.company && ' — ' + x.company}<br/>{x.period}<br/>{x.description}</p>)}</div>}{data.education.some(x => x.course || x.institution) && <div className="paper-section"><b>FORMAÇÃO</b>{data.education.filter(x => x.course || x.institution).map((x,i) => <p key={i}><strong>{x.course}</strong><br/>{x.institution} {x.period && ' • ' + x.period}</p>)}</div>}{data.skills && <div className="paper-section"><b>COMPETÊNCIAS</b><p>{data.skills}</p></div>}{data.languages && <div className="paper-section"><b>IDIOMAS</b><p>{data.languages}</p></div>}</div><button className="button button-primary preview-download" onClick={downloadPdf}><Download size={16}/> Exportar currículo em PDF</button><div className="preview-foot"><Lightbulb size={15}/> Dica: mantenha as informações objetivas e verdadeiras.</div></aside>
      </section>
    </main>
    <footer><span>© 2026 Leonardo Estevão Alves — CV Builder</span><span>Feito para abrir portas. <b>Gratuito de verdade.</b></span></footer>
  </div>
}